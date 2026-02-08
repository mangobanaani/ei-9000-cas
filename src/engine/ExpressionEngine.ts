import { create, all } from 'mathjs';
import type { AngleMode } from '@/types/calculator';

const math = create(all);

export class ExpressionEngine {
  private angleMode: AngleMode = 'rad';

  setAngleMode(mode: AngleMode) {
    this.angleMode = mode;
  }

  evaluate(expr: string): string {
    try {
      const processed = this.preprocess(expr);
      const result = math.evaluate(processed);
      if (result === undefined || result === null) return '';
      if (typeof result === 'object' && result.entries) {
        return result.entries.map((e: unknown) => math.format(e, { precision: 14 })).join('\n');
      }
      return math.format(result, { precision: 14 });
    } catch (e) {
      throw new Error(`ERR: ${(e as Error).message}`);
    }
  }

  evaluateNumeric(expr: string, scope: Record<string, number> = {}): number {
    try {
      const processed = this.preprocess(expr);
      const result = math.evaluate(processed, scope);
      return typeof result === 'number' ? result : Number(result);
    } catch {
      return NaN;
    }
  }

  compileFn(expr: string): (x: number) => number {
    try {
      const processed = this.preprocess(expr);
      const compiled = math.compile(processed);
      return (x: number) => {
        try {
          const result = compiled.evaluate({ x, t: x, theta: x });
          return typeof result === 'number' ? result : NaN;
        } catch {
          return NaN;
        }
      };
    } catch {
      return () => NaN;
    }
  }

  private preprocess(expr: string): string {
    let processed = expr;
    // Handle implied multiplication: 2x -> 2*x, 3( -> 3*(
    processed = processed.replace(/(\d)([a-zA-Z(])/g, '$1*$2');
    processed = processed.replace(/\)(\d)/g, ')*$1');
    processed = processed.replace(/\)([a-zA-Z(])/g, ')*$1');

    if (this.angleMode === 'deg') {
      processed = processed.replace(/sin\(/g, 'sin(pi/180*');
      processed = processed.replace(/cos\(/g, 'cos(pi/180*');
      processed = processed.replace(/tan\(/g, 'tan(pi/180*');
    }

    // Handle special constants/functions
    processed = processed.replace(/π/g, 'pi');
    processed = processed.replace(/√\(/g, 'sqrt(');
    processed = processed.replace(/\^/g, '^');

    return processed;
  }

  format(value: number | string, precision: number = 10): string {
    if (typeof value === 'string') return value;
    if (!isFinite(value)) return isNaN(value) ? 'ERR:DOMAIN' : value > 0 ? '∞' : '-∞';
    return math.format(value, { precision, notation: 'auto' });
  }
}
