import { DirectionalLight, HemisphereLight, PointLight, Vector3 } from 'three';

export const MOON_DIRECTION = new Vector3(-0.13, 0.135, -0.98).normalize();

export function createLights() {
  const night = new HemisphereLight(0xa8d8ea, 0x0d2a22, 0.5);

  const moon = new DirectionalLight(0xd6ecff, 0.62);
  moon.position.copy(MOON_DIRECTION).setY(0.75);

  // The flower's own light, which grows as it opens
  const lamp = new PointLight(0xcdf3ff, 0.3, 3.4, 1.6);
  lamp.position.set(0, 0.75, 0);

  return { lights: [night, moon, lamp], lamp };
}
