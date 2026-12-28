// Draws the runways, taxiways and aprons of Thessaloniki's airport (Makedonia) from OpenStreetMap's aeroway data.
//   CITY_ID=thessaloniki node tools/apron.mjs      (writes src/cities/thessaloniki/apron-map.js)
// The map itself has no aeroway surfaces in its pieces (they are not streets or houses); src/cities/thessaloniki/airport.js lays these over the pieces as they come in, as the old airport of Athens does (airfield.js).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CITY } from '#here';

const RAW = path.resolve('data/raw', CITY.files), OUT = path.resolve(`src/cities/${CITY.id}/apron-map.js`);
const LAT0 = CITY.lat, LON0 = CITY.lon, phi = (LAT0 * Math.PI) / 180;
const M_LAT = 111132.92 - 559.82 * Math.cos(2 * phi) + 1.175 * Math.cos(4 * phi);
const M_LON = 111412.84 * Math.cos(phi) - 93.5 * Math.cos(3 * phi);
const X = (lon) => (lon - LON0) * M_LON, Z = (lat) => -(lat - LAT0) * M_LAT;
const r1 = (v) => Math.round(v * 10) / 10;

/** One simple ribbon polygon along a polyline, width in metres, flat caps extended by half the width. */
function ribbon(pts, width) {
  const h = width / 2, P = [];
  for (const p of pts) if (!P.length || Math.hypot(p[0] - P.at(-1)[0], p[1] - P.at(-1)[1]) > 0.2) P.push(p);
  if (P.length < 2) return null;
  const d0 = norm(P[0], P[1]), dn = norm(P.at(-2), P.at(-1));
  const ext = [P[0][0] - d0[0] * h, P[0][1] - d0[1] * h], end = [P.at(-1)[0] + dn[0] * h, P.at(-1)[1] + dn[1] * h];
  const line = [ext, ...P, end], left = [], right = [];
  for (let i = 0; i < line.length; i++) {
    const p = line[i], a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)];
    const din = i > 0 ? norm(a, p) : norm(p, b), dout = i < line.length - 1 ? norm(p, b) : norm(a, p);
    const n1 = [-din[1], din[0]], n2 = [-dout[1], dout[0]], m = [n1[0] + n2[0], n1[1] + n2[1]], ml = Math.hypot(m[0], m[1]);
    const u = ml < 0.05 ? n1 : [m[0] / ml, m[1] / ml], cos = Math.max(0.4, u[0] * n1[0] + u[1] * n1[1]), k = h / cos;
    left.push([p[0] + u[0] * k, p[1] + u[1] * k]), right.push([p[0] - u[0] * k, p[1] - u[1] * k]);
  }
  const ring = [...left, ...right.reverse()].flatMap(([x, z]) => [r1(x), r1(z)]);
  return ring;
}
function norm(a, b) { const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1; return [dx / l, dz / l]; }
function flat(pts) { return pts.flatMap(([x, z]) => [r1(x), r1(z)]); }
function centroid(pts) { return [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length]; }
/** Resample a polyline into pieces and emit marking lines. */
function marksAlong(pts, { wide, paint, dash = null, at = () => true }) {
  const out = [];
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1], [bx, bz] = pts[i], L = Math.hypot(bx - ax, bz - az);
    if (L < 0.05) continue;
    const ux = (bx - ax) / L, uz = (bz - az) / L;
    if (!dash) {
      const n = Math.max(1, Math.ceil(L / 40));
      for (let k = 0; k < n; k++) {
        const s0 = (L * k) / n, s1 = (L * (k + 1)) / n, p0 = [ax + ux * s0, az + uz * s0], p1 = [ax + ux * s1, az + uz * s1];
        if (at(p0, p1)) out.push([r1(p0[0]), r1(p0[1]), r1(p1[0]), r1(p1[1]), wide, paint]);
      }
    } else {
      const [on, off] = dash;
      for (let s = 0; s < L; s += on + off) {
        const e = Math.min(L, s + on), p0 = [ax + ux * s, az + uz * s], p1 = [ax + ux * e, az + uz * e];
        if (at(p0, p1)) out.push([r1(p0[0]), r1(p0[1]), r1(p1[0]), r1(p1[1]), wide, paint]);
      }
    }
  }
  return out;
}
function offsetLine(pts, side, dist) {
  return pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], d = norm(a, b), n = [-d[1], d[0]];
    return [p[0] + n[0] * side * dist, p[1] + n[1] * side * dist];
  });
}
function atDistance(pts, target) {
  let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1], [bx, bz] = pts[i], L = Math.hypot(bx - ax, bz - az);
    if (acc + L >= target) {
      const t = L ? (target - acc) / L : 0, x = ax + (bx - ax) * t, z = az + (bz - az) * t, dx = (bx - ax) / (L || 1), dz = (bz - az) / (L || 1);
      return { x, z, dx, dz };
    }
    acc += L;
  }
  const n = pts.length, [ax, az] = pts[n - 2], [bx, bz] = pts[n - 1], L = Math.hypot(bx - ax, bz - az) || 1;
  return { x: bx, z: bz, dx: (bx - ax) / L, dz: (bz - az) / L };
}
function length(pts) { let s = 0; for (let i = 1; i < pts.length; i++) s += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return s; }

if (!fs.existsSync(RAW)) throw new Error(`no raw map in ${RAW}`);
const els = new Map();
for (const f of fs.readdirSync(RAW).filter((f) => /^tile_(\w_)?\d_\d\.json$/.test(f)))
  for (const e of JSON.parse(fs.readFileSync(path.join(RAW, f), 'utf8')).elements)
    if (e.type === 'way' && e.tags?.aeroway && e.geometry && !els.has(e.id)) els.set(e.id, e);

const SURFACES = [], MARKINGS = [];
let runways = 0, taxiways = 0, aprons = 0, pads = 0;
const closed = (pts) => pts.length > 3 && Math.hypot(pts[0][0] - pts.at(-1)[0], pts[0][1] - pts.at(-1)[1]) < 1;
for (const e of els.values()) {
  const kind = e.tags.aeroway, pts = e.geometry.map((p) => [X(p.lon), Z(p.lat)]);
  const width = (() => { const w = parseFloat(String(e.tags.width || '').replace(',', '.')); return Number.isFinite(w) && w > 2 ? w : null; })();
  if (kind === 'runway' && pts.length > 1) {
    const w = width || 45, ring = ribbon(pts, w);
    if (!ring) continue;
    SURFACES.push([0, ...ring]), runways++;
    const L = length(pts), usable = Math.max(0, L - 60);
    // centreline dashes, edge lines, threshold bars and aiming points
    MARKINGS.push(...marksAlong(pts.slice(), { wide: 90, paint: 0, dash: [30, 20] }).filter((m) => {
      const mid = Math.hypot((m[0] + m[2]) / 2 - pts[0][0], (m[1] + m[3]) / 2 - pts[0][1]); return mid > 60 && mid < L - 60;
    }));
    for (const s of [-1, 1]) MARKINGS.push(...marksAlong(offsetLine(pts, s, w / 2 - 1.2), { wide: 30, paint: 0 }));
    for (const end of [0, 1]) {
      const base = end ? [...pts].reverse() : pts, dir = norm(...(end ? [base[1], base[0]] : [base[0], base[1]])), nrm = [-dir[1], dir[0]];
      const p0 = base[0], n = w >= 55 ? 12 : w >= 40 ? 8 : 6, bw = Math.min(1.8, (w - 6) / (2 * n - 1)), total = n * bw + (n - 1) * bw, start = -(total - bw) / 2;
      for (let k = 0; k < n; k++) {
        const off = start + k * 2 * bw, a = [p0[0] + nrm[0] * off + dir[0] * 4, p0[1] + nrm[1] * off + dir[1] * 4], b = [a[0] + dir[0] * 30, a[1] + dir[1] * 30];
        MARKINGS.push([r1(a[0]), r1(a[1]), r1(b[0]), r1(b[1]), Math.round(bw * 100), 0]);
      }
      const aim = atDistance(pts, end ? L - 300 : 300), across = [-aim.dz, aim.dx], dist = Math.max(w * 0.16, 6);
      for (const s of [-1, 1]) {
        const c = [aim.x + across[0] * s * dist, aim.z + across[1] * s * dist];
        const a = [c[0] - aim.dx * 22.5, c[1] - aim.dz * 22.5], b = [c[0] + aim.dx * 22.5, c[1] + aim.dz * 22.5];
        for (const off of [-3, 3]) MARKINGS.push([r1(a[0] + across[0] * off), r1(a[1] + across[1] * off), r1(b[0] + across[0] * off), r1(b[1] + across[1] * off), 180, 0]);
      }
    }
  } else if (kind === 'taxiway' && pts.length > 1) {
    const ring = ribbon(pts, width || 23);
    if (!ring) continue;
    SURFACES.push([1, ...ring]), taxiways++;
    MARKINGS.push(...marksAlong(pts.slice(), { wide: 20, paint: 1 }));
  } else if (kind === 'apron' && closed(pts)) {
    SURFACES.push([2, ...flat(pts.slice(0, -1))]), aprons++;
  } else if (kind === 'helipad' && closed(pts)) {
    SURFACES.push([3, ...flat(pts.slice(0, -1))]), pads++;
    const c = centroid(pts.slice(0, -1)), rad = Math.min(9, Math.max(...pts.map((p) => Math.hypot(p[0] - c[0], p[1] - c[1]))) * 0.55);
    for (let k = 0; k < 16; k++) { const a0 = (k / 16) * 2 * Math.PI, a1 = ((k + 1) / 16) * 2 * Math.PI; MARKINGS.push([r1(c[0] + Math.cos(a0) * rad), r1(c[1] + Math.sin(a0) * rad), r1(c[0] + Math.cos(a1) * rad), r1(c[1] + Math.sin(a1) * rad), 35, 1]); }
  }
}

const header = `// Written by tools/apron.mjs from OpenStreetMap's aeroway data (ODbL): the runways, taxiways, aprons and helipads of Makedonia airport.\n// kind: 0 runway, 1 taxiway, 2 apron, 3 helipad. SURFACES: [kind, x, z, ...] in metres, one polygon. MARKINGS: [x1, z1, x2, z2, width in 1/100 m, paint: 0 white, 1 yellow].\n`;
const lines = (name, list) => `export const ${name} = [\n${list.map((v) => `  ${JSON.stringify(v)},\n`).join("")}];\n`;
const text = header + lines("SURFACES", SURFACES) + lines("MARKINGS", MARKINGS);
fs.writeFileSync(OUT, text);
console.log(`${runways} runways, ${taxiways} taxiways, ${aprons} aprons, ${pads} helipads, ${MARKINGS.length} markings -> ${OUT} (${(text.length / 1024).toFixed(0)} KB)`);
