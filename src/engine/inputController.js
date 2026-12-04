const held = [];

export const inputController = {
  press(dir) {
    if (!held.includes(dir)) held.push(dir);
  },
  release(dir) {
    const i = held.indexOf(dir);
    if (i !== -1) held.splice(i, 1);
  },
  getDirection() {
    return held.length ? held[held.length - 1] : null;
  },
  reset() {
    held.length = 0;
  },
};
