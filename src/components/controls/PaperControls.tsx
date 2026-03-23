import { useStore } from '../../store';
import { Select } from '../shared/Select';
import { ColorPicker } from '../shared/ColorPicker';
import type { PaperType } from '../../engine/types';
import styles from './PaperControls.module.css';

const PAPER_TYPE_OPTIONS = [
  { value: 'blank', label: 'Blank' },
  { value: 'ruled-wide', label: 'Ruled (Wide)' },
  { value: 'ruled-narrow', label: 'Ruled (Narrow)' },
  { value: 'grid', label: 'Grid' },
  { value: 'dotted', label: 'Dotted' },
];

const BACKGROUND_PRESETS = [
  '#ffffff',
  '#fffef5', 
  '#f5f5dc',
  '#e8f4f8',
  '#f0fff0',
];

const LINE_COLOR_PRESETS = [
  '#d4d4d4',
  '#a0c4e8',
  '#c8c8c8',
  '#e0e0e0',
];

export function PaperControls() {
  const paperConfig = useStore((state) => state.paperConfig);
  const setPaperType = useStore((state) => state.setPaperType);
  const setPaperConfig = useStore((state) => state.setPaperConfig);

  const showLineOptions = paperConfig.type !== 'blank';

  return (
    <div className={styles.container}>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Paper Type</h3>
        <Select
          label="Type"
          value={paperConfig.type}
          options={PAPER_TYPE_OPTIONS}
          onChange={(value) => setPaperType(value as PaperType)}
        />
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Colors</h3>
        <ColorPicker
          label="Background Color"
          value={paperConfig.backgroundColor}
          presets={BACKGROUND_PRESETS}
          onChange={(color) => setPaperConfig({ backgroundColor: color })}
        />

        {showLineOptions && (
          <ColorPicker
            label="Line Color"
            value={paperConfig.lineColor}
            presets={LINE_COLOR_PRESETS}
            onChange={(color) => setPaperConfig({ lineColor: color })}
          />
        )}
      </div>
    </div>
  );
}
