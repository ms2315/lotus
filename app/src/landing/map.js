// Where things are on the landing page, in metres. The guide stands at the origin facing +z.
import { CatmullRomCurve3, Vector3 } from 'three';

const v = (x, y, z) => new Vector3(x, y, z);

export const START_RADIUS = 1.9; // the round stone the paths leave from

/**
 * For each place: where it stands, how he points at it, the way there, and the camera's
 * position while he talks about it.
 */
export const DESTINATIONS = {
  pond: {
    at: v(-7.4, 0, -6),
    hand: 0,
    way: [v(-1.7, 0, -1.1), v(-3.2, 0, -2.9), v(-4.3, 0, -3.3), v(-5.6, 0, -4.6)],
    eye: v(-0.6, 2.3, 3.6),
    look: v(-3.9, 0.7, -3),
  },
  museum: {
    at: v(0, 0, -13.5),
    hand: 0,
    way: [v(0, 0, -1.9), v(0.7, 0, -4.2), v(-0.5, 0, -6.6), v(0, 0, -9.2)],
    eye: v(1.9, 2.5, 5),
    look: v(-0.2, 1.1, -5),
  },
  diary: {
    at: v(7.4, 0, -6),
    hand: 1,
    way: [v(1.7, 0, -1.1), v(3.2, 0, -2.9), v(4.3, 0, -3.3), v(5.6, 0, -4.6)],
    eye: v(0.6, 2.3, 3.6),
    look: v(3.9, 0.7, -3),
  },
};

export const createWay = ({ way }) => new CatmullRomCurve3(way);

export const SHOTS = {
  arrival: { eye: v(0, 11, 25), look: v(0, 1.5, -6) },
  welcome: { eye: v(0, 1.75, 5), look: v(0, 0.95, 0) },
  portrait: { eye: v(0.35, 1.7, 2.7), look: v(0, 1.3, 0) },
  choice: { eye: v(0, 4.2, 11.5), look: v(0, 0.2, -3) },
};
