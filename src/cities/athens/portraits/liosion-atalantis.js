// Λιοσίων with Αταλάντης, by the railway. Measured on Mapillary 1671423736674833 (June 2023), 564471125411003, 132583072811764, 616417919839415, 404270701773099, 171230695404272, 173356005224242, 1059652228248554 (April 2022), 1054790648713296 and 156954800053292 (February 2022).
// The photos put the battery shops some 3 m further south than the map does, and the arcade 1.6 m further in: the rings follow the photos as far as the neighbours allow.
import { BIG, DOOR, OFFICE, WINDOW, ground, plate, says } from './draw.js';

const AT = [-1093, -2542];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
/** Strokes that look like writing and cannot be read. */
const strokes = (g, x, y, w, h, col, seed = 5) => {
  const r = dice(seed * 971), t = h * 0.15; r(), (g.fillStyle = g.strokeStyle = col), (g.lineWidth = t);
  for (let a = x; a < x + w - h * 0.5; a += h * 0.68) {
    const kind = Math.floor(r() * 4), top = y + h * 0.25 * Math.floor(r() * 2);
    if (r() < 0.12) continue;
    g.beginPath();
    if (kind === 0) g.ellipse(a + h * 0.25, y + h * 0.62, h * 0.2, h * 0.3, 0, 0, 7);
    else if (kind === 1) g.moveTo(a, y + h), g.lineTo(a + h * 0.24, top), g.lineTo(a + h * 0.48, y + h);
    else if (kind === 2) g.moveTo(a + t, top), g.lineTo(a + t, y + h), g.moveTo(a + h * 0.45, top), g.lineTo(a + t, y + h * 0.6), g.lineTo(a + h * 0.48, y + h);
    else g.arc(a + h * 0.28, y + h * 0.66, h * 0.24, 0.8, 5.4);
    g.stroke();
  }
};
const scrawl = (g, x, y, w, h, col, thick, seed) => { const r = dice(seed * 337); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h / 2); const n = Math.ceil(w / h) * 5; for (let k = 1; k <= n; k++) g.quadraticCurveTo(x + (w * (k - r())) / n, y + h * r(), x + (w * (k - 0.4 * r())) / n, y + h * (k % 2 ? 0.1 + 0.2 * r() : 0.7 + 0.3 * r())); g.stroke(); };
const lattice = (g, x, y, w, h, col, step = 8) => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1), g.beginPath(); for (let a = -h; a < w; a += step) g.moveTo(x + a, y), g.lineTo(x + a + h, y + h), g.moveTo(x + a + h, y), g.lineTo(x + a, y + h); g.stroke(), g.restore(); };
const bars = (g, x, y, w, h, col, step) => { for (let a = x; a < x + w; a += step) box(g, col, a, y, 2, h); box(g, col, x, y, w, 3), box(g, col, x, y + h - 3, w, 3); };

const logo = (g, x, y, wide, size) => { says(g, 'StepWood', x, y, wide, 'plain', size, '#e8532b', 800); };
function stepwood(g, w, h) { // 7.2 m by 4.9 m
  const m = w / 7.2, Y = (y) => h - y * m; ground(g, w, h, '#5d1520');
  for (let k = 0; k < 6; k++) box(g, '#1d1517', (0.12 + 1.19 * k) * m, Y(4.8), 1.06 * m, 1.45 * m);
  box(g, '#d6a24a', 0.05 * m, Y(3.3), 7.1 * m, 0.72 * m), box(g, '#2b2626', 1.45 * m, Y(3.28), 2.7 * m, 0.68 * m);
  box(g, '#d9d3c8', 2.22 * m, Y(3.02), 1.2 * m, 0.34 * m), logo(g, 2.82 * m, Y(2.84), 1.1 * m, 0.27 * m);
  for (const x of [1.55, 3.55]) for (let k = 0; k < 3; k++) strokes(g, x * m, Y(3.15 - 0.2 * k), 0.5 * m, 0.08 * m, '#cfc9bd', k + 2);
  const glass = (a, z) => { const f = g.createLinearGradient(a * m, 0, z * m, h); f.addColorStop(0, '#8d9a98'), f.addColorStop(1, '#4a504e'), (g.fillStyle = f), g.fillRect(a * m, Y(2.5), (z - a) * m, 2.25 * m); };
  glass(0.15, 1.65), glass(3.9, 5.2), glass(5.4, 7.05);
  const r = dice(12); for (let k = 0; k < 9; k++) box(g, ['#d3b27a', '#b98d55', '#e3d2ad'][k % 3], (0.6 + 0.11 * k) * m, Y(1.5 + 0.8 * r()), 0.09 * m, 1.9 * m);
  for (let k = 0; k < 4; k++) box(g, '#b98d55', (4 + 0.12 * k) * m, Y(1.9 - 0.2 * k), 0.08 * m, 1.6 * m);
  (g.fillStyle = '#d2a95c'), g.beginPath(), g.ellipse(1.15 * m, Y(0.55), 0.38 * m, 0.24 * m, 0, 0, 7), g.fill(); box(g, '#2f5fae', 4.5 * m, Y(0.9), 0.3 * m, 0.45 * m);
  box(g, '#3a2626', 1.75 * m, Y(2.5), 2 * m, 2.4 * m), lattice(g, 1.75 * m, Y(2.5), 2 * m, 2.4 * m, '#a5545a', 7), box(g, '#dcd9d0', 2.7 * m, Y(1.6), 0.2 * m, 0.26 * m), box(g, '#5d1520', 2.72 * m, Y(2.5), 3, 2.4 * m);
  box(g, '#5c6f92', 5.45 * m, Y(2.4), 1.55 * m, 1.1 * m), lattice(g, 5.4 * m, Y(2.5), 1.65 * m, 2.25 * m, 'rgba(30,24,28,.6)', 7);
}
function gates(g, w, h) { // 9.4 m by 4.9 m
  const m = w / 9.4, Y = (y) => h - y * m; ground(g, w, h, '#b6a68e');
  box(g, '#6f675b', 0.35 * m, Y(4.8), 2.1 * m, 1.35 * m); for (let a = 0; a < 7; a++) for (let b = 0; b < 4; b++) (g.strokeStyle = '#c9bda6'), (g.lineWidth = 2), g.strokeRect((0.4 + 0.29 * a) * m, Y(4.72 - 0.32 * b), 0.23 * m, 0.25 * m), box(g, '#2c2926', (0.47 + 0.29 * a) * m, Y(4.64 - 0.32 * b), 0.08 * m, 0.09 * m);
  box(g, '#6b7375', 0.45 * m, Y(2.6), 1.9 * m, 2.5 * m); for (const x of [0.53, 1.02, 1.52, 1.95]) for (const y of [2.5, 1.75, 0.95]) box(g, '#a9b4b2', x * m, Y(y), 0.34 * m, 0.66 * m);
  box(g, '#d8cdb8', 2.75 * m, 0, 6.6 * m, h); box(g, '#6c665c', 2.9 * m, Y(2.35), 3.6 * m, 2.1 * m), bars(g, 2.85 * m, Y(2.5), 3.7 * m, 2.4 * m, '#e4dfd3', 6), bars(g, 2.8 * m, Y(4.75), 6.5 * m, 2 * m, 'rgba(238,232,218,.75)', 9);
  box(g, '#3c86ad', 6.75 * m, Y(2.3), 2.2 * m, 1.75 * m); for (let k = 0; k < 3; k++) box(g, '#c8d2d0', (6.87 + 0.7 * k) * m, Y(2.15), 0.58 * m, 1.35 * m); bars(g, 6.75 * m, Y(2.3), 2.2 * m, 1.75 * m, '#e4e6e2', 9);
  scrawl(g, 3.8 * m, Y(4.2), 2.2 * m, 1.1 * m, '#2a2826', 6, 7), scrawl(g, 6.4 * m, Y(3.9), 2.4 * m, 0.5 * m, '#2a2826', 3, 9), scrawl(g, 0.02 * m, Y(1.9), 0.3 * m, 0.4 * m, '#33302c', 2, 4);
}
function side(g, w, h) { // the shop's flank towards Αταλάντης: dark panes in red frames over a stone foot
  ground(g, w, h, '#541621'); for (let k = 0; k < 4; k++) box(g, '#1c1618', w * (0.02 + 0.245 * k), h * 0.03, w * 0.215, h * 0.42), box(g, '#231b1d', w * (0.02 + 0.245 * k), h * 0.48, w * 0.215, h * 0.28), lattice(g, w * (0.02 + 0.245 * k), h * 0.03, w * 0.215, h * 0.73, 'rgba(120,90,90,.25)', 6);
  box(g, '#8f8778', 0, h * 0.79, w, h * 0.21); for (const x of [0.08, 0.6]) box(g, '#3a1a20', w * x, h * 0.83, w * 0.14, h * 0.12); scrawl(g, w * 0.27, h * 0.82, w * 0.28, h * 0.13, '#3c3a36', 2, 3), scrawl(g, w * 0.78, h * 0.82, w * 0.18, h * 0.1, '#6c2f38', 2, 8);
}
/** The big P is whole; of the letters after it the weather has left the lower parts. */
function torn(g, w, h) {
  ground(g, w, h, '#eceae4'); says(g, 'P', w * 0.09, h * 0.5, w * 0.17, 'plain', h * 1.02, '#d3344c', 800); says(g, 'ioneer', w * 0.58, h * 0.52, w * 0.74, 'plain', h * 0.88, '#d3344c', 800);
  const r = dice(23); for (let k = 0; k < 26; k++) box(g, '#eceae4', w * (0.2 + 0.76 * r()), h * (0.05 + 0.4 * r()), w * 0.05, h * 0.2); box(g, '#eceae4', w * 0.19, 0, w * 0.81, h * 0.22);
  for (let k = 0; k < 6; k++) box(g, '#c9c3a8', w * (0.24 + 0.125 * k), h * 0.74, w * 0.06, h * 0.1);
}
const black = (g, w, h) => { ground(g, w, h, '#eceae4'), box(g, '#211f1f', 0, h * 0.06, w, h * 0.88), strokes(g, w * 0.08, h * 0.2, w * 0.86, h * 0.58, '#eceae4', 7); const r = dice(9); for (let k = 0; k < 40; k++) box(g, '#8f8d88', w * r(), h * (r() > 0.5 ? 0.06 : 0.84), 5, h * 0.08); };
const number = (g, w, h) => { ground(g, w, h, '#eceae4'), (g.fillStyle = '#2c2b2b'), g.beginPath(), g.arc(w * 0.08, h * 0.55, h * 0.17, 0, 7), g.fill(), box(g, '#2c2b2b', w * 0.02, h * 0.3, w * 0.12, h * 0.1); strokes(g, w * 0.2, h * 0.12, w * 0.76, h * 0.32, '#3a3939', 3), strokes(g, w * 0.2, h * 0.56, w * 0.76, h * 0.32, '#3a3939', 6); };
function stand(g, w, h) {
  ground(g, w, h, '#e9e8e4'), (g.strokeStyle = '#a9a8a4'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4), box(g, '#4d5358', w * 0.09, h * 0.2, w * 0.82, h * 0.3), box(g, '#e6e2da', w * 0.11, h * 0.225, w * 0.78, h * 0.25), logo(g, w * 0.5, h * 0.36, w * 0.74, h * 0.24);
  says(g, 'ΠΑΡΚΕΤΑ - ΞΥΛΕΙΑ - ΣΚΑΛΕΣ', w * 0.5, h * 0.61, w * 0.86, 'plain', h * 0.09, '#3c4a63'), says(g, 'ΒΕΡΝΙΚΙΑ - ΚΟΛΛΕΣ', w * 0.5, h * 0.73, w * 0.7, 'plain', h * 0.09, '#3c4a63'), strokes(g, w * 0.14, h * 0.83, w * 0.72, h * 0.06, '#3c4a63', 4);
}
const grille = (g, w, h) => { ground(g, w, h, '#262524'); for (let k = 0; k <= 4; k++) box(g, '#45423e', (w * k) / 4 - 2, 0, 4, h); lattice(g, 0, h * 0.45, w, h * 0.55, '#5d5a55', 6); box(g, '#d8cfb9', 0, h * 0.36, w, h * 0.09), strokes(g, w * 0.03, h * 0.385, w * 0.36, h * 0.035, '#4b463e', 5), says(g, 'PIONEER', w * 0.72, h * 0.408, w * 0.3, 'plain', h * 0.045, '#37332d'); box(g, '#e4dfd6', w * 0.3, h * 0.53, w * 0.09, h * 0.09); };

const BROWN = 0x826654, PALE = 0xcabfae, SLATE = 0x8b8c8a, WOOD = 0x633f29;
const pillars = [0.1, 5.1, 11.4];
const arcade = {
  name: 'liosion-atalantis arcade', at: AT, seed: 20771, levels: 6, gf: 5.2, fh: 3.1, back: 0, first: 1, sun: false, paint: BROWN, slab: [0.3, PALE], worn: 0.25,
  flats: { rail: 'glass', iron: SLATE, cloth: false },
  ring: [[-13.9, -26.4, 1], [-14.2, -6.6, 1], [-25.8, -6.9, 0], [-25.6, -17.2, 2], [-21.4, -17.1, 2], [-21.2, -26.5, 0]],
  frames: { L: { wall: 0 }, T: { wall: 1 }, A: { wall: 0, from: [0, -4.6], to: [19.8, -4.6] }, end: { wall: 0, from: [19.8, -4.6], to: [19.8, 0] }, south: { wall: 0, from: [-0.3, 6.6], to: [-0.3, 8.4] }, north: { wall: 0, from: [-0.18, 8.4], to: [-0.18, 6.6] } },
  storeys: { 0: [[6, 'flats'], [12.6, 'flats'], [17.4, 'flats'], [19.8, 'blind']], 1: [[5.8, 'flats'], [11.6, 'flats']] },
  plain: [['T', 0, 7, -0.8, 5.2, 0, 0x541621], ['A', 0, null, -0.8, 5.2, 0, 0xb6a68e], ['end', 0, null, -0.8, 5.2, 0, 0xc4b9a6]],
  boxes: [
    ...pillars.flatMap((u) => [['L', u, u + 0.6, u < 6 ? 2.4 : -0.8, 4.8, -0.7, -0.1, 0xc9b8a2], ...(u < 6 ? [['L', u - 0.06, u + 0.66, -0.8, 2.4, -0.76, -0.04, WOOD]] : [])]),
    ['L', 17.5, 18.8, -0.8, 5.2, -0.9, 0, 0xcfc8bb], ['L', 0, 19.8, 4.75, 5.2, -0.35, 0, 0x7a5b49], ['T', 7, 11.55, 4.75, 5.2, -0.35, 0, 0x7a5b49],
    ['L', -1.4, 17.4, 5.05, 5.3, 0, 1.42, PALE], ['T', -0.1, 13, 5.06, 5.29, 0, 1.4, PALE], ['L', -1.42, 17.4, 5.3, 6.5, 1.3, 1.42, 0xe4e1da], ['T', -0.1, 12.9, 5.3, 6.5, 1.3, 1.4, 0xe4e1da],
    ['L', -0.3, -0.18, 2.2, 3.4, 6.6, 8.4, 0xdcdbd6], ['L', -0.31, -0.17, -0.4, 3.5, 8.4, 8.54, 0xe4e3de],
  ],
  floors: [['L', [[0, 0], [19.8, 0], [19.8, -4.6], [0, -4.6]], 5.18, false, 0x9a8c7a]],
  cloths: [['L', 6, 17, 11.2, 1.3, 0.5, 0xb5853c], ['L', 5.6, 12.4, 14.3, 1.6, 0.9, 0xc98a72], ['L', 12.6, 17, 14.3, 1.6, 1, 0xc7932c], ['L', 6.6, 12.4, 17.4, 1.3, 0.5, 0xc99a45], ['T', 0.6, 5.6, 14.3, 1.5, 0.8, 0xc2954c], ['T', 5.9, 11.2, 11.2, 1.3, 0.5, 0xb98638]],
  rails: [['L', 0.6, 3.2, 10.2, -0.1, 1, 'bars', 0xb9b6ae], ['L', 5.2, 8, 10.2, -0.1, 1, 'bars', 0x9c5c33]],
  boards: [
    ['A', 0.05, 7.25, 0.05, 4.95, 0.06, 'liosion-atalantis stepwood', 0.12], ['A', 7.35, 16.75, 0.05, 4.95, 0.06, 'liosion-atalantis gates'], ['A', 16.8, 19.75, 0.05, 4.75, 0.06, 'liosion-atalantis grille'], ['T', 0.05, 6.95, -0.1, 4.9, 0.06, 'liosion-atalantis side'],
    ['L', -0.7, 5.1, 5.35, 6.45, 1.45, 'liosion-atalantis torn', 0], ['L', 5.7, 10.4, 5.35, 6.45, 1.45, 'liosion-atalantis black', 0], ['L', 11.4, 17.1, 5.35, 6.45, 1.45, 'liosion-atalantis number', 0],
    ['T', 0, 4.6, 5.35, 6.45, 1.43, 'liosion-atalantis torn', 0], ['T', 4.9, 8.9, 5.35, 6.45, 1.43, 'liosion-atalantis black', 0], ['T', 9.2, 12.8, 5.35, 6.45, 1.43, 'liosion-atalantis number', 0],
    ['south', 0.02, 1.78, 2.22, 3.38, 0.03, 'liosion-atalantis stand', 0], ['north', 0.02, 1.78, 2.22, 3.38, 0.03, 'liosion-atalantis stand', 0],
  ],
  pictures: { 'liosion-atalantis stepwood': [500, 340, stepwood], 'liosion-atalantis gates': [480, 250, gates], 'liosion-atalantis grille': [220, 230, grille], 'liosion-atalantis side': [320, 232, side], 'liosion-atalantis torn': [440, 100, torn], 'liosion-atalantis black': [300, 80, black], 'liosion-atalantis number': [280, 70, number], 'liosion-atalantis stand': [230, 152, stand] },
  glows: [['A', 3.4, 1.4, 3.2, 3, 2, 0.7]],
  street: [
    ['clear', 'L', 11.4, 10.8, 2, 'tree'], ['clear', 'L', 19.9, 11.1, 2, 'tree'],
    ['orange', 'T', 1.8, 1.1, 1], ['orange', 'T', 5.8, 1.5, 1.1], ['orange', 'T', 11.8, 1.4, 1.1], ['orange', 'T', -1.5, 1.1, 1], ['orange', 'T', -6, 1.2, 1.1],
    ['mulberry', 'L', 8.9, 26, 1], ['mulberry', 'L', 19.4, 26, 1.1], ['mulberry', 'L', -3.6, 26, 0.5], ...Array.from({ length: 16 }, (_, k) => ['thicket', 'L', 26 - 2.1 * k, 27.3, 0.3]),
  ],
};

const plates = (list) => (g, w, h) => { ground(g, w, h, '#b9b5ab'); const b = w / list.length; list.forEach(([text, col], k) => (box(g, '#dfddd6', k * b + 2, 2, b - 4, h - 4), says(g, text, (k + 0.5) * b, h * 0.54, b * 0.8, 'plain', h * 0.5, col, 800))); };
function shutters(g, w, h) { // 11.9 m by 2.8 m
  const m = w / 11.9; ground(g, w, h, '#a59c8c'); const X = [[0.05, 2.6], [3.1, 6.05], [6.55, 9.7], [9.85, 11.85]];
  X.forEach(([a, z], k) => { box(g, k === 2 ? '#9fa6ab' : '#a3a19b', a * m, 0, (z - a) * m, h); if (k === 2) for (let j = 0; j < 3; j++) scrawl(g, (a + 0.25) * m, h * 0.16, (z - a - 0.6) * m, h * 0.55, ['#3e63a8', '#7d9bd0', '#1f2c4a'][j], [16, 7, 2.5][j], 21); else scrawl(g, (a + 0.1) * m, h * 0.12, (z - a - 0.2) * m, h * 0.62, '#26262a', 3.5, 30 + k), scrawl(g, (a + 0.2) * m, h * 0.3, (z - a - 0.5) * m, h * 0.6, '#33333a', 2.5, 41 + k);
    for (let y = 0; y < h; y += 5) box(g, 'rgba(50,48,46,.35)', a * m, y, (z - a) * m, 1.5); });
  scrawl(g, 2.68 * m, h * 0.1, 0.34 * m, h * 0.8, '#d8602c', 4, 2), box(g, '#2f5fa6', 6.12 * m, h * 0.05, 0.36 * m, h * 0.1), says(g, '147', 6.3 * m, h * 0.1, 0.3 * m, 'plain', h * 0.07, '#ffffff');
}
const banner = (top, big, foot, note) => (g, w, h) => { ground(g, w, h, '#c8323a'), box(g, '#34406e', 0, 0, w, h * 0.27), box(g, '#dcdde0', 0, h * 0.72, w, h * 0.28), says(g, top, w * 0.42, h * 0.15, w * 0.8, 'plain', h * 0.2, '#f2f0ec'), says(g, big, w * (note ? 0.42 : 0.5), h * 0.5, w * (note ? 0.78 : 0.95), 'plain', h * 0.42, '#f6f2ee', 800), says(g, foot, w * 0.46, h * 0.87, w * 0.86, 'plain', h * 0.17, '#34406e'); if (note) box(g, '#34406e', w * 0.84, 0, w * 0.16, h * 0.72), says(g, 'ΛΙΟΣΙΩΝ', w * 0.92, h * 0.2, w * 0.14, 'plain', h * 0.17, '#fff'), says(g, '147', w * 0.92, h * 0.5, w * 0.13, 'plain', h * 0.32, '#fff', 800); };

const BEIGE = 0xcbb795;
const batteries = {
  name: 'liosion-atalantis batteries', at: AT, seed: 13288, levels: 5, gf: 4.6, fh: 3, back: 0, first: 1, sun: false, paint: BEIGE, slab: [0.2, 0xd6cdbb], worn: 0.3,
  flats: { rail: 'bars', iron: 0x6d675e, cloth: 0x5a6680, stripes: false },
  ring: [[-32.1, 3.4, 1], [-15.9, 4.7, 1], [-16.2, 16.7, 0], [-24, 16.7, 2], [-25.7, 16.5, 2], [-25.6, 11.5, 2], [-32.6, 11.2, 0]],
  frames: { N: { wall: 0 }, L: { wall: 1 } },
  storeys: { 0: [[5.4, 'flats'], [10.8, 'flats'], [16.25, 'flats']], 1: [[6, 'flats'], [12, 'flats']] },
  plain: [['L', 0, null, -0.8, 4.6, 0, 0x5c564e], ['N', 0, null, -0.8, 4.6, 0, 0xa3947b, 0.5]],
  panes: [['N', 7, 8.6, 0, 2.5, 0.05, DOOR]],
  boxes: [['L', 0, 12, 2.72, 3.14, 0, 0.12, 0xb9b5ab]],
  cloths: [['L', 0.05, 5.95, 4.5, 1.4, 0.5, 0x59637c], ['L', 6.05, 11.9, 4.5, 1.4, 0.5, 0x525d78], ['L', 3.6, 7.6, 7.4, 1.6, 1.2, 0x66718a], ['L', 7.8, 11.8, 7.4, 1.7, 1.1, 0x5f6b86], ['L', 0.2, 3.4, 7.4, 1.4, 0.6, 0x4b5b7c], ['L', 5.6, 11.8, 10.4, 1.2, 0.35, 0x4a5f86], ['L', 5.6, 11.8, 13.4, 1.2, 0.35, 0x4a5f86], ['L', 0.2, 11.8, 16.4, 1.3, 0.35, 0x4a628c]],
  boards: [
    ['L', 0.05, 11.95, 0, 2.7, 0.05, 'liosion-atalantis shutters', 0],
    ['L', 0.1, 3.7, 2.74, 3.12, 0.15, 'liosion-atalantis left', 0], ['L', 4.4, 8.2, 2.72, 3.14, 0.16, 'liosion-atalantis red', 0], ['L', 8.25, 11.9, 2.74, 3.12, 0.15, 'liosion-atalantis right', 0], ['L', 4.3, 8.7, 3.2, 4.05, 0.08, 'liosion-atalantis fitting', 0],
    ['L', 1.7, 5.9, 3.2, 3.98, 1.43, 'liosion-atalantis battery', 0], ['L', 6.6, 10.8, 3.2, 3.98, 1.43, 'liosion-atalantis electric', 0], ['N', 1, 4, 0, 2.7, 0.05, 'liosion-atalantis roller', 0], ['N', 11, 14.4, 0, 2.7, 0.05, 'liosion-atalantis roller', 0],
  ],
  pictures: {
    'liosion-atalantis shutters': [690, 157, shutters], 'liosion-atalantis left': [380, 40, plates([['Panasonic', '#27324f'], ['SONY', '#2b4f94'], ['JVC', '#26262a'], ['Pioneer', '#c5333f']])], 'liosion-atalantis right': [380, 40, plates([['cobra', '#b3322f'], ['BETA', '#33343a'], ['HANKOOK', '#23242a'], ['FUJITSU TEN', '#b8433c']])],
    'liosion-atalantis red': plate(400, 46, '#a92c33', [['ΗΧΟΣΥΣΤΗΜΑΤΑ - ΣΥΝΑΓΕΡΜΟΙ - ΜΠΑΤΑΡΙΕΣ', 0.3, 'plain', 18, '#f0ece6'], ['ΑΥΤΟΚΙΝΗΤΩΝ', 0.75, 'plain', 18, '#f0ece6']]),
    'liosion-atalantis fitting': [420, 82, (g, w, h) => { ground(g, w, h, '#2d2926'), strokes(g, w * 0.2, h * 0.08, w * 0.6, h * 0.18, '#a89f90', 8), says(g, 'ΤΟΠΟΘΕΤΗΣΗ - ΠΩΛΗΣΗ - SERVICE', w / 2, h * 0.48, w * 0.94, 'plain', h * 0.23, '#b9b0a0'), says(g, 'ΧΟΝΔΡΙΚΗ - ΛΙΑΝΙΚΗ', w / 2, h * 0.78, w * 0.7, 'plain', h * 0.22, '#b9b0a0'); }],
    'liosion-atalantis battery': [440, 82, banner('ΚΕΝΤΡΟ   ΠΩΛΗΣΗ ΧΟΝΔΡΙΚΗ - ΛΙΑΝΙΚΗ', 'ΜΠΑΤΑΡΙΑΣ', 'ΑΥΤΟΚΙΝΗΤΩΝ - ΦΟΡΤΗΓΩΝ - ΣΚΑΦΩΝ', true)], 'liosion-atalantis electric': [440, 82, banner('ΕΠΙΣΚΕΥΕΣ R/CD', 'ΗΛΕΚΤΡΟΛΟΓΕΙΟ ΑΥΤΟΚΙΝΗΤΩΝ', 'ΤΟΠΟΘΕΤΗΣΕΙΣ ΣΥΝΑΓΕΡΜΩΝ - ΗΧΟΣΥΣΤΗΜΑΤΩΝ', false)],
    'liosion-atalantis roller': [120, 100, (g, w, h) => { ground(g, w, h, '#827c71'); for (let y = 2; y < h; y += 5) box(g, '#5f5a52', 0, y, w, 1.5); }],
  },
  street: [
    ['clear', 'L', 0.8, 10.8, 2, 'tree'], ['clear', 'L', 9.3, 11.2, 2, 'tree'],
    ['orange', 'N', 0.7, 1.4, 1.1], ['orange', 'N', 5.5, 1.4, 1], ['orange', 'N', 10.2, 1.4, 1], ['mulberry', 'L', 5.7, 26, 0.5], ...[1, 3.1, 5.2, 7.3, 9.4, 11.5].map((u) => ['thicket', 'L', u, 27.3, 0.3]),
  ],
};

function easyGlass(g, w, h) { // 6.4 m by 2.75 m
  const m = w / 6.4; ground(g, w, h, '#33504e'); for (let y = h * 0.2; y < h; y += 5) box(g, 'rgba(20,40,40,.45)', 0, y, w, 2);
  box(g, '#dfe0dc', 0, 0, w, h * 0.17); for (const x of [0.3, 4.7, 5.6]) box(g, '#6b6f74', x * m, h * 0.01, 0.65 * m, h * 0.15), box(g, '#2f3338', (x + 0.15) * m, h * 0.05, 0.3 * m, h * 0.1);
  says(g, 'ΠΡΑΚΤΟΡΕΙΟ ΑΣΦΑΛΕΙΩΝ', 3.2 * m, h * 0.085, 1.6 * m, 'plain', h * 0.09, '#3b4a86');
  for (const x of [1.2, 4.25]) box(g, '#83807a', x * m, h * 0.2, 1.25 * m, h * 0.8), box(g, '#26413f', (x + 0.13) * m, h * 0.26, 0.99 * m, h * 0.7), box(g, '#83807a', (x + 0.13) * m, h * 0.62, 0.99 * m, 3);
  for (const x of [0, 2.6, 3.4, 6.35]) box(g, '#5c6b69', x * m, h * 0.17, 3, h); box(g, '#e6e8e2', 0.85 * m, h * 0.4, 0.22 * m, h * 0.08), box(g, '#e6e8e2', 2.65 * m, h * 0.42, 0.25 * m, h * 0.08);
}
const easyName = (g, w, h) => { ground(g, w, h, '#cdbfa3'), (g.strokeStyle = '#d3b62e'), (g.lineWidth = 6), g.beginPath(), g.ellipse(w * 0.4, h * 0.34, h * 0.3, h * 0.26, 0, 0, 7), g.stroke(), says(g, 'ΕΑΣΥ', w * 0.47, h * 0.36, w * 0.24, 'plain', h * 0.36, '#2f3136', 800), says(g, 'ΕΤΑΙΡΕΙΑ ΑΣΦΑΛΙΣΤΙΚΩΝ - ΣΥΜΒΟΥΛΕΥΤΙΚΩΝ ΥΠΗΡΕΣΙΩΝ', w / 2, h * 0.82, w * 0.95, 'plain', h * 0.17, '#33353a'); };

const SAND = 0xcfb48a, WHITE = 0xe3e1dc;
const easy = {
  name: 'liosion-atalantis easy', at: AT, seed: 13287, levels: 5, gf: 5.2, fh: 3.2, back: 0, first: 9, sun: false, paint: SAND, slab: [0.2, WHITE],
  ring: [[-16.2, 16.7, 1], [-16.3, 25.6, 0], [-24, 25.9, 2], [-24, 16.7, 0]],
  frames: { L: { wall: 0 } },
  storeys: { 0: [[8.9, 'blind']] },
  plain: [['L', 0, 1.35, -0.8, 5.2, 0, 0xa98a80], ['L', 1.35, null, -0.8, 5.2, 0, 0xc6b79a]],
  // the upper storeys stand over the pavement on pillars: a box, since the ring may not
  boxes: [
    ['L', 0, 8.9, 5.2, 19.5, 0, 1.7, SAND], ['L', 0, 8.92, 5.15, 6.5, 1.7, 1.95, WHITE], ['L', 0, 8.92, 18.3, 19.7, 1.7, 1.92, WHITE], ['L', 3.7, 5.2, 18.2, 19.95, 1.92, 2, 0xcfc7b4],
    ...[0, 2.2, 4.4, 6.6, 8.3].map((u) => ['L', u, u + 0.6, 6.5, 18.3, 1.7, 1.9, WHITE]), ['L', 7.85, 8.9, -0.8, 5.15, 0.8, 1.7, 0xdad8d3], ['L', 0, 8.9, 4.75, 5.15, 0, 0.08, 0x8b4a35],
  ],
  panes: [0, 1, 2, 3].map((k) => ['L', 0.6, 8.3, 7.5 + 3 * k, 9 + 3 * k, 1.74, BIG, OFFICE, 4, k + 1]),
  boards: [['L', 1.4, 7.8, 0.05, 2.8, 0.05, 'liosion-atalantis glass', 0.06], ['L', 1.4, 7.8, 2.9, 4.2, 0.05, 'liosion-atalantis easy', 0], ['L', 0.15, 8.75, 5.3, 6.35, 1.98, 'liosion-atalantis company', 0]],
  pictures: { 'liosion-atalantis glass': [448, 192, easyGlass], 'liosion-atalantis easy': [512, 104, easyName], 'liosion-atalantis company': [600, 73, (g, w, h) => { ground(g, w, h, '#dfe0de'), strokes(g, w * 0.08, h * 0.2, w * 0.36, h * 0.22, '#4a5a88', 6), says(g, 'ΥΠΗΡΕΣΙΩΝ ΑΥΤΟΔΙΟΙΚΗΣΗΣ', w * 0.69, h * 0.32, w * 0.46, 'plain', h * 0.3, '#4a5a88'), says(g, 'ΑΝΩΝΥΜΗ ΑΝΑΠΤΥΞΙΑΚΗ ΕΤΑΙΡΕΙΑ - ΟΤΑ', w / 2, h * 0.74, w * 0.8, 'plain', h * 0.3, '#4a5a88'); }] },
  street: [['clear', 'L', 1.1, 10.2, 2, 'tree']],
};

const cafe = (name) => (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#59615b'), f.addColorStop(1, '#23282a'), (g.fillStyle = f), g.fillRect(0, 0, w, h); for (let x = 4; x < w; x += 13) box(g, '#c4c9c4', x, h * 0.05, 6 + (x % 3) * 2, h * (0.12 + 0.03 * (x % 4))); for (let k = 0; k < 5; k++) box(g, k % 2 ? '#8fae5a' : '#b9b2a6', w * (0.1 + 0.18 * k), h * 0.72, w * 0.08, h * 0.15); if (name) says(g, 'STREAT', w * 0.5, h * 0.4, w * 0.86, 'plain', h * 0.2, '#e9ece8', 800), says(g, 'CAFE', w * 0.5, h * 0.58, w * 0.6, 'plain', h * 0.17, '#e9ece8', 800); for (let k = 0; k <= 4; k++) box(g, '#8b8d8c', (w * k) / 4 - 1, 0, 2, h); };
const hours = (g, w, h) => { ground(g, w, h, '#5f6264'), (g.fillStyle = '#e9ebe7'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.48, 0, 7), g.fill(), (g.fillStyle = '#20302a'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.38, 0, 7), g.fill(), says(g, '24', w / 2, h * 0.43, w * 0.6, 'plain', h * 0.36, '#e9f2ea', 800), says(g, 'hours', w / 2, h * 0.68, w * 0.5, 'plain', h * 0.16, '#e9f2ea'); };

const BONE = 0xe0dccd, MARBLE = 0xc9c1b6, TEAL = 0x2f5870, GREY = 0x5f6569;
const tower = {
  name: 'liosion-atalantis tower', at: AT, seed: 20772, levels: 7, gf: 5.4, fh: 2.6, back: 0, first: 9, sun: false, paint: GREY, slab: [0.2, GREY],
  ring: [[-27.8, -38.3, 0], [-14, -38, 1], [-13.9, -26.4, 0], [-28, -26.6, 2]],
  frames: { L: { wall: 1 }, A: { wall: 1, from: [0, -3.4], to: [7.9, -3.4] }, left: { wall: 1, from: [0, 0], to: [0, -3.4] }, right: { wall: 1, from: [7.9, -3.4], to: [7.9, 0] }, front: { wall: 1, from: [8.4, 7.2], to: [11.6, 7.2] }, flank: { wall: 1, from: [8.4, 0], to: [8.4, 7.2] } },
  storeys: { 1: [[11.6, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.4, 0, 0x4a4641], ['left', 0, null, -0.8, 5.4, 0, MARBLE], ['right', 0, null, -0.8, 5.4, 0, MARBLE], ['L', 7.9, null, -0.8, 5.4, 0, GREY]],
  floors: [['L', [[0, 0], [7.9, 0], [7.9, -3.4], [0, -3.4]], 5.38, false, 0xb9ad98]],
  boxes: [
    ['L', 0, 1.1, -0.8, 5.4, -0.9, 0, MARBLE], ['L', 6.9, 7.9, -0.8, 5.4, -0.9, 0, MARBLE], ['L', 0, 1.1, 5.4, 9, 0, 0.25, MARBLE], ['L', 6.9, 7.9, 5.4, 9, 0, 0.25, MARBLE],
    ['L', 0, 7.9, 9, 9.8, 0, 0.6, BONE], ['L', 0, 7.9, 9.8, 11.8, 0, 0.5, BONE], ['L', 0, 0.8, 11.8, 22.5, 0, 0.6, BONE], ['L', 7.1, 7.9, 11.8, 22.5, 0, 0.6, BONE], ['L', 0.8, 7.1, 19.3, 20.1, 0, 0.6, BONE], ['L', 0, 7.9, 22.3, 23.7, 0, 0.6, BONE],
    ...Array.from({ length: 16 }, (_, k) => ['L', 0.85 + 0.4 * k, 1.03 + 0.4 * k, 10.05, 11.55, 0.5, 0.52, 0x4c4a45]),
    ['L', 0.8, 7.1, 11.8, 19.3, 0, 0.08, 0x9c7452], ...[0.8, 1.8, 2.83, 3.85, 4.88, 5.9, 6.75].map((u) => ['L', u, u + 0.35, 11.8, 19.3, 0.08, 0.6, TEAL]), ['L', 0.8, 7.1, 14, 14.4, 0.08, 0.2, 0x3a4a55], ['L', 0.8, 7.1, 18, 18.4, 0.08, 0.2, 0x3a4a55],
    ['L', 1.1, 6.9, 5.4, 6.4, 0, 0.5, 0xd2cabb], ['L', 1.1, 6.9, 6.4, 8.6, 0, 0.1, 0xbfae92], ...[1.1, 2.5, 3.95, 5.4, 6.75].map((u) => ['L', u, u + 0.15, 5.3, 8.8, 0.1, 0.62, TEAL]), ['L', 1.1, 6.9, 8.6, 8.8, 0.1, 0.6, TEAL],
    ...[[9.6, 11], [14.2, 15.8], [16.9, 18.3]].map(([a, z]) => ['L', 8.5, 11.6, a, z, 0, 0.5, 0xdedfdf]),
    ['L', 8.4, 11.6, -0.8, 3.9, 0, 7.2, 0x55585a], ['L', 8.25, 11.6, 3.5, 3.95, 0, 7.4, 0x77797a], ['L', 8.3, 8.6, -0.8, 3.5, 7, 7.36, 0x77797a], ['L', 8.4, 11.6, -0.8, 0.35, 7.2, 7.36, 0x8a8c8c], ['L', 7.98, 8.28, 3.7, 4.9, 0, 0.45, 0xd8d8d2],
  ],
  panes: [['L', 0.8, 7.1, 20.1, 22.3, 0.05, WINDOW, OFFICE, 6, 6], ['L', 8.5, 11.6, 6.8, 9.4, 0.05, BIG, OFFICE, 3, 1], ['L', 8.5, 11.6, 11.3, 14, 0.05, BIG, OFFICE, 3, 3]],
  rails: [['L', 1, 4, 10.2, -0.1, 1, 'bars', 0xa5602f], ['L', 5, 7.6, 10.2, -0.1, 1, 'bars', 0xa5602f]],
  boards: [['A', 1.1, 4, 0.05, 4.7, 0.06, 'liosion-atalantis grille'], ['A', 4, 6.9, 0.05, 4.7, 0.06, 'liosion-atalantis grille'], ['front', 0.25, 3.15, 0.35, 3.45, 0.05, 'liosion-atalantis cafe', 0.35], ['flank', 0.3, 6.9, 0.35, 3.45, 0.05, 'liosion-atalantis cafeside', 0.3], ['front', 0, 0.8, 3.6, 4.4, 0.25, 'liosion-atalantis hours', 0.4]],
  pictures: { 'liosion-atalantis grille': [220, 230, grille], 'liosion-atalantis cafe': [250, 267, cafe(true)], 'liosion-atalantis cafeside': [330, 155, cafe(false)], 'liosion-atalantis hours': [90, 90, hours] },
  glows: [['front', 1.6, 1.4, 3, 2.4, 1.9, 1]],
  street: [['clear', 'L', 0.1, 11.1, 2, 'tree'], ['clear', 'L', 8.6, 11.4, 2, 'tree'], ['bush', 'L', 7.6, 1.8, 0.9], ['bush', 'L', 7.6, 3.4, 1], ['bush', 'L', 7.6, 5, 1.1], ['planter', 'L', 7.7, 6.8], ['planter', 'L', 9.8, 8.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_16': { 20771: arcade, 13288: batteries, 13287: easy, 20772: tower } };
