import { DIARY } from '../../content/diary.js';
import styles from './Diary.module.css';

export function Cover({ onOpen }) {
  return (
    <button type="button" className={styles.coverButton} onClick={onOpen} aria-label={`Open ${DIARY.title}`}>
      <span className={styles.coverFrame}>
        <span className={styles.coverTitle}>{DIARY.title}</span>
        <span className={styles.coverOwner}>{DIARY.owner}</span>
      </span>
    </button>
  );
}
