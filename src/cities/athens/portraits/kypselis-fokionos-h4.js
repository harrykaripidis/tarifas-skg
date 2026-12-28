// The bakery at the bend north of Φωκίωνος Νέγρη in Κυψέλη. Measured on Mapillary 498079902082817, 417897243654208 and 603093511510673 (July 2022), and on 3232634210304254 (March 2022) for the storey above.
// The map has seven storeys here; the photographs show a low house of two, with the blind walls of its neighbours above it.
import { BAKERY, BIG, OFFICE, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [376, -2677];
const BROWN = 0x4a3a36, CANOPY = 0x9c7c6d, WOOD = 0x3a2019, PINK = 0xb87777, YELLOW = 0xe0cb9a, WHITE = 0xd9d4ca, RUST = 0x7a5a4e, DARK = 0x25211f, STEEL = 0x9a9a98;

/** Pale panes in a dark grid, with letters standing before them. */
const grid = (cols, text, size, flame) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#33382f'), f.addColorStop(1, '#666b58'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#211c1a'); for (let k = 0; k <= cols; k++) g.fillRect((w * k) / cols - 2, 0, 4, h); for (let k = 0; k <= 3; k++) g.fillRect(0, (h * k) / 3 - 2, w, 4);
  const wide = (flame ? w * 0.86 : w) / text.length;
  for (const [k, c] of [...text].entries()) says(g, c, wide * (k + 0.5) + 4, h * 0.56 + 4, wide, 'slab', size, '#0d0a09', 800), says(g, c, wide * (k + 0.5), h * 0.56, wide, 'slab', size, '#e9dfbf', 800);
  if (flame) { const x = w * 0.93, y = h * 0.5, r = h * 0.36; (g.fillStyle = '#a3211f'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.fillStyle = '#e8892f'), g.beginPath(), g.moveTo(x, y - r * 0.8), g.quadraticCurveTo(x + r * 0.8, y + r * 0.2, x, y + r * 0.7), g.quadraticCurveTo(x - r * 0.8, y + r * 0.2, x, y - r * 0.8), g.fill(); }
};
const tick = (g, x, y, s) => { (g.strokeStyle = '#bfe03a'), (g.lineWidth = s * 0.24), (g.lineCap = 'round'), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x - s * 0.35, y), g.lineTo(x - s * 0.08, y + s * 0.36), g.lineTo(x + s * 0.42, y - s * 0.5), g.stroke(); };
const LIME = '#b9d837', SLATE = '#3a383d';
function nous(g, w, h) {
  ground(g, w, h, SLATE), (g.fillStyle = LIME), g.fillRect(0, h * 0.72, w, h * 0.28);
  says(g, 'ΝΟΥΣ', w * 0.2, h * 0.4, w * 0.3, 'plain', h * 0.42, '#f0f0ee', 800), tick(g, w * 0.235, h * 0.26, h * 0.26);
  says(g, 'ΟΜΙΛΟΣ ΠΡΟΤΥΠΩΝ', w * 0.67, h * 0.25, w * 0.58, 'plain', h * 0.2, '#d5e59a', 500), says(g, 'ΦΡΟΝΤΙΣΤΗΡΙΩΝ', w * 0.67, h * 0.51, w * 0.58, 'plain', h * 0.2, '#d5e59a', 500);
}
/** The older board over the side street: lime at its end and not at its foot. */
function older(g, w, h) {
  ground(g, w, h, SLATE), (g.fillStyle = LIME), g.fillRect(w * 0.88, 0, w * 0.12, h);
  says(g, 'ΝΟΥΣ', w * 0.24, h * 0.5, w * 0.3, 'plain', h * 0.42, '#d9d9d6', 800), tick(g, w * 0.275, h * 0.36, h * 0.24);
  says(g, 'ΟΜΙΛΟΣ ΠΡΟΤΥΠΩΝ', w * 0.63, h * 0.4, w * 0.42, 'plain', h * 0.17, '#cfe07f', 500), says(g, 'ΦΡΟΝΤΙΣΤΗΡΙΩΝ', w * 0.63, h * 0.62, w * 0.42, 'plain', h * 0.17, '#cfe07f', 500);
}
const mark = (g, w, h) => { ground(g, w, h, SLATE), tick(g, w * 0.5, h * 0.52, h * 0.55); };
function rustic(g, w, h) {
  ground(g, w, h, '#7a5a4e'); const door = (x, a) => { (g.fillStyle = '#68483c'), g.fillRect(x * w, h * 0.42, a * w, h * 0.58), (g.strokeStyle = '#4a3129'), (g.lineWidth = 3), g.strokeRect(x * w, h * 0.42, a * w, h * 0.58); for (let k = 0; k < 3; k++) g.strokeRect((x + a * 0.12) * w, h * (0.47 + 0.17 * k), a * w * 0.76, h * 0.12); };
  (g.fillStyle = '#5c4136'); for (let y = 0; y < h; y += h / 12) g.fillRect(0, y, w, 3);
  door(0.05, 0.15), door(0.36, 0.17), door(0.62, 0.3);
}
const grille = (g, w, h) => { ground(g, w, h, '#4a4038'); (g.fillStyle = '#8a7a6c'); for (let y = 4; y < h; y += 13) g.fillRect(3, y, w - 6, 6); (g.fillStyle = '#6b5d52'), g.fillRect(w / 2 - 3, 0, 6, h); };
const slats = (g, w, h) => { ground(g, w, h, '#3a2217'); (g.fillStyle = '#9a6238'); for (let y = 2; y < h; y += 11) g.fillRect(0, y, w, 7); };
const shutter = (g, w, h) => { ground(g, w, h, '#c4663a'); (g.fillStyle = '#93452a'); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 2.5); };

// The shop front goes round the corner in a quarter circle while the storey above it is cut off straight: R is its radius, and as long as the cut on either wall.
const R = 3.4, on = (deg) => [R * Math.sin((deg * Math.PI) / 180), -R + R * Math.cos((deg * Math.PI) / 180)];
const LA = 8.26, LB = 15.97, LC = 4.82;
/** A bay of windows between white pillars, under a pink parapet. */
const bay = (f, a, z, n, out) => [
  [f, a, z, 5.2, 6.25, 0, out, PINK], [f, a, z, 6.25, 6.4, 0, out + 0.08, WHITE], [f, a, z, 8.7, 10.5, 0, out, PINK], [f, a - 0.1, z + 0.1, 10.5, 10.65, 0, out + 0.15, WHITE],
  ...Array.from({ length: n + 1 }, (_, k) => a + ((z - a - 0.3) * k) / n).map((u) => [f, u, u + 0.3, 6.4, 8.7, 0, out, WHITE]),
];

const bakery = {
  name: 'kypselis-fokionos-h4 bakery', at: AT, seed: 11129, levels: 2, gf: 5.2, fh: 4, back: 0, first: 9, paint: YELLOW, slab: [0.2, WHITE], worn: 0.25,
  ring: [[9.8, 17.5, 0], [-4.3, 4.3, 1], [1.37, -1.72, 1], [6.19, -1.88, 1], [17.9, 9, 0]],
  frames: { A: { wall: 1 }, C: { wall: 2 }, B: { wall: 3 }, R1: { wall: 1, from: on(-90), to: on(-60) }, R2: { wall: 1, from: on(-60), to: on(-30) }, R3: { wall: 1, from: on(-30), to: on(0) }, S: { wall: 3, from: [0.6, 0], to: [0.6, 1.1] } },
  storeys: { 1: [[LA, 'blind']], 2: [[LC, 'blind']], 3: [[LB, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.2, 0, BROWN], ['C', 0, null, -0.8, 5.2, 0, BROWN], ['B', 0, 9.6, -0.8, 5.2, 0, RUST], ['B', 9.6, null, -0.8, 5.2, 0, BROWN]],
  rounds: [
    ['A', 0, -R, R, -0.8, 5.1, BROWN, -90, 0], ['A', 0, -R, R + 1.3, 3.4, 3.72, CANOPY, -90, 0],
    ['A', 0, -R, R + 0.03, 0.1, 2.6, 0, -70, -20, BIG, 3, BAKERY, 0], ['A', 0, -R, R + 0.03, 2.7, 3.3, 0, -70, -20, BIG, 5, BAKERY, 0],
    ['A', 0, -R, R + 0.07, 2.6, 2.7, DARK, -71, -19], ['A', 0, -R, R + 0.3, -0.8, 0.08, DARK, -72, -18],
    ...[-70, -53, -37, -20].map((d) => ['A', (R + 0.03) * Math.sin((d * Math.PI) / 180), -R + (R + 0.03) * Math.cos((d * Math.PI) / 180), 0.06, 0.08, 3.3, DARK]),
  ],
  panes: [
    ['A', 0.6, 4.7, 0.95, 3.3, 0.04, BIG, BAKERY, 2], ['A', 5.6, 7.8, 0.95, 3.3, 0.04, BIG, BAKERY], ['B', 10.4, 15.1, 0.95, 3.3, 0.04, BIG, BAKERY, 2], ['B', 7.3, 9.3, 0.1, 3, 0.04, BIG, SMALL],
    ['C', 1.6, 3.1, 5.4, 8.2, 0.05, BIG, OFFICE, 2, 1], ['B', 0.9, 2, 5.4, 8, 0.04, WINDOW, 0, 1, 1], ['B', 13.9, 15, 5.4, 8, 0.04, WINDOW, 0, 1, 1],
    ['A', 1.6, 8, 6.4, 8.7, 0.3, BIG, OFFICE, 4, 1], ['B', 2.6, 7, 6.4, 8.7, 0.3, BIG, OFFICE, 3, 1], ['B', 9.6, 13.2, 6.4, 8.7, 0.12, BIG, OFFICE, 3, 1],
  ],
  boxes: [
    ['A', 0, LA, 3.4, 3.72, 0, 1.3, CANOPY], ['B', 9.8, LB, 3.4, 3.72, 0, 1.3, CANOPY], ['B', 7, 9.5, 3.15, 3.35, 0, 1.1, CANOPY],
    ['A', -0.5, LA, 5.02, 5.24, 0, 1.2, WOOD], ['C', -0.5, LC + 0.5, 5.04, 5.26, 0, 1.2, WOOD], ['B', 13.3, LB + 0.5, 5.02, 5.24, 0, 1.2, WOOD], ['B', 0.6, 7, 4.5, 4.72, 0, 1.1, RUST],
    ['A', -0.55, LA, 9.1, 10.2, 0, 1.3, WHITE], ['C', -0.54, LC + 0.54, 9.08, 10.22, 0, 1.3, WHITE], ['B', 13.2, LB + 0.55, 9.1, 10.2, 0, 1.3, WHITE], ['B', 0, 13.2, 9.1, 10, 0, 0.2, WHITE],
    ...bay('A', 1.5, 8.1, 4, 1.35), ...bay('B', 2.5, 7.1, 3, 0.9), ...bay('B', 9.5, 13.3, 3, 0.7),
    ['C', 1.45, 1.6, 5.3, 8.35, 0, 0.1, WHITE], ['C', 3.1, 3.25, 5.3, 8.35, 0, 0.1, WHITE], ['C', 1.45, 3.25, 8.2, 8.4, 0, 0.12, WHITE],
    ['B', 5.2, 6.9, 3, 4.45, 0, 0.6, 0x5a4d44],
  ],
  rails: [['C', -0.5, LC + 0.5, 6.45, 0.4, 1.18, 'bars', STEEL], ['B', 13.4, LB + 0.5, 5.24, 1, 1.15, 'bars', STEEL], ['B', 0.6, 2.5, 5.9, 0.5, 1.08, 'bars', STEEL], ['C', -0.5, LC + 0.5, 10.22, 0.55, 1.2, 'bars', STEEL]],
  boards: [
    ['R1', -0.035, 1.795, 3.74, 5, 0.14, 'kypselis-h4 ba', 0.12], ['R2', -0.035, 1.795, 3.74, 5, 0.14, 'kypselis-h4 ke', 0.12], ['R3', -0.035, 1.795, 3.74, 5, 0.14, 'kypselis-h4 ry', 0.12],
    ['A', 0.4, 6.4, 3.74, 5, 0.06, 'kypselis-h4 coffee', 0.12], ['B', 10.2, 15.6, 3.74, 5, 0.06, 'kypselis-h4 pastry', 0.12],
    ['C', -0.5, LC + 0.5, 5.05, 6.45, 1.24, 'kypselis-h4 nous', 0.1], ['A', -0.5, 5, 5.05, 6.45, 1.46, 'kypselis-h4 nous', 0.1],
    ['B', 0.6, 7, 4.5, 5.9, 1.14, 'kypselis-h4 older', 0.1], ['S', 0, 1.1, 4.5, 5.9, 0.04, 'kypselis-h4 mark', 0.1],
    ['B', 0, 7, 0, 4.48, 0.05, 'kypselis-h4 rustic'], ['B', 5.2, 6.9, 3, 4.45, 0.63, 'kypselis-h4 grille'], ['B', 9.95, 10.9, 6.42, 8.68, 0.4, 'kypselis-h4 shutter'],
    ['A', 0.6, 4.7, 0.35, 0.95, 0.05, 'kypselis-h4 slats'], ['A', 5.6, 7.8, 0.35, 0.95, 0.05, 'kypselis-h4 slats'], ['B', 10.4, 15.1, 0.35, 0.95, 0.05, 'kypselis-h4 slats'],
  ],
  pictures: {
    'kypselis-h4 ba': [200, 138, grid(4, 'BA', 104)], 'kypselis-h4 ke': [200, 138, grid(4, 'KE', 104)], 'kypselis-h4 ry': [200, 138, grid(4, 'RY', 104)],
    'kypselis-h4 coffee': [660, 138, grid(14, 'COFFEE', 104, true)], 'kypselis-h4 pastry': [594, 138, grid(12, 'PASTRY', 104)],
    'kypselis-h4 nous': [640, 154, nous], 'kypselis-h4 older': [660, 144, older], 'kypselis-h4 mark': [120, 152, mark], 'kypselis-h4 rustic': [420, 269, rustic],
    'kypselis-h4 grille': [110, 94, grille], 'kypselis-h4 slats': [160, 44, slats], 'kypselis-h4 shutter': [60, 140, shutter],
  },
  glows: [['A', 2.6, 1.2, 3, 2.6, 2, 1.1], ['B', 12.7, 1.2, 3, 2.6, 2, 1.1]],
  street: [...[1.2, 3.6, 6].map((u) => ['bollard', 'A', u, 1.9]), ['bollard', 'B', 13, 1.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '19_16': { 11129: bakery } };
