
import { useStore } from '../../store';
import { Tabs } from '../shared/Tabs';
import { StyleControls } from './StyleControls';
import { PaperControls } from './PaperControls';
import { InkControls } from './InkControls';
import { SpacingControls } from './SpacingControls';
import { VariationControls } from './VariationControls';
import { EffectControls } from './EffectControls';
import styles from './ControlsSidebar.module.css';

type TabId = 'style' | 'paper' | 'ink' | 'spacing' | 'variation' | 'effects';

const TABS = [
  { id: 'style' as TabId, label: 'Style', content: <StyleControls /> },
  { id: 'paper' as TabId, label: 'Paper', content: <PaperControls /> },
  { id: 'ink' as TabId, label: 'Ink', content: <InkControls /> },
  { id: 'spacing' as TabId, label: 'Spacing', content: <SpacingControls /> },
  { id: 'variation' as TabId, label: 'Variation', content: <VariationControls /> },
  { id: 'effects' as TabId, label: 'Effects', content: <EffectControls /> },
];

export function ControlsSidebar() {
  const activeTab = useStore((state) => state.activeTab);
  const setActiveTab = useStore((state) => state.setActiveTab);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId as TabId);
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <h2 className={styles.title}>Settings</h2>
      </div>
      <Tabs
        tabs={TABS}
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />
    </aside>
  );
}
