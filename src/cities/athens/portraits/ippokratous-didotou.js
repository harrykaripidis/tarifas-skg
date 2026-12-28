// Ιπποκράτους with Διδότου. Measured on Mapillary 1942473492610060, 523456669239297, 1037261810521953, 378406090868906 (April 2022), 216461447302440, 470911114528302 (November 2021), 329828515801165 and 519858642796962.
// The map gives the neoclassical house the low annex beside it as well: the ring is cut there, and the annex stands as boxes next to it.
// The upper storeys of the white house and of the block jut out over their ground floors: the shops stand on frames of their own further in.
import { BIG, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [165, -867];
const slats = (col, dark, step = 7) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += step) g.fillRect(0, y, w, 2); };
const scrawl = (g, x, y, a, col, seed) => { (g.strokeStyle = col), (g.lineWidth = a * 0.09), (g.lineCap = 'round'); for (let k = 0; k < 5; k++) { const u = x + k * a * 0.85, r = (n) => (Math.sin(seed * (k * 3 + n)) * a) / 2; g.beginPath(), g.moveTo(u, y + r(1)), g.bezierCurveTo(u + a * 0.2, y - a + r(2), u + a * 0.9, y - a * 0.3 + r(3), u + a * 0.35, y + r(4)), g.lineTo(u + a * 0.8, y + a * 0.5 + r(5)), g.stroke(); } };
/** Tall sashes in a pale surround, as on every storey of the neoclassical house. */
function sash(g, w, h) {
  ground(g, w, h, '#dedcd4'), (g.fillStyle = '#b9b8b2'), g.fillRect(w * 0.13, h * 0.09, w * 0.74, h * 0.91), (g.fillStyle = '#34373a'), g.fillRect(w * 0.18, h * 0.11, w * 0.64, h * 0.87);
  for (let k = 0; k < 4; k++) for (const x of [0.23, 0.53]) (g.fillStyle = k < 2 ? '#8fa0ad' : '#a9aa9c'), g.fillRect(w * x, h * (0.14 + 0.21 * k), w * 0.24, h * 0.18);
}
function leaves(g, w, h) {
  ground(g, w, h, '#3a3c3f'), (g.fillStyle = '#25272a'), g.fillRect(w * 0.06, h * 0.03, w * 0.88, h * 0.17), g.fillRect(w * 0.49, h * 0.2, w * 0.02, h * 0.8);
  for (const x of [0.1, 0.56]) (g.fillStyle = '#1f2123'), g.fillRect(w * x, h * 0.25, w * 0.34, h * 0.36), (g.strokeStyle = '#6a6d70'), (g.lineWidth = 1.5), [0, 1, 2, 3].forEach((k) => (g.beginPath(), g.arc(w * (x + 0.17), h * (0.29 + 0.09 * k), w * 0.1, 0, 7), g.stroke())), (g.strokeStyle = '#25272a'), g.strokeRect(w * x, h * 0.67, w * 0.34, h * 0.26);
}
function neon(g, w, h) { ground(g, w, h, '#50565a'), (g.fillStyle = '#737b80'), g.fillRect(w * 0.06, h * 0.07, w * 0.88, h * 0.86), says(g, 'BOHBO', w * 0.5, h * 0.33, w * 0.7, 'plain', h * 0.19, '#4fe3f5'), says(g, 'THE', w * 0.5, h * 0.52, w * 0.4, 'plain', h * 0.11, '#4fe3f5'), says(g, 'WORKSHOP', w * 0.5, h * 0.67, w * 0.66, 'plain', h * 0.13, '#4fe3f5'); }
function paper(g, w, h) { ground(g, w, h, '#4a4d50'), (g.fillStyle = '#b8935a'), g.fillRect(w * 0.05, h * 0.06, w * 0.42, h * 0.86), g.fillRect(w * 0.53, h * 0.06, w * 0.42, h * 0.86), (g.fillStyle = 'rgba(255,235,190,.2)'), g.fillRect(w * 0.2, h * 0.06, w * 0.12, h * 0.86); }
function bottle(g, w, h) { ground(g, w, h, '#a3a4a2'), (g.fillStyle = '#e0a91c'), g.beginPath(), g.arc(w * 0.5, h * 0.2, w * 0.42, 0, 7), g.fill(), (g.fillStyle = '#1d1d1f'), g.fillRect(w * 0.38, h * 0.04, w * 0.24, h * 0.3), g.fillRect(w * 0.2, h * 0.3, w * 0.6, h * 0.66); }

const GREY = 0xb6bcc1, PALE = 0xdedcd4, TILE = 0x8f3b2c, N = 13.9;
const up = (list, y0, y1) => list.map(([f, a, b]) => [f, a, b, y0, y1, 0.05, 'sash']);
const bohbo = {
  name: 'ippokratous-didotou bohbo', at: AT, seed: 115, levels: 2, gf: 6.2, fh: 5, back: 0, first: 9, paint: GREY, slab: [0.2, PALE],
  panes: [], cloths: [], floors: [],
  ring: [[-1.7, 6.7, 1], [4, 16.1, 0], [-8.03, 23.53, 2], [-13.46, 14.11, 1]],
  frames: { E: { wall: 0 }, N: { wall: 3 }, sr: { wall: 3, from: [6.9, 1], to: [6.9, 0.15] }, sl: { wall: 3, from: [6.85, 0.15], to: [6.85, 1] } },
  storeys: { 0: [[10.99, 'blind']], 3: [[N, 'blind']] },
  plain: [['E', 0, null, -0.8, 6.2, 0, GREY], ['N', 0, null, -0.8, 6.2, 0, GREY]],
  boxes: [
    ['E', 2.5, 11.06, 2.15, 2.35, 0, 0.1, PALE], ['N', -0.08, 4.3, 2.55, 2.75, 0, 0.1, PALE], ['N', 6.75, N, 2.55, 2.75, 0, 0.1, PALE],
    ['E', 0.45, 0.85, -0.8, 4.2, 0, 0.22, PALE], ['E', 2.4, 2.8, -0.8, 4.2, 0, 0.22, PALE], ['E', 0.4, 2.85, 4.2, 4.95, 0, 0.26, PALE], ['E', 0.25, 3, 4.95, 5.1, 0, 0.4, PALE],
    ['N', 4.4, 4.95, 0.75, 4.4, 0, 0.25, PALE], ['N', 6.25, 6.75, 0.75, 4.4, 0, 0.25, PALE], ['N', 4.35, 6.8, 4.4, 5.3, 0, 0.28, PALE], ['N', 4.2, 6.95, 5.3, 5.46, 0, 0.42, PALE],
    ['N', 4.1, 7.1, -0.8, 0.38, 0, 0.8, 0xc9c8c2], ['N', 4.3, 6.9, 0.38, 0.76, 0, 0.45, 0xc9c8c2],
    ['E', 3.1, 8.4, 6.62, 6.82, 0, 0.95, PALE], ['N', 0.1, 3.6, 6.63, 6.83, 0, 0.95, PALE], ['N', 7.3, 9.7, 6.62, 6.82, 0, 0.9, PALE],
    ...[['E', 3.5], ['E', 7.7], ['N', 0.6], ['N', 2.9], ['N', 7.6], ['N', 9.1]].map(([f, u]) => [f, u, u + 0.3, 6.1, 6.62, 0, 0.6, PALE]),
    ['E', -0.1, 11.3, 10.75, 11.3, 0, 0.32, PALE], ['N', -0.3, 11.3, 10.76, 11.31, 0, 0.32, PALE], ['E', -0.2, 11.5, 11.32, 11.7, -0.5, 0.6, TILE], ['N', -0.5, 11.35, 11.33, 11.72, -0.5, 0.6, TILE], ['N', 11.35, N, 10.9, 11.45, 0, 0.12, PALE],
    ...[['E', 1.9], ['E', 8.55], ['E', 10.4], ['N', 0.05], ['N', 10.6]].map(([f, u]) => [f, u, u + 0.55, 10.15, 10.74, 0, 0.12, 0xa3382c]),
    ['N', N, 18.1, -0.8, 5.9, -9.5, -0.05, 0xc9c5ba], ['N', N + 1.6, 18.1, 5.9, 6.15, -9.4, 0.25, TILE], ['N', N + 0.02, N + 1.5, 2.95, 5.88, -0.05, -0.02, 0x8b8b88], ['N', N + 0.2, N + 1.4, 2.95, 3.5, -0.05, 0.03, 0xa3382c], ['N', N, 18.1, 2.56, 2.76, -0.05, 0.06, PALE],
    ['sr', 0, 0.85, 3.05, 3.65, -0.04, 0, 0x222325],
  ],
  rails: [['E', 3.1, 8.4, 6.82, 1, 0.9, 'ornate', 0x2b2b2d], ['N', 0.1, 3.6, 6.83, 1, 0.9, 'ornate', 0x2b2b2d], ['N', 7.3, 9.7, 6.82, 1, 0.85, 'ornate', 0x2b2b2d]],
  boards: [
    ...up([['E', 3.75, 5.1], ['E', 6.1, 7.4], ['E', 8.95, 10.25]], 2.85, 5.2), ...up([['N', 2.1, 3.35], ['N', 8.1, 9.4]], 3.2, 5.2),
    ...up([['E', 0.6, 1.75], ['E', 3.6, 4.8], ['E', 6.1, 7.3], ['E', 9, 10.1], ['N', 1.2, 2.4], ['N', 5.05, 6.25], ['N', 7.9, 9.1]], 6.95, 9.5),
    ['E', 0.85, 2.4, 0.1, 4.15, 0.06, 'leaves'], ['N', 4.95, 6.25, 0.76, 4.4, 0.06, 'leaves'], ['E', 3, 3.55, 2.75, 4.25, 0.08, 'bottle'],
    ['E', 4.05, 5.3, 0.65, 1.5, 0.05, 'grille'], ['E', 6.25, 7.25, 0, 1.85, 0.05, 'dark'], ['E', 9.3, 10.2, 0.4, 1.9, 0.05, 'dark', 0.12],
    ['N', 0.12, 1.75, 0.6, 2.25, 0.09, 'neon', 0.55], ['N', 2.05, 2.95, 0, 2.05, 0.05, 'dark', 0.1], ['N', 3.1, 4.05, 0.6, 2.2, 0.08, 'sheet'],
    ['N', 7.9, 9.75, 0.1, 2.45, 0.05, 'shut'], ['N', 11.9, 13.4, 0.1, 2.45, 0.05, 'shut'], ['N', 9.98, 11.65, 1.45, 2, 0.05, 'name'], ['N', 7.45, 9.95, 2.84, 3.03, 0.05, 'second'],
    ['N', 12, 12.85, 3.5, 5.3, 0.05, 'niche'], ['N', 12, 12.85, 6.7, 9.1, 0.05, 'niche'],
    ['N', 14.15, 14.95, 0.2, 2.5, 0.02, 'shut'], ['N', 15.3, 17.4, 0.25, 2.25, 0.02, 'paper'], ['N', 15.8, 16.7, 3.4, 5.1, 0.02, 'sash'],
    ['sr', 0, 0.85, 3.05, 3.65, 0.03, 'flag', 0.2], ['sl', 0, 0.85, 3.05, 3.65, 0.03, 'flag', 0.2],
  ],
  pictures: {
    sash: [110, 200, sash], leaves: [130, 330, leaves], neon: [190, 190, neon], paper: [180, 170, paper], bottle: [60, 160, bottle],
    grille: [100, 68, (g, w, h) => { ground(g, w, h, '#4a4b4b'); (g.fillStyle = '#c6c6c2'); for (let k = 0; k <= 10; k++) g.fillRect((w * k) / 10 - 1, 0, 2, h), g.fillRect(0, (h * k) / 10 - 1, w, 2); }],
    dark: [80, 150, (g, w, h) => { ground(g, w, h, '#5a5d5f'), (g.fillStyle = '#23272a'), g.fillRect(8, 8, w - 16, h - 8), (g.fillStyle = 'rgba(190,205,210,.2)'), g.fillRect(w * 0.3, 8, w * 0.2, h - 8); }],
    sheet: [100, 170, (g, w, h) => { ground(g, w, h, '#55585a'), (g.fillStyle = '#dfe0dc'), g.fillRect(5, 5, w - 10, h - 10), (g.fillStyle = '#b5b6b3'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.3, h * (0.2 + 0.1 * k), w * 0.4, 3); }],
    shut: [150, 190, slats('#5d6164', '#43474a', 9)], niche: [40, 80, (g, w, h) => { ground(g, w, h, '#a2a3a1'), (g.fillStyle = '#bcbdb9'), g.fillRect(4, 6, w - 4, h - 6); }],
    name: plate(190, 62, '#b6bcc1', [['BOHBO', 0.53, 'plain', 52, '#2a2b2d']]), second: plate(420, 32, '#b6bcc1', [['DESIGNER SECOND HAND', 0.55, 'plain', 25, '#3a3b3d']]), flag: plate(110, 78, '#f1f1ee', [['BOHBO', 0.53, 'plain', 30, '#1d1e20']]),
  },
  glows: [['N', 1, 0.8, 1.6, 1.6, 1.3, 0.8]],
  street: [['clear', 'E', 1.1, 9.6, 1.5, 'tree'], ['clear', 'E', 8.5, 1.2, 1.5, 'tree'], ['clear', 'N', 2.8, 1.4, 1.5, 'tree'], ['clear', 'N', 11.3, 1.4, 1.5, 'tree'], ['clear', 'N', 11.3, 8.6, 1.5, 'tree'], ['clear', 'N', 19.8, 8.6, 1.5, 'tree'], ['mulberry', 'E', 9.6, 1.5, 0.9]],
};

const CREAM = 0xebe6da, SOFFIT = 0xcfc8b8, IRON = 0x2d2f30;
function louvre(g, w, h) { ground(g, w, h, '#cfc8b7'); for (const x of [0.05, 0.52]) { (g.fillStyle = '#36443f'), g.fillRect(w * x, h * 0.03, w * 0.43, h * 0.94), (g.fillStyle = '#1f2926'); for (let y = 0.08; y < 0.93; y += 0.045) g.fillRect(w * (x + 0.05), h * y, w * 0.33, h * 0.018); } }
function awning(g, w, h) { ground(g, w, h, '#c3c6c7'), says(g, 'ΣΤΑΪΚΟΣ', w * 0.5, h * 0.25, w * 0.56, 'plain', h * 0.24, '#4d84b5', 800), says(g, 'MINI MARKET', w * 0.5, h * 0.55, w * 0.8, 'plain', h * 0.25, '#4d84b5', 800), says(g, 'TOBACCO SHOP', w * 0.5, h * 0.83, w * 0.66, 'plain', h * 0.19, '#4d84b5', 800); }
function gang(g, w, h) { slats('#8c9092', '#6d7173', 8)(g, w, h), scrawl(g, w * 0.15, h * 0.4, w * 0.13, '#25262a', 2.3), scrawl(g, w * 0.25, h * 0.68, w * 0.12, '#25262a', 4.1); }
const strip = (n) => (g, w, h) => { ground(g, w, h, '#2f3c95'), (g.fillStyle = '#c6cce8'); for (let k = 0; k < n; k++) g.fillRect(w * 0.2, h * (0.06 + (0.9 * k) / n), w * 0.6, k % 4 ? 2 : 6); };
function locks(g, w, h) {
  ground(g, w, h, '#e6dfc9'), says(g, 'ΚΛΕΙΔΟΤΕΧΝΙΚΗ ΕΤΑΙΡΕΙΑ', w * 0.47, h * 0.17, w * 0.82, 'plain', h * 0.24, '#a92c2c', 800), says(g, 'ΚΛΕΙΔΑΡΙΕΣ ΑΣΦΑΛΕΙΑΣ • ΡΟΛΛΑ • ΣΤΟΡΙΑ', w * 0.47, h * 0.42, w * 0.82, 'plain', h * 0.17, '#3b3a3c'), says(g, 'ΘΩΡΑΚΙΣΜΕΝΕΣ ΠΟΡΤΕΣ • ΧΡΗΜΑΤΟΚΙΒΩΤΙΑ', w * 0.47, h * 0.63, w * 0.82, 'plain', h * 0.17, '#3b3a3c'), says(g, 'ΚΛΕΙΔΙΑ ΠΑΝΤΟΣ ΤΥΠΟΥ', w * 0.47, h * 0.86, w * 0.7, 'plain', h * 0.2, '#a92c2c');
  (g.fillStyle = '#2b2b2e'), g.fillRect(w * 0.93, h * 0.3, w * 0.045, h * 0.5);
}
function keys(g, w, h) {
  ground(g, w, h, '#20262b'), (g.fillStyle = '#a9cdbd'), g.fillRect(0, 0, w, h * 0.12), says(g, 'ΚΛΕΙΔΙΑ', w * 0.18, h * 0.065, w * 0.3, 'plain', h * 0.1, '#c03434', 800), says(g, 'IMMOBILIZER', w * 0.5, h * 0.065, w * 0.26, 'plain', h * 0.065, '#c03434'), says(g, 'ΤΗΛΕΚΟΝΤΡΟΛ', w * 0.82, h * 0.065, w * 0.3, 'plain', h * 0.065, '#c03434');
  for (const [x, y, a, b, c] of [[0.05, 0.18, 0.24, 0.1, '#d9d4cc'], [0.05, 0.27, 0.13, 0.05, '#c43a34'], [0.66, 0.17, 0.14, 0.09, '#4f9e6a'], [0.1, 0.56, 0.17, 0.3, '#74604e'], [0.33, 0.6, 0.26, 0.18, '#c5403f'], [0.35, 0.8, 0.22, 0.12, '#d8d5cc'], [0.62, 0.42, 0.17, 0.44, '#3c3f8f'], [0.81, 0.5, 0.15, 0.36, '#3f8f9b']]) (g.fillStyle = c), g.fillRect(w * x, h * y, w * a, h * b);
  (g.strokeStyle = 'rgba(190,200,205,.45)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 13) g.moveTo(x, h * 0.13), g.lineTo(x + h * 0.6, h), g.moveTo(x + h * 0.6, h * 0.13), g.lineTo(x, h); g.stroke();
}
function brown(g, w, h) { slats('#7a706a', '#5b534e', 8)(g, w, h), scrawl(g, w * 0.12, h * 0.42, w * 0.16, 'rgba(190,188,184,.5)', 5.2); }
function pencils(g, w, h) { ground(g, w, h, '#e9e8e4'), (g.fillStyle = '#26438c'), g.fillRect(w * 0.08, h * 0.02, w * 0.84, h * 0.13); ['#2c8a4a', '#58b04a', '#2d6fb5', '#3aa6c4', '#e3c229', '#d9772b', '#c23a34'].forEach((c, k) => ((g.fillStyle = c), g.fillRect(w * 0.08, h * (0.19 + 0.055 * k), w * 0.8, h * 0.038))), (g.fillStyle = '#2b2c30'), g.fillRect(w * 0.15, h * 0.68, w * 0.3, h * 0.05), (g.fillStyle = '#2d57b0'), g.fillRect(w * 0.45, h * 0.75, w * 0.4, h * 0.06); }
function easels(g, w, h) {
  ground(g, w, h, '#2b302f'), (g.fillStyle = '#4d5654'), g.fillRect(w * 0.03, h * 0.1, w * 0.94, h * 0.5);
  for (const x of [0.08, 0.3]) (g.strokeStyle = '#8e6844'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * x, h * 0.93), g.lineTo(w * (x + 0.07), h * 0.4), g.lineTo(w * (x + 0.14), h * 0.93), g.moveTo(w * (x + 0.02), h * 0.75), g.lineTo(w * (x + 0.12), h * 0.75), g.stroke();
  ['#c9b23f', '#4a8fb5', '#c9b23f', '#4a8fb5', '#5aa0a0', '#c9b23f'].forEach((c, k) => ((g.fillStyle = c), g.fillRect(w * 0.76, h * (0.36 + 0.09 * k), w * 0.15, h * 0.075))); ['#b04438', '#d9d5cb', '#3f4f9a', '#d9d5cb'].forEach((c, k) => ((g.fillStyle = c), g.fillRect(w * (0.45 + 0.07 * k), h * 0.8, w * 0.06, h * 0.12)));
  (g.fillStyle = '#15181a'), g.fillRect(0, 0, w, h * 0.06), g.fillRect(w * 0.7, 0, 5, h);
}
function mesh(g, w, h) { ground(g, w, h, '#33383a'), (g.fillStyle = '#5b6365'), g.fillRect(w * 0.05, h * 0.12, w * 0.6, h * 0.28), (g.fillStyle = '#d8d7d0'), g.fillRect(w * 0.06, h * 0.55, w * 0.46, h * 0.13), says(g, 'Μάρκου', w * 0.29, h * 0.615, w * 0.4, 'plain', h * 0.07, '#a93a35'), (g.strokeStyle = 'rgba(15,17,18,.75)'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -h; x < w; x += 10) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); }

const floors = [4.6, 7.8];
const white = {
  name: 'ippokratous-didotou white', at: AT, seed: 10085, levels: 3, gf: 4.6, fh: 3.2, back: 0, first: 9, paint: CREAM, slab: [0.2, CREAM],
  panes: [],
  ring: [[-14.8, -16.2, 1], [-12.4, -12.4, 2], [-11.5, -12.9, 1], [-9.2, -9.3, 2], [-10.4, -8.5, 1], [-8.1, -4.8, 1], [-12.2, -2.3, 1], [-11.5, -1.2, 1], [-15.2, 1.1, 2], [-15.7, 0.2, 1], [-19.2, 2.4, 0], [-21.8, -1.7, 2], [-20.2, -2.7, 2], [-21.9, -5.4, 2], [-23.5, -4.4, 0], [-26.4, -9, 0], [-24, -10.5, 2], [-23, -8.9, 2], [-22, -9.5, 2], [-23, -11.1, 0]],
  frames: {
    H: { wall: 0 }, G: { wall: 2 }, S: { wall: 3 }, D: { wall: 4 }, K: { wall: 5 }, M: { wall: 7 }, L: { wall: 9 },
    GI: { wall: 2, from: [0, -1.42], to: [4.27, -1.03] }, MI: { wall: 7, from: [0, -1.03], to: [4.36, -1.3] }, turn: { wall: 5, from: [4.8, 0.86], to: [5.66, 0] },
    m1: { wall: 9, from: [0.12, 1.25], to: [0.12, 0.25] }, m2: { wall: 9, from: [0.08, 0.25], to: [0.08, 1.25] }, k1: { wall: 5, from: [0.32, 1.15], to: [0.32, 0.15] }, k2: { wall: 5, from: [0.28, 0.15], to: [0.28, 1.15] },
  },
  storeys: { 0: [[4.49, 'blind']], 1: [[1.03, 'blind']], 2: [[4.27, 'blind']], 3: [[1.44, 'blind']], 4: [[4.36, 'blind']], 5: [[4.8, 'blind']], 6: [[1.3, 'blind']], 7: [[4.36, 'blind']], 8: [[1.03, 'blind']], 9: [[4.13, 'blind']] },
  plain: [...['H', 'D', 'K', 'L', 'GI', 'MI'].map((f) => [f, 0, null, -0.8, 4.6, 0, CREAM, 0.35])],
  floors: [['G', [[0, 0], [4.27, 0], [4.27, -1.03], [0, -1.42]], 4.58, false, SOFFIT], ['M', [[0, 0], [4.36, 0], [4.36, -1.3], [0, -1.03]], 4.58, false, SOFFIT]],
  boxes: [
    ...floors.flatMap((y, k) => [['K', 0, 4.8, y - 0.1, y + 0.42, 0, 0.9, CREAM], ['D', 0, 0.75, y - 0.09, y + 0.41, 0, 0.9, CREAM], ['L', 0.6, 3.5, y - 0.12, y + 0.08, 0, 0.8, SOFFIT], ['H', 0.1, 2.1, y - 0.12, y + 0.08, 0, 0.8, SOFFIT]]),
    ['K', 0, 4.8, 11, 11.5, -0.2, 0.06, CREAM], ['M', 0, 4.36, 11.01, 11.52, -0.2, 0.06, CREAM], ['L', 0, 4.13, 11, 11.5, -0.2, 0.06, CREAM], ['D', 0, 4.36, 11.01, 11.52, -0.2, 0.06, CREAM], ['G', 0, 4.27, 11, 11.5, -0.2, 0.06, CREAM], ['H', 0, 4.49, 11.01, 11.52, -0.2, 0.06, CREAM],
    ['H', 0, 2, 2.85, 3, 0, 0.75, SOFFIT], ['GI', 3.1, 3.9, 2.5, 3.1, 0, 0.35, 0xc9c8c0], ['MI', 0.1, 1, 3.95, 4.5, 0, 0.35, 0xc9c8c0], ['H', 2.3, 2.42, -0.4, 11, 0, 0.12, 0xb9ae98],
    ['m1', 0, 1, 3.35, 3.95, -0.04, 0, 0x2a3170], ['k1', 0, 1, 3.3, 4.1, -0.04, 0, 0xb9b4a6],
  ],
  rounds: floors.map((y) => ['K', 4.8, 0, 0.9, y - 0.095, y + 0.415, CREAM, 0, 90]),
  rails: floors.flatMap((y) => [['K', 0, 4.8, y + 0.42, 0.5, 0.85, 'bars', IRON], ['turn', 0, 1.2, y + 0.42, 0.5, 0, 'bars', IRON], ['D', 0, 0.75, y + 0.41, 0.5, 0.85, 'bars', IRON], ['L', 0.6, 3.5, y + 0.08, 0.95, 0.75, 'ornate', IRON], ['H', 0.1, 2.1, y + 0.08, 0.95, 0.75, 'ornate', IRON]]),
  cloths: [['L', 0.05, 4.1, 4.5, 1.15, 1.2, 0xc3c6c7]],
  boards: [
    ...floors.flatMap((y) => [['M', 0.35, 1.9, y + 0.85, y + 2.6, 0.05, 'louvre'], ['M', 2.45, 4, y + 0.85, y + 2.6, 0.05, 'louvre'], ['K', 1.9, 3.3, y + 0.42, y + 2.45, 0.05, 'louvre'], ['L', 1.4, 2.7, y + 0.1, y + 2.4, 0.05, 'louvre'], ['D', 1.7, 2.95, y + 0.9, y + 2.5, 0.05, 'louvre'], ['S', 0.3, 1.15, y + 0.9, y + 2.5, 0.05, 'louvre'], ['G', 0.5, 1.7, y + 0.9, y + 2.5, 0.05, 'louvre'], ['G', 2.2, 3.4, y + 0.9, y + 2.5, 0.05, 'louvre'], ['H', 0.55, 1.6, y + 0.1, y + 2.4, 0.05, 'louvre']]),
    ['L', 0.05, 4.1, 3.33, 4.47, 0, 'awning', 0, 'cloth'], ['L', 0.5, 3.35, 0.1, 3.2, 0.05, 'gang'], ['L', 3.45, 4, 0.6, 2.7, 0.06, 'strip'],
    ['MI', 0.15, 4, 3.05, 3.95, 0.09, 'locks', 0.12], ['MI', 0.3, 3.85, 0.1, 3, 0.05, 'keys', 0.3],
    ['K', 0.55, 4.05, 3.15, 4.35, 0.1, 'markou', 0.1], ['K', 0.65, 4.1, 0.05, 3.1, 0.05, 'brown'], ['K', 4.2, 4.72, 0.5, 2.7, 0.05, 'pencils'],
    ['D', 0.4, 3.75, 0.2, 3, 0.05, 'easels', 0.25], ['GI', 0.3, 2.7, 0.3, 3, 0.05, 'mesh'], ['H', 0.45, 1.5, 0, 2.8, 0.05, 'iron'],
    ['m1', 0, 1, 3.35, 3.95, 0.03, 'mini', 0.25], ['m2', 0, 1, 3.35, 3.95, 0.03, 'mini', 0.25], ['k1', 0, 1, 3.3, 4.1, 0.03, 'key', 0.1], ['k2', 0, 1, 3.3, 4.1, 0.03, 'key', 0.1],
  ],
  pictures: {
    louvre: [100, 120, louvre], awning: [440, 170, awning], gang: [260, 260, gang], strip: [54, 200, strip(22)], locks: [460, 112, locks], keys: [360, 290, keys], brown: [240, 210, brown], pencils: [60, 240, pencils], easels: [300, 250, easels], mesh: [200, 220, mesh],
    iron: [90, 220, (g, w, h) => { ground(g, w, h, '#3b4140'), (g.fillStyle = '#23282a'), g.fillRect(6, h * 0.05, w - 12, h * 0.14), g.fillRect(w * 0.49, h * 0.2, 3, h * 0.8); (g.strokeStyle = '#5d6664'); for (const x of [0.12, 0.58]) g.strokeRect(w * x, h * 0.25, w * 0.3, h * 0.45); }],
    mini: plate(120, 72, '#333c95', [['MINI', 0.3, 'plain', 30, '#f0f0f4'], ['MARKET', 0.7, 'plain', 28, '#f0f0f4']]), key: plate(110, 88, '#d8d4c8', [['ΚΛΕΙΔΙΑ', 0.26, 'plain', 28, '#b02f2f']]),
    markou: plate(420, 144, '#d9dbd9', [['ΧΑΡΤΟΠΩΛΕΙΟ', 0.2, 'plain', 42, '#36397c'], ['Μάρκου', 0.46, 'plain', 36, '#cc3030'], ['ΕΙΔΗ ΓΡΑΦΕΙΟΥ  ΕΙΔΗ ΣΧΕΔΙΟΥ', 0.69, 'plain', 25, '#36397c'], ['από το 1969', 0.88, 'plain', 18, '#cc3030']]),
  },
  glows: [['MI', 2.1, 1, 2.6, 1.8, 1.9, 0.9], ['D', 2.1, 1, 2.6, 1.8, 1.9, 0.8]],
  street: [['clear', 'M', -2.8, 3.4, 1.5, 'tree'], ['clear', 'L', 1.2, 4.4, 1.5, 'tree'], ['mulberry', 'D', 1.3, 1.7, 0.9], ['mulberry', 'G', 2.9, 0.8, 0.8]],
};

const BUFF = 0xb9a795, STEEL = 0x69727a, CONCRETE = 0x85827d, GF = 5.2, DEEP = -5;
function darema(g, w, h) { ground(g, w, h, '#c4492f'), (g.strokeStyle = '#e8d6c0'), (g.lineWidth = 3), g.strokeRect(4, 4, w - 8, h - 8), says(g, 'ΕΚΔΟΣΕΙΣ Δ. ΔΑΡΕΜΑ', w * 0.5, h * 0.54, w * 0.78, 'plain', h * 0.52, '#f4efe4', 800); for (const x of [0.055, 0.945]) (g.fillStyle = '#efe3cf'), g.beginPath(), g.arc(w * x, h * 0.5, h * 0.24, 0, 7), g.fill(); }
function books(g, w, h) { ground(g, w, h, '#23282c'); for (let r = 0; r < 4; r++) for (let k = 0; k < 24; k++) (g.fillStyle = ['#c9c2b2', '#a04238', '#d8d4ca', '#46688a', '#c79b3f'][(k * 7 + r * 3) % 5]), g.fillRect(w * (0.03 + 0.039 * k), h * (0.12 + 0.22 * r), w * 0.03, h * 0.14); (g.fillStyle = '#9aa1a5'); for (let k = 0; k <= 22; k++) g.fillRect((w * k) / 22 - 1, h * 0.2, 2, h * 0.8); g.fillRect(0, h * 0.2, w, 3), g.fillRect(0, h - 4, w, 4), g.fillRect(0, h * 0.6, w, 3); }
const blue = (g, w, h) => { ground(g, w, h, '#2c4a86'), (g.fillStyle = '#48699f'), g.fillRect(w * 0.05, h * 0.08, w * 0.4, h * 0.5), (g.fillStyle = '#1b2c55'), g.fillRect(w * 0.48, 0, w * 0.03, h), g.fillRect(0, h * 0.68, w, h * 0.04); };
const yellow = (g, w, h) => { ground(g, w, h, '#c79a3e'), (g.fillStyle = '#3a2f22'); for (let k = 0; k < 13; k++) g.fillRect(w * (0.08 + 0.065 * k), h * 0.28, w * 0.012, h * 0.46), g.fillRect(w * (0.08 + 0.065 * k), h * (k % 3 ? 0.28 : 0.62), w * 0.042, h * 0.12); };
// Style 2 because the game puts a scaffold before some houses of style 0 and 1, by number and size, and 106 is one of them. Only style 0 can have a top storey that stands back.
const block = {
  name: 'ippokratous-didotou block', at: AT, seed: 106, style: 2, levels: 7, gf: GF, fh: 3.05, back: 0, first: 1, paint: BUFF, slab: [0.24, 0xcdc3b3],
  flats: { rail: 'bars', iron: 0xcdc6b8, cloth: false },
  cloths: [], rails: [],
  ring: [[13.6, 11.4, 1], [8.1, 3.2, 1], [10.4, 1.8, 1], [8.5, -1, 1], [16.6, -6.4, 0], [23.5, 4.7, 0]],
  frames: { W: { wall: 0 }, C: { wall: 1 }, V: { wall: 2 }, N: { wall: 3 }, A: { wall: 3, from: [0, DEEP], to: [12.4, DEEP] }, end: { wall: 3, from: [0, 0], to: [0, DEEP] } },
  storeys: { 0: [[1.2, 'blind'], [8.6, 'flats'], [9.87, 'blind']], 1: [[2.69, 'flats']], 2: [[3.38, 'blind']], 3: [[3.9, 'blind'], [9.73, 'flats']] },
  plain: [['W', 1.6, null, -0.8, GF, 0, STEEL], ['A', 0, null, -0.8, GF, 0, 0x5c5f62], ['end', 0, null, -0.8, GF, 0, 0x77736c]],
  floors: [['N', [[0, 0], [9.73, 0], [9.73, -3.4], [12.4, -3.4], [12.4, DEEP], [0, DEEP]], GF - 0.02, false, 0x9d958a]],
  panes: [['W', 2.75, 4.9, 2.9, 4.7, 0.05, BIG, SMALL], ['W', 5.8, 8.6, 2.9, 4.7, 0.05, BIG, SMALL], ['A', 6.7, 11.8, 3.7, 4.9, 0.05, BIG, SMALL, 2], ['A', 9.6, 11.9, 0, 2.9, 0.05, SHOP, SMALL]],
  boxes: [
    ['N', 0, 0.6, -0.8, GF, -0.7, 0, CONCRETE], ['N', 4, 4.7, -0.8, GF, -0.7, 0, CONCRETE], ['N', 9.03, 9.73, -0.8, GF, -0.7, 0, CONCRETE], ['W', 0, 0.6, -0.8, GF, -0.7, 0, CONCRETE],
    ['W', 1.6, 2.4, -0.8, GF, 0, 0.08, 0x7d868d], ['W', 5, 5.7, -0.8, GF, 0, 0.08, 0x7d868d], ['W', 9.2, 9.35, -0.4, 20, 0, 0.13, 0xa79c8e],
    ...[0, 1, 2, 3, 4].flatMap((k) => [['N', 0, 3.85, GF + 3.05 * k - 0.1, GF + 3.05 * k + 0.85, 0, 0.5, 0xbdb5a8]]),
  ],
  boards: [
    ...[0, 1, 2, 3, 4].map((k) => ['N', 0.1, 3.8, GF + 3.05 * k + 0.87, GF + 3.05 * k + 2.9, 0.05, 'blue']),
    ['A', 6.6, 12.1, 2.95, 3.6, 0.12, 'darema', 0.35], ['A', 6.8, 9.4, 0.1, 2.9, 0.05, 'books', 0.3], ['A', 0.8, 5.6, 2.95, 3.5, 0.1, 'yellow', 0.2], ['A', 0.9, 3.1, 0.1, 2.9, 0.05, 'books', 0.25],
    ['W', 2.5, 4.9, 0.5, 2.5, 0.1, 'books', 0.12], ['W', 5.85, 8.8, 0.5, 2.5, 0.05, 'books', 0.12],
  ],
  pictures: { darema: [560, 66, darema], books: [260, 220, books], blue: [180, 100, blue], yellow: [360, 42, yellow] },
  glows: [['A', 9.4, 1.4, 4, 2, 2, 1.1], ['A', 2.6, 1.4, 3, 2, 2, 0.8]],
  street: [['clear', 'W', 7.7, 1, 1.5, 'tree'], ['mulberry', 'W', -0.8, 1.7, 0.8], ['mulberry', 'W', 3.4, 1.6, 0.8], ['orange', 'N', 9.4, 1.3, 1], ['mulberry', 'N', 6.6, 1.3, 0.8], ['orange', 'N', 2.4, 1.3, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_23': { 115: bohbo, 10085: white, 106: block } };
