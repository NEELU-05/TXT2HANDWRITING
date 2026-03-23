import type { CharacterVariant } from '../types';

// Seeded random number generator (Mulberry32)
export class SeededRNG {
  private state: number;

  constructor(seed: number) {
    this.state = seed;
  }

  // Returns a random number between 0 and 1
  next(): number {
    let t = (this.state += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  // Returns a random integer between min and max (inclusive)
  nextInt(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }
}

// Select a variant for a character
export function selectVariant(
  variants: CharacterVariant[],
  rng: SeededRNG,
  lastVariantId: number = -1
): CharacterVariant {
  if (variants.length === 0) {
    throw new Error('No variants available');
  }

  if (variants.length === 1) {
    return variants[0];
  }

  // Filter out the last used variant to avoid repetition
  const availableVariants = variants.filter(v => v.id !== lastVariantId);
  const candidates = availableVariants.length > 0 ? availableVariants : variants;

  // Calculate total weight
  const totalWeight = candidates.reduce((sum, v) => sum + v.weight, 0);

  // Weighted random selection
  let random = rng.next() * totalWeight;

  for (const variant of candidates) {
    random -= variant.weight;
    if (random <= 0) {
      return variant;
    }
  }

  // Fallback to first candidate
  return candidates[0];
}

// Create a deterministic variant sequence for a text
export function createVariantSequence(
  variantCounts: number[],
  seed: number
): number[] {
  const rng = new SeededRNG(seed);
  const sequence: number[] = [];
  let lastVariant = -1;

  for (const count of variantCounts) {
    if (count <= 0) {
      sequence.push(0);
      continue;
    }

    // Select different variant than last if possible
    let selected: number;
    if (count === 1) {
      selected = 0;
    } else {
      const available = Array.from({ length: count }, (_, i) => i)
        .filter(i => i !== lastVariant);
      selected = available[rng.nextInt(0, available.length - 1)];
    }

    sequence.push(selected);
    lastVariant = selected;
  }

  return sequence;
}
