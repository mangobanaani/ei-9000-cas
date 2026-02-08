import { useState } from 'react';
import { useCalcContext } from '@/store/CalcContext';
import styles from './MenuOverlay.module.css';

const TABS = ['MATH', 'NUM', 'CPX', 'PRB', 'CAS'];

const MATH_ITEMS = [
  { label: '►Frac', action: 'frac(' },
  { label: '►Dec', action: 'dec(' },
  { label: '³', action: '^3' },
  { label: '³√(', action: 'cbrt(' },
  { label: 'ˣ√', action: 'nthRoot(' },
  { label: 'fMin(', action: 'fMin(' },
  { label: 'fMax(', action: 'fMax(' },
  { label: 'nDeriv(', action: 'nDeriv(' },
  { label: 'fnInt(', action: 'fnInt(' },
  { label: 'summation Σ(', action: 'sum(' },
];

const NUM_ITEMS = [
  { label: 'abs(', action: 'abs(' },
  { label: 'round(', action: 'round(' },
  { label: 'iPart(', action: 'floor(' },
  { label: 'fPart(', action: 'fPart(' },
  { label: 'int(', action: 'floor(' },
  { label: 'min(', action: 'min(' },
  { label: 'max(', action: 'max(' },
  { label: 'lcm(', action: 'lcm(' },
  { label: 'gcd(', action: 'gcd(' },
];

const CPX_ITEMS = [
  { label: 'conj(', action: 'conj(' },
  { label: 'real(', action: 're(' },
  { label: 'imag(', action: 'im(' },
  { label: 'abs(', action: 'abs(' },
  { label: 'angle(', action: 'arg(' },
];

const PRB_ITEMS = [
  { label: 'nPr', action: 'permutations(' },
  { label: 'nCr', action: 'combinations(' },
  { label: '!', action: '!' },
  { label: 'randInt(', action: 'randomInt(' },
  { label: 'rand', action: 'random()' },
];

const CAS_ITEMS = [
  { label: 'solve(', action: 'solve(' },
  { label: 'diff(', action: 'diff(' },
  { label: 'integral(', action: 'integral(' },
  { label: 'factor(', action: 'factor(' },
  { label: 'expand(', action: 'expand(' },
  { label: 'simplify(', action: 'simplify(' },
  { label: 'taylor(', action: 'taylor(' },
  { label: 'laplace(', action: 'laplace(' },
  { label: 'eigenval(', action: 'eigenval(' },
  { label: 'det(', action: 'det(' },
];

const TAB_ITEMS = [MATH_ITEMS, NUM_ITEMS, CPX_ITEMS, PRB_ITEMS, CAS_ITEMS];

export function MathMenu() {
  const { calcState, dispatchCalc } = useCalcContext();
  const [tabIndex, setTabIndex] = useState(calcState.menuTab);

  const items = TAB_ITEMS[tabIndex] || MATH_ITEMS;

  const handleSelect = (action: string) => {
    // If CAS tab selected, switch to CAS mode
    if (tabIndex === 4) {
      dispatchCalc({ type: 'SET_MODE', mode: 'cas' });
    }
    dispatchCalc({ type: 'INPUT_CHAR', char: action });
    dispatchCalc({ type: 'CLOSE_MENU' });
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.tabs}>
        {TABS.map((tab, i) => (
          <div
            key={tab}
            className={`${styles.tab} ${i === tabIndex ? styles.activeTab : ''}`}
            onClick={() => setTabIndex(i)}
          >
            {tab}
          </div>
        ))}
      </div>
      <div className={styles.items}>
        {items.map((item, i) => (
          <div
            key={i}
            className={`${styles.item} ${calcState.menuIndex === i ? styles.selectedItem : ''}`}
            onClick={() => handleSelect(item.action)}
          >
            <span className={styles.itemNumber}>{i + 1}:</span>
            <span className={styles.itemLabel}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
