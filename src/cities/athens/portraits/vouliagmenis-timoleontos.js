// Βουλιαγμένης with Τιμολέοντος and Βούρβαχη. Mapillary 552734463298377, 1244930079576142, 536664808211534, 741849677084444, 121800817113270, 1732131077137066 (July 2022), 275713544637835, 503305617998498, 717366326283858 (February 2022).
// Both drives lie some 2 to 3 m beside the map along the avenue; the fronts here are set back on to the map's walls.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-161, 1124];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, x, y, w, h, col, seed, rows = 1) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = Math.max(2, h * 0.05)), (g.lineJoin = 'round');
  for (let q = 0; q < rows; q++) { const b = h / rows, n = 7; g.beginPath(), g.moveTo(x, y + b * (q + 0.5)); for (let k = 0; k < n; k++) g.bezierCurveTo(x + (w * (k + r())) / n, y + b * (q + r()), x + (w * (k + r())) / n, y + b * (q + r()), x + (w * (k + 1)) / n, y + b * (q + 0.2 + 0.6 * r())); g.stroke(); }
};
const sky = (g, x, y, w, h, top, low, land) => { const f = g.createLinearGradient(0, y, 0, y + h); f.addColorStop(0, top), f.addColorStop(1, low), (g.fillStyle = f), g.fillRect(x, y, w, h), (g.fillStyle = land), g.beginPath(), g.moveTo(x, y + h * 0.62), g.lineTo(x + w * 0.4, y + h * 0.5), g.lineTo(x + w, y + h * 0.68), g.lineTo(x + w, y + h), g.lineTo(x, y + h), g.fill(); };
const bike = (g, x, y, r, col) => {
  (g.strokeStyle = '#17181a'), (g.lineWidth = r * 0.34); for (const d of [-1.45, 1.45]) g.beginPath(), g.arc(x + d * r, y, r * 0.8, 0, 7), g.stroke();
  (g.fillStyle = col), g.beginPath(), g.moveTo(x - 2 * r, y - 1.5 * r), g.lineTo(x - 0.2 * r, y - 1.3 * r), g.lineTo(x + 0.7 * r, y - 1.9 * r), g.lineTo(x + 1.3 * r, y - 1.1 * r), g.lineTo(x + 0.5 * r, y), g.lineTo(x - 0.7 * r, y), g.fill();
  (g.lineWidth = r * 0.16), g.beginPath(), g.moveTo(x + 1.45 * r, y), g.lineTo(x + 0.8 * r, y - 2.4 * r), g.lineTo(x + 0.3 * r, y - 2.5 * r), g.stroke();
};
const poster = (top, low, land, col) => (g, w, h) => { sky(g, 0, 0, w, h, top, low, land), bike(g, w * 0.52, h * 0.74, h * 0.15, col); };
const tyres = (g, w, h) => { ground(g, w, h, '#24466f'), says(g, 'MICHELIN', w * 0.32, h * 0.12, w * 0.5, 'plain', h * 0.12, '#f2f2ee'); for (let k = 0; k < 4; k++) (g.strokeStyle = '#131416'), (g.lineWidth = h * 0.13), g.beginPath(), g.ellipse(w * (0.16 + 0.23 * k), h * 0.62, h * 0.17, h * 0.25, 0, 0, 7), g.stroke(), (g.strokeStyle = '#7d858c'), (g.lineWidth = 2), g.stroke(); };
const inside = (g, x, y, w, h, seed) => { const r = dice(seed), f = g.createLinearGradient(0, y, 0, y + h); f.addColorStop(0, '#30363a'), f.addColorStop(1, '#14171a'), (g.fillStyle = f), g.fillRect(x, y, w, h); for (let k = 0; k < 16; k++) (g.fillStyle = ['#c7a21f', '#8d2025', '#5a6a72', '#20272c'][k % 4]), g.fillRect(x + w * 0.92 * r(), y + h * (0.45 + 0.4 * r()), w * 0.05, h * 0.13); };
function south(g, w, h) { // 5.9 m by 3.75
  ground(g, w, h, '#a51d27'); const Y = (y) => h - (y / 3.75) * h;
  (g.fillStyle = '#eceae4'), g.fillRect(0, Y(3.7), w * 0.46, h * 0.16), says(g, 'BRIDGESTONE', w * 0.24, Y(3.4), w * 0.4, 'plain', h * 0.095, '#17181a', 800), says(g, 'BATTLAX', w * 0.73, Y(3.4), w * 0.46, 'plain', h * 0.13, '#f6f2ec', 800);
  inside(g, w * 0.03, Y(3), w * 0.94, h * 0.56, 5), (g.fillStyle = '#6f767a'), g.fillRect(w * 0.03, Y(3), w * 0.94, h * 0.14), (g.fillStyle = '#e3c51c'), g.fillRect(w * 0.7, Y(2.62), w * 0.23, h * 0.075), says(g, 'DUNLOP', w * 0.815, Y(2.48), w * 0.2, 'plain', h * 0.055, '#17181a', 800);
  bike(g, w * 0.4, Y(1.25), h * 0.08, '#8f2a25'), (g.fillStyle = '#cfccc4'), g.fillRect(0, Y(0.85), w, h), scrawl(g, w * 0.08, Y(0.75), w * 0.3, h * 0.15, '#8b8a86', 9);
}
const redshop = (n, seed) => (g, w, h) => { ground(g, w, h, '#b01e28'); for (let k = 0; k < n; k++) inside(g, (w * k) / n + 6, h * 0.14, w / n - 12, h * 0.82, seed + k); };
function tyreshop(g, w, h) { ground(g, w, h, '#e9e6dc'), (g.fillStyle = '#1d1e20'), g.fillRect(0, h * 0.72, w, h * 0.28); says(g, 'www.TYRE SHOP.gr', w / 2, h * 0.38, w * 0.92, 'plain', h * 0.5, '#c11d22', 800), says(g, 'ΕΛΑΣΤΙΚΑ ΜΟΤΟ - ΑΚΤΙΝΟΛΟΓΗΣΕΙΣ ΤΡΟΧΩΝ', w / 2, h * 0.865, w * 0.94, 'plain', h * 0.17, '#eceae4'); }

const WHITE = 0xd6d4cc, FRAME = 0xe2e0d9;
const up = [0, 1, 2].map((k) => 6.1 + 3.15 * k);
const moto = {
  name: 'vouliagmenis-timoleontos moto', at: AT, seed: 21545, levels: 4, gf: 6, fh: 3.15, back: 0, first: 1, paint: WHITE, slab: [0.2, WHITE],
  ring: [[-24.8, -18.1, 2], [-17.9, -14.7, 2], [-16.1, -18.4, 0], [-11.6, -17, 1], [-11.9, -9, 1], [-15.6, -8.9, 1], [-15.9, -4.9, 1], [-23.1, -4.9, 1], [-30, -11.5, 0]],
  frames: { V: { wall: 3 }, G: { wall: 4 }, E: { wall: 5 }, S: { wall: 6 }, W: { wall: 7 }, A: { wall: 3, from: [0, -3.68], to: [8, -3.68] }, end: { wall: 3, from: [8, -3.68], to: [8, 0] } },
  storeys: { 3: [[7.99, 'blind']], 4: [[3.66, 'blind']], 5: [[4.02, 'blind']], 6: [[7.18, 'blind']], 7: [[9.48, 'blind']] },
  worn: { G: 0.35, E: 0.35 },
  plain: [['E', 0, null, -0.8, 6, 0, WHITE], ['S', 0, null, -0.8, 6, 0, WHITE], ['W', 0, null, -0.8, 6, 0, WHITE], ['A', 0, null, -0.8, 6, 0, 0x8f8d86], ['end', 0, null, -0.8, 6, 0, WHITE]],
  panes: [...up.flatMap((y, k) => [['S', 0.65, 6.6, y + 0.35, y + 2.75, 0.04, BIG, OFFICE, 4, k + 1], ['V', 0.6, 7.4, y + 0.35, y + 2.75, 0.04, BIG, OFFICE, 5, k + 1], ['W', 0.6, 8.9, y + 0.35, y + 2.75, 0.04, BIG, OFFICE, 7, k + 1]]), ['A', 0.3, 7.7, 4.75, 5.7, 0.05, BIG, OFFICE, 4], ['W', 6.6, 8.4, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ['V', 0, 0.65, -0.8, 6, -0.65, 0, FRAME], ['V', 7.35, 7.98, -0.8, 6, -0.6, -0.02, FRAME], ['V', 0, 7.99, 5.75, 6.35, 0, 0.3, FRAME], ['S', 0, 7.18, 5.75, 6.35, 0, 0.45, FRAME], ['W', 0, 9.48, 5.76, 6.34, 0, 0.3, FRAME],
    ...['S', 'V', 'W'].flatMap((f) => { const [a, z, n] = { S: [0.65, 6.6, 4], V: [0.6, 7.4, 5], W: [0.6, 8.9, 7] }[f]; return [[f, a - 0.45, a - 0.02, 6.35, 15.9, 0, 0.3, FRAME], [f, z + 0.02, z + 0.45, 6.35, 15.9, 0, 0.3, FRAME], [f, a - 0.45, z + 0.45, 15.3, 15.95, 0, 0.32, FRAME], ...Array.from({ length: n + 1 }, (_, k) => [f, a + ((z - a) * k) / n - 0.06, a + ((z - a) * k) / n + 0.06, 6.35, 15.3, 0.04, 0.22, 0x33383d])]; }),
    ['E', 0, 4, 3, 3.35, 0, 0.18, 0xb01e28], ['W', 4.5, 4.9, -0.8, 5.75, 0, 0.14, FRAME], ['W', 8.95, 9.45, -0.8, 5.75, 0, 0.14, FRAME],
  ],
  floors: [['V', [[0, 0], [8, 0], [8, -3.72], [0, -3.72]], 5.98, false, 0x9a978f]],
  boards: [['S', 0.65, 6.55, 0, 3.75, 0.06, 'south', 0.2], ['S', 0.65, 3.55, 3.95, 5.65, 0.06, 'dusk', 0.05], ['S', 3.65, 6.55, 3.95, 5.65, 0.06, 'desert', 0.05], ['E', 0.25, 3.8, 0, 3, 0.06, 'shopE', 0.25], ['E', 0.4, 3.6, 3.95, 5.65, 0.06, 'tyres', 0.05],
    ['A', 0.2, 7.2, 0, 3.4, 0.07, 'shopA', 0.3], ['A', 0.9, 6.9, 3.45, 4.7, 0.12, 'name', 0.6], ['W', 5.2, 8.8, 3.95, 5.65, 0.06, 'dusk', 0.05], ['W', 0.5, 4.2, 3.95, 5.65, 0.06, 'desert', 0.05], ['W', 0.5, 4.2, 0.7, 3.5, 0.06, 'pale']],
  pictures: { south: [640, 407, south], dusk: [300, 176, poster('#3f5a63', '#8d9a93', '#3c4238', '#2b3a4d')], desert: [300, 176, poster('#3f8fc4', '#a8cfdf', '#b8925f', '#4a5a6e')], shopE: [330, 279, redshop(2, 21)], tyres: [320, 170, tyres], shopA: [560, 272, redshop(4, 31)], name: [600, 125, tyreshop], pale: [280, 212, (g, w, h) => { ground(g, w, h, '#c3cbbd'), sky(g, 6, 6, w - 12, h - 12, '#cdd3cb', '#dcdccf', '#9fb08c'), bike(g, w * 0.5, h * 0.72, h * 0.14, '#7e8d8a'); }] },
  glows: [['A', 3.6, 1.4, 3.4, 3.4, 2.4, 1.4], ['S', 3.6, 1.4, 3, 2.8, 2, 1.2]],
  street: [['clear', 'S', 1, 2.2, 1.5, 'tree'], ['clear', 'S', 5.7, 3.6, 1.5, 'tree'], ['clear', 'S', 6, 11.3, 1.5, 'tree'], ['clear', 'S', -3.8, 8.3, 1.5, 'tree'], ['clear', 'W', 4.8, 1.2, 1.5, 'tree'],
    ['mulberry', 'V', 8.3, 2.3, 0.6], ['bollard', 'V', 1.4, 2.7], ['bollard', 'V', 3.6, 2.7], ['bollard', 'V', 5.8, 2.7], ['scooter', 'V', 1.6, 1.2, 60], ['scooter', 'V', 4.4, 1.1, 70], ['bollard', 'S', 5, 3.4], ['bollard', 'S', 6.6, 3.4], ['basket', 'E', 1.2, 2]],
};

function curtain(g, w, h) {
  const r = dice(77), n = 12, m = 9; ground(g, w, h, '#1b2940');
  for (let k = 0; k < n; k++) for (let q = 0; q < m; q++) { const x = (w * k) / n, y = (h * q) / m, f = g.createLinearGradient(x, y, x + w / n, y + h / m), b = 42 + 30 * r() + 3 * (m - q); f.addColorStop(0, `rgb(${b * 0.55},${b * 0.85},${b * 1.4})`), f.addColorStop(1, `rgb(${b * 0.35},${b * 0.55},${b})`), (g.fillStyle = f), g.fillRect(x + 2, y + 2, w / n - 4, h / m - 4); }
}
/** The neighbour: a wall of blue glass over a white strip and a shop with blue shutters. */
const glass = {
  name: 'vouliagmenis-timoleontos glass', at: AT, seed: 21544, levels: 4, gf: 6, fh: 3.15, back: 0, first: 1, paint: WHITE, slab: [0.2, WHITE],
  ring: [[-16.1, -18.4, 0], [-32.3, -28, 2], [-27.8, -34.2, 2], [-23.7, -31.9, 2], [-21.9, -36.2, 1], [-9.5, -29.7, 1], [-11.6, -17, 0]],
  frames: { V: { wall: 5 }, N: { wall: 4 } }, storeys: { 4: [[14, 'blind']], 5: [[12.87, 'blind']] },
  plain: [['V', 0, null, -0.8, 6, 0, WHITE], ['N', 0, null, -0.8, 6, 0, WHITE]],
  panes: [['V', 0.8, 12, 4.4, 5.5, 0.05, BIG, OFFICE, 8], ['V', 6.4, 8, 0, 2.7, 0.05, DOOR], ['V', 8.6, 12, 0.3, 3.1, 0.05, SHOP, OFFICE, 2]],
  boxes: [['V', 0, 0.45, -0.8, 15.9, 0, 0.3, FRAME], ['V', 12.42, 12.86, -0.8, 15.9, 0, 0.3, FRAME], ['V', 0.45, 12.42, 15.35, 15.9, 0, 0.3, FRAME], ['V', 0.45, 12.42, 5.7, 6.12, 0, 0.3, FRAME]],
  boards: [['V', 0.45, 12.42, 6.12, 15.35, 0.06, 'curtain'], ['V', 0.7, 5.8, 0, 3, 0.06, 'blue'], ['V', 0.7, 5.8, 3.2, 4.1, 0.08, 'mark', 0.2]],
  pictures: { curtain: [480, 370, curtain], blue: [300, 176, (g, w, h) => { ground(g, w, h, '#2b5479'), (g.fillStyle = '#1e3d5b'); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2.5); g.fillRect(w * 0.48, 0, w * 0.04, h); }], mark: [400, 70, (g, w, h) => { ground(g, w, h, '#d9d8d2'), scrawl(g, w * 0.2, h * 0.2, w * 0.6, h * 0.6, '#26384f', 12); }] },
};

const STONE = 0xa3958a, OCHRE = 0xb98f55;
const hatch = (g, w, h, col, seed) => { ground(g, w, h, col); const r = dice(seed); for (let k = 0; k < 60; k++) (g.fillStyle = r() > 0.5 ? 'rgba(60,50,45,.13)' : 'rgba(235,225,210,.13)'), g.fillRect(w * r(), h * r(), w * 0.2 * r(), h * 0.12 * r()); };
function hole(g, w, h) { hatch(g, w, h, '#8d7b70', 3), (g.fillStyle = '#7e2630'), g.fillRect(w * 0.08, h * 0.24, w * 0.84, h * 0.76), (g.fillStyle = '#191615'), g.fillRect(w * 0.2, h * 0.27, w * 0.66, h * 0.73), (g.fillStyle = '#cfc8ba'), g.fillRect(w * 0.08, h * 0.03, w * 0.84, h * 0.18), (g.fillStyle = '#2b2d2c'); for (const k of [0, 1, 2]) g.fillRect(w * (0.13 + 0.26 * k), h * 0.06, w * 0.21, h * 0.12); }
function whitedoor(g, w, h) { ground(g, w, h, '#dedbd2'); for (const x of [0.07, 0.54]) (g.fillStyle = '#20262a'), g.fillRect(w * x, h * 0.23, w * 0.39, h * 0.4), (g.fillStyle = '#c9cbc6'), g.fillRect(w * x, h * 0.67, w * 0.39, h * 0.28), scrawl(g, w * (x + 0.04), h * 0.7, w * 0.31, h * 0.22, '#1b1b1d', 40 + x * 100), (g.fillStyle = '#3e8a5c'), g.fillRect(w * (x + 0.05), h * 0.43, w * 0.2, h * 0.06); (g.fillStyle = '#3a3f40'); for (const k of [0, 1, 2]) g.fillRect(w * (0.07 + 0.3 * k), h * 0.03, w * 0.26, h * 0.13); }
function recess(g, w, h) { ground(g, w, h, '#231b1b'), (g.fillStyle = '#7b2e30'), g.fillRect(w * 0.12, h * 0.16, w * 0.5, h * 0.4), (g.fillStyle = '#b9643f'), g.fillRect(w * 0.06, h * 0.58, w * 0.88, h * 0.42), (g.fillStyle = '#8f4a31'), g.fillRect(w * 0.48, h * 0.6, 4, h * 0.4); }
function boarded(g, w, h) { ground(g, w, h, '#6f6a5f'), (g.fillStyle = '#8d8877'), g.fillRect(w * 0.06, h * 0.03, w * 0.88, h * 0.2), (g.fillStyle = '#24282a'), g.fillRect(w * 0.2, h * 0.08, w * 0.6, h * 0.1), (g.fillStyle = '#d9b992'), g.fillRect(w * 0.08, h * 0.26, w * 0.84, h * 0.74), scrawl(g, w * 0.14, h * 0.4, w * 0.7, h * 0.3, '#8b857d', 7, 2), scrawl(g, w * 0.16, h * 0.76, w * 0.7, h * 0.16, '#1c1a1c', 8); }
const tags = (col, seed, rows) => (g, w, h) => { hatch(g, w, h, '#a3958a', seed), scrawl(g, w * 0.08, h * 0.08, w * 0.84, h * 0.84, col, seed, rows); };
const box = (g, w, h) => { ground(g, w, h, '#d5d2c8'), scrawl(g, w * 0.08, h * 0.1, w * 0.84, h * 0.75, '#1b1b1d', 14, 3), (g.fillStyle = '#8f8b82'), g.fillRect(w * 0.49, 0, 3, h); };
const ruin = {
  name: 'vouliagmenis-timoleontos ruin', at: AT, seed: 16906, levels: 1, gf: 4.6, fh: 3, back: 0, first: 1, paint: STONE, slab: [0.1, STONE],
  ring: [[20, 4.4, 2], [14.2, 6.6, 1], [15.9, 11.4, 0], [9.5, 14.4, 1], [6.7, 3.8, 1], [17.6, -1.1, 1]],
  frames: { Y: { wall: 0 }, Z: { wall: 1 }, W: { wall: 3 }, N: { wall: 4 }, B: { wall: 5 } },
  storeys: { 0: [[6.2, 'blind']], 1: [[5.09, 'blind']], 3: [[10.96, 'blind']], 4: [[11.95, 'blind']], 5: [[6, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.6, 0.03, STONE, 0.6], ['N', 0, 5, -0.8, 5.5, 0.03, OCHRE, 0.3], ['N', 5, null, -0.8, 4.6, 0.03, STONE, 0.6], ['B', 0, null, -0.8, 5.5, 0.03, OCHRE, 0.3], ['Y', 0, null, -0.8, 5.5, 0.03, OCHRE, 0.3], ['Z', 0, null, -0.8, 5.5, 0.03, OCHRE, 0.3]],
  panes: [],
  boxes: [
    ['W', -0.05, 10.9, 4.3, 4.72, 0, 0.16, 0x8f8278], ['N', 5, 11.95, 4.31, 4.71, 0, 0.14, 0x8f8278], ['W', 8.6, 10.9, 4.72, 5.05, -0.4, 0.1, 0x9b8d80],
    ['W', 2.7, 4.6, -0.8, 0.12, 0, 0.45, 0xcfcac0], ['W', 8.7, 10.7, -0.8, 0.3, 0, 0.45, 0xd6d1c6], ['W', 6.55, 7.75, -0.4, 1.45, 0.12, 0.55, 0xd5d2c8],
    // the ochre house behind stands higher than the shops on the avenue and is seen over them
    ['N', 3, 8, 4.4, 8.1, -5.5, -1, 0xc9a044], ['N', 2.9, 8.1, 8.1, 8.28, -5.6, -0.9, 0x8a5a44],
    ['B', 3.1, 4.3, 1.1, 3.4, 0, 0.08, 0xd9d2c0],
  ],
  boards: [['W', 0.2, 1, 0, 3.3, 0.07, 'hole'], ['W', 1.05, 1.4, 0.4, 2.2, 0.07, 'tag1'], ['W', 1.5, 2.6, 0, 3.7, 0.07, 'hole'], ['W', 2.75, 4.45, 0.12, 3.7, 0.07, 'white'], ['W', 5.1, 6.35, 0, 3.2, 0.07, 'recess'], ['W', 8.9, 10.45, 0.3, 3.9, 0.07, 'boarded'], ['W', 6.57, 7.73, -0.1, 1.43, 0.57, 'box'], ['W', 7.8, 8.7, 1.6, 2.5, 0.07, 'tag2'],
    ['N', 7.4, 8.7, 0, 3, 0.07, 'recess'], ['N', 9.4, 11, 0.5, 2, 0.07, 'tag2'], ['B', 3.22, 4.18, 1.2, 3.28, 0.11, 'shutter'], ['B', 4.7, 5.8, 1, 1.9, 0.07, 'tag3']],
  pictures: { hole: [120, 370, hole], tag1: [50, 200, tags('#1f1f22', 5, 3)], white: [200, 420, whitedoor], recess: [140, 350, recess], boarded: [180, 420, boarded], box: [140, 185, box], tag2: [120, 110, tags('#4d6b7a', 6, 2)], tag3: [130, 100, (g, w, h) => { ground(g, w, h, '#b98f55'), scrawl(g, 6, 5, w * 0.7, h * 0.4, '#3a9a78', 15), scrawl(g, w * 0.3, h * 0.5, w * 0.65, h * 0.4, '#2b2622', 16); }], shutter: [110, 230, (g, w, h) => { ground(g, w, h, '#57382a'); (g.fillStyle = '#3d271d'), g.fillRect(w * 0.48, 0, w * 0.04, h); for (let y = 8; y < h; y += 16) g.fillRect(w * 0.07, y, w * 0.38, 2), g.fillRect(w * 0.55, y, w * 0.38, 2); }] },
  street: [['clear', 'W', 3.4, 12.8, 1.5, 'tree'], ['clear', 'W', 4.3, 1.2, 1.5, 'tree'], ['clear', 'W', -0.9, 16, 3, 'tree'], ['orange', 'W', 6.45, 0.9, 1.5], ['bush', 'W', 4.9, 0.4, 0.4], ['bush', 'W', 8.2, 0.4, 0.4], ['mulberry', 'Z', 3, 1.6, 0.8], ...[0.6, 2.5, 4.4, 6.3, 8.2, 10.1].map((u) => ['bollard', 'W', u, 1.75])],
};

const LIME = 0xe6e3da, YELLOW = 0xd9b768, TILE = 0xa8513a;
const barred = (g, w, h) => { ground(g, w, h, '#cda95e'), (g.fillStyle = '#1e1d1b'), g.fillRect(5, 5, w - 10, h - 10), (g.fillStyle = '#6b6350'); for (let k = 1; k < 6; k++) g.fillRect((w * k) / 6 - 2, 5, 4, h - 10); g.fillRect(5, h * 0.35, w - 10, 3), g.fillRect(5, h * 0.67, w - 10, 3); };
const slats = (col, dark) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = dark); for (let y = 6; y < h - 4; y += 7) g.fillRect(w * 0.06, y, w * 0.4, 3), g.fillRect(w * 0.54, y, w * 0.4, 3); g.fillRect(w * 0.49, 0, w * 0.02, h); };
const gate = (g, w, h) => { ground(g, w, h, '#c6a55c'), (g.fillStyle = '#1b211c'), g.fillRect(w * 0.03, h * 0.05, w * 0.5, h * 0.6), g.fillRect(w * 0.62, h * 0.03, w * 0.32, h * 0.97), (g.fillStyle = '#2f5a44'); for (let x = 0.05; x < 0.52; x += 0.035) g.fillRect(w * x, h * 0.05, 3, h * 0.6); (g.fillStyle = '#0f1210'); for (let x = 0.64; x < 0.94; x += 0.05) g.fillRect(w * x, h * 0.03, 4, h * 0.97); };
const lime = {
  name: 'vouliagmenis-timoleontos lime', at: AT, seed: 16905, levels: 2, gf: 3.6, fh: 3.3, back: 0, first: 1, paint: LIME, slab: [0.12, LIME],
  ring: [[22.7, 8.4, 1], [24.4, 12.3, 2], [19.9, 14.2, 1], [22.9, 21, 0], [12.6, 25.9, 1], [9.5, 14.4, 2]],
  frames: { B: { wall: 0 }, C: { wall: 1 }, D: { wall: 2 }, W: { wall: 4 }, P: { wall: 5 } },
  storeys: { 0: [[4.25, 'blind', { tint: YELLOW }]], 1: [[4.88, 'blind', { tint: YELLOW }]], 2: [[7.43, 'blind', { tint: YELLOW }]], 4: [[9.7, 'blind'], [11.91, 'blind', { tint: 0x8a6a55, worn: 0.6 }]] },
  plain: [['W', 0, 9.7, -0.8, 3.6, 0, LIME, 0.2], ['W', 9.7, null, -0.8, 3.6, 0, 0x8a6a55, 0.6], ['B', 0, null, -0.8, 3.6, 0, YELLOW, 0.25], ['C', 0, null, -0.8, 3.6, 0, YELLOW, 0.25], ['D', 0, null, -0.8, 3.6, 0, YELLOW, 0.4], ['P', 0, null, -0.8, 3.6, 0, LIME, 0.4]],
  panes: [['W', 1.3, 4.1, 0.1, 3, 0.05, BIG, SMALL, 2], ['W', 4.75, 8.5, 0.1, 3, 0.05, BIG, SMALL, 3], ['W', 4.4, 5.7, 3.75, 6.1, 0.05, WINDOW, 0, 1, 1], ['W', 7, 8.6, 3.75, 6.1, 0.05, WINDOW, 0, 1, 1]],
  boxes: [
    ['W', 4.15, 4.7, -0.8, 3.45, 0, 0.12, 0xefece4], ['W', 8.55, 9.1, -0.8, 3.45, 0, 0.12, 0xefece4], ['W', 1.2, 9.6, 3.45, 3.62, 0, 1, 0xdad6cb], ['W', 0.35, 1.05, 4.7, 5.25, 0, 0.32, 0xd6d6d0],
    ['W', -0.05, 11.9, 6.75, 6.95, 0, 0.5, TILE], ['W', 0, 11.88, 6.95, 7.95, -3, 0.03, TILE],
    ['B', 0, 4.25, 3.05, 3.3, 0, 0.09, 0xe2c47c], ['B', 1.3, 3, 4, 4.14, 0, 0.16, 0xe2c47c], ['B', 0, 4.25, 6.65, 6.95, 0, 0.14, 0xe2c47c],
  ],
  rails: [['W', 1.25, 9.55, 3.62, 0.95, 0.94, 'bars', 0xb9b2a4]],
  boards: [['W', 0, 11.88, 6.96, 7.94, 0.5, 'tiles', 0, 0.44], ['W', 1.7, 2.9, 3.75, 6.1, 0.05, 'brown'], ['W', 10.1, 11.5, 0, 2.7, 0.05, 'rust'], ['B', 1.55, 2.75, 4.16, 6, 0.06, 'orange'], ['B', 1.65, 2.6, 1.2, 2.15, 0.05, 'bars'], ['C', 1.2, 2.2, 0.9, 3, 0.05, 'orange'], ['D', 2.6, 7.2, 0, 2.6, 0.06, 'gate'], ['D', 0.5, 1.7, 0, 2.5, 0.06, 'rust']],
  pictures: { tiles: [560, 50, (g, w, h) => { ground(g, w, h, '#a8553c'); for (let x = 0; x < w; x += 10) (g.fillStyle = '#7c3a29'), g.fillRect(x, 0, 3, h), (g.fillStyle = '#c07052'), g.fillRect(x + 5, 0, 3, h); }], brown: [110, 215, slats('#6d5442', '#4b382c')], orange: [130, 200, slats('#94492a', '#64301d')], rust: [140, 260, slats('#4d3029', '#331f1b')], bars: [100, 100, barred], gate: [440, 250, gate] },
  street: [['thicket', 'D', 5, 0.5, 0.8], ['bollard', 'W', 0.8, 1.75], ['bollard', 'W', 3, 1.75], ['lamp', 'W', 1.1, 1.3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_31': { 21545: moto, 21544: glass, 16906: ruin, 16905: lime } };
