// Καλλιρρόης 26, the low red motorcycle workshop. Measured on Mapillary 465490811916534, 718874726160249, 345186627617852 and 114913900970195 (November 2021).
// Two photographs crossed put the long front some 4 m behind the wall of the map, turned 34° from the avenue; only the short side with DYNO-TUNING stands in the line of the avenue.
// The front is drawn at nine tenths and the side shorter than it is, because the houses of the map leave no more room.
import { ground, says } from './draw.js';

const AT = [-412, 1083];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const RED = 0xa31317, SILVER = 0xb4b8ba;

const mesh = (g, x, y, w, h, step) => {
  g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = 'rgba(190,196,198,.5)'), (g.lineWidth = 1.1), g.beginPath();
  for (let a = x - h * 2; a < x + w + h * 2; a += step) g.moveTo(a, y), g.lineTo(a + h * 1.6, y + h), g.moveTo(a, y), g.lineTo(a - h * 1.6, y + h);
  g.stroke(), g.restore();
};
const inside = (g, x, y, w, h, seed) => {
  const r = dice(seed), f = g.createLinearGradient(0, y, 0, y + h); f.addColorStop(0, '#0e1112'), f.addColorStop(0.6, '#1b2022'), f.addColorStop(1, '#33383a'), (g.fillStyle = f), g.fillRect(x, y, w, h);
  (g.fillStyle = '#aebbbd'), g.fillRect(x + w * 0.1, y + h * 0.12, w * 0.3, 4), g.fillRect(x + w * 0.55, y + h * 0.18, w * 0.25, 3);
  for (let k = 0; k < 9; k++) (g.fillStyle = ['#4a5254', '#5a1f1c', '#30434d', '#6b675a'][k % 4]), g.fillRect(x + w * 0.9 * r(), y + h * (0.42 + 0.14 * r()), w * 0.08, h * 0.07);
  for (let k = 0; k < 3; k++) {
    const a = x + w * (0.06 + 0.31 * k), b = y + h * 0.84, q = h * 0.085; (g.strokeStyle = '#0b0c0d'), (g.lineWidth = 6);
    for (const c of [q, q * 3.3]) g.beginPath(), g.arc(a + c, b, q, 0, 7), g.stroke();
    (g.fillStyle = ['#16181a', '#8f1d1c', '#20262b'][k]), g.beginPath(), g.moveTo(a + q * 0.6, b - q * 1.7), g.lineTo(a + q * 2.6, b - q * 2.3), g.lineTo(a + q * 3.5, b - q * 0.9), g.lineTo(a + q * 1.6, b - q * 0.3), g.fill();
  }
};
function grille(g, w, h) { ground(g, w, h, '#d5d8d9'), inside(g, 8, 6, w - 16, h - 14, 5), mesh(g, 8, 6, w - 16, h - 14, 15); }
function door(g, w, h) {
  ground(g, w, h, '#a31418'), inside(g, 8, 6, w - 16, h - 14, 11), mesh(g, 8, 6, w - 16, h - 14, 15);
  (g.fillStyle = '#c01a1e'), g.fillRect(0, h * 0.25, w, 11), g.fillRect(w * 0.42, h * 0.25, 13, h), g.fillRect(0, h * 0.25, 10, h), g.fillRect(w - 10, h * 0.25, 10, h), g.fillRect(0, h - 12, w, 12);
}
/** The long sign in two halves, so that neither picture gets too wide. The telephone number on it is left out. */
const sign = (half) => (g, w, h) => {
  g.translate(-half * w, 0); const W = 2 * w; ground(g, W, h, '#bd1a1d');
  (g.fillStyle = '#23262b'), g.beginPath(), g.moveTo(W * 0.8, 0), g.lineTo(W, 0), g.lineTo(W, h), g.lineTo(0, h), g.lineTo(0, h * 0.72), g.lineTo(W * 0.74, h * 0.72), g.fill();
  const lean = (text, x, y, wide, size, col) => (g.save(), g.translate(x, y), g.transform(1, 0, -0.2, 1, 0, 0), says(g, text, 0, 0, wide, 'plain', size, col, 800), g.restore());
  lean('PERVOLARAKIS', W * 0.27, h * 0.38, W * 0.5, h * 0.68, '#f4f2ef'), lean('moto service', W * 0.665, h * 0.4, W * 0.25, h * 0.46, '#f4f2ef');
  says(g, 'ΚΑΛΛΙΡΡΟΗΣ 26   /   www.hyperstore.gr', W * 0.27, h * 0.87, W * 0.46, 'plain', h * 0.19, '#eceae6');
  (g.fillStyle = '#6e7d8c'), g.fillRect(W * 0.9, h * 0.4, W * 0.045, h * 0.16);
};
function dyno(g, w, h) {
  ground(g, w, h, '#b5181c'), says(g, 'DYNO-TUNING', w * 0.36, h * 0.3, w * 0.62, 'plain', h * 0.36, '#f3f0ec', 800);
  says(g, 'ΕΠΑΝΑΠΡΟΓΡΑΜΜΑΤΙΣΜΟΣ ΕΓΚΕΦΑΛΩΝ', w * 0.36, h * 0.6, w * 0.64, 'plain', h * 0.13, '#f0dcd8'), says(g, 'ΚΑΙ AFTER MARKET ΣΥΣΚΕΥΩΝ', w * 0.36, h * 0.79, w * 0.52, 'plain', h * 0.13, '#f0dcd8');
  (g.strokeStyle = '#e9b9b4'), (g.lineWidth = 2), g.strokeRect(w * 0.73, h * 0.16, w * 0.23, h * 0.68), g.beginPath(), g.moveTo(w * 0.75, h * 0.76), g.quadraticCurveTo(w * 0.83, h * 0.25, w * 0.94, h * 0.34), g.stroke();
}
function rider(g, w, h) {
  ground(g, w, h, '#15181a'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#39434a'), f.addColorStop(1, '#14181a'), (g.fillStyle = f), g.fillRect(6, 6, w - 12, h - 12);
  (g.strokeStyle = '#cfd6d8'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.27, h * 0.6), g.quadraticCurveTo(w * 0.4, h * 0.32, w * 0.52, h * 0.38), g.quadraticCurveTo(w * 0.62, h * 0.4, w * 0.74, h * 0.6), g.moveTo(w * 0.4, h * 0.58), g.lineTo(w * 0.52, h * 0.46), g.lineTo(w * 0.61, h * 0.6), g.stroke();
  (g.fillStyle = '#cfd6d8'), g.beginPath(), g.arc(w * 0.55, h * 0.33, h * 0.07, 0, 7), g.fill(), says(g, 'P E R F O R M A N C E', w * 0.5, h * 0.76, w * 0.7, 'plain', h * 0.08, '#c3494a');
}
function number(g, w, h) { ground(g, w, h, '#b3161a'), (g.fillStyle = '#e9e9e4'), g.beginPath(), g.moveTo(w * 0.2, 2), g.lineTo(w * 0.8, 2), g.lineTo(w - 2, h / 2), g.lineTo(w * 0.8, h - 2), g.lineTo(w * 0.2, h - 2), g.lineTo(2, h / 2), g.fill(), says(g, '26', w / 2, h * 0.54, w * 0.6, 'plain', h * 0.62, '#24262a', 800); }
/** The blind wall of the next house: dark shapes of a mural and tall letters at its foot. Only its lower part, since nothing may stand more than 5 m above the shop; the top takes the tone of the wall above so that no edge shows. */
function mural(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#b3a994'), f.addColorStop(0.35, '#c6c3b8'), f.addColorStop(1, '#cfcdc4'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(23);
  for (let k = 0; k < 50; k++) (g.fillStyle = ['rgba(150,146,134,.16)', 'rgba(232,230,222,.3)', 'rgba(120,118,110,.1)'][k % 3]), g.fillRect(w * r(), h * (0.25 + 0.75 * r()), 8 + 60 * r(), 8 + 40 * r());
  const blot = (x, y, a, b, t, col) => ((g.fillStyle = col), g.beginPath(), g.ellipse(w * x, h * y, w * a, h * b, t, 0, 7), g.fill());
  blot(0.56, 0.32, 0.14, 0.09, -0.1, '#45474a'), blot(0.58, 0.29, 0.08, 0.04, -0.15, '#8d8f90'), blot(0.24, 0.3, 0.05, 0.17, 0.3, '#3b3d40'), blot(0.28, 0.5, 0.06, 0.1, 0.5, '#54575a'), blot(0.21, 0.62, 0.03, 0.12, 0.1, '#6d7072');
  g.lineJoin = 'round'; for (const [wide, col] of [[17, '#2b3a3a'], [8, '#a9cfc2']]) {
    (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath();
    for (let k = 0; k < 5; k++) { const x = w * (0.46 + 0.1 * k), y = h * 0.74; g.moveTo(x, y + h * 0.16), g.lineTo(x + w * 0.015, y - h * 0.16), g.quadraticCurveTo(x + w * 0.085, y - h * 0.1, x + w * 0.025, y), g.lineTo(x + w * 0.065, y + h * 0.16); } g.stroke();
  }
}

// The game sets a parapet of brick on a flat roof: the low gf hides it behind the sign and the silver edge, and the smooth boxes over both fronts hide the brick below.
const shop = {
  name: 'kallirois-h7 moto', at: AT, seed: 29392, levels: 1, gf: 3.3, fh: 3, back: 0, first: 9, paint: RED, slab: [0.2, SILVER],
  ring: [[2.2, -2.8, 1], [0.06, -0.46, 1], [-11.3, 2.2, 0], [-13.1, -6.2, 2], [-2.8, -10.9, 0]],
  frames: { D: { wall: 0 }, F: { wall: 1 }, M: { wall: 4, from: [9.49, 0], to: [0, 0] } },
  storeys: {},
  plain: [['F', 0, null, -0.8, 3.3, 0, RED], ['D', 0, null, -0.8, 3.3, 0, RED]],
  boxes: [
    ['F', 0, 11.67, -0.8, 4.2, 0, 0.04, RED], ['D', 0, 3.17, -0.8, 4.2, 0, 0.04, RED],
    ['F', 1.2, 11.67, 2.85, 3.75, 0, 0.35, RED], ['D', 0, 3.17, 2.85, 3.75, 0, 0.35, RED], ['F', 1.1, 11.67, 3.75, 4.28, 0, 0.5, SILVER], ['D', 0, 3.17, 3.75, 4.28, 0, 0.5, SILVER],
    ['F', 4.2, 4.6, -0.8, 2.85, 0, 0.14, RED], ['F', 7.4, 8, -0.8, 2.85, 0, 0.14, RED], ['F', 11.05, 11.66, -0.8, 2.85, 0, 0.14, RED],
  ],
  rounds: [['D', 0, 0, 0.35, 2.85, 3.75, RED], ['D', 0, 0, 0.5, 3.75, 4.28, SILVER]],
  boards: [
    ['F', 1.25, 4.18, 0.05, 2.83, 0.07, 'grille', 0.12], ['F', 4.62, 7.38, 0.05, 2.83, 0.07, 'grille', 0.12], ['F', 8.02, 11.03, 0.02, 2.83, 0.07, 'door', 0.12], ['F', 7.48, 7.92, 2.2, 2.56, 0.17, 'number'],
    ['F', 1.25, 6.43, 2.88, 3.73, 0.38, 'sign a', 0.2], ['F', 6.43, 11.61, 2.88, 3.73, 0.38, 'sign b', 0.2], ['D', 0.15, 3.1, 2.95, 3.68, 0.38, 'dyno', 0.2], ['D', 0.75, 3, 0.4, 2.35, 0.07, 'rider', 0.05],
    ['M', 0.1, 9.3, 4.3, 8.2, 0.06, 'mural'],
  ],
  pictures: { grille: [320, 304, grille], door: [330, 308, door], 'sign a': [620, 102, sign(0)], 'sign b': [620, 102, sign(1)], dyno: [354, 88, dyno], rider: [248, 215, rider], number: [56, 46, number], mural: [552, 234, mural] },
  glows: [['F', 6, 1.2, 3, 3, 2, 0.8]],
  street: [['clear', 'D', -6.5, 2.7, 1.5, 'tree'], ['clear', 'D', 2.5, 5.9, 1.5, 'tree']],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_31': { 29392: shop } };
