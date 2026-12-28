// The ΔΕΛΤΑ college on the corner of Ιπποκράτους. Measured on Mapillary 163033312766319 and 5402318909792684 (April 2022), 1525444574523820, 5603435196349478, 473648024224703 and 355199356265238 (November 2021).
// The house is notched at the corner up to the roof, and along the avenue its ground floor is an arcade as deep as the notch: that is why the inner wall stands on a frame of its own.
import { BIG, CAFE, DOOR, OFFICE, SMALL, ground, says } from './draw.js';

const AT = [99, -817];
const DARK = 0x59575b, BAND = 0x5a565a, BASE = 0x343337, css = (c) => '#' + c.toString(16).padStart(6, '0');
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const poly = (g, pts, col) => { (g.fillStyle = col), g.beginPath(); for (const [x, y] of pts) g.lineTo(x, y); g.closePath(), g.fill(); };

/** The lettering of the college; the Δ is drawn, since no typeface has it so lopsided. */
const delta = (back, site) => (g, w, h) => {
  ground(g, w, h, back); const H = site ? h * 0.8 : h, W = '#f1f1ef', at = (x, y) => [w * x, H * y];
  poly(g, [at(0.02, 0.96), at(0.14, 0.05), at(0.33, 0.05), at(0.38, 0.96)], W), poly(g, [at(0.25, 0.42), at(0.19, 0.7), at(0.28, 0.7)], back);
  says(g, 'ΕΛΤΑ', w * 0.69, H * 0.74, w * 0.58, 'plain', H * 0.56, W, 900), says(g, 'Ι.Ι.Ε.Κ.', w * 0.74, H * 0.25, w * 0.4, 'plain', H * 0.3, W, 800);
  if (site) says(g, 'WWW.DELTA-IEK.GR', w * 0.5, h * 0.9, w * 0.94, 'plain', h * 0.13, W);
};
const mark = (g, w, h) => { ground(g, w, h, css(DARK)), poly(g, [[w * 0.05, h * 0.85], [w * 0.42, h * 0.08], [w * 0.9, h * 0.12], [w * 0.95, h * 0.95]], '#d9dadb'), poly(g, [[w * 0.6, h * 0.45], [w * 0.45, h * 0.68], [w * 0.68, h * 0.7]], css(DARK)); };
const script = (g, w, h) => { ground(g, w, h, css(BAND)); g.save(), g.translate(w / 2, h / 2), g.rotate(-0.07), says(g, 'Γρηγόρης', 0, 0, w * 0.92, 'brush', h * 0.68, '#7ccb3a'), g.restore(); };
const panels = (n, col, seam) => (g, w, h) => {
  ground(g, w, h, col); const r = dice(23);
  for (let k = 0; k < n; k++) (g.fillStyle = `rgba(${k % 2 ? '255,255,255' : '0,0,0'},${0.05 * r()})`), g.fillRect((w * k) / n, 0, w / n, h);
  (g.fillStyle = seam); for (let k = 1; k < n; k++) g.fillRect((w * k) / n - 1, 0, 2, h);
};
const louvre = (g, w, h) => { ground(g, w, h, '#1b1b1e'); for (let y = 2; y < h; y += 13) (g.fillStyle = '#5b585a'), g.fillRect(0, y, w, 6), (g.fillStyle = '#77747a'), g.fillRect(0, y, w, 2); (g.fillStyle = '#454347'); for (const x of [0, 0.5, 1]) g.fillRect(w * x - 3, 0, 6, h); };
const awning = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#0f2a23'), f.addColorStop(1, '#15382e'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#0c211c'), g.fillRect(0, h * 0.86, w, 2), says(g, 'Γρηγόρης', w * 0.72, h * 0.93, w * 0.2, 'brush', h * 0.12, '#dfe8e2'); };
/** The way into the car park: the shutter lies deep inside, so floor, ceiling and sides are painted as they run back. */
function garage(g, w, h) {
  ground(g, w, h, '#2a282a'); const a = w * 0.12, b = w * 0.8, t = h * 0.2, f = h * 0.8;
  poly(g, [[0, h], [a, f], [b, f], [w, h]], '#4a4541'), poly(g, [[0, 0], [a, t], [a, f], [0, h]], '#5f5950'), poly(g, [[0, h * 0.72], [a, h * 0.64], [a, h * 0.68], [0, h * 0.78]], '#c99a35');
  (g.fillStyle = '#7d766c'), g.fillRect(a, t, b - a, f - t), (g.fillStyle = '#68625a'); for (let y = t; y < f; y += 7) g.fillRect(a, y, b - a, 2);
}
function parking(g, w, h) {
  ground(g, w, h, '#e9e4d6'), says(g, 'PARKING', w / 2, h * 0.55, w * 0.62, 'plain', h * 0.92, '#c4242b', 900);
  for (const x of [0, w * 0.84]) (g.fillStyle = '#2d5c9e'), g.fillRect(x, 0, w * 0.16, h), (g.fillStyle = '#e8eef4'), g.fillRect(x + w * 0.025, h * 0.45, w * 0.11, h * 0.22), g.fillRect(x + w * 0.05, h * 0.28, w * 0.06, h * 0.2), g.beginPath(), g.arc(x + w * 0.05, h * 0.7, h * 0.08, 0, 7), g.arc(x + w * 0.11, h * 0.7, h * 0.08, 0, 7), g.fill();
}
const counter = (g, w, h) => { ground(g, w, h, '#b9c6ae'); const r = dice(9); for (let k = 0; k < 60; k++) (g.fillStyle = ['#c4523f', '#e6e4d4', '#8fa58e'][k % 3]), g.fillRect(w * r(), h * r(), 8 + 22 * r(), 3 + 4 * r()); };
const love = (g, w, h) => { ground(g, w, h, '#d5d1c9'), says(g, 'LOVE', w * 0.4, h * 0.62, w * 0.6, 'plain', w * 0.24, '#222'), says(g, '♥', w * 0.82, h * 0.61, w * 0.25, 'plain', w * 0.24, '#222'); (g.fillStyle = '#222'); for (const [y, a] of [[0.5, 0.6], [0.54, 0.45]]) g.fillRect(w * 0.12, h * y, w * a, h * 0.022); };
function dancer(g, w, h) {
  ground(g, w, h, '#d5d1c9'); const x = w * 0.5;
  poly(g, [[x - 9, h * 0.52], [x + 9, h * 0.52], [x + 7, h * 0.6], [x + 14, h * 0.68], [x + 26, h * 0.8], [x - 24, h * 0.8], [x - 10, h * 0.68]], '#1c1b1c');
  (g.fillStyle = '#1c1b1c'), g.beginPath(), g.arc(x, h * 0.485, 8, 0, 7), g.fill(), (g.fillStyle = '#c22a30'), g.beginPath(), g.arc(x - 6, h * 0.465, 5, 0, 7), g.fill();
  (g.strokeStyle = '#1c1b1c'), (g.lineWidth = 4), g.beginPath(), g.moveTo(x + 8, h * 0.53), g.lineTo(x + 22, h * 0.5), g.lineTo(x + 12, h * 0.46), g.stroke();
}
const shelves = (g, w, h) => { ground(g, w, h, '#23262a'); (g.fillStyle = '#d9d6cc'); for (const y of [0.45, 0.58, 0.71, 0.84]) g.fillRect(w * 0.12, h * y, w * 0.76, 6); for (const x of [0.12, 0.48, 0.84]) g.fillRect(w * x, h * 0.45, 6, h * 0.4); (g.strokeStyle = '#77736d'), (g.lineWidth = 7), g.strokeRect(3, 3, w - 6, h - 6); };
const shutter = (g, w, h) => { ground(g, w, h, '#2b2a2c'); (g.fillStyle = '#1d1c1e'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
/** Black and red slashes on the panes of the college; its words cannot be read whole. */
function slashes(g, w, h) {
  ground(g, w, h, '#17171a'); for (const [x, y] of [[-0.1, 0.24], [0.45, 0.2], [0.05, 0.96], [0.6, 0.92]]) poly(g, [[w * x, h * y], [w * (x + 0.42), h * (y - 0.17)], [w * (x + 0.5), h * (y - 0.08)], [w * (x + 0.06), h * (y + 0.09)]], '#b3202b');
  (g.fillStyle = '#39424a'), g.fillRect(0, h * 0.38, w, h * 0.32), (g.fillStyle = 'rgba(200,215,225,.18)'), g.fillRect(w * 0.1, h * 0.38, w * 0.25, h * 0.32);
  (g.fillStyle = '#4a484c'); for (const x of [0, 0.5, 1]) g.fillRect(w * x - 3, 0, 6, h);
}

const F = [0, 1, 2, 3, 4], win = (k) => 6.15 + 3.3 * k, TOP = 22.6;
const Z = (k) => 3.45 * k, L = (k) => 1 + 6.85 * k;
const bays = [['Z', Z, 3.45, 3, 'steel3'], ['L', L, 6.85, 6, 'steel6']].flatMap(([f, at, p, n, steel]) => F.map((b) => [f, at(b) + 0.35, at(b) + p - 0.35, n, steel, b % 2 === 1]));

const college = {
  name: 'ippokratous-h7 delta', at: AT, seed: 23414, levels: 6, gf: 6.1, fh: 3.3, back: 0, first: 9, paint: DARK, slab: [0.2, BAND],
  ring: [[-32.5, 15.4, 1], [-2.3, -3.3, 1], [-0.3, -0.1, 1], [2.8, -2, 1], [12.6, 13.7, 0], [-4, 23.9, 2], [-6.9, 19.2, 2], [-23.6, 29.5, 0]],
  frames: { L: { wall: 0 }, R: { wall: 1 }, G: { wall: 2 }, Z: { wall: 3 }, A: { wall: 0, from: [0, -3.75], to: [35.47, -3.75] }, end: { wall: 0, from: [35.47, -3.75], to: [35.47, 0] }, flags: { wall: 2, from: [0, 0.1], to: [3.6, 3.7] } },
  storeys: { 0: [[35.47, 'blind']], 1: [[3.77, 'blind']], 2: [[3.64, 'blind']], 3: [[18.48, 'blind']] },
  plain: [['Z', 0, null, -0.8, 6.1, 0, BASE], ['G', 0, null, -0.8, 6.1, 0, BASE], ['A', 0, null, -0.8, 6.1, 0, 0x2e2d30], ['end', 0, null, -0.8, 6.1, 0, BASE]],
  panes: [
    ...bays.flatMap(([f, a, z, n, , slats]) => slats ? [] : F.map((k) => [f, a, z, win(k), win(k) + 1.45, 0.04, BIG, OFFICE, n, k + 1])),
    ...[2, 3, 4].map((b) => ['Z', Z(b) + 0.35, Z(b) + 3.1, 0.75, 4.3, 0.05, BIG, CAFE, 2]), ['G', 0.75, 3.55, 0.75, 4.3, 0.05, BIG, CAFE, 2],
    ['A', 0.3, 2.3, 0, 3.7, 0.05, DOOR], ['A', 2.5, 6, 1.3, 3.7, 0.05, BIG, CAFE, 2], ['A', 22, 28, 0.1, 3.7, 0.05, BIG, OFFICE, 4], ['A', 28.8, 34.9, 0.1, 3.7, 0.05, BIG, SMALL, 4],
  ],
  boxes: [
    ...F.map((k) => ['Z', Math.max(0, Z(k) - 0.3), Z(k) + 0.3, 6.1, TOP, 0, 0.3, DARK]), ['Z', 17, 18.48, 6.1, TOP, 0, 0.3, DARK],
    ['L', 0, 1.3, 6.1, TOP, 0, 0.3, DARK], ...[1, 2, 3, 4].map((k) => ['L', L(k) - 0.35, L(k) + 0.35, 6.1, TOP, 0, 0.3, DARK]), ['L', 34.9, 35.47, 6.1, TOP, 0, 0.3, DARK],
    ['Z', 0.02, 18.46, 20.85, TOP + 0.5, 0, 0.27, DARK], ['L', 0.02, 35.45, 20.85, TOP + 0.5, 0, 0.27, DARK], ['R', 0, 3.77, TOP - 0.1, TOP + 0.48, -0.25, 0.02, DARK], ['G', 0, 3.64, TOP - 0.1, TOP + 0.47, -0.25, 0.02, DARK],
    ['Z', 0, 18.48, 4.4, 6.1, 0, 0.32, BAND], ['L', 0, 35.47, 4.4, 6.1, -0.3, 0.32, BAND], ['R', 0, 3.77, 4.4, 6.1, -0.3, 0.02, BAND], ['G', 0, 3.64, 4.4, 6.1, 0, 0.02, BAND],
    ['L', 0, 0.95, -0.8, 4.4, -0.7, 0.28, BASE], ...[1, 2, 3, 4].map((k) => ['L', L(k) - 0.45, L(k) + 0.45, -0.8, 4.4, -0.7, 0.28, BASE]), ['L', 34.75, 35.45, -0.8, 4.4, -0.7, 0.28, BASE],
    ['Z', 6.4, 7.2, -0.8, 4.4, 0, 0.25, BASE], ['Z', Z(3) - 0.3, Z(3) + 0.3, -0.8, 4.4, 0, 0.25, BASE], ['Z', Z(4) - 0.3, Z(4) + 0.3, -0.8, 4.4, 0, 0.25, BASE], ['Z', 17, 18.48, -0.8, 4.4, 0, 0.25, BASE], ['G', 0, 0.65, -0.8, 4.4, 0, 0.12, BASE],
    ...[1.3, 3.4, 5.4].flatMap((u) => [['L', u, u + 1.4, 1, 1.07, 0.5, 1, 0x6d4a32], ['L', u + 0.1, u + 0.16, -0.2, 1, 0.7, 0.8, 0x222222], ['L', u + 1.24, u + 1.3, -0.2, 1, 0.7, 0.8, 0x222222]]),
    ...[0.45, 1.35, 2.25, 3.15, 4.05].flatMap((u) => [0, 1, 2, 3, 4, 5].map((k) => ['flags', u + 0.045 * k, u + 0.56 - 0.045 * k, 4.07 - 0.11 * k, 4.18 - 0.11 * k, 0, 0.02, 0x6fae50])),
  ],
  rounds: [['A', 6.7, 0.5, 0.33, -0.1, 0.6, 0x35a06a], ['A', 10, 0.5, 0.33, -0.1, 0.6, 0x35a06a]],
  floors: [['L', [[0, 0], [35.47, 0], [35.47, -3.8], [0, -3.8]], 4.38, false, 0x3a393d]],
  rails: [['Z', 6, 18.3, TOP + 0.5, 0.8, 0.1, 'glass', 0x9fc3c9]],
  street: [['orange', 'L', 2.9, 2.3, 1], ['orange', 'L', 5.6, 2.3, 1], ['mulberry', 'L', 9.5, 2.4, 0.8], ['orange', 'L', 16.5, 2.3, 0.8], ['orange', 'L', 20.5, 2.3, 0.9], ['orange', 'L', 25, 2.3, 1], ['orange', 'L', 30, 2.3, 1],
    ['mulberry', 'L', -1.6, 2.4, 0.7], ['orange', 'Z', 7.5, 1.7, 1], ['mulberry', 'Z', 16.6, 1.8, 0.35], ['bush', 'A', 6.7, 0.5, 0.35], ['bush', 'A', 10, 0.5, 0.35], ['bollard', 'L', -3, 2.6]],
  boards: [
    ...bays.flatMap(([f, a, z, , steel, slats]) => [...[0, 1, 2, 3].map((k) => [f, a, z, win(k) + 1.45, win(k + 1), 0.1, steel]), ...(slats ? F.map((k) => [f, a, z, win(k), win(k) + 1.45, 0.06, 'louvre']) : [])]),
    ['Z', 0, 18.48, 4.42, 6.08, 0.34, 'band'], ['L', 0, 17.7, 4.42, 6.08, 0.34, 'band'], ['L', 17.7, 35.47, 4.42, 6.08, 0.34, 'band'],
    ['Z', 7.2, 10.4, 4.5, 6.05, 0.37, 'delta'], ['L', 11, 14.2, 4.5, 6.05, 0.37, 'delta'], ['G', 0.15, 3.5, 7, 9.1, 0.04, 'site'], ['R', 0.15, 3.6, 7, 9.1, 0.04, 'site'], ['G', 0.6, 3.1, 17.2, 19.9, 0.04, 'mark'], ['R', 0.6, 3.1, 17.2, 19.9, 0.04, 'mark'],
    ['G', 0.7, 3.4, 4.6, 5.9, 0.05, 'script', 0.05], ['R', 0.4, 3.3, 4.6, 5.9, 0.05, 'script', 0.05],
    ...[2, 3, 4].map((b) => ['Z', Z(b) + 0.32, Z(b) + 3.13, 2.75, 4.38, 0.42, 'awning', 0, 0.12]),
    ['Z', 0.3, 6.35, -0.1, 4.38, 0.06, 'garage'], ['Z', 0.8, 5.6, 3.68, 4.38, 0.36, 'parking', 0.1],
    ['A', 2.5, 6, 0.1, 1.2, 0.06, 'counter'], ['A', 6.1, 7.4, 0, 4.38, 0.06, 'love'], ['A', 7.9, 9.4, 0.1, 3.5, 0.06, 'shelves', 0.2], ['A', 9.45, 10.7, 0, 4.38, 0.06, 'dancer'], ['A', 10.8, 14.6, 0, 3.6, 0.06, 'shutter'],
    ['A', 15.2, 18.2, 0, 3.5, 0.06, 'slashes', 0.1], ['A', 18.4, 21.4, 0, 3.5, 0.06, 'slashes', 0.1], ['A', 15.2, 16.6, 3.6, 4.3, 0.3, 'delta', 0.4], ['A', 16.9, 18.3, 3.6, 4.3, 0.3, 'delta', 0.4],
  ],
  pictures: {
    band: [700, 64, panels(15, css(BAND), '#38363a')], steel3: [130, 90, panels(3, '#9a9ca1', '#5f6166')], steel6: [290, 90, panels(6, '#9a9ca1', '#5f6166')], louvre: [260, 80, louvre], awning: [280, 163, awning],
    delta: [370, 179, delta(css(BAND))], site: [335, 210, delta(css(DARK), true)], mark: [120, 130, mark], script: [300, 140, script], garage: [420, 310, garage], parking: [480, 78, parking],
    counter: [300, 94, counter], love: [110, 370, love], shelves: [130, 295, shelves], dancer: [110, 385, dancer], shutter: [200, 190, shutter], slashes: [260, 303, slashes],
  },
  glows: [['A', 3.5, 1.4, 3.4, 3.4, 2.3, 1.2], ['G', 2.1, 1.2, 3, 2.6, 2.1, 1], ['Z', 12, 1.1, 3, 5, 1.9, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_23': { 23414: college } };
