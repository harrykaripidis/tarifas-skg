// Αχαρνών and Αγίου Μελετίου, measured on panoramas of April 2022 (Mapillary 674414497190699, 3104964279764905, 565601978124816, 501031171694329, 358750206221013, 557615695798799, 5129909053734705, 2107075102802130, 388460862994947, 165207195876333, 363560605712153).
// Of the plates of offices only the trade is kept, never whose they are.
import { BAKERY, BIG, CAFE, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-635, -2813];
/** A bay with a door to the balcony, in the wall shader. */
const BALCONY = 3;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** All pictures of a corner lie on one sheet: a little smaller than they were drawn, and none may paint over its edge. */
const LESS = 0.9;
const kept = (all) => Object.fromEntries(Object.entries(all).map(([k, [w, h, draw]]) => { const [W, H] = [Math.round(w * LESS), Math.round(h * LESS)]; return [k, [W, H, (g) => { g.save(), g.beginPath(), g.rect(0, 0, W, H), g.clip(), g.scale(W / w, H / h), draw(g, w, h), g.restore(); }]]; }));
const blob = (g, x, y, rx, ry, col, turn = 0) => ((g.fillStyle = col), g.beginPath(), g.ellipse(x, y, rx, ry, turn, 0, 7), g.fill());
/** A roller shutter that somebody has sprayed on. */
const shutter = (seed, col, line, tag) => (g, w, h) => {
  ground(g, w, h, col);
  for (let y = 0; y < h; y += 6) (g.fillStyle = line), g.fillRect(0, y, w, 1.6), (g.fillStyle = 'rgba(255,255,255,.1)'), g.fillRect(0, y + 2, w, 1.4);
  if (!tag) return;
  const r = dice(seed); g.lineJoin = g.lineCap = 'round';
  for (let k = 0; k < tag; k++) {
    const x = w * (0.08 + (0.86 * k) / tag), q = (0.8 * w) / tag, y = h * 0.42, t = h * 0.42;
    for (const [col2, wide] of [['#15161a', 11], ['#c9c9c4', 4]]) (g.strokeStyle = col2), (g.lineWidth = wide), g.beginPath(), g.moveTo(x, y + t), g.bezierCurveTo(x - 6, y + t * 0.3, x + q * 0.2, y - 12, x + q * 0.55, y + 8 + 14 * (k % 2)), g.bezierCurveTo(x + q * 1.2, y + t * 0.2, x + q * 0.7, y + t * 0.5, x + q, y + t * 0.95), g.stroke();
  }
  for (let k = 0; k < 9; k++) { let x = w * r(), y = h * (0.2 + 0.75 * r()); (g.strokeStyle = ['#17181b', '#b4552f'][k % 5 ? 0 : 1]), (g.lineWidth = 2), g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 4; q++) g.quadraticCurveTo(x + 16 * r(), y + 24 * (r() - 0.5), (x += 9 * r()), (y += 14 * (r() - 0.5))); g.stroke(); }
};

// ---- Το χωριάτικο: a house of the thirties with a deep canopy round the corner
const BROWN = 0x4e362e, BRICK = 0x7a594c, CREAM = 0xe9dccb, IVORY = 0xf3ece0;
function village(g, w, h) {
  ground(g, w, h, '#e9dccb');
  const x = w * 0.53, y = h * 0.42, r = h * 0.36;
  blob(g, x, y, r + 5, r + 5, '#7c1f22'), blob(g, x, y, r, r, '#f6f1e4');
  (g.fillStyle = '#e8a32b'), g.beginPath(), g.arc(x, y + 6, r * 0.55, Math.PI, 0), g.fill();
  g.strokeStyle = '#d9902a', g.lineWidth = 3, g.lineCap = 'round';
  for (const a of [-1, -0.5, 0, 0.5, 1]) g.beginPath(), g.moveTo(x, y + 4), g.lineTo(x + Math.sin(a) * r * 0.85, y + 4 - Math.cos(a) * r * 0.85), g.stroke();
  g.lineJoin = 'round';
  for (const [t, tx, ty, s] of [['το', w * 0.16, h * 0.55, h * 0.24], ['χωριάτικο', w * 0.52, h * 0.77, h * 0.36]]) {
    says(g, t, tx, ty, w * 0.84, 'round', s, '#3a3432'), g.strokeStyle = '#3a3432', g.lineWidth = h * 0.1, g.strokeText(t, tx, ty, w * 0.84);
    says(g, t, tx, ty, w * 0.84, 'round', s, '#fbf8f0');
  }
}
/** The painted boards on the pillars: a dark green ground in a gold line, and something to eat. */
const board = (word, foods) => (g, w, h) => {
  ground(g, w, h, '#b9bda4'), (g.fillStyle = '#1f3a35'), g.fillRect(w * 0.1, h * 0.03, w * 0.8, h * 0.94), (g.strokeStyle = '#c9b37a'), (g.lineWidth = 1.5), g.strokeRect(w * 0.16, h * 0.05, w * 0.68, h * 0.9);
  says(g, word, w / 2, h * 0.15, w * 0.6, 'lady', h * 0.065, '#e6d6a4');
  foods.forEach((c, k) => { const y = h * (0.32 + 0.17 * k); blob(g, w / 2 + (k % 2 ? 4 : -4), y, w * 0.24, h * 0.065, c, 0.4 - 0.5 * k), blob(g, w / 2 + (k % 2 ? 2 : -6), y - 3, w * 0.1, h * 0.02, 'rgba(255,245,215,.55)', 0.4); });
  (g.strokeStyle = '#c98f34'), (g.lineWidth = 2); for (const s of [-1, 1]) g.beginPath(), g.moveTo(w / 2, h * 0.93), g.quadraticCurveTo(w / 2 + s * w * 0.34, h * 0.85, w / 2 + s * w * 0.29, h * 0.62), g.stroke();
};
function redGlass(g, w, h) {
  ground(g, w, h, '#b01222'), (g.fillStyle = '#8f0f1c'), g.fillRect(0, 0, w, h * 0.32), (g.fillStyle = '#4b2a22'), g.fillRect(0, h * 0.32, w, 6), (g.fillStyle = '#e9e4dc'), g.fillRect(0, h * 0.88, w, h * 0.12);
  g.strokeStyle = '#dca548', g.lineCap = 'round';
  for (let k = 0; k < 6; k++) { const a = -0.1 + k * 0.13; (g.lineWidth = 2), g.beginPath(), g.moveTo(w * 0.1, h * 0.84), g.lineTo(w * 0.1 + Math.sin(a) * h * 0.42, h * 0.84 - Math.cos(a) * h * 0.42), g.stroke(); for (let q = 0.5; q < 1; q += 0.07) blob(g, w * 0.1 + Math.sin(a) * h * 0.43 * q, h * 0.84 - Math.cos(a) * h * 0.43 * q, 3, 5.5, '#e7b45c', a + 0.4 * (q * 100 % 2 ? 1 : -1)); }
  says(g, 'χωριάτικο', w * 0.62, h * 0.7, w * 0.7, 'round', h * 0.11, '#f7ead2'), says(g, 'ψωμί  •  κουλούρι  •  γλυκό', w * 0.55, h * 0.83, w * 0.8, 'plain', h * 0.045, '#f0c0b0');
}
function breads(g, w, h) {
  ground(g, w, h, '#6a4a3c'); (g.strokeStyle = '#cdb384'), (g.lineWidth = 2), g.strokeRect(6, 6, w - 12, h * 0.26), g.strokeRect(6, h * 0.34, w * 0.56, h * 0.62), g.strokeRect(w * 0.64, h * 0.34, w * 0.32, h * 0.62);
  const pic = (x, y, a, b, cols, seed) => { const r = dice(seed); (g.fillStyle = '#d0a452'), g.fillRect(x - 3, y - 3, a + 6, b + 6), (g.fillStyle = '#7b2f1c'), g.fillRect(x, y, a, b); g.save(), g.beginPath(), g.rect(x, y, a, b), g.clip(); for (let k = 0; k < 12; k++) blob(g, x + a * r(), y + b * r(), a * 0.15, b * 0.16, cols[k % cols.length], 2 * r()); g.restore(); };
  pic(w * 0.13, h * 0.07, w * 0.28, h * 0.17, ['#4a2415', '#8a4a24', '#5f3018'], 3), pic(w * 0.58, h * 0.07, w * 0.28, h * 0.17, ['#c9502a', '#e08a3a', '#efe5d2'], 9), pic(w * 0.1, h * 0.41, w * 0.42, h * 0.19, ['#e0ab5a', '#c98336', '#edd09a'], 5), pic(w * 0.13, h * 0.7, w * 0.36, h * 0.19, ['#dba04a', '#b9712c', '#f0d8a4'], 7), pic(w * 0.7, h * 0.41, w * 0.2, h * 0.17, ['#c98336', '#7a3c1c'], 11), pic(w * 0.7, h * 0.7, w * 0.2, h * 0.17, ['#e0ab5a', '#8a4a24'], 13);
}
/** The edge of the canopy, seen from above as [along Αχαρνών, out of it]: straight, a quarter of a circle of 3 m, straight. */
const EDGE = [[-0.3, 2.4], ...[0, 0.25, 0.5, 0.75, 1].map((t) => [13 + 3 * Math.sin((t * Math.PI) / 2), -0.6 + 3 * Math.cos((t * Math.PI) / 2)]), [16, -15.44]];
const RIMS = EDGE.slice(1).map((_, k) => `R${k}`), FLOORS = [1, 2, 3].map((k) => [k, 6.4 + 3.6 * (k - 1)]);
/** A pair of the slanting beams that carry it. */
const beams = (f, us) => us.flatMap((u) => [-0.42, 0.14].map((d) => ({ path: [[f, u + d], [f, u + d + 0.28]], col: BROWN, profile: [[0, 4.7], [0.35, 5.15], [1, 5.5], [2, 5.72], [2, 5.9], [0, 5.9]] })));
const balcony = (f, u, y) => [{ path: [[f, u - 1.45], [f, u + 1.45]], col: 0xe6cfa8, profile: [[0, y - 0.28], [1, y - 0.2], [1.05, y], [0, y]] }, ...[-1.1, 0.8].map((d) => ({ path: [[f, u + d], [f, u + d + 0.3]], col: 0xd9b57c, profile: [[0, y - 0.95], [0.3, y - 0.7], [0.75, y - 0.45], [0.8, y - 0.25], [0, y - 0.25]] }))];
const row = (from, to, step) => Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, k) => from + k * step);
const village1 = {
  name: 'acharnon-ag-meletiou choriatiko', at: AT, seed: 26900, levels: 4, gf: 6.4, fh: 3.6, back: 0, first: 9, paint: IVORY,
  ring: [[20.3, -18.9, 2], [19.5, -14.5, 2], [21.2, -14.2, 2], [22, -18.5, 0], [28.5, -17.4, 2], [27.6, -12.4, 2], [29.6, -12.1, 2], [28.1, -3.6, 1], [12.9, -6.4, 1], [15.3, -19.8, 0]],
  frames: { W: { wall: 8 }, S: { wall: 7 }, ...Object.fromEntries(RIMS.map((n, k) => [n, { wall: 8, from: EDGE[k], to: EDGE[k + 1] }])) },
  storeys: { 7: [[15.46, 'blind']], 8: [[13.61, 'blind']] },
  plain: [['W', 0, null, -0.8, 6.4, 0, CREAM], ['S', 0, null, -0.8, 6.4, 0, CREAM]],
  panes: [['W', 1.3, 4, 0.1, 2.9, 0.04, BIG, OFFICE], ['W', 9.2, 11.7, 0.1, 3.75, 0.05, SHOP, BAKERY], ['S', 1.35, 3.75, 0.1, 3.75, 0.05, SHOP, BAKERY], ['S', 9, 10.4, 0.45, 3.9, 0.1, DOOR],
    ...FLOORS.flatMap(([k, y]) => [...[2.7, 11.1].map((u) => ['W', u - 1.35, u + 1.35, y, y + 3.4, 0.03, WINDOW, 0, 1, k]), ['W', 5.5, 8.3, y, y + 3.4, 0.03, BALCONY, 0, 1, k], ...[2.6, 12.7].map((u) => ['S', u - 1.35, u + 1.35, y, y + 3.4, 0.03, WINDOW, 0, 1, k]), ['S', 6.3, 9.1, y, y + 3.4, 0.03, BALCONY, 0, 1, k]])],
  boxes: [
    // brick coloured plaster up to a man's height on the pillars, brown frames round every bay
    ...[['W', 4.2, 5.3], ['W', 7.85, 9.05], ['W', 11.9, 13.7], ['S', -0.1, 1.15], ['S', 3.9, 4.9], ['S', 14.5, 15.44]].flatMap(([f, a, z]) => [[f, a, z, -0.8, 1.85, 0, 0.12, BRICK], [f, a, z, 1.85, 5.2, 0, 0.09, 0xefe6d6], ...[0.55, 1.2].map((y) => [f, a, z, y, y + 0.04, 0, 0.135, BROWN])]),
    ['W', 0, 13.7, 5.1, 5.45, 0, 0.14, BROWN], ['S', -0.1, 15.44, 5.1, 5.45, 0, 0.14, BROWN], ...[['W', 5.3], ['W', 7.65], ['W', 9.05], ['W', 11.7], ['S', 1.15], ['S', 3.7], ['S', 4.9], ['S', 7.35], ['S', 11.95], ['S', 14.3]].map(([f, u]) => [f, u, u + 0.2, -0.8, 5.1, 0, 0.13, BROWN]),
    // the door of the flats, in black marble
    ['S', 7.6, 9, -0.8, 5.1, 0, 0.1, 0x25292a], ['S', 10.4, 11.9, -0.8, 5.1, 0, 0.1, 0x25292a], ['S', 9, 10.4, 3.9, 5.1, 0, 0.1, 0x25292a], ['S', 8.8, 10.6, -0.8, 0.2, 0, 0.75, 0x3a3f3f], ['S', 8.9, 10.5, 0.2, 0.42, 0, 0.4, 0x3a3f3f],
    ['W', 3.3, 4.15, 4.3, 4.8, 0.05, 0.4, 0xd9d8d2],
    // flat pilasters, their heads, and the row of brackets under the eaves
    ...[0.2, 4.6, 9.5, 14].map((u) => ['S', u, u + 1.15, 6.8, 16.6, 0, 0.09, 0xf7f1e6]), ...[0.2, 4.6, 9.5, 14].map((u) => ['S', u - 0.08, u + 1.23, 15.9, 16.5, 0, 0.24, 0xe4d6bf]), ...[0.2, 4.4, 8.4, 12.4].map((u) => ['W', u, u + 1, 6.8, 16.6, 0, 0.07, 0xf7f1e6]), ...[0.2, 4.4, 8.4, 12.4].map((u) => ['W', u - 0.08, u + 1.08, 15.9, 16.5, 0, 0.22, 0xe4d6bf]),
    ...row(0.4, 13.4, 1.08).map((u) => ['W', u, u + 0.26, 16.72, 17.05, 0, 1.05, 0xf2e6cd]), ...row(0.3, 15, 1.12).map((u) => ['S', u, u + 0.26, 16.72, 17.05, 0, 1.05, 0xf2e6cd]),
    ...[2.6, 12.7].flatMap((u) => [10.1, 13.7].map((y) => ['S', u - 0.62, u + 0.62, y - 0.5, y + 0.45, 0, 0.06, 0xe2d3b8])),
  ],
  sweeps: [
    { path: [...RIMS.map((n) => [n, 0]), [RIMS.at(-1)]], col: BROWN, profile: [[-0.25, 5.88], [0, 5.92], [0.06, 6.15], [0.14, 6.2], [0.14, 6.42], [-0.25, 6.42]] },
    { path: [...RIMS.map((n) => [n, 0]), [RIMS.at(-1)]], col: 0xc22418, profile: [[0, 6.42], [0.2, 6.42], [0.2, 6.6], [-0.2, 6.6]] },
    { path: [['W', -0.2], ['W'], ['S', 15.5]], col: 0xe3bd8e, profile: [[0, 17], [1.25, 17.1], [1.3, 17.35], [0, 17.5]] }, { path: [['W', -0.2], ['W'], ['S', 15.5]], col: 0xf3ebdf, profile: [[0.9, 17.32], [1.42, 17.36], [1.42, 17.52], [0.9, 17.54]] },
    ...beams('W', [0.7, 4.75, 8.45, 12.6]), ...beams('S', [0.6, 4.4, 7.7, 12, 14.9]), ...[10, 13.6].flatMap((y) => [...balcony('W', 6.9, y), ...balcony('S', 7.7, y)]),
  ],
  floors: EDGE.slice(1).flatMap((q, k) => { const p = EDGE[k], inner = k === 0 ? [[-0.3, 0], [13.6, 0]] : k === EDGE.length - 2 ? [[13.6, 0], [13.6, -15.44]] : [[13.6, 0], [13.6, 0]], quad = [inner[0], inner[1], q, p]; return [['W', quad, 5.89, false, 0xd9c8b4], ['W', [p, q, inner[1], inner[0]], 6.5, true, 0xb9ada0]]; }),
  rails: [...RIMS.map((n) => [n, 0, null, 6.6, 0.85, -0.05, 'ornate', 0x3a3d40]), ...[10, 13.6].flatMap((y) => [['W', 5.45, 8.35, y, 0.95, 1, 'ornate', 0x33363a], ['S', 6.25, 9.15, y, 0.95, 1, 'ornate', 0x33363a]])],
  boards: [['W', 5.5, 7.65, 3.95, 5.1, 0.06, 'sign', 0.25], ['W', 9.25, 11.7, 3.95, 5.1, 0.06, 'sign', 0.25], ['S', 1.35, 3.7, 3.95, 5.1, 0.06, 'sign', 0.25], ['S', 5.1, 7.35, 3.95, 5.1, 0.06, 'sign', 0.25], ['W', 5.5, 7.65, 0.2, 3.9, 0.07, 'red', 0.3], ['S', 5.1, 7.35, 0.1, 3.9, 0.07, 'breads', 0.1], ['S', 12.15, 14.3, 0.1, 3.9, 0.07, 'breads', 0.1],
    ['W', 4.35, 5.15, 2, 4.95, 0.11, 'coffee'], ['W', 8, 8.9, 2, 4.95, 0.11, 'sweet'], ['W', 12.2, 13.4, 2, 4.95, 0.11, 'bread'], ['S', 0.05, 1.05, 2, 4.95, 0.11, 'sweet'], ['S', 3.98, 4.82, 2, 4.95, 0.11, 'coffee'], ['S', 14.6, 15.35, 2, 4.95, 0.11, 'bread'],
    ['W', 0.6, 4.15, 2.95, 4.25, 0.12, 'rites', 0.1], ['R1', 0.1, 1.05, 4.2, 5.7, -1.2, 'hours', 0.3], ['W', 8.05, 8.85, 1.35, 1.8, 0.14, 'brand']],
  pictures: kept({ sign: [260, 130, village], red: [250, 400, redGlass], breads: [220, 380, breads], coffee: [72, 230, board('Καφές', ['#6b3a1e', '#efe2c8', '#8a5a30', '#d8b98a'])], sweet: [80, 230, board('Γλυκό', ['#c98a4a', '#7a2430', '#efe0c4', '#b9602c'])], bread: [90, 230, board('Άρτος', ['#d9a04a', '#c98336', '#e6bd74', '#b9712c'])],
    rites: plate(360, 130, '#17171a', [['ΓΡΑΦΕΙΟΝ  ΤΕΛΕΤΩΝ', 0.34, 'tight', 48, '#c79a4a'], ['ΑΧΑΡΝΩΝ 182', 0.78, 'plain', 24, '#c79a4a']]), brand: plate(90, 46, '#1b1c1e', [['καφές', 0.5, 'brush', 26, '#e6d6d0']]),
    hours: plate(95, 150, '#8c1a22', [['ΦΟΥΡΝΟΣ', 0.13, 'plain', 18, '#f3c23a'], ['24', 0.5, 'plain', 66, '#e8412f'], ['ΩΡΕΣ', 0.86, 'plain', 24, '#f3c23a']]) }),
  glows: [['W', 10.4, 1.4, 3.2, 3, 2.2, 1.3], ['S', 2.5, 1.4, 3.2, 3, 2.2, 1.3], ['W', 2.7, 1.2, 2, 1.4, 1.1, 0.8]],
};

// ---- All Salam: two storeys in grey sheets, a red canopy, and food all over the windows
const COAL = 0x4b4a53, CRIMSON = 0x9a1c36;
function pile(g, x, y, w, h, seed, cols, s = 7) { const r = dice(seed); for (let q = 0; q < 4; q++) { (g.fillStyle = '#23201e'), g.fillRect(x, y + (h * q) / 4, w, h / 4); const c = Math.ceil(w / 62); for (let k = 0; k < c; k++) { const col = cols[Math.floor(r() * cols.length)]; for (let m = 0; m < 16; m++) blob(g, x + (k + r()) * (w / c), y + (h * (q + 0.35 + 0.5 * r())) / 4, s, s * 0.95, col), blob(g, x + (k + r()) * (w / c), y + (h * (q + 0.35 + 0.4 * r())) / 4, 2, 2, 'rgba(255,255,255,.3)'); } } }
const banner = (g, w, h, back = '#c4141f') => { (g.fillStyle = back), g.fillRect(0, h * 0.3, w, h * 0.16), says(g, 'SUPER MARKET', w / 2, h * 0.355, w * 0.72, 'tight', h * 0.085, '#fff'), says(g, 'ACHARNON 180', w / 2, h * 0.43, w * 0.5, 'plain', h * 0.045, '#f7ead0'); };
function bottles(g, w, y, h, seed) { const r = dice(seed); for (let x = 5; x < w - 8; x += 12) { const t = h * (0.6 + 0.4 * r()), c = ['#1e1a1a', '#c4281f', '#2f7d3a', '#e0a21f', '#2c4fa0', '#e9e4d8'][Math.floor(6 * r())]; (g.fillStyle = c), g.fillRect(x, y + h - t * 0.75, 9, t * 0.75), g.fillRect(x + 3, y + h - t, 3, t * 0.3), (g.fillStyle = '#f0ead8'), g.fillRect(x, y + h - t * 0.45, 9, t * 0.16); } }
function fruit(g, w, h) { ground(g, w, h, '#2b2d30'); bottles(g, w, h * 0.12, h * 0.17, 4), pile(g, 0, h * 0.46, w, h * 0.54, 8, ['#f08a1c', '#e8b21c', '#c8321c', '#6f9a2c', '#f0962c']), banner(g, w, h), (g.fillStyle = '#1b97a8'), g.fillRect(0, 0, w, h * 0.13), says(g, 'Ιχθυοπωλείο', w * 0.68, h * 0.045, w * 0.6, 'plain', h * 0.055, '#fff', 500), says(g, 'ΦΡΕΣΚΑ ΨΑΡΙΑ', w * 0.7, h * 0.1, w * 0.5, 'plain', h * 0.036, '#f3e14a'); for (let k = 0; k < 3; k++) blob(g, 18 + k * 26, h * 0.085, 11, 3.5, '#cfe4ea'); }
function goods(g, w, h) {
  ground(g, w, h, '#dfe9ee'), (g.fillStyle = '#a7362c'), g.fillRect(0, 0, w, h * 0.14), bottles(g, w, h * 0.02, h * 0.1, 12), (g.fillStyle = '#26292c'), g.fillRect(0, h * 0.14, w, h * 0.16), bottles(g, w, h * 0.17, h * 0.13, 6), banner(g, w, h);
  const r = dice(31); for (let k = 0; k < 11; k++) { const x = 6 + k * 23, y = h * (0.52 + 0.12 * r()); (g.fillStyle = ['#c41f2a', '#f1efe6', '#6b3a1e', '#e0a21f', '#1f7a4a'][k % 5]), g.fillRect(x, y, 19, h * 0.13), (g.fillStyle = 'rgba(255,255,255,.55)'), g.fillRect(x + 3, y + 8, 13, 5); } bottles(g, w, h * 0.78, h * 0.2, 19);
}
function pots(g, w, h) {
  ground(g, w, h, '#eceae2'), (g.fillStyle = '#b23a30'), g.fillRect(0, 0, w, h * 0.13), bottles(g, w, h * 0.02, h * 0.1, 15), banner(g, w, h * 0.7);
  const r = dice(17); for (let k = 0; k < 12; k++) { const x = w * (0.12 + 0.25 * (k % 4)), y = h * (0.44 + 0.13 * Math.floor(k / 4)); blob(g, x, y, 17, 9, ['#8f9499', '#5d6166', '#b9bcc0'][k % 3]), blob(g, x, y - 3, 12, 5, '#2f3236'), (g.fillStyle = '#5d6166'), g.fillRect(x + 13, y - 4, 16, 3); }
  for (let k = 0; k < 6; k++) blob(g, w * (0.2 + 0.3 * (k % 3)), h * (0.83 + 0.09 * Math.floor(k / 3)), 22, 9, ['#2c86c4', '#8ac43a', '#d8d8d2', '#1f9aa4', '#3aa45a', '#c43a2c'][k]);
}
function halal(g, w, h) {
  ground(g, w, h, '#26282b'), (g.fillStyle = '#a8141f'), g.fillRect(0, 0, w, h * 0.27), g.fillRect(w * 0.6, h * 0.3, w * 0.38, h * 0.7);
  for (const [x, y, s] of [[0.2, 0.17, 1], [0.68, 0.17, 1.5], [0.8, 0.42, 0.9], [0.8, 0.66, 0.9], [0.8, 0.85, 0.9]]) blob(g, w * x, h * y, 26 * s, 13 * s, '#d8685c', 0.2), blob(g, w * x - 5, h * y - 3, 15 * s, 5 * s, '#efb0a0', 0.3), blob(g, w * x + 9, h * y + 3, 5 * s, 4 * s, '#f3e0d0');
  says(g, 'HALAL', w * 0.2, h * 0.05, w * 0.3, 'tight', h * 0.055, '#fff'), says(g, 'حلال', w * 0.68, h * 0.05, w * 0.3, 'plain', h * 0.055, '#fff'), says(g, 'HALAL', w * 0.8, h * 0.54, w * 0.3, 'tight', h * 0.05, '#fff');
  (g.fillStyle = '#74786f'), g.fillRect(w * 0.03, h * 0.3, w * 0.54, h * 0.68), (g.fillStyle = '#3b4144'), g.fillRect(w * 0.06, h * 0.32, w * 0.22, h * 0.64), g.fillRect(w * 0.31, h * 0.32, w * 0.23, h * 0.64), (g.fillStyle = 'rgba(210,240,120,.7)'), g.fillRect(w * 0.12, h * 0.36, 4, h * 0.3);
}
function door(g, w, h) {
  ground(g, w, h, '#4a4a50'), (g.fillStyle = '#c4141f'), g.fillRect(0, 0, w, h * 0.11), says(g, 'ALL SALAM SUPER MARKET', w / 2, h * 0.058, w * 0.88, 'tight', h * 0.075, '#fff'), (g.fillStyle = '#202226'), g.fillRect(4, h * 0.13, w - 8, h * 0.12), (g.fillStyle = '#2b2470'), g.fillRect(4, h * 0.27, w - 8, h * 0.73), (g.fillStyle = '#5b5750'), g.fillRect(w * 0.1, h * 0.33, w * 0.8, h * 0.67);
  (g.fillStyle = '#e8e4d4'), g.fillRect(w * 0.12, h * 0.36, w * 0.4, 5);
  const r = dice(23); for (let q = 0; q < 6; q++) { (g.fillStyle = '#d9d4c4'), g.fillRect(w * 0.52, h * (0.5 + q * 0.082), w * 0.36, 3); for (let x = w * 0.53; x < w * 0.86; x += 8) (g.fillStyle = ['#c42a34', '#d99a2c', '#7a2c6a', '#e6e0d0', '#2f7d4a'][Math.floor(5 * r())]), g.fillRect(x, h * (0.435 + q * 0.082), 7, h * 0.062); } for (let q = 0; q < 5; q++) (g.fillStyle = '#8c8574'), g.fillRect(w * 0.12, h * (0.48 + q * 0.08), w * 0.3, h * 0.05);
}
function shoes(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4a4f4a'), f.addColorStop(0.5, '#23262a'), f.addColorStop(1, '#1a1c20'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#dff5ea'), g.fillRect(w * 0.3, h * 0.08, w * 0.3, 4);
  const r = dice(41); for (let x = 12; x < w - 12; x += 10) (g.fillStyle = ['#d9d8d2', '#3a4a6a', '#7a2c34', '#4a4a44', '#a8906c'][Math.floor(5 * r())]), g.fillRect(x, h * 0.38, 8, h * (0.14 + 0.05 * r()));
  for (let q = 0; q < 6; q++) for (let x = 12; x < w - 14; x += 17) blob(g, x + 4 * r(), h * (0.62 + q * 0.055), 7, 3, ['#e9e8e4', '#c9c9c8', '#4a4d55', '#b8403a', '#8a9ab0'][Math.floor(5 * r())], -0.15);
  (g.fillStyle = '#a8101f'), g.fillRect(0, h * 0.95, w, h * 0.05), (g.fillStyle = 'rgba(230,240,230,.14)'), g.fillRect(w * 0.84, h * 0.2, w * 0.14, h * 0.74);
}
function frocks(g, w, h) {
  ground(g, w, h, '#a39a72'), (g.fillStyle = '#d8cf9a'), g.fillRect(w * 0.3, h * 0.06, w * 0.6, h * 0.3), (g.fillStyle = '#6a675c'), g.fillRect(0, h * 0.42, w, h * 0.5), (g.fillStyle = '#a8101f'), g.fillRect(0, h * 0.88, w, h * 0.12);
  for (const [x, c, b] of [[0.14, '#6a84a8', '#2c3a5a'], [0.32, '#b8bcc4', '#3a4a6a'], [0.52, '#b01a2c', '#b01a2c'], [0.7, '#e6e4de', '#4a5a7a']]) { const X = w * x, t = h * 0.5; blob(g, X, t - 12, 6, 8, '#e0d8c8'), (g.fillStyle = c), g.fillRect(X - 11, t, 22, h * 0.17), (g.fillStyle = b), g.beginPath(), g.moveTo(X - 11, t + h * 0.16), g.lineTo(X + 11, t + h * 0.16), g.lineTo(X + 13, h * 0.86), g.lineTo(X - 13, h * 0.86), g.fill(); }
  (g.fillStyle = 'rgba(245,245,240,.5)'), g.fillRect(w * 0.82, h * 0.3, w * 0.14, h * 0.6);
}
function upstairs(g, w, h) { ground(g, w, h, '#e6e7e6'); for (let k = 0; k < 3; k++) { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#8fa0ab'), f.addColorStop(1, '#4d5860'), (g.fillStyle = f), g.fillRect(5 + (k * w) / 3, 5, w / 3 - 9, h - 10); (g.fillStyle = 'rgba(235,238,236,.5)'), g.fillRect(9 + (k * w) / 3, 5, k % 2 ? 9 : 16, h - 10); } }
const strip = (g, w, h) => { ground(g, w, h, '#e6ded0'); ['#d8552c', '#c42a24', '#d9d4c4', '#c9342c', '#e8a83a', '#2a94a8', '#2a94a8', '#2a94a8'].forEach((c, k) => { (g.fillStyle = k > 4 ? '#1f8fa4' : c), g.fillRect(0, (h * k) / 8, w, h / 8 - 1), blob(g, w / 2, h * (k + 0.55) / 8, w * 0.36, h * 0.03, k > 4 ? '#d5e6ea' : ['#f2c89a', '#7a9a3a', '#c43a2c', '#f0e0c0', '#c43a2c'][k], 0.3); }); says(g, 'Ιχθυοπωλείο', w / 2, h * 0.65, w * 0.9, 'plain', 11, '#fff'); };
const flights = (g, w, h) => { ground(g, w, h, '#eceae6'); const r = dice(77); for (let y = 6; y < h - 6; y += 15) (g.fillStyle = ['#1f3f8a', '#a8222c', '#2a7a5a', '#24324a'][Math.floor(4 * r())]), r() < 0.4 ? g.fillRect(3, y, w - 6, 10) : g.fillRect(8, y + 3, w - 16, 5); };
const N1 = [[8.8, 11.4, 'goods'], [12, 14.8, 'pots'], [15.4, 18.1, 'fruit']], W1 = [[0.55, 3.1, 'fruit'], [3.7, 6.3, 'goods'], [7, 9.4, 'door'], [10.1, 12.6, 'halal'], [13.2, 15.4, 'shoes'], [16.1, 18.4, 'shoes'], [19.1, 21.8, 'frocks']];
const salam = {
  name: 'acharnon-ag-meletiou salam', at: AT, seed: 14910, levels: 2, gf: 5.4, fh: 4, back: 0, first: 9, style: 2, paint: COAL,
  ring: [[25.8, 37.1, 0], [2.6, 37.9, 1], [2.6, 30.8, 1], [7.3, 9, 1], [26, 11.1, 2]],
  frames: { W: { wall: 2 }, N: { wall: 3 }, T: { wall: 1 } },
  storeys: { 1: [[7.1, 'blind']], 2: [[22.3, 'blind']], 3: [[18.82, 'blind']] },
  plain: [['W', 0, null, -0.8, 5.4, 0, COAL], ['N', 0, null, -0.8, 5.4, 0, COAL], ['T', 0, null, -0.8, 5.4, 0, 0xcfc3a0]],
  panes: [['T', 0.5, 3, 0.1, 3.2, 0.04, BIG, CAFE], ['T', 3.6, 6.4, 0.1, 3.2, 0.04, BIG, CAFE]],
  boxes: [
    ...[0.05, 3.18, 6.4, 9.5, 12.7, 15.5, 18.5, 21.85].map((u) => ['W', u, u + 0.42, -0.8, 4.85, 0, 0.16, 0x3f3e47]), ...[8.4, 11.5, 14.9, 18.2].map((u) => ['N', u, u + 0.4, -0.8, 4.85, 0, 0.16, 0x3f3e47]), ['W', 0.5, 22.2, -0.8, 0.5, 0, 0.1, 0x37302f], ['N', 8.5, 18.6, -0.8, 0.5, 0, 0.1, 0x37302f],
    // seams between the grey sheets
    ...[5.75, 7.95, 8.6].flatMap((y) => [['W', 0, 22.3, y, y + 0.04, 0, 0.03, 0x33323a], ['N', 0, 18.82, y, y + 0.04, 0, 0.03, 0x33323a]]), ...[3.1, 6.3, 9.4, 12.6, 15.6, 18.6].map((u) => ['W', u, u + 0.04, 5.8, 9.2, 0, 0.03, 0x33323a]), ...[3.9, 7.6, 11.2, 14.8].map((u) => ['N', u, u + 0.04, 5.8, 9.2, 0, 0.03, 0x33323a]),
    ['W', 0, 22.3, 9.2, 9.42, 0, 0.14, 0x3a3941], ['N', 0, 18.82, 9.2, 9.42, 0, 0.14, 0x3a3941],
    ['W', 0.4, 12.8, 3.98, 4.12, 0, 0.7, 0xd8d6d0],
  ],
  sweeps: [{ path: [['N', 0.3], ['N'], ['W'], ['T', 7]], col: CRIMSON, profile: [[0, 4.88], [1.15, 5], [1.2, 5.36], [0, 5.42]] }],
  cloths: [['W', 0.4, 6.35, 4.12, 0.75, 0.12, 0xdcdad4], ['W', 6.5, 12.8, 4.12, 0.75, 0.12, 0xdcdad4]],
  boards: [...W1.map(([a, z, p]) => ['W', a, z, 0.5, 3.95, 0.06, p, p === 'halal' || p === 'door' ? 0.3 : 0.35]), ...N1.map(([a, z, p]) => ['N', a, z, 0.5, 3.75, 0.06, p, 0.3]), ['W', 0.3, 3.15, 4.2, 4.82, 0.18, 'super', 0.3], ['W', 3.5, 6.4, 4.2, 4.82, 0.18, 'super', 0.3], ['W', 6.75, 9.65, 4.2, 4.82, 0.18, 'salam', 0.3], ['W', 9.95, 12.85, 4.2, 4.82, 0.18, 'super', 0.3],
    ['N', 8.4, 11.4, 3.95, 4.6, 0.18, 'super', 0.3], ['N', 11.7, 14.8, 3.95, 4.6, 0.18, 'super', 0.3], ['N', 15.1, 18.2, 3.95, 4.6, 0.18, 'super', 0.3], ['N', 18.24, 18.62, 0.4, 4.6, 0.18, 'strip', 0.1], ['N', 2, 4.1, 0.1, 3.3, 0.05, 'closed'], ['N', 4.9, 8, 0.1, 3.9, 0.05, 'closed2'], ['N', 1.35, 1.95, 0.1, 3.3, 0.05, 'flights'], ['N', 4.18, 4.6, 0.1, 3.3, 0.05, 'flights'], ['N', 1.6, 4.3, 3.35, 3.8, 0.09, 'travel'],
    ...[[0.5, 3], [3.6, 6.2], [9.8, 12.3], [13, 15.4], [16.1, 18.4], [19, 21.6]].map(([a, z]) => ['W', a, z, 6, 7.75, 0.05, 'upstairs', 0.05]), ['W', 6.7, 9.2, 6, 7.75, 0.05, 'let'], ...[[1.1, 3.5], [4.3, 7.1], [8, 10.8], [11.6, 14.4], [15.2, 18.2]].map(([a, z]) => ['N', a, z, 6, 7.75, 0.05, 'upstairs', 0.05]), ['T', 0.8, 6.2, 6, 7.75, 0.05, 'upstairs', 0.05]],
  pictures: kept({ fruit: [250, 330, fruit], goods: [250, 330, goods], pots: [250, 310, pots], door: [220, 330, door], halal: [220, 320, halal], shoes: [200, 300, shoes], frocks: [220, 280, frocks], strip: [40, 400, strip], flights: [44, 230, flights], upstairs: [150, 96, upstairs],
    super: plate(300, 62, '#c4141f', [['SUPER MARKET', 0.54, 'tight', 50, '#f4f2ee']]), salam: plate(330, 62, '#c4141f', [['ALL SALAM SUPER MARKET', 0.54, 'tight', 42, '#f4f2ee']]), travel: plate(250, 42, '#e6e6e2', [['TRAVELS', 0.54, 'plain', 28, '#24458a']]), let: plate(210, 140, '#e9ebec', [['ΕΝΟΙΚΙΑΖΕΤΑΙ', 0.28, 'plain', 25, '#2f343a'], ['ΤΟ ΠΑΡΟΝ', 0.52, 'plain', 25, '#2f343a'], ['ΓΡΑΦΕΙΑ - ΚΑΤΑΣΤΗΜΑ', 0.78, 'plain', 15, '#5a626a']]),
    closed: [180, 270, shutter(5, '#bdb9b0', '#8e8a82', 3)], closed2: [260, 310, shutter(12, '#cfcbc0', '#9c988e', 5)] }),
  glows: [['W', 2, 1.4, 3, 2.6, 2.3, 1.9], ['W', 8.2, 1.4, 3, 2.6, 2.3, 1.9], ['W', 14.5, 1.4, 3, 2, 2.2, 1.9], ['N', 16.5, 1.4, 3, 2.6, 2.3, 1.9], ['N', 11, 1.4, 3, 2.6, 2.3, 1.9]],
};

// ---- National Bank: dark marble below, white parapets round the corner above
const MARBLE = 0x34343a, WALL = 0x8f8f8d;
const Y6 = [0, 1, 2, 3, 4, 5].map((k) => 5.1 + 2.9 * k);
function bankBoard(g, w, h) {
  ground(g, w, h, '#dadcdd'); const k = h / 48; (g.fillStyle = '#e2a21d'), g.fillRect(w * 0.03, h * 0.5, w * 0.16, 4 * k), g.fillRect(w * 0.7, h * 0.36, w * 0.2, 4 * k);
  says(g, 'ΕΘΝΙΚΗ ΤΡΑΠΕΖΑ', w * 0.31, h * 0.54, w * 0.21, 'tech', 26 * k, '#0d6b62'), (g.fillStyle = '#0d6b62'), g.fillRect(w * 0.425, 2 * k, 52 * k, h - 4 * k), blob(g, w * 0.425 + 26 * k, h / 2, 20 * k, 13 * k, '#dfe9e4'), (g.fillStyle = '#0d6b62'), g.fillRect(w * 0.425 + 13 * k, h * 0.42, 26 * k, 10 * k), says(g, 'NATIONAL BANK', w * 0.595, h * 0.54, w * 0.18, 'tech', 28 * k, '#0d6b62'), says(g, 'NBG GROUP', w * 0.87, h * 0.75, w * 0.09, 'tech', 15 * k, '#0d6b62');
}
function cash(g, w, h) { ground(g, w, h, '#0f7f7c'); for (const x of [0.28, 0.74]) (g.fillStyle = '#c9ced0'), g.fillRect(w * x - 24, h * 0.36, 48, h * 0.5), (g.fillStyle = '#1f3a5a'), g.fillRect(w * x - 16, h * 0.41, 32, h * 0.13), (g.fillStyle = '#5a6066'), g.fillRect(w * x - 16, h * 0.6, 32, h * 0.08), (g.fillStyle = '#e8d428'), g.fillRect(w * x - 18, h * 0.12, 36, h * 0.07); }
const EB = [[1.4, 4.4], [5, 7.7], [8.3, 10.9], [11.5, 14]], SB = [[0.5, 4.2], [4.9, 8.4], [9, 12.1]];
const bank = {
  name: 'acharnon-ag-meletiou bank', at: AT, seed: 11344, levels: 6, gf: 5.1, fh: 2.9, back: 0, first: 9, sun: true, paint: WALL,
  ring: [[-9.2, -32.1, 1], [-12.2, -11.4, 1], [-24.9, -13.2, 0], [-21.9, -33.9, 0]],
  frames: { E: { wall: 0 }, S: { wall: 1 } },
  storeys: { 0: [[20.92, 'blind']], 1: [[12.83, 'blind']] },
  plain: [['E', 0, null, -0.8, 5.1, 0, MARBLE], ['S', 0, null, -0.8, 5.1, 0, MARBLE]],
  panes: [...[...EB, [14.6, 17]].map(([a, z]) => ['E', a, z, 3.72, 4.85, 0.04, BIG, OFFICE]), ...SB.map(([a, z]) => ['S', a, z, 3.72, 4.85, 0.04, BIG, OFFICE]), ['E', 17.8, 19.9, 0.05, 2.7, 0.05, DOOR], ['E', 17.8, 19.9, 3.6, 4.7, 0.04, BIG, OFFICE],
    ...Y6.slice(0, 5).flatMap((y, k) => [['E', 0.6, 20.4, y, y + 2.7, 0.03, BALCONY, 0, 7, k + 1], ['S', 0.4, 12.4, y, y + 2.7, 0.03, BALCONY, 0, 4, k + 1]])],
  boxes: [...[0.7, 4.45, 7.75, 10.95, 14.05, 17.1, 20].map((u) => ['E', u, u + 0.5, -0.8, 4.95, 0, 0.12, 0x2b2b31]), ...[0, 4.25, 8.45, 12.2].map((u) => ['S', u, u + 0.6, -0.8, 4.95, 0, 0.12, 0x2b2b31]), ['E', 0.7, 17.3, -0.8, 0.25, 0, 0.16, 0xa59c90], ['S', 0, 12.6, -0.8, 0.25, 0, 0.16, 0xa59c90], ['E', 17.7, 20, 2.8, 3.45, 0, 0.2, 0x8d8580]],
  // the last of them is the roof
  sweeps: [...Y6.map((y) => ({ path: [['S', 0], ['S'], ['E', 20.9]], col: 0xd9d9d6, profile: [[0, y - 0.2], [1.5, y - 0.2], [1.5, y + 0.4], [1.4, y + 0.4], [1.4, y + 0.02], [0, y + 0.02]] })), { path: [['S', 0], ['S'], ['E', 17.3]], col: 0xcfd1d2, profile: [[0, 3], [0.4, 3], [0.4, 3.6], [0, 3.6]] }],
  rails: Y6.flatMap((y) => [['S', 0, 14.28, y + 0.4, 0.65, 1.45, 'bars', 0x2f3238], ['E', -1.45, 20.9, y + 0.4, 0.65, 1.45, 'bars', 0x2f3238]]),
  cloths: [['E', 4, 11, 7.8, 1.5, 1.25, 0x7a4a3c], ['E', 11.2, 18.4, 7.8, 1.5, 1.25, 0x7a4a3c], ['E', 0.6, 8, 10.7, 1.5, 1.45, 0xc98644], ['E', 8.2, 17.5, 10.7, 1.5, 1.45, 0xc9963e], ['E', 4.2, 9, 13.6, 1.5, 1.45, 0xc78a3a], ['E', 12.6, 16.4, 13.6, 1.4, 1.25, 0xc99a4a], ['E', 3.4, 12, 16.5, 1.4, 1.05, 0xcaa050], ['E', 4, 9, 19.4, 1.5, 1.45, 0xc77a48], ['E', 9.4, 17, 19.4, 1.5, 1.25, 0xc98a4a], ['S', 0.5, 11.8, 10.7, 1.4, 1.05, 0xb9674a], ['S', 0.5, 6, 13.6, 1.4, 1.05, 0xc98a5a], ['S', 6.4, 12, 16.5, 1.45, 1.35, 0xc9963e], ['S', 0.6, 5.4, 16.5, 1.4, 1.15, 0xc58a3a]],
  boards: [...EB.map(([a, z]) => ['E', a, z, 0.25, 2.98, 0.05, 'slats']), ...SB.map(([a, z]) => ['S', a, z, 0.25, 2.98, 0.05, 'slats']), ['E', 14.65, 17, 0.2, 2.98, 0.06, 'cash', 0.4], ['E', 0.2, 17.2, 3.02, 3.58, 0.43, 'name', 0.4], ['S', 0.1, 12.8, 3.02, 3.58, 0.43, 'name', 0.4], ['E', 18.6, 19.5, 2.95, 3.3, 0.23, 'number']],
  pictures: kept({ slats: [120, 130, shutter(3, '#2c2d31', '#18191c', 0)], cash: [180, 200, cash], name: [900, 40, bankBoard], number: plate(60, 24, '#8d8580', [['165', 0.54, 'plain', 20, '#2b2b2e']]) }),
  glows: [['E', 15.8, 1.2, 2.4, 1.2, 2, 2]],
};

// ---- Σουλτάν: an old house of two storeys with a balcony all round and an iron canopy
const YELLOW = 0xd9c49a, IRON = 0x25272a;
const ribbon = (word) => (g, w, h) => { ground(g, w, h, '#2d2b29'); (g.fillStyle = '#d3a650'), g.beginPath(), g.moveTo(4, 6), g.lineTo(w - 4, 6), g.lineTo(w - 16, h / 2), g.lineTo(w - 4, h - 6), g.lineTo(4, h - 6), g.lineTo(16, h / 2), g.fill(), says(g, word, w / 2, h * 0.53, w * 0.78, 'comic', h * 0.56, '#a8231c'); };
function sultan(g, w, h) { ground(g, w, h, '#2d2b29'); blob(g, w / 2, h / 2, h * 0.49, h * 0.49, '#a5181c'), (g.strokeStyle = '#e8d9b8'), (g.lineWidth = 2), g.beginPath(), g.arc(w / 2, h / 2, h * 0.42, 0, 7), g.stroke(), (g.fillStyle = '#d3a650'), g.fillRect(2, h * 0.36, w - 4, h * 0.3), says(g, 'SULTAN', w / 2, h * 0.52, w * 0.88, 'round', h * 0.26, '#8f1518'), says(g, 'ΨΗΤΟΠΩΛΕΙΟ', w / 2, h * 0.24, w * 0.5, 'plain', h * 0.09, '#f3e6c8'), says(g, 'ΜΑΓΕΙΡΕΙΟ', w / 2, h * 0.78, w * 0.5, 'plain', h * 0.09, '#f3e6c8'); }
function counter(g, w, h) { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#26221f'), f.addColorStop(1, '#3f3830'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#a63a2c'), g.fillRect(0, h * 0.2, w, 4); for (let x = 20; x < w; x += 46) blob(g, x, h * 0.14, 5, 3, '#ffe7b0'); (g.fillStyle = '#8d8a84'), g.fillRect(0, h * 0.76, w, 5); for (let k = 0; k < 12; k++) blob(g, 14 + k * ((w - 20) / 12), h * 0.735, 4, 4.5, ['#c4342a', '#e8c23a', '#d9d6cc', '#5a8a3a'][k % 4]); (g.fillStyle = '#c9ccca'); for (let k = 0; k <= 3; k++) g.fillRect((w * k) / 3 - 2, 0, 4, h); }
function doner(g, w, h) {
  ground(g, w, h, '#dcd8cc'), (g.fillStyle = '#c4202a'), g.fillRect(w * 0.24, 0, w * 0.76, h * 0.2), says(g, 'Γεύσεις που σε ταξιδεύουν', w * 0.62, h * 0.1, w * 0.68, 'brush', h * 0.09, '#fff'), blob(g, w * 0.12, h * 0.12, w * 0.1, h * 0.11, '#b8202a'), says(g, 'Döner', w * 0.12, h * 0.12, w * 0.17, 'brush', h * 0.08, '#fff');
  for (const y of [0.42, 0.7]) blob(g, w * 0.12, h * y, w * 0.1, h * 0.08, '#e9c89a'), blob(g, w * 0.11, h * y - 3, w * 0.07, h * 0.05, '#a8542a'), blob(g, w * 0.16, h * y, 6, 5, '#5a8a3a');
  (g.fillStyle = '#5b5148'), g.fillRect(w * 0.26, h * 0.22, w * 0.72, h * 0.78); for (const x of [0.44, 0.7]) { (g.fillStyle = '#d9dcda'), g.fillRect(w * x - 2, h * 0.24, 4, h * 0.7); for (let q = 0; q < 14; q++) blob(g, w * x, h * (0.32 + q * 0.04), w * (0.105 - q * 0.004), h * 0.03, q % 2 ? '#a65a2c' : '#c47a3c'); } (g.fillStyle = '#8f9290'), g.fillRect(w * 0.26, h * 0.9, w * 0.72, h * 0.1);
}
function louvres(g, w, h) { ground(g, w, h, '#c9c6bc'); for (const [x, a] of [[3, w / 2 - 5], [w / 2 + 2, w / 2 - 5]]) { (g.fillStyle = '#a9aaa4'), g.fillRect(x, 3, a, h - 6); for (let y = 8; y < h - 8; y += 5) (g.fillStyle = '#7f827e'), g.fillRect(x + 4, y, a - 8, 2); (g.fillStyle = '#b9bab4'), g.fillRect(x, h * 0.5, a, 5); } }
function ajar(g, w, h) { ground(g, w, h, '#e9e6dc'); (g.fillStyle = '#4c5458'), g.fillRect(w * 0.26, 4, w * 0.48, h - 6), (g.fillStyle = '#ecebe6'), g.fillRect(w * 0.48, 4, 3, h), g.fillRect(w * 0.26, h * 0.28, w * 0.48, 3); for (const x of [0, w * 0.8]) { (g.fillStyle = '#a9aaa4'), g.fillRect(x, 3, w * 0.2, h - 6); for (let y = 8; y < h - 8; y += 5) (g.fillStyle = '#85887f'), g.fillRect(x + 2, y, w * 0.2 - 4, 2); } }
const hair = (g, w, h) => { ground(g, w, h, '#ece9e4'), (g.strokeStyle = '#c9c4bd'), (g.lineWidth = 2); for (let k = 0; k < 5; k++) g.beginPath(), g.moveTo(8 + k * 16, h * 0.75), g.quadraticCurveTo(40 + k * 14, h * 0.5, 12 + k * 22, h * 0.15), g.stroke(); says(g, 'HAIR', w * 0.55, h * 0.3, w * 0.6, 'didot', h * 0.42, '#b0262c'), says(g, 'Studio', w * 0.62, h * 0.6, w * 0.5, 'lady', h * 0.28, '#24262a'), (g.fillStyle = '#232428'), g.fillRect(w * 0.45, h * 0.76, w * 0.55, h * 0.24), says(g, 'by Dimitra', w * 0.73, h * 0.88, w * 0.48, 'plain', h * 0.17, '#fff'); };
const grill = {
  name: 'acharnon-ag-meletiou sultan', at: AT, seed: 13618, levels: 2, gf: 4.6, fh: 3.9, back: 0, first: 9, style: 2, paint: 0xe6d6b4,
  ring: [[-31.2, 0.7, 1], [-15.3, 3.5, 1], [-15.1, 13.1, 2], [-29.5, 10.1, 2], [-30.2, 12.4, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[16.14, 'blind']], 1: [[9.6, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.6, 0, YELLOW], ['E', 0, null, -0.8, 4.6, 0, YELLOW]],
  panes: [['N', 7.75, 8.75, 0, 2.5, 0.05, DOOR], ['N', 9.75, 11.7, 0.05, 2.8, 0.05, SHOP, SMALL], ['N', 12.6, 14.4, 0.1, 3.9, 0.05, BIG, SMALL], ['E', 0.6, 2.9, 0.25, 2.75, 0.05, BIG, CAFE], ['E', 3.5, 4.7, 0.05, 2.75, 0.05, SHOP, CAFE], ['E', 5.4, 7.9, 0.1, 2.75, 0.05, BIG, CAFE]],
  boxes: [
    // joints in the plaster below, thin bands above, and two small hoods over the balcony doors
    ...[0.5, 1.05, 1.6, 2.15, 2.7].flatMap((y) => [['N', 0, 0.7, y, y + 0.035, 0, 0.02, 0xa8946a], ['N', 3.6, 4.4, y, y + 0.035, 0, 0.02, 0xa8946a], ['N', 14.6, 16.1, y, y + 0.035, 0, 0.02, 0xa8946a], ['E', 8.1, 9.6, y, y + 0.035, 0, 0.02, 0xa8946a], ['E', 2.95, 3.45, y, y + 0.035, 0, 0.02, 0xa8946a]]),
    ...[5.6, 6.2, 7.5, 7.9].flatMap((y) => [['N', 0, 16.14, y, y + 0.035, 0, 0.02, 0xbfa982], ['E', 0, 9.6, y, y + 0.035, 0, 0.02, 0xbfa982]]), ['N', 0.7, 7.1, 2.95, 4.05, 0, 0.07, 0x2d2b29], ['E', 0.2, 8, 2.95, 4.05, 0, 0.07, 0x2d2b29], ['N', 0.75, 3.5, -0.8, 0.95, 0, 0.05, 0xcdb88c],
    ['N', 4.9, 6.6, 7.6, 7.75, 0, 0.55, 0xe9dcc0], ['N', 10.4, 12.1, 7.6, 7.75, 0, 0.55, 0xe9dcc0], ['E', 4, 5.5, 7.6, 7.75, 0, 0.55, 0xe9dcc0], ['N', 7.5, 9.05, 2.5, 4, 0, 0.06, 0xcab48a], ['N', 7.8, 8.7, 2.8, 3.8, 0, 0.08, 0x3a3630],
    ['E', 2.4, 3.1, 5.05, 5.65, 0.05, 0.4, 0xdedcd6],
  ],
  sweeps: [{ path: [['E', 0], ['E'], ['N', 8.9]], col: IRON, profile: [[0, 4.12], [2, 4], [2.02, 4.14], [0, 4.26]] }, { path: [['E', 0], ['E'], ['N', 15.9]], col: 0xe4e0d8, profile: [[0, 4.4], [0.95, 4.5], [1, 4.68], [0, 4.7]] }, { path: [['E', 0], ['E'], ['N', 16.1]], col: 0xeadcc0, profile: [[0, 8.15], [0.3, 8.25], [0.34, 8.45], [0, 8.5]] },
    ...[['E', 0.12], ['E', 8.6], ['N', 0.35], ['N', 7.2]].map(([f, u]) => ({ path: [[f, u], [f, u + 0.07]], col: IRON, profile: [[0, 3.1], [0.35, 3.75], [1.2, 3.98], [1.2, 4.05], [0, 4.1]] }))],
  rails: [['E', 0, 10.35, 4.7, 0.95, 0.93, 'bars', 0x2d3034], ['N', -0.76, 15.9, 4.7, 0.95, 0.93, 'bars', 0x2d3034], ['E', 0, 11.2, 3.78, 0.28, 1.95, 'ornate', IRON], ['N', -1.6, 8.9, 3.78, 0.28, 1.95, 'ornate', IRON]],
  boards: [['N', 0.75, 3.35, 3.2, 3.85, 0.09, 'grill', 0.3], ['N', 3.4, 4.65, 2.9, 4.1, 0.11, 'sultan', 0.3], ['N', 4.75, 7.05, 3.2, 3.85, 0.09, 'cooked', 0.3], ['E', 0.35, 3, 3.2, 3.85, 0.09, 'grill', 0.3], ['E', 3.4, 4.8, 2.9, 4.1, 0.11, 'sultan', 0.3], ['E', 5.2, 7.85, 3.2, 3.85, 0.09, 'cooked', 0.3], ['N', 0.75, 3.5, 0.98, 2.7, 0.07, 'counter', 0.4], ['N', 4.5, 7.05, 0.5, 2.85, 0.07, 'doner', 0.2], ['N', 9.6, 12.2, 2.95, 4.15, 0.12, 'hair', 0.2], ['N', 9.75, 11.7, 2.78, 2.95, 0.12, 'thin'],
    ...[[2.1, 'louvres'], [5.75, 'ajar'], [8.6, 'ajar'], [11.25, 'ajar'], [14.1, 'louvres']].map(([u, p]) => ['N', u - 0.6, u + 0.6, 4.78, 7.15, 0.05, p]), ...[[1.7, 'ajar'], [4.75, 'ajar'], [7.6, 'louvres']].map(([u, p]) => ['E', u - 0.6, u + 0.6, 4.78, 7.15, 0.05, p])],
  pictures: kept({ grill: [270, 68, ribbon('ΨΗΤΟΠΩΛΕΙΟΝ')], cooked: [250, 68, ribbon('ΜΑΓΕΙΡΕΙΟΝ')], sultan: [140, 126, sultan], counter: [270, 170, counter], doner: [260, 230, doner], hair: [260, 120, hair], thin: plate(200, 18, '#b0262c', [['ΑΝΔΡΙΚΟ  ΓΥΝΑΙΚΕΙΟ  ΠΑΙΔΙΚΟ', 0.54, 'plain', 12, '#fff']]), louvres: [72, 140, louvres], ajar: [72, 140, ajar] }),
  glows: [['N', 2, 1.3, 2.8, 2.8, 2, 1.1], ['E', 6.6, 1.3, 2.8, 2.8, 2, 1.1], ['E', 1.8, 1.3, 2.6, 2.8, 2, 1.1], ['N', 10.8, 1.3, 2.4, 2, 2, 2]],
};

// ---- the pink flats behind it, of whose side one sees most
const PINK = 0xd9b9a8;
const flats = {
  name: 'acharnon-ag-meletiou flats', at: AT, seed: 13619, levels: 6, gf: 4.2, fh: 3, back: 0, first: 1, paint: PINK, slab: [0.25, 0xb9b1a8],
  ring: [[-58.6, -4.2, 1], [-31.2, 0.7, 0], [-30.2, 12.4, 2], [-37.6, 13.8, 2], [-37.7, 11, 2], [-42.4, 10.2, 2], [-42.4, 8.3, 2], [-54.6, 6.2, 2], [-54.6, 7.6, 2], [-59.3, 6.9, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[3.6, 'blind'], [12.6, 'flats', { deep: 1.4 }], [15.2, 'blind'], [24.4, 'flats', { deep: 1.4 }], [27.83, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.2, 0, 0xb3aba0]],
  panes: [['N', 1.9, 4.4, 0.1, 2.9, 0.04, SHOP, SMALL], ['N', 5.2, 8.4, 0.1, 2.9, 0.04, BIG, MARKET], ['N', 9.2, 12.4, 0.1, 2.9, 0.04, BIG, SMALL], ['N', 13.1, 14.7, 0, 2.8, 0.05, DOOR], ['N', 15.6, 19, 0.1, 2.9, 0.04, BIG, SMALL], ['N', 20, 23.4, 0.1, 2.9, 0.04, BIG, OFFICE], ...[0, 1, 2, 3, 4].map((k) => ['N', 0.5, 3.1, 4.2 + 3 * k, 7 + 3 * k, 0.03, WINDOW, 0, 1, k + 1])],
  boxes: [['N', 1.7, 4.6, 3, 3.7, 0, 0.3, 0xc9ccca], ['N', 5, 12.6, 3.05, 3.65, 0, 0.14, 0x7d8a8f]],
  boards: [['N', 5.1, 8.6, 3.1, 3.6, 0.16, 'shop', 0.1]],
  pictures: { shop: plate(260, 38, '#2f6a8c', [['MINI MARKET', 0.54, 'plain', 26, '#fff']]) },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_15': { 26900: village1, 14910: salam, 11344: bank, 13618: grill, 13619: flats } };
