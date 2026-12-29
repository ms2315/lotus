import { useEffect, useRef } from 'react';
import { Button } from '../Button/Button.jsx';
import styles from './Gate.module.css';

export function MessageStep({ message, takeFocus, onNext }) {
  const heading = useRef(null);

  useEffect(() => {
    if (takeFocus) heading.current.focus();
  }, [message, takeFocus]);

  return (
    <>
      <h2 ref={heading} className={styles.title} tabIndex={-1}>
        {message}
      </h2>
      <div className={styles.row}>
        <Button variant="primary" onClick={onNext}>
          Next
        </Button>
      </div>
    </>
  );
}
