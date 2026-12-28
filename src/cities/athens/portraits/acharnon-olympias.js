// Αχαρνών with Ολυμπίας. Measured on Mapillary 161036373050361, 392577979206005, 2173304656151201, 368979488341986 (9 April 2022), 501220078328329, 3331928337026691, 2088249501348737 (3 April 2022)
// and 392758755766339, 4789210591205546, 732090904452957, 163120259471844 (February 2022). See src/world/portrait.js for what the numbers are.
// The photos stand a little too near the walls on their map, so houses look narrower in them than they are: shops are stretched to the walls of the map.
import { BAKERY, BIG, CLOTHES, DOOR, MARKET, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-487, -3399];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
/** Small print that nobody can read. */
const strokes = (g, col, x, y, w, h, r) => { g.fillStyle = col; for (let a = x; a < x + w; ) { const b = h * (0.4 + r()); g.fillRect(a, y, Math.min(b, x + w - a), h), (a += b + h * 0.5); } };
const scrawl = (g, col, x, y, w, h, r, thick = 3) => { (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k <= 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 9, y + h * r(), x + (w * k) / 9, y + h * r()); g.stroke(); };
const lattice = (g, x, y, w, h, col, step) => { (g.strokeStyle = col), (g.lineWidth = 1.5), g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), g.beginPath(); for (let a = x - h; a < x + w; a += step) g.moveTo(a, y), g.lineTo(a + h, y + h), g.moveTo(a + h, y), g.lineTo(a, y + h); g.stroke(), g.restore(); };
const windows = (front, u0, u1, gf, fh, n) => Array.from({ length: n }, (_, k) => [front, u0, u1, gf + fh * k, gf + fh * (k + 1) - 0.02, 0.04, WINDOW, 0, 1, k + 1]);

// The closed shop: every bay is papered over with bills, layer on layer.
const bills = (seed) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, '#74756f');
  for (let k = 0; k < 70; k++) {
    const x = w * (r() * 1.1 - 0.12), y = h * (0.08 + 0.68 * r()), a = 26 + 34 * r(), b = 26 + 26 * r();
    box(g, ['#c9c9c3', '#bcc0be', '#d6d4cc', '#adb2b2', '#c3c8ca', '#d0ccbf', '#b3a9b6', '#c79aac'][Math.floor(r() * 7.3)], x, y, a, b);
    if (r() > 0.5) box(g, ['#8b8e90', '#94899f', '#a07a86', '#8c9aa3'][Math.floor(r() * 4)], x + 4, y + 4, a * 0.7, b * 0.35), strokes(g, '#96979a', x + 4, y + b * 0.65, a * 0.7, 2, r);
  }
  for (let k = 0; k < 45; k++) { // torn away in shreds, most of all near the pavement
    const x = w * r(), y = h * (0.1 + 0.86 * Math.sqrt(r())); g.fillStyle = ['#e2e0d9', '#8a8b84', '#d3d2cb', '#74756f'][k % 4];
    g.beginPath(), g.moveTo(x, y); for (let i = 1; i < 6; i++) g.lineTo(x + 26 * (r() - 0.3), y + 20 * (r() - 0.4)); g.fill();
  }
};
/** A window in its frame, the shutter let down over a part of it. */
const slats = (col, down) => (g, w, h) => { ground(g, w, h, '#d9d5ca'), shade(g, 6, 6, w - 12, h - 10, '#3d4547', '#1b2022'), box(g, col, 6, 6, w - 12, (h - 10) * down); for (let y = 9; y < (h - 10) * down; y += 5) box(g, 'rgba(40,32,24,.35)', 6, y, w - 12, 1.5); box(g, '#d9d5ca', w / 2 - 2, 6, 4, h - 10); };
function musses(g, w, h) {
  ground(g, w, h, '#4a4d4b'); for (const x of [0.005, 0.292, 0.61, 0.9]) box(g, '#aaa79e', w * x, 0, w * 0.04, h);
  // the letters are far broader than any face the game has
  [...'MUSSES'].forEach((c, k) => { for (const [d, col] of [[4, '#0d3a2b'], [0, '#23966f']]) g.save(), g.translate(w * (0.085 + 0.166 * k) + d, h * 0.54 + d * 0.6), g.scale(k ? 1.75 : 1.4, 1), says(g, c, 0, 0, w, 'slab', h * 1.12, col, 800), g.restore(); });
}

const PALE = 0xd3ccbd, GREY = 0xa9a69d, GREEN = 0x23886a, LEAF = 0x12a07c;
const bay = [[0.55, 2.55, 'billsA'], [3.1, 5.65, 'billsB'], [6.2, 9.2, 'billsC'], [9.8, 12.5, 'billsA'], [13.1, 16.2, 'billsB']];
// The wall shader gives this house orange window strips and striped balcony walls, which the real one has not: these are made by hand.
const rows = [0, 1, 2, 3].map((k) => 4.6 + 3.1 * k);
const closed = {
  name: 'acharnon-olympias musses', at: AT, seed: 24403, levels: 5, gf: 4.6, fh: 3.1, back: 0, first: 1, sun: true, paint: PALE, slab: [0.2, 0xc9c4b8], worn: 0.3,
  flats: { rail: 'bars', iron: 0xa3a39c, cloth: GREEN, stripes: false },
  ring: [[35.5, 24.3, 2], [25.3, 22.4, 2], [24.7, 24.3, 2], [8.2, 20.1, 1], [12.5, 3.9, 1], [38.3, 7.9, 0]],
  frames: { A: { wall: 3 }, O: { wall: 4 } },
  storeys: { 3: [[10.2, 'blind'], [16.76, 'flats']], 4: [[0.4, 'blind'], [9, 'flats'], [11.8, 'blind'], [23.4, 'flats'], [26.1, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.6, 0, 0x5c5e5b], ['O', 0, 17, -0.8, 4.6, 0, 0xa19c91, 0.5], ['O', 17, null, -0.8, 4.6, 0, 0x5c5e5b]],
  panes: [['O', 17.4, 18.8, 0, 2.8, 0.05, DOOR], ['O', 1, 4, 0.1, 3, 0.05, BIG, SMALL], ['O', 9.8, 12.2, 0.1, 3, 0.05, SHOP, SMALL]],
  boxes: [
    ...[[0, 0.5], [2.6, 3.05], [5.7, 6.15], [9.25, 9.75], [12.55, 13.05], [16.25, 16.8]].map(([a, z]) => ['A', a, z, -0.8, 4.6, 0, 0.14, GREY]),
    ...[[8.4, 9], [16.5, 17.1], [19.1, 19.6], [22, 22.5], [25.5, 26.1]].map(([a, z]) => ['O', a, z, -0.8, 4.6, 0, 0.14, GREY]),
    ...rows.flatMap((y) => [['A', 1.1, 7.5, y - 0.02, y + 0.18, 0, 1.3, 0xc9c4b8], ['A', 1.1, 1.15, y + 0.18, y + 1.1, 0, 1.25, 0xa3a39c], ['A', 7.45, 7.5, y + 0.18, y + 1.1, 0, 1.25, 0xa3a39c]]),
    ['A', 0, 16.76, 17, 17.25, 0, 0.7, 0xc9c4b8], ['O', 0, 26.1, 17, 17.25, 0, 0.7, 0xc9c4b8],
  ],
  rails: [['A', 0.5, 3.2, -0.1, 0.95, 5.2, 'bars', 0x2f302e], ...rows.map((y) => ['A', 1.1, 7.5, y + 0.18, 0.95, 1.26, 'bars', 0xa3a39c])],
  cloths: [['A', 1.4, 7.2, 16.75, 1.5, 1.2, LEAF], ['A', 1.4, 7.2, 13.65, 1.6, 1.4, LEAF], ['A', 1.4, 7.2, 7.45, 1.5, 0.5, GREEN], ['A', 10.5, 16.4, 16.75, 1.5, 1, LEAF], ['A', 10.5, 16.4, 7.45, 1.7, 1.1, GREEN], ['O', 12.4, 18, 13.65, 1.5, 0.6, GREEN], ['O', 1, 8.6, 7.45, 1.6, 1, 0x2c4f8a]],
  boards: [
    ...rows.flatMap((y) => [['A', 1.8, 3.5, y + 0.2, y + 2.45, 0.05, 'leaf'], ['A', 4.9, 6.6, y + 0.2, y + 2.45, 0.05, 'leaf'], ['A', 7.95, 9.75, y + 0.95, y + 2.4, 0.05, 'blind'], ['O', 9.5, 11.3, y + 0.95, y + 2.4, 0.05, 'blind'], ['O', 23.8, 25.6, y + 0.95, y + 2.4, 0.05, 'blind']]),
    ...bay.map(([a, z, name]) => ['A', a, z, 0.2, 3.35, 0.06, name]), ['A', 2.9, 14.2, 3.36, 4.5, 0.2, 'musses'], ['O', 19.65, 21.95, 0.2, 3.35, 0.06, 'billsA'], ['O', 22.55, 25.45, 0.2, 3.35, 0.06, 'billsC'], ['O', 13, 16.3, 3.1, 3.9, 0.1, 'blue'], ['O', 13, 16.3, 0, 3, 0.06, 'shutter'], ['O', 4.6, 8.2, 0, 3, 0.06, 'shutter']],
  pictures: { leaf: [110, 146, slats('#8a6f58', 0.45)], blind: [120, 96, slats('#a39a8a', 0.8)], billsA: [200, 230, bills(11)], billsB: [220, 230, bills(29)], billsC: [230, 230, bills(83)], musses: [700, 72, musses], blue: [200, 50, (g, w, h) => { ground(g, w, h, '#4f86a8'), strokes(g, '#dfe8ec', 20, 18, 150, 12, dice(5)); }], shutter: [150, 140, (g, w, h) => { ground(g, w, h, '#7d7a73'); for (let y = 3; y < h; y += 7) box(g, '#55524c', 0, y, w, 2.5); }] },
  street: [['clear', 'A', 8, 5, 9, 'tree']],
};

function flowers(g, w, h) {
  ground(g, w, h, '#1b2023'); shade(g, 6, 6, w * 0.7, h * 0.9, '#46524f', '#15191b'); const r = dice(7);
  for (let k = 0; k < 90; k++) (g.fillStyle = ['#c2212d', '#d8423c', '#3f7a44', '#e0dcd0', '#8e2433', '#2f5d38'][k % 6]), g.beginPath(), g.arc(w * (0.04 + 0.66 * r()), h * (0.58 + 0.32 * r()), 3 + 6 * r(), 0, 7), g.fill();
  (g.strokeStyle = '#ffb45c'), (g.lineWidth = 3), g.strokeRect(w * 0.28, h * 0.22, w * 0.24, h * 0.22), strokes(g, '#ffb45c', w * 0.31, h * 0.3, w * 0.18, 9, r);
  box(g, '#0d0f10', w * 0.74, h * 0.06, w * 0.22, h * 0.92); for (const x of [0, 0.36, 0.72, 0.965]) box(g, '#3c4a45', w * x, 0, 6, h); box(g, '#3c4a45', 0, h * 0.93, w * 0.73, h * 0.07);
}
function anthi(g, w, h) {
  ground(g, w, h, '#d9dcd6'), says(g, 'ΑΝΘΗ', w * 0.2, h * 0.55, w * 0.34, 'plain', h * 0.6, '#2360a8', 800);
  for (const [col, d] of [['#6b5a14', 3], ['#e9c51c', 0]]) scrawl(g, col, w * 0.44 + d, h * 0.2 + d, w * 0.5, h * 0.62, dice(23), 9);
}
function photo(g, w, h) {
  const r = dice(31); ground(g, w, h, '#1b211e'), box(g, '#7c2129', w * 0.25, h * 0.03, w * 0.55, h * 0.075), says(g, 'ΦΩΤΟΓΡΑΦΕΙΟ', w * 0.52, h * 0.07, w * 0.5, 'plain', h * 0.055, '#f1e4de');
  shade(g, w * 0.03, h * 0.12, w * 0.94, h * 0.16, '#5f9a5a', '#39683f'), says(g, 'STUDIO', w * 0.3, h * 0.18, w * 0.45, 'plain', h * 0.075, '#eef3ea'), strokes(g, '#dfeadb', w * 0.08, h * 0.24, w * 0.8, 5, r);
  for (let k = 0; k < 26; k++) box(g, ['#a8904e', '#b9b3a4', '#7f4a3c', '#58705f'][k % 4], w * (0.06 + 0.84 * r()), h * (0.42 + 0.45 * r()), 14, 18);
  for (let k = 0; k < 5; k++) box(g, '#b0262c', w * (0.06 + 0.4 * r()), h * (0.31 + 0.02 * k), w * 0.16, 7);
  for (let x = 0.05; x < 0.97; x += 0.055) box(g, '#39453f', w * x, h * 0.32, 3, h * 0.66); for (const y of [0.31, 0.62, 0.97]) box(g, '#4d7a55', 0, h * y, w, 6); box(g, '#4d7a55', 0, 0, 6, h), box(g, '#4d7a55', w - 6, 0, 6, h);
}
function school(g, w, h) {
  const r = dice(41); ground(g, w, h, '#15181b'), box(g, '#f0c419', 0, 0, w, h * 0.245), box(g, '#cf2027', 0, h * 0.07, w * 0.13, h * 0.12), says(g, 'L', w * 0.24, h * 0.12, w * 0.2, 'plain', h * 0.25, '#cf2027', 800);
  says(g, 'ΣΧΟΛΗ', w * 0.66, h * 0.065, w * 0.55, 'plain', h * 0.07, '#23221c', 800), says(g, 'ΟΔΗΓΩΝ', w * 0.66, h * 0.16, w * 0.6, 'plain', h * 0.115, '#23221c', 800);
  shade(g, 8, h * 0.27, w * 0.52, h * 0.7, '#2f3a40', '#14181b'), shade(g, w * 0.6, h * 0.36, w * 0.37, h * 0.6, '#3a464c', '#14181b');
  strokes(g, '#ff4a3c', w * 0.06, h * 0.275, w * 0.2, 13, r), strokes(g, '#4ff08a', w * 0.32, h * 0.275, w * 0.3, 13, r), strokes(g, '#dfe4e4', w * 0.05, h * 0.4, w * 0.44, 4, r);
  for (let k = 0; k < 4; k++) box(g, ['#4aa3cf', '#5fb39a'][k % 2], w * 0.05, h * (0.66 + 0.055 * k), w * 0.17, h * 0.04), strokes(g, '#f2f5f5', w * 0.07, h * (0.675 + 0.055 * k), w * 0.13, 3, r);
  for (let k = 0; k < 8; k++) (g.fillStyle = k % 3 ? '#e8e8e4' : '#3c7cc4'), g.beginPath(), g.arc(w * (0.08 + 0.12 * k), h * 0.92, 11, 0, 7), g.fill(), (g.strokeStyle = '#cf2027'), (g.lineWidth = 4), g.stroke(); box(g, '#b3252b', 0, h * 0.965, w, h * 0.035);
}
function second(g, w, h) {
  const r = dice(3); ground(g, w, h, '#26282a'), box(g, '#d5cdb4', 0, 0, w, h * 0.35), says(g, 'SECOND HAND', w * 0.5, h * 0.06, w * 0.85, 'plain', h * 0.055, '#b53a34'), strokes(g, '#b06a5e', w * 0.08, h * 0.12, w * 0.84, 6, r), strokes(g, '#b06a5e', w * 0.12, h * 0.17, w * 0.76, 5, r);
  says(g, 'ΕΥΡΩΠΑΪΚΗ ΑΓΟΡΑ', w * 0.5, h * 0.27, w * 0.94, 'plain', h * 0.1, '#a8261f', 800); for (let x = 0; x < w; x += 12) box(g, '#d9d6cd', x, h * 0.35, 6, h * 0.19);
  for (let x = w * 0.06; x < w * 0.92; x += 8) box(g, ['#8f2a30', '#2f4f6a', '#b9b2a4', '#30594b', '#c56a5a'][Math.floor(r() * 5)], x, h * (0.68 + 0.02 * r()), 7, h * 0.2); box(g, '#a7a9a6', w * 0.04, h * 0.67, w * 0.9, 3);
  box(g, '#ece8de', w * 0.5, h * 0.38, w * 0.42, h * 0.15), says(g, 'ΕΠΩΝΥΜΑ', w * 0.71, h * 0.425, w * 0.38, 'plain', h * 0.045, '#a8261f'), says(g, 'ΡΟΥΧΑ', w * 0.71, h * 0.48, w * 0.36, 'plain', h * 0.045, '#a8261f');
}
function hair(g, w, h) {
  ground(g, w, h, '#2a2d2e'), box(g, '#a79c84', 0, 0, w, h * 0.2), says(g, 'ΚΟΜΜΩΤΗΡΙΟ', w * 0.5, h * 0.08, w * 0.92, 'plain', h * 0.09, '#8f2036', 800), strokes(g, '#8f5a5e', w * 0.35, h * 0.15, w * 0.3, 8, dice(9));
  shade(g, w * 0.04, h * 0.22, w * 0.5, h * 0.74, '#6b7674', '#2a3030'), shade(g, w * 0.58, h * 0.22, w * 0.38, h * 0.74, '#56605e', '#1d2222'); box(g, '#c9ccc8', w * 0.54, h * 0.2, 6, h * 0.8), box(g, '#d8d6cc', w * 0.62, h * 0.66, w * 0.08, h * 0.2);
}
function curtain(g, w, h) { ground(g, w, h, '#17191a'); for (let x = 0; x < w; x += 9) box(g, x % 27 ? '#1f4a37' : '#2a5c45', x, 0, 9, h * 0.44); box(g, '#b9b9b2', 0, h * 0.44, w, 4), shade(g, 6, h * 0.47, w - 12, h * 0.5, '#2f3634', '#121515'), box(g, '#3f7d63', 0, h * 0.95, w, h * 0.05); }
function cladding(g, w, h) { // the end wall is white panels with one uneven grey band to each storey
  const r = dice(77); ground(g, w, h, '#dcdad3'); for (let y = 0; y < h; y += h / 20) box(g, '#c6c4bd', 0, y, w, 1);
  for (let k = 0; k < 5; k++) { const y = (h * (k + 0.33)) / 5; (g.fillStyle = '#97948c'), g.beginPath(), g.moveTo(w * 0.06, y); for (let i = 1; i <= 8; i++) g.lineTo(w * (0.06 + 0.11 * i), y + 6 * r()); for (let i = 8; i >= 0; i--) g.lineTo(w * (0.06 + 0.11 * i), y + h * 0.028 + 7 * r()); g.fill(); }
}

const SAND = 0xc4baa8, MARBLE = 0x5d3f3a, NAVY = 0x33406f, BLUE = 0x2b63a6;
const florist = {
  name: 'acharnon-olympias florist', at: AT, seed: 2697, levels: 7, gf: 4.6, fh: 3.02, back: 1, first: 1, sun: true, paint: SAND, slab: [0.24, 0xcfc8ba],
  flats: { rail: 'bars', iron: 0xb27a4a, cloth: BLUE, stripes: false },
  ring: [[-32.6, -26.4, 2], [-18.6, -24, 2], [-18.3, -25.6, 0], [-6, -22.8, 1], [-11.4, -7.5, 1], [-34.6, -11, 0]],
  frames: { A: { wall: 3 }, O: { wall: 4 } },
  storeys: { 3: [[6.1, 'blind'], [11.1, 'flats', { rail: 'bars', iron: 0x4b4743, cloth: NAVY }], [16.22, 'flats', { rail: 'bars', iron: 0x4b4743, cloth: NAVY }]], 4: [[7.8, 'flats'], [15.6, 'flats'], [23, 'flats'], [23.46, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.6, 0, 0x4d4a45], ['O', 0, null, -0.8, 4.6, 0, 0x6b6259]],
  panes: [...windows('A', 4.65, 6.05, 4.6, 3.02, 5), ['A', 12.9, 15.9, 0.1, 3.1, 0.05, BIG, CLOTHES], ['O', 9.4, 11.9, 0, 3.4, 0.05, DOOR], ['O', 16.5, 23.2, 0.2, 3.3, 0.05, BIG, SMALL, 3]],
  boxes: [
    ...[[0, 0.7], [4.4, 5], [8.3, 9.2], [12, 12.55], [15.9, 16.4]].map(([a, z]) => ['O', a, z, -0.8, 4.6, 0, 0.2, MARBLE]), ['O', 23.2, 23.46, -0.8, 4.6, 0, 0.1, 0x4a5a52],
    ['A', 5.5, 5.72, -0.8, 4.6, 0, 0.15, 0x6d675d], ['A', 9.12, 9.34, -0.8, 4.6, 0, 0.15, 0x3f4a42], ['A', 12.6, 12.85, -0.8, 4.6, 0, 0.15, 0x4d463f], ['A', 15.9, 16.2, -0.8, 4.6, 0, 0.15, 0x8c8272],
    ['A', 5.75, 6.7, 3.85, 4.45, 0, 0.45, 0xc9c8c2], ['A', 12.95, 13.9, 3.6, 4.2, 0, 0.45, 0xc9c8c2], ['O', 5.1, 6.1, 4.1, 4.6, 0, 0.5, 0xc9c8c2],
    ['O', 8.35, 8.5, 2.6, 3.7, 0.2, 0.75, 0x9d2440],
  ],
  rails: [['A', 0.3, 3.4, -0.1, 0.95, 5, 'bars', 0x2f302e], ['A', 7.4, 16, -0.1, 0.95, 5, 'bars', 0x2f302e], ['A', 6.3, 11, 4.65, 2.8, 1.5, 'net', 0xb9b9b4]],
  cloths: [['A', 0.1, 5.4, 4.58, 0.7, 0.3, 0x1f6b52], ['A', 11.3, 16, 7.5, 1.6, 0.9, NAVY], ['A', 6.3, 11, 13.55, 1.6, 1, BLUE], ['A', 11.3, 16, 16.55, 1.6, 0.8, BLUE], ['O', 16.6, 23.2, 4.3, 1.5, 0.7, 0x2f8a63], ['O', 5.1, 8.2, 4, 1.3, 0.4, 0xc4c0b2], ['O', 15.8, 22.8, 16.55, 1.6, 1.1, 0x2f7fc4], ['O', 15.8, 22.8, 10.5, 1.6, 0.8, BLUE], ['O', 8, 15.4, 13.55, 1.6, 0.8, 0xd9a53a]],
  boards: [['A', 0.05, 4.6, 4.66, 19.6, 0.05, 'cladding'], ['A', 0.1, 5.45, 3.15, 4.15, 0.12, 'anthi', 0.2], ['A', 0.1, 5.45, 0, 3.12, 0.07, 'flowers', 0.35], ['A', 5.75, 9.1, 0, 3.8, 0.07, 'photo', 0.2], ['A', 9.36, 12.58, 0, 4.2, 0.07, 'school', 0.4], ['O', 0.75, 4.35, 0, 4.4, 0.07, 'second', 0.15], ['O', 5.05, 8.25, 0, 3.9, 0.07, 'hair', 0.15], ['O', 12.6, 15.85, 0, 3.9, 0.07, 'curtain']],
  pictures: { cladding: [150, 500, cladding], anthi: [480, 90, anthi], flowers: [440, 256, flowers], photo: [300, 340, photo], school: [310, 404, school], second: [300, 366, second], hair: [250, 304, hair], curtain: [160, 192, curtain] },
  glows: [['A', 2.7, 1.2, 3, 2.8, 2, 1.1], ['A', 11, 1.2, 3, 1.8, 2.4, 1.6]],
  street: [['clear', 'A', 8, 4, 9, 'tree'], ['mulberry', 'A', 10.6, 4.4, 1.6], ['orange', 'O', 20.6, 2.4, 1.4], ['orange', 'O', 2.6, 2.4, 1.5]],
};

function butcher(g, w, h) {
  const r = dice(13); ground(g, w, h, '#3a1f22'), box(g, '#241517', 0, 0, w, h * 0.31), says(g, 'ΚΡΕΟΠΩΛΕΙΟΝ', w * 0.55, h * 0.13, w * 0.68, 'slab', h * 0.16, '#b9aeab'), strokes(g, '#8d8280', w * 0.3, h * 0.25, w * 0.5, 7, r);
  for (const x of [0.09, 0.55]) { box(g, '#15181a', w * x, h * 0.33, w * 0.37, h * 0.65); for (let a = 0; a <= 12; a++) box(g, '#c9cbc7', w * x + (w * 0.37 * a) / 12 - 1.5, h * 0.33, 3, h * 0.65); lattice(g, w * x, h * 0.33, w * 0.37, h * 0.65, '#a9aca8', 15); box(g, '#d5d6d2', w * x, h * 0.33, w * 0.37, 5); }
  for (const x of [0, 0.46, 0.93]) (g.fillStyle = '#6f7c80'), g.beginPath(), g.moveTo(w * x, h * 0.62), g.lineTo(w * (x + 0.07), h * 0.42), g.lineTo(w * (x + 0.07), h * 0.58), g.lineTo(w * x, h * 0.78), g.fill();
}
function bread(g, w, h) { // the cooks in the photograph on the panel are left out, and its words are only strokes
  const r = dice(19); ground(g, w, h, '#1d1716'), box(g, '#a8382a', 0, h * 0.13, w, h * 0.74); for (let y = 0; y < 4; y++) { box(g, '#5c2018', 0, h * (0.3 + 0.16 * y), w, 5); for (let k = 0; k < 13; k++) (g.fillStyle = ['#d79a4e', '#b8702f', '#e6bf7d'][Math.floor(r() * 3)]), g.beginPath(), g.ellipse(w * (0.04 + 0.077 * k), h * (0.265 + 0.16 * y), 11, 7, 0, 0, 7), g.fill(); }
  strokes(g, '#f0ebe4', w * 0.1, h * 0.04, w * 0.8, 12, r), strokes(g, '#f0ebe4', w * 0.1, h * 0.91, w * 0.8, 12, r);
}
function tagged(g, w, h) {
  const r = dice(53); ground(g, w, h, '#b7ad99'); for (let k = 0; k < 9; k++) box(g, 'rgba(90,80,66,.13)', w * r(), h * r(), 60 * r(), 50);
  box(g, '#8d887d', w * 0.02, h * 0.12, w * 0.12, h * 0.88); for (let x = 0.03; x < 0.13; x += 0.022) box(g, '#dddcd6', w * x, h * 0.14, 5, h * 0.84);
  for (let k = 0; k < 9; k++) scrawl(g, k === 1 ? '#b06a35' : '#2b2a29', w * (0.18 + 0.27 * (k % 3) + 0.03 * r()), h * (0.12 + 0.28 * Math.floor(k / 3)), w * 0.2, h * 0.2, r, 2 + 3 * r());
}

const STUCCO = 0xc2b7a3, DUSK = 0x2f4a78, IRON = 0x45423e;
const bakery = {
  name: 'acharnon-olympias bakery', at: AT, seed: 367, levels: 6, gf: 4.5, fh: 3.05, back: 1, first: 1, sun: true, paint: STUCCO, slab: [0.22, 0xb5ac9b], worn: 0.35,
  flats: { rail: 'bars', iron: IRON, cloth: DUSK, stripes: false },
  ring: [[30.8, -2.7, 1], [14.9, -4.8, 1], [19.7, -22.6, 0], [30.9, -20, 2], [32.6, -12.4, 0]],
  frames: { O: { wall: 0 }, A: { wall: 1 } },
  storeys: { 0: [[5, 'blind'], [8.8, 'flats'], [12.2, 'blind'], [15.8, 'flats'], [16.1, 'blind']], 1: [[0.8, 'blind'], [7, 'flats'], [10.4, 'blind'], [16.4, 'flats'], [18.5, 'blind']] },
  plain: [['O', 0, null, -0.8, 4.5, 0, 0xa89e8b, 0.5], ['A', 0, null, -0.8, 4.5, 0, 0x5b544c]],
  panes: [...windows('O', 1, 3.4, 4.5, 3.05, 4), ...windows('O', 9.4, 11.8, 4.5, 3.05, 4), ...windows('A', 7.5, 9.9, 4.5, 3.05, 4), ['A', 8, 9.5, 0, 2.9, 0.05, DOOR], ['A', 11.4, 14.2, 0.1, 3, 0.05, SHOP, BAKERY], ['A', 14.8, 17.7, 0.1, 3, 0.05, BIG, BAKERY]],
  boxes: [
    ['O', 0, 15.96, 4.28, 4.5, 0, 1.3, 0x9f9788], ['A', 0.2, 18.43, 4.28, 4.5, 0, 1.3, 0x9f9788],
    ['A', 7.5, 7.95, -0.8, 3.3, 0, 0.12, 0x8d877c], ['A', 9.55, 10, -0.8, 3.3, 0, 0.12, 0x8d877c], ['A', 7.5, 10, 2.95, 3.3, 0, 0.13, 0x8d877c],
    ['A', 10.9, 11.35, -0.8, 4.28, 0, 0.12, 0xa9714f], ['A', 14.25, 14.75, -0.8, 4.28, 0, 0.12, 0xa9714f], ['A', 17.8, 18.43, -0.8, 4.28, 0, 0.12, 0xb89a7c], ['A', 0, 0.35, -0.8, 4.28, 0, 0.1, 0xb9b3a6],
    ['O', 0, 0.8, -0.8, 4.28, 0, 0.12, 0xb89a7c], ['O', 4.45, 5.1, -0.8, 3, 0, 0.1, 0xb08a68], ['O', 0, 16, 3.05, 4.28, 0, 0.05, 0x4f4a43],
    ['O', 5.4, 6.4, 3.2, 4.05, 0.05, 0.5, 0xc9c6bd], ['O', 9.1, 10, 2.9, 4.2, 0.05, 0.5, 0xc9c6bd], ['O', 11.9, 12.9, 2.9, 4.2, 0.05, 0.5, 0xc9c6bd], ['A', 10.05, 10.85, 3.2, 3.9, 0, 0.45, 0xc9c6bd],
  ],
  rails: [['A', 0, 3.2, -0.1, 0.95, 7, 'bars', 0x2f302e], ['A', 12.2, 15, -0.1, 0.95, 7, 'bars', 0x2f302e], ['A', 16.4, 18.4, -0.1, 0.95, 7, 'bars', 0x2f302e]],
  cloths: [['A', 0.4, 7.5, 4.2, 0.9, 0.35, 0xb0282c], ['A', 10.9, 18.3, 4.24, 2, 1.55, 0xa39d92], ['O', 0.1, 2.6, 4.24, 1.6, 1, 0xa39d92],
    ['A', 1, 6.8, 7.45, 1.6, 0.6, DUSK], ['A', 1, 6.8, 10.5, 1.6, 0.7, DUSK], ['A', 10.6, 16.2, 10.5, 1.6, 1.2, 0x55617a], ['A', 10.6, 16.2, 16.6, 1.5, 0.5, 0x5d7d9c], ['A', 1, 6.8, 16.6, 1.5, 0.4, 0x5d7d9c], ['O', 5.2, 8.6, 10.5, 1.6, 0.8, 0x2f6d9c], ['O', 5.2, 8.6, 13.55, 1.6, 0.9, 0x2f6d9c], ['O', 12.4, 15.6, 13.55, 1.6, 0.8, 0x2f6d9c]],
  boards: [['A', 0.4, 7.4, 0, 3.75, 0.07, 'butcher'], ['O', 0.9, 4.4, 0.25, 3, 0.07, 'bread'], ['O', 5.15, 8.1, 0.25, 3, 0.07, 'bread'], ['O', 8.6, 15.9, 0, 3, 0.07, 'tagged'], ['O', 2.75, 4.7, 3.1, 4.15, 0.12, 'notice']],
  pictures: { butcher: [630, 337, butcher], bread: [280, 220, bread], tagged: [500, 206, tagged], notice: [130, 70, (g, w, h) => { ground(g, w, h, '#d8d4c8'); for (let k = 0; k < 5; k++) strokes(g, '#8f4a40', 8, 9 + 11 * k, 112, 5, dice(60 + k)); }] },
  glows: [['A', 14.5, 1.3, 4, 2.6, 2.2, 1.2]],
  street: [['clear', 'A', 9, 7, 10, 'tree'], ['mulberry', 'A', 7.7, 6.2, 1.5], ['mulberry', 'A', 13.9, 6.2, 1.4]],
};

function barber(g, w, h) {
  const r = dice(37); ground(g, w, h, '#1c1f20'), shade(g, 6, 6, w * 0.6, h * 0.92, '#566260', '#20282a'), shade(g, w * 0.65, 6, w * 0.32, h * 0.92, '#3e4a4c', '#14181a');
  for (let k = 0; k < 6; k++) box(g, '#c5b79a', 8, h * (0.08 + 0.09 * k), w * 0.14, 7); (g.strokeStyle = '#cfc9ba'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.36, h * 0.52, w * 0.12, 0, 7), g.stroke(); box(g, '#8a6a45', w * 0.1, h * 0.72, w * 0.45, h * 0.14);
  strokes(g, '#e7c63c', w * 0.68, h * 0.55, w * 0.24, 7, r), box(g, '#d9cf3c', w * 0.65, h * 0.84, w * 0.32, h * 0.09), strokes(g, '#a03a7c', w * 0.67, h * 0.865, w * 0.28, 9, r); box(g, '#d8d6cf', 0, 0, w, 5), box(g, '#d8d6cf', w * 0.62, 0, 6, h), box(g, '#d8d6cf', 0, h - 6, w, 6);
}
function wigs(g, w, h) { ground(g, w, h, '#6d665b'), box(g, '#8f867a', 0, 0, w, h * 0.22), says(g, 'ΜΑΛΛΙΑ', w * 0.5, h * 0.11, w * 0.8, 'plain', h * 0.12, '#a0302e'), box(g, '#25282a', w * 0.06, h * 0.26, w * 0.88, h * 0.74), lattice(g, w * 0.06, h * 0.26, w * 0.88, h * 0.74, '#a5a7a3', 10); }

const PEACH = 0xd8c09c, CANVAS = 0xcfc6b0, TAN = 0xa58d70;
const low = {
  name: 'acharnon-olympias low', at: AT, seed: 21733, levels: 3, gf: 4.3, fh: 3.1, back: 0, first: 1, sun: true, paint: PEACH, slab: [0.2, 0xcdbd9f],
  flats: { rail: 'bars', iron: 0x4a4742, cloth: TAN, stripes: false },
  ring: [[-32.7, -0.2, 1], [-14.3, 2.5, 1], [-18.4, 17.5, 0], [-29.8, 14.5, 2], [-29.3, 10.8, 2], [-28, 10.9, 2], [-27.5, 8.2, 2], [-33.6, 7.6, 0]],
  frames: { O: { wall: 0 }, A: { wall: 1 } },
  storeys: { 0: [[1.6, 'blind'], [6.4, 'flats'], [10.6, 'blind'], [15.4, 'flats'], [18.6, 'blind']], 1: [[9.2, 'blind'], [13.4, 'flats'], [15.55, 'blind']] },
  plain: [['O', 0, null, -0.8, 4.3, 0, 0xc4ae8d], ['A', 0, null, -0.8, 4.3, 0, 0x8c8475]],
  panes: [...windows('A', 1.2, 3.6, 4.3, 3.1, 2), ...windows('A', 6.4, 8.8, 4.3, 3.1, 2), ...windows('O', 7.3, 9.7, 4.3, 3.1, 2), ['A', 0.4, 2.8, 0.1, 3, 0.05, SHOP, SMALL], ['A', 13.1, 15.2, 0.1, 3, 0.05, BIG, SMALL], ['O', 1, 3.4, 0, 2.8, 0.05, DOOR], ['O', 4.2, 8, 0.1, 3, 0.05, BIG, SMALL, 2], ['O', 14.4, 18, 0.1, 3, 0.05, BIG, SMALL, 2]],
  boxes: [['A', 0, 15.55, 10.5, 10.95, 0, 0.12, PEACH], ['O', 0, 18.6, 10.5, 10.95, 0, 0.12, PEACH], ['A', 10.2, 11.2, 2.75, 3.3, 0.1, 0.6, 0x17181a], ['A', 7.6, 7.95, -0.8, 3.6, 0, 0.12, 0xb0a48f], ['A', 5.1, 5.45, -0.8, 3.6, 0, 0.12, 0xb0a48f], ['A', 12.75, 13.05, -0.8, 3.6, 0, 0.12, 0xb0a48f]],
  cloths: [['A', 0.3, 15.3, 4.2, 2.6, 0.8, CANVAS], ['A', 9.4, 13.2, 7.3, 1.4, 1.5, TAN], ['A', 9.4, 13.2, 10.4, 1.4, 1.5, TAN], ['O', 13.6, 18.3, 4.2, 1.6, 0.7, CANVAS]],
  boards: [['A', 5.5, 7.55, 0, 3.2, 0.07, 'wigs'], ['A', 3.1, 5.05, 0, 3.2, 0.07, 'wigs'], ['A', 8, 12.7, 0, 3.1, 0.07, 'barber', 0.2], ['O', 9, 13.4, 0, 3, 0.07, 'pull']],
  pictures: { wigs: [170, 266, wigs], barber: [400, 264, barber], pull: [150, 110, (g, w, h) => { ground(g, w, h, '#8a867c'); for (let y = 3; y < h; y += 6) box(g, '#625e56', 0, y, w, 2); }] },
  street: [['clear', 'A', 13.6, 8.4, 3, 'tree'], ['mulberry', 'A', 4.6, 7.2, 1.45], ['mulberry', 'A', 10.3, 7.2, 1.4]],
};

const fruit = (g, w, h) => {
  const r = dice(71); ground(g, w, h, '#1d1f1e'), shade(g, 4, 4, w - 8, h * 0.5, '#4a4a40', '#232420'); for (const x of [0, 0.49, 0.975]) box(g, '#a9a498', w * x, 0, w * 0.025, h);
  for (let y = 0; y < 4; y++) for (let k = 0; k < 14; k++) { const x = w * (0.035 + 0.067 * k); if (k === 7) continue; box(g, '#6d5334', x, h * (0.52 + 0.12 * y), w * 0.058, h * 0.1); g.fillStyle = ['#d8792b', '#b52f2a', '#5f8a3a', '#d9b93f', '#7d3a55'][Math.floor(r() * 5)]; for (let i = 0; i < 5; i++) g.beginPath(), g.arc(x + w * 0.011 * (i + 0.6), h * (0.53 + 0.12 * y), 5, 0, 7), g.fill(); }
};
const grocer = {
  name: 'acharnon-olympias grocer', at: AT, seed: 24401, levels: 5, gf: 4.5, fh: 3.1, back: 0, first: 1, sun: true, paint: 0xd2c9b6, slab: [0.2, 0xc9c1b0], worn: 0.3,
  flats: { rail: 'bars', iron: 0x8d8c85, cloth: GREEN, stripes: false },
  ring: [[15.5, 21.9, 2], [15, 23.7, 2], [18.7, 24.5, 2], [19.3, 22.9, 0], [23.9, 24.1, 2], [20.8, 35.8, 0], [5.2, 31.9, 1], [8.2, 20.1, 0]],
  frames: { A: { wall: 6 } },
  storeys: { 6: [[1.7, 'blind'], [8.8, 'flats'], [12.2, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.5, 0, 0xb5ad9d]],
  panes: [...windows('A', 9.3, 11.7, 4.5, 3.1, 4), ['A', 0.3, 1.5, 0, 2.6, 0.05, DOOR], ['A', 9.6, 11.8, 0.1, 3, 0.05, SHOP, MARKET]],
  boxes: [['A', 0.6, 1.5, 3.1, 3.8, 0, 0.4, 0xc9c8c2], ['A', 0, 12.18, 16.9, 17.12, 0, 0.7, 0xc9c1b0]],
  cloths: [['A', 1.8, 9.4, 4.3, 2.4, 1.3, 0xb52b38], ['A', 2, 8.6, 13.7, 1.5, 0.7, GREEN], ['A', 2, 8.6, 16.8, 1.4, 0.5, LEAF]],
  boards: [['A', 1.8, 9.3, 0, 3, 0.07, 'fruit', 0.3]],
  pictures: { fruit: [560, 224, fruit] },
  glows: [['A', 5.5, 1.4, 4, 2.8, 2, 1.1]],
  street: [['clear', 'A', 9.8, 9.7, 3, 'tree'], ['mulberry', 'A', 5.6, 5.6, 1.4], ['mulberry', 'A', 11.8, 5.6, 1.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_13': { 24403: closed, 367: bakery, 24401: grocer }, '15_13': { 2697: florist, 21733: low } };
