// Downloads OpenStreetMap (Overpass) and Terrarium DEM elevation tiles for Thessaloniki
// (port, centre, Ano Poli, Vardaris, Ampelokipoi, Neapoli, Sykies, Toumba, Charilaou, Voulgari, Kalamaria edge)
// into data/thessaloniki/. Cached on disk: delete a file to refetch.
import fs from 'node:fs';
import path from 'node:path';

const RAW = path.resolve('data/thessaloniki');
const DEM = path.join(RAW, 'dem');
fs.mkdirSync(DEM, { recursive: true });

// World x in [-3250, +4750], z in [-3250, +5250] around Aristotelous (40.6325, 22.9407), padded by ~150m.
const BBOX = { s: 40.5835, w: 22.9000, n: 40.6635, e: 22.9990 };

const ENDPOINTS = [
  'https://overpass-api.de/api/interpreter',
  'https://maps.mail.ru/osm/tools/overpass/api/interpreter',
  'https://overpass.private.coffee/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
];
let preferred = 0;
const UA = 'tarifas-thessaloniki-fetch/1.0';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function overpass(query, label) {
  let lastErr;
  for (let attempt = 0; attempt < 16; attempt++) {
    const idx = (preferred + attempt) % ENDPOINTS.length;
    const url = ENDPOINTS[idx];
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'User-Agent': UA, 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'data=' + encodeURIComponent(query),
        signal: AbortSignal.timeout(180000),
      });
      const text = await res.text();
      if (!res.ok) throw new Error(`HTTP ${res.status} ${text.slice(0, 80).replace(/\s+/g, ' ')}`);
      const json = JSON.parse(text);
      if (json.remark && /error|timed out/i.test(json.remark)) throw new Error(json.remark);
      preferred = idx;
      return json;
    } catch (e) {
      lastErr = e;
      console.log(`  ${label}: ${new URL(url).host} failed (${e.message}); retrying`);
      await sleep(2500 + Math.min(attempt, 5) * 2000);
    }
  }
  throw lastErr;
}

async function cached(file, query, label) {
  const p = path.join(RAW, file);
  if (fs.existsSync(p)) {
    console.log(`${label}: cached`);
    return;
  }
  const json = await overpass(query, label);
  fs.writeFileSync(p + '.part', JSON.stringify(json));
  fs.renameSync(p + '.part', p);
  console.log(`${label}: ${json.elements.length} elements, ${(fs.statSync(p).size / 1e6).toFixed(1)} MB`);
}

// 1) DEM elevation tiles (Terrarium / AWS Open Data, zoom 13)
{
  const Z = 13;
  const tx = (lon) => Math.floor(((lon + 180) / 360) * 2 ** Z);
  const ty = (lat) => {
    const r = (lat * Math.PI) / 180;
    return Math.floor(((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * 2 ** Z);
  };
  let fetched = 0;
  for (let x = tx(BBOX.w - 0.01); x <= tx(BBOX.e + 0.01); x++) {
    for (let y = ty(BBOX.n + 0.01); y <= ty(BBOX.s - 0.01); y++) {
      const f = path.join(DEM, `${Z}_${x}_${y}.png`);
      if (fs.existsSync(f)) continue;
      const res = await fetch(`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${Z}/${x}/${y}.png`, {
        headers: { 'User-Agent': UA },
      });
      if (!res.ok) throw new Error(`DEM tile ${x},${y}: HTTP ${res.status}`);
      fs.writeFileSync(f, Buffer.from(await res.arrayBuffer()));
      fetched++;
      console.log('dem', x, y);
    }
  }
  console.log(`dem done (${fetched} new tiles)`);
}

const boxStr = `${BBOX.s},${BBOX.w},${BBOX.n},${BBOX.e}`;

// 2) Coastline, piers, quays, beaches, marinas
await cached('coast.json', `[out:json][timeout:120][bbox:${boxStr}];
(
  way["natural"~"^(coastline|beach|sand)$"];
  way["man_made"~"^(pier|breakwater|groyne|quay)$"];
  relation["natural"="beach"];
  way["leisure"="marina"];
);
out geom;`, 'coast');

// 3) 4x4 grid of OSM tiles covering the entire Thessaloniki box (including Toumba!)
const ACROSS = 4, DOWN = 4;
const jobs = [];
for (let gy = 0; gy < DOWN; gy++) {
  for (let gx = 0; gx < ACROSS; gx++) {
    const s = BBOX.s + ((BBOX.n - BBOX.s) * gy) / DOWN;
    const n = BBOX.s + ((BBOX.n - BBOX.s) * (gy + 1)) / DOWN;
    const w = BBOX.w + ((BBOX.e - BBOX.w) * gx) / ACROSS;
    const e = BBOX.w + ((BBOX.e - BBOX.w) * (gx + 1)) / ACROSS;
    const q = `[out:json][timeout:200][bbox:${s},${w},${n},${e}];
(
  way["highway"];
  way["building"];
  way["building:part"];
  relation["building"]["type"="multipolygon"];
  node["addr:housenumber"];
  node["natural"="tree"];
  node["highway"="traffic_signals"];
  node["highway"="crossing"]["crossing"="traffic_signals"];
  node["highway"="crossing"]["crossing:signals"="yes"];
  node["highway"="crossing"]["crossing"~"^(marked|uncontrolled)$"];
  node["highway"~"^(stop|give_way)$"];
  node["traffic_sign"="maxspeed"];
  way["leisure"~"^(park|garden|pitch|playground|stadium|sports_centre)$"];
  way["landuse"~"^(grass|forest|cemetery|recreation_ground|meadow|village_green)$"];
  way["natural"~"^(wood|scrub|water|bare_rock|grassland)$"];
  relation["leisure"~"^(park|garden)$"];
  relation["natural"~"^(wood|scrub)$"];
  relation["landuse"~"^(forest|grass|cemetery)$"];
  node["amenity"]["name"];
  node["tourism"]["name"];
  node["shop"]["name"];
  node["railway"~"^(station|subway_entrance)$"];
  node["historic"]["name"];
);
out geom qt;`;
    jobs.push([`tile_${gx}_${gy}.json`, q, `tile ${gx},${gy}`]);
  }
}

await Promise.all(
  [0, 1].map(async () => {
    for (let job; (job = jobs.shift()); ) {
      await cached(...job);
      await sleep(800);
    }
  }),
);

// 4) Bus stops (OASTH)
await cached('stops.json', `[out:json][timeout:200][bbox:${boxStr}];
(
  nwr["highway"="bus_stop"];
  nwr["public_transport"="platform"]["bus"="yes"];
  node["public_transport"="stop_position"]["bus"="yes"];
);
out geom qt;
relation["type"="route"]["route"="bus"];
out body;`, 'stops');

console.log('thessaloniki fetch complete');
