import type {
  PageConfig,
  PaperConfig,
  InkConfig,
  VariationConfig,
  FontData,
} from './types';
import {
  DEFAULT_INK_CONFIG,
  DEFAULT_PAPER_CONFIG,
  DEFAULT_VARIATION_CONFIG,
} from './types';
import { tokenize, countStatistics, validateInput } from './parser';
import { breakAllLines, calculateLayout, createPageConfig } from './layout';
import { loadFont } from './strokes';
import { buildPageSVG } from './renderer';

export interface PipelineConfig {
  pageConfig: PageConfig;
  paperConfig: PaperConfig;
  inkConfig: InkConfig;
  variationConfig: VariationConfig;
  fontId: string;
}

export interface PipelineResult {
  svg: string[];
  totalPages: number;
  totalChars: number;
  totalWords: number;
  totalLines: number;
}

// Main handwriting generation pipeline
export class PipelineController {
  private config: PipelineConfig;
  private fontData: FontData | null = null;

  constructor(config: Partial<PipelineConfig> = {}) {
    this.config = {
      pageConfig: config.pageConfig || createPageConfig(),
      paperConfig: config.paperConfig || { ...DEFAULT_PAPER_CONFIG },
      inkConfig: config.inkConfig || { ...DEFAULT_INK_CONFIG },
      variationConfig: config.variationConfig || { ...DEFAULT_VARIATION_CONFIG },
      fontId: config.fontId || 'clean-print',
    };
  }

  // Update configuration
  updateConfig(config: Partial<PipelineConfig>): void {
    this.config = {
      ...this.config,
      ...config,
    };
  }

  // Load font data
  async loadFont(): Promise<void> {
    this.fontData = await loadFont(this.config.fontId);
  }

  // Generate handwriting from text
  async generate(text: string): Promise<PipelineResult> {
    // Validate input
    const validation = validateInput(text);
    if (!validation.isValid) {
      throw new Error(validation.errors.join(', '));
    }

    // Load font if not loaded
    if (!this.fontData || this.fontData.id !== this.config.fontId) {
      await this.loadFont();
    }

    if (!this.fontData) {
      throw new Error('Failed to load font data');
    }

    // Parse text
    const parsedLines = tokenize(text);
    const stats = countStatistics(parsedLines);

    // Break lines (word wrap)
    const brokenLines = breakAllLines(parsedLines, this.config.pageConfig);

    // Calculate layout
    const layoutResult = calculateLayout(brokenLines, this.config.pageConfig);

    // Generate SVG for each page
    const svgPages: string[] = [];

    for (const page of layoutResult.pages) {
      const characters = page.lines.flatMap(line => line.chars);

      const svg = buildPageSVG(
        this.config.pageConfig,
        this.config.paperConfig,
        this.config.inkConfig,
        this.fontData,
        characters,
        this.config.variationConfig
      );

      svgPages.push(svg);
    }

    return {
      svg: svgPages,
      totalPages: layoutResult.totalPages,
      totalChars: stats.totalChars,
      totalWords: stats.totalWords,
      totalLines: stats.totalLines,
    };
  }

  // Generate new seed (for regenerate feature)
  regenerateSeed(): number {
    const newSeed = Date.now();
    this.config.variationConfig = {
      ...this.config.variationConfig,
      seed: newSeed,
    };
    return newSeed;
  }

  // Get current configuration
  getConfig(): PipelineConfig {
    return { ...this.config };
  }
}

// Create default pipeline controller
export function createPipeline(config?: Partial<PipelineConfig>): PipelineController {
  return new PipelineController(config);
}
