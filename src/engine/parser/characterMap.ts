import type { ParsedCharacter, CharacterCategory } from '../types';

// Character categories
const LETTERS = /[a-zA-Z]/;
const DIGITS = /[0-9]/;
const PUNCTUATION = /[.,;:!?'"()\[\]{}\-–—\/\\]/;
const SPACES = /\s/;

// Supported special characters
const SPECIAL_CHARS = new Set([
  '@', '#', '$', '%', '^', '&', '*', '+', '=', '<', '>', '~', '`', '|', '_'
]);

// Map character to its category
export function getCharacterCategory(char: string): CharacterCategory {
  if (LETTERS.test(char)) return 'letter';
  if (DIGITS.test(char)) return 'digit';
  if (PUNCTUATION.test(char)) return 'punctuation';
  if (SPACES.test(char)) return 'space';
  if (SPECIAL_CHARS.has(char)) return 'special';
  return 'unknown';
}

// Get the font key for a character (handles lookup in font data)
export function getCharacterKey(char: string): string {
  // For most characters, use the character itself
  // Special handling for certain characters
  const specialMappings: Record<string, string> = {
    '"': 'quoteDbl',
    "'": 'quoteSingle',
    '—': 'emDash',
    '–': 'enDash',
    '…': 'ellipsis',
  };

  return specialMappings[char] || char;
}

// Check if character is supported
export function isCharacterSupported(char: string): boolean {
  const category = getCharacterCategory(char);
  return category !== 'unknown';
}

// Parse a single character
export function parseCharacter(char: string, index: number): ParsedCharacter {
  return {
    char,
    category: getCharacterCategory(char),
    isUpperCase: char === char.toUpperCase() && char !== char.toLowerCase(),
    index,
  };
}

// Get all supported characters (for font validation)
export function getSupportedCharacterSet(): Set<string> {
  const chars = new Set<string>();

  // Lowercase letters
  for (let i = 97; i <= 122; i++) {
    chars.add(String.fromCharCode(i));
  }

  // Uppercase letters
  for (let i = 65; i <= 90; i++) {
    chars.add(String.fromCharCode(i));
  }

  // Digits
  for (let i = 0; i <= 9; i++) {
    chars.add(i.toString());
  }

  // Punctuation
  '.,;:!?\'"()-–—/\\[]{}@#$%^&*+=<>~`|_'.split('').forEach(c => chars.add(c));

  // Space
  chars.add(' ');

  return chars;
}
