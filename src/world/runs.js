// One shape in many parts, of which only those are drawn that are in the picture. As a mesh each, every one of them would cost what a mesh costs: three.js looks up its material, its lights and its place
// before it draws, and for some phones all of that together is most of a picture's time. Here that happens once, and then the card is told part by part.
import * as THREE from 'three';

const ball = new THREE.Sphere();
let counts = new Int32Array(64), starts = new Int32Array(64); // for whichever of them is being drawn: the browser reads them before it returns
export class Runs extends THREE.Mesh {
  static from = { x: 0, z: 0 }; // where the cab is
  /** parts: [first corner in the index, how many, x, y, z and radius of what holds it] for each, in the order they have in the index. And if it has the same with fewer triangles, a list of those: [first corner, how many, metres from the cab beyond which they will do], the coarsest last. reach(): metres from the cab up to which they are drawn, if not all of them are. */
  constructor(geometry, material, parts, reach = () => undefined) {
    super(geometry, material);
    const { array } = geometry.index;
    Object.assign(this, { parts, reach });
    this.bytes = array.BYTES_PER_ELEMENT; // the index itself may be the card's alone by the time it is drawn
    this.runs = this.held = [0, geometry.index.count];
    const all = (geometry.boundingSphere = new THREE.Sphere().makeEmpty());
    for (const [, , x, y, z, r] of parts) all.union(ball.set(ball.center.set(x, y, z), r));
  }
  /** three.js asks this before it draws, for the picture and then for each of its shadows. What is wanted for the picture waits meanwhile in `held`. */
  intersectsFrustum(sight) {
    const runs = [], reach = this.reach() ?? Infinity, { x: X, z: Z } = Runs.from;
    for (const part of this.parts) {
      const [, , x, y, z, r, rough] = part;
      ball.set(ball.center.set(x, y, z), r).applyMatrix4(this.matrixWorld);
      const far = Math.hypot(ball.center.x - X, ball.center.z - Z) - r;
      if (far > reach || !sight.intersectsSphere(ball)) continue;
      const k = runs.length, [from, n] = rough?.findLast(([, , beyond]) => far > beyond) ?? part;
      if (k && runs[k - 2] + runs[k - 1] === from) runs[k - 1] += n; // side by side: in one go
      else runs.push(from, n);
    }
    if (!runs.length) return false;
    this.held = this.runs;
    this.runs = runs;
    return true;
  }
  onBeforeRender() { this.geometry.setDrawRange(this.runs[0], this.runs[1]); }
  /** All is set for the first of them: the others need nothing else. In one call where the browser can: there may be hundreds of them in a picture, and each on its own costs the page and the browser as much as a thing of its own. */
  onAfterRender(renderer) {
    const { runs, bytes } = this, n = runs.length / 2 - 1;
    if (!n) return;
    const gl = renderer.getContext(), type = bytes === 4 ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT, many = renderer.extensions.get('WEBGL_multi_draw'), { render } = renderer.info;
    if (n > counts.length) (counts = new Int32Array(2 * n)), (starts = new Int32Array(2 * n));
    for (let k = 0; k < n; k++) {
      const from = runs[2 * k + 2] * bytes, of = runs[2 * k + 3];
      if (many) (starts[k] = from), (counts[k] = of);
      else gl.drawElements(gl.TRIANGLES, of, type, from);
      render.triangles += of / 3;
    }
    many?.multiDrawElementsWEBGL(gl.TRIANGLES, counts, 0, type, starts, 0, n);
  }
  onBeforeShadow() { this.onBeforeRender(); }
  onAfterShadow(renderer) {
    this.onAfterRender(renderer);
    this.runs = this.held;
  }
}
