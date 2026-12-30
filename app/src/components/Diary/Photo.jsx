import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../lib/motion.js';
import { createLivingPicture } from '../../living/createLivingPicture.js';
import styles from './Diary.module.css';

const FRAME_MS = 1000 / 30;

/** A print taped into the diary, a little crooked. It moves, as pictures in this castle do. */
export function Photo({ picture, kind, caption = '', small = false }) {
  const holder = useRef(null);
  const tilt = `${((picture * 37) % 5) - 2 || 1.5}deg`;

  useEffect(() => {
    const element = holder.current;
    let request = 0;
    let gone = false;
    let living = null;

    createLivingPicture(picture, kind, small ? 640 : 900).then((made) => {
      if (gone) return;
      living = made;
      living.draw(performance.now() / 1000);
      element.replaceChildren(living.canvas);
      if (prefersReducedMotion) return;
      let last = 0;
      const loop = (now) => {
        request = requestAnimationFrame(loop);
        if (now - last < FRAME_MS - 2) return;
        // Pages that lie face down are inert and rest
        if (element.closest('[inert]')) return;
        last = now;
        living.draw(now / 1000);
      };
      request = requestAnimationFrame(loop);
    }, (error) => console.warn(`Picture ${picture} could not be shown.`, error));

    return () => {
      gone = true;
      cancelAnimationFrame(request);
      element.replaceChildren();
    };
  }, [picture, kind, small]);

  return (
    <figure className={`${styles.photo} ${small ? styles.small : ''}`} style={{ '--tilt': tilt }}>
      <div ref={holder} className={styles.print} role="img" aria-label={caption || 'A pencil sketch of her'} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
