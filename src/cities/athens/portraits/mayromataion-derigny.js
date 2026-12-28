// Μαυροματαίων with Δεριγνύ, measured on panoramas and photographs of 2022 and 2023 (Mapillary 1617059015363132, 1268856717206271, 195428742863915, 1434551243708013, 3153916184908206, 215325028053574, 1012340626841973, 1915643941968270, 863403781296982, 1073845043499648, 1698864387205897)
// that tools/fronts-flat.py straightened; the trees in the east also on 430402349228323. See src/world/portrait.js for what the numbers are. The two houses south of Δεριγνύ stand three metres behind the line that the map gives them: a garden with a fence is there.
import { BIG, DOOR, OFFICE, ground, plate } from './draw.js';

const AT = [-150, -2108];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const long = (ring, i) => { const [a, b] = [ring[i], ring[(i + 1) % ring.length]]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
const up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
const rect = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
/** Unreadable strokes of a pen. */
function tags(g, w, h, inks, seed, n, thick = 3) {
  const r = dice(seed); g.lineCap = g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    let x = (w * (k + 0.3 * r())) / n, y = h * (0.3 + 0.4 * r());
    g.strokeStyle = inks[k % inks.length], g.lineWidth = thick * (0.6 + 0.7 * r()), g.beginPath(), g.moveTo(x, y);
    for (let q = 0; q < 6; q++) { const X = x + (w / n) * 0.2 * r(), Y = h * (0.12 + 0.76 * r()); g.quadraticCurveTo(x + 9, Y, X, (y + Y) / 2), (x = X), (y = Y); }
    g.stroke();
  }
}
/** Fat letters that say nothing: bends and strokes thrown together. */
const SHAPES = [[[0.8, 0.15], [0.2, 0.2], [0.25, 0.5], [0.8, 0.55], [0.7, 0.9], [0.15, 0.85]], [[0.15, 0.95], [0.45, 0.05], [0.85, 0.95], [0.65, 0.62], [0.3, 0.62]], [[0.5, 0.08], [0.12, 0.45], [0.45, 0.92], [0.88, 0.55], [0.55, 0.1]], [[0.2, 0.05], [0.25, 0.95], [0.3, 0.5], [0.85, 0.1], [0.45, 0.5], [0.9, 0.95]], [[0.85, 0.1], [0.2, 0.12], [0.25, 0.5], [0.7, 0.48], [0.25, 0.55], [0.2, 0.9], [0.9, 0.88]], [[0.1, 0.15], [0.35, 0.9], [0.55, 0.35], [0.7, 0.9], [0.95, 0.05]]];
function piece(g, x, y, w, h, fill, line, seed) {
  const r = dice(seed * 7919 + 11), n = Math.max(3, Math.round(w / h / 0.8)), d = w / n, cut = up(n, () => [{ s: Math.floor(r() * 997), t: 0.3 * (r() - 0.5), q: 0.16 * r(), p: up(7, () => [0.14 * (r() - 0.5)]) }]);
  const all = (dx = 0) => cut.forEach(({ s, t, q, p }, k) => { g.beginPath(); SHAPES[(s + k) % 6].forEach(([a, b], i) => { const X = x + dx + d * (k - 0.06 + 1.1 * (a + p[i] + t * (0.5 - b))), Y = y + dx + h * (0.12 + q + (0.74 - q) * (b + p[6 - i] * 0.6)); i ? g.lineTo(X, Y) : g.moveTo(X, Y); }), g.stroke(); });
  g.lineCap = g.lineJoin = 'round', (g.strokeStyle = line), (g.lineWidth = h * 0.27), all(h * 0.035), all(), (g.strokeStyle = fill), (g.lineWidth = h * 0.17), all(), (g.strokeStyle = 'rgba(255,255,255,.35)'), (g.lineWidth = h * 0.025), all(-h * 0.03);
}
/** Damp and soot running down. */
const dirt = (g, w, h, seed, n) => { const r = dice(seed); for (let k = 0; k < n; k++) { const x = w * r(), y = h * r(), l = h * (0.1 + 0.4 * r()), f = g.createLinearGradient(0, y, 0, y + l); f.addColorStop(0, `rgba(48,38,32,${0.12 + 0.22 * r()})`), f.addColorStop(1, 'rgba(48,38,32,0)'), (g.fillStyle = f), g.fillRect(x, y, w * 0.05 * (0.4 + r()), l); } };
const painted = (back, seed, parts, inks) => (g, w, h) => { ground(g, w, h, back), dirt(g, w, h, seed, 14); for (const [x, y, a, b, fill, line] of parts) piece(g, w * x, h * y, w * a, h * b, fill, line, seed + Math.round(9 * x)); tags(g, w, h, inks, seed + 3, Math.max(3, Math.round(w / 90)), 2.5); };

/** The fronts in Μαυροματαίων south of the crossing were measured from their right end, the one near it: this counts their metres from the left, as a portrait has them. */
const fromRight = (p, f, len) => { for (const list of ['panes', 'boxes', 'rails', 'boards']) p[list] = p[list].map((e) => (e[0] === f ? [f, len - e[2], len - e[1], ...e.slice(3)] : e)); return { ...p, street: p.street.map((e) => (e[1] === f ? [e[0], f, len - e[2], ...e.slice(3)] : e)) }; };

/* North west: the mansion with arched windows, its ochre panels and deep eaves, behind a walkway of planks */
const STUCCO = 0x8f7f6f, OCHRE = '#b08d45', FOOT = 0x6f6251, G1 = 6.8, T0 = 13.4;
const manorRing = [[-22.9, -28.9, 2], [-16.4, -27.6, 2], [-16.9, -25.2, 2], [-8.9, -23.5, 1], [-9.6, -20, 2], [-6.7, -19.35, 1], [-8.9, -8.6, 1], [-26.4, -12.2, 0]];
const S1 = long(manorRing, 6), E1 = long(manorRing, 5);
/** The head of an arch over a pane that is square, in the colours of the wall round it, which is painted along. */
const arched = (wall, wide, shut) => (g, w, h) => {
  ground(g, w, h, wall); const r = (w * wide) / 2, c = w / 2, frame = (q, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo(c - q, h), g.lineTo(c - q, r + (w * (1 - wide)) / 2), g.arc(c, r + (w * (1 - wide)) / 2, q, Math.PI, 0), g.lineTo(c + q, h), g.fill(); };
  frame(w * 0.49, '#6f6153'), frame(r + 3, '#a19282'), frame(r, '#e4e2dc'), frame(r - 4, '#57646b');
  g.save(), g.beginPath(), g.arc(c, w / 2, r - 4, Math.PI, 0), g.lineTo(c + r - 4, h), g.lineTo(c - r + 4, h), g.clip();
  if (shut) { rect(g, 0, 0, w, h * shut, '#5d4037'), (g.fillStyle = 'rgba(20,12,8,.4)'); for (let y = 3; y < h * shut; y += 5) g.fillRect(0, y, w, 1.5); }
  else { (g.fillStyle = '#e4e2dc'); for (const x of [0.33, 0.5, 0.67]) g.fillRect(w * x - 1.5, 0, 3, h); for (let y = h * 0.2; y < h; y += h * 0.15) g.fillRect(0, y, w, 2.5); }
  g.restore(), rect(g, c - 2, h * (shut || 0), 4, h, '#e4e2dc');
};
const panel = (g, w, h) => { ground(g, w, h, OCHRE), dirt(g, w, h, 5, 10), (g.fillStyle = '#3e3126'); for (let y = 0; y < h; y += h / 15) g.fillRect(0, y, w, 2); };
const crumbled = (g, w, h) => { panel(g, w, h); const r = dice(9); for (let k = 0; k < 22; k++) (g.fillStyle = ['#7b7066', '#8d8172', '#6c6057'][k % 3]), g.beginPath(), g.ellipse(w * (0.35 + 0.65 * r()), h * r(), w * 0.24 * r() + 6, h * 0.05 * r() + 6, r() * 3, 0, 7), g.fill(); };
const frieze = (g, w, h) => { ground(g, w, h, '#7d6d5c'), (g.strokeStyle = '#5b4c3f'), (g.lineWidth = 3); const d = h * 0.9; for (let x = d / 2; x < w; x += d) for (const q of [0.38, 0.22]) g.beginPath(), g.arc(x, h * 0.5, d * q, 0, 5), g.stroke(); (g.strokeStyle = '#a09080'), (g.lineWidth = 1.5); for (let x = d / 2; x < w; x += d) g.beginPath(), g.arc(x + 2, h * 0.5 - 2, d * 0.38, 3, 6), g.stroke(); rect(g, 0, 0, w, 3, '#97897a'), rect(g, 0, h - 3, w, 3, '#53463b'); };
const manor = {
  name: 'mayromataion-derigny manor', at: AT, seed: 4925, levels: 2, gf: G1, fh: 5, back: 0, first: 9, paint: STUCCO, ring: manorRing, worn: { S: 0.75, E: 0.75 },
  frames: { S: { wall: 6 }, E: { wall: 5 } }, storeys: { 6: [[T0, 'blind'], [S1, 'blind', { tint: 0xa5866f }]], 5: [[E1, 'blind', { tint: 0xb58f72 }]] },
  plain: [['S', 0, T0, 2.9, G1, 0, STUCCO], ['S', 0, T0, -0.8, 2.9, 0, FOOT], ['S', T0, null, -0.8, G1, 0, 0xa0826c], ['E', 0, null, -0.8, G1, 0, 0xad896d]],
  panes: [
    ['S', 1.7, 3.1, 7.4, 10.4, 0.05, BIG, OFFICE, 2, 1], ['S', 7, 8.2, 8.5, 10.7, 0.05, BIG, OFFICE, 2, 1], ['S', 9, 10.2, 8.5, 10.7, 0.05, BIG, OFFICE, 2, 1],
    ['S', 15.15, 16.55, 0.3, 3.8, 0.1, DOOR], ['S', 8.7, 10, 0, 2.5, 0.05, DOOR],
  ],
  boxes: [
    // the part with the stairs is higher than the rest
    ['S', T0, S1, 11.75, 13.35, -8, 0, 0xa5866f],
    ...[[1.7, 3.1, 7.4, 10.4], [7, 8.2, 8.5, 10.7], [9, 10.2, 8.5, 10.7]].flatMap(([a, z, y, t]) => [['S', a - 0.25, a, y, t, 0, 0.14, 0x9d8d7c], ['S', z, z + 0.25, y, t, 0, 0.14, 0x9d8d7c], ['S', a - 0.3, z + 0.3, t, t + 0.35, 0, 0.2, 0x7f7060]]), ['S', 6.6, 10.6, 8.25, 8.45, 0, 0.18, 0x9d8d7c],
    ['S', 7, 8.2, 9.9, 10.68, 0.06, 0.12, 0x6a4038], ['S', 9, 10.2, 10, 10.68, 0.06, 0.12, 0x6a4038], ...[[6.85, 7.75], [8.95, 9.9], [5.2, 6.1]].map(([a, z], k) => ['S', a, z, k > 1 ? 3.5 : 7.55, k > 1 ? 4 : 8.25, 0.08, 0.5, 0xd9d8d2]),
    ['S', 0, T0, 6.75, 6.95, 0, 0.12, 0x7f7060], ['S', 0.1, 0.45, 2.9, 11.6, 0, 0.12, 0x86786a], ['S', T0 - 0.12, T0, 0, 11.7, 0.05, 0.18, 0x4c4a48],
    ...up(17, (k) => [['S', 0.35 + 0.78 * k, 0.53 + 0.78 * k, 11.62, 11.86, 0.05, 1.05, 0x3a2c25]]), ...up(6, (k) => [['S', T0 + 0.3 + 0.78 * k, T0 + 0.48 + 0.78 * k, 13.12, 13.36, 0.05, 1.05, 0x3a2c25]]), ...up(13, (k) => [['E', 0.3 + 0.8 * k, 0.48 + 0.8 * k, 13.12, 13.36, 0.05, 1.05, 0x3a2c25]]), ['E', 0, E1, 11.75, 13.35, -4, 0, 0xb58f72],
    // the marble door
    ['S', 14.4, 15.15, -0.5, 4.9, 0, 0.35, 0xc9c5bc], ['S', 16.55, 17.3, -0.5, 4.9, 0, 0.35, 0xc9c5bc], ['S', 14.4, 17.3, 3.85, 5.6, 0, 0.3, 0xc3bfb5], ['S', 14.25, 17.45, 5.6, 5.85, 0, 0.5, 0xcfcbc2], ['S', 14.6, 17.1, -0.5, 0.3, 0, 0.9, 0xb7b3aa],
    // planks on pipes, that keep off what falls
    ['S', 0.3, 14.2, 2.95, 3.07, 0.15, 1.75, 0x8a7a62], ...[0.5, 3.9, 7.3, 10.7, 14].flatMap((u) => [['S', u, u + 0.08, -0.5, 4.2, 1.6, 1.68, 0x7a3a30], ['S', u, u + 0.08, -0.5, 3, 0.35, 0.43, 0x7a3a30]]), ['S', 0.3, 14.2, 1.1, 1.17, 1.6, 1.67, 0x7a3a30], ['S', 0.3, 14.2, 2.6, 2.67, 1.6, 1.67, 0x7a3a30], ['S', 0.3, 14.2, 4.1, 4.17, 1.6, 1.67, 0x7a3a30],
    // the wall of the garden
    ['E', 0, E1 + 3, -0.6, 0.95, 1.7, 1.95, 0xb3a999], ...[0, 3.3, 6.6, 9.9, 13.3].map((u) => ['E', u, u + 0.5, -0.6, 2.1, 1.6, 2.05, 0xc2b9aa]), ['S', S1 + 0.02, S1 + 1.75, -0.6, 0.95, -0.5, -0.25, 0xb3a999],
  ],
  rounds: [['S', 2.3, 0, 1.55, 7.15, 7.32, 0x7a6d60, -90, 90], ['S', 2.3, 0, 1.2, 6.95, 7.15, 0x6d6156, -90, 90], ['S', 2.3, 0, 1.45, 3.3, 3.45, 0x7a6d60, -90, 90]],
  rails: [['S', 0.3, 14.2, 3.07, 0.95, 1.72, 'net', 0x4f9c82], ['S', 1.2, 3.4, 7.32, 0.95, 1.45, 'ornate', 0x2a2a2c], ['S', 0.8, 3.8, 7.32, 0.95, 0.8, 'ornate', 0x2a2a2c], ['E', 0.5, 13.3, 0.95, 1.1, 1.82, 'bars', 0x3a4238]],
  sweeps: [
    { path: [['S', -0.1], ['S', T0]], col: 0x43352d, profile: [[0, 11.55], [1.2, 11.95], [1.2, 12.1], [0, 12.4]] },
    { path: [['S', T0 - 0.6], ['S'], ['E', E1]], col: 0x43352d, profile: [[0, 13.05], [1.2, 13.45], [1.2, 13.6], [0, 13.95]] },
  ],
  boards: [
    ['S', 4.05, 6, 3.2, 10.45, 0.05, 'panel'], ['S', 11.2, 13.15, 3.2, 10.45, 0.05, 'crumbled'], ['S', 3.5, 6.55, 10.5, 11.4, 0.05, 'frieze'], ['S', 10.7, 13.2, 10.5, 11.4, 0.05, 'frieze'], ['S', 0.1, 1.2, 10.5, 11.4, 0.13, 'frieze'],
    ['S', 1.3, 3.3, 3.45, 6.6, 0.05, 'archA', 0.12], ['S', 6.8, 8.4, 3.75, 6.5, 0.05, 'archB'], ['S', 8.8, 10.4, 3.75, 6.5, 0.05, 'archC', 0.12],
    ['S', 14.75, 16.95, 6.3, 10, 0.05, 'archD', 0.1], ['S', 14.4, 15.8, 11.35, 12.75, 0.05, 'twin'], ['S', 15.85, 17.25, 11.35, 12.75, 0.05, 'twin'],
    ['E', 2, 4.2, 6.3, 10, 0.05, 'archD', 0.1], ['E', 6.3, 8.5, 6.3, 10, 0.05, 'archD'], ['E', 1.7, 3.1, 11.35, 12.75, 0.05, 'twin'], ['E', 3.15, 4.55, 11.35, 12.75, 0.05, 'twin'], ['E', 6, 7.4, 11.35, 12.75, 0.05, 'twin'], ['E', 7.45, 8.85, 11.35, 12.75, 0.05, 'twin'],
    ['S', 0.4, 8.5, -0.2, 2.9, 0.04, 'footA'], ['S', 10.1, 13.35, -0.2, 2.9, 0.04, 'footB'], ['E', 0.55, 6.6, -0.05, 0.93, 1.97, 'red'], ['E', 7.1, 13.2, -0.05, 0.93, 1.97, 'white'],
  ],
  pictures: {
    panel: [120, 430, panel], crumbled: [120, 430, crumbled], frieze: [240, 70, frieze], archA: [150, 236, arched('#8a7b6b', 0.76, 0.24)], archB: [120, 206, arched('#8a7b6b', 0.76, 0.62)], archC: [120, 206, arched('#8a7b6b', 0.76, 0.2)], archD: [150, 252, arched('#a4866f', 0.68)], twin: [84, 84, arched('#a4866f', 0.7)],
    footA: [500, 190, (g, w, h) => { ground(g, w, h, '#6d604f'), (g.fillStyle = 'rgba(50,38,28,.5)'); for (let y = 0; y < h; y += h / 7) g.fillRect(0, y, w, 2); dirt(g, w, h, 21, 20), rect(g, w * 0.14, h * 0.24, w * 0.2, h * 0.76, '#4c3a30'), rect(g, w * 0.16, h * 0.42, w * 0.16, h * 0.44, '#8c2a31'), piece(g, w * 0.16, h * 0.46, w * 0.16, h * 0.32, '#d9cfc4', '#7a1f28', 23), rect(g, w * 0.7, h * 0.28, w * 0.13, h * 0.42, '#3b2f28'), tags(g, w, h, ['#9c3f45', '#3a5f66', '#2a2624'], 25, 4, 2.5); }],
    footB: [220, 190, painted('#6f624f', 31, [[0.02, 0.2, 0.96, 0.5, '#33747a', '#22363a']], ['#b0424e', '#2a2624'])], red: [430, 70, painted('#b0a696', 37, [[0.02, 0.08, 0.6, 0.86, '#b3232f', '#28181a'], [0.68, 0.14, 0.3, 0.76, '#b9b4ab', '#2a2a2e']], ['#22242a'])], white: [430, 70, painted('#b0a696', 43, [[0.3, 0.1, 0.5, 0.8, '#9a4d43', '#231c1c']], ['#22242a', '#5a3a5c'])],
  },
  street: [['clear', 'E', 4, 2, 6, 'tree'], ['thicket', 'E', 1.8, 0.7, 0.75], ['thicket', 'E', 4.8, 0.7, 0.8], ['thicket', 'E', 7.8, 0.7, 0.8], ['thicket', 'E', 10.6, 0.7, 0.8]],
};

/** East of Μαυροματαίων stands no house: the frame M is the painted wall there, from north to south, and only its trees and bollards are put up.
    The wall itself is further from every house than a portrait may reach. Z is where the metres of 1073845043499648 begin on it. */
const Z = 13.8, LONG = 52;

/* South west: a house of four storeys that has been left to itself, walled up below, behind the fence of its garden */
const TAN = 0xbf9f82, BONE = 0xcabfae, G2 = 6.6, F2 = 3.6, NEW = [-16.52, 2], PARTY = [-18.82, 12.43];
const emptyRing = [[-30.4, -1.1, 1], [...NEW, 1], [...PARTY, 0], [-25.5, 11.2, 2], [-27.9, 10.5, 2], [-27.3, 8, 2], [-31.7, 6.9, 0]];
const N2 = long(emptyRing, 0), E2 = long(emptyRing, 1);
const louvre = (g, w, h) => { ground(g, w, h, '#231f1d'); for (const x of [0.04, 0.53]) { rect(g, w * x, h * 0.03, w * 0.43, h * 0.97, '#776f66'), (g.fillStyle = 'rgba(28,24,20,.6)'); for (let y = 8; y < h - 4; y += 6) g.fillRect(w * (x + 0.05), y, w * 0.33, 2.5); } dirt(g, w, h, 3, 6); };
const bricked = (g, w, h) => { ground(g, w, h, '#a59a8d'); const r = dice(8); for (let y = 0, k = 0; y < h; y += h / 11, k++) for (let x = k % 2 ? -14 : 0; x < w; x += 28) rect(g, x + 1, y + 1, 26, h / 11 - 2, ['#8f857b', '#9b9187', '#867b70', '#a3988b'][Math.floor(4 * r())]); };
const AXE = [1.6, 5.1, 8.7], AXN = [1.5, 4.1, 6.8, 9.8, 12.8];
/** A window of the empty house with the pale band that goes up beside it. */
const framed = (f, u, y, h, w = 1.15) => [[f, u - w / 2 - 0.3, u - w / 2, y - 0.1, y + h + 0.15, 0, 0.12, BONE], [f, u + w / 2, u + w / 2 + 0.3, y - 0.1, y + h + 0.15, 0, 0.12, BONE], [f, u - w / 2, u + w / 2, y + h, y + h + 0.15, 0, 0.12, BONE], [f, u - w / 2 - 0.3, u + w / 2 + 0.3, y - 0.3, y - 0.1, 0, 0.22, BONE]];
const ledge = (f, a, z, y, out) => [[f, a, z, y - 0.18, y, 0, out, 0xa39786], [f, a + 0.3, a + 0.55, y - 0.6, y - 0.18, 0, out * 0.7, 0x988c7c], [f, z - 0.55, z - 0.3, y - 0.6, y - 0.18, 0, out * 0.7, 0x988c7c]];
const empty = fromRight({
  name: 'mayromataion-derigny empty', at: AT, seed: 3743, levels: 3, gf: G2, fh: F2, back: 0, first: 9, paint: TAN, ring: emptyRing, worn: 0.85,
  frames: { N: { wall: 0 }, E: { wall: 1 }, M: { wall: 1, from: [30.2 + Z, 28.3], to: [30.2 + Z - LONG, 28.3] } }, storeys: { 0: [[N2, 'blind']], 1: [[E2, 'blind']] },
  plain: [['N', 0, null, -0.8, G2, 0, 0x9b8d77], ['E', 0, null, -0.8, G2, 0, 0xc6bdae]],
  panes: [],
  boxes: [
    ...AXE.flatMap((u) => [...framed('E', u, 10.1, 2.2), ...framed('E', u, 7.15, 1.75), ...framed('E', u, 3.2, 2)]), ...AXN.flatMap((u) => [...framed('N', u, 10.1, 2.2), ...framed('N', u, 7.15, 1.75)]),
    ...ledge('E', 0.4, 2.9, 9.7, 1.1), ...ledge('E', 7.4, 10, 9.7, 1.1), ...ledge('N', 11.5, 14.1, 9.7, 1.1), ...ledge('N', 4.6, 11.2, 6.95, 1.15), ...ledge('N', 0.4, 2.7, 9.7, 1.1),
    ['E', 0, E2, 6.3, 6.5, 0, 0.14, BONE], ['N', 0, N2, 6.3, 6.5, 0, 0.14, BONE], ['E', 0, E2, 12.65, 13.15, 0, 0.1, 0xa8937c], ['N', 0, N2, 12.65, 13.15, 0, 0.1, 0xa8937c],
    // the attic, that stands back from the corner
    ['E', 3.3, E2, 13.8, 16, -11.5, -0.35, 0xb99b80], ['E', 3.1, E2 + 0.1, 15.75, 16.1, -11.7, 0.15, 0xa09382], ['E', 0, 3.3, 13.8, 14.5, -0.35, -0.05, 0xa89a87], ['N', 11.2, N2, 13.8, 14.5, -0.35, -0.05, 0xa89a87],
    // the porch, with a terrace on it
    ['E', -0.6, 4.6, 6.2, 6.75, 0.02, 2.4, 0xc4bbac], ['E', -0.5, -0.05, -0.6, 6.2, 1.85, 2.3, 0xcfc7b9], ['E', 4.05, 4.5, -0.6, 6.2, 1.85, 2.3, 0xcfc7b9], ['E', 4.1, 4.5, 6.75, 7.9, 1.95, 2.35, 0xc4bbac], ['E', -0.55, -0.15, 6.75, 7.9, 1.95, 2.35, 0xc4bbac],
    // the fence round the garden, on the line of the pavement
    ['E', -0.4, E2, -0.6, 0.75, 2.95, 3.15, 0xbdb4a6], ...[-0.45, 2.3, 5.05, 7.8].map((u) => ['E', u, u + 0.5, -0.6, 2.75, 2.85, 3.3, 0xc9c1b4]), ...[[0.05, 2.3], [2.8, 5.05], [5.55, 7.8], [8.3, E2]].map(([a, z]) => ['E', a, z, 0.75, 2.4, 3, 3.06, 0x25292a]),
    ['N', -3.1, 0, -0.6, 1.2, -0.3, -0.05, 0xc3bbae], ...[-3, -1.5].map((u) => ['N', u + 0.35, u + 1.4, 1.2, 2.4, -0.2, -0.14, 0x25292a]),
    // the scaffold in Δεριγνύ
    ['N', 1, 13.6, 3.45, 3.56, 0.1, 1.35, 0x83745e], ...[1, 4.1, 7.2, 10.3, 13.5].map((u) => ['N', u, u + 0.08, -0.5, 4.5, 1.25, 1.33, 0x8c4436]), ['N', 1, 13.6, 1, 1.07, 1.25, 1.32, 0x8c4436], ['N', 1, 13.6, 2.2, 2.27, 1.25, 1.32, 0x8c4436],
  ],
  rails: [['E', 0.4, 2.9, 9.7, 0.95, 1.05, 'ornate', 0x34302e], ['E', 7.4, 10, 9.7, 0.95, 1.05, 'ornate', 0x34302e], ['N', 11.5, 14.1, 9.7, 0.95, 1.05, 'ornate', 0x34302e], ['N', 0.4, 2.7, 9.7, 0.95, 1.05, 'ornate', 0x34302e], ['N', 4.6, 11.2, 6.95, 0.95, 1.1, 'ornate', 0x34302e], ['E', -0.15, 4.1, 6.75, 0.95, 2.15, 'ornate', 0x34302e],
    ['E', 7.5, 9.9, 9.2, 1.1, 1.14, 'net', 0x1f9068], ['E', 0.2, 2.6, 6.9, 1.3, 2.25, 'net', 0x23a072], ['N', 1, 13.6, 3.56, 0.9, 1.3, 'net', 0x3f9a78]],
  sweeps: [{ path: [['E', 0], ['E'], ['N', N2]], col: 0xa39684, profile: [[0, 13.15], [0.3, 13.25], [0.75, 13.5], [0.75, 13.75], [0, 13.85]] }],
  boards: [
    ...AXE.flatMap((u, k) => [['E', u - 0.57, u + 0.57, 10.1, 12.3, 0.05, 'louvre'], ['E', u - 0.57, u + 0.57, 7.15, 8.9, 0.05, 'louvre'], ['E', u - 0.57, u + 0.57, 3.2, 5.2, 0.05, k ? 'bricked' : 'louvre']]), ...AXN.flatMap((u, k) => [['N', u - 0.57, u + 0.57, 10.1, 12.3, 0.05, 'louvre'], ['N', u - 0.57, u + 0.57, 7.15, 8.9, 0.05, k % 2 ? 'louvre' : 'bricked']]),
    ...[4.7, 8.2].map((u) => ['E', u, u + 1.3, 14.4, 15.4, -0.32, 'pair']),
    ['N', 0.1, 6, 0, 3.3, 0.04, 'lowA'], ['N', 6, 14.2, 0, 3.3, 0.04, 'lowB'], ['N', -3, -0.1, -0.1, 1.15, -0.03, 'vine'], ['E', 0.05, 5.05, -0.1, 0.72, 3.17, 'gardenA'], ['E', 5.55, E2, -0.1, 0.72, 3.17, 'gardenB'], ['N', 1, 3.8, 4.7, 6.2, 0.05, 'tag'],
  ],
  pictures: {
    louvre: [84, 160, louvre], bricked: [90, 140, bricked], pair: [90, 70, (g, w, h) => { ground(g, w, h, '#a8937c'), rect(g, 0, 0, w * 0.43, h, '#2a2624'), rect(g, w * 0.57, 0, w * 0.43, h, '#2a2624'), rect(g, w * 0.2, 0, 3, h, '#8d8377'), rect(g, w * 0.78, 0, 3, h, '#8d8377'); }],
    lowA: [340, 190, painted('#93866f', 51, [[0.04, 0.5, 0.5, 0.36, '#c7bfb0', '#3a302c']], ['#a6403a', '#2a2826', '#8a4a3a'])], lowB: [470, 190, painted('#8f826d', 57, [[0.02, 0.24, 0.44, 0.42, '#c3b53c', '#24251f'], [0.52, 0.4, 0.4, 0.34, '#a09a3f', '#2b2a22']], ['#a6403a', '#2a2826'])],
    vine: [260, 112, (g, w, h) => { ground(g, w, h, '#c2baac'), (g.strokeStyle = '#2a2628'), (g.lineWidth = 5), g.beginPath(), g.moveTo(0, h * 0.7); for (let k = 0; k < 6; k++) g.quadraticCurveTo(w * (0.08 + 0.17 * k), h * (k % 2 ? 1 : 0.1), w * (0.17 + 0.17 * k), h * 0.55); g.stroke(); for (let k = 0; k < 9; k++) (g.fillStyle = '#b3303a'), g.beginPath(), g.arc(w * (0.06 + 0.11 * k), h * (k % 2 ? 0.28 : 0.72), 9, 0, 7), g.fill(), g.stroke(); }],
    gardenA: [420, 70, painted('#bbb2a4', 63, [[0.06, 0.1, 0.62, 0.84, '#b3222f', '#1f1719']], ['#24252a'])], gardenB: [420, 70, painted('#bbb2a4', 67, [], ['#24252a', '#3a3b42'])], tag: [220, 118, (g, w, h) => { ground(g, w, h, '#9b8d77'), piece(g, w * 0.04, h * 0.12, w * 0.92, h * 0.74, '#6e8c86', '#23282a', 69); }],
  },
  street: [['clear', 'E', 5, 4.5, 6, 'tree'], ['mulberry', 'E', 3.4, 5.2, 1.15], ['orange', 'E', 8.8, 5.2, 1], ['mulberry', 'N', 4.6, 2.2, 0.85], ['mulberry', 'N', 10.6, 2.3, 0.85],
    ['mulberry', 'M', Z + 5.7, 1.8, 1.1], ['pine', 'M', Z + 20.5, 5.4, 1.1], ['orange', 'M', Z + 19.6, 2.1, 1.1], ['orange', 'M', Z + 26.2, 1.6, 1], ['mulberry', 'M', Z + 33, 2.1, 0.9],
    ...up(8, (k) => [['bollard', 'M', Z + 23 + 2 * k, 6.3]])],
}, 'E', E2);

/* Next to it in Μαυροματαίων: red flats with blue awnings behind a white fence */
const redRing = [[...PARTY, 1], [-21.22, 25.9, 2], [-31.4, 24.2, 2], [-30.3, 18.1, 2], [-32.4, 17.7, 2], [-31.3, 11.8, 2], [-25.8, 12.8, 2], [-25.5, 11.2, 0]];
const E3 = long(redRing, 0), G3 = 4.7, F3 = 3.1, RUST = 0x8a3f34;
const red = fromRight({
  name: 'mayromataion-derigny red', at: AT, seed: 3745, levels: 6, gf: G3, fh: F3, back: 0, first: 1, paint: 0xb9ada0, slab: [0.28, 0xd2ccc2], ring: redRing,
  flats: { rail: 'bars', iron: 0x2f2d2d, cloth: 0x2f62a3 }, frames: { E: { wall: 0 } },
  storeys: { 0: [[0.3, 'blind', { tint: RUST }], [E3 - 0.9, 'flats', { deep: 1.6 }], [E3, 'blind', { tint: RUST }]] },
  plain: [['E', 0, null, -0.8, G3, 0, 0x7c3a30]],
  panes: [['E', 1.4, 4, 0.9, 3.4, 0.04, BIG, OFFICE, 2], ['E', 5.2, 6.6, 0, 2.9, 0.04, DOOR], ['E', 7.8, 10.2, 0.9, 3.4, 0.04, BIG, OFFICE, 2], ['E', 11, 13.2, 0.9, 3.4, 0.04, BIG, OFFICE, 2]],
  boxes: [
    ['E', 0, 0.3, G3, 20.2, 0, 0.3, 0xb7aea4], ...[0.95, 4.4, 7, 10.4, 13.3].map((u) => ['E', u, u + 0.4, -0.6, G3 - 0.3, 0.9, 1.3, 0x7a352c]),
    ['E', 0, E3, -0.6, 0.35, 2.95, 3.12, 0xc3bcb0], ['E', -0.1, 0.5, -0.6, 2.75, 2.85, 3.3, 0xc9c1b4], ['E', 0.5, E3, 2.35, 2.42, 3, 3.06, 0xd5d5d1], ['E', 6.4, 9.6, 0.4, 2.3, 3.07, 3.1, 0xb9bab5],
  ],
  // two rows of it, or its bars would be as wide apart as those of a balcony are high
  rails: [['E', 0.5, E3, 0.35, 1, 3.03, 'bars', 0xd5d5d1], ['E', 0.5, E3, 1.35, 1, 3.03, 'bars', 0xd5d5d1]],
  boards: [], pictures: {},
  street: [['clear', 'E', 7, 4.5, 6, 'tree'], ['cypress', 'E', 13, 1.7, 1.1], ['orange', 'E', 5, 5.2, 0.95], ...up(5, (k) => [['bollard', 'E', 1.2 + 2.2 * k, 5.9]])],
}, 'E', E3);

/* Next to the mansion in Δεριγνύ: long white balconies on dark pillars */
const whiteRing = [[-35.7, -33.8, 2], [-22.4, -31.1, 0], [-26.4, -12.2, 1], [-39.6, -14.9, 0]];
const S4 = long(whiteRing, 2), G4 = 4.3;
const white = {
  name: 'mayromataion-derigny white', at: AT, seed: 4939, levels: 6, gf: G4, fh: 3.2, back: 1, first: 1, paint: 0x9d9a94, slab: [0.42, 0xdedbd3], ring: whiteRing,
  flats: { rail: 'bars', iron: 0x26262b, cloth: false }, frames: { S: { wall: 2 }, deep: { wall: 2, from: [0.4, -2.2], to: [S4 - 0.4, -2.2] }, near: { wall: 2, from: [0.4, 0], to: [0.4, -2.2] }, far: { wall: 2, from: [S4 - 0.4, -2.2], to: [S4 - 0.4, 0] } },
  storeys: { 2: [[0.5, 'blind', { tint: 0xb9ab9b }], [S4 - 0.5, 'flats', { deep: 1.9 }], [S4, 'blind', { tint: 0xb9ab9b }]] },
  plain: [['S', 0, 0.4, -0.8, G4, 0, 0xa89c8d], ['S', S4 - 0.4, null, -0.8, G4, 0, 0xa89c8d], ['S', 0.4, S4 - 0.4, 3.7, G4, 0, 0x8f8a82], ['deep', 0, null, -0.4, 3.8, 0, 0x4a413c], ['near', 0, null, -0.4, 3.8, 0, 0x5b534c], ['far', 0, null, -0.4, 3.8, 0, 0x5b534c]],
  panes: [['deep', 4.6, 7.4, 0, 2.9, 0.04, BIG, OFFICE, 2]],
  boxes: [
    ['deep', 1.4, 3, 0, 3, 0, 0.06, 0xb97823], ['deep', 9, 10.8, 0, 3, 0, 0.06, 0xb97823], ['deep', 3.2, 4.3, 0, 3, 0, 0.05, 0x5d2f2a],
    ['S', 0.3, 5, -0.6, 0.35, 0.05, 0.25, 0x9c968c], ['S', 7, S4 - 0.3, -0.6, 0.35, 0.05, 0.25, 0x9c968c],
  ],
  rounds: [3.9, 8.5].map((u) => ['S', u, -0.6, 0.32, -0.6, 3.73, 0x55524e]),
  floors: [['S', [[0.4, 0], [S4 - 0.4, 0], [S4 - 0.4, -2.2], [0.4, -2.2]], 3.72, false, 0x8a857d]],
  rails: [['S', 0.3, 5, 0.35, 1.4, 0.15, 'bars', 0x8d9090], ['S', 7, S4 - 0.3, 0.35, 1.4, 0.15, 'bars', 0x8d9090]],
  boards: [['S', 2.4, 4, G4 + 0.05, G4 + 1.15, 1.98, 'rent', 0.03]],
  pictures: { rent: plate(160, 110, '#e9e6e2', [['ΕΝΟΙΚΙΑΖΕΤΑΙ', 0.24, 'plain', 22, '#b3303a'], ['107 m²', 0.55, 'plain', 24, '#a93a42']]) },
};

export const PORTRAITS = { '17_18': { 4925: manor, 3743: empty, 3745: red, 4939: white } };
