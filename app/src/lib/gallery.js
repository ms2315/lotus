import { readSecret } from './privateLink.js';

const byName = (files) =>
  Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split('/').pop().split('.')[0], url]));

const DEMO = byName(import.meta.glob('/gallery/demo/*.{webp,png}', { eager: true, query: '?url', import: 'default' }));
const LOCKED = byName(import.meta.glob('/gallery/locked/*.bin', { eager: true, query: '?url', import: 'default' }));

const TYPES = { relief: 'image/png' };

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

/**
 * Address of picture number `picture` as 'art', 'sketch', 'photo' or 'relief' (height and
 * cutout). Without the right key it is the demo drawing. Call `release` once it is loaded.
 */
export async function openPicture(picture, kind) {
  const name = `${String(picture).padStart(2, '0')}-${kind}`;
  if ((await key) && LOCKED[name]) {
    try {
      const url = await unlock(name, kind);
      return { url, release: () => URL.revokeObjectURL(url) };
    } catch (error) {
      console.warn(`${name} could not be unlocked.`, error);
    }
  }
  return { url: DEMO[name], release() {} };
}
