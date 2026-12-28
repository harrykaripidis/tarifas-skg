// Βασιλίσσης Σοφίας with Χατζηκώστα. Measured on Mapillary 550494726575822, 1651498681903903, 444851623684394, 395530409375478 and 600577298347675 (May 2022),
// and on 396627195353922, 7650424281641805, 3280839852194256, 328131896081871, 722404308888376 and 1028682161393416 (April 2022) for what cars and open awnings hid later.
import { BIG, DOOR, OFFICE, PHARMACY, SHOP, WINDOW, ground, plate, says } from './draw.js';

const AT = [2049, -869];
const slats = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); };

const PANEL = 0xbdbba6, SLAB = 0xe0ddd3, CREAM = 0xe4dcc6, PINK = 0xe3c4ad;
const up = (k) => 5.4 + 3.3 * k;
function pharmacy(g, w, h) {
  ground(g, w, h, '#e9dfc9'); (g.fillStyle = '#77828a'), g.fillRect(w * 0.47, h * 0.06, w * 0.05, h * 0.3), g.fillRect(w * 0.42, h * 0.16, w * 0.15, h * 0.1);
  says(g, 'Φαρμακείο', w / 2, h * 0.62, w * 0.88, 'plain', h * 0.36, '#77828a', 800);
}
function mideast(g, w, h) {
  ground(g, w, h, '#9a9da1'); const x = w * 0.42;
  ['#d8362e', '#ef8f22', '#f0c62b', '#4ea14a', '#2f7fc4'].forEach((c, k) => { (g.strokeStyle = c), (g.lineWidth = h * 0.06), g.beginPath(), g.arc(x - h * 0.55 + k * h * 0.2, h * 0.42, h * 0.27, Math.PI * 1.1, Math.PI * 1.65), g.stroke(); });
  says(g, 'MIDEAST', x + h * 0.55, h * 0.54, h * 2.9, 'plain', h * 0.44, '#2438a8', 800), says(g, 'Travel Worldwide', x + h * 0.55, h * 0.85, h * 2.4, 'plain', h * 0.2, '#2438a8');
}
function agency(g, w, h) {
  ground(g, w, h, '#20262e'); (g.fillStyle = '#1d2c86'), g.fillRect(0, h * 0.66, w, h * 0.34);
  ['#c43b35', '#e0952c', '#5aa04a', '#3a7fc0'].forEach((c, k) => { (g.strokeStyle = c), (g.lineWidth = h * 0.06), g.beginPath(), g.arc(w * 0.62, h * (1 + 0.06 * k), h * 0.62, Math.PI * 1.15, Math.PI * 1.8), g.stroke(); });
  (g.fillStyle = '#c9ccce'); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - 3, 0, 6, h); g.fillRect(0, 0, w, 5);
}
const poster = (g, w, h) => { ground(g, w, h, '#a87868'); (g.fillStyle = '#d8b06a'), g.fillRect(w * 0.12, h * 0.5, w * 0.76, h * 0.36), (g.fillStyle = '#7a4a4c'), g.fillRect(w * 0.3, h * 0.4, w * 0.3, h * 0.42); says(g, 'Ταξίδια', w / 2, h * 0.16, w * 0.8, 'plain', h * 0.12, '#f0e4d8'); };
const cross = (g, w, h) => { ground(g, w, h, '#0c3c26'); (g.fillStyle = '#37d57c'), g.fillRect(w * 0.36, h * 0.06, w * 0.28, h * 0.88), g.fillRect(w * 0.06, h * 0.36, w * 0.88, h * 0.28); };

const block = {
  name: 'sofias-chatzikosta mideast', at: AT, seed: 24012, levels: 6, gf: 5.4, fh: 3.3, back: 0, first: 1, sun: true, paint: PANEL, slab: [0.34, SLAB],
  flats: { rail: 'bars', iron: 0xa3a5a4, cloth: false },
  ring: [[-18, -35.6, 2], [-6.2, -48.2, 2], [-3.9, -45, 2], [-1.1, -46.8, 0], [8, -38.1, 1], [-17, -18.9, 1], [-25.6, -27.1, 0]],
  frames: { N: { wall: 4 }, C: { wall: 5 } },
  storeys: { 4: [[4.3, 'blind'], [12.6, 'flats'], [20.9, 'flats'], [29.3, 'flats'], [31.52, 'blind']], 5: [[4.6, 'blind'], [11.3, 'flats'], [11.88, 'blind']] },
  plain: [['N', 0, 10, -0.8, 5.4, 0, CREAM], ['N', 10, 15.4, -0.8, 5.4, 0, 0x5d5e5f], ['N', 15.4, null, -0.8, 5.4, 0, 0x8b8c8b], ['C', 0, null, -0.8, 5.4, 0, PINK, 0.2]],
  panes: [['N', 0.9, 4.3, 0, 3.3, 0.05, SHOP, PHARMACY], ['N', 5.1, 7.4, 0.3, 3.3, 0.05, SHOP, PHARMACY], ['N', 7.9, 9.7, 0.3, 3.3, 0.05, SHOP, PHARMACY], ['N', 10.6, 14.6, 0, 3.25, 0.05, BIG, OFFICE, 3],
    ['N', 10.6, 14.6, 4.45, 5.2, 0.05, BIG, OFFICE, 3], ['N', 15.6, 29.6, 4.65, 5.25, 0.05, BIG, OFFICE, 9]],
  boxes: [
    ['N', 10.3, 15.3, 3.3, 4.4, 0, 0.5, 0xeae6d9], ['N', 14.75, 15.3, -0.8, 3.3, 0, 0.12, 0x47494b], ['N', 15.4, 30, 3.5, 4.6, 0, 0.3, 0x9a9da1],
    ...[1, 2, 3, 4, 5].flatMap((k) => [['N', 0, 4.25, up(k) - 0.22, up(k) - 0.04, 0, 0.03, 0x77756b], ['N', 29.35, 31.5, up(k) - 0.22, up(k) - 0.04, 0, 0.03, 0x77756b]]),
    ['N', 0, 31.5, 5.1, 5.4, 0, 0.12, SLAB], ['N', 4.2, 29.4, up(5) - 0.05, up(5) + 0.35, 0, 1.4, SLAB],
    ['C', 7.2, 8.1, 3.4, 4.1, 0, 0.35, 0xcfcfc8], ['C', 10.15, 11.25, 1.15, 1.25, 0, 0.1, 0xcdb7a2],
    ...[[4.3, 9.8], [15, 21.3], [23.6, 31]].map(([a, z]) => ['N', a, z, -0.4, 0.35, 4.1, 5.5, 0xb9b3a4]),
    ['N', 4.05, 4.15, -0.3, 4.4, 5.2, 5.3, 0x2c5a48],
  ],
  rails: [['N', 4.3, 29.3, up(5) + 0.35, 0.9, 1.3, 'bars', 0xa3a5a4]],
  cloths: [['N', 0.1, 4.95, 5.05, 1.4, 1.7, 0xe9dfc9], ['N', 5.05, 9.9, 5.05, 1.4, 1.7, 0xe9dfc9], ['N', 4.6, 12.4, up(5) - 0.1, 1.5, 0.8, 0xd99a7c], ['N', 12.8, 20.7, up(5) - 0.1, 1.5, 0.35, 0xd6a083], ['N', 21.1, 29, up(5) - 0.1, 1.5, 0.35, 0xd99a7c]],
  hedges: [['N', 4.4, 9.7, 4.8, 1], ['N', 15.1, 21.2, 4.8, 1], ['N', 23.7, 30.9, 4.8, 1]],
  boards: [['N', 0.3, 4.75, 3.5, 4.95, 0, 'greek', 0, 'cloth'], ['N', 5.25, 9.7, 3.5, 4.95, 0, 'latin', 0, 'cloth'], ['N', 10.4, 15.2, 3.35, 3.8, 0.53, 'number'],
    ['N', 18, 27, 3.52, 4.58, 0.33, 'mideast', 0.1], ['N', 15.6, 20.8, 0, 3.45, 0.06, 'shut'], ['N', 21.3, 22.9, 0.3, 3.4, 0.06, 'poster'], ['N', 23.2, 28.6, 0, 3.4, 0.06, 'agency', 0.15],
    ['C', 10.2, 11.2, 1.25, 2.8, 0.05, 'blind'], ['N', 3.7, 4.5, 3.6, 4.4, 5.34, 'cross', 0.8]],
  pictures: { greek: [440, 150, pharmacy], latin: plate(440, 150, '#e9dfc9', [['Pharmacy', 0.62, 'plain', 56, '#77828a']]), number: [480, 45, (g, w, h) => { ground(g, w, h, '#eae6d9'); says(g, 'Βασ. Σοφίας', w * 0.14, h * 0.55, w * 0.26, 'plain', 22, '#3b3b3b'), says(g, '105-107', w * 0.88, h * 0.55, w * 0.2, 'plain', 24, '#3b3b3b'); }],
    mideast: [700, 82, mideast], shut: [160, 110, slats('#a3a5a4', '#83868a')], poster: [130, 250, poster], agency: [430, 270, agency], blind: [80, 124, slats('#8d7468', '#6a554c')], cross: [80, 80, cross] },
  glows: [['N', 2.6, 1.4, 3.2, 3, 2, 1.2], ['N', 25.8, 1.2, 3, 2.6, 1.8, 1]],
  street: [['clear', 'N', 5, 5, 3.5, 'tree'], ['clear', 'N', 13, 5, 5, 'tree'], ['clear', 'N', 22, 5, 5, 'tree'],
    ['mulberry', 'N', 14.2, 5.6, 0.6], ['mulberry', 'N', 22.4, 5.6, 0.55], ['mulberry', 'N', 28.6, 3, 0.85],
    ...[2, 3.6, 5.2, 6.8, 8.4, 10, 11.6].map((u) => ['bollard', 'C', u, 2.1])],
};

const RED = 0xcf6350, LINEN = 0xdccdb0, IRON = 0x3a3836;
function curtain(g, w, h) {
  const f = g.createLinearGradient(0, 0, w * 0.5, h); f.addColorStop(0, '#6f8794'), f.addColorStop(0.5, '#566c79'), f.addColorStop(1, '#43545f'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(190,212,222,.13)'); for (let k = 0; k < 9; k++) g.fillRect(((k * 5) % 8) * w / 8, ((k * 3) % 7) * h / 7, w / 8, h / 7);
  (g.fillStyle = '#34424b'); for (let k = 0; k <= 8; k++) g.fillRect((w * k) / 8 - 1, 0, 2, h); for (let k = 0; k <= 7; k++) g.fillRect(0, (h * k) / 7 - 1, w, 2);
}
const louvres = (g, w, h) => { ground(g, w, h, '#efece2'); (g.fillStyle = '#c9c4b6'); for (let y = 5; y < h; y += 6) g.fillRect(4, y, w - 8, 2); (g.fillStyle = '#8f8b80'); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - 1.5, 0, 3, h); };
const tall = (F, us) => ({
  boxes: us.flatMap((u) => [[F, u - 0.85, u + 0.85, 2.05, 5.05, 0, 0.08, LINEN], [F, u - 0.8, u + 0.8, 6.05, 9.05, 0, 0.08, LINEN], [F, u - 1.05, u + 1.05, 5.85, 6.03, 0, 0.8, LINEN]]),
  boards: us.flatMap((u) => [[F, u - 0.57, u + 0.57, 2.75, 4.85, 0.1, 'louvres'], [F, u - 0.57, u + 0.57, 6.1, 8.8, 0.1, 'louvres'], [F, u - 0.5, u + 0.5, 0.95, 1.6, 0.05, 'louvres']]),
  rails: us.map((u) => [F, u - 1, u + 1, 6.03, 0.9, 0.75, 'ornate', IRON]),
});
const onS = tall('S', [2.1, 6.2]), onK = tall('K', [2.4, 6, 9.6]);
const bands = [['S', 8.5], ['D', 2.54], ['K', 13.44]];
const red = {
  name: 'sofias-chatzikosta red', at: AT, seed: 26341, levels: 4, gf: 5.8, fh: 4.1, back: 0, first: 9, sun: true, paint: RED, slab: [0.2, LINEN],
  ring: [[-33.1, -23.2, 1], [-23.9, -13.4, 1], [-23.86, -10.86, 1], [-30.4, -5.43, 1], [-32, -7.35, 1], [-32.95, -6.57, 2], [-35.1, -9.3, 2], [-37.2, -7.6, 0], [-42.5, -15.8, 0]],
  frames: { K: { wall: 0 }, D: { wall: 1 }, S: { wall: 2 }, L: { wall: 3 }, G: { wall: 4 } },
  storeys: { 0: [[13.44, 'blind']], 1: [[2.54, 'blind']], 2: [[8.5, 'blind']], 3: [[2.5, 'blind']], 4: [[1.23, 'blind']] },
  plain: [...['S', 'D', 'K', 'L'].map((F) => [F, 0, null, -0.8, 5.8, 0, RED]), ['G', 0, null, -0.8, 5.8, 0, 0x3b4850]],
  panes: [['G', 0.1, 1.1, 0.9, 3.2, 0.06, DOOR], ['S', 2.6, 3.7, 10.95, 13.2, 0.08, WINDOW, 0, 1, 2], ['S', 2.6, 3.7, 14.6, 16.6, 0.08, WINDOW, 0, 1, 3]],
  boxes: [
    ...bands.flatMap(([F, z]) => { const e = z; return [[F, 0, e, -0.8, 0.9, 0, 0.06, LINEN], [F, 0, e, 1.75, 1.98, 0, 0.12, LINEN], [F, 0, e, 5.5, 5.72, 0, 0.1, LINEN], [F, 0, e, 9.35, 9.75, 0, 0.45, LINEN], [F, 0, e, 9.75, 10.7, 0, 0.3, RED]]; }),
    ...onS.boxes, ...onK.boxes,
    ['D', 0.45, 2.1, 1.98, 5.2, 0, 0.14, LINEN], ['D', 0.45, 2.1, 6.05, 9.05, 0, 0.08, LINEN], ['D', 0.3, 2.25, -0.4, 0.45, 0, 1.6, 0xe2ded4], ['D', 0.3, 2.25, 0.45, 0.95, 0, 1.05, 0xe2ded4], ['D', 0.3, 2.25, 0.95, 1.5, 0, 0.5, 0xe2ded4],
    ['G', 0, 1.2, -0.4, 0.45, 0, 2.2, 0xe2ded4], ['G', 0, 1.2, 0.45, 0.88, 0, 1.2, 0xe2ded4],
    ['S', 7.05, 8.1, 3.05, 3.4, 0, 0.05, 0xeeebe4], ['S', 2.4, 3.9, 10.75, 10.93, 0, 0.7, 0x9aa3a6], ['S', 2.4, 3.9, 14.4, 14.58, 0, 0.7, 0x9aa3a6],
    ['S', 0.2, 8, 18, 19.5, -7, -1.4, 0x5b707c], ['S', 0, 8.1, 19.5, 19.62, -7.1, -1.2, 0xb4625a],
    ...bands.map(([F, z]) => [F, 0, z, 17.95, 18.15, 0, 0.14, 0xb4625a]),
    ['S', 1.7, 8, -0.4, 0.2, 1.7, 3.5, 0xc7b79f],
  ],
  rails: [...onS.rails, ...onK.rails, ['S', 2.45, 3.85, 10.93, 0.85, 0.65, 'bars', 0xb9bfc0], ['S', 2.45, 3.85, 14.58, 0.85, 0.65, 'bars', 0xb9bfc0]],
  hedges: [['S', 1.8, 5.4, 2.6, 0.8]],
  boards: [...onS.boards, ...onK.boards, ['D', 0.65, 1.9, 1.98, 4.9, 0.17, 'door'], ['D', 0.7, 1.85, 6.1, 8.8, 0.1, 'louvres'],
    ['S', 0, 8.5, 10.7, 17.95, 0.05, 'curtain'], ['K', 0, 6.7, 10.7, 17.95, 0.05, 'curtain'], ['K', 6.7, 13.4, 10.7, 17.95, 0.05, 'curtain'], ['D', 0, 2.54, 10.7, 17.95, 0.05, 'narrow'], ['G', 0, 1.2, 3.3, 17.95, 0.05, 'narrow'], ['L', 0, 2.48, 10.7, 17.95, 0.05, 'narrow'], ['S', 0.2, 8, 18.15, 19.5, -1.37, 'curtain']],
  pictures: { curtain: [340, 290, curtain], narrow: [100, 290, (g, w, h) => { ground(g, w, h, '#566c79'); (g.fillStyle = '#34424b'); for (let k = 0; k <= 2; k++) g.fillRect((w * k) / 2 - 1, 0, 2, h); for (let k = 0; k <= 7; k++) g.fillRect(0, (h * k) / 7 - 1, w, 2); }], louvres: [110, 220, louvres],
    door: [120, 280, (g, w, h) => { ground(g, w, h, '#e6dcc4'); (g.strokeStyle = '#b3a78c'), (g.lineWidth = 3); for (const x of [0.06, 0.54]) for (const [y, a] of [[0.04, 0.2], [0.28, 0.38], [0.7, 0.26]]) g.strokeRect(w * x, h * y, w * 0.4, h * a); (g.fillStyle = '#6b655a'), g.fillRect(w * 0.49, 0, 3, h); }] },
  street: [['clear', 'S', 4, 4, 6, 'tree'], ['orange', 'S', 9.2, 4.2, 1.3], ['mulberry', 'S', -1.4, 5.2, 0.35], ['bush', 'S', 6.8, 2.6, 0.9]],
};

const PEACH = 0xd3a57e, PALE = 0xd8c8aa, CONCRETE = 0xb9ac97;
const at = (k) => 4.6 + 3.4 * k, bays = [3.1, 6.3, 9.5, 12.8, 16];
function hippokrateio(g, w, h) {
  ground(g, w, h, '#cdbd9f'); (g.strokeStyle = '#a5957a'), (g.lineWidth = 8), g.strokeRect(4, 4, w - 8, h - 8);
  (g.fillStyle = '#84503c'), g.fillRect(w * 0.045, h * 0.45, w * 0.09, h * 0.12), g.fillRect(w * 0.078, h * 0.26, w * 0.024, h * 0.5);
  says(g, 'ΓΝΑ ΙΠΠΟΚΡΑΤΕΙΟ', w * 0.56, h * 0.62, w * 0.76, 'plain', h * 0.38, '#84503c', 800);
  // the small line above it has weathered beyond reading
  (g.fillStyle = 'rgba(156,106,82,.6)'); for (let k = 0; k < 17; k++) if (k % 6 !== 5) g.fillRect(w * (0.34 + 0.026 * k), h * 0.2, w * 0.015, h * 0.12);
}
const planks = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let x = 0; x < w; x += 12) g.fillRect(x, 0, 3, h); };
// The map plants the median of the avenue; in all twelve photographs it is a bare kerb.
const median = [-24, -16, -8, 0, 8, 16, 24, 32, 40].flatMap((u) => [18, 26].map((o) => ['clear', 'H', u, o, 6, 'tree']));
const sash = (n, shut, low) => (g, w, h) => {
  ground(g, w, h, '#e6e3da'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5d6f82'), f.addColorStop(1, '#2c3742');
  for (let k = 0; k < n; k++) (g.fillStyle = f), g.fillRect((w * k) / n + 5, 5, w / n - 10, h - 10);
  (g.fillStyle = '#e6e3da'), g.fillRect(0, h * low, w, 5);
  if (shut) { (g.fillStyle = '#d9d4c6'), g.fillRect(0, 0, w, h * shut), (g.fillStyle = '#b9b3a3'); for (let y = 5; y < h * shut; y += 6) g.fillRect(0, y, w, 1.5); }
};
const clinic = {
  name: 'sofias-chatzikosta hippokrateio', at: AT, seed: 18311, levels: 5, gf: 4.6, fh: 3.4, back: 0, first: 9, sun: true, paint: PALE, slab: [0.25, CONCRETE], worn: 0.35,
  ring: [[15.1, 40.7, 1], [19.1, 38.1, 2], [8.7, 22.3, 1], [24.4, 12, 0], [30.9, 21.9, 2], [27.8, 23.9, 2], [29.5, 26.5, 2], [30.8, 25.7, 2], [32.5, 28.3, 2], [33.4, 27.7, 2], [39.7, 37.3, 2], [29.1, 44.2, 2], [31.4, 47.6, 2], [23.2, 53, 0]],
  frames: { H: { wall: 2 }, W: { wall: 1 }, Y: { wall: 0 } },
  storeys: { 0: [[4.77, 'blind']], 2: [[18.78, 'blind']] },
  plain: [['H', 0, null, -0.8, 4.6, 0, PEACH, 0.4], ['W', 0, null, -0.8, 4.6, 0, PALE, 0.4], ['Y', 0, null, -0.8, 4.6, 0, PALE]],
  panes: [['H', 5.1, 9.4, 1.9, 3.8, 0.05, BIG, OFFICE, 4], ['H', 11, 13.6, 1.9, 3.8, 0.05, BIG, OFFICE, 2], ['H', 15.7, 18, 0.5, 3.6, 0.16, DOOR]],
  boxes: [
    ['H', 1, 18.1, at(0), at(3), 0, 0.03, PEACH],
    ...[0, 1, 2, 3].map((k) => ['H', 0.8, 18.3, at(k) - 0.2, at(k) + 0.05, 0, 1.3, CONCRETE]), ...[1, 4.7, 7.9, 11.1, 14.4, 18].map((u) => ['H', u - 0.05, u + 0.05, at(0), at(3) - 0.2, 1.1, 1.2, 0x7e8a82]),
    ['H', 14.3, 18.6, -0.8, 4.3, 0, 0.1, 0xd9c9ae], ['H', 15.4, 18.3, -0.4, 0.45, 0, 1.4, 0xb5b0a4],
    ['H', 14, 14.14, 1.4, 4.2, 0.1, 0.24, 0xd9ab22], ['H', 14, 18.75, 4.06, 4.2, 0.11, 0.25, 0xd9ab22],
    ...Array.from({ length: 10 }, (_, k) => ['H', 1.5 + 1.62 * k, 2.6 + 1.62 * k, 17.1, 17.22, 0, 0.03, 0x6f6655]), ...Array.from({ length: 10 }, (_, k) => ['H', 1.5 + 1.62 * k, 2.6 + 1.62 * k, 17.35, 17.47, 0, 0.03, 0x6f6655]),
    ...[2.9, 3.9, 15.3].map((u) => ['H', u - 0.32, u + 0.32, 15.05, 15.65, 0, 0.12, 0x6d8fb0]),
    ['H', 0, 18.75, 18, 18.25, 0, 0.35, CONCRETE], ['H', 1.2, 18.4, 18.2, 20.1, -7, -1.8, 0xded0b4],
    ...[4.1, 7.3, 13.6].map((u) => ['H', u, u + 0.7, at(1) + 0.1, at(1) + 0.75, 0.1, 0.45, 0xd2d1ca]), ...[4.4, 14.1].map((u) => ['H', u, u + 0.7, at(0) + 0.1, at(0) + 0.75, 0.1, 0.45, 0xd2d1ca]),
  ],
  rails: [...[0, 1, 2].map((k) => ['H', 0.85, 18.25, at(k) + 0.05, 0.95, 1.22, 'bars', 0x7b7d76]), ['H', 0.1, 18.7, 18.25, 0.8, 0.2, 'bars', 0x8b8c86], ['H', 1.3, 18.3, 20.1, 0.9, -1.9, 'bars', 0x8b8c86], ['H', 2, 14.6, -0.1, 1.9, 3, 'bars', 0x2b2a2a], ['H', 9, 18.4, -0.1, 0.95, 5.2, 'bars', 0x3f3a33]],
  boards: [...[1, 2, 3].flatMap((k) => bays.map((u) => (k === 3 && u > 4 && u < 15 ? ['H', u - 0.75, u + 0.75, at(2) + 0.95, at(2) + 2.6, 0.07, 'blinds'] : ['H', u - 0.7, u + 0.7, at(k - 1) + 0.1, at(k - 1) + 2.6, 0.07, 'french']))),
    ['H', 1.1, 3, 2, 3.7, 0.05, 'blinds'], ['H', 5, 14.2, 15.1, 16.6, 0.06, 'sign'], ['H', 14.5, 15.4, 2.9, 3.5, 0.13, 'plaque'], ['H', 0, 2, -0.1, 1.9, 3, 'grey'], ['H', 13.2, 14.5, 0, 1.6, 3.04, 'wood'], ['H', 14.65, 15.3, 1.35, 1.8, 3.04, '108'], ['H', 14.6, 16.2, 0, 1.95, 3, 'gate']],
  pictures: { french: [110, 196, sash(2, 0, 0.24)], blinds: [150, 165, sash(3, 0.5, 0.97)], sign: [690, 112, hippokrateio], plaque: [90, 60, (g, w, h) => { ground(g, w, h, '#e8e8e2'); (g.fillStyle = '#7b8790'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.15, h * (0.14 + 0.13 * k), w * 0.7, 3); (g.fillStyle = '#2c4a5c'), g.fillRect(0, h * 0.74, w, h * 0.26); }],
    grey: [160, 160, planks('#8d8a84', '#6c6963')], wood: [130, 160, planks('#a9804f', '#5d4226')], gate: [130, 160, planks('#2f2527', '#191314')], 108: plate(70, 48, '#e9e9e4', [['108', 0.54, 'plain', 32, '#33373b']]) },
  street: [...median, ['clear', 'H', 8.6, 2.8, 2, 'tree'], ['clear', 'H', -0.8, 4.2, 2, 'tree'], ['clear', 'H', 14, 3, 4, 'tree'], ['mulberry', 'H', 8, 1.9, 0.55], ['mulberry', 'H', 11.2, 1.9, 0.6], ['orange', 'H', 13.8, 2, 0.8], ['bush', 'H', 4, 2, 0.8], ['bush', 'H', 6, 2, 0.8], ['mulberry', 'H', 12.4, 4.2, 0.4]],
};

const SAND = 0xd6c6a8, STONE = 0xded2ba;
const fl = (k) => 4.8 + 3.3 * k;
function notices(g, w, h) {
  ground(g, w, h, '#2a1c1e'); for (let x = 0; x < 7; x++) for (let y = 0; y < 4; y++) if ((x * 3 + y * 5) % 7 !== 4) (g.fillStyle = ['#d9cfa8', '#c9cdd0', '#dcc26a', '#e3e0d6'][(x + y * 2) % 4]), g.fillRect(w * (0.03 + 0.138 * x), h * (0.05 + 0.235 * y), w * 0.115, h * 0.19);
}
const grille = (g, w, h) => { ground(g, w, h, '#2a2622'); (g.strokeStyle = '#6d6459'), (g.lineWidth = 2), g.beginPath(); for (let x = 0; x < w; x += 10) g.moveTo(x, h * 0.16), g.lineTo(x, h); for (let y = h * 0.16; y < h; y += h * 0.2) g.moveTo(0, y), g.lineTo(w, y); g.stroke(); (g.fillStyle = '#8d8170'); for (const x of [0, 0.27, 0.5, 0.73, 1]) g.fillRect(w * x - 3, 0, 6, h); g.fillRect(0, h * 0.14, w, 6); };
const mansion = {
  name: 'sofias-chatzikosta mansion', at: AT, seed: 18310, levels: 6, gf: 4.8, fh: 3.3, back: 0, first: 1, sun: true, paint: SAND, slab: [0.28, STONE],
  flats: { rail: 'bars', iron: 0xa79c88, cloth: false },
  ring: [[24.4, 12, 1], [41.3, 0.5, 1], [63.2, 23.2, 0], [50.5, 31.8, 2], [46, 26.3, 2], [36.4, 32.3, 0], [33.4, 27.7, 2], [33.1, 25.9, 2], [35.5, 24.9, 2], [32.3, 20.1, 2], [30.9, 21.9, 0]],
  frames: { B: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[1.2, 'blind'], [7.2, 'flats'], [14.2, 'blind'], [20.1, 'flats'], [20.44, 'blind']], 1: [[1, 'blind'], [8.4, 'flats'], [15.8, 'flats'], [23.2, 'flats'], [30.6, 'flats'], [31.54, 'blind']] },
  plain: [['B', 0, null, -0.8, 4.8, 0, 0xcabda3], ['E', 0, null, -0.8, 4.8, 0, 0xcabda3]],
  panes: [['B', 9.4, 12, fl(4) + 0.3, fl(4) + 2.6, 0.05, WINDOW, 0, 1, 5], ...[3, 9, 15, 21, 27].map((u) => ['E', u, u + 2, 1.6, 3.4, 0.05, WINDOW, 0, 1, 1])],
  boxes: [
    ...[1, 2, 3].map((k) => ['B', 9.1, 12.3, fl(k) + 0.75, fl(k) + 0.9, 0, 0.22, STONE]), ['B', 8.9, 12.5, fl(0) - 0.25, fl(0), 0, 0.9, STONE], ['B', 8.6, 12.8, fl(4) - 0.28, fl(4), 0, 1.1, STONE],
    ['B', 8.5, 8.8, -0.8, 4.4, 0, 0.35, 0xe2ddd0], ['B', 12.4, 12.7, -0.8, 4.4, 0, 0.35, 0xe2ddd0], ['B', 8.5, 12.7, 4.1, 4.5, 0, 0.4, 0xe2ddd0], ['B', 8.5, 12.7, -0.4, 0.4, 0, 1.3, 0xd4d0c6],
    ['B', -0.2, 20.44, fl(5) - 0.1, fl(5) + 0.2, 0, 0.9, STONE], ['E', 0, 31.6, fl(5) - 0.09, fl(5) + 0.19, 0, 0.7, STONE], ['B', 0, 20.44, fl(5) + 1.05, fl(5) + 1.2, 0.6, 0.85, STONE], ...[0.1, 8.2, 12.7, 19.9].map((u) => ['B', u, u + 0.4, fl(5) + 0.2, fl(5) + 1.05, 0.6, 0.85, STONE]),
    ['B', 0, 20.44, 4.55, 4.75, 0, 0.12, STONE],
  ],
  rails: [['B', 8.95, 12.45, fl(0), 0.9, 0.85, 'bars', STONE], ['B', 8.7, 12.7, fl(4), 0.95, 1.05, 'bars', STONE], ['B', 0.1, 20.3, fl(5) + 0.2, 0.85, 0.72, 'bars', STONE], ['B', 0, 9.4, -0.1, 1.7, 3, 'bars', 0x8d857a], ['B', 9.6, 13.9, -0.1, 1.6, 3, 'bars', 0x8d857a], ['B', 14.1, 20.4, -0.1, 1.7, 3, 'bars', 0x8d857a]],
  cloths: [...[1, 2, 3].map((k) => ['B', 1.4, 7, fl(k) - 0.3, 1.2, 0.4, 0x2b3a5c]), ['B', 14.4, 19.9, fl(4) - 0.3, 1.2, 0.4, 0x2b4a86]],
  boards: [...[1, 2, 3, 4].map((k) => ['B', 9.4, 12, fl(k - 1) + 0.95, fl(k - 1) + 2.6, 0.05, 'four']), ['B', 2.4, 4.6, 1.9, 3.5, 0.05, 'four'], ['B', 14.4, 16.2, 1.9, 3.5, 0.05, 'four'], ['B', 8.9, 12.3, 0.4, 4.05, 0.05, 'grille', 0.05], ['B', 6.4, 9.3, 0.3, 1.75, 3.06, 'notices'], ['B', 0.3, 0.8, 3.5, 3.9, 0.05, 'blue']],
  pictures: { four: [220, 140, sash(4, 0.38, 0.97)], grille: [300, 320, grille], notices: [320, 160, notices], blue: [50, 40, (g, w, h) => { ground(g, w, h, '#2c4f9a'); (g.fillStyle = '#dfe5f0'), g.fillRect(6, 9, 38, 4), g.fillRect(6, 18, 38, 4), g.fillRect(10, 27, 28, 4); }] },
  street: [['clear', 'B', 9.3, 5.5, 2, 'tree'], ['clear', 'B', 19.6, 4.2, 2, 'tree'], ['mulberry', 'B', 14, 5.2, 0.85], ['orange', 'B', 6.9, 1.8, 0.9], ['bush', 'B', 3.6, 1.8, 1], ['bush', 'B', 17.6, 1.8, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '26_23': { 24012: block, 26341: red, 18311: clinic, 18310: mansion } };
