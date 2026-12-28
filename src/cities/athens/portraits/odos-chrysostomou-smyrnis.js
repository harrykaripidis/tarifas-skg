// Χρυσοστόμου Σμύρνης between Φιλολάου and Νέας Εφέσου. At Δαμάρεως and Μισούντος measured on panoramas of May 2022 (Mapillary 1038997173476824, 376971934605857, 1092573388271152, 985315452166012, 201490288881227,
// 1393244631139137, 165839539248432, 1112718356126208); at Πανιωνίου and Νέας Εφέσου there are only ordinary photos of October 2018 (332305484982045, 879056612951831, 1025309338000825, 2972831303041966, 1158831887890206,
// 4039119819516108, 181536030402244, 147856217243446, 295256105529322, 466090251122968, 3084489691778533), so that heights and upper floors are less sure there.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const MISOUNTOS = [1756, 787], DAMAREOS = [1694, 766], FILOLAOU = [1671, 764], EFESOU = [2024, 853], PANIONIOU = [1953, 835];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
/** What has no letters on it is drawn smaller than it was thought out, for the canvas that all signs share. */
const less = (w, h, draw, by = 0.66) => [Math.round(w * by), Math.round(h * by), (g) => (g.scale(by, by), draw(g, w, h))];
const slats = (col, dark, step = 7) => (g, w, h) => { ground(g, w, h, col); for (let y = 3; y < h; y += step) box(g, dark, 0, y, w, 2); };
const bars = (col, dark, step = 9) => (g, w, h) => { ground(g, w, h, dark); for (let x = 2; x < w; x += step) box(g, col, x, 0, step * 0.55, h); box(g, col, 0, 0, w, 5), box(g, col, 0, h - 6, w, 6); };
/** Tags that say nothing: fat outlines in a row. */
const sprayed = (back, seed, [fill, line]) => (g, w, h) => {
  ground(g, w, h, back); const r = dice(seed); g.lineJoin = 'round', g.lineCap = 'round';
  for (let k = 0; k < 40; k++) box(g, `rgba(90,85,60,${0.05 + 0.08 * r()})`, w * r(), h * (0.6 + 0.4 * r()), 30 * r(), h * 0.4);
  const n = Math.max(2, Math.round(w / h / 0.62)), q = dice(seed + 5), S = Array.from({ length: n }, (_, k) => { const x = (w * (k + 0.5)) / n, s = h * (0.2 + 0.1 * q()), y = h * (0.44 + 0.1 * q()); return [0, 1, 2, 3, 4].map((j) => [x + s * (q() - 0.5) * 1.9, y + s * (j / 2 - 1) + s * (q() - 0.5) * 0.6]); });
  for (const [col, wide] of [[line, 0.27], [fill, 0.2]]) for (const l of S) { (g.strokeStyle = col), (g.lineWidth = h * wide), g.beginPath(), g.moveTo(...l[0]); for (let j = 1; j < 5; j++) g.lineTo(...l[j]); g.stroke(); }
  (g.strokeStyle = line), (g.lineWidth = 2.5); for (const l of S) g.beginPath(), g.moveTo(l[0][0], l[0][1]), g.lineTo(l[2][0], l[2][1]), g.lineTo(l[4][0], l[4][1]), g.stroke();
  for (let k = 0; k < 3; k++) { let x = w * r(), y = h * (0.7 + 0.2 * r()); (g.lineWidth = 2), g.beginPath(), g.moveTo(x, y); for (let j = 0; j < 7; j++) g.lineTo((x += 7 * r()), y + h * 0.16 * (r() - 0.5)); g.stroke(); }
};

// ---- the garage with its wide canopy
const ORANGE = '#d8502c', NAVY = '#232a5c', BLUE = 0x262c52, CREAM = 0xe9e6de;
function fitgo(g, x, y, w, h) {
  says(g, 'AUTO SERVICE', x + w * 0.46, y + h * 0.17, w * 0.72, 'plain', h * 0.19, '#1d1f33', 800);
  g.save(), g.translate(x + w / 2, y + h * 0.62), g.transform(1, 0, -0.14, 1, 0, 0), box(g, NAVY, -w * 0.47, -h * 0.3, w * 0.94, h * 0.58);
  says(g, 'Fit', -w * 0.25, 0, w * 0.4, 'plain', h * 0.55, '#f6f4ee', 900), says(g, 'Go', w * 0.25, 0, w * 0.4, 'plain', h * 0.55, '#f6f4ee', 900), says(g, '&', 0, h * 0.02, w * 0.3, 'plain', h * 0.66, '#e8683c', 900), g.restore();
}
function services(cells) {
  return (g, w, h) => {
    ground(g, w, h, '#e9ddd2');
    for (const [a, z, what, low] of cells) {
      const x = a * w + 2, b = (z - a) * w - 4;
      if (what === 'fit') box(g, ORANGE, x, 0, b, h), fitgo(g, x + b * 0.05, h * 0.06, b * 0.9, h * 0.9);
      else if (what === 'oil') { box(g, '#2c8a4a', x, 0, b, h); g.beginPath(), g.ellipse(x + b * 0.48, h * 0.45, b * 0.42, h * 0.2, 0, 0, 7), (g.fillStyle = '#0f5a30'), g.fill(), (g.strokeStyle = '#dfe9e0'), (g.lineWidth = 2), g.stroke(); says(g, 'Castrol', x + b * 0.43, h * 0.45, b * 0.5, 'plain', h * 0.18, '#f3f3ee', 800), box(g, '#f3f3ee', x + b * 0.76, h * 0.36, 4, h * 0.18), box(g, '#f3f3ee', x + b * 0.7, h * 0.43, b * 0.14, 4), says(g, 'SERVICE PLUS', x + b / 2, h * 0.74, b * 0.7, 'plain', h * 0.11, '#f3f3ee'); }
      else for (const [k, t] of [what, low].entries()) box(g, ORANGE, x, k * (h / 2 + 1.5), b, h / 2 - 1.5), g.save(), g.translate(x + b / 2, h * (0.26 + 0.5 * k)), g.transform(1, 0, -0.2, 1, 0, 0), says(g, t, 0, 0, b * 0.86, 'plain', h * 0.21, '#2a2550', 700), g.restore();
    }
  };
}
function makers(g, w, h) {
  ground(g, w, h, '#e4e5e8'); const L = [['Continental', '#e8952c', '#20160c'], ['KYB', '', '#c22a2a'], ['MONROE', '#efc52e', '#1f3a7a'], ['MICHELIN', '#25408c', '#f2f2f2'], ['SACHS', '', '#2a3f86'], ['FERODO', '#2a2a2c', '#e9e9e9'], ['brembo', '', '#c22a2a'], ['BRIDGESTONE', '', '#1c1c1e']];
  L.forEach(([t, back, col], k) => { const x = (w * (k + 0.5)) / L.length, b = (w / L.length) * 0.8; if (back) box(g, back, x - b / 2, h * 0.2, b, h * 0.6); says(g, t, x, h * 0.53, b * 0.92, 'plain', h * 0.46, col, 800); });
}
/** A car up on a lift, as it stands in there on a working day. */
function lifts(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#24262b'), f.addColorStop(0.7, '#4a4a4a'), f.addColorStop(1, '#8a857b'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let k = 0; k < 5; k++) box(g, '#dfe6e6', w * (0.06 + 0.2 * k), h * 0.05, 40, 3);
  const car = (x, y, s, col) => { box(g, col, x, y, 92 * s, 20 * s), g.beginPath(), g.moveTo(x + 12 * s, y), g.lineTo(x + 24 * s, y - 17 * s), g.lineTo(x + 66 * s, y - 17 * s), g.lineTo(x + 82 * s, y), g.fill(), box(g, '#20262d', x + 27 * s, y - 14 * s, 37 * s, 12 * s); for (const a of [20, 74]) (g.fillStyle = '#131416'), g.beginPath(), g.arc(x + a * s, y + 20 * s, 9 * s, 0, 7), g.fill(); };
  for (const x of [0.1, 0.32, 0.6, 0.9]) box(g, '#2b3f86', w * x, h * 0.12, 13, h * 0.78);
  car(w * 0.62, h * 0.38, 1.35, '#dedfdd'), box(g, '#2b55a8', w * 0.6, h * 0.56, 145, 7), (g.strokeStyle = '#223c7c'), (g.lineWidth = 6), g.beginPath(), g.moveTo(w * 0.64, h * 0.6), g.lineTo(w * 0.82, h * 0.9), g.moveTo(w * 0.82, h * 0.6), g.lineTo(w * 0.64, h * 0.9), g.stroke();
  car(w * 0.13, h * 0.7, 1.2, '#cfd1d0'), box(g, '#a33327', w * 0.44, h * 0.62, 34, h * 0.28), box(g, '#6e7072', w * 0.51, h * 0.5, 30, h * 0.4);
}
function listed(g, w, h) { ground(g, w, h, '#c9cbcd'); for (let k = 0; k < 6; k++) box(g, '#c98a80', w * (0.3 - 0.03 * k), h * (0.1 + 0.14 * k), w * (0.4 + 0.06 * k), h * 0.055); }
const garage = {
  name: 'odos-chrysostomou-smyrnis garage', at: MISOUNTOS, seed: 12219, levels: 1, gf: 5.3, fh: 3, back: 0, first: 9, paint: CREAM,
  ring: [[18.1, -10.9, 2], [17.4, -8, 2], [20.9, -7.3, 0], [18.9, 1.3, 1], [5.8, -1.7, 1], [8.4, -13.2, 0]],
  frames: { S: { wall: 3 }, W: { wall: 4 }, deep: { wall: 4, from: [0.2, -5.5], to: [11, -5.5] }, left: { wall: 4, from: [0.2, 0], to: [0.2, -5.5] }, right: { wall: 4, from: [11, -5.5], to: [11, 0] } },
  storeys: { 3: [[13.44, 'blind']], 4: [[11.79, 'blind']] },
  plain: [['deep', 0, null, -0.4, 5.2, 0, 0x55534f], ['left', 0, null, -0.4, 5.2, 0, 0x8f8b84], ['right', 0, null, -0.4, 5.2, 0, 0x8f8b84], ['S', 0, null, -0.8, 5.3, 0, CREAM], ['W', 11, null, -0.8, 5.3, 0, CREAM]],
  panes: [['S', 5.6, 9.3, 3.5, 4.7, 0.05, BIG, OFFICE, 2], ['S', 3.9, 4.8, 0.1, 2.9, 0.05, SHOP, OFFICE]],
  boxes: [
    ['W', 0, 11.05, 2.98, 5.29, -0.3, 0.1, 0xb9bbc0], ...[0.02, 3.6, 7.3].map((u) => ['W', u, u + 0.2, -0.5, 2.98, -0.25, 0, BLUE]), ['W', 11.05, 11.8, -0.8, 5.75, 0, 0.16, 0xe3e0d8], ['S', -0.16, 0.55, -0.8, 5.72, 0, 0.16, 0xe3e0d8],
    ['W', -0.4, 11.2, 4.95, 5.55, 0.1, 2.5, 0xe4e1d8], ['S', 0.4, 13.2, 4.95, 5.53, 0.05, 1.5, 0xe4e1d8], ['W', 0.6, 9.5, 5.05, 5.45, 2.5, 2.54, 0xc3c7c9], ...[1.5, 5, 8.5].map((u) => ['W', u, u + 0.45, 4.6, 4.93, 1.7, 2, 0x26272b]),
    ['S', 4.95, 13.3, 2.95, 3.4, 0, 0.5, 0x23284a], ['S', 4.95, 5.25, -0.6, 2.95, 0, 0.12, CREAM], ['S', 12.9, 13.4, -0.6, 2.95, 0, 0.12, CREAM], ['S', 10.2, 13.4, 3.6, 3.85, 0, 1.1, 0xe4e1d8], ['S', 11.2, 11.9, 4, 4.7, 0.02, 0.3, 0xd2d3d0],
    ['W', 3.55, 8.05, 6.05, 8.1, 0.36, 0.44, 0x8a3420], ['W', 4.1, 4.2, 5.55, 6.1, 0.34, 0.44, 0x55585c], ['W', 7.4, 7.5, 5.55, 6.1, 0.34, 0.44, 0x55585c],
    ...[0, 1, 2, 3].map((k) => ['W', 11.2 + 0.13 * k, 11.23 + 0.13 * k, 5.75, 6.5, 0.05, 0.08, 0x6d4a3a]),
  ],
  floors: [['W', [[0.2, 0], [11, 0], [11, -5.5], [0.2, -5.5]], 0.04, true, 0x9a958a], ['W', [[0.2, 0], [11, 0], [11, -5.5], [0.2, -5.5]], 3.9, false, 0xb5b1a8]],
  boards: [['deep', 0.05, 10.75, 0.05, 3.88, 0.05, 'lifts', 0.12], ['W', 0.02, 11.03, 3.4, 4.92, 0.13, 'west', 0.25], ['W', 0.02, 11.03, 2.99, 3.38, 0.13, 'makers', 0.2], ['S', 0.57, 4.85, 3.4, 4.92, 0.05, 'south', 0.25], ['S', 0.57, 4.85, 3, 3.38, 0.05, 'makers', 0.2], ['S', 0.7, 3.8, 0, 2.9, 0.05, 'listed'], ['S', 5.27, 12.88, -0.02, 2.93, 0.05, 'lifts', 0.12], ['W', 3.6, 8, 6.08, 8.07, 0.47, 'roof', 0.4]],
  pictures: { lifts: less(520, 185, lifts), makers: [700, 26, makers], listed: [100, 94, listed], roof: [330, 150, (g, w, h) => (ground(g, w, h, ORANGE), fitgo(g, w * 0.04, h * 0.05, w * 0.92, h * 0.9))],
    west: [700, 97, services([[0, 0.14, 'ελαστικά', 'αμορτισέρ'], [0.14, 0.31, 'ευθυγράμμιση', 'φρένα'], [0.31, 0.63, 'fit'], [0.63, 0.81, 'oil'], [0.81, 1, 'μπαταρίες', 'service']])], south: [330, 117, services([[0, 0.36, 'καυσαέρια', 'Κ.Τ.Ε.Ο.'], [0.36, 1, 'fit']])] },
  glows: [['W', 5.5, -1.5, 5, 2.2, 2.1, 1.8], ['S', 9, 1.2, 3, 1.8, 1.8, 1.6]],
};

// ---- the old low house in its yard
const TILE = 0x9a5240;
const tiles = (g, w, h) => { ground(g, w, h, '#9a4f3e'); for (let x = 0; x < w; x += 8) box(g, '#74362b', x, 0, 3, h), box(g, '#b56a55', x + 4, 0, 2, h); (g.fillStyle = 'rgba(40,20,15,.3)'); for (let y = 0; y < h; y += 14) g.fillRect(0, y, w, 2); };
function stones(g, w, h) { ground(g, w, h, '#77746c'); const r = dice(5); for (let y = 0; y < h; y += 15) for (let x = -20 * r(); x < w;) { const a = 16 + 22 * r(); box(g, ['#a29d92', '#938f86', '#aeaaa0', '#8a877f'][Math.floor(4 * r())], x, y, a - 2, 13), (x += a); } }
function gate(g, w, h) { ground(g, w, h, '#aeb9b8'); for (let x = 6; x < w - 6; x += 12) box(g, '#4d5654', x, h * 0.08, 5, h * 0.4); for (const x of [0, 0.33, 0.66, 0.985]) box(g, '#8f9a99', w * x, 0, 4, h); box(g, '#8f9a99', 0, h * 0.5, w, 4); for (const x of [0.17, 0.55]) (g.fillStyle = '#e8e4da'), g.fillRect(w * x - 13, h * 0.22, 26, 30), (g.strokeStyle = '#b5392c'), (g.lineWidth = 4), g.beginPath(), g.arc(w * x, h * 0.22 + 15, 9, 0, 7), g.stroke(); }
const old = {
  name: 'odos-chrysostomou-smyrnis yard', at: MISOUNTOS, seed: 12214, levels: 1, gf: 5.2, fh: 3, back: 0, first: 9, paint: 0xe0dace, worn: 0.65,
  ring: [[15.5, 10.8, 0], [12.8, 22.1, 0], [8.3, 21.1, 1], [10.9, 9.7, 1]],
  frames: { N: { wall: 3 }, W: { wall: 2 }, Y: { wall: 2, from: [0, 6.6], to: [11.6, 6.6] } },
  storeys: { 3: [[4.73, 'blind']], 2: [[11.69, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.2, 0, 0xd8d3c8, 0.7], ['W', 0, null, -0.8, 5.2, 0, 0xcfc8bc, 0.6]],
  panes: [['W', 1.6, 2.5, 0, 2.3, 0.05, DOOR], ['W', 5, 6.3, 0.9, 2.3, 0.05, BIG, OFFICE]],
  boxes: [
    ['N', -0.1, 4.8, 4.2, 4.42, 0, 0.3, 0xcdc7bb], ['N', -0.05, 4.76, 5.1, 5.3, 0, 0.14, 0xe2ddd2], ['W', -0.1, 11.7, 4.2, 4.4, 0, 0.26, 0xcdc7bb], ['W', 0, 11.7, 5.1, 5.29, 0, 0.12, 0xe2ddd2], ['N', 1.05, 3.35, 1.5, 3.25, 0, 0.06, 0xb9b5aa],
    ['N', 4.32, 4.4, 0, 6.6, 0.06, 0.14, 0x8a5a40], ['N', 4.73, 4.95, -0.6, 2.3, -0.2, 0.02, 0x98a3a2], ['N', 8.95, 11.35, -0.8, 2.05, -0.2, 0, 0xd8cda6], ['Y', 0, 11.6, -0.8, 2.04, -0.22, 0, 0xd8cda6],
    ...[0.6, 4, 7.4, 10.8].map((u) => ['Y', u, u + 0.18, 2, 3.05, -0.6, -0.42, 0x6e4634]), ['Y', 0, 11.6, 2.95, 3.08, -0.62, -0.4, 0x6e4634],
  ],
  sweeps: [{ path: [['W', -0.05], ['W']], col: TILE, profile: [[0, 3.82], [6.4, 3.02], [6.4, 3.12], [0, 3.94]] }],
  boards: [['N', 0, 4.3, -0.4, 1.45, 0.04, 'stones'], ['N', 1.15, 3.25, 1.6, 3.15, 0.09, 'blind'], ['N', 4.97, 8.93, -0.05, 2.3, 0.02, 'gate'], ['Y', 0.2, 5.4, 0.2, 1.85, 0.03, 'tagA'], ['Y', 5.8, 11.4, 0.1, 1.95, 0.03, 'tagB'], ['N', 9.2, 11.2, 0.5, 1.8, 0.03, 'tagC'], ['W', 0, 11.6, 3.16, 3.98, 6.4, 'tiles', 0, 6.38]],
  pictures: { stones: less(300, 129, stones), blind: less(130, 96, slats('#cbc8be', '#a19d92')), gate: less(330, 196, gate), tagA: less(360, 114, sprayed('#d2c69f', 3, ['#b9b9bb', '#3a3436'])), tagB: less(400, 132, sprayed('#b7b3a6', 21, ['#8e9094', '#6e2230'])), tagC: less(150, 98, sprayed('#d2c69f', 47, ['#c4bda6', '#4a4640'])), tiles: less(460, 256, tiles) },
  street: [['clear', 'Y', 3, 2, 3], ['clear', 'Y', 8, 2, 3], ['orange', 'Y', 4.2, 1, 1.1], ['orange', 'Y', 7.2, 1, 1], ['orange', 'Y', 10.2, 1, 1], ['orange', 'N', 2.2, 1.1, 0.95]],
};

// ---- flats over a shop for travel goods
const IVORY = 0xe0c9a4;
const bags = (g, w, h) => { ground(g, w, h, '#1b1615'); const r = dice(8); for (let k = 0; k < w / 26; k++) { const x = 6 + k * 26, a = 14 + 11 * r(), y = h * (0.5 + 0.26 * r()); box(g, ['#4a1f1b', '#2b201b', '#54381f', '#1d2738', '#6b4c20', '#222224', '#1f1b1a'][Math.floor(6 * r())], x, y, a, h * 0.92 - y), box(g, '#111', x + a / 2 - 4, y - 5, 8, 5), box(g, '#d8d2c4', x + 3, y + 12, a - 6, 2); } for (let k = 0; k < w / 60; k++) box(g, '#ffe9c0', 20 + k * 60, h * 0.07, 16, 4); for (let x = 0; x < w; x += w / 2 - 3) box(g, '#c9c7c0', x, 0, 5, h); box(g, '#c9c7c0', 0, 0, w, 4); };
const oval = (g, w, h) => { ground(g, w, h, '#d9c7a6'), (g.fillStyle = '#4d7f7a'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.49, h * 0.48, 0, 0, 7), g.fill(), (g.fillStyle = '#e6ece4'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.46, h * 0.43, 0, 0, 7), g.fill(); says(g, 'ΔΕΡΜΑΤΙΝΑ', w / 2, h * 0.29, w * 0.66, 'slab', h * 0.2, '#2f6660'), says(g, 'ΕΙΔΗ', w / 2, h * 0.52, w * 0.4, 'slab', h * 0.2, '#2f6660'), says(g, 'ΤΑΞΙΔΙΟΥ', w / 2, h * 0.75, w * 0.56, 'slab', h * 0.2, '#2f6660'); };
const shut = slats('#8f6c5e', '#6e4f44', 6);
const travel = {
  name: 'odos-chrysostomou-smyrnis travel', at: MISOUNTOS, seed: 13491, levels: 4, gf: 3.5, fh: 2.8, back: 0, first: 1, paint: IVORY, slab: [0.18, 0xd9cbb0], sun: true,
  flats: { rail: 'bars', iron: 0x2e2a28, cloth: 0xc4bfb0 },
  ring: [[-3.2, -18.9, 1], [-5.9, -8.5, 1], [-17.2, -11.2, 2], [-15.1, -19.5, 2], [-11.2, -18.5, 2], [-10.6, -20.9, 0]],
  frames: { E: { wall: 0 }, S: { wall: 1 }, hung: { wall: 1, from: [10.4, 1.9], to: [12.2, 1.5] } },
  storeys: { 0: [[4.2, 'flats'], [7.4, 'blind'], [10.2, 'flats'], [10.745, 'blind']], 1: [[4.6, 'blind'], [11.62, 'flats']] },
  plain: [['S', 0, 4.4, -0.8, 3.5, 0, IVORY], ['S', 4.4, null, -0.8, 3.5, 0, 0xd6cfc2], ['E', 0, null, -0.8, 3.5, 0, 0xc9c2b8]],
  panes: [['S', 4.6, 5.8, 0.05, 2.5, 0.05, DOOR]],
  boxes: [['S', 10.8, 11.66, -0.6, 3.3, 0, 0.12, 0xe2ded4], ['E', -0.04, 0.6, -0.6, 3.3, 0, 0.12, 0xe2ded4], ['E', 5.8, 6.9, -0.6, 3.3, 0, 0.08, 0xd8d3c8], ['E', 10.2, 10.72, -0.6, 3.4, 0, 0.1, IVORY], ['S', 10.36, 10.44, 3.05, 3.12, 0, 1.9, 0x2a2725]],
  sweeps: [{ path: [['S', 0], ['S'], ['E', null]], col: 0xd2c4aa, profile: [[0, 11.88], [1.15, 11.92], [1.15, 12.1], [0, 12.14]] }],
  cloths: [['S', 4.5, 10.9, 3.3, 1.2, 0.6, 0xb7a693], ['E', 0.4, 6.4, 3.3, 1.2, 0.55, 0x938b88], ['E', 6.9, 10.5, 3.3, 1.2, 0.55, 0x938b88]],
  boards: [['S', 6.2, 10.7, 0.35, 2.7, 0.05, 'bags', 0.35], ['E', 0.7, 5.7, 0.3, 2.7, 0.05, 'bags', 0.35], ['E', 7, 10.1, 0.3, 2.7, 0.05, 'bagsShort', 0.35], ['S', 1.9, 3.4, 1.1, 2.6, 0.05, 'shut'], ...[0, 1, 2].flatMap((k) => [['S', 1.9, 3.4, 4.35 + 2.8 * k, 5.75 + 2.8 * k, 0.05, 'shut'], ['E', 5.2, 6.4, 4.35 + 2.8 * k, 5.65 + 2.8 * k, 0.05, 'shut']]), ['hung', 0, 1.84, 2.72, 3.62, 0.03, 'oval', 0.15]],
  pictures: { bags: less(440, 206, bags), bagsShort: less(270, 206, bags), shut: [90, 90, shut], oval: [210, 104, oval] },
  glows: [['S', 8.4, 1.2, 3, 2.4, 2, 1.3], ['E', 3.2, 1.2, 3, 2.4, 2, 1.3]],
  street: [['clear', 'E', 3, 2, 3, 'tree'], ['clear', 'E', 8, 2, 3, 'tree'], ['orange', 'E', 1.8, 1.6, 1], ['orange', 'E', 6.3, 1.6, 1]],
};

// ---- the salmon block with the black corner
const SALMON = 0xf2c3a0, COAL = 0x26262a, BAND = 0xe8e2d8;
/** Its name could not be read for certain: strokes of a pen on pink. */
const pink = (g, w, h) => { ground(g, w, h, '#b77f9e'); (g.strokeStyle = '#5a2c48'), (g.lineWidth = h * 0.05), (g.lineCap = 'round'), g.beginPath(), g.moveTo(w * 0.1, h * 0.55); for (let k = 0; k < 9; k++) g.quadraticCurveTo(w * (0.13 + 0.085 * k), h * (k % 3 ? 0.35 : 0.12), w * (0.17 + 0.085 * k), h * 0.58); g.stroke(); (g.fillStyle = 'rgba(90,44,72,.35)'), g.beginPath(), g.ellipse(w * 0.25, h * 0.25, w * 0.1, h * 0.1, 0.4, 0, 7), g.fill(); };
const paned = (g, w, h) => { ground(g, w, h, '#121317'); const n = Math.max(2, Math.round(w / 34)); for (let k = 0; k < n; k++) for (let j = 0; j < 4; j++) box(g, ['#3a3f45', '#2b2f35', '#4b5054', '#31343a'][(k * 3 + j) % 4], (w * k) / n + 3, (h * j) / 4 + 3, w / n - 6, h / 4 - 6); };
const stripes = (g, w, h) => { ground(g, w, h, '#f0eeea'); for (let x = 0; x < w; x += 16) box(g, '#1d1d20', x, 0, 8, h); };
const louvre = (g, w, h) => { ground(g, w, h, '#efc09d'); for (let k = 0; k < 5; k++) box(g, '#a87a60', w * 0.08, h * (0.08 + 0.19 * k), w * 0.84, h * 0.07); };
const salmon = {
  name: 'odos-chrysostomou-smyrnis salmon', at: DAMAREOS, seed: 13496, levels: 5, gf: 5, fh: 3.1, back: 1, first: 1, paint: SALMON, slab: [0.2, BAND], sun: true,
  flats: { rail: 'bars', iron: 0xd9d6cd, cloth: 0xcfc6b4 },
  ring: [[28.5, -9.9, 2], [24.9, -10.6, 0], [17.1, -3.9, 0], [15.1, 3.4, 1], [-0.2, 0.5, 1], [-0.9, -4.6, 1], [21.7, -20.7, 1], [31, -18.1, 0]],
  frames: { S: { wall: 3 }, C: { wall: 4 }, N: { wall: 5 }, K: { wall: 6 } },
  storeys: { 3: [[6.2, 'blind'], [15.573, 'flats', { cloth: 0xc2614e }]], 4: [[5.148, 'blind']], 5: [[27.2, 'flats'], [27.748, 'blind']], 6: [[9.657, 'flats']] },
  plain: [['C', 0, null, -0.8, 5, 0, COAL], ['S', 0, 8.2, -0.8, 5, 0, COAL], ['S', 8.2, null, -0.8, 5, 0, 0xd9b792], ['N', 19, null, -0.8, 5, 0, COAL], ['N', 0, 19, -0.8, 5, 0, 0x8d8a84], ['K', 0, null, -0.8, 5, 0, 0xd9b792]],
  panes: [['N', 11.6, 13.4, 0, 2.9, 0.05, DOOR], ['N', 13.8, 18.4, 0.4, 3, 0.05, BIG, OFFICE, 2], ['N', 6.4, 11, 0.4, 3, 0.05, BIG, SMALL, 2], ['N', 0.8, 5.6, 0.4, 3, 0.05, BIG, SMALL, 2], ['S', 8.8, 9.9, 0, 2.5, 0.05, DOOR], ['S', 10.6, 12.2, 1.2, 2.5, 0.05, BIG, OFFICE], ['S', 13, 14.8, 1.2, 2.5, 0.05, BIG, OFFICE], ['K', 2, 3.4, 0, 2.5, 0.05, DOOR], ['K', 4.4, 7.4, 0.4, 2.7, 0.05, BIG, SMALL]],
  boxes: [
    ...[8.1, 11.2, 14.3].flatMap((y) => [['C', -0.08, 5.22, y - 0.12, y + 0.1, 0, 0.09, BAND], ['S', 0, 6.2, y - 0.13, y + 0.09, 0, 0.085, BAND]]),
    ...[5.9, 11.3, 13.45, 18.7].map((u) => ['N', u, u + 0.3, -0.6, 4.6, 0, 0.12, 0xa9a59c]), ['N', 0, 19, 3.2, 3.5, 0, 0.1, 0x6f6d69], ['C', 1.55, 1.7, -0.4, 3.1, 0, 0.1, 0x111114], ['C', 3.5, 3.65, -0.4, 3.1, 0, 0.1, 0x111114],
  ],
  sweeps: [{ path: [['C', 0], ['C'], ['S', 6.2]], col: BAND, profile: [[0, 4.82], [1.15, 4.86], [1.15, 5.08], [0, 5.1]] }],
  rails: [['C', -0.6, 5.75, 5.08, 0.95, 1.1, 'bars', 0xd9d6cd], ['S', -0.6, 6.2, 5.08, 0.95, 1.1, 'bars', 0xd9d6cd], ['C', 0, 5.1, 14.42, 0.9, 0.05, 'bars', 0xd9d6cd], ['S', 0, 6.2, 14.42, 0.9, 0.05, 'bars', 0xd9d6cd]],
  boards: [['C', 1.35, 3.85, 3.35, 4.6, 0.05, 'pink', 0.15], ['C', 1.35, 3.85, 3.08, 3.32, 0.12, 'stripes'], ['C', 1.72, 3.48, 0, 3.05, 0.05, 'paned', 0.12], ['C', 0.15, 1.45, 0.3, 2.9, 0.05, 'paned', 0.12], ['C', 3.75, 5, 0.3, 2.9, 0.05, 'paned', 0.12], ['S', 0.4, 4, 0.3, 2.9, 0.05, 'panedLong', 0.12], ['S', 4.4, 7.8, 0.3, 2.9, 0.05, 'panedLong', 0.12], ['S', 1.7, 2.9, 3.6, 4.5, 0.05, 'pink'], ['N', 19.4, 23.1, 0.3, 3, 0.05, 'panedLong', 0.12], ['N', 23.6, 27.4, 0.3, 3, 0.05, 'panedLong', 0.12], ['N', 24.9, 25.7, 3.6, 4.4, 0.05, 'pink'],
    ...[5.9, 9, 12.1].flatMap((y) => [['S', 1.7, 2.5, y, y + 0.9, 0.04, 'louvre'], ['S', 4.4, 5.1, y, y + 0.9, 0.04, 'louvre']])],
  pictures: { pink: [220, 110, pink], stripes: [240, 23, stripes], paned: less(136, 200, paned), panedLong: less(306, 220, paned), louvre: less(70, 80, louvre) },
  glows: [['C', 2.6, 1.3, 3, 2.2, 1.7, 1.5]],
  street: [['clear', 'C', 2.5, 2, 4, 'tree'], ['clear', 'S', 5, 2, 4, 'tree'], ['orange', 'C', 0.1, 2, 0.9], ['orange', 'C', 5, 2, 0.95], ['orange', 'S', 3.2, 2, 0.9], ['orange', 'S', 9.5, 2, 1]],
};

// ---- the long block with the yellow mini market at its corner
const YELLOW = '#efc01c', BROWN = 0x54423d;
function basket(g, x, y, r) { for (const [k, col] of ['#e2453a', '#f0a02a', '#5aa845', '#2f8fc0'].entries()) (g.strokeStyle = col), (g.lineWidth = r * 0.36), g.beginPath(), g.arc(x, y, r, (k * Math.PI) / 2, ((k + 1) * Math.PI) / 2), g.stroke(); box(g, '#2a2422', x - r * 0.5, y - r * 0.3, r, r * 0.55), box(g, '#f4f1ea', x - r * 0.4, y - r * 0.12, r * 0.8, r * 0.07); }
function menu(g, w, h) { ground(g, w, h, '#f4f1ea'), box(g, YELLOW, 0, 0, 5, h), box(g, YELLOW, w - 5, 0, 5, h), box(g, YELLOW, 0, h * 0.86, w, h * 0.14), basket(g, w / 2, h * 0.09, w * 0.2), says(g, 'DAY MARKET', w / 2, h * 0.185, w * 0.7, 'plain', 11, '#3a302c'), says(g, 'ΑΡΕΤΗ', w / 2, h * 0.25, w * 0.75, 'round', 19, '#d9862a'); ['ΕΙΔΗ ΚΑΠΝΙΣΤΟΥ', 'ΚΑΦΕΣ', 'ΨΙΛΙΚΑ', 'ΚΑΤΕΨΥΓΜΕΝΑ', 'ΣΟΚΟΛΑΤΟΕΙΔΗ', 'ΠΟΤΑ', 'ΑΠΟΡΡΥΠΑΝΤΙΚΑ', 'ΚΑΡΤΕΣ'].forEach((t, k) => says(g, t, w / 2, h * (0.33 + 0.065 * k), w * 0.8, 'plain', 9, '#3a302c')); }
function wares(g, w, h) { ground(g, w, h, '#f6f3ea'), (g.strokeStyle = YELLOW), (g.lineWidth = 5); const n = Math.round(w / 120), r = dice(6); for (let k = 0; k < n; k++) { const x = (w * k) / n; g.strokeRect(x + 4, 4, w / n - 8, h - 8); for (let j = 0; j < 5; j++) { const a = x + 14 + (j % 3) * 32 + (j > 2 ? 14 : 0), y = h * (j > 2 ? 0.56 : 0.16); box(g, ['#c98d4c', '#d9a35c', '#4f9a45', '#e0762e'][Math.floor(4 * r())], a, y + 11, 20, 17); for (let q = 0; q < 5; q++) (g.fillStyle = ['#d23b2c', '#58a63c', '#f0b52a', '#8a4a9a'][Math.floor(4 * r())]), g.beginPath(), g.arc(a + 3 + 4 * q, y + 9 - 4 * r(), 4, 0, 7), g.fill(); } } }
function counter(g, w, h) { ground(g, w, h, '#1d1c1c'); const r = dice(12); for (let j = 1; j < 4; j++) for (let x = 8; x < w - 8; x += 10) box(g, ['#6e2f22', '#846624', '#3a5530', '#7f7a70', '#2c4266'][Math.floor(5 * r())], x, h * 0.24 * j, 8, h * 0.13); box(g, '#fff3d0', w * 0.1, h * 0.05, w * 0.8, 4); (g.fillStyle = 'rgba(190,205,210,.25)'), g.fillRect(w * 0.02, 0, w * 0.22, h), g.fillRect(w * 0.76, 0, w * 0.22, h); const n = Math.round(w / 85); for (let k = 0; k <= n; k++) box(g, '#ecebe6', (w - 7) * (k / n), 0, 7, h); box(g, '#ecebe6', 0, 0, w, 6), box(g, '#ecebe6', 0, h - 6, w, 6); }
const milky = (name) => (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#8fa09b'), f.addColorStop(0.55, '#7d8d89'), f.addColorStop(0.56, '#39413f'), f.addColorStop(1, '#2a302f'), (g.fillStyle = f), g.fillRect(0, 0, w, h); box(g, '#55585a', w * 0.56, 0, 9, h); if (name) says(g, name, w * 0.28, h * 0.7, w * 0.36, 'brush', 22, '#eef0ee'); };
const market = {
  name: 'odos-chrysostomou-smyrnis market', at: FILOLAOU, seed: 12442, levels: 6, gf: 4.6, fh: 3, back: 1, first: 1, paint: 0xb9afa3, slab: [0.25, 0xcfcac0],
  flats: { rail: 'bars', iron: 0xe4e2dc, cloth: 0xc8b9a2 },
  ring: [[-14.1, -52, 2], [-3.1, -36.3, 2], [-0.3, -38.3, 2], [-1.2, -39.7, 2], [1.7, -41.7, 2], [6.3, -35.1, 2], [-5.2, -27.1, 2], [2.9, -15.6, 2], [4.3, -16.6, 2], [3.2, -18.2, 2], [4.3, -19, 2], [0, -25.2, 2], [3.8, -27.9, 2], [4.6, -26.8, 2], [7.7, -29, 2], [9, -27.2, 2], [11.2, -28.8, 2], [21, -14.6, 1], [0.4, 0.1, 1], [-28.9, -41.8, 0]],
  frames: { W: { wall: 18 }, D: { wall: 17 }, up: { wall: 18, from: [41.58, 0.14], to: [41.58, 1.5] }, down: { wall: 18, from: [41.78, 1.5], to: [41.78, 0.14] } },
  storeys: { 18: [[51.13, 'flats']], 17: [[25.31, 'flats']] },
  plain: [['W', 41.5, null, -0.8, 4.6, 0, 0xe8bd22], ['W', 0, 41.5, -0.8, 4.6, 0, 0x77736f], ['D', 0, 4.6, -0.8, 4.6, 0, 0xe8bd22], ['D', 4.6, null, -0.8, 4.6, 0, 0x8b8782]],
  panes: [['W', 44.9, 46.1, 0.05, 2.45, 0.05, DOOR], ['D', 9.4, 12.2, 0.2, 2.8, 0.05, BIG, SMALL], ['D', 12.9, 15.6, 0.2, 2.8, 0.05, BIG, CLOTHES]],
  boxes: [
    ...[[50.3, 51.2], [46.3, 47], [44.2, 44.8]].map(([a, z]) => ['W', a, z, -0.8, 4.58, 0, 0.14, BROWN]), ['W', 41.5, 42.2, -0.8, 4.58, 0, 0.14, 0xa7a29a], ['W', 42.2, 51.2, 4.15, 4.57, 0, 0.12, BROWN], ['D', -0.08, 0.7, -0.8, 4.58, 0, 0.14, BROWN], ['D', 3.7, 4.6, -0.8, 4.58, 0, 0.14, BROWN], ['D', 0, 4.6, 4.15, 4.57, 0, 0.12, BROWN],
    ['W', 47.9, 49.3, 3.3, 3.38, 0.05, 0.15, 0xecebe6], ['W', 42.4, 43.3, 3.4, 4.1, 0.12, 0.5, 0xc9c7c0], ['W', 45, 45.9, 3.4, 4.1, 0.12, 0.5, 0xc9c7c0], ['D', 0.7, 3.7, 1.05, 1.14, 0, 0.45, 0x8a5a3a], ['D', 1.6, 2.2, 1.14, 1.5, 0.08, 0.4, 0x2a4f9c],
    ...Array.from({ length: 12 }, (_, k) => ['W', 3.3 * k + 0.05, 3.3 * k + 0.4, -0.8, 4.4, 0, 0.16, 0xc9b9ae]), ...[8.8, 12.4, 15.9, 19.4, 23].map((u) => ['D', u, u + 0.4, -0.8, 4.4, 0, 0.14, 0xaaa59c]),
    ['W', 41.62, 41.74, 3.05, 4.2, 0.14, 1.5, 0x2c2d2f],
  ],
  cloths: [['D', 0.4, 8.6, 3.9, 1.7, 0.9, 0xa9654c], ['D', 9, 15.7, 3.5, 1.3, 0.6, 0xd8d3c8]],
  boards: [['W', 47.05, 50.25, 1.05, 2.5, 0.05, 'counter', 0.4], ['W', 42.25, 44.15, 1.05, 2.5, 0.05, 'counterShort', 0.4], ['D', 0.75, 3.65, 1.15, 2.5, 0.05, 'counter', 0.4], ['W', 47.05, 50.25, 0, 1.02, 0.05, 'wares'], ['W', 42.25, 44.15, 0, 1.02, 0.05, 'waresShort'], ['D', 0.75, 3.65, 0, 1.02, 0.05, 'wares'], ['W', 50.38, 51.14, 0.4, 3.1, 0.17, 'menu', 0.12], ['D', 0, 0.66, 0.4, 3.1, 0.17, 'menu', 0.12],
    ['up', 0.02, 1.34, 3.08, 4.17, 0.02, 'hanging', 0.12], ['down', 0.02, 1.34, 3.08, 4.17, 0.02, 'hanging', 0.12], ['W', 37.05, 39.55, 0.1, 4.1, 0.05, 'milky', 0.12], ['W', 33.45, 36.25, 0.1, 4.1, 0.05, 'nails', 0.12], ['W', 40, 41.4, 0.1, 4.1, 0.05, 'milky', 0.12], ...[1, 2, 4, 5, 7, 8, 9].map((k) => ['W', 3.3 * k + 0.45, 3.3 * k + 3.3, 0, 1.9, 0.05, 'grille']), ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => ['W', 3.3 * k + 0.45, 3.3 * k + 3.3, 2.5, 4.2, 0.05, 'dull']), ['W', 0.45, 3.3, 0, 2.45, 0.05, 'board'], ['W', 10.35, 13.2, 0, 2.3, 0.05, 'board'], ['W', 20.25, 23.1, 0, 2.3, 0.05, 'board'], ...[4.7, 16.4, 19.9].map((u) => ['D', u, u + 2.9, 0, 2.9, 0.05, 'rolled'])],
  pictures: { counter: less(330, 150, counter), counterShort: less(190, 150, counter), wares: less(340, 108, wares), waresShort: less(200, 108, wares), menu: [84, 300, menu], milky: less(150, 210, milky()), hanging: plate(150, 122, '#e4e4e0', [['nailogy', 0.5, 'brush', 40, '#26262a']]), nails: [180, 210, milky('nailogy')], grille: less(160, 106, bars('#9a9c9a', '#4a4b4b', 10)), dull: less(150, 90, (g, w, h) => (ground(g, w, h, '#6e6d69'), box(g, '#575653', 4, 4, w * 0.66, h - 8), box(g, '#7d7b76', w * 0.7, 4, w * 0.28, h - 8))), board: less(100, 80, (g, w, h) => (ground(g, w, h, '#a88f72'), box(g, '#8f7860', w * 0.5, 0, 2, h))), rolled: less(160, 160, slats('#a09c94', '#7e7a73', 8)) },
  glows: [['W', 47, 1.3, 3.4, 2.8, 2.3, 1.2], ['D', 2.2, 1.3, 2.6, 2.8, 2.3, 1.2]],
};

// ---- the windowless grey hall over a green ground floor
const GREY = 0x9ea5a6, GREEN = 0x3a5c3a;
const vacant = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5c5450'), f.addColorStop(1, '#2d2826'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = 'rgba(210,215,205,.14)'), g.fillRect(w * 0.1, 0, w * 0.25, h); box(g, '#ecd52a', w * 0.3, h * 0.42, w * 0.42, h * 0.2), says(g, 'ΕΝΟΙΚΙΑΖΕΤΑΙ', w * 0.51, h * 0.48, w * 0.38, 'plain', 15, '#a5321e'), says(g, 'ΙΣΟΓΕΙΟ', w * 0.51, h * 0.56, w * 0.3, 'plain', 11, '#a5321e'); for (const x of [0, 0.49, 0.975]) box(g, '#3a3330', w * x, 0, 5, h); };
const upright = (g, w, h) => { ground(g, w, h, '#dfe5e6'); box(g, '#3f8fb5', 0, 0, 5, h), box(g, '#3f8fb5', w - 5, 0, 5, h); [...'FITNESS'].forEach((c, k) => { box(g, k % 2 ? '#cfdde2' : '#dfe5e6', 5, (h * k) / 8, w - 10, h / 8), says(g, c, w / 2, h * (0.066 + 0.125 * k), w, 'plain', h * 0.12, '#3787b0', 900); }); (g.strokeStyle = '#3787b0'), (g.lineWidth = 4), g.beginPath(), g.arc(w / 2, h * 0.94, w * 0.3, 0, 7), g.moveTo(w * 0.2, h * 0.94), g.lineTo(w * 0.8, h * 0.94), g.moveTo(w / 2, h * 0.9), g.lineTo(w / 2, h * 0.98), g.stroke(); };
const plus = (g, w, h) => { ground(g, w, h, '#dcdbd6'), (g.strokeStyle = '#8f979c'), (g.lineWidth = 6), g.beginPath(), g.arc(w * 0.62, h * 0.5, h * 0.32, -1.2, 1.9), g.stroke(), says(g, 'PLUS', w * 0.46, h * 0.46, w * 0.62, 'thin', h * 0.42, '#5d646a'); };
const vent = bars('#4d4a48', '#2c2a2a', 6);
const hall = {
  name: 'odos-chrysostomou-smyrnis hall', at: DAMAREOS, seed: 12615, levels: 4, gf: 5, fh: 3.4, back: 0, first: 9, paint: GREY, worn: 0.3,
  ring: [[0.7, 27.3, 0], [-11.8, 40.8, 0], [-31.1, 17.7, 1], [-20.9, 10.2, 1]],
  frames: { F: { wall: 2 }, D: { wall: 3 }, up: { wall: 2, from: [4.55, 0.1], to: [4.55, 1.15] }, down: { wall: 2, from: [4.85, 1.15], to: [4.85, 0.1] }, pu: { wall: 2, from: [4.95, 0.15], to: [4.95, 2.05] }, pd: { wall: 2, from: [5.12, 2.05], to: [5.12, 0.15] } },
  storeys: { 2: [[12.66, 'blind']], 3: [[27.55, 'blind']] },
  plain: [['F', 0, 9.3, -0.8, 5, 0, GREEN, 0.3], ['F', 9.3, null, -0.8, 5, 0, 0x8e8f8c], ['D', 10, null, -0.8, 5, 0, GREEN, 0.3], ['D', 0, 10, -0.8, 5, 0, 0x8d8a86]],
  panes: [['D', 14.6, 15.8, 5.6, 6.9, 0.05, BIG, OFFICE], ['D', 16.5, 17.7, 5.6, 6.9, 0.05, BIG, OFFICE], ['D', 18.4, 19.6, 5.6, 6.9, 0.05, BIG, OFFICE], ['D', 20.6, 23, 5.6, 6.9, 0.05, BIG, OFFICE, 2], ['D', 1, 4.4, 0.3, 2.9, 0.05, BIG, SMALL], ['D', 5.2, 9.2, 0.3, 2.9, 0.05, BIG, SMALL]],
  boxes: [
    ['F', 5.15, 9.4, 5.1, 16, 0, 0.35, GREY], ...[5.15, 6.2, 7.2, 8.2, 9.05].map((u) => ['F', u, u + 0.35, 5.1, 16.01, 0.35, 0.55, 0xaab0b0]), ...[0, 2.6].map((u) => ['F', u, u + 0.3, 5.1, 15.2, 0, 0.12, 0xa9afaf]), ['F', 12.36, 12.66, 5.1, 15.2, 0, 0.12, 0xa9afaf], ...Array.from({ length: 11 }, (_, k) => ['D', 27.23 - 2.42 * k - (k ? 0.15 : 0), 27.54 - 2.42 * k - (k ? 0.15 : 0), 5.1, 15.2, 0, 0.12, 0xa9afaf]),
    ['F', -0.1, 12.7, 15.2, 15.38, -0.2, 0.18, 0x4c7a6a], ['D', 0, 27.6, 15.2, 15.38, -0.2, 0.17, 0x4c7a6a], ['F', 7.2, 7.7, 10.6, 11.1, 0.36, 0.42, 0xdedfda],
    ['F', 4.58, 4.82, 7.4, 14.6, 0.08, 1.17, 0xc9cdcd], ['F', 4.97, 5.1, 5.75, 7.05, 0.1, 2.07, 0xc9c8c3],
    ['F', 0, 0.75, -0.8, 4.98, 0, 0.16, GREEN], ['F', 4, 4.5, -0.8, 4.98, 0, 0.14, GREEN], ['F', 8.8, 9.3, -0.8, 4.98, 0, 0.14, GREEN], ...[10, 13.4, 16.8, 20.2, 23.6].map((u) => ['D', u, u + 0.5, -0.8, 4.98, 0, 0.14, GREEN]), ['D', 26.85, 27.56, -0.8, 4.98, 0, 0.16, GREEN],
  ],
  sweeps: [{ path: [['D', 10], ['D'], ['F', 9.4]], col: 0x3f6440, profile: [[0, 4.62], [1.6, 4.72], [1.6, 4.9], [0, 5.08]] }, { path: [['F', 9.42], ['F', null]], col: 0x9b9d98, profile: [[0, 4.6], [1.4, 4.7], [1.4, 4.9], [0, 5.05]] }],
  boards: [['F', 0.95, 3.8, 0.35, 2.95, 0.05, 'vacant'], ['F', 4.7, 8.6, 0, 3.4, 0.05, 'steel'], ['F', 9.7, 12.3, 0, 3.6, 0.05, 'steel'], ...[10.7, 14.1, 17.5, 20.9, 24.2].map((u) => ['D', u, u + 2.5, 0.35, 2.95, 0.05, 'vacant']), ['F', 1, 3.8, 3.5, 4.2, 0.05, 'vent'], ...[10.7, 14.1, 17.5, 20.9, 24.2].map((u) => ['D', u, u + 2.5, 3.5, 4.2, 0.05, 'vent']),
    ['up', 0.02, 1.03, 7.45, 14.55, 0.02, 'upright', 0.12], ['down', 0.02, 1.03, 7.45, 14.55, 0.02, 'upright', 0.12], ['pu', 0.02, 1.88, 5.8, 7, 0.02, 'plus', 0.1], ['pd', 0.02, 1.88, 5.8, 7, 0.02, 'plus', 0.1]],
  pictures: { vacant: [230, 220, vacant], steel: less(150, 130, slats('#57504c', '#403a37', 8)), vent: less(160, 44, vent), upright: [66, 460, upright], plus: [170, 110, plus] },
  street: [['clear', 'F', 4, 2, 4, 'tree'], ['clear', 'F', 9, 2, 4, 'tree'], ['orange', 'F', 5.6, 2.1, 1.25], ['orange', 'F', 10.4, 2.1, 1.2]],
};

// ---- the hunters' club under the brown flats
const POST = 0x8a7f72;
function hunters(g, w, h) {
  ground(g, w, h, '#ddd9c8'); const Y = h * 0.42;
  for (const [a, z, s] of [[0.03, 0.42, -1], [0.585, 0.97, 1]]) { const x = w * a, e = w * z; (g.fillStyle = '#25453c'), g.beginPath(), g.moveTo(x, Y - h * 0.2), g.lineTo(e, Y - h * 0.2), g.lineTo(e, Y + h * 0.2), g.lineTo(x, Y + h * 0.2), s < 0 ? g.lineTo(x + h * 0.16, Y) : g.lineTo(x, Y), g.fill(); if (s > 0) (g.fillStyle = '#ddd9c8'), g.beginPath(), g.moveTo(e, Y - h * 0.2), g.lineTo(e - h * 0.16, Y), g.lineTo(e, Y + h * 0.2), g.fill(); }
  says(g, 'ΚΥΝΗΓΕΤΙΚΟΣ', w * 0.235, Y + 1, w * 0.32, 'plain', h * 0.27, '#e8e6da', 800), says(g, 'ΣΥΛΛΟΓΟΣ', w * 0.765, Y + 1, w * 0.28, 'plain', h * 0.27, '#e8e6da', 800), says(g, '3', w * 0.485, Y, w * 0.1, 'slab', h * 0.74, '#25453c'), says(g, 'ος', w * 0.545, Y - h * 0.2, w * 0.05, 'plain', h * 0.2, '#25453c'), says(g, 'Α Θ Η Ν Ω Ν', w * 0.5, h * 0.86, w * 0.3, 'plain', h * 0.17, '#33413c');
}
const inside = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2b2a27'), f.addColorStop(1, '#171614'), (g.fillStyle = f), g.fillRect(0, 0, w, h); for (let k = 0; k < 4; k++) box(g, '#aab3a6', w * (0.14 + 0.2 * k), h * (0.12 + 0.03 * (k % 2)), w * 0.1, 4); for (let k = 0; k < 4; k++) box(g, '#3c2a1d', w * (0.08 + 0.23 * k), h * 0.68, w * 0.13, 5), box(g, '#3d2a1d', w * (0.13 + 0.23 * k), h * 0.7, 4, h * 0.22); const n = Math.round(w / 62); for (let k = 0; k <= n; k++) box(g, '#2f231c', (w - 6) * (k / n), 0, 6, h); box(g, '#2f231c', 0, 0, w, 6), box(g, '#2f231c', 0, h * 0.3, w, 4), box(g, '#2f231c', 0, h * 0.88, w, h * 0.12); };
const pleats = (g, w, h) => { ground(g, w, h, '#a3947c'); for (let x = 0; x < w; x += 9) box(g, '#7d6f5a', x, 0, 3, h); };
const club = {
  name: 'odos-chrysostomou-smyrnis club', at: EFESOU, seed: 17979, levels: 6, gf: 4.5, fh: 2.95, back: 1, first: 1, paint: 0x9d8873, slab: [0.25, 0xb3a591], worn: 0.3,
  flats: { rail: 'wall', iron: 0x74706c, cloth: 0xb08b4e },
  ring: [[-0.8, -18.7, 1], [-4.5, -3.4, 1], [-13.9, -5.7, 0], [-12.1, -13, 2], [-10.3, -12.6, 2], [-8.4, -20.5, 0]],
  frames: { E: { wall: 0 }, S: { wall: 1 } },
  storeys: { 0: [[15.741, 'flats']], 1: [[9.677, 'flats', { cloth: 0xc9952f }]] },
  plain: [['E', 0, null, -0.8, 4.5, 0, 0x857867], ['S', 0, null, -0.8, 4.5, 0, 0x857867]],
  panes: [['E', 11.4, 12.6, 0, 2.5, 0.05, DOOR]],
  boxes: [['E', -0.1, 0.62, -0.8, 4.48, 0, 0.22, POST], ['S', 8.95, 9.78, -0.8, 4.48, 0, 0.22, POST], ['E', 5.5, 6.05, -0.8, 4.48, 0, 0.2, POST], ['E', 10.7, 11.2, -0.8, 4.48, 0, 0.2, POST], ['E', 15.2, 15.7, -0.8, 4.48, 0, 0.2, POST], ['S', 4.4, 4.9, -0.8, 4.48, 0, 0.2, POST], ['S', 0, 0.45, -0.8, 4.48, 0, 0.2, POST], ['E', 0.66, 5.46, 3.28, 4.42, 0, 0.26, 0xd2cdbb]],
  boards: [['E', 0.68, 5.44, 3.32, 4.4, 0.29, 'hunters', 0.1], ['E', 0.66, 5.46, 2.45, 3.26, 0.05, 'pleats'], ['E', 0.66, 5.46, 0, 2.43, 0.05, 'inside', 0.3], ['E', 6.1, 10.65, 0, 2.43, 0.05, 'inside', 0.1], ['E', 6.1, 10.65, 2.48, 4.4, 0.05, 'olive'], ['E', 12.8, 15.1, 0, 2.6, 0.05, 'dark'], ['S', 4.95, 8.9, 0, 2.43, 0.05, 'inside', 0.3], ['S', 0.5, 4.35, 0, 2.43, 0.05, 'inside', 0.1], ['S', 4.95, 8.9, 2.48, 4.4, 0.05, 'olive'], ['S', 0.5, 4.35, 2.48, 4.4, 0.05, 'olive']],
  pictures: { hunters: [540, 122, hunters], pleats: [220, 40, pleats], inside: less(340, 180, inside), olive: less(180, 80, (g, w, h) => (ground(g, w, h, '#8d846c'), box(g, '#5a4c3e', w / 2 - 2, 0, 4, h), (g.fillStyle = 'rgba(40,36,28,.25)'), g.fillRect(0, h * 0.6, w, h * 0.4))), dark: less(100, 110, slats('#6d655c', '#544d46', 8)) },
  glows: [['E', 3, 1.3, 3, 2.2, 1.9, 1.4]],
  street: [['clear', 'S', 5, 1.5, 4, 'tree'], ['clear', 'E', 8, 1.5, 4, 'tree'], ['orange', 'S', 6.3, 1.5, 1.2], ['orange', 'E', 7.2, 1.5, 1], ['orange', 'E', 11, 1.5, 0.95]],
};

// ---- white below, stone and wrought iron above
const LIME = 0xd6d4cd, ROCK = 0x94897f;
const stone = {
  name: 'odos-chrysostomou-smyrnis stone', at: EFESOU, seed: 21095, levels: 4, gf: 3.6, fh: 3, back: 0, first: 1, paint: ROCK, slab: [0.24, 0xdad8d1],
  flats: { rail: 'ornate', iron: 0x2b2726, cloth: 0xd9d3c4 },
  ring: [[16.2, 1, 1], [4.8, -1.7, 1], [6.7, -9.7, 2], [18.1, -7, 0]],
  frames: { S: { wall: 0 }, W: { wall: 1 } },
  storeys: { 0: [[11.715, 'flats']], 1: [[8.223, 'flats']] },
  plain: [['S', 0, null, -0.8, 3.6, 0, LIME, 0.2], ['W', 0, null, -0.8, 3.6, 0, LIME, 0.2]],
  panes: [['W', 1.4, 2.5, 0.35, 2.6, 0.06, DOOR], ['S', 8.6, 9.8, 0.1, 2.5, 0.06, DOOR]],
  boxes: [['W', 1.1, 1.38, -0.4, 2.75, 0, 0.09, 0xe3dfd6], ['W', 2.52, 2.8, -0.4, 2.75, 0, 0.09, 0xe3dfd6], ['W', 1, 2.9, 2.75, 2.92, 0, 0.42, 0xdedbd2], ['W', 0.95, 2.95, -0.4, 0.16, 0, 0.6, 0xc9c5ba], ['W', 1.1, 2.8, 0.16, 0.34, 0, 0.3, 0xd0ccc1], ['W', 4.75, 6.35, 1.2, 1.28, 0, 0.12, 0xe3dfd6], ['S', 1.7, 3.6, 1.2, 1.28, 0, 0.12, 0xe3dfd6], ['S', 5.2, 6.8, 1.2, 1.28, 0, 0.12, 0xe3dfd6]],
  boards: [['W', 4.85, 6.25, 1.28, 2.6, 0.05, 'curtain'], ['S', 1.8, 3.5, 1.28, 2.6, 0.05, 'curtain'], ['S', 5.3, 6.7, 1.28, 2.6, 0.05, 'curtain']],
  pictures: { curtain: less(110, 100, (g, w, h) => { ground(g, w, h, '#3f2f26'), box(g, '#3a3e3e', 6, h * 0.24, w - 12, h * 0.72); for (let y = 4; y < h * 0.22; y += 6) box(g, '#5a3a28', 4, y, w - 8, 3); for (let x = 9; x < w - 9; x += 8) box(g, 'rgba(170,170,160,.16)', x, h * 0.26, 4, h * 0.68); box(g, '#3a2c24', w / 2 - 2, h * 0.24, 4, h * 0.72); }) },
  sweeps: [{ path: [['W', 0], ['W'], ['S', null]], col: 0xdad8d1, profile: [[0, 12.46], [1.2, 12.5], [1.2, 12.72], [0, 12.76]] }],
  rails: [['W', 0, 9.3, 12.72, 0.95, 1.1, 'ornate', 0x2b2726], ['S', -1.1, 11.7, 12.72, 0.95, 1.1, 'ornate', 0x2b2726]],
  street: [['clear', 'W', 4, 1.5, 4, 'tree'], ['clear', 'S', 3, 1.5, 4, 'tree'], ['orange', 'W', 3.7, 1.4, 1.05], ['orange', 'S', 2.6, 1.5, 0.9], ['orange', 'S', 7.6, 1.5, 0.85]],
};

// ---- one floor in cream and dark red
const RED = 0x7f4a4a, BUTTER = 0xdccb9d;
const redShut = (g, w, h) => { ground(g, w, h, '#7f4a4a'), box(g, '#4c2526', 8, 8, w - 16, h - 8); for (let y = 11; y < h; y += 6) box(g, '#6b3536', 10, y, w - 20, 3); };
const cream = {
  name: 'odos-chrysostomou-smyrnis cream', at: EFESOU, seed: 21466, levels: 1, gf: 3.9, fh: 2.8, back: 0, first: 9, paint: BUTTER,
  ring: [[0.2, 16.5, 1], [2.2, 7.7, 1], [13.4, 10.1, 0], [11.5, 19, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 } },
  storeys: { 0: [[9.025, 'blind']], 1: [[11.454, 'blind']] },
  plain: [['W', 0, null, -0.8, 3.9, 0, BUTTER], ['N', 0, null, -0.8, 3.9, 0, BUTTER]],
  panes: [['N', 1.6, 2.7, 0.1, 2.5, 0.05, DOOR]],
  boxes: [
    ['W', -0.05, 9.02, -0.8, 0.45, 0, 0.07, 0xb06a66], ['N', 0, 11.5, -0.8, 0.45, 0, 0.069, 0xb06a66],
    // the higher part at the back, under tiles
    ['W', 4.9, 8.98, 3.95, 6.1, -10.8, -0.03, 0xcdbb8c], ['W', 4.7, 9.05, 6.1, 6.32, -11, 0.25, TILE],
    ['W', 5.2, 5.5, -0.2, 2.8, 0, 0.14, RED], ['W', 6.7, 7, -0.2, 2.8, 0, 0.14, RED], ['W', 4.95, 7.25, 2.8, 3.05, 0, 0.5, RED], ['W', 1.55, 3.75, 2.75, 2.9, 0, 0.16, RED], ['N', 8.05, 10.05, 2.75, 2.9, 0, 0.16, RED], ['N', 4.55, 6.55, 2.75, 2.9, 0, 0.16, RED],
  ],
  sweeps: [{ path: [['N', 0], ['N'], ['W', 4.88]], col: RED, profile: [[0, 3.4], [0.75, 3.45], [0.85, 3.6], [0.85, 4], [0, 4.05]] }],
  boards: [['W', 1.65, 3.65, 1, 2.75, 0.05, 'shutter'], ['N', 8.15, 9.95, 1, 2.75, 0.05, 'shutter'], ['N', 4.65, 6.45, 1, 2.75, 0.05, 'shutter'], ['W', 5.52, 6.68, 0, 2.78, 0.05, 'ironDoor']],
  pictures: { shutter: less(120, 110, redShut), ironDoor: less(80, 180, (g, w, h) => { ground(g, w, h, '#6a3a26'), box(g, '#2a2422', w * 0.16, h * 0.08, w * 0.68, h * 0.6), (g.strokeStyle = '#d8d2c2'), (g.lineWidth = 2), g.beginPath(); for (let j = 0; j < 5; j++) for (let k = 0; k < 2; k++) g.moveTo(w * (0.33 + 0.34 * k) + 9, h * (0.14 + 0.115 * j)), g.arc(w * (0.33 + 0.34 * k), h * (0.14 + 0.115 * j), 9, 0, 6.3); g.stroke(); }) },
  street: [['clear', 'W', 3, 1.5, 4, 'tree'], ['orange', 'W', 4.4, 1.4, 1.15], ['orange', 'N', 7, 1.4, 1.1], ['scooter', 'W', 1.2, 1.3, 70]],
};

// ---- the workshop for women's clothes, and the white front that follows it. Its balconies are made here: behind walls marked as flats the game puts scaffolding before this number
const FLOORS = [4, 7, 10, 13], TRAVERTINE = 0xb5a58e, ALU = 0xd3d6d8;
function ricordi(g, w, h) { ground(g, w, h, '#e9e8e4'); for (const x of [0, 0.86]) box(g, '#a9c0c4', w * x, 0, w * 0.14, h), says(g, 'RICORDI', w * (x + 0.07), h * 0.54, w * 0.125, 'didot', h * 0.62, '#1f2a2e'); says(g, 'ΒΙΟΤΕΧΝΙΑ  ΓΥΝΑΙΚΕΙΩΝ  ΕΝΔΥΜΑΤΩΝ', w * 0.5, h * 0.54, w * 0.66, 'round', h * 0.44, '#33383c'); }
const racks = (g, w, h) => { ground(g, w, h, '#191a1b'); const r = dice(31); for (let k = 0; k < 5; k++) box(g, '#e8ecea', w * (0.06 + 0.2 * k), h * 0.08, w * 0.09, 4); for (let x = 10; x < w - 14; x += 13) box(g, ['#40362a', '#4c2322', '#2b332a', '#6c6656', '#30283a', '#55554f'][Math.floor(6 * r())], x, h * 0.4, 10, h * (0.25 + 0.14 * r())); for (const x of [0.2, 0.45, 0.72]) box(g, '#7d6a50', w * x, h * 0.36, 14, h * 0.4), box(g, '#5a4a38', w * x + 6, h * 0.76, 3, h * 0.2); for (const x of [0, 0.5, 0.985]) box(g, '#0c0c0d', w * x, 0, 6, h); };
const office = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#46525a'), f.addColorStop(0.5, '#1f252a'), f.addColorStop(1, '#343e44'), (g.fillStyle = f), g.fillRect(0, 0, w, h); for (let x = 0; x <= w; x += w / 5) box(g, '#101315', x - 3, 0, 6, h); box(g, '#101315', 0, h * 0.5, w, 4); };
const braced = (g, w, h) => { ground(g, w, h, '#2b3338'), (g.strokeStyle = '#dfe2e2'), (g.lineWidth = 9), g.strokeRect(4, 4, w - 8, h - 8), (g.lineWidth = 6), g.beginPath(), g.moveTo(6, h - 8), g.lineTo(w - 6, h * 0.5), g.lineTo(6, h * 0.12), g.moveTo(6, h * 0.5), g.lineTo(w - 6, h * 0.5), g.stroke(); };
const workshop = {
  name: 'odos-chrysostomou-smyrnis workshop', at: PANIONIOU, seed: 3277, levels: 5, gf: 4, fh: 3, back: 0, first: 1, paint: 0xb3a288, slab: [0.22, 0xc4bbaa],
  ring: [[-7.8, -32.1, 1], [3.2, -29.8, 1], [-2.2, -3.9, 1], [-14.2, -7, 0], [-12.4, -14.4, 2], [-8.4, -13.6, 2], [-5.7, -26.3, 2], [-8.9, -27, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, S: { wall: 2 } },
  storeys: { 0: [[11.238, 'blind', { tint: ALU }]], 1: [[13.4, 'blind'], [26.457, 'blind', { tint: ALU }]], 2: [[12.394, 'blind']] },
  plain: [['E', 0, 13.4, -0.8, 4, 0, TRAVERTINE], ['E', 13.4, null, -0.8, 4, 0, ALU], ['N', 0, null, -0.8, 4, 0, ALU], ['S', 0, null, -0.8, 4, 0, TRAVERTINE]],
  panes: [['E', 11.9, 12.9, 0, 2.5, 0.05, DOOR], ...FLOORS.flatMap((y, k) => [['E', 0.6, 6.8, y, y + 2.97, 0.03, WINDOW, 0, 2, k + 1], ['E', 6.8, 13, y, y + 2.97, 0.03, WINDOW, 0, 2, k + 1], ['S', 0.6, 6.2, y, y + 2.97, 0.03, WINDOW, 0, 2, k + 1], ['S', 6.2, 11.8, y, y + 2.97, 0.03, WINDOW, 0, 2, k + 1]])],
  boxes: [
    ['E', -0.1, 0.5, -0.8, 3.98, 0, 0.13, 0xc2b49d], ['E', 3.1, 3.6, -0.8, 2.95, 0, 0.12, 0xa8977f], ['E', 10.9, 11.6, -0.8, 3.98, 0, 0.12, 0xa8977f], ['S', 11.8, 12.5, -0.8, 3.98, 0, 0.13, 0xc2b49d], ['S', 7.4, 7.9, -0.8, 3.98, 0, 0.1, 0xa8977f], ['S', 3, 3.5, -0.8, 3.98, 0, 0.1, 0xa8977f], ['E', 0.55, 10.85, 2.98, 3.8, 0, 0.22, 0xdcdad4],
    ...[13.5, 19.9, 25.8].map((u) => ['E', u, u + 0.6, -0.8, 16, 0, 0.16, ALU]), ['N', -0.1, 0.55, -0.8, 16, 0, 0.16, ALU], ['N', 5.4, 5.9, -0.8, 16, 0, 0.15, ALU], ['N', 10.7, 11.2, -0.8, 16, 0, 0.15, ALU],
    ...FLOORS.flatMap((y) => [['E', 0, 13.2, y - 0.14, y + 0.08, 0, 1.2, 0xc4bbaa], ['E', 0, 13.2, y + 0.08, y + 0.98, 1.1, 1.19, 0xb9ae9b], ['S', 0.2, 12.39, y - 0.14, y + 0.08, 0, 1.2, 0xc4bbaa], ['S', 0.2, 12.39, y + 0.08, y + 0.98, 1.1, 1.19, 0xb9ae9b]]),
    ['S', 8.4, 9.2, 2.9, 3.5, 0.02, 0.4, 0xc9c8c2], ['S', 9.6, 10.4, 2.9, 3.5, 0.02, 0.4, 0xc9c8c2],
  ],
  cloths: [['E', 0.5, 11, 2.96, 1, 0.3, 0xd3cbb9], ['S', 0.6, 6.1, 6.7, 1.5, 1, 0x3d7a5f], ['S', 6.4, 11.9, 6.7, 1.5, 1, 0x3d7a5f], ['S', 6.4, 11.9, 9.7, 1.5, 1, 0x3d7a5f], ['E', 1, 6.5, 9.7, 1.5, 1, 0x3d7a5f]],
  boards: [['E', 0.57, 10.83, 3.02, 3.77, 0.25, 'ricordi', 0.15], ['E', 0.65, 3, 0, 2.65, 0.05, 'closed'], ['E', 3.75, 9.7, 0.2, 2.65, 0.05, 'racks', 0.35], ['E', 9.8, 10.8, 0, 2.65, 0.05, 'glassDoor', 0.1], ['S', 8, 11.7, 0.5, 2.8, 0.05, 'panels'], ['S', 3.6, 7.3, 0.5, 2.8, 0.05, 'panels'], ['S', 0.3, 2.8, 0, 2.6, 0.05, 'closed'],
    ['E', 14.2, 19.8, 0.5, 2.9, 0.05, 'office', 0.12], ['E', 20.6, 22, 0, 2.9, 0.05, 'braced', 0.05], ['E', 22.1, 25.7, 0.3, 2.9, 0.05, 'boarded'], ['N', 0.65, 5.3, 0.5, 2.9, 0.05, 'office', 0.12], ['N', 6, 10.6, 0.5, 2.9, 0.05, 'office', 0.12],
    ...[0, 1, 2, 3].flatMap((k) => [['E', 14.15, 19.85, 4.2 + 3 * k, 6.2 + 3 * k, 0.05, 'office', 0.04], ['E', 20.55, 25.75, 4.2 + 3 * k, 6.2 + 3 * k, 0.05, 'office', 0.04], ['N', 0.6, 5.35, 4.2 + 3 * k, 6.2 + 3 * k, 0.05, 'office', 0.04], ['N', 5.95, 10.65, 4.2 + 3 * k, 6.2 + 3 * k, 0.05, 'office', 0.04]])],
  pictures: { ricordi: [700, 52, ricordi], closed: less(160, 170, slats('#8f8f8a', '#6f6f6b', 8)), racks: less(480, 200, racks), glassDoor: [80, 200, (g, w, h) => (ground(g, w, h, '#17181a'), box(g, '#7d4a8a', w * 0.7, h * 0.2, w * 0.16, h * 0.6), box(g, '#3a3f42', w * 0.12, h * 0.05, w * 0.5, h * 0.9))], panels: less(260, 160, (g, w, h) => { ground(g, w, h, '#a9b3b0'); for (const x of [0, 0.33, 0.66, 0.985]) box(g, '#2c2e2f', w * x, 0, 5, h); box(g, '#2c2e2f', 0, 0, w, 5), box(g, '#2c2e2f', 0, h - 5, w, 5); }), office: less(300, 120, office), braced: less(90, 180, braced), boarded: less(220, 160, (g, w, h) => { ground(g, w, h, '#a08a68'); for (let y = 0; y < h; y += 27) box(g, '#86714f', 0, y, w, 2); for (let k = 0; k < 9; k++) box(g, '#86714f', (w * ((k * 5) % 9)) / 9, (k % 6) * 27, 2, 27); }) },
  glows: [['E', 6.6, 1.2, 3, 2.2, 2, 1.6]],
  street: [['clear', 'E', 2, 1.6, 4, 'tree'], ['clear', 'E', 10, 1.6, 4, 'tree'], ['orange', 'E', 0.7, 1.6, 1], ['orange', 'E', 11.5, 1.6, 0.95], ['orange', 'S', 8.8, 1.6, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '25_30': { 12219: garage, 12214: old, 3277: workshop }, '24_30': { 13491: travel, 13496: salmon, 12615: hall }, '24_29': { 12442: market }, '26_30': { 17979: club, 21095: stone, 21466: cream } };
