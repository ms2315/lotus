import { pictureUrl } from '../lib/gallery.js';
import { CASTS_SHADOW, PORTRAITS } from './portraits.js';
import { sketchBehind, sketchFront } from './sketches.js';

const PORTRAIT_SIZE = [900, 1200];

async function loadImage(url) {
  const image = new Image();
  image.src = url;
  await image.decode();
  return image;
}

/** The figure with its shadow, painted once. */
function prepareFigure(image, width, height, scale, shadow) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const ctx = canvas.getContext('2d');
  if (shadow) Object.assign(ctx, { shadowColor: 'rgba(60,44,30,.32)', shadowBlur: 34 * scale, shadowOffsetX: 10 * scale, shadowOffsetY: 14 * scale });
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas;
}

/**
 * A picture like the ones in the castle: the scenery goes about its business round the figure.
 * The figure itself is always the same unchanged picture.
 * Resolves to { canvas, draw(time, look) }; `look` from -1 to 1 is where the visitor stands.
 */
export async function createLivingPicture(picture, kind, maxHeight) {
  const isPortrait = kind === 'art';
  const image = await loadImage(pictureUrl(picture, isPortrait ? 'figure' : 'line'));
  const [width, height] = isPortrait ? PORTRAIT_SIZE : [image.naturalWidth, image.naturalHeight];
  const scale = Math.min(1, maxHeight / height);
  const figure = prepareFigure(image, width, height, scale, isPortrait && CASTS_SHADOW.has(picture));

  const canvas = document.createElement('canvas');
  canvas.width = figure.width;
  canvas.height = figure.height;
  const ctx = canvas.getContext('2d', { alpha: false });
  const scene = PORTRAITS[picture];

  function draw(time, look = 0) {
    // Each picture has its own clock, so that not every owl flies at once
    const t = time + picture * 2.7 + (isPortrait ? 0 : 5);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    if (isPortrait) scene.behind(ctx, t, look);
    else sketchBehind(ctx, picture, t, width, height);
    ctx.drawImage(figure, 0, 0, width, height);
    if (isPortrait) scene.front?.(ctx, t);
    else sketchFront(ctx, picture, t, width, height);
  }
  return { canvas, draw };
}
