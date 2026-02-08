import type { SampledPoint } from '@/engine/GraphEngine';

export function renderFunction(
  ctx: CanvasRenderingContext2D,
  points: SampledPoint[],
  color: string,
  lineWidth: number = 2,
  style: 'solid' | 'dashed' | 'dotted' = 'solid'
) {
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;

  if (style === 'dashed') {
    ctx.setLineDash([6, 4]);
  } else if (style === 'dotted') {
    ctx.setLineDash([2, 3]);
  } else {
    ctx.setLineDash([]);
  }

  let drawing = false;
  let lastPoint: SampledPoint | null = null;

  ctx.beginPath();

  for (const point of points) {
    if (!point.valid) {
      drawing = false;
      lastPoint = null;
      continue;
    }

    // Check for discontinuity (asymptote)
    if (lastPoint && isDiscontinuity(lastPoint, point, ctx.canvas.height)) {
      drawing = false;
    }

    if (!drawing) {
      ctx.moveTo(point.px, point.py);
      drawing = true;
    } else {
      ctx.lineTo(point.px, point.py);
    }

    lastPoint = point;
  }

  ctx.stroke();
  ctx.setLineDash([]);
}

function isDiscontinuity(p1: SampledPoint, p2: SampledPoint, canvasHeight: number): boolean {
  const dy = Math.abs(p2.py - p1.py);
  // If the jump is more than 40% of the canvas height, it's likely a discontinuity
  if (dy > canvasHeight * 0.4) {
    // Verify by checking if the function values are on opposite sides of the screen
    const goesOffScreen = (p1.py < 0 && p2.py > canvasHeight) || (p1.py > canvasHeight && p2.py < 0);
    if (goesOffScreen) return true;
    // Large jumps are also discontinuities
    if (dy > canvasHeight * 0.8) return true;
  }
  return false;
}
