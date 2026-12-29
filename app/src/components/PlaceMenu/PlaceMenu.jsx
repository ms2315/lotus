import { PLACE } from '../../hooks/usePlace.js';
import { Button } from '../Button/Button.jsx';
import styles from './PlaceMenu.module.css';

/** The two doors out of the pond. */
export function PlaceMenu({ visible, onGo }) {
  return (
    <nav className={`${styles.menu} ${visible ? styles.visible : ''}`} aria-label="Places">
      <Button onClick={() => onGo(PLACE.MUSEUM)}>Her Museum</Button>
      <Button onClick={() => onGo(PLACE.DIARY)}>Her Diary</Button>
    </nav>
  );
}
