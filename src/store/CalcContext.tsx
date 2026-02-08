import { createContext, useContext, useReducer, useRef, useMemo, type ReactNode } from 'react';
import type { CalcState, CalcAction } from '@/types/calculator';
import type { GraphState, GraphAction } from '@/types/graph';
import type { CASHistoryEntry } from '@/types/cas';
import { calcReducer, initialCalcState } from './calcReducer';
import { graphReducer, initialGraphState } from './graphReducer';
import { ExpressionEngine } from '@/engine/ExpressionEngine';
import { CASEngine } from '@/engine/CASEngine';
import { GraphEngine } from '@/engine/GraphEngine';
import { MatrixEngine } from '@/engine/MatrixEngine';
import { useState } from 'react';

interface CalcContextValue {
  calcState: CalcState;
  graphState: GraphState;
  casHistory: CASHistoryEntry[];
  dispatchCalc: React.Dispatch<CalcAction>;
  dispatchGraph: React.Dispatch<GraphAction>;
  addCASEntry: (entry: CASHistoryEntry) => void;
  expressionEngine: ExpressionEngine;
  casEngine: CASEngine;
  graphEngine: GraphEngine;
  matrixEngine: MatrixEngine;
}

const CalcContext = createContext<CalcContextValue | null>(null);

export function CalcProvider({ children }: { children: ReactNode }) {
  const [calcState, dispatchCalc] = useReducer(calcReducer, initialCalcState);
  const [graphState, dispatchGraph] = useReducer(graphReducer, initialGraphState);
  const [casHistory, setCasHistory] = useState<CASHistoryEntry[]>([]);

  const expressionEngineRef = useRef(new ExpressionEngine());
  const casEngineRef = useRef(new CASEngine());
  const graphEngineRef = useRef(new GraphEngine(expressionEngineRef.current));
  const matrixEngineRef = useRef(new MatrixEngine());

  const addCASEntry = (entry: CASHistoryEntry) => {
    setCasHistory(prev => [...prev, entry]);
  };

  const value = useMemo(
    () => ({
      calcState,
      graphState,
      casHistory,
      dispatchCalc,
      dispatchGraph,
      addCASEntry,
      expressionEngine: expressionEngineRef.current,
      casEngine: casEngineRef.current,
      graphEngine: graphEngineRef.current,
      matrixEngine: matrixEngineRef.current,
    }),
    [calcState, graphState, casHistory]
  );

  return <CalcContext.Provider value={value}>{children}</CalcContext.Provider>;
}

export function useCalcContext() {
  const ctx = useContext(CalcContext);
  if (!ctx) throw new Error('useCalcContext must be used within CalcProvider');
  return ctx;
}
