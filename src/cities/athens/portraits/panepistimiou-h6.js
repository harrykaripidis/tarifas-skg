// The long stone row on Πανεπιστημίου with the two great arches and the kaktos bookshop. Mapillary 268130632105414, 731627858025350, 1746383069087172, 684442596170514, 400087981968579 (2 April 2022), 681703929817218 (9 April 2022).
// The poses of the photographs put the front 2.5 m too far left and 8 % too large against the map (the cornice too comes out at 24.7 m, not 22.7), so all measures are shifted and scaled by that.
import { BIG, CAFE, OFFICE, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-284, -775];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const STONE = 0xe0dacd, BAND = 0xd3cbbb, IRON = 0x34322f, DARK = 0x201e1f;

/** Graffiti nobody can read: fat loops with an edge. */
const scrawl = (g, w, h, n, seed, cols, big = 0.3) => {
  const r = dice(seed); g.lineCap = 'round', g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    const x = w * (0.04 + 0.86 * r()), y = h * (0.25 + 0.6 * r()), s = h * big * (0.5 + 0.7 * r());
    g.beginPath(), g.moveTo(x, y); for (let i = 0; i < 4; i++) g.bezierCurveTo(x + s * (r() - 0.3), y - s * r(), x + s * r(), y + s * (r() - 0.4), x + s * (0.3 + 0.3 * i) * r(), y + s * (r() - 0.5));
    (g.strokeStyle = cols[k % cols.length]), (g.lineWidth = Math.max(2, h * 0.018)), g.stroke();
  }
};
const soot = (g, w, h, seed, n = 40) => { const r = dice(seed); for (let k = 0; k < n; k++) (g.fillStyle = `rgba(60,52,44,${0.03 + 0.06 * r()})`), g.fillRect(w * r(), h * r() * 0.7, 3 + 12 * r(), h * (0.1 + 0.3 * r())); };

function shutter(g, w, h) {
  ground(g, w, h, '#5b5852');
  for (const x of [0.05, 0.52]) { (g.fillStyle = '#7d7a73'), g.fillRect(w * x, h * 0.03, w * 0.43, h * 0.95); (g.fillStyle = '#4a4742'); for (let y = h * 0.06; y < h * 0.95; y += 6) if (Math.abs(y - h * 0.5) > 6) g.fillRect(w * (x + 0.05), y, w * 0.33, 3); }
}
/** The pavilion with its rusticated arch; inside: what fills the arch, drawn in metres. */
const arch = (wide, high, half, top, seed, inside) => (g, w, h) => {
  const m = w / wide, Y = (y) => h - y * m, c = w / 2, spring = top - half; ground(g, w, h, '#cdc8bc');
  (g.strokeStyle = 'rgba(80,74,66,.55)'), (g.lineWidth = 2);
  for (let k = 0, y = 0.5; y < high; y += 0.5, k++) { g.beginPath(), g.moveTo(0, Y(y)), g.lineTo(w, Y(y)), g.stroke(); for (let x = (k % 2) * 0.55; x < wide; x += 1.1) g.beginPath(), g.moveTo(x * m, Y(y)), g.lineTo(x * m, Y(y - 0.5)), g.stroke(); }
  g.fillStyle = '#d9d4c8', g.beginPath(), g.moveTo(c - (half + 0.6) * m, h), g.lineTo(c - (half + 0.6) * m, Y(spring)), g.arc(c, Y(spring), (half + 0.6) * m, Math.PI, 0), g.lineTo(c + (half + 0.6) * m, h), g.fill();
  for (let k = 0; k <= 10; k++) { const a = Math.PI * (1 + k / 10); g.beginPath(), g.moveTo(c + Math.cos(a) * half * m, Y(spring) + Math.sin(a) * half * m), g.lineTo(c + Math.cos(a) * (half + 0.6) * m, Y(spring) + Math.sin(a) * (half + 0.6) * m), g.stroke(); }
  soot(g, w, h, seed);
  g.save(), g.beginPath(), g.moveTo(c - half * m, h), g.lineTo(c - half * m, Y(spring)), g.arc(c, Y(spring), half * m, Math.PI, 0), g.lineTo(c + half * m, h), g.clip();
  (g.fillStyle = '#22252a'), g.fillRect(0, 0, w, h), inside(g, m, c, Y, half, spring), g.restore();
};
const fan = (g, m, c, Y, half, from, top) => { (g.strokeStyle = '#5d5850'), (g.lineWidth = 4); for (let k = -2; k <= 2; k++) g.beginPath(), g.moveTo(c + (k * half * m) / 2.5, Y(from)), g.lineTo(c + (k * half * m) / 2.5, Y(top)), g.stroke(); (g.fillStyle = 'rgba(170,185,195,.16)'), g.fillRect(c - half * m, Y(top), half * m * 0.9, (top - from) * m); };
const cinema = arch(6.7, 7.9, 1.4, 6.1, 5, (g, m, c, Y, half) => {
  fan(g, m, c, Y, half, 3.6, 6.1), (g.strokeStyle = '#a9a79f'), (g.lineWidth = 4), g.beginPath(), g.arc(c + 0.35 * m, Y(4.4), 0.33 * m, 0, 7), g.stroke();
  (g.fillStyle = '#6e4a35'), g.fillRect(c - half * m, Y(3.55), 2 * half * m, 1.05 * m); const r = dice(8); for (let k = 0; k < 9; k++) (g.fillStyle = ['#e9dfd0', '#a63a2c', '#2f2523'][k % 3]), g.fillRect(c + (-1.3 + 0.28 * k) * m, Y(3.4 - 0.5 * r()), 0.22 * m, 0.3 * m);
  (g.fillStyle = '#3c4640'), g.fillRect(c - 1.2 * m, Y(2.4), 2.4 * m, 2.4 * m), (g.fillStyle = '#16191a'); for (const x of [-1.1, -0.33, 0.44]) g.fillRect(c + x * m, Y(2.25), 0.66 * m, 2.2 * m);
  for (const x of [-1.35, 1.0]) (g.fillStyle = '#3f6b35'), g.beginPath(), g.ellipse(c + (x + 0.17) * m, Y(0.7), 0.22 * m, 0.6 * m, 0, 0, 7), g.fill();
});
const second = arch(6.8, 7.9, 1.65, 6.1, 9, (g, m, c, Y, half) => fan(g, m, c, Y, half, 3.9, 6.1));
const pier = (g, w, h) => { ground(g, w, h, '#8a2a22'), says(g, 'IDEAL', w / 2, h * 0.54, w * 0.86, 'plain', h * 0.6, '#e5c778'); };

function espresso(g, w, h) { // a lamp post hides part of the name in every photograph, so its line stays strokes
  ground(g, w, h, '#1b1a1b'); (g.fillStyle = '#86837d'); for (const x of [0.02, 0.07, 0.12, 0.17, 0.8, 0.85, 0.9, 0.95]) g.fillRect(w * x, 0, w * 0.022, h * 0.55);
  (g.strokeStyle = '#f0eeea'), (g.lineWidth = h * 0.075); for (let k = 0; k < 5; k++) { const x = w * (0.27 + 0.1 * k); g.beginPath(), g.moveTo(x, h * 0.13), g.lineTo(x, h * 0.42), k % 2 ? g.lineTo(x + w * 0.05, h * 0.42) : g.moveTo(x - w * 0.015, h * 0.24), g.lineTo(x + w * 0.05, h * 0.24), g.stroke(); }
  says(g, 'espresso bar', w / 2, h * 0.76, w * 0.7, 'plain', h * 0.3, '#f0eeea', 400);
}
function cafe(g, w, h) {
  ground(g, w, h, '#191819'); (g.fillStyle = '#2f2b28'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.03 + 0.245 * k), h * 0.12, w * 0.21, h * 0.72);
  (g.fillStyle = 'rgba(240,190,120,.22)'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.05 + 0.245 * k), h * 0.3, w * 0.17, h * 0.05);
  (g.fillStyle = '#d2622a'), g.beginPath(), g.arc(w * 0.52, h * 0.3, h * 0.09, 0, 7), g.fill(), (g.fillStyle = '#8e6b46'), g.fillRect(0, h * 0.84, w * 0.2, h * 0.16);
}
const kakto = (g, w, h) => { ground(g, w, h, '#efeeea'), (g.strokeStyle = '#1c1c1c'), (g.lineWidth = 5), g.strokeRect(3, 3, w - 6, h - 6), says(g, 'KAKTOS', w / 2, h * 0.54, w * 0.86, 'slab', h * 0.66, '#1c1c1c'); };
const roller = (col, dark, seed, inks) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 2.5); scrawl(g, w, h, 9, seed, inks); };
const lattice = (g, w, h) => {
  ground(g, w, h, '#1b1b1c'); (g.strokeStyle = '#6d6b66'), (g.lineWidth = 2.5), g.beginPath();
  for (let x = -h; x < w; x += 17) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(), (g.lineWidth = 9), g.strokeRect(4, 4, w - 8, h - 8), g.beginPath(), g.moveTo(w / 2, 0), g.lineTo(w / 2, h), g.moveTo(0, h * 0.24), g.lineTo(w, h * 0.24), g.stroke();
};
function posters(g, w, h) {
  ground(g, w, h, '#23211f'); const r = dice(21);
  for (let k = 0; k < 18; k++) { const x = w * (0.03 + 0.105 * (k % 9)), y = h * (k < 9 ? 0.1 : 0.42); (g.fillStyle = ['#d9d2c4', '#a8322a', '#33302f', '#c98f3a', '#6d7f88'][Math.floor(5 * r())]), g.fillRect(x, y, w * 0.09, h * 0.27), (g.fillStyle = 'rgba(20,20,20,.5)'), g.fillRect(x + 4, y + h * 0.18, w * 0.06, 4); }
  (g.fillStyle = '#5c574f'), g.fillRect(w * 0.62, 0, 6, h), g.fillRect(0, h * 0.8, w, 5);
}
function ora(g, w, h) {
  ground(g, w, h, '#8c4e48'); (g.fillStyle = '#c9c2b8'), g.fillRect(0, 0, w * 0.76, h * 0.12), (g.fillStyle = 'rgba(255,255,255,.12)'), g.fillRect(w * 0.1, h * 0.12, w * 0.2, h * 0.88);
  scrawl(g, w * 0.74, h, 6, 31, ['#c0392f', '#d8cfc6'], 0.22), (g.fillStyle = '#2a2726'), g.fillRect(w * 0.76, 0, 6, h), (g.fillStyle = '#eae7e1'), g.fillRect(w * 0.79, 0, w * 0.21, h);
  for (let k = 0; k < 8; k++) (g.fillStyle = k < 2 ? '#b8433a' : '#5a4a42'), g.beginPath(), g.ellipse(w * (0.845 + 0.09 * (k % 2)), h * (0.14 + 0.22 * (k >> 1)), w * 0.028, h * 0.065, 0, 0, 7), g.fill();
}
const oraSign = (g, w, h) => { ground(g, w, h, '#1d1a19'), says(g, 'ORA CENTER', w / 2, h * 0.54, w * 0.7, 'slab', h * 0.6, '#8d5a33'); };
const kaktos = (size) => (g, w, h) => { ground(g, w, h, '#1a1b1f'), says(g, 'kaktos bookshop', w / 2, h * 0.5, w * 0.75, 'slab', h * size, '#f1efe9'); };
const frame = (g, w, h) => { ground(g, w, h, '#17422f'), (g.strokeStyle = '#e6e6e0'), (g.lineWidth = 4), g.strokeRect(w * 0.3, h * 0.16, w * 0.4, h * 0.66); };
function books(g, w, h) {
  ground(g, w, h, '#1c1e20'); const r = dice(12); (g.fillStyle = '#e2dfd2'), g.fillRect(0, h * 0.04, w, h * 0.04);
  for (let k = 0; k < 70; k++) { const x = r(); if (x > 0.42 && x < 0.58) continue; (g.fillStyle = ['#e9e4d8', '#b23a30', '#3b6b8c', '#d8b04a', '#4c7a57', '#efeee9'][k % 6]), g.fillRect(w * x, h * (0.2 + 0.17 * Math.floor(4 * r())), 15, 22); }
  (g.fillStyle = '#8f9593'); for (const x of [0, 0.2, 0.41, 0.5, 0.585, 0.79, 0.988]) g.fillRect(w * x, 0, 6, h);
}
/** The boarded side front: fat letters nobody can read, pale with a black edge, two rows of them. */
function metal(g, w, h) {
  ground(g, w, h, '#2f2927'); (g.fillStyle = '#211d1c'); for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 3, 0, 6, h); g.fillRect(0, h * 0.68, w, 7);
  const r = dice(44); g.lineJoin = 'round';
  for (const [y, tall, from, to] of [[0.3, 0.17, 0.12, 0.92], [0.62, 0.15, 0.02, 0.8], [0.87, 0.11, 0.1, 0.96]]) for (let x = from; x < to; x += 0.05 + 0.07 * r()) {
    const a = w * x, b = h * (y + 0.04 * (r() - 0.5)), s = h * tall * (0.7 + 0.6 * r()); g.beginPath(), g.moveTo(a - s * 0.5, b + s * 0.8);
    g.bezierCurveTo(a - s * (0.9 + 0.4 * r()), b, a - s * 0.5, b - s * (1 + 0.3 * r()), a, b - s * 0.8), g.bezierCurveTo(a + s * 0.8, b - s, a + s * (0.5 + 0.5 * r()), b, a + s * 0.5, b + s * 0.2), g.bezierCurveTo(a + s, b + s * 0.6, a + s * 0.3, b + s * 1.1, a - s * 0.5, b + s * 0.8);
    (g.fillStyle = x < 0.35 && y < 0.4 ? '#43222a' : ['#4d4643', '#3a3432', '#59514d'][Math.floor(3 * r())]), g.fill(), (g.strokeStyle = '#191516'), (g.lineWidth = 4), g.stroke(), g.beginPath(), g.moveTo(a - s * 0.3 * r(), b - s * 0.4), g.lineTo(a + s * 0.3 * r(), b + s * 0.3 * r()), g.stroke();
  }
}
function dark(g, w, h) {
  ground(g, w, h, '#151212'); (g.fillStyle = '#242020'); for (const x of [0.05, 0.4, 0.72]) g.fillRect(w * x, h * 0.05, w * 0.17, h * 0.72);
  scrawl(g, w, h, 13, 63, ['#4f4b48', '#5a5652', '#541a17', '#5c541f'], 0.16);
}
function pasted(g, w, h) {
  ground(g, w, h, '#33271d'); (g.fillStyle = '#403b34'), g.fillRect(w * 0.05, 0, w * 0.9, h * 0.22), (g.fillStyle = '#1d1a19'), g.fillRect(w * 0.08, h * 0.27, w * 0.38, h * 0.7), g.fillRect(w * 0.54, h * 0.27, w * 0.38, h * 0.7);
  for (let k = 0; k < 8; k++) (g.fillStyle = ['#561c1b', '#5d5850', '#3f1717'][k % 3]), g.fillRect(w * (0.11 + 0.17 * (k % 2)), h * (0.32 + 0.15 * (k >> 1)), w * 0.15, h * 0.13);
  scrawl(g, w, h, 3, 71, ['#7d6b1f'], 0.13);
}

// One row: [middle, balcony]; the two doors of a pair share theirs.
const PLAIN = [2.1, 4.1, 6.7, 12.8, 19.1, 29, 38.2, 47.5, 58.8, 67.3], DOORS = [9.6, 15.9, 32.6, 34.6, 42, 44, 62, 64.4];
const BALCONIES = [[8.3, 10.9], [14.6, 17.2], [31.2, 36], [40.6, 45.4], [60.6, 65.8]];
const AXES = [...PLAIN, ...DOORS, 23.85, 53.4];
const SIDE = [1.7, 4.9, 8.2, 11.9, 15.3, 20.8, 25.7, 29];
const ROWS = [[9.0, 11.9, 8.35, 1], [14.3, 16.9, 13.55, 2], [18.7, 20.7, 17.95, 3]];
const glassy = (k, row) => (k * 5 + row * 3) % 7 === 0;
const upper = (f, axes, doors) => axes.flatMap((u, k) => ROWS.map(([a, b, floor, s], row) => ({ f, u, k, a: doors.includes(u) ? floor + 0.05 : a, b, s, row })));
const ALL = [...upper('S', AXES, DOORS), ...upper('T', SIDE, [20.8])];
const MEZZ = [6.7, 9.6, 15.9, 19.1, 29, 32.6, 34.6, 42, 44, 47.5, 58.8, 62, 64.4, 67.3];

const row = {
  name: 'panepistimiou-h6 row', at: AT, seed: 386, levels: 4, gf: 8.2, fh: 4.5, back: 0, first: 1, paint: STONE, slab: [0.2, BAND], worn: { S: 0.4, T: 0.75 },
  ring: [[-23.0, -23.5, 2], [-21.1, -20.7, 2], [-19.5, -21.8, 2], [-21.4, -24.5, 0], [-14.4, -29.2, 0], [-8.0, -19.8, 2], [-14.8, -15.2, 2], [-3.1, 2.1, 2], [-0.5, 0.4, 2], [3.2, 5.9, 2], [0.7, 7.6, 2], [10.8, 22.6, 2], [16.7, 18.7, 2], [13.4, 13.8, 2], [14.8, 12.9, 2], [11.3, 7.8, 2], [19.6, 2.3, 0], [32.8, 21.8, 1], [5.6, 40.0, 1], [-32.8, -16.9, 0]],
  frames: { T: { wall: 17 }, S: { wall: 18 } },
  storeys: { 17: [[32.68, 'blind']], 18: [[68.59, 'blind']] },
  plain: [['S', 0, 5.4, -1.8, 3.7, 0, 0x2b2a2a], ['S', 0, 5.4, 3.7, 8.2, 0, STONE, 0.5], ['S', 5.4, null, -1.8, 8.2, 0, STONE, 0.5], ['T', 0, null, -0.8, 8.2, 0, 0x85786a, 0.8]],
  panes: [
    ...ALL.filter((p) => glassy(p.k, p.row)).map((p) => [p.f, p.u - 0.62, p.u + 0.62, p.a, p.b, 0.04, WINDOW, OFFICE, 1, p.s]),
    ...MEZZ.map((u) => ['S', u - 0.75, u + 0.75, 3.95, 6.75, 0.04, BIG, OFFICE, 1, 0]), ['S', 0.9, 2.5, 4, 6.8, 0.04, BIG, OFFICE, 1, 0], ['S', 3.5, 5, 4, 6.8, 0.04, BIG, OFFICE, 1, 0], ['S', 12, 13.2, 5.2, 6.6, 0.04, WINDOW, OFFICE, 1, 0], ['S', 37.2, 38.6, 5.1, 6.5, 0.04, WINDOW, OFFICE, 1, 0],
    ['S', 1.2, 2.6, -1.2, 2.5, 0.05, BIG, CAFE], ['S', 3, 5.1, -0.3, 2.5, 0.05, BIG, CAFE], ['S', 15, 17, -0.9, 2.5, 0.05, BIG, SMALL],
  ],
  boxes: [
    ...['S', 'T'].flatMap((f) => { const z = f === 'S' ? 68.59 : 32.68, d = f === 'S' ? 0 : 0.01; return [[f, 0, z, 7.95 + d, 8.3 - d, 0, 0.22, BAND], [f, 0, z, 13.25 + d, 13.5 - d, 0, 0.14, BAND], [f, 0, z, 17.55 + d, 17.85 - d, 0, 0.2, BAND], [f, 0, z, 21.25 + d, 21.55 - d, 0, 0.35, BAND], [f, 0, z, 21.55 + d, 21.95 - d, 0, 0.75, 0xc9c1b1]]; }),
    ...[[20.5, 27.2], [50, 56.8]].flatMap(([a, z]) => [['S', a, z, 8.32, 21.24, 0, 0.12, STONE], ['S', a - 0.1, z + 0.1, 21.95, 22.7, -0.6, 0.8, BAND]]),
    ...ALL.map((p) => [p.f, p.u - 0.9, p.u + 0.9, p.b + 0.1, p.b + (p.row ? 0.25 : 0.42), 0, p.row ? 0.2 : 0.32, BAND]),
    ...ALL.filter((p) => p.a > p.s * 4.5 + 4.2 && ![...DOORS, 20.8].includes(p.u)).map((p) => [p.f, p.u - 0.85, p.u + 0.85, p.a - 0.22, p.a - 0.04, 0, 0.22, BAND]),
    ...BALCONIES.flatMap(([a, z]) => ROWS.map((r) => ['S', a, z, r[2] - 0.2, r[2], 0, 1, BAND])), ['S', 51.2, 55.6, 8.3, 8.5, 0, 1.05, BAND], ...ROWS.slice(0, 2).map((r) => ['T', 19.2, 22.4, r[2] - 0.2, r[2], 0, 1, BAND]),
    ...[[11.4, 13.7, 4.5], [36.3, 39.3, 4.6]].flatMap(([a, z, y]) => [['S', a, a + 0.5, -0.8, y, 0, 0.3, STONE], ['S', z - 0.5, z, -0.8, y, 0, 0.3, STONE], ['S', a - 0.12, z + 0.12, y, y + 0.4, 0, 0.5, BAND]]),
    ['S', 39.9, 49.5, 3.6, 3.8, 0, 0.5, DARK], ['S', 26.9, 30.9, 3.55, 3.7, 0, 1.3, DARK], ['S', 17.4, 20.4, 3.4, 3.52, 0, 1.1, 0xd9d4c8],
    ['S', 51.5, 57, -0.4, 2.35, 0, 2.6, 0x2b2526], ['S', 51.4, 56.6, 3.3, 4.1, 0, 1.3, 0x241f20], ['S', 2.65, 3.35, 4.3, 5, 0, 0.35, 0xd6d5d0], ['S', 2.65, 3.35, 5.4, 6.1, 0, 0.35, 0xd6d5d0], ['S', 56.95, 57.75, 4.5, 5.1, 0, 0.35, 0xb9b8b3],
    ['S', 12.3, 16, -1.8, 1.5, 3.6, 5.9, 0xe0b021], ['S', 11.9, 16.4, 1.5, 1.8, 3.2, 6.3, 0xe9e5da], ['S', 12.4, 15.9, 1.8, 2.75, 3.7, 5.1, 0xd8d3c6],
    ['T', 1.4, 1.9, -0.8, 4.2, 0, 0.3, 0x7d7061], ['T', 3.8, 4.3, -0.8, 4.2, 0, 0.3, 0x7d7061], ['T', 1.3, 4.4, 4.2, 4.6, 0, 0.5, 0x7d7061], ['T', 15.7, 16.5, -0.8, 4.5, 0, 0.3, 0x7d7061], ['T', 18.5, 19, -0.8, 4.5, 0, 0.3, 0x7d7061],
    ['T', 28.5, 29, -0.8, 4.6, 0, 0.3, 0x7d7061], ['T', 30.9, 31.4, -0.8, 4.6, 0, 0.3, 0x7d7061], ['T', 28.4, 31.5, 4.6, 5, 0, 0.5, 0x7d7061],
  ],
  rails: [...BALCONIES.flatMap(([a, z]) => ROWS.map((r) => ['S', a + 0.03, z - 0.03, r[2], 1, 0.96, 'ornate', IRON])), ['S', 51.25, 55.55, 8.5, 1, 1, 'ornate', IRON], ...ROWS.slice(0, 2).map((r) => ['T', 19.23, 22.37, r[2], 1, 0.96, 'ornate', IRON]), ['T', 19.3, 25, 0, 1, 1.2, 'bars', IRON]],
  cloths: [['S', 0.1, 5.3, 3.65, 1.3, 0.95, 0x1b1a1b], ['S', 5.6, 11.3, 3.6, 2.6, 1.15, 0xb9a88f], ['S', 14.2, 17.2, 3.4, 1.5, 0.8, 0x6b5442], ['S', 40, 49.4, 3.6, 1.4, 0.8, 0x1a1b1f], ['S', 49.8, 58.7, 3.4, 3.6, 1.1, 0x241f20], ['S', 59.2, 67.8, 3.3, 1.2, 0.45, 0xb5ab99], ['T', 5.4, 28.2, 5.3, 1.3, 0.6, 0x6a5a4a]],
  boards: [
    ['S', 11.9, 16.4, 1.8, 2.8, 6.3, 'tent2', 0, 1.2], ['S', 12.3, 13.9, -1.6, 1.4, 5.92, 'flap'],
    ...ALL.filter((p) => !glassy(p.k, p.row)).map((p) => [p.f, p.u - 0.62, p.u + 0.62, p.a, p.b, [23.85, 53.4].includes(p.u) && p.f === 'S' ? 0.17 : 0.05, 'shutter']),
    ['S', 20.5, 27.2, 0, 7.9, 0.12, 'cinema'], ['S', 50, 56.8, 0, 7.9, 0.12, 'second'], ['S', 21, 22, 2.75, 3.1, 0.16, 'pier'], ['S', 25.7, 26.7, 2.75, 3.1, 0.16, 'pier'],
    ['S', 0.1, 5.3, 2.72, 3.6, 0, 'espresso', 0, 'cloth'], ['S', 5.6, 11.3, -1.2, 3.3, 0.06, 'cafe', 0.1], ['S', 11.5, 13.6, 3.0, 3.6, 0.36, 'kakto', 0.2], ['S', 11.9, 13.2, -1, 3, 0.06, 'lattice'],
    ['S', 17.4, 20.4, -0.9, 2.7, 0.06, 'shut'], ['S', 27.3, 30.6, -0.7, 2.2, 0.06, 'posters', 0.15], ['S', 27.3, 30.6, 2.2, 3.5, 0.1, 'ochre'], ['S', 30.9, 36, -0.6, 2.7, 0.06, 'ora'], ['S', 30.9, 36, 2.75, 3.6, 0.3, 'oraSign'],
    ['S', 36.8, 38.8, -0.5, 4.6, 0.06, 'lattice'], ['S', 39.4, 40.3, -0.5, 3.2, 0.1, 'frame'], ['S', 49, 49.95, -0.5, 3.2, 0.1, 'frame'], ['S', 40.3, 49, -0.5, 2.75, 0.06, 'books', 0.4],
    ['S', 40, 49.4, 2.85, 3.55, 0, 'kaktos', 0.25, 'cloth'], ['S', 40, 49.4, 2.25, 2.78, 1.42, 'valance', 0.25], ['S', 51.6, 56.9, 0, 2.3, 2.62, 'tent'], ['S', 59.6, 63, 0, 2.8, 0.06, 'shut'], ['S', 64, 67.6, 0, 2.8, 0.06, 'shut'],
    ['T', 6, 15.2, 0, 4.6, 0.06, 'metal'], ['T', 16.5, 18.5, 0, 4.4, 0.06, 'pasted'], ['T', 19.1, 28.4, 0, 4.5, 0.06, 'dark'], ['T', 1.9, 3.8, 0, 4.1, 0.06, 'lattice'], ['T', 29, 30.9, 0, 4.5, 0.06, 'pasted'],
  ],
  pictures: {
    tent2: [340, 76, (g, w, h) => { ground(g, w, h, '#dedacf'), scrawl(g, w, h, 3, 15, ['#3a3838'], 0.6); }], flap: [100, 180, (g, w, h) => { ground(g, w, h, '#e3dfd4'), scrawl(g, w, h, 3, 19, ['#8a867f'], 0.12); }],
    shutter: [90, 200, shutter], cinema: [402, 474, cinema], second: [340, 395, second], pier: [100, 36, pier], espresso: [520, 100, espresso], cafe: [342, 270, cafe], kakto: [210, 60, kakto], lattice: [120, 270, lattice],
    shut: [270, 230, roller('#97938b', '#6f6b64', 3, ['#3a3838', '#dcd8d0', '#3a3838'])], posters: [363, 242, posters], ochre: [33, 13, (g, w, h) => ground(g, w, h, '#a5712c')], ora: [408, 216, ora], oraSign: [408, 68, oraSign],
    frame: [60, 210, frame], books: [609, 192, books], kaktos: [658, 60, kaktos(0.72)], valance: [564, 32, kaktos(0.8)], tent: [318, 138, roller('#2b2526', '#241f20', 88, ['#8d8a86', '#5c5856'])], metal: [460, 230, metal], pasted: [130, 286, pasted], dark: [465, 225, dark],
  },
  glows: [['S', 44.6, 1.6, 4, 3, 2.2, 1.3], ['S', 8.4, 1.4, 3, 2.4, 1.9, 1.1]],
  street: [
    ['clear', 'S', 14.3, 7.4, 1.5, 'tree'], ['clear', 'S', 23.8, 7.4, 1.5, 'tree'],
    ...[8.5, 16.6, 21, 26.8, 33.4, 38.8, 55.5].map((u) => ['mulberry', 'S', u, 6.9, 1.5]),
    // planted, not hung on the house as `hedges` are: the pavement falls away towards the left end
    ...[[2.5, 10.8], [18.2, 32.4], [47, 52]].flatMap(([a, z]) => Array.from({ length: Math.floor(z - a) + 1 }, (_, k) => ['thicket', 'S', a + k, 6.3, 0.2])),
    ['cabinet', 'S', 17, 5.6],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_23': { 386: row } };
