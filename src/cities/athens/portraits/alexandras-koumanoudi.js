// Λεωφόρος Αλεξάνδρας with Κουμανούδη, measured on panoramas of 2022 and 2023 (Mapillary 988597325650382, 1113250396042232, 222635257167018, 764300954931662, 3622563044639360, 464285909029399; trees, kiosk and railings also on 166362445798870, 488149796441288, 489482795969627, 4889290741160981)
// that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. The places that come with these photos are some metres off: widths were scaled to the houses of the map.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [846, -1575];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const each = (n, y, fh, f) => Array.from({ length: n }, (_, k) => f(y + k * fh, k)).flat();

/** Lines that cannot be read, as print looks from the street. */
const print = (g, x, y, w, rows, step, col, seed, size = 3) => { const r = dice(seed); (g.fillStyle = col); for (let k = 0; k < rows; k++) for (let a = x, e = x + w * (0.6 + 0.4 * r()); a < e; ) { const l = Math.min(4 + 14 * r(), e - a); g.fillRect(a, y + k * step, l, size), (a += l + 4); } };
/** Blots where the sign bears somebody's name. */
const blurred = (g, x, y, w, h, n, col, seed) => { const r = dice(seed), q = w / n; (g.fillStyle = col); for (let k = 0; k < n; k++) { const t = h * (0.75 + 0.25 * r()); g.fillRect(x - w / 2 + k * q, y - h / 2 + (h - t) * r(), q * (0.72 + 0.12 * r()), t); } };
/** A window in its frame; how far the roller shutter is down. */
const sash = (frame, shutter, shut) => (g, w, h) => {
  ground(g, w, h, frame); const a = w * 0.05, b = h * 0.05, f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5a6771'), f.addColorStop(0.5, '#2b333a'), f.addColorStop(1, '#434e57');
  (g.fillStyle = f), g.fillRect(a, b, w - 2 * a, h - 2 * b), (g.fillStyle = '#e4e2da'), g.fillRect(w / 2 - 3, b, 6, h - 2 * b);
  (g.fillStyle = shutter), g.fillRect(a, b, w - 2 * a, (h - 2 * b) * shut), (g.fillStyle = 'rgba(40,36,30,.3)'); for (let y = b; y < b + (h - 2 * b) * shut; y += 5) g.fillRect(a, y, w - 2 * a, 1.5);
};
const roller = (col, step = 7) => (g, w, h) => { ground(g, w, h, col); for (let y = 0; y < h; y += step) (g.fillStyle = 'rgba(0,0,0,.2)'), g.fillRect(0, y, w, 1.5), (g.fillStyle = 'rgba(255,255,255,.14)'), g.fillRect(0, y + 2, w, 1.5); (g.fillStyle = 'rgba(0,0,0,.35)'), g.fillRect(0, h - 5, w, 5); };
/** The mesh of a rolling grille, with the shop dark behind it. */
const mesh = (seed) => (g, w, h) => {
  ground(g, w, h, '#33373a'); const r = dice(seed); for (let k = 0; k < 16; k++) (g.fillStyle = ['#6c6a60', '#8d5a4a', '#4d6a78', '#b9b3a2'][k % 4]), g.fillRect(w * r(), h * (0.25 + 0.65 * r()), 8 + 22 * r(), 6 + 16 * r());
  g.strokeStyle = 'rgba(196,186,160,.75)', (g.lineWidth = 1.2); for (let x = -h; x < w; x += 8) g.beginPath(), g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h), g.stroke();
};
const curtain = (col) => (g, w, h) => { ground(g, w, h, '#7b7466'); const n = Math.round(w / 9); for (let k = 0; k < n; k++) (g.fillStyle = k % 2 ? col : '#9d937e'), g.fillRect((k * w) / n, 4, w / n, h - 8); (g.fillStyle = '#5a5347'); for (const x of [0, 0.5, 1]) g.fillRect(w * x - 4, 0, 8, h); };

/* The driving school, a white block with balconies from end to end */
const CREAM = 0xf1ece0;
function school(g, w, h) {
  ground(g, w, h, '#f3e51c'); const L = Math.min(w * 0.3, h * 1.1);
  (g.fillStyle = '#17171a'), g.fillRect(0, h * 0.24, w, h * 0.45), (g.fillStyle = '#f4f2ea'), g.fillRect(0, h * 0.265, w, h * 0.4), (g.fillStyle = '#cf2231'), g.fillRect(0, h * 0.3, w, h * 0.33);
  (g.fillStyle = '#f4f2ea'), g.fillRect(L + h * 0.08, h * 0.265, h * 1.62, h * 0.4), blurred(g, L + h * 0.9, h * 0.47, h * 1.4, h * 0.27, 6, '#17171a', 8);
  (g.fillStyle = '#cf2231'), g.fillRect(L - h * 0.2, h * 0.08, h * 0.22, h * 0.78), g.fillRect(L - h * 0.2, h * 0.7, h * 0.52, h * 0.16);
  says(g, 'ΣΧΟΛΕΣ ΟΔΗΓΩΝ', w > h * 4 ? L + h * 3.4 : L + h * 0.95, w > h * 4 ? h * 0.475 : h * 0.13, h * 1.5, 'plain', h * 0.2, w > h * 4 ? '#f3e51c' : '#17171a');
  print(g, L + h * 0.5, h * 0.8, h * 1.1, 1, 1, '#17171a', 5, h * 0.09);
}
function lessons(g, w, h) { ground(g, w, h, '#f3e51c'), (g.fillStyle = '#cf2231'), g.fillRect(4, 10, w - 8, 24), (g.fillStyle = '#f4f2ea'), g.fillRect(w * 0.27, 7, w * 0.5, 30), blurred(g, w * 0.52, 22, w * 0.44, 15, 6, '#17171a', 8), (g.fillStyle = '#cf2231'), g.fillRect(12, 4, 9, 40), g.fillRect(12, 36, 22, 8), says(g, 'DRIVING SCHOOL', w / 2, 62, w * 0.86, 'plain', 14, '#17171a'), print(g, 9, 80, w - 18, 9, 11, '#3b3a20', 8); }
const happy = (g, w, h) => { ground(g, w, h, '#2f9a78'), says(g, 'Happy', w * 0.62, h * 0.3, w * 0.6, 'comic', h * 0.42, '#f6f3ea'), says(g, 'Time', w * 0.68, h * 0.7, w * 0.5, 'comic', h * 0.42, '#f6f3ea'), (g.fillStyle = '#efc9a8'), g.beginPath(), g.arc(w * 0.17, h * 0.45, h * 0.22, 0, 7), g.fill(), (g.fillStyle = '#c9402e'), g.fillRect(w * 0.07, h * 0.68, w * 0.2, h * 0.2); };
/** What hangs outside the small shop: bags, caps, glasses on their stands. */
const racks = (g, w, h) => { ground(g, w, h, '#1d1b1c'); const r = dice(31); for (let k = 0; k < 170; k++) (g.fillStyle = ['#c23a4a', '#e2d9c6', '#3b4f78', '#d9a23c', '#5d5a58', '#8c6a4c', '#d77fa0'][k % 7]), g.fillRect(w * r(), h * (0.08 + 0.86 * r()), 7 + 11 * r(), 5 + 13 * r()); (g.fillStyle = '#c9c6bc'); for (const x of [0.02, 0.24, 0.5, 0.77, 0.98]) g.fillRect(w * x, 0, 3, h); };
const pierced = (g, w, h) => { ground(g, w, h, '#ece7db'), (g.fillStyle = '#8b8579'); for (let x = 5; x < w - 4; x += 11) for (let y = 5; y < h - 4; y += 11) g.fillRect(x, y, 6, 6); };
const garage = (g, w, h) => { ground(g, w, h, '#e9e7e1'), (g.fillStyle = '#c62f38'), g.beginPath(), g.moveTo(w * 0.08, h * 0.75), g.lineTo(w * 0.2, h * 0.2), g.lineTo(w * 0.3, h * 0.2), g.lineTo(w * 0.2, h * 0.75), g.fill(), says(g, 'AUTO SERVICE', w * 0.62, h * 0.5, w * 0.6, 'fat', h * 0.5, '#5d6066'); };

const A1 = 4.2;
const block = {
  name: 'alexandras-koumanoudi school', at: AT, seed: 18035, levels: 6, gf: A1, fh: 3, back: 0, first: 1, paint: CREAM, slab: [0.28, 0xf3efe5], flats: { rail: 'bars', iron: 0xc9c8c3, cloth: false },
  // the median carries only a clipped hedge; the game's planes there hid the houses from the driver
  street: [['clear', 'S', 9.2, 8.5, 2, 'tree'], ['clear', 'S', 18.7, 8, 2, 'tree'], ...[4, 12, 20, 28, 34].map((u) => ['clear', 'S', u, 18, 5, 'tree']),
    ['kiosk', 'S', 15.6, 5.3, 2.8], ['mulberry', 'S', 18, 6.4, 1.4], ['mulberry', 'S', 11.5, 6.2, 1.1], ['mulberry', 'S', 28.4, 6.4, 0.75], ...Array.from({ length: 33 }, (_, k) => ['thicket', 'S', 3 + 0.8 * k, 18.3, 0.19]), ['bush', 'S', 30, 18.3, 0.8]],
  ring: [[-33.4, -23.1, 2], [-27.4, -46.7, 2], [-8.9, -41.9, 2], [-8.5, -43.6, 0], [5.1, -40.1, 1], [-2.7, -14.4, 1]],
  frames: { E: { wall: 4 }, S: { wall: 5 } },
  storeys: { 4: [[0.4, 'blind'], [5.2, 'flats'], [7.4, 'blind'], [17.2, 'flats', { deep: 1.5, rail: 'wall', iron: 0xbab8b3 }], [26.86, 'flats', { deep: 1.5, rail: 'wall', iron: 0xbab8b3 }]], 5: [[14.7, 'flats', { deep: 1.4 }], [29.5, 'flats', { deep: 1.4 }], [31.91, 'blind']] },
  plain: [['S', 0, 8, -0.8, A1, 0, 0xcf9486], ['S', 8, null, -0.8, A1, 0, 0xe2dccd], ['E', 0, 8.8, -0.8, A1, 0, 0xd9d6cd], ['E', 8.8, null, -0.8, A1, 0, 0xc8bfae]],
  panes: [['S', 0.6, 7.4, 0.1, 2.3, 0.04, BIG, CAFE, 2], ['S', 8.5, 11.4, 0, 2.25, 0.04, BIG, SMALL], ['S', 22, 27.4, 0.1, 2.5, 0.04, BIG, CAFE, 2], ['S', 28.1, 30.7, 0.1, 2.5, 0.04, BIG, OFFICE], ['E', 0.6, 3.8, 0.15, 2.6, 0.04, BIG, OFFICE], ['E', 4.8, 8.2, 0.15, 2.6, 0.04, BIG, OFFICE], ['E', 12.7, 16, 0.1, 2.6, 0.04, BIG, SMALL], ['E', 20.6, 22.3, 0, 2.6, 0.04, DOOR], ['E', 23, 26.4, 0.1, 2.6, 0.04, BIG, SMALL]],
  boxes: [
    // the white wall without windows at the corner comes out as far as the balconies
    ['S', 29.5, 31.93, A1 - 0.05, 19.9, 0, 1.42, CREAM],
    ['S', 27.75, 31.95, 2.72, 4.15, 0, 0.1, 0xf3e51c], ['E', -0.1, 8.85, 2.72, 4.15, 0, 0.1, 0xf3e51c],
    ...[7.95, 11.9, 14.9, 18.4, 24.5, 27.6].map((u) => ['S', u - 0.13, u + 0.13, -0.6, 4.1, 0, 0.12, 0xb9ae9b]), ...[4.3, 8.75, 12.35, 16.3, 20.2, 22.7].map((u) => ['E', u - 0.22, u + 0.22, -0.6, 2.7, 0, 0.12, 0xa9a598]),
    ...[21.65, 24.6, 27.55].flatMap((u) => [['S', u, u + 0.08, -0.3, 2.4, 2.92, 3, 0x2b5a4a]]), ['S', 23.6, 25.2, 0, 1.7, 2.9, 2.96, 0x7a4a30],
    ['S', 19.1, 20.5, -0.1, 1.85, 4.7, 5.5, 0xc4202a], ['S', 19.05, 20.55, 1.85, 2, 4.65, 5.55, 0xd9a92c],
  ],
  cloths: [['S', 0.2, 7.9, 3, 3, 0.7, 0xece8de], ['S', 14.9, 21.4, 2.75, 1.7, 0.5, 0xe8e4d8], ['S', 21.6, 27.7, 3.4, 3, 0.75, 0x1f7f68], ['S', 27.9, 30.85, 2.7, 1, 0.55, 0x74767a], ['E', 17, 20, 2.75, 1.2, 0.5, 0x4a86b4],
    ['S', 6.8, 13.8, A1 + 8.75, 1.5, 0.8, 0x2f7fb4], ['S', 20.7, 29.3, A1 + 5.75, 1.5, 0.75, 0x2f7fb4], ['S', 7, 10.7, A1 + 2.75, 1.5, 1.2, 0x7d94a6], ['S', 20.6, 24, A1 + 2.75, 1.5, 0.8, 0x8c9aa8], ['S', 1, 5, A1 + 14.7, 1.5, 0.8, 0x5b7fc0]], sun: true,
  rails: [['S', 0.1, 31.8, 19.95, 0.8, 0.9, 'bars', 0xd9d6cc], ['E', 0.1, 26.7, 19.3, 0.8, 0.1, 'bars', 0xd9d6cc], ['S', 20.5, 27.5, -0.1, 0.95, 8.5, 'bars', 0x34423d]],
  hedges: [['S', 12.4, 14.8, 1.6, 1.3], ['S', 25.6, 28.4, 3.3, 0.8], ['S', 22.1, 23.4, 3.3, 0.7]],
  boards: [['S', 27.77, 31.93, 2.74, 4.13, 0.12, 'school', 0.4], ['E', -0.08, 8.83, 2.74, 4.13, 0.12, 'schools', 0.4], ['S', 30.85, 31.85, 0.75, 2.6, 0.05, 'lessons', 0.1], ['S', 19.15, 20.45, 0, 1.8, 5.52, 'cola', 0.1], ['S', 24.75, 27.5, 3.42, 4.12, 0.05, 'happy', 0.2],
    ['S', 0.3, 7.8, 3.35, 4.1, 0.05, 'red'], ['S', 8.15, 11.75, 3.4, 4.05, 0.05, 'garage', 0.1], ['S', 8.3, 11.6, 2.35, 3.3, 0.05, 'work'], ['S', 12.1, 14.75, 2.75, 4, 0.05, 'curtain', 0.15], ['S', 15.1, 18.2, 2.85, 4, 0.05, 'reed'], ...[18.8, 21.6].map((u) => ['S', u, u + 2.1, 3.42, 4, 0.05, 'pierced']), ['S', 15.1, 21.3, 0, 2.3, 0.05, 'racks', 0.25],
    ['E', 9.1, 12.1, 0, 2.6, 0.05, 'mesh'], ['E', 16.6, 20, 0, 2.6, 0.05, 'steel'], ['E', 12.6, 16.1, 2.75, 3.4, 0.05, 'orange', 0.2]],
  pictures: { school: [460, 154, school], schools: [700, 112, school], lessons: [110, 190, lessons], cola: [130, 180, (g, w, h) => { ground(g, w, h, '#c4202a'), says(g, 'Coca-Cola', w / 2, h * 0.27, w * 0.7, 'brush', 30, '#fff'); for (const x of [0.37, 0.63]) (g.fillStyle = '#e9b04a'), g.fillRect(w * x - 10, h * 0.6, 20, h * 0.34), g.fillRect(w * x - 4, h * 0.48, 8, h * 0.14); }], happy: [260, 72, happy], red: plate(300, 32, '#a8252c', []), garage: [320, 60, garage], work: [260, 76, (g, w, h) => { ground(g, w, h, '#f0eee8'), print(g, 14, 12, w * 0.6, 5, 12, '#6b6f78', 3, 5), (g.fillStyle = '#d98a8f'); for (const [x, y] of [[0.8, 0.35], [0.88, 0.6], [0.78, 0.7]]) g.beginPath(), g.arc(w * x, h * y, 11, 0, 7), g.fill(); }],
    curtain: [190, 88, curtain('#c4b794')], reed: [220, 82, roller('#cfc09a', 5)], pierced: [150, 44, pierced], racks: [440, 164, racks], mesh: [200, 170, mesh(17)], steel: [160, 130, roller('#8b8d8c')], orange: [250, 46, (g, w, h) => { ground(g, w, h, '#c9793a'), print(g, w * 0.16, h * 0.3, w * 0.7, 1, 1, '#f1e6d2', 6, h * 0.36); }] },
  glows: [['S', 4, 1.4, 3.4, 2.2, 1.7, 1], ['S', 18, 1.4, 3.2, 2.4, 2, 1.3], ['S', 25, 1.4, 3.2, 2, 1.8, 1.1], ['E', 4.5, 1.3, 3.4, 2.2, 2.1, 1.6]],
};

/* The corner across, with the blue awning */
const SANDY = 0xcdb7a2, PALE = 0xe9e6df, BLUE = 0x2b8bd0, B1 = 5, BF = 3.1;
/** The little figure of coloured balls. */
function balls(g, x, y, s) { for (const [dx, dy, r, c] of [[0, -0.75, 0.24, '#48b6dc'], [-0.55, -0.35, 0.26, '#1f9a86'], [0.55, -0.35, 0.26, '#27a08c'], [-0.1, -0.05, 0.3, '#2a4aa0'], [0.24, 0.05, 0.24, '#2a4aa0'], [-0.42, 0.42, 0.25, '#d9484f'], [0.45, 0.42, 0.25, '#d9484f'], [-0.72, 0.8, 0.2, '#e56a70'], [0.78, 0.8, 0.2, '#e56a70']]) (g.fillStyle = c), g.beginPath(), g.arc(x + dx * s, y + dy * s, r * s, 0, 7), g.fill(); }
const opap = (at, small) => (g, w, h) => { ground(g, w, h, '#2b8bd0'), balls(g, w * at, h * 0.46, h * 0.3), says(g, 'οπαπ', w * at + h * 1.1, h * 0.48, h * 1.4, 'round', h * 0.5, '#ffffff'); if (small) (g.fillStyle = 'rgba(255,255,255,.55)'), g.fillRect(0, h * 0.86, w, 2), says(g, 'οπαπ', 44, h * 0.93, 60, 'round', 15, '#fff'), says(g, 'οπαπ', w - 44, h * 0.93, 60, 'round', 15, '#fff'); };
const band = (g, w, h) => { ground(g, w, h, '#1f7fc4'); const r = dice(9); for (let k = 0; k < 60; k++) (g.fillStyle = `rgba(110,205,235,${0.15 + 0.3 * r()})`), g.fillRect(w * (r() < 0.5 ? 0.3 * r() : 0.75 + 0.25 * r()), h * r(), 14 * r() + 5, 7 * r() + 4); balls(g, w * 0.45, h * 0.5, h * 0.3), says(g, 'οπαπ', w * 0.45 + h * 1.1, h * 0.5, h * 1.4, 'round', h * 0.6, '#fff'); };
const poster = (g, w, h) => { ground(g, w, h, '#10131a'); const f = g.createRadialGradient(w * 0.6, h * 0.24, 4, w * 0.6, h * 0.24, w * 0.3); f.addColorStop(0, '#f0b27a'), f.addColorStop(1, '#10131a'), (g.fillStyle = f), g.fillRect(0, 0, w, h * 0.55), print(g, 12, h * 0.62, w * 0.8, 3, 17, '#e58a2a', 4, 10), (g.fillStyle = '#1f6fc0'), g.fillRect(0, h * 0.88, w, h * 0.12); };
const dream = (g, w, h) => { ground(g, w, h, '#1b1c1f'), says(g, 'Dream', w / 2, h * 0.42, w * 0.7, 'brush', h * 0.62, '#f1ede4'), (g.fillStyle = '#d9642e'), g.beginPath(), g.arc(w * 0.47, h * 0.4, h * 0.11, 0, 7), g.fill(), says(g, 'Coffee, Snack', w * 0.55, h * 0.84, w * 0.6, 'thin', h * 0.2, '#cfcac0'); };
const trips = (g, w, h) => { ground(g, w, h, '#3f8fcf'), says(g, 'ΕΚΔΡΟΜΕΣ', w * 0.28, h * 0.3, w * 0.5, 'plain', h * 0.24, '#e9f1f7'), says(g, 'X', w * 0.62, h * 0.3, 60, 'brush', h * 0.6, '#c9303c'), print(g, w * 0.72, h * 0.22, w * 0.24, 1, 1, '#e9f1f7', 12, h * 0.15), print(g, w * 0.08, h * 0.62, w * 0.86, 1, 1, '#ffffff', 21, h * 0.22); };
const flag = (g, w, h) => { ground(g, w, h, '#e0559a'), says(g, 'P', w / 2, h * 0.09, 40, 'didot', 30, '#fff'), print(g, w * 0.2, h * 0.16, w * 0.7, 1, 1, '#fff', 3, 8), (g.fillStyle = '#f4eee6'), g.beginPath(), g.ellipse(w * 0.5, h * 0.52, w * 0.36, h * 0.07, 0, 0, Math.PI), g.fill(), g.fillRect(w * 0.14, h * 0.45, w * 0.72, h * 0.07), (g.fillStyle = '#7b4324'), g.beginPath(), g.ellipse(w * 0.5, h * 0.45, w * 0.33, h * 0.025, 0, 0, 7), g.fill(), (g.strokeStyle = '#f7b6d2'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.1, h * 0.7), g.bezierCurveTo(w, h * 0.72, 0, h * 0.86, w * 0.9, h * 0.9), g.stroke(); };
const blue = {
  name: 'alexandras-koumanoudi opap', at: AT, seed: 18029, levels: 6, gf: B1, fh: BF, back: 0, first: 2, paint: SANDY, slab: [0.22, 0xd9cfc0], flats: { rail: 'bars', iron: 0xd6d2c8, cloth: false },
  street: [['clear', 'S', 14.1, 9.5, 2, 'tree'], ['clear', 'S', 23.6, 9.2, 2, 'tree'], ...[-6, 2, 10, 18, 26, 34, 42].map((u) => ['clear', 'S', u, 21.5, 5, 'tree']),
    ['mulberry', 'S', 5, 3.6, 0.65], ['mulberry', 'S', 9.3, 4.4, 0.8], ['mulberry', 'S', 15.6, 4, 0.75], ['mulberry', 'S', 22.6, 4.4, 0.7], ['mulberry', 'W', 15, 2, 0.7],
    ['bush', 'S', -4, 21.5, 0.8], ...Array.from({ length: 53 }, (_, k) => ['thicket', 'S', -2.6 + 0.8 * k, 21.5, 0.19]), ['bush', 'S', 40.5, 21.5, 0.8]],
  ring: [[28.5, -9.2, 1], [7.1, -14.8, 1], [11.8, -34.9, 0], [22.4, -32.5, 2], [21.8, -30.1, 2], [33.4, -27.5, 0]],
  frames: { S: { wall: 0 }, W: { wall: 1 } },
  storeys: { 0: [[5, 'blind'], [11.9, 'flats', { deep: 1.2 }], [15.3, 'blind'], [22.12, 'flats', { deep: 1.2 }]], 1: [[9, 'flats', { deep: 1.3 }], [12.8, 'blind'], [18.4, 'flats', { deep: 1.2 }], [20.64, 'blind']] },
  plain: [['S', 0, 8.6, -0.8, B1, 0, 0xc7cacb], ['S', 8.6, null, -0.8, B1, 0, 0xd8cbb7], ['W', 0, 11.4, -0.8, B1, 0, 0xc4ae98], ['W', 11.4, null, -0.8, B1, 0, 0xb4b8ba]],
  panes: [['S', 1.2, 5, 0.1, 3.3, 0.04, BIG, OFFICE, 1], ['S', 5.5, 8.2, 0.4, 3.3, 0.04, BIG, OFFICE], ['S', 9, 10.8, 0.3, 3, 0.04, DOOR], ['S', 14.7, 17, 0, 2.8, 0.04, BIG, CAFE], ['W', 12, 15.4, 0.7, 3.2, 0.04, BIG, OFFICE], ['W', 17.2, 20, 0.1, 3.2, 0.04, SHOP, OFFICE]],
  boxes: [
    ['S', 0.25, 0.95, -0.5, 4.2, 0.05, 0.75, 0x2340a0], ['S', 0, 21.9, B1 - 0.28, B1 + 0.05, 0, 1.4, 0xd9cfc0],
    ...each(5, B1, BF, (y) => [['S', 1.35, 4.45, y + 0.1, y + BF - 0.12, 0, 0.05, PALE], ['S', 12.3, 14.9, y + 0.1, y + BF - 0.12, 0, 0.05, PALE], ['W', 10, 12.4, y + 0.1, y + BF - 0.12, 0, 0.05, PALE]]),
    ['S', 8.45, 8.75, -0.6, 4.4, 0, 0.2, 0xb89c78], ['S', 11, 11.4, -0.6, 4.4, 0, 0.2, 0xb89c78], ['S', 8.6, 11.2, 3.1, 3.3, 0, 0.5, 0xe6ddcc], ['S', 8.9, 10.9, 0, 0.3, 0, 0.8, 0xd9d2c4], ['S', 11.5, 14.3, 2.75, 3.05, 0, 0.25, 0xeae5da], ['S', 14.35, 14.65, -0.6, 4.6, 0, 0.14, 0xe9e6df], ['S', 17.05, 17.35, -0.6, 4.6, 0, 0.14, 0xe9e6df], ['S', 20.8, 21.1, -0.6, 4.6, 0, 0.14, 0xc9bca8],
    ['W', 11.4, 20.7, 3.4, 4.25, 0, 0.35, 0x1f7fc4], ['W', 11.4, 11.9, -0.6, 3.4, 0, 0.1, 0x9a9ea0], ['W', 15.5, 17.1, -0.6, 3.4, 0, 0.14, 0x9a9ea0],
    ['S', 20.35, 21.25, 0.2, 3.5, 2.1, 2.14, 0xe0559a], ['S', 20.75, 20.83, 0, 0.3, 2.08, 2.16, 0x55585a], ['S', 15, 15.9, 0, 0.95, 1.3, 1.7, 0x8b8f94],
  ],
  rails: [...[[1, 4.5], [7, 13], [15, 21.5]].map(([a, z]) => ['S', a, z, -0.1, 0.95, 9.4, 'bars', 0x34423d]), ['S', 0, 21.9, B1 + 0.05, 1, 1.36, 'bars', 0xe6e3da], ['S', 0, 22, 20.72, 0.75, 1.1, 'bars', 0xd9d4c8], ['W', 1.4, 3.6, 1.55, 0.9, 0.2, 'bars', 0xe6e3da], ['W', 5.4, 7.6, 1.55, 0.9, 0.2, 'bars', 0xe6e3da]],
  sweeps: [{ path: [['W', 0], ['W'], ['S', null]], col: 0xcfc4b2, profile: [[0, 20.38], [1.15, 20.42], [1.15, 20.68], [0, 20.72]] }],
  hedges: [['S', 11.6, 14, 2.6, 1], ['S', 8.2, 9, 2.6, 0.8], ['S', 17.6, 20, 2, 0.7]],
  cloths: [['S', 0.45, 8.7, 4.55, 1.5, 0.5, BLUE], ['S', 14.6, 17.1, 3.05, 0.8, 0.4, 0x8c5a48],
    ['S', 1.2, 4.6, B1 + 2.75, 1, 0.8, BLUE], ['S', 8.4, 15.2, B1 + 2.75, 1, 0.8, BLUE], ['S', 5.2, 11.7, B1 + 3 * BF + 2.7, 1.3, 1, BLUE], ['S', 15.5, 21.8, B1 + 3 * BF + 2.7, 1.3, 1, BLUE], ['S', 5.2, 11.7, B1 + 4 * BF + 2.7, 1.2, 0.4, 0xd9d4c4], ['W', 13, 18.2, B1 + 2.7, 1.2, 0.7, BLUE], ['W', 13, 18.2, B1 + 3 * BF + 2.7, 1.2, 0.6, 0x2a6fa4]], sun: true,
  boards: [['S', 0.45, 8.7, 2.45, 3.86, 1.54, 'opap', 0.25], ['W', 11.42, 20.68, 3.42, 4.23, 0.37, 'band', 0.5], ['S', 5.7, 8.1, 0.5, 2.4, 0.06, 'poster', 0.4], ['S', 11.6, 14.2, 0, 2.7, 0.05, 'mesh'], ['S', 14.75, 16.95, 3.25, 3.95, 0.05, 'dream', 0.5], ['S', 17.4, 20.75, 2.8, 4.3, 0.05, 'trips', 0.3], ['S', 17.4, 20.75, 0, 2.75, 0.05, 'mesh2', 0.1], ['S', 20.35, 21.25, 0.2, 3.5, 2.16, 'flag'],
    ['W', 1.5, 3.5, 1.5, 3.9, 0.05, 'blinds'], ['W', 5.5, 7.5, 1.5, 3.9, 0.05, 'blinds'], ['W', 9, 10.4, 0, 2.7, 0.05, 'steel'],
    ...each(5, B1, BF, (y, k) => [['S', 1.9, 3.9, y + 0.95, y + 2.6, 0.07, ['down', 'half', 'half', 'open', 'down'][k], k === 3 ? 0.5 : 0], ['S', 12.7, 14.5, y + 0.95, y + 2.6, 0.07, ['down', 'open', 'half', 'down', 'half'][k], k === 1 ? 0.5 : 0], ['W', 10.4, 12, y + 0.95, y + 2.6, 0.07, ['half', 'down', 'open', 'half', 'down'][k]]])],
  pictures: { opap: [660, 113, opap(0.38, true)], band: [640, 56, band], poster: [190, 150, poster], mesh: [200, 200, mesh(4)], mesh2: [230, 190, mesh(29)], dream: [240, 76, dream], trips: [360, 160, trips], flag: [92, 330, flag], blinds: [130, 156, roller('#7c6a5a', 6)], steel: [100, 190, roller('#9a968c')],
    down: [100, 84, sash('#d9d6cc', '#dedbd2', 1)], half: [100, 84, sash('#d9d6cc', '#dedbd2', 0.45)], open: [100, 84, sash('#d9d6cc', '#dedbd2', 0.08)] },
  glows: [['S', 4.5, 2, 3.6, 1.6, 2, 2.4], ['S', 15.8, 1.3, 2.8, 2.6, 2, 1.2], ['W', 16.5, 1.3, 3.4, 1.6, 2, 2.4]],
};

/* The yellow block with green awnings: cars and telephones */
const YELLOW = 0xeadc9c, GREEN = 0x23805f, C1 = 4.6;
const vw = (g, x, y, r, col) => { (g.strokeStyle = col), (g.lineWidth = r * 0.13), g.beginPath(), g.arc(x, y, r, 0, 7), g.stroke(), g.beginPath(), g.moveTo(x - r * 0.42, y - r * 0.82), g.lineTo(x - r * 0.08, y - r * 0.02), g.lineTo(x + r * 0.08, y - r * 0.02), g.lineTo(x + r * 0.42, y - r * 0.82), g.moveTo(x - r * 0.88, y - r * 0.3), g.lineTo(x - r * 0.4, y + r * 0.78), g.lineTo(x, y + r * 0.1), g.lineTo(x + r * 0.4, y + r * 0.78), g.lineTo(x + r * 0.88, y - r * 0.3), g.stroke(); };
const cars = (g, w, h) => { ground(g, w, h, '#8d8f8e'), (g.fillStyle = '#a3a5a3'), g.fillRect(4, 4, w - 8, h - 8), vw(g, w * 0.14, h * 0.45, h * 0.33, '#e8e8e4'), print(g, w * 0.3, h * 0.35, w * 0.26, 2, 24, '#dcdcd6', 7, 8), vw(g, w * 0.74, h * 0.36, h * 0.2, '#e8e8e4'), print(g, w * 0.64, h * 0.66, w * 0.22, 2, 11, '#dcdcd6', 9, 4); };
const phones = (g, w, h) => { ground(g, w, h, '#d3202b'); const x = h * 1.2, y = h * 0.52, r = h * 0.33; (g.fillStyle = '#fff'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.fillStyle = '#d3202b'), g.beginPath(), g.arc(x, y + r * 0.12, r * 0.5, 0, 7), g.fill(), g.beginPath(), g.moveTo(x - r * 0.5, y + r * 0.1), g.quadraticCurveTo(x - r * 0.4, y - r * 0.8, x + r * 0.45, y - r * 0.95), g.quadraticCurveTo(x, y - r * 0.6, x + r * 0.1, y - r * 0.3), g.fill(), says(g, 'vodafone', h * 3.35, h * 0.53, h * 3.2, 'soft', h * 0.62, '#fff'); };
const yellow = {
  name: 'alexandras-koumanoudi yellow', at: AT, seed: 18041, levels: 7, gf: C1, fh: 3, back: 1, first: 1, paint: YELLOW, slab: [0.25, 0xefebe0], flats: { rail: 'bars', iron: 0xe0ddd2, cloth: false },
  ring: [[52.5, -2.9, 1], [28.5, -9.2, 0], [34, -29.6, 2], [41.2, -27.7, 2], [42.7, -36.5, 0], [59.4, -32, 1]],
  frames: { S: { wall: 0 }, E: { wall: 5 } },
  storeys: { 0: [[1.4, 'blind'], [7.4, 'flats'], [10, 'blind'], [16.9, 'flats', { deep: 1.4 }], [19.4, 'blind'], [24.81, 'flats']], 5: [[5.4, 'flats'], [8.6, 'blind'], [16, 'flats'], [19, 'blind'], [27, 'flats'], [29.91, 'blind']] },
  plain: [['S', 0, null, -0.8, C1, 0, 0xc9c6bd], ['E', 0, null, -0.8, C1, 0, 0xd8cfae]],
  panes: [['E', 9.2, 11, 0, 2.7, 0.04, DOOR]],
  boxes: [['S', -0.3, 25.1, 4.1, 4.42, 0, 1.7, 0xf0eee8], ['S', 10.1, 24.3, 2.95, 4.08, 0, 0.3, 0xd3202b], ['S', 24.3, 24.8, -0.6, 4.1, 0, 0.1, 0xe3e0d8], ...[[4.95, 5.3], [9.55, 10.15], [13.3, 13.7], [16.75, 17.15], [20.3, 20.7]].map(([a, z]) => ['S', a, z, -0.6, 2.95, 0, 0.14, 0xd9d8d3]), ['S', 10.1, 24.3, -0.6, 0.35, 0, 0.9, 0xcfccc3],
    ['S', 11.2, 11.95, C1 + 0.15, C1 + 0.9, 1.45, 1.6, 0xe9e7e0], ['S', 18.2, 19, C1 + 0.1, C1 + 1.3, 0.05, 0.4, 0xdedcd4]],
  cloths: [['S', 10.3, 17, 4.08, 1.5, 0.3, 0xc8303a, 0.4], ['S', 17.3, 24.2, 4.08, 1.5, 0.3, 0xc8303a, 0.4], ['S', 0, 9.6, 4.08, 1.6, 0.22, 0xe6e2d8, 0.2],
    ...[[1.6, 7.2, 1], [1.6, 7.2, 3], [10.2, 16.7, 2], [10.2, 16.7, 3], [10.2, 13.6, 1], [19.6, 24.7, 1], [19.6, 24.7, 4], [19.6, 22.6, 3], [1.6, 7.2, 4]].map(([a, z, k]) => ['S', a, z, C1 + 3 * k + 2.7, k === 2 || (k === 3 && a > 9) ? 1.6 : 1.4, k > 1 && k < 4 && a > 9 ? 1.5 : 1, GREEN]), ['E', 0.2, 5.2, C1 + 5.7, 1.2, 1, GREEN], ['E', 9, 15.8, C1 + 8.7, 1.2, 1, GREEN], ['S', 0.5, 9, 24.9, 2.2, 0.3, 0xc9925c, -2.2], ['S', 10, 23, 24.9, 2.2, 0.3, 0xc9925c, -2.2]], sun: true,
  rails: [['S', 0, 24.8, 22.65, 0.9, 0.06, 'bars', 0xe6e3da], ['E', 0, 29.9, 22.65, 0.9, 0.06, 'bars', 0xe6e3da], ['S', 10.2, 13.4, 0.35, 0.85, 0.86, 'bars', 0xb9bab6]],
  boards: [['S', 0.1, 4.9, 3, 4.05, 0.06, 'cars', 0.15], ['S', 5.3, 9.6, 3, 4.05, 0.06, 'dealer', 0.15], ['S', 10.12, 24.28, 2.97, 4.06, 0.32, 'phones', 0.6],
    ['S', 0.3, 4.8, -0.1, 2.95, 0.05, 'steel'], ['S', 5.5, 9.4, -0.1, 2.95, 0.05, 'steel'], ...[[10.3, 13.2], [13.8, 16.7], [17.2, 20.2], [20.8, 24.2]].map(([a, z]) => ['S', a, z, 0.3, 2.93, 0.05, 'steel2']), ['E', 1, 4.4, 0, 2.8, 0.05, 'steel2'], ['E', 5.2, 8.4, 0, 2.8, 0.05, 'steel'], ['E', 20, 23.5, 0, 2.6, 0.05, 'steel'],
    ...each(5, C1, 3, (y, k) => [['S', 7.85, 9.6], ['S', 17.25, 19], ['E', 6.1, 7.9], ['E', 16.6, 18.4]].map(([f, a, z], n) => [f, a, z, y + 0.9, y + 2.5, 0.04, (n + k) % 3 ? 'terra' : 'open', (n + 2 * k) % 5 ? 0 : 0.5]))],
  pictures: { cars: [440, 96, cars], dealer: [400, 98, (g, w, h) => (ground(g, w, h, '#e4e2da'), blurred(g, w / 2, h / 2, w * 0.8, h * 0.3, 12, '#33353a', 15))], phones: [700, 54, phones], steel: [190, 130, roller('#c3c4c1')], steel2: [150, 120, roller('#aaaaa6')], terra: [96, 88, sash('#e9e4d2', '#a9614a', 0.95)], open: [96, 88, sash('#e9e4d2', '#a9614a', 0.3)] },
  glows: [['S', 17, 1.5, 4.5, 2.4, 0.7, 0.7]],
};

/** The pictures lie side by side on one sheet: what is drawn over the edge of one would show on the next. */
const cut = (p) => ({ ...p, pictures: Object.fromEntries(Object.entries(p.pictures).map(([k, [w, h, draw]]) => [k, [w, h, (g) => { g.save(), g.beginPath(), g.rect(0, 0, w, h), g.clip(), draw(g, w, h), g.restore(); }]])) });

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '21_20': { 18035: cut(block), 18029: cut(blue), 18041: cut(yellow) } };
