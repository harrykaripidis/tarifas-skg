// Αχαρνών, the cream house on the corner by the number 17 of the list. Measured on Mapillary 779048456467235, 128596016558246, 590194452569494, 1416965005438619 and 625095782244576 (July 2022).
// The photos of the side street lie some metres off along it, so its windows are placed by their share of the front, not by their metres.
import { ground, says } from './draw.js';

const AT = [-649, -2637];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const CREAM = 0xf6ecca, PALE = 0xf8f3e4, GROOVE = 0xb5a678, MARBLE = 0xd6d2ca, IRON = 0x2b2c2e, WINE = 0x742a30;

function shutter(g, w, h) {
  ground(g, w, h, '#8f866f'); const n = 4, b = (w - 10) / n;
  for (let k = 0; k < n; k++) {
    const x = 5 + k * b; (g.fillStyle = '#c4bbad'), g.fillRect(x + 1, 6, b - 2, h - 8);
    for (const [a, z] of [[0.05, 0.3], [0.35, 0.63], [0.68, 0.95]]) { (g.fillStyle = '#7d7467'), g.fillRect(x + 6, h * a, b - 12, h * (z - a)); (g.fillStyle = '#cfc7ba'); for (let y = h * a + 3; y < h * z - 2; y += 6) g.fillRect(x + 6, y, b - 12, 3); }
  }
  (g.fillStyle = 'rgba(60,45,20,.35)'), g.fillRect(0, 0, w, 7), g.fillRect(0, 0, 5, h);
}
function sash(g, w, h) {
  ground(g, w, h, '#9a8f74'), (g.fillStyle = '#e9e5da'), g.fillRect(8, 8, w - 16, h - 8);
  for (const x of [0.12, 0.53]) for (const [a, z] of [[0.07, 0.17], [0.19, 0.29], [0.34, 0.94]]) (g.fillStyle = '#3a4448'), g.fillRect(w * x, h * a, w * 0.35, h * (z - a)), (g.fillStyle = 'rgba(190,210,220,.25)'), g.fillRect(w * (x + 0.05), h * a, w * 0.1, h * (z - a));
}
function loggia(g, w, h) {
  ground(g, w, h, '#c4b68c'); (g.fillStyle = '#6a2329'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w, 0), g.lineTo(w * 0.9, h * 0.13), g.lineTo(w * 0.1, h * 0.13), g.fill();
  (g.fillStyle = '#8b7b55'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.1, h * 0.13), g.lineTo(w * 0.1, h), g.lineTo(0, h), g.fill();
  (g.fillStyle = '#c2b080'), g.beginPath(), g.moveTo(w, 0), g.lineTo(w * 0.9, h * 0.13), g.lineTo(w * 0.9, h), g.lineTo(w, h), g.fill();
  (g.fillStyle = '#d9d0bd'), g.fillRect(w * 0.27, h * 0.24, w * 0.46, h * 0.76);
  for (let k = 0; k < 4; k++) for (const [a, z] of [[0.28, 0.4], [0.43, 0.74]]) (g.fillStyle = '#3f4544'), g.fillRect(w * (0.29 + 0.11 * k), h * a, w * 0.085, h * (z - a));
}
function eggs(g, w, h) {
  ground(g, w, h, '#e2d8bd'); const n = 9, b = w / n;
  for (let k = 0; k < n; k++) { const x = (k + 0.5) * b; (g.fillStyle = '#94876a'), g.beginPath(), g.arc(x, h / 2, h * 0.47, 0, 7), g.fill(), (g.fillStyle = '#e6dcc4'), g.beginPath(), g.arc(x, h / 2, h * 0.42, 0, 7), g.fill(), (g.fillStyle = '#a99c7e'), g.beginPath(), g.arc(x, h / 2, h * 0.33, 0, 7), g.fill(), (g.fillStyle = '#efe6d0'), g.beginPath(), g.arc(x - 1, h / 2 - 1, h * 0.27, 0, 7), g.fill(); }
}
const slabs = (g, w, h, m) => { ground(g, w, h, '#d6d2ca'); (g.fillStyle = '#a29c92'); for (let y = m * 0.6; y < h; y += m * 0.6) g.fillRect(0, y, w, 2); for (let x = m, k = 0; x < w; x += m * 1.5, k++) g.fillRect(x, (k % 2) * m * 0.6, 2, m * 0.6); };
const strokes = (g, r, x, y, a, n, col, wide) => { (g.strokeStyle = col), (g.lineWidth = wide), (g.lineCap = 'round'), g.beginPath(); for (let k = 0; k < n; k++) { const X = x + k * a * 0.8; g.moveTo(X + a * 0.5 * r(), y + a * r() * 0.3), g.lineTo(X + a * 0.6 * r(), y + a), g.lineTo(X + a * r(), y + a * r()); if (k % 3 === 0) g.arc(X + a * 0.4, y + a * 0.5, a * 0.28, 0, 5); } g.stroke(); };
function tag(g, w, h) { // the piece on the corner is a name: only its lilac letters' shape is kept
  slabs(g, w, h, 110); const r = dice(23); (g.lineJoin = 'round');
  for (let k = 0; k < 6; k++) { const x = w * (0.05 + 0.15 * k), y = h * (0.2 + 0.1 * r()); g.beginPath(), g.moveTo(x, y), g.lineTo(x + w * 0.17, y - h * 0.06), g.lineTo(x + w * 0.14, y + h * 0.3), g.lineTo(x + w * 0.18, y + h * 0.56), g.lineTo(x + w * 0.02, y + h * 0.62), g.lineTo(x + w * 0.05, y + h * 0.28), g.closePath(), (g.strokeStyle = '#2b2440'), (g.lineWidth = 9), g.stroke(), (g.fillStyle = k % 2 ? '#8d82b4' : '#7468a0'), g.fill(); }
}
function scrawl(g, w, h) { slabs(g, w, h, 90); const r = dice(7); strokes(g, r, 14, 8, 17, 30, '#2b2b2d', 2), strokes(g, r, 200, 12, 15, 9, '#2f7a4c', 2), strokes(g, r, 26, 42, 30, 10, '#1f1f22', 4), strokes(g, r, 340, 50, 20, 11, '#2a2a30', 3), strokes(g, r, 60, 82, 22, 7, '#333', 3); }
function door(g, w, h) { ground(g, w, h, '#8a8069'); (g.fillStyle = '#b9b2a4'), g.fillRect(8, 10, w - 16, h - 10); for (const x of [0.12, 0.53]) (g.fillStyle = '#4a4d4c'), g.fillRect(w * x, h * 0.24, w * 0.35, h * 0.36), (g.fillStyle = '#989080'), g.fillRect(w * x, h * 0.68, w * 0.35, h * 0.24); (g.fillStyle = '#4a4d4c'), g.fillRect(w * 0.12, h * 0.06, w * 0.76, h * 0.12), (g.fillStyle = '#6f6758'), g.fillRect(w / 2 - 1, h * 0.2, 3, h * 0.8); }
function cellar(g, w, h) { ground(g, w, h, '#8f8a80'), (g.fillStyle = '#3a3936'), g.fillRect(6, 6, w - 12, h - 12), (g.fillStyle = '#a9a294'); for (let y = 10; y < h - 8; y += 7) g.fillRect(8, y, w - 16, 3); }
function odos(g, w, h) { ground(g, w, h, '#27478c'); (g.strokeStyle = '#dfe4ee'), (g.lineWidth = 2), g.strokeRect(3, 3, w - 6, h - 6); says(g, 'ΟΔΟΣ', w / 2, h * 0.22, w * 0.8, 'plain', h * 0.18, '#eef1f6'), says(g, 'ΑΧΑΡΝΩΝ', w / 2, h * 0.51, w * 0.86, 'plain', h * 0.27, '#eef1f6'), says(g, 'ACHARNON', w / 2, h * 0.79, w * 0.8, 'plain', h * 0.18, '#eef1f6'); }

const GF = 5.2, FH = 4.2, LA = 13.63, LK = 2.4, LS = 14.33, TOP = GF + 3 * FH;
const long = { A: LA, K: LK, S: LS }, each = (f) => Object.entries(long).flatMap(([n, l]) => f(n, l));
const floor = (k) => GF + FH * k;
const AX = [1.2, 3.8, 10, 12.5], SX = [1.25, 3.95, 9.7, 12.7], BAY = [5.2, 8.6];
// which windows stood open in the photographs: the rest had their shutters closed
const open = new Set(['A10-0', 'A12.5-1', 'S9.7-0', 'S9.7-1', 'S12.7-0', 'S3.95-0', 'S1.25-1', 'A10-1']);
const upper = [['A', AX], ['S', SX]].flatMap(([n, xs]) => xs.flatMap((u) => [0, 1, 2].map((k) => ({ n, u, k, y0: floor(k) + (k === 2 ? 1.3 : 0.85), y1: floor(k) + (k === 2 ? 2.75 : 3.15), open: open.has(`${n}${u}-${k}`) }))));

const balcony = (n, a, z, y) => [[n, a, z, y - 0.2, y, 0, 1.05, PALE], [n, a + 0.25, a + 0.6, y - 0.85, y - 0.2, 0, 0.7, PALE], [n, z - 0.6, z - 0.25, y - 0.85, y - 0.2, 0, 0.7, PALE]];
const BALCONIES = [['A', 5, 8.8, floor(0) + 0.1], ['A', 5, 8.8, floor(1) + 0.1], ['S', 5.4, 8.4, floor(0) + 0.1], ['S', 5.4, 8.4, floor(1) + 0.1]];
const arc = [-84, -56, -28, 0, 28, 56, 84].map((d) => [1.2 + 1.3 * Math.sin((d * Math.PI) / 180), -0.1 + 1.3 * Math.cos((d * Math.PI) / 180)]);
const bow = arc.slice(1).map((p, k) => [`bow${k}`, arc[k], p]);

const house = {
  name: 'acharnon-h17 cream', at: AT, seed: 24002, levels: 4, gf: GF, fh: FH, back: 0, first: 1, paint: CREAM, slab: [0.2, PALE],
  ring: [[0.5, -13.9, 1], [-0.39, -0.3, 1], [-2.2, 1.28, 1], [-16.5, 0.3, 0], [-16, -6, 2], [-13.8, -5.8, 2], [-13.2, -14.8, 0]],
  frames: { A: { wall: 0 }, K: { wall: 1 }, S: { wall: 2 }, Y: { wall: 4 }, Z: { wall: 5 },
    ...Object.fromEntries(bow.map(([n, from, to]) => [n, { wall: 1, from, to }])),
    Al: { wall: 0, from: [5.03, 0], to: [5.03, 1] }, Ar: { wall: 0, from: [8.77, 1], to: [8.77, 0] }, Sl: { wall: 2, from: [5.43, 0], to: [5.43, 1] }, Sr: { wall: 2, from: [8.37, 1], to: [8.37, 0] } },
  storeys: { 0: [[LA, 'blind']], 1: [[LK, 'blind']], 2: [[LS, 'blind']], 4: [[2.2, 'blind']], 5: [[9.02, 'blind']] },
  plain: [...each((n) => [[n, 0, null, -0.8, GF, 0, CREAM, 0.2]]), ['Y', 0, null, -0.8, GF, 0, CREAM], ['Z', 0, null, -0.8, GF, 0, CREAM]],
  boxes: [
    ...each((n, l) => [
      [n, 0, l, -0.8, 1.85, 0, 0.08, MARBLE], [n, 0, l, 1.85, 2, 0, 0.13, 0xd6d1c6],
      [n, 0, l, 4.45, 4.6, 0, 0.12, PALE], [n, 0, l, 5.08, 5.28, 0, 0.24, PALE], [n, 0, l, 13.55, 13.7, 0, 0.1, PALE],
      ...[2.45, 2.9, 3.35, 3.8, 4.2].map((y) => [n, 0, l, y, y + 0.07, 0, 0.02, GROOVE]),
      ...[0, 1, 2].flatMap((k) => Array.from({ length: k === 2 ? 6 : 8 }, (_, j) => [n, 0, l, floor(k) + 0.6 + j * 0.45, floor(k) + 0.665 + j * 0.45, 0, 0.02, GROOVE])),
    ]),
    ...upper.flatMap((w) => [[w.n, w.u - 0.75, w.u + 0.75, w.y0 - 0.16, w.y0 - 0.02, 0, 0.16, PALE], ...(w.open ? [[w.n, w.u - 0.68, w.u - 0.56, w.y0, w.y1, 0, 0.42, 0xc4bbad], [w.n, w.u + 0.56, w.u + 0.68, w.y0, w.y1, 0, 0.42, 0xc4bbad]] : [])]),
    ...[['A', 2.5], ['A', 11.25], ['S', 2.6], ['S', 4.95], ['S', 8.8], ['S', 11.2]].flatMap(([n, u]) => [[n, u - 0.36, u + 0.36, 5.75, 13.2, 0, 0.05, PALE], [n, u - 0.22, u + 0.22, 5.95, 13, 0, 0.07, 0xf0e6c4], [n, u - 0.3, u - 0.1, 16.9, TOP - 0.05, 0, 0.6, PALE], [n, u + 0.1, u + 0.3, 16.9, TOP - 0.05, 0, 0.6, PALE]]),
    ...BALCONIES.flatMap((b) => balcony(...b)), ['A', 5, 8.8, floor(2), floor(2) + 0.15, 0, 0.25, PALE],
    ...[0, 1, 2].flatMap((k) => [['K', 0.35, 0.65, floor(k) - 0.75, floor(k) - 0.1, 0, 0.6, PALE], ['K', 1.75, 2.05, floor(k) - 0.75, floor(k) - 0.1, 0, 0.6, PALE]]),
    // the eaves of the three walls overlap at the blunt corners: a centimetre between them keeps them from flickering
    ['A', -0.38, LA, TOP - 0.05, TOP + 0.12, 0, 0.92, WINE], ['K', -0.4, LK + 0.4, TOP - 0.06, TOP + 0.11, 0, 0.91, WINE], ['S', 0, LS + 0.38, TOP - 0.07, TOP + 0.1, 0, 0.92, WINE],
    ['A', -0.38, LA, TOP + 0.12, TOP + 0.4, 0, 0.98, PALE], ['K', -0.4, LK + 0.4, TOP + 0.11, TOP + 0.41, 0, 0.97, PALE], ['S', 0, LS + 0.38, TOP + 0.1, TOP + 0.39, 0, 0.98, PALE],
  ],
  rounds: [0, 1, 2].map((k) => ['K', 1.2, -0.1, 1.4, floor(k) - 0.1, floor(k) + 0.1, PALE, -90, 90]),
  rails: [
    ...BALCONIES.flatMap(([n, a, z, y]) => [[n, a + 0.03, z - 0.03, y, 0.95, 1, 'ornate', IRON], [`${n}l`, 0, 1, y, 0.95, 0, 'ornate', IRON], [`${n}r`, 0, 1, y, 0.95, 0, 'ornate', IRON]]),
    ['A', 5.25, 8.55, floor(2) + 0.15, 0.9, 0.2, 'ornate', IRON],
    ...bow.flatMap(([n, p, q]) => [0, 1, 2].map((k) => [n, 0, Math.hypot(q[0] - p[0], q[1] - p[1]), floor(k) + 0.1, 0.95, 0, 'ornate', IRON])),
  ],
  boards: [
    ...upper.map((w) => [w.n, w.u - 0.6, w.u + 0.6, w.y0, w.y1, 0.04, w.open ? 'sash' : 'shutter']),
    ...[0, 1, 2].flatMap((k) => [['A', ...BAY, floor(k) + 0.1, floor(k) + (k === 2 ? 2.95 : 3.3), 0.04, 'loggia'], ['K', 0.55, 1.85, floor(k) + 0.1, floor(k) + (k === 2 ? 2.7 : 3), 0.04, 'shutter'], ['S', 6.2, 7.6, floor(k) + (k === 2 ? 1.3 : 0.1), floor(k) + (k === 2 ? 2.75 : 3), 0.04, 'shutter']]),
    ...[1.2, 6, 7.8, 10, 12.5].map((u) => ['A', u - 0.6, u + 0.6, 2.02, 4.3, 0.04, 'shutter']), ...[...SX, 6.9].map((u) => ['S', u - 0.6, u + 0.6, 2.02, 4.3, 0.04, 'shutter']),
    ['A', 3.05, 4.55, 0, 3.6, 0.15, 'door'], ['S', 6.3, 7.5, 0, 1.75, 0.13, 'steel'], ...SX.map((u) => ['S', u - 0.5, u + 0.5, 0.45, 1.3, 0.13, 'cellar']),
    ['A', 0, 2.9, 0, 1.6, 0.1, 'tag'], ['K', 0.02, 2.38, 0.3, 1.8, 0.1, 'tag'], ['A', 4.7, 11, 0.55, 1.83, 0.1, 'scrawl'], ['S', 0.1, 6.2, 0.55, 1.83, 0.1, 'scrawl'], ['S', 7.7, 14.2, 0.55, 1.83, 0.1, 'scrawl'],
    ['K', 1.0, 1.75, 3.5, 3.95, 0.05, 'odos'], ...each((n, l) => { const c = Math.max(1, Math.round(l / 4.5)); return Array.from({ length: c }, (_, j) => [n, (l * j) / c, (l * (j + 1)) / c, 4.6, 5.08, 0.05, 'eggs']); }),
  ],
  pictures: { sash: [120, 230, sash], shutter: [120, 230, shutter], loggia: [340, 320, loggia], eggs: [430, 48, eggs], tag: [300, 160, tag], scrawl: [570, 116, scrawl], door: [130, 310, door], cellar: [90, 80, cellar], steel: [40, 60, (g, w, h) => { ground(g, w, h, '#a5a8a6'); (g.fillStyle = '#7c807e'), g.fillRect(w / 2, 0, 1, h); }], odos: [120, 72, odos] },
  // it is a pagoda tree or the like, in leaf in the photos: the mulberry of the game stands bare
  street: [['clear', 'A', 3, 6.7, 1.8, 'tree'], ['plane', 'A', 2.9, 3.6, 0.9], ['plane', 'A', 13, 3.6, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_16': { 24002: house } };
