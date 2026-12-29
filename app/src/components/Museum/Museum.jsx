import { useEffect, useState } from 'react';
import { EXHIBITS, MUSEUM, ROOMS, WELCOME } from '../../content/museum.js';
import { Button } from '../Button/Button.jsx';
import { UnlockButton } from '../UnlockButton/UnlockButton.jsx';
import styles from './Museum.module.css';
import { useMuseumScene } from './useMuseumScene.js';

const indexOf = (id) => EXHIBITS.findIndex((exhibit) => exhibit.id === id);
const firstOf = (room) => EXHIBITS.find((exhibit) => exhibit.room === room).id;

export default function Museum({ onLeave }) {
  const { containerRef, canvasRef, scene, exhibitId, failed } = useMuseumScene();
  const [line, setLine] = useState(0); // of the welcome; past the end the visit begins
  const [last, setLast] = useState(-1); // where the guided walk is
  const [wanted, setWanted] = useState(null); // chosen before the museum had finished loading
  const greeting = line < WELCOME.length;
  const exhibit = EXHIBITS[indexOf(exhibitId)];

  useEffect(() => {
    if (exhibitId) setLast(indexOf(exhibitId));
  }, [exhibitId]);

  useEffect(() => {
    if (!scene || wanted === null) return;
    scene.visit(EXHIBITS[wanted].id);
    setWanted(null);
  }, [scene, wanted]);

  useEffect(() => canvasRef.current.focus({ preventScroll: true }), [canvasRef]);

  function visit(index) {
    setLine(WELCOME.length);
    setLast(index);
    setWanted(index);
  }

  function walkFreely() {
    setLine(WELCOME.length);
    scene?.walkFreely();
    canvasRef.current.focus({ preventScroll: true });
  }

  return (
    <section className={styles.museum} aria-label={MUSEUM.title}>
      <div ref={containerRef} className={styles.view}>
        <canvas ref={canvasRef} className={styles.canvas} tabIndex={0} role="img" aria-label={MUSEUM.canvasLabel} />
      </div>

      <header className={styles.bar}>
        <Button variant="light" onClick={onLeave}>
          Back to the paths
        </Button>
        <UnlockButton />
        <nav className={styles.rooms} aria-label="Rooms">
          {ROOMS.map(({ id, name }) => (
            <Button
              key={id}
              variant="light"
              aria-current={exhibit?.room === id}
              onClick={() => visit(indexOf(firstOf(id)))}
            >
              {name}
            </Button>
          ))}
        </nav>
      </header>

      <div className={styles.card} aria-live="polite">
        {failed && <p>This device could not open the 3D museum.</p>}
        {!failed && greeting && (
          <>
            <p className={styles.speech}>{WELCOME[line]}</p>
            <div className={styles.row}>
              {line < WELCOME.length - 1 ? (
                <Button variant="light" onClick={() => setLine(line + 1)}>
                  Next
                </Button>
              ) : (
                <>
                  <Button variant="light" onClick={() => visit(0)}>
                    Show me around
                  </Button>
                  <Button variant="light" onClick={walkFreely}>
                    I will walk
                  </Button>
                </>
              )}
            </div>
          </>
        )}
        {!failed && !greeting && (
          <>
            {exhibit ? (
              <>
                <h2 className={styles.title}>{exhibit.title}</h2>
                <p>{exhibit.text}</p>
              </>
            ) : (
              <p className={styles.hint}>{MUSEUM.hint}</p>
            )}
            <div className={styles.row}>
              <Button variant="light" disabled={last <= 0} onClick={() => visit(last - 1)}>
                Previous
              </Button>
              <Button variant="light" disabled={last >= EXHIBITS.length - 1} onClick={() => visit(last + 1)}>
                Next piece
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
