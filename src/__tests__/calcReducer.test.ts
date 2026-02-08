import { describe, it, expect } from 'vitest';
import { calcReducer, initialCalcState } from '@/store/calcReducer';
import type { CalcState } from '@/types/calculator';

function state(overrides: Partial<CalcState> = {}): CalcState {
  return { ...initialCalcState, ...overrides };
}

describe('calcReducer', () => {
  describe('INPUT_CHAR', () => {
    it('appends character at cursor position', () => {
      const s = calcReducer(state(), { type: 'INPUT_CHAR', char: '5' });
      expect(s.inputBuffer).toBe('5');
      expect(s.cursorPos).toBe(1);
    });

    it('inserts at cursor mid-buffer', () => {
      const s = state({ inputBuffer: 'ab', cursorPos: 1 });
      const next = calcReducer(s, { type: 'INPUT_CHAR', char: 'X' });
      expect(next.inputBuffer).toBe('aXb');
      expect(next.cursorPos).toBe(2);
    });

    it('resets history recall index', () => {
      const s = state({ historyRecallIndex: 2, savedInput: 'old' });
      const next = calcReducer(s, { type: 'INPUT_CHAR', char: '1' });
      expect(next.historyRecallIndex).toBe(-1);
      expect(next.savedInput).toBe('');
    });

    it('clears modifier', () => {
      const s = state({ modifier: '2nd' });
      const next = calcReducer(s, { type: 'INPUT_CHAR', char: '1' });
      expect(next.modifier).toBe('none');
    });
  });

  describe('DELETE_CHAR', () => {
    it('removes character before cursor', () => {
      const s = state({ inputBuffer: '12', cursorPos: 2 });
      const next = calcReducer(s, { type: 'DELETE_CHAR' });
      expect(next.inputBuffer).toBe('1');
      expect(next.cursorPos).toBe(1);
    });

    it('does nothing at position 0', () => {
      const s = state({ inputBuffer: '12', cursorPos: 0 });
      const next = calcReducer(s, { type: 'DELETE_CHAR' });
      expect(next.inputBuffer).toBe('12');
    });
  });

  describe('CLEAR', () => {
    it('clears input buffer first', () => {
      const s = state({
        inputBuffer: '123',
        history: [{ input: '1+1', output: '2' }],
      });
      const next = calcReducer(s, { type: 'CLEAR' });
      expect(next.inputBuffer).toBe('');
      expect(next.history).toHaveLength(1);
    });

    it('clears history if input is already empty', () => {
      const s = state({
        inputBuffer: '',
        history: [{ input: '1+1', output: '2' }],
      });
      const next = calcReducer(s, { type: 'CLEAR' });
      expect(next.history).toHaveLength(0);
    });
  });

  describe('EVALUATE', () => {
    it('adds to history and clears input', () => {
      const s = state({ inputBuffer: '2+3' });
      const next = calcReducer(s, { type: 'EVALUATE', result: '5' });
      expect(next.history).toHaveLength(1);
      expect(next.history[0]).toEqual({ input: '2+3', output: '5', isError: undefined });
      expect(next.inputBuffer).toBe('');
      expect(next.cursorPos).toBe(0);
    });

    it('stores error flag', () => {
      const s = state({ inputBuffer: 'bad' });
      const next = calcReducer(s, { type: 'EVALUATE', result: 'ERR', isError: true });
      expect(next.history[0].isError).toBe(true);
    });

    it('resets history recall', () => {
      const s = state({ inputBuffer: '1', historyRecallIndex: 0, savedInput: 'x' });
      const next = calcReducer(s, { type: 'EVALUATE', result: '1' });
      expect(next.historyRecallIndex).toBe(-1);
      expect(next.savedInput).toBe('');
    });
  });

  describe('SET_MODE', () => {
    it('changes mode and closes menu', () => {
      const s = state({ mode: 'home', menuOpen: 'math' });
      const next = calcReducer(s, { type: 'SET_MODE', mode: 'graph' });
      expect(next.mode).toBe('graph');
      expect(next.menuOpen).toBeNull();
    });
  });

  describe('SET_MODIFIER', () => {
    it('toggles modifier on', () => {
      const next = calcReducer(state(), { type: 'SET_MODIFIER', modifier: '2nd' });
      expect(next.modifier).toBe('2nd');
    });

    it('toggles modifier off when same', () => {
      const s = state({ modifier: '2nd' });
      const next = calcReducer(s, { type: 'SET_MODIFIER', modifier: '2nd' });
      expect(next.modifier).toBe('none');
    });
  });

  describe('SET_CURSOR', () => {
    it('clamps to valid range', () => {
      const s = state({ inputBuffer: 'abc', cursorPos: 1 });
      expect(calcReducer(s, { type: 'SET_CURSOR', pos: -5 }).cursorPos).toBe(0);
      expect(calcReducer(s, { type: 'SET_CURSOR', pos: 99 }).cursorPos).toBe(3);
      expect(calcReducer(s, { type: 'SET_CURSOR', pos: 2 }).cursorPos).toBe(2);
    });
  });

  describe('SET_INPUT', () => {
    it('sets input and moves cursor to end', () => {
      const next = calcReducer(state(), { type: 'SET_INPUT', input: 'hello' });
      expect(next.inputBuffer).toBe('hello');
      expect(next.cursorPos).toBe(5);
    });
  });

  describe('OPEN_MENU / CLOSE_MENU', () => {
    it('opens menu and resets index', () => {
      const next = calcReducer(state(), { type: 'OPEN_MENU', menu: 'math' });
      expect(next.menuOpen).toBe('math');
      expect(next.menuIndex).toBe(0);
    });

    it('closes menu', () => {
      const s = state({ menuOpen: 'math' });
      const next = calcReducer(s, { type: 'CLOSE_MENU' });
      expect(next.menuOpen).toBeNull();
    });
  });

  describe('SET_MATRIX', () => {
    it('updates named matrix', () => {
      const data = [[1, 2], [3, 4]];
      const next = calcReducer(state(), { type: 'SET_MATRIX', name: 'A', data });
      expect(next.matrices.A).toEqual(data);
    });
  });

  describe('SET_ANGLE_MODE', () => {
    it('sets angle mode to deg', () => {
      const next = calcReducer(state(), { type: 'SET_ANGLE_MODE', angleMode: 'deg' });
      expect(next.angleMode).toBe('deg');
    });

    it('sets angle mode to rad', () => {
      const s = state({ angleMode: 'deg' });
      const next = calcReducer(s, { type: 'SET_ANGLE_MODE', angleMode: 'rad' });
      expect(next.angleMode).toBe('rad');
    });
  });

  describe('SET_PLOT_MODE', () => {
    it('sets plot mode to parametric', () => {
      const next = calcReducer(state(), { type: 'SET_PLOT_MODE', plotMode: 'parametric' });
      expect(next.plotMode).toBe('parametric');
    });

    it('sets plot mode to polar', () => {
      const next = calcReducer(state(), { type: 'SET_PLOT_MODE', plotMode: 'polar' });
      expect(next.plotMode).toBe('polar');
    });
  });

  describe('SET_MENU_INDEX', () => {
    it('sets menu index', () => {
      const next = calcReducer(state(), { type: 'SET_MENU_INDEX', index: 5 });
      expect(next.menuIndex).toBe(5);
    });
  });

  describe('SET_MENU_TAB', () => {
    it('sets menu tab', () => {
      const next = calcReducer(state(), { type: 'SET_MENU_TAB', tab: 2 });
      expect(next.menuTab).toBe(2);
    });
  });

  describe('SET_FLOAT_PRECISION', () => {
    it('sets float precision', () => {
      const next = calcReducer(state(), { type: 'SET_FLOAT_PRECISION', precision: 6 });
      expect(next.floatPrecision).toBe(6);
    });
  });

  describe('HISTORY_RECALL_UP', () => {
    const history = [
      { input: '1+1', output: '2' },
      { input: '2+2', output: '4' },
      { input: '3+3', output: '6' },
    ];

    it('does nothing with no history', () => {
      const s = state();
      const next = calcReducer(s, { type: 'HISTORY_RECALL_UP' });
      expect(next).toBe(s);
    });

    it('recalls most recent entry first', () => {
      const s = state({ history, inputBuffer: 'current' });
      const next = calcReducer(s, { type: 'HISTORY_RECALL_UP' });
      expect(next.inputBuffer).toBe('3+3');
      expect(next.historyRecallIndex).toBe(2);
      expect(next.savedInput).toBe('current');
    });

    it('moves backward through history', () => {
      const s = state({ history, historyRecallIndex: 2, savedInput: 'cur', inputBuffer: '3+3' });
      const next = calcReducer(s, { type: 'HISTORY_RECALL_UP' });
      expect(next.inputBuffer).toBe('2+2');
      expect(next.historyRecallIndex).toBe(1);
    });

    it('stops at oldest entry', () => {
      const s = state({ history, historyRecallIndex: 0, savedInput: 'cur', inputBuffer: '1+1' });
      const next = calcReducer(s, { type: 'HISTORY_RECALL_UP' });
      expect(next.inputBuffer).toBe('1+1');
      expect(next.historyRecallIndex).toBe(0);
    });
  });

  describe('HISTORY_RECALL_DOWN', () => {
    const history = [
      { input: '1+1', output: '2' },
      { input: '2+2', output: '4' },
      { input: '3+3', output: '6' },
    ];

    it('does nothing when not recalling', () => {
      const s = state({ history });
      const next = calcReducer(s, { type: 'HISTORY_RECALL_DOWN' });
      expect(next).toBe(s);
    });

    it('moves forward through history', () => {
      const s = state({ history, historyRecallIndex: 0, savedInput: 'cur', inputBuffer: '1+1' });
      const next = calcReducer(s, { type: 'HISTORY_RECALL_DOWN' });
      expect(next.inputBuffer).toBe('2+2');
      expect(next.historyRecallIndex).toBe(1);
    });

    it('restores saved input when past end', () => {
      const s = state({ history, historyRecallIndex: 2, savedInput: 'original', inputBuffer: '3+3' });
      const next = calcReducer(s, { type: 'HISTORY_RECALL_DOWN' });
      expect(next.inputBuffer).toBe('original');
      expect(next.historyRecallIndex).toBe(-1);
      expect(next.savedInput).toBe('');
    });
  });

  describe('SET_YEDITOR_INDEX', () => {
    it('sets the Y= editor index', () => {
      const next = calcReducer(state(), { type: 'SET_YEDITOR_INDEX', index: 3 });
      expect(next.yEditorIndex).toBe(3);
    });

    it('preserves other state', () => {
      const s = state({ inputBuffer: 'x^2', mode: 'yeditor' });
      const next = calcReducer(s, { type: 'SET_YEDITOR_INDEX', index: 1 });
      expect(next.inputBuffer).toBe('x^2');
      expect(next.mode).toBe('yeditor');
    });
  });

  describe('history recall full cycle', () => {
    it('cycles up through all entries then back down to original input', () => {
      const history = [
        { input: 'a', output: '1' },
        { input: 'b', output: '2' },
      ];
      let s = state({ history, inputBuffer: 'typing' });

      // Up -> most recent
      s = calcReducer(s, { type: 'HISTORY_RECALL_UP' });
      expect(s.inputBuffer).toBe('b');
      expect(s.savedInput).toBe('typing');

      // Up -> oldest
      s = calcReducer(s, { type: 'HISTORY_RECALL_UP' });
      expect(s.inputBuffer).toBe('a');

      // Down -> most recent
      s = calcReducer(s, { type: 'HISTORY_RECALL_DOWN' });
      expect(s.inputBuffer).toBe('b');

      // Down -> back to original
      s = calcReducer(s, { type: 'HISTORY_RECALL_DOWN' });
      expect(s.inputBuffer).toBe('typing');
      expect(s.historyRecallIndex).toBe(-1);
    });

    it('typing resets recall and allows fresh recall', () => {
      const history = [{ input: 'old', output: '1' }];
      let s = state({ history, inputBuffer: '' });

      s = calcReducer(s, { type: 'HISTORY_RECALL_UP' });
      expect(s.inputBuffer).toBe('old');

      s = calcReducer(s, { type: 'INPUT_CHAR', char: '!' });
      expect(s.inputBuffer).toBe('old!');
      expect(s.historyRecallIndex).toBe(-1);

      // Recalling again should save 'old!' and recall 'old'
      s = calcReducer(s, { type: 'HISTORY_RECALL_UP' });
      expect(s.inputBuffer).toBe('old');
      expect(s.savedInput).toBe('old!');
    });
  });
});
