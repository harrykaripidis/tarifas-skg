// Πανόρμου, the old corner house with the solarium hoarding over the bakery. Mapillary 813878679977922 (July 2022), 1420063731843066 and 3224535064435891 (April 2022).
// The house stands 1.8 m behind the line of the map: two photographs from different places give that, and the terrace fills the strip between.
import { BAKERY, BIG, CAFE, DOOR, SHOP, ground, says } from './draw.js';

const AT = [2297, -1842];
const CREAM = 0xe0bd9c, SALMON = 0xb4695c, PALE = 0xd9d0b4, STEEL = 0x77736c, INK = 0x17181a, LIME = 0xd8d3c8, PINK = 0xc08c7a;
const fall = (g, w, h, a, b) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(0, 0, w, h); };

const outlined = (g, text, x, y, wide, face, size, col, edge) => { says(g, text, x, y, wide, face, size, col); (g.strokeStyle = edge), (g.lineJoin = 'round'), (g.lineWidth = size * 0.16), g.strokeText(text, x, y, wide), g.fillText(text, x, y, wide); };
function beach(g, w, h) {
  fall(g, w, h, '#8a9fc0', '#dfe6e6');
  (g.fillStyle = 'rgba(240,242,246,.6)'); for (const [x, y, a] of [[0.2, 0.3, 0.16], [0.42, 0.42, 0.2], [0.82, 0.2, 0.15], [0.9, 0.4, 0.16]]) g.beginPath(), g.ellipse(w * x, h * y, w * a, h * 0.08, 0, 0, 7), g.fill();
  (g.fillStyle = '#4c97a8'), g.fillRect(0, h * 0.52, w, h * 0.1), (g.fillStyle = '#8fc6c9'), g.fillRect(0, h * 0.62, w, h * 0.12), (g.fillStyle = '#d3d6c4'), g.beginPath(), g.moveTo(0, h * 0.86), g.quadraticCurveTo(w * 0.5, h * 0.7, w, h * 0.74), g.lineTo(w, h), g.lineTo(0, h), g.fill();
  (g.fillStyle = '#3f5a44'), g.beginPath(), g.moveTo(0, h * 0.55), g.lineTo(w * 0.3, h * 0.53), g.lineTo(w * 0.1, h * 0.48), g.lineTo(0, h * 0.44), g.fill();
  (g.strokeStyle = '#5a6a3c'), (g.lineWidth = h * 0.03); for (let k = 0; k < 7; k++) g.beginPath(), g.moveTo(w * 0.04, 0), g.quadraticCurveTo(w * (0.18 - 0.02 * k), h * 0.02, w * (0.22 - 0.03 * k), h * (0.1 + 0.05 * k)), g.stroke();
  for (const [col, wide] of [['#5b5218', 0.1], ['#ecd02c', 0.07]]) (g.strokeStyle = col), (g.lineWidth = h * wide), g.beginPath(), g.ellipse(w * 0.5, h * 0.34, w * 0.23, h * 0.27, 0, Math.PI * 1.04, Math.PI * 1.96), g.stroke();
  outlined(g, 'KingTan', w * 0.5, h * 0.35, w * 0.42, 'slab', h * 0.2, '#e3cf62', '#2c2a1c'), outlined(g, 'solarium', w * 0.52, h * 0.68, w * 0.66, 'brush', h * 0.36, '#ecd02c', '#2b2a16');
  (g.fillStyle = '#e3cf3a'), g.fillRect(0, h * 0.89, w * 0.36, h * 0.11);
}
function booth(g, w, h) {
  fall(g, w, h, '#2b8fbe', '#5cc0d6'); says(g, 'KingTan', w * 0.36, h * 0.14, w * 0.55, 'slab', h * 0.12, '#e8d9a0');
  (g.fillStyle = '#e9eef0'), g.fillRect(w * 0.68, h * 0.14, w * 0.22, h * 0.7), (g.fillStyle = '#b8763f'), g.fillRect(w * 0.74, h * 0.19, w * 0.1, h * 0.6);
  (g.fillStyle = '#d8eef4'); for (const y of [0.3, 0.38, 0.46]) g.fillRect(w * 0.14, h * y, w * 0.42, h * 0.03);
  (g.fillStyle = '#e4e9ea'), g.fillRect(w * 0.16, h * 0.62, w * 0.34, h * 0.2), (g.fillStyle = '#23506c'), g.fillRect(w * 0.2, h * 0.66, w * 0.26, h * 0.1);
}
// The photograph on the panel is of a person: only its dark mass and its colours are kept.
function dark(g, w, h) {
  fall(g, w, h, '#7f9cc4', '#dcdfe0'); g.save(), (g.shadowColor = '#3a3440'), (g.shadowBlur = 18);
  (g.fillStyle = '#34497a'), g.beginPath(), g.ellipse(w * 0.5, h * 0.04, w * 0.5, h * 0.12, 0, 0, 7), g.fill();
  (g.fillStyle = '#3a302f'), g.beginPath(), g.ellipse(w * 0.5, h * 0.33, w * 0.24, h * 0.17, 0, 0, 7), g.ellipse(w * 0.5, h * 0.7, w * 0.2, h * 0.24, 0, 0, 7), g.fill(), g.restore();
  (g.fillStyle = '#1b1b1c'), g.fillRect(0, h * 0.93, w, h * 0.07);
}
/** The shutters stand open in some windows of the photographs and shut in the others. */
const sash = (open) => (g, w, h) => {
  ground(g, w, h, '#2f3b36'); (g.fillStyle = '#46544d'); for (let y = 8; y < h - 6; y += 7) g.fillRect(7, y, w / 2 - 11, 3), g.fillRect(w / 2 + 4, y, w / 2 - 11, 3);
  if (open) (g.fillStyle = '#171c22'), g.fillRect(w * 0.27, 5, w * 0.46, h - 10), (g.fillStyle = '#c9c8c0'), g.fillRect(w * 0.48, 5, w * 0.04, h - 10), g.fillRect(w * 0.27, h * 0.3, w * 0.46, 4), (g.fillStyle = 'rgba(190,205,220,.3)'), g.fillRect(w * 0.31, h * 0.36, w * 0.14, h * 0.5);
};
function trade(g, w, h) {
  ground(g, w, h, '#2b2f3b'); for (const [t, x] of [['PASTRY', 0.17], ['BAKERY', 0.5], ['COFFEE', 0.84]]) says(g, t, w * x, h * 0.54, w * 0.2, 'slab', h * 0.74, '#f0ede4');
}
function food(g, w, h) {
  ground(g, w, h, '#3a3431'); const c = ['#b4552c', '#d8b479', '#7c8f3e', '#c9c3b2', '#8c3a22'];
  for (let k = 0; k < 60; k++) (g.fillStyle = c[k % 5]), g.beginPath(), g.ellipse(w * ((k * 0.377) % 1), h * ((k * 0.619) % 1), 13, 7, k, 0, 7), g.fill();
  (g.strokeStyle = '#e8e4da'), (g.lineWidth = 3), g.beginPath(); for (const x of [0.28, 0.68]) g.moveTo(w * x, h), g.lineTo(w * (x + 0.07), 0); g.stroke();
  (g.fillStyle = '#2f3b34'), g.beginPath(), g.arc(w * 0.5, h * 0.5, h * 0.47, 0, 7), g.fill(), (g.strokeStyle = '#d9d5c6'), g.stroke(), says(g, 'Alkis', w * 0.5, h * 0.52, h * 0.8, 'slab', h * 0.36, '#e9e5d8');
}
function chalk(g, w, h) {
  ground(g, w, h, '#4b3a2a'), (g.fillStyle = '#20302c'), g.fillRect(5, 5, w - 10, h - 10), says(g, 'ΜΑΓΕΙΡΕΙΟ', w / 2, h * 0.12, w * 0.8, 'comic', h * 0.1, '#7fd0b0');
  (g.fillStyle = '#c9cfc8'); for (let k = 0; k < 9; k++) g.fillRect(w * 0.16, h * (0.26 + 0.075 * k), w * (0.45 + 0.2 * ((k * 0.37) % 1)), 3);
}
const slats = (g, w, h) => { ground(g, w, h, '#cfc7b4'); (g.fillStyle = '#857b6b'); for (let y = 4; y < h; y += 9) g.fillRect(3, y, w - 6, 3); };
function upright(g, w, h) {
  ground(g, w, h, '#d9b02c'), g.save(), g.translate(w / 2, h / 2), g.rotate(-Math.PI / 2), says(g, 'ΑΡΤΟΠΟΙΗΜΑ', 0, 0, h * 0.92, 'plain', w * 0.6, '#5a2c1c'), g.restore();
}

const lights = [[1.1, 2.25, 0, 'closed', 10], [4.15, 5.5, 0, 'open', 9.3], [7.9, 9.25, 0.3, 'closed', 10], [11.5, 12.85, 0.3, 'open', 10]];
// The pavement climbs above the zero of the house here: the terrace has to stand higher still, two steps up as in the photographs.
const T = 0.75;
const table = (u, o) => [['M', u - 0.35, u + 0.35, T + 0.7, T + 0.75, o - 0.35, o + 0.35, 0x3b3b3c], ['M', u - 0.04, u + 0.04, T, T + 0.7, o - 0.04, o + 0.04, 0x3b3b3c],
  ...[-0.8, 0.45].flatMap((d) => [['M', u + d, u + d + 0.38, T + 0.42, T + 0.47, o - 0.2, o + 0.2, 0x454443], ['M', d < 0 ? u + d : u + d + 0.34, d < 0 ? u + d + 0.04 : u + d + 0.38, T, T + 0.88, o - 0.2, o + 0.2, 0x454443]])];
const house = {
  name: 'panormou-h3 solarium', at: AT, seed: 26429, levels: 3, gf: 5.35, fh: 3.7, back: 0, first: 9, sun: false, paint: CREAM, slab: [0.2, SALMON], worn: 0.25,
  ring: [[-1.2, 12.25, 1], [-3.5, 4.6, 1], [7.9, -3.8, 0], [11.5, 3, 0]],
  frames: { S: { wall: 0 }, M: { wall: 1 }, KR: { wall: 1, from: [5.5, 5.5], to: [5.5, 0] }, KL: { wall: 1, from: [2.7, 0], to: [2.7, 5.5] } },
  storeys: { 0: [[7.99, 'blind']], 1: [[14.16, 'blind']] },
  plain: [['M', 0, null, -0.8, 5.35, 0, PALE], ['S', 0, null, -0.8, 5.35, 0, PALE]],
  panes: [
    ['M', 0.6, 1.6, 0, 2.5, 0.04, DOOR], ['M', 6.8, 8.9, 0.12, 2.9, 0.04, SHOP, CAFE], ['M', 10.2, 12.7, 0.12, 3, 0.04, BIG, BAKERY],
    ['M', 2.85, 4.35, 0.4, 2.7, 5.54, SHOP, BAKERY], ['M', 4.5, 5.4, 0.1, 2.7, 5.54, SHOP, BAKERY], ['KR', 0.3, 2.6, 0.3, 2.7, 0.04, BIG, BAKERY], ['KL', 2.9, 5.2, 0.4, 2.7, 0.04, BIG, BAKERY],
  ],
  boxes: [
    ['M', 7, 14.16, 9, 12.75, 0, 0.3, CREAM],
    ['M', -0.05, 7, 12.5, 13.3, -0.25, 0.14, SALMON], ['M', 7, 14.3, 12.5, 13.75, -0.25, 0.44, SALMON], ['S', 0, 7.95, 12.5, 13.3, -0.25, 0.14, SALMON],
    ['M', -0.05, 7, 12.32, 12.5, 0, 0.22, LIME], ['M', 7, 14.36, 12.32, 12.5, 0, 0.52, LIME], ['S', 0, 7.95, 12.32, 12.5, 0, 0.22, LIME],
    ['M', 3, 14.16, 5.55, 8.86, 0, 0.03, PINK], ['S', 0, 5.2, 5.54, 8.87, 0, 0.03, PINK], ['M', 13.5, 14.18, 9, 12.32, 0.3, 0.34, SALMON], ['S', 0, 0.5, 9.02, 12.32, 0, 0.04, SALMON], ['M', 0, 0.3, 5.35, 12.32, 0, 0.04, SALMON],
    ['M', 3, 15.3, 8.86, 9, 0, 1.15, LIME], ['S', 0, 5.2, 8.87, 8.99, 0, 0.65, LIME],
    ['M', 2.3, 14.96, 5.1, 5.55, 0, 1.3, SALMON], ['S', 0, 5.2, 5.11, 5.54, 0, 0.8, SALMON],
    ['M', 3.2, 13.6, 5.65, 8.7, 1.2, 1.28, 0x8d8a84], ['S', 0.1, 2.8, 5.65, 8.2, 0.7, 0.78, 0x8d8a84],
    ['M', 2.9, 3.65, 10.3, 10.9, 0, 0.35, 0xd2d0c8], ['M', 9.7, 10.45, 10.5, 11.1, 0.3, 0.65, 0xd2d0c8], ['M', 2.4, 3.1, 6.6, 7.2, 0, 0.35, 0xd2d0c8],
    ['M', 5.5, 13.2, -0.8, T, 0, 5.1, 0xb9b1a2],
    ...[5.75, 9.2, 12.75].map((u) => ['M', u - 0.07, u + 0.07, T, 3.1, 4.83, 4.97, STEEL]), ['M', 5.6, 12.9, 2.95, 3.5, 4.98, 5.04, 0x2b2f3b],
    ['M', 2.7, 5.5, -0.8, 2.95, 0, 5.5, INK], ['M', 2.6, 5.6, 2.95, 3.03, 0, 5.62, INK],
    ['M', 0, 1.05, -0.8, 1.6, 5.3, 5.5, LIME], ['M', 2.15, 2.65, -0.8, 1.6, 5.3, 5.5, LIME], ['M', 0.95, 1.17, -0.8, 2.9, 5.28, 5.53, LIME], ['M', 2.03, 2.25, -0.8, 2.9, 5.28, 5.53, LIME], ['M', 0.85, 2.35, 2.9, 3.08, 5.2, 5.6, LIME],
    ...table(7, 3.9), ...table(9.9, 3.9), ...table(8.5, 2.3), ['M', 11.2, 12.6, T, T + 0.5, 4.2, 4.75, 0x6a4a38],
  ],
  rails: [['M', 3.05, 14.2, 9, 0.9, 1.1, 'bars', 0x5a5650], ['S', 0, 5.15, 8.99, 0.9, 0.6, 'bars', 0x5a5650], ['M', 0, 0.95, 1.6, 0.9, 5.4, 'bars', 0xb9b7b0]],
  hedges: [['M', 11.25, 12.55, 4.47, 1.6]],
  cloths: [['M', 5.6, 12.9, 4.95, 5, 1.55, 0xe2d8b6], ['M', 2.6, 5.6, 4.95, 5.1, 1, 0x2a2a2b]],
  boards: [
    ...lights.map(([a, b, o, name, y]) => ['M', a, b, y, 11.45, o + 0.05, name]), ['S', 1.1, 2.25, 9.3, 11.45, 0.05, 'open'], ['S', 4, 5.4, 9.3, 11.45, 0.05, 'open'],
    ['M', 6.15, 13.55, 5.7, 8.65, 1.31, 'beach'], ['M', 3.25, 6.1, 5.7, 8.65, 1.31, 'booth'], ['S', 0.15, 2.75, 5.7, 8.15, 0.81, 'beach'], ['M', 0.2, 2.1, 5.6, 8.8, 0.05, 'dark'],
    ['M', 5.6, 12.9, 2.95, 3.5, 5.07, 'trade', 0.15], ['M', 2.65, 5.55, 3.05, 3.85, 5.6, 'food', 0.2], ['M', 3.1, 3.8, 0.55, 1.75, 5.95, 'chalk', 0, 0.25],
    ['M', 13.2, 14.1, 1.2, 4.6, 0.05, 'slats'], ['S', 0.05, 1, 1.2, 4.6, 0.05, 'slats'], ['S', 1.1, 1.5, 2, 4.4, 0.06, 'upright'],
  ],
  pictures: { open: [110, 170, sash(true)], closed: [110, 130, sash(false)], beach: [640, 255, beach], booth: [250, 259, booth], dark: [170, 286, dark], trade: [700, 53, trade], food: [320, 88, food], chalk: [84, 150, chalk], slats: [90, 330, slats], upright: [48, 288, upright] },
  glows: [['M', 9.2, 3, 4, 3, 2.4, 1.3], ['M', 4.1, 6.2, 2.6, 2, 2, 1.2]],
  street: [['clear', 'M', -2.8, 7.2, 1.5, 'tree'], ['clear', 'M', 6.7, 7.5, 1.5, 'tree'], ['bush', 'M', 13.7, 1, 0.7]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '27_19': { 26429: house } };
