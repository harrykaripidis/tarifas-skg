// The hidden teleport: its password, clicks on the map with pan, zoom and pixel ratio, and the street a place snaps to.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Nav } from './nav.js';
import { checkPassword, PASSWORD, pixelToWorld, screenToWorld, snapToRoad, worldToPixel, worldToScreen } from './teleport.js';

test('only the exact password opens the teleport', () => {
  assert.equal(PASSWORD, 'karipidisskg123');
  assert.equal(checkPassword('karipidisskg123'), true);
  for (const wrong of ['', 'karipidisskg', 'karipidisskg1234', 'KARIPIDISSKG123', 'Karipidisskg123', ' karipidisskg123', 'karipidisskg123 ', 'karipidisskg124', 'teleport', null, undefined, 123])
    assert.equal(checkPassword(wrong), false, `${JSON.stringify(wrong)} is not the password`);
});

test('a click on the map lands where the map drew it, with pan, zoom and the box of the canvas', () => {
  const view = { x: 120, z: -40, k: 0.5 }, box = { x: 10, y: 20, width: 800, height: 600 };
  assert.deepEqual(worldToScreen(view, box, view.x, view.z), { x: 410, y: 320 }); // the middle of the box
  assert.deepEqual(screenToWorld(view, box, 410, 320), { x: 120, z: -40 });
  const p = screenToWorld(view, box, 610, 470); // 200 px right and 150 px down: 400 m east and 300 m south at half a pixel to the metre
  assert.deepEqual(p, { x: 520, z: 260 });
  assert.deepEqual(worldToScreen(view, box, p.x, p.z), { x: 610, y: 470 });
  const zoom = { x: 0, z: 0, k: 2 }, q = screenToWorld(zoom, { x: 100, y: 50, width: 600, height: 400 }, 500, 190); // 100 px right and 60 px up from its middle
  assert.deepEqual(q, { x: 50, z: -30 });
  assert.deepEqual(worldToScreen(zoom, { x: 100, y: 50, width: 600, height: 400 }, 50, -30), { x: 500, y: 190 });
});

test('pixels of the canvas buffer at 2x say the same place as the pointer on the page', () => {
  const view = { x: 50, z: 80, k: 0.25 }, W = 800, H = 600, dpr = 2, box = { x: 0, y: 0, width: W, height: H };
  const px = 1000, py = 700; // buffer pixels: 500 and 350 in CSS, 100 px right and 50 px down from the middle
  assert.deepEqual(pixelToWorld(view, W, H, px, py, dpr), screenToWorld(view, box, px / dpr, py / dpr));
  assert.deepEqual(pixelToWorld(view, W, H, px, py, dpr), { x: 450, z: 280 });
  assert.deepEqual(worldToPixel(view, W, H, 450, 280, dpr), { x: px, y: py });
  assert.deepEqual(pixelToWorld(view, W, H, W / 2, H / 2), { x: 50, z: 80 }); // without a ratio CSS pixels are buffer pixels
});

/** A small town: a main street east, a side street south from its start, and a footpath north that no cab may use. */
function town() {
  const nav = new Nav().read({
    names: [['Κεντρική', 'Main'], ['Πλευρική', 'Side']],
    boundary: [],
    nodes: [[0, 0], [10000, 0], [0, 12000], [0, -5000]],
    edges: [
      [0, 1, 2, 0, 0, 70, 50, 1, 4, [0, 0, 10000, 0], 15, 0, 0],
      [0, 2, 4, 1, 0, 40, 30, 0, 1, [0, 0, 0, 12000], 15, 0, 0],
      [0, 3, 6, 1, 0, 20, 10, 0, 0, [0, 0, 0, -5000], 15, 0, 0],
    ],
  }, null);
  return nav; // shut starts empty and needs no calendar for these streets
}

test('a place snaps to the kerb of the nearest open street a cab can drive on', () => {
  const nav = town(), main = snapToRoad(nav, 500, 15);
  assert.equal(main.e, nav.edges[0]);
  assert.equal(main.street, 'Κεντρική');
  assert.ok(Math.hypot(main.x - 500, main.z - 15) < 30 && !nav.offRoad(main.x, main.z));
  assert.ok(Math.abs(Math.sin(main.h)) < 1e-6 && Math.cos(main.h) > 0, 'facing east along the main street');

  // Far from the main street, it takes the side street and faces south.
  const side = snapToRoad(nav, 25, 800);
  assert.equal(side.e, nav.edges[1]);
  assert.equal(side.street, 'Πλευρική');
  assert.ok(Math.hypot(side.x - 25, side.z - 800) < 30 && !nav.offRoad(side.x, side.z));
  assert.ok(Math.abs(Math.cos(side.h)) < 1e-6 && Math.sin(side.h) > 0, 'facing south along the side street');

  // A click on a side street lands on that street, even when a main street is under 300 m away.
  assert.equal(snapToRoad(nav, 25, 200).e, nav.edges[1]);

  // From open ground, a main street under 300 m away is chosen over a farther one, as the admin map stands a cab (stand in sent.js).
  assert.equal(snapToRoad(nav, 300, 250).e, nav.edges[0]);

  // A footpath is no street for a cab, and beyond reach there is nothing.
  assert.ok(snapToRoad(nav, 10, -480).e.cls < 6);
  assert.equal(snapToRoad(nav, 100000, 0), null);
});

test('a closed street is not picked while another one is open', () => {
  const nav = town(), main = nav.edges[0];
  nav.shut.edges = new Set([main]);
  nav.shut.today = [];
  const spot = snapToRoad(nav, 10, 15);
  assert.equal(spot.e, nav.edges[1]);
  assert.equal(spot.street, 'Πλευρική');
});
