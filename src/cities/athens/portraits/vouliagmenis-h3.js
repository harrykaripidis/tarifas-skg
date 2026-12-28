// The ΑΒ supermarket on Βουλιαγμένης with Υβρίου. Measured on Mapillary 5185031881581989, 8084600308232611, 517950406406941, 767748680876605 and 562248491725640 (all February 2022).
// The map gives it seven storeys; the photographs show a panelled block of 14.2 m, with the shop set back under it behind an arcade.
import { BIG, DOOR, MARKET, ground, says } from './draw.js';

const AT = [-60, 1433];
const LIGHT = 0xbcc1cd, DARK = 0x42464e, PALE = '#bcc1cd', SLATE = '#42464e', BLUE = '#0c6ba0', RED = '#c4153a';
const TOP = 14.2, GF = 4.55, LONG = 24.1, PITCH = LONG / 20;

const joints = (g, w, h, across, up) => { (g.fillStyle = '#7d818b'); for (let k = 0; k <= across; k++) g.fillRect((w * k) / across - 1, 0, 2, h); for (let k = 0; k <= up; k++) g.fillRect(0, (h * k) / up - 1, w, 2); };
const panels = (across, up) => (g, w, h) => { ground(g, w, h, PALE); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, 'rgba(255,255,255,.1)'), f.addColorStop(1, 'rgba(60,65,80,.12)'), (g.fillStyle = f), g.fillRect(0, 0, w, h); joints(g, w, h, across, up); };

/** The side street: its band of glass climbs from the pavement to the band on the avenue, which no pane can do. */
const slope = (from, wide) => (g, w, h) => {
  const X = (u) => ((u - from) / wide) * w, Y = (y) => h - (y / TOP) * h, low = (u) => 0.7 + ((u - 12) / 29) * 7, high = (u) => 4.4 + ((u - 12) / 29) * 5.1, end = from + wide;
  const lines = (step, rise, col) => { (g.fillStyle = col); for (let u = Math.ceil(from / step) * step; u <= end; u += step) g.fillRect(X(u) - 1, 0, 2, h); for (let y = 0; y <= TOP; y += rise) g.fillRect(0, Y(y) - 1, w, 2); };
  const above = g.createLinearGradient(0, 0, 0, h); above.addColorStop(0, '#b9bdc8'), above.addColorStop(1, '#858a96'), (g.fillStyle = above), g.fillRect(0, 0, w, h), lines(1.45, 1.55, '#646973');
  const band = () => { g.beginPath(), g.moveTo(X(from), Y(low(from))), g.lineTo(X(end), Y(low(end))), g.lineTo(X(end), Y(high(end))), g.lineTo(X(from), Y(high(from))), g.closePath(); };
  g.save(), band(), g.clip(), ground(g, w, h, '#8fb4d4');
  for (const [a, z, top, col] of [[12, 16, 5, '#34393f'], [16, 19, 4.2, '#57595a'], [21.5, 34, 12, '#7f868d']]) {
    (g.fillStyle = col), g.fillRect(X(a), Y(top), X(z) - X(a), h);
    (g.fillStyle = '#2a2f36'); for (let y = 1; y < top; y += 1.5) g.fillRect(X(a + 0.4), Y(y + 0.7), X(z) - X(a + 0.8), (h * 0.7) / TOP);
  }
  (g.fillStyle = '#33473a'); for (let u = 34.4; u < 41; u += 0.9) g.beginPath(), g.moveTo(X(u - 0.6), Y(5)), g.lineTo(X(u), Y(8.7 + 0.5 * Math.sin(u * 5))), g.lineTo(X(u + 0.6), Y(5)), g.fill();
  (g.fillStyle = '#1d2126'); for (let u = Math.ceil(from / 2.9) * 2.9; u <= end; u += 2.9) g.fillRect(X(u) - 1.5, 0, 3, h);
  g.restore(), band(), (g.strokeStyle = '#1d2126'), (g.lineWidth = 3), g.stroke();
  g.save(), g.beginPath(), g.moveTo(X(from), Y(low(from))), g.lineTo(X(end), Y(low(end))), g.lineTo(w, h), g.lineTo(0, h), g.closePath(), g.clip(), ground(g, w, h, SLATE), lines(2.9, 1.55, '#2c2f35');
  (g.lineWidth = 1.8); for (const [u, y, col] of [[25, 2.6, '#5b4c86'], [32, 1.8, '#1b1d20'], [35.2, 1.7, '#1b1d20'], [37.9, 1.9, '#1b1d20']]) { (g.strokeStyle = col), g.beginPath(); for (let k = 0; k <= 30; k++) g.lineTo(X(u + k * 0.05 + 0.12 * Math.sin(k * 1.7)), Y(y + 0.24 * Math.sin(k * 2.3 + u) * Math.cos(k * 0.6))); g.stroke(); }
  g.restore();
};

function logo(g, w, h) {
  ground(g, w, h, PALE), (g.fillStyle = BLUE), g.beginPath(), g.roundRect(2, 2, w - 4, h - 4, w * 0.13), g.fill();
  (g.strokeStyle = '#eef3f6'), (g.lineWidth = w * 0.022), g.beginPath(), g.roundRect(w * 0.05, h * 0.045, w * 0.9, h * 0.91, w * 0.1), g.stroke();
  (g.fillStyle = '#eef3f6'), g.fillRect(w * 0.05, h * 0.49, w * 0.9, h * 0.022);
  says(g, 'Α', w / 2, h * 0.285, w * 0.8, 'slab', h * 0.46, '#f4f7f8', 800), says(g, 'Β', w / 2, h * 0.735, w * 0.8, 'slab', h * 0.46, '#f4f7f8', 800);
}
function name(g, w, h) {
  ground(g, w, h, PALE), (g.fillStyle = '#7d818b'); for (let k = 0; k <= 8; k++) g.fillRect((w * k) / 8 - 1, 0, 2, h);
  g.fillRect(0, h * 0.41, w, 2);
  for (const [text, y, size, col] of [['Βασιλόπουλος', 0.34, 0.52, RED], ['...και του πουλιού το γάλα!', 0.8, 0.28, BLUE]]) {
    says(g, text, w * 0.49, h * y, w * 0.95, 'plain', h * size, col, 900), (g.strokeStyle = col), (g.lineJoin = 'round'), (g.lineWidth = h * size * 0.07), g.strokeText(text, w * 0.49, h * y, w * 0.95);
  }
}
/** The band above the sign mirrors the sky and the trees of the hill across the avenue, so nothing of the rooms is seen. */
function mirror(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#93a9b8'), f.addColorStop(1, '#b4c8cd'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#5f7168'); for (const [x, a, top] of [[0.13, 0.05, 0.1], [0.24, 0.09, 0.05], [0.45, 0.03, 0.15], [0.67, 0.025, 0.1]]) g.beginPath(), g.moveTo(w * (x - a), h), g.lineTo(w * x, h * top), g.lineTo(w * (x + a), h), g.fill();
  (g.fillStyle = '#2c3238'); for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 1.5, 0, 3, h); g.fillRect(0, 0, w, 5);
}
function recycling(g, w, h) {
  ground(g, w, h, '#8f9c8c'), (g.fillStyle = '#2f7038'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.3, 0), g.lineTo(w * 0.52, h), g.lineTo(0, h), g.fill();
  (g.fillStyle = '#b9dba0'); for (let k = 0; k < 5; k++) g.beginPath(), g.arc(w * 0.15 + Math.cos(k * 1.05 + 3.3) * w * 0.045, h * 0.3 + Math.sin(k * 1.05 + 3.3) * w * 0.045, w * 0.026, 0, 7), g.fill();
  (g.fillStyle = BLUE), g.beginPath(), g.roundRect(w * 0.1, h * 0.38, w * 0.1, h * 0.4, 6), g.fill(), says(g, 'Α', w * 0.15, h * 0.49, w * 0.08, 'slab', h * 0.19, '#fff'), says(g, 'Β', w * 0.15, h * 0.67, w * 0.08, 'slab', h * 0.19, '#fff');
  says(g, 'κέντρο ανακύκλωσης', w * 0.68, h * 0.2, w * 0.5, 'plain', h * 0.12, '#34503a'), (g.fillStyle = '#2f7038');
  for (const [x, y] of [[0.62, 0.55], [0.66, 0.5], [0.7, 0.55]]) g.beginPath(), g.arc(w * x, h * y, h * 0.08, 0, 7), g.fill();
}
function machine(g, w, h) {
  ground(g, w, h, '#2c4a2f'), (g.fillStyle = '#d8b62c'), g.fillRect(w * 0.42, h * 0.16, w * 0.4, h * 0.28), (g.fillStyle = '#2b2d2b'), g.fillRect(w * 0.5, h * 0.23, w * 0.24, h * 0.12);
  (g.fillStyle = '#d4552e'), g.fillRect(w * 0.36, h * 0.54, w * 0.42, h * 0.28), (g.fillStyle = '#f0ddd0'); for (let k = 0; k < 3; k++) g.fillRect(w * 0.41, h * (0.6 + 0.07 * k), w * 0.3, 3);
}
const parking = (back, ink) => (g, w, h) => { ground(g, w, h, back), (g.strokeStyle = ink), (g.lineWidth = 3), g.beginPath(), g.arc(w / 2, h * 0.4, h * 0.27, 0, 7), g.stroke(), says(g, 'P', w / 2, h * 0.42, w, 'plain', h * 0.38, ink), (g.fillStyle = ink), g.fillRect(w * 0.12, h * 0.8, w * 0.76, 4); };
function cash(g, w, h) { ground(g, w, h, '#d98d1c'), (g.fillStyle = '#4b4f55'), g.fillRect(w * 0.2, h * 0.3, w * 0.6, h * 0.45), (g.fillStyle = '#7fb4d2'), g.fillRect(w * 0.3, h * 0.35, w * 0.4, h * 0.14), (g.fillStyle = '#23262a'), g.fillRect(w * 0.3, h * 0.56, w * 0.4, h * 0.08); }
function poster(g, w, h) { ground(g, w, h, '#e4e6ea'), (g.fillStyle = '#3a4a78'), g.fillRect(w * 0.1, h * 0.1, w * 0.8, h * 0.16), (g.fillStyle = '#b8485a'), g.fillRect(w * 0.14, h * 0.36, w * 0.3, h * 0.48), (g.fillStyle = '#8b93a4'), g.fillRect(w * 0.54, h * 0.36, w * 0.32, h * 0.48); }

const pillars = [[0.1, 0.9], [6.5, 7.25], [12.9, 13.65], [19.2, 20], [23.35, 24.08]];
const shop = {
  name: 'vouliagmenis-h3 ab', at: AT, seed: 15257, levels: 3, gf: GF, fh: (TOP - GF) / 2, back: 0, first: 9, paint: LIGHT, slab: [0.1, LIGHT],
  ring: [[-3.6, -11.9, 1], [35.5, -24.3, 2], [47.6, 14, 1], [35.7, 17.9, 0], [28.7, -2.9, 2], [24.6, -1.8, 2], [25.5, 2.5, 2], [3.9, 11, 1]],
  frames: { Y: { wall: 0 }, R: { wall: 1 }, B: { wall: 2 }, G: { wall: 4 }, H: { wall: 5 }, I: { wall: 6 }, F: { wall: 7 }, A: { wall: 7, from: [0, -4], to: [LONG, -4] }, left: { wall: 7, from: [0, 0], to: [0, -4] }, right: { wall: 7, from: [LONG, -4], to: [LONG, 0] }, K: { wall: 7, from: [13.2, 5.2], to: [13.2, 7.6] } },
  storeys: { 0: [[40.97, 'blind']], 1: [[40.13, 'blind']], 2: [[12.55, 'blind']], 4: [[4.3, 'blind']], 5: [[4.34, 'blind']], 6: [[23.3, 'blind']], 7: [[24.1, 'blind']] },
  plain: [['Y', 0, null, -0.8, GF, 0, DARK], ...['R', 'B', 'G', 'H', 'I'].map((f) => [f, 0, null, -0.8, GF, 0, 0x8b8f98]), ['A', 0, null, -0.8, GF, 0, 0x3b3f46], ['left', 0, null, -0.8, GF, 0, DARK], ['right', 0, null, -0.8, GF, 0, 0x8b8f98]],
  panes: [
    ['Y', 0.3, 11.95, 0.7, 4.4, 0.05, BIG, MARKET, 4],
    ['A', 0.4, 9.1, 0.55, 3.9, 0.05, BIG, MARKET, 5], ['A', 9.3, 12.3, 0.5, 3.1, 0.05, DOOR, MARKET, 2], ['A', 12.5, 23.6, 0.55, 3.9, 0.05, BIG, MARKET, 6],
  ],
  boxes: [
    ['F', 0, LONG, GF, 7.7, 0, 0.25, LIGHT], ['F', 0, LONG, 9.5, TOP, 0, 0.25, LIGHT],
    ...pillars.map(([a, z]) => ['F', a, z, -0.8, GF, -0.8, 0, 0xa3a8b4]),
    ['A', 1.6, LONG - 0.6, -0.8, 0.5, 0, 1.5, 0x5f4a50], ['A', 9.3, 12.3, 3.15, 3.6, 0, 0.12, 0x1b86a8], ['A', 0.4, 9.1, 1.4, 1.5, 0.06, 0.08, 0x2f9bb8], ['A', 12.5, 23.6, 1.4, 1.5, 0.06, 0.08, 0x2f9bb8],
    ['F', 13.2, 18.6, -0.4, 2.6, 5.2, 7.6, 0x35603a], ['F', 12.8, 19, 2.6, 2.85, 4.9, 8, 0x8a9a88], ['F', 13.8, 18, 2.85, 3.1, 5.1, 7.8, 0x8a9a88], ['F', 14.9, 16.9, 3.1, 3.25, 5.3, 7.6, 0x8a9a88],
    ...[10, 11.4].flatMap((u) => [['F', u, u + 1.2, 0.1, 1.05, 7.5, 8.4, 0x2b2d2c], ['F', u - 0.04, u + 1.24, 1.05, 1.15, 7.46, 8.44, 0x3a4038]]),
  ],
  floors: [['F', [[0, 0], [LONG, 0], [LONG, -4.05], [0, -4.05]], GF - 0.02, false, 0x6d717a]],
  rails: [['A', 1.7, 8.8, 0.5, 0.9, 1.42, 'bars', 0x8d9298], ['F', 13.4, 16.4, 0, 0.9, 8.7, 'bars', 0x3a3634]],
  boards: [
    ...[0, 1, 2, 3].flatMap((k) => [['F', k * 5 * PITCH, (k + 1) * 5 * PITCH, GF, 7.7, 0.27, 'low'], ['F', k * 5 * PITCH, (k + 1) * 5 * PITCH, 9.5, TOP, 0.27, 'high']]),
    ...[0, 1].map((k) => ['Y', k * 6, k * 6 + 6, 4.45, 9.1, 0.04, 'high']), ...[0, 1].map((k) => ['Y', k * 6, k * 6 + 6, 9.1, TOP, 0.04, 'high']),
    ['Y', 12, 26.5, 0, TOP, 0.05, 'rise'], ['Y', 26.5, 40.95, 0, TOP, 0.05, 'crest'],
    ['F', 0.8, 12.05, 7.72, 9.48, 0.04, 'mirror'], ['F', 12.05, 23.3, 7.72, 9.48, 0.04, 'mirror'],
    ['F', 5.85, 8.35, 4.8, 7.5, 0.4, 'logo', 0.5], ['F', 7 * PITCH, 15 * PITCH, 4.85, 7.2, 0.3, 'name', 0.4],
    ['F', 13.25, 18.55, 0.1, 2.58, 7.62, 'recycling'], ['K', 0.05, 2.35, 0.1, 2.58, 0.02, 'machine'],
    ['A', 4.4, 5.6, 0.55, 3, 0.1, 'cash', 0.2], ['A', 2, 3.5, 1.7, 2.8, 0.1, 'poster', 0.1], ['A', 13.4, 14.6, 1.7, 2.6, 0.1, 'poster', 0.1],
    ...pillars.slice(0, 4).map(([a, z], k) => ['F', a + 0.04, z - 0.04, 2.6, 3.1, 0.03, k === 1 || k === 2 ? 'orange' : 'white']),
  ],
  pictures: { mirror: [400, 63, mirror], low: [240, 126, panels(5, 2)], high: [240, 188, panels(5, 3)], rise: [540, 529, slope(12, 14.5)], crest: [540, 529, slope(26.5, 14.45)], logo: [250, 270, logo], name: [694, 169, name], recycling: [424, 198, recycling], machine: [150, 162, machine], cash: [90, 184, cash], poster: [120, 80, poster], white: [70, 50, parking('#dfe3e8', '#2b4f7c')], orange: [70, 50, parking('#a8683f', '#f0dccb')] },
  glows: [['A', 10.8, 1.6, 3.6, 3, 2.4, 1.3], ['A', 4, 1.6, 3.2, 3, 2.2, 1], ['F', 7, 1.6, 4, 2.6, 6, 0.8]],
  street: [['clear', 'F', 9.4, 9.1, 1.5, 'tree'], ['mulberry', 'F', 8.7, 4.6, 0.5], ['bush', 'F', 17.5, 8.6, 0.6], ['mulberry', 'Y', 20.5, 2.2, 0.8], ['mulberry', 'Y', 35.5, 2.2, 0.8], ['mulberry', 'Y', 39, 2.2, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_32': { 15257: shop } };
