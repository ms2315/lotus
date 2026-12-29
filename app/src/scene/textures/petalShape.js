/** Half width of a petal, 0 to 1, at t from its base (0) to its tip (1). */
export const petalWidth = (t) => (t <= 0 || t >= 1 ? 0 : 2.646 * t ** 0.8 * (1 - t) ** 0.62);

/** Share of the texture width that a half petal covers. */
export const TEXTURE_SPREAD = 0.485;
