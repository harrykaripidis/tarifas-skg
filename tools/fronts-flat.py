"""The fronts of a house, straightened out of panoramas that `street-photos.mjs get` has fetched: metres along the wall and up from the foot of the camera, so that shops, pillars and
balconies can be measured for src/cities/<id>/portraits/.

    python3 tools/fronts-flat.py <folder of the photos> <out.jpg> <left x,z> <right x,z> <photo id>[@dx,dz] ... [--high 8] [--ppm 60]

Left and right are the ends of the wall as one sees them from the street, in metres of the game. The place that comes with a photo may be metres off: when two photos disagree about
where a wall ends (the red lines), @dx,dz moves one of them. What stands before the wall, a balcony or a canopy, looks larger and higher than it is, by the camera's distance / (that distance - how far it comes out).
An ordinary photo does as well, but its camera is seldom level and never known so well: @dx,dz,turned,tilt,height also turns it by degrees to the right and up, and says how high it was (2.2, on a car's roof; 1.4 behind a windscreen).
"""
import argparse, json, math
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

CAMERA, PAD = 2.2, 2  # how high the cameras on the cars' roofs were, and how much to show on either side


def flat(photo, image, left, right, high, ppm, move=(0, 0), turned=0, tilt=0, camera=CAMERA):
    im = np.asarray(image.convert('RGB'))
    h, w = im.shape[:2]
    x, z, way = photo['x'] + move[0], photo['z'] + move[1], math.radians(photo['way'] + turned)
    long = math.dist(left, right)
    r = ((right[0] - left[0]) / long, (right[1] - left[1]) / long)
    u, v = np.meshgrid(np.arange(-PAD * ppm, (long + PAD) * ppm) / ppm, np.arange(high * ppm, -0.5 * ppm, -1) / ppm)
    X, Z = left[0] + r[0] * u - x, left[1] + r[1] * u - z
    if photo.get('round'):
        turn, up = np.arctan2(X, -Z) - way, np.arctan2(v - camera, np.hypot(X, Z))
        out = Image.fromarray(im[np.clip((0.5 - up / math.pi) * h, 0, h - 1).astype(int), ((turn / (2 * math.pi) + 0.5) % 1 * w).astype(int) % w])
    else:
        ahead, side, over, t = X * math.sin(way) - Z * math.cos(way), X * math.cos(way) + Z * math.sin(way), v - camera, math.radians(tilt)
        ahead, over = ahead * math.cos(t) + over * math.sin(t), over * math.cos(t) - ahead * math.sin(t)
        far, focal = np.maximum(ahead, 0.1), w / 2 / math.tan(math.radians(photo['wide']) / 2)
        px, py = (w / 2 + focal * side / far).astype(int), (h / 2 - focal * over / far).astype(int)
        seen = (ahead > 0.1) & (px >= 0) & (px < w) & (py >= 0) & (py < h)
        out = Image.fromarray(np.where(seen[..., None], im[np.clip(py, 0, h - 1), np.clip(px, 0, w - 1)], 0).astype(np.uint8))
    for m in (0, long):
        ImageDraw.Draw(out).line([((m + PAD) * ppm, 0), ((m + PAD) * ppm, out.size[1])], fill='red', width=2)
    return out


if __name__ == '__main__':
    a = argparse.ArgumentParser()
    a.add_argument('folder', type=Path), a.add_argument('out'), a.add_argument('left'), a.add_argument('right'), a.add_argument('photos', nargs='+')
    a.add_argument('--high', type=float, default=8), a.add_argument('--ppm', type=int, default=60)
    o = a.parse_args()
    known = {p['id'].split(':')[1]: p for p in json.loads((o.folder / 'fronts.json').read_text())}
    two = lambda s: tuple(float(n) for n in s.split(','))
    rows = []
    for name in o.photos:
        key, _, move = name.split(':')[-1].partition('@')
        photo = known[key]
        dx, dz, *more = two(move) if move else (0, 0)
        rows.append(flat(photo, Image.open(o.folder / f'mapillary-{key}.jpg'), two(o.left), two(o.right), o.high, o.ppm, (dx, dz), *more))
    sheet = Image.new('RGB', (max(i.size[0] for i in rows), sum(i.size[1] + 6 for i in rows)))
    y = 0
    for i in rows:
        sheet.paste(i, (0, y))
        y += i.size[1] + 6
    sheet.save(o.out, quality=90)
