import { Toaster } from 'react-hot-toast';
import { EditorLayout } from './components/layout';
import { useHandwritingGenerator } from './hooks/useHandwritingGenerator';
import { useStore } from './store';

function App() {
  // Initialize handwriting generator
  useHandwritingGenerator();

  // Get export state and actions
  const setIsExporting = useStore((state) => state.setIsExporting);
  const svgPages = useStore((state) => state.svgPages);

  // Handle export (placeholder - implement actual export logic)
  const handleExport = async () => {
    if (svgPages.length === 0) return;

    setIsExporting(true);
    try {
      // TODO: Implement actual PDF export
      console.log('Exporting', svgPages.length, 'pages...');

      // Simulate export delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // For now, just download the first SVG as a file
      const blob = new Blob([svgPages[0]], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'handwriting.svg';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <>
      <EditorLayout onExport={handleExport} />
      <Toaster
        position="bottom-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: 'var(--bg-elevated)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-md)',
          },
          success: {
            iconTheme: {
              primary: 'var(--success)',
              secondary: 'var(--bg-surface)',
            },
          },
          error: {
            iconTheme: {
              primary: 'var(--error)',
              secondary: 'var(--bg-surface)',
            },
          },
        }}
      />
    </>
  );
}

export default App;
