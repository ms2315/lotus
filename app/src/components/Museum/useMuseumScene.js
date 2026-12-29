import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../lib/motion.js';
import { MuseumScene } from '../../museum/MuseumScene.js';

/** Returns the scene (null until ready), the piece he is presenting, and whether 3D failed. */
export function useMuseumScene() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [scene, setScene] = useState(null);
  const [exhibitId, setExhibitId] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let created = null;
    // Signs are painted on canvases, so their font has to be there first
    let cancelled = false;
    document.fonts
      .load('400 64px Marcellus')
      .catch(() => {})
      .then(() => {
        if (cancelled) return;
        created = new MuseumScene({
          canvas: canvasRef.current,
          container: containerRef.current,
          reducedMotion: prefersReducedMotion,
          onArrive: setExhibitId,
          onLeave: () => setExhibitId(null),
        });
        setScene(created);
      })
      .catch((error) => {
        console.warn('The museum could not open.', error);
        setFailed(true);
      });
    return () => {
      cancelled = true;
      created?.dispose();
      setScene(null);
    };
  }, []);

  return { containerRef, canvasRef, scene, exhibitId, failed };
}
