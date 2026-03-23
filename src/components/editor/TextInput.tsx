import React, { useCallback, useRef, useEffect } from 'react';
import { useStore, useInputText } from '../../store';
import styles from './TextInput.module.css';

interface TextInputProps {
  placeholder?: string;
  maxLength?: number;
  autoFocus?: boolean;
}

export function TextInput({
  placeholder = 'Type or paste your text here...',
  maxLength = 50000,
  autoFocus = false,
}: TextInputProps) {
  const inputText = useInputText();
  const setInputText = useStore((state) => state.setInputText);
  const clearText = useStore((state) => state.clearText);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const value = e.target.value;
      if (value.length <= maxLength) {
        setInputText(value);
      }
    },
    [setInputText, maxLength]
  );

  const handleClear = useCallback(() => {
    clearText();
    textareaRef.current?.focus();
  }, [clearText]);

  const handlePaste = useCallback(
    (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
      const pastedText = e.clipboardData.getData('text');
      const currentText = inputText;
      const newLength = currentText.length + pastedText.length;

      if (newLength > maxLength) {
        e.preventDefault();
        const allowedLength = maxLength - currentText.length;
        const truncatedText = pastedText.slice(0, allowedLength);
        setInputText(currentText + truncatedText);
      }
    },
    [inputText, setInputText, maxLength]
  );

  useEffect(() => {
    if (autoFocus && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [autoFocus]);

  const characterCount = inputText.length;
  const isNearLimit = characterCount > maxLength * 0.9;
  const wordCount = inputText.trim() ? inputText.trim().split(/\s+/).length : 0;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <label className={styles.label} htmlFor="text-input">
          Your Text
        </label>
        {inputText.length > 0 && (
          <button
            type="button"
            className={styles.clearButton}
            onClick={handleClear}
            aria-label="Clear text"
          >
            Clear
          </button>
        )}
      </div>

      <div className={styles.textareaWrapper}>
        <textarea
          ref={textareaRef}
          id="text-input"
          className={styles.textarea}
          value={inputText}
          onChange={handleChange}
          onPaste={handlePaste}
          placeholder={placeholder}
          spellCheck={false}
          aria-describedby="char-count"
        />
      </div>

      <div className={styles.footer}>
        <span className={styles.wordCount}>
          {wordCount} {wordCount === 1 ? 'word' : 'words'}
        </span>
        <span
          id="char-count"
          className={`${styles.charCount} ${isNearLimit ? styles.nearLimit : ''}`}
        >
          {characterCount.toLocaleString()} / {maxLength.toLocaleString()}
        </span>
      </div>
    </div>
  );
}
