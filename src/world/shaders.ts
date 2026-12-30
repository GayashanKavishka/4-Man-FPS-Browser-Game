import * as T from 'three';
import { LEVEL } from '../state/save'; /** Morning in the jungle, late afternoon in the town. */ const EVENING = LEVEL === 2 || LEVEL === 6, IRON = LEVEL === 3, SEA = LEVEL === 4 || LEVEL === 5; /** mission 5: night inside a building, and one scene by day at sea */ const NIGHT = LEVEL === 5; /* a low sun behind the mountain mist */
export const SUN_DIR = (LEVEL === 7 ? new T.Vector3(-0.78, 0.3, 0.32) : LEVEL === 6 ? new T.Vector3(0.5, 0.42, 0.62) : SEA ? new T.Vector3(0.62, 0.44, -0.5) : IRON ? new T.Vector3(0.62, 0.52, 0.4) : EVENING ? new T.Vector3(-0.72, 0.5, 0.36) : new T.Vector3(-0.42, 0.66, -0.58)).normalize();
export const uTime = { value: 0 }; /** Helicopter downwash: x, z, strength. */ export const uWash = { value: new T.Vector3() };
/** A man moving in a bush: x, z, strength. */ export const uRustle = { value: new T.Vector3() };
export const FOG = { density: { value: NIGHT ? 0.006 : SEA ? 0.0044 : IRON ? 0.0104 : LEVEL === 7 ? 0.0038 : LEVEL === 6 ? 0.0042 : EVENING ? 0.0088 : 0.0125 }, color: new T.Color(NIGHT ? '#0b0f14' : SEA ? '#a9b4ba' : IRON ? '#9aa79a' : LEVEL === 7 ? '#6e6068' : LEVEL === 6 ? '#a9977c' : EVENING ? '#a59e84' : '#8a9f86') };
/** Replaces three's fog with height-aware fog that glows towards the sun. Must run before any material compiles. */
export function installFog() {
  const C = T.ShaderChunk as Record<string, string>; const s = SUN_DIR;
  C.fog_pars_vertex = `#ifdef USE_FOG\n varying vec3 vFogW;\n#endif`; C.fog_vertex = `#ifdef USE_FOG\n vFogW=(inverse(viewMatrix)*mvPosition).xyz;\n#endif`;
  C.fog_pars_fragment = `#ifdef USE_FOG\n uniform vec3 fogColor; varying vec3 vFogW; uniform float fogDensity;\n#endif`;
  C.fog_fragment = `#ifdef USE_FOG
    vec3 fd=vFogW-cameraPosition; float fl=length(fd); fd/=max(fl,.001);
    float hA=exp(-max(0.,cameraPosition.y-1.)*.055), hB=exp(-max(0.,vFogW.y-1.)*.055);
    float ff=1.-exp(-fogDensity*max(0.,fl-3.)*(.35+.65*(hA+hB)*.5));
    float sg=pow(max(0.,dot(fd,vec3(${s.x.toFixed(4)},${s.y.toFixed(4)},${s.z.toFixed(4)}))),5.)${NIGHT ? '*smoothstep(.02,.3,fogColor.r)' : ''};
    gl_FragColor.rgb=mix(gl_FragColor.rgb, fogColor*(1.+sg*.55)+vec3(.95,.72,.42)*sg*.42, clamp(ff,0.,.985));
  #endif`;
}
export interface FoliageOpts { wind: number; maxDist: number; translucency?: number; card?: boolean; tint?: T.ColorRepresentation; grass?: boolean }
/** Adds wind, distance fade, per-instance colour variation and leaf translucency to a standard material. */
export function foliage(m: T.MeshStandardMaterial, o: FoliageOpts) {
  m.side = T.DoubleSide; m.metalness = 0; if (o.tint) m.color.set(o.tint);
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = uTime; sh.uniforms.uWash = uWash; sh.uniforms.uRustle = uRustle; sh.uniforms.uMaxD = { value: o.maxDist };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\nuniform float uTime,uMaxD; uniform vec3 uWash,uRustle; varying float vVar;`).replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec3 ip=instanceMatrix[3].xyz; float ph=ip.x*.35+ip.z*.27; vVar=fract(sin(dot(ip.xz,vec2(12.99,78.23)))*43758.5);
        float gust=.55+.45*sin(uTime*.6+ip.x*.05+ip.z*.04); float hgt=max(0.,position.y);
        float w=${o.wind.toFixed(4)}*gust*hgt; float wsh=uWash.z*(1.-smoothstep(5.,30.,distance(ip.xz,uWash.xy))); w*=1.+wsh*1.3; transformed.xz+=wsh*min(hgt,1.4)*.075*vec2(sin(uTime*13.+ph*7.),cos(uTime*11.3+ph*5.)); float rs=uRustle.z*(1.-smoothstep(.7,2.4,distance(ip.xz,uRustle.xy)))*min(hgt,1.6)*.07; transformed.xz+=rs*vec2(sin(uTime*15.+ph*9.),cos(uTime*12.+ph*7.)); transformed.x+=w*(sin(uTime*1.7+ph+position.y*.6)+.4*sin(uTime*4.3+ph*3.+position.x*3.)); transformed.z+=w*(cos(uTime*1.4+ph)+.4*sin(uTime*3.7+position.z*3.+ph));
        ${o.maxDist < 90 ? 'transformed*=1.-smoothstep(uMaxD*.72,uMaxD,distance(ip,cameraPosition));' : ''}
      #else
        vVar=.5;
      #endif`);
    if (o.card) sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n normal=normalize(vNormal); nonPerturbedNormal=normal;\n#ifdef USE_NORMALMAP_TANGENTSPACE\n tbn[2]=normal;\n#endif');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vVar;')
      .replace('#include <color_fragment>', `#include <color_fragment>\n diffuseColor.rgb*=mix(vec3(.72,.80,.70),vec3(1.16,1.10,.86),vVar);`)
      .replace('#include <lights_physical_pars_fragment>', `#include <lights_physical_pars_fragment>
        void RE_Direct_Leaf(const in IncidentLight dl,const in vec3 gp,const in vec3 gn,const in vec3 gv,const in vec3 gc,const in PhysicalMaterial mt,inout ReflectedLight rl){
          RE_Direct_Physical(dl,gp,gn,gv,gc,mt,rl);
          float back=saturate(dot(-gn,dl.direction))*.75+pow(saturate(dot(-gv,dl.direction)),4.)*.9;
          rl.directDiffuse+=back*${(o.translucency ?? 0.6).toFixed(2)}*dl.color*mt.diffuseColor*vec3(1.05,1.15,.5)*RECIPROCAL_PI*1.6; }
        #undef RE_Direct
        #define RE_Direct RE_Direct_Leaf`);
  };
  m.customProgramCacheKey = () => JSON.stringify(o); return m;
}
