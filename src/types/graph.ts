export interface GraphFunction {
  id: string;
  expression: string;
  enabled: boolean;
  color: string;
  style: 'solid' | 'dashed' | 'dotted';
}

export interface ParametricFunction {
  id: string;
  xExpression: string;
  yExpression: string;
  enabled: boolean;
  color: string;
}

export interface PolarFunction {
  id: string;
  expression: string;
  enabled: boolean;
  color: string;
}

export interface ViewWindow {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  xScl: number;
  yScl: number;
  tMin: number;
  tMax: number;
  tStep: number;
  thetaMin: number;
  thetaMax: number;
  thetaStep: number;
}

export interface TraceState {
  active: boolean;
  functionIndex: number;
  x: number;
  y: number;
  step: number;
}

export interface TableState {
  tblStart: number;
  tblStep: number;
}

export interface GraphState {
  functions: GraphFunction[];
  parametricFunctions: ParametricFunction[];
  polarFunctions: PolarFunction[];
  window: ViewWindow;
  trace: TraceState;
  table: TableState;
}

export type GraphAction =
  | { type: 'SET_FUNCTION'; index: number; expression: string }
  | { type: 'TOGGLE_FUNCTION'; index: number }
  | { type: 'SET_FUNCTION_COLOR'; index: number; color: string }
  | { type: 'SET_WINDOW'; window: Partial<ViewWindow> }
  | { type: 'ZOOM'; factor: number; centerX?: number; centerY?: number }
  | { type: 'PAN'; dx: number; dy: number }
  | { type: 'SET_TRACE'; trace: Partial<TraceState> }
  | { type: 'SET_TABLE'; table: Partial<TableState> }
  | { type: 'SET_PARAMETRIC'; index: number; xExpr: string; yExpr: string }
  | { type: 'TOGGLE_PARAMETRIC'; index: number }
  | { type: 'SET_POLAR'; index: number; expression: string }
  | { type: 'TOGGLE_POLAR'; index: number };
