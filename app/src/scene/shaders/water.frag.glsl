uniform sampler2D reflection;
uniform vec2 resolution;
uniform vec4 ripples[RIPPLE_COUNT]; // x, z, start time, strength
uniform float lit;
varying vec3 vPos;

void main() {
  vec2 g = vec2(0.), x = vPos.xz;
  vec3 V = cameraPosition - vPos;
  float far = length(V);
  V /= far;

  // Slope of the wind waves
  float f = 2.6, a = .026, an = .4;
  for (int i = 0; i < 7; i++) {
    vec2 d = vec2(cos(an), sin(an));
    x += g * .16;
    g += d * a * cos(dot(x, d) * f + time * (.5 + sqrt(f) * .42) + float(i) * 1.9) / (1. + far * f * .02);
    f *= 1.63;
    a *= .86;
    an += 2.1;
  }

  // Slope of the touch ripples
  for (int i = 0; i < RIPPLE_COUNT; i++) {
    vec2 d = vPos.xz - ripples[i].xy;
    float r = length(d) + 1e-4, t = time - ripples[i].z;
    if (t < 5.) {
      float k = (r - t * .6) * 4.2;
      g += d / r * ripples[i].w * exp(-k * k - t * .75) * cos(r * 34. - t * 19.);
    }
  }

  vec3 N = normalize(vec3(-g.x, 1., -g.y)), Q = reflect(-V, N);
  Q.y = abs(Q.y);
  vec3 Z = normalize(vec3(Q.x, Q.y + .1, Q.z));
  float fresnel = .06 + .94 * pow(1. - max(dot(N, V), 0.), 4.);

  vec4 m = texture2D(reflection, gl_FragCoord.xy / resolution + N.xz * vec2(.32, .42) / (1. + far * .12));
  vec3 s = sky(Z) * .9, c = vec3(.006, .045, .06) + vec3(.0, .03, .03) * max(dot(N, V), 0.);
  c = mix(c, s, fresnel);
  c = mix(c, m.rgb / max(m.a, .001), m.a * (.42 + .4 * fresnel));

  // Light of the flower in the water, moon glitter, wave crests
  float rr = length(vPos.xz);
  c += vec3(.16, .42, .48) * lit * exp(-rr * rr * .55) * (.28 + g.x * 1.6 + g.y * 1.6);
  c += vec3(.9, .97, 1.) * pow(max(dot(normalize(Q), moonDir), 0.), 700.) * .75;
  c += vec3(.35, .5, .55) * clamp((g.x + g.y) * .5, 0., 1.) * .25;

  // Melt into the horizon
  c = mix(c, sky(normalize(vec3(-V.x, .004, -V.z))), smoothstep(9., 34., far));
  gl_FragColor = vec4(c, 1.);
}
