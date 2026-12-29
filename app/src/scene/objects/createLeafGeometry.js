import { BufferGeometry, Float32BufferAttribute } from 'three';
import { TAU } from '../../lib/math.js';

const SEGMENTS = 80;
const RINGS = 12;

/** A round leaf with a notch, a wavy edge and a raised rim. `variant` keeps leaves from matching. */
export function createLeafGeometry(radius, variant) {
  const positions = [];
  const uvs = [];
  const indices = [];
  const notch = 0.16 + 0.05 * (variant % 3);

  for (let ring = 0; ring <= RINGS; ring++) {
    const s = ring / RINGS;
    for (let segment = 0; segment <= SEGMENTS; segment++) {
      const k = segment / SEGMENTS;
      const fromNotch = Math.min(k, 1 - k) * SEGMENTS;
      const corner = fromNotch < 3 ? 1 - 0.05 * (3 - fromNotch) ** 1.4 * s : 1;
      const angle = (notch / 2) * s + k * (TAU - notch * s);
      const edge = 1 + 0.018 * Math.sin(angle * 5 + variant) + 0.01 * Math.sin(angle * 11 + variant * 2);
      const r = s * corner * edge;
      const rim = 0.035 * s ** 9 * (1 + 0.6 * Math.sin(angle * 3 + variant * 2));
      const y = rim + 0.005 * Math.sin(angle * 7 + variant) * s * s;
      positions.push(Math.cos(angle) * r * radius, y * radius * 2.2, Math.sin(angle) * r * radius);
      uvs.push(0.5 + Math.cos(angle) * r * 0.48, 0.5 + Math.sin(angle) * r * 0.48);
    }
  }

  for (let ring = 0; ring < RINGS; ring++) {
    for (let segment = 0; segment < SEGMENTS; segment++) {
      const a = ring * (SEGMENTS + 1) + segment;
      const b = a + SEGMENTS + 1;
      indices.push(a, a + 1, b, a + 1, b + 1, b);
    }
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}
