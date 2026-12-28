// Πειραιώς, the OTE building behind its pierced screen. Measured on Mapillary 265246562640313, 970367633845923, 521300419674875, 707230697213601, 812016649781014, 148056894365462, 2011515552363952 and 1631651087233225.
// The map draws the edge of the screen as the wall. Here the wall is the one behind it, 1.6 m back, because the gap with its walkways is open to view at the corner.
import { BIG, DOOR, OFFICE, SMALL, ground, says } from './draw.js';

const AT = [-2103, -52];
const WHITE = 0xf0eeea, SCREEN = 0xf0ece4, BEIGE = 0xe2dbcf, PIER = 0xf2f0ec, STEEL = 0xb4b4b0;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** The pierced sheet: crooked cells, half of them cut by a bar, and the blind bands that run across it. */
const lattice = (seed, wide, bands) => (g, w, h) => {
  ground(g, w, h, '#f3f0e9');
  const r = dice(seed), n = Math.round(wide / 0.3), c = w / n, rows = Math.round(h / c), d = h / rows;
  const at = Array.from({ length: (n + 1) * (rows + 1) }, () => [(r() - 0.5) * 0.36, (r() - 0.5) * 0.36]);
  const P = (i, j) => { const [a, b] = at[j * (n + 1) + i]; return [(i + a) * c, (j + b) * d]; };
  g.fillStyle = '#a29e94';
  const hole = (...p) => {
    const x = p.reduce((s, q) => s + q[0], 0) / p.length, y = p.reduce((s, q) => s + q[1], 0) / p.length, k = p.length === 3 ? 0.56 : 0.68;
    g.beginPath(); for (const q of p) g.lineTo(x + (q[0] - x) * k, y + (q[1] - y) * k); g.fill();
  };
  for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) {
    const a = P(i, j), b = P(i + 1, j), e = P(i + 1, j + 1), f = P(i, j + 1), t = r();
    if (t < 0.3) hole(a, b, e), hole(a, e, f); else if (t < 0.55) hole(a, b, f), hole(b, e, f); else hole(a, b, e, f);
  }
  (g.strokeStyle = '#f3f0e9'), (g.lineWidth = c * 0.75);
  for (const [x0, y0, x1, y1] of bands) g.beginPath(), g.moveTo(x0 * w, y0 * h), g.lineTo(x1 * w, y1 * h), g.stroke();
  (g.fillStyle = 'rgba(140,135,125,.55)'); for (let k = 0; k < 4; k++) g.fillRect((k * w) / 4, 0, 1.5, h); g.fillRect(0, 0, w, 1.5);
};
const evalue = (g, w, h) => {
  lattice(77, 4.6, [])(g, w, h);
  (g.fillStyle = 'rgba(243,240,233,.55)'), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#2f7fb5'), g.beginPath(), g.arc(w * 0.1, h * 0.22, h * 0.13, 0, 7), g.fill(), (g.fillStyle = '#5fbf3c'), g.beginPath(), g.arc(w * 0.13, h * 0.27, h * 0.08, 0, 7), g.fill();
  says(g, 'COSMOTE', w * 0.56, h * 0.24, w * 0.7, 'plain', h * 0.25, '#5f7a84', 700), says(g, 'e-value', w * 0.5, h * 0.68, w * 0.96, 'plain', h * 0.48, '#35b04a', 800);
};
const ote = (g, w, h) => {
  ground(g, w, h, '#f0eeea');
  (g.strokeStyle = '#1d5fa6'), (g.lineWidth = h * 0.07), g.beginPath(), g.ellipse(w / 2, h * 0.4, w * 0.44, h * 0.32, -0.08, 0, 7), g.stroke();
  says(g, 'OTE', w / 2, h * 0.42, w * 0.7, 'plain', h * 0.42, '#1d5fa6', 800);
  // The line under the mark cannot be read on any photo.
  (g.fillStyle = '#1d5fa6'); for (let k = 0; k < 15; k++) if (k !== 6) g.fillRect(w * (0.05 + 0.06 * k), h * 0.86, w * 0.04, h * 0.08);
};
const shutter = (g, w, h) => { ground(g, w, h, '#dddcd8'); (g.fillStyle = '#bdbcb8'); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2); (g.fillStyle = '#9a9994'), g.fillRect(0, h - 4, w, 4); };
const dark = (g, w, h) => { ground(g, w, h, '#4b4d4d'); (g.fillStyle = '#6c6d6b'), g.fillRect(0, h * 0.72, w, h * 0.28); };
const vent = (g, w, h) => { ground(g, w, h, '#8f897e'); (g.fillStyle = '#5c574e'); for (let y = 2; y < h; y += 5) g.fillRect(2, y, w - 4, 2); };

const ring = [[-56.2, 4.4, 2], [-58, 4.6, 1], [-58.7, -2.1, 2], [-45.8, -4.3, 2], [-46.1, -5.8, 2], [-28.3, -9.5, 2], [-27.8, -8.1, 2], [-23.2, -9, 2], [-23.2, -10.6, 2], [-12.6, -12.2, 2], [-23.5, -25.2, 0], [-11.1, -35.2, 1], [8.7, -9.7, 1], [6.1, -8.5, 1], [6.69, -5.61, 1], [-56.06, 6.56, 1]];
const long = (k) => { const a = ring[k], b = ring[(k + 1) % ring.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
const FLOORS = [0, 1, 2, 3].map((k) => 3.3 + 4.05 * k), TOP = 20.2, LOW = 16.8;
const names = ['one', 'two', 'three'];
const sheets = (front, from, to, n, y0, y1, o, first) => Array.from({ length: n * 2 }, (_, k) => {
  const c = k % n, b = (to - from) / n, half = (y1 - y0) / 2, j = Math.floor(k / n);
  return [front, from + b * c, from + b * (c + 1), y0 + half * j, y0 + half * (j + 1), o, names[(c + j * 2 + first) % 3]];
});
const SHUT = [[3, 7.1], [9.1, 10.8], [13.1, 17.7], [18.4, 21.6], [24, 29.2], [30, 32.2]];

const house = {
  name: 'pireos-h24 ote', at: AT, seed: 28299, levels: 5, gf: 3.3, fh: 4.05, back: 0, first: 9, sun: false, paint: WHITE, slab: [0.2, WHITE],
  ring,
  frames: { A: { wall: 14 }, E: { wall: 13 }, O: { wall: 12 }, V: { wall: 11 }, W: { wall: 15 }, B: { wall: 1 } },
  storeys: Object.fromEntries(ring.map((p, k) => [k, p[2] ? [[long(k), 'blind']] : null]).filter((e) => e[1])),
  plain: [['A', 0, null, -0.8, 3.3, 0, BEIGE], ['E', 0, null, -0.8, 3.3, 0, WHITE], ['O', 0, null, -0.8, 3.3, 0, WHITE], ['V', 0, null, -0.8, 3.3, 0, BEIGE], ['W', 0, null, -0.8, 3.3, 0, BEIGE], ['B', 0, null, -0.8, 3.3, 0, BEIGE]],
  panes: [
    ['A', 22.3, 25.2, 0.5, 2.7, 0.04, BIG, OFFICE], ['A', 26, 27.6, 0, 2.6, 0.04, DOOR], ['A', 28.7, 31.2, 0.4, 2.7, 0.04, BIG, OFFICE], ['A', 31.7, 34, 0.4, 2.7, 0.04, BIG, OFFICE],
    ...[0, 1, 2].flatMap((k) => [['E', 0.45, 1.85, 3.85 + 4.05 * k, 5.6 + 4.05 * k, 0.04, BIG, OFFICE, 1, k + 1], ['E', 1.92, 2.8, 3.85 + 4.05 * k, 5.6 + 4.05 * k, 0.04, BIG, OFFICE, 1, k + 1]]),
    ['V', 8.1, 8.95, 0, 2.3, 0.04, DOOR], ['V', 21.9, 23.1, 0, 2.3, 0.04, BIG, SMALL],
  ],
  boxes: [
    // The pavement climbs a metre towards the corner: the telephone there stands that much higher.
    ['A', 1, 63.9, 3.2, TOP, 1.45, 1.6, SCREEN], ['A', 1, 1.15, 3.2, TOP, 0, 1.45, SCREEN],
    ['V', 0.2, 18.8, 2.95, TOP, 1.35, 1.5, SCREEN], ['V', 18.8, 32.3, 2.95, LOW, 1.35, 1.5, SCREEN], ['V', 32.15, 32.3, 2.95, LOW, 0, 1.35, SCREEN],
    // Walkways between wall and screen; the lowest also closes the screen from below.
    ...FLOORS.flatMap((y) => [['A', 1.15, 63.8, y - 0.02, y + 0.12, 0, 1.45, WHITE], ['V', 0.25, 32.1, y - 0.02, y + 0.12, 0, 1.35, WHITE]]),
    ...FLOORS.flatMap((y) => [0.55, 1.05].flatMap((up) => [['A', 63.7, 63.75, y + up, y + up + 0.05, 0, 1.45, STEEL], ['V', 0.3, 0.35, y + up, y + up + 0.05, 0, 1.35, STEEL]])),
    ...Array.from({ length: 19 }, (_, k) => ['A', 1.5 + 3.3 * k, 2 + 3.3 * k, -0.8, 3.28, 0.85, 1.35, PIER]), ['A', 63.35, 63.85, -0.8, 3.28, 0.85, 1.35, PIER],
    ['E', 0.05, 0.2, -0.8, 19.4, 0, 0.14, PIER], ['O', 2.6, 2.75, -0.8, 19.4, 0, 0.14, PIER], ['V', 18.05, 18.2, -0.8, 3.2, 0, 0.14, PIER],
    ['E', 0.7, 1.4, 0, 1.9, 0.35, 0.55, 0xdcb21e], ['E', 0.6, 1.5, 1.9, 3.1, 0.3, 0.85, 0xdcb21e],
    ['E', 1.3, 1.45, 19.5, 23, -2, -1.85, 0x77797a], ['E', 0.8, 1, 21.2, 23.2, -2, -1.85, 0xcfd0ce], ['E', 1.75, 1.95, 21.2, 23.2, -2, -1.85, 0xcfd0ce], ['E', 1.27, 1.48, 21.4, 23.4, -1.6, -1.45, 0xcfd0ce], ['E', 0.8, 1.95, 21.9, 22, -1.96, -1.88, 0x77797a],
  ],
  hedges: [['A', 2, 21.8, 5.3, 1.4], ['A', 34.6, 60.5, 5.3, 1.8]],
  boards: [
    ...sheets('A', 1, 63.9, 8, 3.2, TOP, 1.63, 0), ...sheets('V', 0.2, 18.8, 3, 2.95, TOP, 1.53, 1), ...sheets('V', 18.8, 32.3, 2, 2.95, LOW, 1.53, 0),
    ['A', 56.6, 61.2, 4.4, 6.6, 1.68, 'evalue', 0.2], ['O', 0.25, 2.5, 16.1, 17.9, 0.05, 'ote', 0.15], ['E', 0.45, 2.8, 16, 17.7, 0.04, 'dark'], ['E', 0.7, 1.4, 2.05, 3, 0.88, 'dark'],
    ...SHUT.map(([a, z]) => ['V', a, z, 0, 2.3, 0.05, 'shutter']), ['V', 11.5, 12.3, 0, 1.8, 0.05, 'dark'],
    ...[5, 9.8, 15.4, 20, 26.6].map((u) => ['V', u, u + 0.9, 2.5, 2.72, 0.05, 'vent']),
  ],
  pictures: {
    one: [440, 460, lattice(11, 8, [[0, 0.75, 1, 0.3], [0.35, 1, 0.6, 0.48]])], two: [440, 460, lattice(29, 8, [[0, 0.1, 0.7, 1], [0.45, 0.68, 1, 0.5]])], three: [440, 460, lattice(53, 8, [[0.2, 0, 1, 0.8], [0, 0.6, 0.55, 0.35]])],
    evalue: [500, 240, evalue], ote: [240, 192, ote], shutter: [160, 110, shutter], dark: [32, 32, dark], vent: [60, 18, vent],
  },
  // Evergreens on the photos: the mulberry of the game stands bare, so the orange tree takes their place.
  street: [
    ['clear', 'A', 20.2, 9.2, 2, 'tree'], ['clear', 'A', 45.7, 8.4, 2, 'tree'], ['clear', 'A', 53.8, 8, 2, 'tree'], ['clear', 'E', -7.1, -1.7, 2, 'tree'], ['clear', 'E', -5.9, 6.1, 2, 'tree'],
    ['orange', 'A', 2.9, 4.2, 1.4], ['orange', 'A', 17.4, 4.2, 1.5], ['orange', 'A', 21.4, 4.2, 1.1], ['orange', 'A', 35.8, 4.2, 1.7], ['orange', 'A', 45.3, 4.2, 1.7], ['orange', 'A', 54.2, 4.2, 1.4], ['orange', 'E', 2.4, 1.6, 1.2],
    ['lamp', 'A', 3.4, 6.4], ['lamp', 'A', 24.1, 6.4], ['lamp', 'A', 38.2, 6.4],
  ],
  glows: [['A', 27, 1.4, 3.4, 3, 2.2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '9_26': { 28299: house } };
