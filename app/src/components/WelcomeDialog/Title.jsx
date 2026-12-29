import { Fragment } from 'react';
import styles from './WelcomeDialog.module.css';

export function Title({ id, lines }) {
  return (
    <h2 id={id} className={styles.title}>
      {lines.map((line, i) => (
        <Fragment key={line}>
          {i > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </h2>
  );
}
