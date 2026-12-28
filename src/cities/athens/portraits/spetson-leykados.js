// Σπετσών with Λευκάδος. Measured on Mapillary 5376333159151760, 578161703853465, 1326781557853195, 617133879975805, 1148366275889155, 5342368105853916 (July 2022), 756855578853218 (April 2022)
// and 161540876223544, 1294695481026178, 5020519161370037 (February 2022), when the trees are bare. See src/world/portrait.js for what the numbers are.
// The map notches both northern houses at the corner, because it draws their arcades: here the upper floors go on to the real corner and the shops stay on the inner line.
import { BIG, DOOR, OFFICE, SHOP, SMALL, ground, says } from './draw.js';

const AT = [255, -2370];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
/** Tags that nobody can read. */
const scrawl = (g, x, y, w, h, col, seed, thick = 3) => {
  const r = dice(seed), n = Math.max(3, Math.round(w / h / 0.6)); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 0; k < n; k++) { const a = x + (w * k) / n, b = w / n; g.bezierCurveTo(a + b * r(), y - h * 0.1, a + b * r(), y + h * 1.1, a + b * (0.7 + 0.4 * r()), y + h * r()); }
  g.stroke();
};
const tags = (back, list) => (g, w, h) => { if (back) ground(g, w, h, back); for (const [x, y, a, b, col, seed, thick] of list) scrawl(g, w * x, h * y, w * a, h * b, col, seed, thick); };
const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 2; k < y + h - 2; k += step) g.fillRect(x, k, w, 2.5); };

const PLUM = '#232126';
/** Glass with a pale roller blind half way down. */
const blind = (part, bars) => (g, w, h) => {
  ground(g, w, h, '#c9cbc8'), shade(g, 5, 5, w - 10, h - 5, '#39403f', '#191a1d'), (g.fillStyle = '#8b958b'), g.fillRect(6, 5, w - 12, h * part), (g.fillStyle = '#a9b0a6'), g.fillRect(6, h * part, w - 12, 5);
  (g.fillStyle = '#54302e'), g.fillRect(w * 0.26, h * 0.76, w * 0.46, h * 0.05), g.fillRect(w * 0.28, h * 0.78, w * 0.04, h * 0.22), g.fillRect(w * 0.66, h * 0.78, w * 0.04, h * 0.22);
  for (const x of [0.36, 0.48, 0.6]) (g.fillStyle = '#5f7a4c'), g.beginPath(), g.arc(w * x, h * 0.7, w * 0.04, 0, 7), g.fill(), (g.fillStyle = '#d8d6d0'), g.fillRect(w * x - 5, h * 0.72, 10, h * 0.04);
  (g.fillStyle = '#c9cbc8'); for (let k = 1; k < bars; k++) g.fillRect((w * k) / bars - 3, 0, 6, h);
};
function barber(g, w, h) {
  ground(g, w, h, '#2f2429'); says(g, 'Ρέιζορ', w / 2, h * 0.38, w * 0.62, 'slab', h * 0.5, '#d2b98e'); (g.fillStyle = '#d2b98e'), g.fillRect(w * 0.08, h * 0.38, w * 0.08, 4), g.fillRect(w * 0.84, h * 0.38, w * 0.08, 4);
  (g.strokeStyle = '#d9d2c4'), (g.lineWidth = 3), g.strokeRect(w * 0.35, h * 0.7, w * 0.3, h * 0.18), says(g, 'BARBERSHOP', w / 2, h * 0.8, w * 0.27, 'plain', h * 0.13, '#d9d2c4');
  for (const x of [0.31, 0.67]) for (let k = 0; k < 3; k++) (g.fillStyle = '#d9d2c4'), g.fillRect(w * (x + 0.012 * k), h * (0.68 + 0.02 * k), 3, h * 0.22);
}
const brush = (text, back, size) => (g, w, h) => { ground(g, w, h, back), says(g, text, w / 2, h / 2, w * 0.94, 'brush', h * size, '#dedbd8'); };
function hair(g, w, h) {
  blind(0.32, 1)(g, w, h); (g.fillStyle = '#77877f'), g.fillRect(5, h * 0.6, w - 10, h * 0.4), (g.fillStyle = '#54645d'); for (const y of [0.72, 0.8, 0.88]) g.fillRect(5, h * y, w - 10, 4);
  says(g, 'Nails & Haircraft', w / 2, h * 0.66, w * 0.86, 'brush', h * 0.07, '#26302c');
}
const RUST = 0xb5623c, DARK = 0x353238;
const razor = {
  name: 'spetson-leykados razor', at: AT, seed: 8410, levels: 6, gf: 4.8, fh: 3.05, back: 0, first: 1, sun: true, paint: 0x9a6a55, slab: [0.32, 0xe4e0d8],
  flats: { rail: 'bars', iron: 0xe6e4de, cloth: 0x3d5568 },
  ring: [[-3, -22.5, 2], [-1, -21.1, 2], [3.3, -25.5, 0], [11.5, -18.6, 1], [-0.33, -5.07, 1], [-10.1, -12.3, 0]],
  frames: { E: { wall: 3 }, F: { wall: 4 }, A: { wall: 3, from: [-0.15, -2.55], to: [17.96, -2.4] }, end: { wall: 3, from: [17.96, -2.4], to: [17.96, 0] } },
  storeys: { 3: [[0.3, 'blind'], [9, 'flats'], [17.6, 'flats'], [17.96, 'blind']], 4: [[0.3, 'blind'], [11.8, 'flats'], [12.15, 'blind']] },
  plain: [['F', 0, 9.66, -0.8, 4.8, 0, DARK], ['A', 0, 5.4, -0.8, 4.8, 0, DARK], ['A', 5.4, null, -0.8, 4.8, 0, 0x9c8468], ['end', 0, null, -0.8, 4.8, 0, 0xb9a583]],
  panes: [['F', 2.35, 3.45, 0.05, 3.1, 0.05, SHOP, SMALL], ['A', 6.6, 8.8, 0, 3, 0.05, DOOR], ['A', 9.6, 12, 0.4, 3, 0.05, BIG, OFFICE], ['A', 13, 16.6, 0.2, 3, 0.05, BIG, SMALL, 2]],
  boxes: [
    ['F', 0, 9.66, 3.2, 3.3, 0, 0.1, 0x29262a], ['F', 8.95, 9.66, -0.8, 3.2, 0, 0.08, 0x454147], ['F', 9.66, 12.15, 4.45, 4.8, -0.3, 0, RUST], ['E', 0, 17.96, 4.45, 4.8, -0.3, 0, RUST],
    ...[0, 6, 12, 17.3].map((u) => ['E', u, u + 0.62, -0.8, 4.45, -0.62, 0, 0xd3c4a4]),
  ],
  floors: [['E', [[0, 0], [17.96, 0], [17.96, -2.5], [0, -2.6]], 4.77, false, RUST]],
  rounds: [['F', 9.3, 0.26, 0.13, 3.35, 4.05, 0xe9e7e2], ['F', 9.3, 0.26, 0.15, 3.42, 3.54, 0xb8323a], ['F', 9.3, 0.26, 0.15, 3.64, 3.76, 0x2c4f94], ['F', 9.3, 0.26, 0.15, 3.86, 3.98, 0xb8323a], ['F', 9.3, 0.26, 0.17, 3.28, 3.35, 0x1f1d22], ['F', 9.3, 0.26, 0.17, 4.05, 4.12, 0x1f1d22]],
  cloths: [['F', 3.4, 11, 7.65, 1.9, 1, 0x49687a], ['F', 0.6, 11.4, 10.7, 1.6, 0.6, 0x39506a], ['E', 0.8, 8.6, 10.7, 1.6, 0.6, 0x39506a]],
  boards: [['F', 0.2, 2.25, 0.05, 3.1, 0.06, 'hair', 0.12], ['F', 3.75, 5.1, 0.05, 3.1, 0.06, 'narrow', 0.12], ['F', 5.75, 8.8, 0.05, 3.1, 0.06, 'blind', 0.12], ['A', 0.6, 3, 0.05, 3.1, 0.06, 'blind', 0.12], ['A', 3.1, 5.3, 0.05, 3.1, 0.06, 'blind', 0.12],
    ['F', 5.2, 8.2, 3.55, 4.55, 0.08, 'barber', 0.25], ['A', 1, 3.6, 3.55, 4.4, 0.08, 'barber', 0.25], ['F', 0.3, 2.9, 3.5, 4.3, 0.06, 'craft', 0.12], ['E', 6.04, 6.58, 0.4, 2.2, 0.05, 'tag']],
  pictures: { hair: [200, 298, hair], narrow: [130, 294, blind(0.42, 1)], blind: [300, 300, blind(0.42, 1)], barber: [330, 110, barber], craft: [286, 88, brush('HairCraft', PLUM, 0.62)], tag: [60, 200, tags('#d3c4a4', [[0.1, 0.1, 0.8, 0.12, '#2b2a2c', 5], [0.1, 0.4, 0.7, 0.2, '#2b2a2c', 9], [0.2, 0.75, 0.6, 0.1, '#5a4a48', 12]])] },
  street: [['mulberry', 'E', 3.4, 1, 0.9], ['mulberry', 'E', 9.4, 1, 0.9], ['scooter', 'E', 4.8, 0.9]],
  glows: [['F', 7.2, 1.2, 3, 2.6, 1.8, 1], ['F', 1.6, 1.2, 3, 2.4, 1.8, 1]],
};

function nails(g, w, h) {
  ground(g, w, h, '#b9c4bc'), shade(g, 5, 5, w - 10, h - 5, '#24443a', '#131f1c'); shade(g, 5, 5, w * 0.27, h - 5, '#5f7a6b', '#2c4239'), (g.fillStyle = '#878f87'), g.fillRect(w * 0.31, 5, w * 0.66, h * 0.5), (g.fillStyle = '#a9b0a6'), g.fillRect(w * 0.31, h * 0.49, w * 0.66, 5);
  (g.fillStyle = '#cfcdc6'), g.fillRect(w * 0.36, h * 0.68, w * 0.24, h * 0.1), (g.fillStyle = '#6b5a4d'), g.fillRect(w * 0.66, h * 0.62, w * 0.24, h * 0.14), (g.fillStyle = 'rgba(140,160,150,.5)'); for (const y of [0.79, 0.87, 0.95]) g.fillRect(w * 0.31, h * y, w * 0.67, h * 0.055);
  (g.fillStyle = '#d5d8d4'), g.fillRect(w * 0.28, 0, 5, h), g.fillRect(5, h * 0.39, w * 0.27, 5); (g.fillStyle = '#f3f1ee'), g.beginPath(), g.arc(w * 0.17, h * 0.7, h * 0.045, 0, 7), g.fill(), (g.fillStyle = '#c23a45'), g.fillRect(w * 0.16, h * 0.68, w * 0.02, h * 0.035);
}
function prices(g, w, h) {
  ground(g, w, h, '#141214'); const f = g.createRadialGradient(w * 0.6, h * 0.16, 3, w * 0.5, h * 0.18, w * 0.6); f.addColorStop(0, '#d9a08c'), f.addColorStop(0.35, '#7c2c25'), f.addColorStop(1, '#1d1012'), (g.fillStyle = f), g.fillRect(4, 4, w - 8, h * 0.36);
  says(g, "HairCraft 'n Nails", w / 2, h * 0.44, w * 0.9, 'brush', h * 0.07, '#e8e4e0'), (g.fillStyle = '#c9c5c0'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.08, h * (0.52 + 0.045 * k), w * (0.5 + 0.08 * (k % 2)), 3), g.fillRect(w * 0.8, h * (0.52 + 0.045 * k), w * 0.12, 3);
  (g.strokeStyle = '#c9c5c0'), (g.lineWidth = 2), g.strokeRect(w * 0.2, h * 0.72, w * 0.6, h * 0.18); for (let k = 0; k < 4; k++) g.fillRect(w * 0.27, h * (0.75 + 0.035 * k), w * 0.46, 2);
}
function entry(g, w, h) {
  ground(g, w, h, '#eceae4'); for (const [x, y, a, b] of [[0.03, 0.02, 0.29, 0.4], [0.35, 0.02, 0.32, 0.4], [0.7, 0.02, 0.27, 0.4], [0.03, 0.45, 0.29, 0.26], [0.7, 0.45, 0.27, 0.26], [0.03, 0.74, 0.29, 0.22], [0.7, 0.74, 0.27, 0.22]]) shade(g, w * x, h * y, w * a, h * b, '#6a5f4c', '#2c2b2a');
  (g.fillStyle = '#f7f6f2'), g.fillRect(w * 0.35, h * 0.45, w * 0.32, h * 0.55), (g.fillStyle = '#3a3c40'), g.beginPath(), g.arc(w * 0.51, h * 0.58, w * 0.07, Math.PI, 0), g.fill(), g.fillRect(w * 0.43, h * 0.62, w * 0.04, h * 0.12), g.fillRect(w * 0.55, h * 0.62, w * 0.04, h * 0.12), g.fillRect(w * 0.46, h * 0.79, w * 0.1, 4);
}
function shutter(g, w, h) {
  slats(g, 0, 0, w, h, '#8d8a88', '#5f5c5b', 8), (g.fillStyle = '#c6c4bd'), g.fillRect(0, 0, w, h * 0.12), (g.strokeStyle = '#2d2a2d'), (g.lineWidth = 7);
  for (const [x, y] of [[0.35, 0.42], [0.76, 0.42], [0.35, 0.76], [0.76, 0.76]]) { g.beginPath(); for (let a = 0; a < 17; a += 0.4) g.lineTo(w * x + Math.cos(a) * a * w * 0.0105, h * y + Math.sin(a) * a * w * 0.0105); g.stroke(); }
}
const nailbar = {
  name: 'spetson-leykados nails', at: AT, seed: 8411, levels: 7, gf: 4.6, fh: 3.05, back: 1, first: 1, sun: true, paint: 0xcfc4b0, slab: [0.36, 0xe9e5dc],
  flats: { rail: 'bars', iron: 0x4a4a4c, cloth: 0xd8c7a6 },
  ring: [[-9.8, -34.5, 2], [-8.3, -33.4, 2], [-7.9, -34.1, 2], [-0.5, -29, 2], [-1.1, -28.1, 2], [0.2, -27.2, 0], [-10.1, -12.3, 1], [-20.3, -19.4, 0]],
  frames: { F: { wall: 6 } },
  storeys: { 6: [[10.6, 'flats'], [12.39, 'blind']] },
  plain: [['F', 0, 6.3, -0.8, 4.6, 0, 0x5d5654], ['F', 6.3, null, -0.8, 4.6, 0, DARK]],
  boxes: [['F', 2.35, 2.95, -0.8, 3.9, 0, 0.1, 0xb7b3ac], ['F', 2.95, 3.35, -0.8, 3.7, 0, 0.05, 0xd6bd98], ['F', 5.75, 6.25, -0.8, 3.7, 0, 0.05, 0xd6bd98], ['F', 2.95, 6.25, 3.5, 3.75, 0, 0.12, 0xcdb592], ['F', 6.3, 12.39, 3.2, 4.45, 0, 0.12, DARK], ['F', 5.6, 6.7, 3.85, 4.5, 0.12, 0.5, 0xdedcd4]],
  rounds: [['F', 11, 0.45, 0.17, -0.2, 0.35, 0x2f2c30], ['F', 12, 0.45, 0.17, -0.2, 0.35, 0x2f2c30]],
  cloths: [['F', 0.4, 9.8, 7.4, 1.8, 1, 0xe3d6b6], ['F', 0.4, 10.2, 13.55, 1.9, 1.1, 0xd98a4e], ['F', 0.4, 10.2, 16.6, 1.7, 0.7, 0xd98a4e]],
  boards: [['F', 0.02, 2.3, 0, 3.5, 0.06, 'shutter'], ['F', 3.4, 5.7, 0, 3.45, 0.07, 'entry'], ['F', 6.5, 10.7, 0.05, 3.15, 0.06, 'nails', 0.15], ['F', 7.6, 9.8, 3.45, 4.25, 0.15, 'name', 0.12], ['F', 11, 12.15, 1.2, 3.1, 0.06, 'prices', 0.1], ['F', 5.85, 6.1, 2.55, 2.75, 0.08, 'seven']],
  pictures: { shutter: [212, 325, shutter], entry: [230, 345, entry], nails: [420, 310, nails], name: [242, 88, brush('Nails', PLUM, 0.8)], prices: [138, 228, prices], seven: [40, 32, (g, w, h) => { ground(g, w, h, '#20508f'), says(g, '7', w / 2, h * 0.54, w, 'plain', 24, '#f2f2ee'); }] },
  street: [['bush', 'F', 11, 0.45, 0.35], ['bush', 'F', 12, 0.45, 0.4]],
  glows: [['F', 8.6, 1.2, 3, 3, 1.8, 1]],
};

/** A tall old window behind a grille. */
const sash = (frame, glass) => (g, w, h) => {
  ground(g, w, h, frame); for (const x of [0.1, 0.54]) shade(g, w * x, h * 0.05, w * 0.36, h * 0.9, ...glass); (g.fillStyle = frame), g.fillRect(0, h * 0.3, w, 5);
  (g.fillStyle = 'rgba(52,46,42,.9)'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.08 + 0.138 * k), 0, 2.5, h); for (const y of [0.12, 0.5, 0.88]) g.fillRect(0, h * y, w, 3);
};
const leaves = (g, w, h) => { ground(g, w, h, '#4a3128'), shade(g, w * 0.08, h * 0.03, w * 0.84, h * 0.15, '#4b4f50', '#1f2122'); for (const x of [0.07, 0.54]) for (const [y, b] of [[0.23, 0.38], [0.66, 0.29]]) (g.fillStyle = '#2f1f1a'), g.fillRect(w * x, h * y, w * 0.39, h * b), (g.fillStyle = '#5b3d31'), g.fillRect(w * (x + 0.06), h * (y + 0.02), w * 0.27, h * (b - 0.04)); };
function letters(g, w, h) {
  ground(g, w, h, '#8c7c60'); (g.fillStyle = '#706249'); for (let y = 24; y < h; y += 36) g.fillRect(0, y, w, 3); (g.fillStyle = 'rgba(178,172,54,.6)'); for (let k = 0, r = dice(8); k < 26; k++) g.beginPath(), g.arc(w * r(), h * (0.84 + 0.14 * r()), 5 + 9 * r(), 0, 7), g.fill();
  (g.strokeStyle = '#2f2b2a'), (g.lineWidth = 4), (g.fillStyle = '#cfcbc4');
  for (const p of [[[0, 0.06], [0.62, 0.04], [0.66, 0.42], [0.5, 0.5], [0.88, 0.86], [0.7, 0.95], [0.34, 0.6], [0.4, 0.92], [0.22, 0.94], [0.12, 0.2], [0, 0.2]], [[0.72, 0.1], [0.98, 0.08], [0.98, 0.94], [0.86, 0.8]]]) g.beginPath(), p.forEach(([x, y]) => g.lineTo(w * x, h * y)), g.closePath(), g.fill(), g.stroke();
  (g.fillStyle = '#6e5a42'), g.fillRect(w * 0.28, h * 0.17, w * 0.2, h * 0.17);
}
const plaque = (g, w, h) => { ground(g, w, h, '#26457f'), (g.fillStyle = '#c3cbdc'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.13 + 0.11 * k), h * 0.3, w * 0.07, h * 0.24); g.fillRect(w * 0.3, h * 0.7, w * 0.4, 3); };
const BROWN = 0x8c7c60, UP = 0xa8987a, SILL = 0x76634a;
const seams = (front, to) => [1.75, 2.12, 2.49, 2.86, 3.23].map((y) => [front, 0, to, y, y + 0.035, 0, 0.025, 0x706249]);
const old = {
  name: 'spetson-leykados old', at: AT, seed: 18432, levels: 2, gf: 3.7, fh: 3.6, back: 0, first: 1, paint: UP, slab: [0.2, SILL], worn: 0.3,
  ring: [[-16.5, -4.3, 1], [-6.5, 2.3, 1], [-15, 10.8, 0], [-23.3, 4, 0], [-21.6, 1.9, 2], [-19.9, 3.3, 2], [-18.4, 1.8, 2], [-20.3, 0.3, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[12.04, 'blind']], 1: [[11.98, 'blind']] },
  plain: [['N', 0, null, -0.8, 3.7, 0, BROWN, 0.4], ['E', 0, null, -0.8, 3.7, 0, BROWN, 0.4]],
  boxes: [
    ...['N', 'E'].flatMap((f) => [[f, 0, 11.98, -0.8, 1.3, 0, 0.07, 0x544a40], [f, 0, 11.98, 3.5, 3.72, 0, 0.18, SILL], [f, 0, 11.98, 6.75, 7, 0, 0.2, SILL], [f, 0, 11.98, 7, 7.32, 0, 0.5, 0xb3a384]]), ...seams('N', 9.3), ...seams('E', 9.9),
    ['N', 4.3, 8.7, 3.72, 3.9, 0, 0.95, 0x9a876a], ['N', 4.7, 4.95, 3.3, 3.72, 0.18, 0.7, SILL], ['N', 8.05, 8.3, 3.3, 3.72, 0.18, 0.7, SILL], ['N', 9.3, 9.5, -0.8, 3.1, 0, 0.12, SILL], ['N', 10.6, 10.8, -0.8, 3.1, 0, 0.12, SILL], ['N', 9.3, 10.8, 2.9, 3.1, 0, 0.14, SILL],
    ...[['N', 2.2], ['N', 9.6], ['E', 1.6], ['E', 5], ['E', 8.5]].map(([f, u]) => [f, u - 0.12, u + 1.22, 4.15, 4.3, 0, 0.12, SILL]),
  ],
  rails: [['N', 4.35, 8.65, 3.9, 0.95, 0.88, 'ornate', 0x8b8a86]],
  boards: [['N', 9.5, 10.6, 0, 2.9, 0.05, 'leaves'], ...[['N', 2.2], ['N', 9.6], ['E', 1.6], ['E', 5], ['E', 8.5]].map(([f, u]) => [f, u, u + 1.1, 4.3, 6.4, 0.05, 'high']), ['N', 5.9, 7.1, 3.9, 6.4, 0.05, 'high'], ...[['N', 2.2], ['N', 5.9], ['E', 1.6], ['E', 5], ['E', 8.3]].map(([f, u]) => [f, u, u + 1.1, 1.45, 3.1, 0.05, 'low']),
    ['E', 9.75, 11.95, 1.32, 3.4, 0.08, 'letters'], ['E', 10.7, 11.3, 2.95, 3.3, 0.1, 'plaque'], ['N', 0.3, 0.9, 2.95, 3.3, 0.06, 'plaque'], ['N', 3.6, 5.6, 1.7, 2.9, 0.05, 'pale'], ['N', 3.2, 6, 0.1, 1.1, 0.1, 'foot']],
  pictures: { leaves: [110, 290, leaves], high: [110, 210, sash('#c9c5b8', ['#8f948f', '#4c504e'])], low: [110, 165, sash('#5e4a37', ['#35302b', '#1c1a19'])], letters: [264, 250, letters], plaque: [70, 41, plaque],
    pale: [200, 120, tags('#8c7c60', [0, 1, 2, 3].map((k) => [0.08, 0.06 + 0.24 * k, 0.8, 0.14, '#c9c4b8', 21 + k, 4]))], foot: [280, 100, tags('#544a40', [[0.05, 0.1, 0.8, 0.35, '#b9b5ac', 31, 4], [0.15, 0.55, 0.75, 0.35, '#b9b5ac', 34, 4]])] },
  street: [['mulberry', 'E', 7.6, 1.5, 0.9], ['mulberry', 'E', 3, 1.5, 1]],
};

const APRICOT = 0xd9b57c, PALE = 0xe2cda3;
const brown = (g, w, h) => { ground(g, w, h, '#8c8f8e'), slats(g, w * 0.08, h * 0.04, w * 0.84, h * 0.92, '#5a3831', '#42261f', 6); };
const half = (g, w, h) => { ground(g, w, h, '#7f8a92'); for (const x of [0.05, 0.36, 0.67]) shade(g, w * x, h * 0.42, w * 0.28, h * 0.54, '#d9d8d0', '#5b5c58'); slats(g, w * 0.04, h * 0.03, w * 0.92, h * 0.4, '#6b423a', '#50302a', 6); };
const vent = (g, w, h) => { ground(g, w, h, '#75787a'); for (const x of [0.05, 0.29, 0.53, 0.77]) slats(g, w * x, h * 0.06, w * 0.18, h * 0.88, '#8f9294', '#5c5f61', 7); };
const apricot = {
  name: 'spetson-leykados apricot', at: AT, seed: 17225, levels: 4, gf: 4.5, fh: 3.1, back: 1, first: 1, sun: true, paint: PALE, slab: [0.3, 0xdcc59a],
  flats: { rail: 'wall', iron: 0xdcc59a, cloth: 0x5d6a62 },
  ring: [[-5.6, 15.8, 1], [1.3, 7, 1], [7.3, 11.8, 2], [8.3, 10.5, 1], [11.4, 12.9, 0], [4.4, 21.7, 2], [0.9, 18.9, 2], [0, 20.2, 0]],
  frames: { W: { wall: 0 }, V: { wall: 1 }, S: { wall: 2 }, X: { wall: 3 } },
  storeys: { 0: [[11.16, 'flats']], 1: [[7.67, 'flats']], 3: [[3.85, 'flats']] },
  plain: [['W', 0, null, -0.8, 4.5, 0, APRICOT, 0.3], ['V', 0, null, -0.8, 4.5, 0, APRICOT, 0.3], ['S', 0, null, -0.8, 4.5, 0, APRICOT], ['X', 0, null, -0.8, 4.5, 0, APRICOT]],
  panes: [['X', 1.1, 2.7, 0, 2.6, 0.05, DOOR], ['V', 0.5, 1.5, 0, 2.3, 0.05, DOOR], ['W', 9.6, 10.5, 0, 2.2, 0.05, DOOR]],
  boxes: [
    ['W', 0, 2.1, 2.1, 2.3, 0, 0.45, PALE], ['W', 3.1, 5.6, 2.1, 2.3, 0, 0.3, PALE], ['W', 6.8, 9.1, 2.1, 2.3, 0, 0.3, PALE], ['V', 4.2, 7.67, 2.1, 2.3, 0, 0.45, PALE], ['W', 0, 0.3, 2.3, 4, 0, 0.1, 0x8d979c], ['V', 7.37, 7.67, 2.3, 4, 0, 0.1, 0x8d979c],
    ['W', 0, 11.1, -0.8, 0.45, 0, 0.05, 0xc9c0ae], ['V', 0, 7.67, -0.8, 0.45, 0, 0.05, 0xc9c0ae], ['X', 0.6, 1, -0.8, 3, 0, 0.1, 0x6f4136], ['X', 2.8, 3.2, -0.8, 3, 0, 0.1, 0x6f4136], ['X', 0.4, 3.4, 3, 3.2, 0, 0.8, PALE],
  ],
  boards: [['W', 0.35, 1.7, 2.32, 3.85, 0.06, 'half'], ['V', 4.7, 7.3, 2.32, 3.85, 0.06, 'half'], ['W', 3.5, 5.1, 2.32, 3.8, 0.06, 'brown'], ['W', 7.2, 8.6, 2.32, 3.8, 0.06, 'brown'], ...[['W', 0.4], ['W', 3.6], ['W', 7.2], ['V', 5.2]].map(([f, u]) => [f, u, u + 1.4, 0.5, 1.5, 0.07, 'vent']),
    ['W', 1.95, 3.45, 0.5, 2.05, 0.06, 'black'], ['W', 5.15, 7.05, 0.5, 2.05, 0.06, 'red'], ['V', 1.8, 4.1, 0.5, 2.6, 0.06, 'mixed'], ['W', 0.5, 1.2, 3.95, 4.25, 0.06, 'plaque']],
  pictures: { half: [200, 150, half], brown: [150, 140, brown], vent: [140, 100, vent], plaque: [70, 41, plaque],
    black: [150, 155, tags('#d9b57c', [[0.05, 0.05, 0.85, 0.25, '#2c2930', 41, 5], [0.1, 0.42, 0.75, 0.15, '#2c2930', 45, 2], [0.1, 0.66, 0.8, 0.13, '#2c2930', 47, 2]])], red: [190, 155, tags('#d9b57c', [[0.05, 0.12, 0.8, 0.22, '#b8323c', 51, 5], [0.1, 0.45, 0.6, 0.18, '#2c2930', 53, 4], [0.1, 0.76, 0.8, 0.14, '#b8323c', 57, 3]])],
    mixed: [230, 210, tags('#d9b57c', [[0.05, 0.05, 0.75, 0.22, '#2c2930', 61, 5], [0.5, 0.33, 0.35, 0.13, '#3f7fa3', 63, 4], [0.08, 0.5, 0.45, 0.25, '#2c2930', 67, 4], [0.52, 0.62, 0.42, 0.22, '#8a2f66', 69, 4]])] },
  street: [['clear', 'W', 11, 2.1, 1.5, 'tree'], ['mulberry', 'W', 2.8, 1.8, 0.9], ['mulberry', 'W', 8.8, 1.8, 0.9], ['orange', 'X', -4, 1.7, 1.3]],
};

/** The grocer's front: red frames of a drinks firm round the glass, freezers behind it. */
function grocer(g, w, h) {
  ground(g, w, h, '#c2342f'); for (const x of [0.02, 0.52]) {
    shade(g, w * x, h * 0.05, w * 0.46, h * 0.9, '#5a5a4c', '#2a2a28'); const r = dice(x * 100 + 3); for (let k = 0; k < 18; k++) (g.fillStyle = ['#d8d2c0', '#8aa0a8', '#c9a24b', '#a8463c'][k % 4]), g.fillRect(w * (x + 0.02 + 0.4 * r()), h * (0.27 + 0.05 * r()), 6, h * 0.09);
    (g.fillStyle = '#e2ddcd'), g.fillRect(w * (x + 0.02), h * 0.52, w * 0.2, h * 0.36), (g.fillStyle = '#2f8a72'), g.fillRect(w * (x + 0.24), h * 0.56, w * 0.18, h * 0.32); (g.fillStyle = '#c2342f'), g.beginPath(), g.arc(w * (x + 0.23), h * 0.12, h * 0.1, 0, 7), g.fill(), says(g, 'Coca-Cola', w * (x + 0.23), h * 0.13, w * 0.18, 'brush', h * 0.11, '#f6f1ec');
  }
}
const louvre = (g, w, h) => { ground(g, w, h, '#3a3c41'), slats(g, w * 0.12, h * 0.05, w * 0.76, h * 0.42, '#4a4c52', '#24262a', 6), slats(g, w * 0.3, h * 0.56, w * 0.4, h * 0.36, '#4a4c52', '#24262a', 6); };
const sign = (rows) => (g, w, h) => { ground(g, w, h, '#ddd6c6'); for (const [text, y, size, col] of rows) says(g, text, w / 2, h * y, w * 0.94, 'plain', h * size, col, 800); };
function grille(g, w, h) {
  shade(g, 0, 0, w, h, '#6a6250', '#2c2a26'); (g.fillStyle = '#2e8a72'), g.fillRect(0, 0, w * 0.55, h * 0.06), (g.fillStyle = '#b3342f'), g.fillRect(w * 0.6, h * 0.02, w * 0.4, h * 0.06), (g.fillStyle = '#cfc9b4'), g.fillRect(w * 0.06, h * 0.32, w * 0.24, h * 0.5), (g.fillStyle = '#c99c2c'), g.fillRect(w * 0.38, h * 0.5, w * 0.2, h * 0.36), (g.fillStyle = '#a5372f'), g.fillRect(w * 0.7, h * 0.4, w * 0.2, h * 0.45);
  (g.fillStyle = '#c2b48c'); for (let x = 0; x < w; x += 15) g.fillRect(x, h * 0.1, 4, h * 0.9); for (const y of [0.1, 0.75, 0.97]) g.fillRect(0, h * y, w, 5);
}
const GREY = 0xc4beb2, MARBLE = 0x9c9a94;
const pastry = {
  name: 'spetson-leykados pastry', at: AT, seed: 23025, levels: 7, gf: 5, fh: 3, back: 1, first: 1, sun: true, paint: 0xd6d0c4, slab: [0.34, 0xe3ded3],
  flats: { rail: 'bars', iron: 0xd9d6cf, cloth: 0x6b4a44 },
  ring: [[27.5, -9.6, 0], [15.6, 5.1, 1], [7, -0.89, 1], [19.7, -15.2, 0]],
  frames: { F: { wall: 1 }, W: { wall: 2 }, A: { wall: 2, from: [0, -2.3], to: [18.88, -2.42] }, end: { wall: 2, from: [0, 0], to: [0, -2.3] } },
  storeys: { 1: [[0.3, 'blind'], [8.4, 'flats'], [10.46, 'blind']], 2: [[0.4, 'blind'], [9.6, 'flats'], [18.8, 'flats'], [19.11, 'blind']] },
  plain: [['F', 2.4, null, -0.8, 5, 0, GREY, 0.3], ['A', 0, null, -0.8, 5, 0, 0xa8977a], ['end', 0, null, -0.8, 5, 0, 0xb4aa98]],
  panes: [['F', 3.35, 7.9, 3.45, 4.6, 0.05, BIG, OFFICE, 4], ['F', 8.35, 9.7, 2.6, 4.6, 0.05, BIG, OFFICE], ['A', 0.8, 3.2, 0, 2.7, 0.05, BIG, OFFICE], ['A', 7.4, 10.4, 0, 2.6, 0.05, DOOR, 0, 2], ['A', 3.6, 10.4, 3.35, 4.5, 0.05, BIG, OFFICE, 4], ['A', 11.2, 18.4, 3.35, 4.5, 0.05, BIG, OFFICE, 5]],
  boxes: [
    ['F', 8, 8.3, -0.8, 5, 0, 0.1, MARBLE], ['F', 9.8, 10.1, -0.8, 3, 0, 0.1, MARBLE], ['F', 2.4, 3.2, -0.8, 5, 0, 0.12, 0xd8cdb2], ['F', 10.2, 10.32, -0.8, 4.9, 0, 0.14, 0xd9d5cb], ['F', 0, 2.4, 4.6, 5, -0.3, 0, GREY], ['W', 0, 19.11, 4.6, 5, -0.3, 0, GREY],
    ...[0.5, 5.6, 11.8, 18.45].map((u) => ['W', u, u + 0.65, -0.8, 4.6, -0.65, 0, 0xaaa7a0]),
  ],
  floors: [['W', [[0, 0], [19.11, 0], [19.11, -2.5], [0, -2.4]], 4.97, false, 0xa59c8c]],
  rails: [['F', 3.3, 7.95, 0.05, 1.45, 0.4, 'bars', 0xc9ba92]],
  cloths: [['F', 2.8, 8.7, 3.35, 1.6, 0.8, 0xdcb8a0], ['A', 14.6, 18.7, 3.25, 1.6, 0.8, 0xcdb79c]],
  boards: [['F', 3.3, 7.9, 0.05, 2.45, 0.07, 'grocer', 0.15], ['F', 8.35, 9.75, 0, 2.35, 0.06, 'louvre'], ['A', 10.95, 14.45, 2.65, 3.25, 0.12, 'wares', 0.1], ['A', 11.2, 14, 0.1, 2.55, 0.06, 'grille', 0.1], ['A', 14.6, 18, 0.1, 2.4, 0.06, 'grille', 0.1], ['F', 2.45, 3.15, 0.2, 2.3, 0.15, 'tag'], ['A', 10.45, 10.85, 2.8, 3, 0.08, 'number'], ['F', 2.5, 3.1, 4.1, 4.45, 0.15, 'plaque'], ['A', 15.4, 18.2, 2.45, 2.9, 0.12, 'nuts', 0.1]],
  pictures: { grocer: [460, 240, grocer], louvre: [120, 200, louvre], wares: [440, 66, sign([['ΕΙΔΗ ΖΑΧΑΡΟΠΛΑΣΤΙΚΗΣ', 0.3, 0.4, '#a5283a'], ['ΤΥΠΟΠΟΙΗΜΕΝΑ ΠΡΟΪΟΝΤΑ', 0.74, 0.36, '#4f5660']])], nuts: [300, 48, sign([['ΞΗΡΟΙ ΚΑΡΠΟΙ', 0.54, 0.66, '#a5283a']])], grille: [280, 230, grille], plaque: [70, 41, plaque],
    number: [40, 20, (g, w, h) => { ground(g, w, h, '#a8977a'), says(g, '36', w / 2, h * 0.55, w, 'plain', 18, '#5b4630'); }], tag: [70, 210, tags('#d8cdb2', [[0.05, 0.05, 0.9, 0.12, '#b8483c', 71, 4], [0.05, 0.3, 0.85, 0.1, '#2b2a2c', 73, 3], [0.1, 0.62, 0.7, 0.25, '#2b2a2c', 79, 3]])] },
  street: [['mulberry', 'W', 0.8, 1, 0.8], ['mulberry', 'W', 6.4, 1, 0.9], ['mulberry', 'W', 14.6, 1, 0.6], ['planter', 'W', 16.6, 0.5], ['planter', 'W', 17.9, 0.5]],
  glows: [['F', 5.6, 1.2, 2.4, 2.8, 1.8, 1], ['A', 15.4, 1.3, 2.8, 3, 1.8, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '19_17': { 8410: razor, 17225: apricot, 23025: pastry }, '18_17': { 8411: nailbar, 18432: old } };
