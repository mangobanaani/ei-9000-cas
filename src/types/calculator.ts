export type CalcMode = 'home' | 'graph' | 'table' | 'cas' | 'yeditor' | 'window' | 'matrix';

export type PlotMode = 'function' | 'parametric' | 'polar';

export type AngleMode = 'rad' | 'deg';

export type ModifierState = 'none' | '2nd' | 'alpha';

export interface HistoryEntry {
  input: string;
  output: string;
  isError?: boolean;
}

export interface CalcState {
  mode: CalcMode;
  plotMode: PlotMode;
  angleMode: AngleMode;
  modifier: ModifierState;
  inputBuffer: string;
  cursorPos: number;
  history: HistoryEntry[];
  menuOpen: string | null;
  menuIndex: number;
  menuTab: number;
  matrices: Record<string, number[][]>;
  floatPrecision: number;
  historyRecallIndex: number; // -1 = not browsing, 0+ = index into history
  savedInput: string; // input saved before history browsing began
  yEditorIndex: number; // which Y= slot is being edited
}

export type CalcAction =
  | { type: 'INPUT_CHAR'; char: string }
  | { type: 'DELETE_CHAR' }
  | { type: 'CLEAR' }
  | { type: 'EVALUATE'; result: string; isError?: boolean }
  | { type: 'SET_MODE'; mode: CalcMode }
  | { type: 'SET_MODIFIER'; modifier: ModifierState }
  | { type: 'SET_ANGLE_MODE'; angleMode: AngleMode }
  | { type: 'SET_PLOT_MODE'; plotMode: PlotMode }
  | { type: 'SET_INPUT'; input: string }
  | { type: 'SET_CURSOR'; pos: number }
  | { type: 'OPEN_MENU'; menu: string }
  | { type: 'CLOSE_MENU' }
  | { type: 'SET_MENU_INDEX'; index: number }
  | { type: 'SET_MENU_TAB'; tab: number }
  | { type: 'SET_MATRIX'; name: string; data: number[][] }
  | { type: 'SET_FLOAT_PRECISION'; precision: number }
  | { type: 'HISTORY_RECALL_UP' }
  | { type: 'HISTORY_RECALL_DOWN' }
  | { type: 'SET_YEDITOR_INDEX'; index: number };
