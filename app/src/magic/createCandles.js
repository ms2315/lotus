import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CylinderGeometry,
  Group,
  InstancedMesh,
  MeshBasicMaterial,
  Object3D,
  Points,
  ShaderMaterial,
} from 'three';

const vertexShader = `
attribute float seed;
uniform float time, viewHeight, size;
varying float vSeed;
void main() {
  vec3 p = position;
  p.y += sin(time * .7 + seed) * .06;
  vec4 m = modelViewMatrix * vec4(p, 1.);
  vSeed = seed;
  gl_PointSize = min(viewHeight * size / -m.z, 260.);
  gl_Position = projectionMatrix * m;
}`;

const fragmentShader = `
uniform float time;
varying float vSeed;
void main() {
  vec2 q = (gl_PointCoord - .5) * vec2(2., -2.);
  float flicker = .88 + .12 * sin(time * 9. + vSeed * 5.) * sin(time * 5.3 + vSeed);
  vec2 f = q;
  f.x += sin(time * 6. + vSeed * 3.) * .03 * max(f.y + .1, 0.);
  f.y -= .04;
  float w = .085 * smoothstep(.34, -.08, f.y) * smoothstep(-.17, -.06, f.y);
  float flame = smoothstep(w, w * .35, abs(f.x)) * step(.001, w);
  float d = length(q);
  float halo = (exp(-d * d * 9.) * .32 + exp(-d * d * 60.) * .3) * smoothstep(1., .6, d);
  vec3 c = mix(vec3(1., .5, .13), vec3(1., .95, .74), smoothstep(.12, -.1, f.y)) * flame + vec3(1., .62, .25) * halo;
  gl_FragColor = vec4(c * flicker, 1.);
}`;

/**
 * Flames at the given points [x, y, z]. `size` is the width of the glow in metres.
 * `floating` puts a wax candle under each and lets it drift up and down.
 */
export function createCandles(places, { time, viewHeight, size = 0.75, floating = true, wax = 0xf5e6c6 }) {
  const group = new Group();
  const seeds = places.map((_, i) => i * 2.399);

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(places.flat()), 3));
  geometry.setAttribute('seed', new BufferAttribute(new Float32Array(seeds), 1));
  const flames = new Points(
    geometry,
    new ShaderMaterial({
      uniforms: { time, viewHeight, size: { value: size * 1.1 } },
      vertexShader: floating ? vertexShader : vertexShader.replace('* .06', '* .0'),
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    }),
  );
  flames.frustumCulled = false;
  flames.renderOrder = 6;
  group.add(flames);
  if (!floating) return { group, update() {} };

  const candles = new InstancedMesh(new CylinderGeometry(0.026, 0.028, 1, 10), new MeshBasicMaterial({ color: wax }), places.length);
  candles.frustumCulled = false;
  group.add(candles);
  const placer = new Object3D();
  return {
    group,
    update() {
      places.forEach(([x, y, z], i) => {
        const length = 0.2 + 0.14 * ((i * 0.618) % 1);
        placer.position.set(x, y - 0.035 - length / 2 + Math.sin(time.value * 0.7 + seeds[i]) * 0.06, z);
        placer.scale.y = length;
        placer.updateMatrix();
        candles.setMatrixAt(i, placer.matrix);
      });
      candles.instanceMatrix.needsUpdate = true;
    },
  };
}
