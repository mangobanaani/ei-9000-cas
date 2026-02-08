import { describe, it, expect } from 'vitest';
import {
  bisection,
  newton,
  findZeros,
  findMinimum,
  findMaximum,
  findIntersection,
  numericalDerivative,
  numericalIntegral,
} from '@/engine/utils/numericSolver';

describe('numericSolver', () => {
  describe('bisection', () => {
    it('finds root of x^2 - 4 between 0 and 3', () => {
      const root = bisection(x => x * x - 4, 0, 3);
      expect(root).not.toBeNull();
      expect(root!).toBeCloseTo(2, 8);
    });

    it('finds negative root', () => {
      const root = bisection(x => x * x - 4, -3, 0);
      expect(root).not.toBeNull();
      expect(root!).toBeCloseTo(-2, 8);
    });

    it('returns null when no sign change', () => {
      const root = bisection(x => x * x + 1, 0, 3);
      expect(root).toBeNull();
    });
  });

  describe('newton', () => {
    it('finds root of x^2 - 4 starting near 3', () => {
      const root = newton(x => x * x - 4, 3);
      expect(root).not.toBeNull();
      expect(root!).toBeCloseTo(2, 8);
    });

    it('finds root of sin(x) near pi', () => {
      const root = newton(Math.sin, 3);
      expect(root).not.toBeNull();
      expect(root!).toBeCloseTo(Math.PI, 6);
    });

    it('returns null for flat derivative', () => {
      // x^3 near 0 has a very flat region but newton should still work
      // Use a truly flat function: constant
      const root = newton(() => 1, 0);
      expect(root).toBeNull();
    });
  });

  describe('findZeros', () => {
    it('finds zeros of x^2 - 1', () => {
      const zeros = findZeros(x => x * x - 1, -5, 5);
      expect(zeros.length).toBeGreaterThanOrEqual(2);
      const hasNeg1 = zeros.some(z => Math.abs(z + 1) < 0.01);
      const hasPos1 = zeros.some(z => Math.abs(z - 1) < 0.01);
      expect(hasNeg1).toBe(true);
      expect(hasPos1).toBe(true);
    });

    it('finds zero of x near origin', () => {
      const zeros = findZeros(x => x, -5, 5);
      expect(zeros.length).toBeGreaterThanOrEqual(1);
      const hasZero = zeros.some(z => Math.abs(z) < 0.01);
      expect(hasZero).toBe(true);
    });

    it('returns empty for no zeros', () => {
      const zeros = findZeros(x => x * x + 1, -5, 5);
      expect(zeros).toHaveLength(0);
    });
  });

  describe('findMinimum', () => {
    it('finds minimum of x^2', () => {
      const result = findMinimum(x => x * x, -5, 5);
      expect(result).not.toBeNull();
      expect(result!.x).toBeCloseTo(0, 2);
      expect(result!.y).toBeCloseTo(0, 2);
    });

    it('finds minimum of (x-3)^2 + 1', () => {
      const result = findMinimum(x => (x - 3) ** 2 + 1, 0, 10);
      expect(result).not.toBeNull();
      expect(result!.x).toBeCloseTo(3, 2);
      expect(result!.y).toBeCloseTo(1, 2);
    });
  });

  describe('findMaximum', () => {
    it('finds maximum of -x^2', () => {
      const result = findMaximum(x => -x * x, -5, 5);
      expect(result).not.toBeNull();
      expect(result!.x).toBeCloseTo(0, 2);
      expect(result!.y).toBeCloseTo(0, 2);
    });

    it('finds maximum of sin(x) near pi/2', () => {
      const result = findMaximum(Math.sin, 0, Math.PI);
      expect(result).not.toBeNull();
      expect(result!.x).toBeCloseTo(Math.PI / 2, 1);
      expect(result!.y).toBeCloseTo(1, 2);
    });
  });

  describe('findIntersection', () => {
    it('finds intersection of x and 2*x-1', () => {
      // x = 2x-1 => x=1
      const pts = findIntersection(x => x, x => 2 * x - 1, -5, 5);
      expect(pts.length).toBeGreaterThanOrEqual(1);
      const has1 = pts.some(p => Math.abs(p - 1) < 0.01);
      expect(has1).toBe(true);
    });

    it('finds no intersection for non-overlapping functions', () => {
      const pts = findIntersection(x => x + 10, x => x - 10, -5, 5);
      expect(pts).toHaveLength(0);
    });
  });

  describe('numericalDerivative', () => {
    it('computes derivative of x^2 at x=3', () => {
      const d = numericalDerivative(x => x * x, 3);
      expect(d).toBeCloseTo(6, 4);
    });

    it('computes derivative of sin at 0', () => {
      const d = numericalDerivative(Math.sin, 0);
      expect(d).toBeCloseTo(1, 6);
    });
  });

  describe('numericalIntegral', () => {
    it('integrates x from 0 to 1 (should be 0.5)', () => {
      const result = numericalIntegral(x => x, 0, 1);
      expect(result).toBeCloseTo(0.5, 6);
    });

    it('integrates x^2 from 0 to 3 (should be 9)', () => {
      const result = numericalIntegral(x => x * x, 0, 3);
      expect(result).toBeCloseTo(9, 4);
    });

    it('integrates sin from 0 to pi (should be 2)', () => {
      const result = numericalIntegral(Math.sin, 0, Math.PI);
      expect(result).toBeCloseTo(2, 4);
    });
  });
});
