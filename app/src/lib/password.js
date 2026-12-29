const PASSWORD_HASH = 136617579;

/** FNV-1a. Keeps the digits out of plain sight in the source; it is not real security. */
function hash(text) {
  let h = 2166136261;
  for (const char of `lotus${text}`) h = Math.imul(h ^ char.charCodeAt(0), 16777619) >>> 0;
  return h;
}

export const isPassword = (text) => hash(text) === PASSWORD_HASH;
