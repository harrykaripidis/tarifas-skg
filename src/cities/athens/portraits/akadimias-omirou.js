// Ακαδημίας with Ομήρου, measured on panoramas of April and August 2022 and photographs of November 2026 (Mapillary 432477952320282, 3222024778047390, 789241178796304, 610846463917859, 623313865899011, 162868219436775,
// 161923589539797, 140862975151278, 774746166738519, 3070343820003936, 4671409886509816). The house of the builders' nets has stood wrapped since 2022: they were green then, and are blue now.
import { BIG, CAFE, DOOR, MARKET, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [104, -448], FRENCH = 3, SASH = 18, BAND = 6;
const range = (n) => Array.from({ length: n }, (_, k) => k);
const long = (ring, i) => { const [a, b] = [ring[i], ring[(i + 1) % ring.length]]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
/** How much wall the pictures of the shader have round the glass, at the side, below and above: a pane has to be so much larger than its window. */
const ROUND = { [SASH]: [0.06, 0.075, 0.11], [FRENCH]: [0.1, 0, 0.12] };
/** A window in a frame of plaster or stone. */
const framed = (list, edge, col, layer = SASH, out = 0) => {
  const [side, low, high] = ROUND[layer] || [0, 0, 0], all = list.map(([f, c, w, y0, y1]) => { const W = w / (1 - 2 * side) / 2, H = (y1 - y0) / (1 - low - high); return [f, c - W, c + W, y0 - low * H, y1 + high * H]; });
  return { boxes: all.map(([f, a, z, y0, y1]) => [f, a - edge, z + edge, y0 - edge, y1 + edge, out, out + 0.07, col]), panes: all.map((w) => [...w, out + 0.1, layer]) };
};
const scrawl = (g, w, h, seed, col, thick, n) => {
  let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round'), g.beginPath();
  let x = w * 0.12, y = h * 0.6; g.moveTo(x, y);
  for (let k = 0; k < n; k++) { const x2 = w * (0.12 + (0.76 * (k + 1)) / n), y2 = h * (0.3 + 0.45 * r()); g.bezierCurveTo(x + w * 0.12, h * r(), x2 - w * 0.16, h * r(), x2, y2), (x = x2), (y = y2); }
  g.stroke();
};
const green = (seed, second) => [180, 160, (g, w, h) => { ground(g, w, h, '#7f9a62'), (g.fillStyle = 'rgba(255,255,255,.12)'), g.fillRect(0, 0, w, h * 0.3); if (second) (g.fillStyle = '#2f8f86'), g.fillRect(w * 0.3, h * 0.3, w * 0.35, h * 0.62); scrawl(g, w, h, seed, '#26282a', 6, 6), scrawl(g, w, h, seed + 9, second ? '#a8543a' : '#2b2d2c', 4, 5); }];

// --- south-west: the flats with the green windows and the awning of Angelos ---
const TAN = 0xb39e8c, TRIM = 0xc6b8a4, IRON = 0x3a3632;
const cornerRing = [[-32.3, -7.1, 2], [-28.5, -9.6, 2], [-29.2, -10.6, 0], [-22.1, -15.2, 1], [-10.9, 1.7, 1], [-21.8, 8.8, 0]];
const [LA, LO] = [long(cornerRing, 3), long(cornerRing, 4)], floor = (k) => 4.2 + (k - 1) * 3.25;
const low = framed([['A', 2.4, 1.7, 1, 2.6], ['A', 5.4, 1.75, 1, 2.6], ['A', 14.8, 1.6, 1, 2.6], ['A', 17.9, 1.6, 1, 2.6], ['O', 10.4, 1.75, 1, 2.6], ['O', 2.85, 1.75, 1, 2.6]], 0.16, TRIM);
const high = framed(range(5).flatMap((k) => [['A', 2.5], ['A', 9], ['A', 12.2], ['A', 18.8], ['O', 2.8], ['O', 10.4]].map(([f, c]) => [f, c, 1.5, floor(k + 1) + 0.95, floor(k + 1) + 2.4])), 0.13, TRIM);
const doors = framed(range(5).flatMap((k) => [['A', 5.5], ['A', 15.6], ['O', 6.5]].map(([f, c]) => [f, c, 1.4, floor(k + 1) + 0.12, floor(k + 1) + 2.4])), 0.13, TRIM, FRENCH);
const OUT = [['A', 3.7, 7.3], ['A', 13.8, 17.4], ['O', 4.5, 8.5]];
const angelos = {
  name: 'akadimias-omirou angelos', at: AT, seed: 13802, levels: 6, gf: 4.2, fh: 3.25, back: 0, first: 99, style: 5, paint: TAN,
  ring: cornerRing, frames: { A: { wall: 3 }, O: { wall: 4 } },
  storeys: { 3: [[LA, 'blind']], 4: [[LO, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.2, 0, 0x9d8870], ['O', 0, null, -0.8, 4.2, 0, 0xa18c74]],
  panes: [...low.panes, ...high.panes, ...doors.panes, ['A', 9.2, 11.2, 0.15, 2.75, -0.02 + 0.1, DOOR], ['O', 5.6, 7.6, 0.15, 2.7, 0.08, DOOR], ['O', 0.9, 1.5, 0.05, 2.1, 0.06, DOOR]],
  boxes: [
    ...low.boxes, ...high.boxes, ...doors.boxes,
    // white marble up to the sills, and round the door
    ...[['A', 0, 7.6], ['A', 12, LA], ['O', 0, 0.8], ['O', 1.6, 4.9], ['O', 8.3, LO]].map(([f, a, z]) => [f, a, z, -0.8, 0.85, 0, 0.05, 0xc9c3b6]),
    ...[[7.6, 7.85], [11.75, 12]].map(([a, z]) => ['A', a, z, -0.3, 3.1, 0, 0.16, TRIM]), ['A', 7.6, 12, 2.85, 3.1, 0, 0.18, TRIM], ['A', 7.85, 9.2, 0, 2.85, 0, 0.05, 0xc2b49e], ['A', 11.2, 11.75, 0, 2.85, 0, 0.05, 0xc2b49e],
    ...[['A', LA], ['O', LO]].flatMap(([f, l]) => [[f, 0, l, 3.2, 3.36, 0, 0.12, TRIM], [f, 0, l, 4.1, 4.24, 0, 0.14, TRIM], [f, 0, l, 20.35, 20.6, 0, 0.95, 0xbfae98]]),
    // balconies: stone on the first floor, iron above
    ...OUT.flatMap(([f, a, z]) => [[f, a, z, 3.95, 4.15, 0, 1.05, TAN], [f, a, z, 4.95, 5.12, 0.85, 1.07, TRIM], [f, a, a + 0.3, 4.15, 4.95, 0, 1.03, TAN], [f, z - 0.3, z, 4.15, 4.95, 0, 1.03, TAN], ...range(9).map((k) => [f, a + 0.45 + (k * (z - a - 1.05)) / 8, a + 0.6 + (k * (z - a - 1.05)) / 8, 4.15, 4.95, 0.88, 1, TRIM])]),
    ...range(4).flatMap((k) => OUT.map(([f, a, z]) => [f, a, z, floor(k + 2) - 0.15, floor(k + 2) + 0.04, 0, 1.15, 0xa8937b])),
    // the room on the roof, with its garden
    ['A', 1.5, LA - 0.3, 20.6, 22.1, -4.5, -1.6, 0x8d8577], ['A', 11, LA - 0.2, 20.6, 21.5, -0.8, -0.3, 0x4d6236],
    // the coolers, and the cupboards of the electricity on the pavement
    ['A', 7.45, 8.05, 14.9, 15.4, 0, 0.35, 0xe2e0da], ['A', 13, 13.6, 11.5, 12, 0, 0.35, 0xe2e0da], ['O', 8.7, 9.3, 8.4, 8.9, 0, 0.35, 0xe2e0da], ['O', 3.9, 4.45, 14.9, 15.4, 0, 0.35, 0xe2e0da],
    ...[['A', 0.1, 1.2], ['A', 3.55, 4.4], ['O', 11.8, 12.9]].flatMap(([f, a, z]) => [[f, a, z, -0.6, 0.35, 0.15, 0.68, 0xb4552f], [f, a + 0.04, z - 0.04, 0.35, 1.5, 0.18, 0.64, 0x1f4a2d]]),
  ],
  cloths: [['O', 4.7, 8.4, 3.55, 1.25, 0.6, 0xd8cbb4]],
  rails: [['A', 8.7, LA, -0.1, 0.95, 3.35, 'bars', IRON], ...range(4).flatMap((k) => OUT.map(([f, a, z]) => [f, a + 0.03, z - 0.03, floor(k + 2) + 0.04, 0.95, 1.1, 'bars', IRON]))],
  street: [['mulberry', 'A', 12.5, 2.6, 1.5], ['mulberry', 'A', 17.3, 2.6, 1.4], ['lamp', 'A', 14.6, 2.8]],
  boards: [['A', 0.05, 1.35, 0.88, 3.15, 0.03, 'tags'], ['A', 3.48, 4.3, 0.88, 3.15, 0.03, 'tags2'], ['A', 12.05, 13.75, 0.88, 2.3, 0.03, 'tags2'], ['A', 15.8, 18.6, 0.05, 0.8, 0.07, 'tags3'], ['A', 1.55, 3.25, 1, 2.6, 0.12, 'sprayed'], ['A', 4.53, 6.27, 1, 2.6, 0.12, 'scrawled'], ['O', 9.53, 11.27, 1, 2.6, 0.12, 'plain'], ['O', 1.98, 3.72, 1, 2.6, 0.12, 'plain'], ['O', 5.4, 7.7, 2.74, 2.93, 1.3, 'angelos'], ['A', 1.8, 3.1, 5.2, 6.5, 0.13, 'club'], ['A', 11.26, 11.72, 1.2, 2.3, 0.07, 'plates']],
  pictures: {
    tags: [130, 227, (g, w, h) => { ground(g, w, h, '#9d8870'), (g.fillStyle = 'rgba(120,170,150,.55)'), g.fillRect(8, h * 0.5, w * 0.8, h * 0.22), scrawl(g, w, h * 0.5, 5, '#2c2a28', 5, 6), scrawl(g, w, h * 1.3, 23, '#2c2a28', 3, 7); }],
    tags2: [100, 200, (g, w, h) => { ground(g, w, h, '#9d8870'), scrawl(g, w, h * 0.45, 13, '#2c2a28', 4, 5), scrawl(g, w, h * 1.1, 41, '#7d4138', 3, 6); }],
    tags3: [280, 75, (g, w, h) => { ground(g, w, h, '#c9c3b6'), scrawl(g, w, h, 19, '#25252a', 4, 11); }],
    sprayed: green(7, true), scrawled: green(31), plain: [96, 88, (g, w, h) => { ground(g, w, h, '#7f9a62'), (g.fillStyle = 'rgba(255,255,255,.1)'), g.fillRect(0, 0, w, h * 0.35); }],
    angelos: plate(280, 26, '#d8cbb4', [['Angelos', 0.52, 'didot', 24, '#4a3f33']]),
    club: [140, 140, (g, w, h) => { ground(g, w, h, '#d9d5c6'); says(g, 'A', w * 0.52, h * 0.4, 90, 'didot', 66, '#a9853a'), says(g, 'Angelos', w * 0.5, h * 0.72, 110, 'didot', 24, '#8a7340'); }],
    // the trades of the house: no name can be read, and none is wanted
    plates: [90, 120, (g, w, h) => { ground(g, w, h, '#2b2823'); for (let k = 0; k < 14; k++) (g.fillStyle = k % 3 ? '#cbb98e' : '#e4e0d4'), g.fillRect(6 + (k % 2) * 42, 6 + Math.floor(k / 2) * 16, 36, 12); }],
  },
  glows: [['O', 6.6, 1.2, 2.8, 2.6, 2, 1.2]],
};

// --- south-east: the flats with the round balconies, over Zoe's and the shop that never shuts ---
const SAND = 0xaa9780, SHADE = 0x8f7e6a, GREY = 0x6e7f83, zoeRing = [[-17.2, 15.6, 1], [-5.3, 7.7, 1], [5.2, 23.4, 0], [-6.7, 31.2, 0]], ZA = long(zoeRing, 1), ZO = long(zoeRing, 0), D = 0.85;
/** The line of a balcony that goes round the corner, in metres of the front on its left. */
const bend = (L, out, r, from, past, n = 6) => [[from, out], ...range(n + 1).map((k) => { const a = (k * Math.PI) / 2 / n; return [L + out - r + r * Math.sin(a), out - r + r * Math.cos(a)]; }), [L + out, -past]];
const curve = bend(ZA, D, 2, 13.3, 3.3), arc = range(curve.length - 1).map((k) => `c${k}`), up = (k) => 3.9 + (k - 1) * 3.2, path = [['c0', 0], ...arc.map((f) => [f])];
const zoeWin = framed(range(5).flatMap((k) => [['A', 2.4, 1.9], ['A', 11.5, 1.9], ['O', 7.75, 1.9]].map(([f, c, w]) => [f, c, w, up(k + 1) + 0.9, up(k + 1) + 2.4])), 0.08, 0xbbac96, SASH, D);
const zoeWall = framed(range(5).map((k) => ['O', 4.4, 1.5, up(k + 1) + 0.9, up(k + 1) + 2.4]), 0.08, 0xbbac96);
const oval = (g, x, y, rx, ry, text, size = 26) => { (g.strokeStyle = '#dfe6e2'), (g.lineWidth = 9), g.beginPath(), g.ellipse(x, y, rx, ry, 0, 0, 7), g.stroke(); for (const a of [-1, 1]) (g.lineWidth = 6), g.beginPath(), g.arc(x + a * 9, y - ry - 5, 7, 0, 7), g.stroke(); (g.fillStyle = '#dfe6e2'), g.fillRect(x - 6, y + ry - 4, 12, 10); if (text) says(g, text, x, y - ry * 0.35, rx * 1.7, 'lady', size, '#eef2ee'); };
const inside = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#191617'), f.addColorStop(0.6, '#3a2a29'), f.addColorStop(1, '#4a3a37'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let x = w * 0.16; x < w; x += 150) { (g.fillStyle = '#ffd27a'); for (let k = -2; k < 3; k++) g.beginPath(), g.arc(x + k * 9, h * 0.16 + Math.abs(k) * 3, 4, 0, 7), g.fill(); (g.fillStyle = '#e9e6df'), g.fillRect(x + 40, h * 0.7, 54, 6), g.fillRect(x + 64, h * 0.7, 6, h * 0.3), (g.fillStyle = '#c98f93'), g.fillRect(x - 12, h * 0.66, 26, h * 0.22), g.fillRect(x + 112, h * 0.66, 24, h * 0.22); }
};
const zoe = {
  name: 'akadimias-omirou zoe', at: AT, seed: 30378, levels: 6, gf: 3.9, fh: 3.2, back: 0, first: 99, style: 5, paint: SAND,
  ring: zoeRing, frames: { O: { wall: 0 }, A: { wall: 1 }, ...Object.fromEntries(arc.map((f, k) => [f, { wall: 1, from: curve[k], to: curve[k + 1] }])) },
  storeys: { 0: [[3.3, 'blind', { tint: SHADE }], [6.35, 'blind'], [10.9, 'blind'], [ZO, 'blind', { tint: SHADE }]], 1: [[4.6, 'blind'], [9.7, 'blind', { tint: SHADE }], [13.3, 'blind'], [ZA, 'blind', { tint: SHADE }]] },
  plain: [['A', 0, 4.7, -0.8, 3.9, 0, 0x7c6b52], ['A', 4.7, 10.8, -0.8, 3.9, 0, 0xa38c6a], ['A', 10.8, null, -0.8, 3.9, 0, GREY], ['O', 0, 13.7, -0.8, 3.9, 0, GREY], ['O', 13.7, null, -0.8, 3.9, 0, SHADE]],
  panes: [
    ...zoeWin.panes, ...zoeWall.panes,
    ...range(5).flatMap((k) => [['A', 5.2, 6.7], ['A', 7.5, 9.1], ['A', 14, 15.4], ['A', 16.2, 17.7], ['O', 0.7, 2.1], ['O', 11.6, 13.2]].map(([f, a, z]) => [f, a, z, up(k + 1) + 0.05, up(k + 1) + 2.4, 0.04, FRENCH])),
    ['A', 0.3, 2, 0.25, 2.6, 0.04, BIG, MARKET], ['A', 2.9, 4.4, 0.25, 2.6, 0.04, BIG, MARKET], ['A', 6.6, 7.9, 0, 2.6, 0.04, DOOR], ['A', 8.5, 10.1, 0, 2.6, 0.04, DOOR], ['A', 11.3, 13.4, 0.35, 2.75, 0.04, BIG, CAFE],
  ],
  boxes: [
    ...zoeWin.boxes, ...zoeWall.boxes,
    // the bays, whose undersides are the roof of the shops
    ...[['A', 0.35, 4.6], ['A', 9.7, 13.3], ['O', 6.35, 10.9]].map(([f, a, z]) => [f, a, z, 3.75, 19.9, 0, D, SAND]),
    ...range(5).flatMap((k) => [['A', 4.6, 9.7], ['O', 10.9, 14.1]].flatMap(([f, a, z]) => [[f, a, z, up(k + 1) - 0.18, up(k + 1), 0, D, SAND], [f, a, z, up(k + 1), up(k + 1) + 0.72, D - 0.12, D, SAND]])),
    ...[['A', 4.6, 9.7], ['O', 10.9, 14.1], ['A', 0.35, 4.6], ['A', 9.7, 13.3], ['O', 3.2, 10.9]].map(([f, a, z]) => [f, a, z, 19.65, 19.95, 0, D + 0.05, 0xb9a88f]),
    ...range(5).flatMap((k) => [['A', 0.9, 3.9], ['A', 10.1, 12.9], ['O', 6.7, 8.8]].map(([f, a, z]) => [f, a, z, up(k + 1) + 0.74, up(k + 1) + 0.82, D, D + 0.14, 0xbfb09a])),
    ['A', 5.1, 5.6, 4.1, 5.3, 0.1, 0.5, 0xdcdad4], ['O', 12, 12.6, 9.4, 9.9, 0.05, 0.4, 0xdcdad4],
    // the front of Zoe's: a grey band, thin pillars, white marble for the entrance beside it
    ['A', 10.8, ZA + 0.08, 2.85, 3.7, 0, 0.1, 0x65767a], ['O', -0.08, 13.7, 2.85, 3.7, 0, 0.1, 0x65767a], ['A', 10.8, 11.2, -0.7, 2.85, 0, 0.1, GREY], ['A', 13.5, 13.65, 0.3, 2.85, 0, 0.08, GREY], ['O', 13.1, 13.7, -0.7, 2.85, 0, 0.1, GREY], ['O', 0.5, 13.1, 0.42, 0.54, 0, 0.14, 0x56666a],
    ['A', 5.6, 6.3, -0.7, 3, 0, 0.1, 0xb59f7c], ['A', 10.2, 10.8, -0.7, 3, 0, 0.1, 0xb59f7c],
  ],
  rails: [['A', 0, 7.2, -0.1, 0.95, 2.1, 'bars', 0x3a3632], ['A', 11.1, 16.7, -0.1, 0.95, 2.1, 'bars', 0x3a3632], ...arc.flatMap((f) => range(5).map((k) => [f, 0, null, up(k + 1) + 0.74, 0.3, -0.05, 'bars', 0x3b3a38])), ...range(5).flatMap((k) => [['A', 4.65, 9.65], ['O', 10.95, 14.05]].map(([f, a, z]) => [f, a, z, up(k + 1) + 0.72, 0.3, D - 0.06, 'bars', 0x3b3a38]))],
  sweeps: [...range(5).map((k) => { const y = up(k + 1); return { path, col: 0xb3a189, profile: [[-D, y - 0.18], [0, y - 0.18], [0, y + 0.74], [-0.1, y + 0.74], [-0.1, y], [-D, y]] }; }), { path, col: 0xb9a88f, profile: [[-D, 19.65], [0.05, 19.65], [0.05, 19.95], [-D, 19.95]] }],
  street: [['clear', 'A', 1.7, 1.1, 1.2, 'tree'], ['mulberry', 'A', 3.4, 1.3, 1.5], ['lamp', 'A', 7.3, 1.6]],
  boards: [
    ['A', 0.2, 4.6, 2.85, 3.45, 0.05, 'foodies', 0.4], ['A', 2.1, 2.8, 0.7, 2.5, 0.05, 'can'], ['A', 4.45, 5.5, 0.7, 2.5, 0.05, 'art'],
    ['A', 13.7, 14.15, 0.4, 2.75, 0.05, 'list'], ['A', 14.25, 16.45, 0.45, 2.75, 0.05, 'round', 0.45], ['A', 16.55, 17.7, 0.45, 2.75, 0.05, 'cuisine', 0.1], ['A', 14.6, 17.1, 2.95, 3.6, 0.12, 'zoes', 0.2], ['A', 17.8, 18.8, 0.45, 2.75, 0.05, 'blank', 0.45],
    ['O', 0.15, 0.6, 0.5, 2.75, 0.05, 'list'], ['O', 0.7, 5.9, 0.56, 2.8, 0.05, 'ovals', 0.5], ['O', 6, 6.95, 0.56, 2.7, 0.06, 'cuisine', 0.1], ['O', 7.05, 11, 0.56, 2.8, 0.05, 'oval', 0.5], ['O', 11.05, 11.4, 0.56, 2.8, 0.05, 'list'], ['O', 11.45, 13.05, 0.56, 2.8, 0.05, 'half', 0.3], ['O', 0.2, 3.1, 2.95, 3.6, 0.12, 'zoes', 0.2],
  ],
  pictures: {
    foodies: plate(470, 64, '#3a3024', [['foodies   convenience store', 0.5, 'brush', 36, '#8fd23c']]),
    can: [70, 180, (g, w, h) => { ground(g, w, h, '#7d1a1c'), (g.fillStyle = '#d9cdb4'), g.fillRect(7, 7, w - 14, h - 14), (g.fillStyle = '#5a1416'), g.beginPath(), g.ellipse(w / 2, h * 0.62, 15, 46, 0, 0, 7), g.fill(), g.fillRect(w / 2 - 6, h * 0.18, 12, 50); }],
    // a goddess with golden hair in a frame, as large as a door
    art: [105, 180, (g, w, h) => { ground(g, w, h, '#33251a'), (g.fillStyle = '#7fa39a'), g.fillRect(6, 6, w - 12, h - 12), (g.fillStyle = '#c4731f'), g.beginPath(), g.ellipse(w * 0.5, h * 0.42, 34, 50, 0.2, 0, 7), g.fill(), (g.fillStyle = '#e7c39d'), g.beginPath(), g.ellipse(w * 0.5, h * 0.32, 16, 22, 0, 0, 7), g.fill(), g.fillRect(w * 0.3, h * 0.55, w * 0.42, h * 0.4); }],
    list: [44, 230, (g, w, h) => { ground(g, w, h, '#dfe2dc'); for (let y = 16; y < h - 8; y += 27) (g.fillStyle = '#7a8a8c'), g.beginPath(), g.arc(w / 2, y, 3, 0, 7), g.fill(), g.fillRect(9, y + 8, w - 18, 4); }],
    round: [250, 262, (g, w, h) => { inside(g, w, h), oval(g, w / 2, h * 0.52, 98, 108), says(g, "Zoe's", w / 2, h * 0.43, 130, 'comic', 46, '#eef2ee'), says(g, 'PREMIUM', w / 2, h * 0.58, 110, 'comic', 20, '#eef2ee'), says(g, 'LATTERIA', w / 2, h * 0.68, 110, 'comic', 20, '#eef2ee'); }],
    ovals: [560, 240, (g, w, h) => { inside(g, w, h), oval(g, w * 0.22, h * 0.54, 72, 92, 'cucina', 30), oval(g, w * 0.62, h * 0.54, 72, 92, 'coffee', 30); }],
    oval: [430, 240, (g, w, h) => { inside(g, w, h), (g.fillStyle = '#c4868d'), g.fillRect(w * 0.82, h * 0.05, w * 0.18, h * 0.95), oval(g, w * 0.42, h * 0.53, 92, 94); }],
    blank: [100, 230, inside],
    cuisine: [110, 240, (g, w, h) => { ground(g, w, h, '#6f8fa6'), (g.fillStyle = '#e3e8e6'), g.fillRect(0, 0, w, h * 0.42), (g.fillStyle = '#4e6e74'), g.beginPath(), g.arc(w / 2, h * 0.24, 38, 0, 7), g.fill(), says(g, "Zoe's", w / 2, h * 0.24, 70, 'brush', 26, '#f1f3f0'), (g.fillStyle = '#e6edf0'); for (let k = 0; k < 7; k++) g.fillRect(w * 0.45, h * (0.5 + k * 0.065), w * 0.45, 3); }],
    half: [170, 240, (g, w, h) => { inside(g, w, h), (g.fillStyle = '#5f86a5'), g.fillRect(0, h * 0.45, w, h * 0.55), (g.fillStyle = '#e3e8e6'), g.beginPath(), g.ellipse(w / 2, h * 0.45, w * 0.55, h * 0.3, 0, 0, Math.PI), g.fill(), (g.fillStyle = '#4e6e74'), g.beginPath(), g.arc(w / 2, h * 0.58, 30, 0, 7), g.fill(), says(g, "Zoe's", w / 2, h * 0.58, 54, 'brush', 20, '#f1f3f0'); }],
    zoes: [300, 66, (g, w, h) => { ground(g, w, h, '#65767a'), says(g, "Zoe's", w * 0.2, h * 0.5, 110, 'brush', 46, '#c9a24c'), says(g, 'PREMIUM LATTERIA', w * 0.69, h * 0.6, 170, 'thin', 20, '#d9c48c'); }],
  },
  glows: [['A', 12.4, 1.3, 3, 2.5, 1.9, 1.2], ['O', 3.4, 1.3, 3, 2.5, 1.9, 1.2], ['O', 9, 1.3, 3, 2.5, 1.9, 1.2], ['A', 2.4, 1.2, 3, 1.9, 2.1, 1.9]],
};

// --- north-west: the Academias hotel, white squares before dark fins, over an open ground floor ---
const WHITE = 0xe9e5dc, TAUPE = 0x8f8272, FIN = 0x26272b, STONE = 0x1f1d1e, hotelRing = [[2.8, -30.8, 2], [6.5, -31.9, 2], [8.1, -29.5, 2], [15, -33.9, 0], [23, -21.6, 1], [3.95, -9.35, 1], [-6.5, -24.8, 0]], HA = long(hotelRing, 5), HO = long(hotelRing, 4), H = 0.9;
const GRID = [['A', 3.8, 15.2], ['O', 5.4, 16.8]], fins = (f, a, z, y0, y1, step) => range(Math.floor((z - a) / step) + 1).filter((k) => k % 5 !== 3).map((k) => [f, a + k * step, a + k * step + 0.09, y0, y1, 0, 0.45, FIN]);
const hotel = {
  name: 'akadimias-omirou hotel', at: AT, seed: 12467, levels: 8, gf: 4.8, fh: 2.8, back: 0, first: 99, style: 5, paint: WHITE,
  ring: hotelRing,
  frames: { O: { wall: 4 }, A: { wall: 5 }, a: { wall: 5, from: [0, -3.6], to: [HA - 2.9, -3.6] }, o: { wall: 4, from: [3.6, -2.9], to: [HO, -2.9] }, left: { wall: 5, from: [0.05, 0], to: [0.05, -3.6] }, right: { wall: 4, from: [HO - 0.05, -2.9], to: [HO - 0.05, 0] } },
  storeys: { 4: [[HO, 'blind', { tint: TAUPE }]], 5: [[HA, 'blind', { tint: TAUPE }]] },
  plain: [['a', 0, null, -0.8, 4.75, 0, 0x2b2727], ['o', 0, null, -0.8, 4.75, 0, 0xa9a196], ['left', 0, null, -0.8, 4.75, 0, 0x3a3736], ['right', 0, null, -0.8, 4.75, 0, 0x8d857b]],
  panes: [
    ...GRID.flatMap(([f, a, z]) => range(15).map((k) => { const c = a + ((k % 3) + 0.5) * ((z - a) / 3), y = 8 + Math.floor(k / 3) * 2.8; return [f, c - 1.12, c + 1.12, y + 0.35, y + 2.3, H + 0.03, BIG]; })),
    ...range(5).map((k) => ['O', 1.9, 2.5, 8.3 + k * 2.8, 10 + k * 2.8, H + 0.03, BIG]),
    ...[['A', 0.6], ['A', 4.4], ['A', 8.3], ['A', 12], ['O', 5.8], ['O', 10], ['O', 13.6], ['O', 18.4]].map(([f, u]) => [f, u, u + 2, 5.3, 7.2, 0.04, BIG]), ...range(6).flatMap((k) => [['A', 0.7, 2.7], ['O', 18.2, 20.4]].map(([f, a, z]) => [f, a, z, 8.2 + k * 2.8, 10.1 + k * 2.8, 0.04, BIG])),
    ['a', 3, 5.6, 0, 3.6, 0.04, BIG, CAFE], ['a', 6.6, 10.4, 0, 2.6, 0.04, BIG, OFFICE], ['a', 11.4, 13, 0, 3.6, 0.04, BIG, CAFE], ['o', 0.8, 4, 0, 3.6, 0.04, BIG, CAFE], ['o', 9, 11.2, 0, 2.8, 0.04, DOOR], ['o', 15.2, 18.8, 0.2, 3, 0.04, BIG, SMALL],
  ],
  boxes: [
    ...GRID.map(([f, a, z]) => [f, a, z, 7.75, 21.9, 0, H, WHITE]), ...GRID.flatMap(([f, a, z]) => range(15).map((k) => { const c = a + ((k % 3) + 0.5) * ((z - a) / 3), y = 8 + Math.floor(k / 3) * 2.8; return [f, c - 1.12, c + 1.12, y + 0.35, y + 0.42, H, H + 0.06, 0xbdb8ad]; })),
    // the white blade at the corner, and the edge of the canopy
    ['A', 16.4, HA + H, 4.8, 24.4, 0, H, WHITE], ['O', 0, 4.3, 4.8, 24.4, 0, H, WHITE], ['A', 0, HA, 24.1, 24.45, 0, H + 0.05, WHITE], ['O', 0, HO, 24.1, 24.45, 0, H + 0.05, WHITE], ['A', 0, 0.35, 4.8, 24.4, 0, H, WHITE], ['O', HO - 0.35, HO, 4.8, 24.4, 0, H, WHITE],
    ['A', 6.2, HA + 1.4, 4.62, 5, 0, 1.4, 0xeeebe3], ['O', 0, 16.4, 4.62, 5, 0, 1.4, 0xeeebe3], ['A', 0, 6.2, 4.62, 4.85, 0, 0.5, TAUPE], ['O', 16.4, HO, 4.62, 4.85, 0, 0.5, TAUPE],
    ...fins('A', 0.5, 15.8, 5, 7.7, 0.42), ...fins('O', 4.6, HO - 0.5, 5, 7.7, 0.42), ...fins('A', 0.5, 3.6, 7.7, 24.1, 0.55), ...fins('O', 17.1, HO - 0.5, 7.7, 24.1, 0.55), ...fins('A', 3.9, 16.2, 21.9, 24.1, 0.55), ...fins('O', 4.6, 17, 21.9, 24.1, 0.55), ['A', 15.6, 15.75, 7.7, 21.9, 0, 0.5, FIN], ['O', 4.7, 4.85, 7.7, 21.9, 0, 0.5, FIN],
    ['A', HA - 2.1, HA - 0.05, -0.8, 4.7, -1.5, -0.05, STONE], ['A', 0.15, 2, -0.8, 4.7, -3.5, -0.6, STONE], ['O', 14.6, 15.5, -0.8, 4.7, -0.95, -0.05, STONE],
    ...[[2.8, 3], [5.6, 6.6], [10.4, 11.4], [13, 13.3]].map(([a, z]) => ['a', a, z, 0, 4.4, 0, 0.12, STONE]), ['a', 3, 13, 2.65, 3.3, 0.06, 0.12, 0xa87a3c],
    ...range(9).map((k) => ['A', 9 + k * 0.62, 9.02 + k * 0.62, 4.2, 4.65, 0.3, 0.32, 0x2a2622]),
    // tubs with olive trees
    ...[['A', 3, 4.8, 0.35], ['O', 4.4, 5.5, 0.1], ['O', 8, 9.6, 0.1], ['O', 11.6, 12.6, 0.1]].map(([f, a, z, o]) => [f, a, z, -0.4, 0.55, o - 0.55, o, 0x38393b]),
  ],
  floors: [['A', [[0, 0], [HA, 0], [HA, -3.6], [0, -3.6]], 4.7, false, 0xb9b4aa], ['O', [[3.6, 0], [HO, 0], [HO, -2.9], [3.6, -2.9]], 4.68, false, 0xb9b4aa]],
  hedges: [['A', 3.1, 4.8, 0.05, 1.3], ['O', 4.5, 5.4, -0.2, 2.1], ['O', 8.1, 9.6, -0.2, 1.2], ['O', 11.7, 12.5, -0.2, 2.2]],
  rails: [['A', 0, 4.6, -0.1, 0.95, 1.9, 'bars', 0x3a3632], ...range(3).map((k) => ['A', 6.6 + k * 3.4, 6.66 + k * 3.4, 5.05, 2.6, 1.25, 'plain', 0xb9bcc0])],
  street: [['mulberry', 'A', 0.6, 1.3, 1.2], ['lamp', 'A', 5.2, 1.2]],
  // the blue bell for recycling at the corner
  rounds: [['O', 3, 1.8, 0.75, -0.2, 1, 0x2f7fae], ['O', 3, 1.8, 0.58, 1, 1.35, 0x2f7fae], ['O', 3, 1.8, 0.3, 1.35, 1.55, 0x2f7fae]],
  boards: [['A', 8.8, 14.2, 3.72, 4.32, 0.33, 'academias', 0.35], ['A', 10.8, 12.2, 3.42, 3.7, 0.33, 'word', 0.35], ['A', 6.7, 7.5, 5.2, 7.1, 1.27, 'europe'], ['A', 10.1, 10.9, 5.2, 7.1, 1.27, 'city'], ['A', 13.5, 14.3, 5.2, 7.1, 1.27, 'greece'], ['o', 11.5, 12.5, 2.2, 2.75, 0.05, 'nyx', 0.4], ['o', 15.2, 17.5, 3.05, 3.7, 0.06, 'crest', 0.2], ['o', 17.55, 18.8, 3.05, 3.9, 0.06, 'red']],
  pictures: {
    academias: plate(560, 62, '#231f1e', [['ACADEMIAS', 0.53, 'didot', 54, '#c79a4b']]), word: plate(130, 26, '#231f1e', [['HOTEL', 0.53, 'plain', 20, '#e9e4da']]), nyx: plate(120, 60, '#1b1b1d', [['NYX', 0.53, 'thin', 42, '#e4e2de']]),
    // the shop at the back of the arcade: only its colours can be told
    crest: [230, 65, (g, w, h) => { ground(g, w, h, '#e6e1d6'), (g.fillStyle = '#5b4a3a'), g.fillRect(12, 14, 28, 36); for (let k = 0; k < 11; k++) g.fillRect(56 + k * 14, 26, 9, 14); }], red: [30, 20, (g, w, h) => ground(g, w, h, '#8c1f33')],
    europe: [60, 140, (g, w, h) => { ground(g, w, h, '#23408f'); (g.fillStyle = '#f0c93a'); for (let k = 0; k < 9; k++) g.fillRect(12 + ((k * 17) % 38), 20 + k * 12, 5, 5); (g.fillStyle = 'rgba(0,0,0,.25)'), g.fillRect(w * 0.3, 0, 7, h), g.fillRect(w * 0.7, 0, 9, h); }],
    city: [60, 140, (g, w, h) => { ground(g, w, h, '#2b57a6'), (g.fillStyle = '#b3242c'), g.fillRect(0, 0, 8, h), g.fillRect(w - 8, 0, 8, h), g.fillRect(0, h - 10, w, 10), (g.fillStyle = '#e2c14d'), g.beginPath(), g.arc(w / 2, h * 0.45, 13, 0, 7), g.fill(), (g.fillStyle = 'rgba(0,0,0,.2)'), g.fillRect(w * 0.6, 0, 9, h); }],
    greece: [60, 140, (g, w, h) => { ground(g, w, h, '#eef0f2'); (g.fillStyle = '#2f62b5'); for (let k = 0; k < 5; k++) g.fillRect(0, k * 31, w, 16); (g.fillStyle = 'rgba(0,0,0,.18)'), g.fillRect(w * 0.42, 0, 8, h); }],
  },
  glows: [['A', 6, -1.6, 3.6, 2.6, 2, 1.2], ['A', 12, -1.6, 3.6, 2.6, 2, 1.2], ['O', 7, -1.4, 3.4, 2.6, 2, 1.2], ['O', 14, -1.4, 3.4, 2.4, 2, 1.4]],
};

// --- north-east: the tower that the builders have wrapped in blue, and the low offices of glass next to it on Ομήρου ---
// The map has the offices alone, as a house of seven storeys, and nothing on the corner. A portrait has one height: it is that of the offices, and the tower stands on the empty plot as a box.
const NET = 0x2f5fa8, worksRing = [[57.1, -10.2, 2], [36.2, 3.4, 0], [33, 13.4, 0], [24, 19.3, 1], [11.5, -2.8, 1], [26.4, -11.2, 0], [25.9, -12.2, 1], [46.8, -25.8, 0]], WA = long(worksRing, 3), WS = long(worksRing, 4), WO = long(worksRing, 6), F = 0.35, DEEP = 16.6, SIDE = DEEP + F, TOP = 32, IVORY = 0xd9cfbd, bay = WO / 4, glass = (k) => 4.2 + k * 2.35;
const sheet = (seed) => [130, 700, (g, w, h) => {
  let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  ground(g, w, h, '#2f62ae'); for (let y = 0; y < h; y += 3) (g.fillStyle = y % 6 ? 'rgba(20,45,95,.16)' : 'rgba(140,175,225,.1)'), g.fillRect(0, y, w, 1.5);
  for (let k = 0; k < 30; k++) { const x = w * r(), y = h * r(), wide = 5 + 16 * r(), high = h * (0.1 + 0.2 * r()); (g.fillStyle = k % 2 ? 'rgba(16,36,82,.22)' : 'rgba(150,185,235,.18)'), g.beginPath(), g.moveTo(x, y), g.lineTo(x + wide, y), g.lineTo(x + wide * (0.3 + r()), y + high), g.lineTo(x - 6 * r(), y + high), g.fill(); }
  // the pipes and the planks behind it
  (g.fillStyle = 'rgba(18,30,60,.38)'); for (const x of [0.02, 0.35, 0.68]) g.fillRect(w * x, 0, 2.5, h); for (let y = 0; y < h; y += 50) g.fillRect(0, y, w, 4);
  (g.fillStyle = 'rgba(190,212,245,.5)'); for (let y = 0; y < h; y += 150) g.fillRect(0, y, w, 1.5); g.fillRect(0, 0, 1.5, h);
}];
const nets = [['A', -F, WA, 5], ['s', 0, SIDE, 3]].flatMap(([f, a, z, n]) => range(n).map((k) => [f, a + (k * (z - a)) / n, a + ((k + 1) * (z - a)) / n, 2.45, 30.6, f === 'A' ? F + 0.03 : 0.03, k % 2 ? 'net' : 'sheet']));
const iron = [['A', -0.6, WA, 4, 0.63], ['s', 0, SIDE + 0.25, 3, 0.28]].flatMap(([f, a, z, n, o]) => range(n).map((k) => [f, a + (k * (z - a)) / n, a + ((k + 1) * (z - a)) / n, 0, 2.42, o, 'iron']));
const works = {
  name: 'akadimias-omirou works', at: AT, seed: 1502, levels: 4, gf: 3.9, fh: 2.55, back: 0, first: 99, style: 5, paint: IVORY,
  ring: worksRing, frames: { A: { wall: 3 }, W: { wall: 4 }, s: { wall: 3, from: [-F, -DEEP], to: [-F, F] }, O: { wall: 6 }, k: { wall: 6, from: [0, -4], to: [WO, -4] }, left: { wall: 6, from: [0.05, 0], to: [0.05, -4] }, right: { wall: 6, from: [WO - 0.05, -4], to: [WO - 0.05, 0] } },
  storeys: { 3: [[WA, 'blind']], 4: [[WS, 'blind']], 6: [[WO, 'blind']] },
  plain: [['A', 0, null, -0.8, 3.9, 0, 0x4a4b4d], ['W', 0, null, -0.8, 3.9, 0, 0x4a4b4d], ['k', 0, null, -0.8, 3.9, 0, 0xc4b69e], ['left', 0, null, -0.8, 3.9, 0, 0xb9ad98], ['right', 0, null, -0.8, 3.9, 0, 0xb9ad98]],
  panes: [...range(4).flatMap((b) => range(3).map((k) => ['O', b * bay + 0.25, (b + 1) * bay - 0.25, glass(k), glass(k + 1), 0.04, BAND, 0, 4, k + 1])), ['k', 1.4, 5, 0, 2.7, 0.05, BIG, OFFICE], ['k', 19.6, 21.2, 0, 2.5, 0.05, DOOR]],
  boxes: [
    ['A', -F, WA, 2.4, TOP, -DEEP, F, NET], ['A', 0.2, WA - 0.2, 11, TOP - 1, -DEEP - 0.15, -DEEP, 0xc5beb1], ['A', -0.6, WA, -0.8, 2.45, 0, 0.6, 0xb4b9bd], ['s', 0, SIDE, -0.8, 2.45, 0, 0.25, 0xb4b9bd],
    // the platforms that stand out over the hoarding, and the pipes over the roof
    ['A', 1.5, 13, 8.7, 8.85, F, 1.7, 0x7d6a55], ['A', 2.5, 8.5, 6.2, 6.35, F, 1.4, 0x7d6a55], ...range(9).map((k) => ['A', 0.2 + k * 3, 0.27 + k * 3, 2.45, TOP + 1.1, F, F + 0.09, 0x8f9498]), ...range(6).map((k) => ['s', 0.4 + k * 3, 0.47 + k * 3, 2.45, TOP + 1.1, 0, 0.09, 0x8f9498]),
    // the offices: four bays of glass between fins, over an arcade
    ['O', 0, WO, 3.45, 4.2, -0.4, 0.12, IVORY], ['O', 0, WO, 11.25, 11.7, 0, 0.14, IVORY], ...range(5).map((k) => ['O', Math.max(0, k * bay - 0.24), Math.min(WO, k * bay + 0.24), -0.8, 11.7, k ? -0.7 : -0.69, 0.42, 0xe0d8c8]),
    ...range(4).flatMap((b) => range(3).map((k) => ['O', b * bay + (bay * (k + 1)) / 4 - 0.03, b * bay + (bay * (k + 1)) / 4 + 0.03, 4.2, 11.25, 0.06, 0.12, 0x24272b])), ...range(5).map((k) => ['O', 0.25, WO - 0.25, 5.3 + k * 1.18, 5.36 + k * 1.18, 0.05, 0.11, 0x24272b]),
  ],
  floors: [['O', [[0, 0], [WO, 0], [WO, -4], [0, -4]], 3.5, false, 0xb7aa94]],
  street: [['mulberry', 'A', 15.4, 2.9, 1.6], ['mulberry', 'A', 23, 2.9, 1.5]],
  boards: [
    ...nets, ...iron, ['k', 6.6, 12, 0, 2.95, 0.05, 'dark'], ['k', 12.8, 18.2, 0, 2.95, 0.05, 'dark'], ['k', 21.8, 24.6, 0, 2.2, 0.05, 'iron'],
    ['A', 0.7, 3.9, 3.1, 4.3, F + 0.07, 'echinos'], ['s', SIDE - 4, SIDE - 0.8, 3.1, 4.3, 0.07, 'echinos'], ['A', 3.6, 4.8, 1.2, 1.9, 0.66, 'care'], ['A', 5, 6, 1.35, 1.85, 0.66, 'echinos'], ['A', 17, 18.2, 1.2, 1.9, 0.66, 'care'], ['A', 13.2, 14.2, 1.35, 1.85, 0.66, 'echinos'], ['s', SIDE - 6, SIDE - 4.8, 1.2, 1.9, 0.31, 'care'], ['s', SIDE - 4.5, SIDE - 3.5, 1.35, 1.85, 0.31, 'echinos'], ['A', 8.2, 8.9, 1.4, 1.85, 0.66, 'way'], ['A', 20.5, 21.2, 1.4, 1.85, 0.66, 'way'],
  ],
  pictures: {
    net: sheet(11), sheet: sheet(47),
    dark: [200, 110, (g, w, h) => { ground(g, w, h, '#242427'); for (let y = 0; y < h; y += 6) (g.fillStyle = '#36363a'), g.fillRect(0, y, w, 2); (g.fillStyle = '#17171a'); for (const x of [0, 0.33, 0.66, 0.98]) g.fillRect(w * x, 0, 4, h); }],
    iron: [400, 150, (g, w, h) => { for (let x = 0; x < w; x += 8) (g.fillStyle = '#c3c8cb'), g.fillRect(x, 0, 4, h), (g.fillStyle = '#92989d'), g.fillRect(x + 4, 0, 4, h); (g.fillStyle = 'rgba(70,60,50,.25)'), g.fillRect(0, h - 14, w, 14); for (let x = 90; x < w; x += 130) (g.fillStyle = '#6d7378'), g.fillRect(x, 0, 3, h); }],
    echinos: [260, 100, (g, w, h) => { ground(g, w, h, '#17181b'), says(g, 'εχίνος', w / 2, h * 0.45, 220, 'thin', 58, '#f2f2f0'), (g.fillStyle = '#c0202c'), g.fillRect(w * 0.12, h * 0.8, w * 0.45, 5); }],
    care: [130, 76, (g, w, h) => { ground(g, w, h, '#f2d21c'), says(g, 'ΠΡΟΣΟΧΗ', w / 2, h * 0.32, 116, 'plain', 24, '#17181b'), says(g, 'ΕΡΓΟΤΑΞΙΟ', w / 2, h * 0.68, 116, 'plain', 21, '#17181b'); }],
    way: [76, 50, (g, w, h) => { ground(g, w, h, '#eef1ee'), (g.fillStyle = '#1f9a55'), g.beginPath(), g.moveTo(10, h / 2), g.lineTo(32, 9), g.lineTo(32, 19), g.lineTo(66, 19), g.lineTo(66, 31), g.lineTo(32, 31), g.lineTo(32, 41), g.fill(); }],
  },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_25': { 13802: angelos, 30378: zoe, 12467: hotel, 1502: works } };
