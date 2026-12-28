// Σταδίου at Ομόνοια: the hotel behind the slats and the office block with the big billboards. Measured on Mapillary 4329940763926398, 734725929185454 and 884272900729237 (December 2025), 1954591668439095 and 2193067981180455
// (December 2025), and on 257690910290315, 157461740655976 (June 2023) and 633670404825128 (August 2022) for what buses and shade hid later.
// Both houses stand over an arcade: their ground floors are on frames of their own, in the line of the inner wall.
import { BIG, CAFE, DOOR, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [-539, -889];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const range = (n) => [...Array(n).keys()];
const roller = (g, w, h) => { ground(g, w, h, '#8b867c'); (g.fillStyle = '#625d55'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };

// --- the hotel
const SLAB = 0xcfccc0, CONCRETE = 0xa9a398, OLIVE = 0x746c47, DARK = 0x3a3722;
const FH = 3.2, GF = 5.6, OUT = 0.58;
/** The slats are open in the photographs; painted, since real ones would be thousands. wide: metres */
const slats = (wide, seed) => (g, w, h) => {
  const r = dice(seed), m = w / wide; ground(g, w, h, '#3b3824');
  const tones = ['#7f774d', '#716a45', '#878056', '#665f3e'];
  for (let x = 0, k = 0, tone = 0, thin = 0.6; x < w; x += m * 0.16, k++) {
    if (k % 7 === 0) (tone = Math.floor(r() * 4)), (thin = 0.5 + 0.25 * r());
    (g.fillStyle = tones[tone]), g.fillRect(x, 0, m * 0.16 * thin, h);
  }
  (g.fillStyle = 'rgba(40,38,24,.55)'), g.fillRect(0, h * 0.94, w, h * 0.06);
  for (let x = 0; x < w; x += m * 1.12) if (r() < 0.25) (g.fillStyle = '#30352f'), g.fillRect(x, h * 0.86, m * 0.6, h * 0.08);
};
function moxy(g, w, h) {
  ground(g, w, h, '#17181b'); g.shadowColor = '#ff2d6f'; g.shadowBlur = 14;
  says(g, 'moxy', w / 2, h * 0.5, w * 0.9, 'brush', h * 0.8, '#ff5d8e'); g.shadowBlur = 0;
}
const N = 18.07, C = 2.77, E = 15.28, HIGH = GF + 7 * FH;
const strips = [[3.4, 17.4], [6, 17.4], [3.4, 15], [3.4, 17.4], [7, 17.4], [5, 17.4], [3.4, 17.4]];
const hotel = {
  name: 'stadiou-h1 hotel', at: AT, seed: 31321, levels: 8, gf: GF, fh: FH, back: 0, first: 9, paint: 0x8a857a, slab: [0.2, SLAB],
  // the corner is round in the photographs: one short wall across it
  ring: [[-38.4, 24.8, 2], [-33.1, 25.9, 2], [-29.5, 5.8, 2], [-34.5, 5, 0], [-32.4, -5.6, 1], [-14.67, -2.09, 1], [-12.36, -0.56, 1], [-3.8, 12.1, 0], [-14, 19.1, 0], [-11.8, 22.2, 2], [-18.4, 38.5, 2], [-40.2, 34, 0]],
  frames: {
    N: { wall: 4 }, C: { wall: 5 }, E: { wall: 6 },
    NI: { wall: 4, from: [0.517, -2.6], to: [N, -2.6] }, CI: { wall: 5, from: [0.517, -2.6], to: [2.253, -2.6] }, EI: { wall: 6, from: [0, -2.6], to: [14.763, -2.6] },
    Nend: { wall: 4, from: [N, -2.6], to: [N, 0] }, Eend: { wall: 6, from: [0, 0], to: [0, -2.6] },
  },
  storeys: { 4: [[N, 'blind']], 5: [[C, 'blind']], 6: [[E, 'blind']] },
  plain: [['NI', 0, null, -0.8, GF, 0, 0x4a4742], ['CI', 0, null, -0.8, GF, 0, 0x4a4742], ['EI', 0, null, -0.8, GF, 0, 0x4a4742], ['Nend', 0, null, -0.8, GF, 0, CONCRETE], ['Eend', 0, null, -0.8, GF, 0, CONCRETE]],
  panes: [
    ['NI', 0.1, 2.9, 0.1, 4.7, 0.05, BIG, CAFE, 2], ['NI', 3.2, 5.2, 0, 3.3, 0.05, DOOR], ['NI', 5.5, 10, 0.1, 3.4, 0.05, BIG, CAFE, 3], ['NI', 11, 13.6, 0.1, 3.6, 0.05, BIG, OFFICE, 2],
    ['CI', 0.05, 1.68, 0.1, 4.7, 0.05, BIG, CAFE], ['EI', 0.5, 6.4, 0.1, 4.6, 0.05, BIG, CAFE, 4], ['EI', 7.4, 14.6, 0.1, 4.6, 0.05, BIG, CAFE, 5],
    ...strips.map(([a, z], k) => ['N', a, z, GF + FH * k + 1.1, GF + FH * k + 2.5, OUT + 0.03, BIG, OFFICE, Math.round((z - a) / 1.4), k + 1]),
    ['E', 9, 14.6, GF + 0.9, GF + 2.4, OUT + 0.03, BIG, OFFICE, 4, 1], ['E', 5.5, 10, GF + 5 * FH + 1.3, GF + 5 * FH + 2.4, OUT + 0.03, BIG, OFFICE, 3, 6],
  ],
  boxes: [
    ['N', 0, N, GF, HIGH, 0, 0.55, DARK], ['C', -0.1, C + 0.1, GF, HIGH, 0, 0.549, DARK], ['E', 0, E, GF, HIGH, 0, 0.55, DARK],
    ...[2.9, 10.2, 17.15].map((u) => ['N', u, u + 0.9, -0.8, 5.2, -0.75, 0, CONCRETE]), ...[0.02, 6.6, 12.7].map((u) => ['E', u, u + 0.9, -0.8, 5.2, -0.75, 0, CONCRETE]),
    ['N', 0, N, 4.95, GF, -0.5, 0, CONCRETE], ['C', 0, C, 4.96, GF, -0.5, 0, CONCRETE], ['E', 0, E, 4.95, GF, -0.5, 0, CONCRETE],
    ...[[5.36, 0.24, 0.85], [GF + 2 * FH - 0.1, 0.2, 0.74], [GF + 4 * FH - 0.1, 0.2, 0.74], [GF + 6 * FH - 0.1, 0.2, 0.74], [HIGH - 0.05, 0.14, 0.7]].flatMap(([y, t, o]) => [['N', -0.1, N, y, y + t, 0, o, SLAB], ['C', -0.15, C + 0.15, y + 0.004, y + t - 0.004, 0, o, SLAB], ['E', 0, E + 0.1, y, y + t, 0, o, SLAB]]),
    ...range(12).map((k) => ['N', 0.5 + 1.5 * k, 0.6 + 1.5 * k, 5.12, 5.36, 0, 0.8, 0x77736a]), ...range(10).map((k) => ['E', 0.6 + 1.5 * k, 0.7 + 1.5 * k, 5.12, 5.36, 0, 0.8, 0x77736a]),
    ...strips.flatMap(([a, z], k) => range(Math.floor((z - a) / 0.7)).map((i) => ['N', a + 0.7 * i, a + 0.7 * i + 0.2, GF + FH * k + 0.1, GF + FH * (k + 1) - 0.12, OUT, OUT + 0.14, i % 3 ? OLIVE : 0x878056])),
    ['N', 6.9, 9.1, 2.9, 3.85, 3.6, 4.6, 0xd9307c],
    ['N', -0.1, N, HIGH + 1.3, HIGH + 1.38, 0.5, 0.6, 0x9a9680], ['C', -0.1, C + 0.1, HIGH + 1.304, HIGH + 1.376, 0.5, 0.6, 0x9a9680], ['E', 0, E + 0.1, HIGH + 1.3, HIGH + 1.38, 0.5, 0.6, 0x9a9680],
  ],
  floors: [['N', [[0, 0], [N, 0], [N, -2.6], [0.517, -2.6]], 5.15, false, 0x8d887d], ['C', [[0, 0], [C, 0], [2.253, -2.6], [0.517, -2.6]], 5.15, false, 0x8d887d], ['E', [[0, 0], [E, 0], [14.763, -2.6], [0, -2.6]], 5.15, false, 0x8d887d]],
  rails: [['N', 0, N, HIGH + 0.05, 1.3, 0.55, 'bars', 0x7f794f], ['C', -0.1, C + 0.1, HIGH + 0.05, 1.3, 0.55, 'bars', 0x7f794f], ['E', 0, E, HIGH + 0.05, 1.3, 0.55, 'bars', 0x7f794f],
    ['E', 0.95, 6.55, 0, 1.15, -0.2, 'glass', 0xc9cdc6], ['E', 7.55, 12.65, 0, 1.15, -0.2, 'glass', 0xc9cdc6], ['E', 13.65, E, 0, 1.15, -0.2, 'glass', 0xc9cdc6]],
  hedges: [['E', 1.1, 6.4, -0.8, 1.4], ['E', 7.7, 12.4, -0.8, 1.3]],
  boards: [
    ...range(7).flatMap((k) => { const y = GF + FH * k; return [
      ['N', -0.11, 9, y, y + FH, OUT, k % 2 ? 'one' : 'two'], ['N', 9, N, y, y + FH, OUT, k % 2 ? 'two' : 'one'], ['C', -0.115, C + 0.115, y, y + FH, OUT, 'bend'], ['E', 0, 7.7, y, y + FH, OUT, k % 2 ? 'two' : 'one'], ['E', 7.7, E + 0.11, y, y + FH, OUT, k % 2 ? 'one' : 'two']]; }),
    ['NI', 5.5, 10, 3.45, 4.95, 0.08, 'moxy', 1], ['N', 6.95, 9.05, 3.2, 3.8, 4.63, 'hondos', 0.1],
  ],
  pictures: { one: [500, 178, slats(9, 11)], two: [500, 178, slats(9, 29)], bend: [168, 178, slats(3, 5)], moxy: [450, 150, moxy], hondos: plate(230, 66, '#e58fb4', [['Hondos Center', 0.52, 'slab', 32, '#8e1546']]) },
  glows: [['N', 7.5, -1.2, 3, 2.4, 2.2, 1.2], ['E', 10, -1.2, 3, 2.4, 2, 1]],
  street: [['clear', 'E', 1.6, 1.6, 1.5, 'tree'], ['clear', 'E', 11.1, 1.8, 1.5, 'tree'], ['orange', 'E', 3.4, 2.6], ['clear', 'N', 3.6, 4.3, 2.5, 'stuff'], ['kiosk', 'N', 8, 4, 2.8]],
};

// --- the office block
const PALE = 0xd3d0ca, PODIUM = 0xb8b0a3, YELLOW = 0xc9a24a, BLACK = 0x2c2d2e;
const W = 9.48, L = 20.03, GROUND = 5.7, F2 = 3.1, DECK = GROUND + 2 * F2;
/** The news channel's billboard, without the woman who is on it. */
const advert = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5f9fe0'), f.addColorStop(0.6, '#3f78cf'), f.addColorStop(1, '#2a4aa0'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(255,255,255,.10)'); for (let k = 0; k < 5; k++) g.beginPath(), g.arc(w * 0.8, h * 0.6, h * (0.25 + 0.17 * k), 0, 7), g.fill();
  says(g, 'EXTRA', w * 0.32, h * 0.2, w * 0.4, 'plain', h * 0.19, '#e6f0fb', 400), says(g, 'PRONEWS', w * 0.32, h * 0.37, w * 0.42, 'plain', h * 0.17, '#ffffff', 800), says(g, 'TV', w * 0.38, h * 0.53, w * 0.2, 'plain', h * 0.14, '#d8352c', 800);
  (g.strokeStyle = '#eef4fc'), (g.lineWidth = h * 0.014); for (const y of [0.68, 0.79]) { g.beginPath(); for (let x = 0; x < 40; x++) g.lineTo(w * (0.14 + 0.0095 * x), h * (y + 0.022 * Math.sin(x * 1.9) + 0.012 * Math.sin(x * 0.7))); g.stroke(); }
  (g.fillStyle = '#d8352c'), g.fillRect(w * 0.18, h * 0.87, w * 0.3, h * 0.014), (g.strokeStyle = '#e9e9e6'), (g.lineWidth = 5), g.strokeRect(0, 0, w, h);
};
function locker(g, w, h) { // 5.4 m by 4.6 m
  const m = w / 5.4, Y = (y) => h - y * m; ground(g, w, h, '#ded9d2');
  (g.fillStyle = '#e8e4df'), g.fillRect(0, 0, w, Y(3.2)), (g.fillStyle = '#e9c3cf'), g.beginPath(), g.moveTo(0, 0), g.lineTo(m * 0.7, 0), g.quadraticCurveTo(m * 0.5, m * 0.8, 0, m * 1.2), g.fill();
  (g.strokeStyle = '#c0245c'), (g.lineWidth = m * 0.06), g.strokeRect(w / 2 - m * 0.24, m * 0.12, m * 0.48, m * 0.42), g.beginPath(), g.moveTo(w / 2 - m * 0.14, m * 0.34), g.lineTo(w / 2, m * 0.44), g.lineTo(w / 2 + m * 0.2, m * 0.2), g.stroke();
  says(g, 'BRAND', w / 2 - m * 0.8, m * 0.84, m * 1.4, 'plain', m * 0.38, '#c0245c', 800), says(g, 'LOCKER', w / 2 + m * 0.8, m * 0.84, m * 1.6, 'plain', m * 0.38, '#2b2b2d', 800), says(g, 'SMART FASHION', w / 2, m * 1.17, m * 1.8, 'plain', m * 0.14, '#4a4a4c');
  const f = g.createLinearGradient(0, Y(3.1), w, h); f.addColorStop(0, '#39463f'), f.addColorStop(1, '#6f7a74'), (g.fillStyle = f), g.fillRect(m * 0.36, Y(3.1), w - m * 0.72, m * 3);
  (g.fillStyle = 'rgba(225,235,230,.14)'), g.fillRect(m * 1.9, Y(3.1), m * 0.5, m * 3), g.fillRect(m * 3.3, Y(3.1), m * 0.7, m * 3);
  (g.fillStyle = '#c7cbc8'); for (const x of [0.36, 1.6, 2.7, 3.8, 4.98]) g.fillRect(x * m, Y(3.1), m * 0.05, m * 3);
  says(g, 'OUTLET', m * 2.7, Y(2.6), m * 1.7, 'plain', m * 0.46, '#f4f4f1', 800);
  ['ΑΝΔΡΙΚΑ', 'ΕΠΩΝΥΜΑ', 'ΡΟΥΧΑ', '99€'].forEach((t, k) => says(g, t, m * 0.98, Y(2 - 0.24 * k), m * 1.05, 'plain', m * 0.2, '#f0f0ec'));
  [...'MENSWEAR'].forEach((t, k) => says(g, t, m * 0.17, Y(3 - 0.34 * k), m * 0.3, 'plain', m * 0.24, k % 2 ? '#2b2b2d' : '#c0245c')), [...'WEAR IT'].forEach((t, k) => says(g, t, w - m * 0.17, Y(3 - 0.36 * k), m * 0.3, 'plain', m * 0.24, '#2b2b2d'));
}
function worn(g, w, h) { // the sign over the shop next door is torn off: only its rest
  ground(g, w, h, '#b9ac9b'); const r = dice(8); for (let k = 0; k < 26; k++) (g.fillStyle = ['#8d7a66', '#d9d2c6', '#9c8f7e'][k % 3]), g.fillRect(w * r(), h * (0.25 + 0.4 * r()), w * 0.06, h * 0.2);
}
function orange(g, w, h) { ground(g, w, h, '#c78a2e'); (g.fillStyle = 'rgba(90,55,15,.35)'), g.fillRect(0, h * 0.8, w, h * 0.2), (g.fillStyle = '#23211f'), g.fillRect(w * 0.34, h * 0.14, w * 0.34, h * 0.55), (g.fillStyle = '#b9a887'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.38 + 0.037 * k), h * 0.36, w * 0.024, h * 0.12); }
function plates(g, w, h) { // street name and number, too small to read
  ground(g, w, h, '#b8b0a3'); for (const [y, t] of [[0.02, 0.3], [0.45, 0.24], [0.84, 0.14]]) { const a = t < 0.2 ? 0.35 : 0.9; (g.fillStyle = '#2458a6'), g.fillRect(w * (0.5 - a / 2), h * y, w * a, h * t), (g.fillStyle = '#e8eef6'); for (let k = 0; k < 2; k++) g.fillRect(w * (0.5 - a * 0.36), h * (y + t * (0.28 + 0.3 * k)), w * a * 0.72, h * t * 0.12); }
}
const bays = [[0.7, 5.1], [5.5, 9.9], [10.3, 14.7], [15.1, 19.5]], pair = [[0.8, 4.6], [4.9, 8.7]];
const block = {
  name: 'stadiou-h1 block', at: AT, seed: 9219, levels: 8, gf: GROUND, fh: F2, back: 0, first: 9, paint: PALE, slab: [0.2, PALE],
  ring: [[29.8, -13.8, 0], [28.5, -6.9, 2], [27.2, -7.2, 1], [13.3, 2.9, 1], [2.2, -13.8, 1], [4, -23.1, 0], [15.6, -20.8, 2], [18, -20.2, 2], [22.1, -13, 2], [26.1, -14.7, 2]],
  frames: {
    B: { wall: 2 }, S: { wall: 3 }, W: { wall: 4 },
    WI: { wall: 4, from: [0, -3], to: [6.83, -3] }, SI: { wall: 3, from: [0.217, -4], to: [L, -4] }, Wend: { wall: 4, from: [0, 0], to: [0, -3] }, Send: { wall: 3, from: [L, -4], to: [L, 0] },
  },
  storeys: { 2: [[17.18, 'blind']], 3: [[L, 'blind']], 4: [[W, 'blind']] },
  plain: [['B', 0, null, -0.8, GROUND, 0, PODIUM], ['WI', 0, null, -0.8, GROUND, 0, 0x8a847a], ['SI', 0, null, -0.8, GROUND, 0, 0x7d776d, 0.5], ['Wend', 0, null, -0.8, GROUND, 0, PODIUM], ['Send', 0, null, -0.8, GROUND, 0, PODIUM]],
  panes: [
    ...range(5).flatMap((k) => { const y = DECK + F2 * k; return [...pair.map(([a, z]) => ['W', a, z, y + 1.1, y + 2.5, 0.04, BIG, OFFICE, 4, k + 3]), ...bays.map(([a, z]) => ['S', a, z, y + 1.1, y + 2.5, 0.04, BIG, OFFICE, 4, k + 3]), ['B', 1, 16, y + 1.1, y + 2.5, 0.04, BIG, OFFICE, 10, k + 3]]; }),
    ...pair.map(([a, z]) => ['W', a, z, 10.1, 11.4, 0.1, BIG, OFFICE, 2, 2]), ['S', 1.4, 7.3, 10.1, 11.4, 0.1, BIG, OFFICE, 4, 2], ['S', 7.6, 13.5, 10.1, 11.4, 0.1, BIG, OFFICE, 4, 2],
    ['S', 14.3, 19.5, 6.2, 8.7, 0.1, BIG, OFFICE, 5, 1], ['S', 14.3, 19.5, 8.9, 11.4, 0.1, BIG, OFFICE, 5, 2],
    ['SI', 0.4, 3.6, 0.1, 3.1, 0.05, BIG, SMALL, 2], ['SI', 3.9, 5, 0, 2.8, 0.05, DOOR], ['SI', 12.8, 19, 0.1, 3.4, 0.05, BIG, SMALL, 4],
  ],
  boxes: [
    ['W', 0, W + 0.02, GROUND, DECK, 0, 0.06, PODIUM], ['S', -0.02, L, GROUND, DECK, 0, 0.06, PODIUM], ['S', 14.1, 19.7, 6, 11.6, 0.06, 0.08, BLACK],
    ['W', 0, W, 4.9, GROUND, -0.4, 0.04, 0xc4bdb1], ['S', 0, L, 4.904, GROUND - 0.004, -0.4, 0.04, 0xc4bdb1],
    ['W', 0, 0.9, -0.8, 4.9, -0.8, 0, PODIUM], ['S', 0.02, 1.15, -0.8, 4.9, -0.8, 0.02, PODIUM], ['S', 12.2, 13.3, -0.8, 4.9, -0.8, 0, PODIUM], ['S', 19, 20, -0.8, 4.9, -0.8, 0, PODIUM],
    ['W', 0, W + 0.65, DECK - 0.1, DECK + 0.4, 0, 1.6, 0xa39c90], ['S', -0.65, L, DECK - 0.096, DECK + 0.396, 0, 1.6, 0xa39c90],
    ...[1.6, 4.7, 7.8].map((u) => ['W', u, u + 0.3, DECK - 0.45, DECK - 0.1, 0, 1.3, 0x8d867a]), ...[2, 6.2, 10.4, 14.6, 18.6].map((u) => ['S', u, u + 0.3, DECK - 0.45, DECK - 0.1, 0, 1.3, 0x8d867a]),
    ['W', 4.69, 4.81, DECK + 0.4, 27.2, 0, 0.12, YELLOW], ...[5.24, 10.04, 14.84].map((u) => ['S', u, u + 0.12, DECK + 0.4, 27.2, 0, 0.12, YELLOW]),
  ],
  floors: [['W', [[0, 0], [W, 0], [6.83, -3], [0, -3]], 5.1, false, 0xa8a197], ['S', [[0, 0], [L, 0], [L, -4], [0.217, -4]], 5.1, false, 0xa8a197]],
  rails: [['W', 0, W + 0.6, DECK + 0.4, 1, 1.5, 'bars', 0x5c5a54], ['S', -0.6, L, DECK + 0.4, 1, 1.5, 'bars', 0x5c5a54], ['S', 5, 19.8, -0.1, 0.95, 3.5, 'bars', 0x2b2c2a]],
  cloths: [['W', 1.1, 8.6, 4.9, 0.5, 0.75, 0xd3ccbd], ['S', 1.4, 6, 4.9, 0.5, 0.85, 0xd3ccbd]],
  rounds: [['S', 2.2, 1.2, 0.15, -0.3, 8.6, 0x1f4a36], ['S', 2.2, 1.2, 0.42, 3.3, 3.6, 0x24382e]],
  boards: [
    ['W', 1, 8.6, 6, 9.8, 0.1, 'advert'], ['S', 1.4, 13.4, 6, 9.8, 0.1, 'wide'],
    ['WI', 0.95, 6.35, 0, 4.6, 0.06, 'locker', 0.25], ['SI', 0.3, 5.2, 3.2, 4.2, 0.06, 'worn'], ['SI', 5.5, 8.6, 0, 3.6, 0.06, 'roller'], ['SI', 8.9, 12.2, 0, 3.6, 0.06, 'roller'],
    ['S', 13.32, 18.98, 3.8, 4.88, -0.1, 'orange'], ['S', 0.25, 0.9, 3, 4.6, 0.05, 'plates'],
  ],
  pictures: { advert: [540, 270, advert], wide: [700, 222, advert], locker: [560, 477, locker], worn: [240, 50, worn], roller: [160, 170, roller], orange: [440, 84, orange], plates: [70, 172, plates] },
  glows: [['W', 4, -1.2, 3, 2.6, 2, 1]],
  street: [['clear', 'S', 16.9, 3, 1.5, 'tree'], ['planter', 'W', 1.2, 1.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_23': { 31321: hotel, 9219: block } };
