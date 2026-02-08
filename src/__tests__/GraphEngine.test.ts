import { describe, it, expect } from 'vitest';
import { GraphEngine } from '@/engine/GraphEngine';
import { ExpressionEngine } from '@/engine/ExpressionEngine';
import { DEFAULT_WINDOW } from '@/constants/defaultWindow';

describe('GraphEngine', () => {
  const exprEngine = new ExpressionEngine();
  const engine = new GraphEngine(exprEngine);
  const win = { ...DEFAULT_WINDOW };
  const W = 400;
  const H = 300;

  describe('sampleFunction', () => {
    it('returns points for a valid expression', () => {
      const points = engine.sampleFunction('x', win, W, H);
      expect(points.length).toBeGreaterThan(0);
      expect(points[0]).toHaveProperty('x');
      expect(points[0]).toHaveProperty('y');
      expect(points[0]).toHaveProperty('px');
      expect(points[0]).toHaveProperty('py');
      expect(points[0]).toHaveProperty('valid');
    });

    it('marks valid points as valid', () => {
      const points = engine.sampleFunction('x^2', win, W, H);
      const allValid = points.every(p => p.valid);
      expect(allValid).toBe(true);
    });

    it('first and last x values match window bounds', () => {
      const points = engine.sampleFunction('x', win, W, H);
      expect(points[0].x).toBeCloseTo(win.xMin);
      expect(points[points.length - 1].x).toBeCloseTo(win.xMax);
    });

    it('y = x produces y equal to x', () => {
      const points = engine.sampleFunction('x', win, W, H);
      for (const p of points) {
        expect(p.y).toBeCloseTo(p.x, 8);
      }
    });
  });

  describe('worldToPixel', () => {
    it('maps window min to pixel (0, H)', () => {
      const { px, py } = engine.worldToPixel(win.xMin, win.yMin, win, W, H);
      expect(px).toBeCloseTo(0);
      expect(py).toBeCloseTo(H);
    });

    it('maps window max to pixel (W, 0)', () => {
      const { px, py } = engine.worldToPixel(win.xMax, win.yMax, win, W, H);
      expect(px).toBeCloseTo(W);
      expect(py).toBeCloseTo(0);
    });

    it('maps center to pixel center', () => {
      const cx = (win.xMin + win.xMax) / 2;
      const cy = (win.yMin + win.yMax) / 2;
      const { px, py } = engine.worldToPixel(cx, cy, win, W, H);
      expect(px).toBeCloseTo(W / 2);
      expect(py).toBeCloseTo(H / 2);
    });
  });

  describe('pixelToWorld', () => {
    it('is inverse of worldToPixel', () => {
      const wx = 3, wy = -2;
      const { px, py } = engine.worldToPixel(wx, wy, win, W, H);
      const { wx: wx2, wy: wy2 } = engine.pixelToWorld(px, py, win, W, H);
      expect(wx2).toBeCloseTo(wx);
      expect(wy2).toBeCloseTo(wy);
    });
  });

  describe('sampleParametric', () => {
    it('returns points for parametric functions', () => {
      const points = engine.sampleParametric('cos(t)', 'sin(t)', win, W, H);
      expect(points.length).toBeGreaterThan(0);
      // should trace a unit circle, so x^2 + y^2 ~ 1
      for (const p of points) {
        if (p.valid) {
          expect(p.x * p.x + p.y * p.y).toBeCloseTo(1, 3);
        }
      }
    });
  });

  describe('samplePolar', () => {
    it('returns points for polar functions', () => {
      const points = engine.samplePolar('2', win, W, H);
      expect(points.length).toBeGreaterThan(0);
      // r=2 is a circle of radius 2
      for (const p of points) {
        if (p.valid) {
          expect(Math.sqrt(p.x * p.x + p.y * p.y)).toBeCloseTo(2, 3);
        }
      }
    });
  });
});
