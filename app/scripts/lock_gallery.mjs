// Encrypts gallery/private into gallery/locked, which is safe to publish.
//
//   npm run lock-gallery
//
// The key is made once and kept in gallery/private.key, which git ignores. Whoever has the link
// printed at the end can see the pictures; without it the site shows the demo drawings.
import { randomBytes, webcrypto } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const gallery = fileURLToPath(new URL('../gallery/', import.meta.url));
const keyFile = `${gallery}private.key`;
const PUBLISHED = /^\d\d-(photo|art|sketch|relief)\.(webp|png)$/;

if (!existsSync(keyFile)) writeFileSync(keyFile, randomBytes(16).toString('base64url'), { mode: 0o600 });
const secret = readFileSync(keyFile, 'utf8').trim();
const key = await webcrypto.subtle.importKey('raw', Buffer.from(secret, 'base64url'), 'AES-GCM', false, ['encrypt']);

rmSync(`${gallery}locked`, { recursive: true, force: true });
mkdirSync(`${gallery}locked`);
const names = readdirSync(`${gallery}private`).filter((name) => PUBLISHED.test(name));
for (const name of names) {
  const iv = randomBytes(12);
  const data = readFileSync(`${gallery}private/${name}`);
  const sealed = await webcrypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, data);
  writeFileSync(`${gallery}locked/${name.replace(/\.\w+$/, '.bin')}`, Buffer.concat([iv, Buffer.from(sealed)]));
}
console.log(`${names.length} pictures locked. Private link: https://ms2315.github.io/lotus/#key=<contents of gallery/private.key>`);
