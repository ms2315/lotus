uniform sampler2D map;
uniform vec3 moonDir;
uniform vec4 hit; // uv of the last touch, its time, its strength
uniform float time, phase, warm;
varying vec2 vUv;
varying vec3 vNormal, vPos;

void main() {
  vec4 t = texture2D(map, vUv);
  vec3 N = normalize(vNormal), E = normalize(cameraPosition - vPos);
  float moon = max(dot(N, normalize(moonDir + vec3(0, .6, 0))), 0.);
  float rim = pow(1. - abs(dot(N, E)), 2.5);
  float heart = exp(-dot(vPos, vPos) * 1.1);
  float light = .92 + .4 * moon + .35 * rim + .05 * sin(time * 1.1 + phase) + warm * .3;
  // A ring of light runs out from the touched spot
  float age = time - hit.z, d = distance(vUv * vec2(1., 2.), hit.xy * vec2(1., 2.));
  light += hit.w * (exp(-pow((d - age * .9) * 5., 2.)) * 1.1 + exp(-d * d * 9.) * .8) * exp(-age * 1.3);
  vec3 c = t.rgb * light * mix(vec3(.86, .96, 1.), vec3(1., .93, .74), heart * .75);
  gl_FragColor = vec4(c, t.a);
}
