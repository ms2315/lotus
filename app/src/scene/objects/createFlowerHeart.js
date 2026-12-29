import {
  CylinderGeometry,
  Group,
  InstancedMesh,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  SphereGeometry,
} from 'three';
import { clamp } from '../../lib/math.js';

const GOLDEN_ANGLE = 2.4;
const SEEDS = 19;
const STAMENS = 130;

function createStamens(material) {
  const filaments = new InstancedMesh(new CylinderGeometry(0.0025, 0.0035, 0.24, 5), material, STAMENS);
  const anthers = new InstancedMesh(new SphereGeometry(0.009, 8, 6).scale(1, 2.4, 1), material, STAMENS);
  const placer = new Object3D();

  for (let i = 0; i < STAMENS; i++) {
    const angle = i * GOLDEN_ANGLE;
    const lean = 0.25 + (0.4 * (i % 7)) / 7;
    placer.rotation.set(0, -angle, -lean, 'YXZ');
    for (const [mesh, along] of [
      [filaments, 0.12],
      [anthers, 0.24],
    ]) {
      const out = 0.09 + Math.sin(lean) * along;
      placer.position.set(Math.cos(angle) * out, 0.1 + Math.cos(lean) * along, Math.sin(angle) * out);
      placer.updateMatrix();
      mesh.setMatrixAt(i, placer.matrix);
    }
  }

  filaments.frustumCulled = anthers.frustumCulled = false;
  return [filaments, anthers];
}

/** Seed pod, seeds and golden stamens. */
export function createFlowerHeart() {
  const group = new Group();
  const gold = new MeshStandardMaterial({
    color: 0xf0b429,
    emissive: 0xb06a00,
    emissiveIntensity: 0.75,
    roughness: 0.5,
  });

  const pod = new Mesh(
    new CylinderGeometry(0.13, 0.055, 0.2, 40),
    new MeshStandardMaterial({ color: 0x9aa23c, emissive: 0x5a5a10, emissiveIntensity: 0.55, roughness: 0.6 }),
  );
  pod.position.y = 0.2;
  group.add(pod);

  const seedGeometry = new SphereGeometry(0.015, 18, 12);
  for (let i = 0; i < SEEDS; i++) {
    const angle = i * GOLDEN_ANGLE;
    const out = 0.026 * Math.sqrt(i);
    const seed = new Mesh(seedGeometry, gold);
    seed.position.set(Math.cos(angle) * out, 0.3, Math.sin(angle) * out);
    group.add(seed);
  }

  const stamens = createStamens(gold);
  group.add(...stamens);

  return {
    group,
    update(openness) {
      pod.visible = openness > 0.1;
      for (const mesh of stamens) {
        mesh.visible = openness > 0.1;
        mesh.scale.setScalar(clamp(openness * 1.4 - 0.1, 0.01, 1));
      }
    },
  };
}
