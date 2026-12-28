// Βασιλίσσης Σοφίας with Κουμπάρη and Ηρώδου Αττικού, across from the Benaki museum, measured on panoramas of 2021 and 2022 (Mapillary 621775916053109, 587875656451778, 1297581777666994, 848143886546826,
// 517826156798869, 358332503090959, 495611828780730, 361257952600231, 686341312586863, 199237142449536, 249158270717086). Trees hide the lower floors on the avenue: what stands there follows the side of Κουμπάρη. The museum is the game's own; its garden wall towards the street is made here, round a block that hides inside it.
import { BIG, DOOR, OFFICE, WINDOW, ground, says } from './draw.js';

const AT = [506, -14], FRENCH = 3;
const range = (n) => Array.from({ length: n }, (_, k) => k);

/** The windows of the wall shader sit small in the middle of a bay; here each pane is a window to its very edges, so it is drawn. */
const leaves = (n, state, frame, shade) => (g, w, h) => {
  ground(g, w, h, frame); const a = 5, b = 5, f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#55626c'), f.addColorStop(0.5, '#2b3239'), f.addColorStop(1, '#414b54'), (g.fillStyle = f), g.fillRect(a, b, w - 2 * a, h - 2 * b);
  if (state === 'c') { (g.fillStyle = '#c9bda4'), g.fillRect(a, b, (w - 2 * a) * 0.36, h - 2 * b), g.fillRect(w * 0.66, b, w * 0.34 - a, h - 2 * b), (g.fillStyle = 'rgba(80,66,48,.3)'); for (let x = a + 3; x < w - a; x += 7) if (x < w * 0.38 || x > w * 0.66) g.fillRect(x, b, 2, h - 2 * b); }
  (g.fillStyle = frame); for (let k = 1; k < n; k++) g.fillRect((w * k) / n - 3, 0, 6, h);
  const shut = { h: 0.45, s: 0.93 }[state] ?? 0.12; (g.fillStyle = shade), g.fillRect(a, b, w - 2 * a, (h - 2 * b) * shut), (g.fillStyle = 'rgba(60,58,52,.35)'); for (let y = b; y < b + (h - 2 * b) * shut; y += 5) g.fillRect(a, y, w - 2 * a, 1.5);
};
const glazed = (p, frame = '#e6e3da', shade = '#c4c0b4') => {
  const drawn = p.panes.filter((q) => q[6] === WINDOW || q[6] === FRENCH), boards = [], pictures = {};
  drawn.forEach(([f, a, z, y0, y1, o, , , n = 1, k = 0], i) => range(n).forEach((j) => {
    const w = (z - a) / n, edge = n > 1 ? 0.25 : 0, m = Math.min(4, Math.max(2, Math.round((w - 2 * edge) / 0.7))), state = 'dchdsdchsd'[(i * 3 + j * 7 + k * 5) % 10], name = `w${m}${state}${y1 - y0 > 2.2 ? 't' : ''}`;
    pictures[name] ??= [m * 38, y1 - y0 > 2.2 ? 116 : 84, leaves(m, state, frame, shade)], boards.push([f, a + j * w + edge, a + (j + 1) * w - edge, y0, y1, o, name, state === 'c' && (i + k) % 2 ? 0.35 : 0]);
  }));
  return { ...p, panes: p.panes.filter((q) => !drawn.includes(q)), boards: [...p.boards, ...boards], pictures: { ...p.pictures, ...pictures } };
};
/** The avenue climbs: the pavement before some fronts lies well above or below the middle height of the house, from which y counts. Everything on them moves with it, and what stands in the ground goes on doing so. */
const rise = (p, by, fronts = Object.keys(p.frames)) => {
  const on = (q) => fronts.includes(q[0]), wall = (l = []) => l.map((q) => (on(q) ? [...q.slice(0, 3), q[3] < -0.35 ? q[3] : q[3] + by, q[4] + by, ...q.slice(5)] : q)), foot = (l = []) => l.map((q) => (on(q) ? [...q.slice(0, 3), q[3] + by, ...q.slice(4)] : q));
  return { ...p, gf: p.gf + by, plain: p.plain.map((q) => [...q.slice(0, 4), p.gf + by, ...q.slice(5)]), panes: wall(p.panes), boxes: wall(p.boxes), boards: wall(p.boards), rails: foot(p.rails), cloths: foot(p.cloths), glows: foot(p.glows) };
};
/** A window with a frame of plaster round it. */
const around = (f, u, wide, y, high, col, o = 0) => [f, u - wide / 2 - 0.14, u + wide / 2 + 0.14, y - 0.12, y + high + 0.16, o, o + 0.05, col];
const pane = (f, u, wide, y, high, storey, layer = WINDOW, o = 0.07) => [f, u - wide / 2, u + wide / 2, y, y + high, o, layer, 0, 1, storey];

const TAUPE = 0xa89a8b, TRIM = 0xb2a697, IRON = 0x2c2a28, MARBLE = 0xd3cabb;
const up = (k) => 3 + 3.3 * k;
const mansionS = [2.1, 4, 16.6, 18.5].flatMap((u) => range(4).map((k) => ['S', u, 1.3, up(k) + 0.95, 1.6, k + 1])).concat([[7.9, 0.9], [10.1, 2], [12.3, 0.9]].flatMap(([u, w]) => range(4).map((k) => ['S', u, w, up(k) + 0.5, 2.05, k + 1])));
const mansionW = [2.9, 5.9, 8.9].flatMap((u) => range(4).map((k) => ['W', u, 1.3, up(k) + 0.95, 1.6, k + 1])).filter(([, u, , , , k]) => u !== 5.9 || k > 1).concat([13.9, 17.2].flatMap((u) => range(4).map((k) => ['W', u, 1.3, up(k) + (k ? 0.15 : 0.95), k ? 2.35 : 1.6, k + 1])), [13.9, 17.2].map((u) => ['W', u, 1.2, 0.8, 1.4, 0]));
const FRAME = '#4a4744', strokes = (g, x, y, w, n, step, col) => { g.fillStyle = col; range(n).forEach((k) => g.fillRect(x + (w * ((k * 3) % 4)) / 24, y + k * step, w * (1 - ((k * 3) % 4) / 12), step * 0.4)); };
const posters = {
  hours: [84, 156, (g, w, h) => { ground(g, w, h, FRAME), (g.fillStyle = '#f0efec'), g.fillRect(5, 5, w - 10, h - 10), (g.fillStyle = '#7e8f9f'), g.fillRect(5, 5, w - 10, 20), (g.fillStyle = '#a0604a'), g.fillRect(5, 25, w - 10, 20), strokes(g, 18, 56, w - 36, 11, 7, '#9a9a98'), (g.fillStyle = '#55524f'), g.fillRect(w / 2 - 7, 136, 14, 13); }],
  wifi: [84, 156, (g, w, h) => { ground(g, w, h, FRAME), (g.fillStyle = '#f3f4f4'), g.fillRect(5, 5, w - 10, h - 10); (g.strokeStyle = '#2a2c30'), (g.lineWidth = 4), [6, 13, 20].forEach((q) => (g.beginPath(), g.arc(w / 2, 40, q, -2.4, -0.74), g.stroke())); says(g, 'WIND', w / 2, 56, w * 0.7, 'plain', 22, '#1f5c9c', 800), says(g, 'hotspot', w / 2, 73, w * 0.6, 'plain', 13, '#3a6ea5'), strokes(g, 16, 88, w - 32, 6, 7, '#8d9aa6'); }],
  poppies: [126, 156, (g, w, h) => { ground(g, w, h, FRAME), (g.fillStyle = '#cdd6d2'), g.fillRect(5, 5, w - 10, h - 10), (g.fillStyle = '#8d9f92'), g.fillRect(5, 74, w - 10, 48), (g.fillStyle = '#b77a86'), g.fillRect(12, 48, 34, 44), (g.fillStyle = '#e7c62c'), g.fillRect(5, 124, w - 10, 27);
    for (const [x, y] of [[70, 74], [96, 66], [88, 86]]) (g.fillStyle = '#eef0ea'), g.fillRect(x - 3, y, 6, 58), (g.fillStyle = '#cf2f24'), g.beginPath(), g.ellipse(x, y, 13, 9, 0, 0, 7), g.fill();
    (g.fillStyle = '#b3202c'), g.fillRect(5, 5, 50, 34), says(g, 'BENAKI', 30, 17, 42, 'plain', 11, '#fff'), says(g, 'MUSEUM', 30, 29, 42, 'plain', 11, '#fff'); }],
  show: [576, 156, (g, w, h) => { ground(g, w, h, FRAME), (g.fillStyle = '#b9d3cf'), g.fillRect(5, 5, w - 10, h - 10), (g.fillStyle = '#8fb5bb'), g.fillRect(5, 108, w - 10, 43), (g.fillStyle = '#c08a52'), g.fillRect(212, 92, 48, 36), (g.fillStyle = '#26343a'), g.beginPath(), g.ellipse(236, 74, 23, 18, 0, 0, 7), g.fill(), g.beginPath(), g.arc(233, 46, 14, 0, 7), g.fill(), strokes(g, 330, 32, 120, 3, 20, '#4b6468'), strokes(g, 24, 126, 70, 2, 9, '#4b6468'); }],
  yellow: [280, 156, (g, w, h) => { ground(g, w, h, FRAME), (g.fillStyle = '#f0cf1f'), g.fillRect(5, 5, w - 10, h - 10), strokes(g, 24, 30, 120, 4, 20, '#4a4320'); }],
};
const SLAB = 0xa3a5a4, HEDGE = 0x33451f, FOOT = -0.5;
/** Only what stands round the famous building, which landmarks.js draws. A portrait has to have a house: this one is a plain block, 0.3 m inside the walls of the museum and lower than they are, so that nobody sees it. */
const museum = {
  name: 'sofias-koumpari garden', at: AT, seed: 29487, levels: 2, gf: 4, fh: 3, back: 0, first: 9, style: 5, paint: 0xf7f5ef,
  ring: [[-3.96, -29.34, 1], [-21.76, -31.76, 1], [-21.16, -36.36, 1], [-28.26, -37.34, 1], [-28.76, -33.34, 1], [-37.16, -34.55, 1], [-34.14, -57.16, 1], [-0.84, -52.64, 1]],
  frames: { F: { wall: 0 }, M: { wall: 0, from: [-19.5, 12.2], to: [19.8, 12.2] }, K: { wall: 0, from: [20, 12.2], to: [18.7, 0.6] } },
  storeys: { 0: [[17.96, 'blind']], 1: [[4.64, 'blind']], 2: [[7.17, 'blind']], 3: [[4.03, 'blind']], 4: [[8.49, 'blind']], 5: [[22.81, 'blind']], 6: [[33.61, 'blind']], 7: [[23.51, 'blind']] },
  plain: [], panes: [],
  boxes: [
    ...[['M', 0, 39.3], ['K', 0.3, 4.2], ['K', 7.1, 11.5]].flatMap(([f, a, z]) => [[f, a, z, -1.9, FOOT + 1.85, -0.4, 0, SLAB], [f, a, z, -1.9, FOOT + 0.55, 0, 0.06, 0xaaa493], [f, a, z, FOOT + 1.85, FOOT + 1.97, -0.45, 0.06, 0xc9c2b2], [f, a, z, FOOT + 1.97, FOOT + 3.5, -0.75, -0.3, HEDGE]]),
    ...[['K', -0.35, 0.35, 0.3], ['K', 4.1, 4.7, 0.1], ['K', 6.6, 7.2, 0.1], ['M', -0.6, 0.1, 0.2]].flatMap(([f, a, z, o]) => [[f, a, z, -1.9, FOOT + 3.9, o - 0.7, o, 0xd0c8b8], [f, a - 0.1, z + 0.1, FOOT + 3.9, FOOT + 4.1, o - 0.8, o + 0.1, 0xdad3c4], [f, a + 0.08, z - 0.08, FOOT + 4.1, FOOT + 4.75, o - 0.6, o - 0.1, 0xc4baa8], [f, a + 0.2, z - 0.2, FOOT + 4.75, FOOT + 5.05, o - 0.47, o - 0.23, 0xc4baa8]]),
  ],
  rails: [
    ...[['M', 0.1, 39.1], ['K', 0.4, 4.1], ['K', 7.2, 11.4]].flatMap(([f, a, z]) => [[f, a, z, FOOT + 1.95, 1.75, -0.26, 'plant', 0x6d8560], [f, a, z, FOOT + 1.95, 1.95, -0.5, 'plant', 0x7d936c], [f, a, z, FOOT + 1.97, 0.75, -0.12, 'bars', IRON]]),
    ['K', 4.7, 6.6, FOOT + 0.1, 2.9, -0.2, 'ornate', 0x2f3b35],
  ],
  boards: [...[[30.9, 31.6, 'hours'], [31.75, 32.45, 'wifi'], [32.6, 33.65, 'poppies'], [34, 38.8, 'show']].map(([a, z, name]) => ['M', a, z, FOOT + 2.15, FOOT + 3.45, 0.1, name, 0.05]), ['K', 0.9, 3.4, FOOT + 2.1, FOOT + 3.5, 0.1, 'yellow', 0.05], ['K', 8.4, 9.5, FOOT + 2.1, FOOT + 3.5, 0.1, 'poppies', 0.05]],
  pictures: posters,
  // the avenue's own full crowns would hide the museum: in the photographs they are pollarded mulberries at the kerb, and behind the hedge stand a tall tree and two fan palms
  street: [...[-15, -8, -1, 6, 13, 19].map((u) => ['clear', 'F', u, 13, 5.5, 'tree']), ...[-12.6, -6.9, -1, 4.2].map((u) => ['mulberry', 'F', u, 17, 0.6]), ['mulberry', 'F', -2.8, 4.5, 1.3], ['fan', 'F', 3, 7, 0.33], ['fan', 'F', 16, 6.5, 0.33], ['bush', 'F', -9.5, 8.5, 1.5], ['orange', 'F', -5.5, 9, 0.8], ['cabinet', 'F', 14.6, 17]],
};

const mansion = {
  name: 'sofias-koumpari mansion', at: AT, seed: 30430, levels: 6, gf: 3, fh: 3.3, back: 1, first: 9, paint: TAUPE,
  ring: [[31.8, -18.6, 1], [11.8, -21.8, 1], [14.7, -42.5, 0], [31.3, -39.9, 2], [30.3, -33.8, 2], [34.1, -33.2, 0]],
  frames: { S: { wall: 0 }, W: { wall: 1 } },
  storeys: { 0: [[20.25, 'blind']], 1: [[20.9, 'blind']] },
  plain: [['S', 0, null, -1.3, 3, 0, 0x93877a], ['W', 0, null, -1.3, 3, 0, 0x93877a]],
  panes: [...[...mansionS, ...mansionW].map((q) => pane(...q)), ...[2.9, 9].map((u) => ['W', u - 0.6, u + 0.6, 0.5, 1.7, 0.06, WINDOW]), ...[2.1, 4, 8, 12.2, 16.6, 18.5].map((u) => ['S', u - 0.6, u + 0.6, 0.9, 2.2, 0.06, WINDOW])],
  boxes: [
    ...[...mansionS, ...mansionW].map(([f, u, w, y, h]) => around(f, u, w, y, h, TRIM)),
    // the long sills under pairs of windows
    ...range(4).flatMap((k) => [[1, 5.1], [15.5, 19.6]].map(([a, z]) => ['S', a, z, up(k) + 0.42, up(k) + 0.7, 0, 0.42, TRIM])), ...[2, 3].map((k) => ['W', 1.6, 10.4, up(k) + 0.45, up(k) + 0.7, 0, 0.42, TRIM]), ['W', 12.9, 18.6, 3.45, 3.72, 0, 0.42, TRIM],
    ...[1, 2, 3].map((k) => ['W', 12.6, 19, up(k) - 0.28, up(k) + 0.02, 0, 1.15, TRIM]), ...[1, 2, 3].flatMap((k) => [['S', 6.7, 13.5, up(k) - 0.3, up(k) + 0.02, 0, 1.1, TRIM], ['S', 7.2, 13, up(k) - 0.5, up(k) - 0.3, 0, 0.7, TRIM]]),
    // where the balcony has a parapet of stone balusters
    ['S', 6.7, 13.5, up(1) + 0.86, up(1) + 1, 0.92, 1.12, MARBLE], ...range(15).map((k) => ['S', 6.8 + k * 0.465, 6.98 + k * 0.465, up(1), up(1) + 0.88, 0.95, 1.08, MARBLE]),
    // the porch: four fluted columns and a terrace on them
    ['W', 1.3, 11.5, 5.6, 6.32, 0, 1.75, TRIM], ['W', 1.2, 11.6, 6.3, 6.42, 0, 1.85, MARBLE], ['W', 1.3, 11.5, 7.12, 7.28, 1.6, 1.82, MARBLE], ...range(24).map((k) => ['W', 1.36 + k * 0.435, 1.54 + k * 0.435, 6.4, 7.14, 1.63, 1.77, MARBLE]),
    ['W', 10.4, 11, 0.1, 5.35, 1.05, 1.6, MARBLE], ['W', 1.3, 11.5, 0, 5.6, 0, 0.02, 0x7f6b5e], ...[2, 4.6, 7.9, 10.7].flatMap((u) => [['W', u - 0.4, u + 0.4, 5.32, 5.6, 0.95, 1.72, MARBLE], ['W', u - 0.38, u + 0.38, -0.6, 0.55, 0.95, 1.72, MARBLE]]),
    ['W', 4.8, 5.15, 0, 3.35, 0, 0.16, 0xe3dccf], ['W', 6.75, 7.1, 0, 3.35, 0, 0.16, 0xe3dccf], ['W', 4.7, 7.2, 3.1, 3.5, 0, 0.24, 0xe3dccf], ['W', 1.4, 11.4, -0.7, 0.42, 0, 1.7, MARBLE],
    // rainwater pipes of marble white
    ...[['S', 5.8], ['S', 14.4], ['W', 0.35], ['W', 12.1]].map(([f, u]) => [f, u, u + 0.14, -0.5, 16.2, 0, 0.13, 0xd9d3c8]),
    // the wall of the garden, its iron fence and the marble posts
    ['S', -0.2, 20.2, -1.6, -0.6, 3.9, 4.15, 0xa39786], ...range(6).map((k) => ['S', k * 4 - 0.3, k * 4 + 0.2, -1.6, 1.15, 3.75, 4.3, 0xb9b0a2]), ['S', -0.2, 0.15, -1.6, -0.5, 0.4, 3.9, 0xa39786], ['S', 0.2, 20, -0.7, 0.6, 3.5, 3.75, 0x2c3826],
  ],
  rails: [...[1, 2, 3].map((k) => ['W', 12.6, 19, up(k), 0.95, 1.12, 'ornate', IRON]), ...[2, 3].map((k) => ['S', 6.7, 13.5, up(k), 0.95, 1.06, 'ornate', IRON]), ['S', 0, 20.1, -0.65, 1.6, 4.02, 'bars', IRON], ['S', 0.1, 19.9, -0.8, 2.1, 3.8, 'plant', 0x7d936c], ['S', 0.4, 20, -0.8, 1.9, 3.88, 'plant', 0x6d8560], ['W', 2.4, 11.2, 7.2, 0.8, 1.55, 'plant', 0x8fa57c]],
  sweeps: [{ path: [['W', 0], ['W'], ['S', 20.25]], col: TRIM, profile: [[0, 15.75], [0.2, 15.8], [0.25, 16.05], [0.75, 16.1], [0.8, 16.45], [0, 16.5]] }, { path: [['W', 0], ['W'], ['S', 20.25]], col: TRIM, profile: [[0, 5.85], [0.1, 5.88], [0.1, 6.1], [0, 6.12]] }],
  hedges: [['S', 0.4, 6, 2.9, 2.9], ['S', 7.5, 13, 3.1, 1.9], ['S', 14, 19.8, 2.8, 3.3], ['S', 0.6, 5.5, 1.7, 4], ['S', 15, 19.5, 1.7, 3.9]],
  rounds: [2, 4.6, 7.9].map((u) => ['W', u, 1.33, 0.28, 0.4, 5.34, 0xddd5c8]),
  boards: [['W', 5.15, 6.75, 0.42, 3.1, 0.09, 'door']],
  pictures: { door: [150, 250, (g, w, h) => { ground(g, w, h, '#1b1a1b'), (g.strokeStyle = '#38353a'), (g.lineWidth = 3), range(2).forEach((k) => g.strokeRect(6 + (k * w) / 2, 6, w / 2 - 12, h - 12)); for (let y = 24; y < h * 0.3; y += 16) for (let x = 14; x < w - 14; x += 16) g.strokeRect(x, y, 9, 9); (g.fillStyle = '#cfcac0'), range(8).forEach((k) => { const x = w * (k % 2 ? 0.76 : 0.25), y = h * (0.2 + 0.2 * (k >> 1)); g.beginPath(), g.moveTo(x, y - 5), g.lineTo(x + 5, y), g.lineTo(x, y + 5), g.lineTo(x - 5, y), g.fill(); }); }] },
  worn: 0.35,
  // the garden hides half the house: olives at the corner, two palms, a dense round tree beside the neighbour's
  street: [['clear', 'W', 6, 3.6, 4.5, 'tree'], ['clear', 'W', 27.9, 4, 3.5, 'tree'], ['thicket', 'S', 1.6, 2.4, 1.2], ['thicket', 'S', 4.4, 2.6, 1.1], ['fan', 'S', 7.4, 2.4, 0.62], ['fan', 'S', 11.8, 2.5, 0.8], ['thicket', 'S', 17.6, 2.7, 1.45]],
  glows: [['W', 6, 1.8, 2.4, 2, 1.6, 1]],
};

const CREAM = 0xe2d6bb, BROWN = 0x5a2f2a, LEVEL = (k) => 3.4 + 3.1 * k;
const flatsS = range(5).flatMap((k) => [2.4, 6.9, 11.6].map((u) => ['S', u, 1.9, LEVEL(k) + 0.05, 2.35, k + 1, FRENCH])), sideS = range(5).flatMap((k) => [16.4, 20.6].map((u) => ['S', u, 1.7, LEVEL(k) + 0.95, 1.45, k + 1]));
const flats = {
  name: 'sofias-koumpari flats', at: AT, seed: 30429, levels: 6, gf: 3.4, fh: 3.1, back: 0, first: 9, paint: CREAM,
  ring: [[34.1, -33.2, 2], [37.1, -32.7, 2], [37.6, -35.7, 0], [57.9, -32.5, 1], [54.9, -15, 1], [31.8, -18.6, 0]],
  frames: { S: { wall: 4 }, E: { wall: 3 } },
  storeys: { 4: [[23.38, 'blind']], 3: [[0.9, 'blind'], [16.85, 'flats'], [17.75, 'blind']] },
  plain: [['S', 0, null, -1.2, 3.4, 0, 0xcabd9f], ['E', 0, null, -0.8, 3.4, 0, 0xcabd9f]],
  panes: [...flatsS, ...sideS].map((q) => pane(...q)).concat([['S', 2, 6.5, 0.1, 2.6, 0.05, BIG, OFFICE], ['S', 8, 10, 0, 2.6, 0.05, DOOR], ['S', 15.6, 17.2, 0.9, 2.3, 0.05, WINDOW], ['S', 19.8, 21.4, 0.9, 2.3, 0.05, WINDOW], ['E', 6, 7.6, 0, 2.6, 0.05, DOOR], ['E', 10, 12, 0.9, 2.3, 0.05, WINDOW]]),
  boxes: [
    ...sideS.map(([f, u, w, y, h]) => around(f, u, w, y, h, 0xf0e8d4)),
    // dark red shutters, let down here and there
    ...[[0, 1], [1, 2], [2, 0], [2, 1], [3, 2], [4, 0], [4, 1]].map(([k, q]) => { const u = [2.4, 6.9, 11.6][q]; return ['S', u - 0.95, u + 0.95, LEVEL(k) + 0.4, LEVEL(k) + 2.4, 0.05, 0.11, BROWN]; }), ...[[1, 0, 1], [2, 1, 1.45], [3, 0, 0.6], [4, 0, 1.45], [4, 1, 0.8], [0, 1, 1.45]].map(([k, q, drop]) => { const u = [16.4, 20.6][q]; return ['S', u - 0.85, u + 0.85, LEVEL(k) + 2.4 - drop, LEVEL(k) + 2.4, 0.05, 0.11, BROWN]; }),
    ...range(5).map((k) => ['S', 0.6, 14.4, LEVEL(k) - 0.28, LEVEL(k), 0, k === 4 ? 1.9 : 1.5, 0xeee5cf]), ['S', 0, 23.38, 18.7, 19.5, 0, 0.18, 0xeee5cf],
    ...[[2, 20.9], [3, 17], [4, 20.9]].map(([k, u]) => ['S', u - 0.45, u + 0.45, LEVEL(k) + 0.2, LEVEL(k) + 0.78, 0.05, 0.36, 0xe8e6e0]),
    // the roof of reeds on the terrace, on white posts
    ['S', 0.6, 16.4, 21.6, 21.72, -3.6, 0.5, 0x6f6455], ...range(4).flatMap((k) => [0.3, -3.4].map((o) => ['S', 0.8 + k * 5, 0.92 + k * 5, 18.9, 21.6, o - 0.12, o, 0xefefec])), ['S', 0.8, 16.2, 18.9, 21.5, -3.75, -3.6, 0xcdbfa4],
    ['S', 0.2, 23.2, -1.5, -0.45, 3.9, 4.15, 0xa39786], ...range(6).map((k) => ['S', 0.3 + k * 4.5, 0.75 + k * 4.5, -1.5, 1.05, 3.8, 4.25, 0xb9b0a2]), ['S', 0.4, 23, -0.5, 0.6, 3.5, 3.75, 0x2c3826],
  ],
  cloths: [['S', 0.8, 14.2, 18.55, 1.9, 0.75, 0xd9cdb8], ['S', 0.9, 8, LEVEL(0) + 2.7, 1.4, 1.9, 0x24463a]],
  rails: [...range(5).map((k) => ['S', 0.6, 14.4, LEVEL(k), 0.95, k === 4 ? 1.85 : 1.46, 'bars', IRON]), ['S', 0.4, 23.2, 19.5, 0.9, 0.1, 'bars', IRON], ['S', 0.3, 23.1, -0.5, 1.4, 4.02, 'bars', IRON], ['S', 0.3, 23, -0.6, 1.8, 3.8, 'plant', 0x7d936c], ['S', 0.6, 23.1, -0.6, 1.7, 3.88, 'plant', 0x6d8560]],
  hedges: [['S', 0.6, 5, 3.1, 2.6], ['S', 10, 16, 3.1, 2.4], ['S', 16.5, 22.8, 3, 3], ['S', 17, 22.5, 1.9, 3.6]],
  boards: [], pictures: {},
  street: [['thicket', 'S', 2.6, 2.8, 0.85], ['thicket', 'S', 20.4, 2.6, 0.55]],
};

const BEIGE = 0xcbbba6, GREEN = 0x2b322e, FLOOR = (k) => 4 + 3.1 * k, ROUND = [['N', 1.2], ['N'], ['W', 0], ['W', 30.6]];
/** Smoked glass at the back of deep balconies, a few of its blinds down. */
const smoked = (n, blind) => (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#0d1113'), f.addColorStop(0.5, '#1b2125'), f.addColorStop(1, '#0c0f11'), (g.fillStyle = f), g.fillRect(0, 0, w, h); range(n).forEach((k) => { if (blind > 1 && k % blind === 1) (g.fillStyle = '#343735'), g.fillRect((k * w) / n, 0, w / n, h * 0.8); (g.fillStyle = '#4b4a45'), g.fillRect((k * w) / n - 2, 0, 4, h); }); };
const embassy = {
  name: 'sofias-koumpari embassy', at: AT, seed: 29801, levels: 6, gf: 4, fh: 3.1, back: 0, first: 9, paint: 0x8b7d6c,
  ring: [[34.4, 19.4, 0], [32.2, 35.3, 2], [24.2, 34.3, 2], [21.8, 51.6, 0], [3.4, 49.1, 1], [6.6, 18.1, 1], [11.2, 15.5, 1]],
  frames: { N: { wall: 6 }, C: { wall: 5 }, W: { wall: 4 } },
  storeys: { 6: [[23.52, 'blind']], 5: [[5.28, 'blind']], 4: [[31.16, 'blind']] },
  plain: ['N', 'C', 'W'].map((f) => [f, 0, null, -1.6, 4, 0, 0x1c2421]),
  panes: [
    ['N', 2.3, 4.2, 0.92, 3.3, 0.06, DOOR], ['W', 15.8, 18.4, 0.45, 3.1, 0.06, DOOR],
  ],
  boxes: [
    ['N', 0, 1.7, -0.7, 20.4, 0, 0.45, 0xddd1c0],
    ...[['N', 5.3, 23.5, 2.1], ['C', 0, 5.28, 1.9], ['W', 1.6, 12.9, 1.5], ['W', 23.2, 27.5, 0.7]].map(([f, a, z, y]) => [f, a, z, -1.6, y, 0, 0.08, GREEN]), ...[5.4, 12.1, 17.7].map((u) => ['N', u, u + 0.65, -0.7, 3.65, 0, 0.3, 0x3c443e]), ['N', 2.1, 2.3, 0.5, 3.5, 0, 0.14, 0xe4dbc9], ['N', 4.2, 4.4, 0.5, 3.5, 0, 0.14, 0xe4dbc9], ['N', 2.1, 4.4, 3.3, 3.5, 0, 0.14, 0xe4dbc9],
    // a low wall with long slots in it stands before the dark glass
    ...[['N', 5.4, 21.5, 1], ['W', 1.8, 12.9, 0.3], ['W', 23.2, 27.6, -0.75]].flatMap(([f, a, z, d]) => [[f, a, z, d + 0.72, d + 0.95, 1.5, 1.7, BEIGE], [f, a, z, -1.6, d + 0.28, 1.5, 1.7, BEIGE], ...range(Math.round((z - a) / 2.2) + 1).map((k, _, all) => { const u = a + (k * (z - a - 0.2)) / (all.length - 1); return [f, u, u + 0.2, d + 0.28, d + 0.72, 1.5, 1.7, BEIGE]; })]),
    // piers of beige marble at the corner, and the porch with its green steps
    ['W', 0.1, 1.6, -0.7, 3.65, 0, 1.2, BEIGE], ['N', 22.3, 23.3, -0.7, 3.65, 0.9, 1.7, BEIGE], ['W', 13, 13.5, -0.7, 3.65, 0, 1.75, 0xc3a88a], ['W', 22.6, 23.1, -1.5, 3.65, 0, 1.75, 0xc3a88a], ['W', 13.5, 15.7, -0.5, 3.65, 0, 0.1, 0x3a3029], ['W', 18.5, 22.6, -0.5, 3.65, 0, 0.12, 0xc3a88a], ['W', 15.55, 18.65, 3.1, 3.3, 0, 0.2, 0x4a3a30], ['W', 13.5, 22.6, -1.5, 0.4, 0, 1.2, 0x4c5850], ['W', 13.5, 22.6, -1.5, 0.12, 1.2, 1.5, 0x556259], ['W', 16.5, 22.6, -1.5, -0.18, 1.5, 1.8, 0x4c5850], ['W', 14, 15.5, 0.3, 0.75, 0.6, 1.1, BEIGE],
    ['W', 27.6, 31.1, -1.6, 3.65, 0, 0.12, 0xcdbca6],
  ],
  sweeps: [
    ...range(6).map((k) => ({ path: ROUND, col: BEIGE, profile: [[0, FLOOR(k) - 0.38], [1.95, FLOOR(k) - 0.38], [1.95, FLOOR(k) + 0.36], [1.8, FLOOR(k) + 0.36], [1.8, FLOOR(k)], [0, FLOOR(k)]] })),
    ...range(6).map((k) => ({ path: ROUND, col: 0x232a3c, profile: [[1.87, FLOOR(k) + 0.36], [1.87, FLOOR(k) + 0.82], [1.84, FLOOR(k) + 0.82]] })),
    ...range(6).map((k) => ({ path: ROUND, col: 0xe6dccb, profile: [[1.8, FLOOR(k) + 0.82], [1.95, FLOOR(k) + 0.82], [1.95, FLOOR(k) + 0.92], [1.8, FLOOR(k) + 0.92]] })),
  ],
  boards: [
    ...range(5).flatMap((k) => [['N', 2, 23.3, 7], ['C', 0.2, 5.1, 2], ['W', 0.3, 29.6, 10]].map(([f, u, z, n]) => [f, u, z, FLOOR(k) + 0.02, FLOOR(k) + 2.7, 0.04, `band${n}${k % 2}`])),
    ...[['N', 6, 12, 2.1], ['N', 12.8, 17.6, 2.1], ['N', 18.4, 23.2, 2.1], ['C', 0.2, 5, 1.9], ['W', 1.8, 12.6, 1.5], ['W', 23.4, 27.4, 0.7]].map(([f, u, z, y]) => [f, u, z, y, 3.6, 0.04, 'dark']),
    ['N', 8, 9.2, 5.1, 5.95, 2.08, 'europe'], ['N', 9.8, 11, 5.1, 5.95, 2.08, 'greek'],
  ],
  pictures: {
    dark: [256, 90, smoked(4, 1)], ...Object.fromEntries([7, 2, 10].flatMap((n) => [0, 1].map((k) => [`band${n}${k}`, [n * 70, 70, smoked(n, k ? 3 : 4)]]))),
    greek: [120, 85, (g, w, h) => { ground(g, w, h, '#f4f5f6'); (g.fillStyle = '#1b5fae'), range(5).forEach((k) => g.fillRect(0, (k * 2 * h) / 9, w, h / 9)), g.fillRect(0, 0, h * 0.556, h * 0.556), (g.fillStyle = '#f4f5f6'), g.fillRect(h * 0.222, 0, h / 9, h * 0.556), g.fillRect(0, h * 0.222, h * 0.556, h / 9); }],
    europe: [120, 85, (g, w, h) => { ground(g, w, h, '#1f3f94'); (g.fillStyle = '#f5cf2e'), range(12).forEach((k) => { const a = (k * Math.PI) / 6; g.beginPath(), g.arc(w / 2 + 26 * Math.cos(a), h / 2 + 26 * Math.sin(a), 3.6, 0, 7), g.fill(); }); }],
  },
  // no tree stands on this corner of the pavement, and one would hide the whole crossing
  street: [['clear', 'W', 2.6, 5, 3, 'tree'], ['mulberry', 'W', 5.4, 11.8, 1]],
  glows: [['W', 17.2, 2, 3.2, 2, 1.7, 1.2], ['N', 3.3, 1.4, 2.4, 2, 1.7, 1.2]],
};

const STONE = 0xcdbd9c, PALE = 0xe0d4b8, COLS = [3.6, 8.7, 13.1, 16.9, 20.3], STEP = (k) => 4.3 + 3.45 * k;
const palace = {
  name: 'sofias-koumpari palace', at: AT, seed: 29814, levels: 4, gf: 4.3, fh: 3.45, back: 0, first: 9, style: 5, paint: STONE,
  ring: [[34.4, 19.4, 1], [56.2, 23.2, 2], [51.3, 53, 2], [52.2, 54.6, 2], [57.4, 54, 2], [57.9, 63.8, 1], [27.8, 64.3, 2]],
  frames: { N: { wall: 0 }, B: { wall: 5 } },
  storeys: { 0: [[22.13, 'blind']], 5: [[30.1, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.3, 0, 0xc2b18e], ['B', 0, null, -0.8, 4.3, 0, 0xc2b18e]],
  panes: [...range(3).flatMap((k) => COLS.map((u) => pane('N', u, 1.15, STEP(k) + 0.55, 2.15, k + 1))), ...[3.6, 8.7, 16.9, 20.3].map((u) => pane('N', u, 1.2, 1.35, 2.1, 0)), ...range(4).flatMap((k) => range(6).map((q) => pane('B', 3 + q * 4.8, 1.2, 1 + 3.45 * k, 1.9, k)))],
  boxes: [
    ...range(3).flatMap((k) => COLS.flatMap((u) => [around('N', u, 1.15, STEP(k) + 0.55, 2.15, PALE), ['N', u - 0.95, u + 0.95, STEP(k) + 2.92, STEP(k) + 3.05, 0, 0.24, PALE]])), ...[3.6, 8.7, 16.9, 20.3].map((u) => around('N', u, 1.2, 1.35, 2.1, PALE)),
    ...range(9).map((k) => ['N', 0, 22.13, 0.85 + k * 0.4, 0.89 + k * 0.4, 0, 0.02, 0x9a8a68]).filter(([, , , y]) => y < 1.2 || y > 3.6), ['N', 0, 22.13, -0.7, 0.75, 0, 0.14, 0xd5cfc2], ...[4.1, 7.6, 11.05].map((y) => ['N', 0, 22.13, y, y + 0.22, 0, 0.16, PALE]),
    // red door under a rounded head of stone
    ['N', 11.7, 12.1, -0.6, 3.4, 0, 0.22, PALE], ['N', 14.1, 14.5, -0.6, 3.4, 0, 0.22, PALE], ['N', 11.7, 14.5, 3, 3.7, 0, 0.24, PALE], 
    // balconies on brackets, with balusters; under the other windows only a row of balusters
    ...[[0, 1.4, 6.2], [0, 11.1, 15.1], [1, 2.3, 4.9], [1, 11.9, 14.3], [2, 2.6, 4.6], [2, 12.1, 14.1]].flatMap(([k, a, z]) => [['N', a, z, STEP(k) - 0.2, STEP(k) + 0.02, 0, 0.95, PALE], ['N', a, z, STEP(k) + 0.78, STEP(k) + 0.92, 0.75, 0.95, PALE], ...range(Math.round((z - a) / 0.42) + 1).map((q, _, all) => { const u = a + (q * (z - a - 0.16)) / (all.length - 1); return ['N', u, u + 0.16, STEP(k), STEP(k) + 0.8, 0.79, 0.91, PALE]; }), ['N', a + 0.3, a + 0.6, STEP(k) - 0.65, STEP(k) - 0.2, 0, 0.6, PALE], ['N', z - 0.6, z - 0.3, STEP(k) - 0.65, STEP(k) - 0.2, 0, 0.6, PALE]]),
    ...range(3).flatMap((k) => [8.7, 16.9, 20.3].flatMap((u) => [['N', u - 0.85, u + 0.85, STEP(k) + 0.4, STEP(k) + 0.55, 0.05, 0.4, PALE], ...range(4).map((q) => ['N', u - 0.62 + q * 0.36, u - 0.46 + q * 0.36, STEP(k) + 0.02, STEP(k) + 0.4, 0.05, 0.25, PALE])])),
    ...range(26).map((k) => ['N', 0.3 + k * 0.86, 0.55 + k * 0.86, 13.95, 14.35, 0, 0.75, 0xa89a7c]), ['N', -0.1, 22.13, 14.35, 14.75, 0, 1, PALE], ['N', 0, 22.13, 14.75, 14.95, 0, 0.3, PALE], ['N', 0, 22.13, 15.65, 15.85, 0, 0.35, PALE], ...range(6).map((k) => ['N', k * 4.3, 0.6 + k * 4.3, 14.9, 15.95, 0, 0.36, PALE]), ...range(40).map((k) => ['N', 0.75 + k * 0.53, 0.93 + k * 0.53, 14.95, 15.65, 0.08, 0.24, PALE]),
  ],
  boards: [['N', 12.1, 14.1, 0, 3.1, 0.1, 'gate']],
  pictures: { gate: [190, 295, (g, w, h) => {
    const r = w / 2 - 6; ground(g, w, h, '#d9ccb0'), (g.fillStyle = '#7a2a22'), g.beginPath(), g.moveTo(6, h), g.lineTo(6, r + 6), g.arc(w / 2, r + 6, r, Math.PI, 0), g.lineTo(w - 6, h), g.fill();
    (g.fillStyle = '#2a2323'), g.beginPath(), g.arc(w / 2, r + 6, r - 9, Math.PI, 0), g.fill(), (g.strokeStyle = '#8f3a30'), (g.lineWidth = 5); for (let k = 1; k < 6; k++) g.beginPath(), g.moveTo(w / 2, r + 6), g.lineTo(w / 2 - (r - 6) * Math.cos((k * Math.PI) / 6), r + 6 - (r - 6) * Math.sin((k * Math.PI) / 6)), g.stroke();
    for (const x of [0.12, 0.55]) (g.fillStyle = '#2a2323'), g.fillRect(w * x, h * 0.42, w * 0.33, h * 0.28), (g.fillStyle = '#672018'), g.fillRect(w * x, h * 0.76, w * 0.33, h * 0.17), g.strokeRect(w * x, h * 0.42, w * 0.33, h * 0.28); (g.fillStyle = '#4d1712'), g.fillRect(w / 2 - 2, r + 8, 4, h);
  }] },
  glows: [['N', 13.1, 1.4, 2.2, 2, 1.6, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '19_26': { 29487: museum }, '20_26': { 30430: glazed(mansion, '#c9c2b6', '#a49c8f'), 30429: glazed(flats) }, '20_27': { 29801: embassy, 29814: rise(glazed(palace), 1.3, ['N']) } };
