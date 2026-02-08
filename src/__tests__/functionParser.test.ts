import { describe, it, expect } from 'vitest';
import { parseExpression, validateExpression, getUsedVariables } from '@/engine/utils/functionParser';

describe('functionParser', () => {
  describe('parseExpression', () => {
    it('replaces display multiplication symbol', () => {
      expect(parseExpression('2×3')).toBe('2*3');
    });

    it('replaces display division symbol', () => {
      expect(parseExpression('6÷2')).toBe('6/2');
    });

    it('replaces display minus sign', () => {
      expect(parseExpression('5−3')).toBe('5-3');
    });

    it('replaces pi symbol', () => {
      expect(parseExpression('2π')).toBe('2pi');
    });

    it('replaces sqrt symbol', () => {
      expect(parseExpression('√(4)')).toBe('sqrt(4)');
    });

    it('trims whitespace', () => {
      expect(parseExpression('  2+3  ')).toBe('2+3');
    });
  });

  describe('validateExpression', () => {
    it('accepts balanced parentheses', () => {
      expect(validateExpression('(1+2)*(3+4)').valid).toBe(true);
    });

    it('rejects unmatched closing paren', () => {
      const result = validateExpression('1+2)');
      expect(result.valid).toBe(false);
      expect(result.error).toContain('closing');
    });

    it('rejects missing closing paren', () => {
      const result = validateExpression('(1+2');
      expect(result.valid).toBe(false);
      expect(result.error).toContain('closing');
    });

    it('rejects empty expression', () => {
      const result = validateExpression('');
      expect(result.valid).toBe(false);
      expect(result.error).toContain('Empty');
    });

    it('rejects whitespace-only expression', () => {
      expect(validateExpression('   ').valid).toBe(false);
    });

    it('accepts nested parens', () => {
      expect(validateExpression('sin((x+1))').valid).toBe(true);
    });
  });

  describe('getUsedVariables', () => {
    it('finds variable x', () => {
      expect(getUsedVariables('x^2+1')).toEqual(['x']);
    });

    it('excludes known functions', () => {
      const vars = getUsedVariables('sin(x)+cos(y)');
      expect(vars).toContain('x');
      expect(vars).toContain('y');
      expect(vars).not.toContain('sin');
      expect(vars).not.toContain('cos');
    });

    it('excludes constants', () => {
      const vars = getUsedVariables('pi*x+e');
      expect(vars).toContain('x');
      expect(vars).not.toContain('pi');
      expect(vars).not.toContain('e');
    });

    it('returns empty for pure numbers', () => {
      expect(getUsedVariables('123+456')).toEqual([]);
    });

    it('finds multiple variables', () => {
      const vars = getUsedVariables('x+y+z');
      expect(vars).toContain('x');
      expect(vars).toContain('y');
      expect(vars).toContain('z');
    });

    it('deduplicates variables', () => {
      const vars = getUsedVariables('x+x+x');
      expect(vars).toEqual(['x']);
    });
  });
});
