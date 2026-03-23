
import { useStore } from '../../store';
import { Slider } from '../shared/Slider';
import { Button } from '../shared/Button';
import styles from './VariationControls.module.css';

export function VariationControls() {
  const variationConfig = useStore((state) => state.variationConfig);
  const setMasterIntensity = useStore((state) => state.setMasterIntensity);
  const setPositionJitter = useStore((state) => state.setPositionJitter);
  const setRotationVariance = useStore((state) => state.setRotationVariance);
  const setBaselineDrift = useStore((state) => state.setBaselineDrift);
  const regenerateSeed = useStore((state) => state.regenerateSeed);

  return (
    <div className={styles.container}>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Master Control</h3>
        <Slider
          label="Master Intensity"
          value={variationConfig.masterIntensity * 100}
          min={0}
          max={100}
          step={1}
          unit="%"
          minLabel="None"
          maxLabel="Max"
          onChange={(value) => setMasterIntensity(value / 100)}
        />
        <p className={styles.hint}>
          Controls the overall intensity of all variation effects below.
        </p>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Individual Variations</h3>
        <Slider
          label="Position Jitter"
          value={variationConfig.positionJitter}
          min={0}
          max={3}
          step={0.1}
          unit="px"
          onChange={setPositionJitter}
        />
        <Slider
          label="Rotation Variance"
          value={variationConfig.rotationVariance}
          min={0}
          max={4}
          step={0.1}
          unit="deg"
          onChange={setRotationVariance}
        />
        <Slider
          label="Baseline Drift"
          value={variationConfig.baselineDrift}
          min={0}
          max={5}
          step={0.1}
          unit="px"
          onChange={setBaselineDrift}
        />
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Randomization</h3>
        <div className={styles.seedRow}>
          <div className={styles.seedInfo}>
            <span className={styles.seedLabel}>Current Seed</span>
            <span className={styles.seedValue}>{variationConfig.seed}</span>
          </div>
          <Button
            variant="secondary"
            size="small"
            onClick={regenerateSeed}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 2v6h-6" />
              <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
              <path d="M3 22v-6h6" />
              <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
            </svg>
            Regenerate
          </Button>
        </div>
        <p className={styles.hint}>
          Regenerating the seed creates a new random pattern while keeping your settings.
        </p>
      </div>
    </div>
  );
}
