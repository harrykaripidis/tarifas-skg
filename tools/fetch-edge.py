# Downloads the streets, car parks and rows of trees just inside the western, northern and eastern edges of the centre's sheet, where the map was made without them, into data/raw/edge.json for
# tools/edge.mjs. From OpenStreetMap (ODbL), in small tiles from its own server, two at a time.
#   python tools/fetch-edge.py        a minute
import json, math, urllib.request
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

# the same place and scale as in geo.mjs, and the sheet of the centre: west, north, east, south in metres
LAT0, LON0, (W, N, E, S) = 37.9755, 23.7348, (-4500, -6750, 5250, 3250)
phi = math.radians(LAT0)
M_LAT = 111132.92 - 559.82 * math.cos(2 * phi) + 1.175 * math.cos(4 * phi)
M_LON = 111412.84 * math.cos(phi) - 93.5 * math.cos(3 * phi)
DEEP, STEP = 400, 1000
STREETS = {'motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'unclassified', 'residential', 'living_street', 'motorway_link', 'trunk_link', 'primary_link', 'secondary_link', 'tertiary_link'}

tiles = [(x, N - 50, min(x + STEP, E + 50), N + DEEP) for x in range(W - 50, E, STEP)] + [t for z in range(N + DEEP, S, STEP) for t in ((W - 50, z, W + DEEP, z + STEP), (E - DEEP, z, E + 50, z + STEP))]

def tile(t):
    x0, z0, x1, z1 = t
    box = f'{LON0 + x0 / M_LON:.6f},{LAT0 - z1 / M_LAT:.6f},{LON0 + x1 / M_LON:.6f},{LAT0 - z0 / M_LAT:.6f}'
    root = ET.fromstring(urllib.request.urlopen(f'https://api.openstreetmap.org/api/0.6/map?bbox={box}', timeout=60).read())
    at = {n.get('id'): (round((float(n.get('lon')) - LON0) * M_LON, 1), round((LAT0 - float(n.get('lat'))) * M_LAT, 1)) for n in root.iter('node')}
    found = {}
    for w in root.iter('way'):
        tag = {q.get('k'): q.get('v') for q in w.iter('tag')}
        kind = 'street' if tag.get('highway') in STREETS and tag.get('area') != 'yes' and tag.get('tunnel', 'no') == 'no' else 'row' if tag.get('natural') == 'tree_row' else 'lot' if tag.get('amenity') == 'parking' and 'building' not in tag else None
        if kind: found[w.get('id')] = [kind, tag.get('highway'), int(tag['lanes']) if tag.get('lanes', '').isdigit() else 0, int(tag.get('oneway') == 'yes'), [v for n in w.iter('nd') if n.get('ref') in at for v in at[n.get('ref')]]]
    return found

found = {}
with ThreadPoolExecutor(2) as pool:
    for part in pool.map(tile, tiles): found |= part
out = Path(__file__).parent.parent / 'data/raw/edge.json'
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(json.dumps([found[k] for k in sorted(found, key=int)], separators=(',', ':')))
print(len(found), 'things in', len(tiles), 'tiles')
