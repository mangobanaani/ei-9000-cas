export function expressionToLatex(expr: string): string {
  let latex = expr;

  // Powers: x^2 -> x^{2}, x^(n+1) -> x^{n+1}
  latex = latex.replace(/\^(\d+)/g, '^{$1}');
  latex = latex.replace(/\^\(([^)]+)\)/g, '^{$1}');

  // Square root
  latex = latex.replace(/sqrt\(([^)]+)\)/g, '\\sqrt{$1}');
  latex = latex.replace(/√\(([^)]+)\)/g, '\\sqrt{$1}');

  // Fractions (simple a/b)
  latex = latex.replace(/(\d+)\/(\d+)/g, '\\frac{$1}{$2}');

  // Greek letters
  latex = latex.replace(/pi/g, '\\pi');
  latex = latex.replace(/π/g, '\\pi');
  latex = latex.replace(/theta/g, '\\theta');
  latex = latex.replace(/alpha/g, '\\alpha');
  latex = latex.replace(/beta/g, '\\beta');
  latex = latex.replace(/infinity/g, '\\infty');

  // Functions
  latex = latex.replace(/sin\(/g, '\\sin(');
  latex = latex.replace(/cos\(/g, '\\cos(');
  latex = latex.replace(/tan\(/g, '\\tan(');
  latex = latex.replace(/log\(/g, '\\log(');
  latex = latex.replace(/ln\(/g, '\\ln(');
  latex = latex.replace(/exp\(/g, '\\exp(');

  // Multiplication dot
  latex = latex.replace(/\*/g, ' \\cdot ');

  return latex;
}

export function resultToLatex(result: string): string {
  // Algebrite output format conversion
  let latex = result;

  // ** to ^
  latex = latex.replace(/\*\*/g, '^');

  // Multiplication
  latex = latex.replace(/\*/g, ' \\cdot ');

  // Powers
  latex = latex.replace(/\^(\d+)/g, '^{$1}');
  latex = latex.replace(/\^\(([^)]+)\)/g, '^{$1}');

  // sqrt
  latex = latex.replace(/sqrt\(([^)]+)\)/g, '\\sqrt{$1}');

  // Constants
  latex = latex.replace(/\bpi\b/g, '\\pi');
  latex = latex.replace(/\binfinity\b/g, '\\infty');

  // Simple fractions
  latex = latex.replace(/(\d+)\/(\d+)/g, '\\frac{$1}{$2}');

  return latex;
}
