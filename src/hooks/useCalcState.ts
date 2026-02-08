import { useCalcContext } from '@/store/CalcContext';

export function useCalcState() {
  const ctx = useCalcContext();
  return {
    ...ctx.calcState,
    dispatch: ctx.dispatchCalc,
  };
}
