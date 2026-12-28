// Σόλωνος, the derelict house in the green net between the copy shop at 81 and the entrance of 85. Measured on Mapillary 518560129853721 and 1040942640112885 (April 2022), seen along the street on 5007432006010861.
// The photographs make the front about a third wider than the map does: the order of its parts is kept and their widths are pressed into the map's 9.81 m.
import { ground } from './draw.js';

const AT = [-23, -846];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const OCHRE = 0xa9804a, RUST = 0x7d5630, NET = '#252d28';

/** Letters nobody can read, as the photographs have words that are slogans or names. */
const scrawl = (g, r, x, y, wide, high, n, col, thick) => {
  (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = g.lineCap = 'round');
  for (let k = 0; k < n; k++) {
    const a = wide / n, X = x + a * k; g.beginPath(), g.moveTo(X + a * 0.1, y + high * r());
    for (let j = 0; j < 4; j++) g.lineTo(X + a * (0.1 + 0.75 * r()), y + high * ((j % 2) * 0.75 + 0.25 * r()));
    g.stroke();
  }
};
const flakes = (g, r, x, y, w, h, n, cols) => { for (let k = 0; k < n; k++) (g.globalAlpha = 0.35 + 0.5 * r()), (g.fillStyle = cols[(r() * cols.length) | 0]), g.fillRect(x + w * r(), y + h * r(), 2 + 12 * r() * r(), 1 + 7 * r()); g.globalAlpha = 1; };
const PAPER = ['#b9b2a6', '#8b8078', '#2a2422', '#5a3f38', '#cfc9bf', '#6d2f30'];

// Both halves of the boarded ground floor are painted on one sheet 9.81 m by 3.4 m; each shows its part of it.
const front = (from) => (g, w, h) => {
  const m = 100, Y = (y) => h - y * m, r = dice(31 + from); g.save(), g.translate(-from * m, 0);
  const slab = (a, z, y0, y1, col) => ((g.fillStyle = col), g.fillRect(a * m, Y(y1), (z - a) * m, (y1 - y0) * m));
  slab(0, 9.81, 0, 3.4, '#4a3d38');
  if (from === 0) {
    slab(0, 0.76, 0, 3.4, '#a59c8b'), flakes(g, r, 4, Y(2.7), 66, 250, 40, ['#8a8172', '#c4bbaa', '#6f675b']), scrawl(g, r, 14, Y(1.1), 50, 50, 2, '#a83a3a', 4), scrawl(g, r, 10, Y(1.9), 54, 26, 3, '#3a3835', 2);
    slab(0.79, 1.84, 0, 2.85, '#4d3228'), slab(1.29, 1.32, 0, 2.7, '#2c1d18'), flakes(g, r, 82, Y(2.7), 98, 240, 90, ['#8f8378', '#6b4a3c', '#33241f', '#a9a095']), scrawl(g, r, 88, Y(1.1), 88, 40, 4, '#b0603a', 3), scrawl(g, r, 86, Y(0.55), 90, 34, 5, '#a7a39c', 2);
    slab(1.84, 1.92, 0, 2.9, '#a79f90');
    slab(1.92, 3.12, 0, 3.4, '#4b4443'), flakes(g, r, 192, Y(2.8), 118, 255, 170, PAPER), scrawl(g, r, 204, Y(1.3), 78, 62, 4, '#1f9a80', 7), scrawl(g, r, 200, Y(2.6), 90, 30, 4, '#9b8f35', 3);
    slab(3.17, 5.15, 0.22, 2.25, '#4b2f25'), flakes(g, r, 320, Y(2.2), 192, 40, 70, ['#c9c2b2', '#9a8d7c']), flakes(g, r, 320, Y(1.7), 192, 140, 45, ['#6a4637', '#35211b', '#8f8378']), scrawl(g, r, 326, Y(0.8), 60, 32, 3, '#c9c4ba', 3);
    (g.strokeStyle = '#241814'), (g.lineWidth = 5), g.strokeRect(317, Y(2.25), 198, 203);
    scrawl(g, r, 316, Y(2.85), 200, 48, 7, '#2a3015', 19), scrawl(g, dice(77), 316, Y(2.85), 200, 48, 7, '#8b9a2e', 13);
  } else {
    slab(5.15, 6.6, 0, 3.4, '#3d3634'), flakes(g, r, 517, Y(2.8), 142, 255, 230, PAPER), scrawl(g, r, 560, Y(1.3), 84, 74, 3, '#d3cec4', 5), scrawl(g, r, 522, Y(0.42), 134, 24, 7, '#b5b3ae', 3), scrawl(g, r, 555, Y(2.85), 90, 26, 3, '#a4532c', 7);
    slab(6.64, 8.81, 0.2, 2.42, '#4f2c22'), slab(8.6, 8.81, 0.2, 2.42, '#1d1513'), flakes(g, r, 666, Y(2.4), 190, 210, 50, ['#6a4030', '#38201a', '#80604e']);
    scrawl(g, r, 700, Y(2.82), 150, 28, 8, '#9a9038', 4), scrawl(g, r, 670, Y(2.36), 74, 34, 4, '#cf7f97', 5), scrawl(g, r, 672, Y(1.86), 84, 32, 5, '#cf7f97', 5), scrawl(g, r, 716, Y(1.2), 44, 34, 2, '#cf7f97', 4), scrawl(g, r, 668, Y(0.75), 70, 40, 6, '#b89a6a', 2);
    // the striped pink head is what one remembers of this wall
    const x = 806, head = () => { g.beginPath(), g.moveTo(x - 40, Y(1.55)), g.bezierCurveTo(x - 46, Y(2.5), x + 46, Y(2.5), x + 40, Y(1.55)), g.lineTo(x + 32, Y(0.95)), g.lineTo(x + 46, Y(0.55)), g.quadraticCurveTo(x, Y(0.25), x - 46, Y(0.6)), g.lineTo(x - 30, Y(0.95)), g.closePath(); };
    (g.strokeStyle = '#d98aa4'), (g.lineWidth = 5), head(), g.stroke(), g.save(), head(), g.clip(), (g.lineWidth = 3.5); for (let k = -5; k <= 5; k++) g.beginPath(), g.moveTo(x + k * 7, Y(2.4)), g.quadraticCurveTo(x + k * 10, Y(1.5), x + k * 8, Y(0.3)), g.stroke(); g.restore();
    for (const [dx, y, a, b] of [[-17, 1.8, 12, 7], [17, 1.8, 12, 7], [0, 1.25, 10, 13]]) (g.fillStyle = '#4f2c22'), g.beginPath(), g.ellipse(x + dx, Y(y), a, b, 0, 0, 7), g.fill(), (g.lineWidth = 4), g.stroke();
    slab(8.85, 9.81, 0, 3.4, '#454040'), flakes(g, r, 886, Y(2.8), 92, 255, 130, PAPER), (g.fillStyle = '#c8c5bd'), g.fillRect(892, Y(2.2), 66, 9), g.fillRect(892, Y(2.2), 7, 40), scrawl(g, r, 896, Y(1.1), 72, 30, 5, '#cfccc5', 3), scrawl(g, r, 892, Y(0.55), 62, 32, 4, '#cfccc5', 3);
  }
  slab(0.76, 9.81, 0, 0.18, '#595856');
  flakes(g, r, from * m, Y(2.6), w, 255, 260, ['#3a2a25', '#2a2220', '#5b4a42', '#7d736a']), (g.fillStyle = 'rgba(22,15,13,.3)'), g.fillRect(from * m, 0, w, h); // soot over paint and paper alike
  const f = g.createLinearGradient(0, 0, 0, h * 0.4); f.addColorStop(0, 'rgba(8,10,8,.85)'), f.addColorStop(1, 'rgba(8,10,8,0)'), (g.fillStyle = f), g.fillRect(from * m, 0, w, h * 0.4); // the net hangs before it and keeps the light off
  g.restore();
};

/** The upper storeys shine through the net where it is single; below the seam it lies double. */
function net(g, w, h) {
  const r = dice(9), X = (x) => ((x - 265) / 870) * w, Y = (y) => ((y - 45) / 640) * h, box = (a, b, c, d, col) => ((g.fillStyle = col), g.fillRect(X(a), Y(b), X(c) - X(a), Y(d) - Y(b)));
  ground(g, w, h, NET), box(265, 60, 1135, 322, '#4b4a38');
  for (const [a, c] of [[345, 435], [750, 840], [1010, 1080]]) box(a, 80, c, 300, '#2f3632'), box(a + 8, 195, c - 8, 292, '#414a47'), box(a - 6, 72, c + 6, 82, '#58543f');
  box(585, 235, 985, 322, '#2c332b'), (g.strokeStyle = '#171c18'), (g.lineWidth = 2); // the balcony hangs behind the net, its scrolls against the wall
  for (let k = 0; k < 9; k++) for (const y of [140, 185]) g.beginPath(), g.arc(X(620 + 43 * k), Y(y + 6), w * 0.018, 0, 5), g.stroke();
  for (const y of [112, 232]) g.beginPath(), g.moveTo(X(600), Y(y)), g.lineTo(X(980), Y(y)), g.stroke(); for (let k = 0; k < 10; k++) g.beginPath(), g.moveTo(X(600 + 42 * k), Y(112)), g.lineTo(X(600 + 42 * k), Y(232)), g.stroke();
  for (const [a, b, c] of [[400, 330, 26], [735, 590, 22], [1000, 880, 16], [1135, 1040, 20]]) (g.fillStyle = 'rgba(38,46,40,.6)'), g.beginPath(), g.moveTo(X(a), 0), g.lineTo(X(a + c), 0), g.lineTo(X(b + c), Y(325)), g.lineTo(X(b), Y(325)), g.fill();
  for (let k = 0; k < 34; k++) { const x = w * r(), b = 8 + 34 * r(), f = g.createLinearGradient(x, 0, x + b, 0), c = r() < 0.6 ? '16,22,18' : '84,96,84'; f.addColorStop(0, `rgba(${c},0)`), f.addColorStop(0.5, `rgba(${c},.2)`), f.addColorStop(1, `rgba(${c},0)`), (g.fillStyle = f), g.fillRect(x, h * (0.4 * r()), b, h); }
  (g.strokeStyle = 'rgba(20,26,22,.55)'), (g.lineWidth = 2), g.beginPath(), g.moveTo(0, Y(332)), g.quadraticCurveTo(w / 2, Y(312), w, Y(296)), g.stroke();
  const tear = (points, dark) => { g.beginPath(), points.forEach(([x, y], k) => { const [p, q] = points[(k + 1) % points.length]; for (let j = 0; j < 5; j++) g[k + j ? 'lineTo' : 'moveTo'](X(x + ((p - x) * j) / 5 + 14 * (r() - 0.5)), Y(y + ((q - y) * j) / 5 + 14 * (r() - 0.5))); }), g.closePath(), (g.fillStyle = dark), g.fill(), (g.strokeStyle = '#121613'), (g.lineWidth = 5), g.stroke(), g.save(), g.clip(); for (let k = 0; k < 40; k++) (g.fillStyle = k % 3 ? 'rgba(40,24,14,.35)' : 'rgba(150,112,74,.3)'), g.fillRect(w * r(), h * (0.65 + 0.35 * r()), 6 + 40 * r(), 3 + 9 * r()); const top = Y(Math.min(...points.map((q) => q[1]))), f = g.createLinearGradient(0, top, 0, top + h * 0.13); f.addColorStop(0, 'rgba(12,10,8,.75)'), f.addColorStop(1, 'rgba(12,10,8,.05)'), (g.fillStyle = f), g.fillRect(0, top - 9, w, h * 0.3), g.restore(); };
  tear([[472, 532], [505, 530], [512, 503], [545, 535], [535, 575], [508, 605], [490, 580]], '#6e4224');
  tear([[808, 520], [830, 498], [870, 516], [905, 560], [945, 588], [1045, 586], [1010, 625], [960, 662], [870, 652], [806, 610]], '#6c462a');
  (g.fillStyle = '#2e1d13'), g.beginPath(), g.moveTo(X(830), Y(610)), g.lineTo(X(950), Y(592)), g.lineTo(X(1005), Y(620)), g.lineTo(X(950), Y(655)), g.fill();
  scrawl(g, r, X(560), Y(596), X(700) - X(560), h * 0.075, 5, 'rgba(120,128,120,.5)', 3), scrawl(g, r, X(415), Y(645), X(640) - X(415), h * 0.05, 7, '#868c85', 3), scrawl(g, r, X(1030), Y(612), X(1125) - X(1030), h * 0.065, 4, '#868c85', 3);
}
const cloth = (g, w, h) => { const r = dice(5); ground(g, w, h, '#212924'); for (let k = 0; k < 12; k++) (g.fillStyle = k % 2 ? 'rgba(14,20,16,.3)' : 'rgba(84,96,84,.16)'), g.fillRect(w * r(), 0, 3 + w * 0.08 * r(), h); };
function cornice(g, w, h) {
  const r = dice(23); ground(g, w, h, '#c9bfa4');
  for (let k = 0; k < 90; k++) (g.globalAlpha = 0.2 + 0.4 * r()), (g.fillStyle = ['#8a5a2c', '#6d4526', '#a87b43', '#e2dbc6'][k % 4]), g.fillRect(w * r(), h * 0.3 * r(), 2 + 9 * r(), h * (0.3 + 0.7 * r()));
  (g.globalAlpha = 1), (g.fillStyle = '#4b3826'), g.fillRect(0, 0, w, h * 0.08), g.fillRect(0, h * 0.93, w, h * 0.07);
}

const derelict = {
  name: 'solonos-h6 net', at: AT, seed: 6557, levels: 3, gf: 4.4, fh: 4.4, back: 0, first: 9, paint: OCHRE, slab: [0.2, RUST], worn: 0.8,
  ring: [[-20, 7.3, 0], [-2.6, -4, 1], [2.8, 4.3, 0], [-14.6, 15.5, 0]],
  // the net stands off the wall by the balcony that it covers, so its two ends show along the street
  frames: { F: { wall: 1 }, L: { wall: 1, from: [0, 0], to: [0, 0.99] }, R: { wall: 1, from: [9.81, 0.99], to: [9.81, 0] } },
  storeys: { 1: [[9.81, 'blind', { worn: 0.8 }]] },
  plain: [['F', 0, null, -0.8, 4.4, 0, 0x4a3d38, 0.8]],
  boxes: [['F', 0, 9.81, 12.3, 12.9, 0, 0.3, 0x96683a], ['F', 0, 9.81, 12.9, 13.12, 0, 0.5, RUST], ['F', 0, 9.81, 13.12, 14.4, -0.4, 0.6, 0xb7a582]],
  boards: [
    ['F', 0, 5.15, 0, 3.4, 0.06, 'solonos-h6 left'], ['F', 5.15, 9.81, 0, 3.4, 0.06, 'solonos-h6 right'],
    ['F', -0.1, 9.9, 2.95, 12.3, 1, 'solonos-h6 net', 0, 0.25],
    ['F', -0.1, 1.5, 2.5, 2.95, 1, 'solonos-h6 cloth'], ['F', 1.5, 3.4, 2.72, 2.95, 1, 'solonos-h6 cloth'], ['F', 5.6, 8.2, 2.8, 2.95, 1, 'solonos-h6 cloth'],
    // in three steps, since the net leans and a side as deep as its foot would stand out at the top
    ...[[2.6, 6, 0.99], [6, 9.2, 0.9], [9.2, 12.3, 0.82]].flatMap(([y, z, o]) => [['L', 0, o, y, z, 0.1, 'solonos-h6 cloth'], ['R', 0.99 - o, 0.99, Math.max(y, 2.95), z, 0.09, 'solonos-h6 cloth']]),
    ['F', 0, 9.81, 13.14, 14.38, 0.62, 'solonos-h6 cornice'],
  ],
  pictures: { 'solonos-h6 left': [515, 340, front(0)], 'solonos-h6 right': [466, 340, front(5.15)], 'solonos-h6 net': [640, 598, net], 'solonos-h6 cloth': [60, 240, cloth], 'solonos-h6 cornice': [588, 74, cornice] },
  street: [['clear', 'F', 5, 1.5, 5, 'stuff'], ...[1, 3.6, 6.2, 8.8].map((u) => ['bollard', 'F', u, 1.5])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_23': { 6557: derelict } };
