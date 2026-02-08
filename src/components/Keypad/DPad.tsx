import styles from './DPad.module.css';

interface Props {
  onDirection: (dir: 'up' | 'down' | 'left' | 'right') => void;
}

export function DPad({ onDirection }: Props) {
  return (
    <div className={styles.dpad}>
      <div className={styles.center} />
      <div className={`${styles.btn} ${styles.up}`} data-key-id="up" onClick={() => onDirection('up')}>▲</div>
      <div className={`${styles.btn} ${styles.down}`} data-key-id="down" onClick={() => onDirection('down')}>▼</div>
      <div className={`${styles.btn} ${styles.left}`} data-key-id="left" onClick={() => onDirection('left')}>◄</div>
      <div className={`${styles.btn} ${styles.right}`} data-key-id="right" onClick={() => onDirection('right')}>►</div>
    </div>
  );
}
