import { describe, it, expect } from 'vitest';
import { expressionToLatex, resultToLatex } from '@/engine/utils/latexConverter';

describe('latexConverter', () => {
  describe('expressionToLatex', () => {
    it('converts powers', () => {
      expect(expressionToLatex('x^2')).toBe('x^{2}');
      expect(expressionToLatex('x^(n+1)')).toBe('x^{n+1}');
    });

    it('converts sqrt', () => {
      expect(expressionToLatex('sqrt(x)')).toBe('\\sqrt{x}');
      expect(expressionToLatex('√(x)')).toBe('\\sqrt{x}');
    });

    it('converts fractions', () => {
      expect(expressionToLatex('1/2')).toBe('\\frac{1}{2}');
    });

    it('converts greek letters', () => {
      expect(expressionToLatex('pi')).toBe('\\pi');
      expect(expressionToLatex('π')).toBe('\\pi');
      expect(expressionToLatex('theta')).toBe('\\theta');
      expect(expressionToLatex('alpha')).toBe('\\alpha');
      expect(expressionToLatex('beta')).toBe('\\beta');
      expect(expressionToLatex('infinity')).toBe('\\infty');
    });

    it('converts trig functions', () => {
      expect(expressionToLatex('sin(')).toBe('\\sin(');
      expect(expressionToLatex('cos(')).toBe('\\cos(');
      expect(expressionToLatex('tan(')).toBe('\\tan(');
    });

    it('converts log/ln/exp', () => {
      expect(expressionToLatex('log(')).toBe('\\log(');
      expect(expressionToLatex('ln(')).toBe('\\ln(');
      expect(expressionToLatex('exp(')).toBe('\\exp(');
    });

    it('converts multiplication', () => {
      expect(expressionToLatex('2*x')).toBe('2 \\cdot x');
    });
  });

  describe('resultToLatex', () => {
    it('converts ** to ^', () => {
      expect(resultToLatex('x**2')).toContain('^{2}');
    });

    it('converts multiplication', () => {
      expect(resultToLatex('2*x')).toBe('2 \\cdot x');
    });

    it('converts sqrt', () => {
      expect(resultToLatex('sqrt(2)')).toBe('\\sqrt{2}');
    });

    it('converts pi as word boundary', () => {
      const result = resultToLatex('2*pi');
      expect(result).toContain('\\pi');
    });

    it('converts infinity as word boundary', () => {
      expect(resultToLatex('infinity')).toBe('\\infty');
    });

    it('converts fractions', () => {
      expect(resultToLatex('1/3')).toBe('\\frac{1}{3}');
    });
  });
});
