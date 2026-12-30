import {
  BackSide,
  BufferAttribute,
  BufferGeometry,
  CircleGeometry,
  DoubleSide,
  Group,
  InstancedMesh,
  Mesh,
  MeshLambertMaterial,
  Object3D,
  Points,
  ShaderMaterial,
  SphereGeometry,
} from 'three';
import { createLotusFlowers } from '../museum/exhibits/createLotusFlower.js';
import { createLeafGeometry } from '../scene/objects/createLeafGeometry.js';
import { createLeafTexture } from '../scene/textures/createLeafTexture.js';
import { petalFragment, petalVertex, skyFragment, skyVertex, waterFragment, waterVertex } from './shaders.js';

/** Between the paths and beside them, never on them: [x, z, scale] */
const FLOWERS = [
  [-3.4, 1.6, 0.5],
  [3.6, 1.2, 0.46],
  [-2.3, -5, 0.44],
  [2.5, -5.4, 0.5],
  [-6.6, -1.6, 0.42],
  [6.7, -1.7, 0.45],
  [-4, -9.5, 0.55],
  [4.2, -9.8, 0.5],
  [-10.6, -3.2, 0.5],
  [10.8, -3.4, 0.5],
  [-5.4, 4.6, 0.55],
  [5.8, 4.4, 0.5],
];

function createPads() {
  const map = createLeafTexture(1);
  const material = new MeshLambertMaterial({ map, color: 0xa9c4b4, emissive: 0x10261c, side: DoubleSide });
  const places = FLOWERS.flatMap(([x, z, scale], i) => [
    { x: x + 0.75 * Math.cos(i * 2.4), z: z + 0.75 * Math.sin(i * 2.4), scale: 0.55 + 0.2 * (i % 3), turn: i },
    { x: x - 0.8 * Math.cos(i * 1.9), z: z - 0.8 * Math.sin(i * 1.9), scale: 0.4 + scale * 0.4, turn: i * 2.1 },
  ]);
  const pads = new InstancedMesh(createLeafGeometry(1, 1), material, places.length);
  const placer = new Object3D();
  places.forEach(({ x, z, scale, turn }, i) => {
    placer.position.set(x, 0.012 + (i % 4) * 0.004, z);
    placer.rotation.y = turn;
    placer.scale.setScalar(scale);
    placer.updateMatrix();
    pads.setMatrixAt(i, placer.matrix);
  });
  pads.frustumCulled = false;
  return pads;
}

function createFallingPetals({ time, viewHeight }) {
  const count = 90;
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    positions.set([((i * 0.618) % 1) * 24 - 12, ((i * 0.377) % 1) * 7, ((i * 0.271) % 1) * 20 - 13], i * 3);
    seeds[i] = (i * 0.733) % 1;
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(positions, 3));
  geometry.setAttribute('seed', new BufferAttribute(seeds, 1));
  const petals = new Points(
    geometry,
    new ShaderMaterial({
      uniforms: { time, viewHeight },
      vertexShader: petalVertex,
      fragmentShader: petalFragment,
      transparent: true,
      depthWrite: false,
    }),
  );
  petals.frustumCulled = false;
  petals.renderOrder = 5;
  return petals;
}

/** Night sky, still water, floating flowers and falling petals. */
export function createSurroundings({ time, viewHeight, petalMaterial }) {
  const group = new Group();
  const sky = new Mesh(
    new SphereGeometry(55, 48, 24),
    new ShaderMaterial({ uniforms: { time }, side: BackSide, depthWrite: false, vertexShader: skyVertex, fragmentShader: skyFragment }),
  );
  sky.renderOrder = -1;
  const water = new Mesh(
    new CircleGeometry(52, 64).rotateX(-Math.PI / 2),
    new ShaderMaterial({ uniforms: { time }, vertexShader: waterVertex, fragmentShader: waterFragment }),
  );
  const flowers = createLotusFlowers(
    petalMaterial,
    FLOWERS.map(([x, z, scale], i) => ({ x, y: 0.03, z, scale, turn: i * 1.3 })),
  );
  group.add(sky, water, createPads(), flowers, createFallingPetals({ time, viewHeight }));
  return group;
}
