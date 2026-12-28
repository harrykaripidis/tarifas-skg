// Αθηναΐδος with Περικλέους. Mapillary 1567414541048028, 32958152417163883, 888854776826174, 836118195936979, 1388367229514768, 1525800048473380, 1428039678752790 and 1125243219685807 (December 2025),
// 6408983115855562 (June 2023), and 751357272553667, 506159264493187 (April 2022) for what vans and awnings hid later.
// Several of these stand some metres off their place on the map: which shop follows which is taken from the pictures, the metres from the walls.
import { WINDOW, ground, says } from './draw.js';

const AT = [-461, -139];
const K = 84;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** A picture as large as its place on the wall, drawn in metres from its upper left corner. */
const pic = (a, b, draw, k = K) => [Math.round(a * k), Math.round(b * k), (g, w, h) => { g.save(), g.scale(w / a, h / b), draw(g, a, b), g.restore(); }];
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const glass = (g, x, y, w, h, a = '#46504f', b = '#15191a') => { const f = g.createLinearGradient(x, y, x + w * 0.5, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const scrawl = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 0.035), g.beginPath(), g.moveTo(x, y + h / 2); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - 0.5)) / 8, y + h * r(), x + (w * k) / 8, y + h * r()); g.stroke(); };

function dots(g, w, h, low) {
  glass(g, 0, 0, w, h, '#8d6f48', '#3a2c20'), (g.fillStyle = '#74090d');
  for (let j = 0, y = 0.1; y < low; j++, y += 0.17) for (let x = (j % 2) * 0.1; x < w + 0.1; x += 0.2) g.beginPath(), g.arc(x, y, 0.088, 0, 7), g.fill();
}
function advert(g, x, y, w, h) {
  glass(g, x, y, w, h, '#77828f', '#24211f'), g.save(), g.beginPath(), g.rect(x, y, w, h * 0.5), g.clip(), (g.lineWidth = 0.09);
  for (let k = -3; k < 9; k++) (g.strokeStyle = k % 2 ? '#c9c6c0' : '#3a3634'), g.beginPath(), g.moveTo(x + k * 0.3, y + h * 0.5), g.quadraticCurveTo(x + k * 0.3 + 0.35, y + h * 0.3, x + k * 0.3 + 0.9, y), g.stroke();
  g.restore(), box(g, '#1d1a18', x, y + h * 0.5, w, h * 0.5);
  says(g, 'Timberland', x + w / 2, y + h * 0.64, w * 0.88, 'slab', 0.3, '#f4f2ee');
}
/** The end panes of the shop are round at the upper outer corner. */
const arched = (left) => (g, w, h) => {
  ground(g, w, h, '#e6e3dc'); if (!left) g.translate(w, 0), g.scale(-1, 1);
  const p = (d, r) => { g.beginPath(), g.moveTo(d, h), g.lineTo(d, r), g.quadraticCurveTo(d, d, r, d), g.lineTo(w - d, d), g.lineTo(w - d, h), g.closePath(); };
  p(0, 1.15), (g.fillStyle = '#17171a'), g.fill(), g.save(), p(0.1, 1.15), g.clip(), dots(g, w, h, 1.75), glass(g, 0, 1.8, w, h, '#a39a8a', '#4d463d');
  box(g, '#e8e5de', 0.4, h - 0.6, 0.6, 0.6), box(g, '#3a2620', 1.2, h - 0.7, 0.55, 0.45), box(g, '#26211f', 0.5, h - 1.5, 0.35, 0.9), g.restore();
};
const corner = (g, w, h) => {
  dots(g, w, h, h); glass(g, 0.12, 0.85, 1, h - 0.85, '#caa56c', '#43352a'), box(g, '#17171a', 0.05, 0.75, 1.15, 0.1), advert(g, 1.6, 1, w - 1.6, h - 1.15);
  for (const x of [0, 0.06, 1.12, w - 0.08]) box(g, '#17171a', x, 0, 0.08, h); box(g, '#17171a', 0, 0, w, 0.09), box(g, '#17171a', 0, h - 0.12, w, 0.12);
};
const long = (g, w, h) => { dots(g, w, h, h * 0.8), advert(g, 0.08, 1, 2.4, h - 1.15); for (const x of [0, 2.5, 3.7, w - 0.08]) box(g, '#17171a', x, 0, 0.08, h); box(g, '#17171a', 0, 0, w, 0.09), box(g, '#17171a', 0, h - 0.12, w, 0.12); };
const coat = (g, x, y, a, b, col) => {
  const X = (k) => x + a * k, Y = (k) => y + b * k; (g.strokeStyle = '#9b9a94'), (g.lineWidth = 0.015), g.beginPath(), g.moveTo(X(0.5), Y(0.03)), g.lineTo(X(0.5), Y(-0.08)), g.stroke();
  (g.fillStyle = col), g.beginPath(), g.moveTo(X(0.38), Y(0)), g.quadraticCurveTo(X(0.5), Y(0.09), X(0.62), Y(0)), g.quadraticCurveTo(X(0.85), Y(0.04), X(0.9), Y(0.16)), g.lineTo(X(1), Y(0.72)), g.lineTo(X(0.86), Y(0.74)), g.lineTo(X(0.79), Y(0.35)), g.lineTo(X(0.83), Y(1)), g.quadraticCurveTo(X(0.5), Y(1.05), X(0.17), Y(1)), g.lineTo(X(0.21), Y(0.35)), g.lineTo(X(0.14), Y(0.74)), g.lineTo(X(0), Y(0.72)), g.lineTo(X(0.1), Y(0.16)), g.quadraticCurveTo(X(0.15), Y(0.04), X(0.38), Y(0)), g.fill();
  (g.strokeStyle = 'rgba(0,0,0,.35)'), g.beginPath(), g.moveTo(X(0.5), Y(0.08)), g.lineTo(X(0.5), Y(1)), g.moveTo(X(0.21), Y(0.35)), g.lineTo(X(0.19), Y(0.95)), g.moveTo(X(0.79), Y(0.35)), g.lineTo(X(0.81), Y(0.95)), g.stroke();
};
const clothes = (cols) => (g, w, h) => { glass(g, 0, 0, w, h, '#33322f', '#121212'), cols.forEach((c, k) => coat(g, 0.1 + (k * (w - 0.7)) / (cols.length - 1), h * 0.38 + 0.1 * (k % 2), 0.6, 1.05, c)), box(g, '#8b8a86', 0, h * 0.35, w, 0.03); };
const dim = (g, w, h) => {
  ground(g, w, h, '#1d1c1b'); const n = 3, b = w / n;
  for (let k = 0; k < n; k++) glass(g, k * b + 0.08, 0.1, b - 0.16, 0.75, '#2f2d2a', '#171615'), glass(g, k * b + 0.08, 0.95, b - 0.16, h - 1.05, k === 1 ? '#45443f' : '#2c312f', '#121516');
  scrawl(g, 0.3, 1.5, 0.9, 1, '#a9aaa4', 5); for (let y = 1.1; y < h; y += 0.12) box(g, 'rgba(20,20,20,.4)', b + 0.1, y, b - 0.2, 0.03);
  ['#8a5a33', '#4c1a27', '#1b1b1f', '#c9c3b8'].forEach((c, k) => coat(g, 2 * b + 0.05 + k * 0.33, h - 1.35, 0.4, 0.95, c));
};

const shutter = (g, w, h) => { ground(g, w, h, '#3b3d3e'), box(g, '#2a2d33', 0, 0, w, h * 0.1); for (let y = h * 0.12; y < h; y += 0.11) box(g, '#26282a', 0, y, w, 0.035); };
const CREAMY = '#e6d9b4';
const fan = (g, w, h) => {
  ground(g, w, h, CREAMY); const r = w / 2 - 0.08;
  for (const [a, col] of [[0, '#f0e6c8'], [0.13, '#c9ba92'], [0.17, '#eee3c4'], [0.32, '#20282a']]) (g.fillStyle = col), g.beginPath(), g.arc(w / 2, h, r - a, Math.PI, 0), g.fill();
  (g.strokeStyle = '#8b8f86'), (g.lineWidth = 0.035), g.beginPath(); for (const a of [0.25, 0.5, 0.75]) g.moveTo(w / 2, h), g.lineTo(w / 2 - Math.cos(a * Math.PI) * (r - 0.32), h - Math.sin(a * Math.PI) * (r - 0.32)); g.stroke();
};
const manorSign = (g, w, h) => {
  ground(g, w, h, '#ece6d3'), (g.strokeStyle = '#4a4038'), (g.lineWidth = 0.02), g.strokeRect(0.05, 0.05, w - 0.1, h - 0.1), (g.strokeStyle = '#7c3b30'), (g.lineWidth = 0.03);
  g.beginPath(), g.arc(w / 2 - 0.08, 0.4, 0.15, 0.6, 5), g.moveTo(w / 2 + 0.1, 0.2), g.quadraticCurveTo(w / 2 - 0.1, 0.5, w / 2 + 0.05, 0.66), g.stroke();
  says(g, 'ATHENS MANOR HOUSES', w / 2, h * 0.75, w * 0.88, 'slab', 0.13, '#4a3029'), says(g, 'SUITES AND APARTMENTS', w / 2, h * 0.87, w * 0.6, 'plain', 0.06, '#4a3029');
};

/** Embroidery and lace, hung close together. */
const lace = (g, w, h, seed) => {
  const r = dice(seed); glass(g, 0, 0, w, h, '#a89c7e', '#5d5443');
  for (const row of [0, 1]) for (let x = 0.05; x < w; x += 0.34 + 0.12 * r()) {
    const a = 0.34 + 0.1 * r(), y = row ? h * (0.55 + 0.1 * r()) : 0.8, end = row ? h - 0.12 : h * (0.5 + 0.2 * r()), n = 4, c = ['#ebe5d5', '#e3dac3', '#d9cfb6', '#efeade', '#a9ab92'][Math.floor(r() * 5)];
    (g.fillStyle = c), g.fillRect(x, y, a, end - y); for (let k = 0; k < n; k++) g.beginPath(), g.arc(x + (a * (k + 0.5)) / n, end, a / n / 2, 0, Math.PI), g.fill();
    (g.fillStyle = 'rgba(110,90,60,.45)'); for (let v = y + 0.12; v < end; v += 0.16) for (let k = 0; k < 3; k++) g.beginPath(), g.arc(x + a * (0.22 + 0.28 * k), v + 0.03 * (k % 2), 0.022, 0, 7), g.fill(); box(g, 'rgba(70,60,40,.4)', x + a - 0.03, y, 0.03, end - y);
  }
};
const linen = (g, w, h) => { lace(g, w, h, 7), box(g, '#e4e0d6', 0, 0, w, 0.75), scrawl(g, w * 0.55, 0.3, 1.2, 0.2, '#4a4238', 9), box(g, '#26375e', 0.25, 0.12, 0.5, 0.36), box(g, '#fff2c8', 0, 0.75, w, 0.06); for (const x of [0, w / 2, w - 0.06]) box(g, '#d9d4c6', x, 0.75, 0.06, h); };
/** The entrance on the cut corner, with printed towels on its left. */
const broderie = (g, w, h) => {
  ground(g, w, h, '#e4e0d6'), says(g, 'La Broderie', w / 2, 0.4, w * 0.92, 'brush', 0.56, '#2b2420'), box(g, '#eeeae0', 0.1, 0.85, 0.75, h - 0.95);
  for (const [y, c] of [[1.3, '#27415f'], [2.85, '#2b6478']]) for (const [a, col] of [[0.27, c], [0.2, '#eeeae0'], [0.15, c], [0.07, '#eeeae0']]) (g.fillStyle = col), g.beginPath(), g.arc(0.47, y, a, 0, 7), g.fill(); for (const y of [1.85, 2.15]) (g.fillStyle = '#34566e'), g.beginPath(), g.ellipse(0.47, y, 0.27, 0.1, 0, 0, 7), g.fill();
  glass(g, 0.95, 0.85, 1.2, h - 0.85, '#8d7a5b', '#2c2620'); for (let x = 1; x < 2.1; x += 0.12) coat(g, x, 1.4, 0.16, 0.4, '#d8b9a4'); ['#7d3b2e', '#c9b892', '#94683f', '#b9a27a', '#6f2f2a', '#d2c4a4'].forEach((c, k) => box(g, c, 1.05 + 0.36 * (k % 3), h - 0.9 + 0.4 * (k > 2), 0.33, 0.36));
  box(g, '#cfc3a6', 2.25, 0.85, w - 2.35, 1.1), box(g, '#6d7f84', 2.32, 0.95, w - 2.5, 0.9), box(g, '#cfc3a6', 2.25, 2.05, w - 2.35, 1.2), box(g, '#8f6a4a', 2.33, 2.2, w - 2.51, 0.9);
};
const rugs = (g, w, h) => {
  lace(g, w, h, 21), box(g, '#e4e0d6', 0, 0, w, 0.75), box(g, '#2b2622', 0, 0.75, 1.05, h);
  for (const [y, c] of [[0.85, '#5a6468'], [1.75, '#b98c5b'], [2.65, '#d8d0bf']]) { box(g, '#8d8a80', 0.08, y, 0.88, 0.82), (g.fillStyle = c), g.beginPath(), g.moveTo(0.52, y + 0.05), g.lineTo(0.92, y + 0.41), g.lineTo(0.52, y + 0.77), g.lineTo(0.12, y + 0.41), g.fill(); }
  scrawl(g, w - 1.5, 0.25, 1.3, 0.25, '#2e2a26', 3); for (const x of [1.05, 2.6, w - 0.06]) box(g, '#4a4038', x, 0.75, 0.06, h);
};
const volcano = (g, w, h) => {
  ground(g, w, h, '#161616'); const f = g.createLinearGradient(0, 0, 0, 0.5); f.addColorStop(0, '#d98a2b'), f.addColorStop(1, '#161616'), (g.fillStyle = f), g.fillRect(0, 0, w, 0.5);
  (g.fillStyle = '#111'), g.beginPath(), g.arc(1.3, 0.48, 0.38, 0, 7), g.fill(), (g.strokeStyle = '#d99a35'), (g.lineWidth = 0.05), g.stroke(), (g.fillStyle = '#d99a35'), g.beginPath(), g.moveTo(1.05, 0.65), g.lineTo(1.3, 0.25), g.lineTo(1.55, 0.65), g.fill();
  says(g, 'VOLCANO', w * 0.55, 0.42, 2.6, 'slab', 0.4, '#a8812f'), says(g, 'CANNABIS SHOP', w * 0.55, 0.8, 3.2, 'slab', 0.28, '#c9c4b6');
  glass(g, 0.15, 1.1, 1.7, h - 1.1, '#2e302d', '#101010'), glass(g, 2.05, 1.1, 1, h - 1.2, '#3a3d38', '#141414'), glass(g, 4.6, 1.1, w - 4.8, h - 1.2, '#3a403d', '#121414'), box(g, '#a1a29d', 0.98, 1.1, 0.05, h), box(g, '#e8e6df', 0.15, 1.1, 1.7, 0.4);
  const r = dice(11); for (let k = 0; k < 44; k++) { const x = k % 2 ? 0.55 : 1.45, y = 1.7 + 1.5 * r(); (g.fillStyle = '#e0a72c'), g.beginPath(), g.arc(x + (r() - 0.5) * 0.7 * ((y - 1.4) / 1.8), y, 0.05, 0, 7), g.fill(); }
  box(g, '#33241a', 3.25, 1.1, 1.15, h); for (let y = 1.5; y < h - 0.3; y += 0.28) box(g, '#b77f33', 3.45, y, 0.75, 0.05);
};

const unity = (g, w, h, shelves) => {
  ground(g, w, h, '#26282a'), box(g, '#3a3d40', 0, 0, w, 0.4); for (let y = 0.45; y < 1.5; y += 0.1) box(g, '#3b3e40', 0, y, w, 0.05); glass(g, 0.18, 1.5, w - 0.36, h - 1.65, shelves ? '#d0b67a' : '#8a8674', shelves ? '#5a4c33' : '#1f201d'); const r = dice(shelves ? 31 : 13);
  if (shelves) { for (let j = 0; j < 5; j++) for (let x = 0.3; x < w - 0.4; x += 0.22) box(g, ['#c8452f', '#2f6fa8', '#e0b530', '#3f8a55', '#e8e4da'][Math.floor(r() * 5)], x, 1.7 + j * 0.36, 0.16, 0.24); box(g, '#2f7d4d', 0.35, h - 0.85, 0.55, 0.68), box(g, '#24519a', 1.05, h - 0.85, 0.6, 0.68), box(g, '#e2b92e', 1.05, h - 0.6, 0.6, 0.14); }
  else for (let k = 0; k < 6; k++) coat(g, 0.3 + (k * (w - 1)) / 5, h - 1.75 + 0.2 * r(), 0.45, 0.95, ['#1d1f22', '#8d3a32', '#59645a', '#c9c2b0'][k % 4]);
  box(g, '#26282a', w / 2 - 0.04, 1.5, 0.08, h);
};
const unitySign = (g, w, h) => { ground(g, w, h, '#f2f1ed'), box(g, '#17181a', 0, 0, w, 0.03), box(g, '#17181a', 0, h - 0.03, w, 0.03), box(g, '#17181a', 0, 0, 0.03, h), box(g, '#17181a', w - 0.03, 0, 0.03, h); box(g, '#141414', w * 0.34, h * 0.17, w * 0.13, h * 0.34), box(g, '#141414', w * 0.34, h * 0.38, w * 0.32, h * 0.13), box(g, '#141414', w * 0.53, h * 0.12, w * 0.13, h * 0.39), says(g, 'UNITY', w / 2, h * 0.7, w * 0.76, 'plain', h * 0.24, '#141414', 800); };
const oldDoor = (g, w, h) => { ground(g, w, h, '#4b3226'), box(g, '#2d201a', 0.12, 0.15, w - 0.24, 0.7), box(g, '#2d201a', 0.12, 1, w / 2 - 0.18, h - 1.2), box(g, '#2d201a', w / 2 + 0.06, 1, w / 2 - 0.18, h - 1.2), scrawl(g, 0.15, 1.2, 1.1, 0.7, '#d9d4cc', 3), scrawl(g, 0.2, 1.9, 1, 0.6, '#c9c4bc', 8); };
const TAN = '#a58a55';
const tailor = (g, w, h) => { ground(g, w, h, TAN), box(g, '#17181a', 0, h * 0.8, w, h * 0.2), says(g, 'TAILOR MADE', w / 2, h * 0.31, w * 0.92, 'plain', h * 0.32, '#f6f3ea', 800), says(g, 'COFFEE ROASTERS', w / 2, h * 0.63, w * 0.72, 'plain', h * 0.16, '#efe6cf'), says(g, 'VENETI BAKERY', w / 2, h * 0.905, w * 0.6, 'slab', h * 0.13, '#e9e4d6'); };
const flag = (g, w, h) => { ground(g, w, h, TAN), box(g, '#17181a', 0, h * 0.84, w, h * 0.16), (g.strokeStyle = '#f6f3ea'), (g.lineWidth = 0.035), g.beginPath(), g.ellipse(w / 2, h * 0.22, 0.14, 0.05, 0.7, 0, 7), g.stroke(), g.beginPath(), g.ellipse(w / 2, h * 0.22, 0.14, 0.05, -0.7, 0, 7), g.stroke(), says(g, 'TAILOR MADE', w / 2, h * 0.55, w * 0.9, 'plain', h * 0.2, '#f6f3ea', 800), says(g, 'COFFEE ROASTERS', w / 2, h * 0.73, w * 0.7, 'plain', h * 0.09, '#efe6cf'); };
const bakery = (g, w, h) => {
  ground(g, w, h, '#1d1a17'), glass(g, 0.12, 0.1, w - 0.24, h - 0.15, '#d59a4d', '#6a4322'); const r = dice(19);
  for (let j = 0; j < 5; j++) { const y = 0.65 + j * 0.45; box(g, '#5f3d20', 0.2, y, w - 0.4, 0.05); for (let x = 0.25; x < w - 0.4; x += 0.24) (g.fillStyle = ['#e8c07a', '#b8752f', '#f0ddb0'][Math.floor(r() * 3)]), g.beginPath(), g.ellipse(x + 0.1, y - 0.06, 0.1, 0.06, 0, 0, 7), g.fill(); }
  for (const x of [0.02, w * 0.36, w * 0.68, w - 0.1]) box(g, '#1d1a17', x, 0, 0.08, h);
};
const celestino = (g, w, h) => {
  ground(g, w, h, '#1c2723'); const n = 3, b = w / n, r = dice(23);
  for (let k = 0; k < n; k++) { const x = k * b; glass(g, x + 0.55, 1.15, b - 1.1, h - 1.25, '#a3a392', '#3a4039'), box(g, '#1c2723', x + b / 2 - 0.04, 1.15, 0.08, h), says(g, 'celestino', x + b / 2, 0.75, b - 1, 'plain', 0.42, '#eef0ea'); }
  for (let k = 0; k < 2200; k++) { const j = Math.floor(r() * 4), top = r() < 0.4; (g.fillStyle = ['#18331b', '#234222', '#122a17', '#31502a'][k % 4]), g.beginPath(), g.arc(top ? w * r() : j * b + (r() - 0.5) * 0.7, top ? 0.3 * r() : h * r(), 0.025 + 0.03 * r(), 0, 7), g.fill(); }
};

const WHITE = 0xe6e3dc, TILE = 0x8a4a35, IRON = 0x24282a;
/** A window with a balcony of its own, as the old houses have them. */
const perch = (f, u, y, wide = 2.6, out = 0.9) => ({ box: [f, u - wide / 2, u + wide / 2, y - 0.16, y, 0, out, 0xd9cfb8], rail: [f, u - wide / 2 + 0.05, u + wide / 2 - 0.05, y, 0.95, out - 0.06, 'ornate', IRON] });
const opening = (f, u, y, storey, high = 2.7, a = 1.2) => [f, u - a / 2, u + a / 2, y, y + high, 0.04, WINDOW, 0, 1, storey];

const Y1 = 4.9, Y2 = 9.3, OCHRE = 0xddbd88;
const shoesUp = [perch('L', 4.4, Y1 + 0.2, 3.7), perch('L', 4.4, Y2 + 0.2, 3.7), perch('A', 4, Y1 + 0.2, 5.4), perch('A', 4, Y2 + 0.2, 5.4)];
const shoes = {
  name: 'athinaidos-perikleous shoes', at: AT, seed: 28031, levels: 3, gf: Y1, fh: 4.4, back: 0, first: 1, paint: OCHRE, slab: [0.2, 0xd9cfb8], worn: 0.25,
  ring: [[3, -2.5, 1], [2.5, -12, 0], [19, -12.7, 0], [19.1, -0.3, 1]],
  frames: { L: { wall: 0 }, A: { wall: 3 }, G: { wall: 0, from: [3.05, 2.1], to: [3.05, 0.9] }, H: { wall: 0, from: [2.95, 0.9], to: [2.95, 2.1] } },
  storeys: { 0: [[9.51, 'blind']], 3: [[16.25, 'blind']] },
  plain: [['L', 0, null, -0.8, Y1, 0, WHITE], ['A', 0, 9, -0.8, Y1, 0, WHITE], ['A', 9, null, -0.8, Y1, 0, 0xcfcac0]],
  panes: [1, 2].flatMap((s) => { const y = s === 1 ? Y1 : Y2; return [opening('L', 4.4, y + 0.2, s), opening('L', 7.6, y + 1, s, 2, 1.1), opening('A', 2.6, y + 0.2, s), opening('A', 5.4, y + 0.2, s), opening('A', 9.4, y + 1, s, 2, 1.1), opening('A', 13, y + 1, s, 2, 1.1)]; }),
  boxes: [
    ['L', 0, 11.05, 3.65, 4.05, 0, 1.5, WHITE], ['L', 0, 11.15, 4.05, 4.2, 0, 1.6, TILE], ['A', 0.02, 16.25, 3.67, 4.03, 0, 1.48, WHITE], ['A', 0.02, 16.25, 4.03, 4.18, 0, 1.58, TILE],
    ['L', 0, 9.9, 13.6, 13.85, 0, 0.4, 0xd9b27c], ['A', 0, 16.25, 13.61, 13.84, 0, 0.38, 0xd9b27c], ['L', 2.95, 3.05, 3.02, 3.63, 0.9, 2.1, 0x33302c], ['L', 7.9, 8.7, 5.4, 6, 0, 0.35, 0xd6d6d0], ...shoesUp.map((p) => p.box),
  ],
  rails: shoesUp.map((p) => p.rail),
  cloths: [['L', 0.1, 2.9, 3.6, 1.9, 0.7, 0xcbbd9f], ['L', 2.7, 6.1, Y2 + 3.3, 1.3, 0.7, 0xe3dcc8], ['A', 9.6, 13.8, 3.6, 1.8, 0.6, 0x4a4136]],
  boards: [
    ['L', 0.15, 2.95, 0, 3, 0.06, 'eleven', 0.12], ['L', 3.2, 5.6, 0.1, 3.4, 0.06, 'archL', 0.3], ['L', 6.05, 9.45, 0.1, 3.4, 0.06, 'corner', 0.35],
    ['A', 0.08, 5, 0.1, 3.4, 0.06, 'long', 0.35], ['A', 5.5, 7.9, 0.1, 3.4, 0.06, 'archR', 0.3], ['A', 9.3, 13.9, 0, 3.4, 0.06, 'dim', 0.05], ['G', 0, 1.2, 3.02, 3.57, 0.02, 'name', 0.3], ['H', 0, 1.2, 3.02, 3.57, 0.02, 'name', 0.3],
  ],
  pictures: {
    eleven: pic(2.8, 3, clothes(['#e4ded2', '#8d7a63', '#d9cbb4', '#8c2a2a', '#5a1430'])), archL: pic(2.4, 3.3, arched(true)), archR: pic(2.4, 3.3, arched(false)), corner: pic(3.4, 3.3, corner), long: pic(4.92, 3.3, long, 76), dim: pic(4.6, 3.4, dim, 70),
    name: pic(1.2, 0.55, (g, w, h) => { ground(g, w, h, '#ece8de'), says(g, 'ELEVEN', w * 0.38, h * 0.52, w * 0.6, 'plain', 0.2, '#2b2724'), box(g, '#c9972f', w * 0.74, 0.12, 0.07, 0.32), box(g, '#c9972f', w * 0.86, 0.12, 0.07, 0.32), box(g, '#c9972f', w * 0.7, 0.25, 0.32, 0.05); }, 100),
  },
  glows: [['L', 7.6, 1.2, 3, 2.6, 1.8, 1.2], ['A', 3.2, 1.2, 3.4, 2.6, 1.8, 1.2]],
};

const net = { perch: [perch('L', 3, 5.2), perch('L', 7.6, 5.2), perch('L', 3, 9.5), perch('L', 7.6, 9.5)] };
const scaffold = {
  name: 'athinaidos-perikleous scaffold', at: AT, seed: 28020, levels: 3, gf: 5, fh: 4.3, back: 0, first: 1, paint: 0xb9ab92, slab: [0.2, 0xb9ab92], worn: 0.6,
  ring: [[2.5, -12, 1], [1.9, -22.6, 0], [11.2, -22.6, 2], [11.2, -21.2, 2], [17.3, -21.2, 2], [17.3, -15.1, 2], [18.9, -15.2, 0], [19, -12.7, 0]],
  frames: { L: { wall: 0 } },
  storeys: { 0: [[10.62, 'blind']] },
  plain: [['L', 0, null, -0.8, 5, 0, 0x2b2927]],
  panes: [1, 2].flatMap((s) => [3, 7.6].map((u) => opening('L', u, 0.9 + 4.3 * s, s))),
  boxes: [['L', 0, 10.55, 3.8, 4.15, 0, 1.4, 0xc9c5ba], ...net.perch.map((p) => p.box), ...[0.3, 3.7, 7.1, 10.3].map((u) => ['L', u, u + 0.06, 4.15, 14.2, 1.3, 1.36, 0x8a8f8c]), ['L', 0.3, 10.36, 9, 9.08, 1.1, 1.45, 0x8d7450]],
  rails: [...net.perch.map((p) => p.rail), ['L', 5.2, 10.3, 5.6, 8.2, 1.42, 'net', 0x2a9c86], ['L', 0.3, 5.2, 9.2, 4.8, 1.42, 'net', 0x2a9c86]],
  boards: [['L', 0.4, 5, 0, 3.4, 0.06, 'dim', 0.05], ['L', 5.4, 10, 0, 3.4, 0.06, 'dim', 0.05]],
  pictures: { dim: pic(4.6, 3.4, dim, 70) },
};

const CREAM = 0xe6d9b4, GLASS = 0xb9d0c8, BASE = 0x2d3638, TOP = 8.7;
const laneBays = [1.9, 5.1, 8.3], roadBays = [1.2, 4.9, 8.5, 12];
const piers = [['S', [[2.65, 3.35], [6.45, 7.05], [10, 10.65], [13.4, 13.95]]], ['P', [[3.25, 3.75], [6.45, 6.95], [9.65, 10.4], [12.4, 12.9]]], ['C', [[0.05, 0.75], [3.85, 4.5]]]];
const roofs = [['S', 0, 14, 0], ['C', 0, 4.58, 0.02], ['P', 0, 14.5, 0]];
// A picture as dark as this joinery came out pale on these walls, and real panes showed a lit office behind them.
const joinery = [...laneBays.map((u) => ['P', u - 1.25, u + 1.25, 3]), ['P', 10.45, 12.35, 2], ['C', 0.95, 3.65, 2], ['S', roadBays[2] - 1.2, roadBays[2] + 1.2, 3]];
const manor = {
  name: 'athinaidos-perikleous manor', at: AT, seed: 9097, levels: 2, gf: 5, fh: 3.7, back: 0, first: 1, paint: CREAM, slab: [0.1, CREAM],
  ring: [[-7, -4.1, 1], [-20.8, -6.3, 0], [-18.5, -21.3, 0], [-4, -21.2, 1], [-3.2, -6.7, 1]],
  frames: { S: { wall: 0 }, P: { wall: 3 }, C: { wall: 4 }, G: { wall: 3, from: [12.86, 0.1], to: [12.86, 1.6] }, H: { wall: 3, from: [12.98, 1.6], to: [12.98, 0.1] } },
  storeys: { 0: [[13.97, 'blind']], 3: [[14.52, 'blind']], 4: [[4.6, 'blind']] },
  plain: [['S', 0, null, -0.8, 5, 0, CREAM], ['P', 0, null, -0.8, 5, 0, CREAM], ['C', 0, null, -0.8, 5, 0, CREAM]],
  panes: [['P', 10.6, 12.1, 5.5, 7.1, 0.04, WINDOW, 0, 1, 1]],
  boxes: [
    ...joinery.map(([f, a, z]) => [f, a, z, -0.1, 4.4, 0, 0.06, 0x232d30]),
    ...joinery.flatMap(([f, a, z, n]) => [[f, a + 0.2, z - 0.2, 1, 3.15, 0, 0.08, 0x0f1518], ...(n === 3 ? [[f, a + 0.2, z - 0.2, 3.4, 3.85, 0, 0.08, 0x7c8d8f]] : []), ...Array.from({ length: n - 1 }, (_, k) => a + 0.2 + ((z - a - 0.4) * (k + 1)) / n).map((u) => [f, u - 0.04, u + 0.04, 1, n === 3 ? 3.85 : 3.15, 0, 0.1, 0x2f3b3f])]),
    ...piers.flatMap(([f, list]) => list.flatMap(([a, z]) => [[f, a, z, 0.95, 4.7, 0, 0.12, CREAM], [f, a - 0.04, z + 0.04, -0.8, 0.95, 0, 0.17, BASE], [f, a - 0.05, z + 0.05, 4.5, 4.7, 0, 0.18, 0xeee3c4]])),
    ...roofs.flatMap(([f, a, z, d]) => [[f, a, z, 7.45 + d, 7.6 + d, 0, 0.14, 0xeee3c4], [f, a, z, 7.95 + d, 8.35 - d, 0, 0.4 - d, 0xddcfa6], [f, a, z, 8.35 - d, 8.6 - d, 0, 0.75 - d, 0xeee3c4], [f, a, z, 8.6 - d, TOP + 0.12 - d, 0, 0.9 - d, TILE]]),
    ['S', 0, 14, 4.86, 4.9, 0, 1.9, GLASS], ['C', 0, 4.58, 4.88, 4.92, 0, 1.88, GLASS], ['P', 0, 12.9, 4.86, 4.9, 0, 1.9, GLASS],
    ...[['S', [0.1, 3, 6.75, 10.3, 13.6]], ['P', [0.3, 3.5, 6.7, 10, 12.65]]].flatMap(([f, us]) => us.flatMap((u) => [[f, u - 0.03, u + 0.03, 3.6, 4.86, 0.12, 0.2, IRON], ...[[0.2, 0.36, 3.9, 4.2], [0.36, 0.6, 4.2, 4.42], [0.6, 0.95, 4.42, 4.6], [0.95, 1.4, 4.6, 4.76]].map(([o, q, y, v]) => [f, u - 0.03, u + 0.03, y, v, o, q, IRON]), [f, u - 0.03, u + 0.03, 4.76, 4.86, 0.2, 1.85, IRON]])),
    ['P', 12.86, 12.98, 3.3, 4.6, 0.1, 1.6, 0x4a4038], ['P', 14.3, 14.42, 0, 7.4, 0, 0.12, 0xe9e4d6],
    ...[[10.35, 10.6], [12.1, 12.35]].map(([a, z]) => ['P', a, z, 5.4, 7.3, 0, 0.08, 0xeee3c4]), ['P', 10.3, 12.4, 7.12, 7.32, 0, 0.16, 0xeee3c4],
  ],
  rails: [...joinery.filter((j) => j[3] === 3).map(([f, a, z]) => [f, a + 0.2, z - 0.2, 1, 0.9, 0.14, 'bars', IRON]), ['S', 0, 14, 4.9, 0.32, 1.88, 'ornate', IRON], ['C', 0, 4.58, 4.92, 0.32, 1.86, 'ornate', IRON], ['P', 0, 12.9, 4.9, 0.32, 1.88, 'ornate', IRON]],
  boards: [
    ['P', 10.65, 12.15, 3.4, 3.95, 0.09, 'over', 0.15], ['C', 1.3, 3.3, 3.4, 3.95, 0.09, 'over', 0.15],
    ...[0, 1, 3].map((k) => ['S', roadBays[k] - 1.2, roadBays[k] + 1.2, 0, 4.4, 0.05, 'shutter']),
    ...laneBays.map((u) => ['P', u - 1.25, u + 1.25, 5.3, 6.55, 0.05, 'fan']), ...roadBays.map((u) => ['S', u - 1.2, u + 1.2, 5.3, 6.55, 0.05, 'fan']), ['C', 1.05, 3.55, 5.3, 6.55, 0.05, 'fan'],
    ['G', 0, 1.5, 3.3, 4.6, 0.02, 'sign', 0.25], ['H', 0, 1.5, 3.3, 4.6, 0.02, 'sign', 0.25],
  ],
  pictures: { shutter: pic(2.4, 4.4, shutter, 36), fan: pic(2.5, 1.25, fan, 72), over: pic(1.7, 0.55, (g, w, h) => { ground(g, w, h, '#ece6d3'), says(g, 'ATHENS MANOR HOUSES', w / 2, h / 2, w * 0.9, 'slab', 0.17, '#5d3a30'); }, 110), sign: pic(1.5, 1.3, manorSign, 105) },
  street: [['orange', 'P', 9.9, 1.2, 0.5], ['orange', 'P', 12.9, 1.2, 0.5], ...[1, 2.1, 3.2, 4.6].map((u) => ['scooter', 'P', u, 1.5])],
  glows: [['P', 11.4, 1.2, 3, 2, 1.8, 1]],
};

const pale = (f, a, z, n) => [[f, a, z, 4.95, 6.4, 0, 0.05, 0x8f9994], ...Array.from({ length: n + 1 }, (_, k) => a + ((z - a) * k) / n).map((u) => [f, u - 0.06, u + 0.06, 4.9, 6.45, 0, 0.09, 0xe9e5da])];
const linens = {
  name: 'athinaidos-perikleous linens', at: AT, seed: 22380, levels: 2, gf: 4.3, fh: 2.9, back: 0, first: 1, paint: 0xddd5c2, slab: [0.1, 0xddd5c2],
  // The cut corner is drawn wider than on the map: a door, a row of towels and a carpet hang on it.
  ring: [[-23.4, 7.6, 0], [-21.7, 0.4, 1], [-4.6, 2.7, 1], [-2.5, 4.8, 1], [-2.5, 8.5, 0], [-7.3, 8.5, 0], [-7.3, 5.8, 0]],
  frames: { N: { wall: 1 }, C: { wall: 2 }, E: { wall: 3 } },
  storeys: { 1: [[17.25, 'blind']], 2: [[2.97, 'blind']], 3: [[3.7, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.3, 0, WHITE], ['C', 0, null, -0.8, 4.3, 0, WHITE], ['E', 0, null, -0.8, 4.3, 0, WHITE]],
  boxes: [['N', -0.5, 17.25, 3.75, 4.1, 0, 1.4, 0xc4bbad], ['N', -0.5, 17.25, 4.1, 4.25, 0, 1.5, TILE], ['C', -0.5, 3.45, 3.77, 4.08, 0, 1.38, 0xc4bbad], ['C', -0.5, 3.45, 4.08, 4.23, 0, 1.48, TILE], ['E', 0, 4.2, 3.79, 4.06, 0, 1.36, 0xc4bbad], ['E', 0, 4.2, 4.06, 4.21, 0, 1.46, TILE],
    ['N', 0, 17.25, 7, 7.2, 0, 0.6, TILE], ['C', 0, 2.97, 7.02, 7.18, 0, 0.58, TILE], ['E', 0, 3.7, 7.01, 7.19, 0, 0.59, TILE], ['N', 4.5, 5, -0.8, 3.75, 0, 0.1, 0xb5b1a6],
    ...pale('N', 0.4, 4.4, 3), ...pale('N', 5.2, 11, 4), ...pale('N', 12, 16.8, 3), ...pale('C', 0.3, 2.67, 2), ...pale('E', 0.4, 3.4, 2)],
  boards: [['N', 0.35, 4.4, 0.35, 3.7, 0.06, 'linen', 0.3], ['N', 5.1, 12.1, 0, 3.6, 0.06, 'volcano', 0.15], ['N', 12.4, 17, 0, 3.4, 0.06, 'dim', 0.05], ['E', 0.05, 3.6, 0.25, 3.7, 0.06, 'rugs', 0.3], ['C', 0.05, 2.92, 0.05, 3.7, 0.06, 'broderie', 0.3]],
  pictures: { linen: pic(4.05, 3.35, linen, 76), rugs: pic(3.55, 3.45, rugs, 76), broderie: pic(2.87, 3.65, broderie, 90), volcano: pic(7, 3.6, volcano, 74), dim: pic(4.6, 3.4, dim, 70) },
  street: [['clear', 'E', 2.7, 5, 1.2, 'tree'], ['plane', 'E', 2.7, 5, 0.8], ['mulberry', 'E', -12, 5, 1.2], ['lamp', 'E', -1.2, 3.4], ...[5, 7, 9, 11, 13, 15].map((u) => ['bollard', 'N', u, 1.25])],
  glows: [['E', 2, 1.2, 3, 2, 1.8, 1.2], ['N', 2.4, 1.2, 3, 2, 1.8, 1.2]],
};

const highs = [1.6, 4.7, 7.8], iron = [perch('E', 7.8, 4.6), perch('E', 1.6, 4.6), perch('E', 4.7, 8.6)];
const dresses = {
  name: 'athinaidos-perikleous celestino', at: AT, seed: 22376, levels: 3, gf: 4.4, fh: 4, back: 0, first: 1, paint: 0xe0dbcf, slab: [0.15, 0xe0dbcf],
  ring: [[-1.4, 17.8, 0], [-29, 17.6, 2], [-28.7, 13.6, 0], [-24.9, 14.1, 0], [-23.4, 7.6, 0], [-7.3, 5.8, 0], [-7.3, 8.5, 0], [-2.5, 8.5, 1]],
  frames: { E: { wall: 7 } },
  storeys: { 7: [[9.36, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.4, 0, 0xe0dbcf]],
  panes: [1, 2].flatMap((s) => highs.map((u) => opening('E', u, 0.6 + 4 * s, s))),
  boxes: [['E', 0, 9.36, 4.1, 4.3, 0, 0.2, 0xece8de], ['E', 0, 9.36, 8.1, 8.25, 0, 0.18, 0xece8de], ['E', 0, 9.36, 11.9, 12.2, 0, 0.5, 0xece8de], ...[1, 2].flatMap((s) => highs.map((u) => ['E', u - 0.8, u + 0.8, 3.4 + 4 * s, 3.55 + 4 * s, 0, 0.2, 0xece8de])), ...iron.map((p) => p.box)],
  rails: iron.map((p) => p.rail),
  boards: [['E', 0.3, 9.05, 0, 3.8, 0.06, 'shop', 0.25]],
  pictures: { shop: pic(8.75, 3.8, celestino, 62) },
  glows: [['E', 4.7, 1.2, 4, 2, 1.8, 1.2]],
};

const PEACH = 0xcbb8a0, F1 = 6, doors = [3.4, 8.6, 14.6, 18.9], ledges = doors.map((u) => perch('N', u, F1 + 0.3, 2.6, 0.9));
const sneakers = {
  name: 'athinaidos-perikleous unity', at: AT, seed: 11791, levels: 4, gf: F1, fh: 3.7, back: 0, first: 1, paint: PEACH, slab: [0.16, 0xd5cbb9], worn: 0.35,
  ring: [[4.2, 7.7, 1], [8, 4.2, 1], [28.5, 6.3, 0], [28.4, 23.3, 2], [23.2, 23.2, 2], [23.1, 18.8, 0], [4.8, 16.8, 1]],
  frames: { C: { wall: 0 }, N: { wall: 1 }, W: { wall: 6 }, G: { wall: 1, from: [17.8, 1.4], to: [17.8, 0.15] }, H: { wall: 1, from: [17.7, 0.15], to: [17.7, 1.4] }, I: { wall: 6, from: [2.95, 0.15], to: [2.95, 1.4] }, J: { wall: 6, from: [3.05, 1.4], to: [3.05, 0.15] } },
  storeys: { 0: [[5.17, 'blind']], 1: [[20.61, 'blind']], 6: [[9.12, 'blind']] },
  plain: [['C', 0, null, -0.8, F1, 0, 0xd6c6b2], ['N', 0, null, -0.8, F1, 0, PEACH], ['W', 0, null, -0.8, F1, 0, PEACH]],
  panes: [...[1, 2, 3].flatMap((s) => { const y = F1 + 3.7 * (s - 1); return [...doors.map((u) => opening('N', u, y + (s === 1 ? 0.3 : 1), s, s === 1 ? 2.7 : 1.9)), opening('C', 2.6, y + 0.3, s), opening('W', 2.4, y + 0.8, s, 2.1), opening('W', 6.6, y + 0.8, s, 2.1)]; })],
  boxes: [
    ['W', 4.6, 8.4, 0.1, 3.2, 0, 0.05, 0x3b4649], ...[4.6, 5.85, 7.1, 8.32].map((u) => ['W', u, u + 0.08, 0.1, 3.2, 0, 0.09, 0xb9bab4]), ['W', 4.6, 8.4, 2.4, 2.48, 0, 0.08, 0xb9bab4], ['W', 4.6, 8.4, -0.1, 0.4, 0, 0.1, 0xa9a59b], ['N', 17.7, 17.8, 3.3, 4.3, 0.15, 1.4, 0x2a2622], ['W', 2.95, 3.05, 3.3, 4.3, 0.15, 1.4, 0x2a2622], ['N', 18.1, 20.3, 3.5, 3.95, 0, 0.45, 0x2e3133], ...[0.6, 4.6].map((u) => ['C', u - 0.05, u + 0.05, 2.7, 3, 0, 0.1, 0xf0e8d6]), ['N', 1.9, 18, 2.1, 2.75, 0, 0.03, 0xdcdedd], ['N', 0, 20.6, 5.6, 5.8, 0, 0.12, 0xd5cbb9], ['C', 0, 5.17, 5.61, 5.79, 0, 0.1, 0xd5cbb9], ['W', 0, 9.12, 5.6, 5.8, 0, 0.12, 0xd5cbb9],
    ['N', 3.2, 6.6, 4.35, 4.75, 0, 0.45, 0x2e3133], ['N', 7.7, 11.1, 4.35, 4.75, 0, 0.45, 0x2e3133], ...ledges.map((p) => p.box), perch('C', 2.6, F1 + 0.3).box,
    ...[0.3, 5.3, 10.3, 15.3, 20.2].map((u) => ['N', u, u + 0.07, 12.6, 17.6, 1.2, 1.27, 0x8b5a3e]), ['N', 0.2, 20.4, 12.5, 12.62, 0.1, 1.4, 0x86684a],
  ],
  rails: [...ledges.map((p) => p.rail), perch('C', 2.6, F1 + 0.3).rail, ['N', 0.2, 20.4, 13, 4.4, 1.32, 'net', 0xa88b68]],
  boards: [
    ['N', 0.3, 1.7, 0, 3.1, 0.06, 'door'], ['N', 1.85, 2.95, 2.9, 4, 0.1, 'sign', 0.35], ['N', 3.3, 6.5, 0.2, 4.4, 0.06, 'unity', 0.3], ['N', 7.8, 11, 0.2, 4.4, 0.06, 'unity', 0.3], ['N', 11.7, 13.1, 2.9, 4.3, 0.1, 'sign', 0.35], ['N', 14.2, 17.4, 0.2, 4.4, 0.06, 'shelves', 0.3],
    ['N', 18.2, 20.2, 0.1, 3.4, 0.06, 'bakery', 0.4], ['C', 1.3, 3.9, 0, 3.2, 0.06, 'bakery', 0.45], ['C', 1.1, 4.1, 3.2, 4.35, 0.12, 'tailor', 0.4], ['C', 1.35, 3.85, 4.4, 5.55, 0.06, 'roller'],
    ['W', 0.6, 2.7, 0.1, 3.3, 0.06, 'bakery', 0.4], ['W', 4.6, 8.4, 3.2, 4.9, 0.06, 'roller'], ...['G', 'H', 'I', 'J'].map((f) => [f, 0, 1.25, 3.3, 4.3, 0.02, 'flag', 0.35]),
  ],
  pictures: {
    door: pic(1.4, 3.1, oldDoor), sign: pic(1.2, 1.2, unitySign, 100), unity: pic(3.2, 4.2, (g, w, h) => unity(g, w, h, false), 74), shelves: pic(3.2, 4.2, (g, w, h) => unity(g, w, h, true), 74), tailor: pic(3, 1.15, tailor, 100), flag: pic(1.25, 1, flag, 100), bakery: pic(2.6, 3.2, bakery, 76),
    roller: pic(3.1, 3.4, shutter, 40),
  },
  street: [15, 17.5, 20].map((u) => ['bollard', 'N', u, 1.3]),
  glows: [['N', 5, 1.2, 3, 2.4, 1.8, 1.2], ['N', 9.4, 1.2, 3, 2.4, 1.8, 1.2], ['N', 15.8, 1.2, 3, 2.4, 1.8, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_26': { 28031: shoes, 28020: scaffold, 9097: manor, 22380: linens, 22376: dresses, 11791: sneakers } };
