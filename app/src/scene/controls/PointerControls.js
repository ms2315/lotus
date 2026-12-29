import { clamp } from '../../lib/math.js';

const CLICK_SLOP = 5; // pixels before a press counts as a drag
const HOVER_TRAIL = 45; // pixels between ripples under a moving mouse
const DRAG_TRAIL = 38; // and under a dragged finger
const KEY_STEP = 0.14;

/** Turn, zoom, stir the water and pull the lily pads, by mouse, touch, wheel or keyboard. */
export class PointerControls {
  /** The petal under the mouse, or null. */
  hovered = null;

  #pointers = new Map();
  #moved = 0;
  #pinchGap = 0;
  #trail = [0, 0];
  #listeners = new AbortController();

  /** `scene` provides touchPetal(petal, uv), disturbWater(point, strength) and splash(point, count, force). */
  constructor({ canvas, rig, picker, lilyPads, scene }) {
    Object.assign(this, { canvas, rig, picker, lilyPads, scene });
    const on = (type, handler, options) =>
      canvas.addEventListener(type, handler, { ...options, signal: this.#listeners.signal });
    on('pointerdown', this.#onDown);
    on('pointermove', this.#onMove);
    on('pointerup', this.#onUp);
    on('pointercancel', this.#onUp);
    on('pointerleave', () => (this.hovered = null));
    on('wheel', this.#onWheel, { passive: false });
    on('keydown', this.#onKey);
  }

  dispose() {
    this.#listeners.abort();
  }

  #onDown = (event) => {
    const { clientX: x, clientY: y, pointerId } = event;
    try {
      this.canvas.setPointerCapture(pointerId);
    } catch {
      // The pointer is already gone; the press still counts
    }
    this.canvas.toggleAttribute('data-held', true);
    this.#pointers.set(pointerId, [x, y]);
    this.rig.touch();

    if (this.#pointers.size === 2) {
      this.#pinchGap = this.#pinch().gap;
      this.lilyPads.release();
      return;
    }

    this.#moved = 0;
    this.#trail = [x, y];
    const target = this.picker.pick(x, y);
    if (target?.petal) {
      this.scene.touchPetal(target.petal, target.uv);
    } else if (target?.pad) {
      this.#grab(target.pad, x, y);
    } else if (target?.water) {
      this.scene.disturbWater(target.point, 0.24);
      this.scene.splash(target.point, 18, 1);
    }
  };

  #grab(pad, x, y) {
    const point = this.picker.waterPoint(x, y);
    if (!point) return;
    this.lilyPads.grab(pad, point);
    this.scene.disturbWater(point, 0.1);
  }

  #onMove = (event) => {
    const { clientX: x, clientY: y, pointerId, pointerType } = event;
    const previous = this.#pointers.get(pointerId);
    if (!previous) {
      if (pointerType === 'mouse') this.#hover(x, y);
      return;
    }

    const dx = x - previous[0];
    const dy = y - previous[1];
    this.#pointers.set(pointerId, [x, y]);
    this.#moved += Math.abs(dx) + Math.abs(dy);
    this.rig.touch();

    if (this.#pointers.size === 2) this.#pinchZoom();
    else if (this.#pointers.size === 1) this.#drag(x, y, dx, dy);
  };

  #hover(x, y) {
    const target = this.picker.pick(x, y);
    this.hovered = target?.petal ?? null;
    this.canvas.style.cursor = target?.pad ? 'move' : '';
    if (target?.water && this.#leftTrail(x, y, HOVER_TRAIL)) this.scene.disturbWater(target.point, 0.06);
  }

  #drag(x, y, dx, dy) {
    if (this.lilyPads.isDragging) {
      const point = this.picker.waterPoint(x, y);
      if (point) this.lilyPads.dragTo(point);
      return;
    }
    if (this.#moved > CLICK_SLOP) this.rig.turnByPixels(dx, dy);
    if (!this.#leftTrail(x, y, DRAG_TRAIL)) return;
    const target = this.picker.pick(x, y);
    if (target?.water) {
      this.scene.disturbWater(target.point, 0.13);
      this.scene.splash(target.point, 5, 0.65);
    }
  }

  /** True, and starts a new stretch, once the pointer is far enough from the last ripple. */
  #leftTrail(x, y, distance) {
    if (Math.hypot(x - this.#trail[0], y - this.#trail[1]) <= distance) return false;
    this.#trail = [x, y];
    return true;
  }

  #pinch() {
    const [a, b] = [...this.#pointers.values()];
    return { gap: Math.hypot(a[0] - b[0], a[1] - b[1]), x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 };
  }

  #pinchZoom() {
    const { gap, x, y } = this.#pinch();
    if (this.#pinchGap > 0 && gap > 0) this.#zoomAt(gap / this.#pinchGap, x, y);
    this.#pinchGap = gap;
  }

  #zoomAt(factor, x, y) {
    this.rig.zoomBy(factor, factor > 1 ? this.picker.petalPoint(x, y) : null);
  }

  #onUp = (event) => {
    this.#pointers.delete(event.pointerId);
    if (this.#pointers.size) return;
    this.lilyPads.release();
    this.canvas.toggleAttribute('data-held', false);
  };

  #onWheel = (event) => {
    event.preventDefault();
    const pixels = event.deltaY * (event.deltaMode === 1 ? 30 : 1);
    // Browsers report a trackpad pinch as a wheel with ctrl held
    const speed = event.ctrlKey ? 0.012 : 0.0022;
    this.#zoomAt(Math.exp(-clamp(pixels, -120, 120) * speed), event.clientX, event.clientY);
  };

  #keys = {
    ArrowLeft: () => this.rig.turn(-KEY_STEP, 0),
    ArrowRight: () => this.rig.turn(KEY_STEP, 0),
    ArrowUp: () => this.rig.turn(0, KEY_STEP),
    ArrowDown: () => this.rig.turn(0, -KEY_STEP),
    '+': () => this.rig.zoomBy(1.3, this.picker.flowerPoint()),
    '=': () => this.rig.zoomBy(1.3, this.picker.flowerPoint()),
    '-': () => this.rig.zoomBy(1 / 1.3),
    0: () => this.rig.reset(),
  };

  #onKey = (event) => {
    const action = this.#keys[event.key];
    if (!action) return;
    event.preventDefault();
    action();
  };
}
