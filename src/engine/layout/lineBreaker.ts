import type { ParsedWord, ParsedLine, PageConfig } from '../types';
import { getContentArea } from './pageLayout';

// Result of line breaking
export interface BrokenLine {
  words: ParsedWord[];
  width: number;
  lineIndex: number;
  originalLineIndex: number;
  isContinuation: boolean;
}

// Estimate character width (will be replaced with actual font metrics)
export function estimateCharWidth(
  _char: string,
  fontSize: number,
  isUpperCase: boolean
): number {
  // Base character width as a ratio of font size
  // Uppercase letters are typically wider
  const baseRatio = isUpperCase ? 0.65 : 0.5;
  return fontSize * baseRatio;
}

// Calculate word width
export function calculateWordWidth(
  word: ParsedWord,
  fontSize: number,
  letterSpacing: number
): number {
  let width = 0;

  for (const char of word.chars) {
    width += estimateCharWidth(char.char, fontSize, char.isUpperCase);
    width += letterSpacing;
  }

  // Remove last letter spacing
  if (word.chars.length > 0) {
    width -= letterSpacing;
  }

  return width;
}

// Break a single parsed line into multiple visual lines (word wrap)
export function breakLine(
  parsedLine: ParsedLine,
  config: PageConfig,
  startLineIndex: number
): BrokenLine[] {
  if (parsedLine.isEmpty) {
    return [{
      words: [],
      width: 0,
      lineIndex: startLineIndex,
      originalLineIndex: parsedLine.index,
      isContinuation: false,
    }];
  }

  const contentArea = getContentArea(config);
  const maxWidth = contentArea.width;
  const brokenLines: BrokenLine[] = [];

  let currentLine: ParsedWord[] = [];
  let currentWidth = 0;
  let lineIndex = startLineIndex;
  let isContinuation = false;

  for (const word of parsedLine.words) {
    const wordWidth = calculateWordWidth(word, config.fontSize, config.letterSpacing);
    const spaceWidth = config.wordSpacing;

    // Check if word fits on current line
    const widthNeeded = currentWidth === 0 ? wordWidth : wordWidth + spaceWidth;

    if (currentWidth + widthNeeded <= maxWidth) {
      // Word fits - add to current line
      currentLine.push(word);
      currentWidth += widthNeeded;
    } else {
      // Word doesn't fit - start new line
      if (currentLine.length > 0) {
        brokenLines.push({
          words: currentLine,
          width: currentWidth,
          lineIndex,
          originalLineIndex: parsedLine.index,
          isContinuation,
        });
        lineIndex++;
        isContinuation = true;
      }

      // Start new line with current word
      currentLine = [word];
      currentWidth = wordWidth;
    }
  }

  // Don't forget the last line
  if (currentLine.length > 0) {
    brokenLines.push({
      words: currentLine,
      width: currentWidth,
      lineIndex,
      originalLineIndex: parsedLine.index,
      isContinuation,
    });
  }

  return brokenLines;
}

// Break all parsed lines into visual lines
export function breakAllLines(
  parsedLines: ParsedLine[],
  config: PageConfig
): BrokenLine[] {
  const allBrokenLines: BrokenLine[] = [];
  let lineIndex = 0;

  for (const parsedLine of parsedLines) {
    const brokenLines = breakLine(parsedLine, config, lineIndex);
    allBrokenLines.push(...brokenLines);
    lineIndex = allBrokenLines.length;
  }

  return allBrokenLines;
}
