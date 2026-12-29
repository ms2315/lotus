import styles from './Diary.module.css';

/** One sheet with a front and a back, hinged at the spine. */
export function Leaf({ index, count, turned, current, cover = false, front, back }) {
  // Sheets are stacked in depth: the first on top on the right, the last on top on the left
  const depth = turned ? index : count - index;
  return (
    <div
      className={`${styles.leaf} ${turned ? styles.turned : ''} ${cover ? styles.cover : ''}`}
      style={{ '--depth': depth, zIndex: depth }}
    >
      <div className={`${styles.side} ${styles.front}`} inert={!current}>
        {front}
      </div>
      <div className={`${styles.side} ${styles.back}`} aria-hidden="true">
        {back}
      </div>
    </div>
  );
}
