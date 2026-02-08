import { useState } from 'react';
import { useCalcContext } from '@/store/CalcContext';
import { Cursor } from '@/components/shared/Cursor';

const styles: Record<string, React.CSSProperties> = {
  container: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    padding: '4px 8px',
    fontFamily: 'var(--font-lcd)',
    fontSize: '12px',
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
  dimRow: {
    display: 'flex',
    gap: '8px',
    padding: '4px 0',
    alignItems: 'center',
    fontSize: '11px',
  },
  grid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    padding: '4px 0',
  },
  gridRow: {
    display: 'flex',
    gap: '2px',
  },
  cell: {
    border: '1px solid rgba(0,0,0,0.15)',
    padding: '2px 4px',
    minWidth: '40px',
    textAlign: 'center' as const,
    cursor: 'pointer',
    fontSize: '11px',
  },
  selectedCell: {
    border: '1px solid rgba(0,0,0,0.4)',
    padding: '2px 4px',
    minWidth: '40px',
    textAlign: 'center' as const,
    cursor: 'pointer',
    fontSize: '11px',
    backgroundColor: 'rgba(0,0,0,0.08)',
  },
};

export function MatrixEditor() {
  const { calcState, dispatchCalc } = useCalcContext();
  const [matrixName] = useState('A');
  const [selectedCell, setSelectedCell] = useState<[number, number]>([0, 0]);
  const matrix = calcState.matrices[matrixName] || [[0, 0], [0, 0]];

  const updateCell = (row: number, col: number, value: number) => {
    const newMatrix = matrix.map((r, ri) =>
      r.map((c, ci) => (ri === row && ci === col ? value : c))
    );
    dispatchCalc({ type: 'SET_MATRIX', name: matrixName, data: newMatrix });
  };

  const resizeMatrix = (rows: number, cols: number) => {
    const newMatrix: number[][] = [];
    for (let r = 0; r < rows; r++) {
      newMatrix[r] = [];
      for (let c = 0; c < cols; c++) {
        newMatrix[r][c] = matrix[r]?.[c] ?? 0;
      }
    }
    dispatchCalc({ type: 'SET_MATRIX', name: matrixName, data: newMatrix });
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>MATRIX [{matrixName}]</div>
      <div style={styles.dimRow}>
        <span>MATRIX [{matrixName}] {matrix.length} × {matrix[0]?.length || 0}</span>
        <button onClick={() => resizeMatrix(matrix.length + 1, matrix[0].length)} style={{ fontSize: '10px' }}>+Row</button>
        <button onClick={() => resizeMatrix(matrix.length, matrix[0].length + 1)} style={{ fontSize: '10px' }}>+Col</button>
      </div>
      <div style={styles.grid}>
        {matrix.map((row, ri) => (
          <div key={ri} style={styles.gridRow}>
            {row.map((val, ci) => (
              <div
                key={ci}
                style={selectedCell[0] === ri && selectedCell[1] === ci ? styles.selectedCell : styles.cell}
                onClick={() => setSelectedCell([ri, ci])}
              >
                {selectedCell[0] === ri && selectedCell[1] === ci ? (
                  <><Cursor /></>
                ) : (
                  val
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ fontSize: '10px', opacity: 0.6 }}>
        [{selectedCell[0]+1},{selectedCell[1]+1}]= {calcState.inputBuffer || matrix[selectedCell[0]]?.[selectedCell[1]] || 0}
      </div>
    </div>
  );
}
