/** Helpers for Palace Runner room grids. */

export function cloneMap(map) {
  return map.map((row) => row.slice());
}

export function cellAt(map, tx, ty) {
  if (ty < 0 || ty >= map.length || tx < 0 || tx >= map[0].length) return "#";
  return map[ty][tx];
}
