// Who works out the dots of the painted pictures (dots.js): a worker, or the page where there is none or it says nothing.
import { inSteps } from '../breathe.js';
import { SUMS } from './dots.js';

const SILENCE = 10e3; // ms without a word from it, and the page does the rest by itself
let worker, last = 0, heard = 0, off = false, here;
const asked = new Map();

function quit(why) {
  if (off) return;
  off = true;
  console.warn('[dots]', why);
  worker?.terminate(), (worker = null);
  for (const f of asked.values()) f(null);
  asked.clear();
}
function watch() {
  const due = performance.now() + 1000;
  setTimeout(() => {
    const now = performance.now();
    if (now - due > 1000) heard = now; // the page was busy or asleep, and what has come meanwhile has not been looked at
    if (off || !asked.size) return void (watch.on = false);
    if (now - heard > SILENCE) return quit('silent');
    watch();
  }, 1000);
}
function ask(kind, given) {
  if (off || !globalThis.Worker || !globalThis.window) return null;
  return new Promise((ok) => {
    const id = ++last;
    try {
      if (!worker) {
        worker = new Worker(new URL('./dots.worker.js', import.meta.url), { type: 'module' });
        worker.onerror = (e) => quit(e.message || 'did not start');
        worker.onmessage = ({ data }) => {
          heard = performance.now();
          if (data.error) return quit(data.error);
          const f = asked.get(data.id);
          asked.delete(data.id), f?.(data.out);
        };
      }
      if (!asked.size) heard = performance.now();
      asked.set(id, ok);
      const all = given();
      worker.postMessage({ id, kind, given: all }, Object.values(all).filter(ArrayBuffer.isView).map((a) => a.buffer));
      if (!watch.on) (watch.on = true), watch();
    } catch (e) {
      quit(e.message);
      ok(null);
    }
  });
}
/** given(): what it needs. It is asked for again if the worker fails, because what a worker gets is gone here. */
export async function sums(kind, given = () => ({})) {
  const out = await ask(kind, given);
  if (out) return out;
  const noises = await (here ??= inSteps(SUMS.noises())); // all the others need them, and those that the worker had are not here
  return kind === 'noises' ? noises : inSteps(SUMS[kind](given()));
}
/** Nobody needs it any more: it goes, with the noises that it has kept. */
export function summed() {
  if (!off) (off = true), worker?.terminate(), (worker = null);
}
