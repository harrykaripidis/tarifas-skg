// Λεωφόρος Αλεξάνδρας, the blue glass block with the bank (25_21/5651). Measured on Mapillary 518351809937752 and 105975708720379 (April 2022) for the height and the glass,
// on 187922060322611 and 461721962481181 (July 2022) for the portico and the bank, on 5382629445138153 and 693548751841132 for the garage.
// The curtain wall is painted, because the panes of the game are never as blue as this mirror glass.
import { BIG, OFFICE, ground, says } from './draw.js';

const AT = [1896, -1303];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Mirror glass; open: panes that stand ajar, as [column, row]. */
const glass = (cols, rows, seed, open = []) => (g, w, h) => {
  const r = dice(seed), a = w / cols, b = h / rows;
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#142a5c'), f.addColorStop(0.45, '#1c3b76'), f.addColorStop(1, '#274c88'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) (g.fillStyle = r() < 0.5 ? `rgba(12,24,60,${0.16 * r()})` : `rgba(150,185,235,${0.12 * r()})`), g.fillRect(x * a, y * b, a, b);
  g.fillStyle = '#1a2a50'; for (let x = 0; x <= cols; x++) g.fillRect(x * a - 1, 0, 2, h);
  for (let y = 0; y <= rows; y++) g.fillRect(0, y * b - 1, w, 2);
  for (const [x, y] of open) (g.fillStyle = '#10182c'), g.fillRect(x * a + 2, y * b + 2, a - 4, b - 4), (g.fillStyle = '#5b7fb8'), g.fillRect(x * a + 2, y * b + 2, a - 4, b * 0.3);
};
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 6) g.fillRect(0, y, w, 2); g.fillRect(0, 0, 4, h), g.fillRect(w - 4, 0, 4, h); };
const marble = (g, w, h) => { ground(g, w, h, '#d3d0d2'); (g.fillStyle = '#9d9a9e'); for (const y of [0.27, 0.52, 0.77]) g.fillRect(0, h * y, w, 2); };
function doors(g, w, h) {
  ground(g, w, h, '#e6a312'); (g.fillStyle = '#a9a59c'), g.fillRect(0, h * 0.43, w, 5); for (const x of [0, w / 2 - 2, w - 5]) g.fillRect(x, 0, 5, h);
  for (const x of [w * 0.25, w * 0.75]) {
    (g.fillStyle = '#23305f'), g.fillRect(x - 9, h * 0.26, 18, 16);
    (g.fillStyle = '#8b8d92'), g.fillRect(x - 22, h * 0.53, 44, h * 0.28), (g.fillStyle = '#e8e8e6'), g.fillRect(x - 16, h * 0.54, 32, 10);
    (g.fillStyle = '#22252b'), g.fillRect(x - 15, h * 0.6, 30, h * 0.09), (g.fillStyle = '#3c3f46'), g.fillRect(x - 15, h * 0.71, 30, h * 0.06);
  }
}
const sign = (text) => (g, w, h) => { ground(g, w, h, '#eda716'), says(g, text, w / 2, h * 0.27, w * 0.9, 'plain', h * 0.17, '#27305e'), (g.fillStyle = '#27305e'), g.fillRect(w * 0.4, h * 0.5, w * 0.2, h * 0.32); (g.strokeStyle = '#eda716'), (g.lineWidth = 2); for (let k = 0; k < 3; k++) g.beginPath(), g.moveTo(w * (0.42 + 0.05 * k), h * 0.6), g.lineTo(w * (0.48 + 0.05 * k), h * 0.73), g.stroke(); };
const garage = (n) => (g, w, h) => { ground(g, w, h, '#5b4a4a'); const a = w / n; for (let k = 0; k < n; k++) { (g.fillStyle = '#6f5a58'), g.fillRect(k * a + 8, h * 0.18, a - 16, h * 0.82), (g.fillStyle = '#4a3c3d'); for (let y = h * 0.34; y < h; y += h * 0.16) g.fillRect(k * a + 8, y, a - 16, 2); g.fillRect(k * a + a * 0.35, h * 0.05, a * 0.3, h * 0.08); } };
const milky = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#8fa79f'), f.addColorStop(1, '#6d8781'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#4d5052'); for (const x of [0, w / 2 - 2, w - 4]) g.fillRect(x, 0, 4, h); g.fillRect(0, 0, w, 4), g.fillRect(0, h - 4, w, 4); };

// The game sets a house on the mean height of its corners, and those at the back lie a metre lower than the avenue.
const LIFT = 0.4, up = (at) => (it) => it.map((v, k) => (k === at || k === at + 1 ? v + LIFT : v));
// The kerb falls towards the west, and a rail is level: hence pieces of six metres, each on the height of the pavement there.
const KERB = [0.91, 0.89, 0.87, 0.86, 0.82, 0.76, 0.71, 0.67];
const MARBLE = 0xcbc8ca, FIN = 0x8f8a93, YELLOW = 0xe9a21a, TOP = 33;
const shut = [[2.9, 6.75], [6.85, 10.2], [15.5, 18.2], [32.5, 34.4], [34.5, 38.2], [39.5, 41.65], [41.75, 43.85], [43.95, 46]];
const bank = {
  name: 'alexandras-h5 glass', at: AT, seed: 5651, levels: 8, gf: 8.4, fh: 3.3, back: 0, first: 9, paint: FIN, slab: [0.2, FIN],
  ring: [[-21.4, -5.6, 1], [2.25, 0.25, 1], [25.9, 6.1, 1], [30.5, 4.4, 1], [33.4, 7.9, 2], [30.3, 19.6, 2], [24.2, 24.4, 2], [22.1, 21.8, 2], [7.4, 31.5, 2], [4.1, 26.9, 2], [-7.2, 24.2, 2], [-7, 22.6, 2], [-25.4, 13.2, 0]],
  frames: { N: { wall: 1, from: [0, 0], to: [48.72, 0] }, G: { wall: 2 }, E: { wall: 3 } },
  storeys: { 0: [[24.36, 'blind']], 1: [[24.36, 'blind']], 2: [[4.87, 'blind']], 3: [[4.53, 'blind']] },
  plain: [['N', 0, null, -0.8, 8.4, 0, MARBLE], ['G', 0, null, -0.8, 8.4, 0, MARBLE], ['E', 0, null, -0.8, 8.4, 0, MARBLE]],
  panes: [['N', 14.05, 15.25, LIFT, 3.9 + LIFT, 0.05, BIG, OFFICE]],
  boxes: [
    ['N', 0, 1, 5, TOP, 0, 0.9, FIN], ['N', 47.6, 48.7, 5, TOP, 0, 0.9, FIN], ['N', 1, 2.8, 8.3, 31.5, 0, 0.1, 0x1d2740], ['N', 46, 47.6, 8.3, 31.5, 0, 0.1, 0x1d2740],
    ['N', 1, 47.6, 31.5, TOP, 0, 0.8, 0x565a70],
    ['N', 1, 47.6, 5.9, 8.3, 0, 0.5, 0x2a3a5c], ['N', 1, 47.6, 5, 5.9, 0, 0.6, MARBLE], ['N', 1, 47.6, 4.86, 5, 0, 0.4, 0x3b3a40],
    ...[[1.2, 19], [32.1, 47.4]].flatMap(([a, z]) => [['N', a, z, 4, 4.86, 0, 0.3, 0xd9d7d8], ['N', a, z, 4.36, 4.56, 0.28, 0.33, YELLOW]]),
    ['N', 19, 32.1, 3.9, 5.5, 0, 3.5, MARBLE], ['N', 18.7, 32.4, -0.8, 0.14, 0, 3.8, 0xb5b1b2],
    ...[19.05, 23.05, 27, 30.85].map((u) => ['N', u, u + 1.2, 0, 3.92, 1.8, 3.48, MARBLE]),
    ['N', 8.6, 10.5, 3.6, 4.75, 0.3, 0.6, YELLOW], ['N', 38.5, 40.4, 3.6, 4.75, 0.3, 0.6, YELLOW],
    ['G', 0, 4.87, 7.6, 8.2, 0, 0.6, 0xd9d3cb], ['E', 2, 4.53, 7.6, 8.2, 0, 0.6, 0xd9d3cb],
    ['G', 0, 4.87, 31.5, TOP, 0, 0.5, 0x565a70], ['E', 0, 4.53, 31.5, TOP, 0, 0.5, 0x565a70],
    ['N', 32.7, 33.2, 0.3, 1.6, 8.3, 8.75, 0x2b2a2c],
  ].map(up(3)),
  rails: KERB.map((y, k) => ['N', 6.09 * k, 6.09 * (k + 1), y, 0.95, 9.2, 'bars', 0x26282a]),
  boards: [
    ...[0, 1, 2, 3].map((k) => ['N', 2.8 + 10.8 * k, 13.6 + 10.8 * k, 8.3, 31.5, 0.06, k % 2 ? 'blueB' : 'blueA']),
    ...[0, 1, 2, 3].map((k) => ['N', 1.05 + 11.6 * k, 12.65 + 11.6 * k, 5.92, 8.28, 0.53, 'mezz']),
    ...shut.map(([a, z]) => ['N', a, z, 0, 3.98, 0.05, 'roller']), ...[[20.5, 22.9], [24.5, 26.8], [28.4, 30.6]].map(([a, z]) => ['N', a, z, 0.15, 3.85, 0.05, 'inner']),
    ...[19.05, 23.05, 27, 30.85].map((u) => ['N', u, u + 1.2, 0.14, 3.9, 3.51, 'marble']),
    ['N', 11.5, 14, 0, 3.9, 0.06, 'doors', 0.35], ['N', 8.6, 10.5, 3.6, 4.75, 0.63, 'greek', 0.5], ['N', 38.5, 40.4, 3.6, 4.75, 0.63, 'latin', 0.5],
    ['G', 0.05, 4.82, 8.4, 31.5, 0.06, 'slim'], ['E', 2.1, 4.48, 8.4, 31.5, 0.06, 'slim'], ['G', 0.05, 4.82, 6.2, 7.6, 0.06, 'mezz'], ['E', 2.1, 4.48, 6.2, 7.6, 0.06, 'mezz'],
    ['G', 0.05, 4.6, 2.8, 4.4, 0.06, 'milky'], ['E', 2.2, 4.48, 2.8, 4.4, 0.06, 'milky'], ['G', 0.05, 4.6, -0.3, 1.9, 0.06, 'garage2'], ['E', 2.2, 4.48, -0.3, 1.9, 0.06, 'garage1'],
  ].map(up(3)),
  pictures: {
    blueA: [324, 690, glass(7, 14, 11, [[1, 0]])], blueB: [324, 690, glass(7, 14, 29, [[3, 0]])], slim: [140, 690, glass(3, 14, 7, [[1, 6]])], mezz: [348, 72, glass(8, 1, 5)],
    roller: [200, 200, roller('#90909b', '#6f6f7b')], inner: [120, 190, roller('#66636a', '#4b494f')], marble: [96, 300, marble], doors: [200, 312, doors], greek: [228, 138, sign('ΤΡΑΠΕΖΑ ΠΕΙΡΑΙΩΣ')], latin: [228, 138, sign('PIRAEUS BANK')],
    garage2: [300, 145, garage(2)], garage1: [150, 145, garage(1)], milky: [280, 98, milky],
  },
  glows: [['N', 12.8, 1.3, 3, 2.4, 2, 1]],
  street: [['clear', 'N', 5.9, 8.8, 2, 'tree'], ['clear', 'N', 15.4, 8.7, 2, 'tree'], ['mulberry', 'N', 25.3, 8.2], ['mulberry', 'N', 37.6, 8.2], ['scooter', 'N', 41.5, 2.2], ['scooter', 'N', 43.3, 2.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '25_21': { 5651: bank } };
