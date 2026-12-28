// Παναγή Τσαλδάρη with Πλατεία Ομονοίας: the Athens Tiare hotel round its corner, the offices over the arcade of no. 4 and the Brown Acropol across the street. Measured on panoramas
// (Mapillary 1194195648875906, 1252556753364013, 1400981155086080, 1442041190871581, 1533341101364180, 703742739230291, 848599651090545, 871260111947950, 4196311150586471, 2831805527165484); the exchange booth before the old hotel on 3199924520224238 and 189738183469683 (August 2022).
import { BIG, CAFE, CLOTHES, MARKET, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [-652, -917], BAND = 6, TURN = -51.4;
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
  const last = L.at(-1), frames = { [`${name}Right`]: { wall: L[0].w, from: [L[0].len - 0.15, -d], to: [L[0].len - 0.15, 0] }, [`${name}Left`]: { wall: last.w, from: [0.15, 0], to: [0.15, -d] } };
  L.forEach((l, k) => (frames[name + k] = { wall: l.w, from: on(l, P[k + 1]), to: on(l, P[k]) }));
  return { frames, ceilings: (front) => L.map((l, k) => [front[k], [[0, 0], [l.len, 0], on(l, P[k]), on(l, P[k + 1])], y, false, col]) };
}
const MARBLE = 0xe6e5e1, SLAB = 0xeeeeec, GLASS = 0x6aaedb, GT = 6.6, HT = 3, R = 6, OUT = 1.45, UNDER = 3.75, NAVY = '#1c2350';
const tRing = [[5.9, -33.7, 1], [2.26, -12.91, 1], [-0.78, -8.67, 1], [-12.1, -2.5, 0], [-25.1, -24, 2], [-22.1, -26, 2], [-19.5, -28.6, 2], [-18.6, -30.7, 2], [-17.7, -33.7, 0], [-13, -37.6, 0]], cafe = arcade(tRing, [0, 1, 2], 2.6, 'in', UNDER, 0xb9b7b1);
// a rail cannot be bent: round the corner it goes in four straight pieces
const bow = (r) => Object.fromEntries(range(4).map((k) => { const on = (a) => [r * Math.sin((a * Math.PI) / 180), -R + r * Math.cos((a * Math.PI) / 180)]; return [`bow${k}`, { wall: 0, from: on((TURN * (k + 1)) / 4), to: on((TURN * k) / 4) }]; }));
const rose = (g, x, y, s, a = '#8b9396', b = '#5fb3b0') => { for (let k = 0; k < 8; k++) (g.strokeStyle = k % 2 ? a : b), (g.lineWidth = s * 0.16), g.beginPath(), g.ellipse(x + Math.cos(k * 0.785) * s * 0.5, y + Math.sin(k * 0.785) * s * 0.5, s * 0.45, s * 0.2, k * 0.785, 0, 7), g.stroke(); };
const sky = (seed) => (g, w, h) => { const f = g.createLinearGradient(0, 0, w * 0.6, h), r = dice(seed); f.addColorStop(0, '#24445c'), f.addColorStop(0.5, '#3f7ba6'), f.addColorStop(1, '#2b5878'), (g.fillStyle = f), g.fillRect(0, 0, w, h); for (let k = 0; k < 5; k++) (g.fillStyle = `rgba(190,220,238,${0.08 + 0.16 * r()})`), g.beginPath(), g.ellipse(w * r(), h * r(), w * (0.1 + 0.2 * r()), h * (0.05 + 0.12 * r()), 0.3, 0, 7), g.fill(); (g.fillStyle = 'rgba(225,222,210,.35)'), g.fillRect(w * (0.05 + 0.5 * r()), 0, w * 0.13, h), (g.fillStyle = '#1b2f3d'); for (let k = 0; k <= 4; k++) g.fillRect((k * (w - 4)) / 4, 0, 4, h); };
const deck = range(8).map((f) => GT + f * HT), tDice = dice(41);
const tiare = {
  name: 'tsaldari-omonoias tiare', at: AT, seed: 15483, levels: 9, gf: GT, fh: HT, back: 0, first: 9, paint: MARBLE, worn: 0.08, ring: tRing,
  frames: { E: { wall: 0 }, S: { wall: 2 }, ...cafe.frames, ...bow(R + OUT - 0.05), booth: { wall: 2, from: [0, -0.6], to: [12.89, -0.6] }, west: { wall: 2, from: [8.3, 2.35], to: [8.3, 4.45] }, east: { wall: 2, from: [11.3, 4.45], to: [11.3, 2.35] } },
  storeys: { 0: [[21.11, 'blind']], 1: [[5.22, 'blind']], 2: [[12.89, 'blind']] },
  plain: [['E', 0, null, UNDER, GT, 0, MARBLE], ['S', 0, null, UNDER, GT, 0, MARBLE], ...['in0', 'in1', 'in2', 'inLeft', 'inRight'].map((f) => [f, 0, null, -0.4, UNDER + 0.04, 0, 0x4d4b47])],
  rounds: [
    ['E', 0, -R, R, UNDER, GT + 8 * HT, MARBLE, TURN, 0, null], ['E', 0, -R, R + 0.05, 4.35, 6, 0, TURN + 4, -4, BAND, 2, OFFICE, 0],
    ...deck.flatMap((y, f) => [['E', 0, -R, R + OUT, y - 0.3, y + 0.28, SLAB, TURN, 0], ['E', 0, -R, R + 0.05, y + 0.32, y + 2.6, 0, TURN, 0, BAND, 3, OFFICE, f + 1]]),
    ['E', 0, -R, R + OUT, GT + 8 * HT - 0.3, GT + 8 * HT + 0.25, SLAB, TURN, 0],
  ],
  panes: [
    ...deck.flatMap((y, f) => [['S', 3.5, 8.1, y + 0.32, y + 2.6, 0.03, BAND, OFFICE, 1, f + 1], ['S', 8.2, 12.85, y + 0.32, y + 2.6, 0.03, BAND, OFFICE, 1, f + 1], ['E', 0.05, 4.1, y + 0.32, y + 2.6, 0.03, BAND, OFFICE, 1, f + 1], ['E', 4.2, 8.2, y + 0.32, y + 2.6, 0.03, BAND, OFFICE, 1, f + 1], ['E', 8.3, 12.2, y + 0.32, y + 2.6, 0.03, BAND, OFFICE, 1, f + 1], ['E', 13.4, 16.4, y + 0.7, y + 2.45, 0.03, BAND, OFFICE, 1, f + 1], ['E', 17.2, 20.2, y + 0.7, y + 2.45, 0.03, BAND, OFFICE, 1, f + 1]]),
    ...[[0.8, 3.1], [4.1, 6.9], [7.9, 11.9]].map(([a, z]) => ['S', a, z, 4.35, 6, 0.03, BAND, OFFICE, 1, 0]), ...[[0.9, 3.9], [5, 8], [9, 12], [13, 16], [17, 20.2]].map(([a, z]) => ['E', a, z, 4.35, 6, 0.03, BAND, OFFICE, 1, 0]),
    ['in2', 0.8, 4.4, 0.1, 3.3, 0.05, BIG, CAFE, 1], ['in2', 4.8, 9, 0.1, 3.3, 0.05, BIG, CAFE, 1], ['in1', 0.4, 2.6, 0.1, 3.3, 0.05, BIG, CAFE, 1], ['in0', 1.5, 7, 0.1, 3.3, 0.05, BIG, CAFE, 2], ['in0', 7.6, 12.6, 0.1, 3.3, 0.05, BIG, OFFICE, 1], ['in0', 13.4, 19, 0.1, 3.3, 0.05, BIG, CAFE, 2],
  ],
  boxes: [
    ...[...deck, GT + 8 * HT].flatMap((y) => [['S', 3.3, 12.89, y - 0.3, y + 0.28, 0, OUT, SLAB], ['E', 0, 12.4, y - 0.3, y + 0.28, 0, OUT, SLAB], ['S', 0, 3.28, y - 0.1, y + 0.2, 0, 0.12, SLAB], ['E', 12.42, 21.11, y - 0.1, y + 0.2, 0, 0.12, SLAB]]), ['S', 3.24, 3.42, GT, GT + 8 * HT, 0, 0.3, SLAB], ['E', 12.32, 12.5, GT, GT + 8 * HT, 0, 0.3, SLAB],
    // marble pillars, white by the café and dark green by the door of the hotel
    ...[[0, 0.75], [3.15, 4], [6.95, 7.8], [12.05, 12.87]].map(([a, z]) => ['S', a, z, -0.8, UNDER, -0.75, 0.06, MARBLE]), ...[[0.02, 0.8], [3.95, 4.85]].map(([a, z]) => ['E', a, z, -0.8, UNDER, -0.75, 0.06, MARBLE]), ...[8.15, 12.15, 16.15, 20.3].map((u) => ['E', u, u + 0.8, -0.8, 6.05, -0.7, 0.14, 0x33443f]),
    // the money changer's booth on the pavement
    ['booth', 8.3, 11.3, -0.3, 2.75, 2.95, 5.05, 0xe4e3df], ['booth', 8.05, 11.55, 2.75, 2.95, 2.7, 5.3, 0xf0efec], ['booth', 8.6, 11, 2.95, 3.75, 3.4, 4.6, 0xe9e8e4],
  ],
  floors: cafe.ceilings(['E', 'E', 'S']).map((c, k) => (k === 1 ? ['bowed', ...c.slice(1)] : c)),
  rails: deck.flatMap((y) => [['S', 3.35, 12.89, y + 0.28, 0.85, OUT - 0.05, 'glass', GLASS], ['E', 0, 12.35, y + 0.28, 0.85, OUT - 0.05, 'glass', GLASS], ...range(4).map((k) => [`bow${k}`, 0, null, y + 0.28, 0.85, 0, 'glass', GLASS])]),
  cloths: [['S', 4.05, 6.9, 3.55, 1.05, 0.75, 0x2d8fd0, 0.08], ['E', 0.9, 3.88, 3.55, 1.05, 0.75, 0x2d8fd0, 0.08], ['booth', 8.05, 11.55, 2.72, 0.95, 0.45, 0x1c2350, 5.32], ['west', -0.2, 2.3, 2.72, 0.8, 0.45, 0x1c2350, 0.27], ['east', -0.2, 2.3, 2.72, 0.8, 0.45, 0x1c2350, 0.27]],
  hedges: [['S', 0.6, 3.2, 0.7, 1.1], ['S', 7.2, 7.8, 0.6, 0.9], ['E', 5.1, 8, 0.6, 0.6], ['E', 13.2, 16, 0.6, 0.6]],
  boards: [
    ...deck.map((y, f) => ['S', 0.3, 3, y + 0.7, y + 2.5, 0.04, f % 3 ? 'column' : 'columnB']),
    ...deck.flatMap((y) => [['S', 3.5, 8.1], ['S', 8.2, 12.85], ['E', 0.05, 4.1], ['E', 4.2, 8.2], ['E', 8.3, 12.2]].filter(() => tDice() < 0.62).map(([s, a, z], k) => [s, a, z, y + 0.32, y + 2.6, 0.06, k % 2 ? 'skyA' : 'skyB'])),
    ['E', 0.6, 9.1, GT + HT + 0.3, GT + HT + 1.25, OUT + 0.02, 'letters', 0.6],
    ['S', 4.9, 6, 2.86, 3.45, 0, 'mark', 0.05, 'cloth'], ['E', 1.85, 2.95, 2.86, 3.45, 0, 'mark', 0.05, 'cloth'],
    ['S', 3.25, 3.9, 1.1, 1.75, 0.09, 'ath', 0.15], ['S', 7.05, 7.7, 1.1, 1.75, 0.09, 'ath', 0.15], ['E', 4.07, 4.72, 1.1, 1.75, 0.09, 'ath', 0.15], ['S', 0.06, 0.7, 0.2, 1.6, 0.09, 'scrawl'], ['E', 0.08, 0.74, 0.2, 1.6, 0.09, 'scrawl2'],
    ['E', 9.05, 12.1, 3.78, 4.28, 0.06, 'entrance', 0.45],
    ['booth', 8.4, 11.2, 0, 1, 5.08, 'trust', 0.1], ['booth', 8.4, 11.2, 1.02, 2.2, 5.08, 'window', 0.5], ['booth', 8.65, 10.95, 3, 3.7, 4.63, 'western', 0.35], ['west', 0.05, 2.05, 0, 2.2, 0.03, 'trustTall', 0.1], ['east', 0.05, 2.05, 0, 2.2, 0.03, 'trustTall', 0.1],
    ['booth', 8.7, 10.9, 2.32, 2.68, 0, 'capital', 0.25, 'cloth'], ['west', 0.2, 1.9, 2.32, 2.68, 0, 'capital', 0.25, 'cloth'], ['east', 0.2, 1.9, 2.32, 2.68, 0, 'capital', 0.25, 'cloth'],
  ],
  pictures: fit('letters capital western trust trustTall entrance ath', {
    column: glazed(200, 130, 4, { frame: '#e4e6e6', glass: '#2d5570', bar: 0.7 }), columnB: glazed(200, 130, 4, { frame: '#e4e6e6', glass: '#2d5570', bar: 0.7, blind: [0.6, 0.6, 0, 0] }),
    skyA: [250, 130, sky(17)], skyB: [250, 130, sky(88)],
    letters: [640, 72, (g, w, h) => { ground(g, w, h, '#4f8db8'); g.shadowColor = '#1f5f8f', g.shadowBlur = 5; says(g, 'ATHENS TIARE', w * 0.41, h * 0.54, w * 0.78, 'plain', 66, '#f6f8f8'), says(g, 'HOTEL', w * 0.905, h * 0.66, w * 0.16, 'plain', 32, '#e8f1f4'); g.shadowBlur = 0; }],
    mark: [90, 60, (g, w, h) => { ground(g, w, h, '#2d8fd0'), rose(g, w / 2, h / 2, 20, '#b9cfd6', '#d8d2b8'); }],
    ath: [110, 110, (g, w, h) => { ground(g, w, h, '#e4e3df'), rose(g, w / 2, 30, 20), says(g, 'ATH', w / 2, 68, 60, 'didot', 28, '#5b6468'), says(g, 'ATHENS TIARE HOTEL', w / 2, 94, 98, 'plain', 11, '#5b6468'); }],
    entrance: plate(330, 54, '#e4e3df', [['ATHENS TIARE HOTEL', 0.54, 'didot', 30, '#4f5a60']]),
    scrawl: [70, 150, (g, w, h) => { ground(g, w, h, '#dddcd8'), tag(g, 8, 30, 52, 26, 44, '#2f8f96', 3), tag(g, 10, 90, 48, 30, 18, '#6b6d70', 2); }], scrawl2: [70, 150, (g, w, h) => { ground(g, w, h, '#dddcd8'), tag(g, 8, 60, 50, 24, 83, '#3a3b40', 2.5), tag(g, 8, 104, 46, 24, 57, '#2f8f96', 3); }],
    trust: [300, 108, (g, w, h) => { ground(g, w, h, NAVY), says(g, 'Trust Capital,', w * 0.5, h * 0.36, w * 0.8, 'plain', 34, '#f0962e'), says(g, 'the currency exchange expert!', w * 0.5, h * 0.7, w * 0.9, 'plain', 20, '#eef0f4'); }],
    trustTall: [210, 230, (g, w, h) => { ground(g, w, h, NAVY), says(g, 'Trust', w * 0.5, h * 0.28, w * 0.5, 'plain', 30, '#eef0f4'), says(g, 'Capital,', w * 0.5, h * 0.44, w * 0.8, 'plain', 40, '#f0962e'), says(g, 'the currency', w * 0.5, h * 0.6, w * 0.8, 'plain', 24, '#eef0f4'), says(g, 'exchange expert!', w * 0.5, h * 0.72, w * 0.86, 'plain', 24, '#eef0f4'); }],
    window: [260, 110, (g, w, h) => { ground(g, w, h, '#2a2f3a'), (g.fillStyle = '#c9ccc9'), g.fillRect(20, 14, w - 40, h - 30), (g.fillStyle = '#59616c'), g.fillRect(28, 22, w * 0.4, h - 48), g.fillRect(w * 0.54, 22, w * 0.36, h - 48), (g.fillStyle = '#e9c62e'), g.fillRect(40, h - 44, 50, 20), (g.fillStyle = '#d9dcd9'); for (let y = 30; y < h - 34; y += 9) g.fillRect(w * 0.58, y, w * 0.26, 3); }],
    capital: [290, 50, (g, w, h) => { ground(g, w, h, NAVY); (g.strokeStyle = '#eef0f4'), (g.lineWidth = 6), g.beginPath(), g.arc(32, h / 2, 14, 0.8, 5.5), g.stroke(), (g.strokeStyle = '#f0762e'), (g.lineWidth = 5), g.beginPath(), g.arc(35, h / 2, 6, 0.8, 5.5), g.stroke(); says(g, 'CAPITAL', w * 0.45, h * 0.54, w * 0.46, 'fat', 34, '#eef0f4'), says(g, 'EXCHANGE', w * 0.83, h * 0.58, w * 0.28, 'plain', 19, '#f0762e'); }],
    western: [290, 88, (g, w, h) => { ground(g, w, h, '#f0efec'), (g.fillStyle = '#e9c62e'), g.fillRect(8, 40, 270, 40), says(g, 'CAPITAL EXCHANGE', w / 2, 20, w * 0.8, 'plain', 24, NAVY), says(g, 'WesternUnion WU', w / 2, 61, w * 0.84, 'plain', 30, '#1b1b1d'); }],
  }),
  street: [['clear', 'E', -3.7, 5.8, 2, 'tree'], ...[7.3, 9.1, 10.9, 12.7].map((u) => ['bollard', 'S', u, 4.9])],
  glows: [['S', 5.4, 0.8, 3.2, 2.2, 1.9, 1.4], ['E', 2.4, 0.8, 3.2, 2.2, 1.9, 1.4], ['E', 10.5, 0.8, 3.6, 2.3, 2, 1.5], ['S', 9.8, 5.8, 2.6, 1.8, 1.8, 1.8]],
};
tiare.frames.bowed = { wall: 1 };

const PALE = 0xdbd9d3, FRAME = 0xe9e7e2, GO = 5.4, HO = 3.05, OB = range(4).map((k) => k * 3.68), oRing = [[-12.1, -2.5, 1], [-25, 4.6, 0], [-32.5, -7.8, 2], [-27.1, -11, 2], [-32.3, -19.7, 0], [-25.1, -24, 0]], stoa = arcade(oRing, [0], 4, 'in', GO - 1.1, 0xa8a59d);
const offices = {
  name: 'tsaldari-omonoias stoa', at: AT, seed: 15482, levels: 8, gf: GO, fh: HO, back: 0, first: 9, paint: PALE, worn: 0.35, ring: oRing,
  frames: { S: { wall: 0 }, ...stoa.frames }, storeys: { 0: [[14.72, 'blind']] },
  plain: [['S', 0, null, GO - 1.1, GO, 0, 0xc9c5bb], ...['in0', 'inLeft', 'inRight'].map((f) => [f, 0, null, -0.4, GO - 1.06, 0, 0x5b5751])],
  panes: [...range(7).flatMap((f) => OB.map((u, k) => ['S', u + 0.55, u + 3.15, GO + 0.8 + f * HO, GO + 2.4 + f * HO, 0.03, BAND, OFFICE, 1, f + 1])), ['in0', 0.3, 3.8, 0.1, 3, 0.05, BIG, CLOTHES, 1], ['in0', 4.1, 6.2, 0.1, 3, 0.05, BIG, CAFE, 1], ['in0', 6.5, 9.1, 0.1, 3, 0.05, BIG, SMALL, 1]],
  boxes: [
    ...OB.concat(14.44).map((u, k) => ['S', Math.max(0, u - 0.14), Math.min(14.72, u + 0.28), GO, GO + 7 * HO, 0, 0.28, FRAME]), ...range(8).map((f) => ['S', 0, 14.72, GO - 0.12 + f * HO, GO + 0.14 + f * HO, 0, 0.22, FRAME]), ['S', 0, 14.72, GO + 7 * HO, GO + 7 * HO + 0.55, 0, 0.4, 0xc4c0b6],
    // each window has its own raised frame, and a grey vent under it
    ...range(7).flatMap((f) => OB.flatMap((u) => { const y = GO + f * HO; return [['S', u + 0.42, u + 0.55, y + 0.68, y + 2.52, 0, 0.13, FRAME], ['S', u + 3.15, u + 3.28, y + 0.68, y + 2.52, 0, 0.13, FRAME], ['S', u + 0.42, u + 3.28, y + 2.4, y + 2.52, 0, 0.13, FRAME], ['S', u + 0.42, u + 3.28, y + 0.66, y + 0.8, 0, 0.16, FRAME], ['S', u + 1.45, u + 2.25, y + 0.32, y + 0.54, 0, 0.04, 0x8f8d87]]; })),
    ...coolers(77, 'S', OB.map((u) => u + 0.8), GO + 0.84, HO, 7, 0.45),
    ...[[0, 0.72], [8.9, 9.9], [14, 14.72]].map(([a, z]) => ['S', a, z, -0.8, GO - 1.05, -0.8, 0.05, 0xcbc4b4]),
  ],
  floors: stoa.ceilings(['S']), cloths: [['S', 0.8, 5.2, 4.3, 1.3, 0.5, 0xe5dfce, 0.06]],
  hedges: [['S', 1.2, 4, 0.9, 1.3], ['S', 5, 7.6, 0.8, 0.7]],
  boards: [
    ...range(7).flatMap((f) => OB.map((u, k) => ['S', u + 0.55, u + 3.15, GO + 0.8 + f * HO, GO + 2.4 + f * HO, 0.06, ['three', 'threeB', 'threeC'][(f * 2 + k) % 3]]).filter((_, k) => (f * 3 + k) % 5 > 0)),
    ['S', 9.1, 9.7, 3.35, 3.95, 0.09, 'four'], ['S', 9.02, 9.78, 0.1, 2.9, 0.09, 'orange', 0.05], ['S', 0.05, 0.68, 0.1, 2.9, 0.09, 'orange', 0.05], ['S', 14.05, 14.68, 0, 2.4, 0.09, 'grey'],
    ['in0', 0.3, 3.8, 3.05, 3.8, 0.12, 'hats', 0.2], ['in0', 4.1, 6.2, 3.05, 3.8, 0.14, 'greek', 0.7], ['in0', 6.5, 9.1, 3.05, 3.8, 0.12, 'mobile', 0.6], ['in0', 9.4, 10.6, 0, 3.6, 0.05, 'passage', 0.05], ['in0', 10.8, 13.2, 3.05, 3.8, 0.12, 'capital', 0.5], ['in0', 10.8, 13.2, 2.45, 3, 0.1, 'western', 0.5], ['in0', 10.8, 13.2, 0, 2.4, 0.05, 'booth', 0.35], ['in0', 13.4, 14.5, 0, 3.6, 0.05, 'shutter'],
    ['in0', 0.35, 1.9, 0.2, 2.2, 0.09, 'souvenirs', 0.2],
  ],
  pictures: fit('greek mobile capital western', {
    three: glazed(170, 105, 3, { frame: '#c9c9c4', blind: [0, 0.9, 0], cloth: '#bfc2c0' }), threeB: glazed(170, 105, 3, { frame: '#c9c9c4', blind: [0.9, 0.9, 0], cloth: '#d2d1c9' }), threeC: glazed(170, 105, 3, { frame: '#c9c9c4', blind: 0.2 }),
    four: plate(60, 60, '#cbc4b4', [['4', 0.54, 'plain', 50, '#2b2b2d']]),
    orange: [80, 280, (g, w, h) => { ground(g, w, h, '#cfc8b8'); const r = dice(5); for (const y of [6, 98, 190]) (g.fillStyle = ['#e2762a', '#d96420', '#e58a35'][y % 3]), g.fillRect(5, y, w - 10, 84), says(g, y === 98 ? 'TOURS' : 'SERVICE', w / 2, y + 18, w - 18, 'plain', 16, '#f6f0e2'), (g.fillStyle = 'rgba(40,25,15,.55)'), range(4).forEach((k) => g.fillRect(11, y + 34 + k * 11, 26 + 30 * r(), 4)); }],
    grey: [70, 240, (g, w, h) => { ground(g, w, h, '#c4bdad'), tag(g, 6, 60, 56, 30, 31, '#2b2b2f', 3), tag(g, 8, 140, 50, 36, 64, '#7a3a36', 3); }],
    hats: [330, 70, (g, w, h) => { ground(g, w, h, '#2b2620'), says(g, 'HATS', w * 0.25, h * 0.5, w * 0.36, 'plain', 36, '#e6d9b8'), says(g, 'SOUVENIRS', w * 0.68, h * 0.5, w * 0.52, 'plain', 34, '#e6d9b8'); }],
    greek: [230, 82, (g, w, h) => { ground(g, w, h, '#1f4f94'), says(g, 'GREEK', w / 2, h * 0.3, w * 0.7, 'plain', 34, '#f2f4f4'), says(g, 'SOUVLAKI', w / 2, h * 0.74, w * 0.86, 'plain', 34, '#f0c838'); }],
    mobile: [290, 84, (g, w, h) => { ground(g, w, h, '#e2762a'), says(g, 'GLOBAL MOBILE', w / 2, h * 0.36, w * 0.88, 'plain', 38, '#fff'), says(g, 'SERVICE - ΑΓΟΡΕΣ - ΠΩΛΗΣΕΙΣ', w / 2, h * 0.78, w * 0.88, 'plain', 18, '#2a1a10'); }],
    passage: [110, 330, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#8d8571'), f.addColorStop(1, '#2a2723'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#171614'), g.fillRect(24, 90, w - 48, h), (g.fillStyle = '#e9dfb9'), g.fillRect(34, 60, w - 68, 8); }],
    capital: [270, 84, (g, w, h) => { ground(g, w, h, NAVY), says(g, 'CAPITAL', w / 2, h * 0.36, w * 0.8, 'fat', 42, '#eef0f4'), says(g, 'EXCHANGE', w * 0.66, h * 0.78, w * 0.5, 'plain', 24, '#f0762e'); }], western: plate(270, 62, '#e9c62e', [['WesternUnion WU', 0.54, 'plain', 34, '#1b1b1d']]),
    booth: [250, 250, (g, w, h) => { ground(g, w, h, '#20263f'), (g.fillStyle = '#b9bcb4'), g.fillRect(16, 16, w - 32, h * 0.5), (g.fillStyle = '#6d747b'), g.fillRect(24, 24, w * 0.4, h * 0.42), g.fillRect(w * 0.54, 24, w * 0.36, h * 0.42), (g.fillStyle = '#e9c62e'), g.fillRect(16, h * 0.62, w - 32, h * 0.1); }],
    shutter: shut(140, 330, (g) => tag(g, 14, 170, 104, 50, 39, '#2b2b2f', 4), '#8a8985', '#6a6966'),
    souvenirs: [160, 200, (g, w, h) => { ground(g, w, h, '#2b2620'); const r = dice(9); for (let y = 12; y < h - 16; y += 27) for (let x = 8; x < w - 18; x += 22) (g.fillStyle = ['#d9c9a0', '#3f7fb0', '#a8443a', '#e6e2d6', '#6f5a3c', '#5a8a62'][Math.floor(6 * r())]), g.beginPath(), g.ellipse(x + 9, y + 9, 9, 5 + 5 * r(), 0, 0, 7), g.fill(); }],
  }),
  glows: [['S', 3, -1.2, 3.4, 2.3, 2, 1.4], ['S', 7.4, -1.2, 3.4, 2.3, 1.9, 1.3], ['S', 12, -1.2, 3.2, 1.9, 1.9, 1.9]],
};

const CREAM = 0xd9d4c6, EDGE = 0xefeee9, OLIVE = 0x45463a, GB = 4.6, HB = 3.05, L = 47.07, BAY = L / 11, TOP = GB + 9 * HB, DEEP = 1.4;
const cell = (f) => range(8).flatMap((k) => range(11).flatMap((j) => f(j * BAY, GB + (k + 1) * HB, (j + k) % 2, j, k)));
const brown = {
  name: 'tsaldari-omonoias brown', at: AT, seed: 7092, levels: 10, gf: GB, fh: HB, back: 0, first: 9, paint: CREAM, worn: 0.12,
  // the long front has a corner in its middle, where the wall goes straight on: signs have to be near one
  ring: [[-40.7, 30, 1], [-20.15, 18.5, 1], [0.4, 7, 0], [-1.2, 28.5, 2], [-8.2, 32.5, 2], [-2.2, 41.1, 2], [-2.9, 46.4, 2], [-9.3, 49.9, 2], [-16.3, 37.8, 2], [-23.2, 41.4, 2], [-17.5, 51.8, 2], [-19.3, 62.4, 0], [-23.1, 61.9, 2], [-26.3, 55.6, 2], [-25.3, 55.2, 2], [-28.5, 48.9, 2], [-29.7, 49.5, 2], [-33.7, 42.2, 2], [-31.1, 40.7, 2], [-33.9, 35.6, 2], [-36.7, 37, 1]],
  frames: { N0: { wall: 0 }, N1: { wall: 1 }, W: { wall: 20 }, N: { wall: 1, from: [0, 0], to: [L, 0] }, in: { wall: 1, from: [0, -2.4], to: [L, -2.4] }, inLeft: { wall: 1, from: [0.02, 0], to: [0.02, -2.4] }, inRight: { wall: 1, from: [L - 0.02, -2.4], to: [L - 0.02, 0] } },
  storeys: { 0: [[23.55, 'blind']], 1: [[23.55, 'blind']], 20: [[8.06, 'blind']] },
  plain: [['N', 0, null, GB - 0.45, GB, 0, EDGE], ['W', 0, null, -0.8, GB, 0, EDGE], ['in', 0, 4.2, -0.4, GB - 0.4, 0, CREAM], ['in', 4.2, null, -0.4, GB - 0.4, 0, 0x4a4742], ['inLeft', 0, null, -0.4, GB - 0.4, 0, CREAM], ['inRight', 0, null, -0.4, GB - 0.4, 0, CREAM]],
  panes: [
    ...cell((u, y, odd, j, k) => [['N', u + 0.75, u + 3.75, y + 0.12, y + 2.55, 0.03, BIG, OFFICE, 1, k + 2]]),
    ...range(11).map((j) => ['N', j * BAY + 0.4, j * BAY + 3.9, GB + (j > 0 && j < 5 ? 1.5 : 0.5), GB + 2.65, 0.03, BAND, OFFICE, 1, 1]),
    ['in', 5, 10.8, 0.05, 3.4, 0.05, BIG, OFFICE, 2], ['in', 11.2, 17, 0.05, 3.4, 0.05, BIG, CAFE, 2], ['in', 17.4, 22.8, 0.05, 3.4, 0.05, BIG, OFFICE, 2], ['in', 23.4, 27.4, 0.05, 3, 0.05, BIG, 1, 1], ['in', 38.6, 45.8, 0.05, 3, 0.05, BIG, MARKET, 2],
  ],
  boxes: [
    ...range(9).map((k) => ['N', 0, L, GB + (k + 1) * HB - 0.2, GB + (k + 1) * HB + 0.1, 0, DEEP, EDGE]), ['N', 0, L, TOP - 0.2, TOP + 0.3, 0, DEEP + 0.1, EDGE], ['N', 0, L, GB - 0.2, GB + 0.12, 0, DEEP - 0.3, EDGE],
    ...range(12).map((j) => ['N', Math.max(0, j * BAY - 0.07), Math.min(L, j * BAY + 0.07), GB + HB + 0.1, TOP - 0.2, 0, DEEP - 0.04, EDGE]),
    // olive screens before every other room, moved by one from storey to storey
    ...cell((u, y, odd) => (odd ? [['N', u + 0.1, u + 0.22, y + 0.1, y + HB - 0.2, 0.9, DEEP - 0.05, EDGE], ['N', u + 0.22, u + 2.25, y + 0.1, y + HB - 0.2, DEEP - 0.16, DEEP - 0.06, OLIVE]] : [['N', u + 3.85, u + 4.12, y + 0.1, y + HB - 0.2, 0, 0.7, 0x3b3a36]])),
    ['N', 4.28, 21.4, GB + 0.12, GB + 1.4, 0.95, 1.14, EDGE], ...range(12).map((j) => ['N', Math.max(0.02, j * BAY - 0.2), Math.min(L, j * BAY + 0.2), -0.8, GB - 0.4, -0.42, -0.02, 0xcfc6b0]),
    ['in', 1.9, 2.5, 0.4, 3.4, 0, 0.05, 0x2c2b29],
    ['N', 25.9, 26.05, 3, 3.2, 0, 0.5, 0x2c2b29], ['N', 25.85, 26.1, 2.85, 3.95, 0.5, 1.5, 0xe5e8e4], ['N', 26.4, 28.6, 2.3, 2.75, 1, 2.4, 0x5a4a8c],
    ['N', 26.6, 28.4, -0.3, 2.3, 1.1, 2.4, 0x3a3c3c], ['N', 28.5, 29.1, -0.2, 1.3, 1.5, 2.1, 0xb3261f],
    ['H', 28.7, 31.3, -0.3, 2.5, 2.9, 5.1, 0x26302e], ['H', 27.8, 32.2, 2.3, 2.5, 5.95, 6.02, 0xb8202a], ['H', 28.7, 31.3, 3.45, 4.05, 3.9, 4.1, 0xb8202a],
  ],
  floors: [['N', [[0, 0], [L, 0], [L, -2.4], [0, -2.4]], GB - 0.42, false, 0x77736b]],
  rails: [...cell((u, y, odd) => [['N', odd ? u + 2.3 : u + 0.1, u + BAY - 0.1, y + 0.12, 0.9, DEEP - 0.08, 'glass', 0xb9cdc8]]), ['N', 21.5, L - 0.05, GB + 0.14, 0.95, 1.04, 'glass', 0xb9cdc8], ['N', 0.05, 4.2, GB + 0.14, 0.95, 1.04, 'glass', 0xb9cdc8], ['N', 19, 30.5, -0.1, 0.95, 11.8, 'bars', 0x3d3a36], ['N', 4.4, 8, -0.1, 0.95, 2.4, 'bars', 0x3d3a36]],
  boards: [
    ...range(9).map((k) => ['W', 2.6, 4.2, GB + 1 + k * HB, GB + 2.4 + k * HB, 0.04, 'side']),
    ...cell((u, y, odd, j, k) => (odd ? [['N', u + 0.24, u + 2.23, y + 0.12, y + HB - 0.22, DEEP - 0.03, 'screen']] : [])),
    ['N', 15.4, 19.1, GB + 0.15, GB + 1.38, 1.18, 'brown', 0.35],
    ['in', 28, 31.4, 0, 3.2, 0.05, 'sprayA'], ['in', 31.7, 35, 0, 3.2, 0.05, 'sprayB'], ['in', 35.3, 38.3, 0, 3.2, 0.05, 'sprayC'], ['in', 23.4, 27.4, 3.05, 3.75, 0.1, 'pharmacy', 0.5], ['in', 38.6, 45.8, 3.05, 3.75, 0.1, 'food', 0.4],
    ['crossL', 0, 1, 2.9, 3.9, 0.03, 'cross', 1.2], ['crossR', 0, 1, 2.9, 3.9, 0.03, 'cross', 1.2], ['N', 34.1, 34.45, 0, 2.3, 0.02, 'post'], ['N', 38.38, 38.73, 0, 2.3, 0.02, 'post'],
    ['H', 28.7, 31.3, 0, 2.2, 5.13, 'booth'], ['H', 28.75, 31.25, 3.47, 4.03, 4.13, 'exchange', 0.4], ['H', 28.6, 31.4, 2.75, 3.3, 0, 'tent', 0, 'cloth'],
  ],
  pictures: fit('brown pharmacy exchange', {
    booth: [180, 152, (g, w, h) => { ground(g, w, h, '#26302e'), (g.fillStyle = '#6f97b4'), g.fillRect(56, 14, 34, 58), g.fillRect(100, 14, 34, 58), tag(g, 6, 20, 44, 40, 14, '#c9cbc4', 3), tag(g, 20, 88, 130, 44, 37, '#b7a63a', 4), tag(g, 138, 30, 36, 40, 52, '#c9cbc4', 3); }],
    exchange: [270, 60, (g, w, h) => { ground(g, w, h, '#b8202a'), says(g, '€xchange', w * 0.26, h * 0.54, w * 0.42, 'plain', 34, '#fff'), says(g, 'ΑΝΤΑΛΛΑΚΤΗΡΙΟ', w * 0.74, h * 0.32, w * 0.46, 'plain', 18, '#fff'), says(g, 'ΣΥΝΑΛΛΑΓΜΑΤΟΣ', w * 0.74, h * 0.7, w * 0.46, 'plain', 18, '#fff'); }],
    tent: [250, 56, (g, w, h) => { ground(g, w, h, '#e9e6e0'), (g.strokeStyle = '#b8202a'), (g.lineWidth = 6), g.strokeRect(5, 5, w - 10, h - 10), says(g, 'MoneyGram', w / 2, h * 0.54, w * 0.7, 'plain', 28, '#55585c'); }],
    side: glazed(100, 90, 2, { blind: [0, 0.4] }), screen: [90, 120, (g, w, h) => { ground(g, w, h, '#4b4c3f'); for (let y = 3, k = 0; y < h; y += 7, k++) for (let x = k % 2 ? 6 : 2; x < w; x += 8) (g.fillStyle = (k * 3 + x) % 5 ? '#26271f' : '#77785f'), g.fillRect(x, y, 4, 4); }],
    brown: [520, 172, (g, w, h) => { ground(g, w, h, '#e9e7e1'), says(g, 'BROWN', w * 0.5, h * 0.4, w * 0.94, 'fat', 128, '#17171a'), says(g, 'ACROPOL', w * 0.6, h * 0.86, w * 0.5, 'plain', 34, '#17171a'); }],
    sprayA: shut(300, 280, (g, w, h) => { tag(g, 40, 24, 180, 44, 62, '#b9b9b3', 3), piece(g, w, h, 25, '#8f9a8d', '#1f2023', 4, 0.3); }, '#6a6761', '#4e4b46'), sprayB: shut(300, 280, (g, w, h) => { tag(g, 40, 50, 210, 60, 51, '#26262a', 4), tag(g, 60, 150, 170, 70, 93, '#d0cfc8', 5); }, '#77736b', '#57544e'), sprayC: shut(270, 280, (g, w, h) => piece(g, w, h, 47, '#b9b4c6', '#33304a', 4, 0.42), '#6a6761', '#4e4b46'),
    pharmacy: plate(330, 60, '#e4e7e2', [['ΦΑΡΜΑΚΕΙΟ', 0.54, 'plain', 42, '#1f7a4a']]), food: [420, 46, (g, w, h) => { ground(g, w, h, '#7a2a22'); (g.fillStyle = '#e6d9b8'); for (let x = 60; x < w - 60; x += 27) g.fillRect(x, 13, 17, 21); }],
    cross: [90, 90, (g, w, h) => { ground(g, w, h, '#14231b'), (g.strokeStyle = '#38d178'), (g.lineWidth = 6), g.strokeRect(32, 8, 26, 74), g.strokeRect(8, 32, 74, 26), (g.fillStyle = '#14231b'), g.fillRect(36, 28, 18, 34), g.fillRect(28, 36, 34, 18); }],
    post: [50, 230, (g, w, h) => { ground(g, w, h, '#cfc6b0'), tag(g, 5, 40, 38, 26, 22, '#26262a', 2.5), tag(g, 6, 110, 36, 34, 78, '#26262a', 3), tag(g, 5, 180, 38, 22, 36, '#7a3a36', 2.5); }],
  }),
  cloths: [['N', 26.4, 28.6, 2.75, 0.6, 0.4, 0x5a4a8c, 2.4], ['H', 27.8, 32.2, 3.55, 2, 1.05, 0xe9e6e0, 4], ['tentBack', 0, 4.4, 3.55, 2, 1.05, 0xe9e6e0, 0]],
  street: [['clear', 'N', 33.8, 12.4, 2, 'tree'], ['mulberry', 'N', 31.5, 12.4, 1], ['clear', 'H', 4, 8.4, 2, 'tree'], ['clear', 'H', 12.5, 8.2, 2, 'tree'], ['clear', 'H', 26.7, 5.7, 2, 'tree'], ...[[27, 7], [29, 6.5], [31.8, 5.9], [34, 5.2]].map(([u, o]) => ['bollard', 'H', u, o])],
  glows: [['N', 13, -0.6, 4, 2.2, 1.9, 1.4], ['N', 25.6, 0.6, 3, 1, 2.4, 1.5], ['N', 42, -0.6, 3.6, 2.2, 1.9, 1.3]],
};
// the old hotel next door is a building of the game's own, so what stands before it hangs on this house: its front, seen from here
Object.assign(brown.frames, { H: { wall: 1, from: [-26.9, -22.8], to: [0, 0] }, tentBack: { wall: 1, from: [-4.92, 1.07], to: [-8.28, -1.77] } });
brown.frames.crossL = { wall: 1, from: [26.12, 1.5], to: [26.12, 0.5] }, brown.frames.crossR = { wall: 1, from: [25.83, 0.5], to: [25.83, 1.5] };

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_23': { 15483: tiare, 15482: offices, 7092: brown } };
