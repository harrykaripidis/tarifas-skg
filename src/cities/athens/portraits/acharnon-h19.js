// Αχαρνών, the office block with the car showroom under it (16_6/9122). Measured on Mapillary 1042893136322861, 155698430288075, 536010988187207, 551922313099197 and 120564610558609 (February 2022).
// These photos lie about 4.7 m too far from the avenue: the café next door, flush with this house, is off by as much. So the house keeps the outline of the map, and widths are stretched to it.
import { BIG, DOOR, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-405, -5157];
const MAUVE = 0x95827c, DARK = 0x6f5b58, CONCRETE = 0xc6bfae, YELLOW = 0xe2dab0, WHITE = 0xe4e2de;
const GF = 7, FH = 3.25, ROOF = GF + 4 * FH;

const shield = (g, x, y, r, line, fill) => {
  g.beginPath(), g.moveTo(x - r, y - r), g.quadraticCurveTo(x, y - r * 0.65, x + r, y - r), g.lineTo(x + r, y), g.quadraticCurveTo(x + r * 0.9, y + r * 0.8, x, y + r * 1.25), g.quadraticCurveTo(x - r * 0.9, y + r * 0.8, x - r, y), g.closePath();
  (g.fillStyle = fill), g.fill(), (g.strokeStyle = line), (g.lineWidth = r * 0.16), g.stroke();
};
/** Small print that nobody can read on the photos. */
const strokes = (g, x, y, w, rows, step, col) => { g.fillStyle = col; for (let k = 0; k < rows; k++) for (let a = 0; a < w * (k % 2 ? 0.8 : 1); a += step * 2.2) g.fillRect(x + a, y + k * step, step * 1.7, step * 0.45); };

function tower(g, w, h) {
  ground(g, w, h, '#e6e3e6'), (g.strokeStyle = '#d58fa6'), (g.lineWidth = 4), g.strokeRect(9, 9, w - 18, h - 18);
  shield(g, w / 2, h * 0.115, w * 0.24, '#a9abb8', '#cfd0da');
  [...'ΟΡΟΣΗΜΟ'].forEach((c, k) => says(g, c, w / 2, h * (0.245 + 0.093 * k), w * 0.5, 'plain', h * 0.088, '#8f98ba', 800));
  says(g, 'Και οι επιτυχίες', w / 2, h * 0.905, w * 0.8, 'brush', w * 0.14, '#c2517c'), says(g, 'συνεχίζονται...', w / 2, h * 0.945, w * 0.76, 'brush', w * 0.14, '#c2517c');
}
function therapy(g, w, h) {
  ground(g, w, h, '#dfdcd4'), (g.font = `700 ${h * 0.13}px sans-serif`), (g.fillStyle = '#4b4a4c'), (g.textAlign = 'left'), (g.textBaseline = 'middle');
  ['• ΛΟΓΟΘΕΡΑΠΕΙΑ', '• ΕΡΓΟΘΕΡΑΠΕΙΑ', '• ΕΙΔΙΚΗ', '   ΔΙΑΠΑΙΔΑΓΩΓΗΣΗ', '• ΣΥΜΒΟΥΛΕΥΤΙΚΗ'].forEach((t, k) => g.fillText(t, w * 0.02, h * (0.14 + 0.18 * k), w * 0.2));
  strokes(g, w * 0.3, h * 0.3, w * 0.3, 2, h * 0.2, '#b9b9c6'), strokes(g, w * 0.24, h * 0.82, w * 0.5, 1, h * 0.12, '#9a99a0'), strokes(g, w * 0.82, h * 0.14, w * 0.15, 5, h * 0.17, '#77757a');
}
function school(g, w, h) {
  ground(g, w, h, '#dedad8'), shield(g, w * 0.1, h * 0.46, h * 0.29, '#9a9cab', '#c3c6d4');
  [...'ΟΡΟΣΗΜΟ'].forEach((c, k) => says(g, c, w * (0.22 + 0.105 * k), h * 0.45, w * 0.09, 'plain', h * 0.62, '#a3aac6', 800)), strokes(g, w * 0.66, h * 0.86, w * 0.3, 1, h * 0.12, '#8c8b94');
}
function banner(g, w, h) {
  ground(g, w, h, '#e2dfdf'), (g.fillStyle = '#2d2a2e');
  for (const x of [0.06, 0.13, 0.87, 0.94]) g.beginPath(), g.ellipse(w * x, h * 0.55, w * 0.018, h * 0.33, x < 0.5 ? 0.2 : -0.2, 0, 7), g.fill();
  for (let k = 0; k < 9; k++) g.beginPath(), g.arc(w * (0.2 + 0.075 * k), h * 0.12, h * 0.09, 0, 7), g.fill();
  (g.fillStyle = '#ece8e8'), g.fillRect(w * 0.19, h * 0.2, w * 0.62, h * 0.62);
  says(g, 'Εγγύηση', w * 0.38, h * 0.38, w * 0.34, 'brush', h * 0.34, '#c25a86'), says(g, 'Επιτυχίας', w * 0.6, h * 0.64, w * 0.36, 'brush', h * 0.34, '#c25a86'), strokes(g, w * 0.22, h * 0.9, w * 0.5, 1, h * 0.1, '#8d8a90');
}
/** The showroom behind its dark glass; at: [notice, pillar], as parts of the width. */
const cars = (n, bars, at) => (g, w, h) => {
  // kept near black: the game lights a board more than the photos light this glass
  const f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, '#15181a'), f.addColorStop(0.5, '#25292a'), f.addColorStop(1, '#0d0e0f'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (const x of at[1]) (g.fillStyle = '#4a4843'), g.fillRect(w * x, 0, h * 0.09, h);
  for (let k = 0; k < n; k++) {
    const a = w / n, x = a * k + a * 0.05, b = a * 0.9, y = h * 0.94, c = b * 0.13, X = (q) => x + b * q, paint = ['#4a1013', '#1d2024', '#4d5153', '#1f2f40'][k % 4];
    const l = g.createLinearGradient(0, y - c * 2.4, 0, y); l.addColorStop(0, paint), l.addColorStop(0.45, paint), l.addColorStop(1, '#0b0c0d');
    (g.fillStyle = l), g.beginPath(), g.moveTo(X(0.01), y - c * 0.2), g.quadraticCurveTo(X(0), y - c * 1.1, X(0.1), y - c * 1.25), g.quadraticCurveTo(X(0.2), y - c * 1.35, X(0.27), y - c * 1.45), g.bezierCurveTo(X(0.38), y - c * 2.5, X(0.66), y - c * 2.5, X(0.8), y - c * 1.5), g.quadraticCurveTo(X(0.98), y - c * 1.4, X(0.99), y - c * 0.9), g.lineTo(X(0.99), y - c * 0.2), g.fill();
    (g.fillStyle = '#0a0c0e'), g.beginPath(), g.moveTo(X(0.31), y - c * 1.45), g.bezierCurveTo(X(0.4), y - c * 2.25, X(0.64), y - c * 2.25, X(0.74), y - c * 1.45), g.fill();
    for (const q of [0.2, 0.8]) (g.fillStyle = '#060707'), g.beginPath(), g.arc(X(q), y - c * 0.1, c * 0.55, 0, 7), g.fill(), (g.fillStyle = '#3c3f41'), g.beginPath(), g.arc(X(q), y - c * 0.1, c * 0.3, 0, 7), g.fill();
  }
  // the street in the glass
  (g.fillStyle = 'rgba(170,185,190,.10)'), g.fillRect(0, h * 0.36, w, h * 0.2); for (const x of [0.12, 0.55, 0.8]) g.beginPath(), g.moveTo(w * x, h), g.lineTo(w * (x + 0.1), 0), g.lineTo(w * (x + 0.17), 0), g.lineTo(w * (x + 0.07), h), g.fill();
  const m = h / 4.8, x = w * at[0], b = m * 2, y = h * 0.17; (g.fillStyle = '#cfe0d6'), g.fillRect(x, y, b, m * 1.05);
  says(g, 'ΑΓΟΡΑΖΟΥΜΕ', x + b / 2, y + m * 0.2, b * 0.9, 'plain', m * 0.24, '#2d3a36'), says(g, 'ΤΟ ΑΥΤΟΚΙΝΗΤΟ ΣΑΣ', x + b / 2, y + m * 0.45, b * 0.9, 'plain', m * 0.2, '#2d3a36'), strokes(g, x + b * 0.08, y + m * 0.66, b * 0.84, 2, m * 0.17, '#b0403c');
  (g.fillStyle = '#4b4d4c'); for (let k = 0; k <= bars; k++) g.fillRect((w * k) / bars - 2, 0, 4, h); g.fillRect(0, h * 0.97, w, h * 0.03);
};
function emblem(g, w, h) { ground(g, w, h, '#95827c'), shield(g, w / 2, h * 0.44, w * 0.4, '#d9c04a', '#2f5fa0'), (g.fillStyle = '#e4e6e6'), g.fillRect(w * 0.26, h * 0.3, w * 0.2, h * 0.3), g.fillRect(w * 0.55, h * 0.3, w * 0.18, h * 0.12); }

const floors = [0, 1, 2, 3].map((k) => GF + FH * k);
/** One row of windows between concrete fins, as the whole house has them. */
const fins = (f, a, z, n, y) => [
  ...Array.from({ length: n + 1 }, (_, k) => { const u = a + ((z - a) * k) / n; return [f, u - 0.06, u + 0.06, y + 1.02, y + 2.48, 0, 0.26, CONCRETE]; }),
  [f, a - 0.06, z + 0.06, y + 0.92, y + 1.02, 0, 0.3, CONCRETE], [f, a - 0.06, z + 0.06, y + 2.48, y + 2.6, 0, 0.3, CONCRETE],
];
const joints = (f, a, z, n, y0, y1) => [...Array.from({ length: n + 1 }, (_, k) => { const u = a + ((z - a) * k) / n; return [f, u - 0.015, u + 0.015, y0, y1, 0, 0.025, DARK]; }), [f, a, z, y0 - 0.03, y0, 0, 0.025, DARK], [f, a, z, y1, y1 + 0.03, 0, 0.025, DARK]];
const fascia = (f, cuts) => cuts.slice(1).map((z, k) => [f, cuts[k] + 0.12, z - 0.12, 5.02, 5.92, 1.18, 1.32, YELLOW]);

const office = {
  name: 'acharnon-h19 orosimo', at: AT, seed: 9122, levels: 5, gf: GF, fh: FH, back: 0, first: 9, sun: true, paint: MAUVE, slab: [0.1, MAUVE],
  ring: [[14.6, -1.8, 2], [13, 7, 2], [8.1, 5.8, 2], [7.1, 8.2, 0], [-2.1, 5.7, 1], [0.9, -4.9, 1]],
  frames: { N: { wall: 4 }, S: { wall: 5 } },
  storeys: { 4: [[10.98, 'blind']], 5: [[14.02, 'blind']] },
  plain: [['N', 0, null, -0.8, GF, 0, MAUVE], ['S', 0, null, -0.8, GF, 0, MAUVE]],
  panes: [
    ...floors.flatMap((y, k) => [['N', 0.95, 10.5, y + 1.02, y + 2.48, 0.04, WINDOW, 0, 9, k + 1], ['S', 0.4, 9.4, y + 1.02, y + 2.48, 0.04, WINDOW, 0, 8, k + 1]]),
    ['S', 0.4, 9.4, ROOF + 1.02, ROOF + 2.48, 0.04, WINDOW, 0, 8, 5], ['S', 1.3, 2.9, 1, 3.7, 0.05, DOOR], ['S', 4.3, 6.6, 0.6, 3.2, 0.05, BIG, SMALL],
  ],
  boxes: [
    ...floors.flatMap((y) => [...fins('N', 0.95, 10.5, 9, y), ...fins('S', 0.4, 9.4, 8, y)]), ...fins('S', 0.4, 9.4, 8, ROOF),
    ...joints('N', 0.95, 10.5, 9, 16.25, 17.4), ...joints('N', 0.95, 10.5, 9, 19.65, 20.6), ...joints('S', 0.4, 9.4, 8, 13, 14.1), ...joints('S', 0.4, 9.4, 8, 16.25, 17.35),
    // the top storey stands back from the avenue only, which `back` cannot do
    ['S', 0, 11.6, ROOF, ROOF + 3.3, -8.4, 0, MAUVE], ['S', -0.1, 11.7, ROOF + 3.3, ROOF + 3.5, -8.5, 0.12, DARK],
    ['N', 0, 10.98, ROOF, ROOF + 1.05, -0.25, 0, MAUVE], ['S', 11.6, 13.75, ROOF, ROOF + 1.05, -0.25, 0, MAUVE],
    ['N', 10.62, 10.96, GF, ROOF + 1.25, 0, 0.3, MAUVE], ['N', 0.3, 0.8, 6.6, 20.6, 0, 0.3, WHITE], ['S', 10, 13.8, 6.35, 20.6, 0, 0.3, WHITE],
    ['N', -1.32, 10.9, 4.88, 5.02, 0, 1.32, 0x8f8468], ['S', 2.2, 14.02, 4.88, 5.02, 0, 1.31, 0x8f8468],
    ...fascia('N', [-1.32, 2.2, 5.1, 8, 10.96]), ...fascia('S', [2.2, 5.9, 9.9, 13.6, 15.34]), ['S', 2.2, 2.32, 5.02, 5.9, 0, 1.18, YELLOW], ['N', 10.8, 10.9, 5.02, 5.9, 0, 1.18, YELLOW],
    ['N', 0.95, 10.5, 5.95, 6.5, 0, 0.03, 0x34302f], ['S', 3.4, 9.9, 5.95, 6.4, 0, 0.03, 0x5a4a49],
    ['N', 0, 0.55, -0.8, 4.88, 0, 0.12, MAUVE], ['N', 10.4, 10.96, -0.8, 4.88, 0, 0.12, MAUVE], ['S', 13.4, 14.02, -0.8, 4.88, 0, 0.12, MAUVE],
    // marble round the entrance, which lies a flight of steps above the street
    ['S', 0.9, 1.25, -0.8, 4.4, 0, 0.18, 0xcfc8ba], ['S', 2.95, 3.3, -0.8, 4.4, 0, 0.18, 0xcfc8ba], ['S', 0.9, 3.3, 3.75, 4.4, 0, 0.2, 0xcfc8ba],
    ['S', 0.9, 3.4, -0.8, 0.98, 0, 1, 0xcfc8ba], ['S', 0.6, 0.9, -0.8, 0.72, 0, 1, 0xcfc8ba], ['S', 0.3, 0.6, -0.8, 0.46, 0, 1, 0xcfc8ba], ['S', 0, 0.3, -0.8, 0.2, 0, 1, 0xcfc8ba],
    ['S', 0.9, 3.4, -0.8, 1.6, 1, 1.14, 0x9a8984], ['S', 3.4, 6.9, 3.3, 3.38, 0, 1.1, 0x6d6a66],
  ],
  rails: [['S', 3.5, 6.9, 0, 1.6, 1, 'bars', 0x3a3735]],
  boards: [
    ['S', 10.05, 13.75, 6.4, 20.55, 0.33, 'tower', 0.1], ['N', 0.95, 10.55, 12.72, 14.25, 0.34, 'therapy', 0.05], ['N', 1.3, 9.7, 9.68, 11.1, 0.34, 'school', 0.05], ['S', 0.7, 8.7, 9.65, 11.1, 0.34, 'banner', 0.05],
    ['N', 0.6, 10.35, 0.08, 4.86, 0.06, 'front', 0.12], ['S', 7.2, 13.35, 0.08, 4.86, 0.06, 'flank', 0.12], ['S', 1.5, 2.6, 5.4, 6.8, 0.05, 'emblem'],
  ],
  pictures: { tower: [170, 650, tower], therapy: [600, 96, therapy], school: [500, 85, school], banner: [480, 87, banner], front: [640, 314, cars(4, 6, [0.1, [0.42, 0.72]])], flank: [410, 319, cars(2, 4, [0.6, [0.02]])], emblem: [90, 114, emblem] },
  glows: [['N', 5.5, 1.3, 4, 1.8, 2, 0.8]],
  street: [['clear', 'S', -1.8, 2.2, 1.5, 'tree'], ['clear', 'S', 9.9, 1, 1.5, 'tree'], ['mulberry', 'N', 4.5, 3.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_6': { 9122: office } };
