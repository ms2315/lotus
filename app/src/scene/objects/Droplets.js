import { BufferAttribute, BufferGeometry, Points, ShaderMaterial } from 'three';
import fragmentShader from '../shaders/droplet.frag.glsl?raw';
import vertexShader from '../shaders/droplet.vert.glsl?raw';

const COUNT = 90;
const GRAVITY = 3.2;
const HIDDEN_Y = -9;

/** Drops thrown up when the water is touched. */
export class Droplets {
  #positions = new Float32Array(COUNT * 3).fill(HIDDEN_Y);
  #velocities = new Float32Array(COUNT * 3);
  #next = 0;

  constructor(viewHeight) {
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new BufferAttribute(this.#positions, 3));
    this.points = new Points(
      geometry,
      new ShaderMaterial({
        uniforms: { viewHeight },
        transparent: true,
        depthWrite: false,
        vertexShader,
        fragmentShader,
      }),
    );
    this.points.frustumCulled = false;
    this.points.renderOrder = 8;
  }

  splash(x, z, count, force) {
    for (let i = 0; i < count; i++) {
      const angle = i * 2.4 + Math.random();
      const out = (0.12 + Math.random() * 0.3) * force;
      const at = this.#next * 3;
      this.#positions.set([x + Math.cos(angle) * 0.03, 0.01, z + Math.sin(angle) * 0.03], at);
      this.#velocities.set(
        [Math.cos(angle) * out, (0.65 + Math.random() * 0.8) * force, Math.sin(angle) * out],
        at,
      );
      this.#next = (this.#next + 1) % COUNT;
    }
  }

  update(dt) {
    const p = this.#positions;
    const v = this.#velocities;
    for (let y = 1; y < p.length; y += 3) {
      if (p[y] < -1) continue;
      v[y] -= GRAVITY * dt;
      for (let axis = y - 1; axis <= y + 1; axis++) p[axis] += v[axis] * dt;
      if (p[y] < 0) p[y] = HIDDEN_Y;
    }
    this.points.geometry.attributes.position.needsUpdate = true;
  }
}
