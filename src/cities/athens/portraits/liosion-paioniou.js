// Λιοσίων with Παιωνίου. Measured on Mapillary 475555237631106, 1073619703575637, 762132491737698, 976378359677843, 326883346269283, 257078049971942, 1586967735037188, 1723571571317935, 246901657569154 and 403227941697036 (February 2022), 1130129494435991 (April 2022).
// The cameras on Λιοσίων stand two to four metres further west than the photos say: heights and widths are after that. See src/world/portrait.js for what the numbers are.
import { DOOR, ground, plate, says } from './draw.js';

const AT = [-1044, -1997];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Letters like balloons that say nothing. */
function balloons(g, w, h, fill, line, seed, n = 5) {
  const r = dice(seed), step = w / (n + 0.6);
  g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    const x = step * (k + 0.75), y = h * (0.5 + 0.08 * (r() - 0.5)), a = step * (0.62 + 0.14 * r()), b = h * (0.36 + 0.08 * r());
    g.beginPath(), g.moveTo(x - a, y + b * (r() - 0.5));
    for (let q = 1; q <= 7; q++) { const t = Math.PI + (q * 2 * Math.PI) / 7, u = t - Math.PI / 7, s = 0.85 + 0.35 * r(); g.quadraticCurveTo(x + a * 1.25 * Math.cos(u), y + b * 1.25 * Math.sin(u), x + a * s * Math.cos(t), y + b * s * Math.sin(t)); }
    g.closePath(), (g.fillStyle = fill), g.fill(), (g.strokeStyle = line), (g.lineWidth = Math.max(3, h * 0.035)), g.stroke();
    g.beginPath(), g.moveTo(x - a * 0.3, y - b * 0.4 * r()), g.quadraticCurveTo(x + a * 0.4, y, x - a * 0.1 * r(), y + b * 0.5), g.stroke();
  }
}
const scrawl = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = Math.max(2, h * 0.09)), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - 0.5)) / 8, y + h * (1.5 * r() - 0.25), x + (w * k) / 8, y + h * r()); g.stroke(); };
/** Words nobody could read on the photo. */
const strokes = (g, x, y, w, h, col, seed) => { const r = dice(seed); g.fillStyle = col; for (let q = x; q < x + w - 4; ) { const a = Math.min(x + w - q, h * (1 + 3 * r())); g.fillRect(q, y, a, h * 0.7), (q += a + h * 0.5); } };
const slats = (col, dark, step = 7) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = dark); for (let y = 2; y < h; y += step) g.fillRect(0, y, w, 1.6); };
const mesh = (g, x, y, w, h, col = 'rgba(190,190,186,.55)') => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.3), g.beginPath(); for (let k = -h; k < w; k += 10) g.moveTo(x + k, y), g.lineTo(x + k + h, y + h), g.moveTo(x + k + h, y), g.lineTo(x + k, y + h); g.stroke(), g.restore(); };
/** A window with its roller shutter most of the way down. */
const shutter = (col, dark, frame) => (g, w, h) => { ground(g, w, h, frame), (g.fillStyle = '#1e2224'), g.fillRect(6, 6, w - 12, h - 10), (g.fillStyle = col), g.fillRect(8, 6, w - 16, h * 0.74), (g.fillStyle = dark); for (let y = 10; y < h * 0.76; y += 6) g.fillRect(8, y, w - 16, 1.5); g.fillRect(w / 2 - 2, h * 0.78, 4, h * 0.2); };

/* South-west: white, its balconies bent round the corner, papers for cars and drivers under them */
const PLASTER = 0xe4e1d8, LIME = 0x9fc52e;
function glassFit(g, w, h) {
  ground(g, w, h, '#eef0ee');
  (g.fillStyle = '#27316b'), g.beginPath(), g.moveTo(w * 0.62, 0), g.quadraticCurveTo(w * 0.68, h * 0.8, w * 0.88, h), g.lineTo(w, h), g.lineTo(w, 0), g.fill();
  says(g, 'Glass', w * 0.17, h * 0.46, w * 0.27, 'plain', h * 0.66, '#4a4d50', 500), says(g, 'Fit', w * 0.375, h * 0.46, w * 0.13, 'plain', h * 0.66, '#8dbb2b', 700);
  (g.fillStyle = '#2f62a8'), g.fillRect(w * 0.48, h * 0.24, w * 0.075, h * 0.4), (g.fillStyle = '#f3f5f7'); for (const k of [1, 3, 5, 7]) g.fillRect(w * 0.48, h * (0.24 + 0.0444 * k), w * 0.075, h * 0.044); (g.fillStyle = '#2f62a8'), g.fillRect(w * 0.48, h * 0.24, w * 0.028, h * 0.22), (g.fillStyle = '#f3f5f7'), g.fillRect(w * 0.491, h * 0.24, w * 0.006, h * 0.22), g.fillRect(w * 0.48, h * 0.33, w * 0.028, h * 0.04);
  strokes(g, w * 0.03, h * 0.86, w * 0.53, h * 0.06, '#5c5f62', 3), strokes(g, w * 0.76, h * 0.2, w * 0.2, h * 0.11, '#e9ecf2', 5), strokes(g, w * 0.8, h * 0.42, w * 0.16, h * 0.11, '#e9ecf2', 6), strokes(g, w * 0.8, h * 0.68, w * 0.17, h * 0.13, '#b9d24a', 8);
}
// ΜΕΒΡΑΝΕΣ without its second Μ is how the shop itself spells it.
const films = (g, w, h) => { ground(g, w, h, '#dcdad4'); says(g, 'ΜΕΒΡΑΝΕΣ', w * 0.17, h * 0.54, w * 0.27, 'plain', h * 0.7, '#a32a45'), says(g, 'ΛΙΟΣΙΩΝ 85', w * 0.43, h * 0.54, w * 0.2, 'plain', h * 0.6, '#55565c', 500), says(g, '85 ΛΙΟΣΙΩΝ', w * 0.65, h * 0.54, w * 0.2, 'plain', h * 0.6, '#55565c', 500), says(g, 'ΜΕΒΡΑΝΕΣ', w * 0.87, h * 0.54, w * 0.23, 'plain', h * 0.7, '#a32a45'); };
const NAVY = '#232c63', papers = (lines) => (g, w, h) => { ground(g, w, h, NAVY); lines.forEach(([t, col], k) => (t ? says(g, t, w / 2, h * (0.14 + k * 0.24), w * 0.95, 'plain', h * 0.2, col) : strokes(g, w * 0.06, h * (0.08 + k * 0.24), w * 0.88, h * 0.12, col, 9 + k))); };
function grille(g, w, h) {
  ground(g, w, h, '#4d4438'), (g.fillStyle = '#2b2722'), g.fillRect(w * 0.04, h * 0.03, w * 0.92, h * 0.8);
  ['ΑΝΑΘΕΩΡΗΣΕΙΣ', 'ΑΠΩΛΕΙΕΣ', 'ΔΙΠΛΩΜΑΤΩΝ', 'ΑΣΦΑΛΕΙΕΣ'].forEach((t, k) => says(g, t, w * 0.5, h * (0.15 + 0.13 * k), w * 0.74, 'plain', h * 0.085, '#8d7a5c'));
  mesh(g, 0, 0, w, h, 'rgba(176,164,140,.5)');
}
function gates(g, w, h) {
  ground(g, w, h, '#3b3833'); (g.fillStyle = '#d9d8d2'); for (const [x, y] of [[0.14, 0.32], [0.27, 0.35], [0.4, 0.33], [0.62, 0.34], [0.78, 0.36]]) g.fillRect(w * x, h * y, w * 0.09, h * 0.14);
  mesh(g, 0, 0, w, h), (g.fillStyle = '#8b8781'); for (const x of [0, 0.32, 0.5, 0.66, 0.985]) g.fillRect(w * x, 0, 4, h);
}
const price = (g, w, h) => { ground(g, w, h, '#e2d3a6'); [['ΑΠΟ', 0.09, 0.07, '#b3262a'], ['105€', 0.19, 0.13, '#b3262a'], ['ΜΟΝΟ', 0.31, 0.09, '#b3262a'], ['ΕΔΩ', 0.41, 0.09, '#b3262a'], ['ΑΣΦΑΛΕΙΕΣ', 0.55, 0.05, '#2b2723'], ['ΑΥΤΟΚΙΝΗΤΟΥ', 0.64, 0.05, '#2b2723'], ['&', 0.74, 0.07, '#2b2723'], ['ΔΙΠΛΩΜΑΤΑ', 0.86, 0.05, '#2b2723']].forEach(([t, y, s, c]) => says(g, t, w / 2, h * y, w * 0.9, 'plain', h * s, c)); };
const cards = (g, w, h) => { ground(g, w, h, '#9fc52e'); [['#f0efe9', '#5a6166'], ['#d9e27a', '#36602b'], ['#e8d6d9', '#a32a45'], ['#e6e6e2', '#355f9a']].forEach(([a, c], k) => { (g.fillStyle = a), g.fillRect(w * 0.14, h * (0.06 + k * 0.17), w * 0.72, h * 0.14), (g.fillStyle = c), g.fillRect(w * 0.22, h * (0.09 + k * 0.17), w * 0.56, h * 0.05); }); };
const garage = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#0e0f10'), f.addColorStop(1, '#3b3a37'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#5d6468'), g.fillRect(w * 0.1, h * 0.35, w * 0.2, h * 0.35), (g.fillStyle = '#8fa36a'), g.fillRect(w * 0.55, h * 0.3, w * 0.16, h * 0.2), (g.fillStyle = '#cfd5d8'), g.fillRect(w * 0.2, h * 0.08, w * 0.5, 4), (g.fillStyle = '#26282b'), g.beginPath(), g.moveTo(w * 0.35, h * 0.95), g.lineTo(w * 0.4, h * 0.66), g.lineTo(w * 0.85, h * 0.66), g.lineTo(w * 0.95, h * 0.95), g.fill(); };
const hallway = (g, w, h) => { ground(g, w, h, '#9b9688'), (g.fillStyle = '#41494f'), g.fillRect(w * 0.12, h * 0.05, w * 0.76, h * 0.95), (g.fillStyle = '#23272a'); for (const x of [0.17, 0.52]) g.fillRect(w * x, h * 0.28, w * 0.3, h * 0.66), g.fillRect(w * x, h * 0.08, w * 0.3, h * 0.15); (g.strokeStyle = '#7d858a'), (g.lineWidth = 2); for (const x of [0.17, 0.52]) for (let k = 1; k < 5; k++) g.strokeRect(w * (x + 0.02 * k), h * (0.28 + 0.05 * k), w * (0.3 - 0.04 * k), h * (0.66 - 0.1 * k)); };
const teal = (g, w, h) => { ground(g, w, h, '#466b66'), (g.fillStyle = '#8f8d80'), g.fillRect(w * 0.06, h * 0.06, w * 0.88, h * 0.52), (g.strokeStyle = '#2d4b48'), (g.lineWidth = 3); for (const x of [0.06, 0.5, 0.94]) g.beginPath(), g.moveTo(w * x, h * 0.06), g.lineTo(w * x, h * 0.58), g.stroke(); mesh(g, w * 0.06, h * 0.06, w * 0.88, h * 0.52, 'rgba(60,80,76,.6)'), scrawl(g, w * 0.15, h * 0.68, w * 0.5, h * 0.16, '#23302e', 12); };
const motor = (g, w, h) => { slats('#25253a', '#17172a', 7)(g, w, h), g.save(), g.translate(w * 0.06, h * 0.22), balloons(g, w * 0.88, h * 0.5, '#1b1c2c', '#d6d6d2', 31, 3), g.restore(), (g.fillStyle = '#eceae4'), g.fillRect(w * 0.4, h * 0.78, w * 0.16, h * 0.13), (g.strokeStyle = '#b3262a'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.48, h * 0.835, h * 0.035, 0, 7), g.stroke(); };
const ROOFS = [0, 1, 2, 3].map((k) => 4.2 + 3.15 * k);
const white = {
  name: 'liosion-paioniou white', at: AT, seed: 32401, levels: 5, gf: 4.2, fh: 3.15, back: 1, first: 9, sun: true, paint: PLASTER, worn: 0.3,
  street: [['clear', 'L', 1.7, 4.5, 1, 'tree'], ['clear', 'L', 10.2, 4.3, 1, 'tree'], ['mulberry', 'N', 4.3, 1.8, 0.5]],
  ring: [[-15.3, 5, 1], [-8.5, 6.3, 1], [-6.6, 8.7, 1], [-4.1, 21.1, 0], [-15.6, 22.7, 2], [-17.7, 21.9, 2], [-18, 18.4, 0]],
  frames: { N: { wall: 0 }, C: { wall: 1 }, L: { wall: 2 } },
  storeys: { 0: [[6.923, 'blind', { tint: 0xfff6e2 }]], 1: [[3.061, 'blind', { tint: 0xfff6e2 }]], 2: [[12.65, 'blind', { tint: 0xfff6e2 }]] },
  plain: [['L', 0, null, -0.8, 4.2, 0, 0xc9c5b8], ['C', 0, null, -0.8, 4.2, 0, 0xb5afa0], ['N', 0, null, -0.8, 4.2, 0, 0xb5afa0]],
  panes: [],
  boxes: [
    ['L', 0.05, 0.55, -0.8, 2.7, 0, 0.14, LIME], ['L', 3.95, 4.45, -0.8, 2.7, 0, 0.14, LIME], ['L', 7.85, 8.4, -0.8, 2.7, 0, 0.14, LIME], ['L', 8.45, 12.65, 2.42, 2.55, 0, 0.2, 0x4a463e],
    ['N', 3.95, 4.5, -0.8, 3.75, 0, 0.12, 0xb01f34], ['N', 6.35, 6.9, -0.8, 3.75, 0, 0.12, 0xb01f34], ['N', 4.5, 6.35, 3.15, 3.75, 0, 0.1, 0x3a3634], ['N', 0.3, 0.6, -0.8, 3.1, 0, 0.12, 0x9b9688], ['N', 2, 2.25, -0.8, 3.1, 0, 0.12, 0x9b9688], ['N', 0.2, 2.35, 2.95, 3.2, 0, 0.35, 0xa39e90],
    ...ROOFS.map((y) => ['N', 6.2, 6.3, y - 0.2, y + 0.75, 0, 1.15, PLASTER]), ...ROOFS.map((y) => ['L', 0.5, 0.6, y - 0.2, y + 0.75, 0, 1.15, PLASTER]),
    ['L', 3.4, 4.2, 6.3, 6.85, 0, 0.35, 0xd8d6ce], ['N', 2.9, 3.6, 9.2, 9.7, 0, 0.3, 0xd8d6ce],
  ],
  sweeps: ROOFS.map((y) => ({ path: [['L', 0.6], ['L'], ['C'], ['N', 6.2]], col: 0xdfdcd3, profile: [[0, y - 0.28], [1.2, y - 0.2], [1.2, y + 0.75], [1.08, y + 0.75], [1.08, y], [0, y + 0.02]] })),
  rails: ROOFS.slice(0, 3).flatMap((y) => [['L', 0.6, 12.8, y + 0.75, 0.24, 1.13, 'bars', 0x3a3b3b], ['C', -0.3, 3.4, y + 0.75, 0.24, 1.13, 'bars', 0x3a3b3b], ['N', -0.3, 6.2, y + 0.75, 0.24, 1.13, 'bars', 0x3a3b3b]]),
  cloths: [['N', -0.2, 4.4, 7.05, 1.5, 1.6, 0xb7b2a2]],
  boards: [
    ['L', 0.1, 8.4, 2.72, 3.85, 0.17, 'glassfit', 0.2], ['L', 0.3, 8.3, 3.87, 4.14, 0.1, 'films'], ['L', 8.5, 12.62, 2.58, 3.95, 0.12, 'papers', 0.1], ['C', 0.03, 3.03, 2.58, 3.95, 0.12, 'insure', 0.1],
    ['L', 0.6, 3.9, 0, 2.7, 0.04, 'garage', 0.15], ['L', 4.5, 7.8, 0, 2.7, 0.05, 'roller'], ...[0.08, 3.98, 7.9].map((u) => ['L', u, u + 0.46, 0.5, 2.6, 0.16, 'cards']),
    ['L', 8.6, 11.4, 0, 2.4, 0.05, 'grille'], ['L', 11.55, 12.45, 0.05, 2.4, 0.08, 'price'], ['C', 0.1, 2.35, 0, 2.45, 0.05, 'gates'], ['C', 2.42, 3, 0.05, 2.4, 0.08, 'price'],
    ['N', 0.6, 2, 0, 2.95, 0.05, 'hall'], ['N', 2.35, 3.9, 0, 2.8, 0.05, 'teal'], ['N', 4.5, 6.35, 0, 3.12, 0.06, 'motor'], ['N', 4.5, 6.35, 3.2, 3.68, 0.12, 'moto'],
    ...[0, 1, 2].flatMap((k) => { const y = 4.35 + 3.15 * k; return [['L', 1.4, 2.7, y, y + 2.2, 0.04, 'shut'], ['L', 5, 6.3, y, y + 2.2, 0.04, 'shut'], ['L', 8.9, 10.2, y, y + 2.2, 0.04, 'shut'], ['C', 0.9, 2.1, y, y + 2.2, 0.04, 'shut'], ['N', 1.2, 2.5, y, y + 2.2, 0.04, 'shut'], ['N', 4.6, 5.8, y, y + 2.2, 0.04, 'shut']]; }),
  ],
  pictures: {
    glassfit: [645, 89, glassFit], films: [516, 22, films], papers: [424, 140, papers([['ΑΝΑΘΕΩΡΗΣΕΙΣ', '#d8c98f'], ['ΔΙΠΛΩΜΑΤΩΝ ΒΓΔΕ ΚΑΤ/ΑΣ', '#c98a4a'], ['ΑΛΛΑΓΗ ΚΙΝΗΤΗΡΩΝ ΚΤΕΟ', '#e6d9a4'], ['ΟΡΙΣΤΙΚΕΣ ΔΙΑΓΡΑΦΕΣ', '#c98a4a']])], insure: [313, 140, papers([['ΑΣΦΑΛΕΙΕΣ ΔΙΕΚΠΕΡΑΙΩΣΕΙΣ', '#c98a4a'], ['ΑΥΤΟΚΙΝΗΤΩΝ ΚΑΙ ΑΚΙΝΗΤΩΝ', '#e6d9a4'], ['ΜΕΤΑΒΙΒΑΣΕΙΣ ΦΔΧ ΦΙΧ ΕΙΧ', '#c98a4a'], [null, '#e6d9a4']])],
    garage: [180, 147, garage], roller: [165, 135, slats('#e6e5df', '#bdbcb5', 8)], cards: [34, 157, cards], grille: [187, 160, grille], price: [83, 217, price], gates: [165, 180, gates], hall: [97, 202, hallway], teal: [105, 187, teal], motor: [142, 239, motor], moto: plate(184, 48, '#2f2c2b', [['ΑΥΤΟΚΙΝΗΤΑ ΜΟΤΟ', 0.54, 'slab', 25, '#b9b3a4']]), shut: [67, 114, shutter('#6b4a3a', '#51372b', '#cbc6b9')],
  },
  glows: [['L', 2.2, 1.3, 3, 2, 2, 1.8], ['L', 6, 1.3, 2.6, 1.6, 1.8, 1.4]],
};

/* Next to it on Παιωνίου: the old terracotta house that stands empty */
const TERRA = 0xab8472;
const oldShut = (g, w, h) => { ground(g, w, h, '#4a2024'), (g.fillStyle = '#6d3036'); for (const x of [0.06, 0.53]) g.fillRect(w * x, 4, w * 0.41, h - 8); (g.fillStyle = '#371619'); for (const x of [0.12, 0.59]) for (let y = 12; y < h - 14; y += 7) g.fillRect(w * x, y, w * 0.29, 2.6); };
const worn = (g, w, h) => {
  const r = dice(17); ground(g, w, h, '#ab8472');
  for (let k = 0; k < 90; k++) (g.fillStyle = ['rgba(90,52,44,.16)', 'rgba(205,160,140,.16)', 'rgba(60,40,36,.12)'][k % 3]), g.beginPath(), g.ellipse(w * r(), h * r(), 8 + 34 * r(), 6 + 26 * r(), r() * 3, 0, 7), g.fill();
  (g.fillStyle = '#94473f'), g.fillRect(0, h * 0.8, w, h * 0.2), g.fillRect(w * 0.31, h * 0.1, w * 0.18, h * 0.9), g.fillRect(w * 0.84, h * 0.1, w * 0.16, h * 0.9);
  (g.fillStyle = '#b9b3a6'), g.fillRect(w * 0.11, h * 0.14, w * 0.12, h * 0.6), g.fillRect(w * 0.55, h * 0.14, w * 0.11, h * 0.6), g.fillRect(w * 0.87, h * 0.16, w * 0.1, h * 0.84);
  (g.fillStyle = '#4c4a44'), g.fillRect(w * 0.345, h * 0.16, w * 0.11, h * 0.84), (g.fillStyle = '#a7a498'), g.fillRect(w * 0.355, h * 0.56, w * 0.09, h * 0.42), g.fillRect(w * 0.355, h * 0.18, w * 0.09, h * 0.1), (g.fillStyle = '#7e2a26'), g.fillRect(w * 0.36, h * 0.34, w * 0.03, h * 0.18);
  mesh(g, w * 0.67, h * 0.16, w * 0.13, h * 0.5, 'rgba(70,40,36,.8)'), scrawl(g, w * 0.885, h * 0.36, w * 0.07, h * 0.06, '#26221f', 5), scrawl(g, w * 0.885, h * 0.5, w * 0.075, h * 0.06, '#a5302a', 6), scrawl(g, w * 0.885, h * 0.72, w * 0.07, h * 0.08, '#a5302a', 7);
  (g.fillStyle = '#4e6638'); for (let k = 0; k < 70; k++) g.beginPath(), g.arc(w * (0.255 + 0.03 * r()), h * (0.05 + 0.86 * r()), 3 + 4 * r(), 0, 7), g.fill();
};
const sale = (g, w, h) => { ground(g, w, h, '#e9e6df'), says(g, 'ΠΩΛΕΙΤΑΙ', w / 2, h * 0.3, w * 0.9, 'plain', h * 0.32, '#b3262a'), strokes(g, w * 0.08, h * 0.54, w * 0.84, h * 0.14, '#2f3f7a', 4), strokes(g, w * 0.14, h * 0.76, w * 0.7, h * 0.14, '#2f3f7a', 9); };
const terra = {
  name: 'liosion-paioniou terra', at: AT, seed: 32396, style: 2, levels: 2, gf: 3.8, fh: 3, back: 0, first: 9, paint: TERRA, worn: 0.6,
  street: [['mulberry', 'N', 2.4, 1.8, 0.55]],
  ring: [[-25.2, 2.8, 1], [-15.3, 5, 0], [-18, 18.4, 2], [-23.7, 17.3, 2], [-23, 13.9, 2], [-27.3, 13, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[10.142, 'blind']] },
  plain: [['N', 0, null, -0.8, 3.8, 0, TERRA]], panes: [],
  boxes: [['N', 0, 10.14, 7.5, 7.75, 0, 0.14, 0x8f6455], ['N', 3.4, 6.5, 4.05, 4.22, 0, 0.85, 0x96594b], ['N', 3.8, 6.1, 3.82, 4.05, 0, 0.5, 0x8a5045], ['N', 0, 10.14, -0.8, 0.02, 0, 0.1, 0x8a4a40]],
  rails: [['N', 3.4, 6.5, 4.22, 0.95, 0.82, 'ornate', 0x8d9492]],
  boards: [['N', 0, 10.14, 0, 3.75, 0.03, 'worn'], ['N', 0.25, 1.15, 2, 2.65, 0.07, 'sale'], ...[2.1, 4.35, 6.9, 9].map((u) => ['N', u, u + 0.95, 4.3, 6.35, 0.04, 'old'])],
  pictures: { worn: [464, 172, worn], sale: [75, 54, sale], old: [60, 129, oldShut] },
};

/* North-east: the arcade along Λιοσίων, carpets behind it, slate balconies and green cloth above */
const CEMENT = 0xb3aea2, SLATE = 0x3d404d, SLAB = 0xd6d2c7, CLOTH = 0x1f7f6b, SEA = '#a9c0b8';
function carpets(g, w, h) {
  ground(g, w, h, '#1d2b55');
  says(g, 'Art', w * 0.13, h * 0.28, w * 0.16, 'brush', h * 0.42, '#c9ad72'), says(g, 'in Carpet', w * 0.21, h * 0.72, w * 0.34, 'brush', h * 0.42, '#c9ad72');
  says(g, 'ΧΟΝΔΡΙΚΗ', w * 0.52, h * 0.24, w * 0.2, 'plain', h * 0.2, '#cfd3da'), says(g, 'ΛΙΑΝΙΚΗ', w * 0.52, h * 0.48, w * 0.17, 'plain', h * 0.2, '#cfd3da'), says(g, '&', w * 0.65, h * 0.76, w * 0.05, 'plain', h * 0.24, '#cfd3da');
  ['εργαστήρι', 'μελέτης', 'κατασκευής', 'ταπήτων'].forEach((t, k) => says(g, t, w * 0.84, h * (0.15 + 0.235 * k), w * 0.26, 'plain', h * 0.2, '#cfd3da'));
}
const mural = (g, w, h) => { ground(g, w, h, '#24211f'), balloons(g, w, h, '#77727f', '#c9c7c3', 71, 4); const r = dice(5); for (let k = 0; k < 9; k++) (g.fillStyle = '#b06a34'), g.beginPath(), g.moveTo(w * r(), h * r()), g.lineTo(w * r(), h * (0.4 + 0.3 * r())), g.lineTo(w * (0.1 * k + 0.05), h * 0.8), g.globalAlpha = 0.55, g.fill(), (g.globalAlpha = 1); };
const night = (g, w, h) => { ground(g, w, h, '#17181b'), scrawl(g, w * 0.08, h * 0.35, w * 0.8, h * 0.5, '#9aa0a3', 41), scrawl(g, w * 0.12, h * 0.2, w * 0.5, h * 0.4, '#c7cacb', 44); };
/** Shop panes painted over from inside, and what the night left on them. */
const blankShop = (fill, line, seed, n) => (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#b4c9c2'), f.addColorStop(1, SEA), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#8e8a7e'), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h), g.fillRect(0, 0, w, 6), g.save(), g.translate(w * 0.03, h * 0.46), balloons(g, w * 0.94, h * 0.5, fill, line, seed, n), g.restore(), scrawl(g, w * 0.3, h * 0.36, w * 0.4, h * 0.08, '#3c3f4a', seed + 3); };
const pillarTags = (g, w, h) => { ground(g, w, h, '#b3aea2'); for (let k = 0; k < 6; k++) scrawl(g, w * 0.14, h * (0.05 + 0.155 * k), w * 0.7, h * 0.09, ['#2b2b30', '#7a3f8a', '#2b2b30', '#33415f'][k % 4], 60 + k); };
const ROWS = [0, 1, 2, 3, 4].map((k) => 4.7 + 3.05 * k);
const arcade = {
  name: 'liosion-paioniou arcade', at: AT, seed: 26216, levels: 6, gf: 4.7, fh: 3.05, back: 0, first: 9, sun: true, paint: 0xcfc9bb,
  street: [['clear', 'W', 20.7, 2.7, 1, 'tree']],
  ring: [[3.5, -29.3, 1], [3.3, -31, 1], [18.3, -30.4, 0], [19, -20.6, 2], [14.2, -20.4, 2], [14.9, -16.3, 2], [18.1, -16.5, 0], [18.5, -4.1, 1], [12.5, -3.3, 1], [11, -8, 1], [6, -6.9, 1], [0.6, -29.3, 1]],
  frames: { R: { wall: 1 }, Q: { wall: 7 }, P: { wall: 8 }, K: { wall: 9 }, W: { wall: 10 }, A: { wall: 10, from: [0, -3.2], to: [23.04, -3.2] }, end: { wall: 10, from: [0.03, 0], to: [0.03, -3.2] } },
  storeys: { 1: [[7.5, 'flats'], [15.012, 'flats']], 7: [[0.35, 'blind'], [5.7, 'flats'], [6.053, 'blind']], 8: [[4.934, 'blind']], 9: [[5.119, 'blind']], 10: [[7.7, 'flats'], [15.4, 'flats'], [23.042, 'flats']] },
  plain: [['R', 0, null, -0.8, 4.7, 0, 0x8d897f], ['A', 0, null, -0.8, 4.7, 0, 0xa9a497], ['end', 0, null, -0.8, 4.7, 0, 0xa9a497], ['K', 3.2, null, -0.8, 4.7, 0, CEMENT], ['P', 0, null, -0.8, 4.7, 0, CEMENT], ['Q', 0, null, -0.8, 4.7, 0, CEMENT]],
  panes: [['A', 12.3, 13.9, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ...[0.05, 3.85, 7.65, 11.45, 15.15, 18.85, 22.5].map((u) => ['W', u, u + 0.52, -0.8, 4.7, -0.62, -0.06, CEMENT]), ['W', 0, 23.04, 4.3, 4.7, -0.5, -0.03, CEMENT],
    ...ROWS.flatMap((y) => [['W', 0.05, 23, y - 0.28, y + 0.06, 0.02, 1.4, SLAB], ['W', 0.05, 23, y + 0.06, y + 0.95, 1.3, 1.37, SLATE], ['W', 22.93, 23, y + 0.06, y + 0.95, 0.02, 1.3, SLATE], ['W', 0.05, 0.12, y + 0.06, y + 0.95, 0.02, 1.3, SLATE], ['Q', 0.45, 5.6, y - 0.28, y + 0.06, 0.02, 1.3, SLAB], ['Q', 0.45, 5.6, y + 0.06, y + 0.9, 1.2, 1.27, SLATE], ['Q', 0.45, 0.52, y + 0.06, y + 0.9, 0.02, 1.2, SLATE], ['Q', 5.53, 5.6, y + 0.06, y + 0.9, 0.02, 1.2, SLATE]]),
    ...ROWS.slice(0, 4).flatMap((y) => [['W', 7.65, 7.72, y + 0.06, y + 2.2, 0.02, 1.2, 0x9fb0a8], ['W', 15.35, 15.42, y + 0.06, y + 2.2, 0.02, 1.2, 0x9fb0a8]]),
    ...ROWS.map((y) => ['R', 0.3, 14.7, y - 0.28, y + 0.06, 0.02, 1.3, SLAB]),
    ['R', 8.4, 9.4, 3, 3.6, 0.02, 0.4, 0xc6c2b6], ['R', 10, 11.2, 2.9, 3.7, 0.02, 0.4, 0xc6c2b6],
    // the boxes that cool the shop at the back
    ...[0, 1].flatMap((r) => [0, 1, 2].map((k) => ['Q', 3.5 + 0.72 * k, 4.1 + 0.72 * k, 2.85 + 0.75 * r, 3.4 + 0.75 * r, 0.02, 0.4, 0xc6c2b6])),
  ],
  floors: [['W', [[0, 0], [23.04, 0], [23.04, -3.25], [0, -3.25]], 4.68, false, 0xa39e92]],
  cloths: [...[[0.2, 3.6, 1.5], [3.75, 7.5, 1.5], [7.9, 11.3, 1.1], [11.4, 15.2, 1.5], [15.5, 19, 1.5], [19.1, 22.8, 1.5]].map(([a, z, d]) => ['W', a, z, 7.4, 1.45, d, CLOTH]), ...[[0.2, 3.4], [3.5, 7.5], [15.6, 22.8]].map(([a, z]) => ['W', a, z, 10.45, 1.6, 0.75, 0x278a74]), ...[[0.4, 7.4], [8, 15], [15.6, 22.6]].map(([a, z]) => ['W', a, z, 13.5, 1.6, 0.8, CLOTH]), ['W', 8, 15.2, 16.55, 1.6, 1.2, 0x2c8068], ['W', 0.3, 7.4, 19.6, 1.6, 0.8, CLOTH],
    ['R', 1, 5.5, 7.35, 1.4, 1, CLOTH], ['R', 5, 9, 13.5, 1.4, 0.9, CLOTH], ['Q', 3, 5.5, 7.35, 1.3, 1.3, 0xbab5a6], ['Q', 0.6, 3.4, 10.4, 1.3, 0.8, 0x1c5a4c], ['Q', 0.6, 5.5, 13.45, 1.3, 0.8, 0x1c5a4c]],
  rails: [['K', -0.6, 1.8, -0.1, 0.9, 3.4, 'bars', 0x8d9192], ...ROWS.map((y) => ['R', 0.3, 14.7, y + 0.06, 0.9, 1.25, 'bars', 0x33383a])],
  boards: [
    ['R', 4.2, 7.8, 0, 2.7, 0.05, 'steel'], ['R', 8.2, 11.2, 0, 2.7, 0.05, 'steel'], ['R', 11.5, 14.9, 0, 3.2, 0.05, 'steel'], ['R', 13.4, 14.95, 3.3, 4.2, 0.1, 'grill', 0.2],
    ['A', 1.4, 11.6, 2.75, 4.3, 0.12, 'carpets', 0.05], ['A', 1.5, 6.8, 0, 2.6, 0.05, 'mural'], ['A', 8.4, 11.4, 0, 2.6, 0.05, 'night'], ['A', 14.6, 17, 0, 3.7, 0.05, 'one'], ['A', 17.4, 19.9, 0, 3.7, 0.05, 'two'], ['A', 20.3, 22.9, 0, 3.7, 0.05, 'three'],
    ['K', 3.3, 5, 0, 3.8, 0.05, 'three'], ['P', 0.4, 4.6, 0, 3.8, 0.05, 'four'], ['Q', 0.3, 3.3, 0, 4.1, 0.05, 'black'], ['Q', 3.4, 5.8, 0, 2.6, 0.05, 'night'],
    ...[0.05, 3.85, 7.65, 11.45, 15.15, 18.85, 22.5].map((u) => ['W', u + 0.02, u + 0.5, 0.2, 2.5, -0.04, 'tags']), ...ROWS.map((y) => ['K', 2, 3.2, y + 0.9, y + 2.35, 0.04, 'shut']),
  ],
  pictures: { steel: [180, 150, slats('#5d615e', '#454947', 7)], grill: [150, 87, (g, w, h) => { ground(g, w, h, '#d9702a'), strokes(g, w * 0.1, h * 0.14, w * 0.8, h * 0.22, '#f6e3c0', 13); for (const [x, c] of [[0.2, '#7c2f1c'], [0.45, '#e2b45a'], [0.7, '#8f3a22']]) (g.fillStyle = c), g.beginPath(), g.ellipse(w * x, h * 0.72, w * 0.12, h * 0.16, 0, 0, 7), g.fill(); }], carpets: [645, 98, carpets], mural: [299, 147, mural], night: [165, 142, night], one: [150, 217, blankShop('#b9d6d2', '#2f6a75', 81, 3)], two: [150, 217, blankShop('#cfcfcb', '#3b3b44', 87, 3)], three: [157, 217, blankShop('#dcdad6', '#4a4650', 93, 2)], four: [247, 217, blankShop('#d5d7d5', '#2d2d33', 97, 4)], black: [180, 239, blankShop('#26262b', '#17171a', 103, 3)], tags: [36, 165, pillarTags], shut: [63, 75, shutter('#8a5a3c', '#6b432b', '#c4bfb2')] },
  glows: [['A', 13, 1.4, 2.4, 1.6, 1.5, 1.2]],
};

/* Beside it on Παιωνίου: two storeys of the thirties, grey, with iron before the windows */
const GREY = 0xb9bcbe;
const tall = (g, w, h) => { ground(g, w, h, '#a4a7a8'), (g.fillStyle = '#33383a'), g.fillRect(6, 6, w - 12, h - 6), (g.fillStyle = '#7c8587'); for (const x of [0.09, 0.53]) g.fillRect(w * x, 10, w * 0.38, h - 14); (g.fillStyle = '#22282b'); for (const x of [0.15, 0.59]) g.fillRect(w * x, h * 0.08, w * 0.26, h * 0.5); };
const thirties = {
  name: 'liosion-paioniou thirties', at: AT, seed: 26212, style: 2, levels: 2, gf: 4, fh: 3.1, back: 0, first: 9, paint: GREY,
  ring: [[18.1, -16.5, 2], [17.9, -17.7, 0], [25.9, -17.4, 2], [28.7, -17.5, 0], [29.9, -4.1, 1], [18.5, -4.1, 0]],
  frames: { S: { wall: 4 } },
  storeys: { 4: [[11.4, 'blind']] },
  plain: [['S', 0, null, -0.8, 4, 0, GREY]],
  panes: [['S', 1.1, 2.4, 0, 2.6, 0.04, DOOR], ['S', 6.3, 7.3, 0, 2.5, 0.04, DOOR]],
  boxes: [['S', 0, 11.4, 7.75, 7.95, 0, 0.22, 0xa9acae], ['S', 0, 11.4, 3.95, 4.1, 0, 0.08, 0xa9acae], ['S', 0.9, 2.7, 2.7, 2.85, 0, 0.6, 0xa9acae], ['S', 3.4, 9.8, 3.95, 4.55, 0, 1.15, 0xaeb1b2], ['S', 0, 0.45, -0.8, 8.05, 0, 0.08, 0xadb0b2], ['S', 3.4, 5.7, 0.55, 0.7, 0, 0.45, 0xa3a6a7], ['S', 8.5, 10.6, 0.55, 0.7, 0, 0.45, 0xa3a6a7], ['S', 6.2, 7.2, 2.75, 3.3, 0, 0.35, 0xd5d4ce]],
  rails: [['S', 3.4, 9.8, 4.55, 0.5, 1.12, 'bars', 0x3c4042], ['S', 3.4, 5.7, 0.7, 0.75, 0.42, 'ornate', 0x34383a], ['S', 8.5, 10.6, 0.7, 0.75, 0.42, 'ornate', 0x34383a]],
  cloths: [['S', 3.2, 9.6, 7.25, 1.5, 0.5, 0x8b8574]],
  boards: [['S', 1, 2.3, 4.9, 7, 0.04, 'tall'], ['S', 4, 5.2, 4.6, 7, 0.04, 'tall'], ['S', 7.6, 8.9, 4.6, 7, 0.04, 'tall'], ['S', 3.9, 5.1, 0.7, 2.9, 0.04, 'tall'], ['S', 9, 10.1, 0.7, 2.9, 0.04, 'tall'], ['S', 8.8, 10.4, 3.2, 3.8, 0.05, 'wood']],
  pictures: { tall: [82, 150, tall], wood: [112, 42, (g, w, h) => { ground(g, w, h, '#7d5f3c'), strokes(g, w * 0.1, h * 0.38, w * 0.8, h * 0.28, '#3a2a1a', 21); }] },
};

/* South-east: it stands on a column, with the hall far behind it */
const WALL = 0xc8baa0, LILAC = 0x8d8797, STONE = 0x9b9b98;
const sheets = (cols, lines, more) => (g, w, h) => { ground(g, w, h, '#e8e7e2'); const a = w / cols; for (let k = 0; k < cols; k++) for (const [y0, y1] of [[0.04, 0.34], [0.38, 0.97]]) { const f = g.createLinearGradient(k * a, 0, k * a + a, h); f.addColorStop(0, '#3f4a4d'), f.addColorStop(1, '#23292b'), (g.fillStyle = f), g.fillRect(k * a + 5, h * y0, a - 10, h * (y1 - y0)); if (lines) (g.fillStyle = '#e8e7e2'), g.fillRect(k * a + a / 2 - 2, h * y0, 4, h * (y1 - y0)); } more?.(g, w, h); };
const lobby = (g, w, h) => { ground(g, w, h, '#b9ad98'), (g.fillStyle = '#efeeea'), g.fillRect(w * 0.04, h * 0.25, w * 0.13, h * 0.75), g.fillRect(w * 0.24, h * 0.2, w * 0.5, h * 0.52), (g.fillStyle = '#39464b'), g.fillRect(w * 0.055, h * 0.3, w * 0.1, h * 0.3), g.fillRect(w * 0.055, h * 0.64, w * 0.1, h * 0.33); for (let k = 0; k < 8; k++) g.fillRect(w * (0.25 + k * 0.061), h * 0.23, w * 0.052, h * 0.2), g.fillRect(w * (0.25 + k * 0.061), h * 0.47, w * 0.052, h * 0.22); };
const side = (g, w, h) => { ground(g, w, h, '#b3a994'), (g.fillStyle = '#b3232a'), g.fillRect(w * 0.14, h * 0.36, w * 0.6, h * 0.16), strokes(g, w * 0.2, h * 0.4, w * 0.48, h * 0.08, '#efe9e2', 33), [['#4d8a5f', 0.1, 0.6], ['#2d2d33', 0.4, 0.66], ['#6a4d8a', 0.2, 0.78], ['#2d2d33', 0.62, 0.8], ['#4d8a5f', 0.5, 0.16], ['#2d2d33', 0.08, 0.2]].forEach(([c, x, y], k) => scrawl(g, w * x, h * y, w * 0.3, h * 0.1, c, 50 + k)); };
const DECKS = [0, 1, 2, 3, 4].map((k) => 4.4 + 3 * k);
const column = {
  name: 'liosion-paioniou column', at: AT, seed: 25085, levels: 6, gf: 4.4, fh: 3, back: 0, first: 9, sun: true, paint: WALL,
  ring: [[28.7, 16.3, 0], [10.8, 22, 1], [8.9, 11.3, 1], [15.4, 9.2, 1], [15, 7.1, 1], [28.5, 6.9, 0]],
  frames: { W: { wall: 1 }, V: { wall: 2 }, T: { wall: 3 }, N: { wall: 4 }, hall: { wall: 1, from: [-0.93, -6.77], to: [9.6, -6.77] }, side: { wall: 1, from: [9.6, -6.77], to: [9.6, 0] } },
  storeys: { 1: [[0.3, 'blind'], [10.3, 'flats'], [10.867, 'blind']], 2: [[6.5, 'flats'], [6.831, 'blind']], 3: [[2.138, 'blind', { tint: 0xb5a78c }]], 4: [[0.4, 'blind'], [6.8, 'flats'], [13.1, 'flats'], [13.501, 'blind']] },
  plain: [['hall', 0, null, -0.8, 4.4, 0, 0xb9ad98], ['side', 0, null, -0.8, 4.4, 0, 0xb3a994], ['W', 9.6, null, -0.8, 4.4, 0, STONE], ['T', 0, null, -0.8, 4.4, 0, 0xb5a78c], ['N', 0, null, -0.8, 4.4, 0, STONE]],
  panes: [['N', 1.2, 3, 0, 3, 0.04, DOOR]],
  boxes: [
    ['W', 0.25, 0.95, -0.8, 4.4, -0.85, -0.15, 0xaba392], ['V', 0.02, 0.4, -0.8, 4.4, -0.4, -0.02, 0xaba392], ['W', 9.5, 9.75, -0.8, 4.4, -0.5, 0.06, 0xa7a59c], ['W', 0, 10.86, 4.05, 4.4, -0.4, -0.03, 0xb0a893], ['V', 0, 6.8, 4.05, 4.4, -0.4, -0.03, 0xb0a893],
    // the milky sheets round the first balcony
    ['W', 0.2, 5, 5.45, 7.05, 1.29, 1.32, 0xb9c4cc], ['W', 5.1, 10.2, 5.45, 7.05, 1.29, 1.32, 0xb9c4cc], ['V', 1.2, 6.6, 5.45, 7.05, 1.29, 1.32, 0xaebac2],
    ...DECKS.flatMap((y) => [['N', 0.3, 13.2, y - 0.3, y + 0.05, 0.02, 1.35, 0xdcd8cd], ['N', 0.3, 13.2, y + 0.05, y + 0.78, 1.25, 1.31, LILAC], ['N', 0.3, 0.36, y + 0.05, y + 0.78, 0.02, 1.25, LILAC], ['N', 13.14, 13.2, y + 0.05, y + 0.78, 0.02, 1.25, LILAC], ['N', 0.3, 13.2, y + 0.92, y + 0.97, 1.25, 1.31, 0x3a3a40]]),
    ...[[3.2, 3.6], [6.5, 6.9], [9.8, 10.2], [13.1, 13.48]].map(([a, z]) => ['N', a, z, -0.8, 4.05, 0, 0.12, 0xa9a9a5]),
  ],
  sweeps: DECKS.flatMap((y) => [{ path: [['V', 0.3], ['V'], ['W', 10.5]], col: 0xdcd8cd, profile: [[0, y - 0.3], [1.35, y - 0.26], [1.35, y + 0.05], [0, y + 0.07]] }, { path: [['V', 0.3], ['V'], ['W', 10.5]], col: LILAC, profile: [[1.24, y + 0.05], [1.31, y + 0.05], [1.31, y + 0.78], [1.24, y + 0.78]] }, { path: [['V', 0.3], ['V'], ['W', 10.5]], col: 0x3a3a40, profile: [[1.25, y + 0.92], [1.31, y + 0.92], [1.31, y + 0.97], [1.25, y + 0.97]] }]),
  street: [['planter', 'W', 4.2, 0.5], ['planter', 'W', 6.3, 0.5]],
  floors: [['W', [[0, 0], [10.86, 0], [10.86, -6.77], [-0.93, -6.77]], 4.38, false, 0xa59f92]],
  cloths: [['W', 1.4, 10.4, 13.2, 1.7, 0.75, CLOTH], ['W', 1.6, 10.2, 16.1, 1.7, 0.6, 0xcfc7b4], ['W', 0.5, 6, 19.1, 1.5, 0.5, 0xcfc7b4], ['N', 9, 13, 7.15, 1.5, 0.9, CLOTH], ['N', 0.4, 8.6, 10.15, 1.6, 0.7, CLOTH], ['N', 8, 13, 13.1, 1.5, 0.6, 0x1c5a4c], ['N', 0.6, 12.8, 19.2, 1.7, 0.6, 0x5c5648]],
  boards: [['hall', 0.2, 9.4, 0, 3.6, 0.05, 'lobby', 0.2], ['side', 0.3, 6, 0, 3.4, 0.05, 'side'], ['W', 9.85, 10.75, 0, 2.9, 0.05, 'plank'], ['N', 3.65, 6.45, 0.05, 3.95, 0.05, 'glazed', 0.1], ['N', 6.95, 9.75, 0.05, 3.95, 0.05, 'glazed', 0.1], ['N', 10.25, 13.05, 0.05, 3.95, 0.05, 'glazed', 0.1], ['N', 10.25, 13.05, 2.5, 3, 0.09, 'cook'], ['T', 0.2, 1.95, 0.05, 3.95, 0.05, 'glazed', 0.1], ['T', 0.2, 1.95, 2.5, 2.95, 0.09, 'grey']],
  pictures: { lobby: [419, 165, lobby], side: [314, 187, side], plank: [60, 187, (g, w, h) => { ground(g, w, h, '#77726a'), (g.fillStyle = '#5e5a53'), g.fillRect(w * 0.16, h * 0.06, w * 0.68, h * 0.94); }], cook: [300, 54, (g, w, h) => { ground(g, w, h, '#3f4a48'), (g.fillStyle = '#c3bfae'), g.fillRect(w * 0.1, 0, w * 0.8, h), says(g, 'ΟΙΝΟΜΑΓΕΙΡΕΙΟΝ', w / 2, h * 0.34, w * 0.74, 'slab', h * 0.48, '#3a3026'), strokes(g, w * 0.36, h * 0.7, w * 0.28, h * 0.2, '#3a3026', 14); }], glazed: [165, 225, sheets(2, false)], grey: [187, 34, (g, w, h) => { ground(g, w, h, '#4b5055'), strokes(g, w * 0.1, h * 0.32, w * 0.8, h * 0.4, '#c3c6c6', 71); }] },
  glows: [['hall', 4, 2, 3.5, 1.8, 1.6, 1.2]],
};

/* North-west: it stands back from the crossing, and old cars are sold before it */
const LIGHT = 0xc6c3b9, IRON = 0xd9dad8;
const grilles = (g, w, h) => { ground(g, w, h, '#4b4740'), (g.fillStyle = '#23231f'), g.fillRect(6, 6, w - 12, h - 8), (g.fillStyle = '#6d675a'), g.fillRect(6, 6, w - 12, h * 0.1), mesh(g, 6, h * 0.12, w - 12, h * 0.86, 'rgba(150,145,130,.45)'), (g.fillStyle = '#77726a'); for (const x of [0.33, 0.66]) g.fillRect(w * x - 2, 6, 4, h); };
const gasCard = (g, w, h) => { ground(g, w, h, '#eceeea'); ['ΕΚΔΙΔΕΤΑΙ', 'ΚΑΡΤΑ', 'ΚΑΥΣΑΕΡΙΩΝ'].forEach((t, k) => says(g, t, w / 2, h * (0.2 + 0.25 * k), w * 0.92, 'plain', h * 0.25, '#1b7a55')); (g.strokeStyle = '#c0282c'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.3, h * 0.9), g.lineTo(w * 0.68, h * 0.9), g.moveTo(w * 0.62, h * 0.85), g.lineTo(w * 0.69, h * 0.9), g.lineTo(w * 0.62, h * 0.95), g.stroke(); };
const oldCars = (g, w, h) => { ground(g, w, h, '#e9e9e4'), says(g, 'ΑΥΤΟΚΙΝΗΤΑ', w * 0.5, h * 0.17, w * 0.9, 'plain', h * 0.24, '#5f7d6a'), says(g, 'ΠΩΛΗΣΕΙΣ  ΑΝΤΑΛΛΑΓΕΣ', w * 0.5, h * 0.42, w * 0.9, 'plain', h * 0.15, '#2f3a40'), (g.fillStyle = '#9a9c98'), g.fillRect(0, h * 0.55, w, 3), says(g, 'ΠΑΛΑΙΑ ΑΥΤΟΚΙΝΗΤΑ', w * 0.5, h * 0.69, w * 0.94, 'plain', h * 0.17, '#6b7fa0'), says(g, 'ΤΟΙΣ ΜΕΤΡΗΤΟΙΣ', w * 0.5, h * 0.88, w * 0.8, 'plain', h * 0.15, '#6b7fa0'); };
const LEVELS = [0, 1, 2, 3, 4].map((k) => 4.2 + 3.05 * k);
const iron = (f, a, z) => LEVELS.flatMap((y) => [[f, a, z, y - 0.26, y + 0.1, 0.02, 1.35, 0xdedbd3], [f, a, z, y + 1.02, y + 1.07, 1.27, 1.33, IRON], [f, a, a + 0.05, y + 1.02, y + 1.07, 0.02, 1.27, IRON], [f, z - 0.05, z, y + 1.02, y + 1.07, 0.02, 1.27, IRON]]);
const cars = {
  name: 'liosion-paioniou cars', at: AT, seed: 15296, levels: 6, gf: 4.2, fh: 3.05, back: 0, first: 9, sun: true, paint: LIGHT,
  street: [['mulberry', 'B', 4.4, 5.8, 0.7], ['mulberry', 'B', 3.6, 2.9, 0.6], ['mulberry', 'B', 7.9, 4.5, 0.7], ['mulberry', 'B', 12.8, 7.1, 0.6]],
  ring: [[-37.9, -21.4, 2], [-32, -21.3, 2], [-31.4, -22.8, 2], [-22.9, -22, 0], [-18.3, -22.5, 1], [-16.4, -12.4, 1], [-22.6, -11.2, 1], [-23.2, -7.1, 1], [-39.3, -9.3, 0]],
  frames: { E: { wall: 4 }, B: { wall: 5 }, G: { wall: 6 }, S: { wall: 7 }, card: { wall: 4, from: [-4.7, 6.4], to: [-2.6, 6.4] }, sale: { wall: 4, from: [-5.4, 4], to: [-0.4, 4] } },
  storeys: { 4: [[8.7, 'flats', { tint: LIGHT }], [10.277, 'blind']], 5: [[6.315, 'blind']], 6: [[4.144, 'blind']], 7: [[7.3, 'flats', { tint: LIGHT }], [14.6, 'flats', { tint: LIGHT }], [16.249, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.2, 0, 0x77726a], ['B', 0, null, -0.8, 4.2, 0, 0x8d897f], ['G', 0, null, -0.8, 4.2, 0, 0x8d897f], ['S', 0, null, -0.8, 4.2, 0, 0x79756c]],
  panes: [['E', 5.2, 6.8, 0, 2.6, 0.04, DOOR]],
  boxes: [...iron('S', 0.05, 14.5), ...iron('E', 0.05, 8.6), ...[0, 4.95, 9.95, 15.6].map((u) => ['S', u, u + 0.6, -0.8, 4.2, 0, 0.12, 0x8d897f]), ['S', 0.6, 15.6, 3.55, 4.2, 0, 0.1, 0x6e6a62], ['E', 0, 0.5, -0.8, 4.2, 0, 0.12, 0x8d897f], ['E', 4.3, 4.8, -0.8, 4.2, 0, 0.12, 0x8d897f],
    // the signs of the cars' place stand on poles of their own, and Παιωνίου sees their rusted backs
    ['card', 0, 2.1, 2.45, 3.65, -0.06, 0, 0x5e3a2b], ['card', 0.08, 0.16, -0.6, 3.9, -0.14, -0.06, 0x2f6b63], ['card', 1.94, 2.02, -0.6, 3.9, -0.14, -0.06, 0x2f6b63], ['sale', 0, 5, 2.7, 4.2, -0.06, 0, 0x5e3a2b], ['sale', 0.1, 0.18, -0.6, 4.2, -0.14, -0.06, 0x54585a], ['sale', 4.8, 4.88, -0.6, 4.2, -0.14, -0.06, 0x54585a]],
  rails: LEVELS.flatMap((y) => [['S', 0.05, 14.5, y + 0.1, 0.95, 1.3, 'bars', IRON], ['E', 0.05, 8.6, y + 0.1, 0.95, 1.3, 'bars', IRON]]),
  cloths: [...[['S', 0.3, 7, 0, 1.5], ['S', 7.3, 14.3, 0, 1.4], ['S', 0.3, 6.6, 1, 0.6], ['S', 6.6, 14.3, 2, 0.5], ['S', 0.3, 14.3, 3, 0.6], ['E', 0.2, 4.2, 0, 1.4], ['E', 0.2, 4.2, 1, 1.2], ['E', 4.4, 8.4, 0, 0.7], ['E', 0.2, 4.2, 2, 1.2], ['E', 0.2, 4.2, 3, 1.1], ['E', 4.4, 8.4, 3, 0.5]].map(([f, a, z, k, d]) => [f, a, z, LEVELS[k] + 2.7, 1.5, d, k === 1 && f === 'S' ? 0x1f9a5c : 0x2a7462])],
  boards: [['S', 0.65, 4.9, 0, 3.5, 0.05, 'grilles'], ['S', 5.6, 9.9, 0, 3.5, 0.05, 'grilles'], ['S', 10.6, 15.55, 0, 3.5, 0.05, 'grilles'], ['E', 0.6, 4.25, 0, 3.4, 0.05, 'grilles'], ['card', 0.02, 2.08, 2.47, 3.63, 0.03, 'gas'], ['sale', 0.02, 4.98, 2.72, 4.18, 0.03, 'old'], ...LEVELS.map((y) => ['E', 8.95, 9.85, y + 0.95, y + 2.3, 0.04, 'shut']), ...LEVELS.map((y) => ['G', 1.4, 2.6, y + 0.95, y + 2.3, 0.04, 'shut'])],
  pictures: { grilles: [239, 195, grilles], gas: [212, 120, gasCard], old: [461, 135, oldCars], shut: [60, 82, shutter('#8d6a4c', '#6d4f37', '#c9c6bc')] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_18': { 15296: cars, 26216: arcade, 26212: thirties }, '13_19': { 32401: white, 32396: terra, 25085: column } };
