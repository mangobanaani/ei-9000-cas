import { useEffect, useState, useRef } from 'react';
import { useCalcContext } from '@/store/CalcContext';
import { CalculatorBody } from './CalculatorBody';
import { Display } from '@/components/Display/Display';
import { Keypad } from '@/components/Keypad/Keypad';
import { MenuOverlay } from '@/components/Menu/MenuOverlay';
import styles from './Calculator.module.css';
import calcBodyStyles from './CalculatorBody.module.css';

export function Calculator() {
  const { calcState } = useCalcContext();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      const calcHeight = 780;
      const calcWidth = 400;
      const vh = window.innerHeight - 40;
      const vw = window.innerWidth - 40;
      const s = Math.min(vh / calcHeight, vw / calcWidth, 1);
      setScale(Math.max(0.4, s));
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <div style={{ transform: `scale(${scale})`, transformOrigin: 'center center' }}>
        <CalculatorBody>
          <div className={calcBodyStyles.displayFrame} style={{ position: 'relative' }}>
            <Display />
            {calcState.menuOpen && (
              <div className={styles.menuLayer}>
                <MenuOverlay />
              </div>
            )}
          </div>
          <Keypad />
        </CalculatorBody>
      </div>
    </div>
  );
}
