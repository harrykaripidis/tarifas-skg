// Αχαρνών with Παιωνίου and Χέυδεν. Measured on Mapillary 299534259006586, 526077645815909, 118674770817628, 837147213812962, 1317598248728536, 466717458537997, 1400615043720868 (9 April 2022) and 1292749987919432, 391700209227526, 3145867078969162, 1126199658231805, 357345186356265 (3 April 2022).
// The photos put the walls east of Αχαρνών some 4 m further from the camera than the map has them: widths and heights are scaled for that, so that the houses fill the map's walls.
import { CLOTHES, DOOR, SHOP, WINDOW, ground, says } from './draw.js';

const AT = [-678, -2002];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); for (let y = 3; y < h; y += 7) box(g, dark, 0, y, w, 2.5); };
const scrawl = (g, x, y, a, b, col, seed, wide = 5) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = wide), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + b * r()); for (let k = 1; k < 13; k++) g.quadraticCurveTo(x + a * r(), y + b * r(), x + (a * k) / 12, y + b * r()); g.stroke(); };
const shutters = (frame, leaf, dark) => (g, w, h) => {
  ground(g, w, h, frame); const x = w * 0.13, t = h * 0.07, b = w * 0.36, H = h * 0.9;
  for (const k of [0, 1]) { box(g, leaf, x + k * (b + 2), t, b, H); for (let y = t + 6; y < t + H - 6; y += 5) if (Math.abs(y - t - H / 2) > 6) box(g, dark, x + k * (b + 2) + 4, y, b - 8, 2); }
};
const open = (frame, leaf, dark) => (g, w, h) => {
  shutters(frame, leaf, dark)(g, w, h); box(g, frame, w * 0.3, h * 0.05, w * 0.4, h * 0.93), box(g, '#2b3438', w * 0.33, h * 0.08, w * 0.15, h * 0.88), box(g, '#39464a', w * 0.52, h * 0.08, w * 0.15, h * 0.88), box(g, frame, w * 0.3, h * 0.3, w * 0.4, 4);
};
const arched = (g, w, h) => {
  ground(g, w, h, '#dcd9d2'); g.beginPath(), g.moveTo(w * 0.2, h), g.lineTo(w * 0.2, h * 0.3), g.arc(w / 2, h * 0.3, w * 0.3, Math.PI, 0), g.lineTo(w * 0.8, h), g.closePath(), (g.fillStyle = '#8d918d'), g.fill(), (g.strokeStyle = '#f3f1ec'), (g.lineWidth = 6), g.stroke();
  for (let y = h * 0.16; y < h; y += 6) box(g, '#5f6562', w * 0.27, y, w * 0.46, 2.5); box(g, '#dcd9d2', w * 0.49, h * 0.1, 3, h);
};
const grille = (g, w, h) => { ground(g, w, h, '#23282a'); for (let x = 4; x < w; x += 9) box(g, '#6d7370', x, 0, 2.5, h); box(g, '#6d7370', 0, h * 0.5, w, 3); };

const WALL = '#ecd58c', LINE = '#c4a85c';
const rustic = (g, w, h, m) => { ground(g, w, h, WALL); for (let y = h - m * 0.9; y > 0; y -= m * 0.42) box(g, LINE, 0, y, w, 1.6); box(g, '#cfc8b8', 0, h - m * 0.6, w, m * 0.6); };
const food = (g, x, y, a, b, seed) => { box(g, '#ece6da', x, y, a, b); const r = dice(seed), n = Math.max(1, Math.round(a / 17)), c = a / n; for (let j = 0; j * c < b - 5; j++) for (let k = 0; k < n; k++) { const X = x + k * c, Z = y + j * c; box(g, ['#3a2b25', '#7c2a22', '#54442f', '#2f3a35'][Math.floor(r() * 4)], X + 1, Z + 1, c - 2, c - 2), (g.fillStyle = ['#b5452f', '#cf9440', '#74823f', '#c9b48c', '#94552f'][Math.floor(r() * 5)]), g.beginPath(), g.ellipse(X + c / 2, Z + c / 2, c * 0.36, c * 0.26, r() * 3, 0, 7), g.fill(); } };
const kabulSign = (g, x, y, a, b) => { box(g, '#8d2030', x, y, a, b), says(g, 'KABUL', x + a * 0.32, y + b * 0.38, a * 0.5, 'slab', b * 0.6, '#ecc24f'), says(g, 'Restaurant', x + a * 0.32, y + b * 0.8, a * 0.5, 'slab', b * 0.3, '#ecc24f'), scrawl(g, x + a * 0.64, y + b * 0.3, a * 0.3, b * 0.4, '#e8d3c8', 5, 2); };
const window_ = (g, x, y, a, b) => { box(g, '#e4e0d6', x - 4, y - 4, a + 8, b + 8); const f = g.createLinearGradient(x, y, x + a, y + b); f.addColorStop(0, '#4b4a45'), f.addColorStop(1, '#1b1b1c'), (g.fillStyle = f), g.fillRect(x, y, a, b); g.save(), g.beginPath(), g.rect(x, y, a, b), g.clip(); for (const [p, q, d] of [[0.3, 0.3, 0.16], [0.72, 0.4, 0.13]]) { const l = g.createRadialGradient(x + a * p, y + b * q, 1, x + a * p, y + b * q, b * d); l.addColorStop(0, '#ffd99a'), l.addColorStop(1, 'rgba(200,120,50,0)'), (g.fillStyle = l), g.fillRect(x, y, a, b); } g.restore(); };
/** Kabul on Παιωνίου: 6.8 m, on the corner 3.6 m, on Αχαρνών 7.6 m. */
const kabulS = (g, w, h) => {
  const m = w / 6.8, Y = (y) => h - y * m; rustic(g, w, h, m);
  food(g, 0.35 * m, Y(3.6), 0.6 * m, 2.9 * m, 3);
  window_(g, 1.4 * m, Y(3), 1.35 * m, 2.3 * m), scrawl(g, 1.65 * m, Y(2.5), 0.9 * m, 0.55 * m, '#e0402c', 8, 5); for (const k of [0, 1, 2]) (g.fillStyle = '#d98a2b'), g.beginPath(), g.arc((1.65 + 0.42 * k) * m, Y(0.85), 0.2 * m, Math.PI, 0), g.fill();
  kabulSign(g, 1.3 * m, Y(3.6), 1.6 * m, 0.45 * m);
  window_(g, 4.05 * m, Y(3), 0.95 * m, 2.95 * m), box(g, '#c43327', 4.15 * m, Y(2.75), 0.75 * m, 0.3 * m), kabulSign(g, 3.7 * m, Y(3.6), 1.6 * m, 0.45 * m);
  box(g, '#6d1c22', 5.5 * m, Y(3.7), 0.95 * m, 1.75 * m), says(g, 'KABUL', 5.97 * m, Y(3.45), 0.8 * m, 'slab', 0.24 * m, '#ecc24f'), food(g, 5.65 * m, Y(3.2), 0.65 * m, 1.1 * m, 9);
  box(g, '#22262a', 5.5 * m, Y(1.8), 0.95 * m, 1.75 * m); for (let k = 0; k < 7; k++) box(g, '#80868a', (5.55 + 0.13 * k) * m, Y(1.8), 2, 1.75 * m);
};
const kabulC = (g, w, h) => {
  const m = w / 3.6, Y = (y) => h - y * m; rustic(g, w, h, m); food(g, 0.15 * m, Y(3.5), 0.55 * m, 2.9 * m, 21), food(g, 2.9 * m, Y(3.5), 0.55 * m, 2.9 * m, 33);
  window_(g, 0.85 * m, Y(3.1), 1.9 * m, 3.05 * m), box(g, '#b3252a', 0.85 * m, Y(3.1), 1.9 * m, 0.5 * m), says(g, 'KABUL', 1.8 * m, Y(2.84), 1.7 * m, 'plain', 0.42 * m, '#f6ecd8', 800), box(g, '#a7a49c', 1.78 * m, Y(2.6), 4, 2.5 * m), kabulSign(g, 0.8 * m, Y(3.75), 2 * m, 0.5 * m);
};
const kabulW = (g, w, h) => {
  const m = w / 7.6, Y = (y) => h - y * m; rustic(g, w, h, m);
  window_(g, 0.25 * m, Y(3), 1.9 * m, 2.9 * m), box(g, '#b3252a', 0.4 * m, Y(2.6), 0.85 * m, 0.4 * m), box(g, '#d9d5cb', 1.35 * m, Y(3), 4, 2.9 * m), kabulSign(g, 0.05 * m, Y(3.6), 2.3 * m, 0.45 * m);
  scrawl(g, 2.8 * m, Y(2), 0.7 * m, 0.3 * m, '#5f8f78', 12, 2), window_(g, 4.1 * m, Y(3), 1.2 * m, 2.4 * m), food(g, 4.2 * m, Y(2.6), 0.75 * m, 1.7 * m, 41), kabulSign(g, 3.9 * m, Y(3.6), 1.6 * m, 0.45 * m), food(g, 6.3 * m, Y(3.5), 0.55 * m, 2.8 * m, 52);
};
const lebara = (g, w, h) => {
  const m = w / 3.4, Y = (y) => h - y * m; ground(g, w, h, '#2a2c2b'); box(g, '#cfd6d2', 0.15 * m, Y(2.4), 2.1 * m, 2.2 * m), box(g, '#3b4344', 0.2 * m, Y(2.35), 2 * m, 1.1 * m);
  const r = dice(6); for (let j = 0; j < 4; j++) for (let k = 0; k < 16; k++) box(g, ['#e9e6df', '#4c8f5b', '#c84a3c', '#e0b13e', '#5b8fc0'][Math.floor(r() * 5)], (0.25 + 0.12 * k) * m, Y(1.25 - 0.3 * j), 0.09 * m, 0.2 * m);
  box(g, '#3fd67a', 0.15 * m, Y(2.42), 3, 1.2 * m), box(g, '#3fd67a', 0.15 * m, Y(1.28), 2.1 * m, 3);
  box(g, '#dfe9ee', 0, Y(3.05), 1.75 * m, 0.42 * m), box(g, '#1787b5', 1.75 * m, Y(3.05), 1.65 * m, 0.42 * m), (g.fillStyle = '#1b7fc0'), g.beginPath(), g.arc(0.3 * m, Y(2.84), 0.14 * m, 0, 7), g.fill(), says(g, 'Lebara', 1.05 * m, Y(2.83), 1.1 * m, 'plain', 0.32 * m, '#1b7fc0'), says(g, 'ADEL ΨΙΛΙΚΑ', 2.57 * m, Y(2.83), 1.5 * m, 'plain', 0.24 * m, '#f3f8fa');
};
const bags = (g, w, h) => {
  const m = w / 5, r = dice(14); ground(g, w, h, '#1e1c1c'); box(g, '#b9bd9a', 1.2 * m, 0, 2.5 * m, 0.85 * m), says(g, 'ΤΣΑΝΤΕΣ', 2.45 * m, 0.25 * m, 2 * m, 'plain', 0.2 * m, '#5c6652'); for (let k = 0; k < 5; k++) box(g, '#4c4a45', (1.45 + 0.42 * k) * m, 0.5 * m, 0.28 * m, 0.22 * m);
  box(g, '#6d6a62', 2.3 * m, 1.4 * m, 0.9 * m, h - 1.4 * m), box(g, '#2c2a29', 2.4 * m, 1.5 * m, 0.7 * m, h);
  for (let k = 0; k < 90; k++) { const x = r() * 4.7, y = 0.9 + r() * 2.5; if (x > 2 && x < 3.2 && y > 1.4) continue; box(g, ['#101012', '#17171b', '#2b2540', '#8d2f55', '#a53b35', '#c9c4bb', '#26303f', '#c7a02e'][Math.floor(r() * 8)], x * m, y * m, 0.26 * m, 0.32 * m); }
};
const YEL = 0xecd58c, TRIM = 0xe9dfc4, IRON = 0x25262a, TIN = 0x211f20, BALL = 0xd0a02c;
const pane = (f, u, y, name, a = 0.7, b = 2.8, o = 0.04) => [f, u - a, u + a, y, y + b, o, name];
const arc = [0, 30.5, 61, 91.3].map((a) => (a * Math.PI) / 180).map((a) => [18.43 + 3.6 * Math.sin(a), -2.5 + 3.6 * Math.cos(a)]);
const kabul = {
  name: 'acharnon-paioniou kabul', at: AT, seed: 13684, levels: 3, gf: 5, fh: 4, back: 0, first: 1, paint: YEL, slab: [0.2, TRIM],
  ring: [[16.3, -25.4, 2], [15.8, -21.6, 0], [21.1, -21.3, 2], [20.9, -16.9, 2], [27.7, -16, 0], [26.3, -2.6, 1], [10.2, -4, 1], [7.8, -6.8, 1], [9.8, -25.1, 0]],
  frames: { S: { wall: 5 }, C: { wall: 6 }, W: { wall: 7 }, R1: { wall: 7, from: arc[0], to: arc[1] }, R2: { wall: 7, from: arc[1], to: arc[2] }, R3: { wall: 7, from: arc[2], to: arc[3] } },
  storeys: { 5: [[16.16, 'blind']], 6: [[3.69, 'blind']], 7: [[18.41, 'blind']] },
  plain: [['S', 0, null, -0.8, 5, 0, YEL], ['C', 0, null, -0.8, 5, 0, YEL], ['W', 0, null, -0.8, 5, 0, YEL]],
  panes: [], cloths: [],
  boxes: [
    // The oriels stand higher than the roof, as they do on both streets.
    ['S', 6.9, 10.3, 5.35, 14.6, 0, 0.6, YEL], ['S', 7.5, 9.7, 5.2, 14.62, 0, 1.05, YEL], ['S', 7.7, 9.5, 4.95, 5.2, 0, 0.7, TRIM], ['S', 6.6, 10.6, 14.6, 14.9, -0.5, 1.4, TRIM], ['S', 6.9, 10.3, 13, 14.6, -2, 0, YEL],
    ['W', 5.9, 9.3, 5.05, 14.6, 0, 0.6, YEL], ['W', 6.5, 8.7, 5.06, 14.62, 0, 1.05, YEL], ['W', 5.6, 9.6, 14.6, 14.9, -0.5, 1.4, TRIM], ['W', 5.9, 9.3, 13, 14.6, -2, 0, YEL],
    ['S', 0, 6.6, 12.7, 13, 0, 0.75, TRIM], ['S', 10.6, 16.1, 12.7, 13, 0, 0.75, TRIM], ['W', 0, 5.6, 12.7, 13, 0, 0.75, TRIM], ['W', 9.6, 18.4, 12.7, 13, 0, 0.75, TRIM],
    ['S', 0, 6.9, 13, 13.8, -0.25, 0, YEL], ['S', 10.3, 16.1, 13, 13.8, -0.25, 0, YEL], ['W', 0, 5.9, 13, 13.8, -0.25, 0, YEL], ['W', 9.3, 18.4, 13, 13.8, -0.25, 0, YEL], ['C', 0, 3.68, 13, 13.82, -0.25, 0, YEL],
    ...[5.1, 9].flatMap((y) => [['S', 11.5, 15.9, y, y + 0.2, 0, 1.1, TRIM], ['S', 12, 12.3, y - 0.5, y, 0, 0.7, TRIM], ['S', 15, 15.3, y - 0.5, y, 0, 0.7, TRIM], ['W', 1.4, 5.1, y, y + 0.2, 0, 1.1, TRIM], ['W', 16, 18.43, y, y + 0.2, 0, 1.1, TRIM], ['S', -0.13, 2.5, y, y + 0.2, 0, 1.1, TRIM]]),
    ['W', 1, 18.43, 4.6, 4.78, 0, 2.2, TIN], ['S', -0.13, 6.9, 4.61, 4.79, 0, 2.2, TIN],
    ...[1.3, 4.8, 10, 13.6, 16.8].map((u) => ['W', u, u + 0.05, 4.2, 4.6, 0, 0.7, IRON]), ...[3.2, 6.6].map((u) => ['S', u, u + 0.05, 4.2, 4.6, 0, 0.7, IRON]),
    ['S', 7.1, 7.55, -0.8, 4.6, 0, 0.14, 0xe6e2d8], ['S', 9.45, 9.9, -0.8, 4.6, 0, 0.14, 0xe6e2d8], ['S', 7.55, 9.45, 4.15, 4.59, 0, 0.14, 0xe6e2d8], ['S', 15.85, 16.05, -0.8, 12.7, 0, 0.12, 0xdcc27a],
    ['S', 10, 16.1, -0.8, 1.7, 0, 0.06, 0xe6c66c],
  ],
  rounds: [['W', 18.43, -2.5, 4.7, 4.59, 4.8, TIN, 0, 91.3], ['W', 18.43, -2.5, 3.6, 5.1, 5.31, TRIM, 0, 91.3], ['W', 18.43, -2.5, 3.6, 9, 9.21, TRIM, 0, 91.3], ['W', 18.43, -2.5, 3.25, 12.69, 13.01, TRIM, 0, 91.3], ...[['C', 0.6, 2.5], ['C', 3, 2.5], ['S', 2.6, 2.1]].flatMap(([f, u, o]) => [[f, u, o, 0.12, -0.1, 0.34, BALL], [f, u, o, 0.18, 0.03, 0.27, BALL]])],
  rails: [5.3, 9.2].flatMap((y) => [['S', 11.5, 15.9, y, 0.95, 1.05, 'ornate', IRON], ['W', 1.4, 5.1, y, 0.95, 1.05, 'ornate', IRON], ['W', 16, 18.43, y, 0.95, 1.05, 'ornate', IRON], ['S', -0.13, 2.5, y, 0.95, 1.05, 'ornate', IRON], ...['R1', 'R2', 'R3'].map((f) => [f, 0, 1.87, y, 0.95, -0.04, 'ornate', IRON])]),
  boards: [
    ['S', 0.02, 6.82, 0, 4.5, 0.05, 'acharnon-paioniou kabul s', 0.18], ['C', 0.04, 3.64, 0, 4.5, 0.05, 'acharnon-paioniou kabul c', 0.25], ['W', 10.1, 17.7, 0, 4.5, 0.05, 'acharnon-paioniou kabul w', 0.18],
    ['W', 1.3, 4.7, 0, 3.1, 0.06, 'acharnon-paioniou lebara', 0.35], ['W', 4.95, 9.95, 0, 4, 0.06, 'acharnon-paioniou bags', 0.12],
    ['S', 7.55, 9.45, 0, 4.15, 0.07, 'acharnon-paioniou gate'], ['S', 11.1, 12.5, 1.9, 4.2, 0.04, 'acharnon-paioniou blue'], ['S', 13.9, 15.1, 1.9, 4.2, 0.04, 'acharnon-paioniou blue'], ['S', 14.1, 15.1, 0, 1.4, 0.09, 'acharnon-paioniou grille'], ['S', 10.5, 11.3, 0, 1.4, 0.09, 'acharnon-paioniou hatch'], ['S', 11.6, 13.8, 0.3, 1.65, 0.09, 'acharnon-paioniou red'],
    ...[5.35, 9.25].flatMap((y) => [pane('C', 1.84, y, 'acharnon-paioniou ajar', 0.75), ...[1.4, 13].map((u) => pane('S', u, y, 'acharnon-paioniou blue')), pane('S', 5.2, y + 0.5, 'acharnon-paioniou blue', 0.7, 2.4), pane('S', 8.6, y + 0.6, 'acharnon-paioniou blue', 0.7, 2.4, 1.09), ...[3.2, 17.2].map((u) => pane('W', u, y, 'acharnon-paioniou ajar')), ...[11.4, 14.4].map((u) => pane('W', u, y + 0.5, 'acharnon-paioniou blue', 0.7, 2.4)), pane('W', 7.6, y + 0.6, 'acharnon-paioniou blue', 0.7, 2.4, 1.09)]),
  ],
  pictures: {
    'acharnon-paioniou kabul s': [476, 315, kabulS], 'acharnon-paioniou kabul c': [259, 324, kabulC], 'acharnon-paioniou kabul w': [418, 248, kabulW], 'acharnon-paioniou lebara': [272, 248, lebara], 'acharnon-paioniou bags': [310, 248, bags],
    'acharnon-paioniou ajar': [84, 168, open('#eee6d2', '#4b7886', '#2c4f5c')], 'acharnon-paioniou blue': [84, 168, shutters('#eee6d2', '#4b7886', '#2c4f5c')], 'acharnon-paioniou grille': [80, 100, grille], 'acharnon-paioniou hatch': [40, 70, (g, w, h) => ground(g, w, h, '#c8b98e')],
    'acharnon-paioniou red': [154, 94, (g, w, h) => { ground(g, w, h, '#e6c66c'), scrawl(g, 8, 6, w - 16, h * 0.3, '#c0392b', 3, 3), scrawl(g, 8, h * 0.4, w - 16, h * 0.5, '#c0392b', 7, 6); }],
    'acharnon-paioniou gate': [152, 332, (g, w, h) => { ground(g, w, h, '#17191b'); box(g, '#3a1a20', 0, 0, w, h * 0.27), (g.strokeStyle = '#79a884'), (g.lineWidth = 5), g.beginPath(), g.arc(w / 2, h * 0.135, h * 0.085, 0, 7), g.stroke(), scrawl(g, w * 0.36, h * 0.11, w * 0.28, h * 0.05, '#cfd8c8', 4, 2); (g.strokeStyle = '#4a4e50'), (g.lineWidth = 2.5); for (let y = h * 0.31; y < h * 0.95; y += 30) for (let x = 6; x < w - 10; x += 28) g.beginPath(), g.arc(x + 12, y + 12, 11, 0, 7), g.stroke(); box(g, '#5a5e60', w / 2 - 2, h * 0.28, 5, h); }],
  },
  street: [
    ['clear', 'W', 18, 3.5, 1.5, 'tree'], ['clear', 'S', -0.3, 9.1, 1.5, 'tree'], ['clear', 'S', 2, 2, 3.5, 'stuff'], ['clear', 'C', 1.8, 2.5, 3, 'stuff'],
    ['mulberry', 'W', 5.8, 3.6, 1.1], ['mulberry', 'W', 10.2, 3.6, 0.6], ['mulberry', 'W', 15, 3.6, 0.9],
    ['bush', 'S', 3.35, 0.7, 0.9], ['planter', 'S', 2.7, 1], ['bush', 'C', 0.3, 1, 0.7],
  ],
  glows: [['C', 1.8, 1.4, 3, 2.6, 2.4, 1.4], ['W', 3, 1.3, 2.8, 2.6, 2, 1.2], ['S', 4.4, 1.4, 3, 2.6, 2, 1.2]],
};

const NEO = 0xe4cd8f, PALE = 0xe4e1d9, HI = 0xeee0b8;
const yellowU = [2.75, 6.6, 10.3, 13.9, 17.3], whiteU = [21.9, 25.7, 28.9, 33.2], sideU = [30.9, 27.4, 23.9, 20.4, 16.9];
const neo = {
  name: 'acharnon-paioniou neo', at: AT, seed: 12361, levels: 2, gf: 7, fh: 5.3, back: 0, first: 9, paint: NEO, slab: [0.2, HI],
  ring: [[4.7, 42, 1], [7, 6.4, 1], [39.2, 12.5, 2], [36.7, 26.8, 2], [24.6, 24.6, 2], [24.2, 32.2, 1], [20, 32, 2], [19.4, 41.7, 1]],
  panes: [], cloths: [],
  frames: { A: { wall: 0 }, P: { wall: 1 }, Y: { wall: 5 }, Q: { wall: 7 } },
  storeys: { 0: [[35.67, 'blind']], 1: [[32.77, 'blind']] },
  plain: [['A', 0, 19.4, -0.8, 7, 0, NEO], ['A', 19.4, null, -0.8, 12.3, 0.03, PALE], ['P', 0, 14.5, -0.8, 12.3, 0.03, 0xcfc6b0], ['P', 14.5, null, -0.8, 7, 0, NEO], ['Y', 0, null, -0.8, 7, 0, 0xcfc6b0], ['Q', 0, null, -0.8, 7, 0, 0xbdb8ac]],
  boxes: [
    ...[['A', -0.1, 19.4], ['P', 14.5, 32.8]].flatMap(([f, a, z]) => [[f, a, z, -0.8, 0.7, 0, 0.14, 0xc9b27a], [f, a, z, 2.55, 2.8, 0, 0.14, HI], [f, a, z, 6.95, 7.25, 0, 0.18, HI], [f, a, z, 11.5, 11.7, 0, 0.15, HI], [f, a, z, 12.1, 12.55, 0, 0.75, HI], [f, a, z, 12.55, 12.75, -0.35, 0.05, HI], [f, a, z, 13.35, 13.55, -0.35, 0.05, HI], [f, a, z, 12.75, 13.35, -0.22, -0.1, 0xcdb67c]]),
    ...[0, 4.6, 8.6, 12, 15.6, 18.7].map((u) => ['A', u, u + 0.6, 12.6, 13.75, -0.36, 0.08, HI]), ...[14.6, 18.4, 22.2, 25.6, 29.2, 32.1].map((u) => ['P', u, u + 0.6, 12.6, 13.75, -0.36, 0.08, HI]),
    ['A', 0, 0.7, 0.7, 12.1, 0, 0.1, HI], ['A', 18.75, 19.35, 0.7, 12.1, 0, 0.1, HI], ['P', 32, 32.72, 0.7, 12.1, 0, 0.1, HI],
    ...[...Array(10).keys()].flatMap((k) => [['A', 0.02, k % 2 ? 0.75 : 1.05, 0.9 + 1.12 * k, 1.45 + 1.12 * k, 0, 0.16, HI], ['P', k % 2 ? 31.97 : 31.67, 32.7, 0.9 + 1.12 * k, 1.45 + 1.12 * k, 0, 0.16, HI]]).filter((b) => b[3] < 2 || (b[3] > 2.85 && b[4] < 6.9) || (b[3] > 7.3 && b[4] < 11.4)),
    ...yellowU.flatMap((u) => [['A', u - 0.95, u + 0.95, 6.35, 6.55, 0, 0.25, HI], ['A', u - 0.95, u + 0.95, 10.85, 11.05, 0, 0.25, HI]]), ...sideU.flatMap((u) => [['P', u - 0.95, u + 0.95, 6.35, 6.55, 0, 0.25, HI], ['P', u - 0.95, u + 0.95, 10.85, 11.05, 0, 0.25, HI]]),
    ['A', 5.4, 7.8, 2.95, 3.12, 0, 0.8, HI], ['A', 12.7, 15.1, 2.95, 3.12, 0, 0.8, HI], ['A', 8.9, 11.7, 7.4, 7.6, 0, 0.9, HI], ['P', 29.6, 32.2, 7.4, 7.6, 0, 0.9, HI],
    ['A', 19.4, 35.6, -0.8, 0.9, 0, 0.18, 0xc6c3bb], ['A', 19.4, 35.6, 2.6, 2.8, 0, 0.18, 0xe6e4dd], ['A', 19.4, 35.6, 7.1, 7.35, 0, 0.3, 0xe6e4dd], ['A', 19.4, 35.7, 11.7, 12.15, 0, 0.8, 0xe6e4dd], ['A', 19.4, 35.6, 12.15, 13.1, -0.3, 0, PALE],
    ['A', 25, 29.6, 7.36, 7.6, 0, 1.1, 0xe6e4dd], ['A', 25, 29.6, 8.4, 8.55, 0.95, 1.1, 0xe6e4dd], ...[25, 26.45, 27.95, 29.4].map((u) => ['A', u, u + 0.2, 7.6, 8.4, 0.93, 1.1, 0xe6e4dd]), ...[0, 1, 2].flatMap((k) => [0.35, 0.62, 0.89, 1.16].map((d) => ['A', 25 + 1.48 * k + d, 25.1 + 1.48 * k + d, 7.6, 8.4, 0.97, 1.07, 0xe6e4dd])),
    ...[19.55, 23.7, 30.4, 35].map((u) => ['A', u, u + 0.45, 0.9, 11.7, 0, 0.13, 0xe2e0d9]),
  ],
  rails: [['A', 5.4, 7.8, 3.12, 0.9, 0.75, 'ornate', 0x4c5a55], ['A', 12.7, 15.1, 3.12, 0.9, 0.75, 'ornate', 0x4c5a55], ['A', 8.9, 11.7, 7.6, 0.95, 0.85, 'ornate', 0x4c5a55], ['P', 29.6, 32.2, 7.6, 0.95, 0.85, 'ornate', 0x4c5a55]],
  boards: [
    ...[['A', yellowU], ['P', sideU]].flatMap(([f, us]) => us.flatMap((u) => [pane(f, u, 3.35, 'acharnon-paioniou leaf', 0.75, 2.9, 0.05), pane(f, u, 7.75, 'acharnon-paioniou leaf', 0.75, 2.95, 0.05), pane(f, u, 0.95, 'acharnon-paioniou grille', 0.6, 1.3, 0.05)])),
    ...whiteU.flatMap((u) => [pane('A', u, 3.2, 'acharnon-paioniou arch', 0.85, 3.3, 0.07), pane('A', u, 7.9, 'acharnon-paioniou pale', 0.75, 2.9, 0.07), pane('A', u, 1.2, 'acharnon-paioniou grille', 0.5, 0.9, 0.07)]),
    ['A', 7.6, 9.5, 1.1, 2.3, 0.05, 'acharnon-paioniou tag a'], ['A', 15.1, 16.5, 1.2, 2.2, 0.05, 'acharnon-paioniou tag b'], ['A', 23.9, 25, 2.1, 2.55, 0.2, 'acharnon-paioniou tag c'],
  ],
  pictures: {
    'acharnon-paioniou leaf': [84, 168, shutters('#e6d6a2', '#8f9a8c', '#5d695f')], 'acharnon-paioniou pale': [84, 168, shutters('#ebe8e1', '#9a9e99', '#666c69')], 'acharnon-paioniou arch': [94, 182, arched], 'acharnon-paioniou grille': [80, 100, grille],
    'acharnon-paioniou tag a': [120, 76, (g, w, h) => { ground(g, w, h, '#e4cd8f'), scrawl(g, 6, 8, w - 12, h - 16, '#3f3a36', 9, 3); }], 'acharnon-paioniou tag b': [90, 64, (g, w, h) => { ground(g, w, h, '#e4cd8f'), scrawl(g, 6, 8, w - 12, h - 16, '#c74a2c', 5, 4); }], 'acharnon-paioniou tag c': [76, 32, (g, w, h) => { ground(g, w, h, '#d8d5cd'), scrawl(g, 4, 4, w - 8, h - 8, '#26262a', 11, 4); }],
  },
  street: [['clear', 'A', 28.3, 3.8, 1.5, 'tree'], ['mulberry', 'A', 15.2, 3.5, 1.1], ['cabinet', 'A', 1.6, 0.6], ['cabinet', 'A', 3.9, 0.6]],
};

const vilaName = (g, x, y, s) => (says(g, 'βίλα', x, y, s * 3, 'plain', s, '#f0ece4', 500), box(g, '#c9c5bd', x - s * 0.8, y + s * 0.68, s * 1.6, s * 0.1));
const vilaE = (g, w, h) => {
  const m = w / 6.4, Y = (y) => h - y * m; ground(g, w, h, '#191819'); vilaName(g, 1.4 * m, Y(2.95), 0.62 * m); for (const k of [0, 1, 2]) box(g, '#dcd8d0', (2.3 + 0.2 * k) * m, Y(2.8), 0.13 * m, 0.14 * m);
  box(g, '#3a3532', 0.55 * m, Y(2.45), 2.4 * m, 2.35 * m); for (let k = 0; k < 6; k++) box(g, ['#6f5a45', '#8c8376', '#4c5a54'][k % 3], (0.65 + 0.38 * k) * m, Y(2.35), 0.24 * m, 0.7 * m); box(g, '#b97a3a', 0.6 * m, Y(1.3), 2.3 * m, 0.13 * m), box(g, '#a86c31', 0.6 * m, Y(0.95), 2.3 * m, 0.1 * m), box(g, '#a86c31', 0.8 * m, Y(0.9), 0.1 * m, 0.7 * m), box(g, '#a86c31', 2.6 * m, Y(0.9), 0.1 * m, 0.7 * m);
  box(g, '#38322d', 3.35 * m, Y(2.45), 2.8 * m, 1.25 * m); const r = dice(8); for (let j = 0; j < 2; j++) for (let k = 0; k < 13; k++) box(g, ['#c9a36b', '#7e4c33', '#d6d0c4', '#55705c'][Math.floor(r() * 4)], (3.45 + 0.2 * k) * m, Y(2.3 - 0.45 * j), 0.1 * m, 0.26 * m);
  box(g, '#dfe2df', 3.35 * m, Y(1.2), 2.8 * m, 1.05 * m), box(g, '#191819', 4.72 * m, Y(1.2), 4, 1.05 * m); (g.strokeStyle = '#b9cbbb'), (g.lineWidth = 0.16 * m), g.beginPath(), g.arc(4.2 * m, Y(0.5), 0.32 * m, 0, 7), g.stroke(), box(g, '#b97a3a', 5.2 * m, Y(0.8), 0.5 * m, 0.1 * m), box(g, '#b97a3a', 5.24 * m, Y(0.75), 0.07 * m, 0.7 * m), box(g, '#b97a3a', 5.6 * m, Y(0.75), 0.07 * m, 0.7 * m);
};
const vilaH = (g, w, h) => {
  const m = w / 7, Y = (y) => h - y * m; ground(g, w, h, '#191819'); vilaName(g, 5.9 * m, Y(2.78), 0.46 * m);
  for (const [u, a] of [[0.3, 1.8], [2.5, 1.9], [4.8, 1.9]]) box(g, '#4a4540', u * m, Y(2.4), a * m, 2.25 * m), box(g, '#2a2725', (u + 0.08) * m, Y(2.32), (a - 0.16) * m, 2.1 * m), box(g, '#a87038', (u + 0.15) * m, Y(1), (a - 0.3) * m, 0.1 * m), box(g, '#d9b878', (u + a * 0.4) * m, Y(2.1), 0.14 * m, 0.14 * m);
};
const netted = (g, x, y, a, b) => { box(g, '#4b4f50', x, y, a, b); g.save(), g.beginPath(), g.rect(x, y, a, b), g.clip(), (g.strokeStyle = '#d5d8d6'), (g.lineWidth = 1.5), g.beginPath(); for (let k = -b; k < a; k += 9) g.moveTo(x + k, y), g.lineTo(x + k + b, y + b), g.moveTo(x + k + b, y), g.lineTo(x + k, y + b); g.stroke(), g.restore(); };
const paper = (g, w, h) => { const m = w / 6.2, Y = (y) => h - y * m; ground(g, w, h, '#4f9aa6'); box(g, '#d9d7ce', 0.75 * m, Y(3), 4.4 * m, 0.55 * m), says(g, 'ΧΑΡΤΟΠΗΓΗ', 2.95 * m, Y(2.71), 4.2 * m, 'slab', 0.5 * m, '#a5352f'); netted(g, 0.2 * m, Y(2.35), 2.6 * m, 2.3 * m), netted(g, 3.1 * m, Y(2.35), 2.6 * m, 2.3 * m), box(g, '#c9c7c0', 2.2 * m, Y(3.9), 0.9 * m, 0.6 * m), box(g, '#6e706e', 2.4 * m, Y(3.82), 0.45 * m, 0.45 * m); };
const money = (g, w, h) => {
  const m = w / 6, Y = (y) => h - y * m; ground(g, w, h, '#a9aca9'); box(g, '#e6d51f', 0, Y(2.9), 1.5 * m, 2.9 * m), box(g, '#3a3d3e', 0.5 * m, Y(2.1), 0.8 * m, 2.1 * m);
  for (let y = 0.1; y < 2.6; y += 0.13) box(g, '#767c7d', 1.7 * m, Y(y), 1.8 * m, 2.5); scrawl(g, 1.8 * m, Y(1.7), 1.5 * m, 1.2 * m, '#4a5a63', 5, 4); box(g, '#d3dde0', 1.7 * m, Y(3.9), 1.5 * m, 0.9 * m), scrawl(g, 1.8 * m, Y(3.7), 1.2 * m, 0.3 * m, '#3d6f8c', 6, 3);
  box(g, '#e6d51f', 3.6 * m, Y(2.75), 2 * m, 2.75 * m), box(g, '#1c1c1a', 3.85 * m, Y(2.5), 1.5 * m, 1.2 * m); for (let k = 0; k < 4; k++) box(g, '#d8c920', 4 * m, Y(2.35 - 0.25 * k), 1.2 * m, 0.1 * m);
  box(g, '#1c1c1a', 3.6 * m, Y(4.1), 2 * m, 1.25 * m), says(g, 'WESTERN', 4.6 * m, Y(3.62), 1.8 * m, 'plain', 0.36 * m, '#f0dc25', 800), says(g, 'UNION', 4.6 * m, Y(3.22), 1.7 * m, 'plain', 0.36 * m, '#f0dc25', 800);
};
const CREAM = 0xd6c5a2;
const up = [0, 1, 2, 3, 4].map((k) => 4.4 + 3.1 * k);
const vila = {
  name: 'acharnon-paioniou vila', at: AT, seed: 29292, levels: 6, gf: 4.4, fh: 3.1, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.24, 0xcfc4b0],
  flats: { rail: 'bars', iron: 0x77736c, cloth: 0x2d4a78 },
  // On Χέυδεν the photos have the wall 2.3 m behind the map's: from two places it lies there.
  ring: [[-35.7, -15.4, 2], [-35.9, -17.9, 0], [-9.7, -18.5, 1], [-9.65, -6.5, 1], [-35.7, -6, 0]],
  frames: { E: { wall: 2 }, H: { wall: 3 } },
  storeys: { 2: [[9.8, 'flats'], [12, 'blind', { tint: 0xc9c5bb }]], 3: [[2.5, 'blind'], [11.5, 'flats'], [20.5, 'flats'], [26.05, 'blind']] },
  plain: [['E', 0, 9.75, -0.8, 4.4, 0, 0x1c1b1c], ['E', 9.75, null, -0.8, 4.4, 0, 0xc4c1b9], ['H', 0, 2.4, -0.8, 4.4, 0, 0xc98f79], ['H', 2.4, 18.9, -0.8, 4.4, 0, 0xbdb5a4], ['H', 18.9, null, -0.8, 4.4, 0, 0x1c1b1c]],
  panes: [['H', 9.5, 12.2, 0, 2.8, 0.05, DOOR], ...up.flatMap((y, k) => [['H', 21.3, 22.6, y + 1, y + 2.4, 0.05, WINDOW, 0, 1, k + 1], ['H', 23.6, 25.1, y + 1, y + 2.4, 0.08, WINDOW, 0, 1, k + 1]])],
  boxes: [['H', 23.5, 25.2, 4.6, 19.6, 0, 0.04, 0x9a958c], ['E', 0, 12, 19.9, 20.3, -0.3, 0.5, 0xcfc4b0], ['H', 0, 26, 19.91, 20.29, -0.3, 0.5, 0xcfc4b0], ['E', 9.8, 10.2, -0.8, 4.4, 0, 0.12, 0xd2cfc7], ['E', 10.3, 10.75, -0.8, 2.9, 0, 0.08, 0x5b5878]],
  cloths: [['E', 0.3, 6.1, 4.25, 1.5, 0.65, 0x3f3b39], ['H', 19, 22.4, 4.25, 2.2, 1.15, 0x9b8d83], ['H', 22.5, 25.9, 4.25, 2.2, 1.15, 0x94867c], ['H', 3.2, 9, 4.3, 1.8, 0.35, 0xd9d6cd], ['H', 12.7, 18.7, 4.3, 1.8, 0.4, 0xd5d1c7]],
  boards: [['E', 0.05, 6.45, 0, 4.2, 0.05, 'acharnon-paioniou vila e', 0.25], ['E', 6.6, 9.5, 0.05, 4.1, 0.05, 'acharnon-paioniou empty'], ['H', 18.95, 25.95, 0, 4.2, 0.05, 'acharnon-paioniou vila h', 0.25], ['H', 12.5, 18.7, 0, 4.1, 0.05, 'acharnon-paioniou paper'], ['H', 2.6, 8.6, 0, 4.1, 0.05, 'acharnon-paioniou money', 0.1], ['E', 10.8, 11.95, 0, 3, 0.05, 'acharnon-paioniou shut']],
  pictures: {
    'acharnon-paioniou vila e': [486, 319, vilaE], 'acharnon-paioniou vila h': [370, 222, vilaH], 'acharnon-paioniou paper': [372, 246, paper], 'acharnon-paioniou money': [348, 238, money],
    'acharnon-paioniou empty': [145, 200, (g, w, h) => { ground(g, w, h, '#5b6157'); box(g, '#777b6c', 0, 0, w, h * 0.5), box(g, '#a3a79c', 0, h * 0.52, w * 0.5, h * 0.45), box(g, '#959a90', w * 0.53, h * 0.55, w * 0.47, h * 0.42), box(g, '#2e302d', w * 0.5, 0, 4, h), box(g, '#2e302d', 0, 0, 4, h); }],
    'acharnon-paioniou shut': [80, 200, (g, w, h) => { roller('#b9b5ab', '#a19d93')(g, w, h), scrawl(g, 8, h * 0.4, w - 16, h * 0.35, '#2a2628', 7, 4); }],
  },
  street: [['clear', 'E', 3, 3, 3, 'stuff'], ['clear', 'E', 9, 3, 3, 'stuff'], ['mulberry', 'H', 3, 4.2, 0.6], ['mulberry', 'H', 9, 4.2, 0.6], ['mulberry', 'H', 21, 4.2, 0.65], ['bollard', 'E', 4.1, 3.4], ['bollard', 'E', 6.7, 3.4], ['bollard', 'E', 9.5, 3.4]],
  glows: [['E', 3.4, 1.3, 3, 3, 2, 1.3], ['H', 22.5, 1.4, 3, 3, 2, 1.2]],
};

const GREY = 0x8b888a, SAND = 0xdccba4;
const rags = {
  name: 'acharnon-paioniou rags', at: AT, seed: 22956, levels: 3, gf: 3.9, fh: 3.2, back: 1, first: 1, paint: SAND, slab: [0.2, 0xc9bda0],
  flats: { rail: 'bars', iron: 0x8a8880, cloth: false },
  // The map has a notch at the corner; the photos have a shop there, and the wall going on.
  ring: [[-29.7, 6.7, 1], [-13.7, 6.7, 1], [-11, 9.6, 1], [-11.2, 16.8, 0], [-24.6, 16, 2], [-29.6, 16, 0]],
  cloths: [],
  frames: { N: { wall: 0 }, C: { wall: 1 }, E: { wall: 2 } },
  storeys: { 0: [[4.8, 'blind'], [12.2, 'flats'], [16, 'blind']], 1: [[3.96, 'blind']], 2: [[7.2, 'flats']] },
  plain: [['N', 0, 12.2, -0.8, 3.9, 0, GREY, 0.3], ['N', 12.2, null, -0.8, 3.9, 0, 0xcdbb93, 0.35], ['C', 0, null, -0.8, 3.9, 0, 0xa8a39a], ['E', 0, null, -0.8, 3.9, 0, 0xcfc29f]],
  panes: [['N', 0.3, 1.7, 0.2, 2.5, 0.05, SHOP, CLOTHES], ['N', 5.6, 8, 0.2, 2.5, 0.05, SHOP, CLOTHES], ['E', 0.15, 2.7, 0.15, 2.5, 0.05, SHOP, CLOTHES], ['E', 3.4, 6.3, 0.15, 2.5, 0.05, SHOP, CLOTHES]],
  boxes: [['N', 0.2, 1.8, 2.5, 2.85, 0, 0.25, 0xb9b8b4], ['N', 2.2, 4.9, 2.5, 2.85, 0, 0.25, 0xb9b8b4], ['N', 5.5, 8.1, 2.5, 2.85, 0, 0.25, 0xb9b8b4], ['E', 0.05, 2.8, 2.5, 2.85, 0, 0.25, 0xc9c6bb], ['E', 3.3, 6.4, 2.5, 2.85, 0, 0.25, 0xc9c6bb], ['N', 9.2, 11, 2.55, 3.3, 0, 0.03, 0x4c4a4a], ['N', 12.9, 13.7, 2.75, 3.3, 0, 0.35, 0xcfcdc4], ['C', 0, 3.96, 7.1, 7.7, -0.25, 0, SAND]],
  boards: [['N', 2.3, 4.8, 0.2, 2.5, 0.05, 'acharnon-paioniou roll'], ['N', 12.9, 14, 0, 2.4, 0.05, 'acharnon-paioniou brown'], ['N', 8.2, 11.4, 0.5, 2.3, 0.05, 'acharnon-paioniou purple'], ['N', 14.1, 15.9, 0.4, 2.2, 0.05, 'acharnon-paioniou violet'], ['N', 2.4, 3.8, 4.9, 6.5, 0.05, 'acharnon-paioniou brown'], ['C', 1.3, 2.7, 4.7, 6.5, 0.05, 'acharnon-paioniou brown']],
  pictures: {
    'acharnon-paioniou roll': [175, 161, roller('#8d9490', '#6f7774')], 'acharnon-paioniou brown': [80, 160, roller('#6b4a42', '#4f352f')],
    'acharnon-paioniou purple': [224, 126, (g, w, h) => { ground(g, w, h, '#8b888a'), scrawl(g, 12, 18, w - 24, h - 36, '#4d3f78', 9, 30), scrawl(g, 12, 18, w - 24, h - 36, '#9d8fce', 9, 19); }],
    'acharnon-paioniou violet': [126, 126, (g, w, h) => { ground(g, w, h, '#cdbb93'), scrawl(g, 14, 18, w - 28, h - 36, '#2f2b36', 13, 22), scrawl(g, 14, 18, w - 28, h - 36, '#a49cb8', 13, 14); }],
  },
  street: [['clear', 'N', 2.4, 2, 1.5, 'tree'], ['mulberry', 'N', 0.9, 1.9, 0.6], ['mulberry', 'N', 6.6, 1.9, 0.6], ['mulberry', 'N', 12.6, 1.9, 0.65], ['mulberry', 'E', 6.3, 3.7, 1.1], ['mulberry', 'E', -0.4, 3.7, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_18': { 13684: kabul, 29292: vila }, '15_19': { 12361: neo, 22956: rags } };
