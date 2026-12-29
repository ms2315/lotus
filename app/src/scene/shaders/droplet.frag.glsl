void main() {
  vec2 q = gl_PointCoord - .5;
  float d = length(q) * 2.;
  if (d > 1.) discard;
  float shine = smoothstep(.45, 0., length(q - vec2(-.14, -.16)) * 2.);
  gl_FragColor = vec4(mix(vec3(.35, .62, .7), vec3(1.), shine), (.35 + .65 * shine) * smoothstep(1., .75, d));
}
