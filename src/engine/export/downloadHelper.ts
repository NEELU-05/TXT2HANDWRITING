/**
 * Download Helper - Utilities for triggering file downloads
 */

/**
 * Trigger a file download from a Blob
 * Creates a temporary anchor element to initiate the download
 * @param blob - The file content as a Blob
 * @param filename - The name for the downloaded file
 */
export function downloadBlob(blob: Blob, filename: string): void {
  // Create object URL for the blob
  const url = URL.createObjectURL(blob);

  // Create temporary anchor element
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;

  // Append to body (required for Firefox)
  document.body.appendChild(link);

  // Trigger the download
  link.click();

  // Clean up
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Generate a timestamped filename
 * Format: prefix_YYYYMMDD_HHMMSS.format
 * @param prefix - The base name for the file
 * @param format - The file extension (without dot)
 * @returns Formatted filename string
 */
export function generateFilename(prefix: string, format: string): string {
  const now = new Date();

  // Format date components with leading zeros
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');

  // Sanitize prefix (remove special characters)
  const sanitizedPrefix = prefix
    .replace(/[^a-zA-Z0-9-_]/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '');

  // Construct filename
  const timestamp = `${year}${month}${day}_${hours}${minutes}${seconds}`;
  const extension = format.startsWith('.') ? format.slice(1) : format;

  return `${sanitizedPrefix}_${timestamp}.${extension}`;
}

/**
 * Generate a simple filename with page number
 * @param prefix - The base name for the file
 * @param pageNumber - The page number (1-indexed)
 * @param format - The file extension (without dot)
 * @returns Formatted filename string
 */
export function generatePageFilename(
  prefix: string,
  pageNumber: number,
  format: string
): string {
  const sanitizedPrefix = prefix
    .replace(/[^a-zA-Z0-9-_]/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '');

  const extension = format.startsWith('.') ? format.slice(1) : format;
  const paddedPage = String(pageNumber).padStart(3, '0');

  return `${sanitizedPrefix}_page_${paddedPage}.${extension}`;
}

/**
 * Download multiple files with a delay between each
 * Helps prevent browser blocking rapid downloads
 * @param files - Array of blob and filename pairs
 * @param delayMs - Milliseconds to wait between downloads
 */
export async function downloadMultipleFiles(
  files: Array<{ blob: Blob; filename: string }>,
  delayMs: number = 500
): Promise<void> {
  for (let i = 0; i < files.length; i++) {
    const { blob, filename } = files[i];
    downloadBlob(blob, filename);

    // Add delay between downloads (except for the last one)
    if (i < files.length - 1) {
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
}
