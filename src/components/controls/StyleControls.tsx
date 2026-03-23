
import { useStore } from '../../store';
import { Slider } from '../shared/Slider';
import styles from './StyleControls.module.css';

interface StyleOption {
  id: string;
  name: string;
  description: string;
}

const STYLE_OPTIONS: StyleOption[] = [
  {
    id: 'clean-print',
    name: 'Clean Print',
    description: 'Neat, consistent lettering with minimal variation. Perfect for formal documents.',
  },
  {
    id: 'casual-script',
    name: 'Casual Script',
    description: 'Relaxed, flowing handwriting with natural connections between letters.',
  },
  {
    id: 'student-messy',
    name: 'Student Messy',
    description: 'Quick, informal notes with high variation and character. Looks authentically handwritten.',
  },
  {
    id: 'elegant-cursive',
    name: 'Elegant Cursive',
    description: 'Flowing, connected cursive handwriting with elegant curves and slanted style.',
  },
  {
    id: 'bold-notes',
    name: 'Bold Notes',
    description: 'Bold, confident handwriting with heavier strokes. Great for emphasis and headers.',
  },
  {
    id: 'tiny-neat',
    name: 'Tiny Neat',
    description: 'Small, precise, neat handwriting. Perfect for detailed notes and annotations.',
  },
];

export function StyleControls() {
  const selectedStyle = useStore((state) => state.selectedStyle);
  const fontSize = useStore((state) => state.fontSize);
  const setSelectedStyle = useStore((state) => state.setSelectedStyle);
  const setFontSize = useStore((state) => state.setFontSize);

  return (
    <div className={styles.container}>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Handwriting Style</h3>
        <div className={styles.styleList}>
          {STYLE_OPTIONS.map((style) => (
            <label
              key={style.id}
              className={`${styles.styleCard} ${selectedStyle === style.id ? styles.styleCardActive : ''}`}
            >
              <input
                type="radio"
                name="handwriting-style"
                value={style.id}
                checked={selectedStyle === style.id}
                onChange={() => setSelectedStyle(style.id)}
                className={styles.radioInput}
              />
              <div className={styles.styleContent}>
                <span className={styles.styleName}>{style.name}</span>
                <span className={styles.styleDescription}>{style.description}</span>
              </div>
              <div className={styles.radioIndicator} />
            </label>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Size</h3>
        <Slider
          label="Font Size"
          value={fontSize}
          min={12}
          max={32}
          step={1}
          unit="px"
          onChange={setFontSize}
        />
      </div>
    </div>
  );
}
