// Agia Triada at Kerameikos, on Παναγή Τσαλδάρη. Measured on Mapillary 276177111415929 (January 2023), 826476928771896 (August 2022), 692281698684794 (April 2022) and 891421744886484 (November 2021).
// The cameras stand too close for the heights to be sure: they were scaled so that the two towers fill the width that the map gives the front.
// The towers are about a metre lower than that gives, because the tests let nothing rise more than 5 m above the body of a house.
import { DOOR, ground, says } from './draw.js';

const AT = [-1522, -414];
const GREY = 0x766e64, OCHRE = 0xbfa479, BROWN = 0xa68660, TILE = 0x7a4636, MARBLE = 0xdcd8cf, IRON = 0x1e1f20, WHITE = 0xd9d9d6;
const css = (n) => '#' + n.toString(16).padStart(6, '0');

/** Gables are made of steps, whose edges read as the rows of tiles: the portrait knows no sloping roof. */
const gable = (f, a, z, y, top, back, front, n, wall) => Array.from({ length: n }, (_, k) => {
  const h = (top - y) / n, d = ((z - a) / 2) * (k / n), y0 = y + h * k;
  return [[f, a + d, z - d, y0, y0 + h * 0.6, back, front, wall], [f, a + d - 0.2, z - d + 0.2, y0 + h * 0.6, y0 + h, back - 0.15, front + 0.25, TILE]];
}).flat();

const arch = (g, x, w, top, foot) => { g.beginPath(), g.moveTo(x, foot), g.lineTo(x, top + w / 2), g.arc(x + w / 2, top + w / 2, w / 2, Math.PI, 0), g.lineTo(x + w, foot), g.closePath(); };
const belfry = (wall) => (g, w, h) => {
  ground(g, w, h, css(wall));
  for (let k = 0; k < 3; k++) arch(g, w * (0.04 + 0.32 * k), w * 0.27, k === 1 ? h * 0.03 : h * 0.09, h * 0.94), (g.fillStyle = '#29251f'), g.fill();
  (g.fillStyle = '#c9c2b2'); for (const x of [0.32, 0.64]) g.fillRect(w * x, h * 0.36, w * 0.035, h * 0.58), g.fillRect(w * (x - 0.015), h * 0.32, w * 0.065, h * 0.05);
  (g.fillStyle = 'rgba(40,32,24,.45)'), g.fillRect(0, h * 0.94, w, h * 0.03);
};
const pair = (wall) => (g, w, h) => {
  ground(g, w, h, css(wall));
  for (const x of [0.06, 0.54]) arch(g, w * x, w * 0.4, h * 0.04, h * 0.93), (g.fillStyle = '#2b2a28'), g.fill();
  (g.fillStyle = '#cfc8b8'), g.fillRect(w * 0.47, h * 0.2, w * 0.06, h * 0.73), g.fillRect(0, h * 0.93, w, h * 0.04);
};
/** Lancets that rise to the middle, under one wide blind arch. */
const lancets = (wall, n, glass) => (g, w, h) => {
  ground(g, w, h, css(wall));
  arch(g, w * 0.05, w * 0.9, h * 0.04, h + 9), (g.fillStyle = 'rgba(0,0,0,.10)'), g.fill(), (g.strokeStyle = 'rgba(35,28,20,.55)'), (g.lineWidth = w * 0.012), g.stroke();
  const a = w * 0.075, gap = w * 0.105;
  for (let k = 0; k < n; k++) {
    const off = k - (n - 1) / 2, x = w / 2 + off * gap - a / 2, top = h * (0.3 + 0.11 * Math.abs(off));
    arch(g, x, a, top, h * 0.92), (g.fillStyle = '#26252a'), g.fill();
    if (!glass) continue;
    g.save(), g.clip();
    for (let r = 0, y = top; y < h * 0.92; y += a * 0.9, r++) (g.fillStyle = y > h * 0.76 ? '#96622e' : r % 2 ? '#3f3540' : '#574840'), g.beginPath(), g.moveTo(x + a / 2, y), g.lineTo(x + a, y + a * 0.45), g.lineTo(x + a / 2, y + a * 0.9), g.lineTo(x, y + a * 0.45), g.fill();
    g.restore();
  }
};
/** Above the columns: arches with the blue vault behind them, and the verse of the psalm. */
const arcade = (g, w, h) => {
  ground(g, w, h, css(BROWN));
  for (let k = 0; k < 3; k++) {
    const x = w * (0.045 + 0.32 * k), a = w * 0.27, f = g.createLinearGradient(0, h * 0.35, 0, h);
    arch(g, x, a, h * 0.36, h + 9), f.addColorStop(0, '#1f363e'), f.addColorStop(1, '#48717a'), (g.fillStyle = f), g.fill(), (g.strokeStyle = '#7c5d38'), (g.lineWidth = 5), g.stroke();
  }
  (g.fillStyle = '#d6cfc0'), g.fillRect(0, h * 0.06, w, h * 0.17);
  says(g, 'ΕΥΦΡΑΝΘΗΝ ΕΠΙ ΤΟΙΣ ΕΙΡΗΚΟΣΙ ΜΟΙ ΕΙΣ ΟΙΚΟΝ ΚΥΡΙΟΥ ΠΟΡΕΥΣΟΜΕΘΑ', w / 2, h * 0.15, w * 0.94, 'plain', h * 0.1, '#8a7a66');
};
const porch = (wall) => (g, w, h) => { ground(g, w, h, css(wall)), arch(g, w * 0.14, w * 0.72, h * 0.08, h + 9), (g.fillStyle = '#4a4034'), g.fill(), (g.strokeStyle = 'rgba(40,30,20,.5)'), (g.lineWidth = 4), g.stroke(); };
const door = (g, w, h) => {
  ground(g, w, h, '#cbc5b6'), arch(g, w * 0.06, w * 0.88, h * 0.03, h), (g.fillStyle = '#b9ad95'), g.fill(), arch(g, w * 0.13, w * 0.74, h * 0.08, h), (g.fillStyle = '#17181a'), g.fill();
  (g.strokeStyle = '#4a4338'), (g.lineWidth = 3), g.beginPath(); for (const x of [0.3, 0.5, 0.7]) g.moveTo(w * x, h * 0.12), g.lineTo(w * x, h); for (const y of [0.42, 0.7]) g.moveTo(w * 0.13, h * y), g.lineTo(w * 0.87, h * y); g.stroke();
};
const sign = (back, col, lines) => (g, w, h) => { ground(g, w, h, back); lines.forEach((t, k) => says(g, t, w / 2, (h * (k + 0.55)) / lines.length, w * 0.92, 'plain', (h / lines.length) * 0.66, col)); };

const FLOOR = 1.2, TOWER = 20.6;
const towers = [[-0.1, 6.3, GREY], [17.1, 23.46, OCHRE]];
const church = {
  name: 'tsaldari-h1 church', at: AT, seed: 6963, levels: 3, gf: 5, fh: 6, back: 0, first: 9, sun: false, paint: OCHRE, slab: [0.2, TILE],
  // The body is the nave alone, since it is higher than the aisles; these are boxes beside it, and the frames keep the measure of the whole front.
  ring: [[16.99, 25.94, 2], [1.54, -1.11, 1], [10.93, -6.47, 2], [26.38, 20.58, 2], [26.1, 24.2, 2], [23.9, 26.9, 2], [20.4, 27.4, 2]],
  frames: { N: { wall: 1, from: [-6.3, 0], to: [17.06, 0] }, W: { wall: 1, from: [17.06, 0], to: [17.06, -31.13] }, E: { wall: 1, from: [-6.3, -31.13], to: [-6.3, 0] }, B: { wall: 3 }, C: { wall: 4 }, D: { wall: 5 }, F: { wall: 6 } },
  storeys: { 0: [[31.15, 'blind']], 1: [[10.81, 'blind']], 2: [[31.15, 'blind']], 3: [[3.63, 'blind']], 4: [[3.48, 'blind']], 5: [[3.54, 'blind']], 6: [[3.71, 'blind']] },
  plain: [['N', 0, null, -0.8, 5, 0, 0x8f8778], ...['B', 'C', 'D', 'F'].map((f) => [f, 0, null, -0.8, 5, 0, OCHRE])],
  panes: [['N', 7.5, 9, FLOOR, 3.7, 0.06, DOOR], ['N', 14.4, 15.9, FLOOR, 3.7, 0.06, DOOR], ['N', 2.3, 4, FLOOR, 3.8, 0.36, DOOR], ['N', 19.4, 21.1, FLOOR, 3.8, 0.36, DOOR], ['W', 13.2, 14.4, 0, 2.4, 0.56, DOOR]],
  boxes: [
    ...towers.flatMap(([a, z, col]) => [
      ['N', a, z, -0.8, TOWER, -6.4, 0.3, col], ['N', a, a + 0.9, 5, TOWER - 0.1, 0.3, 0.42, col], ['N', z - 0.9, z, 5, TOWER - 0.1, 0.3, 0.42, col],
      ...gable('N', a, z, TOWER, 22, -6.4, 0.3, 7, col),
      // the porch before each tower
      ['N', a + 1.1, z - 1.1, -0.8, FLOOR, 0.3, 1.5, MARBLE], ['N', a + 1.2, z - 1.2, 4, 5.6, 0.3, 1.2, col], ...gable('N', a + 1.1, z - 1.1, 5.6, 6.6, 0.3, 1.2, 7, col),
      ...[a + 1.4, z - 1.75].map((u) => ['N', u, u + 0.35, FLOOR, 4, 0.75, 1.1, MARBLE]),
    ]),
    // the second gable of the towers, a little lower, so that the two do not flicker
    ...gable('W', 0.06, 6.3, TOWER - 0.03, 21.9, -6.2, 0.05, 7, OCHRE), ...gable('E', 24.83, 31.07, TOWER - 0.03, 21.9, -6.2, 0.05, 7, GREY),
    ['N', 6.3, 17.1, 5, 17, 0, 0.08, GREY], ...gable('N', 6.3, 17.1, 17.02, 19.3, -29, 0.08, 14, GREY),
    ...[[0, 6.35], [17.05, 23.36]].flatMap(([a, z]) => [['N', a, z, -0.8, 14.2, -31, -0.02, OCHRE], ['N', a - 0.25, z + 0.25, 14.2, 14.4, -31.2, -0.1, TILE]]),
    ['W', 11.3, 22.2, -0.8, 16.5, -23.8, 0.5, OCHRE], ...gable('W', 11.3, 22.2, 16.5, 18.9, -23.8, 0.5, 14, OCHRE),
    ['N', 6.2, 17.2, -0.8, FLOOR, 0, 2.6, MARBLE], ...[0, 1, 2, 3, 4].map((k) => ['N', 6.2 - 0.3 * k, 17.2 + 0.3 * k, -0.8, FLOOR - 0.2 * (k + 1), 0, 2.95 + 0.35 * k, k % 2 ? 0xcfcac0 : MARBLE]),
    ['N', 6.2, 17.2, 4, 6.9, 0, 2.3, BROWN], ...gable('N', 6.2, 9.7, 6.9, 7.8, 0, 2.3, 7, BROWN), ...gable('N', 9.4, 14, 6.92, 8.4, 0, 2.28, 10, BROWN), ...gable('N', 13.7, 17.2, 6.9, 7.8, 0, 2.3, 7, BROWN),
    ...[6.25, 9.75, 13.2, 16.7].flatMap((u) => [['N', u - 0.05, u + 0.5, 3.6, 4, 1.7, 2.3, MARBLE], ['N', u - 0.03, u + 0.48, FLOOR, FLOOR + 0.2, 1.75, 2.25, MARBLE]]),
    // the wall of the yard, which rises beyond the side gate
    ['N', -1, 9.6, -0.8, 1.1, 4.8, 5.1, WHITE], ['N', 13.7, 24, -0.8, 1.1, 4.8, 5.1, WHITE], ['N', 26.4, 32, -0.8, 1.6, 4.8, 5.1, WHITE], ['N', 26.4, 27.3, 1.6, 2.7, 4.8, 5.1, WHITE],
    ...[-0.9, 2.6, 9.55, 13.7, 17.1, 20.5, 23.95, 26.35].map((u) => ['N', u, u + 0.09, 0, 3.75, 4.9, 5, IRON]),
    ['N', 5.4, 6.4, -0.8, 1.5, 4.7, 5.5, MARBLE], ['N', 5.5, 6.3, 1.5, 2.5, 4.8, 5.4, MARBLE], ['N', 5.35, 6.45, 2.5, 2.65, 4.7, 5.55, MARBLE], ['N', 5.65, 6.15, 2.65, 2.85, 4.9, 5.3, MARBLE], ['N', 5.62, 6.18, 1.6, 2.4, 5.4, 5.43, 0x23282a],
  ],
  rounds: [...[6.47, 9.97, 13.42, 16.92].map((u) => ['N', u, 2, 0.25, FLOOR, 3.6, MARBLE]), ['N', 11.7, -16.7, 3.6, 17.5, 20.4, OCHRE], ...[0, 1, 2, 3].map((k) => ['N', 11.7, -16.7, 3.9 - 1.05 * k, 20.4 + 0.35 * k, 20.75 + 0.35 * k, TILE])],
  rails: [
    ['N', -1, 9.6, 1.1, 2.5, 4.95, 'bars', IRON], ['N', 13.75, 24, 1.1, 2.5, 4.95, 'bars', IRON], ['N', 27.3, 32, 1.6, 2.3, 4.95, 'bars', IRON],
    ['N', 9.65, 11.2, 0.15, 3, 4.95, 'bars', IRON], ['N', 24.05, 26.35, 0.1, 3, 4.95, 'bars', IRON],
    ['N', 14, 17, -0.1, 0.95, 8, 'bars', 0x2b2c2b], ['N', 28, 31, -0.1, 0.95, 8, 'bars', 0x2b2c2b],
  ],
  boards: [
    ['N', 1.1, 5.1, 16, 19.7, 0.34, 'belfry grey'], ['N', 18.3, 22.3, 16, 19.7, 0.34, 'belfry ochre'], ['W', 1.2, 5.2, 16, 19.7, 0.14, 'belfry ochre'], ['E', 25.9, 29.9, 16, 19.7, 0.14, 'belfry grey'],
    ['N', 2.4, 3.8, 8.6, 11.4, 0.34, 'pair grey'], ['N', 19.6, 21, 8.6, 11.4, 0.34, 'pair ochre'], ['W', 2.4, 3.8, 8.6, 11.4, 0.14, 'pair ochre'], ['W', 8.1, 9.5, 8.6, 11.4, 0.05, 'pair ochre'], ['W', 25.5, 26.9, 8.6, 11.4, 0.05, 'pair ochre'],
    ['N', 6.9, 16.5, 8.4, 17, 0.13, 'nave'], ['W', 12.4, 21.1, 6.5, 16.4, 0.55, 'transept'],
    ['N', 6.2, 17.2, 4, 6.85, 2.34, 'arcade'], ['N', 1.1, 5.1, 4, 5.6, 1.24, 'porch grey'], ['N', 18.3, 22.26, 4, 5.6, 1.24, 'porch ochre'],
    ['N', 10.5, 12.9, FLOOR, 4.6, 0.06, 'door'], ['N', 10.5, 12.9, 4.35, 5.15, 2.4, 'appeal'], ['N', 6.1, 7.3, 2.4, 3.2, 0.1, 'name'],
  ],
  pictures: {
    'belfry grey': [240, 228, belfry(GREY)], 'belfry ochre': [240, 228, belfry(OCHRE)], 'pair grey': [90, 180, pair(GREY)], 'pair ochre': [90, 180, pair(OCHRE)],
    nave: [480, 430, lancets(GREY, 5, true)], transept: [348, 396, lancets(OCHRE, 3, false)], arcade: [700, 181, arcade], 'porch grey': [200, 80, porch(GREY)], 'porch ochre': [200, 80, porch(OCHRE)],
    door: [190, 270, door], appeal: [260, 87, sign('#d9a01f', '#8a2f1c', ['Η ΑΓΙΟΓΡΑΦΗΣΗ ΤΟΥ ΝΑΟΥ', 'ΖΗΤΑ', 'ΤΗΝ ΠΡΟΣΦΟΡΑ ΣΑΣ'])], name: [150, 100, sign('#c9b79c', '#4a3527', ['ΙΕΡΟΣ ΝΑΟΣ', 'ΑΓΙΑΣ ΤΡΙΑΔΟΣ', 'ΚΕΡΑΜΕΙΚΟΥ'])],
  },
  street: [
    ['clear', 'N', 28, 6, 5, 'tree'], ['clear', 'N', 12, 3.5, 6, 'stuff'], ['clear', 'N', 22, 3.5, 6, 'stuff'], ['clear', 'N', 29, 6, 5, 'stuff'], ['lamp', 'N', 20, 7.7], ['lamp', 'N', 33.8, 7.9],
    ['mulberry', 'N', 11, 7.4, 1], ['mulberry', 'N', 18, 7.4, 1], ['pine', 'N', 26, 2.8, 1], ['cypress', 'N', -2.5, 1.5, 1], ['cypress', 'N', -4.5, -1, 1.1], ['palm', 'N', 30.5, 2.5, 0.6], ['cypress', 'N', 34, 2.5, 1.2],
    ['bollard', 'N', 26.5, 7.9], ['bollard', 'N', 32.5, 7.9], ['planter', 'N', 14, 1.4], ['planter', 'N', 5.6, 1.4],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '11_25': { 6963: church } };
