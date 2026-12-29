// The first page. The guide speaks the lines in order; a line with `place` introduces that path.

export const LANDING = {
  title: 'White Lotus World',
  question: 'Where do you want to go?',
  canvasLabel:
    'A calm pale lake at dawn. A bearded guide stands where three stone paths meet. They lead to a glowing lotus, a small white museum, and a large brown diary.',
};

export const LINES = [
  { text: 'Welcome to the White Lotus World.' },
  { text: 'Three paths begin here. Let me show you where they go.' },
  { place: 'pond', text: 'This one leads to the pond, where a white lotus opens under the moon.' },
  { place: 'museum', text: 'Straight ahead is the museum, with portraits, sketches, statues and holograms.' },
  { place: 'diary', text: 'And this one ends at her diary. Some people are read slowly.' },
];

export const PATHS = [
  { place: 'pond', name: 'The White Lotus Pond', about: 'A flower under the moon' },
  { place: 'museum', name: 'The Museum', about: 'Portraits, statues, holograms' },
  { place: 'diary', name: 'Her Diary', about: 'Pages that turn' },
];
