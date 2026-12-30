import {
  BufferGeometry,
  ConeGeometry,
  CylinderGeometry,
  Float32BufferAttribute,
  Group,
  IcosahedronGeometry,
  InstancedMesh,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  Object3D,
  Shape,
  ShapeGeometry,
  BoxGeometry,
} from 'three';
import { createStoneTexture } from '../museum/textures.js';

// [x, z, radius, height, roof height]
const TOWERS = [
  [-3.1, 0.9, 0.62, 4.3, 1.7],
  [3.1, 0.9, 0.62, 4.3, 1.7],
  [-5.3, -0.6, 0.85, 5.4, 2.3],
  [5.4, -0.9, 0.8, 6.1, 2.4],
  [-2.6, -3.6, 1.05, 7.4, 2.9],
  [2.1, -4.4, 1.25, 9.1, 3.4],
  [3.15, -3.5, 0.42, 9.9, 1.6],
  [-7.2, -2.6, 0.7, 3.9, 1.8],
  [7.4, -2.9, 0.75, 4.2, 1.9],
  [-4.4, -4.4, 0.5, 6.1, 1.7],
];

/** A window with a pointed top, `w` wide and `h` high, standing on y = 0. */
export function createLancet(w, h) {
  const shape = new Shape();
  const spring = h - w * 0.9;
  shape.moveTo(-w / 2, 0);
  shape.lineTo(w / 2, 0);
  shape.lineTo(w / 2, spring);
  shape.quadraticCurveTo(w / 2, h - w * 0.28, 0, h);
  shape.quadraticCurveTo(-w / 2, h - w * 0.28, -w / 2, spring);
  return new ShapeGeometry(shape, 8);
}

function createGable(width, height, depth) {
  const x = width / 2;
  const z = depth / 2;
  const [a, b, c, d, e, f] = [[-x, 0, z], [x, 0, z], [0, height, z], [-x, 0, -z], [x, 0, -z], [0, height, -z]];
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute([a, b, c, e, d, f, a, c, f, a, f, d, b, e, f, b, f, c].flat(), 3));
  geometry.computeVertexNormals();
  return geometry;
}

/** A school of magic on its rock, seen by night. The gate is at the front, towards +z. */
export function createCastle() {
  const group = new Group();
  const map = createStoneTexture();
  map.repeat.set(3, 3);
  const stone = new MeshLambertMaterial({ color: 0xc4b8b4, map, emissive: 0x1c1822 });
  const slate = new MeshLambertMaterial({ color: 0x39435c, emissive: 0x0b0e18 });
  const rock = new MeshLambertMaterial({ color: 0x4b4a50, emissive: 0x0c0d12 });
  const add = (geometry, material, x, y, z) => {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  };

  // The rock it stands on, and steps up to the gate
  for (const [x, z, w, h, d] of [
    [0, -2.6, 9.2, 0.95, 5.6],
    [-5.4, -2.2, 4.2, 0.8, 3.6],
    [5.6, -2.6, 4.2, 0.9, 3.8],
    [-2.4, 0.3, 3, 0.6, 1.6],
    [2.5, 0.2, 3, 0.6, 1.6],
  ]) {
    const boulder = add(new IcosahedronGeometry(1, 2), rock, x, -0.1, z);
    boulder.scale.set(w, h, d);
    boulder.rotation.y = x;
  }
  for (let i = 0; i < 5; i++) add(new BoxGeometry(2.6 - i * 0.12, 0.18, 2.6 - i * 0.42), stone, 0, 0.09 + i * 0.16, 1.5 - i * 0.1);

  // Great hall, its wings, and the wall between the towers
  add(new BoxGeometry(4, 3.3, 6), stone, 0, 2.3, -2.4);
  add(createGable(4.5, 2.6, 6.3), slate, 0, 3.95, -2.4);
  add(createGable(3.9, 2.25, 0.1), stone, 0, 3.95, 0.76);
  add(new BoxGeometry(4.4, 2.3, 2), stone, -4.2, 1.7, -1.6);
  add(createGable(2.3, 1.3, 4.4), slate, -4.2, 2.85, -1.6).rotation.y = Math.PI / 2;
  add(new BoxGeometry(4.6, 2.6, 2), stone, 4.4, 1.8, -1.9);
  add(createGable(2.3, 1.3, 4.6), slate, 4.4, 3.1, -1.9).rotation.y = Math.PI / 2;
  for (const x of [-2.02, 2.02]) add(new BoxGeometry(0.4, 3.7, 0.5), stone, x, 2.4, 0.72);

  const windows = []; // [x, y, z, turn, scale]
  for (const [x, z, r, h, roof] of TOWERS) {
    add(new CylinderGeometry(r, r * 1.1, h, 18), stone, x, h / 2 + 0.3, z);
    add(new CylinderGeometry(r * 1.2, r, 0.34, 18), stone, x, h + 0.38, z);
    add(new CylinderGeometry(r * 1.2, r * 1.2, 0.2, 18), stone, x, h + 0.64, z);
    add(new ConeGeometry(r * 1.32, roof, 18), slate, x, h + 0.72 + roof / 2, z);
    add(new CylinderGeometry(0.015, 0.02, 0.5, 6), slate, x, h + 0.9 + roof, z);
    for (let level = 1.7; level < h - 0.2; level += 1.15) {
      for (const turn of [-0.75, 0, 0.75]) {
        if (Math.sin(level * 7.3 + turn * 5.1 + x * 3.7) < -0.35) continue; // somebody is asleep
        const out = r * (1.1 - 0.1 * (level / h)) + 0.012;
        windows.push([x + Math.sin(turn) * out, level, z + Math.cos(turn) * out, turn, 0.3 + r * 0.18]);
      }
    }
  }
  for (const x of [-5.4, -4.7, -4, 3.9, 4.6, 5.3]) windows.push([x, 1.5, x < 0 ? -0.58 : -0.88, 0, 0.62]);
  for (const x of [-1.45, 1.45]) windows.push([x, 1.9, 0.62, 0, 0.8]);
  for (const x of [-0.62, 0, 0.62]) windows.push([x, 3.75, 0.83, 0, x ? 0.75 : 1]);

  const light = new MeshBasicMaterial({ color: 0xffc866 });
  const panes = new InstancedMesh(createLancet(0.42, 1.05), light, windows.length);
  const placer = new Object3D();
  windows.forEach(([x, y, z, turn, scale], i) => {
    placer.position.set(x, y, z);
    placer.rotation.y = turn;
    placer.scale.setScalar(scale);
    placer.updateMatrix();
    panes.setMatrixAt(i, placer.matrix);
  });
  group.add(panes);

  // The gate stands open
  const frame = new Mesh(createLancet(1.7, 2.3), new MeshBasicMaterial({ color: 0x4a3a34 }));
  frame.position.set(0, 0.82, 0.62);
  const gate = new Mesh(createLancet(1.4, 2.1), new MeshBasicMaterial({ color: 0xffd98c }));
  gate.position.set(0, 0.82, 0.635);
  group.add(frame, gate);
  return group;
}
