import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../lib/motion.js';
import styles from './MagicTrail.module.css';

const COLORS = ['255,214,120', '255,240,200', '190,205,255'];
const LIFE = 0.9; // seconds
const MAX = 140;

/** Sparks that fall from the wand: a few while it moves, a burst when it taps. */
export function MagicTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const sparks = [];
    const listeners = new AbortController();
    let frame = 0;
    let last = 0;
    let travelled = 0;
    let before = null;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    const add = (x, y, speed) => {
      if (sparks.length >= MAX) sparks.shift();
      const angle = Math.random() * Math.PI * 2;
      const pace = speed * (0.3 + Math.random());
      sparks.push({ x, y, vx: Math.cos(angle) * pace, vy: Math.sin(angle) * pace, age: 0, size: 2 + Math.random() * 4.5, color: COLORS[(Math.random() * 3) | 0] });
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };

    function draw(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.age += dt;
        if (s.age > LIFE) {
          sparks.splice(i, 1);
          continue;
        }
        s.vy += 90 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        const left = 1 - s.age / LIFE;
        const r = s.size * left * (0.75 + 0.25 * Math.sin(s.age * 40));
        ctx.fillStyle = `rgba(${s.color},${left})`;
        ctx.beginPath();
        for (let k = 0; k < 8; k++) {
          const a = (k * Math.PI) / 4;
          const out = k % 2 ? r * 0.3 : r * 1.5;
          ctx.lineTo(s.x + Math.cos(a) * out, s.y + Math.sin(a) * out);
        }
        ctx.fill();
      }
      frame = sparks.length ? requestAnimationFrame(draw) : 0;
    }

    resize();
    const options = { signal: listeners.signal, passive: true };
    window.addEventListener('resize', resize, options);
    window.addEventListener('pointermove', ({ clientX: x, clientY: y }) => {
      if (before) travelled += Math.hypot(x - before.x, y - before.y);
      before = { x, y };
      if (travelled < 14) return;
      travelled = 0;
      add(x, y, 26);
    }, options);
    window.addEventListener('pointerdown', ({ clientX: x, clientY: y }) => {
      before = { x, y };
      for (let i = 0; i < 16; i++) add(x, y, 130);
    }, options);
    return () => {
      listeners.abort();
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.trail} aria-hidden="true" />;
}
