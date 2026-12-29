import {
  CircleGeometry,
  LinearFilter,
  Mesh,
  ShaderMaterial,
  sRGBEncoding,
  Vector2,
  Vector4,
  WebGLRenderTarget,
} from 'three';
import { MOON_DIRECTION } from '../environment.js';
import skyShader from '../shaders/sky.glsl?raw';
import fragmentShader from '../shaders/water.frag.glsl?raw';
import vertexShader from '../shaders/water.vert.glsl?raw';

const RIPPLE_COUNT = 14;

/** Moving waves with reflections and touch ripples. */
export class Water {
  #ripples = Array.from({ length: RIPPLE_COUNT }, () => new Vector4(0, 0, -99, 0));
  #nextRipple = 0;

  constructor(time) {
    this.reflection = new WebGLRenderTarget(4, 4, { minFilter: LinearFilter, magFilter: LinearFilter });
    this.reflection.texture.encoding = sRGBEncoding;
    this.uniforms = {
      reflection: { value: this.reflection.texture },
      resolution: { value: new Vector2() },
      moonDir: { value: MOON_DIRECTION },
      ripples: { value: this.#ripples },
      lit: { value: 0 },
      time,
    };
    this.mesh = new Mesh(
      new CircleGeometry(38, 64).rotateX(-Math.PI / 2),
      new ShaderMaterial({
        defines: { RIPPLE_COUNT },
        uniforms: this.uniforms,
        vertexShader,
        fragmentShader: skyShader + fragmentShader,
      }),
    );
  }

  addRipple(x, z, strength) {
    this.#ripples[this.#nextRipple].set(x, z, this.uniforms.time.value, strength);
    this.#nextRipple = (this.#nextRipple + 1) % RIPPLE_COUNT;
  }

  /** Size in pixels of the target that is about to be drawn. */
  setResolution(width, height) {
    this.uniforms.resolution.value.set(width, height);
  }

  dispose() {
    this.reflection.dispose();
  }
}
