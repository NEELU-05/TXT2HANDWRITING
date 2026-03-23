# 4. SYSTEM DESIGN (DETAILED)

> **Product:** AI Text to Handwriting Generator  
> **Version:** 1.0.0  
> **Date:** March 23, 2026  

---

## 4.1 Text → Handwriting Pipeline (Deep Dive)

### Stage 1: Text Parsing

The parser converts raw input text into a structured, normalized format that the layout engine can process.

**Parsing Steps:**

```
Raw Input String
       │
       ▼
┌──────────────────────────────────────────────┐
│ Step 1: NORMALIZATION                         │
│                                              │
│ • Normalize line endings: \r\n → \n          │
│ • Collapse multiple spaces to single space   │
│ • Trim leading/trailing whitespace per line   │
│ • Replace tabs with 4 spaces                 │
│ • Remove zero-width characters               │
│ • Normalize Unicode (NFC form)               │
└──────────────────┬───────────────────────────┘
                   │
                   ▼
┌──────────────────────────────────────────────┐
│ Step 2: LINE SPLITTING                        │
│                                              │
│ • Split on \n to get logical lines           │
│ • Preserve empty lines as "blank" markers    │
│ • Tag each line with index and raw content   │
└──────────────────┬───────────────────────────┘
                   │
                   ▼
┌──────────────────────────────────────────────┐
│ Step 3: WORD TOKENIZATION                     │
│                                              │
│ • Split each line on spaces to get words     │
│ • Preserve punctuation attached to words     │
│   e.g., "hello," → word "hello" + punct ","  │
│   But kept together for layout purposes      │
└──────────────────┬───────────────────────────┘
                   │
                   ▼
┌──────────────────────────────────────────────┐
│ Step 4: CHARACTER DECOMPOSITION               │
│                                              │
│ • Split each word into individual characters │
│ • Classify each character:                   │
│   - letter (uppercase/lowercase)             │
│   - digit (0-9)                              │
│   - punctuation (.,;:!?'"-()[]{}/)           │
│   - space                                    │
│   - special (@#$%^&*+=<>~`|\_)               │
│ • Check character against supported set      │
│ • Flag unsupported characters for fallback   │
└──────────────────┬───────────────────────────┘
                   │
                   ▼
┌──────────────────────────────────────────────┐
│ Step 5: METADATA GENERATION                   │
│                                              │
│ • Count: total characters, words, lines      │
│ • Estimate page count based on font metrics  │
│ • Identify character frequency distribution  │
│ • Flag potential issues (very long words,    │
│   excessive blank lines, etc.)               │
└──────────────────────────────────────────────┘
```

**Example:**

```
Input:  "Hello World!\nThis is a test."

Output:
{
  lines: [
    {
      index: 0,
      words: [
        {
          chars: [
            { char: 'H', category: 'letter', isUpperCase: true },
            { char: 'e', category: 'letter', isUpperCase: false },
            { char: 'l', category: 'letter', isUpperCase: false },
            { char: 'l', category: 'letter', isUpperCase: false },
            { char: 'o', category: 'letter', isUpperCase: false }
          ],
          raw: 'Hello'
        },
        {
          chars: [
            { char: 'W', category: 'letter', isUpperCase: true },
            { char: 'o', category: 'letter', isUpperCase: false },
            { char: 'r', category: 'letter', isUpperCase: false },
            { char: 'l', category: 'letter', isUpperCase: false },
            { char: 'd', category: 'letter', isUpperCase: false },
            { char: '!', category: 'punctuation', isUpperCase: false }
          ],
          raw: 'World!'
        }
      ],
      raw: 'Hello World!'
    },
    {
      index: 1,
      words: [
        { chars: [...], raw: 'This' },
        { chars: [...], raw: 'is' },
        { chars: [...], raw: 'a' },
        { chars: [...], raw: 'test.' }
      ],
      raw: 'This is a test.'
    }
  ],
  metadata: {
    totalChars: 28,
    totalWords: 6,
    totalLines: 2,
    hasSpecialChars: false,
    unsupportedChars: []
  }
}
```

---

### Stage 2: Layout Calculation

The layout engine positions every character on the page using font metrics and user-configured spacing.

**Layout Algorithm:**

```
┌─────────────────────────────────────────────────────────┐
│ LAYOUT ALGORITHM                                         │
│                                                         │
│ Initialize:                                             │
│   cursorX = leftMargin                                  │
│   cursorY = topMargin + lineHeight                      │
│   currentPage = 0                                       │
│                                                         │
│ For each LINE in parsedText:                            │
│   │                                                     │
│   ├─ If line is empty → cursorY += lineHeight          │
│   │                                                     │
│   ├─ WORD WRAP CHECK:                                  │
│   │  For each WORD in line:                            │
│   │    │                                               │
│   │    ├─ Calculate word width:                        │
│   │    │  wordWidth = Σ(charWidth[i] + letterSpacing)  │
│   │    │                                               │
│   │    ├─ If (cursorX + wordWidth) > (pageWidth - rightMargin):  │
│   │    │    cursorX = leftMargin                       │
│   │    │    cursorY += lineHeight                      │
│   │    │                                               │
│   │    ├─ PAGE BREAK CHECK:                            │
│   │    │  If cursorY > (pageHeight - bottomMargin):    │
│   │    │    currentPage++                              │
│   │    │    cursorX = leftMargin                       │
│   │    │    cursorY = topMargin + lineHeight            │
│   │    │                                               │
│   │    ├─ PLACE CHARACTERS:                            │
│   │    │  For each CHAR in word:                       │
│   │    │    position = { x: cursorX, y: cursorY }      │
│   │    │    cursorX += charWidth + letterSpacing        │
│   │    │                                               │
│   │    └─ After word: cursorX += wordSpacing           │
│   │                                                     │
│   └─ After line: cursorX = leftMargin                  │
│                   cursorY += lineHeight                  │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

**Advanced Layout Features:**

```
1. KERNING
   ┌─────────────────────────────────────────────┐
   │ Without kerning:   T  o  p                   │
   │ With kerning:      To p                      │
   │                                              │
   │ Kerning pairs are defined per font:          │
   │   "To" → -30 units (pull 'o' closer to 'T') │
   │   "AV" → -40 units                          │
   │   "Wa" → -20 units                          │
   │                                              │
   │ Applied during character positioning:         │
   │   if (currentChar + nextChar) in kerningPairs:│
   │     adjustment = kerningPairs[pair]           │
   │     cursorX += adjustment * (fontSize / uPE)  │
   └─────────────────────────────────────────────┘

2. JUSTIFIED ALIGNMENT
   ┌─────────────────────────────────────────────┐
   │ For justified text:                          │
   │                                              │
   │ 1. Calculate total word width on line        │
   │ 2. Calculate remaining space:                │
   │    remaining = lineWidth - totalWordWidth     │
   │ 3. Distribute remaining across word gaps:     │
   │    extraGap = remaining / (wordCount - 1)     │
   │ 4. Add extraGap to each wordSpacing          │
   │                                              │
   │ Last line of paragraph: left-aligned          │
   └─────────────────────────────────────────────┘

3. INDENTATION
   ┌─────────────────────────────────────────────┐
   │ First line of each paragraph:                │
   │   cursorX = leftMargin + indentSize          │
   │                                              │
   │ Paragraph detection:                         │
   │   A line following an empty line is a new    │
   │   paragraph start.                           │
   └─────────────────────────────────────────────┘
```

---

### Stage 3: Stroke Generation (How Text Becomes Vector Strokes)

This is the core transformation: converting positioned characters into SVG path data.

**The Process:**

```
For each PositionedChar in LayoutResult:
       │
       ▼
┌──────────────────────────────────────────────────┐
│ Step 1: FONT DATA LOOKUP                          │
│                                                  │
│ Given: char = 'a', style = 'casual-script'       │
│                                                  │
│ fontData['casual-script'].characters['a']         │
│ → Returns CharacterStrokes with N variants       │
│                                                  │
│ If character not found:                           │
│   1. Try case-insensitive match                  │
│   2. Try fallback character '?'                  │
│   3. If still not found, render empty space      │
└──────────────────────┬───────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────┐
│ Step 2: VARIANT SELECTION                         │
│                                                  │
│ Each character has 3-5 variants to avoid          │
│ repetitive appearance.                           │
│                                                  │
│ Selection strategy:                              │
│   1. Weighted random: each variant has a          │
│      probability weight                          │
│   2. Context-aware: avoid repeating the same      │
│      variant consecutively                       │
│   3. Deterministic: seeded RNG ensures            │
│      reproducibility                             │
│                                                  │
│ Algorithm:                                       │
│   lastVariant = previousChar.variantId            │
│   candidates = variants.filter(v =>               │
│     v.id !== lastVariant)                         │
│   selected = weightedRandom(candidates, rng)      │
│                                                  │
│ Example for 'a':                                 │
│   Variant 0 (weight 1.0): standard 'a'           │
│   Variant 1 (weight 0.8): slightly open 'a'      │
│   Variant 2 (weight 0.6): narrow 'a'             │
│   Variant 3 (weight 0.4): wide 'a'               │
└──────────────────────┬───────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────┐
│ Step 3: PATH SCALING                              │
│                                                  │
│ Font data is stored in a 1000-unit design space   │
│ (unitsPerEm = 1000). It must be scaled to the    │
│ target font size.                                │
│                                                  │
│ Scale factor = targetFontSize / unitsPerEm        │
│ e.g., 18px font → scale = 18 / 1000 = 0.018      │
│                                                  │
│ All path coordinates are multiplied by scale:     │
│   Original: M 50 500 C 50 300 200 250 300 250     │
│   Scaled:   M 0.9 9 C 0.9 5.4 3.6 4.5 5.4 4.5   │
│                                                  │
│ This happens via SVG transform, not path editing: │
│   transform="scale(0.018)"                        │
└──────────────────────┬───────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────┐
│ Step 4: POSITIONING                               │
│                                                  │
│ Each scaled path is positioned at its calculated  │
│ x,y from the layout engine:                      │
│                                                  │
│   transform="translate(30, 40) scale(0.018)"      │
│                                                  │
│ The y-coordinate is adjusted for the baseline:    │
│   adjustedY = y - (ascender * scale)              │
│                                                  │
│ Kerning adjustments are applied:                  │
│   if kerning: x += kerningAdjustment * scale      │
└──────────────────────┬───────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────┐
│ Step 5: STROKE ASSEMBLY                           │
│                                                  │
│ Output per character:                            │
│ {                                                │
│   char: 'a',                                     │
│   paths: ['M 50 500 C 50 300 200 250...'],       │
│   x: 30,                                        │
│   y: 40,                                        │
│   width: 9,                                     │
│   height: 12.6,                                  │
│   variantId: 2,                                  │
│   transform: 'translate(30, 40) scale(0.018)'    │
│ }                                                │
└──────────────────────────────────────────────────┘
```

**SVG Path Anatomy (What "strokes" actually are):**

```
SVG Path Commands Used:

M x y          → Move to point (pen up, move)
L x y          → Line to point (straight stroke)
C x1 y1 x2 y2 x y → Cubic Bézier curve (smooth curve)
Q x1 y1 x y   → Quadratic Bézier curve (simpler curve)
Z              → Close path (connect to start)

Example: Letter 'h' in a casual style

Path: "M 100 700  ← Start at bottom-left of stem
       L 100 100  ← Draw stem upward
       M 100 350  ← Move to mid-stem (pen up)
       C 100 250 200 200 300 200  ← Curve: hump start
       C 400 200 400 350 400 700" ← Curve: hump to baseline

Visual:
    ·─────·
    │      \
    │       │
    │       │
    │       │
    ─       ─

Each path is rendered as:
<path d="M 100 700 L 100 100 M 100 350 C 100 250 200 200 300 200 C 400 200 400 350 400 700"
      fill="none"
      stroke="hsl(220, 85%, 35%)"
      stroke-width="1.2"
      stroke-linecap="round"
      stroke-linejoin="round"
      transform="translate(48, 40) scale(0.018)" />
```

---

## 4.2 Variation Engine (Deep Dive)

The variation engine takes the mechanically-perfect stroke data and introduces human-like imperfections. This is the most critical module for realism.

### Variation 1: Position Randomness (Jitter)

```
PURPOSE: Real handwriting never places characters at mathematically
exact positions. Every character has slight positional variance.

ALGORITHM:
  For each character:
    dx = gaussianRandom(0, jitterAmount)  // mean=0, stddev=jitterAmount
    dy = gaussianRandom(0, jitterAmount * 0.6)  // Less vertical jitter
    
    // Apply to position
    newX = originalX + dx
    newY = originalY + dy

WHY GAUSSIAN (not uniform)?
  Uniform noise: equal chance of any offset → looks mechanical
  Gaussian noise: most offsets are small, few are large → looks natural

  Uniform:  ├──────────────────┤  (flat distribution)
  Gaussian: ├┐    ┌─────┐    ┌┤  (bell curve — most near center)

PARAMETERS:
  jitterAmount: float (0 to 3 pixels)
  0.0 = No jitter (mechanical)
  0.5 = Subtle (neat handwriting)
  1.0 = Moderate (casual handwriting)
  2.0 = Heavy (messy handwriting)
  3.0 = Extreme (very sloppy)

VISUAL EXAMPLE:
  Without jitter:  H e l l o     ← Perfectly aligned
  With jitter:     H e l l o     ← Each char slightly shifted
                   (shifts are sub-pixel, visible at zoom)
```

---

### Variation 2: Rotation

```
PURPOSE: When writing, each character is slightly rotated due to
wrist angle, speed, and natural hand movement.

ALGORITHM:
  For each character:
    angle = gaussianRandom(0, rotationVariance)
    
    // Clamp to prevent extreme rotation
    angle = clamp(angle, -maxRotation, maxRotation)
    
    // Rotate around character center (not origin)
    centerX = x + width / 2
    centerY = y + height / 2
    transform += ` rotate(${angle}, ${centerX}, ${centerY})`

SMOOTH TRANSITIONS:
  To prevent each character from being independently rotated
  (which looks unnatural), we use a low-pass filter:
  
  smoothedAngle = prevAngle * 0.3 + newAngle * 0.7
  
  This creates a gradual rotation flow across words.

PARAMETERS:
  rotationVariance: float (0 to 4 degrees)
  0.0° = No rotation
  0.5° = Very subtle tilt
  1.2° = Natural variation
  2.5° = Sloppy writing
  4.0° = Very messy

VISUAL:
  Without rotation: a b c d e f     ← All perfectly upright
  With rotation:    a b c d e f     ← Each slightly tilted
                    (tilts are 1-2°, barely noticeable individually
                     but collectively create a "handwritten" feel)
```

---

### Variation 3: Stroke Width Variation

```
PURPOSE: Pen pressure varies naturally while writing, causing 
stroke width to fluctuate.

ALGORITHM:
  For each character:
    // Per-character width variation (overall thicker/thinner)
    charWidthMultiplier = 1.0 + gaussianRandom(0, widthVariation)
    
    // Along-stroke width variation (using Perlin noise)
    // This is applied by modifying the stroke-width CSS along the path
    for each point on path:
      t = pointIndex / totalPoints  // 0 to 1 along the path
      noiseValue = perlin.noise(t * frequency + charSeed)
      localWidth = baseWidth * charWidthMultiplier * (1 + noiseValue * 0.2)

SVG IMPLEMENTATION:
  Since SVG <path> has uniform stroke-width, we simulate width
  variation by:
  
  Option A: Convert path to outlined shape (fill instead of stroke)
    Original: <path stroke-width="1.2" ... />
    Outlined: <path fill="blue" d="[expanded outline path]" />
    The outline path has varying width baked in.
  
  Option B: Segment the path and apply different stroke-widths
    <path d="[segment 1]" stroke-width="1.1" />
    <path d="[segment 2]" stroke-width="1.3" />
    <path d="[segment 3]" stroke-width="1.0" />
  
  Option C (Phase 1 — simpler): Per-character width variation only
    <path stroke-width="${baseWidth * charWidthMultiplier}" />

PARAMETERS:
  widthVariation: float (0 to 0.3 = 30%)
  0.00 = Uniform width
  0.05 = Subtle variation
  0.10 = Natural variation
  0.20 = Noticeable variation
  0.30 = Heavy variation
```

---

### Variation 4: Spacing Inconsistency

```
PURPOSE: Humans don't space characters or words with mechanical 
precision. The gaps between letters and words naturally fluctuate.

ALGORITHM:
  For each character gap:
    letterGap = baseLetterSpacing * (1 + gaussianRandom(0, spacingVariation))
    
  For each word gap:
    wordGap = baseWordSpacing * (1 + gaussianRandom(0, spacingVariation * 1.5))
    // Word gaps vary more than letter gaps

CONTEXT-AWARE SPACING:
  Spacing varies not just randomly, but also based on context:
  
  1. Speed simulation: Spacing tends to decrease over a line
     (writing gets faster and more compressed toward line end)
     
     speedFactor = 1.0 - (charPositionInLine / lineLength) * 0.1
     adjustedGap = gap * speedFactor
  
  2. Word-start vs word-middle: First letter of word gets more
     spacing (pen was lifted)
     
     if (isFirstCharOfWord) gap *= 1.2

PARAMETERS:
  spacingVariation: float (0 to 0.4 = 40%)
  0.00 = Mechanical spacing
  0.10 = Neat handwriting
  0.15 = Natural variation
  0.25 = Casual writing
  0.40 = Messy writing
```

---

### Variation 5: Baseline Distortion

```
PURPOSE: The baseline (imaginary line characters sit on) in real
handwriting gradually drifts up and down. Writing doesn't stay 
perfectly on the ruled line.

ALGORITHM:
  Using Perlin noise for smooth, continuous distortion:
  
  For each character at position (index) on a line:
    t = index / charsPerLine  // 0 to 1 across the line
    drift = perlin.noise(t * frequency + lineSeed) * amplitude
    
    newY = originalY + drift

  Multiple noise octaves for more natural feel:
    drift = perlin.noise(t * 2) * amplitude * 0.6      // Low freq, big drift
          + perlin.noise(t * 5) * amplitude * 0.3      // Mid freq
          + perlin.noise(t * 12) * amplitude * 0.1     // High freq, small wobble

LINE-TO-LINE DRIFT:
  Each line can also drift slightly from the ruled line:
    lineOffset = perlin.noise(lineIndex * 0.3) * lineVariation
    
  This makes some lines slightly above and others slightly below
  the ruled line.

PARAMETERS:
  baselineDrift amplitude: float (0 to 5 pixels)
  0.0px = Perfectly straight
  0.5px = Very subtle wandering
  1.5px = Natural drift
  3.0px = Noticeable waviness
  5.0px = Very wavy (like writing on unlined paper)

VISUAL:
  Without drift:
  ─────────────────────────────────────── ruled line
  The quick brown fox jumps over the lazy dog
  ─────────────────────────────────────── 

  With drift (exaggerated for clarity):
  ─────────────────────────────────────── ruled line
  The qu ick    brown fox   jumps ov er
         drift up    drift down      drift up
  ───────────────────────────────────────
```

---

## 4.3 Realism Enhancements

### Enhancement 1: Ink Bleed Simulation

```
PURPOSE: When ink meets paper, it spreads slightly along paper 
fibers, creating soft, feathered edges instead of razor-sharp 
lines. This is especially noticeable with fountain pens and 
felt-tip markers.

SVG IMPLEMENTATION:
  Using SVG filters to simulate ink bleed:

  <defs>
    <filter id="inkBleed" x="-5%" y="-5%" width="110%" height="110%">
      <!-- Step 1: Slight Gaussian blur for ink spread -->
      <feGaussianBlur in="SourceGraphic" 
                       stdDeviation="0.3" 
                       result="blurred" />
      
      <!-- Step 2: Paper grain interaction -->
      <feTurbulence type="fractalNoise" 
                    baseFrequency="0.8" 
                    numOctaves="4" 
                    seed="42"
                    result="grain" />
      
      <!-- Step 3: Displace ink based on paper grain -->
      <feDisplacementMap in="blurred" 
                          in2="grain" 
                          scale="0.5" 
                          xChannelSelector="R" 
                          yChannelSelector="G"
                          result="displaced" />
      
      <!-- Step 4: Composite with original for sharpness -->
      <feComposite in="SourceGraphic" 
                    in2="displaced" 
                    operator="over" 
                    result="final" />
    </filter>
  </defs>

  Applied to text layer:
  <g filter="url(#inkBleed)">
    <!-- All character paths here -->
  </g>

INTENSITY LEVELS:
  Level 0 (Off):     stdDeviation=0, scale=0
  Level 1 (Ballpoint): stdDeviation=0.15, scale=0.2
  Level 2 (Gel Pen):   stdDeviation=0.3, scale=0.4
  Level 3 (Fountain):  stdDeviation=0.5, scale=0.7
  Level 4 (Felt Tip):  stdDeviation=0.8, scale=1.0
  Level 5 (Marker):    stdDeviation=1.2, scale=1.5

PERFORMANCE NOTE:
  SVG filters are GPU-accelerated in modern browsers.
  However, applying to thousands of individual elements is slow.
  Apply the filter to a GROUP element containing all characters,
  not to individual <path> elements.
```

---

### Enhancement 2: Pressure Sensitivity

```
PURPOSE: Real pens create strokes of varying width based on 
pressure. Downstrokes are typically thicker (more pressure), 
upstrokes are thinner (less pressure). This is the single most 
important factor in making handwriting look "alive."

PRESSURE PROFILES:

  BALLPOINT PEN:
  ┌─────────────────────────────────────────┐
  │ Pressure: Relatively consistent         │
  │ Start: Slight dot (pen placement)       │
  │ Middle: Uniform ~1.0x width             │
  │ End: Slight thinning                    │
  │                                         │
  │ Width curve:                            │
  │   ───────────────────────               │
  │   ^dot  uniform width    ^thin          │
  │                                         │
  │ Multiplier: 0.8 → 1.0 → 1.0 → 0.9     │
  └─────────────────────────────────────────┘

  FOUNTAIN PEN:
  ┌─────────────────────────────────────────┐
  │ Pressure: Highly variable               │
  │ Downstrokes: Thick (nib spreads)        │
  │ Upstrokes: Thin (nib closes)            │
  │                                         │
  │ Width depends on DIRECTION:             │
  │   Moving down (y increases): 1.5x       │
  │   Moving up (y decreases): 0.5x         │
  │   Moving horizontal: 1.0x              │
  │                                         │
  │ Implementation:                         │
  │   For each path segment:                │
  │     dy = currentY - previousY            │
  │     if (dy > 0) width *= 1.5  // down   │
  │     if (dy < 0) width *= 0.5  // up     │
  └─────────────────────────────────────────┘

  FELT TIP MARKER:
  ┌─────────────────────────────────────────┐
  │ Pressure: Consistent but with bleed      │
  │ Width: Uniform ~2.0x base               │
  │ Endpoints: Rounded with slight bleed     │
  │                                         │
  │ stroke-linecap: round                   │
  │ Blur filter on endpoints only            │
  └─────────────────────────────────────────┘

  PENCIL:
  ┌─────────────────────────────────────────┐
  │ Pressure: Light, variable               │
  │ Width: Thin, 0.7x base                 │
  │ Texture: Grainy (paper interaction)      │
  │ Opacity: Varies, 60-90%                 │
  │                                         │
  │ Implementation:                         │
  │   stroke-opacity: 0.7                   │
  │   + feTurbulence grain texture          │
  │   + lower stroke-width                  │
  └─────────────────────────────────────────┘

IMPLEMENTATION (Path Segmentation):

  To apply varying width along a path, we convert a single
  path into multiple overlapping path segments:

  Original path: M 0 0 C 20 -10 40 -10 60 0 C 80 10 100 40 100 60

  Split into N segments (N = 10 for smooth variation):
  
  Segment 0: M 0 0 C 2 -1 4 -1 6 0          width: 1.0
  Segment 1: M 6 0 C 8 1 10 2 12 3           width: 1.1
  Segment 2: M 12 3 C 14 4 16 6 18 8         width: 1.3
  ...
  Segment 9: M 90 50 C 95 55 100 58 100 60   width: 0.8

  Each segment gets progressively wider or thinner based on
  the pressure profile.
```

---

### Enhancement 3: Writing Speed Variation

```
PURPOSE: Writing speed affects multiple visual properties:
- Faster writing → more spacing compression, more slant,
  thinner strokes, less careful letter formation
- Slower writing → wider spacing, more upright, thicker
  strokes, neater letters

IMPLEMENTATION:

  Writing speed is simulated as a continuous variable that
  changes across the text, mimicking natural writing rhythm.

  Speed model (Perlin noise based):
    speedCurve(charIndex) = 
      0.6 + 0.4 * perlin.noise(charIndex * 0.02)
    
    // Returns values between 0.2 (very slow) and 1.0 (fast)

  How speed affects other parameters:

  ┌──────────────────────────────────────────────────┐
  │ Speed    │ Spacing  │ Slant  │ Width  │ Neatness │
  ├──────────┼──────────┼────────┼────────┼──────────┤
  │ 0.2 (slow)│ ×1.3   │ ×0.8  │ ×1.2  │ ×0.5 var │
  │ 0.5      │ ×1.1    │ ×0.9  │ ×1.1  │ ×0.7 var │
  │ 0.7      │ ×1.0    │ ×1.0  │ ×1.0  │ ×1.0 var │
  │ 0.9      │ ×0.85   │ ×1.1  │ ×0.9  │ ×1.3 var │
  │ 1.0 (fast)│ ×0.75  │ ×1.2  │ ×0.8  │ ×1.5 var │
  └──────────────────────────────────────────────────┘

  "Neatness" = inverse of variation amounts
  Higher speed → more jitter, rotation, spacing inconsistency

  Speed also introduces SLANT:
    When writing fast, characters lean to the right.
    slantAngle = baseSlant + speed * 3  // degrees
    Applied as skewX transform on each character.

NATURAL RHYTHM PATTERNS:
  Writing speed follows patterns:
  
  1. Start of sentence: Slower (placing pen carefully)
  2. Common words: Faster (muscle memory kicks in)
  3. End of line: Faster (rush to finish before margin)
  4. After comma: Brief slow-down
  5. Capital letters: Slightly slower
  6. Numbers: Slightly slower (more careful)
  
  These are encoded as contextual speed modifiers:
    if (isFirstCharOfSentence) speed *= 0.7
    if (isCommonWord) speed *= 1.1  // "the", "and", "is", etc.
    if (charPositionInLine > 0.8) speed *= 1.15
    if (afterComma && charPositionInWord < 2) speed *= 0.85
    if (isUpperCase) speed *= 0.9
    if (isDigit) speed *= 0.85
```

---

### Enhancement 4: Ligature & Connection Simulation

```
PURPOSE: In cursive and semi-cursive styles, letters connect to
each other via ligature strokes. These connections must look 
natural and vary slightly.

IMPLEMENTATION:

  For cursive/semi-cursive styles, each character has:
  - Entry point: where the connecting stroke arrives
  - Exit point: where the connecting stroke departs

  Connection algorithm:
  1. Get exit point of previous character
  2. Get entry point of current character
  3. Generate a connecting Bézier curve between them
  4. Apply variation to the connection

  Connection path:
    exitPoint = previousChar.exitPoint  // e.g., (charWidth, baseline+5)
    entryPoint = currentChar.entryPoint // e.g., (0, baseline+5)
    
    // Control points for natural curve
    cp1 = (exitPoint.x + gap * 0.3, exitPoint.y + random(-2, 2))
    cp2 = (entryPoint.x - gap * 0.3, entryPoint.y + random(-2, 2))
    
    connectionPath = `M ${exitX} ${exitY} C ${cp1x} ${cp1y} ${cp2x} ${cp2y} ${entryX} ${entryY}`

  Not all characters connect:
    - After: b, g, j, p, q, y, z → typically no connection
    - Spaces → never connect
    - Connection probability: 70-90% for cursive style
```

---

### Enhancement 5: Paper Interaction Effects

```
PURPOSE: Real handwriting interacts with the paper surface.
Ink looks different on different paper types.

EFFECTS:

  1. PAPER GRAIN TEXTURE
     Fine noise applied to the paper background:
     <filter id="paperGrain">
       <feTurbulence type="fractalNoise" 
                     baseFrequency="0.6" 
                     numOctaves="3" />
       <feColorMatrix type="saturate" values="0" />
       <feBlend in="SourceGraphic" mode="multiply" />
     </filter>

  2. INK-PAPER INTERACTION
     Where ink meets paper grain, the ink slightly follows
     the paper texture:
     - On rough paper: more irregular edges
     - On smooth paper: cleaner edges
     
     Implemented via feDisplacementMap with paper grain as
     the displacement source.

  3. AGED PAPER EFFECT
     - Base color: hsl(40, 30%, 88%) (warm, yellowish)
     - Vignette: darker corners using radial gradient
     - Stains: random semi-transparent spots
     - Fold marks: subtle lines using <line> elements

  4. MARGIN LINE INTERACTION
     On ruled paper, handwriting should occasionally touch
     or cross the ruled lines — it shouldn't look like text
     is floating above them:
     
     Baseline is set to align with ruled lines,
     but baseline drift occasionally causes characters to
     touch or slightly cross the ruled line.
```

---

## 4.4 Performance Optimization Strategy

```
┌──────────────────────────────────────────────────────────┐
│                PERFORMANCE TARGETS                        │
│                                                          │
│  • Preview render: < 200ms for 500 characters            │
│  • Preview render: < 1000ms for 5000 characters          │
│  • Export PNG:     < 3 seconds for full A4 page           │
│  • Export PDF:     < 5 seconds for 10-page document       │
│  • Input → preview: < 300ms debounced                    │
│  • Memory usage:   < 150MB for 10-page document          │
└──────────────────────────────────────────────────────────┘

OPTIMIZATION TECHNIQUES:

1. DEBOUNCED RENDERING
   Don't re-render on every keystroke.
   Wait 200ms after last change, then render.
   
2. INCREMENTAL RENDERING
   When text changes, only re-render affected lines.
   Previous lines that didn't change keep their SVG elements.
   
3. VIRTUALIZED PREVIEW
   For multi-page documents, only render the currently
   visible page. Other pages are rendered on demand.
   
4. WEB WORKERS
   Move heavy computation off the main thread:
   - Text parsing → Worker
   - Layout calculation → Worker
   - Variation application → Worker
   Main thread only handles: UI + SVG DOM updates
   
5. SVG OPTIMIZATION
   - Use <use> elements for repeated shapes (paper lines)
   - Group characters into <g> elements per line
   - Apply filters to groups, not individual elements
   - Use CSS transforms instead of SVG attributes where possible
   
6. FONT DATA LAZY LOADING
   Only load the selected font data file.
   Other fonts are loaded on demand when selected.
   
7. CANVAS POOLING (for export)
   Reuse canvas elements across exports instead of creating
   new ones. Pre-size canvas to common dimensions.
   
8. REQUESTANIMATIONFRAME
   Batch SVG DOM updates within rAF to prevent layout thrashing.
```

---

*Previous: [Tech Stack ←](./03-TECH-STACK.md) | Next: [UI/UX Design →](./05-UI-UX-DESIGN.md)*
