// The famous buildings of Larissa. Written like those of Thessaloniki: metres along (u) and out of (v) a wall, and the words of ../site.mjs.
// The outlines are the map's. Heights and colours are read off photographs, against doors, storeys and people: each recipe says which, and of what year.
import { GLASS, ROUGH, SLABS, SLOTS, circle, grow, range } from '../site.mjs';
import { across, light, out } from '../more.mjs';
import { arch, dice, gabled, lerp, mid, ring } from './shapes.mjs';
import { GROUNDS } from './larissa-grounds.mjs';
import { PIT, THEATRE } from '../../src/cities/larissa/digs-plan.js';

const IRON = 0x2f3133, OCHRE = 0xd8bd80, BRICK = 0x7a4436, RUBBLE = 0xb9a88c;
const near = (S, p) => S.H(p[0], p[1]);
/** What follows is measured from a height above the sea. */
const from = (S, h) => { if (!S.steps) (S.steps = true), (S.y = S.low); S.up = h - S.y; };

// ---------------------------------------------------------------- the hill and its foot
/** The first ancient theatre, 3rd century BC, from photographs of the municipality (2009 and 2015), of 2016 (Wikimedia Commons) and of 2019 from Βενιζέλου (Mapillary): rows of marble broken here and there, ten wedges between eleven stairs, the walls of the stage
    house up to a man's height. The bowl lies below the street: src/cities/larissa/digs.js cuts it out of the ground, and the grass between its edge and the stones is drawn here. */
function theatre(S, [cavea, stage]) {
  const c = [-105.5, -201], r = dice(31), marble = [0xd6cdb9, 0xc9bfa9, 0xe2dbc9, 0xb9ad95, 0xd0c4ac], pale = 0xd9c3ab, ROWS = 19, r0 = 13.2, r1 = 32, top = 6.4, a0 = -194, a1 = 26, WEDGES = 10;
  from(S, PIT);
  S.flood = 0.95;
  const at = (a, q) => [c[0] + Math.cos((a * Math.PI) / 180) * q, c[1] + Math.sin((a * Math.PI) / 180) * q], step = (r1 - r0) / ROWS, turn = (a1 - a0) / WEDGES;
  for (let w = 0; w < WEDGES; w++) for (let k = 0; k < ROWS; k++) {
    if (k > 13 && r() < 0.22) continue; // the upper rows have gaps
    const a = a0 + w * turn + 1.6, e = a0 + (w + 1) * turn - 1.6, q = r0 + k * step, n = 4, y = 0.35 + (k * (top - 0.5)) / ROWS + (r() - 0.5) * 0.14;
    S.prism([...range(a, e, n).map((t) => at(t, q)), ...range(e, a, n).map((t) => at(t, q + step * 1.6))], Math.max(0.42, y - 0.9), y, marble[Math.floor(r() * 5)], { roof: marble[Math.floor(r() * 5)], pat: [SLABS, 1.1, 0.9] });
  }
  for (let w = 0; w <= WEDGES; w++) { const a = a0 + w * turn, [p, q] = [at(a, r0), at(a, r1)], F = S.face(p, q, at(a + 40, r1)); F.slope(0, F.L, -0.4, 0.4, 0, 0.5, top - 0.1, 0xe9e4d6); }
  // the ground under the stones, for where a row is missing
  for (let k = 0; k < 24; k++) { const [a, e] = [k, k + 1].map((i) => lerp(a0, a1, i / 24)), P = (t, q, y) => { const [x, z] = at(t, q); return [x, y, z]; }; S.skin([[a], [e]].map(([t]) => [P(t, r0 + 0.3, 0.1), P(t, r1 + 0.4, top - 0.55), P(t, r1 + 0.4, 0), P(t, r0 + 0.3, 0)]), [0x9d8d6d, 0x9d8d6d, 0x9d8d6d, 0x9d8d6d]); }
  // the two walls that hold the ends of the rows
  for (const a of [a0, a1]) { const F = S.face(at(a, r0 + 1), at(a, r1 + 0.6), c); F.slope(0, F.L, -0.45, 0.45, 0, 1.5, top + 0.5, pale, { pat: [SLABS, 1.3, 0.62] }); }
  // the grass up to the edge of the cut
  const rim = THEATRE, hit = (a) => { const d = [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)]; let t = 0; rim.forEach((p, i) => { const q = rim[(i + 1) % rim.length], e = [q[0] - p[0], q[1] - p[1]], w = [p[0] - c[0], p[1] - c[1]], k = d[0] * e[1] - d[1] * e[0], s = (w[0] * d[1] - w[1] * d[0]) / k; if (s >= 0 && s <= 1) t = Math.max(t, (w[0] * e[1] - w[1] * e[0]) / k); }); return t; };
  const bank = (a) => { const far = hit(a), seats = a <= a1 || a >= 360 + a0, p = at(a, far + 0.4), q = seats ? at(a, r1 + 0.2) : at(a, Math.max(far - 6.5, 20)), y = near(S, p) - PIT + 0.06; return [[p[0], y, p[1]], [q[0], seats ? top - 0.1 : 0.05, q[1]], [q[0], -1, q[1]], [p[0], -1, p[1]]]; };
  const marks = [...range(-90, 270, 61), a1 + 0.01, 360 + a0 - 0.01].map((a) => (a > 270 ? a - 360 : a)).sort((a, b) => a - b);
  for (let k = 1; k < marks.length; k++) S.skin([bank(marks[k - 1]), bank(marks[k])], [0x7f8a4a, 0x8a7d5a, 0x8a7d5a, 0x8a7d5a], { flood: 0.35 });
  // the stage house: four rooms of worked blocks, and the columns before it
  const [R, ...rooms] = stage?.rings ?? [];
  if (R) {
    S.prism(R, 0, 1.9, pale, { holes: rooms, pat: [SLABS, 1.25, 0.6], roof: 0xcbbfa8 });
    for (const F of S.around(R)) if (F.L > 6) for (let u = 0.4; u + 1.7 < F.L; u += 2.1 + r() * 2.4) F.box(u, u + 1.1 + r(), -0.85, -0.02, 1.9, 2.2 + Math.floor(r() * 3) * 0.55, marble[Math.floor(r() * 4)], { pat: [SLABS, 1.2, 0.55] });
    const F = S.face([-122, -193], [-94, -190.2], [-108, -182]);
    F.box(0, F.L, -0.4, 0.4, 0, 0.35, 0xd2c8b4);
    range(1.2, F.L - 1.2, 9).forEach((u, k) => { const h = [0.9, 1.4, 0.6, 2.7, 2.6, 0.8, 2.5, 2.4, 3.1][k]; S.prism(circle(...F.at(u, 0), 0.3, 8), 0.35, 0.35 + h, 0xdfd8c8); });
  }
  // along the street: a low wall that people sit on, and an iron rail
  S.settle([[-104.9, -165.5]], 0);
  const wall = [[-73, -162.6], [-104.9, -166.5], [-117.9, -168.6], [-128, -172.4], [-162, -188.6]];
  S.block(rim);
  for (let k = 1; k < wall.length; k++) {
    const F = S.face(wall[k - 1], wall[k], [wall[k][0], wall[k][1] + 20]); // its face to the dig
    const b = near(S, F.at(F.L / 2, 0)) + 0.1; from(S, b);
    F.box(-0.2, F.L + 0.2, -0.3, 0.3, 0, 0.55, 0xa79d8a, { pat: [ROUGH, 0.7, 0.28], roof: 0xc6beae });
    F.fins(0.2, F.L - 0.2, Math.round(F.L / 1.9), 0.07, -0.05, 0.05, 0.55, 1.75, IRON), F.slabs(0, F.L, [0.8, 1, 1.2, 1.4, 1.66], 0.035, -0.02, 0.02, IRON);
  }
}

/** The cathedral over the river, from photographs of the bridge (Wikimedia Commons, 2008, 2011 and 2020, and Mapillary, 2019): ochre walls, arches of dark brick, a wide drum with a window at each side, a porch along the north. */
function achillios(S, [b]) {
  const c = mid(b.rings[0]), F = S.face([-281.2, -335.8], [-248.4, -332.3], c), tile = 0x84483a, trim = 0xe3cb92, W = 33, E = 36.6, box = (u0, u1, v0, v1, ...a) => F.box(u0, u1, v0, v1, ...a), SOUTH = S.face(F.at(E, -23.9), F.at(0, -23.9), c), EAST = S.face(F.at(E, -3.3), F.at(E, -23.9), c), WEST = S.face(F.at(0, -23.9), F.at(0, -3.3), c), along = across(F), deep = across(F, 90);
  S.settle(b.rings[0], 0.5);
  S.flood = 0.9;
  const v0 = -23.9, v1 = -3.3, m = (v0 + v1) / 2, M = 17.5;
  box(-0.12, E + 0.12, v0 - 0.12, v1 + 0.12, 0, 1.1, 0xb9ab8c, { pat: [SLABS, 1.4, 1.1] });
  // aisles, nave, the arm across them
  box(0, E, v0, v1, 0, 11, OCHRE), box(-0.4, E + 0.4, v0 - 0.4, v1 + 0.4, 10.8, 11.1, trim), S.prism(F.quad(-0.5, E + 0.5, v0 - 0.5, v1 + 0.5), 11.1, 12.9, tile, { shape: 2, rh: 1.75 });
  gabled(S, F.quad(0, E, m - 5.8, m + 5.8), 11, 13.8, 2.9, OCHRE, tile, deep);
  gabled(S, F.quad(M - 6.6, M + 6.6, v0 - 0.65, v1 + 0.65), 0, 13.6, 3.6, OCHRE, tile, along);
  box(M - 7.2, M + 7.2, m - 7.2, m + 7.2, 13, 16.4, OCHRE, { shape: 0 }), S.prism(F.quad(M - 7.7, M + 7.7, m - 7.7, m + 7.7), 16.4, 17.7, tile, { shape: 2, rh: 1.2 });
  // the drum: sixteen windows between pilasters
  const q = (r, n = 32) => circle(...F.at(M, m), r, n), P = F.at(M, m), drum = q(6.7, 16);
  S.prism(q(7), 16.6, 17.5, OCHRE), S.prism(drum, 17.4, 21.6, OCHRE), S.prism(q(7.35), 21.3, 21.8, trim);
  for (const G of S.around(drum)) light(G, G.L / 2, 1.45, 18, 20.4, { v: 0.05, frame: BRICK, rim: 0.28, bars: [0.72, 0.6], lit: 0.6 }), G.box(-0.18, 0.18, -0.1, 0.3, 17.5, 21.3, trim);
  S.prism(q(7.4), 21.75, 26.1, tile, { shape: 5, rh: 4.3 });
  const cross = ([x, z], y, h = 1.6) => (S.prism(circle(x, z, 0.09, 4), y, y + h, 0xe4d9a8), S.face([x - 0.45 * F.d[0], z - 0.45 * F.d[1]], [x + 0.45 * F.d[0], z + 0.45 * F.d[1]], c).box(0, 0.9, -0.07, 0.07, y + h * 0.62, y + h * 0.62 + 0.16, 0xe4d9a8));
  cross(P, 26, 2);
  for (const [G, u] of [[F, M], [SOUTH, E - M]]) {
    const v = G === F ? -2.62 : 0.68;
    S.prism(G.quad(u - 3.8, u + 3.8, v - 0.1, v + 0.08), 8.3, 14.9, 0x39434b, { pat: [GLASS, 1.52, 1.1], from: 8.3, shape: 4, rh: 3.8, dir: G.along(), lit: 0.7 }), ring(G, u, 3.8, 0.42, v, v + 0.24, 11.1, BRICK, { n: 16 });
    for (const t of [-1, 1]) G.box(u + t * 4.01 - 0.21, u + t * 4.01 + 0.21, v, v + 0.24, 8.3, 11.1, BRICK);
    for (const s of [-2.3, -0.8, 0.8, 2.3]) G.box(u + s - 0.17, u + s + 0.17, v, v + 0.22, 8.3, 12.1 + (Math.abs(s) < 1 ? 1.8 : 0.4), trim);
    G.box(u - 4.3, u + 4.3, v - 0.1, v + 0.3, 7.9, 8.25, trim), cross(G.at(u, v), 17.4);
    for (const s of [3.2, 7.4]) for (const t of [-1, 1]) { const w = u + t * (s + 6.2); if (w > 1 && w < E - 1) for (const d of [-0.62, 0.62]) light(G, w + d, 0.85, 7.7, 9.5, { v: v - 0.68, frame: BRICK, rim: 0.22, lit: 0.5 }); }
  }
  // the east end: the altar room under a half dome
  const A = F.at(E, m), apse = circle(...A, 5.3, 20);
  S.prism(apse, 0, 9.6, OCHRE), S.prism(circle(...A, 5.55, 20), 9.4, 9.8, trim), S.prism(circle(...A, 5.8, 20), 9.7, 12.7, tile, { shape: 5, rh: 2.9 });
  for (const G of S.around(circle(...A, 5.3, 12))) if (G.n[0] * F.d[0] + G.n[1] * F.d[1] > 0.4) light(G, G.L / 2, 0.8, 3.4, 6.2, { v: 0.2, frame: BRICK, rim: 0.2 });
  cross(F.at(E, m), 16.4), cross(F.at(0, m), 16.4);
  for (const u of [3.1, EAST.L - 3.1]) light(EAST, u, 0.8, 5, 7, { frame: BRICK, rim: 0.2 });
  light(WEST, WEST.L / 2, 3, 0.6, 5.2, { frame: BRICK, rim: 0.4, door: true, glass: 0x4a3222 }), light(WEST, WEST.L / 2, 3.6, 8.2, 12.6, { v: 0.02, frame: BRICK, rim: 0.35, lit: 0.5 });
  // the porches, north and south: arches of brick on white columns under a lean roof
  for (const [G, n, u0, u1, base] of [[F, 9, 0, W, 0], [S.face(F.at(29.2, -27.6), F.at(8.6, -27.6), c), 6, 0, 20.6, 0]]) {
    const w = (u1 - u0) / n, r = w / 2 - 0.27, D = G === F ? 3.3 : 3.7;
    G.box(u0, u1, -D, 0, base, 0.45, 0xc9c0ac), G.box(u0, u1, -D, -D + 0.08, 0.45, 5.9, 0xf0ead9);
    for (let k = 0; k <= n; k++) G.columns([u0 + 0.27 + ((u1 - u0 - 0.54) * k) / n], -0.27, 0.22, 0.45, 3.3, 0xf1eee6, 10);
    for (let k = 0; k < n; k++) arch(G, u0 + w * (k + 0.5), r, -0.5, -0.02, 3.3, 6, OCHRE), ring(G, u0 + w * (k + 0.5), r, 0.34, -0.3, 0.06, 3.3, BRICK, { n: 8 }), light(G, u0 + w * (k + 0.5), 0.9, 1.2, 3.2, { v: -D + 0.1, frame: BRICK, rim: 0.18 });
    G.box(u0 - 0.3, u1 + 0.3, -D, 0.45, 5.95, 7.5, tile, { shape: 3, rh: 1.45, dir: out(G) });
    if (G === F) for (const k of [2, 3, 4, 5]) S.prism(G.quad(w * (k + 0.06), w * (k + 0.94), -2, 0.5), 5.95, 7.35, OCHRE, { shape: 1, rh: 1.2, dir: across(G), roof: tile });
  }
}
/** Its bell tower stands apart at the south-west corner, four storeys of openings that grow in number upwards. */
function belfry(S, [b]) {
  const R = b.rings[0], c = mid(R), tile = 0x84483a, trim = 0xe3cb92, base = S.faces(R.length === 4 ? R : circle(...c, 4.6, 4)), q = base[0].quad(base[0].L / 2 - 3, base[0].L / 2 + 3, -base[1].L / 2 - 3, -base[1].L / 2 + 3);
  S.settle(R, 0.5), (S.flood = 0.9);
  S.prism(R, 0, 5.6, OCHRE), S.prism(grow(R, 0.35), 5.4, 5.8, trim), S.prism(grow(R, 0.6), 5.8, 7.2, tile, { shape: 2, rh: 1.3 });
  for (const G of S.faces(R)) for (const u of [0.3, 0.7]) light(G, G.L * u, 1.5, 0.4, 3.4, { frame: BRICK, rim: 0.25 });
  S.prism(q, 5.6, 22.1, OCHRE);
  for (const y of [10.4, 15, 18.4, 22.1]) S.prism(grow(q, 0.28), y, y + 0.35, trim);
  for (const G of S.faces(q)) {
    light(G, 3, 0.95, 7.4, 9.6, { frame: BRICK, rim: 0.22 });
    for (const d of [-0.62, 0.62]) light(G, 3 + d, 0.85, 11.6, 13.7, { frame: BRICK, rim: 0.2 });
    for (const d of [-1.15, 0, 1.15]) light(G, 3 + d, 0.8, 15.9, 17.6, { frame: BRICK, rim: 0.18 });
    // the bells hang behind a tall open arch in each side, under a gable
    arch(G, 3, 1.75, -0.6, 0, 25, 27.6, OCHRE, { n: 12 }), ring(G, 3, 1.75, 0.32, -0.3, 0.08, 25, BRICK, { n: 12 });
    G.box(0, 1.25, -0.6, 0, 22.4, 27.6, OCHRE), G.box(4.75, 6, -0.6, 0, 22.4, 27.6, OCHRE);
    G.box(1.2, 4.8, -0.35, -0.25, 22.4, 23.4, IRON, { pat: [SLOTS, 0.2, 1], lit: 0 });
    S.prism(G.quad(-0.2, 6.2, -3, 0.15), 27.5, 28.9, OCHRE, { shape: 1, rh: 1.3, dir: across(G), roof: tile });
  }
  S.prism(circle(...mid(q), 0.75, 10), 24.4, 25.6, 0x8b7a45, { shape: 5, rh: 0.9 });
  S.prism(circle(...mid(q), 0.09, 4), 28.7, 30.7, 0xe4d9a8);
}

/** The Μπεζεστένι, the covered market of about 1500, on the top of the hill: four walls without a roof, of rubble with rows of brick, the gate in the short side walled up. From photographs of the municipality (2015) and Wikimedia Commons (2019). */
function bezesten(S, [b]) {
  const R = b.rings[0], c = mid(R), o = { pat: [ROUGH, 0.62, 0.3], roof: 0xa3957d }, r = dice(5);
  S.settle(R, 0.35), (S.flood = 0.95);
  S.prism(R, 0, 7.4, RUBBLE, { ...o, holes: [grow(R, -1.7)] });
  for (const G of S.faces(R)) {
    for (let u = 0; u < G.L - 0.2; ) { const w = Math.min(G.L - u, 2.6 + r() * 3.4), h = 7.9 + (u / G.L) * 1 + r() * 0.35; G.box(u, u + w, -1.7, 0, 7.4, h, RUBBLE, o), (u += w); }
    S.prism(G.quad(-0.5, G.L + 0.5, -0.4, 0.5), 0, 0.9, 0xa99a80, o); // the ledge it stands on
    G.box(0, G.L, -0.2, 0.05, 0.9, 2.6, 0xcdbd9e, { pat: [SLABS, 0.95, 0.56] }); // reused blocks below, from older buildings
    for (const y of [3.4, 4.9]) G.box(0, G.L, -0.2, 0.04, y, y + 0.28, 0x9c6f58, { pat: [ROUGH, 0.3, 0.09] });
    const m = G.L / 2, big = 1.55;
    for (const s of [-2, -1, 1, 2]) { const u = m + (s * G.L) / 5.4; if (u > 2 && u < G.L - 2) ring(G, u, 1.35, 0.34, -0.1, 0.09, 4.3, 0x9c6f58, { n: 8 }); }
    ring(G, m, big, 0.55, -0.1, 0.16, 4, 0x9c6f58, { n: 10 }), light(G, m, big * 2, 0.95, 5.5, { v: 0.04, frame: null, glass: 0x7f715b, door: true }), G.box(m - big - 0.45, m - big, 0, 0.14, 0.9, 4, 0xcdbd9e, { pat: [SLABS, 0.6, 0.5] }), G.box(m + big, m + big + 0.45, 0, 0.14, 0.9, 4, 0xcdbd9e, { pat: [SLABS, 0.6, 0.5] });
  }
}

// ---------------------------------------------------------------- further down
/** The Mill of Παππάς, 1893, from photographs (Wikimedia Commons, 2018 and 2019, and the municipality, 2016): three floors of grey rubble with windows framed in brick, and in the middle a tower of five with ribs of cement and a round gable. */
function mill(S, [b]) {
  const F = S.face([107.8, -538.8], [117.8, -542.5], [130, -560]), stone = 0xb5b1a6, brick = 0xa8705c, tile = 0x8a5242, cement = 0xb9bdb0, frame = 0x966a58, wood = 0x7a4726, o = { pat: [ROUGH, 0.55, 0.32] }, back = 2.4, H = 3.7;
  S.settle([F.at(14, 25), F.at(29, 28), F.at(45, 26)], 0.5), (S.flood = 0.8);
  const block = (u0, u1, v0, v1, h, rh, dir) => { const q = F.quad(u0, u1, v0, v1); S.prism(q, 0, h, stone, o), S.prism(grow(q, 0.12), h - 0.35, h + 0.05, brick, { pat: [ROUGH, 0.3, 0.1] }), S.prism(grow(q, 0.55), h + 0.05, h + rh, tile, { shape: dir === undefined ? 2 : 1, rh: rh - 0.1, dir }); return q; };
  const window = (G, u, y, w = 1.15, h = 1.75) => { G.box(u - w / 2 - 0.3, u + w / 2 + 0.3, -0.05, 0.05, y - 0.22, y + h + 0.32, frame, { pat: [ROUGH, 0.3, 0.1] }), G.box(u - w / 2, u + w / 2, 0, 0.08, y, y + h, wood), G.box(u - w / 2 + 0.1, u + w / 2 - 0.1, 0.02, 0.1, y + 0.1, y + h - 0.1, 0x20262b, { pat: [GLASS, (w - 0.2) / 2, (h - 0.2) / 3], from: y + 0.1, lit: 0.7 }); };
  const rows = (G, us, floors, y = 1) => { for (const u of us) for (let f = 0; f < floors; f++) window(G, u, y + f * H); };
  const wings = [block(13.7, 22.8, 5, 24.6, 11.6, 2.3), block(36.2, 46.3, 5, 25.3, 11.6, 2.3)], low = block(0, 13.7, 0, 18.7, 4.6, 1.8);
  block(46.3, 52.4, 1, 21, 4.6, 1.8), block(10.7, 32.2, -3.6, 5, 7.8, 2);
  for (const q of [...wings, low]) for (const G of S.faces(q)) if (G.L > 5) { const n = Math.max(1, Math.round(G.L / 4.4)); rows(G, range(G.L / n / 2, G.L - G.L / n / 2, n), q === low ? 1 : 3); }
  // the tower
  const T = F.quad(22.7, 36.3, back, 27.5), G = S.face(F.at(22.7, 27.5), F.at(36.3, 27.5), F.at(29, 0)), w = G.L / 3, h = 17.4;
  S.prism(T, 0, 11.6, stone, o), S.prism(T, 11.6, h, brick, { pat: [ROUGH, 0.3, 0.1] }), S.prism(grow(T, 0.5), h, h + 1.6, tile, { shape: 2, rh: 1.5 });
  for (const E of S.faces(T)) { E.box(0, E.L, 0, 0.07, 14.7, 15.1, cement), E.box(-0.1, E.L + 0.1, -0.1, 0.14, h - 0.35, h, cement); if (E.L > 15) { const n = 4; for (let k = 0; k < n; k++) window(E, (E.L * (k + 0.5)) / n, 12.4, 1.15, 1.6), window(E, (E.L * (k + 0.5)) / n, 15.6, 1.1, 0.9); } }
  for (let k = 0; k <= 3; k++) for (const d of k % 3 ? [-0.22, 0.22] : [k ? -0.45 : 0.45]) { const u = k * w + d; G.box(u - 0.2, u + 0.2, 0, 0.3, 0, h, cement); }
  for (let k = 0; k < 3; k++) {
    const u = (k + 0.5) * w;
    // stone goes up into the brick in a round head
    G.S.prism(G.quad(u - w / 2 + 0.45, u + w / 2 - 0.45, 0, 0.06), 11, 13, stone, { ...o, shape: 4, rh: 1.4, dir: G.along() }), ring(G, u, w / 2 - 0.45, 0.35, 0, 0.12, 11.6, brick);
    for (let f = k === 0 ? 1 : 0; f < 3; f++) window(G, u, 1 + f * H);
    window(G, u, 12.9, 1.05, 1.6), window(G, u, 15.7, 1.1, 0.75);
  }
  light(G, w / 2, 1.5, 0.15, 3, { v: 0.08, frame, rim: 0.3, flat: true, glass: wood, door: true }), G.box(w / 2 - 1.3, w / 2 + 1.3, 0, 1.2, 3.5, 3.62, IRON);
  G.S.prism(G.quad(G.L / 2 - 1.75, G.L / 2 + 1.75, -5, 0.05), h - 0.1, h + 2.7, 0xece6d4, { shape: 4, rh: 1.75, dir: G.along(), roof: tile }), window(G, G.L / 2, h + 0.35, 0.95, 1.2);
  // the glass porch of the museum in the right wing
  const P = S.face(F.at(36.4, 25.3), F.at(46.3, 25.3), F.at(40, 0));
  P.box(1, 4.2, 0, 3.4, 0.05, 3.4, 0x33424a, { pat: [GLASS, 1.06, 3.2], shape: 4, rh: 0.7, dir: P.along(), roof: 0x8f989a, lit: 0.9 });
}

/** The Γενί Τζαμί, once the museum of antiquities, from a photograph of 2011 (Wikimedia Commons): three arches of a porch under three domes, a low tiled hall behind, the minaret cut off above its balcony. */
function mosque(S, [b]) {
  const c = mid(b.rings[0]), F = S.face([286.4, -117.7], [295.6, -128], c), YELLOW = 0xdfc98e, white = 0xf3f0e6, tile = 0x8d4434; // its front looks at 31ης Αυγούστου, and the step in the outline beside it is the foot of the minaret
  const L = F.L, D = 19.6, body = F.quad(0.7, L - 0.4, -D, -3.9);
  S.settle(b.rings[0], 0.6), (S.flood = 0.95);
  S.prism(body, 0, 6.7, YELLOW), S.prism(grow(body, 0.4), 6.6, 6.95, white), S.prism(grow(body, 0.75), 6.95, 9.3, tile, { shape: 2, rh: 2.3 });
  F.box(0, L, -4, 0, 0, 0.5, 0xb9b3a4);
  const w = L / 3, r = w / 2 - 0.62;
  for (let k = 0; k < 3; k++) {
    const u = (k + 0.5) * w;
    arch(F, u, r, -0.55, 0, 3.7, 6.7, YELLOW, { n: 14 }), ring(F, u, r, 0.3, -0.3, 0.08, 3.7, white, { n: 14 });
    k === 1 ? light(F, u, 1.9, 0.5, 4.2, { v: -3.85, frame: white, rim: 0.2, glass: 0x6e6353, door: true }) : light(F, u, 1.4, 1.5, 3.9, { v: -3.85, frame: white, rim: 0.16, bars: [0.47, 0.5] });
    S.prism(circle(...F.at(u, -2), k === 1 ? 2.4 : 2.1, 24), 7, 8.75 + (k === 1 ? 0.45 : 0), 0xe0cc8f, { shape: 5, rh: k === 1 ? 2 : 1.6 }), S.prism(circle(...F.at(u, -2), 0.07, 5), 8.6, 9.8, white);
  }
  for (let k = 0; k <= 3; k++) { const u = Math.min(L - 0.62, Math.max(0.62, k * w)); F.box(u - 0.62, u + 0.62, -0.62, 0.02, 0, 3.75, YELLOW), F.box(u - 0.4, u + 0.4, -0.5, 0.12, 0, 3.6, white), F.box(u - 0.7, u + 0.7, -0.65, 0.18, 3.5, 3.8, white), F.box(u - 0.3, u + 0.3, 0, 0.1, 3.8, 6.6, white); }
  F.box(-0.25, L + 0.25, -4.2, 0.35, 6.6, 7.05, white);
  for (const G of S.faces(body)) if (G.n[0] * F.n[0] + G.n[1] * F.n[1] < 0.5) for (const t of G.L > 14 ? [0.14, 0.38, 0.62, 0.86] : [0.25, 0.75]) light(G, G.L * t, 1.3, 1.7, 4.3, { frame: white, rim: 0.16 });
  const m = F.at(0.2, -5.6), q = (r, n = 16) => circle(...m, r, n);
  S.prism(q(1.75, 8), 0, 3.4, YELLOW), S.prism(q(1.75, 8), 3.4, 5.4, YELLOW, { shape: 6, rh: 1.9 }), S.prism(q(1.15), 3.4, 15.6, YELLOW);
  for (const [y, r1, t] of [[13.4, 1.25, 0.2], [15.2, 1.4, 0.35], [15.55, 1.65, 0.3], [15.85, 1.85, 1.2], [17.05, 1.95, 0.25]]) S.prism(q(r1), y, y + t, 0xe3d29b);
  // wall and railing to the street
  const Y = S.face(F.at(-0.8, 3.4), F.at(L + 0.8, 3.4), c);
  for (const [a, e] of [[0, Y.L / 2 - 1.7], [Y.L / 2 + 1.7, Y.L]]) Y.box(a, e, -0.2, 0.1, 0, 1, white), Y.box(a, e, -0.1, 0, 1, 2.3, IRON, { pat: [SLOTS, 0.16, 1.3], lit: 0 });
  for (const u of [Y.L / 2 - 1.7, Y.L / 2 + 1.7]) Y.box(u - 0.3, u + 0.3, -0.45, 0.15, 0, 2.6, white), S.prism(circle(...Y.at(u, -0.15), 0.25, 8), 2.6, 3.1, white, { shape: 5, rh: 0.45 });
  Y.box(Y.L / 2 - 1.4, Y.L / 2 + 1.4, -0.12, -0.05, 0.1, 2.4, IRON, { pat: [SLOTS, 0.17, 2.3], lit: 0 });
}

/** Άγιος Νικόλαος on Παπαναστασίου, from photographs of the streets round it (Mapillary, 2019 and 2023): white plaster, a tower of three storeys of arches at the corner, a round dome of tiles, a many-sided altar room to the avenue. The south side was not to be seen. */
function nikolaos(S, [b]) {
  const c = mid(b.rings[0]), F = S.face([-163.7, 501.5], [-149.6, 498.9], c), wall = 0xe9e3d4, tile = 0x9c5a48, trim = 0xf4f0e6, all = across(F), deep = across(F, 90), M = 26, m = -13;
  S.settle(b.rings[0], 0.5), (S.flood = 0.7);
  const q = (u0, u1, v0, v1) => F.quad(u0, u1, v0, v1);
  S.prism(q(0.3, 40, -23.7, -0.3), 0, 9.4, wall), S.prism(q(-0.2, 40.5, -24.2, 0.2), 9.4, 11.4, tile, { shape: 2, rh: 1.9 });
  gabled(S, q(1, 40, m - 6, m + 6), 9, 13.2, 2.9, wall, tile, deep), gabled(S, q(M - 6.6, M + 6.6, -31, 3.9), 0, 12.6, 3.2, wall, tile, all);
  S.prism(q(14.6, 37.6, -28, 2.6), 0, 6.2, wall), S.prism(q(14.2, 38, -28.4, 3), 6.2, 7.6, tile, { shape: 2, rh: 1.3 });
  const o = (r, n) => circle(...F.at(M, m), r, n), drum = o(6, 16);
  S.prism(q(M - 6.6, M + 6.6, m - 6.6, m + 6.6), 12, 16, wall), S.prism(drum, 16, 19.4, wall), S.prism(o(6.4, 24), 19.3, 19.7, trim), S.prism(o(6.35, 24), 19.7, 23.7, tile, { shape: 5, rh: 3.9 }), S.prism(circle(...F.at(M, m), 0.09, 4), 23.6, 25.4, 0xe4d9a8);
  for (const G of S.around(drum)) light(G, G.L / 2, 1.1, 16.9, 18.8, { v: 0.04, frame: trim, rim: 0.2, lit: 0.5 });
  const E = F.at(40, m), apse = circle(...E, 6.2, 10);
  S.prism(apse, 0, 9.8, wall), S.prism(circle(...E, 6.6, 10), 9.8, 12, tile, { shape: 6, rh: 2.1 });
  for (const G of S.around(apse)) if (G.n[0] * F.d[0] + G.n[1] * F.d[1] > 0.3) light(G, G.L / 2, 0.7, 5, 7.6, { frame: trim, rim: 0.14 });
  // the arm to Ηπείρου: a door in a tall blind arch, three small windows in the gable
  for (const [G, u] of [[S.face(F.at(M - 6.6, 3.9), F.at(M + 6.6, 3.9), c), 6.6], [S.face(F.at(M + 6.6, -31), F.at(M - 6.6, -31), c), 6.6]]) { ring(G, u, 3.1, 0.35, 0, 0.14, 7.2, trim, { n: 12 }), light(G, u, 2.2, 0.4, 3.6, { frame: trim, rim: 0.25, door: true, glass: 0x4a3222 }); for (const d of [-1.7, 0, 1.7]) light(G, u + d, 1.1, 6.2, 8.8 + (d ? 0 : 0.7), { frame: trim, rim: 0.16 }); }
  for (const u of [4, 9]) light(S.face(F.at(0, -0.3), F.at(14, -0.3), c), u + 3, 1, 4.6, 7, { frame: trim, rim: 0.16 });
  const t = q(-0.2, 6, -6, 0.2);
  S.prism(t, 0, 22.4, wall);
  for (const y of [9.4, 14.4, 18.8, 22.2]) S.prism(grow(t, 0.22), y, y + 0.35, trim);
  for (const G of S.faces(t)) for (const [y, h, n] of [[10.4, 3.3, 2], [15.5, 2.7, 3], [19.6, 2.1, 4]]) for (let k = 0; k < n; k++) light(G, G.L / 2 + (k - (n - 1) / 2) * (4.6 / n), 3.3 / n, y, y + h, { frame: trim, rim: 0.14, glass: 0x2a2724, lit: 0.1 });
  S.prism(grow(t, 0.6), 22.5, 24, tile, { shape: 2, rh: 1.4 }), S.prism(circle(...mid(t), 0.07, 4), 23.8, 25.4, 0xe4d9a8);
}

/** Name, outlines it replaces, recipe, from how far it is seen. */
export const LANDMARKS = [
  ["Α' Αρχαίο Θέατρο Λάρισας", ['w134388481', 'r13136745'], theatre, 700],
  ['Άγιος Αχίλλιος', ['w135394675'], achillios, 2000],
  ['Καμπαναριό του Αγίου Αχιλλίου', ['w598285001'], belfry, 2000],
  ['Μπεζεστένι', ['w396037214'], bezesten, 900],
  ['Μύλος του Παππά', ['w155197540'], mill, 1200],
  ['Γενί Τζαμί', ['w135399943'], mosque, 700],
  ['Άγιος Νικόλαος Λάρισας', ['w135401060'], nikolaos, 900],
  ...GROUNDS,
];
