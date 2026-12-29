// A second server of a city says everything as the first one does.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CITIES } from '../src/cities/all.js';
import { NAMES } from '../src/cities/thessaloniki/stands-names.js';
import { mapOf } from '../src/cities/signs.js';
import { voices } from '../src/game/cast.js';
import type { Id } from './city';
import { named } from './ranks';
import { ELSEWHERE, aloud, streets } from './streets';

const more = (Object.keys(CITIES) as Id[]).filter((id) => mapOf(id) !== id);
test('the names of streets are read out as in the first one, with its recordings', async () => {
  assert.deepEqual(more, ['athens2', 'thessaloniki2']);
  for (const id of more) for (const tourist of [false, true]) for (const t of ['Δεξιά στην 25ης Μαρτίου', 'Right onto 28is Oktovriou']) assert.equal(aloud(t, tourist, id), aloud(t, tourist, mapOf(id)), id);
  const who = voices(ELSEWHERE.thessaloniki.lines[0])[0], first = await streets(who, 'thessaloniki');
  assert.ok(first.length > 0, who);
  assert.deepEqual(await streets(who, 'thessaloniki2'), first);
});
test('and so are the taxi ranks', () => {
  const [x, z, name] = NAMES[0];
  assert.deepEqual([named('thessaloniki2', `${x} ${z}`), named('thessaloniki', `${x} ${z}`)], [name, name]);
});
