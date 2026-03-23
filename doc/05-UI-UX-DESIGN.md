# 5. UI/UX DESIGN

> **Product:** AI Text to Handwriting Generator  
> **Version:** 1.0.0  
> **Date:** March 23, 2026  

---

## 5.1 Layout Architecture

### Overall Layout Structure

```
┌──────────────────────────────────────────────────────────────────────────┐
│  NAVBAR (fixed top, 56px height)                                         │
│  ┌──────┬────────────────────────────────────────────────┬──────────────┐│
│  │ Logo │              Navigation                        │ User / CTA   ││
│  └──────┴────────────────────────────────────────────────┴──────────────┘│
├──────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  MAIN WORKSPACE (calc(100vh - 56px))                                     │
│  ┌───────────────────────────┬───────────────────────────────────────┐   │
│  │                           │                                       │   │
│  │  TEXT INPUT PANEL         │  PREVIEW PANEL                        │   │
│  │  (Left, 40% width)       │  (Right, 60% width)                   │   │
│  │                           │                                       │   │
│  │  ┌───────────────────┐   │   ┌───────────────────────────────┐   │   │
│  │  │                   │   │   │                               │   │   │
│  │  │  <textarea>       │   │   │   RENDERED HANDWRITING        │   │   │
│  │  │                   │   │   │   PREVIEW                     │   │   │
│  │  │  Type or paste    │   │   │                               │   │   │
│  │  │  your text here   │   │   │   ┌─────────────────────┐   │   │   │
│  │  │                   │   │   │   │░░░░░░░░░░░░░░░░░░░░░│   │   │   │
│  │  │                   │   │   │   │░  Hello World!  ░░░░│   │   │   │
│  │  │                   │   │   │   │░  This is a    ░░░░│   │   │   │
│  │  │                   │   │   │   │░  test.        ░░░░│   │   │   │
│  │  │                   │   │   │   │░░░░░░░░░░░░░░░░░░░░░│   │   │   │
│  │  │                   │   │   │   └─────────────────────┘   │   │   │
│  │  │                   │   │   │                               │   │   │
│  │  └───────────────────┘   │   │   [Page 1 of 3] < >           │   │   │
│  │                           │   └───────────────────────────────┘   │   │
│  │  ┌───────────────────┐   │                                       │   │
│  │  │ CONTROLS (Tabbed) │   │   ┌───────────────────────────────┐   │   │
│  │  │                   │   │   │ EXPORT BAR (bottom)            │   │   │
│  │  │ [Style][Paper]    │   │   │                               │   │   │
│  │  │ [Ink][Spacing]    │   │   │ [Regenerate] [Format ▼]       │   │   │
│  │  │ [Variation]       │   │   │            [⬇ Download]       │   │   │
│  │  │                   │   │   └───────────────────────────────┘   │   │
│  │  │ {Active tab       │   │                                       │   │
│  │  │  controls here}   │   │                                       │   │
│  │  │                   │   │                                       │   │
│  │  └───────────────────┘   │                                       │   │
│  │                           │                                       │   │
│  └───────────────────────────┴───────────────────────────────────────┘   │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘
```

### Responsive Breakpoints

```
DESKTOP (≥1200px):
  Two-column layout: Input (40%) | Preview (60%)
  Controls below text input

TABLET (768px – 1199px):
  Two-column layout: Input (45%) | Preview (55%)
  Controls in collapsible sidebar overlay
  Export bar docked to bottom

MOBILE (< 768px):
  Single-column layout with tab navigation:
  [Input] [Preview] [Controls]
  
  Each tab shows full-width content
  Export button always visible (fixed bottom bar)
  
  ┌───────────────────────────┐
  │ [📝 Input] [👁 Preview]   │
  │ [⚙ Controls]              │
  ├───────────────────────────┤
  │                           │
  │  (Active tab content)     │
  │                           │
  │                           │
  │                           │
  ├───────────────────────────┤
  │ [⬇ Download]             │
  └───────────────────────────┘
```

---

### Editor Screen (Detailed)

```
┌─────────────────────────────────────────────┐
│  TEXT INPUT PANEL                             │
│                                             │
│  ┌─────────────────────────────────────────┐│
│  │ Character Count: 1,234 / 2,000          ││
│  │ ████████████████████░░░░░░░  62%        ││
│  └─────────────────────────────────────────┘│
│                                             │
│  ┌─────────────────────────────────────────┐│
│  │                                         ││
│  │  textarea {                             ││
│  │    font-family: 'Inter', sans-serif;    ││
│  │    font-size: 15px;                     ││
│  │    line-height: 1.8;                    ││
│  │    padding: 20px;                       ││
│  │    border: 1px solid var(--border);     ││
│  │    border-radius: 12px;                 ││
│  │    resize: none;                        ││
│  │    min-height: 300px;                   ││
│  │    background: var(--surface);          ││
│  │    color: var(--text-primary);          ││
│  │  }                                      ││
│  │                                         ││
│  │  Placeholder: "Type or paste your       ││
│  │   text here... ✍️"                      ││
│  │                                         ││
│  └─────────────────────────────────────────┘│
│                                             │
│  ┌─────────────────────────────────────────┐│
│  │ Quick Actions:                          ││
│  │ [📋 Paste] [🗑 Clear] [↩ Undo] [↪ Redo]││
│  └─────────────────────────────────────────┘│
│                                             │
└─────────────────────────────────────────────┘
```

---

### Preview Panel (Detailed)

```
┌──────────────────────────────────────────────────┐
│  PREVIEW PANEL                                    │
│                                                  │
│  ┌──────────────────────────────────────────────┐│
│  │ Zoom Controls:                               ││
│  │ [🔍-] [75%] [🔍+] [Fit Page] [100%]         ││
│  └──────────────────────────────────────────────┘│
│                                                  │
│  ┌──────────────────────────────────────────────┐│
│  │ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ ││
│  │ ░┌──────────────────────────────────────┐░░░ ││
│  │ ░│  (Paper background)                  │░░░ ││
│  │ ░│  __________________________________ │░░░ ││
│  │ ░│  |                                  │░░░ ││
│  │ ░│  | Hello World! This is a tes       │░░░ ││
│  │ ░│  |________________________________  │░░░ ││
│  │ ░│  |                                  │░░░ ││
│  │ ░│  | t of the AI Text to Handwri      │░░░ ││
│  │ ░│  |________________________________  │░░░ ││
│  │ ░│  |                                  │░░░ ││
│  │ ░│  | ting Generator application.      │░░░ ││
│  │ ░│  |________________________________  │░░░ ││
│  │ ░│  |                                  │░░░ ││
│  │ ░│  | It converts typed text into      │░░░ ││
│  │ ░│  |________________________________  │░░░ ││
│  │ ░│                                      │░░░ ││
│  │ ░└──────────────────────────────────────┘░░░ ││
│  │ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ ││
│  └──────────────────────────────────────────────┘│
│                                                  │
│  ┌──────────────────────────────────────────────┐│
│  │ Pages: [◀] Page 1 of 3 [▶]                  ││
│  └──────────────────────────────────────────────┘│
│                                                  │
│  Features:                                       │
│  • Mouse wheel zoom (ctrl + scroll)              │
│  • Click + drag to pan                           │
│  • Double-click to reset view                    │
│  • Paper shadow for depth effect                 │
│  • Checkered background outside paper            │
│                                                  │
└──────────────────────────────────────────────────┘
```

---

### Controls Sidebar (Detailed)

```
┌─────────────────────────────────────────────┐
│  CONTROLS PANEL (Tabbed)                     │
│                                             │
│  ┌─────┬──────┬─────┬────────┬──────────┐  │
│  │Style│Paper │ Ink │Spacing │Variation │  │
│  └──┬──┴──────┴─────┴────────┴──────────┘  │
│     │                                       │
│  ═══╧═══════════════════════════════════════│
│                                             │
│  (Content changes based on active tab)      │
│                                             │
└─────────────────────────────────────────────┘
```

---

## 5.2 Controls (Detailed per Tab)

### Tab 1: Style Selector

```
┌─────────────────────────────────────────────┐
│  ✍️ Handwriting Style                        │
│                                             │
│  ┌─────────────────────────────────────────┐│
│  │ ┌───────────┐ ┌───────────┐            ││
│  │ │ Clean     │ │ Casual    │            ││
│  │ │ Print     │ │ Script    │            ││
│  │ │           │ │           │            ││
│  │ │ Hello Wor │ │ Hello Wor │            ││
│  │ │ [✓ Active]│ │ [Select]  │            ││
│  │ └───────────┘ └───────────┘            ││
│  │ ┌───────────┐ ┌───────────┐            ││
│  │ │ Student   │ │ Elegant   │            ││
│  │ │ Messy     │ │ Cursive   │            ││
│  │ │           │ │           │            ││
│  │ │ Hello Wor │ │ Hello Wor │            ││
│  │ │ [Select]  │ │ [🔒 Pro]  │            ││
│  │ └───────────┘ └───────────┘            ││
│  │ ┌───────────┐ ┌───────────┐            ││
│  │ │ Bold      │ │ Tiny      │            ││
│  │ │ Notes     │ │ Neat      │            ││
│  │ │           │ │           │            ││
│  │ │ Hello Wor │ │ Hello Wor │            ││
│  │ │ [🔒 Pro]  │ │ [Select]  │            ││
│  │ └───────────┘ └───────────┘            ││
│  └─────────────────────────────────────────┘│
│                                             │
│  Each card shows:                           │
│  • Style name                               │
│  • Mini preview of "Hello World" rendered   │
│  • Select button (or lock icon for premium) │
│  • Active state highlight (blue border)     │
│                                             │
│  Card styling:                              │
│  {                                          │
│    border-radius: 10px;                     │
│    padding: 12px;                           │
│    cursor: pointer;                         │
│    transition: all 0.2s ease;               │
│    border: 2px solid transparent;           │
│  }                                          │
│  :hover { border-color: var(--accent-50); } │
│  .active { border-color: var(--accent);     │
│            background: var(--accent-bg); }  │
│                                             │
└─────────────────────────────────────────────┘
```

---

### Tab 2: Paper Type

```
┌─────────────────────────────────────────────┐
│  📄 Paper Type                               │
│                                             │
│  ┌─────────────────────────────────────────┐│
│  │ Visual grid of paper types:             ││
│  │                                         ││
│  │ ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐       ││
│  │ │     │ │─────│ │─────│ │ · · │       ││
│  │ │     │ │─────│ │─────│ │ · · │       ││
│  │ │Blank│ │Wide │ │Nar. │ │Dot  │       ││
│  │ └──✓──┘ └─────┘ └─────┘ └─────┘       ││
│  │                                         ││
│  │ ┌─────┐ ┌─────┐ ┌─────┐               ││
│  │ │┼┼┼┼┼│ │~~~~~│ │─|───│               ││
│  │ │┼┼┼┼┼│ │~~~~~│ │─|───│               ││
│  │ │Grid │ │Aged │ │Exam │               ││
│  │ └─────┘ └─────┘ └──🔒─┘               ││
│  └─────────────────────────────────────────┘│
│                                             │
│  Page Size:                                 │
│  ┌─────────────────────────────────────────┐│
│  │ [A4 ▼]                                  ││
│  │ Options: A4, Letter, Legal, A5, Custom  ││
│  └─────────────────────────────────────────┘│
│                                             │
│  Orientation:                               │
│  ┌─────────────────────────────────────────┐│
│  │ [📃 Portrait] [📄 Landscape]            ││
│  └─────────────────────────────────────────┘│
│                                             │
└─────────────────────────────────────────────┘
```

---

### Tab 3: Ink Color

```
┌─────────────────────────────────────────────┐
│  🖊️ Ink Settings                             │
│                                             │
│  Color Presets:                              │
│  ┌─────────────────────────────────────────┐│
│  │ ● Blue    ● Black   ● Blue-Black       ││
│  │ ● Red     ● Green   ● Pencil Grey      ││
│  │                                         ││
│  │ Each preset is a circular swatch:       ││
│  │ 24px × 24px, border: 2px white,        ││
│  │ box-shadow for depth                    ││
│  │ Active: ring highlight                  ││
│  └─────────────────────────────────────────┘│
│                                             │
│  Custom Color:                              │
│  ┌─────────────────────────────────────────┐│
│  │ ┌───────────────────────────────┐       ││
│  │ │    Color Picker (Hue + Sat)   │       ││
│  │ │    240° × 200px               │       ││
│  │ │    react-colorful component   │       ││
│  │ └───────────────────────────────┘       ││
│  │                                         ││
│  │ Hex: [#1A47A3    ] HSL: 220, 85%, 35%  ││
│  └─────────────────────────────────────────┘│
│                                             │
│  Opacity:                                   │
│  ┌─────────────────────────────────────────┐│
│  │ 100% ├████████████████████░░░│ 0%       ││
│  │      Current: 95%                       ││
│  └─────────────────────────────────────────┘│
│                                             │
│  Stroke Width:                              │
│  ┌─────────────────────────────────────────┐│
│  │ Thin ├████████░░░░░░░░░░░░│ Thick      ││
│  │      Current: 1.2px                     ││
│  └─────────────────────────────────────────┘│
│                                             │
└─────────────────────────────────────────────┘
```

---

### Tab 4: Spacing Controls

```
┌─────────────────────────────────────────────┐
│  📐 Spacing & Size                           │
│                                             │
│  Font Size:                                 │
│  ┌─────────────────────────────────────────┐│
│  │ 12px ├████████████░░░░░░░│ 36px         ││
│  │      Current: 18px                      ││
│  └─────────────────────────────────────────┘│
│                                             │
│  Letter Spacing:                            │
│  ┌─────────────────────────────────────────┐│
│  │ -2 ├████████████████░░░░│ +5            ││
│  │    Current: 0.5px                       ││
│  └─────────────────────────────────────────┘│
│                                             │
│  Word Spacing:                              │
│  ┌─────────────────────────────────────────┐│
│  │ 4px ├█████████████░░░░░│ 20px           ││
│  │     Current: 8px                        ││
│  └─────────────────────────────────────────┘│
│                                             │
│  Line Height:                               │
│  ┌─────────────────────────────────────────┐│
│  │ 1.2× ├████████████░░░░░│ 3.0×          ││
│  │      Current: 1.8×                      ││
│  └─────────────────────────────────────────┘│
│                                             │
│  Margins:                                   │
│  ┌─────────────────────────────────────────┐│
│  │           Top: [25px]                   ││
│  │   Left:        Right:                   ││
│  │   [30px]       [15px]                   ││
│  │          Bottom: [20px]                 ││
│  │                                         ││
│  │  ┌─────────────────────┐               ││
│  │  │  ┌───────────────┐  │  Visual       ││
│  │  │  │               │  │  margin       ││
│  │  │  │  Content area │  │  preview      ││
│  │  │  │               │  │               ││
│  │  │  └───────────────┘  │               ││
│  │  └─────────────────────┘               ││
│  └─────────────────────────────────────────┘│
│                                             │
│  Alignment:                                 │
│  ┌─────────────────────────────────────────┐│
│  │ [≡ Left] [≡ Center] [≡ Right]          ││
│  │                      [≡ Justified]      ││
│  └─────────────────────────────────────────┘│
│                                             │
└─────────────────────────────────────────────┘
```

---

### Tab 5: Variation Controls

```
┌─────────────────────────────────────────────┐
│  🎲 Variation (Realism)                      │
│                                             │
│  Master Intensity:                          │
│  ┌─────────────────────────────────────────┐│
│  │ Neat ├███████████████░░░░│ Messy        ││
│  │      Current: 65%                       ││
│  │                                         ││
│  │  0%  = Perfectly mechanical (font-like) ││
│  │  50% = Natural, neat handwriting        ││
│  │  100%= Very human, slightly messy       ││
│  └─────────────────────────────────────────┘│
│                                             │
│  ┌─────────────────────────────────────────┐│
│  │ ▸ Advanced Controls                     ││
│  │   (Click to expand)                     ││
│  │                                         ││
│  │ Position Jitter:                        ││
│  │ 0 ├████████░░░░░░░░│ 3px               ││
│  │   Current: 0.8px                        ││
│  │                                         ││
│  │ Rotation:                               ││
│  │ 0° ├██████░░░░░░░░░│ 4°                ││
│  │    Current: 1.2°                        ││
│  │                                         ││
│  │ Stroke Width Variation:                 ││
│  │ 0% ├████████░░░░░░░│ 30%               ││
│  │    Current: 10%                         ││
│  │                                         ││
│  │ Spacing Inconsistency:                  ││
│  │ 0% ├██████████░░░░░│ 40%               ││
│  │    Current: 15%                         ││
│  │                                         ││
│  │ Baseline Drift:                         ││
│  │ 0px ├████████░░░░░░│ 5px               ││
│  │     Current: 1.5px                      ││
│  └─────────────────────────────────────────┘│
│                                             │
│  Pressure Profile: [🔒 Phase 2]            │
│  ┌─────────────────────────────────────────┐│
│  │ [Ballpoint] [Fountain] [Felt] [Pencil]  ││
│  └─────────────────────────────────────────┘│
│                                             │
│  Ink Bleed: [🔒 Pro]                        │
│  ┌─────────────────────────────────────────┐│
│  │ Off ├░░░░░░░░░░░░░░░│ Heavy            ││
│  └─────────────────────────────────────────┘│
│                                             │
│  Seed: [Random 🎲]                          │
│  ┌─────────────────────────────────────────┐│
│  │ Current seed: 4829371                   ││
│  │ [🔒 Lock seed] [🎲 New seed]            ││
│  │                                         ││
│  │ Locking the seed means "Regenerate"     ││
│  │ produces the same output every time.    ││
│  └─────────────────────────────────────────┘│
│                                             │
└─────────────────────────────────────────────┘
```

---

## 5.3 Design Style

### Design Philosophy

```
TARGET AESTHETIC: Modern, Minimal, Student-Focused

Key principles:
1. CLEAN & UNCLUTTERED — The handwriting output is the hero.
   Everything else is secondary.
2. DARK MODE FIRST — Students study at night. Dark mode is default.
   Light mode available.
3. PERFORMANCE > ANIMATION — Smooth operation is more important
   than flashy animations. Animations exist only where they
   reduce perceived latency.
4. ACCESSIBLE — WCAG 2.1 AA compliant. All controls keyboard-
   navigable. Color-blind friendly palette.
5. DELIGHTFUL DETAILS — Subtle hover effects, smooth transitions,
   and micro-interactions that make the tool feel premium without
   being distracting.
```

---

### Color System

```css
/* ═══════════════════════════════════ */
/*  DESIGN TOKENS — Dark Mode (Default)  */
/* ═══════════════════════════════════ */

:root {
  /* Background layers (darkest to lightest) */
  --bg-base:       hsl(230, 20%, 8%);      /* App background */
  --bg-surface:    hsl(230, 18%, 12%);     /* Cards, panels */
  --bg-elevated:   hsl(230, 16%, 16%);     /* Overlays, modals */
  --bg-hover:      hsl(230, 14%, 20%);     /* Hover states */
  
  /* Text hierarchy */
  --text-primary:  hsl(230, 10%, 92%);     /* Main text */
  --text-secondary: hsl(230, 10%, 65%);    /* Secondary text */
  --text-tertiary: hsl(230, 10%, 45%);     /* Placeholders, hints */
  --text-disabled: hsl(230, 10%, 30%);     /* Disabled text */
  
  /* Accent colors */
  --accent:        hsl(220, 90%, 56%);     /* Primary blue */
  --accent-hover:  hsl(220, 90%, 62%);     /* Blue hover */
  --accent-active: hsl(220, 90%, 48%);     /* Blue pressed */
  --accent-bg:     hsl(220, 90%, 56%, 0.1); /* Blue background tint */
  --accent-50:     hsl(220, 90%, 56%, 0.5); /* 50% opacity blue */
  
  /* Status colors */
  --success:       hsl(145, 65%, 42%);     /* Green */
  --warning:       hsl(38, 92%, 50%);      /* Orange */
  --error:         hsl(0, 72%, 51%);       /* Red */
  --info:          hsl(200, 80%, 50%);     /* Cyan */
  
  /* Borders & dividers */
  --border:        hsl(230, 15%, 20%);     /* Default border */
  --border-hover:  hsl(230, 15%, 30%);     /* Border hover */
  --divider:       hsl(230, 10%, 15%);     /* Divider lines */
  
  /* Shadows */
  --shadow-sm:  0 1px 2px hsl(0, 0%, 0%, 0.3);
  --shadow-md:  0 4px 12px hsl(0, 0%, 0%, 0.4);
  --shadow-lg:  0 8px 24px hsl(0, 0%, 0%, 0.5);
  --shadow-xl:  0 16px 48px hsl(0, 0%, 0%, 0.6);
  
  /* Border radius scale */
  --radius-sm:  6px;
  --radius-md:  10px;
  --radius-lg:  14px;
  --radius-xl:  20px;
  --radius-full: 9999px;
  
  /* Spacing scale (4px base) */
  --space-1:  4px;
  --space-2:  8px;
  --space-3:  12px;
  --space-4:  16px;
  --space-5:  20px;
  --space-6:  24px;
  --space-8:  32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
  
  /* Typography */
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: 'JetBrains Mono', 'Fira Code', monospace;
  
  --text-xs:  0.75rem;   /* 12px */
  --text-sm:  0.875rem;  /* 14px */
  --text-base: 1rem;     /* 16px */
  --text-lg:  1.125rem;  /* 18px */
  --text-xl:  1.25rem;   /* 20px */
  --text-2xl: 1.5rem;    /* 24px */
  --text-3xl: 1.875rem;  /* 30px */
  
  /* Transitions */
  --transition-fast:   120ms ease;
  --transition-normal: 200ms ease;
  --transition-slow:   300ms ease-out;
}

/* ═══════════════════════════════════ */
/*  DESIGN TOKENS — Light Mode         */
/* ═══════════════════════════════════ */

[data-theme="light"] {
  --bg-base:       hsl(220, 20%, 96%);
  --bg-surface:    hsl(0, 0%, 100%);
  --bg-elevated:   hsl(0, 0%, 100%);
  --bg-hover:      hsl(220, 15%, 93%);
  
  --text-primary:  hsl(230, 20%, 15%);
  --text-secondary: hsl(230, 10%, 40%);
  --text-tertiary: hsl(230, 10%, 60%);
  
  --border:        hsl(220, 15%, 85%);
  --border-hover:  hsl(220, 15%, 75%);
  --divider:       hsl(220, 10%, 90%);
  
  --shadow-sm:  0 1px 2px hsl(0, 0%, 0%, 0.06);
  --shadow-md:  0 4px 12px hsl(0, 0%, 0%, 0.08);
  --shadow-lg:  0 8px 24px hsl(0, 0%, 0%, 0.12);
}
```

---

### Typography System

```css
/* Imported via Google Fonts */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

/* Heading styles */
h1 { font-size: var(--text-3xl); font-weight: 700; letter-spacing: -0.02em; }
h2 { font-size: var(--text-2xl); font-weight: 600; letter-spacing: -0.01em; }
h3 { font-size: var(--text-xl); font-weight: 600; }
h4 { font-size: var(--text-lg); font-weight: 500; }

/* Body text */
body { font-size: var(--text-sm); line-height: 1.6; }
.label { font-size: var(--text-xs); font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-secondary); }
```

---

### Component Design Patterns

```css
/* ═══════════════════════════════════ */
/*  SLIDER COMPONENT                   */
/* ═══════════════════════════════════ */
.slider-container {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.slider-track {
  height: 4px;
  border-radius: var(--radius-full);
  background: var(--border);
  position: relative;
}

.slider-fill {
  height: 100%;
  border-radius: var(--radius-full);
  background: var(--accent);
  transition: width var(--transition-fast);
}

.slider-thumb {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--accent);
  border: 2px solid var(--bg-surface);
  box-shadow: var(--shadow-sm);
  cursor: grab;
  transition: transform var(--transition-fast);
}

.slider-thumb:hover {
  transform: scale(1.2);
}

.slider-thumb:active {
  cursor: grabbing;
  transform: scale(1.1);
}

/* ═══════════════════════════════════ */
/*  BUTTON COMPONENT                   */
/* ═══════════════════════════════════ */
.btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition-normal);
  border: 1px solid transparent;
}

.btn-primary {
  background: var(--accent);
  color: white;
  border-color: var(--accent);
}

.btn-primary:hover {
  background: var(--accent-hover);
  box-shadow: 0 0 0 3px var(--accent-bg);
}

.btn-secondary {
  background: transparent;
  color: var(--text-primary);
  border-color: var(--border);
}

.btn-secondary:hover {
  background: var(--bg-hover);
  border-color: var(--border-hover);
}

/* Download button — prominent */
.btn-download {
  background: linear-gradient(135deg, hsl(220, 90%, 50%), hsl(260, 80%, 55%));
  color: white;
  padding: var(--space-3) var(--space-6);
  font-size: var(--text-base);
  font-weight: 600;
  border-radius: var(--radius-lg);
  box-shadow: 0 4px 15px hsl(220, 90%, 50%, 0.3);
}

.btn-download:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 20px hsl(220, 90%, 50%, 0.4);
}
```

---

### Micro-Animations

```css
/* Page paper shadow / lift on preview */
.preview-paper {
  transition: box-shadow var(--transition-slow);
  box-shadow: var(--shadow-md);
}

.preview-paper:hover {
  box-shadow: var(--shadow-lg);
}

/* Control tab switch */
.tab-content-enter {
  opacity: 0;
  transform: translateY(8px);
}
.tab-content-enter-active {
  opacity: 1;
  transform: translateY(0);
  transition: all var(--transition-normal);
}

/* Export button pulse (when ready to download) */
@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 0 0 hsl(220, 90%, 50%, 0.4); }
  50% { box-shadow: 0 0 0 8px hsl(220, 90%, 50%, 0); }
}

.btn-download.ready {
  animation: pulse-glow 2s ease-in-out infinite;
}

/* Loading skeleton for preview */
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

.skeleton {
  background: linear-gradient(90deg, var(--bg-surface) 25%, var(--bg-hover) 50%, var(--bg-surface) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: var(--radius-sm);
}

/* Slider value change */
.slider-value {
  transition: color var(--transition-fast);
}
.slider-value.changed {
  color: var(--accent);
}

/* Style card selection */
.style-card {
  transition: all var(--transition-normal);
  transform: scale(1);
}
.style-card:hover {
  transform: scale(1.02);
}
.style-card.active {
  transform: scale(1);
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-bg);
}
```

---

### Accessibility Checklist

```
✅ All interactive elements have focus-visible outlines
✅ Color contrast ratio ≥ 4.5:1 for text
✅ All buttons have aria-labels
✅ Sliders are keyboard navigable (arrow keys)
✅ Tab order follows visual order
✅ Screen reader announcements for state changes
✅ Reduced motion preference respected:
   @media (prefers-reduced-motion: reduce) {
     *, *::before, *::after {
       animation-duration: 0.01ms !important;
       transition-duration: 0.01ms !important;
     }
   }
✅ High contrast mode support
✅ Font size respects user preferences (rem units)
✅ Touch targets ≥ 44×44px on mobile
```

---

*Previous: [System Design ←](./04-SYSTEM-DESIGN.md) | Next: [Development Phases →](./06-DEVELOPMENT-PHASES.md)*
