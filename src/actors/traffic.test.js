// The page's cars are the city's Flow with fields of its own on top. A field with the name of one of its methods hides it, and nobody could start the game: «this.early is not a function».
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { Flow } from '../game/flow.js';

test('no field of the cars on the page has the name of something that all of them can do', () => {
  const text = readFileSync(new URL('traffic.js', import.meta.url), 'utf8'), can = new Set(Object.getOwnPropertyNames(Flow.prototype));
  const fields = [...text.matchAll(/\bthis\.(\w+) (?:=|\+=|-=)(?!=)/g)].map((m) => m[1]);
  assert.ok(fields.length > 5 && can.size > 50);
  assert.deepEqual([...new Set(fields)].filter((f) => can.has(f)), []);
});
