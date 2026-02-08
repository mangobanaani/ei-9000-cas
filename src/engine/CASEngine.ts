import type { CASResult } from '@/types/cas';

let Algebrite: { run: (expr: string) => string } | null = null;

async function loadAlgebrite() {
  if (!Algebrite) {
    const mod = await import('algebrite');
    Algebrite = mod.default;
  }
  return Algebrite!;
}

function toLatex(output: string): string {
  let latex = output;
  // Basic transforms for common patterns
  latex = latex.replace(/\*\*/g, '^');
  latex = latex.replace(/\*/g, ' \\cdot ');
  latex = latex.replace(/sqrt\(([^)]+)\)/g, '\\sqrt{$1}');
  latex = latex.replace(/pi/g, '\\pi');
  latex = latex.replace(/infinity/g, '\\infty');
  latex = latex.replace(/([a-zA-Z]+)\^(\d+)/g, '$1^{$2}');
  latex = latex.replace(/([a-zA-Z]+)\^(\([^)]+\))/g, (_, base, exp) =>
    `${base}^{${exp.slice(1, -1)}}`
  );
  // Fractions: a/b -> \frac{a}{b} for simple cases
  latex = latex.replace(/(\d+)\/(\d+)/g, '\\frac{$1}{$2}');
  return latex;
}

export class CASEngine {
  private loaded = false;

  async ensureLoaded(): Promise<void> {
    if (!this.loaded) {
      await loadAlgebrite();
      this.loaded = true;
    }
  }

  async execute(command: string): Promise<CASResult> {
    const alg = await loadAlgebrite();
    try {
      const output = alg.run(command);
      return {
        input: command,
        output,
        latex: toLatex(output),
      };
    } catch (e) {
      return {
        input: command,
        output: '',
        latex: '',
        error: (e as Error).message,
      };
    }
  }

  async solve(expr: string, variable: string = 'x'): Promise<CASResult> {
    return this.execute(`roots(${expr},${variable})`);
  }

  async diff(expr: string, variable: string = 'x'): Promise<CASResult> {
    return this.execute(`d(${expr},${variable})`);
  }

  async integrate(expr: string, variable: string = 'x'): Promise<CASResult> {
    return this.execute(`integral(${expr},${variable})`);
  }

  async factor(expr: string): Promise<CASResult> {
    return this.execute(`factor(${expr})`);
  }

  async expand(expr: string): Promise<CASResult> {
    return this.execute(`expand(${expr})`);
  }

  async simplify(expr: string): Promise<CASResult> {
    return this.execute(`simplify(${expr})`);
  }

  async taylor(expr: string, variable: string = 'x', order: number = 5): Promise<CASResult> {
    return this.execute(`taylor(${expr},${variable},${order})`);
  }

  async laplace(expr: string): Promise<CASResult> {
    return this.execute(`laplace(${expr},t,s)`);
  }

  async determinant(matrix: string): Promise<CASResult> {
    return this.execute(`det(${matrix})`);
  }

  async eigenvalues(matrix: string): Promise<CASResult> {
    return this.execute(`eigenval(${matrix})`);
  }
}
