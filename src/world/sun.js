// The sun throws its shadows in three rings (rings.js), and three.js works out the whole light of the sun again for each of
// them. It is one sun: here the rings are first put together into one shadow, and then it shines once. The picture stays the
// same, and most programs of the street are a quarter shorter: an iPhone needs half a minute to make them all.

/** Goes after three's own shadow functions. The five places to look at are the same for all rings, so they are found once. */
export const RINGS = `
  #if defined(USE_CSM) && defined(CSM_FADE) && defined(SHADOWMAP_TYPE_PCF) && NUM_DIR_LIGHT_SHADOWS > 0
    float ringShadow(sampler2DShadow ring, DirectionalLightShadow s, vec4 at, vec2 around[5]) {
      vec3 p = at.xyz / at.w;
      #ifdef USE_REVERSED_DEPTH_BUFFER
        p.z -= s.shadowBias;
      #else
        p.z += s.shadowBias;
      #endif
      float lit = 1.; // no early return and no loop: Direct3D is slow with both
      if (p.x >= 0. && p.x <= 1. && p.y >= 0. && p.y <= 1. && p.z <= 1.) {
        vec2 wide = s.shadowRadius / s.shadowMapSize;
        lit = (texture(ring, vec3(p.xy + around[0] * wide, p.z)) + texture(ring, vec3(p.xy + around[1] * wide, p.z))
          + texture(ring, vec3(p.xy + around[2] * wide, p.z)) + texture(ring, vec3(p.xy + around[3] * wide, p.z)) + texture(ring, vec3(p.xy + around[4] * wide, p.z))) * .2;
      }
      return mix(1., lit, s.shadowIntensity);
    }
  #endif`;

const ADDED = `
      vec2 around[5];
      float turned = interleavedGradientNoise(gl_FragCoord.xy + uTurn) * PI2;
      around[0] = vogelDiskSample(0, 5, turned);
      around[1] = vogelDiskSample(1, 5, turned);
      around[2] = vogelDiskSample(2, 5, turned);
      around[3] = vogelDiskSample(3, 5, turned);
      around[4] = vogelDiskSample(4, 5, turned);
    #pragma unroll_loop_start
      for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
        {
          // two rings overlap a little, and one fades into the other there; the last one fades into no shadow
          vec2 ring = CSM_cascades[ i ];
          bool last = UNROLLED_LOOP_INDEX == CSM_CASCADES - 1;
          float middle = (ring.x + ring.y) / 2., edge = linearDepth < middle ? ring.x : ring.y, margin = .25 * edge * edge;
          float from = ring.x - margin / 2., to = ring.y + margin / 2.;
          if (linearDepth >= from && (linearDepth < to || last)) {
            float part = clamp(min(linearDepth - from, to - linearDepth) / margin, 0., 1.);
            float shade = receiveShadow ? ringShadow(directionalShadowMap[ i ], directionalLightShadows[ i ], vDirectionalShadowCoord[ i ], around) : 1.;
            through += last && linearDepth > middle ? mix(1., shade, part) : shade * part;
          }
        }
      }
    #pragma unroll_loop_end`;
const ONCE = `#if defined( USE_SHADOWMAP ) && defined( CSM_FADE ) && defined( SHADOWMAP_TYPE_PCF )
    { // a block of its own: the leaves have names like these too
      float through = 0.;${ADDED}
      directionalLight = directionalLights[ 0 ];
      getDirectionalLightInfo( directionalLight, directLight );
      directLight.color *= through;
      RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
    }
  `;

/** Where a dot of the street lies in the pictures of the three rings, worked out for the dot, and only for its own ring. three.js does it for every corner and hands the three places on to the dots: that is a third of all that a corner hands on.
    The cards of phones write that down for every corner before they paint, and the slowest ones (Mali-G52) were found to spend their time on corners and not on dots. */
export const PER_DOT = {
  vertex: (text) => text.replace('#include <shadowmap_pars_vertex>', '').replace('#include <shadowmap_vertex>', ''),
  pars: (text) => swap(text, 'varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];', 'uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];'),
};
function swap(text, was, now) {
  if (!text.includes(was)) throw new Error(`three.js: ${was} is gone`);
  return text.replace(was, now);
}
const FOUND = `
      vec3 dotAt = cameraPosition - (vec4(vViewPosition, 0.) * viewMatrix).xyz, dotUp = vec3(0.);
      #ifndef FLAT_SHADED
        dotUp = normalize((vec4(vNormal, 0.) * viewMatrix).xyz);
      #endif`;

/** The light text of CSM, with the part that adds the rings up replaced. perDot: that has been done already, by FIRST. */
export function oneSun(text, perDot) {
  const from = text.indexOf('#if defined( USE_SHADOWMAP ) && defined( CSM_FADE )'), to = text.indexOf('#elif defined (USE_SHADOWMAP)', from);
  if (from < 0 || to < 0) throw new Error('CSM: its light has changed');
  return text.slice(0, from) + (perDot ? swap(ONCE, `float through = 0.;${ADDED}`, 'float through = sunThrough;') : ONCE) + text.slice(to);
}
/** How much of the sun comes through the three rings of shadow, for phones: goes where a dot begins, before anything else is known of it. The look into the shadows keeps some thirty numbers at once. After all that a wall, a road or a
    lacquer is made of, the card had no room for them: it wrote numbers away into plain memory and read them back, at every dot. Counted with the compiler of a Mali-G52: 184 of those for what stands along
    the street, 37 with the shadow first; 141 and 19 for what is drawn many times over in its own colours. The picture is the same. */
export const FIRST = `
  float sunThrough = 1.;
  #if defined( USE_CSM ) && defined( USE_SHADOWMAP ) && defined( CSM_FADE ) && defined( SHADOWMAP_TYPE_PCF ) && NUM_DIR_LIGHT_SHADOWS > 0
    {
      float through = 0., linearDepth = vViewPosition.z / (shadowFar - cameraNear);${swap(swap(ADDED, 'vDirectionalShadowCoord[ i ]', 'directionalShadowMatrix[ i ] * vec4(dotAt + dotUp * directionalLightShadows[ i ].shadowNormalBias, 1.)'), 'vec2 around[5];', 'vec2 around[5];' + FOUND)}
      sunThrough = through;
    }
  #endif`;
const LONE = '( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0';
/** The same for what has a sun of its own without rings: the cab, 173 of those before and 63 after. text: of a whole fragment shader, begin: ShaderChunk.lights_fragment_begin. */
export function shadeFirst(text, begin) {
  const at = begin.lastIndexOf(LONE);
  if (at < 0) throw new Error('three.js: its light has changed');
  return swap(swap(text, '#include <lights_fragment_begin>', `${begin.slice(0, at)}sunThrough${begin.slice(at + LONE.length)}`), 'vec4 diffuseColor = vec4( diffuse, opacity );', `
  float sunThrough = 1.;
  #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    if (receiveShadow) { DirectionalLightShadow s = directionalLightShadows[ 0 ]; sunThrough = getShadow( directionalShadowMap[ 0 ], s.shadowMapSize, s.shadowIntensity, s.shadowBias, s.shadowRadius, vDirectionalShadowCoord[ 0 ] ); }
  #endif
  vec4 diffuseColor = vec4( diffuse, opacity );`);
}
