import { createFramedPicture } from './createFramedPicture.js';
import { createHologram } from './createHologram.js';
import { createMarbleLotus } from './createMarbleLotus.js';
import { createStatue } from './createStatue.js';

const MAKERS = {
  hall: async () => createMarbleLotus(),
  photographs: (exhibit) => createFramedPicture(exhibit, 'photo'),
  sketches: (exhibit) => createFramedPicture(exhibit, 'sketch'),
  statues: createStatue,
  holograms: createHologram,
};

/** Resolves to { group, update?(now), dispose?() }. The front of the piece looks along +z. */
export const createExhibit = (exhibit, context) => MAKERS[exhibit.room](exhibit, context);
