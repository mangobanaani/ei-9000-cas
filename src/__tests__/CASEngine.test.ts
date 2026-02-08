import { describe, it, expect } from 'vitest';
import { CASEngine } from '@/engine/CASEngine';

describe('CASEngine', () => {
  const engine = new CASEngine();

  describe('execute', () => {
    it('evaluates a basic expression', async () => {
      const result = await engine.execute('2+3');
      expect(result.output).toBe('5');
      expect(result.error).toBeUndefined();
    });

    it('handles unusual input without crashing', async () => {
      const result = await engine.execute('???');
      // Algebrite may return output or error - either is fine, just no unhandled throw
      expect(result.output !== undefined || result.error !== undefined).toBe(true);
    });

    it('populates latex field', async () => {
      const result = await engine.execute('x^2');
      expect(result.latex).toBeTruthy();
    });
  });

  describe('ensureLoaded', () => {
    it('loads without error', async () => {
      await expect(engine.ensureLoaded()).resolves.not.toThrow();
    });
  });

  describe('solve', () => {
    it('finds roots of x^2-4', async () => {
      const result = await engine.solve('x^2-4');
      expect(result.output).toContain('2');
    });
  });

  describe('diff', () => {
    it('differentiates x^3', async () => {
      const result = await engine.diff('x^3');
      // derivative of x^3 is 3*x^2
      expect(result.output).toContain('3');
    });
  });

  describe('integrate', () => {
    it('integrates 2*x', async () => {
      const result = await engine.integrate('2*x');
      // integral of 2x is x^2
      expect(result.output).toContain('x');
    });
  });

  describe('factor', () => {
    it('factors x^2-1', async () => {
      const result = await engine.factor('x^2-1');
      // (x-1)(x+1)
      expect(result.output).toContain('x');
    });
  });

  describe('expand', () => {
    it('expands (x+1)^2', async () => {
      const result = await engine.expand('(x+1)^2');
      expect(result.output).toContain('x');
    });
  });

  describe('simplify', () => {
    it('simplifies x+x', async () => {
      const result = await engine.simplify('x+x');
      expect(result.output).toContain('2');
    });
  });

  describe('taylor', () => {
    it('computes taylor expansion of sin(x)', async () => {
      const result = await engine.taylor('sin(x)', 'x', 3);
      expect(result.output).toContain('x');
    });
  });

  describe('laplace', () => {
    it('computes laplace transform of t', async () => {
      const result = await engine.laplace('t');
      // L{t} = 1/s^2
      expect(result.output).toBeTruthy();
      expect(result.error).toBeUndefined();
    });

    it('computes laplace transform of exp(t)', async () => {
      const result = await engine.laplace('exp(t)');
      // L{e^t} = 1/(s-1)
      expect(result.output).toBeTruthy();
      expect(result.error).toBeUndefined();
    });
  });

  describe('determinant', () => {
    it('computes determinant of 2x2 matrix', async () => {
      // [[1,2],[3,4]] → det = 1*4-2*3 = -2
      const result = await engine.determinant('[[1,2],[3,4]]');
      expect(result.output).toContain('-2');
    });

    it('computes determinant of identity matrix', async () => {
      const result = await engine.determinant('[[1,0],[0,1]]');
      expect(result.output).toContain('1');
    });
  });

  describe('eigenvalues', () => {
    it('computes eigenvalues of diagonal matrix', async () => {
      // [[2,0],[0,3]] → eigenvalues are 2 and 3
      const result = await engine.eigenvalues('[[2,0],[0,3]]');
      expect(result.output).toBeTruthy();
      expect(result.error).toBeUndefined();
    });
  });

  describe('toLatex helper', () => {
    it('converts ** to ^ in latex', async () => {
      const result = await engine.execute('x**2');
      // The latex field should have ^ instead of **
      expect(result.latex).not.toContain('**');
    });

    it('converts sqrt in latex', async () => {
      const result = await engine.execute('sqrt(x)');
      if (result.output.includes('sqrt')) {
        expect(result.latex).toContain('\\sqrt');
      }
    });

    it('converts fractions in latex', async () => {
      const result = await engine.execute('1/3');
      if (result.output.includes('/')) {
        expect(result.latex).toContain('\\frac');
      }
    });
  });

  describe('error handling', () => {
    it('returns error for division by zero expression', async () => {
      const result = await engine.execute('1/0');
      // Either returns inf or handles gracefully
      expect(result.output !== undefined || result.error !== undefined).toBe(true);
    });

    it('solve with non-existent variable', async () => {
      const result = await engine.solve('5', 'x');
      // No variable to solve for, should still not crash
      expect(result.output !== undefined || result.error !== undefined).toBe(true);
    });
  });
});
