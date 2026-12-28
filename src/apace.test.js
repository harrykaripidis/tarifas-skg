import assert from 'node:assert/strict';
import test from 'node:test';
import { apace } from './apace.js';

/** A worker as the bundler leaves it: whatever is run takes its name from the end of the list. */
function hired(files) {
  const log = [], worker = { location: { origin: 'http://a' }, TURBOPACK_NEXT_CHUNK_URLS: ['first.js'], ran: log };
  worker.importScripts = function (...urls) {
    assert.equal(this, worker);
    for (const url of urls) log.push([url.startsWith('blob:') ? 'here' : url, worker.TURBOPACK_NEXT_CHUNK_URLS.pop()]);
  };
  const asked = new Map();
  apace(worker, (url, as) => new Promise((ok, no) => (assert.equal(as, 'blob'), asked.set(url.href, { come: () => ok(new Blob([files])), fail: no }))));
  /** What import() does there. */
  const wants = (url) => (worker.TURBOPACK_NEXT_CHUNK_URLS.push(url), worker.importScripts(url));
  return { worker, log, asked, wants };
}
const soon = () => new Promise((ok) => setTimeout(ok));

test('a worker does not stand still while a file comes, and each file runs under its own name, whichever comes first', async () => {
  const { worker, log, asked, wants } = hired('1');
  wants('/_next/a.js'), wants('/_next/b.js'), wants('/_next/c.js');
  assert.deepEqual(log, []);
  assert.deepEqual([...asked.keys()], ['http://a/_next/a.js', 'http://a/_next/b.js', 'http://a/_next/c.js'], 'all at the same time');
  asked.get('http://a/_next/b.js').come(), await soon();
  asked.get('http://a/_next/c.js').fail(new Error('silent for 8 s')), await soon();
  asked.get('http://a/_next/a.js').come(), await soon();
  assert.deepEqual(log, [['here', '/_next/b.js'], ['here', '/_next/a.js']]);
  assert.deepEqual(worker.TURBOPACK_NEXT_CHUNK_URLS, ['first.js']);
});

test('what is not the bundler\'s runs as ever', () => {
  const { worker, log, asked } = hired('1');
  worker.importScripts('one.js', 'two.js');
  assert.equal(log.length, 2);
  assert.equal(asked.size, 0);
  const plain = { importScripts() {} }, was = plain.importScripts;
  apace(plain), apace({});
  assert.equal(plain.importScripts, was);
});
