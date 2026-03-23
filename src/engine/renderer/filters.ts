// SVG filter definitions for ink effects

// Basic ink bleed filter
export function createInkBleedFilter(_intensity: number = 0.3): string {
  return `
    <filter id="inkBleed" x="-5%" y="-5%" width="110%" height="110%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="${_intensity}" result="blurred"/>
      <feComposite in="SourceGraphic" in2="blurred" operator="over"/>
    </filter>
  `;
}

// Paper grain texture filter
export function createPaperGrainFilter(_intensity: number = 0.5): string {
  return `
    <filter id="paperGrain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" result="grain"/>
      <feColorMatrix type="saturate" values="0" in="grain" result="grayGrain"/>
      <feBlend in="SourceGraphic" in2="grayGrain" mode="multiply"/>
    </filter>
  `;
}

// Aged paper effect filter
export function createAgedPaperFilter(): string {
  return `
    <filter id="agedPaper" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" result="noise"/>
      <feColorMatrix type="matrix" in="noise" result="coloredNoise"
        values="0.3 0 0 0 0.15
                0.25 0 0 0 0.1
                0.1 0 0 0 0
                0 0 0 0.3 0"/>
      <feComposite in="SourceGraphic" in2="coloredNoise" operator="over"/>
    </filter>
  `;
}

// Pencil texture filter
export function createPencilFilter(): string {
  return `
    <filter id="pencilTexture" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="1.5" numOctaves="3" result="noise"/>
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="0.5" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  `;
}

// Combine all filters into defs
export function createFilterDefs(options: {
  inkBleed?: boolean;
  paperGrain?: boolean;
  agedPaper?: boolean;
  pencilTexture?: boolean;
  inkBleedIntensity?: number;
} = {}): string {
  const filters: string[] = [];

  if (options.inkBleed) {
    filters.push(createInkBleedFilter(options.inkBleedIntensity || 0.3));
  }

  if (options.paperGrain) {
    filters.push(createPaperGrainFilter());
  }

  if (options.agedPaper) {
    filters.push(createAgedPaperFilter());
  }

  if (options.pencilTexture) {
    filters.push(createPencilFilter());
  }

  return filters.length > 0 ? `<defs>${filters.join('\n')}</defs>` : '';
}
