varying float vGlow;

void main() {
  float d = length(gl_PointCoord - .5) * 2.;
  gl_FragColor = vec4(vec3(1., .86, .5), (exp(-d * d * 26.) + exp(-d * d * 5.) * .22 * (1. - d)) * vGlow * step(d, 1.));
}
