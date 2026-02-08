import { describe, it, expect } from 'vitest';
import {
  handleZoom,
  handlePan,
  handlePinchZoom,
} from '@/components/Graph/InteractionHandler';
import type { ViewWindow } from '@/types/graph';

const defaultWindow: ViewWindow = {
  xMin: -10, xMax: 10,
  yMin: -10, yMax: 10,
  xScl: 1, yScl: 1,
  tMin: 0, tMax: 6.28, tStep: 0.1,
  thetaMin: 0, thetaMax: 6.28, thetaStep: 0.1,
};

describe('InteractionHandler', () => {
  describe('handleZoom', () => {
    it('zoom factor 1 preserves window', () => {
      const result = handleZoom(defaultWindow, 1, 200, 150, 400, 300);
      expect(result.xMin).toBeCloseTo(-10, 5);
      expect(result.xMax).toBeCloseTo(10, 5);
      expect(result.yMin).toBeCloseTo(-10, 5);
      expect(result.yMax).toBeCloseTo(10, 5);
    });

    it('zoom in (factor < 1) shrinks the range', () => {
      const result = handleZoom(defaultWindow, 0.5, 200, 150, 400, 300);
      const xRange = result.xMax! - result.xMin!;
      const yRange = result.yMax! - result.yMin!;
      expect(xRange).toBeCloseTo(10, 5); // half of 20
      expect(yRange).toBeCloseTo(10, 5);
    });

    it('zoom out (factor > 1) expands the range', () => {
      const result = handleZoom(defaultWindow, 2, 200, 150, 400, 300);
      const xRange = result.xMax! - result.xMin!;
      const yRange = result.yMax! - result.yMin!;
      expect(xRange).toBeCloseTo(40, 5); // double of 20
      expect(yRange).toBeCloseTo(40, 5);
    });

    it('zooms around center when center is at canvas center', () => {
      const result = handleZoom(defaultWindow, 0.5, 200, 150, 400, 300);
      // Center should remain at (0,0)
      const cx = (result.xMin! + result.xMax!) / 2;
      const cy = (result.yMin! + result.yMax!) / 2;
      expect(cx).toBeCloseTo(0, 5);
      expect(cy).toBeCloseTo(0, 5);
    });

    it('zooms around offset point', () => {
      // Zoom centered at top-left corner (pixel 0,0) = world (-10, 10)
      const result = handleZoom(defaultWindow, 0.5, 0, 0, 400, 300);
      // Top-left should stay at (-10, 10)
      expect(result.xMin).toBeCloseTo(-10, 5);
      expect(result.yMax).toBeCloseTo(10, 5);
    });

    it('handles asymmetric window', () => {
      const w = { ...defaultWindow, xMin: 0, xMax: 100, yMin: -50, yMax: 50 };
      const result = handleZoom(w, 0.5, 200, 150, 400, 300);
      const xRange = result.xMax! - result.xMin!;
      expect(xRange).toBeCloseTo(50, 5);
    });
  });

  describe('handlePan', () => {
    it('panning right moves window right (negative dx)', () => {
      const result = handlePan(defaultWindow, 40, 0, 400, 300);
      // 40px right on 400px canvas spanning 20 units = 2 unit shift
      expect(result.dx).toBeCloseTo(-2, 5);
      expect(result.dy).toBeCloseTo(0, 5);
    });

    it('panning left moves window left (positive dx)', () => {
      const result = handlePan(defaultWindow, -40, 0, 400, 300);
      expect(result.dx).toBeCloseTo(2, 5);
    });

    it('panning up moves window up (positive dy)', () => {
      const result = handlePan(defaultWindow, 0, 30, 400, 300);
      // 30px on 300px canvas spanning 20 units = 2 unit shift
      expect(result.dy).toBeCloseTo(2, 5);
    });

    it('panning down moves window down', () => {
      const result = handlePan(defaultWindow, 0, -30, 400, 300);
      expect(result.dy).toBeCloseTo(-2, 5);
    });

    it('diagonal pan', () => {
      const result = handlePan(defaultWindow, 40, 30, 400, 300);
      expect(result.dx).toBeCloseTo(-2, 5);
      expect(result.dy).toBeCloseTo(2, 5);
    });

    it('zero pan returns zero deltas', () => {
      const result = handlePan(defaultWindow, 0, 0, 400, 300);
      expect(result.dx).toBeCloseTo(0, 10);
      expect(result.dy).toBeCloseTo(0, 10);
    });
  });

  describe('handlePinchZoom', () => {
    it('pinch in (currentDist < startDist) zooms out', () => {
      const result = handlePinchZoom(defaultWindow, 100, 50, 200, 150, 400, 300);
      // factor = 100/50 = 2 → zoom out
      const xRange = result.xMax! - result.xMin!;
      expect(xRange).toBeCloseTo(40, 5);
    });

    it('pinch out (currentDist > startDist) zooms in', () => {
      const result = handlePinchZoom(defaultWindow, 100, 200, 200, 150, 400, 300);
      // factor = 100/200 = 0.5 → zoom in
      const xRange = result.xMax! - result.xMin!;
      expect(xRange).toBeCloseTo(10, 5);
    });

    it('no pinch change preserves window', () => {
      const result = handlePinchZoom(defaultWindow, 100, 100, 200, 150, 400, 300);
      expect(result.xMin).toBeCloseTo(-10, 5);
      expect(result.xMax).toBeCloseTo(10, 5);
    });

    it('pinch zoom at corner anchors that corner', () => {
      const result = handlePinchZoom(defaultWindow, 100, 200, 0, 0, 400, 300);
      // factor = 0.5, centered at (0,0) pixel = (-10, 10) world
      expect(result.xMin).toBeCloseTo(-10, 5);
      expect(result.yMax).toBeCloseTo(10, 5);
    });
  });
});
