import { jsPDF } from 'jspdf';

export interface PDFExportOptions {
  pageWidth: number;
  pageHeight: number;
  margins: { top: number; bottom: number; left: number; right: number };
  pageSize: 'A4' | 'Letter' | 'Legal';
  orientation: 'portrait' | 'landscape';
  dpi: number;
  title?: string;
}

const PAGE_SIZES = {
  A4: { width: 210, height: 297 }, // mm
  Letter: { width: 215.9, height: 279.4 }, // mm
  Legal: { width: 215.9, height: 355.6 }, // mm
};

export async function exportToPDF(
  svgPages: string[],
  options: Partial<PDFExportOptions> = {}
): Promise<Blob> {
  const pageSize = options.pageSize || 'A4';
  const orientation = options.orientation || 'portrait';
  const dimensions = PAGE_SIZES[pageSize];

  const width = orientation === 'portrait' ? dimensions.width : dimensions.height;
  const height = orientation === 'portrait' ? dimensions.height : dimensions.width;

  const doc = new jsPDF({
    orientation,
    unit: 'mm',
    format: pageSize.toLowerCase() as 'a4' | 'letter' | 'legal',
  });

  for (let i = 0; i < svgPages.length; i++) {
    if (i > 0) {
      doc.addPage();
    }

    // Convert SVG to image data
    const imageData = await svgToImageData(svgPages[i], width * 3, height * 3);

    // Add image to PDF
    doc.addImage(imageData, 'PNG', 0, 0, width, height);
  }

  // Add metadata
  if (options.title) {
    doc.setProperties({
      title: options.title,
      creator: 'AI Handwriting Generator',
    });
  }

  return doc.output('blob');
}

async function svgToImageData(
  svgString: string,
  width: number,
  height: number
): Promise<string> {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      reject(new Error('Could not get canvas context'));
      return;
    }

    canvas.width = width;
    canvas.height = height;

    const img = new Image();
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      // Fill white background
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, width, height);

      // Draw SVG
      ctx.drawImage(img, 0, 0, width, height);
      URL.revokeObjectURL(url);

      resolve(canvas.toDataURL('image/png'));
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load SVG'));
    };

    img.src = url;
  });
}

export function downloadPDF(blob: Blob, filename: string = 'handwriting.pdf'): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
