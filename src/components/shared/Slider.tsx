import React from 'react';
import styles from './Slider.module.css';

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  minLabel?: string;
  maxLabel?: string;
  onChange: (value: number) => void;
}

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  minLabel,
  maxLabel,
  onChange,
}: SliderProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(parseFloat(e.target.value));
  };

  const displayValue = Number.isInteger(step)
    ? value
    : value.toFixed(1);

  return (
    <div className={styles.container}>
      <div className={styles.label}>
        <span>{label}</span>
        <span className={styles.value}>
          {displayValue}{unit}
        </span>
      </div>
      <div className={styles.sliderWrapper}>
        {minLabel && <span className={styles.minLabel}>{minLabel}</span>}
        <input
          type="range"
          className={styles.slider}
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleChange}
        />
        {maxLabel && <span className={styles.maxLabel}>{maxLabel}</span>}
      </div>
    </div>
  );
}
