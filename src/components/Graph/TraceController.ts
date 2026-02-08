import type { ViewWindow, TraceState } from '@/types/graph';

export function computeTraceStep(window: ViewWindow): number {
  return (window.xMax - window.xMin) / 100;
}

export function traceToPixel(
  trace: TraceState,
  window: ViewWindow,
  canvasWidth: number,
  canvasHeight: number
): { px: number; py: number } {
  const px = ((trace.x - window.xMin) / (window.xMax - window.xMin)) * canvasWidth;
  const py = (1 - (trace.y - window.yMin) / (window.yMax - window.yMin)) * canvasHeight;
  return { px, py };
}

export function isTraceVisible(
  trace: TraceState,
  window: ViewWindow
): boolean {
  return (
    trace.x >= window.xMin &&
    trace.x <= window.xMax &&
    trace.y >= window.yMin &&
    trace.y <= window.yMax &&
    isFinite(trace.y)
  );
}
