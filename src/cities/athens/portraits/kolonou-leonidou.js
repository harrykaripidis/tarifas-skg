// Κολωνού with Λεωνίδου. Measured on Mapillary 511597480506791, 552398026302493, 150266800818235, 934162503932520 (the painted house), 1611040425932189, 350035237157022 (the white offices), 698928887921571, 1216597172497012
// (the offices with the round window), 3096484923924006, 968089473905526, 162596442838980 (the café), all April 2022. The photos of the painted house stand 2 to 3 m off along the street: its two pictures agree only when moved.
import { BIG, CAFE, OFFICE, ground, says } from './draw.js';

const AT = [-1157, -903];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const roller = (col, dark, tag) => (g, w, h) => {
  ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 6) g.fillRect(0, y, w, 2);
  if (tag) scrawl(g, w * 0.3, h * 0.42, w * 0.4, h * 0.2, '#b9b6ae', 3, 5);
};
/** Strokes that look like a tag and say nothing. */
function scrawl(g, x, y, w, h, col, thick, seed) {
  const r = dice(seed), n = Math.max(3, Math.min(6, Math.round((w / h) * 1.6))), b = w / n; (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round'), g.beginPath(); r();
  for (let k = 0; k < n; k++) {
    const l = x + b * (k + 0.1), z = l + b * 0.85, m = y + h * (0.35 + 0.3 * r()), low = y + h * (0.85 + 0.15 * r()), top = y + h * 0.15 * r();
    g.moveTo(l, low), g.lineTo(l + b * 0.2 * r(), top); r() < 0.5 ? (g.bezierCurveTo(z + b * 0.2, top, z, m, l + b * 0.1, m), g.lineTo(z, low)) : (g.lineTo(z, low), g.lineTo(z - b * 0.1, top)), g.moveTo(l, m), g.lineTo(z, m - h * 0.12);
  }
  g.stroke();
}
const blob = (g, pts, col, edge, thick) => {
  g.beginPath(); const n = pts.length, mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; g.moveTo(...mid(pts[n - 1], pts[0]));
  pts.forEach((p, k) => g.quadraticCurveTo(...p, ...mid(p, pts[(k + 1) % n]))); g.closePath(), (g.fillStyle = col), g.fill(); if (edge) (g.strokeStyle = edge), (g.lineWidth = thick), g.stroke();
};

/** The painted wall, 13.39 m long: each picture shows 6.7 m of it from `from` on. Heights as in the photo, where the wall is 5 m. */
const mural = (from) => (g, w, h) => {
  ground(g, w, h, '#d8bc90'); g.save(), g.scale(w / 6.7, h / 5), g.translate(-from, 0); const Y = (y) => 5 - y, r = dice(23), at = (l) => l.map(([x, y]) => [x, Y(y)]);
  const rect = (a, z, lo, hi, col) => ((g.fillStyle = col), g.fillRect(a, Y(hi), z - a, hi - lo));
  rect(0.3, 13.4, 0, 2.6, '#5c1d28'), rect(1.2, 8, 2.4, 3.05, '#5c1d28');
  for (const [a, z, lo, hi] of [[2, 5.1, 3.6, 4.4], [5.6, 6.8, 3.6, 4.5], [9.2, 11.5, 3.5, 4.6], [6.4, 8.1, 2.8, 3.5]]) for (let x = a; x < z; x += 0.17) rect(x, x + 0.18, lo - 0.35 * r(), hi - 0.5 * r(), '#571a26');
  rect(0.45, 4.35, 0.1, 2.7, '#84262a');
  blob(g, at([[0.5, 2.3], [1.4, 2.7], [2, 1.7], [2.7, 2.6], [4.1, 2.5], [4.2, 1.2], [3.4, 1.9], [2.6, 1.5], [2.2, 0.4], [1, 0.3]]), '#8d8c8c', '#17151a', 0.1);
  blob(g, at([[0.7, 1.9], [1.5, 2.2], [1.7, 0.9], [0.8, 0.5]]), '#201c22', '#c23a35', 0.07), blob(g, at([[2.3, 2.3], [3.1, 2.4], [3, 1.6], [2.4, 1.7]]), '#b5533f', '#1c181c', 0.07);
  (g.strokeStyle = '#e4dcd6'), (g.lineWidth = 0.07), g.beginPath(), g.arc(3.35, Y(0.85), 0.62, 0, 7), g.moveTo(3.35, Y(1.45)), g.lineTo(3.35, Y(0.25)), g.moveTo(3.35, Y(0.85)), g.lineTo(2.9, Y(0.45)), g.moveTo(3.35, Y(0.85)), g.lineTo(3.8, Y(0.45)), g.stroke();
  for (const [x, y, a] of [[1.4, 3.15, 1.25], [2.6, 3.65, 1]]) (g.fillStyle = '#6d6c70'), g.beginPath(), g.ellipse(x, Y(y), a / 2, 0.22, 0, 0, 7), g.fill(), scrawl(g, x - a * 0.38, Y(y) - 0.12, a * 0.76, 0.24, '#d4d2cf', 0.045, 3 + x * 10);
  scrawl(g, 3.25, Y(3.6), 0.9, 0.36, '#e39a24', 0.11, 41);
  rect(4.35, 7.85, 0.1, 2.35, '#6d3640'); // the grey clouds on both sides of the red tree
  for (const [a, s] of [[5.05, 1], [6.95, -1]]) blob(g, at([[a - 0.6, 1.9], [a, 2.2], [a + 0.6, 1.7], [a + 0.55 * s, 1], [a + 0.7, 0.4], [a - 0.1, 0.15], [a - 0.7, 0.5], [a - 0.35, 1.2]]), '#b9b5b6', '#4d8f99', 0.05), blob(g, at([[a - 0.3, 1.6], [a + 0.3, 1.7], [a + 0.2, 0.7], [a - 0.3, 0.6]]), '#96949a', '#e6e2e2', 0.04);
  (g.strokeStyle = '#b8272d'), (g.lineWidth = 0.12), g.beginPath(); for (const x of [5.3, 5.7, 6.4, 6.8]) g.moveTo(6.02, Y(0.2)), g.quadraticCurveTo(6.02, Y(1.2), x, Y(2.1)); g.stroke();
  for (const [a, z] of [[4.4, 5.2], [5.35, 6.25], [6.4, 7.15]]) rect(a, z, 2.46, 2.78, '#1d1a1e'), scrawl(g, a + 0.08, Y(2.72), z - a - 0.16, 0.2, '#ded9d6', 0.045, 60 + a * 7);
  blob(g, at([[7.9, 2.7], [8.8, 3.1], [9.6, 2.95], [10.5, 3.15], [11.6, 2.9], [12.7, 3], [13.25, 2.3], [13.1, 1.2], [13.3, 0.3], [11.8, 0.15], [10, 0.1], [8.3, 0.15], [8.1, 1.3]]), '#8c4a5c', '#efe6e6', 0.08);
  for (const [x, y, s] of [[8.5, 2.45, 0.35], [9.5, 2.5, 0.42], [10.4, 2.65, 0.35], [12.2, 2.4, 0.42], [12.8, 0.8, 0.4], [11.5, 0.6, 0.3]]) blob(g, at([[x - s, y + s], [x + s, y + s * 0.8], [x + s * 0.9, y - s], [x - s * 0.8, y - s * 0.7]]), '#6a2f45', '#e9d5d8', 0.055);
  for (let k = 0; k < 6; k++) (g.fillStyle = k % 2 ? '#e8e3e2' : '#1b181c'), g.beginPath(), g.moveTo(9.9 + k * 0.24, Y(1.5)), g.lineTo(10.14 + k * 0.24, Y(1.6)), g.lineTo(10.5 + k * 0.24, Y(0.15)), g.lineTo(10.26 + k * 0.24, Y(0.15)), g.fill();
  (g.fillStyle = '#d59aa2'), (g.strokeStyle = '#f3e8e8'), (g.lineWidth = 0.06), g.beginPath(), g.moveTo(9.2, Y(0.35)), g.lineTo(9.1, Y(1.25)), g.lineTo(11.5, Y(2.75)), g.lineTo(11.75, Y(2.1)), g.closePath(), g.fill(), g.stroke();
  g.save(), g.translate(9.4, Y(0.85)), g.rotate(-0.57), scrawl(g, 0.05, -0.32, 2.3, 0.6, '#f0b79a', 0.13, 77), g.restore();
  (g.strokeStyle = '#e07f25'), (g.lineWidth = 0.13), g.beginPath(); for (const x of [8.5, 8.75, 9]) g.moveTo(x, Y(1.45)), g.lineTo(x + 0.35, Y(2.45)); g.stroke(); rect(11.6, 11.95, 0.4, 1.8, '#c98a35'), scrawl(g, 11.62, Y(1.7), 0.3, 1.2, '#7c3b1c', 0.05, 9);
  for (const [x, y] of [[11.1, 2.9], [11.45, 2.7], [11.75, 2.5]]) (g.fillStyle = '#e59a72'), g.beginPath(), g.arc(x, Y(y), 0.17, 0, 7), g.fill(), (g.strokeStyle = '#3a1a22'), (g.lineWidth = 0.05), g.stroke();
  for (const [x, y, a] of [[7.6, 1.55, 1.3], [7.5, 1.1, 1.1], [7.4, 0.7, 0.9], [12.2, 2.4, 0.9], [12.1, 1.95, 1]]) scrawl(g, x, Y(y), a, 0.4, '#2f9dc4', 0.07, x * 13 + y * 7);
  for (const [a, z, lo] of [[4.3, 5.5, 3.02], [11.7, 12.5, 3.25]]) rect(a, z, lo, lo + 0.55, '#8f2f33'), rect(a + 0.08, z - 0.08, lo + 0.08, lo + 0.47, '#2a1c1d');
  const f = g.createLinearGradient(0, Y(0.5), 0, 5); f.addColorStop(0, 'rgba(40,30,28,0)'), f.addColorStop(1, 'rgba(40,30,28,.55)'), (g.fillStyle = f), g.fillRect(0, Y(0.5), 13.4, 0.5); g.restore();
};
/** Blue shutters behind a white grille. */
const grille = (g, w, h) => {
  ground(g, w, h, '#d8d2c4'), (g.fillStyle = '#33549a'), g.fillRect(6, 6, w - 12, h - 6), (g.fillStyle = '#233c74'); for (let y = 12; y < h; y += 7) g.fillRect(10, y, w / 2 - 14, 3), g.fillRect(w / 2 + 4, y, w / 2 - 14, 3);
  (g.fillStyle = '#e8e6e0'); for (let x = 6; x < w - 4; x += 13) g.fillRect(x, 4, 3, h - 6); for (const y of [0.08, 0.5, 0.92]) g.fillRect(2, h * y, w - 4, 4);
};
const redDoor = (g, w, h) => { ground(g, w, h, '#a3263a'), (g.fillStyle = '#1d1b1e'), g.fillRect(w * 0.16, h * 0.08, w * 0.68, h * 0.92), (g.fillStyle = '#2f2b30'), g.fillRect(w * 0.48, h * 0.08, 3, h); };
const teal = (g, w, h) => {
  ground(g, w, h, '#d8bc90'); (g.fillStyle = '#14524f'); for (let k = 0; k < 6; k++) g.fillRect((w * k) / 6, h * (0.03 + 0.05 * ((k * 3) % 4)), w / 6 + 1, h * 0.95);
  scrawl(g, w * 0.05, h * 0.16, w * 0.42, h * 0.72, '#0d2a26', 27, 19), scrawl(g, w * 0.05, h * 0.16, w * 0.42, h * 0.72, '#35c377', 17, 19), scrawl(g, w * 0.52, h * 0.2, w * 0.42, h * 0.64, '#0e2338', 25, 31), scrawl(g, w * 0.52, h * 0.2, w * 0.42, h * 0.64, '#2a86ad', 15, 31);
};
const panel = (g, w, h) => { ground(g, w, h, '#1fae9d'), scrawl(g, w * 0.1, h * 0.2, w * 0.8, h * 0.5, '#e9f3ef', 5, 8); };

const CREAM = 0xe6d6b8, SLAB = 0xcfc0a2, BLUE = 0x8ea3b8;
const rods = [0.12, 0.34, 0.56, 0.78, 0.98];
const painted = {
  name: 'kolonou-leonidou painted', at: AT, seed: 16930, levels: 2, gf: 4.25, fh: 3.4, back: 0, first: 1, sun: false, paint: CREAM, slab: [0.2, SLAB], worn: 0.35,
  ring: [[21.8, 4.4, 0], [10.2, 11, 1], [5.3, 2.7, 1], [16.9, -4, 0]],
  frames: { K: { wall: 1 }, G: { wall: 2 }, r1: { wall: 2, from: [13.39, 1.2], to: [13.99, 1.04] }, r2: { wall: 2, from: [13.99, 1.04], to: [14.43, 0.6] }, r3: { wall: 2, from: [14.43, 0.6], to: [14.59, 0] } },
  storeys: { 1: [[9.66, 'blind']], 2: [[13.39, 'blind']] },
  plain: [['K', 0, null, -0.8, 4.25, 0, 0xdcc49a], ['G', 0, null, -0.8, 4.25, 0, 0xd8bc90]],
  boxes: [
    ['G', 0, 13.39, 4.05, 4.3, 0, 1.25, SLAB], ['K', 0, 9.6, 4.05, 4.3, 0, 1.25, SLAB],
    ...rods.flatMap((y) => [['G', 0, 13.39, 4.3 + y, 4.34 + y, 1.18, 1.22, BLUE], ['K', 0, 9.6, 4.3 + y, 4.34 + y, 1.18, 1.22, BLUE], ...['r1', 'r2', 'r3'].map((f) => [f, 0, 0.62, 4.3 + y, 4.34 + y, -0.02, 0.02, BLUE])]),
    ...[0.05, 2.2, 4.4, 6.6, 8.8, 11, 13.3].map((u) => ['G', u, u + 0.05, 4.3, 5.35, 1.17, 1.23, BLUE]), ...[2.3, 4.7, 7.1, 9.5].map((u) => ['K', u, u + 0.05, 4.3, 5.35, 1.17, 1.23, BLUE]),
    ['G', -0.02, 13.5, 7.65, 7.9, -0.1, 0.12, 0xdccbab], ['K', -0.1, 9.66, 7.64, 7.89, -0.1, 0.12, 0xdccbab],
    ['G', 1, 3.6, 7.2, 7.32, 0, 0.6, SLAB], ['K', 0.4, 2.6, 7.2, 7.32, 0, 0.6, SLAB], ['K', 3.8, 6, 7.2, 7.32, 0, 0.6, SLAB],
    ...[['G', 0.4, 3.35], ['G', 7, 3.45], ['G', 8.2, 2.75], ['K', 0.15, 3.25], ['K', 1.2, 3.25], ['K', 4.4, 3.3], ['K', 2.9, 5.7], ['K', 6.3, 5.5]].map(([f, u, y]) => [f, u, u + 0.85, y, y + 0.55, 0.08, 0.38, 0xdad6cb]),
    ['K', 5.3, 6.1, 2.75, 3.2, 0, 0.05, 0x3b2325],
  ],
  rounds: [['G', 13.39, 0, 1.25, 4.05, 4.3, SLAB, 0, 90]],
  boards: [
    ['G', 0, 6.7, 0, 4.05, 0.05, 'mural left'], ['G', 6.7, 13.38, 0, 4.05, 0.05, 'mural right'],
    ['G', 1.6, 2.9, 4.35, 6.8, 0.05, 'grille'], ['G', 5.2, 6.9, 5.1, 6.8, 0.05, 'grille'], ['G', 9.8, 11.5, 5.1, 6.8, 0.05, 'grille'],
    ['K', 0.9, 2.1, 4.35, 6.8, 0.05, 'grille'], ['K', 4.3, 5.5, 4.35, 6.8, 0.05, 'grille'], ['K', 7.8, 9, 4.35, 6.8, 0.05, 'grille'],
    ['K', 0.3, 1.3, 0.8, 2.2, 0.06, 'panel'], ['K', 1.5, 2.6, 0, 2.5, 0.06, 'red door'], ['K', 2.7, 5.4, 0.1, 2, 0.05, 'teal'], ['K', 5.7, 6.8, 0, 2.6, 0.06, 'red door'], ['K', 7.4, 8.9, 0, 2.8, 0.06, 'red door'],
  ],
  pictures: { 'mural left': [670, 405, mural(0)], 'mural right': [670, 405, mural(6.7)], grille: [130, 200, grille], 'red door': [90, 200, redDoor], teal: [270, 190, teal], panel: [90, 126, panel] },
  street: [['orange', 'K', 7, 2.3, 1.2], ['orange', 'K', 12, 2.3, 1.2], ...[2.5, 4.3, 6.1, 7.9, 9.7, 11.5, 13.2].map((u) => ['bollard', 'G', u, 2])],
};

const WHITE = 0xe9e8e3, GREY = 0x67655f;
const vitruvius = (g, w, h) => {
  ground(g, w, h, '#e4e1da'); const y = h * 0.62; blob(g, [[4, y + 26], [w * 0.3, y - 14], [w * 0.7, y - 22], [w - 4, y + 16], [w - 4, y + 40], [6, y + 44]], '#3e9a4a'), (g.fillStyle = '#c22a4c'), g.fillRect(8, y + 12, w - 16, h * 0.13);
  (g.fillStyle = '#23605a'), g.fillRect(4, y + 12 + h * 0.13, w - 8, h * 0.2), scrawl(g, 14, y + 20, w - 28, h * 0.26, '#e8e2dd', 5, 12);
  (g.fillStyle = '#3a3836'), (g.font = `700 ${h * 0.045}px serif`), (g.textAlign = 'center'), (g.textBaseline = 'middle'); [...'VITRUVIUS'].forEach((c, k) => g.fillText(c, w * 0.66, h * (0.1 + 0.05 * k)));
};
const up = [0, 1, 2].map((k) => 4.6 + 3.15 * k);
const ribbon = (f, a, z, o, lift, n) => [...[...up, 14.05].map((y) => [f, a, z, y - 0.25 + lift, y + 0.85 + lift, 0, o, WHITE])];
const bays = [[-0.9, 4.2], [4.75, 9.3], [9.85, 13.5], [13.6, 17.3]];
const offices = {
  name: 'kolonou-leonidou offices', at: AT, seed: 32169, levels: 5, gf: 4.6, fh: 3.15, back: 1, first: 1, sun: false, paint: WHITE, slab: [0.2, WHITE],
  ring: [[-19.5, 15.1, 1], [-4, 5.9, 1], [-2.5, 8.4, 1], [-0.2, 7.1, 1], [4.9, 15.6, 2], [-12.9, 26.2, 0]],
  frames: {
    L: { wall: 0 }, N: { wall: 1 }, M: { wall: 2 }, K: { wall: 3 },
    A: { wall: 0, from: [-1.2, -2.9], to: [17.7, -2.9] }, B: { wall: 0, from: [-1.2, -12.7], to: [-1.2, -2.9] }, V: { wall: 0, from: [17.7, -2.9], to: [17.7, 0] }, back: { wall: 0, from: [-2.6, -12.7], to: [-1.2, -12.7] },
  },
  storeys: { 0: [[18.01, 'blind']], 1: [[2.87, 'blind']], 2: [[2.64, 'blind']], 3: [[9.97, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.6, 0, GREY], ['B', 0, null, -0.8, 4.6, 0, GREY], ['V', 0, null, -0.8, 4.6, 0, 0xdedbd4], ['back', 0, null, -0.8, 4.6, 0, GREY], ['L', 17.7, null, -0.8, 4.6, 0, 0xdedbd4]],
  panes: [
    ...up.flatMap((y, k) => [['L', 0.3, 17.6, y + 0.85, y + 2.85, 0.04, BIG, OFFICE, 9, k + 1], ['N', 0.3, 2.6, y + 0.85, y + 2.85, 0.04, BIG, OFFICE, 1, k + 1], ['M', 0.3, 2.4, y + 0.85, y + 2.85, 0.04, BIG, OFFICE, 1, k + 1], ['K', 0.5, 9.7, y + 0.85, y + 2.85, 0.04, BIG, OFFICE, 5, k + 1]]),
    ...bays.map(([a, z]) => ['A', a + 1.2, z + 1.2, 2.95, 4.3, 0.05, BIG, OFFICE, 2]), ['B', 0.6, 4.6, 2.95, 4.3, 0.05, BIG, OFFICE, 2], ['B', 5.2, 9.3, 2.95, 4.3, 0.05, BIG, OFFICE, 2],
  ],
  boxes: [
    ...ribbon('L', -1.1, 17.95, 1.2, 0), ...ribbon('K', 0, 11.05, 1.1, 0.01), ...ribbon('M', 0, 1.6, 1.08, -0.01), ...ribbon('N', 0, 2.87, 1.08, 0.02),
    ...[0, 5.45, 10.55, 18.4].map((u) => ['A', u, u + 0.5, -0.8, 4.6, 0, 0.3, 0x77746d]), ['A', 0, 18.8, 2.65, 2.95, 0, 0.28, 0x3f3d3b], ['B', 0, 9.8, 2.65, 2.95, 0, 0.18, 0x3f3d3b], ['A', 0, 18.8, -0.8, 0.14, 0, 0.7, 0x8d8a82],
    ...[1, 4.2, 7.4, 10.6, 13.8, 16.4].map((u) => ['L', u, u + 0.9, 4.02, 4.34, 0.1, 0.65, 0x232323]),
  ],
  floors: [['L', [[0, 0], [17.95, 0], [17.95, -2.95], [0, -2.95]], 4.56, false, 0xdad8d2], ['L', [[-2.64, -2.87], [0, -2.87], [0, -12.75], [-2.64, -12.75]], 4.54, false, 0xdad8d2]],
  rails: [...up.map((y) => ['L', -1.05, 17.9, y + 0.85, 0.28, 1.12, 'glass', 0xbfd0cf])],
  boards: [...bays.map(([a, z], k) => ['A', a + 1.25, z + 1.15, 0.15, 2.65, 0.05, k > 1 ? 'shutter tag' : 'shutter']), ['B', 0.6, 4.6, 0.1, 2.65, 0.05, 'shutter'], ['B', 5.2, 9.3, 0.1, 2.65, 0.05, 'shutter'], ['V', 0.05, 2.85, 0, 4.4, 0.04, 'vitruvius']],
  pictures: { shutter: [200, 130, roller('#3b3634', '#282423')], 'shutter tag': [220, 150, roller('#3b3634', '#282423', true)], vitruvius: [270, 430, vitruvius] },
  street: [['orange', 'L', 7, 1.3, 1.1], ['orange', 'L', 16.5, 1.3, 1], ...[0.5, 3, 9.5, 12].map((u) => ['bollard', 'L', u, 1.4])],
};

const PALE = 0xe8e2d2, SAND = 0xd9c08c, SLATE = 0x5d6070;
const five = [0, 1, 2, 3, 4].map((k) => 4.6 + 3 * k);
const dark = (g, w, h) => { ground(g, w, h, '#121316'); (g.fillStyle = '#1e2126'); for (let k = 0; k < 4; k++) g.fillRect((w * k) / 4 + 5, h * 0.06, w / 4 - 10, h * 0.88); (g.fillStyle = 'rgba(170,180,195,.06)'), g.fillRect(w * 0.1, h * 0.06, w * 0.1, h * 0.88), g.fillRect(w * 0.6, h * 0.06, w * 0.12, h * 0.88); };
const oculus = {
  name: 'kolonou-leonidou oculus', at: AT, seed: 15564, levels: 6, gf: 4.6, fh: 3, back: 0, first: 1, sun: false, paint: PALE, slab: [0.2, PALE],
  ring: [[-1.1, -31.4, 2], [2.9, -24.8, 2], [5.2, -26.2, 2], [6.5, -24, 2], [12.9, -27.8, 2], [19.1, -17.5, 1], [4.5, -8.8, 1], [2.8, -11.6, 1], [-1.1, -9.2, 1], [-10.9, -25.6, 2]],
  frames: { S: { wall: 5 }, Q: { wall: 6 }, P: { wall: 7 }, W: { wall: 8 }, A: { wall: 5, from: [0, -3.26], to: [17.05, -3.26] }, end: { wall: 5, from: [17.05, -3.26], to: [17.05, 0] } },
  storeys: { 5: [[17.07, 'blind']], 6: [[3.24, 'blind']], 7: [[4.54, 'blind']], 8: [[19.05, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.6, 0, 0x575b6b], ['P', 0, null, -0.8, 4.6, 0, 0xd5d2c9], ['A', 0, null, -0.8, 4.6, 0, 0xc9c6bf], ['end', 0, null, -0.8, 4.6, 0, 0x55586a], ['P', 0, null, 4.6, 19.6, 0.04, SAND], ['Q', 0, null, 4.6, 19.6, 0.04, 0xeae4d3]],
  panes: [
    ...five.flatMap((y, k) => [...[[1.2, 4.6], [5.8, 9.2], [10.4, 13], [14.2, 17.5]].map(([a, z]) => ['W', a, z, y + 0.95, y + 2.35, 0.05, BIG, OFFICE, 2, k + 1]), ...[[0.8, 4.6], [5.6, 10.4], [11.4, 16.3]].map(([a, z]) => ['S', a, z, y + 0.95, y + 2.35, 0.05, BIG, OFFICE, 2, k + 1])]),
  ],
  boxes: [
    ['W', 0, 19.13, 3.8, 4.6, 0, 0.1, SLATE], ['P', -0.08, 4.54, 3.81, 4.59, 0, 0.1, SLATE], ['Q', 0, 3.3, 3.8, 4.6, -0.3, 0.1, SLATE], ['S', -0.08, 17.07, 3.81, 4.59, -0.3, 0.1, SLATE],
    ...[0, 6.1, 12.2, 18.4].map((u) => ['W', u, u + 0.65, -0.8, 3.8, 0, 0.14, SLATE]), ...[0, 5.4, 10.8, 16.35].map((u) => ['S', u, u + 0.7, -0.8, 3.8, -0.7, 0, SLATE]), ['P', 0, 0.6, -0.8, 3.8, 0, 0.14, SLATE],
    ...[0.6, 1.2, 1.8, 2.4, 3].map((y) => ['P', 0.6, 2.6, y, y + 0.08, 0, 0.02, 0x9d9a92]),
    ...five.map((y) => ['W', 14.2, 17.5, y - 0.6 + (y < 5 ? 0.65 : 0), y + 0.9, 0, 0.04, SAND]), ...five.map((y) => ['S', 0.8, 16.3, y - 0.6 + (y < 5 ? 0.65 : 0), y + 0.9, 0, 0.04, SAND]),
    ...[['W', 9.4, 7.8], ['W', 13.2, 13.8], ['S', 4.8, 7], ['S', 4.8, 10], ['S', 10.6, 7.1]].map(([f, u, y]) => [f, u, u + 0.8, y, y + 0.55, 0.05, 0.4, 0xd6d3ca]),
  ],
  floors: [['S', [[0, 0], [17.07, 0], [17.07, -3.3], [0, -3.3]], 4.56, false, 0xb9b7b3]],
  rails: [['Q', 0, 3.24, 19.7, 0.9, -0.1, 'bars', 0x8f9296], ['P', 0, 4.54, 19.7, 0.9, -0.1, 'bars', 0x8f9296]],
  boards: [...[[0.75, 6], [6.85, 12.1], [12.95, 18.3]].map(([a, z]) => ['W', a, z, 0.1, 3.7, 0.05, 'dark']), ...[[0.8, 5], [6.2, 10.6], [11.6, 16.2]].map(([a, z]) => ['A', a, z, 0.1, 3.4, 0.05, 'dark']), ['P', 1.35, 3.15, 15.9, 17.7, 0.07, 'eye'], ['Q', 0.8, 2.4, 16.6, 18.2, 0.07, 'niche']],
  pictures: {
    dark: [260, 170, dark],
    eye: [120, 120, (g, w, h) => { ground(g, w, h, '#d9c08c'), (g.fillStyle = '#5a6374'), g.beginPath(), g.arc(60, 60, 57, 0, 7), g.fill(), (g.fillStyle = '#27405c'), g.beginPath(), g.arc(60, 60, 50, 0, 7), g.fill(), (g.fillStyle = '#5a6374'), g.fillRect(57, 6, 6, 108), g.fillRect(6, 57, 108, 6); }],
    niche: [90, 90, (g, w, h) => { ground(g, w, h, '#eae4d3'), (g.fillStyle = '#c9c4b5'), g.beginPath(), g.arc(45, 45, 42, 0, 7), g.fill(), (g.fillStyle = '#f1ecdf'), g.beginPath(), g.arc(48, 49, 39, 0, 7), g.fill(); }],
  },
  street: [...[0.6, 2.4, 4.2, 6, 8, 10].map((u) => ['bollard', 'S', u, 1.6]), ...[8, 11, 14, 17].map((u) => ['bollard', 'W', u, 1.4])],
};

const CONCRETE = 0xab9a83, PILLAR = 0xc2bcae, REED = 0x5f4b3a;
const three = [0, 1, 2].map((k) => 4.5 + 3.05 * k);
const stand = (f, a, z, d) => [[f, a, z, -0.8, 4.5, -d, 0, PILLAR], [f, a - 0.03, z + 0.03, -0.8, 1.7, -d - 0.03, 0.03, REED]];
const cafe = {
  name: 'kolonou-leonidou cafe', at: AT, seed: 717, levels: 4, gf: 4.5, fh: 3.05, back: 0, first: 1, sun: false, paint: CONCRETE, slab: [0.2, CONCRETE], worn: 0.4,
  ring: [[-23.7, -4.1, 0], [-16.2, -8.4, 0], [-17.8, -11.1, 0], [-13.4, -13.6, 1], [-8.5, -5.1, 1], [-10.6, -4, 1], [-9.5, -2.2, 1], [-19.4, 3.4, 0]],
  frames: {
    E: { wall: 3 }, sign: { wall: 3, from: [-2.05, -2.35], to: [0, 0] }, I: { wall: 4 }, J: { wall: 5 }, L: { wall: 6 },
    A: { wall: 3, from: [-0.45, -3.2], to: [8.1, -3.2] }, ea: { wall: 3, from: [8.1, -3.2], to: [8.1, 0] }, C: { wall: 6, from: [1.2, -1.6], to: [10.46, -1.6] }, ec: { wall: 6, from: [1.2, 0], to: [1.2, -1.6] },
  },
  storeys: { 3: [[9.74, 'blind']], 4: [[2.35, 'blind']], 5: [[2.05, 'blind']], 6: [[11.31, 'blind']] },
  plain: [['E', 8.1, null, -0.8, 4.5, 0, 0xb8b1a1, 0.7], ['L', 0, 1.2, -0.8, 4.5, 0, 0xc4bfb3, 0.5], ['A', 0, null, -0.8, 4.5, 0, 0x4a3f36], ['ea', 0, null, -0.8, 4.5, 0, 0x8f8878], ['C', 0, null, -0.8, 4.5, 0, 0xcaa646], ['ec', 0, null, -0.8, 4.5, 0, 0xa08a76]],
  panes: [
    ...three.flatMap((y, k) => [['E', 2, 3.7, y + 0.95, y + 2.4, 0.05, BIG, OFFICE, 1, k + 1], ['E', 6.1, 7.6, y + 0.95, y + 2.4, 0.05, BIG, OFFICE, 1, k + 1], ['J', 0.4, 1.6, y + 0.95, y + 2.4, 0.05, BIG, OFFICE, 1, k + 1], ['L', 1.6, 3, y + 0.95, y + 2.4, 0.05, BIG, OFFICE, 1, k + 1], ['L', 5, 8.2, y + 0.95, y + 2.4, 0.05, BIG, OFFICE, 2, k + 1], ['L', 9.2, 10.8, y + 0.95, y + 2.4, 0.05, BIG, OFFICE, 1, k + 1]]),
    ['A', 0.4, 8.3, 0.05, 2.8, 0.05, BIG, CAFE, 4], ['C', 5, 9.1, 0.05, 2.8, 0.05, BIG, CAFE, 2], ['E', 0.9, 3.9, 3.1, 4.4, -0.6, BIG, OFFICE, 2], ['E', 4.8, 8.1, 3.1, 4.4, -0.6, BIG, OFFICE, 2], ['L', 6.4, 10.3, 3.1, 4.4, -0.6, BIG, OFFICE, 2],
  ],
  boxes: [
    ...stand('E', 0, 0.85, 0.8), ...stand('E', 3.9, 4.8, 0.8), ...stand('L', 5.6, 6.4, 0.8), ...stand('L', 10.45, 11.31, 0.8),
    ['E', 0.85, 3.9, 2.95, 3.08, -0.9, 0.35, 0x57504a], ['E', 4.8, 8.1, 2.95, 3.08, -0.9, 0.35, 0x57504a], ['L', 6.4, 10.45, 2.95, 3.08, -0.9, 0.35, 0x57504a],
    ['E', 0.85, 3.9, 2.6, 2.75, -0.1, 0, 0x5e2024], ['E', 4.8, 8.1, 2.6, 2.75, -0.1, 0, 0x5e2024], ['L', 6.4, 10.45, 2.6, 2.75, -0.1, 0, 0x5e2024],
    ['E', 4.95, 5.07, 4.5, 13.7, 0, 0.12, 0xd0ccc0], ['L', 0.1, 0.22, 0, 13.7, 0, 0.12, 0xd0ccc0],
    ...[['E', 6.3, 5], ['L', 4.1, 5], ['L', 1.9, 11.1], ['L', 9.4, 8]].map(([f, u, y]) => [f, u, u + 0.85, y, y + 0.55, 0.06, 0.4, 0xdad6cb]),
    ['C', 1.6, 2.5, 0, 2.2, 0, 0.05, 0xd9d6cc], ['C', 2.7, 3.6, 0, 2.2, 0, 0.05, 0xd9d6cc],
  ],
  floors: [['E', [[0, 0], [8.15, 0], [8.15, -3.25], [0, -3.25]], 4.47, false, 0x8f8270], ['L', [[1.15, 0], [11.31, 0], [11.31, -1.65], [1.15, -1.65]], 4.46, false, 0x8f8270]],
  rails: [['E', 0, 9.74, 13.7, 0.9, -0.1, 'bars', 0x2b2f3a], ['L', 0, 11.31, 13.7, 0.9, -0.1, 'bars', 0x2b2f3a], ['J', 0, 2.05, 13.7, 0.9, -0.1, 'bars', 0x2b2f3a]],
  boards: [['sign', 0.05, 3.05, 3, 4.1, 0, 'banner', 0.1], ['ec', 0.1, 1.5, 0.4, 3.6, 0.04, 'rug']],
  pictures: {
    banner: [360, 132, (g, w, h) => {
      const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#8f3328'), f.addColorStop(0.65, '#d98f4e'), f.addColorStop(1, '#8a3a2c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
      for (const [x, s] of [[110, 40], [165, 56], [215, 42]]) (g.fillStyle = '#7c2a20'), g.beginPath(), g.moveTo(x - s, h * 0.88), g.lineTo(x, h * 0.88 - s), g.lineTo(x + s, h * 0.88), g.fill();
      for (const x of [230, 268]) (g.fillStyle = '#f0e6d8'), g.beginPath(), g.ellipse(x, h * 0.76, 17, 10, 0, 0, 7), g.fill(), (g.fillStyle = '#4a2a1c'), g.beginPath(), g.ellipse(x, h * 0.73, 12, 5, 0, 0, 7), g.fill();
      (g.fillStyle = '#e8a13c'), g.fillRect(292, h * 0.55, 16, 38), g.beginPath(), g.arc(328, h * 0.72, 15, 0, 7), g.fill(), (g.fillStyle = '#c9b49a'), g.beginPath(), g.arc(34, h * 0.76, 17, 0, 7), g.fill();
      says(g, 'ΚΑΦΕΝΕΙΟ', w * 0.42, 17, 120, 'slab', 20, '#f6eadb'), says(g, 'ΟΙ ΠΥΡΑΜΙΔΕΣ ΤΗΣ', w * 0.42, 38, 190, 'slab', 19, '#f6eadb'), says(g, 'ΑΙΓΥΠΤΟΥ', w * 0.42, 58, 110, 'slab', 19, '#f6eadb');
    }],
    rug: [120, 230, (g, w, h) => { ground(g, w, h, '#a08a76'); g.save(), g.translate(w / 2, h * 0.6), g.rotate(0.35), (g.fillStyle = '#5b2730'), g.fillRect(-38, -60, 76, 120), (g.strokeStyle = '#b79a7a'), (g.lineWidth = 4), g.strokeRect(-30, -52, 60, 104), g.strokeRect(-12, -18, 24, 36), g.restore(), (g.fillStyle = '#8f9a8a'), g.fillRect(10, 8, w - 20, 60); }],
  },
  street: [['orange', 'L', 8.2, 2, 1.3], ['bush', 'E', 1.3, 0.4, 0.8], ['planter', 'E', 2.6, 0.4], ['bush', 'E', 5.4, 0.4, 0.8], ['planter', 'E', 6.7, 0.4], ['bush', 'L', 6.9, 0.5, 1], ['bush', 'L', 8.4, 0.5, 1], ['planter', 'L', 9.6, 0.5]],
  glows: [['A', 4, 1.4, 4, 2.2, 1.6, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_23': { 16930: painted, 32169: offices, 15564: oculus, 717: cafe } };
