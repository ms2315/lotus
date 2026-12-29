import { pictureUrl } from '../../lib/gallery.js';
import styles from './Diary.module.css';

/** A print taped into the diary, a little crooked. */
export function Photo({ picture, kind, caption = '', small = false }) {
  const tilt = `${((picture * 37) % 5) - 2 || 1.5}deg`;
  return (
    <figure className={`${styles.photo} ${small ? styles.small : ''}`} style={{ '--tilt': tilt }}>
      <img src={pictureUrl(picture, kind)} alt={caption || 'A pencil sketch of her'} draggable={false} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
