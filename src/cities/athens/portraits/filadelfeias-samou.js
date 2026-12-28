// Φιλαδελφείας with Σάμου. Measured on Mapillary 133164572409562, 1860715514320208, 274901464828133, 706853524059798, 730331281744844, 354673763434742, 662069878332000, 749346776452075, 1065498797384004 and 1412219829201069 (February 2022).
// The map draws the hotel round its balconies: the walls stand 1.25 m further in, so that the balconies end where the map has the house.
import { BIG, DOOR, MARKET, OFFICE, WINDOW, ground, says } from './draw.js';

const AT = [-1138, -1853];
const upTo = (n) => Array.from({ length: n }, (_, k) => k);

const WHITE = 0xe6e2d8, BEIGE = 0xb8ab98, IRON = 0x2f2d2b;
/** The soffit is painted under the bow because the lower edge of these balconies is cut in waves. */
const wave = (g, w, h) => {
  ground(g, w, h, '#e6e2d8'); (g.fillStyle = '#8b8172'), g.beginPath(), g.moveTo(w * 0.05, h), g.bezierCurveTo(w * 0.16, h * 0.3, w * 0.3, h * 0.42, w * 0.5, h * 0.42), g.bezierCurveTo(w * 0.7, h * 0.42, w * 0.84, h * 0.3, w * 0.95, h), g.fill();
};
const vaults = (g, w, h) => {
  ground(g, w, h, '#6d6456'); const b = w / 5;
  for (const k of upTo(5)) (g.strokeStyle = '#e9e5db'), (g.lineWidth = h * 0.3), g.beginPath(), g.ellipse(b * (k + 0.5), h, b * 0.46, h * 0.82, 0, Math.PI, 0), g.stroke();
  (g.fillStyle = '#e9e5db'), g.fillRect(0, 0, w, h * 0.12);
};
const curtain = (g, w, h) => {
  ground(g, w, h, '#4b5355'); for (let x = 0; x < w; x += 9) (g.fillStyle = (x / 9) % 3 ? 'rgba(205,212,208,.22)' : 'rgba(25,32,38,.4)'), g.fillRect(x, 0, 4, h);
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, 'rgba(165,180,190,.25)'), f.addColorStop(1, 'rgba(20,25,30,.3)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#e4e1d9'); for (const k of upTo(4)) g.fillRect((w * k) / 3 - 4, 0, 8, h); g.fillRect(0, 0, w, 6), g.fillRect(0, h - 6, w, 6);
};
const letters = (g, w, h) => { ground(g, w, h, '#b8ab98'), says(g, 'HOTEL   OSCAR', w / 2, h * 0.55, w * 0.96, 'plain', h * 0.72, '#8d5a35'); };
const upright = (g, w, h) => { ground(g, w, h, '#eceef0'); [...'HOTELOSCAR'].forEach((c, k) => says(g, c, w / 2, h * (0.06 + 0.094 * k + (k > 4 ? 0.03 : 0)), w * 0.8, 'plain', w * 0.78, '#27408f')); };

const floor = (k) => 4.1 + 3.2 * k, NB = 32.45 / 8, WB = 16.7 / 3;
const hotel = {
  name: 'filadelfeias-samou hotel', at: AT, seed: 10783, levels: 7, gf: 4.1, fh: 3.2, back: 0, first: 1, sun: false, paint: 0xd9d3c6, slab: [0.25, WHITE],
  ring: [[38.7, 36.4, 0], [29.4, 37.1, 2], [27.9, 20.4, 2], [11, 18.4, 2], [9.9, 25.2, 0], [2.5, 24.7, 1], [6, 8.34, 1], [37.1, 10.96, 1]],
  frames: { W: { wall: 5 }, N: { wall: 6 }, E: { wall: 7 }, sign: { wall: 5, from: [14, 1.4], to: [14, 2.4] } },
  flats: { rail: 'bars', iron: IRON, cloth: false },
  storeys: { 5: [[16.73, 'blind']], 6: [[31.21, 'blind']], 7: [[25.49, 'flats']] },
  plain: [['N', 0, null, -0.8, 4.1, 0, BEIGE], ['W', 0, null, -0.8, 4.1, 0, BEIGE], ['E', 0, null, -0.8, 4.1, 0, BEIGE]],
  panes: [
    ['N', 14.9, 18.1, 0, 2.8, 0.05, DOOR, 0, 2], ['N', 0.3, 30.9, 4.4, 6.7, 0.04, BIG, OFFICE, 12, 1], ['W', 0.3, 16.4, 4.4, 6.7, 0.04, BIG, OFFICE, 6, 1],
    ...[2, 3, 4, 5, 6].flatMap((k) => [['N', 0.3, 30.9, floor(k - 1) + 0.05, floor(k - 1) + 2.5, 0.04, WINDOW, 0, 16, k], ['W', 0.3, 16.4, floor(k - 1) + 0.05, floor(k - 1) + 2.5, 0.04, WINDOW, 0, 8, k]]),
  ],
  boxes: [
    ['N', -0.1, 32.45, 3.55, 4.15, 0, 1.25, WHITE], ['W', 0, 16.7, 3.57, 4.13, 0, 1.23, WHITE],
    ...[1, 2, 3, 4, 5, 6].flatMap((k) => [['N', -0.1, 32.45, floor(k) - 0.25, floor(k), 0, 1.25, WHITE], ['W', 0, 16.7, floor(k) - 0.23, floor(k) - 0.02, 0, 1.23, WHITE]]),
    ...[1, 2, 3, 4, 5].flatMap((k) => [...upTo(7).map((b) => ['N', NB * (b + 1) - 0.06, NB * (b + 1) + 0.06, floor(k), floor(k) + 2.95, 0, 1.15, WHITE]), ...[1, 2].map((b) => ['W', WB * b - 0.06, WB * b + 0.06, floor(k), floor(k) + 2.95, 0, 1.15, WHITE])]),
    ...upTo(9).map((b) => ['N', NB * b - 0.12, NB * b + 0.12, 23.3, 24.45, 0.95, 1.22, WHITE]),
    ['N', 11.6, 18.8, 3.96, 4.08, 1.25, 3, WHITE],
    ...[0.1, 1.5, 3, 4.42, 10.45, 12.2, 19.6, 21.2, 22.72, 26, 27.9, 31].map((u) => ['N', u, u + 0.08, 0, 3.4, 0, 0.05, WHITE]), ['N', 0, 12.2, 3.35, 3.43, 0, 0.06, WHITE], ['N', 19.6, 31.1, 3.35, 3.43, 0, 0.06, WHITE], ['N', 0, 14.5, 0.86, 0.94, 0, 0.06, WHITE], ['N', 18.6, 31.1, 0.86, 0.94, 0, 0.06, WHITE],
    ...[0.1, 1.42, 9.25, 10.5, 16.3].map((u) => ['W', u, u + 0.08, 0, 3.4, 0, 0.05, WHITE]), ['W', 0, 16.6, 3.35, 3.43, 0, 0.06, WHITE], ['W', 0, 16.6, 0.86, 0.94, 0, 0.06, WHITE],
    ['W', 14.02, 14.2, 8, 18, 1.36, 2.44, 0xdfe1e3],
  ],
  rails: [...[0, 1, 2, 3, 4, 5, 6].flatMap((k) => [['N', 0, 32.4, floor(k) + 0.05, 0.95, 1.18, 'bars', IRON], ['W', 0, 16.7, floor(k) + 0.05, 0.95, 1.16, 'bars', IRON]])],
  boards: [
    ...[1, 2, 3, 4, 5, 6].flatMap((k) => [...upTo(8).map((b) => ['N', NB * b, NB * (b + 1), floor(k) - 0.65, floor(k) + 0.08, 1.29, 'filadelfeias-samou wave']), ...upTo(3).map((b) => ['W', WB * b, WB * (b + 1), floor(k) - 0.65, floor(k) + 0.06, 1.27, 'filadelfeias-samou wave'])]),
    ['N', 11.6, 18.8, 3.5, 4.2, 3.04, 'filadelfeias-samou vaults'], ['N', 12.5, 17.4, 2.9, 3.4, 0.09, 'filadelfeias-samou letters', 0.15],
    ['N', 4.5, 10.45, 0.94, 3.35, 0.07, 'filadelfeias-samou curtain', 0.12], ['N', 22.8, 26, 0.94, 3.35, 0.07, 'filadelfeias-samou curtain', 0.12], ['N', 28, 31, 0.94, 3.35, 0.07, 'filadelfeias-samou curtain', 0.12],
    ['W', 1.5, 9.25, 0.94, 3.35, 0.07, 'filadelfeias-samou curtain', 0.12], ['W', 10.6, 16.3, 0.94, 3.35, 0.07, 'filadelfeias-samou curtain', 0.12],
    ['sign', 0, 1, 8, 18, 0.02, 'filadelfeias-samou upright', 0.3],
  ],
  pictures: { 'filadelfeias-samou wave': [240, 44, wave], 'filadelfeias-samou vaults': [576, 56, vaults], 'filadelfeias-samou letters': [490, 50, letters], 'filadelfeias-samou curtain': [413, 168, curtain], 'filadelfeias-samou upright': [50, 500, upright] },
  street: [
    ['clear', 'N', 2.9, 2.95, 1.5, 'tree'], ['clear', 'N', 12.4, 3, 1.5, 'tree'], ['clear', 'N', 12.3, 11.6, 2, 'tree'], ['clear', 'W', 2.7, 3.2, 2, 'tree'], ['clear', 'N', 46.8, 13.6, 2.5, 'tree'],
    ['mulberry', 'N', 6.5, 2.7, 0.65], ['mulberry', 'N', 12, 2.7, 0.65], ['mulberry', 'N', 19.6, 2.7, 0.65],
    ...[2, 3.6, 5.4, 8.6, 10.2, 13.6, 19.4, 21, 23, 25, 27, 29].map((u) => ['planter', 'N', u, 1.7]),
    ['palm', 'N', 50.5, 24.3, 1.1], ['palm', 'N', 54.5, 23.9, 1.2], ['palm', 'N', 58.5, 23.7, 1.1],
    ['pine', 'W', 4.6, 18.4, 0.9], ['cypress', 'W', 10.7, 18.2, 1.2], ['mulberry', 'W', 16.3, 15.4, 1], ['pine', 'W', 6.9, 24.1, 1.1], ['pine', 'W', 18, 18.7, 1], ['pine', 'W', 10.2, 15.7, 1], ['mulberry', 'W', 22, 14.2, 1.1], ['thicket', 'W', 6.8, 17.5, 0.8], ['thicket', 'W', 13.2, 16, 0.8],
  ],
  glows: [['N', 16.5, 1.6, 3.2, 3, 2, 1.1]],
};

const glass = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#151d29'), f.addColorStop(1, '#222e40'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (const k of upTo(20)) (g.fillStyle = `rgba(${k % 3 ? '20,28,40' : '150,175,200'},${0.05 + 0.03 * ((k * 7) % 5)})`), g.fillRect((w / 5) * (k % 5), (h / 4) * Math.floor(k / 5), w / 5, h / 4);
  (g.fillStyle = '#87929b'); for (const k of upTo(6)) g.fillRect((w * k) / 5 - 1.5, 0, 3, h); for (const k of upTo(4)) g.fillRect(0, (h * k) / 4, w, 2.5);
};
const sheets = (g, w, h) => {
  ground(g, w, h, '#92948a'); (g.fillStyle = 'rgba(60,62,56,.35)'); for (let x = 0; x < w; x += w / 24) g.fillRect(x, 0, 1.2, h); for (let y = 0; y < h; y += h / 8) g.fillRect(0, y, w, 1.2);
  (g.fillStyle = '#2f302c'); for (const k of upTo(17)) g.fillRect(w * (0.1 + 0.051 * k), h * [0.32, 0.55, 0.42, 0.58][k % 4], 4, 4);
};
const logo = (g, w, h) => {
  ground(g, w, h, '#5a5b61'); (g.fillStyle = '#f3b414'), g.beginPath(), g.arc(w * 0.52, h * 0.42, w * 0.38, 0, 7), g.fill(), g.fillRect(w * 0.06, h * 0.72, w * 0.88, h * 0.18);
  (g.fillStyle = '#d8371f'), g.beginPath(), g.arc(w * 0.57, h * 0.42, w * 0.23, 0, 7), g.fill();
};
const market = (g, w, h) => { ground(g, w, h, '#5a5b61'), says(g, 'ΣΚΛΑΒΕΝΙΤΗΣ', w / 2, h * 0.53, w * 0.98, 'plain', h * 0.92, '#f3f3f0', 800); };
const slats = (g, w, h) => { ground(g, w, h, '#8d8a84'); (g.fillStyle = '#4f4d49'); for (let y = 2; y < h; y += 6) g.fillRect(0, y, w, 2.5); };
const stairs = (g, w, h) => {
  ground(g, w, h, '#d9dad8'); (g.strokeStyle = '#4b5056'), (g.lineWidth = 9), g.beginPath(), g.moveTo(0, h * 0.95), g.lineTo(w * 0.9, h * 0.45), g.lineTo(w, h * 0.45), g.moveTo(0, h * 0.02), g.lineTo(w * 0.9, h * 0.45), g.stroke();
  (g.lineWidth = 2); for (const d of [0.1, 0.17, 0.24]) g.beginPath(), g.moveTo(0, h * (0.95 - d)), g.lineTo(w * 0.9, h * (0.45 - d)), g.lineTo(w, h * (0.45 - d)), g.stroke();
};

const PALE = 0xdcdcd6;
// The long front has a point in its middle because no part of a portrait may be further than 20 m from a corner of its ring.
const store = {
  name: 'filadelfeias-samou store', at: AT, seed: 32381, levels: 5, gf: 4.6, fh: 3.5, back: 0, first: 9, sun: false, paint: PALE, slab: [0.2, PALE],
  ring: [[68.5, -56.2, 2], [68.8, -46.5, 1], [74.9, -46.5, 2], [74.6, -38.6, 0], [67.4, -39.3, 2], [63.9, -39.4, 2], [62.7, -15.5, 1], [37.25, -17.15, 1], [11.8, -18.8, 1], [12.2, -31.8, 2], [14.2, -31.8, 1], [14.2, -39.1, 2], [16.5, -39.1, 1], [17.2, -56.2, 1]],
  frames: { F: { wall: 7, from: [0, 0], to: [51, 0] }, S: { wall: 8 }, a: { wall: 10 }, b: { wall: 12 }, c: { wall: 13 }, d: { wall: 1 } },
  storeys: { 1: [[6.1, 'blind']], 6: [[25.5, 'blind']], 7: [[25.5, 'blind']], 8: [[13.01, 'blind']], 10: [[7.3, 'blind']], 12: [[17.11, 'blind']], 13: [[51.3, 'blind']] },
  plain: [['F', 0, 11, -0.8, 4.6, 0, PALE], ['F', 11, 46.3, -0.8, 4.6, 0, 0x3b3e42], ['F', 46.3, null, -0.8, 4.6, 0, PALE], ...['S', 'a', 'b', 'c', 'd'].map((f) => [f, 0, null, -0.8, 4.6, 0, PALE])],
  panes: [
    ...[[11.2, 18.9], [19.9, 27.3], [28.3, 35.4], [36.4, 43.8]].map(([a, z]) => ['F', a, z, 0.1, 4.4, 0.05, BIG, MARKET, 3]), ['F', 11.2, 46, 7.05, 8.45, 0.04, BIG, OFFICE, 12, 1],
    ['F', 13.5, 41.5, 21.9, 22.7, -3.95, BIG, OFFICE, 4, 4],
  ],
  boxes: [
    ['F', 10.8, 46.3, 8.5, 18.6, 0, 0.7, 0x92948a], ['F', 10.6, 46.5, 18.6, 18.95, -0.4, 0.8, WHITE], ['F', 9.8, 38, 4.6, 7, 0, 1.2, 0x5a5b61],
    ...[19, 27.4, 35.5, 43.9].map((u) => ['F', u, u + 0.9, -0.8, 8.5, 0, 0.35, 0xc9c8c1]),
    ['F', 11.5, 43.5, 18.6, 23.1, -14, -4, WHITE], ['F', 11.3, 43.7, 21.1, 21.6, -4, -1.2, WHITE], ...[11.6, 19.3, 27.2, 35.1, 43].map((u) => ['F', u, u + 0.45, 18.9, 21.1, -1.8, -1.35, 0xc0502f]),
    ['F', 0, 10.8, 1.9, 2.1, 0, 0.25, WHITE], ['F', -0.1, 10.8, 18.6, 18.8, -0.3, 0.2, WHITE], ['S', 3.1, 4.1, -0.8, 18.95, 0, 0.3, WHITE], ['S', 4.1, 13.1, 18.6, 18.78, -0.3, 0.18, WHITE], ['S', 4.1, 13, 1.88, 2.08, 0, 0.25, WHITE],
    ['F', 0.5, 20.5, -0.4, 0.8, 3, 3.3, WHITE], ['F', 26.5, 40, -0.4, 0.8, 3, 3.3, WHITE], ['S', 2.9, 3.3, -0.4, 1.3, 0.3, 2, 0xb7bcc2],
  ],
  hedges: [['F', 0.7, 20.3, 2.5, 1.3], ['F', 26.7, 39.8, 2.5, 1.3]],
  boards: [
    ...upTo(4).flatMap((k) => [['F', 0, 10.8, 2.1 + 4.125 * k, 6.225 + 4.125 * k, 0.05, 'filadelfeias-samou glass', 0.04], ['S', 4.1, 13, 2.1 + 4.125 * k, 6.225 + 4.125 * k, 0.05, 'filadelfeias-samou glass', 0.04], ['F', 46.4, 49, 2.1 + 4.125 * k, 6.225 + 4.125 * k, 0.05, 'filadelfeias-samou glass', 0.04]]),
    ['S', 4.1, 13, 0.1, 1.85, 0.06, 'filadelfeias-samou slats'], ...upTo(3).map((k) => ['S', 0, 3.05, 1.4 + 4.4 * k, 5.8 + 4.4 * k, 0.05, 'filadelfeias-samou stairs']),
    ['F', 10.85, 46.25, 8.52, 18.55, 0.74, 'filadelfeias-samou sheets'], ['F', 12.9, 14.9, 4.75, 6.85, 1.25, 'filadelfeias-samou logo', 0.5], ['F', 15.7, 33.7, 4.85, 6.75, 1.25, 'filadelfeias-samou market', 0.35],
  ],
  pictures: { 'filadelfeias-samou glass': [330, 126, glass], 'filadelfeias-samou sheets': [640, 182, sheets], 'filadelfeias-samou logo': [96, 100, logo], 'filadelfeias-samou market': [640, 68, market], 'filadelfeias-samou slats': [160, 60, slats], 'filadelfeias-samou stairs': [150, 216, stairs] },
  street: [['clear', 'S', 9, 3.2, 2, 'tree'], ['orange', 'F', 16, 5.2, 1.6], ['mulberry', 'F', 20.5, 5.2, 0.5], ['mulberry', 'F', 26, 5.2, 0.5], ['mulberry', 'F', 11.2, 5.2, 0.5], ['bush', 'S', 1.2, 1.4, 1]],
  glows: [['F', 23.5, 1.6, 3.6, 5, 2.6, 1.6]],
};

const gate = (g, w, h) => {
  ground(g, w, h, '#1d2a55'); const half = w / 2, top = h * 0.55, ink = '#23366f';
  for (const k of [0, 1]) (g.fillStyle = '#d9dcdc'), g.fillRect(k * half + 9, 9, half - 18, top - 9);
  (g.fillStyle = '#dcd9a4'), g.fillRect(12, h * 0.17, half - 24, h * 0.2);
  const line = (k, y, text, size, col) => says(g, text, half * (k + 0.5), h * y, half * 0.88, 'plain', h * size, col);
  line(0, 0.085, 'ΣΥΝΕΡΓΕΙΟΝ ΑΥΤ/ΤΩΝ', 0.075, ink), ['ΣΕΡΒΙΣ - ΜΗΧΑΝΙΚΑ - ΚΤΕΟ', 'ΦΑΝΟΠΟΙΕΙΑ - ΒΑΦΕΣ', 'ΚΑΛΥΜΠΡΑ - ΦΡΕΟΝ', 'ΕΥΘΥΓΡΑΜΜΙΣΗ'].forEach((t, k) => line(0, 0.2 + 0.046 * k, t, 0.036, '#2b2d33')), line(0, 0.45, 'ΑΝΤΑΛΛΑΚΤΙΚΑ, ΠΩΛΗΣΕΙΣ', 0.036, '#2b2d33');
  line(1, 0.085, 'ΑΣΦΑΛΕΙΕΣ ΑΥΤ/ΤΩΝ', 0.075, ink), line(1, 0.16, 'ΠΥΡΟΣ - ΖΩΗΣ - ΣΚΑΦΟΥΣ', 0.036, '#2b2d33'), line(1, 0.27, 'ΔΩΡΕΑΝ ΕΠΙΣΚΕΥΗ', 0.062, '#b3272b'), line(1, 0.36, 'ΑΠΟ ΤΡΟΧΑΙΟ ΕΦΟΣΟΝ', 0.046, '#b3272b'), line(1, 0.42, 'ΔΕΝ ΕΥΘΥΝΕΣΤΕ', 0.046, '#b3272b');
  says(g, 'ΣΑΜΟΥ 74', half * 1.45, h * 0.63, half * 0.86, 'comic', h * 0.1, '#c9ccd2', 400), (g.fillStyle = '#111a38'), g.fillRect(half - 2, 0, 4, h);
};
const above = (g, w, h) => { ground(g, w, h, '#a9c3d6'), says(g, 'ΓΕΝΙΚΑ ΣΥΝΕΡΓΕΙΑ ΑΥΤ/ΤΩΝ', w / 2, h * 0.54, w * 0.94, 'plain', h * 0.6, '#2b4a8c'); };
const oldDoor = (g, w, h) => { ground(g, w, h, '#c4c3bd'), (g.fillStyle = '#4b463f'), g.fillRect(w * 0.1, h * 0.05, w * 0.8, h * 0.9), (g.fillStyle = '#2a2826'), g.fillRect(w * 0.18, h * 0.12, w * 0.64, h * 0.38), (g.fillStyle = '#a5a49d'), g.fillRect(w * 0.18, h * 0.58, w * 0.64, h * 0.3); };
const garage = {
  name: 'filadelfeias-samou garage', at: AT, seed: 28625, levels: 1, gf: 7.2, fh: 3, back: 0, first: 9, sun: false, paint: 0xb4b3ae, slab: [0.12, 0x5a5550], worn: 0.7,
  ring: [[22.4, 34.6, 2], [-0.5, 33.4, 1], [1.3, 24.6, 2], [21.7, 26, 2]],
  panes: [], frames: { G: { wall: 1 } }, storeys: { 1: [[8.98, 'blind']] },
  plain: [['G', 0, null, -0.8, 7.2, 0, 0xb9b8b3, 0.85]],
  boxes: [['G', 1.9, 8.2, 4.72, 4.82, 0, 0.16, 0x33302d], ['G', 8, 8.75, 4, 4.6, 0, 0.35, 0xd0d0ca], ['G', 0.3, 1.05, 3, 3.55, 0, 0.35, 0xd0d0ca], ['G', 7.75, 7.83, 0, 5.6, 0, 0.08, 0x8f8f8b]],
  boards: [['G', 2.1, 7.4, 0, 4.7, 0.07, 'filadelfeias-samou gate'], ['G', 1.6, 6.8, 5.5, 6.3, 0.12, 'filadelfeias-samou above'], ['G', 0.3, 1.5, 0, 2.5, 0.06, 'filadelfeias-samou door']],
  pictures: { 'filadelfeias-samou gate': [560, 496, gate], 'filadelfeias-samou above': [416, 64, above], 'filadelfeias-samou door': [90, 188, oldDoor] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_19': { 10783: hotel, 32381: store, 28625: garage } };
