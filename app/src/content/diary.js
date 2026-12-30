// The diary, drawn as a magical map. Each entry in `pages` is one spread: a photo on the left, words on the right.
// A page with a `chapter` name starts that chapter and is listed in the index.
// `picture` is the number of a file in gallery/, `kind` is 'art' or 'sketch'.
// `snapshot` is the small print beside the words. On phones only the right side is visible,
// so the photo takes its place there.

export const DIARY = {
  title: 'Her Diary',
  presents: 'ms23 is proud to present',
  subtitle: 'a map of every place she has lit up',
  open: 'I solemnly swear I am up to no good',
  close: 'Mischief managed',
  walker: 'ms23', // the name beside the footprints
  indexTitle: 'Index',
  indexPhoto: { picture: 1, kind: 'art', caption: 'Some people are found slowly.' },
};

export const PAGES = [
  {
    id: 'introduction',
    chapter: 'Introduction',
    title: 'Introduction',
    photo: { picture: 2, kind: 'art', caption: 'The day needed no other light.' },
    snapshot: { picture: 5, kind: 'sketch' },
    paragraphs: [
      'Some people walk into a room. She walks into a day, and it stops being ordinary.',
      'This diary is not here to describe her. Words have tried, and came back shy. It only keeps a few moments safe, like a flower pressed between pages.',
      'Turn them gently.',
    ],
  },
  {
    id: 'about',
    chapter: 'About',
    title: 'About her',
    photo: { picture: 8, kind: 'art', caption: 'Even the staircases stopped to watch.' },
    snapshot: { picture: 2, kind: 'sketch' },
    paragraphs: [
      'She works as if the world were waiting for her, and never notices that a small part of it truly is.',
      'She does not trust easily, and that is all right. The best rooms in a castle are the ones that do not appear for everyone. Trust is the key, and a key is worth waiting for.',
    ],
  },
  {
    id: 'smile',
    title: 'Her smile',
    photo: { picture: 7, kind: 'art', caption: 'Half a smile. No spell required.' },
    snapshot: { picture: 7, kind: 'sketch' },
    paragraphs: [
      'It begins in her eyes, just behind the glasses, a second before anyone else knows.',
      'Then it arrives, and whatever was heavy a moment ago forgets how to be.',
      'If kindness ever needed a face, it would borrow this one and hope she did not mind.',
    ],
  },
  {
    id: 'lotus',
    title: 'Like a lotus',
    photo: { picture: 5, kind: 'art', caption: 'Brighter than a hall of candles.' },
    snapshot: { picture: 6, kind: 'sketch' },
    paragraphs: [
      'A lotus does not argue with the water it grows in. It simply rises, a little every day, and one morning it is the most beautiful thing on the pond.',
      'She is like that. Soft to look at, strong underneath, and quite unaware that everyone has stopped to stare.',
    ],
  },
  {
    id: 'conclusion',
    chapter: 'Conclusion',
    title: 'Conclusion',
    photo: { picture: 6, kind: 'art', caption: 'After all this time? Always.' },
    snapshot: { picture: 3, kind: 'sketch' },
    paragraphs: [
      'Every diary has a last page, but not every story does.',
      'If you are reading this, know that somebody looked at an ordinary day, saw you in it, and thought it was worth keeping forever.',
      'The pond is still. The lotus is open. The rest of the map is yours to draw.',
    ],
  },
];
