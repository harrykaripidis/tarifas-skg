// Builds the Thessaloniki map into public/thessaloniki/map/ from data/thessaloniki/.
// Reuses the shared map pipeline helpers and chunk-worker.mjs without altering Athens.
// Usage: CITY_ID=thessaloniki node tools/build-thessaloniki.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { Worker } from 'node:worker_threads';
import pngjs from 'pngjs';
import * as G from './geo.mjs';
import { gentle, streetsOf } from './gentle.mjs';
import { landmarks as modelled, MODELLED } from './landmarks.mjs';
import { busLanes, treeKind, treeOf } from './streets.mjs';
import { floors, tall } from './floors.mjs';
import { lights } from './lights.mjs';
import { churches } from './churches.mjs';
import { signs } from './signs.mjs';
import { beside, number, places, stops } from './stops.mjs';
import { Nav, ZEBRA } from '../src/game/nav.js';
import { SEA } from '../src/cities/thessaloniki/coast.js';
import talk from '../src/cities/thessaloniki/talk.js';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const RAW = path.join(ROOT, 'data/thessaloniki');
const OUT = path.join(ROOT, 'public/thessaloniki/map');
const t0 = Date.now();
const log = (...a) => console.log(((Date.now() - t0) / 1000).toFixed(1) + 's', ...a);
const dm = (v) => Math.round(v * 10);

// ---------------------------------------------------------------- load raw OSM
const els = new Map();
const tiles = fs.readdirSync(RAW).filter((f) => /^tile_\d+_\d+\.json$/.test(f)).map((f) => path.join(RAW, f));
for (const f of tiles) {
  for (const e of JSON.parse(fs.readFileSync(f, 'utf8')).elements) {
    if (!els.has(e.type[0] + e.id)) els.set(e.type[0] + e.id, e);
  }
}
const HALTS = fs.existsSync(path.join(RAW, 'stops.json')) ? JSON.parse(fs.readFileSync(path.join(RAW, 'stops.json'), 'utf8')).elements : [];
const COAST_RAW = fs.existsSync(path.join(RAW, 'coast.json')) ? JSON.parse(fs.readFileSync(path.join(RAW, 'coast.json'), 'utf8')).elements : [];
log(`${tiles.length} tiles, ${els.size} elements, ${HALTS.length} stop elements`);

const P = (p) => [G.toX(p.lon), G.toZ(p.lat)];

function stitch(parts) {
  const segs = parts.map((g) => g.map((p) => [p.lon, p.lat]));
  const key = (p) => p[0].toFixed(7) + ',' + p[1].toFixed(7);
  const rings = [];
  while (segs.length) {
    let ring = segs.shift();
    let grew = true;
    while (key(ring[0]) !== key(ring[ring.length - 1]) && grew) {
      grew = false;
      for (let i = 0; i < segs.length; i++) {
        const s = segs[i], end = key(ring[ring.length - 1]);
        if (key(s[0]) === end) ring = ring.concat(s.slice(1));
        else if (key(s[s.length - 1]) === end) ring = ring.concat(s.slice(0, -1).reverse());
        else continue;
        segs.splice(i, 1);
        grew = true;
        break;
      }
    }
    if (ring.length > 3 && key(ring[0]) === key(ring[ring.length - 1])) {
      rings.push(ring.slice(0, -1).map(([lon, lat]) => [G.toX(lon), G.toZ(lat)]));
    }
  }
  return rings;
}

const GRID = G.CENTRE;
const { x0: GX, z0: GZ, nx: HNX, nz: HNZ } = GRID;
const made = (i, j) => i >= 0 && j >= 0 && i < G.NCX && j < G.NCZ;
const X1 = GX + (HNX - 1) * G.CELL;
const Z1 = GZ + (HNZ - 1) * G.CELL;

// Playable boundary rectangle (slightly inset so routes stay well inside drawn chunks)
const PAD = 180;
const boundary = [[GX + PAD, GZ + PAD], [X1 - PAD, GZ + PAD], [X1 - PAD, Z1 - PAD], [GX + PAD, Z1 - PAD]];

// Convert coast.js flat rings into [[x, z], ...] polygons for sea masking
const seaRings = SEA.map((flat) => {
  const r = [];
  for (let i = 0; i < flat.length; i += 2) r.push([flat[i], flat[i + 1]]);
  return r;
});
const inSea = (x, z) => {
  let inside = false;
  for (const r of seaRings) if (G.pointInRing(x, z, r)) inside = !inside;
  return inside;
};
const boxOf = (pts) => pts.reduce((b, p) => [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])], [1e9, 1e9, -1e9, -1e9]);
const seaBoxes = seaRings.map(boxOf);

// Extract piers/quays from coast.json
const piers = [];
for (const e of COAST_RAW) {
  if (e.type !== 'way' || !e.geometry || e.geometry.length < 2) continue;
  if (/^(pier|quay|breakwater)$/.test(e.tags?.man_made || '')) {
    const pts = e.geometry.map(P);
    const closed = e.nodes?.[0] === e.nodes?.at(-1) && pts.length > 3;
    piers.push({ pts: closed ? pts.slice(0, -1) : pts, kind: 'footway', area: closed, main: true });
  }
}

// ---------------------------------------------------------------- terrain
const Z = 13;
const dem = new Map();
for (const f of fs.readdirSync(path.join(RAW, 'dem'))) {
  const m = f.match(/^13_(\d+)_(\d+)\.png$/);
  if (m) dem.set(m[1] + '_' + m[2], pngjs.PNG.sync.read(fs.readFileSync(path.join(RAW, 'dem', f))));
}
function demAt(lon, lat) {
  const n = 256 * 2 ** Z;
  const r = (lat * Math.PI) / 180;
  const px = ((lon + 180) / 360) * n - 0.5;
  const py = ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * n - 0.5;
  const get = (i, j) => {
    const t = dem.get((i >> 8) + '_' + (j >> 8));
    if (!t) return 0;
    const o = ((j & 255) * 256 + (i & 255)) * 4;
    return t.data[o] * 256 + t.data[o + 1] + t.data[o + 2] / 256 - 32768;
  };
  const i = Math.floor(px), j = Math.floor(py), fx = px - i, fy = py - j;
  return (get(i, j) * (1 - fx) + get(i + 1, j) * fx) * (1 - fy) + (get(i, j + 1) * (1 - fx) + get(i + 1, j + 1) * fx) * fy;
}

const N = HNX * HNZ;
const raw = new Float32Array(N);
const wet = new Uint8Array(N);
for (let j = 0; j < HNZ; j++) {
  for (let i = 0; i < HNX; i++) {
    const x = GX + i * G.CELL, z = GZ + j * G.CELL;
    const w = inSea(x, z);
    wet[j * HNX + i] = w ? 1 : 0;
    raw[j * HNX + i] = w ? 0 : Math.max(0, demAt(G.toLon(x), G.toLat(z)));
  }
}

function blur(src, sigma) {
  const r = Math.ceil(sigma * 2.5);
  const k = [];
  let sum = 0;
  for (let i = -r; i <= r; i++) { const v = Math.exp(-(i * i) / (2 * sigma * sigma)); k.push(v); sum += v; }
  for (let i = 0; i < k.length; i++) k[i] /= sum;
  const tmp = new Float32Array(N), dst = new Float32Array(N);
  for (let j = 0; j < HNZ; j++) {
    for (let i = 0; i < HNX; i++) {
      let a = 0;
      for (let d = -r; d <= r; d++) a += src[j * HNX + Math.min(Math.max(i + d, 0), HNX - 1)] * k[d + r];
      tmp[j * HNX + i] = a;
    }
  }
  for (let j = 0; j < HNZ; j++) {
    for (let i = 0; i < HNX; i++) {
      let a = 0;
      for (let d = -r; d <= r; d++) a += tmp[Math.min(Math.max(j + d, 0), HNZ - 1) * HNX + i] * k[d + r];
      dst[j * HNX + i] = a;
    }
  }
  return dst;
}
const smooth = blur(blur(raw, 8.0), 8.0);
const heights = new Float32Array(N);
// Compute distance (in cells) to the nearest sea cell so the seafront strip (Leoforos Nikis, etc.) is completely flat and level.
const distSea = new Float32Array(N).fill(99);
for (let j = 0; j < HNZ; j++) {
  for (let i = 0; i < HNX; i++) {
    if (wet[j * HNX + i]) {
      distSea[j * HNX + i] = 0;
      for (let dj = -14; dj <= 14; dj++) {
        const nj = j + dj;
        if (nj < 0 || nj >= HNZ) continue;
        for (let di = -14; di <= 14; di++) {
          const ni = i + di;
          if (ni < 0 || ni >= HNX) continue;
          const d = Math.hypot(di, dj);
          const k = nj * HNX + ni;
          if (d < distSea[k]) distSea[k] = d;
        }
      }
    }
  }
}
for (let i = 0; i < N; i++) {
  if (wet[i]) {
    heights[i] = 0;
    continue;
  }
  const h = Math.max(1.5, smooth[i] + 0.5);
  // Keep everything within ~150m (6 cells) of the sea flat at 1.5m, then blend smoothly up to ~350m (14 cells)
  if (distSea[i] <= 6) heights[i] = 1.5;
  else if (distSea[i] < 14) {
    const t = (distSea[i] - 6) / 8;
    const s = t * t * (3 - 2 * t);
    heights[i] = 1.5 * (1 - s) + h * s;
  } else {
    heights[i] = h;
  }
}
const H = G.makeHeight(heights, GRID);
log('terrain min/max m', Math.min(...heights).toFixed(1), Math.max(...heights).toFixed(1));

// ---------------------------------------------------------------- buildings
const NO_WALLS = new Set(['roof', 'ruins', 'construction', 'collapsed', 'destroyed', 'no']);
const buildings = [];
const kiosks = [];
const anoPoli = [1000, -900];
const ladadika = [-420, -100];

for (const e of els.values()) {
  const t = e.tags || {};
  if (!t.building || e.type === 'node' || NO_WALLS.has(t.building)) continue;
  let rings;
  if (e.type === 'way') {
    if (!e.geometry || e.geometry.length < 4) continue;
    rings = [e.geometry.slice(0, -1).map(P)];
  } else {
    const ways = (e.members || []).filter((m) => m.type === 'way' && m.geometry);
    const outer = stitch(ways.filter((m) => m.role !== 'inner').map((m) => m.geometry));
    const inner = stitch(ways.filter((m) => m.role === 'inner').map((m) => m.geometry));
    if (!outer.length) continue;
    outer.sort((a, b) => Math.abs(G.ringArea(b)) - Math.abs(G.ringArea(a)));
    rings = [outer[0], ...inner.filter((r) => G.pointInRing(r[0][0], r[0][1], outer[0]))];
  }
  rings = rings.map(G.cleanRing).filter((r) => r.length >= 3);
  if (!rings.length) continue;
  const area = Math.abs(G.ringArea(rings[0]));
  if (area < 9 || rings[0].length > 400) continue;
  if ((t.building === 'kiosk' || t.shop === 'kiosk') && area < 48) {
    const r = rings[0], cx = r.reduce((s, p) => s + p[0], 0) / r.length, cz = r.reduce((s, p) => s + p[1], 0) / r.length;
    let best = 0, a = 0;
    r.forEach((p, i) => {
      const q = r[(i + 1) % r.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]);
      if (l > best) (best = l), (a = Math.atan2(q[1] - p[1], q[0] - p[0]));
    });
    kiosks.push({ x: cx, z: cz, name: '', kind: 3, a, w: Math.min(Math.max(best, 2.4), 4.6) });
    continue;
  }
  rings = rings.map((r, i) => (G.ringArea(r) > 0 === (i === 0) ? r : r.slice().reverse()));
  let cx = 0, cz = 0;
  for (const p of rings[0]) (cx += p[0]), (cz += p[1]);
  cx /= rings[0].length;
  cz /= rings[0].length;
  const seed = Number(e.id % 32749);
  const b = t.building;
  let style = 0;
  if (/^(church|chapel|cathedral|monastery)$/.test(b) || t.amenity === 'place_of_worship') style = 4;
  else if (/^(industrial|warehouse|garage|garages|hangar|shed|service|train_station)$/.test(b)) style = 3;
  else if (/^(office|commercial|hotel|retail)$/.test(b) || t.tourism === 'hotel' || t.office) style = 2;
  else if (/^(school|university|hospital|public|civic|government|museum|college)$/.test(b) || t.tourism === 'museum') style = 5;
  const old = Math.hypot(cx - anoPoli[0], cz - anoPoli[1]) < 620 || Math.hypot(cx - ladadika[0], cz - ladadika[1]) < 260 || t.historic;
  if (style === 0 && old && area < 420) style = 1;
  if (style === 0 && area > 260 && Math.hypot(cx, cz) < 700 && G.rnd(seed, 1) > 0.78) style = 7;
  let levels = parseFloat(t['building:levels']);
  let height = parseFloat(t.height);
  if (!(levels > 0 && levels < 40)) levels = floors({ cx, cz, area, seed, style, flats: /apartments|office|hotel/.test(b) });
  levels = Math.max(1, Math.round(levels));
  if (!(height > 2 && height < 130)) height = tall(levels, style);
  buildings.push({ id: e.type[0] + e.id, rings, cx, cz, area, seed, style, levels, height, name: t.name || '' });
}
log('buildings', buildings.length, 'kiosks', kiosks.length);

const bHash = new G.Hash(40);
for (const b of buildings) {
  let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
  for (const [x, z] of b.rings[0]) (x0 = Math.min(x0, x)), (z0 = Math.min(z0, z)), (x1 = Math.max(x1, x)), (z1 = Math.max(z1, z));
  b.bb = [x0, z0, x1, z1];
  bHash.insert(x0, z0, x1, z1, b);
}
const insideBuilding = (x, z, except) => {
  for (const b of bHash.query(x, z, x, z)) {
    if (b !== except && x >= b.bb[0] && x <= b.bb[2] && z >= b.bb[1] && z <= b.bb[3] && G.pointInRing(x, z, b.rings[0])) return b;
  }
  return null;
};

// ---------------------------------------------------------------- roads -> graph
const CLASS = {
  motorway: [0, 6.5, 90], trunk: [0, 6.5, 80], primary: [1, 5.2, 60], secondary: [2, 4.6, 50], tertiary: [3, 4.0, 50],
  unclassified: [4, 3.4, 40], residential: [4, 3.4, 40], living_street: [5, 2.8, 20], service: [6, 2.2, 20], road: [4, 3.2, 40],
};
const ways = [];
const peds = [...piers];
const nodeUse = new Map();
for (const e of els.values()) {
  const t = e.tags || {};
  if (e.type !== 'way' || !t.highway || !e.geometry || !e.nodes) continue;
  const cls = CLASS[t.highway.replace(/_link$/, '')];
  const pts = e.geometry.map(P);
  if (!cls) {
    if (/^(pedestrian|footway|path|steps|cycleway|track)$/.test(t.highway) && !/^(sidewalk|crossing)$/.test(t.footway || '') && t.tunnel !== 'yes' && t.indoor !== 'yes') {
      peds.push({ pts, kind: t.highway, area: t.area === 'yes' && pts.length > 3, main: t.highway === 'pedestrian' || /asphalt|concrete|paving|paved/.test(t.surface || '') });
    }
    continue;
  }
  if (t.area === 'yes' || (t.tunnel === 'yes' && t.highway === 'service')) continue;
  let one = /^(yes|1|true)$/.test(t.oneway || '') || t.junction === 'roundabout' || (/motorway|trunk/.test(t.highway) && t.oneway !== 'no') ? 1 : 0;
  let nodes = e.nodes, p = pts;
  if (t.oneway === '-1') { one = 1; nodes = nodes.slice().reverse(); p = p.slice().reverse(); }
  const lanes = parseInt(t.lanes) || 0;
  let hw = cls[1];
  if (lanes) hw = Math.max((lanes * 3.15 + (cls[0] >= 3 ? 2.2 : 0.8)) / 2, cls[0] >= 5 ? 2 : 2.9);
  else if (one && cls[0] <= 2) hw = 3.6;
  if (/_link$/.test(t.highway)) hw = Math.min(hw, 3);
  ways.push({
    nodes, pts: p, cls: cls[0], speed: parseInt(t.maxspeed) || cls[2], hw, one, lanes,
    name: (t.name || '').trim(), en: (t['name:en'] || t.int_name || '').trim(),
    tags: t,
    priv: /^(private|no)$/.test(t.access || t.motor_vehicle || ''), wire: 0, bus: t.oneway === '-1' ? 0 : busLanes(t),
  });
  nodes.forEach((n, i) => nodeUse.set(n, (nodeUse.get(n) || 0) + (i === 0 || i === nodes.length - 1 ? 2 : 1)));
}

let names = [['', '']];
const nameIdx = new Map([['', 0]]);
let gNodes = [];
const gNodeOf = new Map();
let edges = [];
const nodeId = (osm, p) => {
  let i = gNodeOf.get(osm);
  if (i === undefined) {
    i = gNodes.length;
    gNodeOf.set(osm, i);
    gNodes.push({ x: p[0], z: p[1], e: [] });
  }
  return i;
};
for (const w of ways) {
  let ni = nameIdx.get(w.name);
  if (ni === undefined) {
    ni = names.length;
    nameIdx.set(w.name, ni);
    names.push([w.name, w.en]);
  } else if (w.en && !names[ni][1]) names[ni][1] = w.en;
  let start = 0;
  for (let i = 1; i < w.nodes.length; i++) {
    if (nodeUse.get(w.nodes[i]) < 2 && i !== w.nodes.length - 1) continue;
    const pts = w.pts.slice(start, i + 1);
    let len = 0;
    for (let k = 1; k < pts.length; k++) len += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
    if (len > 0.3) {
      const a = nodeId(w.nodes[start], pts[0]), b = nodeId(w.nodes[i], pts[pts.length - 1]);
      const ed = { i: edges.length, a, b, pts, len, cls: w.cls, name: ni, one: w.one, lanes: w.lanes, hw: w.hw, speed: w.speed, priv: w.priv, wire: w.wire, bus: w.bus, tags: w.tags };
      edges.push(ed);
      gNodes[a].e.push(ed);
      gNodes[b].e.push(ed);
    }
    start = i;
  }
}
log('graph nodes', gNodes.length, 'edges', edges.length, 'km', (edges.reduce((s, e) => s + e.len, 0) / 1000).toFixed(0));

function along(pts, d) {
  for (let k = 1; k < pts.length; k++) {
    const dx = pts[k][0] - pts[k - 1][0], dz = pts[k][1] - pts[k - 1][1];
    const l = Math.hypot(dx, dz);
    if (d <= l || k === pts.length - 1) {
      const t = Math.min(d / (l || 1), 1);
      return [pts[k - 1][0] + dx * t, pts[k - 1][1] + dz * t, dx / (l || 1), dz / (l || 1)];
    }
    d -= l;
  }
}

const KERB = 3.1, PLANTED = 1.7;
function fit(e) {
  const gaps = [], full = (e.full ??= e.hw);
  const n = Math.max(2, Math.min(8, Math.round(e.len / 12)));
  for (let k = 0; k < n; k++) {
    const [x, z, dx, dz] = along(e.pts, (e.len * (k + 0.5)) / n);
    let gap = 14;
    for (const s of [-1, 1]) {
      for (let d = 1; d < gap; d += 0.4) {
        if (insideBuilding(x - dz * d * s, z + dx * d * s)) { gap = d; break; }
      }
    }
    gaps.push(gap);
  }
  gaps.sort((a, b) => a - b);
  e.gap = gaps[Math.floor(gaps.length * 0.3)];
  const walk = e.cls >= 5 ? 0.3 : 1.3;
  let hw = Math.min(full, e.gap - walk);
  if (!e.lanes && e.cls === 4 && e.gap > 7) hw = Math.min(4.3, e.gap - 2.2);
  else if (e.cls === 4 && e.gap >= KERB + 1.2) hw = Math.max(KERB, e.lanes > 1 ? hw : Math.min(hw, e.gap - PLANTED));
  e.hw = Math.max(Math.round(hw * 10) / 10, e.cls >= 5 ? 1.8 : 2.4);
  e.walk = Math.min(Math.max(e.gap - e.hw, 1.2), e.cls <= 2 ? 3.6 : 2.4);
  e.park = e.one && !(e.lanes > 1) && !e.priv && e.cls >= 3 && e.cls <= 5 && e.hw >= 2.5 && e.hw < 3.1 && e.len > 18 && G.rnd(e.name || e.i, 71) < 0.8 ? 1.9 : 0;
}
for (const e of edges) fit(e);

// Mark connected component (playable roads)
function reachable() {
  const out = gNodes.map(() => []), rev = gNodes.map(() => []);
  for (const e of edges) {
    if (e.priv) continue;
    out[e.a].push(e.b); rev[e.b].push(e.a);
    if (!e.one) { out[e.b].push(e.a); rev[e.a].push(e.b); }
  }
  const flood = (adj, s) => {
    const seen = new Uint8Array(gNodes.length), st = [s];
    seen[s] = 1;
    while (st.length) for (const v of adj[st.pop()]) if (!seen[v]) (seen[v] = 1), st.push(v);
    return seen;
  };
  let best = null, bestN = 0;
  for (let s = 0; s < gNodes.length && bestN < gNodes.length * 0.4; s += 97) {
    const f = flood(out, s), r = flood(rev, s);
    let n = 0;
    const m = f.map((v, i) => (v && r[i] ? (n++, 1) : 0));
    if (n > bestN) (best = m), (bestN = n);
  }
  for (const e of edges) e.main = !e.priv && best[e.a] && best[e.b] ? 1 : 0;
  log('connected nodes', bestN, 'of', gNodes.length);
}
reachable();

let eHash;
const hashEdges = () => {
  eHash = new G.Hash(50);
  for (const e of edges) {
    for (let k = 1; k < e.pts.length; k++) {
      const [ax, az] = e.pts[k - 1], [bx, bz] = e.pts[k];
      eHash.insert(Math.min(ax, bx), Math.min(az, bz), Math.max(ax, bx), Math.max(az, bz), { e, k });
    }
  }
};
hashEdges();
function nearestEdge(x, z, R, ok) {
  let bd = R, hit = null;
  for (const s of eHash.query(x - R, z - R, x + R, z + R)) {
    if (ok && !ok(s.e)) continue;
    const [ax, az] = s.e.pts[s.k - 1], [bx, bz] = s.e.pts[s.k];
    const dx = bx - ax, dz = bz - az;
    const t = Math.min(Math.max(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1), 0), 1);
    const d = Math.hypot(ax + dx * t - x, az + dz * t - z);
    if (d < bd) (bd = d), (hit = { e: s.e, k: s.k, t, d, x: ax + dx * t, z: az + dz * t });
  }
  return hit;
}

// ---------------------------------------------------------------- traffic signals
for (const n of gNodes) n.deg = n.e.filter((e) => e.cls < 6).length;
const graph = (sides) => ({
  names,
  nodes: gNodes.map((n) => (n.sig ? [dm(n.x), dm(n.z), n.cl, +n.axis.toFixed(2)] : [dm(n.x), dm(n.z)])),
  edges: edges.map((e) => [e.a, e.b, e.cls, e.name, e.one, dm(e.hw), e.speed, e.main, e.lanes, e.pts.flatMap((p) => [dm(p[0]), dm(p[1])]), dm(e.walk), dm(e.park), sides?.[e.i] || 0, ...(e.bus ? [e.bus] : [])]),
  boundary: boundary.flatMap((p) => [dm(p[0]), dm(p[1])]),
});
const nav = lights({ els, nodes: gNodes, edges, P, nearestEdge, graph, log });
hashEdges();
const { want: signposts, zebras } = signs({ els, nodes: gNodes, edges, P, nearestEdge, log });

// ---------------------------------------------------------------- places, landmarks & famous
const addresses = [];
const seenAddr = new Set();
const landmarks = [];
const nameLookup = new Map(names.map(([gr], i) => [gr, i]));

for (const e of els.values()) {
  const t = e.tags || {};
  if (e.type !== 'node') continue;
  const p = P(e);
  if (t['addr:housenumber'] && t['addr:street']) {
    const si = nameLookup.get(t['addr:street'].trim());
    const num = parseInt(t['addr:housenumber']);
    if (si && num > 0 && num < 500) {
      const key = `${si}|${num}`;
      if (!seenAddr.has(key)) {
        const n = nearestEdge(p[0], p[1], 32, (ed) => ed.main && ed.cls < 5);
        if (n) {
          seenAddr.add(key);
          addresses.push([si, num, dm(n.x), dm(n.z), n.e.i, dm(p[0]), dm(p[1])]);
        }
      }
    }
  }
  if (!t.name) continue;
  let kind = '';
  if (t.railway === 'station') kind = 'station';
  else if (/^(museum|attraction|gallery|artwork)$/.test(t.tourism || '')) kind = t.tourism;
  else if (/^(monument|memorial|castle|archaeological_site|ruins)$/.test(t.historic || '')) kind = t.historic;
  else if (/^(theatre|cinema|hospital|university|townhall|courthouse|marketplace|ferry_terminal|bus_station)$/.test(t.amenity || '')) kind = t.amenity;
  if (!kind) continue;
  const n = nearestEdge(p[0], p[1], 80, (ed) => ed.main && ed.cls < 5);
  if (n) landmarks.push([t.name, t['name:en'] || '', kind, n.e.name, dm(n.x), dm(n.z), n.e.i]);
}

// Well-known Thessaloniki landmarks directly matched to talk.js places (including Toumba!)
const KNOWN_THESS = [
  // [el_name, en_name, kind, lat, lon, to, talk_en]
  ['Λευκός Πύργος', 'White Tower', 'monument', 40.6264, 22.9484, 'στον Λευκό Πύργο', 'the White Tower'],
  ['Πλατεία Αριστοτέλους', 'Aristotelous Square', 'attraction', 40.6325, 22.9407, 'στην Αριστοτέλους', 'Aristotelous Square'],
  ['Αψίδα του Γαλερίου (Καμάρα)', 'Arch of Galerius (Kamara)', 'monument', 40.6322, 22.9516, 'στην Καμάρα', 'the Arch of Galerius'],
  ['Ροτόντα', 'Rotunda', 'monument', 40.6333, 22.9529, 'στη Ροτόντα', 'the Rotunda'],
  ['Άγιος Δημήτριος', 'Agios Dimitrios', 'church', 40.6388, 22.9478, 'στον Άγιο Δημήτριο', 'Agios Dimitrios church'],
  ['Αγία Σοφία', 'Agia Sofia', 'church', 40.6328, 22.9470, 'στην Αγία Σοφία', 'Agia Sofia church'],
  ['Λαδάδικα', 'Ladadika', 'attraction', 40.6352, 22.9367, 'στα Λαδάδικα', 'Ladadika'],
  ['Λιμάνι Θεσσαλονίκης', 'Port of Thessaloniki', 'ferry_terminal', 40.6358, 22.9325, 'στο λιμάνι', 'the port'],
  ['Νέος Σιδηροδρομικός Σταθμός', 'Railway Station', 'station', 40.6443, 22.9296, 'στον Σταθμό, στα τρένα', 'the railway station'],
  ['ΔΕΘ', 'International Fair', 'attraction', 40.6266, 22.9540, 'στη ΔΕΘ', 'the International Fair'],
  ['Αριστοτέλειο Πανεπιστήμιο', 'Aristotle University', 'university', 40.6305, 22.9592, 'στο Αριστοτέλειο', 'the Aristotle University'],
  ['Κάστρα - Τριγώνιο', 'Trigoniou Tower', 'castle', 40.6423, 22.9562, 'στα Κάστρα', 'the old walls'],
  ['Ομπρέλες Ζογγολόπουλου', 'Umbrellas', 'artwork', 40.6203, 22.9508, 'στις Ομπρέλες, στην παραλία', 'the Umbrellas'],
  ['Αγορά Μοδιάνο', 'Modiano Market', 'marketplace', 40.6358, 22.9417, 'στο Μοδιάνο', 'Modiano Market'],
  ['Αγορά Καπάνι', 'Kapani Market', 'marketplace', 40.6363, 22.9429, 'στο Καπάνι', 'Kapani Market'],
  ['Μπιτ Παζάρ', 'Bit Bazaar', 'marketplace', 40.6369, 22.9467, 'στο Μπιτ Παζάρ', 'Bit Bazaar'],
  ['Πλατεία Ναυαρίνου', 'Navarinou Square', 'attraction', 40.6311, 22.9491, 'στη Ναυαρίνου', 'Navarinou Square'],
  ['Πλατεία Βαρδάρη', 'Vardaris Square', 'attraction', 40.6401, 22.9355, 'στον Βαρδάρη', 'Vardaris Square'],
  ['ΧΑΝΘ', 'YMCA', 'attraction', 40.6268, 22.9507, 'στη ΧΑΝΘ', 'the YMCA'],
  ['Πλατεία Συντριβανίου', 'Syntrivani Square', 'attraction', 40.6301, 22.9532, 'στο Συντριβάνι', 'Syntrivani Square'],
  ['Κόκκινο Σπίτι', 'Red House', 'historic', 40.6327, 22.9460, 'στο Κόκκινο Σπίτι', 'the Red House'],
  ['Μπέη Χαμάμ', 'Bey Hamam', 'monument', 40.6359, 22.9457, 'στα λουτρά Παράδεισος, στην Εγνατία', 'the Bey Hamam'],
  ['Ρωμαϊκή Αγορά', 'Roman Forum', 'archaeological_site', 40.6378, 22.9463, 'στην Αρχαία Αγορά', 'the Roman Forum'],
  ['Αρχαιολογικό Μουσείο', 'Archaeological Museum', 'museum', 40.6251, 22.9536, 'στο Αρχαιολογικό Μουσείο', 'the Archaeological Museum'],
  ['Βυζαντινό Μουσείο', 'Museum of Byzantine Culture', 'museum', 40.6238, 22.9547, 'στο Βυζαντινό Μουσείο', 'the Museum of Byzantine Culture'],
  ['Μέγαρο Μουσικής', 'Concert Hall', 'theatre', 40.5988, 22.9513, 'στο Μέγαρο Μουσικής', 'the Concert Hall'],
  ['ΚΘΒΕ', 'National Theatre', 'theatre', 40.6261, 22.9498, 'στο Κρατικό Θέατρο', 'the National Theatre of Northern Greece'],
  ['Βασιλικό Θέατρο', 'Royal Theatre', 'theatre', 40.6254, 22.9488, 'στο Βασιλικό Θέατρο', 'the Royal Theatre'],
  ['Ολύμπιον', 'Olympion', 'cinema', 40.6327, 22.9410, 'στο Ολύμπιον', 'the Olympion cinema'],
  ['Μύλος', 'Mylos', 'attraction', 40.6391, 22.9178, 'στον Μύλο', 'Mylos'],
  ['ΦΙΞ', 'FIX', 'historic', 40.6424, 22.9195, 'στο ΦΙΞ', 'the old FIX brewery'],
  ['Βίλα Αλλατίνι', 'Villa Allatini', 'historic', 40.5981, 22.9570, 'στη Βίλα Αλλατίνι', 'Villa Allatini'],
  ['Κάζα Μπιάνκα', 'Casa Bianca', 'historic', 40.5999, 22.9562, 'στην Κάζα Μπιάνκα', 'Casa Bianca'],
  ['Νοσοκομείο ΑΧΕΠΑ', 'AHEPA Hospital', 'hospital', 40.6290, 22.9620, 'στο ΑΧΕΠΑ', 'AHEPA Hospital'],
  ['Ιπποκράτειο Νοσοκομείο', 'Ippokrateio Hospital', 'hospital', 40.6126, 22.9609, 'στο Ιπποκράτειο', 'Ippokrateio Hospital'],
  ['Θεαγένειο Νοσοκομείο', 'Theageneio Hospital', 'hospital', 40.6177, 22.9567, 'στο Θεαγένειο', 'Theageneio Hospital'],
  ['Νοσοκομείο Γεννηματάς', 'Gennimatas Hospital', 'hospital', 40.6350, 22.9547, 'στο Γεννηματάς', 'Gennimatas Hospital'],
  ['Δικαστικό Μέγαρο', 'Courthouse', 'courthouse', 40.6398, 22.9299, 'στα Δικαστήρια', 'the Courthouse'],
  ['Δημαρχείο Θεσσαλονίκης', 'City Hall', 'townhall', 40.6238, 22.9532, 'στο Δημαρχείο', 'the City Hall'],
  ['Διοικητήριο', 'Government House', 'townhall', 40.6406, 22.9441, 'στο Διοικητήριο', 'the Government House'],
  ['Πανεπιστήμιο Μακεδονίας', 'University of Macedonia', 'university', 40.6251, 22.9597, 'στο Πανεπιστήμιο Μακεδονίας', 'the University of Macedonia'],
  ['Στάδιο Τούμπας', 'Toumba Stadium', 'stadium', 40.6138, 22.9724, 'στην Τούμπα, στο γήπεδο', 'Toumba Stadium'],
  ['Άνω Τούμπα', 'Upper Toumba', 'attraction', 40.6164, 22.9792, 'στην Άνω Τούμπα', 'Upper Toumba'],
  ['Κάτω Τούμπα', 'Lower Toumba', 'attraction', 40.6105, 22.9702, 'στην Κάτω Τούμπα', 'Lower Toumba'],
  ['Γήπεδο Κλεάνθης Βικελίδης', 'Aris Stadium', 'stadium', 40.6001, 22.9693, 'στο γήπεδο του Άρη', 'the Aris stadium'],
  ['Καυτανζόγλειο Στάδιο', 'Kaftanzoglio Stadium', 'stadium', 40.6249, 22.9655, 'στο Καυτανζόγλειο', 'Kaftanzoglio Stadium'],
  ['Παλέ ντε Σπορ', 'Palais des Sports', 'stadium', 40.6257, 22.9522, 'στο Παλέ ντε Σπορ', 'the Palais des Sports'],
  ['Επταπύργιο (Γεντί Κουλέ)', 'Yedi Kule', 'castle', 40.6442, 22.9620, 'στο Γεντί Κουλέ', 'Yedi Kule'],
  ['Μονή Βλατάδων', 'Vlatadon Monastery', 'monastery', 40.6416, 22.9547, 'στη Μονή Βλατάδων', 'Vlatadon Monastery'],
  ['Κήποι του Πασά', "Pasha's Garden", 'attraction', 40.6401, 22.9585, 'στον Κήπο του Πασά', "the Pasha's Garden"],
  ['Πλατεία Χαριλάου', 'Charilaou', 'attraction', 40.6038, 22.9700, 'στου Χαριλάου', 'Charilaou'],
  ['Ντεπώ', 'Depot', 'attraction', 40.6050, 22.9535, 'στο Ντεπώ', 'Depot'],
  ['Ποσειδώνιο', 'Poseidonio', 'stadium', 40.6048, 22.9488, 'στο Ποσειδώνιο', 'the Poseidonio sports centre'],
  ['Βούλγαρη', 'Voulgari', 'attraction', 40.5948, 22.9668, 'στη Βούλγαρη', 'Voulgari'],
  ['Πλατεία Σκρα', 'Skra Square', 'attraction', 40.5880, 22.9530, 'στην πλατεία Σκρα, στην Καλαμαριά', 'Skra Square'],
  ['Μέγας Αλέξανδρος', 'Alexander the Great', 'monument', 40.6240, 22.9498, '', 'Alexander the Great'],
];

const famous = [];
for (const [gr, en, kind, lat, lon, to, talkEn] of KNOWN_THESS) {
  const [x, z] = [G.toX(lon), G.toZ(lat)];
  const n = nearestEdge(x, z, 260, (ed) => ed.main && ed.cls < 5);
  if (!n) continue;
  const idx = landmarks.length;
  landmarks.push([gr, en, kind, n.e.name, dm(n.x), dm(n.z), n.e.i]);
  if (to) famous.push([to, talkEn, dm(n.x), dm(n.z), n.e.i, dm(x), dm(z)]);
}
log('addresses', addresses.length, 'landmarks', landmarks.length, 'famous', famous.length);

// ---------------------------------------------------------------- parks, trees, pois
const parks = [], trees = [], pois = [...kiosks];
const PARK_KINDS = new Map();
for (const e of els.values()) {
  const t = e.tags || {};
  if (e.type === 'node') {
    if (t.natural === 'tree') {
      const [x, z] = P(e);
      trees.push([x, z, treeKind(t, e.id)]);
    } else if (t.name && (t.shop || t.amenity)) {
      const [x, z] = P(e);
      pois.push({ x, z, name: t.name, kind: t.amenity === 'pharmacy' ? 1 : t.shop === 'bakery' ? 2 : 0 });
    }
    continue;
  }
  if (!e.geometry || e.geometry.length < 4) continue;
  let kind = 0;
  if (/^(park|garden|playground)$/.test(t.leisure) || /^(grass|village_green|recreation_ground|cemetery|meadow)$/.test(t.landuse)) kind = 1;
  else if (t.landuse === 'forest' || t.natural === 'wood') kind = 2;
  else if (/^(pitch|stadium|sports_centre)$/.test(t.leisure)) kind = 3;
  else if (t.natural === 'water') kind = 4;
  else if (t.natural === 'bare_rock' || t.natural === 'scrub') kind = 5;
  if (t.landuse === 'cemetery') kind = 6;
  if (!kind) continue;
  const ring = G.cleanRing(e.geometry.slice(0, -1).map(P));
  if (ring.length >= 3 && Math.abs(G.ringArea(ring)) > 40) parks.push({ ring, kind });
}
log('parks', parks.length, 'trees', trees.length, 'pois', pois.length);

// Never let a cell under a drivable street dip into the sea (0m): keep it at 1.5m minimum.
for (const e of edges) {
  if (e.cls > 4) continue;
  for (const [x, z] of e.pts) {
    const ci = Math.round((x - GX) / G.CELL), cj = Math.round((z - GZ) / G.CELL);
    for (let dj = -1; dj <= 1; dj++) {
      for (let di = -1; di <= 1; di++) {
        const i = ci + di, j = cj + dj;
        if (i >= 0 && i < HNX && j >= 0 && j < HNZ && heights[j * HNX + i] < 1.5) {
          heights[j * HNX + i] = 1.5;
        }
      }
    }
  }
}

// Gentle slopes on streets
log('streets softened:', gentle(heights, streetsOf(graph()), { sheet: GRID }));

// ---------------------------------------------------------------- write shared files
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'c'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'height.bin'), Buffer.from(Int16Array.from(heights, (h) => Math.round(h * 10)).buffer));

// 3D modelled landmarks from OSM building:part tags (White Tower, Rotunda, churches, etc.)
modelled(els, buildings, { stitch, P, H, file: path.join(OUT, 'landmarks.json'), log });

// Custom 3D Στάδιο Τούμπας (PAOK) placed on the exact OSM pitch coordinates (way 117889581)
{
  const cx = 2675, cz = 2072;
  const baseY = +H(cx, cz).toFixed(2);
  // Exact pitch unit vectors from OSM corners
  const ux = 41.9 / 104.8, uz = -96.1 / 104.8; // along length (~105m)
  const vx = 61.4 / 66.9, vz = 26.6 / 66.9;    // along width (~67m)
  const pt = (u, v) => [Math.round((u * ux + v * vx) * 100), Math.round((u * uz + v * vz) * 100)];
  const rectRing = (u0, u1, v0, v1) => {
    const c = [pt(u0, v0), pt(u1, v0), pt(u1, v1), pt(u0, v1)];
    return c.flat();
  };
  const parts = [];
  const addBox = (y0, y1, wall, roof, u0, u1, v0, v1) => {
    parts.push([Math.round(y0 * 100), Math.round(y1 * 100), 0, 0, -1, 0, wall, roof, [rectRing(u0, u1, v0, v1)]]);
  };
  // Green pitch + alternating mowing stripes
  for (let i = -5; i < 5; i++) {
    addBox(0, 0.35, i % 2 === 0 ? 0x2d7a36 : 0x358c3f, i % 2 === 0 ? 0x2d7a36 : 0x358c3f, i * 10.5, (i + 1) * 10.5, -33.5, 33.5);
  }
  // White pitch markings (touchlines, halfway line, penalty boxes)
  addBox(0.35, 0.42, 0xf4f4f0, 0xf4f4f0, -52.5, 52.5, -33.5, -32.7);
  addBox(0.35, 0.42, 0xf4f4f0, 0xf4f4f0, -52.5, 52.5, 32.7, 33.5);
  addBox(0.35, 0.42, 0xf4f4f0, 0xf4f4f0, -52.5, -51.7, -33.5, 33.5);
  addBox(0.35, 0.42, 0xf4f4f0, 0xf4f4f0, 51.7, 52.5, -33.5, 33.5);
  addBox(0.35, 0.42, 0xf4f4f0, 0xf4f4f0, -0.4, 0.4, -33.5, 33.5);
  for (const s of [-1, 1]) {
    addBox(0.35, 0.42, 0xf4f4f0, 0xf4f4f0, s * 36.0, s * 36.8, -20.1, 20.1);
    addBox(0.35, 0.42, 0xf4f4f0, 0xf4f4f0, s < 0 ? -52.5 : 36.0, s < 0 ? -36.0 : 52.5, -20.1, -19.3);
    addBox(0.35, 0.42, 0xf4f4f0, 0xf4f4f0, s < 0 ? -52.5 : 36.0, s < 0 ? -36.0 : 52.5, 19.3, 20.1);
  }
  // Tiered stands (West main stand, East stand, North Gate 4, South Gate 7-8) in PAOK black/white & concrete
  for (let tier = 0; tier < 4; tier++) {
    const h = 3.2 + tier * 3.8;
    const off = tier * 5.2;
    const col = tier % 2 === 0 ? 0x26282b : 0xd8d6d0;
    const wall = 0xa9a69f;
    // West main stand (Θύρα 1-3)
    addBox(0, h, wall, col, -56 - off, 56 + off, -39 - off, -34 - off);
    // East stand (Θύρα 5-6)
    addBox(0, h, wall, col, -56 - off, 56 + off, 34 + off, 39 + off);
    // North stand (Θύρα 4)
    addBox(0, h, wall, col, 54 + off, 59 + off, -38 - off, 38 + off);
    // South stand (Θύρα 7-8)
    addBox(0, h, wall, col, -59 - off, -54 - off, -38 - off, 38 + off);
  }
  // Outer concrete ring facade
  addBox(0, 14.5, 0x9b9892, 0x8a8782, -77, 77, -61, -55);
  addBox(0, 14.5, 0x9b9892, 0x8a8782, -77, 77, 55, 61);
  addBox(0, 14.5, 0x9b9892, 0x8a8782, 55, 77, -55, 55);
  addBox(0, 14.5, 0x9b9892, 0x8a8782, -77, -55, -55, 55);
  // Black & white PAOK band around the top of the outer facade
  addBox(14.5, 16.5, 0x1a1b1d, 0x1a1b1d, -77.5, 77.5, -61.5, -54.5);
  addBox(14.5, 16.5, 0x1a1b1d, 0x1a1b1d, -77.5, 77.5, 54.5, 61.5);
  addBox(14.5, 16.5, 0x1a1b1d, 0x1a1b1d, 54.5, 77.5, -55, 55);
  addBox(14.5, 16.5, 0x1a1b1d, 0x1a1b1d, -77.5, -54.5, -55, 55);
  // Curved/cantilevered roof canopy over the West Main Stand (Θύρα 1-3)
  addBox(18.5, 20.2, 0xe8e6e1, 0xd8d6d0, -68, 68, -64, -27);
  // 4 iconic Toumba floodlight towers
  for (const [tu, tv] of [[-70, -56], [70, -56], [-70, 56], [70, 56]]) {
    addBox(0, 36, 0x767a7e, 0x5c6064, tu - 1.4, tu + 1.4, tv - 1.4, tv + 1.4);
    addBox(36, 40.5, 0xfff8e0, 0xffffff, tu - 4.2, tu + 4.2, tv - 2.2, tv + 2.2);
  }
  const lmPath = path.join(OUT, 'landmarks.json');
  const existing = JSON.parse(fs.readFileSync(lmPath, 'utf8'));
  existing.push({ name: 'Στάδιο Τούμπας', x: cx, z: cz, y: baseY, win: 0, seen: 2600, parts });
  fs.writeFileSync(lmPath, JSON.stringify(existing));
  log('added 3D Στάδιο Τούμπας:', parts.length, 'parts at', cx, cz, 'y=', baseY);
}

// places.json
const ch = churches(els, P);
fs.writeFileSync(path.join(OUT, 'places.json'), JSON.stringify({ addresses, landmarks, famous, churches: ch }));

// far.bin & far.json (distant skyline boxes)
{
  const SUP = 4;
  const groups = new Map(), [FX, FZ, FINE] = G.CENTRE.at;
  for (const b of buildings) {
    const ci = Math.floor((b.cx - G.X0) / G.CHUNK), cj = Math.floor((b.cz - G.Z0) / G.CHUNK);
    if (!made(ci, cj) || b.area < 25 || b.style === MODELLED) continue;
    let bl = 0, ang = 0;
    const r = b.rings[0];
    r.forEach((p, i) => {
      const q = r[(i + 1) % r.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]);
      if (l > bl) (bl = l), (ang = Math.atan2(q[1] - p[1], q[0] - p[0]));
    });
    const c = Math.cos(ang), s = Math.sin(ang);
    let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
    for (const [x, z] of r) {
      const u = x * c + z * s, v = -x * s + z * c;
      (u0 = Math.min(u0, u)), (u1 = Math.max(u1, u)), (v0 = Math.min(v0, v)), (v1 = Math.max(v1, v));
    }
    const um = (u0 + u1) / 2, vm = (v0 + v1) / 2;
    const x = um * c - vm * s, z = um * s + vm * c;
    const k = Math.sqrt(Math.min(1, b.area / ((u1 - u0) * (v1 - v0) || 1)));
    const key = Math.floor(ci / SUP) + '_' + Math.floor(cj / SUP);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(
      Math.round((x - FX) * FINE), Math.round((z - FZ) * FINE),
      Math.round((u1 - u0) * k * 10), Math.round((v1 - v0) * k * 10),
      Math.round(ang * 1000), Math.round(b.height * 10), Math.round(H(b.cx, b.cz) * 10), G.tintIndex(b.seed, b.style),
    );
  }
  const flat = [], idx = [];
  for (const [, v] of groups) {
    idx.push([flat.length / 8, v.length / 8]);
    for (const n of v) flat.push(n);
  }
  if (flat.some((v) => Math.abs(v) > 32767)) throw new Error('a house too far away for far.bin');
  fs.writeFileSync(path.join(OUT, 'far.bin'), Buffer.from(Int16Array.from(flat).buffer));
  fs.writeFileSync(path.join(OUT, 'far.json'), JSON.stringify(idx));
  log('far buildings', flat.length / 8, 'groups', idx.length);
}

// cover.bin
{
  const cover = new Uint8Array(N);
  for (const p of parks) {
    const bb = boxOf(p.ring);
    const i0 = Math.max(0, Math.ceil((bb[0] - GX) / G.CELL)), i1 = Math.min(HNX - 1, Math.floor((bb[2] - GX) / G.CELL));
    const j0 = Math.max(0, Math.ceil((bb[1] - GZ) / G.CELL)), j1 = Math.min(HNZ - 1, Math.floor((bb[3] - GZ) / G.CELL));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) if (G.pointInRing(GX + i * G.CELL, GZ + j * G.CELL, p.ring)) cover[j * HNX + i] = p.kind;
  }
  for (let i = 0; i < N; i++) if (wet[i]) cover[i] = 7;
  fs.writeFileSync(path.join(OUT, 'cover.bin'), cover);
}

// ---------------------------------------------------------------- chunks (parallel)
const M = 30;
const bins = new Map();
const waterOfChunk = (i, j) => {
  const x0 = G.X0 + i * G.CHUNK - M, z0 = G.Z0 + j * G.CHUNK - M, x1 = G.X0 + (i + 1) * G.CHUNK + M, z1 = G.Z0 + (j + 1) * G.CHUNK + M;
  const hit = seaRings.filter((_, k) => seaBoxes[k][2] >= x0 && seaBoxes[k][0] <= x1 && seaBoxes[k][3] >= z0 && seaBoxes[k][1] <= z1);
  return hit.length ? hit : undefined;
};
const bin = (x0, z0, x1, z1, field, v) => {
  for (let i = Math.floor((x0 - M - G.X0) / G.CHUNK); i <= Math.floor((x1 + M - G.X0) / G.CHUNK); i++) {
    for (let j = Math.floor((z0 - M - G.Z0) / G.CHUNK); j <= Math.floor((z1 + M - G.Z0) / G.CHUNK); j++) {
      if (!made(i, j)) continue;
      const k = i + '_' + j;
      let c = bins.get(k);
      if (!c) {
        c = { i, j, edges: [], buildings: [], peds: [], parks: [], trees: [], pois: [], nodes: [], lights: [], stopLines: [], crossings: [], fences: [], signposts: [], holes: [], clear: [], halts: [], high: [], water: waterOfChunk(i, j) };
        bins.set(k, c);
      }
      c[field].push(v);
    }
  }
};

for (const e of edges) {
  const trim = (n) => {
    if (n.deg < 3) return n.sig ? 6 : 0;
    let m = 0;
    for (const o of n.e) if (o !== e) m = Math.max(m, o.hw);
    return m + 1.6;
  };
  const a = gNodes[e.a], b = gNodes[e.b];
  bin(...boxOf(e.pts), 'edges', {
    i: e.i, pts: e.pts, cls: e.cls, hw: e.hw, walk: e.walk, one: e.one, lanes: e.lanes, len: e.len, gap: e.gap, park: e.park,
    ta: trim(a), tb: trim(b), sa: +(a.sig && a.deg > 2), sb: +(b.sig && b.deg > 2), name: e.name, da: a.deg, db: b.deg, bus: e.bus, wire: 0, tree: treeOf(names[e.name][0], e.cls, e.i),
  });
}
for (const b of buildings) bin(...b.bb, 'buildings', b);
for (const p of peds) bin(...boxOf(p.pts), 'peds', p);
for (const p of parks) bin(...boxOf(p.ring), 'parks', p);
for (const p of trees) bin(p[0], p[1], p[0], p[1], 'trees', p);
for (const p of pois) bin(p.x, p.z, p.x, p.z, 'pois', p);
for (const p of signposts) bin(p.x, p.z, p.x, p.z, 'signposts', p);
for (const p of zebras) bin(p.x, p.z, p.x, p.z, 'crossings', p);
gNodes.forEach((n, id) => {
  if (n.deg < 3) return;
  const arms = n.e.filter((e) => e.cls < 6).map((e) => {
    const p = e.a === id ? e.pts : e.pts.slice().reverse();
    const [x, z] = along(p, Math.min(8, e.len));
    return { ang: Math.atan2(z - n.z, x - n.x), hw: e.hw, len: e.len, name: names[e.name], cls: e.cls };
  });
  bin(n.x, n.z, n.x, n.z, 'nodes', { id, x: n.x, z: n.z, arms });
});

const pool = Array.from({ length: Math.max(1, Math.min(6, os.cpus().length - 1)) }, () => new Worker(new URL('./chunk-worker.mjs', import.meta.url), { workerData: { heights, sheet: GRID, out: path.join(OUT, 'c') } }));
const share = (jobs, make, each) => Promise.all(pool.map((w) => new Promise((resolve, reject) => {
  const next = () => (jobs.length ? w.postMessage(make(jobs.pop())) : resolve());
  w.removeAllListeners();
  w.on('message', (m) => (each(m), next()));
  w.on('error', reject);
  next();
})));

// Traffic lights
const byLight = new Map();
nav.stops.forEach((s) => (byLight.has(s.cl) ? byLight.get(s.cl).push(s) : byLight.set(s.cl, [s])));
const placed = [];
await share([...byLight.values()], (list) => {
  const stops = list.map((s) => {
    const e = edges[s.e.i], pts = s.way.flatMap(([q, d], k) => (d > 0 ? edges[q.i].pts : edges[q.i].pts.slice().reverse()).slice(k ? 1 : 0)), n = nav.nodes[s.node];
    return { id: nav.stops.indexOf(s), pts, s: s.s, m: s.m, zebra: s.zebra, cross: n.deg < 3, cl: s.cl, ph: s.ph, hw: e.hw, one: e.one, cls: e.cls, lanes: s.dir > 0 ? s.e.fwd : s.e.bwd };
  });
  const [x0, z0, x1, z1] = boxOf(stops.flatMap((s) => [along(s.pts, s.s), s.pts.at(-1)])).map((v, i) => v + (i < 2 ? -60 : 60));
  return { stops, raised: false, edges: [...new Set([...eHash.query(x0, z0, x1, z1)].map((s) => s.e))], buildings: [...bHash.query(x0, z0, x1, z1)] };
}, (m) => placed.push(...m.lights));
for (const l of placed) bin(...boxOf([l.sight.slice(0, 2), l.sight.slice(2)]), 'lights', l);
for (const s of nav.stops) {
  const [x, z, dx, dz] = nav.at(s.e, s.s + 0.7, s.dir), l0 = s.e.one ? 0.3 - s.e.hw : 0.1, l1 = s.e.hw - 0.3;
  bin(x, z, x, z, 'stopLines', [x - dz * l0, z + dx * l0, x - dz * l1, z + dx * l1]);
}
log('lights', placed.length);

// Empty rail.json and boats.json (compatible with loader and CITY.sea)
fs.writeFileSync(path.join(OUT, 'rail.json'), JSON.stringify({ stations: [], open: [], lines: [] }));
fs.writeFileSync(path.join(OUT, 'boats.json'), JSON.stringify([]));

// Bus stops (OASTH)
let calling = [];
if (HALTS.length) {
  const near = beside(eHash), laid = new Map([...bins.values()].flatMap((c) => c.edges.map((e) => [e.i, e]))), areas = new Map(), halts = [];
  const ends = ({ i }) => { const e = laid.get(i); if (!e) return [2, 2]; const z = e.len > ZEBRA; return [e.ta + (e.sa && z ? 4.8 : 0.8), e.tb + (e.sb && z ? 4.8 : 0.8)]; };
  const asked = stops(HALTS, near);
  for (const s of asked) {
    const k = Math.floor((s.x - G.X0) / G.CHUNK) + '_' + Math.floor((s.z - G.Z0) / G.CHUNK);
    if (bins.has(k)) areas.has(k) ? areas.get(k).push(s) : areas.set(k, [s]);
  }
  await share([...areas], ([k, list]) => {
    const c = bins.get(k), by = (x0, z0, x1, z1, m) => list.some((s) => x0 < s.x + m && x1 > s.x - m && z0 < s.z + m && z1 > s.z - m);
    return { ...c, edges: c.edges.filter((e) => by(...boxOf(e.pts), 70)), buildings: [...c.buildings, ...c.clear].filter((b) => by(...b.bb, 40)), ask: list.map((s) => ({ id: s.id, name: s.name, lines: s.lines, roof: s.roof, places: places(s, near, ends, along) })) };
  }, (m) => halts.push(...m.halts));
  halts.sort((a, b) => a.id - b.id);
  const roofs = number(halts, (i) => edges[i].name);
  for (const s of halts) bin(s.x, s.z, s.x, s.z, 'halts', s);
  const reach = halts.filter((s) => edges[s.e].main);
  calling = reach.map((s) => [s.e, s.side, dm(s.d), dm(s.x), dm(s.z), +s.roof, s.name, s.lines.join(' ')]);
  log('bus stops', halts.length, 'shelters', roofs, 'on main', reach.length);
}

const jobs = [...bins.values()].filter((c) => c.edges.length || c.buildings.length);
const index = [], stats = {}, paths = edges.map(() => null);
await share(jobs, (c) => c, (m) => {
  index.push([m.i, m.j]);
  for (const k in m.stats) stats[k] = (stats[k] || 0) + m.stats[k];
  for (let q = 0; q < m.paths.length; q += 4) ((paths[m.paths[q]] ??= { 1: [], [-1]: [] })[m.paths[q + 1]][m.paths[q + 2]] = m.paths[q + 3]);
});
for (const w of pool) w.terminate();

fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify(index.sort((a, b) => a[0] - b[0] || a[1] - b[1])));
log('chunks', jobs.length, JSON.stringify(stats));

const sides = paths.map((P, i) => {
  if (!P) return 0;
  const out = [];
  for (const s of [1, -1]) {
    let best = null, run = null;
    for (let k = 0; k <= P[s].length; k++) {
      const m = P[s][k] || 0;
      if (run && run.mask & m) (run.mask &= m), (run.to = k);
      else {
        if (run && (!best || run.to - run.from > best.to - best.from)) best = run;
        run = m ? { from: k, to: k, mask: m } : null;
      }
    }
    if (!best || best.to - best.from < 3) { out.push(0, 0, 0, 0); continue; }
    let lo = 0; while (!((best.mask >> lo) & 1)) lo++;
    let hi = lo; while ((best.mask >> (hi + 1)) & 1) hi++;
    out.push(dm((best.from + 0.5) * G.STRIDE), dm(Math.min((best.to + 0.5) * G.STRIDE, edges[i].len)), dm(G.STEPS[lo]), dm(G.STEPS[hi]));
  }
  return out[1] || out[5] ? out : 0;
});

fs.writeFileSync(path.join(OUT, 'graph.json'), JSON.stringify(graph(sides)));
fs.writeFileSync(path.join(OUT, 'stops.json'), JSON.stringify(calling));
log('DONE ->', OUT);
