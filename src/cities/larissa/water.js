// The water of the «Γλυπτός Ποταμός» on Κεντρική and on Πλατεία Ταχυδρομείου, after photographs of 2018 to 2025: thick white jets that never stand still, and foam that runs down over cobbles and steps. The stone under it belongs to
// the landmark (Κεντρική) and to squares.js (Ταχυδρομείου).
import * as THREE from 'three';
import { U } from '../../world/materials.js';
import { across, POST, RIVER, swell } from './squares-plan.js';

/** One mesh for each fountain. a: [from side to side, up or downstream, metres wide, metres high]; b: [0 a jet, 1 cobbles, 2 steps; a number of its own]. A jet has all its corners at its foot and turns to whoever looks. */
const water = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uTime: U.time, uDay: U.day, uNight: U.night },
  vertexShader: /* glsl */ `attribute vec4 a; attribute vec2 b; varying vec4 vA; varying vec2 vB;
    void main(){
      vA = a; vB = b; vec4 w = modelMatrix * vec4(position, 1.);
      if (b.x < .5) { vec2 to = normalize(cameraPosition.xz - w.xz + 1e-4); w.xyz += vec3(to.y, 0., -to.x) * a.x * a.z * 1.7 + vec3(0., a.y * a.w * 1.25, 0.); }
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,
  fragmentShader: /* glsl */ `uniform float uTime, uDay, uNight; varying vec4 vA; varying vec2 vB;
    float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y); }
    void main(){
      float alpha, shade;
      if (vB.x < .5) {
        float t = uTime * 3.2, h = 1. + .16 * sin(uTime * 2.3 + vB.y * 9.) + .22 * (noise(vec2(uTime * 2.1, vB.y * 31.)) - .5), y = vA.y * 1.25 / h, x = vA.x * 1.7;
        vec2 p = vec2(x * 2.6 + vB.y * 17., vA.y * vA.w * 3.6 - t);
        float n = noise(p) * .6 + noise(p * 2.7) * .4, wide = mix(1.05, .3, clamp(y, 0., 1.)) * (.62 + .75 * n);
        float body = smoothstep(wide, wide * .55, abs(x)) * smoothstep(1.02, .82, y + .3 * (n - .5));
        float drops = step(.83, noise(vec2(x * 11. + vB.y * 53., vA.y * vA.w * 11. - t * 2.))) * smoothstep(1.5, .6, abs(x)) * smoothstep(1.25, .7, y);
        alpha = max(body * .93, drops * .6); shade = .74 + .4 * (n - .3) + .1 * y;
      } else {
        bool cob = vB.x < 1.5; vec2 m = vec2(vA.x, vA.y);
        float row = floor(m.y / .27), odd = hash(vec2(row, floor(m.x / .36 + .5 * mod(row, 2.)))); vec2 cell = vec2(fract(m.x / .36 + .5 * mod(row, 2.)), fract(m.y / .27));
        float run = noise(vec2(m.x * 4.5, m.y * 2.2 - uTime * 2.6)) * .5 + noise(vec2(m.x * 13., m.y * 7. - uTime * 5.)) * .5, much = noise(m * .7 + 9.);
        // water parts round the head of each cobble and closes in foam below it; here there is more of it, there less
        float stone = cob ? smoothstep(.62, .2, length((cell - vec2(.5, .4)) * vec2(.95, 1.15))) * (.6 + .8 * odd) + .55 * (1. - much) - .1 : smoothstep(.25, .75, noise(vec2(m.x * 3., row * 7.))) * .35;
        alpha = clamp(smoothstep(.3, .68, run + .2 - stone * .42) * (cob ? .85 : .96), 0., 1.); shade = .66 + .42 * run;
      }
      vec3 light = vec3(.95, .98, 1.) * (.88 * uDay + .05) + vec3(.62, .68, .72) * uNight * (vB.x < .5 ? .85 : .4);
      if (alpha < .02) discard;
      gl_FragColor = vec4(light * shade, alpha);
    }`,
});

/** Where its corners are, and what the shader knows of each. */
class Sheet {
  p = []; a = []; b = []; i = [];
  quad(corners, a, b) {
    const n = this.p.length / 3;
    for (const [k, c] of corners.entries()) this.p.push(...c), this.a.push(...a[k]), this.b.push(...b);
    this.i.push(n, n + 1, n + 2, n, n + 2, n + 3);
  }
  jet(x, y, z, high, wide) {
    this.quad(Array(4).fill([x, y, z]), [[-1, 0], [1, 0], [1, 1], [-1, 1]].map((c) => [...c, wide, high]), [0, (x * 7.13 + z * 3.7) % 1]);
  }
  mesh(x, y, z, r) {
    const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)).setAttribute('a', new THREE.Float32BufferAttribute(this.a, 4)).setAttribute('b', new THREE.Float32BufferAttribute(this.b, 2)), m = new THREE.Mesh(g.setIndex(this.i), water);
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1, 0), r); // the jets have no size before the shader gives them one
    m.position.set(x, y, z);
    return m;
  }
}

/** Κεντρική: x and z count from its middle. It lies as high as `river` in tools/cities/larissa-grounds.mjs lays the stone. */
function river(city) {
  const S = new Sheet(), cx = -18.5, cz = 63, N = RIVER.cuts.length - 1, M = RIVER.rows, H = RIVER.ground.flatMap((x, k, l) => (k % 2 ? [] : [city.H(x, l[k + 1])])).sort((a, b) => a - b), y = H[Math.floor((H.length - 1) * 0.6)] + 0.14;
  const at = (k, q) => { const x = RIVER.cuts[k], [a, e] = across(x), z = a + (e - a) * q; return { c: [x - cx, swell(x, q) + 0.05, z - cz], a: [x, Math.abs(z - (a + e) / 2), 0, 0] }; };
  for (let k = 0; k < N; k++) for (let q = 0; q < M; q++) { const c = [at(k, q / M), at(k + 1, q / M), at(k + 1, (q + 1) / M), at(k, (q + 1) / M)]; S.quad(c.map((e) => e.c), c.map((e) => e.a), [1, 0]); }
  for (const [x, z, high, wide] of RIVER.jets) { const [a, e] = across(x); S.jet(x - cx, z === null ? swell(x, 0.5) - 0.05 : 0.36, (z ?? (a + e) / 2) - cz, high, wide); }
  return S.mesh(cx, y, cz, 18);
}

/** Ταχυδρομείου: a row of jets at one end and seven steps at the other, each as high over the ground as squares.js builds it. */
function steps(city) {
  const S = new Sheet(), [x0, x1, z0, z1] = POST.cascade, cx = 185, cz = 172, y = city.H(cx, cz), foot = city.H(x0, (z0 + z1) / 2) + 0.14 - y, n = 7, d = (x1 - x0) / n;
  for (let k = 0; k < n; k++) {
    const x = x0 + k * d - cx, up = foot + 0.42 + k * 0.24, down = (n - k) * 0.95;
    const flat = (xa, ya, xb, yb, sa, sb) => S.quad([[xa, ya, z0 - cz], [xa, ya, z1 - cz], [xb, yb, z1 - cz], [xb, yb, z0 - cz]], [[z0, sa, 0, 0], [z1, sa, 0, 0], [z1, sb, 0, 0], [z0, sb, 0, 0]], [2, 0]);
    flat(x - 0.03, up - (k ? 0.24 : 0.42), x - 0.03, up + 0.02, down + 0.24, down), flat(x - 0.03, up + 0.02, x + d, up + 0.02, down, down - 0.71);
  }
  for (const [x, z, high, wide] of POST.jets) S.jet(x - cx, city.H(x, z) + 0.3 - y, z - cz, high, wide);
  return S.mesh(cx, y, cz, 26);
}

export function dress(scene, city) {
  const both = [river(city), steps(city)];
  scene.add(...both);
  for (const [x, z, reach] of [[-27, 68.5, 6], [-12, 63, 6], [165.5, 172.5, 6], [203, 172.5, 6]]) city.dressing.glows.push(x, city.H(x, z), z, reach, 1.5, 1.7, 1.8);
}
