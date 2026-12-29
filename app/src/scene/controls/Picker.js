import { Plane, Raycaster, Vector2, Vector3 } from 'three';

const REACH = 14;
const SURFACE = new Plane(new Vector3(0, 1, 0), 0);

/** Finds what lies under a point of the canvas, given in CSS pixels. */
export class Picker {
  #raycaster = new Raycaster();
  #pointer = new Vector2();
  #width = 1;
  #height = 1;

  constructor({ camera, lotus, lilyPads }) {
    this.camera = camera;
    this.lotus = lotus;
    this.lilyPads = lilyPads;
  }

  setSize(width, height) {
    this.#width = width;
    this.#height = height;
  }

  /** Returns { petal, uv, point }, { pad, point }, { water: true, point } or null. */
  pick(x, y) {
    this.#aim(x, y);
    const [petalHit] = this.#raycaster.intersectObjects(this.lotus.meshes);
    const [padHit] = this.#raycaster.intersectObjects(this.lilyPads.meshes);
    if (petalHit && (!padHit || petalHit.distance < padHit.distance)) {
      return { petal: this.lotus.petalOf(petalHit.object), uv: petalHit.uv, point: petalHit.point };
    }
    if (padHit) return { pad: this.lilyPads.padOf(padHit.object), point: padHit.point };
    const point = this.#surfacePoint();
    return point && { water: true, point };
  }

  petalPoint(x, y) {
    this.#aim(x, y);
    return this.#raycaster.intersectObjects(this.lotus.meshes)[0]?.point ?? null;
  }

  waterPoint(x, y) {
    this.#aim(x, y);
    return this.#surfacePoint();
  }

  /** The middle of the flower on screen, used by the zoom button and keys. */
  flowerPoint() {
    return this.petalPoint(this.#width / 2, this.#height * 0.45);
  }

  #aim(x, y) {
    this.#pointer.set((x / this.#width) * 2 - 1, 1 - (y / this.#height) * 2);
    this.#raycaster.setFromCamera(this.#pointer, this.camera);
  }

  #surfacePoint() {
    const point = this.#raycaster.ray.intersectPlane(SURFACE, new Vector3());
    return point && point.distanceTo(this.camera.position) < REACH ? point : null;
  }
}
