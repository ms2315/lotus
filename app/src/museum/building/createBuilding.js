import {
  BoxGeometry,
  CircleGeometry,
  CylinderGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  PlaneGeometry,
  SphereGeometry,
} from 'three';
import { MUSEUM, ROOMS } from '../../content/museum.js';
import { DOOR_HEIGHT, DOORWAYS, HALF_LENGTH, HALF_WIDTH, HALL, HEIGHT, WALLS } from '../plan.js';
import { createFloorTexture, createSpotTexture, createTextTexture } from '../textures.js';

/** Each room keeps the off-white walls and gets its own quiet colour underfoot. */
const RUGS = { photographs: 0xe9d9c4, sketches: 0xdedad2, statues: 0xd9e0d8, holograms: 0xd8dfee };

function createShell(wallMaterial, trimMaterial) {
  const walls = new Group();
  const trim = new Group();

  const addBox = (group, material, { x0, x1, z0, z1 }, bottom, top, grow = 0) => {
    const box = new Mesh(new BoxGeometry(x1 - x0 + grow, top - bottom, z1 - z0 + grow), material);
    box.position.set((x0 + x1) / 2, (bottom + top) / 2, (z0 + z1) / 2);
    box.receiveShadow = true;
    group.add(box);
  };

  for (const footprint of WALLS) {
    addBox(walls, wallMaterial, footprint, 0, HEIGHT);
    addBox(trim, trimMaterial, footprint, 0, 0.16, 0.05);
    addBox(trim, trimMaterial, footprint, HEIGHT - 0.12, HEIGHT, 0.12);
  }
  for (const { x, z, halfWidth } of DOORWAYS) {
    const lintel = { x0: x - 0.15, x1: x + 0.15, z0: z - halfWidth, z1: z + halfWidth };
    addBox(walls, wallMaterial, lintel, DOOR_HEIGHT, HEIGHT);
    // Door frame
    addBox(trim, trimMaterial, lintel, DOOR_HEIGHT - 0.08, DOOR_HEIGHT, 0.1);
    for (const side of [-1, 1]) {
      const at = z + side * (halfWidth - 0.03);
      addBox(trim, trimMaterial, { x0: x - 0.2, x1: x + 0.2, z0: at - 0.05, z1: at + 0.05 }, 0, DOOR_HEIGHT);
    }
  }
  return { walls, trim };
}

function createFloor() {
  const map = createFloorTexture();
  map.repeat.set(10, 8);
  const floor = new Mesh(
    new PlaneGeometry(HALF_WIDTH * 2, HALF_LENGTH * 2).rotateX(-Math.PI / 2),
    new MeshLambertMaterial({ map }),
  );
  floor.receiveShadow = true;
  return floor;
}

function createCeiling() {
  const group = new Group();
  const ceiling = new Mesh(
    new PlaneGeometry(HALF_WIDTH * 2, HALF_LENGTH * 2).rotateX(Math.PI / 2),
    new MeshBasicMaterial({ color: 0xf3eee5 }),
  );
  ceiling.position.y = HEIGHT;
  group.add(ceiling);

  // Skylights
  const glow = new MeshBasicMaterial({ color: 0xffffff });
  const rim = new MeshBasicMaterial({ color: 0xe2d9ca });
  const addSkylight = (x, z, width, length) => {
    for (const [material, grow, y] of [
      [rim, 0.16, HEIGHT - 0.01],
      [glow, 0, HEIGHT - 0.02],
    ]) {
      const panel = new Mesh(new PlaneGeometry(width + grow, length + grow).rotateX(Math.PI / 2), material);
      panel.position.set(x, y, z);
      group.add(panel);
    }
  };
  for (const z of [-8, 0, 8]) addSkylight(0, z, 3, 5);
  for (const { x, z } of DOORWAYS) addSkylight(Math.sign(x) * 9.5, z, 5.5, 5.5);
  return group;
}

function createSign(lines, width, height, color) {
  return new Mesh(
    new PlaneGeometry(width, height),
    new MeshBasicMaterial({
      map: createTextTexture(lines, { width: 1024, height: (1024 * height) / width, color }),
      transparent: true,
    }),
  );
}

function createSigns() {
  const group = new Group();

  const title = createSign(
    [
      { text: MUSEUM.title, y: 0.42, size: 170 },
      { text: 'Ankita ji', y: 0.82, size: 64 },
    ],
    5.2,
    1.7,
    '#8a6a4c',
  );
  title.position.set(0, 3.1, -HALF_LENGTH + 0.17);
  group.add(title);

  for (const { room, x, z } of DOORWAYS) {
    const { name } = ROOMS.find(({ id }) => id === room);
    const sign = createSign([{ text: name, y: 0.5, size: 130 }], 2.6, 0.52);
    const inward = -Math.sign(x);
    sign.position.set(x + inward * 0.17, DOOR_HEIGHT + 0.55, z);
    sign.rotation.y = (inward * Math.PI) / 2;
    group.add(sign);
  }
  return group;
}

function createBench(material, legMaterial) {
  const bench = new Group();
  const seat = new Mesh(new BoxGeometry(0.5, 0.1, 1.8), material);
  seat.position.y = 0.45;
  bench.add(seat);
  for (const z of [-0.75, 0.75]) {
    const leg = new Mesh(new BoxGeometry(0.44, 0.4, 0.06), legMaterial);
    leg.position.set(0, 0.2, z);
    bench.add(leg);
  }
  bench.traverse((node) => (node.castShadow = node.receiveShadow = true));
  return bench;
}

function createPlant(potMaterial, leafMaterial) {
  const plant = new Group();
  const pot = new Mesh(new CylinderGeometry(0.26, 0.19, 0.5, 28), potMaterial);
  pot.position.y = 0.25;
  plant.add(pot);
  const leaf = new SphereGeometry(0.5, 10, 8).scale(0.16, 1, 0.03).translate(0, 0.5, 0);
  for (let i = 0; i < 16; i++) {
    const blade = new Mesh(leaf, leafMaterial);
    blade.position.y = 0.45;
    blade.rotation.set(0.12 + (i % 4) * 0.2, i * 2.4, 0, 'YXZ');
    blade.scale.setScalar(0.8 + ((i * 7) % 5) * 0.09);
    plant.add(blade);
  }
  plant.traverse((node) => (node.castShadow = true));
  return plant;
}

function createFurniture(white) {
  const group = new Group();
  const wood = new MeshLambertMaterial({ color: 0xc9ab86 });
  const leaves = new MeshLambertMaterial({ color: 0x7f9a78 });

  for (const x of [-1, 1]) {
    const bench = createBench(wood, white);
    bench.position.set(x * (HALL - 0.6), 0, 0);
    group.add(bench);
    for (const z of [HALF_LENGTH - 0.8, -HALF_LENGTH + 0.8]) {
      const plant = createPlant(white, leaves);
      plant.position.set(x * (HALL - 0.75), 0, z);
      group.add(plant);
    }
  }

  // Rugs, and slim columns for the statues
  for (const { room, x, z } of DOORWAYS) {
    const rug = new Mesh(
      new CircleGeometry(2.3, 64).rotateX(-Math.PI / 2),
      new MeshLambertMaterial({ color: RUGS[room] }),
    );
    rug.position.set(Math.sign(x) * 9.6, 0.012, z);
    rug.receiveShadow = true;
    group.add(rug);
  }
  for (const [x, z] of [
    [-14.4, -0.6],
    [-14.4, -11.4],
    [-4.6, -0.6],
    [-4.6, -11.4],
  ]) {
    const column = new Mesh(new CylinderGeometry(0.2, 0.23, HEIGHT, 28), white);
    column.position.set(x, HEIGHT / 2, z);
    const foot = new Mesh(new CylinderGeometry(0.3, 0.32, 0.22, 28), white);
    foot.position.set(x, 0.11, z);
    const capital = new Mesh(new CylinderGeometry(0.34, 0.22, 0.24, 28), white);
    capital.position.set(x, HEIGHT - 0.12, z);
    group.add(column, foot, capital);
  }
  return group;
}

/** Walls, floor, skylights, signs and furniture. */
export function createBuilding() {
  const group = new Group();
  const wallMaterial = new MeshLambertMaterial({ color: 0xf6f1e8 });
  const trimMaterial = new MeshLambertMaterial({ color: 0xfffdf8 });

  const { walls, trim } = createShell(wallMaterial, trimMaterial);
  const floor = createFloor();
  group.add(walls, trim, floor, createCeiling(), createSigns(), createFurniture(trimMaterial));

  // Daylight falling through the skylights
  const pool = new MeshBasicMaterial({
    map: createSpotTexture('255,250,238'),
    transparent: true,
    opacity: 0.35,
    depthWrite: false,
  });
  for (const z of [-8, 0, 8]) {
    const light = new Mesh(new PlaneGeometry(6, 8).rotateX(-Math.PI / 2), pool);
    light.position.set(0, 0.008, z);
    group.add(light);
  }
  return { group, floor, walls };
}
