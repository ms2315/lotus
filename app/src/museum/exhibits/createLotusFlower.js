import { CanvasTexture, Group, InstancedMesh, Matrix4, MeshStandardMaterial, Object3D, sRGBEncoding } from 'three';
import { TAU } from '../../lib/math.js';
import { createPetalGeometry } from '../../scene/objects/createPetalGeometry.js';
import { petalWidth, TEXTURE_SPREAD } from '../../scene/textures/petalShape.js';

/** Outside in. The first ring is the sepals that hang below the flower. */
const RINGS = [
  { count: 9, length: 0.86, width: 0.21, baseAngle: 112, tipAngle: 84, cup: 0.3 },
  { count: 13, length: 1.12, width: 0.24, baseAngle: 96, tipAngle: 56 },
  { count: 13, length: 1.08, width: 0.25, baseAngle: 82, tipAngle: 40 },
  { count: 11, length: 1, width: 0.25, baseAngle: 66, tipAngle: 26 },
  { count: 10, length: 0.9, width: 0.24, baseAngle: 50, tipAngle: 14 },
  { count: 8, length: 0.74, width: 0.21, baseAngle: 35, tipAngle: 4 },
];

function paint(width, height, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext('2d'));
  return new CanvasTexture(canvas);
}

/** Fine ribs that run from the base of a petal to its tip. `alpha` sets how strong they are. */
function drawRibs(ctx, width, height, color, alpha) {
  const ribs = 27;
  for (let k = 0; k < ribs; k++) {
    const u = ((k + 0.5) / ribs) * 1.84 - 0.92;
    ctx.beginPath();
    for (let j = 0; j <= 60; j++) {
      const t = 0.02 + (j / 60) * 0.95;
      const x = (0.5 + u * TEXTURE_SPREAD * petalWidth(t)) * width;
      if (j) ctx.lineTo(x, (1 - t) * height);
      else ctx.moveTo(x, (1 - t) * height);
    }
    ctx.lineWidth = k % 3 === 1 ? 4 : 2;
    ctx.strokeStyle = `rgba(${color},${alpha * (k % 3 === 1 ? 1 : 0.6)})`;
    ctx.stroke();
  }
}

export function createPetalMaterial({ blush = false } = {}) {
  const map = paint(512, 1024, (ctx) => {
    const tone = ctx.createLinearGradient(0, 1024, 0, 0);
    tone.addColorStop(0, '#efe2bd');
    tone.addColorStop(0.28, '#fffdf8');
    tone.addColorStop(0.75, '#ffffff');
    tone.addColorStop(1, blush ? '#f6c9cf' : '#f3ebe0');
    ctx.fillStyle = tone;
    ctx.fillRect(0, 0, 512, 1024);
    drawRibs(ctx, 512, 1024, blush ? '214,160,165' : '176,160,140', 0.32);
  });
  map.encoding = sRGBEncoding;
  map.anisotropy = 8;
  const bumpMap = paint(512, 1024, (ctx) => {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 512, 1024);
    drawRibs(ctx, 512, 1024, '0,0,0', 0.8);
  });
  return new MeshStandardMaterial({ map, bumpMap, bumpScale: 0.006, roughness: 0.4 });
}

/** Six rings of ribbed petals. One call draws the same flower at every place { x, y, z, scale, turn }. */
export function createLotusFlowers(material, places = [{}]) {
  const group = new Group();
  const flower = new Object3D();
  const petal = new Object3D();
  const matrix = new Matrix4();

  RINGS.forEach((ring, r) => {
    const mesh = new InstancedMesh(createPetalGeometry(ring), material, ring.count * places.length);
    let index = 0;
    for (const { x = 0, y = 0, z = 0, scale = 1, turn = 0 } of places) {
      flower.position.set(x, y, z);
      flower.rotation.y = turn;
      flower.scale.setScalar(scale);
      flower.updateMatrix();
      for (let i = 0; i < ring.count; i++) {
        // No two carved petals are quite alike
        const chance = Math.sin(i * 12.9 + r * 78.2);
        const angle = ((i + (r % 2) * 0.5 + chance * 0.07) / ring.count) * TAU;
        petal.position.set(Math.sin(angle) * 0.05, r * 0.012, Math.cos(angle) * 0.05);
        petal.rotation.set(chance * 0.045, angle, 0, 'YXZ');
        petal.scale.setScalar(1 + chance * 0.035);
        petal.updateMatrix();
        mesh.setMatrixAt(index++, matrix.multiplyMatrices(flower.matrix, petal.matrix));
      }
    }
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    group.add(mesh);
  });
  return group;
}
