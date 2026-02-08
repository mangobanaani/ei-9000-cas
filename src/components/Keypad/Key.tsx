import type { KeyDefinition, KeyAction } from '@/types/keys';
import styles from './Key.module.css';

interface Props {
  keyDef: KeyDefinition;
  onAction: (action: KeyAction) => void;
  modifier: string;
}

export function Key({ keyDef, onAction, modifier }: Props) {
  const handleClick = () => {
    if (modifier === '2nd' && keyDef.secondAction) {
      onAction(keyDef.secondAction);
    } else if (modifier === 'alpha' && keyDef.alphaAction) {
      onAction(keyDef.alphaAction);
    } else {
      onAction(keyDef.primaryAction);
    }
  };

  const colorClass = styles[keyDef.color] || styles.dark;

  return (
    <div className={styles.keyWrapper}>
      <div className={styles.labels}>
        {keyDef.secondLabel && <span className={styles.secondLabel}>{keyDef.secondLabel}</span>}
        {keyDef.alphaLabel && <span className={styles.alphaLabel}>{keyDef.alphaLabel}</span>}
      </div>
      <div
        className={`${styles.key} ${colorClass} ${keyDef.wide ? styles.wide : ''}`}
        data-key-id={keyDef.id}
        onClick={handleClick}
      >
        {keyDef.primary}
      </div>
    </div>
  );
}
