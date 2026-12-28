// Παναγή Τσαλδάρη with Σωκράτους: the marble offices with the round corner, Tsokos over its arcade, the polyclinic and the white block on pillars. Measured on panoramas of 2022 to December 2025
// (Mapillary 1052685486998346, 1163160915667190, 25525906400431261, 850408357899505, 854069800820512, 259273086754155, 114543007946739, 835865918912829, 739152295381811, 763279524763888, 164041953184165, 273639071833269, 517266206894493).
import { BIG, CAFE, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [-720, -880], BAND = 6;
const range = (n) => Array.from({ length: n }, (_, k) => k), dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (g, w, h, col = '#77787a', dark = '#55565a', step = 7) => { ground(g, w, h, col); for (let y = 0; y < h; y += step) (g.fillStyle = dark), g.fillRect(0, y, w, 2); };
/** Bones of made-up letters: sprayed fat they are a piece, sprayed thin a tag; no word comes out of them. */
const BONES = [[[[0.05, 1], [0.35, 0], [0.6, 0.05], [1, 1]], [[0.2, 0.62], [0.85, 0.7]]], [[[0.05, 1], [0, 0.05], [0.85, 0], [0.9, 0.42], [0.2, 0.5], [1, 1]]], [[[0.95, 0.12], [0.3, -0.03], [0.02, 0.3], [0.95, 0.6], [0.8, 1.02], [0, 0.9]]], [[[0.1, 0], [0.02, 1]], [[0.95, 0], [0.15, 0.55], [1, 1.05]]], [[[0.55, 0], [0, 0.15], [0.02, 0.9], [0.55, 1], [1, 0.8], [0.95, 0.15], [0.45, 0]]], [[[0, 1], [0.12, 0], [0.85, 1], [1, -0.05]]], [[[1, 0.05], [0.1, 0], [0, 1], [1, 0.92]], [[0.08, 0.48], [0.75, 0.42]]], [[[0, 0.02], [1, 0]], [[0.52, 0], [0.42, 1.08]]]];
function sprayed(g, x, y, w, h, seed, n, coats, lean = 0.12) {
  const r = dice(seed * 7919 + 13), s = w / n; for (let k = 0; k < 5; k++) r(); g.lineCap = g.lineJoin = 'round';
  const all = range(n).flatMap((k) => { const bone = BONES[Math.floor(r() * 8)], mirror = r() < 0.55, upside = r() < 0.35, sx = s * (0.72 + 0.3 * r()), sy = h * (0.75 + 0.25 * r()), dx = x + k * s + s * 0.1, dy = y + (h - sy) * r(), tilt = 0.24 * (r() - 0.5); return bone.map((l) => l.map(([a, b]) => { const u = (mirror ? 1 - a : a) * sx * 1.12, v = (upside ? 1 - b : b) * sy; return [dx + u - tilt * v - lean * (v - h / 2) + s * 0.2 * (r() - 0.5), dy + v + tilt * u * 0.6 + h * 0.13 * (r() - 0.5)]; })); });
  for (const [col, thick, ox = 0, oy = 0] of coats) for (const l of all) { g.strokeStyle = col, g.lineWidth = thick, g.beginPath(), g.moveTo(l[0][0] + ox, l[0][1] + oy); for (let k = 1; k < l.length - 1; k++) g.quadraticCurveTo(l[k][0] + ox, l[k][1] + oy, (l[k][0] + l[k + 1][0]) / 2 + ox, (l[k][1] + l[k + 1][1]) / 2 + oy); const e = l.at(-1); g.lineTo(e[0] + ox, e[1] + oy), g.stroke(); }
}
const piece = (g, w, h, seed, fill, line, n = 5, top = 0.35) => { const t = Math.min((w / n) * 0.34, h * (1 - top) * 0.26); sprayed(g, w * 0.07, h * top + t * 0.8, w * 0.84, h * (0.95 - top) - t * 1.4, seed, n, [[line, t + 9, 4, 3], [line, t + 7], [fill, t], ['rgba(255,255,255,.16)', t * 0.16, -t * 0.22, -t * 0.22]]); };
function tag(g, x, y, w, h, seed, col, thick = 3) { sprayed(g, x, y, w, h * 0.8, seed, Math.max(3, Math.min(6, Math.round(w / h) + 2)), [[col, thick * 0.75]], 0.3); g.beginPath(), g.moveTo(x - w * 0.02, y + h * 0.98), g.quadraticCurveTo(x + w * 0.6, y + h * 0.84, x + w, y + h * (0.9 + 0.02 * (seed % 5))), g.stroke(); }
const shut = (w, h, more, col, dark) => [w, h, (g) => { slats(g, w, h, col, dark); more?.(g, w, h); }];
/** Units of air conditioners, on whichever of the windows the dice say. */
const coolers = (seed, front, list, y0, fh, floors, share) => { const r = dice(seed); return range(floors).flatMap((f) => list.flatMap((u) => { const at = u + r() * 1.3; return r() < share ? [[front, at, at + 0.82, y0 + f * fh, y0 + f * fh + 0.58, 0.05, 0.42, 0xd9d7cf]] : []; })); };

/** A window as large as its opening: the picture that the game has for one leaves a broad margin of wall. */
const glazed = (w, h, lights, { frame = '#dcdcd8', glass = '#26323a', blind = 0, cloth = '#d8d5cb', bar = 0 } = {}) => [w, h, (g) => {
  ground(g, w, h, frame); const t = Math.max(3, w * 0.045), s = (w - t) / lights;
  for (let k = 0; k < lights; k++) { const x = t + k * s, f = g.createLinearGradient(x, 0, x + s, h), b = Array.isArray(blind) ? blind[k % blind.length] : blind; f.addColorStop(0, glass), f.addColorStop(0.55, '#5d6f7a'), f.addColorStop(1, glass), (g.fillStyle = f), g.fillRect(x, t, s - t, h - 2 * t), (g.fillStyle = cloth), g.fillRect(x, t, s - t, (h - 2 * t) * b), (g.fillStyle = 'rgba(0,0,0,.35)'), g.fillRect(x, t, s - t, t), g.fillRect(x, t, 2, h - 2 * t), bar && ((g.fillStyle = frame), g.fillRect(x, h * bar, s, t)); }
}];
/** All corners share the room for pictures: what is read from the street stays sharper than shutters and scribbles. */
const fit = (sharp, pictures) => Object.fromEntries(Object.entries(pictures).map(([n, [w, h, draw]]) => { const k = sharp.split(' ').includes(n) ? 0.8 : 0.54; return [n, [Math.round(w * k), Math.round(h * k), (g) => (g.scale(k, k), draw(g, w, h))]]; }));

/** The walls behind an arcade that goes round a corner: each wall of the ring moved in by d. Gives their fronts, called name0, name1 …, the closing walls at both ends, and the ceilings. */
function arcade(ring, walls, d, name, y, col) {
  const n = ring.length, line = (w) => { const A = ring[w], B = ring[(w + 1) % n], len = Math.hypot(A[0] - B[0], A[1] - B[1]), r = [(A[0] - B[0]) / len, (A[1] - B[1]) / len]; return { w, A, B, len, r, n: [-r[1], r[0]] }; }, L = walls.map(line);
  const inside = (P, l) => [P[0] - l.n[0] * d, P[1] - l.n[1] * d], cross = (a, b) => { const p = inside(a.B, a), q = inside(b.B, b), D = a.r[0] * b.r[1] - a.r[1] * b.r[0], t = ((q[0] - p[0]) * b.r[1] - (q[1] - p[1]) * b.r[0]) / D; return [p[0] + a.r[0] * t, p[1] + a.r[1] * t]; };
  const P = [inside(L[0].A, L[0]), ...L.slice(1).map((l, k) => cross(L[k], l)), inside(L.at(-1).B, L.at(-1))], on = (l, p) => { const x = p[0] - l.B[0], z = p[1] - l.B[1]; return [x * l.r[0] + z * l.r[1], x * l.n[0] + z * l.n[1]]; };
  const last = L.at(-1), frames = { [`${name}Right`]: { wall: L[0].w, from: [L[0].len - 0.02, -d], to: [L[0].len - 0.02, 0] }, [`${name}Left`]: { wall: last.w, from: [0.02, 0], to: [0.02, -d] } };
  L.forEach((l, k) => (frames[name + k] = { wall: l.w, from: on(l, P[k + 1]), to: on(l, P[k]) }));
  return { frames, ceilings: (front) => L.map((l, k) => [front[k], [[0, 0], [l.len, 0], on(l, P[k]), on(l, P[k + 1])], y, false, col]) };
}
const WHITE = 0xe0e1df, GREENSTONE = 0x475250, GI = 5, HI = 3.1, R = 3.2, IE = [1.9, 5.3, 8.8, 12.35, 15.8, 19.3, 23.1, 26.6], IS = [1.6, 5, 8.4, 11.8, 15.2, 18.6, 22];
const both = [['E', 28.44, IE], ['S', 24.28, IS]], onBoth = (f) => both.flatMap(([s, l, c]) => f(s, l, c));
const round = {
  name: 'tsaldari-sokratous round', at: AT, seed: 21963, levels: 6, gf: GI, fh: HI, back: 0, first: 9, paint: WHITE, worn: 0.22,
  ring: [[-27.9, -22.8, 2], [-25.8, -22.4, 2], [-24.1, -30.7, 2], [-27, -31.3, 0], [-24.3, -44.6, 0], [-18.4, -43.4, 2], [-18.9, -40.9, 2], [-6.5, -38.4, 2], [-6, -40.8, 0], [3.5, -38.9, 1], [-2.25, -11.03, 1], [-6.03, -8.54, 1], [-29.8, -13.4, 0]],
  frames: { E: { wall: 9 }, S: { wall: 11 } },
  storeys: { 9: [[28.44, 'blind']], 10: [[4.53, 'blind']], 11: [[24.26, 'blind']] },
  plain: [['E', 0, null, -0.8, GI, 0, GREENSTONE], ['S', 0, null, -0.8, GI, 0, GREENSTONE]],
  rounds: [
    ['E', 0, -R, R, GI, GI + 5 * HI + 0.3, WHITE, -90, 0, null], ['E', 0, -R, R, -0.8, GI, GREENSTONE, -90, 0, null],
    ...range(4).map((f) => ['E', 0, -R, R + 0.05, GI + 0.75 + f * HI, GI + 2.35 + f * HI, 0, -74, -16, BAND, 3, OFFICE, f + 1]), ...range(4).map((f) => ['E', 0, -R, R + 0.3, GI + 0.5 + f * HI, GI + 0.7 + f * HI, 0xc2c0b7, -84, -6]),
    ['E', 0, -R, R + 0.3, GI - 0.25, GI + 0.2, 0xc9c7be, -90, 0], ['E', 0, -R, R + 0.75, GI + 4 * HI - 0.2, GI + 4 * HI + 0.15, 0xcdcbc3, -90, 0], ['E', 0, -R, R + 0.7, GI + 5 * HI, GI + 5 * HI + 0.35, 0xcdcbc3, -90, 0],
    ['E', 0, -R, R + 0.05, 3.1, 4.35, 0, -72, -18, BAND, 3, OFFICE, 0], ['E', 0, -R, R + 0.05, -0.3, 3, 0x6d6b66, -72, -18, null],
  ],
  panes: [
    ...IE.slice(1, 6).map((u) => ['E', u - 0.85, u + 0.85, GI + 0.6, GI + HI + 2.35, 0.03, BIG, OFFICE, 1, 1]),
    ...onBoth((s, l, c) => c.map((u, k) => [s, u - (k && k < c.length - 1 ? 1.35 : 0.6), u + (k && k < c.length - 1 ? 1.35 : 0.6), GI + 4 * HI + 0.95, GI + 4 * HI + 2.2, 0.03, BAND, OFFICE, 1, 5])),
    ...IS.slice(1).map((u) => ['S', u - 1.25, u + 1.25, 3.1, 4.3, 0.05, BAND, OFFICE, 1, 0]), ['E', IE[0] - 1.1, IE[0] + 1.2, 3.1, 4.3, 0.05, BAND, OFFICE, 1, 0],
  ],
  boxes: [
    ...onBoth((s, l, c) => [
      [s, 0, l, GI - 0.25, GI + 0.2, 0, 0.3, 0xc9c7be], [s, 0, l, GI + 4 * HI - 0.2, GI + 4 * HI + 0.15, 0, 0.75, 0xcdcbc3], [s, 0, l, GI + 5 * HI, GI + 5 * HI + 0.35, 0, 0.7, 0xcdcbc3],
      ...range(4).flatMap((f) => c.filter((_, k) => !(s === 'E' && f === 1 && k > 0 && k < 6)).map((u) => [s, u - 0.9, u + 0.9, GI + 0.57 + f * HI, GI + 0.74 + f * HI, 0, 0.2, 0xb8b5ab])),
      // flat pillars between the five windows in the middle
      ...c.slice(1, s === 'E' ? 6 : 7).concat(s === 'E' ? 22.7 : []).slice(0, 6).map((u) => [s, u - 1.95, u - 1.35, GI + 0.2, GI + 4 * HI - 0.2, 0, 0.16, 0xdddcd5]),
      ...c.slice(0, -1).map((u, k) => (u + c[k + 1]) / 2).map((u) => [s, u - 0.22, u + 0.22, GI + 4 * HI + 0.7, GI + 5 * HI, 0, 0.18, WHITE]),
      ...c.map((u) => [s, u - 1.62, u - 1.42, -0.7, 4.45, 0, 0.12, 0x6d6a5f]), ...c.map((u) => [s, u + 1.42, u + 1.6, -0.7, 4.45, 0, 0.12, 0x6d6a5f]),
    ]),
    ['E', 11, 11.5, -0.7, 4.3, 0, 0.35, 0xc3bdaf], ['E', 13.2, 13.7, -0.7, 4.3, 0, 0.35, 0xc3bdaf], ['E', 11, 13.7, 3.9, 4.35, 0, 0.35, 0xc3bdaf], ['E', 10.8, 13.9, 4.35, 4.55, 0, 0.55, 0xc3bdaf],
    ...coolers(31, 'E', IE, GI + 0.05, HI, 4, 0.2), ...coolers(12, 'S', IS, GI + 0.05, HI, 4, 0.2),
  ],
  boards: [
    ...onBoth((s, l, c) => range(4).flatMap((f) => c.filter((_, k) => !(s === 'E' && f < 2 && k > 0 && k < 6)).map((u) => [s, u - 0.75, u + 0.75, GI + 0.75 + f * HI, GI + 2.35 + f * HI, 0.04, (Math.round(u) + f * 3) % 4 ? 'metal' : 'metalDim']))),
    ...IE.slice(1, 6).map((u) => ['E', u - 0.85, u + 0.85, GI + 0.6, GI + HI + 2.35, 0.06, 'iron']),
    ['E', IE[0] - 1.1, IE[0] + 1.2, 0, 3, 0.05, 'tagA'], ['E', IE[1] - 1.35, IE[1] + 1.35, 0, 3, 0.05, 'tagB'], ['E', IE[1] - 1.35, IE[1] + 1.35, 3.05, 4.4, 0.1, 'lotto', 0.1], ['E', IE[2] - 1.35, IE[2] + 1.35, 0, 3, 0.05, 'blueTag'], ['E', IE[2] - 1.35, IE[2] + 1.35, 3.05, 4.4, 0.1, 'bets', 0.1], ['E', 11.5, 13.2, 0, 3.9, 0.06, 'efka', 0.08],
    ['E', IE[4] - 1.35, IE[4] + 1.35, 0, 2.9, 0.05, 'gold'], ['E', IE[5] - 1.35, IE[5] + 1.35, 0, 2.9, 0.05, 'olive'], ...[4, 5].map((k) => ['E', IE[k] - 1.35, IE[k] + 1.35, 2.95, 4.35, 0.06, 'blank']), ['E', IE[6] - 1.4, IE[6] + 1.4, 0, 4.3, 0.05, 'silver'], ['E', IE[7] - 1.4, IE[7] + 1.4, 0, 3, 0.05, 'big'], ['E', IE[7] - 1.4, IE[7] + 1.4, 3, 4.35, 0.06, 'blank2'],
    ...IS.slice(1).map((u, k) => ['S', u - 1.35, u + 1.35, 0, 3, 0.05, ['yellow', 'tagA', 'dull', 'tagB', 'framed', 'orange'][k]]), ['S', IS[0] - 1.3, IS[0] + 1.3, 0, 4.2, 0.05, 'dull'], ['S', 23.6, 24.2, 0, 2.4, 0.04, 'post'], ['E', 3.45, 3.9, 0, 2.4, 0.14, 'post'],
  ],
  pictures: fit('lotto bets efka', {
    metal: glazed(130, 130, 3, { frame: '#c6c8c6', bar: 0.3, blind: [0, 0.28, 0] }), metalDim: glazed(130, 130, 3, { frame: '#c6c8c6', bar: 0.3, blind: [0.96, 0.6, 0.96], cloth: '#a9a9a4' }),
    iron: [90, 250, (g, w, h) => { ground(g, w, h, '#2a2c2c'); g.strokeStyle = '#6d6c64', g.lineWidth = 2.5; for (let y = 8; y < h; y += 30) for (let x = 6; x < w; x += 27) g.strokeRect(x, y, 25, 28), g.beginPath(), g.moveTo(x, y), g.lineTo(x + 25, y + 28), g.moveTo(x + 25, y), g.lineTo(x, y + 28), g.stroke(); (g.fillStyle = '#7d7a6f'), g.fillRect(0, h * 0.44, w, 12); }],
    lotto: [270, 135, (g, w, h) => { ground(g, w, h, '#dfddd6'), says(g, 'ΛΑΧΕΙΑ', w * 0.66, h * 0.22, w * 0.6, 'plain', 27, '#b5322c'), (g.fillStyle = '#2350a0'), g.fillRect(w * 0.4, h * 0.38, w * 0.54, h * 0.24), says(g, 'ΠΡΟ-ΠΟ', w * 0.67, h * 0.51, w * 0.5, 'plain', 27, '#fff'), says(g, 'ΙΠΠΟΔΡΟΜΟΣ', w * 0.5, h * 0.81, w * 0.9, 'plain', 30, '#b5322c'), (g.strokeStyle = '#4a4a48'), (g.lineWidth = 3), g.strokeRect(12, 18, 78, 38), says(g, 'ΞΥΣΤΟ', 51, 38, 68, 'plain', 18, '#4a4a48'); }],
    bets: [270, 135, (g, w, h) => { ground(g, w, h, '#dedbd2'), says(g, 'ΛΟΤΤΟ', w * 0.2, h * 0.2, w * 0.34, 'plain', 24, '#2f7f4f'), (g.fillStyle = '#2350a0'), g.fillRect(w * 0.56, h * 0.08, w * 0.24, h * 0.26), (g.fillStyle = '#b5322c'), g.fillRect(w * 0.8, h * 0.08, w * 0.15, h * 0.26), (g.fillStyle = '#24262c'), range(9).forEach((k) => g.fillRect(18 + k * 27, h * (0.41 + 0.03 * (k % 2)), 17, h * 0.2)), says(g, 'Τζόκερ', w * 0.2, h * 0.82, w * 0.32, 'soft', 22, '#2350a0'), says(g, 'ΣΤΟΙΧΗΜΑ', w * 0.68, h * 0.82, w * 0.5, 'plain', 24, '#b5322c'); }],
    efka: [170, 380, (g, w, h) => { ground(g, w, h, '#1d2020'); (g.fillStyle = '#5d5a45'); for (let y = 130; y < h - 10; y += 36) for (let x = 14; x < w - 20; x += 37) g.fillRect(x, y, 30, 29); (g.fillStyle = '#121414'), g.fillRect(w / 2 - 2, 120, 4, h), (g.fillStyle = '#e8e7e2'), g.fillRect(10, 50, w - 20, 46), (g.fillStyle = '#d2452f'), g.beginPath(), g.arc(36, 68, 9, 0, 7), g.fill(), (g.fillStyle = '#2f6fb0'), g.beginPath(), g.arc(44, 78, 9, 0, 7), g.fill(), says(g, 'ΕΦΚΑ', 102, 75, 84, 'plain', 27, '#2f4a78'); }],
    tagA: shut(250, 290, (g, w, h) => { tag(g, 30, 30, 180, 50, 7, '#a9a9a4', 4), piece(g, w, h, 21, '#5f5d58', '#c2c2bc', 4, 0.42); }, '#5f5b55', '#494641'), tagB: shut(270, 290, (g, w, h) => piece(g, w, h, 45, '#43423f', '#d2d2cc', 5, 0.3), '#54514b', '#403e39'), orange: shut(270, 290, (g, w, h) => { sprayed(g, 26, 22, 215, 62, 52, 4, [['#26262a', 17], ['#c4c6c6', 10]]); (g.fillStyle = '#c9772b'), g.fillRect(0, h * 0.4, w, h * 0.6), piece(g, w, h, 67, '#d8d6cf', '#2a2624', 4, 0.42); }, '#57534c', '#42403a'),
    framed: shut(270, 290, (g, w, h) => { piece(g, w, h, 58, '#8b8c8a', '#222224', 4, 0.3); (g.strokeStyle = '#c4b23c'), (g.lineWidth = 16), g.strokeRect(4, 4, w - 8, h + 20); }, '#5f5c55', '#494640'),
    blueTag: shut(270, 290, (g, w, h) => { tag(g, 90, 24, 90, 30, 11, '#33343a', 4), piece(g, w, h, 82, '#cfd3dc', '#2d4fa8', 4, 0.64); }, '#6d6d8a', '#4f4f6a'),
    gold: shut(270, 280, (g, w, h) => { tag(g, 30, 20, 200, 36, 34, '#a99a52', 3), piece(g, w, h, 16, '#4b4a3c', '#b9ab5a', 4, 0.26); }, '#45443c', '#34332d'), olive: shut(270, 280, (g, w, h) => piece(g, w, h, 58, '#3f3f38', '#b5b092', 3, 0.2), '#4a4841', '#383630'),
    silver: shut(280, 420, (g, w, h) => { tag(g, 70, 150, 150, 40, 24, '#2a2a2d', 6), piece(g, w, h, 93, '#8f9396', '#4d5a66', 4, 0.5); }, '#75746f', '#5d5c57'), big: shut(280, 300, (g, w, h) => piece(g, w, h, 6, '#8d8c86', '#161618', 4, 0.12), '#3f3d3a', '#2d2c2a'),
    blank: plate(200, 100, '#b9bab6', []), blank2: [280, 135, (g, w, h) => { ground(g, w, h, '#b4b3ac'), tag(g, 26, 34, 120, 26, 48, '#c9793a', 4), tag(g, 26, 76, 110, 24, 63, '#c9793a', 4), tag(g, 160, 80, 100, 26, 88, '#2a2a2c', 5); }],
    yellow: shut(270, 290, (g, w, h) => piece(g, w, h, 71, '#a99a3a', '#1c1c1e', 5, 0.25), '#605d56', '#4a4843'), dull: shut(200, 220, (g) => tag(g, 30, 110, 130, 60, 39, '#2c2c2e', 4), '#5b5851', '#45433d'),
    post: [64, 240, (g, w, h) => { ground(g, w, h, '#343d3b'), tag(g, 8, 30, 46, 30, 41, '#b8bdb9', 3), tag(g, 6, 90, 50, 40, 7, '#dfe3df', 3), tag(g, 10, 170, 40, 40, 17, '#8fb0a8', 3); }],
  }),
  rails: [['S', 8.2, 13.6, -0.05, 0.75, 4, 'bars', 0x2b2c2c]],
  street: [
    ['clear', 'S', 12.5, 4.3, 1.9, 'stuff'], ['mulberry', 'S', 16.8, 3.3, 0.95], ['palm', 'S', 11.2, 2.7, 0.9], ['thicket', 'S', 10.2, 2.6, 0.9], ['mulberry', 'S', 6.6, 3.3, 0.65], ['cabinet', 'S', 14.6, 3], ['lamp', 'S', 23.4, 3.2],
    ...[8.6, 10.3, 12, 13.7].map((u) => ['bollard', 'E', u, 2.8]),
  ],
};

const SKIN = 0xdcdfde, GT = 4.6, HT = 3.1, STAIN = 0x7b7c7a;
const tRing = [[31.5, -26.1, 1], [15.3, -17.2, 1], [13, -21.6, 1], [10.6, -22.4, 1], [13.8, -40.2, 0], [23.3, -38.3, 2], [22.5, -31.3, 2], [27.6, -33.9, 0]], under = arcade(tRing, [0, 1, 2, 3], 3, 'in', GT - 0.72, 0x6f6c68);
const tFronts = [['S', 18.48, 5], ['C', 4.96, 1], ['D', 2.53, 1], ['W', 18.09, 5]], tBays = (f) => tFronts.flatMap(([s, l, n]) => range(n).map((k) => f(s, 0.35 + (k * (l - 0.4)) / n, (l - 0.4) / n - 0.3, l, k)));
const tsokos = {
  name: 'tsaldari-sokratous tsokos', at: AT, seed: 15480, levels: 9, gf: GT, fh: HT, back: 0, first: 9, paint: SKIN, worn: 0.3, ring: tRing,
  frames: { S: { wall: 0 }, C: { wall: 1 }, D: { wall: 2 }, W: { wall: 3 }, ...under.frames },
  storeys: { 0: [[18.48, 'blind']], 1: [[4.96, 'blind']], 2: [[2.53, 'blind']], 3: [[18.09, 'blind']] },
  plain: [...tFronts.map(([s]) => [s, 0, null, GT - 0.7, GT, 0, 0xa9aaa6]), ...['in0', 'in1', 'in2', 'in3', 'inLeft', 'inRight'].map((f) => [f, 0, null, -0.4, GT - 0.68, 0, 0x55534f])],
  panes: [...range(8).flatMap((f) => tBays((s, u, w) => [s, u, u + w, GT + (f ? 0.95 : 0.35) + f * HT, GT + 2.7 + f * HT, 0.03, BAND, OFFICE, 1, f + 1])),
    ['in0', 0.8, 5.6, 0.1, 2.8, 0.05, BIG, CAFE, 2], ['in0', 6.4, 10, 0.1, 2.8, 0.05, BIG, SMALL, 1], ['in1', 0.4, 2.6, 0.1, 2.8, 0.05, BIG, CAFE, 1], ['in3', 5.6, 10.4, 0.1, 2.7, 0.05, BIG, SMALL, 2]],
  boxes: [
    ...tFronts.flatMap(([s, l]) => range(8).flatMap((f) => [[s, 0, l, GT + 0.24 + f * HT, GT + 0.3 + f * HT, 0, 0.09, 0x9a9b97], [s, 0, l, GT + 2.75 + f * HT, GT + 2.95 + f * HT, 0, 0.12, 0xdadcd9]])),
    ['S', 17.9, 18.48, GT, GT + 8 * HT, 0, 0.3, SKIN], ['W', 0, 0.35, GT, GT + 8 * HT, 0, 0.2, SKIN], ...tFronts.map(([s, l]) => [s, 0, l, GT + 8 * HT, GT + 8 * HT + 0.25, 0, 0.2, 0xb9bbb8]),
    ...[0.05, 3.6, 9.7, 13.9, 17.6].map((u) => ['S', u, u + 0.8, -0.8, GT - 0.65, -0.7, 0.04, STAIN]), ...[0.1, 5.7, 11.4, 17].map((u) => ['W', u, u + 0.85, -0.8, GT - 0.65, -0.7, 0.04, STAIN]), ['C', 4.05, 4.92, -0.8, GT - 0.65, -0.6, 0.04, STAIN],
    ...coolers(9, 'S', range(5).map((k) => 0.6 + k * 3.6), GT + 0.2, HT, 8, 0.5), ...coolers(27, 'W', range(5).map((k) => 0.6 + k * 3.5), GT + 0.2, HT, 8, 0.5),
    ['C', 0.2, 4, 3.05, 3.85, -0.5, -0.38, 0x8c8172], ['S', 0.9, 3.55, 2.55, 3.88, -0.5, -0.38, 0x6f675c], ['S', 4.45, 9.65, 2.55, 3.88, -0.5, -0.38, 0x6f675c], ['S', 10.55, 13.85, 2.6, 3.88, -0.5, -0.38, 0x1b1c1f],
  ],
  floors: under.ceilings(['S', 'C', 'D', 'W']),
  rails: [['S', 0, 18.48, GT + 8 * HT + 0.25, 1, 0.1, 'bars', 0x9b9d9b], ['W', 0, 18.09, GT + 8 * HT + 0.25, 1, 0.1, 'bars', 0x9b9d9b], ['C', 0, 4.96, GT + 8 * HT + 0.25, 1, 0.1, 'bars', 0x9b9d9b], ['D', 0, 2.53, GT + 8 * HT + 0.25, 1, 0.1, 'bars', 0x9b9d9b]],
  hedges: [['C', 0.8, 3.6, 0.3, 0.9], ['S', 1, 3.4, 0.3, 0.9], ['S', 4.6, 9.5, 0.3, 0.9]],
  cloths: [['S', 14.9, 17.5, 3.3, 1.7, 0.6, 0xd8ceb6]],
  street: [['clear', 'S', -0.8, 1.4, 2, 'tree'], ['clear', 'S', 9.2, 1.4, 2, 'tree'], ['clear', 'S', 18.8, 2.2, 2, 'tree'], ['clear', 'C', 6.4, 0.8, 2, 'tree'], ['clear', 'S', 0, 4.5, 3.5, 'stuff'], ['clear', 'S', -1.8, 3.8, 3]],
  boards: [
    ['D', 0.04, 2.5, GT - 0.66, GT - 0.06, 0.05, 'tsokos', 0.12], ['C', 0.05, 4.9, GT - 0.66, GT - 0.06, 0.05, 'brides', 0.12], ['W', 13.2, 18.05, GT - 0.66, GT - 0.06, 0.05, 'tsokos2', 0.12],
    ...tBays((s, u, w, l, k) => [s, u, u + w, GT + 0.35, GT + 2.7, 0.06, 'film', 0.05]).filter(([s, u]) => s !== 'S'), ['S', 14.5, 17.8, GT + 0.3, GT + 1.6, 0.1, 'yellowed', 0.05],
    ['C', 1.1, 3.1, 3.1, 3.8, -0.34, 'casba', 0.3], ['in3', 5.4, 10.6, 2.85, 3.8, 0.12, 'euro', 0.35], ['W', 5.72, 6.52, 0.3, 3.2, 0.06, 'copies', 0.1], ['W', 11.42, 12.22, 0.3, 3.2, 0.06, 'copies', 0.1], ['in3', 11.4, 14.4, 0, 2.8, 0.05, 'dull'], ['in3', 1, 4.8, 0, 2.8, 0.05, 'dull'], ['in0', 11, 14.6, 0, 2.8, 0.05, 'dull'], ['in0', 6.4, 10, 2.85, 3.6, 0.1, 'shopsign', 0.1], ['S', 13.92, 14.68, 1, 3.4, 0.06, 'menu', 0.1], ['S', 5.6, 8.5, 2.7, 3.75, -0.34, 'casba2'], ['S', 11.6, 12.9, 2.7, 3.7, -0.34, 'heart', 0.15],
    ['W', 17.02, 17.83, 0, 2.4, 0.05, 'post'], ['C', 4.07, 4.9, 0, 2.2, 0.05, 'post2'], ['S', 0.07, 0.83, 0, 2.2, 0.05, 'post'],
  ],
  pictures: fit('tsokos tsokos2 brides casba euro copies', {
    tsokos: plate(260, 62, '#d9d8d2', [['TSOKOS', 0.54, 'didot', 50, '#b8263a']]), tsokos2: plate(480, 60, '#d9d8d2', [['TSOKOS', 0.54, 'didot', 50, '#b8263a']]), brides: plate(480, 60, '#d9d8d2', [['ΝΥΦΙΚΑ - ΒΑΠΤΙΣΤΙΚΑ', 0.54, 'didot', 42, '#b8263a']]),
    film: [180, 120, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#c9ddd6'), f.addColorStop(1, '#9fbfb6'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(255,255,255,.2)'), g.beginPath(), g.moveTo(30, h), g.lineTo(80, 0), g.lineTo(110, 0), g.lineTo(60, h), g.fill(), says(g, 'Tsokos', w / 2, h * 0.55, w * 0.5, 'didot', 26, 'rgba(190,60,80,.55)'); }],
    yellowed: [320, 126, (g, w, h) => { ground(g, w, h, '#a99b45'); const r = dice(33); (g.fillStyle = '#4b4a35'); for (let x = 20; x < w - 30; x += 26) g.fillRect(x, 24, 18, 26 + 6 * r()); for (let x = 20; x < w - 20; x += 14) g.fillRect(x, 80, 9, 12); }],
    casba2: plate(210, 74, '#574f46', [['casba', 0.5, 'soft', 46, '#8f887d']]), heart: [110, 86, (g, w, h) => { ground(g, w, h, '#1b1c1f'); (g.strokeStyle = '#8d9094'), (g.lineWidth = 5), g.beginPath(), g.moveTo(55, 74), g.bezierCurveTo(5, 40, 25, 5, 55, 26), g.bezierCurveTo(85, 5, 105, 40, 55, 74), g.stroke(); }],
    casba: plate(210, 74, '#8c8172', [['casba', 0.5, 'soft', 46, '#7fd3dc']]),
    euro: [500, 96, (g, w, h) => { ground(g, w, h, '#1e2126'), says(g, 'EURO MOBILE', w * 0.5, h * 0.33, w * 0.86, 'plain', 46, '#d9dde0'), (g.fillStyle = '#2a63ad'), g.fillRect(0, h * 0.62, w, h * 0.38), says(g, 'ΦΩΤΟΤΥΠΙΚΟ ΚΕΝΤΡΟ', w * 0.5, h * 0.82, w * 0.8, 'plain', 28, '#eef2f4'); }],
    copies: [80, 290, (g, w, h) => { ground(g, w, h, '#1f5fae'); ['ΕΚΤΥΠΩΣΕΙΣ', 'SCAN & PRINT', 'ΣΦΡΑΓΙΔΕΣ', 'EXPRESS', 'ΣΤΑΜΠΕΣ', 'T-SHIRT'].forEach((t, k) => { (g.fillStyle = k % 2 ? '#e8ecee' : '#e9d23c'), g.fillRect(4, 10 + k * 47, w - 8, 36), says(g, t, w / 2, 29 + k * 47, w - 14, 'plain', 14, '#1b2f5c'); }); }],
    menu: [80, 240, (g, w, h) => { ground(g, w, h, '#e4e1d8'); const r = dice(18); for (let y = 12; y < h; y += 26) (g.fillStyle = ['#b06a3a', '#7d8a4a', '#a8432f'][Math.floor(3 * r())]), g.fillRect(8, y, 24, 16), (g.fillStyle = '#6a675f'), g.fillRect(38, y + 3, 34 * r() + 6, 3), g.fillRect(38, y + 10, 24, 2); }],
    shopsign: [300, 62, (g, w, h) => { ground(g, w, h, '#2b2d30'); (g.fillStyle = '#c9c6bb'); for (let x = 30; x < w - 30; x += 24) g.fillRect(x, 18, 15, 26); }],
    dull: shut(260, 220, (g) => { tag(g, 30, 70, 190, 60, 29, '#a9a9a4', 4); }, '#4c4a46', '#393734'),
    post: [80, 230, (g, w, h) => { ground(g, w, h, '#565a5e'), tag(g, 10, 50, 56, 40, 23, '#26262a', 4), tag(g, 14, 130, 50, 50, 54, '#c6c7c5', 3), (g.fillStyle = 'rgba(30,30,30,.25)'), g.fillRect(0, h * 0.8, w, h * 0.2); }], post2: [80, 230, (g, w, h) => { ground(g, w, h, '#565a5e'), tag(g, 8, 80, 62, 34, 97, '#2f7f86', 4), tag(g, 14, 150, 50, 50, 14, '#26262a', 3); }],
  }),
  glows: [['C', 2.4, -1, 3.4, 2.4, 1.9, 1.2], ['W', 8, -1.4, 3.4, 1.8, 2, 2.2], ['S', 3.2, -1.4, 3.4, 2.3, 1.9, 1.3]],
};

const OLD = 0xddd3bb, OCHRE = 0xb09a70, BLUEWALL = 0xa9b2b3, BLUESTRIP = 0x86969c, GH = 5.3, HH = 3.3, HN = [2.9, 6.6, 10.1, 13.7, 17.3], HW = [2.6, 5.6, 8.6, 11.6], HB2 = [14.7, 17.2];
const hN = 21.42, hW = 18.82, wing = (f) => [...HN.map((u) => f('N', u, OCHRE)), ...HW.map((u) => f('W', u, OCHRE)), ...HB2.map((u) => f('W', u, BLUESTRIP))].flat();
const clinic = {
  name: 'tsaldari-sokratous clinic', at: AT, seed: 11337, levels: 5, gf: GH, fh: HH, back: 0, first: 9, paint: OLD, worn: 0.15,
  ring: [[-2.4, 30.8, 1], [1.17, 12.32, 1], [6.25, 6.48, 1], [24.7, -4.4, 2], [41.2, 25.8, 2], [20.2, 36.1, 2], [12.4, 22.2, 2], [8.2, 24.1, 2], [6.4, 32.7, 2]],
  frames: { W: { wall: 0 }, C: { wall: 1 }, N: { wall: 2 }, ledIn: { wall: 1, from: [0.32, 2.3], to: [0.32, 0.9] }, ledOut: { wall: 1, from: [0.2, 0.9], to: [0.2, 2.3] } },
  street: [['clear', 'N', 2.7, 0.9, 2, 'tree'], ['lamp', 'N', 18, 3], ['cabinet', 'N', 16.4, 1.6], ['cabinet', 'N', 19.3, 1.6], ['cabinet', 'W', 1.9, 1.7], ['cabinet', 'W', 4, 1.7]],
  storeys: { 0: [[13.2, 'blind'], [hW, 'blind', { tint: BLUEWALL }]], 1: [[7.74, 'blind']], 2: [[hN, 'blind']] },
  plain: [['W', 0, 13.2, -0.8, GH, 0, OLD], ['W', 13.2, null, -0.8, GH, 0, BLUEWALL], ['C', 0, null, -0.8, GH, 0, OLD], ['N', 0, null, -0.8, GH, 0, OLD]],
  panes: [],
  boxes: [
    ...wing((s, u, col) => [[s, u - 0.78, u + 0.78, GH + 0.15, GH + 4 * HH - 0.35, 0, 0.05, col], ...range(3).map((f) => [s, u - 0.74, u + 0.74, GH + 0.6 + f * HH, GH + 0.72 + f * HH, 0, 0.18, 0xd8d3c6])]),
    ...[...HN.filter((u) => u !== 10.1).map((u) => ['N', u]), ...[2.6, 5.6, 8.6].map((u) => ['W', u])].flatMap(([s, u]) => [[s, u - 0.7, u + 0.7, 0.2, 4.75, 0, 0.05, OCHRE]]),
    ['N', 0, hN, GH - 0.12, GH + 0.05, 0, 0.1, 0xc5bba3], ['W', 0, hW, GH - 0.12, GH + 0.05, 0, 0.1, 0xc5bba3],
    ['N', 0, hN, GH + 4 * HH, GH + 4 * HH + 0.3, -1, 1.25, 0xb6ab92], ['W', 0, hW, GH + 4 * HH, GH + 4 * HH + 0.3, -1, 1.25, 0xb6ab92], ['C', -0.5, 8.2, GH + 4 * HH, GH + 4 * HH + 0.28, -2, 1.2, 0xb6ab92],
    ['N', 0, hN, -0.8, 0.35, 0, 0.1, 0xb9b2a3], ['W', 0, hW, -0.8, 0.35, 0, 0.1, 0xb9b2a3],
    // the marble round the blue door
    ['N', 8.95, 9.3, -0.7, 4.05, 0, 0.22, 0xc4baa4], ['N', 10.9, 11.25, -0.7, 4.05, 0, 0.22, 0xc4baa4], ['N', 8.95, 11.25, 3.75, 4.15, 0, 0.22, 0xc4baa4], ['N', 8.9, 11.3, -0.7, 0.2, 0, 0.5, 0xc4baa4],
    // the way in to the clinic: canopy, balconies and loggias one over the other
    ['C', -0.1, 7.84, 3.35, 3.85, 0, 1.5, 0xd2c9b4], ...[0.35, 2.55, 4.85, 7].map((u) => ['C', u, u + 0.38, -0.7, 3.4, 0, 0.14, 0xb59d7c]), ['C', 0.3, 7.44, GH - 0.35, GH + 0.08, 0, 1.25, 0xd2c9b4], ['C', 0.3, 7.44, GH + HH - 0.3, GH + HH + 0.08, 0, 1.05, 0xd2c9b4],
    ...[1, 3.7, 6.4].map((u) => ['C', u, u + 0.28, GH - 0.85, GH - 0.35, 0, 0.85, 0xd2c9b4]), ...[0.35, 2.6, 4.75, 7].map((u) => ['C', u, u + 0.42, GH + 0.1, GH + 3 * HH - 0.2, 0, 0.3, OLD]), ['C', 0.35, 7.42, GH + 2 * HH + 2.6, GH + 3 * HH + 0.2, 0, 0.3, OLD], ['C', 0.35, 7.42, GH + 2 * HH - 0.35, GH + 2 * HH + 0.15, 0, 0.3, OLD],
    ['C', 0.2, 0.32, 3.9, 4.45, 0.9, 2.3, 0x2a2b2d],
    ['W', 10.75, 12.55, -0.7, 3.6, 0, 0.06, OCHRE],
  ],
  rails: [['C', 0.3, 7.44, GH + 0.1, 0.95, 1.2, 'ornate', 0x3f6f86], ['C', 0.3, 7.44, GH + HH + 0.1, 0.95, 1, 'ornate', 0x3f6f86], ['C', 0.7, 7.1, GH + 2 * HH + 0.15, 0.9, 0.24, 'ornate', 0x3f6f86]],
  boards: [
    ...wing((s, u) => [...range(3).map((f) => [s, u - 0.62, u + 0.62, GH + 0.75 + f * HH, GH + 2.75 + f * HH, 0.09, ['tall', 'tallShut', 'tallHalf'][(Math.round(u * 2) + f * 2) % 3], (Math.round(u) + f) % 4 ? 0 : 0.12]), [s, u - 0.5, u + 0.5, GH + 3 * HH + 1.2, GH + 3 * HH + 2.1, 0.09, 'low']]),
    ...[...HN.filter((u) => u !== 10.1).map((u) => ['N', u]), ...[2.6, 5.6, 8.6].map((u) => ['W', u]), ['W', 14.7]].map(([s, u], k) => [s, u - 0.62, u + 0.62, 2.9, 4.6, 0.09, k % 2 ? 'tall' : 'tallHalf']),
    ...range(3).flatMap((f) => [1.75, 3.87, 6].map((u) => ['C', u - 0.82, u + 0.82, GH + 0.15 + f * HH, GH + 2.75 + f * HH, 0.05, 'loggia'])), ...[1.75, 3.87, 6].map((u) => ['C', u - 0.45, u + 0.45, GH + 3 * HH + 1.4, GH + 3 * HH + 2.1, 0.05, 'low']),
    ['N', 9.32, 10.88, 0.2, 3.74, 0.06, 'door', 0], ['W', 10.95, 12.35, 0, 3.3, 0.08, 'door', 0], ['C', 0.75, 2.53, 0, 3.32, 0.05, 'shutA'], ['C', 2.95, 4.83, 0, 3.32, 0.05, 'shutB'], ['C', 5.25, 6.98, 0, 3.32, 0.05, 'shutC'],
    ['C', 0.6, 7.2, 3.42, 3.82, 1.52, 'name', 0.15], ...[1.2, 3.2, 5.2].map((u) => ['C', u, u + 1.6, 3.9, 4.72, 0.05, 'arch']), ['C', 2.2, 5.6, 4.76, 4.93, 0.04, 'plaque'], ...['ledIn', 'ledOut'].map((f) => [f, 0.06, 1.34, 3.95, 4.4, 0.03, 'led', 0.7]),
    ...[...HN.filter((u) => u !== 10.1).map((u) => ['N', u]), ...[2.6, 5.6, 8.6].map((u) => ['W', u])].map(([s, u]) => [s, u - 0.62, u + 0.62, 0.9, 2.2, 0.12, 'grille']),
    ['N', 20.1, 20.7, 2.6, 2.95, 0.05, 'street'], ['W', 1, 1.6, 2.6, 2.95, 0.05, 'street2'],
    ['W', 16, 18.6, 0, 3.4, 0.06, 'arched'],
  ],
  pictures: fit('name street street2', {
    tall: glazed(100, 160, 2, { frame: '#eeeeea', blind: [0.25, 0.25], bar: 0.27 }), tallShut: glazed(100, 160, 2, { frame: '#eeeeea', blind: 1, cloth: '#d9d8d2' }), tallHalf: glazed(100, 160, 2, { frame: '#eeeeea', blind: [0.55, 0.55], cloth: '#e2e0d8' }), low: glazed(90, 80, 2, { frame: '#eeeeea' }),
    loggia: [130, 200, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#1d2b38'), f.addColorStop(1, '#3f5a6b'), (g.fillStyle = f), g.fillRect(0, 0, w, h); for (const x of [0.16, 0.51]) { (g.fillStyle = '#2b5f80'), g.fillRect(w * x, h * 0.2, w * 0.33, h * 0.8), (g.fillStyle = '#1d4660'); for (let y = h * 0.24; y < h * 0.95; y += 7) g.fillRect(w * (x + 0.04), y, w * 0.25, 2.5); } }],
    door: [150, 340, (g, w, h) => { ground(g, w, h, '#23586b'); for (const x of [0, w / 2]) { (g.strokeStyle = '#173f4e'), (g.lineWidth = 4), g.strokeRect(x + 8, 16, w / 2 - 16, h * 0.5), g.strokeRect(x + 8, h * 0.58, w / 2 - 16, h * 0.14), g.strokeRect(x + 8, h * 0.76, w / 2 - 16, h * 0.2); for (let y = 24; y < h * 0.48; y += 18) for (let k = 0; k < 3; k++) (g.fillStyle = '#b9c4c0'), g.fillRect(x + 14 + k * 17, y, 13, 13); } (g.fillStyle = '#122f3a'), g.fillRect(w / 2 - 2, 0, 4, h); }],
    shutA: shut(180, 330, (g, w, h) => { g.fillStyle = 'rgba(80,70,55,.18)'; for (const x of [30, 74, 130]) g.fillRect(x, 60, 14, h); }, '#b9b1a0', '#8f8877'), shutB: shut(190, 330, (g, w, h) => { tag(g, 20, 40, 150, 40, 32, '#26262a', 5), piece(g, w, h, 47, '#55524d', '#c9c9c4', 3, 0.34); }, '#77736b', '#5a5750'), shutC: shut(170, 330, (g, w, h) => piece(g, w, h, 68, '#5b5852', '#cfcfca', 2, 0.42), '#77736b', '#5a5750'),
    led: plate(150, 52, '#1c1012', [['12:30', 0.54, 'plain', 40, '#ff3b30']]),
    name: plate(560, 34, '#d2c9b4', [['Γ.Ν.Α.   ΠΟΛΥΚΛΙΝΙΚΗ', 0.56, 'plain', 32, '#5d5a55']]),
    arch: [120, 62, (g, w, h) => { ground(g, w, h, '#cdc3aa'), (g.fillStyle = '#2b2a28'), g.beginPath(), g.ellipse(w / 2, h, w * 0.46, h * 0.92, 0, Math.PI, 0), g.fill(), (g.strokeStyle = '#b3a78c'), (g.lineWidth = 4), g.stroke(); }],
    plaque: [260, 14, (g, w, h) => { ground(g, w, h, '#ddd8cb'), (g.fillStyle = '#6a655a'); for (let x = 10; x < w - 10; x += 9) g.fillRect(x, 5, 6, 4); }],
    grille: [100, 104, (g, w, h) => { ground(g, w, h, '#4a4d4c'), (g.fillStyle = '#b8b5a9'), g.fillRect(8, 4, 40, h), g.fillRect(56, 4, 38, h), (g.fillStyle = '#e4e2da'); for (let x = 2; x < w; x += 11) g.fillRect(x, 0, 3.5, h); g.fillRect(0, 14, w, 4), g.fillRect(0, h - 12, w, 4); }],
    street: plate(70, 40, '#26406e', [['ΠΑΝΑΓΗ', 0.3, 'plain', 13, '#fff'], ['ΤΣΑΛΔΑΡΗ', 0.7, 'plain', 13, '#fff']]), street2: plate(70, 40, '#2a5da8', [['ΟΔΟΣ', 0.3, 'plain', 13, '#fff'], ['ΣΩΚΡΑΤΟΥΣ', 0.7, 'plain', 13, '#fff']]),
    arched: [200, 260, (g, w, h) => { ground(g, w, h, '#92a9b4'), (g.fillStyle = '#c9c0ac'), g.beginPath(), g.ellipse(w / 2, h * 0.45, w * 0.42, h * 0.4, 0, Math.PI, 0), g.lineTo(w * 0.92, h), g.lineTo(w * 0.08, h), g.fill(), (g.fillStyle = '#3a3532'), g.beginPath(), g.ellipse(w / 2, h * 0.45, w * 0.3, h * 0.3, 0, Math.PI, 0), g.lineTo(w * 0.8, h), g.lineTo(w * 0.2, h), g.fill(); (g.strokeStyle = '#6b625a'), (g.lineWidth = 4); for (let x = w * 0.28; x < w * 0.8; x += 18) g.beginPath(), g.moveTo(x, h * 0.45), g.lineTo(x, h), g.stroke(); }],
  }),
};

const CHALK = 0xe8e9eb, GP = 4.6, HP = 3, PE = range(6).map((k) => 0.6 + k * 2.75), PN = range(4).map((k) => 3.9 + k * 2.85);
const pRing = [[-29.5, 26.6, 1], [-16.2, 18.9, 1], [-14.2, 22.3, 1], [-10.9, 23.2, 1], [-14.2, 42.6, 0], [-22.5, 40.9, 2], [-22.3, 39.6, 0]], piloti = arcade(pRing, [0, 1, 2, 3], 3.2, 'in', GP - 0.02, 0x8d8a85);
const tower = {
  name: 'tsaldari-sokratous tower', at: AT, seed: 14394, levels: 10, gf: GP, fh: HP, back: 0, first: 9, paint: CHALK, worn: 0.22, ring: pRing,
  frames: { N: { wall: 0 }, C: { wall: 1 }, D: { wall: 2 }, E: { wall: 3 }, ...piloti.frames },
  storeys: { 0: [[15.37, 'blind']], 1: [[3.94, 'blind']], 2: [[3.42, 'blind']], 3: [[19.68, 'blind']] },
  plain: ['in0', 'in1', 'in2', 'in3', 'inLeft', 'inRight'].map((f) => [f, 0, null, -0.4, GP, 0, 0x615e5a, 0.7]),
  panes: [
    ['in3', 1, 6, 0.1, 2.9, 0.05, BIG, OFFICE, 2], ['in0', 6, 11, 0.1, 2.9, 0.05, BIG, OFFICE, 2],
  ],
  boxes: [
    ...PE.map((u) => ['E', u - 0.5, u - 0.05, GP + 0.7, GP + 9 * HP, 0, 0.22, CHALK]), ['E', 16.45, 16.9, GP + 0.7, GP + 9 * HP, 0, 0.22, CHALK], ...PN.map((u) => ['N', u - 0.5, u - 0.05, GP + 0.7, GP + 9 * HP, 0, 0.22, CHALK]), ['N', 14.95, 15.37, GP + 0.7, GP + 9 * HP, 0, 0.22, CHALK],
    // dark strips under the windows, as deep holes
    ...range(9).flatMap((f) => [['E', 0.6, 16.4, GP + 0.5 + f * HP, GP + 0.92 + f * HP, 0, 0.05, 0x6a655f], ['N', 3.9, 14.9, GP + 0.5 + f * HP, GP + 0.92 + f * HP, 0, 0.05, 0x6a655f], ['E', 0.1, 16.9, GP + 0.12 + f * HP, GP + 0.42 + f * HP, 0, 0.16, 0xcfd0d2], ['N', 3.4, 15.37, GP + 0.12 + f * HP, GP + 0.42 + f * HP, 0, 0.16, 0xcfd0d2], ['C', 1.1, 3, GP + 0.86 + f * HP, GP + 0.98 + f * HP, 0, 0.14, 0xbdbec0]]),
    ...[0.1, 3.8, 7.5, 11.2, 14.9, 18.9].map((u) => ['E', u, u + 0.7, -0.8, GP, -0.7, -0.02, 0xc3c1bb]), ...[0.1, 4.9, 9.8, 14.6].map((u) => ['N', u, u + 0.7, -0.8, GP, -0.7, -0.02, 0xc3c1bb]), ['D', 0.05, 0.72, -0.8, GP, -0.66, -0.02, 0xc3c1bb],
    ...coolers(63, 'N', PN, GP + 0.4, HP, 9, 0.15),
  ],
  floors: piloti.ceilings(['N', 'C', 'D', 'E']),
  rails: [['E', 8, 18.8, -0.1, 0.95, 2.4, 'bars', 0x2f3f38]],
  boards: [
    ...range(9).flatMap((f) => [...PE.map((u) => ['E', u, u + 2.05, GP + 1 + f * HP, GP + 2.55 + f * HP, 0.06, (Math.round(u) * 5 + f * 3) % 4 ? 'gape' : 'gapeB']), ...PN.map((u) => ['N', u, u + 2.1, GP + 1 + f * HP, GP + 2.55 + f * HP, 0.06, (Math.round(u) * 5 + f * 3) % 4 ? 'gape' : 'gapeB']), ['C', 1.2, 2.9, GP + 1 + f * HP, GP + 2.5 + f * HP, 0.06, 'gape']]),
    ...[3.8, 11.2, 18.9].map((u) => ['E', u + 0.02, u + 0.68, 0, 2.4, 0.01, 'postA']), ...[7.5, 14.9].map((u) => ['E', u + 0.02, u + 0.68, 0, 2.4, 0.01, 'postB']), ['N', 0.12, 0.78, 0, 2.4, 0.01, 'postB'], ['N', 4.92, 5.58, 0, 2.4, 0.01, 'postA'], ['N', 9.82, 10.48, 0, 2.4, 0.01, 'postB'], ['D', 0.07, 0.7, 0, 2.4, 0.01, 'postA'],
    ['in3', 7.4, 11.6, 0, 3, 0.05, 'wallA'], ['in1', 0.3, 2.6, 0, 3, 0.05, 'wallB'], ['in3', 12.4, 16, 0, 3, 0.05, 'wallB'],
  ],
  pictures: fit('', {
    gape: glazed(150, 110, 3, { frame: '#d3d4d4', glass: '#20262b', blind: [0, 0.4, 0], cloth: '#6f6d69' }), gapeB: glazed(150, 110, 3, { frame: '#d3d4d4', glass: '#20262b', blind: [0.95, 0, 0.6], cloth: '#b5b4ae' }),
    postA: [70, 240, (g, w, h) => { ground(g, w, h, '#c3c1bb'), tag(g, 8, 20, 52, 40, 41, '#26262a', 3), tag(g, 8, 76, 54, 46, 26, '#8b3a35', 4), tag(g, 10, 140, 48, 44, 8, '#26262a', 3), tag(g, 8, 196, 54, 34, 73, '#3f5f7a', 4); }], postB: [70, 240, (g, w, h) => { ground(g, w, h, '#c3c1bb'), tag(g, 8, 50, 54, 50, 15, '#26262a', 5), tag(g, 10, 120, 46, 30, 91, '#5a5a5c', 3), tag(g, 8, 170, 52, 50, 36, '#26262a', 4); }],
    wallA: [380, 280, (g, w, h) => { ground(g, w, h, '#6d6963'), piece(g, w, h, 22, '#9fa3a3', '#1d1d20', 6, 0.25); }], wallB: shut(230, 280, (g, w, h) => { tag(g, 30, 50, 170, 60, 44, '#a5a5a0', 4), piece(g, w, h, 75, '#4a4845', '#b9b9b4', 3, 0.5); }, '#56534e', '#43413c'),
  }),
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_23': { 21963: round, 15480: tsokos, 11337: clinic, 14394: tower } };
