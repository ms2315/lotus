import { useEffect, useRef, useState } from 'react';
import { PASSWORD } from '../../content/messages.js';
import { prefersReducedMotion } from '../../lib/motion.js';
import { isPassword } from '../../lib/password.js';
import { Button } from '../Button/Button.jsx';
import styles from './Gate.module.css';

const SHAKE = [0, -9, 8, -5, 0].map((x) => ({ transform: `translateX(${x}px)` }));

export function PasswordStep({ onUnlock }) {
  const input = useRef(null);
  const [digits, setDigits] = useState('');
  const [wrong, setWrong] = useState(false);

  useEffect(() => input.current.focus(), []);

  function handleChange(event) {
    setDigits(event.target.value.replace(/\D/g, ''));
    setWrong(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (isPassword(digits)) {
      onUnlock();
      return;
    }
    setWrong(true);
    setDigits('');
    input.current.focus();
    if (!prefersReducedMotion) input.current.animate(SHAKE, { duration: 400, easing: 'ease' });
  }

  return (
    <>
      <h2 className={styles.title}>{PASSWORD.title}</h2>
      <p className={styles.note}>{PASSWORD.hint}</p>
      <form className={styles.row} onSubmit={handleSubmit}>
        <input
          ref={input}
          className={styles.pin}
          aria-label={PASSWORD.label}
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={4}
          autoComplete="off"
          value={digits}
          onChange={handleChange}
        />
        <Button variant="primary" type="submit">
          {PASSWORD.submit}
        </Button>
      </form>
      <p className={`${styles.note} ${styles.error}`} role="alert">
        {wrong && PASSWORD.wrong}
      </p>
    </>
  );
}
