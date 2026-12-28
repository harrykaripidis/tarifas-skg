// Αγλαοφώντος with Πριγκηποννήσων in Γκύζη. Measured on Mapillary 127552863346294, 588767589411855, 763563171514698 and 1197699674356107 (April 2022), and on 708736220456429, 156209103574551, 1163759897743631,
// 1054138035191303, 167298322353104, 385515103528442, 168269178946522, 972367023438463, 565198368363906, 4824965100962473 and 1074416846471484 (February 2022).
// The April photographs lie some 3.8 m too far west on the map: the shops are set by the party walls, not by the metres of the photographs.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, film, ground, plate, says } from './draw.js';

const AT = [1357, -2206];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const dot = (g, x, y, r, col) => { (g.fillStyle = col), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(); };

function toySign(g, w, h) {
  ground(g, w, h, '#e9e2d2');
  ['#c9463a', '#e08a35', '#e6c84a', '#5b9a5a', '#4a78b0'].forEach((c, k) => { (g.strokeStyle = c), (g.lineWidth = 5), g.beginPath(), g.arc(w * 0.09, h * 0.95, h * (0.8 - 0.09 * k), Math.PI, 0), g.stroke(); });
  dot(g, w * 0.21, h * 0.45, 13, '#f4f0ea'), dot(g, w * 0.21, h * 0.75, 11, '#d0615f'), dot(g, w * 0.3, h * 0.6, 9, '#6d8fb0'), dot(g, w * 0.35, h * 0.55, 8, '#d9a94c'), dot(g, w * 0.4, h * 0.65, 8, '#8a6fa0');
  (g.fillStyle = '#b9ae9a'), g.fillRect(w * 0.47, 0, 4, h);
  const cols = ['#c23b34', '#d9822b', '#3f8a4c', '#3d6cab', '#b04a8a']; [...'πολυπλευρο'].forEach((c, k) => says(g, c, w * (0.53 + 0.029 * k), h * 0.36, 40, 'plain', h * 0.52, cols[k % 5], 800));
  (g.fillStyle = '#8d3a34'), g.fillRect(w * 0.53, h * 0.76, w * 0.2, 5); ['ΧΑΡΤΙΚΑ', 'ΣΧΟΛΙΚΑ', 'ΓΡΑΦΙΚΗ ΥΛΗ', 'ΦΩΤΟΤΥΠΙΕΣ'].forEach((t, k) => says(g, t, w * 0.91, h * (0.16 + 0.225 * k), w * 0.15, 'plain', h * 0.2, '#6b3f3a'));
}
function toys(g, w, h) {
  ground(g, w, h, '#e6d9b4'); const r = dice(11);
  for (const [a, b] of [[0.02, 0.36], [0.62, 0.98]]) {
    (g.fillStyle = '#8c2c26'), g.fillRect(w * a, 0, w * (b - a), h * 0.94), (g.fillStyle = '#1f2224'), g.fillRect(w * a + 6, 6, w * (b - a) - 12, h * 0.84);
    for (let k = 0; k < 60; k++) (g.fillStyle = ['#b8433a', '#d8cdb8', '#4f78a0', '#cfa23f', '#5c8a5c', '#c98aa0'][k % 6]), g.fillRect(w * (a + 0.015) + r() * w * (b - a - 0.07), h * (0.16 + 0.17 * (k % 4)), 9 + 10 * r(), 16);
  }
  (g.fillStyle = '#17181a'), g.fillRect(w * 0.4, 0, w * 0.18, h * 0.97); for (let k = 0; k < 5; k++) (g.fillStyle = ['#34343a', '#26262b', '#dcd8d0'][k % 3]), g.fillRect(w * (0.41 + 0.033 * k), h * 0.12, w * 0.025, h * (0.25 + 0.1 * (k % 2)));
  (g.fillStyle = '#e2c63e'), g.fillRect(w * 0.06, h * 0.1, 44, 26);
}
function kiosky(g, w, h) {
  ground(g, w, h, '#3b3e42'); const x = w * 0.09, y = h * 0.36, r = h * 0.17;
  const half = (s, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo(x, y + r * 1.9), g.bezierCurveTo(x + s * r * 2.6, y + r * 0.2, x + s * r * 1.5, y - r * 1.7, x, y - r * 0.5), g.fill(); };
  half(-1, '#c0282d'), half(1, '#3fa35a'), says(g, "KIOSKY'S", w * 0.6, h * 0.38, w * 0.76, 'plain', h * 0.48, '#e9e9e6', 800), says(g, 'ONE STOP ALL', w * 0.56, h * 0.8, w * 0.44, 'plain', h * 0.2, '#e2e2de');
}
const stripes = (g, w, h) => { ground(g, w, h, '#dcdad4'); (g.fillStyle = '#55534f'); for (let x = 0; x < w; x += 20) g.fillRect(x, 0, 10, h); };
function chalk(g, w, h) { ground(g, w, h, '#2b2d30'); (g.strokeStyle = '#c9c9c4'), (g.lineWidth = 2); for (let k = 0; k < 5; k++) g.strokeRect(w * 0.32, h * (0.12 + 0.16 * k), w * 0.36, h * 0.06), g.fillStyle = '#a9a9a4', g.fillRect(w * 0.25, h * (0.2 + 0.16 * k), w * 0.5, 2); }
function wood(g, w, h) {
  ground(g, w, h, '#6e3a1c'); const glass = (x, y, a, b) => { (g.fillStyle = '#2a2320'), g.fillRect(x * w, y * h, a * w, b * h); };
  glass(0.06, 0.03, 0.41, 0.15), glass(0.53, 0.03, 0.41, 0.15);
  for (const x of [0.07, 0.55]) { glass(x, 0.24, 0.38, 0.52), (g.strokeStyle = '#83481f'), (g.lineWidth = 6); for (const y of [0.33, 0.67]) g.beginPath(), g.moveTo(w * x, h * y), g.lineTo(w * (x + 0.38), h * y), g.stroke(); g.strokeRect(w * (x + 0.09), h * 0.24, w * 0.2, h * 0.52); (g.fillStyle = '#5c2d15'), g.fillRect(w * x, h * 0.81, w * 0.38, h * 0.14); }
  (g.fillStyle = '#45210f'), g.fillRect(w * 0.49, h * 0.2, w * 0.02, h * 0.8);
}
function shield(g, w, h) {
  ground(g, w, h, '#de6535'), (g.fillStyle = '#2f2b2b'), g.beginPath(), g.moveTo(w * 0.1, h * 0.12), g.lineTo(w * 0.5, h * 0.03), g.lineTo(w * 0.9, h * 0.12), g.quadraticCurveTo(w * 0.95, h * 0.7, w * 0.5, h * 0.97), g.quadraticCurveTo(w * 0.05, h * 0.7, w * 0.1, h * 0.12), g.fill();
  g.save(), g.translate(w * 0.5, h * 0.45), g.rotate(-0.2), (g.fillStyle = '#e6ddd4'), g.fillRect(-w * 0.46, -h * 0.1, w * 0.92, h * 0.2), (g.fillStyle = '#b03a2c'); for (let k = 0; k < 7; k++) g.fillRect(w * (-0.38 + 0.11 * k), -h * 0.05, w * 0.07, h * 0.1); g.restore();
}
function scrawl(g, w, h) { ground(g, w, h, '#d8c7a4'), (g.fillStyle = '#b99c86'), g.fillRect(w * 0.08, h * 0.05, w * 0.84, h * 0.48); (g.strokeStyle = '#3a3230'), (g.lineWidth = 3), g.beginPath(); const r = dice(5); g.moveTo(w * 0.2, h * 0.7); for (let k = 0; k < 14; k++) g.lineTo(w * (0.15 + 0.7 * r()), h * (0.62 + 0.25 * r())); g.stroke(); }
function driving(g, w, h) { // the name of the owner stands above on the real one
  ground(g, w, h, '#4c546a'), says(g, 'L', w * 0.07, h * 0.48, w * 0.12, 'plain', h * 0.95, '#c5262b', 800), (g.fillStyle = '#33457f'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.24 + 0.095 * k), h * 0.1, w * 0.065, h * 0.2);
  says(g, 'ΣΧΟΛΕΣ ΟΔΗΓΩΝ', w * 0.58, h * 0.66, w * 0.8, 'plain', h * 0.5, '#cf2f33', 800);
}
function hair(g, w, h) { ground(g, w, h, '#a9a4a2'), says(g, 'ΚΟΜΜΩΤΗΡΙΟ', w / 2, h * 0.34, w * 0.9, 'slab', h * 0.42, '#5d2c33'); (g.strokeStyle = '#5d2c33'), (g.lineWidth = 2.5), g.beginPath(); for (let k = 0; k < 40; k++) g.lineTo(w * (0.16 + 0.017 * k), h * (0.76 + 0.09 * Math.sin(k * 2.1))); g.stroke(); }
function lattice(g, w, h) { ground(g, w, h, '#2a2a2c'), (g.strokeStyle = '#dcdcd8'), (g.lineWidth = 2.5), g.beginPath(); for (let x = -h; x < w; x += 12) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(), (g.strokeStyle = '#e8e8e4'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); }
const figure = (g, x, y, r) => { (g.lineWidth = r * 0.12), (g.strokeStyle = '#d6dad8'), g.beginPath(), g.arc(x, y, r, -2.2, 3.4), g.stroke(); for (const [c, s] of [['#d3b83a', 0], ['#3fa79a', r * 0.22]]) (g.strokeStyle = c), (g.lineWidth = r * 0.2), g.beginPath(), g.moveTo(x + s, y - r * 0.6), g.quadraticCurveTo(x - r * 0.5 + s, y, x + s, y + r * 0.2), g.quadraticCurveTo(x + r * 0.3 + s, y + r * 0.5, x - r * 0.1 + s, y + r * 0.85), g.stroke(); };
function physio(g, w, h) { ground(g, w, h, '#3a3b3f'), figure(g, w * 0.5, h * 0.33, h * 0.22), says(g, 'ΕΡΓΑΣΤΗΡΙΟ', w / 2, h * 0.67, w * 0.62, 'plain', h * 0.08, '#d9d9d5', 500), says(g, 'ΦΥΣΙΚΟΘΕΡΑΠΕΙΑΣ', w / 2, h * 0.79, w * 0.9, 'plain', h * 0.115, '#d6c24a'), (g.fillStyle = '#3fa79a'); for (let k = 0; k < 12; k++) g.fillRect(w * (0.16 + 0.058 * k), h * 0.88, w * 0.04, h * 0.045); }
function spine(g, w, h) {
  ground(g, w, h, '#3a3b3f'); for (let k = 0; k < 13; k++) dot(g, w * (0.55 + 0.17 * Math.sin(k * 0.42)), h * (0.06 + 0.025 * k), 5, k < 7 ? '#58b7ab' : '#dfe3e0');
  says(g, 'A Touch of Care', w / 2, h * 0.45, w * 0.8, 'plain', h * 0.028, '#dcdcd8', 500); for (const [c, x] of [['#d3b83a', 0], ['#3fa79a', 20]]) (g.strokeStyle = c), (g.lineWidth = 12), g.beginPath(), g.moveTo(w * 0.4 + x, h * 0.68), g.quadraticCurveTo(w * 0.15 + x, h * 0.8, w * 0.42 + x, h * 0.86), g.quadraticCurveTo(w * 0.6 + x, h * 0.92, w * 0.35 + x, h * 0.98), g.stroke();
}
function checkup(g, w, h) {
  ground(g, w, h, '#b9b9b8'), dot(g, w * 0.06, h * 0.5, h * 0.4, '#c23037'), dot(g, w * 0.06, h * 0.5, h * 0.33, '#dfe3ea'), (g.fillStyle = '#2c4a92'), g.fillRect(w * 0.056, h * 0.3, w * 0.01, h * 0.5), g.fillRect(w * 0.036, h * 0.38, w * 0.05, h * 0.09), dot(g, w * 0.061, h * 0.24, h * 0.07, '#2c4a92');
  says(g, 'CHECK', w * 0.215, h * 0.52, w * 0.2, 'plain', h * 0.62, '#2c4a92', 800), dot(g, w * 0.338, h * 0.52, h * 0.1, '#c9282f'), says(g, 'UP', w * 0.395, h * 0.52, w * 0.09, 'plain', h * 0.62, '#2c4a92', 800), says(g, 'MEDICUS', w * 0.52, h * 0.62, w * 0.145, 'plain', h * 0.32, '#c9282f', 800);
  (g.fillStyle = '#cb2a35'), g.fillRect(w * 0.66, h * 0.1, w * 0.31, h * 0.52), says(g, 'ΔΙΑΓΝΩΣΤΙΚΟ', w * 0.815, h * 0.37, w * 0.28, 'plain', h * 0.32, '#f4eeee');
}
function paw(g, x, y, r) { dot(g, x, y, r, '#6a4334'), dot(g, x, y, r * 0.84, '#e2dfc0'), dot(g, x, y, r * 0.72, '#6a4334'), dot(g, x, y + r * 0.18, r * 0.28, '#eceacb'); for (const [a, b] of [[-0.4, -0.08], [-0.16, -0.36], [0.16, -0.36], [0.4, -0.08]]) dot(g, x + a * r, y + b * r, r * 0.13, '#eceacb'); }
function pets(g, w, h) {
  const top = h * 0.52; ground(g, w, h, '#dfddb9'), paw(g, w * 0.29, top * 0.38, top * 0.34), (g.fillStyle = '#6a4334'), g.fillRect(w * 0.14, top * 0.52, w * 0.3, top * 0.2), says(g, 'PETS VILLE', w * 0.29, top * 0.62, w * 0.28, 'slab', top * 0.16, '#eceacb');
  says(g, 'TAKE CARE OF YOUR PET', w * 0.37, top * 0.9, w * 0.68, 'plain', top * 0.14, '#4a3128');
  (g.fillStyle = '#efeadc'), g.fillRect(w * 0.64, 0, w * 0.36, top * 0.28), says(g, 'ROYAL CANIN', w * 0.82, top * 0.16, w * 0.33, 'plain', top * 0.15, '#c4262e', 800), (g.fillStyle = '#5a3529'), g.fillRect(w * 0.64, top * 0.28, w * 0.36, top * 0.68), says(g, '• ΖΩΟΤΡΟΦΕΣ', w * 0.82, top * 0.42, w * 0.3, 'plain', top * 0.11, '#eee6da'), says(g, '• ΑΞΕΣΟΥΑΡ', w * 0.81, top * 0.57, w * 0.28, 'plain', top * 0.11, '#eee6da'), (g.fillStyle = '#c0453a'), g.fillRect(w * 0.72, top * 0.74, w * 0.22, top * 0.08);
  const y = h * 0.54, f = g.createLinearGradient(0, y, w, h); f.addColorStop(0, '#c99a5c'), f.addColorStop(1, '#e8d59a'), (g.fillStyle = f), g.fillRect(0, y, w, h - y);
  (g.fillStyle = '#4b2c1c'), g.beginPath(), g.ellipse(w * 0.2, h * 0.75, w * 0.2, h * 0.14, 0.25, 0, 7), g.fill(), dot(g, w * 0.36, h * 0.72, h * 0.085, '#6b4128'), (g.fillStyle = '#3a2014'), g.beginPath(), g.ellipse(w * 0.31, h * 0.75, w * 0.03, h * 0.08, 0.2, 0, 7), g.fill(), dot(g, w * 0.4, h * 0.73, 6, '#1c100a');
  says(g, 'Field', w * 0.75, h * 0.62, w * 0.24, 'slab', h * 0.085, '#3f3428'); for (let k = 0; k < 6; k++) (g.fillStyle = ['#d8b13a', '#4d7a4a', '#3f5f8a'][k % 3]), g.fillRect(w * (0.6 + 0.063 * k), h * 0.74, w * 0.052, h * 0.18);
}
function petsTop(g, w, h) { ground(g, w, h, '#dfddb9'), paw(g, w * 0.26, h * 0.38, h * 0.35), (g.fillStyle = '#6a4334'), g.fillRect(w * 0.12, h * 0.52, w * 0.28, h * 0.18), says(g, 'PETS VILLE', w * 0.26, h * 0.61, w * 0.26, 'slab', h * 0.15, '#eceacb'), says(g, 'TAKE CARE OF YOUR PET', w * 0.33, h * 0.88, w * 0.62, 'plain', h * 0.15, '#4a3128'), (g.fillStyle = '#efeadc'), g.fillRect(w * 0.68, 0, w * 0.32, h * 0.3), says(g, 'ROYAL CANIN', w * 0.84, h * 0.16, w * 0.29, 'plain', h * 0.15, '#c4262e', 800), (g.fillStyle = '#5a3529'), g.fillRect(w * 0.68, h * 0.3, w * 0.32, h * 0.7), says(g, 'ΖΩΟΤΡΟΦΕΣ', w * 0.84, h * 0.48, w * 0.27, 'plain', h * 0.13, '#eee6da'), says(g, 'ΑΞΕΣΟΥΑΡ', w * 0.84, h * 0.68, w * 0.25, 'plain', h * 0.13, '#eee6da'); }
function feed(g, w, h) { ground(g, w, h, '#4f7d3c'), [['#a8493c', 0.14], ['#c9b45a', 0.4], ['#7c9a62', 0.66]].forEach(([c, x]) => { (g.fillStyle = c), g.fillRect(w * x, h * 0.16, w * 0.2, h * 0.48), (g.fillStyle = '#e4dcc4'), g.fillRect(w * (x + 0.03), h * 0.3, w * 0.14, h * 0.12); }), (g.fillStyle = '#e9e4d6'), g.fillRect(w * 0.12, h * 0.72, w * 0.76, h * 0.14), (g.fillStyle = '#2f4f2a'), g.fillRect(w * 0.2, h * 0.77, w * 0.6, h * 0.04); }

const WHITE = 0xe9e6de, GREY = 0x3b3e42, BLUE = 0x656e86;
const toyshop = {
  name: 'aglaofontos-prigkiponnison toys', at: AT, seed: 15072, levels: 2, gf: 4.2, fh: 3.1, back: 0, first: 1, paint: WHITE, slab: [0.24, 0xe4e0d6], flats: { rail: 'bars', iron: 0x2e2f31, cloth: false },
  ring: [[-20.2, -23, 2], [-17.3, -24.1, 2], [-16.6, -22.1, 2], [-11.2, -24, 0], [-7.2, -12.8, 1], [-15.5, -9.8, 0]],
  frames: { N: { wall: 4 } },
  storeys: { 4: [[0.5, 'blind'], [7.5, 'flats'], [8.77, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.2, 0, 0xe3d6b2]],
  panes: [['N', 7.75, 8.6, 0, 2.5, 0.05, DOOR]],
  boxes: [['N', 0.3, 7.7, 7.2, 7.42, 0, 1.3, 0xe4e0d6]],
  cloths: [['N', 0.5, 7.4, 3.05, 1.7, 0.85, 0xe08a3c]],
  boards: [['N', 0.5, 7.4, 3.1, 3.85, 0.08, 'toySign', 0.15], ['N', 0.6, 7.3, 0, 2.6, 0.06, 'toys', 0.15]],
  pictures: { toySign: [690, 75, toySign], toys: [600, 230, toys] },
  glows: [['N', 4, 1.2, 2.2, 3, 1.9, 1]],
  street: [['clear', 'N', 5.3, 3.6, 1.5, 'tree'], ['mulberry', 'N', 1.5, 3, 0.75], ['mulberry', 'N', 6, 3, 0.8]],
};
const kiosk = {
  name: 'aglaofontos-prigkiponnison kiosky', at: AT, seed: 15076, levels: 5, gf: 5.2, fh: 3, back: 0, first: 1, paint: 0xd6c6ba, slab: [0.24, 0xb8b192], flats: { rail: 'wall', iron: 0xb9b286, cloth: false },
  ring: [[2.3, -16.3, 1], [-7.2, -12.8, 0], [-12.8, -28.5, 2], [-9.1, -29.8, 2], [-9.9, -32, 2], [-4.1, -34.1, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[0.3, 'blind'], [9.8, 'flats'], [10.12, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.2, 0, GREY]],
  panes: [['N', 0.3, 6.2, 0.05, 2.9, 0.05, BIG, CAFE, 3], ['N', 7.3, 9.4, 3.4, 4.25, 0.05, SHOP, SMALL, 2]],
  boxes: [['N', 0.1, 10, 17.15, 17.4, 0, 1.4, 0xb8b192], ['N', 9.35, 10.05, -0.4, 1.45, 0, 0.35, 0xa9aba6]],
  cloths: [['N', 0, 7, 3.15, 2.3, 0.85, 0xcfcdc6]],
  boards: [['N', 1.6, 5.6, 3.65, 4.85, 0.08, 'sign', 0.5], ['N', 0, 7, 2.32, 3.13, 0, 'stripes', 0, 'cloth'], ['N', 6.5, 7, 0.1, 2.8, 0.07, 'chalk'], ['N', 7.2, 9.2, 0, 2.85, 0.07, 'wood']],
  pictures: { sign: [440, 132, kiosky], stripes: [700, 60, stripes], chalk: [50, 270, chalk], wood: [200, 285, wood] },
  glows: [['N', 3.2, 1.3, 2.6, 3, 2, 1.4]],
  street: [['mulberry', 'N', 1.3, 3, 0.75], ['mulberry', 'N', 6.2, 3, 0.8]],
};
const pink = {
  name: 'aglaofontos-prigkiponnison shield', at: AT, seed: 15068, levels: 3, gf: 3.8, fh: 3.15, back: 0, first: 1, paint: 0xe9dcbc, slab: [0.24, 0xdcae9c], flats: { rail: 'ornate', iron: 0x3a3a3a, cloth: false },
  ring: [[11.5, -19.7, 1], [2.3, -16.3, 0], [-1.7, -27.2, 2], [2.7, -28.7, 2], [1.8, -31.1, 2], [6.7, -32.8, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[0.6, 'blind'], [9.86, 'flats']] },
  plain: [['N', 0, null, -0.8, 3.8, 0, 0xdfd0a8]],
  panes: [['N', 5, 7.3, 0.1, 2.6, 0.05, BIG, SMALL], ['N', 8.95, 9.7, 0, 2.7, 0.05, DOOR]],
  boxes: [['N', 0.4, 9.86, 9.95, 10.17, 0, 1.1, 0xdcae9c]],
  cloths: [['N', 0.7, 4.6, 3.35, 1.7, 1, 0xe3d3bb], ['N', 4.65, 8.8, 3.35, 1.7, 1, 0xde6535]],
  boards: [['N', 1, 3.9, 0, 2.6, 0.06, 'blue'], ['N', 6.2, 7.3, 2.42, 3.3, 0, 'shield', 0, 'cloth'], ['N', 0.04, 0.66, 0.6, 2.5, 0.05, 'scrawl']],
  pictures: { blue: [230, 200, roller('#27407c', '#1c2f60')], shield: [150, 170, shield], scrawl: [70, 200, scrawl] },
  glows: [['N', 7, 1.2, 2.2, 2.4, 1.8, 0.8]],
  street: [['clear', 'N', 6.4, 7.2, 1.5, 'tree'], ['mulberry', 'N', 2.8, 3, 0.75]],
};
const school = {
  name: 'aglaofontos-prigkiponnison school', at: AT, seed: 15071, levels: 2, gf: 4, fh: 3.2, back: 0, first: 1, paint: 0xe8d8b2, slab: [0.26, 0xe6e2d8], flats: { rail: 'ornate', iron: 0x34322f, cloth: false },
  ring: [[-24.1, -21.7, 2], [-22.5, -20.4, 2], [-19.7, -21.5, 0], [-15.5, -9.8, 1], [-21.7, -7.8, 1], [-24.8, -7.5, 1], [-29.8, -9.8, 0]],
  frames: { N: { wall: 3 }, C: { wall: 4 }, W: { wall: 5 } },
  storeys: { 3: [[6.58, 'flats']], 4: [[3.08, 'flats']], 5: [[5.51, 'flats']] },
  plain: [['N', 0, 3.95, -0.8, 4, 0, BLUE], ['N', 3.95, null, -0.8, 4, 0, 0x8b8a8c], ['C', 0, null, -0.8, 4, 0, BLUE], ['W', 0, 2.3, -0.8, 4, 0, 0xcfc4ad], ['W', 2.3, null, -0.8, 4, 0, BLUE]],
  panes: [['N', 0.35, 1.6, 0.25, 2.75, 0.05, BIG, OFFICE], ['N', 2, 3.6, 0.25, 2.75, 0.05, BIG, OFFICE], ['C', 0.35, 1.45, 0.05, 2.75, 0.05, BIG, OFFICE], ['C', 1.75, 2.8, 0.25, 2.75, 0.05, BIG, OFFICE], ['W', 3.3, 5.3, 0.25, 2.75, 0.05, BIG, OFFICE], ['W', 0.9, 2.05, 0, 2.7, 0.05, DOOR], ['N', 4.3, 6.2, 0.05, 1.95, 0.05, SHOP, SMALL, 2]],
  boxes: [['W', 0.6, 0.86, -0.8, 2.95, 0, 0.12, 0xb9ab92], ['W', 2.09, 2.32, -0.8, 2.95, 0, 0.12, 0xb9ab92], ['W', 0.6, 2.32, 2.95, 3.2, 0, 0.12, 0xb9ab92], ['W', 2.5, 3.1, 2.2, 2.65, 0, 0.35, 0xd6d6d0], ['W', 2.5, 3.1, 2.75, 3.2, 0, 0.35, 0xd6d6d0]],
  cloths: [['W', 0.5, 5.2, 6.95, 1.5, 0.5, 0xe2dac6]],
  boards: [['N', 0.15, 3.6, 2.85, 3.65, 0.08, 'driving'], ['C', 0.05, 2.95, 2.9, 3.58, 0.08, 'driving'], ['N', 4.1, 6.45, 2.8, 3.5, 0.08, 'hair', 0.1], ['N', 4.25, 6.25, 2, 2.7, 0.08, 'lattice']],
  pictures: { driving: [350, 82, driving], hair: [250, 75, hair], lattice: [180, 63, lattice] },
  glows: [['N', 5.2, 1.2, 2.2, 2, 1.8, 0.8], ['N', 2, 1.2, 2.4, 2.4, 1.8, 0.8]],
  street: [['clear', 'N', 1.6, 10.5, 1.5, 'tree'], ['bush', 'N', 1.6, 10.5, 1], ['clear', 'W', 2.3, 8.3, 1, 'tree'], ['bush', 'W', 2.3, 8.3, 1], ['clear', 'W', 9.5, 6.3, 1.5, 'tree']],
};
const pet = {
  name: 'aglaofontos-prigkiponnison pets', at: AT, seed: 10819, levels: 5, gf: 4.1, fh: 3.1, back: 0, first: 1, paint: 0xe4cb98, slab: [0.28, 0xe9e5db], flats: { rail: 'bars', iron: 0x37342f, cloth: 0xc9bda6 },
  ring: [[16.4, 14.1, 1], [17.9, 7.7, 1], [33.5, 2.4, 2], [35, 15.3, 2], [27.3, 13.8, 2], [26.4, 16.5, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 } },
  storeys: { 0: [[5.1, 'flats'], [6.57, 'blind']], 1: [[0.4, 'blind'], [8.4, 'flats'], [16.43, 'flats']] },
  plain: [['W', 0, 5.2, -0.8, 4.1, 0, 0xdcd5bd], ['W', 5.2, null, -0.8, 4.1, 0, 0x55565a], ['N', 0, 7.3, -0.8, 4.1, 0, 0xdcc48f], ['N', 7.3, 10.5, -0.8, 4.1, 0, 0x55534f], ['N', 10.5, null, -0.8, 4.1, 0, 0xdcd5bd]],
  panes: [['W', 5.55, 6.45, 0, 2.9, 0.05, DOOR], ['N', 0.7, 3.3, 1.6, 3.2, 0.05, SHOP, SMALL, 2], ['N', 4.6, 5.7, 2.55, 3.5, 0.05, WINDOW], ['N', 7.8, 10, 0, 3, 0.05, DOOR, 0, 2], ['N', 14.1, 15.9, 0.05, 2.1, 0.05, SHOP, SMALL]],
  boxes: [['N', 0.7, 3.3, 0.1, 1.2, 0, 0.05, 0xd9d6cc], ['N', 3.7, 6.8, 0.1, 1.5, 0, 0.05, 0x4a4540]],
  rails: [['N', 0.6, 3.4, 0.08, 1.5, 0.9, 'bars', 0x2c2a28]],
  cloths: [['W', 0.3, 5, 10.1, 1.6, 0.9, 0xd8603a], ['N', 8.6, 16.2, 10.1, 1.6, 0.9, 0xd8603a]],
  boards: [['W', 0.25, 5.1, 0.1, 3.6, 0.07, 'pets', 0.1], ['N', 10.7, 16.2, 2.2, 3.65, 0.07, 'petsTop', 0.1], ['N', 10.8, 13.8, 0.1, 2.05, 0.06, 'feed'], ['N', 3.7, 6.8, 1.7, 2.3, 0.08, 'furniture', 0.1]],
  pictures: { pets: [520, 375, pets], petsTop: [550, 145, petsTop], feed: [240, 156, feed], furniture: plate(310, 60, '#e4dfd2', [['Έπιπλα', 0.54, 'serif', 44, '#3a2f2a']]) },
  glows: [['N', 15, 1.2, 2.2, 1.8, 1.8, 0.8]],
  street: [['clear', 'W', -3.8, 0.7, 1.5, 'tree'], ['clear', 'N', -0.2, 4.6, 1.5, 'tree'], ['clear', 'N', 15.1, 3.6, 1.5, 'tree'], ['mulberry', 'N', 4.6, 3, 0.8], ['mulberry', 'N', 9.2, 3, 0.8], ['mulberry', 'N', 13, 3, 0.8]],
};
const white = {
  name: 'aglaofontos-prigkiponnison white', at: AT, seed: 32674, levels: 5, gf: 4.8, fh: 3.05, back: 1, first: 1, worn: 0.1, paint: 0xebe9e3, slab: [0.26, 0xe6e4de], flats: { rail: 'wall', iron: 0xe9e7e1, cloth: false },
  ring: [[-35.3, 23.5, 0], [-32.2, 10.4, 1], [-14.3, 14.8, 1], [-17.2, 27.4, 1]],
  frames: { N: { wall: 1 }, E: { wall: 2 }, S: { wall: 3 } },
  storeys: { 1: [[2.1, 'flats'], [3.9, 'blind'], [10.5, 'flats'], [17.6, 'flats'], [18.43, 'blind']], 2: [[6.4, 'flats'], [12.99, 'flats']], 3: [[0.6, 'blind'], [9.4, 'flats'], [18.52, 'flats']] },
  plain: [['N', 0, null, -0.8, 4.8, 0, 0xe2e1dc], ['E', 0, null, -0.8, 4.8, 0, 0xe2e1dc], ['S', 0, null, -0.8, 4.8, 0, 0xdedcd5]],
  panes: [['N', 0.4, 7.4, 2.4, 4.45, 0.05, BIG, OFFICE, 4], ['N', 9.3, 17.7, 0.95, 2.6, 0.05, BIG, OFFICE, 5], ['N', 9.3, 17.7, 3.75, 4.5, 0.05, BIG, OFFICE, 5], ['E', 3.6, 12.6, 2.6, 4.4, 0.05, BIG, OFFICE, 4], ['E', 0.5, 2.8, 0.05, 2.9, 0.05, BIG, OFFICE, 2]],
  boxes: [['N', 2.2, 3.8, 4.8, 17.4, 0, 0.7, 0xe6e4de], ['N', 9.3, 17.7, 0.1, 0.9, 0, 0.06, 0x86a297], ['N', 18, 18.43, -0.8, 4.8, 0, 0.12, 0x6d6c68]],
  boards: [['N', 0.4, 7.4, 0.1, 2.3, 0.06, 'frost'], ['E', 3.6, 12.6, 0.1, 2.5, 0.06, 'frost'], ['N', 2.1, 5.2, 2.15, 4.5, 0.14, 'physio', 0.2], ['E', 8.4, 11, 2.6, 4.45, 0.14, 'physio', 0.2], ['N', 7.55, 9, 0.1, 4.5, 0.1, 'spine', 0.2], ['N', 9.1, 17.9, 2.65, 3.7, 0.12, 'checkup', 0.4]],
  pictures: { frost: [420, 132, film(4, '#a9bdb3')], physio: [320, 243, physio], spine: [140, 425, spine], checkup: [700, 84, checkup] },
  glows: [['N', 13.5, 1.3, 2.8, 4, 2, 1.2]],
  street: [['clear', 'N', -3.2, 6.5, 1.5, 'tree'], ['clear', 'N', 4.5, 5, 1.5, 'tree'], ['clear', 'N', 19.7, 3.3, 1.5, 'tree'], ['clear', 'N', 5.6, 12.1, 1, 'tree'], ['clear', 'N', 12.8, 12.2, 1, 'tree'], ['clear', 'N', 20.3, 11.6, 1, 'tree'],
    ['bush', 'N', 9, 12.1, 1], ['bush', 'N', 11, 12.1, 1.1], ['bush', 'N', 13, 12.1, 1], ['bush', 'N', 15, 12.1, 1.1], ['clear', 'E', 15.9, 11.7, 1.5, 'tree'],
    ['kiosk', 'E', 9.6, 3.2, 2.8], ['mulberry', 'E', 3.6, 2.2, 0.75], ['mulberry', 'E', 6.4, 2.4, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '23_18': { 15072: toyshop, 15076: kiosk, 15068: pink, 15071: school, 10819: pet, 32674: white } };
