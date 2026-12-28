// Βασιλέως Κωνσταντίνου with Ερατοσθένους, measured on panoramas of 2021 and 2022 (Mapillary 473865424177058, 604118187762311, 389343673330955, 810734426769896, 1978963855644238,
// 5313743378675462, 640289610557421). See src/world/portrait.js for what the numbers are. Nobody has a shop on this crossing: flats with their ground floor above a flight of steps, and an office block.
import { BIG, DOOR, OFFICE, WINDOW, ground, says } from './draw.js';

const AT = [581, 521];
const row = (n, f) => Array.from({ length: n }, (_, k) => f(k));
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const slats = (col, dark, step = 7) => (g, w, h) => { ground(g, w, h, col); for (let y = 0; y < h; y += step) box(g, dark, 0, y, w, 2); };
const wall = (ring, i) => { const A = ring[i], B = ring[(i + 1) % ring.length], len = Math.hypot(A[0] - B[0], A[1] - B[1]), r = [(A[0] - B[0]) / len, (A[1] - B[1]) / len]; return { len, r, n: [-r[1], r[0]] }; };
/** By how much a thing that stands out 1 m is longer than its wall where wall l meets wall r on its right; less than nothing in an inner corner. */
const turn = (ring, l, r) => { const a = wall(ring, l), b = wall(ring, r), c = a.n[0] * b.n[0] + a.n[1] * b.n[1]; return Math.sign(a.r[0] * b.n[0] + a.r[1] * b.n[1]) * Math.sqrt((1 - c) / (1 + c)); };
/** The same line, o out of the walls, that goes round the corners from one front to the next. parts: [name, wall] from left to right. */
const along = (ring, parts, from, to, o) => parts.map(([f, i], k) => [f, k ? -o * turn(ring, parts[k - 1][1], i) : from, k < parts.length - 1 ? wall(ring, i).len + o * turn(ring, i, parts[k + 1][1]) : to]);
const path = (parts, from, to) => [[parts[0][0], from], ...parts.slice(0, -1).map(([f]) => [f, null]), [parts.at(-1)[0], to]];
/** Balconies that go round corners, which those of the game cannot, on the storeys whose floors are at ys. */
function balcony(ring, parts, from, to, D, ys, col, slab, kind = 'bars', high = 0.95) {
  const key = `${parts[0][0]}${from}`, [l, r] = [`${key}l`, `${key}r`], o = D - 0.05;
  return {
    frames: { [l]: { wall: parts[0][1], from: [from, 0], to: [from, D] }, [r]: { wall: parts.at(-1)[1], from: [to, D], to: [to, 0] } },
    sweeps: ys.map((y) => ({ path: path(parts, from, to), col: slab, profile: [[0, y - 0.2], [D, y - 0.2], [D, y + 0.12], [0, y + 0.12]] })),
    rails: ys.flatMap((y) => [...along(ring, parts, from, to, o).map(([f, a, z]) => [f, a, z, y + 0.12, high, o, kind, col]), [l, 0, null, y + 0.12, high, -0.03, kind, col], [r, 0, null, y + 0.12, high, -0.03, kind, col]]),
  };
}
/** A portrait with what the pieces add to it. */
const joined = (p, ...more) => more.reduce((a, m) => ({ ...a, frames: { ...a.frames, ...m.frames }, sweeps: [...(a.sweeps || []), ...(m.sweeps || [])], rails: [...(a.rails || []), ...(m.rails || [])], boxes: [...(a.boxes || []), ...(m.boxes || [])] }), p);

const FRENCH = 3; // another layer of the wall shader: balcony doors
const windowsAt = (f, us, ys, high, wide = 2.6) => ys.flatMap((y) => us.map((u) => [f, u - wide / 2, u + wide / 2, y, y + high, 0.03, WINDOW, 0, 1, 1]));
/** A ribbon of office windows with the sky in them. */
const sky = (n, bar, a, b) => (g, w, h) => {
  const r = dice(n + 3); ground(g, w, h, bar);
  for (let k = 0; k < n; k++) { const x = (w * k) / n, v = r(), f = g.createLinearGradient(x, 0, x + w / n, h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x + 2, 3, w / n - 4, h - 6), box(g, `rgba(${v < 0.5 ? '210,215,215' : '10,14,20'},${0.05 + 0.2 * r()})`, x + 2, 3, w / n - 4, h - 6); if (v > 0.75) box(g, 'rgba(200,196,180,.5)', x + 2, 3, w / n - 4, h * (0.3 + 0.5 * r())); }
};
/** Bushes of all sizes along an edge; one long picture of them would look like a string of balls. */
const greenery = (f, a, z, y, o, seed, dense = 1) => { const r = dice(seed + 2), n = Math.max(1, Math.round((z - a - 0.8) / 0.6)); r(); return row(n, (k) => { const u = a + ((z - a - 1.2) * k) / n, up = r(), col = [0x8fa86c, 0x7f9a5c, 0xa3b277, 0x6f8a58][Math.floor(4 * r())]; return r() > dense ? null : [f, u, u + 1.2, y + 0.4 * up - 0.2, 0.7 + 0.7 * r(), o + 0.03 * (k % 4), 'plant', col]; }).filter(Boolean); };
const scribble = (back, seed, cols) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, back), (g.lineCap = g.lineJoin = 'round');
  cols.forEach((col, k) => { const l = w / cols.length; let x = l * (k + 0.1), y = h * 0.6; g.strokeStyle = col, g.lineWidth = 2 + 2.5 * r(), g.beginPath(), g.moveTo(x, y); while (x < l * (k + 0.8)) { const up = h * (0.12 + 0.2 * r()), down = h * (0.7 + 0.2 * r()), s = l * (0.07 + 0.06 * r()); g.bezierCurveTo(x - s, up, x + 2 * s, up, x + s, h * 0.5), g.bezierCurveTo(x, down, x + 2.2 * s, down, (x += 1.8 * s), h * 0.45); } g.stroke(); });
};

// --- east: the office block of grey troughs with green bands at the corner, on pillars
const CONCRETE = 0x8f9698, TROUGH = 0x7f8886, GREEN = 0x9b9f88, OG = 5.4, OF = 3.05, of = (k) => OG + OF * k;
const OR = [[24.6, 2.2, 1], [22.3, -1.1, 1], [34.5, -12.2, 0], [49.3, -0.3, 1], [32.7, 18.7, 1], [21.8, 4.5, 1]], ol = row(6, (i) => wall(OR, i).len);
const bays = [['A', 0, 1.5], ['A', 2.2, 8.7], ['A', 9.4, 15.75], ['Z', 0.75, 6], ['Z', 6.75, 11.7], ['Z', 12.45, 17.15]];
const paper = (g, w, h) => { ground(g, w, h, '#eef0f0'), says(g, 'εφημερίδα', w * 0.26, h * 0.25, w * 0.4, 'plain', h * 0.24, '#3b4654', 500), says(g, 'δημοκρατία', w * 0.5, h * 0.66, w * 0.92, 'slab', h * 0.52, '#1f3f7a'); };
const offices = {
  name: 'vas-konstantinou-eratosthenous offices', at: AT, seed: 22845, levels: 8, gf: OG, fh: OF, back: 0, first: 9, paint: CONCRETE, ring: OR,
  frames: { A: { wall: 1 }, Q: { wall: 0 }, R: { wall: 5 }, Z: { wall: 4 }, inZ: { wall: 4, from: [0, -3.6], to: [ol[4], -3.6] }, end: { wall: 4, from: [ol[4], -3.6], to: [ol[4], 0] } },
  storeys: { 0: [[ol[0], 'blind', { tint: GREEN }]], 1: [[ol[1], 'blind']], 4: [[ol[4], 'blind']], 5: [[ol[5], 'blind', { tint: GREEN }]] },
  plain: [['A', 0, null, -0.8, OG, 0, 0xd8d6ce], ['Q', 0, null, -0.8, 0.3, 0, 0x8d8f8e], ['Q', 0, null, 0.3, 3.9, 0, 0xffffff], ['Q', 0, null, 3.9, OG, 0, GREEN], ['inZ', 0, null, -0.8, 1.7, 0, 0xc9c9c4], ['inZ', 0, null, 1.7, OG, 0, 0x3d3d3b], ['end', 0, null, -0.8, OG, 0, 0x8f9290], ['R', 0, null, 4.95, OG, 0, GREEN], ['Z', 0, null, 4.95, OG, 0, CONCRETE]],
  panes: [['inZ', 1, 9, 2, 3.1, 0.04, BIG, OFFICE, 5], ['inZ', 1, 16.6, 3.6, 4.8, 0.04, BIG, OFFICE, 9], ['inZ', 10.2, 12.4, 0, 2.6, 0.04, DOOR]],
  boxes: [
    ...[[1.5, 2.2], [8.7, 9.4], [15.75, 16.5]].map(([a, z]) => ['A', a, z, -0.8, of(7) + 0.9, 0, 0.75, CONCRETE]), ...[[0, 0.75], [6, 6.75], [11.7, 12.45], [17.15, 17.88]].map(([a, z]) => ['Z', a, z, -0.8, of(7) + 0.9, a ? -0.7 : -0.6, 0.55, CONCRETE]),
    ['A', 0, 16, 2.2, 2.65, 0, 0.03, 0x3a3634], ['A', 0, 16, 2.65, 3.8, 0, 0.2, GREEN], ['A', 0, 16.5, -0.8, 0.25, 0, 0.12, 0x8d8f8e],
    // the yellow telephone box
    ['Z', 1.1, 1.9, 0, 0.9, 0.7, 1.2, 0xd9b52a], ['Z', 1.1, 1.2, 0.9, 2.1, 0.7, 1.2, 0xd9b52a], ['Z', 1.8, 1.9, 0.9, 2.1, 0.7, 1.2, 0xd9b52a], ['Z', 1.05, 1.95, 2.1, 2.4, 0.65, 1.25, 0xe6c232],
    // the roof's own railing, of pipes
    ...['A', 'Z'].flatMap((f) => [0.6, 1].map((h) => [f, 0.4, 16.4, of(7) + 0.6 + h, of(7) + 0.65 + h, -0.6, -0.54, 0xdfe3e3])),
  ],
  floors: [['Z', [[0, 0], [ol[4], 0], [ol[4], -3.6], [0, -3.6]], 4.97, false, 0x7f8584]],
  sweeps: bays.flatMap(([f, a, z]) => row(7, (k) => ({ path: [[f, a], [f, z]], col: k > 4 ? 0x7a8683 : TROUGH, profile: [[0, of(k) - 0.4], [1.1, of(k) + 0.72], [1.1, of(k) + 1.08], [0.9, of(k) + 1.08], [0, of(k) + 1]] }))),
  // what hangs over the edge of the highest gardens
  rails: bays.flatMap(([f, a, z], q) => [4, 5, 6].flatMap((k) => greenery(f, a, z, of(k) + 0.55, 1.13, 7 * q + k + 1, k === 4 ? 0.6 : 0.85))),
  boards: [...bays.flatMap(([f, a, z]) => row(7, (k) => [f, a, z, of(k) + 1.12, of(k + 1) - 0.1, 0.05, z - a < 3 ? 'one' : 'many', 0.02])), ['A', 2.2, 8.7, 3.85, 5.25, 0.05, 'many', 0.02], ['A', 9.4, 15.75, 3.85, 5.25, 0.05, 'many', 0.02], ['A', 0, 1.5, 3.85, 5.25, 0.05, 'one', 0.02],
    ...row(7, (k) => [['Q', 0.35, 3.95, of(k) + 1.35, of(k + 1) - 0.12, 0.05, 'three', 0.02], ['R', 0.1, 3.05, of(k) + 1.35, of(k + 1) - 0.12, 0.05, 'three', 0.02]]).flat(), ['Q', 0.4, 3.9, of(4) + 0.3, of(4) + 1.5, 0.14, 'paper', 0.1], ['A', 15.8, 16.45, 1.9, 2.75, 0.78, 'park', 0.4]],
  pictures: { many: [260, 66, sky(5, '#3a3230', '#59647a', '#2b2e38')], one: [64, 66, sky(1, '#3a3230', '#59647a', '#2b2e38')], three: [150, 66, sky(3, '#574a44', '#6b767c', '#3a3735')], paper: [300, 100, paper], park: [52, 68, (g, w, h) => { ground(g, w, h, '#f2f4f1'), box(g, '#1f9a50', 3, 3, w - 6, h - 6), says(g, 'P', w / 2, h * 0.53, w * 0.8, 'plain', h * 0.7, '#fff'); }] },
  glows: [['inZ', 11, 1.6, 4, 1.6, 1.6, 1.4]],
};

// --- south: the flats with the steps in the hollow of the corner
const BEIGE = 0xcdc3b1, EAVE = 0x8c3a36, IRON = 0x54695e, HG = 5.1, HF = 3.25, hf = (k) => HG + HF * (k - 1), HT = HG + HF * 6;
const HR = [[-0.5, 20.6, 1], [3.1, 23.86, 1], [6.6, 23.97, 1], [9.3, 21.8, 1], [21.9, 32.4, 1], [10.4, 44.5, 1], [1, 34.3, 1], [-2.1, 36.8, 1], [-9.8, 28.8, 1]], hl = row(9, (i) => wall(HR, i).len), six = row(6, (k) => hf(k + 1));
const shutter = slats('#c9c3b2', '#a9a392', 6), greenish = slats('#7d978c', '#68817a', 6);
/** A window in its white frame, the roller blind down as far as blind says. */
const sash = (blind) => (g, w, h) => {
  ground(g, w, h, '#efece4'); for (const x of [0.06, 0.53]) { const f = g.createLinearGradient(0, 0, w * 0.4, h); f.addColorStop(0, '#8fa3ad'), f.addColorStop(1, '#4a555c'), (g.fillStyle = f), g.fillRect(w * x, h * 0.07, w * 0.41, h * 0.86), box(g, 'rgba(226,224,214,.55)', w * (x + (x < 0.3 ? 0 : 0.16)), h * 0.07, w * 0.25, h * 0.86); }
  if (blind) { box(g, '#d9d3c2', w * 0.05, h * 0.05, w * 0.9, h * blind); for (let y = h * 0.08; y < h * (0.05 + blind); y += 6) box(g, '#b5ae9c', w * 0.05, y, w * 0.9, 1.5); }
};
/** Two small windows side by side, each of twelve panes. */
const twelve = (g, w, h) => { ground(g, w, h, '#e4dfd5'); for (const x of [0.03, 0.54]) { box(g, '#2f3335', w * x, h * 0.05, w * 0.43, h * 0.9); for (let k = 1; k < 4; k++) box(g, '#e4dfd5', w * (x + 0.43 * (k / 4)) - 1, 0, 3, h), box(g, '#e4dfd5', w * x, h * (0.05 + 0.225 * k), w * 0.43, 3); } };
const portal = (g, w, h) => { ground(g, w, h, '#bdb5a6'); for (let y = 0; y < h; y += h / 7) box(g, '#a39b8c', 0, y, w, 1.5); box(g, '#1d1c1b', w * 0.2, h * 0.14, w * 0.6, h * 0.86); g.strokeStyle = '#4a4743', g.lineWidth = 2; for (const x of [0.22, 0.51]) for (let k = 0; k < 4; k++) g.strokeRect(w * x, h * (0.17 + 0.2 * k), w * 0.27, h * 0.18); box(g, '#d8b56a', w * 0.24, h * 0.16, w * 0.52, h * 0.03); };
const flats = joined({
  name: 'vas-konstantinou-eratosthenous flats', at: AT, seed: 23245, levels: 7, gf: HG, fh: HF, back: 0, first: 9, paint: BEIGE, ring: HR,
  frames: { E: { wall: 3 }, K: { wall: 2 }, D: { wall: 1 }, L: { wall: 0 }, W: { wall: 8 } },
  storeys: { 0: [[hl[0], 'blind']], 1: [[hl[1], 'blind']], 2: [[hl[2], 'blind']], 3: [[hl[3], 'blind']], 8: [[hl[8], 'blind']] },
  plain: ['E', 'K', 'D', 'L', 'W'].flatMap((f) => [[f, 0, null, 0.3, HG, 0, BEIGE], [f, 0, null, -0.8, 0.3, 0, 0x9a4640]]),
  panes: [
    ...six.flatMap((y) => [['D', 0.6, 2.9, y, y + HF, 0.03, FRENCH, 0, 1, 1], ['E', 1, 3.8, y, y + HF, 0.03, FRENCH, 0, 1, 1], ['E', 10.2, 15.4, y, y + HF, 0.03, FRENCH, 0, 2, 1]]),
    ...six.map((y) => ['W', 4.4, 8.2, y, y + HF, 0.03, FRENCH, 0, 1, 1]),
  ],
  boxes: [
    // the steps
    ...row(7, (k) => ['D', 0.35 + 0.02 * k, 3.15 - 0.02 * k, -0.6, 0.18 * (k + 1), 0, 2.45 - 0.35 * k, 0xd3cdbf]), ['D', 0.1, 0.35, -0.6, 1.5, 0, 1.2, BEIGE], ['D', 3.15, 3.4, -0.6, 1.5, 0, 1.2, BEIGE],
    ['E', 3.9, 3.98, 0.3, HT, 0, 0.07, 0xb9ae9c], ...[['E', 0.2, 16.3], ['W', 0.2, 12.2]].map(([f, a, z]) => [f, a, z, 1.75, 1.79, 0, 0.012, 0xb3a896]),
    ['E', 9, 9.7, hf(1) - 1.5, hf(1) - 0.9, 0, 0.35, 0xdedcd4], ['W', 11.6, 12.2, 2.4, 3, 0, 0.35, 0xdedcd4], ['K', 2.8, 3.4, hf(5) + 0.4, hf(5) + 1, 0, 0.35, 0xdedcd4],
  ],
  sweeps: [{ path: path([['E', 3], ['K', 2], ['D', 1], ['L', 0], ['W', 8]], 0, hl[8]), col: EAVE, profile: [[0, HT - 0.35], [0.55, HT - 0.2], [0.55, HT + 0.12], [0, HT + 0.12]] }],
  boards: [...[['W', 2.1], ['W', 10.3], ['K', 1.7], ['L', 2.9], ['W', 6], ['E', 6.3], ['E', 11], ['E', 14.3]].flatMap(([f, u], q) => (q > 3 ? [hf(1) - HF] : [hf(1) - HF, ...six]).map((y, k) => [f, u - 0.85, u + 0.85, y + 0.95, y + 2.5, 0.05, ['sash', 'half', 'sash', 'shut', 'sash'][(3 * q + 2 * k + (q > 4 ? 1 : 0)) % 5], (q + k) % 3 ? 0.02 : 0.22])),
    ['D', 0.55, 2.95, 1.26, 4.3, 0.05, 'portal', 0.12], ...six.map((y) => ['E', 6.2, 8.4, y + 1, y + 2.3, 0.05, 'twelve', 0.02]), ['E', 0.4, 3.3, -0.2, 3.2, 0.05, 'grey'], ...[6.3, 11, 14.3].map((u) => ['E', u - 0.8, u + 0.8, 0.35, 1.45, 0.05, 'pale']), ...[2.1, 5.9, 10.3].map((u) => ['W', u - 0.95, u + 0.95, 0.35, 1.5, 0.05, 'green']), ['E', 12.5, 15.7, 1.55, 2.35, 0.04, 'tag']],
  pictures: { sash: [100, 92, sash(0)], half: [100, 92, sash(0.45)], shut: [100, 92, sash(0.9)], portal: [170, 210, portal], twelve: [150, 90, twelve], grey: [120, 140, slats('#8f8c84', '#6f6d67', 6)], pale: [100, 70, shutter], green: [110, 66, greenish], tag: [220, 56, scribble('#cdc3b1', 12, ['#4b4a86', '#4b4a86', '#b98a92'])] },
}, balcony(HR, [['W', 8]], 4, 8.5, 1.3, six, IRON, 0xc9c0b0), balcony(HR, [['D', 1]], 0.35, 3.15, 0.95, six, IRON, 0xcdc4b4), balcony(HR, [['E', 3]], 0.9, 3.9, 1.2, six, IRON, 0xc9c0b0), balcony(HR, [['E', 3]], 10, 15.6, 1.4, six, IRON, 0xc9c0b0));

// --- the row over the avenue, from left to right
const glazed = (g, w, h) => { ground(g, w, h, '#d9d9d4'); const n = 9; for (let k = 0; k < n; k++) for (const [y, l] of [[0.04, 0.24], [0.32, 0.64]]) { const f = g.createLinearGradient(0, h * y, w / n, h * (y + l)); f.addColorStop(0, k % 4 ? '#8d9aa0' : '#d6d2c4'), f.addColorStop(1, k % 3 ? '#4b5258' : '#a9a698'), (g.fillStyle = f), g.fillRect((w * k) / n + 2, h * y, w / n - 4, h * l); } };
const GREY = 0xcfcdc7, GG = 4.4, GF = 3.4, gy = (k) => GG + GF * (k - 1);
const plainHouse = {
  name: 'vas-konstantinou-eratosthenous grey', at: AT, seed: 7829, levels: 4, gf: GG, fh: GF, back: 0, first: 9, paint: GREY,
  ring: [[-32.2, -23.5, 0], [-18.5, -8.4, 1], [-25.7, -1.9, 1], [-39.5, -17, 1]], frames: { S: { wall: 1 } }, storeys: { 1: [[9.7, 'blind']] },
  plain: [['S', 0, null, -0.8, GG, 0, GREY]],
  panes: [...windowsAt('S', [7.4], [1.1, gy(1) + 0.1, gy(2) + 0.1, gy(3) + 0.1], 3.2, 3), ...[1.1, gy(1) + 0.1, gy(2) + 0.1].map((y) => ['S', 0.9, 4.3, y, y + 3.2, 0.63, WINDOW, 0, 1, 1]), ['S', -3.4, -0.9, 1.1, 4.3, 0.03, WINDOW, 0, 1, 1], ['S', -3.4, -0.9, gy(1) + 0.1, gy(1) + 3.3, 0.03, WINDOW, 0, 1, 1], ['S', 1, 4.2, gy(3) + 0.9, gy(3) + 2.9, 0.63, BIG, 0, 3, 1]],
  boxes: [['S', 0, 5.2, -0.8, 15.2, 0, 0.6, GREY], ['S', -4.6, 0, -0.8, 7.9, -9, 0, GREY], ['S', -4.6, 0, 7.9, 8.8, -9, 0.7, 0xc6c4be], ['S', -4.6, 0, 8.8, 11.6, -9, -2.2, GREY], ['S', -4.3, -4.1, 11.6, 13.7, -2.6, -2.4, GREY], ['S', -4.4, 0, 13.6, 13.8, -4.5, -2.3, GREY], ['S', -0.05, 9.75, 14.4, 14.75, 0, 0.65, 0xc6c4be]],
  rails: [...greenery('S', -4.4, -0.2, 8.7, 0.4, 3), ...greenery('S', 0.4, 9.2, 14.9, -0.6, 5), ...greenery('S', 1, 4.2, gy(3) + 0.6, 0.7, 8)],
  boards: [], pictures: {},
};
const TG = 2.9, TF = 3, ty = (k) => TG + TF * (k - 1), TR = [[-32.2, -23.5, 1], [-25.4, -29.6, 0], [-11.7, -14.5, 1], [-18.5, -8.4, 0]];
const tower = joined({
  name: 'vas-konstantinou-eratosthenous tower', at: AT, seed: 7832, levels: 8, gf: TG, fh: TF, back: 0, first: 9, paint: 0xd9d2c4, sun: true, ring: TR, frames: { S: { wall: 2 } },
  storeys: { 2: [[9.13, 'flats', { tint: 0xcfc3ae }]] }, plain: [['S', 0, null, -0.8, TG, 0, 0xc9c4b8]], panes: [],
  boxes: [['S', 0, 0.28, -0.8, 24.6, 0, 1.25, 0xd9d2c4], ['S', 8.85, 9.13, -0.8, 24.6, 0, 1.25, 0xd9d2c4], ['S', 0, 9.13, 23.6, 24.6, 0, 1.25, 0xd9d2c4], ['S', 0.05, 0.45, 0.6, 1.9, 1.25, 1.5, 0x8d8d88]],
  cloths: [['S', 0.5, 8.6, ty(6) - 0.3, 1.5, 1.25, 0xd0cbbd], ['S', 0.5, 8.6, ty(7) - 0.3, 1.4, 0.5, 0xc6c1b4], ['S', 0.5, 8.6, ty(5) - 0.3, 1.4, 0.3, 0xc6c1b4]],
  rails: [...greenery('S', 0.4, 8.7, ty(6) + 0.7, 1.24, 4, 0.8), ['S', 0.4, 8.7, 24.6, 0.9, 0.4, 'bars', 0xdedcd4]],
  boards: [...[2, 3].map((k) => ['S', 0.35, 8.8, ty(k) + 1.07, ty(k + 1) - 0.22, 1.13, 'glazed', 0.02]), ...[2.9, 6.1].map((u) => ['S', u - 0.7, u + 0.7, 0.8, 2, 0.05, 'low', 0.1])],
  pictures: { glazed: [420, 84, glazed], low: [70, 60, (g, w, h) => { ground(g, w, h, '#f0efea'), box(g, '#4c5054', 5, 5, w / 2 - 8, h - 10), box(g, '#4c5054', w / 2 + 3, 5, w / 2 - 8, h - 10); g.strokeStyle = '#f0efea', g.lineWidth = 2.5; for (const x of [5, w / 2 + 3]) g.beginPath(), g.moveTo(x, 5), g.lineTo(x + w / 2 - 8, h - 5), g.moveTo(x + w / 2 - 8, 5), g.lineTo(x, h - 5), g.stroke(); }] },
}, balcony(TR, [['S', 2]], 0.3, 8.83, 1.2, row(7, (k) => ty(k + 1)), 0xd9d8d0, 0xcac3b5));
const CLAY = 0x9f7a62, CG = 4.3, CF = 3.65, cy = (k) => CG + CF * (k - 1);
const loggia = (list) => (g, w, h) => { ground(g, w, h, '#775545'); for (const [a, z, what] of list) { box(g, '#211d1b', w * a, h * 0.05, w * (z - a), h * 0.95); if (what === 'glass') { for (let k = 0; k < 4; k++) box(g, k % 2 ? '#a9b6b8' : '#dcdcd4', w * (a + ((z - a) * k) / 4) + 2, h * 0.12, (w * (z - a)) / 4 - 4, h * 0.86); } if (what === 'red') box(g, '#5a2f2a', w * (a + 0.02), h * 0.1, w * (z - a) * 0.45, h * 0.9); if (what === 'blind') box(g, '#b7a58c', w * a, h * 0.05, w * (z - a), h * 0.95); } };
const clay = {
  name: 'vas-konstantinou-eratosthenous clay', at: AT, seed: 7824, levels: 4, gf: CG, fh: CF, back: 0, first: 9, paint: CLAY,
  ring: [[-25.4, -29.6, 1], [-18.8, -35.6, 0], [-5, -20.6, 1], [-11.7, -14.5, 0]], frames: { S: { wall: 2 } }, storeys: { 2: [[9.06, 'blind']] }, plain: [['S', 0, null, -0.8, CG, 0, CLAY]], panes: [],
  boxes: [['S', 0.5, 7.4, -0.8, 2.2, 0, 1.1, 0x86665a], ...row(3, (k) => ['S', 0.5, 7.4, cy(k + 1) - 0.1, cy(k + 1) + 1.5, 0, 1.2, k === 1 ? 0x967058 : CLAY]), ['S', 0.3, 7.6, 15.1, 15.35, 0, 1.4, 0x8b8378], ...[0.5, 7.2].map((u) => ['S', u, u + 0.2, 2.2, 15.1, 0, 0.6, 0x926c54]), ['S', 3.9, 4.1, 2.2, cy(3), 0, 1, 0x926c54]],
  cloths: [['S', 0.6, 7.3, 15.05, 1.2, 0.5, 0x3f5794]],
  boards: [['S', 0.7, 7.2, 2.2, 4.2, 0.65, 'first'], ['S', 0.7, 7.2, cy(1) + 1.5, cy(2) - 0.1, 0.65, 'second'], ['S', 0.7, 7.2, cy(2) + 1.5, cy(3) - 0.1, 0.65, 'third', 0.02], ['S', 0.7, 7.2, cy(3) + 1.5, 15.1, 0.65, 'fourth', 0.02], ['S', 0.8, 7.1, 0.7, 1.9, 1.13, 'tag']],
  pictures: { first: [220, 68, loggia([[0.03, 0.5], [0.54, 0.97, 'red']])], second: [220, 68, loggia([[0.1, 0.5, 'red'], [0.55, 0.97]])], third: [220, 68, loggia([[0.03, 0.52], [0.54, 0.97, 'glass']])], fourth: [220, 68, loggia([[0.03, 0.22, 'glass'], [0.22, 0.76, 'blind'], [0.76, 0.97, 'glass']])], tag: [320, 60, scribble('#86665a', 31, ['#3a3432', '#5b5f68', '#3a3432', '#b7a99c'])] },
};
const FG = 5.4, FF = 3.3, fy = (k) => FG + FF * (k - 1), FR = [[-18.8, -35.6, 1], [-10.7, -43, 0], [3.1, -27.9, 1], [-5, -20.6, 0]], thirds = [2.2, 5.4, 8.6];
const cream = joined({
  name: 'vas-konstantinou-eratosthenous cream', at: AT, seed: 7821, levels: 6, gf: FG, fh: FF, back: 0, first: 9, paint: 0xd8cdb4, ring: FR, frames: { S: { wall: 2 } },
  storeys: { 2: [[10.9, 'blind']] }, plain: [['S', 0, null, -0.8, FG, 0, 0xcfc4ab]],
  panes: [...[5.6, 8.4].map((u) => ['S', u - 1.4, u + 1.4, 1.6, 4.8, 0.03, WINDOW, 0, 1, 1]), ['S', 0.4, 1.7, 0, 2.5, 0.04, DOOR], ...[3, 4].flatMap((k) => thirds.map((u) => ['S', u - 1.3, u + 1.3, fy(k), fy(k) + 3, 0.05, FRENCH, 0, 1, 1]))],
  boxes: [...[3, 4].flatMap((k) => [0.75, 3.7, 6.85, 9.9].map((u) => ['S', u, u + 0.25, fy(k), fy(k + 1) - 0.2, 0, 0.7, 0xd3c8af])), ['S', 0, 10.9, 21.7, 22, 0, 0.15, 0xc9bea5], ['S', 9.6, 10.2, fy(1) + 1.5, fy(1) + 2.1, 0, 0.35, 0xdedcd4]],
  // the three upper balconies have a deep curved skirt
  sweeps: [3, 4, 5].map((k) => ({ path: [['S', 0.8], ['S', 9.9]], col: 0xdacfb7, profile: [[0, fy(k) - 0.6], [0.8, fy(k) - 0.5], [1.22, fy(k) - 0.2], [1.22, fy(k) + 0.16], [0, fy(k) + 0.16]] })),
  boards: [...[1, 2].flatMap((k) => thirds.map((u) => ['S', u - 0.75, u + 0.75, fy(k) + 0.1, fy(k) + 2.4, 0.05, 'wine'])), ...thirds.map((u) => ['S', u - 1.25, u + 1.25, fy(5) + 0.3, fy(5) + 2.5, 0.05, 'white', 0.04])],
  pictures: { wine: [60, 92, slats('#5f2a29', '#481f1e', 6)], white: [150, 130, (g, w, h) => { ground(g, w, h, '#eeece5'); for (let k = 0; k < 4; k++) box(g, '#6d7f8e', (w * k) / 4 + 5, 6, w / 4 - 9, h * 0.22), box(g, '#7f90a0', (w * k) / 4 + 5, h * 0.32, w / 4 - 9, h * 0.62); }] },
}, balcony(FR, [['S', 2]], 1.5, 9.5, 1, [fy(1), fy(2)], 0x4a4640, 0xcfc4ab, 'ornate', 0.7), balcony(FR, [['S', 2]], 0.81, 9.89, 1.2, [fy(3), fy(4), fy(5)], 0x4a4640, 0xdacfb7, 'ornate', 0.7));
const WG = 4.4, WF = 3.2, wy = (k) => WG + WF * (k - 1), WR = [[-10.7, -43, 1], [-3.6, -49.4, 0], [10.2, -34.3, 1], [3.1, -27.9, 0]];
const marble = joined({
  name: 'vas-konstantinou-eratosthenous white', at: AT, seed: 7819, levels: 7, gf: WG, fh: WF, back: 0, first: 9, paint: 0xe6e5e2, ring: WR, frames: { S: { wall: 2 } },
  storeys: { 2: [[0.9, 'blind'], [6.9, 'flats'], [9.56, 'blind']] }, plain: [['S', 0, null, -0.8, WG, 0, 0xa7abb6]],
  panes: windowsAt('S', [8.1], row(6, (k) => wy(k + 1)), WF, 2.5),
  boxes: [['S', 6.85, 7.1, WG, 23.7, 0, 0.3, 0xe9e8e5], ['S', 9.2, 9.5, WG, 23.7, 0, 0.3, 0xe9e8e5], ['S', 0, 0.3, WG, 23.7, 0, 0.3, 0xe9e8e5], ['S', 0, 9.56, WG - 0.15, WG + 0.1, 0, 0.3, 0xe9e8e5], ['S', 0, 9.56, 23.4, 24.2, 0, 0.32, 0xe9e8e5], ...row(2, (k) => ['S', 1.2, 6.8, wy(k + 5) + 0.1, wy(k + 5) + 1.05, 1.1, 1.2, 0xd5dcdf])],
  cloths: [['S', 1.3, 6.7, wy(3) - 0.3, 1.4, 0.4, 0x46606a]],
  boards: [...[2.4, 5.4, 8.1].flatMap((u) => [['S', u - 0.75, u + 0.75, 2.6, 3.9, 0.05, 'wine'], ['S', u - 0.75, u + 0.75, 0.2, 1.5, 0.05, 'wine']]), ['S', 0, 9.5, 1.6, 2.5, 0.03, 'veins']],
  pictures: { wine: [70, 60, slats('#5f2a29', '#481f1e', 6)], veins: [420, 40, (g, w, h) => { const r = dice(14); for (let k = 0; k < 14; k++) { box(g, ['#a0a4b2', '#abaebb', '#969bab', '#b4b7c0'][Math.floor(4 * r())], (w * k) / 14, 0, w / 14 - 1, h); } g.strokeStyle = 'rgba(230,232,240,.5)', g.lineWidth = 1.5; for (let k = 0; k < 24; k++) { const x = w * r(); g.beginPath(), g.moveTo(x, 0), g.lineTo(x + 30 * (r() - 0.5), h), g.stroke(); } }] },
}, balcony(WR, [['S', 2]], 1.15, 6.85, 1.25, row(6, (k) => wy(k + 1)), 0x35383a, 0xe3e2de));

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '20_28': { 7819: marble, 7821: cream, 7824: clay }, '20_29': { 7829: plainHouse, 7832: tower, 22845: offices, 23245: flats } };
