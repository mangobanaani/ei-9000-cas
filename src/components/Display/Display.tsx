import { useCalcContext } from '@/store/CalcContext';
import { StatusBar } from './StatusBar';
import { HomeScreen } from './HomeScreen';
import { GraphScreen } from './GraphScreen';
import { TableScreen } from './TableScreen';
import { CASScreen } from './CASScreen';
import { YEditorScreen } from './YEditorScreen';
import { WindowScreen } from './WindowScreen';
import { MatrixEditor } from './MatrixEditor';
import styles from './Display.module.css';

function ScreenRouter() {
  const { calcState } = useCalcContext();

  switch (calcState.mode) {
    case 'home': return <HomeScreen />;
    case 'graph': return <GraphScreen />;
    case 'table': return <TableScreen />;
    case 'cas': return <CASScreen />;
    case 'yeditor': return <YEditorScreen />;
    case 'window': return <WindowScreen />;
    case 'matrix': return <MatrixEditor />;
    default: return <HomeScreen />;
  }
}

export function Display() {
  return (
    <div className={styles.display}>
      <StatusBar />
      <div className={styles.content}>
        <ScreenRouter />
      </div>
      <div className={styles.scanlines} />
    </div>
  );
}
