import {
  BoxGeometry,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  SphereGeometry,
  TorusGeometry,
} from 'three';
import { PATHS } from '../content/landing.js';
import { createCastle } from '../magic/createCastle.js';
import { createLotusFlowers } from '../museum/exhibits/createLotusFlower.js';
import { createGraniteMaterial } from '../museum/exhibits/createLotusStatue.js';
import { createMapTexture, createSpotTexture } from '../museum/textures.js';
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

/** The museum is inside the castle. */
function createMuseum() {
  const group = createCastle();
  group.position.z = -1.5;
  const holder = new Group();
  holder.add(group);
  return { group: holder };
}

/** Her diary is a folded map that floats over dark stone and opens and closes a little. */
function createDiary() {
  const group = new Group();
  const granite = createGraniteMaterial();
  addBox(group, granite, [2.3, 0.2, 1.7], [0, 0.1, 0]);
  addBox(group, granite, [1.8, 0.5, 1.2], [0, 0.45, 0]);

  const map = new Group();
  const texture = createMapTexture(nameOf('diary'));
  const paper = new MeshBasicMaterial({ map: texture, side: DoubleSide });
  const width = 0.62;
  let edge = map;
  const folds = [];
  for (let i = 0; i < 5; i++) {
    // Each panel hangs on the edge of the one before
    const fold = new Group();
    fold.position.x = i ? width : 0;
    const geometry = new PlaneGeometry(width, 2.1).translate(width / 2, 0, 0);
    const uv = geometry.attributes.uv;
    for (let k = 0; k < uv.count; k++) uv.setX(k, (i + uv.getX(k)) / 5);
    const panel = new Mesh(geometry, paper);
    panel.castShadow = true;
    fold.add(panel);
    edge.add(fold);
    edge = fold;
    folds.push(fold);
  }
  const glow = new Mesh(
    new PlaneGeometry(5, 4),
    new MeshBasicMaterial({ map: createSpotTexture('255,205,120'), transparent: true, opacity: 0.35, depthWrite: false }),
  );
  glow.position.set(0, 2.1, -0.7);
  group.add(glow, map);
  return {
    group,
    update(now) {
      const open = 0.34 + 0.1 * Math.sin(now * 0.8);
      folds.forEach((fold, i) => (fold.rotation.y = i ? (i % 2 ? 2 : -2) * open : -open));
      map.position.set(-width * 2.5 * Math.cos(open), 2.15 + Math.sin(now * 1.1) * 0.07, 0);
      map.rotation.x = -0.1;
    },
  };
}

/** What waits at the end of each path. Every group can be tapped. */
export function createDestinations(petalMaterial) {
  const stone = new MeshStandardMaterial({ color: 0x8d8794, roughness: 0.75 });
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
