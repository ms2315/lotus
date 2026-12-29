import { createFramedPicture } from './createFramedPicture.js';
import { createHologram } from './createHologram.js';
import { createLotusStatue } from './createLotusStatue.js';
import { createStatue } from './createStatue.js';

const MAKERS = {
  hall: async () => createLotusStatue(),
  portraits: (exhibit) => createFramedPicture(exhibit, 'art'),
  sketches: (exhibit) => createFramedPicture(exhibit, 'sketch'),
  statues: createStatue,
  holograms: createHologram,
};

/** Resolves to { group, update?(now), dispose?() }. The front of the piece looks along +z. */
export const createExhibit = (exhibit, context) => MAKERS[exhibit.room](exhibit, context);
