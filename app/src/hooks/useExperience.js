import { useCallback, useEffect, useReducer } from 'react';
import { GATE_MESSAGES } from '../content/messages.js';
import { prefersReducedMotion } from '../lib/motion.js';

/** The visit, in order. */
export const PHASE = {
  GATE: 'gate', // messages, then the password
  BLOOMING: 'blooming', // the flower opens
  WELCOME: 'welcome', // the lotus introduces itself
  PLAYING: 'playing', // the pond belongs to the visitor
};

const BLOOM_MS = prefersReducedMotion ? 400 : 5200;

function reducer(state, action) {
  switch (action) {
    case 'next':
      return { ...state, step: Math.min(state.step + 1, GATE_MESSAGES.length) };
    case 'unlock':
      return state.phase === PHASE.GATE ? { ...state, phase: PHASE.BLOOMING } : state;
    case 'bloomed':
      return { ...state, phase: PHASE.WELCOME };
    case 'play':
      return { ...state, phase: PHASE.PLAYING };
    default:
      return state;
  }
}

/** `step` indexes GATE_MESSAGES; one past the last message is the password. */
export function useExperience() {
  const [{ phase, step }, dispatch] = useReducer(reducer, { phase: PHASE.GATE, step: 0 });

  useEffect(() => {
    if (phase !== PHASE.BLOOMING) return undefined;
    const timer = setTimeout(() => dispatch('bloomed'), BLOOM_MS);
    return () => clearTimeout(timer);
  }, [phase]);

  return {
    phase,
    step,
    nextStep: useCallback(() => dispatch('next'), []),
    unlock: useCallback(() => dispatch('unlock'), []),
    play: useCallback(() => dispatch('play'), []),
  };
}
