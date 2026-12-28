// The low insurance house on Λιοσίων, on the corner of a side street. Measured on Mapillary 768084964394569, 1081262709162698, 572377957801318 and 843118399937674 (July 2022).
// The photographs put it about 3 m further south than the map does and 11.4 m wide: it is stretched to the map's 13.3 m so that it meets its neighbours.
import { BIG, OFFICE, ground, says } from './draw.js';

const AT = [-1092, -3322];
const CREAM = 0xeadfbe, WHITE = 0xf0ece0, IRON = 0x4a4640, STONE = 0xa9a69e, CLOTH = 0xe0d3b8;

// A picture cannot be seen through, so the letters on the roof are cut out of boxes.
const GLYPHS = {
  Ε: ['#######', '.##...#', '.##....', '.##.#..', '.####..', '.##.#..', '.##....', '.##...#', '#######'],
  Υ: ['###.###', '.##..#.', '.##.##.', '..###..', '..###..', '...##..', '...##..', '...##..', '..####.'],
  Ρ: ['######.', '.##..##', '.##..##', '.##..##', '.#####.', '.##....', '.##....', '.##....', '####...'],
  Ω: ['..###..', '.##.##.', '##...##', '##...##', '##...##', '##...##', '.##.##.', '#.#.#.#', '###.###'],
  Α: ['...#...', '...##..', '..###..', '..#.##.', '.##.##.', '.######', '.#...##', '##...##', '###.###'],
  Σ: ['#######', '.##...#', '..##...', '...##..', '...##..', '..##...', '.##....', '##....#', '#######'],
  Φ: ['..###..', '...#...', '.#####.', '##.#.##', '##.#.##', '##.#.##', '.#####.', '...#...', '..###..'],
  Λ: ['...#...', '...##..', '..###..', '..#.##.', '..#.##.', '.##..#.', '.#...##', '##...##', '###.###'],
  Ι: ['####', '.##.', '.##.', '.##.', '.##.', '.##.', '.##.', '.##.', '####'],
  Τ: ['#######', '#.###.#', '..###..', '..###..', '..###..', '..###..', '..###..', '..###..', '.#####.'],
  Κ: ['###.###', '.##.##.', '.####..', '.###...', '.####..', '.##.#..', '.##.##.', '.##..##', '###.###'],
  Η: ['###.###', '.##.##.', '.##.##.', '.##.##.', '.######', '.##.##.', '.##.##.', '.##.##.', '###.###'],
};
function letters(text, front, from, to, low, high, o0, o1, col) {
  const cells = [...text].reduce((n, c) => n + GLYPHS[c][0].length + 1, -1), a = (to - from) / cells, b = (high - low) / 9, out = [];
  let x = from;
  for (const c of text) {
    const open = new Map();
    for (let r = 0; r <= 9; r++) {
      const runs = new Set(r < 9 ? [...GLYPHS[c][r].matchAll(/#+/g)].map((m) => `${m.index},${m.index + m[0].length}`) : []);
      for (const [run, top] of [...open]) if (!runs.has(run)) { const [p, q] = run.split(',').map(Number); out.push([front, x + p * a, x + q * a, high - r * b, high - top * b, o0, o1, col]), open.delete(run); }
      for (const run of runs) if (!open.has(run)) open.set(run, r);
    }
    x += (GLYPHS[c][0].length + 1) * a;
  }
  return out;
}

const spaced = (g, text, x0, x1, y, size, col) => { const t = [...text], s = (x1 - x0) / t.length; t.forEach((c, k) => says(g, c, x0 + s * (k + 0.5), y, s * 1.1, 'slab', size, col)); };
function insurance(g, w, h) { // the second word of the sign is a family name and is left out
  ground(g, w, h, '#1f6391'), (g.strokeStyle = '#d8dcd6'), (g.lineWidth = 3), g.strokeRect(3, 3, w - 6, h - 6);
  spaced(g, 'ΑΣΦΑΛΕΙΕΣ', w * 0.07, w * 0.93, h * 0.54, h * 0.8, '#f3e6c4');
}
function estate(g, w, h) {
  ground(g, w, h, '#23263f'), says(g, 'ΜΕΣΙΤΙΚΟ ΓΡΑΦΕΙΟ', w * 0.57, h * 0.29, w * 0.74, 'slab', h * 0.4, '#d9d8d2');
  (g.fillStyle = '#a8434a'); for (let k = 0; k < 22; k++) g.fillRect(w * (0.2 + 0.034 * k), h * 0.56, w * 0.025, h * 0.08);
  says(g, 'ΑΣΦΑΛΕΙΕΣ: ΠΥΡΟΣ - ΚΛΟΠΗΣ - ΖΩΗΣ - ΣΚΑΦΩΝ', w * 0.57, h * 0.82, w * 0.76, 'plain', h * 0.17, '#dcdcd8');
  (g.strokeStyle = '#8f93a8'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.09, h * 0.42, h * 0.24, 0, 7), g.stroke(), (g.fillStyle = '#b9bccb'), g.fillRect(w * 0.06, h * 0.36, w * 0.06, h * 0.12);
}
function upright(g, w, h) { ground(g, w, h, '#26348a'), [...'ΜΕΣΙΤΙΚΟ'].forEach((c, k) => says(g, c, w / 2, h * (0.07 + 0.123 * k), w * 0.8, 'plain', h * 0.105, '#eef0f4', 800)); }
function led(g, w, h) {
  ground(g, w, h, '#1b1416'), (g.fillStyle = '#c8283a');
  for (const [y, n] of [[0.18, 15], [0.45, 9], [0.72, 14]]) for (let k = 0; k < n; k++) g.fillRect(w * (0.5 + (k - n / 2) * 0.06), h * y, w * 0.04, h * 0.13);
}
const GREEN = '#17633f';
function slats(g, w, h) { ground(g, w, h, GREEN), (g.fillStyle = '#0c4029'); for (const x of [0.07, 0.55]) for (let y = 0.06; y < 0.93; y += 0.045) g.fillRect(w * x, h * y, w * 0.38, h * 0.018); g.fillRect(w * 0.49, 0, w * 0.02, h); }
function blind(g, w, h) { ground(g, w, h, '#3a4246'), (g.fillStyle = '#2b3135'); for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 2); (g.strokeStyle = '#1d5a3f'), (g.lineWidth = w * 0.09), g.strokeRect(0, 0, w, h); }
function glazed(g, w, h) {
  ground(g, w, h, '#176a42'); (g.fillStyle = '#b9c2bd');
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) g.fillRect(w * (0.06 + 0.23 * c + (c > 1 ? 0.03 : 0)), h * (0.04 + 0.185 * r), w * 0.17, h * 0.15);
  (g.fillStyle = '#0f4c2f'), g.fillRect(w * 0.49, 0, w * 0.02, h), g.fillRect(w * 0.06, h * 0.81, w * 0.4, h * 0.14), g.fillRect(w * 0.55, h * 0.81, w * 0.4, h * 0.14);
}
function panel(g, w, h) { ground(g, w, h, '#176a42'), (g.strokeStyle = '#0e472c'), (g.lineWidth = 4), g.strokeRect(w * 0.14, h * 0.07, w * 0.72, h * 0.5), g.strokeRect(w * 0.14, h * 0.66, w * 0.72, h * 0.26), (g.fillStyle = '#d5d2c4'), g.fillRect(w * 0.38, h * 0.6, w * 0.24, h * 0.02); }
function lattice(g, w, h) {
  ground(g, w, h, '#4f5a56'), (g.fillStyle = '#2f3b3b'), g.fillRect(0, 0, w, h * 0.22), (g.strokeStyle = '#c4c3b6'), (g.lineWidth = 2), g.beginPath();
  for (let x = -h; x < w; x += 17) g.moveTo(x, h * 0.24), g.lineTo(x + h * 0.76, h), g.moveTo(x + h * 0.76, h * 0.24), g.lineTo(x, h);
  g.stroke(), (g.fillStyle = '#39423f'), g.fillRect(0, h * 0.21, w, 6), g.fillRect(w * 0.48, h * 0.22, w * 0.05, h), g.fillRect(0, h * 0.6, w, 5);
}
function streetName(g, w, h) { ground(g, w, h, '#2b4d86'), (g.fillStyle = '#dfe5ee'); g.fillRect(w * 0.25, h * 0.2, w * 0.5, h * 0.14), g.fillRect(w * 0.1, h * 0.45, w * 0.8, h * 0.2), g.fillRect(w * 0.2, h * 0.76, w * 0.6, h * 0.1); }

const frame = (f, a, z, low, top) => [[f, a - 0.18, a, low, top + 0.18, 0, 0.07, WHITE], [f, z, z + 0.18, low, top + 0.18, 0, 0.07, WHITE], [f, a, z, top, top + 0.18, 0, 0.07, WHITE], ...(low > 0 && low !== 4.1 ? [[f, a - 0.24, z + 0.24, low - 0.14, low, 0, 0.14, WHITE]] : [])];

const house = {
  name: 'liosion-h15 insurance', at: AT, seed: 16275, levels: 2, gf: 4, fh: 3.2, back: 0, first: 1, paint: CREAM, slab: [0.24, WHITE],
  ring: [[9.8, -6.2, 2], [9.2, -3.1, 2], [11.5, -2.9, 2], [10.8, 1.9, 2], [12.6, 2, 0], [11.6, 8.2, 1], [-0.6, 5.8, 1], [1.3, -7.3, 0]],
  frames: { S: { wall: 5 }, N: { wall: 6 } },
  storeys: { 5: [[12.43, 'blind']], 6: [[13.24, 'blind']] },
  plain: [['N', 0, null, -0.8, 4, 0, CREAM], ['S', 0, null, -0.8, 4, 0, 0xe8d9a8]],
  panes: [['N', 9.3, 12.45, 0.1, 2.9, 0.05, BIG, OFFICE, 2]],
  boxes: [
    ['N', 0.02, 14.44, 3.84, 4.1, 0, 1.2, WHITE], ['S', 0, 12.3, 3.85, 4.09, 0, 1.2, WHITE],
    ['N', 0.02, 14.5, 7.2, 7.45, 0, 1.25, WHITE], ['S', 0, 12.4, 7.21, 7.44, 0, 1.25, WHITE],
    ['N', 0, 13.24, 7.2, 7.85, -0.25, 0, CREAM], ['S', 0, 12.4, 7.2, 7.84, -0.25, 0, CREAM],
    ['N', 0.2, 0.52, -0.8, 2.75, 0, 0.09, STONE], ['N', 2.12, 2.42, -0.8, 2.75, 0, 0.09, STONE], ['N', 0.52, 2.12, 2.45, 2.75, 0, 0.09, STONE],
    ['N', 3.3, 6.8, -0.8, 0.25, 0, 0.1, 0xa8604f], ['N', 6.7, 8.75, -0.8, 0.25, 0, 0.6, 0xddd6c6],
    ['N', 6.85, 7.2, 0.25, 2.75, 0, 0.12, WHITE], ['N', 8.26, 8.74, 0.25, 2.75, 0, 0.12, WHITE], ['N', 6.63, 8.85, 2.75, 2.92, 0, 0.6, WHITE],
    ['N', 0, 0.18, -0.8, 0.8, 0, 4.2, 0xe2cf9c], ['N', 0.7, 1.55, 4.15, 4.8, 0.55, 0.88, 0xdcdad2],
    ...frame('N', 4.25, 5.5, 1.35, 2.65),
    ...frame('S', 1.18, 2.54, 0, 2.7), ...frame('S', 5.15, 6.3, 1.3, 2.7), ...frame('S', 9.3, 10.5, 1.3, 2.7),
    ...frame('S', 1.15, 2.45, 4.95, 6.3), ...frame('S', 5.1, 6.3, 4.1, 6.4), ...frame('S', 9.3, 10.55, 4.95, 6.3),
    ['N', 2.2, 12.2, 7.93, 7.98, -0.2, -0.14, IRON], ['N', 2.2, 12.2, 8.7, 8.75, -0.2, -0.14, IRON],
    ...letters('ΕΥΡΩΑΣΦΑΛΙΣΤΙΚΗ', 'N', 2.3, 12.1, 7.95, 9.05, -0.02, 0.06, 0xf8f8f4),
    // Pale letters are lost against the pale blocks behind them without the dark of their own depth.
    ...letters('ΕΥΡΩΑΣΦΑΛΙΣΤΙΚΗ', 'N', 2.36, 12.16, 7.9, 9, -0.12, -0.04, 0x55585e),
  ],
  rails: [['N', 0.05, 14.4, 4.1, 0.95, 1.15, 'bars', IRON], ['S', -1.15, 12.25, 4.1, 0.95, 1.15, 'bars', IRON]],
  cloths: [['N', 0.3, 4.95, 7.1, 1.6, 1.75, CLOTH], ['N', 5, 9.2, 7.1, 1.6, 1.75, CLOTH], ['N', 9.25, 13.9, 7.1, 1.6, 1.15, CLOTH]],
  boards: [
    ['N', 2.4, 11.8, 4.28, 5.24, 1.24, 'insurance', 0.12], ['N', 6.95, 13.1, 3.02, 3.8, 0.12, 'estate', 0.12], ['N', 3.7, 5.85, 3.02, 3.7, 0.14, 'led', 0.5],
    ['N', 8.78, 9.2, 0.35, 2.75, 0.14, 'upright', 0.1], ['N', 12.6, 13.05, 0.35, 2.85, 0.1, 'upright', 0.1],
    ['N', 0.52, 2.12, 0, 2.45, 0.05, 'glazed'], ['N', 7.2, 8.26, 0.25, 2.65, 0.05, 'panel'], ['N', 4.25, 5.5, 1.35, 2.65, 0.05, 'slats'],
    ['N', 1.3, 2.6, 4.1, 6.4, 0.05, 'blind'], ['N', 4.6, 5.8, 4.1, 6.4, 0.05, 'blind'], ['N', 8.4, 9.9, 4.1, 6.4, 0.05, 'blind'],
    ['S', 1.18, 2.54, 0, 2.7, 0.05, 'lattice'], ['S', 5.15, 6.3, 1.3, 2.7, 0.05, 'slats'], ['S', 9.3, 10.5, 1.3, 2.7, 0.05, 'slats'],
    ['S', 1.15, 2.45, 4.95, 6.3, 0.05, 'blind'], ['S', 5.1, 6.3, 4.1, 6.4, 0.05, 'blind'], ['S', 9.3, 10.55, 4.95, 6.3, 0.05, 'blind'],
    ['S', 0.15, 0.7, 3.1, 3.5, 0.05, 'streetName'],
  ],
  pictures: { insurance: [700, 72, insurance], estate: [676, 86, estate], led: [215, 68, led], upright: [48, 270, upright], glazed: [160, 245, glazed], panel: [106, 240, panel], slats: [125, 130, slats], blind: [90, 160, blind], lattice: [136, 270, lattice], streetName: [66, 48, streetName] },
  // An olive in the photographs: the orange is the only small round tree here that keeps its leaves in winter.
  street: [['clear', 'N', 7.5, 7.9, 1.5, 'tree'], ['clear', 'N', 13.7, 4.8, 1.5, 'tree'], ['orange', 'N', 13.7, 3, 1.05]],
  glows: [['N', 10.9, 1.3, 3, 2.6, 1.9, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_13': { 16275: house } };
