// three.js works out in every picture where each thing in the street is, also the seven hundred that nobody sees: finer cars and trees that wait until somebody is near. That was four fifths of this work, and some 5 % of our own time on phones.
/** From now on only what is visible is asked where it is, and the rest once, or when it is shown again. */
export function onlySeen(scene) {
  const all = scene.updateMatrixWorld, placed = new WeakSet();
  scene.updateMatrixWorld = function (force) {
    if (force || this.matrixAutoUpdate || this.matrixWorldNeedsUpdate) return all.call(this, force); // the street itself has moved
    for (const o of this.children) if (o.visible) o.updateMatrixWorld();
    else if (!placed.has(o)) placed.add(o), o.updateMatrixWorld();
  };
}
