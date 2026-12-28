// Βουλιαγμένης with Κέλσου. Measured on Mapillary 502507151455842, 739228313735377, 403232721226826, 5060503847371829, 536665648006622, 3250226751890198 (February 2022), 935901027099978 (April 2022) and 1178119842951741.
// Both corner houses stand on pillars along Βουλιαγμένης, and their shops lie five metres behind, in the line of the step that the map has in Κέλσου: hence the inner frames.
// The photographs disagree by up to five metres on where they were taken: widths along Βουλιαγμένης are shared out by the count of the pillars.
import { BIG, DOOR, OFFICE, SMALL, ground, says } from './draw.js';

const AT = [-93, 1369];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const column = (front, a, z, gf, fh, n) => Array.from({ length: n }, (_, k) => [front, a, z, gf + fh * k + 0.9, gf + fh * k + 2.45, 0.04, 'vk-blind']);
const bands = (front, a, z, gf, fh, n, col) => Array.from({ length: n }, (_, k) => [front, a, z, gf + fh * k - 0.12, gf + fh * k + 0.12, 0, 0.07, col]);

const NAVY = '#1d2a6b';
function figure(g, x, y, s) {
  (g.fillStyle = '#eceff2'); for (const [a, b, r] of [[0, 0.3, 0.3], [0, 0, 0.36], [0, -0.42, 0.22], [-0.42, -0.1, 0.13], [-0.52, -0.36, 0.11], [0.42, 0.12, 0.13]]) g.beginPath(), g.ellipse(x + a * s, y + b * s, r * s, r * s * 0.8, 0, 0, 7), g.fill();
  (g.strokeStyle = '#6d7690'), (g.lineWidth = 1.5); for (const b of [0.12, 0.3, -0.08]) g.beginPath(), g.moveTo(x - 0.3 * s, y + b * s), g.lineTo(x + 0.3 * s, y + b * s), g.stroke();
}
function tyres(g, w, h) {
  const m = w / 6.3; ground(g, w, h, '#8d9193'), (g.fillStyle = '#5f6467'), g.fillRect(0, h * 0.79, w, h * 0.21);
  (g.fillStyle = NAVY), g.fillRect(0.12 * m, h * 0.2, 3.55 * m, h * 0.46), g.fillRect(3.78 * m, h * 0.2, 2.35 * m, h * 0.46);
  figure(g, 0.55 * m, h * 0.42, h * 0.32), says(g, 'MICHELIN', 2.3 * m, h * 0.42, 2.6 * m, 'plain', h * 0.31, '#f2f4f6', 800), (g.fillStyle = '#e3c53a'), g.fillRect(1 * m, h * 0.6, 2.55 * m, 3);
  says(g, 'ΕΛΑΣΤΙΚΑ', 4.95 * m, h * 0.44, 2.1 * m, 'plain', h * 0.27, '#f2f4f6', 800);
  says(g, 'ΕΜΠΟΡΙΑ - ΕΠΙΣΚΕΥΗ', 1.75 * m, h * 0.9, 2.7 * m, 'plain', h * 0.13, '#eef0f0'), says(g, 'ΕΛΑΣΤΙΚΩΝ - ΖΑΝΤΩΝ', 4.85 * m, h * 0.9, 2.5 * m, 'plain', h * 0.13, '#eef0f0');
}
function side(g, w, h) {
  ground(g, w, h, '#8d9193'), (g.fillStyle = '#5f6467'), g.fillRect(0, h * 0.79, w, h * 0.21), (g.fillStyle = NAVY), g.fillRect(w * 0.06, h * 0.08, w * 0.88, h * 0.62);
  figure(g, w * 0.17, h * 0.27, h * 0.28), says(g, 'MICHELIN', w * 0.6, h * 0.24, w * 0.62, 'plain', h * 0.21, '#f2f4f6', 800), (g.fillStyle = '#e3c53a'), g.fillRect(w * 0.1, h * 0.38, w * 0.8, 3);
  says(g, 'ΕΛΑΣΤΙΚΑ', w * 0.5, h * 0.54, w * 0.6, 'plain', h * 0.18, '#f2f4f6', 800), says(g, 'ΕΜΠΟΡΙΑ - ΕΠΙΣΚΕΥΗ ΕΛΑΣΤΙΚΩΝ', w * 0.5, h * 0.9, w * 0.92, 'plain', h * 0.12, '#eef0f0');
}
function grille(g, w, h) {
  ground(g, w, h, '#23408c'); const n = 3, b = w / n;
  for (let k = 0; k < n; k++) (g.fillStyle = '#14181d'), g.fillRect(k * b + 7, 8, b - 14, h * 0.8), (g.fillStyle = '#d9dcd8'), k && g.fillRect(k * b + b * 0.35, h * 0.36, b * 0.24, h * 0.11);
  (g.strokeStyle = '#d2bd2c'), (g.lineWidth = 4), g.strokeRect(12, 14, w - 24, h * 0.75);
  (g.strokeStyle = 'rgba(120,135,160,.45)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 10) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke();
}
function high(g, w, h) { ground(g, w, h, '#d5d6d0'); (g.fillStyle = '#4d5a5c'); for (let x = 0; x < 6; x++) for (let y = 0; y < 3; y++) g.fillRect(4 + (x * (w - 4)) / 6, 4 + (y * (h - 4)) / 3, w / 6 - 5, h / 3 - 5); }
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const blind = (g, w, h) => { ground(g, w, h, '#cfc8ba'), (g.fillStyle = '#694a3f'), g.fillRect(6, 6, w - 12, h - 14), (g.fillStyle = '#4e352d'); for (let y = 10; y < h - 10; y += 5) g.fillRect(6, y, w - 12, 1.5); };
const scrawl = (cols, n, seed) => (g, w, h) => { const r = dice(seed); for (let k = 0; k < n; k++) { (g.strokeStyle = cols[k % cols.length]), (g.lineWidth = 2 + 2 * r()), g.beginPath(); let x = w * r() * 0.8, y = h * (0.2 + 0.6 * r()); g.moveTo(x, y); for (let j = 0; j < 5; j++) (x += w * 0.06), g.lineTo(x, y + (r() - 0.5) * h * 0.3); g.stroke(); } };

const PILLAR = 0xc4cbca, TAN = 0xa3978a, GREEN = 0x1f9a80;
const michelin = {
  name: 'vouliagmenis-kelsou tyres', at: AT, seed: 14651, levels: 5, gf: 4.3, fh: 3.05, back: 1, first: 1, sun: true, paint: TAN, slab: [0.24, 0x1f8f78],
  flats: { rail: 'glass', iron: 0xa9cfc4, cloth: 0xc9cbc5, stripes: false },
  ring: [[15.4, -20.6, 2], [16.2, -18.3, 2], [20.6, -19.9, 0], [23.6, -11.3, 1], [13.6, -8, 1], [12.6, -11, 1], [7.9, -9.4, 1], [5.3, -17, 0]],
  frames: { K: { wall: 3 }, F: { wall: 4 }, C: { wall: 5 }, B: { wall: 6 }, A: { wall: 6, from: [0, -4.98], to: [11.2, -4.98] } },
  storeys: { 3: [[3.4, 'blind'], [10.52, 'flats']], 4: [[3.17, 'flats', { tint: GREEN }]], 5: [[4.98, 'flats', { tint: GREEN }]], 6: [[3.1, 'blind'], [8.03, 'flats', { tint: GREEN }]] },
  plain: [['K', 0, null, -0.8, 4.3, 0, 0x8d8a83, 0.4], ['F', 0, null, -0.8, 4.3, 0, PILLAR], ['A', 0, 8.03, -0.8, 4.3, 0, 0xb7cacb]],
  panes: [['A', 1.5, 3.3, 0, 2.5, 0.05, DOOR], ['A', 1.5, 3.3, 2.75, 3.7, 0.05, BIG, 0]],
  boxes: [
    ...[[0.2, 0.8], [3.8, 4.4], [7.43, 8.03]].map(([a, z]) => ['B', a, z, -0.8, 4.3, -0.6, 0, PILLAR]),
    ['A', 1.2, 1.48, -0.8, 2.75, 0, 0.14, 0x8c8271], ['A', 3.32, 3.6, -0.8, 2.75, 0, 0.14, 0x8c8271], ['A', 1.1, 3.7, 2.52, 2.73, 0, 0.22, 0x8c8271],
    ...bands('B', 0, 3.1, 4.3, 3.05, 4, 0xc9c1b4), ...bands('K', 0, 3.4, 4.3, 3.05, 4, 0xc9c1b4),
  ],
  floors: [['B', [[0, 0], [8.03, 0], [8.03, -5], [0, -5]], 4.28, false, 0xaab3b0]],
  rounds: [['K', 0.45, 0.5, 0.34, -0.3, 1.25, 0x1b1c1d]],
  boards: [...column('B', 0.8, 2.3, 4.3, 3.05, 4), ...column('K', 0.9, 2.5, 4.3, 3.05, 4), ['A', 4.85, 11.15, 2.5, 3.95, 0.12, 'vk-tyres', 0.15], ['A', 4.95, 7.5, 0, 2.48, 0.06, 'vk-grille', 0.05], ['A', 8.25, 10.55, 0, 2.48, 0.06, 'vk-grille', 0.05],
    ['K', 0.02, 3.1, 2.5, 3.95, 0.12, 'vk-side', 0.15], ['K', 0.9, 2.7, 0.3, 2.45, 0.06, 'vk-grille', 0.05], ['K', 3.5, 5.1, 2.3, 3.7, 0.05, 'vk-high'], ['K', 5.5, 7.1, 2.3, 3.7, 0.05, 'vk-high']],
  pictures: { 'vk-tyres': [690, 159, tyres], 'vk-side': [339, 160, side], 'vk-grille': [255, 248, grille], 'vk-high': [128, 112, high], 'vk-blind': [110, 112, blind] },
  glows: [['A', 8, 1.4, 4, 3, 2, 0.9]],
  street: [['clear', 'B', 3.9, 4.6, 1.5, 'tree'], ['bollard', 'K', 1.6, 1.1]],
};

const ASH = 0xc2c5c2, SALMON = 0xc28c76;
const scribble = (g, w, h) => { ground(g, w, h, '#b7bdba'), scrawl(['#22262a', '#7d2a33', '#22262a'], 7, 23)(g, w, h); };
const white = {
  name: 'vouliagmenis-kelsou white', at: AT, seed: 14652, levels: 5, gf: 4.3, fh: 3.05, back: 1, first: 1, sun: true, paint: ASH, slab: [0.22, 0xd3d5d2],
  flats: { rail: 'bars', iron: 0xd0d4d3, cloth: 0x2c6e64, stripes: false },
  ring: [[15.9, -29.9, 0], [16.5, -28.1, 2], [12.4, -26.7, 2], [13, -24.8, 2], [15.3, -25.6, 2], [16.8, -21.1, 0], [5.3, -17, 1], [2.5, -25.4, 2]],
  frames: { B: { wall: 6 }, A: { wall: 6, from: [0, -4.98], to: [8.85, -4.98] }, end: { wall: 6, from: [0, 0], to: [0, -4.98] } },
  // The garage next door is one storey high: its neighbour's bare wall is seen from the whole avenue.
  storeys: { 6: [[7.3, 'flats'], [8.85, 'blind']], 7: [[14.13, 'blind', { tint: SALMON }]] },
  plain: [['A', 0, null, -0.8, 4.3, 0, 0x9fa9a8], ['end', 0, null, -0.8, 4.3, 0, 0xb7bdba]],
  panes: [['A', 0.9, 3.1, 0, 2.6, 0.05, DOOR], ['A', 0.9, 3.1, 2.75, 3.7, 0.05, BIG, 0], ['A', 6.7, 8.5, 0, 3, 0.05, BIG, OFFICE]],
  boxes: [[0, 0.4], [2.6, 3.1], [6, 6.5]].map(([a, z]) => ['B', a, z, -0.8, 4.3, -0.55, 0, PILLAR]),
  floors: [['B', [[0, 0], [8.85, 0], [8.85, -5], [0, -5]], 4.28, false, 0xa4acaa]],
  boards: [['A', 3.7, 6.1, 0, 3, 0.06, 'vk-roller'], ['B', 2.64, 3.06, 0.4, 2.1, 0.03, 'vk-scribble'], ['B', 6.04, 6.46, 0.4, 2.1, 0.03, 'vk-scribble']],
  pictures: { 'vk-roller': [150, 180, roller('#4a4d4e', '#303334')], 'vk-scribble': [90, 170, scribble] },
  street: [['clear', 'B', 12.8, 4.6, 1.5, 'tree'], ['mulberry', 'B', 7.3, 4.3, 0.7]],
};

function doors(g, w, h) {
  const m = w / 9.6; ground(g, w, h, '#4b3531'), (g.fillStyle = '#35241f'), g.fillRect(1.5 * m, 0, 4, h), g.fillRect(4.75 * m, 0, 4, h);
  for (const x of [0, 1.65]) for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) (g.fillStyle = '#1d2329'), g.fillRect((x + 0.05 + i * (x ? 0.55 : 0.29)) * m, h * (0.13 + 0.11 * j), (x ? 0.5 : 0.25) * m, h * 0.095);
  // Graffiti as bulging shapes without letters.
  const blob = (x, y, a, b, col, turn) => { g.beginPath(), g.ellipse(x * m, h * y, a * m, h * b, turn, 0, 7), (g.fillStyle = col), g.fill(), (g.strokeStyle = '#14161a'), (g.lineWidth = 5), g.stroke(); };
  blob(0.35, 0.68, 0.5, 0.19, '#6f63c4', 0.2), blob(1.15, 0.66, 0.45, 0.17, '#1f6fae', -0.3), blob(1.95, 0.66, 0.5, 0.18, '#1f6fae', 0.4), blob(2.85, 0.68, 0.55, 0.19, '#c2664c', -0.15);
  (g.strokeStyle = '#cfe0e6'), (g.lineWidth = 3), g.beginPath(), g.moveTo(0, h * 0.62), g.bezierCurveTo(1 * m, h * 0.8, 2 * m, h * 0.55, 3.3 * m, h * 0.75), g.stroke();
  g.save(), g.translate(3.5 * m, h * 0.4), scrawl(['#5a49a8', '#c9c4bd', '#b9702f'], 6, 5)(g, 1.1 * m, h * 0.5), g.restore();
  (g.fillStyle = '#b84a45'), g.fillRect(4.85 * m, 0, w, h), (g.fillStyle = '#1fa79a'), g.fillRect(4.85 * m, h * 0.36, w, h * 0.64); for (let k = 0; k < 12; k++) g.beginPath(), g.arc((4.95 + 0.42 * k) * m, h * 0.37, 0.24 * m, 0, 7), g.fill();
  for (let k = 0; k < 5; k++) blob(5.4 + 0.85 * k, 0.72, 0.52, 0.28, '#a9adb4', k % 2 ? 0.2 : -0.2);
}
function bodywork(g, w, h) {
  ground(g, w, h, '#aeb6b6'); says(g, 'ΦΑΝΟΠΟΙΪΑ & ΒΑΦΕΣ ΑΥΤΟΚΙΝΗΤΩΝ', w * 0.27, h * 0.27, w * 0.5, 'slab', h * 0.27, '#9c4b55'), says(g, 'ΚΑΛΥΜΠΡΑ - ARGON', w * 0.25, h * 0.68, w * 0.36, 'slab', h * 0.27, '#2c4a7c');
  says(g, 'ΑΥΤΟΚΙΝΗΤΩΝ', w * 0.8, h * 0.27, w * 0.26, 'slab', h * 0.25, '#5c6b86'), says(g, 'BMW', w * 0.68, h * 0.72, w * 0.1, 'slab', h * 0.25, '#2c4a7c');
}
function svk(g, w, h) { ground(g, w, h, '#5d666b'); (g.fillStyle = '#4b5358'); for (let x = 0; x < w; x += 13) g.fillRect(x, 0, 3, h); (g.fillStyle = '#20262a'), g.fillRect(w * 0.05, h * 0.45, w * 0.09, h * 0.42), says(g, 'SVK', w * 0.5, h * 0.38, w * 0.32, 'plain', h * 0.52, '#eceeee', 800), (g.fillStyle = '#c9cdce'), g.fillRect(w * 0.34, h * 0.72, w * 0.32, h * 0.14), says(g, 'auto repair center', w * 0.5, h * 0.795, w * 0.3, 'plain', h * 0.12, '#4c4550'); }
const garage = {
  name: 'vouliagmenis-kelsou garage', at: AT, seed: 14653, levels: 1, gf: 6, fh: 3, back: 0, first: 1, sun: false, paint: 0x6b7276, slab: [0.2, 0x6b7276],
  ring: [[12.5, -39.7, 0], [15.9, -29.9, 0], [2.5, -25.4, 1], [-0.7, -35.2, 0]],
  frames: { B: { wall: 2 } },
  storeys: {},
  plain: [['B', 0, null, -0.8, 6, 0, 0x7b7f80]],
  panes: [],
  boxes: [['B', 9.7, 10.25, -0.8, 6, 0, 0.12, 0xb9c1c0]],
  boards: [['B', 0.05, 9.65, 0, 3.4, 0.06, 'vk-doors'], ['B', 0.05, 9.65, 3.4, 4.5, 0.16, 'vk-bodywork'], ['B', 0.05, 9.65, 4.5, 6, 0.2, 'vk-svk', 0.1]],
  pictures: { 'vk-doors': [690, 244, doors], 'vk-bodywork': [690, 79, bodywork], 'vk-svk': [600, 94, svk] },
  street: [['clear', 'B', 4.2, 3.8, 1.5, 'tree']],
};

const BLUE = 0x5a6b82;
function car(g, x, y, s) {
  (g.fillStyle = '#3f8fc4'), g.beginPath(), g.moveTo(x, y), g.lineTo(x + 0.05 * s, y - 0.3 * s), g.quadraticCurveTo(x + 0.3 * s, y - 0.62 * s, x + 0.62 * s, y - 0.5 * s), g.lineTo(x + 0.86 * s, y - 0.28 * s), g.lineTo(x + s, y - 0.2 * s), g.lineTo(x + s, y), g.fill();
  (g.fillStyle = '#15202a'), g.beginPath(), g.moveTo(x + 0.15 * s, y - 0.3 * s), g.lineTo(x + 0.3 * s, y - 0.48 * s), g.lineTo(x + 0.58 * s, y - 0.44 * s), g.lineTo(x + 0.76 * s, y - 0.28 * s), g.fill();
  for (const a of [0.2, 0.78]) (g.fillStyle = '#101214'), g.beginPath(), g.arc(x + a * s, y, 0.13 * s, 0, 7), g.fill(), (g.fillStyle = '#c9ced2'), g.beginPath(), g.arc(x + a * s, y, 0.07 * s, 0, 7), g.fill();
}
const ringed = (g, x, y, r) => { (g.lineWidth = r * 0.5), (g.strokeStyle = '#c8ced3'), g.beginPath(), g.arc(x, y, r, 0.6, 5.7), g.stroke(), (g.fillStyle = '#e0b62d'), g.beginPath(), g.moveTo(x + r * 0.5, y - r * 0.7), g.lineTo(x + r * 1.5, y), g.lineTo(x + r * 0.5, y + r * 0.7), g.fill(); };
function smart(g, w, h) {
  ground(g, w, h, '#10141d'); const f = g.createLinearGradient(w * 0.45, 0, w, 0); f.addColorStop(0, '#10141d'), f.addColorStop(0.5, '#1b3a78'), f.addColorStop(1, '#10141d'), (g.fillStyle = f), g.fillRect(w * 0.45, 0, w * 0.55, h);
  car(g, w * 0.02, h * 0.8, w * 0.13), says(g, 'duni', w * 0.36, h * 0.5, w * 0.14, 'plain', h * 0.5, '#f0f2f4', 500), ringed(g, w * 0.47, h * 0.52, h * 0.2);
  says(g, 'smart', w * 0.59, h * 0.5, w * 0.16, 'plain', h * 0.46, '#f0f2f4'), says(g, 'center', w * 0.76, h * 0.5, w * 0.17, 'plain', h * 0.46, '#cdd4db', 400);
}
const poster = (kind) => (g, w, h) => {
  ground(g, w, h, '#1f3c6c'), (g.fillStyle = '#16294c'), g.fillRect(0, h * 0.7, w, h * 0.3);
  if (kind === 0) says(g, 'DUNI SERVICE', w * 0.36, h * 0.24, w * 0.62, 'plain', h * 0.2, '#e9edf2'), (g.fillStyle = '#e4e8ea'), g.beginPath(), g.ellipse(w * 0.8, h * 0.62, w * 0.13, h * 0.26, 0, 0, 7), g.fill(), (g.fillStyle = '#1b2430'), g.fillRect(w * 0.71, h * 0.5, w * 0.18, h * 0.14);
  if (kind === 1) { says(g, 'DUNI CAR CENTER', w * 0.42, h * 0.18, w * 0.74, 'plain', h * 0.18, '#e08a4a'), (g.fillStyle = '#b9c6d8'); for (let k = 0; k < 5; k++) g.fillRect(w * 0.05, h * (0.34 + 0.1 * k), w * (0.22 + 0.04 * (k % 3)), 3); (g.fillStyle = '#8c3b35'), g.beginPath(), g.ellipse(w * 0.74, h * 0.6, w * 0.17, h * 0.2, 0, 0, 7), g.fill(); }
  if (kind === 2) says(g, 'DUNI CAR CENTER', w * 0.55, h * 0.17, w * 0.8, 'plain', h * 0.17, '#e9edf2'), car(g, w * 0.04, h * 0.8, w * 0.34), ringed(g, w * 0.52, h * 0.56, h * 0.12), says(g, 'smart', w * 0.77, h * 0.56, w * 0.34, 'plain', h * 0.3, '#f0f2f4');
  (g.fillStyle = '#c4c8c8'), g.fillRect(w / 2 - 2, 0, 4, h), g.fillRect(0, 0, w, 3), g.fillRect(0, h - 3, w, 3);
};
function gate(g, w, h) { ground(g, w, h, '#4c5561'), (g.strokeStyle = '#8b939c'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -h; x < w; x += 12) g.moveTo(x, 0), g.lineTo(x + h * 0.6, h * 0.6), g.moveTo(x + h * 0.6, 0), g.lineTo(x, h * 0.6); g.stroke(), (g.fillStyle = '#3f4854'), g.fillRect(0, h * 0.6, w, h * 0.4), (g.fillStyle = '#6c7683'); for (let k = 0; k <= 4; k++) g.fillRect((k * (w - 5)) / 4, 0, 5, h); }
const words = (text, back, col) => (g, w, h) => { ground(g, w, h, back), says(g, text, w / 2, h / 2, w * 0.9, 'plain', h * 0.6, col); };

const SAND = 0xa8957c, GREY = 0x92959a, CEMENT = 0xc3c0b8;
const PIERS = [0, 3.37, 6.74, 10.11, 13.48, 16.85];
const smartHouse = {
  name: 'vouliagmenis-kelsou smart', at: AT, seed: 14639, levels: 5, gf: 4.4, fh: 3.05, back: 0, first: 1, sun: true, paint: SAND, slab: [0.3, CEMENT],
  flats: { rail: 'bars', iron: 0xdedcd5, cloth: 0x2b6e54, stripes: false },
  ring: [[17.4, 1.2, 1], [16.4, -1.9, 1], [25.7, -4.9, 0], [32.1, 14.8, 0], [18, 19.4, 1], [12.2, 3, 1]],
  frames: { F: { wall: 0 }, K: { wall: 1 }, B: { wall: 4 }, C: { wall: 5 }, A: { wall: 4, from: [-3.25, -5.5], to: [17.39, -5.5] }, end: { wall: 4, from: [17.39, -5.5], to: [17.39, 0] } },
  storeys: { 0: [[3.26, 'blind']], 1: [[3.9, 'blind', { tint: 0xb3afa8 }], [9.77, 'flats', { tint: 0xa3937c }]], 4: [[13.9, 'flats', { tint: 0xb39468 }], [17.39, 'blind', { tint: 0xb3afa8 }]], 5: [[1.9, 'blind'], [5.5, 'blind', { tint: GREY }]] },
  plain: [['F', 0, null, -0.8, 4.4, 0, BLUE], ['K', 0, null, -0.8, 2.85, 0, BLUE], ['K', 0, null, 2.85, 4.4, 0, 0xc6c4bd], ['A', 3.25, 8.4, -0.8, 4.4, 0, BLUE], ['A', 8.4, null, -0.8, 4.4, 0, 0xaaa79e], ['end', 0, null, -0.8, 4.4, 0, 0xc6c4bd]],
  panes: [['K', 3.6, 6.2, 0.1, 2.5, 0.05, BIG, SMALL], ['K', 6.7, 9.3, 0.1, 2.5, 0.05, BIG, SMALL], ['A', 0.5, 2.7, 0.1, 2.6, 0.05, BIG, SMALL], ['A', 3.3, 5, 0, 2.6, 0.05, DOOR], ['A', 5.5, 7.9, 0.1, 2.6, 0.05, BIG, OFFICE], ['A', 9, 11, 0, 2.6, 0.05, DOOR], ['A', 11.6, 14.6, 0.1, 2.9, 0.05, BIG, 0]],
  boxes: [
    ...PIERS.map((u) => ['B', u, u + 0.52, -0.8, 4.4, -0.52, 0, 0xcfcfc9]), ...PIERS.map((u) => ['B', u - 0.0, u + 0.54, -0.8, 0.35, -0.54, 0.02, 0x8f9496]),
    ...bands('F', 0, 3.26, 4.4, 3.05, 5, CEMENT), ...bands('C', 0, 5.5, 4.4, 3.05, 5, CEMENT), ...bands('K', 0, 3.9, 4.4, 3.05, 5, CEMENT), ...bands('B', 13.9, 17.39, 4.4, 3.05, 5, CEMENT),
    ['K', 0, 9.77, 2.62, 2.85, 0, 0.1, 0x66788f],
  ],
  floors: [['B', [[0, 0], [17.39, 0], [17.39, -5.5], [0, -5.5]], 4.38, false, 0xb4b5b1]],
  cloths: [['B', 0.4, 6.8, 10.3, 1.5, 0.9, 0x2b6e54], ['B', 7, 13.5, 10.3, 1.5, 0.8, 0x2f7459], ['B', 0.4, 6.8, 13.35, 1.5, 0.7, 0x2b6e54], ['B', 7, 13.5, 16.4, 1.5, 0.8, 0x2b6e54], ['K', 4.2, 9.4, 7.25, 1.5, 0.9, 0x2a7d68]],
  boards: [...column('C', 0.2, 1.7, 4.4, 3.05, 4), ...column('K', 1.4, 2.9, 4.4, 3.05, 4), ...column('B', 14.9, 16.4, 4.4, 3.05, 4), ['A', 0.02, 8.6, 2.62, 3.85, 0.16, 'vk-smart', 0.35], ['K', 0.35, 3.1, 0, 2.55, 0.05, 'vk-gate'], ['K', 0.35, 3.1, 3, 4.05, 0.05, 'vk-service', 0.08], ['K', 3.55, 6.25, 3, 4.05, 0.05, 'vk-carcenter', 0.08], ['K', 6.65, 9.35, 3, 4.05, 0.05, 'vk-smart2', 0.08],
    ['A', 15.4, 18.2, 0, 2.9, 0.06, 'vk-shut'], ['A', 9, 11, 2.8, 3.8, 0.05, 'vk-high'], ['B', 0.03, 0.5, 2.5, 2.8, 0.03, 'vk-street'], ['B', 3.42, 3.84, 2.1, 2.5, 0.03, 'vk-65']],
  pictures: { 'vk-smart': [690, 99, smart], 'vk-gate': [220, 204, gate], 'vk-service': [275, 105, poster(0)], 'vk-carcenter': [270, 105, poster(1)], 'vk-smart2': [270, 105, poster(2)], 'vk-shut': [150, 160, roller('#6e6d68', '#4c4b47')], 'vk-high': [128, 112, high], 'vk-blind': [110, 112, blind], 'vk-street': [94, 60, words('ΚΕΛΣΟΥ', '#1c3f94', '#f0f2f4')], 'vk-65': [50, 48, words('65', '#cfcfc9', '#a5382f')] },
  glows: [['A', 2, 1.4, 3.4, 3, 2, 1], ['K', 6.5, 1.2, 3, 4, 2, 0.8]],
  // The park across the avenue is a dark wall of pines and cypresses, not a lawn.
  street: [['clear', 'B', 2.7, 5.8, 1.5, 'tree'], ['mulberry', 'B', 8.5, 5.6, 0.65], ['mulberry', 'B', 14.2, 5.6, 0.65], ...[-0.7, 1.4, 3.7, 5.9].map((u) => ['bollard', 'B', u, 5.9]),
...[-16, -9, -2, 14, 20, 26, 33].map((u, k) => ['pine', 'B', u, 27 + (k % 2) * 1.5, 1.25]), ...[-12, -5, 17, 23, 29, 37].map((u, k) => ['cypress', 'B', u, 25.5 + (k % 2), 1.1]),
    ...[-14, -7, 13, 18, 24, 31].map((u) => ['thicket', 'B', u, 23.6, 0.5]), ['bush', 'B', 3, 29.5, 1.2], ['bush', 'B', 12, 29.5, 1.2]],
};

const CREAM = 0xd9d0bb, PEACH = 0xd3a78c;
function ramp(g, w, h) { ground(g, w, h, '#8f8773'); const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#a89e87'), f.addColorStop(1, '#4b463d'), (g.fillStyle = f), g.fillRect(0, 0, w * 0.45, h), (g.fillStyle = '#26231f'), g.fillRect(w * 0.45, h * 0.12, w * 0.55, h * 0.66), (g.fillStyle = '#4a2a1f'), g.fillRect(w * 0.52, h * 0.18, w * 0.1, h * 0.6), (g.fillStyle = '#4d4b47'), g.fillRect(w * 0.7, h * 0.16, w * 0.26, h * 0.6), (g.fillStyle = '#77736b'), g.beginPath(), g.moveTo(0, h), g.lineTo(w * 0.45, h * 0.78), g.lineTo(w, h * 0.78), g.lineTo(w, h), g.fill(); }
function yard(g, w, h) { ground(g, w, h, '#a58c67'), (g.fillStyle = '#c9c5ba'), g.beginPath(), g.moveTo(w * 0.25, h), g.lineTo(w * 0.62, h * 0.2), g.lineTo(w, h * 0.12), g.lineTo(w, h), g.fill(), (g.fillStyle = '#4b4a46'); for (let x = 4; x < w; x += 15) g.fillRect(x, h * 0.18, 3, h * 0.82); g.fillRect(0, h * 0.3, w, 3), g.fillRect(0, h * 0.92, w, 3); }
const cream = {
  name: 'vouliagmenis-kelsou cream', at: AT, seed: 14638, levels: 5, gf: 2.95, fh: 3, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.4, PEACH],
  flats: { rail: 'bars', iron: 0x5c5f5e, cloth: 0xc9bda6, stripes: false },
  ring: [[25.7, -4.9, 1], [35.9, -8.2, 0], [40.4, 5.7, 2], [35.8, 7.1, 2], [37.7, 13, 2], [32.1, 14.8, 0]],
  frames: { K: { wall: 0 } },
  storeys: { 0: [[0.5, 'blind'], [5.4, 'flats'], [10.2, 'flats'], [10.72, 'blind']] },
  plain: [['K', 0, null, -0.8, 2.95, 0, CREAM]],
  panes: [],
  boxes: [],
  boards: [['K', 1, 5.2, 0.95, 2.6, 0.04, 'vk-yard'], ['K', 5.6, 10.1, 0, 2.6, 0.04, 'vk-ramp']],
  pictures: { 'vk-yard': [300, 118, yard], 'vk-ramp': [315, 182, ramp] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_32': { 14651: michelin, 14652: white, 14653: garage, 14639: smartHouse, 14638: cream } };
