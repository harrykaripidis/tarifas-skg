// Λιοσίων with Αγίου Μελετίου. Measured on Mapillary 611722133919175, 767682857631800, 3220441038194830, 802044521148562, 175295231711812, 442299241247552, 1527396211019383, 429477589240045, 410292244315190, 820984049058066, 496038588750312 (summer 2022)
// and 161530366283522, 709832230136746, 657733578844121 (February and April 2022, dark: Αγίου Μελετίου to the east rests on them).
// The photos put the hall of MAGMA some 2.5 m nearer to the street than the map does; the map's line is kept, and widths are corrected for it.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, ground, says } from './draw.js';

const AT = [-1098, -2887];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, x, y, w, h, col, seed, n = 9, thick = 3) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k <= n; k++) g.quadraticCurveTo(x + (w * (k - r())) / n, y + h * r(), x + (w * k) / n, y + h * r()); g.stroke(); };
const slats = (col, dark, tag) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); if (tag) scrawl(g, w * 0.1, h * 0.35, w * 0.8, h * 0.4, tag, 7, 10, 4); };

const magmaSign = (g, w, h) => { ground(g, w, h, '#f2c500'), says(g, 'MAGMA', w * 0.52, h * 0.38, w * 0.8, 'slab', h * 0.5, '#1d1b18', 800), (g.fillStyle = '#1d1b18'), g.fillRect(w * 0.12, h * 0.66, w * 0.8, h * 0.025), says(g, 'ΤΕΧΝΙΚΟ ΠΟΛΥΚΑΤΑΣΤΗΜΑ', w * 0.52, h * 0.82, w * 0.86, 'plain', h * 0.15, '#1d1b18', 800); };
function brands(g, w, h) {
  ground(g, w, h, '#eceef0');
  const at = (t, x, y, s, col, wide = 0.23) => says(g, t, w * x, h * y, w * wide, 'plain', h * s, col, 800);
  const chip = (t, x, y, back) => { (g.fillStyle = back), g.fillRect(w * (x - 0.1), h * (y - 0.1), w * 0.2, h * 0.2), at(t, x, y, 0.13, '#fff', 0.17); };
  at('Vivechrom', 0.15, 0.3, 0.15, '#2b3f86'), (g.strokeStyle = '#e0742c'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.07, h * 0.2), g.quadraticCurveTo(w * 0.15, h * 0.02, w * 0.23, h * 0.18), g.stroke();
  at('VECHRO', 0.4, 0.34, 0.12, '#4a5a55', 0.16), (g.strokeStyle = '#5aa457'), (g.lineWidth = 3), g.strokeRect(w * 0.38, h * 0.08, w * 0.04, h * 0.15), at('NEOTEX', 0.64, 0.28, 0.15, '#2f56a6', 0.19), chip('WÜRTH', 0.88, 0.28, '#26272a');
  at('KNAUF', 0.13, 0.72, 0.26, '#1c9ad6', 0.16), chip('isomat', 0.37, 0.72, '#b8232f'), at('KERAKOLL', 0.62, 0.74, 0.15, '#23262a', 0.2), at('NanoPhos', 0.87, 0.74, 0.14, '#4b6a94', 0.2);
}
function gate(g, w, h) {
  ground(g, w, h, '#2a5f93'); (g.fillStyle = '#1f4a75'); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - 3, 0, 6, h);
  for (let k = 0; k < 4; k++) for (let j = 0; j < 2; j++) (g.fillStyle = j ? '#56666c' : '#6f8086'), g.fillRect((w * k) / 4 + 7, h * (0.03 + 0.19 * j), w / 4 - 14, h * 0.16);
  (g.strokeStyle = 'rgba(255,255,255,.12)'), (g.lineWidth = 2); for (let k = 0; k < 4; k++) g.beginPath(), g.moveTo((w * k) / 4, h * 0.45), g.lineTo((w * (k + 1)) / 4, h * 0.95), g.moveTo((w * (k + 1)) / 4, h * 0.45), g.lineTo((w * k) / 4, h * 0.95), g.stroke();
}
function barred(g, w, h) { ground(g, w, h, '#2b2f33'); (g.fillStyle = '#d5d7d6'); for (let x = 4; x < w; x += 11) g.fillRect(x, 0, 3, h); for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 4, 0, 8, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5); }
function tiles(g, w, h) { ground(g, w, h, '#8d3f40'); for (let y = 0; y < h; y += 14) (g.fillStyle = 'rgba(40,10,12,.45)'), g.fillRect(0, y, w, 3); for (let x = 0; x < w; x += 10) (g.fillStyle = 'rgba(225,140,130,.28)'), g.fillRect(x, 0, 4, h); }
const blueDoor = (g, w, h) => { ground(g, w, h, '#234f86'), scrawl(g, w * 0.1, h * 0.62, w * 0.75, h * 0.14, '#c98a35', 5, 7, 3); };
const redScrawl = (g, w, h) => { ground(g, w, h, '#3b3a3f'); for (let k = 0; k < 3; k++) scrawl(g, w * 0.05, h * (0.05 + 0.3 * k), w * 0.88, h * 0.24, k === 2 ? '#4b3a72' : '#7e2c36', 11 + k, 16, 3); };
const cabinet = (g, w, h) => { ground(g, w, h, '#a9aca6'); (g.fillStyle = '#74776f'), g.fillRect(w * 0.49, 0, 3, h), g.fillRect(0, h * 0.06, w, 3); scrawl(g, w * 0.35, h * 0.15, w * 0.5, h * 0.12, '#1e1e20', 3, 12, 4), scrawl(g, w * 0.05, h * 0.55, w * 0.88, h * 0.3, '#a32a30', 21, 14, 4), scrawl(g, w * 0.45, h * 0.5, w * 0.5, h * 0.25, '#232326', 9, 10, 3); };

const COAL = 0x3b3a3f;
const steps = Array.from({ length: 20 }, (_, k) => k);
const magma = {
  name: 'liosion-meletiou magma', at: AT, seed: 16954, levels: 1, gf: 4.6, fh: 3, back: 0, first: 1, paint: COAL, slab: [0.1, 0x2f2e32], worn: 0.3,
  ring: [[14.5, -5.9, 1], [8.3, -6.8, 1], [7.0, -21.1, 2], [18.3, -21.2, 0]],
  frames: { S: { wall: 0 }, W: { wall: 1 } },
  plain: [['S', 0, null, -0.8, 4.6, 0, COAL, 0.3], ['W', 0, null, -0.8, 4.6, 0, COAL, 0.3]],
  // the gable: the builder has flat roofs only
  storeys: {}, panes: [],
  boxes: [...steps.map((k) => ['S', 0.155 * k, 6.26 - 0.155 * k, 4.6 + 0.095 * k, 4.695 + 0.095 * k, -0.3, 0.02, COAL]), ['S', 4.35, 6.0, -0.3, 0.25, 0.45, 1.15, 0x8f8d86], ['S', 4.4, 5.95, 0.25, 1.75, 0.5, 1.1, 0xa9aca6], ['S', 4.32, 6.03, 1.75, 1.85, 0.42, 1.18, 0xb9bbb5]],
  boards: [
    ['S', 0.05, 2.95, 2.75, 4.75, 0.08, 'liosion-meletiou magma sign', 0.12], ['S', 2.95, 5.9, 2.75, 4.75, 0.08, 'liosion-meletiou brands', 0.12], ['S', 0.35, 1.3, 0, 2.2, 0.05, 'liosion-meletiou blue door'], ['S', 2.7, 4.6, 0.9, 2.6, 0.05, 'liosion-meletiou red scrawl'], ['S', 4.42, 5.93, 0.27, 1.73, 1.13, 'liosion-meletiou cabinet'],
    ['W', 3.4, 8.5, 2.75, 4.5, 0.08, 'liosion-meletiou magma sign', 0.12], ['W', 8.5, 14.1, 2.75, 4.5, 0.08, 'liosion-meletiou brands', 0.12], ['W', 3.4, 7.6, 1.15, 2.65, 0.06, 'liosion-meletiou barred'], ['W', 7.9, 12.6, 0, 2.65, 0.06, 'liosion-meletiou gate'], ['W', -0.1, 14.4, 4.6, 6.5, 0.25, 'liosion-meletiou tiles', 0, 3.3],
  ],
  pictures: { 'liosion-meletiou magma sign': [420, 190, magmaSign], 'liosion-meletiou brands': [460, 170, brands], 'liosion-meletiou gate': [300, 170, gate], 'liosion-meletiou barred': [260, 92, barred], 'liosion-meletiou tiles': [400, 100, tiles], 'liosion-meletiou blue door': [80, 180, blueDoor], 'liosion-meletiou red scrawl': [170, 150, redScrawl], 'liosion-meletiou cabinet': [160, 150, cabinet] },
  street: [['clear', 'W', -1.6, 4.8, 1.5, 'tree'], ['clear', 'W', 6.9, 4.6, 1.5, 'tree'], ['orange', 'W', 4.8, 4.4, 1.6], ['orange', 'W', -0.4, 4.4, 1.5], ['bush', 'S', -0.1, 0.6, 0.5]],
};

const strip = (g, w, h) => { ground(g, w, h, '#cfe6e6'); (g.fillStyle = '#3aa6bd'), g.fillRect(0, 0, w, h * 0.13); [...'ΠΛΥΝΤΗΡΙΟ'].forEach((c, k) => says(g, c, w / 2, h * (0.19 + 0.065 * k), w * 0.7, 'plain', h * 0.062, '#c22a3a', 800)); for (let k = 0; k < 3; k++) (g.fillStyle = ['#d9a32c', '#2c3036', '#3a78b0'][k]), g.fillRect(w * 0.15, h * (0.8 + 0.065 * k), w * 0.7, h * 0.045); };
function rainbow(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#36a9c0'), f.addColorStop(0.6, '#d3ecea'), f.addColorStop(1, '#eef3ee'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  ['#d8352f', '#ef8a2c', '#f3d23a', '#4fa64c', '#3566b1', '#7a3f94'].forEach((c, k) => { (g.fillStyle = c), g.beginPath(), g.moveTo(w * 0.5, h * 0.27), g.arc(w * 0.5, h * 0.27, h * 0.2, Math.PI * (1.12 + 0.127 * k), Math.PI * (1.23 + 0.127 * k)), g.fill(); });
  says(g, 'Rainbow', w * 0.5, h * 0.34, w * 0.8, 'plain', h * 0.15, '#26282c'), says(g, 'CAR WASH', w * 0.5, h * 0.46, w * 0.7, 'plain', h * 0.09, '#c9303a', 800), says(g, 'ΠΛΥΝΤΗΡΙΟ', w * 0.5, h * 0.59, w * 0.86, 'plain', h * 0.13, '#2f8fb0', 800);
  for (let k = 0; k < 6; k++) (g.fillStyle = ['#d9b32c', '#d8dadb', '#d5752e', '#3d78ad', '#2c3036', '#b9bdc0'][k]), g.beginPath(), g.ellipse(w * (0.2 + 0.3 * (k % 3)), h * (0.75 + 0.14 * (k > 2)), w * 0.12, h * 0.045, 0, 0, 7), g.fill();
}
const wash = (menu) => (g, w, h) => {
  ground(g, w, h, '#17181b'); (g.fillStyle = '#5b2a2b'), g.beginPath(), g.moveTo(0, h), g.lineTo(w * 0.12, h * 0.76), g.lineTo(w * 0.9, h * 0.76), g.lineTo(w, h), g.fill(); (g.fillStyle = '#e6ebe8'); for (let k = 0; k < 3; k++) g.fillRect(w * (0.15 + 0.26 * k), h * (0.13 + 0.02 * k), w * 0.12, 3);
  const r = dice(5); for (let k = 0; k < 24; k++) (g.fillStyle = ['#5a5f60', '#7f7a6c', '#3a4650', '#8a8c88'][k % 4]), g.fillRect(w * (0.05 + 0.3 * r()), h * (0.4 + 0.3 * r()), 9, 7);
  (g.fillStyle = '#2f3338'), g.beginPath(), g.ellipse(w * 0.55, h * 0.72, w * 0.16, h * 0.09, 0, 0, 7), g.fill(), (g.fillStyle = '#9b2f2f'), g.fillRect(w * 0.46, h * 0.7, 9, 5);
  if (menu) { (g.fillStyle = '#e0b81f'), g.fillRect(w * 0.76, h * 0.3, w * 0.17, h * 0.34), (g.fillStyle = '#5d4b10'); for (let k = 0; k < 7; k++) g.fillRect(w * 0.78, h * (0.34 + 0.042 * k), w * 0.12, 2); }
};
const oils = (g, w, h) => { ground(g, w, h, '#e2ddcf'); for (let k = 0; k < 7; k++) (g.fillStyle = ['#2a2c2f', '#b43a32', '#3f5f7d'][k % 3]), g.beginPath(), g.ellipse(w / 2, h * (0.1 + 0.135 * k), w * 0.32, h * 0.045, 0, 0, 7), g.fill(); };
const tag = (g, w, h) => { ground(g, w, h, '#a9a9a6'); scrawl(g, w * 0.04, h * 0.15, w * 0.9, h * 0.65, '#1c1c1f', 13, 12, 15), scrawl(g, w * 0.04, h * 0.18, w * 0.9, h * 0.6, '#e4e4e0', 13, 12, 6); };
const glow = (g, w, h) => { ground(g, w, h, '#8d2420'); const f = g.createRadialGradient(w / 2, h * 0.45, 4, w / 2, h * 0.45, w * 0.6); f.addColorStop(0, '#f1a13a'), f.addColorStop(1, 'rgba(141,36,32,0)'), (g.fillStyle = f), g.fillRect(0, 0, w, h); };
// a motorbike once painted on the wall, nearly gone
const bike = (g, w, h) => { ground(g, w, h, '#c5bcae'); (g.strokeStyle = '#8f8880'), (g.lineWidth = 5); for (const x of [0.22, 0.78]) g.beginPath(), g.arc(w * x, h * 0.68, h * 0.22, 0, 7), g.stroke(); g.beginPath(), g.moveTo(w * 0.22, h * 0.68), g.lineTo(w * 0.4, h * 0.4), g.lineTo(w * 0.62, h * 0.36), g.lineTo(w * 0.78, h * 0.68), g.moveTo(w * 0.4, h * 0.4), g.lineTo(w * 0.5, h * 0.7), g.lineTo(w * 0.62, h * 0.36), g.lineTo(w * 0.66, h * 0.18), g.moveTo(w * 0.18, h * 0.34), g.lineTo(w * 0.42, h * 0.34), g.stroke(); };

const YELLOW = 0xe0a81e, NAVY = 0x1c2540, SAND = 0xc5bcae, CAP = 0xaaa69c;
const carwash = {
  name: 'liosion-meletiou carwash', at: AT, seed: 3474, levels: 2, gf: 3.3, fh: 3.2, back: 0, first: 9, paint: SAND, slab: [0.1, CAP], worn: 0.3,
  // the house ends 13.5 m up Λιοσίων; behind it there is a yard with trees
  ring: [[-25.1, -15.9, 0], [-22.8, -28, 2], [-8.2, -27.5, 1], [-6.1, -14.1, 1], [-11.4, -9.0, 1], [-25.9, -10.7, 0]],
  frames: { L: { wall: 2 }, C: { wall: 3 }, G: { wall: 4 } },
  storeys: { 1: [[14.6, 'blind']], 2: [[13.56, 'blind']], 3: [[7.35, 'blind']], 4: [[14.6, 'blind']] },
  plain: [['L', 0, null, -0.8, 3.3, 0, YELLOW, 0.2], ['C', 0, null, -0.8, 3.3, 0, YELLOW], ['G', 0, null, -0.8, 3.3, 0, YELLOW]],
  panes: [['C', 0.3, 3.1, 0.4, 2.7, 0.05, BIG, SMALL, 2], ['C', 3.7, 6.6, 0.4, 2.7, 0.05, BIG, SMALL, 2], ['L', 1.95, 3.1, 0.4, 2.6, 0.05, SHOP, SMALL], ['L', 3.5, 4.6, 0, 2.6, 0.05, DOOR], ['L', 6.8, 8.3, 0.4, 2.6, 0.05, SHOP, SMALL], ['L', 8.7, 10.2, 0.4, 2.6, 0.05, SHOP, SMALL]],
  boxes: [
    ['C', -0.3, 7.7, 3.3, 6.5, 0, 0.9, SAND], ['L', -0.35, 9.8, 3.31, 6.49, 0, 0.6, SAND], ['C', 0, 7.35, 2.7, 3.3, 0, 0.12, NAVY], ['C', -0.35, 7.75, 6.5, 6.85, -0.3, 1, CAP], ['L', -0.4, 13.56, 6.51, 6.84, -0.3, 0.8, CAP], ['G', 0, 14.9, 6.5, 6.85, -0.3, 1.5, CAP],
    ['G', 0, 9.6, 2.98, 3.3, 0, 0.15, YELLOW], ['L', 13.6, 21.4, -0.6, 1.3, -0.25, 0, 0xb5ae9f],
  ],
  boards: [
    ['G', 0.2, 4.7, 0, 2.98, 0.05, 'liosion-meletiou bay', 0.05], ['G', 5.5, 9.5, 0, 2.98, 0.05, 'liosion-meletiou bay menu', 0.05], ['G', 4.72, 5.48, 0, 2.95, 0.09, 'liosion-meletiou strip', 0.05], ['G', 9.9, 12.2, 0.1, 2.25, 0.1, 'liosion-meletiou rainbow', 0.08], ['G', 10.3, 11.1, 2.3, 3.0, 0.05, 'liosion-meletiou oils'],
    ['C', 3.15, 3.65, 0.3, 2.7, 0.08, 'liosion-meletiou oils'], ['C', 6.7, 7.2, 0.3, 2.7, 0.08, 'liosion-meletiou oils'], ['C', 1.6, 5.4, 3.9, 5.7, 0.92, 'liosion-meletiou bike'],
    ['L', 0.3, 1.7, 0.4, 2.6, 0.06, 'liosion-meletiou glow'], ['L', 4.85, 6.6, 0.3, 2.3, 0.08, 'liosion-meletiou rainbow', 0.08], ['L', 10.5, 13.3, 0, 2.7, 0.06, 'liosion-meletiou tag'],
  ],
  pictures: { 'liosion-meletiou bay': [260, 173, wash(false)], 'liosion-meletiou bay menu': [260, 193, wash(true)], 'liosion-meletiou strip': [90, 350, strip], 'liosion-meletiou rainbow': [250, 235, rainbow], 'liosion-meletiou oils': [45, 210, oils], 'liosion-meletiou bike': [230, 110, bike], 'liosion-meletiou glow': [80, 125, glow], 'liosion-meletiou tag': [180, 172, tag] },
  street: [['orange', 'L', 15.5, 0.6, 1.6], ['orange', 'L', 19.5, 0.6, 1.6]],
  glows: [['C', 3.6, 1.2, 3, 2.4, 1.6, 1]],
};

const GREEK = '#7cc142';
const gregory = (back) => (g, w, h) => { ground(g, w, h, back), (g.shadowColor = '#24211e'), (g.shadowBlur = 5), (g.shadowOffsetX = 3), (g.shadowOffsetY = 3), says(g, 'Γρηγόρης', w / 2, h * 0.5, w * 0.92, 'brush', h * 0.62, GREEK, 700); };
const poster = (g, w, h) => { ground(g, w, h, '#dfe8e4'); (g.fillStyle = '#f0c531'), g.beginPath(), g.arc(w * 0.68, h * 0.24, w * 0.05, 0, 7), g.fill(); (g.fillStyle = '#c9d2ce'), g.fillRect(w * 0.44, h * 0.5, w * 0.36, h * 0.14); (g.fillStyle = '#c8473a'), g.fillRect(w * 0.32, h * 0.34, w * 0.16, h * 0.17), (g.fillStyle = '#4fa79a'), g.fillRect(w * 0.34, h * 0.51, w * 0.12, h * 0.17), (g.fillStyle = '#e2872f'), g.beginPath(), g.arc(w * 0.31, h * 0.54, w * 0.09, 0, Math.PI), g.fill(); (g.fillStyle = '#4b5552'), g.fillRect(w * 0.36, h * 0.12, w * 0.2, 3), g.fillRect(w * 0.38, h * 0.155, w * 0.16, 3); };
const honey = (g, w, h) => { ground(g, w, h, '#e9e1cf'), (g.strokeStyle = '#6a5442'), (g.lineWidth = 2), g.strokeRect(3, 3, w - 6, h - 6), says(g, 'Μέλι με Κανέλλα', w / 2, h * 0.54, w * 0.9, 'slab', h * 0.56, '#5a4436'); };
const pale = (g, w, h) => { ground(g, w, h, '#86a89f'); (g.fillStyle = 'rgba(255,255,255,.13)'), g.fillRect(w * 0.2, 0, w * 0.25, h), (g.strokeStyle = '#6f5a5c'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); };

const TAUPE = 0x4b4540, MAUVE = 0x8a767a, SMOKE = 0x6f635c, GREEN = 0x2a7f62;
const grigoris = {
  name: 'liosion-meletiou grigoris', at: AT, seed: 19732, levels: 6, gf: 4.3, fh: 3.0, back: 1, first: 1, sun: true, paint: SMOKE, slab: [0.24, 0xa8a197],
  flats: { rail: 'bars', iron: 0x93908a, cloth: GREEN, stripes: false },
  ring: [[13.0, 7.1, 1], [34.9, 10.1, 0], [33.5, 22.1, 2], [22.4, 20.7, 2], [22.8, 28.5, 0], [8.7, 29.3, 1], [7.8, 10.0, 1]],
  frames: { M: { wall: 0 }, L: { wall: 5 }, C: { wall: 6 } },
  storeys: { 0: [[7.4, 'flats'], [14.8, 'flats'], [22.1, 'flats']], 5: [[6.5, 'flats'], [12.9, 'flats'], [19.32, 'flats']], 6: [[5.95, 'flats']] },
  plain: [['M', 0, 16, -0.8, 4.3, 0, 0x6f6862, 0.3], ['M', 16, null, -0.8, 4.3, 0, TAUPE], ['C', 0, null, -0.8, 4.3, 0, TAUPE], ['L', 0, 7.8, -0.8, 4.3, 0, TAUPE], ['L', 7.8, 11.8, -0.8, 4.3, 0, 0x98969c, 0.3], ['L', 11.8, null, -0.8, 4.3, 0, MAUVE]],
  panes: [
    ['C', 0.6, 2.7, 0.1, 2.75, 0.05, BIG, CAFE], ['C', 3.1, 5.3, 0.1, 2.75, 0.05, BIG, CAFE], ['L', 1.2, 3.9, 0.5, 2.75, 0.05, BIG, CAFE], ['L', 8.3, 11.6, 0.1, 2.5, 0.05, BIG, SMALL, 2], ['L', 16.7, 17.9, 0, 2.6, 0.05, DOOR],
    ['M', 9.4, 11.6, 0, 2.8, 0.05, DOOR], ['M', 12.3, 15.6, 0.2, 2.7, 0.05, BIG, SMALL, 2], ['M', 19, 21.4, 0.5, 2.7, 0.05, BIG, CAFE],
  ],
  boxes: [
    ['L', 11.8, 12.3, -0.8, 4.28, 0, 0.12, MAUVE], ['L', 15.9, 16.5, -0.8, 4.28, 0, 0.12, MAUVE], ['L', 18.0, 18.6, -0.8, 4.28, 0, 0.12, MAUVE], ['L', 12.3, 15.9, 2.6, 2.95, 0, 0.1, 0x6f5a5c], ['L', 16.5, 18, 2.6, 2.95, 0, 0.1, 0x6f5a5c],
    ['M', 0, 0.4, -0.8, 4.28, 0, 0.12, 0x7f7871], ['M', 4.5, 4.9, -0.8, 4.28, 0, 0.12, 0x7f7871], ['M', 8.8, 9.2, -0.8, 4.28, 0, 0.12, 0x7f7871], ['M', 11.8, 12.2, -0.8, 4.28, 0, 0.12, 0x7f7871],
    ['L', 7.35, 7.45, 3.0, 3.75, 0, 1.0, 0x4d4741],
  ],
  cloths: [['C', 0.4, 5.6, 7.15, 1.8, 1.7, 0xd5d8dc], ['L', 0.4, 5.8, 7.15, 1.7, 1.5, 0xd5d8dc], ['L', 0.4, 7.5, 10.15, 1.8, 1.5, GREEN], ['C', 0.4, 5.6, 10.15, 1.8, 1.4, GREEN], ['M', 9, 15.8, 7.15, 1.7, 1.5, 0x266e56], ['M', 9, 15.8, 10.15, 1.7, 1.4, 0x266e56]],
  boards: [
    ['C', 1.7, 4.2, 3.0, 4.0, 0.08, 'liosion-meletiou grigoris', 0.5], ['L', 2.7, 5.3, 3.0, 4.0, 0.08, 'liosion-meletiou grigoris', 0.5], ['L', 4.6, 7.2, 0.3, 2.75, 0.07, 'liosion-meletiou poster', 0.15],
    ['L', 8.1, 11.7, 2.55, 3.0, 0.2, 'liosion-meletiou honey', 0.15], ['L', 12.4, 15.8, 0.1, 2.6, 0.06, 'liosion-meletiou shutter'], ['L', 12.4, 15.8, 2.95, 4.2, 0.06, 'liosion-meletiou pale'], ['L', 16.6, 17.9, 2.95, 4.2, 0.06, 'liosion-meletiou pale'], ['L', 18.65, 19.35, 0, 4.2, 0.06, 'liosion-meletiou shutter'],
    ['M', 0.5, 4.4, 0, 2.9, 0.06, 'liosion-meletiou shutter tag'], ['M', 5, 8.7, 0, 2.9, 0.06, 'liosion-meletiou shutter'], ['M', 12.3, 15.7, 2.9, 3.6, 0.1, 'liosion-meletiou blue'], ['M', 16.4, 18.6, 0, 2.7, 0.06, 'liosion-meletiou shutter'],
  ],
  pictures: { 'liosion-meletiou grigoris': [300, 115, gregory('#4b4540')], 'liosion-meletiou poster': [180, 169, poster], 'liosion-meletiou honey': [400, 50, honey], 'liosion-meletiou shutter': [240, 180, slats('#a6a5a3', '#828180')], 'liosion-meletiou shutter tag': [240, 180, slats('#8b8984', '#6a6864', '#3b3a48')], 'liosion-meletiou pale': [160, 60, pale], 'liosion-meletiou blue': [240, 50, (g, w, h) => { ground(g, w, h, '#2f5f86'); for (let k = 0; k < 9; k++) (g.fillStyle = 'rgba(225,235,240,.6)'), g.fillRect(w * (0.12 + 0.085 * k), h * 0.32, w * 0.05, h * 0.36); }] },
  street: [['clear', 'L', 15.2, 3.6, 1.5, 'tree'], ['orange', 'M', 4, 2.3, 1], ['orange', 'M', 13.2, 2.3, 1], ['orange', 'M', 17, 2.3, 1], ['bollard', 'L', 0.6, 2.8], ['bollard', 'L', 2.6, 2.8], ['bollard', 'L', 4.6, 2.8]],
  glows: [['C', 3, 1.2, 3, 2.6, 1.9, 1.1], ['L', 3, 1.2, 3, 2.4, 1.9, 1]],
};

const eye = (g, x, y, r) => { (g.strokeStyle = '#1f2a55'), (g.lineWidth = r * 0.3), g.beginPath(), g.moveTo(x - r * 1.5, y), g.quadraticCurveTo(x, y - r * 1.7, x + r * 1.6, y - r * 0.1), g.stroke(); (g.fillStyle = '#4a5fa8'), g.beginPath(), g.arc(x, y + r * 0.15, r * 0.62, 0, 7), g.fill(), (g.fillStyle = '#171c33'), g.beginPath(), g.arc(x, y + r * 0.15, r * 0.28, 0, 7), g.fill(); };
const vision = (g, x, w, h) => { says(g, 'ΟΡΑΜΑ', x, h * 0.3, w, 'slab', h * 0.36, '#27346b'), says(g, 'ΓΝΩΣΗΣ', x, h * 0.7, w, 'slab', h * 0.36, '#27346b'); };
function school(g, w, h) {
  ground(g, w, h, '#e6e7ea'); says(g, 'ΚΕΝΤΡΟ ΞΕΝΩΝ ΓΛΩΣΣΩΝ', w * 0.2, h * 0.3, w * 0.36, 'slab', h * 0.32, '#3c4f94'), says(g, 'ΠΛΗΡΟΦΟΡΙΚΗ', w * 0.2, h * 0.72, w * 0.24, 'slab', h * 0.32, '#3c4f94');
  says(g, '•ΑΓΓΛΙΚΑ  •ΙΤΑΛΙΚΑ', w * 0.56, h * 0.3, w * 0.28, 'plain', h * 0.3, '#b9323a', 800), says(g, '•ΓΑΛΛΙΚΑ  •ΓΕΡΜΑΝΙΚΑ', w * 0.56, h * 0.72, w * 0.3, 'plain', h * 0.3, '#b9323a', 800); eye(g, w * 0.785, h * 0.52, h * 0.32), vision(g, w * 0.915, w * 0.14, h);
}
const schoolEnd = (g, w, h) => { ground(g, w, h, '#e6e7ea'), eye(g, w * 0.14, h * 0.52, h * 0.32), vision(g, w * 0.4, w * 0.3, h), says(g, 'ΞΕΝΕΣ ΓΛΩΣΣΕΣ', w * 0.78, h * 0.5, w * 0.36, 'slab', h * 0.32, '#3c4f94'); };
function skyline(g, w, h) { ground(g, w, h, '#17181a'); const r = dice(31); (g.fillStyle = '#b9b487'); for (let x = 0; x < w; ) { const b = 6 + 14 * r(), t = h * (0.12 + 0.4 * r()); g.fillRect(x, h - t, b, t), (x += b); } }
const station = (g, w, h) => { ground(g, w, h, '#17301f'); (g.strokeStyle = '#5a86c4'), (g.lineWidth = 4); for (const x of [0.12, 0.28]) g.beginPath(), g.arc(w * x, h * 0.55, h * 0.18, 0, 7), g.stroke(); g.beginPath(), g.moveTo(w * 0.12, h * 0.55), g.lineTo(w * 0.17, h * 0.32), g.lineTo(w * 0.25, h * 0.32), g.lineTo(w * 0.28, h * 0.55), g.stroke(); says(g, 'BIKE', w * 0.67, h * 0.26, w * 0.4, 'plain', h * 0.28, '#5fd257', 800), says(g, 'STATION', w * 0.67, h * 0.55, w * 0.56, 'plain', h * 0.28, '#5fd257', 800), (g.fillStyle = '#3d8c3b'), g.fillRect(0, h * 0.84, w, h * 0.12); };
const lingo = (word) => (g, w, h) => { ground(g, w, h, '#8f2027'), (g.strokeStyle = '#d9d2cc'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4), says(g, word, w / 2, h * 0.32, w * 0.86, 'plain', h * 0.26, '#f0dcd8', 800), (g.fillStyle = 'rgba(240,215,210,.5)'), g.fillRect(w * 0.15, h * 0.6, w * 0.7, 3), g.fillRect(w * 0.15, h * 0.74, w * 0.55, 3); };
const redHaze = (g, w, h) => { ground(g, w, h, '#a13a44'); const r = dice(2); for (let k = 0; k < 40; k++) (g.fillStyle = ['rgba(235,190,185,.12)', 'rgba(70,20,30,.14)'][k % 2]), g.fillRect(w * r(), h * r(), 34, 16); };
const blinds = (g, w, h) => { ground(g, w, h, '#cfcdc6'); (g.fillStyle = '#b4b2ab'); for (let y = 4; y < h; y += 6) g.fillRect(0, y, w, 1.5); (g.fillStyle = '#8b8983'); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - 2, 0, 4, h); };

const CHALK = 0xdad7cf, LEDGE = 0xe4e2db, STEEL = 0x8d939a;
const tops = [7.2, 10.2, 13.2, 16.2];
const school5 = {
  name: 'liosion-meletiou school', at: AT, seed: 19725, levels: 5, gf: 4.2, fh: 3.0, back: 0, first: 9, paint: CHALK, slab: [0.2, LEDGE], worn: 0.15,
  ring: [[-26.4, 0.5, 1], [-15.6, 2.2, 1], [-14.1, 18.2, 2], [-23.4, 18.6, 2], [-24.2, 11.6, 2], [-28.1, 11.4, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[10.93, 'blind']], 1: [[16.07, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.2, 0, 0xb8b2a6], ['N', 0, null, -0.8, 4.2, 0, 0xb8b2a6]],
  panes: [
    ['E', 0.8, 9.9, 0.1, 2.5, 0.05, BIG, SMALL, 4], ['E', 11, 15.6, 0.1, 2.5, 0.05, BIG, SMALL, 2], ['E', 0.8, 9.9, 3.2, 3.95, 0.05, BIG, OFFICE, 5], ['E', 11, 15.6, 3.2, 3.95, 0.05, BIG, OFFICE, 3], ['N', 0.6, 5, 0.1, 2.5, 0.05, BIG, SMALL, 2], ['N', 5.8, 10.3, 0.1, 2.5, 0.05, BIG, SMALL, 2], ['N', 0.6, 10.3, 3.2, 3.95, 0.05, BIG, OFFICE, 5],
    ['E', 0.8, 8.8, 7.6, 9.7, 0.05, BIG, OFFICE, 5], ['E', 9.6, 15.7, 7.6, 9.7, 0.05, BIG, OFFICE, 4], ['N', 0.6, 4.8, 7.6, 9.7, 0.05, BIG, OFFICE, 3], ['N', 5.6, 10.3, 7.6, 9.7, 0.05, BIG, OFFICE, 3], ['E', 7.2, 8.6, 5.1, 6.8, 0.05, SHOP, OFFICE],
  ],
  boxes: [
    ['E', 0, 16.85, 4.0, 5.0, 0, 1.0, LEDGE], ['N', -0.78, 10.9, 4.01, 4.99, 0, 1.0, LEDGE], ...tops.flatMap((y) => [['E', 0, 16.85, y - 0.12, y + 0.16, 0, 1.0, LEDGE], ['N', -0.78, 10.9, y - 0.11, y + 0.15, 0, 1.0, LEDGE]]),
    ['E', 0, 0.6, -0.8, 4, 0, 0.15, CHALK], ['E', 10.1, 10.8, -0.8, 4, 0, 0.15, CHALK], ['E', 15.65, 16.07, -0.8, 4, 0, 0.15, CHALK], ['N', 0, 0.45, -0.8, 4, 0, 0.14, CHALK], ['N', 5.1, 5.7, -0.8, 4, 0, 0.14, CHALK],
    ['E', 9.2, 10, 6.3, 6.85, 0, 0.3, 0xcfd0cc], ['E', 11.8, 13.2, 9.75, 10.05, 0, 0.3, 0xcfd0cc],
  ],
  rails: [...tops.flatMap((y) => [['E', 0, 16.8, y + 0.16, 0.85, 0.95, 'bars', STEEL], ['N', -0.74, 10.9, y + 0.16, 0.85, 0.95, 'bars', STEEL]]), ['E', 1, 14.5, -0.1, 1, 4.2, 'bars', 0x2f8a5c]],
  boards: [
    ['E', 0.1, 16.7, 4.08, 4.95, 1.03, 'liosion-meletiou school', 0.2], ['N', -0.6, 8, 4.08, 4.95, 1.03, 'liosion-meletiou school end', 0.2], ['E', 0.62, 10.05, 2.5, 3.18, 0.1, 'liosion-meletiou skyline'], ['E', 10.85, 15.6, 2.5, 3.18, 0.1, 'liosion-meletiou skyline'], ['N', 0.5, 5.05, 2.5, 3.18, 0.1, 'liosion-meletiou skyline'], ['N', 5.75, 10.3, 2.5, 3.18, 0.1, 'liosion-meletiou skyline'], ['E', 12.4, 15.2, 2.3, 3.6, 0.3, 'liosion-meletiou station', 0.5],
    ...['αγγλικα', 'ιταλικα', 'γαλλικα', 'γερμανικα'].map((n, k) => ['E', 0.8 + 1.6 * k, 2.3 + 1.6 * k, 5.1, 6.8, 0.05, 'liosion-meletiou ' + n, 0.08]), ['E', 10.2, 12.9, 5.1, 6.9, 0.05, 'liosion-meletiou haze'], ['E', 13.3, 15.8, 5.1, 6.9, 0.05, 'liosion-meletiou haze'], ['N', 0.6, 3.6, 5.1, 6.9, 0.05, 'liosion-meletiou haze'], ['N', 4.4, 10.2, 5.1, 6.8, 0.05, 'liosion-meletiou blinds'],
    ...[10.45, 13.45].flatMap((y) => [['E', 0.8, 7.6, y, y + 2.1, 0.05, 'liosion-meletiou blinds'], ['E', 8.2, 15.6, y, y + 2.1, 0.05, 'liosion-meletiou blinds'], ['N', 0.7, 5, y, y + 2.1, 0.05, 'liosion-meletiou blinds'], ['N', 5.8, 10.2, y, y + 2.1, 0.05, 'liosion-meletiou blinds']]),
  ],
  pictures: { 'liosion-meletiou school': [700, 38 * 2, school], 'liosion-meletiou school end': [500, 52, schoolEnd], 'liosion-meletiou skyline': [360, 40, skyline], 'liosion-meletiou station': [260, 122, station], 'liosion-meletiou αγγλικα': [100, 112, lingo('ΑΓΓΛΙΚΑ')], 'liosion-meletiou ιταλικα': [100, 112, lingo('ΙΤΑΛΙΚΑ')], 'liosion-meletiou γαλλικα': [100, 112, lingo('ΓΑΛΛΙΚΑ')], 'liosion-meletiou γερμανικα': [100, 112, lingo('ΓΕΡΜΑΝΙΚΑ')], 'liosion-meletiou haze': [140, 96, redHaze], 'liosion-meletiou blinds': [220, 75, blinds] },
  street: [['clear', 'E', 4, 6, 8, 'tree'], ['clear', 'E', 16, 7, 6, 'tree']],
  glows: [['E', 13, 1.2, 3, 2.4, 1.6, 1]],
};

// the riders on the real board are people: here only the bicycle and the names
function bikes(g, w, h) {
  ground(g, w, h, '#c9ccd2'); (g.fillStyle = '#23262e'), g.fillRect(0, 0, w, h * 0.31); (g.strokeStyle = '#e8e8e6'), (g.lineWidth = 4); for (const x of [0.07, 0.16]) g.beginPath(), g.arc(w * x, h * 0.18, h * 0.075, 0, 7), g.stroke(); g.beginPath(), g.moveTo(w * 0.07, h * 0.18), g.lineTo(w * 0.1, h * 0.08), g.lineTo(w * 0.15, h * 0.08), g.lineTo(w * 0.16, h * 0.18), g.stroke();
  says(g, 'BIKE STATION', w * 0.44, h * 0.12, w * 0.42, 'plain', h * 0.12, '#eceae0', 800); ['ΠΟΔΗΛΑΤΑ', 'ΑΝΤΑΛΛΑΚΤΙΚΑ', 'SERVICE'].forEach((t, k) => says(g, t, w * 0.82, h * (0.07 + 0.09 * k), w * 0.26, 'plain', h * 0.075, '#dddccf'));
  (g.fillStyle = '#4c515b'), g.fillRect(0, h * 0.31, w * 0.68, h * 0.69), (g.strokeStyle = 'rgba(225,228,232,.75)'), (g.lineWidth = 9), g.beginPath(); for (let k = 0; k < 6; k++) g.moveTo(w * (0.02 + 0.12 * k), h * 0.31), g.lineTo(w * (0.02 + 0.09 * k), h); g.moveTo(0, h * 0.6), g.lineTo(w * 0.68, h * 0.55), g.stroke();
  says(g, 'KTM', w * 0.84, h * 0.43, w * 0.2, 'plain', h * 0.14, '#e0662a', 800), says(g, 'MERIDA', w * 0.85, h * 0.6, w * 0.24, 'plain', h * 0.1, '#23262e', 800), says(g, 'MATRIX', w * 0.84, h * 0.74, w * 0.24, 'plain', h * 0.1, '#23262e', 800), says(g, 'ORIENT', w * 0.81, h * 0.89, w * 0.2, 'plain', h * 0.1, '#23262e', 800), (g.strokeStyle = '#c8402f'), (g.lineWidth = 7), g.beginPath(), g.arc(w * 0.95, h * 0.89, h * 0.04, 0, 7), g.stroke();
}
const RAW = 0x9a9183, WOOD = 0x6b2f27;
const station2 = {
  name: 'liosion-meletiou station', at: AT, seed: 19716, levels: 2, gf: 3.8, fh: 3.7, back: 0, first: 1, paint: RAW, slab: [0.2, 0xc7c1b4], worn: { N: 0.7 },
  ring: [[-18.4, 19.3, 1], [-5.3, 18.9, 1], [-4.9, 29.7, 0], [-18.1, 30.1, 2]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  flats: { rail: 'bars', iron: 0xc9c6be, cloth: false },
  storeys: { 0: [[13.11, 'blind']], 1: [[5.4, 'flats'], [10.81, 'flats']] },
  plain: [['N', 0, null, -0.8, 3.8, 0, RAW, 0.7], ['E', 0, null, -0.8, 3.8, 0, 0xcfc8ba]],
  panes: [['E', 0.6, 4.6, 0.1, 2.9, 0.05, BIG, SMALL, 2], ['E', 5.6, 10, 0.1, 2.9, 0.05, BIG, SMALL, 2]],
  boxes: [['N', 4.6, 13, 7.5, 9.3, -6, -0.02, RAW], ...[0.4, 4.2].flatMap((u) => [['N', u, u + 0.12, 7.5, 9.1, -0.5, -0.38, WOOD], ['N', u, u + 0.12, 7.5, 9.1, -3.1, -2.98, WOOD]]), ...[0, 1, 2, 3, 4, 5, 6].map((k) => ['N', 0.1, 4.55, 9.1, 9.2, -0.5 - 0.42 * k, -0.35 - 0.42 * k, WOOD])],
  rails: [['N', 0.1, 4.5, 7.6, 0.9, -0.1, 'bars', WOOD]],
  boards: [['N', 0.4, 8.6, 0, 3.6, 0.08, 'liosion-meletiou bikes', 0.05]],
  pictures: { 'liosion-meletiou bikes': [570, 250, bikes] },
};

const CREAM = 0xd8cbbd, STONE = 0xb9ae9d;
const tower = {
  name: 'liosion-meletiou tower', at: AT, seed: 16950, levels: 6, gf: 4.5, fh: 2.95, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.22, 0xc4bdb0], worn: 0.2,
  flats: { rail: 'bars', iron: 0xb0aea8, cloth: 0x2f6f73, stripes: false },
  ring: [[25.9, -16.8, 1], [24.0, -3.9, 1], [14.5, -5.9, 0], [17.5, -18.1, 0]],
  frames: { E: { wall: 0 }, S: { wall: 1 } },
  storeys: { 0: [[6.5, 'flats'], [13.04, 'flats']], 1: [[4.8, 'flats'], [9.71, 'flats']] }, boards: [], pictures: {},
  plain: [['E', 0, null, -0.8, 4.5, 0, STONE], ['S', 0, null, -0.8, 4.5, 0, STONE]],
  panes: [['S', 0.7, 2.7, 0.1, 2.7, 0.05, DOOR], ...[[3.6, 6], [6.8, 9.1]].flatMap(([a, z]) => [['S', a, z, 0.2, 2.6, 0.05, BIG, OFFICE], ['S', a, z, 3.05, 4.2, 0.05, BIG, OFFICE]]), ...[[0.6, 3.6], [4.5, 7.8], [8.7, 12.3]].flatMap(([a, z]) => [['E', a, z, 0.2, 2.6, 0.05, BIG, OFFICE, 2], ['E', a, z, 3.05, 4.2, 0.05, BIG, OFFICE, 2]])],
  boxes: [['S', 0.05, 0.5, -0.8, 3.1, 0, 0.12, 0xcfc4ae], ['S', 2.9, 3.35, -0.8, 3.1, 0, 0.12, 0xcfc4ae], ['S', 0.5, 2.9, 2.8, 3.1, 0, 0.12, 0xcfc4ae], ['S', 3.4, 9.7, 2.68, 2.95, 0, 0.12, STONE], ['E', 0, 13, 2.68, 2.95, 0, 0.12, STONE]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_15': { 16954: magma, 3474: carwash, 19732: grigoris, 19725: school5, 19716: station2, 16950: tower } };
