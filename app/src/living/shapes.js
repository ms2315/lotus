import { TAU } from '../lib/math.js';

// Small drawings for the living pictures. `ink` is { fill, line, width }: portraits use colour,
// sketches paper and pencil. Everything is in the pixels of the picture.

function finish(ctx, { fill, line, width = 2 }) {
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (line) {
    ctx.strokeStyle = line;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

export function disc(ctx, x, y, r, ink) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  finish(ctx, ink);
}

export function stroke(ctx, points, line, width) {
  ctx.beginPath();
  for (const [x, y] of points) ctx.lineTo(x, y);
  finish(ctx, { line, width });
}

/** One petal or leaf, growing from (x, y) in the direction `angle` (0 is up). */
export function petal(ctx, x, y, angle, length, width, ink) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(width * 0.75, -length * 0.35, width * 0.6, -length * 0.8, 0, -length);
  ctx.bezierCurveTo(-width * 0.6, -length * 0.8, -width * 0.75, -length * 0.35, 0, 0);
  finish(ctx, ink);
  ctx.restore();
}

/** `open` spreads the petals: 1 is the full flower. */
export function lotus(ctx, x, y, size, open, ink) {
  for (const [spread, count, length] of [[1.45, 6, 1], [0.95, 5, 1.02], [0.45, 3, 1.05]]) {
    for (let i = 0; i < count; i++) {
      petal(ctx, x, y, (-spread + (2 * spread * i) / (count - 1)) * open, size * length, size * 0.42, ink);
    }
  }
}

/** A leafy branch that bends with the wind: `sway` is added along its length. */
export function branch(ctx, x, y, length, bend, sway, stem, leaf) {
  const steps = 36;
  const points = [[x, y]];
  const turns = [0];
  for (let i = 0; i < steps; i++) {
    const t = i / steps;
    const angle = bend * t + sway * t * t;
    x += (Math.sin(angle) * length) / steps;
    y -= (Math.cos(angle) * length) / steps;
    points.push([x, y]);
    turns.push(angle);
  }
  stroke(ctx, points, stem, 2.5);
  for (let i = 1; i <= 9; i++) {
    const at = i * 4 - 2;
    const size = length * 0.2 * (1 - (0.55 * i) / 9);
    for (const side of [-1, 1]) {
      petal(ctx, ...points[at], turns[at] + side * (0.95 + sway * 0.6 * Math.sin(i * 1.7)), size, size * 0.42, leaf);
    }
  }
}

/** Seen from the side. `way` is 1 to fly to the right, -1 to the left; `beat` runs with the wings. */
export function owl(ctx, x, y, size, way, beat, { body, wing, face, line, width = 2 }) {
  const flap = Math.sin(beat);
  ctx.save();
  ctx.translate(x, y - flap * size * 0.05);
  ctx.scale(way * size, size);
  const pen = { line, width: width / size };
  const wingShape = (reach, ink) => {
    ctx.beginPath();
    ctx.moveTo(0.16, -0.06);
    ctx.quadraticCurveTo(0.08, -0.5 * reach, -0.32, -0.92 * reach);
    ctx.quadraticCurveTo(-0.42, -0.62 * reach, -0.52, -0.5 * reach);
    ctx.quadraticCurveTo(-0.44, -0.3 * reach, -0.4, -0.1);
    ctx.closePath();
    finish(ctx, { ...pen, fill: ink });
  };
  wingShape(flap * 0.85 + 0.15, wing);
  // Tail and body
  ctx.beginPath();
  ctx.moveTo(-0.3, -0.08);
  ctx.lineTo(-0.78, -0.02);
  ctx.lineTo(-0.72, 0.14);
  ctx.lineTo(-0.28, 0.12);
  finish(ctx, { ...pen, fill: wing });
  ctx.beginPath();
  ctx.ellipse(-0.02, 0.02, 0.42, 0.2, -0.08, 0, TAU);
  finish(ctx, { ...pen, fill: body });
  // Head, turned to look out of the picture
  ctx.beginPath();
  ctx.arc(0.4, -0.06, 0.2, 0, TAU);
  finish(ctx, { ...pen, fill: body });
  for (const eye of [0.35, 0.49]) {
    disc(ctx, eye, -0.08, 0.062, { ...pen, fill: face });
    disc(ctx, eye, -0.08, 0.028, { fill: '#2b2118' });
  }
  ctx.beginPath();
  ctx.moveTo(0.4, -0.03);
  ctx.lineTo(0.45, -0.03);
  ctx.lineTo(0.425, 0.05);
  finish(ctx, { fill: '#c98a2c' });
  wingShape(flap, wing);
  ctx.restore();
}

/** Somebody in a pointed hat and a cloak on a broomstick. */
export function rider(ctx, x, y, size, way, t, { fill, line, width = 2 }) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(way * Math.sin(t * 1.3) * 0.08);
  ctx.scale(way * size, size);
  const ink = { fill, line, width: width / size };
  const wave = Math.sin(t * 7) * 0.05;
  ctx.lineCap = 'round';
  stroke(ctx, [[-0.55, 0.2], [0.75, 0.06]], line ?? fill, Math.max(0.035, ink.width));
  ctx.beginPath(); // twigs
  ctx.moveTo(-0.5, 0.15);
  ctx.quadraticCurveTo(-0.8, 0.06, -1.08, 0.12 + wave);
  ctx.lineTo(-1.12, 0.34 + wave);
  ctx.quadraticCurveTo(-0.8, 0.36, -0.5, 0.25);
  finish(ctx, ink);
  ctx.beginPath(); // cloak
  ctx.moveTo(0.16, -0.42);
  ctx.quadraticCurveTo(-0.25, -0.34, -0.82, -0.22 + wave * 2);
  ctx.quadraticCurveTo(-0.62, -0.04, -0.7, 0.08 - wave);
  ctx.quadraticCurveTo(-0.3, 0.14, 0.2, 0.14);
  ctx.quadraticCurveTo(0.34, -0.1, 0.24, -0.4);
  finish(ctx, ink);
  ctx.beginPath(); // arm
  ctx.moveTo(0.18, -0.3);
  ctx.lineTo(0.5, 0.06);
  ctx.lineTo(0.4, 0.1);
  ctx.lineTo(0.12, -0.14);
  finish(ctx, ink);
  disc(ctx, 0.26, -0.5, 0.12, ink);
  ctx.beginPath(); // hat
  ctx.moveTo(0.02, -0.55);
  ctx.lineTo(0.5, -0.58);
  ctx.lineTo(0.36, -0.64);
  ctx.quadraticCurveTo(0.22, -0.9, -0.02, -1.02 + wave);
  ctx.quadraticCurveTo(0.12, -0.84, 0.13, -0.62);
  ctx.closePath();
  finish(ctx, ink);
  ctx.restore();
}

export function snitch(ctx, x, y, size, t, { fill, wing, line, width = 2 }) {
  const beat = Math.sin(t * 34) * 0.45;
  for (const side of [-1, 1]) {
    petal(ctx, x + side * size * 0.7, y - size * 0.2, side * (1.15 + beat), size * 3.4, size * 1.1, { fill: wing, line, width });
  }
  disc(ctx, x, y, size, { fill, line, width });
}

export function candle(ctx, x, y, size, t, { wax, flame }) {
  const flicker = 1 + 0.14 * Math.sin(t * 11 + x) + 0.08 * Math.sin(t * 23 + y);
  const glow = ctx.createRadialGradient(x, y, 0, x, y, size * 1.6 * flicker);
  glow.addColorStop(0, 'rgba(255,205,110,.6)');
  glow.addColorStop(1, 'rgba(255,205,110,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - size * 2, y - size * 2, size * 4, size * 4);
  ctx.fillStyle = wax;
  ctx.fillRect(x - size * 0.13, y + size * 0.18, size * 0.26, size * 1.1);
  petal(ctx, x, y + size * 0.2, Math.sin(t * 5 + x) * 0.1, size * 0.62 * flicker, size * 0.3, { fill: flame });
}

/** A feather pen with its tip at (x, y). */
export function quill(ctx, x, y, size, lean, ink) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(lean);
  ctx.scale(size, size);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0.02, -0.3);
  ctx.bezierCurveTo(0.2, -0.45, 0.24, -0.85, 0.02, -1.1);
  ctx.bezierCurveTo(-0.16, -0.9, -0.16, -0.5, 0, -0.3);
  finish(ctx, { ...ink, width: ink.width / size });
  stroke(ctx, [[0, 0], [0, -0.3], [0.02, -0.98]], ink.line, (ink.width * 1.3) / size);
  for (let i = 0; i < 5; i++) stroke(ctx, [[0.01, -0.45 - i * 0.11], [0.13, -0.55 - i * 0.11]], ink.line, (ink.width * 0.5) / size);
  ctx.restore();
}

export function star(ctx, x, y, r, fill) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * TAU) / 8;
    const k = i % 2 ? r * 0.28 : r;
    ctx.lineTo(x + Math.sin(a) * k, y - Math.cos(a) * k);
  }
  ctx.closePath();
  finish(ctx, { fill });
}

/** Something that comes by every `period` seconds: 0 to 1 while it passes, otherwise null. */
export function passing(t, period, duration, start = 0) {
  const at = (((t - start) % period) + period) % period;
  return at < duration ? at / duration : null;
}

/** `count` things drifting down. Calls draw(x, y, turn, i) for each. */
export function falling(t, { count, width, height, speed, sway = 40, seed = 1 }, draw) {
  for (let i = 0; i < count; i++) {
    const a = (i * 0.618 + seed * 0.37) % 1;
    const b = (i * 0.377 + seed * 0.71) % 1;
    const y = ((b * (height + 160) + t * speed * (0.7 + 0.6 * a)) % (height + 160)) - 80;
    draw(a * width + Math.sin(t * 0.7 + i * 2.1) * sway, y, t * (0.35 + 0.4 * b) * (i % 2 ? 1 : -1) + i, i);
  }
}
