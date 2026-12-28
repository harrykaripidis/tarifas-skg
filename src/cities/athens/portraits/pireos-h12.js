// Πειραιώς, the glass office block with Ι.Κ.Α. Measured on Mapillary 1269037966955971 and 350888043667597 (February 2022), signs and colours from 6339854156079275 and 925418082056543 (January 2023), side wall from 3178391412376124.
// The map's front is 3.4 m longer than the house: that end is the low yard wall of the car workshop, so the ring begins after it.
import { DOOR, ground, plate, says } from './draw.js';

const AT = [-2632, 460];
const WHITE = 0xdedcd5, BRICK = 0x573a33, RUST = 0x9a4a31, DARK = 0x2a2725, LEAF = 0x2f3d24;

/** Mirror glass: the colour is the sky in it, which is why it is painted and not a pane that shows rooms. */
const glass = (cols, rows, seed) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#34597a'), f.addColorStop(1, '#6088a3'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, a = w / cols, b = h / rows;
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) (g.fillStyle = r() > 0.88 ? `rgba(205,216,222,${0.1 + 0.2 * r()})` : `rgba(20,42,64,${0.2 * r()})`), g.fillRect(x * a, y * b, a, b);
  (g.fillStyle = '#1d2a36'); for (let x = 0; x <= cols; x++) g.fillRect(x * a - 1.5, 0, 3, h); for (let y = 0; y <= rows; y++) g.fillRect(0, y * b - 1.5, w, 3);
};
const recess = (g, w, h) => { ground(g, w, h, '#1b1d20'); for (let k = 0; k < 5; k++) (g.fillStyle = k % 2 ? '#4c6f8b' : '#5f86a3'), g.fillRect(w * (0.03 + 0.19 * k), h * 0.22, w * 0.175, h * 0.6); (g.fillStyle = 'rgba(0,0,0,.35)'), g.fillRect(0, 0, w, h * 0.35); };

function linen(g, w, h) {
  ground(g, w, h, '#5c6863'); (g.fillStyle = '#868c80'), g.fillRect(0, 0, w, h * 0.44);
  for (const [t, y, z] of [['ΤΡΑΠΕΖΟΜΑΝΤΗΛΟ', 0.09, 0.075], ['ΣΕΝΤΟΝΙΑ ΚΟΥΡΤΙΝΕΣ', 0.22, 0.09], ['ΚΟΥΒΕΡΤΕΣ', 0.35, 0.09]]) says(g, t, w / 2, h * y, w * 0.94, 'plain', h * z * 1.15, '#1f2b27', 800);
  (g.fillStyle = '#6f93a3'), g.fillRect(w * 0.05, h * 0.47, w * 0.42, h * 0.32), (g.fillStyle = '#8b8d86'), g.fillRect(w * 0.5, h * 0.46, w * 0.46, h * 0.45);
  (g.fillStyle = 'rgba(235,240,238,.14)'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.05 + 0.1 * k), h * 0.46, w * 0.035, h * 0.5);
  (g.fillStyle = '#2b312f'); for (const x of [0, 0.485, 0.985]) g.fillRect(w * x, h * 0.44, w * 0.015, h * 0.56);
}
const slats = (g, w, h, col, dark) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2.5); };
function scrawl(g, w, h) { // the tag is kept as strokes: its place and colours are what one knows it by
  slats(g, w, h, '#b4b2ab', '#8d8b85'); (g.lineJoin = 'round'), (g.lineCap = 'round');
  const p = () => { g.beginPath(); for (const [x, y, a, b, c] of [[0.16, 0.62, 0.05, 0.2, 0.3], [0.33, 0.66, 0.07, 0.16, 1.2], [0.52, 0.58, 0.04, 0.24, 2.4], [0.66, 0.64, 0.07, 0.18, 0], [0.83, 0.6, 0.05, 0.22, 4]]) g.moveTo(w * (x + a * Math.cos(c)), h * (y + b * Math.sin(c))), g.ellipse(w * x, h * y, w * a, h * b, 0, c, c + 5.1), g.lineTo(w * (x + 0.08), h * (y + 0.22 * Math.cos(c * 2))); g.stroke(); };
  (g.strokeStyle = '#4ba7ab'), (g.lineWidth = w * 0.075), p(), (g.strokeStyle = '#17181a'), (g.lineWidth = w * 0.055), p(), (g.strokeStyle = '#c9cac6'), (g.lineWidth = w * 0.03), p();
}
function teal(g, w, h) {
  ground(g, w, h, '#a9c9c1'); (g.fillStyle = '#7fa79f'), g.fillRect(0, h * 0.8, w, h * 0.2), (g.fillStyle = '#b5533c'), g.fillRect(w * 0.12, h * 0.5, w * 0.76, h * 0.03);
  (g.fillStyle = '#e4ebe7'); for (const x of [0, 0.32, 0.64, 0.97]) g.fillRect(w * x, 0, w * 0.03, h); g.fillRect(0, h * 0.16, w, h * 0.025);
}
function tyres(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h * 0.72); f.addColorStop(0, '#87918f'), f.addColorStop(0.45, '#59645a'), f.addColorStop(1, '#26292a'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#3a4038'), g.fillRect(0, h * 0.26, w, h * 0.12);
  (g.fillStyle = '#e6e6e0'); for (const [x, y, a, b] of [[0.5, 0.2, 0.05, 0.08], [0.5, 0.36, 0.09, 0.11], [0.5, 0.52, 0.11, 0.1], [0.41, 0.36, 0.05, 0.05], [0.6, 0.33, 0.06, 0.05]]) g.beginPath(), g.ellipse(w * x, h * y, w * a, h * b, 0, 0, 7), g.fill();
  (g.strokeStyle = '#8d9290'), (g.lineWidth = 2); for (let k = 0; k < 4; k++) g.beginPath(), g.ellipse(w * 0.5, h * (0.3 + 0.08 * k), w * 0.09, h * 0.02, 0, 0, Math.PI), g.stroke();
  (g.fillStyle = '#e9e9e6'), g.fillRect(0, h * 0.72, w, h * 0.28), (g.fillStyle = '#2f58a4'), g.fillRect(w * 0.7, h * 0.78, w * 0.24, h * 0.07);
}
function brands(g, w, h) {
  ground(g, w, h, '#d9d8d2'); const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#26303f'), f.addColorStop(0.7, '#39506f'), f.addColorStop(1, '#8b99a6'), (g.fillStyle = f), g.fillRect(0, 0, w, h * 0.52);
  says(g, 'MICHELIN', w * 0.56, h * 0.27, w * 0.6, 'plain', h * 0.34, '#f2f3f1', 800), (g.fillStyle = '#eef0ee'), g.beginPath(), g.ellipse(w * 0.13, h * 0.27, w * 0.035, h * 0.19, 0, 0, 7), g.fill();
  [['BFGoodrich', '#f0efea', '#b3352c'], ['Kleber', '#f0efea', '#1d2333'], ['KORMORAN', '#e7b92b', '#2a2a26']].forEach(([t, back, ink], k) => { (g.fillStyle = back), g.fillRect(w * (0.02 + 0.33 * k), h * 0.6, w * 0.3, h * 0.34), says(g, t, w * (0.17 + 0.33 * k), h * 0.78, w * 0.26, 'plain', h * 0.2, ink, 800); });
}
function orangeSign(g, w, h) { // a flag hides the end of the name in every photograph, so it stays strokes
  ground(g, w, h, '#d8d2c0'); (g.strokeStyle = '#d98a1d'), (g.lineWidth = h * 0.09); for (let k = 0; k < 8; k++) { const x = w * (0.14 + 0.09 * k); g.beginPath(), g.moveTo(x, h * 0.58), g.lineTo(x + w * 0.022, h * 0.22), g.lineTo(x + w * 0.05, h * 0.58), g.stroke(); }
  (g.fillStyle = '#55534c'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.16 + 0.12 * k), h * 0.75, w * 0.09, h * 0.08);
}
function service(g, w, h) {
  ground(g, w, h, '#a3a5a4'); (g.lineWidth = 3); [['#a8483c', 0.14], ['#b4574b', 0.4], ['#c4c7c8', 0.64], ['#27332c', 0.88]].forEach(([c, x]) => ((g.strokeStyle = c), g.beginPath(), g.arc(w * x, h * 0.18, h * 0.075, 0, 7), g.stroke()));
  says(g, 'Service', w * 0.55, h * 0.47, w * 0.5, 'plain', h * 0.16, '#26365c'), says(g, 'Pazaropoulos', w * 0.5, h * 0.68, w * 0.92, 'plain', h * 0.18, '#26365c', 800);
}
const flag = (back, ink, word, foot) => (g, w, h) => { ground(g, w, h, back); if (foot) (g.fillStyle = foot), g.fillRect(0, h * 0.72, w, h * 0.16); g.save(), g.translate(w / 2, h * 0.42), g.rotate(Math.PI / 2), says(g, word, 0, 0, h * 0.62, 'plain', w * 0.6, ink, 800), g.restore(); };

// The canopy and the planters reach some 4 m nearer to the road in the photographs; nothing may stand over 20 m from a corner of the house.
const hoop = (u) => [['N', u, u + 1.4, 0.62, 0.69, 1.3, 1.37, 0xe6e6e2], ['N', u, u + 0.07, -0.3, 0.62, 1.3, 1.37, 0xe6e6e2], ['N', u + 1.33, u + 1.4, -0.3, 0.62, 1.3, 1.37, 0xe6e6e2]];
const arch = Array.from({ length: 12 }, (_, k) => { const y = 0.25 * k, r = Math.sqrt(9.3 - (y + 0.12) ** 2); return ['N', 14.95 - r, 14.95 + r, 22.4 + y, 22.65 + y, -3, 0.3, k % 6 === 5 ? 0x24323f : 0x5b86a6]; });
const flags = [[21.2, 6.6, 'bridge'], [22.4, 7.4, 'blue'], [23.6, 8.2, 'red'], [24.9, 9.3, 'riken']];

const office = {
  name: 'pireos-h12 office', at: AT, seed: 830, levels: 6, gf: 5, fh: 3.2, back: 0, first: 9, paint: WHITE, slab: [0.2, 0xcfcdc6],
  ring: [[-19.8, 16.5, 1], [8.06, -6.16, 0], [21.46, 11.44, 2], [24.1, 9.3, 2], [30.3, 18.6, 2], [13.1, 32.8, 2], [9.2, 35.6, 0]],
  frames: { N: { wall: 0 }, L: { wall: 1 }, B: { wall: 2 }, C: { wall: 3 }, D: { wall: 4 }, E: { wall: 5 }, yard: { wall: 0, from: [0.1, 4.6], to: [0.1, 0] } },
  storeys: { 0: [[35.91, 'blind']], 2: [[3.4, 'blind']], 3: [[11.18, 'blind']], 4: [[22.3, 'blind']], 5: [[4.8, 'blind']] },
  plain: [['N', 0, null, -0.8, 5, 0, BRICK], ...['B', 'C', 'D', 'E'].map((f) => [f, 0, null, -0.8, 5, 0, 0xc9c6bd])],
  panes: [['N', 15.4, 17.5, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ['N', -0.1, 35.9, 4.8, 5.15, 0, 1.5, 0xd3d1ca], ['N', 0, 35.9, 21, 22.1, -0.3, 0, WHITE], ['L', 0, 22.1, 21, 22.1, -0.3, 0, WHITE],
    ...[0.3, 6.2, 11.9, 17.8, 23.5, 29.2, 35.1].map((u) => ['N', u, u + 0.6, -0.8, 4.8, 0, 0.18, BRICK]),
    ['N', 12.1, 17.8, 5.15, 22.4, 0, 0.3, 0xd3d1ca], ['N', 11.7, 12.2, 5.15, 22.3, 0, 0.9, RUST], ['N', 17.7, 18.2, 5.15, 22.3, 0, 0.9, RUST], ...arch,
    ...[8.5, 11, 14.2].map((y) => ['N', 12.2, 17.7, y - 0.25, y + 0.15, 0.3, 0.85, 0x4a4a4a]),
    ...[1.1, 4.1, 7.2, 10.1, 19.1, 22.1, 25.2, 28.2, 31.2, 34].map((u) => ['N', u - 0.3, u + 0.3, 18, 18.4, 0, 0.3, 0xb9b8b2]),
    ['N', -3.4, 0.08, -0.8, 3.4, 0, 4.6, 0xc6c4bc], ...hoop(1.4), ...hoop(4), ...hoop(7.4), ...hoop(9.9),
    ['N', 14.6, 18.1, 2.82, 2.98, 0.2, 8.9, DARK], ...[1.5, 5.1, 8.7].flatMap((o) => [14.7, 17.9].map((u) => ['N', u, u + 0.12, -0.8, 2.82, o, o + 0.12, DARK])),
    ['N', 10.6, 14.2, -0.8, 0.1, 2.5, 9, 0xd5d3cc], ['N', 10.8, 14, 0.1, 0.45, 2.7, 8.8, LEAF], ['N', 18.6, 27, -0.8, 0.1, 4, 9, 0xd5d3cc], ['N', 18.8, 26.8, 0.1, 0.45, 4.2, 8.8, LEAF],
    ...flags.flatMap(([u, o]) => [['N', u - 0.06, u, 0, 6.2, o - 0.06, o, 0xd9d9d6], ['N', u, u + 1.05, 2.9, 6.1, o - 0.05, o - 0.02, 0xd6d6d2]]),
  ],
  hedges: [...[3.6, 5.8, 8].map((o) => ['N', 11, 13.8, o, 0.6]), ...[5, 6.5, 8].map((o) => ['N', 19, 26.6, o, 0.6])],
  rails: [['N', 12.25, 17.65, 8.65, 0.9, 0.8, 'bars', 0x25282b], ['N', 12.25, 17.65, 11.15, 0.9, 0.8, 'bars', 0x25282b], ['N', 13, 16.7, 14.35, 0.9, 0.8, 'bars', 0x25282b]],
  boards: [
    ['N', 0.05, 11.7, 14.4, 17.6, 0.06, 'gA'], ['N', 1.9, 11.7, 12.5, 14.4, 0.06, 'gB'], ['N', 4.9, 11.7, 7.7, 12.5, 0.06, 'gC'], ['N', 6.2, 11.7, 6.1, 7.7, 0.06, 'gD'],
    ['N', 18.2, 35.85, 14.4, 17.6, 0.06, 'gE'], ['N', 18.2, 33.6, 12.5, 14.4, 0.06, 'gF'], ['N', 18.2, 30.1, 7.7, 12.5, 0.06, 'gG'], ['N', 18.2, 28.8, 6.1, 7.7, 0.06, 'gD'],
    ['N', 12.2, 17.7, 5.2, 8.25, 0.34, 'gM'], ['N', 12.2, 17.7, 8.65, 10.75, 0.34, 'recess'], ['N', 12.2, 17.7, 11.15, 13.95, 0.34, 'recess'], ['N', 12.2, 17.7, 14.35, 22.4, 0.34, 'gN'],
    ['N', 13, 16.7, 14.4, 16.2, 0.38, 'recess'], ['N', 13.9, 15.9, 16.6, 17.7, 0.38, 'recess'],
    ...[1.1, 4.1, 7.2, 10.1, 19.1, 22.1, 25.2, 28.2, 31.2, 34].map((u) => ['N', u - 0.55, u + 0.55, 18.5, 19.9, 0.05, 'small']),
    ...[2.7, 32.6].flatMap((u) => [6.4, 9.6].map((y) => ['N', u - 1, u + 1, y, y + 1.6, 0.05, 'pair'])),
    ...['Ι', 'Κ', 'Α'].map((_, k) => ['N', 13.5 + 1.1 * k, 14.45 + 1.1 * k, 5.25, 6.25, 0.95, `ika${k}`]),
    ['N', 0.95, 6.15, 0, 4.75, 0.06, 'linen'], ['N', 6.85, 11.85, 0, 3.3, 0.06, 'scrawl'], ['N', 6.85, 11.85, 3.3, 4.75, 0.06, 'blank'],
    ['N', 12.55, 14.9, 0, 3, 0.06, 'teal'], ['N', 12.55, 14.9, 3.1, 4.75, 0.06, 'mats'],
    ['N', 18.45, 23.45, 0, 3, 0.06, 'tyres'], ['N', 18.45, 23.45, 3.05, 4.75, 0.08, 'brands'],
    ['N', 24.15, 29.15, 0, 3.4, 0.06, 'roller'], ['N', 24.3, 29, 3.5, 4.7, 0.08, 'orange'], ['N', 29.85, 35.05, 0, 3.4, 0.06, 'roller'], ['N', 30.4, 34.4, 3.55, 4.65, 0.08, 'pirelli'],
    ['yard', 0.1, 4.5, 0.1, 3.3, 0.04, 'service'], ['L', 11, 21, 20.2, 21.9, 0.06, 'roof'], ...flags.map(([u, o, n]) => ['N', u, u + 1.05, 2.9, 6.1, o, n]),
  ],
  pictures: {
    gA: [420, 116, glass(15, 2, 11)], gB: [350, 68, glass(12, 1, 23)], gC: [250, 176, glass(9, 3, 37)], gD: [260, 56, glass(8, 1, 41)], gE: [620, 116, glass(22, 2, 53)], gF: [540, 68, glass(19, 1, 67)], gG: [420, 176, glass(15, 3, 71)], gM: [200, 112, glass(7, 2, 83)], gN: [200, 290, glass(7, 5, 97)],
    small: [44, 56, glass(1, 1, 5)], pair: [80, 64, glass(2, 1, 9)], recess: [200, 90, recess],
    ...Object.fromEntries(['Ι', 'Κ', 'Α'].map((t, k) => [`ika${k}`, plate(80, 84, '#e9e9e6', [[t, 0.54, 'plain', 74, '#27356b']])])),
    linen: [420, 384, linen], scrawl: [360, 238, scrawl], blank: plate(60, 20, '#8f9186', []), teal: [180, 230, teal], mats: plate(240, 168, '#8d9288', [['ΡΙΧΤΑΡΙΑ', 0.33, 'plain', 46, '#1f2b27'], ['ΠΕΤΑΚΙΑ', 0.7, 'plain', 36, '#1f2b27']]),
    tyres: [380, 228, tyres], brands: [440, 150, brands], roller: [200, 136, (g, w, h) => slats(g, w, h, '#a9a8a2', '#83827c')], orange: [330, 84, orangeSign], pirelli: plate(360, 99, '#e9b51c', [['PIRELLI', 0.54, 'plain', 78, '#c02a22']]),
    service: [420, 305, service], roof: plate(420, 72, '#d2d0ca', [['Pazaropoulos', 0.54, 'plain', 58, '#6d7078']]),
    bridge: [76, 232, flag('#e4e4e1', '#23242a', 'BRIDGESTONE')], blue: [76, 232, flag('#234f94', '#e9c53a', 'MICHELIN')], red: [76, 232, flag('#e4e4e1', '#23242a', 'Kleber', '#c23b30')], riken: [76, 232, flag('#ececea', '#22253a', 'RIKEN', '#c23b30')],
  },
  street: [...[0, 7, 14, 21, 28, 35].map((u) => ['clear', 'N', u, 17, 5, 'tree'])],
};

export const PORTRAITS = { '7_28': { 830: office } };
