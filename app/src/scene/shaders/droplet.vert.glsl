uniform float viewHeight;

void main() {
  vec4 m = viewMatrix * vec4(position, 1.);
  gl_PointSize = viewHeight * .03 / -m.z;
  gl_Position = projectionMatrix * m;
}
