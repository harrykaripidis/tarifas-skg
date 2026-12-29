// Εγνατία from Σβορώνου to Λέοντος Σοφού, north side, the two houses beside the corner, measured on panoramas of Tuesday 11 August 2026 (mapillary 1644220107132194, 2525547981274124, 930072529425181) and of 23 May 2026 (1622840238829165, 1245256257454139).
import { BIG, DOOR, OFFICE, SMALL, entrance, ground, plate, says } from './draw.js';

const AT = [-253, -768], up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
/** Unreadable tags in a line, for shutters and for boards over empty shops. */
const tags = (g, w, h, y, cols, size) => { (g.lineCap = 'round'), (g.lineJoin = 'round'); cols.forEach((c, i) => { (g.strokeStyle = c), (g.lineWidth = size * (0.16 + 0.07 * (i % 2))), g.beginPath(); const x = w * (0.06 + (0.9 * i) / cols.length); g.moveTo(x, h * y); for (let k = 0; k < 4; k++) g.quadraticCurveTo(x + size * (0.25 + 0.45 * k), h * y + (k % 2 ? size : -size), x + size * (0.5 + 0.45 * k), h * y + (((i + k) * 7) % 5) * size * 0.1); g.stroke(); }); };
const slats = (g, w, h, col, line) => { ground(g, w, h, col), (g.fillStyle = line); for (let y = 4; y < h; y += 7) g.fillRect(0, y, w, 2); };

// ---- grey concrete with rows of office windows: a passage, the turquoise shop, the door with the clocks above it
const G1 = 6.2, F1 = 3.05, N1 = 6, TURQ = 0x56a6a4, GREY = 0xb9b8b4;
const door = entrance('S', 6.45, 8.1, 2.75, { wood: 0xa9a8a2, glass: 0.12, light: 0, jamb: null });
const offices = {
  name: 'egnatia-svoronou-sofou-n offices', at: AT, seed: 21827, levels: N1 + 1, gf: G1, fh: F1, back: 0, first: 9, paint: GREY, worn: 0.45,
  ring: [[-0.2, -17, 2], [6.7, -12, 0], [-1.1, -1.6, 1], [-7.9, -6.6, 0]], frames: { S: { wall: 2 } }, storeys: { 2: [[8.44, 'blind']] },
  plain: [['S', 0, null, -0.8, G1, 0, 0x5b5753, 0.4]],
  panes: [
    ...door.panes, ...up(N1, (k) => [[0.6, 2.85], [3.4, 5.4], [5.95, 7.95]].map(([a, z]) => ['S', a, z, G1 + F1 * k + 1, G1 + F1 * k + 2.45, 0.05, BIG, OFFICE, 3, k + 2])),
    ['S', 1, 2.75, 0, 2.85, 0.05, BIG, SMALL, 1], ['S', 0.2, 2.95, 3.95, 5.7, 0.05, BIG, OFFICE, 3, 1], ['S', 3.75, 5.75, 3.95, 5.4, 0.05, BIG, OFFICE, 2, 1],
  ],
  boxes: [
    ...door.boxes, ['S', 0, 0.45, -0.8, 3.6, 0, 0.25, 0xcfcac0], ['S', 2.8, 3.15, -0.8, 3.6, 0, 0.25, 0xcfcac0], ['S', 0.45, 2.8, 2.9, 3.6, 0, 0.25, 0xcfcac0], ['S', 3.2, 3.65, -0.8, 5.8, 0, 0.3, TURQ], ['S', 5.8, 6.3, -0.8, 5.8, 0, 0.3, TURQ], ['S', 3.65, 5.8, 2.9, 3.9, 0, 0.22, TURQ], ['S', 0, 8.44, 5.8, G1 + 0.1, 0, 0.35, 0xa3a09a], ['S', 6.35, 8.3, 3.2, 3.6, 0, 0.6, 0x34322f],
  ],
  rails: [['S', 0.1, 3.1, 3.85, 1.05, 0.3, 'bars', 0x2b2a29]],
  boards: [['S', 1.05, 1.9, 0.05, 2.6, 0.08, 'green', 0.5], ['S', 3.65, 5.8, 0, 2.9, 0.06, 'net'], ['S', 4.15, 5.35, 2.85, 4.05, 0.26, 'round', 0.3], ['S', 6.4, 8.25, 3.98, 5.65, 0.06, 'service', 0.15]],
  pictures: {
    green: [60, 160, (g, w, h) => { ground(g, w, h, '#b9bdb4'), (g.fillStyle = '#8fd03a'), g.fillRect(0, h * 0.55, w, h * 0.45), (g.fillStyle = '#e9ece6'), g.fillRect(0, 0, w, 14); }],
    net: [130, 175, (g, w, h) => { ground(g, w, h, '#1e2426'), (g.strokeStyle = 'rgba(150,160,160,.4)'), (g.lineWidth = 1); for (let k = -h; k < w; k += 7) g.beginPath(), g.moveTo(k, 0), g.lineTo(k + h, h), g.moveTo(k + h, 0), g.lineTo(k, h), g.stroke(); (g.fillStyle = '#8fa0a0'), g.fillRect(w * 0.6, h * 0.42, 26, 20); }],
    round: [120, 120, (g, w, h) => { ground(g, w, h, '#56a6a4'), (g.fillStyle = '#23356e'), g.beginPath(), g.arc(60, 60, 58, 0, 7), g.fill(), (g.strokeStyle = '#a9c4dc'), (g.lineWidth = 3), g.beginPath(), g.arc(60, 60, 50, 0, 7), g.stroke(), g.beginPath(), g.arc(60, 60, 34, 0, 7), g.stroke(), (g.fillStyle = '#7fa6cf'), g.beginPath(), g.ellipse(60, 58, 13, 20, 0.5, 0, 7), g.fill(), (g.fillStyle = '#d6dde6'), g.fillRect(38, 74, 44, 6); }],
    service: [185, 165, (g, w, h) => { ground(g, w, h, '#2c2f30'), (g.fillStyle = '#5a5c5b'), g.fillRect(w * 0.48, 0, 6, h), says(g, 'SERVICE', w * 0.24, 24, w * 0.4, 'plain', 21, '#c9b57a'), says(g, 'SEIKO', w * 0.24, 54, w * 0.36, 'plain', 21, '#b5743a'), says(g, 'CASIO', w * 0.24, 84, w * 0.36, 'plain', 21, '#c9b57a'); for (const [x, y, q] of [[0.58, 20, 52], [0.1, 112, 50], [0.58, 54, 60], [0.58, 84, 44], [0.58, 112, 56]]) (g.fillStyle = '#a39258'), g.fillRect(w * x, y, q, 9); }],
  },
  glows: [['S', 1.9, 1.6, 2.6, 1.6, 1.8, 1], ['S', 7.3, 1.6, 2.6, 1.5, 1.7, 0.8]],
};

// ---- the flats with brown balcony edges and red shutters, over a canopy; two of their shops have been shut for years
const G2 = 6.4, F2 = 3.2;
const lobby = entrance('S', 6.05, 7.35, 2.8, { wood: 0x5a3826, light: 0.5, jamb: 0x9d968a, glass: 0.2 });
const flats = {
  name: 'egnatia-svoronou-sofou-n flats', at: AT, seed: 16148, levels: 7, gf: G2, fh: F2, back: 1, first: 1, paint: 0xc3c6cb, worn: 0.35, slab: [0.45, 0xa9674a], flats: { rail: 'bars', iron: 0x4f4a48, cloth: 0x9a8f80, stripes: false },
  ring: [[8.5, -14.3, 2], [9.8, -13.3, 2], [11.9, -16.2, 2], [18.1, -13.5, 2], [16.4, -11.2, 2], [19.5, -8.9, 0], [8.6, 5.7, 1], [-1.1, -1.6, 0]], frames: { S: { wall: 6 } }, storeys: { 6: [[4.2, 'flats'], [12.14, 'flats']] },
  plain: [['S', 0, null, -0.8, G2, 0, 0x6d6862, 0.5]],
  panes: [...lobby.panes, ['S', 0.4, 3.6, 4.7, 6, 0.05, BIG, OFFICE, 3, 1], ['S', 4.4, 7.9, 4.7, 6, 0.05, BIG, OFFICE, 3, 1], ['S', 8.5, 11.8, 4.7, 6, 0.05, BIG, OFFICE, 3, 1], ['S', 10, 10.75, 0.05, 2.35, 0.06, DOOR]],
  boxes: [
    ...lobby.boxes, ['S', 0, 12.14, 4, 4.3, 0, 1.6, 0xd6d3cb], ['S', 0, 12.14, 4.3, 4.45, 1.5, 1.6, 0xb5b2aa], ['S', 0, 0.2, -0.8, 4, 0, 0.2, 0x8d877d], ['S', 5.05, 5.45, -0.8, 4, 0, 0.2, 0xa39c90], ['S', 7.75, 8.25, -0.8, 4, 0, 0.25, 0xb9b3a8], ['S', 11.9, 12.14, -0.8, 4, 0, 0.25, 0xb9b3a8], ['S', 8.25, 11.9, 2.55, 3.65, 0, 0.3, 0x202123], ['S', 8.25, 11.9, -0.8, 0.12, 0, 0.12, 0xc9c5ba],
  ],
  boards: [['S', 0.2, 5.05, 0, 2.45, 0.05, 'shutter'], ['S', 0.2, 5.05, 2.5, 3.85, 0.06, 'panels'], ['S', 8.3, 11.85, 2.6, 3.6, 0.32, 'dsd', 0.12], ['S', 8.35, 9.9, 0.12, 2.5, 0.05, 'posters'], ['S', 10.85, 11.85, 0.12, 2.5, 0.05, 'posters']],
  pictures: {
    shutter: [230, 116, (g, w, h) => { slats(g, w, h, '#4e4d4b', '#3b3a39'), (g.fillStyle = '#2f2e2d'), g.fillRect(w * 0.49, 0, 5, h); }],
    panels: [330, 92, (g, w, h) => { ground(g, w, h, '#a5a29a'), (g.fillStyle = '#827e76'); for (let k = 0; k <= 6; k++) g.fillRect(k * 55 - 2, 0, 4, h); g.fillRect(0, h * 0.42, w, 3), tags(g, w, h, 0.62, ['#7a3140', '#7a3140', '#7a3140', '#7a3140', '#7a3140', '#6a2a38'], 24); }],
    dsd: [330, 93, (g, w, h) => { ground(g, w, h, '#202123'), says(g, 'DSD', w * 0.46, h * 0.54, w * 0.32, 'plain', 54, '#e9e9e6'); for (const [t, x, y, a] of [['FURS', 0.14, 0.3, -0.3], ['ΜΕΧΑ', 0.16, 0.68, -0.3], ['ΔΕΡΜΑΤΙΝΑ', 0.82, 0.34, -0.22], ['LEATHER', 0.84, 0.7, -0.22]]) g.save(), g.translate(w * x, h * y), g.rotate(a), says(g, t, 0, 0, w * 0.28, 'plain', 21, '#e9e9e6'), g.restore(); }],
    posters: [110, 165, (g, w, h) => { ground(g, w, h, '#3d413f'), (g.fillStyle = '#cfcfc6'); for (const [x, y, q, r] of [[8, 14, 40, 56], [54, 8, 46, 34], [58, 50, 40, 60], [12, 80, 38, 44], [20, 130, 70, 28]]) g.fillRect(x, y, q, r); tags(g, w, h, 0.45, ['#b8413a', '#3f7f5a', '#2a2c2e'], 20); }],
  },
  glows: [['S', 6.7, 1.7, 2.4, 1.2, 1.7, 0.8]],
};
export const PORTRAITS = { '19_23': { 21827: offices }, '20_23': { 16148: flats } };
