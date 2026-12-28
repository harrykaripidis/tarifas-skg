// Ακαδημίας with Εμμανουήλ Μπενάκη. Measured on Mapillary 1843645936511582, 2412389249231599, 2007813526445483, 758476103928116 and 725206280638213 (December 2025), and on 120995047037869, 1373083923206165,
// 493886735771374, 176392634715671, 694874624897886, 704451754306837 and 1167162547418630 (April 2022) for what cars hid later. Where they differ 2025 holds: by then the old house was white and the bakery had become «τα δίδυμα».
import { BAKERY, BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-228, -961];
const long = (ring, k) => { const [a, b] = [ring[k], ring[(k + 1) % ring.length]]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, x, y, w, h, col, seed, line = 3) => { const r = dice(seed * 7919), n = 7, a = w / n; (g.strokeStyle = col), (g.lineWidth = line), (g.lineCap = 'round'); for (let k = 0; k < n; k++) { const u = x + a * k, v = y + h * 0.2 * r(), t = h * (0.6 + 0.3 * r()); g.beginPath(), g.moveTo(u, v), g.bezierCurveTo(u + a * (0.4 + r()), v - h * 0.1, u + a * (r() - 0.3), v + t, u + a * 0.7, v + t), r() > 0.4 ? g.quadraticCurveTo(u + a * 1.4, v + t * 0.9, u + a * 0.9, v + t * 0.3) : g.lineTo(u + a * 1.1, v), g.stroke(); } };
const slats = (g, x, y, w, h, col, dark, step = 6) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = step / 2; k < h; k += step) g.fillRect(x, y + k, w, step * 0.35); };
const roller = (col, dark, ink) => (g, w, h) => { slats(g, 0, 0, w, h, col, dark, 7); if (ink) scrawl(g, w * 0.08, h * 0.35, w * 0.8, h * 0.45, ink, 7, 5); };

/** The ground floor of the old house. By day a picture comes out brighter than the wall beside it, most of all in the shade: dim brings the two together. bays: [metres from the left, metres wide, 'arch' or 'door', what hangs in it] */
const arches = (wide, bays, dirt, dim) => (g, w, h) => {
  const m = w / wide, Y = (y) => h - y * m; ground(g, w, h, '#dcdedd');
  (g.fillStyle = '#c3c6c6'), g.fillRect(0, Y(0.55), w, m * 0.55), g.fillRect(0, Y(3.55), w, m * 0.1);
  for (const [u, a, kind, hung] of bays) {
    const x = u * m, b = a * m, top = 3.5;
    (g.fillStyle = '#eff0ee'), g.beginPath();
    if (kind === 'arch') g.arc(x + b / 2, Y(top), b / 2 + m * 0.17, Math.PI, 0); else g.rect(x - m * 0.15, Y(top + 0.25), b + m * 0.3, m * 0.3);
    g.fill(), g.fillRect(x - m * 0.12, Y(top), b + m * 0.24, m * top);
    (g.fillStyle = '#34383b'); if (kind === 'arch') g.beginPath(), g.arc(x + b / 2, Y(top), b / 2, Math.PI, 0), g.fill();
    (g.fillStyle = '#eff0ee'), g.fillRect(x, Y(top), b, m * 0.12), (g.fillStyle = '#24282b'), g.fillRect(x, Y(top - 0.12), b, m * (top - 0.4));
    (g.fillStyle = '#454b4e'), g.fillRect(x, Y(2.75), b, m * 0.08), g.fillRect(x + b / 2 - 2, Y(2.75), 4, m * 2.5);
    (g.strokeStyle = 'rgba(120,128,130,.75)'), (g.lineWidth = 1.5), g.beginPath(); for (let k = 1; k < 10; k++) g.moveTo(x + (b * k) / 10, Y(1.9)), g.lineTo(x + (b * k) / 10, Y(0.35)); g.stroke();
    if (hung === 'sign') (g.fillStyle = '#2c9fd8'), g.fillRect(x + b * 0.06, Y(3.2), b * 0.88, m * 0.5), (g.fillStyle = '#f0d94a'), g.fillRect(x + b * 0.16, Y(3.02), b * 0.68, m * 0.1);
  }
  for (const [u, y, a, b, col, seed] of dirt) scrawl(g, u * m, Y(y), a * m, b * m, col, seed);
  (g.fillStyle = `rgba(28,32,42,${dim})`), g.fillRect(0, 0, w, h);
};
const shutters = (g, w, h) => { ground(g, w, h, '#4d5553'); for (const x of [0.05, 0.53]) slats(g, w * x, h * 0.03, w * 0.42, h * 0.94, '#7b8582', '#505957', 5); };

const LIME = '#a9cf2a';
const twins = (g, w, h) => {
  ground(g, w, h, LIME); const f = g.createLinearGradient(w * 0.2, 0, w * 0.85, h); f.addColorStop(0, '#d9a62f'), f.addColorStop(0.5, '#e2be55'), f.addColorStop(1, '#c98526'), (g.fillStyle = f), g.beginPath(), g.ellipse(w * 0.52, h * 0.5, w * 0.36, h * 0.5, 0, 0, 7), g.fill();
  for (const s of [0.06, 0.94]) { (g.strokeStyle = '#4c6a1d'), (g.lineWidth = 2), g.beginPath(), g.moveTo(w * s, h * 0.15), g.lineTo(w * s, h * 0.88), g.stroke(), (g.fillStyle = '#4c6a1d'); for (let k = 0; k < 5; k++) for (const d of [-1, 1]) g.beginPath(), g.ellipse(w * s + d * 7, h * (0.22 + 0.13 * k), 6, 3, d * -0.6, 0, 7), g.fill(); }
  for (const [x, y, c] of [[0.155, 0.42, '#f3c62e'], [0.2, 0.32, '#8fc43a']]) (g.fillStyle = c), g.beginPath(), g.arc(w * x, h * y, h * 0.14, 0, 7), g.fill();
  (g.fillStyle = '#4a4436'), g.fillRect(w * 0.3, h * 0.07, w * 0.44, h * 0.2), says(g, 'πεϊνιρλί & πίτσα', w * 0.52, h * 0.175, w * 0.4, 'plain', h * 0.14, '#f2efe2');
  says(g, 'τα δίδυμα', w * 0.545, h * 0.66, w * 0.68, 'plain', h * 0.46, '#5d5a3c', 800), says(g, 'τα δίδυμα', w * 0.54, h * 0.63, w * 0.68, 'plain', h * 0.46, '#ffffff', 800);
};
const food = (g, w, h) => { ground(g, w, h, LIME); const r = dice(9); (g.fillStyle = '#27406b'), g.beginPath(), g.ellipse(w * 0.7, h * 0.95, w * 0.6, h * 0.55, -0.25, 0, 7), g.fill(); for (let k = 0; k < 46; k++) (g.fillStyle = ['#c98a3c', '#a5502a', '#e0b765', '#7c9a3a'][k % 4]), g.beginPath(), g.ellipse(w * (0.2 + 0.8 * r()), h * (0.62 + 0.36 * r()), 9, 6, r() * 3, 0, 7), g.fill(); says(g, 'πεϊνιρλί', w * 0.4, h * 0.2, w * 0.6, 'brush', h * 0.2, '#fbfbe8'); };
const marble = (seed, black, red) => (g, w, h) => { ground(g, w, h, '#c2beb6'); (g.fillStyle = '#a5a199'); for (let y = 0; y < h; y += h / 4) g.fillRect(0, y, w, 2); scrawl(g, w * 0.08, h * 0.42, w * 0.8, h * 0.28, black, seed, 5), scrawl(g, w * 0.15, h * 0.2, w * 0.6, h * 0.1, black, seed + 4, 2); if (red) scrawl(g, w * 0.05, h * 0.6, w * 0.7, h * 0.25, red, seed + 9, 5); };
/** The band of rosettes round the bay windows and balconies. */
const rosettes = (n) => (g, w, h) => { ground(g, w, h, '#cdc3ae'); (g.fillStyle = '#a99e88'), g.fillRect(0, h * 0.1, w, 2), g.fillRect(0, h * 0.86, w, 3); (g.strokeStyle = '#a1957f'), (g.lineWidth = 3); for (let k = 0; k < n; k++) g.beginPath(), g.arc((w * (k + 0.5)) / n, h * 0.48, h * 0.25, 0, 7), g.stroke(), g.beginPath(), g.arc((w * (k + 0.5)) / n, h * 0.48, h * 0.08, 0, 7), g.stroke(); };

const WHITE = 0xf7f6f2, TRIM = 0xfbfaf6, IRON = 0x2f3331, TILE = 0x8d6a58;
const neoRing = [[-0.9, -14.6, 0], [13.3, -23.9, 0], [18.2, -16.3, 1], [3.7, -6.9, 1]];
const nB = long(neoRing, 2), nA = long(neoRing, 3), PED = 9.6;
const neo = {
  name: 'akadimias-mpenaki neo', at: AT, seed: 11399, levels: 2, gf: 5.5, fh: 5, back: 0, first: 9, paint: WHITE, slab: [0.1, WHITE], ring: neoRing,
  frames: { B: { wall: 2 }, A: { wall: 3 } },
  storeys: { 2: [[nB, 'blind']], 3: [[nA, 'blind']] },
  panes: [],
  plain: [['A', 0, null, -0.8, 5.5, 0, WHITE], ['B', 0, PED, -0.8, 5.5, 0, WHITE], ['B', PED, null, -0.8, 5.5, 0, 0xe0d5b8, 0.3]],
  boxes: [
    ['A', -0.05, nA + 0.12, 5.05, 5.4, 0, 0.16, TRIM], ['B', -0.12, PED, 5.05, 5.4, 0, 0.16, TRIM], ['B', PED, nB, 5.08, 5.36, 0, 0.1, 0xc9bea2],
    ['A', -0.05, nA + 0.4, 9.95, 10.45, 0, 0.35, TRIM], ['B', -0.35, PED + 0.1, 9.96, 10.44, 0, 0.35, TRIM], ['B', PED + 0.1, nB, 9.9, 10.3, 0, 0.25, 0xcfc7b0], ['A', -0.05, nA + 0.5, 10.45, 10.62, 0, 0.55, TILE],
    ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => ['B', k * 0.55, PED - k * 0.55, 10.44 + 0.21 * k, 10.65 + 0.21 * k, -0.4, 0.3 - 0.004 * k, TRIM]),
    ['A', 0, 0.45, 5.4, 9.95, 0, 0.1, TRIM], ['A', nA - 0.7, nA, 5.4, 9.95, 0, 0.1, TRIM], ['B', 0, 0.7, 5.4, 9.95, 0, 0.1, TRIM], ['B', PED - 0.7, PED, 5.4, 9.95, 0, 0.12, TRIM],
    ...[1.2, 3.1, 5, 7.15].flatMap((u) => [['A', u - 0.15, u + 1.25, 8.75, 8.95, 0, 0.2, TRIM], ['A', u - 0.12, u + 1.22, 5.6, 8.75, 0, 0.05, TRIM]]),
    ...[1.5, 4.25, 7].flatMap((u) => [['B', u - 0.15, u + 1.25, 8.75, 8.95, 0, 0.2, TRIM], ['B', u - 0.12, u + 1.22, 5.6, 8.75, 0, 0.05, TRIM]]),
    ['A', 0.6, 6.7, 5.42, 5.64, 0, 0.95, 0xcfd0cc], ['B', 3.4, 6.2, 5.42, 5.64, 0, 0.9, 0xcfd0cc],
    ...[0.9, 2.7, 4.5, 6.2].map((u) => ['A', u, u + 0.25, 4.95, 5.42, 0, 0.7, TRIM]), ...[3.7, 5.65].map((u) => ['B', u, u + 0.25, 4.95, 5.42, 0, 0.65, TRIM]),
    ['A', 0, nA, -0.6, 0.12, 0, 0.12, 0xb9bab6],
  ],
  rails: [['A', 0.62, 6.68, 5.64, 1, 0.9, 'ornate', IRON], ['B', 3.42, 6.18, 5.64, 1, 0.85, 'ornate', IRON], ['A', -16, 1, 0, 0.95, 3.4, 'bars', IRON], ['A', 5.8, 8.2, 0, 0.95, 3.4, 'bars', IRON]],
  boards: [['A', 0.02, nA - 0.02, 0.12, 5.04, 0.05, 'arcA'], ['B', 0.02, PED - 0.02, 0.12, 5.04, 0.05, 'arcB'],
    ...[1.2, 3.1, 5, 7.15].map((u) => ['A', u, u + 1.1, 5.66, 8.65, 0.08, 'shutters']), ...[1.5, 4.25, 7].map((u) => ['B', u, u + 1.1, 5.66, 8.65, 0.08, 'shade']), ...[11, 14].map((u) => ['B', u, u + 1.1, 6.2, 8.6, 0.05, 'shade']),
    ['B', 10.6, 12.9, 0, 3.6, 0.05, 'gate'], ['B', 13.9, 16.4, 0, 3.6, 0.05, 'gate']],
  pictures: {
    arcA: [660, 366, arches(nA - 0.04, [[0.8, 1.25, 'door'], [2.75, 1.45, 'arch'], [4.8, 1.45, 'arch'], [6.75, 1.45, 'arch', 'sign']], [[8.3, 1.9, 0.5, 0.9, '#d0535f', 3]], 0.26)],
    arcB: [660, 339, arches(PED - 0.04, [[0.95, 1.8, 'arch'], [3.85, 1.9, 'arch'], [6.8, 1.9, 'arch']], [[0.1, 2.2, 0.7, 1.2, '#d0535f', 5], [2.95, 1.9, 0.7, 0.8, '#4a5a90', 8]], 0.54)],
    shutters: [66, 180, shutters], shade: [66, 180, (g, w, h) => { shutters(g, w, h), (g.fillStyle = 'rgba(28,32,42,.42)'), g.fillRect(0, 0, w, h); }], gate: [170, 250, roller('#4a4644', '#2c2a29', '#aeb2b2')],
  },
  street: [['clear', 'A', 1.8, 3.3, 3, 'tree'], ['mulberry', 'A', 1.8, 3.3, 1], ['mulberry', 'A', -5, 3.3, 1.05], ['mulberry', 'A', -11, 3.3, 1]],
};

const CREAM = 0xd9c8a4, STONE = 0xbdb9b0, LEAD = 0x85898b;
const flatRing = [[-16.1, -6.3, 1], [-9.7, 5.2, 1], [-20.3, 11.9, 0], [-25.1, 3.6, 2], [-21.9, 1.7, 2], [-23.9, -1.7, 0]];
const fA = long(flatRing, 0), fB = long(flatRing, 1), F = [6.4, 9.7, 13, 16.3, 19.6];
const twinHouse = {
  name: 'akadimias-mpenaki bows', at: AT, seed: 23748, levels: 6, gf: 6.4, fh: 3.3, back: 0, first: 9, paint: CREAM, slab: [0.08, CREAM], ring: flatRing,
  frames: { A: { wall: 0 }, B: { wall: 1 } },
  storeys: { 0: [[fA, 'blind']], 1: [[fB, 'blind']] },
  plain: [['A', 0, null, -0.8, 6.4, 0, CREAM], ['B', 0, null, -0.8, 6.4, 0, CREAM]],
  panes: [
    ['A', 1.1, 4.9, 0.4, 2.85, 0.05, BIG, BAKERY, 2], ['A', 6.2, 8.1, 0.5, 3, 0.05, SHOP, CLOTHES], ['A', 10.2, 11.7, 0, 3, 0.05, DOOR], ['A', 9.2, 12, 4.95, 6.2, 0.05, BIG, OFFICE, 3, 1],
    ['B', 2.4, 6, 0.9, 2.85, 0.05, BIG, BAKERY, 2], ['B', 9, 11.7, 0.5, 2.85, 0.05, BIG, BAKERY, 2], ['B', 2.4, 6, 4.3, 6.1, 0.05, BIG, SMALL, 2], ['B', 9, 11.7, 4.3, 6.1, 0.05, BIG, SMALL, 2],
    ...[0, 1].map((k) => ['A', 5.6, 7.4, F[k] + 0.3, F[k] + 2.6, 0.06, BIG, OFFICE, 2, k + 1]), ...[1.3, 5.6, 10].map((u) => ['A', u, u + 1.6, F[2] + 0.25, F[2] + 2.5, 0.06, BIG, OFFICE, 2, 3]),
    ...[3, 4].flatMap((k) => [1.6, 5.7, 10].map((u) => ['A', u, u + 1.5, F[k] + 0.8, F[k] + 2.4, 0.06, BIG, OFFICE, 2, k + 1])),
    ...[0, 1, 2, 3, 4].flatMap((k) => [3.4, 9.5].map((u) => ['B', u, u + 1.6, F[k] + 0.35, F[k] + 2.5, 0.06, BIG, OFFICE, 2, k + 1])),
  ],
  rounds: [1.75, 11.3].flatMap((u) => [0, 1].flatMap((k) => [
    ['A', u, -0.6, 1.72, F[k] - 0.1, F[k] + 0.9, 0xc3b8a1, -72, 72], ['A', u, -0.6, 1.62, F[k] + 0.9, F[k] + 3.2, CREAM, -72, 72], ['A', u, -0.6, 1.66, F[k] + 1, F[k] + 2.65, 0, -52, 52, BIG, 3, OFFICE, k + 1],
  ])).concat([[6.5, 0], [6.5, 1]].map(([u, k]) => ['A', u, -0.9, 2.2, F[k] - 0.1, F[k] + 0.85, 0xcbc0aa, -66, 66])),
  boxes: [
    ['A', -0.3, fA, 4.15, 4.75, 0, 2.3, LEAD], ['A', 0, 0.95, -0.8, 4.15, 0, 0.14, STONE], ['A', 12.2, fA, -0.8, 4.15, 0, 0.14, STONE], ['A', 9.6, 10.1, -0.8, 3.6, 0, 0.25, 0xb3a68c], ['A', 11.8, 12.2, -0.8, 3.6, 0, 0.25, 0xb3a68c],
    ['A', 1, 5, -0.8, 0.4, 0, 0.1, STONE], ['B', 2.3, 6.1, -0.8, 0.4, 0, 0.12, STONE], ['B', 8.9, 11.8, -0.8, 0.5, 0, 0.12, STONE],
    ['B', 0, 2.2, 3.55, 3.8, 0, 0.2, STONE], ['B', 6.2, 8.8, 3.55, 3.8, 0, 0.2, STONE], ['B', 11.85, fB + 0.12, 3.55, 3.8, 0, 0.2, STONE], ['B', 11.85, fB + 0.12, -0.8, 3.55, 0, 0.12, STONE],
    ['A', -0.1, fA, 6.15, 6.4, 0, 0.15, 0xc9bb9b], ['B', 0, fB + 0.1, 6.15, 6.4, 0, 0.15, 0xc9bb9b],
    ['A', -0.2, 13, 15.95, 16.25, 0, 0.75, 0xc9bb9b], ['A', -0.3, fA, 19.3, 19.6, 0, 0.8, 0xb9b3a4], ['B', 0, fB + 0.3, 19.31, 19.59, 0, 0.7, 0xb9b3a4], ['A', 0, 13, 12.82, 13, 0, 1.15, 0xc9bb9b],
    ...[0, 1].flatMap((k) => [['B', 8, 12, F[k] - 0.15, F[k] + 0.1, 0, 1.1, 0xcbc0aa], ['B', 8, 12, F[k] + 0.1, F[k] + 0.95, 1, 1.1, 0xcbc0aa], ['B', 8, 8.1, F[k] + 0.1, F[k] + 0.95, 0, 1, 0xcbc0aa], ['B', 11.9, 12, F[k] + 0.1, F[k] + 0.95, 0, 1, 0xcbc0aa]]),
  ],
  rails: [['A', 0.05, 12.95, 13, 1, 1.05, 'ornate', IRON], ['A', 0.3, 1.8, 0, 0.95, 3.4, 'bars', IRON], ['A', 7, 25, 0, 0.95, 3.4, 'bars', IRON], ['B', 3, 5, 0, 0.8, 1.6, 'bars', IRON], ['B', 7, 9, 0, 0.8, 1.6, 'bars', IRON]],
  boards: [
    ['A', 1.05, 4.95, 2.95, 4.05, 0.12, 'twins', 0.35], ['B', 2.35, 6.05, 2.95, 4.05, 0.12, 'twins', 0.3], ['B', 8.95, 11.75, 2.95, 4.05, 0.12, 'twins', 0.3], ['B', 4.4, 6, 0.4, 1.5, 0.09, 'food'],
    ['A', 1.4, 4.6, 4.85, 6.1, 0.07, 'pale'], ['A', 5.4, 8.6, 4.85, 6.1, 0.07, 'louvre'], ['A', 6, 9.4, 3.1, 3.9, 0.1, 'dress'], ['A', 8.4, 9.5, 0, 3, 0.06, 'gate2'],
    ['B', 0.05, 2.2, 0, 3.55, 0.06, 'pierL'], ['B', 6.25, 8.75, 0, 3.55, 0.06, 'pierR'],
    ...[0, 1].map((k) => ['B', 8, 12, F[k] + 0.1, F[k] + 0.92, 1.13, 'rosettes']),
    ...[0, 1].flatMap((k) => [5.12, 7.42].map((u) => ['A', u, u + 0.46, F[k] + 0.9, F[k] + 2.6, 0.08, 'leaf'])), ...[1.3, 5.6, 10].flatMap((u) => [u - 0.48, u + 1.62].map((v) => ['A', v, v + 0.46, F[2] + 0.25, F[2] + 2.5, 0.08, 'leaf'])),
    ...[0, 1, 2].flatMap((k) => [2.92, 5.02, 9.02, 11.12].map((u) => ['B', u, u + 0.46, F[k] + 0.35, F[k] + 2.5, 0.08, 'leaf'])),
  ],
  pictures: {
    leaf: [30, 130, (g, w, h) => slats(g, 0, 0, w, h, '#7d8587', '#50585a', 5)],
    twins: [468, 132, twins], food: [176, 121, food], pierL: [172, 284, marble(31, '#26282a', '#a83038')], pierR: [200, 284, marble(12, '#1f2123')], rosettes: [320, 66, rosettes(5)], louvre: [220, 86, roller('#6d675c', '#38352f')], gate2: [100, 270, roller('#6a675f', '#46443f', '#26282a')],
    pale: [200, 78, (g, w, h) => { ground(g, w, h, '#b89a86'), scrawl(g, w * 0.1, h * 0.3, w * 0.7, h * 0.3, '#e5d8cb', 21, 2); }], dress: [260, 61, (g, w, h) => { ground(g, w, h, '#55606a'), scrawl(g, w * 0.12, h * 0.35, w * 0.74, h * 0.3, '#9aa7b1', 14, 2); }],
  },
  glows: [['A', 3, 1.3, 3.4, 2.6, 2, 1.2], ['B', 4.2, 1.2, 3, 2.2, 1.9, 1], ['B', 10.3, 1.2, 2.6, 2.2, 1.9, 1]],
  street: [['clear', 'B', 4, 5.3, 1.5, 'tree'], ['mulberry', 'A', 18, 3.1, 1], ['mulberry', 'A', 23.5, 3.1, 1.05]],
};

const BROWN = 0x85786a;
const brownRing = [[-23.3, 23.8, 1], [-4.6, 12, 1], [-1.5, 16.6, 0], [-19.9, 30.3, 0]];
const bL = long(brownRing, 0), bS = long(brownRing, 1), G = [4.1, 7.4, 10.7, 14, 17.3], COLS = [1, 3.7, 6.4, 9.1, 11.8, 14.5, 17.2, 19.9];
const aroma = (g, w, h) => {
  ground(g, w, h, '#4b4d4e'); const s = h * 0.36, x = w * 0.5, y = h * 0.66; says(g, 'PERFUMES & COSMETICS', x + w * 0.12, h * 0.3, w * 0.5, 'plain', h * 0.12, '#c9cbcb', 400), says(g, 'AROMATISOU', x, y, w * 0.84, 'plain', s, '#f1f1ef', 600);
  (g.fillStyle = '#f1f1ef'), g.beginPath(), g.moveTo(w * 0.375, h * 0.5), g.quadraticCurveTo(w * 0.35, h * 0.32, w * 0.385, h * 0.14), g.quadraticCurveTo(w * 0.41, h * 0.36, w * 0.375, h * 0.5), g.fill();
};
const bottles = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#8d7a4c'), f.addColorStop(0.6, '#c9b06a'), f.addColorStop(1, '#a3833a'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#17181a'), g.fillRect(0, 0, w * 0.16, h), (g.fillStyle = '#8f9090'); for (let k = 0; k < 7; k++) g.fillRect(w * 0.04, h * (0.12 + 0.11 * k), w * 0.08, 3);
  ['#c2414a', '#d98f98', '#c94a3e', '#e3ddd2', '#cfd3d6', '#2a2624', '#b98a3c'].forEach((c, k) => { const x = w * (0.2 + 0.112 * k), a = w * 0.085, b = h * (0.26 + 0.06 * (k % 3)); (g.fillStyle = c), g.fillRect(x, h * 0.78 - b, a, b), (g.fillStyle = '#26282a'), g.fillRect(x + a * 0.3, h * 0.78 - b - h * 0.08, a * 0.4, h * 0.08), (g.fillStyle = 'rgba(255,255,255,.35)'), g.fillRect(x + a * 0.12, h * 0.8 - b, a * 0.14, b * 0.8); });
};
const hemp = (g, w, h) => { ground(g, w, h, '#cfd6b4'), (g.fillStyle = '#4f7d45'), g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5), (g.fillStyle = '#b4553a'), g.beginPath(), g.arc(w * 0.13, h * 0.5, h * 0.33, 0, 7), g.fill(), says(g, 'Υγεία & Κάνναβη', w * 0.6, h * 0.5, w * 0.68, 'serif', h * 0.36, '#3d5c36'); };
const brown = {
  name: 'akadimias-mpenaki brown', at: AT, seed: 13049, levels: 6, gf: 4.1, fh: 3.3, back: 0, first: 9, paint: BROWN, slab: [0.06, BROWN], worn: 0.4, ring: brownRing,
  frames: { L: { wall: 0 }, S: { wall: 1 } },
  storeys: { 0: [[bL, 'blind']], 1: [[bS, 'blind']] },
  plain: [['L', 0, null, -0.8, 4.1, 0, 0x5d554c], ['S', 0, null, -0.8, 4.1, 0, 0x8a6a50]],
  panes: [
    ['S', 0.45, 2.05, 0.1, 2.75, 0.06, SHOP, SMALL], ['L', 11.4, 13.4, 0.2, 2.9, 0.05, SHOP, SMALL], ['L', 7.4, 9.2, 0.2, 2.9, 0.05, SHOP, SMALL], ['L', 9.8, 10.9, 0, 2.7, 0.05, DOOR],
    ...G.flatMap((y, k) => [0.6, 2.95].map((u) => ['S', u, u + 1.5, y + (k ? 0.2 : 1), y + 2.6, 0.08, BIG, OFFICE, 2, k + 1])), ...G.flatMap((y, k) => COLS.map((u) => ['L', u, u + 1.25, y + 0.9, y + 2.55, 0.08, BIG, OFFICE, 2, k + 1])),
  ],
  boxes: [
    ['S', -0.1, bS + 1.2, 3.75, 4.05, 0, 1.2, 0xc9c8c3], ['L', 0, bL, 3.76, 4.04, 0, 1.2, 0xc9c8c3], ['S', -0.1, bS + 0.6, 20.6, 20.85, -0.3, 0.8, 0x857b70], ['L', -0.6, bL, 20.61, 20.84, -0.3, 0.7, 0x857b70],
    ...G.flatMap((y, k) => [0.6, 2.95].map((u) => ['S', u - 0.12, u + 1.62, y + (k ? 0.1 : 0.88), y + 2.72, 0, 0.05, 0xd8d5cc])), ...G.flatMap((y) => COLS.map((u) => ['L', u - 0.12, u + 1.37, y + 0.78, y + 2.67, 0, 0.05, 0xd8d5cc])),
    ...G.slice(1).map((y) => ['S', 0.2, 4.9, y - 0.12, y + 0.05, 0, 0.9, 0x5c534a]), ...[6, 13.9].map((u) => ['L', u - 0.12, u + 0.12, 4.1, 20.6, 0, 0.12, 0x81766a]), ['S', 0, 0.35, -0.8, 3.75, 0, 0.1, 0xa07a58], ['S', 2.15, 2.4, -0.8, 3.75, 0, 0.1, 0xa07a58],
  ],
  rails: [...G.slice(1).map((y) => ['S', 0.22, 4.88, y + 0.05, 0.95, 0.86, 'bars', 0x2c2a28]), ['S', -14, 3.4, 0, 0.95, 3.4, 'bars', IRON]],
  boards: [
    ['S', 0.4, 2.12, 2.85, 3.65, 0.09, 'hemp', 0.15], ['S', 2.45, bS - 0.05, 2.65, 3.7, 0.12, 'aroma', 0.3], ['L', 0.05, 4.4, 2.65, 3.7, 0.12, 'aroma', 0.3], ['L', 0.3, 4.4, 0.35, 2.6, 0.07, 'bottles', 0.4], ['S', 2.5, bS - 0.1, 0, 2.6, 0.07, 'grey'],
    ['L', 4.8, 7, 0, 3, 0.06, 'dull'], ['L', 11.2, 13.6, 2.95, 3.65, 0.08, 'green', 0.1], ['L', 14.6, 17, 2.95, 3.65, 0.08, 'lab', 0.2], ['L', 14.6, 17, 0, 2.9, 0.06, 'dull'], ['L', 18.4, 21.5, 0, 2.9, 0.06, 'blue'], ['L', 18.4, 21.5, 2.95, 3.65, 0.08, 'blueSign'],
  ],
  pictures: {
    aroma: [430, 113, aroma], bottles: [420, 230, bottles], hemp: [240, 112, hemp], grey: [240, 205, roller('#a5a6a5', '#7d7f7f', '#1e1f21')], dull: [140, 180, roller('#5c5a55', '#3b3a37', '#a5a49c')], blue: [180, 168, roller('#1f86ac', '#14617f', '#d9b34a')],
    green: plate(200, 60, '#8fb52c', []), lab: plate(240, 70, '#2a2b2c', [['THE LAB', 0.33, 'plain', 27, '#d5d6d4'], ['SERVICE', 0.72, 'plain', 22, '#d5d6d4']]), blueSign: [240, 54, (g, w, h) => { ground(g, w, h, '#20303a'), scrawl(g, w * 0.15, h * 0.3, w * 0.7, h * 0.35, '#c9d2d4', 41, 3); }],
  },
  glows: [['L', 2.4, 1.2, 3.4, 2.4, 1.8, 1.2]],
  street: [['clear', 'L', 9.2, 3.2, 1.5, 'tree'], ['clear', 'L', 16.7, 3, 1.5, 'tree'], ['mulberry', 'S', -5, 3.1, 0.95], ['mulberry', 'S', -11.5, 3.1, 1]],
};

const PALE = 0xcfcabd, FIN = 0xddd8cb, TAUPE = 0x8f8071, MINT = 0x9dbfae, GRILLE = 0x77706a;
const towerRing = [[29.1, -2.9, 0], [15.8, 6.1, 1], [13.3, 2, 1], [16.6, -0.6, 2], [15.7, -2, 1], [25.2, -7.9, 0]];
const [tA, tN, tR, tB] = [1, 2, 3, 4].map((k) => long(towerRing, k)), T = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => 5.6 + 3 * k);
const letters = (g, w, h) => { ground(g, w, h, '#8b8279'); const t = 'Τ.Ε.Ε.ΑΜΑΡΑΝΤΕΙΟΣ', all = [...t.replace(/\./g, '')], a = w / all.length; all.forEach((c, k) => { (g.fillStyle = '#d9d7d0'), g.fillRect(k * a + 2, h * 0.06, a - 4, h * 0.88), says(g, k < 3 ? `${c}.` : c, (k + 0.5) * a, h * 0.53, a * 0.86, 'slab', h * 0.72, k < 3 ? '#b3353c' : k < 6 ? '#5a78bd' : '#38349a', 800); }); };
const greg = (g, w, h) => { ground(g, w, h, '#e4e6e0'), says(g, 'Γρηγόρης', w / 2, h * 0.5, w * 0.8, 'brush', h * 0.72, '#1fc23a'); };
const banner = (g, w, h) => {
  ground(g, w, h, '#ece8e2'); scrawl(g, w * 0.2, h * 0.08, w * 0.6, h * 0.16, '#4c4644', 6, 3), says(g, 'DREAM', w * 0.35, h * 0.04, w * 0.5, 'plain', h * 0.028, '#4c4644'), says(g, 'LEARN', w * 0.35, h * 0.07, w * 0.5, 'plain', h * 0.028, '#4c4644'), says(g, 'CREATE', w * 0.35, h * 0.1, w * 0.5, 'plain', h * 0.028, '#4c4644');
  (g.fillStyle = '#d8543f'), g.fillRect(w * 0.1, h * 0.42, w * 0.8, h * 0.36), says(g, 'Νº1', w * 0.5, h * 0.5, w * 0.6, 'plain', h * 0.08, '#f5ece6', 800), (g.fillStyle = 'rgba(255,255,255,.6)'); for (let k = 0; k < 5; k++) g.fillRect(w * 0.2, h * (0.59 + 0.03 * k), w * 0.6, h * 0.01);
  says(g, 'nikos', w * 0.4, h * 0.85, w * 0.6, 'plain', h * 0.05, '#d8543f', 800), says(g, 'amarantos', w * 0.5, h * 0.91, w * 0.86, 'plain', h * 0.05, '#d8543f', 800);
};
const tower = {
  name: 'akadimias-mpenaki tower', at: AT, seed: 15604, levels: 10, gf: 5.6, fh: 3, back: 0, first: 99, paint: PALE, slab: [0.06, PALE], ring: towerRing,
  frames: { A: { wall: 1 }, N: { wall: 2 }, R: { wall: 3 }, B: { wall: 4 }, IB: { wall: 4, from: [0, -3.2], to: [tB + 1.5, -3.2] }, IA: { wall: 1, from: [1.03, -2.65], to: [tA, -2.65] }, endB: { wall: 4, from: [0, 0], to: [0, -3.2] }, endA: { wall: 1, from: [tA, -2.65], to: [tA, 0] } },
  storeys: { 1: [[tA, 'blind']], 2: [[tN, 'blind']], 3: [[tR, 'blind']], 4: [[tB, 'blind']] },
  plain: [['IB', 0, null, -0.8, 5.6, 0, 0x6e645b], ['IA', 0, null, -0.8, 5.6, 0, 0x857a6d], ['endB', 0, null, -0.8, 5.6, 0, 0x6a625a], ['endA', 0, null, -0.8, 5.6, 0, 0x857a6d]],
  panes: [
    ...T.flatMap((y, k) => [['B', 0.5, 3.6, y + 1, y + 2.6, 0.04, BIG, OFFICE, 3, k + 1], ['B', 4, 7.2, y + 1, y + 2.6, 0.04, BIG, OFFICE, 3, k + 1], ['B', 7.6, 10.8, y + 1, y + 2.6, 0.04, BIG, OFFICE, 3, k + 1], ['A', 0.4, k < 4 ? 2.7 : 4.4, y + 1, y + 2.6, 0.04, BIG, OFFICE, k < 4 ? 2 : 4, k + 1], ['N', 1.2, 3.8, y + 1, y + 2.6, 0.04, BIG, OFFICE, 2, k + 1]]),
    ['IB', 9.4, 12.5, 0.5, 2.8, 0.05, BIG, BAKERY, 2], ['IA', 0.15, 3.4, 0.5, 2.8, 0.05, BIG, BAKERY, 2], ['IB', 4.4, 7.4, 0.2, 2.9, 0.05, BIG, OFFICE, 2], ['IB', 0.5, 8, 3.7, 5.2, 0.05, BIG, OFFICE, 6, 1],
  ],
  boxes: [
    ...T.flatMap((y) => [['B', 0.5, 10.8, y + 0.3, y + 0.9, 0, 0.05, GRILLE], ['A', 0.4, 4.4, y + 0.3, y + 0.9, 0, 0.05, GRILLE], ['N', 1.2, 3.8, y + 0.3, y + 0.9, 0, 0.05, GRILLE]]),
    ...[0.02, 3.62, 7.22, tB - 0.36].map((u) => ['B', u, u + 0.34, 5.6, 32.9, 0, 0.3, FIN]), ['A', 0, 0.3, 5.6, 32.9, 0, 0.2, FIN], ['A', tA - 0.32, tA, 5.6, 32.9, 0, 0.2, FIN],
    ['B', 0, tB, 32.5, 32.9, 0, 0.32, FIN], ['A', 0, tA, 32.51, 32.89, 0, 0.32, FIN],
    ...[0.05, 3.5, 7.1].map((u) => ['B', u, u + 0.7, -0.8, 5.6, -0.7, 0, TAUPE]), ['B', tB - 0.72, tB, -0.8, 5.6, -0.72, 0, MINT], ['A', 0, 0.72, -0.8, 5.6, -0.72, 0, MINT], ['A', tA - 0.6, tA, -0.8, 5.6, -0.6, 0, TAUPE],
    ['A', 0.75, tA - 0.62, 4, 5.55, -0.2, -0.1, 0x155f4a], ['N', 0.1, tN - 0.75, 4, 5.55, -0.2, -0.1, 0x155f4a], ['IB', 9.2, 12.68, 2.95, 3.65, 0, 0.55, 0xdfe1da], ['IA', -0.5, 3.6, 2.96, 3.64, 0, 0.55, 0xdfe1da],
    ['IB', 9.2, 12.68, -0.8, 0.5, 0, 0.12, 0xcfd3cc], ['IA', 0, 3.6, -0.8, 0.5, 0, 0.12, 0xcfd3cc],
  ],
  floors: [['B', [[0, 0], [tB, 0], [tB, -3.3], [0, -3.3]], 5.58, false, 0xa39a8d], ['A', [[0, 0], [tA, 0], [tA, -4.2], [0, -4.2]], 5.58, false, 0xa39a8d]],
  boards: [['B', 0.1, 8.6, 5.62, 6.55, 0.42, 'letters'], ['IB', 9.4, 12.5, 3, 3.6, 0.58, 'greg', 0.9], ['IA', 0.1, 3.4, 3, 3.6, 0.58, 'greg', 0.9], ['A', 2.85, tA - 0.05, 6.4, 17.4, 0.24, 'banner'], ['IB', 0.8, 3.2, 0, 3.2, 0.06, 'shutR']],
  pictures: { letters: [640, 70, letters], greg: [300, 56, greg], banner: [116, 680, banner], shutR: [180, 230, roller('#5b2f33', '#3a1f22', '#c9c4bd')] },
  glows: [['IB', 11, 1.3, 3.4, 2.4, 2, 1.3], ['IA', 1.8, 1.3, 3.4, 2.4, 2, 1.3]],
  rails: [['A', 0.6, 4.6, 0, 0.95, 4, 'bars', IRON]],
  street: [['clear', 'B', 8.4, 1.7, 1.5, 'tree'], ['mulberry', 'B', 8.4, 1.7, 0.85], ['mulberry', 'B', -4, 1.7, 0.85], ['mulberry', 'B', -11, 1.7, 0.85]],
};

const BLUE = 0x8199c0, MAUVE = 0x59505a, DARK = 0x3f3b3d;
const nikosRing = [[29.1, -2.9, 2], [38.4, 10.7, 0], [25.2, 21.3, 1], [22.3, 20.1, 1], [15.4, 8.9, 1], [15.8, 6.1, 0]];
const [kE, kA, kN] = [2, 3, 4].map((k) => long(nikosRing, k)), K = [0, 1, 2, 3, 4, 5, 6].map((k) => 6.6 + 3.1 * k);
const nikos = {
  name: 'akadimias-mpenaki nikos', at: AT, seed: 15605, levels: 8, gf: 6.6, fh: 3.1, back: 0, first: 99, paint: BLUE, slab: [0.06, BLUE], ring: nikosRing,
  frames: { E: { wall: 2 }, A: { wall: 3 }, N: { wall: 4 }, I: { wall: 3, from: [0, -3.4], to: [kA, -3.4] }, right: { wall: 3, from: [kA, -3.4], to: [kA, 0] } },
  storeys: { 2: [[kE, 'blind']], 3: [[kA, 'blind']], 4: [[kN, 'blind']] },
  plain: [['E', 0, null, -0.8, 6.6, 0, MAUVE], ['I', 0, null, -0.8, 6.6, 0, 0x4a4648], ['right', 0, null, -0.8, 6.6, 0, DARK]],
  panes: [
    ...K.flatMap((y, k) => [[0.4, 4.2], [4.8, 8.4], [9, 12.7]].map(([a, z]) => ['A', a, z, y + 0.95, y + 2.3, 0.04, BIG, OFFICE, 4, k + 1])),
    ['I', 0.8, 3.6, 0.1, 3, 0.05, BIG, SMALL, 2], ['I', 8.6, 12.2, 0.1, 3, 0.05, BIG, OFFICE, 2],
  ],
  boxes: [
    ['A', -0.05, kA, 5, 6.6, -0.3, 0.35, MAUVE], ['N', 0, kN, 5.02, 6.58, -0.3, 0.1, MAUVE], ...[0.1, 4.1, 8.2, kA - 0.8].map((u) => ['A', u, u + 0.7, -0.8, 5, -0.75, 0, DARK]),
    ...[4.35, 8.55].map((u) => ['A', u, u + 0.3, 6.6, 28.3, 0, 0.3, 0x6d84ad]), ['A', 0, kA, 28, 28.4, 0, 0.3, 0x6d84ad],
  ],
  floors: [['A', [[0, 0], [kA, 0], [kA, -3.5], [0, -3.5]], 4.99, false, 0x5b5557]],
  boards: [['A', 0.6, 9.2, 5.25, 6.35, 0.38, 'nikosSign', 0.12], ['I', 4.4, 7.8, 0, 3, 0.06, 'posters', 0.08]],
  pictures: {
    nikosSign: [688, 88, (g, w, h) => { ground(g, w, h, '#59505a'), (g.strokeStyle = '#b8323c'), (g.lineWidth = 7), g.beginPath(), g.ellipse(h * 0.7, h * 0.5, h * 0.36, h * 0.24, -0.5, 0, 7), g.stroke(), says(g, 'Ν. ΑΜΑΡΑΝΤΟΣ', w * 0.57, h * 0.53, w * 0.8, 'plain', h * 0.62, '#c43a42', 800); }],
    posters: [306, 270, (g, w, h) => { ground(g, w, h, '#1f8bb8'), (g.fillStyle = '#17191b'), g.fillRect(w * 0.06, h * 0.06, w * 0.4, h * 0.94); for (let k = 0; k < 6; k++) (g.fillStyle = k % 2 ? '#d9632c' : '#e08b3a'), g.fillRect(w * (0.1 + 0.17 * (k % 2)), h * (0.14 + 0.26 * Math.floor(k / 2)), w * 0.14, h * 0.19); (g.fillStyle = '#d5e6ee'), g.fillRect(w * 0.55, h * 0.12, w * 0.38, h * 0.1), (g.fillStyle = '#126488'), g.fillRect(w * 0.73, h * 0.28, 4, h * 0.72); }],
  },
  glows: [['I', 10.4, 1.3, 3.2, 2.4, 2, 1]],
  rails: [['A', 0.5, 13, 0, 0.95, 2.6, 'bars', IRON]],
  street: [['mulberry', 'A', 16, 2.3, 1], ['mulberry', 'A', 22, 2.3, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_23': { 11399: neo, 23748: twinHouse, 13049: brown, 15604: tower, 15605: nikos } };
