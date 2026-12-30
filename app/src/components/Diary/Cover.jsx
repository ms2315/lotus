import { DIARY } from '../../content/diary.js';
import { LotusMark } from '../LotusMark/LotusMark.jsx';
import { MapDrawing } from '../MapDrawing/MapDrawing.jsx';
import styles from './Diary.module.css';

/** The front of the folded map. */
export function Cover({ onOpen }) {
  return (
    <button type="button" className={styles.coverButton} onClick={onOpen} aria-label={`Open ${DIARY.title}`}>
      <MapDrawing seed={40} walking={false} />
      <span className={styles.coverFrame}>
        <span className={styles.coverLine}>{DIARY.presents}</span>
        <span className={styles.coverTitle}>{DIARY.title}</span>
        <span className={styles.coverMark}>
          <LotusMark />
        </span>
        <span className={styles.coverLine}>{DIARY.subtitle}</span>
      </span>
    </button>
  );
}
