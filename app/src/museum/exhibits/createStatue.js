import { CanvasTexture, CylinderGeometry, DoubleSide, Group, Mesh, MeshStandardMaterial, sRGBEncoding } from 'three';
import { createReliefGeometry } from './createReliefGeometry.js';
import { createSparks, findWandTip } from './createSparks.js';
import { loadPicture } from './gallery.js';
import { blowInWind } from '../wind.js';
import { createTurning } from './turnToVisitor.js';

export const HOLDS_WAND = 8; // the picture with a wand in the hand

/**
 * Keeps only a little of the photo's light and dark, so the figure reads as pale marble.
 * The robe, blue in the relief picture, is painted.
 */
function createMarbleTexture(photo, relief) {
  const { width, height } = photo;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(relief, 0, 0, width, height);
  const robe = ctx.getImageData(0, 0, width, height).data;
  ctx.drawImage(photo, 0, 0);
  const image = ctx.getImageData(0, 0, width, height);
  const { data } = image;
  for (let i = 0; i < data.length; i += 4) {
    const light = (0.3 * data[i] + 0.59 * data[i + 1] + 0.11 * data[i + 2]) / 255;
    const x = (i / 4) % width;
    const y = Math.floor(i / 4 / width);
    const vein = Math.abs(Math.sin(x * 0.011 + y * 0.017 + 2.2 * Math.sin(y * 0.009 + x * 0.004))) < 0.025 ? 0.03 : 0;
    const tone = 0.6 + 0.4 * Math.pow(light, 0.6) - vein;
    const painted = robe[i + 2] / 255;
    [252, 248, 240].forEach((marble, k) => {
      data[i + k] = marble * tone * (1 - painted) + Math.min(255, 12 + data[i + k] * 1.3) * painted;
    });
  }
  ctx.putImageData(image, 0, 0);
  const texture = new CanvasTexture(canvas);
  texture.encoding = sRGBEncoding;
  texture.anisotropy = 8;
  return texture;
}

export function createPlinth(height, radius) {
  const group = new Group();
  const stone = new MeshStandardMaterial({ color: 0xb9a78f, roughness: 0.7 });
  for (const [r, h, y] of [
    [radius + 0.07, 0.09, 0.045],
    [radius, height - 0.15, height / 2],
    [radius + 0.05, 0.07, height - 0.035],
  ]) {
    const part = new Mesh(new CylinderGeometry(r, r, h, 48), stone);
    part.position.y = y;
    part.castShadow = part.receiveShadow = true;
    group.add(part);
  }
  return group;
}

/** A marble figure on a plinth, carved from the depth of a photo. Its robe moves, and it turns to visitors. */
export async function createStatue({ picture }, { time, viewHeight, reducedMotion }) {
  const [photo, relief] = await Promise.all([loadPicture(picture, 'photo'), loadPicture(picture, 'relief')]);
  const plinthHeight = 0.62;

  const figure = new Mesh(
    createReliefGeometry(relief.image, { maxHeight: 2, maxWidth: 1.5 }),
    blowInWind(
      new MeshStandardMaterial({
        map: createMarbleTexture(photo.image, relief.image),
        alphaMap: relief,
        alphaTest: 0.5,
        roughness: 0.42,
        side: DoubleSide,
      }),
      time,
      { declare: 'attribute float loose;', loose: 'loose' },
    ),
  );
  photo.dispose();
  figure.position.y = plinthHeight;
  figure.castShadow = true;

  const group = new Group();
  group.add(createPlinth(plinthHeight, 0.62), figure);
  if (picture === HOLDS_WAND) {
    const sparks = createSparks('#ffd27a', { time, viewHeight });
    sparks.position.set(...findWandTip(figure.geometry));
    figure.add(sparks);
  }
  const turn = createTurning(group, figure, { phase: picture });
  return { group, update: (now, camera) => !reducedMotion && turn(now, camera) };
}
