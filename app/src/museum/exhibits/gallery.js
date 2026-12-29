import { sRGBEncoding, TextureLoader } from 'three';

// '@gallery' is gallery/demo or gallery/private, see vite.config.js
const files = import.meta.glob('@gallery/*.{webp,png}', { eager: true, query: '?url', import: 'default' });
const urls = Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split('/').pop(), url]));

const EXTENSION = { photo: 'webp', sketch: 'webp', relief: 'png' };

/** Loads picture number `picture` as 'photo', 'sketch' or 'relief' (height and cutout). */
export async function loadPicture(picture, kind) {
  const name = `${String(picture).padStart(2, '0')}-${kind}.${EXTENSION[kind]}`;
  if (!urls[name]) throw new Error(`gallery/ has no ${name}`);
  const texture = await new TextureLoader().loadAsync(urls[name]);
  if (kind !== 'relief') texture.encoding = sRGBEncoding;
  texture.anisotropy = 8;
  return texture;
}
