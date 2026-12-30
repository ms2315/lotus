import { useEffect, useRef, useState } from 'react';
import { DIARY, PAGES } from '../../content/diary.js';
import { Button } from '../Button/Button.jsx';
import { ChapterIndex } from './ChapterIndex.jsx';
import { Cover } from './Cover.jsx';
import styles from './Diary.module.css';
import { Leaf } from './Leaf.jsx';
import { MapDrawing } from '../MapDrawing/MapDrawing.jsx';
import { Page } from './Page.jsx';
import { Photo } from './Photo.jsx';

const LAST = PAGES.length + 1; // 0 closed, 1 index, then the pages
const SWIPE = 45;

/** A 3D book. `turned` counts the leaves lying on the left, the cover included. */
const withMap = (seed, content) => (
  <>
    <MapDrawing seed={seed} />
    {content}
  </>
);

export default function Diary({ onLeave }) {
  const [turned, setTurned] = useState(0);
  const section = useRef(null);
  const swipeStart = useRef(null);
  const turnTo = (leaf) => setTurned(Math.max(0, Math.min(LAST, leaf)));

  useEffect(() => section.current.focus({ preventScroll: true }), []);

  function handleKey(event) {
    if (event.key === 'ArrowRight') turnTo(turned + 1);
    else if (event.key === 'ArrowLeft') turnTo(turned - 1);
    else if (event.key === 'Escape') onLeave();
  }

  function handleSwipeEnd(event) {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    if (Math.abs(dx) < SWIPE || Math.abs(dx) < Math.abs(event.clientY - start.y)) return;
    turnTo(turned + (dx < 0 ? 1 : -1));
  }

  // What is printed on the front and the back of each leaf
  const leaves = [
    {
      id: 'cover',
      cover: true,
      front: <Cover onOpen={() => turnTo(1)} />,
      back: withMap(20, <Photo {...DIARY.indexPhoto} />),
    },
    {
      id: 'index',
      front: (
        <>
          <MapDrawing seed={1} name={DIARY.walker} />
          <ChapterIndex onChoose={(index) => turnTo(index + 2)} />
        </>
      ),
      back: withMap(21, <Photo {...PAGES[0].photo} />),
    },
    ...PAGES.map((page, i) => ({
      id: page.id,
      front: (
        <>
          <MapDrawing seed={i + 4} name={i % 2 ? null : DIARY.walker} />
          <Page page={page} number={i + 1} />
        </>
      ),
      back: PAGES[i + 1] && withMap(22 + i, <Photo {...PAGES[i + 1].photo} />),
    })),
  ];

  return (
    <section
      ref={section}
      className={styles.diary}
      aria-label={DIARY.title}
      tabIndex={-1}
      onKeyDown={handleKey}
      onPointerDown={(event) => (swipeStart.current = { x: event.clientX, y: event.clientY })}
      onPointerUp={handleSwipeEnd}
      onPointerCancel={() => (swipeStart.current = null)}
    >
      <div className={styles.bar}>
        <Button variant="light" onClick={onLeave}>
          Back to the paths
        </Button>
      </div>

      <div className={styles.table}>
        <div className={`${styles.book} ${turned ? styles.open : ''}`}>
          <div className={styles.backCover} />
          <div className={styles.block} />
          {leaves.map(({ id, ...leaf }, i) => (
            <Leaf key={id} {...leaf} index={i} count={leaves.length} turned={i < turned} current={i === turned} />
          ))}
        </div>
      </div>

      <div className={styles.controls}>
        {turned > 0 && (
          <>
            <Button variant="light" onClick={() => turnTo(turned - 1)}>
              {turned === 1 ? DIARY.close : 'Back'}
            </Button>
            <Button variant="light" disabled={turned < 2} onClick={() => turnTo(1)}>
              Index
            </Button>
          </>
        )}
        <Button variant="light" disabled={turned === LAST} onClick={() => turnTo(turned + 1)}>
          {turned === 0 ? DIARY.open : 'Turn page'}
        </Button>
      </div>
    </section>
  );
}
