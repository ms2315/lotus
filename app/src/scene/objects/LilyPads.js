import { DoubleSide, Mesh, MeshStandardMaterial } from 'three';
import { clamp } from '../../lib/math.js';
import { createLeafTexture } from '../textures/createLeafTexture.js';
import { createLeafGeometry } from './createLeafGeometry.js';

/** [x, z, radius] */
const LAYOUT = [
  [0.98, 0.75, 0.46],
  [-1.05, 0.62, 0.42],
  [0.35, -1.2, 0.5],
  [-0.95, -0.75, 0.36],
  [1.5, -0.45, 0.34],
  [-0.2, 1.45, 0.33],
  [-1.85, -0.1, 0.28],
  [1.95, 0.6, 0.24],
  [-1.5, 1.4, 0.26],
];
const POND_RADIUS = 3.1;

function createMaterial(tone) {
  const map = createLeafTexture(tone);
  return new MeshStandardMaterial({
    map,
    bumpMap: map,
    bumpScale: 0.006,
    roughness: 0.6,
    metalness: 0,
    side: DoubleSide,
  });
}

/** Leaves that drift, bump into each other and can be pulled around. */
export class LilyPads {
  #drag = null;
  #reducedMotion;
  #onWake;

  /** `onWake(x, z, strength)` is called behind a pad that moves fast. */
  constructor({ reducedMotion, onWake }) {
    this.#reducedMotion = reducedMotion;
    this.#onWake = onWake;

    const materials = [0, 0.5, 1].map(createMaterial);
    this.pads = LAYOUT.map(([x, z, radius], i) => ({
      mesh: new Mesh(createLeafGeometry(radius, i), materials[i % 3]),
      x,
      z,
      radius,
      vx: 0,
      vz: 0,
      angle: i * 1.9 + 0.6,
      spin: 0,
      rock: 0,
      phase: i * 2.3,
      sinceWake: 0,
    }));
    this.meshes = this.pads.map((pad) => pad.mesh);
  }

  padOf(mesh) {
    return this.pads.find((pad) => pad.mesh === mesh);
  }

  get isDragging() {
    return this.#drag !== null;
  }

  grab(pad, point) {
    this.#drag = { pad, offsetX: pad.x - point.x, offsetZ: pad.z - point.z, x: pad.x, z: pad.z };
    pad.rock = 0.09;
  }

  dragTo(point) {
    this.#drag.x = point.x + this.#drag.offsetX;
    this.#drag.z = point.z + this.#drag.offsetZ;
  }

  release() {
    this.#drag = null;
  }

  /** A wave from (x, z) pushes the pads away and rocks them. */
  push(x, z, strength) {
    for (const pad of this.pads) {
      const dx = pad.x - x;
      const dz = pad.z - z;
      const distance = Math.hypot(dx, dz) + 0.05;
      const force = (strength * 1.5) / (1 + distance * distance * 5);
      pad.vx += (dx / distance) * force;
      pad.vz += (dz / distance) * force;
      pad.rock = Math.min(0.12, pad.rock + (strength * 0.35) / (1 + distance * 2));
    }
  }

  update(dt, now) {
    for (const pad of this.pads) {
      this.#followDrag(pad, dt);
      this.#keepInPond(pad, dt);
      this.#collide(pad, dt);
      this.#move(pad, dt, now);
      this.#leaveWake(pad, dt);
      this.#pose(pad, now);
    }
  }

  #followDrag(pad, dt) {
    if (this.#drag?.pad !== pad) return;
    const grip = Math.min(1, dt * 10);
    pad.vx += (clamp((this.#drag.x - pad.x) * 9, -4, 4) - pad.vx) * grip;
    pad.vz += (clamp((this.#drag.z - pad.z) * 9, -4, 4) - pad.vz) * grip;
  }

  /** Off the flower stem and inside the pond. */
  #keepInPond(pad, dt) {
    const distance = Math.hypot(pad.x, pad.z) || 0.01;
    const inner = 0.22 + pad.radius * 0.85;
    let force = 0;
    if (distance < inner) force = (inner - distance) * 14 * dt;
    else if (distance > POND_RADIUS) force = -(distance - POND_RADIUS) * 5 * dt;
    pad.vx += (pad.x / distance) * force;
    pad.vz += (pad.z / distance) * force;
  }

  #collide(pad, dt) {
    for (const other of this.pads) {
      if (other === pad) continue;
      const dx = pad.x - other.x;
      const dz = pad.z - other.z;
      const distance = Math.hypot(dx, dz) || 0.01;
      const overlap = (pad.radius + other.radius) * 0.97 - distance;
      if (overlap <= 0) continue;
      const force = overlap * 16 * dt;
      pad.vx += (dx / distance) * force;
      pad.vz += (dz / distance) * force;
      pad.spin += overlap * dt * 1.5;
    }
  }

  #move(pad, dt, now) {
    if (!this.#reducedMotion) {
      pad.vx += Math.sin(now * 0.23 + pad.phase) * 0.006 * dt;
      pad.vz += Math.cos(now * 0.19 + pad.phase) * 0.006 * dt;
    }
    const drag = Math.exp(-dt * 1.3);
    pad.vx *= drag;
    pad.vz *= drag;
    pad.spin = (pad.spin + (pad.vx * 0.12 - pad.vz * 0.08) * dt) * drag;
    pad.x += pad.vx * dt;
    pad.z += pad.vz * dt;
    pad.angle += pad.spin * dt;
    pad.rock *= Math.exp(-dt * 0.9);
  }

  #leaveWake(pad, dt) {
    const speed = Math.hypot(pad.vx, pad.vz);
    pad.sinceWake += speed * dt;
    if (pad.sinceWake <= 0.2 || speed <= 0.12) return;
    pad.sinceWake = 0;
    const back = (pad.radius * 0.7) / speed;
    this.#onWake(pad.x - pad.vx * back, pad.z - pad.vz * back, Math.min(0.16, speed * 0.12));
  }

  #pose(pad, now) {
    const idle = this.#reducedMotion ? 0 : 1;
    pad.mesh.position.set(pad.x, 0.022 + Math.sin(now * 0.9 + pad.phase) * 0.004 * idle, pad.z);
    pad.mesh.rotation.set(
      Math.sin(now * 3.1 + pad.phase) * pad.rock + Math.sin(now * 0.8 + pad.phase) * 0.008 * idle + pad.vz * 0.05,
      pad.angle,
      Math.cos(now * 2.7 + pad.phase) * pad.rock - pad.vx * 0.05,
      'XZY',
    );
  }
}
