// Πλατεία Βικτωρίας, 3ης Σεπτεμβρίου with Χέυδεν, measured on panoramas of 2023 (Mapillary 1260265121526597, 787874213047985, 274755321717428, 3567112136859643, 618472533550068, 1642588626208643, 223064080580619,
// 220114844167287, 1330512187813234, 1260086731280756) that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. The places that come with these photos are up to 5 m off: they were found again from the corners of the houses.
import { BIG, CAFE, DOOR, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-402, -1951];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const blind = (ring, ...walls) => Object.fromEntries(walls.map((i) => { const [a, b] = [ring[i], ring[(i + 1) % ring.length]]; return [i, [[Math.hypot(a[0] - b[0], a[1] - b[1]), 'blind']]]; }));
const storeys = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

/** Windows side by side in one frame; how far the roller shutter is down, and its colour. */
const sash = (frame, shut, bars = 1, slat = '#c9c5ba') => (g, w, h) => {
  ground(g, w, h, frame); const a = w * 0.07, b = h * 0.05, f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#525e68'), f.addColorStop(0.5, '#272d33'), f.addColorStop(1, '#414b53');
  (g.fillStyle = f), g.fillRect(a, b, w - 2 * a, h - 2 * b), (g.fillStyle = frame); for (let k = 1; k <= bars; k++) g.fillRect(a + ((w - 2 * a) * k) / (bars + 1) - 2, b, 4, h - 2 * b);
  if (shut) { (g.fillStyle = slat), g.fillRect(a, b, w - 2 * a, (h - 2 * b) * shut), (g.fillStyle = 'rgba(50,46,40,.3)'); for (let y = b; y < b + (h - 2 * b) * shut; y += 5) g.fillRect(a, y, w - 2 * a, 1.5); }
};
const slats = (g, w, h, step = 8) => { (g.fillStyle = 'rgba(0,0,0,.3)'); for (let y = 0; y < h; y += step) g.fillRect(0, y, w, 2); };
/** A sprayed piece of fat letters that say nothing. */
function piece(g, x, y, wide, high, fill, line, seed) {
  const r = dice(seed), n = Math.max(3, Math.round(wide / high / 0.62)), d = wide / n, forms = [[[0.1, 1], [0.35, 0], [0.55, 0.55], [0.95, 0.05]], [[0.85, 0.1], [0.2, 0.05], [0.12, 0.95], [0.9, 0.9], [0.8, 0.5]], [[0.15, 0], [0.2, 1], [0.85, 0.6], [0.35, 0.42]], [[0.05, 0.12], [0.95, 0], [0.5, 0.1], [0.45, 1]], [[0.9, 0.05], [0.25, 0.3], [0.85, 0.68], [0.1, 1]], [[0.1, 0.05], [0.15, 0.95], [0.12, 0.5], [0.85, 0.5], [0.8, 0.02], [0.92, 1]]];
  const cut = Array.from({ length: n }, () => [forms[Math.floor(r() * 6)], 0.2 * r() - 0.1, 0.24 * r() - 0.05, 0.9 + 0.35 * r()]); g.lineJoin = 'round', g.lineCap = 'square';
  const all = (dx, dy) => cut.forEach(([f, a, s, m], k) => { g.beginPath(); f.forEach(([u, v], q) => g[q ? 'lineTo' : 'moveTo'](x + d * (k + 0.1 + (u * 0.8 + s * (1 - v)) * m) + dx, y + high * (0.12 + a + v * 0.74) + dy)); g.stroke(); });
  (g.strokeStyle = line), (g.lineWidth = high * 0.36), all(0, 0), all(high * 0.07, high * 0.07), (g.strokeStyle = fill), (g.lineWidth = high * 0.21), all(0, 0), (g.strokeStyle = 'rgba(255,255,255,.35)'), (g.lineWidth = high * 0.03), all(-high * 0.05, -high * 0.05);
}
/** Thin tags. */
function tags(g, w, h, inks, seed, n, thick = 3) {
  const r = dice(seed); g.lineCap = g.lineJoin = 'round';
  for (let k = 0; k < n; k++) { let x = (w * (k + 0.2 * r())) / n, y = h * (0.35 + 0.35 * r()); g.strokeStyle = inks[k % inks.length], g.lineWidth = thick * (0.7 + 0.6 * r()), g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 6; q++) { const X = x + (w / n) * 0.2 * r(), Y = h * (0.2 + 0.6 * r()); g.quadraticCurveTo(x + 9, Y, X, (y + Y) / 2), (x = X), (y = Y); } g.stroke(); }
}

/* South east: the light blue house of three storeys over Coffee Island */
const SKY = 0xb7c5dd, MILK = 0xe4e4e0, BLUE = 0x4d7db0, RUST = 0x5b3b34, GF = 5.3, FH = 4.2, Y1 = (k) => GF + FH * k;
const blueRing = [[24.5, 11.6, 0], [21.4, 26.8, 2], [17.9, 26.1, 2], [17.4, 28.5, 2], [5, 25.9, 1], [8.7, 8.3, 1]];
const louvres = (g, x, y, w, h, col = '#5985b6', dark = '#3b628e') => { (g.fillStyle = dark), g.fillRect(x, y, w, h); for (const s of [0, 1]) { const X = x + 2 + s * w * 0.5, W = w * 0.5 - 4; (g.fillStyle = col), g.fillRect(X, y + 2, W, h - 4), (g.fillStyle = dark); for (let t = y + 9; t < y + h - 8; t += 5) if (Math.abs(((t - y) / h) % 0.34) > 0.03) g.fillRect(X + 4, t, W - 8, 2); } };
/** A window of the first floor: a round arch of plaster with an ornament, and shutters under it. */
const arched = (g, w, h) => {
  ground(g, w, h, '#bccadd'), (g.fillStyle = '#e6e6e1'), g.beginPath(), g.moveTo(w * 0.04, h), g.lineTo(w * 0.04, h * 0.17), g.quadraticCurveTo(w * 0.08, h * 0.02, w * 0.5, h * 0.015), g.quadraticCurveTo(w * 0.92, h * 0.02, w * 0.96, h * 0.17), g.lineTo(w * 0.96, h), g.fill();
  (g.fillStyle = '#c4ccd3'), g.beginPath(), g.moveTo(w * 0.17, h), g.lineTo(w * 0.17, h * 0.19), g.quadraticCurveTo(w * 0.2, h * 0.08, w * 0.5, h * 0.075), g.quadraticCurveTo(w * 0.8, h * 0.08, w * 0.83, h * 0.19), g.lineTo(w * 0.83, h), g.fill();
  (g.strokeStyle = '#f0f0ec'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.5, h * 0.15, w * 0.06, 0, 7); for (const s of [-1, 1]) g.moveTo(w * 0.5 + s * w * 0.08, h * 0.15), g.quadraticCurveTo(w * (0.5 + s * 0.17), h * 0.09, w * (0.5 + s * 0.27), h * 0.17); g.stroke(); louvres(g, w * 0.22, h * 0.215, w * 0.56, h * 0.7), (g.fillStyle = '#e6e6e1'), g.fillRect(w * 0.17, h * 0.92, w * 0.66, h * 0.025);
};
/** One of the second floor, between two pilasters with capitals. */
const pilastered = (open) => (g, w, h) => {
  ground(g, w, h, '#b6c3d4'); for (const x of [0, 0.81]) { (g.fillStyle = '#e6e6e1'), g.fillRect(w * x, 0, w * 0.19, h), (g.fillStyle = '#c9cdce'), g.fillRect(w * (x + 0.05), h * 0.14, w * 0.09, h * 0.84), (g.fillStyle = '#d2d4d2'), g.fillRect(w * (x + 0.01), h * 0.1, w * 0.17, 3), (g.fillStyle = '#c1c6c8'), g.beginPath(), g.arc(w * (x + 0.095), h * 0.055, w * 0.045, 0, 7), g.fill(); }
  if (open) { (g.fillStyle = '#2d3338'), g.fillRect(w * 0.27, h * 0.05, w * 0.46, h * 0.9), (g.fillStyle = '#dfe2e0'), g.fillRect(w * 0.48, h * 0.05, 4, h * 0.9), g.fillRect(w * 0.27, h * 0.3, w * 0.46, 4); for (const x of [0.2, 0.7]) (g.fillStyle = '#4f83b9'), g.fillRect(w * x, h * 0.04, w * 0.1, h * 0.92); } else louvres(g, w * 0.24, h * 0.05, w * 0.52, h * 0.9, '#6b9fce', '#35506b');
};
const simple = (g, w, h) => louvres(g, 0, 0, w, h);
const AX = [2.9, 6.9, 10.8, 14.9], NX = [2.3, 5.4, 8.5, 11.45, 14.4];
const island = (g, w, h) => { ground(g, w, h, '#151515'), says(g, 'COFFEE ISLAND', w * 0.52, h * 0.48, w * 0.82, 'tight', h * 0.66, '#f3f3f1'), (g.fillStyle = '#a77a35'), g.fillRect(w * 0.76, h * 0.84, w * 0.17, h * 0.1); };
const buns = (g, w, h) => {
  ground(g, w, h, '#1d1a19'); const x = w * 0.5, y = h * 0.52; (g.fillStyle = '#c79d3f'), (g.strokeStyle = '#efd68c'), (g.lineWidth = 4);
  g.beginPath(), g.ellipse(x, y, w * 0.21, h * 0.2, 0, 0, 7), g.ellipse(x - w * 0.15, y, w * 0.075, h * 0.12, 0, 0, 7), g.ellipse(x + w * 0.15, y, w * 0.075, h * 0.12, 0, 0, 7), g.fill(), g.beginPath(), g.ellipse(x, y - h * 0.27, w * 0.062, h * 0.075, 0, 0, 7), g.fill(), g.fillRect(x - w * 0.04, y - h * 0.24, w * 0.08, h * 0.1);
  g.beginPath(), g.ellipse(x, y, w * 0.185, h * 0.165, 0, 0, 7), g.stroke(), says(g, 'ΚΟΥΛΟΥΡΑΔΕΣ', x, y, w * 0.38, 'slab', h * 0.1, '#1d1610'), (g.fillStyle = '#1d1610'), g.fillRect(x - w * 0.11, y + h * 0.075, w * 0.22, 2), g.beginPath(), g.arc(x, y - h * 0.09, h * 0.032, Math.PI, 0), g.fill();
};
const sprayed = (fill, line, seed, second) => (g, w, h) => { ground(g, w, h, '#85857f'), slats(g, w, h * 0.96, 7), piece(g, w * 0.05, second ? h * 0.06 : h * 0.12, w * 0.9, second ? h * 0.42 : h * 0.72, fill, line, seed); if (second) piece(g, w * 0.05, h * 0.52, w * 0.9, h * 0.4, second, '#2a2f3c', seed + 9); (g.fillStyle = 'rgba(0,0,0,.14)'); for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 1.5); };
const papers = (seed) => (g, w, h) => { ground(g, w, h, '#b4b2ab'); const r = dice(seed), ink = ['#efece4', '#c9403c', '#e7b63a', '#2c2b2c', '#dcd8ce', '#8f8c86']; for (let k = 0; k < 26; k++) { const x = w * (0.8 * r()), y = h * (0.12 + 0.58 * r()); (g.fillStyle = ink[k % 6]), g.fillRect(x, y, w * 0.22, h * 0.075), (g.fillStyle = 'rgba(40,38,38,.6)'); for (let q = 1; q < 4; q++) g.fillRect(x + 2, y + h * 0.017 * q, w * 0.17, 1.5); } g.save(), g.translate(0, h * 0.62), tags(g, w, h * 0.36, ['#2b2a2c', '#4a4a52'], seed, 2, 3), g.restore(); };
const bal = (f, a, z, k, o = 1.05) => ({ boxes: [[f, a, z, Y1(k) - 0.02, Y1(k) + 0.24, 0, o, MILK], ...[a + 0.35, z - 0.65].flatMap((u) => [[f, u, u + 0.3, Y1(k) - 0.75, Y1(k) - 0.02, 0, 0.35, MILK], [f, u, u + 0.3, Y1(k) - 0.36, Y1(k) - 0.02, 0.35, 0.75, MILK]])], rails: [[f, a + 0.04, z - 0.04, Y1(k) + 0.24, 1, o - 0.06, 'ornate', BLUE]] });
const BALCONIES = [bal('W', 1, 4.8, 0), bal('W', 13, 16.8, 0), bal('W', 1, 4.8, 1), bal('W', 13, 16.8, 1), bal('N', 4.1, 9.8, 0, 1.2), bal('N', 4.1, 9.8, 1, 1.2)];
const blue = {
  name: 'viktoria blue', at: AT, seed: 3314, levels: 4, gf: GF, fh: FH, back: 0, first: 9, paint: SKY, ring: blueRing,
  frames: { W: { wall: 4 }, N: { wall: 5 }, S: { wall: 3 } }, storeys: blind(blueRing, 3, 4, 5),
  plain: [['W', 0, 8.3, -0.8, GF, 0, 0xb9bab7], ['W', 8.3, null, -0.8, 4.9, 0, 0x1f1c1b], ['W', 8.3, null, 4.9, GF, 0, SKY], ['N', 0, null, -0.8, GF, 0, 0xb3b8bd], ['S', 0, null, -0.8, GF, 0, SKY]],
  panes: [['W', 8.8, 12, 0, 2.6, 0.04, BIG, CAFE, 1], ['W', 12.8, 17.2, 0, 2.9, 0.04, BIG, CAFE, 2], ['N', 2.3, 5, 0, 2.9, 0.04, BIG, CAFE, 1]],
  boxes: [
    // the piers of the ground floor
    ...[[0, 0.75], [4, 4.7], [7.8, 8.35]].map(([a, z]) => ['W', a, z, -0.6, 4.6, 0, 0.12, 0xaeb0ad]), ...[[8.4, 9.5], [12.1, 12.7], [15.4, 16.14]].map(([a, z]) => ['N', a, z, -0.6, 4.6, 0, 0.12, 0xaeb0ad]), ['W', 17.55, 17.98, -0.6, 4.9, 0, 0.1, SKY],
    ['W', 0, 17.98, 5, 5.25, 0, 0.16, MILK], ['N', 0, 16.14, 5, 5.25, 0, 0.16, MILK], ['W', 8.35, 12.3, 4.82, 4.95, 0, 0.35, 0x141312], ['W', 12.3, 17.6, 3.75, 4.5, 0.02, 0.4, 0x151515], ['W', 16.6, 17.5, 4.52, 5.1, 0.02, 0.4, 0xdcdcd6],
    ['N', 6, 8.1, -0.2, 3, 0, 0.05, 0x33516c], ['N', 2, 5.2, 3.6, 4.7, 0, 0.12, 0xb06c2f], ...[0, 1, 2, 3].map((k) => ['N', 2, 5.2, 3.82 + 0.23 * k, 3.85 + 0.23 * k, 0.12, 0.13, 0x74431c]), ['N', 1.9, 5.3, 3, 3.3, 0, 0.3, 0x211c1a],
    ...BALCONIES.flatMap((b) => b.boxes),
    // sills of the second floor and the mouldings over it
    ...[['W', 6.9], ['W', 10.8], ['N', 2.3], ['N', 11.45], ['N', 14.4]].flatMap(([f, u]) => [[f, u - 1.25, u + 1.25, Y1(1) - 0.05, Y1(1) + 0.18, 0, 0.32, MILK], [f, u - 1, u - 0.72, Y1(1) - 0.3, Y1(1) - 0.05, 0, 0.22, MILK], [f, u + 0.72, u + 1, Y1(1) - 0.3, Y1(1) - 0.05, 0, 0.22, MILK]]),
    ['W', 0.9, 16.4, Y1(2) - 0.75, Y1(2) - 0.45, 0, 0.22, MILK], ['N', 0.9, 15.6, Y1(2) - 0.75, Y1(2) - 0.45, 0, 0.22, MILK], ['W', 0.6, 16.9, Y1(2) - 0.12, Y1(2) + 0.18, 0, 1.2, MILK], ['N', 0.5, 15.3, Y1(2) - 0.12, Y1(2) + 0.18, 0, 1.2, MILK],
    // the iron frame of the canopy round the corner
    ['W', -2.2, 8, 3.98, 4.08, 2.1, 2.2, RUST], ['W', 0, 8, 3.8, 3.88, 1.1, 1.18, RUST], ['W', 0, 8, 3.62, 3.74, 0, 0.1, RUST], ['N', 8, 18.3, 3.98, 4.08, 2.1, 2.2, RUST], ['N', 8, 16.14, 3.8, 3.88, 1.1, 1.18, RUST], ['N', 8, 16.14, 3.62, 3.74, 0, 0.1, RUST],
    ...storeys(8, (k) => [['W', 0.3 + k * 1.08, 0.37 + k * 1.08, 3.88, 3.98, 0, 2.2, RUST], ['N', 8.3 + k * 1.08, 8.37 + k * 1.08, 3.88, 3.98, 0, 2.2, RUST]]), ...[4.2, 4.45].map((u) => ['W', u, u + 0.12, 2.9, 4.05, 0.12, 0.3, RUST]), ...[12.2, 12.45].map((u) => ['N', u, u + 0.12, 2.9, 4.05, 0.12, 0.3, RUST]), ['W', 0.6, 7.2, 3.9, 3.93, 0.4, 1.7, 0xa3483c],
    // the tent of the grill
    ...[0.75, 7.75].flatMap((u) => [0.35, 2.75].map((o) => ['N', u, u + 0.12, -0.2, 2.95, o, o + 0.12, 0x3c342f])), ['N', 0.6, 8, 3.3, 3.36, 0.4, 2.9, 0xa35a35],
  ],
  cloths: [['W', 12.1, 17.5, 3.72, 1.6, 0.95, 0x1d1b1b, 0.05], ['W', 8.2, 12, 2.95, 1.1, 0.4, 0x2a2727], ['N', 0.6, 8, 3.7, 1.2, 0.35, 0xa35a35, 1.7]],
  rails: [...BALCONIES.flatMap((b) => b.rails), ['W', 0.64, 16.86, Y1(2) + 0.18, 1, 1.14, 'bars', BLUE], ['N', 0.54, 15.26, Y1(2) + 0.18, 1, 1.14, 'bars', BLUE]],
  sweeps: [{ path: [['N', 0], ['N'], ['W'], ['S', null]], col: MILK, profile: [[0, 16.95], [0.35, 17.1], [0.6, 17.25], [0.6, 17.5], [0.08, 17.55], [0.08, 18.35], [0.2, 18.4], [0.2, 18.55], [-0.3, 18.56]] }],
  boards: [...AX.map((u) => ['W', u - 1, u + 1, Y1(0) + 0.05, Y1(0) + 3.7, 0.05, 'arched']), ...NX.map((u) => ['N', u - 1, u + 1, Y1(0) + 0.05, Y1(0) + 3.7, 0.05, 'arched']), ...AX.map((u, k) => ['W', u - 1, u + 1, Y1(1) + 0.2, Y1(1) + 3.45, 0.05, k === 3 ? 'open' : 'pilasters', k === 3 ? 0.4 : 0]), ...NX.map((u, k) => ['N', u - 1, u + 1, Y1(1) + 0.2, Y1(1) + 3.45, 0.05, k === 3 ? 'open' : 'pilasters', k === 3 ? 0.4 : 0]),
    ...AX.map((u) => ['W', u - 0.6, u + 0.6, Y1(2) + 0.18, Y1(2) + 2.35, 0.04, 'simple']), ...NX.map((u) => ['N', u - 0.6, u + 0.6, Y1(2) + 0.18, Y1(2) + 2.35, 0.04, 'simple']),
    ['W', 12.35, 17.55, 3.77, 4.48, 0.42, 'island', 0.9], ['W', 12.15, 17.45, 2.5, 2.77, 1.7, 'valance', 0.4], ['W', 8.4, 12.2, 2.97, 4.8, 0.05, 'buns', 0.7], ['W', 0.78, 3.97, -0.3, 2.35, 0.05, 'shut1'], ['W', 4.73, 7.77, -0.3, 2.35, 0.05, 'shut2'], ['W', 0.78, 3.97, 2.4, 2.95, 0.05, 'bars'], ['W', 4.73, 7.77, 2.4, 2.95, 0.05, 'bars'],
    ['N', 9.55, 12.05, -0.3, 2.6, 0.05, 'shut3'], ['N', 12.75, 15.35, -0.3, 2.4, 0.05, 'shut4'], ['N', 12.75, 15.35, 2.45, 2.95, 0.05, 'bars'], ['W', 5, 6.5, 3.1, 3.55, 0.05, 'let'], ['N', 9.9, 11.4, 2.75, 3.2, 0.05, 'let'], ['W', 0.02, 0.73, 0, 2.9, 0.14, 'papers'], ['N', 15.42, 16.12, 0, 2.9, 0.14, 'papers'], ['N', 8.45, 9.45, 0, 2.9, 0.14, 'papers2'],
    ['N', 2.95, 4.25, 3.65, 4.65, 0.16, 'round', 0.4], ['N', 0.6, 8, 2.96, 3.33, 2.93, 'tent', 0.35]],
  pictures: { arched: [116, 214, arched], pilasters: [104, 168, pilastered(false)], open: [104, 168, pilastered(true)], simple: [64, 116, simple], island: [520, 71, island], buns: [380, 183, buns],
    valance: [530, 27, (g, w, h) => { ground(g, w, h, '#191818'); for (const x of [0.12, 0.86]) says(g, 'COFFEE ISLAND', w * x, h * 0.54, w * 0.2, 'tight', 19, '#f0f0ee'); }], shut1: [300, 249, sprayed('#4687b0', '#2b3444', 21)], shut2: [290, 253, sprayed('#5b8fae', '#2c3428', 35, '#6f8152')], shut3: [240, 278, sprayed('#4d4f53', '#8d8d89', 49)], shut4: [250, 260, (g, w, h) => { ground(g, w, h, '#6d8f4a'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#3f7f8a'), f.addColorStop(0.4, '#88a23f'), f.addColorStop(1, '#4b6b36'), (g.fillStyle = f), g.fillRect(0, 0, w, h), piece(g, 14, h * 0.4, w - 40, h * 0.42, '#c9cbc4', '#2b2d2c', 118), (g.fillStyle = '#efece6'), g.fillRect(22, 34, 78, 24), (g.fillStyle = '#c4432f'), g.fillRect(120, 60, 52, 70), g.fillRect(180, 66, 44, 60), (g.fillStyle = 'rgba(0,0,0,.2)'); for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 1.5); }],
    bars: [240, 42, (g, w, h) => { ground(g, w, h, '#17191b'), (g.fillStyle = '#9c9c97'); for (let k = 0; k <= 9; k++) g.fillRect((k * w) / 9 - 2, 0, 5, h); g.fillRect(0, 0, w, 4); }], let: plate(170, 51, '#efece6', [['ΕΝΟΙΚΙΑΖΕΤΑΙ', 0.5, 'plain', 27, '#b03a35']]), papers: [80, 300, papers(17)], papers2: [110, 300, papers(83)],
    round: [130, 100, (g, w, h) => { ground(g, w, h, '#b06c2f'), (g.fillStyle = '#ecebe6'), g.beginPath(), g.arc(w / 2, h / 2, h * 0.47, 0, 7), g.fill(), says(g, 'Το καλαμάκι', w / 2, h * 0.38, h * 0.8, 'lady', 21, '#4b4a48'), says(g, 'της κυρά Σοφίας', w / 2, h * 0.62, h * 0.82, 'lady', 18, '#4b4a48'); }],
    tent: [690, 35, (g, w, h) => { ground(g, w, h, '#a35a35'), says(g, 'ΤΟ  Καλαμάκι της κυρά Σοφίας', w * 0.27, h * 0.5, w * 0.48, 'lady', 25, '#f4eee6'), says(g, 'Ψητοπωλείον', w * 0.88, h * 0.5, w * 0.2, 'lady', 24, '#f4eee6'); }] },
  glows: [['W', 10.3, 1.6, 3, 2.5, 1.8, 1], ['W', 15, 1.8, 3.4, 2.4, 2, 1.6], ['N', 4, 2, 3.2, 2.6, 1.8, 1]],
};

/* North east: Perfectoys under the cream block of flats */
const CREAM = 0xd8cbb0, PLUM = 0x3a2f32, G2 = 3.5, F2 = 3.15, Y2 = (k) => G2 + F2 * k;
const toyRing = [[31, -24.4, 0], [26.1, 0.8, 1], [11.1, -2.1, 1], [16, -27.3, 0]];
/** The name in its colours, on nothing but the colour of the wall. */
const perfectoys = (g, w, h) => { ground(g, w, h, '#3a2f32'); const cols = ['#6fc04a', '#6fc04a', '#6fc04a', '#6fc04a', '#6fc04a', '#6fc04a', '#e8622c', '#8bc34a', '#d23b3b', '#3f7fd0'], at = [0.06, 0.17, 0.265, 0.35, 0.44, 0.54, 0.64, 0.735, 0.845, 0.94]; [...'Perfectoys'].forEach((c, k) => says(g, c, w * at[k], h * (k === 6 ? 0.46 : 0.54), w * 0.13, 'round', h * (k === 6 ? 0.88 : 0.72), cols[k])); };
const playroom = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#c3dfe9'), f.addColorStop(1, '#8fb7cc'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(12);
  for (let k = 0; k < 40; k++) (g.fillStyle = 'rgba(90,140,170,.2)'), g.beginPath(), g.ellipse(w * r(), h * r(), 14, 9, r() * 3, 0, 7), g.fill();
  says(g, 'PERFECT', w * 0.42, h * 0.42, w * 0.56, 'plain', h * 0.17, '#5fae4b', 900), [...'Toys'].forEach((c, k) => says(g, c, w * (0.55 + 0.09 * k), h * 0.6, w * 0.12, 'round', h * 0.17, ['#e06a2c', '#8bc34a', '#c33a6a', '#3f7fd0'][k])), says(g, 'www.perfectoys.gr', w * 0.45, h * 0.86, w * 0.4, 'plain', h * 0.05, '#4c7f8c');
};
const bricks = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#0e5fb4'), f.addColorStop(1, '#1f86d8'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(44);
  for (let k = 0; k < 34; k++) { const x = w * r(), y = h * r(); if (Math.abs(y / h - 0.35) < 0.09) continue; g.save(), g.translate(x, y), g.rotate(r() * 6); (g.fillStyle = ['#f2c52c', '#d9452f', '#57b046', '#f0efe9', '#e98a2c', '#3cb0c8'][k % 6]), g.fillRect(-9, -5, 18, 10), g.fillRect(-4, -12, 8, 24), g.restore(); }
  says(g, 'playmobil', w * 0.5, h * 0.35, w * 0.62, 'round', h * 0.13, '#ffffff');
};
const racers = (g, w, h) => {
  ground(g, w, h, '#8f8f8d'), (g.fillStyle = '#b3261e'), g.beginPath(), g.moveTo(w * 0.45, 0), g.lineTo(w, 0), g.lineTo(w, h * 0.55), g.fill(), (g.fillStyle = '#6d6d6c'), g.fillRect(0, h * 0.75, w, h * 0.25);
  const car = (x, y, s, col, dark) => { g.save(), g.translate(x, y), g.rotate(0.12), g.scale(s, s), (g.fillStyle = col), g.beginPath(), g.moveTo(-60, 14), g.quadraticCurveTo(-62, -10, -30, -14), g.quadraticCurveTo(-12, -36, 18, -30), g.quadraticCurveTo(36, -14, 60, -6), g.quadraticCurveTo(68, 12, 56, 20), g.lineTo(-52, 20), g.fill(), (g.fillStyle = '#dfe6ea'), g.beginPath(), g.moveTo(-18, -15), g.quadraticCurveTo(-6, -30, 14, -26), g.lineTo(22, -12), g.fill(), (g.fillStyle = dark); for (const u of [-34, 36]) g.beginPath(), g.arc(u, 19, 12, 0, 7), g.fill(); (g.fillStyle = '#fff'), g.fillRect(-6, -4, 18, 12), g.restore(); };
  car(w * 0.62, h * 0.3, w / 210, '#cc2a20', '#1c1c1d'), car(w * 0.46, h * 0.68, w / 150, '#f0c21f', '#1c1c1d');
};
const toyshop = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#5a5550'), f.addColorStop(0.2, '#2c2a2b'), f.addColorStop(1, '#1c1b1c'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(66); (g.fillStyle = '#f4ecd6'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.08 + 0.19 * k), h * 0.07, w * 0.09, 4); for (const y of [0.42, 0.6, 0.78, 0.94]) { (g.fillStyle = '#8b8783'), g.fillRect(0, h * y, w, 3); for (let x = 4; x < w - 12; x += 13 + 9 * r()) (g.fillStyle = ['#d9452f', '#f2c52c', '#3f7fd0', '#57b046', '#e9e7e2', '#c33a8a'][Math.floor(6 * r())]), g.fillRect(x, h * y - 9 - 14 * r(), 10, 24); } (g.fillStyle = '#b7b9ba'); for (let k = 0; k <= 3; k++) g.fillRect((w * k) / 3 - 2, h * 0.14, 5, h); g.fillRect(0, h * 0.14, w, 4); };
const insure = (g, w, h, back, ink) => { ground(g, w, h, back), (g.fillStyle = '#20306e'), g.fillRect(h * 0.12, h * 0.12, h * 0.76, h * 0.76), (g.strokeStyle = '#f3f3f0'), (g.lineWidth = 5), g.beginPath(), g.moveTo(h * 0.2, h * 0.25), g.quadraticCurveTo(h * 0.7, h * 0.3, h * 0.6, h * 0.84), g.stroke(), (g.fillStyle = '#e8923a'), g.beginPath(), g.arc(h * 0.44, h * 0.62, h * 0.11, 0, 7), g.fill(), says(g, 'ΑΣΦΑΛΕΙΕΣ', w * 0.58, h * 0.36, w * 0.6, 'plain', h * 0.38, ink), says(g, 'ΑΣΦΑΛΙΣΤΙΚΟ ΠΡΑΚΤΟΡΕΙΟ', w * 0.58, h * 0.74, w * 0.66, 'plain', h * 0.2, ink); };
const toys = {
  name: 'viktoria toys', at: AT, seed: 6730, levels: 6, gf: G2, fh: F2, back: 1, first: 9, paint: CREAM, ring: toyRing,
  frames: { S: { wall: 1 }, W: { wall: 2 } }, storeys: { 1: [[9.2, 'blind'], [15.28, 'blind', { tint: 0xd9c08c }]], 2: [[25.67, 'blind']] },
  plain: [['S', 0, 9.2, -0.8, G2, 0, PLUM], ['S', 9.2, null, -0.8, G2, 0, 0x8d8576], ['W', 0, 8.3, -0.8, G2, 0, 0xb2a994], ['W', 8.3, 12.1, -0.8, G2, 0, 0xd5cfbf], ['W', 12.1, null, -0.8, G2, 0, PLUM]],
  panes: [['W', 0.3, 3.6, 0, 2.6, 0.04, SHOP, SMALL, 2], ['W', 4.2, 8, 0, 2.6, 0.04, SHOP, SMALL, 2], ['W', 9.2, 11, 0, 2.6, 0.04, DOOR]],
  boxes: [
    ['W', 12.15, 25.67, 2.55, 3.45, 0, 0.1, PLUM], ['S', 0, 9.15, 2.55, 3.45, 0, 0.1, PLUM], ['W', 8.4, 9.05, -0.4, 3.3, 0, 0.1, 0xddd8ca], ['W', 11.2, 12, -0.4, 3.3, 0, 0.1, 0xddd8ca], ['W', 8.4, 12, 2.75, 3.3, 0, 0.12, 0xddd8ca], ...[16.05, 19.85, 24].map((u) => ['W', u, u + 0.5, -0.6, 2.55, 0, 0.1, 0x443739]), ...[8.75, 11.45].map((u) => ['W', u, u + 0.2, 1.9, 2.4, 0.1, 0.3, 0x2a2725]),
    // vents of the shop on the side street
    ...storeys(11, (k) => [['S', 5.4, 8.3, 0.2 + 0.2 * k, 0.26 + 0.2 * k, 0, 0.03, 0x2a2224]]), ['S', 0.4, 1.8, 3.55, 4.2, 0, 0.12, 0x201d1d],
    ...storeys(3, (k) => [['W', 1.2, 3.9, Y2(k) - 0.05, Y2(k) + 0.14, 0, 0.95, 0xcfc1a5], ['W', 8.2, 12.9, Y2(k) - 0.05, Y2(k) + 0.14, 0, 0.95, 0xcfc1a5], ['W', 21.6, 24.5, Y2(k) - 0.05, Y2(k) + 0.14, 0, 0.95, 0xcfc1a5], ['S', 2.2, 6.3, Y2(k) - 0.05, Y2(k) + 0.14, 0, 1, 0xcfc1a5], ...[['W', 6.4], ['W', 14.9], ['W', 18.6], ['S', 1.1], ['S', 7.5]].map(([f, u]) => [f, u - 0.95, u + 0.95, Y2(k) + 0.78, Y2(k) + 0.88, 0, 0.14, 0xe0d6bf]), ...(k ? [['W', 7.45 + (k % 2) * 5.8, 8.15 + (k % 2) * 5.8, Y2(k) + 2, Y2(k) + 2.55, 0.02, 0.38, 0xe2dfd6]] : [])]),
    // the fourth floor comes out over the street, and so does the terrace over it
    ['W', 1.2, 3.9, Y2(3) - 0.05, Y2(3) + 0.14, 0, 1, 0xcfc1a5], ['W', 4.6, 20.8, Y2(3) - 0.1, Y2(3) + 0.18, 0, 1.3, 0xcfc1a5], ['W', 21.6, 24.5, Y2(3) - 0.05, Y2(3) + 0.14, 0, 1, 0xcfc1a5], ['S', 0.5, 9, Y2(3) - 0.1, Y2(3) + 0.18, 0, 1.3, 0xcfc1a5], ['W', 4.4, 21, Y2(4) - 0.1, Y2(4) + 0.18, -0.4, 1.25, 0xd9cdb3], ['S', 0.5, 9, Y2(4) - 0.1, Y2(4) + 0.18, -0.4, 1.2, 0xd9cdb3], ['W', 0, 4.4, Y2(4), Y2(4) + 0.75, -0.3, 0.05, CREAM], ['W', 21, 25.6, Y2(4), Y2(4) + 0.75, -0.3, 0.05, CREAM],
    ['W', 4.6, 20.8, 18.75, 18.85, -1.8, 0.1, 0xc8c3b6], ['S', 0.6, 8.8, 18.75, 18.85, -1.8, 0, 0xc8c3b6], ...storeys(5, (k) => [['W', 4.8 + k * 3.95, 4.9 + k * 3.95, Y2(4) + 0.18, 18.75, 0, 0.1, 0xd8d4c8]]), ...[0.8, 4.6, 8.4].map((u) => ['S', u, u + 0.1, Y2(4) + 0.18, 18.75, -0.12, -0.02, 0xd8d4c8]),
    // the neighbour's round balconies, on the same plot of the map
    ...storeys(4, (k) => [['S', 9.7, 14.9, Y2(k) + 0.1, Y2(k) + 0.95, 0, 0.75, 0xd4bb88], ['S', 10.3, 14.3, Y2(k) + 0.1, Y2(k) + 0.95, 0.75, 1.1, 0xd4bb88]]), ['S', 9.1, 9.25, -0.6, 16.2, 0, 0.1, 0xb9a57a],
  ],
  rails: [...storeys(3, (k) => [['W', 1.24, 3.86, Y2(k) + 0.14, 0.95, 0.9, 'bars', 0xb9b2a2], ['W', 8.24, 12.86, Y2(k) + 0.14, 0.95, 0.9, 'bars', 0xb9b2a2], ['W', 21.64, 24.46, Y2(k) + 0.14, 0.95, 0.9, 'bars', 0xb9b2a2], ['S', 2.24, 6.26, Y2(k) + 0.14, 0.95, 0.95, 'bars', 0xb9b2a2]]), ['W', 1.24, 3.86, Y2(3) + 0.14, 0.95, 0.95, 'bars', 0xc6c0b2], ['W', 4.64, 20.76, Y2(3) + 0.18, 0.95, 1.24, 'bars', 0xc6c0b2], ['W', 21.64, 24.46, Y2(3) + 0.14, 0.95, 0.95, 'bars', 0xc6c0b2], ['S', 0.54, 8.96, Y2(3) + 0.18, 0.95, 1.24, 'bars', 0xc6c0b2], ['W', 4.44, 20.96, Y2(4) + 0.18, 0.95, 1.2, 'bars', 0xc6c0b2], ['S', 0.54, 8.96, Y2(4) + 0.18, 0.95, 1.15, 'bars', 0xc6c0b2]],
  cloths: [['W', 0.1, 3.7, 3.2, 1.3, 0.65, 0x8f958c], ['W', 4, 8.2, 3.25, 1.4, 0.85, 0xc58d84], ['S', 2.3, 6.2, Y2(1) - 0.1, 1.2, 1, 0xd3c8b2], ['S', 0.2, 1.95, Y2(0) + 2.6, 0.7, 0.45, 0xcfc9bb], ['S', 6.7, 8.4, Y2(0) + 2.6, 0.7, 0.45, 0xcfc9bb], ['W', 14, 15.8, Y2(0) + 2.6, 0.7, 0.45, 0xcfc9bb], ['W', 17.6, 19.6, Y2(0) + 2.6, 0.7, 0.45, 0xcfc9bb],
    ['W', 5, 12.6, Y2(4) - 0.15, 0.6, 1.1, 0xe2e1da, 0.7], ['W', 13, 20.5, Y2(4) - 0.15, 0.3, 0.4, 0xe2e1da, 0.9], ['S', 0.7, 4.7, Y2(4) - 0.15, 0.6, 1.2, 0xe2e1da, 0.7], ['S', 4.9, 8.8, Y2(4) - 0.15, 0.6, 1.2, 0xe2e1da, 0.7]],
  boards: [['W', 12.4, 16, 0, 2.5, 0.05, 'playroom', 0.5], ['W', 16.6, 19.8, 0, 2.5, 0.05, 'bricks', 0.6], ['W', 20.4, 23.95, 0, 2.5, 0.05, 'toyshop', 0.8], ['S', 0.1, 2.6, 0, 2.5, 0.05, 'toyshop', 0.8], ['S', 3, 5.3, 0, 2.5, 0.05, 'racers', 0.4], ['W', 15.6, 18.9, 2.62, 3.4, 0.12, 'name', 0.9], ['S', 0.9, 4.2, 2.62, 3.4, 0.12, 'name', 0.9],
    ['W', 17.6, 22.6, 3.56, 4.38, 0.32, 'insure', 0.3], ['S', 2.35, 6.15, Y2(1) - 1.36, Y2(1) - 1.05, 1.24, 'awning'], ['S', 3.4, 5.4, Y2(0) + 0.25, Y2(0) + 0.95, 0.97, 'insure2', 0.2], ['S', 9.6, 15, 0, 2.9, 0.04, 'grille'],
    ...storeys(4, (k) => [...[['W', 6.4], ['W', 14.9], ['W', 18.6], ['S', 1.1], ['S', 7.5]].map(([f, u], n) => [f, u - 0.85, u + 0.85, Y2(k) + 0.88, Y2(k) + 2.45, 0.04, (n + k) % 3 ? 'shut' : 'half', (n + k * 2) % 5 ? 0 : 0.4]), ...[['W', 2.6], ['W', 9.7], ['W', 11.7], ['W', 23], ['S', 4.2]].map(([f, u], n) => [f, u - 0.75, u + 0.75, Y2(k) + 0.14, Y2(k) + 2.4, 0.04, (n * 2 + k) % 3 ? 'door' : 'open', (n + k) % 4 ? 0 : 0.45]), ...[10.7, 13.5].map((u, n) => ['S', u - 0.75, u + 0.75, Y2(k) + 0.3, Y2(k) + 2.4, 0.04, 'brown', (n + k) % 3 ? 0 : 0.4])])],
  pictures: { playroom: [330, 229, playroom], bricks: [300, 234, bricks], toyshop: [280, 224, toyshop], racers: [240, 260, racers], name: [330, 78, perfectoys], insure: [440, 72, (g, w, h) => insure(g, w, h, '#d9d9d6', '#25284a')], insure2: [180, 63, (g, w, h) => insure(g, w, h, '#26306a', '#eceef4')], awning: plate(360, 29, '#d3c8b2', [['ΑΣΦΑΛΕΙΕΣ   ΑΥΤΟΚΙΝΗΤΟΥ · ΥΓΕΙΑΣ · ΠΥΡΟΣ', 0.54, 'plain', 16, '#6c5a56']]), grille: [270, 145, (g, w, h) => { ground(g, w, h, '#3c3b39'), piece(g, 26, 34, 215, 74, '#c0b23c', '#4a2430', 27), slats(g, w, h, 6); }],
    shut: [84, 78, sash('#e4e0d4', 0.95, 1, '#d5d3ca')], half: [84, 78, sash('#e4e0d4', 0.5, 1, '#d5d3ca')], door: [74, 110, sash('#e4e0d4', 0.85, 1, '#d5d3ca')], open: [74, 110, sash('#e4e0d4', 0.1)], brown: [74, 104, sash('#7a5f45', 0.3, 1, '#8d7355')] },
  glows: [['W', 14, 1.6, 3.2, 2, 2.1, 2.2], ['W', 21, 1.6, 3.4, 2.3, 2.1, 1.8], ['S', 1.6, 1.6, 3, 2.3, 2.1, 1.8], ['W', 5.8, 1.4, 2.8, 2.2, 1.8, 1.2]],
};

/* Next to the blue house: the old one with the pierced parapet, empty behind its boards */
const PEACH = 0xc8ad89, LINE = 0xd6bf9f, G3 = 6.8, F3 = 4.5;
const oldRing = [[15.9, 46.2, 1], [1.8, 43.3, 1], [4.8, 28.8, 1], [8.6, 29.6, 2], [9, 27.8, 2], [16.3, 29.3, 2], [16, 30.9, 2], [18.9, 31.5, 0]];
const THREE = [3.3, 7.4, 11.5], PIERS = [[0, 1.7], [4.9, 6.1], [8.8, 10], [13.1, 14.81]];
const fourPanes = (g, w, h) => { ground(g, w, h, '#6d705f'), (g.fillStyle = '#343a36'); for (const x of [0.06, 0.54]) for (const y of [0.04, 0.37, 0.69]) g.fillRect(w * x, h * y, w * 0.4, h * 0.27); (g.fillStyle = 'rgba(150,158,140,.55)'), g.fillRect(w * 0.06, h * 0.04, w * 0.4, h * 0.92); };
const old = {
  name: 'viktoria old', at: AT, seed: 3317, levels: 3, gf: G3, fh: F3, back: 0, first: 9, paint: PEACH, ring: oldRing,
  frames: { S: { wall: 0 }, W: { wall: 1 }, N: { wall: 2 } }, storeys: blind(oldRing, 0, 1, 2), plain: ['W', 'N', 'S'].flatMap((f) => [[f, 0, null, 2.1, G3, 0, PEACH], [f, 0, null, -0.8, 2.1, 0, 0x9d9485]]), panes: [],
  boxes: [
    ...PIERS.map(([a, z]) => ['W', a, z, 15.8, 17.5, -0.4, 0.05, PEACH]), ...PIERS.map(([a, z]) => ['W', a - 0.08, z + 0.08, 17.5, 17.68, -0.48, 0.14, LINE]), ['W', 0, 14.81, 15.8, 16.95, -0.4, 0, PEACH], ['W', 0, 14.81, 16.95, 17.08, -0.45, 0.08, LINE], ...[5.9, 9.8].map((u) => ['W', u, u + 0.06, G3 + 0.2, 15.6, 0, 0.03, 0xab9170]),
    ...THREE.flatMap((u) => [-0.75, -0.4, -0.05, 0.3, 0.65].map((d) => ['W', u + d, u + d + 0.16, 16.15, 16.85, 0, 0.02, 0x4c4032])), ...THREE.flatMap((u) => [['W', u - 0.85, u + 0.85, 11.95, 12.05, 0, 0.12, LINE], ['W', u - 0.95, u + 0.95, 5.6, 5.8, 0, 0.14, LINE]]),
    ['W', 2.2, 12.6, 6.75, 7, 0, 1.1, LINE], ...[2.5, 6, 8.6, 12].map((u) => ['W', u, u + 0.28, 6.1, 6.75, 0, 0.7, LINE]), ['W', 0.7, 1.95, 2.4, 6.1, 0.02, 0.16, 0xd3d1c9], ...[3.2, 3.8, 4.4, 5, 5.6].map((y) => ['W', 2.1, 14.81, y, y + 0.05, 0, 0.02, 0xa68e6e]),
  ],
  rails: [['W', 2.25, 12.55, 7, 1, 1.04, 'ornate', 0x2b2a28]],
  sweeps: [[15.55, 0.4, 0.3], [14.2, 0.12, 0.14], [6.35, 0.12, 0.2], [2.05, 0.1, 0.16]].map(([y, o, h]) => ({ path: [['N', 0], ['N'], ['W'], ['S', null]], col: LINE, profile: [[0, y - 0.08], [o, y], [o, y + h], [0, y + h + 0.05]] })),
  boards: [...THREE.flatMap((u) => [['W', u - 0.7, u + 0.7, 12.05, 14.1, 0.04, 'panes'], ['W', u - 0.75, u + 0.75, 7.02, 10.1, 0.04, 'panes'], ['W', u - 0.75, u + 0.75, 2.5, 5.6, 0.04, 'board']]), ['W', 0.02, 5.2, -0.2, 2, 0.03, 'wall1'], ['W', 5.2, 10.2, -0.2, 2, 0.03, 'wall2'], ['W', 10.2, 14.79, -0.2, 2, 0.03, 'wall1'], ['N', 0.4, 1.7, 7.1, 10, 0.04, 'dark'], ['N', 0.4, 1.7, 2.6, 5.6, 0.04, 'dark']],
  pictures: { panes: [78, 160, fourPanes], board: [80, 165, (g, w, h) => { ground(g, w, h, '#8e8a7e'), (g.fillStyle = '#4f524e'), g.fillRect(w * 0.1, h * 0.05, w * 0.8, h * 0.25), (g.fillStyle = '#a7a498'), g.fillRect(w * 0.1, h * 0.34, w * 0.8, h * 0.6); }], dark: [60, 130, (g, w, h) => (ground(g, w, h, '#3b352d'), (g.fillStyle = '#221f1b'), g.fillRect(6, 6, w - 12, h * 0.7))],
    wall1: [420, 178, (g, w, h) => { ground(g, w, h, '#a29a8b'); const r = dice(5); piece(g, 20, 8, 200, 62, '#a4c233', '#26301a', 73); for (let k = 0; k < 15; k++) (g.fillStyle = ['#ddd9cf', '#2d2c2f', '#c4574a', '#cfcac0', '#4a4a50'][k % 5]), g.fillRect(8 + k * 27, 84 + 8 * r(), 24, 42); tags(g, w, h, ['#2a282a', '#33333c'], 91, 5, 4); }],
    wall2: [400, 176, (g, w, h) => { ground(g, w, h, '#a8a091'), (g.fillStyle = '#7b5b40'), g.fillRect(24, 30, 92, 146), tags(g, w, h, ['#7a3f30', '#2a282a', '#3f5a86'], 39, 5, 5); }] },
};

// all pictures share one canvas, so a brush that goes over the edge would paint on somebody else's wall
for (const { pictures } of [blue, toys, old]) for (const p of Object.values(pictures)) { const draw = p[2]; p[2] = (g, w, h) => { g.save(), g.beginPath(), g.rect(0, 0, w, h), g.clip(), draw(g, w, h), g.restore(); }; }
/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_19': { 3314: blue, 6730: toys, 3317: old } };
