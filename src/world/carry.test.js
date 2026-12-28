import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';

const OWN = 'https://taxi.gr';
globalThis.location = { search: '', origin: OWN, href: OWN + '/thessaloniki' };
const { carried, listed } = await import('./carry.js');

const code = {
  '/_next/static/chunks/worker.js': `importScripts('/_next/static/chunks/b.js', '${OWN}/_next/static/chunks/a.js'); done.push(location.hash); importScripts('/_next/static/chunks/later.js'); fetch('/map/c/1_2.bin', 'how');`,
  '/_next/static/chunks/a.js': 'done.push("a")', '/_next/static/chunks/b.js': 'done.push("b")',
};
const files = ['/_next/static/chunks/a.js', '/_next/static/chunks/b.js'], hash = '#params=' + encodeURIComponent(JSON.stringify([files, '', '/_next/']));
const make = () => new Worker(new URL('/_next/static/chunks/worker.js' + hash, OWN));

test('the code of a worker is brought by the page, and it has nothing left to load', async () => {
  const started = [], asked = [], Real = (globalThis.Worker = class { constructor(url) { started.push(url); } });
  globalThis.fetch = async (url, { cache }) => (asked.push([url, cache]), new Response(code[new URL(url).pathname], { headers: { 'content-type': 'text/javascript' } }));
  const start = await carried(make);
  assert.deepEqual([started.length, globalThis.Worker], [0, Real], 'to hear where the code lies none is started');
  assert.deepEqual(asked, [`${OWN}/_next/static/chunks/worker.js`, ...files.map((f) => OWN + f)].map((u) => [u, 'reload']));
  start(), start();
  assert.equal(started.length, 2);
  assert.ok(started[0].startsWith('blob:') && started[0].endsWith(hash));

  // the same in a worker: what was brought is run from here, in the order of the first file, and the rest is asked for at our own address
  const text = {}, done = [], out = [];
  for (const m of (await read(started[0])).matchAll(/"(https:[^"]+)":"(blob:[^"]+)"/g)) text[m[2]] = await read(m[2]);
  const self = { location: { origin: OWN, hash }, done, importScripts: (...all) => all.forEach((u) => (u in text ? vm.runInContext(text[u], box) : out.push(u))), fetch: (...how) => out.push(how) }, box = vm.createContext(Object.assign(self, { self, URL }));
  self.self = box;
  vm.runInContext(await read(started[0]), box);
  assert.deepEqual([done, out], [['b', 'a', hash], [`${OWN}/_next/static/chunks/later.js`, [`${OWN}/map/c/1_2.bin`, 'how']]]);
});

test('an address that is not written like that is no worker of ours', () => {
  globalThis.Worker = class {};
  assert.throws(() => listed(() => new Worker(new URL('/worker.js', OWN))));
  assert.throws(() => listed(() => { throw new Error('none here'); }), /none here/);
});

async function read(url) {
  const { resolveObjectURL } = await import('node:buffer');
  return (await resolveObjectURL(url.split('#')[0])).text();
}
