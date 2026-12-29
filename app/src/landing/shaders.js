export const skyVertex = `
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`;

/** Dawn colour for a direction. Shared by the sky and by the water's mirror. */
const dawn = `
vec3 dawn(vec3 d) {
  float y = max(d.y, 0.);
  vec3 c = mix(vec3(.985, .935, .885), vec3(.80, .885, .925), smoothstep(0., .45, y));
  vec3 sun = normalize(vec3(.12, .17, -1.));
  float s = max(dot(normalize(d), sun), 0.);
  c += vec3(1., .9, .72) * (pow(s, 26.) * .16 + smoothstep(.9975, .9985, s) * .3);
  float a = atan(d.x, -d.z);
  float far = .062 + .02 * sin(a * 4. + 1.) + .011 * sin(a * 9.);
  float near = .034 + .014 * sin(a * 5. + 3.) + .008 * sin(a * 13. + 1.);
  c = mix(vec3(.845, .875, .885), c, smoothstep(far - .004, far + .006, y));
  c = mix(vec3(.775, .825, .83), c, smoothstep(near - .003, near + .004, y));
  return c;
}`;

export const skyFragment = `
varying vec3 vDir;
${dawn}
void main() {
  gl_FragColor = vec4(dawn(normalize(vDir)), 1.);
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
${dawn}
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
  vec3 c = mix(vec3(.62, .77, .78), dawn(Q), fresnel);
  // Rings that travel out from the round stone
  float r = length(vPos.xz);
  c += .05 * smoothstep(.96, 1., sin(r * 5. - time * 1.4)) * exp(-r * .22);
  c = mix(c, dawn(vec3(-V.x, .002, -V.z)), smoothstep(16., 46., far));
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
  gl_FragColor = vec4(mix(vec3(1., .985, .96), vec3(.97, .80, .81), t * t), shape * vFade * .95);
}`;
