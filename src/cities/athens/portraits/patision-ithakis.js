// Πατησίων with Ιθάκης, measured on panoramas of June 2023 (Mapillary 167398489482405, 757449979402797, 201338029130408, 225710549929169, 2857632531084156, 3323148567998238, 765465908613683, 794554772109248)
// and of July 2022 (1778773219144187, 643225497234292, 184137377360098, 820681209098590, 626606058800025, 1430734534033590, 154892913852226) that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. The places that come with these photos are up to 4 m off: each front was found again from its own corner.
import { BAKERY, BIG, CAFE, CLOTHES, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-171, -2498];
const up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Windows in a wall without balconies: one bay of them on each storey. */
const bays = (f, us, n, gf, fh, half = 1.4) => us.flatMap((u) => up(n, (k) => [[f, u - half, u + half, gf + fh * k, gf + fh * (k + 1) - 0.02, 0.04, WINDOW, 0, 1, k + 1]]));
/** An awning over the balcony of storey k. */
const cloth = (f, a, z, k, gf, fh, col, out = 1.45, drop = 1) => [f, a, z, gf + fh * k - 0.3, out, drop, col];
/** The thin roof over the pavement that all four houses have, and the edge of their own roof. path: the fronts from left to right. */
const eaves = (path, gf, top, out, col) => [{ path, col, profile: [[0, gf - 0.3], [out, gf - 0.2], [out + 0.04, gf + 0.06], [0, gf + 0.1]] }, { path, col, profile: [[0, top - 0.15], [0.75, top - 0.06], [0.8, top + 0.24], [0, top + 0.3]] }];
const scrawl = (back, inks, seed, slats = 0) => (g, w, h) => {
  ground(g, w, h, back); const r = dice(seed); g.lineJoin = g.lineCap = 'round';
  for (let k = 0; k < 6; k++) { g.strokeStyle = inks[k % inks.length], g.lineWidth = 2 + 4 * r(); let x = w * (0.04 + 0.15 * k), y = h * (0.4 + 0.3 * r()); g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 5; q++) { const X = x + w * (0.12 * r() - 0.02), Y = h * (0.35 + 0.5 * r()); g.quadraticCurveTo(x + 10, Y, X, Y), (x = X); } g.stroke(); }
  if (slats) { (g.fillStyle = 'rgba(0,0,0,.28)'); for (let y = 0; y < h; y += slats) g.fillRect(0, y, w, 2); }
};
const roller = scrawl('#8b8984', ['rgba(40,42,44,.75)', 'rgba(150,60,60,.6)', 'rgba(40,42,44,.7)'], 41, 6);
const shine = (g, w, h) => { (g.fillStyle = 'rgba(255,255,255,.1)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.3, 0), g.lineTo(w * 0.42, 0), g.lineTo(w * 0.22, h), g.fill(); };
/** Dresses on dummies, or in a row on a rail. */
const dresses = (back, cols, rail) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, back[0]), f.addColorStop(1, back[1]), (g.fillStyle = f), g.fillRect(0, 0, w, h); const n = cols.length;
  if (rail) for (const y of [0.42, 0.7]) { (g.fillStyle = '#1b1c1e'), g.fillRect(w * 0.06, h * y, w * 0.88, 3); for (let k = 0; k < 26; k++) (g.fillStyle = cols[(k * 7 + (y > 0.5 ? 3 : 0)) % n]), g.fillRect(w * (0.08 + 0.033 * k), h * y + 3, w * 0.028, h * (0.17 + 0.05 * (k % 3))); }
  else cols.forEach((col, k) => { const x = (w * (k + 0.5)) / n, s = h * 0.17; (g.fillStyle = col), g.beginPath(), g.moveTo(x - s * 0.42, h * 0.34), g.lineTo(x + s * 0.42, h * 0.34), g.lineTo(x + s * 0.24, h * 0.52), g.lineTo(x + s * 0.6, h * 0.88), g.lineTo(x - s * 0.6, h * 0.88), g.lineTo(x - s * 0.24, h * 0.52), g.fill(), (g.fillStyle = '#d5d1c9'), g.fillRect(x - 2, h * 0.28, 4, h * 0.06); });
  shine(g, w, h);
};
const stripes = (n, a, b) => (g, w, h) => { for (let k = 0; k < n; k++) (g.fillStyle = k % 2 ? a : b), g.fillRect((w * k) / n, 0, w / n + 1, h); };

/* The hearing aids */
const SAND = 0xa89a89, NAVY = 0x18257a, CREAM = 0xcfc8b9, G1 = 5.3, F1 = 3.1;
const word = (g, x, y, wide, size, col) => { says(g, 'ευήκοον', x, y, wide, 'didot', size, col); };
const aids = (g, w, h) => { ground(g, w, h, '#cfc8b9'), word(g, w * 0.5, h * 0.4, w * 0.8, h * 0.6, '#3b4f86'), (g.fillStyle = '#3b4f86'), g.fillRect(w * 0.12, h * 0.67, w * 0.76, 2), says(g, 'ακουστικά βαρηκοΐας', w * 0.5, h * 0.84, w * 0.74, 'plain', h * 0.21, '#5a6684', 500); };
const band = (g, w, h) => { ground(g, w, h, '#18257a'), says(g, 'ευήκοον', w * 0.3, h * 0.48, w * 0.3, 'didot', h * 0.72, '#aebbdc'), says(g, 'ακουστικά βαρηκοΐας', w * 0.7, h * 0.52, w * 0.42, 'plain', h * 0.42, '#c9d2e6', 500); };
/** A window with a teal poster and the name on a white plate. */
const poster = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#5f7a80'), f.addColorStop(1, '#3a4a4d'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#1c6d74'), g.fillRect(w * 0.36, h * 0.04, w * 0.6, h * 0.92), (g.fillStyle = '#9fc3d6'), g.fillRect(w * 0.05, h * 0.1, w * 0.26, h * 0.8), (g.fillStyle = '#eef0ee'), g.fillRect(w * 0.34, h * 0.2, w * 0.62, h * 0.26), word(g, w * 0.65, h * 0.31, w * 0.56, h * 0.17, '#1d2f7c'), (g.fillStyle = '#46607f'), g.fillRect(w * 0.42, h * 0.74, w * 0.14, h * 0.18), g.fillRect(w * 0.66, h * 0.72, w * 0.16, h * 0.2), shine(g, w, h); };
const desk = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#aeb4b1'), f.addColorStop(1, '#6d7472'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#e8ebe8'), g.fillRect(w * 0.12, h * 0.16, w * 0.24, h * 0.4), (g.fillStyle = '#3f6ea8'), g.fillRect(w * 0.2, h * 0.24, w * 0.09, h * 0.12), (g.fillStyle = '#d8a15b'), g.fillRect(w * 0.44, h * 0.3, w * 0.16, h * 0.34), (g.fillStyle = '#3b4144'), g.fillRect(w * 0.66, h * 0.58, w * 0.26, h * 0.3), shine(g, w, h); };
const mobile = (g, w, h) => { ground(g, w, h, '#17140f'), says(g, 'Mobi Travel', w * 0.44, h * 0.36, w * 0.8, 'slab', h * 0.52, '#c39a3e'), (g.fillStyle = '#c39a3e'), g.fillRect(w * 0.06, h * 0.66, w * 0.74, 3); for (let k = 0; k < 7; k++) g.fillRect(w * (0.08 + 0.1 * k), h * 0.76, w * 0.05, h * 0.1); };
const violet = (g, w, h) => { ground(g, w, h, '#6c4274'), (g.fillStyle = '#4b2c55'), g.fillRect(w * 0.06, h * 0.1, w * 0.15, h * 0.22), g.fillRect(w * 0.06, h * 0.5, w * 0.15, h * 0.4), (g.fillStyle = '#b9b9bd'), g.fillRect(w * 0.3, h * 0.12, w * 0.64, h * 0.32), (g.strokeStyle = '#77787e'), (g.lineWidth = 2); for (let k = 0; k < 5; k++) g.beginPath(), g.ellipse(w * 0.55 + Math.cos(k * 1.26) * 9, h * 0.22 + Math.sin(k * 1.26) * 9, 7, 7, 0, 0, 7), g.stroke(); says(g, 'μεταξ', w * 0.55, h * 0.38, w * 0.3, 'plain', h * 0.08, '#56575d', 400), (g.fillStyle = '#1c1b1d'), g.fillRect(w * 0.6, h * 0.38, w * 0.36, h * 0.1), says(g, 'mk', w * 0.78, h * 0.43, w * 0.2, 'plain', h * 0.08, '#e9e7e4'), (g.fillStyle = '#8f8d92'), g.fillRect(w * 0.42, h * 0.52, w * 0.42, h * 0.48); };
const oval = (g, w, h) => { ground(g, w, h, '#77695f'), (g.fillStyle = '#2b2624'), g.beginPath(), g.ellipse(w * 0.5, h * 0.44, w * 0.2, h * 0.4, 0, 0, 7), g.fill(), (g.fillStyle = '#c9beb2'), g.beginPath(), g.ellipse(w * 0.49, h * 0.5, w * 0.06, h * 0.2, 0.3, 0, 7), g.fill(); };
const hearing = {
  name: 'patision-ithakis hearing', at: AT, seed: 21655, levels: 6, gf: G1, fh: F1, back: 0, first: 1, sun: true, paint: SAND, slab: [0.22, 0xb5aa9a], worn: 0.45,
  flats: { rail: 'bars', iron: 0xb9b8b1, cloth: false },
  ring: [[-31.4, -25.4, 2], [-25.7, -24.2, 2], [-23.9, -33.1, 0], [-10.2, -30.2, 1], [-15.4, -5.7, 1], [-34.7, -9.7, 0]],
  frames: { E: { wall: 3 }, S: { wall: 4 } },
  storeys: { 3: [[4.8, 'blind'], [20.2, 'flats', { deep: 1.35 }], [25.05, 'blind']], 4: [[15, 'flats', { deep: 1.35 }], [19.71, 'blind']] },
  plain: [['E', 0, 5.4, -0.8, G1, 0, 0x8d8a83], ['E', 5.4, null, -0.8, G1, 0, 0x5a534d], ['S', 0, 4.1, -0.8, G1, 0, 0x6c4274], ['S', 4.1, 8.2, -0.8, G1, 0, 0x2a2623], ['S', 8.2, null, -0.8, G1, 0, 0x8d8a83]],
  panes: [
    ...bays('E', [2.6, 22.7], 5, G1, F1), ...bays('S', [17.5], 5, G1, F1),
    ['E', 1.1, 5.2, 0.15, 3.5, 0.04, BIG, OFFICE, 2], ['E', 5.9, 9.6, 0.1, 3.1, 0.04, SHOP, CAFE], ['E', 10.5, 13.6, 0, 3.4, 0.04, DOOR], ['E', 14.3, 18.6, 0.4, 3.3, 0.04, BIG, CLOTHES], ['E', 19, 21.4, 0.4, 3.3, 0.04, BIG, SMALL], ['E', 22, 24.6, 0.2, 3.3, 0.04, BIG, CLOTHES],
    ['S', 4.8, 8, 0.2, 3.3, 0.04, SHOP, SMALL], ...[8.6, 11.9, 15.2].map((a) => ['S', a, a + 3, 0.3, 3.4, 0.04, BIG, OFFICE]),
  ],
  boxes: [
    ['E', 0, 1, -0.7, 4.9, 0, 0.1, NAVY], ['S', 18.35, 19.71, -0.7, 4.9, 0, 0.1, NAVY], ['E', 1, 5.4, 3.55, 4.2, 0, 0.08, NAVY], ['S', 11.7, 18.35, 3.45, 4.1, 0, 0.08, NAVY],
    ...[11.65, 14.95, 18.2].map((u) => ['S', u, u + 0.25, -0.6, 3.45, 0, 0.09, 0xa5a7a4]), ['S', 8.15, 8.55, -0.6, 4.9, 0, 0.1, 0x9d9a92], ['E', 5.4, 5.8, -0.6, 4.9, 0, 0.12, 0x3a3532], ['E', 9.7, 10.3, -0.6, 4.9, 0, 0.12, 0x9c9285], ['E', 13.7, 14.2, -0.6, 4.9, 0, 0.12, 0x9c9285], ['E', 18.65, 18.95, -0.6, 4.9, 0, 0.1, 0x54504a], ['E', 21.5, 21.9, -0.6, 4.9, 0, 0.12, 0xa79f93], ['E', 24.65, 25.05, -0.6, 4.9, 0, 0.12, 0xa79f93],
    ['E', 10.4, 10.55, 0, 3.6, 0, 0.1, 0x8a6f4c], ['E', 13.5, 13.65, 0, 3.6, 0, 0.1, 0x8a6f4c], ['E', 10.4, 13.65, 3.4, 3.6, 0, 0.1, 0x8a6f4c],
    // over the terrace
    ['E', 14.5, 20.6, 21.6, 22.8, -1.6, -1.5, 0x24406e], ['E', 4, 20.6, 22.8, 22.88, -1.6, -1.5, 0x9b9d9b], ...[4, 9.5, 14.4].map((u) => ['E', u, u + 0.08, 20.9, 22.8, -1.6, -1.5, 0x9b9d9b]),
  ],
  sweeps: eaves([['S', 0], ['S'], ['E', null]], G1, G1 + 5 * F1, 1, 0xb3aca0),
  rails: [['E', 0.4, 20.6, G1 + 5 * F1 + 0.25, 0.75, 0.55, 'bars', 0xb9b8b1], ['S', 4.5, 19.5, G1 + 5 * F1 + 0.25, 0.75, 0.55, 'bars', 0xb9b8b1]],
  cloths: [['E', 0.6, 5.4, 4.98, 1.9, 1.75, CREAM], ['E', 5.5, 9.8, 4.98, 1.7, 1.1, 0x77695f], ...[8.4, 11.8, 15.2].map((a) => ['S', a, a + 3.3, 4.98, 1.9, 1.35, CREAM]), cloth('S', 0.4, 5.6, 3, G1, F1, 0x9b8c7d, 1.8, 0.7), cloth('S', 0.4, 5.6, 5, G1, F1, 0x9b8c7d, 1.8, 0.2)],
  boards: [['E', 1.3, 4.7, 3.55, 4.5, 0, 'aids', 0.1, 'cloth'], ['E', 1.1, 5.3, 3.58, 4.17, 0.1, 'band', 0.4], ['S', 12.2, 18.2, 3.48, 4.07, 0.1, 'band', 0.4], ['E', 6.4, 8.9, 4.15, 4.9, 0, 'oval', 0, 'cloth'],
    ['S', 15.3, 18.18, 0.32, 3.38, 0.06, 'poster', 0.35], ['S', 11.95, 14.88, 0.32, 3.38, 0.06, 'desk', 0.35], ['S', 8.62, 11.58, 0.32, 3.38, 0.06, 'desk', 0.35], ['E', 3.2, 5.18, 0.17, 3.48, 0.06, 'desk', 0.35], ['S', 4.3, 8.1, 3.45, 4.7, 0.08, 'mobile', 0.3], ['S', 0.05, 4.05, 0, 4.8, 0.05, 'violet', 0.05]],
  pictures: { aids: [330, 100, aids], band: [460, 50, band], oval: [170, 62, oval], poster: [200, 212, poster], desk: [170, 180, desk], mobile: [300, 98, mobile], violet: [190, 228, violet] },
  street: [['mulberry', 'E', 14.1, 2.9, 1.3], ['mulberry', 'E', 21.9, 2.9, 1.3], ...[1.2, 9.4, 12, 16.6, 19, 24].map((u) => ['bollard', 'E', u, 3.2])],
  glows: [['S', 15, 1.4, 4, 2, 2.2, 2.4], ['E', 3, 1.4, 3, 2, 2.2, 2.4], ['S', 6.4, 1.3, 2.6, 2.4, 2, 1.6], ['E', 7.7, 1.4, 2.8, 2.8, 1.8, 1.2]],
};

/* The shop that never closes */
const SOOT = 0x7d7267, PIER = 0xaf9f8c, COAL = 0x2f3033, G2 = 4.9, F2 = 3.1;
const heart = (g, x, y, s) => { for (const [side, col] of [[-1, '#c5352e'], [1, '#2f8f4a']]) (g.fillStyle = col), g.beginPath(), g.moveTo(x, y + s), g.bezierCurveTo(x + side * s * 0.3, y + s * 0.7, x + side * s * 1.15, y + s * 0.2, x + side * s, y - s * 0.35), g.bezierCurveTo(x + side * s * 0.85, y - s * 0.85, x + side * s * 0.25, y - s * 0.8, x, y - s * 0.3), g.fill(); };
const kiosky = (g, w, h) => { ground(g, w, h, '#2f3033'), heart(g, w * 0.13, h * 0.5, h * 0.36), says(g, "KIOSKY'S", w * 0.6, h * 0.36, w * 0.7, 'comic', h * 0.56, '#d9d6cf'), says(g, 'ONE STOP ALL', w * 0.6, h * 0.8, w * 0.44, 'comic', h * 0.25, '#c5c2bb'); };
/** A tree of red marks on the grey shutters of the side street. */
const hearts = (g, w, h) => { ground(g, w, h, '#3a3b3f'), (g.fillStyle = '#2b2c2f'), g.fillRect(0, 0, 3, h), g.fillRect(w - 3, 0, 3, h); const r = dice(17); (g.fillStyle = '#b8322e'); for (let k = 0; k < 46; k++) { const a = r() * 6.28, d = Math.sqrt(r()) * w * 0.36, x = w / 2 + Math.cos(a) * d, y = h * 0.42 + Math.sin(a) * d * 0.8; g.beginPath(), g.ellipse(x, y, w * 0.045, w * 0.04, 0, 0, 7), g.fill(); } g.fillRect(w * 0.47, h * 0.6, w * 0.06, h * 0.22), (g.fillStyle = '#e4cfc9'); for (let k = 0; k < 24; k++) { const a = r() * 6.28, d = Math.sqrt(r()) * w * 0.34; g.fillRect(w / 2 + Math.cos(a) * d - 2, h * 0.42 + Math.sin(a) * d * 0.8 - 2, 4, 4); } };
const fridge = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#23262a'), f.addColorStop(1, '#17191b'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(3);
  for (const y of [0.34, 0.46, 0.58, 0.7, 0.82]) { (g.fillStyle = 'rgba(225,235,235,.5)'), g.fillRect(0, h * y, w * 0.72, 2); for (let x = 4; x < w * 0.7; x += 9) (g.fillStyle = ['#c8a53a', '#a8382e', '#d8d5cc', '#3f6f9a', '#5b8a4a'][Math.floor(5 * r())]), g.fillRect(x, h * y - 12, 6, 12); }
  (g.fillStyle = '#9ea4a6'); for (const x of [0.02, 0.36, 0.69]) g.fillRect(w * x, 0, w * 0.28, h * 0.22); (g.fillStyle = '#c02a26'), g.fillRect(w * 0.76, h * 0.26, w * 0.22, h * 0.34), (g.strokeStyle = '#f2eeea'), (g.lineWidth = 3), g.beginPath(), g.ellipse(w * 0.87, h * 0.4, w * 0.07, h * 0.05, -0.2, 0, 7), g.stroke(), (g.fillStyle = '#dfe2e2'), g.fillRect(w * 0.53, h * 0.55, w * 0.1, h * 0.4);
};
const icons = (g, w, h) => { ground(g, w, h, '#2f3033'), (g.strokeStyle = g.fillStyle = '#d9d6cf'), (g.lineWidth = 2), g.beginPath(), g.arc(w / 2, h * 0.11, w * 0.2, 0, 7), g.moveTo(w / 2, h * 0.11), g.lineTo(w / 2, h * 0.06), g.moveTo(w / 2, h * 0.11), g.lineTo(w * 0.62, h * 0.13), g.stroke(), says(g, '24h/7', w / 2, h * 0.23, w * 0.8, 'plain', h * 0.06, '#d9d6cf'); for (let k = 0; k < 6; k++) g.beginPath(), g.ellipse(w / 2, h * (0.36 + 0.1 * k), w * 0.12, h * (0.018 + 0.012 * (k % 3)), 0, 0, 7), g.stroke(); };
const counter = (g, w, h) => { ground(g, w, h, '#1b1c1e'), (g.fillStyle = '#c8a878'), g.fillRect(0, h * 0.58, w, h * 0.035), (g.fillStyle = '#5a5046'), g.fillRect(w * 0.08, h * 0.12, w * 0.84, h * 0.18), says(g, 'ΚΑΦΕΣ · ΣΑΝΤΟΥΙΤΣ', w / 2, h * 0.21, w * 0.74, 'plain', h * 0.07, '#d9d6cf'); const r = dice(8); for (let k = 0; k < 16; k++) (g.fillStyle = ['#8a3a30', '#b98a4a', '#7a7f7c'][k % 3]), g.fillRect(w * (0.08 + 0.8 * r()), h * 0.46, 6, h * 0.11); for (let k = 0; k < 22; k++) (g.fillStyle = k % 3 ? '#7d2a26' : '#c9c1b8'), g.beginPath(), g.arc(w * r(), h * (0.68 + 0.28 * r()), 3 + 3 * r(), 0, 7), g.fill(); };
const mini = (g, w, h) => { ground(g, w, h, '#c7bdb0'), (g.fillStyle = '#b03a30'), g.fillRect(0, 0, w, h * 0.3), says(g, 'MINI MARKET', w * 0.6, h * 0.17, w * 0.6, 'plain', h * 0.24, '#efe9e2'); const r = dice(12); for (let k = 0; k < 22; k++) (g.fillStyle = ['#b03a30', '#4a7a4f', '#d6a63a', '#3f6190'][k % 4]), g.fillRect(w * r() * 0.95, h * (0.4 + 0.4 * r()), 9, 9); };
const kiosk = {
  name: 'patision-ithakis kiosky', at: AT, seed: 21159, levels: 6, gf: G2, fh: F2, back: 0, first: 1, sun: true, paint: SOOT, slab: [0.18, 0x8f8579], worn: 0.7,
  flats: { rail: 'bars', iron: 0x4b4a47, cloth: false },
  ring: [[-32.9, 10.8, 2], [-32, 6.4, 2], [-39.1, 5, 0], [-37.4, -3.6, 1], [-16.7, 0.5, 1], [-19.2, 13.5, 0]],
  frames: { N: { wall: 3 }, E: { wall: 4 } },
  storeys: { 3: [[1, 'blind', { tint: PIER }], [6, 'flats', { deep: 1.05 }], [14.9, 'blind'], [20.6, 'flats', { deep: 1.05 }], [21.1, 'blind']], 4: [[7.3, 'blind'], [11.3, 'flats', { deep: 1.05 }], [13.24, 'blind', { tint: PIER }]] },
  plain: [['E', 0, 4.9, -0.8, G2, 0, 0xb5aa99], ['E', 4.9, null, -0.8, G2, 0, COAL], ['N', 0, 8.7, -0.8, G2, 0, COAL], ['N', 8.7, 12.2, -0.8, G2, 0, 0x4a2c20], ['N', 12.2, null, -0.8, G2, 0, 0x9d988e]],
  panes: [
    ...bays('E', [1.9, 5.5], 5, G2, F2), ...bays('N', [7.6, 10.5, 13.3], 5, G2, F2, 1.3), ['E', 2.7, 4.2, 0, 2.7, 0.04, DOOR], ['E', 8.9, 12.1, 0.1, 3, 0.04, SHOP, MARKET], ['N', 0.9, 2.7, 0.3, 3, 0.04, BIG, MARKET], ['N', 9.2, 11.6, 0.1, 2.4, 0.04, SHOP, MARKET], ['N', 12.7, 14.7, 0.2, 3.4, 0.04, BIG, SMALL], ['N', 15, 17, 0.2, 3.4, 0.04, BIG, SMALL],
  ],
  boxes: [
    ['E', 4.7, 5, -0.6, 4.1, 0, 0.1, 0xc9c1b2], ['E', 1.1, 1.5, -0.6, 4.1, 0, 0.1, 0xc9c1b2], ['E', 5.1, 8.5, 1.1, 1.16, 1.45, 1.9, 0xb8925f], ...[5.2, 8.35].map((u) => ['E', u, u + 0.07, -0.3, 2.75, 1.8, 1.87, 0x26241f]), ['E', 11.2, 13.1, 1.3, 1.36, 0.05, 0.5, 0xb8925f], ['N', 6.7, 8.6, 2.9, 4.1, 0, 0.55, 0xc4c0b6], ['N', 12.3, 12.6, -0.6, 3.6, 0, 0.1, 0xb8b4aa], ['N', 17.1, 17.4, -0.6, 3.6, 0, 0.1, 0xb8b4aa], ['N', 12.3, 17.4, 3.45, 3.95, 0, 0.14, 0x8f8a7f], ['N', 17.6, 20.9, 3.3, 4, 0, 0.3, 0xc9beb8],
  ],
  sweeps: eaves([['E', 0], ['E'], ['N', null]], G2, G2 + 5 * F2, 1.5, 0xaea79b),
  cloths: [['E', 5, 8.6, 4.35, 2, 1.6, 0x2f2c29], cloth('N', 15, 20.4, 1, G2, F2, 0x2f6b56, 1.7, 0.9), cloth('E', 7.3, 11.3, 5, G2, F2, 0xb7a78d, 1.4, 0.5), cloth('N', 1, 5.9, 5, G2, F2, 0xb7a78d, 1.5, 0.2)],
  boards: [['E', 8.6, 13, 3.15, 4.4, 0.06, 'kiosky', 0.5], ['N', 0.5, 4.9, 3.15, 4.4, 0.06, 'kiosky', 0.5], ['E', 8.95, 12.05, 0.12, 2.98, 0.06, 'fridge', 0.55], ['E', 12.2, 13, 0.9, 2.95, 0.06, 'icons', 0.2], ['E', 5.1, 8.3, 0.1, 3.2, 0.06, 'counter', 0.3], ['E', 5.02, 8.58, 2.78, 4.32, 0, 'striped', 0, 'cloth'],
    ['N', 0.92, 2.68, 0.32, 2.98, 0.06, 'fridge', 0.5], ['N', 2.9, 4.7, 0.05, 3, 0.05, 'hearts'], ['N', 4.85, 6.6, 0.05, 3, 0.05, 'hearts'], ['N', 8.9, 12, 2.55, 3.4, 0.2, 'mini', 0.3], ['N', 17.6, 20.9, 0, 3.25, 0.05, 'roller'], ['N', 17.7, 20.8, 3.35, 3.95, 0.32, 'pale']],
  pictures: { kiosky: [440, 125, kiosky], fridge: [230, 212, fridge], icons: [70, 180, icons], counter: [260, 252, counter], striped: [200, 40, stripes(18, '#2b2826', '#8d8375')], hearts: [150, 246, hearts], mini: [240, 66, mini], roller: [220, 217, roller], pale: [200, 40, (g, w, h) => { ground(g, w, h, '#c9beb8'), (g.fillStyle = '#a0707a'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.08 + 0.1 * k), h * 0.35, w * 0.06, h * 0.12), g.fillRect(w * (0.08 + 0.1 * k), h * 0.62, w * 0.07, h * 0.08); }] },
  street: [['clear', 'E', -1.9, 5, 1.5, 'tree'], ['mulberry', 'E', -1.5, 2.9, 1.1], ['clear', 'E', 6.2, 2.7, 1.8, 'stuff'], ['cabinet', 'E', 9.7, 2.7], ...[1, 4.2, 12.3].map((u) => ['bollard', 'E', u, 3.2])],
  glows: [['E', 10.5, 1.3, 3.6, 2.6, 2.4, 1.9], ['E', 6.7, 1.3, 2.6, 2.8, 1.9, 1.1], ['N', 1.8, 1.3, 2.4, 2.4, 2.2, 1.8], ['N', 10.4, 1.3, 2.6, 2.6, 2.2, 1.6]],
};

/* anel, in black frames under the long canopy */
const OCHRE = 0xaa9c8b, INK = 0x17181a, G3 = 5.3, F3 = 3.05;
const anel = (g, w, h) => { ground(g, w, h, '#2a2d2e'), (g.fillStyle = '#17181a'), g.fillRect(0, h * 0.86, w, h * 0.14), says(g, 'anel', w / 2, h * 0.46, w * 0.8, 'thin', h * 0.88, '#c9c8c2'); };
/** White planks hang from the ceiling behind the glass, among the dummies. */
const planks = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4d5250'), f.addColorStop(1, '#2b2b2c'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#c3bfb3'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.12 + 0.075 * k), 0, w * 0.035, h * (0.62 - 0.05 * (k % 2))); for (const [x, c] of [[0.6, '#d8d4cb'], [0.74, '#39608f'], [0.88, '#b8465e']]) (g.fillStyle = c), g.fillRect(w * x - w * 0.045, h * 0.46, w * 0.09, h * 0.28), (g.fillStyle = '#cdc9c0'), g.fillRect(w * x - 2, h * 0.4, 4, h * 0.06), g.fillRect(w * x - w * 0.03, h * 0.74, 3, h * 0.2), g.fillRect(w * x + w * 0.02, h * 0.74, 3, h * 0.2); (g.fillStyle = '#e2e0da'), g.fillRect(0, h * 0.94, w, h * 0.06), shine(g, w, h); };
const shoes = (g, w, h) => {
  ground(g, w, h, '#b9b7b0'), says(g, 'LADY SHOES', w / 2, h * 0.17, w * 0.66, 'slab', h * 0.24, '#9c2a3c');
  for (const s of [-1, 1]) (g.fillStyle = '#9c2a3c'), g.beginPath(), g.moveTo(w / 2 + s * w * 0.46, h * 0.1), g.lineTo(w / 2 + s * w * 0.37, h * 0.24), g.lineTo(w / 2 + s * w * 0.42, h * 0.24), g.lineTo(w / 2 + s * w * 0.47, h * 0.18), g.fill();
  for (const [t, y, c] of [['ΔΕΡΜΑΤΙΝΑ ΠΑΠΟΥΤΣΙΑ', 0.35, '#4b6a70'], ['ΚΑΤΟΠΙΝ ΠΑΡΑΓΓΕΛΙΑΣ', 0.45, '#4b6a70'], ['ΤΑΚΟΥΝΙΑ - ΣΟΛΕΣ - ΑΛΛΑΓΗ ΧΡΩΜΑΤΩΝ', 0.56, '#b5672f'], ['ΓΕΝΙΚΗ ΕΠΙΣΚΕΥΗ ΥΠΟΔΗΜΑΤΩΝ', 0.67, '#4b6a70']]) says(g, t, w / 2, h * y, w * 0.86, 'plain', h * 0.09, c);
  (g.fillStyle = '#4a9aa6'), g.beginPath(), g.ellipse(w * 0.42, h * 0.86, w * 0.38, h * 0.09, 0, 0, 7), g.fill(), (g.fillStyle = '#26282c'); for (let k = 0; k < 5; k++) g.beginPath(), g.ellipse(w * (0.16 + 0.13 * k), h * 0.86, w * 0.035, h * 0.025, 0.4, 0, 7), g.fill();
};
const mesh = (g, w, h) => { ground(g, w, h, '#26272a'), (g.fillStyle = '#6f7070'), g.beginPath(), g.ellipse(w / 2, h * 0.3, w * 0.16, h * 0.08, 0, 0, 7), g.fill(), (g.strokeStyle = '#a9a8a2'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -h; x < w; x += 11) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); };
const cool = (g, w, h) => { ground(g, w, h, '#1b1c1e'); for (const x of [0, 1]) for (const y of [0, 1]) { const X = w * (0.05 + 0.5 * x), Y = h * (0.06 + 0.5 * y); (g.fillStyle = '#d3d2cc'), g.fillRect(X, Y, w * 0.4, h * 0.38), (g.fillStyle = '#2d2f31'), g.beginPath(), g.arc(X + w * 0.14, Y + h * 0.19, h * 0.15, 0, 7), g.fill(), (g.fillStyle = '#3f7fc0'), g.fillRect(X + w * 0.32, Y + h * 0.04, w * 0.05, h * 0.05); } };
const nostro = (g, w, h) => { ground(g, w, h, '#1b1a19'), says(g, 'IL NOSTRO', w / 2, h * 0.55, w * 0.88, 'plain', h * 0.52, '#dcd8cf'); };
const fashion = {
  name: 'patision-ithakis anel', at: AT, seed: 21239, levels: 6, gf: G3, fh: F3, back: 0, first: 1, sun: true, paint: OCHRE, slab: [0.14, 0xb2a797], worn: 0.4,
  flats: { rail: 'bars', iron: 0x9aa1a1, cloth: false },
  ring: [[30.5, -24.2, 2], [30, -21.7, 2], [37.2, -20.5, 2], [33.5, 0.1, 1], [14.4, -3.3, 1], [18.5, -26.3, 0]],
  frames: { S: { wall: 3 }, W: { wall: 4 } },
  storeys: { 3: [[2.7, 'blind'], [14.4, 'flats', { deep: 1.35 }], [19.4, 'blind']], 4: [[3.9, 'blind'], [19, 'flats', { deep: 1.4 }], [23.36, 'blind']] },
  plain: [['W', 0, 14.7, -0.8, G3, 0, 0x4a3f38], ['W', 14.7, null, -0.8, G3, 0, INK], ['S', 0, 10.9, -0.8, G3, 0, INK], ['S', 10.9, null, -0.8, G3, 0, 0x55565a]],
  panes: [
    ...bays('W', [2, 21.1], 5, G3, F3), ...bays('S', [1.35, 17], 5, G3, F3, 1.3),
    ['W', 0.6, 4.6, 0.3, 3.3, 0.04, BIG, CAFE, 2], ['W', 5.2, 7.8, 0.2, 3.3, 0.04, BIG, CAFE], ['W', 8.5, 11.2, 0.05, 3.5, 0.04, SHOP, BAKERY], ['W', 12, 14.4, 0, 3, 0.04, DOOR], ['W', 15.1, 16.7, 0.2, 4.9, 0.04, BIG, CLOTHES], ['W', 16.7, 18.4, 0.05, 3.4, 0.04, DOOR, CLOTHES], ['W', 19.3, 22.6, 0.2, 4.9, 0.04, BIG, CLOTHES],
    ['S', 0.7, 3.5, 0.2, 4.9, 0.04, BIG, CLOTHES], ['S', 4.4, 7.3, 0.2, 4.9, 0.04, BIG, CLOTHES], ['S', 8.4, 10.4, 0, 3.2, 0.04, DOOR],
  ],
  boxes: [
    ...[14.7, 18.45, 22.65].map((u) => ['W', u, Math.min(u + 0.8, 23.36), -0.7, 5, 0, 0.2, 0x101113]), ...[0, 3.55, 7.35].map((u) => ['S', u, u + 0.7, -0.7, 5, 0, 0.2, 0x101113]), ['W', 14.7, 23.36, 4.15, 4.3, 0.04, 0.14, 0x101113], ['S', 0, 8, 4.15, 4.3, 0.04, 0.14, 0x101113],
    ['W', 0, 0.5, -0.6, 4.9, 0, 0.12, 0xb4a998], ['W', 7.9, 8.4, -0.6, 4.9, 0, 0.14, 0xc6c1b6], ['W', 11.3, 11.7, -0.6, 4.9, 0, 0.14, 0x1b1a19], ['W', 8.4, 11.3, 3.55, 4.9, 0, 0.1, 0x1b1a19],
    ['S', 10.9, 14.3, 3.25, 3.85, 0, 0.35, 0xbdbcb4], ['S', 14.35, 14.7, -0.6, 4.9, 0, 0.12, 0x8d8a82], ['S', 18.6, 19.4, -0.6, 4.9, 0, 0.12, 0x8d8a82],
    // small stone lozenges between the windows
    ...up(4, (k) => [['W', 21.1], ['W', 2], ['S', 17]].map(([f, u]) => [f, u - 0.28, u + 0.28, G3 + F3 * (k + 1) - 0.3, G3 + F3 * (k + 1) + 0.35, 0.03, 0.12, 0xc6bbaa])),
    ['W', 20, 22.4, G3 + F3 * 3 - 0.1, G3 + F3 * 3 + 0.95, 0.05, 0.4, 0x3a4048],
  ],
  sweeps: eaves([['W', 0], ['W'], ['S', null]], G3, G3 + 5 * F3, 1.3, 0xb7ae9f),
  cloths: [['W', 5.1, 7.9, 5, 1.3, 1.5, 0x6e211c], cloth('W', 4.1, 11.3, 3, G3, F3, 0xb3a595, 1.7, 1.2), cloth('W', 11.5, 18.9, 3, G3, F3, 0xa49a8a, 0.9, 0.3), cloth('W', 11.5, 18.9, 5, G3, F3, 0x33564a, 1.5, 0.4), ['W', 1.5, 9.8, 22.4, 2.2, 0.5, 0xb7ae9f, -1.6]],
  boards: [['W', 16.4, 18.4, 3.5, 4.12, 0.1, 'anel', 0.8], ['S', 1.2, 3.2, 3.5, 4.12, 0.1, 'anel', 0.8], ['W', 19.32, 22.58, 0.22, 4.12, 0.06, 'planks', 0.45], ['S', 4.42, 7.28, 0.22, 4.12, 0.06, 'racks', 0.45], ['S', 0.72, 3.48, 0.22, 3.45, 0.06, 'racks', 0.45], ['W', 15.12, 16.68, 0.22, 3.45, 0.06, 'dummy', 0.45],
    ['S', 8.1, 10.8, 3.4, 5, 0.25, 'cool'], ['S', 11.05, 14.2, 0, 3.25, 0.05, 'roller'], ['S', 14.75, 18.55, 3.15, 4.9, 0.16, 'shoes', 0.15], ['S', 14.75, 18.55, 0.1, 3.1, 0.05, 'mesh'], ['W', 8.5, 11.25, 3.7, 4.4, 0.13, 'nostro', 0.5]],
  pictures: { anel: [220, 70, anel], planks: [240, 286, planks], racks: [220, 270, dresses(['#454a49', '#2a2b2c'], ['#c9536f', '#e3ddd2', '#3f6f9a', '#d9a0ae', '#7aa79a', '#b23b46', '#ece9e2'], true)], dummy: [110, 228, dresses(['#3b3d3e', '#262728'], ['#b9b4aa', '#7f8b87'])], cool: [170, 100, cool], roller: [220, 227, roller], shoes: [400, 184, shoes], mesh: [250, 197, mesh], nostro: [250, 64, nostro] },
  rails: [['W', 0.6, 8, -0.1, 0.95, 3.2, 'bars', 0x2b2c2c]],
  street: [...[0.1, 9.6, 19.1].map((u) => ['clear', 'W', u, 2.9, 1.5, 'tree']), ['mulberry', 'W', 3, 2.9, 1.3], ['mulberry', 'W', 12.7, 2.9, 1.3]],
  glows: [['W', 17, 1.5, 3.4, 2.2, 2.1, 1.9], ['W', 21, 1.5, 3.4, 2.2, 2.1, 1.9], ['S', 4, 1.5, 3.6, 2.2, 2.1, 1.9], ['W', 9.8, 1.4, 2.8, 2.8, 2, 1.2]],
};

/* The dress shop, the bets and the pink letters */
const BUFF = 0xaea08f, BRONZE = 0x7b6c5d, BLUE = 0x2f82b8, G4 = 5.2, F4 = 3.1;
const opap = (g, w, h) => { ground(g, w, h, '#2f82b8'); [['#d2553c', -0.5, 0.35], ['#d2553c', 0.5, 0.35], ['#7a4a86', 0, -0.05], ['#4b9a5b', -0.55, -0.5], ['#4b9a5b', 0.55, -0.5], ['#d98a3a', -0.28, 0.1], ['#d98a3a', 0.28, 0.1]].forEach(([c, x, y]) => { (g.fillStyle = c), g.beginPath(), g.ellipse(w * 0.23 + x * h * 0.5, h * 0.5 + y * h * 0.6, h * 0.15, h * 0.1, x * 1.6, 0, 7), g.fill(); }), says(g, 'οπαπ', w * 0.69, h * 0.5, w * 0.5, 'plain', h * 0.66, '#e6eef2'); };
const pink = (g, w, h) => { ground(g, w, h, '#cfccc7'), says(g, 'pink woman', w / 2, h * 0.52, w * 0.94, 'slab', h * 0.78, '#c2246f'); };
const dshop = (g, w, h) => { ground(g, w, h, '#7b6c5d'), says(g, 'D SHOP', w / 2 + 2, h * 0.56, w * 0.86, 'tech', h * 0.68, '#a89a89'), says(g, 'D SHOP', w / 2, h * 0.52, w * 0.86, 'tech', h * 0.68, '#2a2320'); };
const bets = (g, w, h) => { ground(g, w, h, '#16191d'), (g.fillStyle = '#20476a'), g.fillRect(w * 0.04, h * 0.05, w * 0.92, h * 0.14); for (let k = 0; k < 4; k++) (g.fillStyle = ['#2f6f9d', '#3f8f5b', '#2f6f9d', '#b8862f'][k]), g.fillRect(w * (0.08 + 0.22 * k), h * 0.24, w * 0.17, h * 0.13), (g.fillStyle = '#c9d6dc'), g.fillRect(w * (0.1 + 0.22 * k), h * 0.28, w * 0.1, 3); (g.fillStyle = '#4c4640'), g.fillRect(w * 0.45, h * 0.56, w * 0.45, h * 0.26), (g.fillStyle = '#b9b5ab'), g.fillRect(w * 0.45, h * 0.54, w * 0.45, 4), shine(g, w, h); };
const boutique = (g, w, h) => { dresses(['#6b3f3c', '#2f2322'], ['#d88aa6', '#2a2a2e', '#e2dcd4'])(g, w, h), (g.fillStyle = '#e8467f'), g.fillRect(w * 0.08, h * 0.06, w * 0.24, h * 0.07), g.fillRect(w * 0.6, h * 0.06, w * 0.32, h * 0.07); };
const dress = {
  name: 'patision-ithakis dshop', at: AT, seed: 23263, levels: 6, gf: G4, fh: F4, back: 0, first: 1, sun: true, paint: BUFF, slab: [0.16, 0xa99c8c], worn: 0.45,
  flats: { rail: 'bars', iron: 0x6d7070, cloth: false },
  ring: [[38.2, 8.7, 2], [38, 9.8, 1], [44.5, 10.9, 0], [42, 25.4, 2], [28.2, 23, 2], [28.5, 21, 2], [27.7, 20.8, 2], [28.2, 18.3, 2], [25.4, 17.8, 2], [24.6, 22.3, 0], [9.8, 19.6, 1], [12.5, 4.2, 1]],
  frames: { W: { wall: 10 }, N: { wall: 11 }, X: { wall: 1 } },
  storeys: { 10: [[4.9, 'blind'], [15.3, 'flats', { deep: 1.3 }], [15.64, 'blind']], 11: [[2.4, 'blind'], [8.6, 'flats', { deep: 1.1 }], [12, 'blind'], [17.6, 'flats', { deep: 1.1 }], [19.4, 'blind'], [24.2, 'flats', { deep: 1.1 }], [26.09, 'blind']], 1: [[6.59, 'blind']] },
  plain: [['W', 0, 3.7, -0.8, G4, 0, BRONZE], ['W', 3.7, 8, -0.8, G4, 0, 0x2b3a4a], ['W', 8, null, -0.8, G4, 0, 0xcfccc7], ['N', 0, 17.6, -0.8, G4, 0, 0x9a8f7e], ['N', 17.6, null, -0.8, G4, 0, BRONZE], ['X', 0, null, -0.8, G4, 0, 0x8d8272]],
  panes: [
    ...bays('W', [3.2], 5, G4, F4), ...bays('N', [10.3, 1.2], 5, G4, F4, 1.2), ...bays('X', [3.3], 5, G4, F4),
    ['W', 0.7, 3.4, 0.2, 3.1, 0.04, BIG, CLOTHES], ['W', 4.1, 7.7, 0.1, 3.5, 0.04, SHOP, OFFICE], ['W', 8.7, 11.2, 0.05, 3.2, 0.04, SHOP, CLOTHES], ['W', 12.3, 15.1, 0.4, 3.2, 0.04, BIG, CLOTHES],
    ['N', 18.2, 21.4, 0.2, 3.1, 0.04, BIG, CLOTHES], ['N', 22, 25.4, 0.2, 3.1, 0.04, BIG, CLOTHES], ['N', 10.6, 13, 0, 3, 0.04, DOOR], ['N', 1.2, 3.4, 0, 2.9, 0.04, SHOP, SMALL], ['N', 4.1, 6.6, 0.4, 2.9, 0.04, BIG, SMALL],
  ],
  boxes: [
    ['W', 0, 0.6, -0.7, 4.9, 0, 0.1, 0x8a7b6b], ['W', 3.45, 3.95, -0.7, 4.9, 0, 0.14, 0x6a5c4f], ['N', 25.5, 26.09, -0.7, 4.9, 0, 0.1, 0x8a7b6b], ['W', 7.75, 8.6, -0.7, 4.9, 0, 0.14, 0xd9d6d0], ['W', 0.6, 3.45, 3.1, 3.25, 0, 0.1, 0x2a2320],
    ['N', 7.2, 10.1, 0, 3.2, 0, 0.05, 0x3d3a36], ['N', 10.2, 10.55, -0.6, 3.6, 0, 0.1, 0xb9ad9b], ['N', 13.05, 13.4, -0.6, 3.6, 0, 0.1, 0xb9ad9b], ['N', 13.7, 17.4, 3.15, 3.6, 0, 0.2, 0x8f9696], ['N', 15.8, 17.3, 3.75, 4.8, 0, 0.5, 0xc9c5ba], ['N', 1, 3.6, 3, 3.6, 0, 0.1, 0x7a2a24],
    ...[2, 6.8, 11.6].map((u) => ['W', u, u + 0.1, 20.9, 22.6, -2.1, -2, 0x9d9c96]), ['W', 2, 15, 22.5, 22.62, -2.6, -0.4, 0x8b8a84],
  ],
  sweeps: eaves([['N', 0], ['N'], ['W', null]], G4, G4 + 5 * F4, 1.3, 0xb3a999),
  rails: [['W', 0.4, 15.4, G4 + 5 * F4 + 0.25, 1, -0.2, 'bars', 0x8f9292], ['W', 8.8, 15.2, -0.1, 0.95, 3.2, 'bars', 0x2b2c2c]],
  // The photographs have trees (about N 4.5, 11.8, 19) and bollards in Ιθάκης too, but the road of the map reaches this wall: they would stand in the lane.
  cloths: [['W', 3.8, 7.95, 5.0, 1.6, 1.85, BLUE], cloth('W', 5, 8.4, 4, G4, F4, 0x2f62b4, 1.6, 1.5), cloth('W', 8.6, 15, 3, G4, F4, 0x2f62b4, 1.6, 1.3), cloth('W', 8.6, 15, 2, G4, F4, 0x6c7f94, 1.7, 0.9), cloth('W', 8.6, 15, 4, G4, F4, 0x1f3f7c, 0.7, 0.25), cloth('W', 5, 15, 5, G4, F4, 0x1f3f7c, 0.6, 0.2)],
  boards: [['W', 4.4, 7.4, 3.3, 4.15, 0, 'opap', 0.2, 'cloth'], ['W', 4.12, 7.68, 0.12, 3.4, 0.06, 'bets', 0.45], ['W', 9.8, 14, 3.7, 4.35, 0.03, 'pink', 0.7], ['W', 0.7, 3.4, 3.7, 4.4, 0.03, 'dshop', 0.05], ['N', 20.2, 23.6, 3.7, 4.4, 0.03, 'dshop', 0.05],
    ['W', 0.72, 3.38, 0.22, 3.08, 0.06, 'gowns', 0.5], ['N', 18.22, 21.38, 0.22, 3.08, 0.06, 'gowns', 0.5], ['N', 22.02, 25.38, 0.22, 3.08, 0.06, 'gowns', 0.5], ['W', 12.32, 15.08, 0.42, 3.18, 0.06, 'boutique', 0.5], ['W', 8.72, 11.18, 0.07, 3.18, 0.06, 'boutique', 0.5], ['N', 13.8, 17.3, 0, 3.15, 0.05, 'roller']],
  pictures: { opap: [300, 88, opap], bets: [230, 212, bets], pink: [380, 60, pink], dshop: [270, 58, dshop], gowns: [240, 228, dresses(['#8d7d62', '#4a4036'], ['#a7b84a', '#c9c07a', '#e0d8c8', '#4c7a5a'])], boutique: [200, 215, boutique], roller: [220, 198, roller] },
  glows: [['W', 2, 1.3, 2.8, 2.6, 2.1, 1.4], ['W', 5.9, 1.4, 2.8, 1.8, 2.1, 2.5], ['W', 11.6, 1.3, 3.6, 2.8, 2, 2], ['N', 21.8, 1.3, 3.2, 2.6, 2.1, 1.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_16': { 21655: hearing, 21239: fashion }, '17_17': { 21159: kiosk, 23263: dress } };
