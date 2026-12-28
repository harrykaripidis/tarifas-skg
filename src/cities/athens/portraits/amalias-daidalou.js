// Βασιλίσσης Αμαλίας with Δαιδάλου. Mapillary 1132325954275838, 3358917411011101, 1384485312065862, 135544432386385, 766199258078855 (April 2022), 340085344842995, 983397262284509 (March 2022),
// and 7401267729898215, 5412147748813198, 1886324868421880, 1134942123936533, 436368144941755, 334893651986720 (November 2021, dusk) for the upper storeys.
// The poses of the photos lie about 4 m off along the avenue: everything is measured from the corners of the houses, not from the map's ends.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-110, 420];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const blob = (g, x, y, a, b, col, turn = 0) => ((g.fillStyle = col), g.beginPath(), g.ellipse(x, y, a, b, turn, 0, 7), g.fill());
const slats = (g, w, h, step = 8) => { g.fillStyle = 'rgba(0,0,0,.16)'; for (let y = 3; y < h; y += step) g.fillRect(0, y, w, 2); };
const scrawl = (g, x, y, a, b, col, seed, thick = 4) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(), g.moveTo(x, y + b / 2); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (a * (k - 0.5)) / 9, y + b * r(), x + (a * k) / 9, y + b * r()); g.stroke(); };
const roller = (col) => (g, w, h) => { ground(g, w, h, col), slats(g, w, h, 6); };
const rings = (g, x, y, a, b, r) => { (g.strokeStyle = '#d6dcdc'), (g.lineWidth = 2.5); for (let v = y + r; v < y + b; v += 2 * r) for (let u = x + r; u < x + a; u += 2 * r) g.beginPath(), g.arc(u, v, r - 1, 0, 7), g.stroke(); };

function starlite(g, w, h) {
  ground(g, w, h, '#5b5e63'), (g.fillStyle = '#6b6e73'), g.fillRect(0, 0, w, 5);
  (g.textBaseline = 'middle'), (g.textAlign = 'right'), (g.font = `500 ${h * 0.36}px sans-serif`), (g.fillStyle = '#f4f5f5'), g.fillText('Starlite', w * 0.51, h * 0.5);
  (g.textAlign = 'left'), (g.fillStyle = '#9fc4d8'), g.fillText('travel', w * 0.515, h * 0.5);
}
function mural(g, w, h) {
  ground(g, w, h, '#efe9dc'); (g.fillStyle = '#f2cf27'), g.fillRect(0, h * 0.35, w * 0.3, h * 0.65), (g.fillStyle = '#2a9db0'), g.fillRect(w * 0.72, h * 0.3, w * 0.28, h * 0.7), (g.fillStyle = '#c5342c'), g.fillRect(w * 0.6, 0, w * 0.4, h * 0.34);
  says(g, 'p', w * 0.52, h * 0.2, w * 0.3, 'plain', h * 0.5, '#e0862a', 900), says(g, 'e', w * 0.84, h * 0.2, w * 0.3, 'plain', h * 0.5, '#f5efe4', 900);
  blob(g, w * 0.36, h * 0.4, w * 0.17, h * 0.18, '#2b1c18'), blob(g, w * 0.36, h * 0.74, w * 0.14, h * 0.24, '#a4562e', 0.3), blob(g, w * 0.29, h * 0.8, w * 0.07, h * 0.18, '#2b1c18', 0.4), blob(g, w * 0.62, h * 0.62, w * 0.09, h * 0.3, '#5b4a86', -0.2), blob(g, w * 0.64, h * 0.32, w * 0.07, h * 0.12, '#8b3f2a');
  (g.fillStyle = '#fbf7ec'), g.beginPath(); for (let k = 0; k < 14; k++) { const a = (k / 14) * 6.283, r = (k % 2 ? 0.07 : 0.17) * h; g.lineTo(w * 0.86 + r * Math.cos(a), h * 0.7 + r * Math.sin(a)); } g.fill(); slats(g, w, h);
}
function arch(g, w, h) { // one picture over both windows, since the blue ring runs on across the pier between them
  ground(g, w, h, '#868a8d'); const m = w / 6.2;
  for (const [a, b] of [[0, 3.7], [4.2, 6.2]]) { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#3f5f69'), f.addColorStop(1, '#22383f'), (g.fillStyle = f), g.fillRect(a * m, 0, (b - a) * m, h); g.save(), g.beginPath(), g.rect(a * m, h * 0.62, (b - a) * m, h * 0.38), g.clip(), (g.globalAlpha = 0.45), rings(g, a * m, h * 0.6, (b - a) * m, h * 0.4, 9), g.restore(); (g.strokeStyle = '#c3c8c8'), (g.lineWidth = 4), g.strokeRect(a * m + 2, 2, (b - a) * m - 4, h - 4); }
  (g.strokeStyle = '#6fb6dc'), (g.lineWidth = m * 0.2), g.beginPath(), g.arc(3.4 * m, h + 1.25 * m, 2.7 * m, Math.PI, 0), g.stroke();
}
function door(g, w, h) {
  ground(g, w, h, '#2c3436'), rings(g, w * 0.04, h * 0.05, w * 0.22, h * 0.93, w * 0.105), rings(g, w * 0.75, h * 0.05, w * 0.22, h * 0.93, w * 0.105);
  (g.fillStyle = '#12181a'), g.fillRect(w * 0.32, h * 0.05, w * 0.38, h * 0.95), (g.strokeStyle = '#8fa9a6'), (g.lineWidth = 5), g.strokeRect(w * 0.3, h * 0.04, w * 0.42, h);
  (g.strokeStyle = '#7cc0e2'), (g.lineWidth = 9), g.beginPath(), g.moveTo(w * 0.28, h * 0.84), g.lineTo(w * 0.52, h * 0.64), g.stroke(), blob(g, w * 0.56, h * 0.56, w * 0.17, h * 0.1, '#7cc0e2');
}
function tab(g, w, h) { ground(g, w, h, '#f0f0ec'), (g.fillStyle = '#4fa3cc'), g.fillRect(0, 0, w, h * 0.24); for (const [x, y, c] of [[0.2, 0.36, '#c94b3c'], [0.55, 0.36, '#46606e'], [0.2, 0.54, '#46606e'], [0.55, 0.54, '#d38a35'], [0.2, 0.74, '#c94b3c']]) (g.fillStyle = c), g.fillRect(w * x, h * y, w * 0.27, h * 0.08); }
function entry(g, w, h) {
  ground(g, w, h, '#dddcd6'); const r = dice(9), row = h / 11; g.strokeStyle = '#a5a39c'; g.lineWidth = 1.5;
  for (let k = 0; k < 11; k++) { g.strokeRect(-5, k * row, w + 10, row); for (let x = w * 0.2 * r(); x < w; x += w * (0.12 + 0.16 * r())) g.beginPath(), g.moveTo(x, k * row), g.lineTo(x, (k + 1) * row), g.stroke(); }
  const x = w * 0.31, y = h * 0.21, a = w * 0.47, b = h * 0.79; (g.fillStyle = '#161819'), g.fillRect(x, y, a, b), (g.strokeStyle = '#8b9190'), (g.lineWidth = 4), g.strokeRect(x, y, a, b);
  for (let k = 1; k < 4; k++) g.strokeRect(x, y, (a * k) / 4, b); g.lineWidth = 2; for (let k = 0; k < 4; k++) for (let n = 0; n < 6; n++) g.strokeRect(x + (a * k) / 4 + 6, y + (b * n) / 6 + 6, a / 4 - 12, b / 6 - 12);
  (g.fillStyle = '#3a3a38'), g.fillRect(w * 0.14, h * 0.4, 9, 18), g.fillRect(w * 0.86, h * 0.4, 9, 18), g.fillRect(w * 0.83, h * 0.6, w * 0.12, 10);
}
function hooli(g, w, h) {
  ground(g, w, h, '#e4602c'); g.fillStyle = '#fbf3ec'; g.beginPath(), g.moveTo(w * 0.24, h * 0.2), g.lineTo(w * 0.3, h * 0.32), g.lineTo(w * 0.36, h * 0.18), g.lineTo(w * 0.33, h * 0.46), g.lineTo(w * 0.27, h * 0.46), g.fill();
  says(g, 'hooli', w * 0.48, h * 0.34, w * 0.24, 'plain', h * 0.34, '#fbf3ec'), (g.fillStyle = '#fbf3ec'), g.fillRect(w * 0.62, h * 0.24, w * 0.2, h * 0.2);
  g.fillStyle = '#f6cdb8'; for (let k = 0; k < 6; k++) g.fillRect(w * (0.14 + 0.125 * k), h * 0.62, w * 0.09, h * 0.05); g.fillRect(w * 0.32, h * 0.78, w * 0.36, h * 0.06);
}
function office(g, w, h) {
  ground(g, w, h, '#23282a'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#39423f'), f.addColorStop(1, '#1c2021'), (g.fillStyle = f), g.fillRect(4, 4, w - 8, h - 8);
  scrawl(g, w * 0.07, h * 0.2, w * 0.36, h * 0.16, '#f0713a', 5, 3); (g.fillStyle = '#d7d8d3'), g.fillRect(w * 0.36, h * 0.46, w * 0.09, h * 0.12);
  (g.strokeStyle = '#c9cdca'), (g.lineWidth = 5), g.strokeRect(w * 0.52, h * 0.05, w * 0.24, h), g.strokeRect(w * 0.76, h * 0.05, w * 0.22, h), g.strokeRect(2, 2, w - 4, h);
}
function beast(g, w, h) {
  ground(g, w, h, '#d9cdb6'); const r = dice(31); (g.fillStyle = '#b9ab95'); for (let k = 0; k < 14; k++) g.fillRect(w * r(), h * r() * 0.5, 26, 14);
  blob(g, w * 0.55, h * 0.5, w * 0.24, h * 0.2, '#d8c43a', -0.25), blob(g, w * 0.6, h * 0.6, w * 0.22, h * 0.17, '#2ba79b', -0.2), blob(g, w * 0.78, h * 0.33, w * 0.1, h * 0.1, '#e0c833', 0.6), blob(g, w * 0.22, h * 0.68, w * 0.12, h * 0.1, '#3aa58c'), blob(g, w * 0.13, h * 0.74, w * 0.06, h * 0.07, '#d8b52f'), blob(g, w * 0.21, h * 0.63, 7, 7, '#f3efe2'), blob(g, w * 0.21, h * 0.63, 3, 3, '#1d1d1d');
  (g.strokeStyle = '#27807d'), (g.lineWidth = 9); for (const x of [0.45, 0.56, 0.7]) g.beginPath(), g.moveTo(w * x, h * 0.7), g.lineTo(w * (x - 0.03), h * 0.93), g.stroke();
  for (let k = 0; k < 6; k++) blob(g, w * (0.36 + 0.07 * k), h * (0.4 - 0.02 * k), 12, 20, k % 2 ? '#d07b2c' : '#e6d04a', 0.4); scrawl(g, w * 0.02, h * 0.1, w * 0.25, h * 0.25, '#4c4640', 6, 3), slats(g, w, h);
}
function dusk(g, w, h) { ground(g, w, h, '#2b4a5c'); const cols = ['#4e4579', '#2f7d7c', '#8fb7b4', '#1d2c3b', '#5f8f6d']; for (let k = 0; k < 9; k++) scrawl(g, -10, h * 0.09 * k, w + 20, h * 0.3, cols[k % 5], 12 + k, 13); scrawl(g, w * 0.1, h * 0.6, w * 0.3, h * 0.3, '#c9d4d2', 40, 4), slats(g, w, h); }
function aion(g, w, h) { ground(g, w, h, '#15171a'), says(g, 'ΑΙΩΝ', w * 0.52, h * 0.45, w * 0.72, 'serif', h * 0.62, '#eceae4', 400), says(g, '1922', w * 0.76, h * 0.86, w * 0.24, 'serif', h * 0.19, '#d5d2ca', 400); }
const mark = (g, x, y, a) => { (g.fillStyle = '#c62f35'), g.beginPath(), g.moveTo(x, y), g.lineTo(x + a, y), g.lineTo(x, y + a), g.fill(), (g.fillStyle = '#2f6b96'), g.beginPath(), g.moveTo(x + a, y + a * 0.2), g.lineTo(x + a, y + a), g.lineTo(x + a * 0.2, y + a), g.fill(), says(g, 'S', x + a / 2, y + a * 0.54, a, 'plain', a * 0.9, '#ffffff', 800); };
function stratton(g, w, h) { ground(g, w, h, '#f1efea'), (g.strokeStyle = '#c62f35'), (g.lineWidth = 5), g.strokeRect(2, 2, w - 4, h - 4), mark(g, w * 0.05, h * 0.24, h * 0.5), says(g, 'STRATTON', w * 0.58, h * 0.52, w * 0.7, 'plain', h * 0.42, '#3a4a5c'); }
function small(g, w, h) { ground(g, w, h, '#dcdad4'), mark(g, w * 0.03, h * 0.12, h * 0.72), says(g, 'REAL ESTATE & DEVELOPMENT', w * 0.62, h * 0.6, w * 0.68, 'plain', h * 0.24, '#4a5560'); }
function adverts(g, w, h) { ground(g, w, h, '#2a3033'); const r = dice(3); for (let x = 0; x < 6; x++) for (let y = 0; y < 4; y++) { const u = w * (0.05 + 0.155 * x), v = h * (0.12 + 0.2 * y); (g.fillStyle = '#eef0ee'), g.fillRect(u, v, w * 0.115, h * 0.155), (g.fillStyle = ['#7ba3b8', '#b99f7b', '#7f9a72'][Math.floor(r() * 3)]), g.fillRect(u + 3, v + 3, w * 0.115 - 6, h * 0.08); } (g.fillStyle = '#a9adab'); for (const x of [0, 0.495, 0.985]) g.fillRect(w * x, 0, w * 0.014, h); }
function cards(g, w, h) { ground(g, w, h, '#c3bcae'); (g.fillStyle = '#f0f0ea'), g.fillRect(w * 0.08, h * 0.1, w * 0.38, h * 0.8), g.fillRect(w * 0.54, h * 0.1, w * 0.38, h * 0.8); (g.strokeStyle = '#4c5358'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.2, h * 0.6), g.lineTo(w * 0.34, h * 0.25), g.stroke(), (g.fillStyle = '#5a6166'), g.fillRect(w * 0.14, h * 0.7, w * 0.26, 5), g.fillRect(w * 0.64, h * 0.46, w * 0.24, 8), (g.fillStyle = '#a8b93a'), g.fillRect(w * 0.58, h * 0.4, 9, 18); }

const WHITE = 0xd9d7d1, MARBLE = 0x8d9195, PLASTER = 0x8b8880, IRON = 0x47564c, METAL = 0xc6c5bf;
const up = [0, 1, 2, 3, 4].map((k) => 6.4 + 3.25 * k);
const travel = {
  name: 'amalias-daidalou starlite', at: AT, seed: 29162, levels: 6, gf: 6.4, fh: 3.25, back: 0, first: 1, paint: WHITE, slab: [0.24, 0xcfccc4], worn: 0.12,
  ring: [[2.4, -20.5, 1], [-6.7, -8.2, 1], [-21.3, -17.7, 1], [-23.2, -21, 1], [-20.7, -24.7, 2], [-19.9, -24.3, 2], [-18.8, -25.9, 2], [-13.1, -22.6, 2], [-11.7, -24.8, 2], [-10.2, -23.8, 2], [-7.9, -27.2, 0]],
  frames: { A: { wall: 0 }, D: { wall: 1 }, W: { wall: 2 }, X: { wall: 3 } },
  flats: { rail: 'bars', iron: METAL, cloth: false },
  storeys: { 0: [[2.5, 'blind'], [14.6, 'flats'], [15.31, 'blind']], 1: [[5.3, 'flats'], [6.1, 'blind'], [10.1, 'flats'], [17.43, 'blind']] },
  plain: [['A', 0, null, -0.8, 6.4, 0, MARBLE, 0.4], ['D', 0, 4.4, -0.8, 6.4, 0, PLASTER, 0.5], ['D', 4.4, null, -0.8, 6.4, 0, MARBLE, 0.45], ['W', 0, null, -0.8, 6.4, 0, PLASTER, 0.5], ['X', 0, null, -0.8, 6.4, 0, PLASTER, 0.5]],
  panes: [['A', 8.2, 10.5, 4.15, 5.7, 0.05, BIG, OFFICE], ['A', 11.9, 14.6, 4, 5.6, 0.05, BIG, OFFICE], ['D', 13, 16.8, 4.75, 6.2, 0.05, BIG, OFFICE], ['D', 7.9, 10.4, 4.6, 6.1, 0.05, BIG, OFFICE], ['D', 4.7, 7.1, 5.5, 6.15, 0.05, BIG, OFFICE],
    ['D', 13, 16.6, 0.5, 3.2, 0.05, SHOP, OFFICE], ['D', 7.9, 10.3, 0.1, 2.8, 0.05, SHOP, OFFICE],
    ...up.map((y, k) => ['A', 0.6, 2.3, y + 0.1, y + 3, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [
    ['A', 0.1, 4.35, 3, 4.05, 0, 0.3, 0x5b5e63], ['D', 12.8, 17.2, 3.3, 4.5, 0, 0.3, 0x5b5e63], ['A', 5.95, 6.65, 3.05, 4.4, 0.02, 0.6, 0xd9dad6], ['A', 11.75, 14.7, 2.6, 3.55, 0, 0.18, 0xc9552a],
    ['A', 4.75, 6.75, 2.5, 3, 0, 0.1, 0x8d9092], ['D', 7.8, 10.5, 2.8, 3.15, 0, 0.16, 0x74777a], ['D', 4.5, 6.6, 2, 3.3, 0, 0.35, 0x5e5950],
    ['D', 0.1, 2.9, 3.2, 3.4, 0, 1.1, 0xa9a69c], ['D', 1.5, 2.3, 0.05, 1.95, 0, 0.04, 0x33373a], ['D', 1, 2.2, 3.4, 5.5, 0, 0.04, 0x6e5a48],
    ['D', 4.8, 5.3, 1.1, 1.85, 0, 0.04, 0x25282a], ['D', 5.7, 6.2, 1.1, 1.85, 0, 0.04, 0x25282a], ['D', 6.75, 7.35, 1.2, 3.3, 0, 0.05, 0x55585a],
    ['A', 0, 15.31, 6.28, 6.42, 0, 0.12, WHITE], ['D', 6, 17.43, 6.28, 6.42, 0, 0.12, WHITE],
  ],
  rails: [['D', 0.1, 2.9, 3.4, 0.9, 1.05, 'bars', 0xb1aea4], ['A', 0.6, 6, -0.1, 0.95, 3.6, 'bars', IRON], ['A', 7.4, 15.2, -0.1, 0.95, 3.6, 'bars', IRON]],
  boards: [['A', 0.12, 4.33, 3.02, 4.03, 0.33, 'star', 0.35], ['D', 12.85, 17.15, 3.35, 4.45, 0.33, 'star', 0.35], ['A', 0.7, 4.3, 0.05, 2.95, 0.06, 'mural'], ['A', 0.5, 6.7, 4.35, 6.15, 0.06, 'arch', 0.12],
    ['A', 4.8, 6.7, 0, 2.5, 0.06, 'door', 0.12], ['A', 5.98, 6.62, 3.08, 4.38, 0.63, 'tab', 0.5], ['A', 6.95, 11.5, 0, 3.55, 0.06, 'entry'], ['A', 11.78, 14.67, 2.63, 3.52, 0.21, 'hooli', 0.5], ['A', 11.8, 14.6, 0, 2.6, 0.06, 'office', 0.2],
    ['D', 0.2, 1.45, 0.4, 2.4, 0.03, 'tagA'], ['D', 2.4, 4.3, 0.4, 2.4, 0.03, 'tagB'], ['D', 16.8, 17.35, 2.8, 3.15, 0.04, 'name']],
  pictures: { star: [440, 108, starlite], mural: [340, 274, mural], arch: [560, 163, arch], door: [190, 250, door], tab: [70, 142, tab], entry: [455, 355, entry], hooli: [330, 102, hooli], office: [252, 234, office],
    tagA: [90, 144, (g, w, h) => { ground(g, w, h, '#8b8880'), scrawl(g, 6, 6, w - 12, h * 0.35, '#b5525a', 8, 5), scrawl(g, 6, h * 0.5, w - 12, h * 0.4, '#8c9a4a', 15, 6); }], tagB: [180, 190, (g, w, h) => { ground(g, w, h, '#8b8880'), scrawl(g, w * 0.15, 8, w * 0.7, h * 0.45, '#d9d8d2', 21, 3), scrawl(g, w * 0.15, h * 0.4, w * 0.7, h * 0.5, '#d9d8d2', 33, 3); }],
    name: plate(110, 70, '#24458a', [['ΔΑΙΔΑΛΟΥ', 0.36, 'plain', 20, '#ffffff'], ['DAIDALOU', 0.7, 'plain', 14, '#ffffff']]) },
  glows: [['A', 3.3, 1.2, 3.4, 3, 1.8, 1], ['A', 13.2, 1.2, 2.6, 2.2, 1.8, 1]],
  street: [['clear', 'A', 11.3, 3.4, 2, 'tree'], ...[2.8, 6.6, 11.2, 15.4].map((u) => ['bollard', 'D', u, 0.8])],
};

const PALE = 0xdedcd6, LINE = 0xb7343a;
const estate = {
  name: 'amalias-daidalou stratton', at: AT, seed: 29160, levels: 5, gf: 6.2, fh: 3.25, back: 0, first: 1, paint: PALE, slab: [0.3, 0xe4e2dc], worn: 0.15,
  ring: [[-25.4, -10.4, 0], [-23.1, -13.7, 1], [-10.3, -4.7, 1], [-20.4, 9.6, 2], [-31.9, 1.5, 2], [-27.1, -5.3, 2], [-29.7, -7.1, 0], [-26.7, -11.3, 0]],
  frames: { N: { wall: 1 }, E: { wall: 2 } },
  flats: { rail: 'bars', iron: 0xdcdbd6, cloth: false },
  storeys: { 1: [[9.8, 'flats'], [15.62, 'flats']], 2: [[8.7, 'flats'], [17.45, 'flats']], 3: [[14.1, 'blind']] },
  plain: [['N', 0, null, -0.8, 6.2, 0, 0xc4c1ba, 0.35], ['E', 0, null, -0.8, 6.2, 0, 0xcac8c2, 0.15]],
  panes: [['E', 0.7, 4.7, 0.3, 2.65, 0.05, SHOP, SMALL, 2], ['E', 5.1, 6.4, 0, 2.6, 0.05, DOOR], ['E', 6.7, 8.5, 0.3, 2.65, 0.05, SHOP, SMALL], ['E', 9.3, 12.1, 0.3, 2.65, 0.05, BIG, OFFICE], ['E', 5.4, 8.6, 3.7, 5.8, 0.05, BIG, OFFICE, 2], ['E', 9.1, 17.1, 3.7, 5.8, 0.05, BIG, OFFICE, 4],
    ['N', 0.4, 3.7, 3.7, 5.8, 0.05, BIG, OFFICE, 2], ['N', 6.2, 9.5, 3.8, 5.6, 0.05, BIG, OFFICE, 2], ['N', 10, 14.2, 3.8, 5.6, 0.05, BIG, OFFICE, 3]],
  boxes: [
    ['E', 5, 17.45, 2.8, 3.6, 0, 1, PALE], ['E', 0, 5, 2.8, 3.55, 0, 0.35, PALE], ['N', -0.99, 15.62, 2.81, 3.59, 0, 0.98, PALE], ['E', 5, 17.45, 2.8, 2.86, 0.98, 1.02, LINE], ['N', -0.99, 15.62, 2.81, 2.86, 0.96, 1, LINE],
    ['E', 8.65, 9.05, -0.8, 2.74, 0, 0.3, PALE], ['E', 0, 0.45, -0.8, 6.2, 0, 0.3, PALE], ['E', 17.05, 17.44, -0.8, 2.74, 0, 0.2, PALE], ['N', 3.8, 4.2, -0.8, 2.74, 0, 0.12, PALE], ['N', 4.7, 5.5, 3.75, 4.35, 0, 0.35, 0xd2d2cc],
  ],
  rails: [['E', 0.5, 6.4, -0.1, 0.95, 3.6, 'bars', IRON], ['E', 9.6, 16.5, -0.1, 0.95, 3.6, 'bars', IRON]],
  boards: [['E', 0.6, 4.9, 3.7, 5.75, 0.08, 'aion', 0.35], ['E', 15, 17.4, 2.9, 3.56, 1.03, 'stratton', 0.3], ['E', 12.4, 17, 0.25, 2.65, 0.06, 'adverts', 0.25], ['N', 0.4, 3.7, 0.25, 2.65, 0.06, 'adverts', 0.25], ['N', 0.3, 3, 2.88, 3.5, 1.01, 'small'],
    ['N', 6.3, 9.4, 0.05, 2.5, 0.06, 'green'], ['N', 10, 14.2, 0.8, 2.5, 0.06, 'grey']],
  pictures: { aion: [430, 205, aion], stratton: [288, 82, stratton], small: [300, 69, small], adverts: [414, 216, adverts], green: [155, 122, roller('#4d6158')], grey: [180, 73, roller('#77766f')] },
  glows: [['E', 2.7, 1.2, 2.6, 3, 1.8, 1], ['E', 14.7, 1.3, 2.6, 3, 1.8, 1]],
  street: [['mulberry', 'E', 8, 2.8, 0.75], ['mulberry', 'E', -3, 2.8, 0.75]],
};

const BEIGE = 0xcfc7b8;
const north = {
  name: 'amalias-daidalou beige', at: AT, seed: 29161, levels: 7, gf: 5.8, fh: 3, back: 1, first: 1, paint: BEIGE, slab: [0.24, 0xd8d2c6], worn: 0.25,
  ring: [[-4, -47.1, 1], [9.1, -38, 1], [7.1, -34.6, 1], [10.5, -32.3, 1], [2.4, -20.5, 0], [-7.9, -27.2, 2], [-11.4, -29.9, 0], [-8.4, -33.9, 0], [-9.4, -38.8, 0]],
  frames: { B: { wall: 0 }, K: { wall: 1 }, C: { wall: 2 }, F: { wall: 3 } },
  flats: { rail: 'bars', iron: 0xd2d0ca, cloth: false },
  storeys: { 1: [[3.89, 'blind']], 2: [[4.17, 'blind']], 3: [[0.6, 'blind'], [7.4, 'flats'], [14.32, 'flats']] },
  plain: [['F', 0, null, -0.8, 5.8, 0, 0xb5ada0, 0.4], ['C', 0, null, -0.8, 5.8, 0, BEIGE, 0.4], ['K', 0, null, -0.8, 5.8, 0, BEIGE, 0.4], ['B', 0, null, -0.8, 5.8, 0, BEIGE, 0.4]],
  panes: [['F', 0.6, 14, 4.75, 5.55, 0.05, BIG, OFFICE, 5]],
  boxes: [['F', 0.5, 14.32, 3.2, 4.7, 0, 0.5, 0xbdb5a7], ['F', 0.5, 14.32, 4.7, 4.78, 0, 0.55, 0xd8d2c6], ['F', 0.3, 13.6, 2.6, 3, 0, 0.35, 0x33383a], ['F', 13.75, 14.3, -0.8, 3.2, 0, 0.3, BEIGE], ['F', 4.15, 4.4, -0.8, 2.6, 0, 0.12, BEIGE], ['C', 0, 4.1, 3.3, 4.3, 0, 0.3, 0xbdb5a7]],
  rails: [['F', 0.1, 9, -0.1, 0.95, 3.6, 'bars', IRON]],
  boards: [['F', 0.2, 4.1, 0.05, 2.55, 0.06, 'beast'], ['F', 4.45, 8.9, 0.05, 2.55, 0.06, 'dusk'], ['F', 9.1, 13.6, 0.05, 2.55, 0.06, 'dusk'], ['C', 0.7, 3.9, 0.05, 2.9, 0.06, 'dusk'], ['C', 0.4, 3.2, 3.45, 4.15, 0.33, 'cards']],
  pictures: { beast: [400, 256, beast], dusk: [360, 204, dusk], cards: [280, 70, cards] },
  street: [['mulberry', 'F', 10.5, 2.8, 0.75]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_28': { 29162: travel, 29160: estate, 29161: north } };
