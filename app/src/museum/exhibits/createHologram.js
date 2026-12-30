import {
  Color,
  CylinderGeometry,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  ShaderMaterial,
  TorusGeometry,
} from 'three';
import { createReliefGeometry } from './createReliefGeometry.js';
import { createSparks, findWandTip } from './createSparks.js';
import { HOLDS_WAND } from './createStatue.js';
import { loadPicture } from './gallery.js';
import { createTurning } from './turnToVisitor.js';
import { WIND } from '../wind.js';

const vertexShader = `
${WIND}
attribute float loose;
varying vec2 vUv;
varying vec3 vPos, vNormal2;
uniform float time;
void main() {
  vUv = uv;
  vec3 p = blow(position, loose * 1.3, time);
  // A rare sideways tear, like a weak signal
  float tear = step(.985, sin(time * .7 + floor(p.y * 9.) * 1.7)) * .02;
  p.x += tear * sin(time * 60.);
  vNormal2 = normalize(normalMatrix * normal);
  vec4 view = modelViewMatrix * vec4(p, 1.);
  vPos = vec3(position.xy, view.z);
  gl_Position = projectionMatrix * view;
}`;

const fragmentShader = `
uniform sampler2D photo, relief;
uniform vec3 tint;
uniform float time, height;
varying vec2 vUv;
varying vec3 vPos, vNormal2;
void main() {
  float cut = texture2D(relief, vUv).g;
  if (cut < .5) discard;
  vec3 real = texture2D(photo, vUv).rgb;
  float light = dot(real, vec3(.3, .59, .11));
  light = smoothstep(.02, .85, pow(light, .75));
  float lines = .78 + .22 * sin(vPos.y * 210. - time * 3.);
  float sweep = exp(-pow((fract(time * .13) * 1.4 - .2 - vPos.y / height) * 16., 2.));
  float rim = pow(1. - abs(normalize(vNormal2).z), 2.);
  // Dark parts take the tint and bright parts turn white, so it reads against pale walls
  vec3 color = mix(tint * .62, vec3(1.), light * .9) + tint * (rim * .35 + sweep * .5);
  // The house colours of the robe and scarf shimmer through
  color = mix(color, real * 1.5 + tint * .22 + rim * tint * .5 + sweep * .3, texture2D(relief, vUv).b * .72);
  gl_FragColor = vec4(color, (.7 + .2 * light + .2 * rim) * lines * smoothstep(0., .18, vPos.y));
}`;

const beamShader = `
uniform vec3 tint;
varying vec2 vUv;
void main() {
  gl_FragColor = vec4(tint, .2 * pow(1. - vUv.y, 1.6));
}`;

/** A figure made of light over a projector. It turns to the visitor, so the face is seen from the front. */
export async function createHologram({ picture, tint }, { time, viewHeight, reducedMotion }) {
  const [photo, relief] = await Promise.all([loadPicture(picture, 'photo'), loadPicture(picture, 'relief')]);
  const maxHeight = 1.95;
  const color = new Color(tint);

  const figure = new Mesh(
    createReliefGeometry(relief.image, { maxHeight, maxWidth: 1.5 }),
    new ShaderMaterial({
      uniforms: {
        photo: { value: photo },
        relief: { value: relief },
        tint: { value: color },
        height: { value: maxHeight },
        time,
      },
      vertexShader,
      fragmentShader,
      transparent: true,
      side: DoubleSide,
    }),
  );
  figure.position.y = 0.55;

  const beam = new Mesh(
    new CylinderGeometry(0.95, 0.42, 2.3, 48, 1, true),
    new ShaderMaterial({
      uniforms: { tint: { value: color } },
      vertexShader:
        'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: beamShader,
      transparent: true,
      depthWrite: false,
      side: DoubleSide,
    }),
  );
  beam.position.y = 1.55;
  beam.renderOrder = 2;

  const base = new Mesh(new CylinderGeometry(0.62, 0.72, 0.38, 48), new MeshStandardMaterial({ color: 0x5d5058, roughness: 0.5 }));
  base.position.y = 0.19;
  base.castShadow = base.receiveShadow = true;

  const ring = new Mesh(new TorusGeometry(0.5, 0.025, 10, 64).rotateX(Math.PI / 2), new MeshBasicMaterial({ color }));
  ring.position.y = 0.39;

  const group = new Group();
  group.add(base, ring, figure, beam);
  if (picture === HOLDS_WAND) {
    const sparks = createSparks(tint, { time, viewHeight });
    sparks.position.set(...findWandTip(figure.geometry));
    figure.add(sparks);
  }
  const turn = createTurning(group, figure, { sway: 0.14, phase: picture });

  return {
    group,
    update(now, camera) {
      if (reducedMotion) return;
      turn(now, camera);
      figure.position.y = 0.55 + Math.sin(now * 1.1 + picture) * 0.025;
    },
    dispose() {
      photo.dispose();
      relief.dispose();
    },
  };
}
