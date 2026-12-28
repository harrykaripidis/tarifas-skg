import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ShaderChunk } from 'three';
import { dullBeam, lessLight, PANES, wall } from './brief.js';

const count = (text, what) => (text.match(what) || []).length;
/** three.js opens a bracket in one branch of an #if and closes it in another: was says how many are open there. */
const whole = (text, was = '') => {
  assert.equal(count(text, /#if/g), count(text, /#endif/g));
  assert.equal(count(text, /{/g) - count(text, /}/g), count(was, /{/g) - count(was, /}/g));
};

test('the light of three.js is found and made shorter', () => {
  const text = lessLight(ShaderChunk.lights_physical_pars_fragment);
  assert.equal(count(ShaderChunk.lights_physical_pars_fragment, /sqrt\( a2/g) - count(text, /sqrt\( a2/g), 2, 'without its two roots');
  whole(text, ShaderChunk.lights_physical_pars_fragment);
  assert.throws(() => lessLight('void main() {}'), /three\.js/);
});

test('only what has a short text is dull in our own headlights', () => {
  const text = dullBeam(ShaderChunk.lights_fragment_begin), from = text.indexOf('#ifdef BRIEF'), to = text.indexOf('#endif', from);
  assert.ok(from > text.indexOf('getSpotLightInfo('));
  const [brief, full] = text.slice(from, to).split('#else');
  assert.ok(!brief.includes('RE_Direct(') && full.includes('RE_Direct('));
  assert.equal(count(text, /RE_Direct\(/g), count(ShaderChunk.lights_fragment_begin, /RE_Direct\(/g));
  whole(text, ShaderChunk.lights_fragment_begin);
  assert.throws(() => dullBeam('void main() {}'), /three\.js/);
});

test('the short wall is whole, and has the colours of the houses of its city in it', () => {
  whole(wall(24)); whole(PANES);
  assert.ok(wall(24, 't.rgb *= .5;').includes('t.rgb *= .5;') && !wall(24).includes('undefined'));
});

test('the short wall takes the doors that were seen of a house apart as the long one does, and leaves the paint on its shutters and walls to chance', () => {
  assert.ok(!/int\(vInfo\.[yz]/.test(wall(24)), 'more than the style and the sort of wall is in there: seen.js');
  for (const what of ['styleOf(vInfo)', 'flagOf(vInfo)', 'fitting(pickLayer(']) assert.ok(wall(24).includes(what), what);
  for (const what of ['slats(', 'sprayed(known', 'measured']) assert.ok(!wall(24).includes(what), `${what}: too much for the smaller phones, count it first (g52.sh)`);
});
