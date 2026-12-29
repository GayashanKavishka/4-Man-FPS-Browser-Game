import * as T from 'three';
/** A thin red line around a distant gunman, seen through leaves. An invisible copy of the body covers the inside, so only the rim of a slightly wider copy remains.
 *  Both are drawn at the depth of something 1.5 m away: the player's own weapon still covers the line, bushes further off do not. */
const vert = (px: string, depth: string) => `#include <common>
#include <skinning_pars_vertex>
void main(){
 #include <beginnormal_vertex>
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <begin_vertex>
 #include <skinning_vertex>
 vec4 p=projectionMatrix*modelViewMatrix*vec4(transformed,1.); vec2 n=(projectionMatrix*modelViewMatrix*vec4(objectNormal,0.)).xy; float asp=projectionMatrix[1][1]/projectionMatrix[0][0]; n.x*=asp; n/=max(length(n),1e-5); n.x/=asp;
 p.xy+=n*${px}*p.w; p.z=(projectionMatrix[3][2]/${depth}-projectionMatrix[2][2])*p.w; gl_Position=p; }`;
const mask = new T.ShaderMaterial({ vertexShader: vert('0.', '1.5'), fragmentShader: 'void main(){ gl_FragColor=vec4(0.); }', colorWrite: false, transparent: true, side: T.DoubleSide });
const rim = new T.ShaderMaterial({ uniforms: { uA: { value: 0 } }, vertexShader: vert('.0052', '1.55'), fragmentShader: 'uniform float uA; void main(){ gl_FragColor=vec4(1.,.035,.02,uA); }', transparent: true, depthWrite: false, side: T.DoubleSide, toneMapped: false });
export class Outline { private a: T.SkinnedMesh; private b: T.SkinnedMesh; private mat = rim.clone(); private level = 0;
  constructor(body: T.SkinnedMesh) { const mk = (m: T.Material, order: number) => { const o = new T.SkinnedMesh(body.geometry, m); o.bind(body.skeleton, body.bindMatrix); o.position.copy(body.position); o.quaternion.copy(body.quaternion); o.scale.copy(body.scale); o.renderOrder = order; o.frustumCulled = false; o.visible = false; body.parent!.add(o); return o; }; this.a = mk(mask, 50); this.b = mk(this.mat, 51); }
  get shown() { return this.level; }
  set(level: number) { this.level = level; this.a.visible = this.b.visible = level > 0.02; this.mat.uniforms.uA.value = level; }
  dispose() { this.mat.dispose(); } }
