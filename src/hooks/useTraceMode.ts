import { useCallback } from 'react';
import { useCalcContext } from '@/store/CalcContext';

export function useTraceMode() {
  const { graphState, dispatchGraph, expressionEngine } = useCalcContext();
  const { trace } = graphState;

  const moveTrace = useCallback((direction: 'left' | 'right') => {
    if (!trace.active) return;

    const step = (graphState.window.xMax - graphState.window.xMin) / 100;
    const newX = direction === 'left' ? trace.x - step : trace.x + step;
    const fn = graphState.functions[trace.functionIndex];
    if (!fn || !fn.expression) return;

    const y = expressionEngine.evaluateNumeric(fn.expression, { x: newX });
    dispatchGraph({ type: 'SET_TRACE', trace: { x: newX, y } });
  }, [trace, graphState, dispatchGraph, expressionEngine]);

  const switchFunction = useCallback((direction: 'up' | 'down') => {
    if (!trace.active) return;

    const activeFns = graphState.functions
      .map((f, i) => ({ ...f, index: i }))
      .filter(f => f.expression && f.enabled);

    if (activeFns.length === 0) return;

    const currentActiveIdx = activeFns.findIndex(f => f.index === trace.functionIndex);
    let newActiveIdx: number;

    if (direction === 'up') {
      newActiveIdx = Math.max(0, currentActiveIdx - 1);
    } else {
      newActiveIdx = Math.min(activeFns.length - 1, currentActiveIdx + 1);
    }

    const newFn = activeFns[newActiveIdx];
    const y = expressionEngine.evaluateNumeric(newFn.expression, { x: trace.x });
    dispatchGraph({ type: 'SET_TRACE', trace: { functionIndex: newFn.index, y } });
  }, [trace, graphState, dispatchGraph, expressionEngine]);

  const startTrace = useCallback(() => {
    const cx = (graphState.window.xMin + graphState.window.xMax) / 2;
    const firstFn = graphState.functions.find(f => f.expression && f.enabled);
    const firstIdx = graphState.functions.findIndex(f => f.expression && f.enabled);
    const y = firstFn ? expressionEngine.evaluateNumeric(firstFn.expression, { x: cx }) : 0;
    dispatchGraph({
      type: 'SET_TRACE',
      trace: { active: true, x: cx, y, functionIndex: Math.max(0, firstIdx) },
    });
  }, [graphState, dispatchGraph, expressionEngine]);

  const stopTrace = useCallback(() => {
    dispatchGraph({ type: 'SET_TRACE', trace: { active: false } });
  }, [dispatchGraph]);

  return { moveTrace, switchFunction, startTrace, stopTrace };
}
