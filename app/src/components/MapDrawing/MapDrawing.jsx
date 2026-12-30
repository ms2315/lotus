import { memo } from 'react';
import styles from './MapDrawing.module.css';

const WIDTH = 360;
const HEIGHT = 500;
const STEPS = 22;

function createRandom(seed) {
  let state = seed * 7919 + 13;
  return () => (state = (state * 16807) % 2147483647) / 2147483647;
}

/** Double walls, now and then with a flight of stairs or a column. */
function drawRooms(random) {
  const rooms = [];
  const edges = [
    [0, 0, 1, 0.15],
    [0, 0.88, 1, 0.12],
    [0, 0.15, 0.09, 0.73],
    [0.91, 0.15, 0.09, 0.73],
  ];
  for (const [ex, ey, ew, eh] of edges) {
    const across = ew > eh;
    let at = 0;
    while (at < 1) {
      const share = 0.14 + random() * 0.2;
      const x = (ex + (across ? at * ew : 0)) * WIDTH;
      const y = (ey + (across ? 0 : at * eh)) * HEIGHT;
      rooms.push({ x, y, w: (across ? share * ew : ew) * WIDTH, h: (across ? eh : share * eh) * HEIGHT, kind: Math.floor(random() * 4) });
      at += share;
    }
  }
  return rooms;
}

function Room({ x, y, w, h, kind }) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const r = Math.min(w, h) * 0.33;
  return (
    <>
      <rect x={x + 3} y={y + 3} width={w - 6} height={h - 6} />
      <rect x={x + 7} y={y + 7} width={Math.max(1, w - 14)} height={Math.max(1, h - 14)} strokeWidth="0.6" />
      {kind === 0 && Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${cx - r} ${cy - r + (i * r) / 3}h${r * 2}`} />)}
      {kind === 1 && (
        <>
          <circle cx={cx} cy={cy} r={r} />
          <circle cx={cx} cy={cy} r={r * 0.3} />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * Math.PI) / 6;
            return <path key={i} d={`M${cx + Math.cos(a) * r * 0.3} ${cy + Math.sin(a) * r * 0.3}L${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}`} strokeWidth="0.7" />;
          })}
        </>
      )}
      {kind === 2 && <path d={`M${cx - r} ${cy + r}v${-r}q0 ${-r} ${r} ${-r}q${r} 0 ${r} ${r}v${r}`} />}
    </>
  );
}

/** Somebody walks along the edge of the page: one pair of shoes after the other. */
function Footprints({ random, name, delay }) {
  const down = random() < 0.5;
  const side = random() < 0.5 ? 17 : WIDTH - 17;
  const phase = random() * 6;
  const at = (i) => {
    const t = i / STEPS;
    return [side + Math.sin(t * 5 + phase) * 5, (down ? 60 + t * 380 : 440 - t * 380)];
  };
  return (
    <g className={styles.steps}>
      {Array.from({ length: STEPS }, (_, i) => {
        const [x, y] = at(i);
        const [nx, ny] = at(i + 1);
        const turn = (Math.atan2(ny - y, nx - x) * 180) / Math.PI;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${turn})`} style={{ '--at': `${delay + i * 0.42}s` }}>
            <path d={`M-1 ${i % 2 ? 4 : -4}m-3 0a3 1.9 0 1 0 7 0a4 1.9 0 1 0 -7 0M-7 ${i % 2 ? 4 : -4}a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0`} />
          </g>
        );
      })}
      {name && (
        <text x={40} y={HEIGHT - 24} className={styles.name}>
          {name}
        </text>
      )}
    </g>
  );
}

/** The ink on the parchment: a floor plan of the castle round the edge, and footprints. */
export const MapDrawing = memo(function MapDrawing({ seed, name = null, walking = true }) {
  const random = createRandom(seed + 1);
  const rooms = drawRooms(random);
  return (
    <svg className={styles.map} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" aria-hidden="true">
      <g className={styles.lines}>
        {rooms.map((room, i) => (
          <Room key={i} {...room} />
        ))}
      </g>
      {walking && <Footprints random={random} name={name} delay={(seed % 3) * 1.6} />}
    </svg>
  );
});
