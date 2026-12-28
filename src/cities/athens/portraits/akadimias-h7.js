// The ΕΦΚΑ (once ΙΚΑ) offices on Ακαδημίας. Mapillary 868120377891752 and 504772291083040 (August 2022), 412435647716574 and 402182902093079.
// The bays are set 0.5 m further left than the straightened photographs have them: the wall of the map begins before the real one does.
import { BIG, OFFICE, ground, says } from './draw.js';

const AT = [187, -304];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const STONE = 0xced1d4, BAND = 0xc2c5c9, IRON = 0x3d3a36, YELLOW = 0xd99a1c;
const BAYS = [[1.8, 4.6], [5.5, 8.8], [9.6, 12.6]];

const slats = (g, w, h) => { ground(g, w, h, '#55514f'); (g.fillStyle = '#37343a'); for (let y = 4; y < h; y += 9) g.fillRect(0, y, w, 3); };
/** Fat silver shapes on maroon as on the shutters, but no letters: what is written there is not repeated. */
const silver = (seed, n) => (g, w, h) => {
  slats(g, w, h); const r = dice(seed), top = h * 0.32, b = (w * 0.92) / n; r();
  (g.fillStyle = '#7a2632'), g.fillRect(w * 0.01, top, w * 0.98, h * 0.66);
  for (let k = 0; k < n; k++) {
    const x = w * 0.04 + k * b, y = top + h * (0.03 + 0.03 * r()), a = b * 0.9, t = h * 0.57;
    (g.fillStyle = '#c3c2c0'), (g.strokeStyle = '#2b2226'), (g.lineWidth = 4), g.beginPath(), g.rect(x, y, a, t), g.fill(), g.stroke();
    (g.fillStyle = '#5e1f2a'); const low = r() > 0.5;
    g.fillRect(x + a * 0.36, y + t * (low ? 0.45 : 0.16), a * 0.26, t * (low ? 0.55 : 0.34)), g.fillRect(x + a * (low ? 0.36 : 0), y + t * (low ? 0.17 : 0.66), a * (low ? 0.64 : 0.4), t * 0.12);
  }
  (g.fillStyle = 'rgba(40,30,34,.22)'); for (let y = 4; y < h; y += 9) g.fillRect(0, y, w, 3);
  (g.strokeStyle = '#b77aa8'), (g.lineWidth = 2), g.beginPath(), g.moveTo(w * 0.3, h * 0.62), g.quadraticCurveTo(w * 0.5, h * 0.4, w * 0.62, h * 0.56), g.stroke();
};
function wild(g, w, h) {
  slats(g, w, h); const r = dice(77); r();
  for (let k = 0; k < 16; k++) (g.fillStyle = ['#3f8a4d', '#8c2b34', '#c98a3a'][k % 3]), g.beginPath(), g.ellipse(w * (0.08 + 0.84 * r()), h * (0.42 + 0.5 * r()), w * 0.12, h * 0.07, r() * 3, 0, 7), g.fill();
  for (let k = 0; k < 9; k++) {
    const x = w * (0.06 + 0.095 * k), y = h * (0.42 + 0.08 * r()), d = w * (0.1 * r() - 0.03);
    (g.fillStyle = k % 3 ? '#aaa9a7' : '#8d8c8c'), (g.strokeStyle = '#241f24'), (g.lineWidth = 4), g.beginPath(), g.moveTo(x, y), g.lineTo(x + w * 0.13, y + h * 0.04), g.lineTo(x + w * 0.08 + d, h * 0.66), g.lineTo(x + w * 0.14, h * 0.93), g.lineTo(x + w * 0.03, h * 0.95), g.lineTo(x - w * 0.02 + d, h * 0.68), g.closePath(), g.fill(), g.stroke();
  }
  (g.fillStyle = 'rgba(40,30,34,.25)'); for (let y = 4; y < h; y += 9) g.fillRect(0, y, w, 3);
}
function efka(g, w, h) {
  ground(g, w, h, '#f1f1ef'); const x = w / 2, y = h * 0.14, R = w * 0.4, p = (k) => [x + R * Math.sin((k * Math.PI) / 3), y - R * Math.cos((k * Math.PI) / 3)];
  ['#e8842c', '#d6453c', '#7c3f86', '#2f6fae', '#35a6b8', '#6fb36a'].forEach((c, k) => { (g.fillStyle = c), g.beginPath(), g.moveTo(x, y), g.lineTo(...p(k)), g.lineTo(...p(k + 1)), g.fill(); });
  [...'ΕΦΚΑ'].forEach((c, k) => says(g, c, x, h * (0.37 + 0.165 * k), w * 0.7, 'plain', h * 0.15, '#27406f'));
}
const name = (g, w, h) => { ground(g, w, h, '#b4b4b1'), says(g, 'ΙΔΡΥΜΑ ΚΟΙΝΩΝΙΚΩΝ ΑΣΦΑΛΙΣΕΩΝ', w / 2, h * 0.54, w * 0.97, 'plain', h * 0.66, '#3b3b3d'); };
const grid = (g, w, h, cols, rows) => { (g.fillStyle = '#4a4d50'); for (let k = 0; k <= cols; k++) g.fillRect((w * k) / cols - 2, 0, 4, h); for (let k = 0; k <= rows; k++) g.fillRect(0, (h * k) / rows - 2, w, 4); };
const pale = (g, w, h) => { ground(g, w, h, '#a9abaf'); const r = dice(5); for (let k = 0; k < 20; k++) (g.fillStyle = `rgba(${r() > 0.5 ? '225,228,232' : '110,115,122'},.16)`), g.fillRect((w * (k % 4)) / 4, (h * Math.floor(k / 4)) / 5, w / 4, h / 5); grid(g, w, h, 4, 5); };
const blinds = (g, w, h) => { ground(g, w, h, '#a69ea6'), (g.fillStyle = '#d5d6d8'), g.fillRect(0, h * 0.55, w, h * 0.45), (g.fillStyle = 'rgba(40,44,50,.45)'), g.fillRect(0, 0, w, h * 0.12), grid(g, w, h, 4, 2); };

const house = {
  name: 'akadimias-h7 efka', at: AT, seed: 28984, levels: 7, gf: 6.8, fh: 3.33, back: 0, first: 9, paint: STONE, slab: [0.2, BAND],
  ring: [[-4.6, -6.5, 1], [3.3, 5.6, 0], [-10.8, 14.7, 2], [-18.6, 2.6, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[14.44, 'blind']] },
  plain: [['N', 0, null, -0.8, 6.8, 0, STONE]],
  panes: BAYS.flatMap(([a, z]) => [['N', a, z, 3.4, 6.6, 0.04, BIG, OFFICE, 3, 0], ['N', a, z, 8.2, 9.95, 0.04, BIG, OFFICE, 3, 1]]),
  boxes: [
    ...[[0, 1.8], [4.6, 5.5], [8.8, 9.6], [12.6, 14.44]].map(([a, z]) => ['N', a, z, -0.8, 26.75, 0, 0.36, STONE]),
    ...BAYS.flatMap(([a, z]) => [
      ...[[6.6, 8.2], [9.95, 11.85], [16.8, 18.85], [20.55, 22.45], [24.25, 26.7]].map(([y, t]) => ['N', a, z, y, t, 0, 0.32, BAND]),
      ...[16.72, 20.47, 24.17].map((y) => ['N', a, z, y, y + 0.1, 0.05, 0.38, 0x6f9f8a]),
      ['N', a, z, 3.1, 3.4, 0, 0.2, 0x3a383b], ['N', a, z, 4.45, 4.51, 0.04, 0.09, IRON], ['N', a, z, 5.5, 5.56, 0.04, 0.09, IRON],
    ]),
    ['N', 9.34, 9.42, -0.3, 2.75, 2.1, 2.18, YELLOW], ['N', 8.72, 9.42, 2.15, 2.75, 2.11, 2.17, YELLOW],
  ],
  rails: [['N', 0, 5, -0.1, 0.95, 2.3, 'bars', IRON]],
  boards: [
    ['N', 1.8, 4.6, 0, 3.1, 0.06, 'akadimias-h7 one'], ['N', 5.5, 8.8, 0, 3.1, 0.06, 'akadimias-h7 two'], ['N', 9.6, 12.6, 0, 3.1, 0.06, 'akadimias-h7 wild'],
    ['N', 4.68, 5.42, 2.1, 4.55, 0.42, 'akadimias-h7 efka'], ['N', 4.5, 10.2, 7.05, 7.6, 0.4, 'akadimias-h7 name'],
    ...BAYS.flatMap(([a, z]) => [['N', a, z, 11.85, 16.8, 0.05, 'akadimias-h7 pale'], ['N', a, z, 18.85, 20.55, 0.05, 'akadimias-h7 blinds'], ['N', a, z, 22.45, 24.25, 0.05, 'akadimias-h7 blinds']]),
    ['N', 8.76, 9.38, 2.2, 2.7, 2.2, 'akadimias-h7 stop'],
  ],
  pictures: {
    'akadimias-h7 one': [336, 372, silver(31, 4)], 'akadimias-h7 two': [396, 372, silver(58, 4)], 'akadimias-h7 wild': [360, 372, wild],
    'akadimias-h7 efka': [96, 318, efka], 'akadimias-h7 name': [640, 62, name], 'akadimias-h7 pale': [210, 340, pale], 'akadimias-h7 blinds': [210, 120, blinds],
    'akadimias-h7 stop': [70, 56, (g, w, h) => { ground(g, w, h, '#e9e6dc'), (g.fillStyle = '#77756f'); for (const y of [0.25, 0.45, 0.65]) g.fillRect(w * 0.15, h * y, w * 0.7, 4); }],
  },
  street: [['mulberry', 'N', 14.6, 1.9, 1], ['cabinet', 'N', 1.9, 1.8], ['cabinet', 'N', 13.5, 0.75]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_25': { 28984: house } };
