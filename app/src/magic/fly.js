/**
 * Moves something that looks along +z round an oval, leaning into the turn.
 * `turns` is in rounds per second; a negative number flies the other way.
 */
export function flyRound(object, now, { x = 0, y, z = 0, radiusX, radiusZ, turns, phase = 0, rise = 0.3, bank = 0.35 }) {
  const angle = now * turns * Math.PI * 2 + phase;
  const way = Math.sign(turns);
  const dx = -Math.sin(angle) * radiusX * way;
  const dz = Math.cos(angle) * radiusZ * way;
  const lift = Math.cos(now * 0.55 + phase) * rise;
  object.position.set(x + Math.cos(angle) * radiusX, y + Math.sin(now * 0.55 + phase) * rise, z + Math.sin(angle) * radiusZ);
  object.rotation.set(-lift * 0.45, Math.atan2(dx, dz), way * bank, 'YXZ');
}
