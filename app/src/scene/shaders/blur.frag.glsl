uniform sampler2D source;
uniform vec2 direction;
uniform float threshold;
varying vec2 vUv;

void main() {
  vec3 c = vec3(0.);
  float sum = 0.;
  for (int i = -8; i <= 8; i++) {
    float f = float(i), w = exp(-f * f * .035);
    c += max(texture2D(source, vUv + direction * f).rgb - threshold, 0.) * w;
    sum += w;
  }
  gl_FragColor = vec4(c / sum / (1. - threshold), 1.);
}
