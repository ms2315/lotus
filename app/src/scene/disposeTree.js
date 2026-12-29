/** Frees the GPU memory of everything below a node. */
export function disposeTree(root) {
  root.traverse((node) => {
    node.geometry?.dispose();
    for (const material of [node.material].flat()) {
      if (!material) continue;
      material.map?.dispose();
      material.alphaMap?.dispose();
      material.bumpMap?.dispose();
      material.dispose();
    }
    if (node.isInstancedMesh) node.dispose();
  });
}
