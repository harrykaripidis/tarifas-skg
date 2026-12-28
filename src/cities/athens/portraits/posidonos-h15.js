// Λεωφόρος Ποσειδώνος, the block of flats with GOTSOPOULOS home and SKAFATOS. Measured on Mapillary 253658321138888, 1115647729491467, 755778533387410 and 721309756637322 (May 2024).
// The ground floor and its mezzanine are one tall shop front, so gf holds both and the map's eight levels are seven here.
// The first storey has no balconies of its own: one long parapet runs round the corner there, and it is drawn by hand.
import { BIG, CLOTHES, DOOR, OFFICE, SMALL, ground, says } from './draw.js';

const AT = [-2998, 6205];
const CREAM = 0xcdc3b0, BROWN = 0x553126, DARK = 0x2b2826, WHITE = 0xdedcd5, GREY = 0x8d8b86, GF = 6.9, FH = 3.05;
const floors = [0, 1, 2, 3, 4, 5].map((k) => GF + FH * k);

const steel = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#5f5c57'), f.addColorStop(1, '#45423e'), (g.fillStyle = f), g.fillRect(0, 0, w, h); };
function gotso(g, w, h) {
  steel(g, w, h), says(g, 'GOTSOPOULOS', w * 0.31, h * 0.53, w * 0.56, 'plain', h * 0.58, '#cfcac0', 600);
  (g.strokeStyle = '#c9a877'), (g.lineWidth = h * 0.07), g.strokeRect(w * 0.635, h * 0.1, w * 0.345, h * 0.8), says(g, 'home', w * 0.807, h * 0.5, w * 0.3, 'plain', h * 0.74, '#e0c49a', 500);
}
function pylon(g, w, h) { ground(g, w, h, '#1f1f20'), says(g, 'home', w * 0.5, h * 0.56, w * 0.84, 'plain', h * 0.62, '#d8d6d0', 500), (g.fillStyle = '#8d8a84'), g.fillRect(w * 0.1, h * 0.12, w * 0.5, h * 0.07); }
function skafatos(g, w, h) {
  ground(g, w, h, '#e4e4e2'), (g.strokeStyle = '#33415c'), (g.lineWidth = h * 0.09), g.beginPath(), g.arc(w * 0.1, h * 0.5, h * 0.25, 0, 7), g.stroke(), (g.fillStyle = '#33415c'), g.fillRect(w * 0.085, h * 0.36, w * 0.03, h * 0.28);
  says(g, 'SKAFATOS', w * 0.57, h * 0.53, w * 0.74, 'plain', h * 0.52, '#33415c', 800);
}
// The name cannot be read for certain in any of the photographs: strokes of its colour and rhythm stand for it.
function red(g, w, h) {
  ground(g, w, h, '#d6d4ce'), (g.fillStyle = '#c3211b'), (g.strokeStyle = '#c3211b'), (g.lineWidth = h * 0.17);
  const b = w / 7; for (let k = 0; k < 6; k++) { const x = b * (0.25 + k + (k > 3 ? 0.4 : 0)); g.fillRect(x, h * 0.2, b * 0.36, h * 0.62), g.fillRect(x, h * (k % 2 ? 0.2 : 0.6), b * 0.92, h * 0.22), g.fillRect(x + b * 0.5, h * (k % 3 ? 0.2 : 0.5), b * 0.34, h * (k % 3 ? 0.62 : 0.32)); }
  g.beginPath(), g.ellipse(w * 0.66, h * 0.5, b * 0.45, h * 0.4, 0, 0, 7), g.stroke();
}
function sea(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#2c7f98'), f.addColorStop(1, '#175066'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(225,240,242,.75)'), g.beginPath(), g.moveTo(w * 0.1, h * 0.66), g.lineTo(w * 0.5, h * 0.42), g.lineTo(w * 0.42, h * 0.62), g.fill();
  for (const x of [0.62, 0.81]) for (const y of [0.08, 0.54]) (g.fillStyle = '#c5d3d6'), g.fillRect(w * x, h * y, w * 0.15, h * 0.38), (g.fillStyle = '#5b7f8c'), g.fillRect(w * (x + 0.02), h * (y + 0.06), w * 0.11, h * 0.14);
  (g.fillStyle = '#d8d6cf'), g.fillRect(0, 0, w, 4), g.fillRect(0, h - 4, w, 4);
}
// Dark even by day in the photographs, where a lit room would look white.
function glass(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#56706c'), f.addColorStop(0.4, '#2c3a3a'), f.addColorStop(1, '#1d2526'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(205,220,215,.35)'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.3 + 0.07 * k), h * (0.3 + 0.13 * (k % 3)), 9, 4);
  (g.fillStyle = '#23211f'); for (let k = 0; k <= 3; k++) g.fillRect((w - 5) * (k / 3), 0, 5, h); g.fillRect(0, 0, w, 4), g.fillRect(0, h - 4, w, 4);
}
function small(g, w, h) { ground(g, w, h, '#e6e4de'), (g.fillStyle = '#4a4038'); for (const x of [0.12, 0.28, 0.44]) g.fillRect(w * x, h * 0.2, w * 0.1, h * 0.3); (g.fillStyle = '#e0852c'), g.fillRect(w * 0.6, h * 0.16, w * 0.28, h * 0.36), (g.fillStyle = '#9b958b'), g.fillRect(w * 0.12, h * 0.64, w * 0.74, h * 0.07), g.fillRect(w * 0.12, h * 0.78, w * 0.55, h * 0.07); }

const flat = { rail: 'wall', iron: CREAM, cloth: false, tint: BROWN };
const block = {
  name: 'posidonos-h15 block', at: AT, seed: 30888, levels: 7, gf: GF, fh: FH, back: 0, first: 2, sun: true, paint: CREAM, slab: [0.22, CREAM],
  flats: { rail: 'wall', iron: CREAM, cloth: false },
  ring: [[22.5, -25.5, 2], [13.6, -7.4, 2], [20.3, 2.7, 2], [7.8, 11.6, 1], [-5.4, -7.3, 1], [7.4, -32.5, 0]],
  // P and Q are the two faces of the sign that stands across the pavement at the corner.
  frames: { E: { wall: 2 }, F: { wall: 3 }, G: { wall: 4 }, P: { wall: 3, from: [1.6, 6.6], to: [1.6, 3.8] }, Q: { wall: 3, from: [1.5, 3.8], to: [1.5, 6.6] } },
  storeys: {
    2: [[15.35, 'blind']],
    3: [[1.4, 'blind'], [8.6, 'flats', flat], [11.6, 'blind'], [20, 'flats', flat], [22.99, 'blind']],
    4: [[0.8, 'blind'], [7.8, 'flats', flat], [10.6, 'blind'], [16.6, 'flats', flat], [19.6, 'blind'], [26.6, 'flats', flat], [28.32, 'blind']],
  },
  plain: [['E', 0, null, -0.8, GF, 0, 0xb5ada0], ['F', 0, 7.7, -0.8, GF, 0, GREY], ['F', 7.7, 17.1, -0.8, GF, 0, DARK], ['F', 17.1, null, -0.8, GF, 0, WHITE], ['G', 0, null, -0.8, GF, 0, GREY]],
  panes: [
    ['F', 0.7, 7.4, 0.1, 4.4, 0.04, BIG, SMALL, 4],
    ['F', 9.1, 16.4, 0.1, 4.1, 0.04, BIG, CLOTHES, 4], ['F', 17.7, 21.3, 0.1, 3.4, 0.04, BIG, SMALL, 2],
    ['G', 20.4, 26.4, 0.1, 4.2, 0.04, BIG, SMALL, 3], ['G', 11.4, 16.4, 0.6, 4.2, 0.04, BIG, OFFICE, 3], ['G', 8, 9.8, 0, 2.7, 0.04, DOOR],
  ],
  boxes: [
    ['F', -1, 22.4, 6.74, 6.96, 0, 1.7, CREAM], ['F', -1, 22.4, 6.75, 7.75, 1.55, 1.71, CREAM], ['F', 22.24, 22.4, 6.76, 7.74, 0, 1.55, CREAM],
    ['G', 0, 29.3, 6.73, 6.95, 0, 1.7, CREAM], ['G', 0, 29.3, 6.74, 7.74, 1.55, 1.7, CREAM], ['G', 0, 0.16, 6.75, 7.73, 0, 1.55, CREAM],
    ['F', -1, 22.4, 25.2, 25.65, 0, 1.7, CREAM], ['G', 0, 29.3, 25.21, 25.64, 0, 1.69, CREAM],
    ['F', 7.7, 9, -0.8, 6.74, 0, 0.3, DARK], ['F', 16.5, 17.1, -0.8, 6.74, 0, 0.3, DARK], ['F', 9, 16.5, 4.2, 4.68, 0, 0.4, WHITE],
    ['F', 17.12, 17.6, -0.8, 6.74, 0, 0.25, WHITE], ['F', 21.4, 21.95, -0.8, 6.74, 0, 0.25, WHITE], ['F', 17.6, 21.4, 3.45, 3.95, 0, 0.2, WHITE], ['F', 17.3, 21.7, 3.95, 4.95, 0.25, 0.5, WHITE],
    ['F', 0.05, 7.6, 4.55, 5.35, 0, 0.2, 0x4e4b46],
    ...[19.7, 26.6].map((u) => ['G', u, u + 0.65, -0.8, 6.73, 0, 0.25, 0x9a9893]), ['G', 16.6, 17.2, -0.8, 6.73, 0, 0.25, 0x9a9893],
    ...floors.flatMap((y) => [['F', 8.9, 9.9, y + 0.5, y + 2.75, 0, 0.03, BROWN], ['F', 20.4, 21.8, y + 0.5, y + 2.75, 0, 0.03, BROWN], ['G', 17.2, 18.3, y + 0.5, y + 2.75, 0, 0.03, BROWN]]),
    ['F', 10.3, 11.1, GF, 25.2, 0, 0.5, CREAM], ['G', 27.2, 28.3, GF, 25.2, 0, 0.12, 0xb8afa0],
    ['F', 1.5, 1.6, 3.6, 5.1, 3.8, 6.6, 0x1f1f20], ['F', 1.5, 1.6, -0.4, 3.6, 5.1, 5.25, 0x55534f],
    ['F', 6.35, 6.45, -0.4, 5.2, 5, 5.1, 0x8f8f8c], ['F', 5.7, 7.1, 5.2, 6.2, 5, 5.1, WHITE],
    ['F', 1.7, 8.3, 8.7, 9.72, 1.42, 1.46, 0xb98a2c],
    ['F', 7.45, 8.15, 2.2, 3.4, 5.7, 6.3, 0xc09a3a],
  ],
  rounds: [['F', 7.8, 6, 0.15, -0.4, 11, 0xb3a990]],
  cloths: [['F', 1.6, 8.4, 12.75, 1.6, 0.3, 0xa5673f], ['F', 11.8, 19.8, 9.7, 1.6, 0.35, 0xb27a45], ['F', 11.8, 19.8, 12.75, 1.6, 0.35, 0xa86d3e], ['G', 19.8, 26.4, 12.75, 1.5, 0.4, 0xa5673f]],
  hedges: [['F', 2.2, 7, 2.4, 0.8], ['F', 8.6, 15, 2.4, 0.8], ['F', 17.2, 21.6, 2.4, 0.8]],
  boards: [
    ['F', 0.7, 7.4, 5.45, 6.6, 0.05, 'posidonos-h15 glass'], ['F', 9.1, 16.4, 4.75, 6.6, 0.05, 'posidonos-h15 glass'], ['G', 20.4, 26.4, 4.8, 6.5, 0.05, 'posidonos-h15 glass'], ['G', 11.4, 16.4, 4.8, 6.5, 0.05, 'posidonos-h15 glass'],
    ['F', 0.05, 7.6, 4.55, 5.35, 0.22, 'posidonos-h15 gotso', 0.25], ['F', 10.9, 14.6, 4.05, 5.05, 0.43, 'posidonos-h15 red', 0.3], ['F', 17.3, 21.7, 3.95, 4.95, 0.52, 'posidonos-h15 skafatos', 0.35],
    ['F', 17.65, 21.35, 5.05, 6.6, 0.06, 'posidonos-h15 sea', 0.1], ['P', 0, 2.8, 3.6, 5.1, 0.02, 'posidonos-h15 pylon', 0.2], ['Q', 0, 2.8, 3.6, 5.1, 0.02, 'posidonos-h15 pylon', 0.2], ['F', 5.7, 7.1, 5.2, 6.2, 5.12, 'posidonos-h15 small', 0.1],
  ],
  pictures: { 'posidonos-h15 glass': [420, 106, glass], 'posidonos-h15 gotso': [700, 76, gotso], 'posidonos-h15 red': [370, 100, red], 'posidonos-h15 skafatos': [484, 110, skafatos], 'posidonos-h15 sea': [300, 126, sea], 'posidonos-h15 pylon': [224, 120, pylon], 'posidonos-h15 small': [140, 100, small] },
  glows: [['F', 4, 1.4, 3.2, 3, 2, 1.2], ['F', 12.8, 1.4, 3.4, 3.2, 2, 1.2], ['F', 19.5, 1.4, 2.8, 2.4, 2, 1.2]],
  street: [['clear', 'F', 4, 2.5, 4, 'stuff'], ['clear', 'F', 11, 2.5, 4, 'stuff'], ['clear', 'F', 18.5, 2.5, 4, 'stuff'], ['clear', 'F', 5, 2.5, 5, 'fence'], ['clear', 'F', 16, 2.5, 6, 'fence']],
};

export const PORTRAITS = { '6_51': { 30888: block } };
