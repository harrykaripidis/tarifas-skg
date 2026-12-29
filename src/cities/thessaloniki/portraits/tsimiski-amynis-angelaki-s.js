// Τσιμισκή from Εθνικής Αμύνης to Αγγελάκη, south side, measured on panoramas of 2026 (mapillary 934498889425084, 1477276343877238, 35819677607630681, 26594169390252203 of Monday 4 May, 1310900560995892 of Tuesday 5 May, 1793402425124189, 28054129927532710, 2618786028552250 of a Sunday in August).
import { BIG, CLOTHES, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [890, 560], ring = (...l) => l.map(([x, z, s]) => [+(x - AT[0]).toFixed(2), +(z - AT[1]).toFixed(2), s]);
const LIME = 0xd6c3a0, STEEL = 0xa9adb1, NIGHT = 0x24282d, G = 4.6, F = 4.6;

// ---- the limestone gate: ΔΕΗ, myTherapy, Matrix
const PIERS = [[6.4, 8.8], [13, 14.6], [19.5, 21.2], [26.2, 28]];
const gate = {
  name: 'tsimiski-amynis-angelaki-s gate', at: AT, seed: 11769, levels: 2, gf: G, fh: F, back: 0, first: 9, paint: LIME, slab: [0.3, LIME], flats: { rail: 'none', cloth: false },
  ring: [[-13.7, -10.9, 1], [14.3, 11.1, 1], [2.5, 26.1, 0], [-13.8, 13.3, 0], [-9.7, 8.2, 0], [-16.3, 3, 0], [-15.1, 1.1, 0], [-14.7, -0.2, 0], [-14.5, -2.2, 0], [-14.8, -4.1, 0], [-15.6, -5.7, 0], [-16.7, -7.1, 0]], frames: { S: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[35.6, 'blind']], 1: [[19, 'blind']] },
  plain: [['S', 0, null, -0.8, G, 0, 0x8c8578], ['E', 0, null, -0.8, G, 0, LIME], ['S', 9, 12.9, 5.1, 8.1, 0.06, 0x6b5243]],
  panes: [
    ...[[0.1, 4.4], [4.6, 9]].flatMap(([a, z], k) => [['S', 0.2, 6.3, a, z, 0.12, BIG, OFFICE, 4, k], ['E', 11, 18.9, a, z, 0.12, BIG, OFFICE, 5, k], ['S', 28.2, 35.5, a, z, 0.5, BIG, k ? OFFICE : CLOTHES, 5, k]]),
    ['S', 8.9, 12.9, 0.1, 3.9, 0.06, BIG, OFFICE, 2], ['S', 14.7, 19.4, 0.1, 3.9, 0.06, BIG, SMALL, 2], ['S', 21.3, 26.1, 0.1, 3.9, 0.06, BIG, CLOTHES, 3], ['S', 14.7, 19.4, 5.2, 8.1, 0.06, BIG, OFFICE, 3, 1], ['S', 21.3, 26.1, 5.2, 8.1, 0.06, BIG, OFFICE, 3, 1],
  ],
  boxes: [
    ...PIERS.map(([a, z]) => ['S', a, z, -0.8, 8.1, 0, 0.9, LIME]), ['S', 6.4, 28, 8.1, 9.6, 0, 0.9, LIME], ['S', 8.8, 13, 4, 5.1, 0, 0.35, 0xcfcfcb], ['S', 14.6, 19.5, 4, 5.2, 0, 0.35, 0xcfcfcb], ['S', 21.2, 26.2, 4, 5.2, 0, 0.35, 0x2a2c2e],
    ...[8.9, 10.2, 11.6].map((u) => ['S', u, u + 0.09, 0, 3.9, 0.06, 0.16, 0x3b3f43]), ...[22.8, 24.4].map((u) => ['S', u, u + 0.09, 0, 3.9, 0.06, 0.16, 0x3b3f43]), ['S', 28, 35.6, 4.35, 4.95, 0.1, 0.6, 0x26292c], ['S', 35.4, 35.6, -0.8, 9.4, 0, 0.6, 0x3b3f43], ['S', 28, 35.6, 8.9, 9.4, 0, 0.55, 0x3b3f43],
  ],
  boards: [
    ['S', 7, 8.3, 2.6, 3.9, 0.94, 'deh', 0.5], ['S', 0.3, 6.2, 0.1, 3.3, 0.17, 'fiber', 0.35], ['S', 14.8, 18, 0.1, 3.3, 0.12, 'fiber', 0.35], ['S', 15, 19.1, 5.25, 6.05, 0.4, 'therapy', 0.5], ['S', 15, 19.1, 4.35, 4.85, 0.38, 'physio', 0.3], ['S', 22, 25.4, 4.15, 5.05, 0.38, 'matrix', 0.5], ['S', 29.2, 31.8, 4.4, 4.9, 0.63, 'matrix', 0.4], ['S', 28.2, 35.4, 7.8, 8.9, 0.56, 'teal', 0.2], ['S', 26.4, 27.8, 1.5, 2.4, 0.93, 'tag'],
  ],
  pictures: {
    deh: [90, 90, (g, w, h) => { ground(g, w, h, '#d6c3a0'), (g.fillStyle = '#e2542c'), g.beginPath(), g.arc(45, 45, 43, 0, 7), g.fill(), (g.fillStyle = '#f2f1ee'), g.beginPath(), g.arc(45, 45, 37, 0, 7), g.fill(), says(g, 'ΔΕΗ', 45, 47, 58, 'round', 30, '#33383c'); }],
    fiber: [340, 185, (g, w, h) => { ground(g, w, h, '#30373b'); for (const [x, y, r] of [[205, 118, 44], [292, 78, 50], [288, 176, 40]]) (g.fillStyle = '#dd4f26'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(); says(g, 'FIBER', 78, 46, 120, 'wide', 34, '#eef0f0'), (g.fillStyle = '#c3c8ca'); for (const y of [80, 94, 108]) g.fillRect(20, y, 92, 5); }],
    therapy: [290, 56, (g, w, h) => { ground(g, w, h, '#3c464b'), says(g, 'my', 76, h * 0.52, 60, 'soft', 42, '#e4e9ea'), says(g, 'Therapy', 190, h * 0.52, 170, 'soft', 44, '#4cc3cf'), (g.strokeStyle = '#4cc3cf'), (g.lineWidth = 5), g.beginPath(), g.moveTo(8, 44), g.lineTo(24, 14), g.lineTo(42, 40), g.stroke(); }],
    physio: plate(290, 34, '#cfcfcb', [['ΚΕΝΤΡΟ ΦΥΣΙΚΟΘΕΡΑΠΕΙΑΣ', 0.54, 'plain', 20, '#53585b']]), matrix: plate(230, 60, '#26282a', [['MATRIX', 0.36, 'wide', 32, '#f0f0ee'], ['FITNESS STORE', 0.79, 'plain', 14, '#d0d0ce']]),
    teal: [360, 54, (g, w, h) => { for (let k = 0; k < 4; k++) (g.fillStyle = k % 2 ? '#2fa7ab' : '#33383f'), g.fillRect(k * 90, 0, 90, h), (g.fillStyle = '#dfe6e7'), g.fillRect(k * 90 + 28, 18, 34, 5), g.fillRect(k * 90 + 28, 29, 24, 5); }],
    tag: [80, 50, (g, w, h) => { ground(g, w, h, '#d6c3a0'), (g.strokeStyle = '#4b463f'), (g.lineWidth = 4), g.beginPath(), g.moveTo(5, 14), g.lineTo(13, 32), g.lineTo(21, 16), g.lineTo(29, 32), g.lineTo(36, 14), g.moveTo(48, 16), g.lineTo(44, 32), g.lineTo(56, 24), g.moveTo(74, 14), g.lineTo(62, 22), g.lineTo(74, 30), g.stroke(); }],
  },
  glows: [['S', 3.2, 1.7, 5, 2.2, 2, 1.7], ['S', 11, 1.7, 3.4, 2.2, 2, 1.8], ['S', 17, 1.7, 4, 2.2, 2, 1.7], ['S', 23.7, 1.7, 4, 2.2, 2, 1.8], ['S', 31.8, 1.7, 6, 2.2, 2, 1.8]],
};

// ---- the round tower of the sports and culture centre
const G2 = 4.4, F2 = 3.4, tube = (y0, y1, col, layer = null, pieces = 20, r = 7.9, a = 0, z = 360, room, storey) => ['T', 1.15, -7.55, r, y0, y1, col, a, z, layer, pieces, room, storey];
const tower = {
  name: 'tsimiski-amynis-angelaki-s tower', at: AT, seed: 11767, levels: 3, gf: G2, fh: F2, back: 0, first: 9, paint: STEEL, slab: [0.2, STEEL], flats: { rail: 'none', cloth: false },
  ring: ring([864.3, 551.6, 0], [866.6, 550.7, 1], [869, 550.7, 0], [871.3, 551.4, 0], [873.3, 552.9, 0], [874.4, 554.3, 0], [875.2, 555.9, 0], [875.5, 557.8, 0], [875.3, 559.8, 0], [874.9, 561.1, 0], [873.7, 563, 0], [872, 564.5, 0], [869.9, 565.5, 0], [867.6, 565.7, 0], [865.3, 565.3, 0], [863.3, 564.2, 0], [861.5, 562.2, 0], [860.8, 560.8, 0], [860.4, 559.4, 0], [860.3, 557.7, 0], [860.6, 556.1, 0], [861.3, 554.5, 0], [862.3, 553.1, 0]),
  frames: { R: { wall: 0 }, T: { wall: 1 }, L: { wall: 2 }, M: { wall: 3 } }, storeys: { 1: [[2.4, 'blind']] },
  rounds: [tube(-0.8, 0.25, 0x6f7478, null, 10, 7.9, -72, 72), tube(0.25, 4.1, STEEL, BIG, 10, 7.9, -72, 72, OFFICE), tube(4.1, 4.45, 0x5b6064, null, 10, 9, -72, 72), tube(4.45, 5.3, STEEL, null, 10, 7.9, -90, 90), tube(5.3, 7.1, STEEL, BIG, 10, 7.9, -90, 90, OFFICE, 1), tube(7.1, 8.8, STEEL, null, 10, 7.9, -90, 90), tube(8.8, 10.3, STEEL, BIG, 16, 7.9, 0, 360, OFFICE, 2), tube(10.3, 11.7, 0xc3c6c8)],
  boxes: [['T', 0, 0.25, -0.8, 4.2, 0.2, 0.75, STEEL], ['T', 2.2, 2.45, -0.8, 4.2, 0.2, 0.75, STEEL], ['L', 2.2, 2.45, -0.8, 4.2, 0.2, 0.75, STEEL], ['R', 0, 0.25, -0.8, 4.2, 0.2, 0.75, STEEL]],
  boards: [['M', 0.05, 2.4, 7.4, 8.1, 0.42, 'a', 0.3], ['L', 0, 2.42, 7.4, 8.1, 0.42, 'b', 0.3], ['T', 0, 2.42, 7.4, 8.1, 0.42, 'c', 0.3], ['L', 0.5, 1.9, 0.7, 4, 0.5, 'banner', 0.2], ['R', 0.7, 1.7, 0.5, 4, 0.5, 'strip', 0.2]],
  pictures: {
    a: plate(170, 50, '#a9adb1', [['ΑΘΛΗΤΙΚΟ', 0.54, 'plain', 30, '#33479a']]), b: plate(170, 50, '#a9adb1', [['& ΠΟΛΙΤΙΣΤΙΚΟ', 0.54, 'plain', 30, '#33479a']]), c: plate(170, 50, '#a9adb1', [['ΚΕΝΤΡΟ', 0.54, 'plain', 30, '#33479a']]),
    banner: [90, 212, (g, w, h) => { ground(g, w, h, '#26305c'), (g.strokeStyle = '#eef0f4'), (g.lineWidth = 3), g.beginPath(), g.arc(45, 62, 17, 0, 7), g.moveTo(45, 72), g.lineTo(45, 52), g.lineTo(39, 59), g.moveTo(45, 52), g.lineTo(51, 59), g.stroke(), (g.fillStyle = '#dfe3ea'), g.fillRect(18, 22, 54, 6), (g.fillStyle = '#39a9bd'), g.fillRect(0, 118, w, 34), (g.fillStyle = '#e9e4d8'), g.fillRect(6, 158, 78, 48), (g.fillStyle = '#c97b45'), g.fillRect(24, 172, 42, 28); }],
    strip: [50, 175, (g, w, h) => { ground(g, w, h, '#39a9bd'), (g.fillStyle = '#e8ecec'), g.fillRect(5, 60, 40, 108), (g.fillStyle = '#c94a44'), g.fillRect(10, 72, 30, 12), (g.fillStyle = '#6b7276'); for (let y = 94; y < 160; y += 10) g.fillRect(10, y, 28, 4); }],
  },
  glows: [['T', 1.2, 1.7, 6, 2.2, 2.6, 1.8]],
};

// ---- the glass hall behind it
const G3 = 4.2, F3 = 4;
const hall = {
  name: 'tsimiski-amynis-angelaki-s hall', at: AT, seed: 11768, levels: 2, gf: G3, fh: F3, back: 0, first: 9, paint: 0x8b9197, slab: [0.2, 0x8b9197], flats: { rail: 'none', cloth: false },
  ring: ring([858.1, 570.6, 0], [864.1, 575.3, 0], [850, 592.5, 0], [847.5, 590.5, 0], [844.8, 594, 0], [859, 605.6, 0], [847.1, 619.5, 1], [823.4, 599.7, 0], [833.5, 585.4, 0], [834.7, 586.4, 0], [837.8, 582.5, 0], [836.4, 581.4, 1], [859, 550.5, 1], [862.3, 553.1, 0], [861.3, 554.5, 0], [860.6, 556.1, 0], [860.3, 557.7, 0], [860.4, 559.4, 0], [860.8, 560.8, 0], [861.5, 562.2, 0], [863.3, 564.2, 0]),
  frames: { B: { wall: 6 }, W: { wall: 11 }, F: { wall: 12 } }, storeys: { 6: [[30.9, 'blind']], 11: [[38.2, 'blind']], 12: [[4.2, 'blind']] },
  plain: [['F', 0, null, -0.8, G3, 0, NIGHT], ['W', 0, null, -0.8, G3, 0, 0x7d8389], ['B', 0, null, -0.8, G3, 0, 0x7d8389]],
  panes: [['F', 0.1, 4.1, 0.2, 2.9, 0.08, BIG, CLOTHES, 2], ['F', 0.1, 4.1, 4.3, 8, 0.08, BIG, OFFICE, 2, 1], ['W', 22, 38, 0.2, 3.8, 0.08, BIG, OFFICE, 8], ['W', 1, 38, 4.4, 7.9, 0.08, BIG, OFFICE, 14, 1], ['W', 1, 20, 0.6, 3.6, 0.08, BIG, OFFICE, 8], ['B', 2, 29, 0.6, 3.6, 0.08, BIG, OFFICE, 9], ['B', 2, 29, 4.6, 7.6, 0.08, BIG, OFFICE, 9, 1]],
  boxes: [['F', 0, 4.2, 2.9, 4.2, 0, 0.2, NIGHT], ['F', 4, 4.2, -0.8, 8.2, 0, 0.25, 0x33383d], ['W', 0, 38.2, 4, 4.4, 0, 0.15, 0x33383d]],
  boards: [['F', 1.5, 2.7, 2.95, 4.15, 0.22, 'ring', 0.3]],
  pictures: { ring: [80, 80, (g, w, h) => { ground(g, w, h, '#24282d'), (g.strokeStyle = '#e8eaea'), (g.lineWidth = 4), g.beginPath(), g.arc(40, 40, 33, 0, 7), g.stroke(), (g.fillStyle = '#e8eaea'), g.fillRect(20, 32, 40, 6), g.fillRect(26, 44, 28, 5); }] },
  glows: [['F', 2.1, 1.6, 3.4, 2.2, 2, 1.7]],
};
export const PORTRAITS = { '24_29': { 11769: gate, 11767: tower, 11768: hall } };
