import { useCalcContext } from '@/store/CalcContext';

const styles: Record<string, React.CSSProperties> = {
  bar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '20px',
    padding: '0 8px',
    fontSize: '10px',
    fontFamily: 'var(--font-lcd)',
    color: 'var(--lcd-text)',
    borderBottom: '1px solid rgba(0,0,0,0.1)',
    userSelect: 'none',
  },
  indicator: {
    padding: '0 4px',
    fontWeight: 'bold',
  },
  active: {
    backgroundColor: 'var(--lcd-text)',
    color: 'var(--lcd-bg)',
    borderRadius: '2px',
  },
};

export function StatusBar() {
  const { calcState } = useCalcContext();
  const { angleMode, modifier, plotMode } = calcState;

  return (
    <div style={styles.bar}>
      <div style={{ display: 'flex', gap: '6px' }}>
        <span style={{ ...styles.indicator, ...(modifier === '2nd' ? styles.active : {}) }}>
          2ND
        </span>
        <span style={{ ...styles.indicator, ...(modifier === 'alpha' ? styles.active : {}) }}>
          ALPHA
        </span>
      </div>
      <div style={{ display: 'flex', gap: '6px' }}>
        <span style={styles.indicator}>{plotMode === 'function' ? 'FUNC' : plotMode === 'parametric' ? 'PAR' : 'POL'}</span>
        <span style={{ ...styles.indicator, ...styles.active }}>{angleMode === 'rad' ? 'RAD' : 'DEG'}</span>
      </div>
    </div>
  );
}
