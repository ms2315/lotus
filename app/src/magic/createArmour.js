import { BoxGeometry, ConeGeometry, CylinderGeometry, Group, Mesh, MeshStandardMaterial, SphereGeometry, Vector3 } from 'three';
import { clamp } from '../lib/math.js';

const NEAR = 7;

/** An empty suit of armour with a halberd. It looks after people, and lifts its visor to them. */
export function createArmour({ plume = 0x8a161c, phase = 0 } = {}) {
  const group = new Group();
  const steel = new MeshStandardMaterial({ color: 0xa9adb5, roughness: 0.34, metalness: 0.35 });
  const dark = new MeshStandardMaterial({ color: 0x2a2a30, roughness: 0.7 });
  const brass = new MeshStandardMaterial({ color: 0xc59a48, roughness: 0.4, metalness: 0.3 });
  const wood = new MeshStandardMaterial({ color: 0x5f3d26, roughness: 0.8 });
  const feather = new MeshStandardMaterial({ color: plume, roughness: 0.9 });
  const add = (parent, geometry, material, at, scale = [1, 1, 1], turn = [0, 0, 0]) => {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(...at);
    mesh.scale.set(...scale);
    mesh.rotation.set(...turn);
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const ball = new SphereGeometry(1, 22, 16);
  const tube = new CylinderGeometry(1, 0.86, 1, 16);

  add(group, new BoxGeometry(0.62, 0.14, 0.5), dark, [0, 0.07, 0]);
  for (const side of [-1, 1]) {
    add(group, ball, steel, [side * 0.12, 0.18, 0.05], [0.062, 0.05, 0.13]);
    add(group, tube, steel, [side * 0.12, 0.4, 0], [0.07, 0.38, 0.07]);
    add(group, ball, brass, [side * 0.12, 0.61, 0.015], [0.076, 0.07, 0.08]);
    add(group, tube, steel, [side * 0.115, 0.8, 0], [0.09, 0.34, 0.09]);
    add(group, ball, steel, [side * 0.265, 1.47, 0], [0.115, 0.095, 0.115]); // shoulder
    add(group, ball, brass, [side * 0.29, 1.2, 0.01], [0.055, 0.055, 0.055]);
  }
  add(group, new CylinderGeometry(0.17, 0.235, 0.2, 20), steel, [0, 0.97, 0], [1, 1, 0.78]);
  add(group, tube, steel, [0, 1.13, 0], [0.18, 0.2, 0.14]);
  add(group, ball, steel, [0, 1.33, 0.01], [0.225, 0.24, 0.165]);
  add(group, new CylinderGeometry(0.182, 0.182, 0.035, 20), brass, [0, 1.06, 0], [1, 1, 0.78]);

  // Left arm hangs, right arm holds the halberd
  add(group, tube, steel, [-0.285, 1.32, 0], [0.056, 0.24, 0.056]);
  add(group, tube, steel, [-0.29, 1.06, 0.03], [0.054, 0.26, 0.054], [-0.2, 0, 0]);
  add(group, ball, dark, [-0.29, 0.9, 0.06], [0.05, 0.065, 0.05]);
  add(group, tube, steel, [0.285, 1.32, 0], [0.056, 0.24, 0.056]);
  add(group, tube, steel, [0.31, 1.17, 0.13], [0.054, 0.27, 0.054], [-1.35, 0, 0]);
  add(group, ball, dark, [0.32, 1.15, 0.28], [0.055, 0.055, 0.055]);
  add(group, new CylinderGeometry(0.017, 0.017, 2.15, 10), wood, [0.32, 1.12, 0.29]);
  add(group, new ConeGeometry(0.035, 0.26, 10), steel, [0.32, 2.32, 0.29]);
  add(group, new CylinderGeometry(0.17, 0.17, 0.014, 20, 1, false, 0.4, 2.35), steel, [0.32, 2.04, 0.29], [1, 1, 1], [Math.PI / 2, 0, 0]);

  const head = new Group();
  head.position.y = 1.6;
  group.add(head);
  add(head, new CylinderGeometry(0.075, 0.1, 0.1, 16), steel, [0, 0, 0]);
  add(head, ball, steel, [0, 0.15, -0.01], [0.122, 0.155, 0.135]);
  add(head, ball, dark, [0, 0.14, 0.035], [0.1, 0.1, 0.112]); // nobody inside
  add(head, new BoxGeometry(0.018, 0.05, 0.25), brass, [0, 0.29, -0.015]);
  for (let i = 0; i < 6; i++) add(head, ball, feather, [0, 0.35 - i * i * 0.007, 0.02 - i * 0.045], [0.026, 0.07, 0.045], [-0.35 * i, 0, 0]);
  const visor = new Group();
  visor.position.set(0, 0.16, 0);
  head.add(visor);
  const half = new SphereGeometry(1, 22, 12, 0, Math.PI, 0.85, 1.45);
  add(visor, half, steel, [0, 0, 0.012], [0.125, 0.14, 0.15]);
  for (const y of [0.012, -0.014]) add(visor, new BoxGeometry(0.12, 0.008, 0.02), dark, [0, y, 0.153]);
  for (const side of [-1, 1]) add(visor, ball, brass, [side * 0.122, 0, 0], [0.016, 0.022, 0.022]);

  const visitor = new Vector3();
  let turn = 0;
  let lift = 0;
  let last = 0;
  return {
    group,
    update(now, camera) {
      const dt = clamp(now - last, 0, 0.05);
      last = now;
      group.worldToLocal(visitor.copy(camera.position));
      const distance = Math.hypot(visitor.x, visitor.z);
      const angle = Math.atan2(visitor.x, visitor.z);
      const seen = distance < NEAR && Math.abs(angle) < 1.9;
      turn += ((seen ? clamp(angle, -1.25, 1.25) : 0.35 * Math.sin(now * 0.3 + phase)) - turn) * (1 - Math.exp(-dt * 2.6));
      lift += ((seen && distance < 4.6 ? 1 : 0) - lift) * (1 - Math.exp(-dt * 5));
      head.rotation.y = turn;
      visor.rotation.x = -0.95 * lift;
    },
  };
}
