import { useCalcContext } from '@/store/CalcContext';
import styles from './MenuOverlay.module.css';

export function ModeMenu() {
  const { calcState, dispatchCalc } = useCalcContext();

  return (
    <div className={styles.overlay}>
      <div className={styles.tabs}>
        <div className={`${styles.tab} ${styles.activeTab}`}>MODE</div>
      </div>
      <div className={styles.items}>
        {/* Plot mode */}
        <div className={styles.item} style={{ fontWeight: 'bold', fontSize: '10px', opacity: 0.6, cursor: 'default' }}>
          PLOT TYPE
        </div>
        <div
          className={`${styles.item} ${calcState.plotMode === 'function' ? styles.selectedItem : ''}`}
          onClick={() => { dispatchCalc({ type: 'SET_PLOT_MODE', plotMode: 'function' }); }}
        >
          <span className={styles.itemNumber}>1:</span>
          <span className={styles.itemLabel}>Function</span>
        </div>
        <div
          className={`${styles.item} ${calcState.plotMode === 'parametric' ? styles.selectedItem : ''}`}
          onClick={() => { dispatchCalc({ type: 'SET_PLOT_MODE', plotMode: 'parametric' }); }}
        >
          <span className={styles.itemNumber}>2:</span>
          <span className={styles.itemLabel}>Parametric</span>
        </div>
        <div
          className={`${styles.item} ${calcState.plotMode === 'polar' ? styles.selectedItem : ''}`}
          onClick={() => { dispatchCalc({ type: 'SET_PLOT_MODE', plotMode: 'polar' }); }}
        >
          <span className={styles.itemNumber}>3:</span>
          <span className={styles.itemLabel}>Polar</span>
        </div>

        {/* Angle mode */}
        <div className={styles.item} style={{ fontWeight: 'bold', fontSize: '10px', opacity: 0.6, cursor: 'default', marginTop: '6px' }}>
          ANGLE
        </div>
        <div
          className={`${styles.item} ${calcState.angleMode === 'rad' ? styles.selectedItem : ''}`}
          onClick={() => { dispatchCalc({ type: 'SET_ANGLE_MODE', angleMode: 'rad' }); }}
        >
          <span className={styles.itemNumber}>4:</span>
          <span className={styles.itemLabel}>Radian</span>
        </div>
        <div
          className={`${styles.item} ${calcState.angleMode === 'deg' ? styles.selectedItem : ''}`}
          onClick={() => { dispatchCalc({ type: 'SET_ANGLE_MODE', angleMode: 'deg' }); }}
        >
          <span className={styles.itemNumber}>5:</span>
          <span className={styles.itemLabel}>Degree</span>
        </div>

        {/* Float precision */}
        <div className={styles.item} style={{ fontWeight: 'bold', fontSize: '10px', opacity: 0.6, cursor: 'default', marginTop: '6px' }}>
          FLOAT
        </div>
        {[2, 4, 6, 8, 10].map((p, i) => (
          <div
            key={p}
            className={`${styles.item} ${calcState.floatPrecision === p ? styles.selectedItem : ''}`}
            onClick={() => { dispatchCalc({ type: 'SET_FLOAT_PRECISION', precision: p }); }}
          >
            <span className={styles.itemNumber}>{i + 6}:</span>
            <span className={styles.itemLabel}>Float {p}</span>
          </div>
        ))}

        <div
          className={styles.item}
          style={{ marginTop: '8px' }}
          onClick={() => dispatchCalc({ type: 'CLOSE_MENU' })}
        >
          <span className={styles.itemLabel}>Done</span>
        </div>
      </div>
    </div>
  );
}
