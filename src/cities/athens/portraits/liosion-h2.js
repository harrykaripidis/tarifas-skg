// Λιοσίων 302, the glass car dealer by the viaduct. Mapillary 793574291855897, 107517038718693, 504504884831972, 125366863617752 (August 2022), 928295168569178 and 3115820345346404 (February 2022).
// The ring is only the part of full height: the south end leans back from the third storey up, which no ring can do, so it is made of boxes under one leaning board.
import { BIG, SMALL, ground, says } from './draw.js';

const AT = [-1345, -4332];
const SILVER = 0xa6a9b2, PALE = 0xb7bac2, DARK = 0x8b8f99, STEEL = 0x9a9ea6, YELLOW = 0xf0c400;
const css = (c) => '#' + c.toString(16).padStart(6, '0');

/** One bay of the glass front. film: colour of what is stuck on the upper part; draw: what is printed on it. */
const bay = (cols, open, film, draw) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#2c6f7c'), f.addColorStop(0.5, '#1f5563'), f.addColorStop(1, '#193f4b'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(190,225,230,.16)'), g.beginPath(), g.moveTo(w * 0.15, h), g.lineTo(w * 0.42, 0), g.lineTo(w * 0.62, 0), g.lineTo(w * 0.35, h), g.fill();
  if (film) (g.fillStyle = film), g.fillRect(0, 0, w, h);
  if (draw) draw(g, w, h);
  (g.fillStyle = '#a9b3ba'); for (let k = 0; k <= cols; k++) g.fillRect((w * k) / cols - 1.5, 0, 3, h); for (const y of [0, 0.5, 1]) g.fillRect(0, h * y - 1.5, w, 3);
  for (const k of open) { const x = (w * k) / cols, b = w / cols; (g.fillStyle = '#10262d'), g.fillRect(x + 2, h * 0.03, b - 4, h * 0.45), (g.fillStyle = '#8fb9c2'), g.beginPath(), g.moveTo(x + 2, h * 0.03), g.lineTo(x + b - 2, h * 0.03), g.lineTo(x + b + 5, h * 0.3), g.lineTo(x - 5, h * 0.3), g.fill(); }
};
const car = (g, x, y, s, body) => {
  (g.fillStyle = body), g.beginPath(), g.moveTo(x - s, y), g.lineTo(x - s * 0.96, y - s * 0.32), g.lineTo(x - s * 0.55, y - s * 0.42), g.lineTo(x - s * 0.25, y - s * 0.72), g.lineTo(x + s * 0.5, y - s * 0.72), g.lineTo(x + s * 0.85, y - s * 0.4), g.lineTo(x + s, y - s * 0.3), g.lineTo(x + s, y), g.fill();
  (g.fillStyle = '#20262b'), g.beginPath(), g.moveTo(x - s * 0.42, y - s * 0.42), g.lineTo(x - s * 0.2, y - s * 0.65), g.lineTo(x + s * 0.46, y - s * 0.65), g.lineTo(x + s * 0.68, y - s * 0.42), g.fill();
  for (const k of [-0.6, 0.6]) (g.fillStyle = '#17191b'), g.beginPath(), g.arc(x + s * k, y, s * 0.2, 0, 7), g.fill(), (g.fillStyle = '#b9bcc0'), g.beginPath(), g.arc(x + s * k, y, s * 0.11, 0, 7), g.fill();
};
const oval = (g, x, y, r) => { (g.fillStyle = '#e8ebf2'), g.beginPath(), g.ellipse(x, y, r, r * 0.42, 0, 0, 7), g.fill(), (g.fillStyle = '#1f3a86'), g.beginPath(), g.ellipse(x, y, r * 0.94, r * 0.36, 0, 0, 7), g.fill(), says(g, 'Ford', x, y, r * 1.4, 'brush', r * 0.6, '#f2f4f8'); };
const blitz = (g, x, y, r, col) => { (g.strokeStyle = col), (g.lineWidth = r * 0.16), g.beginPath(), g.arc(x, y, r, 0, 7), g.stroke(), g.beginPath(), g.moveTo(x - r * 1.25, y + r * 0.12), g.lineTo(x + r * 0.25, y + r * 0.12), g.lineTo(x - r * 0.25, y - r * 0.12), g.lineTo(x + r * 1.25, y - r * 0.12), g.stroke(); };
// The signs go on with the names of the owners: only strokes stand for them.
const strokes = (g, x, y, wide, size, col) => {
  (g.strokeStyle = col), (g.lineWidth = size * 0.13), g.beginPath();
  for (let k = 0, p = x; p < x + wide - size * 0.5; k++) {
    const b = size * (0.4 + 0.1 * (k % 3)), t = y - size * 0.34, d = y + size * 0.34;
    if (k % 8 !== 7) [() => (g.moveTo(p, d), g.lineTo(p + b / 2, t), g.lineTo(p + b, d)), () => (g.moveTo(p, t), g.lineTo(p, d), g.moveTo(p + b, t), g.lineTo(p, y), g.lineTo(p + b, d)), () => (g.moveTo(p + b, y), g.arc(p + b / 2, y, b / 2, 0, 5.4)), () => (g.moveTo(p, d), g.lineTo(p, t), g.lineTo(p + b, t), g.lineTo(p + b, d))][(k * 7 + (k >> 2)) % 4]();
    p += b + size * 0.22;
  }
  g.stroke();
};

const vechro = (g, w, h) => { (g.fillStyle = '#5fae5c'), g.fillRect(0, h * 0.8, w, h * 0.2), says(g, 'VECHRO', w * 0.6, h * 0.42, w * 0.66, 'plain', h * 0.36, '#3c4a78'); };
const first = (g, w, h) => { (g.fillStyle = '#5fae5c'), g.fillRect(0, h * 0.86, w, h * 0.14), says(g, 'Φυσικά', w / 2, h * 0.28, w * 0.7, 'plain', h * 0.24, '#5a6378', 400), says(g, 'πρώτη!', w / 2, h * 0.62, w * 0.7, 'plain', h * 0.24, '#5a6378', 400); };
const kalkat = (g, w, h) => { (g.fillStyle = '#e9e9e6'), g.fillRect(0, h * 0.5, w, h * 0.5), says(g, 'KALKAT', w / 2, h * 0.75, w * 0.5, 'plain', h * 0.28, '#b03a34'); for (const x of [0.12, 0.88]) (g.fillStyle = '#b5443a'), g.fillRect(w * x - h * 0.14, h * 0.58, h * 0.28, h * 0.34); };
const printed = (g, w, h) => { strokes(g, w * 0.12, h * 0.3, w * 0.75, h * 0.2, '#8d9a55'), strokes(g, w * 0.12, h * 0.7, w * 0.6, h * 0.16, '#8d9a55'); };
const poster = (g, w, h) => { // the front of a car, grey and larger than the bay
  (g.fillStyle = '#8d9193'), g.beginPath(), g.moveTo(w * 0.1, h), g.quadraticCurveTo(w * 0.1, h * 0.5, w * 0.26, h * 0.42), g.quadraticCurveTo(w * 0.36, h * 0.08, w * 0.5, h * 0.08), g.quadraticCurveTo(w * 0.68, h * 0.08, w * 0.76, h * 0.42), g.quadraticCurveTo(w * 0.92, h * 0.5, w * 0.92, h), g.fill();
  (g.fillStyle = '#4a4f52'), g.beginPath(), g.moveTo(w * 0.3, h * 0.42), g.quadraticCurveTo(w * 0.38, h * 0.14, w * 0.5, h * 0.14), g.quadraticCurveTo(w * 0.65, h * 0.14, w * 0.72, h * 0.42), g.fill();
  (g.fillStyle = '#3c4042'), g.fillRect(w * 0.36, h * 0.66, w * 0.3, h * 0.12), g.fillRect(w * 0.3, h * 0.87, w * 0.42, h * 0.08);
  (g.fillStyle = '#dcdfdf'); for (const x of [0.22, 0.8]) g.beginPath(), g.ellipse(w * x, h * 0.66, w * 0.07, h * 0.08, x < 0.5 ? 0.4 : -0.4, 0, 7), g.fill();
};
/** The green panes of the leaning end: cut along the slope. */
const cut = (film) => (g, w, h) => { bay(3, [], film)(g, w, h); (g.fillStyle = css(SILVER)), g.beginPath(), g.moveTo(w, 0), g.lineTo(w, h), g.lineTo(w * 0.98, h), g.lineTo(w * 0.72, 0), g.fill(); };

function showroom(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4d5a5a'), f.addColorStop(0.7, '#77827f'), f.addColorStop(1, '#a9aca6'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#dfe4e2'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.08 + 0.19 * k), h * 0.1, w * 0.1, 4);
  car(g, w * 0.42, h * 0.88, w * 0.27, '#eceeee'), (g.fillStyle = '#e3b90e'), g.fillRect(w * 0.82, h * 0.3, w * 0.1, h * 0.55);
  (g.fillStyle = 'rgba(210,228,232,.13)'), g.beginPath(), g.moveTo(w * 0.5, h), g.lineTo(w * 0.7, 0), g.lineTo(w * 0.86, 0), g.lineTo(w * 0.66, h), g.fill(), (g.strokeStyle = '#8f949b'), (g.lineWidth = 8), g.strokeRect(0, 0, w, h);
}
const dark = (bars, door) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.4, h); f.addColorStop(0, '#39443f'), f.addColorStop(0.6, '#232a2a'), f.addColorStop(1, '#4b5150'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(205,222,225,.12)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.35, 0), g.lineTo(w * 0.6, 0), g.lineTo(w * 0.35, h), g.fill();
  (g.fillStyle = '#c9cdd0'); if (!door) for (const x of [0.2, 0.55, 0.78]) g.fillRect(w * x, h * 0.84, w * 0.12, h * 0.05);
  (g.fillStyle = door ? '#3a3f43' : '#8f949b'); for (let k = 0; k <= bars; k++) g.fillRect((w * k) / bars - 3, 0, 6, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h - 6, w, 6);
  if (door) g.fillRect(0, h * 0.27, w, 6), (g.fillStyle = '#c5c8ca'), g.fillRect(w / 2 - 12, h * 0.55, 4, h * 0.2), g.fillRect(w / 2 + 8, h * 0.55, 4, h * 0.2);
};
const roller = (g, w, h) => { ground(g, w, h, '#8a8c8e'); (g.fillStyle = '#5d6063'); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 3); };
function roofFord(g, w, h) { ground(g, w, h, '#e4e5ea'), says(g, 'FORD', w * 0.22, h * 0.34, w * 0.36, 'slab', h * 0.32, '#8a8fa0', 400), says(g, 'ΕΛΦΟΡ', w * 0.68, h * 0.34, w * 0.5, 'plain', h * 0.34, '#2f5fa5', 800), strokes(g, w * 0.08, h * 0.72, w * 0.82, h * 0.13, '#4a4f63'); }
function roofOpel(g, w, h) { ground(g, w, h, '#eceae4'), blitz(g, w * 0.11, h * 0.33, h * 0.14, '#c9a94a'), says(g, 'OPEL', w * 0.37, h * 0.34, w * 0.36, 'plain', h * 0.36, '#ecc31c', 800), says(g, 'Motor car', w * 0.78, h * 0.4, w * 0.36, 'plain', h * 0.22, '#6d7078', 400), says(g, 'Service - Ανταλλακτικά    ΛΙΟΣΙΩΝ 302', w * 0.5, h * 0.8, w * 0.9, 'plain', h * 0.17, '#4d5058'); }
function longFord(g, w, h) { ground(g, w, h, '#e3e4e9'), says(g, 'FORD', w * 0.12, h * 0.52, w * 0.18, 'slab', h * 0.72, '#26409a'), says(g, 'ΕΛΦΟΡ', w * 0.34, h * 0.52, w * 0.22, 'plain', h * 0.66, '#26409a', 800), strokes(g, w * 0.48, h * 0.52, w * 0.48, h * 0.52, '#26409a'); }
function northFord(g, w, h) { ground(g, w, h, '#d9dae0'), (g.fillStyle = '#26409a'), g.beginPath(), g.ellipse(w * 0.09, h * 0.5, w * 0.065, h * 0.34, 0, 0, 7), g.fill(), says(g, 'FORD', w * 0.09, h * 0.52, w * 0.1, 'plain', h * 0.36, '#fff'), says(g, 'ΕΛΦΟΡ', w * 0.28, h * 0.52, w * 0.22, 'plain', h * 0.62, '#2c3f86', 800), strokes(g, w * 0.43, h * 0.52, w * 0.54, h * 0.42, '#4b5168'); }
function pylon(g, w, h) { ground(g, w, h, '#777b82'); for (const [a, z] of [[0.03, 0.3], [0.32, 0.54], [0.56, 0.78]]) (g.fillStyle = '#eda91a'), g.fillRect(w * 0.08, h * a, w * 0.84, h * (z - a)); blitz(g, w / 2, h * 0.13, w * 0.2, '#5c5140'), says(g, 'OPEL', w / 2, h * 0.25, w * 0.6, 'plain', w * 0.17, '#5c5140'), (g.fillStyle = '#5b6f7c'), g.fillRect(w * 0.08, h * 0.8, w * 0.84, h * 0.2); }
function service(g, w, h) { ground(g, w, h, '#2f5f96'), (g.fillStyle = '#f0c80a'), g.fillRect(0, 0, w * 0.48, h), blitz(g, w * 0.24, h * 0.42, h * 0.2, '#4a4426'), says(g, 'Service', w * 0.74, h * 0.52, w * 0.44, 'plain', h * 0.44, '#eef2f6'); }
function yard(g, w, h) { ground(g, w, h, '#e6e7ec'), (g.fillStyle = '#2a2f86'), g.fillRect(0, 0, w, h * 0.28), g.fillRect(0, h * 0.84, w, h * 0.16), oval(g, w * 0.13, h * 0.14, w * 0.09), says(g, 'ΕΛΦΟΡ', w * 0.4, h * 0.15, w * 0.3, 'plain', h * 0.17, '#fff'), strokes(g, w * 0.6, h * 0.15, w * 0.35, h * 0.11, '#fff'), says(g, 'ΕΚΘΕΣΗ - ΣΥΝΕΡΓΕΙΟ - ΦΑΝΟΠΟΙΕΙΟ', w / 2, h * 0.43, w * 0.92, 'plain', h * 0.13, '#3c4060'), says(g, 'ΑΝΤΑΛΛΑΚΤΙΚΑ - ΑΣΦΑΛΕΙΕΣ', w / 2, h * 0.66, w * 0.85, 'plain', h * 0.13, '#3c4060'); }
const word = (text, back, col, face = 'plain') => (g, w, h) => { ground(g, w, h, back), says(g, text, w / 2, h * 0.53, w * 0.9, face, h * 0.7, col); };
const fordGlass = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#6b5a3e'), f.addColorStop(1, '#2c2a2a'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#a4472a'), g.fillRect(w * 0.68, h * 0.12, w * 0.28, h * 0.7), car(g, w * 0.3, h * 0.92, w * 0.26, '#23262b'), oval(g, w * 0.26, h * 0.36, w * 0.2), (g.strokeStyle = '#74777e'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); };

// Rows of glass by the sheets: gf 6.2 and 3.15 a storey.
const Y = (k) => [6.55 + 3.15 * k, 9.05 + 3.15 * k];
const BAYS = [[1, 4.85], [5.6, 11.2], [11.55, 16.8], [17.3, 22.6], [23.8, 28.9]];
const LOOK = [['poster', 'poster', 'poster', 'teal', 'glass'], ['teal', 'glass', 'teal', 'glass', 'teal'], ['green', 'vechro', 'first', 'lime', 'vechro'], ['glass', 'kalkat', 'teal', 'glass', 'teal'], ['teal', 'printed', 'lime', 'printed', 'printed']];
const LOW = 11.5, TOP = 21.95, END = 35.07, DEEP = 31.5, HIGH = 29.9, N = 20;
const stairs = (a, z) => [0, 1, 2, 3, 4].map((k) => ['W', a, z, -0.4, 0.32 * (k + 1), 0, 2.9 - 0.4 * k, 0xc9c8c4]);

const dealer = {
  name: 'liosion-h2 dealer', at: AT, seed: 24426, levels: 6, gf: 6.2, fh: 3.15, back: 0, first: 9, paint: SILVER, slab: [0.2, PALE],
  ring: [[4.6, -22.6, 0], [28.6, -21.2, 2], [27.3, -15.5, 2], [28.04, -14.13, 1], [0.64, 1.41, 1], [-14.1, -24.6, 1], [4.8, -26.9, 0]],
  frames: { S: { wall: 3 }, W: { wall: 4 }, N: { wall: 5 }, F: { wall: 3, from: [0, 5.17], to: [DEEP, 5.17] }, P: { wall: 4, from: [23.25, 6.1], to: [23.25, 8.1] }, Q: { wall: 4, from: [23.55, 8.1], to: [23.55, 6.1] } },
  storeys: { 3: [[31.5, 'blind']], 4: [[29.9, 'blind']], 5: [[19.04, 'blind']] },
  plain: [['W', 0, null, -0.8, 6.2, 0, SILVER], ['N', 0, null, -0.8, 6.2, 0, SILVER], ['S', 0, null, -0.8, 6.2, 0, SILVER]],
  panes: [
    ['N', 1, 5.4, 0, 3.2, 0.05, BIG, SMALL],
  ],
  boxes: [
    ['W', HIGH - 0.1, END, -0.8, LOW, -DEEP, 0, SILVER],
    ...Array.from({ length: N }, (_, k) => ['W', HIGH - 0.1, END - (5.15 * (k + 1)) / N, LOW + ((TOP - LOW) * k) / N, LOW + ((TOP - LOW) * (k + 1)) / N, -DEEP, 0, SILVER]),
    ...[[0, 0.9], [4.95, 5.5], [11.25, 11.5], [16.85, 17.25], [22.75, 23.65], [29, 29.5]].map(([a, z]) => ['W', a, z, -0.8, TOP, 0, 0.14, PALE]), ['W', 34.55, END + 0.05, -0.8, LOW, 0, 0.14, PALE],
    ...[0, 1, 2, 3, 4].map((k) => ['W', 0, k < 2 ? END : HIGH, 6.2 + 3.15 * k, 6.45 + 3.15 * k, 0, 0.1, PALE]), ['W', 0, HIGH, TOP - 0.1, TOP + 0.3, -0.2, 0.18, PALE],
    ...[0, 6.4, 12.5, 18.5, 24.5, 30.8].map((u) => ['F', u, u + 0.6, -0.8, LOW, 0, 0.14, PALE]), ['F', 0, DEEP, LOW - 0.15, LOW + 0.15, 0, 0.55, PALE], ['F', 0, DEEP, 9.2, 9.45, 0, 0.1, PALE],
    // the stair tower follows the acute corner, so it is four thin walls and a lid
    ['W', 0.12, 5.2, TOP, 26.2, -0.3, 0, SILVER], ['N', 9.5, 19.04, TOP, 26.2, -0.3, 0, SILVER], ['W', 4.9, 5.2, TOP, 26.2, -8.8, 0, SILVER], ['W', 3.6, 5.2, TOP, 26.2, -8.8, -8.5, SILVER], ['N', 8, 9.5, TOP, 23.3, -3, 0, SILVER],
    ['W', 5.8, 16.8, 22.2, 26.1, -0.25, 0.05, PALE], ['W', 17.6, 29.8, 22.2, 26.1, -0.25, 0.05, PALE],
    ...stairs(7.9, 10.8), ...stairs(24.2, 27.9),
    ...[7.9, 10.75, 24.2, 27.85].flatMap((u) => [0, 1, 2, 3, 4].map((k) => ['W', u, u + 0.05, 0.32 * (k + 1), 0.32 * (k + 1) + 0.9, 2.75 - 0.4 * k, 2.8 - 0.4 * k, STEEL])),
    ['W', 11.9, 22.2, -0.4, 0.65, 7.5, 7.75, DARK], ['W', 11.9, 12.15, -0.4, 0.65, 3, 7.5, DARK], ['W', 21.95, 22.2, -0.4, 0.65, 3, 7.5, DARK], ['W', 12.8, 15.6, 0.3, 1.6, 7.8, 7.88, 0xd4d5da],
    ['W', 23.25, 23.55, -0.4, 5.8, 6.1, 8.1, STEEL],
    ...[20.6, 21.3, 22.7].flatMap((u) => [['W', u, u + 0.06, -0.4, 5.6, 2.6, 2.66, 0xd5d7da], ['W', u + 0.06, u + 0.5, 4.4, 5.5, 2.61, 2.65, YELLOW], ['W', u + 0.06, u + 0.36, 3.3, 4.4, 2.6, 2.66, 0xdcb400], ['W', u + 0.06, u + 0.24, 2.6, 3.3, 2.61, 2.65, YELLOW]]),
    ['N', 0, 19, -0.4, 0.9, 8.5, 8.6, 0x2c2f86], ...[0, 4.7, 9.4, 14.1, 18.9].map((u) => ['N', u, u + 0.2, -0.4, 1.05, 8.45, 8.65, 0x2c2f86]),
  ],
  floors: [['W', [[0, 0], [5.2, 0], [5.2, -8.8], [3.66, -8.8]], 26.2, true, 0x9b9c9f]],
  rails: [['W', 11.9, 22.2, 0.65, 0.4, 7.6, 'bars', 0xb9bcc0]],
  cloths: [['N', 2.6, 5.6, 4, 1, 0.6, 0xb9b5ac]],
  boards: [
    ...LOOK.flatMap((row, k) => row.map((name, b) => ['W', ...BAYS[b], ...Y(k), 0.05, name])), ['W', 1, 4.85, 22.5, 25.5, 0.05, 'teal'],
    ['W', 29.8, 34.4, ...Y(0), 0.05, 'teal'], ['W', 29.8, 34.4, 9.7, 11.3, 0.05, 'glass'], ['W', 29.8, 33.1, ...Y(2), 0.05, 'slant'], ['W', 29.8, 31.5, ...Y(3), 0.05, 'slant2'],
    ...[0.8, 7.1, 13.2, 19.2, 25.2].flatMap((u, k) => [['F', u, u + 5.2, ...Y(0), 0.05, k % 2 ? 'glass' : 'teal'], ['F', u, u + 5.2, 9.6, 11.25, 0.05, k % 2 ? 'teal' : 'glass']]),
    ['S', 0, DEEP, LOW, TOP + 0.1, 5.25, 'slope', 0, 5.15],
    ['W', 1, 4.5, 0.1, 5, 0.05, 'entry', 0.15], ['W', 5.6, 8, 1.6, 4.9, 0.05, 'glazed', 0.15], ['W', 8.1, 10.6, 1.6, 4.9, 0.05, 'entry', 0.15], ['W', 12.2, 16, 2.4, 4.9, 0.05, 'glazed', 0.15], ['W', 17.3, 21.8, 2.5, 4.9, 0.05, 'glazed', 0.15], ['W', 24.4, 27.7, 1.6, 4.9, 0.05, 'entry', 0.15],
    ...[7.2, 13.2, 19.2, 25.2].map((u) => ['F', u, u + 5.1, 1.6, 4.8, 0.05, 'glazed', 0.15]), ['W', 8.2, 10.2, 4, 4.9, 0.12, 'plaque'],
    ['W', 28.8, 34.2, 1.6, 4.8, 0.06, 'showroom', 0.35], ['F', 0.7, 6.3, 1.6, 4.8, 0.06, 'showroom', 0.35],
    ['W', 5.6, 16.7, 5.2, 6.15, 0.18, 'longFord', 0.3], ['W', 17.4, 22.4, 5.2, 6.1, 0.1, 'motor', 0.2], ['W', 5.8, 16.8, 22.2, 26.1, 0.08, 'roofFord', 0.15], ['W', 17.6, 29.8, 22.2, 26.1, 0.08, 'roofOpel', 0.15],
    ['W', 12.2, 16, -0.05, 1.65, 0.06, 'roller'], ['W', 17.3, 21.8, -0.05, 1.5, 0.06, 'roller'], ['W', 12.2, 16, 1.7, 2.2, 0.16, 'serviceFord'], ['W', 17.6, 21.4, 1.55, 2.4, 0.16, 'service', 0.3], ['W', 12.8, 15.6, 0.3, 1.6, 7.92, 'yard'],
    ['P', 0.02, 1.98, 0, 5.75, 0.03, 'pylon', 0.4], ['Q', 0.02, 1.98, 0, 5.75, 0.03, 'pylon', 0.4],
    ['N', 0.3, 10.5, 4.3, 5.3, 0.1, 'northFord', 0.2], ['N', 6.4, 9.7, 0.3, 3.9, 0.06, 'fordGlass', 0.25], ['N', 0.2, 18.5, 20.5, 21.8, 0.06, 'northFord'],
    ...[7.1, 10.1, 13.1, 16.2, 19.3].flatMap((y) => [1.1, 4.3, 6.7, 9].map((u) => ['N', u, u + 0.38, y - 0.19, y + 0.19, 0.04, 'vent'])),
  ],
  pictures: {
    teal: [300, 140, bay(5, [1, 3])], glass: [300, 140, bay(5, [4])], poster: [300, 140, bay(4, [], '#c9cbc9', poster)], green: [220, 140, bay(3, [1], '#86bd78')], lime: [260, 130, bay(4, [], '#b9cf94')],
    vechro: [320, 150, bay(5, [], '#dfe8dc', vechro)], first: [300, 150, bay(5, [], '#dfe8dc', first)], kalkat: [320, 150, bay(5, [2], null, kalkat)], printed: [300, 140, bay(5, [], '#d8dc9c', printed)],
    slant: [200, 150, cut('#86bd78')], slant2: [110, 150, cut(null)], slope: [320, 110, (g, w, h) => { ground(g, w, h, css(SILVER)); (g.fillStyle = '#979ba7'); for (let k = 1; k < 16; k++) g.fillRect((w * k) / 16, 0, 1.5, h); for (let k = 1; k < 4; k++) g.fillRect(0, (h * k) / 4, w, 1.5); }],
    entry: [240, 240, dark(4, true)], glazed: [300, 200, dark(2, false)], plaque: [160, 72, (g, w, h) => { ground(g, w, h, '#27407c'), says(g, 'FORD ΕΛΦΟΡ', w / 2, h * 0.28, w * 0.85, 'plain', h * 0.3, '#e8ebf2'), strokes(g, w * 0.15, h * 0.7, w * 0.7, h * 0.26, '#c9d0e2'); }],
    showroom: [430, 250, showroom], roller: [200, 80, roller], roofFord: [440, 156, roofFord], roofOpel: [488, 156, roofOpel], longFord: [690, 60, longFord], motor: [260, 47, word('Motor car', css(SILVER), '#eef0f3')], serviceFord: [220, 30, word('Service   Ford', '#dcdde1', '#2c3f86')], service: [300, 68, service], yard: [300, 156, yard], pylon: [160, 460, pylon], northFord: [640, 63, northFord], fordGlass: [300, 320, fordGlass],
    vent: [24, 24, (g, w, h) => { ground(g, w, h, '#8d8f98'), (g.fillStyle = '#4a4540'), g.fillRect(4, 5, w - 8, h - 9); }],
  },
  street: [['clear', 'W', 20.5, 10.3, 2, 'tree'], ['clear', 'W', 29, 10, 2, 'tree'], ['clear', 'N', 5.8, 9.8, 2, 'tree'], ['mulberry', 'N', 2, 9.8]],
  glows: [['W', 31.5, 1.4, 3.6, 3, 2.4, 1.2], ['W', 14, 1.3, 4, 2.4, 2.6, 0.9]],
};

export const PORTRAITS = { '12_9': { 24426: dealer } };
