// Νίκης between Βενιζέλου and Αριστοτέλους, measured on panoramas of Saturday 8 August 2026 (mapillary 2229409261246023, 1472629314902901, 1764326988085933, 1477686963796678, 2267440900763800, 904306908931620, 1051608017416579).
import { BIG, CAFE, DOOR, OFFICE, SMALL, ground, says } from './draw.js';

const up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

// ---- the hotel in the old Όλυμπος Νάουσα: columns below, bows and balconies above them, a white grid of glass on top
const WHITE = 0xfbfaf8, G1 = 6.6, F1 = 3.4, LILAC = 0xb7b7b1, STEEL = 0x707a7c, COLS = [0.45, 4.25, 8.05, 11.85, 15.65, 19.23], MID = [2.35, 6.15, 9.95, 13.75, 17.44], TOP = G1 + 2 * F1;
const hotel = {
  name: 'nikis-venizelou-dimosthenous-n hotel', at: [-168, -62], seed: 25101, levels: 6, gf: G1, fh: F1, back: 0, first: 9, paint: WHITE,
  ring: [[2.4, -19.2, 2], [18.1, -6.8, 0], [8.2, 5.2, 1], [-7.6, -6.6, 0]], frames: { S: { wall: 2 } }, storeys: { 2: [[19.68, 'blind']] },
  plain: [['S', 0, null, -0.8, G1, 0, WHITE], ['S', 0.1, 19.58, G1, TOP, 0.03, LILAC]],
  panes: [
    ...[0, 1, 3, 4].map((k) => ['S', MID[k] - 1.35, MID[k] + 1.35, 0.3, 5.1, 0.05, BIG, CAFE, 3]), ['S', 9.05, 10.85, 0.05, 2.7, 0.05, DOOR],
    ...[0, 2, 4].flatMap((k) => [0, 1].map((s) => ['S', MID[k] - 0.55, MID[k] + 0.55, G1 + F1 * s + 0.15, G1 + F1 * s + 2.6, 0.06, BIG, OFFICE, 2, s + 1])),
    ...up(3, (k) => [['S', 0.7, 19, TOP + 0.35 + F1 * k, TOP + F1 * (k + 1) - 0.1, 0.05, BIG, OFFICE, 10, k + 3]]),
  ],
  rounds: [
    ...[1, 2, 3, 4].map((k) => ['S', COLS[k], 0.45, 0.4, -0.4, 5.3, WHITE]),
    ...[1, 3].flatMap((k) => [['S', MID[k], -0.7, 1.55, G1, TOP - 0.6, LILAC, -62, 62, null, 4], ...[0, 1].flatMap((s) => [-42, 0, 42].map((a) => ['S', MID[k], -0.7, 1.58, G1 + F1 * s + 0.7, G1 + F1 * s + 2.6, 0, a - 11, a + 11, BIG, 1, OFFICE, s + 1]))]),
  ],
  boxes: [
    ...[0, 5].map((k) => ['S', COLS[k] - 0.45, COLS[k] + 0.45, -0.4, 5.9, 0, 0.5, WHITE]), ...[1, 2, 3, 4].map((k) => ['S', COLS[k] - 0.5, COLS[k] + 0.5, 5.3, 6, 0, 0.95, 0xe7e4db]),
    ['S', 0, 19.68, 6, G1, 0, 1.1, WHITE], ['S', 0, 19.68, TOP - 0.55, TOP, 0, 0.65, WHITE], ...COLS.map((u) => ['S', u - 0.28, u + 0.28, G1, TOP - 0.55, 0.03, 0.3, WHITE]),
    ...[0, 1, 3, 4].map((k) => ['S', MID[k] - 1.35, MID[k] + 1.35, 2.75, 2.95, 0.05, 0.14, STEEL]), ['S', 8.75, 11.15, 3.95, 5.1, 0, 0.1, 0x858b89],
    ...[0, 2, 4].map((k) => ['S', MID[k] - 1.25, MID[k] + 1.25, G1 + F1 - 0.15, G1 + F1 + 0.08, 0, 1, WHITE]),
    ...COLS.map((u) => ['S', u - 0.16, u + 0.16, TOP, TOP + 3 * F1, 0, 0.3, WHITE]), ...up(3, (k) => [['S', 0, 19.68, TOP + F1 * (k + 1) - 0.2, TOP + F1 * (k + 1) + 0.15, 0, 0.3, WHITE]]),
  ],
  rails: [['S', 0, 19.68, G1, 0.95, 1.05, 'bars', 0x3a3c40], ...[0, 2, 4].map((k) => ['S', MID[k] - 1.25, MID[k] + 1.25, G1 + F1 + 0.08, 0.95, 0.98, 'ornate', 0x2e3032]), ['S', 0.2, 19.5, TOP + 3 * F1 + 0.15, 1.1, -0.1, 'glass', 0xcfd6d4]],
  boards: [
    ['S', 8.95, 10.95, 2.95, 3.75, 0.07, 'on', 0.5], ...[0, 2, 4].flatMap((k) => [0, 1].flatMap((s) => [-1, 1].map((d) => ['S', MID[k] + d * 0.82 - 0.24, MID[k] + d * 0.82 + 0.24, G1 + F1 * s + 0.15, G1 + F1 * s + 2.6, 0.08, 'shutter']))),
    ...up(3, (k) => up(5, (n) => [['S', COLS[n] + 0.2, COLS[n] + 1.05, TOP + 0.3 + F1 * k, TOP + F1 * (k + 1) - 0.2, 0.1, 'slats'], ...(n % 2 ? [] : [['S', COLS[n + 1] - 1.05, COLS[n + 1] - 0.2, TOP + 0.3 + F1 * k, TOP + F1 * (k + 1) - 0.2, 0.1, 'slats']])])),
  ],
  pictures: {
    on: [240, 96, (g, w, h) => { ground(g, w, h, '#ebe8e0'), (g.strokeStyle = '#6e716f'), (g.lineWidth = 4); for (const x of [100, 140]) g.beginPath(), g.arc(x, 42, 27, 0, 7), g.stroke(); g.beginPath(), g.moveTo(48, 42), g.lineTo(73, 42), g.moveTo(167, 42), g.lineTo(192, 42), g.stroke(), says(g, 'O', 97, 43, 40, 'slab', 36, '#6e716f'), says(g, 'N', 143, 43, 40, 'slab', 36, '#6e716f'), (g.fillStyle = '#6e716f'), g.fillRect(100, 78, 40, 7); }],
    shutter: [24, 110, (g, w, h) => { ground(g, w, h, '#8f8a4c'), (g.fillStyle = '#757039'); for (let y = 5; y < h; y += 7) g.fillRect(3, y, w - 6, 3); }],
    slats: [44, 120, (g, w, h) => { ground(g, w, h, '#596066'), (g.fillStyle = '#eceae3'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 5, h); }],
  },
  glows: [['S', 4.2, 1.6, 4, 2.3, 2, 1.5], ['S', 10, 1.6, 3, 2.3, 2, 1.5], ['S', 15.6, 1.6, 4, 2.3, 2, 1.5]],
};

// ---- the dark glass tower over Mazu
const G2 = 5.7, F2 = 2.87, ROOF = G2 + 7 * F2, POST = 0xe9e8e4, WINE = 0x521c1f, PS = [0, 6.9, 13.83, 20.75, 27.7], PE = [0, 6.4, 12.9, 19.3];
/** A storey of a bay. Painted, because the panes of the game are lighter than this glass. */
const smoked = (...pale) => [170, 76, (g, w, h) => { ground(g, w, h, '#1d1c1b'); for (let k = 0; k < 5; k++) { const x = 2 + k * 33.6, f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, pale.includes(k) ? '#7a7774' : '#4f4b47'), f.addColorStop(1, '#393532'), (g.fillStyle = f), g.fillRect(x, 2, 30, 47), (g.fillStyle = '#403b38'), g.fillRect(x, 53, 30, 21); } }];
const glass = (f, P, w) => up(7, (k) => P.slice(0, -1).map((u, n) => [f, u + w, P[n + 1], G2 + F2 * k, G2 + F2 * (k + 1), 0.06, ['deep', 'one', 'two'][(k * 2 + n * 5 + (k >> 1)) % 3]]));
const tower = {
  name: 'nikis-venizelou-dimosthenous-n tower', at: [-149, -47], seed: 25096, levels: 8, gf: G2, fh: F2, back: 0, first: 9, paint: 0x2f2d2c,
  ring: [[-0.9, -21.8, 2], [11.6, -17.4, 0], [24, -7.2, 1], [11.2, 8.3, 1], [-10.8, -9.8, 0]], frames: { S: { wall: 3 }, E: { wall: 2 } }, storeys: { 3: [[28.51, 'blind']], 2: [[20.1, 'blind']] },
  plain: [['S', 0, null, -0.8, G2, 0, 0x3b3937], ['E', 0, null, -0.8, G2, 0, 0x3b3937]],
  panes: [...PS.slice(0, 4).map((u, n) => ['S', u + 0.85, PS[n + 1] - 0.05, 0.1, 4.3, 0.05, BIG, CAFE, 3]), ...PE.slice(0, 3).map((u, n) => ['E', u + 0.85, PE[n + 1] - 0.05, 0.1, 4.3, 0.05, BIG, CAFE, 3]), ...[['S', 9.1, 2], ['S', 23, 4], ['S', 2.2, 5], ['S', 16, 6], ['E', 3.5, 3], ['E', 9.3, 5]].map(([f, u, k]) => [f, u, u + 1.1, G2 + F2 * k + 1.1, G2 + F2 * (k + 1) - 0.1, 0.09, BIG, OFFICE, 1, k + 1])],
  boxes: [
    ...PS.map((u) => ['S', u, u + 0.8, -0.4, ROOF, 0, 0.4, POST]), ...PE.map((u) => ['E', u, u + 0.8, -0.4, ROOF, 0, 0.4, POST]),
    ['S', 0, 31.3, 4.95, 5.7, 0, 2.9, POST], ['S', 0, 31.1, 4.85, 4.95, 0, 2.75, 0x4b4743], ['E', 0, 20.1, 4.95, 5.7, 0, 2.8, POST], ['E', 0, 20.1, 4.85, 4.95, 0, 2.65, 0x4b4743],
    ...PS.slice(0, 4).map((u, n) => ['S', u + 0.8, PS[n + 1], 2.3, 2.42, 0.05, 0.15, 0x3a3836]), ...PE.slice(0, 3).map((u, n) => ['E', u + 0.8, PE[n + 1], 2.3, 2.42, 0.05, 0.15, 0x3a3836]),
    ['S', 0, 28.9, ROOF - 0.25, ROOF + 0.3, 0, 0.45, POST], ['E', -0.4, 20.1, ROOF - 0.25, ROOF + 0.3, 0, 0.45, POST], ['S', 0, 29.1, ROOF + 1.15, ROOF + 1.4, 0, 0.6, POST], ['E', -0.6, 20.1, ROOF + 1.15, ROOF + 1.4, 0, 0.6, POST],
    ['S', 15.6, 18.9, -0.1, 0.12, 0, 0.7, 0xb5b0a6],
  ],
  rails: [['S', 0, 28.9, ROOF + 0.3, 0.85, 0.4, 'bars', 0xdcdad4], ['E', 0, 20.1, ROOF + 0.3, 0.85, 0.4, 'bars', 0xdcdad4]],
  cloths: [...PS.slice(0, 4).map((u, n) => ['S', u + 0.3, PS[n + 1] + 0.2, 4.8, 1, 0.35, WINE]), ...PE.slice(0, 3).map((u, n) => ['E', u + 0.3, PE[n + 1] + 0.2, 4.8, 1, 0.35, WINE])],
  boards: [...glass('S', PS, 0.8), ...glass('E', PE, 0.8), ['S', 13.9, 14.55, 2.5, 3.5, 0.44, 'mazu', 0.5], ['S', 20.8, 21.45, 2.5, 3.5, 0.44, 'mazu', 0.5]],
  pictures: {
    deep: smoked(), one: smoked(1, 4), two: smoked(0, 2),
    mazu: [78, 120, (g, w, h) => { ground(g, w, h, '#1f3a30'), (g.strokeStyle = '#c9a94e'), (g.lineWidth = 3); for (let k = 0; k <= 6; k++) { const a = Math.PI * (k / 6); g.beginPath(), g.moveTo(39, 72), g.lineTo(39 - 25 * Math.cos(a), 72 - 38 * Math.sin(a)), g.stroke(); } g.beginPath(), g.ellipse(39, 72, 27, 42, 0, Math.PI, 0), g.stroke(), says(g, 'MAZÜ', 39, 96, 60, 'wide', 18, '#c9a94e'); }],
  },
  street: [['clear', 'S', 14.2, 5, 12, 'tree'], ['orange', 'S', 11.3, 3.6, 0.8], ['orange', 'S', 21.4, 3.6, 0.7], ['mulberry', 'S', 29.6, 4.2, 0.7]],
  glows: [['S', 4, 1.6, 4, 2.4, 2, 1.4], ['S', 10.7, 1.6, 4, 2.4, 2, 1.4], ['S', 17.4, 1.6, 4, 2.4, 2, 1.4], ['S', 24.3, 1.6, 4, 2.4, 2, 1.4]],
};

// ---- six white towers of terraces over a row of arches
const G3 = 6.2, F3 = 2.95, H3 = G3 + 7 * F3, STONE = 0xe5e1d6, PALE = 0xf5f4f2, P = 47.3 / 6, SIX = [0, 1, 2, 3, 4, 5], DEEP = 2, RED = 0x8c5a4c;
const at = (k) => [P * k + 0.75, P * (k + 1) - 0.75], ARCH = (inside) => [360, 100, (g, w, h) => { ground(g, w, h, '#e2ded3'), (g.fillStyle = '#c5bfb1'), g.beginPath(), g.arc(w / 2, h, 88, Math.PI, 0), g.fill(), (g.fillStyle = inside), g.beginPath(), g.arc(w / 2, h, 80, Math.PI, 0), g.fill(), (g.fillStyle = 'rgba(0,0,0,.22)'); for (let y = 26; y < h; y += 6) { const q = Math.sqrt(6400 - (h - y) ** 2); g.fillRect(w / 2 - q, y, 2 * q, 2); } g.fillRect(w / 2 - 2, 20, 4, 80); }];
const towers = {
  name: 'nikis-venizelou-dimosthenous-n towers', at: [-105, -14], seed: 5938, levels: 8, gf: G3, fh: F3, back: 0, first: 1, paint: PALE, slab: [0.4, PALE], flats: { rail: 'glass', iron: 0xb9c3c4, cloth: 0xd8cfc6 },
  ring: [[31.8, -1.4, 1], [18.7, 14.9, 1], [-18.3, -14.5, 1], [-5, -31.1, 2], [7.5, -21.2, 2], [8.1, -22, 2], [13.3, -17.9, 2], [12.4, -16.8, 2]], frames: { S: { wall: 1 }, E: { wall: 0 }, W: { wall: 2 } },
  storeys: { 1: [...SIX.flatMap((k) => [[at(k)[0], 'blind'], [at(k)[1], 'flats', { deep: DEEP, tint: RED }]]), [47.3, 'blind']], 0: [[1, 'blind'], [10, 'flats'], [12, 'blind'], [20.93, 'flats']], 2: [[9, 'flats'], [11, 'blind'], [20.3, 'flats'], [21.28, 'blind']] },
  plain: [['S', 0, null, -0.8, G3, 0, STONE], ['E', 0, null, -0.8, G3, 0, STONE], ['W', 0, null, -0.8, G3, 0, STONE]],
  panes: [
    ...SIX.slice(0, 4).flatMap((k) => { const m = P * (k + 0.5), r = k ? CAFE : SMALL; return [['S', m - 1.75, m + 1.75, 0.1, 2.85, 0.05, BIG, r, 4], ['S', m - 2.9, m - 2.1, 0.1, 2.85, 0.05, BIG, r, 1], ['S', m + 2.1, m + 2.9, 0.1, 2.85, 0.05, BIG, r, 1]]; }),
    ['E', 2, 9, 0.2, 2.9, 0.05, BIG, SMALL, 5], ['E', 11.5, 19, 0.2, 2.9, 0.05, BIG, SMALL, 5], ['W', 2, 9.5, 0.2, 2.9, 0.05, BIG, SMALL, 5], ['W', 12, 19.5, 0.2, 2.9, 0.05, BIG, SMALL, 5],
  ],
  boxes: [
    ...SIX.flatMap((k) => { const [a, z] = at(k); return [[a - 0.12, a + 0.12], [z - 0.12, z + 0.12]].map(([p, q]) => ['S', p, q, G3 - 0.3, H3 + 0.2, 0, DEEP + 0.08, PALE]).concat([['S', a, z, H3 - 0.35, H3 + 0.3, 0, DEEP + 0.06, PALE], ['S', a - 0.1, z + 0.1, G3 - 0.4, G3 + 0.75, DEEP - 0.1, DEEP + 0.14, 0xfaf9f7]]); }),
    ...[0, 2, 3, 5].flatMap((k) => { const m = P * (k + 0.5); return [['S', m - 1.9, m + 1.9, H3 + 0.3, H3 + 1.2, 0.8, DEEP, PALE], ['S', m - 1.3, m + 1.3, H3 + 1.2, H3 + 1.75, 0.8, DEEP, PALE]]; }),
    ...up(7, (k) => [['S', Math.max(0, P * k - 0.42), Math.min(47.3, P * k + 0.42), -0.4, G3, 0, 0.3, 0xdcd6c8]]), ...SIX.flatMap((k) => [-1.93, 1.93].map((d) => ['S', P * (k + 0.5) + d - 0.14, P * (k + 0.5) + d + 0.14, -0.2, 3, 0, 0.3, 0xcfcac0])),
    ['S', 0.1, P - 0.1, 2.95, 3.8, 0, 0.6, 0x8a7048], ['S', 1.2, 6.7, 4.05, 5.9, 0, 0.12, 0xc9a37c],
  ],
  cloths: [['S', P + 0.1, 2 * P - 0.1, 3.75, 2.1, 0.75, 0x9d978d], ['S', 2 * P + 0.1, 3 * P - 0.1, 3.75, 2.1, 0.75, 0xaaa296], ['S', 3 * P + 0.1, 4 * P - 0.1, 3.75, 2.1, 0.75, 0xaaa296], ['S', 4 * P + 0.1, 5 * P - 0.1, 3.75, 1, 0.3, 0x6f655c], ['S', 5 * P + 0.1, 6 * P - 0.1, 3.75, 1, 0.3, 0x6f655c]],
  boards: [
    ...SIX.slice(1).map((k) => ['S', P * k + 0.45, P * (k + 1) - 0.45, 3.85, 5.75, 0.05, k < 4 ? 'dark' : 'grey']), ['S', 0.5, 7.4, 3, 3.75, 0.63, 'gold', 0.8], ['S', 1.5 * P - 1.7, 1.5 * P + 1.7, 3.05, 3.6, 0, 'port', 0.3, 'cloth'],
    ...[4, 5].flatMap((k) => { const m = P * (k + 0.5); return [['S', m - 1.75, m + 1.75, 0.05, 2.9, 0.06, 'film'], ['S', m - 2.9, m - 2.1, 0.05, 2.9, 0.06, 'half'], ['S', m + 2.1, m + 2.9, 0.05, 2.9, 0.06, 'half'], ['S', m - 0.9, m + 0.9, 2.98, 3.38, 0.09, 'red', 0.3]]; }),
  ],
  pictures: {
    dark: ARCH('#23211f'), grey: ARCH('#77736b'),
    // half of the name is behind a tree on every photo
    gold: [420, 46, (g, w, h) => { ground(g, w, h, '#8a7048'), (g.strokeStyle = '#f3dc96'), (g.lineWidth = 4); for (let k = 0; k < 10; k++) g.beginPath(), k % 3 ? (g.moveTo(112 + k * 20, 34), g.lineTo(118 + k * 20, 12), g.lineTo(124 + k * 20, 34)) : g.arc(118 + k * 20, 23, 9, 0.6, 5.6), g.stroke(); }],
    port: [340, 160, (g, w, h) => { ground(g, w, h, '#9d978d'), says(g, 'ΤΟ', w / 2, 36, 60, 'plain', 30, '#4d4a46'), says(g, 'ΛΙΜΑΝΑΚΙ', w / 2, 100, w * 0.86, 'thin', 74, '#3e3c39'); }],
    film: [190, 150, (g, w, h) => { ground(g, w, h, '#8f9692'); for (let k = 0; k < 4; k++) { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#a9b2a4'), f.addColorStop(0.35, '#b9c4bd'), f.addColorStop(1, '#93a9ab'), (g.fillStyle = f), g.fillRect(5 + k * 46.5, 5, 41, h - 14); } }],
    half: [44, 150, (g, w, h) => { ground(g, w, h, '#8f9692'), (g.fillStyle = '#aab5ad'), g.fillRect(5, 5, w - 10, 62), (g.fillStyle = '#9db0b0'), g.fillRect(5, 74, w - 10, h - 82); }],
    red: [150, 34, (g, w, h) => { ground(g, w, h, '#b9b2a6'), (g.fillStyle = '#a8292c'); for (let k = 0; k < 4; k++) g.fillRect(24 + k * 27, 7, 7, 17), g.fillRect(24 + k * 27, k % 2 ? 7 : 13, 21, 6), g.fillRect(38 + k * 27, 10, 7, 14); (g.fillStyle = '#4a3c36'), g.fillRect(12, 28, 126, 3); }],
  },
  street: [['clear', 'S', 8, 5, 9, 'tree'], ['clear', 'S', 24, 5, 9, 'tree'], ['clear', 'S', 40, 5, 9, 'tree'], ['orange', 'S', 6.6, 3.8, 0.8], ['palm', 'S', 14.2, 4.6, 0.6], ['palm', 'S', 22.5, 4.6, 0.55], ['palm', 'S', 32.8, 4.4, 0.8], ['bush', 'S', 35.8, 4.2, 1.1], ['bush', 'S', 38, 4.2, 1.1], ['bush', 'S', 45.8, 4.2, 1.2]],
  glows: [['S', 3.9, 1.5, 3.2, 2.5, 2.1, 1.4], ['S', 11.8, 1.5, 3.6, 2.5, 2, 1.3], ['S', 19.7, 1.5, 3.6, 2.5, 2, 1.3], ['S', 27.6, 1.5, 3.6, 2.5, 2, 1.3]],
};
export const PORTRAITS = { '20_26': { 25101: hotel, 25096: tower, 5938: towers } };
