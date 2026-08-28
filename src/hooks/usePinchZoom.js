import { useCallback, useRef, useState } from 'react';

const clamp = (value) => Math.max(0, Math.min(1, value));

/** 두 손가락 사이 거리 변화를 0~1 줌 값으로 바꿔 준다. */
const distanceBetween = (touches) => {
  const dx = touches[0].pageX - touches[1].pageX;
  const dy = touches[0].pageY - touches[1].pageY;
  return Math.sqrt(dx * dx + dy * dy);
};

export default function usePinchZoom({ sensitivity = 320, step = 0.05 } = {}) {
  const [zoom, setZoom] = useState(0);
  const zoomRef = useRef(0);
  const lastDistance = useRef(0);

  const apply = useCallback((next) => {
    const value = clamp(next);
    zoomRef.current = value;
    setZoom(value);
  }, []);

  const onTouchMove = useCallback(
    (event) => {
      const { touches } = event.nativeEvent;
      if (touches.length !== 2) {
        lastDistance.current = 0;
        return;
      }
      const distance = distanceBetween(touches);
      if (lastDistance.current > 0) {
        apply(zoomRef.current + (distance - lastDistance.current) / sensitivity);
      }
      lastDistance.current = distance;
    },
    [apply, sensitivity]
  );

  const onTouchEnd = useCallback(() => {
    lastDistance.current = 0;
  }, []);

  return {
    zoom,
    zoomIn: useCallback(() => apply(zoomRef.current + step), [apply, step]),
    zoomOut: useCallback(() => apply(zoomRef.current - step), [apply, step]),
    reset: useCallback(() => apply(0), [apply]),
    gestureHandlers: { onTouchMove, onTouchEnd, onTouchCancel: onTouchEnd },
  };
}
