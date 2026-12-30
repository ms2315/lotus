import {
  BoxGeometry,
  CatmullRomCurve3,
  CylinderGeometry,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  PlaneGeometry,
  ShaderMaterial,
  SphereGeometry,
  TubeGeometry,
  Vector3,
} from 'three';
import { MUSEUM, ROOMS } from '../../content/museum.js';
import { createBroom } from '../../magic/createBroom.js';
import { createLancet } from '../../magic/createCastle.js';
import { HOUSES } from '../../magic/houses.js';
import { DOOR_HEIGHT, DOORWAYS, HALF_LENGTH, HALF_WIDTH, HALL, HEIGHT, WALLS } from '../plan.js';
import { blowInWind } from '../wind.js';
import { createBannerTexture, createFloorTexture, createGlassTexture, createSpotTexture, createStoneTexture, createTextTexture } from '../textures.js';

const SPRING = 4.3; // height at which the vaults begin
const RUGS = { portraits: 'lion', sketches: 'badger', statues: 'serpent', holograms: 'raven' };

/** Lays a picture that covers `size` metres on every side of a box, whatever the shape of the box. */
function layInMetres(geometry, size) {
  const { position, normal, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i++) {
    const alongX = Math.abs(normal.getX(i)) > 0.5;
    const flat = Math.abs(normal.getY(i)) > 0.5;
    uv.setXY(i, (alongX ? position.getZ(i) : position.getX(i)) / size, (flat ? position.getZ(i) : position.getY(i)) / size);
  }
  return geometry;
}

function createShell(stone, trimStone) {
  const walls = new Group();
  const trim = new Group();
  const addBox = (group, material, { x0, x1, z0, z1 }, bottom, top, grow = 0) => {
    const geometry = new BoxGeometry(x1 - x0 + grow, top - bottom, z1 - z0 + grow);
    geometry.translate((x0 + x1) / 2, (bottom + top) / 2, (z0 + z1) / 2);
    const box = new Mesh(layInMetres(geometry, 3), material);
    box.receiveShadow = true;
    group.add(box);
  };

  for (const footprint of WALLS) {
    addBox(walls, stone, footprint, 0, HEIGHT);
    addBox(trim, trimStone, footprint, 0, 0.3, 0.08);
    addBox(trim, trimStone, footprint, SPRING - 0.1, SPRING + 0.04, 0.1);
  }
  for (const { x, z, halfWidth } of DOORWAYS) {
    addBox(walls, stone, { x0: x - 0.15, x1: x + 0.15, z0: z - halfWidth, z1: z + halfWidth }, DOOR_HEIGHT, HEIGHT);
  }
  return { walls, trim };
}

/** A pointed arch over `span` metres, in the x-y plane, standing on y = 0. */
function createArch(span, rise, radius) {
  const half = span / 2;
  const points = [];
  for (let i = -10; i <= 10; i++) {
    const t = i / 10;
    points.push(new Vector3(t * half, rise * (1 - Math.abs(t) ** 1.9) * (1 - 0.1 * (1 - Math.abs(t))) , 0));
  }
  return new TubeGeometry(new CatmullRomCurve3(points, false, 'catmullrom', 0.2), 40, radius, 7);
}

/** Vaults, columns and pointed doorways. */
function createStonework(stone) {
  const group = new Group();
  const add = (geometry, x, y, z, turn = 0) => {
    const mesh = new Mesh(geometry, stone);
    mesh.position.set(x, y, z);
    mesh.rotation.y = turn;
    group.add(mesh);
  };
  const shaft = new CylinderGeometry(0.13, 0.15, SPRING, 14);
  const foot = new CylinderGeometry(0.2, 0.26, 0.34, 14);
  const capital = new CylinderGeometry(0.27, 0.15, 0.3, 14);
  const addColumn = (x, z) => {
    add(shaft, x, SPRING / 2, z);
    add(foot, x, 0.17, z);
    add(capital, x, SPRING - 0.1, z);
  };

  // Across the hall
  const hallArch = createArch(HALL * 2 - 0.3, HEIGHT - SPRING - 0.15, 0.11);
  for (const z of [-11.4, -3.7, 0, 3.7, 11.4]) {
    add(hallArch, 0, SPRING, z);
    for (const side of [-1, 1]) addColumn(side * (HALL - 0.24), z);
  }
  // Across the rooms
  const width = HALF_WIDTH - HALL;
  const roomArch = createArch(width - 0.3, HEIGHT - SPRING - 0.15, 0.1);
  for (const side of [-1, 1]) {
    for (const z of [-11.7, -7.8, -4.2, -0.35, 0.35, 4.35, 7.65, 11.7]) add(roomArch, side * (HALL + width / 2), SPRING, z);
    for (const z of [-11.55, -0.45]) {
      addColumn(side * (HALF_WIDTH - 0.4), z);
      addColumn(side * (HALL + 0.45), z);
    }
  }
  // Round the doors
  for (const { x, z, halfWidth } of DOORWAYS) {
    const arch = createArch(halfWidth * 2 + 0.1, 0.72, 0.1);
    for (const face of [-0.2, 0.2]) {
      add(arch, x + face, DOOR_HEIGHT - 0.62, z, Math.PI / 2);
      for (const side of [-1, 1]) {
        add(new CylinderGeometry(0.09, 0.11, DOOR_HEIGHT - 0.6, 12), x + face, (DOOR_HEIGHT - 0.6) / 2, z + side * halfWidth);
      }
    }
  }
  return group;
}

/** The ceiling shows the night sky outside. */
function createCeiling(time) {
  const ceiling = new Mesh(
    new PlaneGeometry(HALF_WIDTH * 2, HALF_LENGTH * 2).rotateX(Math.PI / 2),
    new ShaderMaterial({
      uniforms: { time },
      vertexShader: 'varying vec2 vAt;void main(){vAt=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `
uniform float time;
varying vec2 vAt;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y);
}
void main() {
  vec2 p = vAt * .32 + vec2(time * .02, time * .008);
  float cloud = noise(p) * .5 + noise(p * 2.1) * .28 + noise(p * 4.3) * .15 + noise(p * 9.) * .07;
  vec3 c = mix(vec3(.04, .06, .17), vec3(.30, .26, .46), smoothstep(.42, .78, cloud));
  c += vec3(.35, .22, .12) * smoothstep(.62, .85, cloud) * .5;
  for (int k = 0; k < 2; k++) {
    float scale = k == 0 ? 3.2 : 6.;
    vec2 cell = floor(vAt * scale);
    float s = hash(cell + float(k) * 17.);
    vec2 at = fract(vAt * scale) - .5 - (vec2(hash(cell + 3.), hash(cell + 7.)) - .5) * .5;
    if (s > .8) c += vec3(1., .94, .8) * smoothstep(.11, 0., length(at)) * (.5 + .5 * sin(time * 1.4 + s * 900.)) * (1. - smoothstep(.5, .7, cloud));
  }
  gl_FragColor = vec4(c, 1.);
}`,
    }),
  );
  ceiling.position.y = HEIGHT;
  return ceiling;
}

function createSign(lines, width, height, color) {
  return new Mesh(
    new PlaneGeometry(width, height),
    new MeshBasicMaterial({
      map: createTextTexture(lines, { width: 1024, height: (1024 * height) / width, color }),
      transparent: true,
      depthWrite: false,
    }),
  );
}

function createSigns() {
  const group = new Group();
  const title = createSign([{ text: MUSEUM.title, y: 0.5, size: 120 }], 6, 0.9, '#5a2c14');
  title.position.set(0, 3.72, -HALF_LENGTH + 0.18);
  group.add(title);
  for (const { room, x, z } of DOORWAYS) {
    const { name } = ROOMS.find(({ id }) => id === room);
    const sign = createSign([{ text: name, y: 0.5, size: 128 }], 2.9, 0.5, '#5a2c14');
    const inward = -Math.sign(x);
    sign.position.set(x + inward * 0.18, DOOR_HEIGHT + 0.45, z);
    sign.rotation.y = (inward * Math.PI) / 2;
    group.add(sign);
  }
  return group;
}

/** Moonlit leaded glass, high above the pictures. */
function createWindows(stone) {
  const group = new Group();
  const glass = new MeshBasicMaterial({ map: createGlassTexture() });
  const pane = createLancet(1.25, 2.1);
  const uv = pane.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 1.25 + 0.5, uv.getY(i) / 2.1);
  const frame = createLancet(1.5, 2.32);
  const add = (x, z, turn) => {
    const ahead = [Math.sin(turn), Math.cos(turn)];
    for (const [geometry, material, out, y] of [
      [frame, stone, 0.165, SPRING + 0.12],
      [pane, glass, 0.18, SPRING + 0.23],
    ]) {
      const mesh = new Mesh(geometry, material);
      mesh.position.set(x + ahead[0] * out, y, z + ahead[1] * out);
      mesh.rotation.y = turn;
      group.add(mesh);
    }
  };
  for (const x of [-1.7, 0, 1.7]) add(x, -HALF_LENGTH, 0);
  for (const x of [-1.7, 0, 1.7]) add(x, HALF_LENGTH, Math.PI);
  for (const side of [-1, 1]) for (const z of [-9.6, -6, -2.3, 2.3, 6, 9.6]) add(side * HALF_WIDTH, z, (-side * Math.PI) / 2);
  return group;
}

function createBanners(time) {
  const group = new Group();
  const cloths = Object.values(HOUSES).map((house) =>
    blowInWind(new MeshLambertMaterial({ map: createBannerTexture(house), transparent: true, side: DoubleSide }), time, {
      loose: '1.7 * clamp(.5 - position.y / 2.7, 0., 1.)',
    }),
  );
  const geometry = new PlaneGeometry(1.15, 2.7, 10, 14);
  const { position } = geometry.attributes;
  for (let i = 0; i < position.count; i++) position.setZ(i, 0.05 * Math.sin(position.getX(i) * 9) * (0.3 - position.getY(i) * 0.4));
  geometry.computeVertexNormals();
  const rod = new CylinderGeometry(0.022, 0.022, 1.4, 10).rotateZ(Math.PI / 2);
  const gold = new MeshLambertMaterial({ color: 0xd8ab4c, emissive: 0x3a2806 });
  const add = (house, x, y, z, turn) => {
    const banner = new Group();
    const pole = new Mesh(rod, gold);
    pole.position.y = 1.35;
    banner.add(new Mesh(geometry, cloths[house]), pole);
    banner.position.set(x, y, z);
    banner.rotation.y = turn;
    group.add(banner);
  };
  for (const side of [-1, 1]) {
    const turn = (-side * Math.PI) / 2;
    add(side < 0 ? 0 : 1, side * (HALL - 0.3), 2.75, 1.85, turn);
    add(side < 0 ? 2 : 3, side * (HALL - 0.3), 2.75, -1.85, turn);
    add(side < 0 ? 3 : 2, side * (HALL - 0.3), 2.75, 9.6, turn);
    add(side < 0 ? 1 : 0, side * (HALL - 0.3), 2.75, -9.6, turn);
  }
  return group;
}

/** Benches, cauldrons, piles of spell books, carpets, and broomsticks against the walls. */
function createFurniture() {
  const group = new Group();
  const wood = new MeshLambertMaterial({ color: 0x5f3d26 });
  const iron = new MeshLambertMaterial({ color: 0x35343a });
  const potion = new MeshBasicMaterial({ color: 0x9be86b });
  const add = (geometry, material, x, y, z, turn = 0) => {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.rotation.y = turn;
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  };
  const carpet = (color, x, z, w, d, y = 0.012) => {
    const mesh = add(new PlaneGeometry(w, d).rotateX(-Math.PI / 2), new MeshLambertMaterial({ color }), x, y, z);
    mesh.castShadow = false;
  };

  carpet(HOUSES.lion.trim, 0, 1.2, 2.3, 21);
  carpet(HOUSES.lion.cloth, 0, 1.2, 2.05, 20.8, 0.018);
  for (const { room, x, z } of DOORWAYS) {
    const { cloth, trim } = HOUSES[RUGS[room]];
    carpet(trim, Math.sign(x) * 9.6, z, 4.9, 4.1);
    carpet(cloth, Math.sign(x) * 9.6, z, 4.6, 3.8, 0.018);
  }

  const spines = [0x7c1f24, 0x25436f, 0x2d5a3c, 0x8a6424, 0x4b2f55].map((color) => new MeshLambertMaterial({ color }));
  for (const side of [-1, 1]) {
    add(new BoxGeometry(0.46, 0.09, 1.7), wood, side * (HALL - 0.62), 0.46, 0);
    for (const z of [-0.7, 0.7]) add(new BoxGeometry(0.4, 0.42, 0.08), wood, side * (HALL - 0.62), 0.21, z);

    const corner = side * (HALL - 0.85);
    // A cauldron with something green in it
    add(new SphereGeometry(0.36, 24, 16, 0, Math.PI * 2, 0.9), iron, corner, 0.42, HALF_LENGTH - 0.95);
    add(new CylinderGeometry(0.31, 0.29, 0.05, 28, 1, true), iron, corner, 0.66, HALF_LENGTH - 0.95);
    add(new CylinderGeometry(0.28, 0.28, 0.01, 28), potion, corner, 0.63, HALF_LENGTH - 0.95).castShadow = false;
    // Books that somebody left in a hurry
    for (let i = 0; i < 6; i++) {
      add(new BoxGeometry(0.52 - i * 0.03, 0.095, 0.38), spines[(i + (side > 0 ? 2 : 0)) % 5], corner, 0.05 + i * 0.1, -HALF_LENGTH + 0.75, Math.sin(i * 2.3) * 0.3);
    }
  }

  // Crossed broomsticks above the middle of the hall walls
  for (const side of [-1, 1]) {
    for (const lean of [-0.6, 0.6]) {
      const broom = createBroom();
      broom.position.set(side * (HALL - 0.24), 2.15, Math.sin(lean) * -0.35);
      broom.rotation.set(-Math.PI / 2 + lean, 0, 0);
      group.add(broom);
    }
  }
  return group;
}

/** The inside of the castle: stone, vaults, stained glass, banners and an enchanted ceiling. */
export function createBuilding(time) {
  const group = new Group();
  const map = createStoneTexture();
  const stone = new MeshLambertMaterial({ color: 0xe0d6cc, map });
  const trimStone = new MeshLambertMaterial({ color: 0xbfb0a2, map });
  const plain = new MeshLambertMaterial({ color: 0xa8998c });

  const { walls, trim } = createShell(stone, trimStone);
  const flags = createFloorTexture();
  flags.repeat.set(10, 8);
  const floor = new Mesh(new PlaneGeometry(HALF_WIDTH * 2, HALF_LENGTH * 2).rotateX(-Math.PI / 2), new MeshLambertMaterial({ map: flags }));
  floor.receiveShadow = true;
  group.add(walls, trim, floor, createStonework(plain), createCeiling(time), createWindows(plain), createSigns(), createBanners(time), createFurniture());

  // Candlelight on the floor
  const pool = new MeshBasicMaterial({ map: createSpotTexture('255,190,110'), transparent: true, opacity: 0.2, depthWrite: false });
  for (const [x, z] of [[0, -8], [0, 0], [0, 8], ...DOORWAYS.map(({ x, z }) => [Math.sign(x) * 9.6, z])]) {
    const light = new Mesh(new PlaneGeometry(9, 9).rotateX(-Math.PI / 2), pool);
    light.position.set(x, 0.024, z);
    group.add(light);
  }
  return { group, floor, walls };
}
