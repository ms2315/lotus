import { BoxGeometry, CylinderGeometry, Group, InstancedMesh, Mesh, MeshLambertMaterial, Object3D, SphereGeometry } from 'three';

const STEPS = 13;
const RUN = 0.27;
const RISE = 0.115;
const WIDTH = 1.15;
const HOLD = 7; // seconds between two moves
const MOVE = 3.4;

/** A flight of stone stairs with a landing at each end. Staircases here like to change. */
export function createStaircase({ phase = 0 } = {}) {
  const group = new Group();
  const stone = new MeshLambertMaterial({ color: 0xb8a996 });
  const rail = new MeshLambertMaterial({ color: 0x8d7c6b });
  const middle = (STEPS - 1) / 2;
  const at = (i) => [(i - middle) * RUN, (i - middle) * RISE];
  const placer = new Object3D();
  const repeat = (geometry, material, places) => {
    const mesh = new InstancedMesh(geometry, material, places.length);
    places.forEach(([x, y, z], i) => {
      placer.position.set(x, y, z);
      placer.updateMatrix();
      mesh.setMatrixAt(i, placer.matrix);
    });
    group.add(mesh);
  };
  const steps = Array.from({ length: STEPS }, (_, i) => at(i));
  repeat(new BoxGeometry(RUN + 0.02, 0.2, WIDTH), stone, steps.map(([x, y]) => [x, y, 0]));
  const sides = [-1, 1].map((side) => (side * (WIDTH - 0.12)) / 2);
  repeat(new CylinderGeometry(0.028, 0.04, 0.5, 8), rail, sides.flatMap((z) => steps.map(([x, y]) => [x, y + 0.34, z])));

  const length = Math.hypot(RUN, RISE) * (STEPS + 0.6);
  for (const z of sides) {
    const bar = new Mesh(new BoxGeometry(length, 0.07, 0.11), rail);
    bar.position.set(0, 0.62, z);
    bar.rotation.z = Math.atan2(RISE, RUN);
    group.add(bar);
  }
  for (const end of [-1, 1]) {
    const landing = new Mesh(new BoxGeometry(0.8, 0.2, WIDTH + 0.16), stone);
    const x = end * ((middle + 0.5) * RUN + 0.4);
    const y = end * middle * RISE;
    landing.position.set(x, y, 0);
    group.add(landing);
    for (const z of sides) {
      const post = new Mesh(new CylinderGeometry(0.05, 0.06, 0.62, 10), rail);
      post.position.set(end * (middle + 0.8) * RUN, y + 0.4, z);
      const knob = new Mesh(new SphereGeometry(0.085, 14, 10), rail);
      knob.position.set(post.position.x, y + 0.76, z);
      group.add(post, knob);
    }
  }

  return {
    group,
    update(now) {
      const t = now + phase;
      const count = Math.floor(t / (HOLD + MOVE));
      const k = Math.max(0, ((t % (HOLD + MOVE)) - HOLD) / MOVE);
      const eased = k * k * (3 - 2 * k);
      // Not a full quarter, so that it never blocks the view down the hall
      group.rotation.y = (count + eased) * (Math.PI * 0.62);
      // It trembles as it sets off and as it lands
      const tremble = k > 0 ? Math.exp(-k * 9) + Math.exp(-(1 - k) * 9) : 0;
      group.rotation.z = 0.012 * tremble * Math.sin(now * 38);
    },
  };
}
