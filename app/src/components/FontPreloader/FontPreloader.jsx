import { PHRASES } from '../../content/phrases.js';
import styles from './FontPreloader.module.css';

/** A canvas does not trigger web font downloads, so every script is set once out of sight. */
export function FontPreloader() {
  return (
    <div className={styles.preloader} aria-hidden="true">
      {PHRASES.join(' ')}
    </div>
  );
}
