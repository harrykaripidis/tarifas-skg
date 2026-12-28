// Κυψέλης with Σκύρου. Measured on Mapillary 1034332370605742, 3295828034071374, 1953981248376955, 837881223795242 and 389144780012418 (July 2022), 629868731891303, 182129924196098 and 3631450990414760 (April 2022),
// 4803996529669682, 3101637956776690 and 329710942296097 (February 2022). See src/world/portrait.js for what the numbers are.
// The low house is smaller here than on the map: the photos show its corner a good metre further in, and only a garden wall with a shed behind its north end.
import { BIG, CAFE, DOOR, MARKET, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [493, -2822];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const box = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const scribble = (g, x, y, w, h, col, seed, thick = 2) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k < 13; k++) g.quadraticCurveTo(x + (w * (k - r())) / 12, y + h * r(), x + (w * k) / 12, y + h * r()); g.stroke(); };
const stones = (g, x, y, w, h, seed, cols, line) => { const r = dice(seed); box(g, x, y, w, h, line); for (let b = y + 1; b < y + h - 3; b += 9) for (let a = x + 1 + 4 * r(); a < x + w - 4; a += 13) (g.fillStyle = cols[Math.floor(r() * cols.length)]), g.beginPath(), g.ellipse(a + 5, b + 4, 6, 4, r() - 0.5, 0, 7), g.fill(); };
const GREYS = ['#a7a9a8', '#8b8e8f', '#c0c1bd', '#74787a'], REDS = ['#a8725a', '#93604c', '#b98a70', '#7f5546'];
/** Small print that cannot be read in the photos. */
const strokes = (g, x, y, w, n, gap, col) => { g.fillStyle = col; for (let k = 0; k < n; k++) g.fillRect(x + w * 0.04 * (k % 3), y + k * gap, w * (0.9 - 0.13 * (k % 3)), gap * 0.42); };

// ---------------------------------------------------------------- pharmacy and Cartridge World
function cartridge(g, w, h) {
  const m = w / 5.9, Y = (y) => h - y * m; ground(g, w, h, '#1f4274');
  box(g, 0.9 * m, Y(4.15), 4.55 * m, 0.85 * m, '#f0d21c'), says(g, 'Cartridge World', 2.75 * m, Y(3.74), 2.3 * m, 'plain', 0.38 * m, '#1b2338');
  g.fillStyle = '#1b2338'; g.beginPath(); for (let k = 0; k < 16; k++) { const a = (k * Math.PI) / 8, r = (k % 2 ? 0.13 : 0.3) * m; g.lineTo(1.28 * m + r * Math.cos(a), Y(3.74) + r * Math.sin(a)); } g.fill(); strokes(g, 4.1 * m, Y(3.95), 1.2 * m, 3, 0.15 * m, '#4b4a2a');
  shade(g, 1.35 * m, Y(3.2), 3.75 * m, 3.15 * m, '#4a4f4e', '#1f2425'); box(g, 1.35 * m, Y(3.2), 3.75 * m, 1.15 * m, '#f2ce1f');
  says(g, 'Νο1', 2 * m, Y(2.95), m, 'plain', 0.24 * m, '#25304a'), strokes(g, 1.55 * m, Y(2.72), 0.95 * m, 3, 0.16 * m, '#5a5426'), says(g, 'ΚΥΨΕΛΗΣ', 3.2 * m, Y(2.78), 0.7 * m, 'plain', 0.14 * m, '#25304a'), says(g, '80', 3.2 * m, Y(2.56), m, 'plain', 0.24 * m, '#25304a');
  (g.strokeStyle = '#25304a'), (g.lineWidth = 1.5), g.strokeRect(2.78 * m, Y(2.9), 0.84 * m, 0.48 * m), says(g, 'ΞΑΝΑΓΕΜΙΣΤΕ', 4.4 * m, Y(2.98), 1.2 * m, 'plain', 0.17 * m, '#25304a'), says(g, 'ΕΞΟΙΚΟΝΟΜΗΣΤΕ', 4.4 * m, Y(2.5), 1.2 * m, 'plain', 0.16 * m, '#25304a'), says(g, 'μέχρι', 4.4 * m, Y(2.24), m, 'plain', 0.16 * m, '#25304a');
  box(g, 3.95 * m, Y(2.03), 1.12 * m, 0.66 * m, '#2b2226'), says(g, '50%', 4.5 * m, Y(1.7), 1.05 * m, 'plain', 0.52 * m, '#e8384a', 800);
  strokes(g, 1.5 * m, Y(1.65), 0.8 * m, 6, 0.19 * m, '#a9b6c9'), strokes(g, 4.1 * m, Y(1.2), 0.8 * m, 3, 0.18 * m, '#c5c9cc');
  for (const [x, y, a, b, c] of [[2.1, 0.85, 0.42, 0.75, '#c9d3cc'], [2.15, 0.45, 0.4, 0.38, '#7ba493'], [4.05, 0.8, 0.9, 0.08, '#c59f63'], [4.05, 0.45, 0.9, 0.08, '#c59f63'], [4.2, 0.75, 0.5, 0.28, '#b9bab6']]) box(g, x * m, Y(y), a * m, b * m, c);
  g.fillStyle = '#cfd3d2'; for (const x of [1.35, 2.55, 3.8, 5.06]) g.fillRect(x * m, Y(2.05), 0.05 * m, 2 * m);
  scribble(g, 0.62 * m, Y(2), 0.62 * m, 0.7 * m, '#e4dc38', 5, 3);
}
const lettersOver = (g, w, m, Y) => { box(g, 0, Y(3.05), w, 0.62 * m, '#8b9391'); };
function chemist(g, w, h) {
  const m = w / 5.6, Y = (y) => h - y * m; ground(g, w, h, '#7d8381'); shade(g, 0.1 * m, Y(3.55), 5.35 * m, 0.5 * m, '#b9b19a', '#4a5150');
  lettersOver(g, w, m, Y), says(g, 'ΦΑΡΜΑΚΕΙΟ', w * 0.52, Y(2.74), w * 0.86, 'plain', 0.52 * m, '#1d6b52');
  shade(g, 0.1 * m, Y(2.38), 2.55 * m, 2.2 * m, '#59645f', '#2b3231'); box(g, 0.12 * m, Y(2.32), 2.2 * m, 2.1 * m, '#56b83c'), shade(g, 0.32 * m, Y(2.1), 1.8 * m, 1.72 * m, '#1c2023', '#aeb4b4');
  box(g, 1.25 * m, Y(1.95), 0.8 * m, 1.5 * m, '#e9efec'), says(g, 'DERCOS', 1.65 * m, Y(1.82), 0.7 * m, 'plain', 0.15 * m, '#26403a'), box(g, 1.33 * m, Y(1.6), 0.64 * m, 0.72 * m, '#1f7f63'), box(g, 1.55 * m, Y(1.5), 0.2 * m, 0.62 * m, '#dfe9e4'), says(g, 'VICHY', 1.8 * m, Y(0.6), 0.5 * m, 'plain', 0.13 * m, '#26403a');
  shade(g, 2.85 * m, Y(2.38), 1.2 * m, 2.3 * m, '#6a5a5c', '#c7848c'); for (const x of [3.13, 3.77]) (g.strokeStyle = '#a92f3d'), (g.lineWidth = 3), g.beginPath(), g.arc((x - 0.09) * m, Y(1.32), 0.11 * m, 2.6, 6.2), g.arc((x + 0.09) * m, Y(1.32), 0.11 * m, 3.2, 6.9), g.lineTo(x * m, Y(0.98)), g.closePath(), g.stroke();
  shade(g, 4.2 * m, Y(2.2), 1.2 * m, 2 * m, '#d2333f', '#b04a52'), box(g, 4.55 * m, Y(1.45), 0.5 * m, 0.5 * m, '#e8c9c8'), strokes(g, 4.35 * m, Y(1.95), 0.8 * m, 2, 0.14 * m, '#f2dcdc');
  g.fillStyle = '#a5aaa8'; for (const x of [0, 2.7, 3.42, 4.08, 5.5]) g.fillRect(x * m, Y(2.42), 0.08 * m, 2.42 * m);
}
const bay = (brown) => (g, w, h) => {
  const m = w / 2.8, Y = (y) => h - y * m; ground(g, w, h, brown ? '#5d3f3a' : '#6d7371'); shade(g, 4, Y(3.5), w - 8, 0.5 * m, '#5a4a3f', '#25201e'), lettersOver(g, w, m, Y);
  says(g, brown ? 'ΦΑΡΜΑΚΕΙΟ' : 'Pharmacie  Pharmacy', w / 2, Y(2.85), w * 0.86, 'plain', 0.22 * m, '#e4e8e6'), says(g, 'Farmacia  Apotheke', w / 2, Y(2.58), w * 0.7, 'plain', 0.13 * m, '#d3d8d6');
  shade(g, 4, Y(2.35), w - 8, 2.2 * m, brown ? '#6a3c3a' : '#58666a', '#262a2b');
  if (brown) box(g, 0.25 * m, Y(1.7), 0.35 * m, 0.95 * m, '#27396b'), box(g, 1.2 * m, Y(1.9), 1.2 * m, 1.2 * m, '#e6e4e0'), box(g, 1.5 * m, Y(1.65), 0.6 * m, 0.7 * m, '#c4676b');
  else box(g, 0.3 * m, Y(1.95), 1.3 * m, 0.4 * m, '#d9b73a'), shade(g, 0.3 * m, Y(1.55), 1.3 * m, 0.85 * m, '#4c9ab4', '#2b5b45'), box(g, 1.85 * m, Y(1.8), 0.7 * m, 0.95 * m, '#cfd5d4');
};
const lattice = (g, w, h) => { shade(g, 0, 0, w, h, '#3c2b2e', '#17181b'); (g.strokeStyle = 'rgba(175,170,165,.45)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 10) g.moveTo(x, h * 0.25), g.lineTo(x + h * 0.75, h), g.moveTo(x + h * 0.75, h * 0.25), g.lineTo(x, h); g.stroke(); box(g, 0, 0, w, h * 0.17, '#5c1f28'), strokes(g, w * 0.2, h * 0.05, w * 0.6, 2, h * 0.055, '#d8b8a4'); };

const LEMON = 0xe8d595, CHALK = 0xe6e3da;
/** Windows between the balconies: the shader's own have a wide margin of wall in the colour of the house, which shows on storeys of another colour. */
const win = (f, us, y0, fh, n, w = 1.5) => us.flatMap((u) => Array.from({ length: n }, (_, k) => [f, u, u + w, y0 + fh * k + 0.95, y0 + fh * k + 2.5, 0.05, 'ks shutter']));
const shutter = (col, dark) => (g, w, h) => { ground(g, w, h, '#d8d2c6'); for (const x of [0.06, 0.52]) { box(g, w * x, h * 0.06, w * 0.42, h * 0.88, col); g.fillStyle = dark; for (let y = h * 0.1; y < h * 0.92; y += 5) g.fillRect(w * x + 3, y, w * 0.42 - 6, 2); } };
const pharmacy = {
  name: 'kypselis-skyrou pharmacy', at: AT, seed: 16428, levels: 5, gf: 4.6, fh: 3.2, back: 1, first: 1, sun: true, paint: CHALK, slab: [0.45, 0xe9e6de],
  ring: [[26.1, 2.5, 0], [18.8, 11.1, 1], [6.7, 1, 1], [14.4, -7.8, 0]],
  frames: { S: { wall: 1 }, K: { wall: 2 } },
  flats: { rail: 'bars', iron: 0x9d9b95, cloth: 0xd9d4c6, stripes: false },
  storeys: { 1: [[3.4, 'flats'], [7, 'blind'], [15.74, 'flats']], 2: [[5.8, 'blind'], [11.67, 'flats']] },
  plain: [['S', 0, 9.9, -0.8, 4.6, 0, 0x6e625a], ['S', 9.9, null, -0.8, 4.6, 0, 0xb5a893], ['K', 0, null, -0.8, 4.6, 0, 0x8b8178], ['K', 0, 5.8, 4.62, 7.78, 0.02, LEMON]],
  panes: [['S', 10.6, 11.9, 0, 2.9, 0.05, DOOR]],
  boxes: [
    ['K', -0.1, 12.75, 4.12, 4.33, 0, 1.15, CHALK], ['S', 0, 15.74, 4.13, 4.32, 0, 1.15, CHALK], ['K', 6.05, 11.67, 3.62, 4.05, 0, 0.35, 0xc2c3bf],
    ...[[-0.02, 0.3], [3.35, 3.75], [6.55, 6.95], [9.6, 10.05]].map(([a, z]) => ['S', a, z, -0.8, 4.1, 0, 0.16, 0x7d6357]), ['S', 12.2, 12.5, -0.8, 4.1, 0, 0.1, 0xcbbfa9], ['S', 14.9, 15.7, -0.8, 4.1, 0, 0.1, 0xcbbfa9],
    ['S', 9.35, 10, 3.2, 3.95, 0.16, 0.5, 0xd4d4ce], ['S', 14.6, 15.4, 3.2, 3.8, 0.1, 0.45, 0xd4d4ce], ['K', 3.35, 5.45, 10.35, 10.45, 0, 0.8, 0xd9d4c6],
  ],
  cloths: [['S', 7.3, 15.4, 10.85, 1.7, 0.6, 0xd6d1c4], ['S', 0.2, 3.2, 10.85, 1.5, 0.5, 0xd6d1c4], ['K', 6.2, 11.4, 10.85, 1.5, 0.5, 0xd6d1c4], ['S', 4.5, 6.2, 10.3, 0.9, 0.7, 0xcfc8b4]],
  boards: [...win('S', [4.7], 4.6, 3.2, 3, 1.35), ...win('K', [2.1], 4.6, 3.2, 3, 1.7), ['K', 0.08, 5.98, 0, 4.1, 0.08, 'ks cartridge', 0.25], ['K', 6.05, 11.6, 0.05, 3.6, 0.08, 'ks chemist', 0.25], ['S', 0.32, 3.33, 0.05, 3.55, 0.06, 'ks bay', 0.2], ['S', 3.77, 6.53, 0.05, 3.55, 0.06, 'ks bay', 0.2], ['S', 6.97, 9.58, 0.05, 3.55, 0.06, 'ks bay brown', 0.15], ['S', 12.55, 14.85, 0, 3.7, 0.06, 'ks lattice', 0.05]],
  pictures: { 'ks shutter': [80, 90, shutter('#6b3f36', '#4a2a25')], 'ks cartridge': [384, 267, cartridge], 'ks chemist': [340, 217, chemist], 'ks bay': [190, 238, bay(false)], 'ks bay brown': [170, 225, bay(true)], 'ks lattice': [120, 193, lattice] },
  glows: [['K', 3, 1.2, 3, 2.6, 1.9, 1.2], ['K', 8.8, 1.2, 3, 2.6, 1.8, 1.1]],
  street: [...[2, 4.2, 6.4, 8.6, 10.8].map((u) => ['bollard', 'K', u, 2.3]), ['orange', 'K', -2.2, 1.9, 1], ['orange', 'K', -6.4, 1.9, 1]],
};

// ---------------------------------------------------------------- Tobacco Home and Clever Wash
function tobacco(g, w, h) {
  ground(g, w, h, '#c98f52'); const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#b9814b'), f.addColorStop(0.5, '#e0b46e'), f.addColorStop(1, '#bd834a'), (g.fillStyle = f), g.fillRect(0, 0, w, h * 0.76);
  says(g, 'TOBACCO', w * 0.2, h * 0.22, w * 0.36, 'plain', h * 0.25, '#4a1f1a'), says(g, 'ΤΣΙΓΑΡΑ', w * 0.22, h * 0.55, w * 0.3, 'plain', h * 0.22, '#4a1f1a'), says(g, 'HOME', w * 0.8, h * 0.22, w * 0.3, 'plain', h * 0.25, '#4a1f1a'), says(g, 'MINI MARKET', w * 0.8, h * 0.55, w * 0.34, 'plain', h * 0.17, '#4a1f1a');
  for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k - 2) * 0.62; (g.fillStyle = k % 2 ? '#d8691f' : '#e88a2c'), g.beginPath(), g.ellipse(w * 0.5 + Math.cos(a) * h * 0.17, h * 0.42 + Math.sin(a) * h * 0.17, h * 0.2, h * 0.075, a, 0, 7), g.fill(); } box(g, w * 0.44, h * 0.55, w * 0.12, h * 0.1, '#b3242a');
  box(g, 0, h * 0.76, w, h * 0.24, '#5a1a1d'); for (let k = 0; k < 5; k++) box(g, w * (0.01 + 0.198 * k), h * 0.79, w * 0.185, h * 0.19, '#c3202c'), says(g, ['1.35', '1.25', '1.10', '1€', '1.80'][k], w * (0.11 + 0.198 * k), h * 0.89, w * 0.16, 'plain', h * 0.14, '#ffffff');
}
function offers(g, w, h) {
  ground(g, w, h, '#d79a74'), says(g, 'ΠΡΟΣΦΟΡΕΣ ΤΟΥ ΜΗΝΑ', w * 0.52, h * 0.09, w * 0.86, 'plain', h * 0.11, '#a3231f');
  const t = [['ΑΥΓΑ', '1.25'], ['4 ΧΑΡΤΑΚΙΑ', '1.00'], ['BARILLA', '1.45'], ['Coca Cola', '0.70'], ['PILS', '0.85'], ['ΝΕΡΟ', '1.45']];
  t.forEach(([a, b], k) => { const x = w * (0.04 + 0.32 * (k % 3)), y = h * (0.18 + 0.36 * Math.floor(k / 3)); box(g, x, y, w * 0.28, h * 0.32, '#f3eee6'), says(g, a, x + w * 0.14, y + h * 0.06, w * 0.26, 'plain', h * 0.075, '#33302e'), box(g, x + w * 0.03, y + h * 0.12, w * 0.07, h * 0.16, ['#b8874a', '#3f6fa8', '#27508f', '#a11f24', '#3f7a4f', '#6fa9c9'][k]), says(g, b, x + w * 0.19, y + h * 0.22, w * 0.16, 'plain', h * 0.13, '#b3202a'); });
  box(g, 0, h * 0.9, w, h * 0.1, '#35201d'), says(g, '…πιο φθηνά και από το SUPERMARKET', w / 2, h * 0.95, w * 0.92, 'plain', h * 0.07, '#f1d9c8');
}
function counter(g, w, h) {
  shade(g, 0, 0, w, h, '#3a3a3c', '#17181a'); const r = dice(11), x = w * 0.62; box(g, 0, h * 0.2, x, h * 0.8, '#8e9094');
  for (let k = 0; k < 7; k++) for (let i = 0; i < 6; i++) box(g, (x * i) / 6 + 2, h * (0.22 + 0.11 * k), x / 6 - 4, h * 0.09, k < 3 ? ['#86493d', '#a3966a', '#596f84', '#b5b1a8', '#5f7560'][Math.floor(r() * 5)] : '#5c5f64');
  for (let k = 0; k < 30; k++) box(g, x + 5 + (w - x - 14) * r(), h * (0.2 + 0.11 * (k % 6)), 7, 8, ['#6b3a33', '#7d7249', '#435a6e', '#5b6650'][k % 4]); box(g, x, 0, 3, h, '#c8ccca');
}
function shopWindow(g, w, h) {
  shade(g, 0, 0, w, h, '#4d5856', '#1e2425'); const r = dice(23); for (let k = 0; k < 40; k++) box(g, w * r(), h * (0.5 + 0.28 * r()), 9, 11, ['#8c3a2c', '#b98b3c', '#4f7a58', '#c9c3b4'][k % 4]);
  ['0,80€', '1€', '1,50€', '1,20€'].forEach((t, k) => { box(g, w * (0.02 + 0.245 * k), h * 0.24, w * 0.23, h * 0.24, '#f4f1ee'), box(g, w * (0.02 + 0.245 * k), h * 0.24, w * 0.23, h * 0.07, '#c22531'), says(g, t, w * (0.135 + 0.245 * k), h * 0.41, w * 0.2, 'plain', h * 0.085, '#b3202a'); });
  box(g, w * 0.03, h * 0.79, w * 0.62, h * 0.2, '#c81f2b'), says(g, 'ALGIDA', w * 0.17, h * 0.93, w * 0.2, 'plain', h * 0.07, '#ffffff'), (g.fillStyle = '#f3d9c2'), g.beginPath(), g.arc(w * 0.5, h * 0.88, h * 0.06, 0, 7), g.fill(), (g.strokeStyle = '#d5dad8'), (g.lineWidth = 4), g.strokeRect(0, 0, w, h);
}
const reds = (g, w, h) => { ground(g, w, h, '#d5e6e0'); [['PILS', '0,85'], ['RED', '1,40'], ['HELL', '0,80']].forEach(([a, b], k) => { box(g, 0, h * (0.345 * k), w, h * 0.3, '#b81f2a'), says(g, k === 1 ? '·····' : a, w / 2, h * (0.09 + 0.345 * k), w * 0.9, 'plain', h * 0.09, '#fff'), says(g, b, w / 2, h * (0.22 + 0.345 * k), w * 0.9, 'plain', h * 0.11, '#fff'); }); };
const upright = (g, w, h) => { ground(g, w, h, '#c01f2b'); [...'MINI MARKET'].forEach((c, k) => says(g, c, w / 2, h * (0.06 + 0.088 * k), w, 'plain', h * 0.085, '#fff')); };
function clever(g, w, h) {
  ground(g, w, h, '#ddd6c9'), box(g, 0, 0, w * 0.115, h, '#e88422'), (g.strokeStyle = '#f7e6cf'), (g.lineWidth = h * 0.12), g.beginPath(), g.arc(w * 0.055, h * 0.5, h * 0.24, 0.6, 5.6), g.stroke();
  says(g, 'clever', w * 0.3, h * 0.46, w * 0.28, 'plain', h * 0.78, '#2f7f93', 800), says(g, 'WASH', w * 0.62, h * 0.52, w * 0.27, 'plain', h * 0.62, '#2d3568'), ['SELF', 'SERVICE', 'LAUNDRY'].forEach((t, k) => says(g, t, w * 0.89, h * (0.24 + 0.27 * k), w * 0.15, 'plain', h * 0.22, '#2d3568'));
}
function laundry(g, w, h) {
  const m = w / 6.8; ground(g, w, h, '#c9c3b6'); const glass = (a, b) => { shade(g, a * m, h * 0.03, (b - a) * m, h * 0.8, '#7d8f8d', '#2f3738'), box(g, a * m, h * 0.83, (b - a) * m, h * 0.15, '#ee9320'); };
  glass(0.15, 2.45), glass(3.2, 5.95); box(g, 3.2 * m, h * 0.03, 1.15 * m, h * 0.95, '#2a2524'), box(g, 4.32 * m, h * 0.03, 0.07 * m, h * 0.95, '#d5d1c6');
  for (const [x, a, b] of [[2.5, 'WASH', '& DRY'], [6, 'ΠΛΕΝΕΤΕ', '& ΣΤΕΓΝΩΝΕΤΕ']]) { shade(g, x * m, h * 0.02, 0.66 * m, h * 0.96, '#2f9ecb', '#2a4a93'); for (const [i, j] of [[0.25, 0.1], [0.42, 0.15], [0.3, 0.2]]) (g.strokeStyle = '#d9f0f6'), (g.lineWidth = 2), g.beginPath(), g.arc((x + i) * m, h * j, 0.09 * m, 0, 7), g.stroke(); says(g, a, (x + 0.33) * m, h * 0.34, 0.6 * m, 'plain', 0.22 * m, '#fff'), says(g, b, (x + 0.33) * m, h * 0.43, 0.6 * m, 'plain', 0.2 * m, '#fff'), strokes(g, (x + 0.08) * m, h * 0.58, 0.5 * m, 4, h * 0.05, '#cfe4f0'); }
  for (const x of [1.35, 5.1]) for (const [i, j, r, c, t] of [[0, 0.55, 0.3, '#2a93ba', '1'], [-0.35, 0.68, 0.26, '#2b3a78', ''], [0.32, 0.6, 0.17, '#e07a22', ''], [0.08, 0.76, 0.36, '#2a93ba', '5']]) (g.fillStyle = '#eef3f3'), g.beginPath(), g.arc((x + i) * m, h * j, r * m, 0, 7), g.fill(), (g.fillStyle = c), g.beginPath(), g.arc((x + i) * m, h * j, r * m * 0.88, 0, 7), g.fill(), t && says(g, t, (x + i) * m, h * j, r * m, 'plain', r * m * 1.1, '#fff');
}
const MINT = 0xcfe4dd, TAUPE = 0x8d7a6c, NAVY = 0x1f2433;
const kiosk = {
  name: 'kypselis-skyrou tobacco', at: AT, seed: 14940, levels: 4, gf: 4.7, fh: 3.3, back: 1, first: 1, sun: true, paint: TAUPE, slab: [0.4, 0xd6cdc1],
  ring: [[12.2, 17.5, 0], [4.6, 26.4, 2], [-2.5, 20.3, 2], [-4.1, 22.1, 0], [-8.7, 18, 1], [0.7, 7.4, 1]],
  frames: { K: { wall: 4 }, S: { wall: 5 } },
  flats: { rail: 'ornate', iron: 0xaeb5ae, cloth: 0xdcd8cc, stripes: false },
  storeys: { 4: [[2.9, 'flats'], [12.1, 'blind'], [14.17, 'flats']], 5: [[4.3, 'flats'], [11.6, 'blind'], [15.31, 'flats']] },
  plain: [['K', 0, null, -0.8, 4.7, 0, MINT], ['S', 0, 1.3, -0.8, 4.7, 0, 0xb3a592], ['S', 1.3, 11.3, -0.8, 4.7, 0, 0xc6baa4], ['S', 11.3, null, -0.8, 4.7, 0, MINT]],
  panes: [['S', 9, 10.2, 0, 2.7, 0.05, DOOR], ['S', 12.5, 14.2, 1.3, 2.7, 0.05, SHOP, MARKET], ['K', 11.95, 13.75, 0.3, 3.4, 0.05, BIG, MARKET]],
  boxes: [
    ['K', -1.1, 14.17, 4.18, 4.4, 0, 1.1, 0xb9ab9c], ['S', 0, 15.31, 4.19, 4.39, 0, 1.1, 0xb9ab9c], ['K', 12.1, 13.1, 3.5, 4.1, 0, 0.4, 0xd8d8d2], ['S', 0.6, 1.3, 2.4, 3, 0, 0.35, 0xd8d8d2], ['S', 8.45, 8.75, -0.8, 3.3, 0, 0.08, 0xa8967c], ['S', 10.45, 11, -0.8, 3.3, 0, 0.08, 0xa8967c],
    ['K', 11.9, 13.8, 0.3, 0.95, 0.05, 0.08, 0x1f8f86],
  ],
  cloths: [['K', 3.75, 7.75, 3.3, 1.1, 0.6, NAVY], ['K', 0.1, 2.7, 11, 1.4, 0.6, 0xdcd8cc], ['S', 0.2, 4.1, 11, 1.4, 0.6, 0xdcd8cc], ['S', 11.8, 15.1, 11, 1.4, 0.6, 0xdcd8cc]],
  boards: [...win('K', [4.4, 9], 4.7, 3.3, 2, 1.9), ...win('S', [5.6, 9.2], 4.7, 3.3, 2, 1.7), ['K', 3.6, 8.1, 3.32, 4.15, 0.08, 'ks tobacco', 0.5], ['K', 0.6, 3.2, 1, 2.8, 0.05, 'ks offers', 0.05], ['K', 4.2, 7.5, 0, 2.65, 0.06, 'ks counter', 0.35], ['K', 3.75, 7.75, 2.42, 2.72, 1.13, 'ks valance', 0.05], ['K', 7.85, 8.25, 1.3, 2.75, 0.06, 'ks reds', 0.1], ['K', 8.45, 11.2, 0.25, 3.35, 0.06, 'ks window', 0.3],
    ['S', 1.4, 8.2, 3.25, 4.1, 0.1, 'ks clever', 0.4], ['S', 1.4, 8.2, 0, 3.2, 0.07, 'ks laundry', 0.3], ['S', 11.8, 14.3, 3, 4, 0.06, 'ks tobacco', 0.3], ['S', 15, 15.28, 1.4, 3.8, 0.06, 'ks upright', 0.1]],
  pictures: { 'ks shutter': [80, 90, shutter('#7a6458', '#54443b')], 'ks tobacco': [400, 105, tobacco], 'ks offers': [230, 159, offers], 'ks counter': [230, 185, counter], 'ks valance': plate(360, 27, '#1f2433', [['TOBACCO HOME', 0.54, 'plain', 22, '#f1f1ee']]), 'ks reds': [40, 145, reds], 'ks window': [200, 225, shopWindow], 'ks clever': [520, 65, clever], 'ks laundry': [470, 221, laundry], 'ks upright': [20, 171, upright] },
  glows: [['K', 5.8, 1.4, 3.2, 3, 2.1, 1.3], ['K', 9.8, 1.2, 2.8, 2.4, 1.8, 1.1], ['S', 4.8, 1.2, 3, 3, 1.9, 1.2]],
  street: [...[1.3, 3.3, 6.2, 8.2, 11.1].map((u) => ['bollard', 'K', u, 2.3])],
};

// ---------------------------------------------------------------- the bakery with the painted wall
function oven(g, w, h) {
  const m = w / 9, Y = (y) => h - y * m; ground(g, w, h, '#77787a'); const r = dice(31);
  for (let x = 0.6; x < 9; x += 0.34) { const a = 0.45 + 0.75 * r(), b = 0.24 + 0.1 * r(); box(g, x * m, Y(2.35 + a), b * m, (a + 0.3) * m, ['#4d5054', '#5b5e62', '#43464a'][Math.floor(r() * 3)]); g.fillStyle = '#9a9da0'; for (let k = 0; k < 4; k++) g.fillRect((x + 0.05) * m, Y(2.25 + a - 0.17 * k), b * 0.6 * m, 2); }
  (g.save(), g.beginPath(), g.ellipse(1.75 * m, Y(0.75), 1.05 * m, 1.6 * m, 0, Math.PI, 0), g.rect(1.35 * m, Y(3), 0.75 * m, 0.8 * m), g.clip()), stones(g, 0.6 * m, Y(3), 2.4 * m, 2.4 * m, 3, GREYS, '#4b4e50'), g.restore();
  (g.fillStyle = '#7d1f20'), g.beginPath(), g.ellipse(2.4 * m, Y(0.78), 0.34 * m, 0.85 * m, 0, Math.PI, 0), g.fill();
  box(g, 3.05 * m, Y(2.1), 1.75 * m, 1.35 * m, '#53575b'); (g.strokeStyle = '#a9adb0'), (g.lineWidth = 1), g.beginPath(); for (let k = 0; k < 6; k++) g.moveTo((3.05 + 0.33 * k) * m, Y(1.4)), g.lineTo((3 + 0.36 * k) * m, Y(0.75)); g.moveTo(3.05 * m, Y(1.1)), g.lineTo(4.8 * m, Y(1.1)); g.stroke();
  (g.strokeStyle = '#a5743a'), (g.lineWidth = 3), g.beginPath(), g.moveTo(2.7 * m, Y(1.25)), g.lineTo(4.4 * m, Y(1.75)), g.stroke(); for (const [x, y] of [[2.9, 0.95], [3.3, 0.9], [3.1, 1.12], [3.9, 1.75], [4.2, 1.85]]) (g.fillStyle = '#c98a3f'), g.beginPath(), g.ellipse(x * m, Y(y), 0.2 * m, 0.1 * m, 0.1, 0, 7), g.fill();
  const wheat = (x) => { stones(g, (x - 0.19) * m, Y(2.6), 0.38 * m, 2 * m, 7 + Math.round(x), GREYS, '#4b4e50'); for (let k = 0; k < 8; k++) for (const s of [-1, 1]) (g.fillStyle = '#e0b93a'), g.beginPath(), g.ellipse((x + 0.07 * s) * m, Y(2.35 - 0.17 * k), 0.05 * m, 0.11 * m, 0.5 * s, 0, 7), g.fill(); box(g, x * m - 1, Y(1), 2, 0.3 * m, '#e0b93a'); };
  const brick = (x, a) => { box(g, x * m, Y(2.4), a * m, 1.75 * m, '#8c1f26'); g.fillStyle = 'rgba(50,10,12,.4)'; for (let y = 0; y < 14; y++) g.fillRect(x * m, Y(2.4 - 0.125 * y), a * m, 1); };
  brick(5.25, 1.95), brick(7.7, 0.9), wheat(5), wheat(7.45), wheat(8.78);
  (g.fillStyle = '#5d1319'), (g.strokeStyle = '#e0b93a'), (g.lineWidth = 3), g.beginPath(), g.ellipse(6.22 * m, Y(1.62), 0.74 * m, 0.52 * m, 0, 0, 7), g.fill(), g.stroke(), says(g, 'ΒΚ', 6.22 * m, Y(1.6), m, 'slab', 0.62 * m, '#ecc54b'), (g.fillStyle = '#ecc54b'), g.beginPath(), g.arc(6.22 * m, Y(2.25), 0.15 * m, 0, 7), g.fill();
  (g.strokeStyle = '#e0b93a'), (g.lineWidth = 3), g.strokeRect(7.84 * m, Y(2.3), 0.62 * m, 1.45 * m); ['Coffee', 'Breakfast', 'Snacks', 'Bread'].forEach((t, k) => says(g, t, 8.15 * m, Y(2.05 - 0.29 * k), 0.54 * m, 'comic', 0.2 * m, '#f3ead6'));
  box(g, 0, Y(0.6), w, 0.6 * m, '#8b8a88'); g.fillStyle = '#6d6c6b'; for (let y = 0; y < 4; y++) for (let x = (y % 2) * 8; x < w; x += 17) g.fillRect(x, Y(0.58 - 0.15 * y), 15, 0.012 * m + 1); box(g, 7.6 * m, Y(0.45), 0.9 * m, 0.27 * m, '#6b2a28'), scribble(g, 7.65 * m, Y(0.42), 0.8 * m, 0.2 * m, '#c8b04a', 9, 1.5);
}
function bakery(g, w, h) {
  const m = w / 9.7, Y = (y) => h - y * m; ground(g, w, h, '#55575a'); const r = dice(41);
  for (const [a, b] of [[0.2, 1.35], [1.95, 5.3], [6.05, 9]]) { shade(g, a * m, Y(3.1), (b - a) * m, 2.95 * m, '#3a3431', '#141414'); for (let k = 0; k < (b - a) * 9; k++) box(g, (a + 0.15 + (b - a - 0.4) * r()) * m, Y(1.3 + 0.3 * (k % 3)), 9, 4, ['#8f6a3c', '#7a5230', '#9c8058', '#5f3d24'][k % 4]); for (let k = 0; k < 3; k++) box(g, (a + 0.1) * m, Y(1.22 + 0.3 * k), (b - a - 0.2) * m, 1.5, '#8a8378'); if (a < 6) box(g, a * m, Y(0.95), (b - a) * m, 0.12 * m, '#e4e0d6'), box(g, a * m, Y(0.83), (b - a) * m, 0.5 * m, '#17181a'); }
  says(g, 'ΑΡΤΟΠΟΙΙΑ - ΖΑΧΑΡΟΠΛΑΣΤΙΚΗ', 3.62 * m, Y(2.72), 3 * m, 'plain', 0.2 * m, '#c8533f'), says(g, 'ΚΑΤΣΙΩΤΑΣ', 3.62 * m, Y(2.4), 2 * m, 'slab', 0.32 * m, '#d8553c');
  box(g, 7 * m, Y(2.75), 1.05 * m, 2.7 * m, '#1b1a19'), (g.strokeStyle = '#a8a9a7'), (g.lineWidth = 2), g.strokeRect(7 * m, Y(2.75), 1.05 * m, 2.7 * m), box(g, 4.4 * m, Y(2.1), 0.8 * m, 1.1 * m, '#8c2c25');
  for (const [a, b] of [[1.37, 0.55], [5.33, 0.7], [9.05, 0.65]]) stones(g, a * m, Y(1.95), b * m, 1.95 * m, 5 + Math.round(a), GREYS, '#4b4e50'); box(g, 0, Y(0.3), 6 * m, 0.3 * m, '#9a9894');
}
const awning = (g, w, h) => { ground(g, w, h, '#d9cfb8'); box(g, w * 0.418, 0, 3, h, '#6d6558'); const c = '#a08a6c'; says(g, 'γλυκά παραγωγής μας', w * 0.21, h * 0.3, w * 0.34, 'slab', h * 0.24, c), says(g, 'με αγνά υλικά', w * 0.29, h * 0.72, w * 0.2, 'brush', h * 0.2, c), says(g, 'ψωμί με προζύμι', w * 0.68, h * 0.24, w * 0.34, 'slab', h * 0.24, c), says(g, 'κουλούρια', w * 0.57, h * 0.54, w * 0.2, 'slab', h * 0.17, c), says(g, 'βουτήματα', w * 0.8, h * 0.54, w * 0.2, 'slab', h * 0.17, c), says(g, 'με αγνά υλικά', w * 0.87, h * 0.8, w * 0.2, 'brush', h * 0.18, c); };
const PLASTER = 0xe3ddd0, SOOT = 0x77787a;
const oven_house = {
  name: 'kypselis-skyrou bakery', at: AT, seed: 25554, levels: 4, gf: 4.7, fh: 3.1, back: 1, first: 1, sun: true, paint: PLASTER, slab: [0.45, 0xe9e5db],
  ring: [[4.7, -16.3, 1], [-2.4, -8.6, 1], [-10.6, -16.1, 0], [-6.1, -21, 2], [-5, -20.1, 2], [-2.5, -22.8, 0]],
  frames: { K: { wall: 0 }, S: { wall: 1 } },
  flats: { rail: 'bars', iron: 0x55524e, cloth: 0xb58d78, stripes: false },
  storeys: { 0: [[6.6, 'flats', { tint: 0xe2cd98 }], [10.46, 'blind']], 1: [[4, 'blind'], [11.11, 'flats']] },
  plain: [['K', 0, 9.7, -0.8, 4.7, 0, 0x55575a], ['K', 9.7, null, -0.8, 4.7, 0, 0x7a6c62], ['S', 0, 2.1, -0.8, 4.7, 0, 0xd6cdbd], ['S', 2.1, null, -0.8, 4.7, 0, SOOT]],
  panes: [['S', 0.65, 1.75, 0.2, 3, 0.05, DOOR]],
  boxes: [
    ['S', 0, 12.1, 4.02, 4.22, 0, 1, PLASTER], ['K', 0, 10.46, 4.21, 4.24, 0, 0.98, PLASTER], ['S', 0, 0.55, -0.8, 3.2, 0, 0.1, 0xb8a78f], ['S', 1.85, 2.2, -0.8, 3.2, 0, 0.1, 0xb8a78f], ['S', 0, 2.2, 3.2, 3.35, 0, 0.5, 0xcfc5b4],
    ['S', 3.4, 4.35, 2.95, 3.95, 0, 0.45, 0xd8d5cb],
  ],
  cloths: [['K', -0.6, 9.2, 4.15, 1.5, 1.25, 0xd9cfb8], ['K', 0.3, 4, 10.75, 1.5, 1.5, 0xe8bd1c], ['K', 4.3, 6.3, 10.75, 1, 1, 0xb9a78c], ['K', 0.3, 1.9, 7.6, 1, 1, 0xb9a78c], ['K', 4, 6.3, 7.6, 1, 1, 0xb9a78c], ['S', 4.3, 10.8, 10.75, 1.5, 1, 0xb58d78], ['S', 4.3, 9.6, 7.6, 1.5, 1.2, 0xb58d78]],
  boards: [...win('S', [0.9], 4.7, 3.1, 2, 1.7), ...win('K', [6.95], 4.7, 3.1, 2, 2.7), ['K', 0, 9.7, 0, 3.15, 0.06, 'ks bakery', 0.25], ['K', -0.55, 9.15, 3, 4.08, 0, 'ks awning', 0, 'cloth'], ['S', 2.22, 11.08, 0, 3.35, 0.05, 'ks oven', 0], ['S', 5.3, 11.1, 3.4, 3.95, 0.12, 'ks katsiotas', 0.2]],
  pictures: { 'ks shutter': [80, 90, shutter('#a89a86', '#80735f')], 'ks bakery': [580, 188, bakery], 'ks awning': [490, 82, awning], 'ks oven': [560, 212, oven], 'ks katsiotas': plate(440, 42, '#1d1a19', [['ΦΟΥΡΝΟΣ  ΚΑΤΣΙΩΤΑΣ', 0.54, 'slab', 32, '#ecd9a6']]) },
  glows: [['K', 3.6, 1.3, 3, 3, 1.9, 1.3], ['K', 7.5, 1.3, 3, 2.4, 1.9, 1.3]],
  street: [...[1.4, 3.2, 4.8, 6.4, 8].map((u) => ['bollard', 'K', u, 2.1]), ['bollard', 'S', 1.6, 1.8], ['bollard', 'S', 5.7, 1.8]],
};

// ---------------------------------------------------------------- the low old house: taverna, butcher, African restaurant
function cow(g, x, y, s, a, b) { (g.fillStyle = a), g.beginPath(), g.ellipse(x, y, 13 * s, 7 * s, 0, 0, 7), g.fill(), g.beginPath(), g.ellipse(x + 15 * s, y - 5 * s, 5 * s, 4 * s, 0.4, 0, 7), g.fill(); for (const k of [-10, -5, 6, 10]) g.fillRect(x + k * s, y, 2.6 * s, 14 * s); (g.fillStyle = b), g.beginPath(), g.ellipse(x - 4 * s, y - 2 * s, 5 * s, 4 * s, 0.5, 0, 7), g.ellipse(x + 7 * s, y + 1 * s, 3 * s, 3 * s, 0, 0, 7), g.fill(); }
const meadow = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#a99f8c'), f.addColorStop(0.55, '#c0b393'), f.addColorStop(0.6, '#7f8450'), f.addColorStop(1, '#5e6538'), (g.fillStyle = f), g.fillRect(0, 0, w, h); };
const butcher = (g, w, h) => { meadow(g, w, h), cow(g, w * 0.17, h * 0.5, h / 46, '#efece6', '#1d1b1b'), cow(g, w * 0.62, h * 0.74, h / 75, '#a8673f', '#8a4f2e'), cow(g, w * 0.86, h * 0.74, h / 75, '#a8673f', '#8a4f2e'), says(g, 'Ο ΜΑΡΙΝΟΣ', w * 0.7, h * 0.2, w * 0.5, 'plain', h * 0.27, '#a8332d', 800), says(g, 'από το 1970', w * 0.72, h * 0.43, w * 0.3, 'plain', h * 0.15, '#f1ebdd'); };
const meat = (g, w, h) => { meadow(g, w, h), cow(g, w * 0.15, h * 0.64, h / 62, '#e6dfd2', '#cfc6b6'), cow(g, w * 0.45, h * 0.58, h / 52, '#3a342f', '#24201d'), cow(g, w * 0.76, h * 0.64, h / 62, '#e2c1ae', '#d3ab97'), says(g, 'ΧΑΣΑΠΙΚΟ', w * 0.72, h * 0.15, w * 0.5, 'plain', h * 0.21, '#a8332d', 800); };
function butcherShop(g, w, h) {
  stones(g, 0, 0, w, h, 13, REDS, '#6a4a3f'); box(g, w * 0.13, h * 0.02, w * 0.5, h * 0.98, '#dfe0dc'); g.fillStyle = '#c2c5c2'; for (let k = 1; k < 5; k++) g.fillRect(w * 0.13, h * 0.2 * k, w * 0.5, 2); for (const x of [0.29, 0.46]) g.fillRect(w * x, h * 0.02, 2, h * 0.98);
  shade(g, w * 0.65, h * 0.02, w * 0.27, h * 0.98, '#4a4a48', '#1b1b1b'); (g.strokeStyle = '#e4e4e0'), (g.lineWidth = 2), g.beginPath(); for (let k = 0; k < 6; k++) g.moveTo(w * (0.76 + 0.03 * k), h * 0.05), g.lineTo(w * (0.76 + 0.03 * k), h); g.stroke(); g.strokeRect(w * 0.65, h * 0.02, w * 0.27, h * 0.98);
}
const panels = (sign) => (g, w, h) => {
  const top = sign ? 0.26 : 0.18; ground(g, w, h, '#3f4d47'), box(g, 0, 0, w, h * (top - 0.03), '#2a322f'); const n = 4, b = w / n;
  for (let k = 0; k < n; k++) { box(g, k * b + 3, h * top, b - 6, h * (0.98 - top), '#4b5b54'); for (let y = 0; y < 5; y++) for (let x = 0; x < 2; x++) box(g, k * b + 7 + x * (b / 2 - 5), h * (top + 0.03 + 0.1 * y), b / 2 - 9, h * 0.085, (k + y + x) % 3 ? '#8d9c9c' : '#2b3332'); box(g, k * b + 8, h * 0.81, b - 16, h * 0.13, '#3a4741'); }
  if (sign) says(g, 'ΕΣΤΙΑΤΟΡΙΟ  Η ΓΕΙΤΟΝΙΑ', w / 2, h * 0.06, w * 0.92, 'slab', h * 0.05, '#77827c'), box(g, w * 0.24, h * 0.12, w * 0.7, h * 0.125, '#b4602a'), says(g, 'Η ΓΕΙΤΟΝΙΑ', w * 0.6, h * 0.185, w * 0.56, 'slab', h * 0.075, '#f3e6cf');
};
const african = (g, w, h) => { ground(g, w, h, '#a5222b'), says(g, 'Ethnic African Restaurant', w * 0.45, h * 0.32, w * 0.84, 'slab', h * 0.42, '#f3e9e4'), strokes(g, w * 0.9, h * 0.12, w * 0.09, 3, h * 0.13, '#e8c9c4'); for (let k = 0; k < 7; k++) (g.fillStyle = '#ead9c0'), g.beginPath(), g.ellipse(w * (0.1 + 0.135 * k), h * 0.78, w * 0.045, h * 0.13, 0, 0, 7), g.fill(), (g.fillStyle = ['#a8562a', '#6d7f35', '#c98f35'][k % 3]), g.beginPath(), g.ellipse(w * (0.1 + 0.135 * k), h * 0.78, w * 0.03, h * 0.08, 0, 0, 7), g.fill(); };
const painted = (g, w, h) => { shade(g, 0, 0, w, h, '#c2a04e', '#b08a45'); for (let k = 0; k < 4; k++) scribble(g, w * (0.03 + 0.24 * k), h * (0.16 + 0.05 * (k % 2)), w * 0.2, h * 0.3, '#23211f', 51 + k, 3); scribble(g, w * 0.08, h * 0.62, w * 0.5, h * 0.24, '#b03a52', 61, 2), scribble(g, w * 0.7, h * 0.6, w * 0.24, h * 0.2, '#23211f', 67, 2); };
const pasted = (g, w, h) => { ground(g, w, h, '#39463f'); const r = dice(71); for (let k = 0; k < 16; k++) box(g, w * (0.12 + 0.62 * r()), h * (0.3 + 0.5 * r()), 11, 14, ['#d8d6ce', '#c2c0b6', '#e6e2d4'][k % 3]); scribble(g, w * 0.1, h * 0.08, w * 0.8, h * 0.14, '#d2cf3a', 73, 3); };

const PEACH = 0xd9b487, TILE = 0xa5472f, STONE = 0xcaa67c;
const low = {
  name: 'kypselis-skyrou taverna', at: AT, seed: 2797, levels: 1, gf: 5.5, fh: 3, back: 0, first: 9, sun: true, paint: PEACH, slab: [0.2, 0xcbb293],
  ring: [[-19.37, -10.22, 1], [-11.94, -3.22, 1], [-17.2, 2.6, 1], [-30.8, 4.7, 0], [-32.5, -3.1, 2]],
  frames: { S: { wall: 0 }, K: { wall: 1 }, B: { wall: 2 }, back: { wall: 4 }, L: { wall: 0, from: [10.2, 0], to: [15.6, 0] }, G: { wall: 0, from: [15.6, 0], to: [23.2, -5.66] }, W: { wall: 0, from: [23.2, -5.66], to: [17.24, -12.4] } },
  storeys: {},
  plain: [['S', 0, null, -0.8, 5.5, 0, PEACH], ['K', 0, null, -0.8, 5.5, 0, PEACH], ['B', 0, null, -0.8, 5.5, 0, 0xd8c3a2], ['back', 0, null, -0.8, 5.5, 0, 0xcfa883], ['L', 0, null, -0.8, 3.2, 0, 0xc49a68], ['G', 0, null, -0.8, 3.2, 0, 0xbb9549], ['W', 0, null, -0.8, 3.2, 0, 0xbb9549]],
  panes: [['B', 2, 3.6, 0.8, 2.5, 0.05, SHOP, CAFE], ['B', 4.4, 6, 0.2, 2.5, 0.05, SHOP, CAFE], ['B', 7.3, 8.2, 0, 3, 0.05, DOOR], ['B', 9.75, 11.2, 0.9, 2.6, 0.07, SHOP, SMALL]],
  boxes: [
    ...[0, 2.35, 4.7, 7.05, 9.4].map((u) => ['S', u, u + 0.75, -0.8, 4.1, 0, 0.14, STONE]), ['S', -0.1, 10.2, 4.1, 4.35, 0, 0.2, 0xe0c197], ['S', -0.2, 10.2, 5.05, 5.4, 0, 0.35, 0xdcbd93], ['S', 0, 10.4, 5.5, 5.62, -0.5, 0.6, 0x57504a], ['K', -0.1, 8.42, 5.49, 5.61, -0.5, 0.58, 0x57504a],
    ['K', 3.05, 3.5, -0.8, 4.1, 0, 0.14, STONE], ['K', 6.6, 7.2, -0.8, 4.1, 0, 0.14, STONE], ['K', 3.05, 7.84, 4.1, 4.35, 0, 0.18, 0xe0c197], ['K', 7.25, 7.83, 2.6, 3.3, 0, 0.35, 0xd6d6d0],
    ['B', 9.4, 11.5, 0.3, 2.85, 0, 0.05, 0xb3202a], ['B', 9, 13.7, -0.8, 0.3, 0, 0.07, 0x93604c], ['B', 6.5, 7.3, 2.9, 3.5, 0, 0.5, 0xdcdcd6],
  ],
  floors: [['S', [[10.2, 0], [15.6, 0], [23.2, -5.66], [17.24, -12.4], [14.8, -14.1]], 3.2, true, TILE]],
  cloths: [['K', -0.1, 7.84, 5.35, 0.7, 0.35, 0xb9a690], ['B', 0, 13.76, 5.1, 0.8, 0.4, 0xb58a72], ['B', 0.2, 6.3, 3.15, 0.9, 0.35, TILE], ['L', 0, 5.4, 3.7, 0.6, 0.55, TILE], ['G', 0, 9.4, 3.75, 0.6, 0.6, TILE]],
  rails: [['G', 6.4, 9.4, 3.1, 1.1, -0.1, 'bars', 0x2d2b29]],
  boards: [['K', 0, 3.02, 3.1, 4.5, 0.1, 'ks butcher', 0.1], ['K', 0, 3.02, 0, 3.05, 0.06, 'ks butcher shop', 0.05], ['K', 3.52, 6.58, 0, 4.08, 0.06, 'ks taverna', 0.08], ['B', 8.7, 13.7, 3.05, 4.5, 0.1, 'ks meat', 0.1], ['B', 0.3, 6.2, 3.2, 3.9, 0.1, 'ks african', 0.1],
    ...[0, 1, 2, 3].map((k) => ['S', 0.78 + 2.35 * k, 2.32 + 2.35 * k, 0, 4.05, 0.05, 'ks panels']), ['L', 1, 2.6, 0, 2.5, 0.05, 'ks pasted'], ['G', 0.1, 5.2, 0, 3, 0.05, 'ks painted'], ['G', 5.6, 8.2, 2.5, 3.2, 0.65, 'ks african', 0.05], ['G', 5.9, 7.6, 0, 2.45, 0.05, 'ks pasted']],
  pictures: { 'ks butcher': [300, 139, butcher], 'ks butcher shop': [200, 202, butcherShop], 'ks taverna': [210, 280, panels(true)], 'ks panels': [110, 289, panels(false)], 'ks meat': [330, 96, meat], 'ks african': [330, 60, african], 'ks painted': [280, 165, painted], 'ks pasted': [90, 135, pasted] },
  glows: [['K', 5, 1.2, 2.8, 2.2, 1.8, 1]],
  street: [['planter', 'K', 3.1, 0.6], ['planter', 'K', 7, 0.7], ['planter', 'S', 0.6, 0.8], ['bush', 'S', 16.9, 0.4, 1.7], ['cabinet', 'K', 8.6, 1.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '20_15': { 16428: pharmacy }, '19_15': { 14940: kiosk, 25554: oven_house, 2797: low } };
