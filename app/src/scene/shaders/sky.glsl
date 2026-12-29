// Night sky for a direction d: gradient, moon with halo, far hills.
// Shared by the sky dome and by the reflections in the water.
uniform vec3 moonDir;
uniform float time;

vec3 sky(vec3 d) {
  float y = max(d.y, 0.);
  vec3 c = mix(vec3(.12, .27, .33), vec3(.012, .04, .08), smoothstep(0., .5, y));
  float m = max(dot(d, moonDir), 0.);
  c += vec3(.62, .78, .86) * (pow(m, 14.) * .16 + pow(m, 220.) * .35);
  c = mix(c, vec3(.97, .98, .93), smoothstep(.99935, .9995, m));
  float a = atan(d.x, d.z);
  float hills = .05 + .018 * sin(a * 3. + .6) + .011 * sin(a * 8. + 2.) + .006 * sin(a * 21.) + .004 * sin(a * 47. + 1.);
  vec3 far = mix(vec3(.10, .22, .27), vec3(.022, .06, .075), smoothstep(0., .05, y));
  return mix(far, c, smoothstep(hills - .003, hills + .004, y));
}
