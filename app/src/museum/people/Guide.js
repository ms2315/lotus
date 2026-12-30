import {
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  CylinderGeometry,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  InstancedMesh,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  SphereGeometry,
  sRGBEncoding,
  TorusGeometry,
  Vector2,
} from 'three';
import { TAU } from '../../lib/math.js';

const COLORS = {
  skin: 0xc58f69,
  hair: 0x211813,
  jacket: 0x59565f,
  lapel: 0x4c4952,
  shirt: 0xfbf8f2,
  trousers: 0x4a4541,
  shoes: 0x5b3b28,
  white: 0xffffff,
  iris: 0x2b1a10,
  lips: 0xa8675a,
  robe: 0x2b2731,
  lining: 0x8a161c,
  wood: 0x7a4a28,
  gold: 0xe0b354,
};

// Outline of the jacket: [radius, height]
const TORSO = [
  [0.176, 0.8],
  [0.174, 0.95],
  [0.16, 1.08],
  [0.176, 1.24],
  [0.196, 1.36],
  [0.19, 1.43],
  [0.14, 1.49],
  [0.058, 1.53],
];
const TORSO_DEPTH = 0.66;

function torsoRadius(y) {
  const i = Math.max(1, TORSO.findIndex(([, height]) => height >= y));
  const [r0, y0] = TORSO[i - 1];
  const [r1, y1] = TORSO[i];
  return r0 + ((r1 - r0) * (y - y0)) / (y1 - y0);
}

/** Cloth lying on the chest between two edges, given as angles from the middle for t from 0 to 1. */
function createChestPatch(bottom, top, from, to, lift) {
  const rows = 14;
  const columns = 8;
  const positions = [];
  const indices = [];
  for (let j = 0; j <= rows; j++) {
    const t = j / rows;
    const y = bottom + (top - bottom) * t;
    const r = torsoRadius(y) + lift;
    for (let i = 0; i <= columns; i++) {
      const angle = from(t) + ((to(t) - from(t)) * i) / columns;
      positions.push(Math.sin(angle) * r, y, Math.cos(angle) * r * TORSO_DEPTH + lift);
      if (i === columns || j === rows) continue;
      const a = j * (columns + 1) + i;
      indices.push(a, a + 1, a + columns + 1, a + 1, a + columns + 2, a + columns + 1);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function createStripes(first, second) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 ? first : second;
    ctx.fillRect(i * 32, 0, 32, 32);
  }
  ctx.fillStyle = 'rgba(0,0,0,.12)';
  for (let x = 0; x < 256; x += 4) ctx.fillRect(x, 0, 1, 32);
  const texture = new CanvasTexture(canvas);
  texture.encoding = sRGBEncoding;
  return texture;
}

const STRIDE = 2.7; // radians of the walk cycle per metre
const turnTowards = (from, to, amount) => {
  const difference = ((((to - from + Math.PI) % TAU) + TAU) % TAU) - Math.PI;
  return from + difference * amount;
};

/** The wizard who shows visitors around: medium wavy hair, full beard, black robe, striped scarf, wand. */
export class Guide {
  group = new Group();
  heading = 0;
  #targetHeading = 0;
  #pace = 0;
  #cycle = 0;
  #gesture = 0;
  #gestureGoal = 0;
  #hand = 0; // 0 is his right hand, 1 his left
  #materials = Object.fromEntries(
    Object.entries(COLORS).map(([name, color]) => [
      name,
      new MeshStandardMaterial({ color, roughness: name === 'shoes' ? 0.45 : 0.85, side: DoubleSide }),
    ]),
  );

  constructor() {
    this.body = new Group();
    this.group.add(this.body);
    this.#buildTorso();
    this.#buildRobe();
    this.legs = [-1, 1].map((side) => this.#buildLeg(side));
    this.arms = [-1, 1].map((side) => this.#buildArm(side));
    this.head = this.#buildHead();
    this.group.traverse((node) => (node.castShadow = true));
  }

  get position() {
    return this.group.position;
  }

  face(heading) {
    this.#targetHeading = heading;
  }

  /** Holds a hand out towards what he is talking about. */
  present(on, hand = 0) {
    this.#gestureGoal = on ? 1 : 0;
    if (on) this.#hand = hand;
  }

  /** `speed` in metres per second. */
  update(dt, now, speed) {
    const ease = (rate) => 1 - Math.exp(-dt * rate);
    this.heading = turnTowards(this.heading, this.#targetHeading, ease(9));
    this.group.rotation.y = this.heading;

    this.#pace += (Math.min(1, speed / 2) - this.#pace) * ease(9);
    this.#cycle += speed * dt * STRIDE;
    this.#gesture += (this.#gestureGoal - this.#gesture) * ease(4);
    const pace = this.#pace;

    this.legs.forEach(({ hip, knee }, i) => {
      const phase = this.#cycle + i * Math.PI;
      hip.rotation.x = -Math.sin(phase) * 0.55 * pace;
      knee.rotation.x = Math.max(0, Math.cos(phase)) * 0.85 * pace;
    });
    this.arms.forEach(({ shoulder, elbow }, i) => {
      const swing = Math.sin(this.#cycle + i * Math.PI) * 0.45 * pace;
      const raised = i === this.#hand ? this.#gesture : 0;
      const talk = Math.sin(now * 1.7) * 0.06 * raised;
      shoulder.rotation.x = swing * (1 - raised) - 0.62 * raised + talk;
      shoulder.rotation.z = (i === 0 ? -1 : 1) * (0.09 + 0.5 * raised);
      elbow.rotation.x = -(0.16 + 0.35 * pace) * (1 - raised) - (0.75 + talk) * raised;
    });

    // The robe swings back and gives the legs room
    this.robe.scale.z = 0.78 + 0.5 * pace;
    this.robe.rotation.x = 0.07 * pace + Math.sin(now * 1.3) * 0.006;
    this.spark.scale.setScalar(this.#gesture * (1 + 0.25 * Math.sin(now * 9)) + 0.001);

    this.body.position.y = Math.abs(Math.cos(this.#cycle)) * 0.03 * pace + Math.sin(now * 1.6) * 0.003;
    this.head.rotation.set(Math.sin(now * 0.9) * 0.02, Math.sin(now * 0.45) * 0.12 * (1 - pace), 0);
  }

  #add(parent, geometry, material, position = [0, 0, 0], scale = null, rotation = null) {
    const mesh = new Mesh(geometry, this.#materials[material]);
    mesh.position.set(...position);
    if (scale) mesh.scale.set(...scale);
    if (rotation) mesh.rotation.set(...rotation);
    parent.add(mesh);
    return mesh;
  }

  #buildTorso() {
    const profile = TORSO.map(([r, y]) => new Vector2(r, y));
    this.#add(this.body, new LatheGeometry(profile, 40), 'jacket', [0, 0, 0], [1, 1, TORSO_DEPTH]);

    // Open jacket: a shirt in a V, with lapels along its edges
    const edge = (t) => 0.02 + 0.5 * t ** 0.8;
    this.#add(this.body, createChestPatch(1.12, 1.52, (t) => -edge(t), edge, 0.002), 'shirt');
    for (const side of [-1, 1]) {
      const lapel = createChestPatch(1.1, 1.49, (t) => side * edge(t), (t) => side * (edge(t) + 0.3 * Math.sin(Math.PI * t ** 1.4) + 0.05), 0.007);
      this.#add(this.body, lapel, 'lapel');
      this.#add(this.body, new BoxGeometry(0.05, 0.028, 0.012), 'shirt', [side * 0.032, 1.528, 0.052], null, [-0.5, side * 0.5, side * -0.5]);
    }
    for (const y of [1.06, 0.98]) this.#add(this.body, new SphereGeometry(0.01, 10, 8), 'shoes', [0.012, y, torsoRadius(y) * TORSO_DEPTH + 0.002]);
    this.#add(this.body, new CylinderGeometry(0.052, 0.06, 0.14, 20), 'skin', [0, 1.55, 0]);
  }

  /** Open at the front, lined in red, with a striped scarf. */
  #buildRobe() {
    this.robe = new Group();
    const open = 0.42;
    const around = [open, TAU - 2 * open];
    const profile = [[0.33, 0.1], [0.27, 0.5], [0.232, 0.9], [0.225, 1.2], [0.232, 1.36], [0.215, 1.45], [0.14, 1.515], [0.075, 1.545]];
    this.#add(this.robe, new LatheGeometry(profile.map(([r, y]) => new Vector2(r, y)), 48, ...around), 'robe');
    this.#add(this.robe, new LatheGeometry(profile.map(([r, y]) => new Vector2(r - 0.008, y - 0.004)), 48, ...around), 'lining');
    this.body.add(this.robe);

    const stripes = new MeshStandardMaterial({ map: createStripes('#8a161c', '#dcae42'), roughness: 0.95 });
    const wrap = new Mesh(new TorusGeometry(0.088, 0.036, 14, 40).rotateX(Math.PI / 2), stripes);
    wrap.position.set(0, 1.535, 0.008);
    wrap.rotation.x = 0.18;
    this.body.add(wrap);
    for (const [x, length, lean] of [[-0.062, 0.4, 0.05], [0.066, 0.52, -0.04]]) {
      const end = new Mesh(new BoxGeometry(length, 0.085, 0.02), stripes);
      end.position.set(x, 1.5 - length / 2, 0.158);
      end.rotation.set(0.02, 0, Math.PI / 2 + lean);
      this.body.add(end);
    }
    this.#add(this.body, new SphereGeometry(1, 14, 10), 'gold', [0.14, 1.3, 0.12], [0.022, 0.028, 0.008], [0, 0.7, 0]);
  }

  #buildLeg(side) {
    const hip = new Group();
    hip.position.set(side * 0.085, 0.9, 0);
    this.#add(hip, new SphereGeometry(0.088, 18, 14), 'trousers');
    this.#add(hip, new CylinderGeometry(0.088, 0.066, 0.42, 20), 'trousers', [0, -0.21, 0]);

    const knee = new Group();
    knee.position.y = -0.42;
    this.#add(knee, new SphereGeometry(0.066, 16, 12), 'trousers');
    this.#add(knee, new CylinderGeometry(0.066, 0.056, 0.4, 20), 'trousers', [0, -0.2, 0]);
    this.#add(knee, new SphereGeometry(1, 18, 12), 'shoes', [0, -0.44, 0.045], [0.052, 0.042, 0.125]);
    this.#add(knee, new BoxGeometry(0.086, 0.02, 0.23), 'hair', [0, -0.47, 0.042]);

    hip.add(knee);
    this.body.add(hip);
    return { hip, knee };
  }

  #buildArm(side) {
    const shoulder = new Group();
    shoulder.position.set(side * 0.19, 1.405, 0);
    this.#add(shoulder, new SphereGeometry(0.058, 18, 14), 'jacket');
    this.#add(shoulder, new CylinderGeometry(0.058, 0.048, 0.28, 18), 'jacket', [0, -0.14, 0]);

    const elbow = new Group();
    elbow.position.y = -0.28;
    this.#add(elbow, new SphereGeometry(0.048, 16, 12), 'jacket');
    this.#add(elbow, new CylinderGeometry(0.047, 0.039, 0.24, 18), 'jacket', [0, -0.12, 0]);
    this.#add(elbow, new CylinderGeometry(0.036, 0.036, 0.03, 18), 'shirt', [0, -0.25, 0]);
    this.#add(elbow, new SphereGeometry(1, 16, 12), 'skin', [0, -0.305, 0.005], [0.03, 0.052, 0.04]);
    this.#add(elbow, new SphereGeometry(1, 10, 8), 'skin', [-side * 0.02, -0.29, 0.034], [0.012, 0.03, 0.012]);

    // Wide sleeves
    this.#add(shoulder, new SphereGeometry(0.078, 18, 14), 'robe', [0, 0.005, 0]);
    this.#add(shoulder, new CylinderGeometry(0.076, 0.082, 0.3, 20, 1, true), 'robe', [0, -0.15, 0]);
    this.#add(elbow, new SphereGeometry(0.08, 16, 12), 'robe', [0, -0.01, 0]);
    this.#add(elbow, new CylinderGeometry(0.076, 0.125, 0.24, 22, 1, true), 'robe', [0, -0.11, -0.012]);
    this.#add(elbow, new CylinderGeometry(0.07, 0.119, 0.236, 22, 1, true), 'lining', [0, -0.11, -0.012]);
    if (side < 0) {
      const wand = this.#add(elbow, new CylinderGeometry(0.0045, 0.009, 0.36, 10), 'wood', [0, -0.44, 0.1], null, [2.45, 0, 0]);
      this.spark = new Mesh(new SphereGeometry(0.02, 14, 10), new MeshBasicMaterial({ color: 0xfff0c0 }));
      this.spark.position.y = 0.19;
      wand.add(this.spark);
    }

    shoulder.add(elbow);
    this.body.add(shoulder);
    return { shoulder, elbow };
  }

  #buildHead() {
    const head = new Group();
    head.position.y = 1.71;
    const ball = new SphereGeometry(1, 32, 24);

    this.#add(head, ball, 'skin', [0, 0.012, 0], [0.098, 0.125, 0.112]);
    this.#add(head, ball, 'skin', [0, -0.05, 0.018], [0.08, 0.078, 0.088]);
    this.#add(head, ball, 'skin', [0, -0.012, 0.114], [0.014, 0.026, 0.018]); // nose
    this.#add(head, ball, 'skin', [0, -0.028, 0.119], [0.018, 0.012, 0.014]);
    this.#add(head, ball, 'lips', [0, -0.064, 0.106], [0.024, 0.008, 0.01]);

    for (const side of [-1, 1]) {
      this.#add(head, ball, 'skin', [side * 0.098, -0.005, -0.005], [0.014, 0.03, 0.02]);
      this.#add(head, ball, 'white', [side * 0.037, 0.016, 0.098], [0.017, 0.011, 0.01]);
      this.#add(head, ball, 'iris', [side * 0.037, 0.016, 0.105], [0.008, 0.009, 0.006]);
      this.#add(head, ball, 'hair', [side * 0.038, 0.041, 0.103], [0.023, 0.0055, 0.008], [0, side * 0.3, side * -0.1]);
      // Moustache
      this.#add(head, ball, 'hair', [side * 0.019, -0.05, 0.111], [0.023, 0.0085, 0.01], [0, side * 0.35, side * -0.28]);
    }

    this.#buildBeard(head);
    this.#buildHair(head);
    this.body.add(head);
    return head;
  }

  /** Small tufts over a smooth base read as hair without needing a texture. */
  #addTufts(parent, places) {
    const tufts = new InstancedMesh(new SphereGeometry(1, 8, 6), this.#materials.hair, places.length);
    const placer = new Object3D();
    places.forEach(({ position, scale }, i) => {
      placer.position.set(...position);
      placer.lookAt(0, position[1] * 0.4, 0);
      placer.scale.set(...scale);
      placer.updateMatrix();
      tufts.setMatrixAt(i, placer.matrix);
    });
    parent.add(tufts);
  }

  #buildBeard(head) {
    this.#add(head, new SphereGeometry(1, 28, 20), 'hair', [0, -0.079, 0.02], [0.082, 0.062, 0.09]);
    const places = [];
    for (let i = 0; i < 150; i++) {
      const angle = -1.75 + (3.5 * ((i * 0.618) % 1)); // from ear to ear, round the front
      const drop = ((i * 0.381) % 1) ** 0.9;
      const side = Math.abs(angle) / 1.75;
      const y = -0.03 - 0.018 * (1 - side) * 2.2 - drop * (0.075 - 0.03 * side) + side * 0.03;
      const r = 0.094 - drop * 0.02;
      if (Math.abs(angle) < 0.32 && y > -0.082) continue; // keep the mouth clear
      places.push({ position: [Math.sin(angle) * r * 0.98, y, Math.cos(angle) * r * 1.06 + 0.012], scale: [0.011, 0.015, 0.007] });
    }
    this.#addTufts(head, places);
  }

  #buildHair(head) {
    const cap = new SphereGeometry(1, 32, 20, 0, TAU, 0, Math.PI * 0.5);
    this.#add(head, cap, 'hair', [0, 0.034, -0.014], [0.106, 0.12, 0.118], [-0.5, 0, 0]);
    this.#add(head, new SphereGeometry(1, 24, 18), 'hair', [0, -0.035, -0.052], [0.103, 0.128, 0.076]);

    const places = [];
    const add = (x, y, z, size) => places.push({ position: [x, y, z], scale: [size, size * 1.35, size * 0.65] });

    // Waves over the crown and down the back to the collar
    for (let i = 0; i < 260; i++) {
      const up = 1 - (2.1 * (i + 0.5)) / 260;
      const angle = i * 2.4;
      const r = up > 0 ? Math.sqrt(1 - up * up) : 1 + up * 0.1;
      const x = Math.sin(angle) * r;
      const z = Math.cos(angle) * r;
      if (z > 0.3 && up < 0.72) continue; // face
      if (z > -0.05 && up < 0.1) continue; // ears and beard
      const wave = 1 + 0.06 * Math.sin(i * 1.9);
      add(x * 0.112 * wave, 0.03 + up * 0.132 * wave, z * 0.122 * wave - 0.012, 0.022);
    }
    // Hairline, swept up and to one side
    for (let i = 0; i < 26; i++) {
      const angle = -1.25 + (2.5 * i) / 25;
      add(Math.sin(angle) * 0.1, 0.106 - 0.05 * Math.abs(angle / 1.25) ** 2.2 + 0.006 * Math.sin(i * 1.3), Math.cos(angle) * 0.092, 0.023);
    }
    // Locks in front of and behind the ears, joining the beard
    for (const side of [-1, 1]) {
      for (let i = 0; i < 7; i++) add(side * 0.098, 0.055 - i * 0.014, 0.03 - i * 0.003, 0.014);
      for (let i = 0; i < 12; i++) add(side * (0.1 - i * 0.0015), 0.04 - i * 0.014, -0.045 - (i % 3) * 0.012, 0.021);
    }
    this.#addTufts(head, places);
  }
}
