import { describe, it, expect, vi } from 'vitest';
import { renderFunction } from '@/components/Graph/FunctionRenderer';
import type { SampledPoint } from '@/engine/GraphEngine';

function mockCtx(canvasHeight = 400): CanvasRenderingContext2D {
  return {
    strokeStyle: '',
    lineWidth: 0,
    canvas: { height: canvasHeight } as HTMLCanvasElement,
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    stroke: vi.fn(),
    setLineDash: vi.fn(),
  } as unknown as CanvasRenderingContext2D;
}

function point(px: number, py: number, valid = true): SampledPoint {
  return { x: 0, y: 0, px, py, valid };
}

describe('FunctionRenderer', () => {
  describe('renderFunction', () => {
    it('draws a line through valid points', () => {
      const ctx = mockCtx();
      const points = [point(0, 100), point(10, 90), point(20, 80)];
      renderFunction(ctx, points, '#ff0000');
      expect(ctx.moveTo).toHaveBeenCalledWith(0, 100);
      expect(ctx.lineTo).toHaveBeenCalledWith(10, 90);
      expect(ctx.lineTo).toHaveBeenCalledWith(20, 80);
      expect(ctx.stroke).toHaveBeenCalled();
    });

    it('sets the correct color', () => {
      const ctx = mockCtx();
      renderFunction(ctx, [point(0, 0)], '#00ff00');
      expect(ctx.strokeStyle).toBe('#00ff00');
    });

    it('uses default line width of 2', () => {
      const ctx = mockCtx();
      renderFunction(ctx, [point(0, 0)], '#000');
      expect(ctx.lineWidth).toBe(2);
    });

    it('uses custom line width', () => {
      const ctx = mockCtx();
      renderFunction(ctx, [point(0, 0)], '#000', 3);
      expect(ctx.lineWidth).toBe(3);
    });

    it('sets dashed line style', () => {
      const ctx = mockCtx();
      renderFunction(ctx, [point(0, 0)], '#000', 2, 'dashed');
      expect(ctx.setLineDash).toHaveBeenCalledWith([6, 4]);
    });

    it('sets dotted line style', () => {
      const ctx = mockCtx();
      renderFunction(ctx, [point(0, 0)], '#000', 2, 'dotted');
      expect(ctx.setLineDash).toHaveBeenCalledWith([2, 3]);
    });

    it('sets solid line style (empty dash)', () => {
      const ctx = mockCtx();
      renderFunction(ctx, [point(0, 0)], '#000', 2, 'solid');
      expect(ctx.setLineDash).toHaveBeenCalledWith([]);
    });

    it('resets dash after drawing', () => {
      const ctx = mockCtx();
      renderFunction(ctx, [point(0, 0)], '#000', 2, 'dashed');
      // Last setLineDash call should be reset
      const calls = (ctx.setLineDash as ReturnType<typeof vi.fn>).mock.calls;
      expect(calls[calls.length - 1][0]).toEqual([]);
    });

    it('skips invalid points', () => {
      const ctx = mockCtx();
      const points = [
        point(0, 100),
        point(10, 90, false), // invalid
        point(20, 80),
      ];
      renderFunction(ctx, points, '#000');
      // Should moveTo the first point, then gap at invalid, then moveTo the third
      expect(ctx.moveTo).toHaveBeenCalledWith(0, 100);
      expect(ctx.moveTo).toHaveBeenCalledWith(20, 80);
      // lineTo should NOT have been called for the third point (it should moveTo instead)
      expect(ctx.lineTo).not.toHaveBeenCalledWith(20, 80);
    });

    it('handles empty point array', () => {
      const ctx = mockCtx();
      renderFunction(ctx, [], '#000');
      expect(ctx.stroke).toHaveBeenCalled();
      expect(ctx.moveTo).not.toHaveBeenCalled();
      expect(ctx.lineTo).not.toHaveBeenCalled();
    });

    it('handles all-invalid points', () => {
      const ctx = mockCtx();
      const points = [point(0, 0, false), point(10, 10, false)];
      renderFunction(ctx, points, '#000');
      expect(ctx.moveTo).not.toHaveBeenCalled();
      expect(ctx.lineTo).not.toHaveBeenCalled();
    });

    it('detects discontinuity (large jump across canvas)', () => {
      const ctx = mockCtx(400);
      // Points going from top to bottom of canvas (>80% height jump)
      const points = [point(10, 10), point(20, 390)];
      renderFunction(ctx, points, '#000');
      // Should moveTo second point (not lineTo) because of discontinuity
      expect(ctx.moveTo).toHaveBeenCalledWith(10, 10);
      // The second point is a discontinuity if it goes off screen
      // With py jump of 380 on 400 height canvas (95%), >80% triggers discontinuity
      expect(ctx.moveTo).toHaveBeenCalledTimes(2);
    });

    it('does not break on single point', () => {
      const ctx = mockCtx();
      renderFunction(ctx, [point(50, 50)], '#000');
      expect(ctx.moveTo).toHaveBeenCalledWith(50, 50);
      expect(ctx.stroke).toHaveBeenCalled();
    });
  });
});
