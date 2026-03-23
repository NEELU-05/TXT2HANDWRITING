# 7. FOLDER STRUCTURE

> **Product:** AI Text to Handwriting Generator  
> **Version:** 1.0.0  
> **Date:** March 23, 2026  

---

## Complete Production-Ready Structure

```
ai-handwriting-generator/
│
├── 📄 package.json                    # Dependencies, scripts, metadata
├── 📄 tsconfig.json                   # TypeScript configuration
├── 📄 vite.config.ts                  # Vite bundler configuration
├── 📄 eslint.config.js                # ESLint flat config
├── 📄 .prettierrc                     # Prettier formatting rules
├── 📄 .env.example                    # Environment variable template
├── 📄 .env.local                      # Local environment variables (gitignored)
├── 📄 .gitignore                      # Git ignore rules
├── 📄 README.md                       # Project readme
├── 📄 LICENSE                         # License file
│
├── 📁 doc/                            # Documentation (this folder)
│   ├── 📄 README.md                   # Documentation index
│   ├── 📄 01-PRD.md                   # Product Requirements Document
│   ├── 📄 02-SYSTEM-ARCHITECTURE.md   # System Architecture
│   ├── 📄 03-TECH-STACK.md            # Tech Stack Justification
│   ├── 📄 04-SYSTEM-DESIGN.md         # Detailed System Design
│   ├── 📄 05-UI-UX-DESIGN.md          # UI/UX Design Specification
│   ├── 📄 06-DEVELOPMENT-PHASES.md    # Development Phases & Timeline
│   ├── 📄 07-FOLDER-STRUCTURE.md      # This file
│   ├── 📄 08-RISKS-CHALLENGES.md      # Risks & Challenges
│   └── 📄 09-FUTURE-EXPANSION.md      # Future Expansion Plans
│
├── 📁 public/                         # Static assets (served as-is)
│   ├── 📄 favicon.ico                 # Favicon
│   ├── 📄 og-image.png               # Open Graph social preview image
│   ├── 📄 robots.txt                  # Search engine crawler rules
│   ├── 📄 sitemap.xml                 # XML sitemap
│   │
│   └── 📁 fonts/                      # Handwriting font data (JSON)
│       ├── 📄 clean-print.json        # "Clean Print" style font data
│       ├── 📄 casual-script.json      # "Casual Script" style font data
│       ├── 📄 student-messy.json      # "Student Messy" style font data
│       ├── 📄 elegant-cursive.json    # "Elegant Cursive" style font data
│       ├── 📄 bold-notes.json         # "Bold Notes" style font data
│       ├── 📄 tiny-neat.json          # "Tiny Neat" style font data
│       └── 📄 _manifest.json          # Font metadata & version manifest
│
├── 📁 src/                            # Source code
│   ├── 📄 main.tsx                    # App entry point
│   ├── 📄 App.tsx                     # Root component with routing
│   ├── 📄 vite-env.d.ts              # Vite TypeScript declarations
│   │
│   ├── 📁 assets/                     # Bundled assets (imported in code)
│   │   ├── 📁 textures/              # Paper texture images
│   │   │   ├── 📄 paper-white.webp
│   │   │   ├── 📄 paper-aged.webp
│   │   │   ├── 📄 paper-grain.webp
│   │   │   └── 📄 paper-recycled.webp
│   │   │
│   │   ├── 📁 icons/                 # SVG icons (custom)
│   │   │   ├── 📄 download.svg
│   │   │   ├── 📄 regenerate.svg
│   │   │   ├── 📄 zoom-in.svg
│   │   │   ├── 📄 zoom-out.svg
│   │   │   └── 📄 lock.svg
│   │   │
│   │   └── 📁 images/               # Marketing / UI images
│   │       ├── 📄 logo.svg
│   │       ├── 📄 hero-demo.webp
│   │       └── 📄 feature-cards/
│   │           ├── 📄 realtime.webp
│   │           ├── 📄 ai-variation.webp
│   │           └── 📄 export.webp
│   │
│   ├── 📁 styles/                     # Global CSS
│   │   ├── 📄 tokens.css             # Design tokens (colors, spacing, typography)
│   │   ├── 📄 reset.css              # Modern CSS reset (Andy Bell's)
│   │   ├── 📄 global.css             # Base styles, body, scrollbars
│   │   └── 📄 animations.css         # Keyframe animation definitions
│   │
│   ├── 📁 components/                # React UI components
│   │   │
│   │   ├── 📁 layout/               # Layout components
│   │   │   ├── 📄 Navbar.tsx         # Top navigation bar
│   │   │   ├── 📄 Navbar.module.css
│   │   │   ├── 📄 Workspace.tsx      # Main two-panel workspace
│   │   │   ├── 📄 Workspace.module.css
│   │   │   ├── 📄 Footer.tsx         # Landing page footer
│   │   │   └── 📄 Footer.module.css
│   │   │
│   │   ├── 📁 editor/               # Text editor components
│   │   │   ├── 📄 TextInput.tsx      # Main textarea component
│   │   │   ├── 📄 TextInput.module.css
│   │   │   ├── 📄 CharCounter.tsx    # Character count + progress bar
│   │   │   ├── 📄 CharCounter.module.css
│   │   │   ├── 📄 QuickActions.tsx   # Paste, Clear, Undo, Redo buttons
│   │   │   └── 📄 QuickActions.module.css
│   │   │
│   │   ├── 📁 preview/              # Preview panel components
│   │   │   ├── 📄 PreviewPanel.tsx   # Main preview container
│   │   │   ├── 📄 PreviewPanel.module.css
│   │   │   ├── 📄 SVGCanvas.tsx      # SVG rendering canvas
│   │   │   ├── 📄 SVGCanvas.module.css
│   │   │   ├── 📄 ZoomControls.tsx   # Zoom in/out/fit buttons
│   │   │   ├── 📄 ZoomControls.module.css
│   │   │   ├── 📄 PageNavigator.tsx  # Page forward/back controls
│   │   │   └── 📄 PageNavigator.module.css
│   │   │
│   │   ├── 📁 controls/             # Controls sidebar components
│   │   │   ├── 📄 ControlsSidebar.tsx     # Tabbed controls container
│   │   │   ├── 📄 ControlsSidebar.module.css
│   │   │   ├── 📄 StyleTab.tsx            # Handwriting style selector
│   │   │   ├── 📄 StyleTab.module.css
│   │   │   ├── 📄 StyleCard.tsx           # Individual style preview card
│   │   │   ├── 📄 StyleCard.module.css
│   │   │   ├── 📄 PaperTab.tsx            # Paper type selector
│   │   │   ├── 📄 PaperTab.module.css
│   │   │   ├── 📄 InkTab.tsx              # Ink color & opacity
│   │   │   ├── 📄 InkTab.module.css
│   │   │   ├── 📄 SpacingTab.tsx          # Font size, spacing, margins
│   │   │   ├── 📄 SpacingTab.module.css
│   │   │   ├── 📄 VariationTab.tsx        # AI variation controls
│   │   │   └── 📄 VariationTab.module.css
│   │   │
│   │   ├── 📁 export/               # Export/download components
│   │   │   ├── 📄 ExportBar.tsx      # Export action bar
│   │   │   ├── 📄 ExportBar.module.css
│   │   │   ├── 📄 ExportModal.tsx    # Format & resolution selection modal
│   │   │   ├── 📄 ExportModal.module.css
│   │   │   ├── 📄 FormatSelector.tsx # PNG/PDF/SVG/JPG picker
│   │   │   └── 📄 FormatSelector.module.css
│   │   │
│   │   ├── 📁 landing/              # Landing page components
│   │   │   ├── 📄 Hero.tsx           # Hero section with demo
│   │   │   ├── 📄 Hero.module.css
│   │   │   ├── 📄 Features.tsx       # Feature highlight cards
│   │   │   ├── 📄 Features.module.css
│   │   │   ├── 📄 Pricing.tsx        # Pricing tiers table
│   │   │   ├── 📄 Pricing.module.css
│   │   │   ├── 📄 Testimonials.tsx   # Social proof section
│   │   │   └── 📄 Testimonials.module.css
│   │   │
│   │   └── 📁 shared/               # Shared/reusable components
│   │       ├── 📄 Button.tsx         # Button component (primary, secondary, etc.)
│   │       ├── 📄 Button.module.css
│   │       ├── 📄 Slider.tsx         # Custom range slider
│   │       ├── 📄 Slider.module.css
│   │       ├── 📄 Tabs.tsx           # Tab navigation component
│   │       ├── 📄 Tabs.module.css
│   │       ├── 📄 Tooltip.tsx        # Hover tooltip
│   │       ├── 📄 Tooltip.module.css
│   │       ├── 📄 Modal.tsx          # Modal/dialog container
│   │       ├── 📄 Modal.module.css
│   │       ├── 📄 Badge.tsx          # Pro/Premium badge
│   │       ├── 📄 Badge.module.css
│   │       ├── 📄 Skeleton.tsx       # Loading skeleton
│   │       └── 📄 Skeleton.module.css
│   │
│   ├── 📁 engine/                    # Handwriting generation engine
│   │   │
│   │   ├── 📄 PipelineController.ts  # Master orchestrator
│   │   ├── 📄 types.ts               # Shared TypeScript interfaces
│   │   │
│   │   ├── 📁 parser/               # Text parsing module
│   │   │   ├── 📄 index.ts           # Module entry point
│   │   │   ├── 📄 tokenizer.ts       # Text tokenization
│   │   │   ├── 📄 characterMap.ts    # Character → font key mapping
│   │   │   ├── 📄 unicode.ts         # Unicode handling & normalization
│   │   │   └── 📄 validator.ts       # Input validation
│   │   │
│   │   ├── 📁 layout/               # Layout calculation module
│   │   │   ├── 📄 index.ts           # Module entry point
│   │   │   ├── 📄 pageLayout.ts      # Page dimensions & margins
│   │   │   ├── 📄 lineBreaker.ts     # Line breaking (word wrap)
│   │   │   ├── 📄 positioner.ts      # Character x,y positioning
│   │   │   ├── 📄 pageBreaker.ts     # Multi-page splitting
│   │   │   └── 📄 alignment.ts       # Text alignment (left, center, etc.)
│   │   │
│   │   ├── 📁 strokes/              # Stroke generation module
│   │   │   ├── 📄 index.ts           # Module entry point
│   │   │   ├── 📄 fontLoader.ts      # Load & cache font data JSON
│   │   │   ├── 📄 strokeLookup.ts    # Character → SVG path lookup
│   │   │   ├── 📄 kerning.ts         # Kerning pair adjustments
│   │   │   ├── 📄 variantSelector.ts # Random variant selection
│   │   │   └── 📄 pathScaler.ts      # SVG path scaling
│   │   │
│   │   ├── 📁 variation/            # AI variation engine module
│   │   │   ├── 📄 index.ts           # Module entry point
│   │   │   ├── 📄 controller.ts      # Master variation orchestrator
│   │   │   ├── 📄 jitter.ts          # Position randomization
│   │   │   ├── 📄 rotation.ts        # Character rotation variance
│   │   │   ├── 📄 widthVariation.ts  # Stroke width fluctuation
│   │   │   ├── 📄 spacing.ts         # Letter/word spacing randomization
│   │   │   ├── 📄 baselineDrift.ts   # Baseline distortion
│   │   │   ├── 📄 pressure.ts        # Pressure sensitivity simulation
│   │   │   ├── 📄 inkBleed.ts        # Ink bleed SVG filter generation
│   │   │   ├── 📄 speed.ts           # Writing speed simulation
│   │   │   ├── 📄 ligatures.ts       # Cursive connection system
│   │   │   └── 📄 noise.ts           # Perlin/Gaussian noise generators
│   │   │
│   │   ├── 📁 renderer/             # SVG rendering module
│   │   │   ├── 📄 index.ts           # Module entry point
│   │   │   ├── 📄 svgBuilder.ts      # SVG DOM construction
│   │   │   ├── 📄 paper.ts           # Paper background rendering
│   │   │   ├── 📄 filters.ts         # SVG filter definitions
│   │   │   ├── 📄 layers.ts          # Layer composition
│   │   │   └── 📄 viewbox.ts         # ViewBox management (zoom/pan)
│   │   │
│   │   └── 📁 export/               # Export system module
│   │       ├── 📄 index.ts           # Module entry point
│   │       ├── 📄 manager.ts         # Export orchestrator
│   │       ├── 📄 pngExport.ts       # SVG → Canvas → PNG
│   │       ├── 📄 pdfExport.ts       # Multi-page PDF generation
│   │       ├── 📄 svgExport.ts       # SVG serialization
│   │       ├── 📄 jpgExport.ts       # JPEG export with quality
│   │       └── 📄 watermark.ts       # Watermark application
│   │
│   ├── 📁 store/                     # Zustand state management
│   │   ├── 📄 index.ts               # Store creation & export
│   │   ├── 📄 textSlice.ts           # Text input state
│   │   ├── 📄 styleSlice.ts          # Handwriting style state
│   │   ├── 📄 pageSlice.ts           # Page configuration state
│   │   ├── 📄 variationSlice.ts      # Variation parameters state
│   │   ├── 📄 uiSlice.ts             # UI state (zoom, tabs, modals)
│   │   └── 📄 userSlice.ts           # User auth & subscription state
│   │
│   ├── 📁 hooks/                     # Custom React hooks
│   │   ├── 📄 useHandwritingEngine.ts  # Hook to trigger the pipeline
│   │   ├── 📄 useDebounce.ts         # Debounce hook for text input
│   │   ├── 📄 useZoomPan.ts          # Preview zoom & pan logic
│   │   ├── 📄 useExport.ts           # Export trigger & progress
│   │   ├── 📄 useMediaQuery.ts       # Responsive breakpoint hook
│   │   ├── 📄 useKeyboard.ts         # Keyboard shortcut handler
│   │   └── 📄 useTheme.ts            # Dark/light theme toggle
│   │
│   ├── 📁 pages/                     # Top-level page components
│   │   ├── 📄 LandingPage.tsx        # Marketing landing page
│   │   ├── 📄 EditorPage.tsx         # Main editor workspace
│   │   ├── 📄 PricingPage.tsx        # Detailed pricing page
│   │   ├── 📄 LoginPage.tsx          # Auth page (Phase 3)
│   │   └── 📄 ProfilePage.tsx        # User profile & settings (Phase 3)
│   │
│   ├── 📁 utils/                     # Utility functions
│   │   ├── 📄 constants.ts           # App-wide constants
│   │   ├── 📄 formatters.ts          # Number, date, filesize formatters
│   │   ├── 📄 validators.ts          # Input validation helpers
│   │   ├── 📄 colorUtils.ts          # HSL/RGB/Hex conversion
│   │   ├── 📄 svgUtils.ts            # SVG manipulation helpers
│   │   └── 📄 downloadUtils.ts       # File download trigger helpers
│   │
│   ├── 📁 workers/                   # Web Worker scripts (Phase 2+)
│   │   ├── 📄 renderWorker.ts        # Off-thread rendering pipeline
│   │   └── 📄 variationWorker.ts     # Off-thread variation computation
│   │
│   └── 📁 api/                       # API client (Phase 3+)
│       ├── 📄 client.ts              # HTTP client (fetch wrapper)
│       ├── 📄 auth.ts                # Auth API calls
│       ├── 📄 styles.ts              # Custom styles CRUD
│       ├── 📄 export.ts              # Server-side export API
│       └── 📄 subscription.ts        # Subscription management API
│
├── 📁 server/                         # Backend (Phase 3+)
│   ├── 📄 index.ts                   # Server entry point
│   ├── 📄 app.ts                     # Hono app configuration
│   │
│   ├── 📁 routes/                    # API route handlers
│   │   ├── 📄 auth.ts                # Auth endpoints
│   │   ├── 📄 styles.ts              # Custom style endpoints
│   │   ├── 📄 export.ts              # Server-side export endpoints
│   │   ├── 📄 subscription.ts        # Subscription endpoints
│   │   └── 📄 api.ts                 # Public API endpoints (v1)
│   │
│   ├── 📁 middleware/                # Express/Hono middleware
│   │   ├── 📄 auth.ts                # JWT verification
│   │   ├── 📄 rateLimit.ts           # Rate limiting
│   │   ├── 📄 validation.ts          # Request validation
│   │   └── 📄 errorHandler.ts        # Global error handler
│   │
│   ├── 📁 services/                  # Business logic
│   │   ├── 📄 userService.ts         # User CRUD
│   │   ├── 📄 styleService.ts        # Custom style processing
│   │   ├── 📄 exportService.ts       # Server-side export
│   │   ├── 📄 subscriptionService.ts # Razorpay integration
│   │   └── 📄 uploadService.ts       # Image upload & processing
│   │
│   ├── 📁 db/                        # Database layer
│   │   ├── 📄 schema.ts              # Drizzle ORM schema
│   │   ├── 📄 migrations/            # SQL migration files
│   │   └── 📄 client.ts              # Database connection
│   │
│   └── 📁 ml/                        # ML pipeline (Phase 3+)
│       ├── 📄 segmenter.ts           # Character segmentation
│       ├── 📄 vectorizer.ts          # Bitmap → vector conversion
│       └── 📄 variantGenerator.ts    # ML-based variant generation
│
├── 📁 ml/                            # ML training (Python, separate)
│   ├── 📄 requirements.txt           # Python dependencies
│   ├── 📄 train.py                   # Model training script
│   ├── 📄 evaluate.py                # Model evaluation
│   ├── 📄 export_tfjs.py             # PyTorch → TF.js conversion
│   │
│   ├── 📁 models/                    # Model architecture definitions
│   │   ├── 📄 cvae.py                # Conditional VAE
│   │   └── 📄 encoder.py             # Stroke encoder
│   │
│   ├── 📁 data/                      # Training data processing
│   │   ├── 📄 dataset.py             # Dataset class
│   │   ├── 📄 augmentations.py       # Data augmentation
│   │   └── 📄 preprocessing.py       # Raw data → training format
│   │
│   └── 📁 checkpoints/              # Saved model checkpoints (gitignored)
│
├── 📁 scripts/                        # Build & utility scripts
│   ├── 📄 build-fonts.ts             # SVG files → JSON font data
│   ├── 📄 generate-manifest.ts       # Generate font manifest
│   ├── 📄 optimize-textures.ts       # Compress paper textures
│   └── 📄 validate-fonts.ts          # Validate font data completeness
│
├── 📁 tests/                          # Test files
│   ├── 📁 unit/                      # Unit tests
│   │   ├── 📁 engine/
│   │   │   ├── 📄 tokenizer.test.ts
│   │   │   ├── 📄 lineBreaker.test.ts
│   │   │   ├── 📄 positioner.test.ts
│   │   │   ├── 📄 strokeLookup.test.ts
│   │   │   ├── 📄 noise.test.ts
│   │   │   └── 📄 variation.test.ts
│   │   └── 📁 utils/
│   │       ├── 📄 colorUtils.test.ts
│   │       └── 📄 validators.test.ts
│   │
│   ├── 📁 integration/               # Integration tests
│   │   ├── 📄 pipeline.test.ts       # End-to-end pipeline test
│   │   ├── 📄 export.test.ts         # Export format validation
│   │   └── 📄 rendering.test.ts      # Visual rendering tests
│   │
│   └── 📁 e2e/                       # End-to-end tests (Playwright)
│       ├── 📄 userFlow.spec.ts       # Full user journey
│       ├── 📄 export.spec.ts         # Export functionality
│       └── 📄 responsive.spec.ts     # Responsive layout tests
│
└── 📁 font-sources/                   # Source files for font creation
    ├── 📁 clean-print/
    │   ├── 📄 a.svg                  # Individual character SVGs
    │   ├── 📄 b.svg
    │   ├── 📄 ...
    │   └── 📄 metadata.json          # Style metadata
    ├── 📁 casual-script/
    │   └── 📄 ...
    └── 📁 student-messy/
        └── 📄 ...
```

---

## File Count Summary

| Directory | Files | Purpose |
|---|---|---|
| `src/components/` | ~50 | React UI components + CSS modules |
| `src/engine/` | ~35 | Handwriting generation engine |
| `src/store/` | ~7 | State management slices |
| `src/hooks/` | ~7 | Custom React hooks |
| `src/pages/` | ~5 | Page-level components |
| `src/utils/` | ~6 | Utility functions |
| `src/styles/` | ~4 | Global CSS |
| `server/` | ~15 | Backend API (Phase 3+) |
| `ml/` | ~8 | ML training pipeline (Phase 3+) |
| `tests/` | ~12 | Test files |
| `scripts/` | ~4 | Build scripts |
| `doc/` | ~10 | Documentation |
| **Total** | **~165** | |

---

## Naming Conventions

| Type | Convention | Example |
|---|---|---|
| React Components | PascalCase | `TextInput.tsx` |
| CSS Modules | PascalCase (matching component) | `TextInput.module.css` |
| Engine modules | camelCase | `tokenizer.ts` |
| Hooks | camelCase with `use` prefix | `useDebounce.ts` |
| Store slices | camelCase with `Slice` suffix | `textSlice.ts` |
| Utils | camelCase | `colorUtils.ts` |
| Tests | camelCase with `.test.ts` | `tokenizer.test.ts` |
| E2E tests | camelCase with `.spec.ts` | `userFlow.spec.ts` |
| Constants | UPPER_SNAKE_CASE (inside files) | `MAX_CHAR_LIMIT` |
| CSS variables | kebab-case with `--` prefix | `--bg-surface` |
| Font data | kebab-case | `clean-print.json` |

---

*Previous: [Development Phases ←](./06-DEVELOPMENT-PHASES.md) | Next: [Risks & Challenges →](./08-RISKS-CHALLENGES.md)*
