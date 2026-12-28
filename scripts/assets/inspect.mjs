// Usage: node scripts/assets/inspect.mjs file... : prints clips, joints, meshes and materials
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
await Promise.all(process.argv.slice(2).map(async (f) => {
  const r = (await io.read(f)).getRoot(); const o = ['## ' + f.split(/[\\/]/).pop()];
  if (r.listAnimations().length) o.push('clips: ' + r.listAnimations().map((a) => a.getName()).join(', '));
  for (const s of r.listSkins()) o.push('joints: ' + s.listJoints().map((j) => j.getName() + (j.getParentNode() ? '<' + j.getParentNode().getName() : '')).join(' '));
  for (const n of r.listNodes()) { const m = n.getMesh(); if (!m) continue;
    for (const p of m.listPrimitives()) { const pos = p.getAttribute('POSITION'); const a = pos.getMin([]), b = pos.getMax([]);
      o.push(`${n.getName()} tris=${(p.getIndices()?.getCount() ?? pos.getCount()) / 3} size=${b.map((v, i) => (v - a[i]).toFixed(2))} T=${n.getTranslation().map((v) => v.toFixed(1))} S=${n.getScale().map((v) => v.toFixed(2))} mat=${p.getMaterial()?.getName()}/${p.getMaterial()?.getAlphaMode()} attrs=${p.listSemantics()}`); } }
  console.log(o.join('\n'));
}));
