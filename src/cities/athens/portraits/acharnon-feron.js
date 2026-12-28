// Αχαρνών with Φερών. Measured on Mapillary 2832029687096061, 1914827528717308, 509914620628495 (Happy Buy, delicatessen), 1065674264027934, 282832540723909 (laundry), 676009966957314 (Kawasaki),
// 360312042822551, 161699832905840 (pink house) and 1133752313840836, all March and April 2022.
// The map lets two houses reach 2 to 4 m into the side streets: where two photos from different places agree on it, the ring is drawn back to what they show.
import { BIG, CLOTHES, DOOR, OFFICE, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-685, -1907];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const roller = (col, dark, more) => (g, w, h) => { ground(g, w, h, col); for (let y = 3; y < h; y += 7) box(g, dark, 0, y, w, 2.5); if (more) more(g, w, h); };
const scribble = (g, x, y, size, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = size * 0.07), g.beginPath(), g.moveTo(x, y); for (let k = 0; k < 7; k++) g.quadraticCurveTo(x + size * r(), y + size * (r() - 0.5), x + size * (0.2 + 0.13 * k), y + size * (r() - 0.5)); g.stroke(); };
const lattice = (g, w, h, col, step) => { (g.strokeStyle = col), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += step) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); };
const lie = (n, colours, seed, y0, y1, a, b) => (g, w, h) => { const r = dice(seed); for (let k = 0; k < n; k++) box(g, colours[k % colours.length], w * r() * 0.94, h * (y0 + (y1 - y0) * r()), a * (0.6 + r()), b * (0.6 + r())); };

function shoes(g, w, h) {
  ground(g, w, h, '#1a1c1f'); const r = dice(5);
  for (let row = 0; row < 8; row++) { const y = h * (0.27 + 0.085 * row); box(g, '#5d6165', 6, y + 9, w - 12, 2); for (let x = 10; x < w - 22; x += 21) (g.fillStyle = ['#e4e4e0', '#c9ccd0', '#3f434a', '#a9adb3', '#8b4a44'][Math.floor(r() * 5)]), g.beginPath(), g.moveTo(x, y + 8), g.lineTo(x + 3, y), g.lineTo(x + 9, y + 1), g.lineTo(x + 17, y + 5), g.lineTo(x + 17, y + 8), g.fill(); }
  box(g, '#a8aaab', 0, 0, w, 14), box(g, '#a8aaab', 0, 0, 6, h), box(g, '#a8aaab', w - 6, 0, 6, h), box(g, '#a8aaab', 0, h - 8, w, 8);
}
function clothes(g, w, h) {
  ground(g, w, h, '#23302b'), box(g, '#dfe7dd', w * 0.05, h * 0.08, w * 0.9, h * 0.05);
  const c = ['#2e9a58', '#e8e4da', '#c7472f', '#d98a3a', '#ece9e0', '#2b2f36', '#3fa66a', '#c9b08a'], r = dice(9);
  for (let k = 0; k < 8; k++) { const x = w * (0.07 + 0.115 * k), y = h * (0.26 + 0.08 * (k % 2)), a = w * 0.085; box(g, c[k], x, y, a, h * 0.3), box(g, c[(k + 3) % 8], x + a * 0.12, y + h * 0.3, a * 0.32, h * 0.25), box(g, c[(k + 3) % 8], x + a * 0.56, y + h * 0.3, a * 0.32, h * 0.25), (g.fillStyle = '#d9c3ac'), g.beginPath(), g.arc(x + a / 2, y - 8, 6, 0, 7), g.fill(); }
  for (let k = 0; k < 6; k++) box(g, c[Math.floor(r() * 8)], w * (0.08 + 0.15 * k), h * 0.9, w * 0.09, h * 0.07);
  box(g, '#b9bcbc', 0, 0, w, 6), box(g, '#b9bcbc', 0, 0, 6, h), box(g, '#b9bcbc', w - 6, 0, 6, h), box(g, '#b9bcbc', w * 0.36, h * 0.15, 5, h * 0.85), box(g, '#b9bcbc', w * 0.66, h * 0.15, 5, h * 0.85);
}
function jackets(g, w, h) { ground(g, w, h, '#e9e7e2'); for (const y of [0.04, 0.53]) box(g, '#c9a58a', w * 0.38, h * y, w * 0.24, h * 0.08), box(g, y < 0.5 ? '#29303b' : '#22252a', w * 0.18, h * (y + 0.08), w * 0.64, h * 0.24), box(g, '#5a6a80', w * 0.28, h * (y + 0.32), w * 0.18, h * 0.12), box(g, '#5a6a80', w * 0.54, h * (y + 0.32), w * 0.18, h * 0.12); }

const pool = (g, w, h) => { ground(g, w, h, '#26343a'), box(g, '#3c5257', w * 0.04, h * 0.06, w * 0.92, h * 0.86), box(g, '#45b9cf', 0, h * 0.87, w, h * 0.13), (g.fillStyle = '#7fd6e2'); for (let k = 0; k < 9; k++) g.beginPath(), g.arc(w * (0.06 + 0.11 * k), h * 0.88, w * 0.045, 0, 7), g.fill(); (g.strokeStyle = '#e4e8e6'), (g.lineWidth = 8), g.strokeRect(0, 0, w, h); };
function laundry(g, w, h) {
  pool(g, w, h), lie(16, ['#d9d2c4', '#7d8a96', '#a8574a', '#394a63'], 3, 0.56, 0.7, 16, 50)(g, w, h);
  says(g, 'ΣΤΕΓΝΟΚΑΘΑΡΙΣΤΗΡΙΟ', w * 0.5, h * 0.17, w * 0.88, 'plain', h * 0.12, '#3f8fe6', 800), box(g, 'rgba(120,24,24,.75)', w * 0.1, h * 0.26, w * 0.8, h * 0.25);
  says(g, 'LAUNDRY & DRY CLEANING', w / 2, h * 0.31, w * 0.72, 'plain', h * 0.06, '#f3dcd4'), says(g, 'ΣΤΕΓΝΟ & ΥΓΡΟ ΚΑΘΑΡΙΣΜΑ', w / 2, h * 0.39, w * 0.72, 'plain', h * 0.06, '#f3dcd4');
  for (let k = 0; k < 9; k++) box(g, '#e3b9ae', w * (0.15 + 0.08 * k), h * 0.455, w * 0.05, h * 0.02);
}
function carpets(g, w, h) { pool(g, w, h); const c = ['#dfe3e2', '#b9c6cc', '#e9e2d3', '#c98f86', '#9fb6c4']; for (let row = 0; row < 5; row++) for (let k = 0; k < 6; k++) (g.fillStyle = c[(row * 2 + k * 3) % 5]), g.beginPath(), g.ellipse(w * (0.13 + 0.148 * k), h * (0.36 + 0.11 * row), w * 0.07, h * 0.045, 0, 0, 7), g.fill(); }
const honda = roller('#57544e', '#3f3d39', (g, w, h) => { says(g, 'HONDA', w * 0.52, h * 0.16, w * 0.4, 'plain', h * 0.09, '#cfcdc6'), scribble(g, w * 0.1, h * 0.6, w * 0.35, '#9d9a92', 7), scribble(g, w * 0.5, h * 0.65, w * 0.35, '#9d9a92', 12); for (const y of [0.25, 0.33]) for (let k = 0; k < 5; k++) box(g, '#b5b3ac', w * (0.28 + 0.1 * k), h * y, w * 0.07, h * 0.03); });
const redpost = (g, w, h) => { ground(g, w, h, '#7a2233'); for (let k = 0; k < 6; k++) box(g, k % 2 ? '#cfc6c4' : '#b9a3a8', w * 0.12, h * (0.12 + 0.14 * k), w * 0.76, h * 0.1), scribble(g, w * 0.15, h * (0.17 + 0.14 * k), w * 0.6, '#5b3340', k + 3); };
const tags = (g, w, h) => { ground(g, w, h, '#e6dcc6'), scribble(g, w * 0.1, h * 0.25, w * 0.8, '#3a3a3c', 4), scribble(g, w * 0.1, h * 0.55, w * 0.8, '#c04a68', 8), scribble(g, w * 0.15, h * 0.8, w * 0.7, '#2f9aa8', 15); };

function kawasaki(g, w, h) {
  ground(g, w, h, '#d9d6c8'), (g.fillStyle = '#c3202c'); const y = h * 0.28, b = h * 0.42, x = w * 0.035;
  g.fillRect(x, y, w * 0.05, b), g.beginPath(), g.moveTo(x + w * 0.055, y + b / 2), g.lineTo(x + w * 0.12, y), g.lineTo(x + w * 0.185, y), g.lineTo(x + w * 0.135, y + b / 2), g.lineTo(x + w * 0.185, y + b), g.lineTo(x + w * 0.12, y + b), g.fill();
  says(g, 'Kawasaki', w * 0.44, h * 0.51, w * 0.44, 'plain', h * 0.52, '#c3202c', 800), says(g, 'Moto Club 63', w * 0.82, h * 0.58, w * 0.27, 'brush', h * 0.32, '#c3202c');
}
const bike = (back, col, under) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, back[0]), f.addColorStop(1, back[1]), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (const x of [0.33, 0.68]) (g.strokeStyle = '#101113'), (g.lineWidth = h * 0.07), g.beginPath(), g.arc(w * x, h * 0.64, h * 0.14, 0, 7), g.stroke();
  (g.fillStyle = col), g.beginPath(), g.moveTo(w * 0.27, h * 0.38), g.lineTo(w * 0.42, h * 0.46), g.lineTo(w * 0.55, h * 0.3), g.lineTo(w * 0.68, h * 0.42), g.lineTo(w * 0.62, h * 0.7), g.lineTo(w * 0.42, h * 0.7), g.fill();
  box(g, '#121315', 0, 0, w, h * 0.2), box(g, '#121315', 0, h * 0.84, w, h * 0.16), says(g, 'G.F. MOTORBIKE', w / 2, h * 0.11, w * 0.94, 'slab', h * 0.17, '#e9e7e2'), says(g, under, w / 2, h * 0.92, w * 0.9, 'plain', h * 0.1, '#e9e7e2');
};
const upright = (text, col, back) => (g, w, h) => { ground(g, w, h, back); [...text].forEach((c, k) => says(g, c, w / 2, h * (0.08 + (0.86 * (k + 0.4)) / text.length), w * 0.8, 'plain', Math.min(w * 0.62, (h * 0.8) / text.length), col)); };
function travel(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#1e4f9c'), f.addColorStop(1, '#39b5cf'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  says(g, 'M.S TRAVEL', w * 0.29, h * 0.2, w * 0.5, 'plain', h * 0.17, '#f4f6f8', 800), says(g, 'MONEY TRANSFER', w * 0.3, h * 0.47, w * 0.52, 'plain', h * 0.12, '#f4f6f8');
  (g.fillStyle = '#e9edf0'), g.beginPath(), g.ellipse(w * 0.72, h * 0.2, w * 0.14, h * 0.035, -0.15, 0, 7), g.fill(), g.beginPath(), g.moveTo(w * 0.7, h * 0.2), g.lineTo(w * 0.78, h * 0.36), g.lineTo(w * 0.76, h * 0.18), g.fill();
  const c = ['#d8473c', '#f0c23e', '#f2f2ee', '#3c9a5b', '#2b3f8f', '#e08a34'], r = dice(21); for (let k = 0; k < 70; k++) { const a = 6.28 * r(), q = h * 0.25 * Math.sqrt(r()); box(g, c[k % 6], w * 0.77 + q * Math.cos(a), h * 0.62 + q * Math.sin(a), 9, 6); } for (let k = 0; k < 12; k++) box(g, c[(k * 5) % 6], w * (0.06 + 0.042 * k), h * (0.7 - 0.03 * (k % 3)), w * 0.03, h * 0.2);
}
function planes(g, w, h) {
  ground(g, w, h, '#20303a'), box(g, '#2f7fa8', 0, 0, w, h * 0.15), box(g, '#2f8fc4', 0, h * 0.78, w, h * 0.22), says(g, 'M.S TRAVEL', w * 0.28, h * 0.88, w * 0.46, 'plain', h * 0.07, '#f0f2f4'); g.fillStyle = '#e3e7ea';
  for (const x of [0.25, 0.72]) g.save(), g.translate(w * x, h * 0.45), g.rotate(-0.55), g.beginPath(), g.ellipse(0, 0, w * 0.2, h * 0.025, 0, 0, 7), g.fill(), g.beginPath(), g.moveTo(-6, 0), g.lineTo(-24, h * 0.12), g.lineTo(12, 0), g.lineTo(-20, -h * 0.09), g.fill(), g.restore();
  for (const x of [0, 0.49, 0.98]) box(g, '#a9adb0', w * x, 0, 5, h);
}
function bob(g, w, h) { ground(g, w, h, '#a9a696'), says(g, 'BOB', w / 2, h * 0.1, w * 0.7, 'plain', h * 0.13, '#2d2c28', 400), says(g, 'HAIR', w / 2, h * 0.21, w * 0.5, 'plain', h * 0.08, '#2d2c28', 400); (g.fillStyle = '#c9c5b4'), g.beginPath(), g.ellipse(w * 0.5, h * 0.55, w * 0.2, h * 0.17, 0, 0, 7), g.fill(), (g.fillStyle = '#34322d'), g.beginPath(), g.ellipse(w * 0.5, h * 0.42, w * 0.25, h * 0.09, -0.2, 0, 7), g.fill(), g.beginPath(), g.moveTo(w * 0.15, h), g.lineTo(w * 0.34, h * 0.75), g.lineTo(w * 0.7, h * 0.75), g.lineTo(w * 0.9, h), g.fill(); }
function barber(g, w, h) { ground(g, w, h, '#22201f'), box(g, '#1a1a1a', 0, 0, w, h * 0.12), says(g, 'ΑΝΤΡΙΚΟ ΚΟΜΜΩΤΗΡΙΟ', w * 0.42, h * 0.06, w * 0.8, 'plain', h * 0.075, '#e2532c'), box(g, '#8a2f24', w * 0.03, h * 0.14, w * 0.32, h * 0.86), box(g, '#4a2a26', w * 0.38, h * 0.2, w * 0.36, h * 0.7), lattice(g, w, h, 'rgba(170,165,158,.45)', 12), box(g, '#cfc49b', w * 0.78, h * 0.13, w * 0.2, h * 0.16); for (let k = 0; k < 8; k++) box(g, k % 2 ? '#c8463c' : '#e6dfd6', w * 0.78, h * (0.31 + 0.085 * k), w * 0.2, h * 0.07); }
const holes = (g, w, h) => { ground(g, w, h, '#c9c5b6'); for (let y = 7, k = 0; y < h; y += 13, k++) for (let x = k % 2 ? 6 : 14; x < w; x += 16) (g.fillStyle = '#2b2a27'), g.beginPath(), g.ellipse(x, y, 5.5, 4, 0, 0, 7), g.fill(); };

/** The yellow sign with its blue steps. x: where the words stand, as a part of the width; wide: how wide they are */
const deli = (x, wide) => (g, w, h) => {
  ground(g, w, h, '#f0bb1c'); const X = w * x, W = w * wide;
  for (let k = 0; k < 6; k++) box(g, '#2f5fa6', X - W * (0.55 - 0.05 * k), h * (0.6 + 0.066 * k), W * (1.1 - 0.05 * k), h * 0.07);
  says(g, 'delicatessen', X, h * 0.18, W * 0.95, 'plain', h * 0.21, '#c8281f', 900), says(g, 'WARS i SAWA', X, h * 0.42, W * 0.9, 'plain', h * 0.2, '#2f5fa6', 900);
  says(g, 'SPOŻYWCZY', X + W * 0.05, h * 0.7, W * 0.62, 'plain', h * 0.14, '#f4e7b8', 800), says(g, 'ГАСТРОНОМ', X + W * 0.12, h * 0.88, W * 0.62, 'plain', h * 0.14, '#f4e7b8', 800);
};
function grocer(g, w, h) { ground(g, w, h, '#2a2521'), lie(46, ['#b0452f', '#d8a83a', '#d9d2c2', '#5d7a48', '#8a5a34'], 6, 0.32, 0.86, 15, 13)(g, w, h), says(g, 'produse românești', w / 2, h * 0.17, w * 0.86, 'plain', h * 0.12, '#e88a24'); for (const x of [0, 0.5, 0.98]) box(g, '#d9d6cf', w * x, 0, 6, h); box(g, '#d9d6cf', 0, 0, w, 6); }
const lilian = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#8d7a74'), f.addColorStop(1, '#b9aaa2'), (g.fillStyle = f), g.fillRect(0, 0, w, h), says(g, 'Lilian', w * 0.62, h * 0.48, w * 0.6, 'plain', h * 0.5, '#eceae6', 400); };
const fan = (g, w, h) => { ground(g, w, h, '#cfcdc6'); for (const y of [0.27, 0.73]) (g.fillStyle = '#2d2f31'), g.beginPath(), g.arc(w / 2, h * y, w * 0.36, 0, 7), g.fill(), (g.strokeStyle = '#7d8082'), (g.lineWidth = 2), g.beginPath(), g.arc(w / 2, h * y, w * 0.2, 0, 7), g.stroke(); };

const ROSE = '#c4685c';
/** A tall window in its stone frame; peak: the arches upstairs are pointed. */
const arch = (peak, shutter) => (g, w, h) => {
  ground(g, w, h, ROSE); const way = (d, col) => { const r = w / 2 - d; (g.fillStyle = col), g.beginPath(), g.moveTo(d, h), g.lineTo(d, d + r); if (peak) g.quadraticCurveTo(d, d + r * 0.35, w / 2, d), g.quadraticCurveTo(w - d, d + r * 0.35, w - d, d + r); else g.arc(w / 2, d + r, r, Math.PI, 0); g.lineTo(w - d, h), g.fill(); };
  way(2, '#cfc6b8'), way(w * 0.13, '#b3aa9d'), way(w * 0.2, '#ddd5c8'); const x = w * 0.24, y = h * 0.2, a = w * 0.52; box(g, shutter, x, y, a, h - y); for (let k = y + 5; k < h; k += 7) box(g, 'rgba(0,0,0,.38)', x + 4, k, a / 2 - 7, 3), box(g, 'rgba(0,0,0,.38)', x + a / 2 + 3, k, a / 2 - 7, 3); box(g, '#141614', x + a / 2 - 1, y, 2, h - y);
};
function gate(g, w, h) {
  ground(g, w, h, '#cdc4b6'), box(g, '#b0a699', w * 0.06, h * 0.03, w * 0.88, h), box(g, '#5a5350', w * 0.12, h * 0.07, w * 0.76, h), box(g, '#cfc9bf', w * 0.3, h * 0.1, w * 0.4, h * 0.3);
  for (const [x, a] of [[0.12, 0.34], [0.5, 0.38]]) { box(g, '#0f5a37', w * x, h * 0.36, w * a, h * 0.64); (g.strokeStyle = '#0a3d26'), (g.lineWidth = 4); for (const y of [0.4, 0.6, 0.8]) g.strokeRect(w * (x + 0.05), h * y, w * (a - 0.1), h * 0.16); }
}
const food = (g, w, h) => { ground(g, w, h, '#7d2318'); const r = dice(31); for (let k = 0; k < 4; k++) { (g.fillStyle = '#e6ddcb'), g.beginPath(), g.ellipse(w * (0.13 + 0.25 * k), h * 0.52, w * 0.1, h * 0.38, 0, 0, 7), g.fill(); for (let q = 0; q < 14; q++) box(g, ['#b5521f', '#d98a2a', '#6a8a34', '#8d2f1c'][q % 4], w * (0.06 + 0.25 * k + 0.12 * r()), h * (0.28 + 0.36 * r()), 7, 6); } };
const menu = (g, w, h) => { ground(g, w, h, '#ece6da'), box(g, '#b8382b', w * 0.15, h * 0.04, w * 0.7, h * 0.06); for (let k = 0; k < 12; k++) (g.fillStyle = ['#b5622a', '#8a3a22', '#cf9a3c'][k % 3]), g.beginPath(), g.arc(w * (0.2 + 0.3 * (k % 3)), h * (0.22 + 0.21 * Math.floor(k / 3)), w * 0.1, 0, 7), g.fill(); };

const WHITE = 0xf0eee8, SAND = 0xb7a88f;
const happy = {
  name: 'acharnon-feron happy', at: AT, seed: 12392, levels: 6, gf: 4.35, fh: 3, back: 1, first: 1, sun: true, paint: WHITE, slab: [0.2, 0xd2cfc6],
  ring: [[31.4, 2.4, 0], [31.1, 18.4, 0], [23, 18.1, 2], [22.4, 13.8, 2], [18.1, 13.7, 2], [18.1, 16.5, 0], [7.9, 16.1, 1], [8.45, 1.9, 1], [9.1, 1.2, 1]],
  frames: { N: { wall: 6 }, C: { wall: 7 }, S: { wall: 8 } }, flats: { rail: 'ornate', iron: 0x33312e, cloth: 0x2f7a5a },
  storeys: { 6: [[0.9, 'blind'], [6.4, 'flats'], [8.1, 'blind'], [14.21, 'flats']], 7: [[0.95, 'blind']], 8: [[10.5, 'flats'], [21.6, 'flats'], [22.33, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.35, 0, SAND], ['C', 0, null, -0.8, 4.35, 0, 0xe6dcc6], ['S', 0, null, -0.8, 4.35, 0, 0xe6dcc6, 0.4]],
  panes: [['S', 11, 13, 0, 2.6, 0.05, DOOR]],
  boxes: [['N', -0.9, 14.2, 4.02, 4.3, 0, 1.7, 0xc9c5ba], ['C', -0.5, 1.4, 4.03, 4.29, 0, 1.6, 0xc9c5ba], ['S', 12, 22.9, 4.04, 4.28, 0, 1.4, 0xc9c5ba],
    ['N', 0, 14.2, -0.8, 0.12, 0, 0.12, 0xd3d0c8], ['N', 3.3, 13.1, 2.7, 2.95, 0, 0.16, 0x96989a], ['N', 7.15, 7.95, 2.98, 3.98, 0.02, 0.4, 0xcfcdc6]],
  cloths: [['N', 1, 6.3, 7.2, 1.7, 1.3, 0x1f6b48], ['N', 8.2, 14.1, 7.2, 1.7, 1.2, 0xd8b99a], ['N', 1, 6.3, 16.2, 1.5, 0.8, 0x4f9a7a], ['N', 8.2, 14.1, 16.2, 1.5, 0.8, 0x6aa88e], ['S', 16, 21.4, 7.2, 1.5, 1.2, 0x2f7a5a]],
  boards: [['N', 0.05, 3.3, 2.72, 3.12, 0.1, 'acharnon-feron-happy', 0.35], ['N', 0.2, 3.1, 0.12, 2.7, 0.05, 'clothes', 0.4], ['N', 3.2, 3.75, 0.3, 2.65, 0.07, 'jackets'], ['N', 3.8, 6.65, 0.12, 2.7, 0.05, 'shoes', 0.2], ['N', 6.7, 7.2, 0.3, 2.65, 0.07, 'jackets'], ['N', 7.25, 10.1, 0.12, 2.7, 0.05, 'shoes', 0.2], ['N', 10.4, 13, 0.12, 2.7, 0.05, 'shoes', 0.2], ['N', 7.17, 7.93, 3, 3.96, 0.43, 'fan'],
    ['C', 0.1, 0.85, 0.3, 2.6, 0.04, 'tags'], ['S', 18.4, 21.5, 0, 2.7, 0.05, 'mesh'], ['S', 14, 17.5, 0, 2.7, 0.05, 'mesh'], ['S', 6.5, 9.7, 0, 2.7, 0.05, 'roller'], ['S', 21.55, 22.25, 0.3, 2.6, 0.04, 'tags']],
  pictures: { 'acharnon-feron-happy': [330, 42, (g, w, h) => { ground(g, w, h, '#efede8'), says(g, 'HAPPY', w * 0.32, h * 0.54, w * 0.56, 'slab', h * 0.85, '#c3222b', 900), says(g, 'Buy', w * 0.72, h * 0.52, w * 0.2, 'brush', h * 0.8, '#3a3a3c', 400), box(g, '#c3222b', w * 0.86, h * 0.15, h * 0.7, h * 0.7); }], clothes: [310, 276, clothes], shoes: [300, 270, shoes], jackets: [50, 210, jackets], fan: [70, 90, fan], tags: [80, 240, tags], mesh: [180, 160, (g, w, h) => { ground(g, w, h, '#2f2d2a'), lattice(g, w, h, '#77726a', 8), scribble(g, w * 0.25, h * 0.4, w * 0.5, '#c4bfb4', 5); }], roller: [160, 140, roller('#77736a', '#524f49')] },
  street: [['clear', 'N', 4.4, 2.5, 2, 'tree'], ['mulberry', 'N', 4.4, 2.5, 1.1], ['orange', 'N', 12.4, 2.5, 0.7], ['bollard', 'N', 6.4, 2.8], ['bollard', 'N', 9.5, 2.8]],
  glows: [['N', 1.7, 1.2, 3, 2.8, 1.8, 1.2]],
};

const CREAM = 0xf0e0b4, PALE = 0xf2f0ea;
const wash = {
  name: 'acharnon-feron laundry', at: AT, seed: 12381, levels: 7, gf: 4.4, fh: 3.05, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.2, 0xd9cfb6],
  ring: [[25.4, -23, 0], [25.1, -22.2, 0], [22.6, -5.7, 1], [9.4, -7.5, 1], [10.35, -23.3, 1]],
  frames: { F: { wall: 2 }, A: { wall: 3 }, B: { wall: 4 } }, flats: { rail: 'bars', iron: 0x8f8b80, cloth: 0x6f9a98 },
  storeys: { 2: [[0.4, 'blind'], [4.8, 'flats'], [9.2, 'blind'], [13.32, 'flats']], 3: [[0.9, 'blind'], [6.1, 'flats'], [9.1, 'blind'], [13.8, 'flats'], [15.83, 'blind']] },
  plain: [['F', 0, null, -0.8, 4.4, 0, PALE], ['A', 0, 7.2, -0.8, 4.4, 0, 0x3d3a38], ['A', 7.2, 10.5, -0.8, 4.4, 0, 0xb09a8c], ['A', 10.5, null, -0.8, 4.4, 0, 0xcfcdc6], ['B', 0, null, -0.8, 4.4, 0, 0xcdbf9c, 0.4]],
  panes: [['A', 7.8, 10.1, 0.05, 3.2, 0.05, DOOR], ['A', 10.8, 12.7, 0.1, 3.3, 0.05, BIG, CLOTHES],
    ...[0, 1, 2, 3, 4].flatMap((k) => [['F', 5.8, 7.6, 4.4 + 3.05 * k, 7.43 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['A', 6.7, 8.2, 4.4 + 3.05 * k, 7.43 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['A', 14.1, 15.5, 4.4 + 3.05 * k, 7.43 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [['A', 0, 5.8, 2.7, 3.2, 0, 0.25, 0xdcdad3], ['A', 0, 7.2, 3.2, 4.05, 0, 0.1, 0x77747c], ['A', 0, 0.55, -0.8, 2.7, 0, 0.06, 0x7a2233], ['F', 0, 0.35, -0.8, 4.35, 0, 0.1, PALE], ['A', 15.5, 15.83, -0.8, 4.35, 0, 0.1, PALE], ['F', 0, 13.3, -0.8, 0.3, 0, 0.08, 0xcfccc2]],
  cloths: [['F', 0.5, 4.7, 10.3, 1.3, 1, 0x7fa3a6], ['A', 1, 6, 19.4, 1.4, 0.7, 0x5f8f86], ['A', 9.2, 13.7, 19.4, 1.4, 0.7, 0x5f8f86]],
  boards: [['F', 0.45, 3.8, 0.35, 3.1, 0.06, 'acharnon-feron-wash', 0.25], ['F', 4.7, 8.6, 0.35, 3.1, 0.06, 'carpets', 0.25], ['F', 9.6, 12.8, 0, 2.8, 0.05, 'roller2'], ['A', 13.1, 15.45, 0.3, 3.2, 0.06, 'carpets', 0.25], ['A', 13, 15.45, 3.5, 4, 0.12, 'blue', 0.25],
    ['A', 0.6, 3.9, 0, 2.7, 0.05, 'honda'], ['A', 3.9, 4.5, 0, 2.7, 0.07, 'redpost'], ['A', 4.6, 7.1, 0, 2.7, 0.05, 'roller2'], ['B', 4, 7.2, 0, 2.8, 0.05, 'roller2']],
  pictures: { 'acharnon-feron-wash': [370, 300, laundry], carpets: [300, 220, carpets], roller2: [160, 140, roller('#54514b', '#3b3935')], honda: [260, 210, honda], redpost: [50, 210, redpost], blue: plate(260, 54, '#26479a', [['ΚΑΘΑΡΙΣΤΗΡΙΟ', 0.54, 'plain', 32, '#dfe6f2']]) },
  street: [['clear', 'A', 8.1, 2.8, 2, 'tree'], ['clear', 'A', 13.4, 2.8, 2, 'tree'], ['mulberry', 'A', 8.1, 2.8, 1.3], ['orange', 'A', 13.4, 2.8, 1.1], ['bollard', 'A', 0.3, 2.9], ['bollard', 'A', 6.3, 2.9]],
  glows: [['A', 11.8, 1.2, 3, 2, 1.8, 1.2], ['F', 2.2, 1.2, 3, 2.8, 1.8, 1.2]],
};

const OCHRE = 0xe0b45c, COAL = 0x35342f;
const moto = {
  name: 'acharnon-feron moto', at: AT, seed: 22970, levels: 7, gf: 5, fh: 3.15, back: 1, first: 1, sun: true, paint: OCHRE, slab: [0.24, 0xd9a94e],
  ring: [[-21.4, -12.8, 2], [-21, -19.9, 2], [-30.8, -20.4, 0], [-30.2, -30.1, 1], [-7.8, -28.8, 1], [-8.7, -12, 0]],
  frames: { K: { wall: 4 }, L: { wall: 3 } }, flats: { rail: 'bars', iron: 0xb9b5a8, cloth: 0x2f6b58 },
  storeys: { 4: [[0.3, 'blind'], [8, 'flats'], [15.9, 'flats'], [16.82, 'blind']] },
  plain: [['K', 0, null, -0.8, 5, 0, COAL], ['L', 0, null, -0.8, 5, 0, 0xc9a660, 0.3]],
  panes: [['K', 0.15, 1.85, 0.05, 3.3, 0.05, DOOR], ['K', 2.75, 3.55, 0, 2.9, 0.05, DOOR], ['K', 9.7, 12.2, 0.05, 2.35, 0.05, BIG, SMALL], ['K', 13.1, 15.6, 0.05, 2.35, 0.05, BIG, OFFICE]],
  boxes: [['K', 0, 17.2, 4.75, 5, 0, 1.3, 0xc99a48], ['K', 9.35, 16.25, 3.58, 4.7, 0, 0.22, 0xb9b6a8], ['K', 5.95, 6.55, 2.55, 3.05, 0, 0.35, 0xd3d1c8]],
  cloths: [['K', 0.4, 7.8, 8, 1.4, 1.2, 0x2b6353], ['K', 0.4, 15.8, 20.6, 1.3, 0.5, 0x3f7463]],
  boards: [['K', 9.37, 16.23, 3.6, 4.68, 0.25, 'acharnon-feron-moto', 0.4], ['K', 9.65, 12.2, 2.35, 3.56, 0.08, 'service', 0.15], ['K', 13.05, 15.65, 2.35, 3.56, 0.08, 'green', 0.15], ['K', 9.12, 9.52, 0.1, 2.5, 0.07, 'srv'], ['K', 12.35, 12.95, 2.35, 3.56, 0.07, 'orange'], ['K', 12.4, 12.9, 0.2, 2.2, 0.07, 'srv2'], ['K', 15.75, 16.25, 0.1, 2.5, 0.07, 'gf'],
    ['K', 0.1, 1.9, 3.65, 4.6, 0.06, 'holes'], ['K', 2.65, 3.65, 2.95, 4.5, 0.12, 'bob'], ['K', 3.75, 6.4, 0, 3, 0.05, 'barber', 0.1], ['K', 3.8, 6.3, 3.3, 4.5, 0.05, 'roller3'], ['K', 6.45, 9.05, 2.85, 4.25, 0.2, 'acharnon-feron-travel', 0.35], ['K', 6.6, 9, 0.05, 2.8, 0.05, 'planes', 0.25], ['L', 1.2, 5.2, 0, 3, 0.05, 'roller3'], ['L', 7, 11, 0, 3, 0.05, 'roller3']],
  pictures: { 'acharnon-feron-moto': [680, 108, kawasaki], service: [240, 116, bike(['#2a2527', '#7a2a26'], '#c5282c', 'SERVICE')], green: [240, 116, bike(['#7a4a22', '#c98a3c'], '#3aa845', 'ΕΚΘΕΣΗ - ΑΝΤΑΛΛΑΚΤΙΚΑ - ΑΞΕΣΟΥΑΡ')], srv: [36, 216, upright('SERVICE', '#c3202c', '#161617')], srv2: [44, 170, (g, w, h) => { ground(g, w, h, '#161617'); for (let k = 0; k < 4; k++) box(g, ['#b3262c', '#b9bcbf', '#4f9a4a', '#b3262c'][k], w * 0.15, h * (0.1 + 0.23 * k), w * 0.7, h * (k % 3 ? 0.12 : 0.04)); }], gf: [44, 216, upright('MOTORBIKE', '#c3202c', '#161617')], orange: [56, 112, (g, w, h) => { ground(g, w, h, '#d9702a'), box(g, '#26407e', 0, 0, w, h * 0.32), (g.fillStyle = '#e9ecee'), g.beginPath(), g.arc(w / 2, h * 0.16, w * 0.24, 0, 7), g.fill(); for (let k = 0; k < 4; k++) box(g, '#7d3a14', w * 0.25, h * (0.42 + 0.12 * k), w * 0.5, 4); }], holes: [170, 90, holes], bob: [100, 155, bob], barber: [230, 260, barber], 'acharnon-feron-travel': [290, 156, travel], planes: [220, 252, planes], roller3: [160, 120, roller('#8d8878', '#69655a')] },
  street: [['clear', 'K', 6.2, 2.2, 2, 'tree'], ['mulberry', 'K', 6.2, 2.2, 1.3], ['bollard', 'K', 3, 2.6], ['bollard', 'K', 14.4, 2.6]],
  glows: [['K', 11, 1.2, 3, 2.6, 1.8, 1], ['K', 7.8, 1.2, 3, 2.4, 1.8, 1]],
};

const OLD = 0xd9c9b4;
const grocers = {
  name: 'acharnon-feron deli', at: AT, seed: 21083, levels: 6, gf: 4.8, fh: 3.05, back: 0, first: 1, sun: false, paint: 0xe2d6c0, slab: [0.22, 0xb5a898],
  ring: [[-27.6, 8.9, 1], [-9.5, 9.8, 1], [-10.1, 22.3, 0], [-22.9, 21.7, 2], [-22.6, 16.8, 2], [-28, 16.5, 0]],
  frames: { P: { wall: 0 }, A: { wall: 1 } }, flats: { rail: 'bars', iron: 0x5b5650, cloth: false },
  storeys: { 0: [[5.3, 'flats'], [8.2, 'blind'], [17.9, 'flats'], [18.12, 'blind']], 1: [[1.2, 'flats'], [4.9, 'blind'], [12.51, 'flats']] },
  plain: [['P', 0, null, -0.8, 4.8, 0, OLD, 0.3], ['A', 0, 2.3, -0.8, 4.8, 0, 0x8f857c], ['A', 2.3, 6.4, -0.8, 4.8, 0, 0x9d8d84], ['A', 6.4, null, -0.8, 4.8, 0, 0xe0dcd2]],
  panes: [['A', 2.9, 5.9, 0.05, 3.9, 0.05, BIG, OFFICE, 3], ['A', 10, 11.3, 0, 2.5, 0.05, DOOR], ['P', 1.3, 4, 0.5, 2.4, 0.05, BIG, SMALL],
    ...[0, 1, 2, 3, 4].flatMap((k) => [['A', 2.3, 4.1, 4.8 + 3.05 * k, 7.83 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['P', 5.8, 7.4, 4.8 + 3.05 * k, 7.83 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [['P', -1.35, 18.1, 20.05, 20.3, 0, 1.5, 0xb5a090], ['A', 0, 12.5, 20.06, 20.29, 0, 1.35, 0xb5a090], ['P', -1.1, 18.1, 4.62, 4.84, 0, 1.3, 0xb0a498], ['A', 0, 12.5, 4.63, 4.83, 0, 1.1, 0xb0a498],
    ['P', -0.26, 8.7, 2.5, 4.55, 0, 0.26, 0xf0bb1c], ['A', 6.4, 12.5, 2.51, 4.54, 0, 0.25, 0xf0bb1c], ['P', 11.8, 13.1, 2.7, 3.7, 0.02, 0.45, 0xcfcdc6], ['P', 12.2, 13, 1.95, 2.5, 0.02, 0.4, 0xcfcdc6], ['P', 14.6, 15.5, 2, 2.6, 0.02, 0.4, 0xcfcdc6], ['A', 6, 6.12, 2.7, 3.6, 0.1, 0.95, 0xb3242c]],
  boards: [['P', -0.24, 8.68, 2.52, 4.53, 0.29, 'acharnon-feron-deli-p', 0.4], ['A', 6.42, 12.48, 2.53, 4.52, 0.28, 'acharnon-feron-deli-a', 0.4], ['A', 6.8, 9.9, 0.1, 2.45, 0.06, 'grocer', 0.35], ['A', 0.05, 2.25, 3.05, 3.95, 0.12, 'lilian'], ['A', 0.1, 2.2, 0, 3, 0.05, 'roller4'],
    ['P', 9.3, 11.2, 2.6, 4.1, 0.04, 'roller4'], ['P', 9.6, 10.6, 1.1, 1.9, 0.05, 'menu'], ['P', 11.8, 12.42, 2.72, 3.68, 0.48, 'fan2'], ['P', 12.48, 13.08, 2.72, 3.68, 0.48, 'fan2'], ['P', 14.9, 16.2, 3, 4, 0.04, 'grille']],
  pictures: { 'acharnon-feron-deli-p': [620, 140, deli(0.31, 0.5)], 'acharnon-feron-deli-a': [560, 184, deli(0.52, 0.8)], grocer: [300, 228, grocer], lilian: [200, 82, lilian], roller4: [160, 160, roller('#7d7873', '#5c5854')], menu: [80, 100, menu], fan2: [60, 90, fan], grille: [90, 70, (g, w, h) => { ground(g, w, h, '#5a4636'); for (let x = 4; x < w; x += 9) box(g, '#8f7a62', x, 0, 3, h); }] },
  street: [['clear', 'A', 4, 4, 3, 'tree'], ['mulberry', 'A', 5.9, 2.2, 1.1], ['bollard', 'A', 2.6, 2.8], ['bollard', 'A', 11.4, 2.8]],
  glows: [['A', 9, 1.2, 3.2, 3, 2, 1.2]],
};

const PINK = 0xc4685c, STONE = 0xcfc6b8, PIPE = 0xa9483f, IRON = 0x22211f;
const low = [['P', 2.4, 4], ['P', 6.1, 7.7], ['P', 13.2, 14.8], ['C', 0.45, 1.95], ['E', 1.4, 3], ['E', 5, 6.6], ['E', 8.6, 10.2], ['E', 12, 13.6]];
const lengths = { P: 17.01, C: 2.41, E: 14.83 };
const pink = {
  name: 'acharnon-feron pink', at: AT, seed: 22971, levels: 2, gf: 6.3, fh: 4.6, back: 0, first: 1, sun: false, paint: PINK, slab: [0.2, STONE],
  ring: [[-27.9, -10.4, 2], [-27.5, -13.7, 2], [-21.4, -12.8, 0], [-11.2, -12.2, 1], [-10.2, 2.6, 1], [-11.8, 4.4, 1], [-28.8, 3.9, 0]],
  frames: { E: { wall: 3 }, C: { wall: 4 }, P: { wall: 5 } },
  storeys: { 3: [[14.83, 'blind']], 4: [[2.41, 'blind']], 5: [[17.01, 'blind']] },
  plain: Object.keys(lengths).map((f) => [f, 0, null, -0.8, 6.3, 0, PINK]),
  panes: [],
  boxes: [
    ...Object.entries(lengths).flatMap(([f, l], k) => [[f, 0, l, -0.8, 1.1, 0, 0.06 + k * 0.004, 0xb5aea3], [f, 0, l, 1.75, 1.92, 0, 0.2 + k * 0.004, STONE], [f, -0.1, l + 0.1, 10.05 + k * 0.004, 10.5, 0, 0.35, STONE], [f, -0.3, l + 0.3, 10.5 + k * 0.004, 10.85 + k * 0.004, 0, 0.8, 0xdad2c6]]),
    ...[1, 8.3, 15.6].map((u) => ['P', u, u + 0.16, -0.3, 10, 0.02, 0.24, PIPE]), ['E', 7.6, 7.76, -0.3, 10, 0.02, 0.24, PIPE],
    ...low.filter(([f, u]) => f !== 'E' || u !== 5).map(([f, u, z]) => [f, u - 0.45, z + 0.45, 6.15, 6.35, 0, 0.95, STONE]), ['P', 9.9, 11.2, 5.35, 5.75, 0, 0.05, 0xb9b0a2],
  ],
  rails: [...low.map(([f, u, z]) => [f, u, z, 1.92, 0.95, 0.35, 'ornate', IRON]), ...low.filter(([f, u]) => f !== 'E' || u !== 5).map(([f, u, z]) => [f, u - 0.4, z + 0.4, 6.35, 0.95, 0.9, 'ornate', IRON]),
    ...[0.6, 4.4, 7.7, 12.4, 15.4].map((u) => ['P', u, u + 1, -0.1, 0.6, 1.4, 'bars', IRON])],
  boards: [...low.map(([f, u, z]) => [f, u, z, 1.95, 5.6, 0.05, 'arch']), ...low.map(([f, u, z]) => [f, u + 0.05, z - 0.05, 6.4, 9.6, 0.05, 'peak']), ['P', 9.9, 11.3, 6.9, 9.6, 0.05, 'peak'],
    ['P', 9.2, 11.8, 0, 4.9, 0.23, 'gate'], ['P', 2.6, 3.8, 0.7, 1.6, 0.09, 'cellar'], ['P', 6.3, 7.5, 0.7, 1.6, 0.09, 'cellar'],
    ['P', 12, 12.75, 2.05, 3.3, 0.05, 'menu2'], ['P', 11.95, 13.4, 1.14, 1.72, 0.08, 'food'], ['P', 14.9, 15.5, 1.14, 1.72, 0.08, 'food'], ['C', 0.15, 2.2, 1.14, 1.72, 0.09, 'food'], ['P', 15.95, 16.9, -0.1, 1.7, 0.26, 'cabinet']],
  pictures: { arch: [130, 300, arch(false, '#25332b')], peak: [120, 256, arch(true, '#2b3330')], gate: [230, 434, gate], cellar: [90, 68, roller('#2a2927', '#151514')], menu2: [80, 130, menu], food: [160, 60, food], cabinet: [95, 180, (g, w, h) => { ground(g, w, h, '#4c524f'), scribble(g, w * 0.1, h * 0.3, w * 0.8, '#b9bdb8', 6), scribble(g, w * 0.1, h * 0.65, w * 0.8, '#d0d3cc', 11); }] },
  street: [['clear', 'E', 3.1, 2.9, 2, 'tree'], ['orange', 'E', 3.1, 2.7, 0.7]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_19': { 12392: happy, 12381: wash, 22970: moto, 21083: grocers, 22971: pink } };
