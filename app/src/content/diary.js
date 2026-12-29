// The diary. Every chapter is one right-hand page; `aside` is the short line opposite it.
// Longer text scrolls inside its page. An empty line between paragraphs is a new array entry.

export const DIARY = {
  title: 'Her Diary',
  owner: 'Ankita ji',
  indexTitle: 'Index',
  indexAside: 'Some people are read slowly.',
};

export const CHAPTERS = [
  {
    id: 'introduction',
    title: 'Introduction',
    aside: 'Every story needs someone who notices.',
    paragraphs: [
      'This is where her story opens.',
      'This is demo text. The real introduction will be written here.',
      'A diary keeps small things safe: a sentence, an evening, the way somebody laughs.',
    ],
  },
  {
    id: 'about',
    title: 'About',
    aside: 'Trust is the key.',
    paragraphs: [
      'Who she is, in more than a few words.',
      'This is demo text. The pages about her will be written here.',
      'Workaholic. Hard to convince. Worth every bit of the patience.',
    ],
  },
  {
    id: 'conclusion',
    title: 'Conclusion',
    aside: 'The last page is only the last page so far.',
    paragraphs: [
      'Where this part of the story rests.',
      'This is demo text. The closing words will be written here.',
      'There is always room for another page.',
    ],
  },
];
