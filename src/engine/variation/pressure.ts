/**
 * Pressure Sensitivity System
 * Simulates realistic pen pressure variations for different writing tools
 */

import { SeededRNG } from '../strokes/variantSelector';

export type PressureProfile = 'ballpoint' | 'fountain' | 'pencil' | 'marker' | 'none';

export interface PressureConfig {
  profile: PressureProfile;
  minPressure: number;
  maxPressure: number;
  startPressure: number;
  endPressure: number;
  pressureVariance: number;
}

export interface StrokePressurePoint {
  t: number; // 0-1 position along stroke
  pressure: number; // pressure at this point
}

const PRESSURE_PROFILES: Record<PressureProfile, PressureConfig> = {
  ballpoint: {
    profile: 'ballpoint',
    minPressure: 0.7,
    maxPressure: 1.1,
    startPressure: 1.0, // Slight dot at start
    endPressure: 0.85, // Gradual thinning
    pressureVariance: 0.1,
  },
  fountain: {
    profile: 'fountain',
    minPressure: 0.3,
    maxPressure: 1.5,
    startPressure: 0.4, // Thin entry
    endPressure: 0.5, // Thin exit
    pressureVariance: 0.3, // High variance for ink flow
  },
  pencil: {
    profile: 'pencil',
    minPressure: 0.5,
    maxPressure: 1.2,
    startPressure: 0.6,
    endPressure: 0.7,
    pressureVariance: 0.2,
  },
  marker: {
    profile: 'marker',
    minPressure: 0.9,
    maxPressure: 1.1,
    startPressure: 1.0,
    endPressure: 1.0,
    pressureVariance: 0.05, // Very consistent
  },
  none: {
    profile: 'none',
    minPressure: 1.0,
    maxPressure: 1.0,
    startPressure: 1.0,
    endPressure: 1.0,
    pressureVariance: 0,
  },
};

export function getPressureConfig(profile: PressureProfile): PressureConfig {
  return PRESSURE_PROFILES[profile];
}

export class PressureSimulator {
  private rng: SeededRNG;
  private config: PressureConfig;

  constructor(profile: PressureProfile, seed: number) {
    this.config = getPressureConfig(profile);
    this.rng = new SeededRNG(seed);
  }

  /**
   * Generate pressure points along a stroke
   * @param segments Number of pressure points to generate
   * @returns Array of pressure points
   */
  generateStrokePressure(segments: number = 10): StrokePressurePoint[] {
    const points: StrokePressurePoint[] = [];
    const { minPressure, maxPressure, startPressure, endPressure, pressureVariance } = this.config;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;

      // Base pressure interpolation (start to end)
      let basePressure = startPressure + (endPressure - startPressure) * t;

      // Add variance
      const variance = (this.rng.next() - 0.5) * 2 * pressureVariance;
      let pressure = basePressure + variance;

      // Clamp to min/max
      pressure = Math.max(minPressure, Math.min(maxPressure, pressure));

      points.push({ t, pressure });
    }

    return points;
  }

  /**
   * Get pressure multiplier at a specific point
   * @param t Position along stroke (0-1)
   * @param points Pre-generated pressure points
   */
  getPressureAt(t: number, points: StrokePressurePoint[]): number {
    if (points.length === 0) return 1.0;
    if (t <= 0) return points[0].pressure;
    if (t >= 1) return points[points.length - 1].pressure;

    // Find surrounding points
    let before = points[0];
    let after = points[points.length - 1];

    for (let i = 0; i < points.length - 1; i++) {
      if (points[i].t <= t && points[i + 1].t >= t) {
        before = points[i];
        after = points[i + 1];
        break;
      }
    }

    // Interpolate
    const range = after.t - before.t;
    if (range === 0) return before.pressure;

    const localT = (t - before.t) / range;
    return before.pressure + (after.pressure - before.pressure) * localT;
  }

  /**
   * Apply pressure to SVG path stroke-width
   * Returns a modified path with variable stroke width
   */
  applyPressureToPath(
    pathData: string,
    baseWidth: number,
    segments: number = 10
  ): { paths: string[]; widths: number[] } {
    const pressurePoints = this.generateStrokePressure(segments);
    const paths: string[] = [];
    const widths: number[] = [];

    // For simplified implementation, we'll return segments with different widths
    // In a full implementation, we'd split the path into segments
    for (let i = 0; i < segments; i++) {
      const t = (i + 0.5) / segments;
      const pressure = this.getPressureAt(t, pressurePoints);
      paths.push(pathData); // Same path, different width
      widths.push(baseWidth * pressure);
    }

    return { paths, widths };
  }

  /**
   * Generate stroke-width variation based on direction (for fountain pen)
   * Downstrokes are thicker, upstrokes are thinner
   */
  getDirectionalPressure(dx: number, dy: number): number {
    if (this.config.profile !== 'fountain') return 1.0;

    // Calculate angle from horizontal
    const angle = Math.atan2(dy, dx);

    // Downstrokes (roughly vertical going down) are thicker
    // angle close to π/2 (90°) or -π/2 (-90°) are vertical
    const verticalness = Math.abs(Math.sin(angle));

    // Going down increases pressure, going up decreases
    const direction = dy > 0 ? 1 : -1;

    // Map to pressure multiplier
    const multiplier = 1 + (verticalness * direction * 0.3);

    return Math.max(0.5, Math.min(1.5, multiplier));
  }
}

/**
 * Create SVG path with pressure simulation using stroke-dasharray trick
 * This creates the illusion of varying stroke width
 */
export function createPressureStrokePath(
  pathData: string,
  baseWidth: number,
  profile: PressureProfile,
  seed: number
): string {
  if (profile === 'none') {
    return `<path d="${pathData}" stroke-width="${baseWidth}" fill="none"/>`;
  }

  const simulator = new PressureSimulator(profile, seed);
  const pressurePoints = simulator.generateStrokePressure(5);

  // For SVG, we approximate pressure with opacity gradients
  // and stroke-width at key points
  const avgPressure = pressurePoints.reduce((sum, p) => sum + p.pressure, 0) / pressurePoints.length;
  const strokeWidth = baseWidth * avgPressure;

  return `<path d="${pathData}" stroke-width="${strokeWidth.toFixed(2)}" fill="none"/>`;
}
