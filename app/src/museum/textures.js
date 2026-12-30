import { LETTERING } from '../lib/fonts.js';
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

function createRandom(state) {
  return () => (state = (state * 16807) % 2147483647) / 2147483647;
}

function speckle(ctx, random, count, w, h, light, dark) {
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = random() < 0.5 ? light : dark;
    ctx.globalAlpha = 0.03 + random() * 0.09;
    ctx.beginPath();
    ctx.ellipse(random() * w, random() * h, 1 + random() * 9, 1 + random() * 5, random() * 3, 0, 7);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

/** Courses of old cut stone, for walls. One picture covers about 3 by 3 metres. */
export function createStoneTexture() {
  const random = createRandom(23);
  const texture = draw(1024, 1024, (ctx, w, h) => {
    ctx.fillStyle = '#a89c8c';
    ctx.fillRect(0, 0, w, h);
    const course = h / 8;
    for (let row = 0; row < 8; row++) {
      const start = -random() * 200;
      for (let x = start; x < w; ) {
        const width = 130 + random() * 130;
        const last = x + width > w - 60;
        const end = last ? w + (start % 1) : x + width;
        ctx.fillStyle = `hsl(${32 + random() * 8},${12 + random() * 8}%,${70 + random() * 11}%)`;
        ctx.fillRect(x + 3, row * course + 3, end - x - 6, course - 6);
        ctx.fillStyle = 'rgba(255,250,238,.35)';
        ctx.fillRect(x + 3, row * course + 3, end - x - 6, 3);
        ctx.fillStyle = 'rgba(60,46,36,.25)';
        ctx.fillRect(x + 3, (row + 1) * course - 7, end - x - 6, 4);
        x = last ? w : end;
      }
    }
    speckle(ctx, random, 2600, w, h, '#fff6e2', '#4a3b30');
  });
  texture.wrapS = texture.wrapT = RepeatWrapping;
  return texture;
}

/** Worn flagstones. */
export function createFloorTexture() {
  const random = createRandom(11);
  const texture = draw(1024, 1024, (ctx, w, h) => {
    ctx.fillStyle = '#4f463f';
    ctx.fillRect(0, 0, w, h);
    const s = w / 4;
    for (let i = 0; i < 16; i++) {
      const x = (i % 4) * s;
      const y = Math.floor(i / 4) * s;
      ctx.fillStyle = `hsl(${28 + random() * 10},${10 + random() * 8}%,${43 + random() * 10}%)`;
      ctx.fillRect(x + 4, y + 4, s - 8, s - 8);
      ctx.fillStyle = 'rgba(255,240,215,.14)';
      ctx.fillRect(x + 4, y + 4, s - 8, 4);
      ctx.fillRect(x + 4, y + 4, 4, s - 8);
    }
    speckle(ctx, random, 2600, w, h, '#ffeccb', '#241c18');
  });
  texture.wrapS = texture.wrapT = RepeatWrapping;
  return texture;
}

/** Old parchment with the lines of a secret map: corridors, stairs, towers and footprints. */
export function createMapTexture(title) {
  const random = createRandom(77);
  return draw(1536, 1024, (ctx, w, h) => {
    const ground = ctx.createRadialGradient(w / 2, h / 2, 100, w / 2, h / 2, w * 0.62);
    ground.addColorStop(0, '#f3dfae');
    ground.addColorStop(0.7, '#e2c485');
    ground.addColorStop(1, '#a87a42');
    ctx.fillStyle = ground;
    ctx.fillRect(0, 0, w, h);
    speckle(ctx, random, 900, w, h, '#fff3cf', '#6b431c');
    ctx.strokeStyle = '#6d3b1c';
    ctx.lineWidth = 3;
    const room = (x, y, rw, rh) => {
      ctx.strokeRect(x, y, rw, rh);
      ctx.strokeRect(x + 9, y + 9, rw - 18, rh - 18);
    };
    for (let i = 0; i < 26; i++) {
      const x = 40 + random() * (w - 320);
      const y = 40 + random() * (h - 260);
      if (Math.abs(x + 90 - w / 2) < 420 && Math.abs(y + 60 - h / 2) < 210) continue;
      room(x, y, 110 + random() * 170, 80 + random() * 110);
      for (let k = 0; k < 7; k++) ctx.strokeRect(x + 20 + k * 11, y + 24, 11, 34);
    }
    for (const [x, y, r] of [[160, 170, 95], [w - 170, 180, 105], [180, h - 180, 100], [w - 190, h - 190, 95]]) {
      for (const k of [1, 0.84, 0.3]) {
        ctx.beginPath();
        ctx.arc(x, y, r * k, 0, 7);
        ctx.stroke();
      }
      for (let k = 0; k < 16; k++) {
        ctx.beginPath();
        ctx.moveTo(x + Math.cos(k * 0.3927) * r * 0.3, y + Math.sin(k * 0.3927) * r * 0.3);
        ctx.lineTo(x + Math.cos(k * 0.3927) * r * 0.84, y + Math.sin(k * 0.3927) * r * 0.84);
        ctx.stroke();
      }
    }
    ctx.fillStyle = '#5a2c14';
    for (let i = 0; i < 24; i++) {
      const x = 330 + i * 38;
      const y = h * 0.79 + Math.sin(i * 0.4) * 60 + (i % 2 ? 14 : -14);
      ctx.beginPath();
      ctx.ellipse(x, y, 12, 6, 0.3, 0, 7);
      ctx.ellipse(x - 17, y - 4, 5, 5, 0, 0, 7);
      ctx.fill();
    }
    // The name on a banner
    ctx.fillStyle = '#f4e2b4';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.rect(w / 2 - 420, h / 2 - 120, 840, 240);
    ctx.fill();
    ctx.stroke();
    ctx.strokeRect(w / 2 - 402, h / 2 - 102, 804, 204);
    ctx.fillStyle = '#5a1f12';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 132px ${LETTERING}`;
    ctx.fillText(title, w / 2, h / 2 + 6, 760);
  });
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
      ctx.font = `700 ${size}px ${LETTERING}`;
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

/** A lotus drawn with a handful of petals; `r` is its half width. */
function drawLotus(ctx, x, y, r, fill, stroke) {
  ctx.lineWidth = r * 0.05;
  ctx.strokeStyle = stroke;
  ctx.fillStyle = fill;
  for (const angle of [-1.25, 1.25, -0.85, 0.85, -0.42, 0.42, 0]) {
    ctx.save();
    ctx.translate(x, y + r * 0.45);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-r * 0.42, -r * 0.4, -r * 0.2, -r * 0.85, 0, -r * 1.12);
    ctx.bezierCurveTo(r * 0.2, -r * 0.85, r * 0.42, -r * 0.4, 0, 0);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

/** A long house banner with a swallow tail. */
export function createBannerTexture({ cloth, trim }) {
  return draw(384, 900, (ctx, w, h) => {
    const outline = (inset) => {
      ctx.beginPath();
      ctx.moveTo(inset, 0);
      ctx.lineTo(w - inset, 0);
      ctx.lineTo(w - inset, h - inset * 1.6);
      ctx.lineTo(w / 2, h - 130 - inset * 0.4);
      ctx.lineTo(inset, h - inset * 1.6);
      ctx.closePath();
    };
    outline(4);
    ctx.fillStyle = trim;
    ctx.fill();
    outline(26);
    ctx.fillStyle = cloth;
    ctx.fill();
    ctx.save();
    ctx.clip();
    for (let y = 0; y < h; y += 5) {
      ctx.fillStyle = `rgba(0,0,0,${0.03 + 0.03 * (y % 2)})`;
      ctx.fillRect(0, y, w, 2);
    }
    ctx.restore();
    ctx.strokeStyle = trim;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(w / 2, 350, 122, 0, 7);
    ctx.stroke();
    drawLotus(ctx, w / 2, 355, 84, '#f7ecd6', trim);
    ctx.fillStyle = trim;
    for (const [x, y, r] of [[w / 2, 150, 26], [w / 2 - 80, 185, 15], [w / 2 + 80, 185, 15], [w / 2, 580, 22], [w / 2, 660, 13]]) {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        const k = i % 2 ? r * 0.42 : r;
        ctx.lineTo(x + Math.cos(a) * k, y + Math.sin(a) * k);
      }
      ctx.fill();
    }
  });
}

/** Leaded glass with the moon and a lotus. */
export function createGlassTexture() {
  const random = createRandom(41);
  return draw(512, 860, (ctx, w, h) => {
    const night = ctx.createLinearGradient(0, 0, 0, h);
    night.addColorStop(0, '#22336f');
    night.addColorStop(0.55, '#4d6fb0');
    night.addColorStop(1, '#2f7a86');
    ctx.fillStyle = night;
    ctx.fillRect(0, 0, w, h);
    const s = 64;
    for (let y = -s; y < h + s; y += s) {
      for (let x = 0; x < w + s; x += s) {
        const at = x + ((y / s) % 2 ? s / 2 : 0);
        ctx.beginPath();
        ctx.moveTo(at, y - s);
        ctx.lineTo(at + s / 2, y);
        ctx.lineTo(at, y + s);
        ctx.lineTo(at - s / 2, y);
        ctx.closePath();
        ctx.fillStyle = `hsla(${200 + random() * 70},70%,${50 + random() * 30}%,${0.1 + random() * 0.28})`;
        ctx.fill();
        ctx.strokeStyle = 'rgba(20,22,40,.6)';
        ctx.lineWidth = 3;
        ctx.stroke();
      }
    }
    ctx.fillStyle = '#ffeebc';
    ctx.strokeStyle = '#20233c';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(w / 2, 300, 96, 0, 7);
    ctx.fill();
    ctx.stroke();
    drawLotus(ctx, w / 2, 610, 150, '#f9d3da', '#20233c');
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(w / 2, 0);
    ctx.lineTo(w / 2, 200);
    ctx.moveTo(w / 2, 690);
    ctx.lineTo(w / 2, h);
    ctx.stroke();
  });
}
