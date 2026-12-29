import {
  BoxGeometry,
  BufferGeometry,
  CylinderGeometry,
  Float32BufferAttribute,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  SphereGeometry,
  TorusGeometry,
} from 'three';
import { PATHS } from '../content/landing.js';
import { createLotusFlowers } from '../museum/exhibits/createLotusFlower.js';
import { createGraniteMaterial } from '../museum/exhibits/createLotusStatue.js';
import { createSpotTexture, createTextTexture } from '../museum/textures.js';
import { createFlowerHeart } from '../scene/objects/createFlowerHeart.js';
import { DESTINATIONS } from './map.js';

const nameOf = (wanted) => PATHS.find(({ place }) => place === wanted).name;

function addBox(group, material, [width, height, depth], [x, y, z]) {
  const box = new Mesh(new BoxGeometry(width, height, depth), material);
  box.position.set(x, y, z);
  box.castShadow = box.receiveShadow = true;
  group.add(box);
  return box;
}

/** The letters are a mask over one flat colour, so they stay clear from far away. */
function createLettering(text, width, height, color) {
  const alphaMap = createTextTexture([{ text, y: 0.5, size: 150 }], {
    width: 1024,
    height: (1024 * height) / width,
    ground: '#000000',
    color: '#ffffff',
  });
  return new Mesh(
    new PlaneGeometry(width, height),
    new MeshBasicMaterial({ color, alphaMap, transparent: true, depthWrite: false }),
  );
}

/** A great lotus in a round basin, breathing slowly. */
function createPond({ stone, petalMaterial }) {
  const group = new Group();
  const rim = new Mesh(new TorusGeometry(1.75, 0.16, 18, 72).rotateX(Math.PI / 2), stone);
  rim.position.y = 0.12;
  rim.castShadow = rim.receiveShadow = true;
  const glow = new Mesh(
    new PlaneGeometry(6.5, 6.5).rotateX(-Math.PI / 2),
    new MeshBasicMaterial({ map: createSpotTexture('255,247,222'), transparent: true, depthWrite: false }),
  );
  glow.position.y = 0.04;

  const flower = createLotusFlowers(petalMaterial);
  const heart = createFlowerHeart();
  heart.update(1);
  flower.add(heart.group);
  flower.position.y = 0.28;
  group.add(rim, glow, flower);
  return {
    group,
    update(now) {
      flower.scale.setScalar(1.5 + Math.sin(now * 0.9) * 0.025);
      flower.rotation.y = now * 0.05;
      glow.material.opacity = 0.75 + Math.sin(now * 0.9) * 0.2;
    },
  };
}

function createGable(width, height, depth, material) {
  const x = width / 2;
  const z = depth / 2;
  const [a, b, c, d, e, f] = [[-x, 0, z], [x, 0, z], [0, height, z], [-x, 0, -z], [x, 0, -z], [0, height, -z]];
  const triangles = [a, b, c, e, d, f, a, c, f, a, f, d, b, e, f, b, f, c, a, d, e, a, e, b];
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(triangles.flat(), 3));
  geometry.computeVertexNormals();
  const gable = new Mesh(geometry, material);
  gable.castShadow = true;
  return gable;
}

/** A small white temple of a museum. */
function createMuseum({ stone }) {
  const group = new Group();
  for (let i = 0; i < 4; i++) addBox(group, stone, [8.4 - i * 0.4, 0.16, 5 - i * 0.55], [0, 0.08 + i * 0.16, -0.2]);
  addBox(group, stone, [6.2, 3, 2.2], [0, 2.1, -0.9]);

  const doorway = new Mesh(new PlaneGeometry(1.5, 2.3), new MeshBasicMaterial({ color: 0xffe9bd }));
  doorway.position.set(0, 1.8, 0.21);
  group.add(doorway);
  addBox(group, stone, [1.8, 0.14, 0.14], [0, 3.02, 0.24]);
  for (const x of [-0.82, 0.82]) addBox(group, stone, [0.14, 2.36, 0.14], [x, 1.82, 0.24]);

  const shaft = new CylinderGeometry(0.19, 0.235, 2.7, 24);
  const drum = new CylinderGeometry(0.31, 0.27, 0.16, 24);
  for (const x of [-3, -1.9, -1.15, 1.15, 1.9, 3]) {
    for (const [geometry, y] of [
      [shaft, 2.07],
      [drum, 0.72],
      [drum, 3.48],
    ]) {
      const part = new Mesh(geometry, stone);
      part.position.set(x, y, 1.05);
      part.castShadow = true;
      group.add(part);
    }
  }
  addBox(group, stone, [7, 0.5, 3.6], [0, 3.82, -0.2]);
  const gable = createGable(7.4, 1.35, 3.8, stone);
  gable.position.set(0, 4.07, -0.2);
  group.add(gable);
  const name = createLettering(nameOf('museum'), 4, 0.5, '#8a6a4c');
  name.position.set(0, 3.82, 1.62);
  group.add(name);
  return { group };
}

/** A great leather diary floating over dark stone. */
function createDiary() {
  const group = new Group();
  const granite = createGraniteMaterial();
  addBox(group, granite, [2.3, 0.2, 1.7], [0, 0.1, 0]);
  addBox(group, granite, [1.8, 0.5, 1.2], [0, 0.45, 0]);

  const book = new Group();
  const leather = new MeshStandardMaterial({ color: 0x7b5236, roughness: 0.6 });
  const dark = new MeshStandardMaterial({ color: 0x573722, roughness: 0.6 });
  const paper = new MeshStandardMaterial({ color: 0xf5ecd9, roughness: 1 });
  const gold = new MeshStandardMaterial({ color: 0xd9b565, roughness: 0.35, emissive: 0x4a3208 });
  addBox(book, paper, [1.5, 2.12, 0.3], [0.02, 0, 0]);
  for (const z of [-0.18, 0.18]) addBox(book, leather, [1.64, 2.26, 0.06], [0.03, 0, z]);
  addBox(book, dark, [0.07, 2.26, 0.42], [-0.8, 0, 0]);
  for (const y of [-1.02, 1.02]) addBox(book, gold, [1.36, 0.014, 0.01], [0.06, y, 0.213]);
  for (const x of [-0.62, 0.74]) addBox(book, gold, [0.014, 2.05, 0.01], [x, 0, 0.213]);
  addBox(book, new MeshStandardMaterial({ color: 0xa33f3a, roughness: 0.8 }), [0.09, 0.55, 0.012], [0.4, -1.28, 0]);
  const title = createLettering(nameOf('diary'), 1.9, 0.5, '#ffe9b8');
  title.position.set(0.06, 0.3, 0.235);
  book.add(title);
  group.add(book);
  return {
    group,
    update(now) {
      book.position.y = 2.1 + Math.sin(now * 1.1) * 0.07;
      book.rotation.set(-0.14, Math.sin(now * 0.5) * 0.16, 0.03);
    },
  };
}

/** What waits at the end of each path. Every group can be tapped. */
export function createDestinations(petalMaterial) {
  const stone = new MeshStandardMaterial({ color: 0xfbf7ef, roughness: 0.75 });
  const makers = { pond: createPond, museum: createMuseum, diary: createDiary };

  return Object.entries(makers).map(([place, make]) => {
    const destination = make({ stone, petalMaterial });
    const { at } = DESTINATIONS[place];
    destination.group.position.copy(at);
    // Turned towards the round stone where the paths begin
    destination.group.rotation.y = Math.atan2(-at.x, 4 - at.z);

    const target = new Mesh(new SphereGeometry(place === 'museum' ? 3.6 : 2.1, 12, 8), new MeshBasicMaterial({ visible: false }));
    target.position.y = 1.5;
    target.userData.place = place;
    destination.group.add(target);
    return { place, target, ...destination };
  });
}
