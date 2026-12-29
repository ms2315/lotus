import { CanvasTexture, RepeatWrapping, sRGBEncoding } from 'three';

function draw(width, height, paint) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  paint(canvas.getContext('2d'), width, height);
  const texture = new CanvasTexture(canvas);
  texture.encoding = sRGBEncoding;
  texture.anisotropy = 8;
  return texture;
}

/** Pale oak boards. */
export function createFloorTexture() {
  let state = 11;
  const random = () => (state = (state * 16807) % 2147483647) / 2147483647;
  const texture = draw(1024, 1024, (ctx, w, h) => {
    const board = w / 8;
    for (let column = 0; column < 8; column++) {
      const start = -random() * 512;
      for (let y = start; y < h; y += 512) {
        ctx.fillStyle = `hsl(${34 + random() * 5},${26 + random() * 8}%,${81 + random() * 5}%)`;
        ctx.fillRect(column * board, y, board, 512);
        for (let i = 0; i < 26; i++) {
          ctx.fillStyle = `hsla(30,30%,55%,${0.02 + random() * 0.05})`;
          ctx.fillRect(column * board + random() * board, y, 1 + random() * 3, 512);
        }
        ctx.fillStyle = 'rgba(120,95,70,.35)';
        ctx.fillRect(column * board, y, board, 1.5);
      }
      ctx.fillRect(column * board, 0, 1.5, h);
    }
  });
  texture.wrapS = texture.wrapT = RepeatWrapping;
  return texture;
}

/** Lines of text on a transparent or coloured ground. */
export function createTextTexture(lines, { width = 1024, height = 256, ground = null, color = '#5b4a3d' }) {
  return draw(width, height, (ctx) => {
    if (ground) {
      ctx.fillStyle = ground;
      ctx.fillRect(0, 0, width, height);
    }
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const { text, y, size } of lines) {
      ctx.font = `400 ${size}px Marcellus, Georgia, serif`;
      ctx.fillText(text, width / 2, y * height, width * 0.94);
    }
  });
}

/** A soft round spot, used for pools of light and for contact shadows. */
export function createSpotTexture(color) {
  return draw(256, 256, (ctx) => {
    const spot = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    spot.addColorStop(0, `rgba(${color},1)`);
    spot.addColorStop(0.45, `rgba(${color},.55)`);
    spot.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = spot;
    ctx.fillRect(0, 0, 256, 256);
  });
}
