// Ποσειδώνος, the club behind its hoarding, one house left of the everest. Measured on Mapillary 7192874810775980 and 1063365148194995 (December 2023).
// The cameras stand where fronts.json has them, some 10 m further right than the views of the script say: only there do both photos show the side walls they show.
import { ground, says } from './draw.js';

const AT = [-2116, 7091];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** The poster without its singers and their names, which belong to nobody's game: streaks of light and unreadable lines. */
const streaks = (left, seed) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, left ? w : w * 0.25, h);
  for (const [at, col] of left ? [[0, '#2b2350'], [0.6, '#3a2a6b'], [1, '#4a2a5c']] : [[0, '#4a2a50'], [0.5, '#6a2038'], [1, '#a3183a']]) f.addColorStop(at, col);
  (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(seed), tilt = left ? 0.16 : -0.24;
  for (let k = 0; k < 30; k++) {
    const y = h * (1.5 * r() - (left ? 0.3 : 0)), t = 2 + 13 * r();
    (g.globalAlpha = 0.35 + 0.5 * r()), (g.fillStyle = (left ? ['#2f6fe0', '#5a3fb4', '#1c1838', '#3f8df0'] : ['#e0244c', '#2a1226', '#ff5a78', '#5a3fc0', '#c01c40'])[k % (left ? 4 : 5)]);
    g.beginPath(), g.moveTo(0, y), g.lineTo(w, y + w * tilt), g.lineTo(w, y + w * tilt + (left ? t : t * 2.2)), g.lineTo(0, y + (left ? t * 1.8 : t * 0.6)), g.fill();
  }
  (g.globalAlpha = 0.34), (g.fillStyle = '#17101f'), g.fillRect(0, 0, w, h), (g.globalAlpha = 1);
  const line = (x, y, wide, tall) => {
    (g.strokeStyle = '#d5d1da'), (g.lineWidth = Math.max(2, tall * 0.17)), g.beginPath();
    for (let u = x, k = 0; u < x + wide - tall * 0.4; k++) {
      const a = tall * (0.3 + 0.25 * r()), s = tall * 0.2, kind = Math.floor(r() * 4);
      g.moveTo(u, y + tall), g.lineTo(u + s, y); if (kind !== 1) g.lineTo(u + s + a, y);
      if (kind > 1) g.moveTo(u + a, y + tall), g.lineTo(u + s + a, y);
      if (kind !== 2) g.moveTo(u + s / 2, y + tall / 2), g.lineTo(u + s / 2 + a, y + tall / 2);
      u += a + tall * (k % 6 === 5 ? 0.6 : 0.25);
    }
    g.stroke();
  };
  if (left) line(w * 0.36, h * 0.16, w * 0.14, h * 0.07), line(w * 0.33, h * 0.27, w * 0.36, h * 0.12);
  else for (const [k, wide] of [0.3, 0.34, 0.19, 0.11, 0.4].entries()) line(w * (0.95 - wide), h * (0.12 + 0.095 * k), wide * w, h * 0.055);
};
const club = (g, w, h) => {
  ground(g, w, h, '#1b1c1f'), says(g, 'FRANGELICO', w * 0.54, h * 0.46, w * 0.74, 'plain', h * 0.5, '#eceae4', 500);
  (g.fillStyle = '#eceae4'), g.fillRect(w * 0.07, h * 0.24, w * 0.07, h * 0.44), (g.fillStyle = '#8b8b88'), g.fillRect(w * 0.16, h * 0.8, w * 0.1, h * 0.06);
};
const door = (g, w, h) => {
  ground(g, w, h, '#141315'); const r = dice(9);
  (g.fillStyle = '#c9c4b8'), g.fillRect(w * 0.04, 0, w * 0.92, h * 0.05), (g.fillStyle = '#2a2523'), g.fillRect(w * 0.3, h * 0.16, w * 0.4, h * 0.84), (g.fillStyle = '#0b0b0c'), g.fillRect(w * 0.495, h * 0.16, w * 0.01, h * 0.84);
  for (let k = 0; k < 190; k++) { const side = r() < 0.5 ? r() * 0.27 : 0.73 + r() * 0.27; (g.fillStyle = ['#3a2a22', '#5b2420', '#c22a22', '#33402a', '#2a201c', '#3b3026', '#241c1a'][k % 7]), g.beginPath(), g.arc(w * side, h * (0.07 + 0.93 * r()), 3 + 5 * r(), 0, 7), g.fill(); }
};

const CREAM = 0xd8ceb8, SLAB = 0xddd5c4, TAN = 0xc9b48e, DARK = 0x4b4d50, WOOD = 0x7a4a34;
const frangelico = {
  name: 'posidonos-h11 club', at: AT, seed: 31067, levels: 5, gf: 4.2, fh: 3.05, back: 0, first: 1, paint: CREAM, slab: [0.28, SLAB], worn: 0.15,
  flats: { rail: 'ornate', iron: 0xd6d0c2, cloth: false },
  ring: [[26.7, -23, 2], [1.5, 1.6, 1], [-10.2, -10.3, 2], [15.1, -34.9, 2]],
  frames: { N: { wall: 1 } },
  storeys: { 1: [[0.25, 'blind'], [8.3, 'flats'], [16.4, 'flats'], [16.69, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.2, 0, CREAM]],
  boxes: [
    ['N', 0.05, 16.5, -0.6, 5.38, 0.02, 5.98, DARK], ['N', -2.5, 0.05, -0.6, 5.38, 5.7, 5.98, DARK],
    ['N', 4.7, 9, 2.5, 3.5, 5.98, 7.15, 0x232427],
    ...[-1, 2.2, 5.4, 9.2, 12, 15].flatMap((u) => [['N', u, u + 0.06, 5.38, 5.95, 5.8, 5.88, 0x2b2b2c], ['N', u, u + 0.06, 5.89, 5.95, 5.88, 7, 0x2b2b2c], ['N', u - 0.15, u + 0.21, 5.78, 5.9, 6.9, 7.15, 0x2b2b2c]]),
    ['N', -0.2, 16.69, 16.4, 16.65, 0, 1.6, SLAB],
    ...[2.7, 5.4, 8.1, 10.8].flatMap((u) => [['N', u, u + 0.16, 16.4, 18.1, -1.2, -1.04, WOOD], ['N', u, u + 0.16, 16.4, 18.1, -4, -3.84, WOOD]]), ['N', 2.4, 11.3, 18.1, 18.3, -4.2, -0.8, WOOD],
  ],
  cloths: [['N', 0.4, 8.2, 10.05, 1.7, 1.55, TAN], ['N', 8.5, 16.3, 10.05, 1.7, 1.55, TAN]],
  boards: [['N', -2.5, 7.9, 0, 5.38, 6.02, 'left', 0.1], ['N', 7.9, 16.5, 0, 5.38, 6.02, 'right', 0.1], ['N', 4.7, 9, 2.5, 3.5, 7.18, 'club', 0.5], ['N', 5.1, 8.6, 0, 2.5, 6.06, 'door', 0.1]],
  pictures: { left: [680, 352, streaks(true, 5)], right: [600, 375, streaks(false, 11)], club: [430, 100, club], door: [300, 214, door] },
  glows: [['N', 6.8, 7.4, 3, 2.6, 1.8, 1]],
  street: [...[2.5, 7, 11.5, 14.5].map((u) => ['clear', 'N', u, 4, 4.4])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '9_55': { 31067: frangelico } };
