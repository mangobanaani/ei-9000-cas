import { useRef, useEffect } from 'react';
import { useCalcContext } from '@/store/CalcContext';
import { Cursor } from '@/components/shared/Cursor';

const styles: Record<string, React.CSSProperties> = {
  container: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    padding: '4px 8px',
    fontFamily: 'var(--font-lcd)',
    fontSize: '14px',
    color: 'var(--lcd-text)',
    overflow: 'hidden',
  },
  history: {
    flex: 1,
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  historyEntry: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1px',
  },
  input: {
    textAlign: 'left' as const,
    opacity: 0.7,
    wordBreak: 'break-all' as const,
  },
  output: {
    textAlign: 'right' as const,
    fontWeight: 'bold',
    wordBreak: 'break-all' as const,
  },
  errorOutput: {
    textAlign: 'right' as const,
    fontWeight: 'bold',
    color: '#8b0000',
    wordBreak: 'break-all' as const,
  },
  inputLine: {
    display: 'flex',
    alignItems: 'center',
    minHeight: '18px',
    paddingTop: '2px',
    borderTop: '1px solid rgba(0,0,0,0.05)',
    wordBreak: 'break-all' as const,
  },
};

export function HomeScreen() {
  const { calcState } = useCalcContext();
  const historyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (historyRef.current) {
      historyRef.current.scrollTop = historyRef.current.scrollHeight;
    }
  }, [calcState.history]);

  return (
    <div style={styles.container}>
      <div style={styles.history} ref={historyRef}>
        {calcState.history.map((entry, i) => (
          <div key={i} style={styles.historyEntry}>
            <div style={styles.input}>{entry.input}</div>
            <div style={entry.isError ? styles.errorOutput : styles.output}>{entry.output}</div>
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
