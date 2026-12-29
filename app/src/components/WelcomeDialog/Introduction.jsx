import { useEffect, useRef, useState } from 'react';
import { INTRODUCTION } from '../../content/messages.js';
import { Button } from '../Button/Button.jsx';
import { Title } from './Title.jsx';
import styles from './WelcomeDialog.module.css';

export function Introduction({ titleId, onStart }) {
  const yes = useRef(null);
  // Every no turns into a yes
  const [saidNo, setSaidNo] = useState(false);

  useEffect(() => yes.current.focus(), []);

  return (
    <>
      <Title id={titleId} lines={INTRODUCTION.title} />
      <p className={styles.lead}>{INTRODUCTION.lead}</p>
      <ul className={styles.qualities}>
        {INTRODUCTION.qualities.map((quality) => (
          <li key={quality}>{quality}</li>
        ))}
      </ul>
      <p className={styles.invitation} role="status">
        {saidNo ? INTRODUCTION.afterNo : INTRODUCTION.invitation}
      </p>
      <div className={styles.row}>
        <Button ref={yes} variant="primary" className={styles.answer} onClick={onStart}>
          Yes
        </Button>
        <Button
          variant={saidNo ? 'primary' : 'quiet'}
          className={styles.answer}
          onClick={saidNo ? onStart : () => setSaidNo(true)}
        >
          {saidNo ? 'Yes' : 'No'}
        </Button>
      </div>
    </>
  );
}
