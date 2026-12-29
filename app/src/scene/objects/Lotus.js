import { Group, Mesh, ShaderMaterial, Vector3, Vector4 } from 'three';
import { clamp, TAU, toRadians } from '../../lib/math.js';
import { MOON_DIRECTION } from '../environment.js';
import fragmentShader from '../shaders/petal.frag.glsl?raw';
import vertexShader from '../shaders/petal.vert.glsl?raw';
import { createFlowerHeart } from './createFlowerHeart.js';
import { createPetalGeometry } from './createPetalGeometry.js';

/** Rings from the outside in. Angles are in degrees, `twist` in petals. */
const RINGS = [
  { count: 9, length: 1.08, width: 0.25, baseAngle: 95, tipAngle: 62, twist: 0 },
  { count: 9, length: 1.04, width: 0.26, baseAngle: 79, tipAngle: 40, twist: 0.5 },
  { count: 8, length: 0.97, width: 0.25, baseAngle: 62, tipAngle: 26, twist: 0 },
  { count: 8, length: 0.85, width: 0.23, baseAngle: 46, tipAngle: 16, twist: 0.5 },
  { count: 6, length: 0.66, width: 0.2, baseAngle: 33, tipAngle: 9, twist: 0.1 },
];

/** The flower: word petals around a golden heart. */
export class Lotus {
  group = new Group();
  petals = [];
  #heart = createFlowerHeart();
  #sway = 0;
  #reducedMotion;

  constructor({ time, textures, reducedMotion }) {
    this.#reducedMotion = reducedMotion;
    RINGS.forEach((ring, ringIndex) => this.#addRing(ring, ringIndex, time, textures));
    this.group.add(this.#heart.group);
    this.meshes = this.petals.map((petal) => petal.mesh);
  }

  #addRing(ring, ringIndex, time, textures) {
    const geometry = createPetalGeometry(ring);
    for (let i = 0; i < ring.count; i++) {
      const id = this.petals.length;
      const material = new ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        uniforms: {
          map: { value: textures.forPetal(id) },
          moonDir: { value: MOON_DIRECTION },
          hit: { value: new Vector4(0, 0, -99, 0) },
          phase: { value: id * 1.7 },
          warm: { value: 0 },
          time,
        },
      });
      const mesh = new Mesh(geometry, material);
      mesh.position.z = 0.05;

      const pivot = new Group();
      pivot.rotation.y = ((i + ring.twist + Math.sin(id * 5) * 0.09) / ring.count) * TAU;
      pivot.position.y = 0.07 + ringIndex * 0.012;
      pivot.add(mesh);
      this.group.add(pivot);

      this.petals.push({
        mesh,
        ring: ringIndex,
        closedAngle: toRadians((ring.baseAngle + ring.tipAngle) / 2 + 7 + ringIndex * 1.5),
        phase: id * 1.7,
        lean: Math.sin(id * 3.1) * 0.045,
        nod: 0,
        nodVelocity: 0,
        warmth: 0,
        middle: new Vector3(),
      });
    }
  }

  petalOf(mesh) {
    return this.petals.find((petal) => petal.mesh === mesh);
  }

  /** Light spreads from the touched spot and the petal nods. */
  touch(petal, uv, now) {
    petal.mesh.material.uniforms.hit.value.set(uv.x, uv.y, now, 1);
    petal.nodVelocity += 0.9;
  }

  /** Waves near the flower make all of it sway. */
  rock(x, z, strength) {
    this.#sway = Math.min(1, this.#sway + (strength * 2) / (1 + Math.hypot(x, z) * 2));
  }

  update({ dt, now, openness, hovered }) {
    const still = this.#reducedMotion;
    this.#heart.update(openness);

    this.#sway *= Math.exp(-dt * 0.8);
    if (!still) {
      this.group.rotation.set(
        Math.sin(now * 2.1) * 0.02 * this.#sway + Math.sin(now * 0.6) * 0.006,
        0,
        Math.cos(now * 1.8) * 0.02 * this.#sway + Math.cos(now * 0.5) * 0.006,
      );
    }

    for (const petal of this.petals) {
      // Outer rings open first
      const progress = clamp(openness * 1.3 - petal.ring * 0.07, 0, 1);
      const opened = progress * (2 - progress);

      petal.nodVelocity += (-petal.nod * 38 - petal.nodVelocity * 3.2) * dt;
      petal.nod += petal.nodVelocity * dt;
      petal.warmth += ((hovered === petal ? 1 : 0) - petal.warmth) * Math.min(1, dt * 7);

      const breath = still ? 0 : Math.sin(now * 0.8 + petal.phase) * 0.011;
      petal.mesh.material.uniforms.warm.value = petal.warmth;
      petal.mesh.rotation.x = -petal.closedAngle * (1 - opened) + (petal.lean + breath) * opened + petal.nod * 0.14;
      petal.mesh.scale.setScalar(0.62 + 0.38 * opened);
    }
  }

  /** Petals are translucent, so they have to be drawn from the farthest to the nearest. */
  sortPetals(camera) {
    this.group.updateMatrixWorld(true);
    for (const { mesh, middle } of this.petals) {
      mesh.localToWorld(middle.copy(mesh.geometry.userData.middle));
      mesh.renderOrder = -middle.distanceTo(camera.position);
    }
  }
}
