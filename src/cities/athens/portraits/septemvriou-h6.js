// 3ης Σεπτεμβρίου with Βερανζέρου: the house of the bakery ΑΠΟΛΛΩΝΙΟΝ. Measured on Mapillary 1274648581363830, 735240219169903, 1914096976164666 and 1606144450720799 (December 2025).
// The photos lie some metres off the map: the five bays on Βερανζέρου are stretched to the length that the map gives the wall.
import { BAKERY, BIG, CAFE, CLOTHES, OFFICE, SHOP, WINDOW, ground, says } from './draw.js';

const AT = [-580, -1116];
const BEIGE = 0xb8aa92, LIGHT = 0xcbbfa9, GREEN = 0x12332b, SLATE = 0x4a5658, CREAM = 0xd9cdb8;
const GF = 7.7, FH = 2.8, FLOORS = [0, 1, 2, 3, 4, 5, 6, 7];

/** The oval badge, on whatever colour lies behind it. */
const badge = (back, oval, ribbon, rx = 0.3) => (g, w, h) => {
  ground(g, w, h, back);
  (g.fillStyle = '#8a6a1c'), g.beginPath(), g.ellipse(w / 2, h / 2, w * (rx + 0.015), h * 0.48, 0, 0, 7), g.fill();
  (g.fillStyle = oval), g.beginPath(), g.ellipse(w / 2, h / 2, w * (rx - 0.01), h * 0.45, 0, 0, 7), g.fill();
  says(g, 'BAKERY', w / 2, h * 0.2, w * 0.36, 'plain', h * 0.13, '#5a3a12'), says(g, 'PATISSERIE', w / 2, h * 0.8, w * 0.38, 'plain', h * 0.12, '#5a3a12');
  (g.fillStyle = ribbon), g.fillRect(w * 0.04, h * 0.36, w * 0.92, h * 0.28);
  says(g, 'ΑΠΟΛΛΩΝΙΟΝ', w / 2, h * 0.51, w * 0.86, 'slab', h * 0.21, '#f6e3b0');
};
function stripes(g, w, h) {
  const n = 20, b = w / n; for (let k = 0; k < n; k++) (g.fillStyle = ['#c27a1c', '#9c2a18', '#c27a1c', '#0c3f2d'][k % 4]), g.fillRect(k * b, 0, b + 1, h);
  // The lower half of the cloth is worn pale.
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const f = g.createLinearGradient(0, h * 0.35, 0, h * 0.9); f.addColorStop(0, 'rgba(205,190,165,0)'), f.addColorStop(1, 'rgba(190,165,130,.16)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(215,200,175,.45)'); for (let k = 0; k < 130; k++) g.fillRect(w * r(), h * (0.5 + 0.4 * r()), 2 + 4 * r(), 2 + 3 * r());
  (g.fillStyle = '#b87a1f'), g.fillRect(0, h * 0.93, w, h * 0.07);
}
function gold(g, w, h) {
  ground(g, w, h, '#17241f'); says(g, 'ψωμί', w * 0.1, h * 0.28, w * 0.15, 'slab', h * 0.36, '#d9a02c'), says(g, 'γλυκό', w * 0.1, h * 0.7, w * 0.15, 'slab', h * 0.36, '#d9a02c');
  says(g, 'ΑΠΟΛΛΩΝΙΟΝ', w * 0.6, h * 0.52, w * 0.74, 'slab', h * 0.78, '#8a5a12'), says(g, 'ΑΠΟΛΛΩΝΙΟΝ', w * 0.597, h * 0.5, w * 0.74, 'slab', h * 0.78, '#e3ab34');
}
function louvres(g, w, h) { ground(g, w, h, '#24221f'); (g.fillStyle = '#8b867c'); for (let k = 0; k < 11; k++) g.fillRect(0, (h * (k + 0.3)) / 11, w, h * 0.035); g.fillRect(w * 0.49, 0, w * 0.02, h); }

const bays = [[0.4, 4.4], [5, 8.6], [9.2, 14.2], [14.7, 18.3], [18.8, 22.3]];
const across = [1.9, 5.5, 9.2, 12.9, 16.6, 20.3], along = [1.7, 5.4, 9.1, 12.8, 16.5];
const office = [...across.map((u) => ['N', u]), ...along.map((u) => ['E', u]), ['K', 1.5], ['L', 2]];
const ends = [['N', 22.74], ['K', 3.01], ['L', 3.99], ['E', 18.69]];

const bakery = {
  name: 'septemvriou-h6 apollonion', at: AT, seed: 8976, levels: 9, gf: GF, fh: FH, back: 0, first: 1, sun: false, paint: BEIGE, slab: [0.2, LIGHT],
  ring: [[-22.6, -5.8, 1], [-0.3, -1.3, 1], [-0.8, 1.6, 1], [3.1, 2.4, 1], [-0.4, 20.7, 0], [-12.7, 18.4, 2], [-10.7, 7.6, 2], [-14.8, 6.9, 2], [-15.4, 10, 0], [-25.2, 8.2, 2]],
  frames: { N: { wall: 0 }, K: { wall: 1 }, L: { wall: 2 }, E: { wall: 3 }, west: { wall: 0, from: [0.2, 1.75], to: [0.2, 0.25] }, east: { wall: 0, from: [0.1, 0.25], to: [0.1, 1.75] } },
  storeys: { 0: [[22.74, 'blind']], 1: [[3.01, 'blind']], 2: [[3.99, 'blind']], 3: [[18.69, 'blind']] },
  plain: [['N', 0, null, -0.8, GF, 0, GREEN], ['K', 0, null, -0.8, GF, 0, GREEN], ['L', 0, null, -0.8, GF, 0, GREEN], ['E', 0, 5.7, -0.8, GF, 0, 0x8d8371], ['E', 5.7, null, -0.8, GF, 0, GREEN]],
  panes: [
    ...bays.flatMap(([a, z], k) => [['N', a, z, 0.45, 3.5, 0.04, BIG, k % 2 ? BAKERY : CAFE, 3], ['N', a + 0.15, z - 0.15, 5.4, 7, 0.04, BIG, OFFICE, 4, 1]]),
    ['K', 0.4, 2.7, 0.1, 3.6, 0.04, BIG, CAFE, 2], ['L', 0.4, 3.6, 0.1, 3.6, 0.04, BIG, BAKERY, 2], ['K', 0.4, 2.7, 5.4, 7, 0.04, BIG, OFFICE, 2, 1], ['L', 0.4, 3.6, 5.4, 7, 0.04, BIG, OFFICE, 3, 1],
    ['E', 0.95, 5.4, 0.1, 3.85, 0.04, SHOP, CLOTHES, 2], ['E', 6.5, 10.9, 1.1, 2.75, 0.04, BIG, BAKERY],
    ['E', 12, 13.9, 0.05, 3.65, 0.04, BIG, BAKERY], ['E', 14, 15.8, 0.05, 3.65, 0.04, BIG, BAKERY, 2], ['E', 15.9, 18.4, 0.05, 3.65, 0.04, BIG, BAKERY],
    ['E', 6.4, 11.4, 5.5, 7, 0.04, BIG, OFFICE, 4, 1], ['E', 12.2, 18.2, 5.5, 7, 0.04, BIG, OFFICE, 5, 1],
    ...FLOORS.flatMap((k) => office.map(([f, u]) => [f, u - 0.8, u + 0.8, GF + FH * k + 0.66, GF + FH * k + 2.45, 0.04, WINDOW, 0, 1, k + 1])),
  ],
  boxes: [
    ...[[0, 0.4], [4.4, 5], [8.6, 9.2], [14.2, 14.7], [18.3, 18.8], [22.3, 22.74]].map(([a, z]) => ['N', a, z, -0.8, 4.5, 0, 0.16, SLATE]),
    ...bays.flatMap(([a, z]) => [['N', a, z, 3.5, 4.5, 0, 0.08, CREAM], ['N', a, z, -0.8, 0.45, 0, 0.1, 0x26332f]]),
    ['E', 0, 0.85, -0.8, 4.4, 0, 0.1, 0x2f3533], ['E', 0.85, 5.7, 3.9, 4.45, 0, 0.6, 0xd6d1c6], ['E', 5.7, 6.45, -0.8, 4.5, 0, 0.1, 0x2b3a35], ['E', 10.95, 11.95, -0.8, 4.5, 0, 0.1, 0x2b3a35],
    ['E', 6.45, 10.95, -0.8, 1.1, 0, 0.08, 0x2b3a35], ['E', 6.45, 10.95, 2.75, 3.85, 0, 0.07, 0x9db0a4], ['E', 6.4, 11.4, 5.12, 5.45, 0, 0.05, 0xd5d3d6], ['E', 12.2, 18.2, 5.12, 5.45, 0, 0.05, 0xd5d3d6],
    // The office floors: between two plain strips at the ends the parapets stand out from the wall.
    ...ends.flatMap(([f, z]) => [[f, 0, z, GF - 0.25, GF + 0.02, 0, 0.45, LIGHT], [f, 0, z, GF + 8 * FH - 0.05, GF + 8 * FH + 0.3, 0, 1.1, LIGHT], ...FLOORS.slice(1).map((k) => [f, f === 'N' || f === 'E' ? 0.9 : 0, f === 'N' || f === 'E' ? z - 0.9 : z, GF + FH * k - 0.3, GF + FH * k + 0.65, 0, 0.16, LIGHT])]),
    ...FLOORS.slice(1).flatMap((k) => office.map(([f, u]) => [f, u - 0.3, u + 0.3, GF + FH * k + 0.1, GF + FH * k + 0.36, 0.16, 0.18, 0x3f352c])),
    ...[['N', 10.2], ['N', 17.4], ['N', 20.9], ['E', 6.2], ['E', 9.9]].map(([f, u]) => [f, u - 0.4, u + 0.4, GF + 0.1, GF + 0.7, 0.05, 0.4, 0xd2cfc6]),
    ['N', 0.12, 0.18, 4.15, 4.25, 0, 1.75, 0x2b2b29],
  ],
  cloths: bays.map(([a, z]) => ['N', a - 0.1, z + 0.1, 3.6, 1.2, 1.1, 0xc98a2a]),
  hedges: bays.slice(1).map(([a, z]) => ['N', a + 0.2, z - 0.2, 0.5, 0.7]),
  boards: [
    ...bays.flatMap(([a, z]) => [['N', a - 0.1, z + 0.1, 2.52, 3.58, 0, 'stripes', 0, 'cloth'], ['N', (a + z) / 2 - 0.65, (a + z) / 2 + 0.65, 3.66, 4.44, 0.1, 'badge']]),
    ['west', 0.15, 1.35, 3.3, 4.35, 0, 'round', 0.5], ['east', 0.15, 1.35, 3.3, 4.35, 0, 'round', 0.5],
    ['E', 12, 18.5, 3.75, 4.5, 0.12, 'gold', 0.4], ['E', 0.9, 5.65, 4.5, 7, 0.05, 'louvres'],
  ],
  pictures: { stripes: [400, 110, stripes], badge: [170, 102, badge('#d9cdb8', '#d8b23a', '#7c2a20')], round: [168, 147, badge('#c9301f', '#f0b322', '#c9301f', 0.47)], gold: [660, 76, gold], louvres: [300, 158, louvres] },
  glows: [['N', 6.8, 1.4, 3, 2.6, 2, 1.2], ['N', 16.5, 1.4, 3, 2.6, 2, 1.2], ['E', 15.2, 1.4, 3.4, 2.8, 2, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_22': { 8976: bakery } };
