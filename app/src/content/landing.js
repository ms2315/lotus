// The first page. The guide speaks the lines in order; a line with `place` introduces that path,
// and `close` brings the camera near him.

export const LANDING = {
  title: 'White Lotus World',
  question: 'Where do you want to go?',
  canvasLabel:
    'A moonlit lake under floating candles. A bearded wizard stands where three stone paths meet. They lead to a glowing lotus, a castle with lit windows, and a floating map. Owls and broomsticks fly past.',
};

export const LINES = [
  { text: 'Welcome to the White Lotus World.' },
  { close: true, text: 'I am ms23, the creator. I made this place with a wand, and a little stubbornness.' },
  { text: 'Three paths begin here. Mind the owls, they are working.' },
  { place: 'pond', text: 'This one leads to the pond, where a white lotus opens under the moon.' },
  { place: 'museum', text: 'Straight ahead is the castle. Her museum is inside, if the staircases behave.' },
  { place: 'diary', text: 'And this one ends at her diary. It looks like an old map. It is not.' },
];

export const PATHS = [
  { place: 'pond', name: 'The White Lotus Pond', about: 'A flower under the moon' },
  { place: 'museum', name: 'The Hogwarts Museum', about: 'Inside the castle' },
  { place: 'diary', name: 'Her Diary', about: 'A map with a secret' },
];
