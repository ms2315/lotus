import { AdditiveBlending, BufferGeometry, Float32BufferAttribute, Points, ShaderMaterial, Color } from 'three';

const COUNT = 46;

/** Sparks that leave the tip of a wand and fade. Put it where the tip is. */
export function createSparks(color, { time, viewHeight }) {
  const geometry = new BufferGeometry();
  const seeds = Array.from({ length: COUNT * 3 }, (_, i) => (i * 0.61803 + (i % 3) * 0.29) % 1);
  geometry.setAttribute('position', new Float32BufferAttribute(new Float32Array(COUNT * 3), 3));
  geometry.setAttribute('seed', new Float32BufferAttribute(seeds, 3));
  const sparks = new Points(
    geometry,
    new ShaderMaterial({
      uniforms: { time, viewHeight, color: { value: new Color(color) } },
      vertexShader: `
uniform float time, viewHeight;
attribute vec3 seed;
varying float life;
void main() {
  life = fract(time * (.35 + .3 * seed.y) + seed.x);
  float a = seed.z * 6.283 + life * 3.;
  vec3 p = vec3(cos(a) * .24 * life - .1 * life, .3 * life * (.4 + seed.y) - .25 * life * life, sin(a) * .2 * life);
  vec4 view = modelViewMatrix * vec4(p, 1.);
  gl_PointSize = viewHeight * .055 * (1. - life * .7) / -view.z;
  gl_Position = projectionMatrix * view;
}`,
      fragmentShader: `
uniform vec3 color;
varying float life;
void main() {
  vec2 p = gl_PointCoord - .5;
  float r = length(p);
  float ray = max(0., .5 - abs(p.x) * 9.) * max(0., .5 - abs(p.y)) + max(0., .5 - abs(p.y) * 9.) * max(0., .5 - abs(p.x));
  float light = smoothstep(.16, 0., r) + ray * 1.5;
  gl_FragColor = vec4(mix(color, vec3(1.), light * .5), light * (1. - life) * min(1., life * 12.));
}`,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    }),
  );
  sparks.frustumCulled = false;
  return sparks;
}

/** The tip of the wand is what reaches furthest to the left. */
export function findWandTip(geometry) {
  const { position } = geometry.attributes;
  const used = geometry.index.array;
  let tip = used[0];
  for (const i of used) if (position.getX(i) < position.getX(tip)) tip = i;
  return [position.getX(tip), position.getY(tip), 0.04];
}
