import { useEffect, useRef, useState } from 'react';
import { LANDING, LINES, PATHS } from '../../content/landing.js';
import { prefersReducedMotion } from '../../lib/motion.js';
import { Button } from '../Button/Button.jsx';
import styles from './Landing.module.css';
import { useLandingScene } from './useLandingScene.js';

const ARRIVAL_MS = 4200; // the camera comes down to the guide
const LINE_MS = 5200;
const FADE_MS = 700;

/**
 * The guide's welcome, the three paths one by one, then the choice.
 * `onSetOut(place)` is called when he starts walking, `onArrive(place)` when he is there.
 */
export function Landing({ returning, onSetOut, onArrive }) {
  const skipIntro = returning || prefersReducedMotion;
  const [line, setLine] = useState(skipIntro ? LINES.length : -1); // -1 is the arrival
  const [destination, setDestination] = useState(null);
  const [leaving, setLeaving] = useState(false);
  const { containerRef, canvasRef, scene, failed } = useLandingScene({ returning: skipIntro, onChoose: choose });
  const choosing = line >= LINES.length;
  const choices = useRef(null);
  const ready = scene !== null || failed;

  useEffect(() => {
    if (!ready || choosing || destination) return undefined;
    const timer = setTimeout(() => setLine(line + 1), line < 0 ? ARRIVAL_MS : LINE_MS);
    return () => clearTimeout(timer);
  }, [ready, line, choosing, destination]);

  useEffect(() => {
    if (!scene || destination) return;
    if (choosing) scene.offerPaths();
    else if (line >= 0) scene.introduce(LINES[line].place ?? null, LINES[line].close);
  }, [scene, line, choosing, destination]);

  useEffect(() => {
    if (choosing) choices.current?.querySelector('button').focus({ preventScroll: true });
  }, [choosing]);

  useEffect(() => {
    if (!leaving) return undefined;
    const timer = setTimeout(() => onArrive(destination), FADE_MS);
    return () => clearTimeout(timer);
  }, [leaving, destination, onArrive]);

  function choose(place) {
    if (destination) return;
    setDestination(place);
    onSetOut(place);
    if (scene) scene.walkTo(place, () => setLeaving(true));
    else setLeaving(true);
  }

  return (
    <main className={`${styles.landing} ${leaving ? styles.leaving : ''}`}>
      <div ref={containerRef} className={styles.view}>
        <canvas ref={canvasRef} className={styles.canvas} role="img" aria-label={LANDING.canvasLabel} />
      </div>

      <h1 className={`${styles.title} ${line < 0 ? styles.large : ''} ${destination ? styles.hidden : ''}`}>
        {LANDING.title}
      </h1>

      {!choosing && line >= 0 && !destination && (
        <div className={styles.speech}>
          <p key={line} aria-live="polite">
            {LINES[line].text}
          </p>
          <div className={styles.row}>
            <Button variant="light" onClick={() => setLine(line + 1)}>
              Next
            </Button>
            <Button variant="light" onClick={() => setLine(LINES.length)}>
              Skip
            </Button>
          </div>
        </div>
      )}

      {choosing && !destination && (
        <nav ref={choices} className={styles.choices} aria-label={LANDING.question}>
          <h2>{LANDING.question}</h2>
          <ul>
            {PATHS.map(({ place, name, about }) => (
              <li key={place}>
                <button
                  type="button"
                  className={styles.choice}
                  onClick={() => choose(place)}
                  onPointerEnter={() => scene?.pointTo(place)}
                  onFocus={() => scene?.pointTo(place)}
                >
                  <strong>{name}</strong>
                  <span>{about}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </main>
  );
}
