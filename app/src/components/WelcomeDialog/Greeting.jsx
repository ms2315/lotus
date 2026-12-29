import { useEffect, useRef } from 'react';
import { GREETING } from '../../content/messages.js';
import { Button } from '../Button/Button.jsx';
import { Title } from './Title.jsx';

export function Greeting({ titleId, active, onNext }) {
  const next = useRef(null);

  useEffect(() => {
    if (active) next.current.focus();
  }, [active]);

  return (
    <>
      <Title id={titleId} lines={GREETING} />
      <Button ref={next} variant="primary" onClick={onNext}>
        Next
      </Button>
    </>
  );
}
