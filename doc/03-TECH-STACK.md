# 3. TECH STACK (JUSTIFIED)

> **Product:** AI Text to Handwriting Generator  
> **Version:** 1.0.0  
> **Date:** March 23, 2026  

---

## 3.1 Frontend

### Framework: **React 18+ with Vite**

| Aspect | Detail |
|---|---|
| **Choice** | React 18 with Vite bundler |
| **Why** | React's component model maps perfectly to the editor UI (TextInput, Preview, ControlsSidebar are natural components). Vite provides sub-second HMR and optimized builds. React's ecosystem has mature SVG manipulation libraries. |
| **Alternatives Considered** | |
| Vue 3 | Excellent reactive system, but smaller ecosystem for SVG tooling. Team expertise in React is stronger. |
| Svelte | Great performance, but less mature ecosystem for complex canvas/SVG applications. Fewer hiring candidates. |
| Vanilla JS | Maximum performance, but managing complex UI state (undo/redo, real-time preview) without a framework leads to spaghetti code. |
| Next.js | SSR not needed — this is a client-heavy tool app, not a content site. Next.js adds unnecessary complexity. |

**Key React Libraries:**
| Library | Purpose | Version |
|---|---|---|
| `react` | UI framework | ^18.3 |
| `react-dom` | DOM rendering | ^18.3 |
| `@vitejs/plugin-react` | Vite integration | ^4.0 |

---

### Styling: **Vanilla CSS + CSS Modules**

| Aspect | Detail |
|---|---|
| **Choice** | Vanilla CSS with CSS Modules for scoping |
| **Why** | Full control over every pixel. No framework overhead. CSS Modules prevent class name collisions. CSS custom properties enable theming. Modern CSS features (container queries, `:has()`, nesting) eliminate the need for preprocessors. |
| **Alternatives Considered** | |
| TailwindCSS | Utility-first approach adds verbosity to JSX. For a design-heavy app with custom SVG rendering, precise CSS control is essential. Tailwind's preset values would fight against the pixel-perfect requirements. |
| Styled Components | Runtime CSS-in-JS has performance overhead on re-renders — problematic when the preview re-renders on every keystroke. |
| Sass/SCSS | Nesting and variables are now native CSS features. Sass adds a build step with minimal benefit. |

**CSS Architecture:**
```
styles/
├── tokens.css          /* Colors, spacing, typography variables */
├── reset.css           /* Modern CSS reset */
├── global.css          /* Base styles, body, scrollbars */
├── animations.css      /* Keyframe animations */
└── components/
    ├── Editor.module.css
    ├── Preview.module.css
    ├── Controls.module.css
    ├── ExportModal.module.css
    └── shared.module.css
```

---

### State Management: **Zustand**

| Aspect | Detail |
|---|---|
| **Choice** | Zustand |
| **Why** | Minimal boilerplate (no providers, no reducers, no actions). Excellent TypeScript support. Supports sliced stores for separation of concerns. Built-in `subscribeWithSelector` for fine-grained re-renders. Tiny bundle (1.1KB). Perfect for medium-complexity state without Redux verbosity. |
| **Alternatives Considered** | |
| Redux Toolkit | Powerful but overkill. The app has ~5 state slices, not hundreds. Redux adds ~7KB + boilerplate. |
| Jotai | Atomic model is great but less intuitive for state that's naturally grouped (all variation params together). |
| React Context | Fine for small state, but causes unnecessary re-renders for large state trees. The preview depends on 20+ state variables — Context would re-render everything on any change. |
| MobX | Great reactivity, but proxy-based approach can introduce subtle bugs with SVG object manipulation. |

**Store Structure:**
```typescript
// Single store with slices
interface AppStore {
  // Text slice
  inputText: string;
  setInputText: (text: string) => void;
  
  // Style slice
  selectedStyle: string;
  fontSize: number;
  setFontSize: (size: number) => void;
  // ... more style state
  
  // Variation slice
  variationConfig: VariationConfig;
  setVariationConfig: (config: Partial<VariationConfig>) => void;
  
  // UI slice
  previewZoom: number;
  isExporting: boolean;
  activeTab: 'style' | 'paper' | 'ink' | 'variation';
}
```

---

### Additional Frontend Libraries

| Library | Purpose | Size | Why Not Alternative |
|---|---|---|---|
| `react-colorful` | Ink color picker | 2.5KB | Lightest color picker. `react-color` is 13KB. |
| `react-slider` | Range sliders for controls | 3KB | Accessible, customizable. Native `<input type="range">` has limited styling. |
| `react-hot-toast` | Notifications | 5KB | Lightweight, beautiful defaults. `react-toastify` is 30KB. |
| `react-icons` | Icon library | Tree-shakeable | Only imports used icons. Full icon pack would be huge. |
| `use-debounce` | Debounce text input → preview | 0.5KB | Simpler than custom debounce logic. |
| `immer` | Immutable state updates | 4KB | Used inside Zustand for complex nested state updates. |

---

## 3.2 Rendering & Graphics

### SVG Rendering Approach: **SVG DOM (Primary) + Canvas (Export)**

| Aspect | Detail |
|---|---|
| **Choice** | SVG for preview rendering, Canvas for rasterized export |
| **Why** | SVG is vector-based — strokes remain crisp at any zoom level. SVG DOM elements can be individually styled, transformed, and filtered. SVG filters (`<feGaussianBlur>`, `<feTurbulence>`) enable ink bleed effects natively. Canvas is used only for PNG/JPG export (rasterizing the SVG at target DPI). |
| **Alternatives Considered** | |
| Canvas Only | Canvas gives pixel-level control but loses vector scalability. Individual character manipulation (hover, selection) would require hit-testing. No built-in filter system for ink effects. |
| WebGL | Extreme performance for thousands of elements, but massive complexity overhead. Shaders for text rendering is overengineering for this use case. |
| HTML5 `<div>` with CSS transforms | Limited control over stroke paths. Can't simulate pressure/width variation. No ink bleed filters. |

**SVG Strategy:**
```
PREVIEW MODE (Interactive)
┌─────────────────────────────────┐
│  <svg viewBox="0 0 794 1123">   │  ← A4 at 96 DPI
│    <defs>                       │
│      <filter id="inkBleed">     │  ← SVG filters for effects
│      <filter id="paperGrain">   │
│    </defs>                      │
│    <g id="paper-layer">         │  ← Paper background
│      <rect fill="#fff"/>        │
│      <line ...repeated/>        │  ← Ruled lines
│    </g>                         │
│    <g id="text-layer">          │  ← Handwritten text
│      <path d="..." />           │  ← Each character stroke
│      <path d="..." />           │
│    </g>                         │
│    <g id="effects-layer">       │  ← Post-processing
│    </g>                         │
│  </svg>                         │
└─────────────────────────────────┘

EXPORT MODE (Rasterization)
┌─────────────────────────────────┐
│  1. Create off-screen <canvas>  │
│  2. Set canvas to target DPI    │  ← 300 DPI = 2480×3508 for A4
│  3. Draw SVG onto canvas        │
│  4. canvas.toBlob('image/png')  │
│  5. Trigger download            │
└─────────────────────────────────┘
```

---

### Font Data Format: **Custom JSON (Pre-processed from SVG fonts)**

| Aspect | Detail |
|---|---|
| **Choice** | Custom JSON font data format with SVG path strings |
| **Why** | Standard font formats (TTF, OTF, WOFF) are designed for text rendering, not stroke manipulation. We need individual stroke paths per character, multiple variants, and direct SVG path data. Custom JSON allows: individual path access, variant storage, metadata embedding, and fast lookup without font parsing at runtime. |
| **Alternatives Considered** | |
| OpenType.js | Parses OTF/TTF to get glyph paths — but fonts don't have variant data, and parsing is CPU-intensive. Good for v2 custom font import. |
| SVG Fonts | Native SVG font format — but deprecated in most browsers. |
| Web Fonts (WOFF2) + DOM | Render text using web fonts, then add CSS transforms. This approach loses stroke-level control and prevents pressure/width variation. |

**Font Data JSON Structure:**
```json
{
  "id": "casual-script",
  "name": "Casual Script",
  "version": "1.0.0",
  "metrics": {
    "unitsPerEm": 1000,
    "ascender": 800,
    "descender": -200,
    "xHeight": 500,
    "capHeight": 700,
    "defaultWidth": 500
  },
  "characters": {
    "a": {
      "variants": [
        {
          "id": 0,
          "paths": ["M 50 500 C 50 300 200 250 300 250 C 400 250 450 350 450 500 L 450 0"],
          "width": 500,
          "height": 700,
          "baselineOffset": 0,
          "weight": 1.0
        },
        {
          "id": 1,
          "paths": ["M 55 490 C 48 310 205 245 298 252..."],
          "width": 510,
          "height": 695,
          "baselineOffset": 5,
          "weight": 0.8
        }
      ]
    }
  },
  "kerningPairs": {
    "AV": -40,
    "To": -30,
    "Wa": -20
  }
}
```

**Font Data Creation Pipeline:**
```
Manual SVG Design (Illustrator / Figma / Inkscape)
       │
       ▼
SVG files exported per character (a.svg, b.svg, etc.)
       │
       ▼
Build script extracts <path d="..."> from each SVG
       │
       ▼
Paths normalized to standard coordinate system
       │
       ▼
Multiple variants per character assembled
       │
       ▼
JSON font file generated → stored in /public/fonts/
```

---

### SVG Manipulation: **Native DOM API + Custom Utilities**

| Aspect | Detail |
|---|---|
| **Choice** | Native `document.createElementNS()` + custom helper library |
| **Why** | SVG DOM manipulation is straightforward. Libraries like Snap.svg or SVG.js add abstraction overhead without significant benefit for our use case (we're creating paths, not editing them interactively). Custom utilities are tiny and purpose-built. |
| **Alternatives Considered** | |
| Snap.svg | Powerful SVG manipulation, but 30KB+ and designed for interactive SVG editing (drag, resize). We just need to create and compose static SVG elements. |
| D3.js | Great for data visualization, overkill for static SVG generation. |
| Paper.js | Canvas-based vector graphics. Excellent API but forces Canvas rendering (we need SVG for preview). |

---

## 3.3 AI / Variation Layer

### Basic Variation: **Noise-Based (Phase 1–2)**

| Aspect | Detail |
|---|---|
| **Choice** | Custom implementation: Gaussian noise + Perlin noise + Seeded PRNG |
| **Why** | Gaussian noise provides natural-looking random variation (most real-world measurement errors are Gaussian). Perlin noise creates smooth, continuous variation (better for baseline drift and pressure simulation than white noise). Seeded PRNG allows reproducible output (same seed → same handwriting — useful for "regenerate" feature). |

**Noise Implementation:**

```typescript
// Gaussian Noise — for position jitter, size variation
function gaussianRandom(mean: number, stddev: number, rng: SeededRNG): number {
  // Box-Muller transform
  const u1 = rng.next();
  const u2 = rng.next();
  const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  return mean + z * stddev;
}

// Perlin Noise — for baseline drift, pressure variation
// Using classic 1D Perlin noise with configurable frequency
class PerlinNoise {
  private permutation: number[];
  
  constructor(seed: number) {
    this.permutation = generatePermutation(seed);
  }
  
  noise(x: number): number {
    // Returns value in [-1, 1]
    // Smooth, continuous, deterministic
  }
}

// Seeded PRNG — for reproducible randomness
class SeededRNG {
  private state: number;
  
  constructor(seed: number) {
    this.state = seed;
  }
  
  next(): number {
    // Mulberry32 algorithm
    this.state |= 0;
    this.state = (this.state + 0x6D2B79F5) | 0;
    let t = Math.imul(this.state ^ (this.state >>> 15), 1 | this.state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
}
```

---

### Advanced Variation: **ML-Based (Phase 3+)**

| Aspect | Detail |
|---|---|
| **Choice** | TensorFlow.js (client-side) + Python (server-side for training) |
| **Why** | TF.js allows running inference in the browser — no server round-trip for real-time preview. Python (PyTorch/TensorFlow) is used only for model training. The model is exported as a TF.js graph model for client deployment. |
| **Alternatives Considered** | |
| ONNX Runtime Web | Good alternative to TF.js, smaller runtime. Consider if model complexity is low. |
| Server-side inference only | Adds latency, server cost, and breaks offline capability. Only for very large models. |
| WebAssembly custom ML | Maximum performance, but requires C++/Rust expertise and custom inference code. |

**ML Model Architecture (Phase 3):**

```
Model: HandwritingVariationNet
Type: Conditional Variational Autoencoder (CVAE)
Purpose: Generate natural character variations from a base stroke

Input:  Base character stroke paths (normalized points)
        + Style embedding (learned per handwriting style)
        + Random latent vector z ~ N(0, I)

Output: Varied character stroke paths

Architecture:
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Encoder    │     │   Latent     │     │   Decoder    │
│              │     │   Space      │     │              │
│ Input stroke │────►│ μ, σ         │────►│ Varied stroke│
│ (N × 2)     │     │ z = μ+σ·ε   │     │ (N × 2)     │
│              │     │              │     │              │
│ Conv1D × 3  │     │ dim = 32     │     │ Conv1D × 3  │
│ + GRU       │     │              │     │ + GRU       │
└──────────────┘     └──────────────┘     └──────────────┘

Training Data: IAM Handwriting Dataset + RIMES + custom collected
Model Size: ~2MB (quantized for browser)
Inference Time: <5ms per character (WebGL backend)
```

---

## 3.4 Backend

### API Framework: **Hono**

| Aspect | Detail |
|---|---|
| **Choice** | Hono (lightweight web framework) |
| **Why** | Ultra-lightweight (14KB), runs on multiple runtimes (Node.js, Bun, Deno, Cloudflare Workers). Built-in middleware for CORS, auth, rate limiting. TypeScript-first. Perfect for an API that's secondary to the client-side app. |
| **Alternatives Considered** | |
| Express | Battle-tested but heavier (500KB+). Less TypeScript-friendly. Callback-heavy patterns. |
| Fastify | Great performance, but more complex plugin system than needed. |
| tRPC | End-to-end type safety is appealing, but adds tight coupling between client and server. |

---

### Database: **PostgreSQL (via Drizzle ORM)**

| Aspect | Detail |
|---|---|
| **Choice** | PostgreSQL with Drizzle ORM |
| **Why** | PostgreSQL handles relational data (users → subscriptions → custom styles → usage logs) naturally. Drizzle ORM is lightweight (focuses on SQL, not ORMs), TypeScript-native, and generates type-safe queries. JSON columns can store style configurations without a separate NoSQL database. |
| **Alternatives Considered** | |
| MySQL | Slightly less capable JSON support. PostgreSQL's `jsonb` type is superior for storing style configs. |
| MongoDB | Schema-less flexibility isn't needed — our data model is well-defined. SQL joins are better for user → subscription → usage queries. |
| SQLite (Turso) | Excellent for edge/serverless, but PostgreSQL offers better concurrent write handling for auth/subscription updates. |
| Prisma | Heavier ORM, slower cold starts, generated client adds bloat. Drizzle is leaner. |

**Schema Overview:**
```sql
-- Core tables
users (id, email, name, auth_provider, created_at)
subscriptions (id, user_id, tier, status, stripe_id, expires_at)
custom_styles (id, user_id, name, font_data_url, created_at)
usage_logs (id, user_id, action, chars_used, created_at)
saved_preferences (id, user_id, config_json, updated_at)
```

---

### Caching: **Redis (Upstash)**

| Aspect | Detail |
|---|---|
| **Choice** | Upstash Redis (serverless Redis) |
| **Why** | Sub-millisecond reads for session data. Rate limiting with `INCR` + `EXPIRE` is trivial. Serverless pricing (pay per request) keeps costs near-zero at low scale. No infrastructure management. |
| **Alternatives Considered** | |
| In-memory (Node.js) | Doesn't survive restarts. Can't share between multiple server instances. |
| Cloudflare KV | Good for static assets, but slower writes and eventual consistency makes it unsuitable for rate limiting. |

---

### Payment Gateway: **Razorpay**

| Aspect | Detail |
|---|---|
| **Choice** | Razorpay |
| **Why** | India-first product needs India-first payment gateway. Supports UPI, cards, net banking, wallets. ₹2 per successful transaction (competitive). Excellent developer docs. Subscription billing support. |
| **Alternatives Considered** | |
| Stripe | Better global coverage, but higher fees for Indian transactions. UPI support launched recently but less mature. |
| PayU | Established in India, but developer experience is inferior to Razorpay. |

---

### Authentication: **Lucia Auth**

| Aspect | Detail |
|---|---|
| **Choice** | Lucia (lightweight auth library) |
| **Why** | Framework-agnostic, session-based auth. Supports Google OAuth, email/password, and magic links. No vendor lock-in (unlike Auth0, Firebase Auth). Full control over session storage and user data. |
| **Alternatives Considered** | |
| NextAuth.js | Tightly coupled with Next.js. We're using Vite + Hono. |
| Auth0 | Managed service — excellent DX but expensive at scale. ₹0 is better than ₹23,000/mo for 1000+ MAU. |
| Firebase Auth | Free tier is generous, but vendor lock-in to Google ecosystem. |
| Clerk | Beautiful UX, but premium pricing. Overkill for our needs. |

---

## 3.5 Deployment

### Hosting Strategy

```
┌──────────────────────────────────────────────────────────────────┐
│                    DEPLOYMENT ARCHITECTURE                        │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐    │
│  │  FRONTEND (Static)                                       │    │
│  │  • Vercel (free tier for starters)                       │    │
│  │  • Auto-deploy from GitHub main branch                   │    │
│  │  • Edge network (300+ PoPs globally)                     │    │
│  │  • Automatic HTTPS                                       │    │
│  │  • Preview deployments for PRs                           │    │
│  └──────────────────────────────────────────────────────────┘    │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐    │
│  │  BACKEND (API)                                           │    │
│  │  Option A: Railway.app (simple, $5/mo starter)           │    │
│  │  Option B: Fly.io (edge computing, $0.50/mo starter)     │    │
│  │  Option C: Hono on Cloudflare Workers (serverless)       │    │
│  │                                                          │    │
│  │  Recommendation: Start with Railway (simple), migrate    │    │
│  │  to Cloudflare Workers when scale demands it.            │    │
│  └──────────────────────────────────────────────────────────┘    │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐    │
│  │  DATABASE                                                │    │
│  │  • Neon (serverless PostgreSQL, free tier: 0.5GB)        │    │
│  │  • Auto-scaling, branching for dev/staging               │    │
│  │  • Connection pooling via PgBouncer                      │    │
│  └──────────────────────────────────────────────────────────┘    │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐    │
│  │  STATIC ASSETS (CDN)                                     │    │
│  │  • Cloudflare R2 (S3-compatible, no egress fees)         │    │
│  │  • Font data files (~50KB each × 15 fonts = 750KB)       │    │
│  │  • Paper textures (~100KB each × 10 papers = 1MB)        │    │
│  │  • Total asset size: ~2MB (cached indefinitely)          │    │
│  └──────────────────────────────────────────────────────────┘    │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐    │
│  │  MONITORING & ANALYTICS                                  │    │
│  │  • Sentry (error tracking, free tier: 5K events/mo)      │    │
│  │  • Plausible (privacy-first analytics, €9/mo)            │    │
│  │  • UptimeRobot (uptime monitoring, free tier)            │    │
│  └──────────────────────────────────────────────────────────┘    │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

### CDN Strategy

| Asset Type | CDN | Cache Duration | Cache Key |
|---|---|---|---|
| Font data (JSON) | Cloudflare R2 + CDN | 30 days | `fonts/{styleId}/{version}.json` |
| Paper textures | Cloudflare R2 + CDN | 30 days | `textures/{paperId}.webp` |
| App bundle (JS/CSS) | Vercel Edge | Content-hash based | Auto-managed by Vite |
| User uploads | Cloudflare R2 | 24 hours (temp) | `uploads/{userId}/{uuid}` |
| Generated exports | Cloudflare R2 | 1 hour | `exports/{hash}` |

---

### Scaling Strategy

| Scale Phase | Users | Architecture | Monthly Cost |
|---|---|---|---|
| **Launch** (0–5K MAU) | <5K | Vercel free + Railway $5 + Neon free | ~₹500/mo |
| **Growth** (5K–50K MAU) | 5K–50K | Vercel Pro + Railway $20 + Neon Pro | ~₹5,000/mo |
| **Scale** (50K–500K MAU) | 50K–500K | Vercel Pro + Cloudflare Workers + Neon Scale | ~₹15,000/mo |
| **Enterprise** (500K+ MAU) | 500K+ | Multi-region Workers + dedicated Postgres + R2 | ~₹50,000+/mo |

**Key Scaling Decisions:**
1. **Client-side rendering eliminates server bottleneck** — 95% of computation happens in the browser
2. **Serverless backend** scales automatically with traffic
3. **CDN-cached font data** means the most-requested assets never hit the origin
4. **Edge deployment** (Cloudflare Workers) keeps API latency <50ms globally
5. **Database connection pooling** prevents connection exhaustion under load

---

### CI/CD Pipeline

```
┌──────────────────────────────────────────────────────────┐
│                    CI/CD PIPELINE                         │
│                                                          │
│  Push to GitHub                                          │
│       │                                                  │
│       ├──► Lint (ESLint + Prettier)                      │
│       ├──► Type Check (tsc --noEmit)                     │
│       ├──► Unit Tests (Vitest)                           │
│       ├──► Build (Vite build)                            │
│       ├──► Bundle Size Check (< 200KB gzipped)           │
│       └──► Preview Deploy (Vercel preview)               │
│                                                          │
│  Merge to main                                           │
│       │                                                  │
│       ├──► All above checks                              │
│       ├──► E2E Tests (Playwright)                        │
│       ├──► Deploy Frontend (Vercel production)           │
│       ├──► Deploy Backend (Railway/Workers)              │
│       └──► Notify team (Slack/Discord webhook)           │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

---

## 3.6 Tech Stack Summary Table

| Layer | Technology | Bundle Impact | Justification |
|---|---|---|---|
| **Framework** | React 18 + Vite | ~45KB | Industry standard, huge ecosystem |
| **Styling** | CSS Modules | 0KB runtime | Zero overhead, full control |
| **State** | Zustand | ~1KB | Minimal boilerplate, excellent perf |
| **Rendering** | SVG DOM + Canvas | 0KB (native) | Vector precision + raster export |
| **Font Data** | Custom JSON | ~50KB/font | Direct stroke access, variants |
| **Noise** | Custom Perlin/Gaussian | ~2KB | Lightweight, purpose-built |
| **ML (Phase 3)** | TensorFlow.js | ~200KB | Client-side inference |
| **Export PDF** | jsPDF | ~30KB | Reliable PDF generation |
| **Backend** | Hono | ~14KB | Ultra-light, multi-runtime |
| **Database** | PostgreSQL (Neon) | N/A | Serverless, free tier |
| **Cache** | Redis (Upstash) | N/A | Serverless, sub-ms reads |
| **Auth** | Lucia | ~5KB | Lightweight, no vendor lock-in |
| **Payments** | Razorpay | SDK ~20KB | India-first, UPI support |
| **Hosting** | Vercel + Cloudflare | N/A | Edge network, auto-scaling |
| **Monitoring** | Sentry | ~10KB | Error tracking, performance |

**Total Frontend Bundle (Estimated):**
- Core app: ~80KB gzipped
- With PDF export: ~110KB gzipped  
- With ML model (Phase 3): ~310KB gzipped

---

*Previous: [System Architecture ←](./02-SYSTEM-ARCHITECTURE.md) | Next: [System Design →](./04-SYSTEM-DESIGN.md)*
