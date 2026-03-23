import { isCharacterSupported, getCharacterCategory } from './characterMap';

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
  unsupportedChars: string[];
  charCount: number;
}

// Maximum characters for free tier
export const MAX_CHARS_FREE = 2000;
export const MAX_CHARS_PAID = 10000;

// Validate input text
export function validateInput(
  text: string,
  maxChars: number = MAX_CHARS_FREE
): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const unsupportedChars: Set<string> = new Set();

  // Check if empty
  if (!text || text.trim().length === 0) {
    return {
      isValid: false,
      errors: ['Please enter some text'],
      warnings: [],
      unsupportedChars: [],
      charCount: 0,
    };
  }

  // Count characters (excluding whitespace for limit purposes)
  const charCount = text.replace(/\s/g, '').length;

  // Check character limit
  if (charCount > maxChars) {
    errors.push(`Text exceeds ${maxChars} character limit (${charCount} characters)`);
  }

  // Check for unsupported characters
  for (const char of text) {
    if (!isCharacterSupported(char) && char !== '\n' && char !== '\r') {
      unsupportedChars.add(char);
    }
  }

  if (unsupportedChars.size > 0) {
    warnings.push(`Some characters may not render correctly: ${[...unsupportedChars].join(', ')}`);
  }

  // Check for very long words (may cause layout issues)
  const words = text.split(/\s+/);
  const longWords = words.filter(w => w.length > 30);
  if (longWords.length > 0) {
    warnings.push('Some very long words may extend beyond the page margins');
  }

  // Check for excessive blank lines
  const blankLineMatches = text.match(/\n{4,}/g);
  if (blankLineMatches) {
    warnings.push('Excessive blank lines detected - some may be collapsed');
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
    unsupportedChars: [...unsupportedChars],
    charCount,
  };
}

// Sanitize input (remove invalid characters, normalize whitespace)
export function sanitizeInput(text: string): string {
  return text
    // Remove control characters except newline and tab
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    // Normalize Unicode
    .normalize('NFC');
}

// Check if character can be rendered
export function canRenderCharacter(char: string): boolean {
  const category = getCharacterCategory(char);
  return category !== 'unknown';
}
