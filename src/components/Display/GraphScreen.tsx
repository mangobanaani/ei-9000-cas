import { GraphCanvas } from '@/components/Graph/GraphCanvas';
import { GraphOverlay } from '@/components/Graph/GraphOverlay';

const styles: Record<string, React.CSSProperties> = {
  container: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
  },
};

export function GraphScreen() {
  return (
    <div style={styles.container}>
      <GraphCanvas />
      <GraphOverlay />
    </div>
  );
}
