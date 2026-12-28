// Λιοσίων with Ξανθίππης. Measured on Mapillary 1337903893789691, 1511605589378135, 644870391045260, 1640383729817426, 1512513162893304, 315062424397642, 6464174480302970 and 6781315915263411 (June 2023),
// and on 495144992210294, 1446375235795557, 566294091516838 and 131378916213118 (February 2022) for what the leaves hid later.
// The photos lie some 3 m east and 4 m south of where they were taken, so lengths were fitted between the ends of each house and not read off directly.
// The old house and the paint shop are shorter than on the map: the rest of their plots is a yard behind a wall.
import { BIG, DOOR, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-1100, -2454];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = 3; k < h; k += step) g.fillRect(x, y + k, w, 2); };
/** Letters nobody can read: a row of fat loops with an edge. */
const tag = (g, x, y, w, h, fill, edge, seed) => {
  const r = dice(seed), n = Math.max(3, Math.round(w / (h * 0.62))), pen = Math.min(h, (w / n) * 1.5); g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    const a = x + (w * k) / n, b = w / n; g.beginPath(), g.moveTo(a, y + h * (0.8 + 0.2 * r()));
    for (let j = 0; j < 4; j++) g.quadraticCurveTo(a + b * 1.2 * r(), y + h * r(), a + b * (0.2 + 0.9 * r()), y + h * (j % 2 ? 0.9 : 0.1));
    if (fill) (g.strokeStyle = edge), (g.lineWidth = pen * 0.24), g.stroke(), (g.strokeStyle = fill), (g.lineWidth = pen * 0.15), g.stroke(); else (g.strokeStyle = edge), (g.lineWidth = Math.max(1.2, pen * 0.055)), g.stroke();
  }
};
const strokes = (g, x, y, w, h, col, seed) => { const r = dice(seed); g.fillStyle = col; for (let a = x; a < x + w; a += h * 0.9) g.fillRect(a, y + h * 0.2 * r(), h * (0.35 + 0.35 * r()), h * 0.7); };
const roller = (col, dark, mark) => (g, w, h) => { slats(g, 0, 0, w, h, col, dark); if (mark) mark(g, w, h); };

// ---- the old house on the corner
const W = 7.3;
function oldFront(g, w, h) {
  const m = w / W, Y = (y) => h - (y + 0.05) * m, r = dice(5); ground(g, w, h, '#e9e8e4');
  for (let k = 0; k < 40; k++) (g.fillStyle = `rgba(120,112,100,${0.05 + 0.1 * r()})`), g.fillRect(w * r(), h * r(), 4 + 26 * r(), 3 + 12 * r());
  (g.fillStyle = '#b9b4aa'), g.fillRect(0, Y(0.45), w, h);
  for (const [a, b, y] of [[1.2, 2.1, 1], [5.1, 6, 1], [3.05, 4.15, 0.1]]) (g.fillStyle = '#a9a49a'), g.fillRect((a - 0.09) * m, Y(3.05), (b - a + 0.18) * m, (3.05 - y) * m), (g.fillStyle = '#cba596'), g.fillRect(a * m, Y(2.95), (b - a) * m, (2.95 - y) * m), (g.fillStyle = 'rgba(90,60,50,.35)'), g.fillRect(((a + b) / 2) * m, Y(2.95), 2, (2.95 - y) * m);
  for (const a of [2.62, 4.2]) (g.fillStyle = '#d3d0c8'), g.fillRect(a * m, Y(3.1), 0.38 * m, 3.1 * m), (g.fillStyle = '#f7f6f2'), g.fillRect((a - 0.06) * m, Y(3.2), 0.5 * m, 0.22 * m);
  tag(g, 0.25 * m, Y(1.35), 2.1 * m, 0.95 * m, '#9fcab4', '#2d5a4c', 11), tag(g, 4.5 * m, Y(1.3), 2.6 * m, 1.05 * m, '#6fb6d8', '#c23f86', 23);
  tag(g, 2.5 * m, Y(2.1), 0.5 * m, 1.3 * m, null, '#1d1d22', 31), tag(g, 3.1 * m, Y(2.2), 0.95 * m, 0.45 * m, null, '#2a2220', 8), tag(g, 0.2 * m, Y(2.2), 1 * m, 0.5 * m, null, '#8d8b93', 9), tag(g, 6.1 * m, Y(2.5), 0.9 * m, 0.6 * m, null, '#2c8a78', 14), tag(g, 3.1 * m, Y(1.2), 0.9 * m, 0.7 * m, null, '#b8455a', 41);
}
function oldSide(g, w, h) {
  const m = w / 12, Y = (y) => h - (y + 0.05) * m, r = dice(77); ground(g, w, h, '#b7b5b3');
  for (let k = 0; k < 260; k++) (g.fillStyle = k % 2 ? 'rgba(235,235,235,.25)' : 'rgba(80,80,85,.14)'), g.fillRect(w * r(), h * r(), 3 + 9 * r(), 2 + 3 * r());
  (g.fillStyle = '#4c4743'), g.fillRect(1.6 * m, Y(2.75), 1.1 * m, 0.45 * m);
  tag(g, 0.2 * m, Y(1.6), 1.7 * m, 1.3 * m, '#c93a4c', '#5b2430', 3), (g.fillStyle = '#17171c');
  for (const x of [2.3, 2.8, 3.4, 3.9]) g.beginPath(), g.ellipse(x * m, Y(1.35), 0.27 * m, 0.62 * m, 0, 0, 7), g.fill();
  tag(g, 4.3 * m, Y(1.9), 2.5 * m, 1.35 * m, '#b9aebf', '#5a3a72', 19);
  const cone = (x0, x1, x2, x3, y0, y1) => { g.beginPath(), g.moveTo(x0 * m, Y(y0)), g.lineTo(x1 * m, Y(y1)), g.lineTo(x2 * m, Y(y1)), g.lineTo(x3 * m, Y(y0)), g.closePath(); };
  cone(7, 7.9, 9.1, 10.2, 0.5, 2.5), (g.strokeStyle = '#7fb3d4'), (g.lineWidth = 7), g.stroke(), (g.fillStyle = '#5a6074'), g.fill(), cone(7.6, 7.9, 9.1, 9.5, 1.6, 2.5), (g.fillStyle = '#23222c'), g.fill();
  (g.strokeStyle = '#b8344a'), (g.lineWidth = 2.5); for (const k of [0, 1, 2, 3]) g.beginPath(), g.moveTo((8 + 0.33 * k) * m, Y(2.5)), g.lineTo((7.7 + 0.55 * k) * m, Y(1.6)), g.stroke();
  (g.fillStyle = '#b84a40'), g.fillRect(7.1 * m, Y(0.55), 3 * m, 0.3 * m);
  tag(g, 10.3 * m, Y(2.4), 1.2 * m, 0.7 * m, null, '#2f3f78', 6), tag(g, 10 * m, Y(3.1), 1.4 * m, 0.55 * m, null, '#3a2a33', 15), tag(g, 11.4 * m, Y(1.8), 0.5 * m, 1 * m, '#2f4fa0', '#26366b', 21);
}
const shutters = (g, w, h) => { ground(g, w, h, '#d5d0c6'), slats(g, w * 0.1, h * 0.05, w * 0.39, h * 0.92, '#6b5347', '#40322b', 6), slats(g, w * 0.52, h * 0.05, w * 0.38, h * 0.92, '#735a4c', '#40322b', 6); };
const tiles = (g, w, h) => { ground(g, w, h, '#8a4a38'); for (let x = 0; x < w; x += 8) (g.fillStyle = '#5e3127'), g.fillRect(x, 0, 3, h), (g.fillStyle = '#a7634c'), g.fillRect(x + 4, 0, 2, h); };
const yard = (g, w, h) => { ground(g, w, h, '#a9a39b'), tag(g, w * 0.03, h * 0.3, w * 0.55, h * 0.6, '#c9455a', '#3c2a40', 51), (g.fillStyle = '#a9693f'), g.fillRect(w * 0.74, h * 0.12, w * 0.15, h * 0.88), (g.fillStyle = '#5c3a26'), g.fillRect(w * 0.8, h * 0.12, 3, h * 0.88); };

/** The long painted wall over the road: sea in dark teal with white brushwork, then a plain stretch. */
const sea = (g, w, h) => {
  const r = dice(90); ground(g, w, h, '#2c4c58');
  for (let k = 0; k < 620; k++) { const x = w * r(), y = h * r(), a = 6 + 30 * r(), wave = h * 0.12 * Math.sin((x / w) * 6.283); (g.strokeStyle = ['rgba(176,200,204,.5)', 'rgba(20,42,52,.6)', 'rgba(110,150,158,.4)', 'rgba(20,42,52,.5)'][k % 4]), (g.lineWidth = 0.6 + 1.1 * r()), g.beginPath(), g.moveTo(x, y + wave), g.lineTo(x + a * 0.4, y + wave - 3 * r()), g.lineTo(x + a, y + wave + 3 * r()), g.stroke(); }
};
const teal = (g, w, h) => { ground(g, w, h, '#58959a'); const r = dice(12); for (let k = 0; k < 40; k++) (g.fillStyle = 'rgba(40,90,98,.12)'), g.fillRect(w * r(), h * r(), 60 * r(), 14 * r()); tag(g, w * 0.12, h * 0.42, w * 0.14, h * 0.18, null, '#24464c', 7), strokes(g, w * 0.45, h * 0.4, w * 0.4, 5, '#8c4a44', 4), strokes(g, w * 0.48, h * 0.52, w * 0.32, 5, '#8c4a44', 5); };

const TILE = 0x86483a, EAVE = 0xb5aca0;
/** The wall over the road goes on past all these houses, but nothing may stand far from its own: each carries the stretch before it. */
const across = (left, right, north, south) => {
  const l = Math.hypot(right[0] - left[0], right[1] - left[1]), a = [(right[0] - left[0]) / l, (right[1] - left[1]) / l];
  const at = (z) => { const x = 5.2 + (36 - z) * 0.0803 - left[0], y = z - left[1]; return [x * a[0] + y * a[1], -x * a[1] + y * a[0]]; };
  return { from: at(north), to: at(south), long: Math.hypot(south - north, (south - north) * 0.0803) };
};
const mural = (m, names, posts) => {
  const n = names.length, b = m.long / n;
  return {
    boxes: [['M', 0, m.long, -0.8, 3.3, -0.3, 0, 0x4d868c], ...(posts ? Array.from({ length: Math.floor(m.long / 3.6) }, (_, k) => ['M', 1.5 + 3.6 * k, 1.75 + 3.6 * k, -0.5, 9 + (k % 3) * 0.5, -1.5, -1.25, 0xa39e99]) : [])],
    boards: names.map((name, k) => ['M', b * k + 0.02, b * (k + 1) - 0.02, 0, 3.28, 0.04, name]),
    street: Array.from({ length: Math.floor(m.long / 4) }, (_, k) => ['bollard', 'M', 2 + 4 * k, 4.1]),
  };
};
const over = {
  old: across([-6.4, -6.2], [-6.5, -13.5], -22, 0), arcade: across([-8.4, 20], [-7.4, 4.8], 0, 20),
  paint: across([-9.54, 36.95], [-8.4, 20], 20, 42), toto: across([-6.6, -23.6], [-6.4, -40.5], -42, -22),
};
const wallOf = { old: mural(over.old, ['sea', 'sea'], true), arcade: mural(over.arcade, ['sea', 'teal'], true), paint: mural(over.paint, ['teal', 'teal'], true), toto: mural(over.toto, ['sea', 'sea'], false) };
const old = {
  name: 'liosion-xanthippis old house', at: AT, seed: 11879, levels: 2, gf: 3.6, fh: 3.55, back: 0, first: 9, paint: 0xbdb0a2, slab: [0.1, EAVE],
  ring: [[-6.5, -13.5, 1], [-6.4, -6.2, 1], [-18.4, -6.1, 0], [-18.5, -13.4, 0]],
  frames: { N: { wall: 0 }, X: { wall: 1 }, B: { wall: 2 }, S: { wall: 3 }, M: { wall: 0, from: over.old.from, to: over.old.to } },
  storeys: { 0: [[W, 'blind', { tint: 0xd8d2c9, worn: 0.6 }]], 1: [[12, 'blind', { tint: 0xd0c7bd, worn: 0.6 }]], 2: [[W, 'blind', { worn: 0.8 }]], 3: [[12, 'blind', { tint: 0x9a7f6b, worn: 0.9 }]] },
  plain: [['N', 0, null, -0.8, 3.6, 0, 0xe4e2dc], ['X', 0, null, -0.8, 3.6, 0, 0xb4b1ae], ['B', 0, null, -0.8, 3.6, 0, 0xa89f94, 0.8], ['S', 0, null, -0.8, 3.6, 0, 0x9a7f6b, 0.9]],
  boxes: [
    ['N', -0.08, W, 3.42, 3.6, 0, 0.12, 0xdedbd3], ['X', 0, 12.1, 3.42, 3.6, 0, 0.12, 0xc9c5bd],
    ['N', 2.75, 4.45, 3.62, 3.8, 0, 0.85, 0xd8d4ca], ['N', 2.95, 3.15, 3.2, 3.62, 0.13, 0.55, 0xd8d4ca], ['N', 4.05, 4.25, 3.2, 3.62, 0.13, 0.55, 0xd8d4ca],
    ['N', -0.2, W, 6.85, 7.15, 0, 0.22, EAVE], ['X', 0, 12.2, 6.85, 7.15, 0, 0.22, EAVE],
    ...[1.1, 3, 5].map((u) => ['N', u, u + 1.1, 6.25, 6.4, 0, 0.16, 0xd8d2c8]), ...[1.7, 7.4].map((u) => ['X', u, u + 1.5, 6.25, 6.4, 0, 0.16, 0xd8d2c8]),
    ...[0, 1, 2, 3].map((k) => ['N', k - 0.35, W + 0.25 - k * 0.9, 7.15 + 0.35 * k - (k ? 0.35 : 0), 7.25 + 0.35 * k, -12.2 + k, 0.35 - k, TILE]),
    ['X', -7.2, -0.02, -0.8, 2.6, -0.3, 0, 0xa9a39b],
    ...[[0.4, 2.2, 0.28, 1.2], [2.5, 3.6, 0.2, 1.4], [4.4, 6.8, 0.33, 1.1]].map(([a, z, y, o]) => ['N', a, z, -0.4, y, o, o + 0.5, 0xb19d68]),
    ...wallOf.old.boxes,
    ...[0, 1.3, 2.6, 3.9, 5.2, 6.5].map((u) => ['N', u, u + 0.07, -0.4, 1.4, 2.15, 2.22, 0x85867f]),
  ],
  panes: [], cloths: [], glows: [],
  rails: [['N', 2.8, 4.4, 3.8, 0.9, 0.8, 'bars', 0x3a3431]],
  boards: [
    ['N', 0.02, W - 0.02, -0.05, 3.4, 0.03, 'front'], ['X', 0.02, 11.98, -0.05, 3.35, 0.03, 'side'], ['X', -7.15, -0.1, -0.05, 2.55, 0.03, 'yard'],
    ...[[1.15, 2.1, 4.3], [3.05, 4.05, 3.8], [5.05, 6, 4.3]].map(([a, z, y]) => ['N', a, z, y, 6.25, 0.04, 'shutters']), ...[1.8, 7.5].map((u) => ['X', u, u + 1.3, 4.4, 6.25, 0.04, 'shutters']),
    ...[0, 1, 2, 3].flatMap((k) => [['N', k - 0.4, W + 0.3 - k * 0.9, 7.27 + 0.35 * k, 7.62 + 0.35 * k, 0.42 - k, 'tiles', 0, 1], ['X', k * 0.9 - 0.2, 12.4 - k, 7.27 + 0.35 * k, 7.62 + 0.35 * k, 0.42 - k, 'tiles', 0, 1]]),
    ...wallOf.old.boards,
  ],
  pictures: { front: [600, 284, oldFront], side: [600, 170, oldSide], yard: [280, 104, yard], shutters: [60, 124, shutters], tiles: [160, 24, tiles], sea: [440, 132, sea] },
  street: [['clear', 'N', 10.8, 3.6, 2, 'tree'], ...wallOf.old.street],
};

// ---- Koligas, wooden floors
function koligas(g, w, h) {
  const m = w / 5.6; ground(g, w, h, '#d9d9d6'); const panes = [[0.1, 1.72], [1.88, 3.75], [3.91, 5.5]];
  for (const [a, z] of panes) (g.fillStyle = '#43353a'), g.fillRect(a * m, h * 0.04, (z - a) * m, h * 0.29), (g.fillStyle = '#1d2427'), g.fillRect(a * m, h * 0.38, (z - a) * m, h * 0.57), (g.fillStyle = 'rgba(170,190,195,.16)'), g.fillRect((a + 0.3) * m, h * 0.38, (z - a) * 0.3 * m, h * 0.57);
  const r = dice(3); (g.strokeStyle = 'rgba(190,150,120,.5)'), (g.lineWidth = 1.5); for (let k = 0; k < 16; k++) { const x = w * r(); g.beginPath(), g.moveTo(x, h * 0.05), g.lineTo(x + 30 * (r() - 0.5), h * 0.18), g.lineTo(x + 60 * (r() - 0.5), h * 0.32), g.stroke(); }
  (g.fillStyle = '#d9d9d6'), g.fillRect(1.74 * m, 0, 0.13 * m, h), g.fillRect(3.77 * m, 0, 0.13 * m, h);
  g.save(), g.translate(0.55 * m, h * 0.76), g.rotate(0.25), (g.fillStyle = '#b98b57'), g.fillRect(0, 0, 0.8 * m, 0.45 * m), (g.fillStyle = '#8a5f36'); for (let k = 0; k < 4; k++) g.fillRect(0, k * 0.11 * m, 0.8 * m, 2); g.restore();
  (g.fillStyle = '#c9b43a'), g.fillRect(2.15 * m, h * 0.5, 0.25 * m, 0.08 * m), g.fillRect(3.05 * m, h * 0.5, 0.25 * m, 0.08 * m), (g.fillStyle = '#8d9698'), g.fillRect(2.8 * m, h * 0.4, 3, h * 0.55);
  says(g, 'ΕΙΔΙΚΗ ΠΡΟΣΦΟΡΑ', 0.92 * m, h * 0.45, 1.4 * m, 'plain', 0.15 * m, '#eceeea'), says(g, 'ΠΑΡΚΕΤΑ', 4.7 * m, h * 0.45, 1.3 * m, 'plain', 0.18 * m, '#eceeea');
  (g.fillStyle = '#5b4038'), g.fillRect(0, h * 0.95, w, h * 0.05);
}
function koligasSign(g, w, h) {
  ground(g, w, h, '#d9d8cc'), says(g, 'KOLIGAS', w * 0.52, h * 0.47, w * 0.84, 'plain', h * 0.44, '#34344a', 900), says(g, 'ΞΥΛΙΝΑ ΔΑΠΕΔΑ', w * 0.52, h * 0.83, w * 0.66, 'plain', h * 0.17, '#34344a');
  g.fillStyle = '#2f9a68'; for (const [x, a] of [[0.24, -0.2], [0.28, 0.3], [0.32, -0.1], [0.36, 0.2]]) g.beginPath(), g.ellipse(w * x, h * 0.16, w * 0.032, h * 0.05, a, 0, 7), g.fill();
}
const peeling = (g, w, h) => { ground(g, w, h, '#3c3b4c'); const r = dice(29); for (let k = 0; k < 26; k++) (g.fillStyle = '#9b958d'), g.beginPath(), g.ellipse(w * r(), h * (0.55 + 0.45 * r()), 3 + 12 * r(), 3 + 8 * r(), r(), 0, 7), g.fill(); tag(g, w * 0.08, h * 0.5, w * 0.84, h * 0.34, '#4fb7ad', '#1f5a5c', 33), tag(g, w * 0.08, h * 0.28, w * 0.8, h * 0.15, null, '#a9a3c4', 34); };
const shop = {
  name: 'liosion-xanthippis floors', at: AT, seed: 11878, levels: 1, gf: 4.5, fh: 3, back: 0, first: 9, paint: 0x8d9096, slab: [0.15, 0x85888f],
  ring: [[-18.5, -13.45, 2], [-18.5, -22.9, 0], [-6.6, -23.6, 1], [-6.5, -13.52, 0]],
  frames: { K: { wall: 2 }, R: { wall: 0 } },
  storeys: { 2: [[10.08, 'blind']] }, panes: [], cloths: [], glows: [],
  plain: [['K', 0, null, -0.8, 4.5, 0, 0x7e8188], ['R', 0, null, -0.8, 4.5, 0, 0x9a948b, 0.6]],
  boxes: [['K', 0, 0.7, -0.8, 3.6, 0, 0.14, 0x74777d], ['K', 0, 10.08, 3.6, 4.5, 0, 0.2, 0x8b8f97], ['K', 2.55, 7.95, -0.8, 0.1, 0, 0.2, 0x5b4038]],
  boards: [['K', 0.75, 2.5, 0, 3.55, 0.04, 'shutter'], ['K', 2.5, 8, 0.1, 3.58, 0.06, 'glass', 0.05], ['K', 8.05, 10.05, 0, 3.58, 0.04, 'peeling'], ['K', 2.4, 6.7, 3.62, 5.1, 0.32, 'name', 0.12]],
  pictures: { shutter: [140, 284, roller('#c3c1bc', '#94918c', (g, w, h) => { tag(g, w * 0.1, h * 0.25, w * 0.8, h * 0.14, null, '#c5403c', 61); for (let k = 0; k < 3; k++) tag(g, w * 0.1, h * (0.44 + 0.17 * k), w * 0.8, h * 0.14, '#d8684e', '#3b4a86', 62 + k); })], glass: [520, 329, koligas], peeling: [140, 250, peeling], name: [452, 156, koligasSign] },
  street: [['clear', 'K', 3.5, 3.6, 2, 'tree']],
};

// ---- the arcade on the corner
const parquet = (one, two) => (g, w, h) => {
  ground(g, w, h, '#1f3a35'), (g.fillStyle = '#20282a'), g.fillRect(8, 8, w - 16, h - 14), (g.fillStyle = 'rgba(185,200,200,.14)'), g.fillRect(w * 0.15, 8, w * 0.2, h - 14), (g.fillStyle = '#8f8d86'), g.fillRect(w * 0.3, h * 0.74, w * 0.5, h * 0.18);
  g.save(), g.translate(w / 2, h * 0.27), says(g, one, -w * 0.21, 0, w * 0.44, 'plain', h * 0.085, '#e0b22f'), says(g, two, w * 0.23, 0, w * 0.4, 'plain', h * 0.085, '#e0b22f'), g.restore();
  strokes(g, w * 0.14, h * 0.36, w * 0.7, 9, '#dfe3df', 71), strokes(g, w * 0.28, h * 0.43, w * 0.42, 9, '#dfe3df', 72);
};
const stripes = (g, w, h) => { ground(g, w, h, '#35304a'); g.fillStyle = '#cfc6dc'; for (let y = 4; y < h; y += 11) g.fillRect(0, y, w, 3); };
const feather = (back, words) => (g, w, h) => { ground(g, w, h, back), g.save(), g.translate(w / 2, h / 2), g.rotate(-Math.PI / 2), says(g, words, 0, 2, h * 0.86, 'plain', w * 0.5, '#f1ecf6'), g.restore(); };
const BEIGE = 0xcfba94, WHITE = 0xdcdad3, PILLAR = 0xdedfd4, NAVY = 0x37333f;
const D = 15.21, floors = [0, 1, 2, 3, 4].map((k) => 4.9 + 3.1 * k);
const arcade = {
  name: 'liosion-xanthippis arcade', at: AT, seed: 11882, levels: 6, gf: 4.9, fh: 3.1, back: 0, first: 1, paint: BEIGE, slab: [0.32, WHITE], flats: { rail: 'wall', iron: WHITE, cloth: 0xd3cfc4, stripes: false },
  ring: [[-19.7, 4, 1], [-7.4, 4.8, 1], [-8.4, 20, 0], [-20.7, 19.2, 2], [-20.2, 12.4, 0]],
  frames: { Z: { wall: 0 }, D: { wall: 1 }, A: { wall: 1, from: [0, -3.3], to: [D, -3.3] }, end: { wall: 1, from: [0, 0], to: [0, -3.3] }, R: { wall: 3 }, M: { wall: 1, from: over.arcade.from, to: over.arcade.to } },
  storeys: { 0: [[12.33, 'flats']], 1: [[4.4, 'blind'], [D, 'flats']] },
  plain: [['A', 0, null, -0.8, 4.9, 0, 0x99948b], ['end', 0, null, -0.8, 4.9, 0, NAVY], ['Z', 3.3, null, -0.8, 4.9, 0, 0xcac3b3], ['R', 0, null, -0.8, 4.9, 0, 0xb8ab90]],
  panes: [...floors.map((y, k) => ['D', 1.6, 2.9, y + 1, y + 2.4, 0.04, WINDOW, 0, 1, k + 1]), ['A', 1.4, 3.6, 0, 2.7, 0.05, DOOR], ['A', 5.6, 7.6, 0, 2.6, 0.05, DOOR], ['Z', 3.9, 6.5, 0.3, 3.6, 0.05, SHOP, SMALL], ['Z', 7.2, 11.6, 0.9, 3.2, 0.05, BIG, SMALL, 2]],
  boxes: [
    ...wallOf.arcade.boxes,
    ['D', 0.1, 1, -0.8, 4.9, -0.7, 0, NAVY], ['D', 4.1, 4.9, -0.8, 4.9, -0.7, 0, NAVY], ...[7.9, 11.4].map((u) => ['D', u, u + 0.5, -0.8, 4.9, -0.7, 0, PILLAR]), ['D', 14.7, 15.19, -0.8, 4.9, -0.7, 0, PILLAR],
    ['D', 0, D, 4.55, 4.88, -0.3, 0, PILLAR], ['A', 14.65, 15.2, -0.8, 4.85, 0, 0.12, PILLAR], ['A', 5.2, 7.9, -0.8, 0.3, 0.1, 1, 0xaaa69d],
    ['D', 0, 4.35, 4.9, 5.75, 0.02, 1.2, WHITE], ['D', -0.2, 4.4, 20.35, 20.65, 0.9, 1.25, WHITE], ...[0, 1.4, 2.8].map((u) => ['D', u, u + 0.2, 20.36, 20.64, 0, 0.9, WHITE]), ['D', 4.4, 16.3, 20.35, 20.7, 0, 1.4, WHITE], ['Z', 0, 12.3, 20.36, 20.69, 0, 1.3, WHITE],
  ],
  floors: [['D', [[0, 0], [D, 0], [D, -3.35], [0, -3.35]], 4.86, false, 0xb9b7ae]],
  cloths: [['D', 8.6, 15, 7.75, 1.7, 1.2, 0x4f98a3], ['D', 9, 14.8, 10.85, 1.6, 0.6, 0xc9c4b8], ['D', 4.8, 8.6, 10.85, 1.5, 0.4, 0xb9b5aa], ['D', 4.8, 8.6, 13.95, 1.5, 0.4, 0xb9b5aa], ['Z', 0.5, 6, 7.75, 1.6, 1.2, 0x4f98a3]],
  boards: [...wallOf.arcade.boards, ['A', 8.3, 11.1, 0.1, 3.5, 0.06, 'wood', 0.1], ['A', 11.5, 14.5, 0.1, 3.5, 0.06, 'floor', 0.1], ['D', 0.1, 1, 0, 2.9, 0.03, 'stripes'], ['D', 4.1, 4.9, 0, 2.9, 0.03, 'stripes'], ['D', 1.3, 1.95, 0.2, 2.6, 0.4, 'feather'], ['D', 3.3, 3.95, 0.2, 2.6, 0.4, 'feather']],
  pictures: { sea: [440, 132, sea], teal: [440, 132, teal], wood: [250, 290, parquet('ΠΑΡΚΕΤΑ', 'ΞΥΛΕΙΑ')], floor: [250, 290, parquet('ΞΥΛΕΙΑ', 'ΠΑΡΚΕΤΑ')], stripes: [40, 132, stripes], feather: [64, 236, feather('#5b2f7c', 'parketa.gr')] },
  glows: [['A', 11.4, 1.2, 3, 3, 2, 1]],
  street: [...wallOf.arcade.street, ['clear', 'D', 4.3, 2.2, 2, 'tree'], ['clear', 'D', 12.8, 2.4, 2, 'tree'], ['mulberry', 'D', 7.3, 2.1, 0.9], ['mulberry', 'D', 11.6, 2, 0.8], ['cabinet', 'D', 15, 1.4]],
};

// ---- paint and parquet next door
const pgp = (g, w, h) => {
  ground(g, w, h, '#e6e5e0'), (g.fillStyle = '#2d6ca8'), g.fillRect(w * 0.36, h * 0.3, w * 0.3, h * 0.36), says(g, 'PGP', w * 0.5, h * 0.18, w * 0.26, 'plain', h * 0.2, '#d3342f', 900);
  for (const [t, y] of [['ΧΡΩΜΑΤΑ', 0.42], ['ΜΟΝΩΤΙΚΑ', 0.58]]) (g.font = `900 ${h * 0.14}px sans-serif`), (g.strokeStyle = '#2d6ca8'), (g.lineWidth = 5), g.save(), (g.textAlign = 'center'), (g.textBaseline = 'middle'), g.strokeText(t, w * 0.5, h * y, w * 0.4), g.restore(), says(g, t, w * 0.5, h * y, w * 0.4, 'plain', h * 0.14, '#f7f7f5', 900);
  says(g, 'PGP ΧΡΩΜΑΤΑ ΜΟΝΩΣΕΙΣ', w * 0.5, h * 0.76, w * 0.4, 'plain', h * 0.06, '#4a5560'), (g.fillStyle = '#c4c2bb'), g.fillRect(0, h - 5, w, 5);
};
const laminate = (g, w, h) => {
  ground(g, w, h, '#17151a'); const r = dice(44); for (let k = 0; k < 13; k++) (g.fillStyle = ['#5a3b28', '#7a5638', '#3d2b22', '#8c6b48'][k % 4]), g.fillRect(w * (0.05 + 0.07 * k), h * (0.42 + 0.05 * r()), w * 0.055, h * 0.42);
  (g.fillStyle = '#241f22'), g.fillRect(0, h * 0.27, w, h * 0.13), says(g, 'Laminate', w * 0.42, h * 0.335, w * 0.4, 'plain', h * 0.09, '#e4ddd0'); (g.fillStyle = '#b48d5a'); for (let k = 0; k < 5; k++) g.fillRect(w * 0.2, h * (0.76 + 0.045 * k), w * 0.5, h * 0.025);
};
const paints = (g, w, h) => {
  ground(g, w, h, '#20282c'), (g.fillStyle = '#2b9a90'), g.fillRect(0, 0, w * 0.8, h * 0.3), says(g, 'ΑΜΕΡΙΚΗΣ - ΕΥΡΩΠΗΣ - ΕΓΧΩΡΙΑ', w * 0.4, h * 0.2, w * 0.74, 'plain', h * 0.12, '#14322f');
  const r = dice(10); for (let k = 0; k < 40; k++) (g.fillStyle = ['#c8d3d6', '#4d86b5', '#b5473c', '#d9d2bd', '#3f7f6f'][k % 5]), g.fillRect(w * (0.02 + 0.74 * r()), h * (0.42 + 0.17 * (k % 3)), w * 0.035, h * 0.12);
  (g.fillStyle = '#c33d35'), g.fillRect(w * 0.03, h * 0.82, w * 0.3, h * 0.14), says(g, 'DRYPROOF', w * 0.18, h * 0.89, w * 0.26, 'plain', h * 0.1, '#f4f2ee'); (g.fillStyle = '#8d8f8d'), g.fillRect(w * 0.38, h * 0.3, 5, h);
  (g.fillStyle = '#77756e'), g.fillRect(w * 0.8, 0, w * 0.2, h), (g.fillStyle = '#23211f'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.815 + 0.026 * k), h * 0.06, w * 0.016, h * 0.94);
};
const doorway = (g, w, h) => { ground(g, w, h, '#d8d8d3'), (g.fillStyle = '#23282b'), g.fillRect(w * 0.03, h * 0.06, w * 0.32, h * 0.94), g.fillRect(w * 0.4, h * 0.06, w * 0.1, h * 0.94), g.fillRect(w * 0.52, h * 0.06, w * 0.1, h * 0.94), (g.fillStyle = '#5b7fa3'), g.fillRect(w * 0.7, h * 0.3, w * 0.22, h * 0.4), strokes(g, w * 0.72, h * 0.4, w * 0.18, 6, '#e8ecee', 3); };
const posters = (g, w, h) => { ground(g, w, h, '#b9b3aa'); const cols = ['#e4e3df', '#3f8fc4', '#dcd9d2', '#2f7fb8', '#e6e2da', '#c0463c']; for (let k = 0; k < 6; k++) (g.fillStyle = cols[k]), g.fillRect(w * (0.01 + 0.165 * k), h * 0.08, w * 0.155, h * 0.84), strokes(g, w * (0.03 + 0.165 * k), h * 0.2, w * 0.11, 9, k % 2 ? '#f0f2f2' : '#4a5a70', k + 2), strokes(g, w * (0.03 + 0.165 * k), h * 0.5, w * 0.11, 6, k % 2 ? '#f0f2f2' : '#8a4a44', k + 9); };
const CON = 0xa39a8b, L = 17;
const paint = {
  name: 'liosion-xanthippis paints', at: AT, seed: 11880, levels: 6, gf: 4.8, fh: 3.1, back: 1, first: 2, paint: 0xc4b392, slab: [0.3, 0xcfccc4], flats: { rail: 'wall', iron: 0xcac8c2, cloth: 0x3d7f68, stripes: false },
  ring: [[-8.4, 20, 1], [-9.54, 36.95, 2], [-29.36, 35.6, 2], [-28.6, 23.6, 2], [-32.8, 23.3, 2], [-32.4, 18.4, 0]],
  frames: { L: { wall: 0 }, S: { wall: 1 }, M: { wall: 0, from: over.paint.from, to: over.paint.to } },
  storeys: { 0: [[L - 0.6, 'flats'], [L - 0.02, 'blind']] },
  plain: [['L', 0, null, -0.8, 4.8, 0, 0x4b4744], ['S', 0, null, -0.8, 4.8, 0, 0xa79f92, 0.6]],
  boxes: [
    ...wallOf.paint.boxes,
    ['L', 0, 0.9, -0.8, 4.4, 0, 0.6, NAVY], ['L', 4.9, 5.6, -0.8, 4.4, 0, 0.6, NAVY], ['L', 10.8, 11.35, -0.8, 4.4, 0, 0.6, CON], ['L', 0, L - 0.02, 4.4, 4.82, 0, 0.62, CON],
    ['L', -5.5, -0.05, -0.8, 2.5, -0.3, 0, 0xa9a298], ...[2.2, 8.6, 12.2].map((u) => ['L', u, u + 0.85, 5.2, 5.8, 0.05, 0.4, 0xd4d3cd]),
  ],
  cloths: [['L', 0.5, 5.6, 10.8, 1.6, 0.9, 0xcfcabc], ['L', 6, 10.4, 10.8, 1.6, 0.8, 0xc4c0b4], ['L', 10.8, 16, 10.8, 1.6, 0.9, 0x37876a], ['L', 1, 9.5, 13.9, 1.6, 0.5, 0xcbc8ba], ['L', 10, 16, 13.9, 1.6, 0.7, 0x9fb27c], ['L', 10, 16, 17, 1.6, 1, 0x1f7a5c]],
  boards: [
    ...wallOf.paint.boards,
    ['L', 0.95, 4.85, 0, 4.35, 0.05, 'laminate', 0.06], ['L', 5.65, 10.75, 0, 2.6, 0.05, 'doorway', 0.08], ['L', 11.4, 16.9, 0, 2.9, 0.05, 'paints', 0.12], ['L', 5.65, 10.75, 2, 4.4, 0.75, 'pgp', 0, 0.12], ['L', 11.4, 16.9, 2.55, 4.4, 0.75, 'pgp', 0, 0.12],
    ['L', 0.05, 0.85, 0, 2.9, 0.63, 'stripes'], ['L', 4.92, 5.58, 0, 2.9, 0.63, 'stripes'], ['L', 4, 4.65, 0.2, 2.6, 0.9, 'feather'], ['L', 10.7, 11.4, 0.2, 2.8, 0.9, 'aechiko'], ['L', -5.4, -0.15, 0.1, 2.4, 0.03, 'posters'],
  ],
  pictures: { teal: [440, 132, teal], laminate: [230, 256, laminate], doorway: [300, 153, doorway], paints: [480, 253, paints], pgp: [400, 188, pgp], stripes: [40, 132, stripes], feather: [64, 236, feather('#8d4f93', 'parketa.gr')], aechiko: [56, 208, feather('#3f8a86', '~ ~ ~')], posters: [320, 140, posters] },
  glows: [['L', 14, 1.4, 3, 2.4, 1.8, 1]],
  street: [...wallOf.paint.street, ['clear', 'L', 4.2, 1.9, 2, 'tree'], ['clear', 'L', 12.7, 2, 2, 'tree'], ['mulberry', 'L', -1.4, 2.1, 1.1]],
};

// ---- Il Toto on the next corner north
const service = (g, w, h) => {
  ground(g, w, h, '#a59b8c'), (g.fillStyle = '#4c4a48'), g.fillRect(6, 4, w - 12, h * 0.2), (g.fillStyle = '#23302f'), g.fillRect(w * 0.27, h * 0.24, w * 0.7, h * 0.72), (g.fillStyle = '#93a09c'), g.fillRect(w * 0.6, h * 0.24, 4, h * 0.72);
  (g.fillStyle = '#cfdde2'), g.fillRect(4, h * 0.24, w * 0.23, h * 0.72), says(g, 'service', w * 0.13, h * 0.31, w * 0.2, 'plain', h * 0.07, '#c23a35'); for (let k = 0; k < 7; k++) strokes(g, w * 0.04, h * (0.4 + 0.075 * k), w * 0.17, 7, k > 4 ? '#c23a35' : '#2c5f94', k + 1);
  (g.fillStyle = '#e4e5e3'), g.fillRect(w * 0.33, h * 0.7, w * 0.17, h * 0.24), (g.fillStyle = '#3a4448'), g.beginPath(), g.arc(w * 0.415, h * 0.83, w * 0.055, 0, 7), g.fill();
};
const counter = (g, w, h) => { ground(g, w, h, '#1d1a19'), (g.fillStyle = '#c9c4b8'), g.fillRect(w * 0.14, h * 0.55, w * 0.68, h * 0.33), (g.fillStyle = '#b9803f'), g.fillRect(w * 0.12, h * 0.51, w * 0.72, h * 0.05), (g.fillStyle = '#6b655d'), g.fillRect(w * 0.2, h * 0.2, w * 0.5, h * 0.04), g.fillRect(w * 0.3, h * 0.36, w * 0.16, h * 0.15); g.fillStyle = '#e8c56a'; for (const x of [0.25, 0.45, 0.65]) g.beginPath(), g.arc(w * x, h * 0.13, 6, 0, 7), g.fill(); (g.fillStyle = '#dcd9d2'), g.fillRect(0, 0, w * 0.05, h), g.fillRect(w * 0.95, 0, w * 0.05, h); };
const RED = 0xc22d45, STONE = 0xa9998a, F = 16.9;
const toto = {
  name: 'liosion-xanthippis toto', at: AT, seed: 11871, levels: 5, gf: 4.3, fh: 3.05, back: 0, first: 1, paint: 0xb3a394, slab: [0.2, 0xc6beb2], flats: { rail: 'bars', iron: 0xb9b6af, cloth: false },
  ring: [[-15.6, -40.3, 1], [-6.4, -40.5, 1], [-6.6, -23.6, 2], [-15.2, -23.2, 0]],
  frames: { Y: { wall: 0 }, F: { wall: 1 }, P: { wall: 2 }, M: { wall: 1, from: over.toto.from, to: over.toto.to } },
  storeys: { 2: [[8.61, 'blind', { tint: 0xd2b7a8, worn: 0.3 }]], 0: [[7.2, 'flats'], [9.18, 'blind']], 1: [[1.2, 'blind'], [7.2, 'flats'], [10.8, 'blind'], [F, 'flats']] },
  plain: [['P', 0, null, -0.8, 4.3, 0, 0xc4ab9d, 0.4], ['F', 0, null, -0.8, 4.3, 0, STONE], ['Y', 0, null, -0.8, 4.3, 0, STONE]],
  panes: [...[0, 1, 2, 3].map((k) => ['F', 8.2, 9.8, 5.2 + 3.05 * k, 6.7 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]), ['Y', 5, 6.4, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ...wallOf.toto.boxes,
    ['F', 4.2, 12.7, 3.45, 3.95, 0, 0.35, 0xb9ae9a], ['F', 7.2, 10.8, 4.12, 4.3, 0, 1.2, 0xc6beb2], ['F', 13, 16.88, -0.8, 0.25, 0, 0.08, 0x1c1b1c], ['Y', 0.05, 4, -0.8, 0.25, 0, 0.08, 0x1c1b1c],
    ['F', 9, 12.4, 2.75, 2.9, 1.7, 4, RED], ['F', 9.4, 11.8, 0.92, 1, 2.3, 3, 0xb0743c], ['F', 9.5, 9.6, -0.3, 0.92, 2.6, 2.7, 0x1d1d1f], ['F', 11.6, 11.7, -0.3, 0.92, 2.6, 2.7, 0x1d1d1f],
  ],
  rounds: [['F', 10.7, 2, 0.05, -0.3, 2.75, 0x2a2a2c]],
  rails: [['F', 7.2, 10.8, 4.3, 0.95, 1.16, 'bars', 0xb9b6af]],
  cloths: [['F', 12.7, 16.9, 3.95, 2, 1.1, RED, 0.05], ['Y', 0, 4.2, 3.94, 1.9, 1.1, RED, 0.05]],
  boards: [...wallOf.toto.boards, ['F', 0.5, 3.9, 0, 3.4, 0.04, 'service', 0.05], ['F', 4.4, 8.2, 0, 3.4, 0.04, 'one'], ['F', 8.7, 12.5, 0, 3.4, 0.04, 'two'], ['F', 13.1, 16.7, 0.27, 3.3, 0.05, 'counter', 0.3], ['Y', 0.2, 3.9, 0.27, 3.3, 0.05, 'counter', 0.3], ['F', 13.6, 15.8, 3.1, 3.6, 0, 'toto', 0.1, 'cloth'], ['Y', 1.1, 3.2, 3.1, 3.6, 0, 'toto', 0.1, 'cloth'], ['Y', 6.8, 8.9, 0, 3, 0.04, 'one']],
  pictures: { sea: [440, 132, sea], service: [220, 220, service], one: [180, 161, roller('#9ba0a3', '#74797c', (g, w, h) => tag(g, w * 0.12, h * 0.33, w * 0.45, h * 0.35, '#d5d5d3', '#b93440', 81))], two: [180, 161, roller('#9ba0a3', '#74797c', (g, w, h) => tag(g, w * 0.15, h * 0.42, w * 0.6, h * 0.42, null, '#33363a', 82))], counter: [230, 194, counter], toto: plate(200, 46, '#c22d45', [['IL TOTO', 0.52, 'slab', 30, '#3c1118']]) },
  glows: [['F', 15, 1.4, 3, 2.6, 1.9, 1.2]],
  street: [...wallOf.toto.street, ['clear', 'F', 2, 4.4, 2, 'tree'], ['clear', 'F', 10.5, 5, 2, 'tree'], ['mulberry', 'F', 3.9, 4, 1], ['planter', 'F', 8.7, 4.2], ['planter', 'F', 12.8, 3.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_17': { 11879: old, 11878: shop, 11882: arcade, 11880: paint, 11871: toto } };
