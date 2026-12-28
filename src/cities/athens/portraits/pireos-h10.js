// Πειραιώς, the block wrapped in banners at the mouth of a side street. Measured on Mapillary 1898495360524585 and 547744290768305 (January 2023).
// Only the front on Πειραιώς and the first metres of the side street are in the photos: the other walls are left to the game. The side street is wall 4: fronts run against the ring.
// The map says 7 storeys, the photos show 5 under one eave.
import { BIG, OFFICE, SHOP, SMALL, ground, says } from './draw.js';

// The ring in facts.txt is relative to this point, one metre west of the one in the order.
const AT = [-3232, 870];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slope = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const left = (g, text, x, y, wide, size, col, weight = 700) => { says(g, text, -999, -999, wide, 'plain', size, col, weight); (g.textAlign = 'left'), g.fillText(text, x, y, wide); };

const RED = '#d8402f', PINK = '#d9405a', DARK = '#33292c';
/** The strip under the red banner; its phone numbers are left out. */
const strip = (g, w, h) => { (g.fillStyle = DARK), g.fillRect(0, h * 0.8, w, h * 0.2); };
function pink(g, w, h) {
  slope(g, 0, 0, w, h, '#e04a62', PINK), strip(g, w, h);
  [['ΜΕΛΕΤΗ', 'Δημοτικού-Γυμνασίου', 0.05], ['ΜΕΣΗ ΕΚΠΑΙΔΕΥΣΗ', 'Γυμνάσιο-Λύκειο-ΕΠΑΛ', 0.2], ['ΞΕΝΕΣ ΓΛΩΣΣΕΣ', '', 0.33]].forEach(([a, b, x], k) => {
    const y = h * (0.12 + 0.25 * k); left(g, '✓ ' + a, w * x, y, w * 0.62, h * 0.1, '#fff'); if (b) left(g, b, w * (x + 0.06), y + h * 0.11, w * 0.62, h * 0.085, '#3a1a20', 500);
  });
}
function prisma(g, w, h) {
  slope(g, 0, 0, w, h, '#dc4632', RED), strip(g, w, h);
  (g.fillStyle = '#231f20'), g.beginPath(), g.arc(w * 0.14, h * 0.39, h * 0.23, 0, 7), g.fill();
  (g.fillStyle = '#f3efe9'), g.beginPath(), g.arc(w * 0.14, h * 0.39, h * 0.16, 0, 7), g.fill();
  (g.fillStyle = '#e8762c'), g.beginPath(), g.moveTo(w * 0.14, h * 0.24), g.lineTo(w * 0.2, h * 0.39), g.lineTo(w * 0.14, h * 0.54), g.fill();
  (g.fillStyle = '#231f20'), g.fillRect(w * 0.132, h * 0.24, w * 0.016, h * 0.3);
  g.fillRect(w * 0.29, h * 0.06, w * 0.66, h * 0.16), says(g, 'Φ Ρ Ο Ν Τ Ι Σ Τ Η Ρ Ι Α', w * 0.62, h * 0.145, w * 0.62, 'plain', h * 0.12, '#fff');
  (g.lineJoin = 'round'), (g.strokeStyle = '#231f20'), (g.lineWidth = 9), (g.font = `900 ${h * 0.44}px sans-serif`), (g.textAlign = 'center'), (g.textBaseline = 'middle'), g.strokeText('πρισμα', w * 0.6, h * 0.44, w * 0.62), (g.fillStyle = '#f6f2ee'), g.fillText('πρισμα', w * 0.6, h * 0.44, w * 0.62);
  (g.fillStyle = '#f1ece8'), g.beginPath(), g.moveTo(0, h * 0.8), g.lineTo(w, h * 0.8), g.lineTo(w * 0.95, h), g.lineTo(w * 0.05, h), g.fill(), says(g, 'ΣΠΟΥΔΕΣ ΣΤΗΝ ΕΥΡΩΠΗ', w * 0.5, h * 0.9, w * 0.8, 'plain', h * 0.16, '#c9302b', 800);
}
const redEnd = (g, w, h) => { ground(g, w, h, RED), strip(g, w, h), (g.fillStyle = '#231f20'), g.fillRect(0, 0, 3, h * 0.8), g.fillRect(w * 0.08, h * 0.06, w * 0.8, h * 0.14); (g.fillStyle = '#f1ece8'); for (const y of [0.36, 0.54]) for (let k = 0; k < 9; k++) g.fillRect(w * (0.1 + 0.085 * k), h * y, w * 0.06, h * 0.06); };
function klimi(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#24609f'), f.addColorStop(0.45, '#2a86b4'), f.addColorStop(1, '#2fa3bd'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  says(g, 'Αποτρίχωση με laser Alexandrite', w * 0.55, h * 0.17, w * 0.66, 'slab', h * 0.17, '#eef6fa', 500), says(g, 'KLIMI LASER', w * 0.56, h * 0.55, w * 0.68, 'slab', h * 0.42, '#f7fbfc', 500);
  (g.fillStyle = '#eef6fa'); for (const a of [-0.9, -0.3, 0.4]) g.beginPath(), g.ellipse(w * 0.17 + a * 14, h * 0.4, w * 0.012, h * 0.17, a, 0, 7), g.fill();
  (g.fillStyle = 'rgba(240,248,250,.75)'); for (let k = 0; k < 12; k++) g.fillRect(w * (0.22 + 0.055 * k), h * 0.87, w * 0.04, h * 0.045);
}
function music(g, w, h) {
  slope(g, 0, 0, w, h, '#4a1714', '#1f0f10'); const r = dice(9);
  for (let k = 0; k < 9; k++) (g.fillStyle = ['#b5422b', '#8f2a20', '#d08a3a', '#5c1c18'][k % 4]), g.beginPath(), g.ellipse(w * (0.08 + 0.105 * k), h * (0.35 + 0.4 * r()), w * 0.05, h * 0.27, r() * 2, 0, 7), g.fill();
  (g.strokeStyle = '#e0b070'), (g.lineWidth = 2); for (let k = 0; k < 6; k++) { const x = w * (0.1 + 0.15 * k); g.beginPath(), g.moveTo(x, h * 0.05), g.lineTo(x + w * 0.06, h * 0.9), g.stroke(); }
}
const odeio = (g, w, h) => { ground(g, w, h, '#1d191b'), says(g, 'ΣΥΓΧΡΟΝΟ', w * 0.56, h * 0.27, w * 0.72, 'plain', h * 0.2, '#b23a35', 500), says(g, 'ΩΔΕΙΟ ΑΤΤΙΚΗΣ', w * 0.56, h * 0.48, w * 0.72, 'plain', h * 0.13, '#e8e2da'), (g.fillStyle = '#8d8884'), g.fillRect(w * 0.25, h * 0.66, w * 0.6, 3), g.fillRect(w * 0.3, h * 0.77, w * 0.5, 3); };
/** The photo on it shows a dancer: here only the light round one. */
const dance = (g, w, h) => { ground(g, w, h, '#1c1517'); const f = g.createRadialGradient(w * 0.5, h * 0.62, 4, w * 0.5, h * 0.62, w * 0.42); f.addColorStop(0, '#c9b3ab'), f.addColorStop(0.5, '#7a5753'), f.addColorStop(1, '#1c1517'), (g.fillStyle = f), g.fillRect(0, 0, w, h), says(g, 'σχολή χορού', w * 0.5, h * 0.13, w * 0.9, 'plain', h * 0.16, '#f0ebe6'); };
const board = (back, ink, cross) => (g, w, h) => { ground(g, w, h, back), (g.fillStyle = ink); for (let k = 0; k < 4; k++) g.fillRect(w * (cross ? 0.28 : 0.1), h * (0.16 + 0.2 * k), w * (cross ? 0.62 : 0.8) * (k % 2 ? 0.8 : 1), h * 0.07); if (cross) (g.fillStyle = '#c8322e'), g.fillRect(w * 0.12, h * 0.25, w * 0.04, h * 0.5), g.fillRect(w * 0.07, h * 0.42, w * 0.14, h * 0.16); };
const clinic = (g, w, h) => { board('#e9e9e6', '#8a8f98', true)(g, w, h), (g.fillStyle = '#e9e9e6'), g.fillRect(w * 0.24, 0, w * 0.76, h * 0.5), says(g, 'ΠΑΘΟΛΟΓΙΚΟ ΙΑΤΡΕΙΟ', w * 0.6, h * 0.3, w * 0.7, 'plain', h * 0.28, '#30425e'); };

function loungeSign(g, w, h) {
  ground(g, w, h, '#3a2420'); const r = dice(5); for (let x = 0; x < w; x += 11) (g.fillStyle = ['#432a25', '#33201d', '#4b302a'][Math.floor(r() * 3)]), g.fillRect(x, 0, 10, h * 0.84);
  says(g, 't', w * 0.38, h * 0.36, 60, 'plain', h * 0.62, '#d9492f', 800), says(g, 'lounge', w * 0.52, h * 0.4, w * 0.26, 'plain', h * 0.46, '#ded6cf', 500), says(g, 'the coffee side of town', w * 0.53, h * 0.72, w * 0.2, 'plain', h * 0.09, '#c9beb6', 500);
  (g.fillStyle = '#d5d2cc'), g.fillRect(0, h * 0.84, w, h * 0.06), (g.fillStyle = '#4a4543'), g.fillRect(0, h * 0.9, w, h * 0.1);
}
function lounge(g, w, h) {
  ground(g, w, h, '#1b1816'), slope(g, 0, 0, w, h, '#2e2a26', '#14110f'); (g.fillStyle = '#4b4643'), g.fillRect(0, 0, w, h * 0.09), says(g, 'Coffee Bar  -  Snack Bar  -  Juice Bar', w * 0.5, h * 0.05, w * 0.55, 'plain', h * 0.06, '#d8d2ca', 500);
  slope(g, w * 0.3, h * 0.45, w * 0.6, h * 0.25, 'rgba(120,115,105,.35)', 'rgba(40,36,32,.1)');
  (g.fillStyle = 'rgba(190,200,200,.4)'); for (let k = 1; k < 7; k++) g.fillRect((w * k) / 7, h * 0.09, 2, h * 0.87);
  for (const x of [0.4, 0.75]) says(g, 'lounge', w * x, h * 0.55, 60, 'plain', h * 0.05, '#a9a29a', 500);
  [['ΠΩΛΕΙΤΑΙ', 0.2], ['ΕΝΟΙΚΙΑΖΕΤΑΙ', 0.41]].forEach(([t, y]) => { (g.fillStyle = '#ecebe6'), g.fillRect(w * 0.04, h * y, w * 0.18, h * 0.19), says(g, t, w * 0.13, h * (y + 0.06), w * 0.165, 'plain', h * 0.07, '#b3322e', 800), (g.fillStyle = '#5a5f73'), g.fillRect(w * 0.06, h * (y + 0.12), w * 0.14, h * 0.025); });
  (g.fillStyle = '#b9bab6'), g.fillRect(0, h * 0.965, w, h * 0.035);
}
function wing(g, w, h) {
  ground(g, w, h, '#5f6d7a'), slope(g, w * 0.08, h * 0.2, w * 0.84, h * 0.76, '#3a332c', '#1d1916'); const r = dice(3);
  for (let k = 0; k < 420; k++) { const right = k % 3; (g.fillStyle = ['#8a5a2c', '#a8743a', '#6b4422'][k % 3]), g.fillRect(w * (right ? 0.64 + 0.24 * r() : 0.2 + 0.2 * r()), h * (0.24 + 0.62 * r()), 5, 8); }
  (g.fillStyle = '#7d4a33'), g.fillRect(w * 0.66, h * 0.87, w * 0.22, h * 0.09), (g.fillStyle = '#5f6d7a'), g.fillRect(w * 0.49, h * 0.2, w * 0.05, h * 0.8);
}
function arch(g, w, h) {
  ground(g, w, h, '#b8ac98'), (g.fillStyle = '#5f6d7a'), g.fillRect(0, h * 0.9, w, h * 0.1);
  const half = (a, b, c) => { (g.fillStyle = c), g.beginPath(), g.ellipse(w / 2, h * 0.92, a, b, 0, Math.PI, 0), g.fill(); };
  half(w * 0.5, h * 0.9, '#6b7a72'), half(w * 0.46, h * 0.8, '#1f4a38'), (g.strokeStyle = '#6f8a7a'), (g.lineWidth = 3);
  for (let k = 1; k < 8; k++) { const a = (Math.PI * k) / 8; g.beginPath(), g.moveTo(w / 2, h * 0.92), g.lineTo(w / 2 - Math.cos(a) * w * 0.46, h * 0.92 - Math.sin(a) * h * 0.8), g.stroke(); } half(w * 0.12, h * 0.24, '#6f8a7a');
}
function entry(g, w, h) {
  ground(g, w, h, '#5f6d7a'), slope(g, w * 0.07, h * 0.03, w * 0.86, h * 0.93, '#3c4a48', '#1c2423'); (g.fillStyle = 'rgba(200,215,210,.35)'); for (const x of [0.35, 0.66]) g.fillRect(w * x, h * 0.03, 2, h * 0.93);
  for (let row = 0; row < 4; row++) for (let k = 0; k < 2; k++) { const red = row === 2, x = w * (0.12 + 0.36 * k), y = h * (0.07 + 0.085 * row); (g.fillStyle = red ? '#c4303a' : row === 3 && !k ? '#4a2226' : '#dfe1de'), g.fillRect(x, y, w * 0.34, h * 0.075); if (red) says(g, 'πρισμα', x + w * 0.19, y + h * 0.038, w * 0.24, 'plain', h * 0.05, '#fff'); else (g.fillStyle = '#77808a'), g.fillRect(x + 8, y + h * 0.03, w * 0.24, 3); }
}
function sports(g, w, h) {
  ground(g, w, h, '#17171a'); const r = dice(21), n = 7, b = w / n;
  for (let k = 0; k < n; k++) {
    const x = k * b; slope(g, x + 4, h * 0.05, b - 8, h * 0.9, '#2b2a2c', '#121214');
    if (k === 3) { slope(g, x + 8, h * 0.18, b - 16, h * 0.8, '#6b6860', '#2c2a28'); continue; }
    if (k < 3) for (let y = 0; y < 9; y++) { (g.fillStyle = '#5a5854'), g.fillRect(x + 6, h * (0.17 + 0.088 * y), b - 12, 2); for (let j = 0; j < 6; j++) (g.fillStyle = ['#c9c6c0', '#3f4148', '#8c8a88', '#a33a34', '#46607c'][Math.floor(r() * 5)]), g.fillRect(x + 8 + (j * (b - 16)) / 6, h * (0.135 + 0.088 * y), 10, 6); }
    else for (let j = 0; j < 9; j++) (g.fillStyle = ['#d0cdc6', '#2f3136', '#7b7f86', '#a53d36', '#35506e'][Math.floor(r() * 5)]), g.fillRect(x + 8 + (j * (b - 16)) / 9, h * (j % 2 ? 0.25 : 0.55), 8, h * 0.24);
  }
  (g.fillStyle = '#0c0c0e'); for (let k = 0; k <= n; k++) g.fillRect(k * b - 4, 0, 8, h); g.fillRect(0, 0, w, h * 0.06), g.fillRect(0, h * 0.96, w, h * 0.04);
}
function psb(g, w, h) {
  ground(g, w, h, '#111113'); (g.fillStyle = '#f2f2f0'); for (const [x, a] of [[0.05, 0.05], [0.13, 0.07]]) g.beginPath(), g.moveTo(w * x, h * 0.62), g.lineTo(w * (x + 0.03), h * 0.16), g.lineTo(w * (x + a + 0.03), h * 0.16), g.lineTo(w * (x + a), h * 0.62), g.fill();
  says(g, 'PSB', w * 0.13, h * 0.8, w * 0.16, 'plain', h * 0.2, '#f2f2f0', 800); [['PREMIUM', 0.2], ['SPORTS', 0.5], ['BRANDS', 0.79]].forEach(([t, y]) => left(g, t, w * 0.33, h * y, w * 0.63, h * 0.31, '#f4f4f2', 800));
}

const BEIGE = 0xcbbda3, TRIM = 0xd6cab4, STEEL = 0x5f6d7a, BLACK = 0x1a1a1c;
const floors = [4.6, 7.55, 10.5, 13.45];
const posts = [-0.7, 4.3, 8.9, 13.4, 17.8];
const block = {
  name: 'pireos-h10 banners', at: AT, seed: 4929, levels: 5, gf: 4.6, fh: 2.95, back: 0, first: 1, paint: BEIGE, slab: [0.24, TRIM], worn: 0.3,
  ring: [[7.1, -11.4, 2], [-7.5, 11, 1], [-16.8, 5.7, 1], [-15.7, -8.1, 1], [-0.5, -17.9, 1]],
  frames: {
    B: { wall: 1 }, R: { wall: 2 }, N: { wall: 3 }, W: { wall: 4 },
    L: { wall: 3, from: [2.4, 0], to: [5.4, 1.6] }, F: { wall: 3, from: [5.4, 1.6], to: [12, 1.6] }, FR: { wall: 3, from: [12, 1.6], to: [12, 1.25] }, G: { wall: 3, from: [12, 1.25], to: [15.4, 1.25] },
    P: { wall: 3, from: [15.4, 1.25], to: [27, 1.25] }, PR: { wall: 3, from: [27, 1.25], to: [27, -4.5] }, PB: { wall: 3, from: [27, -4.5], to: [21.5, -4.5] },
  },
  flats: { rail: 'wall', cloth: false },
  storeys: { 3: [[18.09, 'blind']], 4: [[5.6, 'flats'], [10, 'blind']] },
  plain: [['B', 0, null, -0.8, 4.6, 0, 0xa99d88], ['W', 0, null, -0.8, 4.6, 0, 0x8d8377], ['N', 0, null, -0.8, 4.6, 0, 0xa8a49b], ['R', 0, null, -0.8, 4.6, 0, 0xa99d88],
    ['L', 0, null, -0.8, 4.3, 0, STEEL], ['F', 0, null, -0.8, 4.75, 0, STEEL], ['FR', 0, null, -0.8, 4.75, 0, STEEL], ['G', 0, null, -0.8, 4.3, 0, STEEL], ['P', 0, null, -0.8, 4.3, 0, BLACK], ['PR', 0, null, -0.8, 4.3, 0, BLACK], ['PB', 0, null, -0.8, 4.3, 0, BLACK]],
  panes: [
    ['W', 1, 4.4, 0.1, 3, 0.04, SHOP, SMALL, 2], ['W', 5.6, 9, 0.1, 3, 0.04, SHOP, SMALL, 2],
    ['N', 1, 8.6, 5.5, 7.1, 0.04, BIG, OFFICE, 4, 1], ['N', 8.9, 9.8, 5.5, 7.1, 0.04, BIG, OFFICE, 1, 1], ['N', 12.5, 16.2, 5.4, 7.1, 0.04, BIG, OFFICE, 3, 1],
    ['N', 1, 9, 11, 12.9, 0.04, BIG, OFFICE, 5, 3], ['N', 9.4, 11.9, 11, 12.7, 0.04, BIG, OFFICE, 2, 3], ['N', 12.3, 16.4, 11, 12.7, 0.04, BIG, OFFICE, 3, 3],
    ['N', 1.6, 4.8, 13.9, 15.6, 0.04, BIG, OFFICE, 3, 4], ['N', 5.2, 9, 13.9, 15.6, 0.04, BIG, OFFICE, 3, 4], ['N', 9.4, 14.1, 13.9, 15.6, 0.04, BIG, OFFICE, 4, 4],
  ],
  boxes: [
    ...floors.flatMap((y) => [['N', -0.8, 18.6, y - 0.25, y, 0, 1.1, TRIM], ['N', -0.8, 18.6, y, y + 0.5, 0.98, 1.1, TRIM], ['W', 5.6, 10.75, y - 0.25, y, 0, 1.1, TRIM], ['W', 5.6, 10.75, y, y + 0.5, 0.98, 1.1, TRIM], ['N', 18.48, 18.6, y, y + 0.9, 0, 0.98, TRIM]]),
    ...[4.6, 10.5, 13.45].flatMap((y) => posts.map((u) => ['N', u, u + 0.4, y, y + 0.9, 0.95, 1.13, TRIM])),
    ['N', -0.95, 18.7, 16.25, 16.55, 0, 1.3, TRIM], ['W', 0, 10.9, 16.26, 16.54, 0, 1.3, TRIM],
    ['W', 0, 0.5, -0.8, 4.35, 0, 0.12, BEIGE], ['W', 4.7, 5.3, -0.8, 4.35, 0, 0.12, BEIGE], ['W', 9.3, 9.9, -0.8, 4.35, 0, 0.12, BEIGE],
    ['F', 0, 6.6, 4.6, 4.76, -1.6, 0.06, STEEL], ['F', 0, 0.16, -0.8, 4.6, 0, 0.12, STEEL], ['F', 6.44, 6.6, -0.8, 4.6, 0, 0.12, STEEL], ['G', 3.24, 3.4, -0.8, 4.2, 0, 0.12, STEEL],
    ['P', 0, 11.6, 4.3, 4.42, -5.7, 0.9, BLACK], ...Array.from({ length: 20 }, (_, k) => ['P', 0.05 + 0.6 * k, 0.15 + 0.6 * k, 4.42, 4.6, -1, 1.2, 0x3b2a22]), ...[0, 3.8, 7.7, 11.46].map((u) => ['P', u, u + 0.14, -0.8, 4.3, 0.7, 0.84, BLACK]),
  ],
  floors: [['N', [[2.4, 0], [5.4, 0], [5.4, 1.6], [2.42, 0.02]], 4.29, true, STEEL]],
  rails: [['N', 0, 18, 11, 0.45, 1.04, 'bars', 0x3d3a36], ['N', 0, 18, 13.95, 0.45, 1.04, 'bars', 0x3d3a36], ['N', 8.9, 18, 5.1, 0.4, 1.04, 'bars', 0x3d3a36]],
  boards: [
    ['N', -0.8, 5.4, 7.3, 10.35, 1.18, 'h10pink'], ['N', 5.4, 14, 7.3, 10.35, 1.18, 'h10prisma'], ['N', 14, 18.6, 7.3, 10.35, 1.18, 'h10red'], ['W', 5.7, 10.8, 7.3, 10.35, 1.18, 'h10pink'],
    ['N', -0.8, 9.1, 11.3, 13.2, 1.18, 'h10klimi'], ['W', 5.7, 10.8, 11.3, 13.2, 1.18, 'h10klimi'],
    ['N', -0.8, 5.3, 5.2, 7.2, 1.16, 'h10music'], ['N', 5.3, 8.8, 5.2, 7.2, 1.16, 'h10odeio'], ['N', 9.9, 12.3, 5.3, 7.25, 1.16, 'h10dance'], ['W', 5.7, 10.8, 5.2, 7.2, 1.16, 'h10music'],
    ['N', 12.8, 15.4, 11.2, 11.9, 1.18, 'h10clinic'], ['N', 6.8, 8.7, 14.1, 14.8, 1.18, 'h10cross'], ['N', 9.4, 12, 14.1, 14.85, 1.18, 'h10notice'], ['N', 14.8, 18, 14.1, 16.1, 1.18, 'h10old'],
    ['F', 0, 6.6, 3.45, 4.75, 0.14, 'h10sign'], ['F', 0.17, 6.43, 0, 3.4, 0.05, 'h10lounge'], ['L', 0, 3.4, 0, 3.9, 0.05, 'h10wing'], ['G', 0, 3.4, 4.05, 5.2, 0.14, 'h10arch'], ['G', 0.05, 3.22, 0, 4.05, 0.05, 'h10entry'],
    ['P', 0.05, 11.55, 0, 3.7, 0.05, 'h10sports', 0.25], ['P', 3.6, 8.6, 3.5, 4.75, 1.24, 'h10psb', 0.5],
  ],
  pictures: {
    h10pink: [420, 216, pink], h10prisma: [680, 240, prisma], h10red: [220, 156, redEnd], h10klimi: [640, 126, klimi], h10music: [320, 110, music], h10odeio: [220, 126, odeio], h10dance: [150, 122, dance],
    h10clinic: [200, 54, clinic], h10cross: [130, 48, board('#ecebe7', '#8a8f98', true)], h10notice: [180, 52, board('#e6dfe0', '#8d6a78', false)], h10old: [200, 124, board('#a99f8a', '#8b816e', false)],
    h10sign: [640, 126, loungeSign], h10lounge: [560, 304, lounge], h10wing: [230, 264, wing], h10arch: [300, 102, arch], h10entry: [270, 344, entry], h10sports: [700, 226, sports], h10psb: [440, 110, psb],
  },
  glows: [['P', 5.8, 1.4, 4, 3, 2.2, 1.2]],
  street: [['clear', 'N', 15.4, 10.7, 3.5, 'tree'], ['orange', 'W', 5.4, 2.1], ['orange', 'W', 0.6, 2.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '5_30': { 4929: block } };
