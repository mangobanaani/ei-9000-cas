import { useMemo } from 'react';
import { useCalcContext } from '@/store/CalcContext';

const styles: Record<string, React.CSSProperties> = {
  container: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    fontFamily: 'var(--font-lcd)',
    fontSize: '11px',
    color: 'var(--lcd-text)',
    overflow: 'auto',
  },
  headerRow: {
    display: 'flex',
    borderBottom: '2px solid rgba(0,0,0,0.2)',
    fontWeight: 'bold',
    position: 'sticky' as const,
    top: 0,
    backgroundColor: 'var(--lcd-bg)',
  },
  headerCell: {
    flex: 1,
    padding: '3px 4px',
    textAlign: 'center' as const,
    borderRight: '1px solid rgba(0,0,0,0.1)',
  },
  row: {
    display: 'flex',
    borderBottom: '1px solid rgba(0,0,0,0.05)',
  },
  cell: {
    flex: 1,
    padding: '2px 4px',
    textAlign: 'right' as const,
    borderRight: '1px solid rgba(0,0,0,0.05)',
    fontSize: '10px',
    overflow: 'hidden',
    whiteSpace: 'nowrap' as const,
    textOverflow: 'ellipsis',
  },
  xCell: {
    flex: 1,
    padding: '2px 4px',
    textAlign: 'center' as const,
    borderRight: '1px solid rgba(0,0,0,0.1)',
    fontWeight: 'bold',
    fontSize: '10px',
  },
};

export function TableScreen() {
  const { graphState, expressionEngine } = useCalcContext();
  const { tblStart, tblStep } = graphState.table;

  const activeFunctions = graphState.functions.filter(f => f.expression && f.enabled);
  const expressionKeys = activeFunctions.map(f => f.expression).join(',');
  const compiledFns = useMemo(
    () => activeFunctions.map(f => ({
      id: f.id,
      fn: expressionEngine.compileFn(f.expression),
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [expressionKeys]
  );

  const rows = useMemo(() => {
    const result = [];
    for (let i = 0; i < 25; i++) {
      const x = tblStart + i * tblStep;
      const values = compiledFns.map(({ fn }) => {
        const y = fn(x);
        return isFinite(y) ? y.toFixed(4) : 'ERR';
      });
      result.push({ x, values });
    }
    return result;
  }, [tblStart, tblStep, compiledFns]);

  return (
    <div style={styles.container}>
      <div style={styles.headerRow}>
        <div style={styles.headerCell}>X</div>
        {activeFunctions.map(f => (
          <div key={f.id} style={styles.headerCell}>{f.id}</div>
        ))}
        {activeFunctions.length === 0 && <div style={styles.headerCell}>Y1</div>}
      </div>
      {rows.map((row, i) => (
        <div key={i} style={styles.row}>
          <div style={styles.xCell}>{row.x}</div>
          {row.values.map((v, j) => (
            <div key={j} style={styles.cell}>{v}</div>
          ))}
          {activeFunctions.length === 0 && <div style={styles.cell}>-</div>}
        </div>
      ))}
    </div>
  );
}
