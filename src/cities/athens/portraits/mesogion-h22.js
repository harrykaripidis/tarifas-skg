// Μεσογείων 43, the white house between two of blue glass. Measured on Mapillary 2069678586533340, 695643338265317, 1370817563358222 and 322118149870004 (December 2021).
// The lettering of ΕΛ.Γ.Α. noted for this house is not on it in any of them, so it is left out. The photographs disagree by a metre or two on where the front stands: widths are fitted to the wall of the map.
import { BIG, DOOR, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [2678, -1301];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** What is left of a torn-off canopy: raw concrete with the marks of the planks and two dark ribs. */
function concrete(g, w, h) {
  ground(g, w, h, '#857c71'); const r = dice(23);
  for (let k = 0; k < 150; k++) (g.fillStyle = ['rgba(38,32,28,.35)', 'rgba(150,136,120,.3)', 'rgba(96,86,76,.35)'][k % 3]), g.fillRect(w * r() - 30, h * r(), 30 + 110 * r(), 2 + 3 * r());
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, 'rgba(20,16,14,.1)'), f.addColorStop(1, 'rgba(20,16,14,.3)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#2b2521'); for (const x of [0.2, 0.57]) g.fillRect(w * x, 0, 7, h);
  (g.fillStyle = '#a59a8b'), g.fillRect(0, h - 6, w, 6);
}
function dormed(g, w, h) {
  ground(g, w, h, '#eef0f1'); (g.fillStyle = '#2c4a86'), g.beginPath(), g.ellipse(w * 0.13, h * 0.5, w * 0.085, h * 0.32, 0, 0, 7), g.fill();
  (g.strokeStyle = '#eef0f1'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.06, h * 0.6), g.quadraticCurveTo(w * 0.12, h * 0.3, w * 0.2, h * 0.5), g.stroke();
  says(g, 'DORMED', w * 0.61, h * 0.36, w * 0.7, 'plain', h * 0.52, '#27407a', 800), says(g, 'HELLAS', w * 0.61, h * 0.8, w * 0.66, 'plain', h * 0.3, '#8a4a50');
}
function banner(g, w, h) {
  ground(g, w, h, '#dfe6e3'); (g.fillStyle = '#2c4a86'), g.beginPath(), g.ellipse(w / 2, h * 0.1, w * 0.2, h * 0.05, 0, 0, 7), g.fill();
  says(g, 'DORMED', w / 2, h * 0.21, w * 0.8, 'plain', h * 0.09, '#27407a'); (g.fillStyle = '#4f8f86'); for (let k = 0; k < 5; k++) g.fillRect(w * 0.16, h * (0.35 + 0.11 * k), w * (0.68 - 0.13 * (k % 3)), h * 0.045);
}
function cooler(g, w, h) {
  ground(g, w, h, '#d9d6cb'); (g.fillStyle = '#4a4b48'), g.beginPath(), g.arc(w * 0.42, h * 0.5, h * 0.4, 0, 7), g.fill(); (g.strokeStyle = '#a9a89f'), (g.lineWidth = 2);
  for (let k = 1; k < 5; k++) g.beginPath(), g.arc(w * 0.42, h * 0.5, h * 0.09 * k, 0, 7), g.stroke(); (g.fillStyle = '#a7a498'), g.fillRect(w * 0.86, h * 0.1, 3, h * 0.8);
}
const roller = (g, w, h) => { ground(g, w, h, '#8d8274'); (g.fillStyle = '#6a6156'); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 3); (g.fillStyle = '#b5aca0'), g.fillRect(0, 0, w, 7); };
/** The low house at the back, on the yard: apricot between grey frames, louvres above. */
function yard(g, w, h) {
  const m = w / 6.86, Y = (y) => h - y * m; ground(g, w, h, '#c79a6c');
  const box = (a, z, lo, hi, c) => ((g.fillStyle = c), g.fillRect(a * m, Y(hi), (z - a) * m, (hi - lo) * m));
  box(0, 6.86, 2.75, 3.3, '#85878a'), box(0.55, 0.85, 0, 3, '#85878a'), box(3.1, 3.45, 0, 3, '#85878a'), box(5.8, 6.2, 0, 3, '#85878a'), box(6.2, 6.86, 0, 6.2, '#c9c9c5');
  for (const [a, z, lo, hi] of [[0, 0.5, 0, 2.6], [1.1, 2.9, 1.1, 2], [3.9, 5.35, 0, 2.6]]) { box(a, z, lo, hi, '#e4e4e0'); const c = (a + z) / 2; box(a + 0.08, c - 0.04, lo + 0.08, hi - 0.08, '#2b3130'), box(c + 0.04, z - 0.08, lo + 0.08, hi - 0.08, '#343b39'); }
  box(0, 6.2, 3.3, 6.2, '#a99f8e'); for (const a of [0.3, 2.3, 4.3]) { box(a, a + 1.6, 4, 5.5, '#3b3a36'); for (let y = 4.1; y < 5.5; y += 0.22) box(a, a + 1.6, y, y + 0.1, '#cfc8b8'); }
}

const WHITE = 0xf7f6f2, PIER = 0xefece4, FASCIA = 0x8f9387, FRAME = 0xf1f1ed;
const cols = Array.from({ length: 8 }, (_, k) => 1.3 + k * 1.2);
const white = {
  name: 'mesogion-h22 white', at: AT, seed: 32504, levels: 5, gf: 5.5, fh: 3.52, back: 0, first: 9, paint: WHITE, slab: [0.2, 0xd8d6cf],
  ring: [[-10.5, -2.2, 2], [-5.4, -6.7, 0], [-0.7, -1.8, 2], [0.4, -0.2, 2], [3.7, -3.1, 0], [18, 12.9, 1], [10, 20.9, 0]],
  frames: { Y: { wall: 0 }, P: { wall: 2 }, Q: { wall: 3 }, F: { wall: 5 }, A: { wall: 5, from: [0, -3.5], to: [11.3, -3.5] }, L: { wall: 5, from: [0, 0], to: [0, -3.5] }, R: { wall: 5, from: [11.3, -3.5], to: [11.3, 0] } },
  storeys: { 0: [[6.86, 'blind']], 2: [[1.98, 'blind']], 3: [[4.32, 'blind']], 5: [[11.31, 'blind']] },
  worn: { F: 0.05 },
  plain: [['Y', 0, null, -0.8, 5.5, 0, 0xc79a6c], ['P', 0, null, -0.8, 5.5, 0, WHITE], ['Q', 0, null, -0.8, 5.5, 0, WHITE], ['A', 0, 1.1, -0.8, 5.5, 0, 0xcfcab6], ['A', 1.1, 7.3, -0.8, 5.5, 0, FASCIA], ['A', 7.3, null, -0.8, 5.5, 0, 0xc6b8a0], ['L', 0, null, -0.8, 5.5, 0, 0xcfcab6], ['R', 0, null, -0.8, 5.5, 0, 0xcfc8ba]],
  panes: [
    ...[[8.7, 9.85], [9.97, 11.5], [11.8, 13.1], [13.22, 14.6]].map(([a, z], k) => ['F', 1.3, 9.7, a, z, 0.04, BIG, OFFICE, 7, k < 2 ? 1 : 2]),
    ['A', 1.25, 2.95, 0.1, 2.75, 0.05, BIG, SMALL], ['A', 3.05, 4.9, 0, 2.25, 0.05, DOOR], ['A', 5, 7.2, 0.1, 2.75, 0.05, BIG, SMALL, 2],
  ],
  boxes: [
    ['F', 0, 0.7, -0.8, 5.5, -1.3, 0, PIER], ['F', 9.6, 11.3, -0.8, 5.5, -1.1, 0, PIER], ['F', 0.7, 9.6, 5.2, 5.5, -0.35, 0, 0xc9bfb0], ['F', 0.7, 9.6, 5.5, 5.66, 0, 0.12, 0xa89a88],
    // the wall of the neighbour reaches a little into the arcade: these two stand before it
    ['F', 0, 0.3, -0.8, 5.46, -3.5, -1.3, 0xd8d3c2], ['F', 11, 11.3, -0.8, 5.46, -3.5, -1.1, 0xd8d3c2],
    ['F', 0.6, 9.3, 7.55, 7.7, 0, 0.95, 0xcfcabf],
    ...cols.map((u) => ['F', u - 0.07, u + 0.07, 8.62, 14.68, 0.02, 0.12, FRAME]), ...[[8.55, 8.72], [9.84, 9.98], [11.48, 11.82], [13.09, 13.23], [14.58, 14.72]].map(([a, z]) => ['F', 1.2, 9.8, a, z, 0.02, 0.14, FRAME]),
    ['F', 1, 10, 14.72, 14.9, 0, 0.2, 0xb9b8b2], ['F', 1, 1.2, 8.55, 14.72, 0, 0.2, 0xb9b8b2], ['F', 0, 0.14, 5.5, 19.5, 0, 0.05, 0x5d6b68],
    ['F', 0, 11.3, 19.5, 19.66, 0, 0.08, 0x8d6a5f],
    ['A', 1.05, 1.22, -0.2, 5.4, 0, 0.12, 0xd8d5cc], ['A', 7.25, 7.75, -0.8, 5.5, 0, 0.14, 0xc9b9a0], ...[2.95, 4.9].map((u) => ['A', u, u + 0.1, 0, 5.3, 0, 0.1, 0xe5e5e0]),
    ...[1.5, 2.8, 4.1, 5.4].map((u) => ['A', u, u + 1, 3.5, 4.3, 0, 0.36, 0xd3d0c5]),
  ],
  floors: [['F', [[0, 0], [11.3, 0], [11.3, -3.5], [0, -3.5]], 5.46, false, 0xd3ccbe]],
  rails: [['Y', 0, 6.2, 3.35, 1, 0.5, 'bars', 0xb9bab8]],
  boards: [
    ['F', 0.7, 9.2, 5.68, 7.55, 0.06, 'concrete', 0, -0.85],
    ['A', 2.95, 5, 2.3, 2.8, 0.16, 'dormed', 0.2], ['A', 1.75, 2.45, 0.3, 2, 0.09, 'banner', 0.08], ['A', 6.25, 7.05, 0.2, 1.6, 0.09, 'banner', 0.08], ['A', 7.8, 10.98, 0, 3.3, 0.06, 'roller'],
    ...[1.5, 2.8, 4.1, 5.4].map((u) => ['A', u, u + 1, 3.5, 4.3, 0.38, 'cooler']), ['F', 0.1, 0.6, 1.9, 2.2, 0.03, 'number'], ['Y', 0.02, 6.84, 0, 6.2, 0.05, 'yard'],
  ],
  pictures: { concrete: [700, 155, concrete], dormed: [260, 64, dormed], banner: [80, 170, banner], roller: [240, 230, roller], cooler: [100, 80, cooler], number: plate(60, 36, '#dedbd2', [['43', 0.52, 'plain', 30, '#3c8fa6']]), yard: [480, 434, yard] },
  street: [['clear', 'F', 6.4, 4.8, 1.5, 'tree'], ...[0.6, 3.4, 6.2, 9].map((u) => ['bollard', 'F', u, 4.8])],
  glows: [['A', 4, 1.3, 3.2, 2.6, 1.6, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '28_21': { 32504: white } };
