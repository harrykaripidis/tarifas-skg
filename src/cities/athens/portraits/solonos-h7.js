// The municipal health centre at Σόλωνος, house 18_24/9651. Mapillary 366730271646723 and 1614573442250658 (November 2021) for the measures,
// 3344093599171594 and 796745811745080 (August 2022) for the colours: it had been painted since, so the scribbles of 2021 are left out.
import { ground, says } from './draw.js';

const AT = [90, -686];
const CREAM = 0xeee5c9, FRESH = 0xf1e2ae, OCHRE = 0xdfae6a, STONE = 0xe6dfca, IRON = 0x34322f;
// The wall of the map is the front of the ground floor. The ring lies this much behind it, so that the two doorways are real recesses.
const R = 0.35;
const W = 8.77, FH = 3.8, GF = 4.1, floors = [0, 1, 2].map((k) => GF + FH * k);

const band = (text) => (g, w, h) => {
  ground(g, w, h, '#ebe3cb'), (g.fillStyle = 'rgba(120,105,80,.25)'), g.fillRect(0, 0, w, 3), g.fillRect(0, h - 4, w, 4);
  says(g, text, w / 2, h * 0.53, w * 0.9, 'plain', h * 0.68, '#94735a', 700);
};
function door(g, w, h) {
  ground(g, w, h, '#2c3532'), (g.fillStyle = '#46524d');
  for (let y = 0; y < 5; y++) for (const x of [0.12, 0.55]) g.fillRect(w * x, h * (0.07 + 0.18 * y), w * 0.33, h * 0.14);
  (g.fillStyle = '#1a1f1d'), g.fillRect(w * 0.49, 0, 3, h);
}
/** White two-leaved window with a fanlight. The panes of the game bring a piece of wall in the colour of the house with them, which would show on the ochre bay. */
function sash(g, w, h) {
  ground(g, w, h, '#eeece4'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#6f8794'), f.addColorStop(1, '#2f3b42'), (g.fillStyle = f);
  g.fillRect(w * 0.07, h * 0.04, w * 0.86, h * 0.2); for (const x of [0.07, 0.54]) g.fillRect(w * x, h * 0.28, w * 0.39, h * 0.68);
  (g.fillStyle = 'rgba(235,235,225,.35)'), g.fillRect(w * 0.07, h * 0.28, w * 0.2, h * 0.68), g.fillRect(w * 0.73, h * 0.28, w * 0.2, h * 0.68);
}
const blank = (g, w, h) => { ground(g, w, h, '#c9c1a4'), (g.fillStyle = '#f4f1e6'), g.fillRect(w * 0.05, h * 0.09, w * 0.9, h * 0.88); };
const folds = (g, w, h) => { for (const x of [0.22, 0.55, 0.8]) (g.fillStyle = 'rgba(10,15,40,.28)'), g.fillRect(w * x, 0, w * 0.09, h); };
const greek = (g, w, h) => { ground(g, w, h, '#2f62a8'), (g.fillStyle = '#e8eaec'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.12 + 0.24 * k), 0, w * 0.11, h); folds(g, w, h); };
const city = (g, w, h) => { ground(g, w, h, '#b8323c'), (g.fillStyle = '#2b4596'), g.fillRect(w * 0.2, h * 0.1, w * 0.62, h * 0.8), (g.fillStyle = '#c9b25a'), g.beginPath(), g.arc(w * 0.5, h * 0.45, w * 0.14, 0, 7), g.fill(), folds(g, w, h); };
const europe = (g, w, h) => { ground(g, w, h, '#29509a'), (g.fillStyle = '#d9c04c'); for (let k = 0; k < 8; k++) g.fillRect(w * (0.5 + 0.25 * Math.cos(k * 0.785)) - 2, h * 0.45 + w * 0.25 * Math.sin(k * 0.785) - 2, 4, 4); folds(g, w, h); };

const flags = [[1.5, 'greek'], [3.1, 'city'], [6.9, 'europe']];
const health = {
  name: 'solonos-h7 health', at: AT, seed: 9651, levels: 4, gf: GF, fh: FH, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.2, STONE],
  ring: [[-2.2, -3.6, 2], [15.7, -13.9, 2], [20.5, -6.7, 0], [2.5, 3.8, 1]],
  frames: { N: { wall: 3 } },
  storeys: { 3: [[W, 'blind']] },
  plain: [['N', 0, null, -0.8, GF, 0, FRESH]],
  boxes: [
    ['N', 0, 0.9, -0.8, GF, 0, R, FRESH], ['N', 2.3, 6.4, -0.8, GF, 0, R, FRESH], ['N', 7.7, W, -0.8, GF, 0, R, FRESH],
    ['N', 0.9, 2.3, 2.65, GF, 0, R - 0.005, FRESH], ['N', 6.4, 7.7, 2.65, GF, 0, R - 0.005, FRESH],
    ['N', 0.9, 2.3, -0.8, 0.12, 0, R + 0.02, 0xd8d2c2], ['N', 6.4, 7.7, -0.8, 0.12, 0, R + 0.02, 0xd8d2c2],
    ['N', 0.1, 8.5, 3.05, 3.17, R, R + 0.12, STONE],
    ['N', 2.9, 5.65, GF + 0.02, GF + FH * 3 - 0.02, 0, R + 0.65, OCHRE],
    ...floors.flatMap((y) => [
      ['N', 1, 7.9, y - 0.2, y + 0.02, 0, R + 1.08, STONE], ['N', 1, 7.9, y - 0.2, y + 0.6, R + 1, R + 1.1, STONE],
      ['N', 0.35, 1, y - 0.19, y + 0.01, 0, R + 0.7, STONE], ['N', 7.9, 8.5, y - 0.19, y + 0.01, 0, R + 0.7, STONE]]),
    ['N', 8.55, 8.67, 0, GF + FH * 3, R, R + 0.1, 0xd9d2bb],
    ['N', 7.5, 8.3, GF + 1.75, GF + 2.3, 0.3, 0.62, 0xdcdcd6], ['N', 2.05, 2.8, GF + FH + 0.1, GF + FH + 0.65, 0.2, 0.52, 0xdcdcd6],
    ['N', 0, W, GF + FH * 3 - 0.3, GF + FH * 3 + 0.12, 0, R + 0.45, STONE],
    ...flags.map(([u]) => ['N', u - 0.03, u + 0.01, GF + 0.6, GF + 2.5, R + 1.03, R + 1.07, 0x8d8a82]),
  ],
  rails: [
    ...floors.flatMap((y) => [['N', 0.38, 0.98, y, 0.95, R + 0.66, 'bars', IRON], ['N', 7.92, 8.47, y, 0.95, R + 0.66, 'bars', IRON]]),
    ['N', 0.1, 8.65, GF + FH * 3 + 0.12, 0.95, R + 0.3, 'bars', IRON]],
  // The bollards of the game are black; these are grey with a yellow band.
  rounds: [0.2, 2.4, 4.9, 7.9].flatMap((u) => [['N', u, 1.95, 0.08, -0.3, 0.85, 0x8f9090], ['N', u, 1.95, 0.09, 0.66, 0.76, 0xd9b02c]]),
  boards: [
    ...floors.flatMap((y) => [['N', 0.7, 1.9, y + 0.03, y + 2.65, 0.04, 'sash'], ['N', 6.85, 8.05, y + 0.03, y + 2.65, 0.04, 'sash'], ['N', 3.6, 4.95, y + 0.85, y + 2.9, R + 0.67, 'sash']]),
    ['N', 1, 7.9, GF - 0.2, GF + 0.6, R + 1.12, 'athens'], ['N', 1, 7.9, GF + FH - 0.2, GF + FH + 0.6, R + 1.12, 'centre'], ['N', 1, 7.9, GF + FH * 2 - 0.2, GF + FH * 2 + 0.6, R + 1.12, 'founder'],
    ['N', 0.95, 2.25, 0.12, 2.63, 0.04, 'door'], ['N', 6.45, 7.65, 0.12, 2.63, 0.04, 'door'], ['N', 3.7, 4.9, 1.3, 2.5, R + 0.02, 'blank'],
    ...flags.map(([u, name]) => ['N', u, u + 0.6, GF + 1, GF + 2.45, R + 1.05, name])],
  pictures: {
    athens: [690, 80, band('ΔΗΜΟΥ ΑΘΗΝΑΙΩΝ')], centre: [690, 80, band('ΥΓΕΙΟΝΟΜΙΚΟ ΚΕΝΤΡΟ')], founder: [690, 80, band('ΚΑΛΦΟΠΟΥΛΕΙΟ')],
    sash: [130, 210, sash], door: [130, 250, door], blank: [110, 110, blank], greek: [54, 130, greek], city: [54, 130, city], europe: [54, 130, europe] },
  street: [['clear', 'N', 4.4, 1.9, 4.5, 'stuff']],
};

export const PORTRAITS = { '18_24': { 9651: health } };
