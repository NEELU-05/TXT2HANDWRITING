import { useStore } from '../../store';
import { Slider } from '../shared/Slider';
import { ColorPicker } from '../shared/ColorPicker';
import styles from './InkControls.module.css';

const INK_COLOR_PRESETS = [
  '#1a237e',
  '#0d0d0d',
  '#1b3a4b', 
  '#c62828',
  '#2e7d32',
  '#5d4037',
  '#4a148c',
  '#666666',
];

export function InkControls() {
  const inkConfig = useStore((state) => state.inkConfig);
  const setInkColor = useStore((state) => state.setInkColor);
  const setInkOpacity = useStore((state) => state.setInkOpacity);
  const setStrokeWidth = useStore((state) => state.setStrokeWidth);

  return (
    <div className={styles.container}>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Ink Color</h3>
        <ColorPicker
          label="Color"
          value={inkConfig.color}
          presets={INK_COLOR_PRESETS}
          onChange={setInkColor}
        />
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Pen Settings</h3>
        <Slider
          label="Opacity"
          value={inkConfig.opacity}
          min={0.1}
          max={1}
          step={0.05}
          unit="%"
          onChange={setInkOpacity}
        />
        <Slider
          label="Stroke Width"
          value={inkConfig.strokeWidth}
          min={0.5}
          max={3}
          step={0.1}
          unit="px"
          onChange={setStrokeWidth}
        />
      </div>
    </div>
  );
}
