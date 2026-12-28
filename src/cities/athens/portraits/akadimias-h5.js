// Ακαδημίας, the long ochre public building with the pediment. Measured on Mapillary 774538463629012, 2199147060263801, 400988665528584, 881149716603220, 764306944867255 and 1189434341609161 (August 2022).
// The photographs show the avenue front and its north side only: the other walls repeat the same windows without relief.
import { ground } from './draw.js';

const OCHRE = 0xe8cda4, TRIM = 0xdad3c4, MARBLE = 0xcfcac0, TILE = 0x8a6a55;
// The map's zero for this house lies about a metre under the pavement of the avenue, since the ground falls away to the north.
const UP = 1, EAVES = 11.8 + UP, SPLIT = 5.8 + UP;
const LONG = [6.79, 31.21, 21.19, 17.7, 24.36, 0.82, 11.98, 0.79, 24.37, 17.7, 21.17, 6.82, 31.19, 21.17, 17.7, 24.35, 1.4, 11.99, 1.4, 24.36, 17.71, 21.17];
const F = (i) => `w${i}`;
const each = (f) => LONG.flatMap((long, i) => f(i, long));

/** Dark casements behind a grille, in a pale surround. */
const casement = (grille) => (g, w, h) => {
  ground(g, w, h, '#d6cfc0');
  const x = w * 0.15, y = h * 0.1, a = w * 0.7, b = h * 0.84;
  (g.fillStyle = '#a89f8c'), g.fillRect(x - 4, y - 4, a + 8, b + 4), (g.fillStyle = '#20302a'), g.fillRect(x, y, a, b);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) {
    const f = g.createLinearGradient(0, y, 0, y + b); f.addColorStop(0, '#3c4644'), f.addColorStop(1, '#161b1c');
    (g.fillStyle = f), g.fillRect(x + a * (0.07 + 0.46 * c), y + b * (0.03 + 0.243 * r), a * 0.4, b * 0.215);
  }
  if (grille) { (g.fillStyle = '#0f1413'); for (let k = 1; k < 7; k++) g.fillRect(x + (a * k) / 7 - 1, y, 2, b); for (const k of [0.2, 0.5, 0.8]) g.fillRect(x, y + b * k, a, 3); }
};
function portal(g, w, h) {
  ground(g, w, h, '#24211f'); (g.strokeStyle = '#3b3632'), (g.lineWidth = 3);
  for (let c = 0; c < 2; c++) for (let r = 0; r < 4; r++) g.strokeRect(w * (0.07 + 0.47 * c), h * (0.03 + 0.243 * r), w * 0.39, h * 0.2);
  (g.fillStyle = '#0e0d0c'), g.fillRect(w / 2 - 2, 0, 4, h);
}
function scrawl(g, w, h) {
  ground(g, w, h, '#cfcac0'); (g.strokeStyle = '#b5434a'), (g.lineWidth = 3), g.beginPath();
  for (let k = 0; k < 24; k++) { const x = w * (0.02 + 0.04 * k); if (k % 6 === 5) continue; g.moveTo(x, h * 0.7), g.bezierCurveTo(x + 4, h * (0.1 + 0.05 * (k % 4)), x + 14, h * 0.95, x + 13, h * (0.3 + 0.07 * (k % 3))); }
  g.stroke();
}

const row = (from, step, n) => Array.from({ length: n }, (_, k) => from + step * k);
const seen = { 3: row(2.7, 3.2, 5), 4: row(1.4, 3, 5), 6: [2.5, 6, 9.5], 8: row(10.97, 3, 5) };
const unseen = { 0: row(1.9, 3, 2), 1: row(2.1, 3, 10), 2: row(3, 3.04, 6), 9: row(2.45, 3.2, 5), 20: row(2.45, 3.2, 5) };
const LOW = [2 + UP, 4.7 + UP], HIGH = [6.8 + UP, 9.4 + UP], HALF = 0.85;
const places = (set) => Object.entries(set).flatMap(([i, us]) => us.flatMap((u) => [[+i, u, ...LOW, 'low'], [+i, u, ...HIGH, 'high']])).filter(([i, u, , , kind]) => !(i === 6 && u === 6 && kind === 'low'));

// The cornice turns the outer corners only there; at the inner ones it would run into the next wall.
const turns = { 3: [1, 1], 4: [0, 1], 6: [1, 1], 8: [1, 0], 9: [1, 1] };
const band = (y0, y1, out, col) => each((i, long) => { const [a, z] = turns[i] ?? [0, 0], up = 0.012 * (i % 3); return [[F(i), -a * out, long + z * out, (y0 < 0 ? y0 : y0 + UP) + up, y1 + UP + up, 0, out, col]]; });

const STEPS = 36, RISE = 0.058, REACH = 6.6;
const pediment = row(0, 1, STEPS).flatMap((k) => {
  const half = REACH * (1 - k / STEPS), y = EAVES + 0.03 + RISE * k, rake = Math.min(0.95, half);
  return [['w6', 6 - half, 6 + half, y, y + RISE, -0.4, 0.02, OCHRE], ['w6', 6 - half - 0.1, 6 + half + 0.1, y, y + RISE + 0.02, -7, -0.4, TILE],
    ['w6', 6 - half, 6 - half + rake, y, y + RISE, 0.02, 0.5, TRIM], ['w6', 6 + half - rake, 6 + half, y, y + RISE, 0.02, 0.5, TRIM]];
});

const house = {
  name: 'akadimias-h5 ochre', at: [-34, -615], seed: 11588, levels: 2, gf: SPLIT, fh: EAVES - SPLIT, back: 0, first: 9, paint: OCHRE, slab: [0.2, TRIM], worn: 0.06,
  ring: [[-54.8, 19.6, 1], [-49.3, 15.6, 1], [-23.3, -1.6, 2], [-35.3, -19, 1], [-20.6, -28.9, 1], [-7, -8.8, 2], [-6.3, -9.2, 1], [0.4, 0.7, 2], [-0.2, 1.1, 1], [13.5, 21.3, 2], [-1.2, 31.2, 2],
    [-12.9, 13.6, 2], [-18.5, 17.5, 2], [-44.5, 34.8, 2], [-32.4, 52.2, 2], [-47.1, 62.1, 2], [-60.8, 41.9, 2], [-61.9, 42.7, 2], [-68.7, 32.8, 2], [-67.5, 32, 2], [-81.2, 11.9, 1], [-66.5, 2, 2]],
  frames: Object.fromEntries(LONG.map((_, i) => [F(i), { wall: i }])),
  storeys: Object.fromEntries(LONG.map((long, i) => [i, [[long, 'blind']]])),
  plain: each((i) => [[F(i), 0, null, -0.8, SPLIT, 0, OCHRE]]),
  boxes: [
    ...band(-0.8, 1.05, 0.1, MARBLE), ...band(1.05, 1.2, 0.16, TRIM), ...band(9.95, 10.3, 0.12, TRIM), ...band(11.1, 11.4, 0.4, TRIM), ...band(11.4, 11.68, 0.75, TRIM), ...band(11.68, 11.8, 0.85, TILE),
    ...places(seen).flatMap(([i, u, y0, y1]) => [[F(i), u - HALF - 0.12, u + HALF + 0.12, y1, y1 + 0.16, 0, 0.24, TRIM], [F(i), u - HALF - 0.08, u + HALF + 0.08, y0 - 0.16, y0, 0, 0.2, TRIM],
      [F(i), u - HALF, u - HALF + 0.24, y0, y1, 0, 0.12, TRIM], [F(i), u + HALF - 0.24, u + HALF, y0, y1, 0, 0.12, TRIM]]),
    ['w6', 4.75, 5.15, 0.9 + UP, 4.9 + UP, 0, 0.2, TRIM], ['w6', 6.85, 7.25, 0.9 + UP, 4.9 + UP, 0, 0.2, TRIM], ['w6', 4.6, 7.4, 4.9 + UP, 5.3 + UP, 0, 0.35, TRIM],
    ...row(0, 1, 5).map((k) => ['w6', 4.6 - 0.3 * (4 - k), 7.4 + 0.3 * (4 - k), -0.8, UP + 0.2 * (k + 1), 0, 0.7 + 0.3 * (4 - k), MARBLE]),
    ...pediment,
  ],
  boards: [
    ...places(seen).map(([i, u, y0, y1, kind]) => [F(i), u - HALF, u + HALF, y0, y1, 0.05, kind]), ...places(unseen).map(([i, u, y0, y1, kind]) => [F(i), u - HALF, u + HALF, y0, y1, 0.05, kind]),
    ['w6', 5.15, 6.85, 1 + UP, 4.9 + UP, 0.06, 'portal'], ['w3', 1.6, 6.4, 0.35 + UP, 0.95 + UP, 0.13, 'scrawl'],
  ],
  pictures: { low: [170, 270, casement(true)], high: [136, 208, casement(false)], portal: [170, 390, portal], scrawl: [480, 60, scrawl] },
  street: [
    ['clear', 'w3', 0.2, 4, 1.5, 'tree'], ['clear', 'w3', 8.9, 3.6, 1.5, 'tree'],
    ['clear', 'w4', 20.7, 17.2, 3, 'tree'], ['orange', 'w4', 18.4, 13.4], ['orange', 'w4', 12, 3.7], ['orange', 'w4', 20.9, 3.7], ['orange', 'w6', 11, 3.2], ['orange', 'w8', 14.8, 3.5], ['orange', 'w8', 21, 3.5],
    ['kiosk', 'w8', 18, 3, 2.2], ['bench', 'w4', 0.9, 1.2, 0], ['bench', 'w4', 7, 1.2, 0], ['bench', 'w4', 14.3, 1.2, 0],
  ],
};

export const PORTRAITS = { '17_24': { 11588: house } };
