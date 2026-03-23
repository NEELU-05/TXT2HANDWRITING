/**
 * PNG Exporter - Converts SVG to high-quality PNG images
 * Supports configurable DPI for print-quality output
 */

export interface PngExportOptions {
  width: number;
  height: number;
  dpi?: number;
  quality?: number;
}

// A4 dimensions at various DPI
export const A4_DIMENSIONS = {
  150: { width: 1240, height: 1754 },
  300: { width: 2480, height: 3508 },
  600: { width: 4960, height: 7016 },
} as const;

/**
 * Calculate pixel dimensions based on DPI
 * A4 at 72 DPI (screen) = 595 x 842
 * Scale factor = targetDPI / 72
 */
function calculateDimensions(
  baseWidth: number,
  baseHeight: number,
  dpi: number
): { width: number; height: number; _scale: number } {
  const _scale = dpi / 72;
  return {
    width: Math.round(baseWidth * _scale),
    height: Math.round(baseHeight * _scale),
    _scale,
  };
}

/**
 * Export SVG string to PNG blob at specified DPI
 * @param svgString - The SVG markup to convert
 * @param options - Export configuration including dimensions and DPI
 * @returns Promise resolving to PNG Blob
 */
export async function exportToPng(
  svgString: string,
  options: PngExportOptions
): Promise<Blob> {
  const { width, height, dpi = 300, quality = 1.0 } = options;

  // Calculate target dimensions at specified DPI
  const { width: targetWidth, height: targetHeight } = calculateDimensions(
    width,
    height,
    dpi
  );

  return new Promise((resolve, reject) => {
    // Create off-screen canvas at target DPI resolution
    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      reject(new Error('Failed to get canvas 2D context'));
      return;
    }

    // Enable high-quality image rendering
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Fill with white background (for paper appearance)
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, targetWidth, targetHeight);

    // Create an image from the SVG
    const img = new Image();

    // Handle cross-origin issues by using data URL
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const svgUrl = URL.createObjectURL(svgBlob);

    img.onload = () => {
      try {
        // Draw the SVG image _scaled to target dimensions
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

        // Clean up object URL
        URL.revokeObjectURL(svgUrl);

        // Convert canvas to PNG blob
        canvas.toBlob(
          (blob) => {
            if (blob) {
              resolve(blob);
            } else {
              reject(new Error('Failed to create PNG blob from canvas'));
            }
          },
          'image/png',
          quality
        );
      } catch (error) {
        URL.revokeObjectURL(svgUrl);
        reject(error);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(svgUrl);
      reject(new Error('Failed to load SVG image for PNG conversion'));
    };

    // Set source to trigger load
    img.src = svgUrl;
  });
}

/**
 * Export multiple SVG pages to PNG blobs
 * Useful for multi-page documents
 */
export async function exportPagesToPng(
  svgPages: string[],
  options: PngExportOptions
): Promise<Blob[]> {
  const blobs: Blob[] = [];

  for (const svgString of svgPages) {
    const blob = await exportToPng(svgString, options);
    blobs.push(blob);
  }

  return blobs;
}

/**
 * Get recommended dimensions for A4 at specific DPI
 */
export function getA4Dimensions(dpi: 150 | 300 | 600): { width: number; height: number } {
  return A4_DIMENSIONS[dpi];
}
