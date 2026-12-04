import { mirrorShapes } from "../engine/spriteRenderer.js";

export const PLAYER_PALETTE = {
  hair: "#4a3626",
  hairDark: "#2a1a10",
  skin: "#e8b58a",
  skinDark: "#c98f63",
  shirt: "#c1272d",
  shirtDark: "#8a1a20",
  shorts: "#2a2a3a",
  sneaker: "#e8e8e8",
  belt: "#1a1a2a",
  eye: "#1a1512",
};

const DOWN_BASE = [
  [4, 0, 8, 3, "hair"],
  [3, 1, 1, 1, "hair"],
  [12, 1, 1, 1, "hair"],
  [5, 3, 6, 4, "skin"],
  [6, 5, 1, 1, "eye"],
  [9, 5, 1, 1, "eye"],
  [5, 7, 6, 4, "shirt"],
  [5, 7, 6, 1, "shirtDark"],
  [3, 8, 2, 3, "skin"],
  [11, 8, 2, 3, "skin"],
  [5, 11, 6, 1, "belt"],
];

const UP_BASE = [
  [4, 0, 8, 4, "hair"],
  [3, 1, 1, 1, "hair"],
  [12, 1, 1, 1, "hair"],
  [5, 4, 6, 3, "hairDark"],
  [5, 7, 6, 4, "shirt"],
  [5, 7, 6, 1, "shirtDark"],
  [3, 8, 2, 3, "skin"],
  [11, 8, 2, 3, "skin"],
  [5, 11, 6, 1, "belt"],
];

const RIGHT_BASE = [
  [5, 0, 7, 3, "hair"],
  [6, 3, 5, 4, "skin"],
  [9, 5, 1, 1, "eye"],
  [6, 7, 6, 4, "shirt"],
  [6, 7, 6, 1, "shirtDark"],
  [11, 8, 2, 3, "skin"],
  [6, 11, 6, 1, "belt"],
];

function legsIdle() {
  return [
    [5, 12, 3, 2, "shorts"],
    [8, 12, 3, 2, "shorts"],
    [5, 14, 3, 1, "skin"],
    [8, 14, 3, 1, "skin"],
    [5, 15, 3, 1, "sneaker"],
    [8, 15, 3, 1, "sneaker"],
  ];
}

function legsWalk() {
  return [
    [4, 12, 3, 2, "shorts"],
    [9, 12, 3, 2, "shorts"],
    [4, 14, 3, 1, "skin"],
    [9, 14, 3, 1, "skin"],
    [4, 15, 3, 1, "sneaker"],
    [9, 15, 3, 1, "sneaker"],
  ];
}

function sideLegsIdle() {
  return [
    [6, 12, 4, 2, "shorts"],
    [6, 14, 4, 1, "skin"],
    [6, 15, 4, 1, "sneaker"],
  ];
}

function sideLegsWalk() {
  return [
    [5, 12, 3, 2, "shorts"],
    [8, 12, 3, 2, "shorts"],
    [5, 14, 3, 1, "skin"],
    [8, 14, 3, 1, "skin"],
    [5, 15, 3, 1, "sneaker"],
    [8, 15, 3, 1, "sneaker"],
  ];
}

const DOWN_IDLE = [...DOWN_BASE, ...legsIdle()];
const DOWN_WALK = [...DOWN_BASE, ...legsWalk()];
const UP_IDLE = [...UP_BASE, ...legsIdle()];
const UP_WALK = [...UP_BASE, ...legsWalk()];
const RIGHT_IDLE = [...RIGHT_BASE, ...sideLegsIdle()];
const RIGHT_WALK = [...RIGHT_BASE, ...sideLegsWalk()];

export const PLAYER_SPRITES = {
  down: [DOWN_IDLE, DOWN_WALK],
  up: [UP_IDLE, UP_WALK],
  right: [RIGHT_IDLE, RIGHT_WALK],
  left: [mirrorShapes(RIGHT_IDLE), mirrorShapes(RIGHT_WALK)],
};
