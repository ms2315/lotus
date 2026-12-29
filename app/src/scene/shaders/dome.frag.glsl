varying vec3 vDir;

float random(vec3 p) {
  return fract(sin(dot(p, vec3(12.9, 78.2, 37.7))) * 43758.5);
}

void main() {
  vec3 n = normalize(vDir), c = sky(n);
  // Twinkling stars, one per lucky cell of a grid
  vec3 cell = floor(n * 150.), f = fract(n * 150.) - .5;
  float s = random(cell);
  if (n.y > .09 && s > .9965)
    c += vec3(.8, .92, 1.) * smoothstep(.34, 0., length(f)) * (.55 + .45 * sin(time * 1.6 + s * 9000.)) * smoothstep(.09, .2, n.y);
  gl_FragColor = vec4(c, 1.);
}
