import { SPRITE_GRID } from "./constants.js";

export function drawPixelSprite(ctx, shapes, palette, originX, originY, scale) {
  for (const [x, y, w, h, colorKey] of shapes) {
    ctx.fillStyle = palette[colorKey] || colorKey;
    ctx.fillRect(
      Math.round(originX + x * scale),
      Math.round(originY + y * scale),
      Math.ceil(w * scale),
      Math.ceil(h * scale)
    );
  }
}

export function mirrorShapes(shapes) {
  return shapes.map(([x, y, w, h, c]) => [SPRITE_GRID - x - w, y, w, h, c]);
}
