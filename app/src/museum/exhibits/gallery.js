import { sRGBEncoding, TextureLoader } from 'three';
import { openPicture } from '../../lib/gallery.js';

/** Loads a picture as a texture; see openPicture for the kinds. */
export async function loadPicture(picture, kind) {
  const { url, release } = await openPicture(picture, kind);
  try {
    const texture = await new TextureLoader().loadAsync(url);
    if (kind !== 'relief') texture.encoding = sRGBEncoding;
    texture.anisotropy = 8;
    return texture;
  } finally {
    release();
  }
}
