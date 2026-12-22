import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
// Distant animated actors keep their silhouette with a single draw call.
// Bake mesh transforms relative to the actor, leaving the root free to move.
const distant = new T.MeshStandardMaterial({
  vertexColors: true,
  roughness: 0.6,
});
export function proxy(root) {
  const parts = [];
  root.updateMatrixWorld(true);
  const inverse = root.matrixWorld.clone().invert();
  root.traverse((m) => {
    if (!m.isMesh) return;
    const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    g.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse, m.matrixWorld));
    g.deleteAttribute("uv");
    const colors = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3)
      m.material.color.toArray(colors, i);
    g.setAttribute("color", new T.BufferAttribute(colors, 3));
    parts.push(g);
  });
  const far = new T.Mesh(mergeGeometries(parts), distant);
  far.castShadow = true;
  far.receiveShadow = true;
  far.visible = false;
  parts.forEach((g) => g.dispose());
  const near = root.children.slice();
  root.add(far);
  return (focus, limit = 54) => {
    const d = focus.distanceToSquared(root.position);
    const close = d < limit ** 2;
    for (const c of near) c.visible = close;
    far.visible = !close && d < 225 ** 2;
  };
}
