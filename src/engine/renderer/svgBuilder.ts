import type {
  PageConfig,
  PaperConfig,
  InkConfig,
  FontData,
  PositionedCharacter,
  VariationConfig,
} from '../types';
import { generatePaperBackground } from './paper';
import { createFilterDefs } from './filters';
import { lookupCharacter, calculateScale } from '../strokes';
import { selectVariant, SeededRNG } from '../strokes/variantSelector';
import { VariationController } from '../variation';
import { scalePath } from '../strokes/pathScaler';

// Build SVG for a single character
export function buildCharacterSVG(
  char: PositionedCharacter,
  fontData: FontData,
  inkConfig: InkConfig,
  variantId: number,
  variation?: { x: number; y: number; rotation: number; strokeWidthMultiplier: number }
): string {
  const charData = lookupCharacter(fontData, char.char);

  if (!charData || charData.variants.length === 0) {
    // Skip unsupported characters
    return '';
  }

  const variant = charData.variants[variantId] || charData.variants[0];
  if (variant.paths.length === 0) {
    // Space character
    return '';
  }

  const scale = calculateScale(fontData.metrics, char.height);
  const x = variation?.x ?? char.x;
  const y = variation?.y ?? char.y;
  const rotation = variation?.rotation ?? 0;
  const strokeWidth = inkConfig.strokeWidth * (variation?.strokeWidthMultiplier ?? 1);

  // Adjust y for baseline (font coordinates have y=0 at baseline)
  const baselineY = y - (fontData.metrics.ascender * scale);

  // Build paths
  const paths = variant.paths.map(pathStr => {
    const scaledPath = scalePath(pathStr, scale, x, baselineY);
    return `<path d="${scaledPath}" fill="none" stroke="${inkConfig.color}" stroke-opacity="${inkConfig.opacity}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"/>`;
  });

  // Wrap in group with rotation if needed
  if (rotation !== 0) {
    const centerX = x + (variant.width * scale) / 2;
    const centerY = baselineY + (fontData.metrics.xHeight * scale) / 2;
    return `<g transform="rotate(${rotation}, ${centerX}, ${centerY})">${paths.join('')}</g>`;
  }

  return paths.join('');
}

// Build complete SVG for a page
export function buildPageSVG(
  pageConfig: PageConfig,
  paperConfig: PaperConfig,
  inkConfig: InkConfig,
  fontData: FontData,
  characters: PositionedCharacter[],
  variationConfig: VariationConfig
): string {
  const rng = new SeededRNG(variationConfig.seed);
  const variationController = new VariationController(variationConfig);

  // Group characters by line for variation context
  const lineGroups = new Map<number, PositionedCharacter[]>();
  for (const char of characters) {
    const lineChars = lineGroups.get(char.lineIndex) || [];
    lineChars.push(char);
    lineGroups.set(char.lineIndex, lineChars);
  }

  // Build character SVGs
  const characterSVGs: string[] = [];
  let lastVariantId = -1;

  for (const char of characters) {
    const lineChars = lineGroups.get(char.lineIndex) || [];
    const charData = lookupCharacter(fontData, char.char);

    // Select variant
    let variantId = 0;
    if (charData && charData.variants.length > 0) {
      const variant = selectVariant(charData.variants, rng, lastVariantId);
      variantId = variant.id;
      lastVariantId = variantId;
    }

    // Apply variation
    const variation = variationController.applyVariation(
      char,
      char.charIndex,
      char.lineIndex,
      lineChars.length
    );

    const charSVG = buildCharacterSVG(char, fontData, inkConfig, variantId, variation);
    if (charSVG) {
      characterSVGs.push(charSVG);
    }
  }

  // Combine all elements
  const elements = [
    createFilterDefs({ inkBleed: false }),
    generatePaperBackground(pageConfig, paperConfig),
    `<g id="text-layer">${characterSVGs.join('\n')}</g>`,
  ];

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${pageConfig.width} ${pageConfig.height}" width="${pageConfig.width}" height="${pageConfig.height}">
${elements.join('\n')}
</svg>`;
}

// Simple SVG string escaping
export function escapeSVG(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
