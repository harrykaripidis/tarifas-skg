// Solonos by the garden: the office block with the fins and the white corner block of Petit Cure. Mapillary 1235337210362864, 445535524339424, 395124935971892 (August 2022), 537751887751230, 733849844644805 (April 2022),
// 141884258304096, 1121602281991870 and 4857673847682628 (November 2021). The map's walls lie some metres nearer to the cameras than the real ones, so widths were taken in proportion and not read off.
import { BIG, CAFE, DOOR, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [119, -643];
const slats = (col, dark, step = 7) => (g, w, h) => { ground(g, w, h, col); g.fillStyle = dark; for (let y = 3; y < h; y += step) g.fillRect(0, y, w, 2); };
const bars = (g, w, h) => { ground(g, w, h, '#23282a'); g.fillStyle = '#d5d8d6'; for (let x = 2; x < w; x += 11) g.fillRect(x, 0, 5, h); g.fillRect(0, 3, w, 5), g.fillRect(0, h - 8, w, 5); };
const shutters = (g, w, h) => { ground(g, w, h, '#586c70'); g.fillStyle = '#43565a'; for (let y = 5; y < h; y += 7) g.fillRect(4, y, w - 8, 3); g.fillStyle = '#35464a'; g.fillRect(w / 2 - 2, 0, 4, h); };
const marble = (g, w, h) => { ground(g, w, h, '#9fa5a9'); for (let k = 0; k < 18; k++) { const x = (k * 97) % w; g.strokeStyle = k % 2 ? 'rgba(235,238,240,.35)' : 'rgba(90,98,106,.3)'; g.lineWidth = 1 + (k % 2); g.beginPath(), g.moveTo(x, h * 0.1 * (k % 5)), g.lineTo(x + 5, h * 0.5), g.lineTo(x + 3, h * (0.6 + 0.1 * (k % 4))), g.stroke(); } };
const letters = (g, w, h) => { ground(g, w, h, '#eff3f4'), says(g, 'Petit Cure', w / 2, h * 0.52, w * 0.94, 'plain', h * 0.66, '#24272a'); };
const onCloth = (g, w, h) => { ground(g, w, h, '#17181b'), says(g, 'Petit Cure', w / 2, h * 0.52, w * 0.9, 'plain', h * 0.95, '#f1f1ee'); };
const disc = (g, w, h) => { ground(g, w, h, '#eff3f4'), (g.fillStyle = '#1b1c1e'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.49, 0, 7), g.fill(), (g.fillStyle = '#eef0ee'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.43, 0, 7), g.fill(), says(g, 'Petit Cure', w / 2, h * 0.47, w * 0.72, 'plain', h * 0.17, '#33373a'); };
const door = (g, w, h) => { ground(g, w, h, '#1c2022'); g.strokeStyle = '#7e8785', (g.lineWidth = 2); g.beginPath(); for (let x = -h; x < w; x += 16) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); g.lineWidth = 6, g.strokeRect(3, 3, w / 2 - 3, h - 6), g.strokeRect(w / 2, 3, w / 2 - 3, h - 6); };

const WHITE = 0xf3f7f8, SLAB = 0xeceeed, IRON = 0x4a4f50;
const row = [0, 1, 2, 3].map((k) => 5.4 + 3.2 * k);
const cure = {
  name: 'solonos-h2 cure', at: AT, seed: 19888, levels: 5, gf: 5.4, fh: 3.2, back: 0, first: 1, sun: false, paint: WHITE, slab: [0.2, SLAB], flats: { rail: 'ornate', iron: IRON, cloth: false },
  ring: [[0.3, 3.1, 1], [13.1, -4.9, 0], [20.4, 7.5, 0], [8.1, 15.2, 1]],
  frames: { M: { wall: 0 }, K: { wall: 3 }, c1: { wall: 0, from: [10.3, 1], to: [11, 0.7] }, c2: { wall: 0, from: [11, 0.7], to: [11.3, 0] } },
  storeys: { 0: [[15.14, 'blind']], 3: [[11, 'blind'], [14.41, 'flats']] },
  plain: [['M', 0, null, -0.8, 5.4, 0, WHITE], ['K', 0, null, -0.8, 5.4, 0, 0xeff3f4]],
  panes: [
    ...row.flatMap((y, k) => [
      ['M', 12.4, 13.7, y + 0.8, y + 2.5, 0.04, WINDOW, 0, 2, k + 1], ['M', 9.4, 10.7, y + 0.1, y + 2.4, 0.04, WINDOW, 0, 2, k + 1],
      ['K', 1.5, 2.8, y + 0.8, y + 2.5, 0.04, WINDOW, 0, 2, k + 1], ['K', 6.7, 9.3, y + 0.8, y + 2.5, 0.64, WINDOW, 0, 3, k + 1]]),
    ['K', 12.1, 13.7, 0.4, 1.8, 0.05, SHOP, SMALL],
  ],
  boxes: [
    ['K', 4.1, 11, 5.6, 18.2, 0, 0.6, WHITE],
    ...row.flatMap((y, k) => [
      ...(k < 3 ? [['M', 7.7, 10.3, y - 0.2, y + 0.2, 0, 1, SLAB]] : [['M', 0, 10.3, y - 0.2, y + 0.2, 0, 1, SLAB]]),
      ...(k < 3 ? [['M', 0, 1.5, y - 0.15, y + 0.1, 0, 0.8, SLAB]] : []),
      ['M', 12.3, 13.8, y + 0.68, y + 0.78, 0, 0.12, SLAB], ['K', 1.4, 2.9, y + 0.68, y + 0.78, 0, 0.12, SLAB], ['K', 6.6, 9.4, y + 0.68, y + 0.78, 0.6, 0.7, 0xb9a79c]]),
    ['K', 0, 14.41, 2.92, 3.02, 0, 0.06, 0xd2d6d7], ['K', 1.3, 3.1, 4.9, 5.12, 0, 0.18, 0xd8d5cb], ['K', 6.7, 9.5, 4.95, 5.2, 0, 0.18, 0xd8d5cb], ['K', 12, 13.8, 4.85, 5.07, 0, 0.18, 0xd8d5cb],
    ['M', 6.3, 6.65, -0.8, 3.7, 0, 0.25, 0x9a9692], ['M', 8.5, 8.85, -0.8, 3.7, 0, 0.25, 0x9a9692], ['M', 6.3, 8.85, 3.15, 3.7, 0, 0.27, 0x9a9692],
    ['M', -0.2, 15.6, 18.2, 18.45, 0, 0.5, SLAB], ['K', -0.5, 14.41, 18.21, 18.44, 0, 0.9, SLAB],
    ['M', 1, 14.6, 18.4, 18.95, -0.7, -0.1, 0x5f7a45], ['K', 0.8, 10, 18.4, 18.9, -0.7, -0.1, 0x67804a],
  ],
  rounds: row.map((y) => ['M', 10.3, 0, 1, y - 0.2, y + 0.2, SLAB, 0, 90]),
  rails: [
    ...row.flatMap((y, k) => [['M', k < 3 ? 7.7 : 0, 10.3, y + 0.2, 0.75, 0.96, 'ornate', IRON], ['c1', 0, 0.76, y + 0.2, 0.75, 0, 'ornate', IRON], ['c2', 0, 0.76, y + 0.2, 0.75, 0, 'ornate', IRON]]),
    ...row.slice(0, 3).map((y) => ['M', 0, 1.5, y + 0.1, 0.85, 0.76, 'ornate', IRON]),
  ],
  cloths: [['K', 4.4, 7.3, 3, 0.95, 0.85, 0x17181b]],
  boards: [
    ['K', 0.02, 10.9, -0.6, 1.75, 0.03, 'marble'], ['M', 9, 15.1, -0.6, 1.75, 0.03, 'marble'], ['M', 0.02, 6.25, -0.6, 0.95, 0.03, 'marble'],
    ['K', 1.4, 3, 3.1, 4.9, 0.05, 'blind'], ['K', 6.8, 9.4, 3.1, 4.95, 0.05, 'blind'], ['K', 12.1, 13.7, 3.1, 4.85, 0.05, 'blind'], ['M', 9.4, 11, 3.1, 4.8, 0.05, 'blind'], ['M', 12.4, 13.9, 3.1, 4.8, 0.05, 'blind'],
    ['K', 1.4, 3, 0.4, 1.7, 0.07, 'bars'], ['K', 7, 9, 0.35, 1.65, 0.07, 'bars'], ['M', 9.5, 11, 0.3, 1.5, 0.07, 'bars'], ['M', 12.4, 13.9, 0.3, 1.6, 0.07, 'bars'],
    ['K', 1, 3.1, 2.25, 2.75, 0.04, 'letters', 0.1], ['K', 4.9, 6.8, 0, 2.25, 0.06, 'roller'], ['K', 3.75, 4.3, 1.6, 2.2, 0.08, 'menu'], ['K', 4.7, 7, 2.2, 2.55, 0, 'cloth', 0.15, 'cloth'], ['K', 10.2, 11, 3.1, 3.9, 0.1, 'disc', 0.2],
    ['K', 12, 13.8, 1.85, 2.75, 0.06, 'copy', 0.15], ['K', 13.95, 14.35, 0.1, 1.8, 0.06, 'red'],
    ['M', 0.4, 1.8, 1.6, 3.4, 0.05, 'shutters'], ['M', 3.6, 5.1, 1.6, 3.4, 0.05, 'shutters'], ['M', 5.35, 6.15, 0, 1.2, 0.05, 'grey'], ['M', 6.65, 8.5, 0, 3.15, 0.05, 'door'],
    ...row.flatMap((y) => [['M', 2.4, 3.8, y + 0.8, y + 2.5, 0.05, 'shutters'], ['M', 5.5, 6.9, y + 0.8, y + 2.5, 0.05, 'shutters']]),
  ],
  pictures: {
    marble: [500, 110, marble], blind: [130, 130, slats('#c9c2b2', '#a59d8c')], bars: [170, 120, bars], shutters: [110, 130, shutters], letters: [260, 62, letters], cloth: [260, 40, onCloth], disc: [110, 110, disc], door: [180, 300, door],
    roller: [150, 180, slats('#26282a', '#111214', 9)], grey: [40, 60, slats('#777a78', '#5f6260', 12)], menu: plate(60, 66, '#ece9e2', [['ΜΕΝΟΥ', 0.2, 'plain', 11, '#4a4a48'], ['————', 0.45, 'plain', 10, '#8a8a86'], ['————', 0.7, 'plain', 10, '#8a8a86']]),
    copy: (() => [230, 115, (g, w, h) => { ground(g, w, h, '#f0efeb'), says(g, 'COPYLAB', w / 2, h * 0.17, w * 0.9, 'plain', 30, '#4d6fa8'), (g.fillStyle = '#b3202c'), g.fillRect(0, h * 0.34, w, h * 0.2), g.fillRect(0, h * 0.8, w, h * 0.2); says(g, 'ΦΩΤΟΤΥΠΙΚΟ ΚΕΝΤΡΟ', w / 2, h * 0.44, w * 0.94, 'plain', 18, '#fff'), says(g, 'ΕΓΧΡΩΜΕΣ - ΑΣΠΡΟΜΑΥΡΕΣ', w / 2, h * 0.67, w * 0.94, 'plain', 15, '#222'), says(g, 'ΣΦΡΑΓΙΔΕΣ - ΠΙΝΑΚΙΔΕΣ', w / 2, h * 0.9, w * 0.94, 'plain', 17, '#fff'); }])(),
    red: [48, 200, (g, w, h) => { ground(g, w, h, '#b3202c'); [...'ΦΩΤΟΤΥΠΙΕΣ'].forEach((c, k) => says(g, c, w / 2, h * (0.07 + 0.095 * k), w, 'plain', 18, '#fff')); }],
  },
  street: [['clear', 'K', 13.7, 9.1, 2, 'tree'], ['orange', 'M', 9.8, 2.2, 1.6], ['orange', 'M', 13.4, 2.2, 1.2], ['orange', 'M', 2.2, 2.2, 1.4], ...[1, 3.4, 5.8, 8.6, 11.4].map((u) => ['bollard', 'K', u, 2.3])],
};

const GOLD = '#e0b93a';
/** The three rolled-down shutters at the back of the arcade, and the dark front of the cafe. Metres from the left. */
function shops(g, w, h) {
  const m = w / 12.88, Y = (y) => h - (y / 3.6) * h; ground(g, w, h, '#4a3d3a'), (g.fillStyle = '#191919'), g.fillRect(0, 0, 3.7 * m, h);
  (g.fillStyle = '#e6e4de'), g.beginPath(), g.ellipse(2.6 * m, Y(2.1), 0.42 * m, 0.6 * m, 0, 0, 7), g.fill(), (g.fillStyle = '#17181a'), g.beginPath(), g.ellipse(2.6 * m, Y(2.15), 0.12 * m, 0.42 * m, 0, 0, 7), g.fill();
  [[4.2, 1.9, 'COFFEE'], [6.8, 1.6, 'ADORI'], [9, 1.8, 'FOOD']].forEach(([u, a, word], k) => {
    (g.fillStyle = '#b4b4ae'), g.fillRect(u * m, Y(2.5), a * m, 2.5 * m), (g.fillStyle = '#8d8d88'); for (let y = 0.1; y < 2.5; y += 0.13) g.fillRect(u * m, Y(y), a * m, 1.5);
    says(g, word, (u + a / 2) * m, Y(2.95), a * m, 'slab', m * 0.32, '#e8e2d6');
    g.lineWidth = m * 0.13, g.lineJoin = 'round';
    if (k < 2) for (const [c, d] of [['#1d2f5c', 0], [k ? '#2b8f8a' : '#7fa0c8', 0.16]]) { g.strokeStyle = c, g.beginPath(); for (let j = 0; j < 8; j++) g.lineTo((u + 0.2 + (a - 0.45) * (j / 7)) * m, Y((j % 2 ? 1.9 : 0.5) - d + 0.2 * (j % 3))); g.stroke(); }
    else (g.fillStyle = GOLD), g.beginPath(), g.moveTo((u + 0.7) * m, Y(2.3)), g.quadraticCurveTo((u + 1.8) * m, Y(1.7), (u + 1.35) * m, Y(0.8)), g.lineTo((u + 1.5) * m, Y(0.75)), g.lineTo((u + 0.8) * m, Y(0.2)), g.lineTo((u + 0.4) * m, Y(0.9)), g.lineTo((u + 0.7) * m, Y(0.9)), g.quadraticCurveTo((u + 1.1) * m, Y(1.6), (u + 0.7) * m, Y(2.3)), g.fill(), (g.strokeStyle = '#2a2412'), (g.lineWidth = 2), g.stroke();
  });
}
const oval = (g, w, h) => { ground(g, w, h, '#2a2c30'), (g.fillStyle = '#efede7'), g.beginPath(), g.ellipse(w / 2, h * 0.42, w * 0.46, h * 0.4, 0, 0, 7), g.fill(), (g.fillStyle = '#17181a'), g.beginPath(), g.ellipse(w / 2, h * 0.24, w * 0.08, h * 0.07, 0, 0, 7), g.fill(), g.beginPath(), g.ellipse(w / 2, h * 0.52, w * 0.13, h * 0.2, 0, 0, 7), g.fill(), says(g, 'ADORI', w / 2, h * 0.4, w * 0.8, 'slab', h * 0.13, '#8d8a84'), (g.fillStyle = '#dfe8ee'), g.fillRect(0, h * 0.86, w, h * 0.14), says(g, 'coffee & food', w / 2, h * 0.93, w * 0.9, 'plain', h * 0.09, '#2c4a66'); };
const side = (g, w, h) => { ground(g, w, h, '#232323'); const m = w / 8; for (const u of [0.7, 3.2, 5.7]) { (g.fillStyle = '#8b8a84'), g.fillRect(u * m, h * 0.3, 2 * m, h * 0.7), (g.fillStyle = '#6c6b66'); for (let y = h * 0.32; y < h; y += 7) g.fillRect(u * m, y, 2 * m, 2); } says(g, 'ADORI', 1.7 * m, h * 0.17, 1.9 * m, 'slab', h * 0.15, '#e8e2d6'); };

const CHALK = 0xf7f5ef, SPAN = 0x9b8078, BLACK = 0x232322, LOUVRE = 0xc77a2a;
const up = [0, 1, 2, 3].map((k) => 6.7 + 3.15 * k), TOP = 19.3;
// Trees and the yellow telephone stand nearer to the wall than in the photographs, because the game's pavement here is narrower.
// The part along the side street is one storey higher than the wing on Solonos: the ring gives the wing's height and a box carries the last storey.
const fins = {
  name: 'solonos-h2 fins', at: AT, seed: 9656, levels: 5, gf: 6.7, fh: 3.15, back: 0, first: 1, sun: false, paint: CHALK, slab: [0.2, CHALK],
  ring: [[-6.6, -22.6, 2], [-4.0, -17.9, 2], [6.1, -24.0, 0], [12.0, -14.9, 1], [-2.7, -6.1, 1], [-4.5, -9.2, 1], [-6.8, -8.0, 1], [-13.8, -18.8, 0]],
  frames: { D: { wall: 3 }, Q: { wall: 4 }, R: { wall: 5 }, S: { wall: 6 }, A: { wall: 6, from: [0, -2.4], to: [12.88, -2.4] }, l: { wall: 6, from: [0, 0], to: [0, -2.4] }, r: { wall: 6, from: [12.88, -2.4], to: [12.88, 0] } },
  storeys: { 3: [[17.16, 'blind']], 4: [[3.68, 'blind']], 5: [[2.6, 'blind']], 6: [[12.88, 'blind']] },
  plain: [['S', 0, null, 3.6, 6.7, 0, BLACK], ['A', 0, null, -0.8, 3.7, 0, 0x4a3d3a], ['l', 0, null, -0.8, 3.7, 0, 0x55504c], ['r', 0, null, -0.8, 3.7, 0, BLACK], ['R', 0, null, -0.8, 6.7, 0, BLACK], ['Q', 0, null, -0.8, 6.7, 0, BLACK], ['D', 0, 11.2, -0.8, 6.7, 0, BLACK], ['D', 11.2, null, -0.8, 6.7, 0, 0x4a4744]],
  panes: [
    ['S', 0.15, 12.75, 4.25, 5.1, 0.05, BIG, CAFE, 9, 1], ['S', 0.15, 12.75, 5.2, 6.1, 0.05, WINDOW, 0, 9, 1], ['Q', 0.2, 3.5, 4.2, 6.1, 0.05, BIG, CAFE, 3, 1], ['Q', 0.3, 3.4, 0.1, 3.3, 0.05, SHOP, CAFE, 2], ['D', 9, 11, 0, 2.6, 0.05, DOOR],
    ...up.flatMap((y, k) => [['S', 0, 12.88, y + 1, y + 2.75, 0.05, WINDOW, 0, 7, k + 1]]),
    ...[...up, TOP].flatMap((y, k) => [['D', 0, 17.16, y + 1, y + 2.75, 0.05, WINDOW, 0, 9, k + 1], ['Q', 0.35, 3.3, y + 1, y + 2.75, 0.05, WINDOW, 0, 3, k + 1]]),
  ],
  boxes: [
    ['D', 0, 17.16, TOP, TOP + 3.3, -10, 0, CHALK],
    ...up.flatMap((y) => [['S', 0, 12.88, y + 0.3, y + 1, 0, 0.03, SPAN], ['R', 0, 2.6, y - 0.03, y + 0.05, 0, 0.03, 0xb5b2a8]]),
    ...[...up, TOP].flatMap((y) => [['D', 0, 17.16, y + 0.3, y + 1, 0, 0.03, SPAN], ['Q', 0.35, 3.3, y + 0.3, y + 1, 0, 0.03, SPAN]]),
    ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => ['S', Math.max(0, 1.84 * k - 0.27), Math.min(12.88, 1.84 * k + 0.27), 6.55, TOP + 0.7, 0, 0.85, CHALK]),
    ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => ['D', Math.max(0, 1.907 * k - 0.27), Math.min(17.16, 1.907 * k + 0.27), 6.55, TOP + 3.8, 0, 0.85, CHALK]),
    ...[0, 1, 2, 3].map((k) => ['S', 0, 12.88, 3.6 + 0.15 * k, 3.7 + 0.15 * k, 0, 0.45, k % 2 ? 0x6b3f1c : LOUVRE]), ...[0, 2].map((k) => ['R', 0, 2.6, 3.6 + 0.15 * k, 3.7 + 0.15 * k, 0, 0.3, LOUVRE]), ...[0, 2].map((k) => ['Q', 0, 3.6, 3.6 + 0.15 * k, 3.7 + 0.15 * k, 0, 0.3, LOUVRE]),
    ['S', 0, 12.88, 5.1, 5.2, 0, 0.12, 0xd4d8da],
    ...[0, 3.7, 7.3, 12.55].map((u) => ['S', u, u + 0.33, -0.8, 3.6, -0.33, 0, BLACK]), ['D', 11.2, 11.9, -0.8, 6.6, 0, 0.5, 0xa9a59c],
    ['D', 5.1, 5.3, 0, 1.1, 1.2, 1.4, 0xe6c81e], ['D', 4.85, 5.55, 1.1, 1.2, 1, 1.6, 0xe6c81e], ['D', 4.85, 5.55, 2.1, 2.25, 1, 1.6, 0xe6c81e], ['D', 4.85, 4.93, 1.2, 2.1, 1, 1.6, 0xe6c81e], ['D', 5.47, 5.55, 1.2, 2.1, 1, 1.6, 0xe6c81e], ['D', 5.05, 5.35, 1.25, 1.85, 1.05, 1.2, 0x8d9294],
  ],
  floors: [['S', [[0, 0], [12.88, 0], [12.88, -2.45], [0, -2.45]], 3.62, false, 0x5c5650]],
  cloths: [['S', 0.1, 6.4, 6.55, 1.4, 0.6, 0xd8cdbf], ['S', 6.45, 12.8, 6.55, 1.4, 0.6, 0xd8cdbf], ['S', 0.4, 3.6, 3.55, 0.9, 0.25, 0xe8e5dd], ['S', 7.7, 12.4, 3.55, 0.9, 0.25, 0xe8e5dd], ['Q', 0.1, 3.6, 6.5, 1.4, 0.7, 0xd8cdbf], ['D', 0.2, 8.6, 6.4, 2, 1, 0xd8cdbf]],
  boards: [['A', 0, 12.88, 0, 3.6, 0.05, 'shops', 0.12], ['S', 5, 6.4, 3.5, 5.4, 0.6, 'oval', 0.4], ['D', 0.3, 8.3, 0, 3.4, 0.06, 'side', 0.1]],
  pictures: { shops: [700, 196, shops], oval: [140, 190, oval], side: [440, 187, side] },
  glows: [['S', 6, 1.2, 3.4, 2.8, 2, 1.2]],
  street: [
    ...[1.2, 4.4, 7.6, 10.8].map((u) => ['bollard', 'S', u, 3.2]), ...[4.3, 7.9, 11.9].map((u) => ['planter', 'S', u, 0.7]),
    ...[1.8, 3.4, 6.4, 7.8, 9.2].flatMap((u) => [['planter', 'D', u, 0.75], ['bush', 'D', u, 0.75, 0.8]]), ['orange', 'D', 7.1, 1.5, 1.4], ['orange', 'D', 13.8, 1.5, 1.6], ['scooter', 'D', 0.4, 0.9],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_24': { 19888: cure, 9656: fins } };
