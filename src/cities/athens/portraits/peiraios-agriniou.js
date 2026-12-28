// Πειραιώς with Αγρινίου. Measured on Mapillary 1916280942038781, 2093247681036357, 1340658793211394 and 629559442563279 (January 2023).
// The photos lie some 8 m south-west of the map: the shop's left edge is taken to be the map's corner, or it would stand in Αγρινίου.
// The cold store stands back from the line of the map, and its docks, the meat shop and the petrol station are boxes before and beside it.
import { BIG, OFFICE, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-3686, 1269];
const GREY = 0x67635b, DARK = 0x4f4c46, WHITE = 0xf4f4f2, BASE = 0x8b8c89, RUST = 0xa8614f, CREAM = 0xcfc6b4;

const letters = (text, size, col) => (g, w, h) => { ground(g, w, h, '#67635b'); (g.fillStyle = 'rgba(0,0,0,.12)'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 2, h); says(g, text, w / 2, h * 0.54, w * 0.94, 'plain', h * size, col, 900); };
const outlet = (n) => (g, w, h) => {
  ground(g, w, h, '#dedbd4'), (g.fillStyle = '#7d2f2b'), g.fillRect(0, 0, w, h * 0.29);
  says(g, 'OUTLET', w / 2, h * 0.16, w * 0.92, 'plain', h * 0.25, '#efece6', 800), says(g, n, w * 0.4, h * 0.66, w * 0.68, 'plain', h * 0.62, '#8c3a34', 800), says(g, '%', w * 0.87, h * 0.72, w * 0.22, 'plain', h * 0.3, '#8c3a34', 800);
};
/** The furniture shop's glass: plants, pale lamps and tables in the dark. */
const plants = (seed, red) => (g, w, h) => {
  ground(g, w, h, '#211f1b'); let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 90; k++) (g.fillStyle = ['#2f5a2c', '#47743a', '#1f3f22', '#6b8a4c'][k % 4]), g.beginPath(), g.ellipse(w * r(), h * (0.5 + 0.38 * r()), 5 + 9 * r(), 4, 3 * r(), 0, 7), g.fill();
  if (red) for (let k = 0; k < 45; k++) (g.fillStyle = k % 2 ? '#a8452b' : '#c4603a'), g.beginPath(), g.arc(w * (0.3 + 0.36 * r()), h * (0.25 + 0.28 * r()), 7, 0, 7), g.fill();
  for (let k = 0; k < 4; k++) (g.fillStyle = '#c9b083'), g.beginPath(), g.ellipse(w * (0.15 + 0.7 * r()), h * (0.12 + 0.2 * r()), 17, 9, 0, 0, 7), g.fill();
  for (let k = 0; k < 5; k++) (g.fillStyle = k % 2 ? '#d8d4ca' : '#8a6b48'), g.fillRect(w * r(), h * 0.78, 20, h * 0.16);
  (g.fillStyle = 'rgba(200,215,225,.12)'), g.fillRect(w * 0.55, 0, w * 0.2, h);
};
const shutter = (g, w, h) => { ground(g, w, h, '#d3d1ca'); (g.fillStyle = '#aaa8a1'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); (g.fillStyle = 'rgba(90,75,60,.2)'), g.fillRect(0, h * 0.86, w, h * 0.14); };
const hatch = (g, w, h) => { ground(g, w, h, '#d9d5ca'), (g.fillStyle = '#b9b5aa'), g.fillRect(0, h * 0.33, w, 3), g.fillRect(0, h * 0.66, w, 3), (g.fillStyle = '#23272a'), g.fillRect(w * 0.18, h * 0.12, w * 0.26, h * 0.14), g.fillRect(w * 0.54, h * 0.12, w * 0.26, h * 0.14); };
const gate = (g, w, h) => { ground(g, w, h, '#8a8068'); (g.fillStyle = 'rgba(40,34,26,.35)'); for (let x = 0; x < w; x += 12) g.fillRect(x, 0, 2, h); (g.strokeStyle = '#5a523f'), (g.lineWidth = 9), g.strokeRect(4, 4, w - 8, h - 8), g.beginPath(), g.moveTo(0, 0), g.lineTo(w, h), g.moveTo(w, 0), g.lineTo(0, h), g.stroke(); };
const meat = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#b98f89'), f.addColorStop(0.5, '#a2443f'), f.addColorStop(1, '#7c1f22'), (g.fillStyle = f), g.fillRect(0, 0, w, h); says(g, 'Πρατήριο', w * 0.52, h * 0.3, w * 0.7, 'slab', h * 0.42, '#eee6e0'), says(g, 'εκλεκτών κρεάτων', w * 0.52, h * 0.72, w * 0.88, 'slab', h * 0.34, '#eee6e0'); };
const barred = (g, w, h) => { ground(g, w, h, '#5f6c70'), (g.fillStyle = '#8b999b'), g.fillRect(w * 0.05, h * 0.05, w * 0.9, h * 0.36), (g.fillStyle = '#b39a80'); for (let x = 0; x < w; x += 13) g.fillRect(x, h * 0.42, 6, h * 0.58); g.fillRect(0, h * 0.42, w, 5), g.fillRect(0, h - 6, w, 6); };
/** Four rounded leaves, the mark of the meat company, faded on the white sheet. */
const clover = (back, col, text) => (g, w, h) => {
  ground(g, w, h, back), (g.strokeStyle = col), (g.lineWidth = w * 0.022); const a = w * 0.21, y = h * 0.4;
  for (const [i, j] of [[-1, -1], [0, -1], [-1, 0], [0, 0]]) g.beginPath(), g.roundRect(w / 2 + i * a + 3, y + j * a + 3, a - 6, a - 6, a * 0.3), g.stroke();
  g.beginPath(), g.moveTo(w * 0.3, y - a), g.lineTo(w * 0.5, y - a * 1.35), g.lineTo(w * 0.7, y - a), g.stroke();
  if (text) (g.fillStyle = '#8f8a86'), g.fillRect(w * 0.14, h * 0.8, w * 0.72, 4), g.fillRect(w * 0.14, h * 0.88, w * 0.6, 4);
};
const company = (g, w, h) => { ground(g, w, h, '#f4f4f2'); g.lineWidth = 3, g.strokeStyle = '#a5736a'; g.font = '800 40px sans-serif', g.textAlign = 'center', g.textBaseline = 'middle'; for (const [t, y] of [['ΕΛΛΗΝΙΚΗ', 0.27], ['ΕΤΑΙΡΕΙΑ', 0.74]]) g.strokeText(t, w / 2, h * y, w * 0.94); };
const patch = (g, w, h) => { ground(g, w, h, '#dcd6c6'), (g.fillStyle = '#cfa694'), g.beginPath(), g.moveTo(w * 0.5, h * 0.2), g.lineTo(w * 0.85, h * 0.3), g.lineTo(w * 0.72, h * 0.8), g.lineTo(w * 0.55, h * 0.68), g.fill(); (g.strokeStyle = '#a9a294'), (g.lineWidth = 3), g.strokeRect(2, 2, w - 4, h - 4); };
/** The painted side: the band with its orange foot, letters too worn to read, and the green word at the street end. */
const boss = (g, w, h) => {
  ground(g, w, h, '#f4f4f2'), (g.fillStyle = '#c98a3f'), g.fillRect(0, h * 0.9, w, h * 0.05), (g.fillStyle = '#5b7a45'), g.fillRect(0, h * 0.97, w, h * 0.02);
  (g.fillStyle = '#4a4a46'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.06 + 0.062 * k), h * 0.36, w * 0.012, h * 0.36), k % 3 && g.fillRect(w * (0.06 + 0.062 * k), h * (k % 2 ? 0.36 : 0.64), w * 0.04, h * 0.08);
  (g.font = `italic 900 ${h * 0.72}px sans-serif`), (g.textAlign = 'center'), (g.textBaseline = 'middle'), (g.lineJoin = 'round'), (g.strokeStyle = '#4d7a3a'), (g.lineWidth = h * 0.2), g.strokeText('BOSS', w * 0.82, h * 0.46, w * 0.28), (g.fillStyle = '#eceae2'), g.fillText('BOSS', w * 0.82, h * 0.46, w * 0.28);
};
function sun(g, x, y, r) { for (const [n, k, col] of [[1, 0, '#0b8a4b'], [0.78, 0.17, '#86c440'], [0.55, 0, '#f3e33a'], [0.3, 0.17, '#fbfbf0']]) { g.fillStyle = col; g.beginPath(); for (let i = 0; i < 36; i++) { const a = (i / 36) * 2 * Math.PI + k, q = r * n * (i % 2 ? 0.8 : 1); g.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } g.fill(); } }
const pylon = (g, w, h) => { ground(g, w, h, '#eef0ec'), says(g, 'bp', w * 0.72, h * 0.1, w * 0.3, 'plain', h * 0.12, '#2f8f5a'), sun(g, w * 0.5, h * 0.42, w * 0.36), (g.fillStyle = '#0b8a4b'), g.fillRect(0, h * 0.74, w, h * 0.26), (g.fillStyle = '#d8dc2c'), g.fillRect(w * 0.12, h * 0.78, w * 0.88, h * 0.18), says(g, 'ultimate', w * 0.55, h * 0.87, w * 0.7, 'plain', h * 0.12, '#1c5a38'); };
const roundel = (g, w, h) => { ground(g, w, h, '#f2f4ef'), sun(g, w / 2, h / 2, w * 0.45); };
const ultimate = (g, w, h) => { ground(g, w, h, '#e9ebe2'), (g.fillStyle = '#d3d92b'), g.fillRect(0, h * 0.27, w, h * 0.73), sun(g, w * 0.5, h * 0.14, w * 0.3); g.save(), g.translate(w * 0.5, h * 0.62), g.rotate(-Math.PI / 2), says(g, 'ultimate', 0, 0, h * 0.62, 'plain', w * 0.62, '#1f3d2b', 800), g.restore(); };

const shop = {
  name: 'peiraios-agriniou shop', at: AT, seed: 20576, levels: 2, gf: 3.3, fh: 4.4, back: 0, first: 9, paint: GREY, slab: [0.15, 0x5d5952],
  ring: [[-32.4, -24.8, 2], [-26.7, -36.5, 2], [-4.87, -23.35, 1], [-10.9, -13.1, 1]],
  frames: { S: { wall: 2 }, G: { wall: 3 }, R: { wall: 1 } },
  storeys: { 1: [[25.48, 'blind']], 2: [[11.89, 'blind']], 3: [[24.47, 'blind']] },
  plain: [['S', 0, null, -0.8, 3.3, 0, GREY], ['G', 0, null, -0.8, 3.3, 0, GREY, 0.3], ['R', 0, null, -0.8, 3.3, 0, 0x8b867c, 0.4]],
  panes: [['S', 0.3, 7.3, 4, 6.2, 0.04, BIG, OFFICE, 5], ['S', 8.9, 11.6, 4.1, 6.4, 0.04, BIG, OFFICE, 2]],
  boxes: [
    ['S', 0, 7.4, 3, 3.34, 0, 0.95, DARK], ...[0, 1.1, 3.75, 6.2].map((u) => ['S', u, u + 0.2, -0.8, 6.25, 0, 0.16, DARK]),
    ['S', 7.35, 7.75, -0.8, 8.6, 0, 0.22, GREY], ['S', 7.8, 8.2, -0.8, 9.4, 0, 0.34, 0x6e6a62], ['S', 8.25, 8.65, -0.8, 9.4, 0, 0.24, GREY], ['S', 8.7, 9.45, -0.8, 3.7, 0, 0.18, GREY],
    ['S', 0, 7.35, 6.25, 7.95, 0, 0.12, GREY], ['S', 8.65, 11.89, 6.5, 8.1, 0, 0.14, GREY], ['S', 11.62, 11.89, -0.8, 6.5, 0, 0.18, DARK], ['S', 8.65, 11.62, 3.1, 4.05, 0, 0.1, GREY],
  ],
  rails: [['S', 0.05, 7.3, 3.34, 0.7, 0.9, 'bars', 0x4a4741]],
  boards: [['S', 0.3, 1.1, 0.1, 2.98, 0.06, 'pa-green', 0.12], ['S', 1.32, 3.73, 0.1, 2.98, 0.06, 'pa-red', 0.12], ['S', 3.97, 6.18, 0.1, 2.98, 0.06, 'pa-green', 0.12], ['S', 6.42, 7.33, 0.1, 2.98, 0.06, 'pa-green', 0.12], ['S', 9.5, 11.6, 0.1, 2.95, 0.06, 'pa-lamps', 0.2],
    ['S', 1.35, 3.7, 4.1, 5.95, 0.08, 'pa-70', 0.06], ['S', 4, 6.15, 4.1, 5.95, 0.08, 'pa-60', 0.06], ['S', 9.1, 11.5, 4.12, 6.05, 0.08, 'pa-50', 0.06], ['S', 0.15, 5.6, 6.5, 7.75, 0.16, 'pa-name', 0.05], ['S', 9.3, 11.5, 3.3, 3.75, 0.14, 'pa-244', 0.05]],
  pictures: { 'pa-green': [230, 260, plants(11)], 'pa-red': [270, 290, plants(5, true)], 'pa-lamps': [220, 280, plants(23)], 'pa-70': [240, 190, outlet('70')], 'pa-60': [220, 190, outlet('60')], 'pa-50': [240, 193, outlet('50')], 'pa-name': [545, 125, letters('Μ. ΜΠΟΝ', 0.86, '#d3a93f')], 'pa-244': [240, 49, letters('ΠΕΙΡΑΙΩΣ 244', 0.7, '#d3a93f')] },
  glows: [['S', 3.5, 1.3, 3, 3, 2, 1], ['S', 10.5, 1.2, 2.4, 2, 2, 1]],
};

const docks = [2.5, 6, 9.8];
const cold = {
  name: 'peiraios-agriniou cold store', at: AT, seed: 20577, levels: 5, gf: 4.4, fh: 3.05, back: 0, first: 9, paint: WHITE, slab: [0.1, 0xd8d7d0],
  ring: [[-26.7, -36.5, 2], [-18.8, -53.8, 2], [5.05, -41.1, 1], [-6.05, -26.94, 1]],
  frames: { W: { wall: 2 }, L: { wall: 3 }, N: { wall: 1 }, B: { wall: 2, from: [12.8, 0], to: [15.6, 3] } },
  storeys: { 0: [[19.02, 'blind']], 1: [[27.02, 'blind']], 2: [[17.99, 'blind', { worn: 0.08 }]], 3: [[22.76, 'blind', { worn: 0.08 }]] },
  plain: [['W', 0, null, -0.8, 4.4, 0, CREAM, 0.4], ['L', 0, null, -0.8, 4.4, 0, 0xc9c2b0, 0.5], ['N', 0, null, -0.8, 4.4, 0, WHITE, 0.3], ['B', 0, null, -0.8, 4.5, 0, 0xddd8ca, 0.3]],
  panes: [['W', 0.9, 2.9, 14.3, 15.5, 0.04, BIG, OFFICE], ['W', 2.6, 4.7, 10.4, 11.5, 0.04, BIG, OFFICE], ['W', 8.9, 10.8, 9.4, 10.5, 0.04, BIG, OFFICE], ['B', 0.6, 1.3, 1.5, 2.9, 0.04, WINDOW, OFFICE], ['B', 2.4, 3.3, 1.5, 2.9, 0.04, WINDOW, OFFICE], ['W', 16.2, 17.3, 1.25, 3.4, 3.06, WINDOW, SMALL]],
  boxes: [
    // The passage beside the shop is closed at its back, for the map has no yard behind.
    ['W', -2.4, 0, -0.8, 4.4, -4.2, -4, 0x5d584d], ['W', -2.5, 13.1, 4.15, 4.6, -0.02, 2.2, RUST],
    ['W', 0.9, 13, -0.8, 0.75, 0, 0.5, BASE], ['W', 1.5, 2.3, 0.7, 2.75, 0, 0.06, 0x8f9190], ['W', 1.3, 2.4, -0.8, 0.35, 0.5, 1.1, 0xb59f80],
    ...docks.flatMap((u) => [['W', u, u + 2.9, 2.7, 3.65, 0, 0.95, 0x55524d], ['W', u, u + 0.4, 0.75, 2.7, 0, 0.75, 0x3e3c39], ['W', u + 2.5, u + 2.9, 0.75, 2.7, 0, 0.75, 0x3e3c39]]),
    ['B', 0, 4.1, -0.8, 1.2, 0, 0.05, BASE],
    ['W', 15.6, 21.3, -0.8, 5.4, -0.5, 3, CREAM], ['W', 18.05, 21.3, -0.8, 5.4, -8, -0.5, CREAM], ['W', 15.6, 21.35, -0.8, 1.1, 3, 3.05, 0xa9abaa], ['W', 15.5, 21.4, 5.4, 5.8, -0.4, 3.35, 0xa9573f],
    ['W', 15.9, 17.6, 0.9, 1.08, 3.05, 4.3, 0x9a9384], ...[0, 1, 2].map((k) => ['W', 17.6 + 0.35 * k, 17.95 + 0.35 * k, -0.4, 0.78 - 0.27 * k, 3.05, 4.3, 0x9a9384]),
    ['W', 5.5, 14.8, 5, 6.4, 0, 0.12, 0xd9d8d0], ['W', 15, 17.99, 16.6, 17.5, -5, 0, WHITE], ['W', 0, 3, 16.6, 17.3, -5, 0, WHITE],
    // The station has no house on the map and hangs on this one.
    ['W', 21.6, 36, 4.9, 5.75, -8, 3.6, 0xe9ebe6], ['W', 21.6, 36, 5.08, 5.6, 3.6, 3.64, 0x0f9159], ['W', 21.6, 36, 5.3, 5.42, 3.64, 3.67, 0x6cc39a], ['W', 21.3, 35.9, -0.8, 4.9, -8.2, -8, CREAM],
    ...[26.6, 35.4].flatMap((u) => [['W', u, u + 0.32, -0.8, 2.5, 2.6, 2.92, 0xe9ebe6], ['W', u, u + 0.32, 2.5, 4.9, 2.6, 2.92, 0x0f8a55]]),
    ['W', 22.3, 24.7, 4.6, 8.4, 3.75, 4.25, 0xe9ebe6], ['W', 22.4, 23.2, -0.8, 4.6, 3.7, 4.2, 0xe9ebe6], ['W', 24, 24.8, 1.8, 4.5, 3.8, 4.1, 0x127a50],
  ],
  rails: [['W', 15.95, 17.6, 1.08, 0.95, 4.25, 'bars', 0x9b9b97]],
  boards: [['W', docks[0] + 0.4, docks[0] + 2.5, 0.76, 2.7, 0.08, 'pa-hatch'], ['W', docks[1] + 0.4, docks[1] + 2.5, 0.76, 2.7, 0.08, 'pa-shut'], ['W', docks[2] + 0.4, docks[2] + 2.5, 0.76, 2.7, 0.08, 'pa-shut'], ['W', -2.3, -0.1, -0.1, 4.1, -3.97, 'pa-gate'],
    ['W', 16.2, 21.2, 4.05, 5.35, 3.08, 'pa-meat', 0.05], ['W', 18.2, 20.9, 1.4, 3.5, 3.07, 'pa-bars'],
    ['W', 14.6, 17.2, 9.6, 12.2, 0.05, 'pa-mark'], ['W', 14.9, 17.9, 6.5, 8.2, 0.05, 'pa-firm'], ['W', 3.4, 6.2, 7.3, 10, 0.05, 'pa-leaf'], ['W', 0.2, 2.8, 4.9, 7.5, 0.05, 'pa-patch'], ['L', 5.5, 22.5, 12.7, 16.2, 0.05, 'pa-boss'],
    ['W', 22.35, 24.65, 4.65, 8.35, 4.28, 'pa-pylon', 0.4], ['W', 21.5, 23.1, 0.7, 4.3, 2.4, 'pa-ultimate', 0.1], ['W', 34.2, 35.1, 4.88, 5.78, 3.7, 'pa-sun', 0.4], ...[25.4, 28.9, 32.4].map((u) => ['W', u, u + 3.2, -0.1, 4.2, -7.96, 'pa-shut'])],
  pictures: { 'pa-hatch': [210, 194, hatch], 'pa-shut': [230, 230, shutter], 'pa-gate': [160, 300, gate], 'pa-meat': [600, 156, meat], 'pa-bars': [270, 210, barred], 'pa-mark': [160, 160, clover('#f4f4f2', '#b9a596', true)], 'pa-firm': [240, 136, company], 'pa-leaf': [160, 154, clover('#dcd5c1', '#c59a70', false)], 'pa-patch': [150, 150, patch], 'pa-boss': [680, 140, boss], 'pa-pylon': [230, 370, pylon], 'pa-ultimate': [150, 338, ultimate], 'pa-sun': [100, 100, roundel] },
  glows: [['W', 30, -2, 6, 4, 4, 1]],
  // The row of trees across the avenue is missing: it stands more than 30 m from this front, further than a portrait may plant.
  street: [-14, -7, 0, 7, 14, 21, 28, 35].map((u) => ['clear', 'W', u, 13, 5, 'tree']),
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '3_31': { 20576: shop, 20577: cold } };
