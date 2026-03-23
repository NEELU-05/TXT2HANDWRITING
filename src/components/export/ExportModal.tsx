/**
 * ExportModal - Modal dialog for exporting handwritten pages
 * Supports PNG, PDF, and SVG formats with configurable settings
 */

import React, { useState, useCallback } from 'react';
import { useStore } from '../../store';
import {
  exportToPng,
  exportToPDF,
  exportToSvg,
  downloadBlob,
  downloadPDF,
  generateFilename,
  generatePageFilename,
  downloadMultipleFiles,
} from '../../engine/export';
import styles from './ExportModal.module.css';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type DpiOption = 150 | 300 | 600;
type ExportScope = 'current' | 'all';

interface DpiInfo {
  value: DpiOption;
  label: string;
  description: string;
}

const DPI_OPTIONS: DpiInfo[] = [
  { value: 150, label: '150 DPI', description: 'Web / Screen' },
  { value: 300, label: '300 DPI', description: 'Print Quality' },
  { value: 600, label: '600 DPI', description: 'High Resolution' },
];

// A4 base dimensions at 72 DPI (screen)
const A4_BASE = { width: 595, height: 842 };

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose }) => {
  const [selectedDpi, setSelectedDpi] = useState<DpiOption>(300);
  const [exportScope, setExportScope] = useState<ExportScope>('current');
  const [isExportingLocal, setIsExportingLocal] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  // Get state from store
  const svgPages = useStore((state) => state.svgPages);
  const currentPage = useStore((state) => state.currentPage);
  const setIsExporting = useStore((state) => state.setIsExporting);

  const handleExport = useCallback(async () => {
    if (svgPages.length === 0) {
      setError('No pages to export. Please generate a preview first.');
      return;
    }

    setIsExportingLocal(true);
    setIsExporting(true);
    setError(null);
    setProgress(0);

    try {
      const pagesToExport =
        exportScope === 'current'
          ? [{ svg: svgPages[currentPage], pageNum: currentPage + 1 }]
          : svgPages.map((svg, index) => ({ svg, pageNum: index + 1 }));

      const exportOptions = {
        width: A4_BASE.width,
        height: A4_BASE.height,
        dpi: selectedDpi,
        quality: 1.0,
      };

      if (pagesToExport.length === 1) {
        // Single page export
        const { svg, pageNum } = pagesToExport[0];
        const blob = await exportToPng(svg, exportOptions);
        const filename = generateFilename(`handwriting_page_${pageNum}`, 'png');
        downloadBlob(blob, filename);
        setProgress(100);
      } else {
        // Multi-page export
        const files: Array<{ blob: Blob; filename: string }> = [];

        for (let i = 0; i < pagesToExport.length; i++) {
          const { svg, pageNum } = pagesToExport[i];
          const blob = await exportToPng(svg, exportOptions);
          const filename = generatePageFilename('handwriting', pageNum, 'png');
          files.push({ blob, filename });
          setProgress(Math.round(((i + 1) / pagesToExport.length) * 100));
        }

        // Download all files with small delay between each
        await downloadMultipleFiles(files, 300);
      }

      // Close modal after successful export
      setTimeout(() => {
        onClose();
      }, 500);
    } catch (err) {
      console.error('Export failed:', err);
      setError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred during export.'
      );
    } finally {
      setIsExportingLocal(false);
      setIsExporting(false);
    }
  }, [svgPages, currentPage, exportScope, selectedDpi, setIsExporting, onClose]);

  const handleBackdropClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget && !isExportingLocal) {
        onClose();
      }
    },
    [isExportingLocal, onClose]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Escape' && !isExportingLocal) {
        onClose();
      }
    },
    [isExportingLocal, onClose]
  );

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className={styles.backdrop}
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      tabIndex={-1}
    >
      <div className={styles.modal}>
        {/* Header */}
        <div className={styles.header}>
          <h2 id="export-modal-title" className={styles.title}>
            Export to PNG
          </h2>
          <button
            className={styles.closeButton}
            onClick={onClose}
            disabled={isExportingLocal}
            aria-label="Close modal"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M15 5L5 15M5 5l10 10" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className={styles.content}>
          {/* Export Scope Selection */}
          <div className={styles.section}>
            <label className={styles.sectionLabel}>Export Pages</label>
            <div className={styles.radioGroup}>
              <label className={styles.radioOption}>
                <input
                  type="radio"
                  name="exportScope"
                  value="current"
                  checked={exportScope === 'current'}
                  onChange={() => setExportScope('current')}
                  disabled={isExportingLocal}
                />
                <span className={styles.radioLabel}>
                  Current Page ({currentPage + 1})
                </span>
              </label>
              <label className={styles.radioOption}>
                <input
                  type="radio"
                  name="exportScope"
                  value="all"
                  checked={exportScope === 'all'}
                  onChange={() => setExportScope('all')}
                  disabled={isExportingLocal || svgPages.length <= 1}
                />
                <span className={styles.radioLabel}>
                  All Pages ({svgPages.length})
                </span>
              </label>
            </div>
          </div>

          {/* DPI Selection */}
          <div className={styles.section}>
            <label className={styles.sectionLabel}>Quality (DPI)</label>
            <div className={styles.dpiOptions}>
              {DPI_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  className={`${styles.dpiButton} ${
                    selectedDpi === option.value ? styles.dpiButtonActive : ''
                  }`}
                  onClick={() => setSelectedDpi(option.value)}
                  disabled={isExportingLocal}
                >
                  <span className={styles.dpiValue}>{option.label}</span>
                  <span className={styles.dpiDescription}>{option.description}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Info Box */}
          <div className={styles.infoBox}>
            <svg
              className={styles.infoIcon}
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
            >
              <path d="M8 0a8 8 0 100 16A8 8 0 008 0zm.75 12h-1.5V7h1.5v5zm0-6.5h-1.5v-1.5h1.5v1.5z" />
            </svg>
            <span className={styles.infoText}>
              Higher DPI produces larger files but better print quality.
              300 DPI is recommended for most uses.
            </span>
          </div>

          {/* Error Message */}
          {error && (
            <div className={styles.errorBox}>
              <svg
                className={styles.errorIcon}
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="currentColor"
              >
                <path d="M8 0a8 8 0 100 16A8 8 0 008 0zm1 12H7v-2h2v2zm0-3H7V4h2v5z" />
              </svg>
              <span className={styles.errorText}>{error}</span>
            </div>
          )}

          {/* Progress Bar */}
          {isExportingLocal && (
            <div className={styles.progressContainer}>
              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className={styles.progressText}>
                Exporting... {progress}%
              </span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className={styles.footer}>
          <button
            className={styles.cancelButton}
            onClick={onClose}
            disabled={isExportingLocal}
          >
            Cancel
          </button>
          <button
            className={styles.exportButton}
            onClick={handleExport}
            disabled={isExportingLocal || svgPages.length === 0}
          >
            {isExportingLocal ? (
              <>
                <span className={styles.spinner} />
                Exporting...
              </>
            ) : (
              <>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M8 2v8M4 6l4 4 4-4M2 14h12" />
                </svg>
                Export
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;
