// ΟΑΚΑ, the Olympic complex of Μαρούσι: shapes for tools/more.mjs. It lies just outside the northern edge of the map, and Σπύρου Λούη, Ολύμπου and Κηφισίας look at it: until now there was a bare field with boxes.
// Outlines from OpenStreetMap, in metres of the game. Heights and what it looks like: from photographs of the streets round it (Mapillary, 2014-2026), and from what is written about the roof of Santiago Calatrava
// (2004): two leaves of glass that hang from two arches of 72 m, 304 m long. What no street shows is a guess: the seats, the pitch, the far sides.
import { GLASS, LOUVRE, range, SLABS } from './site.mjs';

const PAINT = 0xf4f3ef, PANE = 0xcfdde2, UNDER = 0xdfe3e2, CEMENT = 0xa7a39a, SHADE = 0x86827a, CABLE = 0xe4e6e6, SEAT = 0x9db4c6;
const hyp = Math.hypot, mix = (a, b, t) => a.map((v, k) => v + (b[k] - v) * t), unit = (v) => { const l = hyp(...v) || 1; return v.map((c) => c / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** A tube of `sides` along points [x, y, z], r thick: a number, or one for each of them. */
export function tube(S, pts, r, col, { sides = 8, ...o } = {}) {
  S.skin(pts.map((p, i) => {
    const t = unit(pts[Math.min(i + 1, pts.length - 1)].map((v, k) => v - pts[Math.max(i - 1, 0)][k])), a = unit(Math.abs(t[1]) > 0.95 ? cross(t, [1, 0, 0]) : cross(t, [0, 1, 0])), b = cross(a, t), w = r[i] ?? r;
    return Array.from({ length: sides }, (_, k) => { const q = ((k + 0.5) / sides) * 6.28319; return p.map((v, c) => v + (a[c] * Math.cos(q) + b[c] * Math.sin(q)) * w); });
  }), col, { smooth: sides > 4, ...o });
}
/** The point of a line of corners that is a share t of its length along. */
function along(line, t) {
  const l = line.slice(1).map((p, k) => hyp(p[0] - line[k][0], p[1] - line[k][1]));
  let s = t * l.reduce((a, b) => a + b, 0), k = 0;
  while (k < l.length - 1 && s > l[k]) s -= l[k++];
  return mix(line[k], line[k + 1], Math.min(1, s / l[k]));
}
const hump = (t) => 4 * t * (1 - t);

// ---------------------------------------------------------------- the stadium «Σπύρος Λούης»
/** The two leaves of the roof: where the arch stands, south and north, and their edges from south to north, that to the outside and that over the seats. Both have their tips in common. */
const LEAVES = [
  { feet: [[4614, -6580], [4531, -6829]],
    out: [[4612.9, -6579.4], [4583.6, -6625.2], [4559.4, -6676], [4544.5, -6716.1], [4532, -6759.5], [4524.7, -6807.3], [4530, -6829]],
    in: [[4686.7, -6611.3], [4675.8, -6612.9], [4661.2, -6616.1], [4647.5, -6624.3], [4632.8, -6635.6], [4615.8, -6651.5], [4602.7, -6667.6], [4592.8, -6687.7], [4584.8, -6708.2], [4578, -6734.4], [4574.6, -6763.5], [4574.7, -6790.7], [4577.5, -6812.5], [4583.7, -6839], [4589.7, -6848], [4598.1, -6854.6]] },
  { feet: [[4755, -6630], [4676.5, -6867]],
    out: [[4757, -6631], [4760.5, -6659.8], [4756.9, -6692.9], [4752.5, -6722.4], [4746.8, -6747.7], [4737.8, -6774.9], [4728.7, -6796.1], [4716.2, -6819.5], [4704.6, -6838.7], [4691.2, -6857.5], [4677, -6868]],
    in: [[4686.7, -6611.3], [4698.7, -6617.6], [4706.5, -6625.6], [4710.7, -6636.4], [4714.5, -6654.9], [4716.6, -6674.8], [4717.1, -6693.4], [4715.7, -6714.7], [4711.9, -6736.7], [4705.5, -6758.5], [4695.6, -6779.9], [4684.6, -6796.4], [4671.8, -6815.7], [4656.7, -6831.7], [4643.8, -6843.6], [4632.5, -6851.9], [4620.9, -6855.8], [4610.7, -6856.8], [4598.1, -6854.6]] },
];
const FOOT = 5, ARCH = 72, SPINE = 34, TIP = 29, INNER = 40, OUTER = 30;
const BOWL = { at: [4642, -6733], long: [0.3426, 0.9395], a: 130, b: 102, high: 25 };

function leaf(S, { feet, out, in: inner }) {
  const N = 26, ts = range(0, 1, N + 1), foot = feet.map(([x, z]) => [x, FOOT, z]);
  const arch = (t) => { const [x, , z] = mix(...foot, t); return [x, FOOT + (ARCH - FOOT) * hump(t), z]; }, spine = (t) => { const [x, , z] = mix(...foot, t); return [x, FOOT + (SPINE - FOOT) * hump(t), z]; };
  const edge = (line, y0, y1) => (t) => { const [x, z] = along(line, t); return [x, y0 + (y1 - y0) * hump(t), z]; }, O = edge(out, FOOT, OUTER), I = edge(inner, TIP, INNER);
  /** Across the leaf at t, from its outer edge over the spine to that above the seats: u from 0 to 2. */
  const over = (t, u) => (u <= 1 ? mix(O(t), spine(t), u) : mix(spine(t), I(t), u - 1)), down = (p, h) => [p[0], p[1] - h, p[2]];
  tube(S, ts.map(arch), 1.65, PAINT, { flood: 0.95 });
  tube(S, ts.map(spine), 1.5, PAINT, { sides: 6, flood: 0.8 });
  // glass between white bars, seen from above and from below
  for (const [u0, u1] of [[0, 1], [1, 1.5], [1.5, 2]]) S.skin(ts.map((t) => { const a = over(t, u0), b = over(t, u1); return [a, b, down(b, 0.3), down(a, 0.3)]; }), [PANE, PAINT, UNDER, PAINT], { windows: [0, 2], pat: [GLASS, 2.6], lit: 0, flood: 0.55 });
  for (const t of ts.slice(1, -1)) { // ribs, and what they hang from
    const w = 0.22, rib = [0, 1, 1.5, 2].map((u) => { const p = down(over(t, u), 0.3), h = [1.1, 1.5, 1.1, 0.5][[0, 1, 1.5, 2].indexOf(u)], d = unit([foot[1][0] - foot[0][0], 0, foot[1][2] - foot[0][2]]); return [[-1, 0], [1, 0], [1, -h], [-1, -h]].map(([s, y]) => [p[0] + d[0] * s * w, p[1] + y, p[2] + d[2] * s * w]); });
    S.skin(rib, PAINT, { flood: 0.6 });
    for (const u of [0.25, 1.75]) tube(S, [arch(t), over(t, u)], 0.13, CABLE, { sides: 3, flood: 0.3 });
  }
  tube(S, ts.map(I), 0.55, PAINT, { sides: 5, flood: 0.8 }), tube(S, ts.map(O), 0.5, PAINT, { sides: 5, flood: 0.8 });
  for (const e of [0, 1]) {
    const tip = I(e), [f, away] = [foot[e], foot[1 - e]], d = unit([f[0] - away[0], 0, f[2] - away[2]]);
    tube(S, range(0, 1, 5).map((t) => { const p = mix(f, tip, t); return [p[0], p[1] + 3 * hump(t), p[2]]; }), 1.15, PAINT, { sides: 6, flood: 0.8 });
    // the arches end in a white disc over a block of concrete
    tube(S, [[f[0] - d[0] * 2, f[1] - 0.6, f[2] - d[2] * 2], [f[0] + d[0] * 2.4, f[1] - 1, f[2] + d[2] * 2.4]], 3, PAINT, { sides: 12, flood: 0.8 });
    const n = [d[2], -d[0]], at = (u, v) => [f[0] + d[0] * u + n[0] * v, f[2] + d[2] * u + n[1] * v];
    S.prism([at(-7, -3), at(4, -3), at(4, 3), at(-7, 3)], 0, 2.6, CEMENT);
  }
}

function bowl(S) {
  const { at: [cx, cz], long: [lx, lz], a, b, high } = BOWL, N = 44, round = (t, k) => { const c = Math.cos(t) * (a - k), s = Math.sin(t) * (b - k); return [cx + lx * c - lz * s, cz + lz * c + lx * s]; }, turns = range(0, Math.PI * 2, N + 1);
  // the rows of seats hang out over the way round it, each a step further: bands of light and shade
  const wall = [[17, 6], [13.6, 9.6], [10.4, 13], [7.2, 16.4], [4, 19.6], [1, 22.6], [0, high - 1.6], [0, high], [1.2, high]], inside = [[34, 1.5], [34, -1]];
  S.skin(turns.map((t) => [...wall, ...inside].map(([k, y]) => { const [x, z] = round(t, k); return [x, y, z]; })), [SHADE, CEMENT, SHADE, CEMENT, SHADE, CEMENT, PAINT, PAINT, SEAT, SEAT, SHADE], { flood: 0.35 });
  S.skin(turns.map((t) => [[26, -3], [22, 6.4], [30, 6.4], [34, -3]].map(([k, y]) => { const [x, z] = round(t, k); return [x, y, z]; })), [0x6f6b64, CEMENT, CEMENT, CEMENT], { flood: 0.3 });
  const grass = Array.from({ length: 24 }, (_, k) => round((k / 24) * Math.PI * 2, 33));
  S.prism(grass, 0, 0.3, 0xb1573f, { roof: 0x5f8a45 });
  for (let k = 0; k < 34; k++) { // the pillars, upright and then out to the highest row
    const t = ((k + 0.5) / 34) * Math.PI * 2, d = 0.9 / a, s = (o, i, y) => [[-1, o], [1, o], [1, i], [-1, i]].map(([e, r]) => { const [x, z] = round(t + e * d, r); return [x, y, z]; });
    S.skin([s(11, 15.5, -3), s(10.4, 15.2, 9), s(-0.4, 4.6, high - 2.2)], CEMENT, { flood: 0.4 });
  }
}
/** The masts of the floodlights: white ladders that lean away from the pitch, held by cables. */
function mast(S, [x, z]) {
  const [cx, cz] = BOWL.at, d = unit([x - cx, z - cz]), n = [-d[1], d[0]], H = 62, lean = 13, at = (h, u, v) => { const o = lean * (Math.max(0, h) / H) ** 1.6 + u; return [x + d[0] * o + n[0] * v, h, z + d[1] * o + n[1] * v]; }, wide = (h) => 1.7 - (h / H) * 0.9;
  for (const [u, v] of [[0.5, -1], [0.5, 1], [-1, 0]]) tube(S, [-3, 14, 30, 46, H].map((h) => at(h, u * wide(h), v * wide(h))), 0.26, PAINT, { sides: 4, flood: 0.8 });
  for (let h = 5; h < H; h += 5.2) for (const [p, q] of [[[0.5, -1], [0.5, 1]], [[0.5, 1], [-1, 0]], [[-1, 0], [0.5, -1]]]) tube(S, [p, q].map(([u, v]) => at(h, u * wide(h), v * wide(h))), 0.16, PAINT, { sides: 3, flood: 0.8 });
  const F = at(H, 0, 0), q = (w, k) => [[-w, -k], [w, -k], [w, k], [-w, k]].map(([v, u]) => [F[0] + n[0] * v + d[0] * u, F[2] + n[1] * v + d[1] * u]);
  S.prism(q(2.6, 0.35), H - 3, H + 2, 0xe9edee, { pat: [GLASS, 1, 1], lit: 1, from: H - 3 });
  for (const s of [-1, 1]) tube(S, [at(H - 2, 0, 0), [x + d[0] * 34 + n[0] * s * 17, 0, z + d[1] * 34 + n[1] * s * 17]], 0.08, CABLE, { sides: 3 });
}
export function stadium(S) {
  S.flood = 0.5;
  bowl(S);
  for (const l of LEAVES) leaf(S, l);
  tube(S, [[4598.5, 0, -6853], [4596.5, 9, -6857], [4593, 20, -6864], [4589, 31, -6872]], [0.7, 1.5, 1.7, 0.9], PAINT, { sides: 6 }); // the cauldron of the flame
  for (const p of [[4679, -6556], [4723, -6571], [4607, -6905], [4554, -6886]]) mast(S, p);
}

// ---------------------------------------------------------------- what else stands there: smaller, further from the streets, and drawn with less
const WINE = 0x4b2631, METAL = 0xd3d7d9;
/** A square arena under a roof that hangs from four pylons. */
function arena(S) {
  const Q = [[4335, -6952], [4425, -6830], [4501, -6960], [4411, -7082]].map(([x, z]) => [4418 + (x - 4418) * 0.86, -6956 + (z + 6956) * 0.86]), c = [4418, -6956], at = (p, k, y) => [c[0] + (p[0] - c[0]) * k, y, c[1] + (p[1] - c[1]) * k], ring = (k) => Q.map((p) => { const [x, , z] = at(p, k, 0); return [x, z]; });
  S.prism(ring(1), 0, 7, CEMENT, { pat: [SLABS, 5, 3.5] }), S.prism(ring(0.9), 7, 15, 0x5a676f, { pat: [GLASS, 3, 4], lit: 0.35, from: 7 });
  S.prism(ring(1.04), 15, 27, METAL, { shape: 2, rh: 10.5, roof: METAL, flood: 0.5 }), S.prism(ring(0.3), 24.5, 28.5, PAINT, { pat: [GLASS, 3, 4], lit: 0.8, from: 24.5 });
  for (const p of Q) {
    const top = at(p, 1.12, 40), n = unit([p[1] - c[1], 0, c[0] - p[0]]);
    for (const s of [-1, 1]) { const f = at(p, 1.1, -3); tube(S, [[f[0] + n[0] * s * 7, f[1], f[2] + n[2] * s * 7], top], 1, PAINT, { sides: 5, flood: 0.8 }); }
    for (const k of [0.32, 0.65]) tube(S, [top, at(p, k, 17 + 10 * (1 - k))], 0.2, CABLE, { sides: 3 });
  }
}
/** The pools: the stand of the open one, dark red between white struts, the halls beside it and the eight-sided roof over the one for diving. */
function pools(S) {
  const F = S.face([3985, -7050], [4022, -6914], [4100, -6990]), L = F.L, n = 12, at = (u, v, y) => { const [x, z] = F.at(u, v); return [x, y, z]; };
  S.prism(F.quad(0, L, -30, -4), 0, 8, CEMENT, { pat: [LOUVRE, 4, 4] });
  S.skin([0, L].map((u) => [at(u, -9, 7), at(u, 3, 19), at(u, 2, 20.4), at(u, -30, 7)]), [WINE, PAINT, SEAT, CEMENT], { flood: 0.4 });
  for (let k = 0; k <= n; k++) { const u = (L * k) / n; tube(S, [at(u, -5, 0), at(u, -4, 8), at(u, 3.6, 19.4)], 0.55, PAINT, { sides: 4 }), k < n && tube(S, [at(u, -7.5, 8.6), at(u + L / n, 3, 18.6)], 0.22, PAINT, { sides: 3 }), k < n && tube(S, [at(u + L / n, -7.5, 8.6), at(u, 3, 18.6)], 0.22, PAINT, { sides: 3 }); }
  S.prism([[4074, -7076], [4113, -7086], [4133, -7002], [4094, -6992]], 0, 14, METAL, { pat: [GLASS, 4, 7], lit: 0.4 });
  const eight = Array.from({ length: 8 }, (_, k) => [4166 + 44 * Math.cos((k + 0.3) * 0.7854), -6958 + 44 * Math.sin((k + 0.3) * 0.7854)]);
  S.prism(eight, 0, 9, 0xc3c0b6, { pat: [GLASS, 4, 4.5], lit: 0.4 }), S.prism(eight, 9, 17, METAL, { shape: 2, rh: 7 });
  S.prism(Array.from({ length: 20 }, (_, k) => { const t = (k / 20) * 6.2832, [a, b] = [54 * Math.cos(t), 73 * Math.sin(t)]; return [4004 + 0.8 * a + 0.25 * b, -7178 + b - 0.2 * a]; }), 0, 13, METAL, { shape: 2, rh: 5 });
}
/** The velodrome: a ring of roof under two arches. */
function velodrome(S) {
  const c = [4946, -7084], d = [0.2, -0.98], n = [0.98, 0.2], N = 28, ring = range(0, Math.PI * 2, N + 1), at = (t, r, y) => [c[0] + Math.cos(t) * r, y, c[1] + Math.sin(t) * r];
  S.skin(ring.map((t) => [at(t, 47, -3), at(t, 54, 13), at(t, 30, 18), at(t, 30, 17)]), [CEMENT, PANE, PAINT, SHADE], { flood: 0.5 });
  for (const s of [-1, 1]) {
    const arch = (t) => { const u = (t - 0.5) * 146, v = s * (33 - 6 * hump(t)); return [c[0] + d[0] * u + n[0] * v, 1 + 42 * hump(t), c[1] + d[1] * u + n[1] * v]; };
    tube(S, range(0, 1, 15).map(arch), 1.2, PAINT, { sides: 6, flood: 0.9 });
    for (const t of range(0.2, 0.8, 9)) { const p = arch(t), a = Math.atan2(p[2] - c[1], p[0] - c[0]); tube(S, [p, at(a, 52, 13.4)], 0.13, CABLE, { sides: 3 }); }
  }
}
/** The Agora: a walk under a row of white arches, in a wide bend. */
function agora(S) {
  const line = [[4565, -7233], [4520, -7275], [4462, -7312], [4400, -7338], [4330, -7356], [4252, -7361], [4180, -7356], [4111, -7348]];
  for (const t of range(0, 1, 27)) {
    const p = along(line, t), q = along(line, Math.min(1, t + 0.01)), o = along(line, Math.max(0, t - 0.01)), d = unit([q[0] - o[0], 0, q[1] - o[1]]);
    tube(S, range(0, 1, 7).map((k) => { const v = (k - 0.5) * 26, y = 21 * Math.sin(Math.PI * k); return [p[0] - d[2] * v + d[0] * y * 0.3, y, p[1] + d[0] * v + d[2] * y * 0.3]; }), 0.7, PAINT, { sides: 3, flood: 0.9 });
  }
}
export function complex(S) {
  S.flood = 0.35;
  arena(S), pools(S), velodrome(S), agora(S);
}

// ---------------------------------------------------------------- the grounds, for tools/edge.mjs: [x, z, ...]
/** Dry grass between Σπύρου Λούη and the paving round the stadium. */
export const GRASS = [
  [4022, -6749, 4060, -6749, 4110, -6700, 4200, -6640, 4320, -6580, 4430, -6546, 4560, -6526, 4700, -6521, 4850, -6519, 4880, -6570, 4905, -6680, 4912, -6749, 4786, -6749, 4790, -6700, 4785, -6640, 4765, -6590, 4705, -6550, 4640, -6547, 4580, -6562, 4530, -6612, 4502, -6680, 4496, -6749, 4022, -6749.5],
];
export const LOTS = [
  [4045, -6702, 4040, -6707, 4032, -6706, 4025, -6701, 4028, -6692, 4031, -6684, 4039, -6586, 4153, -6589, 4101, -6632, 4056, -6680],
  [4100, -6704, 4138, -6666, 4164, -6645, 4193, -6633, 4281, -6596, 4326, -6578, 4351, -6572, 4355, -6582, 4348, -6588, 4367, -6610, 4257, -6659, 4142, -6703, 4108, -6716],
  [4427, -6712, 4453, -6717, 4455, -6707, 4468, -6660, 4480, -6633, 4505, -6594, 4499, -6591, 4496, -6581, 4423, -6614, 4426, -6620, 4414, -6628, 4418, -6634, 4437, -6647, 4420, -6697],
  [4502, -6749, 4475, -6749, 4477, -6723, 4465, -6719, 4466, -6708, 4479, -6663, 4491, -6636, 4515, -6599, 4540, -6572, 4564, -6604, 4553, -6615, 4550, -6612, 4543, -6620, 4548, -6624, 4530, -6650, 4518, -6675, 4512, -6673, 4506, -6688, 4512, -6690, 4506, -6713, 4504, -6730, 4502, -6745],
  [4385, -6749, 4385, -6743, 4363, -6670, 4355, -6637, 4350, -6634, 4278, -6661, 4273, -6667, 4275, -6675, 4264, -6682, 4256, -6672, 4250, -6673, 4186, -6702, 4157, -6711, 4156, -6714, 4182, -6749],
];
/** Rows of cypresses: those of the map, and two along the road that photographs show. */
export const ROWS = [
  [4271, -6638, 4352, -6605], [4094, -6766, 4142, -6740], [4454, -6656, 4449, -6668], [4459, -6642, 4454, -6653], [4264, -6623, 4341, -6592], [4468, -6622, 4461, -6638], [4448, -6672, 4443, -6687], [4442, -6690, 4440, -6702, 4438, -6708],
  [4162, -6668, 4177, -6659, 4254, -6627], [4486, -6712, 4483, -6728, 4482, -6738], [4139, -6691, 4189, -6672, 4260, -6642], [4522, -6626, 4505, -6657, 4494, -6684, 4488, -6704], [4533, -6606, 4554, -6582, 4577, -6562],
  [4517, -6694, 4510, -6724, 4507, -6744], [4186, -6702, 4157, -6711, 4156, -6714, 4182, -6749], [4193, -6699, 4250, -6673, 4259, -6675, 4264, -6682], [4368, -6586, 4420, -6562, 4480, -6547], [4120, -6702, 4180, -6652, 4262, -6612, 4350, -6580], [4560, -6538, 4640, -6532, 4840, -6530], [4850, -6530, 4884, -6610, 4900, -6700, 4906, -6749],
];
/** What the lists of houses have here is halls and stands as plain boxes. Those that are built above, and what photographs do not show. */
export const EMPTY = [
  [3925, -7110, 3925, -7265, 4090, -7265, 4110, -7120, 4190, -7170, 4330, -7120, 4520, -7000, 4510, -6890, 4400, -6770, 4270, -6810, 4150, -6880, 3975, -6910, 3960, -7060],
  [4500, -6570, 4500, -6890, 4640, -6920, 4775, -6890, 4775, -6570], [4310, -6620, 4310, -6660, 4350, -6660, 4350, -6620], [4880, -7020, 4880, -7150, 5005, -7150, 5005, -7020], [4250, -7250, 4250, -7320, 4420, -7320, 4420, -7250],
];

export const OAKA = [
  ['Ολυμπιακό Στάδιο', BOWL.at, [], stadium, 2200],
  ['ΟΑΚΑ', [4420, -7000], [], complex, 1600],
];
