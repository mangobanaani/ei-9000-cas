import type { CalcState, CalcAction } from '@/types/calculator';

export const initialCalcState: CalcState = {
  mode: 'home',
  plotMode: 'function',
  angleMode: 'rad',
  modifier: 'none',
  inputBuffer: '',
  cursorPos: 0,
  history: [],
  menuOpen: null,
  menuIndex: 0,
  menuTab: 0,
  matrices: {
    A: [[0, 0], [0, 0]],
    B: [[0, 0], [0, 0]],
    C: [[0, 0], [0, 0]],
  },
  floatPrecision: 10,
  historyRecallIndex: -1,
  savedInput: '',
  yEditorIndex: 0,
};

export function calcReducer(state: CalcState, action: CalcAction): CalcState {
  switch (action.type) {
    case 'INPUT_CHAR': {
      const before = state.inputBuffer.slice(0, state.cursorPos);
      const after = state.inputBuffer.slice(state.cursorPos);
      return {
        ...state,
        inputBuffer: before + action.char + after,
        cursorPos: state.cursorPos + action.char.length,
        modifier: 'none',
        historyRecallIndex: -1,
        savedInput: '',
      };
    }
    case 'DELETE_CHAR': {
      if (state.cursorPos === 0) return state;
      const before = state.inputBuffer.slice(0, state.cursorPos - 1);
      const after = state.inputBuffer.slice(state.cursorPos);
      return {
        ...state,
        inputBuffer: before + after,
        cursorPos: state.cursorPos - 1,
      };
    }
    case 'CLEAR':
      if (state.inputBuffer.length > 0) {
        return { ...state, inputBuffer: '', cursorPos: 0 };
      }
      return { ...state, history: [], inputBuffer: '', cursorPos: 0 };
    case 'EVALUATE':
      return {
        ...state,
        history: [
          ...state.history,
          { input: state.inputBuffer, output: action.result, isError: action.isError },
        ],
        inputBuffer: '',
        cursorPos: 0,
        historyRecallIndex: -1,
        savedInput: '',
      };
    case 'SET_MODE':
      return { ...state, mode: action.mode, menuOpen: null };
    case 'SET_MODIFIER':
      return { ...state, modifier: state.modifier === action.modifier ? 'none' : action.modifier as CalcState['modifier'] };
    case 'SET_ANGLE_MODE':
      return { ...state, angleMode: action.angleMode };
    case 'SET_PLOT_MODE':
      return { ...state, plotMode: action.plotMode };
    case 'SET_INPUT':
      return { ...state, inputBuffer: action.input, cursorPos: action.input.length };
    case 'SET_CURSOR':
      return { ...state, cursorPos: Math.max(0, Math.min(action.pos, state.inputBuffer.length)) };
    case 'OPEN_MENU':
      return { ...state, menuOpen: action.menu, menuIndex: 0, menuTab: 0 };
    case 'CLOSE_MENU':
      return { ...state, menuOpen: null };
    case 'SET_MENU_INDEX':
      return { ...state, menuIndex: action.index };
    case 'SET_MENU_TAB':
      return { ...state, menuTab: action.tab };
    case 'SET_MATRIX':
      return { ...state, matrices: { ...state.matrices, [action.name]: action.data } };
    case 'SET_FLOAT_PRECISION':
      return { ...state, floatPrecision: action.precision };
    case 'SET_YEDITOR_INDEX':
      return { ...state, yEditorIndex: action.index };
    case 'HISTORY_RECALL_UP': {
      if (state.history.length === 0) return state;
      const newIndex = state.historyRecallIndex === -1
        ? state.history.length - 1
        : Math.max(0, state.historyRecallIndex - 1);
      const saved = state.historyRecallIndex === -1 ? state.inputBuffer : state.savedInput;
      const recalled = state.history[newIndex].input;
      return {
        ...state,
        historyRecallIndex: newIndex,
        savedInput: saved,
        inputBuffer: recalled,
        cursorPos: recalled.length,
      };
    }
    case 'HISTORY_RECALL_DOWN': {
      if (state.historyRecallIndex === -1) return state;
      const newIndex = state.historyRecallIndex + 1;
      if (newIndex >= state.history.length) {
        // Back to the user's original input
        return {
          ...state,
          historyRecallIndex: -1,
          inputBuffer: state.savedInput,
          cursorPos: state.savedInput.length,
          savedInput: '',
        };
      }
      const recalled = state.history[newIndex].input;
      return {
        ...state,
        historyRecallIndex: newIndex,
        inputBuffer: recalled,
        cursorPos: recalled.length,
      };
    }
    default:
      return state;
  }
}
