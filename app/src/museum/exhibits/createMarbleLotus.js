import { Group, Mesh, MeshStandardMaterial } from 'three';
import { TAU } from '../../lib/math.js';
import { createFlowerHeart } from '../../scene/objects/createFlowerHeart.js';
import { createPetalGeometry } from '../../scene/objects/createPetalGeometry.js';
import { createPlinth } from './createStatue.js';

const RINGS = [
  { count: 9, length: 1.08, width: 0.25, baseAngle: 92, tipAngle: 60 },
  { count: 9, length: 1, width: 0.26, baseAngle: 74, tipAngle: 38 },
  { count: 8, length: 0.9, width: 0.25, baseAngle: 55, tipAngle: 22 },
  { count: 7, length: 0.72, width: 0.22, baseAngle: 38, tipAngle: 10 },
];

/** The flower from the pond, carved in white stone. */
export function createMarbleLotus() {
  const marble = new MeshStandardMaterial({ color: 0xfffaf2, roughness: 0.35 });
  const flower = new Group();

  RINGS.forEach((ring, ringIndex) => {
    const geometry = createPetalGeometry(ring);
    for (let i = 0; i < ring.count; i++) {
      const pivot = new Group();
      pivot.rotation.y = ((i + ringIndex * 0.5) / ring.count) * TAU;
      const petal = new Mesh(geometry, marble);
      petal.position.set(0, ringIndex * 0.012, 0.05);
      petal.castShadow = petal.receiveShadow = true;
      pivot.add(petal);
      flower.add(pivot);
    }
  });
  const heart = createFlowerHeart();
  heart.update(1);
  flower.add(heart.group);
  flower.position.y = 1;

  const group = new Group();
  group.add(createPlinth(0.95, 0.85), flower);
  return { group };
}
