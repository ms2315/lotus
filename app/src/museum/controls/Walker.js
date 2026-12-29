import { clamp } from '../../lib/math.js';
import { DOORWAYS, HALF_LENGTH, HALF_WIDTH, OBSTACLES, roomAt, WALLS } from '../plan.js';

const SPEED = 2.7; // metres per second
const RADIUS = 0.42;
const STUCK_AFTER = 1.2; // seconds without getting closer

/** Moves the guide through the museum, by path or by direct steering, without crossing walls. */
export class Walker {
  speed = 0;
  #path = [];
  #onArrive = null;
  #best = Infinity;
  #stalled = 0;

  constructor(guide) {
    this.guide = guide;
  }

  get isWalking() {
    return this.#path.length > 0;
  }

  /** Walks to a point, through the doorways when it is in another room. */
  goTo(point, onArrive = null) {
    const { x, z } = this.guide.position;
    const target = {
      x: clamp(point.x, -HALF_WIDTH + 0.6, HALF_WIDTH - 0.6),
      z: clamp(point.z, -HALF_LENGTH + 0.6, HALF_LENGTH - 0.6),
    };
    const from = roomAt(x, z);
    const to = roomAt(target.x, target.z);
    this.#path = from === to ? [target] : [...this.#throughDoor(from, -1), ...this.#throughDoor(to, 1), target];
    this.#onArrive = onArrive;
    this.#nextLeg();
  }

  stop() {
    this.#path = [];
    this.#onArrive = null;
  }

  /** Two points either side of a room's door, in walking order. */
  #throughDoor(room, direction) {
    const door = DOORWAYS.find((candidate) => candidate.room === room);
    if (!door) return [];
    const points = [-1, 1].map((side) => ({ x: door.x + Math.sign(door.x) * side * 1.1, z: door.z }));
    return direction > 0 ? points : points.reverse();
  }

  #nextLeg() {
    this.#best = Infinity;
    this.#stalled = 0;
  }

  /** `steer` is a direction { x, z } from the keyboard, or null. */
  update(dt, steer) {
    const { position } = this.guide;
    let direction = steer;
    let step = SPEED * dt;

    if (steer) {
      this.stop();
    } else if (this.#path.length) {
      const [target] = this.#path;
      const dx = target.x - position.x;
      const dz = target.z - position.z;
      const distance = Math.hypot(dx, dz);

      this.#stalled = distance < this.#best - 0.01 ? 0 : this.#stalled + dt;
      this.#best = Math.min(this.#best, distance);

      if (distance < 0.08 || this.#stalled > STUCK_AFTER) {
        this.#path.shift();
        this.#nextLeg();
        if (!this.#path.length) {
          const arrived = this.#onArrive;
          this.stop();
          this.speed = 0;
          arrived?.();
        }
        return;
      }
      direction = { x: dx / distance, z: dz / distance };
      step = Math.min(step, distance);
    }

    this.speed = direction ? SPEED : 0;
    if (!direction) return;
    position.x += direction.x * step;
    position.z += direction.z * step;
    this.#goRound(direction, step);
    this.#keepOutOfWalls();
    this.guide.face(Math.atan2(direction.x, direction.z));
  }

  /** Slides along plinths instead of stopping in front of them. */
  #goRound(direction, step) {
    const { position } = this.guide;
    for (const { x, z, radius } of OBSTACLES) {
      const dx = position.x - x;
      const dz = position.z - z;
      const distance = Math.hypot(dx, dz) || 0.001;
      const clear = radius + RADIUS * 0.5;
      if (distance >= clear) continue;
      const nx = dx / distance;
      const nz = dz / distance;
      const side = direction.x * -nz + direction.z * nx >= 0 ? 1 : -1;
      position.x = x + nx * clear - nz * side * step * 0.8;
      position.z = z + nz * clear + nx * side * step * 0.8;
    }
  }

  #keepOutOfWalls() {
    const { position } = this.guide;
    for (const { x0, x1, z0, z1 } of WALLS) {
      const dx = position.x - clamp(position.x, x0, x1);
      const dz = position.z - clamp(position.z, z0, z1);
      const distance = Math.hypot(dx, dz);
      if (distance >= RADIUS || distance === 0) continue;
      position.x += (dx / distance) * (RADIUS - distance);
      position.z += (dz / distance) * (RADIUS - distance);
    }
  }
}
