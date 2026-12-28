// Δημητρίου Σούτσου with Αναστάσιου Τσόχα, measured on panoramas of 2022 (Mapillary 391736336431871, 423433373220604, 445208607543625, 1140871473185050, 313653004225004, 369632208420735,
// 425534009334869, 496750995456952, 727739178247915, 149163150931124, 1346588435768458): the clinic of blue glass with a café under it, its surgeries between concrete pillars, an office house of stone, the flats with blue awnings behind it and the brick gymnasium of a school.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [1964, -1105];
const range = (n) => Array.from({ length: n }, (_, k) => k);
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** One small picture over a large wall: how many fit is rounded, so that none is cut. */
const tiled = (f, u0, u1, y0, y1, o, wide, high, pic) => {
  const n = Math.max(1, Math.round((u1 - u0) / wide)), m = Math.max(1, Math.round((y1 - y0) / high)), w = (u1 - u0) / n, h = (y1 - y0) / m;
  return range(n * m).map((k) => [f, u0 + (k % n) * w, u0 + ((k % n) + 1) * w, y0 + Math.floor(k / n) * h, y0 + (Math.floor(k / n) + 1) * h, o, pic]);
};
/** Glass as it stands in the photographs, with the sky in it: the shader's own panes would show rooms. */
const panes = (cols, rows, top, low, bar, seed) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.3, h), r = dice(seed); f.addColorStop(0, top), f.addColorStop(1, low), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let k = 0; k < cols * rows.length; k++) (g.fillStyle = r() < 0.5 ? `rgba(255,255,255,${0.12 * r()})` : `rgba(10,14,30,${0.25 * r()})`), g.fillRect(((k % cols) * w) / cols, rows[Math.floor(k / cols)] * h, w / cols, h);
  (g.fillStyle = bar); for (let k = 0; k <= cols; k++) g.fillRect((k * w) / cols - 1.5, 0, 3, h);
  for (const y of [...rows, 1]) g.fillRect(0, y * h - 2, w, 4);
};
/** Lines on a roller shutter, and on some a tag that nobody can read. */
const shutter = (col, line, tag, seed = 5) => (g, w, h) => {
  ground(g, w, h, col), (g.fillStyle = line); for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 2);
  if (!tag) return;
  const r = dice(seed * 911); g.lineCap = 'round', g.lineWidth = 4, g.strokeStyle = tag;
  for (let k = 0; k < 7; k++) { const x = w * (0.12 + 0.11 * k); g.beginPath(), g.moveTo(x, h * (0.45 + 0.3 * r())), g.bezierCurveTo(x + 30 * r(), h * 0.2, x - 20 * r(), h * 0.95, x + 26, h * (0.4 + 0.45 * r())), g.stroke(); }
};
const scribble = (col, seed) => (g, w, h) => {
  const r = dice(seed * 877); g.strokeStyle = col, g.lineWidth = 3, g.lineCap = 'round', g.beginPath(), g.moveTo(w * 0.08, h * 0.6);
  for (let k = 1; k < 9; k++) g.quadraticCurveTo(w * (0.1 * k + 0.12 * (r() - 0.5)), h * r(), w * (0.08 + 0.1 * k), h * (0.25 + 0.5 * r()));
  g.stroke();
};
/** The mark of the clinic: two strokes that make a cross. */
function cross(g, x, y, s, one, two) {
  g.save(), g.translate(x, y), g.lineCap = 'butt', g.lineWidth = s * 0.3;
  g.strokeStyle = two, g.beginPath(), g.moveTo(-s, 0), g.lineTo(s, -s * 0.12), g.stroke();
  g.strokeStyle = one, g.beginPath(), g.moveTo(-s * 0.1, -s * 1.1), g.quadraticCurveTo(s * 0.18, 0, -s * 0.05, s * 1.1), g.stroke(), g.restore();
}
/** The little temple of the health fund. */
function temple(g, x, y, s, col, name) {
  (g.fillStyle = col), g.beginPath(), g.moveTo(x - s, y - s * 0.35), g.lineTo(x, y - s), g.lineTo(x + s, y - s * 0.35), g.fill();
  for (let k = 0; k < 4; k++) g.fillRect(x - s * 0.8 + k * s * 0.45, y - s * 0.22, s * 0.24, s * 0.8);
  g.fillRect(x - s, y + s * 0.66, s * 2, s * 0.14); if (name) says(g, 'ΕΟΠΥΥ', x, y + s * 1.15, s * 2.2, 'plain', s * 0.56, col);
}

// ---- the clinic
const WHITE = 0xe9e6df, BOARDS = 0xf0eee8, ROWS = [0, 1, 2, 3].map((k) => 5.45 + 3.2 * k), WOOD = 0xb08a56;
function euroclinic(g, w, h) {
  ground(g, w, h, '#edebe5'), cross(g, h * 0.42, h * 0.5, h * 0.36, '#d8285e', '#b04c86');
  says(g, 'ΕΥΡΩΚΛΙΝΙΚΗ', w * 0.6, h * 0.42, w * 0.7, 'plain', h * 0.36, '#1d7c86'), says(g, 'ΑΘΗΝΩΝ', w * 0.78, h * 0.75, w * 0.3, 'plain', h * 0.22, '#5b6468');
}
const clinic = {
  name: 'soutsou-tsocha clinic', at: AT, seed: 7091, levels: 6, gf: 5.2, fh: 3.2, back: 1, first: 9, style: 5, paint: WHITE,
  ring: [[-24.8, 6.7, 2], [-21.8, 2.2, 2], [-29.1, -0.8, 0], [-21.8, -10, 1], [-10.5, -1.2, 1], [-14.3, 9.4, 0]],
  frames: { N: { wall: 3 }, E: { wall: 4 } },
  storeys: { 3: [[14.33, 'blind']], 4: [[11.27, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.2, 0, WHITE], ['E', 0, null, -0.8, 5.2, 0, WHITE]],
  panes: [['N', 1.3, 6.5, 0.1, 2.55, 0.04, BIG, CAFE, 2], ['E', 1.4, 4.6, 0.3, 2.5, 0.04, BIG, CAFE, 1], ['E', 5, 6.6, 0, 2.5, 0.04, SHOP, CAFE, 1], ['E', 7, 10.2, 0.3, 2.5, 0.04, BIG, CAFE, 1]],
  boxes: [
    ['N', 0, 14.33, 17.95, 19.15, -0.25, 0.1, WHITE], ['E', 0, 11.27, 17.95, 19.15, -0.25, 0.1, WHITE],
    ['N', 0, 14.33, 4.95, 5.4, 0, 0.14, WHITE], ['E', 0, 11.27, 4.95, 5.4, 0, 0.14, WHITE],
    // the open frame over the front on Σούτσου
    ['E', 0, 9.2, 20.8, 21.7, -0.5, 0.1, WHITE], ...[[0, 0.6], [5.1, 5.8], [8.6, 9.2]].map(([a, z]) => ['E', a, z, 19.15, 20.8, -0.5, 0.1, WHITE]),
    ['N', 6.6, 8.3, -0.6, 3.2, 0, 0.14, BOARDS], ['N', 0, 1.25, -0.6, 4.95, 0, 0.12, BOARDS], ['E', 10.3, 11.4, -0.6, 4.95, 0, 0.12, BOARDS], ['E', 0, 1.3, -0.6, 3.2, 0, 0.12, BOARDS],
    // the fence of the café, with its little posts
    ['E', 0.05, 4.4, -0.3, 1, 2.1, 2.2, BOARDS], ['E', 0.05, 4.4, 1, 1.32, 2.1, 2.2, WOOD], ['E', 0.05, 0.15, -0.3, 1, 0, 2.1, BOARDS], ['N', 5.5, 5.6, -0.3, 1, 0, 2.1, BOARDS], ['N', 5.5, 5.6, 1, 1.32, 0, 2.1, WOOD],
    ...[0.1, 1.5, 2.9, 4.3, 6.2, 7.6, 9, 10.4, 11.8].map((u) => ['E', u, u + 0.07, 1.32, 2, 2.12, 2.18, 0xf4f3f0]), ...[0.4, 1.8, 3.2, 4.6].map((u) => ['N', u, u + 0.07, 1.32, 2, 2.12, 2.18, 0xf4f3f0]),
    ['N', -1.9, -0.4, -0.3, 1.25, 2.25, 2.8, 0xeceae6],
  ],
  sweeps: [
    { path: [['E', 0.05], ['E'], ['N', 7]], col: 0xe4dccf, profile: [[0, 3.12], [2.55, 2.6], [2.57, 2.76], [0, 3.3]] },
    { path: [['E', 6.2], ['E'], ['N', 5.6]], col: BOARDS, profile: [[2.1, -0.3], [2.2, -0.3], [2.2, 1], [2.1, 1]] }, { path: [['E', 6.2], ['E'], ['N', 5.6]], col: WOOD, profile: [[2.1, 1], [2.2, 1], [2.2, 1.32], [2.1, 1.32]] },
  ],
  boards: [
    ...ROWS.flatMap((y) => [['N', 0.9, 12.9, y, y + 2.5, 0.05, 'sky'], ['E', 0.5, 10.9, y, y + 2.5, 0.05, 'sky']]),
    ['N', 0.6, 5.4, 17.75, 19.05, 0.13, 'sign', 0.7], ['E', 6.2, 11, 17.75, 19.05, 0.13, 'sign', 0.7],
    ['N', 1.9, 7.8, 3.5, 4.8, 0.05, 'strip'], ['E', 1.5, 5.6, 3.5, 4.8, 0.05, 'strip'], ['E', 6.2, 9.6, 3.5, 4.8, 0.05, 'strip'], ['N', 11.7, 13.3, 3.5, 4.8, 0.05, 'pale'],
    ['N', 8.5, 11.2, 3.3, 4.85, 0.05, 'louvre'], ['N', 8.5, 11.2, -0.1, 2.95, 0.05, 'cave'], ['N', 11.7, 13.3, 0, 2.4, 0.05, 'steel'], ['E', 0.15, 1.3, 3.5, 4.8, 0.05, 'pale'],
  ],
  pictures: {
    sky: [480, 104, panes(12, [0, 0.42], '#4f7fc4', '#a9c3dc', '#59636f', 3)], strip: [280, 64, panes(4, [0, 0.6], '#b9c4b4', '#d8dccb', '#f1efe9', 8)], pale: [80, 64, panes(2, [0], '#b5b1a4', '#cfcabb', '#efede7', 9)],
    sign: [420, 114, euroclinic], louvre: [160, 92, shutter('#57504a', '#24211f')], steel: [96, 140, panes(2, [0], '#85868a', '#97979a', '#4b4c4f', 4)],
    cave: [128, 144, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#26241f'), f.addColorStop(1, '#5d5952'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#17161a'), g.fillRect(w * 0.28, h * 0.25, w * 0.44, h * 0.5); }],
  },
  // the row by the kerb before the next house, whose own front stays as the map has it
  street: [20.6, 22.4, 24.2, 27.5].map((u) => ['mulberry', 'N', u, 1.4, 0.6]),
  glows: [['N', 3.8, 1.2, 3, 2.6, 2, 1.2], ['E', 5.6, 1.2, 4, 2.6, 2, 1.2]],
};

// ---- its surgeries: six bays on Σούτσου, five on Τσόχα
const STONE = 0xbdb4a5, BRONZE = 0x2c2728, BULGE = 0x67615b, NAVY = '#26415f', RED = '#a8283a';
const BAYS = { E: [26.19, 6], S: [17.93, 5] }, bay = (s, k) => { const [l, n] = BAYS[s], w = l / n; return [s, k * w + 0.32, (k + 1) * w - 0.32]; };
const bays = (f) => ['E', 'S'].flatMap((s) => range(BAYS[s][1]).flatMap((k) => f(...bay(s, k), k)));
const panel = (back, list, fund) => (g, w, h) => {
  ground(g, w, h, back); (g.fillStyle = 'rgba(0,0,0,.22)'), g.fillRect(0, 0, w, h * 0.25);
  if (fund) temple(g, w * 0.17, h * 0.1, h * 0.07, '#f1f3f4', true), says(g, 'Εκτελούνται συνταγές ΕΟΠΥΥ', w * 0.62, h * 0.13, w * 0.66, 'plain', h * 0.075, '#f1f3f4');
  else cross(g, w * 0.17, h * 0.12, h * 0.06, '#fff', '#e6e6ea'), says(g, 'ΠΟΛΥΙΑΤΡΕΙΟ', w * 0.52, h * 0.085, w * 0.55, 'plain', h * 0.08, '#fff'), says(g, 'ΕΥΡΩΚΛΙΝΙΚΗΣ', w * 0.535, h * 0.17, w * 0.58, 'plain', h * 0.08, '#fff');
  g.strokeStyle = 'rgba(245,247,250,.9)', g.lineWidth = 2.5, g.lineJoin = 'round';
  if (list) list.forEach((t, k) => { g.beginPath(), g.arc(w * 0.27, h * (0.36 + 0.09 * k), 3, 0, 7), g.stroke(); says(g, t, w * 0.55, h * (0.36 + 0.09 * k), w * 0.5, 'plain', h * 0.072, '#f4f5f7'); });
  else for (let k = 0; k < 5; k++) { const y = h * (0.36 + 0.09 * k); g.beginPath(), g.arc(w * 0.22, y, 3, 0, 7), g.stroke(), g.beginPath(), g.moveTo(w * 0.27, y); for (let x = 0; x < 12 + ((k * 5) % 7); x++) g.lineTo(w * (0.28 + 0.025 * x), y + (x % 2 ? -5 : 5)); g.stroke(); }
  // the line along the foot runs through a calendar and into a bubble
  g.beginPath(), g.moveTo(0, h * 0.9), g.lineTo(w * 0.3, h * 0.9), g.lineTo(w * 0.3, h * 0.78), g.lineTo(w * 0.45, h * 0.78), g.lineTo(w * 0.45, h * 0.9), g.lineTo(w * 0.68, h * 0.9), g.lineTo(w * 0.72, h * 0.95), g.lineTo(w * 0.76, h * 0.9), g.lineTo(w, h * 0.9), g.stroke();
  g.strokeRect(w * 0.64, h * 0.79, w * 0.2, h * 0.09), says(g, 'Διάγνωση', w * 0.74, h * 0.835, w * 0.18, 'plain', h * 0.045, '#f4f5f7');
  (g.fillStyle = '#17181b'); for (const x of [0.02, 0.14, 0.86, 0.97]) g.fillRect(w * x, h * 0.26, 4, h);
  g.fillRect(0, h * 0.245, w, 5);
};
function banner(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4a4568'), f.addColorStop(1, '#3d4078'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  ['#8f6a62', '#6a6d86', '#a8705a', '#66708c', '#9a6a64'].forEach((c, k) => { (g.fillStyle = c), g.fillRect(w * 0.04, h * (0.04 + 0.07 * k), w * 0.92, h * 0.045); });
  cross(g, w * 0.17, h * 0.43, w * 0.09, '#cfd0dc', '#b9bbcf'), says(g, 'ΠΟΛΥΙΑΤΡΕΙΟ', w * 0.6, h * 0.42, w * 0.6, 'plain', w * 0.095, '#c9cbdd'), says(g, 'ΕΥΡΩΚΛΙΝΙΚΗΣ', w * 0.61, h * 0.447, w * 0.62, 'plain', w * 0.095, '#c9cbdd');
  says(g, 'ΣΗΜΕΙΟ Δ.Υ.Ο.', w * 0.5, h * 0.55, w * 0.86, 'plain', w * 0.15, '#c9cbdd'), says(g, 'ΣΥΜΒΕΒΛΗΜΕΝΟ', w * 0.5, h * 0.66, w * 0.8, 'plain', w * 0.1, '#c9cbdd'), says(g, 'ΜΕ', w * 0.72, h * 0.7, w * 0.3, 'plain', w * 0.1, '#c9cbdd'), temple(g, w * 0.66, h * 0.82, w * 0.17, '#c9cbdd', true);
}
const surgeries = {
  name: 'soutsou-tsocha surgeries', at: AT, seed: 7096, levels: 5, gf: 5.6, fh: 3, back: 0, first: 9, style: 5, paint: 0x4a4443,
  ring: [[2, -36.2, 1], [-4.26, -10.77, 1], [-8.78, -10.15, 1], [-23.2, -20.8, 0], [-19.7, -27.1, 2], [-17.5, -25.1, 2], [-11.9, -34.4, 2], [-6.2, -31.3, 2], [-4.5, -37.5, 0]],
  frames: { E: { wall: 0 }, C: { wall: 1 }, S: { wall: 2 } },
  storeys: { 0: [[26.19, 'blind']], 1: [[4.56, 'blind']], 2: [[17.93, 'blind']] },
  plain: [['E', 0, null, -0.8, 5.6, 0, BRONZE], ['C', 0, null, -0.8, 5.6, 0, BRONZE], ['S', 0, null, -0.8, 5.6, 0, BRONZE]],
  panes: [['C', 0.6, 3.96, 0.1, 3, 0.04, BIG, OFFICE]],
  boxes: [
    ...['E', 'S'].flatMap((s) => range(BAYS[s][1] + 1).map((k) => { const c = Math.min(BAYS[s][0] - 0.28, Math.max(0.28, (k * BAYS[s][0]) / BAYS[s][1])); return [s, c - 0.27, c + 0.27, -0.8, 17.9, 0, 0.78, STONE]; })),
    ...bays((s, a, z) => [[s, a + 0.05, z - 0.05, 5.6, 17.55, 0, 0.5, BRONZE], [s, a + 0.02, z - 0.02, 3.05, 4.25, 0, 0.62, BULGE], ...[0.25, 0.5, 0.75].map((t) => [s, a + (z - a) * t - 0.08, a + (z - a) * t + 0.08, 3.08, 3.2, 0.62, 0.85, 0x1b1a1b])]),
    ['E', 0, 26.19, 17.55, 17.8, 0, 0.45, BRONZE], ['S', 0, 17.93, 17.55, 17.8, 0, 0.45, BRONZE], ['C', 0.05, 4.51, 4.1, 17.7, 0, 0.14, 0x2f3052],
  ],
  boards: [
    ...bays((s, a, z) => [[s, a + 0.1, z - 0.1, 5.7, 17.45, 0.53, 'bay'], [s, a, z, 4.3, 5.5, 0.05, 'dark']]),
    ['S', ...bay('S', 0).slice(1), -0.1, 3, 0.05, 'garage'], ['S', ...bay('S', 1).slice(1), 0, 3, 0.05, 'door'], ['S', ...bay('S', 2).slice(1), 0.05, 3.03, 0.1, 'fund', 0.1], ['S', ...bay('S', 3).slice(1), 0.05, 3.03, 0.1, 'red', 0.1], ['S', ...bay('S', 4).slice(1), 0.05, 3.03, 0.1, 'red', 0.1],
    ...['blue', 'fund', 'red', 'green', 'red', 'red'].map((p, k) => ['E', ...bay('E', k).slice(1), 0.05, 3.03, 0.1, p, 0.1]),
    ['C', 0.1, 4.46, 4.15, 17.6, 0.17, 'banner'], ['C', 1.1, 3.4, 2.35, 2.75, 0.09, 'letters', 0.8],
  ],
  pictures: {
    bay: [120, 440, panes(2, range(8).map((k) => k / 8 + (k % 2 ? 0.03 : 0)), '#4a4c6b', '#5a4a3c', '#1b191b', 21)], dark: [150, 56, panes(2, [0], '#2b2a2e', '#4b4038', '#151416', 6)],
    garage: [140, 130, shutter('#3b3331', '#231f1e')], door: [150, 140, (g, w, h) => { ground(g, w, h, '#2b2928'), (g.fillStyle = '#4a4745'), g.fillRect(w * 0.24, h * 0.26, w * 0.25, h * 0.74), g.fillRect(w * 0.51, h * 0.26, w * 0.25, h * 0.74), (g.fillStyle = '#c9c8c4'), g.fillRect(w * 0.455, h * 0.42, 3, h * 0.4), g.fillRect(w * 0.53, h * 0.42, 3, h * 0.4), (g.fillStyle = '#dfe6de'), g.fillRect(w * 0.08, h * 0.42, 10, 8); }],
    blue: [290, 250, panel(NAVY)], fund: [290, 250, panel(NAVY, ['Μικροβιολογικό', 'Βιοχημικό', 'Αιματολογικό', 'Ανοσολογικό'], true)], red: [290, 250, panel(RED)], green: [290, 250, panel('#1f5e4c')], banner: [230, 710, banner],
    letters: [230, 40, (g, w, h) => { ground(g, w, h, '#17181d'), says(g, 'ΕΥΡΩΚΛΙΝΙΚΗ', w / 2, h * 0.55, w * 0.9, 'plain', 27, '#3ca4d8'); }],
  },
  glows: [['E', 9, 1.4, 4, 0.9, 1, 1.5], ['S', 13, 1.4, 4, 1.6, 0.9, 1]],
};

// ---- the office house of stone
const SAND = 0xcdb999, SOOT = '#5d5a55';
const stone = {
  name: 'soutsou-tsocha stone', at: AT, seed: 23196, levels: 5, gf: 4, fh: 3.2, back: 0, first: 9, style: 5, paint: SAND,
  ring: [[22.1, -16.7, 2], [19.8, -11, 2], [24.7, -8.1, 0], [19.6, -0.5, 1], [13.7, -4.2, 2], [12.2, -2.2, 1], [5.9, -5.4, 1], [10, -19.8, 0]],
  frames: { K: { wall: 3 }, T: { wall: 4 }, S: { wall: 5 }, W: { wall: 6 } },
  storeys: { 3: [[6.96, 'blind', { tint: 0xc9bb9f }]], 4: [[2.5, 'blind']], 5: [[7.07, 'blind']], 6: [[14.97, 'blind']] },
  plain: [['K', 0, null, -0.8, 4, 0, 0xc2b08e], ['T', 0, null, -0.8, 4, 0, SAND], ['S', 0, null, -0.8, 4, 0, SAND], ['W', 0, null, -0.8, 4, 0, SAND]],
  panes: [],
  street: [['clear', 'S', 5.8, 5.4, 1, 'tree'], ['clear', 'S', 4.6, 13.4, 1.5, 'tree'], ['orange', 'S', 3.7, 4.6]],
  boxes: [
    ['W', 0, 14.97, 16.7, 17.6, -0.25, 0.04, SAND], ['S', 0, 7.07, 16.7, 17.6, -0.25, 0.04, SAND], ['T', 0, 2.5, 16.7, 17.6, -0.25, 0.04, SAND],
    // the beam over the shutters, the shelves that cut the glass, and the roof over it
    ['W', 6.2, 12.05, 2.9, 3.3, 0, 0.22, 0x5f605c], ['W', 2.3, 3.9, 2.9, 3.1, 0, 0.14, 0x5f605c], ...[4.45, 5.3, 6.5, 7.65, 8.5, 9.7, 10.85, 11.7, 12.9, 14.05, 14.9].map((y) => ['W', 6.35, 11.95, y, y + 0.09, 0.02, 0.24, 0x4c4a47]), ['W', 6.2, 12.05, 16.35, 16.6, 0, 0.4, 0x5a5249],
    ['S', 0.9, 5.6, 2.75, 3.1, 0, 0.16, 0x67695f], ['S', 0.9, 1.2, -0.6, 2.75, 0, 0.12, 0x67695f],
    ...[0, 1, 2, 3].flatMap((k) => [['S', 0.6, 5.4, 6.75 + 3.2 * k, 6.85 + 3.2 * k, 0, 0.12, 0xb8a484], ['S', 0.6, 5.4, 5.3 + 3.2 * k, 5.4 + 3.2 * k, 0, 0.12, 0xb8a484]]),
    // lamps like cups along the wall
    ...[1.4, 4.6, 5.6, 12.6, 14.2].map((u) => ['W', u, u + 0.14, 4.3, 4.45, 0, 0.3, 0x55524d]), ...[1.4, 3, 4.6, 6.1].map((u) => ['S', u, u + 0.14, 4.3, 4.45, 0, 0.3, 0x55524d]),
    // the insurance office next to it: a box of glass, a ramp and a garage
    ['K', 0.9, 6.7, 3.4, 16.3, 0, 0.45, 0x6e5e56], ['K', 0.1, 3, 2.75, 2.85, 0, 1.2, 0x4d4744], ['K', 0.2, 2.6, -0.4, 0.55, 0, 1.2, 0xb9ab8c], ['K', 2.9, 3.15, -0.4, 0.95, 0, 1.4, 0xb9ab8c],
  ],
  boards: [
    ['W', 6.4, 11.9, 3.35, 16.35, 0.05, 'wall'], ...[0, 1, 2, 3].flatMap((k) => [['W', 2.5, 3.7, 5.1 + 3.2 * k, 6.4 + 3.2 * k, 0.05, 'slit'], ['S', 0.6, 5.4, 5.4 + 3.2 * k, 6.75 + 3.2 * k, 0.05, 'ribbon']]),
    ['W', 6.3, 9.2, -0.1, 2.9, 0.05, 'grey'], ['W', 9.25, 11.95, -0.1, 2.9, 0.05, 'painted'], ['W', 2.4, 3.8, -0.1, 2.9, 0.05, 'grey'], ['S', 1.2, 5.5, -0.1, 2.75, 0.05, 'camouflage'],
    ['W', 12.75, 14.2, 2.75, 4.2, 0.04, 'mask'], ['W', 12.4, 14.6, 1, 2.1, 0.03, 'rust'], ['W', 0.4, 2.1, 0.7, 1.9, 0.03, 'black'], ['W', 4.2, 6, 1.2, 2, 0.03, 'teal'],
    ...[0, 1, 2, 3].map((k) => ['K', 1, 6.6, 3.55 + 3.2 * k, 6.6 + 3.2 * k, 0.48, 'brown']), ['K', 0.4, 2.6, 0.55, 2.7, 0.05, 'roller'], ['K', 3.4, 6.5, -0.1, 3.1, 0.05, 'roller'],
  ],
  pictures: {
    wall: [180, 420, panes(6, [0, 0.065, 0.16, 0.25, 0.31, 0.41, 0.5, 0.565, 0.66, 0.75, 0.81, 0.91], '#b3b6b4', '#5e5c56', '#5b5852', 31)], slit: [70, 76, panes(2, [0], '#8d9a9f', '#625b52', '#5a544c', 7)], ribbon: [240, 68, panes(5, [0], '#6f8093', '#a9b0a8', '#b7a78d', 14)],
    grey: [140, 140, shutter('#77766f', '#4e4d49')], painted: [140, 140, shutter('#4f7864', '#2f4d40', '#7e3a34', 4)], camouflage: [220, 140, shutter('#4c453c', '#2c2824', '#75695a', 8)], roller: [140, 140, shutter('#7d6a57', '#5d4d3f')],
    brown: [220, 120, (g, w, h) => { panes(2, [0, 0.55], '#4a525c', '#38332f', '#6e5e56', 17)(g, w, h); (g.fillStyle = '#6e5e56'); for (const x of [0, 0.485, 0.97]) g.fillRect(w * x, 0, w * 0.035, h); g.fillRect(0, h * 0.94, w, h * 0.06); }],
    // a drawing in black and white that somebody has pasted up
    mask: [150, 150, (g, w, h) => { ground(g, w, h, '#c9c7c0'); const r = dice(77); for (let k = 0; k < 420; k++) { const x = r(), y = r(); (g.fillStyle = r() < 0.6 ? '#4b4a4a' : '#8b8984'), g.fillRect(w * (0.5 + (x < 0.5 ? -1 : 1) * 0.46 * y), h * r(), 3 + 6 * r(), 3); } (g.fillStyle = '#e4e2da'), g.beginPath(), g.ellipse(w * 0.5, h * 0.55, w * 0.2, h * 0.28, 0, 0, 7), g.fill(); (g.fillStyle = '#2b2a2b'); for (const x of [0.41, 0.59]) g.beginPath(), g.ellipse(w * x, h * 0.48, 9, 6, 0, 0, 7), g.fill(); g.fillRect(w * 0.42, h * 0.68, w * 0.16, 4); }],
    rust: [150, 76, (g, w, h) => (ground(g, w, h, '#cbb797'), scribble('#8a4a44', 5)(g, w, h), scribble('#3f7a70', 9)(g, w, h))], black: [130, 90, (g, w, h) => (ground(g, w, h, '#cbb797'), scribble(SOOT, 12)(g, w, h))], teal: [130, 60, (g, w, h) => (ground(g, w, h, '#cbb797'), scribble('#4d8f7f', 23)(g, w, h))],
  },
};

// ---- the gymnasium
const BRICK = 0xa3614c, CREAM = 0xd9cda9, STEEL = 0x5b5e63;
const PANELS = [[2.1, 7.7], [9.7, 15.3], [17.2, 22.7]];
const pale = [13.2, 22.38];
const bricks = (g, w, h) => {
  ground(g, w, h, '#b9917f'); const r = dice(41);
  for (let j = 0; j * 5 < h; j++) for (let i = -1; i < 9; i++) { const c = 0.82 + 0.34 * r(); (g.fillStyle = `rgb(${163 * c | 0},${92 * c | 0},${70 * c | 0})`), g.fillRect(i * 15.75 + (j % 2) * 7.9, j * 5, 14.6, 4); }
};
const school = {
  name: 'soutsou-tsocha school', at: AT, seed: 24019, levels: 6, gf: 4.1, fh: 3.1, back: 0, first: 9, style: 5, paint: BRICK,
  ring: [[23.8, 25.5, 1], [32.7, 28.7, 0], [25.8, 38.1, 2], [20.8, 40.2, 2], [19.8, 45.8, 0], [-4.2, 40.4, 1], [1.3, 18.7, 1]],
  frames: { N: { wall: 6 }, X: { wall: 0 }, W: { wall: 5 } },
  storeys: { 0: [[9.46, 'blind', { tint: 0xd8b99a }]], 5: [[pale[0], 'blind'], [pale[1], 'blind', { tint: CREAM }]], 6: [[23.5, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.1, 0, BRICK], ['X', 0, null, -0.8, 4.1, 0, 0xc98f72], ['W', 0, pale[0], -0.8, 4.1, 0, BRICK], ['W', pale[0], null, -0.8, 4.1, 0, CREAM]],
  panes: [...[1, 2].flatMap((k) => [['W', 15.2, 17.4, 4 + 3.1 * k - 3.1, 7.1 + 3.1 * k - 3.1, 0.04, WINDOW, 0, 1, k]]), ['X', 1.5, 8, 7.2, 10.3, 0.04, WINDOW, 0, 2, 2], ['X', 1.5, 8, 13.4, 16.5, 0.04, WINDOW, 0, 2, 4]],
  boxes: [
    ['N', 0, 23.5, 19.3, 19.9, -0.3, 0.12, BRICK], ['W', 0, pale[0], 19.3, 19.9, -0.3, 0.12, BRICK],
    // rain pipes with their funnels
    ...[1, 8.7, 16.2, 23.1].flatMap((u) => [['N', u - 0.08, u + 0.08, 0, 18.9, 0.1, 0.28, 0x9b9a9a], ['N', u - 0.2, u + 0.2, 18.9, 19.4, 0.08, 0.4, 0x7d7f82]]),
    // the galleries of steel along the side
    ...[[4.4, 12.2], [7.6, 12.2], [11.4, 13.4]].flatMap(([y, a], k) => [['W', a, 22.3, y, y + 0.25, 0, 1.7, k < 2 ? STEEL : CREAM]]), ...[12.2, 15.5, 18.8, 22.1].map((u) => ['W', u, u + 0.14, 0, 8.9, 1.56, 1.7, STEEL]),
    // the low wall of the fence and its posts
    ['N', 0, 25.6, -0.5, 0.75, 4.1, 4.3, 0xcfc9bd], ['N', 0, 25.6, 1.95, 2.1, 4.1, 4.3, 0xcfc9bd], ...range(14).map((k) => ['N', k * 1.94, k * 1.94 + 0.2, 0.75, 1.95, 4.1, 4.3, 0xcfc9bd]),
    ['W', -4.1, 22.3, -0.5, 0.75, 2.4, 2.6, 0xcfc9bd], ['W', -4.1, 22.3, 1.95, 2.1, 2.4, 2.6, 0xcfc9bd], ...range(14).map((k) => ['W', -4.1 + k * 2.02, -3.9 + k * 2.02, 0.75, 1.95, 2.4, 2.6, 0xcfc9bd]),
  ],
  rails: [['N', 0, 25.6, 0.75, 1.2, 4.2, 'bars', 0xcfc9bd], ['W', -4.1, 22.3, 0.75, 1.2, 2.5, 'bars', 0xcfc9bd], ['N', 0, 23.5, 19.9, 2.2, -0.2, 'net', 0x74787c], ['W', 0, pale[0], 19.9, 2.2, -0.2, 'net', 0x74787c],
    ['W', 12.2, 22.3, 4.65, 1.15, 1.66, 'bars', STEEL], ['W', 12.2, 22.3, 7.85, 1.15, 1.66, 'bars', STEEL], ['W', 13.4, 22.3, 11.65, 1.05, 1.66, 'bars', 0x8c9094]],
  boards: [
    ...PANELS.flatMap(([a, z]) => [['N', a, z, 9.8, 16.9, 0.05, 'slats'], ['N', a, z, 3.5, 9.75, 0.05, 'pale'], ['N', a + 0.9, z - 0.2, 0.3, 3.1, 0.05, 'shut']]),
    ...[[0, 2.05], [7.75, 9.65], [15.35, 17.15], [22.75, 23.48]].flatMap(([a, z]) => tiled('N', a, z, 0, 17, 0.03, 2, 3.8, 'brick')), ...tiled('N', 0, 23.48, 17, 19.3, 0.03, 2, 3.8, 'brick'),
    ['W', 2.8, 8.9, 0.4, 16.9, 0.05, 'pale'], ...tiled('W', 0.02, 2.75, 0, 17, 0.03, 2, 3.8, 'brick'), ...tiled('W', 8.95, pale[0], 0, 17, 0.03, 2, 3.8, 'brick'), ...tiled('W', 0.02, pale[0], 17, 19.3, 0.03, 2, 3.8, 'brick'),
    ['W', 13.5, 19.4, 11.8, 14.4, 0.05, 'glass'], ['W', 14.4, 15.5, 0, 2.2, 0.05, 'shut'],
  ],
  pictures: {
    brick: [126, 240, bricks], pale: [40, 60, (g, w, h) => ground(g, w, h, '#a59e92')], slats: [170, 220, (g, w, h) => { ground(g, w, h, '#24272d'), (g.fillStyle = '#6d7078'); for (let y = 0; y < h; y += 5) g.fillRect(0, y, w, 2); (g.fillStyle = 'rgba(20,22,28,.6)'); for (const x of [0.25, 0.5, 0.75]) g.fillRect(w * x, 0, 3, h); }],
    shut: [140, 90, shutter('#80807e', '#4a4b4d')], glass: [200, 90, panes(6, [0, 0.5], '#4c78b4', '#8fb0cf', '#3f4650', 13)],
  },
};

// ---- the flats with blue awnings. The photographs stand nearer to the wall than the map has it: measures on the front are drawn together to the place of the camera.
const TAWNY = 0x8f7a63, PLASTER = 0xe0dbd0, BLUE = 0x2f4163;
const flats = {
  name: 'soutsou-tsocha flats', at: AT, seed: 23187, levels: 6, gf: 4.4, fh: 3.05, back: 2, first: 1, paint: 0xa39585, slab: [0.32, 0xe4dfd5], flats: { rail: 'wall', iron: 0x4a5268, cloth: false },
  ring: [[22.7, -5.1, 2], [24.7, -3.6, 2], [27.8, -8.3, 2], [25.3, -10, 2], [29.6, -16.4, 2], [34.7, -13.1, 2], [37.7, -18, 2], [43.4, -13.7, 2], [44.5, -14.9, 2], [53.4, -9, 2], [45.9, 2.3, 2], [43.9, 1, 2], [41.4, 5.5, 2], [44.1, 7.3, 2], [38.1, 16.1, 1], [17.7, 2, 1], [19.6, -0.5, 0]],
  frames: { F: { wall: 14 }, R: { wall: 15 } },
  storeys: { 14: [[1.6, 'blind', { tint: PLASTER }], [8.6, 'flats'], [16.4, 'flats'], [24.8, 'flats']], 15: [[3.14, 'blind', { tint: PLASTER }]] },
  plain: [['F', 0, 4.6, -0.8, 4.4, 0, PLASTER], ['F', 4.6, 6.7, -0.8, 4.4, 0, 0xa3907a], ['F', 6.7, 12, -0.8, 4.4, 0, 0x55504a], ['F', 12, 15.7, -0.8, 4.4, 0, TAWNY], ['F', 15.7, 18, -0.8, 4.4, 0, 0xa3907a], ['F', 18, null, -0.8, 4.4, 0, PLASTER], ['R', 0, null, -0.8, 4.4, 0, PLASTER]],
  panes: [['F', 1.3, 4.3, 2.65, 3.95, 0.04, BIG, SMALL, 2], ['F', 13.9, 15.55, 2.85, 4.05, 0.04, BIG, SMALL, 2], ['F', 18.1, 20, 2.85, 4.05, 0.04, BIG, SMALL, 3], ['F', 20.5, 21.6, 2.85, 4.05, 0.04, BIG, SMALL, 2], ['F', 7.1, 8.9, 0, 2.6, 0.04, DOOR]],
  boxes: [['F', 12, 15.7, 1.95, 2.8, 0, 0.08, PLASTER], ['F', 6.55, 6.9, -0.8, 4.35, 0, 0.3, TAWNY], ['F', 11.85, 12.15, -0.8, 4.35, 0, 0.3, PLASTER], ['F', 0, 4.6, 1.42, 1.56, 0, 0.12, 0x6b5a4a], ['F', 16, 17, 3, 3.65, 0.02, 0.34, 0xd9d7d0]],
  cloths: [[2, 8.4, 7.3, 0.5], [8.5, 16, 7.3, 0.4], [16.8, 24.4, 7.3, 0.5], [2, 11.4, 10.35, 0.5], [11.9, 24.4, 10.35, 0.4], [2, 9, 13.4, 0.4], [16.8, 24.4, 13.4, 0.5]].map(([a, z, y, drop]) => ['F', a, z, y, 1.4, drop, BLUE]),
  rails: [['F', 1.3, 4.3, 2.65, 1.3, 0.1, 'bars', 0xd8d5cc]],
  boards: [['F', 0.8, 4.4, -0.1, 1.42, 0.05, 'garage'], ['F', 12.2, 15.6, -0.1, 1.92, 0.05, 'garage'], ['F', 18.1, 21.2, -0.1, 1.92, 0.05, 'garage'], ['F', 21.6, 24.5, -0.1, 1.92, 0.05, 'garage'], ['F', 9.2, 11.7, 0, 2.7, 0.05, 'marble'], ['F', 4.8, 6.4, 1.2, 2.2, 0.03, 'tag'], ['F', 16.6, 17.8, 0.9, 2.3, 0.03, 'tag']],
  pictures: { garage: [240, 130, shutter('#5f4a3d', '#3d2f28')], marble: [120, 130, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5f5f5e'), f.addColorStop(1, '#8b8a87'), (g.fillStyle = f), g.fillRect(0, 0, w, h); }], tag: [120, 100, (g, w, h) => (ground(g, w, h, '#a3907a'), scribble('#4b4a4d', 31)(g, w, h))] },
  street: [...[[-0.1, 12.6], [0, 5.4], [7.4, 12.7], [7.5, 5.5], [14.9, 12.8], [15, 5.7]].map(([u, o]) => ['clear', 'F', u, o, 1.5, 'tree']), ['orange', 'F', 0.4, 3.7], ['orange', 'F', 6.6, 3.7], ['orange', 'F', 10.1, 3.7]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '25_22': { 7091: clinic, 7096: surgeries, 23196: stone, 24019: school, 23187: flats } };
