// What a shader has to know about each car or walker (where, which colour, which lights, which step) is kept in three to six lists, and all of them change with every picture.
// On a phone they go to the graphics card as one: each list that is sent takes a while there, and there were forty of them in every picture.
import * as THREE from 'three';
import { share } from './share.js';

const IDLE = 600; // so many pictures without one of them, 10 to 30 seconds, and what the card holds for them goes. There are hundreds of kinds and sizes of cars, and after ten minutes one has met them all
const TURNS = 3; // a card may still be drawing the last picture or the one before it. Whoever writes into a list that it needs has to wait, or the driver copies all of it
/** lists: by the name that the shader has for each. One writes into them as ever, and says with what this returns that their first n rows have changed; with 0 in every picture in which there are none, and with -1 when nobody needs the card's copies any more. one: whether they go as one list. */
export function together(mesh, lists, one) {
  if (!one) return (n) => {
    if (!(n > 0)) return;
    for (const a of Object.values(lists)) a.clearUpdateRanges(), a.addUpdateRange(0, n * a.itemSize), (a.needsUpdate = true);
  };
  const plain = mesh.geometry, names = Object.keys(lists), wide = names.reduce((n, k) => n + lists[k].itemSize, 0), most = mesh.instanceMatrix.count;
  let turns = null, turn = 0, room = 0, idle = 0;
  const drop = () => {
    // only what is its own: with a geometry three.js throws away all that it wears, and the shape is worn by the other two and by others
    for (const { g, own } of turns ?? []) {
      for (const k in g.attributes) if (!own[k]) delete g.attributes[k];
      g.setIndex(null).dispose();
    }
    (turns = null), (room = idle = 0);
  };
  const make = (n) => {
    drop();
    // The lists have room for as many as may ever come, and that is a hundred of each kind: here is only what has been needed so far, or four of each would fill the memory of a phone.
    // All three out of one array: it is sent before anything else is written into it, as the mesh wears the same one until then
    room = Math.min(most, Math.max(8, n * 2));
    const all = new Float32Array(room * wide);
    turns = Array.from({ length: TURNS }, () => {
      const data = new THREE.InstancedInterleavedBuffer(all, wide).setUsage(THREE.DynamicDrawUsage), own = {};
      let at = 0;
      for (const k of names) (own[k] = new THREE.InterleavedBufferAttribute(data, lists[k].itemSize, at)), (at += lists[k].itemSize);
      return { g: new THREE.BufferGeometry(), data, own, of: null };
    });
  };
  const next = (n) => {
    if (n > room) make(n);
    const t = turns[(turn = (turn + 1) % TURNS)];
    // a car may have got a finer shape since (models.js)
    if (t.of !== plain.attributes.position) Object.assign(share(plain, t.g).attributes, t.own), (t.of = plain.attributes.position);
    mesh.geometry = t.g;
    return t.data;
  };
  return (n) => {
    if (n < 0) return drop(), void (mesh.geometry = plain);
    if (!n) return void (turns && ++idle > IDLE && drop());
    idle = 0;
    const data = next(n), to = data.array;
    let at = 0;
    if (names.length === 1) to.set(lists[names[0]].array.subarray(0, n * wide));
    else for (const k of names) {
      const { array, itemSize: size } = lists[k];
      for (let i = 0, a = 0, b = at; i < n; i++, b += wide - size) for (let j = 0; j < size; j++) to[b++] = array[a++];
      at += size;
    }
    data.clearUpdateRanges();
    data.addUpdateRange(0, n * wide);
    data.needsUpdate = true;
  };
}
