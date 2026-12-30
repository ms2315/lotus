// Cloth that moves. Runs in the vertex shader, so a still geometry is enough.

/** `loose` is 0 where the cloth is held and 1 where it hangs free. */
export const WIND = `
vec3 blow(vec3 p, float loose, float t) {
  float gust = .65 + .35 * sin(t * .43 + p.x);
  p.x += loose * gust * .035 * sin(t * 1.5 + p.y * 3.2);
  p.z += loose * gust * .055 * sin(t * 2.1 - p.y * 5. + p.x * 7.);
  return p;
}`;

/** Lets the wind into a built-in material. `loose` is GLSL that reads `position` or an attribute. */
export function blowInWind(material, time, { declare = '', loose }) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.windTime = time;
    shader.vertexShader = `uniform float windTime;\n${declare}\n${WIND}\n${shader.vertexShader}`.replace(
      '#include <begin_vertex>',
      `vec3 transformed = blow(position, ${loose}, windTime);`,
    );
  };
  material.customProgramCacheKey = () => `wind ${loose}`;
  return material;
}
