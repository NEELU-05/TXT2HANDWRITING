import React, { useCallback, useMemo, useRef, useEffect } from 'react';
import {
  useStore,
  useSvgPages,
  useCurrentPage,
  usePreviewZoom,
  useInputText,
} from '../../store';
import styles from './Preview.module.css';

// Zoom level presets
const ZOOM_PRESETS = [25, 50, 75, 100, 125, 150, 200];
const MIN_ZOOM = 10;
const MAX_ZOOM = 300;
const ZOOM_STEP = 10;

export function Preview() {
  const svgPages = useSvgPages();
  const currentPage = useCurrentPage();
  const previewZoom = usePreviewZoom();
  const inputText = useInputText();

  const setCurrentPage = useStore((state) => state.setCurrentPage);
  const setPreviewZoom = useStore((state) => state.setPreviewZoom);
  const totalPages = useStore((state) => state.totalPages);

  const containerRef = useRef<HTMLDivElement>(null);
  const svgContainerRef = useRef<HTMLDivElement>(null);

  const hasPages = svgPages.length > 0;
  const hasText = inputText.trim().length > 0;
  const currentSvg = hasPages ? svgPages[currentPage] : null;

  // Zoom controls
  const handleZoomIn = useCallback(() => {
    setPreviewZoom(Math.min(previewZoom + ZOOM_STEP, MAX_ZOOM));
  }, [previewZoom, setPreviewZoom]);

  const handleZoomOut = useCallback(() => {
    setPreviewZoom(Math.max(previewZoom - ZOOM_STEP, MIN_ZOOM));
  }, [previewZoom, setPreviewZoom]);

  const handleZoomChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      setPreviewZoom(Number(e.target.value));
    },
    [setPreviewZoom]
  );

  const handleZoomReset = useCallback(() => {
    setPreviewZoom(75);
  }, [setPreviewZoom]);

  // Page navigation
  const handlePrevPage = useCallback(() => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  }, [currentPage, setCurrentPage]);

  const handleNextPage = useCallback(() => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  }, [currentPage, totalPages, setCurrentPage]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.key) {
        case 'ArrowLeft':
          handlePrevPage();
          break;
        case 'ArrowRight':
          handleNextPage();
          break;
        case '+':
        case '=':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            handleZoomIn();
          }
          break;
        case '-':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            handleZoomOut();
          }
          break;
        case '0':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            handleZoomReset();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrevPage, handleNextPage, handleZoomIn, handleZoomOut, handleZoomReset]);

  // Mouse wheel zoom
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const delta = e.deltaY > 0 ? -ZOOM_STEP : ZOOM_STEP;
        setPreviewZoom(Math.max(MIN_ZOOM, Math.min(previewZoom + delta, MAX_ZOOM)));
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, [previewZoom, setPreviewZoom]);

  // Render SVG content
  const svgContent = useMemo(() => {
    if (!currentSvg) return null;
    return { __html: currentSvg };
  }, [currentSvg]);

  return (
    <div className={styles.container} ref={containerRef}>
      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.toolbarSection}>
          <span className={styles.toolbarLabel}>Preview</span>
        </div>

        <div className={styles.toolbarSection}>
          {/* Zoom controls */}
          <div className={styles.zoomControls}>
            <button
              type="button"
              className={styles.zoomButton}
              onClick={handleZoomOut}
              disabled={previewZoom <= MIN_ZOOM}
              aria-label="Zoom out"
              title="Zoom out (Ctrl+-)"
            >
              <ZoomOutIcon />
            </button>

            <select
              className={styles.zoomSelect}
              value={previewZoom}
              onChange={handleZoomChange}
              aria-label="Zoom level"
            >
              {ZOOM_PRESETS.map((zoom) => (
                <option key={zoom} value={zoom}>
                  {zoom}%
                </option>
              ))}
              {!ZOOM_PRESETS.includes(previewZoom) && (
                <option value={previewZoom}>{previewZoom}%</option>
              )}
            </select>

            <button
              type="button"
              className={styles.zoomButton}
              onClick={handleZoomIn}
              disabled={previewZoom >= MAX_ZOOM}
              aria-label="Zoom in"
              title="Zoom in (Ctrl++)"
            >
              <ZoomInIcon />
            </button>

            <button
              type="button"
              className={styles.zoomButton}
              onClick={handleZoomReset}
              aria-label="Reset zoom"
              title="Reset zoom (Ctrl+0)"
            >
              <ResetIcon />
            </button>
          </div>
        </div>
      </div>

      {/* Canvas area */}
      <div className={styles.canvas}>
        {!hasText && (
          <div className={styles.placeholder}>
            <PlaceholderIcon />
            <h3 className={styles.placeholderTitle}>No text entered</h3>
            <p className={styles.placeholderText}>
              Type or paste text in the input area to see it rendered as handwriting
            </p>
          </div>
        )}

        {hasText && !hasPages && (
          <div className={styles.placeholder}>
            <LoadingIcon />
            <h3 className={styles.placeholderTitle}>Generating preview...</h3>
            <p className={styles.placeholderText}>
              Your handwritten text will appear here
            </p>
          </div>
        )}

        {hasPages && currentSvg && (
          <div
            className={styles.svgContainer}
            ref={svgContainerRef}
            style={{
              transform: `scale(${previewZoom / 100})`,
              transformOrigin: 'center center',
            }}
          >
            <div
              className={styles.svgWrapper}
              dangerouslySetInnerHTML={svgContent!}
            />
          </div>
        )}
      </div>

      {/* Page navigation */}
      {totalPages > 1 && (
        <div className={styles.pagination}>
          <button
            type="button"
            className={styles.pageButton}
            onClick={handlePrevPage}
            disabled={currentPage === 0}
            aria-label="Previous page"
          >
            <ChevronLeftIcon />
          </button>

          <span className={styles.pageInfo}>
            Page {currentPage + 1} of {totalPages}
          </span>

          <button
            type="button"
            className={styles.pageButton}
            onClick={handleNextPage}
            disabled={currentPage === totalPages - 1}
            aria-label="Next page"
          >
            <ChevronRightIcon />
          </button>
        </div>
      )}
    </div>
  );
}

// Icon components
function ZoomInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="7" cy="7" r="5" />
      <path d="M11 11L14 14" />
      <path d="M7 5V9M5 7H9" />
    </svg>
  );
}

function ZoomOutIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="7" cy="7" r="5" />
      <path d="M11 11L14 14" />
      <path d="M5 7H9" />
    </svg>
  );
}

function ResetIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M2 8a6 6 0 1 1 1.5 4" />
      <path d="M2 12V8h4" />
    </svg>
  );
}

function ChevronLeftIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M10 4L6 8L10 12" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M6 4L10 8L6 12" />
    </svg>
  );
}

function PlaceholderIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="8" y="8" width="48" height="48" rx="4" />
      <path d="M16 24H48M16 32H40M16 40H44" />
    </svg>
  );
}

function LoadingIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="32" cy="32" r="24" strokeOpacity="0.2" />
      <path d="M32 8a24 24 0 0 1 24 24" strokeLinecap="round">
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 32 32"
          to="360 32 32"
          dur="1s"
          repeatCount="indefinite"
        />
      </path>
    </svg>
  );
}
