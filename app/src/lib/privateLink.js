// The key to her pictures comes with the private link (#key=...) and is remembered on this device.

const STORAGE = 'lotus-gallery-key';

/** Finds the key in a link, or in text around it; a bare key is fine too. */
function findKey(text) {
  return /(?:key=|^)([\w-]{22})(?![\w-])/.exec(text.trim())?.[1] ?? null;
}

function remember(secret) {
  try {
    localStorage.setItem(STORAGE, secret);
  } catch {
    // Storage is switched off: the key then only lives in the address
  }
}

export function readSecret() {
  const fromLink = findKey(window.location.hash);
  if (fromLink) return fromLink;
  try {
    return localStorage.getItem(STORAGE);
  } catch {
    return null;
  }
}

/** Opens the pictures with a pasted link. False if there is no key in it. */
export function openLink(text) {
  const secret = findKey(text);
  if (!secret) return false;
  remember(secret);
  window.history.replaceState(null, '', `#key=${secret}`);
  window.location.reload();
  return true;
}

/** Keeps the key from the address, also when the link is opened in a tab that is already here. */
export function watchLink() {
  const secret = findKey(window.location.hash);
  if (secret) remember(secret);
  window.addEventListener('hashchange', () => openLink(window.location.hash));
}
