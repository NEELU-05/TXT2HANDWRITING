import type { FC } from 'react';
import { TextInput, Preview } from '../editor';
import { ControlsSidebar } from '../controls';
import { Button } from '../shared';
import { useStore } from '../../store';
import styles from './EditorLayout.module.css';

interface EditorLayoutProps {
  onExport?: () => void;
}

export const EditorLayout: FC<EditorLayoutProps> = ({ onExport }) => {
  const isExporting = useStore((state) => state.isExporting);
  const isLoading = useStore((state) => state.isLoading);
  const svgPages = useStore((state) => state.svgPages);

  const handleExport = () => {
    if (onExport) {
      onExport();
    }
  };

  const canExport = svgPages.length > 0 && !isLoading && !isExporting;

  return (
    <div className={styles.layout}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.logo}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"
                fill="currentColor"
              />
            </svg>
          </div>
          <h1 className={styles.title}>AI Text to Handwriting</h1>
        </div>
        <div className={styles.headerRight}>
          <Button
            variant="primary"
            onClick={handleExport}
            disabled={!canExport}
          >
            {isExporting ? 'Exporting...' : 'Export PDF'}
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className={styles.main}>
        {/* Left Panel - Text Input */}
        <section className={styles.panelLeft}>
          <TextInput />
        </section>

        {/* Center Panel - Preview */}
        <section className={styles.panelCenter}>
          <Preview />
        </section>

        {/* Right Panel - Controls Sidebar */}
        <aside className={styles.panelRight}>
          <ControlsSidebar />
        </aside>
      </main>
    </div>
  );
};

export default EditorLayout;
