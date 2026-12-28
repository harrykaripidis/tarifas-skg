// Ποσειδώνος, the block over the istikbal furniture shop. Measured on Mapillary 1065820131271853 and 3230379663767335 (December 2023).
// The map's outline runs along the edge of the balconies: the wall itself stands 1.4 m behind it, and the shop window with it.
import { BIG, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-2155, 7051];
const WHITE = 0xdfdacd, EDGE = 0xe6e1d5, GREY = 0x55575a, WOOD = 0x54291f, AMBER = 0xe39a1f, OLIVE = 0x6c6d3f, MILK = 0x6f7672, MUSTARD = 0xc58a35, LINEN = 0xd3ccba;
const GF = 4.7, FH = 2.95, LONG = 15.34, DEEP = 29.42;
const floor = (k) => GF + FH * (k - 1);
// from the third storey up the balconies reach further out than the two below
const out = (k) => (k > 2 ? 1.8 : 1.5);

const planks = (g, w, h) => { ground(g, w, h, '#5a2c21'); for (let k = 1; k < 9; k++) (g.fillStyle = k % 2 ? '#3d1b15' : '#47211a'), g.fillRect(0, (h * k) / 9, w, 2.5); };
/** The mark of the shop: three waves, one over the other. */
const waves = (g, x, y, a) => {
  g.fillStyle = '#f0a02c';
  for (let k = 0; k < 3; k++) {
    const t = y + k * a * 0.27, l = x - k * a * 0.05;
    g.beginPath(), g.moveTo(l, t + a * 0.08), g.bezierCurveTo(l + a * 0.35, t - a * 0.12, l + a * 0.6, t + a * 0.2, l + a, t), g.lineTo(l + a * 0.95, t + a * 0.2), g.bezierCurveTo(l + a * 0.6, t + a * 0.4, l + a * 0.35, t + a * 0.08, l - a * 0.04, t + a * 0.28), g.closePath(), g.fill();
  }
};
const slanted = (g, text, x, y, wide, size, col) => { g.save(), g.translate(x, y), g.transform(1, 0, -0.2, 1, 0, 0), says(g, text, 0, 0, wide, 'plain', size, col, 800), g.restore(); };
const logo = (g, w, h) => { planks(g, w, h), waves(g, w * 0.06, h * 0.16, h * 0.95), slanted(g, 'istikbal', w * 0.63 + 4, h * 0.53 + 4, w * 0.66, h * 0.92, '#2c1510'), slanted(g, 'istikbal', w * 0.63, h * 0.53, w * 0.66, h * 0.92, '#f4f0ea'); };
const mattress = (g, w, h) => { planks(g, w, h), says(g, 'ΣΤΡΩΜΑΤΑ', w * 0.43, h * 0.52, w * 0.36, 'plain', h * 0.38, '#f1ece4'); };
// a palm stands before the word on the left: only its strokes are certain
const hidden = (g, w, h) => { planks(g, w, h), (g.fillStyle = '#e9e3da'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.3 + 0.065 * k), h * 0.42, 4, h * 0.2), g.fillRect(w * (0.3 + 0.065 * k), h * (k % 2 ? 0.42 : 0.58), 13, 4); };
const round = (g, w, h) => { planks(g, w, h), (g.fillStyle = '#242326'), g.fillRect(w * 0.3, h * 0.12, w * 0.66, h * 0.76), waves(g, w * 0.33, h * 0.24, h * 0.66), slanted(g, 'istikbal', w * 0.7, h * 0.53, w * 0.44, h * 0.66, '#f4f0ea'); };

const sofa = (g, x, y, a, col) => { (g.fillStyle = col), g.fillRect(x, y - a * 0.34, a, a * 0.2), g.fillRect(x - a * 0.05, y - a * 0.24, a * 0.14, a * 0.22), g.fillRect(x + a * 0.91, y - a * 0.24, a * 0.14, a * 0.22), g.fillRect(x, y - a * 0.17, a, a * 0.13), (g.fillStyle = 'rgba(0,0,0,.3)'), g.fillRect(x + a * 0.49, y - a * 0.32, 2, a * 0.26), g.fillRect(x, y - a * 0.18, a, 2); };
const glass = (bars, inside) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#1b1e21'), f.addColorStop(0.7, '#2b2a29'), f.addColorStop(1, '#4a4641'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let k = 0; k < 7; k++) (g.fillStyle = 'rgba(255,226,170,.75)'), g.fillRect(w * (0.07 + 0.14 * k), h * (0.1 + 0.05 * (k % 3)), 7, 4);
  inside(g, w, h); (g.fillStyle = 'rgba(190,210,220,.09)'), g.beginPath(), g.moveTo(w * 0.2, h), g.lineTo(w * 0.42, 0), g.lineTo(w * 0.56, 0), g.lineTo(w * 0.34, h), g.fill();
  (g.fillStyle = '#3b3d3f'); for (let k = 0; k <= bars; k++) g.fillRect((w * k) / bars - 3, 0, 6, h); g.fillRect(0, h - 9, w, 9);
};
const left = glass(4, (g, w, h) => { sofa(g, w * 0.08, h * 0.9, w * 0.26, '#7d7469'), sofa(g, w * 0.56, h * 0.9, w * 0.3, '#a59c8f'), (g.fillStyle = '#a8392c'), g.beginPath(), g.arc(w * 0.48, h * 0.5, 13, 0, 7), g.fill(); });
const right = glass(4, (g, w, h) => {
  // the big sticker on the pane: a white frame with round ends about a dark red field
  g.beginPath(), g.ellipse(w * 0.27, h * 0.36, w * 0.2, h * 0.22, 0, 0, 7), (g.fillStyle = '#5b2420'), g.fill(), (g.strokeStyle = '#d9d3ca'), (g.lineWidth = 6), g.stroke();
  sofa(g, w * 0.08, h * 0.92, w * 0.3, '#8b8378'), sofa(g, w * 0.54, h * 0.92, w * 0.32, '#e2ddd2');
});
const roller = (g, w, h) => { ground(g, w, h, '#6b6c6b'); (g.fillStyle = '#4b4c4c'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };

const storeys = [1, 2, 3, 4, 5], posts = [0.02, 3.8, 7.6, 11.4, 15.2];
const along = [[1, 'blind'], [8, 'flats'], [15, 'flats'], [22, 'flats'], [28.4, 'flats'], [DEEP, 'blind']];
const istikbal = {
  name: 'posidonos-h9 istikbal', at: AT, seed: 31078, levels: 6, gf: GF, fh: FH, back: 0, first: 1, sun: true, paint: WHITE, slab: [0.24, EDGE], worn: 0.15,
  flats: { rail: 'glass', iron: 0xd9d5ca, cloth: false },
  ring: [[27.9, -15.5, 2], [6.9, 5.1, 1], [-3.9, -5.8, 1], [17.1, -26.4, 1]],
  frames: { S: { wall: 0 }, F: { wall: 1 }, L: { wall: 2 }, B: { wall: 3 } },
  storeys: { 0: [[5.4, 'blind'], [13, 'flats'], [21, 'flats'], [28.6, 'flats'], [DEEP, 'blind']], 1: [[LONG, 'blind']], 2: along, 3: [[0.6, 'blind'], [7.6, 'flats'], [14.7, 'flats'], [LONG, 'blind']] },
  plain: [['F', 0, null, -0.8, GF, 0, GREY], ['S', 0, null, -0.8, GF, 0, 0x4a4c4e], ['L', 0, null, -0.8, GF, 0, 0x77756f], ['B', 0, null, -0.8, GF, 0, 0x8d8a82]],
  panes: [
    ...storeys.flatMap((k) => [0.7, 4.5, 8.3, 12.1].map((u) => ['F', u, u + 2.5, floor(k) + 0.05, floor(k) + 2.35, 0.04, WINDOW, 0, 1, k])),
    ['S', 0.3, 4.2, 0.05, 2.5, 0.05, BIG, SMALL, 2], ['L', 24.6, 29, 0.05, 2.5, 0.05, BIG, SMALL, 2],
  ],
  boxes: [
    ['F', 0, LONG, 2.55, 3.2, 0, 1.35, GREY], ['F', 0, LONG, 3.2, 4.48, 0, 1.55, WOOD],
    ['F', -0.03, LONG + 0.03, 3.12, 3.24, 0, 1.62, AMBER], ['F', -0.03, LONG + 0.03, 4.4, 4.5, 0, 1.62, AMBER],
    ['S', -1.55, 4.6, 3.24, 4.4, 0, 0.12, WOOD], ['S', -1.6, 4.65, 3.12, 3.24, 0, 0.17, AMBER], ['S', -1.6, 4.65, 4.4, 4.5, 0, 0.17, AMBER],
    ['F', 5, 5.45, -0.8, 2.55, 0.1, 0.55, 0x7b7d7e], ['F', 14.85, LONG, -0.8, 2.55, 0, 0.5, 0x3c3e40],
    ...storeys.flatMap((k) => { const y = floor(k), o = out(k); return [['F', 0, LONG, y - 0.18, y, 0, o - 0.08, 0xc4bfb2], ['F', 0, LONG, y - 0.2, y + 0.38, o - 0.08, o, EDGE], ['F', 0, LONG, y + 0.95, y + 1.02, o - 0.07, o + 0.01, EDGE]]; }),
    ['F', 0, LONG, 19.25, 19.75, 0, 1.8, EDGE],
    ...posts.flatMap((u) => [['F', u, u + 0.12, GF, floor(3) - 0.2, 1.38, 1.47, 0xeeebe3], ['F', u, u + 0.12, floor(3), 19.25, 1.68, 1.77, 0xeeebe3]]),
    ...storeys.flatMap((k) => [['S', 0.02, 5.3, floor(k) - 0.2, floor(k) + 0.38, 0, 0.08, EDGE], ['S', 1, 3.9, floor(k) + 0.38, floor(k) + 2.6, 0, 0.05, OLIVE]]),
    // what grows over the railing of the first storey, on its right half
    ...Array.from({ length: 26 }, (_, k) => { const u = 7.9 + 0.27 * k, a = 0.12 + 0.13 * ((k * 7) % 5) * (k % 3 ? 0.6 : 1), d = 0.05 * ((k * 3) % 4); return ['F', u, u + 0.24 + d, floor(1) + 0.7 + d, floor(1) + 1 + a, 1.2 + d, 1.52 + d, [0x2c4024, 0x38502c, 0x4a5c34][(k * 5) % 3]]; }),
    ['F', 6, 9.8, -0.9, 0.75, 5.6, 6.4, 0x5a3324], ['F', 9.75, 10.35, -0.9, 1.35, 5.68, 6.32, 0x40241a], ['F', 9.75, 10.35, 1.35, 2.5, 5.68, 6.32, 0xe4e4e2],
  ],
  rails: storeys.map((k) => ['F', 0, LONG, floor(k) + 0.38, 0.57, out(k) - 0.04, 'glass', MILK]),
  cloths: [
    ['F', 0.2, 7.5, floor(2) - 0.22, 0.5, 0.35, MUSTARD, 1.5], ['F', 7.8, 15.1, floor(2) - 0.22, 0.3, 0.3, LINEN, 1.5],
    ['F', 0.2, 7.5, floor(4) - 0.22, 0.25, 0.25, MUSTARD, 1.8], ['F', 7.8, 15.1, floor(4) - 0.22, 0.3, 0.45, LINEN, 1.8],
    ['F', 0.2, 7.5, floor(5) - 0.22, 1.1, 0.4, 0x5a5046, 1.8], ['F', 0.2, 7.5, 19.2, 1.1, 0.7, LINEN, 1.8],
  ],
  hedges: [['F', 6.1, 9.7, 6, 1.3]],
  boards: [
    ['F', 0, 3.6, 3.24, 4.4, 1.57, 'posidonos-h9 hidden'], ['F', 3.6, 8.8, 3.24, 4.4, 1.57, 'posidonos-h9 logo', 0.35], ['F', 8.8, LONG, 3.24, 4.4, 1.57, 'posidonos-h9 mattress', 0.2],
    ['S', -1.5, 4.6, 3.24, 4.4, 0.14, 'posidonos-h9 round', 0.25],
    ['F', 0.05, 5, 0, 2.55, 0.06, 'posidonos-h9 left', 0.3], ['F', 5.45, 14.85, 0, 2.55, 0.06, 'posidonos-h9 right', 0.35],
    ['S', 5.6, 9.2, 0, 2.8, 0.06, 'posidonos-h9 roller'], ['F', 9.79, 10.31, 1.4, 2.45, 6.34, 'posidonos-h9 parking', 0.2],
  ],
  pictures: {
    'posidonos-h9 hidden': [360, 116, hidden], 'posidonos-h9 logo': [620, 138, logo], 'posidonos-h9 mattress': [654, 116, mattress], 'posidonos-h9 round': [610, 116, round],
    'posidonos-h9 left': [450, 232, left], 'posidonos-h9 right': [700, 190, right], 'posidonos-h9 roller': [180, 140, roller],
    'posidonos-h9 parking': plate(80, 160, '#e4e4e2', [['P', 0.4, 'plain', 80, '#26282b']]),
  },
  glows: [['F', 10, 1.8, 4, 2.4, 1.9, 1.2], ['F', 2.6, 1.8, 3, 2.2, 1.9, 1]],
  street: [['fan', 'F', 2.7, 4.1, 0.28], ['fan', 'F', 1.2, 4.3, 0.24], ['bush', 'S', 11, 5.5, 1.2], ['mulberry', 'S', 16, 5.6, 1.3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '9_55': { 31078: istikbal } };
