import { NodeIO, PropertyType } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptSimplifier as S } from 'meshoptimizer';
export const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
await S.ready;
const tris = (p) => p.getIndices().getCount() / 3;
/** Returns a new primitive decimated towards `target` triangles, carrying all attributes (including skinning). */
export function simplifyPrim(doc, prim, target, maxError = 1, uvWeight = 0.6) {
  const pos = prim.getAttribute('POSITION'); const n = pos.getCount();
  const idx = new Uint32Array(prim.getIndices().getArray()); const P = new Float32Array(pos.getArray());
  let out = idx;
  if (idx.length / 3 > target) {
    const N = prim.getAttribute('NORMAL'), U = prim.getAttribute('TEXCOORD_0') ?? prim.getAttribute('COLOR_0'); const attr = new Float32Array(n * 5); const e = [];
    for (let i = 0; i < n; i++) { N?.getElement(i, e); if (N) attr.set(e.slice(0, 3), i * 5); U?.getElement(i, e); if (U) attr.set(e.slice(0, 2), i * 5 + 3); }
    out = S.simplifyWithAttributes(idx, P, 3, attr, 5, [0.3, 0.3, 0.3, uvWeight, uvWeight], null, target * 3, maxError, [])[0];
    if (out.length > target * 3 * 1.6) out = S.simplifySloppy(idx, P, 3, null, target * 3, maxError)[0];
  }
  const [remap, count] = S.compactMesh(out); // rewrites `out` in place
  const q = doc.createPrimitive().setMaterial(prim.getMaterial()); const buf = doc.getRoot().listBuffers()[0] ?? doc.createBuffer();
  q.setIndices(doc.createAccessor().setType('SCALAR').setArray(count < 65535 ? new Uint16Array(out) : new Uint32Array(out)).setBuffer(buf));
  for (const s of prim.listSemantics()) {
    if (s === 'TANGENT' || (s.startsWith('COLOR') && prim.getAttribute('TEXCOORD_0'))) continue;
    const a = prim.getAttribute(s), k = a.getElementSize(), src = a.getArray(), dst = new src.constructor(count * k);
    for (let i = 0; i < n; i++) if (remap[i] !== 0xffffffff) for (let c = 0; c < k; c++) dst[remap[i] * k + c] = src[i * k + c];
    q.setAttribute(s, doc.createAccessor().setType(a.getType()).setNormalized(a.getNormalized()).setArray(dst).setBuffer(buf));
  }
  return q;
}
export { tris, PropertyType };
