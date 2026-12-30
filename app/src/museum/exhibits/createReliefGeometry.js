import { BufferGeometry, Float32BufferAttribute } from 'three';

const ROWS = 180;

// Shallow, like a carved relief: more depth stretches a face as soon as it is seen from the side
const DEPTH = 0.2;

function readPixels(image) {
  const canvas = document.createElement('canvas');
  canvas.width = image.width;
  canvas.height = image.height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(image, 0, 0);
  return ctx.getImageData(0, 0, image.width, image.height).data;
}

/** Box around the figure in 0 to 1 image coordinates, y down. */
function findFigure(pixels, width, height) {
  const box = { left: 1, right: 0, top: 1, bottom: 0 };
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (pixels[(y * width + x) * 4 + 1] < 128) continue;
      box.left = Math.min(box.left, x / width);
      box.right = Math.max(box.right, x / width);
      box.top = Math.min(box.top, y / height);
      box.bottom = Math.max(box.bottom, y / height);
    }
  }
  return box;
}

/**
 * Photos taken from above or below lean the whole figure, which pushes the head back.
 * Returns a factor per row (v from 0 to 1) that stands it upright again.
 */
function measureLean(pixels, width, height) {
  let n = 0;
  let sumV = 0;
  let sumZ = 0;
  let sumVV = 0;
  let sumVZ = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      if (pixels[i + 1] < 128) continue;
      const v = y / height;
      const z = pixels[i] / 255;
      n += 1;
      sumV += v;
      sumZ += z;
      sumVV += v * v;
      sumVZ += v * z;
    }
  }
  const slope = (n * sumVZ - sumV * sumZ) / (n * sumVV - sumV * sumV);
  const mean = sumZ / n;
  return (v) => mean / Math.max(0.15, mean + slope * (v - sumV / n));
}

/**
 * Raises a figure out of a relief picture (red: height, green: cutout, blue: clothes).
 * It stands on y = 0, fits into maxHeight by maxWidth, and is closed at the back.
 */
export function createReliefGeometry(image, { maxHeight, maxWidth }) {
  const { width, height } = image;
  const pixels = readPixels(image);
  const box = findFigure(pixels, width, height);
  const upright = measureLean(pixels, width, height);
  const aspect = width / height;
  const scale = Math.min(maxHeight / (box.bottom - box.top), maxWidth / ((box.right - box.left) * aspect));
  const columns = Math.round(ROWS * aspect);

  const sample = (u, v, channel) => {
    const x = Math.min(width - 1, Math.round(u * (width - 1)));
    const y = Math.min(height - 1, Math.round(v * (height - 1)));
    return pixels[(y * width + x) * 4 + channel] / 255;
  };

  const positions = [];
  const uvs = [];
  const loose = []; // how freely the cloth hangs, 0 to 1
  const indices = [];
  const centre = (box.left + box.right) / 2;

  for (const side of [1, -0.6]) {
    const offset = positions.length / 3;
    for (let j = 0; j <= ROWS; j++) {
      for (let i = 0; i <= columns; i++) {
        const u = i / columns;
        const v = j / ROWS;
        // The back is only a smooth echo of the front
        const raised = Math.min(1, sample(u, v, 0) * upright(v));
        const z = side > 0 ? raised : Math.min(raised, 0.45);
        positions.push((u - centre) * aspect * scale, (box.bottom - v) * scale, z * side * DEPTH);
        uvs.push(u, 1 - v);
        const down = Math.max(0, (v - box.top) / (box.bottom - box.top) - 0.3) / 0.7;
        loose.push(sample(u, v, 2) * Math.min(1, down) ** 1.6);
      }
    }
    for (let j = 0; j < ROWS; j++) {
      for (let i = 0; i < columns; i++) {
        const u = (i + 0.5) / columns;
        const v = (j + 0.5) / ROWS;
        if (sample(u, v, 1) < 0.1) continue;
        const a = offset + j * (columns + 1) + i;
        const b = a + 1;
        const c = a + columns + 1;
        const d = c + 1;
        if (side > 0) indices.push(a, c, b, b, c, d);
        else indices.push(a, b, c, b, d, c);
      }
    }
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
  geometry.setAttribute('loose', new Float32BufferAttribute(loose, 1));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}
