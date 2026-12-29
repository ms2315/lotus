import { Raycaster, Vector2 } from 'three';

const TAP_SLOP = 8;
const KEYS = {
  ArrowUp: [0, 1],
  ArrowDown: [0, -1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  KeyW: [0, 1],
  KeyS: [0, -1],
  KeyA: [-1, 0],
  KeyD: [1, 0],
};

/** Taps, drags and keys. Reports what was tapped and which way the keys point. */
export class MuseumInput {
  #held = new Set();
  #pointer = null;
  #raycaster = new Raycaster();
  #listeners = new AbortController();

  /** `targets()` lists tappable objects; `onTap(hit)` gets the nearest one. */
  constructor({ canvas, view, targets, onTap }) {
    Object.assign(this, { canvas, view, targets, onTap });
    const { signal } = this.#listeners;
    canvas.addEventListener('pointerdown', this.#onDown, { signal });
    canvas.addEventListener('pointermove', this.#onMove, { signal });
    canvas.addEventListener('pointerup', this.#onUp, { signal });
    canvas.addEventListener('pointercancel', () => (this.#pointer = null), { signal });
    canvas.addEventListener('keydown', this.#onKeyDown, { signal });
    canvas.addEventListener('blur', () => this.#held.clear(), { signal });
    window.addEventListener('keyup', (event) => this.#held.delete(event.code), { signal });
  }

  dispose() {
    this.#listeners.abort();
  }

  /** Walking direction on the floor as seen by the camera, or null. */
  get steer() {
    let right = 0;
    let ahead = 0;
    for (const code of this.#held) {
      right += KEYS[code][0];
      ahead += KEYS[code][1];
    }
    const length = Math.hypot(right, ahead);
    if (!length) return null;
    const { yaw } = this.view;
    return {
      x: (Math.cos(yaw) * right - Math.sin(yaw) * ahead) / length,
      z: (-Math.sin(yaw) * right - Math.cos(yaw) * ahead) / length,
    };
  }

  #onDown = (event) => {
    if (this.#pointer) return;
    try {
      this.canvas.setPointerCapture(event.pointerId);
    } catch {
      // The pointer is already gone
    }
    this.#pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: 0 };
  };

  #onMove = (event) => {
    const pointer = this.#pointer;
    if (pointer?.id !== event.pointerId) return;
    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.moved += Math.abs(dx) + Math.abs(dy);
    if (pointer.moved > TAP_SLOP) this.view.look(dx, dy);
  };

  #onUp = (event) => {
    const pointer = this.#pointer;
    if (pointer?.id !== event.pointerId) return;
    this.#pointer = null;
    if (pointer.moved > TAP_SLOP) return;
    const { left, top, width, height } = this.canvas.getBoundingClientRect();
    this.#raycaster.setFromCamera(
      new Vector2(((event.clientX - left) / width) * 2 - 1, 1 - ((event.clientY - top) / height) * 2),
      this.view.camera,
    );
    const [hit] = this.#raycaster.intersectObjects(this.targets(), true);
    if (hit) this.onTap(hit);
  };

  #onKeyDown = (event) => {
    if (!KEYS[event.code] || event.ctrlKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    this.#held.add(event.code);
  };
}
