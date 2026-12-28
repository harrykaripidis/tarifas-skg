// How much is sold on each street front: tools/trade.mjs finds it from where shops really are, and `homely` in houses.js gives flats instead of shops to houses where it is nothing.
// It comes in squares of two kilometres, and has to be there before any wall is drawn: the walls far away show the same ground floors as those nearby.
const SIDE = 8, WAIT = 5000; // pieces of the map to a square, each way. And ms: later than that the streets go by what the map itself says
/** Which square a piece is in, and which of its pieces it is. sheet: map or south. */
export const square = (sheet, i, j) => `trade/${sheet}_${Math.floor(i / SIDE)}_${Math.floor(j / SIDE)}`;
const nth = (i, j) => i - Math.floor(i / SIDE) * SIDE + SIDE * (j - Math.floor(j / SIDE) * SIDE);

/** A piece as it is stored: which of its square it is, how many fronts it has, in the order of its walls (`fronts` in numbers.js says which count), and four of them to a byte, each from 0 to 3. */
export function packed(i, j, levels) {
  const out = new Uint8Array(3 + Math.ceil(levels.length / 4));
  out.set([nth(i, j), levels.length & 255, levels.length >> 8]);
  levels.forEach((v, k) => (out[3 + (k >> 2)] |= v << ((k & 3) * 2)));
  return out;
}
export function read(buf) {
  const A = new Uint8Array(buf), out = new Map();
  for (let p = 0; p < A.length; ) {
    const n = A[p + 1] + A[p + 2] * 256, from = p + 3;
    out.set(A[p], Uint8Array.from({ length: n }, (_, k) => (A[from + (k >> 2)] >> ((k & 3) * 2)) & 3));
    p = from + Math.ceil(n / 4);
  }
  return out;
}
const asked = new Map();
/** Those of a piece, or nothing if they do not come in time. get: load() of files.js. */
export function trade(get, sheet, i, j) {
  const k = square(sheet, i, j);
  if (!asked.has(k)) asked.set(k, get(`pieces/${k}.bin`, 'arrayBuffer', read).catch(() => void asked.delete(k)));
  return Promise.race([asked.get(k).then((all) => all?.get(nth(i, j))), new Promise((ok) => setTimeout(ok, WAIT))]);
}
