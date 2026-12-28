// Λεωφόρος Αλεξάνδρας with Μαυροματαίων, measured on panoramas of 2021 and 2022 (Mapillary 129114386562817, 194233549659144, 508024414528186, 1246488005758550, 1669662233382725, 181944410821796,
// 186087163742541, 2706821136128801, 475652807655117, 639762840862577) that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are.
import { DOOR, ground, plate, says } from './draw.js';

const AT = [-216, -1785];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const long = (ring, i) => { const a = ring[i], b = ring[(i + 1) % ring.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };

const sash = (frame, shut, bars = 1, slat = '#c9c5ba') => (g, w, h) => {
  ground(g, w, h, frame); const a = w * 0.07, b = h * 0.06, f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5a6a78'), f.addColorStop(0.5, '#29313a'), f.addColorStop(1, '#46535f');
  (g.fillStyle = f), g.fillRect(a, b, w - 2 * a, h - 2 * b), (g.fillStyle = frame); for (let k = 1; k <= bars; k++) g.fillRect(a + ((w - 2 * a) * k) / (bars + 1) - 2, b, 4, h - 2 * b);
  if (shut) { (g.fillStyle = slat), g.fillRect(a, b, w - 2 * a, (h - 2 * b) * shut), (g.fillStyle = 'rgba(50,46,40,.3)'); for (let y = b; y < b + (h - 2 * b) * shut; y += 5) g.fillRect(a, y, w - 2 * a, 1.5); }
};
/** A sprayed piece of fat letters that say nothing. */
function piece(g, x, y, wide, high, fill, line, seed) {
  const r = dice(seed), n = Math.max(3, Math.round(wide / high / 0.62)), d = wide / n, forms = [[[0.1, 1], [0.35, 0], [0.55, 0.55], [0.95, 0.05]], [[0.85, 0.1], [0.2, 0.05], [0.12, 0.95], [0.9, 0.9], [0.8, 0.5]], [[0.15, 0], [0.2, 1], [0.85, 0.6], [0.35, 0.42]], [[0.05, 0.12], [0.95, 0], [0.5, 0.1], [0.45, 1]], [[0.9, 0.05], [0.25, 0.3], [0.85, 0.68], [0.1, 1]]];
  const cut = Array.from({ length: n }, () => [forms[Math.floor(r() * 5)], 0.2 * r() - 0.1, 0.24 * r() - 0.05, 0.9 + 0.35 * r()]); g.lineJoin = g.lineCap = 'round';
  const all = (dx, dy) => cut.forEach(([f, a, s, m], k) => { g.beginPath(); f.forEach(([u, v], q) => g[q ? 'lineTo' : 'moveTo'](x + d * (k + 0.1 + (u * 0.8 + s * (1 - v)) * m) + dx, y + high * (0.12 + a + v * 0.74) + dy)); g.stroke(); });
  (g.strokeStyle = line), (g.lineWidth = high * 0.38), all(0, 0), (g.strokeStyle = fill), (g.lineWidth = high * 0.27), all(0, 0), (g.strokeStyle = line), (g.lineWidth = high * 0.03), all(high * 0.03, high * 0.02);
}
/** Thin tags. */
function tags(g, w, h, inks, seed, n, thick = 3) {
  const r = dice(seed); g.lineCap = g.lineJoin = 'round';
  for (let k = 0; k < n; k++) { let x = (w * (k + 0.2 * r())) / n, y = h * (0.35 + 0.35 * r()); g.strokeStyle = inks[k % inks.length], g.lineWidth = thick * (0.7 + 0.6 * r()), g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 6; q++) { const X = x + (w / n) * 0.2 * r(), Y = h * (0.2 + 0.6 * r()); g.quadraticCurveTo(x + 9, Y, X, (y + Y) / 2), (x = X), (y = Y); } g.stroke(); }
}
/** The pictures of a corner may only be so large together: what is no sign is drawn as before and kept smaller. */
const small = (q, pictures) => Object.fromEntries(Object.entries(pictures).map(([k, [w, h, draw]]) => [k, [Math.round(w * q), Math.round(h * q), (g) => (g.scale(q, q), draw(g, w, h))]]));
/** Rain and soot, darker towards the top and under the sills. */
const soot = (g, w, h, seed, much = 0.16) => { const r = dice(seed); for (let k = 0; k < w / 9; k++) (g.fillStyle = `rgba(60,48,36,${much * r()})`), g.fillRect(w * r(), h * 0.3 * r(), 3 + 12 * r(), h * (0.2 + 0.7 * r())); };

const shine = (g, w, h, a = '#5b6a74', b = '#2a3036') => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, a), f.addColorStop(0.55, b), f.addColorStop(1, '#46525a'), (g.fillStyle = f), g.fillRect(0, 0, w, h); };

/* The corner: the old house with the round end */
const CREAM = 0xe2dac2, TRIM = 0xcdc8b8, IRON = 0x25272a, GF = 4.5, FH = 3.7, Y = (k) => GF + FH * k, TOP = Y(2), R = 2.2;
const cornerRing = [[3.65, 11.66, 1], [16.1, 14.3, 0], [14.8, 20.6, 2], [12.6, 20.1, 2], [11.5, 25.2, 0], [-0.9, 22.6, 1], [1.05, 13.35, 1]], LN = long(cornerRing, 0), LW = long(cornerRing, 5), LC = long(cornerRing, 6);
const spot = (a, r) => [LN + r * Math.sin(a), -R + r * Math.cos(a)];
/** A flat piece before the round end, r from its middle, from one angle to another. */
const chord = (a, z, r) => ({ wall: 0, from: spot((a * Math.PI) / 180, r), to: spot((z * Math.PI) / 180, r) });
const facing = (deg, half, r) => { const t = (deg * Math.PI) / 180, [u, o] = spot(t, r); return { wall: 0, from: [u - half * Math.cos(t), o + half * Math.sin(t)], to: [u + half * Math.cos(t), o - half * Math.sin(t)] }; };
const ARCS = ['a0', 'a1', 'a2', 'a3'], RAILS = ['r0', 'r1', 'r2', 'r3'], around = [['N', 0], ['N'], ...ARCS.map((f) => [f]), ['W']];
const frenchDoor = (g, w, h) => {
  ground(g, w, h, '#e6e3d8'); (g.fillStyle = '#b9b5a8'), g.fillRect(w * 0.06, 0, 2, h), g.fillRect(w * 0.94, 0, 2, h); g.save(), g.beginPath(); for (const x of [0.13, 0.53]) g.rect(w * x, h * 0.04, w * 0.34, h * 0.14), [0.23, 0.38, 0.53].forEach((y) => g.rect(w * x, h * y, w * 0.34, h * 0.135)); g.clip(), shine(g, w, h, '#87908e', '#4b5351'), g.restore();
  (g.strokeStyle = '#bdb9ac'), (g.lineWidth = 2); for (const x of [0.13, 0.53]) g.strokeRect(w * x, h * 0.72, w * 0.34, h * 0.22); (g.fillStyle = '#aaa698'), g.fillRect(w * 0.495, h * 0.2, 2, h), g.fillRect(0, h * 0.195, w, 2);
};
/** Windows of the upper storeys in their plaster frames; shut: brown rollers, otherwise white sashes with dark glass. */
const framed = (shut, low) => (g, w, h) => {
  ground(g, w, h, '#cfc9b7'); (g.fillStyle = '#a59d88'), g.fillRect(0, 0, 2, h), g.fillRect(w - 2, 0, 2, h), g.fillRect(0, h * 0.045, w, 3); const x = w * 0.13, y = h * 0.09, a = w * 0.74, b = h * (low ? 0.72 : 0.91);
  if (shut) { (g.fillStyle = '#6d5148'), g.fillRect(x, y, a, b), (g.fillStyle = 'rgba(30,20,18,.4)'); for (let v = y; v < y + b; v += 5) g.fillRect(x, v, a, 1.5); }
  else { g.save(), g.beginPath(), g.rect(x, y, a, b), g.clip(), shine(g, w, h), g.restore(), (g.fillStyle = '#d6d5cc'), g.fillRect(x, y, a * 0.08, b), g.fillRect(x + a * 0.92, y, a * 0.08, b), g.fillRect(x + a * 0.45, y, a * 0.1, b), g.fillRect(x, y + b * 0.3, a, b * 0.035), g.fillRect(x, y, a, b * 0.035), g.fillRect(x, y + b * 0.65, a, 2); }
  if (low) { (g.fillStyle = '#cfc6af'), g.fillRect(0, h * 0.84, w, h * 0.16), (g.fillStyle = '#aaa089'); for (let v = w * 0.12; v < w * 0.88; v += 7) g.fillRect(v, h * 0.86, 2.5, h * 0.1); g.fillRect(0, h * 0.82, w, 3); }
};
/** The niche of the second storey: an arched window between columns. */
const niche = (g, w, h) => {
  ground(g, w, h, '#d3cab2'); (g.fillStyle = '#a89f8a'), g.beginPath(), g.moveTo(w * 0.24, h), g.lineTo(w * 0.24, h * 0.22), g.quadraticCurveTo(w * 0.5, h * 0.02, w * 0.76, h * 0.22), g.lineTo(w * 0.76, h), g.fill(), (g.fillStyle = '#7f776a'), g.fillRect(w * 0.24, h * 0.2, w * 0.06, h);
  g.save(), g.beginPath(), g.rect(w * 0.36, h * 0.17, w * 0.28, h), g.clip(), shine(g, w, h, '#7f949c', '#48555e'), g.restore(), (g.fillStyle = '#dfddd3'); for (const x of [0.35, 0.485, 0.625]) g.fillRect(w * x, h * 0.16, w * 0.03, h); g.fillRect(w * 0.35, h * 0.16, w * 0.3, 4), g.fillRect(w * 0.35, h * 0.42, w * 0.3, 4);
  for (const x of [0.03, 0.14, 0.79, 0.9]) { const f = g.createLinearGradient(w * x, 0, w * (x + 0.075), 0); f.addColorStop(0, '#efeadb'), f.addColorStop(1, '#a9a08b'), (g.fillStyle = f), g.fillRect(w * x, h * 0.13, w * 0.075, h * 0.87), (g.fillStyle = '#e8e2d0'), g.fillRect(w * x - 3, h * 0.09, w * 0.075 + 6, h * 0.05), g.fillRect(w * x - 3, h * 0.94, w * 0.075 + 6, h * 0.06); }
};
const roundDoor = (top) => (g, w, h) => {
  ground(g, w, h, '#cdc7b5'); (g.fillStyle = '#a59d88'), g.fillRect(w * 0.09, h * 0.1, 3, h), g.fillRect(w * 0.9, h * 0.1, 3, h);
  if (!top) { (g.fillStyle = '#c4baa2'), g.fillRect(0, h * 0.07, w, h * 0.05), (g.fillStyle = '#efe8d6'), g.beginPath(), g.ellipse(w / 2, h * 0.1, w * 0.12, h * 0.06, 0, 0, 7), g.fill(), (g.strokeStyle = '#a99f88'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.33, h * 0.1, w * 0.07, 0, 7), g.moveTo(w * 0.74, h * 0.1), g.arc(w * 0.67, h * 0.1, w * 0.07, 0, 7), g.stroke(), (g.fillStyle = '#6d5148'), g.fillRect(w * 0.15, h * 0.17, w * 0.7, h), (g.fillStyle = 'rgba(30,20,18,.4)'); for (let y = h * 0.17; y < h; y += 5) g.fillRect(w * 0.15, y, w * 0.7, 1.5); return; }
  g.save(), g.beginPath(), g.moveTo(w * 0.15, h), g.lineTo(w * 0.15, h * 0.26), g.quadraticCurveTo(w * 0.5, h * -0.02, w * 0.85, h * 0.26), g.lineTo(w * 0.85, h), g.clip(), shine(g, w, h, '#8fa6b4', '#5b6f7c'), (g.fillStyle = '#e3e1d8'); for (const x of [0.15, 0.37, 0.59, 0.81]) g.fillRect(w * x, 0, w * 0.045, h); g.fillRect(0, h * 0.3, w, 5), g.fillRect(0, h * 0.7, w, 4), g.restore();
};
const imeros = (g, w, h) => { ground(g, w, h, '#24221f'); (g.strokeStyle = '#8f7440'), (g.lineWidth = 2), g.strokeRect(4, 4, w - 8, h - 8), says(g, 'ΙΜΕΡΟΣ', w / 2, h * 0.54, w * 0.78, 'didot', h * 0.56, '#c9a45c'); };
const greenDoor = (g, w, h) => { ground(g, w, h, '#ded7c4'); (g.fillStyle = '#1d3530'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.1, h * 0.14), g.quadraticCurveTo(w * 0.5, h * 0.02, w * 0.9, h * 0.14), g.lineTo(w * 0.9, h), g.fill(), (g.fillStyle = '#6b6f69'), g.beginPath(), g.moveTo(w * 0.17, h * 0.24), g.lineTo(w * 0.17, h * 0.15), g.quadraticCurveTo(w * 0.5, h * 0.05, w * 0.83, h * 0.15), g.lineTo(w * 0.83, h * 0.24), g.fill(), (g.strokeStyle = '#3f5f57'), (g.lineWidth = 2); for (const x of [0.17, 0.53]) for (const [y, q] of [[0.32, 0.3], [0.66, 0.1], [0.8, 0.14]]) g.strokeRect(w * x, h * y, w * 0.3, h * q); (g.fillStyle = '#c9b069'); for (const x of [0.32, 0.68]) g.fillRect(w * x - 3, h * 0.72, 6, 6); };
const hole = (g, w, h) => { ground(g, w, h, '#a39a86'); const r = dice(9); for (let k = 0; k < 40; k++) (g.fillStyle = r() < 0.5 ? 'rgba(80,70,58,.4)' : 'rgba(225,218,200,.5)'), g.beginPath(), g.ellipse(w * r(), h * 0.3 * r(), 12 * r() + 3, 8 * r() + 2, r(), 0, 7), g.fill(); (g.fillStyle = '#8c8f55'), g.fillRect(w * 0.12, h * 0.3, w * 0.76, h * 0.7), piece(g, w * 0.12, h * 0.42, w * 0.76, h * 0.54, '#5fae8a', '#a02f2a', 27), (g.fillStyle = '#9b2a25'), g.fillRect(w * 0.12, h * 0.3, w * 0.76, h * 0.07); };
const slits = (g, w, h) => { ground(g, w, h, '#a9a08d'); for (const x of [0.05, 0.37, 0.69]) g.save(), g.beginPath(), g.rect(w * x, h * 0.06, w * 0.24, h * 0.88), g.clip(), shine(g, w, h, '#4b4f50', '#26282a'), g.restore(); soot(g, w, h, 5, 0.3); };
const scrawl = (inks, seed) => (g, w, h) => { ground(g, w, h, '#d3cab2'), tags(g, w, h, inks, seed, 3, 5); };
const oldCorner = {
  name: 'alexandras-mayromataion corner', at: AT, seed: 22613, levels: 3, gf: GF, fh: FH, back: 0, first: 9, paint: CREAM, worn: 0.3,
  ring: cornerRing, frames: { N: { wall: 0 }, W: { wall: 5 }, ...Object.fromEntries(ARCS.map((f, k) => [f, chord(k * 22.5, (k + 1) * 22.5, R)])), ...Object.fromEntries(RAILS.map((f, k) => [f, chord(k * 22.5, (k + 1) * 22.5, 3.15)])), C: facing(45, 1.4, R + 0.04) },
  storeys: { 0: [[LN, 'blind']], 5: [[LW, 'blind']], 6: [[LC, 'blind']] },
  plain: [['N', 0, null, -1, GF, 0, CREAM], ['W', 0, null, -1, GF, 0, CREAM]],
  panes: [],
  rounds: [['N', LN, -R, R, -1, TOP, CREAM, 0, 90, null, 6], ...[0, 1].map((k) => ['N', LN, -R, 3.2, Y(k) - 0.24, Y(k), TRIM, 2, 88])],
  boxes: [
    ...[['N', 5.75, 8.75, 0], ['W', 3, 6.5, 0]].flatMap(([f, a, z, k]) => [[f, a, z, Y(k) - 0.22, Y(k), 0, 1, TRIM], ...[a + 0.2, z - 0.4].map((u) => [f, u, u + 0.2, Y(k) - 0.85, Y(k) - 0.22, 0, 0.7, TRIM])]), ['N', 6.1, 8.1, Y(1) - 0.16, Y(1), 0, 0.45, TRIM], ['N', 0.45, 1.95, Y(1) - 0.16, Y(1), 0, 0.4, TRIM], ['W', 3.2, 6.3, Y(1) - 0.16, Y(1), 0, 0.4, TRIM],
    // steps before the doors, and the iron canopy over the dark one
    ['N', 3.9, 5.5, -0.5, 0.35, 0, 0.6, 0xd9d6cc], ['N', 6.6, 8.3, -0.5, 0.35, 0, 0.6, 0xd9d6cc], ['N', 9.8, 11.4, -0.5, 0.35, 0, 0.6, 0xd9d6cc], ['W', 0.3, 1.9, -0.5, 0.25, 0, 0.4, 0xd9d6cc], ['N', 3.1, 6.2, 3.42, 3.5, 0, 1.25, 0x2b2526], ['N', 3.1, 6.2, 3.5, 3.72, 1.19, 1.25, 0x2b2526],
    ['W', 7.05, 8.95, 3.75, 3.95, 0, 0.3, TRIM], ['W', 7.05, 7.3, 0, 3.75, 0, 0.12, TRIM], ['W', 8.7, 8.95, 0, 3.75, 0, 0.12, TRIM],
    ['N', 0.85, 1.6, Y(0) + 0.35, Y(0) + 0.9, 0.05, 0.4, 0xdad8d0], ['W', 8.4, 9.2, Y(0) + 0.5, Y(0) + 1.1, 0.05, 0.4, 0xdad8d0],
    // the green cabinets of the telephone and the lights hide the foot of the round end from the crossing
    ...[[0.1, 0.95], [1, 1.85], [1.9, 2.75]].flatMap(([a, z]) => [['C', a, z, -0.3, 1.3, 0.4, 0.95, 0x2c4033], ['C', a - 0.03, z + 0.03, 1.3, 1.38, 0.37, 0.98, 0x223229]]), ['N', 8.5, 9.75, -0.3, 1.25, 0.55, 1.1, 0x2c4033], ['N', 8.46, 9.79, 1.25, 1.33, 0.52, 1.13, 0x223229],
    // the parapet, and what was built on the roof later
    ...[[0, 0.4], [3.1, 4], [5.6, 6.5], [8.6, 9.5], [11.9, LN]].map(([a, z]) => ['N', a, z, TOP + 0.5, TOP + 1.4, -0.45, -0.05, CREAM]), ...[[0, 0.8], [3, 3.9], [6, 6.9], [8.6, LW]].map(([a, z]) => ['W', a, z, TOP + 0.5, TOP + 1.4, -0.45, -0.05, CREAM]),
    ['N', 0.05, 3, TOP, TOP + 2.45, -4.5, -0.12, 0xd9d6cc], ['N', -0.1, 3.15, TOP + 2.45, TOP + 2.62, -4.6, 0.12, 0x8d5a45], ['N', 3.2, 3.9, TOP, TOP + 3.2, -3.4, -2.6, 0xcfccc2], ['N', 4.6, 11.4, TOP, TOP + 1.9, -6, -2.6, 0xe0ddd3], ['N', 4.4, 11.6, TOP + 1.9, TOP + 2.05, -6.2, -2.3, 0x8d5a45],
  ],
  rails: [['N', 5.8, 8.7, Y(0), 1, 0.95, 'ornate', IRON], ['W', 3.05, 6.45, Y(0), 1, 0.95, 'ornate', IRON], ['N', 6.15, 8.05, Y(1), 0.95, 0.42, 'ornate', IRON], ['N', 0.5, 1.9, Y(1), 0.95, 0.37, 'ornate', IRON], ['W', 3.25, 6.25, Y(1), 0.95, 0.37, 'ornate', IRON],
    ...[0, 1].flatMap((k) => RAILS.map((f) => [f, 0, null, Y(k), 1, 0, 'ornate', IRON])), ['N', 3.1, LN, TOP + 0.55, 0.7, -0.25, 'bars', IRON], ['W', 0, LW, TOP + 0.55, 0.7, -0.25, 'bars', IRON],
    // the railing leaves only the dark door free; nearer to the wall than in the photographs, for the kerb of the map is 1.4 m from it
    ['N', 0, 3.4, 0, 0.9, 1.2, 'bars', IRON], ['N', 6.4, 11.2, 0, 0.9, 1.2, 'bars', IRON]],
  sweeps: [
    ...[1.35, 1.95, 2.55, 3.15].map((y) => ({ path: around, col: 0xb3a992, profile: [[0, y], [0.015, y], [0.015, y + 0.035], [0, y + 0.035]] })),
    { path: around, col: TRIM, profile: [[0, 1], [0.06, 1.02], [0.06, 1.16], [0, 1.18]] }, { path: around, col: TRIM, profile: [[0, GF - 0.62], [0.1, GF - 0.58], [0.14, GF - 0.42], [0, GF - 0.38]] },
    { path: around, col: TRIM, profile: [[0, TOP - 0.75], [0.1, TOP - 0.7], [0.14, TOP - 0.35], [0.55, TOP - 0.2], [0.65, TOP + 0.05], [0.65, TOP + 0.3], [-0.2, TOP + 0.5]] },
  ],
  boards: [
    ['N', 6.75, 8.15, 0.35, 3.3, 0.05, 'french', 0.12], ['N', 9.9, 11.3, 0.35, 3.3, 0.05, 'french', 0.12], ['N', 4.15, 5.25, 0.35, 3.3, 0.05, 'dark'], ['N', 0.5, 2.7, 2.95, 4, 0.05, 'slits'], ['N', 0.5, 2.8, 0, 2.7, 0.05, 'hole'], ['N', 5.4, 6.6, 1.3, 2.7, 0.03, 'red'], ['N', 8.3, 9.55, 2, 2.4, 0.06, 'imeros', 0.1], ['N', 3, 4, 1.3, 2.3, 0.03, 'ink'],
    ['W', 0.4, 1.8, 0.25, 3.3, 0.05, 'french', 0.12], ['W', 4, 5.3, 0.9, 3.3, 0.05, 'french', 0.12], ['W', 2.1, 3.5, 2, 2.42, 0.06, 'imeros', 0.1], ['W', 7.3, 8.7, 0, 3.75, 0.05, 'green'], ['C', 0.55, 2.25, 2.55, 3.1, 0.12, 'imeros', 0.1], ['C', 0.75, 2.05, 3.15, 3.6, 0.15, 'blue'],
    ...[['N', 0.75, 1.95, Y(0) + 0.95, Y(0) + 2.6, 'white'], ['N', 3.5, 4.7, Y(0) + 0.75, Y(0) + 2.7, 'white'], ['N', 6.4, 7.8, Y(0), Y(0) + 2.85, 'shutDoor'], ['N', 9.4, 10.7, Y(0) + 0.7, Y(0) + 2.8, 'shut'], ['W', 0.5, 1.8, Y(0) + 0.6, Y(0) + 2.8, 'shut'], ['W', 4, 5.4, Y(0), Y(0) + 2.85, 'shutDoor'], ['W', 7.4, 8.4, Y(0) + 0.9, Y(0) + 2.7, 'shut'],
      ['N', 0.7, 1.75, Y(1), Y(1) + 2.6, 'whiteDoor'], ['N', 3.4, 4.6, Y(1) + 0.5, Y(1) + 2.6, 'white'], ['N', 5.7, 8.5, Y(1), Y(1) + 2.85, 'niche'], ['N', 9.3, 10.5, Y(1) + 0.4, Y(1) + 2.65, 'white'], ['W', 0.55, 1.75, Y(1) + 0.4, Y(1) + 2.65, 'white'], ['W', 3.3, 6.2, Y(1), Y(1) + 2.85, 'niche'], ['W', 7.4, 8.5, Y(1) + 0.4, Y(1) + 2.65, 'white']].map(([f, a, z, y0, y1, p]) => [f, a, z, y0, y1, 0.04, p]),
    ['C', 0.4, 2.4, Y(0), Y(0) + 3.0, 0.03, 'roundShut'], ['C', 0.5, 2.3, Y(1), Y(1) + 2.8, 0.03, 'roundGlass'], ['N', 0.75, 2.1, TOP + 1, TOP + 2.1, -0.08, 'white'],
  ],
  pictures: { imeros: [170, 56, imeros], ...small(0.8, { french: [120, 252, frenchDoor], dark: plate(80, 214, '#26211f', [['·', 0.5, 'plain', 20, '#cfccc4']]), slits: [170, 82, slits], hole: [200, 235, hole], red: [110, 128, scrawl(['#c23a2c', '#c23a2c', '#5b4f8a'], 13)], ink: [90, 90, scrawl(['#3b3833', '#54504a'], 31)], blue: [130, 45, scrawl(['#3fa3cf'], 8)], green: [140, 375, greenDoor],
    white: [110, 180, framed(false, true)], whiteDoor: [100, 240, framed(false, false)], shut: [110, 180, framed(true, true)], shutDoor: [120, 250, framed(true, false)], niche: [230, 234, niche], roundShut: [170, 255, roundDoor(false)], roundGlass: [160, 249, roundDoor(true)] }) },
  glows: [['N', 7.5, 1.4, 2.4, 1.6, 1.4, 1], ['W', 1.1, 1.4, 2.4, 1.6, 1.4, 1]],
};

/* The low house beside it, rose and white */
const ROSE = 0xcdb9a5, PALE = 0xd3cebf, G2 = 5.2, H2 = 4.4, END = G2 + H2;
const lowRing = [[24.1, 28.3, 2], [22.7, 28, 2], [21.6, 33, 2], [13.1, 31.2, 2], [14.4, 25.3, 2], [17.1, 25.9, 2], [17.9, 22.5, 2], [14.5, 21.8, 0], [16.1, 14.3, 1], [26.6, 16.5, 0]], LL = long(lowRing, 8), BAYS = [1.75, 4.55, 7, 9.35];
const louvred = (deep) => (g, w, h) => {
  ground(g, w, h, '#e4dfcf'); (g.fillStyle = '#b8b09c'), g.fillRect(w * 0.13, h * 0.09, w * 0.74, h), (g.fillStyle = '#f0ebdc'), g.fillRect(0, 0, w, h * 0.04), (g.fillStyle = '#9f9682'), g.fillRect(0, h * 0.04, w, 3), (g.fillStyle = '#5d6068'), g.fillRect(w * 0.17, h * 0.1, w * 0.66, h * deep); (g.fillStyle = '#33353c'); for (let y = h * 0.12; y < h * (0.08 + deep); y += 6) for (const x of [0.2, 0.36, 0.53, 0.69]) g.fillRect(w * x, y, w * 0.12, 2.6); (g.fillStyle = '#2b2c31'), g.fillRect(w * 0.49, h * 0.1, 3, h * deep);
};
const houseDoor = (g, w, h) => { ground(g, w, h, '#e4dfcf'); (g.fillStyle = '#b5ad99'), g.fillRect(0, h * 0.05, w, 4), g.strokeStyle = '#b5ad99', (g.lineWidth = 3), g.strokeRect(w * 0.15, h * 0.075, w * 0.7, h * 0.1), (g.fillStyle = '#f0ebdc'), g.fillRect(0, h * 0.2, w, h * 0.03), (g.fillStyle = '#9f9682'), g.fillRect(0, h * 0.23, w, 3), (g.fillStyle = '#262b38'), g.fillRect(w * 0.2, h * 0.3, w * 0.6, h * 0.7), (g.fillStyle = '#4a5262'), g.fillRect(w * 0.24, h * 0.32, w * 0.52, h * 0.09), (g.strokeStyle = '#3d4456'), (g.lineWidth = 2); for (const x of [0.25, 0.52]) for (const [y, q] of [[0.45, 0.24], [0.73, 0.2]]) g.strokeRect(w * x, h * y, w * 0.22, h * q); };
/** The foot of grey stone with the gates of the cellar. */
const cellar = (g, w, h) => { ground(g, w, h, '#8d8778'); (g.fillStyle = '#6d6759'); for (const y of [0.3, 0.62]) g.fillRect(0, h * y, w, 4); const m = w / 10.71; for (const u of [1.75, 7]) (g.fillStyle = '#17171a'), g.fillRect((u - 0.62) * m, h * 0.1, 1.24 * m, h), (g.strokeStyle = '#3f4048'), (g.lineWidth = 2), g.beginPath(), [-0.5, -0.3, -0.1, 0.1, 0.3, 0.5].forEach((d) => (g.moveTo((u + d) * m, h * 0.1), g.lineTo((u + d) * m, h))), g.stroke(); soot(g, w, h, 8, 0.3); };
const lowHouse = {
  name: 'alexandras-mayromataion low', at: AT, seed: 22589, levels: 2, gf: G2, fh: H2, back: 0, first: 9, paint: ROSE, worn: 0.5, ring: lowRing, frames: { N: { wall: 8 } }, storeys: { 8: [[LL, 'blind']] },
  plain: [['N', 0, null, 1.7, G2, 0, ROSE], ['N', 0, null, -1, 1.7, 0, 0x8d8778]], panes: [],
  boxes: [
    ['N', 5.3, 8.7, G2 + 0.1, G2 + 0.34, 0, 1, PALE], ...[5.6, 8.1].map((u) => ['N', u, u + 0.24, G2 - 0.75, G2 + 0.1, 0, 0.75, PALE]), ...[0, 2.95, 5.75, 8.1, LL - 0.35].map((u) => ['N', u, u + 0.35, 1.8, G2 - 0.35, 0, 0.07, PALE]), ...[0, 3.05, LL - 0.3].map((u) => ['N', u, u + 0.3, G2 + 0.5, END - 0.8, 0, 0.06, PALE]),
    ...[BAYS[1], BAYS[3]].flatMap((u) => [['N', u - 0.95, u + 0.95, -0.5, 0.35, 0, 0.9, 0xd3cfc4], ['N', u - 0.7, u + 0.7, 0.35, 0.6, 0, 0.45, 0xd3cfc4]]), ['N', 0, LL, END + 0.35, END + 0.75, -0.4, 0.05, PALE], ['N', 0.9, 1.5, END, END + 1.6, -3, -2.3, 0xcfccc2],
  ],
  rails: [['N', 5.35, 8.65, G2 + 0.34, 1, 0.94, 'ornate', IRON], ...[BAYS[0], BAYS[2]].map((u) => ['N', u - 0.75, u + 0.75, 1.85, 0.85, 0.22, 'ornate', IRON])],
  sweeps: [[[0, 1.62], [0.13, 1.66], [0.13, 1.82], [0, 1.86]], [[0, G2 - 0.4], [0.16, G2 - 0.32], [0.2, G2 - 0.1], [0, G2 - 0.02]], [[0, END - 0.75], [0.08, END - 0.7], [0.1, END - 0.3], [0.5, END - 0.1], [0.6, END + 0.15], [0.6, END + 0.3], [-0.1, END + 0.36]]].map((profile) => ({ path: [['N', 0], ['N']], col: PALE, profile })),
  boards: [['N', 0, LL, -0.05, 1.6, 0.04, 'cellar'], ...[BAYS[0], BAYS[2]].flatMap((u) => [['N', u - 0.75, u + 0.75, 1.86, 4.55, 0.05, 'tall']]), ...[BAYS[1], BAYS[3]].map((u) => ['N', u - 0.85, u + 0.85, 0.6, 4.6, 0.09, 'door']), ...BAYS.map((u, k) => ['N', u - 0.72, u + 0.72, G2 + (k === 2 ? 0.34 : 0.75), G2 + 3.3, 0.05, 'upper'])],
  pictures: small(0.8, { cellar: [540, 80, cellar], tall: [110, 200, louvred(0.9)], door: [125, 290, houseDoor], upper: [110, 200, louvred(0.86)] }),
};

/* The white flats after that, over the junk shop */
const G3 = 5, H3 = 2.95, Z = (k) => G3 + H3 * k, whiteRing = [[36.1, 35.1, 2], [23.2, 32.4, 0], [26.6, 16.5, 1], [39.5, 19.2, 0]], WL = long(whiteRing, 2);
const tasty = (g, w, h) => {
  ground(g, w, h, '#7a6e60'); const r = dice(6); for (let k = 0; k < 900; k++) (g.fillStyle = ['#3b322b', '#b5a893', '#8c7c69', '#d3cab8'][Math.floor(4 * r())]), g.fillRect(w * r(), h * r(), 4, 4); (g.fillStyle = '#c9c6bd'), g.fillRect(w * 0.17, 0, w * 0.6, h);
  (g.fillStyle = '#8f8d88'), g.beginPath(), g.arc(w * 0.47, h * 0.48, h * 0.44, 0, 7), g.fill(), (g.fillStyle = '#dbd9d3'), g.beginPath(), g.arc(w * 0.47, h * 0.48, h * 0.38, 0, 7), g.fill(), says(g, 'TASTY', w * 0.47, h * 0.36, w * 0.5, 'plain', h * 0.28, '#b5322c'), says(g, 'city', w * 0.53, h * 0.64, w * 0.3, 'plain', h * 0.28, '#5b5a58');
};
const counter = (g, w, h) => { shine(g, w, h, '#4b4d4c', '#232425'); (g.fillStyle = '#b9bcb8'), g.fillRect(0, 0, w, h * 0.1), g.fillRect(w * 0.42, h * 0.62, w * 0.55, h * 0.3), (g.fillStyle = '#7f8a8c'), g.fillRect(w * 0.44, h * 0.5, w * 0.5, h * 0.12), (g.fillStyle = '#d5d4cd'), g.fillRect(w * 0.04, h * 0.18, w * 0.24, h * 0.76), (g.fillStyle = '#8a8c8a'); for (const y of [0.26, 0.4, 0.54]) g.fillRect(w * 0.08, h * y, w * 0.16, h * 0.09); };
/** Harbour with ships, as it hangs over the shop. */
const harbour = (g, w, h) => {
  ground(g, w, h, '#8a3a2a'); g.save(), g.beginPath(), g.rect(w * 0.08, h * 0.12, w * 0.84, h * 0.86), g.clip(); const f = g.createLinearGradient(0, 0, 0, h), r = dice(3); f.addColorStop(0, '#a9b9b4'), f.addColorStop(0.5, '#7fa0a6'), f.addColorStop(1, '#3d7f97'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let k = 0; k < 60; k++) (g.fillStyle = ['rgba(220,226,216,.5)', 'rgba(50,95,120,.5)', 'rgba(110,160,170,.6)'][k % 3]), g.fillRect(w * r(), h * (0.5 + 0.5 * r()), 30 * r() + 8, 3); for (const [x, y, s, c] of [[0.24, 0.55, 0.13, '#3b3f49'], [0.5, 0.62, 0.16, '#7c4a34'], [0.78, 0.68, 0.24, '#8f2f2a']]) (g.fillStyle = c), g.beginPath(), g.moveTo(w * (x - s / 2), h * y), g.lineTo(w * (x + s / 2), h * (y - 0.03)), g.lineTo(w * (x + s * 0.38), h * (y + 0.17)), g.lineTo(w * (x - s * 0.38), h * (y + 0.17)), g.fill(), (g.fillStyle = '#ddd6c4'), g.fillRect(w * (x - s * 0.2), h * (y - 0.14), w * s * 0.35, h * 0.12), (g.fillStyle = '#4b4340'), g.fillRect(w * x, h * (y - 0.36), 3, h * 0.36); g.restore();
};
const junk = (g, w, h) => {
  ground(g, w, h, '#ddd6b4'); says(g, 'ΑΓΟΡΕΣ', w * 0.135, h * 0.55, w * 0.2, 'plain', h * 0.2, '#5a4a34'), says(g, 'ΠΩΛΗΣΕΙΣ', w * 0.86, h * 0.55, w * 0.22, 'plain', h * 0.2, '#5a4a34'); (g.fillStyle = '#5a4a34'), g.fillRect(w * 0.05, h * 0.68, w * 0.17, 2), g.fillRect(w * 0.76, h * 0.68, w * 0.2, 2);
  (g.strokeStyle = '#6d5b42'), (g.lineWidth = 2.5); for (const x of [0.06, 0.2, 0.75, 0.93]) g.strokeRect(w * x - 6, h * 0.16, 12, h * 0.14), g.beginPath(), g.moveTo(w * x - 7, h * 0.38), g.lineTo(w * x - 5, h * 0.3), g.moveTo(w * x + 7, h * 0.38), g.lineTo(w * x + 5, h * 0.3), g.stroke(); g.beginPath(), g.arc(w * 0.13, h * 0.24, h * 0.1, 0, 7), g.moveTo(w * 0.84 + h * 0.1, h * 0.24), g.arc(w * 0.84, h * 0.24, h * 0.1, 0, 7), g.stroke();
  (g.fillStyle = '#efe8d0'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.225, h * 0.47, 0, 0, 7), g.fill(), (g.fillStyle = '#9c2f2c'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.21, h * 0.42, 0, 0, 7), g.fill(), says(g, 'ΠΑΛΑΙΟΠΩΛΕΙΟ', w / 2, h * 0.32, w * 0.3, 'plain', h * 0.2, '#f1e8cf'), says(g, '“ΖΩΓΡΑΦΟΣ”', w / 2, h * 0.58, w * 0.36, 'slab', h * 0.29, '#f1e8cf');
};
const wares = (g, w, h) => { ground(g, w, h, '#d9d3bb'); ['ΑΓΟΡΕΣ', 'ΠΩΛΗΣΕΙΣ', 'ΕΠΙΠΛΑ', 'ΠΙΝΑΚΕΣ', 'ΒΙΒΛΙΑ', 'ΔΙΣΚΟΙ', 'ΡΟΛΟΓΙΑ', 'ΦΩΤΙΣΤΙΚΑ'].forEach((s, k) => says(g, s, w / 2, h * (0.08 + k * 0.115), w * 0.86, 'plain', h * 0.045, '#5a4a34')); };
const junkDoor = (g, w, h) => { ground(g, w, h, '#3b3a35'); const r = dice(18); for (let k = 0; k < 40; k++) (g.fillStyle = ['#8a7a3f', '#c9b98a', '#6d4a34', '#4f5a5c'][k % 4]), g.fillRect(w * r(), h * (0.35 + 0.6 * r()), 8 + 14 * r(), 6 + 18 * r()); (g.strokeStyle = 'rgba(195,190,176,.75)'), (g.lineWidth = 2), g.beginPath(); for (let k = -h; k < w; k += 13) g.moveTo(k, 0), g.lineTo(k + h, h), g.moveTo(k + h, 0), g.lineTo(k, h); g.stroke(); (g.fillStyle = '#d5d3ca'), g.fillRect(w * 0.44, 0, 5, h), g.fillRect(0, h * 0.96, w, h * 0.04); };
const entry = (g, w, h) => { ground(g, w, h, '#a89f92'); (g.fillStyle = '#8b8276'); for (let y = 0; y < h; y += h / 9) g.fillRect(0, y, w, 2); (g.fillStyle = 'rgba(30,26,22,.45)'), g.fillRect(w * 0.35, 0, w * 0.65, h), (g.fillStyle = '#d8d6ce'), g.fillRect(w * 0.55, h * 0.38, w * 0.36, h * 0.62), g.save(), g.beginPath(), g.rect(w * 0.59, h * 0.41, w * 0.13, h * 0.57), g.rect(w * 0.75, h * 0.41, w * 0.13, h * 0.57), g.clip(), shine(g, w, h), g.restore(), (g.fillStyle = '#2b2a28'), g.fillRect(w * 0.1, h * 0.52, w * 0.16, h * 0.06), g.fillRect(w * 0.1, h * 0.62, w * 0.1, h * 0.04); };
const whiteFlats = {
  name: 'alexandras-mayromataion white', at: AT, seed: 22633, levels: 6, gf: G3, fh: H3, back: 0, first: 1, paint: 0xd9d5c8, slab: [0.26, 0xe6e4dc], flats: { rail: 'bars', iron: 0xb9bdbb, cloth: false },
  ring: whiteRing, frames: { N: { wall: 2 }, W: { wall: 1 } }, storeys: { 2: [[0.5, 'blind'], [12.5, 'flats', { deep: 1.4 }], [WL, 'blind']] }, plain: [['N', 0, null, -1, G3, 0, 0xb5aa9a], ['W', 0, null, 5, Z(5), 0.04, 0xbdb9b0]], panes: [],
  boxes: [['N', 0, 0.55, -0.8, G3 - 0.3, 0, 0.14, 0xd6d2c7], ['N', 5.05, 5.45, -0.8, G3 - 0.3, 0, 0.2, 0xd9d5ca], ['N', 8.35, 8.6, -0.8, G3 - 0.3, 0, 0.14, 0xcfc7a9], ['N', 12.85, WL, -0.8, G3 - 0.3, 0, 0.14, 0xcfc7a9], ['N', 0.55, 5.05, 2.75, 4.65, 0, 0.35, 0x8c7c69], ['N', 8.4, WL, 2.6, 3.45, 0, 0.35, 0xddd6b4], ['N', 0, WL, Z(5) - 0.05, Z(5) + 0.35, -0.3, 0.05, 0xe6e4dc]],
  rails: [['N', 0, WL, Z(5) + 0.35, 0.75, 0, 'bars', 0xd6d8d5]],
  boards: [['N', 0.57, 5.03, 2.78, 4.62, 0.37, 'tasty', 0.12], ['N', 0.7, 4.95, 0, 2.72, 0.05, 'counter', 0.18], ['N', 5.5, 8.3, 0, 4.4, 0.05, 'entry', 0.06], ['N', 8.42, WL - 0.02, 2.62, 3.43, 0.37, 'junk', 0.12], ['N', 8.65, 12.9, 3.47, 4.7, 0.05, 'harbour'], ['N', 9.2, 12.3, 0, 2.6, 0.05, 'junkDoor', 0.06], ['N', 8.62, 9.18, 0.1, 2.55, 0.12, 'wares'], ['N', 12.32, 12.84, 0.1, 2.55, 0.12, 'wares']],
  pictures: { junk: [480, 82, junk], ...small(0.75, { tasty: [360, 149, tasty], counter: [260, 166, counter], entry: [190, 299, entry], harbour: [340, 98, harbour], junkDoor: [240, 201, junkDoor], wares: [70, 306, wares] }) },
  glows: [['N', 2.8, 1.4, 2.6, 1.8, 1.8, 1.7]],
};

/* The brown flats that follow */
const TAN = 0xa6886a, brownRing = [[39.6, 33.5, 2], [38.1, 40.3, 2], [35.2, 39.7, 2], [36.9, 31.6, 2], [38.9, 32, 2], [39.5, 29.4, 2], [37.4, 28.9, 0], [39.5, 19.2, 1], [56.5, 22.7, 1], [53.6, 36.4, 0]], TL = long(brownRing, 7);
const brownFlats = {
  name: 'alexandras-mayromataion brown', at: AT, seed: 22595, levels: 7, gf: 4.3, fh: 2.9, back: 0, first: 1, paint: TAN, slab: [0.3, TAN], flats: { rail: 'wall', iron: TAN, cloth: false },
  ring: brownRing, frames: { N: { wall: 7 } }, storeys: { 7: [[3, 'blind'], [8, 'flats', { deep: 1.1 }], [11.6, 'blind'], [16.8, 'flats', { deep: 1.1 }], [TL, 'blind']] }, plain: [['N', 0, null, -1, 4.3, 0, 0xa58566]], panes: [],
  boxes: [['N', 0, TL, -0.8, 1, 0, 0.06, 0x8f8c87], ['N', 8.9, 9.5, -0.8, 3.9, 0, 0.2, 0xb9b8b3], ['N', 11.8, 12.4, -0.8, 3.9, 0, 0.2, 0xb9b8b3], ['N', 8.9, 12.4, 3.4, 3.9, 0, 0.2, 0xb9b8b3]],
  boards: [['N', 9.55, 11.75, 0, 3.35, 0.08, 'way', 0.06], ...[1, 5, 7.2, 13.4, 15.5].map((u) => ['N', u, u + 0.95, 1.5, 3.2, 0.05, 'bare']), ...[0, 1, 2, 3, 4, 5].flatMap((k) => [['N', 0.7, 2.3, 4.3 + 2.9 * k + 0.9, 4.3 + 2.9 * k + 2.35, 0.04, 'bare'], ['N', 9, 10.6, 4.3 + 2.9 * k + 0.9, 4.3 + 2.9 * k + 2.35, 0.04, k % 2 ? 'bare' : 'drawn']])],
  pictures: small(0.7, { way: [150, 228, (g, w, h) => { shine(g, w, h, '#6d7679', '#33383b'); (g.fillStyle = '#c4c2ba'); for (const x of [0, 0.3, 0.65, 0.96]) g.fillRect(w * x, 0, w * 0.04, h); }], bare: [110, 110, sash('#d9d5ca', 0.45, 1, '#c3beb2')], drawn: [110, 110, sash('#e3e0d8', 0, 2)] }),
};

/* Behind the corner, on Μαυροματαίων: Medi Family */
const LILAC = 0x9c8fb8, G4 = 4.8, H4 = 3.1, V = (k) => G4 + H4 * k, mediRing = [[12.4, 25.4, 2], [10.7, 33.4, 0], [-2.6, 30.6, 1], [-0.9, 22.6, 0]], ML = long(mediRing, 2), MN = long(mediRing, 3);
/** Four hearts of thin lines, leaf by leaf. */
function clover(g, x, y, s) { (g.lineWidth = s * 0.09), ['#c23a4a', '#3a9aa8', '#5a62b0', '#d0605a'].forEach((c, k) => { g.save(), g.translate(x, y), g.rotate((k * Math.PI) / 2 + Math.PI / 4), (g.strokeStyle = c), g.beginPath(), g.moveTo(0, -s * 0.08), g.bezierCurveTo(-s * 0.55, -s * 0.4, -s * 0.3, -s * 0.85, 0, -s * 0.55), g.bezierCurveTo(s * 0.3, -s * 0.85, s * 0.55, -s * 0.4, 0, -s * 0.08), g.stroke(), g.restore(); }); }
const medi = (g, x, y, s) => { clover(g, x, y, s), (g.fillStyle = '#5a5470'), g.fillRect(x + s * 0.85, y - s * 0.6, 1.5, s * 1.25), (g.textAlign = 'left'); for (const [t, d, q] of [['Medi', -0.38, 0.5], ['Family', 0.08, 0.5], ['Athens', 0.48, 0.3]]) says(g, '', 0, 0, 1, 'round', s * q, '#4d4766', 400), (g.textAlign = 'left'), g.fillText(t, x + s * 1.05, y + s * d); };
const lilac = (draw) => (g, w, h) => { ground(g, w, h, '#a99dc4'), draw(g, w, h), (g.strokeStyle = '#77787c'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); };
const ticks = (g, x, y, s, step) => ['πρόληψη', 'διάγνωση', 'θεραπεία'].forEach((t, k) => says(g, `✓${t}`, x, y + k * step, s * 7, 'round', s, '#4d4766', 400));
const model = lilac((g, w, h) => { says(g, 'Πρότυπο διαγνωστικό κέντρο', w / 2, h * 0.16, w * 0.92, 'round', h * 0.14, '#4d4766', 400), says(g, 'οικογενειακής ιατρικής', w / 2, h * 0.31, w * 0.75, 'round', h * 0.14, '#4d4766', 400), medi(g, w * 0.13, h * 0.66, h * 0.24), ticks(g, w * 0.77, h * 0.52, h * 0.12, h * 0.16); });
/** Of the doctor on it only the stethoscope: nobody is to be known. */
const coat = lilac((g, w, h) => { medi(g, w * 0.13, h * 0.28, h * 0.26), (g.fillStyle = '#6d678a'); for (const y of [0.6, 0.7]) g.fillRect(w * 0.06, h * y, w * 0.36, h * 0.045); (g.fillStyle = '#d3d4e2'), g.fillRect(w * 0.6, 0, w * 0.4, h), (g.strokeStyle = '#3d4250'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.7, h * 0.1), g.quadraticCurveTo(w * 0.7, h * 0.55, w * 0.79, h * 0.55), g.quadraticCurveTo(w * 0.88, h * 0.55, w * 0.88, h * 0.1), g.moveTo(w * 0.79, h * 0.55), g.quadraticCurveTo(w * 0.79, h * 0.85, w * 0.88, h * 0.8), g.stroke(), g.beginPath(), g.arc(w * 0.9, h * 0.77, h * 0.06, 0, 7), g.stroke(); });
const visits = lilac((g, w, h) => { says(g, 'νοσηλεία', w / 2, h * 0.14, w * 0.8, 'round', h * 0.11, '#4d4766', 400), says(g, "κατ' οίκον", w / 2, h * 0.26, w * 0.8, 'round', h * 0.11, '#4d4766', 400), (g.fillStyle = '#3c3f5e'), g.beginPath(), g.roundRect(w * 0.16, h * 0.44, w * 0.68, h * 0.13, [8]), g.roundRect(w * 0.28, h * 0.36, w * 0.42, h * 0.12, [8]), g.fill(), g.beginPath(), g.arc(w * 0.3, h * 0.58, h * 0.05, 0, 7), g.arc(w * 0.7, h * 0.58, h * 0.05, 0, 7), g.fill(), says(g, 'ιατρικές', w / 2, h * 0.72, w * 0.8, 'round', h * 0.1, '#4d4766', 400), says(g, 'επισκέψεις', w / 2, h * 0.84, w * 0.8, 'round', h * 0.1, '#4d4766', 400); });
const narrow = lilac((g, w, h) => { medi(g, w * 0.26, h * 0.25, h * 0.2), (g.strokeStyle = '#d08a3a'), (g.lineWidth = 4); for (const x of [0.25, 0.42, 0.59, 0.76]) g.beginPath(), g.arc(w * x, h * 0.62, h * 0.03, 0, 7), g.moveTo(w * x, h * 0.66), g.lineTo(w * x, h * 0.8), g.stroke(); });
const glassDoor = lilac((g, w, h) => { (g.fillStyle = '#b9d0c8'), g.fillRect(0, 0, w, h * 0.12), (g.fillStyle = '#4c4f4c'), g.fillRect(0, h * 0.14, w * 0.14, h), (g.strokeStyle = '#77787c'), (g.lineWidth = 5), g.strokeRect(w * 0.17, h * 0.2, w * 0.36, h * 0.8), medi(g, w * 0.26, h * 0.45, h * 0.13), (g.fillStyle = '#6d678a'); for (const y of [0.24, 0.3, 0.36]) g.fillRect(w * 0.62, h * y, w * 0.3, h * 0.025); ticks(g, w * 0.77, h * 0.52, h * 0.06, h * 0.09); });
const sprayedPane = lilac((g, w, h) => tags(g, w, h * 0.5, ['#2a2830'], 6, 2, 6));
const washed = (g, w, h) => { ground(g, w, h, '#b7b3a9'), soot(g, w, h, 15, 0.12), tags(g, w * 0.46, h, ['#4b4a56'], 40, 5, 11); (g.fillStyle = '#dcdad3'); for (const s of [-1, 1]) g.beginPath(), g.ellipse(w * 0.84 + s * h * 0.24, h * 0.42, h * 0.24, h * 0.3, s * 0.5, 0, 7), g.fill(), g.beginPath(), g.ellipse(w * 0.84 + s * h * 0.17, h * 0.72, h * 0.15, h * 0.18, s * 0.3, 0, 7), g.fill(); };
const mediFlats = {
  name: 'alexandras-mayromataion medi', at: AT, seed: 22626, levels: 6, gf: G4, fh: H4, back: 0, first: 1, paint: 0xcfcac0, slab: [0.24, 0xc4b6a2], worn: { W: 0.35, N: 0.35 }, flats: { rail: 'bars', iron: 0xd3d3cb, cloth: 0xc98d4a, stripes: false },
  ring: mediRing, frames: { W: { wall: 2 }, N: { wall: 3 } }, storeys: { 2: [[0.9, 'blind'], [7.1, 'flats', { deep: 1.5 }], [ML, 'blind']], 3: [[MN, 'blind']] },
  plain: [['W', 0, null, -1, G4, 0, LILAC], ['N', 0, null, -1, G4, 0, 0xb7b3a9]], panes: [],
  boxes: [['W', 0, 0.12, -0.8, 4.35, 0, 0.12, 0x77787c], ['W', 7.55, ML, -0.8, G4 - 0.1, 0, 0.2, 0xc9c2b5], ['W', 4.1, 4.3, -0.8, 2.55, 0, 0.1, 0xb39a80], ['W', 6.3, 6.5, -0.8, 2.55, 0, 0.1, 0xb39a80], ['W', 0, 7.55, 2.55, 2.68, 0, 0.12, 0x77787c]],
  cloths: [[0, 1.5, 1.1], [1, 1.45, 1.2], [2, 1.2, 0.8]].map(([k, out, drop]) => ['W', 1.1, 6.9, V(k) + H4 - 0.3, out, drop, 0xd09a56]), sun: true,
  boards: [['W', 0.12, 1.05, 2.7, 4.35, 0.06, 'narrow', 0.1], ['W', 1.05, 3.95, 2.7, 4.35, 0.06, 'model', 0.1], ['W', 3.95, 6.5, 2.7, 4.35, 0.06, 'coat', 0.1], ['W', 6.5, 7.5, 2.7, 4.35, 0.06, 'visits', 0.1], ['W', 0.15, 4.05, 0, 2.53, 0.05, 'glassDoor', 0.08], ['W', 4.32, 6.28, 0, 2.53, 0.04, 'hallway', 0.12], ['W', 6.55, 7.5, 0, 2.53, 0.05, 'sprayed'], ['N', 0.6, 11.5, 17.5, 20, 0.04, 'washed'], ['N', 5.9, 6.9, 15.4, 19.2, 0.06, 'shaft']],
  pictures: small(0.85, { narrow: [104, 185, narrow], model: [330, 188, model], coat: [290, 188, coat], visits: [114, 188, visits], glassDoor: [320, 208, glassDoor], hallway: [120, 155, (g, w, h) => { ground(g, w, h, '#a5825c'); (g.fillStyle = '#7d5f42'), g.fillRect(0, 0, w, h * 0.1), g.fillRect(w * 0.7, 0, 3, h), (g.fillStyle = '#4b3a2c'), g.fillRect(w * 0.42, h * 0.16, w * 0.26, h * 0.84); }], sprayed: [90, 240, sprayedPane], washed: [480, 110, washed], shaft: [40, 150, (g, w, h) => { ground(g, w, h, '#55504a'), soot(g, w, h, 12, 0.5); }] }),
  glows: [['W', 5.3, 1.3, 2.2, 1.7, 1.4, 1]],
};

/* And the long balconies of grey panels next to it */
const G5 = 4.6, H5 = 2.95, longRing = [[7.4, 32.7, 0], [3.9, 49.1, 0], [-6.1, 47, 1], [-2.6, 30.6, 0]], QL = long(longRing, 2);
const blinds = (g, w, h) => { ground(g, w, h, '#8d9299'); (g.fillStyle = '#6d7482'), g.fillRect(0, 0, w, h * 0.36), (g.fillStyle = '#5b606c'); for (let y = 0; y < h * 0.36; y += 5) g.fillRect(0, y, w, 1.5); (g.fillStyle = '#a9aca9'), g.fillRect(0, h * 0.38, w, h * 0.62), (g.fillStyle = '#83878a'); for (let y = h * 0.4; y < h; y += 4) g.fillRect(0, y, w, 1.2); (g.fillStyle = '#34373a'), g.fillRect(w * 0.56, h * 0.42, w * 0.26, h * 0.58), (g.fillStyle = '#d6d5cf'); for (const x of [0, 0.54, 0.82, 0.975]) g.fillRect(w * x, 0, w * 0.025, h); g.fillRect(0, h * 0.355, w, h * 0.025); };
const longFlats = {
  name: 'alexandras-mayromataion long', at: AT, seed: 22606, levels: 7, gf: G5, fh: H5, back: 0, first: 1, paint: 0xd3d0c7, slab: [0.42, 0xe8e6df], flats: { rail: 'glass', iron: 0x86888c, cloth: 0xcf9a5e, stripes: false },
  ring: longRing, frames: { W: { wall: 2 } }, storeys: { 2: [[0.5, 'blind'], [16.3, 'flats', { deep: 1.7 }], [QL, 'blind']] }, plain: [['W', 0, null, -1, G5, 0, 0xc6c0b4]], panes: [['W', 1, 3.4, 0, 2.7, 0.04, DOOR]],
  boxes: [['W', 0.6, 3.9, 2.85, 3.45, 0, 1, 0xdad6cb], ...[3.6, 6.6, 9.6, 12.7, 16.3].map((u) => ['W', u, u + 0.4, -0.8, G5 - 0.1, 0, 0.16, 0xc9c0b0]), ['W', 8, 10.6, 2.85, 3.3, 0.16, 0.3, 0x55524c]],
  boards: [...[4.02, 7.02, 10.02, 13.12].map((u, k) => ['W', u, u + (k === 3 ? 3.15 : k === 2 ? 2.65 : 2.55), 0, 4.2, 0.05, 'blinds']), ['W', 8.05, 10.55, 2.88, 3.27, 0.32, 'gone']],
  pictures: small(0.7, { blinds: [260, 420, blinds], gone: [250, 39, (g, w, h) => { ground(g, w, h, '#3a3833'); (g.fillStyle = '#a58f66'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.08 + k * 0.095), h * 0.22, w * 0.05, h * 0.56); }] }),
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_19': { 22613: oldCorner, 22589: lowHouse, 22633: whiteFlats, 22595: brownFlats, 22626: mediFlats }, '17_20': { 22606: longFlats } };
