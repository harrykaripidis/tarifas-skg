# One picture per house, out of the photos that `node tools/street-photos.mjs get` has downloaded: the squarest look at each front, straightened if it comes from a panorama, with the house, the day and the photo written under it.
#   pip install numpy pillow && python3 tools/street-fronts.py data/raw/streets
# They go into DIR/fronts, nine to a sheet. To be looked at, not to be used in the game.
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

DIR = Path(sys.argv[1]); OUT = DIR / 'fronts'; W, H = 760, 620

def flat(im, bearing, wide):
    """What a plain camera would see from the middle of a panorama, `bearing` degrees to the right of its centre."""
    p = np.asarray(im); h, w = p.shape[:2]; f = W / 2 / np.tan(np.radians(wide) / 2)
    x, y = np.meshgrid(np.arange(W) - W / 2, np.arange(H) - H * .62) # more of what is above the horizon: shutters are taller than the camera
    u = np.arctan2(x, f) + np.radians(bearing); v = np.arctan2(y, np.hypot(x, f))
    return Image.fromarray(p[np.clip((v / np.pi + .5) * h, 0, h - 1).astype(int), ((u / (2 * np.pi) + .5) * w).astype(int) % w])

best = {}
for p in json.loads((DIR / 'fronts.json').read_text()):
    for s in p['sees']:
        worth = s['square'] - abs(s['d'] - 9) / 40
        if s['house'] not in best or worth > best[s['house']][0]: best[s['house']] = worth, p, s
OUT.mkdir(exist_ok=True)
for old in OUT.glob('*.jpg'): old.unlink()
tiles = []
for house, (_, p, s) in sorted(best.items(), key=lambda t: (t[1][1]['x'], t[0])):
    im = Image.open(DIR / (p['id'].replace(':', '-') + '.jpg')).convert('RGB'); mid = (s['from'] + s['to']) / 2; part = s['to'] - s['from']
    if p.get('round'): im = flat(im, (mid - .5) * 360, min(100, max(50, part * 360 + 14)))
    else: im = im.crop((int(max(0, s['from'] - .04) * im.width), 0, int(min(1, s['to'] + .04) * im.width), im.height)); im.thumbnail((W, H))
    tile = Image.new('RGB', (W, H + 24)); tile.paste(im, (0, 0)); ImageDraw.Draw(tile).text((6, H + 5), f"{house}   {p['on']}   {p['id']}   {s['d']:.0f} m", fill='white', font_size=15); tiles.append(tile)
for k in range(0, len(tiles), 9):
    sheet = Image.new('RGB', (W * 3, (H + 24) * 3))
    for i, t in enumerate(tiles[k:k + 9]): sheet.paste(t, (i % 3 * W, i // 3 * (H + 24)))
    sheet.save(OUT / f'{k // 9:02}.jpg', quality=85)
print(len(tiles), 'houses,', (len(tiles) + 8) // 9, 'sheets in', OUT)
