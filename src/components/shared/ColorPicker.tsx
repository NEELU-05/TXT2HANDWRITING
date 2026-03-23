import { useState, useRef, useEffect } from 'react';

import { HexColorPicker, HexColorInput } from 'react-colorful';
import styles from './ColorPicker.module.css';

interface ColorPickerProps {
  label: string;
  value: string;
  onChange: (color: string) => void;
  presets?: string[];
}

const DEFAULT_PRESETS = [
  '#1a237e', // Deep blue ink
  '#0d0d0d', // Black
  '#1b3a4b', // Blue-black
  '#c62828', // Red
  '#2e7d32', // Green
  '#5d4037', // Brown (sepia)
  '#4a148c', // Purple
  '#666666', // Pencil gray
];

export function ColorPicker({
  label,
  value,
  onChange,
  presets = DEFAULT_PRESETS,
}: ColorPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  return (
    <div className={styles.container} ref={containerRef}>
      <div className={styles.labelRow}>
        <span className={styles.label}>{label}</span>
        <span className={styles.value}>{value.toUpperCase()}</span>
      </div>

      <button
        type="button"
        className={styles.trigger}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={`Select color, current: ${value}`}
      >
        <span
          className={styles.swatch}
          style={{ backgroundColor: value }}
        />
        <span className={styles.triggerText}>Change color</span>
      </button>

      {isOpen && (
        <div className={styles.popover}>
          <HexColorPicker color={value} onChange={onChange} />

          <div className={styles.inputRow}>
            <span className={styles.inputLabel}>HEX</span>
            <HexColorInput
              color={value}
              onChange={onChange}
              className={styles.hexInput}
              prefixed
            />
          </div>

          {presets.length > 0 && (
            <div className={styles.presets}>
              <span className={styles.presetsLabel}>Presets</span>
              <div className={styles.presetGrid}>
                {presets.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className={`${styles.presetSwatch} ${value.toLowerCase() === preset.toLowerCase() ? styles.presetActive : ''}`}
                    style={{ backgroundColor: preset }}
                    onClick={() => onChange(preset)}
                    aria-label={`Select color ${preset}`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
