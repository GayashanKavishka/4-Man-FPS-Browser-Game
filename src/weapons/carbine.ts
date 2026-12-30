import * as T from 'three';
import { mergeGeometries, toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/** Original fictional carbine, modelled in metres. Origin: top of the pistol grip. Muzzle points to -Z. */
export type RifleKind = 'carbine' | 'marksman' | 'support' | 'enemy';
export interface Rifle { root: T.Group; mag: T.Group; bolt: T.Group; muzzle: T.Object3D; eject: T.Object3D; sight: T.Object3D; leftHand: T.Object3D; rightHand: T.Object3D }

type P = [number, number];
/** Side profile (forward, up) extruded across the width, with bevelled edges. */
export function prof(pts: P[], w: number, bevel = 0.002, y = 0, f = 0): T.BufferGeometry {
  const s = new T.Shape(pts.map(([a, b]) => new T.Vector2(a + f, b + y)));
  const d = Math.max(0.0005, w - bevel * 2);
  const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 2, curveSegments: 8 });
  g.translate(0, 0, -d / 2); g.rotateY(Math.PI / 2); return g;
}
export const box = (f0: number, f1: number, y0: number, y1: number, w: number, b = 0.0015, x = 0) => prof([[f0, y0], [f1, y0], [f1, y1], [f0, y1]], w, b).translate(x, 0, 0);
/** Lathe along the barrel axis from [forward, radius] pairs. */
export function lathe(pts: P[], y: number, seg = 20, x = 0): T.BufferGeometry {
  const g = new T.LatheGeometry(pts.map(([f, r]) => new T.Vector2(r, f)), seg); g.rotateX(-Math.PI / 2); return g.translate(x, y, 0);
}
export const pin = (f: number, y: number, r: number, w: number) => new T.CylinderGeometry(r, r, w, 14).rotateZ(Math.PI / 2).translate(0, y, -f);
export const merge = (g: T.BufferGeometry[]) => { const m = mergeGeometries(g.map((x) => { return toCreasedNormals(x.index ? x.toNonIndexed() : x, 0.62); }))!; return boxUV(m); };
/** Triplanar-style UVs so the grain texture has a constant real-world density. */
function boxUV(g: T.BufferGeometry) {
  const p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    const [u, v] = ax >= ay && ax >= az ? [p.getZ(i), p.getY(i)] : ay >= az ? [p.getX(i), p.getZ(i)] : [p.getX(i), p.getY(i)]; uv[i * 2] = u * 9; uv[i * 2 + 1] = v * 9; }
  g.setAttribute('uv', new T.BufferAttribute(uv, 2)); return g;
}

let mats: Record<string, T.Material> | null = null;
function noiseTex(draw: (v: number, x: number, y: number) => number, srgb = false) {
  const N = 256, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d')!, d = x.createImageData(N, N);
  let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < N * N; i++) { const v = draw(r(), i % N, (i / N) | 0) * 255; d.data.set([v, v, v, 255], i * 4); }
  x.putImageData(d, 0, 0);
  for (let i = 0; i < 26; i++) { x.strokeStyle = `rgba(255,255,255,${r() * 0.16})`; x.lineWidth = 0.6; x.beginPath(); const a = r() * N, b = r() * N; x.moveTo(a, b); x.lineTo(a + (r() - 0.5) * 60, b + (r() - 0.5) * 22); x.stroke(); }
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4; if (srgb) t.colorSpace = T.SRGBColorSpace; return t;
}
export function materials() {
  if (mats) return mats;
  const grain = noiseTex((v) => 0.45 + v * 0.5), fine = noiseTex((v) => 0.62 + v * 0.24);
  mats = {
    metal: new T.MeshStandardMaterial({ color: '#4a4c4e', metalness: 0.62, roughness: 0.6, roughnessMap: fine, bumpMap: fine, bumpScale: 0.12 }),
    steel: new T.MeshStandardMaterial({ color: '#8b8a85', metalness: 1, roughness: 0.34, roughnessMap: fine }),
    poly: new T.MeshStandardMaterial({ color: '#55523f', metalness: 0, roughness: 0.86, bumpMap: grain, bumpScale: 0.55 }),
    black: new T.MeshStandardMaterial({ color: '#26272a', metalness: 0.05, roughness: 0.82, bumpMap: grain, bumpScale: 0.45 }),
    wood: new T.MeshStandardMaterial({ color: '#5b3420', metalness: 0, roughness: 0.6, bumpMap: grain, bumpScale: 0.3 }),
    glass: new T.MeshPhysicalMaterial({ color: '#7fa6b5', metalness: 0, roughness: 0.03, transparent: true, opacity: 0.12, envMapIntensity: 1.6, depthWrite: false }),
    dot: new T.MeshBasicMaterial({ color: new T.Color(6, 0.35, 0.2), transparent: true, depthWrite: false, toneMapped: false }),
  };
  return mats;
}

export function buildRifle(kind: RifleKind = 'carbine', firstPerson = false): Rifle {
  const M = materials(); const long = kind === 'marksman' ? 0.13 : kind === 'support' ? 0.07 : 0; const furn = kind === 'enemy' ? M.wood : kind === 'carbine' ? M.poly : M.black;
  const root = new T.Group(); const metal: T.BufferGeometry[] = [], poly: T.BufferGeometry[] = [], black: T.BufferGeometry[] = [], steel: T.BufferGeometry[] = [];
  const B = 0.052, hg = 0.4 + long * 0.5, bl = 0.505 + long;
  // Receivers
  metal.push(prof([[-0.078, 0.034], [0.128, 0.034], [0.128, 0.07], [0.118, 0.077], [-0.066, 0.077], [-0.078, 0.066]], 0.036, 0.0035));
  metal.push(prof([[-0.074, 0.032], [0.118, 0.032], [0.118, -0.046], [0.052, -0.04], [0.048, -0.006], [-0.03, -0.008], [-0.05, 0.004], [-0.074, 0.012]], 0.031, 0.003));
  metal.push(prof([[0.121, -0.052], [0.049, -0.045], [0.05, -0.034], [0.12, -0.04]], 0.038, 0.002)); // flared magwell
  metal.push(box(-0.03, -0.018, 0.02, 0.026, 0.037), box(0.02, 0.03, -0.001, 0.014, 0.036, 0.001), box(-0.022, 0.0, 0.012, 0.017, 0.038, 0.001)); // stop, release, selector
  if (kind !== 'enemy') metal.push(box(-0.092, -0.074, 0.064, 0.072, 0.052, 0.002)); // charging handle
  for (const [f, y] of [[-0.058, 0.024], [0.108, 0.026], [0.0, 0.006], [-0.014, 0.008]] as P[]) steel.push(pin(f, y, 0.0032, 0.0335));
  // Trigger and guard
  metal.push(prof([[0.05, -0.012], [0.046, -0.032], [0.036, -0.038], [-0.012, -0.036], [-0.024, -0.026], [-0.026, -0.03], [-0.014, -0.04], [0.038, -0.0425], [0.05, -0.035], [0.055, -0.012]], 0.012, 0.001));
  steel.push(prof([[0.014, -0.004], [0.008, -0.018], [0.013, -0.029], [0.01, -0.03], [0.002, -0.018], [0.004, -0.004]], 0.006, 0.001));
  // Pistol grip with finger swells and ribs
  black.push(prof([[-0.012, -0.004], [-0.024, -0.03], [-0.026, -0.05], [-0.036, -0.066], [-0.041, -0.088], [-0.052, -0.112], [-0.087, -0.106], [-0.078, -0.07], [-0.062, -0.03], [-0.064, -0.012], [-0.05, 0.002]], 0.028, 0.006));
  for (let i = 0; i < 7; i++) { const y = -0.1 + i * 0.0095, b = -0.083 + i * 0.0035; black.push(prof([[b, y], [b + 0.034, y - 0.002], [b + 0.034, y + 0.002], [b, y + 0.004]], 0.0296, 0.0008)); }
  // Top rail
  const railEnd = kind === 'enemy' ? 0.12 : hg; metal.push(box(-0.066, railEnd, 0.076, 0.081, 0.0155, 0.001));
  for (let f = -0.064; f < railEnd - 0.006; f += 0.01) metal.push(box(f, f + 0.0052, 0.08, 0.0865, 0.021, 0.0012));
  // Handguard: chamfered shell with vent slots
  const R = 0.0255, shell = new T.Shape(); for (let i = 0; i < 8; i++) { const a = (i + 0.5) * Math.PI / 4; const x = Math.cos(a) * R, y = Math.sin(a) * R * 1.08; i ? shell.lineTo(x, y) : shell.moveTo(x, y); }
  const n = Math.round((hg - 0.13) / 0.034), seg = (hg - 0.13) / n;
  for (let i = 0; i < n; i++) { const f = 0.13 + i * seg;
    const solid = new T.ExtrudeGeometry(shell, { depth: 0.012, bevelEnabled: true, bevelSize: 0.001, bevelThickness: 0.001, bevelSegments: 1 }).translate(0, B - 0.002, -f - 0.013); poly.push(solid);
    for (const [x, y] of [[R * 0.94, 0], [-R * 0.94, 0], [0, -R], [R * 0.68, -R * 0.72], [-R * 0.68, -R * 0.72], [R * 0.68, R * 0.7], [-R * 0.68, R * 0.7]]) { const g = new T.BoxGeometry(Math.abs(x) > R * 0.9 ? 0.003 : 0.011, x === 0 ? 0.003 : 0.011, seg - 0.01); if (Math.abs(x) < R * 0.9 && x) g.rotateZ((Math.sign(x * y)) * Math.PI / 4).scale(1, 1, 1); poly.push(g.translate(x * 0.985, B - 0.002 + y, -f - 0.013 - (seg - 0.012) / 2)); } }
  black.push(lathe([[0.128, 0.017], [hg - 0.004, 0.017]], B)); // dark heat shield behind the slots
  poly.push(new T.ExtrudeGeometry(shell, { depth: 0.008, bevelEnabled: true, bevelSize: 0.0012, bevelThickness: 0.0012, bevelSegments: 1 }).translate(0, B - 0.002, -hg - 0.004));
  // Barrel, gas block, muzzle device
  metal.push(lathe([[0.12, 0.0095], [hg + 0.012, 0.0095], [hg + 0.014, 0.008], [bl, 0.008]], B, 20)); metal.push(lathe([[hg + 0.022, 0.0135], [hg + 0.024, 0.0145], [hg + 0.044, 0.0145], [hg + 0.046, 0.0135]], B));
  metal.push(lathe([[bl, 0.0085], [bl + 0.002, 0.0118], [bl + 0.012, 0.0118], [bl + 0.013, 0.0098], [bl + 0.018, 0.0098], [bl + 0.019, 0.0118], [bl + 0.03, 0.0118], [bl + 0.031, 0.0098], [bl + 0.036, 0.0098], [bl + 0.037, 0.0118], [bl + 0.054, 0.0112], [bl + 0.056, 0.0095], [bl + 0.056, 0.0045], [bl + 0.03, 0.0045]], B, 22));
  // Stock
  if (kind === 'enemy') poly.push(prof([[-0.07, 0.058], [-0.27, 0.034], [-0.275, -0.075], [-0.25, -0.08], [-0.13, -0.005], [-0.07, 0.012]], 0.036, 0.007));
  else { metal.push(lathe([[-0.215, 0.0145], [-0.08, 0.0145], [-0.077, 0.018], [-0.068, 0.018]], B - 0.004));
    black.push(prof([[-0.155, 0.068], [-0.285, 0.068], [-0.292, 0.06], [-0.292, -0.068], [-0.276, -0.072], [-0.262, -0.05], [-0.205, 0.0], [-0.162, 0.018], [-0.152, 0.03]], 0.034, 0.005)); black.push(prof([[-0.29, 0.066], [-0.302, 0.062], [-0.304, -0.064], [-0.29, -0.07]], 0.037, 0.004)); black.push(box(-0.27, -0.17, 0.04, 0.062, 0.043, 0.006)); }
  // Ejection port recess and forward assist
  black.push(box(0.012, 0.074, 0.046, 0.064, 0.003, 0.0005, 0.0172)); metal.push(new T.CylinderGeometry(0.0065, 0.0065, 0.016, 14).rotateX(1.15).translate(0.02, 0.05, 0.034));
  // Vertical-ish foregrip, side laser unit
  if (kind === 'carbine') { black.push(prof([[0.262, 0.026], [0.316, 0.026], [0.306, 0.012], [0.3, -0.035], [0.276, -0.035], [0.27, 0.01]], 0.024, 0.005)); black.push(box(0.325, 0.385, 0.04, 0.062, 0.014, 0.002, 0.034)); steel.push(lathe([[0.385, 0.005], [0.388, 0.005], [0.388, 0.0035]], 0.051, 12, 0.034)); }
  if (kind !== 'carbine' && kind !== 'enemy') for (const s of [-1, 1]) { const leg = new T.CylinderGeometry(0.0045, 0.0055, 0.2, 10).rotateX(Math.PI / 2 - 0.1).translate(s * 0.016, 0.02, -(hg - 0.11)); metal.push(leg); }
  // Magazine: curved, ribbed
  const mag = new T.Group(); const big = kind === 'support'; const magPts: P[] = [[0.112, 0.0], [0.114, -0.05], [0.12, -0.095], [0.132, -0.148], [0.074, -0.16], [0.063, -0.105], [0.057, -0.05], [0.056, 0.0]];
  if (kind === 'enemy') magPts.splice(0, 8, [0.112, 0], [0.117, -0.05], [0.134, -0.1], [0.165, -0.15], [0.113, -0.175], [0.083, -0.12], [0.062, -0.055], [0.057, 0]);
  const mg: T.BufferGeometry[] = big ? [new T.CylinderGeometry(0.068, 0.068, 0.062, 28).rotateZ(Math.PI / 2).translate(0, -0.115, -0.085), prof([[0.11, 0], [0.11, -0.07], [0.06, -0.07], [0.058, 0]], 0.025, 0.002)] : [prof(magPts, 0.0235, 0.003)];
  if (!big && kind !== 'enemy') { mg.push(prof([[0.135, -0.146], [0.138, -0.156], [0.071, -0.17], [0.069, -0.158]], 0.029, 0.002)); for (let i = 0; i < 6; i++) { const y = -0.062 - i * 0.013, f = Math.pow((-y - 0.04) / 0.11, 1.5) * 0.017; mg.push(box(0.064 + f, 0.108 + f, y, y + 0.005, 0.0258, 0.0009)); } }
  mag.add(new T.Mesh(merge(mg), kind === 'enemy' ? M.metal : M.black)); const round = lathe([[0.066, 0.0045], [0.094, 0.0045], [0.098, 0.003], [0.107, 0.0006]], 0.004, 10); mag.add(new T.Mesh(merge([round]), M.steel)); mag.position.y = -0.0;
  const bolt = new T.Group(); bolt.add(new T.Mesh(merge([box(0.014, 0.072, 0.047, 0.063, 0.004, 0.0006, 0.0174)]), M.steel)); if (kind === 'enemy') bolt.add(new T.Mesh(merge([box(0.05, 0.06, 0.052, 0.06, 0.024, 0.002, 0.026)]), M.steel));
  // Sights
  const sight = new T.Object3D();
  if (kind === 'enemy') { /* open sights: a notch near the eye, a post between two ears at the muzzle */ metal.push(box(0.085, 0.128, 0.078, 0.098, 0.018, 0.002)); for (const s of [-1, 1]) metal.push(box(0.085, 0.092, 0.096, 0.1065, 0.0068, 0.0006, s * 0.0058)); metal.push(box(hg + 0.022, hg + 0.04, B, 0.088, 0.012, 0.002), box(hg + 0.029, hg + 0.034, 0.086, 0.1055, 0.0026, 0.0004)); for (const s of [-1, 1]) metal.push(box(hg + 0.025, hg + 0.038, 0.084, 0.11, 0.0022, 0.0006, s * 0.0105)); sight.position.set(0, 0.106, 0); }
  else if (kind === 'marksman') { const y = 0.123; black.push(lathe([[-0.075, 0.017], [-0.074, 0.021], [-0.03, 0.021], [-0.022, 0.0155], [0.09, 0.0155], [0.11, 0.0245], [0.165, 0.0245], [0.166, 0.021]], y, 24)); metal.push(box(-0.012, 0.008, 0.084, 0.11, 0.022), box(0.062, 0.082, 0.084, 0.11, 0.022)); black.push(new T.CylinderGeometry(0.01, 0.01, 0.022, 16).translate(0, y + 0.02, -0.035)); sight.position.set(0, y, 0); }
  else { const y = 0.1235, f0 = 0.005, f1 = 0.075; // holographic sight: base, hood with open window
    black.push(box(f0 - 0.012, f1 + 0.012, 0.085, 0.0985, 0.034, 0.003)); const hood = new T.Shape(); hood.moveTo(-0.021, -0.027); hood.lineTo(0.021, -0.027); hood.lineTo(0.021, 0.015); hood.quadraticCurveTo(0.021, 0.022, 0.014, 0.022); hood.lineTo(-0.014, 0.022); hood.quadraticCurveTo(-0.021, 0.022, -0.021, 0.015); hood.closePath();
    const hole = new T.Path(); hole.moveTo(-0.0172, -0.0165); hole.lineTo(-0.0172, 0.013); hole.quadraticCurveTo(-0.0172, 0.0182, -0.012, 0.0182); hole.lineTo(0.012, 0.0182); hole.quadraticCurveTo(0.0172, 0.0182, 0.0172, 0.013); hole.lineTo(0.0172, -0.0165); hole.closePath(); hood.holes.push(hole);
    black.push(new T.ExtrudeGeometry(hood, { depth: 0.032, bevelEnabled: true, bevelSize: 0.0009, bevelThickness: 0.0012, bevelSegments: 2 }).translate(0, y, -f1 + 0.002)); black.push(box(f0, f0 + 0.018, 0.09, 0.1, 0.039, 0.002)); steel.push(pin(0.03, 0.0915, 0.005, 0.042));
    if (firstPerson) { const lens = new T.Mesh(new T.PlaneGeometry(0.034, 0.035), M.glass); lens.position.set(0, y + 0.001, -f1 + 0.02); root.add(lens); const dot = new T.Group(); dot.add(new T.Mesh(new T.CircleGeometry(0.00042, 14), M.dot), new T.Mesh(new T.RingGeometry(0.0046, 0.005, 40), M.dot)); for (let i = 0; i < 4; i++) { const t = new T.Mesh(new T.PlaneGeometry(0.0004, 0.0016), M.dot); t.rotation.z = i * Math.PI / 2; t.position.set(Math.sin(i * Math.PI / 2) * 0.0055, Math.cos(i * Math.PI / 2) * 0.0055, 0); dot.add(t); } dot.position.set(0, y, -f1 + 0.021); dot.name = 'reticle'; root.add(dot); }
    sight.position.set(0, y, 0); }
  for (const [g, m] of [[metal, M.metal], [poly, furn], [black, M.black], [steel, M.steel]] as [T.BufferGeometry[], T.Material][]) if (g.length) root.add(new T.Mesh(merge(g), m));
  root.add(mag, bolt, sight); const at = (x: number, y: number, z: number) => { const o = new T.Object3D(); o.position.set(x, y, z); root.add(o); return o; };
  root.traverse((o) => { if (o instanceof T.Mesh) { o.castShadow = !firstPerson && o.material !== M.glass && o.material !== M.dot; o.receiveShadow = true; } });
  return { root, mag, bolt, sight, muzzle: at(0, B, -(bl + 0.06)), eject: at(0.022, 0.056, -0.045), leftHand: at(0, 0.02, kind === 'enemy' ? -0.2 : -0.24), rightHand: at(0, -0.035, 0.035) };
}
