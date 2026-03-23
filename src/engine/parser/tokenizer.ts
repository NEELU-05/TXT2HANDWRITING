import type { ParsedLine, ParsedWord, ParsedCharacter } from '../types';
import { parseCharacter } from './characterMap';

// Normalize input text
function normalizeText(text: string): string {
  return text
    // Normalize line endings
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    // Replace tabs with spaces
    .replace(/\t/g, '    ')
    // Remove zero-width characters
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    // Collapse multiple spaces to single space (but preserve newlines)
    .replace(/[^\S\n]+/g, ' ');
}

// Split text into words (preserving punctuation attached to words)
function splitIntoWords(line: string, lineStartIndex: number): ParsedWord[] {
  const words: ParsedWord[] = [];
  const wordRegex = /\S+/g;
  let match;

  while ((match = wordRegex.exec(line)) !== null) {
    const wordStr = match[0];
    const wordStartIndex = lineStartIndex + match.index;
    const chars: ParsedCharacter[] = [];

    for (let i = 0; i < wordStr.length; i++) {
      chars.push(parseCharacter(wordStr[i], wordStartIndex + i));
    }

    words.push({
      chars,
      raw: wordStr,
      startIndex: wordStartIndex,
      endIndex: wordStartIndex + wordStr.length - 1,
    });
  }

  return words;
}

// Parse a single line
function parseLine(lineStr: string, lineIndex: number, charOffset: number): ParsedLine {
  const trimmedLine = lineStr.trim();
  const isEmpty = trimmedLine.length === 0;

  return {
    index: lineIndex,
    words: isEmpty ? [] : splitIntoWords(trimmedLine, charOffset),
    raw: lineStr,
    isEmpty,
  };
}

// Main tokenizer function - converts raw text into structured data
export function tokenize(rawText: string): ParsedLine[] {
  const normalizedText = normalizeText(rawText);
  const lineStrings = normalizedText.split('\n');
  const lines: ParsedLine[] = [];
  let charOffset = 0;

  for (let i = 0; i < lineStrings.length; i++) {
    const lineStr = lineStrings[i];
    lines.push(parseLine(lineStr, i, charOffset));
    charOffset += lineStr.length + 1; // +1 for the newline
  }

  return lines;
}

// Get flat list of all characters from parsed lines
export function getAllCharacters(lines: ParsedLine[]): ParsedCharacter[] {
  const chars: ParsedCharacter[] = [];

  for (const line of lines) {
    for (const word of line.words) {
      chars.push(...word.chars);
    }
  }

  return chars;
}

// Count statistics from parsed lines
export function countStatistics(lines: ParsedLine[]): {
  totalChars: number;
  totalWords: number;
  totalLines: number;
} {
  let totalChars = 0;
  let totalWords = 0;

  for (const line of lines) {
    totalWords += line.words.length;
    for (const word of line.words) {
      totalChars += word.chars.length;
    }
  }

  return {
    totalChars,
    totalWords,
    totalLines: lines.length,
  };
}
