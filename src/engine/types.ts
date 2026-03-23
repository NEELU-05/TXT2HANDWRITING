// ================================
// Engine Types - Shared interfaces for the handwriting generation pipeline
// ================================

// ===== Parser Types =====

export type CharacterCategory =
  | 'letter'
  | 'digit'
  | 'punctuation'
  | 'space'
  | 'special'
  | 'unknown';

export interface ParsedCharacter {
  char: string;
  category: CharacterCategory;
  isUpperCase: boolean;
  index: number;
}

export interface ParsedWord {
  chars: ParsedCharacter[];
  raw: string;
  startIndex: number;
  endIndex: number;
}

export interface ParsedLine {
  index: number;
  words: ParsedWord[];
  raw: string;
  isEmpty: boolean;
}

export interface ParsedText {
  lines: ParsedLine[];
  metadata: TextMetadata;
}

export interface TextMetadata {
  totalChars: number;
  totalWords: number;
  totalLines: number;
  hasSpecialChars: boolean;
  unsupportedChars: string[];
}

// ===== Layout Types =====

export interface PageConfig {
  width: number;      // in pixels
  height: number;     // in pixels
  marginTop: number;
  marginRight: number;
  marginBottom: number;
  marginLeft: number;
  lineHeight: number;
  fontSize: number;
  letterSpacing: number;
  wordSpacing: number;
}

export interface PositionedCharacter {
  char: string;
  x: number;
  y: number;
  width: number;
  height: number;
  lineIndex: number;
  charIndex: number;
  pageIndex: number;
  category: CharacterCategory;
}

export interface LayoutLine {
  chars: PositionedCharacter[];
  y: number;
  lineIndex: number;
  pageIndex: number;
}

export interface LayoutPage {
  lines: LayoutLine[];
  pageIndex: number;
}

export interface LayoutResult {
  pages: LayoutPage[];
  totalPages: number;
  config: PageConfig;
}

// ===== Font Data Types =====

export interface CharacterVariant {
  id: number;
  paths: string[];
  width: number;
  height: number;
  baselineOffset: number;
  weight: number;
}

export interface CharacterData {
  variants: CharacterVariant[];
}

export interface FontMetrics {
  unitsPerEm: number;
  ascender: number;
  descender: number;
  xHeight: number;
  capHeight: number;
  defaultWidth: number;
}

export interface KerningPairs {
  [pair: string]: number;
}

export interface FontData {
  id: string;
  name: string;
  version: string;
  metrics: FontMetrics;
  characters: Record<string, CharacterData>;
  kerningPairs: KerningPairs;
}

// ===== Stroke Types =====

export interface CharacterStroke {
  char: string;
  paths: string[];
  x: number;
  y: number;
  width: number;
  height: number;
  variantId: number;
  transform: string;
  strokeWidth: number;
}

export interface StrokeResult {
  strokes: CharacterStroke[];
  pageIndex: number;
}

// ===== Variation Types =====

export interface VariationConfig {
  positionJitter: number;      // 0-3 pixels
  rotationVariance: number;    // 0-4 degrees
  strokeWidthVariation: number; // 0-0.3 (30%)
  spacingInconsistency: number; // 0-0.4 (40%)
  baselineDrift: number;       // 0-5 pixels
  masterIntensity: number;     // 0-1 (overall multiplier)
  seed: number;
}

export interface VariedCharacter extends CharacterStroke {
  rotation: number;
  jitterX: number;
  jitterY: number;
  widthMultiplier: number;
  baselineOffset: number;
}

// ===== Renderer Types =====

export type PaperType =
  | 'blank'
  | 'ruled-wide'
  | 'ruled-narrow'
  | 'grid'
  | 'dotted'
  | 'aged';

export interface PaperConfig {
  type: PaperType;
  backgroundColor: string;
  lineColor: string;
  lineSpacing: number;
  showMargin: boolean;
  marginLineColor: string;
}

export interface InkConfig {
  color: string;
  opacity: number;
  strokeWidth: number;
}

// ===== Style Types =====

export interface HandwritingStyle {
  id: string;
  name: string;
  description: string;
  preview: string;
  isPremium: boolean;
  fontDataPath: string;
}

// ===== Export Types =====

export type ExportFormat = 'png' | 'pdf' | 'svg' | 'jpg';

export interface ExportConfig {
  format: ExportFormat;
  dpi: number;
  quality: number;
  includeWatermark: boolean;
  pages: number[] | 'all';
}

export interface ExportResult {
  blob: Blob;
  filename: string;
  mimeType: string;
  pages: number;
}

// ===== Page Size Presets =====

export type PageSizePreset = 'a4' | 'letter' | 'legal' | 'a5' | 'custom';

export interface PageSizeConfig {
  preset: PageSizePreset;
  width: number;  // mm
  height: number; // mm
  orientation: 'portrait' | 'landscape';
}

export const PAGE_SIZES: Record<PageSizePreset, { width: number; height: number }> = {
  a4: { width: 210, height: 297 },
  letter: { width: 216, height: 279 },
  legal: { width: 216, height: 356 },
  a5: { width: 148, height: 210 },
  custom: { width: 210, height: 297 },
};

// ===== Constants =====

export const DEFAULT_VARIATION_CONFIG: VariationConfig = {
  positionJitter: 0.8,
  rotationVariance: 1.2,
  strokeWidthVariation: 0.1,
  spacingInconsistency: 0.15,
  baselineDrift: 1.5,
  masterIntensity: 0.65,
  seed: Date.now(),
};

export const DEFAULT_PAGE_CONFIG: PageConfig = {
  width: 794,     // A4 at 96 DPI
  height: 1123,
  marginTop: 60,
  marginRight: 40,
  marginBottom: 60,
  marginLeft: 72,
  lineHeight: 32,
  fontSize: 18,
  letterSpacing: 0.5,
  wordSpacing: 8,
};

export const DEFAULT_INK_CONFIG: InkConfig = {
  color: 'hsl(220, 85%, 35%)', // Blue ink
  opacity: 1,
  strokeWidth: 1.2,
};

export const DEFAULT_PAPER_CONFIG: PaperConfig = {
  type: 'ruled-wide',
  backgroundColor: '#ffffff',
  lineColor: '#d4d4d4',
  lineSpacing: 32,
  showMargin: true,
  marginLineColor: '#f5a5a5',
};

// ===== Effects Configuration =====
export type PressureProfile = 'ballpoint' | 'fountain' | 'pencil';
export type PaperTexture = 'none' | 'grain' | 'aged';

export interface EffectsConfig {
  /** Ink bleed intensity (0-1) */
  inkBleedIntensity: number;
  /** Paper texture type */
  paperTexture: PaperTexture;
  /** Pressure simulation profile */
  pressureProfile: PressureProfile;
  /** Enable/disable effects globally */
  enableEffects: boolean;
}

export const DEFAULT_EFFECTS_CONFIG: EffectsConfig = {
  inkBleedIntensity: 0.2,
  paperTexture: 'none',
  pressureProfile: 'ballpoint',
  enableEffects: true,
};
