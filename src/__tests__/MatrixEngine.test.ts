import { describe, it, expect } from 'vitest';
import { MatrixEngine } from '@/engine/MatrixEngine';

describe('MatrixEngine', () => {
  const engine = new MatrixEngine();

  describe('determinant', () => {
    it('computes 2x2 determinant', () => {
      expect(engine.determinant([[1, 2], [3, 4]])).toBeCloseTo(-2);
    });

    it('computes 3x3 determinant', () => {
      expect(engine.determinant([[1, 0, 0], [0, 2, 0], [0, 0, 3]])).toBeCloseTo(6);
    });

    it('returns 0 for singular matrix', () => {
      expect(engine.determinant([[1, 2], [2, 4]])).toBeCloseTo(0);
    });
  });

  describe('inverse', () => {
    it('computes 2x2 inverse', () => {
      const inv = engine.inverse([[1, 2], [3, 4]]);
      expect(inv[0][0]).toBeCloseTo(-2);
      expect(inv[0][1]).toBeCloseTo(1);
      expect(inv[1][0]).toBeCloseTo(1.5);
      expect(inv[1][1]).toBeCloseTo(-0.5);
    });
  });

  describe('multiply', () => {
    it('multiplies identity', () => {
      const I = [[1, 0], [0, 1]];
      const A = [[3, 4], [5, 6]];
      const result = engine.multiply(I, A);
      expect(result).toEqual(A);
    });

    it('multiplies two matrices', () => {
      const A = [[1, 2], [3, 4]];
      const B = [[5, 6], [7, 8]];
      const result = engine.multiply(A, B);
      expect(result[0][0]).toBe(19);
      expect(result[0][1]).toBe(22);
      expect(result[1][0]).toBe(43);
      expect(result[1][1]).toBe(50);
    });
  });

  describe('transpose', () => {
    it('transposes a matrix', () => {
      const result = engine.transpose([[1, 2, 3], [4, 5, 6]]);
      expect(result).toEqual([[1, 4], [2, 5], [3, 6]]);
    });
  });

  describe('rref', () => {
    it('reduces identity to identity', () => {
      const result = engine.rref([[1, 0], [0, 1]]);
      expect(result[0][0]).toBeCloseTo(1);
      expect(result[1][1]).toBeCloseTo(1);
    });

    it('row-reduces an augmented matrix', () => {
      // x + y = 3, 2x + y = 5  =>  x=2, y=1
      const result = engine.rref([[1, 1, 3], [2, 1, 5]]);
      expect(result[0][2]).toBeCloseTo(2);
      expect(result[1][2]).toBeCloseTo(1);
    });
  });

  describe('eigenvalues', () => {
    it('computes eigenvalues of diagonal matrix', () => {
      const result = engine.eigenvalues([[2, 0], [0, 5]]);
      const sorted = [...result.values].sort((a, b) => a - b);
      expect(sorted[0]).toBeCloseTo(2);
      expect(sorted[1]).toBeCloseTo(5);
    });
  });

  describe('format', () => {
    it('formats matrix as bracket string', () => {
      expect(engine.format([[1, 2], [3, 4]])).toBe('[[1,2],[3,4]]');
    });
  });
});
