import { useId, useState } from 'react';
import { useFadeSwap } from '../../hooks/useFadeSwap.js';
import { Greeting } from './Greeting.jsx';
import { Introduction } from './Introduction.jsx';
import styles from './WelcomeDialog.module.css';

/** Stays mounted while closed so that it can fade in and out. */
export function WelcomeDialog({ open, onStart }) {
  const titleId = useId();
  const [page, setPage] = useState('greeting');
  const { shown, swapping } = useFadeSwap(page);

  return (
    <div
      className={`${styles.backdrop} ${open ? styles.open : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div className={`${styles.card} ${swapping ? styles.swapping : ''}`}>
        {shown === 'greeting' ? (
          <Greeting titleId={titleId} active={open} onNext={() => setPage('introduction')} />
        ) : (
          <Introduction titleId={titleId} onStart={onStart} />
        )}
      </div>
    </div>
  );
}
