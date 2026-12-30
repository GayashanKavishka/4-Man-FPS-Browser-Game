import * as T from 'three'; import { FIELD, FLOODS, LAMPS5, LightField } from './prison'; import { LEVEL } from '../state/save';
/** Light inside the building of mission 5. All lamps are worked out once on a grid seen from above, walls included, and every standard material reads its light from there: any number of lamps for the price of one. */
export const field = new LightField(); const same = <X extends { clone: () => X }>(o: X) => { o.clone = () => o; return o; };
const half = (a: Float32Array) => { const o = new Uint16Array(a.length); for (let i = 0; i < a.length; i++) o[i] = T.DataUtils.toHalfFloat(a[i]); return o; }; const mk = (a: Float32Array) => { const t = new T.DataTexture(half(a), field.nx, field.nz, T.RGBAFormat, T.HalfFloatType); t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true; return same(t); };
let texA: T.DataTexture | null = null, texB: T.DataTexture | null = null; /** how strong the lamps are, and the light that bounces around */ const uK = { value: same(new T.Vector2(1.9, 0.55)) }; const off = new Set<string>(['camp']); let flood = 0;
const send = () => { for (const [t, a] of [[texA!, field.a], [texB!, field.b]] as const) { (t.image.data as unknown as Uint16Array).set(half(a)); t.needsUpdate = true; } }; const lamps = () => [...LAMPS5.filter((l) => !l.sw || !off.has(l.sw)), ...(flood ? FLOODS : [])];
/** Must run before any material compiles, after installFog. */
export function installField() { field.bake(lamps()); texA = mk(field.a); texB = mk(field.b); const C = T.ShaderChunk as Record<string, string>, f = (n: number) => n.toFixed(4); Object.assign(T.ShaderLib.physical.uniforms, { uFieldA: { value: texA }, uFieldB: { value: texB }, uFieldK: uK });
  C.fog_pars_fragment += '\n#if defined(STANDARD) && defined(USE_FOG)\n uniform sampler2D uFieldA,uFieldB; uniform vec2 uFieldK;\n#endif';
  C.lights_fragment_begin += `\n#if defined(STANDARD) && defined(USE_FOG) && defined(RE_Direct)
    if(uFieldK.x>0.){ vec3 fN=inverseTransformDirection(geometryNormal,viewMatrix); vec2 fU=(vFogW.xz+fN.xz*.2-vec2(${f(FIELD.x0)},${f(FIELD.z0)}))/vec2(${f(FIELD.w)},${f(FIELD.d)}); if(fU.x>0.&&fU.y>0.&&fU.x<1.&&fU.y<1.${LEVEL === 6 ? '&&vFogW.y<3.18' : ''}){ vec3 fE=texture2D(uFieldA,fU).rgb*uFieldK.x, fP=texture2D(uFieldB,fU).xyz; vec3 fL=fP-vFogW; float r2=dot(fL.xz,fL.xz); fE*=min((r2+fP.y*fP.y)/(dot(fL,fL)+.35),2.6);
      directLight.color=fE; directLight.direction=normalize((viewMatrix*vec4(fL,0.)).xyz); directLight.visible=true; RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
      reflectedLight.indirectDiffuse+=fE*uFieldK.y*(.75-.25*fN.y)*BRDF_Lambert(material.diffuseColor); } }
  #endif`; }
/** Lamps on (night inside the building) or off (daylight at sea). */ export const fieldOn = (on: boolean) => { uK.value.x = on ? 1.9 : 0; };
/** Turns the lamps of one switch off or on again. */ export function setLamps(sw: string, on: boolean) { if (off.has(sw) === !on) return; if (on) off.delete(sw); else off.add(sw); field.bake(lamps(), LAMPS5.filter((l) => l.sw === sw)); send(); } export const isOff = (sw: string) => off.has(sw);
/** The yard's floodlights. */ export function setFlood(on: boolean) { if (!!flood === on) return; flood = on ? 1 : 0; field.bake(lamps()); send(); } export const isFlood = () => flood > 0;
