import styles from './Diary.module.css';

export function Chapter({ chapter, number }) {
  return (
    <article className={styles.page}>
      <h2 className={styles.heading}>{chapter.title}</h2>
      {chapter.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <span className={styles.number}>{number}</span>
    </article>
  );
}
