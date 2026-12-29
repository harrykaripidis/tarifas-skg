import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setImmediate as soon } from 'node:timers/promises';
import { STREAMS, says, tell, watch } from './streams.js';
import { Towns } from './towns.js';

Object.assign(process.env, { TWITCH_CLIENT_ID: '', TWITCH_CLIENT_SECRET: '' });
const { streamed } = await import('../../app/live/twitch.ts');
const MIN = 60e3, asked = [];
let live = [], tokens = 0, good = '', down = false;
globalThis.fetch = async (url, { headers }) => {
  asked.push(url);
  if (down) throw new Error('nobody there');
  if (url.startsWith('https://id.twitch.tv/')) return Response.json({ access_token: (good = `t${++tokens}`) });
  return headers.authorization === `Bearer ${good}` ? Response.json({ data: live }) : new Response('{}', { status: 401 });
};
/** What the visitors after the next one are told. */
const then = async (at) => (streamed(at), await soon(), await soon(), await soon(), streamed(at));

test('Twitch is asked once in two minutes for everybody, and only with a key', async (t) => {
  t.mock.method(console, 'warn', () => {});
  assert.equal(await then(0), 0);
  assert.equal(asked.length, 0, 'without a key nobody is asked');
  Object.assign(process.env, { TWITCH_CLIENT_ID: 'id', TWITCH_CLIENT_SECRET: 'secret' });
  assert.equal(await then(0), 0, 'nobody streams');
  live = [{ type: 'live' }];
  for (let i = 0; i < 50; i++) assert.equal(await then(MIN), 0);
  assert.equal(asked.length, 2, 'a token and one question');
  assert.equal(await then(3 * MIN), 1);
  good = 'another'; // the token is over
  assert.equal(await then(6 * MIN), 1);
  assert.equal(tokens, 2);
  down = true;
  assert.equal(await then(9 * MIN), 0, 'no answer, no link');
  down = false, live = Array(3).fill({ type: 'live' });
  assert.equal(await then(12 * MIN), 3);
  live = [];
  assert.equal(await then(15 * MIN), 0, 'the last one has stopped');
});
test('the link opens beside the game and is hidden at first', () => {
  assert.match(watch(), new RegExp(`href="${STREAMS}" target="_blank" rel="noopener" hidden`));
});
test('from three on it says how many, and it goes when the last one stops', () => {
  assert.deepEqual([1, 2, 3, 12].map((n) => says(n)), ['Live τώρα στο Twitch', 'Live τώρα στο Twitch', '3 live τώρα στο Twitch', '12 live τώρα στο Twitch']);
  assert.deepEqual([2, 3].map((n) => says(n, true)), ['Twitch live', 'Twitch: 3 live']);
  const b = { textContent: '' }, a = { hidden: true, querySelector: () => b };
  tell(a, 3), assert.deepEqual([a.hidden, b.textContent], [false, '3 live τώρα στο Twitch']);
  tell(a, 0), assert.equal(a.hidden, true);
});
test('in the queue it comes and goes with the answer about the other cities', async () => {
  const said = [], towns = new Towns(() => true, () => {}, () => false, (n) => said.push(n));
  for (const answer of [{ athens: 0, streams: 4 }, { athens: 0, streams: 0 }, { athens: 0 }]) globalThis.fetch = async () => Response.json(answer), await towns.look();
  globalThis.fetch = async () => { throw new Error('offline'); };
  await towns.look();
  assert.deepEqual(said, [4, 0, 0], 'and stays as it was when we do not answer');
});
