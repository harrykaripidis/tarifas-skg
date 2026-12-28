// Αχαρνών and Ιουλιανού, measured on panoramas of 2022 (Mapillary 162984952771859, 401493921465108, 1296572480831792, 164049606045460, 300940235529869, 688641492447936, 1424003444712121, 148850820968172, 2143107009193565, 970041620316102, 701457887714451).
// Of the plates of offices and shops only the trade is kept, never whose they are.
import { BIG, CLOTHES, DOOR, MARKET, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-690, -1827];
/** A bay with a door to the balcony, in the wall shader. */
const BALCONY = 3;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** The same pictures with fewer pixels. They all lie on one sheet, so none may paint over its edge. */
const less = (s, all) => Object.fromEntries(Object.entries(all).map(([k, [w, h, draw]]) => [k, [Math.round(w * s), Math.round(h * s), (g) => { g.save(), g.beginPath(), g.rect(0, 0, Math.round(w * s), Math.round(h * s)), g.clip(), g.scale(s, s), draw(g, w, h), g.restore(); }]]));
const round = (path, y, deep, high, col) => ({ path, col, profile: [[0, y - 0.22], [deep, y - 0.22], [deep, y + high], [deep - 0.1, y + high], [deep - 0.1, y], [0, y]] });
/** Letters as they are sprayed: swollen, each at its own angle and half over the next. */
function sprayed(g, text, x, y, wide, size, fill, line) {
  const n = text.length, step = Math.min(wide / n, size * 0.86);
  g.lineJoin = 'round';
  for (const pass of [0, 1]) [...text].forEach((c, k) => {
    g.save(), g.translate(x + (k - (n - 1) / 2) * step, y + (k % 2 ? -1 : 1) * size * 0.08), g.rotate(((k * 7) % 5 - 2) * 0.09), g.scale(1.12, 1.3 + 0.12 * (k % 3));
    if (!pass) says(g, c, 0, 0, step * 1.3, 'fat', size, line), (g.strokeStyle = line), (g.lineWidth = size * 0.26), g.strokeText(c, 0, 0, step * 1.3);
    else (g.strokeStyle = fill), (g.lineWidth = size * 0.07), says(g, c, 0, 0, step * 1.3, 'fat', size, fill), g.strokeText(c, 0, 0, step * 1.3), (g.fillStyle = 'rgba(255,255,255,.28)'), g.fillRect(-step * 0.3, -size * 0.3, step * 0.16, size * 0.07);
    g.restore();
  });
}
function scrawl(g, w, h, seed, cols, many = w / 24) {
  const r = dice(seed);
  g.lineCap = 'round', g.lineJoin = 'round';
  for (let k = 0; k < many; k++) {
    let x = w * r(), y = h * (0.1 + 0.85 * r());
    (g.strokeStyle = cols[k % cols.length]), (g.lineWidth = 2 + 2 * r()), g.beginPath(), g.moveTo(x, y);
    for (let q = 0; q < 5; q++) g.quadraticCurveTo(x + 22 * (r() - 0.3), y + 34 * (r() - 0.5), (x += 12 * r()), (y += 16 * (r() - 0.5)));
    g.stroke();
  }
}

// ---- CLICK
const PINK = 0xd8b4a6, COAL = 0x17181a;
function click(g, w, h) {
  ground(g, w, h, '#17181a');
  const k = h / 100;
  // wide, fat letters, and the i a small one with its dot
  g.save(), g.translate(w / 2, 0), g.scale(2.1, 1.12), says(g, 'CL', -46 * k, 36 * k, 200, 'plain', 56 * k, '#dcdcda', 900), says(g, 'i', -2 * k, 34 * k, 60, 'plain', 56 * k, '#dcdcda', 900), says(g, 'CK', 45 * k, 36 * k, 200, 'plain', 56 * k, '#dcdcda', 900), g.restore();
  says(g, 'FASHION STORE', w / 2, 81 * k, w * 0.8, 'plain', 31 * k, '#dcdcda', 500);
}
/** Dummies in a dark window. */
function dummies(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#1d2122'), f.addColorStop(0.5, '#333938'), f.addColorStop(1, '#202322'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#f4f3ea'), g.fillRect(6, 10, w - 12, 4), (g.fillStyle = '#6d7674');
  for (const x of [0.14, 0.4, 0.7, 0.9]) g.fillRect(w * x, h * 0.2, 18, 3);
  // clothes on rails behind them
  const r = dice(21);
  for (let x = 8; x < w - 8; x += 7) (g.fillStyle = ['#3c4650', '#4f3f3d', '#46504a', '#59544c'][Math.floor(4 * r())]), g.fillRect(x, h * 0.4, 6, h * (0.18 + 0.06 * r()));
  for (const [x, top, legs, skin] of [[34, '#2f456b', '#8d8674', '#cdbba6'], [88, '#dcdad3', '#24344f', '#d8cbb9'], [142, '#6b2730', '#1b1d20', '#cdbba6'], [190, '#c98f9e', '#d8cbb9', '#d8cbb9'], [232, '#3a5a4a', '#2a2c30', '#cdbba6']]) {
    const t = h * 0.36;
    (g.fillStyle = skin), g.beginPath(), g.ellipse(x, t - 17, 8, 11, 0, 0, 7), g.fill(), g.fillRect(x - 3, t - 9, 6, 10);
    (g.fillStyle = legs), g.beginPath(), g.moveTo(x - 13, t + 66), g.lineTo(x + 13, t + 66), g.lineTo(x + 13, h * 0.9), g.lineTo(x + 4, h * 0.9), g.lineTo(x, t + 84), g.lineTo(x - 4, h * 0.9), g.lineTo(x - 13, h * 0.9), g.fill();
    (g.fillStyle = top), g.beginPath(), g.moveTo(x - 8, t - 1), g.lineTo(x + 8, t - 1), g.lineTo(x + 19, t + 8), g.lineTo(x + 23, t + 56), g.lineTo(x + 16, t + 57), g.lineTo(x + 13, t + 24), g.lineTo(x + 14, t + 72), g.lineTo(x - 14, t + 72), g.lineTo(x - 13, t + 24), g.lineTo(x - 16, t + 57), g.lineTo(x - 23, t + 56), g.lineTo(x - 19, t + 8), g.fill();
    (g.fillStyle = 'rgba(0,0,0,.28)'), g.fillRect(x - 1, t + 4, 2, 66);
  }
  for (let x = 6; x < w; x += 34) (g.fillStyle = ['#d9d9d5', '#7fc9b6', '#a93d35', '#3b4254'][Math.floor(4 * r())]), g.fillRect(x, h * 0.93, 22, 9);
  (g.fillStyle = 'rgba(200,220,220,.1)'), g.beginPath(), g.moveTo(w * 0.55, 0), g.lineTo(w * 0.8, 0), g.lineTo(w * 0.5, h), g.lineTo(w * 0.25, h), g.fill();
}
const CL = [1, 2, 3, 4].map((k) => 4.9 + 3.05 * (k - 1));
const fashion = {
  name: 'acharnon-ioulianou click', at: AT, seed: 18519, levels: 6, gf: 4.9, fh: 3.05, back: 1, first: 1, paint: PINK, slab: [0.2, 0xd9cfc6],
  ring: [[33.9, 12.3, 0], [31.9, 24.9, 2], [20, 23.1, 2], [19.5, 26, 0], [6.8, 24.1, 1], [7.8, 7.9, 1]],
  frames: { A: { wall: 4 }, I: { wall: 5 } },
  storeys: { 4: [[0.8, 'blind'], [3.8, 'flats', { deep: 1.1 }], [6.6, 'blind'], [13.2, 'flats', { deep: 1.3 }], [16.23, 'blind']], 5: [[1, 'blind'], [6.7, 'flats', { deep: 1.3 }], [9.4, 'blind'], [20.4, 'flats', { deep: 1.3 }], [26.47, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.9, 0, COAL], ['I', 13.3, null, -0.8, 4.9, 0, COAL], ['I', 0, 13.3, -0.8, 4.9, 0, 0xcdb79f]],
  panes: [
    ...CL.flatMap((y, k) => [['A', 4.3, 6.1, y, y + 3.05, 0.03, WINDOW, 0, 1, 1 + k], ['A', 13.7, 15.5, y, y + 3.05, 0.03, WINDOW, 0, 1, 1 + k], ['I', 7.1, 8.9, y, y + 3.05, 0.03, WINDOW, 0, 1, 1 + k], ['I', 22.2, 24, y, y + 3.05, 0.03, WINDOW, 0, 1, 1 + k]]),
    ['A', 12.6, 15.8, 0.1, 2.85, 0.05, BIG, CLOTHES], ['I', 11, 12.9, 0, 2.8, 0.05, DOOR], ['I', 5.4, 7.2, 0.1, 2.7, 0.05, BIG, CLOTHES], ['I', 2.9, 5, 0, 2.7, 0.05, DOOR], ['I', 0.4, 2.5, 0.2, 2.7, 0.05, SHOP, SMALL],
  ],
  boxes: [
    // the black board leans out over the windows
    ['A', 0, 12.2, 3.5, 4.86, 0, 0.32, COAL], ['I', 13.35, 26.47, 3.5, 4.86, 0, 0.32, COAL],
    ...[[0, 0.6], [2.8, 3.4], [6, 6.7], [8.8, 9.5], [11.4, 12.4], [15.8, 16.23]].map(([a, z]) => ['A', a, z, -0.8, 3.5, 0, 0.16, COAL]), ...[[13.35, 13.75], [16.6, 17.15], [19.4, 19.95], [24, 26.47]].map(([a, z]) => ['I', a, z, -0.8, 3.5, 0, 0.16, COAL]),
    ['A', 0.6, 11.4, -0.8, 0.3, 0, 0.12, 0xa79c92], ['I', 13.7, 24, -0.8, 0.3, 0, 0.12, 0xa79c92],
    ['A', 12.5, 13.3, 3.7, 4.8, 0, 0.45, 0xcfcdc6], ['A', 15.4, 16.2, 3.7, 4.8, 0, 0.45, 0xcfcdc6],
    ['I', 10.7, 11, -0.8, 4.4, 0, 0.12, 0xdccbb2], ['I', 12.95, 13.3, -0.8, 4.4, 0, 0.12, 0xdccbb2], ['I', 7.2, 7.45, -0.8, 4.4, 0, 0.1, 0xb8a38a], ['I', 5, 5.35, -0.8, 4.4, 0, 0.1, 0xb8a38a],
    // the frame for a sign on the roof
    ...[1.5, 5, 8.5, 12].map((u) => ['A', u, u + 0.06, 18.1, 20.6, -0.9, -0.84, 0x77736e]), ['A', 1.5, 12, 20.5, 20.58, -0.9, -0.84, 0x77736e],
  ],
  hedges: [],
  sweeps: [{ path: [['I', 0], ['I'], ['A', null]], col: 0xcfc4bb, profile: [[0, 16.88], [1.35, 16.88], [1.35, 17.12], [0, 17.12]] }],
  rails: [['I', 0, 27.8, 17.1, 0.95, 1.32, 'bars', 0xe6e1db], ['A', -1.3, 16.2, 17.1, 0.95, 1.32, 'bars', 0xe6e1db]],
  cloths: [['I', 12.6, 20, 10.7, 1.6, 0.6, 0xc9bfae]],
  boards: [...[[0.6, 2.8], [3.4, 6], [6.7, 8.8], [9.5, 11.4]].map(([a, z]) => ['A', a, z, 0.3, 3.45, 0.06, 'dummies', 0.35]), ...[[13.75, 16.6], [17.15, 19.4], [19.95, 24]].map(([a, z]) => ['I', a, z, 0.3, 3.45, 0.06, 'dummies', 0.35]),
    ['A', 2.2, 7, 3.55, 4.82, 0.34, 'click', 0.3], ['I', 17.4, 22.2, 3.55, 4.82, 0.34, 'click', 0.3], ['A', 13.35, 15.35, 2.9, 3.65, 0.2, 'click', 0.2], ['I', 7.5, 10.65, 2.95, 4.1, 0.06, 'phones', 0.2], ['I', 7.5, 10.65, 0.1, 2.9, 0.06, 'shelves', 0.3], ['I', 11, 12.9, 3.3, 4.3, 0.06, 'vents']],
  pictures: less(0.8, {
    click: [480, 127, click], dummies: [260, 300, dummies],
    phones: [320, 117, (g, w, h) => { ground(g, w, h, '#3f9fc0'); const r = dice(4); for (let k = 0; k < 15; k++) (g.fillStyle = ['#e4e14a', '#e9f3f6', '#d14a44', '#2a6ea2'][k % 4]), g.fillRect(w * r(), h * r() * 0.8, 34, 20); (g.fillStyle = 'rgba(240,250,250,.85)'), g.fillRect(w * 0.2, h * 0.3, w * 0.6, h * 0.42), says(g, 'PHONES · SERVICE', w / 2, h * 0.52, w * 0.56, 'plain', 27, '#1f5f86'); }],
    shelves: [280, 250, (g, w, h) => { ground(g, w, h, '#50585a'); const r = dice(6); for (let y = 24; y < h; y += 30) { (g.fillStyle = '#c9d0cf'), g.fillRect(0, y + 20, w, 3); for (let x = 4; x < w; x += 15) (g.fillStyle = ['#e9ecec', '#4b86a8', '#d9a34a', '#b5423c', '#2b2e33', '#7fb27a'][Math.floor(6 * r())]), g.fillRect(x, y + 2 + 6 * r(), 11, 18); } (g.fillStyle = '#2b2d2e'), g.fillRect(w / 2 - 3, 0, 6, h); }],
    vents: [120, 63, (g, w, h) => { ground(g, w, h, '#cdb79f'), (g.fillStyle = '#4e4740'); for (let x = 6; x < w - 4; x += 9) g.fillRect(x, 6, 4.5, h - 12); }],
  }),
  glows: [['A', 3.5, 1.3, 3.6, 2.6, 2.6, 2.4], ['A', 9, 1.3, 3.2, 2.6, 2.6, 2.4], ['I', 18, 1.3, 4, 2.6, 2.6, 2.4]],
};

// ---- the gas shop in red
const CREAM = 0xccb795, RED = 0xb01c26, LEAD = 0x5d6163;
const RY = [1, 2, 3, 4, 5].map((k) => 4.1 + 3 * (k - 1));
const gas = {
  name: 'acharnon-ioulianou gas', at: AT, seed: 19683, levels: 6, gf: 4.1, fh: 3, back: 0, first: 1, paint: CREAM, slab: [0.24, 0xb9aa92],
  ring: [[-33.5, 4.6, 1], [-9.7, 6.3, 1], [-10.7, 19.6, 0], [-34.5, 17.8, 0]],
  frames: { I: { wall: 0 }, A: { wall: 1 } },
  storeys: { 0: [[5.6, 'flats', { deep: 1.3 }], [8.6, 'blind'], [13.2, 'flats', { deep: 1.3 }], [16.2, 'blind'], [22.8, 'flats', { deep: 1.3 }], [23.86, 'blind']], 1: [[4.5, 'flats', { deep: 1.3 }], [7.5, 'blind'], [13.34, 'flats', { deep: 1.3 }]] },
  plain: [['I', 0, 5.3, -0.8, 4.1, 0, LEAD], ['I', 5.3, null, -0.8, 4.1, 0, 0xb39c78], ['A', 5.4, null, -0.8, 4.1, 0, LEAD], ['A', 0, 5.4, -0.8, 4.1, 0, 0xa3917a]],
  panes: [
    ...RY.flatMap((y, k) => [['I', 6.2, 8, y, y + 3, 0.03, WINDOW, 0, 1, 1 + k], ['I', 13.8, 15.6, y, y + 3, 0.03, WINDOW, 0, 1, 1 + k], ['A', 5.1, 6.9, y, y + 3, 0.03, WINDOW, 0, 1, 1 + k]]),
    ...[7.4, 10, 12.4, 14.6].map((u) => ['I', u - 0.8, u + 0.8, 1.1, 3.8, 0.04, WINDOW, 0, 1, 1]), ['I', 17.4, 20, 0.1, 2.8, 0.05, BIG, SMALL], ['I', 20.6, 23.2, 0.1, 2.8, 0.05, BIG, MARKET],
    ['A', 0.2, 2.4, 0.1, 2.8, 0.05, BIG, SMALL], ['A', 2.9, 4.6, 0, 2.8, 0.05, DOOR],
  ],
  boxes: [
    ['I', 0, 5.3, 2.95, 3.75, 0, 0.35, RED], ['A', 5.4, 13.34, 2.95, 3.75, 0, 0.35, RED],
    ...[[0, 0.5], [2.4, 3.1], [5, 5.35]].map(([a, z]) => ['I', a, z, -0.8, 2.95, 0, 0.12, LEAD]), ...[[5.4, 5.8], [8.1, 8.7], [11.3, 12.2], [13, 13.34]].map(([a, z]) => ['A', a, z, -0.8, 2.95, 0, 0.12, LEAD]),
    ['A', 2.45, 2.85, -0.8, 3.4, 0, 0.12, 0xb9aa92], ['A', 4.65, 5.05, -0.8, 3.4, 0, 0.12, 0xb9aa92], ['A', 2.45, 5.05, 2.85, 3.1, 0, 0.16, 0xb9aa92],
    ['I', 5.7, 6.4, 2.6, 3.3, 0, 0.4, 0xc9c6bd],
  ],
  sweeps: [{ path: [['A', 0], ['A'], ['I', null]], col: 0xb0a18a, profile: [[0, 19], [1.35, 19.1], [1.37, 19.35], [0, 19.4]] }],
  cloths: [['A', 7.7, 13.6, 6.75, 1.75, 1.45, 0x2f6a62], ['A', 0.2, 4.3, 6.75, 1.75, 1.45, 0x2f6a62], ['I', -0.3, 5.4, 6.75, 1.75, 1.45, 0x2f6a62], ['I', 0.2, 5.4, 9.8, 1.6, 0.9, 0x2f6a62], ['A', 0.2, 4.3, 12.8, 1.7, 0.9, 0xc9bda6], ['A', 7.7, 13.2, 15.8, 1.7, 0.8, 0xc9bda6], ['I', 16.6, 22.4, 9.8, 1.6, 0.9, 0xcfc4b0], ['I', 17, 23, 3.7, 1.5, 0.8, 0xb7a68c]],
  boards: [['I', 0.05, 1.05, 3, 3.72, 0.37, 'mark', 0.4], ['I', 1.1, 5.25, 3, 3.72, 0.37, 'gases', 0.35], ['A', 9.4, 10.3, 2.75, 3.95, 0.4, 'plate', 0.4], ['A', 5.5, 9.3, 3, 3.72, 0.37, 'gases', 0.35],
    ['I', 0.5, 2.4, 0.3, 2.9, 0.06, 'stoves', 0.25], ['I', 3.1, 5, 0.3, 2.9, 0.06, 'stoves', 0.25], ['A', 5.8, 8.1, 0.3, 2.9, 0.06, 'stoves', 0.25], ['A', 8.7, 11.3, 0.3, 2.9, 0.06, 'stoves', 0.25], ['A', 12.2, 13, 0.3, 2.9, 0.06, 'stoves', 0.25],
    ['I', 5.35, 5.7, 0.2, 2.5, 0.08, 'down'], ['I', 5.75, 9.1, 0, 1.95, 0.07, 'tag'], ['I', 9.2, 14.6, 0, 1.05, 0.06, 'words'], ['A', 10.4, 12.9, 10.3, 11.15, 1.4, 'child']],
  pictures: less(0.9, {
    mark: [100, 72, (g, w, h) => { ground(g, w, h, '#e9e4e0'), (g.fillStyle = '#c01f2a'), g.fillRect(5, 5, w - 10, h - 10), says(g, 'Coral', w / 2, h * 0.38, 70, 'plain', 25, '#fff'), says(g, 'GAS', w / 2, h * 0.7, 60, 'plain', 18, '#fff'); }],
    gases: [420, 73, (g, w, h) => { ground(g, w, h, '#b01c26'), says(g, 'ΥΓΡΑΕΡΙΑ', w * 0.5, h * 0.5, w * 0.4, 'plain', 34, '#f0e9e6'); }],
    plate: [96, 128, (g, w, h) => { ground(g, w, h, '#e7e4e0'), (g.fillStyle = '#c01f2a'), g.fillRect(7, 7, w - 14, h * 0.66), says(g, 'Coral', w / 2, h * 0.28, 74, 'plain', 28, '#fff'), says(g, 'GAS', w / 2, h * 0.52, 60, 'plain', 21, '#fff'), says(g, 'υγραέριο', w / 2, h * 0.86, 76, 'plain', 16, '#3a3a3c'); }],
    stoves: [240, 270, (g, w, h) => { ground(g, w, h, '#2b2c2e'); (g.fillStyle = '#d6d3cd'); for (const y of [0.66, 0.72]) g.fillRect(0, h * y, w, 7); (g.fillStyle = '#b9252d'), g.fillRect(w * 0.06, h * 0.3, w * 0.3, 20), g.fillRect(w * 0.06, h * 0.82, w * 0.3, 18), says(g, 'Coral GAS', w * 0.21, h * 0.3 + 11, 62, 'plain', 13, '#fff'), says(g, 'Coral GAS', w * 0.21, h * 0.82 + 10, 62, 'plain', 13, '#fff'); (g.fillStyle = '#e4e2dc'), g.fillRect(w * 0.56, h * 0.24, 44, 60); for (let k = 0; k < 4; k++) (g.fillStyle = ['#c9cccd', '#3a5f8c', '#c9cccd', '#a93a30'][k]), g.beginPath(), g.ellipse(w * (0.14 + 0.24 * k), h * 0.56, 17, 23, 0, 0, 7), g.fill(); (g.strokeStyle = 'rgba(160,160,156,.4)'), (g.lineWidth = 1.5); for (let k = -h; k < w; k += 17) g.beginPath(), g.moveTo(k, 0), g.lineTo(k + h, h), g.moveTo(k + h, 0), g.lineTo(k, h), g.stroke(); }],
    down: [34, 220, (g, w, h) => { ground(g, w, h, '#b01c26'), g.save(), g.translate(w / 2, h / 2), g.rotate(-Math.PI / 2), says(g, 'Coral GAS', 0, 0, h * 0.85, 'plain', 24, '#fff'), g.restore(); }],
    tag: [330, 192, (g, w, h) => { ground(g, w, h, '#a78f6d'), (g.fillStyle = '#a82a33'); for (let k = 0; k < 30; k++) { const r = dice(k * 97 + 5); g.beginPath(), g.ellipse(w * r(), h * r(), 32, 26, 0, 0, 7), g.fill(); } sprayed(g, 'VHF', w * 0.5, h * 0.54, w * 0.86, 112, '#aeb7b4', '#24383a'); }],
    words: [430, 84, (g, w, h) => { ground(g, w, h, '#b39c78'), scrawl(g, w, h, 5, ['rgba(60,52,44,.7)'], 16); }],
    child: [210, 72, (g, w, h) => { ground(g, w, h, '#e9e5e0'), (g.fillStyle = '#c9343c'), g.fillRect(18, 26, 34, 12), g.fillRect(29, 15, 12, 34), says(g, 'ΠΑΙΔΙΑΤΡΟΣ', w * 0.62, h * 0.52, w * 0.62, 'plain', 27, '#b5323a'); }],
  }),
  glows: [['I', 2.6, 1.2, 3, 1.9, 1.7, 1.5], ['A', 9, 1.2, 3.2, 1.9, 1.7, 1.5]],
};

// ---- the taverna ο Σπεσιαλίστας, and the block over it
const BUFF = 0xe2cf98, CHALK = 0xd3cdc0, TAUPE = 0x8c7f74;
const SY = [1, 2, 3, 4, 5].map((k) => 5.1 + 3.05 * (k - 1));
/** The stone with a labyrinth in relief that goes up beside the balconies: 3.1 m by 3.05 m. */
function maze(g, w, h) {
  ground(g, w, h, '#8f8b84');
  const r = dice(5), q = w / 12;
  for (let y = 0; y < 12; y++) for (let x = 0; x < 12; x++) {
    const X = x * q, Y = (y * h) / 12, a = r() < 0.5;
    (g.fillStyle = '#6a6660'), a ? g.fillRect(X, Y, q * 1.5, 4) : g.fillRect(X, Y, 4, q * 1.5), (g.fillStyle = '#b3aea5'), a ? g.fillRect(X, Y + 4, q * 1.5, 2) : g.fillRect(X + 4, Y, 2, q * 1.5);
  }
}
const special = (at) => (g, w, h) => {
  // the red board, cut below in an arch, with the dark door under it
  ground(g, w, h, '#1d1c1c');
  const f = g.createRadialGradient(w * 0.4, h * 0.75, 5, w * 0.4, h * 0.75, w * 0.6); f.addColorStop(0, '#6a5136'), f.addColorStop(1, '#1d1c1c'), (g.fillStyle = f), g.fillRect(0, h * 0.38, w, h);
  for (let k = 0; k < 7; k++) (g.fillStyle = '#e8b45e'), g.beginPath(), g.arc(w * (0.1 + 0.1 * k), h * (0.6 + 0.05 * (k % 2)), 4, 0, 7), g.fill();
  (g.fillStyle = '#4b7a48'); for (let k = 0; k < 24; k++) { const r = dice(k * 31 + 7); g.beginPath(), g.ellipse(w * (0.05 + 0.5 * r()), h * (0.88 + 0.1 * r()), 15, 5, r() * 3, 0, 7), g.fill(); }
  (g.fillStyle = '#c8322c'), g.fillRect(w * 0.08, h * 0.52, w * 0.4, 5), says(g, 'www.specialistas.gr', w * 0.28, h * 0.49, w * 0.4, 'plain', 15, '#e8564c');
  (g.fillStyle = '#55161f'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w, 0), g.lineTo(w, h * 0.46), g.quadraticCurveTo(w * 0.62, h * 0.33, w * 0.3, h * 0.33), g.quadraticCurveTo(w * 0.12, h * 0.33, 0, h * 0.4), g.fill();
  // the column leans
  (g.fillStyle = '#e2cf98'), g.beginPath(), at ? (g.moveTo(w * 0.02, h * 0.33), g.lineTo(w * 0.2, h * 0.33), g.lineTo(w * 0.27, h), g.lineTo(0, h)) : (g.moveTo(w * 0.82, h * 0.38), g.lineTo(w, h * 0.44), g.lineTo(w, h), g.lineTo(w * 0.62, h)), g.fill();
  says(g, 'ο Σπεσιαλίστας', w * 0.5, h * 0.19, w * 0.8, 'brush', 54, '#e9e4dc');
};
const taverna = {
  name: 'acharnon-ioulianou taverna', at: AT, seed: 17858, levels: 6, gf: 5.1, fh: 3.05, back: 0, first: 9, paint: TAUPE,
  ring: [[-25.9, -19.7, 2], [-17.4, -19.2, 2], [-17.2, -22.2, 0], [-8.8, -21.7, 1], [-9.9, -4.2, 1], [-26.8, -5.3, 0]],
  frames: { A: { wall: 3 }, I: { wall: 4 } },
  storeys: { 3: [[1.8, 'blind', { tint: 0xb9a68f }], [4.9, 'blind'], [15.8, 'blind'], [17.53, 'blind', { tint: 0xa3917e }]], 4: [[16.94, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.1, 0, 0x8d8273], ['I', 0, null, -0.8, 5.1, 0, CHALK]],
  panes: [
    ...SY.flatMap((y, k) => [['A', 0.1, 1.7, y, y + 3.05, 0.03, WINDOW, 0, 1, 1 + k], ['A', 5.2, 15.6, y, y + 3.05, 0.03, BALCONY, 0, 4, 1 + k], ['I', 0.6, 15.6, y, y + 3.05, 0.03, BALCONY, 0, 5, 1 + k]]),
    ['A', 8.3, 11.4, 0.1, 2.9, 0.05, BIG, MARKET, 1], ['A', 16, 17.2, 0, 3, 0.05, DOOR], ['I', 1.6, 3.8, 0.1, 2.5, 0.05, BIG, SMALL], ['I', 7.3, 8.6, 0, 2.6, 0.05, DOOR],
  ],
  boxes: [
    ['A', 5, 5.6, -0.8, 4.7, 0, 0.12, 0xcfc8ba], ['A', 7.7, 8.2, -0.8, 4.7, 0, 0.14, 0xcfc8ba], ['A', 11.45, 11.75, -0.8, 4.7, 0, 0.12, 0x5b1c20], ['A', 15.5, 15.8, -0.8, 4.7, 0, 0.12, 0x9c8a78], ['A', 17.2, 17.53, -0.8, 5.1, 0, 0.12, 0x9c8a78],
    ['A', 8.2, 11.4, 2.95, 3.5, 0, 0.3, 0x8c1f22], ['A', 5.65, 7.65, 2.35, 2.85, 0, 0.16, 0x1e4a45],
    // the grey box of louvres
    ['I', 7, 11.2, 2.7, 5, 0, 0.35, 0x74777a], ['I', 11.2, 11.7, -0.8, 4.9, 0, 0.3, BUFF], ['I', 1.1, 4.25, 2.55, 3.75, 0, 0.28, 0xe9e2c4], ['I', 0.9, 1.4, -0.8, 5, 0, 0.12, 0xa89f90], ['I', 4.0, 4.4, -0.8, 5, 0, 0.12, 0xa89f90], ['I', 6.8, 7.1, -0.8, 2.7, 0, 0.12, 0x5a5650],
    ['I', 16.5, 16.94, -0.8, 5.1, 0, 0.1, CHALK],
    // the sheet over the tables
    ['A', -0.6, 16.6, 4.6, 4.66, 1.56, 2.7, 0xb7b0a6],
    // what stands on the roof
    ['A', 4, 17, 20.4, 20.7, -4, 1.4, 0x9b9287], ...[4.4, 8.4, 12.4, 16.4].map((u) => ['A', u, u + 0.2, 20.7, 22.6, -1.4, -1.2, 0xa9a197]), ['A', 4, 17, 22.6, 22.85, -4.5, 0.7, 0x8f867b],
  ],
  sweeps: [
    { path: [['I', 0], ['I'], ['A', null]], col: 0xcac3b7, profile: [[0, 4.86], [1.55, 4.86], [1.55, 5.14], [0, 5.14]] },
    ...SY.slice(1).flatMap((y) => [round([['A', 4.9], ['A', 15.8]], y, 1.4, 0.16, 0xc3bbaf), { path: [['I', 0], ['I', 16.9]], col: 0xe0dcd3, profile: [[0, y - 0.22], [1.45, y - 0.22], [1.45, y + 0.14], [0, y + 0.14]] }]),
    { path: [['I', 0], ['I'], ['A', 4]], col: 0xcac3b7, profile: [[0, 20.15], [1.45, 20.2], [1.45, 20.5], [0, 20.5]] },
  ],
  rails: [['A', -1.5, 17.5, 5.14, 0.95, 1.5, 'bars', 0x8d8a85], ['I', 0, 18.4, 5.14, 0.95, 1.5, 'bars', 0x8d8a85], ...SY.slice(1).flatMap((y) => [['A', 4.9, 15.8, y + 0.14, 0.85, 1.36, 'bars', 0x77726c], ['I', 2.6, 16.9, y + 0.14, 0.85, 1.4, 'bars', 0x9a958d]])],
  cloths: [['A', 8.6, 15.6, 8.05, 1.9, 1.7, 0xb0a797], ['A', 5, 10.2, 11.1, 1.9, 1.5, 0xb0a797], ['A', 10.3, 15.6, 11.1, 1.9, 1.5, 0xb0a797], ['A', 5, 8.6, 17.2, 1.9, 1.2, 0xb0a797], ['I', 11.6, 16.9, 11.1, 2, 1.4, 0xd9cfb8], ['I', 7, 16.9, 14.15, 1.9, 0.8, 0xd9cfb8], ['I', 12, 16.9, 17.2, 1.8, 0.6, 0xd9cfb8]],
  hedges: [['A', 0.4, 1.6, 1.9, 0.9], ['A', 5.4, 7.8, 1.6, 0.9], ['I', 13.2, 14.6, 1.1, 0.8], ['I', 15.6, 17, 2, 0.9]],
  boards: [
    ...SY.map((y) => ['A', 1.8, 4.9, y, y + 3.05, 0.1, 'maze']), ['I', 12.6, 16.5, 0, 4.85, 0.06, 'right', 0.1], ['A', 0.9, 4.95, 0, 4.7, 0.06, 'left', 0.1],
    ['I', 1.12, 4.23, 2.57, 3.73, 0.3, 'paint', 0.1], ['I', 4.4, 6.8, 2.85, 5, 0.05, 'lattice'], ['I', 4.4, 6.8, 0, 2.8, 0.05, 'orange'], ['I', 7.05, 9, 2.75, 4.95, 0.37, 'louvre'], ['I', 8.7, 11.15, 0, 2.68, 0.05, 'porthole', 0.05], ['A', 5.65, 7.65, 2.95, 4.7, 0.05, 'porthole', 0.05],
    ['A', 5.68, 7.62, 2.37, 2.83, 0.18, 'neon', 0.7], ['A', 8.25, 11.35, 2.97, 3.48, 0.32, 'kostas', 0.2], ['A', 11.78, 15.48, 3.3, 4.75, 0.08, 'dishes', 0.35], ['A', 11.78, 15.48, 2.72, 3.28, 0.1, 'halima', 0.5], ['A', 11.78, 15.48, 0, 2.7, 0.06, 'grill', 0.5],
    ['I', 16.9, 18.35, 5.2, 6.35, 1.54, 'iron'], ['A', -1.45, 0, 5.2, 6.35, 1.54, 'iron'],
  ],
  pictures: less(0.66, {
    maze: [200, 197, maze], right: [370, 460, special(0)], left: [384, 446, special(1)],
    paint: [310, 115, (g, w, h) => { ground(g, w, h, '#ece6cc'), (g.fillStyle = '#27356b'), g.beginPath(), g.roundRect(14, 22, 158, 72, 12), g.fill(); for (const [k, c] of ['#d8422f', '#e8b53a', '#5fae4b'].entries()) (g.strokeStyle = c), (g.lineWidth = 6), g.beginPath(), g.arc(96, 74 + 5 * k, 62, 1.2 * Math.PI, 1.8 * Math.PI), g.stroke(); says(g, 'Vivechrom', 93, 62, 140, 'round', 27, '#fff'), says(g, "let's colour", 98, 83, 90, 'round', 14, '#fff'), says(g, 'ΧΡΩΜΑΤΑ', 240, 44, 112, 'plain', 20, '#3a4672'), says(g, 'ΣΙΔΗΡΙΚΑ · ΕΡΓΑΛΕΙΑ', 240, 70, 118, 'plain', 12, '#3a4672'); }],
    lattice: [200, 180, (g, w, h) => { ground(g, w, h, '#2f3031'), (g.strokeStyle = '#a8a69f'), (g.lineWidth = 4); for (let y = 0; y < h; y += 15) for (let x = 0; x < w; x += 15) g.strokeRect(x + 2, y + 2, 11, 11); }],
    orange: [200, 234, (g, w, h) => { ground(g, w, h, '#a39a7c'), (g.fillStyle = '#55503f'), g.fillRect(w * 0.08, h * 0.06, w * 0.84, h), (g.fillStyle = '#d18a24'), g.fillRect(w * 0.34, h * 0.26, w * 0.4, h * 0.74), (g.strokeStyle = '#a86a18'), (g.lineWidth = 3), g.strokeRect(w * 0.4, h * 0.32, w * 0.28, h * 0.26), g.strokeRect(w * 0.4, h * 0.64, w * 0.28, h * 0.26); }],
    louvre: [180, 200, (g, w, h) => { ground(g, w, h, '#4f5254'), (g.fillStyle = '#9b9d9d'); for (let y = 3; y < h; y += 9) g.fillRect(0, y, w, 4); (g.fillStyle = '#6d7072'), g.fillRect(0, h * 0.48, w, 9); }],
    porthole: [210, 230, (g, w, h) => { ground(g, w, h, '#c9c2b3'), (g.strokeStyle = 'rgba(120,110,96,.5)'), (g.lineWidth = 1.5); for (let k = 1; k < 5; k++) g.beginPath(), g.moveTo(0, (h * k) / 5), g.lineTo(w, (h * k) / 5), g.moveTo((w * k) / 5, 0), g.lineTo((w * k) / 5, h), g.stroke(); (g.fillStyle = '#7d4f22'), g.beginPath(), g.arc(w / 2, h * 0.46, 76, 0, 7), g.fill(), (g.fillStyle = '#3a2c1f'), g.beginPath(), g.arc(w / 2, h * 0.46, 64, 0, 7), g.fill(), (g.fillStyle = '#c08a45'), g.fillRect(w / 2 - 46, h * 0.46 - 32, 42, 66), g.fillRect(w / 2 + 4, h * 0.46 - 32, 42, 66), (g.fillStyle = '#5d4124'), g.fillRect(w / 2 - 39, h * 0.46 - 24, 28, 50), g.fillRect(w / 2 + 11, h * 0.46 - 24, 28, 50); }],
    neon: [194, 46, (g, w, h) => { ground(g, w, h, '#1e4a45'), says(g, 'specialistas', w / 2, h * 0.5, w * 0.86, 'round', 27, '#cfeee4'); }],
    kostas: [310, 51, (g, w, h) => { ground(g, w, h, '#d9d2c6'), (g.fillStyle = '#c22a2b'), g.fillRect(0, 0, 58, h), g.fillRect(w - 58, 0, 58, h), says(g, 'Coca-Cola', 29, h / 2, 50, 'brush', 17, '#fff'), says(g, 'Coca-Cola', w - 29, h / 2, 50, 'brush', 17, '#fff'), says(g, 'ΨΙΛΙΚΑ  Ο ΚΩΣΤΑΣ', w / 2, h * 0.32, 180, 'slab', 20, '#8a1c22'), says(g, 'ΕΙΔΗ ΚΑΠΝΙΣΤΟΥ', w / 2, h * 0.74, 170, 'slab', 15, '#8a1c22'); }],
    dishes: [370, 145, (g, w, h) => { ground(g, w, h, '#a8481f'); const r = dice(3); for (let y = 0; y < 2; y++) for (let x = 0; x < 5; x++) { const X = w * (0.1 + 0.2 * x), Y = h * (0.3 + 0.42 * y); (g.fillStyle = '#c9872f'), g.fillRect(X - 33, Y - 27, 66, 54), (g.fillStyle = '#ede6da'), g.beginPath(), g.ellipse(X, Y, 29, 21, 0, 0, 7), g.fill(); for (let q = 0; q < 9; q++) (g.fillStyle = ['#8a3a1c', '#c96a2a', '#5f8a3a', '#e0b04a'][Math.floor(4 * r())]), g.beginPath(), g.arc(X + 34 * (r() - 0.5), Y + 24 * (r() - 0.5), 6, 0, 7), g.fill(); } (g.fillStyle = '#e4c93a'), g.fillRect(0, h * 0.94, w, h); }],
    halima: [370, 56, (g, w, h) => { ground(g, w, h, '#4c2a1e'), says(g, 'HALIMA', w / 2, h * 0.54, w * 0.86, 'slab', 58, '#d8c3a4'); }],
    grill: [370, 270, (g, w, h) => { ground(g, w, h, '#3b2219'), (g.fillStyle = '#1d1513'), g.fillRect(w * 0.12, h * 0.02, w * 0.5, h * 0.72), (g.strokeStyle = '#ff8a3a'), (g.lineWidth = 4), g.strokeRect(w * 0.13, h * 0.03, w * 0.48, h * 0.7), says(g, 'حلال', w * 0.37, h * 0.13, 90, 'plain', 30, '#ff5a3c'), says(g, 'HALAL', w * 0.37, h * 0.25, 90, 'plain', 20, '#ff5a3c'), (g.fillStyle = '#d9a24a'), g.fillRect(w * 0.15, h * 0.42, w * 0.44, h * 0.1), (g.fillStyle = '#8a3a1c'); for (let k = 0; k < 8; k++) g.fillRect(w * (0.16 + 0.054 * k), h * 0.56, 15, h * 0.13); (g.fillStyle = '#120f0f'), g.fillRect(w * 0.64, h * 0.04, w * 0.17, h), (g.fillStyle = '#c96a2a'), g.fillRect(w * 0.84, h * 0.1, w * 0.13, h * 0.3), (g.fillStyle = '#ede6da'), g.beginPath(), g.arc(w * 0.905, h * 0.25, 17, 0, 7), g.fill(), (g.fillStyle = '#c96a2a'), g.fillRect(w * 0.01, h * 0.1, w * 0.09, h * 0.34); }],
    iron: [145, 115, (g, w, h) => { ground(g, w, h, '#e8e4dd'), says(g, 'ΧΡΩΜΑΤΑ', w / 2, h * 0.17, 124, 'slab', 23, '#c43a3e'), says(g, 'ΣΙΔΗΡΙΚΑ', w / 2, h * 0.41, 124, 'slab', 23, '#c43a3e'), (g.strokeStyle = '#e0c23a'), (g.lineWidth = 6), g.beginPath(), g.moveTo(24, 66), g.quadraticCurveTo(70, 76, 112, 58), g.stroke(), says(g, 'ΙΟΥΛΙΑΝΟΥ 60', w / 2, h * 0.82, 120, 'slab', 16, '#c43a3e'); }],
  }),
  glows: [['A', 2.5, 1.5, 3.4, 2.4, 1.6, 0.9], ['A', 9.8, 1.2, 2.8, 2.2, 2, 1.7], ['A', 13.6, 1.4, 3.2, 3, 1.7, 0.8], ['I', 14, 1.4, 3, 2.4, 1.6, 0.9]],
};

// ---- the block with the accountants, the travel agent and Bangla Fashion
const FAWN = 0xb8a899, PANEL = 0xd8d6d0, ZINC = 0x8f9594;
const GY = [1, 2, 3, 4].map((k) => 5.1 + 3.05 * (k - 1));
/** Papers, hands and faces of a stock photograph, faded to pink; nobody in particular. */
function papers(g, w, h) {
  ground(g, w, h, '#cbb9b3');
  const r = dice(19);
  for (let k = 0; k < 26; k++) { g.save(), g.translate(w * r(), h * (0.2 + 0.8 * r())), g.rotate(r() - 0.5), (g.fillStyle = ['#e9e1dc', '#f2ece7', '#a8938f', '#d8c8c2', '#8a7773'][k % 5]), g.fillRect(-50, -24, 100, 48), (g.fillStyle = 'rgba(80,66,64,.35)'); for (let q = 0; q < 5; q++) g.fillRect(-42, -16 + 8 * q, 60 + 20 * r(), 1.6); g.restore(); }
  for (const x of [0.1, 0.42, 0.75]) { (g.strokeStyle = '#6d5b58'), (g.lineWidth = 7), (g.lineCap = 'round'), g.beginPath(), g.moveTo(w * x, h * 0.85), g.lineTo(w * x + 46, h * 0.25), g.stroke(); }
  (g.fillStyle = 'rgba(40,34,34,.6)'); for (const x of [0.25, 0.5, 0.75]) g.fillRect(w * x - 1.5, 0, 3, h);
}
const books = (g, w, h) => {
  ground(g, w, h, '#e4d98f');
  for (const [k, t] of ['Τήρηση Λογιστικών Βιβλίων', 'Φορολογικές Δηλώσεις', 'Εργατικά - Ασφαλιστικά', 'Μισθοδοσία - ΕΡΓΑΝΗ'].entries()) says(g, `✓ ${t}`, w * (0.22 + 0.4 * (k % 2)), h * (k < 2 ? 0.3 : 0.7), w * 0.36, 'plain', 19, '#4a4634');
  (g.fillStyle = '#23211e'), g.beginPath(), g.moveTo(w * 0.86, h), g.lineTo(w * 0.94, 0), g.lineTo(w, 0), g.lineTo(w, h), g.fill(), says(g, 'ΦΩΤΟΤΥΠΙΕΣ', w * 0.955, h * 0.6, w * 0.075, 'plain', 14, '#e4d98f');
};
const frosted = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#8f9d90'), f.addColorStop(1, '#a9b4aa'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = 'rgba(50,64,56,.6)'), g.fillRect(12, 14, w * 0.55, 6), g.fillRect(12, 28, w * 0.7, 3), g.fillRect(12, 38, w * 0.6, 3), says(g, 'ΦΟΡΟΛΟΓΙΚΑ · ΛΟΓΙΣΤΙΚΑ', w / 2, h * 0.9, w * 0.86, 'plain', 17, '#3c5046'); };
const offices = {
  name: 'acharnon-ioulianou offices', at: AT, seed: 12399, levels: 6, gf: 5.1, fh: 3.05, back: 1, first: 1, paint: FAWN, slab: [0.24, 0xdcd8d0],
  ring: [[23.5, -21, 2], [23.5, -14.2, 2], [27.1, -13.2, 0], [25.7, -2.1, 1], [9.1, -5.4, 1], [10.4, -21.8, 0]],
  frames: { I: { wall: 3 }, A: { wall: 4 } },
  storeys: { 3: [[5, 'blind', { tint: 0xcfc3b2 }], [16.92, 'flats', { deep: 1.35, tint: 0xd9d2c6 }]], 4: [[6.1, 'blind'], [16.45, 'flats', { deep: 1.35, tint: 0xc9c0b4 }]] },
  plain: [['A', 0, null, -0.8, 5.1, 0, 0x8b857c], ['I', 0, 8.9, -0.8, 5.1, 0, ZINC], ['I', 8.9, null, -0.8, 5.1, 0, 0xb5ab9c]],
  panes: [
    ...GY.flatMap((y, k) => [['A', 0.6, 2.3, y, y + 3.05, 0.03, WINDOW, 0, 1, 1 + k], ['A', 3.8, 5.6, y, y + 3.05, 0.03, WINDOW, 0, 1, 1 + k], ['I', 1.9, 3.7, y, y + 3.05, 0.03, WINDOW, 0, 1, 1 + k]]),
    ['A', 0.2, 2.6, 0.1, 2.9, 0.05, BIG, MARKET, 1], ['A', 3.4, 5.9, 0.05, 2.55, 0.05, BIG, CLOTHES, 1], ['I', 9.2, 11.8, 0, 2.9, 0.05, DOOR], ['I', 13.1, 16.6, 0.1, 2.9, 0.05, BIG, MARKET, 1], ['I', 9.2, 11.8, 3.3, 4.7, 0.05, BIG, SMALL],
  ],
  boxes: [
    ['A', 2.85, 3, 5.1, 20, 0, 0.12, 0xa59b8f],
    // white panels between the windows of the second row
    ...GY.map((y) => ['A', 3.75, 5.65, y - 0.55, y + 0.75, 0, 0.07, PANEL]),
    ['A', 3.3, 3.45, -0.8, 3.3, 0, 0.14, 0x7e1f2b], ['A', 5.85, 6.05, -0.8, 3.3, 0, 0.14, 0x7e1f2b],
    ['A', 9.25, 9.9, 3.6, 4.4, 0, 0.42, 0xcfccc4], ['A', 9.25, 9.95, 2.7, 3.4, 0, 0.42, 0xcfccc4],
    ...[[9.4, 9.85], [12.5, 12.9], [15.9, 16.45]].map(([a, z]) => ['A', a, z, -0.8, 2.4, 0, 0.14, ZINC]), ...[[0, 0.4], [4.3, 4.8], [8.45, 8.9]].map(([a, z]) => ['I', a, z, -0.8, 2.4, 0, 0.14, ZINC]),
    ['A', 9.9, 16.45, 4.72, 4.88, 0, 0.4, 0x3a3836], ['I', 0, 8.9, 4.72, 4.88, 0, 0.4, 0x3a3836],
    ['I', 8.95, 12, 2.95, 3.12, 0, 0.35, 0xd9d3c7], ['I', 12.1, 12.7, -0.8, 5, 0, 0.12, 0xc6bdae],
    ['I', 13, 16.7, 0, 0.8, 0.3, 1, 0x7d5c36],
  ],
  hedges: [],
  sweeps: [{ path: [['A', 6], ['A'], ['I', null]], col: 0xdcd8d0, profile: [[0, 17.08], [1.4, 17.08], [1.4, 17.32], [0, 17.32]] }],
  rails: [['A', 6.1, 17.8, 17.3, 0.95, 1.36, 'bars', 0xcfd1cf], ['I', -1.35, 16.9, 17.3, 0.95, 1.36, 'bars', 0xcfd1cf]],
  cloths: [['A', -0.1, 2.5, 4.4, 1.7, 1.3, 0xa9b495], ['A', 2.5, 6.6, 4.95, 1, 0.3, 0xa9b495], ['I', 12.8, 16.9, 3, 1.4, 0.8, 0xc4b8a4], ['A', 9.6, 16, 13.95, 1.8, 0.8, 0x3f8a6c], ['A', 9.4, 13.6, 10.9, 1.45, 1.6, 0x8fa79a], ['A', 6.2, 16, 16.95, 1.5, 0.35, 0x2f5a4a], ['I', 5.4, 10, 7.95, 1.45, 1.5, 0x4d7a68]],
  boards: [
    ['A', 9.95, 16.42, 3.2, 4.7, 0.12, 'papers', 0.05], ['I', 0.03, 8.87, 3.2, 4.7, 0.12, 'papers', 0.05], ['A', 9.95, 16.42, 2.42, 3.2, 0.16, 'books', 0.12], ['I', 0.03, 8.87, 2.42, 3.2, 0.16, 'books', 0.12],
    ['A', 9.9, 12.45, 0.2, 2.38, 0.06, 'frosted', 0.12], ['A', 12.95, 15.85, 0.2, 2.38, 0.06, 'frosted', 0.12], ['I', 0.45, 4.25, 0.2, 2.38, 0.06, 'frosted', 0.12], ['I', 4.85, 8.4, 0.2, 2.38, 0.06, 'frosted', 0.12],
    ['A', 6.2, 9.15, 3.05, 4.65, 0.12, 'travel', 0.25], ['A', 6.5, 9.15, 2.5, 3, 0.12, 'again', 0.15], ['A', 6.2, 9.3, 0.1, 2.45, 0.06, 'agency', 0.2],
    ['A', 3.3, 6.05, 2.58, 3.02, 0.2, 'bangla', 0.3], ['A', 3.3, 6.05, 3.45, 4.45, 0.1, 'pay', 0.1], ['A', 0.15, 2.65, 2.62, 2.95, 0.08, 'mini', 0.2],
    ['I', 13, 16.6, 3.2, 4, 0.12, 'kava', 0.2], ['I', 13.02, 16.68, 0.75, 1.5, 0.75, 'crates'], ['A', 0.2, 2.6, 0.3, 1.2, 0.35, 'crates'],
  ],
  pictures: less(0.74, {
    papers: [520, 120, papers], books: [620, 75, books], frosted: [250, 200, frosted],
    travel: [340, 184, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#25408f'), f.addColorStop(0.6, '#3a86c4'), f.addColorStop(1, '#7fc0dc'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.strokeStyle = '#e2b53a'), (g.lineWidth = 5), g.beginPath(), g.ellipse(w * 0.6, h * 0.3, 78, 26, -0.25, 3.6, 6.8), g.stroke(), says(g, 'ALL DAY TRAVEL', w * 0.44, h * 0.32, w * 0.76, 'plain', 34, '#fff'); (g.strokeStyle = '#dfe8f2'), (g.lineWidth = 2), g.beginPath(), g.arc(w * 0.92, h * 0.17, 13, 0, 7), g.stroke(), says(g, 'IATA', w * 0.92, h * 0.17, 22, 'plain', 10, '#fff');
      (g.fillStyle = '#eef2f4'), g.beginPath(), g.moveTo(26, h * 0.68), g.quadraticCurveTo(90, h * 0.55, 168, h * 0.5), g.quadraticCurveTo(182, h * 0.52, 170, h * 0.58), g.quadraticCurveTo(90, h * 0.72, 34, h * 0.75), g.fill(), g.beginPath(), g.moveTo(84, h * 0.62), g.lineTo(60, h * 0.88), g.lineTo(76, h * 0.88), g.lineTo(118, h * 0.6), g.fill(), (g.fillStyle = '#d8a23a'), g.beginPath(), g.moveTo(28, h * 0.69), g.lineTo(16, h * 0.5), g.lineTo(30, h * 0.5), g.lineTo(48, h * 0.65), g.fill();
      (g.fillStyle = '#eef2f4'), g.beginPath(), g.moveTo(206, h * 0.7), g.lineTo(322, h * 0.7), g.lineTo(308, h * 0.82), g.lineTo(218, h * 0.82), g.fill(), g.fillRect(222, h * 0.6, 82, 16), g.fillRect(238, h * 0.52, 50, 14), (g.fillStyle = '#e9e7e2'), g.fillRect(0, h * 0.92, w, h); }],
    again: [265, 50, (g, w, h) => { ground(g, w, h, '#d9dbdc'), says(g, 'ALL DAY TRAVEL', w / 2, h * 0.52, w * 0.7, 'plain', 25, '#27417f'); }],
    agency: [280, 212, (g, w, h) => { ground(g, w, h, '#25313f'), (g.fillStyle = '#27417f'), g.fillRect(w * 0.32, 6, w * 0.62, h * 0.86), says(g, 'ALL DAY TRAVEL', w * 0.63, 36, w * 0.54, 'plain', 22, '#fff'), (g.fillStyle = '#eef0ef'); for (const [x, y] of [[0.05, 0.1], [0.05, 0.32], [0.18, 0.16], [0.38, 0.3], [0.54, 0.3], [0.7, 0.3], [0.42, 0.55], [0.62, 0.55]]) g.fillRect(w * x, h * y, 30, 34); says(g, 'vueling', w * 0.15, h * 0.62, 66, 'round', 18, '#e2c33a'); (g.fillStyle = '#14191f'), g.fillRect(w * 0.28, 0, 5, h); }],
    bangla: [275, 44, (g, w, h) => { ground(g, w, h, '#9c1c28'), says(g, 'Bangla Fashion', w / 2, h * 0.54, w * 0.84, 'brush', 33, '#f3ece4'); }],
    pay: [275, 100, (g, w, h) => { ground(g, w, h, '#4f6a55'), (g.fillStyle = '#4a9a3c'), g.fillRect(0, 0, w * 0.4, h), says(g, 'QUICK PAY', w * 0.2, h * 0.24, w * 0.32, 'plain', 20, '#eef3ea'), says(g, 'বাংলাদেশ', w * 0.2, h * 0.62, w * 0.32, 'plain', 22, '#eef3ea'), says(g, 'টাকা পাঠান', w * 0.7, h * 0.3, w * 0.5, 'plain', 25, '#dfe5dc'); (g.fillStyle = 'rgba(223,229,220,.6)'), g.fillRect(w * 0.46, h * 0.56, w * 0.48, 3), g.fillRect(w * 0.46, h * 0.7, w * 0.4, 3); }],
    mini: [250, 33, (g, w, h) => { ground(g, w, h, '#a5662c'), says(g, 'MINI MARKET', w / 2, h * 0.54, w * 0.8, 'plain', 24, '#f3ead9'); }],
    kava: [360, 80, (g, w, h) => { ground(g, w, h, '#dad4c6'), (g.fillStyle = '#c22a2b'), g.fillRect(0, 0, 76, h), g.fillRect(w - 76, 0, 76, h), says(g, 'Coca-Cola', 38, h / 2, 66, 'brush', 22, '#fff'), says(g, 'Coca-Cola', w - 38, h / 2, 66, 'brush', 22, '#fff'), says(g, 'ΚΑΒΑ', w / 2, h * 0.34, 190, 'plain', 40, '#23211e'), says(g, 'ΖΑΧΑΡΩΔΗ · ΠΟΤΑ · ΞΗΡΟΙ ΚΑΡΠΟΙ', w / 2, h * 0.8, 196, 'plain', 16, '#23211e'); }],
    crates: [330, 80, (g, w, h) => { ground(g, w, h, '#5a4128'); const r = dice(8); for (let x = 0; x < 6; x++) { const c = ['#e08a2a', '#c8392e', '#7fae3f', '#e6c23c', '#9cc05a', '#d9622c'][x]; for (let k = 0; k < 30; k++) (g.fillStyle = c), g.beginPath(), g.arc(w * (x + 0.08 + 0.84 * r()) / 6, h * (0.12 + 0.66 * r()), 7, 0, 7), g.fill(), (g.fillStyle = 'rgba(255,255,255,.18)'), g.beginPath(), g.arc(w * (x + 0.08 + 0.84 * r()) / 6, h * (0.12 + 0.6 * r()), 3, 0, 7), g.fill(); } (g.fillStyle = '#3f5f8c'), g.fillRect(0, h * 0.82, w, h); (g.fillStyle = '#2a2018'); for (let x = 1; x < 6; x++) g.fillRect((w * x) / 6 - 2, 0, 4, h); }],
  }),
  glows: [['A', 1.4, 1.4, 2.6, 2.4, 2.2, 1.7], ['A', 4.7, 1.2, 2.6, 2.5, 2.1, 1.6], ['A', 13, 1.2, 3, 1.4, 1.7, 1.4], ['I', 4, 1.2, 3.2, 1.4, 1.7, 1.4], ['I', 14.9, 1.3, 2.8, 2.4, 2.1, 1.5]],
};

// ---- the empty house of the twenties next door
/** All of its front over the hoarding: 13.6 m by 8.9 m. */
function empty(g, w, h) {
  const k = w / 13.6, Y = (m) => h - (m - 2.6) * k, r = dice(41);
  ground(g, w, h, '#b9a284');
  for (const [a, z] of [[3, 4], [6.1, 7], [9.1, 10], [12.4, 13.2]]) (g.fillStyle = '#a87a6b'), g.fillRect(a * k, Y(8.9), (z - a) * k, 5.6 * k), (g.strokeStyle = '#cdb898'), (g.lineWidth = 2), g.strokeRect(a * k, Y(8.9), (z - a) * k, 5.6 * k);
  for (let q = 0; q < 180; q++) (g.fillStyle = ['rgba(86,70,58,.12)', 'rgba(216,200,172,.16)', 'rgba(70,58,50,.1)'][q % 3]), g.beginPath(), g.ellipse(w * r(), h * r(), 3 + 18 * r(), 3 + 26 * r(), r() * 3, 0, 7), g.fill();
  (g.fillStyle = '#c9b594'), g.fillRect(0, Y(9.9), w, 0.18 * k), g.fillRect(0, Y(10.9), w, 0.12 * k);
  // garlands under the frieze
  for (const u of [2.8, 4.2, 5.95, 7.15, 8.95, 10.15, 12.2, 13.35]) for (let q = 0; q < 6; q++) (g.fillStyle = '#ddc9a8'), g.beginPath(), g.arc(u * k, Y(9.7 - 0.24 * q), (0.13 - 0.012 * q) * k, 0, 7), g.fill();
  const hole = (u, a, z, half, col) => { (g.fillStyle = '#d2bfa0'), g.fillRect((u - half - 0.12) * k, Y(z + 0.12), (2 * half + 0.24) * k, (z - a + 0.12) * k), (g.fillStyle = '#241f1d'), g.fillRect((u - half) * k, Y(z), 2 * half * k, (z - a) * k), (g.fillStyle = col); for (let q = 0; q < 4; q++) g.fillRect((u - half + 0.06 + q * half * 0.5) * k, Y(z - 0.1), half * 0.4 * k, (z - a - 0.2) * k); };
  for (const u of [1.25, 5.05, 8.1, 11.35]) hole(u, 7.5, 9.8, 0.52, '#6b4a42');
  hole(5.05, 3.6, 5.9, 0.46, '#3c3a38'), hole(8.1, 3.2, 5.9, 0.5, '#4a4642'), hole(11.35, 3.6, 5.9, 0.46, '#a9a59c');
  (g.fillStyle = '#c9b594'), g.fillRect(7.4 * k, Y(6.9), 1.4 * k, 0.22 * k);
  (g.fillStyle = '#231e1c'), g.beginPath(), g.arc(1.25 * k, Y(6), 0.5 * k, Math.PI, 0), g.lineTo(1.75 * k, Y(5.1)), g.lineTo(0.75 * k, Y(5.1)), g.fill(), g.fillRect(0.7 * k, Y(4.4), 1.15 * k, h);
}
const house = {
  name: 'acharnon-ioulianou empty', at: AT, seed: 17857, levels: 3, gf: 3.2, fh: 4.2, back: 0, first: 9, paint: 0xb9a284, style: 1,
  ring: [[-21.3, -22.4, 2], [-21, -27.7, 2], [-22.8, -27.8, 0], [-22.3, -36.2, 2], [-8, -35.3, 1], [-8.8, -21.7, 0]],
  frames: { A: { wall: 4 } },
  storeys: { 4: [[13.62, 'blind']] },
  plain: [['A', 0, null, -0.8, 3.2, 0, 0xa08c72]],
  panes: [],
  boxes: [
    ['A', 0, 13.62, 10.95, 11.15, 0, 0.3, 0xb09a7c], ['A', 0, 13.62, 11.15, 11.5, 0, 0.55, 0xa8947a], ['A', 0, 13.62, 11.5, 12.1, -0.25, 0.1, 0xb39d80], ['A', 6.6, 8.4, 12.1, 12.6, -0.4, 0.05, 0xb39d80],
    ...[[5.05, 7.4], [11.35, 7.4], [8.1, 3.15]].flatMap(([u, y]) => [['A', u - 1.05, u + 1.05, y - 0.2, y, 0, 0.95, 0x9a876d], ['A', u - 0.85, u - 0.6, y - 0.75, y - 0.2, 0, 0.65, 0x9a876d], ['A', u + 0.6, u + 0.85, y - 0.75, y - 0.2, 0, 0.65, 0x9a876d]]),
    // the hoarding on the pavement
    ['A', 2.3, 13.62, -0.6, 2.5, 0, 1.1, 0x27332c], ['A', 9.4, 11.9, 2.52, 3.1, 0, 1.2, 0x1f7f5c],
  ],
  rails: [[5.05, 7.4], [11.35, 7.4], [8.1, 3.15]].map(([u, y]) => ['A', u - 1.03, u + 1.03, y, 1, 0.92, 'ornate', 0x2a2624]),
  boards: [['A', 0, 13.6, 2.6, 10.93, 0.04, 'front'], ['A', 0.65, 1.95, 0, 2.6, 0.05, 'in'], ['A', 2.4, 13.5, 0.1, 2.45, 1.13, 'net']],
  pictures: less(1, {
    front: [600, 367, empty], in: [60, 120, (g, w, h) => ground(g, w, h, '#1c1817')],
    net: [420, 89, (g, w, h) => { ground(g, w, h, '#27332c'); for (let x = 0; x < w; x += 3) (g.fillStyle = x % 2 ? 'rgba(80,100,86,.3)' : 'rgba(0,0,0,.18)'), g.fillRect(x, 0, 1.4, h); (g.fillStyle = '#8f948c'); for (let x = 0; x < w; x += 70) g.fillRect(x, 0, 2.5, h); says(g, 'SHARK', w * 0.1, h * 0.3, 70, 'comic', 26, '#c9ccc4'); }],
  }),
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_19': { 18519: fashion, 19683: gas, 17858: taverna, 12399: offices, 17857: house } };
