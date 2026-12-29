import { sRGBEncoding, TextureLoader } from 'three';
import { pictureUrl } from '../../lib/gallery.js';

/** Loads a picture as a texture; see pictureUrl for the kinds. */
export async function loadPicture(picture, kind) {
  const texture = await new TextureLoader().loadAsync(pictureUrl(picture, kind));
  if (kind !== 'relief') texture.encoding = sRGBEncoding;
  texture.anisotropy = 8;
  return texture;
}
