import { useEffect, useRef } from 'react';
import { CANVAS_LABEL } from '../../content/messages.js';
import { PHASE } from '../../hooks/useExperience.js';
import styles from './LotusStage.module.css';
import { useLotusScene } from './useLotusScene.js';
import { ViewControls } from './ViewControls.jsx';

export function LotusStage({ phase, step, away }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const scene = useLotusScene({ canvasRef, containerRef, phase, step, away });

  useEffect(() => {
    if (phase === PHASE.PLAYING && !away) canvasRef.current.focus({ preventScroll: true });
  }, [phase, away]);

  return (
    <div ref={containerRef} className={styles.stage} inert={away || phase === PHASE.WELCOME}>
      <canvas ref={canvasRef} className={styles.canvas} tabIndex={0} role="img" aria-label={CANVAS_LABEL} />
      <ViewControls
        visible={phase !== PHASE.GATE}
        onZoomOut={() => scene?.zoomOut()}
        onZoomIn={() => scene?.zoomIn()}
        onReset={() => scene?.resetView()}
      />
    </div>
  );
}
