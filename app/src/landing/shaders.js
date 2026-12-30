export const skyVertex = `
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`;

/** Night colour for a direction. Shared by the sky and by the water's mirror. */
const night = `
float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9, 78.2, 37.7))) * 43758.5); }
vec3 night(vec3 d, float disc) {
  float y = max(d.y, 0.);
  vec3 c = mix(vec3(.30, .27, .42), vec3(.045, .06, .15), smoothstep(0., .42, y));
  c += vec3(.34, .17, .10) * exp(-y * 9.);
  // Thin clouds and the moon behind them
  float a = atan(d.x, -d.z);
  float cloud = sin(a * 3. + y * 9.) * sin(a * 7. - y * 21. + 1.) * .5 + sin(a * 13. + y * 33.) * .2;
  c += vec3(.10, .10, .16) * smoothstep(.1, .8, cloud) * smoothstep(.5, .12, y);
  vec3 moon = normalize(vec3(-.42, .40, -1.));
  float m = max(dot(normalize(d), moon), 0.);
  c += vec3(.55, .60, .78) * (pow(m, 22.) * .22 + pow(m, 260.) * .4 * disc);
  c = mix(c, vec3(1., .97, .88), disc * smoothstep(.9988, .9991, m));
  float far = .075 + .03 * sin(a * 3. + 1.) + .016 * sin(a * 8.) + .005 * sin(a * 31.);
  float near = .034 + .014 * sin(a * 5. + 3.) + .008 * sin(a * 13. + 1.) + .005 * abs(sin(a * 90.));
  c = mix(vec3(.155, .15, .25), c, smoothstep(far - .004, far + .006, y));
  c = mix(vec3(.07, .085, .14), c, smoothstep(near - .003, near + .004, y));
  return c;
}`;

export const skyFragment = `
varying vec3 vDir;
uniform float time;
${night}
void main() {
  vec3 d = normalize(vDir), c = night(d, 1.);
  vec3 cell = floor(d * 130.);
  float s = hash(cell);
  if (s > .9945) c += vec3(1., .95, .85) * smoothstep(.4, 0., length(fract(d * 130.) - .5)) * (.55 + .45 * sin(time * 1.5 + s * 9000.)) * smoothstep(.12, .22, d.y);
  gl_FragColor = vec4(c, 1.);
}`;

export const waterVertex = `
varying vec3 vPos;
void main() {
  vPos = (modelMatrix * vec4(position, 1.)).xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.);
}`;

export const waterFragment = `
uniform float time;
varying vec3 vPos;
${night}
void main() {
  vec3 V = cameraPosition - vPos;
  float far = length(V);
  V /= far;
  vec2 g = vec2(0.), x = vPos.xz;
  float f = 1.4, a = .035, an = .6;
  for (int i = 0; i < 6; i++) {
    vec2 d = vec2(cos(an), sin(an));
    g += d * a * cos(dot(x, d) * f + time * (.4 + sqrt(f) * .35) + float(i) * 1.7) / (1. + far * f * .015);
    f *= 1.7; a *= .84; an += 2.2;
  }
  vec3 N = normalize(vec3(-g.x, 1., -g.y));
  vec3 Q = reflect(-V, N);
  Q.y = abs(Q.y);
  float fresnel = .25 + .75 * pow(1. - max(dot(N, V), 0.), 2.5);
  vec3 c = mix(vec3(.035, .075, .13), night(Q, 0.), fresnel);
  // Candlelight from the castle and round the stone
  c += vec3(1., .62, .25) * .5 * exp(-pow(vPos.x * .28 + g.x * 9., 2.)) * smoothstep(-13., -7., vPos.z) * smoothstep(3., -5., vPos.z) * (.55 + 2.2 * g.y);
  c += vec3(1., .66, .3) * .2 * exp(-dot(vPos.xz, vPos.xz) * .06);
  // Rings that travel out from the round stone
  float r = length(vPos.xz);
  c += .05 * smoothstep(.96, 1., sin(r * 5. - time * 1.4)) * exp(-r * .22);
  c = mix(c, night(vec3(-V.x, .002, -V.z), 0.), smoothstep(16., 46., far));
  gl_FragColor = vec4(c, 1.);
}`;

export const petalVertex = `
attribute float seed;
uniform float time, viewHeight;
varying float vTurn, vFade;
void main() {
  vec3 p = position;
  float fall = mod(position.y - time * (.22 + .12 * fract(seed * 7.)), 7.);
  p.y = fall;
  p.x += sin(time * .5 + seed * 20.) * .7;
  p.z += cos(time * .4 + seed * 13.) * .5;
  vec4 m = viewMatrix * vec4(p, 1.);
  vTurn = seed * 6.28 + time * (.5 + seed);
  vFade = smoothstep(0., .6, fall) * smoothstep(7., 5.8, fall);
  gl_PointSize = viewHeight * (.085 + .05 * fract(seed * 3.)) / -m.z;
  gl_Position = projectionMatrix * m;
}`;

export const petalFragment = `
varying float vTurn, vFade;
void main() {
  vec2 q = gl_PointCoord - .5;
  float c = cos(vTurn), s = sin(vTurn);
  q = mat2(c, -s, s, c) * q;
  q.x /= .35 + .3 * abs(sin(vTurn * .7));
  float t = q.y + .5;
  float w = 1.32 * pow(max(t, 0.), .8) * pow(max(1. - t, 0.), .62) * .5;
  float shape = smoothstep(0., .05, w - abs(q.x));
  if (shape < .01) discard;
  gl_FragColor = vec4(mix(vec3(1., .93, .78), vec3(.95, .72, .70), t * t), shape * vFade * .8);
}`;
