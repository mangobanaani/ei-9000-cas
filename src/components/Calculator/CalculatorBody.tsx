import type { ReactNode } from 'react';
import styles from './CalculatorBody.module.css';

interface Props {
  children: ReactNode;
}

export function CalculatorBody({ children }: Props) {
  return (
    <div className={styles.body}>
      <div className={styles.bezel} />
      <div className={styles.brand}>Espoo Instruments</div>
      <div className={styles.modelName}>EI-9000 PLUS CE CAS</div>
      {children}
    </div>
  );
}
