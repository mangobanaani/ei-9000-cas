import { useCalcContext } from '@/store/CalcContext';
import { MathMenu } from './MathMenu';
import { ZoomMenu } from './ZoomMenu';
import { ModeMenu } from './ModeMenu';
import { MatrixMenu } from './MatrixMenu';
import { CalcMenu } from './CalcMenu';
import styles from './MenuOverlay.module.css';

export function MenuOverlay() {
  const { calcState } = useCalcContext();

  switch (calcState.menuOpen) {
    case 'math': return <MathMenu />;
    case 'zoom': return <ZoomMenu />;
    case 'mode': return <ModeMenu />;
    case 'matrix': return <MatrixMenu />;
    case 'calc': return <CalcMenu />;
    default: return <GenericMenu title={calcState.menuOpen || ''} />;
  }
}

function GenericMenu({ title }: { title: string }) {
  const { dispatchCalc } = useCalcContext();

  return (
    <div className={styles.overlay}>
      <div className={styles.tabs}>
        <div className={`${styles.tab} ${styles.activeTab}`}>{title.toUpperCase()}</div>
      </div>
      <div className={styles.items}>
        <div className={styles.item} onClick={() => dispatchCalc({ type: 'CLOSE_MENU' })}>
          <span className={styles.itemNumber}>×</span>
          <span className={styles.itemLabel}>Close</span>
        </div>
      </div>
    </div>
  );
}
