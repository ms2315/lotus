// The question at the door of the museum and of the diary.
// `answer` is tested against the guess in lower case, without a trailing "out of 10" or "/10".
// After CHANCES wrong guesses the hint appears, and guessing can go on.

export const CHANCES = 10;

export const RIDDLES = {
  museum: {
    title: 'A riddle for the museum',
    question: 'Out of 10, what number do you choose?',
    answer: /^(9\s*(and|&|\+|-)?\s*3\s*\/\s*4|9[.,]750*|39\s*\/\s*4|nine and (three|3) quarters?)$/,
    hint: 'Hint: a train to a school of magic leaves from here, somewhere between 9 and 10.',
  },
  diary: {
    title: 'A riddle for the diary',
    question: 'How much do I care for you, out of 10?',
    answer: /^(100\s*%?|(a |one )?hundred)$/,
    hint: 'Hint: you are 100% wrong.',
  },
};

export const RIDDLE_TEXT = {
  label: 'Your answer',
  submit: 'Answer',
  leave: 'Back to the paths',
  start: `You have ${CHANCES} chances to guess.`,
  wrong: (left) => `Not that one. ${left} ${left === 1 ? 'chance' : 'chances'} left.`,
};
