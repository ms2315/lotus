import { PerspectiveCamera, Vector3 } from 'three';
import { clamp, TAU } from '../../lib/math.js';
import { WALLS } from '../plan.js';

const DISTANCE = 4.2;
const EYE = 1.55;
const MARGIN = 0.3; // kept free between the camera and a wall

/** How far a ray on the floor plan gets, 0 to 1, before it enters a wall. */
function freeShare(x, z, dx, dz) {
  let free = 1;
  for (const wall of WALLS) {
    let enter = 0;
    let leave = 1;
    for (const [at, delta, lo, hi] of [
      [x, dx, wall.x0 - MARGIN, wall.x1 + MARGIN],
      [z, dz, wall.z0 - MARGIN, wall.z1 + MARGIN],
    ]) {
      if (Math.abs(delta) < 1e-6) {
        if (at < lo || at > hi) leave = -1;
        continue;
      }
      const a = (lo - at) / delta;
      const b = (hi - at) / delta;
      enter = Math.max(enter, Math.min(a, b));
      leave = Math.min(leave, Math.max(a, b));
    }
    if (enter < leave) free = Math.min(free, enter);
  }
  return free;
}

/** Follows the guide from behind, and steps in front of a piece when he presents one. */
export class VisitorCamera {
  camera = new PerspectiveCamera(50, 1, 0.1, 60);
  yaw = 0;
  #pitch = 0.16;
  #reach = 1;
  #share = 0; // 0 follows, 1 looks at the piece
  #focused = false;
  #eye = new Vector3();
  #target = new Vector3();
  #focusEye = new Vector3();
  #focusTarget = new Vector3();
  #goalEye = new Vector3();
  #goalTarget = new Vector3();
  #sinceLook = Infinity;

  setSize(width, height) {
    this.camera.aspect = width / height;
    this.camera.fov = width < height ? 62 : 50;
    this.camera.updateProjectionMatrix();
  }

  /** Drag, in pixels. */
  look(dx, dy) {
    this.yaw -= dx * 0.005;
    this.#pitch = clamp(this.#pitch + dy * 0.003, -0.1, 0.45);
    this.#sinceLook = 0;
  }

  /** Looks from `eye` at `target`; `immediate` skips the glide. */
  focus(eye, target, immediate = false) {
    this.#goalEye.copy(eye);
    this.#goalTarget.copy(target);
    if (this.#share < 0.05 || immediate) {
      this.#focusEye.copy(eye);
      this.#focusTarget.copy(target);
    }
    if (immediate) this.#share = 1;
    this.#focused = true;
    // Where the follow view will pick up again
    this.yaw = Math.atan2(eye.x - target.x, eye.z - target.z);
  }

  release() {
    this.#focused = false;
  }

  update(dt, guide, isWalking) {
    const ease = (rate) => 1 - Math.exp(-dt * rate);
    this.#sinceLook += dt;

    // Drift round behind him while he walks, unless the visitor is looking around
    if (isWalking && this.#sinceLook > 1.2) {
      const behind = guide.heading + Math.PI;
      const difference = ((((behind - this.yaw + Math.PI) % TAU) + TAU) % TAU) - Math.PI;
      this.yaw += difference * ease(1.8);
    }

    const { x, z } = guide.position;
    const flat = Math.cos(this.#pitch) * DISTANCE;
    const dx = Math.sin(this.yaw) * flat;
    const dz = Math.cos(this.yaw) * flat;
    const free = Math.max(0.22, freeShare(x, z, dx, dz));
    this.#reach = free < this.#reach ? free : this.#reach + (free - this.#reach) * ease(3);

    this.#eye.set(x + dx * this.#reach, EYE + 0.25 + Math.sin(this.#pitch) * DISTANCE * this.#reach, z + dz * this.#reach);
    this.#target.set(x, EYE - 0.1, z);

    this.#share += ((this.#focused ? 1 : 0) - this.#share) * ease(this.#focused ? 2.6 : 3.4);
    this.#focusEye.lerp(this.#goalEye, ease(3));
    this.#focusTarget.lerp(this.#goalTarget, ease(3));
    this.#eye.lerp(this.#focusEye, this.#share);
    this.#target.lerp(this.#focusTarget, this.#share);

    this.camera.position.copy(this.#eye);
    this.camera.lookAt(this.#target);
  }
}
