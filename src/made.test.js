import test from 'node:test';
import assert from 'node:assert/strict';
import { called, Made, refusal } from './made.js';

const program = (key, more) => ({ cacheKey: 'STANDARD,1,2,' + key, name: 'MeshStandardMaterial', ready: false, isReady() { return this.ready; }, ...more });

test('a shader goes by the name of its material, or by the kind of it', () => {
  assert.equal(called(program('ground')), 'ground');
  assert.equal(called(program('terrain-near')), 'terrain-near');
  assert.equal(called(program('(s) => { s.uniforms.a = b; }')), 'Standard');
  assert.equal(called({ cacheKey: 'x,', type: 'ShaderMaterial' }), 'Shader');
});

test('a refused shader is told by its name, whether it has one of its own or not, and with what the card says', () => {
  const says = (program, ...shaders) => ({ getProgramInfoLog: () => program, getShaderInfoLog: (s) => shaders[s] }), of = (gl, own) => refusal(gl, own, {}, [0, 1]);
  assert.equal(of(says('', '', ''), program('car')), 'shader: car');
  assert.equal(of(says(null, null, undefined), program('car')), 'shader: car');
  assert.equal(of(says('', '', ''), program('(s) => { s.uniforms.a = b; }')), 'shader: Standard');
  assert.equal(of(says('no link\0', '', ' ERROR: 0:2 \0'), program('car')), 'shader: car / no link / ERROR: 0:2');
  assert.equal(of(says('', '', '')), 'shader: ?');
});

test('each shader says when it is ready, counted from when it was asked for, and once', () => {
  const info = { programs: [program('ground'), program('building')] }, m = new Made({ info }), [ground, building] = info.programs;
  m.look(0), m.beat(100);
  assert.deepEqual(m.tell(), {});
  building.ready = true, m.beat(200);
  info.programs.push(program('prop', { ready: true })), m.look(850);
  ground.ready = true, m.beat(900), m.beat(1000);
  assert.deepEqual(m.tell(), { made: { n: 3, long: [['ground', 900], ['building', 200], ['prop', 50]] } });
});
