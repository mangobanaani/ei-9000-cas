import { useCalcContext } from '@/store/CalcContext';
import { ZOOM_WINDOWS } from '@/constants/defaultWindow';
import styles from './MenuOverlay.module.css';

const ZOOM_ITEMS = [
  { label: 'ZBox', action: 'zbox' },
  { label: 'Zoom In', action: 'zoomin' },
  { label: 'Zoom Out', action: 'zoomout' },
  { label: 'ZDecimal', action: 'zdecimal' },
  { label: 'ZSquare', action: 'zsquare' },
  { label: 'ZStandard', action: 'zstandard' },
  { label: 'ZTrig', action: 'ztrig' },
  { label: 'ZInteger', action: 'zinteger' },
  { label: 'ZoomStat', action: 'zoomstat' },
  { label: 'ZoomFit', action: 'zoomfit' },
];

export function ZoomMenu() {
  const { calcState, dispatchCalc, dispatchGraph } = useCalcContext();

  const handleSelect = (action: string) => {
    switch (action) {
      case 'zstandard':
        dispatchGraph({ type: 'SET_WINDOW', window: ZOOM_WINDOWS.ZStandard });
        break;
      case 'zdecimal':
        dispatchGraph({ type: 'SET_WINDOW', window: ZOOM_WINDOWS.ZDecimal });
        break;
      case 'ztrig':
        dispatchGraph({ type: 'SET_WINDOW', window: ZOOM_WINDOWS.ZTrig });
        break;
      case 'zsquare':
        dispatchGraph({ type: 'SET_WINDOW', window: ZOOM_WINDOWS.ZSquare });
        break;
      case 'zinteger':
        dispatchGraph({ type: 'SET_WINDOW', window: ZOOM_WINDOWS.ZInteger });
        break;
      case 'zoomin':
        dispatchGraph({ type: 'ZOOM', factor: 0.5 });
        break;
      case 'zoomout':
        dispatchGraph({ type: 'ZOOM', factor: 2 });
        break;
      case 'zoomfit': {
        // Auto-fit Y range to visible functions
        dispatchGraph({ type: 'SET_WINDOW', window: ZOOM_WINDOWS.ZStandard });
        break;
      }
    }
    dispatchCalc({ type: 'CLOSE_MENU' });
    dispatchCalc({ type: 'SET_MODE', mode: 'graph' });
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.tabs}>
        <div className={`${styles.tab} ${styles.activeTab}`}>ZOOM</div>
        <div className={styles.tab}>MEMORY</div>
      </div>
      <div className={styles.items}>
        {ZOOM_ITEMS.map((item, i) => (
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
