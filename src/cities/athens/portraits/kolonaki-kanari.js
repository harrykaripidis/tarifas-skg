// Πλατεία Κολωνακίου with Κανάρη, measured on panoramas of April and May 2022 (Mapillary 1186070408907910, 423028346383747, 164828719308286, 957692868265611, 540143127509153, 663245238305563, 334648872178659, 618626933163547).
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [482, -162];
/** More layers of the wall shader: doors to a balcony, a shutter that is down. */
const FRENCH = 3, SHUTTER = 14;
const range = (n) => Array.from({ length: n }, (_, k) => k);

const CONCRETE = 0xdedcd5, MAROON = 0x54303a, TEAL = 0x5d8480, MARBLE = 0x85878a, NIGHT = 0x1d1c1d, BEIGE = '#c3ae96';
/** An awning with something written on it is a board that hangs steeply: a cloth has no letters. */
function piatsa(g, w, h) {
  ground(g, w, h, BEIGE), (g.fillStyle = '#2a2726'), g.fillRect(0, 0, w, h * 0.11), says(g, 'Grill & Cook', w * 0.52, h * 0.06, w * 0.4, 'didot', h * 0.1, '#d9cfc0', 400);
  g.strokeStyle = '#3a3532', g.lineWidth = 4, g.beginPath(), g.arc(w / 2, h * 0.41, h * 0.22, 0, 7), g.stroke(), g.lineWidth = 1.5, g.beginPath(), g.arc(w / 2, h * 0.41, h * 0.2, 0, 7), g.stroke();
  says(g, 'PIATSA', w / 2, h * 0.4, h * 0.36, 'tight', h * 0.14, '#3a3532'), says(g, 'KOLONAKI', w / 2, h * 0.52, h * 0.2, 'plain', h * 0.045, '#3a3532');
  for (const [x, a, c] of [[0.18, 'Ψητά', 'Μαγειρευτά'], [0.82, 'Κοτόπουλα', 'Σούβλας']]) {
    (g.fillStyle = '#c8202c'), g.beginPath(), g.arc(w * x, h * 0.3, h * 0.105, 0, 7), g.fill(), (g.fillStyle = '#2b1512'), g.fillRect(w * x - 6, h * 0.24, 5, h * 0.13), g.fillRect(w * x + 3, h * 0.24, 5, h * 0.13), says(g, 'Coca-Cola', w * x, h * 0.3, h * 0.19, 'brush', h * 0.07, '#fff');
    says(g, a, w * x, h * 0.51, w * 0.3, 'didot', h * 0.1, '#3a3532'), says(g, c, w * x, h * 0.61, w * 0.3, 'didot', h * 0.1, '#3a3532');
  }
  says(g, 'Delivery', w / 2, h * 0.74, w * 0.2, 'didot', h * 0.07, '#3a3532', 400), (g.fillStyle = '#8f7d68'), g.fillRect(0, h * 0.89, w, 2);
  for (let x = 0; x < w; x += 26) (g.fillStyle = '#6d5f50'), g.beginPath(), g.ellipse(x + 13, h, 13, 6, 0, Math.PI, 0), g.fill();
}
function germanos(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#e9e9ee'), f.addColorStop(0.55, '#dadbe6'), f.addColorStop(1, '#3f4a96'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  g.strokeStyle = '#cf1f3a', g.lineWidth = h * 0.16, g.beginPath(), g.arc(w * 0.27, h * 0.48, h * 0.27, 0.1, 5.5), g.stroke(), (g.fillStyle = '#cf1f3a'), g.fillRect(w * 0.27, h * 0.41, h * 0.34, h * 0.14);
  says(g, 'ΓΕΡΜΑΝΟΣ', w * 0.66, h * 0.48, w * 0.56, 'plain', h * 0.42, '#2a2f63');
}
const traders = (g, w, h) => { ground(g, w, h, '#e9eef0'); g.strokeStyle = '#1f8fb0', g.lineWidth = 6, g.beginPath(), g.arc(w * 0.15, h * 0.42, h * 0.2, 0, 7), g.stroke(), says(g, 'TradersTrust', w * 0.6, h * 0.42, w * 0.68, 'plain', h * 0.3, '#2b6e8c', 500), (g.fillStyle = '#6fa3a0'), g.fillRect(0, h * 0.8, w, h * 0.2); };

const DECK = 1.75, up = (k) => 8.4 + k * 2.9;
const cookhouse = {
  name: 'kolonaki-kanari cookhouse', at: AT, seed: 22292, levels: 6, gf: 8.4, fh: 2.9, back: 0, first: 9, style: 5, paint: CONCRETE,
  // the walls behind the balconies on the square lie 1.2 m further in than the blank wall at the corner
  ring: [[-9.7, 2.8, 1], [-2.7, 3.9, 1], [1.12, 9.9, 1], [0.1, 10.54, 1], [9.39, 25.14, 0], [-7.4, 35.3, 2], [-9.5, 36.1, 2], [-12.7, 29.4, 2], [-10.8, 28.5, 2], [-12.9, 23.8, 0]],
  frames: { K: { wall: 0 }, V: { wall: 1 }, J: { wall: 2 }, L: { wall: 3 }, phones: { wall: 1, from: [1.3, -2.2], to: [5.75, -2.2] }, cheek: { wall: 1, from: [1.3, 0], to: [1.3, -2.2] }, hall: { wall: 0, from: [0.73, -2.5], to: [7.09, -2.5] }, end: { wall: 0, from: [7.09, -2.5], to: [7.09, 0] } },
  storeys: { 0: [[5.9, 'blind', { tint: MAROON }], [7.09, 'blind']], 1: [[2.5, 'blind', { tint: MAROON }], [7.11, 'blind']], 2: [[1.2, 'blind']], 3: [[17.31, 'blind', { tint: MAROON }]] },
  plain: [
    ['V', 0, null, 5.2, 8.4, 0, CONCRETE], ['V', 0, 1.3, -0.8, 5.2, 0, 0xe4e3df], ['J', 0, null, -0.8, 8.4, 0, CONCRETE], ['L', 0, null, 4.3, 8.4, 0, 0xc9c8c2], ['L', 0, null, -0.8, 4.3, 0, NIGHT], ['K', 0, null, 5.2, 8.4, 0, CONCRETE],
    ['phones', 0, null, -0.8, 5.3, 0, 0xdedddb], ['cheek', 0, null, -0.8, 5.3, 0, 0xe4e3df], ['hall', 0, null, -0.8, 5.3, 0, 0x8d8c89], ['end', 0, null, -0.8, 5.3, 0, 0x6f6e6c],
  ],
  panes: [
    ...range(5).flatMap((k) => [['L', 0.4, 7.8, up(k) + 0.1, up(k) + 2.4, 0.04, BIG, OFFICE, 2, k + 1], ['L', 8.6, 16.8, up(k) + 0.1, up(k) + 2.4, 0.04, BIG, OFFICE, 2, k + 1], ['V', 0.2, 2.35, up(k) + 0.95, up(k) + 2.25, 0.04, BIG, OFFICE, 1, k + 1], ['K', 0.5, 5.6, up(k) + 0.1, up(k) + 2.4, 0.04, BIG, OFFICE, 2, k + 1]]),
    ['L', 2.2, 16.9, 5.1, 7.7, 0.04, BIG, OFFICE, 4], ['K', 0.6, 2.9, 5.5, 7.8, 0.04, BIG, OFFICE], ['K', 3.3, 5.7, 5.5, 7.8, 0.04, BIG, OFFICE],
    ['L', 2.3, 5, 0.25, 3.35, 0.05, BIG, SMALL], ['L', 5.4, 7.7, 0.25, 3.35, 0.05, BIG, SMALL], ['L', 8.4, 10, 0, 2.6, 0.05, DOOR], ['L', 0.1, 1.8, 0, 3.3, 0.05, BIG, CAFE], ['L', 10.6, 16.6, 0, 2.7, 0.05, BIG, CAFE, 2],
    ['phones', 0.4, 4.2, 0.15, 3.15, 0.05, BIG, SMALL, 2], ['hall', 0.2, 2, 0.1, 4.6, 0.05, BIG, CLOTHES], ['hall', 2.4, 4.4, 0, 2.9, 0.05, DOOR],
  ],
  boxes: [
    ...range(6).flatMap((k) => [['L', 0, 17.25, up(k) - 0.42, up(k), 0, DECK, CONCRETE], ['K', -0.05, 6.4, up(k) - 0.42, up(k), 0, 1.35, CONCRETE]]),
    // the thin posts that hold the balconies from the first floor to the roof
    ...[0.05, 4.3, 8.6, 12.9, 17.1].map((u) => ['L', u, u + 0.12, 7.98, 23.1, DECK, DECK + 0.1, 0xe9e8e4]), ...[-0.05, 3.1, 6.25].map((u) => ['K', u, u + 0.12, 7.98, 23.1, 1.35, 1.45, 0xe9e8e4]), ['L', 8.1, 8.25, 8.4, 22.5, 0, DECK - 0.1, 0xcfcdc7],
    ...range(5).flatMap((k) => [['V', 0.1, 2.45, up(k) + 0.05, up(k) + 0.95, 0, 0.05, TEAL], ['V', 0, 2.5, up(k) - 0.2, up(k) + 0.05, 0, 0.12, CONCRETE], ['V', 1.6, 2.3, up(k) + 0.35, up(k) + 0.9, 0.05, 0.4, 0xd9d8d2]].slice(0, k === 1 ? 3 : 2)),
    ['V', 2.5, 2.62, 8.4, 23.8, 0, 0.1, 0xc4c2bb], ['V', 2.5, 7.1, 8.28, 8.4, 0, 0.06, 0x9d9b95], ['V', 2.5, 7.11, 22.9, 23.8, -0.3, 0, CONCRETE], ['V', 0.05, 2.45, 5.2, 6.1, 0, 0.05, MAROON],
    ['L', 0, 17.3, 4.3, 4.66, 0, 2.5, 0xcfccc4], ['V', 0, 2.5, 4.3, 4.66, 0, 1.3, 0xcfccc4], ...[2, 5.6, 9.4, 13.1, 16.7].map((u) => ['L', u, u + 0.4, 4.66, 8.1, 0, 0.3, CONCRETE]),
    ['K', 0, 6.4, 5.1, 5.4, 0, 1.3, CONCRETE], ['K', 0, 6.4, 5.4, 6.1, 1.24, 1.28, 0xa6bdb6], ['K', 6.4, 7.09, 5.1, 8.4, 0, 0.5, CONCRETE], ['K', 0.05, 6.3, 7.9, 7.96, 0, 1.3, 0xbfdcc8],
    ['V', 6.45, 7.05, -0.8, 5.2, -0.7, -0.05, MARBLE], ['K', 5.7, 6.7, -0.8, 5.2, -0.75, 0.1, MARBLE],
    ['phones', 0, 4.45, 3.2, 4.15, 0, 0.2, 0xdedee6], ['hall', 2.2, 4.8, 3.1, 4.7, 0, 0.15, NIGHT], ['hall', 4.8, 5.1, -0.6, 4.7, 0, 0.2, 0xcac6bd],
    ['L', 1.85, 7.95, 3.4, 4.25, 0, 0.16, 0x121213], ['L', 1.85, 2.25, -0.6, 3.4, 0, 0.14, 0x121213], ['L', 5.05, 5.35, -0.6, 3.4, 0, 0.14, 0x121213], ['L', 7.75, 8.15, -0.6, 4.25, 0, 0.16, 0xc9c8c2],
    ['L', 2.7, 4.6, 0.3, 0.9, 0.08, 0.11, 0xd9c81f], ['L', 3.2, 4.4, 1.5, 2.3, 0.08, 0.11, 0xd9c81f], ['L', 6.2, 7.2, 1.3, 2.1, 0.08, 0.11, 0xd9c81f],
    ['L', 10.35, 16.85, 1.75, 4.05, 2.12, 2.17, 0xb9a48c], ['L', 10.35, 10.41, 3, 4.05, 0, 2.12, 0xb9a48c], ['L', 16.79, 16.85, 3, 4.05, 0, 2.12, 0xb9a48c],
  ],
  floors: [['V', [[1.3, 0], [7.11, 0], [5.75, -2.2], [1.3, -2.2]], 5.22, false, 0xb9b8b2], ['K', [[0, 0], [7.09, 0], [7.09, -2.5], [0.73, -2.5]], 5.24, false, 0xb9b8b2]],
  rails: [...range(5).flatMap((k) => [['L', 0.1, 17.15, up(k), 0.95, DECK - 0.03, 'bars', 0xf0efea], ['K', 0, 6.3, up(k), 0.95, 1.32, 'bars', 0xf0efea]]), ['L', 0.1, 17.15, 22.9, 0.8, DECK - 0.03, 'bars', 0xf0efea]],
  hedges: [['L', 9.6, 16.9, 4.3, 0.85], ['L', 9.8, 16.7, 4.8, 0.8]],
  boards: [
    ['L', 10.36, 16.84, 1.76, 4.04, 2.19, 'awning', 0.1], ['phones', 0.02, 4.43, 3.22, 4.13, 0.22, 'phones', 0.5], ['V', 0.1, 1.2, 0.2, 2.75, 0.03, 'poster', 0.15],
    ['L', 1.9, 7.9, 3.42, 4.23, 0.18, 'capsules', 0.3], ['hall', 2.25, 4.75, 3.15, 4.65, 0.17, 'sun', 0.3],
    ...[[6.1, 8.9], [9.9, 12.6], [13.6, 16.2]].map(([a, z]) => ['L', a, z, 6.35, 7.6, 0.06, 'traders', 0.1]), ['V', 0.15, 2.35, 6.4, 7.7, 0.04, 'traders', 0.1], ['L', 0.6, 3, 11.35, 12.2, DECK + 0.02, 'helmos'], ['K', 3.3, 6.1, 12.7, 13.7, 1.37, 'finance'],
  ],
  pictures: {
    awning: [640, 226, piatsa], phones: [480, 98, germanos], traders: [220, 100, traders],
    poster: [100, 232, (g, w, h) => { ground(g, w, h, '#e6e6ea'); g.strokeStyle = '#cf1f3a', g.lineWidth = 8, g.beginPath(), g.arc(w * 0.3, h * 0.2, 12, 0.1, 5.5), g.stroke(), (g.fillStyle = '#b9bcc9'); for (let k = 0; k < 9; k++) g.fillRect(12 + ((k * 23) % 40), h * (0.38 + k * 0.06), 34, 3); }],
    capsules: [560, 76, (g, w, h) => { ground(g, w, h, '#121213'), says(g, 'NESPRESSO', w * 0.55, h * 0.5, w * 0.36, 'thin', 38, '#e9e6df'); for (const x of [0.12, 0.93]) (g.fillStyle = '#e9e6df'), g.fillRect(w * x - 15, h * 0.26, 30, 34), says(g, 'N', w * x, h * 0.5, 24, 'didot', 28, '#121213'); }],
    sun: [200, 120, (g, w, h) => { ground(g, w, h, '#c9c3b8'), (g.fillStyle = '#17120f'), g.fillRect(0, h * 0.42, w, h), (g.fillStyle = '#e2622a'), g.beginPath(), g.ellipse(w / 2, h * 0.7, 48, 25, 0, 0, 7), g.fill(), (g.fillStyle = '#f0b43c'), g.beginPath(), g.ellipse(w / 2, h * 0.7, 30, 13, 0, 0, 7), g.fill(), says(g, 'STOA', w / 2, h * 0.22, 100, 'didot', 24, '#4a4038'); }],
    helmos: plate(200, 76, '#4d4c55', [['HELMOS', 0.5, 'plain', 38, '#dcd9dd']]), finance: plate(230, 82, '#d8d2b4', [['Business Finance', 0.24, 'didot', 21, '#6a5836'], ['ISO Certification', 0.52, 'didot', 21, '#6a5836'], ['Law', 0.8, 'didot', 21, '#6a5836']]),
  },
  glows: [['V', 3.5, -1, 3.2, 2, 2.1, 2.3], ['L', 5, 1.4, 3, 2.4, 2, 1.4], ['L', 13.5, 1.6, 3.4, 2.7, 1.9, 1.1], ['K', 3, -1, 2.8, 2, 1.9, 1.7]],
};

const SCALLOP = 0xd3d0c9, fl = (k) => 5.6 + k * 2.9;
const bread = {
  name: 'kolonaki-kanari bread', at: AT, seed: 22282, levels: 7, gf: 5.6, fh: 2.9, back: 0, first: 9, style: 5, paint: 0x8f8c87,
  ring: [[-18.4, 1.5, 1], [-9.7, 2.8, 0], [-12, 17.8, 0], [-20.7, 16.5, 0]],
  frames: { K: { wall: 0 } },
  storeys: { 0: [[8.8, 'blind']] },
  plain: [['K', 0, null, -0.8, 5.6, 0, 0x171516]],
  panes: [...range(6).map((k) => ['K', 0.4, 8.4, fl(k) + 0.1, fl(k) + 2.4, 0.04, BIG, k < 2 ? CLOTHES : OFFICE, 3, k + 1]), ['K', 0.4, 4.2, 0, 2.7, 0.04, BIG, CAFE], ['K', 4.5, 8.4, 0, 2.7, 0.04, BIG, CAFE]],
  boxes: [
    ['K', 1, 8.8, 5, 5.75, 0, 1.9, 0xaaa299], ['K', 0, 1, 5.2, 5.6, 0, 1, 0xaaa299], ['K', 0.2, 8.7, 8.45, 9.75, 1.1, 1.2, 0x1d2350], ['K', 0, 8.8, 8.5, 8.8, 0, 1.1, SCALLOP],
    ...[2, 3, 4, 5].flatMap((k) => [['K', 0.05, 8.75, fl(k) - 0.05, fl(k) + 0.85, 1.1, 1.25, SCALLOP], ['K', 0.05, 8.75, fl(k) - 0.3, fl(k) - 0.05, 0, 1.25, SCALLOP], ...range(5).flatMap((j) => [['K', 0.2 + j * 1.74, 1.64 + j * 1.74, fl(k) - 0.44, fl(k) - 0.3, 1, 1.25, SCALLOP], ['K', 0.45 + j * 1.74, 1.39 + j * 1.74, fl(k) - 0.56, fl(k) - 0.44, 1, 1.25, SCALLOP]])]),
    ['K', 0.05, 8.75, 23, 24.2, 0.9, 1.25, SCALLOP], ['K', 0.05, 8.75, 23, 23.3, 0, 0.9, SCALLOP], ['K', 0, 0.35, 5.6, 23.5, 0, 0.9, 0xb9b6af], ['K', 8.45, 8.8, 5.6, 23.5, 0, 0.9, 0xb9b6af], ['K', 0, 8.8, 3.18, 3.36, 0.1, 0.2, 0xa81d28],
  ],
  cloths: [['K', 2.3, 7.8, 8.4, 1.7, 1.6, 0xa99a86]],
  rails: [['K', 0.2, 2.2, 5.75, 0.95, 1.7, 'bars', 0xb9bab6], ['K', 0.1, 8.7, fl(2) + 0.85, 0.3, 1.2, 'bars', 0xe6e5e0]],
  boards: [['K', 1.2, 7.6, 2.95, 3.7, 0.22, 'pain', 0.6], ['K', 0.2, 6.2, 8.5, 9.7, 1.22, 'deal', 0.1], ['K', 6.2, 8.7, 8.5, 9.7, 1.22, 'developer', 0.1], ['K', 0.9, 7.2, fl(2) - 0.02, fl(2) + 0.8, 1.27, 'paliou', 0.1], ['K', 4.4, 6.4, 7, 7.4, 1.76, 'loukia'], ...[0.4, 4.5].flatMap((u) => [['K', u, u + 3.9, fl(4) - 2, fl(4) - 0.6, 1.15, 'figura'], ['K', u, u + 3.9, fl(5) - 2, fl(5) - 0.6, 1.15, 'eonia']])],
  pictures: {
    pain: plate(560, 66, '#171516', [['Le Pain Quotidien', 0.5, 'slab', 54, '#e6e3dd']]), deal: [440, 88, (g, w, h) => { ground(g, w, h, '#1d2350'), says(g, 'newdeal', w * 0.5, h * 0.62, w * 0.5, 'fat', 52, '#f1f1f4'), says(g, 'Real Estate Group', w * 0.5, h * 0.17, w * 0.4, 'plain', 17, '#d7d9e6'), (g.fillStyle = '#d3202e'), g.beginPath(), g.moveTo(w * 0.475, h * 0.42), g.lineTo(w * 0.52, h * 0.42), g.lineTo(w * 0.5, h * 0.62), g.fill(); }],
    developer: [184, 88, (g, w, h) => { ground(g, w, h, '#e9e8ec'), (g.fillStyle = '#c3202c'), g.fillRect(0, h * 0.72, w, h * 0.28), says(g, 'A', w * 0.42, h * 0.38, 50, 'fat', 50, '#c3202c'), says(g, 'V', w * 0.6, h * 0.38, 50, 'fat', 50, '#26306a'), says(g, 'DEVELOPER', w / 2, h * 0.87, w * 0.6, 'plain', 14, '#fff'); }],
    paliou: plate(440, 58, '#d3d0c9', [['Ilia Paliou', 0.52, 'slab', 46, '#2b2a2a']]), loukia: plate(160, 32, '#a99a86', [['LOUKIA', 0.52, 'thin', 24, '#5b5046']]),
    figura: [230, 88, (g, w, h) => { ground(g, w, h, '#bdbab4'), (g.fillStyle = '#c03a55'), g.fillRect(40, 26, 26, 9), g.fillRect(49, 17, 9, 27), says(g, 'Figura', w * 0.6, h * 0.4, w * 0.5, 'round', 40, '#5a5f66'), (g.fillStyle = '#c03a55'), g.fillRect(w * 0.42, h * 0.62, w * 0.36, 6); }],
    eonia: [230, 88, (g, w, h) => { ground(g, w, h, '#b9b6b1'), says(g, 'EONIA', w * 0.52, h * 0.45, w * 0.74, 'thin', 54, '#6b6a68'), (g.fillStyle = '#c9707f'), g.beginPath(), g.ellipse(w * 0.4, h * 0.46, 11, 8, 0.4, 0, 7), g.fill(); }],
  },
  glows: [['K', 4.4, 1.2, 3.6, 2.8, 1.8, 0.9]],
};

const CREAM = 0xf6efdc, st = (k) => 4 + k * 3.1, KW = 20.72, AW = 11.33;
/** Pots on a balcony and what hangs from them, before the dark room behind. */
const leaves = (g, w, h) => {
  ground(g, w, h, '#4b4a42'); let s = 9; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < w * 1.6; k++) { const x = w * r(), top = 0.3 + 0.28 * Math.sin(x * 0.12) ** 2; (g.fillStyle = ['#5f7f38', '#7f9c4b', '#46602c', '#93ab5c'][k % 4]), g.beginPath(), g.ellipse(x, h * (1 - r() * (1 - top)), 4, 2.6, 3 * r(), 0, 7), g.fill(); }
};
const logo = (g, x, y, r) => { g.strokeStyle = '#dfe0ec', g.lineWidth = r * 0.2, g.beginPath(), g.arc(x, y, r, 0.4, 5.2), g.stroke(), g.beginPath(), g.moveTo(x - r, y), g.lineTo(x + r, y - r * 0.2), g.stroke(); for (const d of [-0.5, 0, 0.5]) g.beginPath(), g.arc(x + d * r, y - r * 1.4, r * 0.12, 0, 7), g.stroke(); };
const atelier = {
  name: 'kolonaki-kanari atelier', at: AT, seed: 16523, levels: 6, gf: 4, fh: 3.1, back: 0, first: 9, style: 5, paint: CREAM,
  ring: [[-14, -36, 2], [-18.3, -33.7, 2], [-15.1, -27.9, 2], [-13.2, -28.9, 2], [-11.6, -25.9, 2], [-10.2, -26.6, 0], [-4.5, -16.1, 1], [-14.4, -10.6, 1], [-34.9, -13.6, 2], [-34.5, -16.3, 1], [-37.7, -16.4, 2], [-43.7, -26.8, 2], [-31, -33.7, 2], [-29.3, -30.6, 2], [-25.9, -32.5, 2], [-29.5, -41.1, 0], [-30.7, -43.2, 2], [-20.9, -48.6, 2]],
  frames: { A: { wall: 6 }, K: { wall: 7 }, a: { wall: 6, from: [1.4, -3], to: [AW, -3] }, k: { wall: 7, from: [0, -3], to: [19.3, -3] }, west: { wall: 7, from: [0, 0], to: [0, -3] }, east: { wall: 6, from: [AW, -3], to: [AW, 0] } },
  storeys: { 6: [[AW, 'blind']], 7: [[KW, 'blind']] },
  plain: [['a', 0, null, -0.8, 4, 0, 0xddd3bd], ['k', 0, null, -0.8, 4, 0, 0xddd3bd], ['west', 0, null, -0.8, 4, 0, 0xddd3bd], ['east', 0, null, -0.8, 4, 0, 0xddd3bd]],
  panes: [
    ...range(5).flatMap((k) => [['A', 0.9, 9.9, st(k) + 0.03, st(k) + 2.8, 0.03, FRENCH, 0, 3, k + 1], ['K', 0.6, 17, st(k) + 0.03, st(k) + 2.8, 0.03, FRENCH, 0, 6, k + 1], ['K', 18.2, 19.9, st(k) + 1, st(k) + 2.4, 0.04, k % 2 ? SHUTTER : SHOP, 0, 1, k + 1]]),
    ['a', 0.3, 2, 0, 2.75, 0.05, DOOR], ['a', 2.6, 4.6, 0.6, 2.9, 0.05, BIG, OFFICE], ['a', 5, 9.6, 0.6, 2.9, 0.05, BIG, OFFICE, 2], ['k', 16.2, 19, 0.6, 2.9, 0.05, BIG, OFFICE], ['k', 12.6, 15.7, 0.6, 2.9, 0.05, BIG, OFFICE], ['k', 8.6, 11.6, 0, 2.8, 0.05, BIG, OFFICE, 2], ['k', 0.8, 5, 0.1, 2.75, 0.05, BIG, SMALL], ['k', 6.1, 7.7, 0.1, 2.75, 0.05, SHOP, SMALL],
  ],
  boxes: [
    ...range(6).flatMap((k) => [['A', 0.6, 10.5, st(k) - 0.32, st(k), 0, 1.3, CREAM], ['K', 0, 17.4, st(k) - 0.32, st(k), 0, 1.4, CREAM]]), ...range(5).flatMap((k) => [['A', 0.6, 10.5, st(k) + 0.96, st(k) + 1.04, 1.18, 1.3, CREAM], ['K', 0, 17.4, st(k) + 0.96, st(k) + 1.04, 1.28, 1.4, CREAM]]),
    ...[0.1, 3.6, 7.3, 10.75].map((u) => ['A', u, u + 0.5, -0.8, 4, -0.5, -0.02, CREAM]), ...[0.05, 5.5, 11.8, 17.9].map((u) => ['K', u, u + 0.7, -0.8, 4, -0.7, -0.02, CREAM]),
    ['a', 2.2, 9.93, 3, 3.75, 0, 0.2, 0x202026], ['a', 0, 2.2, 3, 3.75, 0, 0.2, 0x202026], ['a', 0, 9.93, 2.94, 3, 0, 0.21, 0xb3202c], ['k', 12.4, 19.5, 3, 3.75, 0, 0.2, 0x202026], ['k', 12.4, 19.5, 2.94, 3, 0, 0.21, 0xb3202c],
    ['k', 0, 8, 2.8, 3.8, 0, 0.18, 0x131315], ['k', 0, 0.8, -0.6, 2.8, 0, 0.18, 0x131315], ['k', 5, 6.1, -0.6, 2.8, 0, 0.18, 0x131315], ['k', 7.7, 8.1, -0.6, 2.8, 0, 0.18, 0x131315], ...range(6).flatMap((j) => [[5.3, 5.8], [7.72, 8.08]].map(([a, z]) => ['k', a, z, 0.1 + j * 0.44, 0.32 + j * 0.44, 0.18, 0.2, 0xeceae4])),
    ['k', 8.2, 8.5, -0.6, 3.1, 0, 0.12, 0xb59a7c], ['k', 11.7, 12, -0.6, 3.1, 0, 0.12, 0xb59a7c], ['k', 8.2, 12, 2.9, 3.1, 0, 0.12, 0xb59a7c],
    // trellis at the two ends of the fourth floor
    ...[[0.7, 2.5], [8.6, 10.4]].map(([a, z]) => ['A', a, z, st(3) + 1.04, st(3) + 2.78, 1.2, 1.25, 0xd5d0c2]), ...[5.6, 7.6].map((u) => ['A', u, u + 0.1, 20.4, 22.6, -2, -1.9, 0x8d8371]), ['A', 5.6, 7.7, 22.6, 22.75, -2, -1.9, 0x8d8371],
  ],
  floors: [['A', [[0, 0], [AW, 0], [AW, -3], [1.4, -3]], 3.98, false, 0xd8cfba], ['K', [[0, 0], [KW, 0], [19.3, -3], [0, -3]], 3.96, false, 0xd8cfba]],
  cloths: [['A', 0.9, 10.3, st(2) + 2.75, 1.2, 0.5, 0x7d8894], ['A', 2.6, 8.5, st(3) + 2.75, 1.1, 0.5, 0x4d6a94], ['A', 0.9, 10.2, st(4) + 2.8, 1.2, 0.4, 0x35508f], ['K', 0.5, 8, st(3) + 2.75, 1.2, 0.6, 0x35508f]],
  rails: [...range(5).flatMap((k) => [['A', 0.6, 10.5, st(k), 0.96, 1.26, 'bars', 0xf4eedd], ['K', 0, 17.4, st(k), 0.96, 1.36, 'bars', 0xf4eedd]]), ['A', 0, AW, 19.5, 1, 1.26, 'bars', 0xf4eedd], ['K', 0, KW, 19.5, 1, 1.36, 'bars', 0xf4eedd]],
  boards: [['A', 0.8, 10.2, st(1) + 1.75, st(1) + 2.75, 1.34, 'stylianos', 0.05], ['A', 0.9, 10.2, st(1) + 0.62, st(1) + 1.32, 1.33, 'leaves'], ['K', 6, 16, st(1) + 0.75, st(1) + 1.3, 1.43, 'leaves'], ['K', 4.6, 17.2, st(1) + 1.7, st(1) + 2.74, 1.44, 'stylianos', 0.05], ['K', 0.2, 4.2, st(1) + 1.4, st(1) + 2.74, 1.44, 'osteo', 0.05], ['K', 0.2, 4.4, st(0) + 1.1, st(0) + 2.75, 1.44, 'skin', 0.05],
    ['a', 2.3, 7.7, 3.03, 3.72, 0.22, 'euro', 0.5], ['k', 13, 18.4, 3.03, 3.72, 0.22, 'euro', 0.5], ['k', 1, 5.6, 2.85, 3.75, 0.2, 'sephora', 0.6]],
  pictures: {
    stylianos: [640, 68, (g, w, h) => { ground(g, w, h, '#23275a'), says(g, 'STYΛIANOS', w * 0.17, h * 0.38, w * 0.24, 'thin', 34, '#e3e4ee'), says(g, 'ATELIER', w * 0.19, h * 0.78, w * 0.14, 'thin', 17, '#e3e4ee'), logo(g, w * 0.93, h * 0.58, 17); }],
    leaves: [512, 40, leaves],
    osteo: plate(260, 88, '#2b53a8', [['osteophysiolab', 0.4, 'plain', 32, '#fff'], ['PHYSIOTHERAPY', 0.76, 'plain', 14, '#dfe6f5']]), skin: [260, 102, (g, w, h) => { ground(g, w, h, '#2f4a8c'), says(g, 'URBANE SKIN', w * 0.5, h * 0.5, w * 0.8, 'thin', 36, '#eef0f6'), (g.strokeStyle = '#eef0f6'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.7, h * 0.5, 40, 0, 7), g.stroke(); }],
    euro: [480, 62, (g, w, h) => { ground(g, w, h, '#202026'), says(g, 'EUROBANK', w * 0.58, h * 0.52, w * 0.4, 'plain', 32, '#e8e8ec', 500), (g.fillStyle = '#d3202e'), g.beginPath(), g.moveTo(w * 0.2, h * 0.8), g.lineTo(w * 0.24, h * 0.2), g.lineTo(w * 0.28, h * 0.8), g.lineTo(w * 0.255, h * 0.8), g.lineTo(w * 0.24, h * 0.48), g.lineTo(w * 0.225, h * 0.8), g.fill(); }],
    sephora: plate(420, 82, '#131315', [['SEPHORA', 0.52, 'plain', 58, '#f2f1ee']]),
  },
  glows: [['a', 5, 1.4, 3, 1.8, 1.9, 2.1], ['k', 15.5, 1.4, 3, 1.8, 1.9, 2.1], ['k', 3.4, 1.4, 3.2, 2.7, 2.2, 1.8]],
};

const GREEN = 0x5c675f, WHITE = 0xe7e5df, SALON = 10.88, sa = (k) => 5.3 + k * 3.1;
const salon = {
  name: 'kolonaki-kanari salon', at: AT, seed: 16517, levels: 6, gf: 5.3, fh: 3.1, back: 0, first: 9, style: 5, paint: 0x8a8880,
  ring: [[-9.5, -45.8, 0], [-7.7, -42.8, 0], [-7, -43.2, 0], [5, -21.4, 1], [-4.5, -16.1, 0], [-10.9, -27.8, 2], [-9.8, -28.4, 2], [-17.1, -41.6, 2]],
  frames: { A: { wall: 3 } },
  storeys: { 3: [[SALON, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.3, 0, 0x4a423c]],
  panes: [...range(5).map((k) => ['A', 0.7, 10.2, sa(k) + 0.1, sa(k) + 2.6, 0.04, BIG, k ? 0 : OFFICE, 3, k + 1]), ['A', 1.1, 4.3, 0, 3.1, 0.04, SHUTTER], ['A', 4.9, 7.2, 0, 3.2, 0.04, DOOR], ['A', 7.7, 10.1, 0.1, 3.3, 0.04, BIG, SMALL]],
  boxes: [
    ['A', 0, 0.6, -0.8, 20.8, 0, 0.6, GREEN], ['A', 10.28, SALON, -0.8, 20.8, 0, 0.6, GREEN],
    ['A', 0.2, 10.7, 4.85, 5.65, 0, 1.5, 0xe0b872], ['A', 0.3, 10.6, 7.45, 7.85, 0, 1.2, 0xeeece6], ['A', 0.3, 10.6, 7.85, 8.05, 0, 1.22, 0xe0a020], ['A', 4.1, 6.4, 7.3, 8.6, 1.3, 1.5, 0xf0bd12], ['A', -0.05, 10.93, 8.4, 9.55, 0, 1.5, 0x33353a], ...[0.6, 2.6, 4.6, 6.6, 8.6, 9.9].map((u) => ['A', u, u + 0.5, 4.95, 5.55, 1.5, 1.52, 0x5a4a38]),
    ...[2, 3, 4].flatMap((k) => [['A', 0, SALON, sa(k) - 0.35, sa(k) + 0.25, 0, 1.5, WHITE], ['A', 0.1, 10.8, sa(k) + 0.25, sa(k) + 0.95, 1.44, 1.48, 0x505a70], ['A', 0.05, 10.83, sa(k) + 0.95, sa(k) + 1.02, 1.42, 1.5, WHITE]]), ['A', 0, SALON, 20.4, 21.3, 0, 1.5, WHITE], ['A', 1.8, 10, 21.3, 22.2, 0.6, 0.63, 0xa9c3c4], ['A', 1, 4.4, 3.15, 4.2, 0, 0.25, 0xe9b81c], ['A', 0.1, 10.8, 9.55, 9.62, 1.4, 1.48, WHITE],
  ],
  rails: [['A', 0.3, 10.6, 5.65, 0.8, 1.42, 'bars', 0xd9d8d4]],
  boards: [['A', 0, 10.88, 8.42, 9.53, 1.52, 'yiannos', 0.25], ['A', 1.6, 4.8, 9.65, 10.7, 1.3, 'palms'], ['A', 6.9, 9.8, 9.65, 10.7, 1.3, 'palms'], ['A', 4.15, 6.35, 7.33, 8.57, 1.52, 'piraeus', 0.4], ['A', 1.05, 4.35, 3.18, 4.17, 0.27, 'trapeza', 0.4]],
  pictures: {
    yiannos: [700, 72, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#54565a'), f.addColorStop(1, '#2c2e32'), (g.fillStyle = f), g.fillRect(0, 0, w, h); says(g, 'Haute  Coiffure', w * 0.25, h * 0.48, w * 0.3, 'tech', 30, '#e8e8ea'), says(g, 'YiannoS', w * 0.75, h * 0.5, w * 0.3, 'tech', 52, '#f4f4f6'); }],
    piraeus: [220, 124, (g, w, h) => { ground(g, w, h, '#f0bd12'), says(g, 'PIRAEUS BANK', w / 2, h * 0.25, w * 0.8, 'plain', 23, '#2b3a78'), (g.fillStyle = '#2b3a78'), g.fillRect(w * 0.4, h * 0.45, 44, 44), (g.strokeStyle = '#f0bd12'), (g.lineWidth = 3); for (let k = 1; k < 5; k++) g.beginPath(), g.moveTo(w * 0.4, h * 0.45 + k * 9), g.lineTo(w * 0.4 + 44, h * 0.45 + k * 9 - 6), g.stroke(); }],
    palms: [260, 84, leaves],
    trapeza: plate(300, 90, '#e9b81c', [['ΤΡΑΠΕΖΑ ΠΕΙΡΑΙΩΣ', 0.5, 'plain', 30, '#2b3a78']]),
  },
  glows: [['A', 6, 1.6, 3, 2.4, 2, 1.3]],
};

const storm = {
  name: 'kolonaki-kanari storm', at: AT, seed: 22283, levels: 7, gf: 4.4, fh: 3.1, back: 0, first: 1, paint: 0xe0ded8, slab: [0.4, 0xe6e4de],
  ring: [[10.4, 24.5, 1], [15.5, 32.9, 0], [-2.3, 43.7, 2], [-7.4, 35.3, 0]],
  frames: { S: { wall: 0 } },
  storeys: { 0: [[9.83, 'flats', { deep: 1.7 }]] },
  plain: [['S', 0, null, -0.8, 4.4, 0, 0x2a2a2b]],
  panes: [['S', 0.3, 5, 0.1, 2.9, 0.04, BIG, SMALL, 2], ['S', 5.8, 9.5, 0, 2.9, 0.04, BIG, CAFE, 1]],
  boxes: [['S', 0, 5.4, 3, 3.75, 0, 0.35, 0x1d5fa8]],
  cloths: [['S', 5.6, 9.7, 3.7, 2, 0.6, 0x3b3a3a]],
  boards: [['S', 0.1, 5.3, 3.02, 3.73, 0.37, 'storm', 0.6]],
  pictures: { storm: plate(480, 66, '#1d5fa8', [['iStorm', 0.52, 'plain', 42, '#f3f6fa']]) },
  glows: [['S', 2.7, 1.4, 3, 1.8, 2, 2.3], ['S', 7.6, 1.5, 2.8, 2.7, 1.8, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '19_26': { 22292: cookhouse, 22282: bread, 16523: atelier, 16517: salon, 22283: storm } };
