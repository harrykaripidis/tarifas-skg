// Where the hills are no woods. OpenStreetMap has one outline for a whole hill and calls it a wood; which squares of ten metres there have trees, scrub, grass or bare rock is what a satellite saw (data/raw/cover.png, from
// tools/fetch-hills.py; of another city: data/raw/<id>/). And which of the ways across them are earth: from the same raw files as the map (data/raw/**/tile_*.json). Only the ground and the trees change, as the pieces come in, so
// nobody has to load the map again. Writes src/cities/<id>/slopes-map.js for src/world/slopes.js.
//   usage: node tools/slopes.mjs        half a minute. Again when the woods of the map change
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { CITY } from '#here';
import sharp from 'sharp';
import * as G from './geo.mjs';
import { PLACE } from './cities/index.mjs';
import { piece } from './greens.mjs';
import { inCity } from './whole.mjs';
import { CELL, FIRST, GRASS, RUN, SCRUB, SIDE, STONE, WOOD, code } from '../src/world/slopes.js';
import { taken } from '../src/world/works.js';

const { CHUNK, X0, Z0 } = G, RAW = fileURLToPath(new URL(`../data/raw/${CITY.files}`, import.meta.url)), COVER = `${RAW}cover.png`;
const [, , wide, long] = CITY.centre.sheet, [WEST, W, H] = CITY.south ? [-11500, 1675, 2100] : [X0, wide * SIDE, long * SIDE], NORTH = Z0; // the picture: its corner, and its squares
/** Numbers of ESA WorldCover. Not 50, what is built: that is a street or a yard in the wood, and stays what the map says. */
const KIND = { 10: WOOD, 20: SCRUB, 30: GRASS, 40: GRASS, 60: STONE };
const LEAST = 6; // squares that are worth it: a gap in a wood is no hillside
const WAYS = /^(path|track|footway|pedestrian|cycleway|bridleway)$/, EARTH = /^(unpaved|ground|dirt|earth|compacted|fine_gravel|gravel|pebblestone|rock|grass|sand|mud)$/, ASTRAY = 4; // the last: how far a way of the map may be from the raw one

/** The middles of all earth ways, two metres apart, by square of the picture. Without a surface a path and a track are earth, and a footway only where the hill is open. */
function earthen(at) {
  const sure = new Map(), maybe = new Map(), hard = new Map();
  const files = [RAW, `${RAW}south/`].filter((d) => fs.existsSync(d)).flatMap((d) => fs.readdirSync(d).filter((f) => /^tile_.*\.json$/.test(f)).map((f) => d + f)), seen = new Set();
  if (!files.length) throw new Error(`no raw map in ${RAW}`);
  for (const f of files) for (const { type, id, tags = {}, geometry: g } of JSON.parse(fs.readFileSync(f)).elements) {
    if (type !== 'way' || !g || !(WAYS.test(tags.highway) || tags.highway === 'steps') || seen.has(id)) continue;
    seen.add(id);
    const to = EARTH.test(tags.surface) ? sure : tags.surface || tags.highway === 'steps' ? hard : /path|track|bridle/.test(tags.highway) ? sure : maybe;
    for (let k = 1; k < g.length; k++) {
      const a = [G.toX(g[k - 1].lon), G.toZ(g[k - 1].lat)], b = [G.toX(g[k].lon), G.toZ(g[k].lat)], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2) || 1;
      for (let i = 0; i <= n; i++) { const p = [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n], [u, v] = at(...p), key = v * W + u; if (u >= 0 && v >= 0 && u < W && v < H) (to.get(key) ?? to.set(key, []).get(key)).push(p); }
    }
  }
  return { sure, maybe, hard };
}

export async function write() {
  const { data, info } = await sharp(COVER).greyscale().raw().toBuffer({ resolveWithObject: true });
  if (info.width !== W || info.height !== H) throw new Error(`${COVER} is another picture`);
  const at = (x, z) => [Math.floor((x - WEST) / CELL), Math.floor((z - NORTH) / CELL)], own = new Uint8Array(W * H) /* 0: no wood on the map; else one more than what it is */, ways = new Map(), names = [], gardens = new Set();
  for (let i = (WEST - X0) / CHUNK; i * CHUNK + X0 < WEST + W * CELL; i++) for (let j = 0; j * CHUNK < H * CELL; j++) names.push([i, j]);

  // ---------------------------------------------------------------- squares that are a wood on the map
  const FINE = 2, N = CHUNK / FINE, M = CELL / FINE, wood = new Uint8Array(N * N);
  for (const [i, j] of names) {
    const map = piece(i, j), ox = X0 + i * CHUNK, oz = Z0 + j * CHUNK;
    if (!map) continue;
    const woods = map.tris('forest');
    if (!woods.length) continue;
    for (const t of map.tris('ped')) { const p = [(t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][1] + t[1][1] + t[2][1]) / 3], [u, v] = at(...p), key = v * W + u; (ways.get(key) ?? ways.set(key, []).get(key)).push(p); }
    wood.fill(0);
    for (const t of woods) {
      const xs = t.map((p) => p[0]), zs = t.map((p) => p[1]), to = (v, o) => Math.max(0, Math.min(N - 1, Math.floor((v - o) / FINE)));
      for (let u = to(Math.min(...xs), ox); u <= to(Math.max(...xs), ox); u++) for (let v = to(Math.min(...zs), oz); v <= to(Math.max(...zs), oz); v++) if (!wood[v * N + u] && G.pointInRing(ox + (u + 0.5) * FINE, oz + (v + 0.5) * FINE, t)) wood[v * N + u] = 1;
    }
    for (let b = 0; b < SIDE; b++) for (let a = 0; a < SIDE; a++) {
      const x = ox + (a + 0.5) * CELL, z = oz + (b + 0.5) * CELL, [u, v] = at(x, z);
      if (PLACE.tended?.(x, z)) { gardens.add(`${i}_${j}`); continue; }
      if (taken(x, z, CELL / 2)) continue;
      let n = 0;
      for (let q = 0; q < M; q++) for (let p = 0; p < M; p++) n += wood[(b * M + q) * N + a * M + p];
      if (n > (M * M) / 4) own[v * W + u] = 1 + (KIND[data[v * W + u]] ?? WOOD);
    }
  }

  // ---------------------------------------------------------------- without the crumbs: a few open squares in a wood, a few trees on a slope
  for (const open of [true, false]) {
    const seen = new Uint8Array(W * H), is = (k) => own[k] && own[k] > 1 === open;
    for (let k = 0; k < W * H; k++) if (is(k) && !seen[k]) {
      const group = [k];
      seen[k] = 1;
      for (let q = 0; q < group.length; q++) for (const d of [1, -1, W, -W]) if (is(group[q] + d) && !seen[group[q] + d]) (seen[group[q] + d] = 1), group.push(group[q] + d);
      if (open && group.length < LEAST) for (const g of group) own[g] = 1;
      if (!open && group.length < 2) for (const g of group) own[g] = [1, -1, W, -W].map((d) => own[g + d]).find((o) => o > 1) ?? 1;
    }
  }

  // and of the open kinds the one that most of its neighbours are: nobody sees more, and the file is half as long
  const was = own.slice();
  for (let k = W + 1; k < W * H - W - 1; k++) if (was[k] > 1) {
    const n = [0, 0, 0, 0, 0];
    for (const d of [0, 0, 1, -1, W, -W, W + 1, W - 1, 1 - W, -W - 1]) if (was[k + d] > 1) n[was[k + d]]++;
    own[k] = n.indexOf(Math.max(...n));
  }

  // ---------------------------------------------------------------- what the ways are made of
  const { sure, maybe, hard } = earthen(at), least = (list, p, key) => { let m = 1e9; for (const d of [0, 1, -1, W, -W, W + 1, W - 1, 1 - W, -W - 1]) for (const q of list.get(key + d) ?? []) m = Math.min(m, Math.hypot(q[0] - p[0], q[1] - p[1])); return m; };
  const earth = new Uint8Array(W * H);
  for (const [key, list] of ways) if (own[key]) {
    let n = 0;
    for (const p of list) { const s = Math.min(least(sure, p, key), own[key] > 1 ? least(maybe, p, key) : 1e9), h = least(hard, p, key); n += s < ASTRAY && s < h ? 1 : -1; }
    if (n > 0) earth[key] = 1;
  }

  const out = {}, count = { wood: 0, scrub: 0, grass: 0, stone: 0, earth: 0 };
  for (const [i, j] of names) if (!gardens.has(`${i}_${j}`)) {
    const v = new Uint8Array(SIDE * SIDE), ox = X0 + i * CHUNK, oz = Z0 + j * CHUNK;
    for (let k = 0; k < v.length; k++) {
      const [a, b] = at(ox + (k % SIDE) * CELL + 1, oz + Math.floor(k / SIDE) * CELL + 1), n = b * W + a;
      if (!own[n]) continue;
      v[k] = code(own[n] - 1, earth[n]), count[Object.keys(count)[own[n] - 1]]++, (count.earth += earth[n]);
    }
    let s = '', last = v.length;
    while (last && !v[last - 1]) last--;
    for (let k = 0; k < last; ) { let n = 1; while (n < RUN && k + n < last && v[k + n] === v[k]) n++; s += String.fromCharCode(FIRST + v[k] * RUN + n - 1); k += n; }
    if (s) out[`${i}_${j}`] = s;
  }
  const text = `// Written by tools/slopes.mjs. For each piece of the map with a wood on it its squares of ten metres, row by row: see squares() in slopes.js. What grows there: © ESA WorldCover project 2021, contains\n// modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium, CC BY 4.0. Which ways are earth: © OpenStreetMap contributors, ODbL\nexport const SLOPES = ${JSON.stringify(out)};\n`;
  return { text, count };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { text, count } = await write();
  fs.writeFileSync(inCity('slopes-map.js'), text);
  console.log(count, `${(text.length / 1024) | 0} KB`);
}
