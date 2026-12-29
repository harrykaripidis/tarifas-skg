// Where passengers want to go comes from the map of their own city (tools/asked.ts). A city that had no names there once got the hotels and addresses of Athens, and they were nearly recorded.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { asksPlace } from '../game/asks.js';
import { CITIES } from './all.js';

const root = fileURLToPath(new URL('../..', import.meta.url)), PRINT = "import('./tools/asked.ts').then(async (m) => console.log(JSON.stringify((await m.asked()).map((l) => l.el))))";
for (const [id, { files }] of Object.entries(CITIES)) if (files) test(`${id}: passengers ask for its own streets and places, or for none`, { skip: !existsSync(`${root}/public/${files}map/graph.json`) && 'its map is not here yet' }, () => {
  const run = spawnSync(process.execPath, ['--import', 'tsx', '--input-type=module', '-e', PRINT], { cwd: root, env: { ...process.env, CITY_ID: id, NODE_TEST_CONTEXT: '' }, encoding: 'utf8', maxBuffer: 1 << 26 });
  if (run.status) return assert.match(run.stderr, new RegExp(`asked\\.ts knows no names of ${id}`));
  const read = (f) => JSON.parse(readFileSync(`${root}/public/${files}map/${f}.json`, 'utf8')), names = read('graph').names, streets = new Set(names.map((n) => n[0])), places = read('places');
  const doors = new Set(places.addresses.map(([street, no]) => `${names[street][0]} ${no}`)), sights = new Set(places.landmarks.map((l) => l[0])), lines = JSON.parse(run.stdout);
  const ours = (line) => {
    const door = line.match(/^(?:Πάμε )?(.+ \d+)(?:, παρακαλώ)?[.;]$/), place = line.match(/^(.+), παρακαλώ\. Είναι (.+)\.$/);
    if (door) return doors.has(door[1]);
    return !!place && sights.has(place[1]) && [...streets].some((s) => place[2] === asksPlace('', s).match(/Είναι (.+)\.$/)[1]);
  };
  assert.ok(lines.length > 100);
  assert.deepEqual(lines.filter((l) => !ours(l)), []);
});
