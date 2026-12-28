// Χαλκοκονδύλη with Πατησίων, measured on panoramas of 2022 to 2025 (Mapillary 6538264666193586, 1701175720338611, 688407176429025, 638356251547412, 838011281014911, 753371472316374,
// 847497868260861, 472643988251454, 1665562127752034, 1845775972745330, 1508038730301512, 1195015902054414, 4100831600227920). Shops as they were in December 2025; the banners of the schools are of 2023.
// The trunks are crossed or measured on 472643988251454, 6538264666193586 and 638356251547412 only: 1665562127752034 and 847497868260861 are stored some 13 m from where they were taken.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [-433, -1160];
/** One more layer of the wall shader: a band of office windows. */
const BAND = 6;
const range = (n) => Array.from({ length: n }, (_, k) => k);
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scribble = (g, x, y, k, ink, seed) => {
  const r = dice(seed); g.strokeStyle = ink, g.lineWidth = 0.08 * k, g.lineCap = g.lineJoin = 'round', g.beginPath(), g.moveTo(x, y);
  for (let i = 0; i < 7; i++) g.quadraticCurveTo(x + k * (0.2 * i + 0.3 * r()), y + k * (0.8 * r() - 0.6), x + k * 0.24 * (i + 1), y + k * (0.5 * r() - 0.25)); g.stroke();
};
const shutter = (col, slat, ink, seed) => (g, w, h) => { ground(g, w, h, col); for (let y = 0; y < h; y += 7) (g.fillStyle = slat), g.fillRect(0, y, w, 2); if (ink) scribble(g, w * 0.1, h * 0.72, h * 0.62, ink, seed), scribble(g, w * 0.16, h * 0.66, h * 0.5, '#d9d6cc', seed + 9); };
/** Lines that nobody has to read. */
const lines = (g, x, y, w, n, step, col, seed = 3) => { const r = dice(seed); g.fillStyle = col; for (let k = 0; k < n; k++) g.fillRect(x, y + k * step, w * (0.55 + 0.45 * r()), Math.max(2, step * 0.3)); };
/** Goods in small packs on hooks and shelves. */
const packs = (back, cols, rows, seed) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, back);
  for (let y = 0; y < rows; y++) { const t = h / rows; for (let x = 4; x < w - 8;) { const q = 8 + 10 * r(); (g.fillStyle = cols[Math.floor(cols.length * r())]), g.fillRect(x, y * t + t * 0.2, q, t * 0.62), (g.fillStyle = 'rgba(20,24,30,.5)'), g.fillRect(x + 2, y * t + t * 0.4, q - 4, t * 0.22), (x += q + 3); } (g.fillStyle = '#dfe6e8'), g.fillRect(0, y * t + t * 0.88, w, 2); }
};
const coolers = (list) => list.map(([f, u, y]) => [f, u, u + 0.8, y, y + 0.55, 0.12, 0.45, 0xd9d8d2]);
const STAR = ['#2f6fb7', '#e0372c', '#f0a21f', '#3a9b46', '#7b3f98'];
/** The dancing star of the lottery. */
const opap = (g, x, y, q) => range(5).forEach((k) => { const t = -Math.PI / 2 + (k * 2 * Math.PI) / 5; for (const [d, s] of [[0.32, 0.2], [0.66, 0.16], [0.95, 0.12]]) (g.fillStyle = STAR[(k + Math.round(d * 3)) % 5]), g.beginPath(), g.arc(x + Math.cos(t) * q * d, y + Math.sin(t) * q * d, q * s, 0, 7), g.fill(); });

// The Melia: a round corner and long rows of golden glass
const CREAM = 0xddd5c8, G1 = 5.8, F1 = 3.2, N1 = 8, TOP1 = G1 + N1 * F1, curve = ['c6', 'c5', 'c4', 'c3', 'c2', 'c1'], BAY1 = 3.3;
const ROUND = [[24.3, -5.8], [19, -7.1], [15.6, -9.3], [12.8, -12.5], [11.6, -16.6], [11.8, -20.8], [12.7, -25.4]], C1 = range(6).map((k) => Math.hypot(ROUND[k + 1][0] - ROUND[k][0], ROUND[k + 1][1] - ROUND[k][1])).reverse();
/** All floors of one bay in one picture: what does not belong to the glass lies behind the bands. */
const golden = (seed) => (g, w, h) => {
  const r = dice(seed), t = h / N1; ground(g, w, h, '#4a3a22');
  for (let k = 0; k < N1; k++) for (let c = 0; c < 3; c++) for (const [a, z] of [[0.05, 0.3], [0.34, 0.76]]) {
    const x = (w * c) / 3 + 2, f = g.createLinearGradient(0, k * t + a * t, 0, k * t + z * t), hot = r(); f.addColorStop(0, hot > 0.4 ? '#eaa93a' : '#c17e22'), f.addColorStop(1, hot > 0.7 ? '#f3c560' : '#a8671b'); (g.fillStyle = f), g.fillRect(x, k * t + a * t, w / 3 - 4, (z - a) * t);
    if (r() > 0.6) (g.fillStyle = 'rgba(70,40,10,.35)'), g.fillRect(x + 3, k * t + a * t + 4, w / 6, (z - a) * t - 6);
  }
};
const orange = (big) => (g, w, h) => {
  ground(g, w, h, '#ee6d1f'); (g.fillStyle = '#c9561a'), g.fillRect(0, h * 0.93, w, h * 0.07);
  if (big) says(g, 'MELIÃ', w / 2, h * 0.42, w * 0.6, 'thin', h * 0.36, '#4a2413'), says(g, 'ATHENS', w / 2, h * 0.72, w * 0.36, 'thin', h * 0.16, '#4a2413');
  else says(g, 'Café Mondo', w / 2, h * 0.46, w * 0.72, 'lady', h * 0.36, '#4a2413', 500), lines(g, w * 0.3, h * 0.72, w * 0.4, 1, 14, '#6a3417');
};
const melia = {
  name: 'chalkokondyli-patision melia', at: AT, seed: 4895, levels: 9, gf: G1, fh: F1, back: 0, first: 9, style: 5, paint: CREAM,
  ring: [[55.6, -0.2, 1], ...ROUND.slice(0, 6).map((p) => [...p, 1]), [12.7, -25.4, 0], [26, -22.8, 2], [25.2, -18.8, 2], [29.6, -17.9, 2], [30.4, -21.9, 0], [44.2, -19.1, 2], [43.3, -14.5, 2], [57.9, -11.5, 0]],
  frames: { S: { wall: 0 }, ...Object.fromEntries(range(6).map((k) => [`c${k + 1}`, { wall: k + 1 }])) },
  storeys: { 0: [[31.797, 'blind']], ...Object.fromEntries(range(6).map((k) => [k + 1, [[C1[5 - k], 'blind']]])) },
  plain: [['S', 0, null, -0.8, G1, 0, 0x4a4640], ...curve.map((c) => [c, 0, null, -0.8, G1, 0, 0x4a4640])],
  panes: [...range(9).filter((k) => k !== 2).map((k) => ['S', 1.05 + k * BAY1, 3.35 + k * BAY1, 0.2, 4.4, 0.04, BIG, k < 2 ? CAFE : OFFICE, 2]), ['S', 7.7, 9.9, 0, 3.6, 0.04, DOOR], ...curve.map((c, k) => [c, 0.7, C1[k] - 0.7, 0.2, 3.5, 0.04, BIG, CAFE, 2])],
  boxes: [
    // the pillars of the ground floor
    ...range(10).map((k) => ['S', 0.1 + k * BAY1, 1 + k * BAY1, -0.7, 5, 0, 0.45, CREAM]), ...curve.map((c, k) => [c, k ? 0 : 0.1, 0.62, -0.7, 5, 0, 0.4, CREAM]), ...curve.map((c, k) => [c, C1[k] - 0.62, C1[k], -0.7, 5, 0, 0.4, CREAM]),
    // the deep grid along the street: fins, slabs and breasts
    ...range(10).map((k) => ['S', 0.35 + k * BAY1, 0.65 + k * BAY1, 6.2, TOP1, 0, 0.8, 0xe9e3d8]), ...range(N1).flatMap((k) => [['S', 0.35, 30.35, G1 - 0.1 + k * F1, G1 + 0.14 + k * F1, 0, 0.84, 0xe9e3d8], ['S', 0.65, 30.05, G1 + 0.14 + k * F1, G1 + 0.8 + k * F1, 0, 0.12, CREAM]]), ['S', 30.35, 31.75, G1, TOP1, 0, 0.5, CREAM],
    ...curve.flatMap((c, k) => [[c, 0, 0.18, 6.2, TOP1, 0, 0.42, 0xe9e3d8], [c, 0.18, 0.95, 6.2, TOP1, 0, 0.12, CREAM], [c, C1[k] - 0.95, C1[k] - 0.02, 6.2, TOP1, 0, 0.12, CREAM]]),
    ['S', 6.9, 10.7, 3.9, 4.9, 0, 1.4, 0xb9b2a6],
  ],
  sweeps: [
    { path: [['c6', 0], ...curve.map((c) => [c]), ['S', 31.75]], col: CREAM, profile: [[0, 4.9], [0.85, 4.95], [0.85, 6.4], [0, 6.44]] },
    ...range(N1 - 1).map((k) => ({ path: [['c6', 0], ...curve.map((c) => [c])], col: 0xe9e3d8, profile: [[0, G1 + 3.1 + k * F1], [0.5, G1 + 3.1 + k * F1], [0.5, G1 + 3.36 + k * F1], [0.14, G1 + 3.4 + k * F1], [0.14, G1 + 4 + k * F1], [0, G1 + 4 + k * F1]] })),
    { path: [['c6', 0], ...curve.map((c) => [c]), ['S', 31.75]], col: 0xe9e3d8, profile: [[0, TOP1 - 0.35], [1.1, TOP1], [1.1, TOP1 + 0.3], [0, TOP1 + 0.35]] },
  ],
  boards: [
    ...range(9).map((k) => ['S', 0.65 + k * BAY1, 0.35 + (k + 1) * BAY1, G1, TOP1, 0.05, k % 2 ? 'gold' : 'amber', 0.1]), ...curve.map((c, k) => [c, 0.9, C1[k] - 0.9, G1, TOP1, 0.05, k % 2 ? 'amber' : 'gold', 0.1]),
    ...curve.map((c, k) => [c, 0.63, C1[k] - 0.63, 3.4, 4.88, 0.5, k % 2 ? 'mondo' : 'orange', 0.25, 0.25]), ['S', 6.95, 10.65, 4.1, 4.75, 1.43, 'door', 0.4],
    ...[[6.6, 'eu'], [7.2, 'es'], [10.9, 'gr']].map(([u, p]) => ['S', u - 0.05, u + 0.5, 2.7, 3.8, 1.5, p]), ['c3', 0.4, 3.8, TOP1 + 0.36, TOP1 + 1.3, 0.9, 'roof', 0.5],
  ],
  pictures: {
    gold: [75, 600, golden(7)], amber: [75, 600, golden(23)], orange: [250, 123, orange(true)], mondo: [250, 123, orange(false)], door: plate(330, 58, '#8f897f', [['MELIÃ ATHENS', 0.54, 'thin', 40, '#fbfaf5']]), roof: plate(330, 92, '#cfc7ba', [['MELIÃ', 0.54, 'thin', 78, '#54565a']]),
    eu: [30, 60, (g, w, h) => { ground(g, w, h, '#1f3f9a'); (g.fillStyle = '#f3cf2e'), range(8).forEach((k) => g.fillRect(w / 2 + Math.cos(k * 0.785) * 8 - 1, h / 2 + Math.sin(k * 0.785) * 12 - 1, 3, 3)); }],
    es: [30, 60, (g, w, h) => { ground(g, w, h, '#c22a2a'), (g.fillStyle = '#f0c02c'), g.fillRect(w * 0.27, 0, w * 0.46, h); }], gr: [30, 60, (g, w, h) => { ground(g, w, h, '#f2f4f6'); (g.fillStyle = '#2a5fb0'); for (let k = 0; k < 5; k++) g.fillRect(k * 7, 0, 3.6, h); }],
  },
  street: [['clear', 'c1', 0, 6, 3, 'tree'], ['clear', 'S', 5, 3, 6, 'tree'], ['clear', 'S', 15, 3, 7, 'tree'], ['clear', 'S', 26, 3, 7, 'tree'], ['clear', 'c2', 2, 3, 5, 'tree'], ['clear', 'c4', 2, 3, 5, 'tree'], ['clear', 'c6', 2, 3, 5, 'tree'], ['mulberry', 'c6', 9.1, 3, 1.05], ['mulberry', 'c6', -4.3, 3, 1.05]],
  glows: [['c4', 2, 1.4, 3.6, 2.6, 1.7, 0.9], ['c1', 2.5, 1.4, 3.6, 2.6, 1.7, 0.9], ['S', 8.8, 1.6, 3.4, 2.6, 2, 1.3]],
};

// The grey offices with the banners, on pillars; its corner is cut out
const PEARL = 0xc9c3b8, SAND = 0xb5a68e, G2 = 5.6, F2 = 2.95, up2 = range(8).map((k) => G2 + k * F2), TOP2 = G2 + 8 * F2, C2 = 4.7, E2 = 26.6;
const cols2 = range(9).map((k) => 4.6 + k * 2.42);
const neoptic = (g, w, h) => { ground(g, w, h, '#26282a'), says(g, 'neoptic', w * 0.4, h * 0.5, w * 0.6, 'round', h * 0.62, '#e9eae8'), lines(g, w * 0.74, h * 0.5, w * 0.2, 1, 12, '#8d9090'); };
const frames = (g, w, h) => { ground(g, w, h, '#1d2022'); const r = dice(31); for (let y = 0.1; y < 0.95; y += 0.14) { (g.fillStyle = '#e9efe9'), g.fillRect(w * 0.04, h * y, w * 0.92, 4); for (let x = w * 0.07; x < w * 0.92; x += 16) { g.strokeStyle = ['#8d9aa0', '#a5744c', '#d9dcd8'][Math.floor(3 * r())], g.lineWidth = 1.5; for (const d of [0, 6]) g.beginPath(), g.arc(x + d, h * y - 5, 2.6, 0, 7), g.stroke(); } } };
const banner = (words, col, mark) => (g, w, h) => { ground(g, w, h, '#dcd8d0'); says(g, words, w * (mark ? 0.72 : 0.6), h * 0.52, w * (mark ? 0.5 : 0.66), 'plain', h * 0.66, col); (g.strokeStyle = col), (g.lineWidth = h * 0.1), g.beginPath(), g.arc(w * (mark ? 0.42 : 0.2), h * 0.5, h * 0.24, 0, 7), g.stroke(); if (mark) lines(g, w * 0.03, h * 0.38, w * 0.34, 2, h * 0.22, '#5d6f9c'); };
const school = {
  name: 'chalkokondyli-patision offices', at: AT, seed: 5485, levels: 9, gf: G2, fh: F2, back: 0, first: 9, style: 5, paint: PEARL, worn: 0.3,
  ring: [[2.9, 21.9, 1], [4.7, 12.7, 1], [9.6, 13.6, 1], [10.3, 9.8, 1], [40.6, 15.6, 0], [38.4, 26.7, 2], [35.1, 26.1, 2], [34.8, 27.9, 2], [37.9, 28.5, 0], [36.1, 38, 2], [30.6, 36.9, 2], [31.1, 34.5, 2], [25.5, 33.4, 2], [26.8, 26.5, 2], [20.6, 25.3, 2], [21.2, 21.9, 2], [16.2, 20.9, 2], [15.6, 24.3, 0]],
  frames: { W: { wall: 0 }, K: { wall: 1 }, H: { wall: 2 }, N: { wall: 3 }, inN: { wall: 3, from: [0, -3.6], to: [32.3, -3.6] }, inW: { wall: 0, from: [-0.1, -3.45], to: [9.37, -3.45] }, east: { wall: 3, from: [0.05, 0], to: [0.05, -3.6] }, south: { wall: 0, from: [9.3, -3.45], to: [9.3, 0] } },
  storeys: { 0: [[9.374, 'blind']], 1: [[4.982, 'blind']], 2: [[3.864, 'blind']], 3: [[30.85, 'blind']] },
  plain: [['N', 0, null, C2, G2, 0, SAND], ['H', 0, null, C2, G2, 0, SAND], ['K', 0, null, C2, G2, 0, SAND], ['W', 0, null, C2, G2, 0, SAND], ['inN', 0, null, -0.5, C2, 0, 0x6b665e], ['inW', 0, null, -0.5, C2, 0, 0x5a5650], ['east', 0, null, -0.5, C2, 0, 0x8d8678], ['south', 0, null, -0.5, C2, 0, 0x8d8678]],
  panes: [
    ...up2.flatMap((y, k) => [...cols2.map((u) => ['N', u - 0.65, u + 0.65, y + 0.75, y + 2.45, 0.03, BIG, 0, 1, k + 1]), ...[2, 28.6].map((u) => ['N', u - 0.6, u + 0.6, y + 0.75, y + 2.45, 0.03, BIG, 0, 1, k + 1]), ['H', 1.3, 2.5, y + 0.75, y + 2.45, 0.03, BIG, 0, 1, k + 1], ['K', 1.7, 3.5, y + 0.75, y + 2.45, 0.03, BIG, 0, 1, k + 1], ...[1.2, 4, 6.6].map((u) => ['W', u, u + 1.6, y + 0.75, y + 2.45, 0.03, BIG, 0, 1, k + 1])]),
    ['inN', 22.6, 25.4, 0.2, 3, 0.04, BIG, SMALL, 2], ['inN', 14.6, 16, 0, 2.7, 0.04, DOOR], ['inW', 4.6, 7.4, 0.2, 3, 0.04, BIG, CLOTHES, 2],
  ],
  boxes: [
    ...[0, 4.4, 8.8, 13.2, 17.6, 22, 26.2].map((u) => ['N', u, u + 0.85, -0.7, C2, -0.85, -0.02, 0xcfc3ac]), ['N', 30, 30.85, -0.7, C2, -0.85, -0.02, 0xcfc3ac], ...[0, 4.3, 8.5].map((u) => ['W', u, u + 0.85, -0.7, C2, -0.85, -0.02, 0xcfc3ac]),
    ...['N', 'W'].flatMap((f) => (f === 'N' ? [0, 4.4, 8.8, 13.2, 17.6, 22, 26.2, 30] : [0, 4.3, 8.5]).map((u) => [f, u - 0.01, u + 0.87, -0.7, 2.3, -0.87, 0, 0xa8926f])),
    // a ledge for every second floor, and flat pillars between the windows
    ...[0, 2, 4, 6].map((k) => ['N', 3.6, E2 - 0.9, up2[k] + 0.25, up2[k] + 0.6, 0, 0.4, 0xd6d0c5]), ...[0, 2, 4, 6].flatMap((k) => [['K', 0.9, 4.98, up2[k] + 0.25, up2[k] + 0.6, 0, 0.3, 0xd6d0c5], ['W', 0, 9.3, up2[k] + 0.25, up2[k] + 0.6, 0, 0.3, 0xd6d0c5]]), ...range(10).map((k) => ['N', 3.1 + k * 2.42 + 0.02, 3.1 + k * 2.42 + 0.58, G2 + 0.6, TOP2 - 0.3, 0, 0.16, 0xd6d0c5]),
    ...['N', 'H', 'K', 'W'].map((f, i) => [f, 0, [30.85, 3.86, 4.98, 9.37][i], C2, C2 + 0.12, -0.02, 0.1, 0xcfc3ac]),
    ...coolers([[7.3, 0], [12.1, 0], [14.5, 0], [9.7, 1], [16.9, 1], [21.8, 1], [5, 2], [12.1, 2], [19.3, 2], [7.3, 3], [14.5, 3], [16.9, 3], [21.8, 3], [9.7, 4], [12.1, 4], [19.3, 5], [5, 5], [16.9, 5], [14.5, 6], [21.8, 6], [7.3, 6], [9.7, 7], [19.3, 7], [16.9, 7]].map(([u, k]) => ['N', u - 0.75, up2[k] + 0.68])), ...coolers([[1, 0], [1, 1], [1, 3], [1, 4], [3, 6]].map(([u, k]) => ['K', u, up2[k] + 0.68])), ...coolers([[3, 1], [5.6, 3], [3, 5], [5.6, 6], [8.2, 4]].map(([u, k]) => ['W', u, up2[k] + 0.68])),
  ],
  floors: [['N', [[0, 0], [30.85, 0], [32.3, -3.6], [0, -3.6]], C2, false, 0xb9b1a2], ['W', [[0, 0], [9.37, 0], [9.37, -3.45], [-0.1, -3.45]], C2, false, 0xb9b1a2]],
  sweeps: [{ path: [['N', 0.02], ['N'], ['H'], ['K'], ['W', 9.3]], col: 0xd0c8ba, profile: [[0, TOP2 - 0.3], [1.5, TOP2 + 0.05], [1.5, TOP2 + 0.28], [0, TOP2 + 0.34]] }],
  boards: [
    ['inN', 26.6, 31.6, 3.05, 3.95, 0.06, 'neoptic', 0.4], ['inN', 26.8, 31.4, 0.25, 3, 0.06, 'frames', 0.45], ['inW', 0.4, 4.2, 3.05, 3.95, 0.06, 'neoptic', 0.4], ['inW', 0.5, 4.1, 0.25, 3, 0.06, 'frames', 0.45], ['inW', 4.5, 7.5, 3.1, 3.8, 0.06, 'tazio', 0.4],
    ['inN', 22.2, 25.8, 3.15, 4.2, 0.08, 'opap', 0.6], ['inN', 18.9, 21.2, 2.7, 4.3, 0.12, 'light', 0.4], ['inN', 18.8, 21.4, 0, 2.65, 0.05, 'steel'], ['inN', 1, 4.8, 0, 3.6, 0.05, 'sprayed'], ['inN', 5.6, 9.2, 0, 3.6, 0.05, 'tagged'], ['inN', 10, 13.6, 0, 3.4, 0.05, 'sprayed'],
    ['N', 13.3, 25.6, 9.05, 9.75, 0.44, 'red'], ['N', 11, 25.6, 12.05, 12.65, 0.44, 'long'], ['K', 1, 4.95, up2[2] + 0.02, up2[2] + 0.72, 0.36, 'online'], ['W', 0.05, 5, up2[2] + 0.02, up2[2] + 0.72, 0.36, 'online'], ['W', 0.3, 5.6, up2[1] + 0.02, up2[1] + 0.62, 0.2, 'red'],
  ],
  pictures: {
    neoptic: [370, 67, neoptic], frames: [230, 140, frames], tazio: plate(270, 64, '#e9e4da', [['TaZio', 0.38, 'didot', 40, '#2a2a2c'], ['FOR MEN', 0.82, 'plain', 15, '#a5322c']]),
    opap: [340, 99, (g, w, h) => { ground(g, w, h, '#1c62b0'); const r = dice(4); for (let k = 0; k < 40; k++) (g.fillStyle = r() > 0.5 ? '#2f7cc8' : '#164f92'), g.fillRect(w * r(), h * r(), 16, 9); opap(g, w * 0.3, h * 0.5, h * 0.4), says(g, 'οπαπ', w * 0.62, h * 0.5, w * 0.44, 'round', h * 0.6, '#ffffff'); }],
    light: [210, 146, (g, w, h) => { ground(g, w, h, '#e8c21c'), says(g, 'LIGHT', w * 0.42, h * 0.56, w * 0.6, 'tight', h * 0.4, '#23211c'); lines(g, w * 0.14, h * 0.78, w * 0.6, 1, 16, '#4a4320'); (g.fillStyle = '#f6efdc'), g.beginPath(), g.ellipse(w * 0.8, h * 0.42, 9, 20, 0.2, 0, 7), g.fill(); }],
    steel: [110, 110, shutter('#5a554c', '#403c35')], sprayed: [210, 190, shutter('#4a4740', '#35332e', '#17181a', 41)], tagged: [190, 190, shutter('#3f3c37', '#2c2a26', '#b9a94a', 88)],
    red: [560, 38, banner('ΕΥΡΩΔΙΑΣΤΑΣΗ', '#c23b2c')], long: [660, 28, banner('ΕΥΡΩΔΙΑΣΤΑΣΗ', '#c23b2c', true)],
    online: [330, 48, (g, w, h) => { ground(g, w, h, '#2c4f9e'), (g.fillStyle = '#cc3a30'), g.fillRect(0, 0, w * 0.34, h), says(g, 'ONLINE', w * 0.17, h * 0.52, w * 0.28, 'plain', h * 0.5, '#fff'), lines(g, w * 0.39, h * 0.3, w * 0.55, 2, h * 0.3, '#e6ebf5'); }],
  },
  street: [['clear', 'N', 4, 3, 6, 'tree'], ['clear', 'N', 14, 3, 6, 'tree'], ['clear', 'N', 24, 3, 6, 'tree'], ['clear', 'W', 5, 3, 6, 'tree']],
  glows: [['inN', 29, 1.4, 3.4, 2.4, 2.3, 2.1], ['inN', 24, 1.4, 3.2, 1.7, 1.9, 2.6], ['inW', 5, 1.4, 3.2, 2.5, 2, 1.5]],
};

// The block of flats over the Mobile Corner
const BISCUIT = 0xc4ae98, SOFT = 0xd3c3b2, G3 = 8, F3 = 3.25, C3 = 4.6, up3 = range(5).map((k) => G3 + k * F3), TOP3 = G3 + 5 * F3, posts = [3.4, 7.4, 11.4, 15.3, 19.2, 23.15];
const mc = (g, w, h) => {
  ground(g, w, h, '#1c1e21'); const x = w * 0.5, y = h * 0.24, q = h * 0.17; g.lineWidth = q * 0.5, g.lineCap = 'butt', g.lineJoin = 'miter';
  (g.strokeStyle = '#4cb4dc'), g.beginPath(), g.moveTo(x - q * 1.9, y + q), g.lineTo(x - q * 1.75, y - q), g.lineTo(x - q * 0.9, y + q * 0.5), g.lineTo(x - q * 0.1, y - q), g.lineTo(x - q * 0.1, y + q), g.stroke();
  (g.strokeStyle = '#dfe3e6'), g.beginPath(), g.moveTo(x + q * 1.9, y - q * 0.8), g.lineTo(x + q * 0.7, y - q * 0.8), g.quadraticCurveTo(x + q * 0.2, y - q * 0.8, x + q * 0.2, y), g.quadraticCurveTo(x + q * 0.2, y + q * 0.8, x + q * 0.7, y + q * 0.8), g.lineTo(x + q * 1.9, y + q * 0.8), g.stroke();
  says(g, 'MOBILE CORNER', w / 2, h * 0.6, w * 0.88, 'tech', h * 0.19, '#7fd0ee'), (g.fillStyle = '#c9ced2'); for (let k = 0; k < 30; k++) g.fillRect(w * (0.08 + k * 0.028), h * 0.735, w * 0.018, 2);
  says(g, '• ΑΝΤΑΛΛΑΓΕΣ • ΠΩΛΗΣΕΙΣ • ΑΓΟΡΕΣ • ΑΞΕΣΟΥΑΡ', w / 2, h * 0.86, w * 0.88, 'plain', h * 0.1, '#eef0f1');
};
const dc = (g, w, h) => { ground(g, w, h, '#1f2123'); g.strokeStyle = '#3f9fc0', g.lineWidth = h * 0.05; g.beginPath(), g.moveTo(w * 0.4, h * 0.16), g.lineTo(w * 0.4, h * 0.44), g.quadraticCurveTo(w * 0.5, h * 0.44, w * 0.5, h * 0.3), g.quadraticCurveTo(w * 0.5, h * 0.16, w * 0.4, h * 0.16), g.stroke(), g.beginPath(), g.moveTo(w * 0.62, h * 0.2), g.quadraticCurveTo(w * 0.52, h * 0.14, w * 0.52, h * 0.3), g.quadraticCurveTo(w * 0.52, h * 0.46, w * 0.62, h * 0.41), g.stroke(); says(g, 'DATACORNER', w / 2, h * 0.62, w * 0.8, 'tech', h * 0.17, '#b9c4c8'), says(g, 'HIGH TECHNOLOGY', w / 2, h * 0.84, w * 0.7, 'plain', h * 0.1, '#a8b0b3'); };
/** The narrow board beside each shop window: words, and a picture under each. */
const strip = (g, w, h) => { ground(g, w, h, '#1c1e21'); says(g, 'MC', w / 2, h * 0.07, w * 0.7, 'fat', w * 0.42, '#7fd0ee'); ['BUY', 'SELL', 'SERVICES'].forEach((t, k) => { says(g, t, w / 2, h * (0.17 + k * 0.28), w * 0.86, 'plain', w * 0.24, '#eef0f1'); (g.fillStyle = ['#d9dde0', '#e4b64a', '#8fb7c9'][k]), g.fillRect(w * 0.14, h * (0.21 + k * 0.28), w * 0.72, h * 0.16), (g.fillStyle = '#33383d'), g.fillRect(w * 0.24, h * (0.23 + k * 0.28), w * 0.2, h * 0.12), g.fillRect(w * 0.54, h * (0.23 + k * 0.28), w * 0.22, h * 0.12); }); };
const wood = (g, w, h) => { ground(g, w, h, '#6b3f2a'); for (let x = 0; x < w; x += 7) (g.fillStyle = x % 14 ? '#7d4c33' : '#59331f'), g.fillRect(x, 0, 5, h); };
const hando = (at) => (g, w, h) => { wood(g, w, h); (g.fillStyle = '#eeebe4'), g.beginPath(), g.arc(w * at, h * 0.5, h * 0.44, 0, 7), g.fill(); g.strokeStyle = '#8a5a3e', g.lineWidth = h * 0.05, g.lineCap = 'round', g.beginPath(), g.moveTo(w * at - h * 0.13, h * 0.28), g.lineTo(w * at - h * 0.16, h * 0.74), g.moveTo(w * at + h * 0.14, h * 0.26), g.lineTo(w * at + h * 0.13, h * 0.72), g.moveTo(w * at - h * 0.2, h * 0.58), g.quadraticCurveTo(w * at, h * 0.36, w * at + h * 0.2, h * 0.48), g.stroke(); const x = at < 0.5 ? 0.62 : 0.38; says(g, 'HANDO', w * x, h * 0.4, w * 0.52, 'soft', h * 0.44, '#f4f1ea'), says(g, 'MASSAGE', w * x, h * 0.76, w * 0.44, 'plain', h * 0.2, '#f4f1ea'); };
const food = (back, blob, words, dish) => (g, w, h) => { ground(g, w, h, '#a9854e'), (g.fillStyle = back), g.fillRect(w * 0.06, h * 0.05, w * 0.88, h * 0.9), (g.fillStyle = blob), g.beginPath(), g.ellipse(w / 2, h * 0.32, w * 0.36, h * 0.18, 0, 0, 7), g.fill(), says(g, words, w / 2, h * 0.32, w * 0.6, 'plain', h * 0.1, '#f7f4ec'); (g.fillStyle = dish), g.beginPath(), g.ellipse(w / 2, h * 0.72, w * 0.27, h * 0.12, 0, 0, 7), g.fill(), (g.fillStyle = '#5d8a3a'), g.fillRect(w * 0.26, h * 0.73, w * 0.48, h * 0.03), (g.fillStyle = '#6b3a1e'), g.fillRect(w * 0.26, h * 0.76, w * 0.48, h * 0.035); };
/** A balcony as they were cast in the thirties: a slab, and small thick posts under a rail. */
const cast = (f, a, z, y, out) => ({ boxes: [[f, a, z, y - 0.22, y + 0.02, 0, out, 0xb39c84], [f, a, z, y + 0.84, y + 0.98, out - 0.16, out, SOFT], [f, a, a + 0.14, y + 0.84, y + 0.98, 0, out - 0.16, SOFT], [f, z - 0.14, z, y + 0.84, y + 0.98, 0, out - 0.16, SOFT], ...[a, (a + z) / 2 - 0.07, z - 0.14].map((u) => [f, u, u + 0.14, y, y + 0.86, out - 0.15, out - 0.01, SOFT])], rails: [[f, a + 0.1, z - 0.1, y, 0.86, out - 0.08, 'ornate', 0xc9b7a4]] });
const small3 = [1.45, 5, 8.9, 13, 17.1, 21.2], casts = [...up3.slice(0, 4).flatMap((y) => [cast('E', 2.7, 7.5, y, 1.5), cast('E', 15, 20.2, y, 1.5), cast('N', 6.6, 10.5, y, 1.2)]), ...small3.map((u) => cast('E', u - 1.05, u + 1.05, up3[4], 0.75)), cast('N', 1.5, 3.6, up3[4], 0.75), cast('N', 6.6, 10.5, up3[4], 1.2)];
const flats = {
  name: 'chalkokondyli-patision flats', at: AT, seed: 10476, levels: 6, gf: G3, fh: F3, back: 0, first: 9, style: 5, paint: BISCUIT, worn: 0.35,
  ring: [[-22.8, 3.3, 1], [-12.4, 5.1, 1], [-16.5, 28.4, 0], [-26.9, 26.6, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, inE: { wall: 1, from: [0, -4.2], to: [23.66, -4.2] }, inN: { wall: 0, from: [0, -0.35], to: [10.55, -0.35] }, end: { wall: 1, from: [0.05, 0], to: [0.05, -4.2] } },
  storeys: { 0: [[10.555, 'blind']], 1: [[23.658, 'blind']] },
  plain: [['N', 0, null, C3, G3, 0, SOFT], ['E', 0, null, C3, G3, 0, SOFT], ['inE', 0, null, -0.5, C3, 0, 0x37383a], ['inN', 4.2, null, -0.5, C3, 0, 0x2a2b2d], ['end', 0, null, -0.5, C3, 0, 0x55534f]],
  panes: [
    ...up3.flatMap((y, k) => [...small3.filter((u, i) => k === 4 || (i !== 1 && i !== 4)).map((u) => ['E', u - 0.75, u + 0.75, y + (k === 4 ? 0.1 : 0.85), y + 2.45, 0.03, BIG, 0, 1, k + 1]), ...(k === 4 ? [] : [['E', 3.4, 6.2, y + 0.05, y + 2.4, 0.03, BIG, 0, 2, k + 1], ['E', 16.2, 19, y + 0.05, y + 2.4, 0.03, BIG, 0, 2, k + 1]]), ['N', 1.8, 3.3, y + (k === 4 ? 0.1 : 0.85), y + 2.45, 0.03, BIG, 0, 1, k + 1], ['N', 5.2, 6, y + 0.95, y + 2.3, 0.03, BIG, 0, 1, k + 1], ['N', 7.2, 9.6, y + 0.05, y + 2.4, 0.03, BIG, 0, 2, k + 1]]),
    ...[[0.2, 2.9], [3.3, 6.7], [7.3, 10.9], [11.6, 15], [15.6, 19.1], [19.6, 23.3]].map(([a, z]) => ['E', a, z, 6, 7.65, 0.03, BIG, OFFICE, 2]), ['N', 0.3, 4.6, 6, 7.65, 0.03, BIG, OFFICE, 2], ['N', 5.2, 10.2, 6, 7.65, 0.03, BIG, OFFICE, 3],
    ['inE', 1.6, 4.8, 0.1, 3, 0.04, BIG, CAFE, 2], ['inE', 5.2, 8.3, 0.1, 3, 0.04, BIG, CAFE, 2], ['inE', 9, 10.6, 0, 2.9, 0.04, DOOR], ['inE', 14.9, 18, 0.2, 2.9, 0.04, BIG, SMALL, 2],
  ],
  boxes: [
    ...casts.flatMap((c) => c.boxes), ...posts.map((u) => ['E', u - 0.48, u + 0.48, -0.7, 2.6, -0.97, -0.02, 0x45464a]), ['E', 0, 23.66, C3, C3 + 0.14, -0.02, 0.08, SOFT], ['N', 0, 10.55, C3, C3 + 0.14, -0.02, 0.08, SOFT],
    // the canopy frame before the café
    ['E', 2.6, 7.4, 5.2, 5.3, 0, 1.5, 0xb9b5ad], ['E', 2.6, 7.4, 6.05, 6.12, 1.44, 1.5, 0xd6d3cb], ...[2.6, 5, 7.34].map((u) => ['E', u, u + 0.06, 5.3, 6.05, 1.44, 1.5, 0xd6d3cb]),
    // the roof: a row of little posts, and reed behind them
    ['E', 0, 23.66, TOP3, TOP3 + 0.12, -0.3, 0.22, SOFT], ['E', 0, 23.66, TOP3 + 0.62, TOP3 + 0.85, -0.3, 0.14, SOFT], ...range(24).map((k) => ['E', 0.1 + k * 1.02, 0.42 + k * 1.02, TOP3 + 0.12, TOP3 + 0.62, -0.25, 0.08, SOFT]), ['N', 0, 10.55, TOP3, TOP3 + 0.12, -0.3, 0.22, SOFT], ['N', 0, 10.55, TOP3 + 0.62, TOP3 + 0.85, -0.3, 0.14, SOFT], ...range(10).map((k) => ['N', 0.1 + k * 1.05, 0.42 + k * 1.05, TOP3 + 0.12, TOP3 + 0.62, -0.25, 0.08, SOFT]),
    ['E', 1, 20.5, TOP3 + 0.1, TOP3 + 1.7, -1.3, -1.2, 0x5b5148],
    ...coolers([['E', 0.5, up3[2] + 0.3], ['E', 12.6, up3[2] + 0.3], ['N', 4.9, up3[1] + 0.3], ['N', 4.9, up3[3] + 0.3]]), ['inE', 14.2, 15, 3.3, 3.9, 0.02, 0.4, 0xd9d8d2],
  ],
  rounds: posts.map((u) => ['E', u, -0.5, 0.33, 2.6, C3, 0xc9bba8]),
  rails: casts.flatMap((c) => c.rails),
  floors: [['E', [[0, 0], [23.66, 0], [23.66, -4.2], [0, -4.2]], C3, false, 0xb9ab9a], ['N', [[4.2, 0], [10.55, 0], [10.55, -0.36], [4.2, -0.36]], C3, false, 0xb9ab9a]],
  cloths: [['inE', 1.4, 8.5, 4.4, 1.2, 1.3, 0x24584a]],
  boards: [
    ['inN', 5, 10.3, 2.95, 4.58, 0.08, 'mc', 0.4], ['inN', 5.6, 10, 0.45, 2.9, 0.06, 'packs', 0.6], ['inN', 4.4, 5.35, 0.1, 2.9, 0.07, 'strip', 0.3], ['inE', 18.6, 23.4, 2.95, 4.5, 0.08, 'mc', 0.4], ['inE', 19.8, 22.4, 0.1, 2.9, 0.06, 'packs', 0.6], ['inE', 18.6, 19.5, 0.1, 2.9, 0.07, 'strip', 0.3], ['inE', 22.6, 23.5, 0.1, 2.9, 0.07, 'strip', 0.3], ['inE', 11.2, 14.9, 2.95, 4.5, 0.08, 'dc', 0.1], ['inE', 15.1, 18.4, 2.95, 4.5, 0.08, 'dc', 0.1], ['inE', 11.2, 14.6, 0, 2.9, 0.05, 'shut'],
    ['E', 19.2, 23.64, C3 + 0.16, 5.96, 0.12, 'handoE', 0.35], ['N', 0.02, 4.2, C3 + 0.16, 5.96, 0.12, 'handoN', 0.35], ['inE', 1.5, 8.4, 3.05, 3.4, 0.2, 'coffee', 0.3],
    ...posts.slice(0, 5).map((u, k) => ['E', u - 0.36, u + 0.36, 0.75, 2.3, 0.01, ['burger', 'coffees', 'omelette', 'offer', 'offer'][k], 0.12]), ['N', 0.12, 0.84, 0.75, 2.3, 0.02, 'offer', 0.12],
  ],
  pictures: {
    mc: [480, 148, mc], dc: [290, 123, dc], packs: [330, 180, packs('#e4e8ea', ['#d9343a', '#2f7fc0', '#f3f5f6', '#22262b', '#f0b62e', '#5fae5a', '#c9d0d6', '#e86f2a', '#8a93a0'], 9, 19)], strip: [84, 250, strip], shut: [170, 142, shutter('#5b5f61', '#46494b', '#2f7fa8', 61)],
    handoE: [390, 105, hando(0.84)], handoN: [372, 105, hando(0.13)], coffee: plate(560, 28, '#1f2a27', [['coffee   foodies', 0.52, 'thin', 20, '#e6e6de']]),
    burger: [72, 154, food('#1d2422', '#4f97b8', 'BURGERS', '#c98a3a')], coffees: [72, 154, food('#dcb27a', '#d9838a', 'COFFEE', '#f1ead9')], omelette: [72, 154, food('#1d2422', '#c98f2e', 'OMELETTES', '#edc04a')],
    offer: [72, 154, (g, w, h) => { ground(g, w, h, '#e8eaea'); (g.fillStyle = '#3d9cc4'), g.fillRect(0, 0, w, h * 0.16), g.fillRect(w * 0.45, h * 0.3, w * 0.45, h * 0.3), (g.fillStyle = '#23272b'), g.fillRect(w * 0.12, h * 0.26, w * 0.28, h * 0.36), lines(g, w * 0.12, h * 0.7, w * 0.76, 4, h * 0.06, '#4b5054'); }],
  },
  // the acacia stands before the edge of the house, where two photographs cross
  street: [['clear', 'N', 4, 3, 6, 'tree'], ['clear', 'E', 5, 3, 6, 'tree'], ['clear', 'E', 15, 3, 7, 'tree'], ['clear', 'E', 23.2, 7, 3, 'tree'], ['clear', 'E', 13.7, 7, 3, 'tree'], ['mulberry', 'N', 10.55, 2.2, 1], ['mulberry', 'N', 15.55, 2.2, 0.85], ['mulberry', 'N', 19.65, 2.2, 0.95]],
  glows: [['inE', 21, 1.3, 3.6, 2.2, 2.4, 2.7], ['N', 7.8, 1.3, 3.4, 2.2, 2.4, 2.7], ['inE', 5, 1.6, 3.6, 2.6, 2, 1.2]],
};

// The grey one with the gold shop, its corner cut out as well
const ASH = 0xaaa49c, PALE = 0xc7c2b8, DUN = 0x968672, G4 = 6.4, F4 = 3.05, C4 = 4.4, up4 = range(7).map((k) => G4 + k * F4), TOP4 = G4 + 7 * F4, e4 = range(8).map((k) => 1.75 + k * 2.95), s4 = range(6).map((k) => 1.9 + k * 3.05);
const row4 = (f, us) => ({
  panes: up4.flatMap((y, k) => us.map((u) => [f, u - 0.7, u + 0.7, y + (k < 2 ? 0.1 : 0.9), y + 2.4, 0.05, BIG, 0, 2, k + 1])),
  // pale frames round the windows, one box for each side of all the windows of a floor would run through the wall between them
  boxes: up4.flatMap((y, k) => us.map((u) => [f, u - 0.85, u + 0.85, y + (k < 2 ? 0.02 : 0.76), y + 2.54, 0, 0.03, PALE])),
  small: us.flatMap((u) => [[f, u - 0.9, u + 0.9, up4[1] - 0.12, up4[1] + 0.05, 0, 0.45, 0xb7b1a7], [f, u - 0.9, u + 0.9, up4[1] + 0.82, up4[1] + 0.92, 0.35, 0.45, 0xcfcabf]]), rails: us.map((u) => [f, u - 0.88, u + 0.88, up4[1] + 0.05, 0.8, 0.42, 'bars', 0xcfcabf]),
});
const [east, south] = [row4('E', e4), row4('S', s4)];
const pharmacy = (g, w, h) => { ground(g, w, h, '#e6e8e2'); const T = [...'PHARMACY']; T.forEach((c, k) => { const t = -0.62 + (k * 1.24) / 7; g.save(), g.translate(w / 2 + Math.sin(t) * h * 0.72, h * 0.86 - Math.cos(t) * h * 0.66), g.rotate(t), says(g, c, 0, 0, 60, 'plain', h * 0.16, '#1f6a5a'), g.restore(); }); (g.fillStyle = '#2c8f6e'), g.fillRect(w * 0.47, h * 0.36, w * 0.06, h * 0.24), g.fillRect(w * 0.41, h * 0.44, w * 0.18, h * 0.08); says(g, 'ΦΑΡΜΑΚΕΙΟ', w / 2, h * 0.8, w * 0.84, 'slab', h * 0.2, '#1c4f46'); };
const goldshop = (g, w, h) => { ground(g, w, h, '#1c1512'); (g.fillStyle = '#b98a2c'), g.fillRect(w * 0.05, h * 0.02, w * 0.9, h * 0.1), says(g, 'ΑΓΟΡΑ ΧΡΥΣΟΥ', w / 2, h * 0.21, w * 0.86, 'tech', h * 0.09, '#ff4434'), (g.fillStyle = '#c99a34'), g.fillRect(w * 0.08, h * 0.32, w * 0.42, h * 0.62), says(g, 'ΧΡΥΣΟΥ', w * 0.29, h * 0.5, w * 0.36, 'plain', h * 0.09, '#1b1611'), lines(g, w * 0.13, h * 0.6, w * 0.3, 4, h * 0.07, '#4b3510'), (g.fillStyle = '#4f5a5e'), g.fillRect(w * 0.55, h * 0.3, w * 0.4, h * 0.7); };
const grey = {
  name: 'chalkokondyli-patision gold', at: AT, seed: 16841, levels: 8, gf: G4, fh: F4, back: 0, first: 9, style: 5, paint: ASH, worn: { E: 0.6, S: 0.4, P: 0.4, Q: 0.4 },
  ring: [[-31.3, -29.7, 2], [-30, -29.4, 2], [-28.2, -38.9, 2], [-20.6, -37.5, 2], [-20.1, -40.5, 0], [-4.8, -37.5, 1], [-9.35, -13.83, 1], [-14.75, -14.86, 1], [-15.5, -10.93, 1], [-34.3, -14.5, 0]],
  frames: { E: { wall: 5 }, Q: { wall: 6 }, P: { wall: 7 }, S: { wall: 8 }, inE: { wall: 5, from: [0, -3.4], to: [24.1, -3.4] }, inQ: { wall: 6, from: [0, -3.4], to: [2.1, -3.4] } },
  storeys: { 5: [[14.4, 'blind'], [24.103, 'blind', { tint: DUN, worn: 0.85 }]], 6: [[5.497, 'blind']], 7: [[4.001, 'blind']], 8: [[19.137, 'blind']] },
  plain: [['E', 0, null, C4, G4, 0, ASH], ['Q', 0, null, C4, G4, 0, ASH], ['P', 0, null, C4, G4, 0, ASH], ['S', 0, null, -0.8, G4, 0, 0x8b857b], ['P', 0, null, -0.8, C4, 0, 0x7d776d], ['Q', 0, 5.5, -0.8, C4, -3.4, 0x4e4a44], ['inE', 0, null, -0.5, C4, 0, 0x4a463f]],
  panes: [
    ...east.panes, ...south.panes, ...up4.flatMap((y, k) => [['Q', 0.4, 2.6, y + 0.85, y + 2.4, 0.04, BAND, 0, 1, k + 1], ['Q', 2.9, 5.1, y + 0.85, y + 2.4, 0.04, BAND, 0, 1, k + 1], ['P', 1.3, 2.6, y + 0.85, y + 2.4, 0.04, BIG, 0, 1, k + 1]]),
    ...range(8).map((k) => ['E', 0.5 + k * 2.95, 3 + k * 2.95, 4.75, 6.05, 0.03, BAND, 0, 2, 1]), ['Q', 0.3, 5.2, 4.75, 6.05, 0.03, BAND, 0, 3, 1], ...range(6).map((k) => ['S', 0.6 + k * 3.05, 3.2 + k * 3.05, 4.75, 6.05, 0.03, BAND, 0, 2, 1]),
    ['S', 4.4, 6.4, 0.2, 2.9, 0.04, BIG, OFFICE, 1], ['S', 7.4, 9.5, 0, 3.1, 0.04, DOOR], ['inE', 3.4, 7.4, 0.2, 3, 0.04, BIG, SMALL, 2], ['inE', 8.2, 12.8, 0.2, 3, 0.04, BIG, CLOTHES, 2], ['inE', 14.2, 18, 0.2, 3, 0.04, BIG, SMALL, 2],
  ],
  boxes: [
    ...east.boxes, ...south.boxes, ...east.small, ...south.small, ...[0, 3.3, 7.6, 11.9, 16.2, 20.2, 23.3].map((u) => ['E', u, u + 0.8, -0.7, C4, -0.8, -0.02, 0xbcb5a8]), ...[0, 3.3, 7, 10, 11.3, 14.8, 18.4].map((u) => ['S', u, u + 0.55, -0.7, C4, 0, 0.22, 0xb5aea1]),
    // the long balcony of the first floor
    ['E', 0, 24.05, G4 - 0.3, G4, 0, 0.75, 0xb7b1a7], ['E', 0, 24.05, G4 + 0.84, G4 + 0.96, 0.62, 0.74, 0xcfcabf], ['S', 0, 19.1, G4 - 0.3, G4, 0, 0.75, 0xb7b1a7], ['S', 0, 19.1, G4 + 0.84, G4 + 0.96, 0.62, 0.74, 0xcfcabf], ...[0, 1].flatMap((k) => [['Q', 0.1, 5.45, up4[k] - 0.25, up4[k], 0, 0.6, 0xb7b1a7], ['Q', 0.1, 5.45, up4[k] + 0.84, up4[k] + 0.94, 0.5, 0.6, 0xcfcabf]]),
    ['E', 0, 24.05, C4 - 0.02, C4 + 0.22, 0, 0.3, 0x9f978a], ['Q', 0, 5.5, C4 - 0.02, C4 + 0.22, 0, 0.3, 0x9f978a], ['S', 0, 19.1, C4 - 0.1, C4 + 0.22, 0, 0.4, 0x9f978a],
    ...coolers([...[[0, 2], [1, 2], [2, 2], [4, 2], [5, 2], [6, 2], [7, 2], [1, 3], [2, 3], [3, 3], [4, 3], [6, 3], [0, 4], [1, 4], [3, 4], [4, 4], [5, 4], [7, 4], [0, 5], [2, 5], [4, 5], [6, 5], [7, 5], [1, 6], [3, 6], [5, 6]].map(([i, k]) => ['E', e4[i] + (i % 2 ? 0.1 : -0.9), up4[k] + 0.3]), ...[[0, 2], [1, 2], [3, 2], [4, 2], [0, 3], [1, 3], [2, 3], [3, 3], [5, 3], [1, 4], [2, 4], [3, 4], [4, 4], [0, 5], [2, 5], [4, 5], [5, 5], [1, 6], [3, 6]].map(([i, k]) => ['S', s4[i] + (i % 2 ? 0.1 : -0.9), up4[k] + 0.3])]),
    ['E', 0.85, 3.25, 3.15, 4.4, -0.25, -0.12, 0xe4e0d8], ['S', 10.6, 11.3, 2.9, 4.3, 0, 0.25, 0x5b564f], ['S', 0.2, 3.3, 2.9, 4.35, 0, 0.14, 0xe6e8e2], ['S', 3.9, 6.9, 3.05, 4.35, 0, 0.14, 0xe9eaea],
  ],
  rails: [...east.rails, ...south.rails, ['E', 0, 24.05, G4, 0.84, 0.68, 'bars', 0xcfcabf], ['S', 0, 19.1, G4, 0.84, 0.68, 'bars', 0xcfcabf], ...[0, 1].map((k) => ['Q', 0.1, 5.45, up4[k], 0.84, 0.55, 'bars', 0xcfcabf])],
  floors: [['E', [[0, 0], [24.1, 0], [24.1, -3.4], [0, -3.4]], C4, false, 0x9b9488], ['Q', [[0, 0], [5.5, 0], [5.5, -3.4], [0, -3.4]], C4, false, 0x9b9488]],
  sweeps: [{ path: [['S', 0], ['S'], ['P'], ['Q'], ['E', 24.05]], col: 0xb2aba0, profile: [[0, TOP4 - 0.3], [0.9, TOP4], [0.9, TOP4 + 0.26], [0, TOP4 + 0.32]] }],
  boards: [
    ['E', 0.87, 3.23, 3.17, 4.38, -0.1, 'buy', 0.3], ['Q', 1.9, 3.6, 0, 3.7, -3.34, 'goldshop', 0.6], ['Q', 0.1, 1.7, 0.4, 3.2, -3.34, 'posters', 0.05], ['Q', 3.7, 5.45, 3, 3.8, -3.32, 'suunto', 0.3], ['inE', 0.6, 3, 0, 3.7, 0.05, 'goldshop', 0.6],
    ['E', 7.7, 11.8, 3.4, 4.38, -0.35, 'awning', 0.02], ['E', 16.4, 23.2, 3.45, 4.38, -0.01, 'pale', 0.15], ['inE', 19, 23.6, 0, 3.4, 0.05, 'shut'],
    ['S', 0.25, 3.25, 2.95, 4.3, 0.17, 'pharmacy', 0.5], ['S', 0.5, 3.2, 0.1, 2.85, 0.05, 'medicines', 0.4], ['S', 3.95, 6.85, 3.1, 4.3, 0.17, 'travel', 0.35], ['S', 7.4, 9.9, 3.4, 4.3, 0.06, 'rounds', 0.2], ['S', 11.9, 14.7, 0, 3, 0.05, 'shut'], ['S', 15.4, 18.3, 0, 3, 0.05, 'blue'],
  ],
  pictures: {
    buy: plate(260, 134, '#ece9e2', [['ΑΓΟΡΑ ΧΡΥΣΟΥ', 0.33, 'plain', 34, '#c22f28'], ['ΕΝΕΧΥΡΑ', 0.7, 'plain', 38, '#c22f28']]), goldshop: [140, 273, goldshop], suunto: plate(200, 92, '#26282a', [['SUUNTO', 0.4, 'plain', 42, '#e6e8e8']]), pharmacy: [300, 135, pharmacy], medicines: [150, 150, packs('#2d3a36', ['#e9ece6', '#7fb8a4', '#d9c9a0', '#c4574a', '#8fb4c9'], 6, 53)],
    posters: [120, 208, (g, w, h) => { const r = dice(12); ground(g, w, h, '#8d8a84'); for (let k = 0; k < 40; k++) (g.fillStyle = ['#d9d6cc', '#b23a34', '#3b3b40', '#e9e6df', '#5c7f92'][Math.floor(5 * r())]), g.fillRect(w * r() * 0.85, h * r() * 0.88, 26, 34); }],
    awning: [200, 48, (g, w, h) => { ground(g, w, h, '#34363f'), lines(g, w * 0.2, h * 0.4, w * 0.6, 1, 20, '#5c5f6c'); }], pale: [300, 42, (g, w, h) => { ground(g, w, h, '#a9b6c2'); (g.strokeStyle = '#6f8fb0'), (g.lineWidth = 6), g.beginPath(), g.arc(w * 0.08, h * 0.5, h * 0.28, 0.6, 5.4), g.stroke(), lines(g, w * 0.16, h * 0.4, w * 0.4, 1, 26, '#7f93a8'); }],
    travel: [240, 99, (g, w, h) => { ground(g, w, h, '#eceeed'); (g.fillStyle = '#2f9aa4'), g.beginPath(), g.moveTo(w * 0.34, h * 0.4), g.lineTo(w * 0.5, h * 0.14), g.lineTo(w * 0.56, h * 0.52), g.lineTo(w * 0.42, h * 0.56), g.fill(), (g.fillStyle = '#1d5d78'), g.beginPath(), g.arc(w * 0.56, h * 0.3, h * 0.13, 0, 7), g.fill(), lines(g, w * 0.25, h * 0.74, w * 0.5, 1, 26, '#54666c'); }],
    rounds: [250, 90, (g, w, h) => { ground(g, w, h, '#b9bdbd'); g.strokeStyle = '#5d6466', g.lineWidth = 3; for (const x of [0.38, 0.62]) g.beginPath(), g.arc(w * x, h / 2, h * 0.3, 0, 7), g.stroke(); }],
    shut: [180, 180, shutter('#8d8a83', '#6e6b65', '#4a2f33', 17)], blue: [180, 180, shutter('#86898a', '#66696a', '#4aa0b0', 71)],
  },
  street: [['clear', 'S', 5, 3, 6, 'tree'], ['clear', 'S', 15, 3, 6, 'tree'], ['mulberry', 'S', 14, 2.6, 1], ['mulberry', 'S', 3.7, 2.8, 1.1]],
  glows: [['Q', 2.6, -1.8, 3, 2.7, 1.9, 1], ['inE', 6, 1.2, 3, 2.3, 2.2, 1.9], ['S', 1.8, 1.2, 3, 1.9, 2.6, 2.1]],
};

// The white offices beside the school: rows of windows between two blank strips, over a dark recess with one low shop
const MILK = 0xe2dad2, G5 = 6.2, F5 = 2.75, C5 = 5, up5 = range(7).map((k) => G5 + k * F5), TOP5 = G5 + 7 * F5;
const lowshop = (g, w, h) => {
  ground(g, w, h, '#8f877c'); const r = dice(77);
  for (const [a, z] of [[0.05, 0.31], [0.37, 0.64], [0.7, 0.95]]) { (g.fillStyle = '#191b1d'), g.fillRect(w * a, h * 0.24, w * (z - a), h * 0.72); if (a !== 0.37) for (let k = 0; k < 7; k++) (g.fillStyle = ['#c9b795', '#8b6a4a', '#d8d2c4', '#59636b'][k % 4]), g.fillRect(w * (a + 0.02 + (z - a - 0.09) * r()), h * (0.42 + 0.25 * r()), 15, 38); }
  (g.fillStyle = '#a69d90'), g.fillRect(0, 0, w, h * 0.2), scribble(g, w * 0.32, h * 0.12, h * 0.17, '#3f7a5c', 15);
};
const white = {
  name: 'chalkokondyli-patision white', at: AT, seed: 5495, levels: 8, gf: G5, fh: F5, back: 0, first: 9, style: 5, paint: MILK, worn: 0.3,
  ring: [[1.8, 32.4, 1], [3.8, 22, 0], [21.9, 25.5, 2], [20.9, 30.9, 2], [25.3, 31.7, 2], [24.3, 36.7, 0]],
  frames: { W: { wall: 0 } },
  storeys: { 0: [[10.59, 'blind']] },
  plain: [['W', 0, null, C5, G5, 0, MILK], ['W', 0, null, -0.8, C5, 0, 0x5d564f]],
  panes: [...up5.flatMap((y, k) => [[1.8, 3.9], [4.15, 6.35], [6.6, 8.8]].map(([a, z]) => ['W', a, z, y + 0.95, y + 2.3, 0.04, BIG, 0, 2, k + 1])), ['W', 8.1, 9.7, 0, 2.6, 0.05, DOOR], ['W', 2.9, 7.7, 3.2, 4.5, 0.04, BIG, OFFICE, 3]],
  boxes: [
    ...[[1.1, 2.4], [9.8, 10.55]].map(([a, z]) => ['W', a, z, -0.8, C5, 0, 0.5, 0xb9ada0]), ['W', 0, 10.55, C5, C5 + 0.3, 0, 0.95, MILK], ['W', 2.6, 7.9, 2.95, 3.12, 0, 0.6, 0xa69d90],
    ...up5.map((y) => ['W', 1.7, 8.9, y + 0.8, y + 0.92, 0, 0.12, 0xf0eae2]), ['W', 0, 10.57, TOP5, TOP5 + 0.3, -0.2, 0.25, 0xd3cbc2],
    ...coolers([[4.6, 0], [5.7, 0], [6.9, 0], [3, 1], [4.9, 1], [3.2, 2], [5.6, 2], [6.5, 2], [3.1, 3], [5.6, 3], [6.5, 3], [5.4, 4], [6.4, 4], [3.8, 5]].map(([u, k]) => ['W', u, up5[k] + 0.2])),
  ],
  rails: [['W', 1.7, 10.5, C5 + 0.3, 0.85, 0.9, 'bars', 0xb9c4c0]],
  boards: [['W', 2.7, 7.8, 0, 2.93, 0.06, 'lowshop', 0.2]],
  pictures: { lowshop: [510, 293, lowshop] },
  // the row goes on along the next house; the tubs are of December 2025
  street: [['clear', 'W', 5, 3, 5.5, 'tree'], ['clear', 'W', 14.6, 3, 5, 'tree'], ['mulberry', 'W', 1.2, 3, 1], ['mulberry', 'W', 6.2, 3, 0.6], ['mulberry', 'W', 10.7, 3, 1.25], ['mulberry', 'W', 16.5, 3, 1.05], ['mulberry', 'W', 25.1, 3, 1], ['planter', 'W', 2.8, 2.6], ['planter', 'W', 4.6, 2.6]],
  glows: [['W', 5.2, 1.2, 3, 2.4, 1.6, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_22': { 4895: melia, 5485: school, 10476: flats, 16841: grey, 5495: white } };
