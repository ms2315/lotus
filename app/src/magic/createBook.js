import { BoxGeometry, Group, Mesh, MeshLambertMaterial } from 'three';

/** A spell book that flies by flapping its covers. The spine looks along +z. */
export function createBook({ color = 0x7c1f24, phase = 0 } = {}) {
  const group = new Group();
  const leather = new MeshLambertMaterial({ color });
  const paper = new MeshLambertMaterial({ color: 0xf1e3c2 });
  const halves = [-1, 1].map((side) => {
    const half = new Group();
    const cover = new Mesh(new BoxGeometry(0.24, 0.014, 0.34), leather);
    cover.position.x = side * 0.12;
    const pages = new Mesh(new BoxGeometry(0.21, 0.035, 0.3), paper);
    pages.position.set(side * 0.107, 0.024, 0);
    half.add(cover, pages);
    group.add(half);
    return half;
  });
  return {
    group,
    update(now) {
      const flap = 0.35 + 0.6 * Math.sin(now * 7.5 + phase);
      halves[0].rotation.z = -flap;
      halves[1].rotation.z = flap;
    },
  };
}
