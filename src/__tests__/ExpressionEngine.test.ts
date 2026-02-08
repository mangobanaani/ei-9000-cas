import { describe, it, expect } from 'vitest';
import { ExpressionEngine } from '@/engine/ExpressionEngine';

describe('ExpressionEngine', () => {
  const engine = new ExpressionEngine();

  describe('evaluate', () => {
    it('evaluates basic arithmetic', () => {
      expect(engine.evaluate('2+3')).toBe('5');
      expect(engine.evaluate('10-4')).toBe('6');
      expect(engine.evaluate('3*7')).toBe('21');
      expect(engine.evaluate('8/2')).toBe('4');
    });

    it('handles operator precedence', () => {
      expect(engine.evaluate('2+3*4')).toBe('14');
      expect(engine.evaluate('(2+3)*4')).toBe('20');
    });

    it('evaluates powers', () => {
      expect(engine.evaluate('2^10')).toBe('1024');
    });

    it('evaluates trig in radians by default', () => {
      engine.setAngleMode('rad');
      const result = parseFloat(engine.evaluate('sin(3.14159265)'));
      expect(result).toBeCloseTo(0, 4);
    });

    it('evaluates trig in degree mode', () => {
      engine.setAngleMode('deg');
      const result = parseFloat(engine.evaluate('sin(90)'));
      expect(result).toBeCloseTo(1, 5);
      engine.setAngleMode('rad');
    });

    it('handles implied multiplication', () => {
      expect(engine.evaluate('2(3)')).toBe('6');
    });

    it('handles sqrt via unicode', () => {
      expect(engine.evaluate('√(16)')).toBe('4');
    });

    it('handles pi via unicode', () => {
      const result = parseFloat(engine.evaluate('π'));
      expect(result).toBeCloseTo(Math.PI, 10);
    });

    it('throws on invalid expressions', () => {
      expect(() => engine.evaluate('+')).toThrow();
    });
  });

  describe('evaluateNumeric', () => {
    it('returns a number', () => {
      expect(engine.evaluateNumeric('2+3')).toBe(5);
    });

    it('uses scope variables', () => {
      expect(engine.evaluateNumeric('x^2', { x: 3 })).toBe(9);
    });

    it('returns NaN on failure', () => {
      expect(engine.evaluateNumeric('invalid$$')).toBeNaN();
    });
  });

  describe('compileFn', () => {
    it('compiles an expression into a callable function', () => {
      const fn = engine.compileFn('x^2');
      expect(fn(3)).toBe(9);
      expect(fn(-2)).toBe(4);
    });

    it('returns NaN for invalid inputs', () => {
      const fn = engine.compileFn('log(x)');
      expect(fn(-1)).toBeNaN(); // complex result
    });

    it('returns NaN-returning fn for bad expressions', () => {
      const fn = engine.compileFn('???');
      expect(fn(1)).toBeNaN();
    });
  });

  describe('format', () => {
    it('formats finite numbers', () => {
      expect(engine.format(3.14159, 4)).toBe('3.142');
    });

    it('handles NaN', () => {
      expect(engine.format(NaN)).toBe('ERR:DOMAIN');
    });

    it('handles infinity', () => {
      expect(engine.format(Infinity)).toBe('∞');
      expect(engine.format(-Infinity)).toBe('-∞');
    });

    it('passes through strings', () => {
      expect(engine.format('hello' as unknown as number)).toBe('hello');
    });
  });
});
