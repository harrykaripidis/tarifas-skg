// The hidden teleport: its password, where a click on the map lands, and the nearest street to a place.
/** The password that opens the teleport. It is not shown anywhere on the page, nor written in the log. */
export const PASSWORD = 'karipidisskg123';

/** Whether this is the password, exactly: no other letters or case, and nothing around it. */
export const checkPassword = (text) => text === PASSWORD;

/** Where a click on the map is in the world. view: { x, z, k } its middle and pixels to a metre. box: its getBoundingClientRect, in CSS pixels. */
export function screenToWorld(view, box, clientX, clientY) {
  return {
    x: view.x + (clientX - box.x - box.width / 2) / view.k,
    z: view.z + (clientY - box.y - box.height / 2) / view.k,
  };
}

/** Where a place of the world is on the screen, in the clientX and clientY of a pointer. */
export function worldToScreen(view, box, x, z) {
  return {
    x: (x - view.x) * view.k + box.x + box.width / 2,
    y: (z - view.z) * view.k + box.y + box.height / 2,
  };
}

/** The same as screenToWorld for pixels of the canvas buffer, which is dpr times the canvas size in CSS pixels. width and height are in CSS pixels; px and py in the buffer. */
export function pixelToWorld(view, width, height, px, py, dpr = 1) {
  return {
    x: view.x + (px / dpr - width / 2) / view.k,
    z: view.z + (py / dpr - height / 2) / view.k,
  };
}

/** And from the world to a pixel of the canvas buffer, with the pixel ratio of the screen. */
export function worldToPixel(view, width, height, x, z, dpr = 1) {
  return {
    x: ((x - view.x) * view.k + width / 2) * dpr,
    y: ((z - view.z) * view.k + height / 2) * dpr,
  };
}

/** A place on a street in the lane by the kerb, facing the way the street goes there. */
function beside(nav, { e, s }) {
  const [px, pz, dx, dz] = nav.at(e, s, 1), off = e.fwd?.at(-1) ?? 0;
  return { x: px - dz * off, z: pz + dx * off, h: Math.atan2(dz, dx), street: nav.names[e.name]?.[0] || '', e, s };
}

/** Where a cab would stand if somebody pointed at this place of the map: a street close to the pointed place first, so a click on a village street lands on that street; from open ground, the nearest main street that is open for the next while (as the admin map does, stand in game/sent.js), and failing that the nearest open street a cab can drive on. Null when there is no street in reach. */
export function snapToRoad(nav, x, z) {
  const open = (e) => e.cls < 6 && !nav.shut.off(e, 90);
  const on =
    nav.nearest(x, z, 120, open) ||
    nav.nearest(x, z, 300, (e) => e.main && !nav.shut.off(e, 90)) ||
    [300, 900, 2500, 6000].map((R) => nav.nearest(x, z, R, open)).find(Boolean);
  return on ? beside(nav, on) : null;
}
