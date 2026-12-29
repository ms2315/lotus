import styles from './Diary.module.css';
import { Photo } from './Photo.jsx';
import { useNarrowScreen } from './useNarrowScreen.js';

export function Page({ page, number }) {
  const narrow = useNarrowScreen();
  return (
    <article className={styles.page}>
      <h2 className={styles.heading}>{page.title}</h2>
      <Photo {...(narrow ? page.photo : page.snapshot)} small />
      {page.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <span className={styles.number}>{number}</span>
    </article>
  );
}
