import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CSMShader } from 'three/examples/jsm/csm/CSMShader.js';
import { ShaderChunk, ShaderLib } from 'three';
import { FIRST, oneSun, PER_DOT, RINGS, shadeFirst } from './sun.js';

const fading = (text) => { const from = text.indexOf('defined( CSM_FADE )'); return text.slice(from, text.indexOf('#elif defined (USE_SHADOWMAP)', from)); };

test('the sun shines once, after its three rings of shadow are put together', () => {
  const text = oneSun(CSMShader.lights_fragment_begin), part = fading(text);
  assert.equal(part.match(/RE_Direct\(/g).length, 1);
  assert.ok(part.indexOf('RE_Direct(') > part.indexOf('unroll_loop_end'), 'the light is outside the loop');
  assert.ok(part.includes('getDirectionalLightInfo( directionalLight, directLight );'), 'materials.js looks for this line to add the contact shadow');
  assert.ok(RINGS.includes('float ringShadow('));
  assert.equal(text.match(/#if/g).length, text.match(/#endif/g).length);
});

test('three.js can still unroll the loop over the rings', () => {
  const loop = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
  for (const text of [fading(oneSun(CSMShader.lights_fragment_begin)), FIRST]) {
    const found = [...text.replaceAll('NUM_DIR_LIGHT_SHADOWS', '3').matchAll(loop)];
    assert.equal(found.length, 1);
    assert.equal(found[0][3].match(/{/g).length, found[0][3].match(/}/g).length);
  }
});

test('another text of CSM is refused, so that an update of three.js does not pass unseen', () => {
  assert.throws(() => oneSun('void main() {}'));
});

test('a phone looks into the shadows before anything else, for each dot, and the corners hand nothing on for it', () => {
  const part = fading(oneSun(CSMShader.lights_fragment_begin, true));
  assert.ok(!part.includes('unroll_loop_start') && !part.includes('vDirectionalShadowCoord') && part.includes('through = sunThrough;'), 'the light only takes what has been found');
  assert.equal(part.match(/RE_Direct\(/g).length, 1);
  assert.ok(!FIRST.includes('vDirectionalShadowCoord') && FIRST.includes('directionalShadowMatrix[ i ]'));
  assert.ok(FIRST.indexOf('vec3 dotAt') < FIRST.indexOf('unroll_loop_start'), 'once for all rings');
  assert.equal(FIRST.match(/#if/g).length, FIRST.match(/#endif/g).length);
  assert.equal(FIRST.match(/{/g).length, FIRST.match(/}/g).length);
  const pars = PER_DOT.pars(ShaderChunk.shadowmap_pars_fragment);
  assert.ok(!pars.includes('varying vec4 vDirectionalShadowCoord') && pars.includes('uniform mat4 directionalShadowMatrix'));
  assert.equal(PER_DOT.vertex('#include <shadowmap_pars_vertex>|#include <worldpos_vertex>|#include <shadowmap_vertex>'), '|#include <worldpos_vertex>|');
  assert.throws(() => PER_DOT.pars('void main() {}'));
});

test('the cab looks into its own shadow first too', () => {
  for (const begin of [ShaderChunk.lights_fragment_begin, oneSun(CSMShader.lights_fragment_begin, true)]) {
    const text = shadeFirst(ShaderLib.physical.fragmentShader, begin), at = text.indexOf('sunThrough = getShadow(');
    assert.ok(at > 0 && at < text.indexOf('vec4 diffuseColor'));
    assert.equal(text.match(/directLight\.color \*= sunThrough;/g).length, 1);
    assert.equal(text.match(/#if/g).length - ShaderLib.physical.fragmentShader.match(/#if/g).length - begin.match(/#if/g).length, 1);
  }
  assert.throws(() => shadeFirst(ShaderLib.physical.fragmentShader, 'void main() {}'));
});
