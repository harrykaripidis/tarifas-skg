// Αθηναΐδος with Αγίας Ειρήνης. Measured on Mapillary 873226562097733, 1570770970601749, 836879588974019, 1752132442841256, 1348303889935518, 1156623943290086, 1169846821999054, 709668715235901, 909400291417804 and 876852354901791 (December 2025), 980055009992383 (June 2023).
// 1570770970601749 stands some ten metres further south than its position says: the clothes shop in it belongs to the next house, not to the pink one.
// The garlands of December are left out on purpose.
import { BIG, CAFE, DOOR, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-631, -165];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const CREAM = 0xbfa983, WHITE = 0xe2ddd2, RED = 0xb5382f, BLACK = 0x1d1e20;
const floors = [0, 1, 2, 3].map((k) => 4.5 + 2.95 * k);
const row = (front, us, wide) => floors.flatMap((y, k) => us.flatMap((u) => [[front, u + wide / 2 - 1.3, u + wide / 2 + 1.3, y + 0.02, y + 2.92, 0.04, WINDOW, 0, 1, k + 1]]));
const sills = (front, us, wide) => floors.flatMap((y) => us.map((u) => [front, u - 0.12, u + wide + 0.12, y + 0.7, y + 0.83, 0, 0.16, 0xa08e70]));
const stripes = (g, w, h) => { ground(g, w, h, '#e9e2d8'); g.fillStyle = '#c4473d'; for (let x = 0; x < w; x += 20) g.fillRect(x, 0, 10, h); };
const lattice = (g, w, h) => { ground(g, w, h, '#17181a'); (g.strokeStyle = '#8d8a82'), (g.lineWidth = 2), g.beginPath(); for (let x = -h; x < w; x += 12) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); };
const luk = (g, w, h) => { ground(g, w, h, '#e2ddd2'), says(g, 'LUKUMΑΔΕΣ', w / 2, h * 0.38, w * 0.9, 'slab', h * 0.52, '#a92a26', 800), says(g, 'AUTHENTIC GREEK DELIGHTS', w / 2, h * 0.8, w * 0.86, 'plain', h * 0.17, '#a92a26'); };
const wok = (g, w, h) => { ground(g, w, h, '#17181a'), (g.fillStyle = '#c8372c'), g.fillRect(w * 0.1, h * 0.25, w * 0.09, h * 0.5), says(g, 'STREET', w * 0.45, h * 0.52, w * 0.4, 'plain', h * 0.6, '#c8372c', 800), says(g, 'WOK', w * 0.78, h * 0.52, w * 0.22, 'plain', h * 0.6, '#77706a', 800); };

const lukumades = {
  name: 'athinaidos-eirinis lukumades', at: AT, seed: 20649, levels: 5, gf: 4.5, fh: 2.95, back: 0, first: 9, paint: CREAM, slab: [0.18, 0xb3a184],
  ring: [[-20.2, 13.9, 0], [-19.4, 9.8, 0], [-12.7, 11.3, 0], [-9.8, 0.6, 1], [-0.3, 2.0, 1], [-2.5, 13.4, 0], [-10.2, 11.9, 0], [-10.9, 15.6, 0]],
  frames: { N: { wall: 3 }, E: { wall: 4 } },
  storeys: { 3: [[9.64, 'blind']], 4: [[11.68, 'blind']] },
  worn: 0.25,
  plain: [['E', 0, 1.6, -0.8, 4.5, 0, 0xb09a78], ['E', 1.6, 4.7, -0.8, 4.5, 0, 0x2a2a2b], ['E', 4.7, null, -0.8, 4.5, 0, WHITE], ['N', 0, 6.4, -0.8, 4.5, 0, WHITE], ['N', 6.4, null, -0.8, 4.5, 0, 0x8f8473]],
  panes: [
    ...row('E', [2.3, 6.3, 9.6], 1.4), ...row('N', [1.2, 4.3, 7.3], 1.4),
    ['E', 0.55, 1.35, 0, 2.3, 0.05, DOOR], ['E', 1.95, 4.4, 0.05, 2.6, 0.05, BIG, CAFE], ['E', 5, 7.3, 0.9, 3, 0.05, SHOP, CAFE, 2], ['E', 7.75, 10, 0.9, 3, 0.05, SHOP, CAFE, 2], ['E', 10.45, 11.4, 0.05, 2.9, 0.05, BIG, CAFE],
    ['N', 0.5, 1.8, 0.05, 2.9, 0.05, BIG, CAFE], ['N', 2.6, 6, 0.6, 3, 0.05, BIG, CAFE, 3], ['N', 8.2, 9.3, 0, 2.5, 0.05, DOOR],
  ],
  boxes: [
    ...sills('E', [2.3, 6.3, 9.6], 1.4), ...sills('N', [1.2, 4.3, 7.3], 1.4),
    ['E', 4.7, 11.68, 4.4, 4.6, 0, 0.55, WHITE], ['N', -0.5, 9.64, 4.41, 4.59, 0, 0.7, WHITE],
    ['E', 5, 7.3, 0, 0.85, 0, 0.1, 0x3a2f2a], ['E', 7.75, 10, 0, 0.85, 0, 0.1, 0x3a2f2a], ['E', 4.95, 10, 0.88, 0.95, 0, 0.35, 0x8a5a34], ['E', 1.65, 4.7, 2.62, 2.7, 0, 0.12, BLACK],
    ['E', 0, 11.68, 16.3, 16.55, 0, 0.4, 0xb3a184], ['N', 0, 9.64, 16.31, 16.54, 0, 0.4, 0xb3a184],
    ['E', 2.2, 3, 4.72, 5.25, 0, 0.35, 0xd6d4cc], ['E', 3.2, 4, 4.72, 5.25, 0, 0.35, 0xd6d4cc], ['N', 2.7, 3.5, 4.8, 5.4, 0, 0.35, 0xd6d4cc], ['N', 6.2, 7, 5.2, 5.8, 0, 0.35, 0xd6d4cc],
    ['E', 9.95, 10.3, 1.4, 2.3, 0.02, 0.1, RED],
  ],
  cloths: [['E', 1.7, 4.65, 3.85, 1, 0.4, BLACK, 0.2], ['E', 4.8, 8.6, 4.3, 2.6, 1.1, 0xdcd3c8, 0.1], ['E', 8.7, 11.5, 4.35, 1.6, 0.35, 0xd9b9b0, 0.12]],
  boards: [
    ['E', 4.85, 8.55, 3.25, 4.25, 0, 'stripes', 0, 'cloth'], ['E', 4.8, 8.6, 2.72, 3.2, 2.63, 'inside'],
    ['E', 9.3, 11.6, 3.15, 3.95, 0.07, 'luk', 0.15], ['N', 0.1, 2.3, 3.15, 3.8, 0.07, 'luk', 0.15], ['N', 0.3, 6.2, 3.85, 4.38, 0.06, 'lattice'],
    ['E', 1.8, 4.55, 2.72, 3.08, 0.14, 'wok', 0.2], ['E', 1.7, 4.65, 3.9, 4.38, 0.06, 'louvre'],
  ],
  rounds: [['E', 6.2, 3.3, 0.3, 0, 0.8, RED], ['E', 8.3, 3, 0.3, 0, 0.8, RED], ['E', 9.9, 2.4, 0.3, 0, 0.8, RED], ['E', 6.2, 3.3, 0.45, 0.8, 0.86, 0xd9a03a], ['E', 8.3, 3, 0.45, 0.8, 0.86, 0xd9a03a], ['E', 9.9, 2.4, 0.45, 0.8, 0.86, 0xd9a03a]],
  street: [['clear', 'E', 6, 4, 6, 'stuff'], ['orange', 'E', 6.6, 4.8, 1.3]],
  pictures: {
    stripes: [380, 60, stripes], lattice: [420, 40, lattice], luk: [280, 96, luk], wok: [300, 40, wok],
    inside: [440, 56, (g, w, h) => { ground(g, w, h, '#b83a31'), says(g, 'take a luk inside', w / 2, h * 0.5, w * 0.8, 'brush', h * 0.74, '#f3ece4'); }],
    louvre: [60, 60, (g, w, h) => { ground(g, w, h, '#34322f'); g.fillStyle = '#121212'; for (let y = 4; y < h; y += 10) g.fillRect(0, y, w, 5); }],
  },
  glows: [['E', 3.2, 1.2, 2.6, 1.6, 1.9, 1], ['E', 8.4, 1.6, 3.4, 3, 2.2, 1.2], ['N', 2, 1.2, 3, 2, 2, 1]],
};

/** Site hoarding: corrugated sheet with sprayed letters nobody can read. tags: [from, to, foot, height, fill, rim] in shares of the picture */
const sheet = (seed, tags) => (g, w, h) => {
  ground(g, w, h, '#7b807f'); const r = dice(seed);
  for (const [a, z, foot, tall, fill, rim] of tags) {
    const n = 5, b = ((z - a) * w) / n; g.lineJoin = 'round';
    for (let k = 0; k < n; k++) {
      const x = a * w + k * b, y = h * (1 - foot), t = h * tall; g.beginPath(), g.moveTo(x, y - t * 0.1 * r());
      g.lineTo(x + b * 0.2, y - t * (0.8 + 0.2 * r())), g.lineTo(x + b * (0.8 + 0.3 * r()), y - t * (0.75 + 0.25 * r())), g.lineTo(x + b * 0.65, y - t * 0.5), g.lineTo(x + b * (0.95 + 0.2 * r()), y - t * 0.3 * r()), g.lineTo(x + b * 0.45, y - t * 0.25), g.closePath();
      (g.strokeStyle = rim), (g.lineWidth = 11), g.stroke(), (g.fillStyle = fill), g.fill();
    }
  }
  (g.strokeStyle = '#25282b'), (g.lineWidth = 2.5); for (let k = 0; k < 7; k++) { let x = w * r(), y = h * (0.35 + 0.35 * r()); g.beginPath(), g.moveTo(x, y); for (let i = 0; i < 7; i++) g.lineTo((x += 7), y + (r() - 0.5) * 26); g.stroke(); }
  for (let x = 0; x < w; x += 8) (g.fillStyle = 'rgba(20,24,26,.38)'), g.fillRect(x, 0, 3, h), (g.fillStyle = 'rgba(255,255,255,.2)'), g.fillRect(x + 4, 0, 2, h);
  (g.fillStyle = 'rgba(30,30,30,.45)'), g.fillRect(0, h * 0.36, w, 2);
};
const net = (g, w, h) => { const r = dice(9); ground(g, w, h, '#184b3c'); for (let k = 0; k < 40; k++) (g.fillStyle = k % 2 ? 'rgba(10,40,32,.16)' : 'rgba(90,160,130,.1)'), g.fillRect(w * r(), 0, 4 + 14 * r(), h); (g.fillStyle = 'rgba(8,34,27,.5)'); for (const y of [0.33, 0.66]) g.fillRect(0, h * y, w, 2); };
const NET = 0x184b3c, SLAB = 0x7d7a73;
const site = {
  name: 'athinaidos-eirinis site', at: AT, seed: 17941, levels: 2, gf: 5, fh: 4.8, back: 0, first: 9, paint: NET, slab: [0.1, NET],
  ring: [[-27.0, -7.6, 2], [-22.4, -24.8, 0], [-8.4, -20.2, 0], [-9.2, -16.1, 0], [2.6, -13.1, 1], [0.5, -2.7, 1]],
  frames: { W: { wall: 0 }, E: { wall: 4 }, S: { wall: 5 } },
  storeys: { 0: [[17.79, 'blind']], 4: [[10.62, 'blind']], 5: [[27.95, 'blind']] },
  plain: [['W', 0, null, -0.8, 5, 0, 0x7f8382], ['E', 0, null, -0.8, 5, 0, 0x7f8382], ['S', 0, null, -0.8, 5, 0, 0x7f8382]],
  panes: [],
  boxes: [['S', 0, 27.95, 5, 5.22, 0, 1.1, SLAB], ['S', 0, 27.95, 5.22, 5.75, 1.02, 1.1, 0x5d615e], ['W', 0, 17.79, 5.01, 5.21, 0, 1, SLAB]],
  boards: [
    ['E', 0, 10.6, 0, 5, 0.05, 'black'], ['S', 0, 9.3, 0, 5, 0.05, 'blue'], ['S', 9.3, 18.6, 0, 5, 0.05, 'pink'], ['S', 18.6, 27.9, 0, 5, 0.05, 'blue'], ['W', 0, 8.9, 0, 5, 0.05, 'blue'], ['W', 8.9, 17.75, 0, 5, 0.05, 'pink'],
    ['E', 0, 10.6, 5, 9.8, 0.05, 'net'], ['S', 0, 14, 5.8, 9.8, 0.05, 'net'], ['S', 14, 27.9, 5.8, 9.8, 0.05, 'net'], ['W', 0, 17.75, 5.25, 9.8, 0.05, 'net'],
  ],
  street: [['clear', 'E', 1, 8, 3.5]],
  pictures: {
    black: [600, 290, sheet(5, [[0.02, 0.92, 0.1, 0.5, '#c5332b', '#c5332b'], [0.05, 0.9, 0.13, 0.4, '#17181a', '#eceae4']])],
    blue: [520, 280, sheet(11, [[0.04, 0.5, 0.06, 0.42, '#2b7fa8', '#1a1c1f'], [0.55, 0.95, 0.08, 0.34, '#dfe3e2', '#1a1c1f']])],
    pink: [520, 280, sheet(23, [[0.03, 0.44, 0.12, 0.34, '#a8446c', '#1d1a1d'], [0.5, 0.96, 0.12, 0.32, '#c93a34', '#efe9e4']])],
    net: [400, 140, net],
  },
};

const PINK = 0xcc8670, EAVE = 0xc7a45e, SHUT = 0x4a342e, IRON = 0x232423;
const up = (front, u, open) => open
  ? { panes: [[front, u - 0.65, u + 1.75, 4.1, 7, 0.04, WINDOW, 0, 1, 1]], boxes: [[front, u - 0.68, u - 0.1, 4.85, 6.4, 0.02, 0.09, SHUT], [front, u + 1.2, u + 1.78, 4.85, 6.4, 0.02, 0.09, SHUT]] }
  : { panes: [], boxes: [[front, u, u + 1.1, 4.85, 6.4, 0, 0.06, SHUT]] };
const windows = [up('N', 1.3, false), up('N', 4.1, false), up('N', 7, true), up('W', 1.5, true), up('W', 5.2, true), up('W', 8.5, true), up('W', 11.7, true)];
const pax = (g, w, h) => { ground(g, w, h, '#c98570'); (g.fillStyle = '#ece6dc'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.47, 0, 7), g.fill(), (g.fillStyle = '#b3282a'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.41, 0, 7), g.fill(); says(g, 'Pax', w / 2, h * 0.44, w * 0.6, 'slab', h * 0.34, '#f4eee6', 800), says(g, 'BURGERS', w / 2, h * 0.68, w * 0.56, 'plain', h * 0.12, '#f4eee6'); };
const menu = (g, w, h) => { ground(g, w, h, '#1b1b1b'), (g.fillStyle = '#e9e4da'), g.fillRect(5, 5, w - 10, h - 10); for (let k = 0; k < 13; k++) (g.fillStyle = k % 5 ? '#77716a' : '#b3282a'), g.fillRect(12, 14 + k * (h - 26) / 13, (w - 24) * (k % 3 ? 0.9 : 0.6), 3); };
const burgers = {
  name: 'athinaidos-eirinis burgers', at: AT, seed: 24908, levels: 2, gf: 3.9, fh: 3.3, back: 0, first: 9, paint: PINK, slab: [0.1, PINK],
  ring: [[5.8, 21.7, 2], [8.8, 7.4, 1], [18.2, 9.6, 0], [16.3, 17.2, 0], [20.2, 18.1, 0], [18.2, 25.6, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 } },
  storeys: { 0: [[14.62, 'blind']], 1: [[9.67, 'blind']] },
  worn: 0.15,
  plain: [['W', 0, 10.9, -0.8, 3.9, 0, PINK], ['W', 10.9, null, -0.8, 3.9, 0, 0x4b2a26], ['N', 0, null, -0.8, 3.9, 0, PINK]],
  panes: [
    ...windows.flatMap((x) => x.panes),
    ['W', 1.3, 4.7, 0.05, 2.75, 0.05, BIG, CAFE, 2], ['W', 5.4, 7.9, 0.05, 2.75, 0.05, BIG, CAFE], ['W', 8.2, 9.2, 0, 2.6, 0.05, DOOR], ['W', 11.1, 14.4, 0.9, 2.7, 0.05, SHOP, CAFE, 3],
    ['N', 0.8, 1.7, 0, 2.5, 0.05, DOOR], ['N', 3.9, 4.7, 0, 2.5, 0.05, BIG, SMALL], ['N', 6.4, 7.5, 0.05, 2.6, 0.05, BIG, CAFE],
  ],
  boxes: [
    ...windows.flatMap((x) => x.boxes),
    ['W', -0.35, 14.62, 7.05, 7.35, 0, 0.35, EAVE], ['N', 0, 10, 7.06, 7.36, 0, 0.35, EAVE], ['W', -0.4, 14.62, 7.36, 7.5, 0, 0.45, 0x9c5a3e], ['N', 0, 10.05, 7.37, 7.49, 0, 0.45, 0x9c5a3e],
    ['W', 7.7, 10.4, 4.32, 4.45, 0, 0.8, 0xb9ada0],
    ['W', 0, 14.4, 2.95, 3.2, 2.8, 2.86, IRON], ['N', 0.3, 9.6, 2.95, 3.2, 2.8, 2.86, IRON],
    ['N', 2.6, 4.2, 0, 1.1, 0.05, 0.7, BLACK], ['W', 1.2, 3.2, 0.7, 0.77, 3, 3.6, 0xd79a2e], ['W', 1.5, 2.9, 0, 0.7, 3.2, 3.4, IRON], ['W', 4.6, 6.6, 0.7, 0.77, 3, 3.6, 0xd79a2e], ['W', 4.9, 6.3, 0, 0.7, 3.2, 3.4, IRON],
    ['N', 5.2, 7.2, 0.95, 1.02, 1.5, 2.1, 0xd79a2e], ['N', 5.8, 6.5, 0, 0.95, 1.55, 2.05, RED],
  ],
  cloths: [['W', 0.1, 14.4, 3.7, 2.8, 0.55, 0xc4c1b8, 0.02], ['N', 0.3, 9.6, 3.7, 2.8, 0.55, 0xc4c1b8, 0.02]],
  rails: [['W', 7.75, 10.35, 4.45, 0.95, 0.76, 'ornate', IRON], ['W', 9.2, 14.4, 0, 0.75, 5.5, 'bars', IRON], ['W', 9.2, 14.4, 0, 0.75, 4.1, 'bars', IRON]],
  boards: [
    ['N', 2.2, 3.7, 1.75, 2.2, 0.07, 'taste', 0.1], ['N', 5.05, 6.15, 1.35, 2.45, 0.07, 'pax', 0.15], ['N', 0.75, 1.75, 2.6, 2.85, 0.07, 'noma', 0.1], ['N', 8.6, 9.3, 0.9, 2.3, 0.07, 'menu'], ['N', 3.6, 4.95, 2.6, 3.05, 0.3, 'box', 0.3],
    ['W', 0.2, 0.9, 0.9, 2.4, 0.07, 'menu'], ['W', 9.5, 10.7, 1.1, 2.3, 0.07, 'pax', 0.15], ['W', 4.75, 5.35, 1.9, 2.4, 0.07, 'grab', 0.1],
  ],
  pictures: {
    pax: [130, 130, pax], menu: [80, 160, menu], taste: plate(190, 56, '#b3282a', [['Grab n. TASTE IT', 0.52, 'plain', 24, '#f4eee6']]), grab: plate(80, 66, '#ece6dc', [['Grab n.', 0.32, 'plain', 18, '#b3282a'], ['TASTE IT', 0.68, 'plain', 18, '#b3282a']]),
    noma: plate(120, 30, '#c07a66', [['NOMA', 0.54, 'plain', 22, '#ded6c8']]), box: plate(170, 56, '#b3282a', [['Pax', 0.4, 'slab', 34, '#f4eee6'], ['BURGERS', 0.82, 'plain', 13, '#f4eee6']]),
  },
  street: [
    ['clear', 'W', 7, 4, 7, 'stuff'], ['orange', 'W', 10.2, 4.8, 1.3], ['orange', 'W', 13.6, 4.8, 1.4], ['bush', 'W', 11.4, 4.8, 0.7], ['bush', 'W', 12.5, 4.8, 0.7],
    // the hedge and the small tree of the church across the street, which has no portrait of its own to hang them on
    ...[0.3, -1, -2.3, -3.6, -4.9, -6.2, -7.5, -8.8].map((u) => ['thicket', 'N', u, 13, 0.75]), ['orange', 'N', 6.4, 10.4, 1.1],
  ],
  glows: [['W', 3, 1.4, 3.2, 3, 2.2, 1.2], ['W', 7, 1.4, 3.2, 2.4, 2.2, 1.1], ['N', 6, 1.3, 3, 2.4, 2, 1]],
};

const slats = (g, w, h) => { ground(g, w, h, '#17181a'); g.fillStyle = '#34353a'; for (let x = 2; x < w; x += 12) g.fillRect(x, 0, 6, h); says(g, 'TYLIXTO', w / 2, h * 0.42, w * 0.8, 'plain', h * 0.24, '#f0eeea', 800), says(g, 'GREEK WRAP', w * 0.62, h * 0.62, w * 0.5, 'plain', h * 0.1, '#f0eeea'); };
const shutter = (g, w, h) => { ground(g, w, h, '#c9cac7'); g.fillStyle = '#9b9c9a'; for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 2.5); };
const DARK = 0x2b2f36;
const tylixto = {
  name: 'athinaidos-eirinis tylixto', at: AT, seed: 20638, levels: 7, gf: 4.6, fh: 2.95, back: 0, first: 1, paint: 0xbcaa8a, slab: [0.2, 0xc9bda2], flats: { rail: 'bars', iron: 0xc4b48e, cloth: 0xd8d5cb, stripes: false },
  ring: [[-10.3, 17.0, 2], [-10.0, 15.8, 2], [-10.9, 15.6, 0], [-10.2, 11.9, 0], [-2.5, 13.4, 1], [-4.3, 22.7, 0], [-13.8, 20.9, 0], [-14.0, 22.1, 0], [-17.7, 21.4, 2], [-16.3, 14.6, 0], [-14.2, 15.0, 2], [-14.4, 16.2, 2], [-13.8, 16.3, 2], [-11.1, 16.8, 2]],
  frames: { E: { wall: 4 } },
  storeys: { 4: [[0.3, 'blind'], [9, 'flats'], [9.47, 'blind']] },
  plain: [['E', 0, 6.4, -0.8, 4.6, 0, 0xb5a585], ['E', 6.4, null, -0.8, 4.6, 0, BLACK]],
  panes: [['E', 6.7, 9.2, 0.05, 2.5, 0.05, BIG, CAFE]],
  boxes: [['E', 6.35, 6.5, 0, 4.4, 0, 0.2, BLACK], ['E', 3.05, 3.35, -0.8, 3.2, 0, 0.1, 0xa29374]],
  cloths: [['E', 0.3, 6.3, 4.2, 1.5, 0.6, 0xcfcdc6]],
  boards: [['E', 6.55, 9.35, 2.6, 4.1, 0.2, 'slats', 0.15], ['E', 0.4, 3, 0, 2.9, 0.06, 'shutter'], ['E', 3.4, 6.2, 0, 2.9, 0.06, 'shutter']],
  rounds: [['E', 5, 4, 0.05, 0, 3.2, 0x3a3c40], ['E', 5, 4, 2.1, 2.5, 2.72, DARK], ['E', 5, 4, 1.4, 2.72, 2.95, DARK], ['E', 5, 4, 0.7, 2.95, 3.2, DARK], ['E', 4, 3.4, 0.4, 0.7, 0.75, 0xa67c4c], ['E', 6, 4.6, 0.4, 0.7, 0.75, 0xa67c4c]],
  street: [['clear', 'E', 5, 4, 4, 'stuff']],
  pictures: { slats: [340, 182, slats], shutter: [130, 140, shutter] },
  glows: [['E', 8, 1.2, 3, 1.8, 2, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_26': { 20649: lukumades, 17941: site, 24908: burgers, 20638: tylixto } };
