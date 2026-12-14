export const origin = { zoom: 1, center: [500, 267] };
export function camera(zoom, center) {
  const z = Math.max(1, Math.min(16, zoom));
  return {
    zoom: z,
    center: center.map((n, i) => {
      const size = i ? 534 : 1000,
        edge = size / (2 * z);
      return Math.min(size - edge, Math.max(edge, n));
    }),
  };
}
export function gesture(view, rect, before, after) {
  const midpoint = (pts) => pts[0].map((n, i) => (n + pts.at(-1)[i]) / 2);
  const span = (pts) =>
    Math.max(
      1,
      Math.hypot(pts[0][0] - pts.at(-1)[0], pts[0][1] - pts.at(-1)[1]),
    );
  return transform(
    view,
    rect,
    midpoint(before),
    midpoint(after),
    span(after) / span(before),
  );
}
export function transform(view, rect, from, to, factor) {
  const z = Math.max(1, Math.min(16, view.zoom * factor));
  const scale = Math.min(rect.width / 1000, rect.height / 534);
  const mid = [rect.left + rect.width / 2, rect.top + rect.height / 2];
  return camera(
    z,
    view.center.map(
      (c, i) =>
        c + ((from[i] - mid[i]) / view.zoom - (to[i] - mid[i]) / z) / scale,
    ),
  );
}
