// Σόλωνος with Χαριλάου Τρικούπη. Measured on Mapillary 530515075153585, 388766919922033, 355332699933848, 406077511289449, 1091027221687581, 475479504159566, 408695024356525 and 4944042415661212 (November 2021),
// and on 146735547842538, 533003118424198, 5007432006010861, 972946723582096, 1177267629708003 and 712957176568237 (April 2022). See src/world/portrait.js for what the numbers are.
// The photographs lie up to 3 m off along Σόλωνος against the map: shops are placed by the joints between the houses, not by the raw metres.
import { BIG, CAFE, DOOR, MARKET, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-43, -884];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const range = (n) => [...Array(n).keys()];

/** Curtain wall of the sixties: bands of panel, rows of glass, fins from top to bottom. */
const grid = (f, u0, u1, n, gf, fh, floors, panel, fin, sill = 1.15) => {
  const step = (u1 - u0) / n, top = gf + fh * floors;
  return {
    panes: range(floors).map((k) => [f, u0, u1, gf + fh * k + sill, gf + fh * k + fh - 0.45, 0.04, BIG, OFFICE, n, k + 1]),
    boxes: [
      ...range(floors).flatMap((k) => [[f, u0, u1, gf + fh * k + 0.12, gf + fh * k + sill, 0, 0.07, panel], [f, u0, u1, gf + fh * k + fh - 0.45, gf + fh * k + fh - 0.08, 0, 0.07, panel]]),
      ...range(n + 1).map((k) => [f, u0 + step * k - 0.05, u0 + step * k + 0.05, gf, top, 0, 0.24, fin]),
    ],
  };
};
const scribble = (g, w, h, cols, seed, thick) => {
  const r = dice(seed); g.lineJoin = 'round';
  for (const [k, c] of cols.entries()) {
    (g.strokeStyle = c), (g.lineWidth = thick * (k ? 0.6 : 1)), g.beginPath();
    for (let x = 0.06; x < 0.92; x += 0.15) g.moveTo(w * x, h * (0.75 + 0.15 * r())), g.bezierCurveTo(w * (x - 0.03), h * 0.2 * r(), w * (x + 0.16), h * 0.4 * r(), w * (x + 0.1), h * (0.7 + 0.2 * r())), g.lineTo(w * (x + 0.02), h * (0.4 + 0.2 * r()));
    g.stroke();
  }
};
const roller = (col, dark, cols, seed) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 2.5); if (cols) g.save(), g.translate(0, h * 0.3), scribble(g, w, h * 0.7, cols, seed, 12), g.restore(); };
const rubble = (stone, cols, seed) => (g, w, h) => {
  ground(g, w, h, '#5a5449'); const r = dice(seed);
  for (let y = -6; y < h; y += 21) for (let x = -24 * r(); x < w; ) {
    const a = 18 + 26 * r(), t = y + 7 * r(), q = () => 5 * r();
    (g.fillStyle = stone[Math.floor(r() * stone.length)]), g.beginPath(), g.moveTo(x + q(), t + q()), g.lineTo(x + a - q(), t + q()), g.lineTo(x + a, t + 11), g.lineTo(x + a - q(), t + 21 - q()), g.lineTo(x + q(), t + 21 - q()), g.closePath(), g.fill(), (x += a + 2);
  }
  g.lineJoin = g.lineCap = 'round';
  for (let k = 0, x = w * 0.02; x < w * 0.95; k++) { // unreadable strokes, no two alike
    const a = 26 + 34 * r(), top = h * (0.12 + 0.2 * r()), foot = h * (0.7 + 0.15 * r());
    g.beginPath(), g.moveTo(x, foot), g.lineTo(x + a * r(), top), g.lineTo(x + a * (0.5 + 0.5 * r()), h * (0.35 + 0.3 * r())), g.quadraticCurveTo(x + a * 1.2, top, x + a * (0.6 + 0.4 * r()), foot);
    (g.strokeStyle = cols[0]), (g.lineWidth = 13), g.stroke(), (g.strokeStyle = cols[1 + (k % (cols.length - 1))]), (g.lineWidth = 6), g.stroke(), (x += a * (1 + 0.5 * r()));
  }
  (g.fillStyle = '#5f7340'); for (let k = 0; k < 50; k++) g.fillRect(w * r(), h * 0.93 - 8 * r(), 7, 14);
};
const louvre = (g, w, h) => { ground(g, w, h, '#e9e0cb'), (g.fillStyle = '#a8443f'), g.fillRect(4, 4, w - 8, h - 4), (g.fillStyle = '#83312f'); for (let y = 10; y < h - 6; y += 6) g.fillRect(9, y, w / 2 - 12, 2), g.fillRect(w / 2 + 3, y, w / 2 - 12, 2); g.fillRect(w / 2 - 1, 4, 2, h); };
const barred = (g, w, h) => { ground(g, w, h, '#e9e4d4'), (g.fillStyle = '#4b5355'), g.fillRect(6, 6, w - 12, h - 10), (g.fillStyle = '#d9d9d2'); for (let k = 1; k < 6; k++) g.fillRect((w * k) / 6 - 1, 6, 3, h - 10); for (const y of [0.2, 0.5, 0.8]) g.fillRect(6, h * y, w - 12, 3); };
/** Green leaves of the great door, with their white lattice. */
const leaf = (g, w, h) => {
  ground(g, w, h, '#1f6243'); (g.strokeStyle = '#174c34'), (g.lineWidth = 3), g.strokeRect(w * 0.5, 0, 1, h);
  for (const x of [0.1, 0.57]) {
    (g.fillStyle = '#28342f'), g.fillRect(w * x, h * 0.05, w * 0.33, h * 0.56), (g.strokeStyle = '#d3dcd2'), (g.lineWidth = 2), g.save(), g.beginPath(), g.rect(w * x, h * 0.05, w * 0.33, h * 0.56), g.clip(), g.beginPath();
    for (let y = -40; y < h * 0.7; y += 16) g.moveTo(w * x, y), g.lineTo(w * (x + 0.33), y + w * 0.33), g.moveTo(w * (x + 0.33), y), g.lineTo(w * x, y + w * 0.33);
    g.stroke(), g.restore(), (g.strokeStyle = '#174c34'), g.strokeRect(w * x, h * 0.68, w * 0.33, h * 0.25);
  }
};

const PANEL = 0xc9cccb, BROWN = 0x776557, STEEL = 0x55504e;
const domiS = grid('W', 0.8, 22, 14, 5.6, 3.4, 4, PANEL, STEEL), domiT = grid('T', 0.1, 15.9, 10, 5.6, 3.4, 4, PANEL, 0x3a3b3d);
/** The lamp under a black fascia: the chocolate shop on the corner. */
const ariston = (g, w, h) => { ground(g, w, h, '#17130f'), says(g, 'ΑΡΤΙΣΤΟΝ', w / 2, h * 0.6, w * 0.74, 'serif', h * 0.36, '#e2a44a', 600), (g.fillStyle = '#e2a44a'); for (const [x, y] of [[-7, 0], [7, 0], [0, -7]]) g.beginPath(), g.arc(w / 2 + x, h * 0.24 + y, 5, 0, 7), g.fill(); };
const banner = (g, w, h) => {
  ground(g, w, h, '#a08a7e'), (g.fillStyle = 'rgba(70,50,45,.18)'), g.fillRect(0, 0, w, 14);
  for (const [k, c] of [...'ΔΟΜΗ'].entries()) says(g, c, w * 0.5, h * (0.53 + 0.1 * k), w * 0.8, 'plain', w * 0.56, '#dccbc0', 800);
  (g.strokeStyle = '#d9c8bd'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.5, h * 0.94, w * 0.17, 0, 7), g.stroke();
};
const dioptra = (g, w, h) => { ground(g, w, h, '#2a211e'), says(g, 'db', w * 0.12, h * 0.5, w * 0.2, 'round', h * 0.6, '#cfc6bd', 800), says(g, 'διόπτρα', w * 0.58, h * 0.48, w * 0.7, 'round', h * 0.7, '#d23b33', 700); };
/** The switch box that children painted. */
const rainbow = (g, w, h) => {
  ground(g, w, h, '#e9e8e2'); const r = dice(23), cols = ['#d8362f', '#e98b2a', '#f0cf36', '#3f9d57', '#3a72b8', '#7d4b9a'];
  for (let k = 0; k < 46; k++) (g.fillStyle = cols[k % 6]), g.beginPath(), g.arc(w * r(), h * r(), 2 + 5 * r(), 0, 7), g.fill();
  g.lineWidth = 6; for (const [k, c] of cols.entries()) (g.strokeStyle = c), g.beginPath(), g.arc(w / 2, h * 0.68, w * 0.34 - 6 * k, Math.PI, 0), g.stroke();
};
const domi = {
  name: 'solonos-trikoupi domi', at: AT, seed: 27892, levels: 5, gf: 5.6, fh: 3.4, back: 0, first: 9, paint: 0xd5d6d3, slab: [0.2, PANEL],
  ring: [[-31, -4.2, 2], [-23.1, -9.1, 2], [-26.2, -14.2, 2], [-24.5, -15.7, 2], [-25.9, -17.4, 0], [-19.3, -21.4, 1], [-7.6, -2.7, 1], [-9.7, -0.7, 1], [-8.4, 1.1, 1], [-22.3, 10.3, 0]],
  frames: { W: { wall: 5 }, B: { wall: 6 }, R: { wall: 7 }, T: { wall: 8 }, A: { wall: 5, from: [0, -1.4], to: [22.04, -1.4] }, C: { wall: 8, from: [0, -1.4], to: [16.61, -1.4] }, G: { wall: 6, from: [-0.08, 0.81], to: [1.51, -0.29] }, e1: { wall: 5, from: [22.04, -1.4], to: [22.04, 0] }, e2: { wall: 8, from: [0, 0], to: [0, -1.4] }, box: { wall: 6, from: [1.68, 1.8], to: [1.68, 2.8] } },
  storeys: { 5: [[22.04, 'blind']], 6: [[2.91, 'blind']], 7: [[2.26, 'blind']], 8: [[16.61, 'blind']] },
  plain: [...['A', 'C', 'G', 'e1', 'e2'].map((f) => [f, 0, null, -0.8, 5.6, 0, BROWN])],
  panes: [...domiS.panes, ...domiT.panes,
    ['A', 0.25, 1.6, 0.3, 3.3, 0.05, SHOP, SMALL], ['A', 1.65, 3.4, 0, 3.3, 0.05, DOOR], ['A', 4.4, 8.6, 0.25, 4.5, 0.05, BIG, OFFICE, 2], ['A', 17.6, 21.8, 0.4, 3.7, 0.05, SHOP, MARKET, 2],
    ['G', 0.15, 1.8, 0.3, 4.3, 0.05, SHOP, SMALL], ['C', 12.6, 16.3, 0.3, 3.5, 0.05, SHOP, SMALL, 2], ['C', 1, 3, 0, 3, 0.05, DOOR]],
  boxes: [...domiS.boxes, ...domiT.boxes,
    ['A', 4.2, 4.4, -0.8, 4.7, 0, 0.12, 0x8d7c6d], ['A', 8.6, 8.8, -0.8, 4.7, 0, 0.12, 0x8d7c6d], ['A', 14.6, 15.6, 2.6, 4.6, 0, 0.12, 0xa9a59b],
    ['W', 0, 22.04, 5.25, 5.6, -0.12, 0.02, 0x4b4643], ['T', 0, 16.61, 5.25, 5.6, -0.12, 0.02, 0x4b4643],
    ['B', 1.68, 2.92, -0.15, 1.35, 1.8, 2.8, 0xe4e3dd]],
  floors: [['W', [[0, 0], [22.04, 0], [22.04, -1.45], [0, -1.45]], 5.56, false, 0x6c655f], ['T', [[0, 0], [16.61, 0], [16.61, -1.45], [0, -1.45]], 5.56, false, 0x6c655f]],
  boards: [['A', 0.1, 4.1, 3.35, 4.55, 0.14, 'ariston', 0.35], ['C', 12.6, 16.3, 3.55, 4.6, 0.14, 'ariston', 0.35], ['B', 0.12, 2.8, 5.8, 19, 0.06, 'banner'],
    ['A', 10, 14.4, 0, 3.4, 0.06, 'tag'], ['A', 15.7, 17.4, 0, 3.4, 0.06, 'grey'], ['A', 10.2, 14.4, 3.5, 4.1, 0.08, 'toys', 0.05], ['A', 17.5, 21.9, 3.75, 4.75, 0.14, 'dioptra', 0.4], ['C', 5, 10.5, 0, 3.4, 0.06, 'tag'],
    ['B', 1.68, 2.92, 0, 1.35, 2.83, 'rainbow'], ['box', 0, 1, 0, 1.35, 0.03, 'rainbow']],
  pictures: { ariston: [400, 120, ariston], banner: [100, 492, banner], tag: [300, 232, roller('#6d6862', '#4d4945', ['#8f5f80', '#c9c5bf'], 11)], grey: [130, 260, roller('#66615b', '#484440')], toys: [380, 54, (g, w, h) => { ground(g, w, h, '#3a3532'); (g.fillStyle = '#a33d3a'), g.fillRect(w * 0.2, h * 0.2, w * 0.4, h * 0.6), (g.fillStyle = '#d8d2c8'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.23 + 0.06 * k), h * 0.35, w * 0.035, h * 0.3); }], dioptra: [400, 91, dioptra], rainbow: [150, 164, rainbow] },
  street: [...range(8).map((k) => ['bollard', 'W', 3.4 + 2.4 * k, 2.2])],
  glows: [['A', 20, 1.2, 3, 2.6, 2, 1.2], ['A', 2, 1.2, 3, 2, 2, 1]],
};

const INK = 0x1b1a1d, MARBLE = 0x77787a, WHITE = 0xe4e6e5;
const paulS = grid('W', 0.35, 8.6, 6, 6, 3.1, 4, 0xa3928c, 0xe0e1df, 1.3), paulT = grid('T', 12.4, 16.1, 3, 6, 3.1, 4, 0xaaa8a5, 0xe0e1df, 1.3);
const logo = (g, x, y, r) => { g.save(), g.translate(x, y), g.rotate(Math.PI / 4), (g.fillStyle = '#e9e2da'), g.fillRect(-r, -r, 2 * r, 2 * r), (g.fillStyle = '#a63a2c'), g.fillRect(-r * 0.82, -r * 0.82, r * 1.64, r * 1.64), g.restore(), says(g, 'S&P', x, y, r * 1.8, 'plain', r * 0.8, '#f0e8df', 800); };
const pauls = (sub) => (g, w, h) => { ground(g, w, h, '#1b1a1d'), logo(g, h * 0.42, h * 0.48, h * 0.2), says(g, "S & PAUL'S", h * 0.8 + (w - h * 0.8) * 0.48, h * 0.42, (w - h * 0.8) * 0.92, 'plain', h * 0.36, '#e58a3c', 700), says(g, sub, h * 0.8 + (w - h * 0.8) * 0.48, h * 0.72, w * 0.5, 'plain', h * 0.15, '#e4ddd3', 500); };
const akto = (g, w, h) => { says(g, 'akto', w / 2, h * 0.38, w * 0.94, 'round', h * 0.74, '#23a594', 800), says(g, 'art & design', w / 2, h * 0.85, w * 0.8, 'plain', h * 0.2, '#8a5a58', 600); };
const onWhite = (draw) => (g, w, h) => { ground(g, w, h, '#e4e6e5'), draw(g, w, h); };
const flag = (g, w, h) => { ground(g, w, h, '#2a2230'), logo(g, w / 2, h * 0.13, w * 0.26), g.save(), g.translate(w * 0.5, h * 0.62), g.rotate(-Math.PI / 2), says(g, "S & PAUL'S", 0, 0, h * 0.62, 'plain', w * 0.5, '#d8653a', 800), g.restore(); };
const paul = {
  name: 'solonos-trikoupi pauls', at: AT, seed: 7286, levels: 6, gf: 6, fh: 3.1, back: 0, first: 9, paint: WHITE, slab: [0.2, WHITE],
  ring: [[3, -23.4, 2], [4.9, -20.5, 2], [13.4, -26.1, 0], [18.5, -18.3, 1], [5, -9.4, 1], [2.8, -12.6, 1], [0.5, -11.1, 1], [-4.4, -18.6, 0]],
  frames: { T: { wall: 3 }, N: { wall: 4 }, M: { wall: 5 }, W: { wall: 6 }, A: { wall: 6, from: [0, -2.75], to: [8.99, -2.75] }, K: { wall: 5, from: [0, 0], to: [2.77, 3.86] }, end: { wall: 6, from: [0, 0], to: [0, -2.75] } },
  storeys: { 3: [[16.18, 'blind']], 4: [[3.86, 'blind']], 5: [[2.77, 'blind']], 6: [[8.99, 'blind']] },
  plain: [['A', 0, null, -0.8, 6, 0, 0x2b292b], ['N', 0, null, -0.8, 6, 0, 0x2b292b], ['end', 0, null, -0.8, 6, 0, MARBLE], ['T', 0, 4.6, -0.8, 6, 0, MARBLE], ['T', 4.6, 6, -0.8, 6, 0, 0xd9dad6], ['T', 6, null, -0.8, 6, 0, 0x3a3532]],
  panes: [...paulS.panes, ...paulT.panes, ['A', 0.8, 8.6, 0.05, 2.9, 0.05, SHOP, CAFE, 4], ['N', 0.3, 3.4, 0.05, 2.9, 0.05, SHOP, CAFE, 2], ['T', 0.9, 3.6, 0.05, 2.8, 0.05, SHOP, CAFE, 2], ['T', 6.6, 15.8, 0.3, 3.2, 0.05, BIG, CAFE, 5],
    ...range(4).flatMap((k) => [['T', 0.8, 4.9, 7.4 + 3.1 * k, 8.75 + 3.1 * k, 0.04, BIG, OFFICE, 3, k + 1], ['T', 6.4, 11.8, 7.4 + 3.1 * k, 8.75 + 3.1 * k, 0.04, BIG, OFFICE, 4, k + 1]]),
    ...range(3).map((k) => ['N', 0.8, 3.2, 10.5 + 3.1 * k, 11.85 + 3.1 * k, 0.04, BIG, OFFICE, 2, k + 2])],
  boxes: [...paulS.boxes, ...paulT.boxes,
    ['W', 0, 0.55, -0.8, 6, -0.55, 0, MARBLE], ['W', 8.4, 8.97, -0.8, 6, -0.6, -0.02, MARBLE], ['T', 0.02, 0.55, -0.8, 6, 0, 0.25, MARBLE],
    ['W', 0.55, 8.9, 3.8, 5.85, 0, 0.12, INK], ['T', 0, 4.6, 3.8, 5.85, 0.26, 0.38, INK], ['K', 0, 4.74, 3.8, 5.85, 0, 0.1, INK],
    ['T', 4.75, 5.8, 2.6, 3.5, 0, 0.08, 0xc9cac4], ['K', 4.1, 4.65, 0, 1.45, 1.3, 1.8, 0xf0c419], ['K', 4.05, 4.7, 1.45, 1.6, 1.25, 1.85, 0xd9ab10]],
  floors: [['W', [[0, 0], [8.99, 0], [8.99, -2.8], [0, -2.8]], 5.96, false, 0x4a4748], ['M', [[0, 0], [2.77, 0], [2.77, 3.86], [2.77, 3.86]], 5.8, false, 0x2a292b]],
  cloths: [['T', 6, 16.1, 5.8, 1.6, 2.1, 0xbdb7ab]],
  boards: [['K', 0.15, 4.6, 3.85, 5.8, 0.13, 'pauls', 0.4], ['A', 4.6, 8.4, 2.95, 3.75, 0.08, 'door', 0.3], ['A', 0.8, 4.4, 2.95, 3.75, 0.08, 'food', 0.3], ['T', 0.9, 3.6, 2.85, 3.6, 0.08, 'door', 0.3],
    ['M', 0.15, 2.65, 6.15, 7.35, 0.06, 'akto'], ['N', 0.3, 2.8, 6.15, 7.35, 0.06, 'akto'], ['T', 9.2, 14.4, 4, 5.3, 0, 'docks', 0, 'cloth'], ['T', 3.9, 4.55, 0.2, 3.1, 0.6, 'flag']],
  pictures: { pauls: [440, 193, pauls('COFFEE BAR')], door: [360, 90, pauls('COFFEE BAR')], food: [360, 90, (g, w, h) => { ground(g, w, h, '#1b1a1d'), logo(g, h * 0.5, h * 0.5, h * 0.26), says(g, 'COFFEE - FOOD - DRINK', w * 0.58, h * 0.5, w * 0.74, 'plain', h * 0.32, '#c4533c'); }], akto: [250, 120, onWhite(akto)], docks: plate(460, 115, '#bdb7ab', [["DOCK'S", 0.52, 'slab', 92, '#a8323a']]), flag: [76, 320, flag] },
  street: [['bush', 'T', 8, 1.9, 0.8], ['orange', 'T', 13.6, 2.1, 0.75], ['bush', 'T', 11, 1.9, 0.7]],
  glows: [['A', 5, 1.4, 3.2, 3.4, 2.2, 1.2], ['T', 2.2, 1.2, 3, 2, 2, 1]],
};

const goodyG = grid('W', 0.8, 14.5, 15, 5.4, 3.4, 4, 0xd9dcdc, 0x5a4a48);
const goodysSign = (g, w, h) => { ground(g, w, h, '#4b4643'), says(g, "Goody's", w / 2, h * 0.54, w * 0.9, 'brush', h * 0.92, '#d3262c', 800); };
const goodys = {
  name: 'solonos-trikoupi goodys', at: AT, seed: 7278, levels: 5, gf: 5.4, fh: 3.4, back: 0, first: 9, paint: 0xdfe1e0, slab: [0.2, PANEL],
  ring: [[1.2, -39.7, 2], [9.2, -27.5, 0], [-4.4, -18.6, 1], [-12.5, -30.8, 0]],
  frames: { W: { wall: 2 }, A: { wall: 2, from: [0, -1.5], to: [14.57, -1.5] }, e1: { wall: 2, from: [0, 0], to: [0, -1.5] }, e2: { wall: 2, from: [14.57, -1.5], to: [14.57, 0] } },
  storeys: { 2: [[14.57, 'blind']] },
  plain: [['A', 0, 2.9, -0.8, 5.4, 0, 0x1f1e20], ['A', 2.9, null, -0.8, 5.4, 0, 0x4b4643], ['e1', 0, null, -0.8, 5.4, 0, 0x8a8580], ['e2', 0, null, -0.8, 5.4, 0, MARBLE]],
  panes: [...goodyG.panes, ['A', 6.8, 9.6, 1, 2.9, 0.05, SHOP, CAFE, 2], ['A', 9.8, 11.2, 0, 2.9, 0.05, DOOR], ['A', 11.4, 14.4, 1, 2.9, 0.05, SHOP, CAFE, 2], ['A', 0.8, 2.2, 3.9, 4.8, 0.05, BIG, OFFICE], ['A', 3, 14.4, 3.7, 4.6, 0.05, BIG, CAFE, 7]],
  boxes: [...goodyG.boxes, ['W', 0, 0.75, 5.4, 19, 0, 0.12, 0xe6e8e7], ['A', 2.9, 14.5, 3, 3.25, 0, 0.7, 0xb9b3aa], ['A', 6.8, 9.6, -0.8, 1, 0, 0.12, 0xa8642f], ['A', 11.4, 14.4, -0.8, 1, 0, 0.12, 0xa8642f], ['A', 2.2, 2.75, 0.5, 2.1, 0, 0.1, 0xb8492f], ['W', 0, 14.57, 5.05, 5.4, -0.12, 0.02, 0x6a6562]],
  floors: [['W', [[0, 0], [14.57, 0], [14.57, -1.55], [0, -1.55]], 5.36, false, 0x9a948c]],
  boards: [['A', 8.6, 12.4, 3.3, 4.5, 0.6, 'goodys', 0.5], ['A', 0.7, 2.7, 2.7, 3.4, 0.1, 'axon', 0.05], ['A', 0.7, 2.1, 0, 2.6, 0.06, 'dark'], ['A', 3, 6.6, 0, 2.95, 0.06, 'shut']],
  pictures: { goodys: [380, 120, goodysSign], axon: plate(230, 80, '#e6e4dc', [['Αχοn Plus', 0.5, 'plain', 42, '#2a2c30']]), dark: [140, 260, roller('#3a3a3c', '#232325', ['#8d8f92'], 7)], shut: [260, 213, roller('#6b6460', '#4a4542', ['#8d7f5a', '#9c9a96'], 19)] },
  street: [...range(6).map((k) => ['bollard', 'W', 0.8 + 2.4 * k, 2.2])],
  glows: [['A', 10.5, 1.3, 3, 3.6, 2.2, 1.2]],
};

const PEACH = 0xd6c3a2, CREAM = 0xcdc2ac;
const lattice = (g, w, h) => { ground(g, w, h, '#1d1b19'); (g.strokeStyle = '#6f6250'), (g.lineWidth = 7); for (const x of [0, 1, 2]) { const a = (w * x) / 3; g.strokeRect(a + 4, 4, w / 3 - 8, h - 8), g.beginPath(); for (let y = 0; y < h; y += w / 3) g.moveTo(a, y), g.lineTo(a + w / 3, y + w / 3), g.moveTo(a + w / 3, y), g.lineTo(a, y + w / 3); (g.lineWidth = 3), g.stroke(), (g.lineWidth = 7); } };
const peach = {
  name: 'solonos-trikoupi peach', at: AT, seed: 6578, levels: 7, gf: 4.4, fh: 3.05, back: 0, first: 1, paint: PEACH, slab: [0.24, 0xcdb799],
  flats: { rail: 'bars', iron: 0x8d6a55, cloth: false },
  ring: [[0.2, 31.9, 2], [-3.4, 26.3, 2], [-8.2, 29.4, 0], [-16.7, 16.4, 1], [-2, 6.9, 1], [-0.1, 9.8, 1], [2.6, 8, 1], [12.8, 23.8, 0]],
  frames: { T: { wall: 3 }, N: { wall: 4 }, M: { wall: 5 }, W: { wall: 6 }, A: { wall: 3, from: [0, -3.3], to: [17.54, -3.3] }, end: { wall: 3, from: [17.54, -3.3], to: [17.54, 0] } },
  storeys: { 3: [[8.8, 'flats'], [17.54, 'flats']], 4: [[3.37, 'blind']], 5: [[3.22, 'blind']], 6: [[0.4, 'blind'], [9.2, 'flats'], [18.4, 'flats'], [18.82, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.4, 0, 0x4b4742], ['end', 0, null, -0.8, 4.4, 0, 0x8f8778], ['M', 0, null, -0.8, 4.4, 0, CREAM], ['W', 0, null, -0.8, 4.4, 0, CREAM]],
  panes: [['A', 8.4, 11, 0.1, 2.9, 0.05, BIG, SMALL, 2]],
  boxes: [...[0, 2.7, 5.5, 8.3, 11.1, 13.9, 16.9].map((u) => ['T', u, u + 0.62, -0.8, 4.4, -0.62, 0, CREAM]), ['T', 0, 17.54, 4, 4.4, -0.3, 0, PEACH], ['W', 0.9, 1.9, -0.8, 3.6, 0, 0.04, 0x262426], ['W', 0, 18.82, 3.75, 4.35, 0, 0.1, PEACH]],
  floors: [['T', [[0, 0], [17.54, 0], [17.54, -3.35], [0, -3.35]], 4.36, false, 0xb5a78e]],
  cloths: [['W', 1.9, 6.4, 3.75, 1.1, 0.9, 0x4a3a30]],
  boards: [['W', 1.95, 6.4, 0, 3.6, 0.06, 'pale'], ['W', 2.3, 6.1, 2.98, 3.6, 0, 'music', 0, 'cloth'], ['W', 7.6, 10, 0, 3.4, 0.06, 'lattice'], ['W', 10.2, 11.2, 2.7, 3.05, 0.05, 'number'], ['W', 11.5, 16, 0, 3.6, 0.06, 'blue'], ['A', 0.4, 4, 0, 3, 0.06, 'blue'], ['A', 4.6, 7.8, 0, 3, 0.06, 'pale'], ['A', 11.6, 16.6, 0, 3, 0.06, 'pale']],
  pictures: { pale: [250, 200, roller('#8d806c', '#665b4c', ['#2a2624', '#3b3532'], 5)], blue: [250, 200, roller('#8a7a66', '#665a4a', ['#2f6ea0', '#e8e6df', '#222226'], 29)], lattice: [200, 283, lattice], music: plate(360, 62, '#4a3a30', [['Music Café - Bar', 0.52, 'plain', 38, '#3f9a5c']]), number: plate(100, 36, '#cdb286', [['87-89', 0.54, 'slab', 28, '#a98a3c']]) },
  // Not mulberries: the photographs of November show them in full dark leaf.
  street: [...[2.9, 6.3, 10, 13.6, 20, 23.5].map((u, k) => ['orange', 'T', u, 2.1, 1.1 + 0.1 * (k % 3)])],
};

const LIME = 0xece3cc, YELLOW = 0xe5d3a0, IRON = 0x22211f, COPING = 0xaaa394;
const rows = [[7.6, 10.3], [12.2, 14.9], [16.8, 18.9]];
const solonosAt = [3.2, 6.55, 9.9, 13.25, 16.6, 36.2, 39.5, 42.8, 46.1, 49.4], trikoupiAt = range(9).map((k) => 2.6 + 3.85 * k);
const school = {
  name: 'solonos-trikoupi school', at: AT, seed: 3771, levels: 4, gf: 6.5, fh: 4.6, back: 0, first: 9, paint: LIME, slab: [0.1, LIME],
  // Points in the middle of the long walls: whatever hangs on a house must be within 20 m of a point of its ring.
  ring: [[48.7, -25.1, 0], [77.3, 18.9, 1], [46.8, 38.5, 1], [37.4, 23.86, 1], [27.95, 9.13, 1], [18.5, -5.6, 1], [33.6, -15.35, 1]],
  frames: { X: { wall: 1 }, S: { wall: 4, from: [0, 0], to: [52.4, 0] }, T: { wall: 6, from: [0, 0], to: [35.95, 0] }, E: { wall: 4, from: [18.6, 3.3], to: [34.1, 3.3] } },
  storeys: { 1: [[36.27, 'blind']], ...Object.fromEntries([2, 3, 4, 5, 6].map((k) => [k, [[[17.4, 17.5, 17.5, 17.97, 17.97][k - 2], 'blind']]])) },
  plain: [['X', 0, null, -0.8, 6.5, 0, YELLOW], ['S', 0, null, -0.8, 6.5, 0, YELLOW], ['T', 0, null, -0.8, 6.5, 0, YELLOW]],
  boxes: [
    ...['S', 'T'].flatMap((f) => { const l = f === 'S' ? 52.35 : 35.9; return [[f, 0, l, 6.3, 6.6, 0, 0.16, LIME], [f, 0, l, 15.9, 16.4, 0, 0.45, LIME], [f, 0, l, 19.9, 20.5, 0, 0.5, LIME]]; }),
    // The middle is a block of its own, lower than the house behind it: as part of the ring it would rise to the roof.
    ['S', 18.6, 34.1, -0.8, 16, 0, 3.28, LIME], ['E', -0.15, 15.65, 14.2, 14.8, 0, 0.4, LIME], ['E', 2.6, 13, 14.8, 15.4, 0, 0.3, LIME],
    ...[6.05, 8.3, 10.5, 12.7].map((u) => ['E', u, u + 0.5, 3.4, 9, 0, 0.45, 0xf1ecdf]), ['E', 5.7, 13.6, 9, 9.6, 0, 0.6, 0xf1ecdf],
    ...range(6).map((k) => ['E', 5.7 + 0.62 * k, 13.6 - 0.62 * k, 9.6 + 0.27 * k, 9.87 + 0.27 * k, 0, 0.55, 0xf1ecdf]),
    ...range(9).map((k) => ['E', 3, 15, -0.8, 3.4 - 0.36 * k, k ? 1.4 + 0.42 * (k - 1) : 0, 1.4 + 0.42 * k, k % 2 ? 0xa5a5a2 : 0x999996]),
    ['S', -0.98, 20.4, -0.8, 1.35, 0.02, 9.3, 0x5a6436], ['T', 30, 35.95, -0.8, 1.35, 0, 0.92, 0x5a6436], ['S', 34.4, 52.3, -0.8, 1.35, 0.02, 9.3, 0x5a6436],
    ['S', -1.05, 20.5, 1.65, 1.87, 9, 9.5, COPING], ['S', 34.3, 52.3, 1.65, 1.87, 9, 9.5, COPING], ['S', -1.02, 20.45, -0.8, 1.65, 9.3, 9.42, 0x5d574d], ['S', 34.35, 52.3, -0.8, 1.65, 9.3, 9.42, 0x5d574d],
    ['T', 30, 45.4, 1.65, 1.87, 0.7, 1.1, COPING], ['T', 30, 45.38, -0.8, 1.65, 0.9, 1.02, 0x5d574d], ['S', 20.5, 21.3, -0.8, 1.9, 7.6, 9.5, 0xb09a80], ['S', 33.5, 34.3, -0.8, 1.9, 7.6, 9.5, 0xb09a80],
  ],
  rails: [['S', -0.9, 20.4, 1.87, 1.75, 9.2, 'bars', IRON], ['S', 34.4, 52.2, 1.87, 1.75, 9.2, 'bars', IRON], ['T', 30, 45.2, 1.87, 1.75, 0.88, 'bars', IRON], ['S', 21.3, 33.5, 0, 2.6, 8.4, 'bars', IRON]],
  boards: [
    ...rows.flatMap(([a, b]) => [...solonosAt.map((u) => ['S', u - 0.62, u + 0.62, a, b, 0.05, 'louvre']), ...trikoupiAt.map((u) => ['T', u - 0.62, u + 0.62, a, b, 0.05, 'louvre'])]),
    ...solonosAt.map((u) => ['S', u - 0.62, u + 0.62, 3, 5.5, 0.05, 'barred']), ...trikoupiAt.map((u) => ['T', u - 0.62, u + 0.62, 3, 5.5, 0.05, 'barred']),
    ...[6.65, 8.85, 11.05].flatMap((u) => [['E', u, u + 1.6, 3.4, 7.3, 0.05, 'leaf'], ['E', u, u + 1.6, 7.5, 8.8, 0.05, 'barred'], ['E', u, u + 1.6, 12.6, 13.4, 0.05, 'slot']]),
    ...[-1, 6.1, 13.2].map((u) => ['S', u, u + 7.1, -0.35, 1.65, 9.44, 'stones']), ...[34.4, 43.3].map((u) => ['S', u, u + 8.9, -0.35, 1.65, 9.44, 'stones']), ...[30, 37.7].map((u) => ['T', u, u + 7.65, -0.35, 1.65, 1.04, 'mural']),
  ],
  pictures: { louvre: [80, 160, louvre], barred: [80, 140, barred], slot: [90, 45, (g, w, h) => ground(g, w, h, '#b9ad8d')], leaf: [160, 390, leaf], stones: [640, 149, rubble(['#8a8273', '#9b9384', '#777063'], ['#4a3f63', '#b9b4ac'], 31)], mural: [560, 121, rubble(['#b5ab98', '#c9c0ad', '#a0977f'], ['#26242a', '#e8e4da', '#dd7a33'], 37)] },
  street: [['orange', 'S', 4.5, 5.8, 1.7], ['orange', 'S', 9.3, 4.6, 1.7], ['orange', 'S', 12.8, 6.3, 1.2], ['orange', 'S', 15.1, 4.2, 1.7], ['orange', 'S', 19, 6, 1.6], ['orange', 'S', 36.5, 6, 1.6], ['orange', 'S', 41.5, 5.5, 1.7], ['orange', 'S', 47, 5.5, 1.6], ...[1.5, 6.8, 11, 17].map((u) => ['bush', 'S', u, 7.8, 1.9])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_23': { 27892: domi, 7286: paul, 7278: goodys, 6578: peach, 3771: school } };
