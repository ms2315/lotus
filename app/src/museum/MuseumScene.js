import {
  BoxGeometry,
  Color,
  DirectionalLight,
  Frustum,
  HemisphereLight,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  PCFSoftShadowMap,
  Scene,
  sRGBEncoding,
  Vector3,
  WebGLRenderer,
} from 'three';
import { EXHIBITS } from '../content/museum.js';
import { clamp } from '../lib/math.js';
import { disposeTree } from '../scene/disposeTree.js';
import { QualityGovernor } from '../scene/quality.js';
import { createBuilding } from './building/createBuilding.js';
import { createMagic } from './building/createMagic.js';
import { MuseumInput } from './controls/MuseumInput.js';
import { VisitorCamera } from './controls/VisitorCamera.js';
import { Walker } from './controls/Walker.js';
import { createExhibit } from './exhibits/createExhibit.js';
import { Guide } from './people/Guide.js';
import { ENTRANCE, PLACES } from './plan.js';
import { toLinearColors } from './toLinearColors.js';

const SUN = new Vector3(3, 7, 4);
const PAINT_EVERY = 1 / 30; // seconds between two frames of one picture
const INTRO_EYE = new Vector3(0.35, 1.55, ENTRANCE.z + 2.7);

/** The museum. Like LotusScene it owns its renderer and frame loop and knows nothing about React. */
export class MuseumScene {
  #time = { value: 0 };
  #viewHeight = { value: 600 };
  #startedAt = performance.now();
  #lastFrame = performance.now();
  #frameRequest = 0;
  #governor = new QualityGovernor();
  #disposed = false;
  #wantedRoom = null;
  #sight = new Frustum();
  #pieces = new Map(); // id -> { exhibit, place, target, piece }

  /** `onArrive(id)` is called at a piece, `onLeave()` when he walks on. */
  constructor({ canvas, container, reducedMotion, onArrive, onLeave }) {
    Object.assign(this, { container, reducedMotion, onArrive, onLeave });

    this.renderer = new WebGLRenderer({ canvas, antialias: true });
    this.renderer.outputEncoding = sRGBEncoding;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFSoftShadowMap;

    this.scene = new Scene();
    this.scene.background = new Color(0x2a2230).convertSRGBToLinear();
    this.#createLight();
    this.building = createBuilding(this.#time);
    this.scene.add(toLinearColors(this.building.group));

    this.magic = createMagic({ time: this.#time, viewHeight: this.#viewHeight });
    this.scene.add(toLinearColors(this.magic.group));

    this.guide = new Guide();
    this.guide.position.set(ENTRANCE.x, 0, ENTRANCE.z);
    this.scene.add(toLinearColors(this.guide.group));
    this.walker = new Walker(this.guide);
    this.view = new VisitorCamera();
    this.input = new MuseumInput({
      canvas,
      view: this.view,
      targets: () => [this.building.floor, this.building.walls, ...this.#targets()],
      onTap: this.#onTap,
    });

    this.#hangExhibits();
    this.#greet();

    this.#resize();
    this.resizeObserver = new ResizeObserver(this.#resize);
    this.resizeObserver.observe(container);
    this.#frameRequest = requestAnimationFrame(this.#loop);
  }

  // ---- Called by the page ----

  /** Walks to a piece and presents it. Its room is loaded next. */
  visit(id) {
    const entry = this.#pieces.get(id);
    this.#wantedRoom = entry.exhibit.room;
    this.#leave();
    this.walker.goTo(entry.stand, () => this.#present(entry));
  }

  /** Ends the greeting and hands the walk over to the visitor. */
  walkFreely() {
    this.#leave();
  }

  dispose() {
    this.#disposed = true;
    cancelAnimationFrame(this.#frameRequest);
    this.resizeObserver.disconnect();
    this.input.dispose();
    for (const { piece } of this.#pieces.values()) piece?.dispose?.();
    disposeTree(this.scene);
    this.renderer.dispose();
  }

  // ---- Setting up ----

  #createLight() {
    this.scene.add(new HemisphereLight(0xffe6cc, 0x7a6470, 0.84));
    this.sun = new DirectionalLight(0xffd9a0, 0.5);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1024, 1024);
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.03;
    Object.assign(this.sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 0.5, far: 22 });
    this.scene.add(this.sun, this.sun.target);
  }

  #hangExhibits() {
    const taken = {};
    const invisible = new MeshBasicMaterial({ visible: false });

    for (const exhibit of EXHIBITS) {
      const index = (taken[exhibit.room] = (taken[exhibit.room] ?? -1) + 1);
      const { x, z, facing } = PLACES[exhibit.room][index];
      const ahead = { x: Math.sin(facing), z: Math.cos(facing) };
      const right = { x: ahead.z, z: -ahead.x };
      const isLotus = exhibit.room === 'hall';
      const at = (forward, sideways, y) =>
        new Vector3(x + ahead.x * forward + right.x * sideways, y, z + ahead.z * forward + right.z * sideways);

      // A simple block to tap, there before the picture has loaded
      const target = new Mesh(new BoxGeometry(2, 2.8, 0.7), invisible);
      target.position.set(x, 1.5, z);
      target.rotation.y = facing;
      target.userData.exhibit = exhibit.id;
      this.scene.add(target);

      const entry = {
        exhibit,
        facing,
        target,
        piece: null,
        stand: at(isLotus ? 1.5 : 1.35, isLotus ? 1.95 : 1.5, 0),
        eye: at(isLotus ? 5.4 : 4.8, 0.2, isLotus ? 1.9 : 1.65),
        look: at(0, 0.2, isLotus ? 0.95 : 1.3),
      };
      this.#pieces.set(exhibit.id, entry);
    }
    this.#loadPieces();
  }

  /** One after the other, with a pause between them, so that walking stays smooth. */
  async #loadPieces() {
    const context = { time: this.#time, viewHeight: this.#viewHeight, reducedMotion: this.reducedMotion };
    const waiting = [...this.#pieces.values()];
    while (waiting.length) {
      const next = waiting.findIndex(({ exhibit }) => exhibit.room === this.#wantedRoom);
      const [entry] = waiting.splice(Math.max(0, next), 1);
      const { exhibit, target, facing } = entry;
      try {
        const piece = await createExhibit(exhibit, context);
        if (this.#disposed) {
          piece.dispose?.();
          disposeTree(piece.group);
          return;
        }
        piece.group.position.set(target.position.x, 0, target.position.z);
        piece.group.rotation.y = facing;
        this.scene.add(toLinearColors(piece.group));
        entry.piece = piece;
      } catch (error) {
        console.warn(`"${exhibit.title}" could not be shown.`, error);
      }
      await new Promise((resolve) => setTimeout(resolve, 30));
      if (this.#disposed) return;
    }
  }

  #targets() {
    return [...this.#pieces.values()].map(({ target }) => target);
  }

  #greet() {
    this.guide.present(true);
    this.view.focus(INTRO_EYE, new Vector3(0, 1.25, ENTRANCE.z), true);
  }

  // ---- Walking ----

  #onTap = ({ object, point }) => {
    if (object.userData.exhibit) {
      this.visit(object.userData.exhibit);
    } else if (object === this.building.floor) {
      this.#leave();
      this.walker.goTo(point);
    }
  };

  #present({ exhibit, facing, eye, look }) {
    // Half towards the piece, half towards the visitor
    this.guide.face(facing - 0.55);
    this.guide.present(true);
    this.view.focus(eye, look);
    this.onArrive(exhibit.id);
  }

  #leave() {
    this.guide.present(false);
    this.view.release();
    this.onLeave();
  }

  // ---- Frame loop ----

  #resize = () => {
    const width = this.container.clientWidth || 1;
    const height = this.container.clientHeight || 1;
    this.renderer.setPixelRatio(this.#governor.pixelRatio);
    this.renderer.setSize(width, height, false);
    this.view.setSize(width, height);
    this.#viewHeight.value = height * this.#governor.pixelRatio;
  };

  #loop = (timestamp) => {
    const elapsed = timestamp - this.#lastFrame;
    this.#lastFrame = timestamp;
    if (this.#governor.measure(elapsed)) this.#resize();
    this.#update(clamp(elapsed / 1000, 0, 0.05), (timestamp - this.#startedAt) / 1000);
    this.renderer.render(this.scene, this.view.camera);
    this.#frameRequest = requestAnimationFrame(this.#loop);
  };

  /** Repaints one moving picture per frame: the one in sight that has waited longest, near ones first. */
  #paintOne(now) {
    const { camera } = this.view;
    camera.updateMatrixWorld();
    this.#sight.setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    let next = null;
    let most = 0;
    for (const entry of this.#pieces.values()) {
      const waited = now - (entry.paintedAt ?? -1);
      if (!entry.piece?.repaint || waited < PAINT_EVERY || !this.#sight.intersectsObject(entry.target)) continue;
      const urgency = waited * entry.piece.interest(camera);
      if (urgency > most) [next, most] = [entry, urgency];
    }
    if (!next) return;
    next.piece.repaint(now);
    next.paintedAt = now;
  }

  #update(dt, now) {
    this.#time.value = this.reducedMotion ? 0 : now;

    const { steer } = this.input;
    if (steer && !this.wasSteering) this.#leave();
    this.wasSteering = Boolean(steer);

    this.magic.update(this.#time.value, this.view.camera);
    this.walker.update(dt, steer);
    this.guide.update(dt, now, this.walker.speed);
    this.view.update(dt, this.guide, this.walker.speed > 0);
    for (const { piece } of this.#pieces.values()) piece?.update?.(this.#time.value, this.view.camera);
    if (!this.reducedMotion) this.#paintOne(now);

    // Shadows are drawn in a small area that moves with him
    this.sun.target.position.copy(this.guide.position);
    this.sun.position.copy(this.guide.position).add(SUN);
  }
}
