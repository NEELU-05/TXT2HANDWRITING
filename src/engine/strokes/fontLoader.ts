import type { FontData } from '../types';

// Cache for loaded fonts
const fontCache = new Map<string, FontData>();

// Available fonts
export const AVAILABLE_FONTS = [
  { id: 'clean-print', name: 'Clean Print', path: '/fonts/clean-print.json', isPremium: false },
  { id: 'casual-script', name: 'Casual Script', path: '/fonts/casual-script.json', isPremium: false },
  { id: 'student-messy', name: 'Student Messy', path: '/fonts/student-messy.json', isPremium: false },
] as const;

// Load font data from JSON file
export async function loadFont(fontId: string): Promise<FontData> {
  // Check cache first
  if (fontCache.has(fontId)) {
    return fontCache.get(fontId)!;
  }

  // Find font config
  const fontConfig = AVAILABLE_FONTS.find(f => f.id === fontId);
  if (!fontConfig) {
    throw new Error(`Unknown font: ${fontId}`);
  }

  try {
    const response = await fetch(fontConfig.path);
    if (!response.ok) {
      throw new Error(`Failed to load font: ${response.statusText}`);
    }

    const fontData: FontData = await response.json();

    // Validate font data
    if (!fontData.id || !fontData.characters || !fontData.metrics) {
      throw new Error('Invalid font data format');
    }

    // Store in cache
    fontCache.set(fontId, fontData);

    return fontData;
  } catch (error) {
    console.error(`Error loading font ${fontId}:`, error);
    throw error;
  }
}

// Preload multiple fonts
export async function preloadFonts(fontIds: string[]): Promise<void> {
  await Promise.all(fontIds.map(id => loadFont(id)));
}

// Get font from cache (must be loaded first)
export function getFont(fontId: string): FontData | undefined {
  return fontCache.get(fontId);
}

// Check if font is loaded
export function isFontLoaded(fontId: string): boolean {
  return fontCache.has(fontId);
}

// Clear font cache
export function clearFontCache(): void {
  fontCache.clear();
}

// Get font metrics
export function getFontMetrics(fontData: FontData) {
  return fontData.metrics;
}
