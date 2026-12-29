import { PerspectiveCamera } from 'three';
import { clamp, TAU } from '../../lib/math.js';

const HOME = { yaw: 0.35, pitch: 0.21, zoom: 1, x: 0, y: 0.36, z: 0 };
const AXES = ['x', 'y', 'z'];
const MIN_PITCH = 0.05;
const MAX_PITCH = 1.5;
const MAX_ZOOM = 9;
const IDLE_MS = 6000;

/** Orbits the flower. Input moves the goal, and the camera eases after it. */
export class CameraRig {
  camera = new PerspectiveCamera(38, 1, 0.1, 60);
  #now = { ...HOME, yaw: -0.1, pitch: 0.15 };
  #goal = { ...HOME, yaw: 0.2, pitch: 0.15 };
  #distance = 3;
  #shift = 0.15; // moves the picture up while the gate covers the lower half
  #width = 1;
  #height = 1;
  #lastInput = -1e9;

  get zoom() {
    return this.#now.zoom;
  }

  setSize(width, height) {
    this.#width = width;
    this.#height = height;
    this.camera.aspect = width / height;
    this.#distance = Math.max(3.6, 1.22 / (0.344 * this.camera.aspect));
  }

  /** Call on any input to pause the idle turning. */
  touch() {
    this.#lastInput = performance.now();
  }

  turn(yaw, pitch) {
    this.#goal.yaw += yaw;
    this.#goal.pitch = clamp(this.#goal.pitch + pitch, MIN_PITCH, MAX_PITCH);
    this.touch();
  }

  /** Turning by drag slows down when close. */
  turnByPixels(dx, dy) {
    const scale = 0.0062 / Math.sqrt(this.#goal.zoom);
    this.turn(-dx * scale, dy * scale);
  }

  /** Zooming in closes in on `focus`; zooming out drifts back to the whole flower. */
  zoomBy(factor, focus = null) {
    const goal = this.#goal;
    const zoom = clamp(goal.zoom * factor, 1, MAX_ZOOM);
    if (zoom > goal.zoom && focus) {
      const share = 1 - goal.zoom / zoom;
      for (const axis of AXES) goal[axis] += (focus[axis] - goal[axis]) * share;
    } else if (zoom < goal.zoom) {
      const left = goal.zoom > 1 ? (zoom - 1) / (goal.zoom - 1) : 0;
      for (const axis of AXES) goal[axis] = HOME[axis] + (goal[axis] - HOME[axis]) * left;
    }
    goal.zoom = zoom;
    this.touch();
  }

  reset() {
    // Back to the front by the shortest way round
    const turns = Math.round((this.#goal.yaw - HOME.yaw) / TAU);
    Object.assign(this.#goal, HOME, { yaw: HOME.yaw + turns * TAU });
    this.touch();
  }

  faceFront() {
    this.#goal.yaw = HOME.yaw;
    this.#goal.pitch = HOME.pitch;
  }

  update({ dt, timestamp, unlocked, slow, autoTurn }) {
    const now = this.#now;
    const goal = this.#goal;

    if (autoTurn && timestamp - this.#lastInput > IDLE_MS && goal.zoom < 1.05) goal.yaw += dt * 0.07;

    const ease = 1 - Math.exp(-dt * (slow ? 1.1 : 9));
    for (const key in now) now[key] += (goal[key] - now[key]) * ease;
    this.#shift += ((unlocked ? -0.05 : 0.15) - this.#shift) * Math.min(1, dt * 1.2);

    const { camera } = this;
    const flat = Math.cos(now.pitch) * this.#distance;
    camera.position.set(
      now.x + Math.sin(now.yaw) * flat,
      now.y + Math.sin(now.pitch) * this.#distance,
      now.z + Math.cos(now.yaw) * flat,
    );
    camera.lookAt(now.x, now.y, now.z);
    camera.zoom = now.zoom;
    camera.setViewOffset(
      this.#width,
      this.#height,
      0,
      this.#height * this.#shift,
      this.#width,
      this.#height,
    );
    camera.updateMatrixWorld();
  }
}
