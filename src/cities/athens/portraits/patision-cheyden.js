// Πατησίων with Χέυδεν, measured on panoramas of 2022 and 2023 (Mapillary 794286088963984, 646129690734783, 1235742153611738, 558918212984430, 2255854624601680, 178974774462742, 844179800050366, 932352941384111) that
// tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. The roads fall towards the south here, so that heights read off the photos came out up to 1.5 m too large and are put right.
import { BAKERY, BIG, CAFE, CLOTHES, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const long = (ring, i) => { const [a, b] = [ring[i], ring[(i + 1) % ring.length]]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
const blind = (ring, ...walls) => Object.fromEntries(walls.map((i) => [i, [[long(ring, i), 'blind']]]));
const up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
const rect = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const strip = (n, frame, cols, shut = 0, slat = '#d9d6cc') => (g, w, h) => {
  ground(g, w, h, frame); const d = w / n, e = Math.max(3, h * 0.04);
  for (let k = 0; k < n; k++) {
    const f = g.createLinearGradient(0, 0, d * 0.4, h); f.addColorStop(0, cols[k % cols.length]), f.addColorStop(1, '#2b3238'), (g.fillStyle = f), g.fillRect(d * k + e / 2, e, d - e, h - 2 * e);
    const s = shut * [1, 0.55, 0.8, 0.3, 1.1][(k * 3 + n) % 5]; if (s) { rect(g, d * k + e / 2, e, d - e, (h - 2 * e) * Math.min(1, s), slat), (g.fillStyle = 'rgba(40,38,34,.25)'); for (let y = e + 4; y < (h - 2 * e) * Math.min(1, s); y += 6) g.fillRect(d * k + e / 2, y, d - e, 1.5); }
  }
};
function tags(g, x0, y0, w, h, inks, seed, n, thick = 3) {
  const r = dice(seed); g.lineCap = g.lineJoin = 'round';
  for (let k = 0; k < n; k++) { let x = x0 + (w * (k + 0.2 * r())) / n, y = y0 + h * (0.35 + 0.35 * r()); g.strokeStyle = inks[k % inks.length], g.lineWidth = thick * (0.7 + 0.6 * r()), g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 6; q++) { const X = x + (w / n) * 0.2 * r(), Y = y0 + h * (0.15 + 0.7 * r()); g.quadraticCurveTo(x + 9, Y, X, (y + Y) / 2), (x = X), (y = Y); } g.stroke(); }
}
function piece(g, x, y, w, h, fill, line, seed) {
  const r = dice(seed), n = Math.max(3, Math.round(w / h / 0.7)), d = w / n, cut = up(n, (k) => [{ x: x + d * (k + 0.5), a: r(), b: r(), c: r() }]);
  const all = () => cut.forEach((q) => { g.beginPath(), g.moveTo(q.x - d * 0.28, y + h * (0.2 + 0.2 * q.a)), g.quadraticCurveTo(q.x + d * (0.5 * q.b - 0.1), y - h * 0.05, q.x + d * 0.2, y + h * 0.5), g.quadraticCurveTo(q.x - d * 0.4 * q.c, y + h * 0.65, q.x + d * (0.3 - 0.3 * q.a), y + h * 0.86), g.stroke(); });
  g.lineCap = g.lineJoin = 'round', (g.strokeStyle = line), (g.lineWidth = h * 0.38), all(), (g.strokeStyle = fill), (g.lineWidth = h * 0.26), all(), (g.strokeStyle = 'rgba(255,255,255,.3)'), (g.lineWidth = h * 0.03), all();
}
const rolled = (col, seed, fill, line, inks = ['#22262b', '#7a2f58']) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = 'rgba(0,0,0,.22)'); for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 2); if (fill) piece(g, w * 0.05, h * 0.42, w * 0.9, h * 0.46, fill, line, seed); tags(g, 0, h * 0.1, w, h * 0.8, inks, seed + 5, 3); };
const dummies = (n, back, robes, seed) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h), r = dice(seed); f.addColorStop(0, '#20262a'), f.addColorStop(0.35, back), f.addColorStop(1, '#4b524c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#ffedc4'); for (let k = 0; k < n + 2; k++) g.beginPath(), g.ellipse(w * r(), h * (0.05 + 0.1 * r()), 5, 2.5, 0, 0, 7), g.fill();
  for (let k = 0; k < n; k++) { const x = (w * (k + 0.5)) / n + 8 * r(), s = h * 0.62, y = h * 0.36, m = robes[k % robes.length]; (g.fillStyle = '#d9d2c4'), g.beginPath(), g.ellipse(x, y, s * 0.045, s * 0.065, 0, 0, 7), g.fill(), g.fillRect(x - s * 0.1, y + s * 0.14, s * 0.02, s * 0.32), g.fillRect(x + s * 0.08, y + s * 0.14, s * 0.02, s * 0.32), g.fillRect(x - s * 0.045, y + s * 0.6, s * 0.025, s * 0.3), g.fillRect(x + s * 0.02, y + s * 0.6, s * 0.025, s * 0.3); (g.fillStyle = m), g.beginPath(), g.moveTo(x - s * 0.08, y + s * 0.09), g.lineTo(x + s * 0.08, y + s * 0.09), g.lineTo(x + s * 0.055, y + s * 0.32), g.lineTo(x + s * 0.12, y + s * 0.72), g.lineTo(x - s * 0.12, y + s * 0.72), g.lineTo(x - s * 0.055, y + s * 0.32), g.fill(); }
  (g.fillStyle = 'rgba(255,255,255,.09)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.35, 0), g.lineTo(w * 0.55, 0), g.lineTo(w * 0.3, h), g.fill();
};
const shelves = (cols, seed, band) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, '#1d1814'); (g.fillStyle = '#ffe3ab'); for (let k = 0; k < w / 45; k++) g.beginPath(), g.ellipse(w * r(), h * (0.04 + 0.1 * r()), 7, 3, 0, 0, 7), g.fill();
  for (const y of [0.38, 0.52, 0.66, 0.8]) { rect(g, w * 0.03, h * y, w * 0.94, 3, '#b7a27c'); for (let x = w * 0.04; x < w * 0.95; x += 14 + 8 * r()) (g.fillStyle = cols[Math.floor(r() * cols.length)]), g.beginPath(), g.ellipse(x + 6, h * y - 3, 8, 6 + 7 * r(), 0, Math.PI, 0), g.fill(); }
  if (band) rect(g, 0, h * 0.84, w, h * 0.16, band); (g.fillStyle = '#17181a'); for (let k = 0; k <= Math.round(w / 110); k++) g.fillRect((w * k) / Math.round(w / 110) - 3, 0, 6, h);
};
const shrunk = (pictures, fine, signs) => Object.fromEntries(Object.entries(pictures).map(([name, [w, h, draw]]) => { const s = signs.includes(name) ? fine : 0.5; return [name, [Math.round(w * s), Math.round(h * s), (g) => { g.save(), g.scale(s, s), draw(g, w, h), g.restore(); }]]; }));
const AT = [-282, -1927];

/* North west: Γρηγόρης and Coffee Lab under the offices, glass of another office next to them */
const CHALK = 0xd3d0c6, GF = 5.1, FH = 3.15, Y1 = (k) => GF + FH * k;
const gregoris = (g, x, y, s, back) => {
  g.save(), g.translate(x, y), g.transform(1, -0.06, -0.12, 1, 0, 0), (g.lineJoin = 'round');
  for (const [col, wide] of [[back, 16], ['#3fae3b', 3]]) says(g, 'Γρηγόρης', 0, 0, s * 4.4, 'brush', s, col), (g.strokeStyle = col), (g.lineWidth = (wide * s) / 90), g.strokeText('Γρηγόρης', 0, 0, s * 4.4);
  says(g, 'Γρηγόρης', 0, 0, s * 4.4, 'brush', s, '#45b83f'), g.restore();
};
function dog(g, x, y, s) {
  (g.fillStyle = '#15181d'); for (const d of [-1, 1]) g.beginPath(), g.moveTo(x + d * s * 0.15, y - s * 0.4), g.lineTo(x + d * s * 0.5, y - s * 0.62), g.lineTo(x + d * s * 0.5, y - s * 0.12), g.fill();
  g.beginPath(), g.ellipse(x, y, s * 0.5, s * 0.52, 0, 0, 7), g.fill(), (g.fillStyle = '#2f6fb7'), g.beginPath(), g.ellipse(x, y - s * 0.03, s * 0.43, s * 0.44, 0, 0, 7), g.fill();
  (g.fillStyle = '#15181d'), g.beginPath(), g.ellipse(x, y + s * 0.26, s * 0.34, s * 0.2, 0, 0, 7), g.fill(), (g.fillStyle = '#f2f3f3'), g.beginPath(), g.ellipse(x + s * 0.18, y - s * 0.12, s * 0.17, s * 0.19, 0, 0, 7), g.fill(), g.beginPath(), g.arc(x - s * 0.17, y - s * 0.1, s * 0.07, 0, 7), g.fill();
  (g.fillStyle = '#111'), g.beginPath(), g.arc(x + s * 0.18, y - s * 0.1, s * 0.07, 0, 7), g.fill(), g.beginPath(), g.arc(x - s * 0.17, y - s * 0.09, s * 0.035, 0, 7), g.fill(), g.beginPath(), g.ellipse(x, y + s * 0.1, s * 0.1, s * 0.07, 0, 0, 7), g.fill();
}
const labRing = [[-32, -44.8, 0], [-22.2, -43, 0], [-9.2, -40.2, 1], [-15.2, -8, 1], [-38.3, -12.5, 0]];
const OFFICES = [['E', 0.6, 6.9, 'four'], ['E', 7.5, 16.9, 'six'], ['E', 17.6, 23.3, 'four'], ['S', 9.7, 13, 'two'], ['S', 13.5, 17.2, 'two'], ['S', 17.8, 22.6, 'four']];
const lab = {
  name: 'patision-cheyden lab', at: AT, seed: 6732, levels: 7, gf: GF, fh: FH, back: 0, first: 1, paint: CHALK, slab: [0.6, 0xdcdad3], ring: labRing,
  frames: { E: { wall: 2 }, S: { wall: 3 }, hall: { wall: 2, from: [11.5, -2.2], to: [23.4, -2.2] }, near: { wall: 2, from: [11.5, 0], to: [11.5, -2.2] }, far: { wall: 2, from: [23.4, -2.2], to: [23.4, 0] } },
  storeys: { 2: [[24, 'blind', { tint: CHALK }], [long(labRing, 2), 'blind', { tint: 0xc3cbd0 }]], 3: [[9.4, 'flats', { deep: 1.8 }], [long(labRing, 3), 'blind', { tint: CHALK }]] },
  plain: [['E', 0, 11.5, -0.8, GF, 0, 0xe3e2de], ['E', 11.5, 23.4, 4, GF, 0, 0x57544e], ['E', 23.4, null, -0.8, GF, 0, 0x8f8d86], ['hall', 0, null, -0.4, 4.1, 0, 0x3a3835], ['near', 0, null, -0.4, 4.1, 0, 0x4a4843], ['far', 0, null, -0.4, 4.1, 0, 0x4a4843], ['S', 0, 9.4, -0.8, GF, 0, 0x2d2b29], ['S', 9.4, null, -0.8, GF, 0, 0xa3a19a]],
  panes: [['E', 7.8, 10.8, 0.05, 2.9, 0.04, BIG, CAFE, 1], ['S', 0.6, 4.4, 0.1, 2.9, 0.04, BIG, CAFE, 1], ['S', 5, 9, 0.1, 2.9, 0.04, BIG, CAFE, 1], ['S', 9.9, 13.1, 0.1, 2.9, 0.04, BIG, CAFE, 1], ['S', 13.5, 17, 0.1, 2.9, 0.04, BIG, CAFE, 1], ['hall', 7.6, 9, -0.1, 2.5, 0.04, DOOR]],
  boxes: [
    ...up(7, (k) => [['E', -0.28, 24, k ? Y1(k - 1) + 2.75 : GF - 0.1, k > 5 ? 25 : Y1(k) + (k ? 0.95 : 0.12), 0, 0.28, k % 2 ? 0xd0cdc3 : CHALK], ['S', 9.4, 23.54, k ? Y1(k - 1) + 2.75 : GF - 0.1, k > 5 ? 25 : Y1(k) + (k ? 0.95 : 0.12), 0, 0.28, k % 2 ? 0xd0cdc3 : CHALK]]),
    ...[[-0.26, 0.6], [6.9, 7.5], [16.9, 17.6], [23.3, 23.98]].map(([a, z]) => ['E', a, z, GF, 24.9, 0, 0.26, 0xdad7ce]), ...[[9.42, 9.7], [13, 13.5], [17.2, 17.8], [22.6, 23.52]].map(([a, z]) => ['S', a, z, GF, 24.9, 0, 0.26, 0xdad7ce]),
    // the marble breast of the first floor, further out than the rest
    ['E', 7.3, 23.4, GF - 0.35, GF + 0.95, 0.29, 1.05, 0xcbc8bf],
    ['E', 0.4, 3.8, Y1(5) - 0.15, Y1(5) + 0.9, 0.3, 0.7, 0xbdbbb4], ['S', 18.2, 22.4, Y1(5) - 0.15, Y1(5) + 0.9, 0.3, 0.7, 0xbdbbb4],
    ...up(6, (k) => [2.2, 4.9, 9.6, 12, 14.5, 19.3, 21.2].map((u) => ['E', u, u + 0.45, Y1(k) + 0.45, Y1(k) + 0.7, 0.29, 0.32, 0x9a968c])).slice(7),
    ['E', 6.5, 7.6, -0.6, 3.3, 0, 0.14, 0xd8d6cf], ['E', 10.9, 11.5, -0.6, 3, 0, 0.14, 0xdcdad4], ['E', 0, 0.35, -0.6, 3.4, 0, 0.12, 0x8f8d86], ['S', 22.6, 23.5, -0.6, 3.4, 0, 0.12, 0x8f8d86], ['S', 17.1, 17.7, -0.6, 3.4, 0, 0.12, 0x9b9993], ['S', 9.1, 9.6, -0.6, GF, 0, 0.14, 0x55524d],
    ...[14.4, 18.6, 22.9].map((u) => ['E', u, u + 0.5, -0.6, 4, -0.5, 0.02, 0x6d6a62]),
    // the office of glass next door
    ...up(6, (k) => [['E', 24.02, 32.7, Y1(k) - 0.25, Y1(k) + 0.6, 0, 0.12, 0xd9dcdc]]), ['E', 24.02, 24.4, GF, 24, 0, 0.13, 0xd9dcdc],
  ],
  floors: [['E', [[11.5, 0], [23.4, 0], [23.4, -2.2], [11.5, -2.2]], 4.02, false, 0x6d6a62]],
  cloths: [['E', -0.7, 7.3, 3.5, 1.7, 0.6, 0x14564a, 0.1], ['E', 7.5, 11.5, 3.1, 1.6, 0.55, 0x6a6964, 0.1], ['S', 9.8, 23.4, 3.5, 2.4, 0.75, 0x17594a, 0.1], ['S', 0.3, 9, 3.5, 2.2, 0.7, 0x2d2623, 0.1]],
  rails: [['E', 0, 23.9, 25, 0.8, 0, 'bars', 0xb9bab6], ['S', 9.4, 23.5, 25, 0.8, 0, 'bars', 0xb9bab6]],
  boards: [
    ['E', 0, 7.1, 3.5, 4.98, 0.06, 'greg', 0.55], ['S', 17.7, 23.5, 3.55, 4.98, 0.06, 'steel', 0.3], ['E', 7.4, 11.5, 2.95, 4.72, 0.06, 'dog', 0.45], ['E', 0.4, 6.4, 0.1, 2.95, 0.05, 'pies', 0.6], ['S', 17.8, 22.5, 0.1, 2.95, 0.05, 'pies', 0.6], ['E', 4.9, 6.9, 2.72, 2.88, 1.84, 'valance'], ['S', 18.4, 20.8, 2.6, 2.76, 2.52, 'valance'],
    ['hall', 0.2, 3.5, 0, 3.1, 0.05, 'wallA'], ['hall', 3.7, 7.4, 0, 3.1, 0.05, 'wallB'], ['hall', 9.2, 11.8, 0, 3.1, 0.05, 'wallA'], ['E', 24.2, 28.3, 0, 3.4, 0.05, 'wallB'], ['E', 28.6, 32.5, 0, 3.4, 0.05, 'wallC'],
    ['E', 0.6, 6.9, Y1(0) + 0.12, Y1(0) + 2.75, 0.05, 'brown', 0.05], ['S', 17.8, 22.6, Y1(0) + 0.12, Y1(0) + 2.75, 0.05, 'brown', 0.05], ['E', 7.5, 16.9, Y1(0) + 0.95, Y1(0) + 2.75, 0.05, 'rent'], ['E', 17.6, 23.3, Y1(0) + 0.95, Y1(0) + 2.75, 0.05, 'four'], ['S', 9.7, 13, Y1(0) + 0.12, Y1(0) + 2.75, 0.05, 'two'], ['S', 13.5, 17.2, Y1(0) + 0.12, Y1(0) + 2.75, 0.05, 'two'],
    ...up(5, (k) => OFFICES.map(([f, a, z, pic], n) => [f, a, z, Y1(k + 1) + 0.95, Y1(k + 1) + 2.75, 0.05, pic, (n + 2 * k) % 5 < 2 ? 0.4 : 0])), ...up(5, (k) => [['E', 24.4, 32.7, Y1(k) + 0.6, Y1(k) + 2.9, 0.05, 'sky', k % 2 ? 0.25 : 0]]),
  ],
  pictures: shrunk({
    greg: [600, 126, (g, w, h) => { ground(g, w, h, '#dfe2e6'), (g.fillStyle = '#c3c6ca'); for (let k = 1; k < 5; k++) g.fillRect((w * k) / 5, 0, 1.5, h); gregoris(g, w * 0.46, h * 0.52, 74, '#f6f8f6'); }],
    steel: [480, 118, (g, w, h) => { ground(g, w, h, '#8b8d8c'), (g.fillStyle = '#53565a'); for (let y = 8; y < h - 6; y += 11) g.fillRect(8, y, w * 0.8, 5); rect(g, w * 0.84, 0, w * 0.16, h, '#dfe2e6'), gregoris(g, w * 0.42, h * 0.52, 64, '#e9ece9'); }],
    dog: [400, 172, (g, w, h) => { ground(g, w, h, '#d9d8d3'), dog(g, w * 0.5, h * 0.36, h * 0.5), says(g, 'Coffee Lab', w * 0.5, h * 0.82, w * 0.5, 'comic', h * 0.23, '#1c1c1e'); }],
    pies: [440, 210, shelves(['#d9a24e', '#c98a3c', '#e9d3a4', '#b8412e', '#8fae4c'], 21)], valance: [200, 16, (g, w, h) => (ground(g, w, h, '#14564a'), says(g, 'Γρηγόρης', w * 0.5, h * 0.5, w * 0.6, 'brush', 15, '#dfe9e2'))],
    wallA: [260, 240, rolled('#55565a', 3, '#8d86a8', '#1b1a22', ['#b9b6c4', '#2a2a30'])], wallB: [300, 250, rolled('#6b6a64', 11, '#9b3a33', '#20201f', ['#1f2226', '#d8d6cd'])], wallC: [280, 240, rolled('#8d8a80', 29, null, null, ['#22262b', '#5b2f38'])],
    brown: [420, 180, (g, w, h) => { ground(g, w, h, '#4a4138'); for (let k = 0; k < 4; k++) { const x = (w * k) / 4 + 5; rect(g, x, 6, w / 4 - 10, h * 0.66, ['#8a5f30', '#97693a', '#7d5429', '#8f6334'][k]), rect(g, x, h * 0.74, w / 4 - 10, h * 0.22, ['#7a552d', '#8a6236', '#6b7378', '#85592c'][k]); } g.strokeStyle = 'rgba(60,34,14,.55)', (g.lineWidth = 3); for (const y of [0.24, 0.36, 0.48]) for (const x of [0.1, 0.58]) g.beginPath(), g.moveTo(w * x, h * y), g.lineTo(w * (x + 0.22), h * y - 3), g.stroke(); }],
    rent: [560, 108, (g, w, h) => { strip(6, '#7f7d77', ['#4b4a58', '#54535f', '#3f4048'])(g, w, h), rect(g, w * 0.02, h * 0.16, w * 0.31, h * 0.5, '#e4e4e2'), says(g, 'ΔΙΑΤΙΘΕΤΑΙ', w * 0.2, h * 0.42, w * 0.2, 'plain', 21, '#5a2f35'), rect(g, w * 0.035, h * 0.26, w * 0.05, h * 0.3, '#b8332f'), rect(g, w * 0.52, h * 0.06, w * 0.46, h * 0.5, '#dfe0de'), says(g, 'ΕΝΟΙΚΙΑΖΟΝΤΑΙ ΓΡΑΦΕΙΑ', w * 0.75, h * 0.31, w * 0.42, 'plain', 20, '#a5322d'); }],
    two: [150, 78, strip(2, '#8a8a86', ['#8aa0ad', '#5b6a74'], 0.12)], four: [270, 78, strip(4, '#8a8a86', ['#8196a4', '#596771', '#8fa6b4', '#4d5a64'], 0.12)], six: [380, 78, strip(6, '#8a8a86', ['#7f93a0', '#4d5964', '#6b7d89', '#90a6b3'], 0.14)],
    sky: [330, 92, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5f94c8'), f.addColorStop(0.5, '#a5c6de'), f.addColorStop(1, '#3e6f9f'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#46525c'); for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 2, 0, 4, h); g.fillRect(0, h * 0.72, w, 3); }],
  }, 0.75, ['greg', 'dog', 'steel', 'rent']),
  glows: [['E', 3.4, 1.4, 3.4, 2.4, 2.3, 1.7], ['E', 9.3, 1.4, 2.8, 2.4, 1.8, 1.2], ['S', 20, 1.4, 3.2, 2.4, 2.2, 1.6], ['S', 5, 1.4, 3, 2.2, 1.6, 1]],
};

/* South west: ΒΕΝΕΤΗ, its neighbours in both streets, and the marquee of the theatre Αλεξάνδρα */
const COAL = 0x262827, DUN = 0x9a8f80, G2 = 5.5, F2 = 2.95, Y2 = (k) => G2 + F2 * k;
const breadRing = [[-40, -1, 1], [-16.8, 3.8, 1], [-23.1, 34.3, 1], [-45.8, 29.6, 0], [-43.8, 20.4, 2], [-37.1, 21.8, 2], [-36.5, 19.1, 2], [-33.7, 19.6, 2], [-32.1, 11.9, 2], [-42.2, 9.8, 0]];
function wheat(g, x, y, r) {
  (g.fillStyle = '#2f8f4a'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.strokeStyle = '#e9dfb4'), (g.lineWidth = r * 0.06), g.beginPath(), g.arc(x, y, r * 0.86, 0, 7), g.stroke(), (g.fillStyle = '#e3b64a');
  for (const a of [-0.5, 0, 0.5]) for (let k = 0; k < 5; k++) for (const s of [-1, 1]) g.beginPath(), g.ellipse(x + Math.sin(a) * r * (0.1 + 0.15 * k) + s * r * 0.08, y + r * 0.45 - Math.cos(a) * r * (0.2 + 0.18 * k), r * 0.06, r * 0.13, a + s * 0.5, 0, 7), g.fill();
}
const band = (a, b) => (g, w, h) => { ground(g, w, h, '#2b2d2c'), rect(g, 0, 0, w, 2.5, '#d9d8d2'), rect(g, 0, h - 2.5, w, 2.5, '#d9d8d2'); [[a, 0.13, '#c9a84a'], [b, 0.6, '#c8452c']].forEach(([t, x, c]) => { (g.fillStyle = c), g.beginPath(), g.arc(w * x, h * 0.5, h * 0.18, 0, 7), g.fill(), says(g, t, w * (x + 0.17), h * 0.52, w * 0.26, 'didot', h * 0.32, '#e6e4dc'); }); };
const hall = (g, w, h) => { ground(g, w, h, '#2b2d2c'), wheat(g, w / 2, h * 0.36, h * 0.27), says(g, 'ΒΕΝΕΤΗ', w / 2, h * 0.75, w * 0.62, 'didot', h * 0.2, '#f0eee6'), says(g, 'Food Hall', w / 2, h * 0.91, w * 0.4, 'didot', h * 0.1, '#d9d7ce', 500); };
const bread = {
  name: 'patision-cheyden bread', at: AT, seed: 3309, levels: 7, gf: G2, fh: F2, back: 1, first: 1, paint: DUN, slab: [0.2, 0xb1a899], ring: breadRing,
  frames: { N: { wall: 0 }, E: { wall: 1 }, L: { wall: 2 } },
  storeys: { 0: [[1.3, 'blind', { tint: 0xada293 }], [12, 'flats', { deep: 1.5 }], [15.2, 'blind'], [long(breadRing, 0), 'flats', { deep: 1.5 }]], 1: [[4.8, 'blind'], [25.4, 'flats', { deep: 1.5 }], [long(breadRing, 1), 'blind']], 2: [[long(breadRing, 2), 'blind', { tint: 0xa49a8b }]] },
  plain: [['N', 0, 12.1, -0.8, G2, 0, COAL], ['N', 12.1, 16, -0.8, G2, 0, 0x6d6a60], ['N', 16, null, -0.8, G2, 0, 0xcdc4a4], ['E', 17, null, -0.8, G2, 0, COAL], ['E', 4.4, 17, -0.8, G2, 0, 0x33312f], ['E', 0, 4.4, -0.8, G2, 0, 0x8f877a], ['L', 0, null, -0.8, G2, 0, 0x978d7f]],
  panes: [['N', 13, 15.6, 0.1, 3, 0.04, SHOP, SMALL], ['N', 17, 19.4, 0, 2.9, 0.04, SHOP, CAFE], ['E', 12.6, 16.6, 0, 2.7, 0.04, BIG, CAFE, 1], ['E', 1.2, 3.3, 0, 2.9, 0.04, DOOR]],
  boxes: [
    ...[0.05, 4.65, 8.35, 11.75].map((u) => ['N', u, u + 0.32, -0.6, 4.85, 0, 0.16, 0x1d1f1e]), ...[17, 21.4, 26.2, 30.7].map((u) => ['E', u, u + 0.36, -0.6, 4.85, 0, 0.16, 0x1d1f1e]), ...[4.4, 8.3, 12.1].map((u) => ['E', u, u + 0.4, -0.6, 4.85, 0, 0.16, 0x4b4742]),
    ['E', 0.3, 0.95, -0.6, 4.6, 0, 0.2, 0xa79d8d], ['E', 3.55, 4.2, -0.6, 4.6, 0, 0.2, 0xa79d8d], ['E', -0.6, 4.7, 4.95, 6.35, 0, 1.75, 0xc3cbc8], ['E', 1.3, 3.2, 2.95, 4, 0.02, 0.08, 0x5d4d1c],
    ['N', 12.1, 12.4, -0.6, 4.85, 0, 0.14, 0x7d7a70], ['N', 15.8, 16.1, -0.6, 4.85, 0, 0.16, 0x7d7a70], ['N', 20, 20.3, -0.6, 4.85, 0, 0.14, 0xb9b092],
    ...up(5, (k) => [['E', 0.9, 4.75, Y2(k) + 0.1, Y2(k) + 0.8, 0, 0.03, 0xaea393], ['E', 25.45, 31.1, Y2(k) + 0.1, Y2(k) + 0.8, 0, 0.03, 0xaea393]]),
  ],
  cloths: [['E', 17.2, 30.9, 3.25, 1.7, 0.6, 0x16382f, 0.18], ['N', 0.4, 4.7, 3.05, 0.9, 0.35, 0x1b4338, 0.18], ['N', 4.9, 11.9, 2.95, 2.4, 0.4, 0x1d4a3d, 0.18], ['N', 16.6, 19.9, 3.1, 1, 0.4, 0x26282a, 0.18], ['E', 12.6, 16.8, 3, 1.3, 0.5, 0x2e2c2a, 0.18]],
  sweeps: [{ path: [['E', 4.75], ['E'], ['N', null]], col: 0x2b2927, profile: [[0, 4.86], [1.9, 4.9], [1.9, 5.24], [0, 5.27]] }],
  boards: [
    ['N', 0.42, 4.6, 0.1, 2.9, 0.06, 'loaves', 0.65], ['N', 5, 8.3, 0.1, 2.9, 0.06, 'loaves', 0.65], ['N', 8.7, 11.7, 0.1, 2.9, 0.06, 'loaves', 0.6], ['N', 0.42, 4.6, 3.2, 3.95, 0.07, 'bandA', 0.35], ['N', 8.7, 11.7, 3.2, 3.95, 0.07, 'bandB', 0.35], ['N', 5, 8.3, 3, 4.8, 0.07, 'hall', 0.4],
    ['E', 26.6, 30.6, 3.1, 4.8, 0.07, 'hall', 0.4], ['E', 17.4, 21.4, 3.35, 4.1, 0.07, 'bandB', 0.35], ['E', 21.8, 26.2, 3.35, 4.1, 0.07, 'bandA', 0.35], ['E', 26.6, 30.6, 0.1, 2.9, 0.06, 'loaves', 0.6], ['E', 21.8, 26.2, 0.1, 2.9, 0.06, 'loaves', 0.6], ['E', 17.4, 21.4, 0.1, 2.9, 0.06, 'loaves', 0.6],
    ['E', 12.7, 16.8, 3.3, 4.5, 0.07, 'rockers', 0.5], ['E', 4.85, 8.3, 0, 3.6, 0.06, 'shutA'], ['E', 8.75, 12.1, 0, 3.6, 0.06, 'shutB'], ['E', -0.58, 4.68, 5, 6.3, 1.78, 'theatre', 0.35], ['E', 1.35, 3.15, 3, 3.95, 0.1, 'yellow', 0.6],
    ['N', 12.45, 15.75, 3.35, 4.8, 0.07, 'kitchen', 0.4], ['N', 16.6, 19.9, 3.3, 4.7, 0.07, 'berry', 0.45], ['N', 20.4, 23.6, 0, 3, 0.06, 'shutA'],
    ...up(5, (k) => [['E', 2.2, 3.8, Y2(k) + 0.85, Y2(k) + 2.25, 0.05, k % 2 ? 'win' : 'win2', k === 1 ? 0.4 : 0], ['E', 26.8, 28.4, Y2(k) + 0.85, Y2(k) + 2.25, 0.05, k > 2 ? 'win2' : 'win', k === 2 ? 0.4 : 0], ['N', 13, 14.1, Y2(k) + 0.95, Y2(k) + 2.2, 0.05, 'win'], ['L', 6, 7.4, Y2(k) + 0.9, Y2(k) + 2.2, 0.05, 'win2'], ['L', 15, 16.4, Y2(k) + 0.9, Y2(k) + 2.2, 0.05, 'win']]),
    ['E', 4.5, 9, Y2(4) + 0.1, Y2(4) + 1.1, 1.56, 'pilates'],
  ],
  pictures: shrunk({
    loaves: [400, 260, shelves(['#d9a24e', '#c07b34', '#e2c085', '#8a4a24', '#efe0bd'], 9, '#8f1f22')], bandA: [420, 74, band('BAKERY', 'Café ΒΕΝΕΤΗ')], bandB: [420, 74, band('MEALS', 'Café ΒΕΝΕΤΗ')], hall: [380, 206, hall],
    rockers: plate(400, 118, '#1c1b1a', [['ROCKERS', 0.52, 'tight', 58, '#d8c95a']]), shutA: [260, 270, rolled('#5b5a57', 17, '#3a6f8f', '#1b1f24')], shutB: [250, 270, rolled('#474542', 41, null, null, ['#a9a69b', '#7a4a52'])],
    theatre: [560, 138, (g, w, h) => { ground(g, w, h, '#c3cbc8'), rect(g, 0, 0, w, 6, '#e6eae8'), rect(g, 0, h - 6, w, 6, '#e6eae8'); [...'ΑΛΕΞΑΝΔΡΑ'].forEach((c, k) => { const x = w * (0.1 + 0.1 * k); says(g, c, x + 3, h * 0.56, 60, 'fat', 78, '#8b9793'), says(g, c, x, h * 0.53, 60, 'fat', 78, '#17473f'); }); }],
    yellow: [150, 80, (g, w, h) => { ground(g, w, h, '#8f7a2c'), rect(g, w * 0.25, h * 0.4, w * 0.5, h * 0.5, '#d9b52e'), tags(g, w * 0.28, h * 0.45, w * 0.44, h * 0.35, ['#7a5f14'], 5, 4, 2); }],
    kitchen: [360, 158, (g, w, h) => { ground(g, w, h, '#e2703a'), rect(g, 0, h * 0.78, w, h * 0.22, '#e9e7e1'), (g.fillStyle = '#2b2724'), g.beginPath(), g.moveTo(w * 0.3, h * 0.36), g.lineTo(w * 0.5, h * 0.06), g.lineTo(w * 0.7, h * 0.36), g.fill(), g.fillRect(w * 0.32, h * 0.36, w * 0.36, h * 0.36), says(g, 'ΣΠΙΤΙΚΗ', w / 2, h * 0.45, w * 0.32, 'comic', 28, '#f3efe6'), says(g, 'ΚΟΥΖΙΝΑ', w / 2, h * 0.62, w * 0.32, 'comic', 28, '#f3efe6'); }],
    berry: [330, 140, (g, w, h) => { ground(g, w, h, '#d5cba8'), (g.fillStyle = '#4a3a2c'); for (const [x, y, r] of [[0.5, 0.2, 15], [0.45, 0.28, 12], [0.56, 0.28, 13], [0.5, 0.36, 12]]) g.beginPath(), g.arc(w * x, h * y, r, 0, 7), g.fill(); says(g, 'coffee berry', w / 2, h * 0.64, w * 0.76, 'soft', 44, '#4a2f1f'); }],
    win: [120, 105, strip(2, '#d6d3ca', ['#77858f', '#5e6a72'])], win2: [120, 105, strip(2, '#d6d3ca', ['#5e6a72', '#77858f'], 0.9, '#aaa294')], pilates: plate(420, 94, '#d9dbd9', [['JUST PILATES', 0.5, 'tight', 50, '#33363a']]),
  }, 0.75, ['hall', 'bandA', 'bandB', 'theatre', 'kitchen', 'berry', 'rockers', 'pilates']),
  glows: [['N', 2.5, 1.4, 3.2, 2.6, 2, 1.2], ['N', 8.5, 1.4, 3.6, 2.6, 2, 1.2], ['N', 18, 1.3, 2.4, 2.2, 1.7, 1.1], ['E', 28, 1.4, 3.2, 2.6, 2, 1.2], ['E', 21, 1.4, 3.6, 2.6, 2, 1.2], ['E', 14.6, 1.3, 2.6, 2, 1.5, 0.9]],
};

/* North east: BSB in the white house of three storeys */
const IVORY = 0xe9e6dc, TRIM = 0xf3f1ea, G3 = 5.4, F3 = 4.45, Y3 = (k) => G3 + F3 * k;
const whiteRing = [[15, -14.7, 0], [27.8, -12.3, 2], [36.5, -11, 0], [34.4, 0.35, 1], [12.97, -3.66, 1]];
const WHITE = [['W', [1.45, 4.2, 5.7, 8.7]], ['S', [2, 5.2, 8.4, 11.6, 14.8, 18, 20.6]]];
/** A tall sash window: two leaves and a light over them. */
const leaves = (g, w, h) => { ground(g, w, h, '#eceae3'), rect(g, 9, 8, w - 18, h * 0.32 - 8, '#4a6a93'), rect(g, 9, h * 0.35, w / 2 - 12, h * 0.63, '#3f4d5c'), rect(g, w / 2 + 3, h * 0.35, w / 2 - 12, h * 0.63, '#4a5a6a'), (g.fillStyle = 'rgba(225,230,235,.4)'), g.fillRect(9, h * 0.37, w * 0.18, h * 0.6), g.fillRect(w * 0.7, h * 0.37, w * 0.18, h * 0.6); };
const lattice = (g, w, h) => { ground(g, w, h, '#eceae1'), (g.strokeStyle = '#8f8b80'), (g.lineWidth = 3); for (let x = 14; x < w - 6; x += 21) g.beginPath(), g.arc(x, h / 2, h * 0.27, 0, 7), g.stroke(), g.beginPath(), g.moveTo(x - 10, h * 0.2), g.lineTo(x + 10, h * 0.8), g.moveTo(x + 10, h * 0.2), g.lineTo(x - 10, h * 0.8), g.stroke(); };
const bsb = (n, robes, seed) => (g, w, h) => { dummies(n, '#6f8c80', robes, seed)(g, w, h), rect(g, 0, 0, w, h * 0.16, '#3d4a44'), rect(g, 0, h * 0.16, w, h * 0.13, '#17181a'), says(g, 'BSB', w / 2, h * 0.227, w * 0.6, 'plain', Math.min(h * 0.11, w * 0.32), '#e9e9e6'), (g.strokeStyle = '#17181a'), (g.lineWidth = 8), g.strokeRect(0, 0, w, h); };
const white = {
  name: 'patision-cheyden white', at: AT, seed: 7174, levels: 3, gf: G3, fh: F3, back: 0, first: 9, paint: IVORY, ring: whiteRing,
  frames: { S: { wall: 3 }, W: { wall: 4 } }, storeys: blind(whiteRing, 3, 4),
  plain: ['S', 'W'].map((f) => [f, 0, null, -0.8, G3, 0, IVORY]), panes: [['S', 14, 15.6, 0, 3, 0.05, DOOR]],
  boxes: [
    ...[['S', 21.8], ['W', 11.2]].flatMap(([f, e]) => [[f, 0, e, -0.8, 1.7, 0, 0.09, 0xdddad0], [f, 0, e, 1.7, 1.86, 0, 0.13, TRIM], ...[2.5, 3.1, 3.7, 4.3].map((y) => [f, 0, e, y, y + 0.03, 0, 0.025, 0xb9b5a9])]),
    ...WHITE.flatMap(([f, us]) => us.flatMap((u) => [0, 1].flatMap((k) => [[f, u - 0.78, u - 0.6, Y3(k) + 0.45, Y3(k) + 3.2, 0, 0.09, TRIM], [f, u + 0.6, u + 0.78, Y3(k) + 0.45, Y3(k) + 3.2, 0, 0.09, TRIM], [f, u - 0.95, u + 0.95, Y3(k) + 3.2, Y3(k) + 3.55, 0, 0.2, TRIM], [f, u - 0.95, u + 0.95, Y3(k) + 3.65, Y3(k) + 3.78, 0, 0.32, TRIM]]))),
    // stones of the corner
    ...up(14, (k) => [['W', 10.6 - 0.12 * (k % 2), 11.24, G3 + 0.35 + 0.6 * k, G3 + 0.8 + 0.6 * k, 0, 0.05, TRIM], ['S', 0, 0.6 + 0.12 * (k % 2), G3 + 0.35 + 0.6 * k, G3 + 0.8 + 0.6 * k, 0, 0.05, TRIM]]),
    ...[['W', 3.1, 6.8], ['S', 1, 3]].flatMap(([f, a, z]) => [0, 1].flatMap((k) => [[f, a, z, Y3(k) + 0.02, Y3(k) + 0.22, 0, 0.95, 0xc9c5b8], ...[a + 0.25, (a + z) / 2 - 0.13, z - 0.5].map((u) => [f, u, u + 0.26, Y3(k) - 0.4, Y3(k) + 0.02, 0, 0.7, 0xc9c5b8])])),
    ...[['W', 0.6, 2.5], ['W', 3.2, 6.7], ['W', 7.6, 9.9]].flatMap(([f, a, z]) => [[f, a, a + 0.28, -0.4, 4.75, 0, 0.13, TRIM], [f, z - 0.28, z, -0.4, 4.75, 0, 0.13, TRIM], [f, a, z, 4.55, 4.85, 0, 0.18, TRIM]]), ...[2, 5.2, 8.4, 11.6].flatMap((u) => [['S', u - 1, u - 0.72, -0.4, 4.6, 0, 0.13, TRIM], ['S', u + 0.72, u + 1, -0.4, 4.6, 0, 0.13, TRIM], ['S', u - 1, u + 1, 4.4, 4.7, 0, 0.18, TRIM]]),
  ],
  sweeps: [{ path: [['W', 0], ['W'], ['S', null]], col: TRIM, profile: [[0, G3 - 0.35], [0.22, G3 - 0.25], [0.26, G3 - 0.02], [0, G3 + 0.01]] }, { path: [['W', 0], ['W'], ['S', null]], col: TRIM, profile: [[0, 13.55], [0.3, 13.7], [0.75, 13.95], [0.8, 14.3], [0, 14.35]] }, { path: [['W', 0], ['W'], ['S', null]], col: 0x9a5138, profile: [[0, 14.36], [0.95, 14.34], [0.95, 14.46], [0, 14.75]] }],
  rails: [['W', 3.1, 6.8, Y3(1) + 0.22, 1, 0.92, 'ornate', 0x2f3133], ['W', 3.1, 6.8, Y3(0) + 0.22, 1, 0.92, 'ornate', 0x2f3133], ['S', 1, 3, Y3(0) + 0.22, 1, 0.92, 'ornate', 0x2f3133], ['S', 1, 3, Y3(1) + 0.22, 1, 0.92, 'ornate', 0x2f3133]],
  boards: [
    ['W', 0.88, 2.22, 0.1, 4.5, 0.05, 'narrow', 0.5], ['W', 3.48, 6.42, 0.1, 4.5, 0.05, 'wide', 0.5], ['W', 7.88, 9.62, 0.1, 4.5, 0.05, 'narrow', 0.5], ...[2, 5.2, 8.4, 11.6].map((u) => ['S', u - 0.7, u + 0.7, 0.1, 4.35, 0.05, 'narrow', 0.5]),
    ...WHITE.flatMap(([f, us]) => us.flatMap((u, n) => [0, 1].map((k) => [f, u - 0.6, u + 0.6, Y3(k) + ((f === 'W' ? n === 1 || n === 2 : !n) ? 0.25 : 0.95), Y3(k) + 3.2, 0.05, 'leaves', (n * 3 + k) % 5 === 1 ? 0.3 : 0]))),
    ...[1.45, 8.7].flatMap((u) => [0, 1].map((k) => ['W', u - 0.75, u + 0.75, Y3(k) + 0.2, Y3(k) + 0.9, 0.1, 'lattice'])), ...[5.2, 8.4, 11.6, 14.8, 18, 20.6].flatMap((u) => [0, 1].map((k) => ['S', u - 0.75, u + 0.75, Y3(k) + 0.2, Y3(k) + 0.9, 0.1, 'lattice'])),
    ['W', 3.15, 6.75, Y3(0) + 0.25, Y3(0) + 1.4, 0.97, 'lessons', 0.1], ['W', 7.4 + 2.9, 11, 3, 3.45, 0.06, 'street'], ['W', 6.85, 7.5, 1.95, 2.6, 0.06, 'scrawl'], ['S', 3.2, 4, 0.5, 1.6, 0.11, 'scrawl'],
  ],
  pictures: shrunk({
    leaves: [96, 180, leaves], lattice: [150, 60, lattice], narrow: [160, 400, bsb(1, ['#2f9fb5'], 5)], wide: [320, 400, bsb(3, ['#27407a', '#c9cfae', '#d98d5a'], 13)],
    lessons: plate(440, 140, '#e3e5e6', [['ΦΡΟΝΤΙΣΤΗΡΙΟ', 0.28, 'plain', 40, '#33415e'], ['Πανεπιστημιακά Μαθήματα', 0.6, 'plain', 24, '#33415e'], ['Ξένες Γλώσσες - Διαγωνισμοί ΑΣΕΠ', 0.84, 'plain', 20, '#33415e']]), street: plate(80, 50, '#27519b', [['ΠΑΤΗΣΙΩΝ', 0.5, 'plain', 14, '#fff']]),
    scrawl: [90, 100, (g, w, h) => (ground(g, w, h, '#e3e0d5'), tags(g, 0, 0, w, h, ['#4a4a4a', '#c0566f'], 7, 3, 2.5))],
  }, 0.75, ['lessons', 'street', 'leaves']),
  glows: [['W', 5, 1.3, 3, 2.1, 2.2, 1.9], ['S', 4, 1.3, 3, 2.1, 2.2, 1.9]],
};

/* Next to it in Πατησίων: seven floors of stone bands and glass, New DAY on them */
const STONE = 0xc4beb2, G4 = 7.6, F4 = 3.3, Y4 = (k) => G4 + F4 * k;
const dayRing = [[15, -14.7, 1], [19.3, -36.2, 1], [39.8, -32.1, 0], [37.8, -21.5, 2], [32.7, -22.4, 2], [32.3, -20.2, 2], [29.4, -20.8, 2], [27.8, -12.3, 0]];
const day = {
  name: 'patision-cheyden day', at: AT, seed: 2177, levels: 7, gf: G4, fh: F4, back: 0, first: 9, paint: STONE, ring: dayRing,
  frames: { W: { wall: 0 }, N: { wall: 1 } }, storeys: blind(dayRing, 0, 1),
  plain: [['W', 0, null, -0.8, G4, 0, 0x4a4743], ['N', 0, null, -0.8, G4, 0, STONE]], panes: [['W', 14, 16.6, 0, 3.3, 0.05, BIG, BAKERY, 1], ['W', 16.8, 20.8, 0.2, 3.3, 0.05, BIG, BAKERY, 1], ['W', 0.5, 2.6, 0, 3.2, 0.05, SHOP, CLOTHES], ['W', 2.8, 5.2, 0, 3.2, 0.05, BIG, CLOTHES, 1]],
  boxes: [
    ...up(7, (k) => [['W', 0, 21.9, k ? Y4(k - 1) + 2.45 : 6.9, k > 5 ? 28.3 : Y4(k) + 0.85, 0, 0.22, k % 2 ? 0xc9c3b7 : 0xbdb7ab], ['W', 0, 21.9, (k ? Y4(k - 1) + 3 : 7.2), (k ? Y4(k - 1) + 3.05 : 7.25), 0.23, 0.24, 0x8f897d]]), ['W', 0, 0.3, 7, 28.2, 0, 0.2, STONE], ['W', 21.5, 21.9, 7, 28.2, 0, 0.2, STONE],
    ['W', 11, 11.9, Y4(3) + 0.5, Y4(3) + 1.1, 0.24, 0.7, 0xd9d9d4],
    ['W', 13.3, 21.6, 4.45, 4.62, 0, 0.2, 0x8c2a26], ['W', 13.3, 21.6, 6.6, 6.78, 0, 0.2, 0x8c2a26], ['W', 5.4, 5.85, -0.6, 7, 0, 0.16, 0x9a958a], ['W', 13, 13.45, -0.6, 6.6, 0, 0.18, 0x8a7a66],
    // rough stones at the side of the baker's
    ...up(11, (k) => [['W', 20.95 + 0.06 * (k % 3), 21.75, 0.42 * k - 0.4, 0.42 * k - 0.02, 0, 0.14 + 0.06 * (k % 2), [0x9a7355, 0x8a6248, 0xa8866a][k % 3]]]),
  ],
  cloths: [['W', 13.4, 21.4, 4.4, 1.5, 0.45, 0xc5bba9, 0.21], ['W', 0.2, 5.3, 3.75, 0.9, 0.3, 0x3a3f42, 0.1]],
  boards: [
    ['W', 6.3, 15.8, Y4(3) + 2.5, Y4(4) + 0.95, 0.42, 'newday', 0.6], ['W', 13.45, 21.5, 4.64, 6.58, 0.06, 'village', 0.35], ['W', 5.9, 12.95, 4.55, 6.65, 0.1, 'locker', 0.35], ['W', 5.9, 12.95, 3.65, 4.4, 0.14, 'clothes', 0.3], ['W', 0.2, 5.3, 3.8, 4.6, 0.1, 'store', 0.3], ['W', 0.3, 5.3, 4.8, 6.7, 0.06, 'glass', 0.1], ['W', 6, 9.3, 0.1, 3.5, 0.05, 'rack', 0.5], ['W', 9.6, 12.9, 0.1, 3.5, 0.05, 'rack', 0.5],
    ...up(6, (k) => [['W', 0.3, 7.4], ['W', 7.4, 14.5], ['W', 14.5, 21.5]].map(([f, a, z], n) => [f, a, z, Y4(k) + 0.85, Y4(k) + 2.45, 0.05, (n + k) % 3 ? 'row' : 'row2', (n * 2 + k) % 5 === 0 ? 0.4 : 0])),
  ],
  pictures: shrunk({
    newday: [620, 118, (g, w, h) => { ground(g, w, h, '#c6c0b4'), (g.fillStyle = '#b4aea2'), g.fillRect(0, h * 0.25, w, h * 0.035), g.fillRect(0, h * 0.7, w, h * 0.035); g.save(), g.transform(1, 0, -0.16, 1, 12, 0); const word = (t, x, wide, face, size, col) => { for (const [d, c] of [[5, '#f2f1ee'], [0, col]]) (g.lineJoin = 'round'), says(g, t, x - d * 0.6, h * 0.52 + d * 0.6, wide, face, size, c), d && ((g.strokeStyle = c), (g.lineWidth = 7), g.strokeText(t, x, h * 0.52, wide)); }; word('New', w * 0.26, w * 0.4, 'fat', 96, '#2f5cb0'), word('DAY', w * 0.73, w * 0.46, 'fat', 112, '#c9302c'), g.restore(); }],
    village: [640, 154, (g, w, h) => { const r = dice(4); ground(g, w, h, '#a87f4a'); for (let y = 0; y < h; y += 14) for (let x = -20 * r(); x < w; x += 60 + 50 * r()) rect(g, x, y, 100, 12.5, ['#b18a54', '#9f7643', '#bb965f', '#a67d49'][Math.floor(4 * r())]); const x = w * 0.5, y = h * 0.5; (g.fillStyle = '#f3efe6'), g.beginPath(), g.ellipse(x + 20, y - 28, 70, 42, 0, 0, 7), g.fill(), (g.fillStyle = '#c8302a'), g.beginPath(), g.ellipse(x + 20, y - 20, 62, 34, 0, 0, 7), g.fill(), (g.fillStyle = '#ecc63c'); for (let k = 0; k < 9; k++) g.beginPath(), g.moveTo(x + 20, y - 14), g.lineTo(x + 20 + 52 * Math.cos(-0.25 - k * 0.33), y - 14 + 42 * Math.sin(-0.25 - k * 0.33)), g.lineTo(x + 20 + 40 * Math.cos(-0.45 - k * 0.33), y - 14 + 32 * Math.sin(-0.45 - k * 0.33)), g.fill();
      rect(g, x - 118, y - 6, 262, 62, '#4a3524'), says(g, 'το', x - 100, y - 22, 40, 'fat', 30, '#f6f3ea'), says(g, 'χωριάτικο', x + 12, y + 24, 240, 'fat', 56, '#f6f3ea'); }],
    locker: [560, 166, (g, w, h) => { ground(g, w, h, '#dcdedd'), (g.fillStyle = '#a8322f'), g.beginPath(), g.moveTo(40, h * 0.72), g.lineTo(70, h * 0.18), g.lineTo(98, h * 0.72), g.fill(), rect(g, 112, h * 0.2, 13, h * 0.52, '#25272b'), rect(g, 134, h * 0.26, 12, h * 0.46, '#25272b'), says(g, 'BRAND', w * 0.42, h * 0.5, 150, 'plain', 44, '#a8322f'), says(g, 'LOCKER', w * 0.72, h * 0.5, 170, 'plain', 44, '#25272b'), says(g, 'ΑΝΔΡΙΚΑ - ΓΥΝΑΙΚΕΙΑ - ΠΑΙΔΙΚΑ', w * 0.58, h * 0.84, 380, 'plain', 19, '#25272b'); }],
    clothes: plate(560, 60, '#c9c3a8', [['ΕΠΩΝΥΜΑ ΡΟΥΧΑ ΑΝΔΡΙΚΑ ΓΥΝΑΙΚΕΙΑ ΠΑΙΔΙΚΑ', 0.53, 'plain', 28, '#2a2925']]), store: [400, 64, (g, w, h) => { ground(g, w, h, '#cfcac0'), tags(g, w * 0.08, 0, w * 0.32, h, ['#b8763a'], 3, 3, 7), says(g, 'STORE', w * 0.63, h * 0.53, w * 0.36, 'slab', 42, '#b8763a'); }],
    glass: [300, 114, strip(3, '#3b3d3e', ['#59656b', '#6d7a80'])], rack: [260, 268, dummies(3, '#8a8f8a', ['#33415e', '#b9b2a2', '#7a3038'], 23)], row: [300, 68, strip(7, '#5f6163', ['#8fa3ad', '#6d7e88', '#a7b8bf', '#59676f'], 0.1)], row2: [300, 68, strip(7, '#5f6163', ['#7f949e', '#4e5a62', '#8fa3ad'], 0.3)],
  }, 0.75, ['newday', 'village', 'locker', 'clothes', 'store']),
  glows: [['W', 17.5, 1.5, 3.6, 2.6, 2, 1.2], ['W', 9.4, 1.4, 3.2, 2.2, 2.2, 1.9], ['W', 2.8, 1.4, 2.6, 2.2, 2, 1.5]],
};

/* South east: the old block of flats with bays and iron balconies */
const PUTTY = 0xb9b19f, LIGHT = 0xcac3b2, G5 = 5, F5 = 3.75, Y5 = (k) => G5 + F5 * k;
const oldRing = [[18.7, 31.3, 0], [6.5, 29.1, 1], [11, 8.4, 1], [22.9, 10.6, 0]];
const oldPane = (shut) => (g, w, h) => { ground(g, w, h, '#d5cfc0'), strip(3, '#c9c4b6', ['#5d6a72', '#77858c', '#4d585f'])(g, w, h), rect(g, 0, 0, w, h * shut, '#9d968a'), (g.fillStyle = 'rgba(50,46,40,.35)'); for (let y = 3; y < h * shut; y += 6) g.fillRect(0, y, w, 2); if (shut < 0.9) (g.fillStyle = '#c9c4b6'), g.fillRect(0, h * Math.max(shut, 0.3), w, 5); };
const TOWERS = [['W', 1, 4.1], ['W', 17.1, 20.2], ['N', 7.6, 10.9]];
const bay = (f, a, z) => [
  [f, a, z, Y5(0) + 0.25, Y5(3) - 0.1, 0, 0.75, PUTTY], ...[a - 0.03, z - 0.32].map((u) => [f, u, u + 0.35, Y5(1) + 0.3, Y5(3) - 0.35, 0, 0.8, LIGHT]), [f, a + 0.75, a + 0.95, Y5(1) + 0.3, Y5(3) - 0.35, 0.75, 0.82, LIGHT], [f, z - 0.95, z - 0.75, Y5(1) + 0.3, Y5(3) - 0.35, 0.75, 0.82, LIGHT],
  [f, a - 0.3, z + 0.3, Y5(3) - 0.15, Y5(3) + 0.12, 0, 1.15, LIGHT], [f, a - 0.35, z + 0.35, Y5(1) - 0.02, Y5(1) + 0.18, 0, 1.45, LIGHT],
];
const seven = (j) => 10.6 + 3.03 * j;
const old = {
  name: 'patision-cheyden old', at: AT, seed: 13347, levels: 5, gf: G5, fh: F5, back: 0, first: 9, paint: PUTTY, ring: oldRing,
  frames: { W: { wall: 1 }, N: { wall: 2 } }, storeys: blind(oldRing, 1, 2),
  plain: [['W', 0, null, -0.8, G5, 0, 0x9a9384], ['N', 0, null, -0.8, G5, 0, 0x9a9384]],
  panes: [['W', seven(-2) - 0.85, seven(-2) + 0.85, 0, 3, 0.05, BIG, CLOTHES], ['N', 4.6, 6.2, 0, 3, 0.05, BIG, CLOTHES]],
  boxes: [
    // grooves of the smooth stones, all the way up between the bays
    ...up(9, (k) => [['W', 0, 21.18, 0.55 + 0.46 * k, 0.585 + 0.46 * k, 0, 0.025, 0x6b6558], ['N', 0, 12.09, 0.55 + 0.46 * k, 0.585 + 0.46 * k, 0, 0.025, 0x6b6558]]),
    ...up(17, (k) => [['W', 0, 1, 5.6 + 0.62 * k, 5.63 + 0.62 * k, 0, 0.025, 0x857d6d], ['W', 20.2, 21.18, 5.6 + 0.62 * k, 5.63 + 0.62 * k, 0, 0.025, 0x857d6d], ['N', 10.95, 12.09, 5.6 + 0.62 * k, 5.63 + 0.62 * k, 0, 0.025, 0x857d6d], ['W', 4.4, 5.3, 5.6 + 0.62 * k, 5.63 + 0.62 * k, 0, 0.025, 0x857d6d], ['W', 15.9, 16.8, 5.6 + 0.62 * k, 5.63 + 0.62 * k, 0, 0.025, 0x857d6d]]),
    ...up(8, (j) => [['W', seven(j - 4) + (j === 4 ? 1.35 : j === 3 ? 0.95 : 0.98), seven(j - 3) - (j === 3 ? 1.35 : 0.98), -0.6, 4.15, 0, 0.2, 0xa39c8d]]).slice(0, 7), ['W', 20.7, 21.18, -0.6, 4.15, 0, 0.2, 0xa39c8d], ...[0, 3.7, 6.9, 11].map((u) => ['N', u, u + 0.95, -0.6, 4.15, 0, 0.2, 0xa39c8d]),
    ['W', 0, 21.18, -0.8, 0.12, 0, 0.28, 0x8b8578], ['N', 0, 12.09, -0.8, 0.12, 0, 0.28, 0x8b8578],
    ...TOWERS.flatMap((t) => bay(...t)),
    // the middle of the front stands out on the second floor, under a balcony
    ['W', 6.9, 14.2, Y5(1) + 0.2, Y5(2) - 0.1, 0, 0.55, PUTTY], ...[7, 9.55, 11.5, 13.75].map((u) => ['W', u, u + 0.35, Y5(1) + 0.2, Y5(2) - 0.1, 0.55, 0.62, LIGHT]), ['W', 6.7, 14.4, Y5(2) - 0.12, Y5(2) + 0.12, 0, 1.5, LIGHT],
    ['W', 5, 16.1, Y5(3) - 0.1, Y5(3) + 0.12, 0, 1, LIGHT], ['W', 4.7, 16.5, Y5(1) - 0.02, Y5(1) + 0.18, 0, 1.45, LIGHT], ['W', 0.6, 20.6, G5 - 0.02, G5 + 0.2, 0, 1.3, LIGHT],
    ...up(4, (k) => [['N', 0.8, 5.6, Y5(k) - 0.02, Y5(k) + 0.18, 0, 1.4, LIGHT]]), ['N', 7.2, 11.3, G5 - 0.02, G5 + 0.2, 0, 1.3, LIGHT],
    ...[5.35, 6.7, 14.35, 15.55].map((u) => ['W', u, u + 0.2, Y5(3) + 0.3, 19.2, 0, 0.12, LIGHT]), ...[7.7, 9.6, 11.6, 13.4].map((u) => ['W', u, u + 0.2, Y5(3) + 0.3, 19.2, 0, 0.12, LIGHT]),
    // the way in: a recess with a gate before it
    ['W', 9.25, 9.6, -0.4, 4.4, 0, 0.12, 0xb59d7e], ['W', 11.6, 11.95, -0.4, 4.4, 0, 0.12, 0xb59d7e], ['W', 9.25, 11.95, 3.6, 4.4, 0, 0.12, 0xb59d7e], ['W', seven(2) - 1, seven(2) + 1, 2.9, 3.5, 0.06, 0.4, 0x2f3032],
    ...[0, 5.4, 15.6, 20.2].map((u) => ['W', u, u + 0.95, 20.7, 21.15, -0.5, 0.05, LIGHT]), ['N', 11.1, 12.09, 20.7, 21.15, -0.5, 0.05, LIGHT],
  ],
  sweeps: [{ path: [['N', 0], ['N'], ['W', null]], col: LIGHT, profile: [[0, 4.2], [0.3, 4.35], [0.35, 4.6], [0, 4.7]] }, { path: [['N', 0], ['N'], ['W', null]], col: 0xc4bdac, profile: [[0, 19.35], [0.5, 19.5], [1.25, 19.8], [1.3, 20.2], [0, 20.6]] }],
  rails: [
    ['W', 0.6, 20.6, G5 + 0.2, 0.95, 1.26, 'ornate', 0x34322f], ['W', 4.7, 16.5, Y5(1) + 0.18, 0.95, 1.41, 'ornate', 0x34322f], ['W', 6.7, 14.4, Y5(2) + 0.12, 0.9, 1.46, 'ornate', 0x34322f], ['W', 5, 16.1, Y5(3) + 0.12, 0.9, 0.96, 'ornate', 0x34322f], ['N', 7.2, 11.3, G5 + 0.2, 0.95, 1.26, 'ornate', 0x34322f],
    ...TOWERS.flatMap(([f, a, z]) => [[f, a - 0.35, z + 0.35, Y5(1) + 0.18, 0.95, 1.41, 'ornate', 0x34322f], [f, a - 0.3, z + 0.3, Y5(3) + 0.12, 0.85, 1.1, 'ornate', 0x34322f], [f, a + 1, z - 1, Y5(2) + 0.35, 0.8, 0.84, 'ornate', 0x34322f]]), ...up(4, (k) => [['N', 0.8, 5.6, Y5(k) + 0.18, 0.95, 1.36, 'ornate', 0x34322f]]), ['W', 9.5, 11.7, 0, 2.3, 0.18, 'bars', 0x6b6a66],
  ],
  boards: [
    ...TOWERS.flatMap(([f, a, z], n) => [0, 1, 2, 3].map((k) => [f, (a + z) / 2 - 0.62, (a + z) / 2 + 0.62, Y5(k) + 0.4, Y5(k) + 2.95, k > 2 ? 0.05 : 0.78, (k + n) % 3 ? 'pane' : 'half', (k + n) % 4 === 1 ? 0.35 : 0])), ...TOWERS.flatMap(([f, a, z]) => [1, 2].flatMap((k) => [[f, a + 0.36, a + 0.74, Y5(k) + 0.8, Y5(k) + 2.9, 0.78, 'slit'], [f, z - 0.74, z - 0.36, Y5(k) + 0.8, Y5(k) + 2.9, 0.78, 'slit']])),
    ...[5.55, 14.55].flatMap((u, n) => [0, 1, 2, 3].map((k) => ['W', u, u + 1.1, Y5(k) + 0.55, Y5(k) + 2.75, 0.05, (k + n) % 2 ? 'half' : 'pane'])), ...[7.95, 10, 12.05].flatMap((u, n) => [0, 1, 2, 3].map((k) => ['W', u, u + 1.4, Y5(k) + 0.35, Y5(k) + 2.8, k === 1 ? 0.58 : 0.05, n === 1 ? 'down' : k === 2 ? 'half' : 'pane', n === 2 && k === 1 ? 0.35 : 0])), ...[1.4, 3.8].flatMap((u, n) => [0, 1, 2, 3].map((k) => ['N', u, u + 1.2, Y5(k) + 0.3, Y5(k) + 2.75, 0.05, (k + n) % 2 ? 'half' : 'pane'])),
    ['W', seven(-3) - 0.95, seven(-3) + 0.95, 0.15, 4.05, 0.05, 'frocks', 0.5], ['W', seven(-1) - 0.95, seven(-1) + 0.95, 0.15, 4.05, 0.05, 'frocks2', 0.5], ['N', 8, 10.9, 0.15, 4.05, 0.05, 'frocks', 0.5], ['N', 1.1, 3.6, 0.15, 4.05, 0.05, 'frocks2', 0.5], ['W', seven(-2) - 0.95, seven(-2) + 0.95, 3.1, 3.75, 0.24, 'sign', 0.5], ['N', 4.5, 6.4, 3.1, 3.75, 0.24, 'sign', 0.5], ['W', 9.6, 11.6, 0.1, 3.6, 0.05, 'dark'],
    ['W', seven(1) - 0.95, seven(1) + 0.95, 0.1, 4.05, 0.05, 'postersA'], ['W', seven(2) - 0.95, seven(2) + 0.95, 0.1, 2.9, 0.05, 'postersB'], ['W', seven(3) - 0.95, seven(3) + 0.95, 0.1, 4.05, 0.05, 'postersC'], ['W', seven(2) + 1.05, seven(3) - 1.05, 0.2, 2.5, 0.22, 'blue'], ['W', 0.05, 0.6, 0.6, 2.9, 0.22, 'red'], ['W', 3.05, 4.05, 0.3, 2, 0.22, 'black'],
  ],
  pictures: shrunk({
    pane: [96, 180, oldPane(0.18)], half: [96, 180, oldPane(0.5)], down: [96, 180, oldPane(1)], slit: [34, 170, oldPane(0.25)], dark: [130, 230, (g, w, h) => (ground(g, w, h, '#151413'), rect(g, w * 0.1, h * 0.05, w * 0.8, h * 0.3, '#24211d'))],
    frocks: [220, 430, dummies(2, '#a9ada8', ['#8f9a2e', '#8a93a0'], 31)], frocks2: [220, 430, dummies(2, '#b1aca5', ['#a8295a', '#7d8f7c'], 57)], sign: plate(210, 72, '#1d1c1c', [['PARANOIA', 0.54, 'tight', 48, '#e9e7e2']]),
    ...Object.fromEntries([['A', 3], ['B', 8], ['C', 14]].map(([n, s]) => [`posters${n}`, [210, n === 'B' ? 310 : 430, (g, w, h) => { rolled(n === 'B' ? '#3b3a3c' : '#4d5452', s, null, null, ['#d8d6cd', '#2a2a30'])(g, w, h); const r = dice(s); for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) if (r() > 0.12) { const c = [['#b3343a', '#b8393f', '#a82f38'], ['#5a4478', '#b3343a', '#d9d6cc'], ['#6d4f8a', '#cfa93a', '#d3d0c6']][n === 'A' ? 0 : n === 'B' ? 1 : 2][Math.floor(3 * r())], X = 5 + x * 67, Y = h - 235 + y * 74; rect(g, X, Y, 62, 70, c), rect(g, X + 6, Y + 7, 50, 9, 'rgba(255,255,255,.75)'), rect(g, X + 6, Y + 22, 34, 4, 'rgba(20,18,20,.6)'), rect(g, X + 6, Y + 31, 44, 4, 'rgba(255,255,255,.5)'), rect(g, X + 14, Y + 42, 30, 20, 'rgba(20,18,20,.45)'); } }]])),
    blue: [100, 230, (g, w, h) => (ground(g, w, h, '#a39c8d'), piece(g, 2, h * 0.1, w - 4, h * 0.42, '#2f7fb5', '#d9e4ea', 9), tags(g, 0, h * 0.55, w, h * 0.45, ['#2f7fb5', '#33333a'], 19, 3))], red: [60, 230, (g, w, h) => (ground(g, w, h, '#a39c8d'), tags(g, 4, 0, w - 8, h * 0.4, ['#b8323c'], 12, 2, 4), tags(g, 0, h * 0.45, w, h * 0.5, ['#25262b', '#3f7fa8'], 33, 3))], black: [100, 170, (g, w, h) => { ground(g, w, h, '#a39c8d'); for (let k = 0; k < 4; k++) tags(g, 6, (h * k) / 4, w - 12, h / 4, ['#25262b'], 61 + k * 7, 4, 3); }],
  }, 0.75, ['sign', 'pane', 'half', 'red']),
  glows: [['W', 2, 1.3, 2.6, 2.3, 2.1, 1.6], ['W', 7.6, 1.3, 2.4, 2.3, 2.1, 1.6], ['N', 9.4, 1.3, 2.6, 2.3, 2.1, 1.6]],
};

/* Next to it: ΑΚΜΗ behind stripes of blue */
const G6 = 4.6, F6 = 3, Y6 = (k) => G6 + F6 * k, akmiRing = [[3.4, 46.7, 1], [6.5, 29.1, 0], [23.1, 32.1, 2], [20, 49.6, 0]], BLUES = [0x9aa9b8, 0x7f9cba, 0x8fa8c4, 0x5f86b3, 0x7f9fc2, 0x4f79ab, 0x6f93b9];
const akmi = {
  name: 'patision-cheyden akmi', at: AT, seed: 1133, levels: 7, gf: G6, fh: F6, back: 0, first: 9, paint: 0x8fa8c4, ring: akmiRing, frames: { W: { wall: 0 }, S: { wall: 3 } }, storeys: blind(akmiRing, 0),
  plain: [['W', 0, null, -0.8, G6, 0, 0x77797a]], panes: [['W', 1.2, 3.4, 0, 3, 0.05, BIG, OFFICE], ['W', 4, 6, 0, 2.7, 0.05, DOOR], ['W', 11, 17, 0.1, 3, 0.05, BIG, OFFICE, 2]],
  boxes: [...up(7, (k) => [['W', 0, 17.8, k ? Y6(k - 1) + 2.45 : G6 - 0.4, k > 5 ? 23 : Y6(k) + 0.95, 0, 0.16, BLUES[k]]]), ['W', 0, 10.4, 3.1, 4.1, 0, 0.5, 0x8b8d8d], ...[0, 6.2, 10.3, 17.3].map((u) => ['W', u, u + 0.5, -0.6, 3.1, 0, 0.14, 0x6d6f70]),
    // a blue wave of tin climbs the front
    ...up(9, (k) => [['W', 11.2 + 1.1 * Math.sin(k / 2.4), 12.2 + 1.1 * Math.sin(k / 2.4), 11 + 1.05 * k, 12.1 + 1.05 * k, 0.2, 0.5, 0x2450b0]]), ['W', 9.4, 11.6, 10.4, 11.6, 0.2, 0.5, 0x2450b0]],
  boards: [['W', 5.2, 10.3, 3.15, 4.05, 0.53, 'akmi', 0.5], ...up(6, (k) => [['W', 0.2, 8.8], ['W', 8.9, 17.6]].map(([f, a, z], n) => [f, a, z, Y6(k) + 0.95, Y6(k) + 2.45, 0.05, k < 2 ? 'grey' : 'blue', (n + k) % 4 === 1 ? 0.35 : 0])), ...up(5, (k) => [['W', 2 + 1.7 * k, 6 + 1.7 * k, Y6(k + 1) - 0.5, Y6(k + 1) + 0.9, 0.18, 'slant']])],
  pictures: shrunk({ akmi: [480, 84, (g, w, h) => { ground(g, w, h, '#8b8d8d'), (g.strokeStyle = '#2348a8'), (g.lineWidth = 12), (g.lineCap = 'round'), g.beginPath(), g.moveTo(w * 0.14, h * 0.12), g.quadraticCurveTo(w * 0.17, h * 0.9, w * 0.05, h * 0.82), g.stroke(), says(g, 'ΑΚΜΗ', w * 0.57, h * 0.54, w * 0.66, 'fat', 74, '#2348a8'); }], blue: [330, 58, strip(8, '#dfe5ea', ['#8fb8d6', '#6f9dc2', '#a5cbe2'])], grey: [330, 58, strip(8, '#8f9494', ['#7f8d92', '#5f6c72'], 0.15)], slant: [200, 70, (g, w, h) => { ground(g, w, h, '#7f9cba'), (g.fillStyle = '#d5dde6'), g.beginPath(), g.moveTo(0, h), g.lineTo(w * 0.55, 0), g.lineTo(w, 0), g.lineTo(w * 0.5, h), g.fill(); }] }, 0.75, ['akmi']),
  glows: [['W', 14, 1.3, 3, 1.8, 2, 2.3]],
};

export const PORTRAITS = { '16_19': { 6732: lab, 3309: bread, 7174: white, 2177: day, 13347: old, 1133: akmi } };
