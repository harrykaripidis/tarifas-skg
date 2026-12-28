// Σόλωνος with Εμμανουήλ Μπενάκη. Measured on Mapillary 401500761465723, 696469234943597, 735556507582080, 530230398678495, 740550153995461, 1141568323286566, 3143786559211948, 319758280184486 (April 2022),
// 357984433040657, 3157325054583659, 790099595726877 (April 2022) and 272153301660042, 350105440306679 (November 2021). See src/world/portrait.js for what the numbers are.
// The map gives the purple block 3.6 m of Σόλωνος that belong to the low old house beside it: the party wall has been moved there in both rings.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-133, -1025];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Unreadable writing with a spray can: n strokes of one hand inside a place. */
const spray = (g, r, x, y, w, h, n, col, thick) => {
  (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round'), (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) { const a = x + (w * (k + 0.1)) / n, b = w / n; g.beginPath(), g.moveTo(a, y + h * r()); for (let j = 0; j < 3; j++) g.quadraticCurveTo(a + b * r() * 1.3, y + h * r(), a + b * r(), y + h * r()); g.stroke(); }
};
/** Fat sprayed letters that nobody can read: they overlap, lean and have eyes. */
const bubble = (g, r, x, y, w, h, n, fill, ink, thick) => {
  const b = w / n; g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    const a = x + b * k, t = y + h * 0.14 * r(), d = y + h * (0.88 + 0.12 * r()), s = b * (0.35 * r() - 0.1), e = b * 1.16;
    g.beginPath(), g.moveTo(a + s, t), g.lineTo(a + e + s * 0.5, t + h * 0.1 * r()), g.lineTo(a + e * (0.7 + 0.2 * r()), y + h * (0.4 + 0.2 * r())), g.lineTo(a + e, d), g.lineTo(a + e * 0.55, d - h * 0.16 * r()), g.lineTo(a, d), g.lineTo(a + b * 0.18, y + h * 0.5), g.closePath();
    (g.fillStyle = fill), g.fill(), (g.strokeStyle = ink), (g.lineWidth = thick), g.stroke(), g.beginPath(), g.ellipse(a + b * 0.55, y + h * (0.3 + 0.12 * r()), b * 0.16, h * 0.07, 0.4, 0, 7), g.stroke();
    g.beginPath(), g.moveTo(a + b * 0.4, y + h * 0.66), g.lineTo(a + b * (0.6 + 0.3 * r()), y + h * 0.72), g.stroke();
  }
};
const slats = (g, x, y, w, h, col, dark, step) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 2; k < y + h; k += step) g.fillRect(x, k, w, step * 0.3); };
const netting = (g, x, y, w, h, col, a) => {
  g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.3), g.beginPath();
  for (let k = -h; k < w + h; k += a) g.moveTo(x + k, y), g.lineTo(x + k + h * 0.6, y + h), g.moveTo(x + k + h * 0.6, y), g.lineTo(x + k, y + h);
  g.stroke(), g.restore();
};
const mesh = (back) => (g, w, h) => { const f = g.createLinearGradient(0, 0, w * 0.4, h); f.addColorStop(0, back), f.addColorStop(1, '#34383a'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(225,225,220,.16)'), g.fillRect(w * 0.1, h * 0.55, w * 0.5, h * 0.3), netting(g, 0, 0, w, h, '#cfcac2', 9), (g.strokeStyle = '#a79c90'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); };

const PINK = '#d8167c', BEIGE = 0xddc9b6, BEIGES = '#ddc9b6', PLUM = 0x6b1a43;
const circles = (back, ink, low) => (g, w, h) => {
  ground(g, w, h, back); const n = low ? h * 0.3 : h * 0.48;
  ['di', 'se', 'ño'].forEach((t, k) => { const x = low ? w * 0.13 + k * n * 2.05 : w * (0.17 + 0.33 * k), y = low ? h * 0.34 : h / 2; (g.fillStyle = ink), g.beginPath(), g.arc(x, y, n, 0, 7), g.fill(), says(g, t, x, y, n * 1.7, 'plain', n * 1.1, back === BEIGES ? '#ffffff' : back, 400); });
  if (low) says(g, 'γάμος βάπτιση', w * 0.26, h * 0.78, w * 0.46, 'plain', h * 0.2, '#ffffff'), (g.fillStyle = '#f3c4dc'), g.fillRect(w * 0.525, 0, 2, h), says(g, 'Καλλιτεχνικό Τυπογραφείο', w * 0.77, h * 0.35, w * 0.42, 'plain', h * 0.16, '#ffffff', 400), spray(g, dice(5), w * 0.6, h * 0.6, w * 0.32, h * 0.18, 7, '#ffd9ec', 1.5);
};
function electric(g, w, h) {
  ground(g, w, h, '#f1eee6'), (g.fillStyle = '#c3202b'), g.fillRect(0, h * 0.87, w, h * 0.13), says(g, 'ΗΛΕΚΤΡΙΚΑ ΕΙΔΗ', w / 2, h * 0.12, w * 0.94, 'slab', h * 0.21, '#c3202b', 800), says(g, 'ΕΜΠΟΡΙΟ   ΕΠΙΣΚΕΥΗ   ΕΓΚΑΤΑΣΤΑΣΗ', w / 2, h * 0.937, w * 0.9, 'plain', h * 0.085, '#ffffff');
  [...'ΗΛΕΚΤΡΟΝΙΚΑ'].forEach((c, k) => says(g, c, w * 0.035, h * (0.27 + 0.055 * k), 20, 'plain', h * 0.06, '#1e7a4a')), [...'ΤΗΛΕΦΩΝΙΚΑ'].forEach((c, k) => says(g, c, w * 0.965, h * (0.27 + 0.06 * k), 20, 'plain', h * 0.065, '#1e7a4a'));
  const r = dice(23);
  for (let j = 0; j < 4; j++) for (let k = 0; k < 9; k++) {
    const x = w * (0.11 + 0.097 * k), y = h * (0.33 + 0.155 * j), a = h * (0.035 + 0.025 * r()); (g.fillStyle = ['#3b3d40', '#8d9296', '#b3322f', '#5c6a72', '#c98f2e'][Math.floor(5 * r())]);
    g.beginPath(), k % 3 ? g.ellipse(x, y, a, a * 0.8, r(), 0, 7) : g.rect(x - a, y - a * 0.7, a * 2, a * 1.4), g.fill(), g.fillRect(x - 2, y, 4, a * 1.7), (g.fillStyle = '#e8e6e0'), g.beginPath(), g.arc(x, y, a * 0.4, 0, 7), g.fill();
  }
}
function wares(g, w, h) {
  ground(g, w, h, '#3a3230'); const r = dice(31); for (let k = 0; k < 70; k++) (g.fillStyle = ['#a7443c', '#c9b28a', '#6d7f86', '#d8d2c4', '#5b3a34'][k % 5]), g.fillRect(w * (0.1 + 0.8 * r()), h * (0.15 + 0.16 * Math.floor(5 * r())), 6 + 14 * r(), 10 + 12 * r());
  netting(g, 0, 0, w, h, '#c4bcb2', 11);
  const strip = (x, a, text, col) => { (g.fillStyle = '#eeeae0'), g.fillRect(x, 0, a, h), [...text].forEach((c, k) => says(g, c, x + a / 2, h * (0.06 + (0.9 * k) / text.length), a, 'plain', Math.min(a * 0.85, (h * 0.85) / text.length), col)); };
  strip(0, w * 0.075, 'ΗΛΕΚΤΡΙΚΑ', '#c3202b'), strip(w * 0.56, w * 0.07, 'ΗΛΕΚΤΡΙΚΑ', '#c3202b'), strip(w * 0.63, w * 0.13, '', ''), strip(w * 0.925, w * 0.075, 'ΤΗΛΕΦΩΝΙΚΑ', '#c3202b');
  for (let k = 0; k < 8; k++) (g.fillStyle = ['#55585b', '#b3322f', '#8d9296'][k % 3]), g.beginPath(), g.ellipse(w * (0.67 + 0.05 * (k % 2)), h * (0.09 + 0.115 * k), 13, 10, k, 0, 7), g.fill();
}
/** Years of posters, one over the other and torn off again. */
const torn = (seed) => (g, w, h) => {
  ground(g, w, h, '#77786f'); const r = dice(seed), c = ['#c9c5b8', '#8ea3a0', '#5d6b6c', '#b7aa98', '#a34a4c', '#3d4a58', '#d6d2c8', '#93877a'];
  for (let k = 0; k < 170; k++) { const x = w * r(), y = h * r(), a = 12 + 34 * r(), b = 10 + 40 * r(); (g.fillStyle = c[Math.floor(8 * r())]), g.beginPath(), g.moveTo(x, y), g.lineTo(x + a, y + 8 * r()), g.lineTo(x + a * (0.6 + 0.4 * r()), y + b), g.lineTo(x - 5, y + b * r()), g.fill(); }
  spray(g, r, w * 0.05, h * 0.35, w * 0.9, h * 0.35, 9, '#1f2022', 3), spray(g, r, w * 0.3, h * 0.6, w * 0.4, h * 0.3, 4, '#a5202a', 4);
};
/** The grey shutters of the arcade: red letters above, white and green ones below. */
function shutters(g, w, h) {
  slats(g, 0, 0, w, h, '#6d6660', '#4d4844', 6); const r = dice(77);
  spray(g, r, w * 0.03, h * 0.6, w * 0.94, h * 0.36, 16, '#2f5a4c', 5), spray(g, r, w * 0.05, h * 0.66, w * 0.9, h * 0.26, 12, '#23262a', 2.5);
  for (const x of [0.03, 0.53]) for (const y of [0.07, 0.21]) for (let k = 0; k < 6; k++) { const a = w * (x + 0.07 * k), b = w * 0.05, t = h * y, d = h * 0.11; (g.strokeStyle = '#b0232c'), (g.lineWidth = 5), g.beginPath(), g.moveTo(a, t + d), g.lineTo(a + b * 0.1, t), g.moveTo(a, t + d * r()), g.lineTo(a + b, t + d * r()), g.moveTo(a + b, t), g.lineTo(a + b * r(), t + d), g.stroke(); }
  bubble(g, r, w * 0.04, h * 0.37, w * 0.4, h * 0.21, 4, '#8f2630', '#dcb3ae', 4), bubble(g, r, w * 0.55, h * 0.37, w * 0.4, h * 0.25, 3, '#d08a2c', '#2a1c1a', 5);
  (g.fillStyle = '#2e2b29'), g.fillRect(w * 0.48, 0, w * 0.025, h);
}
const post = (seed, red = '#b9262d') => (g, w, h) => {
  ground(g, w, h, '#cdc7bc'); const r = dice(seed);
  (g.fillStyle = '#27395f'), g.fillRect(w * 0.12, h * 0.36, w * 0.74, h * 0.15), (g.fillStyle = '#6fa3c8'), g.fillRect(w * 0.2, h * 0.38, w * 0.5, h * 0.05), (g.fillStyle = red), g.fillRect(w * 0.08, h * 0.55, w * 0.42, h * 0.16), (g.fillStyle = '#e9e7e0'), g.fillRect(w * 0.54, h * 0.54, w * 0.38, h * 0.13);
  (g.fillStyle = '#8b8a86'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.58, h * (0.555 + 0.018 * k), w * 0.3, 2);
  spray(g, r, w * 0.08, h * 0.22, w * 0.84, h * 0.09, 4, '#26262a', 2.5), spray(g, r, w * 0.08, h * 0.75, w * 0.84, h * 0.13, 4, '#26262a', 3);
};
const bills = (g, w, h) => {
  ground(g, w, h, '#cdc7bc'); const r = dice(29); (g.fillStyle = '#e9e7e0'), g.fillRect(w * 0.1, h * 0.6, w * 0.5, h * 0.1), (g.fillStyle = '#7fa6c4'), g.fillRect(w * 0.3, h * 0.42, w * 0.45, h * 0.08), (g.fillStyle = '#d9c23e'), g.fillRect(w * 0.12, h * 0.55, w * 0.4, h * 0.02);
  for (const y of [0.1, 0.27, 0.51, 0.72, 0.82]) spray(g, r, w * 0.08, h * y, w * 0.84, h * 0.07, 5, '#26262a', 2);
};
function fox(g, w, h) {
  ground(g, w, h, '#d9d3c3'); const x = w * 0.5, y = h * 0.3, a = h * 0.19; (g.fillStyle = '#c8281f'), g.beginPath(), g.moveTo(x, y + a * 1.1), g.bezierCurveTo(x - a * 2, y, x - a * 1.2, y - a * 1.5, x, y - a * 0.7), g.bezierCurveTo(x + a * 1.2, y - a * 1.5, x + a * 2, y, x, y + a * 1.1), g.fill();
  (g.fillStyle = '#efe9dc'); for (const s of [-1, 1]) g.beginPath(), g.moveTo(x + s * a * 0.15, y + a * 0.2), g.lineTo(x + s * a * 0.8, y - a * 0.2), g.lineTo(x + s * a * 0.5, y + a * 0.25), g.fill();
  (g.fillStyle = '#2f6f68'), g.beginPath(), g.ellipse(w * 0.55, h * 0.8, w * 0.2, h * 0.2, 0, 0, 7), g.fill(), spray(g, dice(9), w * 0.05, h * 0.55, w * 0.9, h * 0.35, 8, '#2b2c30', 3);
}
const WHITES = '#d9d4c9';
function bigTag(g, w, h) {
  ground(g, w, h, WHITES); const r = dice(12); spray(g, r, w * 0.1, 0, w * 0.85, h * 0.14, 12, '#4a4a4c', 2);
  const pale = (thick) => { (g.strokeStyle = '#b4b3ae'), (g.lineWidth = thick), g.stroke(); };
  for (let k = 0; k < 13; k++) { const x = w * (0.08 + 0.068 * k), y = h * (0.42 + 0.2 * (k % 2) + 0.08 * r()), a = w * (0.05 + 0.03 * r()), b = h * (0.2 + 0.1 * r()), t = r() * 1.4 - 0.7; g.beginPath(), g.ellipse(x, y, a, b, t, 0, 7), (g.fillStyle = '#1d1e20'), g.fill(), pale(2.5), g.beginPath(), g.ellipse(x, y, a * 0.45, b * 0.55, t, 5 * r(), 5 * r() + 3.4), pale(4); }
  for (let k = 0; k < 6; k++) { const x = w * (0.06 + 0.15 * k); g.beginPath(), g.moveTo(x, h * (0.3 + 0.5 * r())), g.lineTo(x + w * 0.1, h * (0.25 + 0.5 * r())), g.lineTo(x + w * 0.08, h * (0.5 + 0.35 * r())), (g.strokeStyle = '#1d1e20'), (g.lineWidth = 13), g.stroke(), pale(2); }
}
const tags = (g, w, h) => { ground(g, w, h, WHITES), spray(g, dice(41), w * 0.03, h * 0.15, w * 0.94, h * 0.7, 9, '#45464a', 3); };
function corner(g, w, h) {
  ground(g, w, h, '#efece4'), (g.fillStyle = '#24272a'), g.fillRect(w * 0.1, h * 0.07, w * 0.8, h * 0.86), spray(g, dice(8), w * 0.14, h * 0.42, w * 0.72, h * 0.18, 6, '#eceae4', 3);
  for (const [x, y, a, b, c] of [[0.13, 0.7, 0.24, 0.13, '#b8292b'], [0.42, 0.62, 0.22, 0.22, '#3a3533'], [0.42, 0.6, 0.22, 0.03, '#d9b63a'], [0.68, 0.64, 0.17, 0.2, '#c7a08a']]) (g.fillStyle = c), g.fillRect(w * x, h * y, w * a, h * b);
}
const port = (g, w, h) => { ground(g, w, h, WHITES), (g.fillStyle = '#8d8579'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.47, 0, 7), g.fill(), (g.fillStyle = '#2c2a2a'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.38, 0, 7), g.fill(); };
const wood = (g, w, h) => { slats(g, 0, 0, w, h, '#6b4334', '#472a21', 6), (g.fillStyle = '#54332a'), g.fillRect(w / 2 - 2, 0, 4, h); };
const grey = (g, w, h) => { slats(g, 0, 0, w, h, '#8b8d88', '#6a6c68', 5), (g.fillStyle = '#4c4d4b'), g.fillRect(w / 2 - 1, 0, 3, h); };
const vent = (g, w, h) => slats(g, 0, 0, w, h, '#a79f92', '#3a3733', 8);
const burgundy = (g, w, h) => { ground(g, w, h, '#4d2f31'); (g.strokeStyle = '#b9a9a4'), (g.lineWidth = 3), g.beginPath(); for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 4, x = Math.cos(a) * h * 0.17, y = Math.sin(a) * h * 0.17; g.moveTo(w / 2 - x, h * 0.42 - y), g.lineTo(w / 2 + x, h * 0.42 + y); } g.stroke(), g.beginPath(), g.arc(w / 2, h * 0.42, h * 0.2, 0, 7), g.stroke(); };
function sketch(g, w, h) { ground(g, w, h, '#dedcd4'), spray(g, dice(3), w * 0.38, h * 0.2, w * 0.42, h * 0.4, 4, '#55524e', 6), spray(g, dice(6), w * 0.08, h * 0.35, w * 0.22, h * 0.4, 5, '#4d4d4f', 2), spray(g, dice(14), w * 0.78, h * 0.5, w * 0.16, h * 0.3, 2, '#a08a2e', 3); }

const up = (n, f) => Array.from({ length: n }, (_, k) => k).flatMap(f);

const pf = (k) => 5 + 3.15 * k;
const IRON = { rail: 'ornate', iron: 0x2f2a2b, cloth: false };
const plum = {
  name: 'solonos-mpenaki plum', at: AT, seed: 9507, levels: 5, gf: 5, fh: 3.15, back: 0, first: 1, sun: true, paint: BEIGE, slab: [0.2, 0xe2d6c8], flats: IRON,
  ring: [[1.2, -3.6, 1], [-3.3, -10.1, 0], [7.1, -16.9, 0], [6, -18.9, 0], [16.3, -25.5, 0], [21.8, -16.9, 1]],
  frames: { S: { wall: 0 }, B: { wall: 5 } },
  storeys: { 0: [[2.6, 'flats'], [5.3, 'blind', { tint: PLUM }], [7.9, 'flats']], 5: [[0.8, 'blind'], [7.4, 'flats'], [12.8, 'blind', { tint: PLUM }], [22, 'flats'], [24.52, 'blind', { tint: PLUM }]] },
  plain: [['S', 0, null, -0.8, 5, 0, 0xd3bfac], ['B', 0, null, -0.8, 5, 0, 0xd8c5b2]],
  panes: [
    ...up(4, (k) => [['S', 3.35, 4.65, pf(k) + 1, pf(k) + 2.4, 0.09, SHOP, OFFICE], ['B', 9.3, 11.1, pf(k) + 1, pf(k) + 2.4, 0.09, SHOP, OFFICE]]),
    ['S', 2.55, 3.3, 0, 2.7, 0.05, DOOR], ['B', 14.4, 16.2, 0, 3, 0.05, DOOR], ['B', 18.2, 19, 0.2, 3.2, 0.05, SHOP, SMALL], ['B', 19.7, 20.5, 0.2, 3.2, 0.05, SHOP, SMALL],
  ],
  boxes: [
    ...up(4, (k) => [['S', 3.2, 4.8, pf(k) + 0.85, pf(k) + 2.55, 0, 0.07, 0xe9e2d8], ['B', 9.1, 11.3, pf(k) + 0.85, pf(k) + 2.55, 0, 0.07, 0xe9e2d8]]),
    ['S', 0, 8.9, 4.74, 4.98, 0, 1, 0x8a2146], ['B', 0, 24.5, 4.74, 4.98, 0, 1, 0x8a2146], ['S', 0, 8.6, 17.58, 17.82, 0, 0.7, 0xe2d6c8], ['B', 0, 24.5, 17.58, 17.82, 0, 0.7, 0xe2d6c8],
    ['B', 4.5, 5, -0.8, 4.7, 0, 0.12, 0xe0cdbb], ['B', 0, 0.5, -0.8, 4.7, 0, 0.12, 0xe0cdbb], ['S', 5.15, 5.5, -0.8, 4.7, 0, 0.12, 0xe0cdbb], ['B', 16.5, 17.8, -0.8, 3.4, 0, 0.12, 0xe4dfd6], ['B', 20.7, 21.2, -0.8, 3.4, 0, 0.12, 0xe0cdbb],
    ['B', 7.1, 7.95, 3.7, 4.3, 0, 0.4, 0xcfccc4], ['B', 14.4, 15.2, 3.7, 4.3, 0, 0.4, 0xcfccc4],
  ],
  boards: [
    ['B', 0.6, 4.4, 0, 3.4, 0.06, 'mesh', 0.1], ['B', 5.1, 8, 0, 3.4, 0.06, 'meshTan', 0.06], ['B', 1, 3.8, 3.6, 4.5, 0.08, 'circles', 0.25], ['B', 4.7, 6.95, 3.65, 4.25, 0.14, 'wedding', 0.25],
    ['B', 8.2, 14, 2.85, 4.72, 0.22, 'electric', 0.25], ['B', 8.2, 14, 0, 2.85, 0.07, 'wares', 0.12], ['B', 21.3, 24.4, 0, 3.3, 0.06, 'meshTan'],
    ['S', 5.6, 7.75, 0, 3.4, 0.06, 'mesh', 0.1], ['S', 5.4, 7.9, 3.5, 4.3, 0.15, 'magenta', 0.3], ['S', 3.4, 5.1, 0, 2.5, 0.06, 'meshTan'], ['S', 3.3, 5.1, 2.55, 3.6, 0.12, 'sketch', 0.1], ['S', 0.1, 2.1, 0, 2.5, 0.06, 'torn'],
  ],
  pictures: { mesh: [320, 286, mesh('#7c8480')], meshTan: [250, 290, mesh('#8d6f52')], circles: [300, 96, circles(BEIGES, PINK)], wedding: plate(240, 64, PINK, [['γάμος βάπτιση', 0.42, 'plain', 30, '#ffffff']]), magenta: [320, 102, circles(PINK, '#f6dbe8', true)], electric: [540, 174, electric], wares: [400, 197, wares], sketch: [180, 105, sketch], torn: [300, 240, torn(51)] },
  street: [['bollard', 'S', 3.6, 1], ['bollard', 'S', 6, 1]],
  glows: [['B', 2.5, 1.2, 3.4, 1.8, 2, 0.8], ['B', 11, 1.2, 3, 2.6, 2, 0.8]],
};

const old = {
  name: 'solonos-mpenaki old', at: AT, seed: 9508, levels: 2, gf: 4.1, fh: 3.9, back: 0, first: 1, sun: true, paint: 0xc8b5a0, slab: [0.2, 0xb8a793], worn: 0.4,
  ring: [[-3.3, -10.1, 1], [-14.3, -26.6, 0], [7.3, -40.6, 2], [10.1, -36.4, 2], [1.3, -30.6, 2], [7.5, -21.5, 0], [6, -18.9, 0], [7.1, -16.9, 0]],
  frames: { S: { wall: 0 } },
  storeys: { 0: [[19.83, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.1, 0, 0xbda997, 0.4]],
  panes: [['S', 12.7, 13.8, 0, 3, 0.09, DOOR], ['S', 17.7, 18.7, 0, 2.8, 0.09, SHOP, SMALL], ['S', 4.2, 5.4, 0, 3, 0.09, DOOR]],
  boxes: [
    ['S', 0, 19.8, 7.7, 8, 0, 0.4, 0xd3c4b0], ['S', 0, 19.8, 3.95, 4.1, 0, 0.08, 0xd3c4b0], ['S', 14.6, 18.2, 3.95, 4.12, 0.08, 0.95, 0xbcae9e],
    ...[15, 16.9, 12.4, 9.6, 6.8, 4, 1.4].map((u) => ['S', u - 0.14, u + 1.14, 4.12, 6.75, 0, 0.06, 0xd8cab8]), ...[12.6, 14.7, 16.1, 17.6, 9.4, 6.8, 4.1, 1.4].map((u) => ['S', u - 0.12, u + 1.42, -0.5, 3.15, 0, 0.06, 0xd0c1af]),
  ],
  rails: [['S', 14.65, 18.15, 4.12, 0.95, 0.9, 'ornate', 0x2b2829]],
  boards: [...[15, 16.9, 12.4, 9.6, 6.8, 4, 1.4].map((u) => ['S', u, u + 1, 4.2, 6.6, 0.09, 'grey']), ...[14.7, 16.1, 9.4, 6.8, 1.4].map((u) => ['S', u, u + 1.2, 0.7, 3, 0.09, 'grey']), ['S', 18.85, 19.6, 0.3, 2.6, 0.08, 'scraps']],
  pictures: { grey: [80, 170, grey], scraps: [75, 220, torn(19)] },
};

const cf = (k) => 4.6 + 3 * k, BROWN = 0x9a8872, POST = 0xcbc4b8;
const brown = {
  name: 'solonos-mpenaki brown', at: AT, seed: 11405, levels: 7, gf: 4.6, fh: 3, back: 0, first: 1, sun: true, paint: BROWN, slab: [0.2, 0xa39380], worn: 0.3,
  ring: [[-23, -6.6, 0], [-17.4, -6.5, 0], [-10.9, -10.3, 1], [-6.1, -1.1, 1], [-18.4, 7.6, 1], [-21, 8.5, 1], [-27.5, 5.3, 0]],
  // the two fronts do not meet at a right angle: the inner walls have different depths so that they do meet
  frames: { S: { wall: 2 }, B: { wall: 3 }, M: { wall: 4 }, O: { wall: 5 }, BI: { wall: 3, from: [0, -3], to: [12.1, -3] }, BE: { wall: 3, from: [0, 0], to: [0, -3] }, SI: { wall: 2, from: [2.57, -3.37], to: [10.35, -3.37] }, SE: { wall: 2, from: [10.35, -3.37], to: [10.35, 0] } },
  storeys: { 2: [[10.37, 'blind']], 3: [[15.07, 'blind']], 4: [[2.75, 'blind']], 5: [[7.25, 'flats']] },
  plain: [['M', 0, null, -0.8, 4.6, 0, 0x8d8071], ['O', 0, null, -0.8, 4.6, 0, 0x8d8071], ['BI', 0, null, -0.8, 4.6, 0, 0xcfc8b8, 0.5], ['BE', 0, null, -0.8, 4.6, 0, 0xb5ac9e, 0.5], ['SI', 0, null, -0.8, 4.6, 0, 0xbdb5a7, 0.5], ['SE', 0, null, -0.8, 4.6, 0, 0xa39b8f, 0.5]],
  panes: [...up(6, (k) => [[2.1, 4.4], [4.9, 7.2], [8.6, 10.8]].map(([a, z]) => ['B', a, z, cf(k) + 0.85, cf(k) + 2.5, 0.04, BIG, OFFICE, 1, k + 1])), ...up(6, (k) => [['S', 4.4, 7.2, cf(k) + 0.85, cf(k) + 2.5, 0.04, BIG, OFFICE, 1, k + 1]]), ['SI', 5, 6.6, 0, 2.8, 0.05, DOOR], ['BI', 9.4, 11.4, 0, 2.9, 0.05, DOOR], ['O', 1, 3, 0, 2.8, 0.05, DOOR]],
  boxes: [
    ...up(6, (k) => [['B', 1.9, 11, cf(k) + 0.6, cf(k) + 0.82, 0, 0.14, 0x877662], ['S', 4.1, 7.5, cf(k) + 0.6, cf(k) + 0.82, 0, 0.14, 0x877662], ['S', 5, 5.8, cf(k) + 0.05, cf(k) + 0.55, 0, 0.35, 0xbcb8ae]]),
    ...up(6, (k) => (k % 2 ? [['B', 7.4, 8.2, cf(k) + 0.9, cf(k) + 1.45, 0, 0.35, 0xbcb8ae]] : [])),
    ['S', 3.9, 4.15, 4.6, 22.6, 0, 0.3, 0x8f7e69], ['S', 7.45, 7.7, 4.6, 22.6, 0, 0.3, 0x8f7e69],
    ['B', 0, 0.55, -0.8, 4.2, -0.6, 0, POST], ['B', 4.7, 5.3, -0.8, 4.2, -0.6, 0, POST], ['B', 9.6, 10.2, -0.8, 4.2, -0.6, 0, POST], ['B', 14.45, 15.05, -0.8, 4.2, -0.6, 0, POST], ['S', 4.8, 5.4, -0.8, 4.2, -0.6, 0, POST], ['S', 9.65, 10.3, -0.8, 4.2, -0.6, 0, POST],
    ['B', 0, 15.05, 4.15, 4.58, -0.35, 0, 0x8b7a66], ['S', 0.4, 10.3, 4.15, 4.58, -0.35, 0, 0x8b7a66], ['B', 13.6, 15, -0.5, 1.05, 0.05, 0.6, 0x73736f],
  ],
  floors: [['B', [[0, 0], [15.07, 0], [12.1, -3.05], [0, -3.05]], 4.56, false, 0xa39b8f], ['S', [[0, 0], [10.35, 0], [10.35, -3.4], [2.57, -3.4]], 4.555, false, 0xa39b8f]],
  boards: [['BI', 6, 9.2, 0, 3.4, 0.06, 'fox'], ['BI', 0.2, 5.9, 0, 2.7, 0.06, 'torn'], ['SI', 0.05, 4.8, 0, 3, 0.06, 'torn2'], ['M', 0.2, 2.5, 0, 3, 0.06, 'torn2'], ['O', 3.6, 6.8, 0, 3, 0.06, 'shut'], ['B', 0.4, 1.6, 5.7, 6.6, 0.04, 'vent'], ['B', 14.47, 15.03, 0, 3.6, 0.02, 'post'], ['S', 4.82, 5.38, 0, 3.6, 0.02, 'post'], ['S', 9.67, 10.28, 0, 3.6, 0.02, 'post'], ['B', 9.62, 10.18, 0, 3.6, 0.02, 'post'], ['S', 0.02, 0.58, 0, 3.6, 0.03, 'post']],
  pictures: { fox: [300, 320, fox], torn: [320, 176, torn(5)], torn2: [280, 180, torn(88)], post: [70, 400, post(4)], vent: [80, 60, vent], shut: [90, 90, vent] },
  street: [['orange', 'B', 12.4, 0.6, 1], ['orange', 'B', 3.7, 0.6, 1], ['orange', 'B', 1.4, 0.6, 0.9], ['bollard', 'S', 3, 1.1], ['bollard', 'S', 6, 1.1], ['bollard', 'S', 8.6, 1.1]],
};

const wf = (k) => 3.9 + 3.15 * k, WHITE = 0xd9d4c9;
const white = {
  name: 'solonos-mpenaki white', at: AT, seed: 8792, levels: 6, gf: 3.9, fh: 3.15, back: 1, first: 1, sun: true, paint: WHITE, slab: [0.28, 0xe0dbd0], flats: { rail: 'ornate', iron: 0x34302e, cloth: false },
  ring: [[17.3, 21.9, 1], [5.2, 4.1, 1], [25.2, -9, 0], [31.8, 1.1, 1], [18.6, 21.9, 2]],
  frames: { S: { wall: 0 }, B: { wall: 1 }, Z: { wall: 3 } },
  storeys: { 0: [[5.6, 'blind'], [9.8, 'flats'], [12.8, 'blind'], [21.52, 'flats']], 1: [[8, 'flats'], [16.4, 'flats'], [23.91, 'blind']], 3: [[24.64, 'flats']] },
  plain: [['S', 0, null, -0.8, 3.9, 0, WHITE], ['B', 0, null, -0.8, 3.9, 0, WHITE], ['Z', 0, null, -0.8, 3.9, 0, WHITE]],
  panes: [['S', 7, 8.6, 0, 2.6, 0.05, DOOR], ['B', 12.6, 14.2, 0, 2.7, 0.05, DOOR], ['S', 13.5, 16.5, 0.2, 2.9, 0.05, BIG, SMALL], ['B', 2, 5, 0.2, 2.9, 0.05, BIG, SMALL], ['B', 7, 10, 0.2, 2.9, 0.05, BIG, SMALL], ['B', 17.3, 18.1, 1.6, 2.9, 0.05, SHOP, OFFICE]],
  boxes: [
    ...up(4, (k) => [['B', 21.8, 24.98, wf(k) - 0.25, wf(k) + 0.3, 0, 1.1, 0xe2ddd3], ['S', 0, 2.7, wf(k) - 0.25, wf(k) + 0.3, 0, 1.1, 0xe2ddd3], ['B', 16.7, 19, wf(k) - 0.1, wf(k) + 2.9, 0, 0.55, 0xdcd7cc], ['S', 10.2, 12.5, wf(k) - 0.1, wf(k) + 2.9, 0, 0.55, 0xdcd7cc]]),
    ['S', 0.5, 1.7, 1.3, 3.1, 0, 0.06, 0xefece4], ['S', 3.2, 4.5, 1.3, 3.1, 0, 0.06, 0xefece4],
    ['S', 0, 5.6, 16.42, 16.62, 0, 0.35, 0xe0dbd0], ['B', 16.4, 24.2, 16.42, 16.62, 0, 0.35, 0xe0dbd0],
  ],
  rails: up(4, (k) => [['B', 21.85, 24.9, wf(k) + 0.3, 0.55, 1.03, 'ornate', 0x34302e], ['S', -1, 2.65, wf(k) + 0.3, 0.55, 1.03, 'ornate', 0x34302e]]),
  boards: [
    ...up(4, (k) => [['B', 22, 23.5, wf(k) + 0.3, wf(k) + 2.4, 0.05, 'wood'], ['S', 0.4, 2.3, wf(k) + 0.3, wf(k) + 2.4, 0.05, 'wood'], ['S', 3.2, 5.1, wf(k) + 0.9, wf(k) + 2.4, 0.05, 'wood'], ['B', 16.9, 18.8, wf(k) + 0.95, wf(k) + 2.5, 0.58, 'wood'], ['S', 10.4, 12.3, wf(k) + 0.95, wf(k) + 2.5, 0.58, 'wood']]),
    ...[3.05, ...up(4, (k) => [wf(k) + 1.35])].map((y) => ['B', 19.75, 20.35, y, y + 0.6, 0.04, 'port']),
    ['B', 18.4, 22, 1.05, 2.75, 0.04, 'bigTag'], ['B', 22.2, 23.55, 1.35, 3.2, 0.07, 'corner', 0.08], ['S', 0.6, 1.6, 1.4, 3, 0.08, 'cellar'], ['S', 3.3, 4.4, 1.4, 3, 0.08, 'cellar'], ['S', 1.75, 3.15, 1.1, 2.5, 0.04, 'tags'], ['S', 4.6, 6.6, 0.7, 2.2, 0.04, 'tags'],
    ...[18.7, 19.7, 20.7].map((u) => ['B', u, u + 0.75, 0.25, 0.9, 0.05, 'cellar']), ['B', 22.3, 23.4, 0.15, 0.8, 0.05, 'cellar'], ['S', 0.5, 1.6, 0.15, 0.8, 0.05, 'cellar'], ['S', 3.3, 4.4, 0.15, 0.8, 0.05, 'cellar'],
  ],
  pictures: { wood: [130, 140, wood], port: [70, 70, port], bigTag: [380, 178, bigTag], tags: [200, 180, tags], corner: [150, 205, corner], cellar: [96, 96, (g, w, h) => { ground(g, w, h, '#232527'), (g.fillStyle = '#3a3d40'); for (let k = 1; k < 6; k++) g.fillRect((w * k) / 6 - 1, 0, 2, h); }] },
};

const tf = (k) => 4.6 + 3.05 * k, TAUPE = 0xb3a18d, PALE = 0xdedcd6;
const pillars = [0.05, 2.7, 5.3, 7.9, 12.5];
const arcade = {
  name: 'solonos-mpenaki arcade', at: AT, seed: 31583, levels: 6, gf: 4.6, fh: 3.05, back: 0, first: 1, sun: true, paint: TAUPE, slab: [0.24, 0xc6b9a8], flats: { rail: 'bars', iron: 0xcfc7ba, cloth: false },
  ring: [[2.3, 23.4, 2], [-5.3, 32.3, 2], [-7.8, 28.8, 0], [-16.3, 19.2, 1], [-1, 8.6, 1], [1, 11.1, 1], [3.1, 10.2, 1], [7.3, 16.4, 0]],
  // the map has the corner cut out as deep as the arcade is: the inner wall goes on from there
  frames: { B: { wall: 3 }, C: { wall: 4 }, N: { wall: 5 }, S: { wall: 6 }, I: { wall: 3, from: [0, -3.17], to: [13.2, -3.17] }, E: { wall: 3, from: [13.2, -3.17], to: [13.2, 0] }, SI: { wall: 6, from: [0, -1.6], to: [7.46, -1.6] }, SE: { wall: 6, from: [0, 0], to: [0, -1.6] } },
  storeys: { 3: [[4.5, 'blind'], [13.2, 'flats'], [18.61, 'blind', { tint: PALE }]], 4: [[3.2, 'blind']], 5: [[2.28, 'blind']], 6: [[5.7, 'flats'], [7.49, 'blind']] },
  plain: [['B', 13.2, null, -0.8, 4.6, 0, 0xcac5bb], ['N', 0, null, -0.8, 4.6, 0, 0x9c8f80], ['I', 0, null, -0.8, 4.6, 0, 0x84776b], ['E', 0, null, -0.8, 4.6, 0, 0xb5aa9c], ['SI', 0, null, -0.8, 4.6, 0, 0x4a423d], ['SE', 0, null, -0.8, 4.6, 0, 0xa39788]],
  panes: [
    ...up(5, (k) => [['B', 3.1, 4.2, tf(k) + 0.1, tf(k) + 2.4, 0.04, WINDOW, 0, 1, k + 1], ['C', 1, 2.2, tf(k) + 0.1, tf(k) + 2.4, 0.04, WINDOW, 0, 1, k + 1], ['B', 13.6, 18.3, tf(k) + 1, tf(k) + 2.4, 0.04, BIG, OFFICE, 3, k + 1]]),
    ['I', 8.1, 12.6, 0.1, 2.5, 0.05, BIG, SMALL, 2],
  ],
  boxes: [
    ...pillars.map((u) => ['B', u, u + 0.65, -0.8, 4.2, -0.65, 0, POST]), ['S', 6.75, 7.4, -0.8, 4.2, -0.65, 0, POST], ['S', 0.02, 1.1, -0.8, 4.2, -0.65, 0, POST], ['B', 13.25, 13.7, -0.8, 4.55, 0, 0.12, 0xd8d3c9], ['B', 18.1, 18.55, -0.8, 4.55, 0, 0.12, 0xd8d3c9],
    ['B', 0, 13.2, 4.15, 4.58, -0.35, 0, 0xa5937f], ['S', 0, 7.4, 4.15, 4.58, -0.35, 0, 0xa5937f], ['B', 8.55, 12.5, 2.45, 2.7, -0.3, 0.1, 0xb9b0a3],
  ],
  floors: [['B', [[0, 0], [13.2, 0], [13.2, -3.2], [0, -3.2]], 4.56, false, 0xa0968a], ['S', [[0, 0], [7.46, 0], [7.46, -1.65], [0, -1.65]], 4.555, false, 0x8d8378]],
  rails: up(5, (k) => [['B', 3, 4.3, tf(k) + 0.05, 0.9, 0.14, 'bars', 0xcfc7ba], ['C', 0.9, 2.3, tf(k) + 0.05, 0.9, 0.14, 'bars', 0xcfc7ba]]),
  boards: [
    ['I', 0.1, 3.9, 0, 3.4, 0.06, 'shutters'], ['I', 4.1, 7.9, 0, 3.4, 0.06, 'shutters'], ['B', 8.6, 10.4, 2.72, 4.12, -0.05, 'burgundy'], ['B', 10.65, 12.45, 2.72, 4.12, -0.05, 'burgundy'],
    ...pillars.map((u, k) => ['B', u + 0.02, u + 0.63, 0, 3.6, 0.02, k % 2 ? 'post' : 'bills']), ['S', 6.77, 7.38, 0, 3.6, 0.02, 'post'], ['S', 0.2, 0.9, 0, 3.6, 0.02, 'bills'], ['S', 6.72, 7.42, 3.65, 3.95, 0.04, 'street'],
    ['B', 13.8, 18, 0, 3.6, 0.05, 'garage'], ['SI', 1.4, 6.4, 0, 3, 0.05, 'garage'], ['N', 0.1, 2.2, 0, 3, 0.05, 'scraps'],
  ],
  pictures: { shutters: [360, 292, shutters], burgundy: [170, 130, burgundy], post: [70, 400, post(63)], bills: [70, 400, bills], street: plate(110, 48, '#1d3c80', [['ΕΜΜ.', 0.3, 'plain', 16, '#ffffff'], ['ΜΠΕΝΑΚΗ', 0.7, 'plain', 17, '#ffffff']]), garage: [160, 110, (g, w, h) => slats(g, 0, 0, w, h, '#4b3f3b', '#2c2523', 7)], scraps: [130, 170, torn(72)] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_22': { 9507: plum, 9508: old, 11405: brown, 8792: white, 31583: arcade } };
