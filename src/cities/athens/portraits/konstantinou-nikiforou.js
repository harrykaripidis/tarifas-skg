// Αγίου Κωνσταντίνου with Νικηφόρου. Mapillary 376567297715672, 487782306416029, 415438376595901, 3177079199227781, 411229970835178, 510177417234037, 412857844009540, 1046244536309486, 300153965615069, 709476903733691, 317915770482025, 316416923880025 and 543134297169057 (April 2022).
// The map draws the outline of the balconies: three of the houses stand further back here, as two photos from different places show.
import { BIG, CAFE, DOOR, OFFICE, PHARMACY, SHOP, SMALL, WINDOW, film, ground, plate, says } from './draw.js';

const AT = [-942, -1030];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** The black street lamps with two lanterns that line Αγίου Κωνσταντίνου: the game's own lamp has one. */
const post = (f, u, o) => [[f, u, o, 0.16, -0.2, 0.7, 0x1d2220], [f, u, o, 0.07, 0.7, 3.9, 0x1d2220]];
const lanterns = (f, u, o) => [[f, u - 0.5, u + 0.5, 3.62, 3.68, o - 0.03, o + 0.03, 0x1d2220], ...[-0.45, 0.45].flatMap((d) => [[f, u + d - 0.16, u + d + 0.16, 3.7, 4.15, o - 0.16, o + 0.16, 0xc9cbbf], [f, u + d - 0.21, u + d + 0.21, 4.15, 4.3, o - 0.21, o + 0.21, 0x1d2220]])];
const storeysOf = (n, gf, fh) => Array.from({ length: n }, (_, k) => [gf + fh * k, k + 1]);
const roller = (col, dark, tag) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); if (tag) scrawl(g, w * 0.1, h * 0.35, w * 0.8, h * 0.35, tag, 5); };
function scrawl(g, x, y, w, h, col, seed) { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 4), g.beginPath(), g.moveTo(x, y + h / 2); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 8, y + h * r(), x + (w * k) / 8, y + h * r()); g.stroke(); }
/** Rows of strokes where the photo shows writing that nobody can read. */
const strokes = (g, x, y, w, h, rows, col, seed) => { const r = dice(seed); (g.fillStyle = col); for (let k = 0; k < rows; k++) for (let a = x; a < x + w * 0.9; ) { const b = 5 + w * 0.12 * r(); g.fillRect(a, y + (h * k) / rows, Math.min(b, x + w - a), (h / rows) * 0.45), (a += b + 4); } };
const posters = (back, cols, n, seed) => (g, w, h) => { ground(g, w, h, back); const r = dice(seed), b = w / n, rows = Math.round(h / b / 1.2), c = h / rows; for (let i = 0; i < n; i++) for (let j = 0; j < rows; j++) (g.fillStyle = cols[Math.floor(r() * cols.length)]), g.fillRect(i * b + 3, j * c + 3, b - 6, c - 6), (g.fillStyle = ['rgba(40,38,40,.55)', 'rgba(120,45,35,.5)', 'rgba(235,230,215,.5)'][Math.floor(r() * 3)]), g.fillRect(i * b + b * 0.2, j * c + c * 0.16, b * 0.6, c * 0.3), g.fillRect(i * b + b * 0.2, j * c + c * 0.6, b * 0.6, 2), g.fillRect(i * b + b * 0.2, j * c + c * 0.74, b * 0.4, 2); };

// The sign maker's windows: number plates and enamel signs behind a grille.
function signs(g, w, h) {
  ground(g, w, h, '#2b2724'); posters('#4c4740', ['#e4e0d4', '#d9d5c8', '#d8b52c', '#c9cdd0', '#3c4a63'], 6, 21)(g, w, h * 0.92);
  (g.strokeStyle = 'rgba(40,36,33,.75)'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -h; x < w; x += 13) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke();
}
const gate = (back, iron) => (g, w, h) => { ground(g, w, h, back); (g.fillStyle = iron); for (let x = 2; x < w; x += 11) g.fillRect(x, 0, 3, h); for (const y of [0, 0.35, 0.68, 0.97]) g.fillRect(0, h * y, w, 5); (g.strokeStyle = iron), (g.lineWidth = 2), g.beginPath(); for (let x = 0; x < w; x += 22) g.moveTo(x, h * 0.35), g.lineTo(x + 22, h * 0.68), g.moveTo(x + 22, h * 0.35), g.lineTo(x, h * 0.68); g.stroke(); };
function wooden(g, w, h) { ground(g, w, h, '#8a5a2c'); for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) if (i < 1 || i > 4 || j < 1) (g.fillStyle = '#2a2520'), g.fillRect((w * i) / 6 + 4, (h * j) / 7 + 4, w / 6 - 8, h / 7 - 8); (g.fillStyle = '#a8713a'), g.fillRect(w * 0.2, h * 0.17, w * 0.6, h * 0.83), (g.fillStyle = '#7c4f26'); for (const x of [0.3, 0.55]) for (const y of [0.24, 0.45, 0.66, 0.85]) g.fillRect(w * x, h * y, w * 0.16, h * 0.1); }
function opap(g, w, h) { ground(g, w, h, '#1583a8'); (g.fillStyle = '#0c5f80'), g.fillRect(w * 0.28, 0, w * 0.28, h); (g.strokeStyle = '#e8f3f6'), (g.lineWidth = 6), g.beginPath(), g.moveTo(w * 0.33, h * 0.85), g.lineTo(w * 0.42, h * 0.5), g.lineTo(w * 0.51, h * 0.85), g.moveTo(w * 0.33, h * 0.3), g.lineTo(w * 0.42, h * 0.5), g.lineTo(w * 0.51, h * 0.3), g.stroke(), (g.fillStyle = '#e8902c'), g.beginPath(), g.arc(w * 0.42, h * 0.22, h * 0.1, 0, 7), g.fill(); says(g, 'ΟΠΑΠ', w * 0.77, h * 0.54, w * 0.36, 'plain', h * 0.5, '#eef6f8', 800); }
const glass = (seed) => (g, w, h) => { film(1, '#2c3338')(g, w, h); posters('#23292e', ['#4f2f2d', '#57523c', '#2a3340', '#6d6d69', '#23292e'], 3, seed)(g, w * 0.62, h * 0.55); };
const cross = (g, w, h) => { ground(g, w, h, '#16241c'); (g.fillStyle = '#25d07a'), g.fillRect(w * 0.35, h * 0.06, w * 0.3, h * 0.88), g.fillRect(w * 0.06, h * 0.35, w * 0.88, h * 0.3); (g.fillStyle = '#16241c'), g.fillRect(w * 0.44, h * 0.18, w * 0.12, h * 0.64), g.fillRect(w * 0.18, h * 0.44, w * 0.64, h * 0.12); };
function hotel(g, w, h) { ground(g, w, h, '#cfc3ab'); (g.fillStyle = '#4f8a86'); for (let k = 0; k < 4; k++) g.beginPath(), g.ellipse(w * (0.1 + (k % 2) * 0.05), h * (0.28 + 0.15 * k), w * 0.035, h * 0.09, 0.6, 0, 7), g.fill(); says(g, 'ACHILLION', w * 0.6, h * 0.38, w * 0.68, 'plain', h * 0.42, '#34383c'); says(g, 'athens hotel', w * 0.66, h * 0.76, w * 0.5, 'plain', h * 0.26, '#34383c', 500); }
const frosted = (g, w, h) => { ground(g, w, h, '#8f989b'); (g.fillStyle = '#d5d9d8'); for (let k = 0; k < 3; k++) g.fillRect((w * k) / 3 + 4, 5, w / 3 - 8, h - 10); says(g, 'ACHILLION', w * 0.5, h * 0.42, w * 0.8, 'plain', h * 0.26, '#6b7478', 500), says(g, 'athens hotel', w * 0.62, h * 0.7, w * 0.4, 'plain', h * 0.14, '#6b7478', 500); };
const lobby = (g, w, h) => { ground(g, w, h, '#1b1c1d'); (g.fillStyle = '#4a3d2c'), g.fillRect(w * 0.08, h * 0.1, w * 0.84, h * 0.7), (g.fillStyle = '#d9b679'); for (const x of [0.2, 0.45, 0.72]) g.fillRect(w * x, h * 0.14, w * 0.08, h * 0.05); (g.fillStyle = '#121314'), g.fillRect(w * 0.36, h * 0.24, w * 0.28, h * 0.76), (g.fillStyle = '#9aa0a2'); for (const x of [0, 0.34, 0.495, 0.64, 0.985]) g.fillRect(w * x, 0, w * 0.015, h); };
const tagged = (back, seed, cols) => (g, w, h) => { ground(g, w, h, back); cols.forEach((c, k) => scrawl(g, w * 0.08, h * (0.08 + k * 0.28), w * 0.84, h * 0.26, c, seed + k)); };

const PALE = 0xd6d2c9, GREY = 0x86827b, STONE = 0xc3bcae;
const upK = storeysOf(7, 4.2, 2.95);
const wedge = {
  name: 'konstantinou-nikiforou opap', at: AT, seed: 31062, levels: 8, gf: 4.2, fh: 2.95, back: 0, first: 1, sun: true, paint: GREY, slab: [0.2, PALE],
  ring: [[0.6, 28.1, 1], [3.64, 9.76, 1], [16.26, 13.24, 2], [13, 30.4, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 } },
  storeys: { 0: [[9.3, 'blind'], [18.59, 'blind', { tint: STONE }]], 1: [[13.09, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.2, 0, 0x74777a], ['W', 0, 9.3, -0.8, 4.2, 0, 0x8b8f91], ['W', 9.3, null, -0.8, 4.2, 0, 0xa79d8c]],
  panes: [
    ...upK.flatMap(([y, k]) => [['N', 0.7, 12.5, y, y + 2.93, 0.04, WINDOW, 0, 4, k], ['W', 0.7, 8.7, y, y + 2.93, 0.04, WINDOW, 0, 3, k]]),
    ...upK.slice(0, 6).map(([y, k]) => ['W', 9.9, 18.2, y, y + 2.93, 0.04, WINDOW, 0, 3, k]),
    ['W', 10.4, 12.6, 0, 2.9, 0.05, BIG, SMALL],
  ],
  rounds: post('N', 9, 5.6),
  boxes: [
    ...lanterns('N', 9, 5.6), ['N', 0, 14.9, 4, 4.24, 0, 2.6, PALE], ['W', 0, 10.2, 4, 4.24, 0, 1.8, PALE],
    ...upK.slice(1).flatMap(([y]) => [['N', 0, 14.5, y - 0.1, y + 0.1, 0, 1.6, PALE], ['W', 0, 9.3, y - 0.1, y + 0.1, 0, 1.4, PALE]]),
    ['N', 0, 14.5, 24.75, 25, 0, 1.6, PALE], ['W', 0, 9.3, 24.75, 25, 0, 1.4, PALE],
    ...upK.slice(0, 6).map(([y]) => ['W', 9.4, 18.5, y - 0.1, y + 0.55, 0, 0.3, STONE]),
    ['W', 9.3, 9.9, -0.8, 4.2, 0, 0.35, 0xb9b5ad], ['W', 13, 13.8, -0.8, 4.2, 0, 0.35, 0x9f9a92],
    ['W', 4.2, 5, 3.2, 3.8, 0, 0.45, 0xc9c8c2], ['W', 5.3, 6.1, 3.2, 3.8, 0, 0.45, 0xb8b6ae],
    ...[0.05, 4, 7.2, 10.1, 12.7].map((u) => ['N', u, u + 0.38, -0.8, 3.5, 0, 0.1, 0x8a8d90]),
  ],
  rails: [...upK.flatMap(([y]) => [['N', 0, 14.45, y + 0.1, 0.95, 1.55, 'bars', 0xb9b8b1], ['W', -1.5, 9.25, y + 0.1, 0.95, 1.35, 'bars', 0xb9b8b1]]), ['N', 0.3, 8, -0.1, 0.95, 6, 'bars', 0x2f3a34]],
  cloths: [['W', 14, 18.4, 3.95, 1.6, 0.9, 0x5fa58a], ['N', 0.6, 12.6, 24.6, 1.5, 0.6, 0xd9d7cd], ['W', 0.4, 8.8, 24.6, 1.3, 0.6, 0xd9d7cd]],
  boards: [
    ['N', 1.4, 3.8, 0, 2.7, 0.06, 'wooden'], ['N', 4.6, 7.1, 0.3, 2.6, 0.06, 'glassA', 0.2], ['N', 7.7, 10, 0, 2.6, 0.06, 'glassB', 0.25], ['N', 10.6, 12.6, 0.3, 2.6, 0.06, 'glassA', 0.2], ['N', 7.5, 10.2, 2.72, 3.45, 0.14, 'opap', 0.5],
    ['W', 0.8, 2.9, 0.3, 2.6, 0.06, 'glassB', 0.2], ['W', 4.3, 5.1, 0, 2.3, 0.06, 'wood'], ['W', 5.15, 5.65, 0, 2.4, 0.08, 'strip'], ['W', 5.75, 6.7, 0, 2.6, 0.06, 'shutter'], ['W', 6.9, 8.6, 0, 2.6, 0.06, 'lattice'], ['W', 6.2, 8.9, 3.05, 3.7, 0.12, 'phonecare', 0.15],
    ['W', 10.3, 12.8, 3, 3.8, 0.1, 'food', 0.2], ['W', 13.9, 16.2, 2.95, 3.6, 0.5, 'yellow', 0.15], ['W', 13.9, 18.4, 0, 2.9, 0.07, 'menu', 0.15],
  ],
  pictures: {
    wooden: [220, 250, wooden], glassA: [230, 210, glass(3)], glassB: [230, 230, glass(9)], opap: [300, 82, opap], wood: plate(60, 150, '#9c6a38', []), strip: [56, 230, posters('#b8322b', ['#b8322b', '#c9443a', '#e0d8cc'], 1, 4)], shutter: [100, 230, roller('#8d8b86', '#5f5d59', '#23252a')], lattice: [150, 220, gate('#5a3d35', '#93807a')],
    phonecare: [300, 72, (g, w, h) => { ground(g, w, h, '#e6e3de'); says(g, 'phonecare', w * 0.42, h * 0.62, w * 0.6, 'plain', h * 0.5, '#c4262e'); strokes(g, w * 0.05, h * 0.1, w * 0.85, h * 0.2, 1, '#4b4f58', 3); (g.fillStyle = '#3a3f49'), g.fillRect(w * 0.76, h * 0.45, w * 0.2, h * 0.3); }],
    food: [250, 80, (g, w, h) => { ground(g, w, h, '#a82a22'); strokes(g, w * 0.08, h * 0.2, w * 0.84, h * 0.7, 2, '#f0d24a', 11); }], yellow: [230, 65, (g, w, h) => { ground(g, w, h, '#e8d21e'); strokes(g, w * 0.1, h * 0.3, w * 0.8, h * 0.8, 1, '#8c2a20', 14); }],
    menu: [360, 230, posters('#a3241f', ['#a8352a', '#b87a38', '#c9ad80', '#8f1f1c', '#cfc4b0'], 6, 31)],
  },
  glows: [['N', 8.8, 1.3, 3, 3, 2, 1.1], ['W', 16, 1.3, 3, 2.6, 2, 1.2]],
  street: [['clear', 'N', 4, 5, 6, 'tree'], ['pine', 'N', 3.2, 5.2, 1.5], ['bush', 'N', 0.7, 0.8, 1], ['bush', 'N', 4.3, 0.7, 0.8], ['bollard', 'W', 0.5, 2.6], ['bollard', 'W', 2.3, 2.6], ['bollard', 'W', 4.1, 2.6]],
};

const EARTH = 0x9c8d80, BAND = 0x7d7066, UMBER = 0x6f6259;
const upB = storeysOf(4, 3.9, 3.1);
const brown = {
  name: 'konstantinou-nikiforou brown', at: AT, seed: 22218, levels: 5, gf: 3.9, fh: 3.1, back: 0, first: 1, sun: true, paint: EARTH, slab: [0.2, BAND], worn: 0.6,
  ring: [[-8.9, -26.1, 2], [-8.2, -29.9, 0], [1.4, -28, 1], [-1.9, -10.8, 1], [-17.73, -13.75, 2], [-15.1, -27.3, 2]],
  frames: { E: { wall: 2 }, S: { wall: 3 }, L: { wall: 4 } },
  storeys: { 2: [[17.51, 'blind']], 3: [[16.1, 'blind']], 4: [[13.8, 'blind']] },
  plain: [['S', 0, null, -0.8, 3.9, 0, 0x86705d, 0.6], ['E', 0, 8.4, -0.8, 3.9, 0, UMBER, 0.6], ['E', 8.4, null, -0.8, 3.9, 0, 0xa3936f, 0.8], ['L', 0, null, -0.8, 3.9, 0, 0xb39c82, 0.9],
    // boxes stay clean, so the stained plaster of the two bays and of the parapets hangs before them
    ['S', 4.8, 8.6, 3.75, 17.5, 0.905, EARTH, 0.7], ['E', 8, 14.6, 3.75, 17.5, 0.805, EARTH, 0.7],
    ...upB.flatMap(([y]) => [['S', 8.6, 16.1, y - 0.2, y + 0.8, 1.12, BAND, 0.7], ['E', 0, 8, y - 0.2, y + 0.8, 1.12, BAND, 0.7]])],
  panes: [
    ...upB.flatMap(([y, k]) => [['S', 1, 4.4, y, y + 3.08, 0.04, WINDOW, 0, 1, k], ['S', 5.7, 7.7, y, y + 3.08, 0.94, WINDOW, 0, 1, k], ['S', 9.2, 15.4, y, y + 3.08, 0.04, WINDOW, 0, 2, k], ['E', 0.8, 7.4, y, y + 3.08, 0.04, WINDOW, 0, 2, k], ['E', 8.5, 10.5, y, y + 3.08, 0.84, WINDOW, 0, 1, k], ['E', 12.2, 14.2, y, y + 3.08, 0.84, WINDOW, 0, 1, k], ['E', 15.1, 17.2, y, y + 3.08, 0.04, WINDOW, 0, 1, k]]),
    ['S', 1.6, 4.3, 0, 2.5, 0.05, SHOP, SMALL], ['S', 11.7, 12.7, 0, 2.5, 0.05, DOOR], ['E', 16.2, 17.1, 0, 2.4, 0.05, DOOR],
  ],
  boxes: [
    ...lanterns('S', 14, 5.2), ['S', 4.8, 8.6, 3.75, 17.5, 0, 0.9, EARTH], ['E', 8, 14.6, 3.75, 17.5, 0, 0.8, EARTH],
    ...[...upB.map(([y]) => [y - 0.2, y + 0.8]), [16.2, 16.45]].flatMap(([a, b]) => [['S', 0.4, 4.8, a, b, 0, 1.1, BAND], ['S', 8.6, 16.1, a, b, 0, 1.1, BAND], ['E', 0, 8, a, b, 0, 1.1, BAND], ['E', 14.6, 17.5, a, b, 0, 1.1, BAND]]),
    ['S', 0.55, 1.2, -0.4, 3.3, 0, 0.35, 0xe8d300], ['S', 8.3, 8.7, -0.8, 3.7, 0, 0.12, UMBER], ['E', 4.55, 4.9, -0.8, 3.7, 0, 0.12, UMBER],
    ['E', 9.9, 10.7, 0.9, 2.8, 0, 0.05, 0x3a2a22], ['E', 11.9, 12.8, 0.9, 2.8, 0, 0.05, 0x3a2a22],
  ],
  rounds: [...post('S', 14, 5.2), ...[...upB.map(([y]) => [y - 0.2, y + 0.8]), [16.2, 16.45]].map(([a, b]) => ['S', 16.1, 0, 1.1, a, b, BAND, 0, 90])],
  rails: [...upB.flatMap(([y]) => [['S', 8.6, 16.1, y + 0.8, 0.25, 1.05, 'bars', 0x7a3a2e], ['E', 0, 8, y + 0.8, 0.25, 1.05, 'bars', 0x7a3a2e]])],
  cloths: [['S', 1.4, 4.5, 3.5, 1.4, 0.8, 0xd8cdb4]],
  boards: [
    ['S', 5, 7.8, 0, 2.9, 0.06, 'gate'], ['S', 8.85, 11.5, 0, 2.6, 0.06, 'small', 0.15], ['S', 8.85, 11.5, 2.7, 3.4, 0.1, 'keys', 0.2], ['S', 13, 15.9, 0.2, 2.65, 0.06, 'plates', 0.12], ['S', 12.9, 16, 2.75, 3.4, 0.1, 'pinakides', 0.08],
    ['E', 0.1, 0.95, 0.2, 2.65, 0.06, 'small'], ['E', 1.1, 4.4, 0.2, 2.65, 0.06, 'plates', 0.12], ['E', 1, 4.5, 2.75, 3.4, 0.1, 'pinakides', 0.08], ['E', 5, 7.9, 0, 2.4, 0.06, 'plates'], ['E', 5, 7.9, 2.5, 3.45, 0.1, 'relief', 0.05], ['E', 8.5, 9.7, 0.5, 1.8, 0.03, 'tagE'],
  ],
  pictures: {
    gate: [230, 230, gate('#1a1614', '#5b4335')], small: [250, 240, posters('#5a554c', ['#e6e3da', '#d9b92a', '#2d5f9a', '#4d8a58', '#d4d0c4'], 5, 8)], plates: [320, 240, signs],
    keys: [270, 70, (g, w, h) => { ground(g, w, h, '#e4e2dc'); (g.fillStyle = '#24407c'), g.fillRect(0, 0, w * 0.24, h); strokes(g, w * 0.3, h * 0.25, w * 0.65, h * 0.7, 2, '#24407c', 5); }],
    pinakides: plate(340, 66, '#d2ccbc', [['ΠΙΝΑΚΙΔΕΣ', 0.54, 'plain', 52, '#1d1c1b']]), relief: plate(290, 95, '#8d7f6c', [['ΠΙΝΑΚΙΔΕΣ', 0.28, 'plain', 38, '#26211d'], ['ΑΝΑΓΛΥΦΕΣ', 0.74, 'plain', 36, '#26211d']]), tagE: [120, 130, tagged('#9b845f', 12, ['#211d1b', '#2a2522'])],
  },
  glows: [['S', 3, 1.3, 2.6, 2.4, 1.8, 1]],
  street: [['clear', 'S', 12, 5.4, 3, 'tree'], ['clear', 'L', 18.8, 6.8, 2.5, 'tree'], ['pine', 'L', 18.8, 6.8, 1.1], ['orange', 'S', 4.8, 5.2, 0.8], ['mulberry', 'E', 12.6, 3.4, 1.2]],
};

const DUST = 0xb3a797, IRON = 0x8b8a84;
const upS = storeysOf(7, 5.4, 3.05);
const stilts = {
  name: 'konstantinou-nikiforou arcade', at: AT, seed: 28478, levels: 8, gf: 5.4, fh: 3.05, back: 0, first: 1, sun: true, paint: DUST, slab: [0.2, 0xa99d8c], worn: 0.4,
  ring: [[-27.8, 3.2, 1], [-6.7, 7.8, 1], [-9, 20.66, 0], [-19.1, 18.3, 0], [-21.3, 27.8, 2], [-33, 25.2, 0], [-31.7, 19.1, 2], [-28.4, 19.9, 2], [-27.3, 15.3, 2], [-30.3, 14.6, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, A: { wall: 0, from: [3, -5], to: [21.59, -5] }, B: { wall: 1, from: [0, -3], to: [8.06, -3] }, end: { wall: 0, from: [21.59, -5], to: [21.59, 0] }, side: { wall: 1, from: [0, 0], to: [0, -3] } },
  storeys: { 0: [[21.59, 'blind']], 1: [[13.06, 'blind', { tint: 0xbdb5a8 }]] },
  plain: [['A', 0, null, -0.8, 5.4, 0, 0x8d8272, 0.4], ['B', 0, null, -0.8, 5.4, 0, 0x9a8f7e, 0.4], ['end', 0, null, -0.8, 5.4, 0, 0x9a9184], ['side', 0, null, -0.8, 5.4, 0, 0x9a9184]],
  panes: [...upS.flatMap(([y, k]) => [['N', 1.4, 20.6, y, y + 3.03, 0.04, WINDOW, 0, 6, k], ['E', 0.5, 8.2, y, y + 3.03, 0.04, WINDOW, 0, 2, k]]), ['A', 0.2, 2.2, 0, 2.7, 0.05, SHOP, PHARMACY], ['A', 4.7, 7.5, 0, 2.6, 0.05, SHOP, SMALL], ['A', 13, 14.6, 0, 2.6, 0.05, SHOP, CAFE], ['B', 5, 7.8, 0.4, 2.7, 0.05, SHOP, PHARMACY]],
  rounds: [...post('N', 3.2, 4.9), ...post('N', 18.2, 4.9)],
  boxes: [
    ...lanterns('N', 3.2, 4.9), ...lanterns('N', 18.2, 4.9), ...[1.7, 4.9, 8.6, 12.1, 15.5, 18.7, 20.95].map((u) => ['N', u, u + 0.6, -0.8, 5.4, -0.7, 0, 0x9b958a]), ...[0.05, 3.1, 5.9, 8.8].map((u) => ['E', u, u + 0.45, -0.8, 5.4, -0.6, 0, 0xa08e74]), ['E', 12.4, 13.06, -0.8, 5.4, -0.7, 0, 0x9b958a],
    ...upS.flatMap(([y]) => [['N', 0.9, 21, y - 0.12, y + 0.12, 0, 1.5, 0xaaa090], ['E', 0, 8.6, y - 0.12, y + 0.12, 0, 1.3, 0xaaa090]]), ['N', 0, 21.59, 26.6, 26.9, 0, 1.5, 0xaaa090], ['E', 0, 8.6, 26.6, 26.9, 0, 1.3, 0xaaa090],
    ['A', 15, 18.4, -0.6, 2.55, 0, 0.05, 0x1b1a19], ['A', 2.5, 3.3, 3.8, 4.5, 0, 0.45, 0xc9c7c0], ['A', 11.5, 12.3, 3.6, 4.3, 0, 0.45, 0xc9c7c0], ['A', 11.5, 12.3, 2.8, 3.5, 0, 0.45, 0xbab8b0], ['N', 18.9, 21.5, -0.1, 0.35, 0.3, 0.7, 0xd9d7d0],
  ],
  floors: [['N', [[0, 0], [21.59, 0], [21.59, -5.05], [0, -5.05]], 5.38, false, 0x8f8576], ['E', [[0, 0], [8.1, 0], [8.1, -3.05], [0, -3.05]], 5.37, false, 0x8f8576]],
  rails: [...upS.flatMap(([y]) => [['N', 0.9, 21, y + 0.12, 0.95, 1.45, 'bars', IRON], ['E', 0, 8.6, y + 0.12, 0.95, 1.25, 'bars', IRON]]), ['N', 18.9, 21.5, 0.35, 0.8, 0.5, 'bars', 0xb08a4e], ['N', 4, 11.5, -0.1, 0.95, 5.4, 'bars', 0x2f3a34]],
  cloths: [['N', 1, 6.5, 23.6, 1.5, 0.6, 0xb9b2a4], ['N', 7, 17, 20.55, 1.5, 0.25, 0xb98544]],
  boards: [
    ['A', 0.1, 2.3, 2.8, 3.45, 0.1, 'farm', 0.4], ['A', 2.45, 4.5, 0, 3.6, 0.06, 'notices', 0.1], ['A', 4.7, 7.6, 2.7, 4.2, 0.1, 'repair', 0.4], ['A', 8, 10, 0, 2.9, 0.06, 'grille'], ['A', 10.3, 12.4, 0, 2.7, 0.06, 'roll'], ['A', 12.8, 14.8, 2.7, 3.6, 0.1, 'cafe', 0.3], ['A', 15, 18.4, 2.6, 4, 0.1, 'parking', 0.1],
    ['B', 4.9, 7.9, 2.8, 3.45, 0.1, 'farm', 0.3], ['B', 0.6, 2.4, 0, 2.7, 0.06, 'roll'], ['B', 2.8, 4.6, 0, 2.7, 0.06, 'grille'],
    ['N', 0.4, 1.4, 3, 4, 0.3, 'cross', 0.9], ['N', 1.72, 2.28, 0, 2.3, 0.03, 'tagA'], ['N', 4.92, 5.48, 0.9, 2.9, 0.03, 'tagB'], ['N', 8.62, 9.18, 0.3, 2.7, 0.03, 'blue', 0.05], ['N', 12.12, 12.68, 0.3, 2.4, 0.03, 'tagB'], ['N', 15.52, 16.08, 0, 2.2, 0.03, 'tagA'], ['N', 18.72, 19.28, 0.2, 2.6, 0.03, 'coffee', 0.05],
  ],
  pictures: {
    farm: plate(230, 68, '#d9d2bf', [['ΦΑΡΜΑΚΕΙΟ', 0.54, 'slab', 42, '#26221e']]), notices: [210, 330, posters('#6b6152', ['#ded8c8', '#d8b62c', '#cfc7b2', '#e6e2d6'], 3, 17)],
    repair: [300, 155, (g, w, h) => { ground(g, w, h, '#2f8fa6'); says(g, 'Phone Repair', w * 0.42, h * 0.17, w * 0.76, 'plain', h * 0.22, '#f1f5f4', 800); strokes(g, w * 0.08, h * 0.34, w * 0.5, h * 0.36, 3, '#d5ecef', 6); (g.fillStyle = '#e9eef0'), g.fillRect(w * 0.8, h * 0.12, w * 0.12, h * 0.52), (g.fillStyle = '#1f6f8c'), g.fillRect(0, h * 0.72, w, h * 0.28); says(g, 'Phone Repair', w * 0.5, h * 0.87, w * 0.8, 'plain', h * 0.2, '#f3f3ee', 800); }],
    grille: [170, 220, gate('#23211f', '#7f7b73')], roll: [170, 200, roller('#a29f97', '#6f6c66')], cafe: [200, 90, (g, w, h) => { ground(g, w, h, '#c98a2e'); (g.fillStyle = '#5a2d18'), g.beginPath(), g.arc(w / 2, h * 0.42, h * 0.3, 0, 7), g.fill(); says(g, 'CAFE', w / 2, h * 0.84, w * 0.5, 'plain', h * 0.24, '#3a1c10'); }],
    parking: plate(340, 140, '#cfc8ba', [['PARKING', 0.52, 'plain', 72, '#a5281f']]), cross: [110, 110, cross], tagA: [70, 250, tagged('#aca59a', 3, ['#6d3b6e', '#8c2f3a', '#2b2b33'])], tagB: [70, 230, tagged('#b3aca0', 23, ['#23262b', '#a5332f', '#3a3d44'])],
    blue: [70, 260, posters('#2c7fae', ['#2c7fae', '#bcdbe6', '#3f97c4', '#e6eef0'], 2, 9)], coffee: [70, 260, (g, w, h) => { ground(g, w, h, '#a32a20'); says(g, 'CAFE', w / 2, h * 0.24, w * 0.8, 'plain', 22, '#f3e6cf'); (g.fillStyle = '#2b1a14'), g.fillRect(4, h * 0.33, w - 8, h * 0.62); strokes(g, 8, h * 0.38, w - 16, h * 0.52, 6, '#c98a4a', 2); }],
  },
  glows: [['A', 1.2, 1.4, 2.6, 2.4, 2, 1.2], ['A', 6.1, 1.4, 2.8, 2.6, 2, 1.2]],
  street: [['clear', 'N', 12.5, 5, 2.5, 'tree'], ['pine', 'N', 13.5, 4.8, 1], ['bush', 'N', 5.6, 4.5, 0.9], ['bush', 'N', 9.5, 4.5, 0.7], ['bollard', 'N', -0.5, 4.8], ['bollard', 'N', -1.6, 3.4], ['bollard', 'N', -2.2, 1.8], ['bollard', 'E', 11.5, 2.6], ['bollard', 'E', 9.5, 2.6]],
};

const HAZE = 0xa9b4bf, SLATE = 0x6f7a88, WHITE = 0xd9dcdb;
const upH = storeysOf(7, 5.9, 3.1);
const achillion = {
  name: 'konstantinou-nikiforou hotel', at: AT, seed: 21871, levels: 8, gf: 5.9, fh: 3.1, back: 0, first: 1, sun: true, paint: HAZE, slab: [0.2, WHITE],
  ring: [[24.1, -7.8, 1], [10.2, -10.55, 1], [13.3, -30.6, 0], [28.1, -27.6, 0]],
  frames: { S: { wall: 0 }, W: { wall: 1 }, A: { wall: 0, from: [0, -4.5], to: [14.17, -4.5] }, end: { wall: 0, from: [14.17, -4.5], to: [14.17, 0] } },
  storeys: { 0: [[14.17, 'blind']], 1: [[20.29, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.9, 0, 0x7d868d], ['end', 0, null, -0.8, 5.9, 0, 0xb9b09c], ['W', 0, 15.8, -0.8, 5.9, 0, 0x7b8790]],
  panes: [...upH.flatMap(([y, k]) => [['S', 1.5, 12.5, y, y + 3.08, 0.04, WINDOW, 0, 3, k], ['W', 1, 14.2, y, y + 3.08, 0.04, WINDOW, 0, 4, k]]), ['A', 0.2, 3.4, 0.5, 3, 0.05, BIG, OFFICE], ['A', 3.9, 7.1, 0.3, 3, 0.05, BIG, OFFICE], ['W', 11.6, 15, 0.7, 3.2, 0.05, BIG, OFFICE], ['W', 7.4, 10.8, 0.7, 3.2, 0.05, BIG, OFFICE], ['W', 2, 5.4, 0.7, 3.2, 0.05, BIG, OFFICE]],
  boxes: [
    ...[[0, 0.9], [4.1, 5], [7.9, 8.8], [12.9, 14.17]].map(([a, b]) => ['S', a, b, -0.8, 5.9, -0.9, 0, SLATE]), ['W', 15.2, 15.8, -0.8, 5.9, 0, 0.15, SLATE],
    ...upH.flatMap(([y]) => [['S', 1.1, 12.8, y - 0.12, y + 0.12, 0, 1.4, WHITE], ['W', 0.4, 14.6, y - 0.12, y + 0.12, 0, 1.2, WHITE], ['S', 4.95, 5.05, y + 0.12, y + 1.9, 0, 1.3, WHITE], ['S', 8.85, 8.95, y + 0.12, y + 1.9, 0, 1.3, WHITE]]),
    ['S', 0, 14.17, 27.6, 27.9, 0, 1.4, WHITE],
  ],
  floors: [['S', [[0, 0], [14.17, 0], [14.17, -4.55], [0, -4.55]], 5.88, false, 0xb9bcba]],
  rails: upH.flatMap(([y]) => [['S', 1.1, 12.8, y + 0.12, 0.95, 1.35, 'bars', 0xe0e2e0], ['W', 0.4, 14.6, y + 0.12, 0.95, 1.15, 'bars', 0xe0e2e0]]),
  boards: [['A', 7.7, 12.6, 0, 3, 0.06, 'lobby', 0.35], ['A', 7.7, 12.6, 3.05, 3.95, 0.12, 'hotel', 0.4], ...[0.2, 3.9, 7.9].map((u) => ['A', u, u + 3.3, 4.15, 5.55, 0.06, 'frosted', 0.08])],
  pictures: { lobby: [360, 220, lobby], hotel: [480, 90, hotel], frosted: [330, 140, frosted] },
  glows: [['A', 10.2, 1.6, 4, 3, 2.4, 1.5]],
  street: [['bush', 'S', 12.2, 0.7, 1.2], ['mulberry', 'W', 13.5, 3, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_22': { 31062: wedge, 22218: brown, 28478: stilts, 21871: achillion } };
