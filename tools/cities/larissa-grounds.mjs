// The larger grounds of Larissa and what stands on its squares: stadiums, station, public buildings, statues and fountains, for larissa-landmarks.mjs, whose head says how they are written.
// Left out, as no photograph of their outside was to be found: both hospitals, the coach station, the synagogue. They stay the plain houses of the map.
import { GLASS, LOUVRE, MARBLE, ROUGH, SLABS, circle, grow, range } from '../site.mjs';
import { light, out } from '../more.mjs';
import { seats, terraces } from '../stadiums.mjs';
import { dice, mid } from './shapes.mjs';
import { limb, person } from './statues.mjs';
import { across, RIVER, swell } from '../../src/cities/larissa/squares-plan.js';

const CRIMSON = 0x7a2036, STEEL = 0xd9d6cb, CONCRETE = 0xc4beb0, DARK = 0x33383c, SAND = 0xd8b987, GRASS = 0x5f8f42, POOL = 0x4d6b66;
const spot = (x, z, r) => circle(x, z, r, 8);
const crowd = (a, b) => (k, n) => (k % 7 === 3 || k === n - 1 ? b : a);

// ---------------------------------------------------------------- stadiums
/** A roof that rests on short slanting struts over the building behind the seats, with a truss along its front edge: from v1, y1 high outside, to v0, y0 high over the seats. foot: [v, y] of the struts. */
function canopy(S, F, v0, v1, y0, y1, foot, steel, sheet, n) {
  const at = (u, v, y) => { const [x, z] = F.at(u, v); return [x, y, z]; }, high = (v) => y1 + ((y0 - y1) * (v - v1)) / (v0 - v1), bar = (u, [va, ya], [vb, yb], r) => { const l = Math.hypot(vb - va, yb - ya), dv = (-(yb - ya) / l) * r, dy = ((vb - va) / l) * r; S.skin([[va, ya], [vb, yb]].map(([v, y]) => [at(u - r, v + dv, y + dy), at(u + r, v + dv, y + dy), at(u + r, v - dv, y - dy), at(u - r, v - dv, y - dy)]), steel, { flood: 0.5 }); };
  S.skin([v1, v0].map((v) => [at(-1, v, high(v) + 0.35), at(F.L + 1, v, high(v) + 0.35), at(F.L + 1, v, high(v)), at(-1, v, high(v))]), [sheet, steel, 0xa9a59a, steel], { flood: 0.5 });
  for (const v of [v0, v1]) F.box(-1, F.L + 1, v - 0.25, v + 0.25, high(v) - 0.5, high(v) + 0.5, steel);
  for (let k = 0; k <= n; k++) { const u = 0.4 + ((F.L - 0.8) * k) / n, d = Math.abs(v0 - v1); for (const v of [v1 + 0.6, foot[0] - d * 0.22]) bar(u, foot, [v, high(v)], 0.22); bar(u, [foot[0] - d * 0.22, high(foot[0] - d * 0.22) - 1.6], [v0, high(v0) - 0.5], 0.16), bar(u, foot, [foot[0] - d * 0.22, high(foot[0] - d * 0.22) - 1.6], 0.16); }
}
/** The two ends of a stand: line is what one sees from the side, [v, y] ... */
const ends = (S, F, line, col) => { for (const u of [0, F.L]) S.skin([-0.15, 0.15].map((d) => line.map(([v, y]) => { const [x, z] = F.at(u + d, v); return [x, y, z]; })), col); };

/** AEL FC Arena, 2010, from photographs of 2013 and 2017 (Wikipedia): four straight stands, the long ones under high roofs on white steel, with walls of sand-coloured slabs and towers of glass to the outside. */
function arena(S) {
  const I = [[-1510.8, 2503.8], [-1434.9, 2502.6], [-1432.9, 2626.3], [-1508.8, 2627.5]], c = mid(I);
  S.settle([c, ...I], 1), (S.flood = 0.55);
  S.prism(grow(I, -1), 0, 0.42, GRASS, { flood: 0.9 });
  for (const [a, e, west] of [[[-1552.9, 2504], [-1552.1, 2628], true], [[-1378.4, 2626], [-1379.2, 2502], false]]) {
    const F = S.face(a, e, c), L = F.L, D = west ? 42 : 55, o = west ? 0 : -13; // the eastern one stands thirteen metres back from its outline, behind a terrace
    if (!west) F.box(0, L, o, 0, 0, 3.2, 0xcfc7b6, { roof: 0xa9a59b });
    seats(S, F, -D + 0.5, o - 25, 1.4, 6.6, crowd(CRIMSON, 0x52504f)), seats(S, F, o - 23.6, o - 14.5, 8.2, 12.2, crowd(CRIMSON, 0x52504f));
    F.box(0, L, o - 24, o - 23.4, 0, 8.4, 0xa39d92), F.box(0, L, o - 14.5, o - 8, 0, 18.6, SAND, { pat: [SLABS, 2.4, 1.2] });
    F.box(2, L - 2, o - 14.8, o - 14.4, 12.6, 15, DARK, { pat: [GLASS, 2.4, 2.4], from: 12.6, lit: 0.7 }), F.box(2, L - 2, o - 14.8, o - 14.4, 15.8, 18, DARK, { pat: [GLASS, 2.4, 2.2], from: 15.8, lit: 0.7 });
    F.box(0, L, o - 8, o, 0, 15.5, SAND, { pat: [SLABS, 2.4, 1.2] });
    for (let u = 4; u < L - 3; u += 4.2) for (const y of [4.4, 8, 11.6]) if (Math.round(u * 7 + y) % 5) F.box(u, u + 0.55, o - 0.05, o + 0.05, y, y + 1.9, DARK, { lit: 0.4 });
    for (const u of [2, L * 0.33, L * 0.62, L - 9]) { F.box(u, u + 7, o, o + 2.6, 0, 15.9, SAND, { pat: [SLABS, 2.4, 1.2] }), F.box(u + 1.2, u + 4.6, o + 2.5, o + 2.7, 1, 13.6, 0x51606a, { pat: [GLASS, 1.7, 1.8], from: 1, lit: 0.6 }); }
    if (west) {
      F.box(L * 0.42, L * 0.58, 0, 6, 4.6, 5.1, 0xe7e2d6), F.columns(range(L * 0.43, L * 0.57, 5), 5.4, 0.16, 0, 4.7, 0xe7e2d6, 8), F.box(L * 0.42, L * 0.58, 0, 0.2, 0.3, 4.5, 0x51606a, { pat: [GLASS, 2, 2.1], from: 0.3, lit: 0.8 });
      F.sign('AEL FC ARENA', L / 2, 6.1, 5.9, 1.3, CRIMSON, { glow: 0.6 });
    }
    canopy(S, F, -D + 7, o + 4.5, 23.8, 19.6, [o - 1.5, 15.4], STEEL, 0x7f868a, 14), ends(S, F, [[o - 14.5, -1], [o - 14.5, 12.2], [o - 23.6, 8.2], [o - 25, 6.6], [-D + 0.5, 1.4], [-D + 0.5, -1]], 0xb9b2a4);
    S.block([F.at(0, 0), F.at(L, 0)], false);
  }
  for (const [a, e] of [[[-1432, 2477], [-1515, 2478]], [[-1512, 2652.4], [-1429.3, 2651.4]]]) {
    const F = S.face(a, e, c), L = F.L;
    seats(S, F, -23.5, -3.2, 1.4, 8.4, crowd(CRIMSON, 0x52504f));
    F.box(0, L, -3.2, -2.6, 0, 9.6, 0xd8d3c8, { pat: [SLABS, 3, 1.6] }), F.box(0, L, -2.6, -2.5, 0.4, 3.6, CRIMSON);
    canopy(S, F, -21, 0.4, 13, 10.6, [-2.9, 9.5], STEEL, 0x56687f, 10), ends(S, F, [[-3, -1], [-3, 8.4], [-23.5, 1.4], [-23.5, -1]], 0xb9b2a4);
  }
}

/** The edge of its track. */
const TRACK = [[-407.6, -1062.8], [-403.9, -1056.4], [-387.4, -1054], [-371, -1055.2], [-355.3, -1060], [-341.1, -1068.3], [-330, -1078.6], [-321.3, -1091], [-315.4, -1105], [-313.7, -1112.3], [-343, -1162.1], [-376.3, -1217.3], [-391.7, -1219.7], [-407.2, -1218.9], [-422.2, -1214.8], [-436.7, -1207.1], [-449.8, -1195.7], [-459.9, -1181.6], [-466.6, -1165.3], [-461.7, -1156.8]];
/** The stadium of Αλκαζάρ, from photographs of the street (Mapillary, 2019) and from inside (Wikimedia Commons, 2008 and 2015): a low oval, a covered stand to the street with slanting ribs painted blue, masts in red and white. */
function alcazar(S, [b]) {
  const R = b.rings[0], I = TRACK, c = mid(I), BLUE = 0x6484b8, PALE = 0xb9b7b0;
  S.settle([c, ...I], 0.6), (S.flood = 0.5);
  S.prism(I, 0, 0.42, 0x9a4b3c), S.prism(grow(I, -10), 0, 0.5, GRASS, { flood: 0.9 });
  terraces(S, I, 5.2, (k) => (k % 6 === 2 ? 0x8a3134 : PALE), 48, R);
    const F = S.face([-476, -1148.7], [-422.2, -1054.5], c), L = F.L, at = (u, v, y) => { const [x, z] = F.at(u, v); return [x, y, z]; };
  seats(S, F, -15.5, -4, 3, 11, (k) => (k % 5 === 2 ? 0x8a3134 : PALE));
  for (const G of S.around(grow(R, -1.6))) { const [u, v] = [0, 1].map((k) => { const p = G.at(G.L / 2, 0), w = [p[0] - F.a[0], p[1] - F.a[1]]; return k ? w[0] * F.n[0] + w[1] * F.n[1] : w[0] * F.d[0] + w[1] * F.d[1]; }); if (Math.abs(v) > 6 || u < 0 || u > L) G.box(0, G.L, -0.6, 0, 0, 6.3, 0xcfccc2, { pat: [SLABS, 3.4, 3.1] }); }
  ends(S, F, [[-0.7, -1], [-0.7, 8.6], [-4, 11], [-15.5, 3], [-15.5, -1]], 0x5a78ab);
  F.box(0, L, -4, -0.6, 0, 8.6, 0x5a78ab, { pat: [SLABS, 5.4, 4] }), F.box(0.5, L - 0.5, -3.6, -1, 8.6, 12.4, 0x59656c, { pat: [GLASS, 1.8, 3.6], from: 8.7, lit: 0.5 });
  const n = Math.round(L / 6);
  // the ribs lean out to the top, broad at the foot
  for (let k = 0; k <= n; k++) { const u = (L * k) / n; S.skin([u - 0.3, u + 0.3].map((w) => [at(w, -0.7, 0), at(w, 2.1, 0), at(w, 1.2, 3), at(w, 1.4, 8.6), at(w, -0.7, 8.6)]), BLUE); }
  for (let k = 0; k < n; k++) F.box((L * (k + 0.25)) / n, (L * (k + 0.75)) / n, -0.62, -0.5, 5.2, 6.6, 0x20262b, { lit: 0.3 });
  F.box(-0.3, L + 0.3, -0.8, 1.5, 8.2, 8.8, BLUE);
  canopy(S, F, -17, 3.2, 15.4, 12.9, [-2.2, 11.5], 0x6c7274, 0x8d9490, 12);
  for (const [x, z] of [[-478.5, -1181], [-408, -1046], [-303.6, -1090], [-369, -1225]]) {
    const [cx, cz] = c, l = Math.hypot(x - cx, z - cz), d = [(cx - x) / l, (cz - z) / l], p = [x + d[0] * 5, z + d[1] * 5], M = S.face([p[0] - d[1] * 2.6, p[1] + d[0] * 2.6], [p[0] + d[1] * 2.6, p[1] - d[0] * 2.6], [p[0] - d[0], p[1] - d[1]]);
    for (let k = 0; k < 8; k++) S.prism(circle(...p, 0.75 - k * 0.05, 8), k * 5, k * 5 + 5, k % 2 ? 0xe9e6e0 : 0xc23a32);
    M.box(0, M.L, -0.3, 0, 38.5, 44, 0xc23a32, { flood: 0.6 });
    for (let k = 0; k < 4; k++) M.box(0.2, M.L - 0.2, 0, 0.3, 38.9 + k * 1.3, 39.7 + k * 1.3, 0xf4f3ea, { flood: 1.6 });
  }
}

// ---------------------------------------------------------------- the station and public buildings
/** The railway station, from photographs of its street side (Wikimedia Commons, 2010) and of its platform (Mapillary, 2019). */
function station(S, [b]) {
  const c = [520, 1001], F = S.face([459.5, 1028.4], [557.4, 993.4], [500, 990]), WALL = 0xd3d6d4, EAVE = 0xf0efea, ROOF = 0xb3aca0; // F looks at the rails, v is against the town
  S.settle(b.rings[0], 0.5), (S.flood = 0.5);
  const North = S.face(F.at(124, -18.6), F.at(36, -18.6), c), house = (u0, u1, v0, v1, h, rise) => { const q = F.quad(u0, u1, v0, v1); S.prism(q, 0, h, WALL), S.prism(grow(q, 1.3), h, h + 0.28, EAVE), S.prism(grow(q, 1.2), h + 0.28, h + rise, ROOF, { shape: 2, rh: rise - 0.35 }); return q; };
  const wings = [house(36, 72, -17.6, -5, 4.7, 1.6), house(100, 130, -18.6, -4, 4.7, 1.6)], tall = house(71, 101, -18.9, -5, 8.4, 2.1);
  const windows = (G, y, h, w = 1.9, step = 3.6) => { const n = Math.max(1, Math.round(G.L / step)); for (let k = 0; k < n; k++) light(G, (G.L * (k + 0.5)) / n, w, y, y + h, { flat: true, rim: 0.12, frame: 0xf0efea, glass: 0x3a444a, lit: 0.6, bars: [w / 2, h] }); };
  for (const q of wings) for (const G of S.faces(q)) if (G.n[0] * F.n[0] + G.n[1] * F.n[1] < 0.5) windows(G, 1.2, 1.7);
  for (const G of S.faces(tall)) windows(G, 5.7, 1.6, 1.7, 3.2);
  for (const G of S.faces(tall)) if (G.n[0] * F.n[0] + G.n[1] * F.n[1] < -0.5) { G.box(3, G.L - 3, 0, 0.1, 0.1, 3.4, 0x3a444a, { pat: [GLASS, 2, 1.7], from: 0.1, lit: 0.9 }), G.box(-3, G.L + 3, 0, 4.6, 3.7, 4.1, EAVE), G.columns(range(-1.5, G.L + 1.5, 7), 3.8, 0.3, 0, 3.7, 0xe3e2dc, 8); }
  // three poles, the middle one with the flag
  for (const k of [0, 1, 2]) S.prism(circle(...North.at(43 + k * 1.6, 6), 0.07, 5), 0, 9.5 + (k === 1) * 2, 0xd9dbd9);
  // the platform: orange behind, wide openings with round corners, and a white roof that leans up towards the rails
  F.box(2, 132, -5.1, -4.9, 0, 4.2, 0xc98a4a), F.box(2, 132, -4.92, -4.8, 0.9, 2.7, 0x31393e, { pat: [GLASS, 2.6, 1.8], from: 0.9, lit: 0.8 }), F.box(2, 132, -4.92, -4.75, 2.8, 3.2, 0x9b3f33);
  F.box(0, 133, -0.68, -0.32, 4.1, 5, EAVE);
  S.skin([[-5.2, 4.3], [1.6, 5.1]].map(([v, y]) => [[0, y + 0.3], [133, y + 0.3], [133, y], [0, y]].map(([u, t]) => { const [x, z] = F.at(u, v); return [x, t, z]; })), EAVE);
  for (let u = 1; u < 133; u += 11) { F.box(u - 0.35, u + 0.35, -0.7, -0.3, 0, 4.7, EAVE); for (const s of [-1, 1]) if (u + s * 1.6 > 0 && u + s * 1.6 < 133) F.beam(u + s * 0.3, 3.4, u + s * 1.6, 4.6, 0.5, -0.68, -0.32, EAVE); }
  F.box(64, 70, -4.8, -4.6, 3.3, 4.1, 0x20282c), F.sign('ΛΑΡΙΣΑ - LARISSA', 67, -4.5, 3.7, 0.5, 0xf4f1e4, { glow: 0.4 });
}

/** The town hall, from a photograph of the municipality, published in 2026: bands of raw concrete, dark louvres between posts, the ground floor drawn back behind pillars. */
function townhall(S, own) {
  const c = [-128, 95];
  S.settle(own.flatMap((b) => b.rings[0]), 0.5), (S.flood = 0.35);
  for (const { rings: [R] } of own) {
    S.prism(grow(R, -2.2), 0, 4.2, 0x4c5358, { pat: [GLASS, 2.8, 3.8], from: 0.1, lit: 0.6 }), S.prism(R, 4, 20, 0x8f8b82, { roof: 0x9d9a92 });
    for (const G of S.around(R)) {
      if (G.L < 3) continue;
      const n = Math.max(1, Math.round(G.L / 4.6));
      for (let k = 0; k <= n; k++) { const u = Math.min(G.L - 0.3, Math.max(0.3, (G.L * k) / n)); G.box(u - 0.3, u + 0.3, -0.6, 0.15, 0, 20, CONCRETE); }
      for (let f = 0; f < 4; f++) { const y = 5.1 + f * 3.8; G.box(0.1, G.L - 0.1, -0.1, 0.05, y, y + 2.5, 0x4b5052, { pat: [LOUVRE, 1, 0.24], from: y, lit: 0.25 }), G.box(0, G.L, -0.1, 0.42, y - 1.2, y + 0.05, CONCRETE, { pat: [SLABS, 1.5, 2] }); }
      G.box(0, G.L, -0.3, 0.5, 19.9, 21, CONCRETE);
    }
  }
  const F = S.face([-114.7, 88.6], [-141.4, 76.5], c);
  // two boxes of balconies with plants over the entrance
  for (const [u, y] of [[9, 8.4], [15.5, 12.2]]) F.box(u, u + 5.4, 0.2, 1.5, y - 1, y + 0.5, CONCRETE), F.box(u + 0.2, u + 5.2, 0.4, 1.3, y + 0.5, y + 0.95, 0x56713a);
  F.box(5, 19, 0.3, 0.8, 3.5, 5.1, CONCRETE), F.sign('ΔΗΜΑΡΧΕΙΟ', 12, 0.85, 4.35, 1, 0xc9a45a, { glow: 0.5 });
}

/** The court house, from photographs of 2019 taken at night from Κεντρική Πλατεία: five floors of pale concrete with long shades over the windows, round two courts. What lies behind it was not to be seen. */
function courts(S, [b]) {
  const [R, ...holes] = b.rings, WALL = 0xd2c8b4;
  S.settle(R, 0.5), (S.flood = 0.45);
  S.prism(R, 0, 19.4, WALL, { holes, roof: 0xa8a297 });
  for (const G of S.around(R)) {
    if (G.L < 9) continue;
    const n = Math.round(G.L / 3.9);
    for (let f = 0; f < 5; f++) { const y = 1.1 + f * 3.75; G.box(0.8, G.L - 0.8, -0.1, 0.06, y, y + 2.1, 0x3b444a, { pat: [GLASS, 1.95, 2.1], from: y, lit: 0.45 }), G.box(0, G.L, 0, 0.75, y + 2.25, y + 2.5, 0xe2dac8); }
    G.fins(0, G.L, n, 0.45, 0, 0.42, 0, 19.4, WALL), G.box(-0.4, G.L + 0.4, -0.6, 1.1, 19.2, 20, 0xe2dac8);
  }
}

/** The theatre Ο.Υ.Η.Λ., from a photograph of its corner in a collage of the city (Wikimedia Commons, 2022): walls of brown slabs, a dark lattice, and glass that leans out over a white entrance. Which side it is was judged by the ground before it. */
function odeon(S, [b]) {
  const R = b.rings[0], c = mid(R), BROWN = 0xb39f88, F = S.face([-223.5, 328.4], [-223.3, 363.6], c), L = F.L, at = (u, v, y) => { const [x, z] = F.at(u, v); return [x, y, z]; };
  S.settle(R, 0.5), (S.flood = 0.5);
  S.prism(R, 0, 14, BROWN, { pat: [SLABS, 1.8, 1.2], roof: 0x8f8a80 }), S.prism(F.quad(6, L - 6, -40, -16), 14, 18.5, 0x5a5550, { pat: [SLABS, 2.4, 2] });
  for (const G of S.around(R)) if (G.L > 12) G.box(G.L * 0.36, G.L * 0.64, 0, 0.2, 3.4, 13.4, 0x3a3734, { pat: [LOUVRE, 1, 0.5], lit: 0.1 });
  S.skin([[0.4, 4.6], [3.4, 14.4]].map(([v, y]) => [at(10, v, y), at(L - 1, v, y), at(L - 1, -0.4, y), at(10, -0.4, y)]), [0x4c6472, 0x8c8a84, 0x4c6472, 0x8c8a84], { pat: [GLASS, 2, 1.9], from: 4.6, lit: 0.8 });
  F.box(9.6, L - 0.6, -0.4, 3.7, 14.3, 14.9, 0xd9d6cd), F.box(9.6, L - 0.6, -0.2, 2.2, 3.9, 4.6, 0xeae8e2), F.box(11, L - 2, -0.2, 0.2, 0.1, 3.9, 0x33404a, { pat: [GLASS, 2, 3.8], from: 0.1, lit: 0.9 });
  F.box(6.4, 9.6, 0, 1.6, 0, 6.4, 0xeae8e2);
}

/** The municipal gallery (Κατσίγρας), from a photograph of the municipality (2019): grey panels, two wedges of glass, three leaning poles in red and blue before the entrance. */
function gallery(S, [b]) {
  const R = b.rings[0], c = mid(R), PALE = 0xb6b5b1;
  S.settle(R, 0.6), (S.flood = 0.5);
  S.prism(R, 0, 9.2, PALE, { pat: [SLABS, 2.6, 1.3], roof: 0x9a9b9a });
  for (const G of S.around(R)) if (G.L > 6) G.box(0.6, G.L - 0.6, -0.05, 0.05, 1, 3.2, 0x39444b, { pat: [GLASS, 1.6, 2.2], from: 1, lit: 0.5 });
  // the side to the park, where one goes in
  for (const [p, q] of [[[-1443.2, 1769.1], [-1430.2, 1779.2]], [[-1468, 1726.5], [-1450.4, 1757.7]], [[-1423.2, 1794.5], [-1416, 1811.3]]]) {
    const F = S.face(p, q, c), n = F.L;
    F.box(0, n, -9, 0.3, 0, 11.4, 0x5b7484, { pat: [GLASS, 1.35, 1.35], from: 0, lit: 0.8, shape: 3, rh: 2.6, dir: out(F), roof: 0xc9c9c6 });
  }
  const P = S.face([-1433, 1759.6], [-1427.5, 1764], c);
  [[0, 0xc23b36, 15.5], [2.3, 0x2f5fa0, 14.6], [4.6, 0xc23b36, 13.8]].forEach(([u, col, h]) => S.skin([[0, 0], [2.2, h]].map(([d, y]) => circle(...P.at(u + d, 2.5), 0.32, 8).map(([x, z]) => [x, y, z])), col, { smooth: true }));
}

/** The Διαχρονικό Μουσείο on the hill of Μεζούρλο, from a photograph of 2022 (Wikimedia Commons): low blocks of beige concrete with deep seams, a taller one with a banner beside the stairs. */
function museum(S, [b]) {
  const R = b.rings[0], c = mid(R), BEIGE = 0xcdb892;
  S.settle(R, 0.7), (S.flood = 0.5);
  S.prism(R, 0, 7.4, BEIGE, { pat: [SLABS, 3.6, 2.4], roof: 0xa9a08e }), S.prism(F0(S, c), 7.4, 11, BEIGE, { pat: [SLABS, 3.6, 2.4] });
  for (const G of S.around(R)) if (G.L > 12) G.box(G.L * 0.3, G.L * 0.7, -0.05, 0.08, 4.4, 5.8, 0x3a4145, { pat: [GLASS, 2, 1.4], from: 4.4, lit: 0.4 });
  const F = S.face([-1978.2, 2201.2], [-1958.7, 2211.1], c);
  F.box(1, F.L - 1, -2, 1, 5, 5.7, 0x5a5046), F.box(2, F.L - 2, -0.4, 0.3, 1.4, 4.9, 0x343c41, { pat: [GLASS, 1.6, 3.4], from: 1.4, lit: 0.8 });
}
const F0 = (S, [x, z]) => [[x - 14, z - 8], [x + 12, z - 8], [x + 12, z + 10], [x - 14, z + 10]];


// ---------------------------------------------------------------- squares
/** The horse of 1994 at the bridge, from a photograph of 2008 (Wikimedia Commons): put together of sheets of bronze, it steps forward on a white block among round bushes and red roses. */
function horse(S) {
  const at = [S.x, 2.3, S.z], look = Math.PI, B = 0x3f3f3a, k = 1.55, L = (line, sides = 9) => limb(S, at, look, k, line, B, sides), q = (w, d) => [[-w, -d], [w, -d], [w, d], [-w, d]].map(([a, e]) => [S.x + a, S.z + e]);
  S.flood = 0.9;
  S.prism(q(2.7, 1.1), 0, 2.3, 0xe6e2d8, { pat: [SLABS, 1.35, 1.15] }), S.prism(circle(S.x, S.z, 5.6, 16), 0, 0.42, 0x6b4a34);
  L([[-0.86, 1.22, 0, 0.1], [-0.76, 1.22, 0, [0.3, 0.26]], [-0.4, 1.2, 0, [0.29, 0.25]], [0.05, 1.18, 0, [0.31, 0.28]], [0.42, 1.24, 0, [0.31, 0.24]], [0.62, 1.32, 0, [0.2, 0.16]]], 12);
  L([[0.44, 1.32, 0, [0.27, 0.16]], [0.74, 1.62, 0, [0.21, 0.12]], [0.98, 1.88, 0, [0.15, 0.09]], [1.08, 1.96, 0, [0.1, 0.07]]], 10);
  L([[1, 2, 0, [0.12, 0.09]], [1.16, 1.88, 0, [0.13, 0.09]], [1.28, 1.6, 0, [0.09, 0.065]], [1.3, 1.46, 0, 0.05]], 8);
  for (const o of [-0.06, 0.06]) L([[1, 2.04, o, 0.035], [1, 2.17, o, 0.01]], 5);
  L([[-0.88, 1.36, 0, 0.05], [-1.12, 1.42, 0, 0.1], [-1.34, 1.16, 0, 0.12], [-1.38, 0.72, 0, 0.03]], 7);
  for (const [o, ahead, hind] of [[-0.14, 0.12, -0.12], [0.14, -0.1, 0.24]]) L([[-0.66, 1.04, o, 0.17], [-0.56 + hind * 0.6, 0.72, o, 0.1], [-0.78 + hind, 0.42, o, 0.06], [-0.68 + hind, 0.06, o, 0.05], [-0.62 + hind, 0, o, 0.065]], 7), L([[0.46, 1.08, o, 0.13], [0.48 + ahead * 0.6, 0.58, o, 0.07], [0.46 + ahead, 0.1, o, 0.05], [0.52 + ahead, 0, o, 0.065]], 7);
  const r = dice(9);
  for (let i = 0; i < 14; i++) { const a = (i / 14) * 2 * Math.PI, [x, z] = [S.x + Math.cos(a) * 4.2, S.z + Math.sin(a) * 4.2]; S.prism(circle(x, z, 0.55 + r() * 0.2, 7), 0.4, 1.1 + r() * 0.5, i % 3 ? 0x4c6a34 : 0x8a8a3a, { shape: 5, rh: 0.7, flood: 0.3 }); }
  for (let i = 0; i < 34; i++) { const a = r() * 6.28, d = 4.9 + r() * 0.5; S.prism(circle(S.x + Math.cos(a) * d, S.z + Math.sin(a) * d, 0.17, 5), 0.4, 0.66, 0xb23440, { shape: 5, rh: 0.14, flood: 0.3 }); }
  S.block(circle(S.x, S.z, 5.7, 10));
}

/** The memorial of the Holocaust in Πλατεία Εβραίων Μαρτύρων, from a photograph of 2010 (Wikimedia Commons): a pillar of books of bronze, somebody who mourns sitting beside it. */
function books(S, [b]) {
  const R = b.rings[0], [x, z] = mid(R), B = 0x4a4a46, r = dice(4), a0 = -0.75, box = (w, d, y0, y1, a, dx = 0, dz = 0, col = B) => S.prism([[-w, -d], [w, -d], [w, d], [-w, d]].map(([p, q]) => [x + dx + Math.cos(a) * p - Math.sin(a) * q, z + dz + Math.sin(a) * p + Math.cos(a) * q]), y0, y1, col);
  S.settle(R, 0.7), (S.flood = 0.9);
  S.prism(grow(R, 1.6), 0, 0.42, 0xd5d1c6), S.prism(R, 0, 0.9, 0xe9e5da, { pat: [SLABS, 1.3, 0.9] });
  box(0.95, 0.6, 0.9, 1.9, a0), box(0.62, 0.4, 1.9, 4.6, a0), box(0.46, 0.06, 2.1, 4.4, a0, 0.3, 0.3, 0x5c573f);
  for (let k = 0; k < 6; k++) box(0.66 + r() * 0.1, 0.42 + r() * 0.08, 4.6 + k * 0.21, 4.78 + k * 0.21, a0 + (r() - 0.5) * 0.5);
  const at = [x + 1.35, 0.9, z + 0.2], M = (line, n) => limb(S, at, 0.9, 1.15, line, B, n);
  M([[-0.05, 0.42, 0, [0.26, 0.24]], [0.02, 0.8, 0, [0.2, 0.23]], [0.16, 1.05, 0, [0.15, 0.2]], [0.24, 1.14, 0, 0.09]], 9), M([[0.26, 1.12, 0, 0.09], [0.36, 1.22, 0, 0.13], [0.42, 1.12, 0, 0.09]], 8), M([[0, 0.45, 0, [0.16, 0.2]], [0.42, 0.52, 0, [0.12, 0.17]], [0.46, 0.05, 0, [0.12, 0.16]]], 9), M([[0.12, 0.98, 0.2, 0.07], [0.4, 0.62, 0.16, 0.055], [0.4, 1.02, 0.05, 0.045]], 6), M([[-0.1, 0, 0, [0.34, 0.34]], [-0.1, 0.42, 0, [0.3, 0.3]]], 8);
  S.block(grow(R, 1.6));
}

/** Hippocrates in the park of Αλκαζάρ, from a photograph of 2015 (Wikimedia Commons): white marble on a wide low base, looking at the avenue. He is said to have died in this city. */
function hippocrates(S, [b]) {
  const R = b.rings[0], [x, z] = mid(R);
  S.settle(R, 0.6), (S.flood = 0.95);
  S.prism(R, 0, 0.45, 0xcac5b9), S.prism(grow(R, -2.5), 0.4, 0.95, 0xdedacf), S.prism(grow(R, -4.6), 0.9, 1.9, MARBLE, { pat: [SLABS, 1.4, 0.5] }), S.prism(circle(x, z, 1, 4), 1.9, 2.3, MARBLE);
  person(S, [x, 2.3, z], 0, 4.2, { col: 0xf0ece1, robe: true });
  S.block(R);
}

/** The «river of stone» on Κεντρική Πλατεία, from photographs of 2018 to 2025: a back of dark cobbles in a low basin of granite. */
function river(S, [pool, stone]) {
  const P = pool.rings[0], R = stone.rings[0], m = RIVER.rows, row = (x) => { const [a, e] = across(x); return [[x, -0.4, a], ...range(0, 1, m + 1).map((t) => [x, swell(x, t), a + (e - a) * t]), [x, -0.4, e]]; };
  S.settle(RIVER.ground.flatMap((x, k, l) => (k % 2 ? [] : [[x, l[k + 1]]])), 0.6), (S.flood = 0.35);
  for (const q of [P, R]) S.prism(q, 0, 0.5, 0xc6c3bc, { holes: [grow(q, -0.4)], roof: 0xd6d3cb }), S.prism(grow(q, -0.35), 0, 0.38, POOL);
  S.skin(RIVER.cuts.map(row), Array.from({ length: m + 3 }, (_, k) => (k % 2 ? 0x4b4540 : 0x57504a)), { pat: [ROUGH, 0.7, 0.2] }); // the water that runs over it is in src/cities/larissa/water.js
  S.block(P), S.block(R);
}
/** The other end of the same work, on Πλατεία Ταχυδρομείου. The two basins, from the map; what stands in them is in src/cities/larissa/squares.js and water.js. */
function basins(S, own) {
  S.settle(own.flatMap((b) => b.rings[0]), 0.6), (S.flood = 0.7);
  for (const { rings: [R] } of own) {
    S.prism(R, 0, 0.6, 0xa09e97, { holes: [grow(R, -0.4)], roof: 0xcfcdc6 }), S.prism(grow(R, -0.35), 0, 0.42, POOL);
    S.block(R);
  }
}

/** Masts that lean this way and that between the road over the Πηνειός and the footbridge beside it, from photographs of 2011 to 2019 (Wikimedia Commons, Mapillary). Their feet stand in the bank, whatever the height of the bridge. */
function masts(S) {
  const a = [-361, -323], b = [-441, -371.5], y = 0.2 + Math.max(S.H(...a), S.H(...b)), r = dice(12);
  S.steps = true, (S.y = S.low), (S.up = y - S.y), (S.flood = 0.5);
  for (let k = 0; k < 12; k++) {
    const t = (k + 0.5) / 12, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t, h = 7 + r() * 8, d = [(r() - 0.5) * 4.4, (r() - 0.5) * 1.6];
    S.skin([[0, -8], [1, h]].map(([s, q]) => circle(x + d[0] * s, z + d[1] * s, 0.13 - s * 0.05, 6).map(([p, w]) => [p, q, w])), 0xd4d2ca, { smooth: true });
  }
}

/** The second ancient theatre, 1st century BC, from photographs of the municipality (2015) and of 2016 (Wikimedia Commons): two rows of seats round an orchestra of earth, with lawn behind. */
function second(S, [b]) {
  const c = [-382.5, -199], r = dice(8), at = (a, q) => [c[0] + Math.cos((a * Math.PI) / 180) * q, c[1] + Math.sin((a * Math.PI) / 180) * q];
  S.settle(Array.from({ length: 13 }, (_, k) => at(k * 30, k && 13)), 1), (S.flood = 0.5); // over the highest ground in it, or half of the floor is under the lawn
  S.prism(circle(...c, 14.2, 28), 0, 0.08, 0x9a8463);
  for (let k = 0; k < 26; k++) { const a = -218 + k * 9.6, e = a + 9; for (const [q, y] of [[14.3, 0.6], [15.2, 0.95]]) if (y < 0.9 || r() > 0.25) S.prism([at(a, q), at(e, q), at(e, q + 0.95), at(a, q + 0.95)], 0, y + r() * 0.06, [0xcbc6b8, 0xb9b3a4, 0xd6d1c4][Math.floor(r() * 3)]); }
  for (const [x, z, w, d] of [[-390, -181, 3.4, 1.3], [-381, -179.5, 4.6, 1.6], [-373.5, -181, 2.6, 1.8], [-384, -175.5, 5, 1.1]]) S.prism([[x - w, z - d], [x + w, z - d], [x + w, z + d], [x - w, z + d]], 0, 0.45, 0xb9b3a4, { pat: [ROUGH, 0.8, 0.4] });
}

/** The garden theatre in the park, from photographs of its renewal in 2021 (onlarissa.gr) and of a play in 2024 (the same): white seats, nine rows below the walk round and five above it, a wall of grey boards behind them and low dark houses either side of the stage. Its heights are reckoned from the seats, as nothing gives them; the bank outside is from the road by the river. */
function garden(S, [, ...houses]) {
  const c = [-410.6, -504], from = -68, to = 130, axis = 31, rad = Math.PI / 180;
  const at = (a, q) => [c[0] + Math.cos(a * rad) * q, c[1] + Math.sin(a * rad) * q];
  const sweep = (a, e, n, line, col, o) => S.skin(range(a, e, n).map((g) => line.map(([q, y]) => { const [x, z] = at(g, q); return [x, y, z]; })), col, o);
  const GREY = 0x55534f, WHITE = 0xeceded, BOARDS = 0x9b9fa1;
  S.settle([c, ...range(from, to, 8).map((a) => at(a, 26))], 0.5), (S.flood = 0.5);
  const stage = (w, d) => [c[0] - 0.897 * d - 0.443 * w, c[1] - 0.443 * d + 0.897 * w];
  S.prism(range(from, to, 18).map((a) => at(a, 13.2)).concat([stage(12, 6.4), stage(-12, 6.4)]), 0, 0.08, 0xa9a59b);
  S.prism([...range(axis - 90, axis + 90, 18).map((a) => at(a, 10.8)), stage(10.8, 6.4), stage(7.2, 6.4), stage(7.2, 11), stage(-7.2, 11), stage(-7.2, 6.4), stage(-10.8, 6.4)], 0, 0.9, 0x77736b);
  const low = [13, 0.1, 9, 0.33], high = [21.4, 3.5, 5, 0.36], row = ([q, y, , up], k) => [q + k * 0.8, y + k * up];
  sweep(from, to, 20, [[13, -1], [13, 0.1], row(low, 9), [21.4, 3.07], [21.4, 3.5], row(high, 5), [26, 5.3], [26, -1]], GREY);
  for (const [tier, wedges] of [[low, 4], [high, 8]]) for (let w = 0; w < wedges; w++) {
    const wide = (to - from) / wedges, gap = tier === low ? 1.8 : 1.2;
    for (let k = 0; k < tier[2]; k++) { // each row on its own, seen from its lowest corner at the back: the end of a skin is closed as a fan from its first point
      const [q, y] = row(tier, k);
      sweep(from + w * wide + gap, from + (w + 1) * wide - gap, tier === low ? 6 : 3, [[q + 0.5, y], [q, y], [q, y + 0.42], [q + 0.42, y + 0.42], [q + 0.42, y + 0.82], [q + 0.5, y + 0.82]], WHITE);
    }
  }
  sweep(from, to, 24, [[26, 2.6], [26, 6.8], [26.35, 6.8], [26.35, 2.6]], BOARDS), sweep(from, to, 24, [[26, -1], [26, 2.7], [26.45, 2.7], [26.45, -1]], 0xb3b0a8);
  sweep(from + 14, to - 14, 16, [[26.4, -1], [26.4, 1.7], [29.4, -1]], GRASS);
  for (const a of range(from + 3, to - 3, 18)) S.prism(circle(...at(a, 26.2), 0.05, 4), 6.7, 7.9, BOARDS);
  S.prism([at(48, 25.8), at(52, 25.8), at(52, 25.98), at(48, 25.98)], 5.2, 7.6, 0x1f4a37);
  for (const a of [-40, 5, 57, 100]) {
    const [x, z] = at(a, 26.7), [tx, tz] = [-Math.sin(a * rad), Math.cos(a * rad)], [nx, nz] = [tz, -tx], bar = (l, d, y0, y1, col, o) => S.prism([[-l, -d], [l, -d], [l, d], [-l, d]].map(([u, v]) => [x + tx * u + nx * v, z + tz * u + nz * v]), y0, y1, col, o);
    S.prism(circle(x, z, 0.12, 6), 0, 10.4, DARK), bar(1.1, 0.06, 9.2, 9.35, DARK), bar(0.45, 0.2, 9.6, 10.1, DARK, { lit: 1 });
  }
  for (const { rings: [R] } of houses) S.prism(R, 0, 3.6, 0x4a4d50, { roof: 0x8b8983 }), S.block(R);
  S.prism([[-417.4, -515.7], [-424.1, -502.4], [-424.4, -502.5], [-417.7, -515.9]], 0, 3.2, 0x6c7074);
  S.block(range(from, to, 16).map((a) => at(a, 26.4)), false);
}

export const GROUNDS = [
  ['Γλυπτός Ποταμός', ['w382932530', 'w396033594'], river, 350],
  ['Δικαστικό Μέγαρο Λάρισας', ['r13371745'], courts, 700],
  ['Δημαρχείο Λάρισας', ['w420627468', 'w977356370'], townhall, 600],
  ['Άλογο της Λάρισας', spot(-316, -302, 6), horse, 400],
  ['Ιστοί της γέφυρας του Πηνειού', spot(-401, -347, 6), masts, 600],
  ['Σιδηροδρομικός Σταθμός Λάρισας', ['w442355147'], station, 700],
  ['AEL FC Arena', ['r2819648'], arena, 2500],
  ['Στάδιο Αλκαζάρ', ['r12311413', 'w169304571'], alcazar, 1200],
  ['Μνημείο Ολοκαυτώματος', ['w384585593'], books, 300],
  ['Μνημείο Ιπποκράτη', ['w155581145'], hippocrates, 400],
  ['Συντριβάνι στην Πλατεία Ταχυδρομείου', ['w396033595', 'w396033596'], basins, 250],
  ["Β' Αρχαίο Θέατρο Λάρισας", ['w134633427'], second, 300],
  ['Κηποθέατρο Αλκαζάρ', ['w31658498', 'w996606135', 'w996606136'], garden, 500],
  ['Δημοτικό Θέατρο Ο.Υ.Η.Λ.', ['w384312099'], odeon, 600],
  ['Δημοτική Πινακοθήκη Λάρισας', ['w134242667'], gallery, 600],
  ['Διαχρονικό Μουσείο Λάρισας', ['w134407079'], museum, 700],
];
