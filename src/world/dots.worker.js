// dots.js, off the main thread.
import { atOnce } from '../breathe.js';
import { SUMS } from './dots.js';
import { free } from './free.js';

self.onmessage = ({ data: { id, kind, given } }) => {
  try {
    const out = atOnce(SUMS[kind](given));
    self.postMessage({ id, out }, kind === 'noises' ? [] : out.map((a) => a.buffer)); // the noises are wanted here as well, for all that follows
  } catch (e) {
    self.postMessage({ id, error: String(e?.message || e) });
  }
  free(...Object.values(given).filter(ArrayBuffer.isView));
};
