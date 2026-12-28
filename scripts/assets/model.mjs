import sharp from 'sharp';
import { weld, flatten, join, prune, dedup, textureCompress, transformMesh } from '@gltf-transform/functions';
import { io, simplifyPrim, tris } from './lib.mjs'; import { MODELS } from './models.mjs';
const id = process.argv[2], cfg = MODELS[id];
const doc = await io.read(`.asset-cache/ph/${id}/${id}.gltf`); const root = doc.getRoot(); const scene = root.listScenes()[0];
await doc.transform(flatten(), weld());
const groups = new Map();
for (const n of root.listNodes()) { if (!n.getMesh()) continue;
  const key = !cfg.parts ? id : cfg.group ? n.getName().match(cfg.group)[1] : n.getName();
  if (cfg.parts) n.setTranslation([0, n.getTranslation()[1], 0]);
  if (n.getMesh().listParents().filter((p) => p.propertyType === 'Node').length > 1) n.setMesh(n.getMesh().clone());
  transformMesh(n.getMesh(), n.getMatrix()); n.setMatrix([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
  groups.set(key, [...(groups.get(key) ?? []), n]); }
const log = []; let v = 0;
for (const [, nodes] of groups) {
  const prims = nodes.flatMap((n) => n.getMesh().listPrimitives()); const total = prims.reduce((s, p) => s + tris(p), 0);
  cfg.lods.forEach((budget, l) => { const m = doc.createMesh(`v${v}_lod${l}`); let c = 0;
    for (const p of prims) { const q = simplifyPrim(doc, p, Math.max(12, Math.min(tris(p), Math.round(budget * tris(p) / total)))); m.addPrimitive(q); c += tris(q); }
    scene.addChild(doc.createNode(`v${v}_lod${l}`).setMesh(m)); log.push(`v${v}.${l}:${total}>${c}`); });
  nodes.forEach((n) => { n.getMesh().dispose(); n.dispose(); }); v++;
}
await doc.transform(prune(), dedup(), join({ keepNamed: true }), textureCompress({ encoder: sharp, targetFormat: 'webp', quality: 86 }), prune());
await io.write(`public/assets/models/${id}.glb`, doc); console.log(log.join(' '));
