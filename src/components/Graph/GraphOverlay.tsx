import { useCalcContext } from '@/store/CalcContext';

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: 5,
  },
  traceInfo: {
    position: 'absolute',
    top: '4px',
    left: '4px',
    fontFamily: 'var(--font-lcd)',
    fontSize: '10px',
    color: 'var(--lcd-text)',
    background: 'rgba(154, 170, 138, 0.9)',
    padding: '2px 6px',
    borderRadius: '2px',
  },
  traceCoords: {
    position: 'absolute',
    bottom: '4px',
    left: '4px',
    fontFamily: 'var(--font-lcd)',
    fontSize: '10px',
    color: 'var(--lcd-text)',
    background: 'rgba(154, 170, 138, 0.9)',
    padding: '2px 6px',
    borderRadius: '2px',
  },
  crosshair: {
    position: 'absolute',
    width: '12px',
    height: '12px',
    border: '2px solid #000',
    borderRadius: '50%',
    transform: 'translate(-50%, -50%)',
    pointerEvents: 'none',
  },
};

export function GraphOverlay() {
  const { graphState } = useCalcContext();
  const { trace } = graphState;

  if (!trace.active) return null;

  const w = graphState.window;
  const px = ((trace.x - w.xMin) / (w.xMax - w.xMin)) * 320;
  const py = (1 - (trace.y - w.yMin) / (w.yMax - w.yMin)) * 188;

  const fn = graphState.functions[trace.functionIndex];
  const label = fn ? fn.id : '';

  return (
    <div style={styles.overlay}>
      <div style={styles.traceInfo}>{label}</div>
      <div style={styles.traceCoords}>
        X={trace.x.toFixed(4)}  Y={trace.y.toFixed(4)}
      </div>
      {isFinite(px) && isFinite(py) && (
        <div style={{ ...styles.crosshair, left: `${px}px`, top: `${py}px` }} />
      )}
    </div>
  );
}
