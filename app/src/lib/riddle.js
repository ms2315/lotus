/** Whether a typed guess answers the riddle. */
export function isAnswer(riddle, typed) {
  const guess = typed
    .normalize('NFKC') // ¾ becomes 3⁄4
    .replace(/\u2044/g, '/')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
  return riddle.answer.test(guess) || riddle.answer.test(guess.replace(/\s*(\/|out of)\s*10$/, ''));
}
