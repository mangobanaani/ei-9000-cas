import { useCalcContext } from '@/store/CalcContext';
import { Key } from './Key';
import { DPad } from './DPad';
import { KEY_ROWS } from '@/constants/keyDefinitions';
import type { KeyAction } from '@/types/keys';
import { useKeyHandler } from '@/hooks/useKeyHandler';
import styles from './Keypad.module.css';

export function Keypad() {
  const { calcState, dispatchCalc, dispatchGraph, expressionEngine, casEngine, addCASEntry, graphState } = useCalcContext();
  const { handleAction } = useKeyHandler();

  const onAction = (action: KeyAction) => {
    handleAction(action);
  };

  const onDirection = (dir: 'up' | 'down' | 'left' | 'right') => {
    handleAction({ type: 'command', command: dir });
  };

  return (
    <div className={styles.keypad}>
      {/* Row 1: Graph keys */}
      <div className={styles.row}>
        {KEY_ROWS[0].map(k => (
          <Key key={k.id} keyDef={k} onAction={onAction} modifier={calcState.modifier} />
        ))}
      </div>

      {/* Row 2: 2nd, MODE, DEL, ALPHA, X,T,θ,n, STAT + D-Pad */}
      <div className={styles.topSection}>
        <div className={styles.navSection}>
          <div className={styles.row}>
            {KEY_ROWS[1].slice(0, 3).map(k => (
              <Key key={k.id} keyDef={k} onAction={onAction} modifier={calcState.modifier} />
            ))}
          </div>
          <div className={styles.row}>
            {KEY_ROWS[1].slice(3).map(k => (
              <Key key={k.id} keyDef={k} onAction={onAction} modifier={calcState.modifier} />
            ))}
          </div>
        </div>
        <DPad onDirection={onDirection} />
      </div>

      {/* Remaining rows */}
      {KEY_ROWS.slice(2).map((row, i) => (
        <div key={i + 2} className={styles.row}>
          {row.map(k => (
            <Key key={k.id} keyDef={k} onAction={onAction} modifier={calcState.modifier} />
          ))}
        </div>
      ))}
    </div>
  );
}
