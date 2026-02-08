import type { ViewWindow } from '@/types/graph';

export interface PanState {
  isDragging: boolean;
  lastX: number;
  lastY: number;
}

export function handleZoom(
  window: ViewWindow,
  factor: number,
  centerPx: number,
  centerPy: number,
  canvasWidth: number,
  canvasHeight: number
): Partial<ViewWindow> {
  const xRange = window.xMax - window.xMin;
  const yRange = window.yMax - window.yMin;

  const wx = window.xMin + (centerPx / canvasWidth) * xRange;
  const wy = window.yMax - (centerPy / canvasHeight) * yRange;

  const newXRange = xRange * factor;
  const newYRange = yRange * factor;

  return {
    xMin: wx - (centerPx / canvasWidth) * newXRange,
    xMax: wx + (1 - centerPx / canvasWidth) * newXRange,
    yMin: wy - (1 - centerPy / canvasHeight) * newYRange,
    yMax: wy + (centerPy / canvasHeight) * newYRange,
  };
}

export function handlePan(
  window: ViewWindow,
  dxPx: number,
  dyPx: number,
  canvasWidth: number,
  canvasHeight: number
): { dx: number; dy: number } {
  const xRange = window.xMax - window.xMin;
  const yRange = window.yMax - window.yMin;

  return {
    dx: -(dxPx / canvasWidth) * xRange,
    dy: (dyPx / canvasHeight) * yRange,
  };
}

export function handlePinchZoom(
  window: ViewWindow,
  startDist: number,
  currentDist: number,
  centerPx: number,
  centerPy: number,
  canvasWidth: number,
  canvasHeight: number
): Partial<ViewWindow> {
  const factor = startDist / currentDist;
  return handleZoom(window, factor, centerPx, centerPy, canvasWidth, canvasHeight);
}
