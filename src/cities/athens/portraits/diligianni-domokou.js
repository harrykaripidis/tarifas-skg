// Θεόδωρου Δηλιγιάννη and Δομοκού, across from the station of Larissa, which has a model of its own. Measured on panoramas and photographs of 2022 and 2023 (Mapillary 2531204107015357, 1052583552308314, 2766273797002434,
// 1163699937525862, 379498177314609, 763257378154627, 155365263571117, 415107953819264, 390342365861864, 494822438779618, 1028706151508495, 1089293142419817, 3656623947952482).
import { BIG, OFFICE, ground, plate, says } from './draw.js';

const AT = [-1196, -1923], CREAM = 0xf0e5bd, WHITE = 0xe9e5d8, TILE = 0xa5593f, IRON = 0x3a302d;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** All signs of a street share one sheet, so whatever is drawn over the edge of a picture would come out on somebody else's. */
const within = (pictures) => Object.fromEntries(Object.entries(pictures).map(([k, [w, h, draw]]) => [k, [w, h, (g) => { g.save(), g.beginPath(), g.rect(0, 0, w, h), g.clip(), draw(g, w, h), g.restore(); }]]));
/** Handwriting that nobody can read, as on the walls there. */
const scribble = (g, x, y, wide, high, col, thick, seed) => {
  const r = dice(seed), n = Math.max(3, Math.round(wide / high / 0.45)), step = wide / n;
  (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + high * (0.3 + 0.5 * r()));
  for (let k = 0, X = x; k < n; k++) {
    const go = step * (0.5 + r()), up = y - high * 0.3 * r(), low = y + high * (0.7 + 0.5 * r());
    if (r() < 0.45) g.lineTo(X + go * 0.4, up), g.lineTo(X + go * (0.1 + 0.6 * r()), low), g.lineTo(X + go, y + high * r());
    else g.bezierCurveTo(X + go * 1.8, up, X - go * 0.6, up, X + go * 0.2, y + high * 0.6), g.quadraticCurveTo(X + go * 0.4, low + high * 0.3, X + go, y + high * (0.2 + 0.5 * r()));
    X += go;
  }
  g.stroke();
};
/** Rough stones set in mortar, ochre, pink and grey: a honeycomb with its corners pushed about. */
const rubble = (g, w, h) => {
  const cols = Math.round(w / 17), W = w / cols, H = 12.5, r = dice(31), rand = Array.from({ length: 2 * cols * 31 }, r), key = (m, j) => ((m + 4 * cols) % (2 * cols)) * 31 + ((j + 3) % 31); // the same at both ends, for several stand in a row
  const at = (m, j) => { const k = key(m, j); return [(m * W) / 2 + 7 * (rand[k] - 0.5), j * H + ((m + j) % 2 ? -2.2 : 2.2) + 6 * (rand[(k + 1) % rand.length] - 0.5)]; };
  ground(g, w, h, '#a39a8a'), (g.strokeStyle = '#94897a'), (g.lineWidth = 1.6), (g.lineJoin = 'round');
  for (let j = -1; j * H < h + H; j++) for (let i = -1; i * W < w + W; i++) {
    const m = 2 * i + (Math.abs(j) % 2);
    g.beginPath(), [[m, j], [m + 1, j], [m + 2, j], [m + 2, j + 1], [m + 1, j + 1], [m, j + 1]].forEach((q) => g.lineTo(...at(...q))), g.closePath(), (g.fillStyle = ['#d6c6a9', '#ccb59c', '#c9bb9f', '#dccfb4', '#c2ad94', '#b8b0a2', '#d2b8a2', '#d9c8a8'][Math.floor(8 * rand[key(m, j)])]), g.fill(), g.stroke();
  }
};
const sash = (bars) => (g, w, h) => {
  ground(g, w, h, bars ? '#3a312c' : '#8b8f8c'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, bars ? '#2b3036' : '#33415c'), f.addColorStop(1, bars ? '#4a5057' : '#7288a0'), (g.fillStyle = f);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) g.fillRect(w * (0.08 + i * 0.45), h * (0.05 + j * 0.31), w * 0.39, h * 0.28);
  (g.fillStyle = '#4d4038'); if (bars) for (let k = 0; k < 7; k++) g.fillRect(w * (0.06 + k * 0.14), 0, 3, h);
  (g.fillStyle = 'rgba(0,0,0,.4)'), g.fillRect(0, 0, w, h * 0.05), g.fillRect(0, 0, w * 0.06, h);
};
const seal = (g, x, y, r, col, back) => { (g.fillStyle = col), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.strokeStyle = back), (g.lineWidth = r * 0.12), g.beginPath(), g.arc(x, y, r * 0.72, 0, 7), g.stroke(), (g.fillStyle = back), g.beginPath(), g.ellipse(x, y, r * 0.3, r * 0.42, 0, 0, 7), g.fill(); };

// ---- the municipality's centre: an old school on a base of stone, with a tower
const sPanes = Array.from({ length: 15 }, (_, k) => 4.75 + 2.13 * k);
const centre = {
  name: 'domokou-centre', at: AT, seed: 17759, style: 2, levels: 3, gf: 4, fh: 3.6, back: 0, first: 9, paint: CREAM,
  ring: [[34.2, 9.4, 2], [47.6, 12, 1], [42.8, 35.8, 1], [59.5, 39.2, 1], [56.7, 53.2, 1], [26.5, 47.2, 1]],
  frames: { N: { wall: 0 }, S: { wall: 4 }, W: { wall: 5 }, towerN: { wall: 5, from: [0, -5], to: [0, 0] }, towerS: { wall: 5, from: [4.2, 0], to: [4.2, -5] } },
  storeys: { 0: [[13.65, 'blind']], 1: [[24.28, 'blind']], 2: [[17.04, 'blind']], 3: [[14.28, 'blind']], 4: [[30.79, 'blind']], 5: [[38.58, 'blind']] },
  plain: [['N', 0, null, -0.8, 4, 0, 0xb3a08c], ['W', 0, null, -0.8, 4, 0, 0xb3a08c], ['S', 0, null, -0.8, 4, 0, 0xb3a08c]],
  panes: [],
  boxes: [
    // the tower, over the roof of the rest
    ['W', 0, 4.2, 4, 15.9, -5, 0.2, CREAM], ['W', -0.6, 4.8, 15.9, 16.1, -5.6, 0.8, WHITE], ['W', -0.7, 4.9, 16.1, 16.25, -5.7, 0.9, TILE], ['W', -0.2, 4.3, 4.75, 4.95, 0.2, 1.1, WHITE], ['W', 0.4, 0.62, 5, 15.4, 0.2, 0.3, 0xf0e8c8], ['W', 3.35, 3.57, 5, 15.4, 0.2, 0.3, 0xf0e8c8],
    ['W', 0.7, 3.25, 11.35, 11.5, 0.2, 0.3, 0xf0e8c8],
    // the steps up to its door
    ...[0, 1, 2, 3, 4, 5].map((k) => ['W', -0.3, 4.2, -0.6 + 0.32 * k, -0.28 + 0.32 * k, 0, 3.4 - 0.45 * k, 0xd2bfa8]), ['W', -0.9, -0.3, -0.8, 2.1, 0, 2.4, 0xbfa995], ['W', 4.2, 4.8, -0.8, 2.1, 0, 2.4, 0xbfa995], ['W', 0, 4.2, 1.3, 4.75, 0, 0.2, 0xe0d2a8],
    ['W', 4.2, 38.58, 3.95, 4.12, 0, 0.12, 0xcfc4ae], ['N', 0, 13.65, 3.95, 4.12, 0, 0.12, 0xcfc4ae], ['W', 8.1, 12.4, 4.15, 5.05, 0.03, 0.12, 0x5f93b8], ['W', 12.75, 12.83, 0.6, 4.4, 0.02, 0.1, 0x55504a],
    ...[6.4, 11, 17, 23, 26.5, 30.6, 37].map((u) => ['W', u, u + 0.55, -0.3, 0.42, 0.35, 0.9, 0xb9a58f]), ['W', 31.8, 34, -0.3, 1.5, 0.3, 0.8, 0x4d5650],
  ],
  sweeps: [{ path: [['N', 0], ['N'], ['W'], ['S']], col: WHITE, profile: [[0, 11.95], [0.35, 12.05], [0.65, 12.25], [0.7, 12.5], [0, 12.55]] }, { path: [['N', 0], ['N'], ['W'], ['S']], col: TILE, profile: [[0.8, 12.5], [0.8, 12.6], [-6.8, 15.9], [-6.8, 12.4]] }],
  hedges: [6.4, 11, 17, 23, 26.5, 30.6, 37].map((u) => ['W', u + 0.2, u + 0.6, 0.6, 1]),
  boards: [...[0, 1, 2, 3].map((k) => ['W', 4.82 + 8.44 * k, 13.26 + 8.44 * k, -0.45, 3.95, 0.03, 'rubble']), ['N', 0, 6.8, -0.45, 3.95, 0.03, 'rubble'], ['N', 6.8, 13.65, -0.45, 3.95, 0.03, 'rubble'], ...[0, 8, 16, 23].map((u) => ['S', u, u + 7.7, -0.45, 3.95, 0.03, 'rubble']),
    ...sPanes.flatMap((u) => [['W', u, u + 1.25, 4.95 + 0.15, 6.95, 0.04, 'sash', 0.12], ['W', u, u + 1.25, 9.2, 11.15, 0.04, 'sash', 0.05]]), ...[2, 6, 10, 14, 18, 22, 26].flatMap((u) => [['S', u, u + 1.25, 5.1, 6.95, 0.04, 'sash', 0.12], ['S', u, u + 1.25, 9.2, 11.15, 0.04, 'sash', 0.05]]),
    ['W', 0.85, 3.1, 13, 14.9, 0.22, 'attic'], ['W', 0.75, 3.2, 5.15, 11.3, 0.22, 'strip', 0.1], ['N', 1, 5.2, 5, 7.2, 0.04, 'attic', 0.1], ['N', 5.6, 9.8, 5, 7.2, 0.04, 'attic', 0.1], ['N', 1, 5.2, 9, 11.2, 0.04, 'attic', 0.1], ['N', 5.6, 9.8, 9, 11.2, 0.04, 'attic', 0.1], ['W', 1.25, 2.75, 1.35, 4.2, 0.22, 'gate', 0.2], ['W', 8.12, 12.38, 4.17, 5.03, 0.14, 'solidarity', 0.15], ['W', 3.3, 3.9, 2.6, 4, 0.22, 'plaque']],
  pictures: within({ rubble: [430, 226, rubble], sash: [56, 88, sash(false)], strip: [90, 220, (g, w, h) => { ground(g, w, h, '#e4dbb8'); for (let i = 0; i < 3; i++) for (let j = 0; j < 9; j++) for (let q = 0; q < 2; q++) (g.fillStyle = ['#6f7c86', '#8a959a', '#5b6872'][(i * 2 + j + q) % 3]), g.fillRect(3 + i * 30 + q * 12.5, 2 + j * 24.3, 11, 22.5); }], attic: [100, 84, (g, w, h) => { ground(g, w, h, '#4b4f50'), (g.fillStyle = '#7f8c94'); for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) g.fillRect(3 + i * 16.2 + (i > 2 ? 2 : 0), 3 + j * 20.5, 13, 17); }],
    gate: [90, 170, (g, w, h) => { ground(g, w, h, '#4d3524'), (g.fillStyle = '#1f1a16'), g.fillRect(6, 8, w - 12, h * 0.6), (g.strokeStyle = '#8a5f3c'), (g.lineWidth = 2); for (let x = 10; x < w; x += 9) g.beginPath(), g.moveTo(x, 8), g.lineTo(x, h * 0.63), g.stroke(); (g.fillStyle = '#6d4a30'), g.fillRect(8, h * 0.68, w / 2 - 12, h * 0.26), g.fillRect(w / 2 + 4, h * 0.68, w / 2 - 12, h * 0.26), g.fillRect(w / 2 - 2, 0, 4, h); }],
    solidarity: [420, 84, (g, w, h) => { ground(g, w, h, '#5f93b8'), (g.strokeStyle = '#d5e2ea'), (g.lineWidth = 1.5), g.strokeRect(5, 5, w - 10, h - 10), seal(g, 52, h / 2, 23, '#22303c', '#e8eef2'), says(g, 'ΔΗΜΟΣ', 122, 32, 90, 'plain', 18, '#fff'), says(g, 'ΑΘΗΝΑΙΩΝ', 122, 53, 90, 'plain', 18, '#fff'), g.fillRect(180, 16, 1.5, h - 32), seal(g, 222, h / 2, 23, '#e8eef2', '#5f93b8'), says(g, 'ΚΕΝΤΡΟ ΥΠΟΔΟΧΗΣ', 326, 32, 150, 'plain', 18, '#fff'), says(g, '& ΑΛΛΗΛΕΓΓΥΗΣ', 326, 53, 150, 'plain', 18, '#fff'); }],
    plaque: plate(46, 100, '#6f9fc0', [['ΔΗΜΟΣ', 0.2, 'plain', 10, '#fff'], ['ΑΘΗΝΑΙΩΝ', 0.34, 'plain', 10, '#fff']]) }),
  glows: [['W', 2, 1.6, 2.6, 1.8, 1.5, 1]],
};

// ---- the city's library: low, on a terrace, with a portico in the middle that reaches the street
const wPanes = Array.from({ length: 14 }, (_, k) => 46.9 + 2.13 * k), nPanes = Array.from({ length: 9 }, (_, k) => 2 + 2.8 * k), pillars = [28.4, 33.2, 38.9, 43.9];
const library = {
  name: 'domokou-library', at: AT, seed: 17765, style: 2, levels: 2, gf: 4, fh: 1.95, back: 0, first: 9, paint: CREAM,
  // the house itself, which stands a little further back than the wall of its terrace that the map has
  ring: [[29.9, -81.8, 2], [23.97, -44.055, 2], [18.04, -6.31, 1], [6.2, -8.05, 1], [11.6, -45.825, 1], [17, -83.6, 1]],
  // the long walls are two each in the ring, for nothing may be further than 20 m from a corner of it
  frames: { E: { wall: 1, from: [0, 0], to: [76.42, 0] }, S: { wall: 2 }, W: { wall: 4, from: [0, 0], to: [76.32, 0] }, wall: { wall: 4, from: [38.2, 4.95], to: [78.2, 0.94] } },
  storeys: { 0: [[38.21, 'blind']], 1: [[38.21, 'blind']], 2: [[11.97, 'blind']], 3: [[38.16, 'blind']], 4: [[38.16, 'blind']], 5: [[13.02, 'blind']] },
  plain: [['E', 0, null, -0.8, 4, 0, CREAM], ['S', 0, null, -0.8, 4, 0, CREAM], ['W', 0, null, -0.8, 4, 0, CREAM]],
  panes: [['W', 34.9, 38.4, 3.7, 6.2, 0.1, BIG, OFFICE, 2]],
  boxes: [
    // the terrace over the crossing, with what is built into it
    ['S', -1.15, 13, -0.8, 4.05, 0, 1.9, 0xf0e4b8], ['S', -1.2, 13.05, 4.05, 4.2, 0, 1.96, 0xefe6c4], ['S', -1.2, 13.05, 3.35, 3.45, 1.9, 1.96, 0xefe6c4], ['S', -0.9, 10.8, 4.2, 4.42, 1, 1.75, 0x66794a], ['S', -0.6, 11, 4.2, 4.3, 1.3, 1.9, 0x5a6b42],
    ['S', 4.1, 7.6, 2.55, 3.05, 1.9, 1.94, 0xeae6da], ['S', 4.05, 4.15, -0.6, 2.55, 1.9, 1.95, 0xcfc193], ['S', 7.5, 7.6, -0.6, 2.55, 1.9, 1.95, 0xcfc193], ['S', 7.9, 11.2, 3.0, 3.08, 1.9, 1.98, 0xcfc193], ['S', 7.4, 12, 2.6, 2.66, 1.9, 3, 0xa8aaa6],
    ['S', 11.35, 12.75, 0.75, 4.1, 2.0, 2.12, 0x4d4f50], ['S', 11.6, 11.68, -0.5, 0.75, 2.02, 2.1, 0x8d8f8f], ['S', 12.4, 12.48, -0.5, 0.75, 2.02, 2.1, 0x8d8f8f],
    // frame with the torn sheet on the terrace
    ['S', 7, 7.08, 4.2, 6.75, 0.9, 0.98, 0xe8e6e0], ['S', 9.1, 9.18, 4.2, 6.75, 0.9, 0.98, 0xe8e6e0], ['S', 7, 9.18, 6.68, 6.76, 0.9, 0.98, 0xe8e6e0], ['S', 7.2, 8.7, 6, 6.68, 0.93, 0.95, 0xb5ada4],
    // the long wall of stone up Δομοκού, and the lower one past the portico
    ['wall', 0, 40.2, -0.8, 3.55, -0.4, 0, 0xb3a08c], ['wall', 0, 40.2, 3.55, 3.68, -0.45, 0.06, 0xd8cbb4], ['W', 0, 34.6, -0.8, 2.2, 4.45, 4.86, 0x8d8272], ['W', 0, 34.6, 2.2, 2.32, 4.4, 4.9, 0xcfc2ac], ['wall', 40, 40.45, -0.8, 4.05, -1.2, 0.02, 0xb3a08c],
    // the portico
    ...pillars.map((u) => ['W', u, u + 1.25, 2.2, 10.2, 3, 4.2, 0xf1ead2]), ['W', 27.6, 46.4, 10.2, 10.42, 0, 5.7, 0xe3d9bd], ['W', 27.5, 46.5, 10.42, 10.6, -6, 5.85, WHITE], ['W', 27.4, 46.6, 10.6, 10.72, -6.1, 5.95, TILE], ['W', 28.2, 45.1, 5.9, 10.3, -8, 0.06, 0xeee4c0], ['W', 44.4, 45.1, -0.8, 10.2, 0, 1.6, 0xeee4c0], ['W', 28.2, 29, -0.8, 10.2, 0, 1.6, 0xeee4c0],
    ['W', 37.6, 41.4, 6.35, 7.7, 0.1, 0.25, 0xe9e8e0], ['W', 34.6, 38.8, 3.4, 3.7, 0, 1.2, 0xd5cab2],
  ],
  floors: [['W', [[38.2, 4.85], [78, 0.9], [78, 0], [38.2, 0]], 3.6, true, 0xb9ad98], ['W', [[28, 4.6], [38.3, 4.6], [38.3, 0], [28, 0]], 2.25, true, 0xb9ad98]],
  // what grows on the terrace
  rails: [['S', -0.4, 1.6, 4.1, 0.9, 1.3, 'plant', 0x8fa57c], ['S', 1.4, 3.4, 4.05, 0.8, 1.5, 'plant', 0x7d936c], ['S', 3, 5, 4.1, 0.95, 1.2, 'plant', 0x9ab088], ['S', 5.4, 7.4, 4.1, 1, 1.4, 'plant', 0x8fa57c], ['S', 7.6, 9.6, 4.1, 1.6, 1.45, 'plant', 0x7d936c], ['S', 8.2, 10.2, 4.1, 1.9, 1.15, 'plant', 0x9ab088], ['S', 8.9, 10.9, 4.1, 1.5, 1.6, 'plant', 0x8fa57c], ['S', 8.6, 10.6, 4.1, 1.7, 0.9, 'plant', 0x7d936c], ['wall', 0, 38, 3.66, 1.05, -0.2, 'bars', IRON], ['W', 0, 28.2, 2.3, 1.1, 4.65, 'bars', IRON], ['W', 29.7, 33.1, 2.3, 1.1, 4.4, 'bars', IRON], ['W', 34.8, 38.1, 0, 2.6, 4.5, 'bars', IRON]],
  sweeps: [{ path: [['W', 0], ['W'], ['S'], ['E']], col: WHITE, profile: [[0, 6.6], [0.6, 6.68], [0.65, 6.98], [0, 7]] }, { path: [['W', 0], ['W'], ['S'], ['E']], col: TILE, profile: [[0.72, 6.96], [0.72, 7.06], [-5.9, 9.8]] }],
  boards: [...[0, 1, 2, 3].map((k) => ['wall', 10.03 * k, 10.03 * (k + 1), -0.45, 3.55, 0.02, 'rubble']), ['wall', 27.2, 36.4, 0.2, 2.6, 0.04, 'writing'], ...[0, 1, 2, 3].map((k) => ['W', 8.65 * k, 8.65 * (k + 1), -0.5, 2.2, 4.88, 'rubble']),
    ...wPanes.map((u) => ['W', u, u + 0.95, 4.35, 5.95, 0.03, 'barred', 0.15]), ...nPanes.map((u) => ['W', u, u + 1.2, 3.2, 5.2, 0.03, 'barred', 0.15]), ...[1.5, 2.45, 3.4, 4.35, 7.35, 8.3, 9.25, 10.2].map((u) => ['S', u, u + 0.45, 4.75, 5.7, 0.03, 'barred', 0.15]),
    ['S', 5.25, 6.6, 4.2, 6.2, 0.04, 'brown'], ['S', 0.45, 1.3, 1.5, 2.4, 1.92, 'grille'], ['S', 2.2, 3.05, -0.1, 2.25, 1.92, 'grille'], ['S', 5, 6.2, 2.7, 3, 1.96, 'grille'], ['S', 7.9, 9.3, -0.4, 2.45, 1.92, 'green'], ['S', 11.4, 12.7, 0.8, 4.05, 2.14, 'banner', 0.2],
    ['W', 37.62, 41.38, 6.37, 7.68, 0.27, 'title', 0.2], ...[30.5, 42.6].flatMap((u) => [['W', u, u + 1, 7.4, 8.9, 0.09, 'barred', 0.1], ['W', u, u + 1, 3.9, 5.5, 0.09, 'barred', 0.1]])],
  pictures: within({ rubble: [430, 170, rubble], barred: [48, 84, sash(true)],
    writing: [380, 100, (g, w, h) => { rubble(g, w, h); for (const [x, col, seed] of [[30, '#b04a3c', 5], [210, '#4a4a4c', 9]]) scribble(g, x, 24, 135, 52, col, 13, seed), scribble(g, x, 24, 135, 52, '#cdc8be', 6, seed); }],
    brown: [90, 134, (g, w, h) => { ground(g, w, h, '#6b3426'), (g.fillStyle = '#2b2624'), g.fillRect(8, 6, w - 16, h * 0.42), (g.fillStyle = '#8f8d88'); for (let x = 14; x < w - 8; x += 10) g.fillRect(x, 6, 2, h * 0.42); (g.fillStyle = '#7d4333'); for (const x of [10, 49]) g.fillRect(x, h * 0.54, 31, h * 0.17), g.fillRect(x, h * 0.76, 31, h * 0.2); }],
    grille: [64, 120, (g, w, h) => { ground(g, w, h, '#6b675d'), (g.fillStyle = '#eceae4'), g.fillRect(0, 0, w, 4), g.fillRect(0, h - 4, w, 4), g.fillRect(0, 0, 4, h), g.fillRect(w - 4, 0, 4, h), g.fillRect(0, h * 0.45, w, 6); for (let x = 9; x < w; x += 9) g.fillRect(x, 0, 3, h); }],
    green: [90, 170, (g, w, h) => { ground(g, w, h, '#1f4a38'), (g.fillStyle = '#17382b'), g.fillRect(w / 2 - 1, 0, 3, h), g.fillRect(0, 0, w, 5), g.fillRect(0, 0, 4, h), (g.fillStyle = '#c9c8c0'), g.fillRect(w / 2 - 9, h * 0.5, 6, 9); }],
    banner: [150, 360, (g, w, h) => { ground(g, w, h, '#e6e1d8'); const r = dice(13); for (let k = 0; k < 24; k++) (g.fillStyle = ['#b09a90', '#cdbdb0', '#8d7f80', '#d8c8bc'][k % 4]), g.fillRect(4 + k * 6, 6, 5, h * (0.08 + 0.07 * r())); (g.strokeStyle = '#a07f7a'), (g.lineWidth = 3), g.beginPath(), g.ellipse(w * 0.5, h * 0.34, 34, 26, 0.3, 0, 7), g.stroke(), (g.fillStyle = '#c49a8c'), g.fillRect(w * 0.26, h * 0.42, w * 0.5, 16), g.fillRect(w * 0.2, h * 0.47, w * 0.58, 12);
      ['Κεντρική', 'Βιβλιοθήκη', 'Δήμου Αθηναίων'].forEach((t, k) => says(g, t, w / 2, h * (0.56 + 0.06 * k), w * 0.88, 'plain', 23, '#4a2f33')), (g.fillStyle = '#a59b93'); for (let k = 0; k < 5; k++) g.fillRect(w * 0.16, h * (0.745 + k * 0.025), w * 0.68, 3); seal(g, w * 0.36, h * 0.92, 11, '#4a3a3a', '#e6e1d8'), g.fillRect(w * 0.55, h * 0.905, 34, 10); }],
    title: plate(300, 104, '#e9e8e0', [['ΔΗΜΟΣ ΑΘΗΝΑΙΩΝ', 0.2, 'didot', 23, '#55534e'], ['ΠΟΛΙΤΙΣΜΙΚΟΣ ΟΡΓΑΝΙΣΜΟΣ', 0.47, 'didot', 15, '#55534e'], ['ΔΗΜΟΤΙΚΗ ΒΙΒΛΙΟΘΗΚΗ', 0.76, 'didot', 24, '#3f3d3a']]) }),
  glows: [['W', 37, 2.5, 2.6, 1.6, 1.5, 1.1]],
};

// ---- the small house of the railway at the corner of the forecourt
const SAND = 0xe0cd9a, PALE = 0xc4bfb0, LINE = 0xb5a173;
/** The whole wall round window and door in one picture, so that the paint has no edge. */
function tags(g, w, h) {
  const U = w / 7.91, Y = h / 3.85; ground(g, w, h, '#cdb98a'), (g.fillStyle = '#b5a173'); for (const y of [0.7, 1.35, 2, 2.65, 3.3]) g.fillRect(0, h - y * Y, w, 2);
  [[2.95, 3.25, 0.9, 0.24, '#4a5c86', 2], [4.05, 2.95, 0.7, 0.2, '#5a6f96', 2], [2.95, 2.75, 1.3, 0.26, '#3f6fb0', 2], [3.05, 2.4, 1.2, 0.22, '#3f6fb0', 2], [2.95, 2, 1.55, 0.7, '#1c1a1c', 4], [4.4, 2.2, 0.4, 0.4, '#1c1a1c', 2], [1.5, 1, 1, 0.45, '#a8325a', 5], [1.45, 0.45, 1.2, 0.3, '#1f1d1f', 3], [2.95, 0.6, 0.95, 0.4, '#4a78a8', 3], [4.05, 0.6, 0.8, 0.28, '#7d2f5a', 2], [6.6, 1.7, 0.6, 0.4, '#1f1d1f', 3], [7.3, 1.5, 0.45, 0.7, '#3d4c8c', 3], [6.65, 1, 0.55, 0.35, '#2d2a30', 2], [6.7, 0.5, 0.9, 0.4, '#45414a', 2]]
    .forEach(([u, y, wide, high, col, thick], k) => scribble(g, u * U, h - y * Y, wide * U, high * Y, col, thick, 100 + 37 * k));
}
const small = {
  name: 'domokou-railway', at: AT, seed: 30700, style: 2, levels: 2, gf: 4.1, fh: 3.1, back: 0, first: 9, paint: SAND,
  ring: [[-10.9, -1, 1], [-12.2, 6.8, 2], [-23.7, 4.9, 2], [-22.4, -2.9, 1]],
  frames: { E: { wall: 0 }, N: { wall: 3 } }, storeys: { 0: [[7.91, 'blind']], 1: [[11.66, 'blind']], 2: [[7.91, 'blind']], 3: [[11.66, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.1, 0, 0xcdb98a], ['N', 0, null, -0.8, 4.1, 0, PALE]],
  panes: [],
  boxes: [
    ...[['E', 7.91], ['N', 11.66]].flatMap(([f, l]) => [[f, -0.15, l + 0.12, 4, 4.18, 0, 0.16, 0xd9cda8], [f, -0.08, l + 0.06, 3.85, 4, 0, 0.09, 0xcbbd94], [f, -0.18, l + 0.15, 7.3, 7.5, 0, 0.2, 0xd9cda8], [f, 0, l, 8.05, 8.17, 0, 0.08, 0xbcae8a], ...[4.75, 5.4, 6.05, 6.7].map((y) => [f, 0, l, y, y + 0.04, 0, 0.02, LINE])]), ...[0.7, 1.35, 2, 2.65, 3.3].map((y) => ['N', 0, 11.66, y, y + 0.04, 0, 0.02, 0x9b9688]),
    ['E', 1.05, 2.75, 1.35, 3.55, 0, 0.08, 0xe0d9c4], ['E', 3.95, 4.75, 5.1, 5.65, 0.05, 0.4, 0xd6d4cc], ['E', 4.9, 6.5, -0.6, 0.45, 0, 0.5, 0xb7ab92], ['N', 6.5, 8.9, 2.55, 4, 0, 0.08, 0xd2cdc0],
    // the gate next to it, and the iron fence of the forecourt
    ['N', 0.4, 1, -0.8, 2.4, 0.2, 0.7, 0xb9ad92], ['N', 1.05, 3.5, -0.2, 1, 0.5, 0.56, 0x27333a], ['N', 3.5, 3.62, -0.6, 2.5, 0.45, 0.6, 0x27333a],
  ],
  rails: [['N', 1.05, 3.5, 1, 1.35, 0.53, 'bars', 0x27333a]],
  boards: [['E', 1.45, 2.8, 4.95, 6.75, 0.03, 'shut'], ['E', 5.1, 6.45, 4.95, 6.75, 0.03, 'shut'], ['E', 1.25, 2.55, 1.5, 3.4, 0.1, 'shut'], ['E', 4.95, 6.45, 0.45, 3.7, 0.05, 'porch'], ['E', 0, 7.91, 0, 3.85, 0.025, 'tags'], ...[4.3, 6.9, 9.5].map((u) => ['N', u, u + 0.95, 5.1, 6.5, 0.03, 'shut']), ['N', 6.7, 8.7, 2.7, 3.85, 0.1, 'shut'], ['N', 0.3, 1.6, 0.4, 3.75, 0.03, 'porch'], ['E', 3.97, 4.73, 5.12, 5.63, 0.42, 'fan']],
  pictures: within({ shut: [80, 110, (g, w, h) => { ground(g, w, h, '#2d2a28'), (g.strokeStyle = '#54493f'), (g.lineWidth = 2); for (let x = 6; x < w; x += 9) g.beginPath(), g.moveTo(x, 0), g.lineTo(x, h), g.stroke(); for (const y of [0.25, 0.5, 0.75]) g.beginPath(), g.moveTo(0, h * y), g.lineTo(w, h * y), g.stroke(); }],
    porch: [96, 200, (g, w, h) => { ground(g, w, h, '#6b5a40'), (g.fillStyle = '#2a2422'), g.fillRect(w * 0.25, h * 0.08, w * 0.56, h * 0.92), (g.fillStyle = '#6f7470'), g.fillRect(w * 0.36, h * 0.13, w * 0.32, h * 0.16), (g.strokeStyle = '#151312'), (g.lineWidth = 3); for (let x = 2; x < w; x += 9) g.beginPath(), g.moveTo(x, h * 0.62), g.lineTo(x, h), g.stroke(); }],
    tags: [640, 312, tags], fan: [48, 32, (g, w, h) => { ground(g, w, h, '#d6d4cc'), (g.fillStyle = '#4a4d4e'), g.beginPath(), g.arc(w * 0.38, h / 2, 12, 0, 7), g.fill(); }] }),
  glows: [],
};

// ---- the shed of the railway up the street, painted over and over
function pieces(g, w, h) {
  const r = dice(71); ground(g, w, h, '#a39787'); for (let k = 0; k < 60; k++) (g.fillStyle = `rgba(${90 + 60 * r()},${80 + 50 * r()},${70 + 50 * r()},.25)`), g.fillRect(w * r(), h * r(), 60 * r(), 26 * r());
  for (const [x, y, wide, seed] of [[14, 9, 34, 81], [54, 18, 30, 82], [92, 8, 32, 83]]) scribble(g, x, y, wide, 10, '#4a3f44', 2, seed);
  for (const [x, wide, high, col, edge, seed] of [[0.18, 160, 46, '#4aa58c', '#22413a', 71], [0.49, 85, 32, '#5d6f55', '#2c2f2a', 72], [0.64, 175, 54, '#c9c6c2', '#232024', 73]]) scribble(g, w * x, h * 0.5 - high * 0.4, wide, high, edge, 14, seed), scribble(g, w * x, h * 0.5 - high * 0.4, wide, high, col, 8, seed);
  (g.fillStyle = 'rgba(150,60,90,.55)'); for (const x of [0.66, 0.96]) g.beginPath(), g.arc(w * x, h * 0.6, 20, 0, 7), g.fill();
}
const shed = {
  name: 'domokou-shed', at: AT, seed: 31310, style: 2, levels: 1, gf: 1.85, fh: 3, back: 0, first: 9, paint: 0xa99c8b,
  // of all that the map has here as one house the shed alone, for the rest is an iron fence
  ring: [[-9, -37.3, 1], [-9.83, -21.5, 1], [-15.2, -21.8, 2], [-14.4, -37.8, 1]],
  frames: { E: { wall: 0 }, S: { wall: 1 }, N: { wall: 3 } }, storeys: { 0: [[15.82, 'blind']], 1: [[5.38, 'blind']], 2: [[16.02, 'blind']], 3: [[5.42, 'blind']] },
  plain: [['E', 0, null, -0.8, 1.85, 0, 0xa99c8b], ['S', 0, null, -0.8, 1.85, 0, 0xa99c8b], ['N', 0, null, -0.8, 1.85, 0, 0xa99c8b]], panes: [],
  boxes: [['E', -8.7, 0, -0.8, 0.25, -0.25, 0, 0x9b9284], ['E', -2.8, 0, 0.25, 2.3, -0.12, -0.06, 0x4a3427], ['E', -9.9, -6.1, 2.6, 5.2, -1.2, -1.1, 0xd6d8d6], ['E', -9.5, -9.35, -0.5, 2.6, -1.25, -1.1, 0x8d8f8f], ['E', -6.7, -6.55, -0.5, 2.6, -1.25, -1.1, 0x8d8f8f],
    // the low offices behind the fence
    ['E', -10.5, -1.5, -0.8, 2.9, -11, -6, 0xe3d6a6], ['E', -10.8, -1.2, 2.9, 3.15, -11.3, -5.7, 0xe8e6de]],
  rails: [['E', -8.7, -2.8, 0.25, 1.9, -0.12, 'bars', 0x35322e]],
  sweeps: [{ path: [['E', -0.3], ['E', 16.1]], col: 0x7d4232, profile: [[0.4, 2.62], [0.4, 2.76], [-2.7, 3.85], [-5.8, 2.76], [-5.8, 2.62]] }],
  boards: [['E', 0.1, 15.75, -0.3, 2.62, 0.03, 'pieces'], ['E', 1.3, 2.05, 0.95, 1.9, 0.06, 'hole'], ['S', 0.2, 5.2, -0.3, 2.62, 0.03, 'planks'], ['E', -9.88, -6.12, 2.62, 5.18, -1.08, 'ministry', 0.1]],
  pictures: within({ pieces: [640, 120, pieces], hole: [40, 50, (g, w, h) => { ground(g, w, h, '#cfc6b8'), (g.fillStyle = '#2f2b28'), g.fillRect(5, 5, w - 10, h - 10); }], planks: [160, 92, (g, w, h) => { ground(g, w, h, '#8b7d6d'), (g.fillStyle = '#5b4637'), g.fillRect(20, 20, 50, h - 20); }],
    ministry: [300, 206, (g, w, h) => { ground(g, w, h, '#dcdedd'), (g.fillStyle = '#2f5fa8'), g.fillRect(8, 8, 44, 28), (g.fillStyle = '#dcdedd'); for (let k = 0; k < 4; k++) g.fillRect(8, 11 + k * 6.4, 44, 3); says(g, 'ΥΠΟΥΡΓΕΙΟ ΥΠΟΔΟΜΩΝ & ΜΕΤΑΦΟΡΩΝ', w * 0.6, 24, w * 0.7, 'plain', 14, '#3a4a66'); (g.fillStyle = '#9aa1a6'); for (const [x, y, l] of [[90, 62, 24], [130, 62, 150], [130, 70, 130], [130, 78, 140], [70, 112, 44], [130, 112, 60], [130, 160, 120], [130, 168, 90]]) g.fillRect(x, y, l, 3); (g.fillStyle = '#2c3f8f'), g.fillRect(8, 150, 46, 32), (g.fillStyle = '#e8c33a'); for (let k = 0; k < 12; k++) g.fillRect(30 + 10 * Math.cos(k * 0.5236), 165 + 10 * Math.sin(k * 0.5236), 3, 3); says(g, 'intrakat', 170, 195, 80, 'plain', 15, '#c0392b'); }] }),
  glows: [],
};

// ---- the library's other wing across its yard: low as well, on a base of stone
const annex = {
  name: 'domokou-annex', at: AT, seed: 17758, style: 2, levels: 2, gf: 3.6, fh: 2, back: 0, first: 9, paint: CREAM,
  ring: [[76.4, -74.3, 1], [70.65, -36.05, 1], [64.9, 2.2, 1], [27.2, -3.4, 1], [29.4, -17.9, 2], [52.3, -14.5, 2], [59.4, -61.9, 2], [36.1, -65.4, 2], [38.3, -80, 1]],
  frames: { E: { wall: 1, from: [0, 0], to: [77.36, 0] }, S: { wall: 2 }, W: { wall: 3 }, N: { wall: 4 }, I: { wall: 5 }, J: { wall: 6 }, K: { wall: 7 }, L: { wall: 8 } },
  storeys: { 0: [[38.68, 'blind']], 1: [[38.68, 'blind']], 2: [[38.11, 'blind']], 3: [[14.67, 'blind']], 4: [[23.15, 'blind']], 5: [[47.93, 'blind']], 6: [[23.56, 'blind']], 7: [[14.77, 'blind']], 8: [[38.52, 'blind']] },
  plain: ['E', 'S', 'W', 'N', 'I', 'J', 'K', 'L'].map((f) => [f, 0, null, -0.8, 3.6, 0, CREAM]), panes: [],
  boxes: [['S', 0, 38.11, -0.8, 2.6, 0, 0.12, 0xb3a08c], ['S', 0, 38.11, 2.6, 2.72, 0, 0.18, 0xd8cbb4], ['W', 0, 14.67, 2.6, 2.72, 0, 0.18, 0xd8cbb4], ['S', -0.5, 0, -0.6, 2.4, -0.8, -0.3, 0xcfc3a8]],
  // the gate of the yard between the two
  rails: [['S', -8.2, -0.5, 0, 2, -0.6, 'bars', 0x24262a]],
  sweeps: [{ path: [['N', 0], ['N'], ['W'], ['S']], col: WHITE, profile: [[0, 6.2], [0.55, 6.28], [0.6, 6.56], [0, 6.58]] }, { path: [['N', 0], ['N'], ['W'], ['S']], col: TILE, profile: [[0.68, 6.54], [0.68, 6.64], [-7.3, 10]] }],
  boards: [...[0, 1, 2, 3].map((k) => ['S', 9.52 * k, 9.52 * (k + 1), -0.5, 2.6, 0.14, 'rubble']), ['W', 0, 7.33, -0.5, 2.6, 0.03, 'rubble'], ['W', 7.33, 14.67, -0.5, 2.6, 0.03, 'rubble'], ...Array.from({ length: 11 }, (_, k) => ['S', 1.6 + 3.3 * k, 2.8 + 3.3 * k, 3.5, 5.5, 0.03, 'barred', 0.12]), ...[1.6, 4.9, 8.2, 11.5].map((u) => ['W', u, u + 1.2, 3.5, 5.5, 0.03, 'barred', 0.12]), ...Array.from({ length: 16 }, (_, k) => ['E', 2 + 4.7 * k, 3.2 + 4.7 * k, 3.3, 5.3, 0.03, 'barred', 0.12])],
  pictures: within({ rubble: [430, 170, rubble], barred: [48, 84, sash(true)] }), glows: [],
};

export const PORTRAITS = { '13_19': { 17758: annex, 17759: centre, 17765: library, 30700: small, 31310: shed } };
