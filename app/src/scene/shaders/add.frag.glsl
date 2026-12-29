uniform sampler2D source;
uniform float strength;
varying vec2 vUv;

void main() {
  gl_FragColor = vec4(texture2D(source, vUv).rgb * strength, 1.);
}
