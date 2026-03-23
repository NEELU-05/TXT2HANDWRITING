/**
 * SVG Exporter - Export raw SVG for download
 */

/**
 * Convert SVG string to a downloadable Blob
 * @param svgString - The SVG markup to export
 * @returns Blob containing the SVG data
 */
export function exportToSvg(svgString: string): Blob {
  // Ensure the SVG has proper XML declaration and encoding
  let finalSvg = svgString;

  // Add XML declaration if not present
  if (!svgString.trim().startsWith('<?xml')) {
    finalSvg = '<?xml version="1.0" encoding="UTF-8"?>\n' + svgString;
  }

  // Create and return the blob with proper MIME type
  return new Blob([finalSvg], { type: 'image/svg+xml;charset=utf-8' });
}

/**
 * Export multiple SVG pages to Blobs
 * @param svgPages - Array of SVG strings
 * @returns Array of SVG Blobs
 */
export function exportPagesToSvg(svgPages: string[]): Blob[] {
  return svgPages.map((svg) => exportToSvg(svg));
}

/**
 * Prepare SVG string for export by cleaning up and optimizing
 * @param svgString - The raw SVG string
 * @returns Cleaned SVG string
 */
export function prepareSvgForExport(svgString: string): string {
  let svg = svgString;

  // Ensure proper xmlns attributes
  if (!svg.includes('xmlns="http://www.w3.org/2000/svg"')) {
    svg = svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
  }

  // Add xmlns:xlink if using xlink:href
  if (svg.includes('xlink:href') && !svg.includes('xmlns:xlink')) {
    svg = svg.replace(
      'xmlns="http://www.w3.org/2000/svg"',
      'xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"'
    );
  }

  return svg;
}

/**
 * Get SVG dimensions from string
 * @param svgString - The SVG markup
 * @returns Object with width and height, or null if not found
 */
export function getSvgDimensions(
  svgString: string
): { width: number; height: number } | null {
  // Try to extract width and height attributes
  const widthMatch = svgString.match(/width=["']([0-9.]+)/);
  const heightMatch = svgString.match(/height=["']([0-9.]+)/);

  if (widthMatch && heightMatch) {
    return {
      width: parseFloat(widthMatch[1]),
      height: parseFloat(heightMatch[1]),
    };
  }

  // Try to extract from viewBox
  const viewBoxMatch = svgString.match(/viewBox=["']([^"']+)/);
  if (viewBoxMatch) {
    const [, , width, height] = viewBoxMatch[1].split(/\s+/).map(parseFloat);
    if (!isNaN(width) && !isNaN(height)) {
      return { width, height };
    }
  }

  return null;
}
