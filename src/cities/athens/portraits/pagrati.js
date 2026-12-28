// Ευτυχίδου with Χρεμωνίδου in Παγκράτι, measured on panoramas of 2021 and 2022 (Mapillary 117757221020262, 508896394335296, 188844906842209, 577461103862365, 800234044248882, 377194214372383,
// 1435364703952210, 1141178523376318, 729925488354748, 733683597664585). See src/world/portrait.js for what the numbers are. The names of tradesmen on small plates are left out.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [1201, 872];
const row = (n, f) => Array.from({ length: n }, (_, k) => f(k));
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const oval = (g, col, x, y, a, b) => ((g.fillStyle = col), g.beginPath(), g.ellipse(x, y, a, b, 0, 0, 7), g.fill());
const shade = (g, w, h, a, b) => { const f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(0, 0, w, h); };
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
/** Pictures that nobody reads need fewer pixels than they were drawn for: k of them each way. */
const coarser = (p, k, ...names) => ({ ...p, pictures: Object.fromEntries(Object.entries(p.pictures).map(([n, [w, h, draw]]) => (names.includes(n) ? [n, [Math.round(w * k), Math.round(h * k), (g, W, H) => { g.save(), g.scale(W / w, H / h), draw(g, w, h), g.restore(); }]] : [n, [w, h, draw]]))) });

const windowsAt = (f, us, ys, high, wide = 2.6) => ys.flatMap((y) => us.map((u) => [f, u - wide / 2, u + wide / 2, y, y + high, 0.03, WINDOW, 0, 1, 1]));
/** A ribbon of office windows with the sky in them. */
const sky = (n, bar, a, b) => (g, w, h) => {
  const r = dice(n); ground(g, w, h, bar);
  for (let k = 0; k < n; k++) { const x = (w * k) / n, v = r(), f = g.createLinearGradient(x, 0, x + w / n, h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x + 2, 3, w / n - 4, h - 6), box(g, `rgba(${v < 0.5 ? '255,255,255' : '30,40,50'},${0.05 + 0.2 * r()})`, x + 2, 3, w / n - 4, h - 6); if (v > 0.7) box(g, 'rgba(235,235,228,.55)', x + 2, 3, w / n - 4, h * (0.3 + 0.5 * r())); }
};

// --- south-east: Kallinikos, under the long balcony that goes round the corner
const MAUVE = 0xb7a294, TAN = 0xb98f68, KG = 4.6, KF = 2.95, kf = (k) => KG + KF * (k - 1), IRON = 0xb9b7ae;
const KR = [[33.3, 14.1, 0], [31.7, 23.1, 2], [28.1, 22.8, 2], [27.7, 29.4, 0], [21.1, 33.7, 1], [8.9, 17.8, 1], [9.7, 11.2, 1]], KP = [['N', 6], ['W', 5], ['S', 4]], kn = turn(KR, 6, 5), ks = turn(KR, 5, 4), kl = [6, 5, 4].map((i) => wall(KR, i).len), IN = 2.4;
const banner = (g, w, h) => { ground(g, w, h, '#dcdad2'); box(g, '#c3c1b9', w * 0.5, 0, 2, h), says(g, 'KALLINIKOS', w * 0.5, h * 0.36, w * 0.6, 'plain', h * 0.24, '#23252a'), says(g, 'JENNY K.', w * 0.5, h * 0.68, w * 0.45, 'plain', h * 0.24, '#23252a'); };
const armani = (g, w, h) => { ground(g, w, h, '#d9cfae'), says(g, 'ΚΑΦΕΣ ΒΡΑΖΙΛΙΑΣ', w / 2, h * 0.16, w * 0.84, 'plain', h * 0.15, '#2b2a28'), says(g, 'ARMANI', w / 2 + 3, h * 0.51 + 3, w * 0.92, 'slab', h * 0.46, '#5a4a14'), says(g, 'ARMANI', w / 2, h * 0.51, w * 0.92, 'slab', h * 0.46, '#e0b31e'), says(g, 'ΤΟ ΚΑΛΥΤΕΡΟ ΧΑΡΜΑΝΙ', w / 2, h * 0.86, w * 0.9, 'plain', h * 0.15, '#2b2a28'); };
function coffee(g, w, h) { const r = dice(4); shade(g, w, h, '#332a22', '#17120e'); for (const y of [0.3, 0.5, 0.7, 0.9]) { box(g, '#8f8a80', 0, h * y, w, 3); for (let x = 5; x < w - 12; x += 15) box(g, ['#c9c6bf', '#8b2f26', '#5a4a3a', '#b98a2c', '#3f5a48'][Math.floor(5 * r())], x, h * y - 9 - 12 * r(), 10, 22), box(g, '#2a221c', x, h * y + 3, 10, 12); } box(g, '#8d8478', w * 0.62, 0, 6, h); }
function gems(g, w, h) { shade(g, w, h, '#4a3527', '#231711'), box(g, '#6d3f22', 0, 0, w * 0.3, h), box(g, '#2c1c14', w * 0.05, h * 0.1, w * 0.2, h * 0.85), box(g, '#a89478', w * 0.34, h * 0.74, w * 0.64, h * 0.26); const r = dice(8); for (let k = 0; k < 40; k++) oval(g, ['#f3e3ae', '#e9e9ef', '#d8b24a'][k % 3], w * (0.36 + 0.6 * r()), h * (0.6 + 0.2 * r()), 2.5, 2.5); }
const screen = (g, w, h) => { shade(g, w, h, '#d8d2c2', '#c4bdab'); for (let k = 1; k < 5; k++) box(g, 'rgba(90,84,70,.25)', (w * k) / 5, 0, 2, h); says(g, 'KALLINIKOS', w * 0.52, h * 0.8, w * 0.28, 'plain', h * 0.08, '#5a564c'); };
const kallinikos = joined({
  name: 'pagrati kallinikos', at: AT, seed: 14208, levels: 7, gf: KG, fh: KF, back: 1, first: 9, paint: MAUVE, sun: true, ring: KR,
  frames: { N: { wall: 6 }, W: { wall: 5 }, S: { wall: 4 }, ret: { wall: 6, from: [19.7, 0], to: [19.7, -IN] }, inN: { wall: 6, from: [19.7, -IN], to: [kl[0] - IN * kn, -IN] }, inW: { wall: 5, from: [IN * kn, -IN], to: [kl[1] - IN * ks, -IN] }, inS: { wall: 4, from: [IN * ks, -IN], to: [kl[2], -IN] } },
  storeys: { 6: [[0.5, 'blind'], [12.8, 'flats', { tint: 0xd8cbb0 }], [19.1, 'blind'], [23.78, 'flats']], 5: [[6.65, 'flats']], 4: [[5.2, 'blind'], [18.9, 'flats', { tint: 0xc9bca6 }], [20.04, 'blind']] },
  plain: [['N', 0, 4.1, -0.8, KG, 0, 0x8b8378], ['N', 4.1, 10, -0.8, KG, 0, 0x2b2726], ['N', 10, 13.4, -0.8, KG, 0, 0xcfc0a6], ['N', 13.4, 19.7, -0.8, KG, 0, TAN], ['ret', 0, null, -0.8, KG, 0, TAN], ['inN', 0, null, -0.8, KG, 0, 0x5b4c44], ['inW', 0, null, -0.8, KG, 0, 0x4b423d], ['inS', 0, null, -0.8, KG, 0, 0x5d5148],
    ['N', 19.7, null, 4.1, KG, 0, MAUVE], ['W', 0, null, 4.1, KG, 0, MAUVE], ['S', 0, null, 4.1, KG, 0, MAUVE]],
  panes: [...windowsAt('N', [14.5, 17.1], row(5, (k) => kf(k + 1)), KF), ...windowsAt('S', [3.6], row(5, (k) => kf(k + 1)), KF),
    ['inN', 0.4, 1.6, 0, 3, 0.04, SHOP, CLOTHES], ...[[4.3, 7], [7.6, 9.7], [13.7, 16.3], [17, 19.1]].map(([a, z]) => ['N', a, z, 0.1, 3.12, 0.04, BIG, CLOTHES, 1]), ['inW', 0.3, 3.2, 0.2, 3, 0.04, BIG, CLOTHES, 2], ...[1, 5.2, 9.2, 13].map((u) => ['inS', u, u + 3.2, 0.2, 3.1, 0.04, BIG, CLOTHES, 2])],
  boxes: [['N', 0, 0.75, -0.8, 4.4, 0, 0.12, 0xb8aea0], ['N', 7, 7.6, -0.8, 3.2, 0, 0.1, 0x8d8175], ['N', 9.75, 10.35, -0.8, 4.4, 0, 0.14, 0xd9cdb8], ['N', 13, 13.6, -0.8, 4.4, 0, 0.14, 0xd9cdb8], ['N', 16.35, 16.95, -0.8, 3.1, 0, 0.16, 0xd0c0aa], ['N', 19.1, 19.75, -0.8, 3.1, 0, 0.16, 0xd0c0aa],
    ['N', 22.95, 23.74, -0.8, 4.15, -0.6, 0.02, 0xa79486], ...[3.7, 7.5, 11.2, 14.7, 18].map((u) => ['S', u, u + 0.65, -0.8, 4.15, -0.6, 0.02, 0xa89d92]), ['S', 0.02, 0.7, -0.8, 4.15, -0.6, 0.02, 0xa89d92],
    ['N', 10.2, 10.7, 3.35, 4.05, 0.14, 0.5, 0xdedcd4], ['N', 13.8, 14.2, 7.9, 8.5, 0, 0.35, 0xdedcd4], ['N', 13.9, 14.6, 10.6, 11.2, 0, 0.35, 0xdedcd4]],
  floors: [['N', [[19.7, 0], [kl[0], 0], [kl[0] - IN * kn, -IN], [19.7, -IN]], 4.12, false, 0x9a8d80], ['W', [[0, 0], [kl[1], 0], [kl[1] - IN * ks, -IN], [IN * kn, -IN]], 4.12, false, 0x9a8d80], ['S', [[0, 0], [kl[2], 0], [kl[2], -IN], [IN * ks, -IN]], 4.12, false, 0x9a8d80]],
  cloths: [['N', 0.7, 6.3, kf(2) - 0.35, 1.7, 0.8, 0x3a9a7c], ['N', 6.5, 12.6, kf(2) - 0.35, 1.3, 0.35, 0x2c5f58], ['N', 0.7, 6.1, kf(4) - 0.35, 1.7, 0.8, 0x2a7263], ['N', 19.3, 24.6, kf(4) - 0.4, 1.7, 0.7, 0x2a7263], ['W', -0.9, 7.2, kf(4) - 0.4, 1.7, 0.7, 0x2d8a72], ['S', 6, 12.2, kf(4) - 0.35, 1.7, 0.8, 0x2f8f78], ['S', 12.5, 18.6, kf(4) - 0.35, 1.4, 0.4, 0x2a7263], ['S', 0.3, 3.6, 3.95, 0.9, 0.5, 0xcfc8b6]],
  boards: [
    ...along(KR, KP.slice(0, 2), 19.3, kl[1] + 0.6, 1.27).map(([f, a, z], k) => [f, a, z, kf(1) + 1.05, kf(2) - 0.22, 1.27, k ? 'long' : 'banner', 0.1]), ...along(KR, KP.slice(0, 2), 19.4, kl[1] + 0.5, 1.27).map(([f, a, z]) => [f, a, z, kf(5) + 0.95, kf(6) - 0.22, 1.27, 'green']),
    ['N', 0.8, 4.05, 2.3, 3.95, 0.14, 'armani', 0.35], ['N', 1.2, 3.9, 0, 2.3, 0.05, 'coffee', 0.45], ['N', 4.15, 9.75, 3.2, 4.4, 0.05, 'dark', 0.1], 
    ['N', 10.35, 13, 2.95, 4.35, 0.06, 'gold', 0.3], ['N', 10.4, 12.95, 0, 2.95, 0.05, 'gems', 0.5], ['N', 13.6, 19.7, 3.15, 4.55, 0.05, 'tan', 0.15],
    ['W', 0.15, 5.9, 1.55, 4.1, 0.06, 'screen'], ['N', 23, 23.7, 0.5, 2.6, 0.05, 'stuck'], ['S', 3.72, 4.32, 0.6, 2.5, 0.05, 'stuck'],
  ],
  pictures: { banner: [420, 170, banner], long: [600, 135, banner], green: [32, 64, (g, w, h) => { shade(g, w, h, '#3f9a86', '#2c7768'); }], armani: [325, 165, armani], coffee: [230, 196, coffee], dark: [480, 100, (g, w, h) => { ground(g, w, h, '#2b2726'), says(g, 'KALLINIKOS', w * 0.28, h * 0.5, w * 0.34, 'plain', h * 0.3, '#6d6864', 500), says(g, 'KALLINIKOS', w * 0.8, h * 0.5, w * 0.34, 'plain', h * 0.3, '#6d6864', 500); }],
    gold: [290, 150, (g, w, h) => { shade(g, w, h, '#ded0b4', '#c9b999'), says(g, 'Πουλής', w / 2 + 2, h * 0.42 + 2, w * 0.6, 'brush', h * 0.5, '#5f4a1c'), says(g, 'Πουλής', w / 2, h * 0.42, w * 0.6, 'brush', h * 0.5, '#a88338'), says(g, 'ΚΟΣΜΗΜΑΤΑ', w / 2, h * 0.75, w * 0.52, 'slab', h * 0.16, '#8a6a2c'); }], gems: [240, 276, gems],
    tan: [560, 128, (g, w, h) => { shade(g, w, h, '#c2976c', '#b08560'); for (const x of [0.25, 0.5, 0.75]) box(g, '#97704f', w * x, 0, 2, h); says(g, 'KALLINIKOS', w * 0.42, h * 0.5, w * 0.27, 'plain', h * 0.24, '#33241a'); }], screen: [460, 204, screen],
    stuck: [70, 200, (g, w, h) => { ground(g, w, h, '#a79486'); const r = dice(5); for (let k = 0; k < 9; k++) box(g, ['#e6e4dc', '#d8d05a', '#8fc46a', '#d9d7d0', '#3b3a3c'][k % 5], w * 0.6 * r(), h * 0.86 * r(), w * 0.4, h * 0.14); }] },
  glows: [['N', 2.5, 1.2, 2.8, 2.6, 2, 1.3], ['N', 11.7, 1.2, 2.8, 2.8, 2.1, 1.3], ['N', 16.5, 1.2, 3.4, 2.6, 2, 1.3]],
}, balcony(KR, KP, 0.35, 19.6, 1.25, [kf(1)], IRON, 0xc9c3b6), balcony(KR, KP.slice(0, 1), 0.7, 12.7, 1.25, row(4, (k) => kf(k + 2)), IRON, 0xc9c3b6), balcony(KR, KP.slice(0, 2), 19.2, kl[1] + 0.7, 1.25, row(4, (k) => kf(k + 2)), IRON, 0xc9c3b6), balcony(KR, KP.slice(2), 5.3, 18.8, 1.25, row(4, (k) => kf(k + 2)), IRON, 0xc9c3b6), balcony(KR, KP, 0.5, 19.6, 1.25, [kf(6)], IRON, 0xc9c3b6));

// --- south-west: the bank, bands of concrete round the corner
const STONE = 0xb9b0a3, BROWN = 0x4a2f28, AG = 5.5, AF = 2.95, af = (k) => AG + AF * k, AP = [['SE', 3], ['E', 2], ['C', 1], ['N', 0]];
const AR = [[-26.8, 6.5, 1], [-9.7, 8.7, 1], [-6.8, 11.6, 1], [-7.3, 15.5, 1], [-20.2, 26.1, 0], [-24.9, 19.1, 0], [-28.4, 19.4, 0]], al = [3, 2, 1, 0].map((i) => wall(AR, i).len);
const ribbon = [[AP.slice(0, 1), 0.3, 13.2], [AP.slice(2), 0.1, 16.7]];
function mark(g, x, y, r) { g.strokeStyle = g.fillStyle = '#fff', g.lineWidth = r * 0.16, g.beginPath(), g.arc(x, y, r, 0, 7), g.stroke(), (g.lineWidth = r * 0.28), g.beginPath(), g.moveTo(x - r * 0.6, y - r * 0.2), g.lineTo(x + r * 0.6, y - r * 0.2), g.moveTo(x + r * 0.05, y - r * 0.65), g.lineTo(x + r * 0.05, y + r * 0.35), g.lineTo(x + r * 0.5, y + r * 0.35), g.stroke(); }
const bank = (g, w, h) => { shade(g, w, h, '#c9cbcc', '#aeb1b4'), box(g, '#1f2f63', w * 0.17, 0, h * 1.15, h), mark(g, w * 0.17 + h * 0.57, h * 0.5, h * 0.37), says(g, 'ALPHA BANK', w * 0.57, h * 0.54, w * 0.54, 'plain', h * 0.72, '#24346b'); };
function tellers(g, w, h) {
  ground(g, w, h, '#3b2a26'); for (let k = 0; k < 2; k++) { const x = w * (0.08 + 0.55 * k); box(g, '#c9cccd', x, h * 0.05, w * 0.2, h * 0.95), box(g, '#1f2f63', x, h * 0.05, w * 0.2, h * 0.14), box(g, '#2d3440', x + w * 0.04, h * 0.36, w * 0.12, h * 0.17), box(g, '#5d8fc4', x + w * 0.05, h * 0.38, w * 0.08, h * 0.12), box(g, '#8b9094', x + w * 0.03, h * 0.58, w * 0.14, h * 0.07); mark(g, x + w * 0.1, h * 0.12, h * 0.045); }
  box(g, '#6d3a30', w * 0.32, h * 0.04, w * 0.28, h * 0.96), box(g, '#2a2f33', w * 0.335, h * 0.08, w * 0.12, h * 0.9), box(g, '#2a2f33', w * 0.465, h * 0.08, w * 0.12, h * 0.9), box(g, '#52312a', w * 0.86, 0, w * 0.14, h);
}
const alpha = {
  name: 'pagrati alpha', at: AT, seed: 13648, levels: 6, gf: AG, fh: AF, back: 0, first: 9, paint: STONE, ring: AR,
  frames: { N: { wall: 0 }, C: { wall: 1 }, E: { wall: 2 }, SE: { wall: 3 }, under: { wall: 1, from: [0.25, -0.5], to: [al[2] + 4.4 * 0.792, -4.4 * 0.611] }, side: { wall: 1, from: [0.25, 0], to: [0.25, -0.5] } },
  storeys: { 0: [[17.24, 'blind']], 1: [[4.1, 'blind']], 2: [[3.93, 'blind']], 3: [[al[0], 'blind']] },
  plain: [['N', 4.4, null, -0.8, AG, 0, STONE], ['under', 0, null, -0.8, AG, 0, STONE], ['E', 0, null, -0.8, AG, 0, STONE], ['SE', 0, null, -0.8, AG, 0, STONE]],
  panes: [
    ['N', 5.4, 12.8, 3.45, 5.2, 0.04, BIG, OFFICE, 4], ['under', 0.9, 7, 3.45, 5.3, 0.04, BIG, OFFICE, 4], ['N', 13.8, 16.8, 3.9, 5.2, 0.04, BIG, OFFICE, 3], ['N', 14, 15.7, 0, 2.6, 0.04, DOOR],
  ],
  boxes: [
    ['N', 4.4, 5.35, -0.8, 5.3, 0, 0.45, STONE], ['N', 12.85, 13.65, -0.8, 5.3, 0, 0.45, STONE], ['N', 16.85, 17.2, -0.8, 5.3, 0, 0.45, STONE], ['N', 5.35, 12.85, -0.8, 0.35, 0, 0.12, STONE], ['N', 13.7, 16.8, 2.7, 3.85, 0, 0.1, 0x6f5a48],
    ['N', 5.35, 12.85, 2.75, 3.4, 0, 0.35, 0xb9bcbe], ['under', 0.6, 7.6, 2.75, 3.4, 0, 0.3, 0xb9bcbe],
    ...row(4, (k) => ['N', 8.1, 12.2, af(k + 1) - 0.05, af(k + 1) + 1.22, 0.5, 1.75, 0xb0a79a]), ...row(5, (k) => ['N', 16.75, 17.24, af(k), af(k + 1), 0, 0.12, 0x9b9387]),
    // the grooves and the louvred doors at the side
    ...[1.6, 3.2, 4.4].map((y) => ['SE', 0.2, 9.7, y, y + 0.05, 0, 0.03, 0x7f776b]), ...[[9.9, 11.7], [13.4, 14.5]].flatMap(([a, z]) => [['SE', a - 0.1, z + 0.1, 4.55, 4.85, 0, 0.45, BROWN]]),
  ],
  sweeps: [...ribbon.flatMap(([parts, from, to]) => row(6, (k) => ({ path: path(parts, from, to), col: k ? STONE : 0xb0a79a, profile: [[0, af(k) - (k ? 0.05 : 0.35)], [0.6, af(k) - (k ? 0.05 : 0.35)], [0.6, af(k) + 1.22], [0, af(k) + 1.3]] })))],
  floors: [['C', [[0, 0], [al[2], 0], [al[2] + 4.4 * 0.792, -4.4 * 0.611], [0.25, -0.5]], 5.12, false, 0x9b9387]],
  boards: [...row(5, (k) => ribbon.flatMap(([parts, from, to]) => along(AR, parts, from, to, 0.04).map(([f, a, z]) => [f, a, z, af(k) + 1.25, af(k + 1) - 0.05, 0.04, z - a < 6 ? 'few' : 'many', 0.02]))).flat(),
    ['N', 5.4, 12.8, 2.77, 3.38, 0.37, 'bank', 0.5], ['under', 0.62, 7.58, 2.77, 3.38, 0.32, 'bank', 0.5], ['N', 5.4, 10.2, 0.36, 2.74, 0.06, 'shutter'], ['N', 10.2, 12.8, 0.36, 2.74, 0.06, 'advert', 0.4], ['under', 0.8, 7.2, 0, 2.74, 0.05, 'tellers', 0.35], ['SE', 9.9, 11.7, -0.3, 4.55, 0.05, 'louvre'], ['SE', 13.4, 14.5, -0.3, 4.55, 0.05, 'louvre']],
  pictures: { many: [420, 50, sky(13, '#4b3a34', '#c3d3e2', '#7f93a6')], few: [128, 50, sky(4, '#4b3a34', '#c3d3e2', '#7f93a6')], bank: [680, 60, bank], shutter: [240, 120, slats('#4b2a26', '#371d1a', 6)], louvre: [90, 240, slats('#4a332c', '#32211c', 5)], tellers: [480, 205, tellers],
    advert: [240, 220, (g, w, h) => { shade(g, w, h, '#8e9aa3', '#55606b'), oval(g, '#c9cfd3', w * 0.72, h * 0.42, w * 0.18, h * 0.24), oval(g, '#7c8790', w * 0.72, h * 0.42, w * 0.1, h * 0.13); for (let k = 0; k < 4; k++) box(g, '#dfe4e7', w * 0.08, h * (0.2 + 0.07 * k), w * (0.36 - 0.05 * k), 3); box(g, '#dfe2e4', 0, h * 0.88, w, h * 0.12), says(g, 'ALPHA BANK', w * 0.4, h * 0.945, w * 0.5, 'plain', h * 0.08, '#24346b'), box(g, '#3a2824', w * 0.48, 0, 5, h); }] },
  glows: [['N', 9, 1.2, 3.4, 2, 2, 1.8], ['under', 4, 1.4, 3.4, 2, 2.1, 2]],
};

// --- south: ΜΕΔ in the middle, the barber on the right, the watchmaker on the left
const DUST = 0xc4b1a2, MG = 4.4, MF = 2.9, mf = (k) => MG + MF * (k - 1), TEAL = 0x3f9c9a, WHITE = 0xe9ebe9;
const MR = [[-6.3, 43.3, 0], [-12.8, 34.1, 1], [-1, 25.7, 1], [0.6, 27.8, 1], [2.5, 26.4, 1], [7.6, 33.5, 0]];
function poster(g, w, h) {
  shade(g, w, h, '#a9d3cf', '#7fb5b2'), says(g, 'MED', w * 0.5, h * 0.09, w * 0.7, 'tech', h * 0.08, '#3a4a4a');
  const form = (x) => { g.beginPath(), g.moveTo(w * (0.36 + x), h), g.bezierCurveTo(w * (0.2 + x), h * 0.75, w * (0.44 + x), h * 0.6, w * (0.38 + x), h * 0.5), g.bezierCurveTo(w * (0.3 + x), h * 0.36, w * (0.36 + x), h * 0.3, w * (0.5 + x), h * 0.27), g.bezierCurveTo(w * (0.72 + x), h * 0.32, w * (0.72 + x), h * 0.4, w * (0.62 + x), h * 0.5), g.bezierCurveTo(w * (0.6 + x), h * 0.6, w * (0.86 + x), h * 0.75, w * (0.68 + x), h), g.fill(); };
  (g.fillStyle = '#6fa19e'), form(0.06), (g.fillStyle = '#a5765c'), form(0); g.save(), g.beginPath(), g.rect(0, h * 0.36, w, h * 0.1), g.rect(0, h * 0.66, w, h * 0.16), g.clip(), (g.fillStyle = '#1d1b1f'), form(0), g.restore();
}
const med = (at) => (g, w, h) => { shade(g, w, h, '#f1f2f1', '#dcdfde'); for (const x of at) says(g, 'MED', w * x + 2, h * 0.52 + 2, w * 0.4, 'tech', h * 0.56, '#a39a90'), says(g, 'MED', w * x, h * 0.52, w * 0.4, 'tech', h * 0.56, '#7d6a58'); };
function watches(g, w, h) { ground(g, w, h, '#dfe5e6'), says(g, 'WATCHMAKERS & JEWELLERS', w / 2, h * 0.15, w * 0.92, 'plain', h * 0.14, '#3a8fb0'), says(g, 'ΠΡΩΤΕΑ', w / 2, h * 0.38, w * 0.44, 'slab', h * 0.2, '#23333c'); g.strokeStyle = '#7a2f2a', g.lineWidth = 5, g.beginPath(), g.moveTo(w * 0.27, h * 0.48), g.lineTo(w * 0.5, h * 0.74), g.lineTo(w * 0.73, h * 0.48), g.stroke(), says(g, 'ART', w * 0.62, h * 0.74, w * 0.12, 'plain', h * 0.13, '#23333c'), says(g, 'ΩΡΟΛΟΓΟΠΟΙΟΣ', w * 0.5, h * 0.91, w * 0.5, 'plain', h * 0.1, '#23333c'); }
const grille = (g, w, h) => { shade(g, w, h, '#2b2a28', '#141312'); g.strokeStyle = '#5b5a56', g.lineWidth = 1.5; for (let x = -h; x < w; x += 11) g.beginPath(), g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h), g.stroke(); };
const middle = {
  name: 'pagrati med', at: AT, seed: 13814, levels: 6, gf: MG, fh: MF, back: 1, first: 9, paint: DUST, sun: true, ring: MR,
  frames: { NW: { wall: 1 }, L: { wall: 2 }, K: { wall: 3 }, E: { wall: 4 }, inE: { wall: 4, from: [0, -1.5], to: [8.7, -1.5] } },
  storeys: { 1: [[8.4, 'blind'], [14.46, 'flats', { tint: 0xd5c8b2 }]], 2: [[2.64, 'blind']], 3: [[2.36, 'blind']], 4: [[0.3, 'blind'], [7.7, 'flats', { tint: 0xe6d9b8 }], [8.74, 'blind']] },
  plain: [['NW', 0, 8.4, -0.8, MG, 0, 0x8b8078], ['NW', 8.4, 10.6, -0.8, MG, 0, 0x8b8279], ['NW', 10.6, null, -0.8, 2.9, 0, TEAL], ['NW', 10.6, null, 2.9, MG, 0, 0x9d948a], ['L', 0, null, -0.8, MG, 0, 0x8b8078], ['K', 0, null, -0.8, MG, 0, 0x8b8078], ['inE', 0, null, -0.8, MG, 0, 0xb9ada0], ['E', 0, null, 3.85, MG, 0, 0xcdbfae]],
  panes: [...windowsAt('NW', [2, 6.6], row(4, (k) => mf(k + 1)), MF), ...windowsAt('L', [1.3], row(4, (k) => mf(k + 1)), MF, 2.3), ...windowsAt('K', [1.2], row(4, (k) => mf(k + 1)), MF, 2.1), ['NW', 9.2, 10.4, 0, 2.7, 0.04, DOOR], ['NW', 1.1, 7.85, 0.25, 3, 0.04, BIG, CLOTHES, 2], ['K', 0.15, 2.2, 0.3, 2.9, 0.04, BIG, CLOTHES], ['inE', 0.8, 2.1, 0.3, 2.8, 0.03, SHOP, CLOTHES], ['inE', 6.2, 8.5, 0.3, 2.8, 0.03, BIG, CLOTHES], ['inE', 2.2, 4.3, 0, 2.6, 0.03, BIG, SMALL]],
  boxes: [
    // the white frame of the shop
    ['NW', -0.02, 8.2, 3, 3.95, 0, 0.35, WHITE], ['NW', 7.85, 8.2, -0.8, 3, 0, 0.35, WHITE], ['NW', 0, 0.12, -0.8, 3, 0, 0.35, WHITE], ['NW', 0.95, 1.1, -0.8, 3, 0, 0.3, WHITE], ['NW', 0.1, 8, -0.8, 0.25, 0, 0.33, WHITE], ['L', 0, 2.62, 3, 3.95, 0, 0.35, WHITE], ['L', 2.45, 2.62, -0.8, 3, 0, 0.35, WHITE], ['L', 0.8, 1, -0.8, 3, 0, 0.3, WHITE],
    ...[[0, 0.75], [4.15, 4.6], [8.05, 8.72]].map(([a, z]) => ['E', a, z, -0.8, 3.9, -0.5, 0.02, 0xcfcac0]), ['E', 0.75, 8.05, 3.5, 3.9, -0.4, 0, 0xbdb2a5],
    ['NW', 12.2, 13.6, 2.95, 3.55, 0.1, 0.9, TEAL], ['NW', 8.75, 9.35, 3.5, 4.1, 0, 0.35, 0xdedcd4], ['E', 0.8, 1.3, 8.9, 9.5, 0, 0.35, 0xdedcd4],
  ],
  floors: [['E', [[0, 0], [8.74, 0], [8.74, -1.5], [0, -1.5]], 3.87, false, 0xa89c8f]],
  cloths: [...[2, 3].flatMap((k) => [['NW', 8.7, 11.4, mf(k) - 0.3, 1.6, 0.9, 0xc18a50], ['NW', 11.5, 14.1, mf(k) - 0.3, 1.6, 0.9, 0xbb8250]]), ['NW', 8.7, 14.1, mf(4) - 0.3, 1.6, 0.8, 0xb98a5c], ['E', 3.6, 7.4, mf(3) - 0.3, 1.6, 0.9, 0xb79a7c], ['E', 0.6, 4, mf(4) - 0.3, 1.5, 0.8, 0xb79a7c], ['E', 4.1, 7.5, mf(4) - 0.3, 1.5, 0.8, 0xb08f70], ['E', 0.6, 7.5, mf(5) - 0.3, 1.5, 0.8, 0xae9274]],
  boards: [['NW', 0, 8.18, 3.02, 3.93, 0.37, 'long', 0.5], ['L', 0.02, 2.6, 3.02, 3.93, 0.37, 'short', 0.5], ['NW', 5, 6.2, 0.9, 1.3, 0.07, 'sale', 0.6], ['NW', 0.12, 0.95, 0.25, 3, 0.05, 'poster', 0.45], ['L', 1, 2.45, 0, 3, 0.05, 'door', 0.4], ['L', 0.02, 0.8, 0, 3, 0.05, 'grey'], ['K', 0.6, 1.5, 1.1, 1.45, 0.07, 'sale', 0.6],
    ['inE', 2.1, 4.4, 2.6, 3.45, 0.06, 'casa', 0.4], ['inE', 4.5, 5.9, 0, 2.7, 0.04, 'pale'], ['inE', 7.2, 8, 1.1, 1.42, 0.07, 'sale', 0.6],
    ['NW', 11, 11.9, 0, 2.7, 0.04, 'grille'], ['NW', 12, 14.1, 0, 2.2, 0.05, 'grille'], ['NW', 11.9, 14.2, 2.15, 2.95, 0.12, 'watches', 0.35], ['NW', 12.25, 13.55, 2.98, 3.52, 0.92, 'protea', 0.4], ['NW', 14.1, 14.44, 1.5, 2.2, 0.06, 'mend', 0.4]],
  pictures: { long: [560, 64, med([0.21])], short: [220, 78, med([0.62])], poster: [90, 260, poster], door: [130, 260, (g, w, h) => { shade(g, w, h, '#4d4a48', '#1c1a1a'), box(g, '#d9dcdb', w * 0.46, 0, 7, h), box(g, '#b5263c', w * 0.14, h * 0.45, w * 0.2, h * 0.08); }], grey: [40, 120, slats('#b9bbba', '#9a9c9b')], pale: [100, 190, slats('#d4d2ca', '#b9b7af')],
    sale: [100, 34, (g, w, h) => (ground(g, w, h, '#2a2322'), says(g, 'SALE', w / 2, h * 0.55, w * 0.9, 'plain', h * 0.9, '#e2262e'))],
    casa: [250, 92, (g, w, h) => { ground(g, w, h, '#161616'), says(g, 'BARBER', w / 2, h * 0.24, w * 0.4, 'plain', h * 0.2, '#c9c9c6'), says(g, 'CASA Blanca', w / 2, h * 0.54, w * 0.8, 'plain', h * 0.3, '#e9e9e6'), says(g, '2', w / 2, h * 0.84, w * 0.2, 'plain', h * 0.2, '#e9e9e6'); }],
    grille: [150, 200, grille], watches: [260, 96, watches], protea: [170, 70, (g, w, h) => { ground(g, w, h, '#eceeea'), says(g, 'ΠΡΩΤΕΑ', w / 2, h * 0.4, w * 0.86, 'fat', h * 0.46, '#2b9aa6'), says(g, 'JEWELLERS', w / 2, h * 0.8, w * 0.6, 'plain', h * 0.2, '#a5343a'); }], mend: plate(44, 90, '#d9cf3a', [['ΕΠΙΣΚΕΥΗ', 0.3, 'plain', 12, '#22221e'], ['ωρολογίων', 0.6, 'plain', 11, '#22221e']]) },
  glows: [['NW', 4.5, 1.3, 3.6, 2.8, 2.3, 1.8], ['E', 3.3, 0.6, 3, 2.8, 2, 1.2], ['E', 7.2, 0.8, 2.6, 2.4, 2, 1.6]],
};
const flatsOf = joined(middle, balcony(MR, [['NW', 1]], 8.6, 14.2, 1.2, row(4, (k) => mf(k + 1)), 0x8f9488, 0xb7ab9c, 'ornate'), balcony(MR, [['E', 4]], 0.45, 7.6, 1.2, row(4, (k) => mf(k + 1)), 0xb9b5a8, 0xc6baa8, 'ornate'));

// --- north-west: dried fruit and nuts since 1983
const ROUGH = 0xc4ad97, SIGN = 0xa8906f, NG = 4.6, NF = 2.95, nf = (k) => NG + NF * (k - 1), MARBLE = 0x33211c;
const NR = [[-15, -23, 2], [-11.3, -22.5, 2], [-9.9, -33.1, 2], [-4.8, -32.4, 2], [-4.2, -37, 0], [6.4, -35.7, 1], [3.1, -7.9, 1], [-16.6, -10.6, 2]], nl = [6, 5].map((i) => wall(NR, i).len);
function badge(g, x, y, r) { for (let k = 0; k < 24; k++) { const a = (k / 24) * 2 * Math.PI; oval(g, '#f2dc2e', x + r * 0.86 * Math.cos(a), y + r * 0.86 * Math.sin(a), r * 0.17, r * 0.17); } oval(g, '#f2dc2e', x, y, r * 0.84, r * 0.84), oval(g, '#4a4a48', x, y, r * 0.68, r * 0.68), says(g, 'Από το', x, y - r * 0.24, r * 1.1, 'soft', r * 0.34, '#fff'), says(g, '1983', x, y + r * 0.2, r * 1.1, 'soft', r * 0.44, '#fff'); }
const lit = (g, t, x, y, wide, face, size, col, edge) => { g.save(), (g.lineJoin = 'round'), says(g, t, x + 3, y + 3, wide, face, size, edge), says(g, t, x, y, wide, face, size, col), g.restore(); };
const makers = (g, x, y, w, h) => { lit(g, 'ΒΙΟΤΕΧΝΙΑ', x, y - h * 0.2, w, 'fat', h * 0.3, '#f4f3ee', '#6d5b45'), lit(g, 'ΞΗΡΩΝ ΚΑΡΠΩΝ', x, y + h * 0.18, w, 'fat', h * 0.3, '#f4f3ee', '#6d5b45'); };
function nutsSouth(g, w, h) { shade(g, w, h, '#ad9574', '#9a8263'), badge(g, h * 0.62, h * 0.5, h * 0.46), lit(g, 'Ξηροκαρπάδικο', w * 0.44, h * 0.5, w * 0.5, 'fat', h * 0.52, '#46d238', '#1f6a24'), makers(g, w * 0.85, h * 0.52, w * 0.27, h); }
function nutsEast(g, w, h) { shade(g, w, h, '#ad9574', '#9a8263'), lit(g, 'Ξηροκαρπάδικο', w * 0.17, h * 0.5, w * 0.29, 'fat', h * 0.62, '#46d238', '#1f6a24'), lit(g, 'ΒΙΟΤΕΧΝΙΑ ΞΗΡΩΝ ΚΑΡΠΩΝ', w * 0.52, h * 0.52, w * 0.34, 'fat', h * 0.36, '#f4f3ee', '#6d5b45'), lit(g, 'Π. Τάσκογλου', w * 0.79, h * 0.5, w * 0.17, 'brush', h * 0.62, '#f3e23a', '#5a4c1c'), badge(g, w * 0.935, h * 0.5, h * 0.47); }
function nuts(g, w, h) {
  const r = dice(19); shade(g, w, h, '#4a3a2c', '#1f1712'); for (const y of [0.24, 0.42]) { box(g, '#b99a6c', 0, h * y, w, 4); for (let x = 6; x < w - 14; x += 19) box(g, ['#b8452c', '#d9b05a', '#7a4a28', '#e6dcc2', '#6b7f3a'][Math.floor(5 * r())], x, h * y - 24, 14, 24); }
  box(g, '#cfc3a6', 0, h * 0.72, w, h * 0.28), box(g, 'rgba(210,225,220,.35)', 0, h * 0.5, w, h * 0.22); for (let k = 0; k * 34 < w; k++) { const x = 17 + 34 * k; oval(g, '#8a6a44', x, h * 0.68, 16, 9); for (let q = 0; q < 16; q++) oval(g, [['#c98f4a', '#d9b57a'], ['#7a4526', '#9a5f36'], ['#d8cc9c', '#b9a86a'], ['#a83a24', '#c4553a']][k % 4][q % 2], x + 24 * (r() - 0.5), h * 0.66 + 10 * (r() - 0.5), 3, 2.4); }
}
const led = (lines) => (g, w, h) => { ground(g, w, h, '#160a0a'); lines.forEach((t, k) => says(g, t, w / 2, (h * (k + 0.55)) / lines.length, w * 0.92, 'tech', (h / lines.length) * 0.74, '#ff2f24')); };
function gold(g, w, h) { ground(g, w, h, '#b9915c'), box(g, '#1f1b19', w * 0.08, 0, w * 0.4, h); const r = dice(3); for (const [x, y] of [[0.62, 0.3], [0.84, 0.3], [0.62, 0.58], [0.84, 0.58], [0.73, 0.84]]) oval(g, '#2a211a', w * x, h * y, w * 0.08, w * 0.08), oval(g, ['#e6c04a', '#d9d6cc'][Math.floor(2 * r())], w * x, h * y, w * 0.05, w * 0.05); }
const nutHouse = joined({
  name: 'pagrati nuts', at: AT, seed: 15324, levels: 6, gf: NG, fh: NF, back: 0, first: 9, paint: ROUGH, sun: true, ring: NR,
  frames: { S: { wall: 6 }, E: { wall: 5 } },
  storeys: { 6: [[4, 'blind'], [17.3, 'flats', { tint: 0xc7c1b6 }], [nl[0], 'blind']], 5: [[5.6, 'blind'], [26.4, 'flats', { tint: 0xd5c6b0 }], [nl[1], 'blind']] },
  plain: [['S', 0, 3.6, -0.8, NG, 0, 0x8f7d70], ['S', 3.6, 5.9, -0.8, NG, 0, 0x8a8480], ['S', 5.9, 12.6, -0.8, NG, 0, 0x7d5f42], ['S', 12.6, null, -0.8, NG, 0, MARBLE], ['E', 0, 14.2, -0.8, NG, 0, MARBLE], ['E', 14.2, 17.6, -0.8, NG, 0, 0xb79b80], ['E', 17.6, null, -0.8, NG, 0, 0xb9a893]],
  panes: [...windowsAt('S', [1.9, 18.7], row(5, (k) => nf(k + 1)), NF, 2.4), ...windowsAt('E', [3], row(5, (k) => nf(k + 1)), NF, 2.8), ['E', 15.1, 16.9, 0, 3.1, 0.04, DOOR], ['E', 18.1, 20.6, 0.1, 3.1, 0.04, BIG, CLOTHES, 2], ['E', 21.3, 23.5, 0.1, 3.1, 0.04, BIG, CLOTHES, 1], ['E', 24, 27.4, 0.1, 3.1, 0.04, BIG, CLOTHES, 2], ['S', 0.5, 3.4, 0.1, 2.9, 0.04, BIG, CAFE, 1], ['S', 3.75, 5.7, 0.1, 3.1, 0.04, BIG, CLOTHES, 1], ['S', 9.4, 12.4, 0.1, 3, 0.04, BIG, SMALL, 2]],
  boxes: [
    ['S', 0, 12.7, 3.85, 4.15, 0, 0.9, 0xd8d3c8], ['E', 14.6, 28, 3.6, 3.95, 0, 0.9, 0xd8cfc0], ['S', 3.45, 3.7, -0.8, 3.8, 0, 0.2, 0xb39d8a], ['S', 5.75, 6, -0.8, 3.8, 0, 0.2, 0xb39d8a], ['S', 9, 9.3, -0.8, 3.8, 0, 0.14, 0xc49a4c],
    ['S', 4.4, 10.6, nf(1) + 0.5, nf(1) + 1.75, 1.05, 1.12, 0xb9935c], ['S', 12.7, nl[0] + 0.8, 3.35, 4.5, 0, 0.8, SIGN], ['E', -0.8, 14.6, 3.35, 4.5, 0, 0.8, SIGN],
    ...row(5, (k) => ['S', 4.15, 4.75, nf(k + 1) + 1.9, nf(k + 1) + 2.4, 0, 0.35, 0xdedcd4]),
    // the frame on the roof and what grows there
    ['S', 0.2, 7.2, 21.1, 21.25, -2.4, 0.1, 0x6f6a62], ...[0.3, 3.6, 7].map((u) => ['S', u, u + 0.1, 19.3, 21.1, 0, 0.1, 0x6f6a62]), ...row(9, (k) => ['S', 9 + 1.1 * k, 9.5 + 1.1 * k, 19.3, 20.6 + 0.5 * ((k * 7) % 3), -0.7, -0.2, [0x4f6b3c, 0x5f7a45, 0x3f5a35][k % 3]]),
  ],
  cloths: [['S', 0.3, 3.4, 3.8, 1.5, 0.95, 0xd9c9ab], ['S', 9.2, 12.6, 3.8, 1.3, 0.7, 0xd6c8ae], ['S', 12.8, nl[0] + 0.6, 3.36, 1.7, 0.3, 0xecebe5], ['E', -0.6, 13, 3.36, 1.5, 0.3, 0xe6dfd0],
    ['S', 4.4, 10.5, nf(6) - 0.2, 1.6, 0.6, 0x4a4540], ['S', 10.7, 17, nf(6) - 0.2, 1.6, 0.6, 0x9a8a78], ['S', 4.4, 10.5, nf(5) - 0.3, 1.6, 1, 0x8f7a56], ['S', 10.7, 17, nf(5) - 0.3, 1.6, 1.1, 0x2a6b5b], ['S', 4.4, 10.5, nf(4) - 0.3, 1.6, 0.9, 0xd5d3ac], ['S', 10.7, 17, nf(4) - 0.3, 1.6, 1.3, 0xcfcf9f], ['S', 4.4, 17, nf(3) - 0.3, 0.5, 0.15, 0x2a6b5b],
    ['E', 6, 13, nf(4) - 0.3, 1.6, 1.1, 0xa9c2a8], ['E', 13.2, 26, nf(4) - 0.3, 1.6, 1.1, 0xa9c2a8], ['E', 6, 13, nf(3) - 0.3, 1, 0.3, 0x2a6b5b], ['E', 13.2, 26, nf(2) - 0.3, 1, 0.3, 0x3f8f78], ['E', 17, 26, nf(5) - 0.3, 1.6, 1, 0x2f7f6c]],
  boards: [['S', 12.72, nl[0] + 0.78, 3.37, 4.48, 0.82, 'south', 0.8], ['E', -0.78, 14.58, 3.37, 4.48, 0.82, 'east', 0.8], ['S', 13, 15.8, 0.1, 3.1, 0.05, 'nuts', 0.65], ['S', 16.4, 19.6, 0.1, 3.1, 0.05, 'nuts', 0.65], ['E', 0.4, 2.8, 0.1, 3.1, 0.05, 'nuts', 0.65], ['E', 3.4, 7, 0.1, 3.1, 0.05, 'nuts', 0.65], ['E', 7.6, 10.4, 0.1, 3.1, 0.05, 'nuts', 0.65],
    ['S', 4.2, 5.5, 2.5, 2.88, 0.07, 'celia', 0.4], ['S', 6.1, 9, 0, 2.5, 0.05, 'gold', 0.4], ['S', 6.1, 9, 2.5, 3.2, 0.1, 'red', 0.95], ['S', 7.7, 9, 1.9, 2.45, 0.1, 'less', 0.95], ['S', 6, 9.05, 3.22, 3.8, 0.1, 'pawn', 0.15], ['E', 21.4, 23.4, 3.12, 3.55, 0.12, 'led', 0.9], ['E', 24.6, 26.8, 2.2, 2.7, 0.06, 'vidali', 0.2]],
  pictures: { south: [700, 98, nutsSouth], east: [700, 51, nutsEast], nuts: [250, 235, nuts], celia: plate(150, 44, '#c9a9a4', [['Celia', 0.52, 'lady', 32, '#5a4a4a']]), gold: [240, 210, gold],
    red: [290, 70, led(['ΚΕΝΤΡΙΚΗ', 'ΑΓΟΡΑ ΧΡΥΣΟΥ'])], less: [130, 56, led(['ΑΓΟΡΑ', 'ΡΟΛΟΓΙΑ'])], pawn: plate(300, 58, '#cfc3ac', [['ΑΓΟΡΑ - ΕΝΕΧΥΡΟ - ΠΩΛΗΣΗ', 0.54, 'plain', 21, '#4a4034']]), led: [200, 44, led(['ΠΡΟΣΦΟΡΕΣ'])], vidali: [200, 46, (g, w, h) => { ground(g, w, h, '#b9b4a6'), says(g, 'VIDALI', w / 2, h * 0.54, w * 0.8, 'slab', h * 0.7, '#2c2b2a'); }] },
  glows: [['S', 16.4, 1.4, 4, 2.6, 2.4, 1.5], ['S', 7.6, 1.2, 2.6, 2.8, 1, 0.8], ['E', 5, 1.4, 4, 2.6, 2.3, 1.4]],
}, balcony(NR, [['S', 6]], 4.1, 17.2, 1.2, row(5, (k) => nf(k + 1)), 0xc4c5c2, 0xb9ad9f), balcony(NR, [['E', 5]], 5.7, 26.3, 1.2, row(5, (k) => nf(k + 1)), 0xd6d5cf, 0xc4b3a2));

// --- north-east: steel and glass, Bershka
const STEEL = 0xd3dbe2, FIN = 0x7a7577, BG = 5.2, BF = 2.95, PINK = 0xd3b7a5, MINT = '#a9d8cb', bays = [0.95, 4.8, 8.65, 12.5, 16.35], sides = [0.25, 4.6, 8.9], bf = (k) => BG + BF * k;
const BR = [[22.5, -17.2, 2], [21.6, -10.9, 2], [32.2, -9.6, 0], [31.5, -3.7, 1], [12.1, -6.7, 1], [13.6, -18.4, 0]];
function petals(g, w, h) { const r = dice(6); ground(g, w, h, '#ece8e6'); for (let k = 0; k < 170; k++) { const x = w * r(), y = h * r(), c = ['#b35ab0', '#e0739a', '#e9a24a', '#7f64b8', '#8fbf5a', '#f0d0dc', '#d9483f'][Math.floor(7 * r())]; for (let q = 0; q < 5; q++) oval(g, c, x + 6 * Math.cos(q * 1.26), y + 6 * Math.sin(q * 1.26), 5, 4); oval(g, '#f6e9a8', x, y, 3, 3); } }
const upright = (g, w, h) => { shade(g, w, h, '#b4dfd3', '#94c8bb'), g.save(), g.translate(w * 0.82, h * 0.6), g.rotate(-Math.PI / 2), says(g, 'Bershka', 0, 0, h * 0.62, 'plain', w * 0.17, '#2b3a38', 500), g.restore(); };
const steel = {
  name: 'pagrati bershka', at: AT, seed: 16244, levels: 5, gf: BG, fh: BF, back: 0, first: 9, paint: STEEL, ring: BR,
  frames: { S: { wall: 3 }, W: { wall: 4 } },
  storeys: { 3: [[16.7, 'blind'], [19.63, 'blind', { tint: PINK }]], 4: [[11.8, 'blind']] },
  plain: [['S', 0, 1, -0.8, BG, 0, 0xdedbd4], ['S', 1, 16.7, -0.8, BG, 0, 0x4a4a4c], ['S', 16.7, null, -0.8, BG, 0, PINK], ['W', 0, 4.6, -0.8, BG, 0, 0xd5d2ca], ['W', 4.6, 8.9, -0.8, BG, 0, 0x4a4a4c], ['W', 8.9, null, -0.8, BG, 0, 0xdedbd4]],
  panes: [
    ...bays.slice(0, 4).flatMap((u, k) => [['S', u + 0.42, u + 3.6, 3.55, 5.05, 0.04, BIG, k === 1 ? 0 : CLOTHES, 1], ...row(4, (f) => ['S', u + 0.36, u + 3.66, bf(f) + 1, bf(f) + 2.45, 0.04, BIG, CLOTHES, 1, 1]).slice(0, 1)]),
    ['S', bays[2] + 0.5, bays[2] + 3.5, 0, 2.9, 0.04, BIG, CLOTHES, 1], ['S', bays[3] + 0.42, bays[3] + 3.6, 0.1, 3, 0.04, BIG, CLOTHES, 1], ['W', 1.1, 2.7, 0, 2.8, 0.04, DOOR], ...row(4, (f) => ['S', 17, 19.5, bf(f), bf(f) + BF, 0.03, WINDOW, 0, 1, 1]),
  ],
  boxes: [
    ...bays.flatMap((u) => [['S', u, u + 0.12, 0, 17, 0, 0.32, FIN], ['S', u + 0.24, u + 0.36, 0, 17, 0, 0.32, FIN]]), ...sides.flatMap((u) => [['W', u, u + 0.12, 5.2, 17, 0, 0.32, FIN], ['W', u + 0.24, u + 0.36, 5.2, 17, 0, 0.32, FIN]]),
    ...row(4, (f) => [['S', 1, 16.6, bf(f) + 0.92, bf(f) + 1, 0.05, 0.36, FIN], ['W', 0.3, 9.1, bf(f) + 0.92, bf(f) + 1, 0.05, 0.36, FIN]]).flat(),
    // the joints between the sheets of steel
    ...row(4, (f) => [['S', 0, 16.7, bf(f) + 0.46, bf(f) + 0.49, 0, 0.015, 0x858c92], ['W', 0, 11.8, bf(f) + 0.46, bf(f) + 0.49, 0, 0.015, 0x858c92], ['W', 9.3, 11.8, bf(f) + 1.7, bf(f) + 1.73, 0, 0.015, 0x858c92]]).flat(),
    ...bays.slice(0, 4).map((u) => ['S', u + 0.4, u + 3.62, 3, 3.5, 0, 0.1, 0x2c2c2e]), ['S', 16.72, 19.6, 5, 5.3, 0, 0.5, 0xc4a896], ['S', 16.7, 17, 5.3, 17.4, 0, 0.35, 0xc9ab99],
    ['S', 3.4, 4.1, bf(2) + 0.35, bf(2) + 0.9, 0, 0.4, 0xdcdad2], ['W', 7.7, 8.5, bf(2) + 0.9, bf(2) + 1.55, 0.05, 0.5, 0xdcdad2], ['W', 4.7, 5.5, bf(2) + 0.9, bf(2) + 1.5, 0.05, 0.5, 0xdcdad2], ['W', 7.8, 8.6, bf(1) + 0.4, bf(1) + 0.9, 0.05, 0.5, 0xdcdad2],
  ],
  boards: [...row(3, (f) => [...bays.slice(0, 4).map((u) => ['S', u + 0.36, u + 3.66, bf(f + 1) + 1, bf(f + 1) + 2.45, 0.05, 'glass', 0.02]), ...sides.slice(0, 2).map((u) => ['W', u + 0.36, u + 4, bf(f + 1) + 1, bf(f + 1) + 2.45, 0.05, 'glass', 0.02])]).flat(),
    ['S', 1.37, 4.55, 0.05, 2.98, 0.06, 'petals', 0.35], ['S', 5.22, 8.4, 0.05, 2.98, 0.06, 'rack', 0.6], ['S', 2.1, 3.8, 3.03, 3.47, 0.12, 'name', 0.5], ['S', 9.8, 11.5, 3.03, 3.47, 0.12, 'name', 0.5], ['S', 1.4, 4, bf(1) + 0.25, bf(1) + 1.2, 0.4, 'physio', 0.1],
    ['W', 5, 8.86, 0.05, 2.95, 0.05, 'upright', 0.3], ['W', 5, 8.86, 3.5, 5.05, 0.05, 'above', 0.3], ['W', 4.98, 8.86, bf(0) + 1, bf(0) + 2.45, 0.05, 'mint', 0.2], ['W', 0.62, 4.55, bf(0) + 0.6, bf(0) + 2.4, 0.05, 'louvre'],
    ...[[3, 0], [5.4, 0], [10.9, 0], [12.9, 0], [5.4, 1], [10.9, 1], [12.9, 1], [5.4, 2], [10.9, 2], [12.9, 2]].map(([u, f]) => ['S', u, u + 1.1, bf(f) + 0.08, bf(f) + 0.42, 0.04, 'louvre'])],
  pictures: { glass: [140, 60, sky(3, '#5d5a5c', '#a9bdca', '#5f7380')], petals: [340, 310, petals], rack: [320, 296, (g, w, h) => { shade(g, w, h, '#dfe0de', '#b4b5b2'), box(g, '#8c8d8b', w * 0.3, h * 0.3, w * 0.45, 5); for (let k = 0; k < 9; k++) box(g, ['#3a3a40', '#c9c6c0', '#a86a72', '#efefec'][k % 4], w * (0.32 + 0.045 * k), h * 0.32, w * 0.035, h * (0.14 + 0.05 * (k % 3))); for (let k = 0; k < 6; k++) oval(g, '#fffbe6', w * (0.1 + 0.16 * k), h * 0.05, 7, 4); }], name: plate(190, 48, '#2c2c2e', [['Bershka', 0.52, 'plain', 34, '#e2553a']]),
    physio: [250, 92, (g, w, h) => { shade(g, w, h, '#5f9cc4', '#3f7ca8'), says(g, 'ΦΥΣΙΚΟΘΕΡΑΠΕΥΤΗΡΙΟ', w / 2, h * 0.24, w * 0.9, 'plain', h * 0.2, '#f1f4f4'), says(g, '"ΑΠΟΚΑΤΑΣΤΑΣΙΣ"', w / 2, h * 0.54, w * 0.8, 'plain', h * 0.22, '#f1f4f4'), oval(g, '#e9eef0', w * 0.12, h * 0.8, 8, 8); }],
    upright: [240, 180, upright], above: [240, 96, (g, w, h) => { shade(g, w, h, '#b4dfd3', '#94c8bb'), g.save(), g.translate(w * 0.84, h * 0.5), g.rotate(-Math.PI / 2), says(g, 'Bershka', 0, 0, h * 0.9, 'plain', w * 0.13, '#2b3a38', 500), g.restore(); }], mint: [16, 16, (g, w, h) => ground(g, w, h, MINT)], louvre: [80, 40, slats('#8f959a', '#3b3e42', 6)] },
  glows: [['S', 7, 1.4, 3.6, 2.6, 2.5, 2.3], ['S', 13, 1.4, 3.8, 2.4, 2.4, 2.3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '22_30': {
  14208: coarser(kallinikos, 0.62, 'banner', 'long', 'coffee', 'dark', 'gems', 'tan', 'screen'), 13648: coarser(alpha, 0.62, 'tellers', 'advert', 'shutter', 'louvre'), 13814: coarser(flatsOf, 0.66, 'poster', 'door', 'pale', 'grille', 'long'),
  15324: coarser(nutHouse, 0.7, 'nuts', 'gold'), 16244: coarser(steel, 0.66, 'petals', 'rack', 'above', 'upright'),
} };
