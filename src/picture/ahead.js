// How many pictures are under way: our own code is through with them, and the graphics card is not. Chrome takes one after the other from us however far behind the card is, so on 27 Dec 2026 slow Androids had two to four of them waiting, and the street
// answered to the wheel only after 90 to 170 ms. On iPhones it was 10 to 40. With two under way at the most it was 93 ms and not 159 on 79 machines, but a picture took 47 ms and not 43: the card had to wait for us. So Androids try it with three: picture/costs.js.
export const MOST = 3;
/** ms after the last picture from which on the next one begins all the same, should the card never tell. */
export const ENOUGH = 200;

export class Ahead {
  /** gl: the card. */
  constructor(gl) {
    Object.assign(this, { gl, open: [], late: 0 });
  }
  /** Our own code is through with a picture that it began then. */
  sent(began) {
    const { gl } = this, sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    if (!sync) return; // the page has just lost the card
    this.open.push([sync, began]);
    gl.flush();
  }
  /** Those under way now. Each that the card has finished says how long that was after it was begun: late, in ms. */
  count(now) {
    const { gl, open } = this;
    while (open.length && gl.getSyncParameter(open[0][0], gl.SYNC_STATUS) !== gl.UNSIGNALED) {
      const [sync, began] = open.shift();
      gl.deleteSync(sync);
      this.late = now - began;
    }
    return open.length;
  }
  stop() {
    for (const [sync] of this.open.splice(0)) this.gl.deleteSync(sync);
  }
}
