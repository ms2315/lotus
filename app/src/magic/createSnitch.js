import { DoubleSide, Group, Mesh, MeshLambertMaterial, SphereGeometry, TorusGeometry } from 'three';

/** A little golden ball with silver wings that never keeps still. */
export function createSnitch() {
  const group = new Group();
  const gold = new MeshLambertMaterial({ color: 0xf2c04a, emissive: 0x7a5510 });
  const silver = new MeshLambertMaterial({ color: 0xffffff, emissive: 0x55585c, transparent: true, opacity: 0.8, side: DoubleSide });
  group.add(new Mesh(new SphereGeometry(0.055, 24, 16), gold));
  group.add(new Mesh(new TorusGeometry(0.055, 0.004, 8, 40), gold));
  const feather = new SphereGeometry(1, 14, 8).scale(0.13, 0.03, 0.006).translate(0.13, 0, 0);
  const wings = [-1, 1].map((side) => {
    const wing = new Group();
    for (let i = 0; i < 3; i++) {
      const blade = new Mesh(feather, silver);
      blade.rotation.z = 0.5 - i * 0.28;
      blade.scale.setScalar(1 - i * 0.2);
      wing.add(blade);
    }
    wing.position.x = side * 0.045;
    wing.scale.x = side;
    group.add(wing);
    return wing;
  });
  return {
    group,
    update(now) {
      wings.forEach((wing, i) => (wing.rotation.y = (i ? 1 : -1) * Math.sin(now * 38) * 0.7));
    },
  };
}
