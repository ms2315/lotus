import { CanvasTexture, sRGBEncoding } from 'three';
import { TAU } from '../../lib/math.js';

const SIZE = 1024;
const CENTER = SIZE / 2;

/** Small repeatable random generator, so every visit gets the same leaves. */
function createRandom(seed) {
  let state = seed;
  return () => (state = (state * 16807) % 2147483647) / 2147483647;
}

/** A veined lily pad seen from above. `tone` from 0 to 1 shifts the green. */
export function createLeafTexture(tone) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = SIZE;
  const ctx = canvas.getContext('2d');
  const random = createRandom(tone * 99 + 7);

  const base = ctx.createRadialGradient(CENTER, CENTER, 20, CENTER, CENTER, CENTER);
  base.addColorStop(0, `hsl(${96 + tone * 14},42%,44%)`);
  base.addColorStop(0.3, `hsl(${112 + tone * 14},44%,31%)`);
  base.addColorStop(0.86, `hsl(${120 + tone * 12},46%,23%)`);
  base.addColorStop(0.97, 'hsl(70,40%,28%)');
  base.addColorStop(1, 'hsl(22,45%,24%)');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, SIZE, SIZE);

  // Mottling
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = `hsla(${80 + random() * 60},45%,${14 + random() * 40}%,.07)`;
    ctx.beginPath();
    ctx.ellipse(random() * SIZE, random() * SIZE, 6 + random() * 38, 4 + random() * 20, random() * 6, 0, 7);
    ctx.fill();
  }

  // Veins that fork on their way to the rim
  ctx.lineCap = 'round';
  const drawVein = (x, y, angle, length, width, forks) => {
    const endX = x + Math.cos(angle) * length;
    const endY = y + Math.sin(angle) * length;
    ctx.lineWidth = width;
    ctx.strokeStyle = `hsla(88,48%,62%,${0.2 + width * 0.07})`;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(endX, endY);
    ctx.stroke();
    if (!forks) return;
    const spread = 0.17 + random() * 0.1;
    drawVein(endX, endY, angle + spread, length * 0.62, width * 0.62, forks - 1);
    drawVein(endX, endY, angle - spread, length * 0.62, width * 0.62, forks - 1);
  };
  for (let i = 0; i < 19; i++) drawVein(CENTER, CENTER, (i / 19) * TAU + 0.16, 205, 5, 3);

  const texture = new CanvasTexture(canvas);
  texture.encoding = sRGBEncoding;
  texture.anisotropy = 8;
  return texture;
}
