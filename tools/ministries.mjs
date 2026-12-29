// Two ministries that face each other across Μεσογείων at the metro station Εθνική Άμυνα: shapes for tools/more.mjs. Until now both were plain blocks.
// Outlines from OpenStreetMap. What they look like is from press photographs of their fronts; nothing is shown that those do not show, and what is behind the front of the Πεντάγωνο is a plain wall with windows.
import { GLASS, grow, OFFICE, range } from './site.mjs';

const near = (R, [x, z]) => R.reduce((a, b) => (Math.hypot(b[0] - x, b[1] - z) < Math.hypot(a[0] - x, a[1] - z) ? b : a));
const mid = (r) => [0, 1].map((k) => r.reduce((s, p) => s + p[k], 0) / r.length);
/** Half an ellipse in front of a wall, w wide and d deep. */
const bow = (F, u, w, d, n = 14) => range(0, Math.PI, n).map((a) => F.at(u - (Math.cos(a) * w) / 2, Math.sin(a) * d));
const oval = (F, u, v, w, d, n = 24) => Array.from({ length: n }, (_, k) => F.at(u + (Math.cos((k / n) * 6.2832) * w) / 2, v + (Math.sin((k / n) * 6.2832) * d) / 2));

const BLUE = 0x1d4fa0, WHITE = 0xf4f4f0;
/** A pole with a flag, `s` times a metre and a half high. */
function banner(F, u, v, y, h, s, cols) {
  F.box(u - 0.05 * s, u + 0.05 * s, v - 0.05 * s, v + 0.05 * s, y, y + h, 0xd8d8d4);
  const top = y + h - 0.2, tall = 1.5 * s, wide = 2.2 * s;
  if (cols) return F.box(u + 0.05 * s, u + wide * 0.8, v - 0.04, v + 0.04, top - tall, top, cols[0], { flood: 0.6 }), F.box(u + 0.05 * s, u + wide * 0.8, v - 0.06, v + 0.06, top - tall * 0.66, top - tall * 0.33, cols[1], { flood: 0.6 });
  F.box(u + 0.05 * s, u + wide, v - 0.04, v + 0.04, top - tall, top, BLUE, { flood: 0.7 });
  for (const k of [1, 3, 5, 7]) F.box(u + (k < 5 ? wide * 0.4 : 0.05 * s), u + wide, v - 0.06, v + 0.06, top - (tall * (k + 1)) / 9, top - (tall * k) / 9, WHITE, { flood: 0.7 });
  F.box(u + wide * 0.16, u + wide * 0.23, v - 0.06, v + 0.06, top - tall * 0.55, top, WHITE, { flood: 0.7 }), F.box(u + 0.05 * s, u + wide * 0.4, v - 0.06, v + 0.06, top - tall * 0.33, top - tall * 0.22, WHITE, { flood: 0.7 });
}

/** Υπουργείο Εθνικής Άμυνας, «the Πεντάγωνο», with the front that it has had since October 2025: 340 m of upright white blades, 30 m high and now closer, now wider apart, before a dark wall, by Κώστας Βαρώτσος; and before it
 * his Κιβωτός Εθνικής Μνήμης, a boat of glass on marble. There are 730 blades: here one for every two or three. */
function pentagon(S, [b]) {
  const R = b.rings[0], P = (x, z) => near(R, [x, z]), BLADE = 0xffffff, PANEL = 0xdfe0dd, DARK = 0x33383d, MARBLE = 0xece9e2, JADE = 0xc4ebe0, inside = [4185, -2760];
  S.flood = 0.2;
  S.prism(R, 0, 21, 0xb9b3a4, { pat: [OFFICE, 3.3, 3.5], from: 0, lit: 0.12, roof: 0x9b968a });
  // its corners along the front, from the west
  const at = [[4085.6, -2664.4], [4109.3, -2676.9], [4112.6, -2671.3], [4129.9, -2681], [4150.9, -2694.6], [4158.5, -2680.2], [4170, -2687], [4162.9, -2699.8], [4234.4, -2738.8], [4241.9, -2726.1], [4251.7, -2731.3], [4242.7, -2749.5], [4261.8, -2759.8], [4263.6, -2756.8], [4282.5, -2767.4], [4279.1, -2773.3], [4304.1, -2787.2], [4129.5, -2682.1]].map((p) => P(...p));
  const front = (i, k, high, deep) => { const F = S.face(at[i], at[k], inside); F.box(0, F.L, -deep, 0.08, 0, high, DARK, { pat: [OFFICE, 3, 3.8], from: 0, lit: 0.3, roof: 0x8d8f90 }); return F; };
  /** doors: how far along there is an entrance, which the blades leave free. */
  const blades = (F, high, doors) => {
    F.slabs(0, F.L, [6.6, 14.2, 21.8], 0.14, 0.05, 0.5, 0x8f9396);
    for (let u = 0.8; u < F.L - 0.7; u += 0.95 - 0.42 * Math.cos(((u - (doors ?? 0)) / 13.6) * Math.PI + (doors === undefined ? 0 : Math.PI))) F.box(u - 0.09, u + 0.09, 0.35, 0.95, doors !== undefined && Math.abs(u - doors) < 4.4 ? 6.7 : 0.3, high + 0.9, BLADE, { flood: 0.85 });
    if (doors === undefined) return;
    F.box(doors - 4.3, doors + 4.3, 0, 0.3, 0, 6.6, WHITE, { flood: 0.9 });
    for (const k of [-1, 0, 1]) F.box(doors + k * 2 - 0.8, doors + k * 2 + 0.8, 0.28, 0.36, 1.5, 4.9, 0x1d242b, { pat: [GLASS, 0.8, 1.2], from: 1.5, lit: 0.9 });
  };
  for (const [i, k] of [[0, 1], [2, 3], [17, 4], [11, 12], [13, 14], [15, 16]]) { const F = front(i, k, 25.4, 11); blades(F, 25.4, i === 17 || i === 11 ? F.L / 2 : undefined); }
  for (const [i, k] of [[5, 6], [9, 10]]) { // the two wings that stand forward, with smooth flanks
    const F = front(i, k, 29.6, 26);
    blades(F, 29.6);
    for (const u of [-0.45, F.L]) F.box(u, u + 0.45, -15, 0.5, 0, 30.2, PANEL, { flood: 0.6 });
  }
  const F = front(7, 8, 27, 14), m = F.L / 2;
  blades(F, 27, m);
  F.sign('ΥΠΟΥΡΓΕΙΟ ΕΘΝΙΚΗΣ ΑΜΥΝΗΣ', m, 0.32, 5.7, 0.5, 0x6b6250, { serif: true });
  for (let k = 0; k < 8; k++) S.prism(bow(F, m, 73.8 - k * 3.4, 7.6 - k * 0.72), 0, 0.17 * (k + 1), MARBLE, { flood: 0.6 });
  S.block(bow(F, m, 73.8, 7.6, 8), false);
  // the boat
  const v = 24;
  for (const k of [0, 1, 2]) S.prism(oval(F, m, v, 50 - k * 2.4, 17 - k * 1.6), 0, 0.2 * (k + 1), MARBLE, { flood: 0.6 });
  S.block(oval(F, m, v, 50, 17, 14));
  for (const [row, n, wide] of [[1, 24, 40], [-1.6, 19, 35]]) for (let k = 0; k < n; k++) {
    const t = ((k + 0.5) / n) * 2 - 1, u = m + (t * wide) / 2, h = 1.6 + 4.6 * Math.sqrt(1 - t * t) - (k % 2) * 0.45, q = v + row * 2.4 * Math.sqrt(1 - t * t) + (k % 3) * 0.35;
    F.box(u - 0.72, u + 0.72, q - 0.06, q + 0.06, 0.6, 0.6 + h, JADE, { pat: [GLASS, 1.24, 6], from: 0.6, lit: 1, flood: 0.75 }), F.box(u + 0.5, u + 0.62, q, q + 0.9, 0.6, 0.6 + h, 0x9fd3c5, { flood: 0.75 });
  }
  banner(F, m, v + 6.4, 0.6, 27, 3, null);
  [[0xe9c63a, 0x2d5fae], [WHITE, 0xb3202a], [0xb3202a, 0x2f7a45], [0x5b9bd0, 0xb3202a], [0x5b9bd0, 0x24408a]].forEach((c, k) => banner(F, m + (k - 2) * 4.2, v + 6.2, 0.6, 9, 1.05, c));
}

/** Υπουργείο Υποδομών και Μεταφορών, across the avenue: cream and ochre in bands, a tower with a blank front that steps back to both sides, a hall of glass in the corner of its yard, a row of tall pillars beside it, and the blue
 * gate that every cab driver knows from the strikes. Which part of the outline is how high is read off those photographs; the side to Τσιγάντε is a guess. */
function transport(S, [b]) {
  const R = b.rings[0], P = (x, z) => near(R, [x, z]), CREAM = 0xf0e3bd, OCHRE = 0xe3c690, BAND = 0xdcdedd, STEEL = 0x24508c, PANE = 0x1f2a36, low = 8.4, H = 3.5, c = mid(R);
  S.flood = 0.2;
  S.prism(R, 0, low, CREAM, { roof: 0xb3ac9c });
  for (const y of [3.2, 6.6]) S.prism(grow(R, 0.05), y, y + (y > 4 ? 1.5 : 1.2), OCHRE);
  for (const y of [2.8, 4.4, 6.2, 8.1]) S.prism(grow(R, 0.09), y, y + 0.4, BAND);
  const window = (F, u, y, w, h, v = 0) => F.box(u - w / 2, u + w / 2, v, v + 0.12, y, y + h, PANE, { pat: [GLASS, w / 2, h / 2], from: y, lit: 0.45 });
  for (const F of S.around(R)) if (F.L > 9) for (const u of range(3, F.L - 3, Math.max(2, Math.round((F.L - 6) / 4.4) + 1))) window(F, u, 0.9, 1.5, 1.8), window(F, u, 4.9, 1.5, 1.2);
  // the hall, seen from the yard: u goes to the right there
  const F = S.face(P(4643.5, -2609.7), P(4629.9, -2622.2), [4620, -2600]), L = F.L;
  F.box(0.5, L - 0.5, 0.05, 0.3, 0, 6.4, PANE, { pat: [GLASS, 1.1, 1.05], from: 0, lit: 1 });
  for (const u of [L * 0.3, L * 0.62]) {
    F.box(u - 2.2, u + 2.2, 0.3, 0.55, 0, 2.8, STEEL, { pat: [GLASS, 1.1, 2.8], from: 0, lit: 0.9 });
    F.slope(u - 2.8, u + 2.8, 0.3, 3, 4.2, 4.35, 5.7, STEEL);
    for (const s of [-2.7, 2.7]) F.box(u + s - 0.08, u + s + 0.08, 2.8, 2.96, 0, 4.3, STEEL);
  }
  S.block(F.quad(-4.2, L, 0.3, 6.2)); // the canopies and the flag: behind the gate, where nobody drives
  // what stands above: [from, to, how far back, floors, windows to a floor, their width]
  for (const [u0, u1, v, top, n, w] of [[-15, 2, -6, 5.6, 4, 1.3], [2, 17.5, -2.6, 6.5, 0, 0], [17.5, 27, -4.6, 6, 2, 0.95], [27, 45, -8, 5.7, 4, 1.4]]) {
    const y1 = low + (top - 2) * H + 1.4, back = -24, q = F.quad(u0, u1, back, v);
    S.prism(q, low - 0.3, y1, CREAM, { roof: 0xb3ac9c });
    const D = S.face(F.at(u0, v), F.at(u1, v), F.at((u0 + u1) / 2, back)), B = S.face(F.at(u1, back), F.at(u0, back), F.at((u0 + u1) / 2, v)), floors = Math.floor((y1 - low) / H);
    if (n) for (let k = 0; k <= floors; k++) { const y = low + k * H - 0.2; if (y < y1 - 0.4) S.prism(grow(q, 0.05), y, Math.min(y1, y + 1.5), OCHRE); }
    for (let k = 0; k < floors; k++) {
      const y = low + k * H + 1.45;
      for (const u of n ? range(2, D.L - 2, n) : [4.6, 6, 7.4]) window(D, u, y, n ? w : 0.75, n ? 1.35 : 0.85);
      for (const u of range(2.4, B.L - 2.4, Math.max(2, Math.round(B.L / 4)))) window(B, u, y, 1.4, 1.35);
      if (!n) D.box(D.L - 2.2, D.L + 0.12, -1.6, 0.12, y - 0.3, y + 1.6, PANE, { pat: [GLASS, 0.75, 0.6], from: y - 0.3, lit: 0.8 }); // a bay of glass round the corner of the tower
      else if (u0 < 0) D.box(6.5, D.L, 0, 1.3, y - 1.45, y - 0.15, CREAM); // its balconies
    }
    // the ends, where one part looks over the next
    for (const E of [S.face(F.at(u0, v), F.at(u0, back), F.at(u1, back / 2)), S.face(F.at(u1, v), F.at(u1, back), F.at(u0, back / 2))]) if (u0 < -9 ? E.at(0, 0)[0] === F.at(u0, v)[0] : u1 > 40 && E.at(0, 0)[0] === F.at(u1, v)[0]) for (let k = 0; k < floors; k++) for (const u of range(3, E.L - 3, 4)) window(E, u, low + k * H + 1.45, 1.4, 1.35);
  }
  // the pillars, with a beam over them and what lets the rain off the roof
  const A = S.face([4627.6, -2624.5], [4627.6, -2654.5], [4615, -2640]), n = 7;
  for (let k = 0; k <= n; k++) {
    const u = 0.5 + ((A.L - 1) * k) / n;
    A.box(u - 0.5, u + 0.5, -1, 0, 0, 7, CREAM, { flood: 0.9 });
    for (const y of [2.8, 4.4]) A.box(u - 0.54, u + 0.54, -1.04, 0.04, y, y + 0.4, BAND, { flood: 0.9 });
    if (k < n) A.box(u + 1.8, u + 2.4, 0, 0.8, 7.7, 8.3, 0xd2a468);
  }
  A.box(0, A.L, -1, 0, 7, 8.7, OCHRE), A.box(-0.05, A.L + 0.05, -1.05, 0.05, 7, 7.4, BAND), A.box(-0.05, A.L + 0.05, -1.05, 0.05, 8.6, 8.9, BAND);
  A.box(0, A.L, -1.1, 0.2, 0, 0.45, CREAM);
  S.block(A.quad(0, A.L, -1.2, 0.2));
  // the gate
  const G = S.face([4627.8, -2655], P(4662.7, -2632.9), c);
  G.slabs(0, G.L, [0.12, 1.15, 1.8], 0.12, -0.05, 0.05, STEEL), G.fins(0, G.L, Math.round(G.L / 6), 0.22, -0.11, 0.11, 0, 2.05, STEEL), G.fins(0, G.L, Math.round(G.L / 0.42), 0.05, -0.025, 0.025, 0.15, 1.85, STEEL);
  S.block([[4627.8, -2655], P(4662.7, -2632.9)], false);
  // the name, cut out of two plates, to Αναστάσεως and to the avenue
  for (const N of [S.face(P(4662.7, -2632.9), P(4687.3, -2611.4), c), S.face(P(4602.3, -2655.1), P(4620.8, -2654.5), c)]) {
    const u = N.L / 2;
    for (const [s, word] of [[-1, 'ΥΠΟΥΡΓΕΙΟ'], [1, 'ΜΕΤΑΦΟΡΩΝ']]) { const w = u + s * 3.7 * (N.at(1, 0)[0] > N.at(0, 0)[0] ? -1 : 1); N.box(w - 3.5, w + 3.5, 0.1, 0.22, 3.15, 4.35, 0x9a9da0), N.sign(word, w, 0.24, 3.75, 0.8, 0x34373a); }
  }
  banner(F, -4, 6, 0, 11, 1.2, null);
}

/** As in tools/more.mjs: name, place, outlines, recipe, from how far it is seen. */
export const MINISTRIES = [
  ['Υπουργείο Εθνικής Άμυνας', [4185, -2745], ['w32209045'], pentagon, 1200],
  ['Υπουργείο Υποδομών και Μεταφορών', [4620, -2620], ['w241115916'], transport, 900],
];
