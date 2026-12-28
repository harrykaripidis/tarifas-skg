// Αθηνάς with Λυκούργου, at the north-east of Πλατεία Κοτζιά. Measured on Mapillary 1545798696620675, 1430324168715332, 1911165616492147, 1973685313581214 and 1184851733197572 (21 December 2025), 2339766269796702,
// 1562547958400274, 1400784231435437 and 2129449857867206 (19 December 2025), and on 220117370884831, 939045130545991 and 1056207935360177 (June 2023) for what cars and trees hid later.
// The map gives the hotel one height all over; its eastern third is only a low arcade with terraces, so the ring here is the tower alone and the arcade is built out in front of it.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-627, -801];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const upTo = (n) => Array.from({ length: n }, (_, k) => k);
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const strokes = (g, x, y, w, h, col) => { (g.strokeStyle = col), (g.lineWidth = h * 0.18), g.beginPath(); for (let k = 0; k * h * 0.8 < w; k++) g.moveTo(x + k * h * 0.8, y), g.lineTo(x + k * h * 0.8, y + h), k % 3 && g.lineTo(x + k * h * 0.8 + h * 0.45, y + (k % 2 ? h : h * 0.4)); g.stroke(); };
const scrawl = (g, x, y, w, h, col, seed) => { const r = dice(seed * 7919); (g.strokeStyle = col), (g.lineWidth = h * 0.11), (g.lineCap = g.lineJoin = 'round'), g.beginPath(); for (let k = 0; k < 5; k++) { const a = x + (w * k) / 5, b = w / 5, p = () => a + b * (r() * 1.3 - 0.1), q = () => y + h * r(); g.moveTo(p(), q()), g.bezierCurveTo(p(), y, p(), y + h, p(), q()), g.lineTo(p(), q()), g.quadraticCurveTo(p(), q(), a + b, q()); } g.stroke(); };

// ---- the railway company's house, white marble
const MARBLE = 0xd3d3ce, SHADE = 0xb4b5b1, LOUVRE = 0x66696b;
function emblem(g, w, h) {
  ground(g, w, h, '#d3d3ce'), (g.strokeStyle = '#45484b'), (g.lineWidth = h * 0.075);
  for (const y of [0.36, 0.5, 0.64]) g.beginPath(), g.moveTo(w * 0.02, h * y), g.lineTo(w * 0.98, h * y), g.stroke();
  (g.fillStyle = '#c4c5c2'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.38, h * 0.44, 0, 0, 7), g.fill(), g.stroke(), says(g, 'ΗΣΑΠ', w / 2, h * 0.52, w * 0.6, 'plain', h * 0.46, '#3b3e41', 800);
}
const joints = (wide, high) => (g, w, h) => { ground(g, w, h, '#bcbcb7'), (g.fillStyle = 'rgba(70,72,70,.35)'); for (let y = h; y > 0; y -= h / high) g.fillRect(0, y - 1, w, 1.5); for (let k = 1; k < wide * high; k++) g.fillRect((w * (k % wide)) / wide + (Math.floor(k / wide) % 2 ? w / wide / 2 : 0), (h * Math.floor(k / wide)) / high, 1.5, h / high); scrawl(g, w * 0.12, h * 0.4, w * 0.4, h * 0.17, '#1d1f20', 5), scrawl(g, w * 0.62, h * 0.52, w * 0.13, h * 0.1, '#33547d', 8); };
const poster = (g, w, h) => { ground(g, w, h, '#8f8b84'); (g.fillStyle = '#c9c4ba'), g.fillRect(0, 0, w, h * 0.18), strokes(g, w * 0.25, h * 0.06, w * 0.5, h * 0.06, '#57534d'); (g.fillStyle = '#5b5a52'), g.fillRect(w * 0.06, h * 0.24, w * 0.4, h * 0.34), (g.fillStyle = '#a99879'), g.fillRect(w * 0.52, h * 0.24, w * 0.42, h * 0.34), (g.fillStyle = '#6a7884'), g.fillRect(w * 0.06, h * 0.62, w * 0.88, h * 0.34); };
const bazaar = plate(90, 150, '#23211f', [['BAZAAR', 0.18, 'plain', 18, '#e6e2da'], ['ΟΛΑ', 0.48, 'plain', 32, '#f2efe8'], ['2,99€', 0.78, 'plain', 27, '#f2efe8']]);
const snack = (g, w, h) => { ground(g, w, h, '#2a2523'); (g.fillStyle = '#9c2f2a'), g.fillRect(0, h * 0.22, w, h * 0.16), strokes(g, w * 0.1, h * 0.26, w * 0.6, h * 0.07, '#ecd9b0'); const r = dice(3); for (let k = 0; k < 40; k++) (g.fillStyle = ['#b98b3c', '#a63c31', '#d8cdb4', '#49694d'][k % 4]), g.fillRect(w * r() * 0.94, h * (0.45 + 0.13 * (k % 4)), 11, 10); };
const Y1 = (k) => 4.6 + 3.3 * k;
const isap = {
  name: 'athinas-lykourgou isap', at: AT, seed: 7091, levels: 7, gf: 4.6, fh: 3.3, back: 0, first: 9, sun: true, paint: MARBLE, slab: [0.2, MARBLE], worn: 0.2,
  ring: [[-24.4, -35.2, 2], [-16, -33.6, 2], [-13.8, -46.2, 2], [-27.3, -48.2, 2], [-26.5, -63.7, 2], [-24.1, -76.3, 2], [4.2, -71.2, 1], [-8, -10.5, 1], [-12.6, -11.4, 1], [-13.1, -8, 1], [-28.6, -10.8, 0]],
  frames: { E: { wall: 6 }, G: { wall: 7 }, C: { wall: 8 }, S: { wall: 9 }, I: { wall: 6, from: [0, -4.68], to: [61.9, -4.68] }, end: { wall: 6, from: [61.9, -4.68], to: [61.9, 0] }, B: { wall: 9, from: [2.3, -3.41], to: [15.77, -3.41] } },
  storeys: { 6: [[61.89, 'blind']], 7: [[4.68, 'blind']], 8: [[3.41, 'blind']], 9: [[15.77, 'blind']] },
  plain: [['I', 0, null, -0.8, 4.6, 0, 0x8f908c], ['end', 0, null, -0.8, 4.6, 0, SHADE], ['B', 0, null, -0.8, 4.6, 0, 0xa9aaa6]],
  panes: [
    ...upTo(6).flatMap((k) => [['S', 1.8, 15.6, Y1(k) + 1, Y1(k) + 2.85, 0.04, BIG, OFFICE, 4, k + 1], ['E', 0.7, 61.2, Y1(k) + 1, Y1(k) + 2.85, 0.04, BIG, OFFICE, 17, k + 1]]),
    ['I', 2.7, 16.5, 0.05, 3.1, 0.05, BIG, CLOTHES, 5], ['I', 18, 27, 0.05, 3, 0.05, BIG, SMALL, 3], ['I', 33.5, 42, 0.05, 3, 0.05, BIG, CLOTHES, 3], ['I', 43.5, 45.2, 0, 2.8, 0.05, DOOR], ['I', 47, 56, 0.05, 3, 0.05, BIG, SMALL, 3],
  ],
  boxes: [
    ...upTo(6).flatMap((k) => [['S', 1.6, 15.7, Y1(k) + 0.28, Y1(k) + 0.95, 0, 0.14, LOUVRE], ['E', 0.5, 61.4, Y1(k) + 0.28, Y1(k) + 0.95, 0, 0.14, LOUVRE], ['S', 1.6, 15.77, Y1(k) - 0.18, Y1(k) + 0.26, 0, 0.3, MARBLE], ['E', 0.3, 61.6, Y1(k) - 0.18, Y1(k) + 0.26, 0, 0.3, MARBLE]]),
    ...[1.5, 5.05, 8.6, 12.1, 15.49].map((u) => ['S', u, u + 0.26, 4.8, 24.4, 0, 0.34, MARBLE]), ...upTo(18).map((k) => ['E', 0.35 + 3.56 * k, 0.6 + 3.56 * k, 4.8, 24.4, 0, 0.34, MARBLE]),
    ['S', 0, 2.3, -0.8, 4.6, -3.41, 0, SHADE], ['S', 14.97, 15.75, -0.8, 4.6, -0.8, 0, SHADE], ...upTo(13).map((k) => ['E', 0.02 + 5 * k, 0.8 + 5 * k, -0.8, 4.6, -0.8, 0, SHADE]),
    ['I', 2.5, 16.7, 3.15, 3.75, 0, 0.18, 0xaeb0ae], ['I', 17.8, 27.2, 3.1, 3.7, 0, 0.15, 0x3d4648], ['I', 33.3, 42.2, 3.1, 3.7, 0, 0.15, 0x7b3a32], ['I', 46.8, 56.2, 3.1, 3.7, 0, 0.15, 0xc9c4b6],
  ],
  floors: [['E', [[0, 0], [61.9, 0], [61.9, -4.7], [0, -4.7]], 4.42, false, 0x8b8e8c], ['S', [[0, 0], [15.77, 0], [15.77, -3.45], [0, -3.45]], 4.42, false, 0x84908c]],
  boards: [
    ['G', 0.5, 2.9, 13.3, 14.7, 0.05, 'emblem'], ['B', 8, 12.6, 0, 4.4, 0.05, 'marble'], ['B', 3.7, 7.7, 0, 3.4, 0.06, 'gate'], ['B', 0.1, 2.9, 0, 3.4, 0.06, 'snack', 0.25],
    ['I', 0.15, 2.4, 0, 3, 0.06, 'poster', 0.1], ['I', 3.2, 4.2, 0.9, 2.5, 0.12, 'bazaar', 0.25], ['I', 8.8, 9.8, 0.9, 2.5, 0.12, 'bazaar', 0.25], ['I', 28, 32.5, 0, 3.4, 0.06, 'gate'],
  ],
  pictures: { emblem: [300, 175, emblem], marble: [322, 308, joints(3, 5)], gate: [200, 170, roller('#3a3c3d', '#242627')], snack: [224, 272, snack], poster: [202, 270, poster], bazaar },
  glows: [['I', 6, 1.4, 3.4, 4, 2.2, 1.2], ['I', 13, 1.4, 3.4, 4, 2.2, 1.2]],
};

// ---- the cream house with the arches
const BUTTER = 0xd9c69c, TRIM = 0xc9b78f;
const arch = (door) => (g, w, h) => {
  const Y = (m) => h - (m / 4.7) * h, x = w * 0.05, b = w * 0.9; ground(g, w, h, '#d9c69c');
  (g.fillStyle = '#b9a67e'), g.beginPath(), g.moveTo(0, h), g.lineTo(0, Y(3.45)), g.ellipse(w / 2, Y(3.45), w / 2, h * 0.255, 0, Math.PI, 0), g.lineTo(w, h), g.fill();
  (g.fillStyle = '#23282a'), g.beginPath(), g.ellipse(w / 2, Y(3.5), b / 2, h * 0.225, 0, Math.PI, 0), g.fill(), (g.fillStyle = '#4b4743'), g.fillRect(w * 0.33, Y(4.5), 5, h * 0.22), g.fillRect(w * 0.65, Y(4.5), 5, h * 0.22);
  (g.fillStyle = '#22201e'), g.fillRect(x, Y(3.1), b, h);
  if (door) { (g.strokeStyle = '#5a5148'), (g.lineWidth = 3), g.beginPath(); for (let k = 0; k <= 12; k++) g.moveTo(x + (b * k) / 12, Y(3)), g.lineTo(x + (b * k) / 12, Y(0.1)); for (const m of [0.6, 1.5, 2.4]) g.moveTo(x, Y(m)), g.lineTo(x + b, Y(m)); g.stroke(), (g.fillStyle = '#c0a878'), g.fillRect(0, Y(3.5), w, h * 0.05); return; }
  const f = g.createLinearGradient(0, Y(3), w, h); f.addColorStop(0, '#39443f'), f.addColorStop(1, '#5a706a'), (g.fillStyle = f), g.fillRect(x + 5, Y(2.95), b - 10, h * 0.55); (g.fillStyle = 'rgba(150,175,165,.45)'), g.fillRect(x + 5, Y(1.75), b - 10, h * 0.28);
  (g.fillStyle = 'rgba(200,205,195,.16)'); for (let m = 1.8; m < 2.9; m += 0.09) g.fillRect(x + 5, Y(m), b - 10, 2);
  (g.fillStyle = '#4b4743'); for (const u of [0.05, 0.3, 0.72, 0.92]) g.fillRect(w * u, Y(3), w * 0.035, h); g.fillRect(x, Y(0.55), b, 6), (g.fillStyle = '#8d8880'), g.fillRect(x, Y(0.3), b, h);
  (g.fillStyle = '#85817b'), g.fillRect(0, Y(3.6), w, h * 0.115), (g.strokeStyle = '#5f5c57'), (g.lineWidth = 2); for (const [u, a] of [[0.04, 0.26], [0.34, 0.36], [0.74, 0.22]]) g.strokeRect(w * u, Y(3.5), w * a, h * 0.07);
};
const ashlar = (seed, ink) => (g, w, h) => { ground(g, w, h, '#8d8b88'); (g.fillStyle = '#5e5c5a'); for (let k = 0; k < 5; k++) g.fillRect(0, (h * k) / 5, w, 4); scrawl(g, w * 0.1, h * 0.12, w * 0.8, h * 0.24, ink, seed), scrawl(g, w * 0.2, h * 0.5, w * 0.6, h * 0.2, '#2a2829', seed + 4); };
const westBays = [1.6, 4.6, 7.6, 10.6, 13.6, 16.1], southBays = [2.1, 6.3, 10.3, 14.4, 18.3, 22.4, 24.9];
const Y2 = (k) => 5.4 + 3.55 * k;
const cream = {
  name: 'athinas-lykourgou cream', at: AT, seed: 31322, levels: 5, gf: 5.4, fh: 3.55, back: 0, first: 9, sun: true, paint: BUTTER, slab: [0.2, TRIM], worn: 0.35,
  ring: [[10.4, -3.8, 1], [13.9, -21.7, 0], [40.6, -16.5, 0], [37.2, 1.2, 1]],
  frames: { W: { wall: 0 }, S: { wall: 3 } },
  storeys: { 0: [[18.26, 'blind']], 3: [[27.26, 'blind']] },
  plain: [['W', 0, null, -0.8, 5.4, 0, BUTTER, 0.4], ['S', 0, null, -0.8, 5.4, 0, BUTTER, 0.4]],
  panes: upTo(4).flatMap((k) => [...westBays.map((u) => ['W', u - 0.25, u + 2.25, Y2(k) + 0.03, Y2(k) + 3.3, 0.04, WINDOW, 0, 1, k + 1]), ...southBays.map((u) => ['S', u - 0.15, u + 2.3, Y2(k) + 0.03, Y2(k) + 3.3, 0.04, WINDOW, 0, 1, k + 1])]),
  boxes: [
    ['W', 0.8, 18.26, 5.1, 5.38, 0, 1.25, TRIM], ['S', 0, 5.2, 5.1, 5.38, 0, 1.25, TRIM], ['S', 13.4, 18, 5.1, 5.38, 0, 1.1, TRIM],
    ...[1.1, 4.1, 7.1, 10.1, 13.1, 17.85].map((u) => ['W', u - 0.15, u + 0.15, 4.5, 5.1, 0, 0.85, TRIM]), ...[0.4, 4.95, 13.6, 17.7].map((u) => ['S', u - 0.15, u + 0.15, 4.5, 5.1, 0, 0.85, TRIM]),
    ...[['W', 18.26], ['S', 27.26]].flatMap(([f, l]) => [[f, 0, l, 15.75, 16.05, 0, 0.3, TRIM], [f, 0, l, 19.2, 19.6, 0, 0.6, TRIM], [f, 0, l, 8.75, 8.92, 0, 0.12, TRIM]]),
  ],
  rails: [['W', 0.85, 18.2, 5.38, 1, 1.2, 'ornate', 0x3a3835], ['S', 0.05, 5.15, 5.38, 1, 1.2, 'ornate', 0x3a3835], ['S', 13.45, 17.95, 5.38, 1, 1.05, 'ornate', 0x3a3835]],
  boards: [
    ...westBays.map((u) => ['W', u, u + 2, 0, 4.7, 0.05, 'arch']), ...southBays.map((u, k) => ['S', u, u + (k > 4 ? 2.1 : 2.5), 0, 4.7, 0.05, k === 3 ? 'door' : 'arch']),
    ...[0.6, 3.6, 6.6, 9.6, 12.6].map((u, k) => ['W', u, u + 1, 0, 1.75, 0.07, k % 2 ? 'stoneA' : 'stoneB']), ['S', 0.02, 2, 0, 1.75, 0.07, 'stoneA'], ...[[4.7, 6.2], [8.9, 10.2], [12.9, 14.3], [17, 18.2], [20.9, 22.3]].map(([a, b], k) => ['S', a, b, 0, 1.75, 0.07, k % 2 ? 'stoneB' : 'stoneA']),
  ],
  pictures: { arch: [220, 440, arch(false)], door: [220, 400, arch(true)], stoneA: [130, 175, ashlar(11, '#6d2f5b')], stoneB: [130, 175, ashlar(23, '#d8d6d2')] },
};

// ---- the dark concrete house with the shops under it, number 54
const CONCRETE = 0x9b9385, PANEL = 0xa7a296, SOOT = 0x857d70;
const sign = (w, h, back, draw) => [w, h, (g) => { ground(g, w, h, back), draw(g, w, h); }];
const goods = (back, seed) => (g, w, h) => { ground(g, w, h, back); const r = dice(seed); for (let y = 0; y < 5; y++) { (g.fillStyle = '#a98d62'), g.fillRect(0, h * (0.2 + 0.18 * y), w, 4); for (let x = 4; x < w - 12; x += 10 + 7 * r()) (g.fillStyle = ['#2b5ea8', '#d9c23a', '#c6402f', '#e4e2da', '#23262a', '#4c9a63'][Math.floor(r() * 6)]), g.fillRect(x, h * (0.2 + 0.18 * y) - h * (0.05 + 0.08 * r()), 9, h * 0.13), (g.fillStyle = back), g.fillRect(x, h * (0.2 + 0.18 * y) - h * 0.15, 9, h * 0.03); } };
function kolios(g, w, h) {
  ground(g, w, h, '#8d8169'); const r = dice(9); for (let k = 0; k < 70; k++) (g.fillStyle = ['#a39678', '#786d58', '#b0a48a', '#8a7a5f'][k % 4]), g.beginPath(), g.ellipse(w * r(), h * r(), 18 + 14 * r(), 9 + 7 * r(), r(), 0, 7), g.fill();
  (g.lineWidth = h * 0.06), (g.fillStyle = '#efe5c6'), (g.strokeStyle = '#c22a22'), g.beginPath(), g.roundRect(w * 0.24, h * 0.1, w * 0.52, h * 0.8, h * 0.38), g.fill(), g.stroke(), says(g, 'ΚΟΛΙΟΣ', w / 2, h * 0.43, w * 0.42, 'plain', h * 0.4, '#c22a22', 800), says(g, 'για πίττες και γλυκά', w / 2, h * 0.72, w * 0.4, 'plain', h * 0.15, '#5b2a1e');
}
const Y3 = (k) => 4.4 + 3.05 * k;
const north = [0, 4.45, 8.9, 13.35, 17.8, 22.25], west = [0, 5.2, 10.4, 15.6];
const arcade = {
  name: 'athinas-lykourgou arcade', at: AT, seed: 32728, levels: 8, gf: 4.4, fh: 3.05, back: 0, first: 9, sun: true, paint: CONCRETE, slab: [0.2, CONCRETE], worn: 0.5,
  ring: [[35.4, 33.4, 0], [4.2, 27.8, 1], [8.9, 7.4, 1], [12.1, 7.7, 1], [12.7, 4.8, 1], [39, 9.7, 1], [38.4, 16.3, 0]],
  frames: { W: { wall: 1 }, K: { wall: 2 }, J: { wall: 3 }, N: { wall: 4 }, A: { wall: 1, from: [-0.35, -3.26], to: [20.97, -3.26] }, M: { wall: 4, from: [0, -2.95], to: [26.75, -2.95] }, endW: { wall: 1, from: [20.97, -3.26], to: [20.97, 0] }, endN: { wall: 4, from: [0, 0], to: [0, -2.95] }, Z: { wall: 5 } },
  storeys: { 1: [[20.97, 'blind']], 2: [[3.26, 'blind']], 3: [[2.96, 'blind']], 4: [[26.72, 'blind']], 5: [[6.67, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.4, 0, 0x9a968c], ['M', 0, null, -0.8, 4.4, 0, 0x8d887d], ['endW', 0, null, -0.8, 4.4, 0, SOOT], ['endN', 0, null, -0.8, 4.4, 0, SOOT], ['Z', 0, null, -0.8, 4.4, 0, SOOT]],
  panes: [
    ...upTo(7).flatMap((k) => [['N', 0.4, 26.4, Y3(k) + 1, Y3(k) + 2.7, 0.04, BIG, OFFICE, 12, k + 1], ['W', 0.4, 20.6, Y3(k) + 1, Y3(k) + 2.7, 0.04, BIG, OFFICE, 8, k + 1], ['K', 0.3, 2.95, Y3(k) + 1, Y3(k) + 2.7, 0.04, BIG, OFFICE, 1, k + 1], ['J', 0.3, 2.65, Y3(k) + 1, Y3(k) + 2.7, 0.04, BIG, OFFICE, 1, k + 1]]),
    ['A', 0.6, 5, 0.05, 2.9, 0.05, BIG, CLOTHES, 2], ['A', 9.7, 12.8, 0.7, 2.6, 0.05, SHOP, SMALL], ['A', 13.3, 15.6, 0.05, 2.9, 0.05, BIG, SMALL], ['M', 1, 7.6, 0.05, 2.9, 0.05, BIG, SMALL, 2], ['M', 8.6, 10.3, 0, 2.7, 0.05, DOOR], ['M', 21, 26, 0.05, 2.9, 0.05, BIG, CLOTHES, 2],
  ],
  boxes: [
    ...upTo(7).flatMap((k) => [['N', 0, 26.72, Y3(k) - 0.05, Y3(k) + 0.9, 0, 0.16, k % 2 ? PANEL : 0x9d978a], ['W', 0, 20.97, Y3(k) - 0.05, Y3(k) + 0.9, 0, 0.16, k % 2 ? PANEL : 0x9d978a]]),
    ...north.map((u) => ['N', u, u + 0.4, 4.4, 25.7, 0, 0.32, CONCRETE]), ['N', 26.3, 26.7, 4.4, 25.7, 0, 0.32, CONCRETE], ...west.map((u) => ['W', u, u + 0.4, 4.4, 25.7, 0, 0.32, CONCRETE]), ['W', 20.55, 20.95, 4.4, 25.7, 0, 0.32, CONCRETE],
    ...north.map((u) => ['N', u + 0.02, u + 0.7, -0.8, 4.4, -0.7, 0, 0xaaa496]), ['N', 26, 26.7, -0.8, 4.4, -0.7, 0, 0xaaa496], ...west.map((u) => ['W', u + 0.02, u + 0.75, -0.8, 4.4, -0.75, 0, 0xaaa496]), ['W', 20.2, 20.95, -0.8, 4.4, -0.75, 0, 0xaaa496],
    ['N', 0, 26.72, 3.95, 4.4, -0.3, 0, SOOT], ['W', 0, 20.97, 3.95, 4.4, -0.3, 0, SOOT],
    ...[[2.6, 1], [9.7, 2], [11.8, 1], [16.4, 3], [20.6, 1], [24.4, 2]].map(([u, k]) => ['N', u, u + 0.85, Y3(k) + 0.25, Y3(k) + 0.8, 0.16, 0.5, 0xd4d3cc]),
  ],
  floors: [['W', [[0, 0], [20.97, 0], [20.97, -3.3], [0, -3.3]], 4.3, false, 0xb0aca2], ['N', [[0, 0], [26.72, 0], [26.72, -3], [0, -3]], 4.3, false, 0x8a857a]],
  cloths: [['W', 1, 5, 4, 2, 0.9, 0x55524d], ['W', 11.3, 15.4, 4.05, 1.5, 0.4, 0x1d2747], ['N', 22.9, 25.9, 3.9, 1.7, 0.8, 0x3f3e3b]],
  boards: [
    ['A', 0.6, 5, 2.95, 3.85, 0.1, 'white', 0.4], ['A', 6, 9.2, 2.9, 3.9, 0.1, 'about', 0.35], ['A', 6, 9.2, 0, 2.85, 0.06, 'goodsA', 0.2], ['A', 9.5, 13, 2.65, 3.95, 0.1, 'vorreas', 0.3], ['A', 13.2, 15.7, 2.95, 3.85, 0.1, 'ekt', 0.45], ['A', 16.75, 20.5, 2.9, 3.92, 0.1, 'kolios', 0.2], ['A', 16.1, 20.9, 0, 2.8, 0.06, 'goodsB', 0.25],
    ['M', 11, 14.6, 0, 3, 0.06, 'shutter'], ['M', 15.4, 20, 0, 2.9, 0.06, 'goodsA', 0.2], ['M', 21, 26, 2.95, 3.75, 0.1, 'white', 0.4], ['M', 1, 7.6, 2.95, 3.6, 0.1, 'grey', 0.1], ['W', 5.35, 5.75, 2.4, 2.65, 0.03, 'number'],
  ],
  pictures: {
    white: sign(440, 90, '#dcdad3', (g, w, h) => { strokes(g, w * 0.14, h * 0.34, w * 0.42, h * 0.26, '#33343a'), (g.fillStyle = '#2b3157'), g.fillRect(w * 0.7, h * 0.44, w * 0.17, h * 0.16); }),
    about: sign(340, 106, '#2174a8', (g, w, h) => { says(g, 'all About', w * 0.5, h * 0.42, w * 0.8, 'plain', h * 0.44, '#f1f5f6', 800), says(g, 'για το σπίτι…', w * 0.6, h * 0.77, w * 0.6, 'plain', h * 0.18, '#e2ecf0'); }),
    vorreas: sign(400, 148, '#d9d2c6', (g, w, h) => { says(g, 'ΒΟΡΡΕΑΣ', w / 2, h * 0.36, w * 0.8, 'plain', h * 0.34, '#8c8984', 800), says(g, 'ΚΟΣΜΗΜΑΤΑ', w * 0.34, h * 0.78, w * 0.5, 'slab', h * 0.15, '#9a7a62'), says(g, '1936', w * 0.82, h * 0.74, w * 0.2, 'slab', h * 0.14, '#9a7a62'); }),
    ekt: sign(270, 98, '#24222f', (g, w, h) => { const f = g.createLinearGradient(w * 0.4, 0, w, h); f.addColorStop(0, '#24222f'), f.addColorStop(1, '#d2604f'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#eef0f2'), g.beginPath(), g.ellipse(w / 2, h * 0.42, w * 0.28, h * 0.36, 0, 0, 7), g.fill(), says(g, 'ΕΚΤ-ΜΑΞ', w / 2, h * 0.32, w * 0.42, 'plain', h * 0.24, '#2f86d2', 800), says(g, 'stores', w / 2, h * 0.58, w * 0.3, 'plain', h * 0.18, '#2f86d2'); }),
    kolios: [480, 130, kolios], goodsA: [300, 260, goods('#3b3833', 31)], goodsB: [400, 233, goods('#22407c', 57)], shutter: [180, 150, roller('#7a766c', '#55524b')], grey: sign(330, 34, '#5d625f', (g, w, h) => strokes(g, w * 0.3, h * 0.3, w * 0.4, h * 0.4, '#c8c8c0')), number: plate(60, 38, '#1f4a94', [['54', 0.54, 'plain', 26, '#f0f2f4']]),
  },
  glows: [['A', 3, 1.4, 3.2, 3, 2.2, 1.1], ['A', 11.3, 1.3, 3, 2.6, 2.2, 1.1], ['A', 18.4, 1.4, 3.2, 3, 2.2, 1.1]],
};

// ---- the hotel: a stepped tower over a low arcade
const IVORY = 0xd8cdb4, EDGE = 0xc8bc9f, DEEP = 0x3a3733;
const Y4 = (k) => 4.7 + 3.1 * k;
const bricks = (g, w, h) => { ground(g, w, h, '#cfc4aa'); (g.fillStyle = 'rgba(110,98,74,.5)'); for (let k = 0; k < 24; k++) g.fillRect(0, (h * k) / 24, w, 2); };
const hotel = {
  name: 'athinas-lykourgou hotel', at: AT, seed: 24216, levels: 7, gf: 4.7, fh: 3.1, back: 0, first: 9, sun: true, paint: IVORY, slab: [0.2, EDGE], worn: 0.1,
  ring: [[-44.6, 16.5, 2], [-43.8, 12.6, 2], [-39.5, 13.4, 2], [-39, 10.8, 2], [-45.4, 9.6, 2], [-46, 12.4, 0], [-57.3, 10.3, 1], [-54.5, -4.9, 1], [-26.1, 0.3, 1], [-29.9, 19.2, 0]],
  frames: { Q: { wall: 6 }, L: { wall: 7 }, T: { wall: 8 } },
  storeys: { 6: [[15.44, 'blind']], 7: [[28.88, 'blind']], 8: [[19.28, 'blind']] },
  plain: [['Q', 0, null, -0.8, 4.7, 0, EDGE], ['L', 0, null, -0.8, 4.7, 0, 0x6f685a], ['T', 0, null, -0.8, 4.7, 0, 0x8d8370]],
  panes: [
    ['L', 0.8, 28.2, 0.1, 3.5, 0.04, BIG, OFFICE, 11], ['T', 1, 18.4, 0.1, 3.3, 0.05, BIG, CAFE, 6],
    ...upTo(6).flatMap((k) => [...[2, 4.7, 21.2, 23.8, 26.4].map((u) => ['L', u, u + 1.1, Y4(k) + (k % 2 ? 0.4 : 0.85), Y4(k) + 2.5, 0.04, BIG, OFFICE, 1, k + 1]), ...[8.9, 12.3, 15.7].map((u) => ['L', u, u + 1.3, Y4(k) + 0.6, Y4(k) + 2.5, k > 0 && k < 5 ? 0.86 : 0.04, BIG, OFFICE, 1, k + 1])]),
    ...upTo(5).flatMap((k) => [2, 15.6].map((u) => ['T', u, u + 1.1, Y4(k + 1) + (k ? 0.5 : 1.3), Y4(k + 1) + 2.5, 0.04, BIG, OFFICE, 1, k + 2])), ...[2, 3, 4, 5].flatMap((k) => [5.7, 8.7, 11.7].map((u) => ['T', u, u + 1.4, Y4(k) + 0.4, Y4(k) + 2.5, k < 5 ? 0.86 : 0.04, BIG, OFFICE, 1, k + 1])),
  ],
  boxes: [
    ...upTo(12).map((k) => ['L', 0.02 + 2.56 * k, 0.6 + 2.56 * k, -0.8, 3.7, 0, 0.3, IVORY]), ['L', 0, 28.8, 3.6, 4.45, 0, 0.32, IVORY], ['L', 0, 28.8, 4.45, 4.72, 0, 0.5, EDGE],
    ['L', 7.6, 18.6, Y4(1), Y4(5), 0, 0.82, IVORY], ['L', 7.4, 18.8, Y4(1) - 0.2, Y4(1), 0, 1, EDGE], ['L', 7.4, 18.8, Y4(3) - 0.2, Y4(3), 0, 1.7, EDGE], ['L', 7.4, 18.8, Y4(5) - 0.02, Y4(5) + 0.25, 0, 1.2, EDGE],
    ['T', 4.6, 14.2, Y4(2), Y4(5), 0, 0.82, IVORY], ['T', 4.4, 14.4, Y4(3) - 0.2, Y4(3), 0, 1.7, EDGE], ['T', 4.4, 14.4, Y4(5) - 0.02, Y4(5) + 0.25, 0, 1.3, EDGE],
    ...[['L', 28.88], ['T', 19.28]].flatMap(([f, l]) => [[f, 0, l, 16.95, 17.2, 0, 0.25, EDGE], [f, 0, l, 22.75, 23.35, 0, 0.8, EDGE]]), ['L', 0, 28.88, 7.62, 7.82, 0, 0.2, EDGE],
    ['T', 0, 19.26, 3.6, 4.7, 0, 5.5, IVORY], ['T', -0.05, 19.4, 4.7, 4.95, 0, 5.75, EDGE], ['T', 0, 19.2, 4.95, 5.35, 4.9, 5.3, 0x4f6a35],
    ...[0.05, 3.7, 7.4, 11.1, 14.8, 18.55].map((u) => ['T', u, u + 0.7, -0.8, 3.6, 4.75, 5.45, IVORY]), ['T', 18.6, 19.25, -0.8, 3.6, 0.02, 0.6, IVORY],
    ['T', 0, 16.4, 4.95, 7.8, 0, 2.2, DEEP], ['T', 0, 0.7, 4.95, 7.8, 0, 3.4, IVORY], ['T', 12.6, 16.6, 4.95, 7.8, 0, 3.4, IVORY], ['T', 0, 16.7, 7.1, 8.7, 0, 3.5, IVORY], ['T', 0, 16.8, 8.7, 8.95, 0, 3.7, EDGE],
  ],
  rails: [['L', 7.5, 18.7, Y4(3), 0.95, 1.65, 'bars', 0x35373a], ['T', 4.5, 14.3, Y4(3), 0.95, 1.65, 'bars', 0x35373a]],
  boards: [['L', 0.02, 1.35, 4.75, 22.7, 0.06, 'bricks'], ['T', 17.95, 19.26, 4.96, 22.7, 0.06, 'bricks'], ['T', 5.6, 10.6, 3.95, 4.3, 5.53, 'letters', 0.1]],
  pictures: { bricks: [60, 480, bricks], letters: sign(400, 28, '#d8cdb4', (g, w, h) => strokes(g, w * 0.04, h * 0.2, w * 0.92, h * 0.6, '#3c3830')) },
  street: [
    ['clear', 'T', 10, 12, 9, 'tree'], ['clear', 'T', 5, 22, 9, 'tree'],
    ['palm', 'T', 20.2, 16.2, 0.9], ['palm', 'T', 4.2, 12.3, 0.9], ...[[2, 8], [7, 8.2], [12.5, 8.2], [16.8, 8.4]].map(([u, o]) => ['bush', 'T', u, o, 1]),
    ...[[1.5, 18.6], [4, 19.2], [6.5, 18.6], [9, 19.2], [11.5, 18.4]].map(([u, o]) => ['thicket', 'T', u, o, 0.35]), ...[1.9, 5.6, 9.3, 13].map((u) => ['planter', 'T', u, 6, 0]), ...[8, 10.3, 12.6, 14.9].map((o) => ['bollard', 'T', 21.3, o]),
  ],
};

// ---- the concrete grid up Αθηνάς
const RAW = 0xbdbbb3;
const Y5 = (k) => 4.5 + 3.04 * k;
const grid = {
  name: 'athinas-lykourgou grid', at: AT, seed: 31323, levels: 8, gf: 4.5, fh: 3.04, back: 0, first: 9, sun: true, paint: RAW, slab: [0.2, RAW], worn: 0.4,
  ring: [[13.9, -21.7, 1], [17.5, -39.9, 0], [44, -34.8, 0], [40.6, -16.5, 0]],
  frames: { W: { wall: 0 }, A: { wall: 0, from: [0, -3.4], to: [18.55, -3.4] }, left: { wall: 0, from: [0, 0], to: [0, -3.4] }, right: { wall: 0, from: [18.55, -3.4], to: [18.55, 0] } },
  storeys: { 0: [[18.55, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.5, 0, 0x57544e], ['left', 0, null, -0.8, 4.5, 0, 0x99968d], ['right', 0, null, -0.8, 4.5, 0, 0xb7a988]],
  panes: [...upTo(7).map((k) => ['W', 0.2, 18.35, Y5(k) + 1, Y5(k) + 2.75, 0.04, BIG, OFFICE, 8, k + 1]), ['A', 0.8, 8.4, 0.05, 3, 0.05, BIG, SMALL, 3]],
  boxes: [...upTo(7).map((k) => ['W', 0, 18.55, Y5(k) - 0.1, Y5(k) + 0.95, 0, 0.5, RAW]), ...upTo(9).map((k) => ['W', 0.02 + 2.28 * k, 0.26 + 2.28 * k, 5.4, 25.7, 0, 0.42, 0xb1afa7]), ...[0.02, 4.4, 8.9, 13.4, 17.9].map((u) => ['W', u, u + 0.62, -0.8, 4.5, -0.7, 0, 0xc4c2ba])],
  floors: [['W', [[0, 0], [18.55, 0], [18.55, -3.45], [0, -3.45]], 4.35, false, 0x7d7a73]],
  rails: [['W', 9.6, 13.3, 0, 2.1, -0.4, 'bars', 0x26282a], ['W', 14.1, 17.8, 0, 2.1, -0.4, 'bars', 0x26282a]],
  boards: [['A', 0.8, 8.4, 3.05, 3.7, 0.1, 'fascia', 0.15]],
  pictures: { fascia: sign(560, 48, '#2f2c2a', (g, w, h) => strokes(g, w * 0.32, h * 0.25, w * 0.36, h * 0.5, '#cfc9bb')) },
};

isap.street = [...[7, 16, 25, 34, 43].map((u, k) => ['plane', 'E', u, 3.6, k % 2 ? 0.8 : 0.95]), ['cabinet', 'S', 14.6, 2.6], ...[1.2, 4.2, 7.2, 10.2].map((u) => ['bollard', 'S', u, 2.6])];
// The big trees here are in full dark leaf in December, when the mulberry and the plane of the game are bare or brown: hence orange trees, twice their size.
arcade.street = [['clear', 'W', 3.9, 5, 2, 'tree'], ['orange', 'W', 1.6, 4.2, 2.3], ['orange', 'W', 11, 4.2, 2.1], ...[6.5, 13, 19.5].map((u) => ['orange', 'N', u, 2.4, 1.1])];

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_23': { 7091: isap, 31322: cream, 32728: arcade, 24216: hotel, 31323: grid } };
