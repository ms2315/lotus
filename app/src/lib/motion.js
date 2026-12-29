/** True when the visitor asked their device for less motion. Read once, at load. */
export const prefersReducedMotion = matchMedia('(prefers-reduced-motion:reduce)').matches;
