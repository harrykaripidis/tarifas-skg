// Αγίου Μελετίου with Σποράδων. Measured on Mapillary 1445293089332417, 787238758984766, 752206252669192, 735099267718760 and 849462693125005 (July 2022), and on 461500985665601, 727252848439265 and 3141979929421346 (February 2022) for what trees and cars hid.
// The cameras stand up to 6 m off in the data: the widths of the shops come from their proportions, fitted to the walls of the map.
import { DOOR, SHOP, SMALL, WINDOW, says } from './draw.js';

const AT = [243, -2681];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** A picture painted in metres, y up from its lower edge. */
const pic = (wide, high, ppm, paint) => [Math.round(wide * ppm), Math.round(high * ppm), (g, w, h) => {
  const box = (x, y, a, b, col) => ((g.fillStyle = col), g.fillRect(x * ppm, h - (y + b) * ppm, a * ppm, b * ppm));
  const text = (t, x, y, a, size, col, face = 'plain', weight = 700) => says(g, t, x * ppm, h - y * ppm, a * ppm, face, size * ppm, col, weight);
  const blob = (x, y, a, b, col, turn = 0) => ((g.fillStyle = col), g.beginPath(), g.ellipse(x * ppm, h - y * ppm, a * ppm, b * ppm, turn, 0, 7), g.fill());
  const strokes = (x, y, a, size, col, seed = 5) => { const r = dice(seed); for (let k = x; k < x + a; k += size * 0.8) box(k, y, size * (0.3 + 0.4 * r()), size * (0.6 + 0.4 * r()), col); };
  const scrawl = (x, y, a, b, col, thick, n, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick * ppm), (g.lineJoin = g.lineCap = 'round'), g.beginPath(); for (let k = 0; k <= n; k++) g.lineTo((x + (a * k) / n + a * 0.06 * r()) * ppm, h - (y + b * (k % 2 ? 0.55 + 0.45 * r() : 0.45 * r())) * ppm); g.stroke(); };
  const fade = (x, y, a, b, top, low) => { const f = g.createLinearGradient(0, h - (y + b) * ppm, 0, h - y * ppm); f.addColorStop(0, top), f.addColorStop(1, low), box(x, y, a, b, f); };
  paint({ g, box, text, blob, strokes, scrawl, fade });
}];

const PURPLE = 0x343c78, ORANGE = '#dd935c';
const ever = pic(3.3, 3.7, 90, ({ box, text, blob, strokes, fade }) => {
  box(0, 0, 3.3, 3.7, '#d9d9d6'), fade(0, 2.55, 3.3, 1.1, '#1d5f9e', '#23262c'), box(0, 2.55, 3.3, 0.62, '#3a3c42');
  text('EVER', 0.45, 3.45, 0.8, 0.24, '#eef2f5', 'slab'), text('CLEAN', 0.5, 3.24, 0.9, 0.24, '#eef2f5', 'slab'), text('ΕΥΕΞΙΑ', 0.55, 2.8, 0.85, 0.2, '#eef2f5');
  blob(2.1, 2.8, 0.36, 0.24, '#e4e1da'), blob(1.82, 2.98, 0.16, 0.16, '#efece6'), strokes(1.9, 3.42, 1.1, 0.12, '#a9c8e2');
  fade(0.12, 0, 3.06, 2.42, '#2a2320', '#1b1410'), fade(0.12, 1.35, 3.06, 0.6, '#4a2d1c', '#c0702c'), blob(1.75, 1.82, 0.2, 0.12, '#ffd98a'), fade(0.12, 0.25, 3.06, 1.2, '#54341c', '#20160f');
  text('SUPERPREMIUM ΤΡΟΦΗ ΓΙΑ ΣΚΥΛΟΥΣ', 1.1, 2.24, 1.7, 0.1, '#e9e2d6'), text('Επιλέγω', 0.68, 1.86, 0.9, 0.22, '#f2efe8'), text('Profine', 0.86, 1.52, 1.25, 0.34, '#e8dfc0'), blob(2.5, 1, 0.15, 0.42, '#2b1c14'), blob(2.48, 1.45, 0.11, 0.13, '#2b1c14'), box(0.3, 0.1, 2.7, 0.22, '#c9b27a');
});
const equi = pic(3.5, 3.7, 90, ({ box, text, blob }) => {
  box(0, 0, 3.5, 3.7, '#d7d4cb'), box(0, 2.45, 3.5, 0.06, '#8d8c88'), box(0.08, 0, 3.34, 2.38, '#e9e8e4');
  const sacks = (x, y, s) => { for (const [d, c] of [[0, '#a02c4c'], [0.5, '#3f8a48']]) box(x + d * s, y, 0.42 * s, 0.68 * s, '#1c1b1d'), box(x + d * s, y + 0.3 * s, 0.42 * s, 0.14 * s, c); };
  text('EQUILÍBRIO', 1.7, 3.34, 1.7, 0.26, '#4b463e', 'slab', 500), text('EQUILÍBRIO', 1.1, 1.92, 1.7, 0.26, '#4b463e', 'slab', 500), sacks(2.45, 2.62, 1), sacks(0.5, 0, 1.2);
  blob(0.7, 2.75, 0.45, 0.13, '#8a5a34'), blob(0.42, 3, 0.17, 0.17, '#9a6436');
  for (const [x, y] of [[1.35, 2.85], [1.7, 2.85], [2.05, 2.85], [0.75, 1.4], [1.1, 1.4], [1.45, 1.4]]) blob(x, y, 0.12, 0.12, '#a58a3c');
  blob(2.65, 0.42, 0.5, 0.78, '#a9a5a0'), blob(2.72, 0.4, 0.36, 0.7, '#cbc7c1'), blob(2.62, 1.18, 0.38, 0.4, '#a9a5a0'), blob(2.68, 1.18, 0.3, 0.36, '#d5d1cb'), blob(2.4, 1.3, 0.16, 0.26, '#34302f'), blob(2.28, 1.72, 0.13, 0.3, '#3a3433', -0.3), blob(3, 1.72, 0.13, 0.3, '#8f8580', 0.3), blob(2.44, 1.28, 0.05, 0.05, '#0e0d0d'), blob(2.82, 1.28, 0.05, 0.05, '#0e0d0d'), blob(2.64, 0.98, 0.16, 0.12, '#2c2828');
});
const goods = ({ box, blob }, x, y, a, b, seed) => { const r = dice(seed); box(x, y, a, b, '#3a1219'); for (let k = 0; k < 4; k++) box(x, y + b * (0.2 + 0.2 * k), a, 0.03, '#6b2a30'); for (let k = 0; k < 60; k++) blob(x + 0.15 + (a - 0.3) * r(), y + 0.15 + b * 0.7 * r(), 0.08 + 0.08 * r(), 0.07 + 0.08 * r(), ['#8a2f38', '#a88a42', '#40566c', '#8f867c', '#4b3248', '#66302e'][k % 6]); };
const advance = pic(4, 3.7, 90, (p) => {
  const { g, box, text, blob, strokes } = p; box(0, 0, 4, 3.7, '#dedfde'), box(0.02, 2.5, 3.96, 0.02, '#85878a');
  (g.fillStyle = '#26282b'), g.beginPath(); for (const [x, y] of [[0, 3.55], [0.7, 3.6], [1.12, 3.08], [0.85, 2.55], [0, 2.55]]) g.lineTo(x * 90, (3.7 - y) * 90); g.fill();
  box(0, 2.62, 0.78, 0.86, '#a5b0ae'), blob(0.4, 2.85, 0.16, 0.24, '#b06f3a'), blob(0.68, 2.76, 0.1, 0.15, '#cfc5b6');
  box(1.4, 3.18, 1, 0.3, '#2b2c30'), text('ADVANCE', 1.9, 3.33, 0.9, 0.2, '#f1f1ef'), blob(2.32, 3.5, 0.07, 0.07, '#c32f36'), strokes(2.55, 3.36, 1.25, 0.1, '#54585c'), strokes(2.55, 3.2, 1.25, 0.1, '#54585c', 9);
  for (let k = 0; k < 5; k++) box(1.4 + 0.27 * k, 2.68, 0.21, 0.36, '#f4f4f2'), box(1.4 + 0.27 * k, 2.84, 0.21, 0.09, '#2b2c30'); box(3.05, 2.85, 0.75, 0.11, '#3a9cc4');
  goods(p, 0.24, 0.42, 3.52, 1.92, 7), box(0, 0, 4, 0.2, '#aaa79f'); for (const y of [0.24, 2.36]) for (let k = 0; k < 6; k++) box(0.25 + 0.62 * k, y, 0.4, 0.1, k % 2 ? '#3a9cc4' : '#2b2c30'); for (let k = 0; k < 3; k++) box(0.05, 0.6 + 0.6 * k, 0.12, 0.4, '#2b2c30');
});
const logo = ({ blob, text }, x, y, s) => { blob(x - 0.62 * s, y - 0.24 * s, 0.16 * s, 0.2 * s, '#f1ede6'), blob(x + 0.62 * s, y - 0.24 * s, 0.16 * s, 0.2 * s, '#f1ede6'), blob(x, y - 0.24 * s, 0.66 * s, 0.17 * s, '#f1ede6'), blob(x, y + 0.14 * s, 0.44 * s, 0.24 * s, '#38458f'), text('PET', x, y + 0.14 * s, 0.7 * s, 0.34 * s, '#f6f4f0', 'plain', 800), text('PROJECT', x, y - 0.24 * s, 1.1 * s, 0.25 * s, '#38458f', 'plain', 800); };
const petFront = pic(2.54, 3.7, 100, (p) => { p.box(0, 0, 2.54, 3.7, '#e4e2dc'), p.box(0, 2.5, 2.54, 1.2, ORANGE), logo(p, 1.25, 3.12, 1), goods(p, 0.1, 0.5, 2.3, 1.9, 21), p.box(0.3, 0.55, 0.75, 0.8, '#cfcac0'), p.blob(1.9, 0.95, 0.38, 0.34, '#ddd5c6'), p.box(0, 0, 2.54, 0.4, '#d2cec4'); });
const petSide = pic(2.2, 3.7, 100, (p) => {
  const { box, text, blob, strokes } = p; box(0, 0, 2.2, 3.7, '#e4e2dc'), box(0, 2.5, 2.2, 1.2, ORANGE), logo(p, 1.1, 3.12, 0.85), box(0.12, 0.45, 1.96, 1.98, '#2f3a78');
  text('We Make Pets', 1.1, 2.08, 1.7, 0.25, '#f1efe9', 'comic'), text('Happy', 1.1, 1.8, 1, 0.25, '#f1efe9', 'comic'), blob(0.75, 0.95, 0.6, 0.42, ORANGE), blob(0.62, 1.25, 0.2, 0.34, '#d9b98c', 0.3), logo(p, 1.4, 0.82, 0.6), strokes(0.3, 2.28, 1.5, 0.07, '#c3c8e0'), box(0, 0, 2.2, 0.4, '#d2cec4');
});
const roller = (seed, tags) => pic(2.6, 3, 70, ({ box, scrawl }) => { box(0, 0, 2.6, 3, '#a7a5a2'); for (let y = 0; y < 3; y += 0.1) box(0, y, 2.6, 0.035, '#807e7c'); tags.forEach((c, k) => scrawl(0.15 + 0.15 * k, 0.35 + 0.5 * k, 2, 1, c, 0.09, 13, seed + k)); });
const strip = pic(2.6, 0.42, 80, ({ box, strokes, blob }) => { box(0, 0, 2.6, 0.42, '#2c3872'), blob(0.25, 0.21, 0.12, 0.12, '#e8e8ee'), strokes(0.5, 0.13, 1.8, 0.16, '#e8e8ee', 3); });

const CREAM = 0xe3dcc6, WHITE = 0xdfdcd3, SHADE = 0xb8b4aa, PF = 3, PG = 4;
const floorY = (k) => PG + PF * (k - 1);
/** The balconies swell in a bow, a parapet with two white rails above it. Discs of `rounds` would close the gaps between the rails when one looks up, hence a frame for each straight bit. */
const pet = { frames: {}, boxes: [], floors: [] };
const balcony = (id, base, wall, points, storeys) => {
  points.slice(1).forEach((b, i) => {
    const a = points[i], f = `${id}${i}`, long = Math.hypot(b[0] - a[0], b[1] - a[1]); pet.frames[f] = { wall, from: a, to: b };
    for (const k of storeys) for (const [y0, y1, o] of [[-0.22, 0.4, -0.12], [0.55, 0.65, -0.07], [0.82, 0.93, -0.09]]) pet.boxes.push([f, 0, long, floorY(k) + y0, floorY(k) + y1, o, 0, WHITE]);
  });
  const a = points[0], z = points[points.length - 1];
  for (const k of storeys) {
    pet.floors.push([base, [...points, ...(z[1] > 0.1 ? [[z[0], 0], [a[0], 0]] : [[18.5, 0]])], floorY(k) - 0.21, false, SHADE]);
    if (z[1] > 0.1) for (const [u, o] of [[a[0], a[1]], [z[0] - 0.1, z[1]]]) pet.boxes.push([base, u, u + 0.1, floorY(k) - 0.21, floorY(k) + 0.39, 0, o - 0.03, WHITE]);
  }
};
const ALL = [1, 2, 3, 4, 5];
balcony('s', 'S', 8, [[3.6, 0.9], [6.6, 1.7], [9.9, 2], [13.2, 1.7], [16.2, 0.9]], ALL);
balcony('t', 'S', 8, [[0.9, 0.8], [1.5, 1.3], [2.5, 1.3], [3.1, 0.8]], ALL);
balcony('m', 'M', 7, [[1.9, 0.8], [3.6, 1.8], [5.7, 2.1], [7.8, 1.8], [9.5, 0.8]], ALL);
balcony('n', 'M', 7, [[10.1, 1.2], [14.3, 1.2]], ALL);
balcony('c', 'S', 8, [0, 45, 90, 135, 180, 225, 270].map((d) => [18.5 - 1.4 * Math.cos((d * Math.PI) / 180), 1.4 * Math.sin((d * Math.PI) / 180)]), [1]);
balcony('d', 'S', 8, [[16.9, 0], [16.9, 1.5], [20, 1.5], [20, -1.6], [18.5, -1.6]], [2, 3, 4, 5]);
const petshop = {
  name: 'meletiou-sporadon pet', at: AT, seed: 28618, levels: 7, gf: PG, fh: PF, back: 1, first: 1, paint: CREAM, slab: [0.2, WHITE],
  ring: [[17.7, -19.5, 2], [16.9, -13.3, 2], [14.6, -13.8, 2], [14.1, -11.5, 2], [15.9, -11.4, 2], [15.9, -10.6, 2], [21.4, -10, 0], [20.4, -0.8, 1], [5.9, -2.5, 1], [9.2, -20.8, 0]],
  frames: { M: { wall: 7 }, S: { wall: 8 }, ...pet.frames },
  storeys: { 7: [[14.6, 'blind']], 8: [[18.59, 'blind']] },
  plain: [['S', 0, null, -0.8, PG, 0, 0xd5d1c6], ['M', 0, null, -0.8, PG, 0, 0xd5d1c6]],
  panes: [['S', 1.5, 3.2, 0, 2.6, 0.05, DOOR], ['M', 11.4, 13.2, 0, 2.6, 0.05, DOOR],
    ...ALL.flatMap((k) => [['S', 4.4, 15.6, floorY(k), floorY(k) + 2.95, 0.04, WINDOW, 0, 4, k], ['M', 2.6, 9, floorY(k), floorY(k) + 2.95, 0.04, WINDOW, 0, 2, k], ['M', 10.6, 13.8, floorY(k), floorY(k) + 2.95, 0.04, WINDOW, 0, 1, k]])],
  boxes: [...pet.boxes,
    ...[6.7, 10.9, 15.6].map((u) => ['S', u, u + 0.7, -0.8, 3.72, 0, 0.22, PURPLE]), ...[1.92, 5.05, 7.95, 10.7].map((u) => ['M', u, u + 0.45, -0.8, 3.6, 0, 0.16, PURPLE]),
    ['S', 16.3, 18.84, -0.8, 3.7, 0, 0.3, 0xe0ddd5], ['M', 0, 1.9, -0.8, 3.7, 0, 0.3, 0xe0ddd5],
    ['S', 16.35, 16.75, PG, floorY(6), 0, 0.3, WHITE], ['M', 1.4, 1.75, PG, floorY(6), 0, 0.3, WHITE], ['S', 1.1, 3.4, 2.75, 2.95, 0, 0.7, 0xc9c5ba]],
  floors: pet.floors,
  boards: [['S', 3.4, 6.7, 0, 3.7, 0.06, 'ever', 0.05], ['S', 7.4, 10.9, 0, 3.7, 0.06, 'equi', 0.05], ['S', 11.6, 15.6, 0, 3.7, 0.06, 'advance', 0.12], ['S', 16.3, 18.84, 0, 3.7, 0.33, 'petFront', 0.15], ['M', -0.3, 1.9, 0, 3.7, 0.33, 'petSide', 0.1],
    ['M', 2.4, 5.02, 0, 3, 0.06, 'rollA'], ['M', 5.52, 7.92, 0, 3, 0.06, 'rollB'], ['M', 8.42, 10.68, 0, 3, 0.06, 'rollA'], ['M', 2.4, 5.02, 3.08, 3.5, 0.12, 'strip', 0.05], ['M', 5.52, 7.92, 3.08, 3.5, 0.12, 'strip', 0.05], ['M', 8.42, 10.68, 3.08, 3.5, 0.12, 'strip', 0.05]],
  pictures: { ever, equi, advance, petFront, petSide, rollA: roller(11, ['#6d5aa0', '#b8604f', '#4b4a55']), rollB: roller(31, ['#cf7a3c', '#c25a3a', '#6a5a8c']), strip },
  street: [['orange', 'S', 1.2, 1.4, 1.1]],
};

const teal = pic(6.9, 1.6, 60, ({ box, text, fade }) => { fade(0, 0, 6.9, 1.6, '#1b5a6c', '#23748a'), box(0, 0, 6.9, 0.05, '#b59a55'), text('ΚΟΜΜΩΤΗΡΙΟ', 3.6, 0.95, 5, 0.62, '#1b4552', 'plain', 800), text('ΚΟΜΜΩΤΗΡΙΟ', 3.56, 0.99, 5, 0.62, '#a9aca6', 'plain', 800); });
const salon = pic(6.3, 2.9, 60, ({ box, text, fade, scrawl }) => {
  fade(0, 0, 6.3, 2.9, '#121819', '#252c2c'); box(0.3, 0.2, 1.5, 1.7, '#2c1a1c'), box(2.4, 0.3, 1.2, 0.9, '#3d4545'), box(4.4, 0.2, 1.4, 0.8, '#343c3d');
  text('ΚΟΜΜΩΤΗΡΙΟ', 3.7, 1.95, 2.6, 0.32, '#a3adab'), box(2.5, 1.45, 2.4, 0.26, '#7d8785'), text('ανδρικό - γυναικείο - παιδικό', 3.7, 1.58, 2.3, 0.17, '#1f2728'); scrawl(0.2, 0.15, 5.9, 0.25, '#8d9795', 0.03, 14, 8);
  for (const x of [0, 1.95, 5.05, 6.22]) box(x, 0, 0.08, 2.9, '#8b8466'); box(0, 2.8, 6.3, 0.1, '#b59a55'), box(0, 0, 6.3, 0.08, '#8b8466');
});
const dark = pic(3, 3, 60, ({ box, scrawl }) => { box(0, 0, 3, 3, '#26282a'); for (let x = 0.1; x < 3; x += 0.16) box(x, 2.3, 0.04, 0.6, '#6e7070'); box(1.75, 0, 1.1, 2.2, '#8b8579'), scrawl(1.85, 1.5, 0.85, 0.3, '#2b2b2b', 0.05, 8, 3), scrawl(1.9, 0.6, 0.7, 0.35, '#2b2b2b', 0.05, 7, 6), scrawl(0.2, 1, 1.3, 0.5, '#9b2f35', 0.06, 9, 4), scrawl(0.5, 1.8, 1.6, 0.35, '#b9bab6', 0.07, 10, 9); });
const plainRoller = pic(2.4, 2.6, 40, ({ box }) => { box(0, 0, 2.4, 2.6, '#8d8a83'); for (let y = 0; y < 2.6; y += 0.12) box(0, y, 2.4, 0.045, '#66635d'); });
const TREAD = 0x9c978a, HG = 4.8;
// The trees on Μελετίου are privets, green in February too: the mulberry of the game stands bare then, so the orange takes their place.
const salonHouse = {
  name: 'meletiou-sporadon salon', at: AT, seed: 28645, levels: 6, gf: HG, fh: 3.05, back: 0, first: 1, paint: 0xddd7c8, slab: [0.24, 0xdedbd2], flats: { rail: 'ornate', iron: 0x2f2d2a, cloth: 0x4a7d63 },
  ring: [[-11.7, -21.1, 2], [-10.1, -20.9, 2], [-9.5, -24.5, 2], [-10.5, -24.8, 2], [-10, -29, 2], [-8.8, -28.8, 2], [-8, -32.6, 0], [1.5, -30.3, 1], [-3.3, -3.7, 1], [-14, -5.5, 0]],
  frames: { S: { wall: 7 }, M: { wall: 8 } },
  storeys: {}, cloths: [],
  plain: [['S', 0, 7.5, -0.8, HG, 0, 0x2f2f2d], ['S', 7.5, null, -0.8, HG, 0, 0xb9b1a0], ['M', 0, null, -0.8, HG, 0, 0x2f2f2d]],
  panes: [['S', 9, 10.9, 0, 2.6, 0.05, DOOR]],
  boxes: [['M', 10.25, 10.95, -0.8, 2.9, 0, 0.14, TREAD], ['S', -0.14, 0.5, -0.8, 2.9, 0, 0.14, TREAD], ['M', 3.2, 3.7, -0.8, 2.9, 0, 0.14, TREAD], ['S', 6.95, 7.45, -0.8, 2.9, 0, 0.14, TREAD], ['M', 3.2, 11.2, 2.92, 4.4, 0, 0.3, 0x1f667a], ['S', 0, 7.45, 2.92, 4.4, 0, 0.3, 0x1f667a]],
  boards: [['M', 3.75, 10.65, 2.92, 4.4, 0.33, 'teal', 0.05], ['S', 0.1, 7, 2.92, 4.4, 0.33, 'teal', 0.05], ['M', 3.75, 10.2, 0, 2.9, 0.06, 'salon', 0.12], ['S', 0.55, 6.9, 0, 2.9, 0.06, 'salon', 0.12], ['M', 0.1, 3.1, 0, 3, 0.06, 'dark'], ...[12, 15.4, 18.8, 22.2].map((u) => ['S', u, u + 2.6, 0, 2.7, 0.06, 'plainRoller'])],
  pictures: { teal, salon, dark, plainRoller },
  street: [['orange', 'S', 2.6, 1.4, 1.25], ['orange', 'S', 11, 1.4, 1.1], ['orange', 'M', 7.4, 1.8, 1], ['bush', 'M', 9.7, 1.8, 0.8], ['clear', 'M', 3, 1, 3], ['clear', 'M', 8.5, 1, 3], ['clear', 'S', 1, 1, 3], ['clear', 'S', 5, 1, 3]],
};

const blinds = pic(1.6, 1.4, 70, ({ box }) => { box(0, 0, 1.6, 1.4, '#c9bd98'), box(0.08, 0.06, 1.44, 1.28, '#5f3f38'); for (let y = 0.1; y < 1.3; y += 0.09) box(0.08, y, 1.44, 0.03, '#472e29'); });
const casement = pic(0.9, 1.3, 70, ({ box }) => { box(0, 0, 0.9, 1.3, '#e3e0d6'), box(0.09, 0.1, 0.33, 1.1, '#5d6664'), box(0.49, 0.1, 0.33, 1.1, '#6d7674'), box(0.09, 0.82, 0.73, 0.05, '#e3e0d6'); });
const cellar = pic(1.7, 1.2, 60, ({ box }) => { box(0, 0, 1.7, 1.2, '#8b8973'); for (let k = 0; k < 4; k++) box(0.06 + 0.41 * k, 0.05, 0.36, 1.08, '#74776b'), box(0.22 + 0.41 * k, 0.05, 0.03, 1.08, '#5a5d53'); });
const tag = pic(2.8, 0.7, 80, ({ box, scrawl }) => { box(0, 0, 2.8, 0.7, '#d0bd8c'), scrawl(0.1, 0.12, 1.4, 0.42, '#3b3a38', 0.06, 9, 12), scrawl(1.6, 0.08, 1.05, 0.5, '#77756f', 0.13, 8, 5), scrawl(1.6, 0.08, 1.05, 0.5, '#33322f', 0.03, 8, 5); });
const names = pic(0.9, 0.42, 90, ({ box, text }) => { box(0, 0, 0.9, 0.42, '#51717c'), text('ΑΓ. ΜΕΛΕΤΙΟΥ', 0.45, 0.21, 0.82, 0.15, '#dfe4e2'); });
const names2 = pic(0.9, 0.42, 90, ({ box, text }) => { box(0, 0, 0.9, 0.42, '#51717c'), text('ΣΠΟΡΑΔΩΝ', 0.45, 0.21, 0.8, 0.16, '#dfe4e2'); });
const SAND = 0xd0bd8c, BG = 4.2, BF = 3.3, top = BG + 2 * BF, GREY = 0x737d74;
const beige = {
  name: 'meletiou-sporadon beige', at: AT, seed: 26507, levels: 3, gf: BG, fh: BF, back: 0, first: 1, paint: 0xd8c697, slab: [0.2, 0xd8c697], worn: 0.15,
  ring: [[7.4, 6.6, 1], [7.5, 5.4, 1], [11.2, 6, 2], [11.1, 7.4, 1], [14.4, 7.6, 0], [12.7, 22.1, 2], [-1, 18.4, 1], [0.7, 11.7, 1], [1.5, 11.9, 1], [3.1, 5.8, 1]],
  frames: { a: { wall: 0 }, E: { wall: 1 }, X: { wall: 3 }, P: { wall: 6 }, b: { wall: 7 }, W: { wall: 8 }, N: { wall: 9 } },
  storeys: { 0: [[1.2, 'blind']], 1: [[3.75, 'blind']], 6: [[6.91, 'blind']], 7: [[0.82, 'blind']], 8: [[6.31, 'blind']], 9: [[4.37, 'blind']] },
  plain: ['a', 'E', 'X', 'P', 'b', 'W', 'N'].map((f) => [f, 0, null, -0.8, BG, 0, SAND]),
  panes: [['X', 0.9, 2.4, 0, 2.6, 0.05, DOOR], ['P', 5.2, 6.4, 0, 2.3, 0.05, DOOR]],
  boxes: [
    ...[BG, BG + BF].flatMap((y) => [['N', 0, 5.17, y - 0.15, y + 0.4, 0, 1.12, 0xdccb9e], ['W', 0, 6.25, y - 0.15, y + 0.4, 0, 0.8, 0xdccb9e]]),
    ['N', 0, 4.65, top, top + 0.16, 0, 0.35, 0x7d5546], ['W', 0, 6.25, top, top + 0.16, 0, 0.35, 0x7d5546],
    ['N', 1.3, 2, 2.75, 3.25, 0, 0.32, 0xd9d8d2], ['W', 3.2, 3.9, BG + 1.7, BG + 2.2, 0, 0.3, 0xd9d8d2], ['N', 1.15, 1.25, -0.8, 2.9, 0, 0.09, 0xa79a78],
    ['P', 2.3, 4.6, 1.9, 2.12, 0, 0.35, 0xc9bb93], ['W', 4.9, 5.7, -0.4, 1.5, 0.05, 0.4, 0xc9c1ab]],
  rails: [...[BG, BG + BF].flatMap((y) => [['N', 0, 5.12, y + 0.4, 0.6, 1.06, 'bars', GREY], ['W', -1.06, 6.2, y + 0.4, 0.6, 0.74, 'bars', GREY]]), ['E', 0, 3.7, top + 0.2, 0.8, -0.2, 'bars', GREY], ['P', 0, 6.9, top + 0.2, 0.8, -0.2, 'bars', GREY]],
  cloths: [['W', 0.2, 3.4, BG + BF - 0.2, 0.9, 0.7, 0xdcd8cc], ['P', 4.6, 6.4, BG + 2.6, 0.8, 0.6, 0xb9ad98]],
  hedges: [['P', 2.4, 4.5, 0.3, 0.3]],
  boards: [
    ['N', 2.4, 3.95, 2, 3.4, 0.05, 'blinds'], ['W', 0.5, 2.3, 2, 3.4, 0.05, 'blinds'], ['P', 2.6, 4.1, 2.1, 3.5, 0.05, 'blinds'], ['E', 1.9, 2.8, 2.05, 3.35, 0.05, 'casement'], ['W', 4.3, 5, 2.1, 3.3, 0.05, 'casement'],
    ['N', 2.5, 3.9, 0, 1.15, 0.05, 'cellar'], ['W', 0.6, 2.4, 0, 1.15, 0.05, 'cellar'], ['P', 1, 2.2, 0, 1.15, 0.05, 'cellar'], ['P', 2.8, 4.4, 0, 1.15, 0.05, 'cellar'], ['E', 1.9, 2.8, 0, 1.15, 0.05, 'cellar'],
    ['W', 0.7, 3.5, 1.25, 1.92, 0.04, 'tag'], ['N', 3.45, 4.3, 3.5, 3.88, 0.05, 'names'], ['W', 0.08, 0.93, 3.5, 3.88, 0.05, 'names2'],
    ...[BG, BG + BF].flatMap((y) => [['N', 1.6, 3.5, y + 0.4, y + 2.4, 0.05, 'blinds'], ['W', 0.6, 2.6, y + 0.4, y + 2.4, 0.05, 'blinds'], ['W', 4.4, 5.6, y + 0.4, y + 2.4, 0.05, 'blinds'], ['P', 0.7, 2.1, y + 0.95, y + 2.35, 0.05, 'blinds'], ['P', 4.7, 6.1, y + 0.95, y + 2.35, 0.05, 'blinds'], ['E', 1.4, 2.3, y + 0.95, y + 2.3, 0.05, 'casement']])],
  pictures: { blinds, casement, cellar, tag, names, names2 },
  street: [['orange', 'P', 3.4, 1.5, 1.15], ['orange', 'X', 0.4, 2.2, 0.9]],
};

const repairs = pic(3, 2.9, 80, ({ box, text, scrawl }) => { box(0, 0, 3, 2.9, '#c9c2ae'); for (let y = 0; y < 2.3; y += 0.1) box(0, y, 3, 0.035, '#a49d8a'); box(0, 2.4, 3, 0.5, '#cfcac0'), box(0.05, 2.45, 2.9, 0.4, '#b8474a'), text('ΕΠΙΔΙΟΡΘΩΣΕΙΣ', 1.5, 2.65, 2.7, 0.3, '#efe6df'), scrawl(0.4, 1.2, 1.7, 0.7, '#3a3a3c', 0.06, 11, 14), scrawl(1.3, 0.5, 1.2, 0.4, '#4a3a6c', 0.07, 7, 22); });
const TAN = 0xc7b58e, CG = 3.5, CF = 3.05;
const corner = {
  name: 'meletiou-sporadon repairs', at: AT, seed: 23627, levels: 5, gf: CG, fh: CF, back: 1, first: 1, paint: 0xdcd5c0, slab: [0.2, 0xd8d3c6], flats: { rail: 'bars', iron: 0x47504a, cloth: 0xc9c0aa },
  ring: [[-23.8, 1.8, 1], [-6.4, 4.6, 1], [-9.3, 17.6, 0], [-18.3, 16.3, 2], [-18.3, 15.2, 2], [-23.3, 14.5, 0], [-23.7, 7.5, 0]],
  frames: { M: { wall: 0 }, S: { wall: 1 } },
  storeys: { 0: [[2.8, 'blind'], [10, 'flats'], [17.62, 'flats']], 1: [[8.6, 'flats'], [13.32, 'blind']] },
  plain: [['M', 0, null, -0.8, CG, 0, 0xd6c9a4], ['S', 0, null, -0.8, CG, 0, 0xcfc3a0]],
  panes: [['M', 5, 6.4, 0, 2.5, 0.05, DOOR], ['M', 7.2, 10.2, 0.2, 2.7, 0.05, SHOP, SMALL], ...[1, 2, 3].map((k) => ['S', 9.9, 12.3, CG + CF * (k - 1), CG + CF * k - 0.05, 0.4, WINDOW, 0, 1, k])],
  boxes: [['S', 9.4, 12.8, CG - 0.1, CG + 3 * CF, 0, 0.36, TAN], ['S', 12.75, 13.4, -0.8, CG, 0, 0.12, 0xddd6c4], ['M', -0.12, 0.6, -0.8, CG, 0, 0.12, 0xddd6c4], ['M', 0, 4.4, CG - 0.12, CG + 0.05, 0, 0.35, 0xd8d3c6]],
  cloths: [['S', 8.6, 12.5, 3.1, 1.2, 0.6, 0xb9b3a4]],
  boards: [['M', 0.8, 4, 0, 2.9, 0.06, 'repairs'], ['M', 11, 13.4, 0, 2.6, 0.06, 'shut'], ['M', 14.2, 16.6, 0, 2.6, 0.06, 'shut'], ['S', 10.2, 12.6, 0, 2.6, 0.06, 'shut'], ['S', 7.2, 9.6, 0, 2.6, 0.06, 'shut'], ['S', 3, 5.4, 0, 2.6, 0.06, 'shut']],
  pictures: { repairs, shut: plainRoller },
  street: [['orange', 'S', 8, 1.4, 1.15], ['orange', 'S', 2, 1.4, 1.1]],
};

const panel = pic(1.3, 2.7, 60, ({ box }) => { box(0, 0, 1.3, 2.7, '#d9d5c6'), box(0.1, 0.05, 1.1, 2.55, '#e6e3d8'); for (const x of [0.2, 0.7]) for (const y of [0.2, 0.8, 1.4, 2]) box(x, y, 0.38, 0.45, '#d3cfc1'); box(1.08, 1.1, 0.05, 0.25, '#6d675c'); });
const cloudy = pic(2.7, 3.1, 60, ({ fade, strokes, box }) => { fade(0, 0, 2.7, 3.1, '#aeb6b0', '#c5c4bb'), box(0, 2.7, 2.7, 0.4, '#3e3f78'), strokes(0.1, 2.76, 2.4, 0.3, '#b23a4a', 6), box(0, 0, 0.06, 3.1, '#d9d5c6'), box(2.64, 0, 0.06, 3.1, '#d9d5c6'); });
const redFrames = pic(6, 3, 50, ({ box, fade, scrawl }) => { fade(0, 0, 6, 3, '#2a3332', '#475150'); for (const [x, a] of [[0, 1.1], [4.4, 0.18], [5.8, 0.2]]) box(x, 0, a, 3, '#5a2027'); box(1.1, 0, 0.2, 3, '#6f7371'), box(2.6, 0, 0.08, 3, '#39413f'), box(3.5, 0, 0.08, 3, '#39413f'), box(0, 2.9, 6, 0.1, '#5a2027'), scrawl(0.35, 0.8, 0.4, 1.1, '#a59a98', 0.03, 8, 4); for (let y = 0.3; y < 2.9; y += 0.42) box(4.58, y, 1.22, 0.04, '#c9c6bd'); for (const x of [4.95, 5.4]) box(x, 0, 0.04, 2.9, '#c9c6bd'); });
const louvre = pic(2.4, 0.9, 40, ({ box }) => { box(0, 0, 2.4, 0.9, '#5a5850'); for (let y = 0.05; y < 0.9; y += 0.12) box(0.05, y, 2.3, 0.05, '#9b978a'); });
const KG = 5;
const eighteen = {
  name: 'meletiou-sporadon eighteen', at: AT, seed: 28648, levels: 6, gf: KG, fh: 3.05, back: 0, first: 1, paint: 0xd9cba8, slab: [0.26, 0xdfddd6], flats: { rail: 'glass', iron: 0xc3ccd2, cloth: 0x34406e },
  ring: [[-33.1, -28.2, 2], [-25.6, -27.6, 2], [-25.3, -29.8, 2], [-17.5, -29.1, 2], [-18.1, -25.1, 2], [-11.3, -24.1, 0], [-14, -5.5, 1], [-35.1, -8.4, 0]],
  frames: { M: { wall: 6 } },
  storeys: {}, cloths: [],
  plain: [['M', 0, 3.6, -0.8, KG, 0, 0xddd0ac], ['M', 3.6, 7.5, -0.8, KG, 0, 0xd5cfc0], ['M', 7.5, 13.8, -0.8, KG, 0, 0x85857f], ['M', 13.8, null, -0.8, KG, 0, 0xdcdad2]],
  panes: [['M', 4, 7.1, 0, 2.8, 0.05, DOOR, 0, 2]],
  boxes: [['M', 3.6, 7.4, 2.85, 3.45, 0, 0.5, 0xddd8ca], ['M', 0, 3.55, 3.2, 3.45, 0, 0.3, 0xe0d5b4], ['M', 7.5, 7.75, -0.8, KG, 0, 0.15, 0x5a3a34], ['M', 7.75, 13.8, 3.05, 3.4, 0, 0.35, 0xa3a29a], ['M', 3.72, 3.98, 1.2, 1.65, 0, 0.12, 0x2c2d2e], ['M', 8, 9, 4.1, 4.75, 0, 0.35, 0xd5d3cb]],
  boards: [['M', 1.7, 3, 0, 2.7, 0.06, 'panel'], ['M', 0.4, 1.5, 0, 2.7, 0.06, 'cloudy'], ['M', 7.8, 13.75, 0, 3, 0.06, 'redFrames', 0.05], ['M', 14.4, 17.1, 0, 3.1, 0.06, 'cloudy'], ['M', 17.7, 19.1, 0, 2.9, 0.06, 'panel'], ['M', 14.9, 17.3, 3.75, 4.65, 0.05, 'louvre'], ['M', 18.3, 19.5, 3.75, 4.65, 0.05, 'louvre'], ['M', 5, 6.1, 3.8, 4.5, 0.05, 'louvre']],
  pictures: { panel, cloudy, redFrames, louvre },
  street: [['clear', 'M', 3, 1, 4], ['clear', 'M', 9.5, 1, 4], ['clear', 'M', 16.5, 1, 5], ['orange', 'M', 0.2, 1.9, 0.95], ['orange', 'M', 10.8, 1.9, 0.9], ['orange', 'M', 17.3, 1.9, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_16': { 28645: salonHouse, 26507: beige, 23627: corner, 28648: eighteen }, '19_16': { 28618: petshop } };
