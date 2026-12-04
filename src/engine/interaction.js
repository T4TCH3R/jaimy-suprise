const INTERACT_RANGE = 1.6;

function tileDistance(ax, ay, bx, by) {
  return Math.hypot(ax - bx, ay - by);
}

export function findNearestInteractable(player, interactables) {
  let best = null;
  let bestDist = Infinity;
  for (const item of interactables) {
    const dist = tileDistance(player.tileX, player.tileY, item.tileX, item.tileY);
    if (dist <= INTERACT_RANGE && dist < bestDist) {
      best = item;
      bestDist = dist;
    }
  }
  return best;
}

export { INTERACT_RANGE };
