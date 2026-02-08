type Fn = (x: number) => number;

export function bisection(
  fn: Fn,
  a: number,
  b: number,
  tol: number = 1e-10,
  maxIter: number = 100
): number | null {
  let fa = fn(a);
  let fb = fn(b);

  if (fa * fb > 0) return null;

  for (let i = 0; i < maxIter; i++) {
    const mid = (a + b) / 2;
    const fm = fn(mid);

    if (Math.abs(fm) < tol || (b - a) / 2 < tol) return mid;

    if (fa * fm < 0) {
      b = mid;
      fb = fm;
    } else {
      a = mid;
      fa = fm;
    }
  }

  return (a + b) / 2;
}

export function newton(
  fn: Fn,
  x0: number,
  tol: number = 1e-10,
  maxIter: number = 100
): number | null {
  let x = x0;
  const h = 1e-8;

  for (let i = 0; i < maxIter; i++) {
    const fx = fn(x);
    if (Math.abs(fx) < tol) return x;

    const dfx = (fn(x + h) - fn(x - h)) / (2 * h);
    if (Math.abs(dfx) < 1e-15) return null;

    const xNew = x - fx / dfx;
    if (Math.abs(xNew - x) < tol) return xNew;
    x = xNew;
  }

  return x;
}

export function findZeros(fn: Fn, xMin: number, xMax: number, steps: number = 200): number[] {
  const zeros: number[] = [];
  const dx = (xMax - xMin) / steps;

  for (let i = 0; i < steps; i++) {
    const a = xMin + i * dx;
    const b = a + dx;
    const fa = fn(a);
    const fb = fn(b);

    if (fa * fb <= 0 && isFinite(fa) && isFinite(fb)) {
      const zero = bisection(fn, a, b);
      if (zero !== null) {
        // Avoid duplicates
        if (zeros.length === 0 || Math.abs(zero - zeros[zeros.length - 1]) > 1e-6) {
          zeros.push(zero);
        }
      }
    }
  }

  return zeros;
}

export function findMinimum(fn: Fn, xMin: number, xMax: number, steps: number = 200): { x: number; y: number } | null {
  const h = 1e-6;
  const dfn = (x: number) => (fn(x + h) - fn(x - h)) / (2 * h);
  const zeros = findZeros(dfn, xMin, xMax, steps);

  let bestX = xMin;
  let bestY = fn(xMin);

  for (const x of zeros) {
    const d2f = (fn(x + h) - 2 * fn(x) + fn(x - h)) / (h * h);
    if (d2f > 0) {
      const y = fn(x);
      if (y < bestY) { bestX = x; bestY = y; }
    }
  }

  const yMax = fn(xMax);
  if (yMax < bestY) { bestX = xMax; bestY = yMax; }

  return { x: bestX, y: bestY };
}

export function findMaximum(fn: Fn, xMin: number, xMax: number, steps: number = 200): { x: number; y: number } | null {
  const neg = (x: number) => -fn(x);
  const result = findMinimum(neg, xMin, xMax, steps);
  return result ? { x: result.x, y: -result.y } : null;
}

export function findIntersection(
  fn1: Fn, fn2: Fn,
  xMin: number, xMax: number
): number[] {
  const diff = (x: number) => fn1(x) - fn2(x);
  return findZeros(diff, xMin, xMax);
}

export function numericalDerivative(fn: Fn, x: number, h: number = 1e-6): number {
  return (fn(x + h) - fn(x - h)) / (2 * h);
}

export function numericalIntegral(fn: Fn, a: number, b: number, n: number = 1000): number {
  // Simpson's rule
  const h = (b - a) / n;
  let sum = fn(a) + fn(b);

  for (let i = 1; i < n; i++) {
    const x = a + i * h;
    sum += (i % 2 === 0 ? 2 : 4) * fn(x);
  }

  return (h / 3) * sum;
}
