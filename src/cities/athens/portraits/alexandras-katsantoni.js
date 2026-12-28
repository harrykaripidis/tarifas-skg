// Λεωφόρος Αλεξάνδρας with Κατσαντώνη and Ψελλού, measured on panoramas of 2025 (Mapillary 1353955445872607, 1323054732101917, 1399752561382318, 993947792847909) and of 2021 and 2022 (685351789166056,
// 1142836759820206, 370192494558180, 128418953029126, 355174566668915, 686973335772037, 693692455241311, 3027303240918175, 410000684217915) that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. Where the years disagree, the later one is here.
import { BIG, CAFE, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [356, -1677];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const each = (n, y, fh, f) => Array.from({ length: n }, (_, k) => f(y + k * fh, k)).flat();

/** Lines that cannot be read, as print looks from the street. */
const print = (g, x, y, w, rows, step, col, seed, size = 3) => { const r = dice(seed); (g.fillStyle = col); for (let k = 0; k < rows; k++) for (let a = x, e = x + w * (0.6 + 0.4 * r()); a < e; ) { const l = Math.min(4 + 14 * r(), e - a); g.fillRect(a, y + k * step, l, size), (a += l + 4); } };
/** A window in its frame; how far the shutter is down. */
const sash = (frame, shutter, shut) => (g, w, h) => {
  ground(g, w, h, frame); const a = w * 0.05, b = h * 0.05, f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5a6771'), f.addColorStop(0.5, '#2b333a'), f.addColorStop(1, '#434e57');
  (g.fillStyle = f), g.fillRect(a, b, w - 2 * a, h - 2 * b), (g.fillStyle = '#e4e2da'), g.fillRect(w / 2 - 3, b, 6, h - 2 * b);
  (g.fillStyle = shutter), g.fillRect(a, b, w - 2 * a, (h - 2 * b) * shut), (g.fillStyle = 'rgba(20,18,16,.3)'); for (let y = b; y < b + (h - 2 * b) * shut; y += 5) g.fillRect(a, y, w - 2 * a, 1.5);
};
/** A roller shutter, with unreadable tags if inks are given. */
const roller = (col, step, inks, seed) => (g, w, h) => {
  ground(g, w, h, col); for (let y = 0; y < h; y += step) (g.fillStyle = 'rgba(0,0,0,.24)'), g.fillRect(0, y, w, 1.5), (g.fillStyle = 'rgba(255,255,255,.1)'), g.fillRect(0, y + 2, w, 1.5);
  if (!inks) return; const r = dice(seed); g.lineCap = g.lineJoin = 'round';
  for (let k = 0; k < 6; k++) { g.strokeStyle = inks[k % inks.length], (g.lineWidth = 2 + 2.5 * r()); let x = w * (0.05 + 0.15 * k), y = h * (0.4 + 0.3 * r()); g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 6; q++) { const X = x + w * (0.07 * r() - 0.01), Y = h * (0.3 + 0.45 * r()); g.quadraticCurveTo(x + 8, Y, X, Y), (x = X); } g.stroke(); }
};

/* The pet shop at the corner: charcoal boards edged with green under a white slab */
const WHITE = 0xe6e4df, COAL = 0x3d4043, LEAF = 0x12924a, A1 = 4.7, AF = 3.1;
/** Head and body of a cat (tall ears) or a dog. */
function pet(g, x, y, s, col, cat) {
  (g.fillStyle = col), g.beginPath(), g.ellipse(x, y + s * 0.62, s * 0.36, s * 0.5, 0, 0, 7), g.fill(), g.beginPath(), g.arc(x, y, s * 0.32, 0, 7), g.fill();
  for (const d of [-1, 1]) g.beginPath(), cat ? (g.moveTo(x + d * s * 0.32, y - s * 0.02), g.lineTo(x + d * s * 0.3, y - s * 0.5), g.lineTo(x + d * s * 0.02, y - s * 0.28)) : g.ellipse(x + d * s * 0.32, y - s * 0.02, s * 0.11, s * 0.26, d * -0.3, 0, 7), g.fill();
  (g.fillStyle = '#1c1b1a'); for (const d of [-1, 1]) g.beginPath(), g.arc(x + d * s * 0.13, y - s * 0.04, s * 0.045, 0, 7), g.fill(); g.beginPath(), g.arc(x, y + s * 0.1, s * 0.05, 0, 7), g.fill();
}
const pets = (g, w, h) => {
  ground(g, w, h, '#3d4043'), (g.fillStyle = '#17a04f'), g.fillRect(0, h * 0.9, w * 0.2, h * 0.1), g.fillRect(w * 0.78, h * 0.72, w * 0.22, h * 0.09);
  (g.fillStyle = '#17a04f'), g.beginPath(), g.ellipse(w * 0.29, h * 0.52, h * 0.56, h * 0.44, 0, 0, 7), g.fill(), pet(g, w * 0.265, h * 0.36, h * 0.5, '#f1f0ea', true), pet(g, w * 0.315, h * 0.36, h * 0.5, '#f1f0ea', false);
  says(g, 'Pets', w * 0.44, h * 0.5, w * 0.13, 'comic', h * 0.56, '#f2642a'), says(g, '&', w * 0.535, h * 0.5, w * 0.05, 'comic', h * 0.56, '#17a04f'), says(g, 'Friends', w * 0.665, h * 0.5, w * 0.2, 'comic', h * 0.56, '#f2642a');
};
const site = (g, w, h) => { ground(g, w, h, '#3d4043'), (g.fillStyle = '#17a04f'), g.fillRect(w * 0.5, h * 0.82, w * 0.5, h * 0.09), g.save(), g.translate(h * 1.05, h * 0.5), g.rotate(-0.1), (g.fillStyle = '#d8492f'), g.fillRect(-h * 0.42, -h * 0.42, h * 0.84, h * 0.84), says(g, 'e', 0, -h * 0.1, 40, 'soft', h * 0.5, '#fff'), says(g, 'SHOP', 0, h * 0.27, h * 0.7, 'plain', h * 0.22, '#fff'), g.restore(), says(g, 'www.pets-friends.gr', w * 0.3, h * 0.5, w * 0.33, 'plain', h * 0.38, '#e9e8e4', 500); };
const animal = (back, col, cat, word) => (g, w, h) => { ground(g, w, h, back); const f = g.createLinearGradient(0, h, 0, 0); f.addColorStop(0, 'rgba(0,0,0,.45)'), f.addColorStop(0.7, 'rgba(0,0,0,0)'), pet(g, w * 0.5, h * 0.52, w * 0.52, col, cat), (g.fillStyle = f), g.fillRect(0, 0, w, h), word ? says(g, word, w / 2, h * 0.14, w * 0.8, 'fat', w * 0.24, '#f1efe8') : print(g, w * 0.15, h * 0.08, w * 0.7, 2, 14, '#e9e6de', 3, 8); };
const furs = (g, w, h) => { ground(g, w, h, '#ecebe7'), (g.fillStyle = '#4a2c1c'), g.fillRect(0, 0, w * 0.56, h * 0.42), (g.fillStyle = '#a9c4d4'), g.fillRect(w * 0.6, 0, w * 0.4, h * 0.42), pet(g, w * 0.28, h * 0.2, h * 0.24, '#d9792c', false), pet(g, w * 0.8, h * 0.2, h * 0.24, '#f7f5f0', false); [['#cdc7bb', 0.15], ['#b8652c', 0.42], ['#efede6', 0.65], ['#d9d4c8', 0.88]].forEach(([c, x]) => { (g.fillStyle = c), g.beginPath(), g.ellipse(w * x, h * 0.6, w * 0.1, h * 0.08, 0, 0, 7), g.fill(); }), print(g, w * 0.06, h * 0.78, w * 0.85, 3, 13, '#8b8a86', 11); };
const louvre = (g, w, h) => { ground(g, w, h, '#77746e'), (g.fillStyle = '#dcd9d1'); for (let x = 0; x < w; x += 10) g.fillRect(x, 0, 5.5, h); };
const petshop = {
  name: 'alexandras-katsantoni pets', at: AT, seed: 28916, levels: 7, gf: A1, fh: AF, back: 1, first: 1, paint: WHITE, slab: [0.36, 0xece9e2],
  flats: { rail: 'bars', iron: 0x2b3350, cloth: 0xd8cdb6 },
  street: [['clear', 'S', 5.3, 10.2, 2, 'tree']],
  ring: [[-7.4, -41.3, 2], [-19.3, -43.4, 2], [-17.5, -53.6, 0], [5.2, -49.7, 1], [-0.6, -16.8, 1], [-11.4, -18.7, 0]],
  frames: { E: { wall: 3 }, S: { wall: 4 } },
  storeys: { 3: [[6.7, 'blind'], [17.2, 'flats', { deep: 1.7 }], [27.8, 'flats', { deep: 1.7 }], [33.41, 'blind']], 4: [[3.5, 'blind'], [10.97, 'flats', { deep: 1.4 }]] },
  plain: [['S', 0, null, -0.8, A1, 0, 0xd6d4ce], ['E', 0, 14.2, -0.8, A1, 0, 0xd6d4ce], ['E', 14.2, null, -0.8, A1, 0, 0x6d6b67]],
  panes: [['S', 3.9, 6.8, 0.1, 2.7, 0.05, BIG, MARKET], ['S', 7.4, 10.5, 0.1, 2.7, 0.05, BIG, MARKET], ['S', 0.5, 3.1, 0.1, 2.6, 0.05, SHOP, OFFICE], ['E', 0.5, 2.6, 0.1, 2.7, 0.05, BIG, MARKET], ['E', 3, 5, 0.1, 2.7, 0.05, BIG, MARKET], ['E', 21.3, 24.4, 0.1, 2.7, 0.05, BIG, SMALL], ['E', 30.6, 32.4, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ...[3.6, 7.1, 10.72].map((u) => ['S', u - 0.24, u + 0.24, -0.6, 2.85, 0, 0.12, LEAF]), ['S', 0, 0.45, -0.6, 2.85, 0, 0.1, 0x7d2a22], ...[0.24, 2.8, 5.2].map((u) => ['E', u - 0.18, u + 0.18, -0.6, 2.85, 0, 0.12, LEAF]), ['E', 11, 13.9, -0.6, 2.85, 0, 0.1, LEAF],
    ['E', 14.2, 20.3, 3, 3.6, 0, 2.2, 0xe9e7e1], ['E', 14, 14.35, -0.6, 3, 0, 0.3, 0xdedbd4], ['E', 20.1, 20.5, -0.6, 3, 0, 0.3, 0xdedbd4], ['E', 14.35, 20.1, -0.4, 3, 0.01, 0.05, 0x17181a], ['E', 20.6, 33.2, 2.9, 3.8, 0, 0.5, 0x2c3f38], ...[20.9, 24.8, 28.8].map((u) => ['E', u - 0.25, u + 0.25, -0.6, 2.9, 0, 0.1, LEAF]),
    // the frame round each window, in one line with its sill
    ...each(5, A1, AF, (y) => [['S', 0.5, 3.2, y + 0.72, y + 0.82, 0, 0.1, 0xd2cfc8], ['S', 0.5, 3.2, y + 2.4, y + 2.5, 0, 0.1, 0xd2cfc8], ['E', 1.2, 6, y + 0.72, y + 0.82, 0, 0.1, 0xd2cfc8], ['E', 1.2, 6, y + 2.4, y + 2.5, 0, 0.1, 0xd2cfc8]]),
  ],
  sweeps: [{ path: [['S', 0], ['S'], ['E', 14.2]], col: COAL, profile: [[0, 2.85], [1.1, 2.85], [1.1, 3.78], [0, 3.8]] }, { path: [['S', 0], ['S'], ['E', null]], col: 0xeeebe4, profile: [[0, 3.88], [1.3, 3.92], [1.3, 4.2], [0, 4.24]] }],
  cloths: [['E', 7, 13, A1 + 2 * AF + 2.6, 1.8, 1.5, 0xd8cdb6], ['E', 22, 27.5, A1 + 4 * AF + 2.6, 1.8, 1.3, 0xd9d0bd], ['S', 3.8, 7.2, A1 + 3 * AF + 2.6, 1.5, 0.7, 0xd9d6cd]], sun: true,
  boards: [['S', 0, 12.05, 2.87, 3.76, 1.13, 'pets', 0.5], ['E', -1.1, 14.2, 2.87, 3.76, 1.13, 'site', 0.4], ['S', 0, 10.95, 4.26, 4.68, 0.05, 'louvre'], ['E', 0, 14.2, 4.26, 4.68, 0.05, 'louvre2'],
    ['E', 5.45, 7.2, 0.1, 2.75, 0.05, 'cat', 0.15], ['E', 7.3, 8.9, 0.1, 2.75, 0.05, 'dog', 0.15], ['E', 9, 10.95, 0.1, 2.75, 0.05, 'furs', 0.15], ['S', 7.7, 8.9, 0.6, 2.6, 0.07, 'heads', 0.15], ['E', 25.2, 28.4, 0, 2.8, 0.05, 'tags'],
    ...each(5, A1, AF, (y, k) => [['S', 1, 3], ['E', 2.2, 4.6], ['E', 29.2, 31.4]].map(([f, a, z], n) => [f, a, z, y + 0.84, y + 2.38, 0.05, (n + k) % 3 ? 'half' : 'open', (n + 2 * k) % 5 ? 0 : 0.5]))],
  pictures: { pets: [700, 52, pets], site: [700, 41, site], louvre: [400, 15, louvre], louvre2: [520, 15, louvre], cat: [140, 212, animal('#24272b', '#8b8a88', true, 'Natua')], dog: [128, 212, animal('#1d1f22', '#5f5a55', false)], furs: [170, 230, furs], heads: [110, 183, animal('#1f7a46', '#e9e6da', false)], tags: [220, 190, roller('#5d6062', 7, ['#1c1c1e'], 9)], half: [120, 84, sash('#d9d7d0', '#4a4038', 0.5)], open: [120, 84, sash('#d9d7d0', '#4a4038', 0.04)] },
  glows: [['S', 7, 2, 4, 1.7, 2.3, 1.7], ['E', 3, 2, 3.4, 1.8, 2.2, 1.7]],
};

/* Across Κατσαντώνη: grey balconies from end to end, sound and light below */
const BEIGE = 0xcdbba7, B1 = 4.6, BF = 3.05;
const logo = (g, x, y, r, ring, bars) => { (g.strokeStyle = ring), (g.lineWidth = r * 0.22), g.beginPath(), g.arc(x, y, r * 0.86, -0.2, Math.PI * 0.93), g.stroke(), g.beginPath(), g.arc(x, y, r * 0.86, Math.PI * 1.04, Math.PI * 1.86), g.stroke(), (g.fillStyle = bars); for (const d of [-1, 1]) g.fillRect(x - r * 0.45, y + d * r * 0.24 - r * 0.15, r * 0.9, r * 0.3); };
const sound = (back, ink, bars) => (g, w, h) => { ground(g, w, h, back), logo(g, w * 0.3, h * 0.5, h * 0.36, ink, bars), says(g, 'PA SOLUTIONS', w * 0.58, h * 0.52, w * 0.44, 'plain', h * 0.52, ink); };
/** Beams of a concert on the big screen in the window. */
const stage = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#0a1030'), f.addColorStop(0.7, '#1d3fb0'), f.addColorStop(1, '#0a0f2a'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let k = 0; k < 9; k++) { const x = w * (0.12 + 0.095 * k), d = (k - 4) * 9; (g.fillStyle = 'rgba(120,170,255,.35)'), g.beginPath(), g.moveTo(x, h * 0.18), g.lineTo(x + d - 9, h * 0.78), g.lineTo(x + d + 9, h * 0.78), g.fill(), (g.fillStyle = '#eaf2ff'), g.beginPath(), g.arc(x, h * 0.18, 4, 0, 7), g.fill(); }
  (g.fillStyle = '#060814'), g.fillRect(0, h * 0.8, w, h * 0.2); const r = dice(8); for (let k = 0; k < 40; k++) g.beginPath(), g.arc(w * r(), h * 0.8, 5 + 4 * r(), 0, 7), g.fill();
};
const dark = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#2c3035'), f.addColorStop(0.5, '#15171a'), f.addColorStop(1, '#2a2d31'), (g.fillStyle = f), g.fillRect(0, 0, w, h), logo(g, w * 0.27, h * 0.4, h * 0.2, '#6d7378', '#4c6b57'), (g.fillStyle = '#0b0c0d'); for (const x of [0, 0.5, 1]) g.fillRect(w * x - 3, 0, 6, h); };
const slabs = {
  name: 'alexandras-katsantoni sound', at: AT, seed: 29197, levels: 7, gf: B1, fh: BF, back: 1, first: 1, paint: BEIGE, slab: [0.42, 0xe3dacd],
  flats: { rail: 'bars', iron: 0xd8d5cd, cloth: 0xcfc9bd },
  // the trunk stands where the lines of 693692455241311 and of the view across the avenue cross; the hedges are those of the middle strip
  street: [['clear', 'S', 26.5, 10.6, 2, 'tree'], ['clear', 'S', -3.4, 22, 5, 'stuff'], ['mulberry', 'S', 10.9, 8, 0.8], ['mulberry', 'S', 19.5, 6, 1], ...[5.3, 10.8, 16.5, 22].map((u) => ['bush', 'S', u, 4, 1.3]),
    // 'thicket' grows as tall as a house and a hedge of the portrait may not stand so far from its wall: bushes close together make the clipped rows
    ...[-9.2, -7.9, -6.6, -5.3, -4, -1.2, 0.1, 1.4, 2.7, 5.4, 6.7, 8, 9.3, 12, 13.3, 14.6, 15.9].map((u) => ['bush', 'S', u, 22, 1.4])],
  ring: [[12.4, -41.9, 0], [31.3, -38.4, 2], [30.5, -34.2, 2], [38.3, -32.7, 0], [34, -10.2, 1], [7.3, -15.1, 1]],
  frames: { S: { wall: 4 }, W: { wall: 5 } },
  storeys: { 4: [[1.3, 'blind'], [14.2, 'flats', { deep: 1.9 }], [27.15, 'flats', { deep: 1.9 }]], 5: [[16.8, 'flats', { deep: 1.8 }], [20.4, 'flats', { deep: 0.7 }], [27.28, 'blind']] },
  plain: [['S', 0, null, -0.8, B1, 0, 0x4a4c4f], ['W', 0, 20.6, -0.8, B1, 0, 0xbdb3a5], ['W', 20.6, null, -0.8, B1, 0, 0x6b6e72]],
  panes: [['S', 5, 8, 0.1, 3, 0.05, BIG, OFFICE], ['S', 8.4, 11.2, 0.1, 3, 0.05, BIG, OFFICE], ['S', 12.7, 15.2, 0, 2.8, 0.05, DOOR], ['S', 21.4, 25.2, 0.1, 3, 0.05, BIG, OFFICE], ['W', 0.6, 2.6, 0, 2.7, 0.05, DOOR]],
  boxes: [
    // the wall at the corner comes out as far as the balconies
    ['S', -0.02, 1.32, B1 - 0.05, 24.3, 0, 1.92, BEIGE],
    ['S', -0.35, 11.6, 3.15, 4.2, 0, 1.3, 0x59606b], ['S', 17, 26.6, 3.05, 4, 0, 1.1, 0xe2e1dd], ['S', 11.6, 17, 3.5, 3.75, 0, 1.2, 0xcfc8bc], ['W', 3.4, 27.6, 3.1, 3.35, 0, 1.2, 0xd2cabd],
    ...[0.35, 4.75, 8.2, 11.5, 16.7, 21, 25.6].map((u) => ['S', u - 0.2, u + 0.2, -0.6, 3.2, 0, 0.14, 0x2d2f32]), ...[3.6, 9, 14.6, 20.2].map((u) => ['W', u - 0.25, u + 0.25, -0.6, 3.1, 0, 0.14, 0xaaa092]),
  ],
  cloths: [['S', 2, 9, B1 + 6 * BF + 2.4, 2.4, 0.3, 0x6e6458, -1.9], ['S', 14, 21, B1 + 6 * BF + 2.4, 2.4, 0.3, 0x6e6458, -1.9], ['S', 12, 16.5, B1 + 2 * BF + 2.55, 0.5, 0.25, 0xcfc9bd], ['W', 6, 12, B1 + 2 * BF + 2.55, 1.2, 0.5, 0xc9bda8]], sun: true,
  boards: [['S', -0.33, 11.58, 3.17, 4.18, 1.33, 'sound', 0.5], ['S', 17.05, 26.55, 3.07, 3.98, 1.13, 'old', 0.1], ['S', 0.65, 4.5, 0.15, 3, 0.05, 'stage', 1.2], ['S', 5, 8, 0.1, 3, 0.08, 'dark'], ['S', 17, 20.7, 0.1, 3, 0.05, 'dark'],
    ['W', 3.9, 8.7, -0.1, 3.05, 0.05, 'steel'], ['W', 9.3, 14.3, -0.1, 3.05, 0.05, 'tags'], ['W', 14.9, 19.9, -0.1, 3.05, 0.05, 'tags2'], ['W', 21.2, 26.9, -0.1, 3, 0.05, 'steel']],
  pictures: { sound: [680, 58, sound('#59606b', '#eceded', '#3ec04c')], old: [480, 46, sound('#e2e1dd', '#b3b4b4', '#b3b4b4')], stage: [300, 222, stage], dark: [150, 137, dark], steel: [230, 144, roller('#8d8880', 7)], tags: [240, 150, roller('#77736c', 7, ['#1d1c1c', '#a49a4a'], 13)], tags2: [240, 150, roller('#7d7971', 7, ['#26252a', '#3a3a40'], 41)] },
  glows: [['S', 2.6, 1.4, 4, 0.7, 1.1, 3], ['S', 8, 1.6, 3, 1.5, 1.8, 2.2]],
};

/* On the other side of the avenue: tall and narrow, a bar and a vet below */
const PEACH = 0xd6c0a9, C1 = 4.6, CF = 3.15;
const vet = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#f3df3a'), f.addColorStop(1, '#e9e08a'), (g.fillStyle = f), g.fillRect(0, 0, w, h), says(g, 'ΙΑΣΙΣ ΖΩΩΝ', w * 0.63, h * 0.36, w * 0.56, 'didot', h * 0.46, '#7a1f2a'), print(g, w * 0.36, h * 0.72, w * 0.5, 1, 1, '#8c5a3a', 8, h * 0.12);
  (g.fillStyle = '#c4512a'), g.beginPath(), g.ellipse(w * 0.2, h * 0.42, h * 0.26, h * 0.2, 0.7, 0, 7), g.fill(), g.beginPath(), g.arc(w * 0.23, h * 0.22, h * 0.13, 0, 7), g.fill(), (g.strokeStyle = '#7a1f2a'), (g.lineWidth = 7), g.beginPath(), g.moveTo(w * 0.17, h * 0.3), g.quadraticCurveTo(w * 0.27, h * 0.6, w * 0.22, h * 0.86), g.stroke();
};
const clinic = (word) => (g, w, h) => { ground(g, w, h, word ? '#5d6b5c' : '#8fae4a'); const r = dice(word ? 5 : 6), f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, 'rgba(255,255,255,.25)'), f.addColorStop(0.6, 'rgba(0,0,0,.25)'), (g.fillStyle = f), g.fillRect(0, 0, w, h); word ? says(g, 'VET CLINIC', w / 2, h * 0.16, w * 0.8, 'didot', h * 0.12, '#8fdc4c') : says(g, '56', w * 0.3, h * 0.12, 60, 'round', h * 0.15, '#3aa04a'); print(g, w * 0.12, h * 0.34, w * 0.7, 2, 14, '#b9dc7a', 3, 5); if (!word) for (let k = 0; k < 9; k++) (g.fillStyle = ['#e9e6de', '#d9a24a', '#4a6a9a'][k % 3]), g.fillRect(w * (0.08 + 0.4 * r()), h * (0.45 + 0.35 * r()), 14, 18); (g.fillStyle = '#c9ccd4'), g.fillRect(w * 0.55, h * 0.8, w * 0.28, h * 0.1), (g.fillStyle = '#2f3f8c'), g.fillRect(w * 0.55, h * 0.8, w * 0.28, h * 0.035); };
const food = (g, w, h) => { ground(g, w, h, '#efeeea'), (g.fillStyle = '#d3303a'), g.beginPath(), g.moveTo(w * 0.2, h * 0.07), g.lineTo(w * 0.8, h * 0.07), g.lineTo(w * 0.8, h * 0.17), g.lineTo(w * 0.2, h * 0.2), g.fill(), (g.fillStyle = '#2b4fa0'), g.fillRect(w * 0.2, h * 0.2, w * 0.6, h * 0.05), says(g, "Hill's", w / 2, h * 0.3, w * 0.8, 'didot', 24, '#2b4fa0'), pet(g, w * 0.45, h * 0.72, w * 0.6, '#5d4636', false); };
const vets = {
  name: 'alexandras-katsantoni vet', at: AT, seed: 30745, levels: 8, gf: C1, fh: CF, back: 1, first: 2, paint: PEACH, slab: [0.12, 0xcdc6ba],
  street: [['clear', 'N', 4.5, 9.4, 2, 'tree'], ['mulberry', 'N', 16.9, 3, 0.8], ['bush', 'N', 7.1, 2.4, 1.4]],
  ring: [[-11.6, 24, 1], [5.1, 28.2, 0], [6, 43.1, 1], [-10.9, 46.9, 1], [-14.4, 25.7, 1]],
  frames: { N: { wall: 0 }, W: { wall: 3 }, D: { wall: 4 } },
  storeys: { 0: [[0.7, 'blind'], [3.6, 'flats', { deep: 0.9 }], [6.3, 'blind'], [9.9, 'flats', { deep: 0.9 }], [12.7, 'blind'], [17.22, 'flats', { deep: 1 }]], 3: [[3, 'blind'], [9, 'flats', { deep: 1 }], [12, 'blind'], [18, 'flats', { deep: 1 }], [21.49, 'blind']], 4: [[3.28, 'flats', { deep: 1 }]] },
  plain: [['N', 0, 9.8, -0.8, C1, 0, 0x4b4946], ['N', 9.8, null, -0.8, C1, 0, 0x8b8a86], ['D', 0, null, -0.8, C1, 0, 0xb8a898], ['W', 0, null, -0.8, C1, 0, 0xb8a898]],
  panes: [['N', 0.4, 3.2, 0, 2.9, 0.05, BIG, CAFE], ['N', 3.6, 6.6, 0, 2.9, 0.05, BIG, CAFE], ['N', 7.7, 9.2, 0.2, 2.9, 0.05, DOOR], ['N', 10.3, 12.7, 0.15, 3.1, 0.04, BIG, OFFICE], ['N', 13.3, 15.6, 0.15, 3.1, 0.04, BIG, OFFICE], ['W', 4, 7, 0.8, 2.8, 0.04, BIG, OFFICE], ['W', 11, 12.5, 0, 2.6, 0.04, DOOR]],
  boxes: [...[10.1, 13, 15.75].map((u) => ['N', u - 0.16, u + 0.16, -0.5, 3.2, 0, 0.12, 0xa3c93e]), ['N', 9.9, 15.95, 3.2, 4.25, 0, 0.25, 0xefdf55], ['N', 7, 7.4, -0.6, 4.4, 0, 0.2, 0x5a5854], ['N', 9.4, 9.8, -0.6, 4.4, 0, 0.2, 0x5a5854], ['N', 7.4, 9.4, -0.4, 0.2, 0, 0.8, 0x8f8c86],
    // the long balconies of the first floor and of the one under the terrace
    ...[C1, C1 + 5 * CF].flatMap((y) => [['N', 0, 17.3, y - 0.2, y + 0.2, 0, 1.08, 0xd4cdc1], ['D', -0.1, 3.4, y - 0.2, y + 0.2, 0, 1.08, 0xd4cdc1]]), ['N', 16.2, 17.15, 0.9, 3.7, 0, 0.06, 0xefeeea],
    ['N', 0.05, 0.13, 0, 3.4, 2.7, 2.78, 0x26272a], ['N', 6.75, 6.83, 0, 3.4, 2.7, 2.78, 0x26272a], ['N', 0.05, 2.4, 0.95, 1.02, 2.7, 2.76, 0x26272a], ['N', 4.6, 6.8, 0.95, 1.02, 2.7, 2.76, 0x26272a], ['N', 0, 6.9, 2.95, 3.1, 0, 0.2, 0x8c2a28]],
  cloths: [['N', 0, 6.95, 4.25, 2.8, 0.8, 0x55565a], ['N', 0.8, 3.5, C1 + 6 * CF - 0.5, 1, 0.5, 0x5a7a68]], sun: true,
  rails: [...[C1, C1 + 5 * CF].flatMap((y) => [['N', 0, 17.3, y + 0.2, 0.95, 1.05, 'ornate', 0x4a4038], ['D', 0, 3.3, y + 0.2, 0.95, 1.05, 'ornate', 0x4a4038]]), ['N', 0.5, 6.5, -0.1, 0.95, 9.9, 'bars', 0x2b2b2d]],
  hedges: [['N', 10, 12.4, 2.6, 1.1], ['N', 0.3, 2, 3.2, 0.6]],
  boards: [['N', 9.92, 15.93, 3.22, 4.23, 0.27, 'vet', 0.5], ['N', 10.3, 12.7, 0.15, 3.1, 0.07, 'clinic', 0.35], ['N', 13.3, 15.6, 0.15, 3.1, 0.07, 'green', 0.45], ['N', 16.2, 17.15, 0.9, 3.7, 0.08, 'food', 0.1], ['N', 2.9, 4.6, 2.98, 3.62, 2.86, 'oldboy', 0.4], ['N', 11, 12.5, 5, 5.6, 1.12, 'doctor'],
    ...each(6, C1, CF, (y, k) => [['N', 4.1, 5.8], ['N', 10.5, 12.2], ['W', 0.7, 2.3], ['W', 9.7, 11.3]].map(([f, a, z], n) => [f, a, z, y + 0.95, y + 2.5, 0.04, !k && n === 1 ? 'red' : (n + k) % 3 ? 'half' : 'open', (n + 2 * k) % 5 ? 0 : 0.5]))],
  pictures: { vet: [600, 101, vet], clinic: [170, 209, clinic(true)], green: [163, 209, clinic(false)], food: [90, 265, food], oldboy: [200, 76, (g, w, h) => { ground(g, w, h, '#17181a'), says(g, 'THE', w * 0.14, h * 0.2, 30, 'plain', 11, '#e9e7e0'), says(g, 'OLD BOY', w / 2, h * 0.46, w * 0.9, 'plain', 36, '#efede6', 500), says(g, 'CAFE BAR', w * 0.68, h * 0.83, w * 0.5, 'plain', 14, '#e9e7e0', 500); }], doctor: plate(160, 64, '#ebe9e4', [['ΟΔΟΝΤΙΑΤΡΕΙΟ', 0.4, 'plain', 19, '#5a5d66'], ['+', 0.75, 'plain', 24, '#a33a3a']]),
    red: [92, 84, sash('#d9d4c8', '#8f3f33', 1)], half: [92, 84, sash('#e0dcd2', '#6d5a4c', 0.55)], open: [92, 84, sash('#e0dcd2', '#6d5a4c', 0.05)] },
  glows: [['N', 3.4, 1.6, 4, 2.7, 1.6, 0.8], ['N', 13, 1.4, 3.4, 1.8, 2.3, 1]],
};

/* The dealer of taxis: six columns of blue glass */
const LILAC = 0x71758f;
const sky = (seed) => (g, w, h) => {
  ground(g, w, h, '#27336a'); const r = dice(seed), n = 7, q = h / n;
  for (let k = 0; k < n; k++) { const f = g.createLinearGradient(0, k * q, w, (k + 1) * q); f.addColorStop(0, k > 4 ? '#77889c' : '#8fb0d6'), f.addColorStop(1, k > 4 ? '#5a6573' : '#5f84b4'), (g.fillStyle = f), g.fillRect(5, k * q + 4, w - 10, q - 8), (g.fillStyle = 'rgba(235,240,246,.3)'), g.beginPath(), g.ellipse(w * r(), (k + 0.5) * q, w * 0.35, q * 0.2, 0, 0, 7), g.fill(); if (k > 4) for (let a = 0; a < 5; a++) (g.fillStyle = 'rgba(200,180,150,.35)'), g.fillRect(w * (0.12 + 0.16 * a), k * q + 8 + 9 * r(), 9, q * 0.5); (g.fillStyle = '#27336a'), g.fillRect(0, k * q - 4, w, 8); }
};
const taxi = (text, at) => (g, w, h) => { ground(g, w, h, '#1c1b1f'); for (const [d, c] of [[3, '#4d4a4c'], [0, '#cfc6c0']]) says(g, text, w * at + d, h * 0.52 + d, w * 0.94, 'plain', h * 0.52, c); };
const seal = (g, w, h) => { ground(g, w, h, '#1c1b1f'); for (const [q, l] of [[0.94, 5], [0.84, 2]]) (g.strokeStyle = '#cfcac6'), (g.lineWidth = l), g.beginPath(), g.ellipse(w / 2, h / 2, (w / 2) * q, (h / 2) * q, 0, 0, 7), g.stroke(); says(g, 'K', w * 0.6, h * 0.55, 60, 'didot', h * 0.55, '#d9d4d0'), (g.lineWidth = 6), g.beginPath(), g.arc(w * 0.42, h * 0.5, h * 0.26, 0.7, 5.6), g.stroke(), g.beginPath(), g.moveTo(w * 0.36, h * 0.24), g.lineTo(w * 0.62, h * 0.24), g.moveTo(w * 0.48, h * 0.24), g.lineTo(w * 0.48, h * 0.78), g.stroke(); };
const dealer = {
  name: 'alexandras-katsantoni taxi', at: AT, seed: 30736, levels: 4, gf: 5.1, fh: 3.2, back: 0, first: 9, paint: 0xc3c4c0,
  street: [['clear', 'N', 13.7, 9.8, 2, 'tree'], ['mulberry', 'N', 7.4, 9.9, 1]],
  ring: [[5.1, 28.2, 1], [23.4, 32.6, 1], [23.5, 39.7, 1], [6, 43.1, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[18.82, 'blind']], 1: [[7.1, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.1, 0, LILAC], ['E', 0, null, -0.8, 5.1, 0, LILAC]],
  panes: [['N', 0.8, 6.2, 0.15, 2.95, 0.05, BIG, OFFICE, 1], ['N', 7, 12.1, 0.15, 2.95, 0.05, BIG, OFFICE, 1], ['N', 12.8, 17.7, 0.15, 2.95, 0.05, BIG, OFFICE, 1]],
  boxes: [['N', 0.1, 18.6, 3.05, 3.35, 0, 0.9, 0xb3242c], ['N', -0.05, 18.7, 3.72, 5.05, 0, 0.3, 0x1c1b1f], ...[[0, 0.4], [3.15, 3.6], [5.95, 6.7], [9.3, 9.75], [12.05, 13], [15.2, 15.6], [17.8, 18.8]].map(([a, z]) => ['N', a, z, 5.05, 14.95, 0, 0.45, 0xcccdc9]), ['N', 0, 18.82, 14.62, 14.95, 0, 0.5, 0xcccdc9],
    ['N', 17.95, 18.5, 0.8, 2, 0, 0.35, 0xd9d8d2]],
  boards: [['N', 0.1, 5.7, 3.74, 5.03, 0.32, 'auto', 0.15], ['N', 5.7, 8.5, 3.74, 5.03, 0.32, 'seal', 0.15], ['N', 8.6, 18.6, 3.74, 5.03, 0.32, 'rent', 0.15], ['N', 0.3, 18.4, 3.07, 3.33, 0.92, 'what', 0.1], ...[[0.4, 3.15], [3.6, 5.95], [6.7, 9.3], [9.75, 12.05], [13, 15.2], [15.6, 17.8]].map(([a, z], k) => ['N', a, z, 5.1, 14.62, 0.05, `sky${k % 3}`])],
  pictures: { auto: [400, 92, taxi('AUTO & TAXI', 0.5)], seal: [200, 92, seal], rent: [700, 90, taxi('K.S.K.  Rent a Car', 0.5)], what: [700, 10, (g, w, h) => { ground(g, w, h, '#b3242c'), says(g, 'ΕΙΣΑΓΩΓΕΣ · ΑΝΤΑΛΛΑΓΕΣ · ΑΓΟΡΕΣ · ΠΩΛΗΣΕΙΣ · ΕΝΟΙΚΙΑΣΕΙΣ ΤΑΞΙ', w / 2, h * 0.54, w * 0.94, 'plain', 9, '#ded6d2'); }], sky0: [80, 310, sky(3)], sky1: [80, 310, sky(14)], sky2: [80, 310, sky(77)] },
  glows: [['N', 5, 1.5, 4.5, 1.4, 1.6, 1.9], ['N', 14, 1.5, 4, 1.4, 1.6, 1.9]],
};

/* Motorcycles under a brown office block, bands of glass from side to side */
const BROWN = 0x54423d, PLUM = 0x6a4f4e, M1 = 5.4, MF = 3.1;
const suzuki = (g, w, h) => {
  ground(g, w, h, '#dcdee4'), (g.fillStyle = '#d5202c'); const x = w * 0.13, y = h * 0.4, q = h * 0.26;
  g.beginPath(), g.moveTo(x + q * 0.4, y - q), g.lineTo(x - q, y - q * 0.1), g.lineTo(x + q * 0.1, y + q * 0.45), g.lineTo(x - q * 0.5, y + q * 0.5), g.lineTo(x - q * 0.2, y + q), g.lineTo(x + q, y + q * 0.1), g.lineTo(x - q * 0.1, y - q * 0.45), g.lineTo(x + q * 0.5, y - q * 0.5), g.fill();
  says(g, 'SUZUKI', w * 0.6, h * 0.42, w * 0.7, 'fat', h * 0.5, '#26367c'), says(g, 'motorcycles', w * 0.55, h * 0.85, w * 0.5, 'plain', h * 0.2, '#8a8d94');
};
/** What stands behind the glass: two or three machines in the half dark. */
const bikes = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#3a4147'), f.addColorStop(0.5, '#16181b'), f.addColorStop(1, '#2c3136'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  [['#b9bcc0', 0.24], ['#b3222c', 0.54], ['#d8d9da', 0.82]].forEach(([c, x]) => { (g.strokeStyle = '#8b9095'), (g.lineWidth = 3); for (const d of [-1, 1]) g.beginPath(), g.arc(w * x + d * h * 0.17, h * 0.84, h * 0.095, 0, 7), g.stroke(); (g.fillStyle = c), g.beginPath(), g.ellipse(w * x, h * 0.71, h * 0.18, h * 0.07, -0.2, 0, 7), g.fill(); });
  (g.fillStyle = 'rgba(220,228,232,.5)'), g.fillRect(w * 0.6, h * 0.14, w * 0.24, 3), (g.fillStyle = '#24262a'), g.fillRect(0, 0, w, 5), g.fillRect(w * 0.76, 0, 5, h);
};
const porthole = (g, w, h) => { ground(g, w, h, '#6a4f4e'), (g.fillStyle = '#3b3433'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.48, 0, 7), g.fill(), (g.fillStyle = '#8fa19c'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.42, 0, 7), g.fill(); };
const motorcycles = {
  name: 'alexandras-katsantoni motorcycles', at: AT, seed: 28911, levels: 6, gf: M1, fh: MF, back: 0, first: 9, paint: BROWN,
  ring: [[-20.1, -40.2, 2], [-8, -38.1, 0], [-11.4, -18.7, 1], [-23.5, -20.8, 0]],
  frames: { S: { wall: 2 } },
  storeys: { 2: [[12.28, 'blind']] },
  plain: [['S', 0, 2, -0.8, 3.6, 0, 0xb3aca1], ['S', 2, null, -0.8, 3.6, 0, 0x2f3136], ['S', 0, null, 3.6, M1, 0, PLUM]],
  panes: [['S', 2.1, 3.5, 0, 2.6, 0.04, DOOR], ['S', 4.05, 6.05, 0.1, 2.7, 0.04, SHOP, OFFICE], ['S', 1.4, 3.3, 3.85, 5.2, 0.04, WINDOW],
    ...each(5, M1, MF, (y, k) => [['S', 0.45, 11.9, y + 0.95, y + 2.4, 0.04, BIG, OFFICE, 6, k + 1]])],
  boxes: [['S', 3.55, 4, -0.6, 2.75, 0, 0.2, 0xd2cdc4], ['S', 6.1, 6.9, -0.6, 2.75, 0, 0.12, 0xc01f2c], ['S', 11.4, 12.2, -0.6, 2.75, 0, 0.12, 0x3f4248], ['S', 0.3, 3.4, 2.75, 3.5, 0, 0.9, 0x3a2f2c], ['S', 3.4, 12.2, 2.75, 3.5, 0, 0.5, 0xaeb1bc],
    ...each(5, M1, MF, (y) => [['S', 0, 12.28, y + 0.05, y + 0.8, 0, 0.18, 0x5d4943], ['S', 0, 12.28, y - 0.12, y + 0.05, 0, 0.08, 0x2c2422]]), ['S', 0, 12.28, M1 + 5 * MF - 0.3, M1 + 5 * MF + 0.25, 0, 0.7, 0x6b5a53],
    ...[2.95, 4.95, 7.35, 11.6].map((u) => ['S', u - 0.5, u + 0.5, 0.45, 0.88, 5.17, 5.21, 0x23262c])],
  rails: [['S', 0.2, 12.1, M1 + 5 * MF + 0.25, 0.9, 0.5, 'bars', 0x8d857d], ['S', 1.3, 3.4, 3.7, 1.6, 0.12, 'bars', 0x2f2a29], ...[2.95, 4.95, 7.35, 11.6].map((u) => ['S', u - 0.55, u + 0.55, -0.1, 1.05, 5.19, 'bars', 0x23262c])],
  boards: [['S', 3.4, 6.7, 2.72, 3.75, 0.54, 'suzuki', 0.4], ['S', 9.5, 11.6, 2.92, 3.34, 0.53, 'letters'], ['S', 6.95, 11.35, 0.1, 2.7, 0.05, 'bikes', 0.2], ...[5.85, 10.5].map((u) => ['S', u - 0.44, u + 0.44, 4.16, 5.04, 0.04, 'porthole'])],
  pictures: { suzuki: [360, 112, suzuki], bikes: [400, 236, bikes], porthole: [90, 90, porthole], letters: [210, 42, (g, w, h) => { ground(g, w, h, '#aeb1bc'), print(g, 8, h * 0.3, w * 0.85, 1, 1, '#e8e8ea', 21, h * 0.4); }] },
  glows: [['S', 9, 1.4, 4, 1.4, 1.8, 1.4]],
};

/* The petrol station and the old flats over it */
const CLAY = 0x9d9082, ROSE = 0xc42a50, D1 = 4.4, DF = 3.2;
const eko = (g, w, h) => { ground(g, w, h, '#c42a50'), (g.fillStyle = '#efeeec'), g.beginPath(), g.moveTo(w * 0.2, 0), g.lineTo(w * 0.72, 0), g.bezierCurveTo(w * 0.6, h * 0.1, w * 0.6, h * 0.85, w * 0.46, h * 0.86), g.lineTo(w * 0.2, h * 0.86), g.fill(), says(g, 'EKO', w * 0.38, h * 0.45, w * 0.24, 'fat', h * 0.72, '#243f86'), (g.fillStyle = '#d8283a'), g.fillRect(0, h * 0.86, w, h * 0.14); };
const side = (g, w, h) => { ground(g, w, h, '#c42a50'), (g.fillStyle = '#d8283a'), g.fillRect(0, h * 0.86, w, h * 0.14); };
const pump = (g, w, h) => { ground(g, w, h, '#efeeea'), (g.fillStyle = '#c92f45'), g.beginPath(), g.moveTo(0, h * 0.28), g.quadraticCurveTo(w * 0.5, h * 0.2, w, h * 0.1), g.lineTo(w, h * 0.33), g.lineTo(0, h * 0.33), g.fill(), (g.fillStyle = '#25272a'), g.fillRect(w * 0.1, h * 0.38, w * 0.8, h * 0.28), (g.fillStyle = '#a9b8a4'), g.fillRect(w * 0.22, h * 0.42, w * 0.56, h * 0.08), (g.fillStyle = '#c92f45'), g.beginPath(), g.moveTo(0, h), g.lineTo(w, h * 0.78), g.lineTo(w, h), g.fill(), (g.strokeStyle = '#1b1c1e'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.12, h * 0.55), g.quadraticCurveTo(w * 0.02, h * 1.1, w * 0.3, h * 0.72), g.stroke(); };
const heating = (g, w, h) => { ground(g, w, h, '#1f3f8a'), (g.fillStyle = '#c92f38'), g.beginPath(), g.moveTo(w * 0.15, h * 0.2), g.lineTo(w * 0.5, h * 0.03), g.lineTo(w * 0.88, h * 0.2), g.lineTo(w * 0.88, h * 0.42), g.lineTo(w * 0.15, h * 0.42), g.fill(), (g.fillStyle = '#fff'), g.beginPath(), g.ellipse(w * 0.33, h * 0.28, w * 0.07, h * 0.08, 0, 0, 7), g.fill(), says(g, 'Σ', w * 0.67, h * 0.27, 60, 'fat', h * 0.18, '#fff'), print(g, w * 0.1, h * 0.52, w * 0.8, 4, h * 0.11, '#d9c25a', 6, h * 0.045); };
const mast = (g, w, h) => { ground(g, w, h, '#e9e9e8'), (g.fillStyle = '#cf2f55'), g.fillRect(0, 0, w, h * 0.3), (g.fillStyle = '#fff'), g.beginPath(), g.moveTo(w * 0.2, h * 0.05), g.lineTo(w * 0.8, h * 0.05), g.lineTo(w * 0.52, h * 0.14), g.lineTo(w * 0.8, h * 0.24), g.lineTo(w * 0.2, h * 0.24), g.lineTo(w * 0.46, h * 0.14), g.fill(), says(g, 'EKO', w / 2, h * 0.355, w * 0.84, 'fat', w * 0.36, '#243f86'); (g.fillStyle = '#22252b'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.14, h * (0.43 + 0.065 * k), w * 0.72, h * 0.045), print(g, w * 0.5, h * (0.44 + 0.065 * k), w * 0.4, 1, 1, '#e9d9a0', k + 2, h * 0.022), (g.fillStyle = '#22252b'); };
const station = {
  name: 'alexandras-katsantoni petrol', at: AT, seed: 31712, levels: 3, gf: D1, fh: DF, back: 0, first: 1, paint: CLAY, slab: [0.2, 0xb0a597],
  ring: [[-37.2, 19.5, 1], [-22.1, 24.1, 1], [-21.8, 30.1, 2], [-34.2, 30.8, 2], [-34.2, 27.4, 2], [-36.9, 27.6, 0]],
  // T: the two faces of the tall sign, that look along the avenue
  frames: { N: { wall: 0 }, E: { wall: 1 }, Te: { wall: 0, from: [13.9, 5.8], to: [13.9, 7.6] }, Tw: { wall: 0, from: [14.2, 7.6], to: [14.2, 5.8] }, Ce: { wall: 0, from: [1.9, 1.7], to: [1.9, 6.2] }, Cw: { wall: 0, from: [12.6, 6.2], to: [12.6, 1.7] } },
  storeys: { 0: [[2.7, 'flats', { deep: 1.1 }], [8.7, 'blind'], [12.9, 'flats', { deep: 1.1 }], [15.79, 'blind', { tint: 0xc9c8c4 }]], 1: [[6.01, 'flats', { deep: 1.1 }]] },
  plain: [['N', 0, null, -0.8, D1, 0, 0xdcdad4], ['E', 0, null, -0.8, D1, 0, 0xd2cfc8]],
  panes: [['N', 2.6, 5, 0.3, 2.8, 0.05, BIG, MARKET], ['N', 5.7, 8, 0, 2.8, 0.05, BIG, MARKET], ['E', 2.2, 4.2, 0, 2.6, 0.05, DOOR]],
  boxes: [['N', -0.05, 5.2, 2.95, 3.4, 0, 0.12, 0xb3283a], ['N', 8.6, 11.6, 3, 3.45, 0, 0.12, 0x2f7f9a], ['N', 8.7, 11.4, -0.4, 2.95, 0.01, 0.05, 0x2a2b2d], ['N', 5.2, 5.5, -0.6, 3, 0, 0.16, 0xeeece6], ['N', 8.2, 8.6, -0.6, 3.4, 0, 0.16, 0xeeece6],
    ['N', 1.9, 12.6, 4.75, 5.75, 1.7, 6.2, ROSE], ['N', 7, 7.6, -0.4, 4.75, 3.7, 4.3, 0xb9bbbd], ['N', 5.2, 9.4, -0.3, 0.18, 3.5, 4.5, 0xc9c8c4], ['N', 5.6, 6.5, 0.18, 2.1, 3.75, 4.25, 0xefeeea], ['N', 8.1, 9, 0.18, 2.1, 3.75, 4.25, 0xefeeea], ['N', 5.5, 6.7, 2.9, 4.4, 3.9, 4.1, 0xefeeea], ['N', 7.95, 9.15, 2.9, 4.4, 3.9, 4.1, 0xefeeea],
    ['N', 13.92, 14.18, -0.4, 9, 5.8, 7.6, 0xe9e9e8], ['N', 0.9, 1.6, 0, 0.9, 0.2, 0.8, 0xd8d8d4], ...[1.75, 2, 2.25].map((u) => ['N', u, u + 0.07, -0.2, 2.6, 0.5, 0.57, 0xe4e2dc])],
  floors: [['N', [[2, 1.8], [12.5, 1.8], [12.5, 6.1], [2, 6.1]], 4.73, false, 0xe9e8e4]],
  rails: [['N', -0.2, 12.9, D1 + 2 * DF + 0.15, 0.8, 0.1, 'bars', 0xb9b2a6], ['E', 0, 6, D1 + 2 * DF + 0.15, 0.8, 0.1, 'bars', 0xb9b2a6]], sun: true,
  boards: [['N', 1.9, 12.6, 4.77, 5.73, 6.22, 'eko', 0.7], ['Ce', 0, 4.5, 4.77, 5.73, 0.02, 'side', 0.4], ['Cw', 0, 4.5, 4.77, 5.73, 0.02, 'side', 0.4], ['N', 5.6, 6.5, 0.2, 2.1, 4.27, 'pump', 0.15], ['N', 8.1, 9, 0.2, 2.1, 4.27, 'pump', 0.15], ['N', 5.5, 6.7, 2.9, 4.4, 4.12, 'cap', 0.3], ['N', 7.95, 9.15, 2.9, 4.4, 4.12, 'cap', 0.3],
    ['N', 0.1, 5.1, 2.98, 3.37, 0.14, 'market', 0.3], ['N', 8.7, 11.5, 3.02, 3.43, 0.14, 'wash', 0.2], ['N', 0.2, 1.7, 1.4, 2.6, 0.05, 'bulbs'], ['N', 12, 15, 1.4, 4.2, 0.05, 'heating', 0.15], ['Te', 0, 1.8, 0.4, 9, 0.02, 'mast', 0.4], ['Tw', 0, 1.8, 0.4, 9, 0.02, 'mast', 0.4],
    ...each(2, D1, DF, (y, k) => [['N', 3.5, 5, y + 0.9, y + 2.35, 0.04, 'open', k ? 0.4 : 0], ['N', 6, 7.5, y + 0.9, y + 2.35, 0.04, 'half']])],
  pictures: { eko: [700, 63, eko], side: [280, 60, side], pump: [90, 190, pump], cap: [96, 120, (g, w, h) => { ground(g, w, h, '#efeeea'), (g.fillStyle = '#c92f45'), g.beginPath(), g.moveTo(0, h * 0.8), g.quadraticCurveTo(w * 0.4, h * 0.75, w, h * 0.45), g.lineTo(w, h), g.lineTo(0, h), g.fill(), print(g, 10, h * 0.88, w * 0.8, 1, 1, '#fff', 4, 6); }], market: plate(460, 36, '#b3283a', [['Μικρή Αγορά', 0.52, 'plain', 25, '#f1e9e6']]), wash: plate(280, 41, '#2f7f9a', [['Πλυντήριο', 0.52, 'plain', 28, '#dfeef2']]), bulbs: plate(150, 120, '#e4eef0', [['ΦΩΤΙΣΤΙΚΟ', 0.2, 'plain', 21, '#b3384a'], ['ΠΕΤΡΕΛΑΙΟ', 0.45, 'plain', 21, '#2f7f9a'], ['ΤΙΜΕΣ ΧΟΝΔΡΙΚΗΣ', 0.7, 'plain', 14, '#2f5f9a']]), heating: [260, 243, heating], mast: [110, 525, mast], open: [92, 89, sash('#e6e2d8', '#b8b0a2', 0.1)], half: [92, 89, sash('#e6e2d8', '#b8b0a2', 0.6)] },
  glows: [['N', 7.2, 4, 5, 2.2, 2, 1.9], ['N', 4, 1.4, 3, 2.2, 1.8, 1.5]],
};

/** The pictures lie side by side on one sheet: what is drawn over the edge of one would show on the next. */
const cut = (p) => ({ ...p, pictures: Object.fromEntries(Object.entries(p.pictures).map(([k, [w, h, draw]]) => [k, [w, h, (g) => { g.save(), g.beginPath(), g.rect(0, 0, w, h), g.clip(), draw(g, w, h), g.restore(); }]])) });

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '19_20': { 28916: cut(petshop), 28911: cut(motorcycles), 29197: cut(slabs), 30745: cut(vets), 30736: cut(dealer), 31712: cut(station) } };
