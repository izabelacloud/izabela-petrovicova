import { useEffect, useRef, useState } from 'react';
import { origin, transform, gesture, camera } from './mapCamera';
export default function useMapCamera(initial = origin) {
  const [view, set] = useState(initial);
  const ref = useRef(null),
    points = useRef(new Map()),
    drag = useRef(false);
  useEffect(() => {
    const svg = ref.current;
    function wheel(e) {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const p = [e.clientX, e.clientY],
        rect = svg.getBoundingClientRect();
      set((v) => transform(v, rect, p, p, Math.exp(-e.deltaY * 0.012)));
    }
    svg.addEventListener('wheel', wheel, { passive: false });
    return () => svg.removeEventListener('wheel', wheel);
  }, []);
  function release(e) {
    points.current.delete(e.pointerId);
  }
  const handlers = {
    ref,
    style: { touchAction: 'none', cursor: view.zoom > 1 ? 'grab' : 'default' },
    onPointerDown(e) {
      if (e.button !== 0) return;
      const pts = points.current;
      if (!pts.size) drag.current = false;
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size > 1) drag.current = true;
      e.target.setPointerCapture(e.pointerId);
    },
    onPointerMove(e) {
      const pts = points.current,
        last = pts.get(e.pointerId);
      if (!last) return;
      if (
        !drag.current &&
        Math.hypot(e.clientX - last[0], e.clientY - last[1]) < 5
      )
        return;
      drag.current = true;
      const before = [...pts.values()],
        rect = e.currentTarget.getBoundingClientRect();
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      const after = [...pts.values()];
      set((v) => gesture(v, rect, before, after));
    },
    onPointerUp: release,
    onPointerCancel: release,
    onLostPointerCapture: release,
    onClickCapture(e) {
      if (drag.current && e.detail) {
        e.stopPropagation();
        e.preventDefault();
      }
      drag.current = false;
    },
  };
  return { ...view, handlers, points, move: (z, c) => set(camera(z, c)) };
}
