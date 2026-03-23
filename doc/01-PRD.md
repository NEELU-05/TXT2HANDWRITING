# 1. PRODUCT REQUIREMENTS DOCUMENT (PRD)

> **Product:** AI Text to Handwriting Generator  
> **Version:** 1.0.0  
> **Date:** March 23, 2026  
> **Author:** Product & Engineering Team  

---

## 1.1 Product Overview

### What the Product Does

AI Text to Handwriting Generator is a web-based application that transforms digitally typed text into realistic, human-like handwritten output. The system uses a combination of **SVG-based stroke rendering** for structural accuracy and **AI-powered variation algorithms** for natural imperfections — producing output that is visually indistinguishable from real handwriting.

Users paste or type text, customize the handwriting style, paper type, ink color, and other parameters, then export the result as a high-quality PNG, PDF, or SVG file.

### Target Users

| User Segment | Use Case | Pain Point Solved |
|---|---|---|
| **Students** | Handwritten assignments, notes submission | Time-consuming manual writing; legibility issues |
| **Freelancers** | Personalized letters, notes, thank-you cards | Want handwritten feel without the effort |
| **Exam Writers** | Practice papers, exam-style answer sheets | Need realistic handwriting format quickly |
| **Content Creators** | Social media posts, thumbnails with handwriting | Aesthetic handwriting without calligraphy skills |
| **Teachers** | Worksheets, example answers, handwriting models | Creating handwritten educational materials at scale |
| **Small Businesses** | Personalized notes in packaging, invitations | Adding a human touch to bulk communications |
| **Journaling Enthusiasts** | Digital journals with handwritten aesthetics | Bridge between digital convenience and analog feel |

### Core Value Proposition

> **"Transform any typed text into convincingly realistic handwriting in under 10 seconds — with full control over style, paper, ink, and imperfections."**

**Key Differentiators:**
1. **SVG-first approach** — Vector-based rendering ensures infinite scalability without quality loss
2. **AI variation engine** — Not just a font swap; the system introduces genuine human-like imperfections
3. **Client-side processing** — No server dependency for core rendering; instant preview
4. **India-first pricing** — Affordable plans designed for the Indian student market
5. **No login required for basic use** — Frictionless onboarding

---

## 1.2 Features (Detailed)

### 🟢 Core Features (MVP)

#### F1: Text Input & Parsing
- **Description:** Multi-line text input area with support for paragraphs, line breaks, and basic punctuation. The parser tokenizes text into individual characters, words, and lines for the layout engine.
- **User Benefit:** Users can paste any text (essays, letters, notes) and have it processed automatically.
- **Technical Complexity:** **Low**
- **Acceptance Criteria:**
  - Supports Unicode characters (English + Hindi Devanagari in v2)
  - Handles special characters: `! @ # $ % & * ( ) - _ = + [ ] { } | ; : ' " , . < > ? /`
  - Preserves paragraph breaks
  - Maximum input: 10,000 characters (free), 50,000 characters (paid)

#### F2: Handwriting Style Selection
- **Description:** Pre-built handwriting styles (minimum 6 at launch) that define stroke paths, character proportions, and baseline behavior. Each style represents a distinct "handwriting personality."
- **User Benefit:** Users can pick a style that matches their desired aesthetic (neat, messy, cursive, print, etc.)
- **Technical Complexity:** **Medium**
- **Styles at Launch:**
  1. `Clean Print` — Neat, uniform print handwriting
  2. `Casual Script` — Relaxed, slightly connected letters
  3. `Student Messy` — Typical student handwriting with inconsistencies
  4. `Elegant Cursive` — Flowing, connected cursive
  5. `Bold Notes` — Thick strokes, marker-like feel
  6. `Tiny Neat` — Small, compact, precise handwriting

#### F3: Paper Background Selection
- **Description:** Realistic paper textures and ruled lines as background. Options include blank white, ruled (wide/narrow), grid, and dotted.
- **User Benefit:** Output looks like it was written on actual paper — ready for submission or sharing.
- **Technical Complexity:** **Low**
- **Paper Types:**
  | Paper Type | Description | Lines |
  |---|---|---|
  | Blank White | Clean white background | None |
  | Ruled (Wide) | Standard ruled paper | Horizontal lines, 10mm spacing |
  | Ruled (Narrow) | Narrow ruled paper | Horizontal lines, 7mm spacing |
  | Grid | Graph paper | 5mm × 5mm grid |
  | Dotted | Bullet journal style | 5mm dot grid |
  | Aged Paper | Yellowish, textured look | Optional ruled |
  | A4 Exam Sheet | Standard exam answer paper | Ruled + margin |

#### F4: Ink Color & Opacity
- **Description:** Color picker for ink with preset options (blue, black, blue-black, red) and custom HSL/hex input. Opacity slider for faded/light writing effects.
- **User Benefit:** Match the ink color to specific requirements (blue pen for exams, black for formal documents).
- **Technical Complexity:** **Low**
- **Presets:**
  - Blue Ballpoint: `hsl(220, 85%, 35%)`
  - Black Ink: `hsl(0, 0%, 10%)`
  - Blue-Black: `hsl(215, 60%, 25%)`
  - Red Pen: `hsl(0, 80%, 45%)`
  - Green Ink: `hsl(140, 70%, 30%)`
  - Pencil Grey: `hsl(0, 0%, 40%)` with 70% opacity

#### F5: Live Preview
- **Description:** Real-time rendering of the handwritten output as the user types or adjusts controls. The preview updates within 200ms of any change.
- **User Benefit:** WYSIWYG experience — users see exactly what they'll export.
- **Technical Complexity:** **Medium**
- **Requirements:**
  - Debounced re-render (200ms after last input change)
  - Pan & zoom on preview canvas
  - Page-by-page preview for multi-page output
  - Responsive scaling for different screen sizes

#### F6: Export System
- **Description:** Export the generated handwriting as PNG (raster), PDF (multi-page), or SVG (vector).
- **User Benefit:** Flexible output for different use cases (submit as image, print as PDF, edit as SVG).
- **Technical Complexity:** **Medium**
- **Export Options:**
  | Format | Resolution | Multi-Page | Use Case |
  |---|---|---|---|
  | PNG | 300 DPI | No (one image per page) | Quick sharing, submissions |
  | PDF | Vector + raster hybrid | Yes | Printing, formal submission |
  | SVG | Infinite (vector) | No | Further editing, design use |
  | JPG | 150/300 DPI | No | Compressed sharing |

#### F7: Basic Spacing & Size Controls
- **Description:** Sliders for letter spacing, word spacing, line height, font size, and margins.
- **User Benefit:** Fine-tune the output to match specific paper formats or personal preference.
- **Technical Complexity:** **Low**
- **Controls:**
  | Control | Range | Default | Unit |
  |---|---|---|---|
  | Font Size | 12–36 | 18 | px (rendered) |
  | Letter Spacing | -2 to +5 | 0.5 | px |
  | Word Spacing | 4–20 | 8 | px |
  | Line Height | 1.2–3.0 | 1.8 | multiplier |
  | Left Margin | 0–80 | 30 | px |
  | Top Margin | 0–60 | 25 | px |
  | Right Margin | 0–80 | 15 | px |

---

### 🟡 Advanced Features (Phase 2)

#### F8: AI Variation Engine
- **Description:** Intelligent randomization system that introduces human-like imperfections to each character: position jitter, rotation variance, stroke width fluctuation, baseline drift, and spacing inconsistency.
- **User Benefit:** Output looks genuinely handwritten — not like a repeated font stamp.
- **Technical Complexity:** **High**
- **Variation Parameters:**
  | Parameter | Description | Range | Default |
  |---|---|---|---|
  | Position Jitter | Random x/y offset per character | 0–3px | 0.8px |
  | Rotation Variance | Random rotation per character | 0–4° | 1.2° |
  | Stroke Width Variation | Random thickness change | 0–30% | 10% |
  | Spacing Inconsistency | Random gap variation between chars | 0–40% | 15% |
  | Baseline Drift | Gradual rise/fall of the writing line | 0–5px over 20 chars | 1.5px |
  | Size Variation | Random scale per character | 0–15% | 5% |

#### F9: Pressure Sensitivity Simulation
- **Description:** Simulates pen pressure by varying stroke width along the path — thicker at the start, thinner at the end (or vice versa), mimicking real ballpoint/fountain pen behavior.
- **User Benefit:** Adds a layer of realism that static-width strokes cannot achieve.
- **Technical Complexity:** **High**
- **Pressure Profiles:**
  - `Ballpoint` — Consistent pressure with slight variation at stroke starts
  - `Fountain Pen` — Thick downstrokes, thin upstrokes
  - `Felt Tip` — Uniform but with bleed at endpoints
  - `Pencil` — Light pressure, grainy texture

#### F10: Ink Bleed & Texture Effects
- **Description:** Post-processing effects that simulate ink spreading on paper, paper grain interaction, and slight smudging.
- **User Benefit:** Makes output indistinguishable from a scan of real handwriting.
- **Technical Complexity:** **High**
- **Effects:**
  - Gaussian blur (0.2–0.8px) on stroke edges
  - SVG filter for paper-grain interaction
  - Randomized opacity variation along strokes
  - Optional "smudge" effect on specific characters

#### F11: Multiple Page Layout
- **Description:** Automatic page-breaking with configurable page size (A4, Letter, Legal, custom) and margin controls. Each page is independently renderable.
- **User Benefit:** Write entire essays or assignments and get a properly paginated output.
- **Technical Complexity:** **Medium**
- **Page Sizes:**
  | Size | Width (mm) | Height (mm) |
  |---|---|---|
  | A4 | 210 | 297 |
  | Letter | 216 | 279 |
  | Legal | 216 | 356 |
  | A5 | 148 | 210 |
  | Custom | User-defined | User-defined |

#### F12: Character Alternate System
- **Description:** Each character has 3–5 alternate SVG forms. The system randomly selects among them to prevent the "same 'a' repeated 50 times" problem.
- **User Benefit:** Each instance of the same letter looks slightly different — just like real handwriting.
- **Technical Complexity:** **High**
- **Implementation:**
  - Minimum 3 variants per lowercase letter
  - Minimum 2 variants per uppercase letter
  - Minimum 2 variants per digit
  - Context-aware selection (e.g., 'a' after 't' might prefer a specific variant)

---

### 🔴 Premium Features (Phase 3–4)

#### F13: Custom Handwriting Upload
- **Description:** Users upload a sample of their own handwriting (scan or photo). The system extracts stroke data using image processing and creates a custom handwriting font/style.
- **User Benefit:** Generate text in *your own* handwriting — ultimate personalization.
- **Technical Complexity:** **Very High**
- **Process:**
  1. User uploads a reference sheet (provided template with all characters)
  2. System segments individual characters using contour detection
  3. Strokes are vectorized using edge detection + Potrace/AutoTrace
  4. Variations are generated from the single sample using ML augmentation
  5. Custom style is saved to user's profile

#### F14: Batch Processing
- **Description:** Upload a CSV/TXT file with multiple entries and generate handwritten output for each entry — useful for bulk letter generation.
- **User Benefit:** Create 100+ personalized handwritten notes in minutes.
- **Technical Complexity:** **Medium**
- **Limits:**
  - Free: N/A
  - Starter: 10 documents per batch
  - Pro: 100 documents per batch
  - Enterprise: Unlimited

#### F15: API Access
- **Description:** RESTful API for programmatic handwriting generation. Accepts text + style parameters, returns rendered image/PDF.
- **User Benefit:** Integrate handwriting generation into existing workflows, apps, or services.
- **Technical Complexity:** **High**
- **Endpoints:**
  ```
  POST /api/v1/generate
  Body: { text, style, paper, ink_color, variations, format }
  Response: { url, pages, metadata }
  
  GET  /api/v1/styles
  Response: { styles: [...] }
  
  POST /api/v1/custom-style
  Body: { image (multipart) }
  Response: { style_id, preview_url }
  ```

#### F16: Collaboration & Sharing
- **Description:** Share generated handwriting via link, embed in websites, or collaborate with team members on document creation.
- **User Benefit:** Easy sharing without downloading and re-uploading.
- **Technical Complexity:** **Medium**

#### F17: Multi-Language Support
- **Description:** Support for additional scripts — Hindi (Devanagari), Arabic, Mandarin (basic), Japanese (Hiragana/Katakana).
- **User Benefit:** Generate handwriting in regional languages.
- **Technical Complexity:** **Very High** (each script requires unique stroke data)
- **Rollout:**
  - Phase 3: Hindi (Devanagari)
  - Phase 4: Arabic, Japanese
  - Phase 5: Mandarin (basic)

---

## 1.3 User Flow

### Primary User Journey

```
┌──────────────────────────────────────────────────────────────────┐
│                        USER JOURNEY                              │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ① LANDING PAGE                                                  │
│  ┌──────────────────────────────────────────────────────┐        │
│  │ • Hero section with animated handwriting demo        │        │
│  │ • "Try it Free" CTA button                           │        │
│  │ • Feature highlights (3 cards)                       │        │
│  │ • Social proof / testimonials                        │        │
│  │ • Pricing section                                    │        │
│  └───────────────────────┬──────────────────────────────┘        │
│                          │ Click "Try it Free"                   │
│                          ▼                                       │
│  ② EDITOR PAGE (No login required for basic use)                 │
│  ┌──────────────────────────────────────────────────────┐        │
│  │ ┌─────────────────┐ ┌───────────────────────────┐   │        │
│  │ │  TEXT INPUT      │ │  LIVE PREVIEW             │   │        │
│  │ │  ┌─────────────┐ │ │  ┌─────────────────────┐ │   │        │
│  │ │  │ Type or     │ │ │  │ Real-time rendered  │ │   │        │
│  │ │  │ paste your  │ │ │  │ handwriting output  │ │   │        │
│  │ │  │ text here...│ │ │  │ with selected       │ │   │        │
│  │ │  │             │ │ │  │ style & settings    │ │   │        │
│  │ │  └─────────────┘ │ │  └─────────────────────┘ │   │        │
│  │ └─────────────────┘ └───────────────────────────┘   │        │
│  │ ┌───────────────────────────────────────────────┐   │        │
│  │ │  CONTROLS SIDEBAR                             │   │        │
│  │ │  • Style selector (dropdown + preview)        │   │        │
│  │ │  • Paper type (visual grid)                   │   │        │
│  │ │  • Ink color (preset + custom picker)         │   │        │
│  │ │  • Font size slider                           │   │        │
│  │ │  • Spacing controls (letter, word, line)      │   │        │
│  │ │  • Margin controls                            │   │        │
│  │ │  • Variation intensity (0–100%)               │   │        │
│  │ └───────────────────────────────────────────────┘   │        │
│  └───────────────────────┬──────────────────────────────┘        │
│                          │ Click "Generate" / Auto-preview       │
│                          ▼                                       │
│  ③ PREVIEW & REFINEMENT                                          │
│  ┌──────────────────────────────────────────────────────┐        │
│  │ • Full-page preview with zoom/pan                    │        │
│  │ • Page navigation (for multi-page)                   │        │
│  │ • "Regenerate" button (re-randomizes variations)     │        │
│  │ • Quick-adjust controls still visible                │        │
│  └───────────────────────┬──────────────────────────────┘        │
│                          │ Satisfied? Click "Download"           │
│                          ▼                                       │
│  ④ EXPORT                                                        │
│  ┌──────────────────────────────────────────────────────┐        │
│  │ • Format selection: PNG / PDF / SVG / JPG            │        │
│  │ • Resolution selection (for raster)                  │        │
│  │ • Download button                                    │        │
│  │ • [Premium] Share link generation                    │        │
│  │ • [Premium] Batch export                             │        │
│  └───────────────────────┬──────────────────────────────┘        │
│                          │                                       │
│                          ▼                                       │
│  ⑤ POST-DOWNLOAD                                                 │
│  ┌──────────────────────────────────────────────────────┐        │
│  │ • Prompt: "Sign up to save your settings"            │        │
│  │ • Prompt: "Upgrade for more styles & features"       │        │
│  │ • Share on social media widget                       │        │
│  │ • Rate your experience (1–5 stars)                   │        │
│  └──────────────────────────────────────────────────────┘        │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

### Secondary Flows

#### Returning User (Logged In)
```
Landing → Auto-redirect to Editor → Load saved settings → Edit → Export
```

#### Custom Handwriting Upload (Premium)
```
Profile → Upload Handwriting → Processing (30–60 sec) → Preview Style → Save to Library → Use in Editor
```

#### Batch Processing (Premium)
```
Editor → Upload CSV/TXT → Configure Style → Batch Generate → Download ZIP
```

---

## 1.4 Monetization Strategy

### Free vs Paid Model

The product uses a **Freemium model** with usage-based limits on the free tier to drive conversions.

### Tier Comparison

| Feature | 🆓 Free | 💰 Starter (₹149/mo) | 🚀 Pro (₹399/mo) | 🏢 Enterprise (Custom) |
|---|---|---|---|---|
| Characters per export | 2,000 | 10,000 | 50,000 | Unlimited |
| Handwriting styles | 3 | 6 | 15+ | All + custom |
| Paper types | 3 | 7 | All | All + custom |
| Export formats | PNG only | PNG, JPG | PNG, PDF, SVG, JPG | All + API |
| Export resolution | 150 DPI | 300 DPI | 300 DPI | Up to 600 DPI |
| AI variation engine | Basic | Full | Full + advanced | Full + ML |
| Ink bleed effects | ❌ | ❌ | ✅ | ✅ |
| Pressure simulation | ❌ | Basic | Full | Full |
| Custom handwriting | ❌ | ❌ | 1 style | Unlimited |
| Batch processing | ❌ | ❌ | 10/batch | Unlimited |
| API access | ❌ | ❌ | ❌ | ✅ |
| Exports per day | 5 | 30 | Unlimited | Unlimited |
| Watermark | Small watermark | None | None | White-label option |
| Support | Community | Email | Priority | Dedicated |

### Pricing Strategy (India-Focused)

| Plan | Monthly | Yearly (20% off) | Per-use (no subscription) |
|---|---|---|---|
| Free | ₹0 | ₹0 | ₹0 |
| Starter | ₹149/mo | ₹1,430/yr (₹119/mo effective) | ₹29/export |
| Pro | ₹399/mo | ₹3,830/yr (₹319/mo effective) | ₹59/export |
| Enterprise | Custom | Custom | Custom |

**Why these prices:**
- ₹149/mo is below the price of a coffee in urban India — low barrier
- ₹399/mo is comparable to Netflix mobile plan — perceived as reasonable for professional use
- Per-use pricing captures one-time users (exam season spikes)

### Upsell Triggers

| Trigger Point | Upsell Offer |
|---|---|
| User hits 2,000 char limit | "Upgrade to Starter for 5× more characters" |
| User tries to export PDF | "PDF export available on Starter plan" |
| User clicks locked style | "Unlock all 15+ styles with Pro" |
| 3rd export in a day (free) | "Running low on exports — upgrade for unlimited" |
| User shares on social | "Get 3 free Pro exports for sharing" |
| Exam season (March–April) | "Student Special: ₹99/mo Starter plan" |
| User returns 3+ times | "Save your settings — create a free account" |

### Revenue Projections (Conservative)

| Metric | Month 1 | Month 6 | Month 12 |
|---|---|---|---|
| MAU (Monthly Active Users) | 5,000 | 50,000 | 200,000 |
| Free-to-Paid Conversion | 2% | 3% | 4% |
| Paid Users | 100 | 1,500 | 8,000 |
| ARPU (Avg Revenue Per User) | ₹200 | ₹220 | ₹250 |
| Monthly Revenue | ₹20,000 | ₹3,30,000 | ₹20,00,000 |
| Annual Run Rate | ₹2.4L | ₹39.6L | ₹2.4Cr |

---

## 1.5 Success Metrics

### Key Performance Indicators (KPIs)

| Metric | Target (6 months) | Measurement |
|---|---|---|
| Time to First Export | < 60 seconds | Analytics |
| Daily Active Users | 5,000+ | Analytics |
| Free → Paid Conversion | 3%+ | Subscription data |
| Export Success Rate | 99.5%+ | Error tracking |
| Average Session Duration | 4+ minutes | Analytics |
| NPS (Net Promoter Score) | 50+ | Survey |
| Page Load Time | < 2 seconds | Performance monitoring |
| Preview Render Time | < 500ms | Performance monitoring |

---

## 1.6 Competitive Analysis

| Competitor | Approach | Weakness | Our Advantage |
|---|---|---|---|
| Handwriting fonts (Google Fonts) | Static font files | No variation — obvious repeating patterns | AI variation engine |
| Calligraphr | Custom font creation | Complex process, no AI variation | One-click generation |
| Text to Handwriting (various) | Image-based stamp | Low quality, visible repetition | SVG stroke-level rendering |
| Realistic Handwriting apps | Mobile-only, limited | Platform-restricted, paid upfront | Web-based, freemium |

---

*Next: [System Architecture →](./02-SYSTEM-ARCHITECTURE.md)*
