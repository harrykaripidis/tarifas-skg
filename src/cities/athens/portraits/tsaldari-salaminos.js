// Παναγή Τσαλδάρη (Πειραιώς) with Σαλαμίνος, measured on panoramas of 2022 and 2023 (Mapillary 1880183395687346, 759582008876475, 1501213876951858, 380051127366637, 5082472398498295, 1134472487407196,
// 412175593674253, 146406037902738, 472947911223667, 123649030286268, 1023648955237435, 315989487238534) that tools/fronts-flat.py straightened. Two old houses on the south side, on the north one a café of the thirties, a seller of motorcycles and offices.
import { BIG, CAFE, OFFICE, SMALL, ground, says } from './draw.js';

const AT = [-1456, -469];
const dice = (seed) => { let s = seed * 7919 + 104729; const next = () => (s = (s * 16807) % 2147483647) / 2147483647; next(), next(); return next; };
/** Tags that say nothing. */
function scrawl(g, x, y, w, h, col, seed) {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = Math.max(1.5, h * 0.06)), (g.lineCap = g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k <= 7; k++) g.quadraticCurveTo(x + (w * (k - 0.8 + 0.5 * r())) / 7, y + h * r(), x + (w * k) / 7, y + h * r());
  g.stroke();
}
/** Silver letters with a black edge, as on the photographs but such as nobody can read. */
function blocks(g, x, y, w, h, fill, line, halo, seed) {
  const r = dice(seed), n = Math.max(3, Math.round(w / h / 0.8)), b = w / n, all = Array.from({ length: n }, (_, k) => { const a = x + b * k, s = (r() - 0.5) * h * 0.16; return [[a - b * 0.04, y + s + h * 0.1 * r()], [a + b * 0.98, y + s * r()], [a + b * (0.9 + 0.14 * r()), y + h * (0.4 + 0.1 * r())], [a + b * 0.72, y + h * 0.52], [a + b * 1.04, y + h * (0.9 + 0.1 * r())], [a + b * 0.05, y + h * (0.92 + 0.08 * r())]]; });
  g.lineJoin = 'round';
  for (const [wide, col] of [[h * 0.42, halo], [h * 0.15, line], [0, fill]]) for (const p of all) { g.beginPath(), p.forEach(([a, c], k) => g[k ? 'lineTo' : 'moveTo'](a, c)), g.closePath(); if (wide) (g.lineWidth = wide), (g.strokeStyle = col), g.stroke(); else (g.fillStyle = col), g.fill(), (g.lineWidth = h * 0.05), (g.strokeStyle = line), g.stroke(); }
  (g.strokeStyle = line), (g.lineWidth = h * 0.08); all.forEach(([a, , , d], k) => { g.beginPath(), g.moveTo(a[0] + b * 0.35, y + h * 0.3), g.lineTo(d[0] - b * 0.12, y + h * (k % 2 ? 0.3 : 0.66)), g.stroke(); });
}
const leaves = (g, x, y, w, h, wood, gap, n = 2) => { (g.fillStyle = gap), g.fillRect(x, y, w, h); for (let k = 0; k < n; k++) { const a = x + (w * k) / n + 1.5, b = w / n - 3; (g.fillStyle = wood), g.fillRect(a, y + 1, b, h - 2), (g.fillStyle = 'rgba(0,0,0,.34)'); for (let q = y + 7; q < y + h - 6; q += 4.4) if (Math.abs(q - y - h * 0.55) > 5) g.fillRect(a + b * 0.16, q, b * 0.68, 1.9); } };
/** A row of round tiles with their upright ends, over a cornice. */
const ends = (f, l, y, o) => Array.from({ length: Math.floor(l / 0.62) }, (_, k) => [f, 0.15 + k * 0.62, 0.37 + k * 0.62, y, y + 0.3, o - 0.1, o, 0xa4604a]);

/* The house of two storeys with shutters of olive green, marble round every window and a grey foot */
const YOLK = 0xe3c37c, MARBLE = 0xd5cfc4, FOOT = 0x8f9096, yolk = '#e3c37c', marble = '#d5cfc4', olive = '#74733a';
const upper = (g, w, h) => {
  ground(g, w, h, yolk); (g.fillStyle = marble), g.fillRect(0, 0, w, h * 0.06), g.fillRect(w * 0.06, h * 0.06, w * 0.88, h * 0.05), g.fillRect(w * 0.12, h * 0.1, w * 0.76, h * 0.78), g.fillRect(w * 0.06, h * 0.85, w * 0.88, h * 0.035), g.fillRect(w * 0.12, h * 0.9, w * 0.76, h * 0.1);
  (g.fillStyle = 'rgba(60,50,40,.35)'), g.fillRect(w * 0.06, h * 0.06, w * 0.88, 3), g.fillRect(w * 0.12, h * 0.885, w * 0.76, 3); (g.fillStyle = yolk), g.fillRect(w * 0.25, h * 0.76, w * 0.5, h * 0.08); (g.fillStyle = '#b9b2a6'), g.fillRect(w * 0.25, h * 0.15, w * 0.1, h * 0.58);
  leaves(g, w * 0.31, h * 0.17, w * 0.45, h * 0.56, olive, '#2c2b1e'), scrawl(g, w * 0.32, h * 0.93, w * 0.36, h * 0.04, '#9a9287', 4);
};
const lower = (g, w, h) => {
  ground(g, w, h, yolk); (g.fillStyle = marble), g.beginPath(), g.moveTo(0, h * 0.17), g.quadraticCurveTo(w / 2, h * 0.04, w, h * 0.17), g.lineTo(w, h * 0.22), g.lineTo(w * 0.93, h * 0.24), g.lineTo(w * 0.93, h), g.lineTo(w * 0.07, h), g.lineTo(w * 0.07, h * 0.24), g.lineTo(0, h * 0.22), g.fill();
  (g.strokeStyle = 'rgba(70,60,50,.45)'), (g.lineWidth = 2.5), g.beginPath(), g.moveTo(w * 0.05, h * 0.235), g.quadraticCurveTo(w / 2, h * 0.12, w * 0.95, h * 0.235), g.stroke();
  (g.fillStyle = '#e4dfd5'), g.beginPath(), g.moveTo(w * 0.4, 0), g.lineTo(w * 0.6, 0), g.lineTo(w * 0.56, h * 0.16), g.lineTo(w * 0.44, h * 0.16), g.fill(), (g.fillStyle = 'rgba(70,60,50,.5)'), g.fillRect(w * 0.44, h * 0.06, w * 0.12, 3);
  (g.fillStyle = '#2c2b1e'), g.beginPath(), g.moveTo(w * 0.24, h * 0.26), g.quadraticCurveTo(w / 2, h * 0.2, w * 0.76, h * 0.26), g.lineTo(w * 0.76, h * 0.8), g.lineTo(w * 0.24, h * 0.8), g.fill(); leaves(g, w * 0.25, h * 0.26, w * 0.5, h * 0.54, '#66652f', '#2c2b1e');
  (g.fillStyle = '#e6e0d5'), g.fillRect(w * 0.2, h * 0.8, w * 0.6, h * 0.025), (g.fillStyle = yolk), g.fillRect(w * 0.24, h * 0.84, w * 0.52, h * 0.13);
};
const portal = (g, w, h) => {
  ground(g, w, h, yolk); const S = ['#cdc3ae', '#bfb49d', '#d6cdb9'];
  for (let k = 0; k < 11; k++) (g.fillStyle = S[k % 3]), g.fillRect(k % 2 ? w * 0.03 : 0, h * (0.1 + k * 0.082), w * (k % 2 ? 0.14 : 0.17), h * 0.079), (g.fillStyle = S[(k + 1) % 3]), g.fillRect(w * 0.83, h * (0.1 + k * 0.082), w * (k % 2 ? 0.14 : 0.17), h * 0.079);
  for (let k = 0; k < 9; k++) (g.fillStyle = S[k % 3]), g.save(), g.translate(w / 2, h * 0.62), g.rotate((k - 4) * 0.135), g.fillRect(-w * 0.062, -h * 0.615, w * 0.12, h * 0.13), g.restore();
  (g.fillStyle = '#5b5048'), g.beginPath(), g.moveTo(w * 0.17, h * 0.17), g.quadraticCurveTo(w / 2, h * 0.07, w * 0.83, h * 0.17), g.lineTo(w * 0.83, h), g.lineTo(w * 0.17, h), g.fill();
  (g.fillStyle = '#22251f'), g.fillRect(w * 0.24, h * 0.15, w * 0.54, h * 0.15); scrawl(g, w * 0.26, h * 0.16, w * 0.5, h * 0.12, '#58604e', 12), (g.fillStyle = '#4e7d4a'), g.fillRect(w * 0.24, h * 0.3, w * 0.54, h * 0.7);
  for (const x of [0.29, 0.55]) (g.fillStyle = '#20241f'), g.fillRect(w * x, h * 0.35, w * 0.18, h * 0.34), scrawl(g, w * x, h * 0.37, w * 0.18, h * 0.28, '#5d7258', 30), (g.fillStyle = '#3f683c'), g.fillRect(w * x, h * 0.74, w * 0.18, h * 0.2);
  (g.fillStyle = '#2f4d2d'), g.fillRect(w * 0.505, h * 0.3, 3, h * 0.7);
};
const plaque = (g, w, h) => { ground(g, w, h, '#cbc2b2'); (g.fillStyle = '#3d352f'), g.beginPath(), g.arc(w * 0.27, h * 0.5, h * 0.33, 0, 7), g.fill(), g.fillRect(w * 0.55, h * 0.2, w * 0.36, h * 0.12), g.fillRect(w * 0.6, h * 0.4, w * 0.28, h * 0.1), g.fillRect(w * 0.66, h * 0.62, w * 0.16, h * 0.22); };
const KERB = 0x3d3a36;
const NW = [2.3, 5.8, 9.1], EW = [2.4, 9.5];
const mansion = {
  name: 'tsaldari-salaminos-mansion', at: AT, seed: 1559, levels: 2, gf: 5.2, fh: 4.9, back: 0, first: 9, paint: YOLK,
  ring: [[-8.3, 15.5, 1], [1.7, 10.3, 1], [7.1, 20.8, 2], [-1.1, 25, 2], [-2.6, 22.2, 2], [-4.3, 23.1, 1]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, G: { wall: 5 } },
  storeys: { 0: [[11.27, 'blind']], 1: [[11.81, 'blind']], 5: [[8.59, 'blind', { worn: 0.4 }]] },
  plain: [['N', 0, null, -0.8, 5.2, 0, YOLK], ['E', 0, null, -0.8, 5.2, 0, YOLK], ['G', 0, null, -0.8, 5.2, 0, 0xcdb596, 0.8]], panes: [],
  boxes: [['N', 11.4, 21.2, -0.4, 2.9, -0.45, -0.35, 0x4f6464],
    ['N', 0, 11.27, -0.8, 1.4, 0, 0.12, FOOT], ['E', 0, 4.9, -0.8, 1.4, 0, 0.12, FOOT], ['E', 7.4, 11.81, -0.8, 1.4, 0, 0.12, FOOT], ['N', -0.1, 11.27, 1.4, 1.55, 0, 0.18, 0x9b9ca2], ['E', 0, 4.9, 1.4, 1.55, 0, 0.18, 0x9b9ca2], ['E', 7.4, 11.9, 1.4, 1.55, 0, 0.18, 0x9b9ca2],
    ...[0.35, 0.65, 0.95].flatMap((y) => [['N', 0.3, 11, y, y + 0.03, 0.12, 0.135, 0x6c6d73], ['E', 0.3, 4.6, y, y + 0.03, 0.12, 0.135, 0x6c6d73], ['E', 7.7, 11.5, y, y + 0.03, 0.12, 0.135, 0x6c6d73]]),
    ['E', 4.9, 7.4, -0.4, 0.15, 0, 0.7, 0xb5b0a8], ['E', 5.1, 7.2, 0.15, 0.35, 0, 0.38, 0xbfbab2],
    ...[...NW.filter((u) => u !== 5.8).map((u) => ['N', u]), ...[2.5, 6.15, 9.5].map((u) => ['E', u])].flatMap(([f, u]) => [[f, u - 0.95, u + 0.95, 8.66, 8.84, 0, 0.26, MARBLE], [f, u - 0.8, u + 0.8, 5.72, 5.86, 0, 0.16, MARBLE]]), ['N', 4.85, 6.75, 8.66, 8.84, 0, 0.26, MARBLE],
    ['N', 4, 7.7, 5.55, 5.75, 0, 1.1, 0xc9c1b3], ...[4.3, 7.1].flatMap((u) => [['N', u, u + 0.28, 5.05, 5.55, 0, 0.75, MARBLE], ['N', u, u + 0.28, 4.6, 5.05, 0, 0.35, MARBLE]]),
    ...ends('N', 11.27, 10.32, 0.75), ...ends('E', 11.81, 10.32, 0.75), ...[4.5, 7.75].map((u) => ['E', u, u + 0.22, 2.9, 3.45, 0.15, 0.4, 0x2b2d2b]),
  ],
  rails: [['N', 4.02, 7.68, 5.75, 1, 1.07, 'ornate', 0x2a2826], ['N', -1.8, 0.2, -0.1, 0.95, 3.2, 'bars', KERB]],
  street: [['clear', 'N', 8.8, 2, 2, 'tree'], ['mulberry', 'N', -1, 1.7, 1], ['mulberry', 'E', 4.6, 2, 0.5]],
  sweeps: [{ path: [['E', 0], ['E'], ['N', null]], col: 0xe0dacd, profile: [[0, 9.42], [0.12, 9.5], [0.2, 9.72], [0.62, 9.82], [0.72, 10.1], [0, 10.14]] }, { path: [['E', 0], ['E'], ['N', null]], col: 0xa4604a, profile: [[0, 10.1], [0.76, 10.12], [0.78, 10.32], [-0.5, 10.7]] }],
  boards: [['N', 11.6, 16.8, 0, 2.8, -0.32, 'hoarding'], ['N', 3.4, 4.7, 1.68, 2.15, 0.06, 'redTag'], ['N', 0, 11.27, 8.98, 9.44, 0.03, 'frieze'], ['E', 0, 11.81, 8.98, 9.44, 0.03, 'frieze'],
    ...NW.map((u, k) => ['N', u - (k === 1 ? 0.85 : 0.92), u + (k === 1 ? 0.85 : 0.92), k === 1 ? 5.76 : 5.4, 8.84, 0.04, 'upper']), ...[2.5, 6.15, 9.5].map((u) => ['E', u - 0.92, u + 0.92, 5.4, 8.84, 0.04, 'upper']),
    ...NW.map((u) => ['N', u - 1, u + 1, 1.55, 5.05, 0.04, 'lower']), ...EW.map((u) => ['E', u - 1, u + 1, 1.55, 5.05, 0.04, 'lower']), ['E', 4.9, 7.4, 0.3, 4.8, 0.05, 'portal'],
    ...NW.map((u) => ['N', u - 0.55, u + 0.55, 0.2, 1.15, 0.15, 'cellar']), ...EW.map((u) => ['E', u - 0.55, u + 0.55, 0.2, 1.15, 0.15, 'cellar']), ['N', 3.75, 4.6, 2.3, 3.45, 0.04, 'stone'], ['E', 7.9, 8.4, 2.35, 2.75, 0.04, 'plaque']],
  pictures: { redTag: [130, 47, (g, w, h) => { ground(g, w, h, yolk), scrawl(g, w * 0.06, h * 0.2, w * 0.88, h * 0.6, '#c0392f', 31); }],
    hoarding: [520, 280, (g, w, h) => { ground(g, w, h, '#4f6464'); (g.fillStyle = 'rgba(20,28,30,.35)'); for (let x = 0; x < w; x += 65) g.fillRect(x, 0, 3, h); blocks(g, w * 0.08, h * 0.24, w * 0.84, h * 0.6, '#a3a8a6', '#17181a', '#c9b93a', 52); }],
    upper: [112, 208, upper], lower: [120, 210, lower], portal: [160, 288, portal], plaque: [80, 64, plaque],
    frieze: [560, 24, (g, w, h) => { ground(g, w, h, '#e6e0d3'); for (const x of [0.21, 0.52, 0.81]) scrawl(g, w * x - 24, h * 0.2, 48, h * 0.55, '#a89f90', 7); }],
    cellar: [60, 52, (g, w, h) => { ground(g, w, h, '#1f1f22'); (g.fillStyle = '#4c4d52'); for (let x = 6; x < w; x += 9) g.fillRect(x, 0, 2, h); }],
    stone: [70, 95, (g, w, h) => { ground(g, w, h, '#c4baa9'); (g.fillStyle = '#3d352f'), g.beginPath(), g.arc(w / 2, h * 0.24, w * 0.18, 0, 7), g.fill(), g.fillRect(w * 0.28, h * 0.5, w * 0.44, h * 0.08), g.fillRect(w * 0.22, h * 0.62, w * 0.56, h * 0.08), g.fillRect(w * 0.42, h * 0.78, w * 0.16, h * 0.12); }] },
  glows: [['E', 6.15, 1, 2.2, 1.3, 1, 0.6]],
};

/* The ochre one across Σαλαμίνος, with the flag, the great round door and spray paint all along its foot; behind it on the side street its white wing */
const OCHRE = 0xc9a066, ochre = '#c9a066', WHITE = 0xebe9e4;
const green = (g, w, h) => { ground(g, w, h, ochre); (g.fillStyle = '#7d6a45'), g.fillRect(w * 0.04, 0, w * 0.92, h), leaves(g, w * 0.14, h * 0.05, w * 0.72, h * 0.9, '#40634a', '#1f2a20'), (g.fillStyle = '#b8935e'), g.fillRect(0, h * 0.965, w, h * 0.035); };
const barred = (wall) => (g, w, h) => { ground(g, w, h, wall); (g.fillStyle = '#57473a'), g.fillRect(w * 0.04, 0, w * 0.92, h), leaves(g, w * 0.13, h * 0.05, w * 0.74, h * 0.9, '#5a5f45', '#24241e'), (g.fillStyle = '#2a241f'); for (let x = 0.08; x < 0.96; x += 0.105) g.fillRect(w * x, 0, 2, h); for (const y of [0.03, 0.34, 0.66, 0.95]) g.fillRect(w * 0.04, h * y, w * 0.92, 2.5); };
const gate = (g, w, h) => {
  ground(g, w, h, ochre); const arch = (m, col) => { (g.fillStyle = col), g.beginPath(), g.arc(w / 2, w * 0.5, w * (0.5 - m), Math.PI, 0), g.lineTo(w * (1 - m), h), g.lineTo(w * m, h), g.fill(); };
  arch(0.02, '#cfc7b8'), arch(0.145, '#a99f8f'), arch(0.17, '#23271f'); scrawl(g, w * 0.26, h * 0.13, w * 0.48, h * 0.16, '#59594a', 9);
  (g.fillStyle = '#1f3b2c'), g.fillRect(w * 0.17, h * 0.33, w * 0.66, h * 0.67), (g.fillStyle = '#162b20'); for (const x of [0.22, 0.54]) for (const [y, q] of [[0.37, 0.2], [0.61, 0.34]]) g.fillRect(w * x, h * y, w * 0.24, h * q);
  (g.fillStyle = '#cbb163'); for (const x of [0.24, 0.6]) g.fillRect(w * x, h * 0.4, w * 0.15, h * 0.04); scrawl(g, w * 0.03, h * 0.74, w * 0.12, h * 0.06, '#8c3f8a', 14), scrawl(g, w * 0.86, h * 0.66, w * 0.12, h * 0.05, '#3c9c78', 16), scrawl(g, w * 0.86, h * 0.8, w * 0.12, h * 0.06, '#2c2c30', 19);
};
const sprayed = (seed, wall, halo = '#d99aa6') => (g, w, h) => { ground(g, w, h, wall); (g.fillStyle = halo), g.beginPath(), g.moveTo(0, h * 0.3), g.quadraticCurveTo(w * 0.4, h * 0.12, w, h * 0.26), g.lineTo(w, h), g.lineTo(0, h), g.fill(); blocks(g, w * 0.08, h * 0.32, w * 0.84, h * 0.52, '#c9ccce', '#1c1c1f', '#74b0ac', seed); scrawl(g, w * 0.55, h * 0.02, w * 0.4, h * 0.18, '#29262a', seed + 3); };
const redTag = (g, w, h) => { ground(g, w, h, ochre); g.globalAlpha = 0.85, scrawl(g, w * 0.05, h * 0.2, w * 0.9, h * 0.6, '#c93a33', 26), (g.globalAlpha = 1); };
const flag = (g, w, h) => { for (let k = 0; k < 9; k++) (g.fillStyle = k % 2 ? '#eef0f2' : '#2f62ae'), g.fillRect((w * k) / 9, 0, w / 9 + 1, h); (g.fillStyle = '#2f62ae'), g.fillRect(0, 0, (w * 5) / 9, h * 0.38), (g.fillStyle = '#eef0f2'), g.fillRect((w * 2) / 9, 0, w / 9, h * 0.38), g.fillRect(0, h * 0.15, (w * 5) / 9, h * 0.08); };
const small = (g, w, h) => { ground(g, w, h, '#b9b6b0'); (g.fillStyle = '#4b5250'), g.fillRect(w * 0.06, h * 0.12, w * 0.88, h * 0.88), (g.fillStyle = '#d9d8d2'); for (const x of [0.06, 0.48, 0.9]) g.fillRect(w * x, h * 0.4, w * 0.05, h * 0.6); g.fillRect(w * 0.06, h * 0.4, w * 0.88, h * 0.08); };
const wingDoor = (g, w, h) => { ground(g, w, h, '#ebe9e4'); (g.fillStyle = '#b49a72'), g.beginPath(), g.arc(w / 2, w * 0.5, w * 0.5, Math.PI, 0), g.lineTo(w, h), g.lineTo(0, h), g.fill(), (g.fillStyle = '#3a4640'), g.beginPath(), g.arc(w / 2, w * 0.5, w * 0.34, Math.PI, 0), g.lineTo(w * 0.84, h), g.lineTo(w * 0.16, h), g.fill(), (g.fillStyle = '#77827a'), g.fillRect(w * 0.49, h * 0.3, 3, h); };
const school = {
  name: 'tsaldari-salaminos-ochre', at: AT, seed: 32164, levels: 2, gf: 4.7, fh: 4.4, back: 0, first: 9, paint: OCHRE, worn: 0.45,
  ring: [[9.6, 4, 1], [30.2, -7.2, 0], [41.5, 13.4, 2], [43.8, 18.3, 0], [46.1, 22.4, 0], [25.8, 33.7, 1]],
  frames: { N: { wall: 0 }, W: { wall: 5 } },
  storeys: { 0: [[23.45, 'blind']], 5: [[12.8, 'blind'], [33.83, 'blind', { tint: WHITE, worn: 0.15 }]] },
  plain: [['N', 0, null, -0.8, 4.7, 0, OCHRE], ['W', 0, 12.8, -0.8, 4.7, 0, OCHRE], ['W', 12.8, null, -0.8, 4.7, 0, WHITE, 0.15]],
  panes: [],
  boxes: [['N', 7.7, 15.2, -0.8, 9.1, 0, 0.18, OCHRE], ['N', 9.3, 14, 4.75, 4.95, 0.1, 1.35, 0xa08863], ...[9.6, 13.3].flatMap((u) => [['N', u, u + 0.35, 4.3, 4.75, 0.1, 1, 0x6b5a49], ['N', u, u + 0.35, 3.95, 4.3, 0.1, 0.5, 0x6b5a49]]), ['N', 0, 23.45, 4.55, 4.62, 0, 0.05, 0xb18c57],
    ...ends('N', 23.45, 9.5, 0.95), ...ends('W', 12.8, 9.5, 0.95), ...[3, 9.5, 15, 17].map((u) => ['N', u, u + 0.8, 9.3, 10.6, -3, -2.4, 0xc8c0b2]), ['N', 11.55, 11.6, 6.4, 6.46, 0.18, 1.5, 0x6d5a45],
    ...[17.2, 24.4].map((u) => ['W', u, u + 0.3, 0.6, 8.6, 0, 0.14, 0xd9d7d1]), ['W', 12.8, 33.83, 9.05, 9.2, -0.1, 0.12, 0xb8b6b1], ['W', 12.8, 33.83, 4.5, 4.58, 0, 0.05, 0xc6c4be], ['W', 12.8, 33.83, -0.8, 1, 0, 0.06, 0xcdbf9f]],
  rails: [['N', 9.35, 13.95, 4.95, 1, 1.32, 'ornate', 0x3b342d], ['N', 0.4, 10.3, -0.1, 0.95, 3.5, 'bars', KERB], ['N', 12.9, 20.2, -0.1, 0.95, 3.5, 'bars', KERB]],
  street: [['clear', 'W', 25.8, 1.7, 1.5, 'tree'], ['plane', 'N', 18.4, 2.8, 2], ['mulberry', 'N', 3.7, 2.9, 0.7], ...[6.8, 10.5, 14.6, 18].map((u) => ['mulberry', 'W', u, 1.5, 0.5])],
  sweeps: [{ path: [['N', 0], ['N'], ['W', 12.8]], col: 0xd2ab6f, profile: [[0, 8.5], [0.14, 8.62], [0.2, 8.85], [0.85, 9.08], [0.92, 9.28], [0, 9.3]] }, { path: [['N', 0], ['N'], ['W', 12.8]], col: 0x9c5a46, profile: [[0, 9.27], [0.97, 9.29], [0.99, 9.5], [-0.6, 9.95]] }],
  boards: [...[2.8, 5.85, 16.75, 19.9].flatMap((u) => [['N', u - 0.75, u + 0.75, 5.5, 7.75, 0.03, 'green'], ['N', u - 0.8, u + 0.8, 1.7, 3.85, 0.03, 'bars']]), ['N', 10.7, 12.2, 4.95, 7.75, 0.21, 'green'], ['N', 9.75, 13.35, -0.05, 4.55, 0.21, 'gate'],
    ['N', 0.2, 7.6, -0.1, 1.65, 0.04, 'sprayA'], ['N', 15.3, 23.2, -0.1, 1.68, 0.04, 'sprayB'], ['N', 7.8, 9.7, 1.5, 2.3, 0.21, 'red'], ['N', 11.2, 12.2, 6.1, 8, 1.2, 'flag'],
    ...[2.1, 3.8, 6.2, 8.6, 10.3].flatMap((u) => [['W', u - 0.65, u + 0.65, 5.5, 7.75, 0.03, 'green'], ['W', u - 0.65, u + 0.65, 1.75, 3.85, 0.03, 'bars']]), ['W', 0.1, 3.8, 0, 1.6, 0.04, 'sprayC'], ['W', 4.4, 12.5, 0.9, 1.6, 0.04, 'tags'],
    ...[14.4, 17.9, 21.4, 25.5, 28.5].map((u) => ['W', u, u + 1.9, 6.6, 7.6, 0.03, 'small']), ...[13.6, 15.6, 23.3, 25.6, 29, 31].map((u) => ['W', u, u + 1.3, 1.75, 3.85, 0.05, 'barsW']), ['W', 19.7, 22, 0, 3.9, 0.08, 'wing']],
  pictures: { green: [84, 126, green], bars: [90, 121, barred(ochre)], barsW: [78, 126, barred('#ebe9e4')], gate: [216, 276, gate], sprayA: [520, 122, sprayed(13, ochre)], sprayB: [520, 116, sprayed(44, ochre)], sprayC: [260, 112, sprayed(71, ochre, '#e0834a')], red: [130, 55, redTag], flag: [90, 170, flag], small: [110, 58, small], wing: [130, 220, wingDoor],
    tags: [440, 38, (g, w, h) => { ground(g, w, h, '#d8cbb4'); ['#26252a', '#7a4a86', '#33323a', '#4c78b0', '#26252a', '#a84a4a'].forEach((c, k) => scrawl(g, w * (0.02 + k * 0.165), h * 0.14, w * 0.13, h * 0.7, c, 5 + k * 6)); }] },
  glows: [['N', 11.5, 1.2, 2.2, 1.2, 0.9, 0.5]],
};

/* The café of the thirties: salmon plaster, a canopy that runs round the corner, narrow rails */
const SALMON = 0xc99f7f, salmon = '#c99f7f', IRON = 0x3b3430;
const blind = (g, w, h) => { ground(g, w, h, '#e9e5de'); (g.fillStyle = '#7d5147'), g.fillRect(w * 0.08, h * 0.04, w * 0.84, h * 0.46); (g.fillStyle = '#6a433b'); for (let y = h * 0.05; y < h * 0.5; y += 5) g.fillRect(w * 0.08, y, w * 0.84, 2); (g.fillStyle = '#39475e'), g.fillRect(w * 0.08, h * 0.5, w * 0.84, h * 0.48), (g.fillStyle = '#ece8e1'), g.fillRect(w * 0.46, h * 0.5, w * 0.08, h * 0.5), g.fillRect(0, h * 0.8, w, h * 0.03); };
const deco = (g, w, h) => { ground(g, w, h, '#d6d1c8'); (g.fillStyle = '#26302d'), g.fillRect(w * 0.06, 0, w * 0.88, h); const r = dice(6); for (let y = 0; y < 14; y++) for (let x = 0; x < 6; x++) if (r() > 0.5 && y > 2) (g.fillStyle = '#7f918b'), g.fillRect(w * (0.12 + x * 0.13), h * (0.05 + y * 0.067), w * 0.1, h * 0.05); (g.strokeStyle = '#7f918b'), (g.lineWidth = 3); for (const x of [0.28, 0.5, 0.72]) g.beginPath(), g.arc(w * x, h * 0.13, w * 0.09, Math.PI, 0), g.stroke(); (g.fillStyle = '#121816'), g.fillRect(w * 0.49, h * 0.18, 3, h); };
const unit = (g, w, h) => { ground(g, w, h, '#dedcd6'); for (const y of [0.27, 0.73]) (g.fillStyle = '#34363a'), g.beginPath(), g.arc(w * 0.42, h * y, w * 0.32, 0, 7), g.fill(), (g.strokeStyle = '#8c8f92'), (g.lineWidth = 2), g.beginPath(), g.arc(w * 0.42, h * y, w * 0.18, 0, 7), g.stroke(); };
const cafe = {
  name: 'tsaldari-salaminos-cafe', at: AT, seed: 12730, levels: 2, gf: 4.6, fh: 3.3, back: 0, first: 9, paint: SALMON, worn: 0.3,
  ring: [[-22.5, -31.3, 1], [-8.5, -7.5, 1], [-17.8, -2, 0], [-31.8, -25.9, 0]],
  frames: { S: { wall: 1 }, E: { wall: 0 } },
  storeys: { 1: [[10.8, 'blind']], 0: [[27.61, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.6, 0, SALMON], ['E', 0, null, -0.8, 4.6, 0, SALMON]],
  panes: [
    ...[[1.4, 2.8], [4, 7], [7.8, 9], [9.4, 10.4]].flatMap(([a, z]) => [['S', a, z, 0.1, 2.3, 0.04, BIG, CAFE], ['S', a, z, 2.85, 3.85, 0.04, BIG, CAFE]]), ...[[0.7, 1.5], [2.1, 4.9], [6.3, 9.8], [11, 13.6]].flatMap(([a, z]) => [['E', a, z, 0.1, 2.4, 0.04, BIG, CAFE], ['E', a, z, 2.95, 3.85, 0.04, BIG, CAFE]]), ['E', 22, 27, 3.45, 4.35, 0.04, BIG, OFFICE, 1],
  ],
  boxes: [['S', 3.3, 7.1, 4.6, 8.35, 0, 0.3, SALMON], ['S', 3.25, 7.15, 8.35, 8.43, -0.6, 0.34, 0xb58a6c], ['S', 0, 10.8, 7.86, 7.96, -0.1, 0.08, 0xb58a6c], ['E', 0, 27.61, 7.86, 7.96, -0.1, 0.08, 0xb58a6c],
    ['E', 14, 20.6, 3.45, 3.65, 0, 1.5, 0x8f7462], ...[15, 16.75, 17.35, 19.1].map((u) => ['E', u, u + 0.35, -0.4, 3.45, 0, 0.25, 0xd6d1c8]), ['E', 20.6, 27.61, 4.5, 4.75, 0, 1.3, 0xb58a6c], ...[14.3, 15.4, 17.4, 19.5].map((u) => ['E', u, u + 0.9, 3.65, 4.95, 0.5, 0.95, 0xdedcd6])],
  rounds: [['S', 10.4, -0.4, 0.62, 4.75, 7.86, SALMON, 0, 60]],
  rails: [['S', 0.1, 10.8, 4.75, 0.85, 1.2, 'bars', IRON], ['E', 0, 9.5, 4.75, 0.85, 1.2, 'bars', IRON], ['S', 3.4, 7, 8.43, 0.7, 0.2, 'bars', IRON], ['S', 0.1, 3.2, 7.96, 0.7, -0.05, 'bars', IRON], ['S', 7.2, 10.7, 7.96, 0.7, -0.05, 'bars', IRON], ['E', 0.1, 9.5, 7.96, 0.7, -0.05, 'bars', IRON], ['E', 20.7, 27.5, 4.75, 0.8, 1.2, 'bars', IRON], ['S', -1.4, 4, -0.1, 0.95, 3.1, 'bars', KERB]],
  // no kind of their own for the two olives before the café and the two evergreens at its corner, green in January too: the round evergreen comes nearest
  street: [['clear', 'S', 2.2, 3.2, 2, 'tree'], ['plane', 'S', -0.8, 2.6, 1], ['orange', 'S', 7.1, 2.6, 1.1], ['orange', 'S', 9.7, 2.6, 0.9], ['orange', 'E', -0.9, 2.6, 1.5], ['orange', 'E', -0.8, 5.8, 1.6], ['mulberry', 'E', 10, 4, 1.1]],
  sweeps: [{ path: [['S', 0], ['S'], ['E', 9.6]], col: 0xb98d6e, profile: [[0, 4.35], [1.1, 4.42], [1.32, 4.5], [1.32, 4.72], [0, 4.76]] }],
  boards: [['S', 1.7, 2.85, 4.78, 6.75, 0.03, 'blind'], ['S', 4.6, 5.8, 4.78, 7, 0.33, 'blind'], ['S', 9.1, 9.9, 4.78, 6.75, 0.03, 'blind'], ...[1.8, 5.4, 8.2].map((u) => ['E', u, u + 1.3, 4.78, 6.75, 0.03, 'blind']), ...[11.6, 14.6, 17.6, 21.6, 25].map((u) => ['E', u, u + 1.4, 5.3, 6.9, 0.03, 'blind']),
    ['E', 15.4, 16.7, 0, 3.4, 0.05, 'deco'], ['E', 17.75, 19.05, 0, 3.4, 0.05, 'deco'], ['E', 21.9, 27.1, 0, 2.6, 0.05, 'garage'], ['E', 21.9, 27.1, 2.65, 3.35, 0.03, 'faded'], ...[14.3, 15.4, 17.4, 19.5].map((u) => ['E', u, u + 0.9, 3.65, 4.95, 0.97, 'unit'])],
  pictures: { blind: [80, 140, blind], deco: [110, 280, deco], unit: [70, 100, unit], garage: [260, 130, (g, w, h) => { ground(g, w, h, '#77766e'); (g.fillStyle = '#5f5e57'); for (let y = 0; y < h; y += 5) g.fillRect(0, y, w, 2); (g.fillStyle = '#4b4a44'), g.fillRect(w * 0.49, 0, 5, h); }],
    faded: [300, 40, (g, w, h) => { ground(g, w, h, salmon), says(g, 'ΕΡΓΟΣΤΑΣΙΑ', w * 0.5, h * 0.55, w * 0.86, 'fat', h * 0.8, '#d8b79b'); }] },
  glows: [['S', 5.5, 1.6, 3.6, 2.4, 1.7, 1], ['E', 6, 1.6, 3.4, 2.2, 1.6, 0.9]],
};

/* The seller of motorcycles: a grey box on black pillars, its shop three metres behind them */
const CEMENT = 0xc3c1bd, SMOKE = 0x3b3937;
const row = (g, w, h) => { ground(g, w, h, '#d9d7d2'); says(g, 'ΠΑΠΑΛΕΞΑΝΔΡΑΚΗΣ', w * 0.62, h * 0.55, w * 0.44, 'plain', h * 0.6, '#3b3d42'); [['#23a7b4', 0], ['#7a1f24', 0.085], ['#17181a', 0.17], ['#c02a30', 0.255]].forEach(([c, x]) => { (g.fillStyle = c), g.fillRect(w * x, 0, w * 0.078, h), (g.fillStyle = 'rgba(255,255,255,.85)'), g.beginPath(), g.arc(w * (x + 0.039), h * 0.42, h * 0.19, 0, 7), g.fill(), g.fillRect(w * (x + 0.014), h * 0.74, w * 0.05, h * 0.09); }); };
const bikes = (g, w, h) => {
  const r = dice(33), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2a2c30'), f.addColorStop(1, '#55504b'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#eef0ea'); for (let x = 10; x < w; x += 50) g.fillRect(x, h * 0.08, 28, 3);
  for (let x = 14; x < w - 34; x += 42 + 8 * r()) { const y = h * 0.88, c = ['#c93a30', '#d8d6cf', '#1c1d20', '#79a7a0', '#b7b9bd'][Math.floor(5 * r())]; (g.fillStyle = '#111'); for (const d of [0, 32]) g.beginPath(), g.arc(x + d, y, 9, 0, 7), g.fill(); (g.fillStyle = c), g.beginPath(), g.ellipse(x + 4, y - 14, 12, 9, 0, 0, 7), g.fill(), g.beginPath(), g.moveTo(x + 24, y - 6), g.lineTo(x + 30, y - 38), g.lineTo(x + 37, y - 36), g.lineTo(x + 36, y - 4), g.lineTo(x + 6, y - 2), g.fill(), (g.fillStyle = '#161514'), g.fillRect(x - 6, y - 26, 21, 5); }
  (g.fillStyle = '#17181a'); for (let k = 0; k <= 3; k++) g.fillRect((w * k) / 3 - 3, 0, 6, h);
};
const dealer = {
  name: 'tsaldari-salaminos-dealer', at: AT, seed: 12205, levels: 2, gf: 5.1, fh: 4.1, back: 0, first: 9, paint: CEMENT, worn: 0.25,
  ring: [[9.2, -18.2, 1], [1, -13.4, 1], [-1.6, -17.7, 2], [-4.1, -16.2, 2], [-8.5, -23.6, 2], [2.2, -29.9, 0]],
  frames: { S: { wall: 0 }, W: { wall: 1 }, b: { wall: 0, from: [1.5, -3], to: [9.5, -3] }, l: { wall: 0, from: [1.5, 0], to: [1.5, -3] }, r: { wall: 0, from: [9.5, -3], to: [9.5, 0] } },
  storeys: { 0: [[9.5, 'blind']], 1: [[5.02, 'blind']] },
  plain: [['S', 0, 1.5, -0.8, 5.1, 0, 0x6a6764], ['S', 1.5, null, 4.9, 5.1, 0, CEMENT], ['W', 0, null, -0.8, 5.1, 0, CEMENT], ['b', 0, null, -0.4, 4.95, 0, SMOKE], ['l', 0, null, -0.4, 4.95, 0, 0x57534f], ['r', 0, null, -0.4, 4.95, 0, 0x57534f]],
  panes: [['S', 2.2, 5, 6.6, 8.1, 0.04, BIG, OFFICE], ['S', 6, 8.9, 6.6, 8.1, 0.04, BIG, OFFICE], ['S', 0.15, 1.35, 6.4, 7.7, 0.04, BIG, OFFICE], ['S', 0.15, 1.35, 0.2, 2.6, 0.04, BIG, SMALL], ['b', 1.6, 3.4, 3.7, 4.7, 0.04, BIG, OFFICE], ['b', 4.6, 6.6, 3.7, 4.7, 0.04, BIG, OFFICE]],
  boxes: [['S', 1.5, 2.2, -0.8, 4.95, -0.7, 0.02, 0x4a4643], ['S', 5.15, 5.75, -0.8, 4.95, -0.6, 0.02, 0x4a4643], ['S', 8.6, 9.48, -0.8, 4.95, -0.7, 0.02, 0x4a4643], ['S', 5.3, 5.5, 5.1, 9.2, 0, 0.12, 0xb4b2ae], ['S', 1.5, 9.5, 9.1, 9.3, -0.1, 0.1, 0xd0cec9], ['S', 1.5, 9.5, 4.9, 5.25, 0, 0.06, 0xa9a7a3], ['S', 0, 1.5, 2.85, 3.55, 0, 0.2, 0x23a7b4]],
  rails: [['S', -0.4, 9.5, -0.1, 0.95, 3.2, 'bars', KERB]], street: [['clear', 'S', 4.2, 4, 2, 'tree']],
  floors: [['S', [[1.5, 0], [9.5, 0], [9.5, -3.05], [1.5, -3.05]], 4.92, false, 0x77736e]],
  boards: [['b', 0.1, 7.9, 2.75, 3.5, 0.08, 'row', 0.35], ['b', 0.15, 4.4, 0.1, 2.7, 0.05, 'bikes', 0.35], ['b', 4.7, 7.8, 0.1, 2.7, 0.05, 'bikes', 0.35], ['S', 1.55, 2.15, 0.3, 2.3, 0.035, 'tag'], ['S', 8.75, 9.35, 0.3, 2.3, 0.035, 'tag']],
  pictures: { row: [560, 54, row], bikes: [300, 180, bikes], tag: [50, 170, (g, w, h) => { ground(g, w, h, '#4a4643'), scrawl(g, w * 0.15, h * 0.2, w * 0.7, h * 0.14, '#b9b5ae', 8), scrawl(g, w * 0.15, h * 0.55, w * 0.7, h * 0.14, '#a4a09a', 15); }] },
  glows: [['S', 3.5, -1.2, 3.2, 2.2, 2.1, 1.9], ['S', 7.4, -1.2, 3.2, 2.2, 2.1, 1.9]],
};

/* The white hall behind it, with a glass canopy on steel arms, blue curtains and a wall that everybody has sprayed on */
const drapes = (g, w, h) => { ground(g, w, h, '#1d2a33'); for (const [a, z] of [[0.02, 0.34], [0.46, 0.62], [0.72, 0.97]]) for (let x = w * a; x < w * z; x += 7) (g.fillStyle = ['#2f86a6', '#3b9ab9', '#256f8c'][Math.round(x) % 3]), g.fillRect(x, 0, 7, h); (g.fillStyle = '#d3d5d2'); for (const x of [0, 0.4, 0.68, 0.99]) g.fillRect(w * x, 0, 4, h); };
const hall = {
  name: 'tsaldari-salaminos-hall', at: AT, seed: 12206, levels: 2, gf: 4.6, fh: 3.2, back: 0, first: 9, paint: 0xe8e5dd,
  ring: [[17.1, -25.6, 1], [8, -20.2, 0], [-0.5, -34.4, 0], [8.6, -39.8, 0]],
  frames: { S: { wall: 0 } },
  storeys: { 0: [[10.58, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.6, 0, 0xcfccc4]], panes: [],
  boxes: [['S', 0, 10.58, 4.45, 4.6, 0, 1.9, 0x8e8c86], ['S', 0, 10.58, 4.85, 4.93, 1.8, 1.9, 0xc9cbc8], ['S', 0, 10.58, 7.7, 7.95, -0.1, 0.15, 0xf2f0ea], ...[1.6, 5.1, 8.6].flatMap((u) => [['S', u, u + 0.1, 4.6, 6.7, 0, 0.12, 0xd8d8d4], ['S', u, u + 0.08, 5.9, 5.98, 0, 1, 0xd8d8d4], ['S', u, u + 0.08, 5.2, 5.28, 0.9, 1.9, 0xd8d8d4]]), ['S', 0.1, 2.9, -0.3, 2.3, 0.02, 0.7, 0x7d5f3f]],
  boards: [['S', 1, 10, 5.05, 6.3, 0.04, 'drapes', 0.12], ['S', 3, 10.3, 2.05, 4.3, 0.04, 'drapes', 0.12], ['S', 3, 10.4, 0, 2.05, 0.05, 'wall'], ['S', 0.15, 2.85, 0, 2.2, 0.73, 'hut']],
  pictures: { drapes: [440, 120, drapes], wall: [440, 122, (g, w, h) => { ground(g, w, h, '#a49d95'); blocks(g, w * 0.03, h * 0.38, w * 0.4, h * 0.46, '#e6e1dc', '#a6303a', '#d9a3a3', 82), blocks(g, w * 0.52, h * 0.42, w * 0.2, h * 0.42, '#d9d6d0', '#2d2c30', '#8f9a94', 95), scrawl(g, w * 0.1, h * 0.08, w * 0.6, h * 0.18, '#c9cf3f', 7), scrawl(g, w * 0.78, h * 0.4, w * 0.18, h * 0.35, '#2f9a5a', 11); }],
    hut: [170, 138, (g, w, h) => { ground(g, w, h, '#8a6843'); (g.fillStyle = '#4b4640'), g.fillRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84), blocks(g, w * 0.12, h * 0.5, w * 0.76, h * 0.34, '#e4e2de', '#242326', '#7d7a75', 61), scrawl(g, w * 0.15, h * 0.16, w * 0.6, h * 0.16, '#d6d2ca', 23); }] },
};

/* The offices with rows of windows; below them one that mends motorcycles */
const LIME = 0xdedbd4;
const redWall = (g, w, h) => { ground(g, w, h, '#8f2a30'); (g.fillStyle = '#d5cfca'); for (let y = 0; y < 5; y++) for (let x = 0; x < 9; x++) if ((x + y) % 2) g.fillRect(w * (0.55 + x * 0.05), h * (0.3 + y * 0.09), w * 0.05, h * 0.09); (g.strokeStyle = '#d5cfca'), (g.lineWidth = 5), g.beginPath(), g.ellipse(w * 0.3, h * 0.62, w * 0.18, h * 0.2, -0.2, 0, 7), g.stroke(); scrawl(g, w * 0.18, h * 0.54, w * 0.24, h * 0.16, '#e7e2dc', 41); (g.fillStyle = 'rgba(0,0,0,.25)'); for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 2); };
const offices = {
  name: 'tsaldari-salaminos-offices', at: AT, seed: 12728, levels: 5, gf: 4.9, fh: 2.8, back: 0, first: 9, paint: LIME, worn: 0.25,
  ring: [[-37.8, -10.3, 2], [-26.5, -16.9, 0], [-17.8, -2, 1], [-29.1, 4.6, 0]],
  frames: { S: { wall: 2 }, E: { wall: 1 } },
  storeys: { 2: [[13.09, 'blind']], 1: [[17.25, 'blind', { tint: 0xa8927b }]] },
  plain: [['S', 0, null, 4.5, 4.9, 0, LIME], ['S', 0, null, -0.8, 4.5, -0.6, 0x7d3d3d]],
  panes: [0, 1, 2, 3].flatMap((k) => [[0.5, 4.3], [4.8, 8.6], [9.1, 12.7]].map(([a, z]) => ['S', a, z, 5.7 + 2.8 * k, 7.3 + 2.8 * k, 0.04, BIG, OFFICE, 1, 1 + k])),
  boxes: [...[[0, 0.45, 0xa8646c], [4.2, 4.75, 0xa8646c], [8.55, 9.05, LIME], [12.55, 13.09, LIME]].map(([a, z, c]) => ['S', a, z, -0.8, 4.5, -0.6, 0.02, c]), ...[4.35, 8.65].map((u) => ['S', u, u + 0.4, 4.9, 16, 0, 0.1, 0xece9e3]), ...[0, 1, 2, 3].flatMap((k) => [['S', 0.4, 12.75, 5.58 + 2.8 * k, 5.7 + 2.8 * k, 0, 0.12, 0xece9e3], ...[1.75, 3.05, 6.05, 7.35, 10.3, 11.5].map((u) => ['S', u, u + 0.06, 5.7 + 2.8 * k, 7.3 + 2.8 * k, 0.04, 0.09, 0xf0eee9])]), ['S', 0, 13.09, 15.9, 16.2, -0.1, 0.2, 0xece9e3], ['S', 0.45, 4.2, 2.85, 4.5, -0.6, 0.05, 0xd9d0be], ['S', 9.05, 12.55, 2.85, 4.5, -0.6, 0.05, 0xc9b598], ['S', 4.75, 8.55, 2.6, 3.15, -0.6, -0.4, 0xa4262e]],
  rails: [['S', 0.1, 13, 16.2, 0.8, 0, 'bars', 0x55534f]], hedges: [],
  boards: [['S', 0.47, 4.18, 2.87, 4.48, 0.07, 'mend', 0.15], ['S', 9.07, 12.53, 2.87, 4.48, 0.07, 'script', 0.15], ['S', 4.77, 8.53, 2.62, 3.13, -0.38, 'honda', 0.25], ['S', 4.77, 8.53, 0, 2.55, -0.56, 'red'], ['S', 0.47, 4.18, 0, 2.8, -0.56, 'shutter'], ['S', 9.07, 12.53, 0, 2.8, -0.56, 'dark', 0.12]],
  pictures: { mend: [300, 130, (g, w, h) => { ground(g, w, h, '#d9d0be'); (g.strokeStyle = '#b3352f'), (g.lineWidth = 4), g.beginPath(), g.ellipse(w * 0.5, h * 0.3, w * 0.2, h * 0.22, 0, 0, 7), g.stroke(), scrawl(g, w * 0.35, h * 0.2, w * 0.3, h * 0.2, '#b3352f', 14), (g.fillStyle = '#b3352f'), g.beginPath(), g.moveTo(w * 0.44, h * 0.74), g.lineTo(w * 0.57, h * 0.56), g.lineTo(w * 0.55, h * 0.76), g.fill(), says(g, 'HONDA', w * 0.5, h * 0.88, w * 0.2, 'slab', h * 0.16, '#b3352f'), says(g, 'ΑΝΤΑΛΛΑΚΤΙΚΑ', w * 0.2, h * 0.68, w * 0.3, 'plain', h * 0.1, '#4a4440'), says(g, 'ΑΞΕΣΟΥΑΡ', w * 0.2, h * 0.8, w * 0.3, 'plain', h * 0.1, '#4a4440'); }],
    script: [260, 120, (g, w, h) => { ground(g, w, h, '#c9b598'), scrawl(g, w * 0.15, h * 0.22, w * 0.6, h * 0.26, '#4b3a30', 36), scrawl(g, w * 0.3, h * 0.58, w * 0.55, h * 0.24, '#4b3a30', 52); }], honda: [260, 36, (g, w, h) => { ground(g, w, h, '#a4262e'), says(g, 'HONDA', w * 0.32, h * 0.55, w * 0.42, 'slab', h * 0.8, '#efe9e4'); }],
    red: [260, 170, redWall], shutter: [230, 170, (g, w, h) => { ground(g, w, h, '#4a4745'); (g.fillStyle = '#383634'); for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 2); blocks(g, w * 0.1, h * 0.45, w * 0.8, h * 0.4, '#cfc65a', '#1f1f22', '#7d7a62', 27); }], dark: [200, 160, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#4d5557'), f.addColorStop(1, '#232628'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#c7b79a'); for (const [x, y, a, b] of [[0.1, 0.6, 0.2, 0.3], [0.4, 0.5, 0.14, 0.4], [0.64, 0.66, 0.26, 0.24]]) g.fillRect(w * x, h * y, w * a, h * b); (g.fillStyle = '#1a1b1c'), g.fillRect(w * 0.33, 0, 5, h), g.fillRect(w * 0.6, 0, 5, h); }] },
  glows: [['S', 10.8, 1.2, 2.6, 1.6, 1.4, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '12_25': { 1559: mansion, 32164: school, 12730: cafe, 12205: dealer, 12206: hall, 12728: offices } };
