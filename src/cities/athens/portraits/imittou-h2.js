// The Village Cinemas shopping centre on Υμηττού. Measured on Mapillary 775371430319992 and 469074891428438, looked over on 753505995767600 (all July 2022).
// The map draws the front as one straight wall 20.2 m long; in the photos two wings stand 1.15 m before the middle, so the ring is bent there and the 21.2 m measured are squeezed into the 20.2 of the map, lest the house run into its neighbour.
import { BIG, CLOTHES, SMALL, ground, says } from './draw.js';

const AT = [1207, 963];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const fall = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const NAVY = '#262a4e', INK = '#1f2130', RED = '#c9303a';

/** The runner of the gym, as a few strokes. */
const runner = (g, x, y, s) => {
  (g.strokeStyle = RED), (g.lineWidth = s * 0.13), (g.lineCap = 'round'), (g.lineJoin = 'round');
  g.beginPath(), g.moveTo(x + s * 0.5, y - s * 0.42), g.lineTo(x + s * 0.16, y - s * 0.22), g.lineTo(x - s * 0.28, y - s * 0.3), g.quadraticCurveTo(x - s * 0.62, y - s * 0.1, x - s * 0.3, y + s * 0.12), g.stroke();
  g.beginPath(), g.moveTo(x + s * 0.2, y - s * 0.2), g.lineTo(x + s * 0.12, y + s * 0.2), g.lineTo(x - s * 0.12, y + s * 0.42), g.stroke();
  (g.fillStyle = RED), g.beginPath(), g.arc(x + s * 0.3, y - s * 0.46, s * 0.1, 0, 7), g.fill();
};
const yava = (g, x, y, wide) => (says(g, 'YAVA', x, y, wide, 'plain', wide * 0.36, '#f2f0f0', 800), says(g, 'FITNESSCENTER', x, y + wide * 0.23, wide, 'plain', wide * 0.12, RED));

function village(g, w, h) {
  ground(g, w, h, NAVY);
  const cone = (a, b, top, foot, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo(w * a, h * top), g.lineTo(w * b, h * top), g.lineTo(w * 0.54, h * foot), g.lineTo(w * 0.47, h * foot), g.fill(); };
  cone(0.14, 0.86, 0.03, 0.41, '#c9ccd8'), cone(0.24, 0.83, 0.05, 0.39, '#8d93b4'), cone(0.35, 0.8, 0.06, 0.37, '#d9dbe3'), cone(0.46, 0.77, 0.07, 0.35, '#7d84a8');
  says(g, 'VILLAGE', w / 2, h * 0.54, w * 0.93, 'plain', h * 0.17, '#e8e6e0', 800), says(g, 'CINEMAS', w / 2, h * 0.7, w * 0.68, 'plain', h * 0.115, '#e8e6e0', 800);
}
function lidl(g, w, h) {
  ground(g, w, h, '#1f4f9e'); const disc = (r, col) => ((g.fillStyle = col), g.beginPath(), g.arc(w / 2, h / 2, w * r, 0, 7), g.fill());
  disc(0.45, '#d8232e'), disc(0.42, '#f5d21f');
  says(g, 'L', w * 0.2, h * 0.5, w * 0.2, 'plain', h * 0.24, '#1f4f9e', 800), says(g, 'DL', w * 0.68, h * 0.5, w * 0.36, 'plain', h * 0.24, '#1f4f9e', 800);
  (g.fillStyle = '#d8232e'), g.save(), g.translate(w * 0.38, h * 0.52), g.rotate(Math.PI / 4), g.fillRect(-w * 0.055, -w * 0.055, w * 0.11, w * 0.11), g.restore(), g.beginPath(), g.arc(w * 0.38, h * 0.37, w * 0.035, 0, 7), g.fill();
}
const banner = (g, w, h) => { ground(g, w, h, INK), runner(g, w * 0.5, h * 0.4, w * 0.6), yava(g, w * 0.5, h * 0.63, w * 0.84); };
const small = (g, w, h) => { ground(g, w, h, INK), runner(g, w * 0.26, h * 0.46, w * 0.3), yava(g, w * 0.68, h * 0.55, w * 0.46); };
const LIST = ['ΚΑΡΔΙΑΓΓΕΙΑΚΑ', 'ΜΗΧΑΝΗΜΑΤΑ', 'ΕΛΕΥΘΕΡΑ ΒΑΡΗ', 'ΟΜΑΔΙΚΑ', 'ΠΡΟΓΡΑΜΜΑΤΑ', 'ZUMBA', 'PILATES', 'YOGA', 'PERSONAL', 'TRAINING', 'FUNCTIONAL', 'TRX'];
function list(g, w, h) {
  ground(g, w, h, INK), runner(g, w * 0.26, h * 0.1, w * 0.3), yava(g, w * 0.7, h * 0.11, w * 0.48);
  LIST.forEach((t, k) => ((g.font = `700 ${h * 0.027}px sans-serif`), (g.fillStyle = '#e2e2e6'), (g.textAlign = 'left'), (g.textBaseline = 'middle'), g.fillText(t, w * 0.18, h * (0.24 + 0.058 * k), w * 0.74)));
}
const poster = (fish) => (g, w, h) => {
  const r = dice(fish ? 5 : 9); ground(g, w, h, '#d5dadb');
  if (fish) {
    for (let k = 0; k < 4; k++) { const x = w * (0.14 + 0.24 * k); fall(g, x - w * 0.06, 0, w * 0.12, h * 0.19, '#717c86', '#aab3b8'); (g.fillStyle = '#7d8890'), g.beginPath(), g.moveTo(x - w * 0.06, h * 0.18), g.lineTo(x + w * 0.06, h * 0.18), g.lineTo(x + w * 0.015, h * 0.23), g.lineTo(x + w * 0.08, h * 0.28), g.lineTo(x - w * 0.08, h * 0.28), g.lineTo(x - w * 0.015, h * 0.23), g.fill(); }
    for (let k = 0; k < 80; k++) { const a = 6.3 * r(), d = r() ** 0.6; (g.fillStyle = ['#39434d', '#59636c', '#2b333c'][k % 3]), g.beginPath(), g.ellipse(w * (0.5 + 0.4 * d * Math.cos(a)), h * (0.81 + 0.14 * d * Math.sin(a)), w * 0.055, w * 0.024, 6 * r(), 0, 7), g.fill(); }
  } else {
    for (const [x, y, a, b] of [[0.24, 0.02, 0.2, 0.28], [0.54, 0, 0.32, 0.31]]) (g.fillStyle = '#b98582'), g.fillRect(w * x, h * y, w * a, h * b), (g.fillStyle = '#d8bcb6'), g.fillRect(w * (x + a * 0.3), h * (y + 0.02), w * a * 0.2, h * b * 0.8);
    for (const [x, y] of [[0.24, 0.72], [0.7, 0.73], [0.1, 0.92], [0.5, 0.93]]) (g.fillStyle = '#c3b39a'), g.beginPath(), g.ellipse(w * x, h * y, w * 0.12, w * 0.13, 0, 0, 7), g.fill(), (g.fillStyle = '#a8665c'), g.beginPath(), g.ellipse(w * x, h * y, w * 0.07, w * 0.08, 0, 0, 7), g.fill();
  }
  (g.fillStyle = '#44626d'), g.fillRect(0, h * 0.36, w, h * 0.26), (g.fillStyle = '#f0d040'), g.beginPath(), g.arc(w / 2, h * 0.42, w * 0.06, 0, 7), g.fill();
  (g.strokeStyle = '#cfdadb'), (g.lineWidth = 2), g.strokeRect(w * 0.14, h * 0.47, w * 0.72, h * 0.08);
  if (fish) says(g, 'ΤΟ ΙΧΘΥΟΠΩΛΕΙΟ ΜΑΣ', w / 2, h * 0.512, w * 0.66, 'plain', h * 0.045, '#e8eeee'); else (g.fillStyle = '#cfdadb'), [0.22, 0.4, 0.62].forEach((x) => g.fillRect(w * x, h * 0.5, w * 0.14, 4));
};
// The builder cannot hollow out a wall above the ground floor, so the depth of the niche is painted; only the lantern in it is solid.
function niche(g, w, h) {
  ground(g, w, h, '#f3ead0'); const R = w * 0.47, arch = (r) => { g.beginPath(), g.moveTo(w / 2 - r, h), g.lineTo(w / 2 - r, w * 0.5), g.arc(w / 2, w * 0.5, r, Math.PI, 0), g.lineTo(w / 2 + r, h), g.closePath(); };
  arch(R + 5), (g.fillStyle = '#f3efe4'), g.fill(); arch(R - 3);
  const f = g.createLinearGradient(w / 2 - R, 0, w / 2 + R, 0); f.addColorStop(0, '#6f7078'), f.addColorStop(0.3, '#9b9a9e'), f.addColorStop(0.75, '#b9b7b6'), f.addColorStop(1, '#8f8f98'), (g.fillStyle = f), g.fill();
  g.save(), g.clip(); fall(g, 0, 0, w, h * 0.45, 'rgba(50,50,62,.6)', 'rgba(50,50,62,0)'); (g.strokeStyle = 'rgba(70,70,85,.45)'), (g.lineWidth = 2); for (const x of [0.24, 0.76]) g.beginPath(), g.moveTo(w * x, h * 0.2), g.lineTo(w * x, h), g.stroke(); g.restore();
}
const grille = (g, w, h) => { ground(g, w, h, '#d8cfb6'); (g.fillStyle = '#77715f'); for (let y = 2; y < h; y += 8) g.fillRect(0, y, w, 4); };
const berto = (g, w, h) => {
  ground(g, w, h, '#83837f'); for (const [r, c] of [[0.13, '#3d4468'], [0.08, '#a9a9a8'], [0.045, '#3d4468']]) (g.fillStyle = c), g.beginPath(), g.arc(w / 2, h * 0.3, h * r, 0, 7), g.fill();
  says(g, 'BERTO LUCCI', w / 2, h * 0.62, w * 0.9, 'slab', h * 0.19, '#383d5c', 500), says(g, 'MILANO', w / 2, h * 0.82, w * 0.4, 'plain', h * 0.08, '#383d5c');
};
/** Shoes and bags behind glass. */
function shoes(g, w, h) {
  const r = dice(23); ground(g, w, h, '#1c1a1c'), fall(g, 6, 6, w - 12, h - 12, '#5a4440', '#2a2526');
  for (let k = 0; k < 4; k++) { const y = h * (0.42 + 0.15 * k); (g.fillStyle = '#6d6763'), g.fillRect(w * 0.05, y, w * 0.9, 3); for (let x = w * 0.07; x < w * 0.9; x += w * 0.085) (g.fillStyle = ['#a32b2b', '#c9bda8', '#54402f', '#8d8a88', '#b98f55'][Math.floor(r() * 5)]), g.beginPath(), g.ellipse(x + 8, y - 6, 10, 5 + 4 * r(), 0.1, 0, 7), g.fill(); }
  (g.fillStyle = 'rgba(200,215,220,.1)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.35, 0), g.lineTo(w * 0.5, 0), g.lineTo(w * 0.25, h), g.fill();
  (g.fillStyle = '#6b6c70'); for (const x of [0, 0.62, 0.985]) g.fillRect(w * x, 0, 5, h);
}
/** The passage: a dark hall between two slanted windows, lamps in its ceiling. */
function passage(g, w, h) {
  ground(g, w, h, '#17161a'); fall(g, 0, 0, w, h * 0.17, '#2a2829', '#1d1b1d'), says(g, 'ΕΜΠΟΡΙΚΟ ΚΕΝΤΡΟ', w / 2, h * 0.1, w * 0.8, 'plain', h * 0.062, '#c4bdb0');
  const quad = (p, c) => { (g.fillStyle = c), g.beginPath(), p.forEach(([x, y]) => g.lineTo(w * x, h * y)), g.fill(); };
  quad([[0.24, 0.32], [0.78, 0.32], [0.78, 0.84], [0.24, 0.84]], '#241f1f'), quad([[0.24, 0.84], [0.78, 0.84], [1, 1], [0, 1]], '#4d4642');
  quad([[0, 0.18], [0.24, 0.32], [0.24, 0.84], [0, 0.99]], '#2b3238'), quad([[1, 0.18], [0.78, 0.32], [0.78, 0.84], [1, 0.99]], '#282d34');
  const r = dice(31); for (let k = 0; k < 12; k++) (g.fillStyle = ['#a33531', '#c7bba6', '#6c7f86'][k % 3]), g.fillRect(w * (k % 2 ? 0.03 + 0.15 * r() : 0.82 + 0.13 * r()), h * (0.48 + 0.3 * r()), w * 0.04, h * 0.08);
  (g.fillStyle = '#ffdf9e'); for (const [x, y] of [[0.3, 0.25], [0.42, 0.28], [0.55, 0.28], [0.68, 0.25], [0.4, 0.37], [0.5, 0.36], [0.62, 0.37]]) g.beginPath(), g.arc(w * x, h * y, 3.2, 0, 7), g.fill();
  (g.strokeStyle = '#b98a35'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.56, h * 0.62), g.lineTo(w * 0.76, h * 0.42), g.stroke(); (g.fillStyle = '#7a7672'); for (const x of [0.24, 0.51, 0.77]) g.fillRect(w * x, h * 0.32, 3, h * 0.52);
}
function gadget(g, w, h) {
  ground(g, w, h, '#d8392c'); const x = w * 0.2; (g.strokeStyle = '#a92a20'), (g.lineWidth = 3), g.strokeRect(w * 0.1, 2, w * 0.2, h - 4);
  (g.fillStyle = '#f4efe9'), g.beginPath(), g.arc(x, h * 0.4, h * 0.24, Math.PI, 0), g.fill(), g.fillRect(x - h * 0.34, h * 0.4, h * 0.68, h * 0.08), g.fillRect(x - h * 0.2, h * 0.52, h * 0.4, h * 0.32);
  (g.fillStyle = '#2a1a18'), g.fillRect(x - h * 0.22, h * 0.62, h * 0.44, h * 0.08); says(g, 'MR. GADGET', w * 0.65, h * 0.4, w * 0.56, 'plain', h * 0.36, '#f8f4ef', 800), says(g, 'MOBILE ACCESSORIES', w * 0.65, h * 0.75, w * 0.5, 'plain', h * 0.17, '#f8f4ef');
}
const hat = (g, w, h) => { ground(g, w, h, '#cf3b2a'); (g.fillStyle = '#4a1a1c'), g.beginPath(), g.arc(w / 2, h * 0.42, h * 0.2, Math.PI, 0), g.fill(), g.fillRect(w / 2 - h * 0.32, h * 0.42, h * 0.64, h * 0.07), g.beginPath(), g.ellipse(w / 2, h * 0.68, h * 0.24, h * 0.08, 0, 0, 7), g.fill(); };
const mm = (back, size) => [330, size, (g, w, h) => { ground(g, w, h, back), says(g, 'Man&Manetti', w / 2, h * 0.52, w * 0.72, 'slab', h * 0.4, '#d9d8dc', 500); }];

const CREAM = 0xf3ead0, WHITE = 0xf5f2ea, GREY = 0x9b9a9c, NAVYBLUE = 0x2a2d42;
/** A moulded frame about a panel. */
const edge = (f, a, z, y0, y1) => [[f, a, z, y1 - 0.12, y1, 0, 0.07, WHITE], [f, a, z, y0, y0 + 0.12, 0, 0.07, WHITE], [f, a, a + 0.12, y0 + 0.12, y1 - 0.12, 0, 0.07, WHITE], [f, z - 0.12, z, y0 + 0.12, y1 - 0.12, 0, 0.07, WHITE]];
const wing = (a, z) => [
  ['F', a - 0.02, z, 15.55, 15.95, 0, 0.4, WHITE], ['F', a, z, 14.3, 14.5, 0, 0.14, WHITE], ['F', a, z, 8.2, 8.5, 0, 0.2, WHITE], ['F', a, z, 4.8, 5.1, 0, 0.25, WHITE],
  ['F', a + 0.3, z - 0.3, 15.9, 16.7, -4, -0.6, WHITE],
];
const village_ = {
  name: 'imittou-h2 village', at: AT, seed: 13816, levels: 3, gf: 4.9, fh: 5.5, back: 0, first: 9, sun: false, paint: CREAM, slab: [0.2, WHITE], worn: 0.1,
  ring: [
    [-10.6, 2.7, 2], [-9.7, 2, 2], [-16.2, -7.1, 2], [-17.7, -6, 2], [-19.7, -8.8, 0], [-26.3, -4.1, 2], [-27.9, -6.4, 2], [-32.6, -3.1, 2], [-42.5, -16.9, 2], [-35, -22.2, 2], [-40.5, -29.9, 0], [-51.1, -22.3, 0],
    [-56.5, -29.8, 1], [-45.9, -37.3, 2], [-43.1, -33.4, 1], [-39.3, -36.2, 2], [-42, -40, 1], [-29.3, -49, 2], [-26.7, -45.4, 1], [-22.3, -48.5, 2],
    [8.3, -5.5, 1], [4.81, -3.03, 1], [4.145, -3.96, 1], [-4.99, 2.515, 1], [-4.325, 3.453, 1], [-8.2, 6.2, 0],
  ],
  frames: {
    b1: { wall: 12 }, b2: { wall: 14 }, b3: { wall: 16 }, b4: { wall: 18 }, R: { wall: 20 }, r: { wall: 21 }, C: { wall: 22 }, l: { wall: 23 }, L: { wall: 24 },
    F: { wall: 24, from: [0, 0], to: [20.22, 0] }, M: { wall: 24, from: [0, -1.15], to: [20.22, -1.15] },
    s1: { wall: 24, from: [3.86, 0.3], to: [3.86, 1.15] }, s2: { wall: 24, from: [3.94, 1.15], to: [3.94, 0.3] }, s3: { wall: 24, from: [16.36, 0.3], to: [16.36, 1.15] }, s4: { wall: 24, from: [16.44, 1.15], to: [16.44, 0.3] },
  },
  storeys: { 12: [[12.97, 'blind']], 14: [[4.75, 'blind']], 16: [[15.55, 'blind']], 18: [[5.37, 'blind']], 20: [[4.28, 'blind']], 21: [[1.15, 'blind']], 22: [[11.2, 'blind']], 23: [[1.15, 'blind']], 24: [[4.75, 'blind']] },
  plain: [...['b1', 'b2', 'b3', 'b4'].map((f) => [f, 0, null, -0.8, 4.9, 0, CREAM]), ...['L', 'C', 'R', 'l'].map((f) => [f, 0, null, -0.8, 4.9, 0, GREY]), ['r', 0, null, -0.8, 4.9, 0, 0x7d2320]],
  panes: [['M', 13, 15.75, 0.05, 2.9, 0.05, BIG, CLOTHES, 2], ['F', 16.6, 19.95, 0.05, 3.7, 0.05, BIG, SMALL, 2]],
  boxes: [
    ...wing(0, 4.75), ...wing(15.95, 20.2),
    ['M', 4.75, 15.95, 15.5, 15.85, 0, 0.3, WHITE], ['M', 4.75, 15.95, 14.3, 14.5, 0, 0.14, WHITE], ['M', 4.75, 8.75, 8.3, 8.55, 0, 0.18, WHITE], ['M', 12, 15.95, 8.3, 8.55, 0, 0.18, WHITE], ['M', 4.75, 15.95, 4.72, 5, 0, 0.28, WHITE],
    // Slices each a little shorter than the one below: the builder has no slanted wall for the gable.
    ['M', 4.9, 15.8, 15.8, 16.9, -2, -0.3, CREAM], ...Array.from({ length: 12 }, (_, k) => ['M', 4.9 + 0.44 * k, 15.8 - 0.44 * k, 16.9 + 0.1 * k, 17.02 + 0.1 * k, -2, -0.22 + 0.001 * k, WHITE]),
    ['M', 7.9, 8.6, 5, 15.5, 0, 0.12, WHITE], ['M', 12.18, 12.85, 5, 15.5, 0, 0.12, WHITE],
    ['F', 4.05, 4.73, 5.1, 15.55, 0, 0.1, WHITE], ['F', 0.02, 0.55, 5.1, 15.55, 0, 0.1, WHITE], ['F', 15.97, 16.55, 5.1, 15.55, 0, 0.1, WHITE], ['F', 19.75, 20.18, 5.1, 15.55, 0, 0.1, WHITE],
    ['F', 0, 0.3, -0.8, 4.8, 0, 0.15, GREY], ['F', 4.05, 4.75, -0.8, 4.8, 0, 0.15, GREY], ['F', 15.95, 16.5, -0.8, 4.8, 0, 0.15, GREY], ['F', 20, 20.2, -0.8, 4.8, 0, 0.15, GREY],
    ['M', 7.85, 8.55, -0.8, 4.72, 0, 0.2, GREY], ['M', 12.2, 12.85, -0.8, 4.72, 0, 0.2, GREY],
    ...edge('F', 0.95, 3.75, 9, 14.1), ...edge('F', 16.85, 19.6, 9, 14.1), ...edge('F', 0.95, 3.75, 5.6, 7.95), ...edge('F', 16.85, 19.6, 5.6, 7.95), ...edge('M', 5.3, 7.4, 8.8, 14.05), ...edge('M', 13.4, 15.5, 8.8, 14.05),
    ['M', 5.18, 7.22, 5.95, 8.02, 0, 0.18, 0x1f4a90], ['M', 9.08, 11.7, 10.08, 13.76, 0, 0.14, 0x262a4e], ['M', 13.28, 15.5, 5.9, 7.75, 0, 0.16, 0x1f2130],
    ['F', 3.87, 3.93, 6, 9.6, 0.3, 1.15, 0x1f2130], ['F', 16.37, 16.43, 6, 9.6, 0.3, 1.15, 0x1f2130],
    ...[3.9, 16.4].flatMap((u) => [5.85, 9.65, 14.75].map((y) => ['F', u - 0.03, u + 0.03, y, y + 0.06, 0.1, 1.3, 0x8d8f94])),
    ['M', 10.36, 10.4, 7.7, 8.5, 0.5, 0.54, 0x55565a],
  ],
  rounds: [['M', 10.38, 0.52, 0.42, 5.2, 7.45, 0xd6d5cc], ['M', 10.38, 0.52, 0.5, 7.4, 7.55, 0x8f9096], ['M', 10.38, 0.52, 0.36, 7.55, 7.75, 0x8f9096], ['M', 10.38, 0.52, 0.5, 5.1, 5.25, 0x8f9096], ['M', 10.38, 0.52, 0.33, 4.85, 5.1, 0x4f4a46]],
  cloths: [['F', 0.32, 4.02, 4.78, 1, 2.35, 0x83837f, 0.05], ['M', 4.85, 7.82, 4.68, 0.95, 2.25, 0x83837f, 0.05], ['M', 12.9, 15.85, 3.72, 0.6, 1.6, NAVYBLUE, 0.05], ['F', 16.55, 19.98, 3.8, 1.2, 1.3, 0xcf3b2a, 0.05]],
  rails: [['F', 0.1, 8.2, -0.1, 0.95, 6.2, 'bars', 0x3a3836], ['F', 10.6, 20.1, -0.1, 0.95, 6.2, 'bars', 0x3a3836]],
  boards: [
    ['F', 1.2, 3.5, 9.4, 13.85, 0.05, 'food', 0], ['F', 17.1, 19.35, 9.4, 13.85, 0.05, 'fish', 0], ['F', 1.2, 3.5, 6.1, 6.5, 0.04, 'grille', 0], ['F', 17.1, 19.35, 6.1, 6.5, 0.04, 'grille', 0], ['l', 0.25, 0.95, 11.9, 14.1, 0.04, 'grille', 0],
    ['M', 5.55, 7.15, 9.1, 13.85, 0.1, 'banner', 0], ['M', 13.65, 15.25, 9.1, 13.75, 0.1, 'list', 0], ['M', 9.08, 11.7, 10.08, 13.76, 0.17, 'cinema', 0.3], ['M', 5.18, 7.22, 5.95, 8.02, 0.21, 'lidl', 0.4], ['M', 13.28, 15.5, 5.9, 7.75, 0.19, 'small', 0.3],
    ['M', 10.24, 10.62, 5.95, 7, 0.96, 'gilt', 0], ['M', 8.8, 11.96, 5.01, 8.95, 0.05, 'niche', 0], ...['s1', 's2', 's3', 's4'].map((f) => [f, 0.02, 0.83, 6.02, 9.58, 0.03, 'list', 0]),
    ['F', 0.32, 4.02, 0, 4.78, 0.04, 'shoes', 0.2], ['M', 4.8, 7.82, 0, 4.7, 0.04, 'shoes', 0.2], ['M', 8.57, 12.18, 0, 4.7, 0.05, 'passage', 0.35],
    ['F', 0.7, 3.65, 2.65, 4.1, 0, 'berto', 0, 'cloth'], ['M', 5, 7.65, 2.65, 4.1, 0, 'berto', 0, 'cloth'], ['M', 12.95, 15.8, 2.4, 3.3, 0, 'mm', 0, 'cloth'], ['F', 17.4, 19.1, 2.7, 3.7, 0, 'hat', 0, 'cloth'],
    ['M', 12.88, 15.85, 3.82, 4.62, 0.12, 'mmsign', 0.2], ['F', 16.55, 19.95, 3.88, 4.72, 0.14, 'gadget', 0.4],
  ],
  pictures: {
    cinema: [262, 368, village], lidl: [200, 204, lidl], banner: [150, 445, banner], list: [160, 465, list], small: [222, 185, small], food: [160, 310, poster(false)], fish: [160, 310, poster(true)], niche: [270, 336, niche], grille: [60, 48, grille], gilt: [40, 110, (g, w, h) => { ground(g, w, h, '#c9b78a'); (g.fillStyle = '#a58a4c'); for (const x of [0.2, 0.45, 0.7]) g.fillRect(w * x, h * 0.3, w * 0.12, h * 0.55); g.fillRect(w * 0.12, h * 0.2, w * 0.76, h * 0.07); }],
    shoes: [330, 300, shoes], passage: [330, 420, passage], berto: [330, 170, berto], mm: mm('#2a2d42', 104), mmsign: mm('#23263a', 88), gadget: [380, 94, gadget], hat: [170, 120, hat],
  },
  glows: [['M', 10.4, 1.4, 3.4, 3, 2.6, 1.4], ['F', 18.2, 1.4, 3, 2.4, 2, 1]],
  street: [['clear', 'F', 6.7, 5.9, 1.5, 'tree'], ['mulberry', 'F', 1, 2.7, 1.3], ['mulberry', 'F', 18, 2.6, 0.45], ['bollard', 'F', 8.4, 6.2], ['bollard', 'F', 10.4, 6.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '22_30': { 13816: village_ } };
