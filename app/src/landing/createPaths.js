import { CylinderGeometry, Group, Mesh, MeshStandardMaterial } from 'three';
import { clamp } from '../lib/math.js';
import { createWay, DESTINATIONS, START_RADIUS } from './map.js';

const STONES = 8;
const RISE = 0.9; // seconds one stone needs to come up
const TOP = 0.1; // height of the stones above the water

export const STONE_TOP = TOP;

/** Stepping stones that rise out of the water one after the other, and glow when pointed at. */
export function createPaths({ settled }) {
  const group = new Group();
  const plaza = new Group();
  const pale = new MeshStandardMaterial({ color: 0x9a94a0, roughness: 0.85 });
  for (const [radius, height, y] of [
    [START_RADIUS, 0.2, TOP - 0.1],
    [START_RADIUS + 0.16, 0.1, TOP - 0.11],
  ]) {
    const slab = new Mesh(new CylinderGeometry(radius, radius + 0.05, height, 64), pale);
    slab.position.y = y;
    slab.receiveShadow = true;
    plaza.add(slab);
  }
  group.add(plaza);

  const paths = Object.entries(DESTINATIONS).map(([place, destination], order) => {
    const material = new MeshStandardMaterial({ color: 0x9a94a0, roughness: 0.85, emissive: 0xffc861, emissiveIntensity: 0 });
    const way = createWay(destination);
    const stones = Array.from({ length: STONES }, (_, i) => {
      const radius = 0.44 + 0.05 * Math.sin(i * 2.7 + order);
      const stone = new Mesh(new CylinderGeometry(radius, radius + 0.05, 0.22, 9 + (i % 3) * 2), material);
      way.getPointAt((i + 0.35) / (STONES - 0.3), stone.position);
      stone.position.x += 0.07 * Math.sin(i * 4.1);
      stone.rotation.y = i * 1.3;
      stone.receiveShadow = stone.castShadow = true;
      group.add(stone);
      return stone;
    });
    return { place, material, stones, delay: 1.2 + order * 0.35, light: 0 };
  });

  return {
    group,
    /** `lit` is the place whose path is pointed at, or null. */
    update(dt, now, lit) {
      for (const path of paths) {
        path.light += ((path.place === lit ? 1 : 0) - path.light) * (1 - Math.exp(-dt * 4));
        path.material.emissiveIntensity = 0.05 + path.light * (0.55 + 0.08 * Math.sin(now * 3));
        path.stones.forEach((stone, i) => {
          const t = settled ? 1 : clamp((now - path.delay - i * 0.22) / RISE, 0, 1);
          const eased = 1 - (1 - t) ** 3;
          stone.position.y = TOP - 0.11 - (1 - eased) * 0.6;
        });
      }
    },
  };
}
