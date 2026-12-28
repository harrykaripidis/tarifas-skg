// Πλατεία Γκύζη with Αμφείας. Measured on Mapillary 391497426123991, 158670669990232, 137169885513547, 348160800576751, 134793555730088, 318523603596310, 1166267504172691, 5103401189755855, 348513540377332 and 1173241930177718 (February 2022). The places that come with these photos are
// about four metres too near the houses 729, 714 and 718: they were moved until the fronts were as long as on the map. See src/world/portrait.js for what the numbers are.
import { BAKERY, BIG, CAFE, CLOTHES, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [1321, -2004], GREEN = 0x1f7358;
/** Where a storey begins. */
const base = (p, k) => p[0] + p[1] * (k - 1);
const bars = (g, w, h, n, col, wide = 4) => { g.fillStyle = col; for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - wide / 2, 0, wide, h); };
/** What cannot be read, or is not to be: strokes where the letters are. */
const strokes = (g, x, y, w, h, col) => { g.fillStyle = col; for (let k = 0, u = 0; u < w - h; k++, u += h * 0.95) g.fillRect(x + u, y, h * 0.3, h), g.fillRect(x + u, y + (k % 3) * h * 0.4, h * 0.7, h * 0.22); };

function chemistFront(g, w, h) { // two openings with brass frames, green railings and panels before them
  ground(g, w, h, '#a2968a'); const m = w / 5.5;
  for (const [a, b] of [[0.1, 2.5], [2.95, 5.4]]) {
    const x = a * m, l = (b - a) * m; (g.fillStyle = '#211d1a'), g.fillRect(x, 0, l, h), (g.fillStyle = '#3a342d'), g.fillRect(x + 6, h * 0.06, l - 12, h * 0.26);
    (g.strokeStyle = '#b08a3c'), (g.lineWidth = 4), g.strokeRect(x + 4, 4, l - 8, h * 0.88), g.beginPath(), g.moveTo(x, h * 0.34), g.lineTo(x + l, h * 0.34), g.moveTo(x + l / 2, 0), g.lineTo(x + l / 2, h * 0.9), g.stroke();
    (g.fillStyle = '#173f33'), g.fillRect(x, h * 0.9, l, h * 0.1);
  }
  for (let k = 0; k < 9; k++) (g.fillStyle = '#1d4a3c'), g.fillRect((2.98 + k * 0.29) * m, h * 0.44, 3, h * 0.48); g.fillRect(2.95 * m, h * 0.44, 2.45 * m, 4);
  (g.fillStyle = '#eceae4'), g.fillRect(3.05 * m, h * 0.36, 0.75 * m, h * 0.46), (g.fillStyle = '#3c8f86'), g.fillRect(3.1 * m, h * 0.4, 0.6 * m, h * 0.08), (g.fillStyle = '#9ed3d8'), g.fillRect(4.3 * m, h * 0.38, 1 * m, 6), g.fillRect(5.2 * m, h * 0.38, 6, h * 0.48), g.beginPath(), g.arc(4.6 * m, h * 0.46, 13, 0, 7), g.fill();
  (g.fillStyle = '#eceae4'), g.fillRect(0.65 * m, h * 0.5, 0.35 * m, h * 0.07), g.fillRect(1.7 * m, h * 0.68, 0.3 * m, h * 0.1);
}
function cross(g, w, h) { ground(g, w, h, '#d8dcd4'), (g.fillStyle = '#1f9a5c'); g.fillRect(w * 0.36, h * 0.16, w * 0.28, h * 0.68), g.fillRect(w * 0.14, h * 0.36, w * 0.72, h * 0.28); }
function slats(g, w, h) {
  ground(g, w, h, '#2a1a15'); for (let y = 2; y < h; y += h / 5) (g.fillStyle = '#7a3b27'), g.fillRect(0, y, w, h / 7.5);
  says(g, 'ΟΠΤΙΚΑ', w * 0.52, h * 0.36, w * 0.36, 'plain', h * 0.6, '#b9bbbd', 500), says(g, 'OCCHIALI', w * 0.62, h * 0.78, w * 0.22, 'plain', h * 0.36, '#e4e3df');
}
function barber(g, w, h) {
  ground(g, w, h, '#cfc7b4'); (g.fillStyle = 'rgba(90,80,62,.22)'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 3, h);
  says(g, 'ΑΝΔΡΙΚΑΙ', w * 0.6, h * 0.36, w * 0.5, 'slab', h * 0.2, '#4a453e'), says(g, 'ΚΟΜΜΩΣΕΙΣ', w * 0.62, h * 0.66, w * 0.62, 'slab', h * 0.2, '#4a453e');
}
function bianco(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#46303a'), f.addColorStop(1, '#221d2a'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  says(g, 'B', w * 0.3, h * 0.4, w * 0.4, 'didot', h * 0.62, '#d8d4d2', 400), says(g, 'N', w * 0.66, h * 0.4, w * 0.4, 'didot', h * 0.6, '#0f0d12', 400), says(g, 'Bianco Nero', w * 0.55, h * 0.82, w * 0.8, 'didot', h * 0.17, '#eceae8');
}
function acorn(g, w, h) {
  ground(g, w, h, '#c9c27c'); (g.strokeStyle = '#8d8a4e'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4);
  says(g, 'ΤΟ ΒΕΛΑ', w * 0.36, h * 0.36, w * 0.6, 'comic', h * 0.38, '#6e2d28'), says(g, 'ΙΔΙ', w * 0.88, h * 0.36, w * 0.18, 'comic', h * 0.38, '#6e2d28');
  (g.fillStyle = '#6b2f1f'), g.beginPath(), g.ellipse(w * 0.72, h * 0.4, w * 0.045, h * 0.15, 0, 0, 7), g.fill(), (g.fillStyle = '#4a2418'), g.beginPath(), g.ellipse(w * 0.72, h * 0.27, w * 0.055, h * 0.08, 0, 0, 7), g.fill(), g.fillRect(w * 0.715, h * 0.12, 4, h * 0.1);
  says(g, 'ΠΑΝΤΟΠΩΛΕΙΟ', w * 0.57, h * 0.77, w * 0.76, 'plain', h * 0.25, '#4a4030', 500);
}
const stripes = (g, w, h) => { ground(g, w, h, '#e2e1dc'); (g.fillStyle = '#5d6b70'); for (let x = 0; x < w; x += 22) g.fillRect(x, 0, 11, h); };
const bambini = (g, w, h) => { ground(g, w, h, '#a35a78'); [...'BAMBINI'].forEach((c, k) => says(g, c, w / 2, h * (0.3 + k * 0.095), w, 'didot', w * 0.6, '#5b1238')); };
function louvre(g, w, h) { ground(g, w, h, '#c9c7c0'); (g.fillStyle = '#8f8d86'); for (let y = 4; y < h; y += 8) g.fillRect(4, y, w - 8, 3); }
const lilac = (g, w, h) => { ground(g, w, h, '#4d4148'); (g.fillStyle = '#7d6877'), g.fillRect(4, h * 0.3, w - 8, h * 0.7), bars(g, w, h, 8, '#9a8092', 5), g.fillRect(0, h * 0.3, w, 6), g.fillRect(0, h * 0.62, w, 5); };
function roundel(g, w, h) { ground(g, w, h, '#3c4046'); (g.fillStyle = '#e9e5da'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.42, 0, 7), g.fill(), (g.strokeStyle = '#2b3b6b'), (g.lineWidth = w * 0.05), g.stroke(), says(g, 'N', w / 2, h * 0.53, w * 0.6, 'plain', w * 0.58, '#b8372c', 800); }
function goods(g, w, h) { // what shows under the big awning of the supermarket
  ground(g, w, h, '#1c1e22'); let s = 9; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 90; k++) (g.fillStyle = ['#8c3a30', '#cfc6a8', '#2f5f8f', '#b9812f', '#5f7f4a', '#d8d6d0'][k % 6]), g.fillRect(w * r() * 0.7, h * (0.42 + 0.5 * r()), 16, 11);
  (g.fillStyle = '#204a86'), g.fillRect(w * 0.02, h * 0.06, w * 0.2, h * 0.3), g.fillRect(w * 0.26, h * 0.06, w * 0.12, h * 0.2), (g.fillStyle = '#a5312a'), g.fillRect(w * 0.55, h * 0.06, w * 0.14, h * 0.5);
  (g.fillStyle = '#e0661f'), g.fillRect(w * 0.7, h * 0.04, w * 0.3, h * 0.62), (g.strokeStyle = '#f6b489'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.84, h * 0.3, h * 0.14, 0, 7), g.stroke(), (g.fillStyle = '#35302e'), g.fillRect(w * 0.7, h * 0.66, w * 0.3, h * 0.34);
}
function awningShop(g, w, h) {
  ground(g, w, h, '#d9d4cb'); (g.strokeStyle = '#d98a2c'), (g.lineWidth = 7); for (let k = 0; k < 5; k++) g.beginPath(), g.moveTo(w * (0.41 + 0.04 * k), h * 0.1), g.lineTo(w * (0.35 + 0.07 * k), h * 0.46), g.stroke();
  says(g, 'ΤΕΝΤΕΣ', w * 0.5, h * 0.66, w * 0.3, 'didot', h * 0.26, '#c07a3a'), strokes(g, w * 0.42, h * 0.84, w * 0.17, h * 0.08, '#c9a27a'), strokes(g, w * 0.04, h * 0.5, w * 0.2, h * 0.08, '#c9a27a');
}
const gilt = (g, w, h) => { g.fillStyle = '#23282b', g.fillRect(0, 0, w, h), (g.fillStyle = '#59605f'), g.fillRect(w * 0.55, h * 0.4, w * 0.42, h * 0.55), (g.fillStyle = '#7d817c'), g.fillRect(0, h * 0.84, w, h * 0.16), says(g, 'ΤΕΝΤΕΣ', w * 0.56, h * 0.27, w * 0.66, 'plain', h * 0.17, '#f0bb35'), strokes(g, w * 0.36, h * 0.4, w * 0.42, h * 0.07, '#e4ad33'); bars(g, w, h, 1, '#cfccc5', 10); };
function lattice(g, w, h) { ground(g, w, h, '#b9ad98'); g.fillStyle = '#4d463c'; for (let y = 3; y < h - 6; y += h / 2) for (let x = 3; x < w; x += h / 2) g.fillRect(x, y, h / 2 - 6, h / 2 - 6); }

const leaves = (g, w, h) => { ground(g, w, h, '#3d5426'); for (let k = 0; k < 700; k++) (g.fillStyle = ['#2c4220', '#5d7a34', '#7f8f45', '#86743a'][k % 4]), g.fillRect((k * 73) % w, (k * 37) % h, 3 + (k % 4), 5); };
/** Sprayed letters, of which only the swing is kept. */
const spray = (g, w, h) => { ground(g, w, h, '#b38a4c'), (g.strokeStyle = '#26211d'), (g.lineWidth = 5); for (const y of [0.3, 0.72]) for (let k = 0; k < 6; k++) { const x = w * (0.1 + 0.155 * k); g.beginPath(), g.arc(x, h * (y + 0.03 * (k % 2)), h * 0.1, k * 1.3, k * 1.3 + 4), g.lineTo(x + w * 0.06, h * (y - 0.12 + 0.24 * (k % 2))), g.stroke(); } };
const grille = (g, w, h) => { ground(g, w, h, '#2a2726'), bars(g, w, h, 9, '#8f8b84', 4), (g.fillStyle = '#8f8b84'), g.fillRect(0, h * 0.3, w, 4), g.fillRect(0, h * 0.7, w, 4); };
const bakerySign = (g, w, h) => { ground(g, w, h, '#4a1a1c'), (g.fillStyle = '#e6d6bd'), g.beginPath(), g.moveTo(w * 0.12, h * 0.5), g.lineTo(w * 0.22, h * 0.14), g.lineTo(w * 0.32, h * 0.5), g.fill(), g.fillRect(w * 0.155, h * 0.5, w * 0.13, h * 0.34), strokes(g, w * 0.4, h * 0.34, w * 0.52, h * 0.32, '#d9bf94'); };

const GREY = 0x8d8d92, YELLOW = 0xd8b25e, G = [4.2, 3.25];
const grey = {
  name: 'gkyzi grey', at: AT, seed: 729, levels: 6, gf: G[0], fh: G[1], back: 0, first: 1, sun: true, paint: GREY, slab: [0.28, 0xdedbd3],
  ring: [[-4, -34.1, 1], [19.2, -25.5, 1], [18.8, -20.4, 1], [1, -8.5, 0], [-4.7, -16.9, 2], [1.2, -20.8, 2], [-3.9, -22.5, 2], [-2.5, -24.9, 2], [-8.3, -27.7, 0]],
  frames: { S: { wall: 2 }, E: { wall: 1 }, N: { wall: 0 } },
  storeys: { 2: [[3.6, 'blind'], [13.8, 'flats', { tint: YELLOW }], [17.6, 'blind'], [21.42, 'flats', { tint: YELLOW }]], 1: [[5.12, 'flats', { tint: YELLOW }]], 0: [[9.4, 'flats', { tint: YELLOW }], [14.6, 'blind'], [24.75, 'flats', { tint: YELLOW }]] },
  plain: [['S', 0, 6.9, -0.8, 4.2, 0, 0x9b8f83], ['S', 6.9, null, -0.8, 4.2, 0, 0x8b8a88], ['E', 0, null, -0.8, 4.2, 0, 0x8b8a88], ['N', 0, null, -0.8, 4.2, 0, 0xb38a4c, 0.3]],
  panes: [
    ['S', 7.2, 9.7, 0.15, 3, 0.05, BIG, SMALL], ['S', 10.1, 12.4, 0.15, 3, 0.05, BIG, SMALL], ['S', 13.2, 15.8, 0.15, 3.1, 0.05, BIG, BAKERY], ['S', 16.7, 20.7, 0.15, 3.1, 0.05, BIG, BAKERY, 2], ['E', 0.6, 4.6, 0.3, 3, 0.05, BIG, BAKERY], ['N', 21.4, 23.8, 0, 3.1, 0.05, DOOR], ...[1, 2, 3, 4, 5].map((k) => ['N', 11, 13, base(G, k), base(G, k) + 3.2, 0.03, WINDOW, 0, 1, k]),
    ...[1, 2, 3, 4, 5].flatMap((k) => [['S', 0.5, 3.5, base(G, k), base(G, k) + 3.2, 0.03, WINDOW, 0, 1, k], ['S', 14.2, 17.2, base(G, k), base(G, k) + 3.2, 0.03, WINDOW, 0, 1, k]]),
  ],
  boxes: [
    // the white bands run over the grey walls in the line of the balconies
    ...[2, 3, 4, 5].flatMap((k) => [['S', 0, 3.6, base(G, k) - 0.32, base(G, k) + 0.16, 0, 0.06, 0xdedbd3], ['S', 13.8, 17.6, base(G, k) - 0.32, base(G, k) + 0.16, 0, 0.06, 0xdedbd3]]),
    ['S', 0.3, 3.6, 3.95, 4.2, 0, 1.3, 0xdedbd3], ['S', 13.8, 17.6, 3.95, 4.2, 0, 1.3, 0xdedbd3], ['S', 0, 21.42, 20.45, 20.75, 0, 0.9, 0xdedbd3],
    ['S', 6.75, 7.1, -0.8, 3.9, 0, 0.14, 0xd9d6cf], ['S', 9.72, 10.08, -0.6, 3, 0, 0.12, 0x2b2c2e], ['S', 12.45, 13.15, -0.8, 3.9, 0, 0.12, 0x9b9a97], ['S', 15.85, 16.65, -0.8, 3.9, 0, 0.12, 0x9b9a97], ['S', 20.75, 21.42, -0.8, 3.9, 0, 0.12, 0x9b9a97],
    ['N', 20.8, 21.4, -0.8, 3.7, 0, 0.14, 0x8c8378], ['N', 23.8, 24.4, -0.8, 3.7, 0, 0.14, 0x8c8378], ['N', 21.4, 23.8, 3.1, 3.7, 0, 0.14, 0x8c8378], ['N', 9.1, 11.1, 0.95, 1.1, 0, 0.14, 0xd6d2c8], ['N', 9.2, 11, 2.5, 3.1, 0, 0.05, 0xd6d2c8], ['N', 5, 5.12, -0.6, 4.2, 0, 0.12, 0x4b3a2c],
    ...[2, 3, 4, 5].map((k) => ['N', 9.4, 14.6, base(G, k) - 0.32, base(G, k) + 0.16, 0, 0.06, 0xdedbd3]),
    ['S', 1, 1.1, 2.95, 3.75, 0.06, 0.75, 0xc9ccc6],
  ],
  rails: [['S', 0.3, 3.6, 4.2, 1, 1.28, 'bars', 0xe4e1da], ['S', 13.8, 17.6, 4.2, 1, 1.28, 'bars', 0xe4e1da], ['S', 0.2, 21.3, 20.75, 0.9, 0.7, 'bars', 0xe4e1da]],
  cloths: [
    ['S', 7.1, 12.5, 3.95, 1, 0.12, 0x8d9094], ['S', 13, 16.9, 3.95, 1.5, 0.35, 0x86888d], ['S', 17, 21.3, 3.95, 1.5, 0.35, 0x86888d],
    ['S', 10.4, 13.6, base(G, 5) + 2.75, 1.4, 1.1, 0x2f8f60], ['S', 3.8, 10.2, base(G, 3) + 2.75, 1.5, 1.1, GREEN], ['S', 10.4, 13.6, base(G, 3) + 2.75, 1.5, 1.3, GREEN], ['S', 10.4, 13.6, base(G, 2) + 2.75, 1.5, 0.8, 0x24805f], ['S', 17.8, 21.3, base(G, 2) + 2.75, 1.5, 1.3, 0x24906a], ['S', 17.8, 21.3, base(G, 3) + 2.75, 1.5, 1.1, GREEN], ['S', 17.8, 21.3, base(G, 1) + 2.75, 1.4, 0.7, 0x1d6650], ['S', 17.8, 21.3, base(G, 5) + 2.75, 1.4, 0.8, 0x2f8f60],
    ['E', 0.05, 5, 3.95, 1.5, 0.35, 0x86888d], ['E', 0.3, 4.8, base(G, 3) + 2.75, 1.4, 1, GREEN], ['E', 0.3, 4.8, base(G, 4) + 2.75, 1.4, 0.6, 0x2f8f60],
  ],
  hedges: [['S', 18, 21, 3, 0.8]],
  boards: [['S', 1.2, 6.7, 0.02, 3.02, 0.06, 'chemistFront', 0.15], ['S', 1.25, 6.65, 3.04, 3.84, 0.08, 'chemist', 0.5], ['S', 7.12, 12.42, 3.02, 3.6, 0.1, 'slats', 0.25], ['S', 7.15, 12.45, 3.52, 3.85, 1.05, 'valance', 0.1], ['S', 15.98, 16.5, 1.2, 2.75, 0.14, 'list'], ['S', 0.72, 1.42, 2.95, 3.75, 0.78, 'cross', 1.2],
    ['N', 0.15, 2.4, 3.2, 3.8, 0.1, 'bakerySign', 0.25], ['N', 0.3, 4.4, -0.3, 2.3, 0.06, 'roller'], ['N', 5.7, 6.9, 2.3, 3.6, 0.05, 'vent'], ['N', 9.2, 11, 1.1, 2.5, 0.06, 'shutter'], ['N', 11.5, 13.4, 0.9, 2.3, 0.04, 'spray'], ['N', 13.7, 15.3, 0.1, 2.3, 0.06, 'grille'], ['N', 17.8, 19.4, 0.1, 2.3, 0.06, 'grille']],
  // the row of mulberries by the kerb, and the leaning one in its bed at the corner
  street: [['clear', 'S', 5.5, 1.4, 1.5, 'tree'], ['mulberry', 'S', 5.2, 3.4, 0.7], ['mulberry', 'S', 9.8, 3.4, 0.7], ['mulberry', 'S', 20, 3.1, 1.4], ['bush', 'S', 21.3, 2.8, 0.9], ['bush', 'S', 18.8, 3.2, 0.7]],
  pictures: { bakerySign: [240, 64, bakerySign], spray: [180, 130, spray], grille: [140, 190, grille], roller: [240, 150, louvre], shutter: [150, 120, (g, w, h) => { ground(g, w, h, '#8a4a3c'), (g.fillStyle = '#6b352b'); for (let y = 0; y < h; y += 9) g.fillRect(0, y, w, 3); }], vent: [100, 108, (g, w, h) => { ground(g, w, h, '#b38a4c'), (g.fillStyle = '#2e261e'); for (let y = 4; y < h; y += 13) for (let x = 3; x < w; x += 14) g.fillRect(x + (y % 2) * 3, y, 9, 8); }],
     chemistFront: [550, 300, chemistFront], chemist: plate(560, 83, '#241d1b', [['ΦΑΡΜΑΚΕΙΟΝ', 0.54, 'slab', 74, '#c02a33']]), slats: [530, 58, slats], cross: [90, 100, cross],
    valance: [530, 33, (g, w, h) => { ground(g, w, h, '#a5a8ac'), says(g, 'ΟΠΤΙΚΑ', w * 0.2, h * 0.54, w * 0.26, 'plain', h * 0.8, '#1f2124', 500), says(g, 'OCCHIALI', w * 0.45, h * 0.58, w * 0.2, 'plain', h * 0.6, '#1f2124', 500); }],
    list: [60, 180, (g, w, h) => { ground(g, w, h, '#6b1d20'), (g.fillStyle = '#e4d9c2'), g.beginPath(), g.arc(w / 2, h * 0.13, w * 0.2, 0, 7), g.fill(); for (let k = 0; k < 9; k++) g.fillRect(w * 0.2, h * (0.28 + 0.075 * k), w * 0.6, 5); }] },
  glows: [['S', 4, 1.4, 3, 2.4, 2.6, 2], ['S', 9.8, 1.4, 3, 2.4, 2.2, 1.6], ['S', 17, 1.4, 3.4, 2.8, 2, 1.1]],
};

const SAND = 0xc8b48a, F = [4.8, 3.05];
const felicita = {
  name: 'gkyzi felicita', at: AT, seed: 714, levels: 6, gf: F[0], fh: F[1], back: 1, first: 1, sun: true, paint: SAND, slab: [0.26, 0xcfcac0],
  ring: [[-7.3, -2.8, 0], [-15.6, -16.4, 2], [-7.8, -21.6, 0], [1, -8.5, 1]], frames: { S: { wall: 3 } },
  storeys: { 3: [[0.4, 'blind'], [5, 'flats'], [9.4, 'flats'], [10.07, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.8, 0, 0x6f7177]],
  panes: [['S', 1.05, 3.05, 0.1, 4, 0.06, SHOP, CLOTHES], ['S', 4.6, 6.4, 0, 3.4, 0.07, DOOR], ['S', 7.5, 9.7, 0.55, 2.7, 0.06, BIG, SMALL]],
  boxes: [
    ['S', 0.85, 1.05, -0.8, 4.2, 0, 0.12, 0xd6d0c2], ['S', 3.05, 3.25, -0.8, 4.2, 0, 0.12, 0xd6d0c2], ['S', 1.05, 3.05, 2.5, 2.62, 0.02, 0.1, 0xe4e1da], ['S', 2, 2.08, 0, 2.5, 0.02, 0.1, 0xe4e1da],
    // the stone round the door of the flats
    ['S', 4.1, 4.55, -0.8, 4.6, 0, 0.12, 0xbfb399], ['S', 6.45, 6.9, -0.8, 4.6, 0, 0.12, 0xbfb399], ['S', 4.55, 6.45, 3.45, 3.65, 0, 0.3, 0x5b3326], ['S', 4.55, 6.45, 3.65, 4.6, 0, 0.05, 0x3a3029],
    ['S', 7.4, 9.8, 2.7, 2.78, 0, 0.12, 0xcfc7b4], ['S', 7.3, 7.5, -0.6, 2.7, 0, 0.1, 0xcfc7b4], ['S', 9.7, 9.9, -0.6, 2.7, 0, 0.1, 0xcfc7b4], ['S', 7.4, 9.8, -0.6, 0.55, 0, 0.08, 0xcfc7b4], ['S', 7.8, 8.6, 4.15, 4.7, 0.1, 0.45, 0xc9c6bd],
  ],
  cloths: [['S', 0.6, 3.6, 4.55, 0.95, 0.1, 0xa89482], ['S', 0.5, 6.6, base(F, 1) + 2.65, 1.4, 0.6, 0x1f6b58], ['S', 6.9, 9.3, base(F, 1) + 2.65, 1.4, 0.8, GREEN], ['S', 0.5, 6.2, base(F, 2) + 2.65, 1.4, 0.9, GREEN], ['S', 0.5, 5.6, base(F, 3) + 2.65, 1.4, 0.8, 0x24906a], ['S', 6, 9.3, base(F, 3) + 2.65, 1.4, 0.3, 0x2a6b5c]],
  boards: [['S', 0.6, 3.6, 3.6, 4.42, 0.99, 'felicita', 0.1], ['S', 7.42, 9.78, 2.8, 4.1, 0.08, 'barber', 0.05]],
  pictures: { felicita: plate(330, 90, '#a89482', [['Felicità', 0.34, 'brush', 48, '#574238'], ['ΒΑΠΤΙΣΗ', 0.76, 'plain', 19, '#5f7a8c']]), barber: [260, 143, barber] },
  street: [['mulberry', 'S', 2, 3.4, 1], ['mulberry', 'S', 8.4, 3.4, 0.8]],
  glows: [['S', 2, 1.3, 2.6, 2.8, 2.3, 1.6], ['S', 5.5, 1, 2, 1.6, 1.3, 0.8]],
};

const NAVY = 0x2c3350, CREAM = 0xc9bca4, B = [5.6, 3.05];
const nero = {
  name: 'gkyzi nero', at: AT, seed: 718, levels: 6, gf: B[0], fh: B[1], back: 0, first: 1, sun: true, paint: CREAM, slab: [0.45, CREAM],
  ring: [[-7.3, -2.8, 1], [-16.4, 2.7, 0], [-26.4, -13.8, 2], [-17.4, -19.3, 0]], frames: { S: { wall: 0 } },
  storeys: { 0: [[0.2, 'blind'], [5, 'flats', { deep: 1.4 }], [9.8, 'flats', { deep: 1.4 }], [10.64, 'blind']] },
  plain: [['S', 0, 0.8, -0.8, 5.6, 0, 0xb9ab98], ['S', 0.8, 8.6, -0.8, 5.6, 0, 0x2e2c40], ['S', 8.6, null, -0.8, 5.6, 0, 0xb9ab98]],
  panes: [['S', 1.9, 5, 0, 2.7, 0.05, BIG, CAFE], ['S', 5.2, 8.3, 0, 2.7, 0.05, BIG, CAFE], ['S', 8.7, 10.5, 0, 2.7, 0.06, DOOR], ['S', 8.7, 10.5, 3.85, 5.35, 0.05, BIG, OFFICE]],
  boxes: [['S', 0.8, 1.3, -0.8, 5.4, 0, 0.12, 0x4a4352], ['S', 8.35, 8.62, -0.8, 5.4, 0, 0.14, 0x232232], ['S', 8.66, 10.55, 3.1, 3.7, 0, 0.1, 0xd9d3c6], ['S', 2.2, 8.4, 3.95, 4, 0, 0.05, 0x1f1e2c],
    ...[1, 2, 3, 4, 5].map((k) => ['S', 0.25, 9.75, base(B, k) + 0.42, base(B, k) + 0.86, 1.42, 1.47, k % 2 ? 0x3a4468 : NAVY])],
  cloths: [['S', 0.2, 8.3, 3.3, 2.1, 0.45, 0x646e92], ['S', 0.4, 6.6, base(B, 2) + 2.6, 1.4, 0.7, 0x3f7d62], ['S', 0.4, 9.6, base(B, 3) + 2.6, 1.4, 1.2, 0xb7a78a], ['S', 0.4, 9.6, base(B, 4) + 2.6, 1.4, 1.2, 0xbfaf92], ['S', 0.4, 6, base(B, 1) + 2.6, 1.4, 0.3, 0x3d5f55]],
  hedges: [['S', 1.2, 2.6, 2.6, 0.8]],
  boards: [['S', 3.75, 5.85, 3.95, 5.4, 0.1, 'bianco', 0.35], ...[0.7, 3, 5.3, 7].map((u) => ['S', u, u + 1, 2.64, 2.84, 2.14, 'coffee'])],
  pictures: { bianco: [260, 180, bianco], coffee: plate(110, 22, '#646e92', [['Buondi', 0.54, 'brush', 21, '#e4e6ee']]) },
  rails: [['S', 2.2, 5.2, -0.1, 0.95, 3.9, 'bars', 0xd8d8d2]],
  // two of the pollarded mulberries stand across the road, on the square
  street: [['mulberry', 'S', 7, 3.4, 1], ['planter', 'S', 8.3, 3], ['mulberry', 'S', 5.8, 12, 0.9], ['mulberry', 'S', 1.2, 12, 0.9]],
  glows: [['S', 3.5, 1.4, 3.2, 2.6, 1.9, 1.1], ['S', 6.8, 1.4, 3, 2.6, 1.9, 1.1]],
};

const STONE = 0xb7a994, MARROW = 0x4b3632, HONEY = 0xd39a34, V = [5.8, 2.95];
const acorns = {
  name: 'gkyzi acorn', at: AT, seed: 8575, levels: 5, gf: V[0], fh: V[1], back: 0, first: 1, sun: true, paint: STONE, slab: [0.3, 0xb3ada2],
  ring: [[27.3, -7.6, 1], [43.3, -24.1, 1], [52.5, -22.8, 0], [50.2, -10.8, 2], [45.2, -11.8, 2], [44.8, -4, 2], [43.3, -4.1, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 } },
  storeys: { 0: [[7.4, 'flats', { deep: 1.5 }], [14.8, 'flats', { deep: 1.5 }], [22.1, 'flats', { deep: 1.5 }], [22.98, 'blind', { tint: 0x9c8d7a }]], 1: [[0.4, 'blind'], [9.29, 'flats', { deep: 1.4 }]] },
  plain: [['W', 0, 10.95, -0.8, 5.8, 0, 0x8f877c], ['W', 10.95, 15.3, -0.8, 5.8, 0, 0x2c3038], ['W', 15.3, 17.95, -0.8, 5.8, 0, 0x4a3d4d], ['W', 17.95, 22.35, -0.8, 5.8, 0, 0x3b404e], ['W', 22.35, null, -0.8, 5.8, 0, MARROW], ['N', 0, null, -0.8, 5.8, 0, 0x8f877c]],
  panes: [['W', 7.5, 9.8, 0, 4.9, 0.06, DOOR], ['W', 11.4, 15, 0, 2.3, 0.06, BIG, MARKET], ['W', 15.6, 17.75, 0.1, 2.5, 0.06, BIG, CLOTHES], ['W', 18.65, 21, 0.1, 2.5, 0.06, BIG, CLOTHES], ['N', 1.5, 4, 0.2, 3, 0.05, BIG, SMALL], ['N', 5, 7.5, 0.2, 3, 0.05, BIG, SMALL]],
  boxes: [
    ['W', 0, 10.9, 5.15, 5.75, 0, 0.12, MARROW], ['W', 15.35, 22.4, 5.2, 5.75, 0, 0.12, MARROW], ['W', 22.4, 22.98, -0.8, 5.75, 0, 0.14, MARROW], ['W', 22.45, 22.55, -0.6, 5.4, 0.15, 0.25, 0xc4bfb4],
    ['W', 6.2, 7.45, -0.8, 5.1, 0, 0.16, 0xcfcac0], ['W', 9.85, 10.2, -0.8, 5.1, 0, 0.16, 0xcfcac0], ['W', 7.45, 9.85, 2.55, 2.7, 0.07, 0.14, 0x1f1e1d], ['W', 4.55, 4.85, -0.8, 5.1, 0, 0.18, 0xb7afa2], ['W', 2.7, 3, -0.8, 5.1, 0, 0.18, 0xb7afa2], ['W', 10.95, 11.2, -0.6, 3.6, 0, 0.12, 0xd9d6cf], ['W', 15.1, 15.32, -0.6, 3.6, 0, 0.12, 0xd9d6cf],
    ['W', 15.35, 22.3, 4.05, 4.1, 0, 0.03, 0x2c2f3a], ['W', 15.6, 17.4, 2.55, 2.85, 0.02, 0.2, 0xd6cfd2],
    ['W', 0, 22.98, 17.35, 17.6, 0, 1.5, 0xb3ada2],
  ],
  rails: [['W', 0, 22.5, 17.6, 1, 1.3, 'bars', 0x4c5872]],
  cloths: [['W', 11, 15.35, 3.7, 1, 0.35, 0xc9cac6],
    ['W', 0.4, 6.8, base(V, 1) + 2.6, 1.6, 0.8, 0xc48f45], ['W', 7, 13.4, base(V, 1) + 2.6, 1.6, 0.5, 0xc08a48], ['W', 14, 22, base(V, 1) + 2.6, 1.6, 0.25, HONEY], ['W', 0.4, 6.8, base(V, 2) + 2.6, 1.6, 0.6, 0xa99c92], ['W', 6.9, 14.4, base(V, 2) + 2.6, 1.6, 0.9, 0xd9a02f], ['W', 14.6, 22, base(V, 2) + 2.6, 1.6, 1, 0xd9a02f], ['W', 7, 14.4, base(V, 3) + 2.6, 1.6, 0.6, HONEY], ['W', 14.8, 22, base(V, 3) + 2.6, 0.5, 1.5, 0xa08a70], ['W', 9, 14, base(V, 4) + 2.6, 1.6, 0.6, HONEY], ['W', 15, 19, base(V, 4) + 2.6, 1.6, 0.3, 0xb98a3c], ['N', 0.6, 9, base(V, 2) + 2.6, 1.5, 0.8, 0xd9a02f], ['N', 0.6, 9, base(V, 4) + 2.6, 1.5, 0.6, HONEY]],
  boards: [['W', 11.05, 15.3, 3.72, 5.32, 0.1, 'acorn', 0.45], ['W', 11, 15.35, 3.1, 3.36, 1.05, 'stripes'], ['W', 11.6, 14.9, 2.36, 3, 0.12, 'produce', 0.3], ['W', 17.95, 18.5, 0, 5.15, 0.08, 'bambini', 0.15], ['W', 21.4, 22.25, 0, 1.9, 0.06, 'gate'], ['W', 10.25, 10.92, 0.4, 5, 0.06, 'louvre'], ['W', 0.2, 2.65, 0.1, 5, 0.06, 'lilac'], ['W', 3.05, 4.5, 0.1, 5, 0.06, 'lilac'], ['W', 4.9, 6.15, 0.1, 5, 0.06, 'lilac']],
  pictures: { acorn: [440, 166, acorn], stripes: [440, 26, stripes], bambini: [56, 520, bambini], louvre: [60, 400, louvre], lilac: [120, 260, lilac], gate: [80, 180, (g, w, h) => { ground(g, w, h, '#4d4a50'), bars(g, w, h, 6, '#d6d4ce', 4), g.fillRect(0, h * 0.4, w, 4), g.fillRect(0, 0, w, 5); }],
    produce: [340, 66, (g, w, h) => { for (const [k, a, b] of [[0, 'ΠΑΡΑΔΟΣΙΑΚΑ', 'ΑΠΟ ΟΛΗ'], [1, 'ΠΡΟΪΟΝΤΑ', 'ΤΗΝ ΕΛΛΑΔΑ']]) (g.fillStyle = '#a2402a'), g.fillRect((k * w) / 2 + 2, 0, w / 2 - 4, h), says(g, a, (k + 0.5) * (w / 2), h * 0.28, w * 0.45, 'plain', 23, '#efe6d2'), says(g, b, (k + 0.5) * (w / 2), h * 0.72, w * 0.45, 'plain', 23, '#efe6d2'); }] },
  glows: [['W', 13.2, 1.4, 3.2, 2.8, 2, 1], ['W', 16.8, 1.3, 2.8, 2.6, 1.8, 2], ['W', 19.8, 1.3, 2.8, 2.6, 2, 1.8]],
};

const BUTTER = 0xd9c69c, M = [4.4, 3.05];
const market = {
  name: 'gkyzi market', at: AT, seed: 8558, levels: 5, gf: M[0], fh: M[1], back: 0, first: 1, sun: true, paint: BUTTER, slab: [0.3, 0xe2ded4],
  ring: [[25, 3, 1], [27.3, -7.6, 0], [43.3, -4.1, 0], [41, 6.5, 0]], frames: { W: { wall: 0 } },
  storeys: { 0: [[6.4, 'flats', { deep: 1.3 }], [10.85, 'blind']] },
  plain: [['W', 0, 7, -0.8, 4.4, 0, 0x53565b], ['W', 7, null, -0.8, 4.4, 0, 0xd2bf98]],
  panes: [['W', 9.05, 10.6, 0, 2.7, 0.05, DOOR], ...[1, 2, 3, 4].flatMap((k) => [['W', 6.42, 9.1, base(M, k), base(M, k) + 3, 0.03, WINDOW, 0, 1, k], ['W', 9.2, 10.8, base(M, k), base(M, k) + 3, 0.03, WINDOW, 0, 1, k]])],
  boxes: [['W', 0, 7.05, 4.1, 4.65, 0, 1.4, 0xe2ded4], ['W', 7.45, 8.3, 0, 2.45, 0, 0.05, 0x5a3823], ['W', 7.35, 7.45, 0, 2.6, 0, 0.12, 0xb08a5c], ['W', 8.3, 8.4, 0, 2.6, 0, 0.12, 0xb08a5c], ['W', 8.65, 8.8, -0.6, 16.5, 0, 0.12, 0xcfc4ae], ['W', 8.9, 10.8, 3.05, 3.25, 0, 0.9, 0xbdb6a8],
    ['W', 6.3, 7, -0.8, 4.1, 0, 0.12, 0x8d9095], ['W', 5.4, 6.4, 0, 1.5, 0.3, 0.7, 0xd6d3c8], ['W', 9.7, 10.4, 3.25, 3.8, 0.15, 0.5, 0xd6d3c8], ['W', 6.8, 7.6, 5.0, 5.55, 0.1, 0.45, 0xd6d3c8],
    ['W', 0, 8.7, 7.2, 7.45, 0, 0.2, 0xe2ded4], ['W', 0, 8.7, 16.5, 16.75, 0, 1.2, 0xe2ded4], ['W', 8.7, 10.85, 16.3, 16.6, 0, 0.2, 0xe2ded4]],
  rails: [['W', 0.1, 8.6, 16.75, 0.95, 1.05, 'bars', 0x7a4a3c], ...[2, 3, 4].map((k) => ['W', 0.05, 6.35, base(M, k) + 0.1, 0.95, 1.36, 'bars', 0x7d4a3a])],
  cloths: [['W', 0, 6.7, 4.1, 2.2, 1.55, 0xe9e6dd, 0.3], ['W', 0.2, 6.2, base(M, 1) + 2.65, 1.5, 1, 0x2f7a5e], ['W', 0.2, 6.2, base(M, 2) + 2.65, 1.5, 0.4, 0x2a6f57], ['W', 0.2, 6.2, base(M, 3) + 2.65, 1.5, 0.4, 0x2a6f57], ...[1, 2, 3].map((k) => ['W', 9.35, 10.65, base(M, k) + 2.5, 0.8, 0.5, GREEN])],
  boards: [['W', 0.05, 5.3, 0, 2.7, 0.06, 'goods', 0.35], ['W', 0.15, 1.05, 3.1, 4, 0.08, 'roundel', 0.4], ['W', 5.35, 6.95, 3.2, 3.5, 0.16, 'greek', 0.3], ['W', 0.1, 6.3, 4.65, 5.25, 1.38, 'leaves']],
  pictures: { leaves: [420, 40, leaves], goods: [520, 270, goods], roundel: [110, 110, roundel], greek: plate(200, 38, '#1f4f9a', [['Ελληνικές αγορές', 0.52, 'plain', 23, '#f2f4f6']]) },
  glows: [['W', 2.4, 1.6, 3.4, 2.4, 2.2, 1.8]],
};

const PEACH = 0xd8bb97, T = [4, 3.1];
const awnings = {
  name: 'gkyzi awnings', at: AT, seed: 8547, levels: 5, gf: T[0], fh: T[1], back: 0, first: 1, sun: true, paint: PEACH, slab: [0.5, 0xdccbb0],
  ring: [[25, 3, 0], [41, 6.5, 0], [38.9, 16.9, 2], [23, 13.7, 1]], frames: { W: { wall: 3 } },
  storeys: { 3: [[4.2, 'blind'], [10.89, 'flats', { deep: 1.5 }]] },
  plain: [['W', 0, null, -0.8, 4, 0, 0xc9beaa]],
  panes: [['W', 4.5, 8.1, 0.1, 2.55, 0.06, BIG, SMALL], ...[1, 2, 3].map((k) => ['W', 0.6, 3.6, base(T, k), base(T, k) + 3.05, 0.03, WINDOW, 0, 1, k]), ['W', 0.6, 3.6, base(T, 4), base(T, 4) + 3.05, 0.03, WINDOW, 0, 1, 4]],
  boxes: [['W', 0, 0.35, -0.8, 3.9, 0, 0.14, 0xd9d2c2], ['W', 4, 4.4, -0.8, 3.2, 0, 0.14, 0xd9d2c2], ['W', 8.2, 9.1, -0.8, 3.9, 0, 0.16, 0xd9d2c2], ['W', 6.3, 6.38, 0.1, 2.5, 0.06, 0.12, 0x9b9a96], ['W', 0, 4.2, base(T, 4) - 0.1, base(T, 4) + 0.3, 0, 1.2, 0xdccbb0], ['W', 0, 10.89, 16.4, 16.65, 0, 1.2, 0xdccbb0],
    ['W', 9.15, 9.95, 2.55, 3.15, 0.12, 0.3, 0xe2e4e6]],
  rails: [['W', 0.1, 4.2, base(T, 4) + 0.3, 0.9, 1.15, 'bars', 0xdedad0], ['W', 0.1, 10.8, 16.65, 0.95, 1.1, 'bars', 0xdedad0]],
  cloths: [['W', 0.3, 9, 3.95, 1, 0.2, 0xb9b3a6], ...[1, 2, 3].map((k) => ['W', 0.5, 3.8, base(T, k) + 2.7, 0.9, 0.45, GREEN]), ['W', 4.6, 10.7, base(T, 1) + 2.65, 1.75, 1.45, 0x1f8f6a], ['W', 4.6, 10.7, base(T, 2) + 2.65, 1.6, 1.8, 0x3f8f6e], ['W', 4.6, 10.7, base(T, 3) + 2.65, 1.6, 1.3, 0x3a9572], ['W', 0.2, 4.2, base(T, 4) + 2.65, 1.5, 1.2, 0x2a7a5e], ['W', 4.5, 10.7, base(T, 4) + 2.65, 1.5, 1.2, 0x2f8a68]],
  boards: [['W', 0.38, 3.98, 2.4, 3.3, 0.12, 'shade', 0.3], ['W', 0.38, 3.98, 0, 2.36, 0.07, 'gilt', 0.35], ['W', 0.38, 8.15, 3.32, 3.74, 0.05, 'lattice'], ['W', 4.5, 8.1, 2.62, 3.05, 0.14, 'blue', 0.3], ['W', 9.2, 9.9, 2.6, 3.1, 0.32, 'arm', 0.3], ...[1].map((k) => ['W', 4.4, 10.7, base(T, k) + 0.1, base(T, k) + 0.95, 1.56, 'grass']), ['W', 4.4, 10.7, base(T, 2) + 0.1, base(T, 2) + 0.9, 1.56, 'reed']],
  pictures: { shade: [400, 100, awningShop], gilt: [400, 262, gilt], lattice: [600, 34, lattice], blue: [360, 43, (g, w, h) => { ground(g, w, h, '#d9dde2'), strokes(g, w * 0.06, h * 0.22, w * 0.86, h * 0.56, '#2c4f9c'); }], arm: [80, 58, (g, w, h) => { ground(g, w, h, '#e6e8ea'); for (let k = 0; k < 4; k++) strokes(g, 8, 6 + k * 13, w - 18, 7, '#2c4f9c'); }],
    grass: [300, 42, (g, w, h) => { ground(g, w, h, '#4c6a2c'); for (let k = 0; k < 900; k++) (g.fillStyle = ['#3a5522', '#5f8034', '#6f8f3e'][k % 3]), g.fillRect((k * 73) % w, (k * 31) % h, 2, 7); }], reed: [300, 40, (g, w, h) => { ground(g, w, h, '#b98a68'); for (let x = 0; x < w; x += 4) (g.fillStyle = x % 12 ? '#a57556' : '#cba182'), g.fillRect(x, 0, 2, h); }] },
  glows: [['W', 2.2, 1.3, 2.8, 2.6, 2.2, 1.5], ['W', 6.3, 1.3, 2.8, 2, 2.2, 2.2]],
};

const SALMON = 0xd6a488, P = [4.3, 3.5];
/** The low house beside the flats: the map gives it six storeys, the photographs two. */
const salmon = {
  name: 'gkyzi salmon', at: AT, seed: 725, levels: 2, gf: P[0], fh: P[1], back: 0, first: 1, sun: false, paint: SALMON, slab: [0.2, 0xe0b8a2],
  ring: [[-16.4, 2.7, 1], [-29.6, 12, 1], [-37, 5.6, 0], [-29.7, -2.8, 2], [-22.5, -7.4, 0]], frames: { S: { wall: 0 }, L: { wall: 1 } },
  storeys: { 0: [[16.12, 'blind']], 1: [[9.76, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.3, 0, 0xd09a7c], ['L', 0, null, -0.8, 4.3, 0, 0xd09a7c]],
  panes: [['S', 12.3, 15.5, 0.1, 2.8, 0.05, BIG, CAFE], ['S', 5.3, 7.3, 0.1, 2.6, 0.05, BIG, CAFE], ['S', 6.3, 8.2, 4.4, 7.4, 0.04, WINDOW, 0, 1, 1], ['S', 10.5, 11.8, 4.4, 7.4, 0.04, WINDOW, 0, 1, 1], ['S', 13.2, 14.5, 4.4, 7.4, 0.04, WINDOW, 0, 1, 1], ['L', 2, 4, 4.4, 7.4, 0.04, WINDOW, 0, 1, 1], ['L', 6, 8, 4.4, 7.4, 0.04, WINDOW, 0, 1, 1]],
  boxes: [['S', 10.1, 16, 4.1, 4.35, 0, 1, 0xe0b8a2], ['S', 8.9, 9, 0, 2.7, 0, 0.1, 0xe6e0d6], ['S', 10.2, 10.3, 0, 2.7, 0, 0.1, 0xe6e0d6], ['S', 11.6, 12.3, 3.2, 3.75, 0.1, 0.4, 0xd6d3c8],
    ...[1, 4.5, 8, 11.5, 15].map((u) => ['S', u, u + 0.1, 7.8, 9.9, -0.6, -0.5, 0xe6e2da]), ['S', 1, 15.1, 9.9, 10, -0.6, -0.5, 0xe6e2da]],
  rails: [['S', 10.1, 16, 4.35, 0.9, 0.96, 'bars', 0x6b5a50]],
  cloths: [['S', 11.9, 15.9, 3.95, 1.6, 0.7, 0xe2d8c8], ['S', 5, 10.6, 3.6, 1.8, 0.7, 0xe2d8c8]],
  boards: [['S', 9, 10.2, 0, 2.7, 0.05, 'white'], ['S', 12.6, 14.5, 3.02, 3.85, 0.06, 'skyline', 0.25]],
  pictures: { white: [120, 260, (g, w, h) => { ground(g, w, h, '#ded8cc'); g.fillStyle = '#5c6468'; for (const x of [0.12, 0.56]) g.fillRect(w * x, h * 0.08, w * 0.32, h * 0.55); }],
    skyline: [220, 96, (g, w, h) => { ground(g, w, h, '#571c22'), strokes(g, w * 0.24, h * 0.2, w * 0.56, h * 0.26, '#d8a24a'), (g.fillStyle = '#e8ddd0'); for (let k = 0; k < 14; k++) g.fillRect(w * (0.06 + k * 0.063), h * (0.66 + 0.05 * (k % 3)), w * 0.05, h * 0.3); }] },
  street: [['planter', 'S', 11, 3], ['bush', 'S', 9.4, 3.2, 0.6], ['mulberry', 'S', 11.2, 12, 0.9]],
  glows: [['S', 13.9, 1.3, 3, 2.6, 1.9, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '23_18': { 729: grey, 714: felicita, 718: nero, 725: salmon, 8575: acorns, 8558: market }, '23_19': { 8547: awnings } };
