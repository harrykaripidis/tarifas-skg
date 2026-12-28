// Δεριγνύ with 3ης Σεπτεμβρίου and Ρίζου. Measured on Mapillary 651004303103211, 632826295183945, 3518439498484976, 676267231018042, 275756794978167, 559822502777274, 164944723076141, 560575966248925,
// 951329796192364 and 1297190387880878 (June 2023), 752275749203237, 1103820313581670, 112190998319080 and 3346934518963883 (August 2022), 1284352662101105 and 157576866878487 (April 2022).
// The map draws the two office houses as wide as their canopy and balconies: their walls stand further in here, and the garden of the grey house is taken out of its ring.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, ground, says } from './draw.js';

const AT = [-362, -2148];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scribble = (g, x, y, w, h, col, seed, line = 4) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = line), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k < 15; k++) g.bezierCurveTo(x + (w * (k - 1.8 * r())) / 14, y + h * r(), x + (w * (k + 1.4 * r())) / 14, y + h * r(), x + (w * k) / 14, y + h * (0.15 + 0.7 * r())); g.stroke();
};
const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h - 2; k += step) g.fillRect(x, k, w, 2.5); };
const shutter = (col, dark, tag) => (g, w, h) => { slats(g, 0, 0, w, h, col, dark); if (tag) scribble(g, w * 0.08, h * 0.35, w * 0.84, h * 0.4, tag, 7 + w, 6), scribble(g, w * 0.3, h * 0.2, w * 0.4, h * 0.13, '#a59a3c', 3 + w, 3); };

const PALE = 0xcac9cb, TAUPE = 0x6d625e;
const rows = [0, 1, 2, 3].map((k) => 4 + 3.45 * k);
const letters = (w, h, lines) => [w, h, (g) => { ground(g, w, h, '#6d625e'); lines.forEach((t, k) => says(g, t, w / 2, h * (0.3 + 0.42 * k), w * 0.94, 'plain', h * 0.36, '#d9d5cf')); }];
const union = {
  name: 'derigny-septemvriou union', at: AT, seed: 6731, levels: 6, gf: 4, fh: 3.45, back: 1, first: 1, paint: PALE, slab: [0.25, TAUPE],
  ring: [[7.84, 8.34, 1], [22.25, 10.87, 0], [20.9, 18.9, 2], [14.7, 17.8, 2], [14.3, 20, 0], [5.98, 18.57, 1]],
  frames: { N: { wall: 0 }, W: { wall: 5 } },
  storeys: { 0: [[14.63, 'blind']], 5: [[10.4, 'blind']] },
  plain: [['N', 0, null, -0.8, 4, 0, 0xc9c4b8], ['W', 0, null, -0.8, 4, 0, 0xcfcabd]],
  panes: [['N', 5.4, 7.8, 0, 2.7, 0.05, DOOR],
    ...rows.flatMap((y, k) => [['W', 5.3, 7.8, y + 1, y + 2.4, 1.05, BIG, OFFICE, 3, k + 1], ['W', 1, 3.4, y + 0.1, y + 2.5, 0.04, BIG, OFFICE, 2, k + 1], ['W', 8.9, 10.2, y + 0.1, y + 2.5, 0.04, BIG, OFFICE, 1, k + 1],
      ['N', 1, 3.2, y + 1, y + 2.4, 0.04, BIG, OFFICE, 3, k + 1], ['N', 5, 7.2, y + 1, y + 2.4, 0.04, BIG, OFFICE, 3, k + 1], ['N', 10, 12.6, y + 0.1, y + 2.5, 0.04, BIG, OFFICE, 2, k + 1]])],
  boxes: [ // the first closes the bare flank of the neighbour, who stands on the line of the map
    ['N', 0, 0.12, -0.8, 21, 0, 2, 0xb9b3a8],
    ['W', 4.4, 8.7, 3.75, 17.6, 0, 1, PALE], ['N', 5.15, 5.4, -0.4, 3, 0, 0.12, 0x9a9388], ['N', 7.8, 8.05, -0.4, 3, 0, 0.12, 0x9a9388], ['N', 5.15, 8.05, 2.75, 3, 0, 0.14, 0x9a9388],
    ...rows.flatMap((y, k) => { const top = y + (k === 2 ? 0.85 : 0.6); return [['W', -1.15, 4.4, y - 0.26, top, 0, 1.15, TAUPE], ['W', 8.7, 10.26, y - 0.26, top, 0, 1.15, TAUPE], ['N', 8.6, 14.63, y - 0.26, top, 0, 1.15, TAUPE]]; }),
    ['W', -1.2, 10.26, 17.6, 17.85, 0, 1.25, TAUPE], ['N', 8.6, 14.63, 17.6, 17.85, 0, 1.2, TAUPE],
    ...[0.35, 2.2, 3.95, 7.75].map((u) => ['W', u, u + 0.14, 2.2, 2.5, 0, 0.14, 0x55524e]),
  ],
  rails: rows.flatMap((y, k) => { const t = y + (k === 2 ? 0.85 : 0.6); return [['W', -1.1, 4.4, t, 0.42, 1.08, 'bars', 0x4a4644], ['W', 8.7, 10.26, t, 0.42, 1.08, 'bars', 0x4a4644], ['N', 8.6, 15.7, t, 0.42, 1.08, 'bars', 0x4a4644]]; }),
  boards: [['W', 0.8, 1.7, 0.3, 2.9, 0.05, 'derigny-narrow'], ['W', 2.6, 3.5, 0.3, 2.9, 0.05, 'derigny-narrow'], ['W', 4.4, 7.2, 0.05, 2.9, 0.05, 'derigny-wide'], ['W', 8.2, 10.1, 0.05, 2.9, 0.05, 'derigny-wide'],
    ['N', 9.4, 10.9, 0.3, 2.9, 0.05, 'derigny-narrow'], ['N', 12, 13.8, 0.05, 2.9, 0.05, 'derigny-wide'],
    ['W', -1.1, 4.35, 10.72, 11.7, 1.18, 'derigny-omospondia'], ['W', 8.75, 10.24, 10.72, 11.7, 1.18, 'derigny-federation'], ['N', 9, 15.6, 10.72, 11.7, 1.18, 'derigny-omospondia'], ['W', 5.45, 7.65, 10.25, 11.6, 1.05, 'derigny-oval']],
  pictures: {
    'derigny-narrow': [90, 260, shutter('#5d5854', '#3f3b39', '#8a4a35')], 'derigny-wide': [270, 270, shutter('#5a5653', '#3d3a38', '#a9a5b2')],
    'derigny-omospondia': letters(560, 100, ['ΟΜΟΣΠΟΝΔΙΑ', 'ΕΡΓΑΖΟΜΕΝΩΝ ΟΤΕ']), 'derigny-federation': letters(200, 124, ['GREEK TELECOM', 'EMPLOYEES FEDERATION']),
    'derigny-oval': [220, 135, (g, w, h) => { ground(g, w, h, '#cac9cb'), (g.strokeStyle = '#5c5552'), (g.lineWidth = 6), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.46, h * 0.44, 0, 0, 7), g.stroke(), says(g, 'ΟΜΕ - ΟΤΕ', w / 2, h * 0.3, w * 0.6, 'plain', h * 0.2, '#5c5552'), g.beginPath(), g.moveTo(w * 0.36, h * 0.75), g.lineTo(w * 0.5, h * 0.45), g.lineTo(w * 0.64, h * 0.75), g.moveTo(w * 0.42, h * 0.62), g.lineTo(w * 0.62, h * 0.5), g.stroke(); }],
  },
  street: [['mulberry', 'N', 2, 4.2, 1.1], ['mulberry', 'N', 8, 4.2, 1.1], ['mulberry', 'N', 13, 4.2, 1]],
};

const GREY = 0xa9aaac, LIGHT = 0xbdbdbe;
const up = [0, 1, 2, 3, 4].map((k) => 4.6 + 3.05 * k);
const east = [[0.2, 3.2], [4.3, 6.4], [7.45, 9.55], [10.55, 12.65], [13.7, 15.8], [16.8, 18.9]], north = [0, 1, 2, 3, 4, 5].map((k) => [1.5 + 3.12 * k, 3.6 + 3.12 * k]);
const office = {
  name: 'derigny-septemvriou office', at: AT, seed: 30362, levels: 6, gf: 4.6, fh: 3.05, back: 0, first: 1, paint: GREY, slab: [0.2, LIGHT], worn: 0.3,
  ring: [[-32.14, 1.66, 1], [-12.5, 5.51, 1], [-16.56, 25.36, 0], [-28.7, 23, 2], [-26.9, 13.8, 2], [-34.3, 12.3, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[20.01, 'blind']], 1: [[20.26, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.6, 0, 0xb2b1b0], ['E', 0, null, -0.8, 4.6, 0, 0x9c9a98]],
  panes: [['E', 0.2, 2.3, 0, 3, 0.05, DOOR], ...up.slice(1).flatMap((y, k) => [...east.map(([a, z]) => ['E', a, z, y + 1, y + 2.65, 0.04, BIG, OFFICE, z - a > 2.5 ? 3 : 2, k + 2]), ...north.map(([a, z]) => ['N', a, z, y + 1, y + 2.65, 0.04, BIG, OFFICE, 2, k + 2])])],
  boxes: [ // the first two close the bare flanks of the neighbours, who stand on the line of the map
    ['E', 0, 0.12, -0.8, 19.7, 0, 2.28, 0xb9b3a8], ['N', 19.89, 20.01, -0.8, 19.7, 0, 2.28, 0xb9b3a8],
    ['E', 0, 22.56, 4.02, 4.36, 0, 2.3, 0xd2d1ce], ['N', 0, 20, 4.02, 4.36, 0, 2.3, 0xd2d1ce],
    ['E', 0, 21.16, 19.8, 20.05, 0, 0.9, LIGHT], ['N', 0, 20, 19.8, 20.05, 0, 0.9, LIGHT],
    ...[3.45, 6.6, 9.75, 12.85, 15.95, 19.1].map((u) => ['E', u, u + (u > 19 ? 1.14 : 0.65), 4.36, 19.8, 0, 0.26, LIGHT]), ...north.map(([a]) => ['N', a - 0.85, a - 0.25, 4.36, 19.8, 0, 0.26, LIGHT]),
    ...up.flatMap((y) => [['E', 0, 20.2, y + 0.8, y + 0.96, 0, 0.18, LIGHT], ['N', 0, 20, y + 0.8, y + 0.96, 0, 0.18, LIGHT]]),
    ...[5.75, 12.5, 19.35].map((u) => ['E', u, u + 0.5, -0.8, 4.1, 0, 0.25, LIGHT]), ['N', 2.65, 2.75, -0.8, 4.1, 0, 0.08, 0x8d8983], ['N', 5.4, 5.6, -0.8, 4.1, 0, 0.12, LIGHT], ['N', 10.3, 10.7, -0.8, 4.1, 0, 0.12, LIGHT],
    ['E', 11.3, 17.3, -0.4, 0.45, 3.4, 4.6, 0xaaa59b], ...[4.6, 8.2, 11.2, 14.3, 17.2].map((u) => ['E', u, u + 0.8, 4.75, 5.3, 0.2, 0.55, 0xd8d6d0]),
  ],
  rails: [['E', 0.2, 2.2, 0, 0.9, 6.5, 'bars', 0x7b4438]],
  boards: [['E', 2.9, 5.5, 0.05, 3.1, 0.05, 'derigny-louvre'], ['E', 6.35, 12.4, 0.05, 3.35, 0.05, 'derigny-bay'], ['E', 13.1, 19.2, 0.05, 3.35, 0.05, 'derigny-bay'],
    ['N', 5.9, 9.9, 0.7, 3.35, 0.05, 'derigny-louvre'], ['N', 11.6, 15.8, 0.7, 3.35, 0.05, 'derigny-louvre'], ['N', 0.1, 2.6, 0.2, 2.6, 0.05, 'derigny-tags'], ['N', 2.8, 5.3, 0.2, 2.6, 0.05, 'derigny-tags'],
    ['N', 0.25, 0.85, 3.05, 3.4, 0.06, 'derigny-plate'], ...east.map(([a, z]) => ['E', a, z, 5.55, 7.25, 0.05, 'derigny-louvre']), ...north.map(([a, z]) => ['N', a, z, 5.55, 7.25, 0.05, 'derigny-louvre'])],
  pictures: {
    'derigny-louvre': [240, 170, shutter('#5a5754', '#3a3735')],
    'derigny-bay': [600, 330, (g, w, h) => { slats(g, 0, 0, w, h, '#534f4c', '#35322f'); (g.fillStyle = '#625e5b'); for (let k = 0; k <= 6; k++) g.fillRect((w * k) / 6 - 3, 0, 5, h); (g.fillStyle = '#57524f'), g.fillRect(w * 0.83, h * 0.24, w * 0.16, h * 0.76), (g.fillStyle = '#c8a92f'), g.fillRect(w * 0.88, h * 0.4, 26, 14), scribble(g, w * 0.03, h * 0.35, w * 0.16, h * 0.15, '#2f2d2f', 11, 3); }],
    'derigny-tags': [250, 240, (g, w, h) => { ground(g, w, h, '#b2b1b0'); scribble(g, 40, 20, 110, 50, '#33323a', 5, 3), scribble(g, 130, 60, 100, 40, '#35489a', 9, 4), scribble(g, 20, 110, 200, 70, '#2a2a2e', 23, 8), scribble(g, 30, 120, 180, 60, '#a04a72', 31, 3), scribble(g, 10, 190, 120, 35, '#4a5da8', 41, 3); }],
    'derigny-plate': [90, 52, (g, w, h) => { ground(g, w, h, '#24408c'), says(g, 'ΔΕΡΙΓΝΥ', w / 2, h * 0.38, w * 0.86, 'plain', 18, '#eef0f4'), says(g, 'DERIGNY', w / 2, h * 0.74, w * 0.7, 'plain', 11, '#eef0f4'); }],
  },
  street: [['clear', 'E', 14.6, 6.4, 2, 'tree'], ['clear', 'E', 5.1, 6.4, 2, 'tree'], ['mulberry', 'E', 4.1, 6, 1.1], ['mulberry', 'N', 10.5, 4.5, 1.2], ['mulberry', 'N', 16.1, 4.5, 1.1], ...[9, 11.5, 14, 16.5].map((u) => ['bollard', 'E', u, 6.5]), ['basket', 'E', 19.6, 5.6]],
};

const BLUE = 0x1b2762, SAND = 0xc6b9a4, GREEN = 0x2b8b69;
const higher = [1, 2, 3, 4].map((k) => 5 + 3.15 * k);
const goods = (g, x, y, w, h, seed, n) => { const r = dice(seed); for (let k = 0; k < n; k++) (g.fillStyle = ['#c9452f', '#e0b53a', '#4d8f5a', '#e6e2d8', '#3f6fae', '#b7467e'][k % 6]), g.fillRect(x + w * r(), y + h * r(), 7 + 10 * r(), 8 + 12 * r()); };
function throttle(g, w, h) {
  ground(g, w, h, '#1c1b1d'); const m = h / 4.1;
  g.save(), g.transform(1, 0, -0.18, 1, 0, 0), says(g, 'FULL', w * 0.29, m * 0.5, w * 0.28, 'plain', m * 0.6, '#e8e6e2', 800), says(g, 'THROTTLE', w * 0.68, m * 0.5, w * 0.5, 'plain', m * 0.6, '#c22a26', 800), g.restore();
  says(g, 'SALES PARTS SERVICE TIRES', w * 0.42, m * 1.02, w * 0.7, 'plain', m * 0.17, '#d9d7d3'), says(g, '3ης SEPTEMVRIOU ST. 118 - ATHENS', w * 0.42, m * 1.36, w * 0.76, 'plain', m * 0.17, '#d9d7d3');
  (g.strokeStyle = '#e8e6e2'), (g.lineWidth = 3), g.beginPath(), g.moveTo(w * 0.78, m * 1.1), g.lineTo(w * 0.84, m * 0.95), g.lineTo(w * 0.87, m * 1.2), g.lineTo(w * 0.95, m * 0.75), g.stroke();
  ['HONDA', 'YAMAHA', 'SUZUKI', 'Kawasaki', 'PIAGGIO', 'KTM'].forEach((t, k) => says(g, t, w * (0.09 + 0.165 * k), m * 1.9, w * 0.14, 'plain', m * 0.14, ['#d9483c', '#e8e6e2', '#c9574c', '#63b04a', '#dfe3ea', '#e58a2c'][k]));
  (g.fillStyle = '#3a4146'), g.fillRect(8, m * 2.12, w * 0.66, m * 1.85), (g.fillStyle = '#23272a'), g.fillRect(w * 0.71, m * 2.12, w * 0.27, m * 1.98);
  for (const x of [0.2, 0.46]) (g.fillStyle = '#8f2320'), g.beginPath(), g.ellipse(w * x, m * 3.2, w * 0.09, m * 0.2, -0.2, 0, 7), g.fill(), (g.strokeStyle = '#121314'), (g.lineWidth = 6), g.beginPath(), g.arc(w * (x - 0.07), m * 3.55, m * 0.22, 0, 7), g.stroke(), g.beginPath(), g.arc(w * (x + 0.08), m * 3.55, m * 0.22, 0, 7), g.stroke();
}
function psilika(g, w, h) {
  const m = h / 4.9; ground(g, w, h, '#7a2130'), (g.fillStyle = '#5f1824'), g.fillRect(w * 0.5, 0, 3, m * 1.6);
  (g.fillStyle = '#efece6'), g.fillRect(0, m * 1.62, w, m * 0.5), (g.fillStyle = '#c4232a'), g.fillRect(0, m * 1.62, w * 0.15, m * 0.5), g.fillRect(w * 0.85, m * 1.62, w * 0.15, m * 0.5), says(g, 'ΨΙΛΙΚΑ', w / 2, m * 1.89, w * 0.6, 'plain', m * 0.4, '#1f1d1e', 800);
  (g.fillStyle = '#1e1b1c'), g.fillRect(0, m * 2.2, w, m * 2.7), (g.fillStyle = '#8c2430'), g.fillRect(0, m * 2.2, w, m * 0.35); for (let x = 0; x < w; x += 14) g.beginPath(), g.arc(x + 7, m * 2.55, 7, 0, 7), g.fill();
  goods(g, w * 0.05, m * 2.8, w * 0.34, m * 1.8, 12, 90), goods(g, w * 0.66, m * 2.8, w * 0.28, m * 1.8, 19, 80);
}
function grocer(g, w, h) {
  const m = h / 4.7; ground(g, w, h, '#3b3430'), (g.fillStyle = '#5a5049'), g.fillRect(w * 0.03, m * 0.15, w * 0.94, m * 1.2), (g.fillStyle = '#7d746b'), g.fillRect(0, m * 1.35, w, m * 0.12);
  (g.fillStyle = '#d6a826'), g.fillRect(0, m * 1.6, w, m * 0.5), (g.fillStyle = '#b3261f'), g.fillRect(0, m * 1.6, w * 0.24, m * 0.5), g.fillRect(w * 0.8, m * 1.6, w * 0.2, m * 0.5), says(g, 'ΠΑΝΤΟΠΩΛΕΙΟ', w * 0.52, m * 1.87, w * 0.52, 'plain', m * 0.3, '#a3201c', 800);
  (g.fillStyle = '#171516'), g.fillRect(0, m * 2.15, w, m * 2.55), (g.fillStyle = '#c23a30'), g.fillRect(w * 0.1, m * 2.2, w * 0.5, m * 0.14);
  (g.fillStyle = '#b9b5aa'), g.fillRect(w * 0.66, m * 2.3, w * 0.3, m * 2.1); for (let k = 0; k < 7; k++) goods(g, w * 0.67, m * (2.35 + 0.28 * k), w * 0.25, m * 0.08, 5 + k, 34);
  goods(g, w * 0.02, m * 3.4, w * 0.55, m * 0.95, 77, 130); for (let k = 0; k < 6; k++) (g.fillStyle = ['#e2b52f', '#4f9d4c', '#d5473a'][k % 3]), g.beginPath(), g.arc(w * 0.045, m * (2.4 + 0.3 * k), m * 0.13, 0, 7), g.fill();
}
const abyss = {
  name: 'derigny-septemvriou abyssos', at: AT, seed: 9830, levels: 6, gf: 5, fh: 3.15, back: 0, first: 1, sun: true, paint: SAND, slab: [0.24, 0xd3cdc1], worn: 0.25,
  flats: { rail: 'wall', iron: 0x56575d, cloth: GREEN, stripes: false },
  ring: [[27.2, -21.4, 0], [23.7, -2.3, 1], [9.8, -4.8, 1], [13.3, -23.9, 0]],
  frames: { S: { wall: 1 }, W: { wall: 2 } },
  storeys: { 1: [[5.4, 'blind'], [14.12, 'flats']], 2: [[3.5, 'flats', { rail: 'bars', cloth: 0x27509a, tint: 0xcbb694 }], [7.6, 'blind'], [19.42, 'flats']] },
  plain: [['S', 0, 6.3, -0.8, 5, 0, BLUE], ['S', 6.3, null, -0.8, 5, 0, 0x8f877b, 0.6], ['W', 0, 3.5, -0.8, 5, 0, 0xc9ae78], ['W', 3.5, 12.9, -0.8, 5, 0, 0xb8b0a2, 0.4], ['W', 12.9, null, -0.8, 5, 0, BLUE]],
  panes: [['W', 13.5, 18.8, 0.1, 2.95, 0.05, SHOP, CLOTHES, 3], ['S', 1, 5.9, 0.6, 2.95, 0.05, SHOP, CLOTHES, 2], ['S', 9, 10.7, 0, 2.7, 0.05, DOOR], ['W', 5.75, 7.25, 5.1, 7.4, 0.04, BIG, OFFICE, 1, 1], ['S', 1.8, 3.4, 5.1, 7.4, 0.04, BIG, OFFICE, 1, 1],
    ...higher.flatMap((y, k) => [['W', 5.75, 7.25, y + 0.9, y + 2.5, 0.04, BIG, OFFICE, 1, k + 2], ['S', 1.8, 3.2, y + 0.9, y + 2.5, 0.04, BIG, OFFICE, 1, k + 2]])],
  boxes: [
    ['W', 3.5, 7.6, 4.8, 5.06, 0, 1.15, 0xd3cdc1], ['W', 3.5, 7.6, 5.06, 5.95, 1.05, 1.14, 0x56575d], ['S', -1.15, 5.4, 4.8, 5.06, 0, 1.15, 0xd3cdc1], ['S', -1.1, 5.4, 5.06, 5.95, 1.05, 1.14, 0x56575d],
    ['W', 3.42, 3.6, -0.8, 20.75, 0, 0.12, 0x8d8272], ['W', 12.92, 19.4, 3.05, 3.4, 0, 0.3, 0x46508c], ['S', 0.9, 6.2, 3.05, 3.4, 0, 0.3, 0x46508c],
    ['W', 3.5, 19.42, 20.75, 21.2, 0, 1.1, 0x9c8375], ['S', -1.1, 14.1, 20.75, 21.2, 0, 1.1, 0x9c8375], ['W', 7.95, 8.35, -0.8, 5, 0, 0.12, 0xb8b0a2],
  ],
  cloths: [['W', 13, 19.6, 3.05, 1.9, 0.85, 0x5f7898], ['S', 0.8, 6.2, 3.05, 1.7, 0.8, 0x5f7898], ['S', 0.6, 5, 7.75, 1.3, 0.6, GREEN], ['W', 5.6, 7.4, 13.9, 0.8, 1, GREEN]],
  boards: [['W', 0.3, 3.2, 0, 4.9, 0.06, 'derigny-psilika', 0.25], ['W', 4.1, 7.9, 0.05, 4.15, 0.06, 'derigny-throttle', 0.2], ['W', 8.45, 12.75, 0, 4.7, 0.06, 'derigny-grocer', 0.3],
    ['W', 14.6, 18.6, 3.5, 4.2, 0.06, 'derigny-abyssos', 0.2], ['S', 1.05, 3.6, 0.15, 1.3, 0.07, 'derigny-film'], ['S', 0.25, 0.85, 1.1, 2.3, 0.05, 'derigny-poster'], ['S', 6.5, 8.5, 0, 2.8, 0.05, 'derigny-dirty'], ['S', 11.2, 13.6, 0, 2.9, 0.05, 'derigny-dirty']],
  pictures: {
    'derigny-psilika': [290, 490, psilika], 'derigny-throttle': [418, 451, throttle], 'derigny-grocer': [430, 470, grocer],
    'derigny-abyssos': [400, 70, (g, w, h) => { ground(g, w, h, '#1b2762'); [...'ΑΒΥΣΣΟΣ'].forEach((c, k) => says(g, c, w * (0.08 + 0.115 * k), h * 0.54, 60, 'slab', 50, '#c9c7c2')), (g.fillStyle = '#c9b9a0'), g.fillRect(w * 0.88, h * 0.3, w * 0.09, h * 0.4); }],
    'derigny-film': [250, 115, (g, w, h) => { ground(g, w, h, '#2b6f9e'), (g.fillStyle = '#3f8dbb'), g.fillRect(0, 0, w, h * 0.35), scribble(g, 20, 48, 190, 12, '#cfe0ea', 3, 3), scribble(g, 20, 76, 110, 10, '#cfe0ea', 8, 3); }],
    'derigny-poster': [66, 130, (g, w, h) => { ground(g, w, h, '#1b2762'), (g.fillStyle = '#d98a2b'), g.fillRect(6, 2, 50, 42), (g.fillStyle = '#e8e4de'), g.fillRect(3, 50, 60, 76), (g.fillStyle = '#b63a32'); for (const y of [58, 74, 90, 108]) g.fillRect(9, y, 46, 6); }],
    'derigny-dirty': [200, 280, shutter('#57524c', '#3a3632', '#85817a')],
  },
  glows: [['W', 16.2, 1.2, 2.6, 3, 2, 1], ['W', 10.6, 1.2, 2.6, 2.4, 1.9, 1.3]],
  street: [['clear', 'W', 8, 4.7, 2, 'tree'], ['mulberry', 'W', 9, 3.5, 1], ['mulberry', 'W', 13.5, 3.5, 0.9], ['mulberry', 'S', 6.8, 2.5, 1.1], ['mulberry', 'S', 12.4, 2.5, 1.1], ['scooter', 'W', 7, 4.3], ['scooter', 'W', 15.4, 4.3], ['bollard', 'W', 4, 4.5], ['bollard', 'W', 11, 4.5]],
};

const ASH = 0xbac0c4, STONE = 0xa89f90;
const villa = {
  name: 'derigny-septemvriou villa', at: AT, seed: 4910, levels: 2, gf: 5.2, fh: 4, back: 0, first: 1, paint: ASH, slab: [0.2, 0xcfcfca], worn: 0.45,
  ring: [[-25.1, -27.3, 0], [-19.2, -26.2, 2], [-19.5, -24.7, 2], [-16.95, -24.25, 1], [-19.85, -8.65, 1], [-28.2, -10.1, 0]],
  frames: { E: { wall: 3 }, S: { wall: 4 } },
  storeys: { 3: [[15.87, 'blind']], 4: [[8.47, 'blind']] },
  plain: [['E', 0, null, -0.8, 5.2, 0, ASH, 0.45], ['S', 0, null, -0.8, 1.65, 0, 0x7f8387, 0.4], ['S', 0, null, 1.65, 5.2, 0, ASH, 0.4]],
  panes: [['S', 4, 5.1, 0.25, 2.9, 0.06, DOOR], ['S', 6.35, 7.45, 1.9, 4.1, 0.05, BIG, OFFICE, 1, 1], ['S', 1.2, 2.3, 1.9, 4.1, 0.05, BIG, OFFICE, 1, 1],
    ...[5.2].flatMap((y, k) => [...[1.2, 4, 6.35].map((u) => ['S', u, u + 1.1, y + 0.4, y + 2.8, 0.05, BIG, OFFICE, 1, k + 1]), ...[2, 6.4, 10.8].map((u) => ['E', u, u + 1.2, y + 0.9, y + 2.8, 0.05, BIG, OFFICE, 1, k + 1])]), ...[2, 6.4, 10.8].map((u) => ['E', u, u + 1.2, 2, 3.9, 0.05, BIG, OFFICE, 1, 1])],
  boxes: [
    ['S', 0, 3.7, 1.6, 1.8, 0, 0.1, STONE], ['S', 5.4, 8.5, 1.6, 1.8, 0, 0.1, STONE], ['S', 0, 3.7, -0.8, 0.35, 0, 0.1, STONE], ['S', 5.4, 8.5, -0.8, 0.35, 0, 0.1, STONE],
    ['S', 3.7, 4, -0.4, 3.2, 0, 0.18, STONE], ['S', 5.1, 5.4, -0.4, 3.2, 0, 0.18, STONE], ['S', 3.7, 5.4, 2.95, 3.2, 0, 0.2, STONE], ['S', 3.5, 5.6, 3.5, 3.65, 0, 0.8, 0xc9cac6], ['S', 3.7, 5.4, -0.4, 0.2, 0, 0.5, STONE],
    ['S', 6, 7.9, 5.05, 5.25, 0, 0.9, 0xc9cac6], ['S', 0, 8.75, 9.2, 9.45, 0, 0.3, 0xd2d3cf], ['E', 0, 15.87, 9.2, 9.45, 0, 0.3, 0xd2d3cf],
    ['E', 0.2, 14, -0.4, 1.2, 3.05, 3.3, 0x5c6a55], ['E', -0.35, 0.2, -0.4, 2.1, 2.9, 3.4, 0xb9b1a4], ['S', 8.5, 8.8, -0.4, 2, -0.3, 0, 0xb9b1a4], ['S', 8.8, 11.3, 0, 0.9, -0.15, -0.1, 0x33363a],
  ],
  rails: [['E', 0.2, 14, 1.2, 1.25, 3.18, 'bars', 0x23262a], ['S', 8.8, 11.4, 0.9, 1.4, -0.12, 'bars', 0x23262a], ['S', 6.2, 7.6, 1.85, 0.7, 0.25, 'ornate', 0x2a2b2d], ['S', 6, 7.9, 5.25, 0.95, 0.85, 'ornate', 0x2a2b2d]],
  boards: [['S', 6.4, 7.4, 0.55, 1.45, 0.05, 'derigny-grille'], ['S', 1.3, 2.2, 0.55, 1.45, 0.05, 'derigny-grille'], ['E', 0.3, 5.3, 0, 1.18, 3.33, 'derigny-green'], ['E', -0.33, 0.18, 0.9, 1.9, 3.43, 'derigny-notice']],
  pictures: {
    'derigny-grille': [100, 90, (g, w, h) => { ground(g, w, h, '#2b2d30'), (g.fillStyle = '#6c7074'); for (let x = 4; x < w; x += 12) g.fillRect(x, 0, 3, h); g.fillRect(0, h * 0.5, w, 4); }],
    'derigny-green': [500, 118, (g, w, h) => { ground(g, w, h, '#54684f'); scribble(g, 10, 20, 130, 70, '#1f2220', 13, 7), scribble(g, 160, 25, 150, 40, '#7d3a34', 29, 4), scribble(g, 190, 65, 160, 35, '#2a3029', 37, 4), scribble(g, 370, 20, 110, 80, '#3f9d9a', 43, 6); }],
    'derigny-notice': [60, 118, (g, w, h) => { ground(g, w, h, '#dcd9d2'), (g.fillStyle = '#6f6d6b'); for (let y = 12; y < 70; y += 11) g.fillRect(8, y, 44, 4); (g.fillStyle = '#b5302b'), g.fillRect(0, 82, w, 20); }],
  },
  street: [['mulberry', 'S', 1.9, 2.5, 1], ['mulberry', 'S', 5.9, 2.5, 0.9], ['mulberry', 'E', 9.5, 5.6, 1.2], ['mulberry', 'E', 3, 1.7, 0.7], ['bush', 'E', 5.5, 1.8, 1.2], ['mulberry', 'E', 8, 1.6, 0.8]],
};

const fresh = {
  name: 'derigny-septemvriou new', at: AT, seed: 7364, levels: 8, gf: 4, fh: 3.1, back: 0, first: 1, paint: 0xdad8d3, slab: [0.3, 0xe6e4df],
  flats: { rail: 'wall', iron: 0xdedcd8, cloth: false }, ring: [[20.4, 21.2, 0], [18.5, 31.4, 0], [3.7, 28.6, 1], [5, 18.4, 0]],
  frames: { W: { wall: 2 } }, storeys: { 2: [[10.28, 'flats']] }, plain: [['W', 0, null, -0.8, 4, 0, 0xb9b6b0]],
  panes: [['W', 0.6, 2.4, 0, 2.8, 0.05, DOOR], ['W', 3.2, 9.6, 0.1, 3.2, 0.05, BIG, SMALL, 3]],
  boxes: [], boards: [], pictures: {},
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_18': { 6731: union, 30362: office, 9830: abyss, 4910: villa, 7364: fresh } };
