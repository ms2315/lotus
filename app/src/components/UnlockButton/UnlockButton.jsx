import { openLink, readSecret } from '../../lib/privateLink.js';
import { Button } from '../Button/Button.jsx';

/** Shown only while this device has no key, when the pictures are faceless drawings. */
export function UnlockButton() {
  if (readSecret()) return null;

  function unlock() {
    const text = window.prompt('Paste the private link to see her pictures:');
    if (text && !openLink(text)) window.alert('This link has no key. Copy the whole private link, with the part after #.');
  }

  return (
    <Button variant="light" onClick={unlock}>
      Unlock pictures
    </Button>
  );
}
