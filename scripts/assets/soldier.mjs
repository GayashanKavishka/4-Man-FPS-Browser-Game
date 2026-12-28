// Decimates the soldier into LODs and retargets Universal Animation Library clips onto its skeleton.
import sharp from 'sharp'; import * as T from 'three'; import { readdir } from 'node:fs/promises';
import { weld, prune, dedup, textureCompress } from '@gltf-transform/functions';
import { io, simplifyPrim, tris } from './lib.mjs';
const CLIPS = { Idle_Loop: 'idle', Idle_Talking_Loop: 'talk', Walk_Loop: 'walk', Jog_Fwd_Loop: 'jog', Sprint_Loop: 'sprint', Crouch_Idle_Loop: 'crouchIdle', Crouch_Fwd_Loop: 'crouchWalk', Death01: 'death', Hit_Chest: 'hit', Pistol_Idle_Loop: 'aimIdle', Jump_Loop: 'air', Interact: 'interact', Fixing_Kneeling: 'kneel', A_TPose: 'tpose' };
const side = (a, b) => [['Left', 'L'], ['Right', 'R']].map(([t, s]) => [t + a, `DEF-${b}.${s}`]);
const MAP = new Map([['Hips', 'DEF-hips'], ['Spine02', 'DEF-spine.001'], ['Spine01', 'DEF-spine.002'], ['Spine', 'DEF-spine.003'], ['neck', 'DEF-neck'], ['Head', 'DEF-head'],
  ...side('Shoulder', 'shoulder'), ...side('Arm', 'upper_arm'), ...side('ForeArm', 'forearm'), ...side('Hand', 'hand'), ...side('UpLeg', 'thigh'), ...side('Leg', 'shin'), ...side('Foot', 'foot'), ...side('ToeBase', 'toe')]);
const CHILD = { Arm: 'ForeArm', ForeArm: 'Hand', UpLeg: 'Leg', Leg: 'Foot' };
const tree = (doc) => { const by = new Map(), map = new Map(); const mk = (n) => { const o = new T.Object3D(); o.name = n.getName(); o.position.fromArray(n.getTranslation()); o.quaternion.fromArray(n.getRotation()); o.scale.fromArray(n.getScale()); by.set(o.name, o); map.set(n, o); n.listChildren().forEach((c) => o.add(mk(c))); return o; };
  const root = new T.Object3D(); doc.getRoot().listScenes()[0].listChildren().forEach((n) => root.add(mk(n))); root.updateMatrixWorld(true); return { root, by, map }; };
const wq = (o) => o.getWorldQuaternion(new T.Quaternion()), wp = (o) => o.getWorldPosition(new T.Vector3());

// node soldier.mjs [soldier|militant] : both are Grab3D characters sharing one skeleton layout.
const NAME = process.argv[2] ?? 'soldier', SRC = { soldier: '.asset-cache/soldier/soldier-rigged.glb', militant: '.asset-cache/militant/man-rigged.glb' }[NAME]; if (!SRC) throw new Error('unknown character ' + NAME);
const doc = await io.read(SRC); const R = doc.getRoot();
const dir = (await readdir('.asset-cache/ual/x'))[0]; const srcDoc = await io.read(`.asset-cache/ual/x/${dir}/Godot/AnimationLibrary_Godot_Standard.glb`);
R.listAnimations().forEach((a) => a.dispose());
const nodeBy = new Map(R.listNodes().map((n) => [n.getName(), n]));
// Meshes authored rest pose can differ from the bind pose: restore joints from inverse bind matrices.
const tgt = tree(doc), src = tree(srcDoc);
const bindWorld = (d) => { const s = d.getRoot().listSkins()[0], ibm = s.getInverseBindMatrices(), o = new Map(); s.listJoints().forEach((j, i) => o.set(j.getName(), new T.Matrix4().fromArray(ibm.getElement(i, [])).invert())); return o; };
const tb = bindWorld(doc), sb = bindWorld(srcDoc);
const pos = (m) => new T.Vector3().setFromMatrixPosition(m), quat = (m) => { const q = new T.Quaternion(); m.decompose(new T.Vector3(), q, new T.Vector3()); return q; };
const tHip = wp(tgt.by.get('Hips')), sHip = pos(sb.get('DEF-hips'));
console.log('target hip bind', pos(tb.get('Hips')).toArray().map((v) => v.toFixed(2)), 'scene', tHip.toArray().map((v) => v.toFixed(2)), 'src', sHip.toArray().map((v) => v.toFixed(2)));
const armScale = new T.Vector3().setFromMatrixScale(tgt.by.get('Hips').parent.matrixWorld).x; console.log('armature scale', armScale);
const dirOf = (m, a, b) => pos(m.get(b)).sub(pos(m.get(a))).normalize();
console.log('facing tgt', dirOf(tb, 'LeftFoot', 'LeftToeBase').toArray().map((v) => v.toFixed(2)), 'src', dirOf(sb, 'DEF-foot.L', 'DEF-toe.L').toArray().map((v) => v.toFixed(2)));
const refT = new Map(), refS = new Map();
for (const [t, s] of MAP) {
  refS.set(t, quat(sb.get(s)).invert()); const q = quat(tb.get(t)); const m = t.match(/^(Left|Right)(.+)$/);
  const seg = m && (m[2] === 'Hand' ? ['ForeArm', 'Hand'] : CHILD[m[2]] ? [m[2], CHILD[m[2]]] : null);
  if (seg) { const [a, b] = seg.map((x) => m[1] + x); q.premultiply(new T.Quaternion().setFromUnitVectors(dirOf(tb, a, b), dirOf(sb, MAP.get(a), MAP.get(b)))); }
  refT.set(t, q);
}
const buf = R.listBuffers()[0]; const acc = (type, a) => doc.createAccessor().setType(type).setArray(new Float32Array(a)).setBuffer(buf);
const k = pos(tb.get('Hips')).y / sHip.y; const FPS = 30;
for (const a of srcDoc.getRoot().listAnimations()) {
  const name = CLIPS[a.getName()]; if (!name) continue;
  const ch = a.listChannels().map((c) => { const s = c.getSampler(), p = c.getTargetPath(), n = c.getTargetNode(); const tm = s.getInput().getArray(), v = new Float32Array(s.getOutput().getArray());
    const I = p === 'rotation' ? T.QuaternionLinearInterpolant : T.LinearInterpolant; return { o: src.by.get(n.getName()), p, i: new I(tm, v, p === 'rotation' ? 4 : 3), end: tm[tm.length - 1] }; });
  const dur = Math.max(...ch.map((c) => c.end)), N = Math.max(2, Math.round(dur * FPS) + 1); const times = [], hip = [], rot = new Map([...MAP.keys()].map((b) => [b, []])); const last = new Map();
  for (let f = 0; f < N; f++) { const t = Math.min(dur, f / FPS); times.push(t);
    for (const c of ch) { const r = c.i.evaluate(t); if (c.p === 'rotation') c.o.quaternion.fromArray(r); else if (c.p === 'translation') c.o.position.fromArray(r); }
    src.root.updateMatrixWorld(true);
    const world = new Map();
    for (const [b, s] of MAP) world.set(b, wq(src.by.get(s)).multiply(refS.get(b)).multiply(refT.get(b)));
    for (const b of MAP.keys()) { let par = tgt.by.get(b).parent; const pq = world.get(par.name) ?? wq(par); const q = pq.clone().invert().multiply(world.get(b)).normalize(); const l = last.get(b); if (l && l.dot(q) < 0) q.set(-q.x, -q.y, -q.z, -q.w); last.set(b, q); rot.get(b).push(q.x, q.y, q.z, q.w); }
    const h = wp(src.by.get('DEF-hips')).sub(sHip).multiplyScalar(k).add(pos(tb.get('Hips'))); // metres
    const hp = tgt.by.get('Hips').parent; hp.worldToLocal(h); hip.push(h.x, h.y, h.z);
  }
  const out = doc.createAnimation(name), time = acc('SCALAR', times);
  const chan = (n, path, o) => { const s = doc.createAnimationSampler().setInput(time).setOutput(o).setInterpolation('LINEAR'); out.addSampler(s).addChannel(doc.createAnimationChannel().setSampler(s).setTargetNode(nodeBy.get(n)).setTargetPath(path)); };
  chan('Hips', 'translation', acc('VEC3', hip)); for (const [b, r] of rot) chan(b, 'rotation', acc('VEC4', r));
}
await doc.transform(weld());
const mn = R.listNodes().find((n) => n.getMesh()), prim = mn.getMesh().listPrimitives()[0];
// The militant wears a mask: pull the bulky hair in to a head-sized shape so the mask can fit closely over it.
if (NAME === 'militant') { const P = prim.getAttribute('POSITION'), v = [], C = [0, 1.69, -0.012], E = [0.083, 0.112, 0.1]; for (let i = 0; i < P.getCount(); i++) { P.getElement(i, v); if (v[1] < 1.6 || Math.abs(v[0]) > 0.16) continue; const q = v.map((x, k) => (x - C[k]) / E[k]), l = Math.hypot(...q); if (l > 1) P.setElement(i, v.map((x, k) => C[k] + (E[k] * q[k]) / l)); } }
const [COUNTS, UVW] = NAME === 'militant' ? [[42000, 12000, 3400], +(process.env.UVW ?? 6)] : [[26000, 8000, 2400], 0.6]; // the militant's texture is cut into many small islands
const far = NAME === 'militant' ? await vertexColoured(prim) : null; // its many small texture islands cannot survive heavy simplification
COUNTS.forEach((c, l) => { const q = far && l ? simplifyPrim(doc, far, c) : simplifyPrim(doc, prim, c, 1, UVW); console.log('lod', l, tris(q)); mn.getParentNode() ? mn.getParentNode().addChild(mk(q, l)) : R.listScenes()[0].addChild(mk(q, l)); }); far?.dispose();
/** Copy of a primitive with the colour texture baked into vertex colours and vertices merged by position. */
async function vertexColoured(p) { const m = p.getMaterial(), { data, info } = await sharp(m.getBaseColorTexture().getImage()).removeAlpha().raw().toBuffer({ resolveWithObject: true }); const lin = (v) => (v / 255) ** 2.2; const A = Object.fromEntries(['POSITION', 'NORMAL', 'TEXCOORD_0', 'JOINTS_0', 'WEIGHTS_0'].map((k) => [k, p.getAttribute(k)])); const n = A.POSITION.getCount(), id = new Map(), map = new Uint32Array(n), V = [], e = [];
  for (let i = 0; i < n; i++) { const P = A.POSITION.getElement(i, []), k = P.map((x) => Math.round(x * 2e4)).join(); let j = id.get(k); if (j === undefined) { id.set(k, (j = V.length)); V.push({ P, N: [0, 0, 0], C: [0, 0, 0], n: 0, J: A.JOINTS_0.getElement(i, []), W: A.WEIGHTS_0.getElement(i, []) }); } map[i] = j; const v = V[j]; A.NORMAL.getElement(i, e); for (let c = 0; c < 3; c++) v.N[c] += e[c]; A.TEXCOORD_0.getElement(i, e); const x = Math.min(info.width - 1, Math.max(0, Math.round(e[0] * info.width - 0.5))), y = Math.min(info.height - 1, Math.max(0, Math.round(e[1] * info.height - 0.5))), o = (y * info.width + x) * 3; for (let c = 0; c < 3; c++) v.C[c] += lin(data[o + c]); v.n++; }
  const src = p.getIndices().getArray(), idx = []; for (let i = 0; i < src.length; i += 3) { const [a, b, c] = [map[src[i]], map[src[i + 1]], map[src[i + 2]]]; if (a !== b && b !== c && a !== c) idx.push(a, b, c); }
  const at = (type, arr, norm = false) => doc.createAccessor().setType(type).setArray(arr).setNormalized(norm).setBuffer(buf); const f = (g) => new Float32Array(V.flatMap(g)); const q = doc.createPrimitive().setMaterial(doc.createMaterial('far').setRoughnessFactor(1).setMetallicFactor(0));
  q.setIndices(at('SCALAR', new Uint32Array(idx))).setAttribute('POSITION', at('VEC3', f((v) => v.P))).setAttribute('NORMAL', at('VEC3', f((v) => { const l = Math.hypot(...v.N) || 1; return v.N.map((x) => x / l); }))).setAttribute('JOINTS_0', at('VEC4', new Uint8Array(V.flatMap((v) => v.J)))).setAttribute('WEIGHTS_0', at('VEC4', f((v) => v.W))).setAttribute('COLOR_0', at('VEC4', new Uint16Array(V.flatMap((v) => [...v.C.map((x) => Math.round((x / v.n) * 65535)), 65535])), true)); return q; }
function mk(q, l) { return doc.createNode(`body_lod${l}`).setMesh(doc.createMesh(`body_lod${l}`).addPrimitive(q)).setSkin(mn.getSkin()); }
mn.dispose(); R.listTextures().forEach((t) => console.log(t.getName(), t.getSize(), t.getMimeType()));
await doc.transform(prune({ keepLeaves: true }), dedup(), textureCompress({ encoder: sharp, targetFormat: 'webp', quality: 88, resize: [2048, 2048] }));
await io.write(`public/assets/chars/${NAME}.glb`, doc);
