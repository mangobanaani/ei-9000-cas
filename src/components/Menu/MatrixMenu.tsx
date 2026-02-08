import { useCalcContext } from '@/store/CalcContext';
import styles from './MenuOverlay.module.css';

const MATRIX_NAMES = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];

export function MatrixMenu() {
  const { calcState, dispatchCalc } = useCalcContext();

  const handleEdit = (name: string) => {
    dispatchCalc({ type: 'CLOSE_MENU' });
    dispatchCalc({ type: 'SET_MODE', mode: 'matrix' });
  };

  const handleInsert = (name: string) => {
    dispatchCalc({ type: 'INPUT_CHAR', char: `[${name}]` });
    dispatchCalc({ type: 'CLOSE_MENU' });
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.tabs}>
        <div className={`${styles.tab} ${styles.activeTab}`}>NAMES</div>
        <div className={styles.tab}>MATH</div>
        <div className={styles.tab}>EDIT</div>
      </div>
      <div className={styles.items}>
        {MATRIX_NAMES.map((name, i) => {
          const matrix = calcState.matrices[name];
          const dim = matrix ? `${matrix.length}×${matrix[0]?.length || 0}` : '—';
          return (
            <div
              key={name}
              className={`${styles.item} ${calcState.menuIndex === i ? styles.selectedItem : ''}`}
              onClick={() => handleInsert(name)}
            >
              <span className={styles.itemNumber}>{i + 1}:</span>
              <span className={styles.itemLabel}>[{name}] {dim}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
