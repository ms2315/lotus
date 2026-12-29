import { DIARY, PAGES } from '../../content/diary.js';
import styles from './Diary.module.css';
import { Photo } from './Photo.jsx';
import { useNarrowScreen } from './useNarrowScreen.js';

export function ChapterIndex({ onChoose }) {
  const narrow = useNarrowScreen();
  return (
    <div className={styles.page}>
      <h2 className={styles.heading}>{DIARY.indexTitle}</h2>
      <ol className={styles.index}>
        {PAGES.map(({ id, chapter }, i) => chapter && (
          <li key={id}>
            <button type="button" onClick={() => onChoose(i)}>
              <span>{chapter}</span>
              <span className={styles.dots} />
              <span>{i + 1}</span>
            </button>
          </li>
        ))}
      </ol>
      {narrow && <Photo {...DIARY.indexPhoto} small />}
    </div>
  );
}
