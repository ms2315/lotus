import { TAU } from '../lib/math.js';
import { branch, disc, falling, lotus, owl, passing, petal, quill, rider, snitch, star, stroke } from './shapes.js';

// Pencil drawings that go on being drawn round the figure. Sizes follow the picture: `u` is a
// thousandth of its height.

const PAPER = '#faf6ee';
const PENCIL = 'rgba(62,54,50,.72)';
const FAINT = 'rgba(62,54,50,.4)';
const lead = (u, width = 2) => ({ fill: PAPER, line: PENCIL, width: width * u });
const leadOwl = (u) => ({ body: PAPER, wing: '#ece5d8', face: PAPER, line: PENCIL, width: 2 * u });

/** A quill draws the circle behind the figure, lets it stand for a while, and starts again. */
function drawnCircle(ctx, t, w, h, u) {
  const at = (t % 22) / 22;
  const drawn = Math.min(1, at / 0.62);
  ctx.globalAlpha = at > 0.9 ? (1 - at) * 10 : 1;
  const turns = 3;
  const radius = Math.min(w, h) * 0.43;
  const point = (k) => {
    const a = k * turns * TAU - 1.2;
    const r = radius * (1 + 0.014 * Math.sin(2 * a + k * 5) + 0.012 * k);
    return [w / 2 + Math.cos(a) * r, h * 0.4 + Math.sin(a) * r];
  };
  const steps = Math.ceil(260 * drawn);
  stroke(ctx, Array.from({ length: steps + 1 }, (_, i) => point((i / Math.max(1, steps)) * drawn)), FAINT, 1.6 * u);
  ctx.globalAlpha = 1;
  if (drawn < 1) quill(ctx, ...point(drawn), 150 * u, 0.5 + 0.12 * Math.sin(t * 6), { fill: '#fffdf7', line: PENCIL, width: 2 * u });
}

/** The castle along the bottom, in a few lines. */
function skyline(ctx, w, h, u, t) {
  const base = h * 0.93;
  const tower = (x, width, height, roof) => {
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.lineTo(x, base - height);
    ctx.lineTo(x + width / 2, base - height - roof);
    ctx.lineTo(x + width, base - height);
    ctx.lineTo(x + width, base);
    ctx.fillStyle = PAPER;
    ctx.fill();
    ctx.strokeStyle = FAINT;
    ctx.lineWidth = 1.8 * u;
    ctx.stroke();
    stroke(ctx, [[x, base - height], [x + width, base - height]], FAINT, 1.4 * u);
    // A light goes on and off
    ctx.fillStyle = `rgba(214,160,60,${0.35 + 0.35 * Math.sin(t * 1.1 + x)})`;
    ctx.fillRect(x + width * 0.38, base - height * 0.72, width * 0.24, 20 * u);
  };
  for (const [x, width, height, roof] of [[0.02, 60, 150, 90], [0.11, 46, 240, 110], [0.2, 80, 110, 60], [0.72, 70, 130, 70], [0.81, 48, 260, 120], [0.9, 62, 170, 90]]) {
    tower(x * w, width * u, height * u, roof * u);
  }
  stroke(ctx, [[0, base], [w, base]], FAINT, 1.8 * u);
}

const SCENES = {
  // An owl post
  5(ctx, t, w, h, u) {
    const by = passing(t, 11, 5.5, 1);
    if (by !== null) owl(ctx, w * (-0.2 + 1.4 * by), h * (0.3 - 0.14 * Math.sin(by * Math.PI)), 135 * u, 1, t * 8, leadOwl(u));
    const back = passing(t, 11, 5, 6);
    if (back !== null) owl(ctx, w * (1.2 - 1.4 * back), h * (0.16 + 0.05 * Math.sin(back * 6)), 95 * u, -1, t * 9, leadOwl(u));
    falling(t, { count: 8, width: w, height: h, speed: 40 * u, sway: 30 * u }, (x, y, turn) => petal(ctx, x, y, turn, 46 * u, 15 * u, lead(u, 1.3)));
  },
  // Shooting stars
  1(ctx, t, w, h, u) {
    for (let i = 0; i < 18; i++) {
      ctx.globalAlpha = 0.25 + 0.65 * Math.abs(Math.sin(t * 1.1 + i * 2.1));
      star(ctx, ((i * 0.618) % 1) * w, ((i * 0.377) % 1) * h * 0.7, (8 + (i % 3) * 5) * u, PENCIL);
    }
    ctx.globalAlpha = 1;
    for (const start of [0.5, 3.6]) {
      const k = passing(t, 6.5, 1.3, start);
      if (k === null) continue;
      const x = w * (1.05 - k * 0.8);
      const y = h * (0.05 + start * 0.03 + k * 0.3);
      for (let i = 0; i < 4; i++) stroke(ctx, [[x, y], [x + (150 - i * 22) * u, y - (66 - i * 18) * u]], FAINT, 1.8 * u);
      star(ctx, x, y, 20 * u, PENCIL);
    }
    const broom = passing(t, 13, 5, 6);
    if (broom !== null) rider(ctx, w * (-0.3 + 1.6 * broom), h * (0.24 - 0.08 * broom), 80 * u, 1, t, lead(u));
  },
  // Leaves in the wind, and a lotus that opens
  7(ctx, t, w, h, u) {
    const wind = 0.12 * Math.sin(t) + 0.06 * Math.sin(t * 2.6);
    branch(ctx, w * 0.93, h, 560 * u, -0.2, wind, FAINT, lead(u, 1.4));
    lotus(ctx, w * 0.86, h * 0.17, 105 * u, 0.62 + 0.38 * Math.sin(t * 0.6), lead(u, 1.6));
    falling(t, { count: 9, width: w, height: h, speed: 46 * u, sway: 40 * u, seed: 2 }, (x, y, turn) => petal(ctx, x, y, turn, 38 * u, 20 * u, lead(u, 1.3)));
  },
  // Round the castle on a broomstick
  6(ctx, t, w, h, u) {
    skyline(ctx, w, h, u, t);
    const out = passing(t, 12, 5, 0.8);
    if (out !== null) rider(ctx, w * (-0.2 + 1.4 * out), h * (0.34 - 0.16 * Math.sin(out * Math.PI)), 88 * u, 1, t, lead(u));
    const back = passing(t, 12, 5, 6.6);
    if (back !== null) rider(ctx, w * (1.2 - 1.4 * back), h * (0.2 + 0.05 * Math.sin(back * 5)), 58 * u, -1, t, lead(u));
  },
};

SCENES[2] = SCENES[1];

/** Everything behind the figure. */
export function sketchBehind(ctx, picture, t, w, h) {
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, w, h);
  if (!SCENES[picture]) return;
  drawnCircle(ctx, t, w, h, h / 1000);
  SCENES[picture](ctx, t, w, h, h / 1000);
}

/** Picture 3 fills its paper, so only the edge of it moves: snow, and a snitch going round. */
export function sketchFront(ctx, picture, t, w, h) {
  if (picture !== 3) return;
  const u = h / 1000;
  falling(t, { count: 26, width: w, height: h, speed: 60 * u, sway: 18 * u }, (x, y, _, i) => {
    const edge = Math.min(x / w, 1 - x / w);
    if (edge < 0.13 || y < h * 0.1) disc(ctx, x, y, (3 + (i % 3) * 2) * u, { fill: PAPER, line: FAINT, width: u });
  });
  const a = t * 0.7;
  const side = (value) => Math.sign(value) * Math.abs(value) ** 0.45; // round, but close to the edge
  snitch(ctx, w * (0.5 + 0.43 * side(Math.cos(a))), h * (0.5 + 0.455 * side(Math.sin(a))), 13 * u, t, { fill: '#e6cf9a', wing: PAPER, line: PENCIL, width: 1.6 * u });
}
