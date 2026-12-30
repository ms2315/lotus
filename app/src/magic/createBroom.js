import {
  CatmullRomCurve3,
  CylinderGeometry,
  Group,
  InstancedMesh,
  Mesh,
  MeshLambertMaterial,
  Object3D,
  TorusGeometry,
  TubeGeometry,
  Vector3,
} from 'three';

const TWIGS = 90;

/** A flying broomstick, 1.9 m long. The handle points along +z. */
export function createBroom() {
  const group = new Group();
  const wood = new MeshLambertMaterial({ color: 0x6d3f22 });
  const straw = new MeshLambertMaterial({ color: 0xb98a4a });
  const gold = new MeshLambertMaterial({ color: 0xe0b354, emissive: 0x4a3208 });

  const line = new CatmullRomCurve3([
    new Vector3(0, 0, -0.35),
    new Vector3(0, 0.03, 0.1),
    new Vector3(0, -0.01, 0.55),
    new Vector3(0, 0.06, 1.05),
  ]);
  group.add(new Mesh(new TubeGeometry(line, 30, 0.02, 10), wood));

  const twigs = new InstancedMesh(new CylinderGeometry(0.004, 0.008, 1, 5).translate(0, -0.5, 0), straw, TWIGS);
  const placer = new Object3D();
  for (let i = 0; i < TWIGS; i++) {
    const angle = i * 2.4;
    const out = Math.sqrt((i + 0.5) / TWIGS);
    placer.position.set(Math.cos(angle) * 0.032 * out, Math.sin(angle) * 0.032 * out, -0.3);
    placer.rotation.set(Math.PI / 2 - Math.sin(angle) * 0.2 * out, 0, Math.cos(angle) * 0.2 * out);
    placer.scale.set(1, 0.55 + 0.12 * Math.sin(i * 1.7), 1);
    placer.updateMatrix();
    twigs.setMatrixAt(i, placer.matrix);
  }
  group.add(twigs);
  for (const [z, r] of [
    [-0.31, 0.04],
    [-0.39, 0.055],
  ]) {
    const band = new Mesh(new TorusGeometry(r, 0.009, 8, 24), gold);
    band.position.z = z;
    group.add(band);
  }
  group.traverse((node) => (node.castShadow = true));
  return group;
}
