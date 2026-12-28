// Αχαρνών, the office block beside Jumbo. Measured on Mapillary 1454790785040733, 820733999263723 and 127396533220230 (August 2022), 761105238587261, 1005884140292088 and 381042203998748 (February 2022).
// The photographs show four office storeys over the shop. The posters show models: here only the shoes and the yellow heads are kept.
import { BIG, OFFICE, ground, says } from './draw.js';
import { type } from '../../../world/letters.js';

const AT = [-510, -4918];
const FRAME = 0xaaa297, BROWN = 0x43372c, BLACK = 0x17181a, UNIT = 0xb9b7ae, YELLOW = '#e9dc1f';
const GF = 5, FH = 3.45, TOP = GF + 4 * FH;

function sign(g, w, h) {
  ground(g, w, h, '#0c0d0f'); const t = h * 0.075;
  (g.fillStyle = '#f3f3ef'), g.fillRect(0, h - t, w, t), g.fillRect(w - t, 0, t, h), (g.fillStyle = '#f2b81c'), g.fillRect(0, 0, w, t), g.fillRect(0, 0, t, h);
  // one word in two weights: the second has to begin where the first ends
  const size = h * 0.46, bold = type('plain', size, 800), thin = type('plain', size, 400);
  g.font = bold; const a = g.measureText('SPORTS').width; g.font = thin; const all = a + g.measureText('FACTORY').width, k = Math.min(1, (w * 0.86) / all), x = (w - all * k) / 2;
  (g.fillStyle = '#f6f6f4'), (g.textAlign = 'left'), (g.textBaseline = 'middle'), (g.font = bold), g.fillText('SPORTS', x, h * 0.52, a * k), (g.font = thin), g.fillText('FACTORY', x + a * k, h * 0.52, (all - a) * k);
}
function entrance(g, w, h) {
  ground(g, w, h, '#0b0c0e'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#34332f'), f.addColorStop(1, '#131415'), (g.fillStyle = f), g.fillRect(w * 0.05, h * 0.06, w * 0.9, h * 0.92);
  for (let k = 0; k < 14; k++) (g.fillStyle = ['#5a3a36', '#3c4a5a', '#6a6860', '#2b2d30'][k % 4]), g.fillRect(w * (0.08 + 0.06 * k), h * (0.45 + 0.06 * (k % 3)), w * 0.045, h * 0.2);
  (g.fillStyle = '#26282b'); for (const x of [0.03, 0.34, 0.64, 0.95]) g.fillRect(w * x, 0, w * 0.02, h);
}
function fan(g, w, h) { ground(g, w, h, '#b9b7ae'), (g.fillStyle = '#4a4a47'), g.beginPath(), g.arc(w * 0.38, h * 0.5, h * 0.4, 0, 7), g.fill(), (g.strokeStyle = '#8f8d86'), (g.lineWidth = 2); for (const q of [0.14, 0.27]) g.beginPath(), g.arc(w * 0.38, h * 0.5, h * q, 0, 7), g.stroke(); }
function slats(g, w, h) { ground(g, w, h, '#1b1c1e'); for (let y = 0; y < h; y += 8) (g.fillStyle = '#0a0b0c'), g.fillRect(0, y, w, 4), (g.fillStyle = '#303235'), g.fillRect(0, y + 4, w, 1); }
const shoe = (g, x, y, s, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo(x - s, y - s * 0.55), g.quadraticCurveTo(x - s * 0.5, y - s * 0.2, x - s * 0.1, y - s * 0.6), g.quadraticCurveTo(x + s * 0.3, y - s * 0.05, x + s, y), g.lineTo(x + s, y + s * 0.2), g.lineTo(x - s, y + s * 0.2), g.fill(), (g.fillStyle = '#c9cac8'), g.fillRect(x - s, y + s * 0.2, s * 2, s * 0.12); };
const poster = (text, col) => (g, w, h) => { ground(g, w, h, '#eceeed'), (g.fillStyle = YELLOW), g.fillRect(0, 0, w, h * 0.17), says(g, text, w / 2, h * 0.09, w * 0.88, 'plain', h * 0.085, '#1a1a1a'), shoe(g, w * 0.45, h * 0.48, w * 0.24, col), shoe(g, w * 0.58, h * 0.78, w * 0.24, '#2b2d31'); };
function mural(g, w, h) {
  ground(g, w, h, '#dfe1e0'); (g.strokeStyle = '#c3c7c7'), (g.lineWidth = h * 0.05); for (let x = -h; x < w; x += h * 0.16) g.beginPath(), g.moveTo(x, h), g.lineTo(x + h * 0.25, h * 0.76), g.stroke();
  (g.fillStyle = YELLOW), g.fillRect(0, h * 0.12, w * 0.6, h * 0.19), says(g, 'ΜΕΓΑΛΕΣ ΜΑΡΚΕΣ', w * 0.3, h * 0.22, w * 0.52, 'plain', h * 0.13, '#1a1a1a');
  (g.fillStyle = '#222427'), g.fillRect(0, h * 0.33, w * 0.5, h * 0.17), says(g, 'ΧΑΜΗΛΕΣ ΤΙΜΕΣ', w * 0.25, h * 0.42, w * 0.44, 'plain', h * 0.12, '#f1f1ee');
  shoe(g, w * 0.78, h * 0.46, h * 0.24, '#26282c'), shoe(g, w * 0.84, h * 0.8, h * 0.24, '#55595f');
}

const facade = (f, long, bays) => {
  const b = long / bays, each = [...Array(bays).keys()];
  return {
    panes: each.flatMap((k) => [0, 1, 2, 3].map((s) => [f, k * b + 0.35, (k + 1) * b - 0.35, GF + FH * s + 1.3, GF + FH * (s + 1) - 0.12, 0.05, BIG, OFFICE, 4, s + 1])),
    boxes: [
      ...[...each, bays].map((k) => [f, Math.max(0, k * b - 0.33), Math.min(long, k * b + 0.33), GF, TOP, 0, 0.42, FRAME]),
      ...each.flatMap((k) => [1, 2, 3].map((m) => [f, k * b + 0.35 + ((b - 0.7) * m) / 4 - 0.04, k * b + 0.35 + ((b - 0.7) * m) / 4 + 0.04, GF + 0.3, TOP - 0.1, 0, 0.14, 0x2c2723])),
      [f, 0, long, GF - 0.02, GF + 0.35, 0, 0.46, FRAME], [f, 0, long, TOP - 0.1, TOP + 0.75, 0, 0.46, FRAME],
    ],
    slats: each.map((k) => [f, k * b, (k + 1) * b, 0, GF - 0.04, 0.04, 'acharnon-h21 slats']),
  };
};
const E = facade('E', 20.48, 5), N = facade('N', 32.15, 8);
const unit = (f, u, y) => [f, u - 0.42, u + 0.42, y, y + 0.6, 0.15, 0.75, UNIT];
const UNITS = [
  ...[[4.1, 13.6], [8.2, 9.9], [7.6, 5.4], [12.3, 9.6], [15.6, 5.4], [16.4, 9.2], [19, 12.9]].map((a) => ['E', ...a]),
  ...[[2.6, 5.4], [4.4, 9.1], [8.1, 12.2], [8.4, 5.5], [12, 9], [12.4, 12.6], [16.2, 5.4], [20.3, 13], [24, 9.2], [28, 10.4], [29.6, 9.2], [30.9, 13.4]].map((a) => ['N', ...a]),
];
const hoop = (u) => [['N', u, u + 0.09, -0.1, 0.8, 3, 3.09, 0xb9854a], ['N', u + 1.1, u + 1.19, -0.1, 0.8, 3, 3.09, 0xb9854a], ['N', u, u + 1.19, 0.8, 0.89, 3, 3.09, 0xb9854a]];

const block = {
  name: 'acharnon-h21 offices', at: AT, seed: 8650, levels: 5, gf: GF, fh: FH, back: 0, first: 9, paint: BROWN, slab: [0.2, FRAME],
  ring: [[-25.9, -22.4, 2], [-21.9, -21.0, 2], [-21.5, -22.0, 2], [-18.1, -20.8, 2], [-16.1, -26.5, 0], [6.8, -18.6, 1], [0.1, 0.8, 1], [-30.3, -9.7, 0]],
  frames: { E: { wall: 5 }, N: { wall: 6 } },
  storeys: { 0: [[4.24, 'blind']], 1: [[1.08, 'blind']], 2: [[3.61, 'blind']], 3: [[6.04, 'blind']], 5: [[20.48, 'blind']], 6: [[32.15, 'blind']] },
  plain: [['E', 0, null, -0.8, GF, 0, BLACK], ['N', 0, null, -0.8, GF, 0, BLACK]],
  panes: [...E.panes, ...N.panes],
  boxes: [
    ...E.boxes, ...N.boxes,
    ...UNITS.map((a) => unit(...a)),
    // the shop has its own sign on the roof of the kiosk
    ['E', -1.8, -0.2, 2.6, 3.6, 5.2, 6.8, BLACK],
    ['N', 13, 15.3, -0.5, 0.8, 0, 1.3, 0x222326], ...hoop(19.3), ...hoop(23.2), ...hoop(27.1),
  ],
  rails: [['E', 0, 20.48, TOP + 0.75, 0.8, 0.2, 'bars', 0xd6d3cc], ['N', 0, 32.15, TOP + 0.75, 0.8, 0.2, 'bars', 0xd6d3cc]],
  boards: [
    ...E.slats, ...N.slats, ['E', 8.7, 11.7, 0, 2.6, 0.08, 'acharnon-h21 entrance', 0.1], ...UNITS.map(([f, u, y]) => [f, u - 0.42, u + 0.42, y, y + 0.6, 0.77, 'acharnon-h21 fan']),
    ['E', -1.75, -0.25, 3.15, 3.55, 6.83, 'acharnon-h21 sign', 0.4], ['N', 37.4, 38.9, 3.15, 3.55, 1.85, 'acharnon-h21 sign', 0.4],
    ['E', 5.6, 14.6, 2.9, 4.65, 0.2, 'acharnon-h21 sign', 0.8], ['N', 22.7, 31.7, 2.9, 4.65, 0.2, 'acharnon-h21 sign', 0.8],
    ['E', 0.9, 6.5, 0.25, 2.5, 0.1, 'acharnon-h21 mural', 0.15], ['E', 12.5, 14.4, 0.3, 2.55, 0.1, 'acharnon-h21 brands', 0.6], ['E', 15, 16.9, 0.3, 2.55, 0.1, 'acharnon-h21 prices', 0.6], ['E', 17.6, 19.5, 0.3, 2.55, 0.1, 'acharnon-h21 brands', 0.6],
    ['N', 7.2, 9.1, 0.4, 2.7, 0.1, 'acharnon-h21 brands', 0.3], ['N', 9.9, 11.8, 0.4, 2.7, 0.1, 'acharnon-h21 prices', 0.3],
    ...[15.5, 20.9, 26.3].map((u) => ['N', u, u + 5.1, 0.25, 2.5, 0.1, 'acharnon-h21 mural', 0.15]),
  ],
  pictures: {
    'acharnon-h21 entrance': [240, 208, entrance], 'acharnon-h21 fan': [84, 60, fan],
    'acharnon-h21 sign': [700, 136, sign], 'acharnon-h21 slats': [256, 312, slats], 'acharnon-h21 mural': [560, 225, mural],
    'acharnon-h21 brands': [190, 225, poster('ΜΕΓΑΛΕΣ ΜΑΡΚΕΣ', '#b4313a')], 'acharnon-h21 prices': [190, 225, poster('ΧΑΜΗΛΕΣ ΤΙΜΕΣ', '#2f5f9e')],
  },
  glows: [['E', 10.2, 1.4, 3.4, 3, 2.2, 1.3], ['E', 16, 1.2, 3, 2.6, 2, 1.2]],
  street: [
    ['clear', 'E', 11.7, 8.2, 1.5, 'tree'], ['clear', 'E', 21.2, 7.8, 1.5, 'tree'], ['clear', 'N', -3.2, 9.5, 1.5, 'tree'], ['clear', 'N', 19.3, 9.3, 1.5, 'tree'], ['clear', 'N', 34.3, 9.2, 1.5, 'tree'],
    ['mulberry', 'E', 5, 7.9], ['mulberry', 'E', 17.4, 7.9], ['kiosk', 'E', -1, 6, 2.8],
    ['mulberry', 'N', 4, 8.9], ['orange', 'N', 8, 8.9], ['orange', 'N', 12.2, 8.9], ['mulberry', 'N', 16.6, 8.9], ['mulberry', 'N', 21, 8.9], ['mulberry', 'N', 25.8, 8.9], ['mulberry', 'N', 30.4, 8.9],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_7': { 8650: block } };
