import type { PaperConfig, PaperType, PageConfig } from '../types';

// Get paper background color
export function getPaperBackgroundColor(paperType: PaperType): string {
  switch (paperType) {
    case 'aged':
      return '#f5f0e6';
    default:
      return '#ffffff';
  }
}

// Get line color for ruled paper
export function getRuledLineColor(paperType: PaperType): string {
  switch (paperType) {
    case 'aged':
      return '#d4c8b8';
    default:
      return '#e0e0e0';
  }
}

// Generate ruled lines SVG elements
export function generateRuledLines(
  config: PageConfig,
  paperType: PaperType,
  lineSpacing?: number
): string {
  const spacing = lineSpacing || config.lineHeight;
  const lineColor = getRuledLineColor(paperType);
  const lines: string[] = [];

  // Start from first baseline position
  let y = config.marginTop + spacing;

  while (y < config.height - config.marginBottom) {
    lines.push(
      `<line x1="${config.marginLeft}" y1="${y}" x2="${config.width - config.marginRight}" y2="${y}" stroke="${lineColor}" stroke-width="0.5"/>`
    );
    y += spacing;
  }

  return lines.join('\n');
}

// Generate grid lines
export function generateGridLines(config: PageConfig, gridSize: number = 20): string {
  const lineColor = '#e0e0e0';
  const lines: string[] = [];

  // Vertical lines
  for (let x = config.marginLeft; x <= config.width - config.marginRight; x += gridSize) {
    lines.push(
      `<line x1="${x}" y1="${config.marginTop}" x2="${x}" y2="${config.height - config.marginBottom}" stroke="${lineColor}" stroke-width="0.3"/>`
    );
  }

  // Horizontal lines
  for (let y = config.marginTop; y <= config.height - config.marginBottom; y += gridSize) {
    lines.push(
      `<line x1="${config.marginLeft}" y1="${y}" x2="${config.width - config.marginRight}" y2="${y}" stroke="${lineColor}" stroke-width="0.3"/>`
    );
  }

  return lines.join('\n');
}

// Generate dot grid
export function generateDotGrid(config: PageConfig, dotSpacing: number = 20): string {
  const dotColor = '#c0c0c0';
  const dots: string[] = [];

  for (let x = config.marginLeft; x <= config.width - config.marginRight; x += dotSpacing) {
    for (let y = config.marginTop; y <= config.height - config.marginBottom; y += dotSpacing) {
      dots.push(
        `<circle cx="${x}" cy="${y}" r="0.8" fill="${dotColor}"/>`
      );
    }
  }

  return dots.join('\n');
}

// Generate margin line (red line on left)
export function generateMarginLine(config: PageConfig): string {
  const marginX = config.marginLeft - 8;
  return `<line x1="${marginX}" y1="${config.marginTop}" x2="${marginX}" y2="${config.height - config.marginBottom}" stroke="#f5a5a5" stroke-width="1"/>`;
}

// Generate complete paper background
export function generatePaperBackground(
  config: PageConfig,
  paperConfig: PaperConfig
): string {
  const bgColor = getPaperBackgroundColor(paperConfig.type);
  const elements: string[] = [];

  // Background rectangle
  elements.push(
    `<rect x="0" y="0" width="${config.width}" height="${config.height}" fill="${bgColor}"/>`
  );

  // Paper-specific elements
  switch (paperConfig.type) {
    case 'ruled-wide':
      elements.push(generateRuledLines(config, 'ruled-wide', 32));
      if (paperConfig.showMargin) {
        elements.push(generateMarginLine(config));
      }
      break;

    case 'ruled-narrow':
      elements.push(generateRuledLines(config, 'ruled-narrow', 24));
      if (paperConfig.showMargin) {
        elements.push(generateMarginLine(config));
      }
      break;

    case 'grid':
      elements.push(generateGridLines(config, 20));
      break;

    case 'dotted':
      elements.push(generateDotGrid(config, 20));
      break;

    case 'aged':
      elements.push(generateRuledLines(config, 'aged', 32));
      // Add aged paper effects via filter
      break;

    case 'blank':
    default:
      // Just the background color
      break;
  }

  return `<g id="paper-background">\n${elements.join('\n')}\n</g>`;
}
