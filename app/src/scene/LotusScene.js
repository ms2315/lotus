import { Scene, sRGBEncoding, WebGLRenderer } from 'three';
import { clamp } from '../lib/math.js';
import { CameraRig } from './controls/CameraRig.js';
import { Picker } from './controls/Picker.js';
import { PointerControls } from './controls/PointerControls.js';
import { disposeTree } from './disposeTree.js';
import { GlowPass } from './effects/GlowPass.js';
import { createLights } from './environment.js';
import { createFireflies } from './objects/createFireflies.js';
import { createPondMagic } from './objects/createPondMagic.js';
import { createSky } from './objects/createSky.js';
import { Droplets } from './objects/Droplets.js';
import { LilyPads } from './objects/LilyPads.js';
import { Lotus } from './objects/Lotus.js';
import { Water } from './objects/Water.js';
import { QualityGovernor } from './quality.js';
import { PetalTextures } from './textures/PetalTextures.js';

const BLOOM_MS = 5200;
const MAX_STEP = 0.05; // seconds

/**
 * The pond at night. Owns the renderer, the frame loop and the parts of the scene,
 * and knows nothing about React.
 */
export class LotusScene {
  #time = { value: 0 }; // uniforms shared by several shaders
  #viewHeight = { value: 600 };
  #governor = new QualityGovernor();
  #startedAt = performance.now();
  #lastFrame = performance.now();
  #frameRequest = 0;

  #anticipation = 0;
  #openness = 0;
  #bloom = null; // { startedAt, from } once the gate is unlocked
  #glow = 0;

  constructor({ canvas, container, reducedMotion }) {
    this.container = container;
    this.reducedMotion = reducedMotion;

    this.renderer = new WebGLRenderer({ canvas, antialias: true });
    this.renderer.outputEncoding = sRGBEncoding;
    this.renderer.autoClear = false;
    this.renderer.setClearColor(0, 0);

    this.#createWorld();
    this.#createControls(canvas);

    this.#resize();
    this.resizeObserver = new ResizeObserver(this.#resize);
    this.resizeObserver.observe(container);
    this.#frameRequest = requestAnimationFrame(this.#loop);
  }

  #createWorld() {
    const time = this.#time;
    const viewHeight = this.#viewHeight;
    const { reducedMotion } = this;

    this.scene = new Scene();
    const { lights, lamp } = createLights();
    this.lamp = lamp;
    this.sky = createSky(time);
    this.petalTextures = new PetalTextures(this.renderer.capabilities.getMaxAnisotropy());
    this.lotus = new Lotus({ time, textures: this.petalTextures, reducedMotion });
    this.water = new Water(time);
    this.droplets = new Droplets(viewHeight);
    this.lilyPads = new LilyPads({
      reducedMotion,
      onWake: (x, z, strength) => this.water.addRipple(x, z, strength),
    });
    this.fireflies = createFireflies({ time, viewHeight, lit: this.water.uniforms.lit });
    this.magic = createPondMagic({ time, viewHeight });
    this.glowPass = new GlowPass(this.renderer);

    // Everything but the flower is left out of the reflection
    this.unreflected = [
      this.sky,
      this.water.mesh,
      this.droplets.points,
      ...this.lilyPads.meshes,
      this.fireflies,
      this.magic.group,
    ];
    this.scene.add(...lights, this.lotus.group, ...this.unreflected);
  }

  #createControls(canvas) {
    const { lotus, lilyPads } = this;
    this.rig = new CameraRig();
    this.picker = new Picker({ camera: this.rig.camera, lotus, lilyPads });
    this.controls = new PointerControls({
      canvas,
      rig: this.rig,
      picker: this.picker,
      lilyPads,
      scene: this,
    });
  }

  // ---- Called by the page ----

  /** The bud loosens a little with every step towards the password. */
  setAnticipation(step) {
    this.#anticipation = step * 0.018;
  }

  bloom() {
    this.#bloom ??= { startedAt: performance.now(), from: this.#openness };
  }

  zoomIn() {
    this.rig.zoomBy(1.5, this.picker.flowerPoint());
  }

  zoomOut() {
    this.rig.zoomBy(1 / 1.5);
  }

  resetView() {
    this.rig.reset();
  }

  setPaused(paused) {
    cancelAnimationFrame(this.#frameRequest);
    if (!paused) this.#frameRequest = requestAnimationFrame(this.#loop);
  }

  dispose() {
    cancelAnimationFrame(this.#frameRequest);
    this.resizeObserver.disconnect();
    this.controls.dispose();
    this.petalTextures.dispose();
    this.water.dispose();
    this.glowPass.dispose();
    disposeTree(this.scene);
    this.renderer.dispose();
  }

  // ---- Called by the controls ----

  touchPetal(petal, uv) {
    this.lotus.touch(petal, uv, this.#time.value);
    this.#glow = 1.6;
  }

  disturbWater({ x, z }, strength) {
    this.water.addRipple(x, z, strength);
    this.lilyPads.push(x, z, strength);
    this.lotus.rock(x, z, strength);
  }

  splash({ x, z }, count, force) {
    this.droplets.splash(x, z, count, force);
  }

  // ---- Frame loop ----

  #resize = () => {
    const width = this.container.clientWidth || 1;
    const height = this.container.clientHeight || 1;
    const { pixelRatio } = this.#governor;
    const w = Math.round(width * pixelRatio);
    const h = Math.round(height * pixelRatio);

    this.renderer.setPixelRatio(pixelRatio);
    this.renderer.setSize(width, height, false);
    this.water.reflection.setSize(w >> 1 || 1, h >> 1 || 1);
    this.glowPass.setSize(w >> 2 || 1, h >> 2 || 1);
    this.#viewHeight.value = h;
    this.rig.setSize(width, height);
    this.picker.setSize(width, height);
    this.screen = { width: width * pixelRatio, height: height * pixelRatio };
  };

  #loop = (timestamp) => {
    const elapsed = timestamp - this.#lastFrame;
    this.#lastFrame = timestamp;
    if (this.#governor.measure(elapsed)) this.#resize();
    this.#update(timestamp, clamp(elapsed / 1000, 0, MAX_STEP));
    this.#render();
    this.#frameRequest = requestAnimationFrame(this.#loop);
  };

  #update(timestamp, dt) {
    const now = (timestamp - this.#startedAt) / 1000;
    this.#time.value = now;

    const sinceBloom = this.#bloom ? timestamp - this.#bloom.startedAt : -1;
    this.#updateOpenness(sinceBloom, dt);

    this.#glow *= Math.exp(-dt * 0.75);
    this.water.uniforms.lit.value = 0.35 + 0.65 * this.#openness + this.#glow;
    this.lamp.intensity = 0.1 + 0.22 * this.#openness;

    this.droplets.update(dt);
    this.lotus.update({ dt, now, openness: this.#openness, hovered: this.controls.hovered });
    this.lilyPads.update(dt, now);
    this.magic.update(this.reducedMotion ? 0 : now);

    if (this.#bloom && sinceBloom < 300) this.rig.faceFront();
    this.rig.update({
      dt,
      timestamp,
      unlocked: this.#bloom !== null,
      slow: this.#bloom !== null && sinceBloom < 5000,
      autoTurn: !this.reducedMotion,
    });
    this.lotus.sortPetals(this.rig.camera);
  }

  #updateOpenness(sinceBloom, dt) {
    if (!this.#bloom) {
      this.#openness += (this.#anticipation - this.#openness) * Math.min(1, dt * 1.6);
      return;
    }
    const k = this.reducedMotion ? 1 : clamp(sinceBloom / BLOOM_MS, 0, 1);
    this.#openness = this.#bloom.from + (1 - this.#bloom.from) * (k * k * (3 - 2 * k));
  }

  #render() {
    this.#renderReflection();

    // A small copy for the glow, then the picture itself, then the glow on top
    const { input } = this.glowPass;
    this.water.setResolution(input.width, input.height);
    this.#renderScene(input);
    this.glowPass.blur();

    this.water.setResolution(this.screen.width, this.screen.height);
    this.#renderScene(null);
    const pulse = 0.5 + 0.4 * this.#openness + 0.06 * Math.sin(this.#time.value * 1.2);
    this.glowPass.addToScreen(pulse / (1 + (this.rig.zoom - 1) * 0.25));
  }

  /** The flower upside down, on its own. */
  #renderReflection() {
    for (const object of this.unreflected) object.visible = false;
    this.lotus.group.scale.y = -1;
    this.#renderScene(this.water.reflection);
    this.lotus.group.scale.y = 1;
    for (const object of this.unreflected) object.visible = true;
  }

  #renderScene(target) {
    this.renderer.setRenderTarget(target);
    this.renderer.clear();
    this.renderer.render(this.scene, this.rig.camera);
  }
}
