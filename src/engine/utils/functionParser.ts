export function parseExpression(input: string): string {
  let expr = input.trim();

  // Replace display symbols with math.js compatible ones
  expr = expr.replace(/×/g, '*');
  expr = expr.replace(/÷/g, '/');
  expr = expr.replace(/−/g, '-');
  expr = expr.replace(/π/g, 'pi');
  expr = expr.replace(/√\(/g, 'sqrt(');

  return expr;
}

export function validateExpression(expr: string): { valid: boolean; error?: string } {
  // Check for balanced parentheses
  let depth = 0;
  for (const ch of expr) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (depth < 0) return { valid: false, error: 'Unmatched closing parenthesis' };
  }
  if (depth > 0) return { valid: false, error: 'Missing closing parenthesis' };

  // Check for empty expression
  if (expr.trim().length === 0) return { valid: false, error: 'Empty expression' };

  return { valid: true };
}

export function getUsedVariables(expr: string): string[] {
  const vars = new Set<string>();
  const functionNames = new Set(['sin', 'cos', 'tan', 'log', 'ln', 'sqrt', 'abs', 'exp',
    'asin', 'acos', 'atan', 'floor', 'ceil', 'round', 'min', 'max', 'gcd', 'lcm',
    'pi', 'e', 'Ans']);

  const matches = expr.match(/[a-zA-Z_]\w*/g);
  if (matches) {
    for (const m of matches) {
      if (!functionNames.has(m)) {
        vars.add(m);
      }
    }
  }

  return [...vars];
}
