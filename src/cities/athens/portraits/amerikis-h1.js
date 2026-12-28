// Αμερικής, the bank with its two neighbours and Μασούτης across the street. Measured on Mapillary 2247936615386603, 1500198663829180, 856612038656942, 659519882258652 and 5787423737999776 (August 2022), 402152221377954, 461235769106253 and 1141348266656736 (April 2022).
// The photos show the bank narrower than the map has it and the theatre reaching some 4 m further: the party wall between them is moved, and the first metres of the map's theatre are the grey house with glass balconies.
import { BIG, DOOR, MARKET, OFFICE, PHARMACY, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [54, -316];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };

const LOW = '#6c563f', JOINT = '#38291b', PALE = '#8b7b66';
/** Rusticated stone over a pale plinth, 5.2 m high; `hole` cuts into it. */
const rustic = (seed, hole) => (g, w, h) => {
  const m = h / 5.2, Y = (y) => h - y * m, r = dice(seed); ground(g, w, h, LOW);
  for (let k = 0; k < 8; k++) {
    const y = 1.25 + k * 0.45; let x = k % 2 ? -0.6 * m : 0;
    while (x < w) { const b = (0.9 + 0.5 * r()) * m; (g.fillStyle = `rgba(${r() < 0.5 ? '40,26,12' : '215,185,140'},${0.05 + 0.12 * r()})`), g.fillRect(x, Y(y + 0.45), b, 0.45 * m), (g.fillStyle = JOINT), g.fillRect(x, Y(y + 0.45), 2.5, 0.45 * m), (x += b); }
    (g.fillStyle = JOINT), g.fillRect(0, Y(y) - 1.5, w, 3);
  }
  (g.fillStyle = PALE), g.fillRect(0, Y(1.25), w, 1.25 * m), (g.fillStyle = '#7d6c55'), g.fillRect(0, Y(0.68), w, 2), g.fillRect(0, Y(1.27), w, 3);
  hole(g, w, m, Y);
};
const bars = (g, x, y, w, h, n) => { (g.fillStyle = '#4a4744'); for (let k = 0; k <= n; k++) g.fillRect(x + (w * k) / n - 1, y, 2, h); g.fillRect(x, y + h * 0.3, w, 2), g.fillRect(x, y + h * 0.75, w, 2); };
const arch = rustic(5, (g, w, m, Y) => {
  const c = w / 2, a = 0.56 * m, y = Y(3.3);
  (g.fillStyle = '#5f4a35'), g.beginPath(), g.arc(c, y, a * 1.85, Math.PI, 0), g.fill();
  (g.strokeStyle = JOINT), (g.lineWidth = 2.5); for (let k = 0; k <= 6; k++) { const t = Math.PI * (1 + k / 6); g.beginPath(), g.moveTo(c + a * Math.cos(t), y + a * Math.sin(t)), g.lineTo(c + a * 1.85 * Math.cos(t), y + a * 1.85 * Math.sin(t)), g.stroke(); }
  g.save(), (g.fillStyle = '#16130f'), g.beginPath(), g.arc(c, y, a, Math.PI, 0), g.lineTo(c + a, Y(1.95)), g.lineTo(c - a, Y(1.95)), g.closePath(), g.fill(), g.clip(), bars(g, c - a, y - a, 2 * a, 1.95 * m, 7), g.restore();
  (g.fillStyle = '#a08a69'), g.fillRect(c - a * 1.25, Y(1.95), a * 2.5, 0.13 * m), (g.fillStyle = '#14120f'), g.fillRect(c - 0.5 * m, Y(0.6), m, 0.5 * m), bars(g, c - 0.5 * m, Y(0.6), m, 0.5 * m, 9);
});
const slit = rustic(11, (g, w, m, Y) => { (g.fillStyle = '#a08a69'), g.fillRect(w / 2 - 0.42 * m, Y(2.02), 0.84 * m, 0.1 * m), (g.fillStyle = '#17130f'), g.fillRect(w / 2 - 0.33 * m, Y(3.25), 0.66 * m, 1.23 * m), bars(g, w / 2 - 0.33 * m, Y(3.25), 0.66 * m, 1.23 * m, 4); });
const portal = rustic(23, (g, w, m, Y) => {
  for (const [a, t, col] of [[1.32, 4.3, '#b7a282'], [1.2, 4.16, '#8f7a5b'], [1.12, 4.08, '#b09a78'], [0.95, 3.85, '#85704f'], [0.88, 3.78, '#a8926f']]) (g.fillStyle = col), g.fillRect(w / 2 - a * m, Y(t), 2 * a * m, t * m);
  (g.fillStyle = '#100f0e'), g.fillRect(w / 2 - 0.68 * m, Y(3.5), 1.36 * m, 3.4 * m), bars(g, w / 2 - 0.68 * m, Y(3.5), 1.36 * m, 3.4 * m, 8);
  (g.fillStyle = '#dfe3e4'), g.fillRect(w / 2 - 0.62 * m, Y(2.25), 0.36 * m, 0.27 * m), (g.fillStyle = '#c9c1b2'), g.fillRect(w / 2 - 1.1 * m, Y(0.1), 2.2 * m, 0.1 * m);
});
const courses = (g, w, h) => { const r = dice(31); ground(g, w, h, '#94836a'); for (let k = 0; k < 20; k++) { (g.fillStyle = `rgba(70,45,20,${0.1 * r()})`), g.fillRect(0, (k * h) / 20, w, h / 20), (g.fillStyle = '#66563f'), g.fillRect(0, (k * h) / 20, w, 1.5); } };

const STONE = 0x94836a, TRIM = 0x9f8f75, SHADE = 0x776750;
const mids = [5.45, 7.75, 10.05], sides = [2.9, 12.6];
const bank = {
  name: 'amerikis-h1 bank', at: AT, seed: 28981, levels: 4, gf: 5.2, fh: 4.13, back: 0, first: 9, paint: STONE, slab: [0.2, TRIM], worn: 0.25,
  ring: [[-11.3, 10.1, 1], [2.15, 1.06, 0], [11.45, 14.86, 2], [-2, 23.8, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[16.21, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.2, 0, 0x6c563f]],
  panes: [
    ...mids.flatMap((c) => [['N', c - 0.6, c + 0.6, 5.55, 7.05, 0.08, WINDOW, OFFICE, 1, 1], ['N', c - 0.68, c + 0.68, 8.1, 11.75, 0.08, BIG, OFFICE, 2, 2]]),
    ...sides.flatMap((c) => [[5.55, 7.05, 1], [8.3, 9.7, 2], [10.6, 12.1, 3]].map(([a, z, k]) => ['N', c - 0.48, c + 0.48, a, z, 0.08, WINDOW, OFFICE, 1, k])),
  ],
  boxes: [
    ['N', 0, 16.2, 5.12, 5.42, 0, 0.22, SHADE], ['N', 0, 16.2, 12.95, 13.3, 0, 0.2, TRIM], ['N', 0, 16.2, 13.3, 13.65, 0, 0.45, SHADE],
    ['N', -0.5, 16.6, 13.65, 13.85, 0, 1.6, SHADE], ['N', -0.6, 16.7, 13.85, 14.2, 0, 1.75, TRIM],
    ['N', 0, 16.2, 16.3, 16.5, 0, 0.25, TRIM], ['N', 0, 2.6, 17.4, 17.95, -0.6, 0.2, TRIM], ['N', 13.6, 16.2, 17.4, 17.95, -0.6, 0.2, TRIM], ['N', 2.6, 13.6, 17.35, 17.6, -0.5, 0.2, TRIM],
    ...[4.3, 6.6, 8.9, 11.2].flatMap((c) => [['N', c - 0.27, c + 0.27, 7.95, 12.1, 0, 0.26, TRIM], ['N', c - 0.36, c + 0.36, 11.85, 12.12, 0, 0.34, TRIM]]),
    ['N', 3.9, 11.6, 12.12, 12.5, 0, 0.32, TRIM], ['N', 3.9, 11.6, 7.7, 7.95, 0, 0.3, TRIM],
    ...sides.flatMap((c) => [['N', c - 0.75, c - 0.52, 7.9, 12.5, 0, 0.14, TRIM], ['N', c + 0.52, c + 0.75, 7.9, 12.5, 0, 0.14, TRIM], ['N', c - 0.8, c + 0.8, 12.35, 12.55, 0, 0.2, TRIM], ['N', c - 0.52, c + 0.52, 9.78, 10.5, 0, 0.1, SHADE]]),
    ['N', 11.42, 11.72, -0.4, 4.35, 0, 0.16, 0xb09a78], ['N', 13.92, 14.22, -0.4, 4.35, 0, 0.16, 0xb09a78], ['N', 11.36, 14.28, 4.3, 4.5, 0, 0.24, 0xb7a282],
  ],
  boards: [
    ['N', 0, 1.525, 0, 5.12, 0.04, 'slit'], ...[0, 1, 2, 3].map((k) => ['N', 1.525 + 2.45 * k, 3.975 + 2.45 * k, 0, 5.12, 0.04, 'arch']), ['N', 11.325, 14.315, 0, 5.12, 0.04, 'portal'], ['N', 14.315, 16.2, 0, 5.12, 0.04, 'slit'],
    ['N', 0, 16.2, 5.42, 12.95, 0.04, 'courses'],
  ],
  pictures: { arch: [225, 470, arch], slit: [155, 470, slit], portal: [270, 470, portal], courses: [420, 200, courses] },
};

/** The gate with the bougainvillea that hangs over it. */
function bloom(g, w, h) {
  const m = w / 3.12, Y = (y) => h - y * m, r = dice(9); ground(g, w, h, '#b3a284');
  (g.fillStyle = '#141312'), g.fillRect(0.1 * m, Y(3.3), 2.3 * m, 3.3 * m), bars(g, 0.1 * m, Y(3.3), 2.3 * m, 3.3 * m, 12);
  (g.strokeStyle = '#43352a'), (g.lineWidth = 5); for (const x of [2.5, 2.62, 2.75]) g.beginPath(), g.moveTo(x * m, h), g.quadraticCurveTo((x - 0.25) * m, Y(1.2), (x + 0.1) * m, Y(2.6)), g.stroke();
  for (let k = 0; k < 900; k++) {
    const x = r(), low = 1.75 + 0.75 * Math.abs(Math.sin(x * 7 + 1)) + 0.5 * r() * r(), y = low + (4.45 - low) * r();
    (g.fillStyle = ['#7c1c3f', '#94264c', '#5d1530', '#b0496c', '#2e3d22', '#3d4a2a', '#c98aa0'][Math.floor(r() * 6.4)]), g.beginPath(), g.ellipse(x * w, Y(y), 4 + 5 * r(), 3 + 4 * r(), 3 * r(), 0, 7), g.fill();
  }
}
const gate = (g, w, h) => { ground(g, w, h, '#121110'), bars(g, 5, 6, w - 10, h - 10, 12), (g.fillStyle = '#2c2a28'), g.fillRect(w / 2 - 3, 0, 6, h), (g.fillStyle = '#d8d8d2'), g.fillRect(w * 0.17, h * 0.55, w * 0.13, h * 0.05); };
const CREAM = 0xcbbb98, EDGE = 0xd6c9ab, floors = [4.6, 7.7, 10.8, 13.9];
const narrow = {
  name: 'amerikis-h1 cream', at: AT, seed: 28983, levels: 6, gf: 4.6, fh: 3.1, back: 0, first: 9, paint: CREAM, slab: [0.2, EDGE], worn: 0.25,
  ring: [[-17.4, 14.2, 1], [-11.3, 10.1, 0], [-2, 23.8, 2], [-8.2, 27.9, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[7.35, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.6, 0, 0xb3a284]],
  panes: [
    ...floors.flatMap((y, k) => [2, 5.4].map((c) => ['N', c - 0.68, c + 0.68, y + 0.75, y + 2.3, 0.05, WINDOW, OFFICE, 1, k + 1])),
    ['N', 0.5, 3.4, 17.5, 19.2, 0.04, BIG, OFFICE, 2, 5], ['N', 3.9, 7.1, 17.5, 19.2, 0.04, BIG, OFFICE, 2, 5],
  ],
  boxes: [
    ...floors.flatMap((y) => [2, 5.4].flatMap((c) => [['N', c - 0.9, c + 0.9, y + 0.55, y + 0.73, 0, 0.22, EDGE], ['N', c - 0.85, c + 0.85, y + 2.34, y + 2.5, 0, 0.14, EDGE]])),
    ['N', 0.05, 0.5, 4.7, 16.6, 0, 0.12, EDGE], ['N', 3.45, 3.95, 4.7, 16.6, 0, 0.16, EDGE], ['N', 3.38, 4.02, 16.05, 16.6, 0, 0.24, EDGE],
    ['N', 0, 7.35, 16.6, 16.85, 0, 0.35, EDGE], ['N', 0, 7.35, 16.85, 17.1, 0, 0.6, EDGE], ['N', 0, 7.35, 17.1, 17.5, 0, 0.12, EDGE], ['N', 3.45, 3.95, 17.5, 19.6, 0, 0.4, EDGE], ['N', 0, 0.45, 17.5, 19.6, 0, 0.4, EDGE], ['N', 0, 7.35, 19.6, 20.15, 0, 0.6, EDGE],
    ['N', 0.1, 0.8, -0.8, 3.75, 0, 0.4, 0xb9aa8d], ['N', 3.35, 4.05, -0.8, 3.75, 0, 0.4, 0xb9aa8d], ['N', 0.05, 4.1, 3.75, 4.3, 0, 0.45, EDGE], ['N', 0, 7.35, 4.3, 4.55, 0, 0.65, 0xa8987a],
    ['N', 0.3, 1.2, 4.6, 5.2, 0.05, 0.4, 0xd3d3cd], ['N', 0.02, 0.12, 4.6, 16.6, 0.13, 0.23, 0x8f8a80],
  ],
  // Many small tufts: a few big ones read as drums from the driver's seat.
  rounds: Array.from({ length: 34 }, (_, k) => { const u = 4.25 + ((k * 0.618) % 1) * 2.95, y = 2.35 + ((k * 0.381) % 1) * 1.75, a = 0.13 + 0.035 * (k % 4); return ['N', u, 0.14 + 0.09 * (k % 4), a, y, y + a * 1.3, [0x54162e, 0x641c38, 0x2c371f, 0x742a48, 0x47122a][k % 5]]; }),
  boards: [['N', 0.9, 3.25, 0, 3.4, 0.06, 'gate'], ['N', 4.15, 7.27, 0, 4.28, 0.06, 'bloom']],
  pictures: { gate: [150, 217, gate], bloom: [285, 391, bloom] },
};

/** Grey-green marble with dark waves, as on the whole ground floor of the supermarket. */
const waves = (seed, back) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, back || '#474e49');
  for (let k = 0; k < h / 5; k++) {
    const y = k * 5 + 3 * r(), a = 3 + 7 * r(), p = 6 * r(), q = 0.012 + 0.018 * r(); (g.strokeStyle = ['#1d2322', '#2f3633', '#666b60', '#272e2b', '#777869'][Math.floor(5 * r())]), (g.lineWidth = 1.5 + 4 * r()), g.beginPath();
    for (let x = 0; x <= w; x += 8) g.lineTo(x, y + a * Math.sin(x * q + p) + 4 * Math.sin(x * 0.05 + k * 0.4)); g.stroke();
  }
  (g.fillStyle = 'rgba(25,30,28,.55)'); for (let x = 0; x < w; x += 92) g.fillRect(x, 0, 1.5, h); for (let y = 0; y < h; y += 62) g.fillRect(0, y, w, 1.5);
};
const RED = '#d3202c';
const name = (g, w, h) => { waves(3)(g, w, h), says(g, 'μασουτης', w / 2 + 3, h * 0.5 + 4, w * 0.97, 'plain', h * 0.98, '#6d0f16', 900), says(g, 'μασουτης', w / 2, h * 0.5, w * 0.97, 'plain', h * 0.98, RED, 900); };
function slats(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2b2620'), f.addColorStop(1, '#14161a'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(6);
  for (let k = 0; k < 30; k++) (g.fillStyle = ['#59422c', '#6d2a22', '#4a5147'][k % 3]), g.fillRect(w * r(), h * (0.55 + 0.25 * r()), 18, 10);
  for (let x = w * 0.1; x < w * 0.98; x += 9 + 16 * r()) (g.fillStyle = r() < 0.5 ? '#b98a4e' : '#94693a'), g.fillRect(x, h * 0.05, 4, h * 0.88);
  (g.fillStyle = '#23282b'), g.fillRect(0, 0, w * 0.075, h), g.fillRect(w * 0.52, 0, w * 0.025, h), g.fillRect(0, 0, w, h * 0.05), g.fillRect(0, h * 0.96, w, h * 0.04), g.fillRect(w * 0.98, 0, w * 0.02, h);
  [...'μασουτης'].forEach((c, k) => says(g, c, w * 0.037, h * (0.15 + 0.095 * k), 26, 'plain', 25, RED, 900));
}
function way(g, w, h) {
  ground(g, w, h, '#1b1815'); (g.fillStyle = '#3a3026'), g.fillRect(w * 0.1, 0, w * 0.8, h * 0.15), (g.fillStyle = '#ffe7b8'); for (const x of [0.2, 0.75]) g.fillRect(w * x, h * 0.08, 14, 5);
  (g.fillStyle = '#5b4a36'), g.fillRect(w * 0.24, h * 0.33, w * 0.42, h * 0.55), (g.fillStyle = '#c9a56b'); for (let k = 0; k < 14; k++) g.fillRect(w * (0.27 + 0.05 * (k % 7)), h * (0.4 + 0.12 * Math.floor(k / 7)), 7, 9);
  (g.fillStyle = '#17150f'), g.fillRect(w * 0.44, h * 0.33, 4, h * 0.55), (g.fillStyle = '#c8ccc8'), g.fillRect(w * 0.7, h * 0.42, w * 0.2, h * 0.42); const r = dice(8); for (let k = 0; k < 15; k++) (g.fillStyle = ['#b5452f', '#5d8a4b', '#d6a23f'][k % 3]), g.fillRect(w * (0.72 + 0.055 * (k % 3)), h * (0.45 + 0.075 * Math.floor(k / 3)), 9, 12);
  (g.fillStyle = '#4e5350'), g.fillRect(0, h * 0.93, w, h * 0.07), (g.fillStyle = '#2c302e'), g.fillRect(0, h * 0.96, w, 3);
}
const xen = (g, w, h) => { waves(12)(g, w, h), says(g, 'Χ·Ε·Ν', w / 2, h * 0.2, w * 0.95, 'plain', h * 0.3, '#d5dad2'), (g.fillStyle = '#8fb9ac'), g.beginPath(), g.moveTo(w * 0.16, h * 0.4), g.lineTo(w * 0.84, h * 0.4), g.lineTo(w * 0.5, h * 0.97), g.fill(); };

const PALEGREY = 0xcdc6b8, FIN = 0xb7b2a8, bay = 16.75 / 8;
const fins = {
  name: 'amerikis-h1 fins', at: AT, seed: 30391, levels: 5, gf: 7.1, fh: 3.65, back: 0, first: 9, paint: PALEGREY, slab: [0.2, FIN],
  ring: [[-22.7, -35.3, 2], [-14.2, -40.9, 2], [-10.9, -35.9, 2], [-5.4, -39.6, 0], [10.7, -15.4, 1], [-3.3, -6.2, 0]],
  frames: { N: { wall: 4 } },
  storeys: { 4: [[16.75, 'blind']] },
  plain: [['N', 0, null, -0.8, 7.1, 0, 0x5d645d]],
  panes: [0, 1, 2, 3].map((k) => ['N', 0.05, 16.7, 7.35 + 3.6 * k, 8.85 + 3.6 * k, 0.05, WINDOW, OFFICE, 8, k + 1]),
  boxes: [
    ...Array.from({ length: 9 }, (_, k) => ['N', Math.max(0, bay * k - 0.17), Math.min(16.75, bay * k + 0.17), 7.25, 21.1, 0, 0.6, FIN]),
    ...[0, 1, 2, 3].map((k) => ['N', 0, 16.75, 7.2 + 3.6 * k, 7.34 + 3.6 * k, 0, 0.18, 0xa9a398]),
    ['N', 0, 16.75, 7.02, 7.2, 0, 0.35, 0x8d8b84], ['N', 0, 16.75, 21.1, 21.45, 0, 1.2, FIN], ['N', 0, 16.75, 21.45, 21.85, 0, 1.35, 0xa8a49b],
    ['N', 2.1, 9.2, -0.8, 1.1, 0, 0.3, 0x5d645d], ['N', 16.35, 16.74, -0.8, 7, 0, 0.1, 0xb9ae98],
  ],
  boards: [
    ...[0, 1, 2].map((k) => ['N', 5.58 * k, 5.58 * (k + 1), 4.6, 7, 0.04, 'waves']), ['N', 9.2, 11.3, 0, 4.6, 0.04, 'waves'], ['N', 14.4, 16.34, 0, 4.6, 0.04, 'waves'], ['N', 0, 0.35, 0, 4.6, 0.04, 'waves'],
    ['N', 2.1, 5.65, 0, 1.08, 0.32, 'waves'], ['N', 5.65, 9.2, 0, 1.08, 0.32, 'waves'],
    ['N', 2.1, 9.2, 1.12, 4.6, 0.06, 'slats', 0.25], ['N', 11.3, 14.4, 0, 4.6, 0.06, 'way', 0.3], ['N', 0.35, 2.1, 0, 4.6, 0.06, 'shut'],
    ['N', 2.2, 10.3, 4.95, 6.35, 0.12, 'name', 0.2], ['N', 0.45, 1.5, 5.2, 6.3, 0.1, 'xen'], ['N', 14.75, 16.2, 2.35, 2.85, 0.1, 'plaque', 0.1],
  ],
  pictures: { waves: [276, 310, waves(7)], slats: [500, 245, slats], way: [200, 297, way], shut: [90, 220, roller('#2b2a28', '#1a1918')], name: [660, 114, name], xen: [105, 110, xen], plaque: plate(150, 52, '#4b504c', [['SUPER MARKET', 0.25, 'plain', 13, '#d9d9d2'], ['μασουτης', 0.65, 'plain', 27, RED]]) },
  glows: [['N', 5.6, 1.3, 3.4, 3, 2.4, 1.1], ['N', 12.9, 1.2, 2.8, 2.4, 2.2, 1.3]],
  street: [['mulberry', 'N', 4.8, 2.3, 0.7], ['mulberry', 'N', 16.4, 2.3, 0.7]],
};

const GREY = 0x9c9589, SOOT = 0x857f75, CLOTH = 0xdcdad3, BLACK = 0x1d1c1c, Z = 24.78, T = 8.5;
const blade = (g, w, h) => { ground(g, w, h, '#d9dde0'); [...'ΑΜΙΡΑΛ'].forEach((c, k) => { (g.fillStyle = '#8d9398'), g.fillRect(0, (h * (k + 1)) / 6 - 3, w, 4), says(g, c, w / 2, (h * (k + 0.5)) / 6, w * 0.8, 'plain', h * 0.135, '#24508f', 800); }); };
// The lettering of the banner cannot be read on any of the photos: only its strokes are here.
const banner = (g, w, h) => { ground(g, w, h, '#1b2440'); const r = dice(14); (g.strokeStyle = '#dfe3ea'), (g.lineWidth = 4); for (let k = 0; k < 9; k++) { const y = h * (0.07 + 0.1 * k); g.beginPath(), g.moveTo(w * (0.2 + 0.2 * r()), y), g.bezierCurveTo(w * r(), y + 45 * r(), w * (0.5 + 0.5 * r()), y - 20, w * (0.55 + 0.3 * r()), y + 34 * r()), g.stroke(); } };
const bills = (g, w, h) => { ground(g, w, h, '#1a1919'); const r = dice(21); for (let k = 0; k < 4; k++) { (g.fillStyle = ['#3a3634', '#5a2020', '#34373c', '#4a453c'][k]), g.fillRect(5, h * (0.18 + 0.17 * k), w - 10, h * 0.15), (g.fillStyle = '#b9b5ac'); for (let j = 0; j < 3; j++) g.fillRect(9, h * (0.2 + 0.17 * k) + j * 8, (w - 18) * (0.4 + 0.6 * r()), 2.5); } };
const hall = (g, w, h) => { ground(g, w, h, '#0f0e0e'), bars(g, 6, 6, w - 12, h - 8, 4), (g.fillStyle = '#4a2a28'), g.fillRect(w * 0.12, h * 0.3, w * 0.2, h * 0.34), (g.fillStyle = '#6a665e'), g.fillRect(w * 0.62, h * 0.34, w * 0.18, h * 0.28); };
const balcony = (a, b, y) => [['N', a, b, y - 0.22, y, 0, 1.6, SOOT], ['N', a, b, y, y + 0.75, 1.52, 1.6, CLOTH], ['N', a, a + 0.08, y, y + 0.75, 0, 1.52, CLOTH], ['N', b - 0.08, b, y, y + 0.75, 0, 1.52, CLOTH]];
const theatre = {
  name: 'amerikis-h1 theatre', at: AT, seed: 29000, levels: 5, gf: 5.2, fh: 3.05, back: 0, first: 1, paint: GREY, slab: [0.22, SOOT], worn: { N: 0.6 },
  ring: [[22.7, -12.7, 0], [33.9, 3.8, 2], [30.8, 5.9, 2], [41.4, 21.6, 0], [27.5, 30.9, 2], [15.1, 12.4, 2], [11.45, 14.86, 0], [2.15, 1.06, 1]],
  frames: { N: { wall: 7 }, A: { wall: 7, from: [T, -4], to: [Z, -4] }, L: { wall: 7, from: [T, 0], to: [T, -4] }, R: { wall: 7, from: [Z, -4], to: [Z, 0] },
    sw: { wall: 7, from: [22.9, 1.75], to: [22.9, 0.75] }, se: { wall: 7, from: [22.8, 0.75], to: [22.8, 1.75] }, bw: { wall: 7, from: [24.4, 1.7], to: [24.4, 0.4] }, be: { wall: 7, from: [24.3, 0.4], to: [24.3, 1.7] } },
  storeys: { 7: [[T, 'flats', { rail: 'glass', cloth: false, tint: 0xa9a8a4 }], [Z, 'blind']] },
  plain: [['N', 0, T, -0.8, 5.2, 0, 0x8f8e8a], ['A', 0, 8.4, -0.8, 5.2, 0, 0x5d5850], ['A', 8.4, null, -0.8, 5.2, 0, 0x1d1b1a], ['L', 0, null, -0.8, 5.2, 0, 0x7d776d], ['R', 0, null, -0.8, 5.2, 0, 0x2a2827]],
  panes: [
    ['N', 0.8, 3.4, 0, 3, 0.05, BIG, SMALL, 2], ['N', 6.6, 7.9, 0, 2.6, 0.05, DOOR],
    ['A', 3.3, 6, 0, 2.75, 0.05, SHOP, PHARMACY],
    ['N', 9, 11.4, 3.95, 4.85, 0.05, WINDOW, OFFICE, 3, 0], ['N', 12.4, 15.6, 3.95, 4.85, 0.05, WINDOW, OFFICE, 3, 0], ['N', 18, 23.8, 4.35, 4.95, 0.05, WINDOW, OFFICE, 5, 0],
    ...[0, 1, 2, 3].flatMap((k) => [['N', 12, 22, 5.3 + 3.05 * k, 7.75 + 3.05 * k, 0.05, BIG, OFFICE, 6, k + 1], ...(k < 3 ? [['N', 9.3, 10.9, 6.2 + 3.05 * k, 7.5 + 3.05 * k, 0.05, WINDOW, OFFICE, 2, k + 1], ['N', 22.95, 24, 6.2 + 3.05 * k, 7.5 + 3.05 * k, 0.05, WINDOW, OFFICE, 1, k + 1]] : [])]),
  ],
  boxes: [
    ['N', T, Z, 3.45, 5.2, -0.35, 0, GREY], ...[[T, 9.3], [11.7, 12.4], [14.5, 15.1]].map(([a, b]) => ['N', a, b, -0.8, 3.45, -0.6, 0, 0xa59d8f]), ...[[17.4, 18], [20.5, 21.1]].map(([a, b]) => ['N', a, b, -0.8, 3.45, -0.6, 0, BLACK]), ['N', 24.3, Z, -0.8, 3.45, -0.6, 0, SOOT],
    ['N', 16.9, Z, 3.5, 3.72, 0, 2.6, BLACK], ['N', 16.9, Z, 3.72, 4.25, 2.5, 2.6, 0x4a4a4c], ['N', 16.9, 17, 3.72, 4.25, 0, 2.5, 0x4a4a4c],
    ...[0, 1, 2].flatMap((k) => balcony(11.7, 22.2, 5.25 + 3.05 * k)), ...balcony(T + 0.1, 24, 14.4), ['N', T, Z, 17.2, 17.5, 0, 1.8, SOOT],
    ['N', 13.1, 13.95, 3.95, 4.55, 0.06, 0.4, 0xd3d3cd], ['N', 18.6, 19.45, 4.3, 4.9, 0.06, 0.4, 0xd3d3cd],
    ['N', 22.8, 22.9, 7, 11.8, 0.75, 1.75, 0xc9cdd0], ['N', 24.3, 24.4, 6.3, 11.8, 0.4, 1.7, 0x1b2440], ['N', 0, 0.5, -0.8, 5, 0, 0.12, 0x9c9b97], ['N', 4.2, 4.8, -0.8, 5, 0, 0.12, 0x9c9b97],
  ],
  floors: [['N', [[T, 0], [Z, 0], [Z, -4], [T, -4]], 3.46, false, 0x6f695f]],
  boards: [
    ['N', 16.92, 21, 3.72, 4.25, 2.63, 'show', 0.3], ['N', 21, 24.76, 3.72, 4.25, 2.63, 'next', 0.1], ['A', 3.2, 6.1, 2.78, 3.3, 0.08, 'chemist', 0.8], ['A', 0.4, 2.9, 0, 3, 0.06, 'shutter'], ['A', 9.6, 12, 0, 2.7, 0.06, 'hall'], ['N', 5, 6.4, 0, 3, 0.06, 'shutter'],
    ['N', 17.42, 17.98, 0.3, 3.2, 0.03, 'bills'], ['N', 20.52, 21.08, 0.3, 3.2, 0.03, 'bills'], ['N', 14.6, 15, 2.5, 2.9, 0.06, 'cross', 0.9],
    ['sw', 0, 1, 7, 11.8, 0.02, 'blade', 0.15], ['se', 0, 1, 7, 11.8, 0.02, 'blade', 0.15], ['bw', 0, 1.3, 6.3, 11.8, 0.02, 'banner'], ['be', 0, 1.3, 6.3, 11.8, 0.02, 'banner'],
  ],
  pictures: {
    show: plate(430, 56, '#5b3f86', [['ΑΞΥΡΙΣΤΑ ΠΗΓΟΥΝΙΑ', 0.54, 'plain', 36, '#efeaf4']]), next: plate(400, 56, '#3d3c3e', [['ΟΙ ΜΑΓΙΣΣΕΣ ΤΟΥ ΣΑΛΕΜ', 0.54, 'slab', 26, '#a8323a']]), chemist: plate(300, 54, '#14261c', [['φαρμακείο', 0.5, 'plain', 38, '#58e070']]),
    cross: [44, 44, (g, w, h) => { ground(g, w, h, '#10291b'), (g.fillStyle = '#3df08a'), g.fillRect(w * 0.36, 3, w * 0.28, h - 6), g.fillRect(3, h * 0.36, w - 6, h * 0.28); }],
    shutter: [130, 150, roller('#66625b', '#48453f')], bills: [58, 260, bills], hall: [170, 190, hall], blade: [90, 420, blade], banner: [100, 420, banner],
  },
  glows: [['A', 4.6, 1.4, 3, 1.4, 2.6, 1.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_25': { 28981: bank, 28983: narrow, 30391: fins, 29000: theatre } };
