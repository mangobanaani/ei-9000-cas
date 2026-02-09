import { useEffect } from 'react';
import { useCalcContext } from '@/store/CalcContext';
import { Cursor } from '@/components/shared/Cursor';
import { GRAPH_COLORS } from '@/constants/colors';

const styles: Record<string, React.CSSProperties> = {
  container: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    padding: '4px 8px',
    fontFamily: 'var(--font-lcd)',
    fontSize: '13px',
    color: 'var(--lcd-text)',
    overflow: 'auto',
  },
  row: {
    display: 'flex',
    alignItems: 'center',
    padding: '3px 0',
    borderBottom: '1px solid rgba(0,0,0,0.05)',
    minHeight: '22px',
    gap: '4px',
    cursor: 'pointer',
  },
  selectedRow: {
    display: 'flex',
    alignItems: 'center',
    padding: '3px 0',
    borderBottom: '1px solid rgba(0,0,0,0.05)',
    minHeight: '22px',
    gap: '4px',
    cursor: 'pointer',
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  colorDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    flexShrink: 0,
  },
  label: {
    fontWeight: 'bold',
    width: '36px',
    flexShrink: 0,
    cursor: 'pointer',
    fontSize: '12px',
  },
  disabledLabel: {
    fontWeight: 'bold',
    width: '36px',
    flexShrink: 0,
    opacity: 0.4,
    cursor: 'pointer',
    fontSize: '12px',
    textDecoration: 'line-through',
  },
  expr: {
    flex: 1,
    wordBreak: 'break-all' as const,
    minHeight: '14px',
  },
};

export function YEditorScreen() {
  const { calcState, graphState, dispatchCalc, dispatchGraph } = useCalcContext();
  const editingIndex = calcState.yEditorIndex;
  const { plotMode } = calcState;

  const setEditingIndex = (index: number) => {
    // Save current slot
    const buf = calcState.inputBuffer;
    if (plotMode === 'function') {
      dispatchGraph({ type: 'SET_FUNCTION', index: editingIndex, expression: buf });
    } else if (plotMode === 'parametric') {
      const prevFnIdx = Math.floor(editingIndex / 2);
      if (editingIndex % 2 === 0) {
        dispatchGraph({ type: 'SET_PARAMETRIC', index: prevFnIdx, xExpr: buf, yExpr: graphState.parametricFunctions[prevFnIdx]?.yExpression || '' });
      } else {
        dispatchGraph({ type: 'SET_PARAMETRIC', index: prevFnIdx, xExpr: graphState.parametricFunctions[prevFnIdx]?.xExpression || '', yExpr: buf });
      }
    } else {
      dispatchGraph({ type: 'SET_POLAR', index: editingIndex, expression: buf });
    }

    // Load new slot
    let expr = '';
    if (plotMode === 'function') {
      expr = graphState.functions[index]?.expression || '';
    } else if (plotMode === 'parametric') {
      const newFnIdx = Math.floor(index / 2);
      expr = index % 2 === 0
        ? graphState.parametricFunctions[newFnIdx]?.xExpression || ''
        : graphState.parametricFunctions[newFnIdx]?.yExpression || '';
    } else {
      expr = graphState.polarFunctions[index]?.expression || '';
    }
    dispatchCalc({ type: 'SET_INPUT', input: expr });
    dispatchCalc({ type: 'SET_YEDITOR_INDEX', index });
  };

  // On mount, load the current slot expression and reset index
  useEffect(() => {
    dispatchCalc({ type: 'SET_YEDITOR_INDEX', index: 0 });
    if (plotMode === 'function') {
      dispatchCalc({ type: 'SET_INPUT', input: graphState.functions[0]?.expression || '' });
    } else if (plotMode === 'polar') {
      dispatchCalc({ type: 'SET_INPUT', input: graphState.polarFunctions[0]?.expression || '' });
    } else {
      dispatchCalc({ type: 'SET_INPUT', input: graphState.parametricFunctions[0]?.xExpression || '' });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (plotMode === 'function') {
    return (
      <div style={styles.container}>
        {graphState.functions.map((fn, i) => {
          const isEditing = editingIndex === i;
          const label = `Y${i === 9 ? '0' : i + 1}=`;
          return (
            <div
              key={i}
              style={isEditing ? styles.selectedRow : styles.row}
              onClick={() => setEditingIndex(i)}
            >
              <div style={{ ...styles.colorDot, backgroundColor: GRAPH_COLORS[i] }} />
              <span
                style={fn.enabled ? styles.label : styles.disabledLabel}
                onClick={(e) => { e.stopPropagation(); dispatchGraph({ type: 'TOGGLE_FUNCTION', index: i }); }}
              >
                {label}
              </span>
              <span style={styles.expr}>
                {isEditing ? (
                  <>{calcState.inputBuffer}<Cursor /></>
                ) : (
                  fn.expression || '\u00A0'
                )}
              </span>
            </div>
          );
        })}
      </div>
    );
  }

  if (plotMode === 'parametric') {
    return (
      <div style={styles.container}>
        {graphState.parametricFunctions.map((fn, i) => (
          <div key={i}>
            <div
              style={editingIndex === i * 2 ? styles.selectedRow : styles.row}
              onClick={() => setEditingIndex(i * 2)}
            >
              <div style={{ ...styles.colorDot, backgroundColor: GRAPH_COLORS[i] }} />
              <span
                style={fn.enabled ? styles.label : styles.disabledLabel}
                onClick={(e) => { e.stopPropagation(); dispatchGraph({ type: 'TOGGLE_PARAMETRIC', index: i }); }}
              >
                X{i+1}T=
              </span>
              <span style={styles.expr}>
                {editingIndex === i * 2 ? <>{calcState.inputBuffer}<Cursor /></> : fn.xExpression || '\u00A0'}
              </span>
            </div>
            <div
              style={editingIndex === i * 2 + 1 ? styles.selectedRow : styles.row}
              onClick={() => setEditingIndex(i * 2 + 1)}
            >
              <span style={{ ...styles.label, marginLeft: '12px' }}>Y{i+1}T=</span>
              <span style={styles.expr}>
                {editingIndex === i * 2 + 1 ? <>{calcState.inputBuffer}<Cursor /></> : fn.yExpression || '\u00A0'}
              </span>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Polar
  return (
    <div style={styles.container}>
      {graphState.polarFunctions.map((fn, i) => (
        <div
          key={i}
          style={editingIndex === i ? styles.selectedRow : styles.row}
          onClick={() => setEditingIndex(i)}
        >
          <div style={{ ...styles.colorDot, backgroundColor: GRAPH_COLORS[i] }} />
          <span
            style={fn.enabled ? styles.label : styles.disabledLabel}
            onClick={(e) => { e.stopPropagation(); dispatchGraph({ type: 'TOGGLE_POLAR', index: i }); }}
          >
            r{i+1}=
          </span>
          <span style={styles.expr}>
            {editingIndex === i ? <>{calcState.inputBuffer}<Cursor /></> : fn.expression || '\u00A0'}
          </span>
        </div>
      ))}
    </div>
  );
}
