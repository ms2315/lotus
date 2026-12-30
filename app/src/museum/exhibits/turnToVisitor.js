import { Vector3 } from 'three';
import { clamp } from '../../lib/math.js';

const NEAR = 9;

/** Slowly turns `figure`, inside `group`, towards whoever is looking, like the statues in the stories. */
export function createTurning(group, figure, { reach = 0.8, sway = 0.05, phase = 0 } = {}) {
  const visitor = new Vector3();
  let turn = 0;
  let last = 0;
  return (now, camera) => {
    const dt = clamp(now - last, 0, 0.05);
    last = now;
    group.worldToLocal(visitor.copy(camera.position));
    const near = visitor.z > 0 && Math.hypot(visitor.x, visitor.z) < NEAR;
    const wanted = near ? clamp(Math.atan2(visitor.x, visitor.z), -reach, reach) : 0;
    turn += (wanted - turn) * (1 - Math.exp(-dt * 1.4));
    figure.rotation.y = turn + sway * Math.sin(now * 0.6 + phase);
  };
}
