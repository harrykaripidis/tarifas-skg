// The bridges and underpasses that a piece of the city brings along (tools/decks.mjs), made ready for the graphics card. The road up there or down there goes into the mesh
// of the streets, and all of the rest is a mesh of its own, with the material of the metro's stairs: no shader of theirs that would have to be made first.
import { GROUND } from '#ground';
import { ALWAYS, CAST, STONE } from './build.js';

const Q = 1 / 50, NONE = new Int16Array(0);

/** What every corner is made of, by its number in the pieces: its colour, its surface as in build.js, and how much it glows. The first two are road, open to the sky and under a roof. */
export const KINDS = { road: null, dry: null, concrete: [0xb3aea3, 0], stone: [0x8d8980, 8], tile: [0xdcd8c9, 2], band: [0x4f7387, 2], ceiling: [0x9d998f, 0], lamp: [0xffe3b4, 0, 13.2] };
const ALL = Object.values(KINDS), DRY = 1, [, , CONCRETE, ROUGH, TILE, BAND, CEILING, LAMP] = ALL.keys();
const linear = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4) * 255;

/** The lamps of real tunnels: their light, how strongly it falls on walls and road, how long and wide each is in metres, how bright (any brighter, and the eye narrows to them by day: the ceiling round them goes black), and `turn` of a road under them, which the material of the streets knows them by. */
const LIGHTS = { sodium: { hue: [1, 0.7, 0.42], falls: 0.09, long: 0.55, wide: 0.17, glow: 1.2, turn: 215 }, white: { hue: [1, 0.95, 0.82], falls: 0.13, long: 1.9, wide: 0.1, glow: 1.2, turn: 175 }, '': { hue: [1, 1, 1], falls: 0.012, turn: 255 } };
const SOOT = [0.79, 0.75, 0.7]; // by how much red, green and blue are darker further in, where no rain washes the walls: by eye against photographs, as what little daylight gets in there is warm in the game
const OPEN = 130; // metres that the walls outside go on like those of the tunnel

/** The tunnel at x, z (TUNNELS in src/cities/athens/tunnels.js), or nothing where the city does not say what its tunnels look like. */
export function tunnel(x, z) {
  let best, least = OPEN;
  for (const t of GROUND.tunnels || NONE) { const d = Math.hypot(t[0] - x, t[1] - z) - t[2]; if (d < least) (least = d), (best = t); }
  return best;
}
/** The lamps of the map moved to where they really hang. P, I: as `deckP` and `deckI`, which stay as they are. */
export function relit(P, I, ox, oz) {
  const lamps = [], more = [];
  for (let v = 0; v < P.length / 4; v++) if (P[v * 4 + 3] === LAMP) lamps.push(v), (v += 3); // the four corners of one: across its near end, along, and back
  const middle = (v) => [(P[v * 4] + P[v * 4 + 12]) / 2, (P[v * 4 + 1] + P[v * 4 + 13]) / 2, (P[v * 4 + 2] + P[v * 4 + 14]) / 2];
  lamps.forEach((v, n) => {
    const a = middle(v), t = tunnel(ox + a[0] * Q, oz + a[1] * Q), { long, wide } = LIGHTS[t?.[4]] || {};
    if (!long || n % (t[6] * 2) > 1) return;
    // the other one of a pair hangs across the road, the same way from the middle: 0.62 of the way to the wall (LAMPS in tools/decks.mjs)
    const d = [P[v * 4 + 4] - P[v * 4], P[v * 4 + 5] - P[v * 4 + 1], P[v * 4 + 6] - P[v * 4 + 2]], l = Math.hypot(d[0], d[1]), u = [d[0] / l, d[1] / l], w = lamps.find((o) => { if (o === v) return false; const b = middle(o), x = b[0] - a[0], y = b[1] - a[1]; return Math.abs(x * u[0] + y * u[1]) < 25 && Math.hypot(x, y) < 700; });
    const b = w === undefined ? a : middle(w), by = w === undefined ? 0 : (1 - t[5] / 0.62) / 2, at = [a[0] + (b[0] - a[0]) * by, a[1] + (b[1] - a[1]) * by];
    for (const s of [0, 0.9]) { // two for each of the map's, which are five metres long
      const from = l * s, to = Math.min(l * 1.2, from + long / Q), side = wide / Q;
      for (const [e, o] of [[from, -side], [to, -side], [to, side], [from, side]]) more.push(at[0] + u[0] * e - u[1] * o, at[1] + u[1] * e + u[0] * o, a[2] + (d[2] / l) * e, LAMP);
    }
  });
  const n = P.length / 4, index = I.filter((_, k) => P[I[k - (k % 3)] * 4 + 3] !== LAMP);
  return [Float32Array.from([...P, ...more]), Uint32Array.from([...index, ...Array.from({ length: more.length / 16 }, (_, k) => [0, 1, 2, 0, 2, 3].map((c) => n + k * 4 + c)).flat()])];
}

/** c: a piece of the city. Returns null, or { road: { pos, nrm, turn, idx }, built: { pos, nrm, col, info, idx }, rails: what a car runs into, [ax, az, bx, bz, from which height, to which] in metres, dark: the square metres under a roof, [x, z, how dark] }. */
export function spans({ s: { deckP: P, deckI: I, rails: R = NONE, dark = NONE } }, ox, oz) {
  if (!P) return null;
  if (GROUND.tunnels && P.includes(LAMP)) [P, I] = relit(P, I, ox, oz);
  const depth = new Map();
  for (let k = 0; k < dark.length; k += 3) depth.set(dark[k] * 1000 + dark[k + 1], dark[k + 2]);
  /** How far inside of a tunnel a corner is: 0 at the mouth or in the open, 1 where no daylight gets to. */
  const inside = (x, z) => { let most = 0; for (const i of [-0.5, 0.5]) for (const j of [-0.5, 0.5]) most = Math.max(most, depth.get(Math.floor(x + i) * 1000 + Math.floor(z + j)) || 0); return Math.max(0, most - 70) / 185; };
  const n = P.length / 4, sum = new Float32Array(n * 3), at = (v) => [P[v * 4] * Q, P[v * 4 + 2] * Q, P[v * 4 + 1] * Q];
  for (let k = 0; k < I.length; k += 3) {
    const [a, b, d] = [at(I[k]), at(I[k + 1]), at(I[k + 2])], [ux, uy, uz, vx, vy, vz] = [b[0] - a[0], b[1] - a[1], b[2] - a[2], d[0] - a[0], d[1] - a[1], d[2] - a[2]];
    for (const v of [I[k], I[k + 1], I[k + 2]]) (sum[v * 3] += uy * vz - uz * vy), (sum[v * 3 + 1] += uz * vx - ux * vz), (sum[v * 3 + 2] += ux * vy - uy * vx);
  }
  const mesh = (mine) => {
    const to = new Int32Array(n).fill(-1), from = [], idx = I.filter((v) => mine(P[v * 4 + 3]));
    idx.forEach((v, k) => { if (to[v] < 0) to[v] = from.push(v) - 1; idx[k] = to[v]; });
    const pos = new Float32Array(from.length * 3), nrm = new Int8Array(from.length * 4);
    from.forEach((v, k) => {
      const l = Math.hypot(sum[v * 3], sum[v * 3 + 1], sum[v * 3 + 2]) || 1;
      pos.set(at(v), k * 3);
      for (let q = 0; q < 3; q++) nrm[k * 4 + q] = (sum[v * 3 + q] / l) * 127;
    });
    return { from, pos, nrm, idx: Uint32Array.from(idx) };
  };
  const road = mesh((k) => !ALL[k]), built = mesh((k) => ALL[k]);
  const known = (v) => GROUND.tunnels && tunnel(ox + P[v * 4] * Q, oz + P[v * 4 + 1] * Q);
  road.turn = Uint8Array.from(road.from, (v) => { if (P[v * 4 + 3] !== DRY) return 0; const t = known(v); return t ? LIGHTS[t[4]].turn : 255; });
  /** What a corner really is made of, as KINDS has it, and the light on it. */
  let streets = -1; // the last corner of a road. The ceilings of tunnels come after all of them, the undersides of bridges before (tools/decks.mjs)
  for (let v = 0; v < P.length / 4; v++) if (P[v * 4 + 3] <= DRY) streets = v;
  const real = (v, x, z) => {
    const kind = P[v * 4 + 3], t = known(v);
    if (!GROUND.tunnels || kind < CONCRETE) return;
    // above the tiles the map has bare concrete up to the ceiling, which is part of the same wall
    const wall = kind === TILE || kind === BAND || (kind === CONCRETE && [4, 3, 2, 1].some((o) => v >= o && P[(v - o) * 4 + 3] === BAND));
    if (kind === LAMP) return t && [0xffffff, 0, ALWAYS + LIGHTS[t[4]].glow, LIGHTS[t[4]].hue];
    if (kind === ROUGH) return [t ? t[3] : 0xa6a298, t?.[7] === 'stone' ? STONE : CAST];
    if (!wall && (kind !== CEILING || v < streets)) return;
    const deep = inside(x, z); // 0 counts too: between a corner with ALWAYS and one without it the ceiling would shine like a lamp at night
    const { hue, falls } = LIGHTS[t?.[4] || ''], near = kind === CEILING ? 0.55 : 1;
    return [kind === CEILING || !t ? 0x8a867d : t[3], wall ? (t?.[7] === 'stone' ? STONE : CAST) : 0, ALWAYS + falls * near * deep, hue.map((c, q) => (1 + (c - 1) * deep) * (1 - SOOT[q] * deep))];
  };
  (built.col = new Uint8Array(built.from.length * 4).fill(255)), (built.info = new Float32Array(built.from.length * 4));
  built.from.forEach((v, k) => {
    const [x, y, z] = at(v), [col, surface, glow = 0, hue] = real(v, x, z) || ALL[P[v * 4 + 3]], nx = sum[v * 3], ny = sum[v * 3 + 1], nz = sum[v * 3 + 2], l = Math.hypot(nx, nz) || 1, flat = Math.abs(ny) > l;
    built.col.set([col >> 16, (col >> 8) & 255, col & 255].map((c, q) => linear(c) * (hue ? hue[q] : 1)), k * 4);
    built.info.set(flat ? [x, z, surface, glow] : [(x * nz - z * nx) / l, y, surface, glow], k * 4);
  });
  return { road, built, rails: Float32Array.from(R, (v, k) => v * Q + (k % 6 > 3 ? 0 : k % 2 ? oz : ox)), dark: Uint8Array.from(dark) }; // a copy: it goes to the page, and the piece stays here
}
