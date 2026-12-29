import { useEffect, useState } from 'react';
import { PHASE } from '../../hooks/useExperience.js';
import { prefersReducedMotion } from '../../lib/motion.js';

// Loaded on its own, so the first message does not wait for three.js
const sceneModule = import('../../scene/LotusScene.js');

/** Resolves once the browser has had the chance to show the page. */
const nextPaint = () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve)));

/** Ties the life of the WebGL scene to the component. Null until ready, or without WebGL. */
export function useLotusScene({ canvasRef, containerRef, phase, step, away }) {
  const [scene, setScene] = useState(null);

  useEffect(() => {
    let cancelled = false;
    let created = null;

    Promise.all([sceneModule, nextPaint()])
      .then(([{ LotusScene }]) => {
        if (cancelled) return;
        created = new LotusScene({
          canvas: canvasRef.current,
          container: containerRef.current,
          reducedMotion: prefersReducedMotion,
        });
        setScene(created);
      })
      .catch((error) => console.warn('The 3D scene could not start.', error));

    return () => {
      cancelled = true;
      created?.dispose();
      setScene(null);
    };
  }, [canvasRef, containerRef]);

  // Each answered question loosens the bud a little
  useEffect(() => scene?.setAnticipation(step), [scene, step]);

  const blooming = phase !== PHASE.GATE;
  useEffect(() => {
    if (blooming) scene?.bloom();
  }, [scene, blooming]);

  // Only one place is drawn at a time
  useEffect(() => scene?.setPaused(away), [scene, away]);

  return scene;
}
