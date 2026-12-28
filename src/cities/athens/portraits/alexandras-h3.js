// The hall with the turquoise screens behind Λεωφόρος Αλεξάνδρας. Mapillary 1958827154461227, 2007317336277875 and 254637773641993 (January 2023), 2085259294977494, 479030043980064 and 5553350574676740 (February 2022).
// The list called it a pharmacy pavilion: that is the dark neighbour to the south, whose hoarding shows in 5553350574676740.
// Both streets climb in reality and the game is flat: the terrace to the north is therefore a compromise between its two ends.
import { BIG, OFFICE, ground, says } from './draw.js';

const AT = [1405, -1493];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const TAUPE = 0x877d79, GREY = 0x83888d, WHITE = 0xe8ecef, TEAL = 0x55c4b4, IRON = 0x3f4043, MARBLE = 0xcfcac2;

const screen = (n, seed) => (g, w, h) => {
  const r = dice(seed), b = w / n; ground(g, w, h, '#6fd9c8');
  for (let k = 0; k < n; k++) {
    for (let j = 0; j < 11; j++) for (let x = 0.06 + 0.1 * r(); x < 0.86;) {
      const a = Math.min(0.12 + 0.3 * r(), 0.94 - x);
      (g.fillStyle = r() < 0.7 ? '#33504f' : '#7d8f8c'), g.fillRect((k + x) * b, h * (0.06 + 0.082 * j), a * b, h * 0.036), (x += a + 0.07);
    }
    (g.fillStyle = '#2d6660'), g.fillRect(k * b - 1.5, 0, 3, h);
  }
};
/** Dark glass that mirrors the houses opposite: what lies behind it is never seen by day. */
const glass = (cols, bar, seed) => (g, w, h) => {
  const r = dice(seed), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#5f7282'), f.addColorStop(1, '#2a3136'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let x = 0; x < w;) { const a = w * (0.06 + 0.1 * r()), top = h * (0.15 + 0.35 * r()); (g.fillStyle = ['#6e625c', '#57534f', '#7b7269', '#46504f'][Math.floor(4 * r())]), g.fillRect(x, top, a, h); (g.fillStyle = 'rgba(25,30,34,.55)'); for (let y = top + 8; y < h; y += h * 0.17) g.fillRect(x + a * 0.15, y, a * 0.7, h * 0.07); x += a; }
  (g.fillStyle = '#25282b'); for (let k = 0; k <= cols; k++) g.fillRect((w * k) / cols - 2.5, 0, 5, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5); if (bar) g.fillRect(0, h * bar - 2, w, 4);
};
const jw = (g, w, h) => { ground(g, w, h, '#f2f4f5'), (g.fillStyle = '#4a90c4'), g.fillRect(4, 4, w - 8, h - 8), says(g, 'JW', w * 0.56, h * 0.36, w * 0.6, 'plain', h * 0.34, '#ffffff'), says(g, '.ORG', w * 0.5, h * 0.7, w * 0.8, 'plain', h * 0.3, '#ffffff'); };
const vent = (g, w, h) => { ground(g, w, h, '#a3948b'), (g.fillStyle = '#5b504b'); for (let x = 5; x < w - 4; x += 8) for (let y = 5; y < h - 4; y += 8) g.fillRect(x, y, 5, 5); };

// [front, from, to, foot, top, how far out]
const SCREENS = [
  ['N', 7.2, 9, 7.5, 9.4, 1.5], ['N', 9.7, 11.5, 7.5, 9.4, 1.5], ['N', 11.9, 13.7, 7.5, 9.4, 1.5], ['N', 14, 21.6, 7.5, 9.4, 1.5],
  ['N', 4, 5.8, 10.6, 12.5, 1.5], ['N', 6.5, 8.3, 10.6, 12.5, 1.5], ['N', 8.6, 10.4, 10.6, 12.5, 1.5], ['N', 10.6, 19.6, 10.6, 12.5, 1.5], ['N', 19.6, 28.6, 11.3, 13.2, 1.5],
  ['N', 2.5, 4.3, 14, 15.9, 1.5], ['N', 5.2, 7, 14, 15.9, 1.5], ['N', 7.2, 9, 14, 15.9, 1.5], ['N', 9.2, 18.9, 14, 15.9, 1.5], ['N', 18.9, 28.6, 14, 15.9, 1.5],
  ['W', -1.5, 7.9, 11.3, 13.8, 1.9], ['W', 7.9, 17, 11.3, 13.8, 1.9],
  ['S', -1.8, 0.7, 11.3, 13.8, 1.4], ['S', 1.7, 4.2, 11.3, 13.8, 1.4], ['S', 4.6, 7.1, 11.3, 13.8, 1.4], ['S', 7.4, 17.4, 11.3, 13.8, 1.4],
  ['S', -0.8, 1.7, 13.85, 16.35, 1.4], ['S', 2.6, 5.1, 13.85, 16.35, 1.4], ['S', 5.4, 15.4, 13.85, 16.35, 1.4],
  ['S', 0.4, 2.9, 16.4, 18.9, 1.4], ['S', 3.8, 13.8, 16.4, 18.9, 1.4],
];
const struts = SCREENS.filter(([f]) => f === 'N').flatMap(([f, a, z, y, , o]) => { const n = Math.max(1, Math.round((z - a) / 3)); return Array.from({ length: n }, (_, k) => { const u = a + ((z - a) * (k + 0.5)) / n; return [f, u - 0.04, u + 0.04, y + 0.2, y + 0.3, 0, o, 0x3f9c90]; }); });

const hall = {
  name: 'alexandras-h3 hall', at: AT, seed: 4840, levels: 5, gf: 5.2, fh: 2.85, back: 0, first: 9, sun: false, paint: TAUPE, slab: [0.2, WHITE],
  ring: [[-1.9, -16.5, 1], [26.1, -10.3, 2], [22.6, 4.9, 2], [-5.3, -1.4, 1]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, S: { wall: 2 }, W: { wall: 3 }, A: { wall: 3, from: [7, -3], to: [15.5, -3] }, end: { wall: 3, from: [7, 0], to: [7, -3] } },
  storeys: { 0: [[28.62, 'blind']], 1: [[15.5, 'blind']], 2: [[28.62, 'blind']], 3: [[15.5, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.2, 0, TAUPE], ['E', 0, null, -0.8, 5.2, 0, TAUPE], ['S', 3, null, -0.8, 5.2, 0, TAUPE], ['W', 0, 7, -0.8, 5.2, 0, TAUPE], ['A', 0, null, -0.8, 5.2, 0, 0x7d706b], ['end', 0, null, -0.8, 5.2, 0, TAUPE]],
  panes: [
    
    ['N', 7.3, 12.9, 5.8, 7.2, 0.04, BIG, OFFICE, 4, 1], ['N', 14.2, 20.4, 5.8, 7.2, 0.04, BIG, OFFICE, 4, 1], ['N', 7.3, 20.4, 9.2, 10.4, 0.04, BIG, OFFICE, 8, 2], ['N', 7.3, 20.4, 12.1, 13.3, 0.04, BIG, OFFICE, 8, 3],
    ['S', 8.6, 11.6, 5.5, 7.5, 0.04, BIG, OFFICE, 2, 1], ['S', 8.6, 11.6, 8.9, 10.45, 0.04, BIG, OFFICE, 2, 2],
  ],
  boxes: [
    ['N', 2, 21.6, 4.9, 5.35, 0, 2, WHITE], ['W', -1.6, 17.1, 10.5, 11.3, 0, 2, WHITE], ['S', 0, 17.4, 10.52, 11.28, 0, 1.5, WHITE], ['N', 21.6, 28.6, 10.52, 11.28, 0, 1.55, WHITE],
    ['N', 21.9, 24, 1.3, 10.5, 0, 0.35, TAUPE], ['S', 3.1, 3.24, 0, 10.5, 0, 0.14, 0x77787a], ['W', 15.3, 15.5, 5.5, 10.45, 0, 0.1, IRON],
    // the terrace, its planters and the steps at the west end
    ['N', 0.8, 23, -0.8, 1.3, 0, 1.75, GREY], ['N', 0.8, 4, 1.3, 1.5, 1.6, 1.8, GREY], ['N', 13.2, 23, -0.8, 1.95, 1.6, 1.85, GREY], ['N', 24.8, 28.4, -0.8, 0.95, 0, 1.75, GREY],
    ...[0, 1, 2, 3, 4, 5, 6].map((k) => ['N', 23, 24.8, -0.8, 1.3 - 0.18 * k, 0.24 * k, 0.24 * (k + 1), MARBLE]),
    ['W', 7, 15.5, -0.8, 0.9, -3, 0, 0x8b8682], ['W', 7, 13.6, -0.8, 1.3, 0, 0.18, GREY], ['W', 7, 13.6, 1.3, 1.36, -0.03, 0.22, WHITE],
    ...Array.from({ length: 18 }, (_, k) => ['S', 0.4 + 0.3 * k, 0.4 + 0.3 * (k + 1), -0.8, 0.17 * (k + 1), 0.02, 1.9, MARBLE]), ['S', 5.8, 12, -0.8, 3.06, 0.02, 1.9, MARBLE],
    ['S', 0.4, 6.4, -0.8, 0.7, 1.95, 3.6, GREY], ['S', 6.4, 12, -0.8, 4, 1.95, 2.2, 0xa39c98],
    ...SCREENS.map(([f, a, z, y, t, o]) => [f, a, z, y, t, o - 0.05, o, TEAL]), ...struts,
  ],
  floors: [['W', [[7, 0], [15.5, 0], [15.5, -3], [7, -3]], 5.18, false, 0x85786f]],
  rails: [...[0, 1, 2, 3, 4, 5].map((k) => ['S', 0.4 + 0.9 * k, 1.3 + 0.9 * k, 0.51 * (k + 1), 0.9, 1.85, 'bars', IRON]), ['N', 4, 13.2, 1.3, 1, 1.68, 'bars', IRON], ['N', 24.9, 28.3, 0.95, 0.9, 1.6, 'bars', IRON], ['W', 7.1, 15.4, 0.9, 1, -0.15, 'bars', IRON], ['S', 5.8, 12, 3.06, 0.95, 1.85, 'bars', IRON]],
  boards: [
    ['N', 7.3, 12.9, 1.32, 3.9, 0.05, 'alexandras-h3 entrance', 0.08], ['N', 14.6, 20.6, 2.6, 4.2, 0.05, 'alexandras-h3 band', 0.05], ['N', 24.2, 27.8, 1.4, 10.4, 0.05, 'alexandras-h3 tall', 0.05],
    ['W', 4.6, 15.45, 5.5, 7.7, 0.05, 'alexandras-h3 band', 0.05], ['W', 4.6, 15.45, 8.9, 10.45, 0.05, 'alexandras-h3 band', 0.05], ['S', 0.05, 2.1, 5.5, 7.7, 0.05, 'alexandras-h3 pane', 0.05], ['S', 0.05, 2.1, 8.9, 10.45, 0.05, 'alexandras-h3 pane', 0.05],
    ['A', 1, 2, 0.92, 3.2, 0.05, 'alexandras-h3 pane'], ['A', 2.8, 4.8, 1.9, 3.2, 0.05, 'alexandras-h3 pane', 0.05], ['A', 5.6, 7.6, 1.9, 3.2, 0.05, 'alexandras-h3 pane', 0.05],
    ['N', 3.5, 4.5, 2.9, 3.9, 0.06, 'alexandras-h3 jw', 0.1], ['N', 16.2, 17.7, 4.4, 4.75, 0.05, 'alexandras-h3 vent'], ['N', 18.7, 20.2, 4.4, 4.75, 0.05, 'alexandras-h3 vent'],
    ...SCREENS.map(([f, a, z, y, t, o]) => [f, a, z, y, t, o + 0.03, z - a > 5 ? 'alexandras-h3 screens' : 'alexandras-h3 screen'])],
  pictures: { 'alexandras-h3 entrance': [480, 220, glass(6, 0.18, 5)], 'alexandras-h3 band': [700, 142, glass(8, 0.5, 11)], 'alexandras-h3 tall': [220, 550, (g, w, h) => { glass(3, 0, 31)(g, w, h); for (let k = 1; k < 7; k++) g.fillRect(0, (h * k) / 7, w, 4); }], 'alexandras-h3 pane': [150, 160, glass(1, 0.55, 3)], 'alexandras-h3 jw': [110, 110, jw], 'alexandras-h3 vent': [150, 36, vent], 'alexandras-h3 screen': [180, 180, screen(1, 7)], 'alexandras-h3 screens': [700, 170, screen(4, 23)] },
  // the cypresses of the planters are too slim, and stand too high, for a tree of the street
  rounds: [[20.2, 1.8, 3.9], [21.6, 1.8, 4.1], [26.4, 0.9, 3]].flatMap(([u, y, t]) => [[0, 0.3, 0.2], [0.3, 0.6, 0.23], [0.6, 0.82, 0.16], [0.82, 1, 0.08]].map(([a, z, d]) => ['N', u, 1.3, d, y + (t - y) * a, y + (t - y) * z, 0x2f4a2a])),
  street: [['clear', 'W', 13.3, 0.9, 1.5, 'tree'],
    ['bush', 'S', 1.6, 2.8, 1.1], ['bush', 'S', 3.4, 2.8, 1.3], ['bush', 'S', 5.2, 2.8, 1.3]],
  // a hedge begins at the pavement: these stand inside the terrace and only their tops look out
  hedges: [['N', 13.6, 22.6, 1.25, 2.4], ['N', 1, 3.8, 1.25, 1.95], ['N', 25.2, 28, 1.1, 1.25]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '23_21': { 4840: hall } };
