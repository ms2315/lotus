import { BufferGeometry, Float32BufferAttribute, Vector3 } from 'three';
import { toRadians } from '../../lib/math.js';
import { petalWidth, TEXTURE_SPREAD } from '../textures/petalShape.js';

const COLUMNS = 12;
const ROWS = 36;

/** Rows sit closer together towards the tip, where the outline turns fastest. */
const rowAt = (j) => 1 - (1 - j / ROWS) ** 1.9;

/**
 * A cupped petal that bends from `baseAngle` to `tipAngle` (degrees from upright).
 * It has two faces, so the writing reads the right way round from both sides.
 */
export function createPetalGeometry({ length, width, baseAngle, tipAngle, cup = 0.5 }) {
  const positions = [];
  const uvs = [];
  const indices = [];
  const angleAt = (t) => toRadians(baseAngle + (tipAngle - baseAngle) * t);

  // Spine as [outward, up]
  const spine = [[0, 0]];
  for (let j = 1; j <= ROWS; j++) {
    const step = rowAt(j) - rowAt(j - 1);
    const angle = angleAt((rowAt(j) + rowAt(j - 1)) / 2);
    const [out, up] = spine[j - 1];
    spine.push([out + Math.sin(angle) * length * step, up + Math.cos(angle) * length * step]);
  }

  for (const isFront of [false, true]) {
    const offset = positions.length / 3;

    for (let j = 0; j <= ROWS; j++) {
      const t = rowAt(j);
      const outline = petalWidth(t);
      const angle = angleAt(t);
      const [out, up] = spine[j];
      for (let i = 0; i <= COLUMNS; i++) {
        const u = (i / COLUMNS) * 2 - 1;
        const x = u * outline;
        const wave = width * 0.035 * Math.sin(u * 7 + t * 5) * u * u * t;
        const lift = cup * width * outline * u * u + wave;
        positions.push(x * width * (1 - 0.12 * u * u), up + Math.sin(angle) * lift, out - Math.cos(angle) * lift);
        uvs.push(0.5 + (isFront ? x : -x) * TEXTURE_SPREAD, t);
      }
    }

    for (let j = 0; j < ROWS; j++) {
      for (let i = 0; i < COLUMNS; i++) {
        const a = offset + j * (COLUMNS + 1) + i;
        const b = a + 1;
        const c = a + COLUMNS + 1;
        const d = c + 1;
        if (isFront) indices.push(a, b, c, b, d, c);
        else indices.push(a, c, b, b, c, d);
      }
    }
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  const [out, up] = spine[Math.round(ROWS * 0.45)];
  geometry.userData.middle = new Vector3(0, up, out);
  return geometry;
}
