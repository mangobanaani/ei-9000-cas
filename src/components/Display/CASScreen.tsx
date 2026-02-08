import { useRef, useEffect } from 'react';
import { useCalcContext } from '@/store/CalcContext';
import { KaTeXDisplay } from '@/components/shared/KaTeXDisplay';
import { Cursor } from '@/components/shared/Cursor';

const styles: Record<string, React.CSSProperties> = {
  container: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    padding: '4px 8px',
    fontFamily: 'var(--font-lcd)',
    fontSize: '13px',
    color: 'var(--lcd-text)',
    overflow: 'hidden',
  },
  header: {
    fontSize: '10px',
    fontWeight: 'bold',
    textAlign: 'center' as const,
    padding: '2px 0 4px',
    borderBottom: '1px solid rgba(0,0,0,0.1)',
  },
  history: {
    flex: 1,
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    paddingTop: '4px',
  },
  entry: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  casInput: {
    opacity: 0.6,
    fontSize: '12px',
    wordBreak: 'break-all' as const,
  },
  casOutput: {
    textAlign: 'right' as const,
    padding: '2px 0',
  },
  errorText: {
    color: '#8b0000',
    textAlign: 'right' as const,
    fontSize: '11px',
  },
  inputLine: {
    display: 'flex',
    alignItems: 'center',
    minHeight: '18px',
    paddingTop: '4px',
    borderTop: '1px solid rgba(0,0,0,0.1)',
    wordBreak: 'break-all' as const,
  },
};

export function CASScreen() {
  const { calcState, casHistory } = useCalcContext();
  const historyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (historyRef.current) {
      historyRef.current.scrollTop = historyRef.current.scrollHeight;
    }
  }, [casHistory]);

  return (
    <div style={styles.container}>
      <div style={styles.header}>CAS MODE</div>
      <div style={styles.history} ref={historyRef}>
        {casHistory.map((entry, i) => (
          <div key={i} style={styles.entry}>
            <div style={styles.casInput}>{entry.input}</div>
            {entry.isError ? (
              <div style={styles.errorText}>{entry.output}</div>
            ) : (
              <div style={styles.casOutput}>
                <KaTeXDisplay latex={entry.latex} />
              </div>
            )}
          </div>
        ))}
      </div>
      <div style={styles.inputLine}>
        <span>{calcState.inputBuffer}</span>
        <Cursor />
      </div>
    </div>
  );
}
