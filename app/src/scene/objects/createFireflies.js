import { AdditiveBlending, BufferAttribute, BufferGeometry, Points, ShaderMaterial } from 'three';
import { QUALITY } from '../quality.js';
import fragmentShader from '../shaders/firefly.frag.glsl?raw';
import vertexShader from '../shaders/firefly.vert.glsl?raw';

export function createFireflies({ time, viewHeight, lit }) {
  const count = QUALITY.fireflies;
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const angle = i * 2.4;
    const out = 0.5 + 3.2 * Math.sqrt(i / count);
    positions.set([Math.cos(angle) * out, 0.15 + ((i * 0.37) % 1) * 1.3, Math.sin(angle) * out], i * 3);
    seeds[i] = i * 7.3;
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(positions, 3));
  geometry.setAttribute('seed', new BufferAttribute(seeds, 1));

  const points = new Points(
    geometry,
    new ShaderMaterial({
      uniforms: { time, viewHeight, lit },
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      vertexShader,
      fragmentShader,
    }),
  );
  points.frustumCulled = false;
  points.renderOrder = 9;
  return points;
}
