import {
  BoxGeometry,
  ConeGeometry,
  DoubleSide,
  FrontSide,
  Group,
  Mesh,
  MeshLambertMaterial,
  Shape,
  ShapeGeometry,
  SphereGeometry,
} from 'three';

const FEATHERS = {
  snowy: { body: 0xf6f3ec, face: 0xffffff, wing: 0xe9e4d8, spot: 0x8b8478 },
  tawny: { body: 0x9a7046, face: 0xe0c49a, wing: 0x7a5432, spot: 0x4b321e },
  grey: { body: 0x9d9a98, face: 0xdedad4, wing: 0x7c7976, spot: 0x4a4745 },
};

/** A wing from the shoulder outwards along +x, with five feather tips. */
function createWingGeometry() {
  const wing = new Shape();
  wing.moveTo(0, 0.09);
  wing.quadraticCurveTo(0.28, 0.2, 0.62, 0.07);
  for (let i = 0; i < 5; i++) {
    const x = 0.62 - i * 0.12;
    wing.quadraticCurveTo(x + 0.02, -0.12 - i * 0.03, x - 0.07, -0.13 - i * 0.022);
    wing.lineTo(x - 0.1, -0.05 - i * 0.012);
  }
  wing.lineTo(0, -0.14);
  return new ShapeGeometry(wing, 6);
}

/** An owl about half a metre tall that looks along +z. `flying` spreads its wings. */
export function createOwl({ feathers = 'snowy', flying = false, letter = false, phase = 0 } = {}) {
  const colors = Object.fromEntries(
    Object.entries({ ...FEATHERS[feathers], eye: 0xf4b62c, pupil: 0x120d08, beak: 0x4a3b2a, paper: 0xf7ecd2, wax: 0xa01c22 }).map(
      ([name, color]) => [name, new MeshLambertMaterial({ color, side: name === 'wing' ? DoubleSide : FrontSide })],
    ),
  );
  const ball = new SphereGeometry(1, 20, 14);
  const add = (parent, geometry, material, position, scale = [1, 1, 1], rotation = [0, 0, 0]) => {
    const mesh = new Mesh(geometry, colors[material]);
    mesh.position.set(...position);
    mesh.scale.set(...scale);
    mesh.rotation.set(...rotation);
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
  };

  const group = new Group();
  const bird = new Group();
  group.add(bird);
  const trunk = new Group();
  bird.add(trunk);
  add(trunk, ball, 'body', [0, 0.2, 0], [0.135, 0.2, 0.125]);
  for (let i = 0; i < 16; i++) {
    const angle = -0.9 + (1.8 * ((i * 0.618) % 1));
    const up = 0.1 + 0.17 * ((i * 0.37) % 1);
    const r = Math.sqrt(1 - ((up - 0.2) / 0.2) ** 2);
    add(trunk, ball, 'spot', [Math.sin(angle) * 0.134 * r, up, Math.cos(angle) * 0.124 * r], [0.012, 0.007, 0.006]);
  }
  add(trunk, ball, 'wing', [0, 0.02, -0.1], [0.07, 0.12, 0.025], [0.5, 0, 0]);

  const head = new Group();
  head.position.set(0, 0.42, 0.02);
  bird.add(head);
  add(head, ball, 'body', [0, 0, 0], [0.118, 0.108, 0.108]);
  for (const side of [-1, 1]) {
    add(head, ball, 'face', [side * 0.045, 0, 0.066], [0.056, 0.062, 0.048], [0, side * 0.25, 0]);
    add(head, ball, 'eye', [side * 0.045, 0.012, 0.1], [0.026, 0.026, 0.018]);
    add(head, ball, 'pupil', [side * 0.044, 0.012, 0.113], [0.014, 0.015, 0.009]);
    add(head, new ConeGeometry(0.024, 0.07, 8), 'wing', [side * 0.07, 0.105, 0.01], [1, 1, 0.6], [0, 0, side * -0.35]);
  }
  add(head, new ConeGeometry(0.014, 0.05, 8), 'beak', [0, -0.022, 0.122], [1, 1, 1], [2.7, 0, 0]);

  const wings = [-1, 1].map((side) => {
    if (!flying) return add(bird, ball, 'wing', [side * 0.125, 0.2, -0.02], [0.035, 0.17, 0.09], [0.12, 0, side * 0.12]);
    const wing = new Group();
    wing.position.set(side * 0.08, 0.3, 0);
    const blade = new Mesh(createWingGeometry(), colors.wing);
    blade.scale.x = side;
    blade.castShadow = true;
    wing.add(blade);
    bird.add(wing);
    return wing;
  });

  if (flying) {
    // Leaning into the flight, with the face still turned ahead
    bird.rotation.x = 1.15;
    head.rotation.x = -1.05;
    head.position.z += 0.03;
  } else {
    for (const side of [-1, 1]) add(bird, ball, 'beak', [side * 0.05, 0.005, 0.05], [0.022, 0.014, 0.04]);
  }
  if (letter) {
    const envelope = new Group();
    envelope.position.set(0, 0.06, 0.2);
    envelope.rotation.x = -1.15;
    add(envelope, new BoxGeometry(0.24, 0.15, 0.008), 'paper', [0, 0, 0]);
    add(envelope, ball, 'wax', [0, 0, 0.006], [0.02, 0.02, 0.006]);
    bird.add(envelope);
  }

  return {
    group,
    update(now) {
      const t = now + phase;
      if (flying) {
        // A few strong beats, then a glide
        const effort = 0.35 + 0.65 * Math.max(0, Math.sin(t * 0.7));
        const beat = Math.sin(t * 8.5) * 0.62 * effort + 0.12;
        wings[0].rotation.y = beat;
        wings[1].rotation.y = -beat;
        bird.position.y = -Math.sin(t * 8.5) * 0.03 * effort;
      } else {
        // Owls turn the head, wait, and turn it back
        head.rotation.y = 1.1 * Math.tanh(3 * Math.sin(t * 0.45)) * Math.abs(Math.sin(t * 0.21));
        bird.scale.y = 1 + Math.sin(t * 1.7) * 0.008;
      }
    },
  };
}
