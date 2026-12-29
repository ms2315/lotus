import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../lib/motion.js';

const FADE_MS = prefersReducedMotion ? 0 : 350;

/** Holds the previous value while it fades out, then hands over the new one. */
export function useFadeSwap(value) {
  const [shown, setShown] = useState(value);
  const swapping = shown !== value;

  useEffect(() => {
    if (!swapping) return undefined;
    const timer = setTimeout(() => setShown(value), FADE_MS);
    return () => clearTimeout(timer);
  }, [swapping, value]);

  return { shown, swapping };
}
