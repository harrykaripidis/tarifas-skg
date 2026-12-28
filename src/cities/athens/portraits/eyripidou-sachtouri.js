// Ευριπίδου with Σαχτούρη. Measured on Mapillary 778597134047767, 1327964221129675, 1465520990679444 (February 2023), 706583380579721, 302476412061184, 164853375931102, 1428070037625751, 141593688434357, 503053154635170 and 335735295216938 (April 2022).
// The photos stand some metres beside the map, and the map's walls are longer than what they show: the shops keep their order and are stretched to the wall. The map has the red shop row (7194) as a tower: it is two storeys.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, ground, says } from './draw.js';

const AT = [-1058, -521];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const pic = (wide, high, ppm, paint) => [Math.round(wide * ppm), Math.round(high * ppm), (g, w, h) => paint(g, w, h, w / wide)];

/** Fat letters that are none: graffiti stays unreadable. */
const fat = (g, x, y, w, h, n, fills, line, seed) => {
  const r = dice(seed * 977), b = w / n; (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) {
    const cx = x + (k + 0.5) * b, cy = y + h * (0.46 + 0.08 * r()), N = 9, dots = [];
    for (let i = 0; i < N; i++) { const t = (i / N) * 2 * Math.PI, q = i % 2 ? 0.62 + 0.3 * r() : 0.9 + 0.2 * r(), f = 1 / Math.max(Math.abs(Math.cos(t)), Math.abs(Math.sin(t)), 0.8); dots.push([cx + Math.cos(t) * b * 0.56 * q * f, cy + Math.sin(t) * h * 0.5 * q * f]); }
    const mid = (i) => { const [p, q] = [dots[i % N], dots[(i + 1) % N]]; return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; };
    g.beginPath(), g.moveTo(...mid(0)); for (let i = 1; i <= N; i++) g.quadraticCurveTo(...dots[i % N], ...mid(i));
    (g.strokeStyle = line), (g.lineWidth = Math.max(3, h * 0.09)), g.stroke(), (g.fillStyle = fills[k % fills.length]), g.fill();
    (g.lineWidth = Math.max(2, h * 0.045)), g.beginPath(); const s = r() < 0.5 ? -1 : 1, d = 0.16 + 0.14 * r();
    g.moveTo(cx + s * b * 0.5, cy - h * d), g.lineTo(cx - s * b * 0.08, cy - h * (d - 0.05)), r() < 0.6 && (g.moveTo(cx - s * b * 0.42, cy + h * 0.2), g.lineTo(cx + s * b * 0.1, cy + h * (0.12 + 0.1 * r()))), g.stroke();
  }
};
/** Chinese by strokes on a field of ten by ten: not every machine has letters for it. */
const HAN = {
  月: '3 1 3 7 1.5 9.5|3 1 8 1 8 9.5 7 9|3 3.8 8 3.8|3 6.4 8 6.4', 公: '4 1 1 5|6 1 9 5|5 4.5 2.5 8.8 8 8.3|6.8 6.5 8.8 9.5', 司: '1.5 1.2 8.5 1.2 8.5 9.5 7 9|1.5 3.5 6.5 3.5|2 5.3 6 5.3 6 8.3 2 8.3 2 5.3',
  易: '3 .8 7.5 .8 7.5 4.2 3 4.2 3 .8|3 2.5 7.5 2.5|3 4.5 1 7|2.5 5.6 8.7 5.6 8.2 9.3 7 9|4.6 5.8 2 9|6.6 5.8 4 9.5',
  贸: '4.5 .8 2 1.5 2 4 4.5 3.6|3.8 2.6 4.8 4.2|5.3 1.2 8.5 1.2 8.2 4 7.2 3.8|6.7 1.2 5.4 4.2|2.5 8 2.5 5 7.5 5 7.5 8|5 6 5 7.5 2 9.6|5.5 8.2 8.2 9.6',
  貿: '4.5 .8 2 1.5 2 4 4.5 3.6|3.8 2.6 4.8 4.2|5.3 1.2 8.5 1.2 8.2 4 7.2 3.8|6.7 1.2 5.4 4.2|2.5 4.9 7.5 4.9 7.5 8.3 2.5 8.3 2.5 4.9|2.5 6 7.5 6|2.5 7.1 7.5 7.1|3.8 8.5 1.8 9.7|6.2 8.5 8.2 9.7',
  亮: '5 .3 5 1.5|1 1.6 9 1.6|3 2.6 7 2.6 7 4.2 3 4.2 3 2.6|1 6.6 1 5.2 9 5.2 9 6.6|3.5 6.5 3.5 8 2 9.7|3.5 6.5 6.5 6.5 6.5 9.2 9 9.2 9 8',
  蓝: '1 1.5 9 1.5|3.3 .5 3.3 2.5|6.7 .5 6.7 2.5|2 3 2 5.6|3.7 2.8 3.7 6|5.8 2.8 4.9 4.4|5.5 3.5 9 3.5|6.5 4.4 7.5 5.4|2 9.3 2 6.5 8 6.5 8 9.3|4 6.5 4 9.3|6 6.5 6 9.3|.8 9.3 9.2 9.3',
  酒: '1 1 2 2|.5 3.8 1.5 4.8|.6 9 2.2 6|3 1.2 9.5 1.2|3.5 3 9 3 9 9.3 3.5 9.3 3.5 3|5.3 1.2 5.3 4.5 4.4 5.8|7.1 1.2 7.1 5.2 8.7 5.2|3.5 7.4 9 7.4',
  楼: '.4 3 4 3|2.2 .5 2.2 9.7|2.2 3.3 .5 6.5|2.2 3.6 3.8 5.5|4.5 2.8 9.5 2.8|7 .5 7 5|5 .9 5.9 2|9 .9 8 2|6.9 2.9 4.7 4.9|7.1 2.9 9.4 4.9|6.5 5.2 5.3 7.8 8.8 9.7|8.4 6.6 7.5 8.5 4.8 9.7|4.4 6.6 9.6 6.6',
  威: '1.5 2.2 9 2.2|1.8 2.2 1.8 6 .6 9.6|6 .5 6.5 5 9.2 9.5 9.4 7.8|8.4 4 5.2 9.5|7.3 .6 8.3 1.5|2.6 3.9 5.6 3.9|4 4.5 2.9 7.5 5.2 9|5.1 5.8 4.4 8 2.4 9.3|2.4 6 5.6 6',
  龍: '2.5 .3 2.5 1.1|.6 1.3 4.6 1.3|1.5 1.9 1.9 3|3.7 1.9 3.2 3|.5 3.3 4.8 3.3|1.2 9.5 1.2 4.4 4.2 4.4 4.2 9.5 3.6 9.2|1.2 6 4.2 6|1.2 7.5 4.2 7.5|5.8 .6 5.8 3.2 9 3.2|5.8 1.7 8.8 1.7|5.8 4.5 9 4.5 9 6 5.8 6|5.8 4.5 5.8 9.3 9.5 9.3 9.5 8|6.8 7.1 8.8 7.1|6.8 8.2 8.8 8.2',
  进: '5 .8 5 5 4 7.4|7.6 .8 7.6 7.4|3.6 2.6 9.2 2.6|3.3 4.8 9.5 4.8|1.2 .8 2.2 2|.6 4 2.2 4 2.2 7.8|.5 9.4 2.2 7.8 4 9.2 9.5 9.3', 出: '5 .5 5 9|2 1.8 2 4.6 8 4.6 8 1.8|1.2 5.8 1.2 9 8.8 9|8.8 5.8 8.8 9.5', 口: '2 2 8 2 8 8.7 2 8.7 2 2',
  有: '1 2.2 9 2.2|4.5 .5 3.5 4 1 6.5|3.6 9.6 3.6 4 7.6 4 7.6 9.5 6.6 9.2|3.6 5.7 7.6 5.7|3.6 7.4 7.6 7.4', 限: '1.3 9.6 1.3 1 3.6 1 2.5 3.7 3.7 5.5 2 6.5|4.8 1 8.4 1 8.4 4.7 4.8 4.7|4.8 2.8 8.4 2.8|4.8 1 4.8 9 6.4 8.2|6 4.8 9.4 9.5|8.9 5.6 7 7',
  福: '1.8 .5 2.6 1.5|.6 2.5 3.6 2.5 .6 6|2.3 4.4 2.3 9.6|3 4.8 3.9 6|4.6 1.2 9.4 1.2|5.2 2.4 8.8 2.4 8.8 4.3 5.2 4.3 5.2 2.4|4.8 5.4 9.2 5.4 9.2 9.4 4.8 9.4 4.8 5.4|7 5.4 7 9.4|4.8 7.4 9.2 7.4',
  蒙: '1 1.4 9 1.4|3.3 .5 3.3 2.2|6.7 .5 6.7 2.2|1 4.2 1 3 9 3 9 4.2|3 4.1 7 4.1|1.8 5.3 8.2 5.3|5 5.3 3.5 6.5 5.6 7.4 5.4 9.6 4.4 9.3|4.8 6.7 1.2 8|5.3 7.8 1.2 9.5|8.2 5.9 6.3 7|6 6.6 9.2 9.3',
};
const han = (g, text, x, y, wide, size, col, bold = 0.095) => {
  const step = Math.min(wide / text.length, size * 1.3), s = Math.min(size, step * 0.96) / 10; (g.strokeStyle = col), (g.lineWidth = s * 10 * bold), (g.lineCap = 'round'), (g.lineJoin = 'round');
  [...text].forEach((c, k) => { const a = x + (k - text.length / 2 + 0.5) * step - s * 5, t = y - s * 5; for (const one of HAN[c].split('|')) { const v = one.split(' ').map(Number); g.beginPath(); for (let i = 0; i < v.length; i += 2) g.lineTo(a + v[i] * s, t + v[i + 1] * s); g.stroke(); } });
};
const scrawl = (g, x, y, w, h, n, col, wide, seed) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = wide), (g.lineCap = 'round');
  for (let k = 0; k < n; k++) { const a = x + (w * k) / n, b = w / n; g.beginPath(), g.moveTo(a, y + h * r()), g.bezierCurveTo(a + b * 1.3 * r(), y + h * r(), a + b * r(), y + h * r(), a + b, y + h * r()), g.quadraticCurveTo(a + b * r(), y + h * r(), a + b * 0.4, y + h * r()), g.stroke(); }
};
const lines = (g, x, y, w, h, n, col, seed) => { const r = dice(seed); (g.fillStyle = col); for (let k = 0, a = x; k < n; k++) { const b = (w / n) * (0.4 + 0.4 * r()); g.fillRect(a, y + h * 0.2 * r(), b, h * 0.8), (a += w / n); } };
const slats = (g, x, y, w, h, col, dark, gap = 6) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 2; k < y + h; k += gap) g.fillRect(x, k, w, 1.5); };
const shutter = (col, dark, then) => (g, w, h, m) => { slats(g, 0, 0, w, h, col, dark), then?.(g, w, h, m); };

// ---- 91: seven storeys over an arcade
const BEIGE = 0xcbbb97, BRICK = 0x552b2d, BRICKS = 0x6e4436, SLATE = 0x5e6064;
const a91 = [15.9, -6.3], c91 = [5.5, 1.2], s91 = [15.4, 14.6], nN = far(a91, c91), nS = far(c91, s91), DEEP = -3;
const bricks = (g, w, h, m) => { ground(g, w, h, '#744433'), (g.fillStyle = 'rgba(215,190,170,.35)'); for (let y = 0, k = 0; y < h; y += m * 0.09, k++) { g.fillRect(0, y, w, 1); for (let x = (k % 2) * m * 0.11; x < w; x += m * 0.22) g.fillRect(x, y, 1, m * 0.09); } scrawl(g, w * 0.08, h * 0.3, w * 0.84, h * 0.55, 6, '#17130f', 3, 41); };
const y91 = [0, 1, 2, 3, 4, 5].map((k) => 5.9 + 3 * k);
const n91 = {
  name: 'eyripidou-sachtouri 91', at: AT, seed: 1203, levels: 7, gf: 5.9, fh: 3, back: 0, first: 1, paint: BEIGE, slab: [0.2, BEIGE], worn: 0.35,
  ring: [[...a91, 0], [26.5, 6.5, 0], [...s91, 1], [...c91, 1]],
  frames: { N: { wall: 3 }, S: { wall: 2 }, A: { wall: 3, from: [0, DEEP], to: [nN, DEEP] }, end: { wall: 3, from: [0, 0], to: [0, DEEP] } },
  storeys: { 3: [[nN, 'blind']], 2: [[nS, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.9, 0, 0x9a8a70], ['end', 0, null, -0.8, 5.9, 0, 0x837460], ['S', -DEEP, null, -0.8, 5.9, 0, 0xa79c86]],
  panes: [
    ['N', 0.35, 12.5, 7.35, 8.85, 0.94, BIG, OFFICE, 8, 1],
    ...y91.slice(1).map((y, k) => ['N', 0.7, 12.2, y + 1.1, y + 2.75, 0.04, BIG, OFFICE, 9, k + 2]),
    ...y91.map((y, k) => ['S', 0.9, 15.9, y + 1.1, y + 2.75, 0.04, BIG, OFFICE, 11, k + 1]),
    ['A', 2.3, 6.9, 0.25, 2.45, 0.05, SHOP, CLOTHES, 3], ['A', 7.8, 10.5, 0.1, 2.45, 0.05, SHOP, CLOTHES, 2], ['A', 10.6, 12.7, 0.25, 2.45, 0.05, SHOP, CLOTHES],
    ['S', 7.4, 10.4, 0.1, 3, 0.05, BIG, SMALL, 3], ['S', 10.9, 12.7, 0, 3.4, 0.05, DOOR], ['S', 10.8, 12.8, 4, 5.4, 0.05, BIG, SMALL],
  ],
  boxes: [
    ['N', 0, nN, 5.9, 9.4, 0, 0.9, BEIGE], ['N', 0.3, 12.55, 6.65, 7.35, 0.9, 0.95, BRICK],
    ...y91.slice(1).map((y) => ['N', 0.6, 12.3, y + 0.4, y + 1.1, 0, 0.05, BRICK]), ...y91.map((y) => ['S', 0.8, 16, y + 0.4, y + 1.1, 0, 0.05, BRICK]),
    ['S', 16.15, 16.55, 5.9, 23.9, 0, 0.25, 0xb9ad94], ['N', 0, nN, 23.9, 24.4, -0.3, 0.15, BEIGE], ['S', 0, nS, 23.9, 24.39, -0.3, 0.14, BEIGE],
    ['N', 11.2, nN, -0.8, 3.9, -1.2, 0, BRICKS], ['N', 11.35, nN - 0.05, 3.9, 5.9, -1.15, -0.05, SLATE], ['N', 0.02, 0.65, -0.8, 3.4, -0.7, 0, BRICKS], ['N', 0.02, 0.6, 3.4, 5.9, -0.65, -0.05, SLATE],
    ['N', 0.65, 11.2, 3.25, 3.55, -0.3, 0, 0x6d3d20], ['A', 6.95, 7.75, -0.8, 2.45, 0, 0.12, 0x5a2a22],
    ['S', 3.1, 10.6, 3.08, 3.3, 0, 0.45, 0x77757a], ['S', 10.6, 10.88, -0.8, 3.7, 0, 0.35, 0x83828a], ['S', 12.72, 13, -0.8, 3.7, 0, 0.35, 0x83828a], ['S', 10.6, 13, 3.4, 3.72, 0, 0.36, 0x83828a], ['S', 13, 16.6, 3.38, 3.68, 0, 0.4, 0x2c4a86],
    ['S', 5.3, 6.3, 5.62, 6.28, 0, 0.4, 0xd5d5d0], ['S', 8, 8.9, 5.62, 6.2, 0, 0.4, 0xd5d5d0], ['S', -3.1, 0.2, 5.95, 7.35, 0, 0.05, 0x23407f],
  ],
  floors: [['N', [[0, 0], [nN, 0], [nN, DEEP], [0, DEEP]], 5.88, false, 0x7c7263]],
  cloths: [['N', 0.4, nN, 4.05, 1.3, 0.5, 0x6a3a2a, 0.2], ['S', 0, 3, 4.05, 1.2, 0.5, 0x6a3a2a, 0.2]],
  boards: [
    ['A', 2.3, 12.7, 2.47, 3.4, 0.08, 'es-meng', 0.2], ['A', 0.05, 12.75, 3.42, 5.85, 0.06, 'es-slats'], ['A', 0.75, 2.2, 0, 2.5, 0.06, 'es-black'], ['N', 11.22, nN - 0.02, 0, 3.88, 0.02, 'es-brick'], ['S', 0.02, 1.18, 0, 3.88, 0.02, 'es-brick'],
    ['S', 3.15, 10.55, 3.32, 5.5, 0.06, 'es-bubble'], ['S', 3.4, 7.2, 0, 3.05, 0.06, 'es-violet'], ['S', 13.05, 16.55, 0, 3.36, 0.06, 'es-green'], ['S', 13.05, 16.55, 3.7, 5.5, 0.08, 'es-silver'],
    ['S', -3.08, 0.18, 5.97, 7.33, 0.07, 'es-deaf'], ['S', 5.8, 9.4, 9.1, 9.9, 0.1, 'es-white'], ['N', 12.1, 12.45, 3.05, 3.3, 0.04, 'es-91'],
  ],
  pictures: {
    'es-meng': pic(10.4, 0.93, 66, (g, w, h) => { ground(g, w, h, '#cfc8c4'), says(g, 'MCF', w * 0.055, h * 0.5, w * 0.09, 'brush', h * 0.6, '#9c2430'), says(g, 'MENG FU MAO YI GROUP', w * 0.3, h * 0.13, w * 0.34, 'slab', h * 0.2, '#3a3440'), han(g, '蒙福貿易有限公司', w * 0.34, h * 0.49, w * 0.44, h * 0.46, '#a3222c', 0.13), says(g, 'ΓΥΝΑΙΚΕΙΑ - ΑΝΔΡΙΚΑ ΕΝΔΥΜΑΤΑ', w * 0.34, h * 0.84, w * 0.44, 'slab', h * 0.2, '#a3222c'), says(g, 'ΧΟΝΔΡΙΚΗ', w * 0.72, h * 0.3, w * 0.18, 'slab', h * 0.32, '#3a3440'), scrawl(g, w * 0.63, h * 0.5, w * 0.3, h * 0.42, 9, '#b5222b', 2.5, 5); }),
    'es-slats': pic(12.7, 2.43, 42, (g, w, h) => { ground(g, w, h, '#a18a66'), (g.fillStyle = '#5d4a33'); for (let x = 0; x < w; x += 5) g.fillRect(x, 0, 1.5, h); (g.fillStyle = '#b9b7b8'), g.fillRect(w * 0.62, h * 0.12, w * 0.24, h * 0.8), fat(g, w * 0.26, h * 0.2, w * 0.24, h * 0.66, 4, ['#16302f'], '#d9d6c8', 7), scrawl(g, w * 0.6, h * 0.12, w * 0.27, h * 0.75, 9, '#b3272e', 4, 9), scrawl(g, w * 0.02, h * 0.1, w * 0.07, h * 0.8, 4, '#cbc6bb', 2, 11); }),
    'es-black': pic(1.45, 2.5, 60, shutter('#1d1b1c', '#0c0b0c', (g, w, h) => scrawl(g, w * 0.1, h * 0.2, w * 0.8, h * 0.6, 5, '#a9a6a2', 2, 13))),
    'es-brick': pic(1.6, 3.88, 60, bricks),
    'es-bubble': pic(7.4, 2.18, 66, (g, w, h) => { ground(g, w, h, '#bdb39c'), (g.fillStyle = '#6d6454'); for (let x = 0; x < w; x += 6) g.fillRect(x, 0, 1.5, h); fat(g, w * 0.05, h * 0.16, w * 0.86, h * 0.74, 6, ['#7fb6d6', '#86bfdc', '#8fb4dd', '#b79ad3', '#5fae95', '#74b58a'], '#23364a', 23); }),
    'es-violet': pic(3.8, 3.05, 66, shutter('#46356f', '#33265a', (g, w, h) => { (g.fillStyle = '#57525c'), g.fillRect(0, 0, w, h * 0.12), fat(g, w * 0.06, h * 0.22, w * 0.88, h * 0.64, 4, ['#b9b3c9'], '#2c2150', 29); })),
    'es-green': pic(3.5, 3.36, 56, shutter('#8b84a4', '#6a6386', (g, w, h) => { fat(g, w * 0.02, h * 0.05, w * 0.96, h * 0.4, 4, ['#4d9a83', '#7a8f5a', '#5ba5a0'], '#4a6a6a', 31), fat(g, w * 0.04, h * 0.45, w * 0.92, h * 0.48, 4, ['#6a54a0', '#c4bfd2', '#8266a8'], '#2e2752', 37); })),
    'es-silver': pic(3.5, 1.8, 60, (g, w, h) => { ground(g, w, h, '#c3c2cb'), fat(g, w * 0.08, h * 0.15, w * 0.84, h * 0.66, 5, ['#c9c8d2'], '#1f1d26', 43); }),
    'es-deaf': pic(3.26, 1.36, 90, (g, w, h) => { ground(g, w, h, '#23407f'), says(g, 'ΚΕΝΤΡΟ ΚΩΦΩΝ ΕΛΛΑΔΟΣ', w * 0.5, h * 0.36, w * 0.9, 'plain', h * 0.22, '#e8ebf2'), says(g, '1ος ΟΡΟΦΟΣ', w * 0.7, h * 0.72, w * 0.4, 'plain', h * 0.15, '#d5dae8'); }),
    'es-white': pic(3.6, 0.8, 40, (g, w, h) => { ground(g, w, h, '#d6dad6'), lines(g, w * 0.08, h * 0.35, w * 0.84, h * 0.3, 16, '#5c7a78', 3); }),
    'es-91': pic(0.35, 0.25, 120, (g, w, h) => { ground(g, w, h, '#28477f'), says(g, '91', w / 2, h * 0.54, w, 'plain', h * 0.75, '#eef0f4'); }),
  },
  glows: [['A', 8.5, 1.4, 2.6, 4, 2.4, 1.2]],
};

// ---- the violet house
const VIOLET = 0x5f5a8c, WHITE = 0xcfcdd2, c86 = [-5.75, -3.1], e86 = [5.8, -9.6], n86 = [-14.7, -16.1], nV = far(e86, c86), nW = far(c86, n86);
const IRON = 0x2b2a33;
const violet = {
  name: 'eyripidou-sachtouri violet', at: AT, seed: 7186, levels: 2, gf: 3.7, fh: 3.5, back: 0, first: 1, paint: WHITE, slab: [0.2, VIOLET], worn: 0.3,
  // The map has this corner 1.2 m further out than the photos, where the pavement is wide enough for the big tree.
  ring: [[...e86, 1], [...c86, 1], [...n86, 0], [-4, -22.2, 2], [-2.7, -20.1, 2], [-0.9, -21.2, 0]],
  frames: { V: { wall: 0 }, W: { wall: 1 } },
  storeys: { 0: [[nV, 'blind']], 1: [[nW, 'blind']] },
  plain: [['V', 0, null, -0.8, 3.7, 0, 0xc9c6c8], ['W', 0, null, -0.8, 3.7, 0, 0xc9c6c8]],
  panes: [
    ['V', 1.1, 2.4, 3.8, 6, 0.04, BIG, OFFICE, 2, 1], ['V', 10.9, 12.2, 3.8, 6, 0.04, BIG, OFFICE, 2, 1], ['V', 5.4, 6.5, 4.5, 6.1, 1.14, BIG, OFFICE, 1, 1], ['V', 7.8, 8.9, 4.5, 6.1, 1.14, BIG, OFFICE, 1, 1],
    ['W', 1.2, 2.5, 3.8, 6, 0.04, BIG, OFFICE, 2, 1], ['W', 4.3, 5.6, 3.8, 6, 0.04, BIG, OFFICE, 2, 1], ['W', 7.9, 9, 4.5, 6.1, 1.14, BIG, OFFICE, 1, 1], ['W', 10.1, 11.2, 4.5, 6.1, 1.14, BIG, OFFICE, 1, 1], ['W', 13.4, 14.7, 3.8, 6, 0.04, BIG, OFFICE, 2, 1],
    ['V', 7, 9.4, 0.1, 2.5, 0.05, SHOP, CLOTHES, 2], ['W', 12.5, 14.6, 0.05, 2.45, 0.05, SHOP, CLOTHES, 2], 
  ],
  boxes: [
    ['V', -1.1, nV, 3.42, 3.75, 0, 1.1, VIOLET], ['W', 0, nW, 3.42, 3.75, 0, 1.1, VIOLET], ['V', -0.9, nV, 3, 3.12, 0, 0.9, VIOLET], ['W', 5.5, nW, 3, 3.12, 0, 0.9, VIOLET],
    ['V', 4.6, 9.7, 3.75, 7.75, -0.3, 1.1, VIOLET], ['W', 7, 12.2, 3.75, 7.75, -0.3, 1.1, VIOLET], ['V', 0, nV, 7.2, 7.5, -0.25, 0.08, WHITE], ['W', 0, nW, 7.2, 7.49, -0.25, 0.07, WHITE],
    ['W', 5.65, 6, -0.8, 2.85, 0, 0.28, 0x8c7644], ['W', 7.5, 7.85, -0.8, 2.85, 0, 0.28, 0x8c7644], ['W', 5.4, 8.1, -0.8, 0.12, 0, 0.55, 0x3b3638], ['W', 8.15, 9, 2, 2.6, 0, 0.35, 0xd8d8d4], ['V', 2.8, 3.6, 3.75, 4.4, 0.05, 0.4, 0xd8d8d4], ['W', 5.75, 6.5, 5, 5.6, 0, 0.35, 0xd8d8d4],
    ['W', 5.5, 8.1, 2.88, 3.7, 1.1, 1.16, 0x4a181e],
  ],
  rails: [['V', -1.05, 4.6, 3.75, 0.85, 1.04, 'bars', IRON], ['V', 9.7, nV, 3.75, 0.85, 1.04, 'bars', IRON], ['W', 0.05, 7, 3.75, 0.85, 1.04, 'bars', IRON], ['W', 12.2, nW + 1.05, 3.75, 0.85, 1.04, 'bars', IRON]],
  cloths: [['W', 0, 5.4, 3.35, 1.4, 0.4, 0x25232c, 0.2]],
  boards: [['V', 0.35, 6.1, 2.5, 2.97, 0.07, 'es-weilong', 0.05], ['V', 0.5, 6.1, 0, 2.48, 0.06, 'es-pink'], ['V', 9.7, 13, 0, 2.48, 0.06, 'es-end'], ['W', 0.05, 5.4, 0, 2.95, 0.06, 'es-shuts'], ['W', 7.95, 12.4, 0, 2.45, 0.06, 'es-wings'], ['W', 8.2, 14.7, 2.47, 2.98, 0.38, 'es-veron', 0.25], ['W', 5.52, 8.08, 2.9, 3.68, 1.19, 'es-ktv', 0.35], ['W', 6.02, 7.48, 0.12, 2.85, 0.07, 'es-door']],
  street: [['clear', 'W', 9.6, 2.2, 1.5, 'tree'], ['mulberry', 'W', 9.6, 2.3, 1.6], ['scooter', 'W', 8.3, 1.3, 70]],
  pictures: {
    'es-weilong': pic(5.75, 0.47, 100, (g, w, h) => { ground(g, w, h, '#c6c2b8'), han(g, '威龍进出口贸易公司', w * 0.4, h * 0.52, w * 0.68, h * 0.78, '#1d1c20', 0.12), says(g, 'VERON', w * 0.87, h * 0.52, w * 0.22, 'brush', h * 0.7, '#1d1c20'); }),
    'es-pink': pic(5.6, 2.48, 82, (g, w, h, m) => { ground(g, w, h, '#cdc8ca'), slats(g, 0, 0, m * 2.6, h, '#a9a7ad', '#8b8992'), fat(g, m * 0.2, h * 0.3, m * 2.2, h * 0.42, 4, ['#a9a9b5'], '#3e53a8', 51), scrawl(g, m * 0.4, h * 0.1, m * 1.8, h * 0.16, 6, '#22202a', 3, 53), fat(g, m * 2.9, h * 0.42, m * 2.6, h * 0.42, 4, ['#d99fb0'], '#b52f55', 57), scrawl(g, m * 2.9, h * 0.08, m * 2.5, h * 0.3, 8, '#8a6fb5', 3, 59); }),
    'es-end': pic(3.3, 2.48, 62, (g, w, h, m) => { ground(g, w, h, '#c4c1c3'), (g.fillStyle = '#77767c'), g.fillRect(m * 1.5, m * 0.2, m * 0.95, h), (g.strokeStyle = '#55545a'), (g.lineWidth = 2), g.strokeRect(m * 1.58, m * 0.3, m * 0.79, h), scrawl(g, m * 0.15, m * 0.5, m * 1.2, m * 1.1, 5, '#a83545', 3, 131), scrawl(g, m * 2.5, m * 0.9, m * 0.7, m * 0.8, 4, '#2a2830', 3, 137); }),
    'es-shuts': pic(5.35, 2.95, 74, (g, w, h, m) => {
      ground(g, w, h, '#c3c0c4'), (g.fillStyle = '#d8d5d0'), g.fillRect(4, 4, m * 0.85, m * 1.05), lines(g, 10, m * 0.2, m * 0.7, m * 0.12, 4, '#6b6a70', 5), lines(g, 10, m * 0.5, m * 0.7, m * 0.2, 3, '#a8343a', 6), scrawl(g, 6, m * 1.3, m * 0.75, m * 1.4, 5, '#25232b', 2.5, 61);
      (g.fillStyle = '#322e36'), g.fillRect(m * 1, 0, w, m * 0.62), lines(g, m * 1.4, m * 0.12, m * 3.4, m * 0.36, 5, '#a3282f', 8);
      slats(g, m * 1.1, m * 0.65, m * 1.6, h, '#a7a5a4', '#86848a'), fat(g, m * 1.25, m * 1.5, m * 1.3, m * 0.95, 2, ['#b2a24a'], '#1d1b1f', 67), scrawl(g, m * 1.2, m * 0.8, m * 1.4, m * 0.5, 5, '#1f1d22', 3, 69);
      slats(g, m * 3.2, m * 0.65, m * 2.05, h, '#a7a5a4', '#86848a'), fat(g, m * 3.35, m * 1.1, m * 1.75, m * 1.4, 3, ['#7a3568', '#8c3f70', '#3f7580'], '#201c3c', 71);
    }),
    'es-wings': pic(4.45, 2.45, 88, (g, w, h, m) => {
      ground(g, w, h, '#c9c9cc'), scrawl(g, m * 0.1, m * 0.35, m * 1.9, m * 0.6, 5, '#2b2930', 4, 73), scrawl(g, m * 0.1, m * 1, m * 1.8, m * 0.35, 5, '#5fa9c4', 4, 79), fat(g, m * 0.1, m * 1.45, m * 2.3, m * 0.75, 6, ['#cfc9d6'], '#7a3f96', 83);
      for (const s of [-1, 1]) for (let k = 0; k < 8; k++) { g.save(), g.translate(m * 3.4 + s * m * 0.14, m * 1.5), g.rotate(s * (0.12 + k * 0.17)), (g.fillStyle = k % 2 ? '#1f6f76' : '#2f8d8f'), g.beginPath(), g.ellipse(0, -m * (0.5 - k * 0.02), m * 0.075, m * (0.55 - k * 0.035), 0, 0, 7), g.fill(), g.restore(); }
      (g.fillStyle = '#46757c'); const r = dice(9); for (let k = 0; k < 26; k++) g.fillRect(m * (2.6 + 1.6 * r()), m * (0.1 + 1.9 * r()), 3, 3);
    }),
    'es-veron': pic(6.5, 0.51, 90, (g, w, h) => { ground(g, w, h, '#17161b'), han(g, '威龍', w * 0.13, h * 0.42, w * 0.16, h * 0.66, '#dcdbe0', 0.12), lines(g, w * 0.07, h * 0.8, w * 0.13, h * 0.12, 8, '#a9a8b0', 4), says(g, 'VERON', w * 0.66, h * 0.5, w * 0.36, 'brush', h * 0.86, '#3f9fc0'); }),
    'es-door': pic(1.46, 2.73, 70, (g, w, h, m) => { ground(g, w, h, '#1b191b'), (g.strokeStyle = '#5a5450'), (g.lineWidth = 4), g.strokeRect(5, 5, w / 2 - 6, h - 10), g.strokeRect(w / 2 + 1, 5, w / 2 - 6, h - 10), (g.lineWidth = 1.5); for (const x of [0.27, 0.73]) for (let k = 0; k < 6; k++) g.beginPath(), g.ellipse(w * x, m * (0.4 + 0.38 * k), m * 0.2, m * 0.15, 0, 0, 7), g.stroke(); (g.fillStyle = '#cfcac0'), g.fillRect(w * 0.56, h * 0.36, w * 0.2, h * 0.09); }),
    'es-ktv': pic(2.56, 0.78, 130, (g, w, h) => { ground(g, w, h, '#5f1a23'), says(g, 'Restaurant', w * 0.55, h * 0.14, w * 0.5, 'brush', h * 0.2, '#e6d9b0'), han(g, '蓝月亮', w * 0.21, h * 0.47, w * 0.36, h * 0.38, '#e9e6ea', 0.12), says(g, 'KTV', w * 0.53, h * 0.48, w * 0.24, 'plain', h * 0.38, '#e9e6ea'), han(g, '酒楼', w * 0.81, h * 0.47, w * 0.26, h * 0.38, '#e9e6ea', 0.12), says(g, 'BLUE MOON KTV RESTAURANT', w * 0.5, h * 0.8, w * 0.92, 'plain', h * 0.15, '#e6e0e0'); }),
  },
  glows: [['W', 13.5, 1.2, 2.4, 2.4, 2, 1]],
};

// ---- the red and white row of shops
const PINK = 0x9e3a48, CHALK = 0xd6d2ca, e94 = [19.9, -17.7], nR = far(e94, e86);
const row = {
  name: 'eyripidou-sachtouri row', at: AT, seed: 7194, levels: 2, gf: 3.6, fh: 3.1, back: 0, first: 1, paint: CHALK, slab: [0.2, CHALK], worn: 0.3,
  ring: [[...e94, 1], [...e86, 0], [-2.1, -23.3, 0], [1.1, -25.1, 2], [3.9, -20.3, 2], [14.8, -26.5, 0]],
  frames: { R: { wall: 0 } },
  storeys: { 0: [[nR, 'blind']] },
  plain: [['R', 0, null, -0.8, 3.6, 0, CHALK]],
  panes: [
    ...[[0.3, 1.6], [2, 3.3], [3.7, 5.1]].map(([a, z]) => ['R', a, z, 4.45, 5.3, 0.07, BIG, SMALL, 2, 1]), ['R', 7, 8.6, 4.2, 5.5, 0.07, BIG, SMALL, 1, 1], ['R', 10.9, 11.6, 4.4, 5.3, 0.05, BIG, SMALL, 1, 1], ['R', 12.2, 13.2, 4.3, 5.3, 0.05, BIG, SMALL, 3, 1], ['R', 13.9, 15.3, 4.3, 5.3, 0.05, BIG, SMALL, 4, 1],
    ['R', 6.75, 7.7, 0, 2.75, 0.05, DOOR], ['R', 12.4, 15.5, 0.05, 2.8, 0.05, SHOP, SMALL, 3],
  ],
  boxes: [
    ['R', 0.05, 5.4, 4.2, 5.55, 0, 0.05, PINK], ['R', 6.8, 8.8, 4, 5.7, 0, 0.05, PINK], ['R', 0, 0.12, -0.8, 6.7, 0, 0.12, PINK], ['R', 0.12, nR, 6.7, 7, -0.25, 0.1, CHALK], ['R', 2.3, 13, 6.3, 6.45, 0, 0.8, 0xbdb9b0], ['R', 6.1, 9.4, 3.42, 3.6, 0, 0.15, PINK],
    ['R', 3.02, 3.38, -0.8, 3.1, 0, 0.12, PINK], ['R', 5.95, 6.68, -0.8, 3.1, 0, 0.12, PINK], ['R', 8.55, 9.3, -0.8, 3.1, 0, 0.12, PINK], ['R', 9.7, 10.6, 4.3, 5, 0, 0.4, 0xdcdcd6],
  ],
  cloths: [['R', 0.2, 6.1, 3.35, 1, 0.3, 0xc3bba8, 0.12], ['R', 6.1, 12.1, 3.4, 1.2, 0.35, 0xc4a98c, 0.2], ['R', 12.2, 15.9, 3, 1.5, 0.45, 0xc9c2b2, 0.15], ['R', 6.95, 8.65, 5.5, 0.6, 0.6, 0xa89878]],
  boards: [['R', 0.15, 3, 0, 2.95, 0.06, 'es-rust'], ['R', 3.4, 5.93, 0, 2.95, 0.06, 'es-leaf'], ['R', 9.35, 11.45, 0, 2.95, 0.06, 'es-teal'], ['R', 11.5, 12.3, 0, 2.6, 0.06, 'es-redline'], ['R', 9.6, 11.8, 3.62, 4.2, 0.06, 'es-lost'], ['R', 12.1, 15.8, 3.05, 3.65, 0.1, 'es-script', 0.1]],
  street: [...[4, 6.8, 9.5, 12.2].map((u) => ['bollard', 'R', u, 2.4])],
  pictures: {
    'es-rust': pic(2.85, 2.95, 62, shutter('#a58a68', '#7d6549', (g, w, h) => { fat(g, w * 0.08, h * 0.35, w * 0.84, h * 0.4, 4, ['#a58f74'], '#4b578c', 91); })),
    'es-leaf': pic(2.53, 2.95, 62, shutter('#77736a', '#57544d', (g, w, h) => { scrawl(g, w * 0.1, h * 0.1, w * 0.8, h * 0.3, 5, '#1e1d1c', 3, 93), fat(g, w * 0.06, h * 0.45, w * 0.88, h * 0.4, 4, ['#8fae98'], '#2d5a45', 97); })),
    'es-teal': pic(2.1, 2.95, 62, shutter('#2d2926', '#1a1715', (g, w, h) => { fat(g, w * 0.05, h * 0.42, w * 0.9, h * 0.42, 3, ['#3f9aa0', '#4fae62'], '#12201c', 101); })),
    'es-redline': pic(0.8, 2.6, 60, (g, w, h) => { ground(g, w, h, '#cfcac2'), scrawl(g, w * 0.1, h * 0.25, w * 0.8, h * 0.6, 5, '#b52a34', 3, 103); }),
    'es-lost': pic(2.2, 0.58, 70, (g, w, h) => { ground(g, w, h, '#d9d6cf'), lines(g, w * 0.08, h * 0.15, w * 0.84, h * 0.35, 9, '#77766f', 12), lines(g, w * 0.12, h * 0.65, w * 0.7, h * 0.16, 11, '#96948c', 14); }),
    'es-script': pic(3.7, 0.6, 80, (g, w, h) => { ground(g, w, h, '#d8cfbc'), (g.strokeStyle = '#6a4a3a'), (g.lineWidth = 3), g.strokeRect(4, 4, w - 8, h - 8), scrawl(g, w * 0.2, h * 0.25, w * 0.58, h * 0.5, 7, '#6b2f2a', 3.5, 107); }),
  },
  glows: [['R', 14, 1.2, 2.4, 2.4, 2, 1]],
};

// ---- the old house with the green doors. The photos have it some three metres longer than the map: four axes drawn closer together.
const nM = 10.17, axes = [2.05, 4.6, 7, 9.15];
const oldGround = (g, w, h, m) => {
  const Y = (y) => h - y * m; ground(g, w, h, '#98959a'); (g.fillStyle = 'rgba(70,65,85,.35)'); for (let y = 1.9; y < 5.6; y += 0.42) g.fillRect(0, Y(y), w, 1.5);
  (g.fillStyle = '#b8b4bd'), g.fillRect(0, Y(1.55), w, m * 0.12); const r = dice(15); for (let k = 0; k < 16; k++) (g.fillStyle = k % 2 ? '#c9b094' : '#c2bfc5'), g.fillRect(w * r(), Y(5.4 * r()), m * (0.1 + 0.3 * r()), m * (0.1 + 0.3 * r()));
  const arch = (u, a, low, top, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo((u - a / 2) * m, Y(low)), g.lineTo((u - a / 2) * m, Y(top - 0.3)), g.quadraticCurveTo(u * m, Y(top + 0.3), (u + a / 2) * m, Y(top - 0.3)), g.lineTo((u + a / 2) * m, Y(low)), g.fill(); };
  for (const u of [axes[0], axes[2]]) {
    arch(u, 1.15, 1.6, 5.2, '#d8b48f'), (g.fillStyle = '#1f3a30'), g.fillRect((u - 0.58) * m, Y(4.1), 1.16 * m, 2.5 * m), (g.fillStyle = '#8d979c'), g.fillRect((u - 0.48) * m, Y(4), 0.96 * m, 2.4 * m), (g.fillStyle = '#c5c3bd'), g.fillRect((u - 0.4) * m, Y(3.7), 0.6 * m, 1 * m);
    (g.fillStyle = '#b3aeb0'), g.fillRect((u - 0.42) * m, Y(1.25), 0.84 * m, 1.25 * m), (g.strokeStyle = '#6f6a70'), (g.lineWidth = 1.5), g.strokeRect((u - 0.42) * m, Y(1.25), 0.84 * m, 1.25 * m), scrawl(g, (u + 0.6) * m, Y(1.2), 0.65 * m, 0.7 * m, 3, '#1e1c22', 2, 111 + Math.round(u));
  }
  const door = (u, a, top, glass) => {
    (g.fillStyle = '#1c3a2c'), g.fillRect((u - a / 2) * m, Y(top), a * m, top * m), (g.strokeStyle = '#0e2219'), (g.lineWidth = 2);
    for (const s of [-1, 0]) for (const [y, b] of [[top - 0.2, top * 0.5], [top * 0.42, top * 0.34]]) g.strokeRect((u + (s * a) / 2 + 0.1) * m, Y(y), (a / 2 - 0.2) * m, b * m);
    (g.strokeStyle = '#7f8b7c'), (g.lineWidth = 1); for (const s of [-1, 0]) for (let k = 0; k < 6; k++) g.beginPath(), g.arc((u + s * (a / 2) + a / 4) * m, Y(top * 0.55 + k * 0.28), 0.12 * m, 0, 7), g.stroke();
    if (glass) arch(u, a, top + 0.1, 5.25, '#4d5248');
  };
  (g.fillStyle = '#d7d2cb'), g.fillRect((axes[1] - 0.98) * m, Y(5.5), 1.96 * m, 5.5 * m), door(axes[1], 1.35, 3.85);
  arch(axes[3], 1.85, 0, 5.55, '#b9ada1'), arch(axes[3], 1.45, 0, 5.3, '#8f8378'), door(axes[3], 1.25, 3.75, true);
};
const oldUpper = (g, w, h, m) => {
  const Y = (y) => h - y * m; ground(g, w, h, '#b7a387'); const r = dice(19); for (let k = 0; k < 26; k++) (g.fillStyle = ['rgba(90,72,55,.22)', 'rgba(215,200,175,.4)'][k % 2]), g.fillRect(w * r(), h * r(), m * 0.5 * r(), m * 0.9 * r());
  for (const u of axes) {
    (g.fillStyle = '#cdbda2'), g.fillRect((u - 0.85) * m, Y(3.75), 1.7 * m, 3.7 * m), (g.fillStyle = '#d8cab0'), g.fillRect((u - 1) * m, Y(3.95), 2 * m, 0.25 * m), g.beginPath(), g.moveTo((u - 0.95) * m, Y(3.95)), g.lineTo(u * m, Y(4.35)), g.lineTo((u + 0.95) * m, Y(3.95)), g.fill();
    (g.fillStyle = '#8d7c66'), g.fillRect((u - 0.58) * m, Y(3.4), 1.16 * m, 3.1 * m), (g.fillStyle = '#4c4a44'), g.fillRect((u - 0.48) * m, Y(3), 0.96 * m, 2.6 * m), (g.fillStyle = '#a3947c'), g.fillRect((u - 0.04) * m, Y(3), 0.08 * m, 2.6 * m), g.fillRect((u - 0.48) * m, Y(1.9), 0.96 * m, 0.07 * m);
  }
};
const old = {
  name: 'eyripidou-sachtouri old', at: AT, seed: 1206, levels: 2, gf: 5.7, fh: 5, back: 0, first: 1, paint: 0xb7a387, slab: [0.25, 0xc4b498], worn: 0.6,
  ring: [[...a91, 1], [24.7, -11.4, 0], [33, -0.7, 2], [31.1, 0.4, 2], [33.5, 5.1, 0], [28.5, 7.6, 2], [26.2, 3.3, 2], [24.8, 4.5, 0]],
  frames: { M: { wall: 0 } },
  storeys: { 0: [[far(a91, [24.7, -11.4]), 'blind']] },
  plain: [['M', 0, null, -0.8, 5.7, 0, 0x98959a]],
  panes: [], glows: [],
  boxes: [['M', 0, nM, 5.6, 5.8, 0, 0.15, 0xc4b498], ['M', 3.1, 6.1, 5.65, 5.85, 0.15, 1.15, 0xcbbda2], ['M', 3.3, 3.55, 5.2, 5.65, 0, 0.8, 0xb7a387], ['M', 5.65, 5.9, 5.2, 5.65, 0, 0.8, 0xb7a387], ['M', 0, nM, 10.2, 10.45, 0, 0.25, 0xc4b498], ['M', 0, nM, 10.45, 10.75, -0.2, 0.5, 0xcfc0a4],
    ['M', axes[0] - 0.8, axes[0] + 0.8, 1.42, 1.56, 0, 0.35, 0xb8b4bd], ['M', axes[2] - 0.8, axes[2] + 0.8, 1.42, 1.56, 0, 0.35, 0xb8b4bd], ['M', 3.6, 5.6, 3.95, 5.35, 0, 0.12, 0x54483a]],
  rails: [['M', axes[0] - 0.78, axes[0] + 0.78, 1.56, 0.95, 0.32, 'ornate', 0x1c1a1b], ['M', axes[2] - 0.78, axes[2] + 0.78, 1.56, 0.95, 0.32, 'ornate', 0x1c1a1b], ['M', 3.15, 6.05, 5.85, 1, 1.1, 'ornate', 0x1c1a1b]],
  boards: [['M', 0.02, nM, 0, 5.58, 0.04, 'es-oldground'], ['M', 0.02, nM, 5.82, 10.18, 0.04, 'es-oldupper'], ['M', 3.62, 5.58, 3.97, 5.33, 0.15, 'es-marsal', 0.15]],
  pictures: {
    'es-oldground': pic(nM - 0.02, 5.58, 55, oldGround), 'es-oldupper': pic(nM - 0.02, 4.36, 40, oldUpper),
    'es-marsal': pic(1.96, 1.36, 110, (g, w, h) => { ground(g, w, h, '#54483a'), says(g, 'M', w * 0.4, h * 0.3, w * 0.3, 'brush', h * 0.42, '#d8a63c'), says(g, 'RSAL', w * 0.68, h * 0.38, w * 0.34, 'plain', h * 0.18, '#eae6de'), (g.fillStyle = '#c99a3c'), g.fillRect(w * 0.03, h * 0.58, w * 0.94, h * 0.14), says(g, 'ΧΟΝΔΡΙΚΟ ΕΜΠΟΡΙΟ ΥΠΟΔΗΜΑΤΩΝ', w * 0.5, h * 0.655, w * 0.88, 'plain', h * 0.09, '#2a241c'), says(g, 'ΓΥΝΑΙΚΕΙΑ • ΑΝΔΡΙΚΑ • ΠΑΙΔΙΚΑ', w * 0.5, h * 0.82, w * 0.86, 'plain', h * 0.08, '#eae6de'); }),
  },
};

// ---- the white office block with the letters on its roof
const PALE = 0xcbc8c0, n70 = [-22.8, -30.2], nO = far(n86, n70), y70 = [0, 1, 2, 3, 4].map((k) => 4.9 + 3.1 * k), NIGHT = 0x2b3350;
const office = {
  name: 'eyripidou-sachtouri office', at: AT, seed: 7170, levels: 6, gf: 4.9, fh: 3.1, back: 0, first: 1, paint: PALE, slab: [0.2, PALE], worn: 0.25,
  ring: [[-2.6, -41.7, 2], [0.2, -36.8, 2], [-2.5, -35.3, 2], [2.8, -26.1, 0], [...n86, 1], [...n70, 0]],
  frames: { O: { wall: 4 } },
  storeys: { 4: [[nO, 'blind']] },
  plain: [['O', 0, null, -0.8, 4.9, 0, 0xaaa69f]],
  panes: [...y70.flatMap((y, k) => [[0.7, 5.3], [5.9, 10.5], [11.1, 15.6]].map(([a, z]) => ['O', a, z, y + 0.75, y + 2.6, 0.05, BIG, OFFICE, 4, k + 1])), ['O', 1.3, 10.7, 0.1, 2.75, 0.05, SHOP, CLOTHES, 6]],
  boxes: [
    ...[[0, 0.6], [5.4, 5.8], [10.6, 11], [15.7, nO]].map(([a, z]) => ['O', a, z, 4.9, 20.4, 0, 0.45, PALE]), ...y70.map((y) => ['O', 0, nO, y - 0.1, y + 0.15, 0, 0.6, 0xd6d3ca]), ['O', 0, nO, 20.4, 20.7, -0.3, 1, 0xd0cdc4],
    ['O', 0.05, 1, -0.8, 4.75, 0, 0.15, 0xc29a90], ['O', 11.05, 11.8, -0.8, 4.75, 0, 0.12, 0xb9b6b0], ['O', 10.9, 11.7, 3.4, 4.1, 0.12, 0.5, 0xd5d5d0], ['O', 0.3, 11.2, y70[4] + 2.62, y70[4] + 3, 0.45, 0.58, NIGHT], ['O', 0.3, 9.4, y70[3] + 2.35, y70[3] + 2.75, 0.45, 0.58, NIGHT], ['O', 0.3, 5.2, y70[2] + 2.35, y70[2] + 2.75, 0.45, 0.58, NIGHT],
    ['O', 0.5, 7.3, 20.7, 22.2, 0.2, 0.3, 0xd3d6dc],
  ],
  cloths: [['O', 1.2, 10.8, 3.2, 0.8, 0.3, 0x3c4860, 0.2]],
  boards: [['O', 1.1, 10.8, 3.3, 4.75, 0.08, 'es-teals', 0.05], ['O', 11.9, 15, 0, 2.9, 0.06, 'es-yellow'], ['O', 15.1, 16.1, 0, 2.5, 0.06, 'es-grey'], ['O', 0.52, 7.28, 20.72, 22.18, 0.33, 'es-sbie', 0.2], ['O', 2.6, 4.4, y70[2] + 2.37, y70[2] + 2.73, 0.6, 'es-optics']],
  street: [['clear', 'O', 10, 2.4, 1.5, 'tree'], ['clear', 'O', 15.5, 2.4, 1.5, 'tree'], ['mulberry', 'O', 10, 2.4, 1.1], ['mulberry', 'O', 15.6, 2.4, 1.1], ['scooter', 'O', 11.6, 1.2, 80], ['scooter', 'O', 13.4, 1.2, 80]],
  pictures: {
    'es-teals': pic(9.7, 1.45, 64, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4d8488'), f.addColorStop(1, '#a9b8b5'), (g.fillStyle = f), g.fillRect(0, 0, w, h), han(g, '贸易公司', w * 0.62, h * 0.4, w * 0.42, h * 0.5, '#a94a48', 0.13), lines(g, w * 0.18, h * 0.2, w * 0.2, h * 0.42, 2, '#a94a48', 21), lines(g, w * 0.22, h * 0.76, w * 0.5, h * 0.12, 22, '#39525a', 22); }),
    'es-yellow': pic(3.1, 2.9, 64, shutter('#a5a3a0', '#84827f', (g, w, h) => { fat(g, w * 0.05, h * 0.35, w * 0.9, h * 0.38, 5, ['#c0962c'], '#33290f', 121), scrawl(g, w * 0.05, h * 0.75, w * 0.9, h * 0.2, 7, '#26242a', 3, 123); })),
    'es-grey': pic(1, 2.5, 60, (g, w, h) => { ground(g, w, h, '#a19fa4'), scrawl(g, w * 0.1, h * 0.2, w * 0.8, h * 0.65, 5, '#26242b', 3, 127); }),
    'es-sbie': pic(6.76, 1.46, 50, (g, w, h) => { ground(g, w, h, '#d3d6dc'), says(g, 'ΣΒΙΕ', w * 0.6, h * 0.54, w * 0.7, 'plain', h * 0.95, '#2c3f86', 800), g.save(), g.translate(w * 0.13, h * 0.5), g.rotate(0.75), (g.fillStyle = '#3b3150'), g.fillRect(-h * 0.32, -h * 0.32, h * 0.64, h * 0.64), g.restore(); }),
    'es-optics': pic(1.8, 0.36, 60, (g, w, h) => { ground(g, w, h, '#2b3350'), says(g, 'ΟΠΤΙΚΗ', w / 2, h * 0.55, w * 0.9, 'plain', h * 0.7, '#cfd3e0'); }),
  },
  glows: [['O', 6, 1.2, 2.6, 5, 2.2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_24': { 1203: n91, 7186: violet, 7194: row, 1206: old, 7170: office } };
