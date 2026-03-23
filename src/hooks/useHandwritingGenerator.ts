import { useEffect, useRef, useCallback } from 'react';
import { useDebouncedCallback } from 'use-debounce';
import { useStore } from '../store';
import { PipelineController } from '../engine';

/**
 * Main hook that handles handwriting generation
 * - Loads font data when style changes
 * - Generates SVG when text, style, or settings change (debounced 200ms)
 * - Uses the pipeline: parse text -> layout -> generate strokes -> apply variation -> render SVG
 * - Updates store with generated SVG pages
 */
export function useHandwritingGenerator() {
  const pipelineRef = useRef<PipelineController | null>(null);

  // Get state from store
  const inputText = useStore((state) => state.inputText);
  const selectedStyle = useStore((state) => state.selectedStyle);
  const pageConfig = useStore((state) => state.pageConfig);
  const paperConfig = useStore((state) => state.paperConfig);
  const inkConfig = useStore((state) => state.inkConfig);
  const variationConfig = useStore((state) => state.variationConfig);

  // Get actions from store
  const setSvgPages = useStore((state) => state.setSvgPages);
  const setTotalPages = useStore((state) => state.setTotalPages);
  const setIsLoading = useStore((state) => state.setIsLoading);

  // Initialize pipeline controller
  useEffect(() => {
    pipelineRef.current = new PipelineController({
      pageConfig,
      paperConfig,
      inkConfig,
      variationConfig,
      fontId: selectedStyle,
    });
  }, []);

  // Generate handwriting function
  const generateHandwriting = useCallback(async () => {
    if (!pipelineRef.current) return;

    // Skip generation if no text
    if (!inputText.trim()) {
      setSvgPages([]);
      setTotalPages(0);
      return;
    }

    setIsLoading(true);

    try {
      // Update pipeline configuration
      pipelineRef.current.updateConfig({
        pageConfig,
        paperConfig,
        inkConfig,
        variationConfig,
        fontId: selectedStyle,
      });

      // Generate SVG pages
      const result = await pipelineRef.current.generate(inputText);

      // Update store with results
      setSvgPages(result.svg);
      setTotalPages(result.totalPages);
    } catch (error) {
      console.error('Error generating handwriting:', error);
      setSvgPages([]);
      setTotalPages(0);
    } finally {
      setIsLoading(false);
    }
  }, [
    inputText,
    selectedStyle,
    pageConfig,
    paperConfig,
    inkConfig,
    variationConfig,
    setSvgPages,
    setTotalPages,
    setIsLoading,
  ]);

  // Debounced generation (200ms)
  const debouncedGenerate = useDebouncedCallback(generateHandwriting, 200);

  // Re-generate when dependencies change
  useEffect(() => {
    debouncedGenerate();
  }, [
    inputText,
    selectedStyle,
    pageConfig,
    paperConfig,
    inkConfig,
    variationConfig,
    debouncedGenerate,
  ]);

  // Load font when style changes
  useEffect(() => {
    const loadFont = async () => {
      if (!pipelineRef.current) return;

      setIsLoading(true);
      try {
        pipelineRef.current.updateConfig({ fontId: selectedStyle });
        await pipelineRef.current.loadFont();
        // Re-generate after loading new font
        await generateHandwriting();
      } catch (error) {
        console.error('Error loading font:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadFont();
  }, [selectedStyle]);

  // Expose regenerate function for manual triggering
  const regenerate = useCallback(() => {
    if (pipelineRef.current) {
      pipelineRef.current.regenerateSeed();
      generateHandwriting();
    }
  }, [generateHandwriting]);

  return {
    regenerate,
    isReady: pipelineRef.current !== null,
  };
}

export default useHandwritingGenerator;
