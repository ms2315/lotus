import { CHAPTERS, DIARY } from '../../content/diary.js';
import styles from './Diary.module.css';

export function ChapterIndex({ onChoose }) {
  return (
    <div className={styles.page}>
      <h2 className={styles.heading}>{DIARY.indexTitle}</h2>
      <ol className={styles.index}>
        {CHAPTERS.map(({ id, title }, i) => (
          <li key={id}>
            <button type="button" onClick={() => onChoose(i)}>
              <span>{title}</span>
              <span className={styles.dots} />
              <span>{i + 1}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
