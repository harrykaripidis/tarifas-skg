// The stadium of Νέα Σμύρνη, home of Πανιώνιος: a shape for tools/more.mjs. The map calls its stands a building, so they were a palace of three floors with shops all round.
// The outlines are the map's. Colours, doors and heights are from photographs of the two streets along it (Mapillary, 2018), measured against doors 2.2 m high. What no street shows is a guess: the seats, the far stand, the masts behind it.
import { GLASS, LOUVRE, SLABS } from './site.mjs';

const SKY = 0x4fa3cf, RED = 0xb3202c, NAVY = 0x1d2f63, SAND = 0xb9ad97, CEMENT = 0xa39b8c, STEEL = 0x8b95a0, SHEET = 0xe9dba6, SEATS = [0x2c5aa0, 0xa92a33], PALE = 0xf1efe8;
const lerp = (a, b, t) => a + (b - a) * t, mix = (p, q, t) => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];
/** Round the pitch from the north end of the stand on Χρυσοστόμου to that of the one opposite: where the lowest row is, and the wall behind the highest one. */
const ROUND = [
  [[-2241.2, 3527], [-2257.5, 3514.1]], [[-2259.4, 3548.7], [-2277.4, 3533.6]], [[-2309.5, 3608.6], [-2327.2, 3593.9]], // Χρυσοστόμου
  [[-2315.2, 3616.8], [-2330.4, 3607.6]], [[-2316.1, 3624.2], [-2336.2, 3623.7]], [[-2315, 3635], [-2332.7, 3636]], [[-2307.7, 3649.7], [-2317, 3652]], [[-2297, 3660.3], [-2301, 3668.5]], [[-2288.2, 3666.7], [-2285.5, 3684.3]], // Σοφούλη
  [[-2278.2, 3671.5], [-2270.4, 3695.7]], [[-2265.5, 3674.7], [-2265, 3696.1]], [[-2253.6, 3672.7], [-2255.7, 3695.5]], [[-2243.9, 3666.6], [-2246.9, 3693.1]], [[-2237.1, 3659.6], [-2227.9, 3683.2]], [[-2233, 3654.5], [-2218.2, 3673.6]], // the bend behind the goal
  [[-2173.5, 3579.5], [-2153.1, 3594.7]], [[-2169.4, 3570.4], [-2144.4, 3571.6]],
];
const PITCH = [[-2250.2, 3658.9], [-2302.4, 3616.5], [-2233.5, 3532.4], [-2181.3, 3574.8]], HEART = [-2241.8, 3595.7];

export function panionios(S) {
  /** A strip of the stands from station a to b, between two shares of their depth; more than 1 hangs over the street. */
  const strip = (a, b, t0, t1) => { const l = ROUND.slice(a, b + 1); return [...l.map(([i, o]) => mix(i, o, t0)), ...l.map(([i, o]) => mix(i, o, t1)).reverse()]; };
  /** One of the outer walls, seen from the street. */
  const wall = (a, b = a + 1) => S.face(ROUND[a][1], ROUND[b][1], mix(ROUND[a][0], ROUND[b][0], 0.5));
  const rail = (F, y, u0 = 0, u1 = F.L) => { F.slabs(u0, u1, [y + 0.5, y + 1], 0.06, -0.2, -0.14, STEEL), F.fins(u0, u1, Math.max(1, Math.round((u1 - u0) / 2.4)), 0.06, -0.2, -0.14, y, y + 1, STEEL); };
  S.flood = 0.4;

  // the pitch, mown in stripes, with its lines
  const G = S.face(PITCH[1], PITCH[2], [-2400, 3500]), long = G.L, wide = Math.hypot(PITCH[0][0] - PITCH[1][0], PITCH[0][1] - PITCH[1][1]), green = 0.42;
  for (let k = 0; k < 10; k++) G.box((long * k) / 10, (long * (k + 1)) / 10, 0, wide, -1.2, green, k % 2 ? 0x5a8a3c : 0x4d7c34, { flood: 0.3 });
  const line = (u0, u1, v0, v1) => G.box(u0 - 0.07, u1 + 0.07, v0 - 0.07, v1 + 0.07, green - 0.1, green + 0.03, PALE);
  for (const v of [2.5, wide - 2.5]) line(2.5, long - 2.5, v, v);
  for (const u of [2.5, long / 2, long - 2.5]) line(u, u, 2.5, wide - 2.5);
  for (const [u, s] of [[2.5, 1], [long - 2.5, -1]]) {
    const e = u + s * 16.5, m = wide / 2;
    line(e, e, m - 20.2, m + 20.2), line(Math.min(u, e), Math.max(u, e), m - 20.2, m - 20.2), line(Math.min(u, e), Math.max(u, e), m + 20.2, m + 20.2);
    for (const v of [m - 3.7, m + 3.7]) G.box(u - 0.06, u + 0.06, v - 0.06, v + 0.06, green, green + 2.44, PALE);
    G.box(u - 0.06, u + 0.06, m - 3.7, m + 3.7, green + 2.38, green + 2.5, PALE);
  }

  // rows of seats, two at a time
  const ROWS = 9;
  for (const [a, b, top, deep] of [[0, 2, 7.2, 0.97], [2, 14, 5.6, 0.72], [14, 16, 6.6, 0.97]]) for (let k = 0; k < ROWS; k++) {
    const y = lerp(1.5, top, (k + 1) / ROWS);
    S.prism(strip(a, b, (deep * k) / ROWS, deep), k ? y - 1.2 : -1, y, CEMENT, { roof: SEATS[(k + (a === 2)) % 3 === 1 ? 1 : 0] });
  }

  // Χρυσοστόμου: sand below with a band of old windows, sky blue above, red posts between
  for (const a of [0, 1]) {
    const F = wall(a), n = Math.round(F.L / 4.6), w = F.L / n;
    F.box(0, F.L, -0.6, 0, -1, 3.4, SAND), F.box(0, F.L, -0.6, 0.06, 3.4, 8, SKY, { pat: [SLABS, 4.6, 2.3] }), F.box(0, F.L, -0.7, 0.16, 7.85, 8.15, 0x3f86ad), F.box(0, F.L, -0.1, 0.16, 3.32, 3.5, 0x3f86ad);
    for (let k = 0; k < n; k++) F.box(w * k + 0.3, w * (k + 1) - 0.3, -0.1, 0.03, 2.35, 3.2, 0x7e7a68, { pat: [GLASS, 0.75, 0.42], lit: 0.15, from: 2.35 });
    F.fins(0.2, F.L - 0.2, n, 0.36, -0.1, 0.14, -1, 3.4, RED);
  }
  const W = wall(1);
  /** A way in: red posts, blue doors two steps up, and a round red canopy with its name. */
  const gate = (F, u, half, name) => {
    F.box(u - half, u + half, -0.3, 0.3, -1, 3.1, RED), F.steps(u - half + 0.4, u + half - 0.4, 0.3, 2, 0xd8d2c4, 0.14, 0.3);
    for (const s of [-1, 1]) F.box(u + s * half * 0.5 - half * 0.36, u + s * half * 0.5 + half * 0.36, 0.2, 0.36, 0.1, 2.45, NAVY, { pat: [LOUVRE, 1.2, 2.4], lit: 0 });
    const bow = (r, d) => [F.at(u - r, 0), ...Array.from({ length: 9 }, (_, k) => { const t = -1 + k / 4; return F.at(u + t * r, 0.35 + d * (1 - t * t)); }), F.at(u + r, 0)];
    S.prism(bow(half + 0.35, 1.05), 2.95, 3.95, RED, { flood: 0.7 }), S.prism(bow(half + 0.4, 1.1), 3.86, 4, NAVY);
    if (name) F.sign(name, u, 1.42, 3.62, 0.42, PALE, { glow: 0.7 });
  };
  gate(W, 22, 3.7, 'ΘΥΡΑ 5'), gate(W, 60, 3.4, 'ΘΥΡΑ 6');

  // the roof of 2003: steel posts on the pavement, lattice beams over the stand, pale yellow sheets on them, higher towards the pitch
  const high = 12, rise = 2.6, back = -19.5, out = 1.7, N = 8;
  for (const [a, n] of [[0, 2], [1, N - 2]]) {
    const F = wall(a), C = S.face(F.at(0, out), F.at(0, back), F.at(9, 0)), at = (u) => S.face(F.at(u, out), F.at(u, back), F.at(u + 9, 0)), slope = (v) => high + (rise * (out - v)) / (out - back);
    F.box(-0.2, F.L + 0.2, back, out, high + 0.75, high + 0.87, SHEET, { dir: C.along(), skew: rise, flood: 0.75 });
    for (const v of [out - 0.1, -6, -13, back + 0.1]) F.box(-0.2, F.L + 0.2, v - 0.1, v + 0.1, slope(v) + 0.5, slope(v) + 0.74, 0xd9c98f);
    for (let k = 0; k < n; k++) {
      const u = (F.L * (k + 0.5)) / n, B = at(u), L = B.L, y = (d) => high + (rise * d) / L;
      F.box(u - 0.42, u + 0.42, 0.35, 1.1, -1, high - 0.6, STEEL), F.box(u - 0.62, u + 0.62, -0.6, 1.4, high - 0.75, high - 0.15, STEEL);
      B.beam(0, y(0) + 0.42, L, y(L) + 0.42, 0.2, -0.12, 0.12, 0xd9c98f), B.beam(0, y(0) - 0.15, L, y(L) - 0.65, 0.2, -0.12, 0.12, 0xd9c98f);
      for (let q = 0; q < 6; q++) { const p = (L * q) / 6, z = (L * (q + 1)) / 6; q % 2 ? B.beam(p, y(p) - 0.2, z, y(z) + 0.4, 0.1, -0.05, 0.05, 0xb9683e) : B.beam(p, y(p) + 0.4, z, y(z) - 0.4, 0.1, -0.05, 0.05, 0xb9683e); }
      S.block(F.quad(u - 0.42, u + 0.42, 0.35, 1.1));
    }
  }

  // Σοφούλη: bare concrete, a blue gallery on brackets, and over it the upper tier that hangs out into the street
  const rough = { pat: [SLABS, 5.2, 1.45] }, UPPER = [[2, 8], [9, 13]];
  S.prism(strip(2, 14, 0.94, 1), -1, 4.3, CEMENT, rough);
  for (const [a, b] of UPPER) {
    S.prism(strip(a, b, 0.72, 0.8), 3, 7.4, 0x5d584f), S.prism(strip(a, b, 0.72, 1.05), 4.1, 4.4, CEMENT); // the gallery is dark behind
    for (let k = 0; k < 6; k++) S.prism(strip(a, b, 0.62 + k * 0.08, 0.72 + k * 0.08), 6.3 + k * 0.62, 6.9 + k * 0.62, 0xb0a898, { roof: SEATS[k % 2] });
    S.prism(strip(a, b, 1.09, 1.12), 9.1, 10.6, 0xb7af9f);
    for (let k = a; k < b; k++) {
      const F = wall(k), n = Math.max(1, Math.round(F.L / 5));
      F.box(-0.1, F.L + 0.1, 0.55, 0.75, 4.2, 5.5, SKY), F.box(-0.1, F.L + 0.1, 0.5, 0.82, 5.42, 5.56, PALE);
      for (let q = 0; q < n; q++) {
        const t = (q + 0.5) / n, [i, o] = [0, 1].map((e) => mix(ROUND[k][e], ROUND[k + 1][e], t)), R = S.face(mix(i, o, 0.7), mix(i, o, 1.1), HEART);
        R.beam(0, 6.1, R.L, 9.2, 0.75, -0.2, 0.2, 0x9a9283), R.box(R.L * 0.68, R.L * 0.82, -0.25, 0.25, 4.3, 8, 0x9a9283), F.beam(F.L * t - 0.18, 3.3, F.L * t + 0.18, 3.3, 0.9, 0, 0.7, 0x9a9283);
      }
      const T = S.face(mix(...ROUND[k], 1.12), mix(...ROUND[k + 1], 1.12), HEART);
      rail(T, 10.6);
    }
  }
  const low = wall(8);
  low.box(0, low.L, -0.7, 0.1, 4.2, 4.5, 0xb7af9f), rail(low, 4.5), low.box(low.L * 0.62, low.L * 0.9, -0.1, 0.12, 0, 2.6, STEEL, { pat: [LOUVRE, 0.3, 2.6], lit: 0 });
  // what stands on the wall, in the colours of the club that came from Smyrna in 1922
  const banner = (F, u0, u1, y0, y1, text, h, o = 0.12) => { F.box(u0, u1, 0, o, y0, y1, RED, { flood: 0.5 }), F.box(u0, u1, 0, o + 0.02, y0 - 0.45, y0, NAVY), F.sign(text, (u0 + u1) / 2, o + 0.05, lerp(y0, y1, 0.5), h, PALE, { glow: 0.3 }); };
  const [A, B, C, D] = [wall(3), wall(5), wall(6), wall(7)];
  banner(A, 1.2, A.L - 0.6, 1.75, 3.2, 'ΠΑΝΙΩΝΙΟΣ', 1.1), banner(D, 5, D.L - 1.2, 1.2, 2.7, 'ΣΜΥΡΝΗ 1890', 1.1);
  gate(wall(2), wall(2).L / 2, 3.2, 'ΘΥΡΑ 7');
  for (const [F, u, w] of [[B, 6, 1.7], [B, 14.5, 1.3], [C, 5, 1.6], [C, 13.5, 2.1], [D, 2.4, 1.2]]) F.box(u - w, u + w, -0.1, 0.08, 0, 2.7, 0x24569b, { pat: [LOUVRE, 1.1, 2.7], lit: 0 });
  for (const [F, u] of [[B, 10.3], [C, 9.3], [C, 18], [D, 7]]) F.box(u - 1.1, u + 1.1, -0.1, 0.06, 2.9, 3.7, 0x4a4d50, { pat: [GLASS, 0.55, 0.8], lit: 0.3, from: 2.9 });
  C.sign('ΘΥΡΑ 3', 13.5, 0.08, 3.35, 0.4, PALE);

  // the stand opposite, and the short walls where the stands end
  for (const a of [13, 14, 15]) { const F = wall(a); F.box(0, F.L, -0.6, 0, -1, 7.4, a === 13 ? CEMENT : 0xb9b1a1, rough), F.box(0, F.L, -0.6, 0.08, 6.4, 7.6, SKY); }
  for (const [k, top] of [[0, 8], [16, 7.4]]) { const F = S.face(...ROUND[k], ROUND[k === 0 ? 1 : 15][0]); F.slope(0, F.L, -0.4, 0.05, -1, 2.4, top, CEMENT, rough); }

  // floodlights: a tall post at each corner, with its lamps looking at the middle of the pitch
  for (const [p, h] of [[[-2256.6, 3511.6], 29], [[-2330.6, 3601.4], 29], [[-2222, 3681.4], 29], [[-2148, 3594.6], 29]]) {
    const F = S.face([p[0], p[1]], [p[0] - (HEART[1] - p[1]) / 90, p[1] + (HEART[0] - p[0]) / 90], [2 * p[0] - HEART[0], 2 * p[1] - HEART[1]]), box = (r, y0, y1) => S.prism(F.quad(-r, r, -r, r), y0, y1, STEEL);
    box(0.55, -1, 11), box(0.42, 11, 21), box(0.3, 21, h), S.block(F.quad(-0.55, 0.55, -0.55, 0.55));
    F.box(-2.3, 2.3, 0.1, 0.35, h - 2.6, h + 0.6, 0x6d757d), F.box(-2.15, 2.15, 0.35, 0.5, h - 2.45, h + 0.45, 0xdfe6ea, { pat: [GLASS, 0.72, 0.72], lit: 1, from: h - 2.45 });
  }
}

export const SMYRNI = [['Γήπεδο Νέας Σμύρνης', [-2240, 3600], ['r11568788'], panionios, 1800]];
