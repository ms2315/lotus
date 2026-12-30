// Floor plan in metres. The entrance is at +z; a hall runs down the middle with two rooms
// on each side.
//
//   statues     |      | holograms
//   ------------  hall  ------------
//   portraits |      | sketches
//                entrance

export const HEIGHT = 7.2;
export const DOOR_HEIGHT = 3.5;
export const HALL = 4; // half width of the hall
export const HALF_WIDTH = 15;
export const HALF_LENGTH = 12;
const DOOR_Z = 6; // doors are in the middle of each room
const DOOR = 1.9; // half width of a doorway
const T = 0.15; // half thickness of a wall

const wall = (x0, x1, z0, z1) => ({ x0: x0 - T, x1: x1 + T, z0: z0 - T, z1: z1 + T });

/** Footprints of all walls. */
export const WALLS = [
  wall(-HALF_WIDTH, HALF_WIDTH, -HALF_LENGTH, -HALF_LENGTH),
  wall(-HALF_WIDTH, HALF_WIDTH, HALF_LENGTH, HALF_LENGTH),
  wall(-HALF_WIDTH, -HALF_WIDTH, -HALF_LENGTH, HALF_LENGTH),
  wall(HALF_WIDTH, HALF_WIDTH, -HALF_LENGTH, HALF_LENGTH),
  wall(-HALF_WIDTH, -HALL, 0, 0),
  wall(HALL, HALF_WIDTH, 0, 0),
  ...[-HALL, HALL].flatMap((x) => [
    wall(x, x, -HALF_LENGTH, -DOOR_Z - DOOR),
    wall(x, x, -DOOR_Z + DOOR, DOOR_Z - DOOR),
    wall(x, x, DOOR_Z + DOOR, HALF_LENGTH),
  ]),
];

/** The four doorways between the hall and the rooms. */
export const DOORWAYS = [
  { room: 'portraits', x: -HALL, z: DOOR_Z },
  { room: 'sketches', x: HALL, z: DOOR_Z },
  { room: 'statues', x: -HALL, z: -DOOR_Z },
  { room: 'holograms', x: HALL, z: -DOOR_Z },
].map((door) => ({ ...door, halfWidth: DOOR }));

export const roomAt = (x, z) => {
  if (Math.abs(x) <= HALL) return 'hall';
  if (x < 0) return z > 0 ? 'portraits' : 'statues';
  return z > 0 ? 'sketches' : 'holograms';
};

// Places for pieces. `facing` is the direction the front looks: 0 is +z, a quarter turn is +x.
const Q = Math.PI / 2;
const onWalls = [
  { x: -9.5, z: 11.84, facing: 2 * Q },
  { x: -14.84, z: 9.3, facing: Q },
  { x: -14.84, z: 6, facing: Q },
  { x: -14.84, z: 2.7, facing: Q },
  { x: -9.5, z: 0.16, facing: 0 },
];
const standing = [
  { x: -7.8, z: -2, facing: 2 * Q },
  { x: -12.8, z: -3, facing: 1.5 * Q },
  { x: -12.8, z: -9, facing: 0.5 * Q },
  { x: -7.8, z: -10, facing: 0 },
];
const mirrored = (places) => places.map(({ x, z, facing }) => ({ x: -x, z, facing: -facing }));

export const PLACES = {
  hall: [{ x: 0, z: -8.4, facing: 0 }],
  portraits: onWalls,
  sketches: mirrored(onWalls),
  statues: standing,
  holograms: mirrored(standing),
};

/** Suits of armour along the hall. */
export const ARMOUR = [
  { x: -(HALL - 0.55), z: 2.98, plume: 0x8a161c },
  { x: HALL - 0.55, z: 2.98, plume: 0xd7a42c },
  { x: -(HALL - 0.55), z: -2.98, plume: 0x17573a },
  { x: HALL - 0.55, z: -2.98, plume: 0x1f3c7a },
];

/** Round things on the floor that nobody can walk through. */
export const OBSTACLES = [
  { x: 0, z: -8.4, radius: 1.75 },
  ...[...PLACES.statues, ...PLACES.holograms].map(({ x, z }) => ({ x, z, radius: 0.95 })),
  ...ARMOUR.map(({ x, z }) => ({ x, z, radius: 0.5 })),
];

export const ENTRANCE = { x: 0, z: 7 };
