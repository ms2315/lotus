import { TAU } from '../lib/math.js';
import { branch, candle, disc, falling, lotus, owl, passing, petal, rider, snitch, star, stroke } from './shapes.js';

// The scenery of the designed portraits, 900 by 1200, the same designs as in
// scripts/design_portraits.py. `behind` is drawn before the figure and `front` after it.
// `look` (-1 to 1) is how far the visitor stands to one side: far things shift more, so the
// frame looks like a window.

const W = 900;
const H = 1200;
const GOLD = '#c39a4e';
const SNOWY = { body: '#fdf8ee', wing: '#e9dcc4', face: '#f7d584', line: '#8a7253', width: 2 };
const TAWNY = { body: '#c79a68', wing: '#a5764a', face: '#f7e3b0', line: '#6b4727', width: 2 };

function sky(ctx, top, bottom) {
  const gradient = ctx.createLinearGradient(0, 0, 0, H);
  gradient.addColorStop(0, top);
  gradient.addColorStop(1, bottom);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, W, H);
}

function glow(ctx, x, y, r, rgb, strength) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
  gradient.addColorStop(0, `rgba(${rgb},${strength})`);
  gradient.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = gradient;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

/** Specks of gold dust that rise and twinkle. */
function dust(ctx, t, count, colour) {
  falling(-t, { count, width: W, height: H, speed: 26, sway: 24 }, (x, y, _, i) => {
    ctx.globalAlpha = 0.25 + 0.75 * Math.abs(Math.sin(t * 1.6 + i * 1.9));
    star(ctx, x, y, 5 + (i % 4) * 2.4, colour);
  });
  ctx.globalAlpha = 1;
}

const halo = {
  behind(ctx, t, look) {
    sky(ctx, '#fbf6ec', '#efe2cc');
    const x = 450 - look * 22;
    glow(ctx, x, 440, 560, '255,214,120', 0.42 + 0.14 * Math.sin(t * 0.9));
    disc(ctx, x, 440, 335, { fill: '#ecd9ae' });
    disc(ctx, x, 440, 352, { line: GOLD, width: 5 });
    disc(ctx, x, 440, 368, { line: GOLD, width: 1.5 });
    ctx.lineCap = 'round';
    for (let i = 0; i < 72; i++) {
      const a = (i * TAU) / 72 + t * 0.05;
      const far = (i % 2 ? 420 : 398) + 20 * Math.max(0, Math.sin(a * 3 - t * 1.4));
      stroke(ctx, [[x + Math.cos(a) * 382, 440 + Math.sin(a) * 382], [x + Math.cos(a) * far, 440 + Math.sin(a) * far]], GOLD, 2);
    }
    dust(ctx, t, 22, '#d9ae55');
    const by = passing(t, 15, 6.5, 2);
    if (by !== null) owl(ctx, -140 + by * 1180, 300 - Math.sin(by * Math.PI) * 150, 150, 1, t * 8, SNOWY);
    const back = passing(t, 15, 6, 9.5);
    if (back !== null) owl(ctx, 1040 - back * 1180, 210 + Math.sin(back * Math.PI) * 60, 105, -1, t * 9, TAWNY);
  },
  front(ctx, t) {
    const ink = { fill: '#fbf3e2', line: GOLD, width: 2 };
    lotus(ctx, 95, 1165, 120, 0.8 + 0.2 * Math.sin(t * 0.8), ink);
    lotus(ctx, 805, 1165, 120, 0.8 + 0.2 * Math.sin(t * 0.8 + 1.4), ink);
  },
};

function arch(ctx, x, top, half, bottom, fill) {
  ctx.beginPath();
  ctx.moveTo(x - half, bottom);
  ctx.lineTo(x - half, top + half);
  ctx.arc(x, top + half, half, Math.PI, 0);
  ctx.lineTo(x + half, bottom);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  ctx.stroke();
}

const arches = {
  behind(ctx, t, look) {
    sky(ctx, '#eef0e6', '#dfe3d3');
    arch(ctx, 450, 70, 390, 1130, '#e3ddc9');
    arch(ctx, 450 - look * 8, 130, 330, 1130, '#d5dbc6');
    const x = 450 - look * 16;
    arch(ctx, x, 190, 270, 1130, '#f6efe0');
    ctx.save();
    ctx.clip(); // what happens behind the innermost arch
    glow(ctx, x, 470, 420, '255,222,150', 0.4 + 0.1 * Math.sin(t * 0.8));
    falling(t, { count: 16, width: W, height: H, speed: 42, seed: 3 }, (px, py, turn) => petal(ctx, px, py, turn, 30, 17, { fill: '#efc9b8' }));
    const by = passing(t, 12, 5, 2.5);
    if (by !== null) owl(ctx, 1000 - by * 1120, 400 - Math.sin(by * Math.PI) * 90, 125, -1, t * 8.5, SNOWY);
    const broom = passing(t, 12, 4, 8.2);
    if (broom !== null) rider(ctx, 60 + broom * 820, 380 - broom * 120, 62, 1, t, { fill: '#8d8a72' });
    ctx.restore();
    ctx.fillStyle = '#cfae7a';
    ctx.fillRect(0, 1130, W, 70);
    stroke(ctx, [[0, 1130], [W, 1130]], GOLD, 4);
    const wind = 0.1 * Math.sin(t * 0.9) + 0.05 * Math.sin(t * 2.3);
    branch(ctx, 95, 1130, 560, 0.25, wind, '#8b9a78', { fill: '#a9b795' });
    branch(ctx, 805, 1130, 560, -0.25, wind * 0.9, '#8b9a78', { fill: '#a9b795' });
    for (const [i, cx, cy] of [[0, 160, 330], [1, 740, 330], [2, 105, 480], [3, 795, 480]]) {
      candle(ctx, cx - look * 6, cy + Math.sin(t * 0.9 + i * 1.7) * 14, 46, t + i, { wax: '#fbf1dc', flame: '#f2a83c' });
    }
  },
};

const bloom = {
  behind(ctx, t, look) {
    sky(ctx, '#fdf6f2', '#f3dfd8');
    const x = 450 - look * 20;
    glow(ctx, x, 560, 620, '255,214,190', 0.55 + 0.2 * Math.sin(t * 0.7));
    const breath = Math.sin(t * 0.7);
    lotus(ctx, x, 900, 800 * (1 + 0.015 * breath), 1 + 0.06 * breath, { fill: '#f8e6df', line: '#dcb3a6', width: 3 });
    lotus(ctx, 450 - look * 10, 960, 560 * (1 + 0.02 * breath), 1 + 0.09 * Math.sin(t * 0.7 - 0.6), { fill: '#fbefe9', line: '#d9a698', width: 3 });
    falling(t, { count: 22, width: W, height: H, speed: 48, sway: 60, seed: 5 }, (px, py, turn, i) =>
      petal(ctx, px, py, turn, 44 + (i % 3) * 12, 30, { fill: i % 3 ? '#efc7bb' : '#e6ab9c' }),
    );
    ctx.fillStyle = '#eacdc3';
    ctx.fillRect(0, 1110, W, 90);
  },
  front(ctx, t) {
    dust(ctx, t, 9, '#fffaf0');
    // The snitch keeps to the edges
    const a = t * 0.55;
    const x = 450 + 395 * Math.cos(a);
    snitch(ctx, x, 560 + 420 * Math.sin(a * 2) * Math.cos(a), 13, t, { fill: '#e0ad3c', wing: '#fff8e4', line: '#a97a24', width: 1.5 });
  },
};

const medallion = {
  behind(ctx, t) {
    sky(ctx, '#f8f2e7', '#efe6d6');
    glow(ctx, 450, 560, 640, '255,222,150', 0.4 + 0.15 * Math.sin(t * 0.8));
    for (let i = 0; i < 16; i++) {
      const a = (i * TAU) / 16 + t * 0.06;
      const lift = 10 * Math.sin(t * 1.3 + i * 0.8);
      petal(ctx, 450 + Math.sin(a) * (330 + lift), 560 - Math.cos(a) * (330 + lift), a, 170, 130, { fill: i % 2 ? '#e6dcc5' : '#eedfb9', line: GOLD, width: 2 });
    }
    lotus(ctx, 450, 1130, 90, 0.82 + 0.18 * Math.sin(t * 0.9), { fill: '#f8f2e7', line: GOLD, width: 2 });
    disc(ctx, 450, 560, 372, { fill: '#dfe6e2' });
  },
  front(ctx, t) {
    disc(ctx, 450, 560, 356, { line: GOLD, width: 9 });
    // A gleam runs round the ring, and a snitch chases it
    const a = t * 0.8;
    ctx.beginPath();
    ctx.arc(450, 560, 356, a - 0.35, a);
    ctx.strokeStyle = '#fff3cd';
    ctx.lineWidth = 6;
    ctx.stroke();
    const b = a - 0.7;
    const r = 405 + 16 * Math.sin(t * 2.1);
    snitch(ctx, 450 + Math.cos(b) * r, 560 + Math.sin(b) * r, 14, t, { fill: '#e0ad3c', wing: '#fffdf4', line: '#a97a24', width: 1.5 });
    dust(ctx, t, 8, '#d9ae55');
  },
};

const moonrise = {
  behind(ctx, t, look) {
    sky(ctx, '#cfdce8', '#f4e9dc');
    for (let i = 0; i < 26; i++) {
      ctx.globalAlpha = 0.3 + 0.7 * Math.abs(Math.sin(t * 0.9 + i * 2.3));
      star(ctx, ((i * 0.618) % 1) * W, ((i * 0.377) % 1) * 620, 5 + (i % 3) * 3, '#ffffff');
    }
    ctx.globalAlpha = 1;
    const x = 560 - look * 26;
    const y = 380 - 16 * Math.sin(t * 0.22);
    glow(ctx, x, y, 480, '255,248,222', 0.75 + 0.15 * Math.sin(t * 0.8));
    disc(ctx, x, y, 270, { fill: '#fffaf0' });
    disc(ctx, x, y, 290 + 4 * Math.sin(t * 0.8), { line: '#e8d3a4', width: 2 });
    const broom = passing(t, 14, 6.5, 1.5);
    if (broom !== null) rider(ctx, 1040 - broom * 1200, 300 + 90 * Math.sin(broom * 5), 84, -1, t, { fill: '#5d6f7d' });
    const by = passing(t, 14, 6, 8);
    if (by !== null) owl(ctx, -120 + by * 1150, 250 - 70 * Math.sin(by * Math.PI), 105, 1, t * 8, SNOWY);
    // Mist and hills, the far ones slower
    [['#c9d6db', 800], ['#b4c6cb', 870], ['#9fb6ba', 950]].forEach(([fill, level], i) => {
      const shift = t * (3 + i * 5) - look * (18 - i * 6);
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let px = 0; px <= W; px += 12) {
        ctx.lineTo(px, level + 40 * Math.sin((px + shift) * 0.008 + level) + 16 * Math.sin((px + shift) * 0.021 + level));
      }
      ctx.lineTo(W, H);
      ctx.fillStyle = fill;
      ctx.fill();
    });
  },
  front(ctx, t) {
    const ink = { fill: '#f6e3dc', line: '#ffffff', width: 2 };
    lotus(ctx, 150, 1130 + 6 * Math.sin(t), 110, 0.86 + 0.14 * Math.sin(t * 0.7), ink);
    lotus(ctx, 770, 1160 + 6 * Math.sin(t + 2), 130, 0.86 + 0.14 * Math.sin(t * 0.7 + 1), ink);
    falling(-t, { count: 7, width: W, height: H, speed: 30, sway: 30, seed: 2 }, (x, y, _, i) => {
      if (y > 700) glow(ctx, x, y, 26, '255,236,160', 0.5 + 0.5 * Math.sin(t * 2 + i));
    });
  },
};

/** By the number of the picture. */
export const PORTRAITS = { 1: moonrise, 2: arches, 5: halo, 6: arches, 7: medallion, 8: bloom };
/** Close-ups and shapes without a floor cast no shadow. */
export const CASTS_SHADOW = new Set([1, 2, 5, 6, 8]);
