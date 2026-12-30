import { useEffect, useRef, useState } from 'react';
import { CHANCES, RIDDLE_TEXT } from '../../content/riddles.js';
import { prefersReducedMotion } from '../../lib/motion.js';
import { isAnswer } from '../../lib/riddle.js';
import { LotusMark } from '../LotusMark/LotusMark.jsx';
import { Button } from '../Button/Button.jsx';
import styles from './Riddle.module.css';

const SHAKE = [0, -9, 8, -5, 0].map((x) => ({ transform: `translateX(${x}px)` }));

/** A question to answer before a place opens. */
export function Riddle({ riddle, onSolve, onLeave }) {
  const input = useRef(null);
  const [guess, setGuess] = useState('');
  const [wrong, setWrong] = useState(0);
  const left = CHANCES - wrong;

  useEffect(() => input.current.focus(), []);

  function handleSubmit(event) {
    event.preventDefault();
    input.current.focus();
    if (!guess.trim()) return;
    if (isAnswer(riddle, guess)) {
      onSolve();
      return;
    }
    setWrong(wrong + 1);
    setGuess('');
    if (!prefersReducedMotion) input.current.animate(SHAKE, { duration: 400, easing: 'ease' });
  }

  let note = RIDDLE_TEXT.start;
  if (left <= 0) note = riddle.hint;
  else if (wrong > 0) note = RIDDLE_TEXT.wrong(left);

  return (
    <main className={styles.riddle}>
      <div className={styles.bar}>
        <Button variant="light" onClick={onLeave}>
          {RIDDLE_TEXT.leave}
        </Button>
      </div>
      <form className={styles.card} onSubmit={handleSubmit}>
        <span className={styles.seal} aria-hidden="true">
          <LotusMark />
        </span>
        <p className={styles.title}>{riddle.title}</p>
        <h2 className={styles.question}>{riddle.question}</h2>
        <div className={styles.row}>
          <input
            ref={input}
            className={styles.input}
            aria-label={RIDDLE_TEXT.label}
            placeholder={RIDDLE_TEXT.label}
            maxLength={30}
            autoComplete="off"
            value={guess}
            onChange={(event) => setGuess(event.target.value)}
          />
          <Button variant="light" type="submit">
            {RIDDLE_TEXT.submit}
          </Button>
        </div>
        <p className={left <= 0 ? `${styles.note} ${styles.hint}` : styles.note} aria-live="polite">
          {note}
        </p>
      </form>
    </main>
  );
}
