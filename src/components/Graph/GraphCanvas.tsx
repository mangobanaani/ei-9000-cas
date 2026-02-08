import { useRef, useEffect, useCallback } from 'react';
import { useCalcContext } from '@/store/CalcContext';
import { renderAxes } from './AxisRenderer';
import { renderFunction } from './FunctionRenderer';
import styles from './GraphCanvas.module.css';

const CANVAS_WIDTH = 320;
const CANVAS_HEIGHT = 188;

export function GraphCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { graphState, calcState, graphEngine, dispatchGraph } = useCalcContext();

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#9aaa8a';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    renderAxes(ctx, graphState.window, CANVAS_WIDTH, CANVAS_HEIGHT);

    if (calcState.plotMode === 'function') {
      for (const fn of graphState.functions) {
        if (!fn.expression || !fn.enabled) continue;
        const points = graphEngine.sampleFunction(
          fn.expression, graphState.window, CANVAS_WIDTH, CANVAS_HEIGHT
        );
        renderFunction(ctx, points, fn.color, 2, fn.style);
      }
    } else if (calcState.plotMode === 'parametric') {
      for (const fn of graphState.parametricFunctions) {
        if (!fn.xExpression || !fn.yExpression || !fn.enabled) continue;
        const points = graphEngine.sampleParametric(
          fn.xExpression, fn.yExpression, graphState.window, CANVAS_WIDTH, CANVAS_HEIGHT
        );
        renderFunction(ctx, points, fn.color);
      }
    } else if (calcState.plotMode === 'polar') {
      for (const fn of graphState.polarFunctions) {
        if (!fn.expression || !fn.enabled) continue;
        const points = graphEngine.samplePolar(
          fn.expression, graphState.window, CANVAS_WIDTH, CANVAS_HEIGHT
        );
        renderFunction(ctx, points, fn.color);
      }
    }

    // Draw trace crosshair if active
    if (graphState.trace.active) {
      const w = graphState.window;
      const tx = ((graphState.trace.x - w.xMin) / (w.xMax - w.xMin)) * CANVAS_WIDTH;
      const ty = (1 - (graphState.trace.y - w.yMin) / (w.yMax - w.yMin)) * CANVAS_HEIGHT;
      if (isFinite(tx) && isFinite(ty)) {
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 1;
        // Crosshair
        ctx.beginPath();
        ctx.moveTo(tx - 6, ty);
        ctx.lineTo(tx + 6, ty);
        ctx.moveTo(tx, ty - 6);
        ctx.lineTo(tx, ty + 6);
        ctx.stroke();
        // Circle
        ctx.beginPath();
        ctx.arc(tx, ty, 4, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }, [graphState, calcState.plotMode, graphEngine]);

  useEffect(() => {
    render();
  }, [render]);

  // Mouse interaction: scroll to zoom, drag to pan
  const isDragging = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });

  const handleWheel = useCallback((e: WheelEvent) => {
    e.preventDefault();
    const factor = e.deltaY > 0 ? 1.1 : 0.9;
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_WIDTH / rect.width;
    const scaleY = CANVAS_HEIGHT / rect.height;
    const mx = (e.clientX - rect.left) * scaleX;
    const my = (e.clientY - rect.top) * scaleY;
    const w = graphState.window;
    const wx = w.xMin + (mx / CANVAS_WIDTH) * (w.xMax - w.xMin);
    const wy = w.yMax - (my / CANVAS_HEIGHT) * (w.yMax - w.yMin);
    dispatchGraph({ type: 'ZOOM', factor, centerX: wx, centerY: wy });
  }, [graphState.window, dispatchGraph]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    isDragging.current = true;
    lastPos.current = { x: e.clientX, y: e.clientY };
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const dx = e.clientX - lastPos.current.x;
    const dy = e.clientY - lastPos.current.y;
    lastPos.current = { x: e.clientX, y: e.clientY };
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_WIDTH / rect.width;
    const scaleY = CANVAS_HEIGHT / rect.height;
    const w = graphState.window;
    const worldDx = -(dx * scaleX) / CANVAS_WIDTH * (w.xMax - w.xMin);
    const worldDy = (dy * scaleY) / CANVAS_HEIGHT * (w.yMax - w.yMin);
    dispatchGraph({ type: 'PAN', dx: worldDx, dy: worldDy });
  }, [graphState.window, dispatchGraph]);

  const handleMouseUp = useCallback(() => {
    isDragging.current = false;
  }, []);

  // Touch interaction: pinch-to-zoom, single-finger pan
  const touchState = useRef<{ lastDist: number }>({ lastDist: 0 });

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    const touches = Array.from(e.touches);
    if (touches.length === 2) {
      const dx = touches[1].clientX - touches[0].clientX;
      const dy = touches[1].clientY - touches[0].clientY;
      touchState.current.lastDist = Math.sqrt(dx * dx + dy * dy);
    } else if (touches.length === 1) {
      lastPos.current = { x: touches[0].clientX, y: touches[0].clientY };
      isDragging.current = true;
    }
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    const touches = Array.from(e.touches);

    if (touches.length === 2) {
      const dx = touches[1].clientX - touches[0].clientX;
      const dy = touches[1].clientY - touches[0].clientY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const prevDist = touchState.current.lastDist;
      if (prevDist > 0) {
        const factor = prevDist / dist;
        const canvas = canvasRef.current!;
        const rect = canvas.getBoundingClientRect();
        const cx = ((touches[0].clientX + touches[1].clientX) / 2 - rect.left) / rect.width;
        const cy = ((touches[0].clientY + touches[1].clientY) / 2 - rect.top) / rect.height;
        const w = graphState.window;
        const wx = w.xMin + cx * (w.xMax - w.xMin);
        const wy = w.yMax - cy * (w.yMax - w.yMin);
        dispatchGraph({ type: 'ZOOM', factor, centerX: wx, centerY: wy });
      }
      touchState.current.lastDist = dist;
    } else if (touches.length === 1 && isDragging.current) {
      const tdx = touches[0].clientX - lastPos.current.x;
      const tdy = touches[0].clientY - lastPos.current.y;
      lastPos.current = { x: touches[0].clientX, y: touches[0].clientY };
      const canvas = canvasRef.current!;
      const rect = canvas.getBoundingClientRect();
      const scaleX = CANVAS_WIDTH / rect.width;
      const scaleY = CANVAS_HEIGHT / rect.height;
      const w = graphState.window;
      const worldDx = -(tdx * scaleX) / CANVAS_WIDTH * (w.xMax - w.xMin);
      const worldDy = (tdy * scaleY) / CANVAS_HEIGHT * (w.yMax - w.yMin);
      dispatchGraph({ type: 'PAN', dx: worldDx, dy: worldDy });
    }
  }, [graphState.window, dispatchGraph]);

  const handleTouchEnd = useCallback(() => {
    isDragging.current = false;
    touchState.current = { lastDist: 0 };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.addEventListener('wheel', handleWheel, { passive: false });
    return () => canvas.removeEventListener('wheel', handleWheel);
  }, [handleWheel]);

  return (
    <canvas
      ref={canvasRef}
      className={styles.canvas}
      width={CANVAS_WIDTH}
      height={CANVAS_HEIGHT}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      style={{ touchAction: 'none' }}
    />
  );
}
