import type { ViewWindow } from '@/types/graph';
import { ExpressionEngine } from './ExpressionEngine';

export interface SampledPoint {
  x: number;
  y: number;
  px: number;
  py: number;
  valid: boolean;
}

export class GraphEngine {
  private engine: ExpressionEngine;

  constructor(engine: ExpressionEngine) {
    this.engine = engine;
  }

  sampleFunction(
    expression: string,
    window: ViewWindow,
    canvasWidth: number,
    canvasHeight: number
  ): SampledPoint[] {
    const fn = this.engine.compileFn(expression);
    const points: SampledPoint[] = [];
    const xRange = window.xMax - window.xMin;
    const yRange = window.yMax - window.yMin;
    // Oversample by 2x for smooth curves
    const numSamples = canvasWidth * 2;

    for (let i = 0; i <= numSamples; i++) {
      const t = i / numSamples;
      const x = window.xMin + t * xRange;
      const y = fn(x);
      const valid = isFinite(y) && !isNaN(y);
      const px = (x - window.xMin) / xRange * canvasWidth;
      const py = (1 - (y - window.yMin) / yRange) * canvasHeight;

      points.push({ x, y, px, py, valid });
    }

    return points;
  }

  sampleParametric(
    xExpr: string,
    yExpr: string,
    window: ViewWindow,
    canvasWidth: number,
    canvasHeight: number
  ): SampledPoint[] {
    const xFn = this.engine.compileFn(xExpr);
    const yFn = this.engine.compileFn(yExpr);
    const points: SampledPoint[] = [];
    const xRange = window.xMax - window.xMin;
    const yRange = window.yMax - window.yMin;
    const numSamples = 500;

    for (let i = 0; i <= numSamples; i++) {
      const t = window.tMin + (i / numSamples) * (window.tMax - window.tMin);
      const x = xFn(t);
      const y = yFn(t);
      const valid = isFinite(x) && isFinite(y) && !isNaN(x) && !isNaN(y);
      const px = (x - window.xMin) / xRange * canvasWidth;
      const py = (1 - (y - window.yMin) / yRange) * canvasHeight;

      points.push({ x, y, px, py, valid });
    }

    return points;
  }

  samplePolar(
    expression: string,
    window: ViewWindow,
    canvasWidth: number,
    canvasHeight: number
  ): SampledPoint[] {
    const rFn = this.engine.compileFn(expression);
    const points: SampledPoint[] = [];
    const xRange = window.xMax - window.xMin;
    const yRange = window.yMax - window.yMin;
    const numSamples = 500;

    for (let i = 0; i <= numSamples; i++) {
      const theta = window.thetaMin + (i / numSamples) * (window.thetaMax - window.thetaMin);
      const r = rFn(theta);
      const x = r * Math.cos(theta);
      const y = r * Math.sin(theta);
      const valid = isFinite(r) && !isNaN(r);
      const px = (x - window.xMin) / xRange * canvasWidth;
      const py = (1 - (y - window.yMin) / yRange) * canvasHeight;

      points.push({ x, y, px, py, valid });
    }

    return points;
  }

  worldToPixel(
    wx: number, wy: number,
    window: ViewWindow,
    canvasWidth: number, canvasHeight: number
  ): { px: number; py: number } {
    const px = (wx - window.xMin) / (window.xMax - window.xMin) * canvasWidth;
    const py = (1 - (wy - window.yMin) / (window.yMax - window.yMin)) * canvasHeight;
    return { px, py };
  }

  pixelToWorld(
    px: number, py: number,
    window: ViewWindow,
    canvasWidth: number, canvasHeight: number
  ): { wx: number; wy: number } {
    const wx = window.xMin + (px / canvasWidth) * (window.xMax - window.xMin);
    const wy = window.yMax - (py / canvasHeight) * (window.yMax - window.yMin);
    return { wx, wy };
  }
}
