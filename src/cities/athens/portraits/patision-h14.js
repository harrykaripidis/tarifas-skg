// The terracotta office with the stepped glass on Πατησίων. Measured on Mapillary 1194628551353353 and 1611057352611494 (April 2022), 378695270746473 and 265741309075681 (February 2022), 996426681708505 and 2857632531084156.
// The photos stand about 3 m off along the avenue against the map: every u is taken from the edge of the house in the photo, not from the red line.
import { BIG, CAFE, DOOR, MARKET, OFFICE, SHOP, ground, says } from './draw.js';

const AT = [-166, -2450];
const TERRA = 0x9d5441, BASE = 0x84403a, LEDGE = 0xcbab9a, SLAB = 0xc2beb6, GREY = 0x77746f;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Blue curtain wall, two rows of panes to the storey. */
const glass = (cols, rows, seed) => (g, w, h) => {
  const r = dice(seed), f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, '#5f97cc'), f.addColorStop(1, '#3d6c9c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let i = 0; i < cols; i++) for (let k = 0; k < rows; k++) (g.fillStyle = r() < 0.5 ? `rgba(190,215,235,${0.22 * r()})` : `rgba(25,50,80,${0.25 * r()})`), g.fillRect((w * i) / cols, (h * k) / rows, w / cols, h / rows);
  g.fillStyle = '#2f4a63'; for (let i = 0; i <= cols; i++) g.fillRect((w * i) / cols - 1, 0, 2, h); for (let k = 0; k <= rows; k++) g.fillRect(0, (h * k) / rows - 1, w, 2);
};

function sign(g, w, h) {
  ground(g, w, h, '#3a3a3b'); const m = w / 13;
  (g.fillStyle = '#27324f'), g.fillRect(m * 0.6, h * 0.2, m * 3.4, h * 0.6);
  says(g, 'Ελληνική Αλυσίδα', m * 2.5, h * 0.37, m * 2.8, 'plain', h * 0.24, '#b9c3da'), says(g, 'Σούπερ Μάρκετ', m * 2.5, h * 0.64, m * 2.8, 'plain', h * 0.24, '#b9c3da');
  (g.strokeStyle = '#d9d6cf'), (g.lineWidth = 3), g.beginPath(), g.arc(m * 5.65, h * 0.5, h * 0.42, 0, 7), g.stroke(), says(g, 'M', m * 5.65, h * 0.53, h * 0.6, 'plain', h * 0.55, '#d9d6cf', 800);
  says(g, 'MARKET IN', m * 8.2, h * 0.52, m * 3.4, 'plain', h * 0.68, '#c8252b', 800);
  (g.fillStyle = '#27324f'), g.fillRect(m * 10.15, h * 0.28, m * 2.75, h * 0.44), says(g, '...για φθηνές αγορές', m * 11.5, h * 0.5, m * 2.6, 'plain', h * 0.28, '#e4e6ec');
}
function cafe(g, w, h) {
  ground(g, w, h, '#1c1c1b'), (g.strokeStyle = '#a9a59b'), (g.lineWidth = 2), g.strokeRect(5, 5, w - 10, h - 10);
  says(g, 'Καλημέρα', w * 0.58, h * 0.36, w * 0.66, 'comic', h * 0.42, '#d8d4c8'), says(g, 'break time', w * 0.58, h * 0.73, w * 0.5, 'plain', h * 0.2, '#d8d4c8');
}
/** Offers stuck on the glass, and under them the grey oval with the addresses of the shop, which cannot be read. */
function offers(g, w, h) {
  ground(g, w, h, '#4a4b4c'); const r = dice(9);
  for (let k = 0; k < 6; k++) {
    const x = w * (0.02 + 0.163 * k), a = w * 0.145; (g.fillStyle = '#ddd8cc'), g.fillRect(x, h * 0.06, a, h * 0.42);
    for (let i = 0; i < 9; i++) (g.fillStyle = ['#b8392f', '#c79a3b', '#7d8c5a', '#8d5a48'][Math.floor(r() * 4)]), g.fillRect(x + a * (0.08 + 0.3 * (i % 3)), h * (0.09 + 0.13 * Math.floor(i / 3)), a * 0.22, h * 0.08);
  }
  (g.fillStyle = '#75787a'), g.beginPath(), g.ellipse(w * 0.46, h * 0.76, w * 0.4, h * 0.2, 0, 0, 7), g.fill();
  g.fillStyle = '#d5d6d6'; for (const [x, y] of [[0.2, 0.69], [0.5, 0.69], [0.2, 0.8], [0.5, 0.8]]) g.fillRect(w * x, h * y, w * 0.22, h * 0.03);
}
function orange(g, w, h) { // the photographed face on this poster is left out
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#d9cdb8'), f.addColorStop(1, '#c98a56'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#f09a1e'), g.beginPath(), g.arc(w * 0.6, h * 0.28, w * 0.2, 0, 7), g.fill(), (g.fillStyle = '#e8b23a'), g.fillRect(w * 0.12, h * 0.68, w * 0.24, h * 0.24), (g.strokeStyle = '#e9e6df'), (g.lineWidth = 5), g.strokeRect(2, 2, w - 4, h - 4);
}
const unit = (fans) => (g, w, h) => { ground(g, w, h, '#d3d2cb'); for (let k = 0; k < fans; k++) (g.fillStyle = '#34383a'), g.beginPath(), g.arc(w * 0.45, (h * (k + 0.5)) / fans, Math.min(w * 0.34, (h / fans) * 0.42), 0, 7), g.fill(), (g.fillStyle = '#7d8182'), g.beginPath(), g.arc(w * 0.45, (h * (k + 0.5)) / fans, w * 0.08, 0, 7), g.fill(); };
const roller = (g, w, h) => { ground(g, w, h, '#33343a'); (g.fillStyle = '#25262b'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
function scrawl(g, w, h) {
  ground(g, w, h, '#8d8b86'); g.lineJoin = 'round';
  const blob = (x, y, a, b, col) => { g.beginPath(), g.ellipse(w * x, h * y, w * a, h * b, 0.25, 0, 7), (g.fillStyle = col), g.fill(), (g.lineWidth = 4), (g.strokeStyle = '#2a2b2d'), g.stroke(); };
  for (const [x, col] of [[0.1, '#3f9d83'], [0.45, '#b5656c'], [0.75, '#4b8f60']]) blob(x, 0.72, 0.07, 0.17, col), blob(x + 0.09, 0.62, 0.06, 0.15, col), blob(x + 0.13, 0.78, 0.07, 0.13, col), blob(x + 0.04, 0.58, 0.05, 0.1, col);
}

// Each storey of the avenue front: foot and top of its windows, top of the ledge over them, how many windows, and where the glass takes over.
const COLS = [[1.3, 3.4], [4.2, 6.4], [7.2, 9.2], [9.95, 12], [12.8, 14.9], [15.7, 18.4]];
const ROWS = [[10.4, 12.4, 13.4, 5, 15.6], [13.5, 15.4, 16.5, 4, 12.75], [16.6, 18.4, 19.4, 3, 9.9], [19.5, 21.3, 22.4, 2, 7.2], [22.5, 24.2, 24.9, 1, 4.2]];
const SIDE = [1.2, 4.1, 7, 9.9], REAR = [19, 21.9, 24.8];

const office = {
  name: 'patision-h14 terracotta', at: AT, seed: 23256, levels: 7, gf: 5.6, fh: 3.4, back: 0, first: 1, paint: TERRA, slab: [0.2, LEDGE],
  ring: [[14.3, 0.9, 2], [13.5, 5.7, 2], [33.8, 9.6, 0], [31.1, 24.1, 1], [-3.5, 17.3, 1], [0, -1.7, 0]],
  frames: { N: { wall: 4 }, M: { wall: 3 } },
  storeys: { 0: [[4.9, 'blind']], 1: [[20.69, 'blind']], 3: [[35.31, 'blind']], 4: [[19.33, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.4, 0, 0x4b4a49], ['N', 0, null, 4.4, 5.6, 0, 0x8b8a88], ['M', 0, null, -0.8, 5.6, 0, GREY, 0.4]],
  panes: [
    ['N', 7.8, 9.9, 0.3, 2.3, 0.05, SHOP, MARKET], ['N', 12, 13.6, 0, 2.4, 0.05, DOOR, MARKET], ['N', 13.7, 15.1, 0.3, 2.4, 0.05, SHOP, MARKET], ['N', 15.6, 18.5, 0, 2.5, 0.05, SHOP, CAFE],
    ...COLS.map(([a, z]) => ['N', a, z, 6.9, 8.5, 0.04, BIG, OFFICE, 1, 1]),
    ...ROWS.flatMap(([y0, y1, , n], k) => COLS.slice(0, n).map(([a, z]) => ['N', a, z, y0 + 0.1, y1, 0.04, BIG, OFFICE, 1, k + 2])),
    ...[...SIDE, ...REAR].map((u) => ['M', u, u + 1.9, 7, 8.5, 0.04, BIG, OFFICE, 1, 1]),
    ...ROWS.flatMap(([y0, y1], k) => [...SIDE, ...REAR].map((u) => ['M', u, u + 2, y0 + 0.2, y1, 0.04, BIG, OFFICE, 1, k + 2])),
    ['M', 14, 17, 0, 3, 0.05, DOOR, OFFICE],
  ],
  boxes: [
    ['N', 0, 19.33, 3.85, 4.4, 0, 1.5, SLAB], ['M', 0, 35.3, 3.86, 4.41, 0, 1.4, SLAB],
    ['N', 0, 19.33, 5.6, 6.75, 0, 0.12, BASE], ['M', 0, 35.3, 5.6, 6.75, 0, 0.12, BASE],
    ['N', 0, 19.33, 9.6, 10.3, 0, 0.6, LEDGE], ['N', 0, 19.33, 24.9, 26, 0, 0.35, TERRA], ['M', 0, 35.3, 24.92, 25.98, 0, 0.35, TERRA],
    ...ROWS.slice(0, 4).map(([, y1, top, , end]) => ['N', 0.6, end, y1 + 0.25, top, 0, 0.6, LEDGE]),
    ...ROWS.flatMap(([y0, y1, , n, end]) => COLS.slice(0, n).map(([, z], i) => ['N', z + 0.03, i === n - 1 ? end : COLS[i + 1][0] - 0.03, y0, y1 + 0.24, 0, 0.35, TERRA])),
    ['M', 0.1, 12.6, 9.61, 10.3, 0, 1, LEDGE], ['M', 18.4, 27.6, 9.61, 10.3, 0, 1, LEDGE],
    ...ROWS.slice(0, 4).flatMap(([, y1, top]) => [['M', 0.1, 12.6, y1 + 0.25, top, 0, 1, LEDGE], ['M', 18.4, 27.6, y1 + 0.25, top, 0, 1, LEDGE]]),
    ['M', 12.65, 13.4, 9.2, 24.9, 0, 0.5, TERRA], ['M', 16.7, 18.35, 9.2, 24.9, 0, 0.5, TERRA],
    ['N', 0.5, 1, -0.8, 3.85, 0, 0.2, GREY], ['N', 18.55, 19.33, -0.8, 3.85, 0, 0.2, SLAB],
    ...[[0, 0.5], [10.6, 12.2], [17.3, 18.7], [28.6, 29.4], [34.6, 35.3]].map(([a, z]) => ['M', a, z, -0.8, 3.86, 0, 0.2, 0xa5a199]),
    ['N', 2.8, 3.7, 4.4, 5.1, 0.5, 0.95, 0xd3d2cb], ...[3.9, 5, 6.2, 8.4].map((u) => ['N', u, u + 0.95, 4.4, 5.45, 0.5, 0.95, 0xd3d2cb]), ['N', 12.6, 16.1, 4.7, 4.95, 0.5, 0.75, 0xb4b6b8],
    ['M', 21, 22, 4.41, 5.3, 0.5, 0.95, 0xd3d2cb], ['M', 23, 24, 4.41, 5.3, 0.5, 0.95, 0xd3d2cb],
  ],
  boards: [
    ...ROWS.map(([y0, , top, , end], k) => ['N', end + 0.02, 19.31, k ? y0 - 0.1 : 10.3, top, 0.05, `glass${k}`]),
    ['M', 13.42, 16.68, 7.5, 24.9, 0.06, 'shaft'], ['M', 28.6, 34.6, 10.4, 24.9, 0.06, 'shaft'],
    ['N', 1.7, 14.7, 2.75, 3.75, 0.1, 'sign', 0.15], ['N', 15.2, 18.45, 2.8, 3.7, 0.1, 'cafe', 0.15], ['N', 2.1, 6.5, 0.2, 2.2, 0.06, 'offers', 0.1], ['N', 10.2, 11.8, 0.1, 2.45, 0.06, 'orange', 0.15],
    ['N', 2.82, 3.68, 4.42, 5.08, 0.97, 'fan'], ...[3.9, 5, 6.2, 8.4].map((u) => ['N', u + 0.02, u + 0.93, 4.42, 5.43, 0.97, 'fans']), ['M', 21.02, 21.98, 4.43, 5.28, 0.97, 'fan'], ['M', 23.02, 23.98, 4.43, 5.28, 0.97, 'fan'],
    ['M', 0.6, 5.6, 0, 3.2, 0.06, 'scrawl'], ['M', 6, 10.5, 0, 3.5, 0.06, 'roller'], ['M', 18.8, 28.5, 0, 3.6, 0.06, 'roller'], ['M', 29.5, 34.5, 0, 3.6, 0.06, 'roller'],
  ],
  pictures: {
    ...Object.fromEntries(ROWS.map(([, , , , end], k) => [`glass${k}`, [Math.round((19.33 - end) * 22), 66, glass(Math.round((19.33 - end) / 1.45), 2, 31 + k)]])),
    shaft: [80, 400, glass(3, 12, 77)], sign: [700, 54, sign], cafe: [320, 90, cafe], offers: [400, 182, offers], orange: [130, 190, orange], fan: [60, 46, unit(1)], fans: [60, 68, unit(2)], roller: [160, 120, roller], scrawl: [350, 224, scrawl],
  },
  glows: [['N', 9.5, 1.4, 3, 2.6, 1.9, 1.3], ['N', 17, 1.4, 3, 2.8, 2.1, 1.3]],
  street: [['clear', 'N', 4.7, 3.3, 1.5, 'tree'], ['clear', 'N', 14.2, 3.4, 1.5, 'tree'], ['mulberry', 'N', 2.8, 3.3, 0.6], ['mulberry', 'N', 8, 3.3, 0.9], ['mulberry', 'N', 12.9, 3.3, 0.9], ['palm', 'N', 18.2, 3.3, 0.7]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_17': { 23256: office } };
