const FILES = import.meta.glob('/gallery/pictures/*.{webp,png}', { eager: true, query: '?url', import: 'default' });

/**
 * Address of picture number `picture` as 'figure' (cut out of a portrait), 'line' (cut out of a
 * sketch), 'photo' or 'relief' (height and cutout). Only the ones in use are in gallery/pictures.
 */
export function pictureUrl(picture, kind) {
  const name = `${String(picture).padStart(2, '0')}-${kind}`;
  const url = FILES[`/gallery/pictures/${name}.${kind === 'relief' ? 'png' : 'webp'}`];
  if (!url) throw new Error(`gallery/pictures has no ${name}`);
  return url;
}
