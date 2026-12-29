import { sRGBEncoding, TextureLoader } from 'three';

const byName = (files) =>
  Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split('/').pop().split('.')[0], url]));

const DEMO = byName(import.meta.glob('/gallery/demo/*.{webp,png}', { eager: true, query: '?url', import: 'default' }));
const LOCKED = byName(import.meta.glob('/gallery/locked/*.bin', { eager: true, query: '?url', import: 'default' }));

const STORAGE = 'lotus-gallery-key';
const TYPES = { relief: 'image/png' };

/** The key comes with the private link (#key=...) and is remembered on this device. */
function readSecret() {
  const fromLink = new URLSearchParams(window.location.hash.slice(1)).get('key');
  try {
    if (fromLink) localStorage.setItem(STORAGE, fromLink);
    return fromLink ?? localStorage.getItem(STORAGE);
  } catch {
    return fromLink; // storage is switched off
  }
}

async function importKey() {
  const secret = readSecret();
  if (!secret || !window.crypto?.subtle) return null;
  try {
    const raw = Uint8Array.from(atob(secret.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
    return await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
  } catch {
    return null;
  }
}

const key = importKey();

async function unlock(name, kind) {
  const response = await fetch(LOCKED[name]);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const sealed = new Uint8Array(await response.arrayBuffer());
  const data = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: sealed.subarray(0, 12) },
    await key,
    sealed.subarray(12),
  );
  return URL.createObjectURL(new Blob([data], { type: TYPES[kind] ?? 'image/webp' }));
}

async function load(url, kind) {
  const texture = await new TextureLoader().loadAsync(url);
  if (kind !== 'relief') texture.encoding = sRGBEncoding;
  texture.anisotropy = 8;
  return texture;
}

/**
 * Loads picture number `picture` as 'art', 'sketch', 'photo' or 'relief' (height and cutout).
 * Without the right key it is the demo drawing.
 */
export async function loadPicture(picture, kind) {
  const name = `${String(picture).padStart(2, '0')}-${kind}`;
  if ((await key) && LOCKED[name]) {
    try {
      const url = await unlock(name, kind);
      const texture = await load(url, kind);
      URL.revokeObjectURL(url);
      return texture;
    } catch (error) {
      console.warn(`${name} could not be unlocked.`, error);
    }
  }
  return load(DEMO[name], kind);
}
