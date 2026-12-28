// Κωνωπισοπούλου, the corner house with the café under a pergola and the print shop beside it. Measured on Mapillary 1061934871345496, 392141872780579, 730347927991259, 382335703747332, 1331995280626962 and 528999055438028 (April 2022).
// The map draws one house where the photographs show two on the north side: its first 5.5 m there have the wavy balconies of the neighbour.
import { WINDOW, ground, says } from './draw.js';

const AT = [2543, -2137];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const PALE = 0xe2dfd6, WALL = 0xcdc4aa, TEAL = 0x5b8fa3, ROOF = 0xb8a583, FRAME = 0xe4e2da, CLOTH = 0xe6e2d6;
const GF = 4.9, FH = 2.9, floor = (k) => GF + FH * k;

/** Balcony front of cast concrete: long slots with a rail in them, on the roof upright bars. */
const parapet = (slots, green, bars) => (g, w, h) => {
  ground(g, w, h, '#e2dfd6'); const r = dice(slots * 31 + (green ? 7 : 3)), b = w / slots;
  for (let k = 0; k < slots; k++) {
    const x = b * k + 12, a = b - 24; (g.fillStyle = '#77746b'), g.fillRect(x, h * 0.2, a, h * 0.36);
    g.fillStyle = '#d3d0c6'; if (bars) for (let i = x + 6; i < x + a; i += 10) g.fillRect(i, h * 0.2, 5, h * 0.36); else g.fillRect(x, h * 0.32, a, h * 0.1), g.fillRect(x + a / 2 - 4, h * 0.2, 8, h * 0.36);
  }
  (g.fillStyle = 'rgba(90,85,75,.16)'); for (let k = 0; k < 9; k++) g.fillRect(w * r(), h * 0.6, 3 + 5 * r(), h * 0.4);
  if (green) for (let k = 0; k < 110; k++) (g.fillStyle = ['#4d6b34', '#6d8a45', '#38522b', '#8b9a55'][k % 4]), g.beginPath(), g.arc(w * (0.12 + 0.5 * r() + 0.3 * r()), h * (0.02 + 0.5 * r() * r()), 2 + 3 * r(), 0, 7), g.fill();
};
const lantern = (g, x, y, m) => ((g.fillStyle = '#4a3512'), g.fillRect(x - m * 0.1, y, m * 0.2, m * 0.3), (g.fillStyle = '#f0b93a'), g.fillRect(x - m * 0.07, y + m * 0.05, m * 0.14, m * 0.2));
function inside(g, w, h, m) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2c2620'), f.addColorStop(1, '#17130f'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(Math.round(w) + 5); for (let k = 0; k < 60; k++) (g.fillStyle = k % 3 ? '#e9b765' : '#fff0c8'), g.fillRect(w * r(), h * (0.16 + 0.32 * r()), 2, 2);
  for (let k = 0; k < 3; k++) (g.fillStyle = ['#3d3428', '#2f3a30', '#46301f'][k]), g.fillRect(w * (0.08 + 0.32 * k), h * 0.34, m * 0.5, m * 0.6);
  for (let x = m * 0.3; x < w; x += m * 1.15) (g.fillStyle = '#8a5331'), g.fillRect(x, h * 0.66, m * 0.75, m * 0.06), g.fillRect(x + m * 0.34, h * 0.66, m * 0.06, m * 0.6), (g.fillStyle = '#5b3522'), g.fillRect(x - m * 0.18, h * 0.58, m * 0.06, m * 0.8), g.fillRect(x + m * 0.86, h * 0.58, m * 0.06, m * 0.8);
}
const foot = (g, w, h, m) => { (g.fillStyle = '#e4e2da'), g.fillRect(0, 0, w, m * 0.42), (g.fillStyle = '#bdb8ab'), g.fillRect(0, m * 0.4, w, 4), (g.fillStyle = '#7a4a2e'), g.fillRect(0, h - m * 0.2, w, m * 0.2); };
/** White iron lattice, glazed behind. */
const lattice = (wide) => (g, w, h) => {
  const m = w / wide; inside(g, w, h, m), foot(g, w, h, m), (g.fillStyle = 'rgba(150,170,175,.18)'), g.fillRect(0, m * 0.42, w, h);
  (g.fillStyle = '#e4e2da'), g.fillRect(0, h - m * 0.5, w, m * 0.32); for (let x = 0; x < w; x += m * 0.27) g.fillRect(x, m * 0.42, 3, h - m * 0.9); for (let y = m * 0.42; y < h - m * 0.5; y += m * 0.27) g.fillRect(0, y, w, 3);
  g.fillRect(0, 0, m * 0.09, h), g.fillRect(w - m * 0.09, 0, m * 0.09, h), lantern(g, w * 0.5, m * 0.06, m);
};
const open = (wide) => (g, w, h) => {
  const m = w / wide, r = dice(9); inside(g, w, h, m), foot(g, w, h, m), (g.fillStyle = 'rgba(225,222,212,.55)'), g.fillRect(0, m * 0.42, w, m * 0.22);
  (g.fillStyle = '#e4e2da'), g.fillRect(0, h - m * 1.1, w, m * 0.09), g.fillRect(w * 0.5, h - m * 1.1, m * 0.08, m * 0.9), g.fillRect(0, 0, m * 0.1, h), g.fillRect(w - m * 0.1, 0, m * 0.1, h);
  (g.fillStyle = '#26282a'), g.fillRect(w * 0.6, h - m * 0.55, w * 0.32, m * 0.35); for (let k = 0; k < 70; k++) (g.fillStyle = ['#4f7a3a', '#35572b', '#7d9a55'][k % 3]), g.beginPath(), g.arc(w * (0.6 + 0.32 * r()), h - m * (0.5 + 0.45 * r()), 4, 0, 7), g.fill();
  lantern(g, w * 0.25, m * 0.06, m), lantern(g, w * 0.75, m * 0.06, m);
};
function closed(g, w, h) { const m = w / 2.6; inside(g, w, h, m), foot(g, w, h, m), (g.fillStyle = '#e4e2da'), g.fillRect(m * 0.8, 0, w, h), (g.fillStyle = '#cfc7ae'), g.fillRect(m * 0.95, m * 0.6, m * 1.5, m * 0.9), (g.fillStyle = '#4f7a3a'); const r = dice(5); for (let k = 0; k < 60; k++) g.beginPath(), g.arc(m * (0.62 + 0.25 * r()), h * (0.12 + 0.6 * r()), 4, 0, 7), g.fill(); lantern(g, w * 0.6, m * 0.06, m); }
function sheet(g, w, h) { ground(g, w, h, '#c9bc9b'); (g.fillStyle = '#e4e2da'), g.fillRect(0, 0, w, h * 0.12), g.fillRect(0, 0, 6, h), g.fillRect(w - 6, 0, 6, h), g.fillRect(0, h * 0.94, w, h * 0.06); (g.fillStyle = 'rgba(255,255,255,.16)'), g.fillRect(w * 0.2, h * 0.12, w * 0.18, h * 0.82), g.fillRect(w * 0.62, h * 0.12, w * 0.1, h * 0.82); }
function mezzanine(g, w, h) { ground(g, w, h, '#aeb0aa'); (g.fillStyle = '#c9c9c1'), g.fillRect(0, 0, w, 6); for (let x = 0; x < w; x += 50) (g.fillStyle = '#7f827e'), g.fillRect(x, 0, 3, h), (g.fillStyle = 'rgba(255,255,255,.12)'), g.fillRect(x + 6, 6, 18, h); }

function printer(g, w, h) { // 5 m wide, 4.6 m high
  const m = w / 5, Y = (y) => h - y * m; ground(g, w, h, '#e6e6df');
  const milk = (a, z, lo, hi) => { const f = g.createLinearGradient(a * m, Y(hi), z * m, Y(lo)); f.addColorStop(0, '#bfe0cb'), f.addColorStop(1, '#9cc9b0'), (g.fillStyle = f), g.fillRect(a * m, Y(hi), (z - a) * m, (hi - lo) * m); };
  for (const [a, z] of [[0.08, 0.85], [0.92, 1.65], [2, 2.95], [3.02, 3.95], [4.02, 4.9]]) milk(a, z, 3.72, 4.55), milk(a, z, 2.75, 3.65);
  const blind = (a, z, lo, hi) => { (g.fillStyle = '#7fae62'), g.fillRect(a * m, Y(hi), (z - a) * m, (hi - lo) * m), (g.fillStyle = '#55803f'); for (let y = lo; y < hi; y += 0.06) g.fillRect(a * m, Y(y), (z - a) * m, 2); };
  blind(0.08, 0.85, 0.1, 2.65), blind(0.92, 1.65, 0.1, 2.65), blind(2, 3.42, 0.25, 2.65), blind(3.5, 4.9, 0.25, 2.65);
  (g.fillStyle = '#eef0ec'); for (let k = 0; k < 11; k++) g.fillRect(0.14 * m, Y(2.35 - 0.17 * k), 0.6 * m, 0.12 * m);
  says(g, '580dpi', 1.28 * m, Y(2.2), 0.6 * m, 'plain', 0.2 * m, '#23407c', 800);
  const r = dice(12); for (let k = 0; k < 34; k++) (g.fillStyle = ['#2f9fc4', '#e3d13a', '#1f5f93', '#8cc63f'][k % 4]), g.fillRect((2.05 + 2.5 * r()) * m, Y(0.35 + 0.65 * r()), 0.3 * m, 0.12 * m);
  (g.fillStyle = '#f2f4f1'), g.fillRect(2.2 * m, Y(1.25), 2.6 * m, 0.24 * m), says(g, 'PRINT   COPY   SCAN', 3.5 * m, Y(1.12), 2.4 * m, 'plain', 0.17 * m, '#4a4f52');
  (g.fillStyle = '#f7f7f4'), g.fillRect(1.95 * m, Y(3.42), 3 * m, 0.74 * m), says(g, '580dpi', 2.5 * m, Y(3.12), 0.95 * m, 'plain', 0.33 * m, '#23407c', 800), says(g, 'DIGITAL PRINTING', 2.5 * m, Y(2.87), 0.9 * m, 'plain', 0.1 * m, '#23407c'), says(g, 'Χαρτοπωλείο', 4.2 * m, Y(2.84), 1.3 * m, 'plain', 0.19 * m, '#3c3f42');
  ['#1c9fd6', '#d81f72', '#f0cf1d', '#2b2b2b'].forEach((c, k) => { const x = (3.65 + 0.34 * k) * m, y = Y(3.12); (g.fillStyle = c), g.beginPath(), g.arc(x, y, 0.08 * m, 0, 7), g.fill(), g.beginPath(), g.moveTo(x - 0.07 * m, y - 0.03 * m), g.lineTo(x, y - 0.2 * m), g.lineTo(x + 0.07 * m, y - 0.03 * m), g.fill(); });
}
function gate(g, w, h) {
  ground(g, w, h, '#8d918d'); (g.fillStyle = '#a9ada8'); for (let x = 8; x < w - 8; x += 7) g.fillRect(x, 8, 3, h - 16); (g.fillStyle = '#7b7f7c'); for (let y = 8; y < h - 8; y += 7) g.fillRect(8, y, w - 16, 2);
  (g.fillStyle = '#6a6e6b'), g.fillRect(w / 2 - 4, 0, 8, h), g.strokeRect(2, 2, w - 4, h - 4); (g.strokeStyle = '#eceeea'), (g.lineWidth = 4); g.beginPath(); g.moveTo(w * 0.56, h * 0.42); for (let k = 1; k < 9; k++) g.lineTo(w * (0.56 + 0.045 * k), h * (0.42 + (k % 2 ? 0.1 : -0.03))); g.stroke();
}
function leds(g, w, h) { ground(g, w, h, '#101614'); [...'ΕΚΤΥΠΩΣΕΙΣ'].forEach((c, k) => says(g, c, w / 2, h * (0.055 + 0.099 * k), w, 'plain', h * 0.095, '#27d69a', 800)); }
const shop = (g, w, h) => { ground(g, w, h, '#dedbd1'); (g.fillStyle = '#23272a'), g.fillRect(w * 0.06, h * 0.2, w * 0.36, h * 0.77), g.fillRect(w * 0.54, h * 0.2, w * 0.4, h * 0.77), (g.fillStyle = 'rgba(200,215,220,.16)'), g.fillRect(w * 0.12, h * 0.2, w * 0.1, h * 0.77), g.fillRect(w * 0.62, h * 0.2, w * 0.12, h * 0.77), (g.fillStyle = '#8f8a7e'), g.fillRect(w * 0.73, h * 0.2, 4, h * 0.77); };

/** One balcony: slab, front and cheeks, its soffit painted turquoise as in the photographs. */
const block = (f, a, z, o, y) => [[f, a, z, y - 0.22, y, 0, o, PALE], [f, a, z, y - 0.22, y + 0.88, o - 0.12, o, PALE], [f, a, a + 0.12, y, y + 0.87, 0, o - 0.12, PALE], [f, z - 0.12, z, y, y + 0.87, 0, o - 0.12, PALE]];
const under = (f, a, z, o, y) => [f, [[a, o], [z, o], [z, 0], [a, 0]], y - 0.24, false, TEAL];
const BLOCKS = [['W', 0.5, 4.4, 1.3, 'short'], ['W', 4.6, 13.1, 1.5, 'long'], ['N', 7, 14.4, 1.3, 'mid']];
const five = [0, 1, 2, 3, 4];
const STEPS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const cafe = {
  name: 'konopisopoulou-h1 cafe', at: AT, seed: 16924, levels: 6, gf: GF, fh: FH, back: 1, first: 1, sun: true, paint: WALL, slab: [0.2, 0xb9c4c0],
  ring: [[-5.8, 17.2, 1], [-7.4, 1.3, 1], [7.4, -2.1, 0], [8.4, 10.3, 2], [5.2, 10.5, 2], [5.7, 16.2, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 }, S: { wall: 0, from: [7.2, 1.7], to: [7.2, 0] }, L: { wall: 0, from: [11.8, 2.3], to: [11.8, 1.8] } },
  storeys: { 0: [[15.96, 'blind']], 1: [[5.5, 'flats', { rail: 'ornate', iron: 0xcfccc4, cloth: 0xd8d4c8 }], [15.12, 'blind']] },
  plain: [['W', 0, 13.35, -0.8, GF, 0, 0xc9c8c0], ['W', 13.35, null, -0.8, GF, 0, 0xe3e2dc], ['N', 0, null, -0.8, GF, 0, 0xc9c8c0]],
  panes: [0, 1, 2, 3].flatMap((k) => [['W', 1.1, 3.9, floor(k), floor(k) + 2.85, 0.04, WINDOW, 0, 1, k + 1], ['W', 5.2, 8.2, floor(k), floor(k) + 2.85, 0.04, WINDOW, 0, 1, k + 1], ['W', 9.2, 12.4, floor(k), floor(k) + 2.85, 0.04, WINDOW, 0, 1, k + 1], ['N', 7.6, 10.4, floor(k), floor(k) + 2.85, 0.04, WINDOW, 0, 1, k + 1], ['N', 11.2, 13.8, floor(k), floor(k) + 2.85, 0.04, WINDOW, 0, 1, k + 1]]),
  boxes: [
    ...five.flatMap((k) => BLOCKS.flatMap(([f, a, z, o]) => block(f, a, z, o, floor(k)))),
    ...five.flatMap((k) => [['W', 0, 13.3, floor(k) - 0.3, floor(k) - 0.02, 0, 0.05, 0x9db3b3], ['N', 5.6, 15.12, floor(k) - 0.3, floor(k) - 0.02, 0, 0.05, 0x9db3b3]]),
    ['W', -1.48, 7.2, -0.8, 3.2, 0, 1.68, FRAME], ['N', 8.3, 16.6, -0.8, 3.19, 0, 1.68, FRAME],
    // cloths cannot meet in a hip: the roof of the pergola rises in low steps instead
    ...STEPS.flatMap((k) => { const o = 1.88 - 0.165 * k, y = 3.18 + 0.08 * k; return [['W', -0.885 * o, 7.35, y, y + 0.08, 0, o, ROOF], ['N', 8.15, 15.12 + 0.885 * o, y, y + 0.075, 0, o, ROOF]]; }),
    ['W', 7.5, 8.15, 3.5, 4.4, 0.1, 0.9, 0xd9d6ca], ['W', 12.5, 13.2, 0, 0.7, 0.15, 0.5, 0xdad7cc], ['W', 7.5, 8.15, 0, 0.6, 0.15, 0.5, 0xdad7cc],
    ['W', 13.35, 13.55, -0.4, 0.35, 0.1, 2.8, 0xc4c0b5], ['W', 11.6, 11.7, -0.2, 2.5, 2, 2.1, 0x55595a], ['W', 11.55, 11.77, 2.4, 4.2, 1.8, 2.3, 0x1b2220],
    ['N', 5.45, 5.75, -0.8, GF, 0, 0.3, PALE], ['N', 0, 0.3, -0.8, GF, 0, 0.3, PALE],
  ],
  floors: five.flatMap((k) => BLOCKS.map(([f, a, z, o]) => under(f, a, z, o, floor(k)))),
  cloths: [
    ['W', 4.8, 12.9, 7.65, 2, 1.1, CLOTH], ['W', 4.8, 12.9, 10.55, 2, 1.2, CLOTH], ['W', 4.8, 12.9, 13.45, 2, 1.1, CLOTH], ['W', 4.8, 12.9, 16.2, 2, 1.1, CLOTH], ['W', 0.7, 4.2, 16.2, 1.6, 0.5, CLOTH],
    ['W', 0.7, 4.2, 7.65, 1.5, 0.5, CLOTH], ['W', 0.7, 4.2, 10.55, 1.6, 0.7, 0x8d8a80], ['N', 7.2, 12.4, 10.55, 1.8, 0.9, 0xcfcabd], ['N', 7.2, 14.2, 16.2, 1.6, 0.5, CLOTH], ['N', 0.4, 5.3, 4.1, 1.8, 0.9, 0xd6d1c3],
  ],
  boards: [
    ...five.flatMap((k) => BLOCKS.map(([f, a, z, o, name]) => [f, a, z, floor(k) - 0.22, floor(k) + 0.88, o + 0.02, name + (k === 4 ? ' roof' : k % 2 && name === 'long' ? '' : ' green')])),
    ['W', -1.48, 1.3, 0, 3.18, 1.72, 'lattice', 0.12], ['W', 1.3, 4.6, 0, 3.18, 1.72, 'open', 0.2], ['W', 4.6, 7.2, 0, 3.18, 1.72, 'closed', 0.12], ['S', 0, 1.7, 0, 3.18, 0.04, 'sheet'],
    ['N', 8.3, 10.4, 0, 3.18, 1.72, 'lattice', 0.12], ['N', 10.4, 13.5, 0, 3.18, 1.72, 'open', 0.2], ['N', 13.5, 16.6, 0, 3.18, 1.72, 'open', 0.2],
    ['W', 0, 7.4, 4.08, 4.6, 0.04, 'mezzanine'], ['N', 8, 15.12, 4.08, 4.6, 0.04, 'mezzanine'],
    ['W', 8.3, 13.3, 0, 4.6, 0.05, 'printer', 0.15], ['W', 13.6, 15.8, 0, 2.8, 0.05, 'gate'], ['L', 0, 0.5, 2.42, 4.18, 0.04, 'leds', 0.8], ['N', 0.4, 5.4, 0, 3.6, 0.05, 'shop', 0.08],
  ],
  pictures: {
    'short green': [200, 56, parapet(2, true)], 'short roof': [200, 56, parapet(2, false, true)], long: [430, 56, parapet(3, false)], 'long green': [430, 56, parapet(3, true)], 'long roof': [430, 56, parapet(3, false, true)], 'mid green': [370, 56, parapet(3, true)], 'mid roof': [370, 56, parapet(3, false, true)],
    lattice: [330, 338, lattice(3.1)], open: [380, 336, open(3.6)], closed: [270, 330, closed], sheet: [120, 160, sheet], mezzanine: [370, 26, mezzanine], printer: [600, 552, printer], gate: [180, 230, gate], leds: [60, 211, leds], shop: [300, 216, shop],
  },
  glows: [['W', 2.8, 3, 3, 2.4, 2, 1.1], ['N', 14, 3, 3.4, 2.4, 2, 1.1]],
  street: [
    ...[-0.4, 3.2, 6.6, 9.9].map((u) => ['mulberry', 'W', u, u > 9 ? 3.2 : 2.25, 0.6]), ...[8.5, 12.2, 15.2].map((u) => ['mulberry', 'N', u, 2.25, 0.6]),
    ['planter', 'W', 7.8, 1.1, 90],
  ],
};

export const PORTRAITS = { '28_18': { 16924: cafe } };
