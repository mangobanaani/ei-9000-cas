import { useCallback, useEffect } from 'react';
import { useCalcContext } from '@/store/CalcContext';
import type { KeyAction } from '@/types/keys';
import type { CalcMode, ModifierState } from '@/types/calculator';

export function useKeyHandler() {
  const {
    calcState,
    graphState,
    dispatchCalc,
    dispatchGraph,
    expressionEngine,
    casEngine,
    addCASEntry,
  } = useCalcContext();

  const saveYEditorSlot = useCallback((index: number) => {
    const buf = calcState.inputBuffer;
    if (calcState.plotMode === 'function') {
      dispatchGraph({ type: 'SET_FUNCTION', index, expression: buf });
    } else if (calcState.plotMode === 'parametric') {
      const fnIdx = Math.floor(index / 2);
      if (index % 2 === 0) {
        dispatchGraph({ type: 'SET_PARAMETRIC', index: fnIdx, xExpr: buf, yExpr: graphState.parametricFunctions[fnIdx]?.yExpression || '' });
      } else {
        dispatchGraph({ type: 'SET_PARAMETRIC', index: fnIdx, xExpr: graphState.parametricFunctions[fnIdx]?.xExpression || '', yExpr: buf });
      }
    } else {
      dispatchGraph({ type: 'SET_POLAR', index, expression: buf });
    }
  }, [calcState.inputBuffer, calcState.plotMode, graphState.parametricFunctions, dispatchGraph]);

  const loadYEditorSlot = useCallback((index: number) => {
    let expr = '';
    if (calcState.plotMode === 'function') {
      expr = graphState.functions[index]?.expression || '';
    } else if (calcState.plotMode === 'parametric') {
      const fnIdx = Math.floor(index / 2);
      expr = index % 2 === 0
        ? graphState.parametricFunctions[fnIdx]?.xExpression || ''
        : graphState.parametricFunctions[fnIdx]?.yExpression || '';
    } else {
      expr = graphState.polarFunctions[index]?.expression || '';
    }
    dispatchCalc({ type: 'SET_INPUT', input: expr });
    dispatchCalc({ type: 'SET_YEDITOR_INDEX', index });
  }, [calcState.plotMode, graphState.functions, graphState.parametricFunctions, graphState.polarFunctions, dispatchCalc]);

  const yEditorSlotCount = calcState.plotMode === 'function'
    ? graphState.functions.length
    : calcState.plotMode === 'parametric'
      ? graphState.parametricFunctions.length * 2
      : graphState.polarFunctions.length;

  const handleEvaluate = useCallback(async () => {
    if (calcState.mode === 'yeditor') {
      // Save current slot and move to next
      saveYEditorSlot(calcState.yEditorIndex);
      const nextIndex = Math.min(calcState.yEditorIndex + 1, yEditorSlotCount - 1);
      if (nextIndex !== calcState.yEditorIndex) {
        loadYEditorSlot(nextIndex);
      }
      return;
    }

    const input = calcState.inputBuffer.trim();
    if (!input) return;

    if (calcState.mode === 'cas') {
      try {
        const result = await casEngine.execute(input);
        addCASEntry({
          input,
          output: result.error || result.output,
          latex: result.error ? result.error : result.latex,
          isError: !!result.error,
        });
      } catch (e) {
        addCASEntry({
          input,
          output: (e as Error).message,
          latex: (e as Error).message,
          isError: true,
        });
      }
      dispatchCalc({ type: 'SET_INPUT', input: '' });
      return;
    }

    if (calcState.mode === 'window') {
      return;
    }

    try {
      expressionEngine.setAngleMode(calcState.angleMode);
      const result = expressionEngine.evaluate(input);
      dispatchCalc({ type: 'EVALUATE', result });
    } catch (e) {
      dispatchCalc({ type: 'EVALUATE', result: (e as Error).message, isError: true });
    }
  }, [calcState.inputBuffer, calcState.mode, calcState.angleMode, calcState.yEditorIndex, yEditorSlotCount, dispatchCalc, expressionEngine, casEngine, addCASEntry, saveYEditorSlot, loadYEditorSlot]);

  const handleCommand = useCallback((command: string) => {
    switch (command) {
      case 'enter':
        handleEvaluate();
        break;
      case 'delete':
        dispatchCalc({ type: 'DELETE_CHAR' });
        break;
      case 'clear':
        dispatchCalc({ type: 'CLEAR' });
        break;
      case 'left':
        if (calcState.mode === 'graph' && graphState.trace.active) {
          // Move trace left along function
          const step = (graphState.window.xMax - graphState.window.xMin) / 100;
          const newX = graphState.trace.x - step;
          const fn = graphState.functions[graphState.trace.functionIndex];
          if (fn && fn.expression) {
            const y = expressionEngine.evaluateNumeric(fn.expression, { x: newX });
            dispatchGraph({ type: 'SET_TRACE', trace: { x: newX, y } });
          }
        } else {
          dispatchCalc({ type: 'SET_CURSOR', pos: calcState.cursorPos - 1 });
        }
        break;
      case 'right':
        if (calcState.mode === 'graph' && graphState.trace.active) {
          // Move trace right along function
          const step = (graphState.window.xMax - graphState.window.xMin) / 100;
          const newX = graphState.trace.x + step;
          const fn = graphState.functions[graphState.trace.functionIndex];
          if (fn && fn.expression) {
            const y = expressionEngine.evaluateNumeric(fn.expression, { x: newX });
            dispatchGraph({ type: 'SET_TRACE', trace: { x: newX, y } });
          }
        } else {
          dispatchCalc({ type: 'SET_CURSOR', pos: calcState.cursorPos + 1 });
        }
        break;
      case 'up':
        if (calcState.mode === 'graph' && graphState.trace.active) {
          // Switch to previous function
          const newIdx = Math.max(0, graphState.trace.functionIndex - 1);
          const fn = graphState.functions[newIdx];
          if (fn && fn.expression) {
            const y = expressionEngine.evaluateNumeric(fn.expression, { x: graphState.trace.x });
            dispatchGraph({ type: 'SET_TRACE', trace: { functionIndex: newIdx, y } });
          }
        } else if (calcState.menuOpen) {
          dispatchCalc({ type: 'SET_MENU_INDEX', index: Math.max(0, calcState.menuIndex - 1) });
        } else if (calcState.mode === 'yeditor') {
          const prevIdx = Math.max(0, calcState.yEditorIndex - 1);
          if (prevIdx !== calcState.yEditorIndex) {
            saveYEditorSlot(calcState.yEditorIndex);
            loadYEditorSlot(prevIdx);
          }
        } else if (calcState.mode === 'home' || calcState.mode === 'cas') {
          dispatchCalc({ type: 'HISTORY_RECALL_UP' });
        }
        break;
      case 'down':
        if (calcState.mode === 'graph' && graphState.trace.active) {
          // Switch to next function
          const maxIdx = graphState.functions.filter(f => f.expression && f.enabled).length - 1;
          const newIdx = Math.min(maxIdx, graphState.trace.functionIndex + 1);
          const fn = graphState.functions[newIdx];
          if (fn && fn.expression) {
            const y = expressionEngine.evaluateNumeric(fn.expression, { x: graphState.trace.x });
            dispatchGraph({ type: 'SET_TRACE', trace: { functionIndex: newIdx, y } });
          }
        } else if (calcState.menuOpen) {
          dispatchCalc({ type: 'SET_MENU_INDEX', index: calcState.menuIndex + 1 });
        } else if (calcState.mode === 'yeditor') {
          const nextIdx = Math.min(yEditorSlotCount - 1, calcState.yEditorIndex + 1);
          if (nextIdx !== calcState.yEditorIndex) {
            saveYEditorSlot(calcState.yEditorIndex);
            loadYEditorSlot(nextIdx);
          }
        } else if (calcState.mode === 'home' || calcState.mode === 'cas') {
          dispatchCalc({ type: 'HISTORY_RECALL_DOWN' });
        }
        break;
      case 'trace':
        if (graphState.trace.active) {
          dispatchGraph({ type: 'SET_TRACE', trace: { active: false } });
        } else {
          // Start trace at center of window on first enabled function
          const cx = (graphState.window.xMin + graphState.window.xMax) / 2;
          const firstFn = graphState.functions.find(f => f.expression && f.enabled);
          const firstIdx = graphState.functions.findIndex(f => f.expression && f.enabled);
          const y = firstFn ? expressionEngine.evaluateNumeric(firstFn.expression, { x: cx }) : 0;
          dispatchGraph({ type: 'SET_TRACE', trace: { active: true, x: cx, y, functionIndex: Math.max(0, firstIdx) } });
          if (calcState.mode !== 'graph') {
            dispatchCalc({ type: 'SET_MODE', mode: 'graph' });
          }
        }
        break;
      case 'on':
        dispatchCalc({ type: 'SET_MODE', mode: 'home' });
        dispatchCalc({ type: 'CLOSE_MENU' });
        break;
      case 'entry':
        if (calcState.history.length > 0) {
          const last = calcState.history[calcState.history.length - 1];
          dispatchCalc({ type: 'SET_INPUT', input: last.input });
        }
        break;
    }
  }, [calcState, graphState, dispatchCalc, dispatchGraph, handleEvaluate, expressionEngine, saveYEditorSlot, loadYEditorSlot, yEditorSlotCount]);

  const handleAction = useCallback((action: KeyAction) => {
    switch (action.type) {
      case 'input':
        dispatchCalc({ type: 'INPUT_CHAR', char: action.value });
        break;
      case 'function':
        dispatchCalc({ type: 'INPUT_CHAR', char: action.value });
        break;
      case 'modifier':
        dispatchCalc({ type: 'SET_MODIFIER', modifier: action.modifier as ModifierState });
        break;
      case 'mode':
        dispatchCalc({ type: 'SET_MODE', mode: action.mode as CalcMode });
        break;
      case 'menu':
        dispatchCalc({ type: 'OPEN_MENU', menu: action.menu });
        break;
      case 'command':
        handleCommand(action.command);
        break;
    }
  }, [dispatchCalc, handleCommand]);

  // Physical keyboard mapping
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT') return;

      const key = e.key;

      if (key >= '0' && key <= '9') {
        handleAction({ type: 'input', value: key });
      } else if (key === '+') {
        handleAction({ type: 'input', value: '+' });
      } else if (key === '-') {
        handleAction({ type: 'input', value: '-' });
      } else if (key === '*') {
        handleAction({ type: 'input', value: '*' });
      } else if (key === '/') {
        e.preventDefault();
        handleAction({ type: 'input', value: '/' });
      } else if (key === '.') {
        handleAction({ type: 'input', value: '.' });
      } else if (key === '(') {
        handleAction({ type: 'input', value: '(' });
      } else if (key === ')') {
        handleAction({ type: 'input', value: ')' });
      } else if (key === ',') {
        handleAction({ type: 'input', value: ',' });
      } else if (key === '^') {
        handleAction({ type: 'input', value: '^' });
      } else if (key === 'Enter') {
        e.preventDefault();
        handleAction({ type: 'command', command: 'enter' });
      } else if (key === 'Backspace') {
        e.preventDefault();
        handleAction({ type: 'command', command: 'delete' });
      } else if (key === 'Escape') {
        handleAction({ type: 'command', command: 'clear' });
      } else if (key === 'ArrowLeft') {
        e.preventDefault();
        handleAction({ type: 'command', command: 'left' });
      } else if (key === 'ArrowRight') {
        e.preventDefault();
        handleAction({ type: 'command', command: 'right' });
      } else if (key === 'ArrowUp') {
        e.preventDefault();
        handleAction({ type: 'command', command: 'up' });
      } else if (key === 'ArrowDown') {
        e.preventDefault();
        handleAction({ type: 'command', command: 'down' });
      } else if (key === 'x' || key === 'X') {
        handleAction({ type: 'input', value: 'x' });
      } else if (key.length === 1 && /[a-wyzA-WYZ]/.test(key)) {
        handleAction({ type: 'input', value: key.toLowerCase() });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleAction]);

  return { handleAction };
}
