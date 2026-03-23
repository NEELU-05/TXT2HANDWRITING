# 2. SYSTEM ARCHITECTURE

> **Product:** AI Text to Handwriting Generator  
> **Version:** 1.0.0  
> **Date:** March 23, 2026  

---

## 2.1 High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              CLIENT (BROWSER)                               │
│                                                                             │
│  ┌─────────────┐   ┌──────────────────┐   ┌────────────────────────────┐   │
│  │  React UI   │   │  State Manager   │   │  Service Workers           │   │
│  │  Layer      │◄─►│  (Zustand)       │   │  (Offline + Caching)       │   │
│  │             │   │                  │   │                            │   │
│  │  • Editor   │   │  • Text state    │   │  • Font data cache         │   │
│  │  • Preview  │   │  • Style config  │   │  • Paper texture cache     │   │
│  │  • Controls │   │  • UI state      │   │  • Generated output cache  │   │
│  │  • Export   │   │  • History/undo  │   │                            │   │
│  └──────┬──────┘   └────────┬─────────┘   └────────────────────────────┘   │
│         │                   │                                               │
│         ▼                   ▼                                               │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                    HANDWRITING ENGINE (Client-Side)                   │   │
│  │                                                                      │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────────┐  ┌────────────────┐  │   │
│  │  │  Text    │  │  Layout  │  │   Stroke     │  │  AI Variation  │  │   │
│  │  │  Parser  │─►│  Engine  │─►│   Generator  │─►│  Engine        │  │   │
│  │  │          │  │          │  │              │  │                │  │   │
│  │  │ • Token  │  │ • Line   │  │ • SVG path  │  │ • Jitter       │  │   │
│  │  │ • Chars  │  │   break  │  │   lookup    │  │ • Rotation     │  │   │
│  │  │ • Words  │  │ • Page   │  │ • Kerning   │  │ • Width var    │  │   │
│  │  │ • Lines  │  │   break  │  │ • Variant   │  │ • Baseline     │  │   │
│  │  │          │  │ • Margin │  │   selection │  │ • Pressure     │  │   │
│  │  └──────────┘  │ • Align  │  └──────────────┘  │ • Ink bleed    │  │   │
│  │                └──────────┘                     └────────┬───────┘  │   │
│  │                                                          │          │   │
│  │  ┌──────────────────────────────────┐  ┌─────────────────▼───────┐  │   │
│  │  │  Export System                   │  │  SVG Renderer           │  │   │
│  │  │                                  │◄─│                         │  │   │
│  │  │  • PNG (canvas rasterization)    │  │  • DOM construction     │  │   │
│  │  │  • PDF (jsPDF + SVG embed)       │  │  • Viewbox management   │  │   │
│  │  │  • SVG (direct output)           │  │  • Layer composition    │  │   │
│  │  │  • JPG (canvas + compression)    │  │  • Filter application   │  │   │
│  │  └──────────────────────────────────┘  └─────────────────────────┘  │   │
│  │                                                                      │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└──────────────────────────────────┬──────────────────────────────────────────┘
                                   │
                          HTTPS / WebSocket
                                   │
┌──────────────────────────────────▼──────────────────────────────────────────┐
│                           BACKEND (SERVER)                                  │
│                                                                             │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────────────┐  │
│  │  API Gateway     │  │  Auth Service    │  │  Asset CDN               │  │
│  │  (Express/Hono)  │  │  (JWT + OAuth)   │  │  (Cloudflare R2)         │  │
│  │                  │  │                  │  │                          │  │
│  │  • Rate limiting │  │  • Google OAuth  │  │  • Font data files       │  │
│  │  • Input valid.  │  │  • Email/Pass    │  │  • Paper textures        │  │
│  │  • CORS          │  │  • Session mgmt  │  │  • User uploads          │  │
│  │  • Compression   │  │  • Token refresh │  │  • Generated exports     │  │
│  └──────────────────┘  └──────────────────┘  └──────────────────────────┘  │
│                                                                             │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────────────┐  │
│  │  User Service    │  │  Export Service   │  │  Analytics Service       │  │
│  │                  │  │  (Server-side     │  │                          │  │
│  │  • Preferences   │  │   for heavy ops)  │  │  • Usage tracking        │  │
│  │  • Subscription  │  │                  │  │  • Feature analytics     │  │
│  │  • Custom styles │  │  • Batch PDF gen │  │  • Error monitoring      │  │
│  │  • Usage quotas  │  │  • High-res PNG  │  │  • Performance metrics   │  │
│  └──────────────────┘  │  • Watermark mgmt│  └──────────────────────────┘  │
│                        └──────────────────┘                                 │
│                                                                             │
│  ┌──────────────────────────────────────────────────────────────────────┐  │
│  │  ML Pipeline (Phase 3+)                                              │  │
│  │                                                                      │  │
│  │  • Handwriting style extraction from uploaded images                  │  │
│  │  • Stroke variation model (trained on handwriting datasets)           │  │
│  │  • Character segmentation & vectorization                             │  │
│  │  • Style interpolation between handwriting samples                    │  │
│  └──────────────────────────────────────────────────────────────────────┘  │
│                                                                             │
│  ┌──────────────────────────────────────────────────────────────────────┐  │
│  │  Data Layer                                                          │  │
│  │                                                                      │  │
│  │  ┌────────────┐  ┌────────────────┐  ┌───────────────────────────┐  │  │
│  │  │ PostgreSQL │  │  Redis          │  │  Object Storage           │  │  │
│  │  │            │  │                │  │  (Cloudflare R2 / S3)     │  │  │
│  │  │ • Users    │  │  • Sessions    │  │                           │  │  │
│  │  │ • Subs     │  │  • Rate limits │  │  • Font bundles (.json)   │  │  │
│  │  │ • Styles   │  │  • Cache       │  │  • Paper textures (.webp) │  │  │
│  │  │ • Usage    │  │  • Queue       │  │  • User uploads (.png)    │  │  │
│  │  │ • Analytics│  │                │  │  • Exported files         │  │  │
│  │  └────────────┘  └────────────────┘  └───────────────────────────┘  │  │
│  │                                                                      │  │
│  └──────────────────────────────────────────────────────────────────────┘  │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 2.2 Data Flow Explanation

### Primary Flow: Text → Handwritten Image

```
User Types Text
       │
       ▼
┌──────────────┐     Input: "Hello World\nThis is a test."
│  Text Parser │     Output: {
│              │       lines: [
│  Tokenize &  │         { words: [
│  normalize   │           { chars: ['H','e','l','l','o'] },
│              │           { chars: ['W','o','r','l','d'] }
│              │         ]},
│              │         { words: [
│              │           { chars: ['T','h','i','s'] },
│              │           { chars: ['i','s'] },
│              │           { chars: ['a'] },
│              │           { chars: ['t','e','s','t','.'] }
│              │         ]}
│              │       ]
└──────┬───────┘     }
       │
       ▼
┌──────────────┐     Input: Parsed tokens + Style config + Page config
│  Layout      │     Process:
│  Engine      │       1. Calculate character widths from font data
│              │       2. Word-wrap text to fit page width (minus margins)
│  Position    │       3. Calculate x,y position for each character
│  each char   │       4. Handle page breaks when content exceeds page height
│  on page     │       5. Apply alignment (left, center, justified)
│              │     Output: {
│              │       pages: [
│              │         { chars: [
│              │           { char: 'H', x: 30, y: 40, page: 0 },
│              │           { char: 'e', x: 48, y: 40, page: 0 },
│              │           ...
│              │         ]}
│              │       ]
└──────┬───────┘     }
       │
       ▼
┌──────────────┐     Input: Positioned characters + Font stroke data
│  Stroke      │     Process:
│  Generator   │       1. Look up SVG path data for each character
│              │       2. Select random variant (if available)
│  Convert to  │       3. Scale path to target font size
│  SVG paths   │       4. Position path at calculated x,y
│              │       5. Apply kerning adjustments for character pairs
│              │     Output: {
│              │       strokes: [
│              │         { char: 'H', path: 'M 2 0 L 2 14 M 10 0...', 
│              │           x: 30, y: 40, width: 16, variant: 2 },
│              │         ...
│              │       ]
└──────┬───────┘     }
       │
       ▼
┌──────────────┐     Input: Raw strokes + Variation config
│  AI          │     Process:
│  Variation   │       1. Apply position jitter (Gaussian noise to x,y)
│  Engine      │       2. Apply rotation variance (random θ per char)
│              │       3. Vary stroke width (Perlin noise along path)
│  Add human   │       4. Introduce baseline drift (sinusoidal offset)
│  imperfect.  │       5. Randomize spacing (multiplicative noise)
│              │       6. Simulate pressure (width tapering along stroke)
│              │       7. Apply ink bleed (SVG blur filter params)
│              │     Output: {
│              │       processedStrokes: [
│              │         { ...stroke, 
│              │           transform: 'translate(30.4, 40.2) rotate(0.8)',
│              │           strokeWidth: 1.12,
│              │           filter: 'url(#inkBleed)',
│              │           pathModified: 'M 2.1 0.3 L 2 14.1...' },
│              │         ...
│              │       ]
└──────┬───────┘     }
       │
       ▼
┌──────────────┐     Input: Processed strokes + Paper config + Effects
│  SVG         │     Process:
│  Renderer    │       1. Create SVG root element with viewBox
│              │       2. Render paper background layer (lines, texture)
│  Compose     │       3. Define SVG filters (blur, noise, grain)
│  final SVG   │       4. Render each stroke as <path> element
│              │       5. Apply transforms and filters
│              │       6. Group by page
│              │     Output: Complete SVG DOM tree
└──────┬───────┘
       │
       ▼
┌──────────────┐     Input: SVG DOM + Export format + Resolution
│  Export      │     Process:
│  System      │       PNG: SVG → Canvas → toDataURL() → download
│              │       PDF: SVG → Canvas → jsPDF.addImage() → download
│  Convert to  │       SVG: Serialize SVG DOM → download
│  output fmt  │       JPG: SVG → Canvas → toDataURL('image/jpeg') → download
│              │     Output: Downloadable file(s)
└──────────────┘
```

### Secondary Flow: User Authentication & Settings

```
User Signs Up / Logs In
       │
       ▼
┌──────────────┐
│  Auth        │──► Google OAuth / Email+Password
│  Service     │──► JWT token issued
│              │──► Session stored in Redis
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  User        │──► Load saved preferences from PostgreSQL
│  Service     │──► Load custom styles from Object Storage
│              │──► Check subscription tier & usage quotas
└──────┬───────┘
       │
       ▼
  Client State Updated → UI reflects user's saved settings
```

### Tertiary Flow: Custom Handwriting Upload (Premium)

```
User Uploads Handwriting Sample (Image)
       │
       ▼
┌──────────────┐
│  Image       │──► Validate image quality (min 300 DPI, proper lighting)
│  Preprocessor│──► Deskew & normalize
│              │──► Binarize (Otsu's method)
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  Character   │──► Segment individual characters from reference sheet
│  Segmentation│──► Label each segment based on template grid
│              │──► Quality-check each character (reject noise/partial)
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  Vectorizer  │──► Convert bitmap segments to vector paths
│  (Potrace)   │──► Simplify paths (reduce point count)
│              │──► Normalize to standard coordinate system
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  Variation   │──► Generate 3–5 variants per character using ML augmentation
│  Generator   │──► Store as custom font data (JSON)
│  (ML)        │──► Save to user's Object Storage bucket
└──────┬───────┘
       │
       ▼
  Custom style available in user's style library
```

---

## 2.3 Module Breakdown

### Module 1: Text Parser

```
Module: TextParser
Location: /src/engine/parser/
```

| Component | File | Responsibility |
|---|---|---|
| `Tokenizer` | `tokenizer.ts` | Splits raw text into lines, words, and characters |
| `CharacterMap` | `characterMap.ts` | Maps each character to its font data key |
| `UnicodeHandler` | `unicode.ts` | Handles special characters, diacritics, ligatures |
| `InputValidator` | `validator.ts` | Validates input length, character support, sanitization |

**Input:** Raw string from text input  
**Output:** Structured token tree (`ParsedText`)

```typescript
interface ParsedText {
  lines: ParsedLine[];
  metadata: {
    totalChars: number;
    totalWords: number;
    totalLines: number;
    hasSpecialChars: boolean;
    unsupportedChars: string[];
  };
}

interface ParsedLine {
  index: number;
  words: ParsedWord[];
  raw: string;
}

interface ParsedWord {
  chars: ParsedChar[];
  raw: string;
}

interface ParsedChar {
  char: string;
  codePoint: number;
  category: 'letter' | 'digit' | 'punctuation' | 'space' | 'special';
  isUpperCase: boolean;
}
```

---

### Module 2: Layout Engine

```
Module: LayoutEngine
Location: /src/engine/layout/
```

| Component | File | Responsibility |
|---|---|---|
| `PageLayout` | `pageLayout.ts` | Defines page dimensions, margins, and usable area |
| `LineBreaker` | `lineBreaker.ts` | Knuth-Plass line breaking algorithm |
| `CharacterPositioner` | `positioner.ts` | Calculates x,y for every character |
| `PageBreaker` | `pageBreaker.ts` | Splits content across multiple pages |
| `Alignment` | `alignment.ts` | Left, center, right, justified alignment |

**Input:** `ParsedText` + `StyleConfig` + `PageConfig`  
**Output:** `LayoutResult` with positioned characters

```typescript
interface LayoutResult {
  pages: LayoutPage[];
  totalPages: number;
}

interface LayoutPage {
  index: number;
  characters: PositionedChar[];
  bounds: { width: number; height: number };
}

interface PositionedChar {
  char: string;
  x: number;           // Horizontal position (px)
  y: number;           // Vertical position (px, baseline)
  fontSize: number;    // Calculated font size
  lineIndex: number;   // Which line this char belongs to
  wordIndex: number;   // Which word this char belongs to
  charIndex: number;   // Position within word
  width: number;       // Character width at this font size
  height: number;      // Character height at this font size
}
```

---

### Module 3: Stroke Generator

```
Module: StrokeGenerator
Location: /src/engine/strokes/
```

| Component | File | Responsibility |
|---|---|---|
| `FontDataLoader` | `fontLoader.ts` | Loads SVG path data for each handwriting font |
| `StrokeLookup` | `strokeLookup.ts` | Maps characters to SVG paths with variant selection |
| `KerningEngine` | `kerning.ts` | Adjusts spacing between specific character pairs |
| `VariantSelector` | `variantSelector.ts` | Randomly selects among character variants |
| `PathScaler` | `pathScaler.ts` | Scales SVG paths to target font size |

**Input:** `LayoutResult` + `FontData`  
**Output:** `StrokeData[]`

```typescript
interface FontData {
  id: string;
  name: string;
  characters: Record<string, CharacterStrokes>;
  kerningPairs: Record<string, number>;  // e.g., "AV": -2
  metrics: {
    unitsPerEm: number;
    ascender: number;
    descender: number;
    xHeight: number;
    capHeight: number;
  };
}

interface CharacterStrokes {
  variants: StrokeVariant[];
  defaultWidth: number;
  defaultHeight: number;
}

interface StrokeVariant {
  id: number;
  paths: string[];           // SVG path 'd' attribute values
  width: number;
  height: number;
  baselineOffset: number;
  weight: number;            // Selection probability weight
}

interface StrokeData {
  char: string;
  paths: string[];
  x: number;
  y: number;
  width: number;
  height: number;
  variantId: number;
  transform: string;         // SVG transform string
}
```

---

### Module 4: AI Variation Engine

```
Module: VariationEngine
Location: /src/engine/variation/
```

| Component | File | Responsibility |
|---|---|---|
| `JitterEngine` | `jitter.ts` | Position randomization with Gaussian distribution |
| `RotationEngine` | `rotation.ts` | Per-character rotation with smooth transitions |
| `WidthVariation` | `widthVariation.ts` | Stroke width fluctuation using Perlin noise |
| `BaselineDrift` | `baselineDrift.ts` | Gradual baseline wandering simulation |
| `SpacingVariation` | `spacing.ts` | Letter and word spacing randomization |
| `PressureSimulator` | `pressure.ts` | Stroke width tapering along path |
| `InkBleedEngine` | `inkBleed.ts` | SVG filter generation for ink bleeding |
| `NoiseGenerator` | `noise.ts` | Perlin/Simplex noise implementation |
| `VariationController` | `controller.ts` | Master controller that orchestrates all variations |

**Input:** `StrokeData[]` + `VariationConfig`  
**Output:** `ProcessedStroke[]`

```typescript
interface VariationConfig {
  intensity: number;           // 0–1 master intensity
  positionJitter: number;      // 0–3 px
  rotationVariance: number;    // 0–4 degrees
  strokeWidthVariation: number;// 0–0.3 (30%)
  spacingInconsistency: number;// 0–0.4 (40%)
  baselineDrift: number;       // 0–5 px amplitude
  sizeVariation: number;       // 0–0.15 (15%)
  pressure: {
    enabled: boolean;
    profile: 'ballpoint' | 'fountain' | 'felt_tip' | 'pencil';
    intensity: number;
  };
  inkBleed: {
    enabled: boolean;
    amount: number;            // 0–1
    spread: number;            // 0–2 px
  };
  seed: number;                // For reproducible randomness
}

interface ProcessedStroke {
  char: string;
  paths: string[];             // Modified SVG paths
  transform: string;           // Combined transform
  strokeWidth: number;         // Varied stroke width
  opacity: number;             // Varied opacity
  filters: string[];           // Applied SVG filter IDs
  metadata: {
    jitterApplied: { dx: number; dy: number };
    rotationApplied: number;
    widthMultiplier: number;
    baselineOffset: number;
  };
}
```

---

### Module 5: SVG Renderer

```
Module: SVGRenderer
Location: /src/engine/renderer/
```

| Component | File | Responsibility |
|---|---|---|
| `SVGBuilder` | `svgBuilder.ts` | Constructs SVG DOM from processed strokes |
| `PaperRenderer` | `paper.ts` | Renders paper background (lines, grid, texture) |
| `FilterFactory` | `filters.ts` | Creates SVG filter definitions |
| `LayerComposer` | `layers.ts` | Composes background + text + effects layers |
| `ViewboxManager` | `viewbox.ts` | Manages SVG viewBox for zoom/pan |

**Input:** `ProcessedStroke[]` + `PaperConfig` + `RenderConfig`  
**Output:** SVG DOM element

```typescript
interface RenderConfig {
  width: number;               // Page width in px
  height: number;              // Page height in px
  dpi: number;                 // Target DPI for sizing
  backgroundColor: string;     // Paper color
  paperType: PaperType;
  showMargins: boolean;        // Debug: show margin guides
  antiAlias: boolean;
}

interface PaperConfig {
  type: 'blank' | 'ruled_wide' | 'ruled_narrow' | 'grid' | 'dotted' | 'aged' | 'exam';
  lineColor: string;
  lineOpacity: number;
  marginLine: boolean;
  marginLineColor: string;
  texture: string | null;      // URL to paper texture image
}
```

---

### Module 6: Export System

```
Module: ExportSystem
Location: /src/engine/export/
```

| Component | File | Responsibility |
|---|---|---|
| `PNGExporter` | `pngExport.ts` | SVG → Canvas → PNG blob |
| `PDFExporter` | `pdfExport.ts` | Multi-page PDF generation via jsPDF |
| `SVGExporter` | `svgExport.ts` | SVG serialization and optimization |
| `JPGExporter` | `jpgExport.ts` | SVG → Canvas → JPEG with quality control |
| `ExportManager` | `manager.ts` | Orchestrates export pipeline and download |
| `WatermarkEngine` | `watermark.ts` | Adds/removes watermark based on user tier |

**Input:** SVG DOM + Export config  
**Output:** Blob (downloadable file)

```typescript
interface ExportConfig {
  format: 'png' | 'pdf' | 'svg' | 'jpg';
  dpi: number;                 // 150 or 300
  quality: number;             // 0–1 (for JPG)
  pages: number[] | 'all';     // Which pages to export
  watermark: boolean;
  filename: string;
}

interface ExportResult {
  blob: Blob;
  filename: string;
  fileSize: number;
  format: string;
  pages: number;
  dimensions: { width: number; height: number };
}
```

---

## 2.4 Communication Between Modules

```
┌──────────────────────────────────────────────────────────────────┐
│                     MODULE COMMUNICATION                         │
│                                                                  │
│  TextParser ──ParsedText──► LayoutEngine ──LayoutResult──►       │
│  StrokeGenerator ──StrokeData[]──► VariationEngine               │
│  ──ProcessedStroke[]──► SVGRenderer ──SVGElement──►              │
│  ExportSystem ──Blob──► Download                                 │
│                                                                  │
│  All communication is via typed interfaces (TypeScript).         │
│  No shared mutable state between modules.                        │
│  Each module is a pure function: input → output.                 │
│  The pipeline is orchestrated by a central PipelineController.   │
│                                                                  │
│  ┌──────────────────────────────────────────────────────┐        │
│  │  PipelineController                                  │        │
│  │                                                      │        │
│  │  1. Receives text + all config from UI               │        │
│  │  2. Calls parser.parse(text)                         │        │
│  │  3. Calls layout.calculate(parsed, styleConfig)      │        │
│  │  4. Calls strokes.generate(layout, fontData)         │        │
│  │  5. Calls variation.apply(strokes, variationConfig)  │        │
│  │  6. Calls renderer.render(processed, paperConfig)    │        │
│  │  7. Returns SVG for preview                          │        │
│  │  8. On export: calls exporter.export(svg, config)    │        │
│  └──────────────────────────────────────────────────────┘        │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

## 2.5 State Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    ZUSTAND STORE                         │
│                                                         │
│  ┌─────────────────┐  ┌─────────────────────────────┐  │
│  │  textSlice       │  │  styleSlice                  │  │
│  │                 │  │                             │  │
│  │  • inputText    │  │  • selectedStyle            │  │
│  │  • parsedText   │  │  • fontSize                 │  │
│  │  • charCount    │  │  • letterSpacing            │  │
│  │  • wordCount    │  │  • wordSpacing              │  │
│  │  • lineCount    │  │  • lineHeight               │  │
│  └─────────────────┘  │  • inkColor                 │  │
│                        │  • inkOpacity               │  │
│  ┌─────────────────┐  │  • margins                  │  │
│  │  pageSlice       │  └─────────────────────────────┘  │
│  │                 │                                    │
│  │  • paperType    │  ┌─────────────────────────────┐  │
│  │  • pageSize     │  │  variationSlice              │  │
│  │  • orientation  │  │                             │  │
│  │  • currentPage  │  │  • intensity                │  │
│  │  • totalPages   │  │  • jitter                   │  │
│  └─────────────────┘  │  • rotation                 │  │
│                        │  • widthVariation           │  │
│  ┌─────────────────┐  │  • spacingVariation         │  │
│  │  uiSlice         │  │  • baselineDrift            │  │
│  │                 │  │  • pressure                 │  │
│  │  • previewZoom  │  │  • inkBleed                 │  │
│  │  • sidebarOpen  │  │  • seed                     │  │
│  │  • activeTab    │  └─────────────────────────────┘  │
│  │  • isExporting  │                                    │
│  │  • isRendering  │  ┌─────────────────────────────┐  │
│  │  • history      │  │  userSlice                   │  │
│  │  • error        │  │                             │  │
│  └─────────────────┘  │  • isLoggedIn               │  │
│                        │  • tier (free/starter/pro)  │  │
│                        │  • usageToday              │  │
│                        │  • customStyles            │  │
│                        │  • savedPreferences        │  │
│                        └─────────────────────────────┘  │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## 2.6 Security Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                    SECURITY LAYERS                            │
│                                                              │
│  Layer 1: INPUT VALIDATION                                   │
│  ┌──────────────────────────────────────────────────────┐    │
│  │ • Text sanitization (XSS prevention)                 │    │
│  │ • Character limit enforcement (per tier)             │    │
│  │ • File upload validation (type, size, dimensions)    │    │
│  │ • Rate limiting (per IP and per user)                │    │
│  └──────────────────────────────────────────────────────┘    │
│                                                              │
│  Layer 2: AUTHENTICATION                                     │
│  ┌──────────────────────────────────────────────────────┐    │
│  │ • JWT with RS256 signing                             │    │
│  │ • Refresh tokens with rotation                       │    │
│  │ • OAuth 2.0 (Google, GitHub)                         │    │
│  │ • CSRF protection (SameSite cookies)                 │    │
│  └──────────────────────────────────────────────────────┘    │
│                                                              │
│  Layer 3: AUTHORIZATION                                      │
│  ┌──────────────────────────────────────────────────────┐    │
│  │ • Tier-based feature gating                          │    │
│  │ • Usage quota enforcement                            │    │
│  │ • Resource ownership validation                      │    │
│  └──────────────────────────────────────────────────────┘    │
│                                                              │
│  Layer 4: DATA PROTECTION                                    │
│  ┌──────────────────────────────────────────────────────┐    │
│  │ • Input text NOT stored on server (client-side only) │    │
│  │ • Exported files auto-deleted after 24 hours         │    │
│  │ • User uploads encrypted at rest                     │    │
│  │ • No PII in analytics/logs                           │    │
│  └──────────────────────────────────────────────────────┘    │
│                                                              │
│  Layer 5: INFRASTRUCTURE                                     │
│  ┌──────────────────────────────────────────────────────┐    │
│  │ • HTTPS everywhere (TLS 1.3)                         │    │
│  │ • CSP headers (strict content security policy)       │    │
│  │ • CORS restricted to application domain              │    │
│  │ • DDoS protection via Cloudflare                     │    │
│  └──────────────────────────────────────────────────────┘    │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

*Previous: [PRD ←](./01-PRD.md) | Next: [Tech Stack →](./03-TECH-STACK.md)*
