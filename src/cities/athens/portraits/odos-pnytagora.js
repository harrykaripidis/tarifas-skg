// Πνυταγόρα in Νέος Κόσμος, from the fork with Μενεκράτους and Αγκύλης to Αρισταίου. Measured on Mapillary 520974829632605, 487024159831615, 401944601393902, 146242681242736, 526530408861148, 336608688535716 and 1002343800408166 (February 2022),
// 701725270964976 and 684956516173593 (April 2022), 472486451011148, 1123673605168851, 147062071301149, 614109543642680 and 859027628808600 (July 2022). See src/world/portrait.js for what the numbers are.
// No camera has gone along the middle of the street: the fronts of the two tall houses there are known only from its ends, and the house in the garden only from Μενεκράτους.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [88, 1551];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const at = (list) => list.map(([x, z, sort]) => [x - AT[0], z - AT[1], sort]);
const rect = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
/** Old iron windows of a workshop: small panes, some of them mended. */
function iron(g, x, y, w, h, n, m, seed) {
  const r = dice(seed), a = w / n, b = h / m; rect(g, '#3b4043', x, y, w, h);
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) rect(g, ['#485155', '#535d61', '#3e464a', '#667074'][(r() * 4) | 0], x + i * a + 1, y + j * b + 1, a - 2, b - 2);
}
/** Strokes that nobody can read. */
function scrawl(g, x, y, w, h, col, seed, thick = 2) {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(), g.moveTo(x, y + h / 2);
  for (let k = 1; k <= 9; k++) g.quadraticCurveTo(x + (w * (k - 0.8 + r() * 0.6)) / 9, y + h * r(), x + (w * k) / 9, y + h * (0.2 + 0.6 * r()));
  g.stroke();
}
const star = (g, x, y, r, col) => { for (let k = 0; k < 3; k++) { const a = -Math.PI / 2 + (k * 2 * Math.PI) / 3; (g.fillStyle = col), g.beginPath(), g.moveTo(x + r * Math.cos(a), y + r * Math.sin(a)), g.lineTo(x + r * 0.15 * Math.cos(a + 1.05), y + r * 0.15 * Math.sin(a + 1.05)), g.lineTo(x + r * 0.15 * Math.cos(a - 1.05), y + r * 0.15 * Math.sin(a - 1.05)), g.fill(); } };

/** The long wall of the body shop, 11.2 m wide and 4.1 m high. */
function mural(g, w, h) {
  const m = w / 11.2, X = (u) => u * m, Y = (y) => h - y * m; ground(g, w, h, '#1f8a55'), rect(g, '#d9cda8', 0, 0, w, Y(3.95));
  for (const [a, b, n, s] of [[1.9, 4.35, 9, 3], [4.7, 7.5, 10, 8], [7.85, 10.65, 10, 21]]) iron(g, X(a), Y(3.9), X(b - a), 1.75 * m, n + 3, 5, s);
  rect(g, '#6b5a50', X(0.7), Y(3.6), X(0.6), 0.5 * m);
  (g.strokeStyle = '#e6d94a'), (g.lineWidth = 2), g.strokeRect(X(0.3), Y(1.95), X(6.5), 1.6 * m);
  g.save(), g.translate(X(3.55), Y(1.16)), (g.font = '900 100px sans-serif'), (g.textAlign = 'center'), (g.textBaseline = 'middle'), (g.lineJoin = 'round'), g.scale(X(6) / (g.measureText('maroulis').width || 1), (1.75 * m) / 100); // as broad as the letters are painted there
  (g.strokeStyle = '#222b27'), (g.lineWidth = 17), g.strokeText('maroulis', 0, 0), (g.strokeStyle = '#d3d7de'), (g.lineWidth = 7), g.strokeText('maroulis', 0, 0), (g.fillStyle = '#d3d7de'), g.fillText('maroulis', 0, 0), g.restore();
  rect(g, '#1b4a35', X(6.95), Y(2), X(0.65), 1.85 * m), scrawl(g, X(7), Y(1.8), X(0.55), 0.7 * m, '#d8d43a', 5), scrawl(g, X(7), Y(1.2), X(0.55), 0.7 * m, '#d8d43a', 6);
  const c = (list, col) => { (g.fillStyle = col), g.beginPath(); for (const [u, y] of list) g.lineTo(X(u), Y(y)); g.closePath(), g.fill(); };
  for (const [k, u] of [7.72, 8.02, 8.34, 8.6].entries()) c([[u, 1.75 - 0.12 * (k % 2)], [u + 0.42, 1.9 - 0.1 * k], [u + 0.36, 1.3], [u + 0.46, 0.62], [u + 0.2, 0.32 + 0.1 * (k % 2)], [u - 0.02, 0.7]], ['#e8701c', '#d95a14', '#f0842a', '#dd6417'][k]), scrawl(g, X(u + 0.06), Y(1.5), X(0.3), 0.8 * m, '#6d2a12', 50 + k, 2);
  scrawl(g, X(7.75), Y(2.15), X(1.05), 0.4 * m, '#5b4550', 31, 6), scrawl(g, X(7.8), Y(2.1), X(1), 0.35 * m, '#7c5a4a', 33, 4);
  for (const [y, k] of [[2.18, 17], [1.95, 18], [1.72, 19]]) scrawl(g, X(8.95), Y(y), X(1), 0.24 * m, '#e3d83c', k, 2);
  scrawl(g, X(10.55), Y(1.6), X(0.6), 0.4 * m, '#e8701c', 23, 4), scrawl(g, X(10.55), Y(1.2), X(0.6), 0.5 * m, '#d95a14', 24, 4), scrawl(g, X(10.3), Y(0.5), X(0.7), 0.35 * m, '#e3d83c', 25);
  c([[8.86, 0.55], [8.84, 0.98], [9.05, 1.14], [9.42, 1.24], [9.7, 1.5], [10.02, 1.56], [10.38, 1.48], [10.68, 1.22], [10.8, 1.1], [10.8, 0.72], [10.6, 0.52], [9.1, 0.44]], '#a8902f'), c([[8.9, 1.02], [9.42, 1.22], [10.7, 1.2], [10.78, 1.08], [9.6, 1]], '#cbb455'), c([[9.5, 1.24], [9.74, 1.45], [10, 1.5], [10, 1.24]], '#39423f'), c([[10.05, 1.24], [10.05, 1.5], [10.34, 1.43], [10.56, 1.24]], '#39423f');
  c([[8.95, 0.6], [8.95, 0.88], [9.38, 0.92], [9.42, 0.6]], '#3c381f'), c([[9.42, 0.98], [9.44, 0.86], [9.64, 0.92], [9.62, 1.02]], '#eef0dc');
  for (const [u, r] of [[9.98, 0.3], [10.66, 0.2]]) { const x = X(u), y = Y(0.32 + r); (g.fillStyle = '#1e201d'), g.beginPath(), g.arc(x, y, r * m, 0, 7), g.fill(), (g.strokeStyle = '#d5d8da'), (g.lineWidth = 2.2), g.beginPath(), g.arc(x, y, r * m * 0.72, 0, 7); for (let k = 0; k < 7; k++) g.moveTo(x, y), g.lineTo(x + r * m * 0.72 * Math.cos(k * 0.9), y + r * m * 0.72 * Math.sin(k * 0.9)); g.stroke(); }
  rect(g, 'rgba(60,70,50,.35)', 0, Y(0.12), w, 0.12 * m);
}
function name(g, w, h) {
  ground(g, w, h, '#e4e5e1'), (g.fillStyle = '#5d7352'), g.beginPath(), g.moveTo(w * 0.62, 0), g.lineTo(w, 0), g.lineTo(w, h), g.lineTo(w * 0.36, h), g.fill();
  (g.font = `italic 900 ${h * 0.44}px sans-serif`), (g.textAlign = 'center'), (g.textBaseline = 'middle'), (g.lineWidth = 7), (g.strokeStyle = '#f4f5f2'), g.strokeText('maroulis', w * 0.5, h * 0.42, w * 0.68), (g.fillStyle = '#3f4543'), g.fillText('maroulis', w * 0.5, h * 0.42, w * 0.68);
  says(g, 'B O D Y W O R K S', w * 0.64, h * 0.7, w * 0.36, 'plain', h * 0.11, '#eef0ec'), says(g, 'SINCE 1958', w * 0.16, h * 0.9, w * 0.2, 'plain', h * 0.09, '#59605c');
}
function gate(g, w, h) {
  ground(g, w, h, '#34505c'); const b = w / 2;
  for (const x of [0, b]) { for (let k = 0; k < 7; k++) rect(g, '#8b979a', x + b * (0.1 + 0.115 * k), h * 0.03, b * 0.09, h * 0.17); (g.strokeStyle = '#22363f'), (g.lineWidth = 3), g.strokeRect(x + b * 0.12, h * 0.36, b * 0.34, h * 0.54), g.strokeRect(x + b * 0.54, h * 0.36, b * 0.34, h * 0.54), rect(g, '#22363f', x, h * 0.24, b, 3); }
  rect(g, '#1a2a31', b - 2, 0, 4, h), says(g, 'maroulis', w * 0.28, h * 0.44, w * 0.26, 'plain', h * 0.055, '#e9edec', 900), rect(g, '#e7e8e4', w * 0.2, h * 0.48, w * 0.09, h * 0.12), says(g, 'P', w * 0.245, h * 0.53, w * 0.08, 'plain', h * 0.08, '#2b3437'), rect(g, '#e7e8e4', w * 0.38, h * 0.48, w * 0.08, h * 0.07);
}

const CREAM = 0xf0e6c8, WHITE = 0xf8f5ee, HAND = 0x9a5a3c;
const maroulis = {
  name: 'odos-pnytagora maroulis', at: AT, seed: 18637, levels: 3, gf: 4.8, fh: 3, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.28, WHITE], flats: { rail: 'bars', iron: 0xdcd5c8, cloth: 0xe6e2d6 },
  ring: at([[25.8, 1507.9, 1], [35.2, 1505.3, 1], [38.7, 1518.1, 0], [28.7, 1521.7, 0]]),
  frames: { A: { wall: 0 }, P: { wall: 1 } },
  storeys: { 0: [[9.75, 'flats']], 1: [[13.27, 'flats']] },
  plain: [['A', 0, null, -0.8, 4.8, 0, 0xf4eddb], ['P', 0, null, -0.8, 4.8, 0, 0xf0e6c6]],
  panes: [['P', 0.75, 1.65, 0, 2.3, 0.05, DOOR]],
  boxes: [
    ['A', 0, 9.7, 3.5, 3.62, 0, 0.16, 0xe3dac2], ['P', 0.1, 1.95, 2.55, 2.7, 0, 0.9, 0xcac5b9], ['P', 1.9, 2.02, -0.4, 4.5, 0, 0.12, 0xdedbd2], ['A', 9.55, 9.68, -0.4, 4.5, 0, 0.12, 0xdedbd2],
    ['P', 0, 14.7, 10.8, 11.06, 0, 1.45, WHITE], ['A', 0, 9.75, 10.8, 11.04, 0, 1.45, WHITE],
    ...[1, 2].flatMap((k) => [['P', 0, 13.2, 5.78 + 3 * (k - 1), 5.86 + 3 * (k - 1), 1.18, 1.3, HAND]]),
  ],
  cloths: [['P', 0.4, 4.6, 7.6, 1.5, 0.45, 0xe9e6dc], ['P', 4.7, 8.7, 7.6, 1.5, 0.5, 0xe4e0d4], ['P', 8.8, 13, 7.6, 1.5, 0.4, 0xebe8df]],
  boards: [['P', 2.05, 13.25, 0, 4.1, 0.05, 'mural'], ['A', 2.7, 6.75, 3.68, 4.75, 0.25, 'name', 0.1], ['A', 2.55, 7.1, 0, 3.48, 0.06, 'gate'], ['A', 0.35, 2.4, 3.66, 4.4, 0.05, 'panes'], ['A', 0.35, 2.4, 2.75, 3.46, 0.05, 'panes'], ['A', 7.3, 9.4, 3.66, 4.4, 0.05, 'panes'], ['A', 7.3, 9.4, 2.75, 3.46, 0.05, 'panes'], ['A', 0.1, 0.62, 2.1, 2.5, 0.05, 'plate']],
  pictures: { mural: [694, 254, mural], name: [405, 107, name], gate: [364, 278, gate], panes: [150, 54, (g, w, h) => iron(g, 0, 0, w, h, 8, 1, 6)], plate: [62, 48, (g, w, h) => { ground(g, w, h, '#24489a'), rect(g, '#dfe5ef', 8, 13, w - 16, 5), rect(g, '#dfe5ef', 8, 28, w - 24, 4); }] },
};

const brick = (g, x, y, w, h, seed, tones = ['#c2a273', '#b8976a', '#ccae80', '#ad8a5f']) => { const r = dice(seed); rect(g, '#a58d6b', x, y, w, h); for (let j = 0; j * 4 < h; j++) for (let i = -1; i * 11 < w; i++) (g.fillStyle = tones[(r() * 4) | 0]), g.fillRect(Math.max(x, x + i * 11 + (j % 2) * 5), y + j * 4, 10, 3); };
/** The shop floor over its basement, 19 m wide, from 0.9 m under the pavement of the entrance to the foot of the sign. */
function shop(g, w, h) {
  const m = w / 19, X = (u) => u * m, Y = (y) => h - (y + 0.4) * m; brick(g, 0, 0, w, h, 9);
  for (const [a, b, y0, y1] of [[7, 9.1, 1.9, 4.6], [9.6, 13.2, 1.9, 4.7], [14, 18.2, 2.3, 4.8]]) {
    rect(g, '#1c1e22', X(a) - 2, Y(y1) - 2, X(b - a) + 4, (y1 - y0) * m + 4), shade(g, X(a), Y(y1), X(b - a), (y1 - y0) * m, '#515b62', '#1e2328');
    for (let x = X(a) + 1; x < X(b); x += 4) rect(g, 'rgba(205,212,212,.12)', x, Y(y1), 1.6, (y1 - y0) * m);
    rect(g, 'rgba(225,232,234,.2)', X(a + (b - a) * 0.45), Y(y1), X((b - a) * 0.28), (y1 - y0) * m);
  }
  brick(g, X(13.25), Y(4.9), X(0.7), 5.4 * m, 4, ['#b0623f', '#a55a3a', '#bd7049', '#98502f']);
  rect(g, '#34302f', X(9.6), Y(1.2), X(3.6), 1.6 * m), rect(g, '#2b2d33', X(14), Y(1.8), X(4.5), 2.2 * m);
  for (let k = 0; k <= 9; k++) rect(g, '#4a4644', X(9.6 + 0.4 * k), Y(1.2), 2, 1.6 * m), rect(g, '#3d4048', X(14 + 0.5 * k), Y(1.8), 2, 2.2 * m);
  rect(g, '#e4e4e0', X(16), Y(1), X(0.35), 0.45 * m), rect(g, '#b9382f', X(16.08), Y(0.94), X(0.19), 0.19 * m);
  scrawl(g, X(7), Y(1.7), X(2), 0.4 * m, '#4b3c30', 41), scrawl(g, X(10), Y(1.68), X(1.4), 0.35 * m, '#4b3c30', 47);
}
const wing = (g, w, h) => brick(g, 0, 0, w, h, 77, ['#d9bd85', '#d0b279', '#dfc68f', '#c9aa70']);
/** Mirror glass, seven panes wide. */
function curtain(g, w, h) {
  const r = dice(12); shade(g, 0, 0, w, h, '#6f93bd', '#225a96');
  for (let i = 0; i < 7; i++) for (let j = 0; j < 9; j++) rect(g, r() > 0.5 ? `rgba(215,228,240,${0.05 + 0.13 * r()})` : `rgba(20,40,75,${0.04 + 0.14 * r()})`, (i * w) / 7, (j * h) / 9, w / 7, h / 9);
  for (let i = 0; i <= 7; i++) rect(g, '#343d49', (i * w) / 7 - 1.5, 0, 3, h); for (let j = 0; j <= 9; j++) rect(g, '#3d4754', 0, (j * h) / 9 - 1.5, w, 3);
}
const ribs = (g, w, h, a = '#3d4351', b = '#2c313c') => { ground(g, w, h, a); for (let x = 0; x < w; x += 15) rect(g, b, x, 0, 3, h); };
function words(g, w, h) {
  ribs(g, w, h); (g.font = `900 ${h * 0.62}px serif`), (g.textAlign = 'center'), (g.textBaseline = 'middle'), (g.lineJoin = 'round');
  for (const [t, x, wide] of [['ΜΠΑΡΚΑΣ', 0.165, 0.31], ['ΕΙΔΗ', 0.45, 0.14], ['ΣΥΣΚΕΥΑΣΙΑΣ', 0.77, 0.44]]) (g.strokeStyle = '#b9c8d4'), (g.lineWidth = 4), g.strokeText(t, w * x, h * 0.54, w * wide), (g.fillStyle = '#1767ab'), g.fillText(t, w * x, h * 0.54, w * wide);
}
const em = (g, x, y, s) => { (g.strokeStyle = '#232a63'), (g.lineWidth = s * 0.11), (g.lineCap = 'round'), g.beginPath(), g.moveTo(x - s * 0.75, y + s * 0.42), g.quadraticCurveTo(x - s * 0.2, y - s * 0.2, x - s * 0.02, y - s * 0.55), g.lineTo(x - s * 0.1, y + s * 0.35), g.quadraticCurveTo(x + s * 0.3, y - s * 0.3, x + s * 0.55, y - s * 0.5), g.lineTo(x + s * 0.42, y + s * 0.3), g.quadraticCurveTo(x + s * 0.6, y + s * 0.45, x + s * 0.8, y + s * 0.2), g.stroke(); };
function oval(g, w, h) { ribs(g, w, h); (g.fillStyle = '#8d949c'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.49, h * 0.48, 0, 0, 7), g.fill(), (g.fillStyle = '#eceef0'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.465, h * 0.44, 0, 0, 7), g.fill(), (g.strokeStyle = '#2c3470'), (g.lineWidth = 2.5), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.42, h * 0.38, 0, 0, 7), g.stroke(), em(g, w / 2, h / 2, h * 0.38); }
function pylon(g, w, h) { ground(g, w, h, '#dfe1e3'), em(g, w * 0.5, h * 0.2, w * 0.24), says(g, 'ΜΠΑΡΚΑΣ', w * 0.5, h * 0.42, w * 0.86, 'slab', h * 0.14, '#4a4f58'), rect(g, '#c98a6a', w * 0.12, h * 0.6, w * 0.76, 4); for (const y of [0.74, 0.82, 0.9]) rect(g, '#6c7280', w * 0.14, h * y, w * 0.72, 4); }

const BRICK = 0xc7a877, FRAME = 0x2f343f;
const barkas = {
  name: 'odos-pnytagora barkas', at: AT, seed: 18636, levels: 4, gf: 6.2, fh: 3.5, back: 0, first: 9, paint: 0xc9c1ae, slab: [0.1, BRICK],
  ring: at([[38.7, 1518.1, 1], [44.5, 1536.3, 2], [26.9, 1537.9, 2], [26.5, 1535.6, 2], [23.9, 1535.8, 2], [21.1, 1525.1, 2], [28.7, 1521.7, 0]]),
  frames: { P: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[19.1, 'blind']], 1: [[17.67, 'blind']] },
  plain: [['P', 0, null, -0.8, 6.2, 0, BRICK], ['E', 0, null, -0.8, 6.2, 0, 0xbfb7a4]],
  panes: [['P', 2.6, 5.8, 0.75, 3.7, 0.07, SHOP, SMALL], ...[0, 1, 2].flatMap((k) => [['P', 0.9, 4.95, 6.5 + 3.1 * k, 8.2 + 3.1 * k, 0.07, BIG, OFFICE, 2, k + 1], ['P', 13.2, 18.4, 6.5 + 3.1 * k, 8.2 + 3.1 * k, 0.07, BIG, OFFICE, 2, k + 1]])],
  boxes: [
    ['P', 1.2, 18.9, 4.9, 6.2, 0, 1, FRAME], ['P', 13.9, 19, 1.85, 2.02, 0.05, 0.9, 0xb5b0a4], ['P', 1.9, 6.6, -0.6, 0.35, 0, 1.2, 0xaaa59a], ['P', 2.2, 6.3, 0.35, 0.7, 0, 0.7, 0xb3aea3],
    ['P', 5.25, 5.55, 6.2, 16.9, 0, 0.16, 0xcdb27f], ['P', 12.55, 12.85, 6.2, 16.9, 0, 0.16, 0xcdb27f], ['P', 0, 19.1, 16.7, 16.95, -0.2, 0.12, 0xb9a47c], ['P', 0, 0.3, 6.2, 16.7, 0, 0.1, 0xe3ddcf],
    ['P', -2.3, -2.15, -0.4, 3.9, 0.35, 0.55, FRAME], ['P', -0.3, -0.15, -0.4, 3.9, 0.35, 0.55, FRAME], ['P', -2.45, 0, 3.9, 4.1, 0.25, 0.7, FRAME], ['P', -2.15, -0.3, 1.5, 3.9, 0.4, 0.5, 0x8a8f96],
  ],
  boards: [['P', 0.02, 19.02, -0.4, 4.9, 0.04, 'shop'], ['P', 5, 18.8, 4.92, 6.18, 1.04, 'words', 0.05], ['P', 1.25, 4.2, 4.85, 6.35, 1.07, 'oval', 0.3], ['P', -2.13, -0.32, 1.55, 3.88, 0.53, 'pylon', 0.12],
    ['P', 0.32, 5.24, 6.22, 16.68, 0.03, 'wing'], ['P', 12.86, 19.05, 6.22, 16.68, 0.03, 'wing'], ['P', 5.56, 12.54, 6.22, 16.66, 0.08, 'glass'], ['P', 0.9, 4.95, 15.5, 16.4, 0.07, 'strip'], ['P', 13.2, 18.4, 15.5, 16.4, 0.07, 'strip'], ['P', 14.05, 14.5, 0.2, 1.8, 0.75, 'siotis']],
  pictures: { shop: [684, 191, shop], words: [690, 63, words], oval: [236, 120, oval], pylon: [145, 186, pylon], wing: [148, 314, wing], glass: [210, 314, curtain], strip: [150, 33, (g, w, h) => { shade(g, 0, 0, w, h, '#8a9fb3', '#4d6a86'); for (let k = 0; k <= 5; k++) rect(g, '#39424c', (k * w) / 5 - 1.5, 0, 3, h); }],
    siotis: [45, 160, (g, w, h) => { ground(g, w, h, '#cfd3d4'), g.translate(w / 2, h / 2), g.rotate(-Math.PI / 2), says(g, 'SIOTIS', 0, 2, h * 0.86, 'plain', w * 0.66, '#2c3336', 900); }] },
  glows: [['P', 4.2, 1.6, 2.6, 2.2, 2, 1.6]],
};

// The house stands behind a fence and high pines; what one sees of it is the plain wall on Μενεκράτους.
const villa = {
  name: 'odos-pnytagora villa', at: AT, seed: 12352, levels: 3, gf: 3.6, fh: 3.1, back: 0, first: 9, paint: 0xd3d0c6, slab: [0.16, 0xc9c5ba], worn: 0.4,
  ring: at([[62, 1536.1, 1], [64.5, 1539, 2], [66, 1537.2, 1], [71.8, 1543.4, 2], [66.7, 1548.1, 1], [59, 1550.4, 1], [55.5, 1538.5, 1]]),
  frames: { M: { wall: 5 }, N: { wall: 6 }, G: { wall: 0 }, P: { wall: 2 }, R: { wall: 4 } },
  storeys: { 5: [[12.4, 'blind']], 6: [[6.93, 'blind']], 0: [[3.83, 'blind']], 2: [[8.49, 'blind']], 4: [[8.04, 'blind']] },
  plain: ['M', 'N', 'G', 'P', 'R'].map((f) => [f, 0, null, -0.8, 3.6, 0, 0xcbc8bd]),
  panes: [...[0, 1, 2].flatMap((k) => [[2, 3.2], [6, 7.2], [9.6, 10.8]].map(([a, z]) => ['M', a, z, 1.1 + 3.3 * k, 2.6 + 3.3 * k, 0.04, WINDOW, 0, 1, k])), ...[1, 2].flatMap((k) => [['P', 1.2, 2.6, 1.1 + 3.3 * k, 2.6 + 3.3 * k, 0.04, WINDOW, 0, 1, k], ['P', 5.4, 6.8, 1.1 + 3.3 * k, 2.6 + 3.3 * k, 0.04, WINDOW, 0, 1, k], ['N', 2.6, 4, 1.1 + 3.3 * k, 2.6 + 3.3 * k, 0.04, WINDOW, 0, 1, k]])],
  boxes: [['M', -5.2, 12.4, -0.8, 0.85, 1.3, 1.55, 0xb3a996], ['P', 0, 13.5, -0.8, 0.85, 1.3, 1.55, 0xb3a996], ['N', -1.4, 8, -0.8, 0.85, 4.95, 5.2, 0xb3a996], ['M', 0, 12.4, 9.8, 9.98, 0, 0.18, 0xc9c5ba]],
  rails: [['M', -5.2, 12.4, 0.85, 1.35, 1.42, 'bars', 0x35332f], ['P', 0, 13.5, 0.85, 1.35, 1.42, 'bars', 0x35332f], ['N', -1.4, 8, 0.85, 1.35, 5.07, 'bars', 0x35332f]],
  hedges: [['M', -4.6, 3.4, 0.7, 1.3], ['N', -0.8, 7.4, 4.2, 1.2]],
  boards: [], pictures: {},
  street: [['clear', 'N', 3, 7, 5], ['pine', 'N', 6, 3.6, 1.2], ['pine', 'N', 1.4, 2.6, 1.35], ['pine', 'M', 1.6, 0.7, 1.15], ['thicket', 'N', 3.8, 3, 1.2], ['thicket', 'M', 4, 0.7, 1], ['cypress', 'N', -0.4, 3.8, 1.3], ['bush', 'N', 3, 6.2, 1.2], ['bush', 'N', 5, 6.4, 1]],
};

const DARK = '#17191b';
/** The open workshop: lifts and tools in the dark, and a cloth with the star. */
function garage(g, w, h) {
  shade(g, 0, 0, w, h, '#24272a', DARK); const r = dice(8); for (let k = 0; k < 26; k++) rect(g, ['#3a3f42', '#4b4640', '#2f4652', '#54504a'][k % 4], w * r(), h * (0.45 + 0.3 * r()), 14, 12);
  rect(g, '#c9c5b8', w * 0.62, h * 0.12, w * 0.3, h * 0.4), rect(g, '#15171a', w * 0.68, h * 0.16, w * 0.17, h * 0.32), (g.strokeStyle = '#cfd4d8'), (g.lineWidth = 2.5), g.beginPath(), g.arc(w * 0.765, h * 0.32, w * 0.06, 0, 7), g.stroke(), star(g, w * 0.765, h * 0.32, w * 0.06, '#cfd4d8');
  rect(g, '#2b3c86', w * 0.36, 0, w * 0.035, h), rect(g, '#d8dcd6', w * 0.12, h * 0.05, w * 0.18, 4), rect(g, '#d8dcd6', w * 0.42, h * 0.07, w * 0.15, 4);
}
function canopy(g, w, h) {
  ground(g, w, h, '#b9b6ad'), rect(g, '#a49f94', 0, h * 0.93, w, h * 0.07);
  (g.fillStyle = '#eceae3'), g.beginPath(), g.moveTo(w * 0.14, h), g.lineTo(w * 0.14, h * 0.62), g.quadraticCurveTo(w * 0.32, h * 0.5, w * 0.36, h * 0.2), g.quadraticCurveTo(w * 0.5, -h * 0.06, w * 0.7, h * 0.22), g.quadraticCurveTo(w * 0.76, h * 0.55, w * 0.88, h * 0.62), g.lineTo(w * 0.88, h), g.fill();
  (g.strokeStyle = '#1d1f22'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.2, h * 0.6), g.quadraticCurveTo(w * 0.33, h * 0.5, w * 0.38, h * 0.26), g.quadraticCurveTo(w * 0.52, h * 0.02, w * 0.68, h * 0.27), g.quadraticCurveTo(w * 0.74, h * 0.52, w * 0.86, h * 0.58), g.stroke();
  for (const x of [0.01, 0.87]) { rect(g, '#c3262c', w * x, h * 0.66, w * 0.12, h * 0.32); for (const y of [0.76, 0.88]) rect(g, '#f0dcd8', w * (x + 0.02), h * y, w * 0.08, 4); for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) rect(g, '#1d1f22', w * (x + 0.005) + i * 9, h * 0.4 + j * 9, 9, 9); }
  says(g, 'Auto Service', w * 0.53, h * 0.3, w * 0.24, 'brush', h * 0.17, '#33363a'), says(g, 'Διαγνωστικό Κέντρο', w * 0.52, h * 0.52, w * 0.32, 'slab', h * 0.17, '#33363a'), says(g, 'Κανακόπουλος -', w * 0.42, h * 0.8, w * 0.42, 'slab', h * 0.25, '#25282b');
  scrawl(g, w * 0.66, h * 0.7, w * 0.17, h * 0.2, '#25282b', 14, 4); // the second name cannot be read for certain
}
const vault = (g, w, h) => { ground(g, w, h, '#8f8b82'), (g.fillStyle = '#e6e5df'), g.beginPath(), g.moveTo(w * 0.12, h), g.quadraticCurveTo(w * 0.5, -h * 0.75, w * 0.88, h), g.fill(), says(g, 'SERVICE', w * 0.5, h * 0.66, w * 0.6, 'slab', h * 0.44, '#33363a'); };
function brakes(g, w, h) { ground(g, w, h, '#a9cbe0'), says(g, 'SERVICE ΦΡΕΝΩΝ', w * 0.42, h * 0.32, w * 0.76, 'plain', h * 0.36, '#2f66a8', 900), rect(g, '#5a7f9d', w * 0.06, h * 0.66, w * 0.6, 5); (g.strokeStyle = '#4b5a66'), (g.lineWidth = 6), g.beginPath(), g.arc(w * 0.9, h * 0.5, h * 0.28, 0, 7), g.stroke(); }
const disc = (g, w, h) => { ground(g, w, h, '#c3ccd3'); star(g, w / 2, h / 2, w * 0.56, '#2c4560'); };
/** Iron windows over a grille, as the workshop has them on Αρισταίου. */
function works(g, w, h) { iron(g, 0, 0, w, h * 0.47, 6, 2, 19); rect(g, '#d6ccb6', 0, h * 0.47, w, h * 0.12), rect(g, '#3f3b34', 0, h * 0.59, w, h * 0.41); for (let x = 2; x < w; x += 11) rect(g, '#b5af9f', x, h * 0.59, 3, h * 0.41); }
const tags = (g, w, h) => { ground(g, w, h, '#d2c8b1'), scrawl(g, 4, 6, w - 8, h - 12, '#5f5a50', 91, 3); };

const PLASTER = 0xf0ead9, SHADE = 0xe6dcc4, RED = 0x9c2b2a, POST = 0x5b6166;
const Y = 3.35, disk = Array.from({ length: 16 }, (_, k) => { const a = (k - 7.5) / 8, half = Math.sqrt(1 - a * a) * 0.95; return ['G', 7.3 - half, 7.3 + half, 6.35 + a * 0.95 - 0.06, 6.35 + a * 0.95 + 0.06, 2.35, 2.6, 0xc3ccd3]; });
const mercedes = {
  name: 'odos-pnytagora garage', at: AT, seed: 12338, levels: 6, gf: 4.8, fh: 2.9, back: 1, first: 1, sun: true, paint: PLASTER, slab: [0.26, 0xe9e5da], flats: { rail: 'glass', iron: 0x8c8b84, cloth: 0xddd4be },
  // the map gives the yard to this house as well: the house ends at the yard, where the workshop has its awnings
  ring: at([[93.7, 1600.1, 2], [102.8, 1596.6, 2], [109, 1597.4, 2], [122.1, 1594.8, 1], [120.1, 1600.1, 1], [95.5, 1607.5, 0]]),
  frames: { S: { wall: 4 }, G: { wall: 3 }, H: { wall: 2 } },
  storeys: { 4: [[25.69, 'flats']], 3: [[5.66, 'flats']], 2: [[2.6, 'flats'], [13.36, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.8, 0, SHADE], ['G', 0, null, -0.8, 4.8, 0, SHADE], ['H', 0, null, -0.8, 4.8, 0, 0xc9c2b2]],
  panes: [['S', 0.4, 3.3, 0.6, 3.2, 0.05, BIG, OFFICE], ['S', 3.8, 6.3, 0.3, 3.2, 0.05, BIG, OFFICE], ['S', 6.7, 8.4, 0, 2.8, 0.05, DOOR], ['S', 9.7, 12.1, 1.9, 2.9, 0.05, WINDOW, SMALL], ['S', 12.8, 15.1, 2.3, 3.1, 0.05, WINDOW, SMALL], ['S', 23.6, 25.3, 3.1, 4.2, 0.05, WINDOW, SMALL], ['G', 1.1, 5.2, 3.55, 4.45, 0.05, BIG, OFFICE, 3]],
  boxes: [
    ['G', 0.9, 7.9, Y, Y + 0.14, 0, 3, 0xd8d5ca], ['G', 0.9, 7.9, Y - 0.25, Y + 0.05, 2.9, 3, 0xc9c6bb],
    ['G', 7.24, 7.4, -0.8, 5.5, 2.4, 2.55, 0xaab0b4], ['G', 0.95, 1.05, -0.8, Y, 2.8, 2.9, POST], ...disk,
    ['G', 8.2, 10.6, Y - 0.05, Y + 0.09, -1.4, 1.4, 0x9a968c], ['G', 8.25, 8.35, -0.8, Y, 1.25, 1.35, POST], ['G', 10.45, 10.55, -0.8, Y, 1.25, 1.35, POST], ['G', 10.45, 10.55, -0.8, Y, -1.35, -1.25, POST],
    ['G', 7.6, 7.85, -0.8, 1.1, 1.25, 1.5, RED], ['G', 7.8, 10.6, 0.95, 1.03, 1.3, 1.38, RED], ['G', 7.8, 10.6, 0.4, 0.48, 1.3, 1.38, RED], ['G', 7.8, 10.7, -0.8, 0.12, 1.2, 1.5, 0xb1aa9c],
    ['S', 8.55, 8.75, -0.4, 3.4, 0, 0.15, 0xe0d8c4], ['S', 15.7, 15.95, -0.4, 4.7, 0, 0.06, 0xe0d8c4],
  ],
  boards: [['G', 0.55, 5.4, 0, 3.3, 0.06, 'garage', 0.04], ['G', 1, 7.85, Y - 0.1, Y + 1.15, 3.04, 'canopy', 0.2], ['G', 8.2, 10.6, Y + 0.05, Y + 0.85, 1.44, 'vault', 0.12], ['G', 6.65, 7.95, 5.7, 7, 2.64, 'disc', 0.1], ['G', 5.7, 7.2, 4.52, 5.12, 1.5, 'brakes', 0.05],
    ['S', 16.1, 19.4, 1, 4.1, 0.05, 'works'], ['S', 20.2, 23.3, 1, 4.1, 0.05, 'works'], ['S', 12.9, 15.4, 1, 1.9, 0.05, 'tags'], ['H', 9.2, 12.8, 1.6, 3.6, 0.05, 'works']],
  pictures: { garage: [340, 231, garage], canopy: [690, 126, canopy], vault: [240, 80, vault], disc: [150, 150, disc], brakes: [200, 80, brakes], works: [215, 202, works], tags: [150, 54, tags] },
  glows: [['G', 3, 1.5, 3.2, 2.4, 2.3, 1.9]],
};

const BONE = 0xe8e4da;
/** The raised frames on the wall without windows. */
const relief = (f, a, z, from, n, step) => Array.from({ length: n }, (_, k) => from + step * k).flatMap((y) => [[f, a, z, y, y + 0.07, 0, 0.05, 0xf3f0e8], [f, z - 0.07, z, y + 0.07, y + step - 0.75, 0, 0.05, 0xf3f0e8], [f, a, z, y + step - 0.75, y + step - 0.68, 0, 0.05, 0xf3f0e8]]);
const tall = {
  name: 'odos-pnytagora tall', at: AT, seed: 12335, levels: 8, gf: 3.4, fh: 2.9, back: 0, first: 1, paint: BONE, slab: [0.24, 0xf0ede5], flats: { rail: 'wall', iron: 0xefece4, cloth: 0xcfd2cf },
  ring: at([[102, 1593.9, 2], [97.1, 1594.9, 0], [95, 1589.2, 0], [105.7, 1582.4, 0], [110.2, 1578.2, 1], [118.8, 1589, 2]]),
  frames: { P: { wall: 4 }, B: { wall: 5 } },
  storeys: { 4: [[13.81, 'flats']], 5: [[17.5, 'blind']] },
  plain: [['P', 0, null, -0.8, 3.4, 0, 0xcfcabd], ['B', 0, null, -0.8, 3.4, 0, 0xd2cdc0]],
  panes: [['P', 1, 4.6, 0.4, 2.7, 0.05, BIG, OFFICE], ['P', 5.6, 7.2, 0, 2.5, 0.05, DOOR], ['P', 8.4, 12.6, 0.4, 2.7, 0.05, BIG, OFFICE]],
  boxes: [...relief('B', 11.6, 14.2, 5.2, 6, 2.9), ['B', 16.4, 17.2, 23.7, 25.4, -0.6, 0.06, 0xdedad0], ['P', 0.3, 5.2, -0.8, 0.95, 2.2, 2.42, 0xdedbd2], ['P', 7.6, 13.6, -0.8, 0.95, 2.2, 2.42, 0xdedbd2]],
  hedges: [['P', 0.6, 5, 1.7, 0.9], ['P', 8, 13.2, 1.7, 0.9]],
  boards: [], pictures: {},
};
const row = {
  name: 'odos-pnytagora row', at: AT, seed: 12334, levels: 8, gf: 3.4, fh: 2.9, back: 0, first: 1, paint: 0xe2ded4, slab: [0.24, 0xefece4], flats: { rail: 'glass', iron: 0x9dbcbd, cloth: false },
  ring: at([[105.7, 1582.4, 0], [97, 1587.9, 2], [93.1, 1576.4, 0], [97.3, 1573.5, 0], [101.6, 1569.5, 1], [110.2, 1578.2, 0]]),
  frames: { P: { wall: 4 } },
  storeys: { 4: [[12.23, 'flats']] },
  plain: [['P', 0, null, -0.8, 3.4, 0, 0xc6c1b4]],
  panes: [['P', 0.8, 4.4, 0.4, 2.7, 0.05, BIG, OFFICE], ['P', 5.2, 6.8, 0, 2.5, 0.05, DOOR], ['P', 7.6, 11.4, 0.4, 2.7, 0.05, BIG, OFFICE]],
  hedges: [['P', 0.6, 4.6, 1.7, 0.8], ['P', 7.4, 11.6, 1.7, 0.8]],
  boards: [], pictures: {},
};

/** An opening of a covered balcony: the yellow wall and a door in its shade. */
function loggia(g, w, h) { shade(g, 0, 0, w, h, '#8f7f58', '#c9b680'), rect(g, 'rgba(40,34,28,.55)', 0, 0, w, h * 0.16), rect(g, 'rgba(40,34,28,.35)', 0, 0, w * 0.14, h), rect(g, '#4b4f50', w * 0.45, h * 0.3, w * 0.3, h * 0.7), rect(g, '#d9d6cb', w * 0.45, h * 0.3, w * 0.3, 4), rect(g, '#d9d6cb', w * 0.59, h * 0.3, 4, h * 0.7); }
function pilotis(g, w, h) { shade(g, 0, 0, w, h, '#2a2a28', '#4b463c'); for (const x of [0.17, 0.34, 0.62, 0.8]) rect(g, '#5d574a', w * x, h * 0.1, w * 0.035, h * 0.8); for (let k = 0; k < 30; k++) rect(g, '#8f918c', w * (0.52 + 0.015 * k), h * 0.62, 1.5, h * 0.3); rect(g, '#8f918c', w * 0.52, h * 0.6, w * 0.46, 3); }
const LIGHT = 0xe9e7e2, PINK = 0xc98a84, YELLOW = 0xe6d9ae, STEEL = 0xb4b2aa, H3 = [3.4, 6.4, 9.4];
const bays = [[0.35, 2.35], [4.35, 5.7], [5.95, 7.8]];
const flats = {
  name: 'odos-pnytagora flats', at: AT, seed: 13067, levels: 7, gf: 3.4, fh: 3, back: 1, first: 1, sun: true, paint: YELLOW, slab: [0.26, LIGHT], flats: { rail: 'bars', iron: STEEL, cloth: 0xe3dfd4 },
  ring: at([[114.2, 1611.1, 1], [121.3, 1609.4, 2], [122.2, 1611.4, 1], [128.1, 1609.8, 2], [128.6, 1607.4, 1], [136.6, 1608.7, 1], [140.7, 1610.8, 1], [143.3, 1614, 2], [145.1, 1613.7, 1], [148.6, 1617.6, 2], [132.1, 1622.9, 2], [129.9, 1617.1, 2], [117.3, 1621.1, 0]]),
  frames: { W: { wall: 0 }, D: { wall: 2 }, Q: { wall: 4 }, I: { wall: 5 }, J: { wall: 6 }, K: { wall: 8 } },
  storeys: { 0: [[7.3, 'flats', { rail: 'wall', iron: LIGHT }]], 2: [[6.11, 'flats']], 4: [[8.1, 'blind']], 5: [[4.61, 'flats']], 6: [[4.12, 'flats']], 8: [[5.24, 'flats']] },
  plain: [['W', 0, null, -0.8, 3.4, 0, 0xcfc39d], ['D', 0, null, -0.8, 3.4, 0, 0xd9cda6], ['Q', 0, null, -0.8, 3.4, 0, 0xcbbf9b], ['I', 0, null, -0.8, 3.4, 0, 0xd6caa3], ['J', 0, null, -0.8, 3.4, 0, 0xd6caa3], ['K', 0, null, -0.8, 3.4, 0, 0xd6caa3]],
  panes: [['D', 2.2, 4.4, 0, 2.6, 0.05, BIG, OFFICE], ['I', 0.8, 3.4, 0.9, 2.6, 0.05, WINDOW], ['J', 0.8, 3.2, 0.9, 2.6, 0.05, WINDOW], ['K', 1, 3.6, 0.9, 2.6, 0.05, WINDOW], ...[1, 2].map((k) => ['Q', 2.95, 3.85, 4.4 + 3 * k, 5.5 + 3 * k, 1.13, WINDOW, 0, 1, k + 1]), ...[0, 1].flatMap((k) => [['Q', 1, 3.2, 12.6 + 3 * k, 14.9 + 3 * k, 0.04, WINDOW, 0, 1, k + 4], ['Q', 4.8, 7.2, 12.6 + 3 * k, 14.9 + 3 * k, 0.04, WINDOW, 0, 1, k + 4]])],
  boxes: [
    ['Q', 0, 2.55, 3.3, 12.5, 0, 1.1, LIGHT], ['Q', 2.55, 4.1, 3.3, 12.5, 0, 1, PINK], ['Q', 4.1, 8.08, 3.3, 12.5, 0, 1.1, LIGHT],
    ...[0.1, 3.9, 7.6].map((u) => ['Q', u, u + 0.4, -0.8, 3.3, 0.5, 0.9, 0xd8cda8]),
    ['Q', 0, 8.08, 15.3, 15.52, 0, 1.2, LIGHT], ['Q', 0, 8.08, 18.3, 18.52, 0, 1.2, LIGHT],
    ['D', 0.3, 2, -0.8, 0.7, 0.9, 1.15, LIGHT], ['D', 4.5, 5.9, -0.8, 0.7, 0.9, 1.15, LIGHT], ...[2.05, 4.1].flatMap((u) => [['D', u, u + 0.35, -0.8, 1.75, 0.85, 1.2, 0xddd2ae], ['D', u + 0.04, u + 0.31, 1.75, 2.03, 0.89, 1.16, 0xf3f1ea]]),
    ['I', 0, 4.6, -0.8, 1.2, 1.3, 1.6, 0xa8a59b], ['J', 0, 4.1, -0.8, 1.2, 1.3, 1.6, 0xa8a59b],
  ],
  rails: [['Q', 0, 8.08, 12.5, 0.95, 1.05, 'bars', STEEL], ['Q', 0, 8.08, 15.52, 0.95, 1.12, 'bars', STEEL], ['Q', 0, 8.08, 18.52, 0.95, 1.12, 'bars', STEEL], ['D', 0.3, 2, 0.7, 0.7, 1.02, 'bars', STEEL], ['D', 4.5, 5.9, 0.7, 0.7, 1.02, 'bars', STEEL], ['I', 0, 4.6, 1.2, 0.95, 1.45, 'bars', 0x7f8a90], ['J', 0, 4.1, 1.2, 0.95, 1.45, 'bars', 0x7f8a90]],
  cloths: [['D', 0.4, 5.8, 9, 1.4, 0.7, 0xe6e2d8], ['D', 0.4, 5.8, 12, 1.4, 0.4, 0xdedacf]],
  hedges: [['W', 0.6, 6.8, 0.9, 1.1], ['D', 0.5, 1.9, 0.5, 0.9], ['I', 0.4, 4.4, 0.8, 1.6], ['J', 0.4, 3.9, 0.8, 1.5]],
  boards: [['Q', 0.55, 3.85, 0, 3.2, 0.05, 'pilotis'], ['Q', 4.35, 7.55, 0, 3.2, 0.05, 'pilotis'], ...H3.flatMap((y) => bays.map(([a, z]) => ['Q', a, z, y + 1, y + 2.55, 1.13, 'loggia']))],
  pictures: { loggia: [130, 100, loggia], pilotis: [230, 220, pilotis] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_33': { 18637: maroulis, 18636: barkas, 12352: villa, 12338: mercedes, 12335: tall, 12334: row, 13067: flats } };
