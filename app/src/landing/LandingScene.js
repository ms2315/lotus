import {
  DirectionalLight,
  Fog,
  HemisphereLight,
  PCFSoftShadowMap,
  PerspectiveCamera,
  PointLight,
  Raycaster,
  Scene,
  sRGBEncoding,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { clamp } from '../lib/math.js';
import { createPetalMaterial } from '../museum/exhibits/createLotusFlower.js';
import { Guide } from '../museum/people/Guide.js';
import { toLinearColors } from '../museum/toLinearColors.js';
import { disposeTree } from '../scene/disposeTree.js';
import { QualityGovernor } from '../scene/quality.js';
import { createDestinations } from './createDestinations.js';
import { createNightLife } from './createNightLife.js';
import { createPaths, STONE_TOP } from './createPaths.js';
import { createSurroundings } from './createSurroundings.js';
import { createWay, DESTINATIONS, SHOTS } from './map.js';

const WALK_SPEED = 2.6; // metres per second
const ARRIVE_AT = 0.8; // share of the way after which the next place opens
const START_STEPS = 1.9; // metres from where he stands to the first stone

/** The guide at the meeting point of three paths. Knows nothing about React. */
export class LandingScene {
  #time = { value: 0 };
  #viewHeight = { value: 600 };
  #startedAt = performance.now();
  #lastFrame = performance.now();
  #frameRequest = 0;
  #governor = new QualityGovernor();
  #listeners = new AbortController();

  #eye = new Vector3();
  #look = new Vector3();
  #shot = SHOTS.arrival;
  #distance = 1; // the choice is seen from further away on narrow screens
  #pace = 1; // how quickly the camera follows its shot
  #pointed = null;
  #walk = null; // { way, length, done, onArrive }

  /** `settled` skips the arrival. `onChoose(place)` is called when a destination is tapped. */
  constructor({ canvas, container, reducedMotion, settled, onChoose }) {
    Object.assign(this, { canvas, container, reducedMotion, onChoose });

    this.renderer = new WebGLRenderer({ canvas, antialias: true });
    this.renderer.outputEncoding = sRGBEncoding;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFSoftShadowMap;
    this.camera = new PerspectiveCamera(48, 1, 0.1, 120);

    this.#createWorld(settled);
    this.#listen();

    if (settled) this.#shot = SHOTS.choice;
    this.#eye.copy(this.#shot.eye);
    this.#look.copy(this.#shot.look);

    this.#resize();
    this.resizeObserver = new ResizeObserver(this.#resize);
    this.resizeObserver.observe(container);
    this.#frameRequest = requestAnimationFrame(this.#loop);
  }

  // ---- Called by the page ----

  /** He speaks: to the visitor, or about the path to `place`. */
  introduce(place, close = false) {
    this.#pace = 1.5;
    this.#shot = place ? DESTINATIONS[place] : close ? SHOTS.portrait : SHOTS.welcome;
    this.#point(place);
  }

  /** All three paths in view. */
  offerPaths() {
    this.#pace = 1.5;
    this.#shot = SHOTS.choice;
    this.#point(null);
  }

  /** Lights up a path while the visitor considers it. */
  pointTo(place) {
    if (!this.#walk) this.#point(place);
  }

  walkTo(place, onArrive) {
    this.#point(place);
    this.guide.present(false);
    const way = createWay(DESTINATIONS[place]);
    this.#walk = { way, length: way.getLength(), done: -START_STEPS, onArrive };
    this.#pace = 2.2;
  }

  dispose() {
    cancelAnimationFrame(this.#frameRequest);
    this.#listeners.abort();
    this.resizeObserver.disconnect();
    disposeTree(this.scene);
    this.renderer.dispose();
  }

  // ---- Setting up ----

  #createWorld(settled) {
    this.scene = new Scene();
    this.scene.fog = new Fog(0x2c2a44, 20, 75);

    const sun = new DirectionalLight(0xc6d2ff, 0.75);
    sun.position.set(-5, 9, 5);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.03;
    Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 0.5, far: 34 });
    this.scene.add(new HemisphereLight(0xaab4e6, 0x5a4a44, 0.75), sun, this.#createLantern());

    const petalMaterial = createPetalMaterial({ blush: true });
    this.paths = createPaths({ settled });
    this.destinations = createDestinations(petalMaterial);
    this.guide = new Guide();
    this.guide.position.y = STONE_TOP;
    this.magic = createNightLife({ time: this.#time, viewHeight: this.#viewHeight });
    this.scene.add(
      this.magic.group,
      createSurroundings({ time: this.#time, viewHeight: this.#viewHeight, petalMaterial }),
      this.paths.group,
      ...this.destinations.map(({ group }) => group),
      this.guide.group,
    );
    toLinearColors(this.scene);
  }

  /** Warm light round the guide, as if from the candles. */
  #createLantern() {
    const lantern = new PointLight(0xffb866, 1.15, 13, 1.4);
    lantern.position.set(0.6, 3, 2.6);
    return lantern;
  }

  #listen() {
    const { signal } = this.#listeners;
    const raycaster = new Raycaster();
    const targets = this.destinations.map(({ target }) => target);
    const placeAt = (event) => {
      const { left, top, width, height } = this.canvas.getBoundingClientRect();
      raycaster.setFromCamera(
        new Vector2(((event.clientX - left) / width) * 2 - 1, 1 - ((event.clientY - top) / height) * 2),
        this.camera,
      );
      return raycaster.intersectObjects(targets)[0]?.object.userData.place ?? null;
    };
    this.canvas.addEventListener('click', (event) => {
      const place = placeAt(event);
      if (place) this.onChoose(place);
    }, { signal });
    this.canvas.addEventListener('pointermove', (event) => {
      const place = event.pointerType === 'mouse' ? placeAt(event) : null;
      this.canvas.style.cursor = place ? 'pointer' : 'default';
      if (place && this.#shot === SHOTS.choice) this.pointTo(place);
    }, { signal });
  }

  #point(place) {
    this.#pointed = place;
    if (!place) {
      this.guide.face(0);
      this.guide.present(true);
      return;
    }
    const { hand } = DESTINATIONS[place];
    this.guide.face(hand ? 0.6 : -0.6);
    this.guide.present(true, hand);
  }

  // ---- Frame loop ----

  #resize = () => {
    const width = this.container.clientWidth || 1;
    const height = this.container.clientHeight || 1;
    const { pixelRatio } = this.#governor;
    this.renderer.setPixelRatio(pixelRatio);
    this.renderer.setSize(width, height, false);
    this.#viewHeight.value = height * pixelRatio;
    this.camera.aspect = width / height;
    // Narrow screens need a wider angle to fit three paths
    this.camera.fov = clamp(48 / Math.sqrt(Math.min(1, this.camera.aspect / 1.3)), 48, 72);
    this.camera.updateProjectionMatrix();
    this.#distance = this.camera.aspect < 1 ? 1.55 : 1;
  };

  #loop = (timestamp) => {
    const elapsed = timestamp - this.#lastFrame;
    this.#lastFrame = timestamp;
    if (this.#governor.measure(elapsed)) this.#resize();
    this.#update(clamp(elapsed / 1000, 0, 0.05), (timestamp - this.#startedAt) / 1000);
    this.renderer.render(this.scene, this.camera);
    this.#frameRequest = requestAnimationFrame(this.#loop);
  };

  #update(dt, now) {
    this.#time.value = this.reducedMotion ? 0 : now;
    this.paths.update(dt, now, this.#pointed);
    this.magic.update(this.#time.value);
    for (const destination of this.destinations) destination.update?.(this.#time.value);

    if (this.#walk) this.#followWay(dt);
    this.guide.update(dt, now, this.#walk ? WALK_SPEED : 0);

    const ease = this.reducedMotion ? 1 : 1 - Math.exp(-dt * this.#pace);
    const { eye } = this.#shot;
    this.#eye.lerp(this.#shot === SHOTS.choice ? eye.clone().multiplyScalar(this.#distance) : eye, ease);
    this.#look.lerp(this.#shot.look, ease);
    this.camera.position.copy(this.#eye);
    if (!this.reducedMotion) this.camera.position.y += Math.sin(now * 0.5) * 0.04;
    this.camera.lookAt(this.#look);
  }

  /** First across the round stone, then along the path, with the camera behind him. */
  #followWay(dt) {
    const walk = this.#walk;
    walk.done += WALK_SPEED * dt;
    const { position } = this.guide;
    const first = walk.way.getPointAt(0);
    const next =
      walk.done < 0
        ? first.multiplyScalar(1 + walk.done / START_STEPS)
        : walk.way.getPointAt(clamp(walk.done / walk.length, 0, 1));
    const dx = next.x - position.x;
    const dz = next.z - position.z;
    const step = Math.hypot(dx, dz);
    if (step > 1e-4) {
      this.guide.face(Math.atan2(dx, dz));
      const back = 3.4 / step;
      this.#shot = {
        eye: new Vector3(next.x - dx * back, 2.5, next.z - dz * back),
        look: new Vector3(next.x + (dx / step) * 3, 1.3, next.z + (dz / step) * 3),
      };
    }
    position.set(next.x, STONE_TOP, next.z);

    if (walk.done / walk.length >= ARRIVE_AT && walk.onArrive) {
      walk.onArrive();
      walk.onArrive = null;
    }
  }
}
