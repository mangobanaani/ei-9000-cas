import { describe, it, expect } from 'vitest';
import {
  computeTraceStep,
  traceToPixel,
  isTraceVisible,
} from '@/components/Graph/TraceController';
import type { ViewWindow, TraceState } from '@/types/graph';

const defaultWindow: ViewWindow = {
  xMin: -10, xMax: 10,
  yMin: -10, yMax: 10,
  xScl: 1, yScl: 1,
  tMin: 0, tMax: 6.28, tStep: 0.1,
  thetaMin: 0, thetaMax: 6.28, thetaStep: 0.1,
};

const defaultTrace: TraceState = {
  active: true,
  functionIndex: 0,
  x: 0, y: 0,
  step: 0.2,
};

describe('TraceController', () => {
  describe('computeTraceStep', () => {
    it('returns 1/100th of the x range', () => {
      const step = computeTraceStep(defaultWindow);
      expect(step).toBeCloseTo(0.2, 10);
    });

    it('handles small window', () => {
      const w = { ...defaultWindow, xMin: 0, xMax: 1 };
      expect(computeTraceStep(w)).toBeCloseTo(0.01, 10);
    });

    it('handles large window', () => {
      const w = { ...defaultWindow, xMin: -1000, xMax: 1000 };
      expect(computeTraceStep(w)).toBeCloseTo(20, 10);
    });

    it('handles asymmetric window', () => {
      const w = { ...defaultWindow, xMin: 0, xMax: 50 };
      expect(computeTraceStep(w)).toBeCloseTo(0.5, 10);
    });
  });

  describe('traceToPixel', () => {
    it('maps center of window to center of canvas', () => {
      const { px, py } = traceToPixel(defaultTrace, defaultWindow, 400, 300);
      expect(px).toBeCloseTo(200, 5);
      expect(py).toBeCloseTo(150, 5);
    });

    it('maps xMin,yMax to top-left (0,0)', () => {
      const trace = { ...defaultTrace, x: -10, y: 10 };
      const { px, py } = traceToPixel(trace, defaultWindow, 400, 300);
      expect(px).toBeCloseTo(0, 5);
      expect(py).toBeCloseTo(0, 5);
    });

    it('maps xMax,yMin to bottom-right', () => {
      const trace = { ...defaultTrace, x: 10, y: -10 };
      const { px, py } = traceToPixel(trace, defaultWindow, 400, 300);
      expect(px).toBeCloseTo(400, 5);
      expect(py).toBeCloseTo(300, 5);
    });

    it('handles non-square canvas', () => {
      const trace = { ...defaultTrace, x: 5, y: 5 };
      const { px, py } = traceToPixel(trace, defaultWindow, 800, 200);
      expect(px).toBeCloseTo(600, 5);
      expect(py).toBeCloseTo(50, 5);
    });

    it('handles negative coordinates', () => {
      const trace = { ...defaultTrace, x: -5, y: -5 };
      const { px, py } = traceToPixel(trace, defaultWindow, 400, 400);
      expect(px).toBeCloseTo(100, 5);
      expect(py).toBeCloseTo(300, 5);
    });
  });

  describe('isTraceVisible', () => {
    it('returns true for point inside window', () => {
      expect(isTraceVisible(defaultTrace, defaultWindow)).toBe(true);
    });

    it('returns true for point at window edge', () => {
      const trace = { ...defaultTrace, x: 10, y: -10 };
      expect(isTraceVisible(trace, defaultWindow)).toBe(true);
    });

    it('returns false for point outside x range', () => {
      const trace = { ...defaultTrace, x: 15, y: 0 };
      expect(isTraceVisible(trace, defaultWindow)).toBe(false);
    });

    it('returns false for point outside y range', () => {
      const trace = { ...defaultTrace, x: 0, y: 15 };
      expect(isTraceVisible(trace, defaultWindow)).toBe(false);
    });

    it('returns false for point below y range', () => {
      const trace = { ...defaultTrace, x: 0, y: -15 };
      expect(isTraceVisible(trace, defaultWindow)).toBe(false);
    });

    it('returns false for point left of x range', () => {
      const trace = { ...defaultTrace, x: -15, y: 0 };
      expect(isTraceVisible(trace, defaultWindow)).toBe(false);
    });

    it('returns false for Infinity y', () => {
      const trace = { ...defaultTrace, x: 0, y: Infinity };
      expect(isTraceVisible(trace, defaultWindow)).toBe(false);
    });

    it('returns false for -Infinity y', () => {
      const trace = { ...defaultTrace, x: 0, y: -Infinity };
      expect(isTraceVisible(trace, defaultWindow)).toBe(false);
    });

    it('returns false for NaN y', () => {
      const trace = { ...defaultTrace, x: 0, y: NaN };
      expect(isTraceVisible(trace, defaultWindow)).toBe(false);
    });
  });
});
