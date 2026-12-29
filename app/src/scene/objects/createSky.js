import { BackSide, Mesh, ShaderMaterial, SphereGeometry } from 'three';
import { MOON_DIRECTION } from '../environment.js';
import fragmentShader from '../shaders/dome.frag.glsl?raw';
import vertexShader from '../shaders/dome.vert.glsl?raw';
import skyShader from '../shaders/sky.glsl?raw';

export function createSky(time) {
  return new Mesh(
    new SphereGeometry(40, 48, 24),
    new ShaderMaterial({
      side: BackSide,
      depthWrite: false,
      uniforms: { moonDir: { value: MOON_DIRECTION }, time },
      vertexShader,
      fragmentShader: skyShader + fragmentShader,
    }),
  );
}
