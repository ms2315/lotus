import { Group } from 'three';
import { createBroom } from '../../magic/createBroom.js';
import { createCandles } from '../../magic/createCandles.js';
import { createOwl } from '../../magic/createOwl.js';
import { flyRound } from '../../magic/fly.js';
import { toLinearColors } from '../../museum/toLinearColors.js';

const SCALE = 0.42; // the pond is a small world

/** Candles over the water, two owls and a broomstick that nobody rides. */
export function createPondMagic({ time, viewHeight }) {
  const group = new Group();
  group.scale.setScalar(SCALE);
  const places = Array.from({ length: 26 }, (_, i) => {
    const angle = i * 2.4;
    const out = 4 + 7 * ((i * 0.377) % 1);
    return [Math.cos(angle) * out, 2.3 + 2.4 * ((i * 0.618) % 1), Math.sin(angle) * out];
  });
  const candles = createCandles(places, { time, viewHeight, size: 0.34 });
  const flyers = [
    { ...createOwl({ feathers: 'snowy', flying: true, letter: true }), way: { y: 3.4, radiusX: 5.4, radiusZ: 5, turns: 0.045 } },
    { ...createOwl({ feathers: 'tawny', flying: true, phase: 3 }), way: { y: 4.4, radiusX: 8, radiusZ: 7, turns: -0.04, phase: 2 } },
    { group: createBroom(), way: { y: 3.8, radiusX: 7, radiusZ: 7.5, turns: 0.07, phase: 4, bank: 0.6 } },
  ];
  group.add(candles.group, ...flyers.map((flyer) => flyer.group));
  toLinearColors(group);

  return {
    group,
    update(now) {
      candles.update();
      for (const { group: object, way, update } of flyers) {
        flyRound(object, now, way);
        update?.(now);
      }
    },
  };
}
