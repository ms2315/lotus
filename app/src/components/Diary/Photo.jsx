import { useEffect, useState } from 'react';
import { openPicture } from '../../lib/gallery.js';
import styles from './Diary.module.css';

/** A print taped into the diary, a little crooked. */
export function Photo({ picture, kind, caption = '', small = false }) {
  const [url, setUrl] = useState(null);

  useEffect(() => {
    let release = null;
    let closed = false;
    openPicture(picture, kind).then((opened) => {
      if (closed) {
        opened.release();
        return;
      }
      release = opened.release;
      setUrl(opened.url);
    });
    return () => {
      closed = true;
      release?.();
    };
  }, [picture, kind]);

  const tilt = `${((picture * 37) % 5) - 2 || 1.5}deg`;
  return (
    <figure className={`${styles.photo} ${small ? styles.small : ''}`} style={{ '--tilt': tilt }}>
      {url ? <img src={url} alt={caption || 'A pencil sketch of her'} draggable={false} /> : <div className={styles.waiting} />}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
