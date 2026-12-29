attribute float seed;
uniform float time, viewHeight, lit;
varying float vGlow;

void main() {
  vec3 p = position + vec3(sin(time * .31 + seed), sin(time * .43 + seed * 1.7) * .5, cos(time * .27 + seed * 1.3)) * .28;
  vec4 m = viewMatrix * vec4(p, 1.);
  vGlow = (.25 + .75 * pow(.5 + .5 * sin(time * 1.1 + seed * 3.), 2.)) * lit;
  gl_PointSize = viewHeight * .035 / -m.z;
  gl_Position = projectionMatrix * m;
}
