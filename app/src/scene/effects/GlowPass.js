import {
  AdditiveBlending,
  LinearFilter,
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  ShaderMaterial,
  sRGBEncoding,
  Vector2,
  WebGLRenderTarget,
} from 'three';
import addShader from '../shaders/add.frag.glsl?raw';
import blurShader from '../shaders/blur.frag.glsl?raw';
import vertexShader from '../shaders/screen.vert.glsl?raw';

const THRESHOLD = 0.36;
const createTarget = () => new WebGLRenderTarget(4, 4, { minFilter: LinearFilter, magFilter: LinearFilter });

/** Blurs the bright parts of a small copy of the picture and adds them back on top. */
export class GlowPass {
  #scratch = createTarget();
  #camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  #quad = new Mesh(new PlaneGeometry(2, 2));

  #blur = new ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: { source: { value: null }, direction: { value: new Vector2() }, threshold: { value: 0 } },
    vertexShader,
    fragmentShader: blurShader,
  });

  #add = new ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    transparent: true,
    blending: AdditiveBlending,
    uniforms: { source: { value: null }, strength: { value: 0.6 } },
    vertexShader,
    fragmentShader: addShader,
  });

  constructor(renderer) {
    this.renderer = renderer;
    /** Draw the scene in here first, then call blur(). */
    this.input = createTarget();
    this.input.texture.encoding = sRGBEncoding;
    this.#quad.frustumCulled = false;
  }

  setSize(width, height) {
    this.input.setSize(width, height);
    this.#scratch.setSize(width, height);
  }

  blur() {
    const { source, direction, threshold } = this.#blur.uniforms;

    source.value = this.input.texture;
    threshold.value = THRESHOLD;
    direction.value.set(1.5 / this.input.width, 0);
    this.#draw(this.#blur, this.#scratch);

    source.value = this.#scratch.texture;
    threshold.value = 0;
    direction.value.set(0, 1.5 / this.input.height);
    this.#draw(this.#blur, this.input);
  }

  addToScreen(strength) {
    this.#add.uniforms.source.value = this.input.texture;
    this.#add.uniforms.strength.value = strength;
    this.#draw(this.#add, null);
  }

  dispose() {
    this.input.dispose();
    this.#scratch.dispose();
    this.#quad.geometry.dispose();
    this.#blur.dispose();
    this.#add.dispose();
  }

  #draw(material, target) {
    this.#quad.material = material;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.#quad, this.#camera);
  }
}
