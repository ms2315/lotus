import { Group } from 'three';
import { createArmour } from '../../magic/createArmour.js';
import { createBook } from '../../magic/createBook.js';
import { createBroom } from '../../magic/createBroom.js';
import { createCandles } from '../../magic/createCandles.js';
import { createOwl } from '../../magic/createOwl.js';
import { createSnitch } from '../../magic/createSnitch.js';
import { createStaircase } from '../../magic/createStaircase.js';
import { flyRound } from '../../magic/fly.js';
import { ARMOUR, HALF_LENGTH, HALF_WIDTH, HALL } from '../plan.js';

const spread = (count, x, z, width, depth) =>
  Array.from({ length: count }, (_, i) => [
    x + (((i * 0.618) % 1) - 0.5) * width,
    3.5 + 1.7 * ((i * 0.377) % 1),
    z + (((i + 0.5) / count) - 0.5) * depth,
  ]);

const FLOATING = [
  ...spread(46, 0, 0, HALL * 2 - 1.6, HALF_LENGTH * 2 - 2),
  ...[-1, 1].flatMap((x) => [-1, 1].flatMap((z) => spread(17, x * 9.6, z * 6, 8, 9))),
];

const FLIGHTS = [
  { make: () => createOwl({ feathers: 'snowy', flying: true, letter: true }), size: 1.15, way: { y: 3.5, radiusX: 2.5, radiusZ: 9.5, turns: 0.05 } },
  { make: () => createOwl({ feathers: 'tawny', flying: true, phase: 3 }), size: 1.1, way: { x: -9.6, y: 3.9, z: -6, radiusX: 3.6, radiusZ: 3.6, turns: -0.07, phase: 1 } },
  { make: () => createOwl({ feathers: 'grey', flying: true, phase: 5 }), size: 1.1, way: { x: 9.6, y: 3.9, z: 6, radiusX: 3.6, radiusZ: 3.6, turns: 0.07 } },
  { make: () => ({ group: createBroom() }), size: 0.9, way: { y: 4.3, radiusX: 2.3, radiusZ: 8, turns: -0.075, phase: 2, bank: 0.6 } },
  { make: () => ({ group: createBroom() }), size: 0.9, way: { x: 9.6, y: 4, z: -6, radiusX: 3.4, radiusZ: 3.4, turns: 0.1, phase: 1, bank: 0.6 } },
  { make: () => ({ group: createBroom() }), size: 0.9, way: { x: -9.6, y: 4, z: 6, radiusX: 3.4, radiusZ: 3.4, turns: -0.1, phase: 4, bank: 0.6 } },
  ...[0x25436f, 0x7c1f24, 0x2d5a3c, 0x8a6424].map((color, i) => ({
    make: () => createBook({ color, phase: i * 2 }),
    size: 1.1,
    way: { x: i % 2 ? 9.6 : -9.6, y: 3.1 + i * 0.12, z: i < 2 ? 6 : -6, radiusX: 2.6, radiusZ: 2.4, turns: i % 2 ? 0.06 : -0.06, phase: i * 1.7, bank: 0.25 },
  })),
  { make: createSnitch, size: 1, way: { y: 2.3, z: 3.5, radiusX: 2.4, radiusZ: 3, turns: 0.13, rise: 0.6 } },
];

/** Above the hall, between the arches: [z, phase] */
const STAIRS = [
  [-7.55, 0],
  [7.55, 5],
];

/** On the benches and book piles: [x, y, z, turn, feathers] */
const PERCHED = [
  [-(HALL - 0.62), 0.51, 0.45, 1.3, 'tawny'],
  [HALL - 0.62, 0.51, -0.5, -1.3, 'snowy'],
  [-(HALL - 0.85), 0.61, -HALF_LENGTH + 0.75, 0.5, 'grey'],
  [HALL - 0.85, 0.61, -HALF_LENGTH + 0.75, -0.5, 'snowy'],
];

const TORCHES = [
  ...[-1, 1].flatMap((side) => [-3.7, 3.7].map((z) => [side * (HALL - 0.45), 2.6, z])),
  ...[-1, 1].flatMap((side) => [-1, 1].flatMap((end) => [side * 6.2, side * 12.9].map((x) => [x, 2.5, end * (HALF_LENGTH - 0.42)]))),
  ...[-1, 1].flatMap((side) => [-11, -1.2].map((z) => [side * (HALF_WIDTH - 0.42), 2.5, z])),
];

/** Everything that floats, flies or burns inside the castle. */
export function createMagic({ time, viewHeight }) {
  const group = new Group();
  const candles = createCandles(FLOATING, { time, viewHeight, size: 0.7 });
  const torches = createCandles(TORCHES, { time, viewHeight, size: 1.5, floating: false });
  group.add(candles.group, torches.group);

  const flyers = FLIGHTS.map(({ make, size, way }) => {
    const flyer = make();
    flyer.group.scale.setScalar(size);
    group.add(flyer.group);
    return { ...flyer, way };
  });
  const perched = PERCHED.map(([x, y, z, turn, feathers], i) => {
    const owl = createOwl({ feathers, phase: i * 3 });
    owl.group.position.set(x, y, z);
    owl.group.rotation.y = turn;
    owl.group.scale.setScalar(0.85);
    group.add(owl.group);
    return owl;
  });

  const stairs = STAIRS.map(([z, phase]) => {
    const staircase = createStaircase({ phase });
    staircase.group.position.set(0, 5.5, z);
    group.add(staircase.group);
    return staircase;
  });
  const armour = ARMOUR.map(({ x, z, plume }, i) => {
    const suit = createArmour({ plume, phase: i * 2 });
    suit.group.position.set(x, 0, z);
    suit.group.rotation.y = (-Math.sign(x) * Math.PI) / 2;
    group.add(suit.group);
    return suit;
  });

  return {
    group,
    update(now, camera) {
      candles.update();
      for (const { group: object, way, update } of flyers) {
        flyRound(object, now, way);
        update?.(now);
      }
      for (const owl of perched) owl.update(now);
      for (const staircase of stairs) staircase.update(now);
      for (const suit of armour) suit.update(now, camera);
    },
  };
}
