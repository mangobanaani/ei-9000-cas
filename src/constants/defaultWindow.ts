import type { ViewWindow } from '@/types/graph';

export const DEFAULT_WINDOW: ViewWindow = {
  xMin: -10,
  xMax: 10,
  yMin: -10,
  yMax: 10,
  xScl: 1,
  yScl: 1,
  tMin: 0,
  tMax: 2 * Math.PI,
  tStep: Math.PI / 24,
  thetaMin: 0,
  thetaMax: 2 * Math.PI,
  thetaStep: Math.PI / 24,
};

export const ZOOM_WINDOWS = {
  ZStandard: { xMin: -10, xMax: 10, yMin: -10, yMax: 10, xScl: 1, yScl: 1 },
  ZDecimal: { xMin: -4.7, xMax: 4.7, yMin: -3.1, yMax: 3.1, xScl: 1, yScl: 1 },
  ZTrig: { xMin: -2 * Math.PI, xMax: 2 * Math.PI, yMin: -4, yMax: 4, xScl: Math.PI / 2, yScl: 1 },
  ZSquare: { xMin: -10, xMax: 10, yMin: -6.5, yMax: 6.5, xScl: 1, yScl: 1 },
  ZInteger: { xMin: -47, xMax: 47, yMin: -31, yMax: 31, xScl: 10, yScl: 10 },
};
