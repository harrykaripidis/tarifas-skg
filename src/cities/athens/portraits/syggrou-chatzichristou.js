// Ανδρέα Συγγρού with Χατζηχρήστου and Βούρβαχη, measured on panoramas of April and July 2022 (Mapillary 758911191988831, 764196398156203, 441994191304901, 2074117019462362, 471811628119991, 1439071129942299, 806499127009638,
// 780377753152813, 688758468866530, 171064681932515, 453791053430312, 630905064965319, 635186631065824, 3396732920651398). The pavement of Βούρβαχη falls away from Συγγρού; the houses stand level here, at the height they have on Συγγρού.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-396, 908], range = (n) => Array.from({ length: n }, (_, k) => k);
/** More layers of the wall shader: a strip of office windows, a window deep in its frame. */
const STRIP = 6, DEEP = 18;
const long = (ring, i) => { const a = ring[i], b = ring[(i + 1) % ring.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
/** Fronts without the game's balconies, by name and number of the wall. */
const blind = (ring, names, more = {}) => ({ ring, frames: { ...Object.fromEntries(Object.entries(names).map(([f, wall]) => [f, { wall }])), ...more }, storeys: Object.fromEntries(Object.values(names).map((i) => [i, [[long(ring, i), 'blind']]])) });

// ---- Βούρβαχη 1: white and yellow bands, Enterprise on the ground floor, a wing over the pavement of Συγγρού
const PALE = 0xeceae3, YELLOW = 0xdfb75e, TILE = 0x5f534b, GF = 7.25, FH = 2.65, V = 20.31;
function tours(g, w, h, all) {
  ground(g, w, h, '#f6f5f1'); const r = h * 0.2, x = h * 0.55, y = h * 0.4;
  (g.fillStyle = '#e8842b'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.fillStyle = '#3c86c4'), g.beginPath(), g.arc(x + r * 0.2, y + r * 0.1, r * 0.55, 0, 7), g.fill(), (g.fillStyle = '#f3c53c'), g.beginPath(), g.arc(x - r * 0.3, y - r * 0.2, r * 0.35, 0, 7), g.fill();
  (g.fillStyle = '#2b2b2e'), g.fillRect(x - r * 0.35, y + r, r * 0.7, h * 0.26), g.fillRect(x - r * 0.8, y + r + h * 0.24, r * 1.6, h * 0.05);
  const s = all ? h * 0.72 : h * 0.5, y1 = all ? h * 0.52 : h * 0.36, X = h * 1.15;
  says(g, 'ART', X + s * 0.95, y1, s * 1.8, 'soft', s, '#2b2b2e'), says(g, 'Y', X + s * 2.12, y1, s, 'soft', s * 1.05, '#c8202f'), says(g, 'Tours', X + s * 3.55, y1, s * 2.4, 'soft', s, '#2b2b2e');
  all ? says(g, 'Excursiones en Español', w * 0.735, h * 0.5, w * 0.47, 'thin', h * 0.44, '#2b2b2e') : says(g, 'Excursiones en Español', w * 0.6, h * 0.78, w * 0.7, 'plain', h * 0.24, '#2b2b2e');
}
function enterprise(g, w, h, swoosh) {
  ground(g, w, h, '#2b2c2f'); (g.fillStyle = '#12b06c'), g.fillRect(0, 0, h * 1.05, h);
  if (swoosh) {
    g.beginPath(), g.moveTo(w * 0.69, h), g.quadraticCurveTo(w * 0.8, h * 0.2, w, h * 0.02), g.lineTo(w, h), g.fill();
    g.strokeStyle = '#f4f4f2', g.lineWidth = h * 0.09, g.beginPath(), g.moveTo(w * 0.6, h), g.quadraticCurveTo(w * 0.72, h * 0.2, w * 0.97, h * 0.02), g.stroke();
  }
  const x = h * 0.55, y = h * 0.5, r = h * 0.27; g.strokeStyle = '#fff', g.lineWidth = h * 0.12, g.beginPath(), g.arc(x, y, r, 0.35, 2 * Math.PI - 0.05), g.stroke(), g.beginPath(), g.moveTo(0, y), g.lineTo(x + r, y), g.stroke();
  const wide = h * 3.9; says(g, 'nterprise', h * 1.05 + wide / 2, h * 0.42, wide, 'plain', h * 0.72, '#fff'), says(g, 'rent-a-car', h * 1.05 + wide * 0.76, h * 0.83, wide * 0.46, 'plain', h * 0.26, '#fff');
}
const rows = (f, a, z, y, n, skip = 0) => range(6).flatMap((k) => (k < skip ? [] : [[f, a, z, y + FH * k, y + FH * k + 1.38, 0.04, STRIP, 0, n, k + 2]]));
const bands = (f, a, z, y, from = 0) => range(6).filter((k) => k >= from).map((k) => [f, a, z, y + FH * k - 0.72, y + FH * k - 0.12, 0, 0.05, YELLOW]);
const cooler = (f, u, y) => [f, u, u + 0.8, y, y + 0.55, 0.02, 0.36, 0xdedcd6];
const aRing = [[33.9, 22.3, 1], [20.1, 7.4, 1], [23.6, 4, 1], [19.9, 0.2, 1], [25.2, -4.9, 0], [38.4, 8.6, 2], [36, 11, 2], [40.7, 15.7, 0]];
const WOOD = 0x6a5748;
const PILLARS = [[0, 0.75], [5, 5.55], [10.6, 11.2], [15.9, 16.4], [19.8, 20.29]];
const arty = {
  name: 'syggrou-chatzichristou arty', at: AT, seed: 9398, levels: 7, gf: GF, fh: FH, back: 0, first: 9, style: 5, paint: PALE,
  ...blind(aRing, { V: 0, R: 1, P: 2, S: 3 }, { in: { wall: 3, from: [0, -5.32], to: [7.36, -5.32] }, end: { wall: 3, from: [0, 0], to: [0, -5.32] } }),
  plain: [['V', 0, null, -0.8, GF, 0, PALE], ['R', 0, null, -0.8, GF, 0, PALE], ['in', 0, null, -0.8, 4.9, 0, 0xb9b3a8], ['end', 0, null, -0.8, 4.9, 0, 0x7d4a3c], ['P', 0, null, 4.9, GF, 0, PALE], ['S', 0, null, 4.9, GF, 0, PALE]],
  panes: [
    ...rows('V', 0.25, 20.1, GF + 0.85, 7), ...rows('P', 0.3, 5.05, 6.35, 2), ...rows('S', 0.35, 7.05, 6.35, 3),
    ['V', 0.8, 4.95, 1.7, 4.1, 0.04, BIG, OFFICE, 1], ['V', 5.6, 10.55, 1.7, 4.1, 0.04, BIG, OFFICE, 2], ['R', 0.4, 4.4, 1.2, 4.1, 0.04, BIG, OFFICE, 1],
    ['in', 4, 7.2, 0.6, 3.9, 0.04, BIG, OFFICE, 1], ['in', 0.7, 3.4, 0, 3.6, 0.04, DOOR],
  ],
  boxes: [
    ...bands('V', 0.05, 20.25, GF + 0.85, 1), ['V', 11.8, 20.25, GF + 0.1, GF + 0.72, 0, 0.05, YELLOW], ...bands('P', 0.05, 5.25, 6.35, 2), ...bands('S', 0.05, 7.3, 6.35, 2),
    ...PILLARS.map(([a, z]) => ['V', a, z, 1.7, 6.05, 0, 0.16, 0xf1efea]), ['R', 4.35, 4.85, 1.2, 6.05, 0, 0.12, 0xf1efea],
    ['V', 0, 20.29, -0.8, 1.7, 0, 0.2, TILE], ['R', 0, 4.95, -0.8, 1.2, 0, 0.16, TILE], ['V', 11.2, 19.8, 3.62, 4.02, 0, 0.42, 0xa9a8ab],
    // what carries the wing
    ['S', 6.75, 7.36, -0.8, 4.9, -0.6, 0, 0x9a938c], ['S', 0, 0.5, -0.8, 4.9, -0.6, 0, 0xa59d94], ['V', 8.8, 10, 1.62, 1.86, 1.58, 1.82, WOOD],
    ...[[3, 1], [8.2, 3], [12.4, 1], [15.1, 2], [17, 3], [2.1, 5], [2.95, 5], [3.8, 5], [4.65, 5]].map(([u, k]) => cooler('V', u, GF + FH * k + 0.12)), ...[2, 4].map((k) => cooler('R', 1, GF + FH * k + 0.4)),
  ],
  floors: [['S', [[0, 0], [7.36, 0], [7.36, -5.32], [0, -5.32]], 4.9, false, 0xd9d2c4]],
  rails: [['V', 0.75, 10.6, 1.7, 0.85, 0.17, 'bars', 0x3b3c3e], ['R', 0.1, 4.4, 1.2, 0.9, 0.14, 'bars', 0x3b3c3e]],
  boards: [
    ['V', 0.15, 11.75, 6.02, 7.2, 0.18, 'tours', 0.25], ['P', 0.02, 5.28, 4.95, 6.18, 0.06, 'small', 0.25], ['S', 1, 6.3, 4.95, 6.18, 0.06, 'small', 0.25], ['P', 0.02, 5.28, 7.85, 8.72, 0.08, 'movers', 0.2], ['S', 1, 6.3, 7.85, 8.72, 0.08, 'movers', 0.2],
    ['V', 0, 11.45, 4.12, 5.14, 0.2, 'enterprise', 0.4], ['in', 3.9, 7.3, 3.95, 4.75, 0.06, 'own', 0.4], ['R', 0.05, 4.8, 4.12, 5.14, 0.16, 'own', 0.4],
    ['V', 0.75, 5, 5.2, 5.98, 0.05, 'grey'], ['V', 5.55, 10.6, 5.2, 5.98, 0.05, 'grey'], ['V', 11.2, 15.9, 1.85, 3.62, 0.05, 'grey'], ['V', 16.4, 19.8, 1.85, 3.62, 0.05, 'grey'], ['V', 11.2, 15.9, 4.05, 6.15, 0.05, 'grey'], ['V', 16.4, 19.8, 4.05, 6.15, 0.05, 'grey'],
    ['V', 12.1, 15.7, -0.3, 1.2, 0.22, 'garage'], ['V', 16.7, 19.5, -0.6, 1.35, 0.22, 'way'], ['V', 12.2, 15.6, 1.24, 1.64, 0.22, 'firm'], ['V', 17.2, 18.8, 1.38, 1.68, 0.22, 'own', 0.2], ['in', 1.4, 2.6, 3.7, 4.5, 0.05, 'number'],
  ],
  pictures: {
    tours: [700, 72, (g, w, h) => tours(g, w, h, true)], small: [440, 104, (g, w, h) => tours(g, w, h)], enterprise: [700, 64, (g, w, h) => enterprise(g, w, h, true)], own: [330, 64, (g, w, h) => enterprise(g, w, h)],
    movers: [440, 72, (g, w, h) => { ground(g, w, h, '#e2a81f'); says(g, 'Attica Movers', w / 2, h * 0.42, w * 0.9, 'didot', h * 0.62, '#2a2118'); (g.fillStyle = '#5a431c'); for (let x = w * 0.1; x < w * 0.88; x += 11) g.fillRect(x, h * 0.8, 7, 3); }],
    grey: [200, 96, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#a3aeab'), f.addColorStop(0.5, '#7f8a88'), f.addColorStop(1, '#8f9a96'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(40,46,46,.5)'), g.fillRect(w * 0.5 - 1, 0, 2, h); }],
    garage: [220, 92, (g, w, h) => { ground(g, w, h, '#3d3530'); for (let y = 0; y < h; y += 7) (g.fillStyle = '#27221f'), g.fillRect(0, y, w, 3); }],
    way: [64, 48, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#100f0f'), f.addColorStop(1, '#2b2827'), (g.fillStyle = f), g.fillRect(0, 0, w, h); }],
    firm: [340, 40, (g, w, h) => { ground(g, w, h, '#5f534b'); says(g, 'Σφακιανάκης α.ε.β.ε.', w / 2, h * 0.5, w * 0.94, 'slab', h * 0.78, '#c9c0b6'); }],
    number: [96, 64, (g, w, h) => { ground(g, w, h, '#6a7270'); says(g, '19', w / 2, h / 2, w, 'thin', 40, '#e6e6e2'); }],
  },
  // the pollarded tree has no leaves in any of the photographs: none of the game's kinds is like it
  rounds: [['V', 9.4, 1.7, 0.2, -0.4, 1.9, WOOD], ...[[-0.55, 1.7, 2.9], [0, 1.9, 2.5], [0.55, 1.7, 3]].flatMap(([d, a, z]) => [['V', 9.4 + d, 1.7, 0.12, a, z, WOOD], ['V', 9.4 + d, 1.7, 0.2, z, z + 0.3, WOOD]])],
  street: [['clear', 'V', 16.1, 4.3, 1.5, 'tree'], ['clear', 'R', 4.9, 7.9, 1.5, 'tree'], ['clear', 'P', -2.6, 4.8, 1.5, 'tree'], ['mulberry', 'V', 17.5, 1.4, 0.8]],
  glows: [['V', 3, 1.2, 3.4, 2, 2, 1.8], ['V', 8, 1.2, 3.4, 2, 2, 1.8], ['in', 4, 1.6, 3.4, 2, 1.9, 1.6]],
};

// ---- Συγγρού 17: the hotel of pink stone, its corner cut away above a stone gate
const STONE = 0xdfcab4, TAUPE = 0xa58e7c, CREAM = 0xe3d7c9, SLATS = 0x7f6757, HG = 5.6, HF = 2.95;
const hRing = [[-4.6, 23.2, 1], [0.6, 18.3, 1], [4.6, 22.4, 1], [7, 20, 1], [16.9, 30.1, 0], [9.3, 37.5, 0]];
const COLUMNS = [...[1.55, 4.85, 8.2, 11.6].map((u) => ['V', u]), ...[2.35, 5.2].map((u) => ['S', u]), ['Q', 1.75]];
const hotel = {
  name: 'syggrou-chatzichristou hotel', at: AT, seed: 20772, levels: 7, gf: HG, fh: HF, back: 0, first: 9, style: 5, paint: TAUPE,
  ...blind(hRing, { S: 0, T: 1, Q: 2, V: 3 }),
  plain: [['S', 0, null, -0.8, HG, 0, STONE], ['T', 0, null, -0.8, HG, 0, STONE], ['Q', 0, null, -0.8, HG, 0, STONE], ['V', 0, null, -0.8, HG, 0, STONE], ...['S', 'T', 'Q', 'V'].map((f) => [f, 0, null, 20.3, 23.3, 0.03, CREAM]), ...COLUMNS.map(([f, u]) => [f, u - 0.85, u + 0.85, HG + 0.25, 19.9, 0.03, SLATS])],
  panes: [
    ...COLUMNS.flatMap(([f, u]) => range(5).map((k) => [f, u - 0.72, u + 0.72, HG + 0.4 + HF * k, HG + 2.05 + HF * k, 0.06, WINDOW, 0, 1, k + 1])),
    ...COLUMNS.map(([f, u]) => [f, u - 0.8, u + 0.8, 21, 22.3, 0.06, DEEP, 0, 1, 6]),
    ['S', 1.65, 3.05, 0.35, 4.3, 0.04, SHOP, CAFE], ['S', 4.55, 5.95, 0.35, 4.3, 0.04, SHOP, CAFE], ['T', 0.5, 5.2, 0.05, 3.9, 0.04, BIG, CAFE, 2], ['Q', 0.4, 3, 0.05, 3.9, 0.04, BIG, CAFE, 1],
    ...[0.3, 3.2, 6.2, 9.3].flatMap((u) => [['V', u, u + 1.25, 0.9, 2.3, 0.04, WINDOW, 0, 1, 0], ['V', u + 0.1, u + 1.35, 3.6, 4.6, 0.04, WINDOW, 0, 1, 1]]), ['V', 11.6, 13.4, 0.5, 2.5, 0.04, BIG, CAFE, 1],
  ],
  boxes: [
    // the gate over the cut corner: a lid as deep as the cut, on a pillar at the crossing
    ['S', -3.37, 0, 4.35, HG, -5.73, 0, STONE], ['S', -3.37, -2.6, -0.8, 4.35, -0.8, 0, STONE], ['S', -0.45, 0, -0.8, 4.35, -0.5, 0.02, STONE],
    ['S', 0, 7.14, HG - 0.1, HG, 0, 0.06, CREAM], ['V', 0, 14.13, HG - 0.1, HG, 0, 0.06, CREAM],
    ...[['S', 7.14], ['V', 14.13], ['T', 5.72], ['Q', 3.39]].map(([f, l]) => [f, 0, l, 20.24, 20.32, 0, 0.07, CREAM]),
    ...[1.1, 2.2, 3.3].flatMap((y) => [['S', 0, 7.14, y, y + 0.03, 0, 0.02, 0xc4ad97], ['V', 0, 14.13, y, y + 0.03, 0, 0.02, 0xc4ad97]]),
  ],
  rounds: [['V', 15.4, -1.3, 0.38, -0.1, 0.25, 0xa8583a], ['V', 15.4, -1.3, 0.55, 0.25, 0.75, 0xb5623f]],
  street: [...[[-1.9, 3.4], [5.6, 3.4], [13.1, 3.4]].map(([u, o]) => ['clear', 'V', u, o, 1.5, 'tree']), ['clear', 'T', -1, 6.8, 1.5, 'tree'], ['mulberry', 'V', 5.4, 1.5, 0.75], ['mulberry', 'V', -2.5, 1.5, 0.75], ['orange', 'V', 15.4, -1.3, 0.7]],
  rails: [['S', -2.6, 1.6, -0.1, 0.95, 3.5, 'bars', 0x38493f], ...COLUMNS.flatMap(([f, u]) => range(4).map((k) => [f, u - 0.72, u + 0.72, HG + 0.4 + HF * (k + 1), 0.8, 0.1, 'bars', 0x3a3633]))],
  boards: [['S', 0.15, 1.45, 3.55, 4.15, 0.05, 'niche', 0.35]],
  pictures: { niche: [150, 70, (g, w, h) => { ground(g, w, h, '#dfcab4'); says(g, 'niche', w / 2, h * 0.5, w * 0.95, 'brush', 48, '#4b443f'), says(g, 'HOTEL', w * 0.6, h * 0.86, w * 0.5, 'plain', 11, '#4b443f'); }] },
  glows: [['S', 3.5, 1.3, 3, 2.4, 2, 1.4], ['S', -1.7, 0.6, 3, 2.2, 1.8, 1.3]],
};

// ---- Συγγρού 19: white panels, AVIS and Budget
const AG = 5.05, AF = 2.85, avisRing = [[-14.2, 32.6, 1], [-4.6, 23.2, 0], [4.7, 32.8, 2], [-4.9, 42.1, 0]];
const cars = {
  name: 'syggrou-chatzichristou avis', at: AT, seed: 20771, levels: 6, gf: AG, fh: AF, back: 0, first: 9, style: 5, paint: 0xe6e8e6,
  ...blind(avisRing, { S: 0 }),
  plain: [['S', 0, null, -0.8, AG, 0, 0xd9d5cc]],
  panes: [...range(5).map((k) => ['S', 0.6, 11.4, AG + 0.95 + AF * k, AG + 2.2 + AF * k, 0.04, STRIP, 0, 4, k + 1]), ['S', 0.95, 4.2, 0, 3.1, 0.04, BIG, OFFICE, 1], ['S', 4.7, 6.9, 0, 3.1, 0.04, BIG, OFFICE, 1]],
  boxes: [
    ...range(13).map((k) => ['S', 0.58 + k * 0.9, 0.62 + k * 0.9, AG + 0.2, 19.3, 0, 0.07, 0xb9bdbb]), ['S', 11.6, 13.42, AG, 19.3, 0, 0.12, 0xdedfdb], ['S', 0, 0.45, -0.8, 19.3, 0, 0.1, 0xe4e2da], ['S', 0, 13.42, 19.1, 19.45, -0.2, 0.2, 0xd0d2d0],
    ['S', 4.25, 4.65, -0.8, 3.1, 0, 0.14, 0x9d9a94], ['S', 6.95, 7.4, -0.8, 3.1, 0, 0.14, 0x9d9a94], ['S', 10.95, 11.7, -0.8, 4.3, 0, 0.2, 0x8f8c87], ['S', 11.7, 13.42, -0.8, AG, 0, 0.1, 0xb4b1ab],
  ],
  rounds: [],
  sweeps: [{ path: [['S', 0.5], ['S', 11.7]], col: 0xe9ebea, profile: [[0, 4.3], [0.75, 4.34], [0.92, 4.5], [0.9, 4.7], [0.7, 4.86], [0, 4.98]] }],
  boards: [['S', 0.9, 4.95, 3.2, 4.2, 0.24, 'avis', 0.6], ['S', 5.1, 9.2, 3.2, 4.2, 0.24, 'budget', 0.6], ['S', 7.45, 10.9, 0, 4.25, 0.06, 'deep'], ['S', 12, 13.1, 0.4, 2, 0.12, 'tag'], ['S', 4.6, 6.9, 4.42, 4.78, 0.95, 'grid', 0.1]],
  pictures: {
    avis: [390, 96, (g, w, h) => { ground(g, w, h, '#d9202e'); says(g, 'AVIS', w * 0.52, h * 0.53, w * 0.5, 'plain', h * 0.74, '#fff', 800); }],
    budget: [395, 96, (g, w, h) => { ground(g, w, h, '#1c52b8'); says(g, 'Budget', w * 0.58, h * 0.5, w * 0.5, 'plain', h * 0.6, '#fff'); (g.fillStyle = '#f07a24'), g.beginPath(), g.moveTo(w * 0.18, h * 0.72), g.lineTo(w * 0.31, h * 0.28), g.lineTo(w * 0.31, h * 0.72), g.fill(), (g.fillStyle = '#fff'), g.beginPath(), g.moveTo(w * 0.18, h * 0.28), g.lineTo(w * 0.29, h * 0.28), g.lineTo(w * 0.18, h * 0.62), g.fill(); }],
    // the way in to the cars behind, with the yellow panel at its end
    deep: [170, 200, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#6d5a4b'), f.addColorStop(0.3, '#35302c'), f.addColorStop(1, '#1c1b1b'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#c98a1c'), g.fillRect(w * 0.2, h * 0.16, w * 0.8, h * 0.27); (g.fillStyle = '#121213'), g.fillRect(w * 0.28, h * 0.47, w * 0.72, h * 0.4); (g.fillStyle = '#8b8781'), g.fillRect(w * 0.06, h * 0.12, w * 0.1, h * 0.88); }],
    tag: [80, 110, (g, w, h) => { ground(g, w, h, '#b4b1ab'); g.strokeStyle = '#6d6b69', g.lineWidth = 3, g.beginPath(), g.moveTo(14, 20), g.lineTo(22, 50), g.quadraticCurveTo(48, 40, 24, 24), g.moveTo(48, 56), g.lineTo(58, 26), g.lineTo(68, 58), g.moveTo(20, 74), g.quadraticCurveTo(50, 60, 34, 82), g.quadraticCurveTo(20, 104, 62, 92), g.stroke(); }],
    grid: [180, 30, (g, w, h) => { ground(g, w, h, '#e9ebea'); (g.fillStyle = '#4bb36a'), g.beginPath(), g.moveTo(34, 2), g.lineTo(10, 17), g.lineTo(22, 17), g.lineTo(14, 29), g.lineTo(42, 12), g.lineTo(29, 12), g.fill(); says(g, 'ΔΕΔΔΗΕ', w * 0.62, h * 0.54, w * 0.6, 'plain', 21, '#7d8280'); }],
  },
  glows: [['S', 2.6, 1.3, 3, 2.3, 2, 1.8], ['S', 6, 1.3, 2.8, 1.8, 2, 2.2]],
};

// ---- Συγγρού 24: dark glass between pale ribs, the bar with the lips at the corner
const DG = 4.75, DF = 3.05, RIB = 0xb9bec2, PANEL = 0xd2d6d9, C = 35.72, S = 15.21, T = 4.29, TOP = 20;
const dRing = [[-32.2, 10, 0], [-37.7, 3.1, 2], [-33.5, 0.2, 1], [-34.7, -2.6, 2], [-48.9, -7.5, 2], [-51.3, -0.9, 2], [-53.1, -1.5, 2], [-56.1, 8.4, 2], [-64.7, 6.2, 0], [-57.1, -17.4, 1], [-23.6, -5, 1], [-21.8, -1.1, 1]];
const curtain = (f, a, z, n) => range(5).map((k) => [f, a, z, DG + 0.1 + DF * k, DG + 0.02 + DF * (k + 1), 0.05, BIG, OFFICE, n, k + 1]);
const ribs = (f, l, y = TOP - 0.3) => l.map((u) => [f, u, u + 0.6, DG + 0.1, y, 0, 0.45, RIB]);
/** Sheets of metal with holes; the lips and the letters are tubes of red neon before them. */
function sheet(g, w, h, wide, word) {
  ground(g, w, h, '#a8823c'); const k = w / wide, step = k * 0.15;
  for (let y = step / 2; y < h; y += step) for (let x = step / 2; x < w; x += step) (g.fillStyle = '#5c4218'), g.beginPath(), g.arc(x, y, step * 0.3, 0, 7), g.fill();
  (g.fillStyle = '#6f5526'), g.fillRect(0, h * 0.6, w, 3);
  if (!word) return;
  g.strokeStyle = '#ff2a22', g.lineWidth = 3, g.lineJoin = 'round'; const x = w / 2, y = h * 0.31, r = Math.min(w * 0.36, h * 0.42);
  g.beginPath(), g.moveTo(x - r, y), g.quadraticCurveTo(x - r * 0.5, y - r * 0.62, x, y - r * 0.4), g.quadraticCurveTo(x + r * 0.5, y - r * 0.62, x + r, y), g.quadraticCurveTo(x, y + r * 0.85, x - r, y), g.moveTo(x - r * 0.78, y), g.quadraticCurveTo(x, y - r * 0.2, x + r * 0.78, y), g.quadraticCurveTo(x, y + r * 0.22, x - r * 0.78, y), g.stroke();
  g.strokeRect(6, h * 0.65, w - 12, h * 0.31), word !== '?' && says(g, word, x, h * 0.81, w * 0.84, 'brush', h * 0.24, '#e9e4dc');
  // a red word that no photograph shows sharply enough to read
  if (word === '?') { g.beginPath(); for (let k = 0; k < 7; k++) g.moveTo(w * (0.24 + k * 0.075), h * 0.77), g.quadraticCurveTo(w * (0.27 + k * 0.075), h * (0.84 + 0.03 * (k % 3)), w * (0.3 + k * 0.075), h * (0.78 + 0.02 * (k % 2))); g.stroke(); }
}
const MARBLE = 0xb7b5b2, GLASS = 0x34435a;
const bar = {
  name: 'syggrou-chatzichristou glass', at: AT, seed: 20439, levels: 6, gf: DG, fh: DF, back: 0, first: 9, style: 5, paint: PANEL,
  ...blind(dRing, { C: 9, T: 10, S: 11 }),
  plain: [['C', 0, null, -0.8, DG, 0, 0x6d6a67], ['T', 0, null, -0.8, DG, 0, MARBLE], ['S', 0, null, -0.8, DG, 0, 0xa09a90],
    ['C', 5.4, 22.9, DG + 0.1, TOP - 0.3, 0.02, GLASS], ['C', 22.9, C, DG + 0.1, 17.1, 0.02, GLASS], ['S', 0, null, DG + 0.1, TOP - 0.3, 0.02, GLASS], ['T', 0, null, DG + 0.1, TOP - 0.3, 0.02, GLASS]],
  panes: [
    ...curtain('C', 5.4, 22.5, 6), ...curtain('C', 22.5, C - 0.1, 5).slice(0, 4), ...curtain('S', 0.4, S - 0.1, 5), ...curtain('T', 0.5, T - 0.5, 1),
    ['S', 11.6, 14.4, 0.6, 2.3, 0.04, BIG, CAFE, 1], ['S', 9.2, 10.5, 0, 2.3, 0.04, DOOR], ['T', 0.5, 3.8, 0.5, 2.3, 0.04, BIG, CAFE, 1], ['C', 0.9, 5, 0.5, 2.2, 0.04, BIG, CAFE, 1], ['S', 3.3, 6.2, 0, 2.5, 0.04, BIG, OFFICE, 1],
    ['C', 5.9, 7.9, 0, 3.6, 0.04, DOOR], ['C', 14, 16, 0.1, 2.9, 0.04, SHOP, SMALL], ['C', 16.5, 18.7, 0.1, 2.9, 0.04, SHOP, SMALL], ['C', 19.4, 27, 0.1, 2.8, 0.04, BIG, CAFE, 3], ['C', 27.6, 34.6, 0.1, 2.8, 0.04, BIG, CAFE, 3],
  ],
  boxes: [
    ...ribs('C', [7.95, 10.8, 13.65, 16.5, 19.35, 22.2]), ...ribs('C', [25.4, 28.3, 31.2, 34.1], 17.1), ...ribs('S', [0, 3.1, 6, 8.9, 11.7, 14.6]), ...ribs('T', [0, T - 0.6]),
    // joints of the metal sheets round the corner
    ...[1.35, 2.7, 4.05].map((u) => ['C', u, u + 0.04, DG, TOP, 0, 0.03, 0xa9aeb2]), ...range(9).map((k) => ['C', 0, 5.4, DG + 1.5 + k * 1.6, DG + 1.54 + k * 1.6, 0, 0.03, 0xa9aeb2]),
    // two roofs that jut out over Χατζηχρήστου, one lower than the other
    ['C', 5.4, 22.9, TOP - 0.3, TOP + 0.9, -1, 1.9, 0xc4c8cb], ['C', 22.9, C, 17.1, 18.2, 0, 1.9, 0xc4c8cb], ['C', 22.9, C, 18.2, TOP, 0, 0.05, PANEL], ['S', 0, S, TOP - 0.3, TOP + 0.35, -0.5, 0.7, 0xc4c8cb], ['T', 0, T, TOP - 0.3, TOP + 0.35, -0.5, 0.5, 0xc4c8cb],
    ['S', 0, S, DG - 0.15, DG + 0.12, 0, 0.6, 0xb8b2a6], ['T', 0, T, DG - 0.15, DG + 0.12, 0, 0.3, 0xb8b2a6], ['C', 0, 5.4, DG - 0.15, DG + 0.12, 0, 0.25, 0xb8b2a6], ['C', 5.4, C, DG - 0.35, DG + 0.05, 0, 1.1, 0xa8a297],
    ...[[14.4, 15.2], [10.9, 11.55], [7, 7.6]].map(([a, z]) => ['S', a, z, -0.8, DG - 0.15, 0, 0.14, MARBLE]), ['C', 0, 0.85, -0.8, DG - 0.15, 0, 0.14, MARBLE], ['C', 5.05, 5.8, -0.8, DG - 0.15, 0, 0.14, MARBLE],
    ['S', 0.6, 6.6, 2.7, 3.25, 0, 0.7, 0xe3e5e2], ['S', 7.65, 9.1, -0.4, 2.3, 0, 0.06, 0x4a4d57], ['C', 14, 18.9, DG - 0.36, DG + 0.06, 1.1, 1.16, 0x1f8a4c], ['C', 16.05, 16.45, -0.4, 4.3, 0, 0.12, 0x1f8a4c],
  ],
  rails: [['S', 9, 14.6, -0.1, 0.95, 3.4, 'bars', 0x2f3b36]],
  street: [['clear', 'S', 0.9, 3.9, 1.5, 'tree'], ['clear', 'S', 10.4, 4.1, 1.5, 'tree'], ['pine', 'S', 5.9, 2.2, 1.9], ['pine', 'S', -3.5, 2.2, 1.6], ['bush', 'S', 9.8, 2.6, 1]],
  cloths: [['C', 19.2, 34.8, 3.6, 2.2, 0.6, 0xe6e4dd]],
  boards: [
    ['S', 11.55, 14.4, 2.35, 4.55, 0.08, 'bar', 0.5], ['S', 7.65, 10.9, 2.35, 4.55, 0.08, 'darling', 0.5], ['T', 0.45, 3.85, 2.35, 4.55, 0.08, 'darling', 0.5], ['C', 0.9, 5.05, 2.3, 4.55, 0.08, 'holes'],
    ['S', 0.6, 3.2, -0.2, 2.65, 0.06, 'shutter'], ['S', 0.6, 6.6, 3.3, 4.5, 0.06, 'shutter'], ['C', 8.3, 10.9, -0.3, 3.5, 0.06, 'shutter'], ['C', 11.2, 13.8, -0.3, 3.5, 0.06, 'shutter'], ['S', 0.9, 3.4, 2.74, 3.2, 0.72, 'grid', 0.1],
    ['S', 7.95, 8.75, 0.7, 1.8, 0.09, 'cash', 0.5], ['S', 14.5, 15.1, 2.7, 3.2, 0.16, 'number'], ['C', 13.85, 14.1, 2.95, 4.35, 0.2, 'tattoo', 0.6], ['C', 14.2, 16, 2.95, 3.5, 0.06, 'faint', 0.2],
  ],
  pictures: {
    bar: [285, 220, (g, w, h) => sheet(g, w, h, 2.85, '?')], darling: [340, 220, (g, w, h) => sheet(g, w, h, 3.4, 'darling')], holes: [325, 220, (g, w, h) => sheet(g, w, h, 3.25)],
    shutter: [192, 176, (g, w, h) => { ground(g, w, h, '#77746f'); for (let y = 0; y < h; y += 7) (g.fillStyle = '#5a5753'), g.fillRect(0, y, w, 3); }], grid: cars.pictures.grid,
    cash: [70, 96, (g, w, h) => { ground(g, w, h, '#c3c8cc'); (g.fillStyle = '#27394e'), g.fillRect(12, 12, 46, 30), (g.fillStyle = '#5b6066'), g.fillRect(14, 54, 28, 22), g.fillRect(46, 54, 12, 8); }],
    number: [60, 50, (g, w, h) => { ground(g, w, h, '#b7b5b2'); says(g, '24', w / 2, h / 2, w, 'plain', 34, '#26272a'); }],
    tattoo: [26, 140, (g, w, h) => { ground(g, w, h, '#151316'); [...'TATTOO'].forEach((c, k) => says(g, c, w / 2, h * (0.1 + k * 0.16), w, 'plain', 21, '#e8352c')); }],
    // green letters on black, which the photographs do not show well enough to read
    faint: [180, 55, (g, w, h) => { ground(g, w, h, '#1a1d1a'); g.strokeStyle = '#7d9b5a', g.lineWidth = 5, g.lineCap = 'round', g.beginPath(); for (let x = 22; x < w - 20; x += 23) g.moveTo(x, h * 0.36), g.quadraticCurveTo(x + 5, h * 0.8, x + 14, h * (0.4 + 0.02 * (x % 9))); g.stroke(); }],
  },
  glows: [['S', 13, 1.2, 3, 2.8, 1, 0.6], ['T', 2, 1.2, 3, 2.8, 1, 0.6], ['C', 23, 1.6, 4, 2.4, 2, 1.4], ['C', 31, 1.6, 4, 2.4, 2, 1.4]],
};

// ---- across Χατζηχρήστου, by the small park: bronze and glass, SMILE, and a café under brown awnings
const MG = 4.1, MF = 3.1, BRONZE = 0x5e564b, E = 18.5, B = 16.8;
const sRing = [[-21.6, -36.2, 1], [-27.3, -18.6, 1], [-43.3, -23.7, 0], [-40.4, -32.7, 2], [-34, -30.7, 2], [-31.3, -39.3, 0]];
const smile = {
  name: 'syggrou-chatzichristou smile', at: AT, seed: 19270, levels: 5, gf: MG, fh: MF, back: 0, first: 9, style: 5, paint: BRONZE,
  ...blind(sRing, { E: 0, S: 1 }),
  plain: [['E', 0, null, -0.8, MG, 0, 0xc9c5ba], ['S', 0, null, -0.8, MG, 0, 0xa9b3a4]],
  panes: [
    ...range(4).flatMap((k) => [['E', 0.3, E - 0.2, MG + (k ? 0.35 : 1.35) + MF * k, MG + 2.85 + MF * k, 0.04, STRIP, 0, 5, k + 1], ['S', 0.3, B - 0.3, MG + (k ? 0.35 : 1.35) + MF * k, MG + 2.85 + MF * k, 0.04, STRIP, 0, 5, k + 1]]),
    ['E', 0.8, 5.6, 0.1, 2.7, 0.04, BIG, CAFE, 2], ['E', 6.2, 11.6, 0.1, 2.7, 0.04, BIG, CAFE, 2], ['E', 12.2, 17.8, 0.1, 2.7, 0.04, BIG, CAFE, 2], ['S', 9.2, 12.4, 0.1, 2.6, 0.04, BIG, CAFE, 1], ['S', 13, 16.1, 0.1, 2.6, 0.04, BIG, CAFE, 1], ['S', 1, 3, 0, 2.6, 0.04, DOOR],
  ],
  boxes: [
    ...range(7).map((k) => ['E', 0.1 + k * 3.02, 0.3 + k * 3.02, MG, 16.4, 0, 0.22, 0x3f3a33]), ...range(6).map((k) => ['S', 0.1 + k * 3.25, 0.3 + k * 3.25, MG, 16.4, 0, 0.22, 0x3f3a33]),
    ['E', 0, E, MG - 0.1, MG + 1.25, 0, 0.12, 0xe9e8e4], ['S', 0, B, MG - 0.1, MG + 1.25, 0, 0.12, 0xe9e8e4], ['E', 0, E, 16.3, 16.6, -0.3, 0.3, 0x8a8377], ['S', 0, B, 16.3, 16.6, -0.3, 0.3, 0x8a8377],
    ...[[0, 0.7], [5.7, 6.1], [11.7, 12.1], [17.9, 18.49]].map(([a, z]) => ['E', a, z, -0.8, MG - 0.1, 0, 0.12, 0xe2dfd6]), ...[4.2, 5.2].map((u) => cooler('S', u, MG + 1.5)), cooler('E', 13, MG + 1.4),
  ],
  cloths: [['E', 0.4, E - 0.3, 3.75, 2.6, 0.75, 0x9a5234], ['S', 8.8, B - 0.3, 3.75, 1.6, 0.8, 0xb7704f]],
  boards: [['E', 5.4, 10.2, MG - 0.02, MG + 1.85, 0.26, 'smile', 0.15], ['E', 12.4, 15.2, 2.72, 3.2, 0.06, 'meals', 0.15], ['S', 4, 8.4, 0, 2.7, 0.06, 'down'], ['S', 12.6, 15.6, MG + 2 * MF + 1, MG + 2 * MF + 2.2, 0.26, 'smile', 0.1]],
  pictures: {
    smile: [440, 176, (g, w, h) => {
      ground(g, w, h, '#eceef0'); g.strokeStyle = '#dcdfe4', g.lineWidth = 2; for (let y = 5; y < h; y += 9) for (let x = 0; x < w; x += 18) g.beginPath(), g.arc(x + (y % 2) * 9, y, 7, 0.2, Math.PI - 0.2), g.stroke();
      const x = w / 2, y = h * 0.52; g.strokeStyle = '#5b72b4'; for (let k = 0; k < 26; k++) { const a = (k / 26) * 2 * Math.PI, r = 47 + 9 * ((k * 7) % 3); g.lineWidth = 4, g.beginPath(), g.arc(x + r * 1.15 * Math.cos(a), y + r * Math.sin(a), 8 + 3 * (k % 3), a, a + 4), g.stroke(); }
      (g.fillStyle = '#f7f8fa'), g.beginPath(), g.arc(x, y, 42, 0, 7), g.fill(), says(g, 'SMILE', x, y, 74, 'didot', 25, '#5b72b4');
    }],
    meals: [280, 48, (g, w, h) => { ground(g, w, h, '#f1f1ee'); says(g, 'BREAKFAST', w * 0.3, h * 0.5, w * 0.5, 'thin', 27, '#4a5fa3'), says(g, 'LUNCH', w * 0.77, h * 0.5, w * 0.34, 'thin', 27, '#4a5fa3'); }],
    down: [220, 135, (g, w, h) => { ground(g, w, h, '#8d8f86'); for (let y = 0; y < h; y += 7) (g.fillStyle = '#6c6e67'), g.fillRect(0, y, w, 3); }],
  },
  // the small park between this house and Συγγρού
  street: [['palm', 'E', 1.6, 21.4, 1], ['palm', 'E', 7.9, 16, 1], ['palm', 'E', 22, 26, 1.1], ['pine', 'E', 13.2, 20, 1.7], ['pine', 'E', 8.8, 25.8, 1.6], ['pine', 'E', 4.5, 22.5, 1.5], ['pine', 'E', 18, 20, 1.6], ['mulberry', 'E', 17.1, 27.2, 1.2], ['bush', 'E', -1.8, 17.4, 1.4]],
  glows: [['E', 4, 1.8, 4, 2.4, 2, 1.3], ['E', 14, 1.8, 4, 2.4, 2, 1.3], ['S', 13, 1.4, 3, 2.4, 1.9, 1.3]],
};

// ---- Συγγρού 15: the seat of the Region, a hall open to the street as high as the house, two striped columns in it
const RG = 4.7, RF = 2.95, RTOP = 22.4, BROWN = 0x5d332d, LIMB = 0xcfc3b6, W = 17.4;
const rRing = [[25.2, -4.9, 1], [25.63, -5.32, 1], [29.84, -1.04, 1], [41.38, -12.4, 1], [37.18, -16.68, 1], [37.6, -17.1, 0], [50.9, -3.5, 2], [38.4, 8.6, 0]];
const HALL = 16.2, POSTS = [5.55, 11.15], NAME = 'ΠΕΡΙΦΕΡΕΙΑ';
const upright = (text) => (g, w, h) => { ground(g, w, h, '#5d332d'); [...text].forEach((c, k, all) => says(g, c, w / 2, (h * (k + 0.5)) / all.length, w, 'plain', w * 0.8, '#d9d0c8')); };
const region = {
  name: 'syggrou-chatzichristou region', at: AT, seed: 9396, levels: 7, gf: RG, fh: RF, back: 0, first: 9, style: 5, paint: BROWN,
  ...blind(rRing, { F: 0, M: 1, K: 2, L: 3, G: 4 }, { S: { wall: 0, from: [0.6 - W, 0], to: [0.6, 0] }, side: { wall: 7 } }),
  plain: [...['F', 'M', 'K', 'L', 'G'].map((f) => [f, 0, null, -0.8, RG, 0, BROWN]), ['F', 0, null, 5.4, RTOP, 0.03, LIMB], ['G', 0, null, 5.4, RTOP, 0.03, LIMB]],
  panes: [...range(6).flatMap((k) => [[0.4, 4.4], [5.5, 10.1], [11.2, 15.8]].map(([a, z]) => ['K', a, z, RG + 1 + RF * k, RG + 2.25 + RF * k, 0.04, STRIP, 0, 3, k + 1])), ['K', 5.5, 10.1, 2, 3.4, 0.04, BIG, OFFICE, 3], ...[[0.4, 4.4], [5.5, 10.1], [11.2, 15.8]].map(([a, z]) => ['K', a, z, 3.85, 4.5, 0.04, STRIP, 0, 3, 0])],
  boxes: [
    ['S', 0.02, W - 0.02, RTOP, 24.1, -6.2, 0.5, LIMB], ['S', 0.6, W - 0.6, RG, 5.4, -2.2, 0.1, LIMB], ['K', 0, HALL, 3.45, 3.7, 0, 0.25, 0x77787a],
    ...[4.95, 10.65].map((u) => ['K', u - 0.35, u + 0.35, -0.8, RTOP, 0, 0.4, 0x532c27]),
  ],
  // the bands of the columns: pink and ochre by turns
  rounds: POSTS.flatMap((u) => [...range(4).map((k) => [k * 1.175, (k + 1) * 1.175, k]), ...range(15).map((k) => [5.4 + k * (17 / 15), 5.4 + (k + 1) * (17 / 15), k])].map(([a, z, k]) => ['S', u, -1.1, 0.52, a || -0.4, z, k % 2 ? 0xdfc6bd : 0xcf9d66])),
  rails: [['S', 1, 4.6, 0, 1, 0.4, 'bars', 0x8d8f8e], ['S', 12.3, 16.2, 0, 1, 0.4, 'bars', 0x8d8f8e]],
  street: [['pine', 'S', 13.8, 4, 1.5], ['pine', 'S', -1, 4, 1.5]],
  boards: [['S', 2, 15.4, 5.4, 6.7, 0.12, 'region'], ['L', 0.4, 1.4, 8.5, 20.5, 0.05, 'left'], ['M', 4.6, 5.6, 8.5, 20.5, 0.05, 'left'], ['side', 0.2, 3.8, 23.2, 24.05, 0.06, 'blue', 0.1], ['K', 0.4, 4.4, 0, 3.4, 0.05, 'closed'], ['K', 11.2, 15.8, 0, 3.4, 0.05, 'closed'], ['K', 5.5, 10.1, 0, 2, 0.06, 'doors']],
  pictures: {
    // a board cannot be seen through, so the columns behind the letters are painted into it
    region: [690, 67, (g, w, h) => { const m = w / 13.4; ground(g, w, h, '#4d2b27'); for (const u of POSTS) (g.fillStyle = '#dcc4b8'), g.fillRect((u - 2.52) * m, 0, 1.04 * m, h); says(g, NAME, w * 0.255, h * 0.54, w * 0.49, 'plain', h * 1.05, '#8294bb', 800), says(g, 'ΑΤΤΙΚΗΣ', w * 0.79, h * 0.54, w * 0.4, 'plain', h * 1.05, '#8294bb', 800); (g.fillStyle = '#e2ddd2'), g.beginPath(), g.moveTo(w * 0.51, h * 0.2), g.lineTo(w * 0.545, h * 0.4), g.lineTo(w * 0.58, h * 0.2), g.lineTo(w * 0.555, h * 0.9), g.lineTo(w * 0.535, h * 0.9), g.fill(); }],
    left: [56, 672, upright(NAME)],
    blue: [300, 71, (g, w, h) => { ground(g, w, h, '#24508f'); says(g, NAME, w / 2, h * 0.3, w * 0.9, 'plain', h * 0.42, '#f0f2f5'), says(g, 'ΑΤΤΙΚΗΣ', w / 2, h * 0.73, w * 0.9, 'plain', h * 0.42, '#f0f2f5'); }],
    closed: [200, 170, (g, w, h) => { ground(g, w, h, '#4a4849'); for (let y = 0; y < h; y += 6) (g.fillStyle = '#363435'), g.fillRect(0, y, w, 2); }],
    doors: [368, 160, (g, w, h) => { ground(g, w, h, '#1f3262'); (g.fillStyle = '#2c4a80'), g.beginPath(), g.arc(w * 0.3, h * 1.1, h * 0.9, 0, 7), g.fill(); for (let k = 0; k <= 6; k++) (g.fillStyle = '#a9adb0'), g.fillRect((w - 6) * (k / 6), 0, 6, h); for (const x of [0.42, 0.58]) (g.strokeStyle = '#eef1f5'), (g.lineWidth = 3), g.beginPath(), g.arc(w * x, h * 0.2, 9, 0, 7), g.stroke(); }],
  },
  glows: [['K', 7.8, 1.5, 3.4, 3, 1.9, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_30': { 9398: arty, 20772: hotel, 20771: cars, 20439: bar, 19270: smile, 9396: region } };
