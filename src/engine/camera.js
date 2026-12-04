function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

export function computeCamera(px, py, mapWidth, mapHeight, viewportW, viewportH) {
  const maxX = Math.max(0, mapWidth - viewportW);
  const maxY = Math.max(0, mapHeight - viewportH);
  const x = clamp(px - viewportW / 2, 0, maxX);
  const y = clamp(py - viewportH / 2, 0, maxY);
  return { x, y };
}
