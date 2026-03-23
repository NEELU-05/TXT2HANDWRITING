import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type {
  PageConfig,
  PaperConfig,
  InkConfig,
  VariationConfig,
  EffectsConfig,
  PaperType,
  PressureProfile,
  PaperTexture,
} from '../engine/types';
import {
  DEFAULT_PAGE_CONFIG,
  DEFAULT_INK_CONFIG,
  DEFAULT_PAPER_CONFIG,
  DEFAULT_VARIATION_CONFIG,
  DEFAULT_EFFECTS_CONFIG,
} from '../engine/types';

// Text slice
interface TextSlice {
  inputText: string;
  setInputText: (text: string) => void;
  clearText: () => void;
}

// Style slice
interface StyleSlice {
  selectedStyle: string;
  fontSize: number;
  letterSpacing: number;
  wordSpacing: number;
  lineHeight: number;
  setSelectedStyle: (styleId: string) => void;
  setFontSize: (size: number) => void;
  setLetterSpacing: (spacing: number) => void;
  setWordSpacing: (spacing: number) => void;
  setLineHeight: (height: number) => void;
}

// Page slice
interface PageSlice {
  pageConfig: PageConfig;
  paperConfig: PaperConfig;
  setPaperType: (type: PaperType) => void;
  setMargins: (margins: { top?: number; right?: number; bottom?: number; left?: number }) => void;
  setPageConfig: (config: Partial<PageConfig>) => void;
  setPaperConfig: (config: Partial<PaperConfig>) => void;
}

// Ink slice
interface InkSlice {
  inkConfig: InkConfig;
  setInkColor: (color: string) => void;
  setInkOpacity: (opacity: number) => void;
  setStrokeWidth: (width: number) => void;
  setInkConfig: (config: Partial<InkConfig>) => void;
}

// Variation slice
interface VariationSlice {
  variationConfig: VariationConfig;
  setMasterIntensity: (intensity: number) => void;
  setPositionJitter: (jitter: number) => void;
  setRotationVariance: (variance: number) => void;
  setStrokeWidthVariation: (variation: number) => void;
  setSpacingInconsistency: (inconsistency: number) => void;
  setBaselineDrift: (drift: number) => void;
  setSeed: (seed: number) => void;
  regenerateSeed: () => void;
  setVariationConfig: (config: Partial<VariationConfig>) => void;
}

// Effects slice
interface EffectsSlice {
  effectsConfig: EffectsConfig;
  setInkBleedIntensity: (intensity: number) => void;
  setPaperTexture: (texture: PaperTexture) => void;
  setPressureProfile: (profile: PressureProfile) => void;
  setEnableEffects: (enable: boolean) => void;
  setEffectsConfig: (config: Partial<EffectsConfig>) => void;
}

// UI slice
interface UISlice {
  previewZoom: number;
  currentPage: number;
  activeTab: 'style' | 'paper' | 'ink' | 'spacing' | 'variation' | 'effects';
  isExporting: boolean;
  isLoading: boolean;
  setPreviewZoom: (zoom: number) => void;
  setCurrentPage: (page: number) => void;
  setActiveTab: (tab: UISlice['activeTab']) => void;
  setIsExporting: (exporting: boolean) => void;
  setIsLoading: (loading: boolean) => void;
}

// Preview slice
interface PreviewSlice {
  svgPages: string[];
  totalPages: number;
  setSvgPages: (pages: string[]) => void;
  setTotalPages: (count: number) => void;
}

// Combined store interface
interface AppStore extends TextSlice, StyleSlice, PageSlice, InkSlice, VariationSlice, EffectsSlice, UISlice, PreviewSlice {}

// Create the store
export const useStore = create<AppStore>()(
  immer((set) => ({
    // Text state
    inputText: '',
    setInputText: (text) => set((state) => { state.inputText = text; }),
    clearText: () => set((state) => { state.inputText = ''; }),

    // Style state
    selectedStyle: 'clean-print',
    fontSize: 18,
    letterSpacing: 0.5,
    wordSpacing: 8,
    lineHeight: 32,
    setSelectedStyle: (styleId) => set((state) => { state.selectedStyle = styleId; }),
    setFontSize: (size) => set((state) => {
      state.fontSize = size;
      state.pageConfig.fontSize = size;
    }),
    setLetterSpacing: (spacing) => set((state) => {
      state.letterSpacing = spacing;
      state.pageConfig.letterSpacing = spacing;
    }),
    setWordSpacing: (spacing) => set((state) => {
      state.wordSpacing = spacing;
      state.pageConfig.wordSpacing = spacing;
    }),
    setLineHeight: (height) => set((state) => {
      state.lineHeight = height;
      state.pageConfig.lineHeight = height;
    }),

    // Page state
    pageConfig: { ...DEFAULT_PAGE_CONFIG },
    paperConfig: { ...DEFAULT_PAPER_CONFIG },
    setPaperType: (type) => set((state) => { state.paperConfig.type = type; }),
    setMargins: (margins) => set((state) => {
      if (margins.top !== undefined) state.pageConfig.marginTop = margins.top;
      if (margins.right !== undefined) state.pageConfig.marginRight = margins.right;
      if (margins.bottom !== undefined) state.pageConfig.marginBottom = margins.bottom;
      if (margins.left !== undefined) state.pageConfig.marginLeft = margins.left;
    }),
    setPageConfig: (config) => set((state) => {
      state.pageConfig = { ...state.pageConfig, ...config };
    }),
    setPaperConfig: (config) => set((state) => {
      state.paperConfig = { ...state.paperConfig, ...config };
    }),

    // Ink state
    inkConfig: { ...DEFAULT_INK_CONFIG },
    setInkColor: (color) => set((state) => { state.inkConfig.color = color; }),
    setInkOpacity: (opacity) => set((state) => { state.inkConfig.opacity = opacity; }),
    setStrokeWidth: (width) => set((state) => { state.inkConfig.strokeWidth = width; }),
    setInkConfig: (config) => set((state) => {
      state.inkConfig = { ...state.inkConfig, ...config };
    }),

    // Variation state
    variationConfig: { ...DEFAULT_VARIATION_CONFIG },
    setMasterIntensity: (intensity) => set((state) => { state.variationConfig.masterIntensity = intensity; }),
    setPositionJitter: (jitter) => set((state) => { state.variationConfig.positionJitter = jitter; }),
    setRotationVariance: (variance) => set((state) => { state.variationConfig.rotationVariance = variance; }),
    setStrokeWidthVariation: (variation) => set((state) => { state.variationConfig.strokeWidthVariation = variation; }),
    setSpacingInconsistency: (inconsistency) => set((state) => { state.variationConfig.spacingInconsistency = inconsistency; }),
    setBaselineDrift: (drift) => set((state) => { state.variationConfig.baselineDrift = drift; }),
    setSeed: (seed) => set((state) => { state.variationConfig.seed = seed; }),
    regenerateSeed: () => set((state) => { state.variationConfig.seed = Date.now(); }),
    setVariationConfig: (config) => set((state) => {
      state.variationConfig = { ...state.variationConfig, ...config };
    }),

    // Effects state
    effectsConfig: { ...DEFAULT_EFFECTS_CONFIG },
    setInkBleedIntensity: (intensity) => set((state) => { state.effectsConfig.inkBleedIntensity = intensity; }),
    setPaperTexture: (texture) => set((state) => { state.effectsConfig.paperTexture = texture; }),
    setPressureProfile: (profile) => set((state) => { state.effectsConfig.pressureProfile = profile; }),
    setEnableEffects: (enable) => set((state) => { state.effectsConfig.enableEffects = enable; }),
    setEffectsConfig: (config) => set((state) => {
      state.effectsConfig = { ...state.effectsConfig, ...config };
    }),

    // UI state
    previewZoom: 75,
    currentPage: 0,
    activeTab: 'style',
    isExporting: false,
    isLoading: false,
    setPreviewZoom: (zoom) => set((state) => { state.previewZoom = zoom; }),
    setCurrentPage: (page) => set((state) => { state.currentPage = page; }),
    setActiveTab: (tab) => set((state) => { state.activeTab = tab; }),
    setIsExporting: (exporting) => set((state) => { state.isExporting = exporting; }),
    setIsLoading: (loading) => set((state) => { state.isLoading = loading; }),

    // Preview state
    svgPages: [],
    totalPages: 0,
    setSvgPages: (pages) => set((state) => { state.svgPages = pages; }),
    setTotalPages: (count) => set((state) => { state.totalPages = count; }),
  }))
);

// Selector hooks for performance
export const useInputText = () => useStore((state) => state.inputText);
export const useSelectedStyle = () => useStore((state) => state.selectedStyle);
export const usePageConfig = () => useStore((state) => state.pageConfig);
export const usePaperConfig = () => useStore((state) => state.paperConfig);
export const useInkConfig = () => useStore((state) => state.inkConfig);
export const useVariationConfig = () => useStore((state) => state.variationConfig);
export const useEffectsConfig = () => useStore((state) => state.effectsConfig);
export const useSvgPages = () => useStore((state) => state.svgPages);
export const useCurrentPage = () => useStore((state) => state.currentPage);
export const usePreviewZoom = () => useStore((state) => state.previewZoom);
export const useActiveTab = () => useStore((state) => state.activeTab);
export const useIsLoading = () => useStore((state) => state.isLoading);
