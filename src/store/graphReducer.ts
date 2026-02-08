import type { GraphState, GraphAction } from '@/types/graph';
import { DEFAULT_WINDOW } from '@/constants/defaultWindow';
import { GRAPH_COLORS } from '@/constants/colors';

export const initialGraphState: GraphState = {
  functions: Array.from({ length: 10 }, (_, i) => ({
    id: `Y${i + 1}`,
    expression: '',
    enabled: true,
    color: GRAPH_COLORS[i],
    style: 'solid' as const,
  })),
  parametricFunctions: Array.from({ length: 6 }, (_, i) => ({
    id: `P${i + 1}`,
    xExpression: '',
    yExpression: '',
    enabled: true,
    color: GRAPH_COLORS[i],
  })),
  polarFunctions: Array.from({ length: 6 }, (_, i) => ({
    id: `r${i + 1}`,
    expression: '',
    enabled: true,
    color: GRAPH_COLORS[i],
  })),
  window: { ...DEFAULT_WINDOW },
  trace: {
    active: false,
    functionIndex: 0,
    x: 0,
    y: 0,
    step: 0.1,
  },
  table: {
    tblStart: -5,
    tblStep: 1,
  },
};

export function graphReducer(state: GraphState, action: GraphAction): GraphState {
  switch (action.type) {
    case 'SET_FUNCTION': {
      const functions = [...state.functions];
      functions[action.index] = { ...functions[action.index], expression: action.expression };
      return { ...state, functions };
    }
    case 'TOGGLE_FUNCTION': {
      const functions = [...state.functions];
      functions[action.index] = { ...functions[action.index], enabled: !functions[action.index].enabled };
      return { ...state, functions };
    }
    case 'SET_FUNCTION_COLOR': {
      const functions = [...state.functions];
      functions[action.index] = { ...functions[action.index], color: action.color };
      return { ...state, functions };
    }
    case 'SET_WINDOW':
      return { ...state, window: { ...state.window, ...action.window } };
    case 'ZOOM': {
      const { factor, centerX, centerY } = action;
      const w = state.window;
      const cx = centerX ?? (w.xMin + w.xMax) / 2;
      const cy = centerY ?? (w.yMin + w.yMax) / 2;
      const xRange = (w.xMax - w.xMin) * factor;
      const yRange = (w.yMax - w.yMin) * factor;
      return {
        ...state,
        window: {
          ...w,
          xMin: cx - xRange / 2,
          xMax: cx + xRange / 2,
          yMin: cy - yRange / 2,
          yMax: cy + yRange / 2,
        },
      };
    }
    case 'PAN': {
      const w = state.window;
      return {
        ...state,
        window: {
          ...w,
          xMin: w.xMin + action.dx,
          xMax: w.xMax + action.dx,
          yMin: w.yMin + action.dy,
          yMax: w.yMax + action.dy,
        },
      };
    }
    case 'SET_TRACE':
      return { ...state, trace: { ...state.trace, ...action.trace } };
    case 'SET_TABLE':
      return { ...state, table: { ...state.table, ...action.table } };
    case 'SET_PARAMETRIC': {
      const parametricFunctions = [...state.parametricFunctions];
      parametricFunctions[action.index] = {
        ...parametricFunctions[action.index],
        xExpression: action.xExpr,
        yExpression: action.yExpr,
      };
      return { ...state, parametricFunctions };
    }
    case 'TOGGLE_PARAMETRIC': {
      const parametricFunctions = [...state.parametricFunctions];
      parametricFunctions[action.index] = {
        ...parametricFunctions[action.index],
        enabled: !parametricFunctions[action.index].enabled,
      };
      return { ...state, parametricFunctions };
    }
    case 'SET_POLAR': {
      const polarFunctions = [...state.polarFunctions];
      polarFunctions[action.index] = {
        ...polarFunctions[action.index],
        expression: action.expression,
      };
      return { ...state, polarFunctions };
    }
    case 'TOGGLE_POLAR': {
      const polarFunctions = [...state.polarFunctions];
      polarFunctions[action.index] = {
        ...polarFunctions[action.index],
        enabled: !polarFunctions[action.index].enabled,
      };
      return { ...state, polarFunctions };
    }
    default:
      return state;
  }
}
