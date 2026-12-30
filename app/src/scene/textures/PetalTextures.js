import { CanvasTexture } from 'three';
import { PHRASES } from '../../content/phrases.js';
import { QUALITY } from '../quality.js';
import { petalWidth, TEXTURE_SPREAD } from './petalShape.js';

const COUNT = 10;
const COLUMNS = 19;
const WIDTH = QUALITY.petalTextureWidth;
const HEIGHT = WIDTH * 2;
const HALF_WIDTH = WIDTH * TEXTURE_SPREAD;

// All text is set at this one size and scaled while drawing. Every new font size makes the
// browser look through the whole font list again, which used to take seconds.
const FONT_SIZE = 32;

function createCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

/**
 * Petal skins: nothing but tightly set phrases over a breath of tinted air.
 * They are painted one at a time, and again whenever more web fonts arrive.
 */
export class PetalTextures {
  #ink = createCanvas(WIDTH, HEIGHT);
  #haze = createCanvas(WIDTH / 8, HEIGHT / 8);
  #font = `600 ${FONT_SIZE}px ${getComputedStyle(document.documentElement).getPropertyValue('--noto').trim()}`;
  #phraseWidths = []; // per pixel of font size
  #paintTimer = 0;
  #fontTimer = 0;
  #disposed = false;

  constructor(maxAnisotropy) {
    this.textures = Array.from({ length: COUNT }, () => {
      const texture = new CanvasTexture(createCanvas(WIDTH, HEIGHT));
      texture.anisotropy = maxAnisotropy;
      return texture;
    });
    this.#paintAll();
    document.fonts.ready.then(this.#repaintSoon);
    document.fonts.addEventListener?.('loadingdone', this.#repaintSoon);
  }

  /** The skin for the nth petal, spread so that neighbours differ. */
  forPetal(index) {
    return this.textures[(index * 3) % COUNT];
  }

  dispose() {
    this.#disposed = true;
    clearTimeout(this.#paintTimer);
    clearTimeout(this.#fontTimer);
    document.fonts.removeEventListener?.('loadingdone', this.#repaintSoon);
    for (const texture of this.textures) texture.dispose();
  }

  #repaintSoon = () => {
    if (this.#disposed) return;
    clearTimeout(this.#fontTimer);
    this.#fontTimer = setTimeout(() => this.#paintAll(), 300);
  };

  #paintAll() {
    const ctx = this.#ink.getContext('2d');
    ctx.font = this.#font;
    this.#phraseWidths = PHRASES.map((phrase) => ctx.measureText(phrase).width / FONT_SIZE);
    this.#paintFrom(0);
  }

  #paintFrom(index) {
    clearTimeout(this.#paintTimer);
    if (index >= COUNT) return;
    this.#writePhrases(index);
    this.#compose(this.textures[index]);
    this.#paintTimer = setTimeout(() => this.#paintFrom(index + 1), 30);
  }

  /** Fills the petal outline with columns of phrases that run from base to tip. */
  #writePhrases(index) {
    const ctx = this.#ink.getContext('2d');
    const x = (u, t) => WIDTH / 2 + u * HALF_WIDTH * petalWidth(t);
    let sequence = index * 37;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    ctx.font = this.#font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let column = 0; column < COLUMNS; column++) {
      const u = (((column + 0.5) / COLUMNS) * 2 - 1) * 0.965;
      const sizeAt = (t) => ((2 * HALF_WIDTH * petalWidth(t)) / COLUMNS) * 1.08;
      let t = 0.05 + 0.012 * (column % 4);
      let misses = 0;

      while (t < 0.985) {
        const phraseIndex = (sequence * 83) % PHRASES.length;
        const lengthAt = (size) => (this.#phraseWidths[phraseIndex] * size) / HEIGHT;

        // Size and length depend on each other, so close in on both
        let size = sizeAt(Math.min(t + 0.04, 0.95));
        for (let pass = 0; pass < 2; pass++) {
          size = sizeAt(Math.min(t + lengthAt(size) / 2, 0.97));
        }
        const end = t + lengthAt(size);

        if (size < 5) {
          t += 0.012;
          continue;
        }
        if (end > 0.993) {
          sequence++;
          if (++misses > 40) break;
          continue;
        }

        const middle = (t + end) / 2;
        ctx.fillStyle =
          middle < 0.3
            ? `rgb(${(225 + middle * 95) | 0},${(238 + middle * 50) | 0},${(170 + middle * 270) | 0})`
            : '#fbfeff';
        ctx.save();
        ctx.translate(x(u, middle), HEIGHT * (1 - middle));
        ctx.rotate(Math.atan2(-(end - t) * HEIGHT, x(u, end) - x(u, t)));
        ctx.scale(size / FONT_SIZE, size / FONT_SIZE);
        ctx.fillText(PHRASES[phraseIndex], 0, 0);
        ctx.restore();

        sequence++;
        t = end + (size * 0.16) / HEIGHT;
      }
    }
  }

  /** Tint, then a soft halo of the writing, then the writing itself. */
  #compose(texture) {
    const haze = this.#haze.getContext('2d');
    haze.clearRect(0, 0, this.#haze.width, this.#haze.height);
    haze.drawImage(this.#ink, 0, 0, this.#haze.width, this.#haze.height);

    const ctx = texture.image.getContext('2d');
    ctx.globalCompositeOperation = 'copy';
    ctx.fillStyle = 'rgba(9,46,60,.6)';
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 0.42;
    ctx.drawImage(this.#haze, 0, 0, WIDTH, HEIGHT);
    ctx.globalAlpha = 1;
    ctx.drawImage(this.#ink, 0, 0);
    texture.needsUpdate = true;
  }
}
