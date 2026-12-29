/**
 * Colours in the code are written as they should look on screen. The renderer works in linear
 * light, so each material below a node is converted once.
 */
export function toLinearColors(root) {
  root.traverse(({ material }) => {
    if (!material?.color || material.userData.linear) return;
    material.color.convertSRGBToLinear();
    material.emissive?.convertSRGBToLinear();
    material.userData.linear = true;
  });
  return root;
}
