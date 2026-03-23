import { useStore } from '../../store';
import { Slider } from '../shared/Slider';
import { Button } from '../shared/Button';
import styles from './EffectControls.module.css';

export function EffectControls() {
  const effectsConfig = useStore((state) => state.effectsConfig);
  const setInkBleedIntensity = useStore((state) => state.setInkBleedIntensity);
  const setPaperTexture = useStore((state) => state.setPaperTexture);
  const setPressureProfile = useStore((state) => state.setPressureProfile);

  return (
    <div className={styles.container}>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Ink Effects</h3>
        <Slider
          label="Ink Bleed"
          value={effectsConfig.inkBleedIntensity * 100}
          min={0}
          max={100}
          step={5}
          unit="%"
          minLabel="None"
          maxLabel="Heavy"
          onChange={(value) => setInkBleedIntensity(value / 100)}
        />
        <p className={styles.hint}>
          Simulates ink bleeding into paper fibers for a more realistic look.
        </p>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Paper Texture</h3>
        <div className={styles.buttonGroup}>
          <Button
            variant={effectsConfig.paperTexture === 'none' ? 'primary' : 'secondary'}
            size="small"
            onClick={() => setPaperTexture('none')}
          >
            None
          </Button>
          <Button
            variant={effectsConfig.paperTexture === 'grain' ? 'primary' : 'secondary'}
            size="small"
            onClick={() => setPaperTexture('grain')}
          >
            Grain
          </Button>
          <Button
            variant={effectsConfig.paperTexture === 'aged' ? 'primary' : 'secondary'}
            size="small"
            onClick={() => setPaperTexture('aged')}
          >
            Aged
          </Button>
        </div>
        <p className={styles.hint}>
          Add realistic paper texture for enhanced authenticity.
        </p>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Pressure Profile</h3>
        <div className={styles.buttonGroup}>
          <Button
            variant={effectsConfig.pressureProfile === 'ballpoint' ? 'primary' : 'secondary'}
            size="small"
            onClick={() => setPressureProfile('ballpoint')}
          >
            Ballpoint
          </Button>
          <Button
            variant={effectsConfig.pressureProfile === 'fountain' ? 'primary' : 'secondary'}
            size="small"
            onClick={() => setPressureProfile('fountain')}
          >
            Fountain Pen
          </Button>
          <Button
            variant={effectsConfig.pressureProfile === 'pencil' ? 'primary' : 'secondary'}
            size="small"
            onClick={() => setPressureProfile('pencil')}
          >
            Pencil
          </Button>
        </div>
        <p className={styles.hint}>
          Simulates different writing instruments with unique pressure characteristics.
        </p>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Realism Settings</h3>
        <div className={styles.presetGroup}>
          <Button
            variant="secondary"
            size="small"
            onClick={() => {
              setInkBleedIntensity(0);
              setPaperTexture('none');
              setPressureProfile('ballpoint');
            }}
          >
            Clean Digital
          </Button>
          <Button
            variant="secondary"
            size="small"
            onClick={() => {
              setInkBleedIntensity(0.2);
              setPaperTexture('grain');
              setPressureProfile('ballpoint');
            }}
          >
            Light Realism
          </Button>
          <Button
            variant="secondary"
            size="small"
            onClick={() => {
              setInkBleedIntensity(0.4);
              setPaperTexture('aged');
              setPressureProfile('fountain');
            }}
          >
            Heavy Realism
          </Button>
        </div>
        <p className={styles.hint}>
          Quick presets for different levels of handwriting authenticity.
        </p>
      </div>
    </div>
  );
}