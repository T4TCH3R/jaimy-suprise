import { WALKABLE_TILES } from "./constants.js";
import { tileAt } from "../data/map.js";

export function isWalkable(x, y) {
  return WALKABLE_TILES.has(tileAt(x, y));
}

export function isFree(x, y, blockingEntities = []) {
  if (!isWalkable(x, y)) return false;
  return !blockingEntities.some((e) => e.tileX === x && e.tileY === y);
}
