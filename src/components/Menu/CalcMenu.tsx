import { useCalcContext } from '@/store/CalcContext';
import styles from './MenuOverlay.module.css';

const CALC_ITEMS = [
  { label: 'value', action: 'value' },
  { label: 'zero', action: 'zero' },
  { label: 'minimum', action: 'minimum' },
  { label: 'maximum', action: 'maximum' },
  { label: 'intersect', action: 'intersect' },
  { label: 'dy/dx', action: 'dydx' },
  { label: '∫f(x)dx', action: 'integrate' },
];

export function CalcMenu() {
  const { calcState, dispatchCalc, dispatchGraph, graphState, expressionEngine } = useCalcContext();

  const handleSelect = (action: string) => {
    // Switch to graph mode and initiate trace for the selected calc operation
    dispatchCalc({ type: 'CLOSE_MENU' });
    dispatchCalc({ type: 'SET_MODE', mode: 'graph' });
    dispatchGraph({ type: 'SET_TRACE', trace: { active: true } });
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.tabs}>
        <div className={`${styles.tab} ${styles.activeTab}`}>CALCULATE</div>
      </div>
      <div className={styles.items}>
        {CALC_ITEMS.map((item, i) => (
          <div
            key={i}
            className={`${styles.item} ${calcState.menuIndex === i ? styles.selectedItem : ''}`}
            onClick={() => handleSelect(item.action)}
          >
            <span className={styles.itemNumber}>{i + 1}:</span>
            <span className={styles.itemLabel}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
