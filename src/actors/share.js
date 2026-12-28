import * as THREE from 'three';

/** The same shape for one more mesh, with nothing in memory twice: only what is told about its instances is its own. */
export function share(g, to = new THREE.BufferGeometry()) {
  to.setIndex(g.index);
  for (const k in g.attributes) to.setAttribute(k, g.attributes[k]);
  (to.boundingBox = g.boundingBox), (to.boundingSphere = g.boundingSphere);
  return to;
}
