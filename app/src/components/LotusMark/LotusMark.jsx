/** A small lotus in the colour of its surroundings. */
export function LotusMark() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      {[-78, 78, -50, 50, -25, 25, 0].map((angle) => (
        <path key={angle} d="M50 82C28 60 38 34 50 18 62 34 72 60 50 82Z" transform={`rotate(${angle} 50 82)`} stroke="#0003" strokeWidth="2" />
      ))}
    </svg>
  );
}
