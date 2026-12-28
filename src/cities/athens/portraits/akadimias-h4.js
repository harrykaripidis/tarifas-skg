// Ακαδημίας near Σύνταγμα: the office block of black glass and white marble fins. Measured on Mapillary 2980664888899109, 3239975539651144 and 1240532183398381 (August 2022).
// Two photographs agree on its columns only if the front stands 2.4 m behind the line of the map and is 5 m shorter at the south end: hence the ring.
// The glass of the storeys hangs before that of the ground floor, so the ring is the ground floor and the storeys are boxes in front of it.
import { BIG, OFFICE, ground } from './draw.js';

const AT = [245, -128];
const MARBLE = 0xe2ded3, BLACK = 0x131518, SLATE = 0x2b3037, STONE = 0x453d32, IRON = 0x17181a, CREAM = 0xc9bfa8, RED = 0x6d2429, EARTH = 0x54432f;
const GF = 5.7, FH = 3.55, TOP = GF + 7 * FH, LONG = 48.85, SIDE = 11.8;

/** The street climbs 3 m along the house: what stands before it goes up in steps, each on its own bit of ground. Heights are those of the game. */
const G = (u, o) => -1.24 + 0.06 * u + 0.04 * o;
const steps = (a, z, o, make) => { const n = Math.ceil((z - a) / 4), d = (z - a) / n; return [...Array(n).keys()].map((k) => make(a + d * k, a + d * (k + 1), G(a + d * (k + 0.5), o))); };

/** The hall behind black glass: rooms of the game would show goods there. */
const glass = (g, w, h) => {
  ground(g, w, h, '#0e1012'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#1d2125'), f.addColorStop(0.5, '#0f1214'), f.addColorStop(1, '#191d1f'), (g.fillStyle = f), g.fillRect(0, h * 0.02, w, h * 0.96);
  (g.fillStyle = 'rgba(150,165,170,.07)'), g.fillRect(0, h * 0.47, w, h * 0.09), g.fillRect(w * 0.58, h * 0.1, w * 0.12, h * 0.8);
  (g.fillStyle = '#2b2d2f'), g.fillRect(w / 2 - 2, 0, 4, h), g.fillRect(0, h * 0.2, w, 3);
};
const key = (g, w, h) => {
  ground(g, w, h, '#6b6153'), (g.fillStyle = '#3b352d'), g.fillRect(0, 0, w, 3), g.fillRect(0, h - 4, w, 4), (g.lineWidth = 4);
  for (let k = 0; k < 5; k++) { const x = (w * (k + 0.5)) / 5, a = h * 0.3; (g.strokeStyle = '#3b352d'), g.strokeRect(x - a, h / 2 - a, 2 * a, 2 * a), (g.fillStyle = '#93866f'), g.fillRect(x - a * 0.4, h / 2 - a * 0.4, a * 0.8, a * 0.8); }
};

/** One front: columns from the ground to the roof, and between them two thin fins that stop at each frieze. */
const front = (f, long, bays, from) => {
  const step = (long - 0.42) / bays, at = (k) => 0.21 + step * k, all = [...Array(bays).keys()];
  return {
    boxes: [
      [f, from, long, GF, 15.5, 0, 0.45, BLACK], [f, from, long, 15.5, TOP, 0, 0.45, SLATE], [f, from, long, GF - 0.25, GF, 0, 0.52, STONE],
      ...[...all, bays].map((k) => [f, at(k) - 0.21, at(k) + 0.21, -1.9, TOP, 0, 1, MARBLE]),
      ...all.flatMap((k) => [1, 2].flatMap((j) => [[GF - 0.1, 15.4], [16.4, 29.55]].map(([a, z]) => [f, at(k + j / 3) - 0.09, at(k + j / 3) + 0.09, a, z, 0.4, 0.8, MARBLE]))),
    ],
    panes: [
      ...[0, 1, 2, 3, 4, 5, 6].map((k) => [f, at(0), at(bays), GF + FH * k + 0.45, GF + FH * k + (k === 2 || k === 6 ? 2.5 : 2.95), 0.49, BIG, OFFICE, bays * 3, k + 1]),
    ],
    boards: all.flatMap((k) => [[f, at(k) + 0.22, at(k + 1) - 0.22, -1.6, GF - 0.27, 0.04, 'glass'], ...[[15.5, 16.35], [29.65, TOP]].map(([a, z]) => [f, at(k) + 0.22, at(k + 1) - 0.22, a, z, 0.5, 'key'])]),
  };
};
const N = front('N', LONG, 14, -0.45), S = front('S', SIDE, 3, 0);

const bed = (a, z) => [...steps(a, z, 9.55, (u, v, y) => ['N', u, v, y - 0.5, y + 0.25, 8.8, 10.3, RED]), ...steps(a + 0.18, z - 0.18, 9.55, (u, v, y) => ['N', u, v, y, y + 0.28, 8.98, 10.12, EARTH])];
const FENCE = [[-5, 35.3], [38.5, LONG]];
const fins = {
  name: 'akadimias-h4 fins', at: AT, seed: 28034, levels: 8, gf: GF, fh: FH, back: 0, first: 1, paint: 0xcfcabd, slab: [0.2, MARBLE],
  // two corners in the middle of the long wall: the tests measure from the corners how far a thing is from its house
  ring: [[-13.16, -16.05, 2], [-1.52, -14.28, 1], [-4.067, 1.803, 1], [-6.613, 17.887, 1], [-9.16, 33.97, 1], [-20.8, 32.2, 2]],
  frames: { B: { wall: 0 }, N: { wall: 3, from: [0, 0], to: [LONG, 0] }, S: { wall: 4 } },
  storeys: { 0: [[SIDE, 'blind']], 1: [[LONG / 3, 'blind']], 2: [[LONG / 3, 'blind']], 3: [[LONG / 3, 'blind']], 4: [[SIDE, 'blind']] },
  plain: [['N', 0, null, -1.9, GF, 0, BLACK], ['S', 0, null, -1.9, GF, 0, BLACK], ['B', 0, null, -1.9, GF, 0, CREAM]],
  panes: [...N.panes, ...S.panes],
  boxes: [
    ...N.boxes, ...S.boxes, ['N', -1, LONG, TOP, TOP + 0.95, -0.4, 1.02, MARBLE], ['S', 0, SIDE, TOP, TOP + 0.95, -0.4, 1.02, MARBLE],
    ...FENCE.flatMap(([a, z]) => steps(a, z, 6.9, (u, v, y) => ['N', u, v, y - 0.6, y + 0.35, 6.75, 7.05, CREAM])), ...bed(4, 19.6), ...bed(22.6, 34.2), ...bed(38.9, LONG),
    // the guard's booth behind the gate, and the dark mesh cabinet beside it
    ...[[40.35, 42.25, -0.4, 0.95, 2.2, 4, 0xd9d8d0], [40.42, 42.18, 0.95, 2.3, 2.27, 3.93, 0x8fa09f], [40.15, 42.45, 2.3, 2.52, 2, 4.2, 0xe4e3dc], ...[40.35, 41.24, 42.13].map((u) => [u, u + 0.12, 0.95, 2.3, 3.88, 4, 0xd9d8d0]), [36.5, 38.5, -0.4, 2.4, 1.5, 2.5, 0x303234]]
      .map(([a, z, low, high, ...more]) => ['N', a, z, low + G(a, 3), high + G(a, 3), ...more]),
  ],
  rails: [...FENCE.flatMap(([a, z]) => steps(a, z, 6.9, (u, v, y) => ['N', u, v, y + 0.35, 1.05, 6.9, 'bars', IRON])), ['N', 35.3, 38.5, G(36.9, 6.9) + 0.1, 1.35, 6.9, 'bars', IRON]],
  boards: [...N.boards, ...S.boards],
  pictures: { key: [220, 62, key], glass: [200, 460, glass] },
  street: [
    ...[[-1.5, 10.5], [6.2, 10.7], [11.8, 10.7], [31.9, 12.9], [41.4, 13.1]].map(([u, o]) => ['clear', 'N', u, o, 1.5, 'tree']),
    // the hedge is of single thickets, since these find the ground by themselves
    ...FENCE.flatMap(([a, z]) => Array.from({ length: Math.floor((z - a) / 1.3) }, (_, k) => ['thicket', 'N', a + 0.7 + 1.3 * k, 6, 0.8])),
    ['plane', 'N', 8.4, 9.55, 1], ['plane', 'N', 18.6, 9.55, 1], ['mulberry', 'N', 23.6, 9.55, 1.4], ['mulberry', 'N', 27.1, 9.55, 0.9], ['plane', 'N', 33.3, 9.55, 0.9], ['plane', 'N', 40, 9.55, 1.1], ['plane', 'N', 45.1, 9.55, 1.1],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_26': { 28034: fins } };
