import type { ViewWindow } from '@/types/graph';

export function renderAxes(
  ctx: CanvasRenderingContext2D,
  window: ViewWindow,
  width: number,
  height: number
) {
  const { xMin, xMax, yMin, yMax, xScl, yScl } = window;
  const xRange = xMax - xMin;
  const yRange = yMax - yMin;

  const toPixelX = (x: number) => ((x - xMin) / xRange) * width;
  const toPixelY = (y: number) => (1 - (y - yMin) / yRange) * height;

  // Grid lines
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.06)';
  ctx.lineWidth = 0.5;

  // Vertical grid lines
  if (xScl > 0) {
    const startX = Math.ceil(xMin / xScl) * xScl;
    for (let x = startX; x <= xMax; x += xScl) {
      const px = toPixelX(x);
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, height);
      ctx.stroke();
    }
  }

  // Horizontal grid lines
  if (yScl > 0) {
    const startY = Math.ceil(yMin / yScl) * yScl;
    for (let y = startY; y <= yMax; y += yScl) {
      const py = toPixelY(y);
      ctx.beginPath();
      ctx.moveTo(0, py);
      ctx.lineTo(width, py);
      ctx.stroke();
    }
  }

  // Axes
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.4)';
  ctx.lineWidth = 1;

  // X axis
  if (yMin <= 0 && yMax >= 0) {
    const py = toPixelY(0);
    ctx.beginPath();
    ctx.moveTo(0, py);
    ctx.lineTo(width, py);
    ctx.stroke();
  }

  // Y axis
  if (xMin <= 0 && xMax >= 0) {
    const px = toPixelX(0);
    ctx.beginPath();
    ctx.moveTo(px, 0);
    ctx.lineTo(px, height);
    ctx.stroke();
  }

  // Tick labels
  ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
  ctx.font = '9px monospace';
  ctx.textAlign = 'center';

  // X tick labels
  if (xScl > 0) {
    const startX = Math.ceil(xMin / xScl) * xScl;
    const yAxisPy = yMin <= 0 && yMax >= 0 ? toPixelY(0) : height - 10;
    for (let x = startX; x <= xMax; x += xScl) {
      if (Math.abs(x) < 1e-10) continue;
      const px = toPixelX(x);
      const label = formatTickLabel(x, xScl);
      ctx.fillText(label, px, Math.min(yAxisPy + 12, height - 2));
    }
  }

  // Y tick labels
  ctx.textAlign = 'right';
  if (yScl > 0) {
    const startY = Math.ceil(yMin / yScl) * yScl;
    const xAxisPx = xMin <= 0 && xMax >= 0 ? toPixelX(0) : 30;
    for (let y = startY; y <= yMax; y += yScl) {
      if (Math.abs(y) < 1e-10) continue;
      const py = toPixelY(y);
      const label = formatTickLabel(y, yScl);
      ctx.fillText(label, Math.max(xAxisPx - 3, 25), py + 3);
    }
  }
}

function formatTickLabel(value: number, scale: number): string {
  // Check if scale is a multiple of pi
  const piRatio = scale / Math.PI;
  if (Math.abs(piRatio - Math.round(piRatio)) < 0.01 && piRatio > 0) {
    const nPi = value / Math.PI;
    const rounded = Math.round(nPi * 4) / 4;
    if (Math.abs(nPi - rounded) < 0.01) {
      if (rounded === 0) return '0';
      if (rounded === 1) return 'π';
      if (rounded === -1) return '-π';
      if (Number.isInteger(rounded)) return `${rounded}π`;
      // Fractions
      const num = Math.round(rounded * 4);
      const den = 4;
      const g = gcd(Math.abs(num), den);
      return `${num/g}π/${den/g}`;
    }
  }

  if (Number.isInteger(value)) return value.toString();
  return value.toFixed(1);
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}
