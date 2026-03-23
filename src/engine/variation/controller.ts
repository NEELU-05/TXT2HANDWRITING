import type { VariationConfig, PositionedCharacter } from '../types';
import { SeededRNG } from '../strokes/variantSelector';
import { gaussianRandom, PerlinNoise } from './noise';

export interface VariedPosition {
  x: number;
  y: number;
  rotation: number;
  strokeWidthMultiplier: number;
}

// Main variation controller
export class VariationController {
  private rng: SeededRNG;
  private baselineNoise: PerlinNoise;
  private config: VariationConfig;
  private lastRotation: number = 0;

  constructor(config: VariationConfig) {
    this.config = config;
    this.rng = new SeededRNG(config.seed);
    this.baselineNoise = new PerlinNoise(config.seed + 1);
  }

  // Reset the controller state (for regeneration)
  reset(): void {
    this.rng = new SeededRNG(this.config.seed);
    this.baselineNoise = new PerlinNoise(this.config.seed + 1);
    this.lastRotation = 0;
  }

  // Update configuration
  updateConfig(config: Partial<VariationConfig>): void {
    this.config = { ...this.config, ...config };
    if (config.seed !== undefined) {
      this.reset();
    }
  }

  // Apply all variations to a positioned character
  applyVariation(
    char: PositionedCharacter,
    charIndex: number,
    _lineIndex: number,
    charsInLine: number
  ): VariedPosition {
    const intensity = this.config.masterIntensity;

    // Position jitter
    const jitterX = this.getPositionJitter() * intensity;
    const jitterY = this.getPositionJitter() * 0.6 * intensity;

    // Rotation with smoothing
    const rotation = this.getRotation() * intensity;

    // Baseline drift
    const baselineDrift = this.getBaselineDrift(charIndex, charsInLine) * intensity;

    // Stroke width variation
    const strokeWidthMultiplier = this.getStrokeWidthMultiplier() * intensity + (1 - intensity);

    return {
      x: char.x + jitterX,
      y: char.y + jitterY + baselineDrift,
      rotation,
      strokeWidthMultiplier,
    };
  }

  // Get position jitter (Gaussian distributed)
  private getPositionJitter(): number {
    return gaussianRandom(0, this.config.positionJitter, this.rng);
  }

  // Get rotation with smoothing
  private getRotation(): number {
    const rawRotation = gaussianRandom(0, this.config.rotationVariance, this.rng);

    // Low-pass filter for smooth transitions
    const smoothedRotation = this.lastRotation * 0.3 + rawRotation * 0.7;
    this.lastRotation = smoothedRotation;

    // Clamp to prevent extreme rotation
    return Math.max(-this.config.rotationVariance * 2, Math.min(this.config.rotationVariance * 2, smoothedRotation));
  }

  // Get baseline drift using Perlin noise
  private getBaselineDrift(charIndex: number, charsInLine: number): number {
    const t = charIndex / Math.max(charsInLine, 1);
    const frequency = 2;

    // Multi-octave noise for natural drift
    const drift = this.baselineNoise.octaveNoise(t * frequency, 3, 0.5);

    return drift * this.config.baselineDrift;
  }

  // Get stroke width multiplier
  private getStrokeWidthMultiplier(): number {
    const variation = gaussianRandom(0, this.config.strokeWidthVariation, this.rng);
    return 1 + Math.max(-0.3, Math.min(0.3, variation));
  }

  // Get spacing variation
  getSpacingVariation(): number {
    return gaussianRandom(0, this.config.spacingInconsistency, this.rng);
  }
}

// Create default variation controller
export function createVariationController(config: Partial<VariationConfig> = {}): VariationController {
  const defaultConfig: VariationConfig = {
    positionJitter: 0.8,
    rotationVariance: 1.2,
    strokeWidthVariation: 0.1,
    spacingInconsistency: 0.15,
    baselineDrift: 1.5,
    masterIntensity: 0.65,
    seed: Date.now(),
  };

  return new VariationController({ ...defaultConfig, ...config });
}
