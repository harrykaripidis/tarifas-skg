// 3ης Σεπτεμβρίου with Αβέρωφ, the blue bookshop. Measured on Mapillary 1019081118721618, 181131831046106, 134934259241418 and 5935800189780396 (April 2022), 1660452164429677, 1321521758749386 and 661701615410491 (July 2023),
// 6529660080425221 and 1491179604748162 (June 2023). See src/world/portrait.js for what the numbers are.
import { BIG, OFFICE, WINDOW, ground, says } from './draw.js';

const AT = [-505, -1471];
const BLUE = '#182775', GOLD = '#f0a01e', TAUPE = 0x93857a, CREAM = 0xcdc8bc, GREY = 0xb7b3a9, LEDGE = 0x85776c;
const GF = 5, FH = 3.4, base = (k) => GF + FH * (k - 1);

/** Light from above to below, as under a deep ceiling. */
const fall = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(0, y, 0, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const raised = (g, text, x, y, wide, size) => { says(g, text, x + 3, y + 4, wide, 'plain', size, '#0e1747', 800), says(g, text, x, y, wide, 'plain', size, GOLD, 800); };

function logo(g, w, h) {
  ground(g, w, h, BLUE); const disc = (r, col) => { (g.fillStyle = col), g.beginPath(), g.arc(w / 2, h / 2, w * r, 0, 7), g.fill(); };
  disc(0.48, '#e9e7df'), disc(0.44, '#1b2145'), disc(0.4, '#e9e7df'), disc(0.31, GOLD);
  (g.strokeStyle = '#1b2145'), (g.lineWidth = 3);
  for (let k = 0; k < 24; k++) { const a = (k * Math.PI) / 12; g.beginPath(), g.moveTo(w / 2 + Math.cos(a) * w * 0.34, h / 2 + Math.sin(a) * w * 0.34), g.lineTo(w / 2 + Math.cos(a) * w * 0.38, h / 2 + Math.sin(a) * w * 0.38), g.stroke(); }
  says(g, 'ΤΖ', w / 2, h * 0.47, w * 0.4, 'slab', h * 0.27, '#5a3b10'), (g.fillStyle = '#5a3b10'), g.fillRect(w * 0.32, h * 0.62, w * 0.36, 4);
}
const name = (g, w, h) => { ground(g, w, h, BLUE), raised(g, 'ΕΚΔΟΣΕΙΣ ΤΖΙΟΛΑ', w / 2, h * 0.52, w * 0.97, h * 0.86); };
const sub = (g, w, h) => { ground(g, w, h, BLUE), raised(g, 'ΕΠΙΣΤΗΜΟΝΙΚΟ', w / 2, h * 0.27, w * 0.96, h * 0.43), raised(g, 'ΒΙΒΛΙΟΠΩΛΕΙΟ', w / 2, h * 0.75, w * 0.96, h * 0.43); };

/** Shutter of open links, laid like bricks: one sees the dark shop through it. */
function links(g, x, y, w, h, a, b) {
  (g.fillStyle = '#a9abae'), g.fillRect(x, y, w, h), (g.fillStyle = '#34343a');
  for (let r = 0; r * b < h - 2; r++) for (let c = -1; c * a < w; c++) { const l = Math.max(x, x + c * a + (r % 2 ? a / 2 : 0)), z = Math.min(x + w, x + c * a + (r % 2 ? a / 2 : 0) + a - 3); if (z > l) g.fillRect(l, y + r * b + 2, z - l, b - 3); }
}
function lattice(g, w, h) {
  ground(g, w, h, '#a6a8aa'), links(g, w * 0.035, h * 0.07, w * 0.93, h * 0.88, 21, 11);
  (g.fillStyle = '#c0c2c3'), g.fillRect(0, 0, w, h * 0.06), g.fillRect(0, h * 0.95, w, h * 0.05);
}
function shop(g, w, h) {
  const m = w / 8.05; ground(g, w, h, '#cfd0cc');
  const books = (x, wide) => {
    fall(g, x, h * 0.03, wide, h * 0.9, '#747b77', '#474d4a');
    (g.fillStyle = 'rgba(70,76,74,.35)'); for (let y = h * 0.08; y < h * 0.9; y += 7) g.fillRect(x, y, wide, 2);
    for (let r = 0; r < 5; r++) for (let c = 0; c * 13 < wide - 14; c++) (g.fillStyle = ['#f0eee6', '#3d6aa8', '#dfe6ea', '#a9483c', '#4b8f8a', '#e7d9a8', '#29436f'][(r * 3 + c * 5 + ((r * c) % 3)) % 7]), g.fillRect(x + 7 + c * 13, h * 0.5 + r * h * 0.075, 10, h * 0.06);
    (g.fillStyle = '#fff3cf'); for (const k of [0.25, 0.7]) g.beginPath(), g.arc(x + wide * k, h * 0.07, 4, 0, 7), g.fill();
  };
  books(m * 0.12, m * 1.65), books(m * 6.3, m * 1.62);
  links(g, m * 2.45, h * 0.04, m * 3.15, h * 0.92, 15, 8);
  (g.fillStyle = '#d7d9d8'); for (const u of [2.4, 3.05, 4.0, 4.95, 5.55]) g.fillRect(m * u, h * 0.03, 5, h * 0.93); g.fillRect(m * 2.4, h * 0.24, m * 3.2, 5);
  (g.fillStyle = '#f3f2ec'), g.fillRect(m * 3.55, h * 0.5, 22, 28), g.fillRect(m * 4.4, h * 0.52, 26, 18);
}
/** The open porch at the left, with its grey fence and the gate in it. */
function porch(g, w, h) {
  const m = w / 6.4, Y = (y) => h * (1 - y / 3.75); fall(g, 0, 0, w, h, '#5b554e', '#7d766c');
  fall(g, m * 3.6, 0, m * 1.2, h, '#3f3b37', '#575149'), fall(g, m * 4.75, 0, m * 1.65, h, '#8d887d', '#a5a094'), (g.fillStyle = '#55534f'), g.fillRect(m * 4.95, Y(2.9), m * 0.85, m * 2.9);
  (g.fillStyle = '#4b4640'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w, 0), g.lineTo(m * 4.75, Y(3.2)), g.lineTo(m * 0.9, Y(3.2)), g.fill();
  (g.fillStyle = '#979a9b'), g.fillRect(0, Y(1.75), w, m * 1.7), (g.strokeStyle = '#6c7072'), (g.lineWidth = 3);
  for (const [a, b] of [[0.5, 1.1], [1.5, 1.1], [2.2, 2.9], [3.5, 3.1], [5.7, 6.1]]) g.beginPath(), g.moveTo(a * m, Y(0.05)), g.lineTo(b * m, Y(1.75)), g.stroke();
  (g.fillStyle = '#6a6b69'), g.fillRect(m * 4.05, Y(1.6), m * 1.35, m * 1.4), (g.strokeStyle = '#b4b7b7'), (g.lineWidth = 5), g.strokeRect(m * 4.05, Y(1.6), m * 1.35, m * 1.45);
  (g.fillStyle = '#ecebe5'), g.fillRect(m * 3.72, Y(1.45), 15, 20);
}
function entrance(g, w, h) {
  ground(g, w, h, '#1f2022'); const m = h / 4.3, Y = (y) => h - y * m;
  fall(g, 6, 6, w - 12, Y(2.6) - 10, '#77756d', '#3b3b3a'), (g.fillStyle = '#17181a'); for (let x = 8; x < w; x += 13) g.fillRect(x, 0, 4, Y(2.6)); g.fillRect(0, Y(3.5), w, 5);
  for (let k = 0; k < 4; k++) { const x = (w * k) / 4; (g.fillStyle = '#2d2f31'), g.fillRect(x + 4, Y(2.5), w / 4 - 8, m * 2.45); for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) (g.fillStyle = r % 2 ? '#50575a' : '#444a4e'), g.fillRect(x + 12 + c * (w / 8 - 9), Y(2.35) + r * m * 0.43, w / 8 - 15, m * 0.36); }
  (g.fillStyle = '#e6e4dc'), g.fillRect(w * 0.3, Y(1.75), 17, 23), g.fillRect(w * 0.57, Y(1.7), 20, 14);
}
const roller = (g, w, h) => { ground(g, w, h, '#8f8d86'); (g.fillStyle = '#6d6b65'); for (let y = 5; y < h; y += 7) g.fillRect(0, y, w, 2); g.fillRect(0, 0, w, 4), g.fillRect(0, 0, 4, h), g.fillRect(w - 4, 0, 4, h); };
function office(g, w, h) {
  ground(g, w, h, '#74777a'); (g.fillStyle = '#5fae4b'), g.beginPath(), g.moveTo(w, 0), g.lineTo(w * 0.35, 0), g.lineTo(w, h * 0.3), g.fill(), (g.fillStyle = '#b7dba6'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.35, 0), g.lineTo(0, h * 0.2), g.fill();
  (g.fillStyle = '#54575a'), g.fillRect(0, h * 0.27, w * 0.3, h * 0.73), (g.strokeStyle = '#5a5d60'), (g.lineWidth = 3), g.strokeRect(w * 0.45, h * 0.45, w * 0.38, h * 0.24);
}
function teal(g, w, h) {
  ground(g, w, h, '#2b8f88'), (g.fillStyle = '#23302f'), g.fillRect(12, h * 0.1, w - 24, h * 0.78), (g.strokeStyle = '#4c6a67'), (g.lineWidth = 2), g.beginPath();
  for (let x = -h; x < w; x += 14) g.moveTo(Math.max(12, x), h * 0.1 + Math.max(0, 12 - x)), g.lineTo(Math.min(w - 12, x + h * 0.78), h * 0.1 + Math.min(h * 0.78, w - 12 - x)); g.stroke();
}

const upper = [2, 3, 4, 5, 6];
const books = {
  name: 'septemvriou-h7 bookshop', at: AT, seed: 7575, levels: 8, gf: GF, fh: FH, back: 1, first: 2, sun: true, paint: TAUPE, slab: [0.22, 0xa89d90], worn: 0.5,
  flats: { rail: 'bars', iron: 0xb4b0a6, cloth: false },
  ring: [[-18.5, -9.1, 1], [1, -5.7, 1], [-3, 13.4, 1], [-9, 18.1, 0], [-17.2, 6.9, 2], [-12.6, 2.5, 2], [-15, 0.1, 2], [-19.2, 2.7, 0]],
  frames: { A: { wall: 0 }, S: { wall: 1 }, C: { wall: 2 } },
  storeys: { 0: [[5.3, 'blind'], [12.4, 'flats'], [19.5, 'flats'], [19.85, 'blind']], 1: [[6.7, 'blind'], [12.9, 'flats'], [19.1, 'flats'], [19.54, 'blind']], 2: [[2.1, 'blind'], [7.1, 'flats'], [7.65, 'blind']] },
  plain: [['A', 0, null, -0.8, GF, 0, GREY], ['S', 0, null, -0.8, GF, 0, GREY], ['C', 0, null, -0.8, GF, 0, GREY]],
  panes: [
    ['S', 0.4, 6.2, 6.1, 7.8, 0.39, BIG, OFFICE, 4, 1], ['S', 7.2, 19.1, 6.1, 7.8, 0.39, BIG, OFFICE, 9, 1],
    ['A', 0.6, 5, 6.1, 7.8, 0.39, BIG, OFFICE, 3, 1], ['A', 5.7, 17.6, 6.1, 7.8, 0.39, BIG, OFFICE, 9, 1], ['C', 2.6, 7.2, 6.1, 7.8, 0.39, BIG, OFFICE, 4, 1],
    ...upper.flatMap((k) => [['S', 0.05, 2.95, base(k) + 0.12, base(k) + 3.2, 0.04, WINDOW, 0, 1, k], ['S', 3.45, 6.35, base(k) + 0.12, base(k) + 3.2, 0.04, WINDOW, 0, 1, k]]),
  ],
  boxes: [
    ['S', -0.13, 19.88, GF, 8.17, 0, 0.35, CREAM], ['A', -0.34, 17.9, GF + 0.01, 8.16, 0, 0.35, CREAM], ['C', 2.1, 7.77, GF + 0.01, 8.16, 0, 0.35, CREAM],
    ['S', 6.55, 6.85, GF + 0.02, 8.15, 0.35, 0.47, CREAM], ['A', 5.2, 5.5, GF + 0.02, 8.15, 0.35, 0.47, CREAM],
    ['S', -0.13, 19.88, 5.85, 6, 0.35, 0.42, 0xdad5ca], ['A', -0.34, 17.9, 5.86, 5.99, 0.35, 0.42, 0xdad5ca], ['C', 2.1, 7.77, 5.86, 5.99, 0.35, 0.42, 0xdad5ca],
    ...[3, 4, 5, 6, 7].flatMap((k) => [['S', 0, 6.65, base(k) - 0.15, base(k) + 0.1, 0, 0.14, LEDGE], ['A', 0, 5.25, base(k) - 0.15, base(k) + 0.1, 0, 0.14, LEDGE]]),
    ...[1.3, 2.6, 3.9].map((u) => ['A', u, u + 0.05, 8.2, base(7), 0, 0.03, LEDGE]),
    ...[[0.7, 2], [4.4, 2], [0.7, 3], [4.4, 3], [4.4, 6]].map(([u, k]) => ['S', u, u + 0.85, base(k) + 0.3, base(k) + 0.88, 0.05, 0.4, 0xd2d1cb]),
    // The map gives this house two metres of the yellow one next door: they get that one's colours as far up as it goes.
    ['C', 0, 2.08, GF, 16, 0, 0.05, 0xe2cd9f], ['C', 0, 2.08, 3.4, GF, 0, 0.12, 0xe4e6e2],
    ['S', 9.35, 17.4, -0.1, 0.12, 0, 0.3, 0xd6d4cc], ['A', 13, 13.2, -0.8, 4.9, 0, 0.14, CREAM], ['A', 16.4, 16.6, -0.8, 4.9, 0, 0.14, CREAM],
    ...[1.2, 5.2, 9.2].map((u) => ['A', u - 0.1, u + 2.9, 1.42, 1.54, 0, 0.16, 0xd6d2c7]),
  ],
  rounds: [['S', 11.45, 0.12, 0.3, -0.1, 3.76, 0xdedfda], ['S', 15.25, 0.12, 0.3, -0.1, 3.76, 0xdedfda]],
  cloths: [['S', 7, 18.9, base(6) - 0.25, 1.4, 0.5, 0x3f9c80], ['S', 7, 10, base(5) - 0.25, 1.4, 1, 0xdfe3dc], ['C', 2.4, 6.9, base(5) - 0.25, 1.4, 0.5, 0x4a8f78], ['C', 2.4, 6.9, base(4) - 0.25, 1.3, 0.4, 0xa5603c]],
  boards: [
    ['S', -0.1, 19.64, 3.78, 4.98, 0.12, 'blue', 0.12], ['A', -0.1, 12.9, 3.78, 4.98, 0.12, 'blue', 0.12], ['C', 2.1, 7.7, 3.78, 4.98, 0.12, 'blue', 0.12],
    ['S', 5.05, 6.15, 3.83, 4.93, 0.16, 'logo', 0.12], ['S', 6.3, 11.7, 4.02, 4.76, 0.16, 'name', 0.12], ['S', 12.35, 15.3, 4, 4.76, 0.16, 'sub', 0.12],
    ['A', 1.9, 2.95, 3.85, 4.9, 0.16, 'logo', 0.12], ['A', 3.1, 8, 4.05, 4.72, 0.16, 'name', 0.12], ['A', 8.4, 11, 4.05, 4.72, 0.16, 'sub', 0.12],
    ['C', 2.15, 3.2, 3.85, 4.9, 0.16, 'logo', 0.12], ['C', 3.25, 6.05, 4.1, 4.66, 0.16, 'name', 0.12], ['C', 6.15, 7.62, 4.12, 4.64, 0.16, 'sub', 0.12],
    ['S', 0.9, 7.3, 0, 3.75, 0.05, 'porch'], ['S', 9.35, 17.4, 0.05, 3.76, 0.05, 'shop', 0.3], ['C', 2.85, 7.25, 0, 3.72, 0.06, 'lattice', 0.05],
    ...[1.2, 5.2, 9.2].map((u) => ['A', u, u + 2.8, 1.54, 2.95, 0.05, 'roller']),
    ['A', 13.2, 16.4, 0, 4.3, 0.05, 'entrance', 0.05], ['A', 17.95, 19.8, 0, 3.4, 0.05, 'teal'], ['C', 0.02, 2.08, 0, 3.4, 0.06, 'office'],
  ],
  pictures: { blue: [16, 16, (g, w, h) => ground(g, w, h, BLUE)], logo: [130, 130, logo], name: [600, 84, name], sub: [310, 80, sub], lattice: [440, 372, lattice], shop: [684, 316, shop], porch: [512, 300, porch], entrance: [300, 403, entrance], roller: [224, 112, roller], office: [160, 264, office], teal: [160, 294, teal] },
  glows: [['S', 13.4, 1.4, 4, 2.4, 2.4, 0.9]],
  rails: [['A', 6.5, 10.5, -0.1, 0.95, 4.6, 'bars', 0x2b4fa8]],
  street: [
    ['clear', 'S', 14.7, 5.7, 1.5, 'tree'], ['mulberry', 'S', 6.3, 2.7, 0.9],
    ['orange', 'A', 5.5, 4.1, 1], ['mulberry', 'A', 10, 4, 1.2], ['mulberry', 'A', 16.6, 4.1, 1],
    ['planter', 'A', 12.7, 0.6], ['planter', 'A', 17.2, 0.6],
    ...[8.5, 11, 13.5, 16].map((u) => ['bollard', 'S', u, 3.3]),
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_21': { 7575: books } };
