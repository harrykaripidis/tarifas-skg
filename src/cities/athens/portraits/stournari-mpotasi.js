// Στουρνάρη with Μπόταση in Εξάρχεια. Measured on Mapillary 267063382501833, 6565974470121398, 584548097151371, 248482451209581, 813764467018552 (June 2023), 519335332880873, 1421332258302498, 788697415440130
// (April 2022, trees bare or cut back) and 5255798254439497, 4748638645231289, 669779134373946, 982659822644831 (November 2021). See src/world/portrait.js for what the numbers are.
// The camera places in Μπόταση lie some metres off, so widths there come from pillars seen from two places and shrunk to the wall of the map.
// The school's outline on the map takes in its front garden and its low wing: both are cut out of the ring, for the tall part alone has the height.
// Its front stands 1.8 m behind the line of the map, which leaves no pavement where the photographs show one with trees.
import { BIG, DOOR, OFFICE, WINDOW, ground, plate, says } from './draw.js';

const AT = [-178, -1295];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Fat letters that nobody can read, as on nearly every shutter here: thick bent strokes with an edge, each pushed into the next.
 * None of the shapes is like an S: two of them side by side would be read as a slogan. */
function tag(g, x, y, w, h, fill, edge, seed, n = 4) {
  const r = dice(seed * 7919), a = w / n, t = Math.min(a * 0.36, h * 0.27); r(), (g.lineJoin = 'round'), (g.lineCap = 'round');
  const words = Array.from({ length: n }, (_, k) => { const side = r() < 0.5 ? 0 : 1, P = (u, v) => [x + a * (k + 0.16 + 0.68 * u + 0.16 * (r() - 0.5)), y + t * 0.6 + (h - t * 1.2) * Math.min(1, Math.max(0, v + 0.16 * (r() - 0.5)))];
    return [[P(side, 1), P(side, 0), P(1 - side, r() < 0.5 ? 0.1 : 0.35), P(side, 0.5), P(1 - side, 1)], [P(0, 0.05), P(1, 0), P(0.35, 0.5), P(1, 1), P(0, 0.95)], [P(0, 0), P(0.1, 1), P(0.9, 0.9), P(1, 0)], [P(0, 1), P(0.4, 0), P(1, 1), P(0.3, 0.6)]][Math.floor(r() * 4)]; });
  for (const p of words) for (const [col, wide] of [[edge, t * 1.4], [fill, t], ['rgba(255,255,255,.28)', t * 0.14]]) {
    g.beginPath(), g.moveTo(...p[0]); for (let i = 1; i < p.length - 1; i++) g.quadraticCurveTo(...p[i], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); g.lineTo(...p[p.length - 1]);
    (g.strokeStyle = col), (g.lineWidth = wide), g.stroke();
  }
  g.lineCap = 'butt';
}
const scrawl = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 3), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 8, y + h * r(), x + (w * k) / 8, y + h * r()); g.stroke(); };
const shutter = (back, top, low, seed) => (g, w, h) => {
  ground(g, w, h, back); const [f1, e1, n1] = top, [f2, e2, n2] = low;
  tag(g, w * 0.05, h * 0.05, w * 0.88, h * 0.32, f1, e1, seed, n1), tag(g, w * 0.03, h * 0.4, w * 0.92, h * 0.52, f2, e2, seed + 9, n2);
  (g.fillStyle = 'rgba(0,0,0,.2)'); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2);
  (g.fillStyle = '#2c2b29'), g.fillRect(0, h - 5, w, 5), g.fillRect(0, 0, 4, h), g.fillRect(w - 4, 0, 4, h);
};
function cosmodata(g, w, h) {
  ground(g, w, h, '#28235e'); (g.fillStyle = '#1f93dc'), g.fillRect(0, h * 0.74, w, h * 0.26);
  says(g, 'Cosmodata', w * 0.51, h * 0.39, w * 0.7, 'plain', h * 0.62, '#f1f1f4', 800);
  (g.fillStyle = 'rgba(40,35,94,.55)'); for (let x = w * 0.15; x < w * 0.5; x += 5) g.fillRect(x, h * 0.1, 1.5, h * 0.56);
  says(g, 'COMPUTERS & PERIPHERALS', w * 0.53, h * 0.875, w * 0.5, 'plain', h * 0.15, '#eef4fa');
}
/** Pillars pasted over with sheets: what they say is left out, their red and white is what one sees. */
function posters(g, w, h) {
  ground(g, w, h, '#8d8a84'); const r = dice(71);
  for (let k = 0; k < 15; k++) { const x = w * (0.02 + 0.45 * r()), y = h * (0.12 + 0.75 * r()), a = w * 0.46, b = h * 0.11; (g.fillStyle = ['#c8303a', '#dedbd3', '#d9d5cb', '#c43a40', '#2d2b2c'][k % 5]), g.fillRect(x, y, a, b), (g.fillStyle = k % 5 === 1 || k % 5 === 2 ? '#55504c' : '#e8dcd6'); for (let i = 1; i < 5; i++) g.fillRect(x + 3, y + (b * i) / 5, a * (0.4 + 0.45 * r()), 2.5); }
  scrawl(g, w * 0.05, h * 0.02, w * 0.9, h * 0.12, '#1d1d20', 5), scrawl(g, w * 0.05, h * 0.86, w * 0.9, h * 0.1, '#25252a', 8);
}
function stock(g, w, h) { // boxes piled up behind the glass, and the dark strip with white signs at its foot
  ground(g, w, h, '#1a2022'); const r = dice(23); (g.fillStyle = '#3a4648'), g.fillRect(0, h * 0.06, w, h * 0.16);
  for (let y = 0; y < 4; y++) for (let x = 0.05; x < 0.86; ) { const a = 0.1 + 0.15 * r(), b = 0.08 + 0.055 * r(); (g.fillStyle = ['#8a7354', '#a9aeae', '#34507a', '#24272b', '#8d6a33', '#6d757a', '#2f3436'][Math.floor(r() * 7)]), g.fillRect(w * x, h * (0.4 + 0.145 * y - b), w * Math.min(a, 0.95 - x), h * b), (x += a + 0.008); }
  (g.fillStyle = '#131416'), g.fillRect(0, h * 0.86, w, h * 0.14), (g.fillStyle = '#e4e6e6'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.13 + 0.17 * k), h * 0.92, w * 0.035, h * 0.022);
  (g.fillStyle = 'rgba(210,225,225,.1)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.4, 0), g.lineTo(w * 0.6, 0), g.lineTo(w * 0.3, h), g.fill(), (g.strokeStyle = '#8a8d8d'), (g.lineWidth = 7), g.strokeRect(0, 0, w, h);
}
function business(g, w, h) {
  ground(g, w, h, '#1b2021'), (g.fillStyle = '#465254'), g.fillRect(w * 0.1, h * 0.55, w * 0.8, h * 0.4), (g.fillStyle = '#c9cfcd'), g.fillRect(w * 0.45, h * 0.62, w * 0.4, h * 0.28);
  (g.fillStyle = '#e39a22'), g.fillRect(w * 0.06, h * 0.33, w * 0.9, h * 0.17), says(g, 'B', w * 0.15, h * 0.42, w * 0.1, 'plain', h * 0.14, '#1d1b1a', 800), says(g, '2', w * 0.23, h * 0.39, w * 0.06, 'plain', h * 0.09, '#1d1b1a', 800), says(g, 'Business', w * 0.6, h * 0.425, w * 0.6, 'plain', h * 0.12, '#1d1b1a');
  (g.fillStyle = '#a62c25'), g.fillRect(0, 0, w * 0.045, h), (g.fillStyle = '#77797a'), g.fillRect(w * 0.965, 0, w * 0.035, h), g.fillRect(0, 0, w, h * 0.03);
}
function portal(g, w, h) { // dark doors in a frame of pale marble
  ground(g, w, h, '#b9b09c'); (g.fillStyle = '#171614'), g.fillRect(w * 0.13, h * 0.1, w * 0.74, h * 0.9); (g.fillStyle = '#4a4436'), g.fillRect(w * 0.2, h * 0.16, w * 0.6, h * 0.84);
  (g.fillStyle = '#20241f'); for (const x of [0.24, 0.53]) g.fillRect(w * x, h * 0.3, w * 0.23, h * 0.62), g.fillRect(w * x, h * 0.19, w * 0.23, h * 0.08);
  scrawl(g, w * 0.01, h * 0.3, w * 0.11, h * 0.35, '#2b2b30', 3), scrawl(g, w * 0.2, h * 0.86, w * 0.6, h * 0.07, '#b9bbb8', 14), scrawl(g, w * 0.88, h * 0.4, w * 0.11, h * 0.3, '#26262b', 12);
}
function iron(g, w, h) { // the white iron door of the flats, with its lattice
  ground(g, w, h, '#cfc6b2'); (g.fillStyle = '#dcdad2'), g.fillRect(w * 0.06, h * 0.2, w * 0.88, h * 0.8); scrawl(g, w * 0.05, h * 0.04, w * 0.9, h * 0.11, '#1f1f22', 33);
  for (const [x, a] of [[0.1, 0.13], [0.27, 0.21], [0.52, 0.21], [0.77, 0.13]]) { const X = w * x, A = w * a; (g.fillStyle = '#3a4240'), g.fillRect(X, h * 0.24, A, h * 0.1), g.fillRect(X, h * 0.38, A, h * 0.4); (g.strokeStyle = '#dcdad2'), (g.lineWidth = 3), g.beginPath(); for (let k = 0; k < 4; k++) { const y = h * (0.38 + 0.1 * k); g.moveTo(X, y), g.lineTo(X + A, y + h * 0.1), g.moveTo(X + A, y), g.lineTo(X, y + h * 0.1); } g.stroke(); }
  scrawl(g, w * 0.2, h * 0.82, w * 0.6, h * 0.08, '#3a4a78', 41);
}
const lattice = (n) => (g, w, h) => { ground(g, w, h, '#3b3f3d'); (g.strokeStyle = '#7d7a6c'), (g.lineWidth = 1.5), g.beginPath(); const a = w / n, m = Math.round(h / a), b = h / m; for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) g.moveTo(i * a, k * b), g.lineTo((i + 1) * a, (k + 1) * b), g.moveTo((i + 1) * a, k * b), g.lineTo(i * a, (k + 1) * b), g.moveTo(i * a, k * b), g.lineTo((i + 1) * a, k * b), g.moveTo(i * a, k * b), g.lineTo(i * a, (k + 1) * b); g.stroke(), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); };
function garden(g, w, h) { ground(g, w, h, '#8f7f78'); tag(g, w * 0.02, h * 0.1, w * 0.45, h * 0.8, '#b06a4e', '#2c2a35', 51, 5), tag(g, w * 0.5, h * 0.08, w * 0.48, h * 0.84, '#8f93a8', '#3a2f4d', 63, 5); }
const mural = (g, w, h) => { ground(g, w, h, '#e2c6a0'), tag(g, w * 0.05, h * 0.03, w * 0.8, h * 0.3, '#8d86c4', '#4b3f86', 12, 3), tag(g, w * 0.1, h * 0.36, w * 0.85, h * 0.36, '#efeae6', '#b3324e', 27, 3), scrawl(g, w * 0.1, h * 0.76, w * 0.7, h * 0.2, '#5c5590', 6); };
const upright = (text) => (g, w, h) => { ground(g, w, h, '#e6d21f'); [...text].forEach((c, k) => says(g, c, w / 2, (h * (k + 0.7)) / (text.length + 0.4), w * 0.8, 'plain', h / (text.length + 2), '#25231c')); };
function dshop(g, w, h) { ground(g, w, h, '#1d2c4c'); (g.fillStyle = '#c9302b'), g.fillRect(w * 0.04, h * 0.12, w * 0.27, h * 0.76); says(g, 'D', w * 0.175, h * 0.53, w * 0.2, 'plain', h * 0.7, '#f2f0ec', 800), says(g, 'SHOP', w * 0.61, h * 0.53, w * 0.5, 'plain', h * 0.58, '#e9eaec', 800); }

const GREY = 0xb6babd, STONE = 0xa7a196, BEIGE = 0xc9b48c;
/** The bollards of this crossing are blue, and the game has only dark ones. */
const blue = (front, o, us) => us.map((u) => [front, u, o, 0.09, -0.2, 0.95, 0x2c3f86]);
const floors = (n, gf, fh) => Array.from({ length: n }, (_, k) => [gf + fh * k, k + 1]);
const cosmo = {
  name: 'stournari-mpotasi cosmodata', at: AT, seed: 3169, levels: 6, gf: 4.6, fh: 3.1, back: 1, first: 1, sun: true, paint: BEIGE, slab: [0.2, 0xcfc6b2],
  flats: { rail: 'ornate', iron: 0x77736b, cloth: false },
  ring: [[-1.2, 29.1, 1], [2.9, 8.7, 1], [18, 11.7, 0], [13.9, 32.1, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 } },
  storeys: { 0: [[3.9, 'blind'], [14.6, 'flats'], [20.83, 'blind']], 1: [[4.3, 'blind'], [10.9, 'flats'], [15.42, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.6, 0, STONE, 0.45], ['N', 0, 5.4, -0.8, 4.6, 0, 0xd8c79e, 0.3], ['N', 5.4, null, -0.8, 4.6, 0, STONE, 0.3]],
  panes: [['N', 5.7, 8, 0.1, 3.1, 0.05, DOOR],
    ...floors(4, 4.6, 3.1).flatMap(([y, n]) => [['W', 1.3, 3, y, y + 3.05, 0.04, WINDOW, 0, 1, n], ['W', 16.2, 18.2, y, y + 3.05, 0.04, WINDOW, 0, 1, n], ['N', 1.6, 3.3, y, y + 3.05, 0.04, WINDOW, 0, 1, n], ['N', 12.2, 13.9, y, y + 3.05, 0.04, WINDOW, 0, 1, n]])],
  boxes: [['W', -0.5, 20.8, 3.35, 4.5, 0, 0.5, GREY], ['N', 10.2, 15.42, 3.36, 4.49, 0, 0.5, GREY], ['W', 2, 19, 16.72, 16.96, 0, 1.3, 0xcfc6b2], ['N', 0, 15.42, 16.71, 16.95, 0, 0.7, 0xcfc6b2],
    ['W', 15.75, 16.6, 2.6, 3.25, 0, 0.35, 0xcfcdc5], ['W', 19.8, 20.7, 2.6, 3.25, 0, 0.35, 0xcfcdc5], ...[[4.7, 2], [7.8, 2], [10.9, 1], [14, 0]].map(([y, k]) => ['W', 18.3, 19.1, y + 0.9, y + 1.5, 0, 0.32 + 0.01 * k, 0xd6d3ca]),
    ['N', 4.9, 5.05, 2.45, 2.65, 0, 1, 0x2f3432]],
  cloths: [['W', 6.2, 12.6, 16.6, 1.5, 0.9, 0xc98f45]],
  boards: [['W', 0, 5.3, 3.35, 4.5, 0.54, 'stournari-mpotasi sign', 0.4], ['W', 9.7, 15.6, 3.35, 4.5, 0.54, 'stournari-mpotasi sign', 0.4], ['N', 10.25, 15.4, 3.36, 4.49, 0.54, 'stournari-mpotasi sign', 0.4],
    ['W', 0.75, 3.1, 0.2, 3.3, 0.06, 'stournari-mpotasi stock', 0.3], ['W', 3.4, 5.95, 0.2, 3.3, 0.06, 'stournari-mpotasi stock', 0.3], ['W', 10, 12.6, 0.2, 3.3, 0.06, 'stournari-mpotasi stock', 0.3], ['W', 13.2, 15.65, 0.2, 3.3, 0.06, 'stournari-mpotasi stock', 0.3], ['N', 11.45, 12.95, 0.1, 3.3, 0.06, 'stournari-mpotasi stock', 0.3], ['N', 13.05, 14.6, 0.1, 3.3, 0.06, 'stournari-mpotasi stock', 0.3], ['W', 6.85, 9.4, 0.1, 3.3, 0.06, 'stournari-mpotasi business', 0.35],
    ...[[0.02, 0.7], [6.05, 6.8], [9.45, 9.95], [12.65, 13.15], [15.7, 16.5], [19.4, 20.7]].map(([a, z]) => ['W', a, z, 0, 3.3, 0.07, 'stournari-mpotasi posters']), ['N', 14.65, 15.38, 0, 3.3, 0.07, 'stournari-mpotasi posters'], ['N', 10.6, 11.4, 0, 3.3, 0.07, 'stournari-mpotasi posters'],
    ['W', 16.6, 19.3, 0, 3.2, 0.06, 'stournari-mpotasi blue'], ['N', 8.3, 10.4, 0, 3.2, 0.06, 'stournari-mpotasi portal'],
    ['N', 0.8, 4.2, 0, 2.9, 0.06, 'stournari-mpotasi black'], ['N', 0.7, 5.1, 3.1, 3.9, 0.06, 'stournari-mpotasi chemist'], ['N', 4.55, 5.35, 2.2, 3, 1.02, 'stournari-mpotasi cross', 0.9]],
  pictures: {
    'stournari-mpotasi sign': [600, 130, cosmodata], 'stournari-mpotasi stock': [270, 330, stock], 'stournari-mpotasi business': [270, 340, business], 'stournari-mpotasi posters': [90, 330, posters], 'stournari-mpotasi portal': [180, 270, portal],
    'stournari-mpotasi blue': [230, 270, shutter('#5d6d78', ['#3f8fb5', '#7c2530', 5], ['#26282b', '#c98a2e', 3], 88)], 'stournari-mpotasi black': [320, 270, shutter('#77756f', ['#d9d8d4', '#191a1c', 4], ['#a9abad', '#17181a', 4], 45)],
    'stournari-mpotasi chemist': plate(400, 74, '#e4d9ae', [['ΦΑΡΜΑΚΕΙΟ', 0.53, 'slab', 54, '#3a3322']]),
    'stournari-mpotasi cross': [90, 90, (g, w, h) => { ground(g, w, h, '#1d2622'), (g.fillStyle = '#14a04e'), g.fillRect(w * 0.34, 0, w * 0.32, h), g.fillRect(0, h * 0.34, w, h * 0.32), (g.strokeStyle = '#b8ffd0'), (g.lineWidth = 3), g.strokeRect(w * 0.42, h * 0.1, w * 0.16, h * 0.8), g.strokeRect(w * 0.1, h * 0.42, w * 0.8, h * 0.16); }],
  },
  street: [['clear', 'N', 3, 2.5, 3, 'tree'], ['mulberry', 'N', 2.4, 3, 1], ['mulberry', 'N', 9.6, 3, 1]],
  rounds: [...blue('N', 3.3, [8, 11, 12.7, 14.4]), ...blue('W', 1.7, [1, 3, 5, 7])],
  glows: [['W', 3.4, 1.2, 3, 2.8, 1.9, 1.1], ['W', 11.4, 1.2, 3, 2.8, 1.9, 1], ['N', 13, 1.2, 3, 2.6, 1.9, 1]],
};

const CREAM = 0xe0d0a8;
const west = {
  name: 'stournari-mpotasi west', at: AT, seed: 3170, levels: 7, gf: 4.5, fh: 3.05, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.2, 0xd6ccb4],
  flats: { rail: 'bars', iron: 0x3a3835, cloth: false },
  ring: [[-20.5, 4.6, 1], [-5.8, 7.6, 1], [-8, 18.1, 0], [-22.7, 15.2, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[0.7, 'blind'], [6.4, 'flats'], [10, 'blind'], [15, 'flats']], 1: [[0.6, 'blind'], [5, 'flats'], [9.9, 'flats'], [10.75, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.5, 0, 0xbdb198, 0.45], ['E', 0, null, -0.8, 4.5, 0, 0xb0a792, 0.6]],
  panes: floors(5, 4.5, 3.05).map(([y, n]) => ['N', 7.3, 9.1, y, y + 3, 0.04, WINDOW, 0, 1, n]),
  boxes: [['N', -0.6, 10.3, 4.2, 4.42, 0, 0.9, 0xc2b8a2], ['E', 0, 10.75, 4.21, 4.41, 0, 0.9, 0xc2b8a2]],
  boards: [['N', 0.1, 10, 3.15, 4.15, 0.12, 'stournari-mpotasi sign', 0.3], ['E', 5.9, 10.7, 3.2, 4.15, 0.12, 'stournari-mpotasi sign', 0.3],
    ['N', 0.75, 4.75, 0, 3.05, 0.06, 'stournari-mpotasi teal'], ['N', 5.4, 9.7, 0, 3.05, 0.06, 'stournari-mpotasi pale'], ['N', 0.02, 0.7, 0, 3.1, 0.07, 'stournari-mpotasi posters'], ['N', 10.7, 13.2, 0, 3.4, 0.06, 'stournari-mpotasi portal'],
    ['E', 7.6, 10, 0.2, 3.1, 0.06, 'stournari-mpotasi stock', 0.3], ['E', 0.6, 5.4, 0, 3.2, 0.06, 'stournari-mpotasi black'], ['E', 5.9, 7.2, 0, 3.05, 0.06, 'stournari-mpotasi blue']],
  pictures: {
    'stournari-mpotasi sign': [600, 130, cosmodata], 'stournari-mpotasi posters': [90, 330, posters], 'stournari-mpotasi portal': [180, 270, portal], 'stournari-mpotasi stock': [270, 330, stock],
    'stournari-mpotasi black': cosmo.pictures['stournari-mpotasi black'], 'stournari-mpotasi blue': cosmo.pictures['stournari-mpotasi blue'],
    'stournari-mpotasi teal': [320, 244, shutter('#3f9c8c', ['#d8c64a', '#3a6b4c', 3], ['#c2476f', '#1d1b22', 4], 19)], 'stournari-mpotasi pale': [340, 244, shutter('#b9b2a0', ['#8e8a84', '#33302f', 5], ['#d8d3c6', '#a5452f', 3], 57)],
  },
  street: [['orange', 'N', 8.6, 3, 1.3]],
  rounds: [...blue('N', 3.3, [0.8, 2.6]), ...blue('E', 1.7, [9.8, 7.8, 5.8])],
  glows: [['E', 8.8, 1.2, 3, 2, 1.9, 0.8]],
};

const spot = {
  name: 'stournari-mpotasi spot', at: AT, seed: 3165, levels: 7, gf: 4.4, fh: 3.05, back: 1, first: 1, sun: true, paint: 0xcdbb94, slab: [0.2, 0xcfc4aa],
  flats: { rail: 'bars', iron: 0x4a4742, cloth: false },
  ring: [[-30.3, 2.7, 1], [-20.5, 4.6, 0], [-23.9, 21.1, 2], [-33.6, 19.1, 0]],
  frames: { N: { wall: 0 } }, storeys: { 0: [[0.4, 'blind'], [5, 'flats'], [9.6, 'flats'], [9.98, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.4, 0, 0xc4b188, 0.45]],
  panes: [], boxes: [],
  boards: [['N', 0.1, 2.5, 3.05, 4, 0.1, 'stournari-mpotasi service'], ['N', 0.15, 2.45, 0, 3, 0.06, 'stournari-mpotasi black'], ['N', 2.9, 5.2, 0, 3.4, 0.06, 'stournari-mpotasi portal'], ['N', 5.75, 9.8, 0, 2.7, 0.06, 'stournari-mpotasi green'], ['N', 5.7, 9.85, 3, 3.75, 0.1, 'stournari-mpotasi spot']],
  pictures: {
    'stournari-mpotasi service': plate(240, 95, '#a19a86', [['Cosmodata', 0.32, 'slab', 38, '#e6e2d6'], ['SERVICE', 0.73, 'plain', 34, '#b3262b']]), 'stournari-mpotasi black': cosmo.pictures['stournari-mpotasi black'], 'stournari-mpotasi portal': [180, 270, portal],
    'stournari-mpotasi green': [360, 240, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#c4502a'), f.addColorStop(0.45, '#c9a52e'), f.addColorStop(1, '#3f7a3c'), (g.fillStyle = f), g.fillRect(0, 0, w, h), tag(g, w * 0.08, h * 0.12, w * 0.84, h * 0.74, '#b7b93a', '#26401f', 31, 4), (g.fillStyle = 'rgba(0,0,0,.18)'); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2); }],
    'stournari-mpotasi spot': [400, 72, (g, w, h) => { ground(g, w, h, '#4b4745'), (g.fillStyle = '#a8a59d'), g.fillRect(w * 0.34, 0, w * 0.36, h), says(g, 'spot', w * 0.52, h * 0.46, w * 0.3, 'plain', h * 0.8, '#1b1a1a', 800); }],
  },
  street: [['clear', 'N', 5, 2.5, 5, 'tree'], ['mulberry', 'N', 3.6, 3, 1.1]],
};

const YELLOW = 0xe4d096, BAND = 0xd8c68f, RED = 0x7d3a34;
const long = (ring, k) => { const a = ring[k], b = ring[(k + 1) % ring.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
const yard = [[-7.1, -18.5, 2], [4.5, -16.2, 2], [6.5, -26.2, 2], [-3.3, -28.1, 2], [-2, -34.3, 2], [0.4, -33.8, 2], [8.3, -73.1, 2], [5.4, -73.7, 2], [6.9, -81.2, 2], [11.7, -80.2, 2], [12.3, -82.9, 2], [17, -82, 0], [19.9, -96.8, 0], [32.4, -94.3, 1], [26.9, -67, 1], [21.4, -39.7, 1], // two corners more than the wall has: a piece of a wall may not lie far from a corner
  [15.9, -12.4, 2], [11.9, -13.2, 1], [9.55, -1.27, 1], [-3.85, -3.87, 2], [-1.9, -13.9, 2], [-7.8, -15.1, 0]];
const singles = [0.95, 2.2, 3.4, 4.65, 5.85], right = [[8.5, 9.5], [10.1, 12.1], [12.6, 13.4]];
const school = {
  name: 'stournari-mpotasi school', at: AT, seed: 27679, levels: 4, gf: 4.7, fh: 3.9, back: 0, first: 1, sun: true, paint: YELLOW, slab: [0.2, BAND], ring: yard,
  frames: { T: { wall: 18 }, S: { wall: 17 }, B: { wall: 13 }, C: { wall: 14 }, D: { wall: 15 }, L: { wall: 18, from: [-6, 0], to: [0, 0] }, G: { wall: 18, from: [13.65, 0], to: [17.65, 0] }, H: { wall: 18, from: [17.65, 0], to: [17.65, -12] }, K: { wall: 18, from: [13.65, -12], to: [17.65, -12] } },
  storeys: Object.fromEntries(yard.map((_, k) => [k, [[long(yard, k), 'blind']]])),
  plain: [['T', 0, null, -0.8, 4.7, 0, YELLOW, 0.2], ['S', 0, null, -0.8, 4.7, 0, 0xe2c6a0, 0.3], ...['B', 'C', 'D'].map((f) => [f, 0, null, -0.8, 4.7, 0, YELLOW, 0.3])],
  panes: [...floors(3, 4.7, 3.9).flatMap(([y, n]) => [...singles.map((u) => ['T', u - 0.48, u + 0.48, y + 0.95, y + 3.05, 0.05, BIG, OFFICE, 1, n]), ...right.map(([a, z]) => ['T', a, z, y + 0.95, y + 3.05, 0.05, BIG, OFFICE, z - a > 1.5 ? 2 : 1, n])]),
    ...[[1.9, 0], [5.6, 1], [9.5, 2], [13.4, 3]].flatMap(([y, n]) => ['B', 'C', 'D'].flatMap((f) => [2, 11, 20].map((u) => [f, u, u + 6.5, y, y + 2, 0.05, BIG, OFFICE, 4, n])))],
  boxes: [
    ['L', 0, 6, -0.8, 5.3, -10.1, -0.02, YELLOW], ['L', 0, 6, 5.3, 5.6, -10.1, 0.25, BAND], ['L', 0, 6, 4.3, 4.42, -0.02, 0.06, BAND],
    ['T', 0, 13.65, 15.9, 16.4, 0, 0.35, BAND], ['T', 0, 7, 16.4, 17.5, -11, -0.05, YELLOW], ['T', 0, 13.65, 1.25, 1.37, 0, 0.07, BAND],
    ...floors(3, 4.7, 3.9).flatMap(([y]) => [['T', 0.3, 6.5, y + 0.75, y + 0.92, 0, 0.16, BAND], ['T', 8.3, 13.6, y + 0.75, y + 0.92, 0, 0.16, BAND]]),
    ...[[0.9, 2.1], [3.2, 4.5], [5.3, 6.4]].map(([a, z]) => ['T', a, z, 0.25, 0.95, 0, 0.03, 0x55564f]),
    ...[[0.3, 2.6], [3.2, 5.8]].map(([a, z]) => ['L', a, z, -0.4, 0.32, 0, 0.6, RED]), ...[[0.4, 2.8], [3.6, 6], [8.4, 10], [11.2, 13.2]].map(([a, z]) => ['T', a, z, -0.4, 0.32, 0.04, 0.65, RED]),
    ['T', 7.44, 7.56, 0, 15.9, 0, 0.1, 0xc3b482], ['G', 0, 4, -0.8, 2.15, -0.3, 0, 0x8f7f78], ['H', 0.3, 12, -0.8, 2.15, -0.3, 0, 0x8f7f78], // the street climbs: at the garden the pavement lies some 1.45 m above that of the front
  ],
  rails: [['G', 0, 4, 2.15, 1.7, -0.15, 'bars', 0x2b2d2b], ['H', 0.1, 12, 2.15, 1.7, -0.15, 'bars', 0x2b2d2b]],
  boards: [['L', 0.6, 2.6, 2.3, 3.9, 0.02, 'stournari-mpotasi wide'], ['L', 3.2, 5.4, 2.3, 3.9, 0.02, 'stournari-mpotasi wide'], ...singles.map((u) => ['T', u - 0.48, u + 0.48, 1.9, 3.9, 0.05, 'stournari-mpotasi narrow']), ['T', 8.5, 9.5, 1.9, 3.9, 0.05, 'stournari-mpotasi narrow'], ['T', 10.1, 12.1, 1.9, 3.9, 0.05, 'stournari-mpotasi wide'], ['T', 12.6, 13.4, 1.9, 3.9, 0.05, 'stournari-mpotasi narrow'],
    ['G', 0.02, 3.98, 1.42, 2.13, 0.03, 'stournari-mpotasi garden'], ['H', 0.32, 7, 1.42, 2.13, 0.03, 'stournari-mpotasi garden'], ['S', 0.6, 3.6, 2.2, 6.2, 0.04, 'stournari-mpotasi mural']],
  pictures: { 'stournari-mpotasi wide': [200, 180, lattice(8)], 'stournari-mpotasi narrow': [100, 200, lattice(4)], 'stournari-mpotasi garden': [500, 90, garden], 'stournari-mpotasi mural': [240, 320, mural] },
  street: [['mulberry', 'L', 1.6, 1.6, 0.8], ['mulberry', 'T', 0.6, 1.6, 1.1], ['mulberry', 'T', 4.6, 1.6, 0.8], ['orange', 'T', 8, 1.3, 0.8], ['mulberry', 'T', 12.6, 1.6, 1], ['cypress', 'K', 1.6, 8.6, 1.8], ['cypress', 'K', 1.8, 6.6, 1.7], ['cypress', 'K', 2.8, 4, 1.8], ['thicket', 'K', 2.6, 10.4, 0.5], ['thicket', 'K', 2.9, 2, 0.5], ['bush', 'T', 9.2, 0.35, 0.45], ['bush', 'T', 12.2, 0.35, 0.6], ['bush', 'L', 4.5, 0.3, 0.45]],
};

const wing = {
  name: 'stournari-mpotasi wing', at: AT, seed: 24887, levels: 3, gf: 4.7, fh: 4.1, back: 0, first: 1, sun: true, paint: YELLOW, slab: [0.2, BAND],
  ring: [[-9.75, -5.07, 1], [-19.35, -6.97, 0], [-16.6, -20.4, 2], [-7.1, -18.5, 2]],
  frames: { N: { wall: 0 }, E: { wall: 3 } }, storeys: { 0: [[9.79, 'blind']], 2: [[9.69, 'blind']], 3: [[13.69, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.7, 0, YELLOW, 0.2], ['E', 0, null, -0.8, 4.7, 0, YELLOW]],
  panes: floors(2, 4.7, 4.1).flatMap(([y, n]) => [1.7, 4.9, 8.1].map((u) => ['N', u - 0.6, u + 0.6, y + 0.9, y + 3.1, 0.05, BIG, OFFICE, 1, n])),
  boxes: [['N', 0, 9.79, 12.6, 13, 0, 0.4, BAND], ['N', 0, 9.79, 1.25, 1.37, 0, 0.07, BAND], ...floors(2, 4.7, 4.1).flatMap(([y]) => [1.7, 4.9, 8.1].map((u) => ['N', u - 0.75, u + 0.75, y + 0.72, y + 0.88, 0, 0.14, BAND]))],
  boards: [1.7, 4.9, 8.1].map((u) => ['N', u - 0.6, u + 0.6, 1.9, 3.9, 0.05, 'stournari-mpotasi narrow']), pictures: { 'stournari-mpotasi narrow': [100, 200, lattice(4)] },
  street: [['mulberry', 'N', 3, 1.6, 1], ['mulberry', 'N', 8, 1.6, 0.9]],
};

const units = [[0.4, 3.1], [3.6, 6.4], [6.85, 9.6], [13.45, 16.1], [16.7, 19.3], [19.95, 22.4]];
const shops = {
  name: 'stournari-mpotasi shops', at: AT, seed: 3150, levels: 6, gf: 4.6, fh: 3.1, back: 0, first: 1, sun: true, paint: 0xe3c99c, slab: [0.22, 0xd9d2c3],
  flats: { rail: 'bars', iron: 0x8b8780, cloth: false },
  ring: [[18, 11.7, 1], [41.3, 16.3, 0], [39.7, 24.5, 2], [36.3, 23.8, 2], [34.5, 32.8, 2], [24.3, 30.8, 2], [25.3, 25.8, 2], [23.1, 25.3, 2], [22, 30.5, 2], [14.5, 29, 0]],
  frames: { N: { wall: 0 } }, storeys: { 0: [[0.2, 'blind'], [6.7, 'flats'], [9.7, 'blind'], [13.4, 'flats'], [16.5, 'blind'], [22.9, 'flats'], [23.75, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.6, 0, 0xcfc0a0, 0.4]],
  panes: floors(5, 4.6, 3.1).flatMap(([y, n]) => [['N', 7.5, 9.2, y, y + 3.05, 0.04, WINDOW, 0, 1, n], ['N', 14.1, 15.8, y, y + 3.05, 0.04, WINDOW, 0, 1, n]]),
  boxes: [['N', 0, 23.7, 19.95, 20.2, 0, 1.2, 0xc9bda3], ...[[0.35, 2.5], [5.4, 3.65], [9.7, 3.75], [13.5, 3.75]].map(([u, y]) => ['N', u, u + 0.95, y, y + 0.68, 0.1, 0.45, 0xd8d5cc])],
  boards: [['N', 1.4, 3.1, 0, 2.95, 0.06, 'stournari-mpotasi navy'], ['N', ...units[1], 0, 3, 0.06, 'stournari-mpotasi soot'], ['N', ...units[2], 0, 3.2, 0.06, 'stournari-mpotasi rose'], ['N', ...units[3], 0, 3.1, 0.06, 'stournari-mpotasi violet'], ['N', ...units[4], 0, 3, 0.06, 'stournari-mpotasi rust'], ['N', ...units[5], 0, 3.1, 0.06, 'stournari-mpotasi violet'],
    ['N', 10.25, 12.9, 0, 3.5, 0.06, 'stournari-mpotasi iron'], ['N', 1.4, 3.1, 3.35, 3.95, 0.12, 'stournari-mpotasi yellow'], ['N', 3.5, 5.35, 3.4, 4.3, 0.1, 'stournari-mpotasi cafe'], ['N', 6.85, 9.6, 3.5, 4.3, 0.12, 'stournari-mpotasi dshop'], ['N', 15.1, 17.8, 3.4, 4.2, 0.12, 'stournari-mpotasi dshop'],
    ['N', 3.15, 3.5, 0.3, 2.9, 0.09, 'stournari-mpotasi strip'], ['N', 19.5, 19.85, 0.3, 3, 0.09, 'stournari-mpotasi strip'], ['N', 22.5, 22.9, 0.3, 3.1, 0.09, 'stournari-mpotasi strip']],
  pictures: {
    'stournari-mpotasi navy': [170, 290, shutter('#3a4468', ['#8a3340', '#232740', 3], ['#a13c44', '#c9b9b2', 3], 73)], 'stournari-mpotasi soot': [250, 270, shutter('#5d5852', ['#8b8882', '#2b2927', 4], ['#a3a19c', '#2e2c2b', 4], 29)], 'stournari-mpotasi rose': [250, 290, shutter('#3d7d48', ['#dcd8d0', '#3a3a38', 5], ['#c8545a', '#5d1a22', 3], 37)],
    'stournari-mpotasi violet': [250, 290, shutter('#8a5a80', ['#c3b456', '#5b2c58', 4], ['#b9a94e', '#6d2f62', 4], 91)], 'stournari-mpotasi rust': [230, 270, shutter('#8d7560', ['#c98a58', '#4a3a30', 4], ['#a99a88', '#b5572e', 4], 66)],
    'stournari-mpotasi iron': [250, 330, iron], 'stournari-mpotasi yellow': [170, 60, (g, w, h) => { ground(g, w, h, '#e3cc1c'), (g.fillStyle = '#23221e'), g.fillRect(w * 0.12, h * 0.6, w * 0.7, h * 0.16), scrawl(g, w * 0.15, h * 0.18, w * 0.6, h * 0.28, '#2b2a24', 7); }],
    'stournari-mpotasi cafe': plate(200, 97, '#23211f', [['CAFE', 0.36, 'plain', 36, '#b9aa84'], ['– – – –', 0.74, 'plain', 20, '#8a8270']]), 'stournari-mpotasi dshop': [280, 82, dshop], 'stournari-mpotasi strip': [40, 290, upright('SERVICE')],
  },
  street: [['clear', 'N', 1.8, 3.1, 1.5, 'tree'], ['clear', 'N', 9.3, 3, 1.5, 'tree'], ['mulberry', 'N', 0.7, 3, 0.9], ['mulberry', 'N', 18.7, 3, 1.1], ['scooter', 'N', 10, 2.2, 90], ...[4.2, 7, 9, 12.5, 14.5].map((u) => ['bollard', 'N', u, 3.3])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_21': { 3169: cosmo, 3170: west, 3165: spot, 27679: school, 24887: wing, 3150: shops } };
