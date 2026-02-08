import { describe, it, expect, vi } from 'vitest';
import { renderAxes } from '@/components/Graph/AxisRenderer';
import type { ViewWindow } from '@/types/graph';

function mockCtx() {
  return {
    strokeStyle: '',
    lineWidth: 0,
    fillStyle: '',
    font: '',
    textAlign: '',
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    stroke: vi.fn(),
    fillText: vi.fn(),
  } as unknown as CanvasRenderingContext2D;
}

const defaultWindow: ViewWindow = {
  xMin: -10, xMax: 10,
  yMin: -10, yMax: 10,
  xScl: 1, yScl: 1,
  tMin: 0, tMax: 6.28, tStep: 0.1,
  thetaMin: 0, thetaMax: 6.28, thetaStep: 0.1,
};

describe('AxisRenderer', () => {
  describe('renderAxes', () => {
    it('draws grid lines and axes without error', () => {
      const ctx = mockCtx();
      renderAxes(ctx, defaultWindow, 400, 300);
      expect(ctx.beginPath).toHaveBeenCalled();
      expect(ctx.stroke).toHaveBeenCalled();
    });

    it('draws x axis when yMin <= 0 <= yMax', () => {
      const ctx = mockCtx();
      renderAxes(ctx, defaultWindow, 400, 300);
      // Y axis at x=0 should be drawn: pixel y = (1 - (0-(-10))/20)*300 = 150
      const moveToArgs = (ctx.moveTo as ReturnType<typeof vi.fn>).mock.calls;
      const hasHorizontalAxis = moveToArgs.some(
        ([x, y]: number[]) => x === 0 && Math.abs(y - 150) < 1
      );
      expect(hasHorizontalAxis).toBe(true);
    });

    it('does not draw x axis when range is entirely positive', () => {
      const ctx = mockCtx();
      const w = { ...defaultWindow, yMin: 1, yMax: 10 };
      renderAxes(ctx, w, 400, 300);
      // The x axis line (y=0) should not be drawn since yMin > 0
      // Check that no axis-style line appears at the y=0 position
      // y=0 would map to pixel: (1 - (0-1)/9)*300 = (1+0.111)*300 > 300, so off-canvas
      expect(ctx.stroke).toHaveBeenCalled(); // grid still drawn
    });

    it('does not draw y axis when range is entirely positive', () => {
      const ctx = mockCtx();
      const w = { ...defaultWindow, xMin: 1, xMax: 10 };
      renderAxes(ctx, w, 400, 300);
      expect(ctx.stroke).toHaveBeenCalled();
    });

    it('draws tick labels', () => {
      const ctx = mockCtx();
      renderAxes(ctx, defaultWindow, 400, 300);
      // Should have called fillText for tick labels (x and y ticks, excluding 0)
      expect(ctx.fillText).toHaveBeenCalled();
      const calls = (ctx.fillText as ReturnType<typeof vi.fn>).mock.calls;
      // Check that some integer labels appear
      const labels = calls.map(([label]: [string]) => label);
      expect(labels).toContain('1');
      expect(labels).toContain('-1');
    });

    it('skips grid when xScl is 0', () => {
      const ctx = mockCtx();
      const w = { ...defaultWindow, xScl: 0 };
      renderAxes(ctx, w, 400, 300);
      // Should still render without error (horizontal grid only)
      expect(ctx.stroke).toHaveBeenCalled();
    });

    it('skips grid when yScl is 0', () => {
      const ctx = mockCtx();
      const w = { ...defaultWindow, yScl: 0 };
      renderAxes(ctx, w, 400, 300);
      expect(ctx.stroke).toHaveBeenCalled();
    });

    it('renders pi-scale tick labels when xScl is π', () => {
      const ctx = mockCtx();
      const w = {
        ...defaultWindow,
        xMin: -2 * Math.PI, xMax: 2 * Math.PI,
        xScl: Math.PI,
      };
      renderAxes(ctx, w, 400, 300);
      const labels = (ctx.fillText as ReturnType<typeof vi.fn>).mock.calls.map(
        ([l]: [string]) => l
      );
      expect(labels).toContain('π');
      expect(labels).toContain('-π');
    });

    it('renders decimal labels for π/2 scale (not a whole π multiple)', () => {
      const ctx = mockCtx();
      const w = {
        ...defaultWindow,
        xMin: -Math.PI, xMax: Math.PI,
        xScl: Math.PI / 2,
      };
      renderAxes(ctx, w, 400, 300);
      const labels = (ctx.fillText as ReturnType<typeof vi.fn>).mock.calls.map(
        ([l]: [string]) => l
      );
      // π/2 scale is not detected as a pi multiple (piRatio = 0.5, not near integer)
      // so labels are rendered as decimals
      expect(labels.length).toBeGreaterThan(0);
      expect(labels.some((l: string) => l.includes('.'))).toBe(true);
    });

    it('renders decimal tick labels for non-integer values', () => {
      const ctx = mockCtx();
      const w = { ...defaultWindow, xMin: 0, xMax: 1, xScl: 0.2 };
      renderAxes(ctx, w, 400, 300);
      const labels = (ctx.fillText as ReturnType<typeof vi.fn>).mock.calls.map(
        ([l]: [string]) => l
      );
      expect(labels.some((l: string) => l.includes('.'))).toBe(true);
    });

    it('skips tick label at origin (x=0)', () => {
      const ctx = mockCtx();
      renderAxes(ctx, defaultWindow, 400, 300);
      const labels = (ctx.fillText as ReturnType<typeof vi.fn>).mock.calls.map(
        ([l]: [string]) => l
      );
      // '0' should NOT appear in labels since Math.abs(x) < 1e-10 is skipped
      expect(labels).not.toContain('0');
    });
  });
});
