import { useState } from 'react';
import { useCalcContext } from '@/store/CalcContext';
import { Cursor } from '@/components/shared/Cursor';
import type { ViewWindow } from '@/types/graph';

type WindowField = keyof ViewWindow;

const FUNCTION_FIELDS: { key: WindowField; label: string }[] = [
  { key: 'xMin', label: 'Xmin' },
  { key: 'xMax', label: 'Xmax' },
  { key: 'xScl', label: 'Xscl' },
  { key: 'yMin', label: 'Ymin' },
  { key: 'yMax', label: 'Ymax' },
  { key: 'yScl', label: 'Yscl' },
];

const PARAMETRIC_FIELDS: { key: WindowField; label: string }[] = [
  ...FUNCTION_FIELDS,
  { key: 'tMin', label: 'Tmin' },
  { key: 'tMax', label: 'Tmax' },
  { key: 'tStep', label: 'Tstep' },
];

const POLAR_FIELDS: { key: WindowField; label: string }[] = [
  ...FUNCTION_FIELDS,
  { key: 'thetaMin', label: 'θmin' },
  { key: 'thetaMax', label: 'θmax' },
  { key: 'thetaStep', label: 'θstep' },
];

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
  header: {
    fontSize: '10px',
    fontWeight: 'bold',
    textAlign: 'center' as const,
    padding: '2px 0 4px',
    borderBottom: '1px solid rgba(0,0,0,0.1)',
  },
  row: {
    display: 'flex',
    alignItems: 'center',
    padding: '3px 0',
    borderBottom: '1px solid rgba(0,0,0,0.05)',
    minHeight: '22px',
    cursor: 'pointer',
  },
  selectedRow: {
    display: 'flex',
    alignItems: 'center',
    padding: '3px 0',
    borderBottom: '1px solid rgba(0,0,0,0.05)',
    minHeight: '22px',
    cursor: 'pointer',
    backgroundColor: 'rgba(0,0,0,0.06)',
  },
  label: {
    fontWeight: 'bold',
    width: '50px',
    flexShrink: 0,
  },
  value: {
    flex: 1,
  },
};

export function WindowScreen() {
  const { calcState, graphState, dispatchGraph, expressionEngine } = useCalcContext();
  const [editingField, setEditingField] = useState<WindowField | null>(null);

  const fields = calcState.plotMode === 'parametric'
    ? PARAMETRIC_FIELDS
    : calcState.plotMode === 'polar'
    ? POLAR_FIELDS
    : FUNCTION_FIELDS;

  const handleSelect = (key: WindowField) => {
    if (editingField && editingField !== key) {
      // Save previous
      const val = parseFloat(calcState.inputBuffer);
      if (!isNaN(val)) {
        dispatchGraph({ type: 'SET_WINDOW', window: { [editingField]: val } });
      }
    }
    setEditingField(key);
  };

  const formatValue = (val: number): string => {
    return expressionEngine.format(val);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>WINDOW</div>
      {fields.map(({ key, label }) => (
        <div
          key={key}
          style={editingField === key ? styles.selectedRow : styles.row}
          onClick={() => handleSelect(key)}
        >
          <span style={styles.label}>{label}=</span>
          <span style={styles.value}>
            {editingField === key ? (
              <>{calcState.inputBuffer}<Cursor /></>
            ) : (
              formatValue(graphState.window[key])
            )}
          </span>
        </div>
      ))}
    </div>
  );
}
