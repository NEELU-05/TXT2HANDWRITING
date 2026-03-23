import type { PageConfig, PositionedCharacter, LayoutLine, LayoutPage, LayoutResult } from '../types';
import type { BrokenLine } from './lineBreaker';
import { getContentArea, getLineBaseline, getLinesPerPage } from './pageLayout';
import { estimateCharWidth } from './lineBreaker';

// Position characters within a broken line
function positionLineCharacters(
  brokenLine: BrokenLine,
  config: PageConfig,
  pageIndex: number
): PositionedCharacter[] {
  const positioned: PositionedCharacter[] = [];
  const contentArea = getContentArea(config);
  const lineY = getLineBaseline(brokenLine.lineIndex % getLinesPerPage(config), config);

  let cursorX = contentArea.x;
  let charIndex = 0;

  for (const word of brokenLine.words) {
    for (const char of word.chars) {
      const charWidth = estimateCharWidth(char.char, config.fontSize, char.isUpperCase);
      const charHeight = config.fontSize * 1.2; // Approximate height

      positioned.push({
        char: char.char,
        x: cursorX,
        y: lineY,
        width: charWidth,
        height: charHeight,
        lineIndex: brokenLine.lineIndex,
        charIndex,
        pageIndex,
        category: char.category,
      });

      cursorX += charWidth + config.letterSpacing;
      charIndex++;
    }

    // Add word spacing after each word
    cursorX += config.wordSpacing - config.letterSpacing;
  }

  return positioned;
}

// Group broken lines into pages
function groupIntoPages(
  brokenLines: BrokenLine[],
  config: PageConfig
): BrokenLine[][] {
  const linesPerPage = getLinesPerPage(config);
  const pages: BrokenLine[][] = [];
  let currentPage: BrokenLine[] = [];

  for (const line of brokenLines) {
    if (currentPage.length >= linesPerPage) {
      pages.push(currentPage);
      currentPage = [];
    }

    // Update line index relative to page
    currentPage.push({
      ...line,
      lineIndex: currentPage.length,
    });
  }

  // Don't forget the last page
  if (currentPage.length > 0) {
    pages.push(currentPage);
  }

  return pages;
}

// Calculate layout for all broken lines
export function calculateLayout(
  brokenLines: BrokenLine[],
  config: PageConfig
): LayoutResult {
  const pageGroups = groupIntoPages(brokenLines, config);
  const pages: LayoutPage[] = [];

  for (let pageIndex = 0; pageIndex < pageGroups.length; pageIndex++) {
    const pageLines = pageGroups[pageIndex];
    const layoutLines: LayoutLine[] = [];

    for (const brokenLine of pageLines) {
      const chars = positionLineCharacters(brokenLine, config, pageIndex);
      const lineY = getLineBaseline(brokenLine.lineIndex, config);

      layoutLines.push({
        chars,
        y: lineY,
        lineIndex: brokenLine.lineIndex,
        pageIndex,
      });
    }

    pages.push({
      lines: layoutLines,
      pageIndex,
    });
  }

  return {
    pages,
    totalPages: pages.length,
    config,
  };
}

// Get all positioned characters from layout result
export function getAllPositionedCharacters(
  layoutResult: LayoutResult
): PositionedCharacter[] {
  const chars: PositionedCharacter[] = [];

  for (const page of layoutResult.pages) {
    for (const line of page.lines) {
      chars.push(...line.chars);
    }
  }

  return chars;
}

// Get positioned characters for a specific page
export function getPageCharacters(
  layoutResult: LayoutResult,
  pageIndex: number
): PositionedCharacter[] {
  const page = layoutResult.pages[pageIndex];
  if (!page) return [];

  const chars: PositionedCharacter[] = [];
  for (const line of page.lines) {
    chars.push(...line.chars);
  }

  return chars;
}
