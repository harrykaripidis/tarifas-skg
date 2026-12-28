// Αγίου Κωνσταντίνου with Μενάνδρου. Measured on Mapillary 390440009657961, 125749113191324, 1605097346541179, 1151638125629509, 408575200724475, 175325801507600, 5402182056460000, 316837180581849 and 593052221700869 (April 2022).
// The walls of the map lie 1 to 1.5 m behind the real ones; widths and heights here come from two cameras each, so they do not match a single straightened photo.
import { BIG, CLOTHES, OFFICE, SHOP, ground, plate, says } from './draw.js';

const AT = [-812, -1003];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const louvres = (g, x, y, w, h) => { box(g, '#4d3a33', x, y, w, h); for (let k = y + 4; k < y + h - 3; k += 6) box(g, '#7d655a', x + 4, k, w / 2 - 7, 2.5), box(g, '#7d655a', x + w / 2 + 3, k, w / 2 - 7, 2.5); box(g, '#33251f', x + w / 2 - 1, y, 2, h); };

const STONE = 0xcdc4b6, CREAM = 0xe7dcbd, TRIM = 0xf1ece0, BROWN = 0x4a4340;
function shelves(g, w, h) {
  ground(g, w, h, '#23211f'); const r = dice(9);
  for (let k = 0; k < 5; k++) { const y = h * (0.4 + 0.12 * k); for (let x = 6; x < w - 14; x += 13) box(g, ['#e9e9ea', '#cfd3da', '#f4f3f0', '#8fa0bf'][Math.floor(r() * 3.3)], x, y + 8 * r(), 13, h * 0.075); box(g, '#e6e4de', 2, y + h * 0.08, w - 4, 4); }
  box(g, '#e6e4de', 2, h * 0.37, 4, h * 0.6), box(g, '#e6e4de', w - 6, h * 0.37, 4, h * 0.6);
}
function price(g, w, h) {
  ground(g, w, h, '#c9beb0'); box(g, '#2e2a29', 0, 0, w * 0.45, h);
  g.strokeStyle = '#3f9a6c'; g.lineWidth = 3; g.beginPath(); g.ellipse(w * 0.72, h * 0.3, w * 0.2, h * 0.03, 0, 0, 7); g.moveTo(w * 0.55, h * 0.34); g.lineTo(w * 0.9, h * 0.33); g.stroke();
  ['ЕДРО', 'ДРЕБНО', 'КОСТЮМИ', 'ЖИЛЕТКИ', 'БЛУЗИ'].forEach((t, k) => says(g, t, w * 0.725, h * (0.44 + 0.085 * k), w * 0.48, 'plain', h * 0.07, '#a8483f'));
}
const letters = (text, col) => (g, w, h) => { ground(g, w, h, '#b9bcc0'); const b = h / text.length; text.forEach((t, k) => { box(g, '#f3f2ee', 3, k * b + 3, w - 6, b - 6); says(g, t, w / 2, (k + 0.54) * b, w * 0.8, 'plain', b * 0.72, col, 800); }); };
const gold = (g, w, h) => { ground(g, w, h, '#4a4340'); says(g, 'DIMA', w * 0.42, h * 0.36, w * 0.62, 'slab', h * 0.42, '#c08a55'); says(g, 'S.A.', w * 0.84, h * 0.44, w * 0.18, 'slab', h * 0.2, '#c08a55'); says(g, 'fashion club', w * 0.5, h * 0.74, w * 0.86, 'slab', h * 0.24, '#c08a55'); };

const nBays = [2.73, 6.2, 9.7], wBays = [1.5, 4.9, 8.4, 11.85];
/** Some windows are lit at night, always the same ones. */
const lit = (n) => (Math.round(n * 7) % 4 === 1 ? 0.35 : 0);
const casement = (g, w, h) => { ground(g, w, h, '#e4e0d6'); for (const x of [0.07, 0.53]) for (const [y, a] of [[0.03, 0.24], [0.3, 0.67]]) { const f = g.createLinearGradient(0, h * y, w, h * (y + a)); f.addColorStop(0, '#56657a'), f.addColorStop(1, '#262d3a'), (g.fillStyle = f), g.fillRect(w * x, h * y, w * 0.4, h * a); } };
/** A window with a white frame; the frame is a box, for the shadow it gives. */
const framed = (f, u, y0, y1, wide, k = 1, foot = 0) => ({
  boxes: [[f, u - wide / 2 - 0.3, u + wide / 2 + 0.3, y0 - 0.2 - foot, y1 + 0.3, 0, 0.07, TRIM]],
  boards: Array.from({ length: k }, (_, i) => [f, u - wide / 2 + (i * wide) / k + (i ? 0.1 : 0), u - wide / 2 + ((i + 1) * wide) / k - (i < k - 1 ? 0.1 : 0), y0, y1, 0.1, 'casement', lit(u + y0 + i)]),
});
const dimaWindows = [
  ...[2.3, 9.2].flatMap((u) => [framed('N', u, 7.9, 10.1, 2, 2, 0.5), framed('N', u, 12, 14.5, 1.15), framed('N', u, 16.4, 18.3, 2, 2, 0.5)]),
  framed('N', 5.9, 7.2, 10.1, 1.2), framed('N', 5.9, 11.6, 14.5, 1.2), framed('N', 5.9, 16.4, 18.3, 1.3, 1, 0.5),
  ...[1.7, 4.9, 8.3, 11.8, 15.4].flatMap((u, k) => [framed('W', u, k === 2 ? 7.2 : 7.9, 10.1, 1.1, 1, k === 2 ? 0 : 0.5), framed('W', u, k === 2 ? 11.6 : 12, 14.5, 1.1), framed('W', u, 16.4, 18.3, 1.1, 1, 0.5)]),
];
const pilasters = (f, bays, wide, end) => { const e = [0, ...bays.flatMap((u) => [u - wide / 2, u + wide / 2]), end], out = []; for (let k = 0; k < e.length; k += 2) out.push([f, e[k], e[k + 1], -0.8, 6, 0, 0.28, STONE], [f, e[k], e[k + 1], -0.8, 1.5, 0.28, 0.34, STONE]); return out; };
const dima = {
  name: 'konstantinou-menandrou dima', at: AT, seed: 22119, levels: 4, gf: 6.7, fh: 4.3, back: 0, first: 1, sun: false, paint: CREAM, slab: [0.2, TRIM],
  ring: [[2.3, 10.7, 1], [13.4, 13.3, 0], [9.3, 32.4, 0], [-2.4, 29.8, 1]],
  frames: { N: { wall: 0 }, W: { wall: 3 }, east: { wall: 0, from: [11.15, 0.45], to: [11.15, 1.75] }, west: { wall: 0, from: [11.25, 1.75], to: [11.25, 0.45] } },
  storeys: { 0: [[11.4, 'blind']], 3: [[19.66, 'blind']] },
  plain: [['N', 0, null, -0.8, 6.7, 0, STONE], ['W', 0, null, -0.8, 6.7, 0, STONE]],
  panes: [
    ...nBays.map((u) => ['N', u - 0.95, u + 0.95, 4.55, 5.95, 0.05, SHOP, OFFICE]), ['N', 5.25, 7.15, 0.02, 3.3, 0.05, SHOP, CLOTHES],
    ...wBays.flatMap((u) => [['W', u - 0.8, u + 0.8, 4.55, 5.95, 0.05, SHOP, OFFICE], ['W', u - 0.8, u + 0.8, 0.45, 3.3, 0.05, SHOP, CLOTHES]]), ['W', 14.6, 16.6, 4.55, 5.95, 0.05, SHOP, OFFICE],
  ],
  boxes: [
    ...pilasters('N', nBays, 1.9, 11.46), ...pilasters('W', [...wBays, 15.6], 1.65, 19.6),
    ...nBays.map((u) => ['N', u - 0.95, u + 0.95, 3.3, 4.55, 0, 0.2, BROWN]), ...wBays.map((u) => ['W', u - 0.82, u + 0.82, 3.3, 4.55, 0, 0.2, BROWN]), ['W', 14.78, 16.42, 3.3, 4.55, 0, 0.2, BROWN],
    ...wBays.map((u) => ['W', u - 0.9, u + 0.9, -0.8, 0.3, 0.34, 0.7, 0xc4bbad]),
    ...['N', 'W'].flatMap((f, k) => { const end = k ? 19.6 : 11.46; return [[f, 0, end, 6, 6.35, 0, 0.3, STONE], [f, 0, end, 6.35, 6.7, 0, 0.5, TRIM], [f, 0, end, 15.05, 15.25, 0, 0.12, TRIM], [f, 0, end, 19.15, 19.6, 0, 0.6, TRIM]]; }),
    ['N', 4.5, 7.3, 6.95, 7.15, 0, 1, TRIM], ['N', 4.7, 7.1, 11.35, 11.55, 0, 0.8, TRIM], ['W', 6.6, 10.4, 6.95, 7.15, 0, 1.1, TRIM], ['W', 7.1, 9.6, 11.35, 11.55, 0, 0.9, TRIM],
    ...dimaWindows.flatMap((w) => w.boxes),
    ['N', 11.16, 11.24, 7.3, 13.9, 0.45, 0.55, 0x8b8e90], ['N', 11.16, 11.24, 11.4, 11.5, 0, 1.7, 0x8b8e90], ['N', 11.16, 11.24, 8, 8.1, 0, 1, 0x8b8e90],
  ],
  rails: [['N', 4.55, 7.25, 7.15, 1, 0.95, 'bars', 0x2c2a29], ['N', 4.75, 7.05, 11.55, 0.9, 0.75, 'bars', 0x2c2a29], ['W', 6.65, 10.35, 7.15, 1, 1.05, 'bars', 0x2c2a29], ['W', 7.15, 9.55, 11.55, 0.9, 0.85, 'bars', 0x2c2a29], ['N', -2, 5.5, -0.1, 0.95, 4.9, 'bars', 0x3d3a36]],
  boards: [
    ...dimaWindows.flatMap((w) => w.boards),
    ['N', 1.78, 3.68, 0.1, 3.3, 0.06, 'shelves', 0.1], ['N', 8.75, 10.65, 0.1, 3.3, 0.06, 'shelves', 0.1], ['N', 5.3, 7.1, 3.35, 4.5, 0.23, 'gold'], ['W', 7.6, 9.2, 3.35, 4.5, 0.23, 'gold'], ['W', 14.78, 16.42, 0, 3.3, 0.06, 'price'],
    ['east', 0.65, 1.3, 9.2, 13.9, 0.02, 'red', 0.2], ['east', 0, 0.65, 7.3, 11.4, 0.02, 'blue', 0.2], ['west', 0, 0.65, 9.2, 13.9, 0.02, 'red', 0.2], ['west', 0.65, 1.3, 7.3, 11.4, 0.02, 'blue', 0.2],
  ],
  pictures: { casement: [96, 200, casement], shelves: [190, 320, shelves], gold: [200, 125, gold], price: [170, 340, price], red: [56, 400, letters(['D', 'I', 'M', 'A', 'S.A'], '#c22a2a')], blue: [56, 350, letters(['Μ', 'Ο', 'Δ', 'Α', 'Σ'], '#2a4f9c')] },
  street: [['clear', 'N', -3.8, 4.6, 2, 'tree'], ['mulberry', 'N', 2.4, 4.2, 0.45], ...[7.2, 8.8, 10.4, 12.1, 13.7, 15.4].map((u) => ['bollard', 'W', u, 1.8])],
  glows: [['N', 6.2, 1.2, 3, 2.4, 1.9, 1], ['W', 5, 1.1, 2.6, 3, 1.9, 0.9]],
};

const PINK = 0xe2b3a0, JOINT = 0xac7f70, OCHRE = 0xd8c59c, MARBLE = 0xd3cfc5, NIGHT = 0x475062, PALE = '#ddd0ac';
/** Shutters under a flat arch, and the panel below them. */
function arch(g, w, h) {
  ground(g, w, h, '#e2b3a0'); g.fillStyle = PALE; g.beginPath(); g.moveTo(0, h); g.lineTo(0, h * 0.1); g.quadraticCurveTo(w / 2, -h * 0.08, w, h * 0.1); g.lineTo(w, h); g.fill();
  box(g, '#b9a782', w * 0.08, h * 0.12, 3, h * 0.88), box(g, '#b9a782', w * 0.91, h * 0.12, 3, h * 0.88); louvres(g, w * 0.18, h * 0.11, w * 0.64, h * 0.63);
  box(g, '#e2b3a0', w * 0.16, h * 0.78, w * 0.68, h * 0.17), box(g, '#eadfc0', w * 0.22, h * 0.8, w * 0.56, h * 0.13);
}
function pediment(g, w, h) {
  ground(g, w, h, '#e2b3a0'); g.fillStyle = PALE; g.beginPath(); g.moveTo(0, h * 0.13); g.lineTo(w / 2, 0); g.lineTo(w, h * 0.13); g.fill(); g.fillStyle = '#b08f6d'; g.beginPath(); g.moveTo(w * 0.17, h * 0.112); g.lineTo(w / 2, h * 0.035); g.lineTo(w * 0.83, h * 0.112); g.fill();
  box(g, PALE, w * 0.1, h * 0.13, w * 0.8, h * 0.87); box(g, '#a8946e', w * 0.1, h * 0.2, w * 0.8, 3); louvres(g, w * 0.24, h * 0.24, w * 0.52, h * 0.74);
}
function grating(g, w, h) {
  ground(g, w, h, '#d3cfc5'); g.fillStyle = '#4b4340'; g.beginPath(); g.moveTo(w * 0.08, h); g.lineTo(w * 0.08, h * 0.16); g.quadraticCurveTo(w / 2, -h * 0.03, w * 0.92, h * 0.16); g.lineTo(w * 0.92, h); g.fill();
  g.strokeStyle = '#a89d92'; g.lineWidth = 2; g.beginPath(); for (let k = 0; k < 8; k++) g.moveTo(w / 2, h * 0.55), g.lineTo(w * (0.5 + 0.4 * Math.cos(k * 0.785)), h * (0.55 + 0.4 * Math.sin(k * 0.785))); for (const x of [0.3, 0.7]) g.moveTo(w * x, h * 0.1), g.lineTo(w * x, h); g.stroke(); g.beginPath(); g.arc(w / 2, h * 0.55, w * 0.16, 0, 7); g.stroke();
}
const barred = (g, w, h) => { casement(g, w, h); g.fillStyle = '#d9d6cf'; for (const x of [0.2, 0.4, 0.6, 0.8]) g.fillRect(w * x, 0, 2, h); for (const y of [0.25, 0.5, 0.75]) g.fillRect(0, h * y, w, 2); };
function gate(g, w, h) {
  ground(g, w, h, '#ded9ce'); for (const k of [0.04, 0.1]) (g.strokeStyle = '#aaa396'), (g.lineWidth = 3), g.strokeRect(w * k, h * k * 0.7, w * (1 - 2 * k), h);
  box(g, '#2a211e', w * 0.2, h * 0.15, w * 0.6, h * 0.85); box(g, '#5d4238', w * 0.68, h * 0.27, w * 0.12, h * 0.73); box(g, '#5d4238', w * 0.2, h * 0.255, w * 0.6, 6);
  g.strokeStyle = '#b5a68c'; g.lineWidth = 2.5; for (let k = 0; k < 5; k++) g.beginPath(), g.arc(w * (0.27 + 0.115 * k), h * 0.215, w * 0.045, 0, 5), g.stroke();
}
function banner(g, w, h) {
  ground(g, w, h, '#d9d2b4'); const r = dice(5); for (let k = 0; k < 60; k++) box(g, ['#c9c29f', '#e6e0c8', '#bdb794'][k % 3], w * r(), h * 0.62 * r(), 6 + 16 * r(), 3 + 9 * r());
  box(g, '#c3272b', 0, h * 0.64, w, h * 0.36); ['Η ΓΕΝΕΣΗ', 'ΤΟΥ ΕΛΛΗΝΙΚΟΥ', 'ΚΡΑΤΟΥΣ'].forEach((t, k) => says(g, t, w / 2, h * (0.71 + 0.05 * k), w * 0.84, 'plain', h * 0.036, '#f4e9e0')); for (const y of [0.88, 0.92]) box(g, '#e6a39b', w * 0.14, h * y, w * 0.72, 2);
}
function blocks(g, w, h) { ground(g, w, h, '#77707a'); const b = h / 6; for (let k = 0; k < 6; k++) { box(g, '#c4bcbc', 0, k * b, w, 2); for (let x = (k % 2) * 17; x < w; x += 34) box(g, '#c4bcbc', x, k * b, 2, b); } }

const sBays = [2.7, 6.3, 9.1, 11.9, 16.6], vBays = [3, 7.6, 12.3], lBays = [4.65, 9.2, 13.2, 15.2];
const joints = (f, a, z, y0, y1) => Array.from({ length: Math.floor((y1 - y0) / 0.45) }, (_, k) => [f, a, z, y0 + 0.45 * k, y0 + 0.04 + 0.45 * k, 0, 0.015, JOINT]);
const crown = (f, end) => [[f, 0, end, 7, 7.25, 0, 0.18, OCHRE], [f, 0, end, 12.35, 12.55, 0, 0.12, OCHRE], [f, 0, end, 12.55, 13.05, 0, 0.05, NIGHT], [f, 0, end, 13.05, 13.35, 0, 0.3, OCHRE], [f, 0, end, 13.35, 13.8, 0, 0.75, 0xc9bda2]];
const balcony = (f, a, z, n) => [[f, a, z, 7.25, 7.45, 0, 1.15, MARBLE], ...Array.from({ length: n }, (_, k) => a + 0.3 + ((z - a - 0.9) * k) / (n - 1)).map((u) => [f, u, u + 0.3, 6.6, 7.25, 0.18, 0.85, MARBLE])];
const villa = {
  name: 'konstantinou-menandrou villa', at: AT, seed: 21616, levels: 2, gf: 7.2, fh: 6.6, back: 0, first: 1, sun: false, paint: PINK, slab: [0.2, OCHRE],
  // The map has one house; its northern half is a lower wing. The ring holds the high half only, and the wing is a box behind frame L.
  ring: [[26.6, -8, 1], [7.7, -11.6, 1], [10.36, -25.2, 2], [29.26, -21.6, 2]],
  frames: { S: { wall: 0 }, V: { wall: 1 }, L: { wall: 1, from: [-16.9, 0], to: [0, 0] } },
  storeys: { 0: [[19.24, 'blind']], 1: [[13.86, 'blind']] },
  plain: [['S', 0, null, -0.8, 7.2, 0, PINK], ['V', 0, null, -0.8, 7.2, 0, PINK]],
  boxes: [
    ['S', 0, 19.24, -0.8, 2.3, 0, 0.1, MARBLE], ['S', 0, 19.24, 2.3, 2.5, 0, 0.2, 0xe3dfd4], ['V', 0, 13.86, -0.8, 2.3, 0, 0.1, MARBLE], ['V', 0, 13.86, 2.3, 2.5, 0, 0.2, 0xe3dfd4],
    ...joints('S', 0, 19.24, 2.9, 7), ...joints('V', 0, 13.86, 2.9, 7), ...crown('S', 19.24), ...crown('V', 13.86), ...balcony('S', 4.4, 13.8, 6), ...balcony('V', 5.3, 9.9, 4),
    ['L', 0, 16.88, -0.8, 9.2, -19, 0, PINK], ['L', 0, 16.88, 9.2, 9.45, -19, 0.35, OCHRE], ['L', 0, 16.88, 9.45, 9.8, -0.3, 0.02, 0xe0d5bb], ['L', 0, 16.88, -0.8, 0.75, 0, 0.12, 0x85868a], ['L', 0, 16.88, 3.5, 3.75, 0, 0.18, 0xe3dfd4], ...joints('L', 0, 16.88, 4.1, 9),
    ...lBays.map((u) => ['L', u - 0.65, u + 0.65, 0.75, 3.5, 0, 0.1, 0xddd6c0]),
    ['S', 3, 5.4, -0.2, 1.3, 5, 5.7, 0x2c6a45],
    ['S', 15, 18.2, -0.8, 0.12, 0.1, 0.6, 0xddd8cc],
  ],
  panes: [],
  rails: [['S', 4.45, 13.75, 7.45, 1.05, 1.1, 'bars', 0x8a7f74], ['V', 5.35, 9.85, 7.45, 1.05, 1.1, 'bars', 0x8a7f74], ...[2.7, 16.6].map((u) => ['S', u - 0.6, u + 0.6, 7.35, 0.85, 0.16, 'bars', 0xd8cdb2]), ['S', 6, 15, -0.1, 0.95, 6.6, 'bars', 0x3d3a36]],
  boards: [
    ...[6.3, 9.1, 11.9].map((u) => ['S', u - 1, u + 1, 2.52, 6.2, 0.05, 'arch']), ...sBays.map((u) => ['S', u - 1.1, u + 1.1, 7.45, 11.9, 0.09, 'pediment']), ...[6.3, 9.1, 11.9].map((u) => ['S', u - 0.62, u + 0.62, 0.35, 1.9, 0.13, 'grating']),
    ['S', 15.1, 18.1, 0.12, 4.4, 0.24, 'gate', 0], ['S', 1.7, 3.7, 2.6, 7, 0.24, 'banner'], ['S', 2.1, 3.1, 0, 2, 0.13, 'hatch'], ['S', 13.9, 14.45, 2.65, 3.4, 0.05, 'notice'],
    ...vBays.map((u) => ['V', u - 1.1, u + 1.1, 7.45, 11.9, 0.09, 'pediment']), ...vBays.map((u) => ['V', u - 1, u + 1, 2.52, 6.2, 0.05, 'arch']), ['V', 2.1, 3.1, 0, 2.25, 0.13, 'hatch'], ...[7.6, 12.3].map((u) => ['V', u - 0.62, u + 0.62, 0.45, 2, 0.13, 'grating']),
    ...lBays.map((u) => ['L', u - 0.42, u + 0.42, 1.15, 3.3, 0.13, 'barred']),
    ['L', 0, 8.44, 0.75, 3.5, 0.03, 'blocks'], ['L', 8.44, 16.5, 0.75, 3.5, 0.03, 'blocks'], ...lBays.map((u) => ['L', u - 0.8, u + 0.8, 4, 7.4, 0.05, 'arch']),
  ],
  pictures: { barred: [84, 215, barred], arch: [170, 312, arch], pediment: [165, 334, pediment], grating: [110, 138, grating], gate: [250, 357, gate], banner: [160, 352, banner], blocks: [408, 136, blocks], hatch: plate(60, 120, '#54332c', []), notice: plate(60, 82, '#b8302f', [['▬▬▬', 0.3, 'plain', 14, '#f0d5cc'], ['▬▬', 0.5, 'plain', 12, '#f0d5cc']]) },
  street: [
    ['orange', 'S', 7.4, 5.2, 0.55], ['mulberry', 'V', 4.3, 1.9, 0.7], ['orange', 'V', 9.3, 1.9, 1.15],
    // The theatre is no portrait, so the orange trees before it are counted from this front.
    ['clear', 'S', -14.7, 8.2, 2.5, 'tree'], ['orange', 'S', -26.7, 4.6, 0.9], ['orange', 'S', -23.2, 4.6, 0.9], ['orange', 'S', -18.5, 4.8, 0.8],
  ],
};

const SLAB = 0xa3a9ae, PILLAR = 0xbfae95;
function books(g, w, h) {
  ground(g, w, h, '#57504b'); says(g, 'АРБАТЪ', w / 2, h * 0.09, w * 0.86, 'slab', h * 0.085, '#23262e'); for (const y of [0.17, 0.205]) box(g, '#2f3038', w * 0.14, h * y, w * 0.72, 4);
  box(g, '#1d1b1a', 6, h * 0.27, w - 12, h * 0.72); box(g, '#cdbb2e', w * 0.38, h * 0.3, w * 0.54, h * 0.09); box(g, '#4c4712', w * 0.44, h * 0.335, w * 0.42, 4); says(g, 'CD DVD', w * 0.64, h * 0.63, w * 0.5, 'plain', h * 0.05, '#d08a2c');
  const r = dice(3); for (let k = 0; k < 24; k++) box(g, ['#8d8473', '#5c7a80', '#a55d45', '#b8ab8d'][k % 4], w * (0.4 + 0.08 * (k % 6)), h * (0.7 + 0.065 * Math.floor(k / 6)), 8 + 3 * r(), 17);
  box(g, '#8f8a83', w * 0.34, h * 0.27, 4, h * 0.72);
}
const hotel = {
  name: 'konstantinou-menandrou hotel', at: AT, seed: 22121, levels: 8, gf: 5.6, fh: 3.1, back: 0, first: 1, sun: false, paint: 0xb7babd, slab: [0.36, SLAB],
  flats: { rail: 'glass', iron: 0xb9c0c4, cloth: false },
  ring: [[13.4, 13.3, 1], [24.5, 15.8, 0], [21.3, 30.9, 2], [10.1, 28.5, 0]],
  frames: { H: { wall: 0 }, A: { wall: 0, from: [0, -5], to: [11.37, -5] }, e: { wall: 0, from: [0, 0], to: [0, -5] }, w: { wall: 0, from: [11.37, -5], to: [11.37, 0] } },
  storeys: { 0: [[11.37, 'flats']] },
  plain: [['A', 0, null, -0.8, 5.6, 0, 0xb09f78], ['e', 0, null, -0.8, 5.6, 0, 0xcfccc4], ['w', 0, null, -0.8, 5.6, 0, 0xb9ac98]],
  panes: [['A', 5.2, 7.9, 0.02, 2.8, 0.05, BIG, OFFICE], ['A', 5, 8, 4, 5.1, 0.05, SHOP, OFFICE], ['A', 8.7, 10.9, 0.9, 2.9, 0.05, BIG, OFFICE], ['A', 8.7, 10.9, 3.8, 5.1, 0.05, SHOP, OFFICE]],
  boxes: [
    ...[0.55, 3.82, 7.18, 10.45].map((u) => ['H', u, u + 0.88, -0.8, 5.25, -0.85, 0, PILLAR]), ['H', 0, 11.37, 5.2, 5.6, -0.5, 0, 0x9d9488],
    ['A', 4.7, 8.3, 3.35, 3.95, 0, 0.9, 0x6b645e], ['A', 8.6, 11, 2.95, 3.75, 0, 0.35, 0x6b645e],
  ],
  floors: [['H', [[0, 0], [11.37, 0], [11.37, -5.05], [0, -5.05]], 5.58, false, 0x857b70]],
  boards: [['A', 2, 4.3, 0.02, 4.7, 0.06, 'books', 0.25], ['A', 4.75, 8.25, 3.38, 3.92, 0.93, 'name', 0.5]],
  pictures: { books: [190, 386, books], name: plate(385, 60, '#8b857c', [['HOTEL DIROS', 0.55, 'slab', 48, '#f0e9dc']]) },
  street: [['clear', 'H', -2, 3.8, 1.5, 'tree'], ['clear', 'H', 7.6, 4.6, 2, 'tree'], ['planter', 'A', 4.75, 0.6], ['planter', 'A', 8.3, 0.6]],
  glows: [['H', 5.7, -2.5, 4.8, 5, 2.4, 1]],
};

function bags(g, w, h) {
  ground(g, w, h, '#1c1a1b'); const r = dice(23), m = w / 8, X = (u) => u * m, Y = (y) => h - y * m;
  const wall = '#c9ad5f'; box(g, wall, 0, 0, X(1), h), box(g, wall, X(7.4), 0, X(0.6), h), box(g, '#8a8069', X(1.5), 0, X(3), Y(3.75)); box(g, '#2a2c2f', X(2), Y(4.45), X(2.1), X(0.6)); g.fillStyle = '#7f8388'; for (let x = 2.1; x < 4.1; x += 0.2) g.fillRect(X(x), Y(4.45), 1.5, X(0.6));
  box(g, '#7a4526', X(4.85), 0, X(0.12), h), box(g, '#7a4526', X(7.25), 0, X(0.12), h), box(g, '#5f6a70', X(5.1), Y(4.4), X(2), X(0.55)), box(g, '#e8eef2', X(5.3), Y(3.05), X(1.6), 4);
  const pack = (u, y, s, col) => { g.fillStyle = col; g.beginPath(); g.ellipse(X(u), Y(y), s * m * 0.4, s * m * 0.55, 0, 0, 7); g.fill(); box(g, 'rgba(255,255,255,.14)', X(u) - s * m * 0.22, Y(y) + s * m * 0.08, s * m * 0.44, s * m * 0.3); };
  const tones = ['#25262b', '#2c2d33', '#33343a', '#8e2438', '#3c5f80', '#1f2024', '#404148', '#9a7a35', '#a8344a', '#2a2b30'], any = () => tones[Math.floor(r() * tones.length)];
  for (let u = 0.35; u < 7.8; u += 0.44) pack(u, 3.4, 0.6, any()); for (let u = 0.3; u < 4.8; u += 0.42) pack(u, 2.6, 0.55, any()); for (let u = 5.2; u < 7.9; u += 0.36) pack(u, 2.6, 0.42, any());
  for (let y = 0.75; y < 2.1; y += 0.32) for (let u = 1.9; u < 3.9; u += 0.27) box(g, ['#6f6a6a', '#9a8f8c', '#51494d', '#b07c82', '#3b3c45'][Math.floor(r() * 5)], X(u), Y(y), X(0.21), X(0.13));
  for (let u = 3.95; u < 4.8; u += 0.22) for (const y of [2, 1.6]) box(g, '#c9b3ae', X(u), Y(y), X(0.18), X(0.3)); for (let u = 0.2; u < 1.6; u += 0.4) pack(u, 1.75, 0.5, any()), pack(u, 1, 0.5, any());
  [[1.7, '#2c9aa0', 0.95], [3.95, '#8fb0b8', 0.8], [4.4, '#c5c4bd', 0.7], [5.4, '#cfdac8', 1], [6.75, '#d0b428', 0.75], [7.1, '#3f4254', 0.8], [7.45, '#51336f', 0.8], [7.8, '#b8706c', 0.8]].forEach(([u, col, y]) => { box(g, col, X(u - 0.2), Y(y), X(0.4), X(y - 0.1)); box(g, 'rgba(0,0,0,.25)', X(u - 0.05), Y(y), 2, X(y - 0.1)); });
}
const YELLOW = 0xd5b968;
const shop = {
  name: 'konstantinou-menandrou bags', at: AT, seed: 22111, levels: 2, gf: 6, fh: 5.9, back: 0, first: 1, sun: false, paint: YELLOW, slab: [0.2, 0xd8cdb0], worn: 0.6,
  ring: [[22.2, 26.6, 0], [24.5, 15.8, 1], [32.4, 17.5, 0], [30, 28.3, 2]],
  frames: { B: { wall: 1 } },
  storeys: { 1: [[8.08, 'blind']] },
  plain: [['B', 0, null, -0.8, 6, 0, YELLOW, 0.5]],
  boxes: [
    ...[2.9, 6].map((u) => ['B', u - 0.75, u + 0.75, 7.2, 10.15, 0, 0.07, 0xe0cf98]), ['B', 0, 8.08, 5.2, 5.4, 0, 1.7, 0x2b2b2a], ['B', 0, 8.08, 10.9, 11.1, 0, 0.12, 0xe0d2a4], ['B', 0, 8.08, 11.3, 11.6, 0, 0.5, 0xdcd3bd], ['B', 0, 8.08, 11.6, 12.1, -0.3, 0.1, 0xdcd3bd], ['B', 0, 0.35, 6, 11.3, 0, 0.12, 0xe0d2a4],
    ['B', 7.3, 8, 3.7, 4.3, 0.08, 0.4, 0xd5d5cf],
  ],
  panes: [],
  rails: [['B', 0.02, 8.06, 5.4, 0.4, 1.66, 'bars', 0x2b2b2a]],
  boards: [...[2.9, 6].map((u) => ['B', u - 0.55, u + 0.55, 7.4, 9.9, 0.1, 'casement']), ['B', 0.02, 8.02, 0, 4.7, 0.06, 'bags', 0.15]],
  pictures: { casement: [96, 200, casement], bags: [640, 376, bags] },
  street: [['clear', 'B', 6.1, 3.8, 2, 'tree'], ['mulberry', 'B', 3.9, 4.5, 0.6]],
  glows: [['B', 6, 1.2, 3, 2.6, 2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_22': { 21616: villa }, '14_23': { 22119: dima, 22121: hotel, 22111: shop } };
