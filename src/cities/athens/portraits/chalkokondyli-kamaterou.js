// Χαλκοκονδύλη with Καματερού and Αριστοτέλους, measured on panoramas of 2022 to 2025 (Mapillary 883372342634160, 1419871191858243, 778659583399187, 1945547102477909, 232569506181021,
// 245205431459377, 416623000467565, 959461211400553, 1397679031746689, 895341899682988, 242394001825121, 486275416556311, 2952174381758060). The street is some metres wider than on the map: widths are the map's, heights go by the storeys.
import { BIG, CAFE, DOOR, OFFICE, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-665, -1214];
/** One more layer of the wall shader: a band of office windows. */
const BAND = 6;
const range = (n) => Array.from({ length: n }, (_, k) => k);
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const long = (ring, i) => { const a = ring[i], b = ring[(i + 1) % ring.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
/** Plain walls all along the fronts with these numbers. */
const blind = (ring, ...walls) => Object.fromEntries(walls.map((i) => [i, [[long(ring, i), 'blind']]]));
const scribble = (g, x, y, k, ink, seed) => {
  const r = dice(seed); g.strokeStyle = ink, g.lineWidth = 0.08 * k, g.lineCap = g.lineJoin = 'round', g.beginPath(), g.moveTo(x, y);
  for (let i = 0; i < 7; i++) g.quadraticCurveTo(x + k * (0.2 * i + 0.3 * r()), y + k * (0.8 * r() - 0.6), x + k * 0.24 * (i + 1), y + k * (0.5 * r() - 0.25)); g.stroke();
};
const shutter = (col, slat, ink, seed) => (g, w, h) => { ground(g, w, h, col); for (let y = 0; y < h; y += 7) (g.fillStyle = slat), g.fillRect(0, y, w, 2); if (ink) scribble(g, w * 0.1, h * 0.7, h * 0.6, ink, seed); };
/** Lines that nobody has to read. */
const lines = (g, x, y, w, n, step, col, seed = 3) => { const r = dice(seed); g.fillStyle = col; for (let k = 0; k < n; k++) g.fillRect(x, y + k * step, w * (0.55 + 0.45 * r()), Math.max(2, step * 0.3)); };
/** Pictures drawn at one size and kept at another, k times as large, since all corners have to share the room there is for them. */
const kept = (P, k = 0.8, own = {}) => Object.fromEntries(Object.entries(P).map(([name, [w, h, draw]]) => { const s = own[name] ?? k; return [name, [Math.round(w * s), Math.round(h * s), (g) => (g.scale(s, s), draw(g, w, h))]]; }));
const coolers = (list) => list.map(([f, u, y]) => [f, u, u + 0.8, y, y + 0.55, 0.12, 0.45, 0xd9d8d2]);
const STAR = ['#2f6fb7', '#e0372c', '#f0a21f', '#3a9b46', '#7b3f98'];
/** The dancing star of the lottery. */
const opap = (g, x, y, q) => range(5).forEach((k) => { const t = -Math.PI / 2 + (k * 2 * Math.PI) / 5; for (const [d, s] of [[0.32, 0.2], [0.66, 0.16], [0.95, 0.12]]) (g.fillStyle = STAR[(k + Math.round(d * 3)) % 5]), g.beginPath(), g.arc(x + Math.cos(t) * q * d, y + Math.sin(t) * q * d, q * s, 0, 7), g.fill(); });
/** The panes of one bay on all floors, in one picture: what is no glass lies behind the bands of the wall. */
const panes = (floors, top, low, tints, cols, seed) => (g, w, h) => {
  const r = dice(seed), t = h / floors; ground(g, w, h, '#4c555c');
  for (let k = 0; k < floors; k++) for (let c = 0; c < cols; c++) for (const [a, z] of [[top, top + 0.22], [top + 0.25, low]]) {
    const x = (w * c) / cols + 1.5, f = g.createLinearGradient(x, (k + a) * t, x + w / cols, (k + z) * t); f.addColorStop(0, tints[Math.floor(tints.length * r())]), f.addColorStop(1, tints[Math.floor(tints.length * r())]), (g.fillStyle = f), g.fillRect(x, (k + a) * t, w / cols - 3, (z - a) * t);
    if (r() > 0.93) (g.fillStyle = '#20262b'), g.fillRect(x, (k + a) * t, w / cols - 3, (z - a) * t);
  }
};
const SKY = ['#a9c4da', '#8fb0cc', '#c3d6e4', '#9dbbd2', '#b6c6d0'];

// The white tower with the notch in its corner
const WHITE = 0xe3ded6, G1 = 5.6, F1 = 2.9, TOP1 = G1 + 9 * F1, C1 = 5, BAY1 = 26.25 / 8;
const RING1 = [[43.3, 11.9, 1], [17.5, 7, 1], [18.6, 2, 1], [15.4, 1.4, 1], [16.8, -5.3, 0], [34.7, -1.2, 2], [34.8, -2.6, 2], [40.7, -2, 0]];
const pieces = (inkA, inkB, seed) => (g, w, h) => { ground(g, w, h, '#a9b5a9'), (g.fillStyle = '#6c716e'), g.fillRect(0, h * 0.24, w, h * 0.2), (g.fillStyle = '#8f9a90'); for (let k = 1; k < 4; k++) g.fillRect((w * k) / 4 - 2, 0, 4, h * 0.6); (g.fillStyle = '#9aa39a'), g.fillRect(0, h * 0.56, w, h * 0.4); const r = dice(seed); for (const [ink, y] of [[inkA, 0.74], [inkB, 0.88]]) for (let k = 0; k < 5; k++) { g.beginPath(), g.ellipse(w * (0.12 + 0.19 * k), h * (y - 0.04 * r()), w * 0.095, h * (0.1 + 0.03 * r()), r() - 0.5, 0, 7), (g.fillStyle = '#cfd2ca'), g.fill(), (g.strokeStyle = ink), (g.lineWidth = 7), g.stroke(), g.beginPath(), g.arc(w * (0.12 + 0.19 * k), h * (y - 0.02), w * 0.035, 3 * r(), 3 + 3 * r()), g.stroke(); } };
const tower = {
  name: 'chalkokondyli-kamaterou tower', at: AT, seed: 10917, levels: 10, gf: G1, fh: F1, back: 0, first: 12, style: 5, paint: WHITE, ring: RING1,
  frames: { S: { wall: 0 }, A: { wall: 1 }, B: { wall: 2 }, C: { wall: 3 }, inC: { wall: 3, from: [0, -4], to: [7.85, -4] }, inS: { wall: 0, from: [0.86, -4.03], to: [26.2, -4.03] }, end: { wall: 0, from: [26.2, -4.03], to: [26.2, 0] } },
  storeys: blind(RING1, 0, 1, 2, 3),
  plain: [['S', 0, null, C1, G1, 0, WHITE], ['A', 0, null, C1, G1, 0, WHITE], ['B', 0, null, C1, G1, 0, WHITE], ['C', 0, null, C1, G1, 0, WHITE], ['inC', 0, null, -0.5, C1, 0, 0x8f948e], ['inS', 0, null, -0.5, C1, 0, 0x6b6e6b], ['end', 0, null, -0.5, C1, 0, 0xb8b2a8]],
  panes: [['B', 0.35, 3.1, 6.5, 8.6, 0.2, BIG, OFFICE, 2, 1], ['A', 0.15, 4.4, 6.5, 8.6, 0.2, BIG, OFFICE, 3, 1], ['inS', 8, 12.6, 0.2, 3.2, 0.04, BIG, SMALL, 2], ['inS', 14, 16.4, 0, 3, 0.04, DOOR], ['inS', 17.4, 24.6, 0.2, 3.2, 0.04, BIG, OFFICE, 3]],
  boxes: [
    ['C', 0, 0.5, G1, TOP1, 0, 0.36, WHITE], ['C', 6.1, 6.84, G1, TOP1, 0, 0.36, WHITE], ...range(10).map((k) => ['C', 0.5, 6.1, Math.max(C1, G1 - 0.12 + k * F1), Math.min(TOP1 + 0.5, G1 + 0.6 + k * F1), 0, 0.36, WHITE]),
    ...range(10).map((k) => ['S', 0, 26.2, Math.max(C1, G1 - 0.1 + k * F1), G1 + 0.62 + k * F1, 0, 0.3, 0xeae6de]), ...range(9).map((k) => ['S', Math.max(0, k * BAY1 - 0.09), Math.min(26.2, k * BAY1 + 0.09), G1, TOP1, 0, 0.2, 0xd6d3cc]), ['S', 0, 0.55, C1, TOP1 + 0.6, 0, 0.34, WHITE],
    // the frame that follows the notch, above the pillars
    ...[['B', 3.25], ['A', 5.1]].flatMap(([f, l]) => [[f, 0, l, C1, 6.4, 0, 0.16, WHITE], [f, 0, l, 8.7, 10.6, 0, 0.16, WHITE], [f, 0, l, 10.6, 10.85, 0, 0.26, 0xf0ece4]]), ['A', 4.45, 5.12, 6.4, 8.7, 0, 0.16, WHITE],
    ['C', 0, 0.9, -0.7, C1, -0.9, -0.02, 0xaeb0ad], ['C', 5.95, 6.84, -0.7, 3, -0.9, -0.02, 0x9da3a8], ['C', 5.95, 6.84, 3, C1, -0.9, -0.02, 0xdcc9bb], ...[0, 5.6, 10.6, 15.6, 20.6, 25.4].map((u) => ['S', u, u + 0.8, -0.7, C1, -0.8, -0.02, 0xdcccbf]),
  ],
  floors: [['C', [[0, 0], [6.84, 0], [7.85, -4], [0, -4]], C1, false, 0x6e6660], ['S', [[0, 0], [26.2, 0], [26.2, -4.03], [0.86, -4.03]], C1, false, 0x6e6660], ['A', [[0, 0], [5.12, 0], [1.06, -0.75], [0.5, -0.5]], C1, false, 0x6e6660]],
  street: [['clear', 'S', 3, 3, 2, 'tree'], ['clear', 'C', 7.2, 1.6, 1.5, 'tree'], ['plane', 'S', 2, 2.8, 1.2], ['mulberry', 'S', 6.2, 2.6, 0.9], ['mulberry', 'S', 11, 2.6, 1.1], ['mulberry', 'S', 18.5, 2.6, 1.1], ...[1, 2.6, 4.2].map((u) => ['bollard', 'C', u, 2.4])],
  boards: [
    ['C', 0.5, 6.1, G1, TOP1, 0.3, 'skies', 0.08], ...range(8).map((k) => ['S', k * BAY1 + 0.08, (k + 1) * BAY1 - 0.08, G1, TOP1, 0.05, k % 2 ? 'sky' : 'skies', 0.08]),
    ['inC', 1.2, 5.2, 0, 4.4, 0.05, 'pieceA'], ['inC', 5.3, 7.8, 0, 4.4, 0.05, 'pieceB'], ['inS', 0.1, 3.6, 0, 4.4, 0.05, 'pieceB'], ['inS', 4.2, 7.4, 0, 3.3, 0.05, 'shut'], ['S', 16.4, 23.4, C1 + 0.04, 5.78, 0.34, 'boutique', 0.5], ['C', 6, 6.8, 2.9, 4.3, 0.12, 'hotel', 0.35], ['S', 0.05, 0.75, 2.4, 3, 0.02, 'plates', 0.05],
    // the newest photo has a hoarding between the first pillars
    ['S', 0.8, 5.6, -0.1, 2.3, -0.3, 'hoarding'], ['S', 6.4, 10.6, -0.1, 2.3, -0.3, 'hoarding'],
  ],
  pictures: kept({
    sky: [84, 600, panes(9, 0.06, 0.77, SKY, 3, 5)], skies: [84, 600, panes(9, 0.06, 0.77, SKY, 3, 77)], pieceA: [260, 220, pieces('#23232a', '#b43c46', 5)], pieceB: [220, 220, pieces('#b8404a', '#23232a', 19)], hoarding: [240, 110, (g, w, h) => { ground(g, w, h, '#a3a8a8'), (g.fillStyle = '#7f8587'); for (let x = 0; x < w; x += 6) g.fillRect(x, 0, 2, h); }], shut: [150, 150, shutter('#8d8c86', '#6e6d68', '#3a3a42', 9)],
    boutique: plate(420, 44, '#e6e2da', [['BOUTIQUE', 0.54, 'plain', 38, '#2a4fa8']]), hotel: plate(84, 146, '#e8e6e0', [['HOTEL', 0.2, 'slab', 25, '#23306a'], ['HOSTEL', 0.42, 'slab', 21, '#23306a']]), plates: [84, 72, (g, w, h) => { ground(g, w, h, '#2a5f9e'); lines(g, 8, 12, w - 16, 3, 20, '#dfe8f2'); }],
  }),
  glows: [['inS', 21, 1.5, 3, 2.4, 2, 1.3]],
};

// The brown one on grey pillars, with the banner of the choir
const MUD = 0xa28e7a, STONE = 0xa6a8a9, G2 = 4.7, F2 = 3.2, TOP2 = G2 + 4 * F2, C2 = 4.25, up2 = range(4).map((k) => G2 + k * F2), at2 = [2.2, 5.4, 8.6, 11.9, 15];
const RING2 = [[16.8, -5.3, 1], [20.1, -21.5, 0], [36.1, -18.3, 2], [39.4, -18.2, 2], [39, -9, 2], [36.3, -8.9, 2], [36.5, -5.2, 2], [33.1, -4.9, 2], [32.6, -1.7, 0]];
const choir = (g, w, h) => {
  ground(g, w, h, '#dcdad3'), (g.fillStyle = '#e2a92c'), g.beginPath(), g.arc(w * 0.09, h * 0.52, h * 0.34, 0, 7), g.fill(), (g.fillStyle = '#3a2f1c'), g.beginPath(), g.moveTo(w * 0.09, h * 0.26), g.lineTo(w * 0.13, h * 0.5), g.lineTo(w * 0.1, h * 0.78), g.lineTo(w * 0.08, h * 0.78), g.lineTo(w * 0.05, h * 0.5), g.fill();
  says(g, 'ΒΥΖΑΝΤΙΝΗ ΧΟΡΩΔΙΑ', w * 0.57, h * 0.22, w * 0.76, 'didot', h * 0.24, '#4a5560'), says(g, 'ΠΡΟΤΥΠΟΝ ΔΙΔΑΣΚΑΛΕΙΟΝ', w * 0.57, h * 0.47, w * 0.6, 'didot', h * 0.17, '#a5524a'), says(g, 'ΒΥΖΑΝΤΙΝΗΣ ΠΑΤΡΙΑΡΧΙΚΗΣ ΥΜΝΩΔΙΑΣ', w * 0.57, h * 0.68, w * 0.72, 'didot', h * 0.17, '#a5524a'), lines(g, w * 0.22, h * 0.85, w * 0.7, 1, 18, '#8d9094');
};
const barber = (g, w, h) => { ground(g, w, h, '#1f1f21'); (g.fillStyle = '#e6e2d8'); for (let x = 0; x < w; x += 26) g.fillRect(x, 0, 13, h * 0.44); g.save(), g.beginPath(), g.rect(0, h * 0.2, w * 0.62, h * 0.24), g.clip(); for (let k = -2; k < 9; k++) (g.fillStyle = ['#b5383a', '#e9e5dc', '#46649a'][(k + 3) % 3]), g.beginPath(), g.moveTo(k * 26, h * 0.44), g.lineTo(k * 26 + 26, h * 0.44), g.lineTo(k * 26 + 60, h * 0.2), g.lineTo(k * 26 + 34, h * 0.2), g.fill(); g.restore(); (g.fillStyle = '#6b6a66'), g.fillRect(w * 0.08, h * 0.5, w * 0.84, h * 0.5), (g.fillStyle = '#3c3b39'); for (let y = 0.52; y < 1; y += 0.045) for (let x = 0.1; x < 0.9; x += 0.07) g.fillRect(w * x, h * y, w * 0.045, h * 0.025); };
const helmet = (g, w, h) => { ground(g, w, h, '#a39384'); g.strokeStyle = '#4a3a34', g.fillStyle = '#4a3a34', g.lineWidth = 5; const x = w / 2; g.beginPath(), g.arc(x, h * 0.26, h * 0.13, Math.PI, 0), g.stroke(), g.beginPath(), g.arc(x, h * 0.26, h * 0.085, Math.PI, 0), g.lineTo(x + h * 0.07, h * 0.4), g.lineTo(x + h * 0.02, h * 0.36), g.lineTo(x, h * 0.28), g.lineTo(x - h * 0.02, h * 0.36), g.lineTo(x - h * 0.07, h * 0.4), g.fill(), (g.fillStyle = '#7b4a45'), g.fillRect(0, h * 0.46, w, h * 0.09), (g.fillStyle = '#57524c'), g.fillRect(w * 0.1, h * 0.56, w * 0.8, h * 0.44), lines(g, w * 0.15, h * 0.62, w * 0.7, 6, h * 0.06, '#3c3833'); };
const brown = {
  name: 'chalkokondyli-kamaterou brown', at: AT, seed: 10916, levels: 5, gf: G2, fh: F2, back: 0, first: 9, style: 5, paint: MUD, worn: 0.6, ring: RING2,
  frames: { W: { wall: 0 }, in: { wall: 0, from: [0, -4], to: [16.53, -4] }, end: { wall: 0, from: [0.05, 0], to: [0.05, -4] },
    signL: { wall: 0, from: [3.33, 0.03], to: [3.33, 0.91] }, signR: { wall: 0, from: [3.52, 0.91], to: [3.52, 0.03] }, starL: { wall: 0, from: [16.03, 0.06], to: [16.03, 1.04] }, starR: { wall: 0, from: [16.22, 1.04], to: [16.22, 0.06] } },
  storeys: blind(RING2, 0),
  plain: [['W', 0, null, C2, G2, 0, STONE], ['in', 0, null, -0.5, C2, 0, 0x8b8279], ['end', 0, null, -0.5, C2, 0, 0x8b8279]],
  panes: [...up2.flatMap((y, k) => at2.map((u) => ['W', u - 0.8, u + 0.8, y + 0.85, y + 2.4, 0.06, WINDOW, 0, 1, k + 1])), ['in', 6.3, 8, 0, 3, 0.04, DOOR], ['in', 9.6, 12.4, 0.2, 2.9, 0.04, BIG, SMALL, 2], ['in', 12.9, 16.3, 0.2, 2.9, 0.04, BIG, SMALL, 2]],
  boxes: [
    ...up2.flatMap((y) => at2.flatMap((u) => [[u - 0.98, u - 0.8, y + 0.78, y + 2.5], [u + 0.8, u + 0.98, y + 0.78, y + 2.5], [u - 0.98, u + 0.98, y + 2.4, y + 2.54], [u - 1.02, u + 1.02, y + 0.7, y + 0.85]].map((q) => ['W', ...q, 0, 0.1, 0xb9a893]))),
    ...[0, 3.15, 6.35, 9.55, 12.8, 15.8].map((u) => ['W', u, u + 0.7, -0.7, C2, -0.72, -0.02, STONE]), ['W', 0, 16.5, C2, C2 + 0.2, -0.02, 0.45, 0xb9b8b2], ['W', 0, 16.5, TOP2 - 0.15, TOP2 + 0.12, 0, 0.7, 0xb5aa9c],
    // the storey on the roof stands back behind a rail
    ['W', 0.8, 16, TOP2, TOP2 + 2.6, -8, -2.6, 0xb7aa9a], ['W', 0.4, 16.4, TOP2 + 2.6, TOP2 + 2.8, -8.2, -1.2, 0xc9c1b4], ...coolers([['W', 12.7, up2[2] + 1.9], ['W', 2.7, up2[0] + 1.7]]),
    ['W', 7, 15.4, 10.1, 11.85, 0.2, 0.42, 0xd2d0c9], ['W', 3.75, 5.7, up2[2] + 0.05, up2[2] + 0.7, 0.5, 0.6, 0xe6e4dd], ['W', 3.35, 3.5, 1.8, 4.2, 0.02, 0.9, 0xe4e2dc], ['W', 16.05, 16.2, 2.5, 3.6, 0.05, 1.05, 0xf1f1ee],
  ],
  rails: [['W', 0.05, 16.5, TOP2 + 0.12, 0.95, 0.55, 'bars', 0xcfccc4]],
  floors: [['W', [[0, 0], [16.5, 0], [16.5, -4], [0, -4]], C2, false, 0xb3aba2]],
  boards: [
    ['W', 7.05, 15.35, 10.13, 11.82, 0.45, 'choir', 0.05], ['W', 3.8, 5.65, up2[2] + 0.08, up2[2] + 0.67, 0.63, 'tile'], ['in', 9.2, 16.5, 3, 3.75, 0.08, 'lotto', 0.5], ['in', 3.4, 6, 0, 3.9, 0.06, 'barber', 0.1], ['in', 0.5, 3, 0, 3.9, 0.06, 'helmet', 0.05],
    ['signL', 0.02, 0.86, 1.85, 4.15, 0.02, 'hotel', 0.4], ['signR', 0.02, 0.86, 1.85, 4.15, 0.02, 'hotel', 0.4], ['starL', 0.02, 0.96, 2.55, 3.55, 0.02, 'star', 0.6], ['starR', 0.02, 0.96, 2.55, 3.55, 0.02, 'star', 0.6],
  ],
  pictures: kept({
    choir: [640, 130, choir], tile: [150, 48, (g, w, h) => { ground(g, w, h, '#eceae4'); lines(g, w * 0.08, h * 0.24, w * 0.8, 3, 11, '#6d6a66'); }], lotto: [560, 58, (g, w, h) => { ground(g, w, h, '#1f5c9e'); const r = dice(8); for (let k = 0; k < 40; k++) (g.fillStyle = r() > 0.5 ? '#2c74bb' : '#184a86'), g.fillRect(w * r(), h * r(), 15, 8); for (const x of [0.36, 0.86]) opap(g, w * x, h * 0.52, h * 0.38); }],
    barber: [230, 340, barber], helmet: [180, 280, helmet], star: [100, 106, (g, w, h) => { ground(g, w, h, '#f4f4f1'), opap(g, w / 2, h * 0.42, h * 0.27), says(g, 'οπαπ', w / 2, h * 0.86, w * 0.8, 'round', h * 0.22, '#3b4a63'); }],
    hotel: [80, 220, (g, w, h) => { ground(g, w, h, '#e9e7e0'), (g.fillStyle = '#23285c'), g.fillRect(5, h * 0.22, w - 10, h * 0.5); [...'HOTEL'].forEach((c, k) => says(g, c, w * 0.3, h * (0.28 + k * 0.095), 30, 'plain', 21, '#f2f1ec')), [...'HOSTEL'].forEach((c, k) => says(g, c, w * 0.72, h * (0.27 + k * 0.08), 24, 'plain', 16, '#f2f1ec')); lines(g, 10, h * 0.78, w - 20, 3, 15, '#c46a5a'), lines(g, 10, h * 0.07, w - 20, 2, 16, '#3a3f66'); }],
  }),
  glows: [['in', 13, 1.4, 3.2, 1.8, 2, 2.5], ['in', 4.6, 1.4, 2.8, 2.4, 2, 1.4]],
};

// The offices over the café, with an air conditioner under each window
const SAND = 0xbcae9c, TILE = 0xcfc6b8, COCOA = 0x5d4538, G3 = 5.4, F3 = 3.05, C3 = 4.9, up3 = range(8).map((k) => G3 + k * F3), TOP3 = G3 + 8 * F3;
const RING3 = [[21.3, 26.8, 0], [27, 42.1, 2], [25.2, 42.5, 2], [23.5, 49.2, 0], [23.1, 51.5, 0], [5.6, 48.3, 1], [9.8, 23.9, 1], [12.8, 24.1, 1], [13.6, 20.8, 1], [22.3, 22.6, 0]];
const six = range(6).map((k) => 0.7 + k * 4.05), chalk = (g, w, h) => { const r = dice(14); ground(g, w, h, '#1b1c1e'), (g.strokeStyle = '#d4a050'), (g.lineWidth = 3), g.strokeRect(2, 2, w - 4, h - 4), (g.strokeStyle = '#c9ccc8'), (g.lineWidth = 1.6); for (let k = 0; k < 26; k++) { const x = w * (0.12 + 0.76 * r()), y = h * (0.05 + 0.9 * r()); g.beginPath(), g.ellipse(x, y, 5 + 4 * r(), 3 + 3 * r(), 3 * r(), 0, 4.6), g.stroke(); } };
const diamond = (g, w, h) => { ground(g, w, h, '#2a211d'), (g.fillStyle = '#17181a'), (g.strokeStyle = '#e08a34'), (g.lineWidth = 5), g.beginPath(), g.moveTo(5, h * 0.62), g.lineTo(w / 2, 5), g.lineTo(w - 5, h * 0.62), g.lineTo(w / 2, h - 5), g.closePath(), g.fill(), g.stroke(), (g.fillStyle = '#f08a1e'), g.beginPath(), g.arc(w / 2, h * 0.5, h * 0.14, 0, 7), g.fill(), says(g, 'ΚΑΦΕ', w / 2, h * 0.25, w * 0.3, 'comic', h * 0.15, '#e9e4d8'), says(g, 'ΠΟΡΤΟΚΑΛΙ', w / 2, h * 0.77, w * 0.42, 'comic', h * 0.13, '#e9e4d8'); };
const chair = (f, u, o) => [[f, u, u + 0.46, 0.4, 0.47, o, o + 0.46, 0xe2621f], [f, u, u + 0.46, 0.47, 0.85, o, o + 0.05, 0xe2621f], ...[0, 0.41].flatMap((a) => [0, 0.41].map((b) => [f, u + a, u + a + 0.05, -0.1, 0.4, o + b, o + b + 0.05, 0x9a9c9c]))];
const table = (f, u, o) => [[f, u, u + 0.65, 0.7, 0.75, o, o + 0.65, 0x8fae52], [f, u + 0.29, u + 0.36, -0.1, 0.7, o + 0.29, o + 0.36, 0x9a9c9c]];
const portokali = {
  name: 'chalkokondyli-kamaterou orange', at: AT, seed: 10920, levels: 9, gf: G3, fh: F3, back: 0, first: 9, style: 5, paint: SAND, worn: 0.35, ring: RING3,
  frames: { W: { wall: 5 }, B: { wall: 6 }, A: { wall: 7 }, N: { wall: 8 }, inN: { wall: 8, from: [0, -4], to: [7.96, -4] }, inW: { wall: 5, from: [0.32, -4.02], to: [24.7, -4.02] }, east: { wall: 8, from: [0.05, 0], to: [0.05, -4] }, south: { wall: 5, from: [24.7, -4.02], to: [24.7, 0] } },
  storeys: blind(RING3, 5, 6, 7, 8),
  plain: [...['N', 'A', 'B', 'W'].map((f) => [f, 0, null, C3, G3, 0, SAND]), ['inN', 0, null, -0.5, C3, 0, 0x4a3b33], ['inW', 0, null, -0.5, C3, 0, 0x574c45], ['east', 0, null, -0.5, C3, 0, 0xa69c8e], ['south', 0, null, -0.5, C3, 0, 0xa69c8e]],
  panes: [
    ...up3.flatMap((y, k) => [['N', 1, 4.1, y + 1, y + 2.45, 0.04, BAND, 0, 1, k + 1], ['N', 4.9, 8, y + 1, y + 2.45, 0.04, BAND, 0, 1, k + 1], ...six.map((u) => ['W', u, u + 2.9, y + 1, y + 2.45, 0.04, BAND, 0, 1, k + 1])]),
    ['inN', 1.9, 4.6, 0.1, 4.5, 0.04, BIG, CAFE, 2], ['inN', 5.2, 7.6, 0.1, 4.5, 0.04, BIG, CAFE, 2], ['inW', 0.5, 4.2, 0.1, 4.5, 0.04, BIG, CAFE, 2], ['inW', 6.6, 9.2, 0.1, 3.1, 0.04, BIG, SMALL, 1], ['inW', 14.6, 18, 0.1, 3.1, 0.04, BIG, SMALL, 2], ['inW', 11.4, 12.9, 0, 2.8, 0.04, DOOR],
  ],
  boxes: [
    ['N', 0, 0.95, -0.7, C3, -0.9, -0.02, TILE], ['N', 7.98, 8.88, -0.7, C3, -0.9, -0.02, TILE], ...[0.02, 7.6, 15.6, 23.6].map((u) => ['W', u, u + 1.05, -0.7, C3, -1.05, -0.02, TILE]),
    ...['N', 'A', 'B', 'W'].map((f, i) => [f, 0, [8.88, 3.39, 3, 24.7][i], C3, C3 + 0.25, -0.02, 0.12, 0xaea08e]), ...up3.map((y) => ['W', 0, 24.7, y - 0.04, y + 0.06, 0, 0.08, 0xaea08e]), ...up3.map((y) => ['N', 0, 8.88, y - 0.04, y + 0.06, 0, 0.08, 0xaea08e]), ...[8.35, 16.45].map((u) => ['W', u, u + 0.14, G3, TOP3, 0, 0.16, 0xd9d5cb]), ['N', 0.25, 0.42, G3, TOP3, 0, 0.18, 0xd9d5cb],
    // the lattice across the notch
    ...[5.5, 6.45].map((y) => ['B', 0, 3, y, y + 0.08, 3.2, 3.28, 0x3b3f41]), ...range(5).map((k) => ['B', k * 0.73, k * 0.73 + 0.06, 5.5, 6.5, 3.2, 3.28, 0x3b3f41]),
    ...up3.flatMap((y, k) => coolers([['N', k % 2 ? 0.75 : 0.6, y + 0.32], ...(k % 3 ? [['N', 7.7, y + 0.35]] : []), ['N', 3.5, y + 0.15], ...six.filter((_, i) => (i * 5 + k * 3) % 4).map((u, i) => ['W', u + (i % 2 ? 2.2 : 0.1), y + 0.32])])),
    ['inN', 1.2, 1.85, 0, C3, 0.02, 0.25, COCOA], ['inN', 4.65, 5.2, 0, C3, 0.02, 0.25, COCOA], ['inN', 7.55, 7.96, 0, C3, 0.02, 0.25, 0xd98a2e], ['inW', 0, 0.45, 0, C3, 0.02, 0.25, COCOA], ['inW', 4.2, 4.8, 0, C3, 0.02, 0.25, 0x8a7d70],
    ...chair('inN', 2, 1.1), ...table('inN', 2.7, 1.2), ...chair('inN', 3.6, 1.2), ...chair('inN', 5.4, 1.3), ...table('inN', 6.1, 1.4), ...chair('inN', 7, 1.4), ...chair('inW', 1.2, 1.4), ...table('inW', 1.9, 1.4), ...chair('inW', 2.8, 1.5),
  ],
  floors: [['N', [[0, 0], [8.88, 0], [7.96, -4], [0, -4]], C3, false, 0x8a8178], ['W', [[0, 0], [24.7, 0], [24.7, -4.02], [0.32, -4.02]], C3, false, 0x8a8178], ['A', [[0, 0], [3.39, 0], [3.96, -1.06], [1.5, -0.5]], C3, false, 0x8a8178], ['B', [[0, 0], [3, 0], [-0.95, -0.74], [-0.4, -0.3]], C3, false, 0x8a8178]],
  sweeps: [{ path: [['N', 0.02], ['N'], ['A'], ['B'], ['W', 24.7]], col: 0xb0a493, profile: [[0, TOP3 - 0.25], [1.1, TOP3 + 0.02], [1.1, TOP3 + 0.24], [0, TOP3 + 0.3]] }],
  hedges: [['N', 7.2, 8.8, 0.6, 1], ['W', 1.4, 3.6, 0.5, 0.9]],
  boards: [
    ['inN', 1.7, 4.8, 2.75, 3.9, 0.27, 'diamond', 0.4], ['inN', 1.22, 1.83, 0.9, 2.9, 0.27, 'chalk', 0.1], ['inN', 4.67, 5.18, 0.9, 2.9, 0.27, 'chalk', 0.1], ['inN', 0.1, 1.15, 0, 3, 0.05, 'steel'], ['inW', 4.9, 6.4, 0, 2.6, 0.05, 'blue'], ['inW', 4.9, 6.4, 2.8, 3.9, 0.2, 'yellow', 0.3],
    ['inW', 6.5, 9.4, 3.2, 4.4, 0.08, 'pink', 0.4], ['inW', 9.5, 11.2, 0.2, 4.4, 0.06, 'cards', 0.3], ['inW', 13, 14.4, 3.2, 3.8, 0.1, 'led', 0.9], ['inW', 14.5, 18.2, 3.9, 4.7, 0.08, 'pink', 0.4], ['inW', 18.6, 23.4, 0.2, 4.2, 0.05, 'bills', 0.05], ['N', 8.1, 8.8, 2.5, 3, 0.01, 'plates', 0.05],
  ],
  pictures: kept({
    diamond: [330, 124, diamond], chalk: [70, 226, chalk], steel: [110, 220, shutter('#8b8982', '#6c6a65', '#3a5a8a', 31)], blue: [150, 220, shutter('#2c4f8c', '#22406f', '#d9dfe6', 47)], yellow: [120, 88, (g, w, h) => { ground(g, w, h, '#2b2a5a'), (g.fillStyle = '#e67a2a'), g.fillRect(0, h * 0.68, w, h * 0.32), lines(g, w * 0.14, h * 0.16, w * 0.72, 2, 24, '#eceaf2'), lines(g, w * 0.14, h * 0.78, w * 0.6, 1, 22, '#fbe7d0'); }],
    pink: [300, 96, (g, w, h) => { ground(g, w, h, '#b01f6c'), (g.fillStyle = '#e9d9e2'), g.beginPath(), g.ellipse(w * 0.2, h * 0.5, w * 0.12, h * 0.32, 0, 0, 7), g.fill(), lines(g, w * 0.4, h * 0.26, w * 0.5, 3, h * 0.2, '#f6e6ee'); }], led: plate(130, 54, '#160a0c', [['OPEN', 0.54, 'tech', 34, '#ff3b46']]),
    cards: [140, 300, (g, w, h) => { const r = dice(21); ground(g, w, h, '#8c1b58'); for (let y = 0; y < 9; y++) for (let x = 0; x < 4; x++) (g.fillStyle = ['#e6e2da', '#d9b43c', '#5fae5a', '#d8547a', '#4f86b8'][Math.floor(5 * r())]), g.fillRect(8 + x * 32, 8 + y * 32, 26, 25); }],
    bills: [300, 250, (g, w, h) => { const r = dice(33); ground(g, w, h, '#9c948a'); for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) { (g.fillStyle = ['#d8a23a', '#dc7f3a', '#d9cf9a', '#c9584a'][Math.floor(4 * r())]), g.fillRect(6 + x * 49, 8 + y * 48, 42, 40), lines(g, 11 + x * 49, 16 + y * 48, 32, 3, 10, 'rgba(60,40,30,.6)', x + y + 1); } }], plates: [80, 56, (g, w, h) => { ground(g, w, h, '#27468a'); lines(g, 8, 12, w - 16, 3, 15, '#dfe6f2'); }],
  }),
  glows: [['inN', 4.6, 2, 3.8, 2.8, 2, 1.1], ['inW', 2, 2, 3.4, 2.8, 2, 1.1], ['inW', 9, 1.4, 3.2, 2.7, 1.6, 2], ['inW', 16, 1.4, 3.2, 2.7, 1.6, 2]],
};

// The glass one in its frame of stone
const SLAB = 0xcac4ba, WINE = 0x543a38, G4 = 5, F4 = 3.1, C4 = 4.55, TOP4 = G4 + 7 * F4, up4 = range(7).map((k) => G4 + k * F4);
const RING4 = [[40.7, 30.7, 0], [42.8, 40.9, 2], [36.1, 43, 2], [35.4, 40.3, 2], [27, 42.1, 0], [21.3, 26.8, 0], [22.3, 22.6, 1], [41.7, 26.2, 0]];
/** Ten rows of mirrors, some of them set deeper: what is across the street shows in them, sky above and the yellow blinds of the offices below. */
const mirrors = (g, w, h) => {
  const r = dice(29), R = 10, K = 9; ground(g, w, h, '#1a2230');
  for (let y = 0; y < R; y++) for (let x = 0; x < K; x++) {
    const X = (w * x) / K, Y = (h * y) / R, a = w / K - 3, b = h / R - 3, deep = (x + y * 2) % 4 === 1; let c = ['#3f78b8', '#5c93cc', '#86b2dc', '#a9c9e6'][Math.floor(4 * r())];
    if (deep) c = '#131a26'; (g.fillStyle = c), g.fillRect(X + 1.5, Y + 1.5, a, b);
    if (!deep && y > 7) { (g.fillStyle = '#15191c'), g.fillRect(X + 1.5, Y + 1.5, a, b), (g.fillStyle = '#c9bf3e'); for (let k = 0; k < 3; k++) g.fillRect(X + 1.5, Y + 4 + (k * b) / 3, a, b * 0.14); }
  }
};
const mirror = {
  name: 'chalkokondyli-kamaterou mirror', at: AT, seed: 10921, levels: 8, gf: G4, fh: F4, back: 0, first: 9, style: 5, paint: SLAB, ring: RING4,
  frames: { N: { wall: 6 }, in: { wall: 6, from: [0, -4], to: [19.7, -4] }, left: { wall: 6, from: [0.05, 0], to: [0.05, -4] } },
  storeys: blind(RING4, 6),
  plain: [['N', 0, null, C4, G4, 0, WINE], ['in', 0, null, -0.5, C4, 0, 0x4b4642], ['left', 0, null, -0.5, C4, 0, 0xa9a294]],
  panes: [
    ...range(4).map((k) => ['N', 5.4 + k * 2.85, 7.2 + k * 2.85, 5.9, 7.7, 0.2, BIG, OFFICE, 1, 1]), ...up4.slice(0, 6).flatMap((y, k) => [2.1, 16.4].map((u) => ['N', u, u + 1.5, y + 0.9, y + 2.4, 0.06, BIG, OFFICE, 1, k + 1])),
    ['in', 1, 4, 0.2, 3.2, 0.04, BIG, SMALL, 2], ['in', 7.4, 9.4, 0, 3, 0.04, DOOR], ['in', 10, 14, 0.2, 3.4, 0.04, BIG, OFFICE, 2],
  ],
  boxes: [
    ...[0, 5.6, 11.4, 18.4].map((u) => ['N', u, u + 1.2, -0.7, C4, -1.2, -0.02, SLAB]),
    // the band of dark tiles and the frame round the mirrors; its holes are the balconies at both sides and on top
    ['N', 0, 19.7, C4, 5.85, 0, 0.45, WINE], ['N', 4.6, 15.6, 7.75, 8.3, 0, 0.45, WINE], ...range(5).map((k) => ['N', [4.6, 7.25, 10.1, 12.95, 15.8 - 0.15][k], [5.35, 8.2, 11.05, 13.9, 16][k], 5.85, 7.75, 0, 0.45, WINE]),
    ['N', 0, 1.7, 5.85, TOP4, 0, 0.6, SLAB], ['N', 4, 4.7, 5.85, TOP4, 0, 0.6, SLAB], ['N', 15.6, 16.2, 5.85, TOP4, 0, 0.6, SLAB], ['N', 18.2, 19.68, 5.85, TOP4, 0, 0.6, SLAB],
    ...up4.slice(1).flatMap((y) => [['N', 1.7, 4, y - 0.35, y + 0.85, 0, 0.6, SLAB], ['N', 16.2, 18.2, y - 0.35, y + 0.85, 0, 0.6, SLAB]]), ['N', 4.7, 15.6, up4[6] - 0.35, up4[6] + 0.6, 0, 0.6, SLAB], ...range(3).map((k) => ['N', 6.9 + k * 2.8, 7.5 + k * 2.8, up4[6] + 0.6, TOP4 - 0.6, 0, 0.6, SLAB]), ['N', 0, 19.68, TOP4 - 0.65, TOP4 + 0.5, -0.2, 0.62, SLAB],
    ...coolers([['N', 16.4, up4[0] + 0.95], ['N', 2.1, up4[0] + 0.95], ['N', 2.2, up4[2] + 0.9], ['N', 17.2, up4[3] + 0.9]]).map((c) => [...c.slice(0, 5), 0.12, 0.5, c[7]]),
  ],
  floors: [['N', [[0, 0], [19.7, 0], [19.7, -4], [0, -4]], C4, false, 0x4f4a45]],
  boards: [['N', 4.7, 15.6, 8.3, up4[6] - 0.35, 0.12, 'mirrors', 0.1], ['N', 4.7, 15.6, up4[6] + 0.6, TOP4 - 0.65, 0.05, 'dark'], ...[1.7, 16.2].map((u) => ['N', u, u + 2.3 - (u > 9 ? 0.3 : 0), 5.85, TOP4 - 0.65, 0.03, 'dark']), ['in', 4.6, 7, 0, 3.2, 0.05, 'red', 0.1], ['in', 14.6, 18, 0, 3.4, 0.05, 'tagged']],
  pictures: kept({ mirrors: [420, 560, mirrors], dark: [16, 16, (g, w, h) => ground(g, w, h, '#57534d')], red: [130, 170, (g, w, h) => { ground(g, w, h, '#3b302d'), (g.fillStyle = '#a02c34'), g.fillRect(w * 0.08, h * 0.2, w * 0.38, h * 0.7), g.fillRect(w * 0.54, h * 0.2, w * 0.38, h * 0.7), lines(g, w * 0.14, h * 0.3, w * 0.26, 3, 22, '#e6d9d3'); }], tagged: [190, 190, (g, w, h) => { ground(g, w, h, '#a39c90'); scribble(g, w * 0.1, h * 0.6, h * 0.4, '#3d4d86', 15), scribble(g, w * 0.45, h * 0.42, h * 0.24, '#55504a', 26); }] }, undefined, { mirrors: 0.6 }),
  glows: [['in', 8.5, 1.6, 3.4, 2.5, 2.2, 1.6]],
};

// Boss Boutique: a white hotel with two rows of low windows over its pillars
const SNOW = 0xe2e2e0, MARBLE = 0xd8d6d2, G5 = 9.6, F5 = 2.9, C5 = 4.7, up5 = range(7).map((k) => G5 + k * F5), TOP5 = G5 + 7 * F5;
const RING5 = [[-16.4, 23.9, 2], [-17.5, 32.3, 2], [-35.3, 28.8, 0], [-31.7, 11.3, 1], [-6.4, 16, 1], [0.1, 27.2, 2]];
const n5 = [[0.5, 3.1], [3.9, 6.9], [7.6, 10.6], [11.2, 11.9]], low5 = [[0.5, 3.2], [3.9, 6.8], [7.5, 10.7], [11.4, 14.2], [14.8, 17.8], [18.5, 21.6], [22.2, 25.2]], e5 = [[1.8, 2.9], [3.8, 7.3], [8.1, 12.2]], eLow = [[1.2, 3.2], [3.9, 7.3], [8.1, 12.2]];
const BLOCK = [12.7, 25.7], rooms = [12.7, 17, 21.3, 25.6];
const boss = {
  name: 'chalkokondyli-kamaterou boss', at: AT, seed: 7959, levels: 8, gf: G5, fh: F5, back: 0, first: 9, style: 5, paint: SNOW, ring: RING5,
  frames: { N: { wall: 3 }, E: { wall: 4 }, inN: { wall: 3, from: [0.6, -3.6], to: [25.7, -3.6] }, inE: { wall: 4, from: [0, -3.6], to: [12.3, -3.6] }, west: { wall: 3, from: [25.7, -3.6], to: [25.7, 0] }, south: { wall: 4, from: [0.05, 0], to: [0.05, -3.6] } },
  storeys: blind(RING5, 3, 4),
  plain: [['N', 0, null, C5, G5, 0, SNOW], ['E', 0, null, C5, G5, 0, SNOW], ['inN', 0, null, -0.5, C5, 0, 0xcfccc4], ['inE', 0, null, -0.5, C5, 0, 0xcfccc4], ['west', 0, null, -0.5, C5, 0, 0xcfccc4], ['south', 0, null, -0.5, C5, 0, 0xcfccc4]],
  panes: [
    ...up5.flatMap((y, k) => rooms.slice(0, 3).map((u) => ['N', u + 0.5, u + 3.8, y + 0.1, y + 2.4, 0.04, BIG, 0, 2, k + 1])),
    ...[[3, 5.8], [6.4, 9], [10, 12.8], [16.4, 18.6], [19.4, 22]].flatMap(([a, z]) => [['inN', a, z, 0.4, 2, 0.04, BIG, OFFICE, 2], ['inN', a, z, 2.4, 4, 0.04, BIG, OFFICE, 2]]), ['inN', 13.2, 15.9, 0, 2.4, 0.04, DOOR], ['inN', 13.2, 15.9, 2.6, 4, 0.04, BIG, OFFICE, 2], ...[[3, 6], [6.6, 9.6]].flatMap(([a, z]) => [['inE', a, z, 0.4, 2, 0.04, BIG, OFFICE, 2], ['inE', a, z, 2.4, 4, 0.04, BIG, OFFICE, 2]]),
  ],
  boxes: [
    ...[0, 3.8, 7.1, 10.9, 14.2, 17.7, 21, 24.6].map((u) => ['N', u, u + 0.95, -0.7, C5, -0.95, -0.02, MARBLE]), ...[0, 3.7, 7.6, 12].map((u) => ['E', u, u + 0.9, -0.7, C5, -0.9, -0.02, MARBLE]),
    ['N', 0, 25.7, C5, 5.4, 0, 0.3, 0xdedcd6], ['E', 0, 12.9, C5, 5.4, 0, 0.3, 0xdedcd6], ['N', 7.3, 18.3, 4.45, 5.4, 0.3, 0.6, 0xe6e3dd], ['N', 0, 25.7, 9.45, 9.6, 0, 0.12, 0xd2d1ce], ['E', 0, 12.9, 9.45, 9.6, 0, 0.12, 0xd2d1ce],
    ...up5.slice(1).flatMap((y) => [['N', 0, 12.6, y - 0.06, y, 0, 0.04, 0xb9bbbd], ['E', 0, 12.9, y - 0.06, y, 0, 0.04, 0xb9bbbd]]),
    // the balconies all in one block, with walls between the rooms
    ...range(8).map((k) => ['N', BLOCK[0], BLOCK[1], G5 - 0.05 + k * F5, G5 + 0.15 + k * F5, 0, 1.7, SNOW]), ...rooms.map((u) => ['N', u, u + 0.14, G5, TOP5, 0, 1.6, SNOW]),
    ['N', 0, 25.7, TOP5, TOP5 + 0.35, -0.2, 0.45, SNOW], ['E', 0, 12.9, TOP5, TOP5 + 0.35, -0.2, 0.45, SNOW],
    // boxes with plants between the pillars
    ...[[0.95, 3.8], [4.75, 7.1], [18.7, 21]].map(([a, z]) => ['N', a, z, -0.6, 0.45, -0.8, -0.3, 0xb9bbba]), ...[[4.6, 7.6], [8.5, 12]].map(([a, z]) => ['E', a, z, -0.6, 0.45, -0.8, -0.3, 0xb9bbba]),
  ],
  street: [['clear', 'N', 23.9, 3.2, 1.5, 'tree'], ['clear', 'N', 4.2, 10.3, 2.5, 'tree'], ...[1.5, 4.5, 7.5, 10.5].map((u) => ['bollard', 'E', u, 2.4])],
  rails: range(7).map((k) => ['N', BLOCK[0], BLOCK[1], G5 + 0.15 + k * F5, 0.95, 1.66, 'glass', 0xc4d6da]),
  hedges: [['N', 1.2, 3.7, -0.5, 0.85], ['N', 5, 7, -0.5, 0.85], ['E', 4.9, 7.4, -0.5, 0.85], ['E', 8.8, 11.8, -0.5, 0.85]],
  floors: [['N', [[0, 0], [25.7, 0], [25.7, -3.6], [0.6, -3.6]], C5, false, 0xd3d0c9], ['E', [[0, 0], [12.93, 0], [12.3, -3.6], [0, -3.6]], C5, false, 0xd3d0c9]],
  boards: [...[['N', low5], ['E', eLow]].flatMap(([f, row]) => row.flatMap(([a, z]) => [6, 7.65].map((y) => [f, a, z, y, y + 1.2, 0.05, 'low', 0.08]))), ...n5.flatMap(([a, z], i) => [['N', a, z, G5, TOP5, 0.05, i === 3 ? 'narrow' : 'blue', 0.08]]), ...e5.map(([a, z], i) => ['E', a, z, G5, TOP5, 0.05, i ? 'blue' : 'narrow', 0.08]), ['N', 7.35, 18.25, 4.48, 5.37, 0.63, 'boss', 0.6], ['inN', 22.4, 24.6, 0.2, 3.6, 0.06, 'tours', 0.3]],
  pictures: kept({ low: [220, 90, (g, w, h) => { ground(g, w, h, '#5b6a78'); for (let k = 0; k < 3; k++) { const x = (k * w) / 3 + 3, f = g.createLinearGradient(x, 0, x + w / 3, h); f.addColorStop(0, '#8fb2d6'), f.addColorStop(1, ['#4f6f92', '#6f93b8', '#5c7b98'][k]), (g.fillStyle = f), g.fillRect(x, 3, w / 3 - 6, h - 6); } }], blue: [100, 560, (g, w, h) => hotelGlass(g, w, h, 3)], narrow: [40, 560, (g, w, h) => hotelGlass(g, w, h, 1)], boss: plate(690, 58, '#e6e3dd', [['BOSS BOUTIQUE ATHENS', 0.54, 'plain', 50, '#a82630']]), tours: [150, 230, (g, w, h) => { ground(g, w, h, '#b9b4a6'), (g.fillStyle = '#1f3f8c'), g.fillRect(0, 0, w * 0.2, h), lines(g, w * 0.3, h * 0.1, w * 0.6, 2, 22, '#b05a4a'), (g.fillStyle = '#7f9a8c'), g.fillRect(w * 0.3, h * 0.36, w * 0.6, h * 0.5); }] }),
  glows: [['inN', 14.5, 2, 4, 2.8, 2.4, 1.7], ['inE', 6, 2, 3.4, 2.6, 2.3, 1.7]],
};
/** Windows of the hotel on all floors of one bay, on its own white wall. */
function hotelGlass(g, w, h, cols) {
  ground(g, w, h, '#e2e2e0'); const t = h / 7, r = dice(cols + 60);
  for (let k = 0; k < 7; k++) { (g.fillStyle = '#5b6a78'), g.fillRect(0, (k + 0.17) * t, w, t * 0.52); for (let c = 0; c < cols; c++) { const x = (c * w) / cols + 2, f = g.createLinearGradient(x, 0, x + w / cols, 0); f.addColorStop(0, r() > 0.5 ? '#6f9ccf' : '#87aed8'), f.addColorStop(1, '#a9c4e0'), (g.fillStyle = f), g.fillRect(x, (k + 0.19) * t, w / cols - 4, t * 0.12), g.fillRect(x, (k + 0.33) * t, w / cols - 4, t * 0.34); } (g.fillStyle = '#c6c8c8'), g.fillRect(0, (k + 0.69) * t, w, t * 0.03); }
}

// The flats behind the trees, on their pillars
const EARTH = 0xb7a593, DARK = 0x94836f, G6 = 4.8, F6 = 3.05, up6 = range(7).map((k) => G6 + k * F6);
const RING6 = [[-30.4, -10.9, 2], [-29.9, -15.5, 0], [-20, -14.7, 1], [-18.4, -10.3, 1], [-19.5, -1.6, 1], [-23.7, -2.7, 1], [-24.1, 0.2, 1], [-32, -1.5, 0]];
const signs = (g, w, h) => { ground(g, w, h, '#d9d5ca'), (g.fillStyle = '#27356e'), g.fillRect(0, 0, w, h * 0.16), says(g, 'ΕΠΙΓΡΑΦΕΣ  ΠΙΝΑΚΙΔΕΣ  ΑΥΤΟΚΟΛΛΗΤΑ', w / 2, h * 0.085, w * 0.94, 'plain', h * 0.11, '#f1efe8'); const r = dice(9); for (let y = 0; y < 6; y++) for (let x = 0; x < 13; x++) { const X = w * (0.03 + x * 0.074), Y = h * (0.21 + y * 0.13); (g.fillStyle = ['#b23a34', '#e6e2d6', '#3a4f9a', '#d9b43c', '#3b3b40', '#4b8a5a'][Math.floor(6 * r())]), r() > 0.5 ? g.fillRect(X, Y, w * 0.055, h * 0.08) : (g.beginPath(), g.arc(X + w * 0.027, Y + h * 0.04, h * 0.042, 0, 7), g.fill()); } };
const trees = {
  name: 'chalkokondyli-kamaterou flats', at: AT, seed: 25675, levels: 8, gf: G6, fh: F6, back: 0, first: 1, style: 0, paint: EARTH, slab: [0.22, 0xb5aa9b], worn: 0.5, flats: { rail: 'bars', iron: 0xb9b6ad, cloth: 0x2f6b52, stripes: false }, ring: RING6,
  frames: { F: { wall: 2 }, E: { wall: 3 }, D: { wall: 4 }, C: { wall: 5 }, S: { wall: 6 } },
  storeys: { 2: [[long(RING6, 2), 'flats', { cloth: false }]], 3: [[4.7, 'flats', { cloth: false }], [long(RING6, 3), 'blind', { tint: EARTH }]], 4: [[long(RING6, 4), 'blind', { tint: DARK, worn: 0.7 }]], 5: [[long(RING6, 5), 'blind', { tint: DARK }]], 6: [[3.9, 'blind'], [long(RING6, 6), 'flats']] },
  plain: ['F', 'E', 'D', 'C', 'S'].map((f) => [f, 0, null, -0.8, G6, 0, 0x4a453f]),
  panes: [...up6.flatMap((y, k) => [['E', 5.9, 7.7, y, y + F6, 0.03, WINDOW, 0, 1, k + 1], ['S', 1.6, 3.4, y, y + F6, 0.03, WINDOW, 0, 1, k + 1]]), ['E', 5, 6.6, 0, 2.6, 0.04, DOOR]],
  boxes: [
    ...[['F', 0], ['F', 4.1], ['E', 0], ['E', 4.2], ['E', 8.1], ['D', 0], ['D', 3.7], ['S', 0], ['S', 3.4], ['S', 7.4]].map(([f, u]) => [f, u, u + 0.62, -0.7, G6 - 0.4, 0, 0.35, 0xb3aba0]), ...[['F', 4.68], ['E', 8.77], ['D', 4.34], ['C', 2.93], ['S', 8.08]].map(([f, l]) => [f, 0, l, G6 - 0.42, G6 - 0.02, 0, 0.4, 0xb5aa9b]),
    ...up6.map((y) => ['D', 0, 4.34, y - 0.12, y + 0.18, 0, 0.1, 0xc4b6a3]), ...[0, 2.1, 4.2].map((u) => ['D', u, u + 0.14, G6, G6 + 7 * F6, 0, 0.1, 0xc4b6a3]), ...up6.map((y) => ['E', 4.75, 8.77, y - 0.1, y + 0.1, 0, 0.08, 0xc9bcaa]),
  ],
  street: [['clear', 'E', 4.4, 2.4, 4, 'tree'], ['mulberry', 'E', 1.4, 2.4, 0.9], ['mulberry', 'E', 5, 2.4, 1], ['mulberry', 'E', 8.2, 2.4, 0.9]],
  boards: [['S', 4.1, 7.3, 0.15, 2.6, 0.06, 'signs', 0.15], ['S', 7.45, 7.98, 1.2, 4.3, 0.37, 'tall', 0.1], ['S', 0.7, 3.3, 0, 3, 0.05, 'shut'], ['E', 0.7, 4.1, 0, 3, 0.05, 'shut'], ['E', 6.7, 8, 0, 3, 0.05, 'inked'], ['F', 0.7, 4, 0, 3, 0.05, 'inked'], ['D', 0.75, 3.6, 0, 3.2, 0.05, 'shut']],
  pictures: kept({ signs: [330, 250, signs], tall: [60, 350, (g, w, h) => { ground(g, w, h, '#c9c2b4'); [...'ΕΠΙΓΡΑΦΕΣ'].forEach((c, k) => says(g, c, w / 2, h * (0.07 + k * 0.107), w * 0.9, 'fat', h * 0.1, k % 3 ? '#b23a30' : '#c9682f')); }], shut: [190, 180, shutter('#6d6962', '#524e48', '#26262b', 12)], inked: [170, 170, shutter('#7a766e', '#5b5751', '#2f7a5a', 27)] }),
  glows: [['S', 5.7, 1.3, 2.8, 2.2, 1.9, 1.3]],
};

// The printer's old house, and the taller one behind it with the wall for posters, a hotel with plants on all its balconies. The map has them as one: the tall one is the house here, the old one is built before its western wall.
const BUTTER = 0xe0cfae, TRIM = 0xe9e2d2, G7 = 3.6, F7 = 2.95, H7 = 8.6, LA = 12.68;
const RING7 = [[-0.3, -28.6, 0], [10.7, -27.2, 1], [8.3, -15.4, 1], [2.7, -15.7, 2]];
const LEAD = 0x8a9096, PIER = 0xb9b2a2, LE = 11.97, DE = 3, CE = 3.3, slabs7 = range(4).map((k) => G7 + (k + 1) * F7), piers7 = [0, 2.8, 5.65, 8.5, 11.3];
const wins7 = [2.4, 4.6, 6.8, 9.05, 11.3];
const traffic = (g, w, h, xs) => xs.forEach(([x, kind]) => { const y = h * 0.5, q = h * 0.36; if (kind === 'way') return void ((g.fillStyle = '#2f63b0'), g.beginPath(), g.arc(w * x, y, q, 0, 7), g.fill(), (g.fillStyle = '#fff'), g.fillRect(w * x - q * 0.6, y - q * 0.12, q * 1.2, q * 0.24)); if (kind === 'no') return void ((g.fillStyle = '#c9302c'), g.beginPath(), g.arc(w * x, y, q, 0, 7), g.fill(), (g.fillStyle = '#fff'), g.fillRect(w * x - q * 0.62, y - q * 0.18, q * 1.24, q * 0.36)); (g.fillStyle = '#c9302c'), g.beginPath(), g.moveTo(w * x, y - q), g.lineTo(w * x + q * 1.05, y + q * 0.85), g.lineTo(w * x - q * 1.05, y + q * 0.85), g.fill(), (g.fillStyle = '#f3efdf'), g.beginPath(), g.moveTo(w * x, y - q * 0.5), g.lineTo(w * x + q * 0.6, y + q * 0.6), g.lineTo(w * x - q * 0.6, y + q * 0.6), g.fill(); });
const crowded = (g, w, h, seed, n) => { const r = dice(seed); for (let k = 0; k < n; k++) { const x = w * r() * 0.86, y = h * r() * 0.88; (g.fillStyle = ['#e9e6dc', '#c23a34', '#2f5fae', '#e2b93a', '#d9dfe2', '#3a3a3e', '#e88a3a'][Math.floor(7 * r())]), g.fillRect(x, y, w * 0.13, h * 0.1), (g.fillStyle = 'rgba(30,30,40,.55)'), g.fillRect(x + 3, y + h * 0.04, w * 0.09, 2); } };
const poster = (g, w, h) => {
  ground(g, w, h, '#b3a68f'); const r = dice(18), P = [[0.03, 0.02, 0.6, 0.16], [0.66, 0.02, 0.31, 0.16], [0.03, 0.3, 0.44, 0.2], [0.5, 0.3, 0.47, 0.2], [0.03, 0.52, 0.94, 0.17], [0.03, 0.71, 0.55, 0.14], [0.61, 0.71, 0.36, 0.14]];
  for (const [x, y, a, b] of P) { (g.fillStyle = '#80715c'), g.fillRect(w * x, h * y, w * a, h * b); for (let k = 0; k < 9; k++) (g.fillStyle = ['rgba(214,200,172,.55)', 'rgba(70,58,44,.5)', 'rgba(160,142,114,.6)'][k % 3]), g.beginPath(), g.ellipse(w * (x + a * (0.1 + 0.8 * r())), h * (y + b * (0.2 + 0.6 * r())), w * a * (0.06 + 0.16 * r()), h * b * (0.08 + 0.16 * r()), 0, 0, 7), g.fill(); (g.strokeStyle = '#b3a68f'), (g.lineWidth = 6), g.strokeRect(w * x, h * y, w * a, h * b); }
  says(g, 'HOTEL', w * 0.6, h * 0.24, w * 0.5, 'slab', h * 0.06, '#d9cdb4'), lines(g, w * 0.1, h * 0.9, w * 0.7, 2, h * 0.035, '#5d5140');
};
const printer = {
  name: 'chalkokondyli-kamaterou printer', at: AT, seed: 10907, levels: 6, gf: G7, fh: F7, back: 0, first: 9, style: 5, paint: 0xcdbfa6, worn: { K: 0.5, E: 0.3 }, ring: RING7,
  frames: { K: { wall: 2 }, E: { wall: 1 }, P: { wall: 3 }, A: { wall: 3, from: [1.28, 7.28], to: [13.93, 6.32] }, B: { wall: 3, from: [13.93, 6.32], to: [13.45, 0] }, inE: { wall: 1, from: [0, -DE], to: [LE, -DE] }, south: { wall: 1, from: [0.05, 0], to: [0.05, -DE] }, north: { wall: 1, from: [LE - 0.05, -DE], to: [LE - 0.05, 0] } },
  storeys: { ...blind(RING7, 2), 1: [[LE, 'blind', { tint: LEAD }]], 3: [[long(RING7, 3), 'blind', { tint: 0xc9c4ba }]] },
  plain: [['K', 0, null, -0.8, G7, 0, 0x8f8778], ['E', 0, null, CE, G7, 0, LEAD], ['inE', 0, null, -0.8, CE, 0, 0x5d5c58], ['south', 0, null, -0.8, CE, 0, PIER], ['north', 0, null, -0.8, CE, 0, PIER], ['P', 0, null, -0.8, G7, 0, 0x9a9182], ['A', 0, null, -0.8, H7, 0.03, BUTTER], ['B', 0, null, -0.8, H7, 0.03, 0xe3d3b0]],
  panes: [...wins7.map((u) => ['A', u - 0.45, u + 0.45, 4.6, 7, 0.09, BIG, OFFICE, 2]), ...piers7.slice(0, 4).map((u) => ['E', u + 0.8, u + 2.7, 4.7, 5.95, 0.04, BIG, OFFICE, 2, 1]), ...slabs7.flatMap((y, k) => [0.9, 3.8, 6.7, 9.5].map((u) => ['E', u, u + 1.6, y + 0.12, y + 2.35, 0.04, BIG, OFFICE, 2, Math.min(5, k + 2)])), ['inE', 6.5, 8.3, 0, 2.6, 0.05, DOOR], ['inE', 9, 11.2, 0.3, 2.6, 0.05, BIG, SMALL, 2]],
  boxes: [
    ['A', 0, LA, -0.8, H7, -6.32, 0, BUTTER], ['A', 0.2, LA - 0.2, H7 + 0.3, H7 + 0.36, -6.2, -0.1, 0xa86a4c], ['A', 1.2, LA - 1, H7, H7 + 1.6, -5.4, -1.3, BUTTER], ['A', 0.9, LA - 0.7, H7 + 1.6, H7 + 1.75, -5.7, -1, 0xa9654a], ['A', 1.5, LA - 1.3, H7 + 1.75, H7 + 2.05, -5.1, -1.6, 0xb5705a], ['A', 2.5, 3.3, H7 + 0.6, H7 + 1.35, -1.3, -1.27, 0x5e6a6c], ['A', 5.6, 6.4, H7 + 0.6, H7 + 1.35, -1.3, -1.27, 0x5e6a6c], ['A', 8.8, 9.6, H7 + 0.6, H7 + 1.35, -1.3, -1.27, 0x5e6a6c],
    // cornices, and the frames of five windows
    ['A', -0.05, LA + 0.12, H7 - 0.35, H7 - 0.05, 0, 0.3, TRIM], ['A', -0.05, LA + 0.2, H7 - 0.05, H7 + 0.12, 0, 0.48, TRIM], ['A', 0, LA, H7 - 0.95, H7 - 0.8, 0, 0.1, TRIM], ['A', 0, LA, 4.05, 4.22, 0, 0.14, TRIM],
    ...wins7.flatMap((u) => [['A', u - 0.75, u - 0.47, 4.3, 7.1, 0, 0.14, TRIM], ['A', u + 0.47, u + 0.75, 4.3, 7.1, 0, 0.14, TRIM], ['A', u - 0.85, u + 0.85, 7.1, 7.4, 0, 0.24, TRIM], ['A', u - 0.8, u + 0.8, 4.22, 4.5, 0, 0.18, TRIM]]), ['A', LA - 0.45, LA, 4.2, H7 - 0.9, 0, 0.1, TRIM], ['A', 0, 0.45, 4.2, H7 - 0.9, 0, 0.1, TRIM],
    ['A', 3.7, 9.9, 4.02, 4.2, 0, 0.95, TRIM], ...[4, 6.6, 9.3].map((u) => ['A', u, u + 0.3, 3.55, 4.02, 0, 0.6, TRIM]),
    ['B', 0, 6.34, 2.75, 3.4, 0.03, 0.16, 0xdedbd0], ['K', 0, 5.6, 3.55, 3.72, 0, 0.12, 0xb8ab94], ['K', 0, 5.6, G7 + 5 * F7 - 0.1, G7 + 5 * F7 + 0.2, -0.3, 0.3, 0xb8a183], ['K', 0.3, 3.1, 2.75, 3.5, 0, 0.2, 0xb52a2c],
    ...piers7.map((u) => ['E', u, u + 0.65, -0.7, CE, -0.65, -0.02, PIER]), ...piers7.map((u) => ['E', u, u + 0.65, 4.5, 6.4, 0, 0.12, PIER]), ['E', 0, LE, CE, 4.45, 0, 0.16, LEAD],
    ...slabs7.map((y) => ['E', 0, LE, y - 0.2, y + 0.05, 0, 1.3, LEAD]), ['E', 0, LE, G7 + 5 * F7 - 0.1, G7 + 5 * F7 + 0.18, -0.2, 1.3, LEAD], ...slabs7.map((y) => ['E', 0.05, LE - 0.05, y + 0.05, y + 0.3, 1, 1.28, 0x6c6f70]),
    ...coolers([['E', 1.2, 3.75], ['E', 3.7, 3.75], ['E', 8.9, 3.75], ['E', 10.2, 3.75]]).map((c) => [...c.slice(0, 5), 0.17, 0.5, c[7]]), ['E', 7.7, 7.85, 7.2, 11, 1.36, 2.2, 0xcfc8b8],
    ...[[8.6, 11.2]].map(([a, z]) => ['E', a, z, -0.6, 0.4, 0.1, 0.6, 0x5f6466]),
  ],
  rails: [['A', 3.75, 9.85, 4.2, 0.9, 0.9, 'ornate', 0x35322f], ...slabs7.map((y) => ['E', 0.05, LE - 0.05, y + 0.05, 0.95, 1.26, 'bars', 0x55595b])],
  hedges: [['E', 8.7, 11.1, 0.35, 0.95]],
  floors: [['E', [[0, 0], [LE, 0], [LE, -DE], [0, -DE]], CE, false, 0x85888a]],
  street: [['clear', 'K', 0.2, 6.7, 2.4], ['clear', 'K', -2.9, 9, 2.5, 'tree'], ['clear', 'K', 6, 7.1, 1.5, 'tree'], ['kiosk', 'K', 0.2, 6.7, 3], ['clear', 'K', 4.6, 3.4, 1.2, 'tree'], ['mulberry', 'K', 4.8, 3.6, 0.9], ...[1.5, 4.5, 7.5, 10.5].map((u) => ['bollard', 'E', u, 2.4])],
  boards: [
    ...slabs7.map((y) => ['E', 0.1, LE - 0.1, y - 0.15, y + 0.95, 1.31, 'green']), ['E', 3.6, 8.4, 3.45, 4.35, 0.19, 'liberty', 0.1], ['inE', 0.7, 2.8, 0, 2.6, 0.05, 'shut'], ['inE', 3.5, 6, 0, 2.6, 0.05, 'shut'], ['inE', 3.5, 6, 2.65, 3.15, 0.08, 'glowing', 0.35],
    ['K', 0.15, 5.45, G7 + 0.35, G7 + 5 * F7 - 0.4, 0.05, 'poster'], ['K', 0.32, 3.08, 2.78, 3.48, 0.23, 'safe', 0.35], ['K', 0.5, 2.9, 0, 2.65, 0.05, 'shut'], ['K', 3.3, 5.4, 0, 2.8, 0.05, 'dim'],
    ['B', 0.03, 6.3, 2.77, 3.38, 0.19, 'plates', 0.25], ['B', 0.1, 1.5, 0, 2.7, 0.06, 'panel', 0.15], ['B', 1.6, 2.9, 0, 2.65, 0.06, 'dim'], ['B', 3, 6.2, 0, 2.65, 0.08, 'panels', 0.15], ['B', 0.02, 6.32, 3.42, H7 - 0.02, 0.06, 'faded'],
    ['A', 8.5, 12.5, 2.95, 4, 0.16, 'icons', 0.2], ['A', 8.5, 12.5, 2.42, 2.93, 0.18, 'words', 0.3], ['A', 8.7, 11.4, 0, 2.38, 0.06, 'wine'], ['A', 11.5, 12.6, 0, 2.38, 0.06, 'panel', 0.15], ['A', 4.4, 8.3, 0, 3.4, 0.06, 'stand', 0.2], ['A', 0.1, 4.2, 2.6, 3.4, 0.16, 'yellow', 0.35], ['A', 0.2, 4.1, 0, 2.55, 0.06, 'dim'],
  ],
  pictures: kept({
    // the pots hide the railing, so the picture is foliage from edge to edge with the grey of the rail between
    green: [420, 40, (g, w, h) => { const r = dice(61); ground(g, w, h, '#4a5052'); for (let k = 0; k < 420; k++) (g.fillStyle = ['#2f5a2c', '#41752f', '#5b8f3d', '#254a27'][Math.floor(4 * r())]), g.beginPath(), g.ellipse(w * r(), h * (0.05 + 0.85 * r() * r()), 5 + 4 * r(), 3 + 3 * r(), 3 * r(), 0, 7), g.fill(); }],
    liberty: [330, 62, (g, w, h) => { ground(g, w, h, '#8a9096'), says(g, 'LIBERTY', w * 0.45, h * 0.34, w * 0.7, 'slab', h * 0.5, '#3a3630'), says(g, 'HOTEL', w * 0.68, h * 0.8, w * 0.4, 'slab', h * 0.32, '#3a3630'); }],
    glowing: [200, 40, (g, w, h) => { ground(g, w, h, '#1d1717'), lines(g, 10, 9, w - 20, 2, 14, '#d23a34'); }],
    poster: [300, 600, poster], safe: [250, 64, (g, w, h) => { ground(g, w, h, '#b52a2c'), (g.strokeStyle = '#e9e4dc'), (g.lineWidth = 5), g.beginPath(), g.arc(w * 0.1, h * 0.42, 11, 0, 7), g.moveTo(w * 0.15, h * 0.42), g.lineTo(w * 0.3, h * 0.42), g.stroke(), says(g, 'Billy Safe', w * 0.64, h * 0.42, w * 0.6, 'plain', 32, '#f4f1ea'), lines(g, w * 0.36, h * 0.78, w * 0.56, 1, 16, '#eddcd6'); }],
    shut: [180, 200, shutter('#4a4844', '#33312e', '#b5713a', 44)], dim: [60, 60, (g, w, h) => { ground(g, w, h, '#24262a'), (g.fillStyle = '#4d5459'), g.fillRect(4, 4, w * 0.42, h - 8), g.fillRect(w * 0.52, 4, w * 0.42, h - 8); }],
    plates: [600, 60, (g, w, h) => { ground(g, w, h, '#dcdacf'), traffic(g, w, h, [[0.05, 'no'], [0.14, 'tri'], [0.23, 'way'], [0.77, 'way'], [0.86, 'no'], [0.95, 'tri']]), says(g, 'ΠΙΝΑΚΙΔΕΣ', w * 0.5, h * 0.54, w * 0.4, 'plain', 44, '#d6a821'); }],
    panel: [120, 230, (g, w, h) => { ground(g, w, h, '#e4e2da'), says(g, 'ΤΥΠΟΓΡΑΦΕΙΟ', w / 2, h * 0.06, w * 0.94, 'plain', 17, '#26272c'), g.save(), g.translate(0, h * 0.13), crowded(g, w, h * 0.85, 4, 34), g.restore(); }],
    panels: [290, 240, (g, w, h) => { ground(g, w, h, '#d9d6cc'), (g.fillStyle = '#e07b2e'), g.fillRect(0, 0, w * 0.62, h * 0.13), says(g, 'ΠΙΝΑΚΙΔΕΣ', w * 0.31, h * 0.07, w * 0.5, 'plain', 24, '#fff'), g.save(), g.translate(0, h * 0.15), crowded(g, w, h * 0.84, 22, 70), g.restore(); }],
    faded: [380, 310, (g, w, h) => { ground(g, w, h, '#dfc3a0'); const r = dice(8); for (let k = 0; k < 14; k++) (g.fillStyle = 'rgba(150,120,90,.07)'), g.fillRect(w * r(), 0, 10 + 40 * r(), h * (0.2 + 0.7 * r())); scribble(g, w * 0.12, h * 0.86, h * 0.24, '#a9c79a', 6), scribble(g, w * 0.4, h * 0.86, h * 0.24, '#a9c79a', 13), scribble(g, w * 0.76, h * 0.88, h * 0.13, '#b5323c', 3); }],
    icons: [380, 100, (g, w, h) => { ground(g, w, h, '#cfd2cf'), crowded(g, w, h, 51, 44), traffic(g, w, h * 0.6, [[0.42, 'no'], [0.52, 'tri'], [0.62, 'way']]); }], words: plate(380, 48, '#e2e0d8', [['ΤΥΠΟΓΡΑΦΕΙΟ ΣΦΡΑΓΙΔΟΠΟΙΕΙΟ', 0.54, 'plain', 28, '#1f2126']]), wine: [170, 150, shutter('#6b3236', '#4f2327')],
    stand: [230, 200, (g, w, h) => { ground(g, w, h, '#6d665e'), crowded(g, w, h, 71, 80); }], yellow: [330, 64, (g, w, h) => { ground(g, w, h, '#9e2a26'), lines(g, w * 0.06, h * 0.26, w * 0.88, 2, h * 0.34, '#e8c33c'); }],
  }, undefined, { poster: 0.6 }),
  glows: [['B', 3, 1.4, 3.2, 2.5, 2.2, 1.6], ['A', 10.5, 1.4, 3, 2.4, 2.1, 1.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_22': { 10917: tower, 10916: brown, 10920: portokali, 10921: mirror, 7959: boss, 25675: trees, 10907: printer } };
