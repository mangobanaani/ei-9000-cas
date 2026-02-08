import { describe, it, expect } from 'vitest';
import { graphReducer, initialGraphState } from '@/store/graphReducer';
import type { GraphState } from '@/types/graph';

function state(overrides: Partial<GraphState> = {}): GraphState {
  return { ...initialGraphState, ...overrides };
}

describe('graphReducer', () => {
  describe('SET_FUNCTION', () => {
    it('sets expression on a function slot', () => {
      const next = graphReducer(state(), { type: 'SET_FUNCTION', index: 0, expression: 'x^2' });
      expect(next.functions[0].expression).toBe('x^2');
    });

    it('does not mutate other slots', () => {
      const s = state();
      const next = graphReducer(s, { type: 'SET_FUNCTION', index: 1, expression: 'sin(x)' });
      expect(next.functions[0].expression).toBe('');
      expect(next.functions[1].expression).toBe('sin(x)');
    });
  });

  describe('TOGGLE_FUNCTION', () => {
    it('toggles enabled state', () => {
      const next = graphReducer(state(), { type: 'TOGGLE_FUNCTION', index: 0 });
      expect(next.functions[0].enabled).toBe(false);
      const next2 = graphReducer(next, { type: 'TOGGLE_FUNCTION', index: 0 });
      expect(next2.functions[0].enabled).toBe(true);
    });
  });

  describe('SET_FUNCTION_COLOR', () => {
    it('sets color on a function slot', () => {
      const next = graphReducer(state(), { type: 'SET_FUNCTION_COLOR', index: 0, color: '#ff0000' });
      expect(next.functions[0].color).toBe('#ff0000');
    });

    it('does not affect other slots', () => {
      const s = state();
      const origColor1 = s.functions[1].color;
      const next = graphReducer(s, { type: 'SET_FUNCTION_COLOR', index: 0, color: '#00ff00' });
      expect(next.functions[1].color).toBe(origColor1);
    });
  });

  describe('SET_WINDOW', () => {
    it('merges partial window updates', () => {
      const next = graphReducer(state(), { type: 'SET_WINDOW', window: { xMin: -20, xMax: 20 } });
      expect(next.window.xMin).toBe(-20);
      expect(next.window.xMax).toBe(20);
      // unchanged
      expect(next.window.yMin).toBe(initialGraphState.window.yMin);
    });
  });

  describe('ZOOM', () => {
    it('zooms around center by default', () => {
      const s = state();
      const next = graphReducer(s, { type: 'ZOOM', factor: 0.5 });
      const w = next.window;
      // range should be half
      const origXRange = s.window.xMax - s.window.xMin;
      const newXRange = w.xMax - w.xMin;
      expect(newXRange).toBeCloseTo(origXRange * 0.5);
    });

    it('zooms around a custom center', () => {
      const next = graphReducer(state(), { type: 'ZOOM', factor: 2, centerX: 0, centerY: 0 });
      const w = next.window;
      expect(w.xMin).toBeCloseTo(-w.xMax); // symmetric around 0
    });
  });

  describe('PAN', () => {
    it('shifts window by dx/dy', () => {
      const s = state();
      const next = graphReducer(s, { type: 'PAN', dx: 5, dy: -3 });
      expect(next.window.xMin).toBe(s.window.xMin + 5);
      expect(next.window.xMax).toBe(s.window.xMax + 5);
      expect(next.window.yMin).toBe(s.window.yMin - 3);
      expect(next.window.yMax).toBe(s.window.yMax - 3);
    });
  });

  describe('SET_TRACE', () => {
    it('merges partial trace state', () => {
      const next = graphReducer(state(), { type: 'SET_TRACE', trace: { active: true, x: 2 } });
      expect(next.trace.active).toBe(true);
      expect(next.trace.x).toBe(2);
      expect(next.trace.functionIndex).toBe(0); // unchanged default
    });
  });

  describe('SET_TABLE', () => {
    it('merges partial table state', () => {
      const next = graphReducer(state(), { type: 'SET_TABLE', table: { tblStep: 0.5 } });
      expect(next.table.tblStep).toBe(0.5);
      expect(next.table.tblStart).toBe(-5); // unchanged
    });
  });

  describe('SET_PARAMETRIC', () => {
    it('sets x and y expressions', () => {
      const next = graphReducer(state(), { type: 'SET_PARAMETRIC', index: 0, xExpr: 'cos(t)', yExpr: 'sin(t)' });
      expect(next.parametricFunctions[0].xExpression).toBe('cos(t)');
      expect(next.parametricFunctions[0].yExpression).toBe('sin(t)');
    });
  });

  describe('TOGGLE_PARAMETRIC', () => {
    it('toggles parametric function enabled', () => {
      const next = graphReducer(state(), { type: 'TOGGLE_PARAMETRIC', index: 0 });
      expect(next.parametricFunctions[0].enabled).toBe(false);
    });
  });

  describe('SET_POLAR', () => {
    it('sets polar expression', () => {
      const next = graphReducer(state(), { type: 'SET_POLAR', index: 0, expression: '2*cos(theta)' });
      expect(next.polarFunctions[0].expression).toBe('2*cos(theta)');
    });
  });

  describe('TOGGLE_POLAR', () => {
    it('toggles polar function enabled', () => {
      const next = graphReducer(state(), { type: 'TOGGLE_POLAR', index: 0 });
      expect(next.polarFunctions[0].enabled).toBe(false);
    });
  });
});
