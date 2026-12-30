// Night sky for a direction d: gradient, moon with halo, far hills.
// Shared by the sky dome and by the reflections in the water.
uniform vec3 moonDir;
uniform float time;

// One tower of the castle: middle, half width, height, height of the roof
float tower(vec2 p, float x, float w, float h, float roof) {
  float across = abs(p.x - x);
  float body = smoothstep(w + .0015, w, across) * step(p.y, h);
  float top = smoothstep(.0015, 0., across - w * 1.3 * (1. - (p.y - h) / roof)) * step(h, p.y);
  return max(body, top);
}

float castle(vec2 p) {
  float c = tower(p, .30, .012, .175, .055);
  c = max(c, tower(p, .272, .017, .135, .045));
  c = max(c, tower(p, .335, .015, .14, .045));
  c = max(c, tower(p, .215, .011, .115, .035));
  c = max(c, tower(p, .385, .013, .118, .04));
  c = max(c, tower(p, .165, .009, .085, .03));
  c = max(c, tower(p, .43, .009, .088, .03));
  c = max(c, tower(p, .30, .05, .095, .038));
  return max(c, step(abs(p.x - .298), .13) * step(p.y, .07));
}

vec3 sky(vec3 d) {
  float y = max(d.y, 0.);
  vec3 c = mix(vec3(.12, .27, .33), vec3(.012, .04, .08), smoothstep(0., .5, y));
  float m = max(dot(d, moonDir), 0.);
  c += vec3(.62, .78, .86) * (pow(m, 14.) * .16 + pow(m, 220.) * .35);
  c = mix(c, vec3(.97, .98, .93), smoothstep(.99935, .9995, m));
  float a = atan(d.x, d.z);
  float hills = .05 + .018 * sin(a * 3. + .6) + .011 * sin(a * 8. + 2.) + .006 * sin(a * 21.) + .004 * sin(a * 47. + 1.);
  vec3 far = mix(vec3(.10, .22, .27), vec3(.022, .06, .075), smoothstep(0., .05, y));
  vec3 seen = mix(far, c, smoothstep(hills - .003, hills + .004, y));
  // The castle stands on the hills, with a light in many of its windows
  vec2 p = vec2((atan(d.x, -d.z) - .1) * 2. + .3, (y - .026) * 2.);
  float inside = castle(p) * step(d.z, 0.) * step(.028, y);
  vec2 grid = p * vec2(125., 80.), at = fract(grid) - .5;
  float lit = step(.52, fract(sin(dot(floor(grid), vec2(12.9, 78.2))) * 43758.5)) * step(.05, p.y) * step(abs(at.x), .17) * step(abs(at.y), .27);
  return mix(seen, mix(vec3(.028, .05, .075), vec3(1., .72, .32), lit * castle(p + vec2(.004, .006)) * castle(p + vec2(-.004, .006))), inside);
}
