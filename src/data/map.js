import { TILE } from "../engine/constants.js";

export const MAP_WIDTH = 21;
export const MAP_HEIGHT = 29;

function makeGrid(w, h, fill) {
  return Array.from({ length: h }, () => Array.from({ length: w }, () => fill));
}

function fillRect(grid, x1, y1, x2, y2, tile) {
  for (let y = y1; y <= y2; y++) {
    for (let x = x1; x <= x2; x++) {
      if (grid[y] && x >= 0 && x < grid[y].length) grid[y][x] = tile;
    }
  }
}

function strokeRect(grid, x1, y1, x2, y2, tile) {
  for (let x = x1; x <= x2; x++) {
    grid[y1][x] = tile;
    grid[y2][x] = tile;
  }
  for (let y = y1; y <= y2; y++) {
    grid[y][x1] = tile;
    grid[y][x2] = tile;
  }
}

function hGate(grid, y, xCenter, width, tile) {
  const half = Math.floor(width / 2);
  for (let x = xCenter - half; x <= xCenter + half; x++) {
    grid[y][x] = tile;
  }
}

function build() {
  const grid = makeGrid(MAP_WIDTH, MAP_HEIGHT, TILE.GRASS);

  // Outer walls
  strokeRect(grid, 0, 0, MAP_WIDTH - 1, MAP_HEIGHT - 1, TILE.TREE);

  // --- YOGA / STRETCHING ZONE (y 1-6) ---
  fillRect(grid, 1, 1, 19, 6, TILE.TALLGRASS);
  // yoga mats (benches as mats on floor)
  [[3, 2], [7, 2], [13, 2], [17, 2]].forEach(([x, y]) => (grid[y][x] = TILE.BENCH));
  [[3, 5], [7, 5], [13, 5], [17, 5]].forEach(([x, y]) => (grid[y][x] = TILE.BENCH));
  // mirrors along the top wall
  [[2, 1], [6, 1], [10, 1], [14, 1], [18, 1]].forEach(([x, y]) => (grid[y][x] = TILE.MIRROR));
  // small equipment (kettlebells, bands)
  [[5, 3], [9, 4], [15, 3]].forEach(([x, y]) => (grid[y][x] = TILE.DUMBBELL));
  grid[1][10] = TILE.SIGN;

  // divider between yoga and mid zones
  fillRect(grid, 1, 7, 19, 7, TILE.FENCE);
  hGate(grid, 7, 10, 3, TILE.PATH);

  // buffer walkway
  fillRect(grid, 1, 8, 19, 8, TILE.PATH);

  // --- FREE WEIGHTS (west) / CARDIO (east), y 9-14 ---
  fillRect(grid, 1, 9, 9, 14, TILE.GRASS);
  fillRect(grid, 11, 9, 19, 14, TILE.GRASS);
  strokeRect(grid, 1, 9, 9, 14, TILE.FENCE);
  strokeRect(grid, 11, 9, 19, 14, TILE.FENCE);
  hGate(grid, 9, 5, 3, TILE.PATH);
  hGate(grid, 9, 15, 3, TILE.PATH);
  fillRect(grid, 2, 10, 8, 13, TILE.GRASS);
  fillRect(grid, 12, 10, 18, 13, TILE.GRASS);

  // FREE WEIGHTS zone — dumbbell racks, weight plates, benches, mirrors
  grid[10][2] = TILE.DUMBBELL;
  grid[10][4] = TILE.DUMBBELL;
  grid[10][8] = TILE.DUMBBELL;
  grid[12][3] = TILE.ROCK;
  grid[12][7] = TILE.ROCK;
  grid[13][2] = TILE.ROCK;
  grid[11][6] = TILE.BENCH;
  grid[13][5] = TILE.BENCH;
  // mirrors on the wall
  grid[9][2] = TILE.MIRROR;
  grid[9][8] = TILE.MIRROR;

  // CARDIO zone — treadmills, bikes (flower = bike), more treadmills
  grid[10][13] = TILE.TREADMILL;
  grid[10][15] = TILE.TREADMILL;
  grid[10][17] = TILE.TREADMILL;
  grid[12][13] = TILE.TREADMILL;
  grid[12][17] = TILE.TREADMILL;
  grid[12][15] = TILE.FLOWER;
  grid[13][14] = TILE.FLOWER;
  grid[13][16] = TILE.FLOWER;
  // mirrors on the wall
  grid[9][12] = TILE.MIRROR;
  grid[9][18] = TILE.MIRROR;

  // central spine
  fillRect(grid, 10, 9, 10, 16, TILE.PATH);

  // divider below weights/cardio
  fillRect(grid, 1, 15, 19, 15, TILE.FENCE);
  hGate(grid, 15, 10, 3, TILE.PATH);

  fillRect(grid, 1, 16, 19, 16, TILE.PATH);

  // --- SMOOTHIE BAR / LOUNGE, y 17-21 ---
  fillRect(grid, 2, 17, 18, 21, TILE.PLAZA);
  fillRect(grid, 9, 18, 11, 19, TILE.WATER);
  grid[19][9] = TILE.WATER;
  // smoothie bar counters
  [[4, 18], [16, 18], [4, 20], [16, 20]].forEach(([x, y]) => (grid[y][x] = TILE.FLOWER));
  grid[17][10] = TILE.SIGN;
  grid[21][6] = TILE.BENCH;
  grid[21][14] = TILE.BENCH;
  grid[17][4] = TILE.BENCH;
  grid[17][16] = TILE.BENCH;

  // divider below lounge
  fillRect(grid, 1, 22, 19, 22, TILE.FENCE);
  hGate(grid, 22, 10, 3, TILE.PATH);

  fillRect(grid, 1, 23, 19, 23, TILE.PATH);

  // --- GROEPSLESSEN (west) / KLEEDKAMER (east), y 24-27 ---
  fillRect(grid, 1, 24, 9, 27, TILE.TALLGRASS);
  fillRect(grid, 11, 24, 19, 27, TILE.SAND);
  strokeRect(grid, 1, 24, 9, 27, TILE.FENCE);
  strokeRect(grid, 11, 24, 19, 27, TILE.FENCE);
  hGate(grid, 24, 5, 3, TILE.PATH);
  hGate(grid, 24, 15, 3, TILE.PATH);
  fillRect(grid, 2, 25, 8, 26, TILE.TALLGRASS);
  fillRect(grid, 12, 25, 18, 26, TILE.SAND);
  // group class — mats + small equipment
  grid[25][3] = TILE.BENCH;
  grid[25][7] = TILE.BENCH;
  grid[26][4] = TILE.DUMBBELL;
  grid[26][6] = TILE.DUMBBELL;
  // mirrors in group class
  grid[24][2] = TILE.MIRROR;
  grid[24][8] = TILE.MIRROR;
  // lockers
  grid[25][17] = TILE.BENCH;
  grid[25][13] = TILE.BENCH;
  grid[26][14] = TILE.BENCH;
  grid[26][17] = TILE.BENCH;

  // central spine to entrance
  fillRect(grid, 10, 22, 10, 27, TILE.PATH);

  // --- GYM ENTRANCE, y 28 ---
  grid[MAP_HEIGHT - 1][9] = TILE.ENTRANCE;
  grid[MAP_HEIGHT - 1][10] = TILE.ENTRANCE;
  grid[MAP_HEIGHT - 1][11] = TILE.ENTRANCE;
  fillRect(grid, 9, 27, 11, 27, TILE.ENTRANCE);
  grid[26][9] = TILE.SIGN;

  return grid;
}

export const MAP_GRID = build();

export const PLAYER_START = { tileX: 10, tileY: 27 };

export const ZONES = {
  yoga: { x1: 1, y1: 1, x2: 19, y2: 6, label: "YOGA & STRETCHING" },
  weights: { x1: 2, y1: 10, x2: 8, y2: 13, label: "FREE WEIGHTS" },
  cardio: { x1: 12, y1: 10, x2: 18, y2: 13, label: "CARDIO ZONE" },
  lounge: { x1: 2, y1: 17, x2: 18, y2: 21, label: "SMOOTHIE BAR" },
  groepslessen: { x1: 2, y1: 25, x2: 8, y2: 26, label: "GROEPSLESSEN" },
  kleedkamer: { x1: 12, y1: 25, x2: 18, y2: 26, label: "KLEEDKAMERS" },
  entrance: { x1: 9, y1: 27, x2: 11, y2: 28, label: "INGANG" },
};

export function tileAt(x, y) {
  if (y < 0 || y >= MAP_GRID.length) return TILE.TREE;
  const row = MAP_GRID[y];
  if (x < 0 || x >= row.length) return TILE.TREE;
  return row[x];
}
