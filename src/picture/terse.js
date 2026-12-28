// three.js tells the card some things again and again within one picture: a phone hears 1,850 commands for 190 drawing calls, and each costs time on both sides of the browser.
// Every material sends lists of numbers (where the shadows lie) though its shader has just got the same ones from another. And the pictures that nearly all of them look at
// (light of the sky, noise, lamps) sit at another place in each shader, so that they are plugged in anew. Neither changes a dot of what one sees.
const PICTURES = new Set([0x8b5e, 0x8b5f, 0x8b60, 0x8b62, 0x8dc1, 0x8dc4, 0x8dc5, 0x8dca, 0x8dcb, 0x8dcc, 0x8dcf, 0x8dd2, 0x8dd3, 0x8dd4, 0x8dd7]); // the kinds of sampler in WebGL 2
const SHADOWS = new Set([0x8b62, 0x8dc4, 0x8dc5]);
const FIRST = ['envMap', 'dfgLUT', 'tLamp', 'tA', 'tNoise', 'tGrain']; // most shaders have them: at the same place in all, behind those of the shadows

/** Of one shader: `seq` as three.js made it, and what it does with it. frame(): another number for each time a scene is drawn. */
export function arrange(seq, frame) {
  const rank = (u) => (!PICTURES.has(u.type) ? 0 : SHADOWS.has(u.type) ? 1 : FIRST.includes(u.id) ? 2 + FIRST.indexOf(u.id) : 99);
  seq.sort((a, b) => rank(a) - rank(b));
  for (const u of seq) {
    if (!u.size || PICTURES.has(u.type)) continue; // only lists: single numbers are compared by three.js itself
    const set = u.setValue;
    let was, at;
    u.setValue = function (gl, v, textures) {
      if (v === was && at === frame()) return;
      was = v, at = frame();
      set.call(this, gl, v, textures);
    };
  }
}

/** All that throws a shadow wears one material of three.js, whether it is one thing or a crowd, whole or with holes. But the shader is another one, and whenever two kinds follow each other three.js works out from
    all of its settings which: twelve times a picture, as long as all the shadows took to draw. So each kind gets a material of its own. */
export function sorts() {
  const own = new WeakMap();
  return (m, o) => {
    const kind = (o.isBatchedMesh ? (o._colorsTexture ? 4 : 3) : o.isInstancedMesh ? (o.instanceColor ? 2 : 1) : 0) * 2 + (m.alphaTest > 0);
    let all = own.get(m);
    if (!all) own.set(m, (all = []));
    const mine = (all[kind] ??= m.clone());
    for (const k of EACH) mine[k] = m[k]; // what three.js has just taken over from the thing itself
    return mine;
  };
}
const EACH = ['side', 'wireframe', 'map', 'alphaMap', 'alphaTest'];

/** From now on, for every shader that is made. Nothing is asked of one before three.js does so itself: the page would wait until it is finished. */
export function terse(renderer) {
  const { info: { programs, render }, renderBufferDirect } = renderer, sort = sorts(), { push } = programs;
  // no scene: it is drawn for a shadow
  renderer.renderBufferDirect = function (camera, scene, geometry, material, object, group) {
    return renderBufferDirect.call(this, camera, scene, geometry, scene === null && !object.customDepthMaterial ? sort(material, object) : material, object, group);
  };
  programs.push = function (...all) {
    for (const p of all) {
      const get = p.getUniforms;
      p.getUniforms = function () {
        const u = get.call(this);
        p.getUniforms = get;
        arrange(u.seq, () => render.frame);
        return u;
      };
    }
    return push.apply(this, all);
  };
}
