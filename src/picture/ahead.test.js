// Pictures that the card has not finished: that they are counted, each with the time since it was begun, and that none is kept once the trial is over.
import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { Ahead } from './ahead.js';

let now = 0;
/** A card that finishes one picture after the other, each in so many ms. */
const card = (takes) => ({ gone: 0, free: 0, SYNC_GPU_COMMANDS_COMPLETE: 1, SYNC_STATUS: 2, UNSIGNALED: 3, flush() {}, fenceSync() { return (this.free = Math.max(this.free, now) + takes); }, deleteSync() { this.gone++; }, getSyncParameter: (at) => (now < at ? 3 : 4) });

test('those that the card has not finished are under way, and each says how late it was', () => {
  const gl = card(50), ahead = new Ahead(gl);
  assert.equal(ahead.count((now = 0)), 0);
  now = 25, ahead.sent(0), now = 58, ahead.sent(33);
  assert.equal(ahead.count(now), 2);
  assert.deepEqual([ahead.count((now = 80)), ahead.late], [1, 80]);
  assert.deepEqual([ahead.count((now = 130)), ahead.late, gl.gone], [0, 97, 2]);
});
test('nothing is kept once it is over, also with a card that never finishes', () => {
  const gl = card(1e9), ahead = new Ahead(gl);
  ahead.sent(0), ahead.sent(33), ahead.stop();
  assert.deepEqual([ahead.count(now), gl.gone], [0, 2]);
});
test('a card that the page has just lost gives nothing to wait for', () => {
  const ahead = new Ahead({ ...card(50), fenceSync: () => null });
  ahead.sent(0);
  assert.equal(ahead.count(now), 0);
});
