// The church by Αχαρνών, 16_7/8556. Mapillary 1252002152226488, 877350690306235 and 2251585628322452 (August 2022).
// Seen against the map the three cameras stand some 7 m too near to the long wall, so heights read off the straightened sheets were corrected for that.
// The towers may be 2 m higher than built; the flag on the front is only its pole.
// No photograph shows the dome above its drum, the north side or the main door behind the trees: these are kept plain and follow the sides that are seen.
import { ground } from './draw.js';

const AT = [-492, -4808];
const CREAM = 0xd8c5a5, RED = 0x9a2a30, YELLOW = 0xe5cf88, STONE = 0xc4b6a0, MARBLE = 0xdedcd6, DARK = 0x24262a;
const cream = '#d8c5a5', red = '#9a2a30', yellow = '#e5cf88';
const EAVE = 11;
const RING = [[2.3, -15.3, 1], [31, -12.7, 2], [30.3, -4.9, 2], [32.2, -2.7, 2], [31.9, -0.2, 2], [29.7, 1.5, 2], [29, 8.1, 1], [-0.2, 5.2, 1]];
const long = RING.map(([x, z], k) => { const b = RING[(k + 1) % RING.length]; return Math.hypot(b[0] - x, b[1] - z); });
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Arc of a given half width and rise, cut in n pieces of equal angle: [u0, u1, lower y, upper y]. */
const arc = (mid, half, rise, foot, n) => {
  const r = (half * half + rise * rise) / (2 * rise), a = rise > half ? Math.PI - Math.asin(half / r) : Math.asin(half / r), at = (k) => { const t = -a + (2 * a * k) / n; return [mid + r * Math.sin(t), foot + rise - r + r * Math.cos(t)]; };
  return Array.from({ length: n }, (_, k) => { const [u, y] = at(k), [v, z] = at(k + 1); return [u, v, Math.min(y, z), Math.max(y, z)]; });
};
/** Barrel vault with its red coping at the front. */
const vault = (f, mid, half, rise, deep) => arc(mid, half, rise, EAVE, 40).flatMap(([a, b, lo, hi]) => [[f, a, b, EAVE - 0.05, (lo + hi) / 2, -deep, 0, CREAM], [f, a, b, lo - 0.3, hi + 0.06, -0.45, 0.12, RED]]);
const rim = (f, mid, half, rise, foot, wide) => [...arc(mid, half, rise, foot, 24).map(([a, b, lo, hi]) => [f, a, b, lo - wide * 0.35, hi + wide * 0.65, 0, 0.14, YELLOW]), [f, mid - half - 0.15, mid + half + 0.15, foot - 0.3, foot, 0, 0.14, YELLOW]];

// A board is a rectangle and its colour would stand out against the worn wall, so what fills an arch hangs in strips whose steps the rim hides.
const STRIPS = 12;
const strips = (f, name, mid, half, rise, foot, light) => arc(mid, half, rise, foot, STRIPS).map(([a, b, lo, hi], k) => [f, a, b, foot, (lo + hi) / 2, 0.06, name + k, light]);
const cut = (name, half, rise, ppm, draw) => Object.fromEntries(arc(half, half, rise, 0, STRIPS).map(([a, b, lo, hi], k) => { const top = (lo + hi) / 2; return [name + k, [Math.max(8, Math.round((b - a) * ppm)), Math.max(8, Math.round(top * ppm)), (g, w, h) => { g.save(), g.scale(w / (b - a), h / top), g.translate(-a, top - rise), draw(g, half * 2, rise), g.restore(); }]]; }));

function lattice(g, w, h) {
  ground(g, w, h, '#8d8558'); const r = dice(9);
  for (let k = 0; k < 60; k++) (g.fillStyle = ['rgba(190,176,112,.35)', 'rgba(70,72,58,.3)'][k % 2]), g.fillRect(w * r(), h * r(), 0.9, 0.5);
  (g.strokeStyle = '#3a382e'), (g.lineWidth = 0.05), g.beginPath(); for (let x = -h * 2; x < w + h; x += 0.75) g.moveTo(x, h), g.lineTo(x + h * 1.5, 0), g.moveTo(x + h * 1.5, h), g.lineTo(x, 0); g.stroke();
}
function mosaic(g, w, h) {
  ground(g, w, h, '#d9b95c'), (g.fillStyle = '#8f9a72'), g.fillRect(0, h * 0.8, w, h * 0.2), (g.fillStyle = '#a99a80'), g.fillRect(w * 0.1, h * 0.55, w * 0.16, h * 0.3), g.fillRect(w * 0.76, h * 0.5, w * 0.14, h * 0.35);
  [[0.3, '#7c4038'], [0.38, '#46627e'], [0.5, '#8d3036'], [0.61, '#5b7489'], [0.68, '#6b5a78'], [0.75, '#4f6f63']].forEach(([x, c], k) => {
    const top = h * (k === 2 ? 0.3 : 0.4), u = w * x; (g.fillStyle = '#f0d98c'), g.beginPath(), g.arc(u, top, 0.33, 0, 7), g.fill(), (g.fillStyle = '#7a563c'), g.beginPath(), g.arc(u, top, 0.17, 0, 7), g.fill();
    (g.fillStyle = c), g.beginPath(), g.moveTo(u - 0.2, top + 0.2), g.lineTo(u + 0.2, top + 0.2), g.lineTo(u + 0.38, h * 0.88), g.lineTo(u - 0.38, h * 0.88), g.fill();
  });
}
const arch = (g, x, w, top, foot) => { g.beginPath(), g.moveTo(x, foot), g.lineTo(x, top + w / 2), g.arc(x + w / 2, top + w / 2, w / 2, Math.PI, 0), g.lineTo(x + w, foot), g.closePath(), g.fill(); };
const slit = (g, w, h) => { ground(g, w, h, cream), (g.fillStyle = red), arch(g, 0, w, 0, h), (g.fillStyle = '#2b2624'), arch(g, w * 0.24, w * 0.52, h * 0.12, h * 0.9), (g.fillStyle = '#9c8a2e'), arch(g, w * 0.36, w * 0.28, h * 0.32, h * 0.88); };
const stones = (g, w, h) => {
  ground(g, w, h, '#a3957f'); const r = dice(21), rows = 7;
  for (let k = 0; k < rows; k++) for (let x = 0; x < w;) { const b = Math.min(w - x, 28 + 48 * r()); (g.fillStyle = ['#cdbfa8', '#c0b09a', '#d5cab6', '#b9a792'][Math.floor(4 * r())]), g.fillRect(x + 1, (k * h) / rows + 1, b - 2, h / rows - 2), (x += b); }
};
const triple = (g, w, h) => { // the green doors of the porch at the side
  ground(g, w, h, cream);
  for (const [x, b, top] of [[0.04, 0.28, 0.3], [0.34, 0.32, 0.04], [0.68, 0.28, 0.3]]) (g.fillStyle = red), arch(g, w * x, w * b, h * top, h), (g.fillStyle = '#2f7d62'), arch(g, w * (x + 0.045), w * (b - 0.09), h * (top + 0.05), h), (g.fillStyle = '#1b3f35'), g.fillRect(w * (x + b / 2) - 1.5, h * (top + 0.1), 3, h);
};
const golden = (g, w, h) => {
  ground(g, w, h, '#c4b6a0'), (g.fillStyle = '#4a2a26'), arch(g, 0, w, 0, h), (g.fillStyle = '#d8a02c'), arch(g, w * 0.03, w * 0.94, h * 0.04, h), (g.fillStyle = '#1f2422'), arch(g, w * 0.27, w * 0.46, h * 0.2, h), (g.fillStyle = '#2c6a58'), g.fillRect(w * 0.3, h * 0.45, w * 0.4, h * 0.55), (g.fillStyle = '#1f2422'), g.fillRect(w * 0.49, h * 0.45, w * 0.02, h * 0.55);
  for (const x of [0.15, 0.85]) (g.fillStyle = '#f0d078'), g.beginPath(), g.arc(w * x, h * 0.46, w * 0.075, 0, 7), g.fill(), (g.fillStyle = '#39506e'), g.fillRect(w * (x - 0.06), h * 0.5, w * 0.12, h * 0.36);
};
const door = (g, w, h) => { ground(g, w, h, '#c4b6a0'), (g.fillStyle = red), arch(g, 0, w, 0, h), (g.fillStyle = '#3a2a22'), arch(g, w * 0.12, w * 0.76, h * 0.08, h), (g.fillStyle = '#1d1613'), g.fillRect(w * 0.49, h * 0.1, w * 0.02, h); };

/** Bell tower on the front, from u to u + 3 and as deep. */
// The city's tests let nothing begin more than 5 m above the roof, so the heads begin just below that and the dark discs are tall panels covered from below.
const BELLS = 13.5, HEAD = 15.9;
const tower = (u) => {
  const F = 'F', w = 3, out = [[F, u, u + w, EAVE - 0.05, BELLS, -w, 0, CREAM], [F, u - 0.08, u + w + 0.08, BELLS, BELLS + 0.18, -w - 0.08, 0.08, RED], [F, u, u + w, HEAD, HEAD + 0.75, -w, 0, YELLOW]];
  for (const a of [u - 0.03, u + w - 0.37]) for (const o of [-w - 0.03, -0.37]) out.push([F, a, a + 0.4, EAVE - 0.05, HEAD, o, o + 0.4, RED]);
  const mid = u + w / 2;
  for (const o of [-w, -0.28]) out.push([F, mid - 0.14, mid + 0.14, BELLS, HEAD, o, o + 0.28, RED]);
  for (const a of [u, u + w - 0.28]) out.push([F, a, a + 0.28, BELLS, HEAD, -w / 2 - 0.14, -w / 2 + 0.14, RED]);
  // the heads of the arches, a step in each upper corner of an opening
  for (const [a, b] of [[0.37, 1.36], [1.64, 2.63]]) for (const [p, q, y] of [[a, a + 0.12, 0.5], [a + 0.12, a + 0.3, 0.22], [b - 0.3, b - 0.12, 0.22], [b - 0.12, b, 0.5]]) {
    for (const o of [-w + 0.02, -0.26]) out.push([F, u + p, u + q, HEAD - y, HEAD, o, o + 0.24, YELLOW]);
    for (const s of [u + 0.02, u + w - 0.26]) out.push([F, s, s + 0.24, HEAD - y, HEAD, -w + p, -w + q, YELLOW]);
  }
  for (const o of [-w + 0.08, -0.2]) { out.push([F, u + 0.3, u + w - 0.3, BELLS + 0.85, BELLS + 0.97, o, o + 0.12, MARBLE]); for (const p of [0.55, 0.85, 1.15, 1.8, 2.1, 2.4]) out.push([F, u + p, u + p + 0.11, BELLS + 0.18, BELLS + 0.85, o, o + 0.11, MARBLE]); }
  for (const s of [u + 0.08, u + w - 0.2]) { out.push([F, s, s + 0.12, BELLS + 0.85, BELLS + 0.97, -w + 0.3, -0.3, MARBLE]); for (const p of [0.55, 0.85, 1.15, 1.8, 2.1, 2.4]) out.push([F, s, s + 0.11, BELLS + 0.18, BELLS + 0.85, -w + p, -w + p + 0.11, MARBLE]); }
  for (const [a, b, lo, hi] of arc(w / 2, 1.25, 1.25, HEAD + 0.75, 12)) out.push([F, u + a, u + b, HEAD, (lo + hi) / 2, -w + 0.01, -0.01, YELLOW], [F, u + 0.01, u + w - 0.01, HEAD, (lo + hi) / 2 - 0.02, -w + a, -w + b, YELLOW]);
  const eye = HEAD + 1;
  for (const [p, q, o] of [[0.36, 0.16, 0.02], [0.27, 0.28, 0.03], [0.16, 0.36, 0.04]]) out.push([F, mid - p, mid + p, HEAD + 0.02, eye + q, -w - o, o, DARK], [F, u - o, u + w + o, HEAD + 0.02, eye + q, -w / 2 - p, -w / 2 + p, DARK]);
  out.push([F, mid - 0.4, mid + 0.4, HEAD + 0.01, eye - 0.32, -w - 0.06, 0.06, YELLOW], [F, u - 0.06, u + w + 0.06, HEAD + 0.01, eye - 0.32, -w / 2 - 0.4, -w / 2 + 0.4, YELLOW]);
  return out;
};

/** A disc of a given radius cut in slices, since a round cannot reach as high as the dome. */
const disc = (r, y0, y1, col, n = 18) => Array.from({ length: n }, (_, k) => { const a = Math.PI * (k / n - 0.5), b = Math.PI * ((k + 1) / n - 0.5), d = r * Math.cos((a + b) / 2); return ['S', SIDE + r * Math.sin(a), SIDE + r * Math.sin(b), y0, y1, -W / 2 - d, -W / 2 + d, col]; });

const W = long[7], L = long[6], N = long[0], MID = W / 2, SIDE = 16.4, NORTH = N - SIDE;
const SLITS = [5.1, 10.6, 13.4, 19.4, 22.2, 27.4];
const FLOOR = 1.5, STEPS = 9;
const church = {
  name: 'acharnon-h3 church', at: AT, seed: 8556, levels: 3, gf: 5, fh: 3, back: 0, first: 9, paint: CREAM, slab: [0.02, CREAM], worn: 0.15,
  ring: RING,
  frames: { F: { wall: 7 }, S: { wall: 6 }, T: { wall: 0 }, a: { wall: 1 }, b: { wall: 2 }, c: { wall: 3 }, d: { wall: 4 }, e: { wall: 5 } },
  storeys: Object.fromEntries(long.map((l, k) => [k, [[l, 'blind']]])),
  plain: ['T', 'a', 'b', 'c', 'd', 'e', 'S', 'F'].flatMap((f) => [[f, 0, null, -0.8, f === 'F' ? 3.8 : 2.2, 0, STONE], [f, 0, null, f === 'F' ? 3.8 : 2.2, 5, 0, CREAM]]),
  boxes: [
    ...vault('F', MID, MID - 3.05, 5.2, 11.4), ...vault('S', SIDE, 6.5, 4.9, 20), ...vault('T', NORTH, 6.5, 4.88, 0.6),
    ...tower(0), ...tower(W - 3),
    ...[['S', 3, SIDE - 6.5], ['S', SIDE + 6.5, L], ['T', 0, NORTH - 6.5], ['T', NORTH + 6.5, N - 3], ['a', 0, long[1]], ['b', 0, long[2]], ['c', 0, long[3]], ['d', 0, long[4]], ['e', 0, long[5]]].map(([f, a, b]) => [f, a, b, EAVE - 0.3, EAVE + 0.08, -0.4, 0.1, RED]),
    ['S', -0.03, 0.36, 2.2, EAVE, 0, 0.05, RED], ['F', W - 0.36, W + 0.03, 3.8, EAVE, 0, 0.05, RED], ['F', -0.03, 0.36, 3.8, EAVE, 0, 0.05, RED],
    ...rim('S', SIDE, 4, 3.9, 7.8, 0.35), ...[-1.35, 1.35].map((d) => ['S', SIDE + d - 0.17, SIDE + d + 0.17, 7.8, 11.45, 0, 0.13, YELLOW]),
    ...rim('T', NORTH, 4, 3.9, 7.8, 0.35), ...rim('F', MID, 3.9, 3.9, 8.4, 0.45),
    // porch of the side door
    ['S', 4.3, 8.9, -0.6, 2.7, 0, 1.2, CREAM], ...arc(6.6, 2.3, 1.9, 2.7, 16).flatMap(([a, b, lo, hi]) => [['S', a, b, 2.65, (lo + hi) / 2, 0, 1.2, CREAM], ['S', a, b, lo - 0.32, hi + 0.05, 1.1, 1.36, RED]]),
    ['S', 4.25, 4.65, -0.6, 2.75, 1, 1.36, RED], ['S', 8.55, 8.95, -0.6, 2.75, 1, 1.36, RED],
    ['S', 10.1, 11.9, 2.35, 3.7, 0, 0.6, 0xc9bfae], ...[0, 1, 2, 3, 4].map((k) => ['S', 10.2, 11.8, 2.5 + 0.24 * k, 2.58 + 0.24 * k, 0.6, 0.63, 0x8d8475]),
    ...[10.3, 13.6, 16.9, 20.2, 23.5].map((u) => ['S', u, u + 2.3, 0.5, 1.6, 0, 0.09, DARK]),
    // the wide steps of the front between their marble walls
    ...Array.from({ length: STEPS }, (_, k) => ['F', 5, 15, -0.6, (FLOOR * (k + 1)) / STEPS, 0, 2.2 + 0.36 * (STEPS - k), MARBLE]),
    ['F', 4.7, 5, -0.6, FLOOR + 0.35, 0, 5.2, MARBLE], ['F', 15, 15.3, -0.6, FLOOR + 0.35, 0, 5.2, MARBLE],
    ['F', 18.6, 20.1, 0.9, 2.5, 0, 0.05, MARBLE], ['F', 18.7, 19.32, 1, 2.4, 0.05, 0.07, 0x5f7076], ['F', 19.38, 20, 1, 2.4, 0.05, 0.07, 0x5f7076],
    ['F', MID - 0.04, MID + 0.04, 15.8, 19.5, -0.5, -0.42, 0xb9b9b5],
    ...disc(5, EAVE, 16.2, CREAM), ...disc(5.15, 15.85, 16.5, RED), ...[[4.8, 17], [4.4, 17.5], [3.8, 18], [3, 18.45], [2, 18.8], [1, 19]].flatMap(([r, y]) => disc(r, 15.9, y, 0xd9b75a, 14)),
    ...Array.from({ length: 16 }, (_, k) => { const t = (Math.PI * (k + 0.5)) / 8, u = SIDE + 4.85 * Math.sin(t), o = -W / 2 + 4.85 * Math.cos(t); return ['S', u - 0.25, u + 0.25, 14.4, 15.5, o - 0.25, o + 0.25, DARK]; }),
    ['F', 4.6, 6.2, EAVE, EAVE + 1.1, -8.5, -7, 0x9a9c9a], ['S', 5.2, 7.2, EAVE, EAVE + 1.2, -3.2, -1.6, 0x9a9c9a],
  ],
  boards: [
    ...strips('S', 'acharnon-h3 glass', SIDE, 4, 3.9, 7.8, 0), ...strips('T', 'acharnon-h3 glass', NORTH, 4, 3.9, 7.8, 0), ...strips('F', 'acharnon-h3 mosaic', MID, 3.9, 3.9, 8.4, 0),
    ...SLITS.flatMap((u) => [['S', u - 0.5, u + 0.5, 4.75, 6.75, 0.05, 'acharnon-h3 slit'], ['T', N - u - 0.5, N - u + 0.5, 4.75, 6.75, 0.05, 'acharnon-h3 slit']]),
    ...[0, 1, 2, 3, 4, 5, 6].map((k) => ['S', (L * k) / 7, (L * (k + 1)) / 7, 0, 2.2, 0.03, 'acharnon-h3 stones']), ...[0, 1, 2, 3, 4].flatMap((k) => [0, 1].map((j) => ['F', (W * k) / 5, (W * (k + 1)) / 5, 1.9 * j, 1.9 * (j + 1), 0.03, 'acharnon-h3 stones'])),
    ['S', 4.75, 8.45, 0, 3.4, 1.24, 'acharnon-h3 triple'], ['F', 15.6, 18.2, 0, 3.4, 0.08, 'acharnon-h3 golden'],
    ...[[5.9, 7.9, 4.3], [9, 11.7, 4.9], [12.8, 14.8, 4.3]].map(([a, b, y]) => ['F', a, b, FLOOR, y, 0.07, 'acharnon-h3 door']),
  ],
  pictures: {
    ...cut('acharnon-h3 glass', 4, 3.9, 60, lattice), ...cut('acharnon-h3 mosaic', 3.9, 3.9, 70, mosaic), 'acharnon-h3 slit': [90, 180, slit], 'acharnon-h3 stones': [420, 220, stones],
    'acharnon-h3 triple': [370, 340, triple], 'acharnon-h3 golden': [286, 374, golden], 'acharnon-h3 door': [220, 300, door],
  },
  hedges: [['S', -1, 29, 5.6, 1]],
  street: [
    ['cypress', 'F', 25.6, 6, 1.15], ['orange', 'F', 25.7, 11, 1], ['orange', 'F', 25.5, 16.5, 1],
    ...[1.5, 6, 15.7, 21.2, 24, 27].map((u) => ['orange', 'S', u, 7, 0.9]), ['lamp', 'S', 19, 5],
  ],
};

export const PORTRAITS = { '16_7': { 8556: church } };
