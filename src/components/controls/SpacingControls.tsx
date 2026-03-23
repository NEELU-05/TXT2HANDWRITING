
import { useStore } from '../../store';
import { Slider } from '../shared/Slider';
import styles from './SpacingControls.module.css';

export function SpacingControls() {
  const lineHeight = useStore((state) => state.lineHeight);
  const letterSpacing = useStore((state) => state.letterSpacing);
  const wordSpacing = useStore((state) => state.wordSpacing);
  const setLineHeight = useStore((state) => state.setLineHeight);
  const setLetterSpacing = useStore((state) => state.setLetterSpacing);
  const setWordSpacing = useStore((state) => state.setWordSpacing);

  return (
    <div className={styles.container}>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Vertical Spacing</h3>
        <Slider
          label="Line Height"
          value={lineHeight}
          min={24}
          max={48}
          step={1}
          unit="px"
          onChange={setLineHeight}
        />
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Horizontal Spacing</h3>
        <Slider
          label="Letter Spacing"
          value={letterSpacing}
          min={-1}
          max={3}
          step={0.1}
          unit=""
          onChange={setLetterSpacing}
        />
        <Slider
          label="Word Spacing"
          value={wordSpacing}
          min={4}
          max={16}
          step={1}
          unit="px"
          onChange={setWordSpacing}
        />
      </div>
    </div>
  );
}
