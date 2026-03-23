import type { FontData, CharacterData, CharacterVariant } from '../types';

// Look up character data in font
export function lookupCharacter(
  fontData: FontData,
  char: string
): CharacterData | undefined {
  // Direct lookup
  if (fontData.characters[char]) {
    return fontData.characters[char];
  }

  // Try lowercase if uppercase not found
  if (char !== char.toLowerCase() && fontData.characters[char.toLowerCase()]) {
    return fontData.characters[char.toLowerCase()];
  }

  // Try uppercase if lowercase not found
  if (char !== char.toUpperCase() && fontData.characters[char.toUpperCase()]) {
    return fontData.characters[char.toUpperCase()];
  }

  // Fallback mappings for special characters
  const fallbacks: Record<string, string> = {
    '\t': ' ',
    '\n': ' ',
    '\r': ' ',
    '\u2014': '-', // em dash
    '\u2013': '-', // en dash
    '\u201C': '"', // left double quote
    '\u201D': '"', // right double quote
    '\u2018': "'", // left single quote
    '\u2019': "'", // right single quote
    '\u2026': '.', // ellipsis
  };

  if (fallbacks[char] && fontData.characters[fallbacks[char]]) {
    return fontData.characters[fallbacks[char]];
  }

  return undefined;
}

// Get all available characters in a font
export function getAvailableCharacters(fontData: FontData): string[] {
  return Object.keys(fontData.characters);
}

// Check if character is supported by font
export function isCharacterSupported(fontData: FontData, char: string): boolean {
  return lookupCharacter(fontData, char) !== undefined;
}

// Get default width for missing characters
export function getDefaultCharacterWidth(fontData: FontData): number {
  return fontData.metrics.defaultWidth;
}

// Get character width from variant
export function getCharacterWidth(
  fontData: FontData,
  char: string,
  variantId: number = 0
): number {
  const charData = lookupCharacter(fontData, char);
  if (!charData || charData.variants.length === 0) {
    return getDefaultCharacterWidth(fontData);
  }

  const variant = charData.variants[variantId] || charData.variants[0];
  return variant.width;
}

// Get all variants for a character
export function getCharacterVariants(
  fontData: FontData,
  char: string
): CharacterVariant[] {
  const charData = lookupCharacter(fontData, char);
  return charData?.variants || [];
}
