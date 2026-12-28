// GROUP FASHION on Ιερά Οδός. Measured on Mapillary 118967180564228 and 1091346274761445 (February 2022), with 1026120041347955, 121617283607840 and 1024127504846001 for the sides and the roof.
// Two photographs from different places put the front 0.8 m behind the line of the map, and show three storeys under the sign, not the map's six.
import { ground, says } from './draw.js';

const AT = [-2179, -648];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const VIOLET = '#3a3166', LILAC = '#8d80b8', INK = '#1d1b22';
const slats = (g, w, h, col, dark) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 2; y < h; y += 8) g.fillRect(0, y, w, 2); };
/** Fat strokes that look like letters from the cab and are none: tags are not to be read. */
const strokes = (g, r, x, y, a, b, fill, edge, thick) => {
  const p = [[0, 0], [1, 0.05], [0.9, 0.5], [0.1, 0.45], [0.05, 1], [0.95, 0.95], [0.5, 0.2], [0.5, 0.9]].sort(() => r() - 0.5).slice(0, 5);
  g.lineJoin = 'round', g.lineCap = 'round', g.beginPath(), p.forEach(([u, v], k) => g[k ? 'lineTo' : 'moveTo'](x + a * u, y + b * v));
  (g.strokeStyle = edge), (g.lineWidth = thick * 1.6), g.stroke(), (g.strokeStyle = fill), (g.lineWidth = thick), g.stroke();
};
const ribs = (g, w, h) => { (g.fillStyle = 'rgba(20,20,25,.22)'); for (let y = 2; y < h; y += 8) g.fillRect(0, y, w, 2); };
function black(g, w, h) {
  slats(g, w, h, '#b9bab8', '#8f908f'), (g.fillStyle = '#19191b'), g.fillRect(0, h * 0.12, w, h * 0.88); const r = dice(11);
  (g.fillStyle = '#c9cac8');
  for (let k = 0; k < 5; k++) { const x = w * (0.04 + 0.185 * k), a = w * 0.155, t = a * 0.3; g.fillRect(x, h * 0.2, t, h * 0.7), g.fillRect(x + a - t, h * (k % 2 ? 0.2 : 0.5), t, h * (k % 2 ? 0.7 : 0.4)), g.fillRect(x, h * (k % 3 ? 0.2 : 0.47), a, h * 0.15), k % 2 || g.fillRect(x, h * 0.76, a, h * 0.14); }
  (g.strokeStyle = '#b3323c'), (g.lineWidth = 1.5), g.beginPath(); for (let k = 0; k < 26; k++) { const x = w * r(), y = h * (0.2 + 0.7 * r()); g.moveTo(x, y), g.lineTo(x + 22 * (r() - 0.5), y + 34 * r()); } g.stroke(); ribs(g, w, h);
}
function maze(g, w, h) {
  slats(g, w, h, '#b7bab7', '#90938f'); const r = dice(23), cols = ['#2f3468', '#d5563c', '#3f7f6b', '#a9b7b4', '#2f3468', '#b03a40'];
  for (let k = 0; k < 40; k++) { const x = w * (0.03 + 0.86 * r()), y = h * (0.14 + 0.7 * r()), a = 18 + 22 * r(); (g.strokeStyle = cols[k % 6]), (g.lineWidth = 7), g.strokeRect(x, y, a, a), g.fillStyle = cols[(k + 2) % 6], g.fillRect(x + a * 0.35, y + a * 0.35, a * 0.4, a * 0.4); }
  (g.strokeStyle = '#26284d'), (g.lineWidth = 5), g.strokeRect(w * 0.02, h * 0.12, w * 0.95, h * 0.84), ribs(g, w, h);
}
function mustard(g, w, h) {
  slats(g, w, h, '#b4b5ae', '#8b8c86'), (g.fillStyle = '#b3a13c'), g.beginPath(), g.ellipse(w * 0.5, h * 0.52, w * 0.49, h * 0.4, 0, 0, 7), g.fill(); const r = dice(5);
  strokes(g, r, w * 0.12, h * 0.25, w * 0.3, h * 0.48, '#7a2c2a', '#d6c85c', 22), (g.strokeStyle = '#7a2c2a'), (g.lineWidth = 24), g.beginPath(), g.arc(w * 0.68, h * 0.48, w * 0.17, 0, 7), g.stroke(), ribs(g, w, h);
}
function red(g, w, h) {
  slats(g, w, h, '#c3c3bf', '#989894'); const r = dice(31);
  for (let k = 0; k < 7; k++) strokes(g, r, w * (0.05 + 0.08 * k), h * (0.06 + 0.05 * (k % 3)), 16, 20, '#2b2a2c', '#2b2a2c', 2);
  strokes(g, r, w * 0.08, h * 0.42, w * 0.26, h * 0.46, '#8c3029', '#251c20', 25), strokes(g, r, w * 0.62, h * 0.42, w * 0.28, h * 0.46, '#8c3029', '#251c20', 25), strokes(g, r, w * 0.4, h * 0.3, w * 0.16, h * 0.6, '#3a83a8', '#251c20', 25), ribs(g, w, h);
}
/** n pairs of panes, each parted across: violet film, and blinds behind the ones on the right. */
const glass = (n, blinds) => (g, w, h) => {
  ground(g, w, h, '#dfe0e2'); const a = w / n;
  for (let k = 0; k < n; k++) for (const [y, b] of [[0.04, 0.46], [0.54, 0.42]]) {
    const x = k * a + (k % 2 ? 3 : 7), z = a - 10, f = g.createLinearGradient(x, h * y, x + z, h * (y + b));
    f.addColorStop(0, blinds ? '#2c2a33' : '#2b2742'), f.addColorStop(1, blinds ? '#17161b' : '#181624'), (g.fillStyle = f), g.fillRect(x, h * y, z, h * b);
    if (blinds) { (g.fillStyle = 'rgba(160,160,165,.16)'); for (let i = 4; i < z; i += 7) g.fillRect(x + i, h * y, 3, h * b); }
  }
};
function maretti(g, w, h) {
  ground(g, w, h, INK), (g.fillStyle = VIOLET), g.fillRect(0, 0, w, h * 0.5);
  (g.strokeStyle = '#eceaf2'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.465, h * 0.42), g.quadraticCurveTo(w * 0.45, h * 0.14, w * 0.51, h * 0.08), g.quadraticCurveTo(w * 0.56, h * 0.2, w * 0.545, h * 0.42), g.closePath(), g.stroke();
  (g.lineWidth = 3), g.beginPath(); for (const y of [0.22, 0.3, 0.37]) g.moveTo(w * 0.47, h * (y + 0.03)), g.quadraticCurveTo(w * 0.51, h * (y - 0.06), w * 0.545, h * (y + 0.03)); g.stroke();
  says(g, 'BENETO MARETTI', w * 0.5, h * 0.71, w * 0.66, 'plain', h * 0.155, '#f1eff2'), says(g, 'M I L A N O', w * 0.5, h * 0.87, w * 0.26, 'plain', h * 0.065, '#d8d6dc');
}
const fashion = (g, w, h) => { ground(g, w, h, VIOLET), says(g, 'GROUP FASHION', w * 0.5, h * 0.53, w * 0.86, 'plain', h * 0.72, '#f0eef4', 800); };
function blue(g, w, h) { ground(g, w, h, LILAC), says(g, 'BL', w * 0.44, h * 0.5, w * 0.2, 'plain', h * 0.82, '#1f1b30', 800), says(g, 'RED', w * 0.6, h * 0.3, w * 0.15, 'plain', h * 0.36, '#c2344b', 800), says(g, 'UE', w * 0.6, h * 0.68, w * 0.15, 'plain', h * 0.42, '#1f1b30', 800); }
function chocolate(g, w, h) { ground(g, w, h, LILAC), says(g, 'CHOCOLATE', w * 0.5, h * 0.42, w * 0.84, 'plain', h * 0.4, '#f1eef6', 500), (g.fillStyle = '#d6cf3e'), g.beginPath(), g.arc(w * 0.5, h * 0.42, h * 0.15, 0, 7), g.fill(), says(g, 'JEANS', w * 0.5, h * 0.76, w * 0.2, 'plain', h * 0.17, '#e6dc6a'); }
/** The painted side wall over the empty plot; the street is at its right end. */
function mural(g, w, h) {
  ground(g, w, h, '#b7a186'); const r = dice(77);
  for (let k = 0; k < 40; k++) (g.fillStyle = `rgba(${k % 2 ? '120,95,75' : '205,188,162'},.13)`), g.fillRect(w * r(), h * r() * 0.7, 20 + 70 * r(), 20 + 90 * r());
  // a face in black at the corner, as patches of light and shadow
  (g.fillStyle = '#3a3230'); for (let k = 0; k < 230; k++) { const y = r(), x = 0.905 + 0.14 * (r() - 0.5) * (1.15 - 0.5 * y); g.beginPath(), g.ellipse(w * x, h * (0.1 + 0.76 * y), 2 + 7 * r(), 2 + 9 * r(), r() * 3, 0, 7), g.fill(); }
  (g.fillStyle = '#bda88d'); for (const [x, y, a, b] of [[0.875, 0.34, 11, 6], [0.93, 0.34, 11, 6], [0.905, 0.48, 7, 18], [0.9, 0.63, 17, 5]]) g.beginPath(), g.ellipse(w * x, h * y, a, b, 0, 0, 7), g.fill();
  for (let k = 0; k < 17; k++) strokes(g, r, w * (0.33 + 0.028 * k), h * 0.22, 9, 20, '#8a6f60', '#8a6f60', 2.5);
  (g.fillStyle = '#cbbda6'), g.fillRect(w * 0.38, h * 0.38, w * 0.44, h * 0.38); for (let k = 0; k < 6; k++) strokes(g, r, w * (0.4 + 0.07 * k), h * 0.43, w * 0.045, h * 0.27, '#eee9df', '#40343a', 9);
  (g.fillStyle = '#a33b34'), g.beginPath(), g.ellipse(w * 0.23, h * 0.38, 15, 30, 0.2, 0, 7), g.fill(), (g.fillStyle = '#3d4a6a'), g.beginPath(), g.ellipse(w * 0.21, h * 0.5, 20, 15, 0, 0, 7), g.fill();
  for (let k = 0; k < 7; k++) strokes(g, r, w * (0.02 + 0.05 * k), h * (0.58 + 0.16 * (k % 2)), w * 0.035, h * 0.13, k % 3 ? '#e9e4da' : '#b8574a', '#37302f', 7);
}

const WHITE = 0xd3d5d9, STEEL = 0xaab1bd, SAND = 0xcdb9a0, DARK = 0x1d1b22, PURPLE = 0x3a3166;
const bays = [[1.05, 7.35, 'four'], [7.9, 11.45, 'two'], [11.95, 17.65, 'blinds']];
const group = {
  name: 'iera-odos-h10 group fashion', at: AT, seed: 5482, levels: 3, gf: 3.7, fh: 3.05, back: 0, first: 9, paint: WHITE, slab: [0.2, 0xb9bbbf],
  ring: [[-9.2, -3.85, 1], [7.5, 4.75, 2], [-12.9, 44, 0], [-29.5, 35.4, 2], [-13.7, 5.4, 0]],
  frames: { N: { wall: 0 }, L: { wall: 1 }, B: { wall: 3 }, R: { wall: 4 } },
  storeys: { 0: [[18.78, 'blind']], 1: [[44.2, 'blind', { tint: SAND }]], 3: [[33.91, 'blind', { tint: SAND }]], 4: [[10.3, 'blind', { tint: SAND }]] },
  plain: [['N', 0, null, -0.8, 3.7, 0, 0xb4b7bd], ['L', 0, null, -0.8, 3.7, 0, SAND], ['B', 0, null, -0.8, 3.7, 0, SAND], ['R', 0, null, -0.8, 3.7, 0, SAND]],
  worn: { L: 0.5, R: 0.4, B: 0.5 },
  rounds: [0.8, 7.62, 11.7, 17.92].map((u) => ['N', u, 0, 0.28, -0.4, 9.75, STEEL]),
  boxes: [
    ['N', 0.55, 18.45, 2.85, 3.7, 0, 0.36, DARK], ['N', 7.25, 12.05, 2.83, 4.62, 0.02, 0.42, PURPLE],
    ['N', 1.1, 7.3, 2.55, 2.83, 0, 0.2, 0xc6c8c9], ['N', 7.95, 11.4, 2.55, 2.83, 0, 0.2, 0xc6c8c9], ['N', 12, 17.6, 2.55, 2.83, 0, 0.2, 0xc6c8c9], ['N', 14.86, 14.98, -0.8, 2.55, 0, 0.12, STEEL],
    ['N', 0.15, 18.76, 9.72, 11.15, 0.12, 0.38, PURPLE], ['R', 0, 10.2, 9.72, 11.15, 0.03, 0.28, PURPLE],
    ['N', 0.05, 5, 9.8, 12.5, -8.5, -0.15, SAND], ['N', -0.2, 5.3, 12.5, 12.7, -8.8, 0.1, 0x3b3735],
  ],
  boards: [
    ['N', 1.1, 7.3, 0, 2.55, 0.06, 'black'], ['N', 7.95, 11.4, 0, 2.55, 0.06, 'maze'], ['N', 12, 14.86, 0, 2.55, 0.06, 'mustard'], ['N', 14.98, 17.6, 0, 2.55, 0.06, 'red'],
    ...bays.flatMap(([a, z, name]) => [['N', a, z, 3.72, 5.75, 0.05, name], ['N', a, z, 6.5, 8.8, 0.05, name]]),
    ['N', 7.25, 12.05, 2.83, 4.62, 0.45, 'maretti', 0.15],
    ['N', 0.15, 4.1, 9.72, 11.15, 0.41, 'blue', 0.1], ['N', 4.1, 15, 9.72, 11.15, 0.41, 'fashion', 0.15], ['N', 15, 18.76, 9.72, 11.15, 0.41, 'chocolate', 0.1], ['R', 0, 10.2, 9.72, 11.15, 0.31, 'fashion', 0.15],
    ['L', 26.1, 44.1, 0, 9.7, 0.04, 'mural'],
  ],
  pictures: {
    black: [600, 250, black], maze: [345, 255, maze], mustard: [286, 255, mustard], red: [262, 255, red], four: [380, 130, glass(4, false)], two: [214, 130, glass(2, false)], blinds: [342, 130, glass(4, true)],
    maretti: [480, 179, maretti], blue: [240, 87, blue], fashion: [680, 89, fashion], chocolate: [228, 87, chocolate], mural: [690, 330, mural],
  },
  street: [['clear', 'N', 17.4, 6.7, 2, 'tree'], ['mulberry', 'N', -1.6, 0.9, 0.7], ['bush', 'N', -0.7, 0.6, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '9_24': { 5482: group } };
