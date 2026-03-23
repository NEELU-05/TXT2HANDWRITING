import type { PageConfig, PageSizePreset } from '../types';
import { PAGE_SIZES, DEFAULT_PAGE_CONFIG } from '../types';

// DPI for screen rendering
export const SCREEN_DPI = 96;

// Convert mm to pixels at given DPI
export function mmToPixels(mm: number, dpi: number = SCREEN_DPI): number {
  return (mm / 25.4) * dpi;
}

// Convert pixels to mm at given DPI
export function pixelsToMm(pixels: number, dpi: number = SCREEN_DPI): number {
  return (pixels / dpi) * 25.4;
}

// Get page dimensions in pixels from preset
export function getPageDimensions(
  preset: PageSizePreset,
  orientation: 'portrait' | 'landscape' = 'portrait',
  dpi: number = SCREEN_DPI
): { width: number; height: number } {
  const size = PAGE_SIZES[preset];
  const widthMm = orientation === 'portrait' ? size.width : size.height;
  const heightMm = orientation === 'portrait' ? size.height : size.width;

  return {
    width: Math.round(mmToPixels(widthMm, dpi)),
    height: Math.round(mmToPixels(heightMm, dpi)),
  };
}

// Create page config with defaults
export function createPageConfig(
  overrides: Partial<PageConfig> = {}
): PageConfig {
  return {
    ...DEFAULT_PAGE_CONFIG,
    ...overrides,
  };
}

// Calculate content area (excluding margins)
export function getContentArea(config: PageConfig): {
  x: number;
  y: number;
  width: number;
  height: number;
} {
  return {
    x: config.marginLeft,
    y: config.marginTop,
    width: config.width - config.marginLeft - config.marginRight,
    height: config.height - config.marginTop - config.marginBottom,
  };
}

// Calculate how many lines fit on a page
export function getLinesPerPage(config: PageConfig): number {
  const contentArea = getContentArea(config);
  return Math.floor(contentArea.height / config.lineHeight);
}

// Calculate baseline position for a line
export function getLineBaseline(
  lineIndex: number,
  config: PageConfig
): number {
  return config.marginTop + (lineIndex + 1) * config.lineHeight;
}

// Check if position is within content area
export function isWithinContentArea(
  x: number,
  y: number,
  config: PageConfig
): boolean {
  const area = getContentArea(config);
  return (
    x >= area.x &&
    x <= area.x + area.width &&
    y >= area.y &&
    y <= area.y + area.height
  );
}
