import { useRef, useCallback, useEffect } from 'react';

export function useGraphRenderer(renderFn: () => void) {
  const animFrameRef = useRef<number>(0);
  const renderFnRef = useRef(renderFn);
  useEffect(() => {
    renderFnRef.current = renderFn;
  });

  const scheduleRender = useCallback(() => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
    }
    animFrameRef.current = requestAnimationFrame(() => {
      renderFnRef.current();
      animFrameRef.current = 0;
    });
  }, []);

  useEffect(() => {
    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, []);

  return { scheduleRender };
}
