// The code of a worker comes over the browser's own connection, and waits for as long as that one is silent: on 27 Dec 2026 one to three minutes on one page in 130, with all other files
// here long before (files.js had taken another way), and more than a third of them never became a game. Here the page brings that code itself.
import { load } from '../files.js';

/** The files that make() starts a worker from: the first one, and those that it loads before anything else. As the bundler writes them into the address of the worker. */
export function listed(make) {
  const { Worker } = globalThis;
  let at;
  globalThis.Worker = class { constructor(url) { at = new URL(url, location.href); } }; // only hears where it is
  try {
    make();
  } finally {
    globalThis.Worker = Worker;
  }
  const [files] = JSON.parse(decodeURIComponent(at.hash.replace(/^#params=/, '')));
  return [at, ...files.map((f) => new URL(f, location.origin))];
}
/** What goes before the first file: whatever is at hand is not asked for again, and an address without a host still means ours, though the worker itself has none. */
const before = (has) => {
  const { importScripts, fetch, location } = self, full = (u) => new URL(u, location.origin).href;
  self.importScripts = (...all) => importScripts.apply(self, all.map((u) => has[full(u)] ?? full(u)));
  self.fetch = (what, how) => fetch.call(self, typeof what === 'string' ? full(what) : what, how);
};
/** A function that starts the same worker as make(), with nothing left to load. */
export async function carried(make) {
  const [at, ...files] = listed(make), bare = new URL(at);
  bare.hash = '';
  // the worker that says nothing has asked for the same: without `reload` we would wait for that answer
  const [first, ...rest] = await Promise.all([bare, ...files].map((f) => load(f, 'blob', undefined, { cache: 'reload' })));
  const has = Object.fromEntries(rest.map((b, i) => [files[i].href, URL.createObjectURL(b)]));
  const url = URL.createObjectURL(new Blob([`(${before})(${JSON.stringify(has)});\n`, first], { type: 'text/javascript' }));
  return () => new Worker(url + at.hash);
}
