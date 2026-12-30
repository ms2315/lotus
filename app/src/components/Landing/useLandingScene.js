import { useEffect, useRef, useState } from 'react';
import { loadLettering } from '../../lib/fonts.js';
import { prefersReducedMotion } from '../../lib/motion.js';

const sceneModule = import('../../landing/LandingScene.js');

/** The 3D paths. Null until ready; the page also works without them. */
export function useLandingScene({ returning, onChoose }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [scene, setScene] = useState(null);
  const [failed, setFailed] = useState(false);
  const choose = useRef(onChoose);
  useEffect(() => {
    choose.current = onChoose;
  });

  useEffect(() => {
    let cancelled = false;
    let created = null;
    Promise.all([sceneModule, loadLettering()])
      .then(([{ LandingScene }]) => {
        if (cancelled) return;
        created = new LandingScene({
          canvas: canvasRef.current,
          container: containerRef.current,
          reducedMotion: prefersReducedMotion,
          settled: returning,
          onChoose: (place) => choose.current(place),
        });
        setScene(created);
      })
      .catch((error) => {
        console.warn('The 3D paths could not be shown.', error);
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
      created?.dispose();
      setScene(null);
    };
    // The scene is made once per visit to this page
  }, []);

  return { containerRef, canvasRef, scene, failed };
}
