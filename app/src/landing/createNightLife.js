import { Group } from 'three';
import { createBroom } from '../magic/createBroom.js';
import { createCandles } from '../magic/createCandles.js';
import { createOwl } from '../magic/createOwl.js';
import { createSnitch } from '../magic/createSnitch.js';
import { flyRound } from '../magic/fly.js';

const CANDLES = Array.from({ length: 46 }, (_, i) => {
  // Along both sides of the way to the castle, and a few near the stone
  const t = ((i * 0.618) % 1) ** 0.8;
  const side = i % 2 ? 1 : -1;
  return [side * (1.7 + 5.5 * ((i * 0.377) % 1)), 2.2 + 2.9 * ((i * 0.271) % 1), 1.2 - 11 * t];
});

const FLIGHTS = [
  { make: () => createOwl({ feathers: 'snowy', flying: true, letter: true }), size: 1.5, way: { y: 3.7, z: -3.5, radiusX: 6, radiusZ: 5, turns: 0.05 } },
  { make: () => createOwl({ feathers: 'tawny', flying: true, phase: 2 }), size: 1.3, way: { y: 5.4, z: -8, radiusX: 8, radiusZ: 5, turns: -0.042, phase: 2 } },
  { make: () => createOwl({ feathers: 'grey', flying: true, phase: 5 }), size: 1.2, way: { x: 2, y: 7, z: -12, radiusX: 7, radiusZ: 4, turns: 0.047, phase: 4 } },
  { make: () => ({ group: createBroom() }), size: 1, way: { y: 4.6, z: -5, radiusX: 7.5, radiusZ: 4, turns: 0.075, phase: 3, bank: 0.6 } },
  { make: () => ({ group: createBroom() }), size: 1, way: { y: 3.2, z: -6, radiusX: 5, radiusZ: 3, turns: -0.085, phase: 1, bank: 0.6 } },
  { make: createSnitch, size: 1.1, way: { y: 2.2, z: 0.4, radiusX: 1.7, radiusZ: 1.1, turns: 0.16, rise: 0.55 } },
];

/** Floating candles, owls with letters, riderless broomsticks and a golden snitch. */
export function createNightLife({ time, viewHeight }) {
  const group = new Group();
  const candles = createCandles(CANDLES, { time, viewHeight, size: 0.95 });
  group.add(candles.group);

  const flyers = FLIGHTS.map(({ make, size, way }) => {
    const flyer = make();
    flyer.group.scale.setScalar(size);
    group.add(flyer.group);
    return { ...flyer, way };
  });

  // Two owls watch from the edge of the round stone
  const watchers = [
    { feathers: 'tawny', x: -1.45, z: 0.75, turn: 0.5, phase: 1 },
    { feathers: 'snowy', x: 1.5, z: 0.6, turn: -0.5, phase: 4 },
  ].map(({ x, z, turn, ...look }) => {
    const owl = createOwl(look);
    owl.group.position.set(x, 0.1, z);
    owl.group.rotation.y = turn;
    owl.group.scale.setScalar(0.95);
    group.add(owl.group);
    return owl;
  });

  return {
    group,
    update(now) {
      candles.update();
      for (const { group: object, way, update } of flyers) {
        flyRound(object, now, way);
        update?.(now);
      }
      for (const owl of watchers) owl.update(now);
    },
  };
}
