import{Kt as e,kt as t,qt as n}from"./index-nVQAMuZ0.js";import{A as r,C as i,D as a,E as ee,F as o,I as s,M as c,N as te,O as ne,P as l,T as re,_ as ie,a as u,b as ae,c as oe,d as se,f as d,g as ce,h as le,i as ue,j as de,k as fe,l as pe,m as me,n as he,o as ge,p as f,r as p,s as _e,u as m,v as h,w as ve,x as ye,y as be}from"./motion-DgP0nFKF.js";var g=n(e(),1),_=[`#3E5BF2`,`#4A66F4`,`#5B74F6`,`#6E86FF`],xe={bg:`#0b0f1a`,cellA:`#0d1222`,cellB:`#131a31`,nodes:_,glow:`#6E86FF`,particle:`#A9B8FF`,arc:`#8EA2FF`,exposure:1,env:.16,key:1.7,rim:.7,hemiSky:`#8FA3FF`,hemiGround:`#0b0f1a`,hemi:.3,roughness:.5,clearcoat:.55,nodeGlow:1.1,nodeTint:.75,waveGlow:.3,additive:!0,particleAlpha:.6,arcBase:.08,arcPulse:.9,haloAlpha:.5},Se={bg:`#f1f3f8`,cellA:`#e3e8f6`,cellB:`#d6ddf2`,nodes:_,glow:`#3E5BF2`,particle:`#3E5BF2`,arc:`#3E5BF2`,exposure:1,env:.55,key:2.6,rim:.6,hemiSky:`#ffffff`,hemiGround:`#aab6e0`,hemi:.55,roughness:.48,clearcoat:.5,nodeGlow:.3,nodeTint:1,waveGlow:.2,additive:!1,particleAlpha:.42,arcBase:.14,arcPulse:.6,haloAlpha:.16},v=.62,Ce=.05,y=3,b=.05;function we(){let e=new de;for(let t=0;t<6;t++){let n=Math.PI/3*t,r=Math.cos(n)*v,i=Math.sin(n)*v;t===0?e.moveTo(r,i):e.lineTo(r,i)}e.closePath();let t=new d(e,{depth:y,bevelEnabled:!0,bevelThickness:b,bevelSize:b,bevelOffset:-.05,bevelSegments:3,curveSegments:1});t.rotateX(-Math.PI/2),t.translate(0,-3.05,0);let n=u(t,h.degToRad(40));return t.dispose(),n}var Te=`
attribute vec4 aCell; // x: asosiy balandlik, y: tugun (0/1)
uniform float uTime;
uniform vec4 uPointer; // x, z: dunyodagi nuqta; w: kuchi
uniform vec4 uRipples[3]; // x, z: markaz; z: boshlanish vaqti (w); amplituda
varying float vLocalY;
varying vec2 vTopXZ;
varying float vGlow;
varying float vNode;
float hiveLift(vec2 c, out float glow) {
  float lift = 0.0;
  glow = 0.0;
  for (int i = 0; i < 3; i++) {
    vec4 r = uRipples[i];
    float age = uTime - r.z;
    if (r.w <= 0.0 || age < 0.0) continue;
    float d = distance(c, r.xy);
    float k = (d - age * 3.0) / 0.95;
    float band = exp(-k * k);
    float fade = r.w * smoothstep(0.0, 0.3, age) * exp(-age * 0.3);
    lift += band * fade * 0.26;
    glow += band * fade;
  }
  vec2 pd = c - uPointer.xy;
  float p = exp(-dot(pd, pd) / 4.2) * uPointer.w;
  lift += p * 0.42;
  glow += p * 0.6;
  return lift;
}
`,Ee=`
vec2 hiveCenter = vec2(instanceMatrix[3].x, instanceMatrix[3].z);
float hiveGlow;
transformed.y += aCell.x + hiveLift(hiveCenter, hiveGlow);
vLocalY = position.y;
vTopXZ = position.xz;
vGlow = hiveGlow;
vNode = aCell.y;
`,De=`
uniform vec3 uGlowColor;
uniform vec3 uNodeColor;
uniform float uWaveGlow;
uniform float uNodeGlow;
uniform float uNodeTint;
varying float vLocalY;
varying vec2 vTopXZ;
varying float vGlow;
varying float vNode;
`,Oe=`
float hiveTop = smoothstep(-0.12, -0.015, vLocalY);
float hiveRim = smoothstep(-0.55, -0.02, vLocalY);
totalEmissiveRadiance += uGlowColor * (vGlow * uWaveGlow * (0.3 + 0.7 * hiveTop) * hiveRim);
// Tugun: ustki yuzasi markazidan yorug' plitka (chetlari biroz xiraroq)
float hiveR = clamp(length(vTopXZ) / ${v.toFixed(3)}, 0.0, 1.0);
float hiveTile = mix(1.0, 0.55, hiveR * hiveR);
totalEmissiveRadiance += uNodeColor * (vNode * uNodeGlow * hiveTop * hiveTile);
`,ke=`
diffuseColor.rgb = mix(diffuseColor.rgb, uNodeColor, vNode * uNodeTint * smoothstep(-0.12, -0.015, vLocalY));
`,Ae=`
float hiveAo = mix(0.2, 1.0, smoothstep(-1.35, -0.03, vLocalY));
reflectedLight.indirectDiffuse *= hiveAo;
reflectedLight.indirectSpecular *= hiveAo;
reflectedLight.directDiffuse *= mix(0.4, 1.0, hiveAo);
reflectedLight.directSpecular *= hiveAo;
#ifdef USE_CLEARCOAT
  clearcoatSpecularDirect *= hiveAo;
  clearcoatSpecularIndirect *= hiveAo;
#endif
`,je=`
attribute float aPhase;
varying float vU;
varying float vPhase;
varying float vDepth;
void main() {
  vU = uv.x;
  vPhase = aPhase;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`,Me=`
uniform vec3 uColor;
uniform float uTime;
uniform float uBase;
uniform float uPulse;
uniform vec2 uFade;
varying float vU;
varying float vPhase;
varying float vDepth;
void main() {
  float head = fract(uTime * 0.21 + vPhase) * 1.4 - 0.2;
  float d = vU - head;
  float trail = smoothstep(-0.3, 0.0, d) * (1.0 - smoothstep(0.0, 0.025, d));
  float ends = smoothstep(0.0, 0.05, vU) * (1.0 - smoothstep(0.95, 1.0, vU));
  float fog = 1.0 - smoothstep(uFade.x, uFade.y, vDepth);
  float a = (uBase + uPulse * trail * trail) * ends * fog;
  gl_FragColor = vec4(uColor * (1.0 + 1.5 * trail), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Ne=`
attribute vec4 aSeed; // x: tezlik, y: faza, z: o'lcham, w: chayqalish
uniform float uTime;
uniform float uPixelRatio;
uniform float uSize;
uniform vec2 uRange; // pastki va yuqori chegara (y)
uniform vec2 uFade;
varying float vAlpha;
void main() {
  vec3 p = position;
  float range = uRange.y - uRange.x;
  p.y = uRange.x + mod(p.y - uRange.x + uTime * aSeed.x, range);
  p.x += sin(uTime * 0.23 + aSeed.y * 6.2832) * aSeed.w;
  p.z += cos(uTime * 0.19 + aSeed.y * 6.2832) * aSeed.w * 0.6;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * aSeed.z * uPixelRatio * (12.0 / max(-mv.z, 0.1));
  float h = (p.y - uRange.x) / range;
  vAlpha = smoothstep(0.0, 0.18, h) * (1.0 - smoothstep(0.7, 1.0, h)) * (1.0 - smoothstep(uFade.x, uFade.y, -mv.z));
}
`,Pe=`
uniform vec3 uColor;
uniform float uAlpha;
varying float vAlpha;
void main() {
  float r = length(gl_PointCoord - 0.5) * 2.0;
  float a = 1.0 - smoothstep(0.0, 1.0, r);
  a *= a;
  gl_FragColor = vec4(uColor, a * vAlpha * uAlpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Fe=`
attribute float aBoost;
uniform float uPixelRatio;
uniform float uSize;
uniform vec2 uFade;
varying float vBoost;
varying float vFog;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (1.0 + 0.6 * aBoost) * uPixelRatio * (12.0 / max(-mv.z, 0.1));
  vBoost = aBoost;
  vFog = 1.0 - smoothstep(uFade.x, uFade.y, -mv.z);
}
`,Ie=`
uniform vec3 uColor;
uniform float uAlpha;
varying float vBoost;
varying float vFog;
void main() {
  float r = length(gl_PointCoord - 0.5) * 2.0;
  float a = exp(-r * r * 5.0) * (1.0 - smoothstep(0.85, 1.0, r));
  gl_FragColor = vec4(uColor, a * uAlpha * (0.55 + 0.9 * vBoost) * vFog);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function x(e,t){let n=matchMedia(`(pointer: coarse)`).matches,u=new oe({antialias:!0,powerPreference:`high-performance`,alpha:!1});u.setPixelRatio(Math.min(window.devicePixelRatio||1,n?1.5:2));let d=u.getContext(),de=/firefox/i.test(navigator.userAgent)?null:d.getExtension(`WEBGL_debug_renderer_info`),g=String(de?d.getParameter(de.UNMASKED_RENDERER_WEBGL):d.getParameter(d.RENDERER));/swiftshader|llvmpipe|software|basic render/i.test(g)&&(u.setPixelRatio(1),t={...t,still:!0}),u.outputColorSpace=ne,u.toneMapping=7;let _=u.domElement;_.style.display=`block`,_.style.width=`100%`,_.style.height=`100%`,e.appendChild(_);let y=new fe,b=new i(34,1,.5,60),x=new o(0,8.2,13.5),Le=new o(0,0,-2);b.position.copy(x),b.lookAt(Le);let Re=new _e(u),ze=new ge,Be=Re.fromScene(ze,.04);ze.dispose(),Re.dispose(),y.environment=Be.texture;let Ve=new se(`#ffffff`,2);Ve.position.set(-6,10,7);let He=new se(`#6E86FF`,1.5);He.position.set(3,1.6,-14);let S=new le(`#ffffff`,`#000000`,.5);y.add(Ve,He,S);let Ue=new me(`#000000`,12,31);y.fog=Ue;let C=he(20261202),We=v+Ce/Math.sqrt(3),Ge=1.5*We,w=Math.sqrt(3)*We,T=[],Ke=n?-22:-27,qe=9.5;for(let e=-40;e<=40;e++){let t=e*Ge;for(let n=Math.floor(Ke/w)-1;n<=Math.ceil(qe/w);n++){let r=n*w+(Math.abs(e)%2==1?w/2:0);if(r<Ke||r>qe)continue;let i=3+(13.5-r)*.78;if(Math.abs(t)>i)continue;let a=.24*Math.sin(t*.29+1.3)*Math.cos(r*.25-.4)+.16*Math.sin((t+r)*.16+2.1)+.22*C()-.45;T.push({x:t,z:r,h:a,node:!1,mix:C()})}}let E=[],Je=T.map((e,t)=>({c:e,i:t,r:C()})).filter(({c:e})=>e.z>-7.5&&e.z<2.6&&Math.abs(e.x)<1.2+(13.5-e.z)*.4);Je.sort((e,t)=>e.r-t.r);let Ye=[1.33,1.6,2.1].map(e=>{let t=new i(34,e,.5,60);return t.position.copy(x),t.lookAt(Le),t.updateMatrixWorld(),t}),D=new o,Xe=e=>Ye.some(t=>(D.set(e.x,e.h+.62,e.z).project(t),D.x>-.88&&D.x<.02&&D.y>-.28&&D.y<.92));for(let{c:e,i:t}of Je){if(E.length>=12)break;Xe(e)||E.every(t=>Math.hypot(T[t].x-e.x,T[t].z-e.z)>3.3)&&(E.push(t),e.node=!0,e.h+=.62)}let Ze=we(),O={uTime:{value:0},uPointer:{value:new s(0,0,0,0)},uRipples:{value:[new s,new s,new s]},uGlowColor:{value:new m},uNodeColor:{value:new m},uNodeTint:{value:1},uWaveGlow:{value:1},uNodeGlow:{value:1}},k=new ye({color:`#ffffff`,metalness:0,roughness:.45,clearcoat:.6,clearcoatRoughness:.3,dithering:!0});k.onBeforeCompile=e=>{Object.assign(e.uniforms,O),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${Te}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${Ee}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${De}`).replace(`#include <color_fragment>`,`#include <color_fragment>\n${ke}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>\n${Oe}`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>\n${Ae}`)},k.customProgramCacheKey=()=>`tadbee-hive-cells-v3`;let A=new ie(Ze,k,T.length),Qe=new Float32Array(T.length*4),$e=new be;T.forEach((e,t)=>{A.setMatrixAt(t,$e.makeTranslation(e.x,0,e.z)),Qe[t*4]=e.h,Qe[t*4+1]=+!!e.node}),Ze.setAttribute(`aCell`,new ce(Qe,4)),A.instanceMatrix.needsUpdate=!0,A.frustumCulled=!1,y.add(A);let et=e=>new o(T[e].x,T[e].h+.12,T[e].z),tt=[];for(let e of E){let t=E.filter(t=>t!==e).map(t=>({b:t,d:Math.hypot(T[e].x-T[t].x,T[e].z-T[t].z)})).sort((e,t)=>e.d-t.d).slice(0,2);for(let{b:n,d:r}of t)r>7.2||tt.some(([t,r])=>t===e&&r===n||t===n&&r===e)||tt.push([e,n])}let nt=tt.map(([e,t],n)=>{let r=et(e),i=et(t),a=r.clone().add(i).multiplyScalar(.5);a.y+=.55+r.distanceTo(i)*.22;let o=n%2==1,s=new ee(o?i:r,a,o?r:i),c=new te(s,48,.018,5,!1),ne=new Float32Array(c.attributes.position.count).fill(C());return c.setAttribute(`aPhase`,new f(ne,1)),c.deleteAttribute(`normal`),c}),rt=nt.length?ue(nt):new pe;nt.forEach(e=>e.dispose());let j=new r({vertexShader:je,fragmentShader:Me,uniforms:{uColor:{value:new m},uTime:{value:0},uBase:{value:.15},uPulse:{value:.8},uFade:{value:new l(12,29)}},transparent:!0,depthWrite:!1}),it=new ae(rt,j);it.renderOrder=2,y.add(it);let M=new pe;M.setAttribute(`position`,new f(E.flatMap(e=>[T[e].x,T[e].h+.1,T[e].z]),3));let N=new Float32Array(E.length),at=new f(N,1);M.setAttribute(`aBoost`,at);let P=new r({vertexShader:Fe,fragmentShader:Ie,uniforms:{uColor:{value:new m},uAlpha:{value:.5},uPixelRatio:{value:u.getPixelRatio()},uSize:{value:34},uFade:{value:new l(12,29)}},transparent:!0,depthWrite:!1}),ot=new re(M,P);ot.renderOrder=3,ot.frustumCulled=!1,y.add(ot);let st=n?160:280,F=new Float32Array(st*3),I=new Float32Array(st*4);for(let e=0;e<st;e++){let t=h.lerp(-24,9,C()),n=3+(13.5-t)*.7;F[e*3]=(C()*2-1)*n,F[e*3+1]=h.lerp(.2,6.5,C()),F[e*3+2]=t,I[e*4]=h.lerp(.08,.3,C()),I[e*4+1]=C(),I[e*4+2]=h.lerp(.5,1.4,C()),I[e*4+3]=h.lerp(.1,.5,C())}let L=new pe;L.setAttribute(`position`,new f(F,3)),L.setAttribute(`aSeed`,new f(I,4));let R=new r({vertexShader:Ne,fragmentShader:Pe,uniforms:{uColor:{value:new m},uAlpha:{value:.7},uTime:{value:0},uPixelRatio:{value:u.getPixelRatio()},uSize:{value:4.2},uRange:{value:new l(.2,6.5)},uFade:{value:new l(11,28)}},transparent:!0,depthWrite:!1}),ct=new re(L,R);ct.renderOrder=4,ct.frustumCulled=!1,y.add(ct);let lt=new m,ut=new m,dt=new m,ft=new m;function pt(e){let n=e?xe:Se;y.background=new m(n.bg),Ue.color.set(n.bg),u.toneMappingExposure=n.exposure,y.environmentIntensity=n.env,Ve.intensity=n.key,He.intensity=n.rim,S.color.set(n.hemiSky),S.groundColor.set(n.hemiGround),S.intensity=n.hemi,k.roughness=n.roughness,k.clearcoat=n.clearcoat,O.uGlowColor.value.set(n.glow),O.uNodeColor.value.set(e?`#4F6BF5`:`#3E5BF2`),O.uWaveGlow.value=n.waveGlow,O.uNodeGlow.value=n.nodeGlow,O.uNodeTint.value=n.nodeTint,dt.set(n.cellA),ft.set(n.cellB);let r=0;T.forEach((t,i)=>{t.node?lt.copy(ft).lerp(ut.set(n.nodes[r++%n.nodes.length]),e?.32:.22):lt.copy(dt).lerp(ft,t.mix),A.setColorAt(i,lt)}),A.instanceColor&&(A.instanceColor.needsUpdate=!0);let i=n.additive?2:1;j.blending=i,P.blending=i,R.blending=i,j.uniforms.uColor.value.set(n.arc),j.uniforms.uBase.value=n.arcBase,j.uniforms.uPulse.value=n.arcPulse,P.uniforms.uColor.value.set(n.glow),P.uniforms.uAlpha.value=n.haloAlpha,R.uniforms.uColor.value.set(n.particle),R.uniforms.uAlpha.value=n.particleAlpha,(t.still||!K)&&J()}function mt(){let n=Math.max(1,e.clientWidth),r=Math.max(1,e.clientHeight);u.setSize(n,r,!1);let i=n/r;b.aspect=i,b.fov=h.clamp(h.radToDeg(2*Math.atan(Math.tan(h.degToRad(26))/i)),34,62),x.set(0,i<1?9.4:8.2,i<1?14.5:13.5),b.updateProjectionMatrix();let a=u.getPixelRatio();R.uniforms.uPixelRatio.value=a,P.uniforms.uPixelRatio.value=a,(t.still||!K)&&J()}let z=new l(0,0),B=new l(0,0),ht=new a,gt=new ve(new o(0,1,0),-.2),_t=new o,vt=new o(0,0,-4),V=-1e9,H=0,yt={v:0},bt={v:0},xt={v:0},St={v:0},Ct={v:0},wt=e=>{e.pointerType!==`touch`&&(z.set(e.clientX/window.innerWidth*2-1,-(e.clientY/window.innerHeight)*2+1),V=G)},Tt=()=>{V=-1e9};window.addEventListener(`pointermove`,wt,{passive:!0}),document.documentElement.addEventListener(`pointerleave`,Tt);let U=E.map((e,t)=>t);for(let e=U.length-1;e>0;e--){let t=Math.floor(C()*(e+1));[U[e],U[t]]=[U[t],U[e]]}let W=0,Et=.8;function Dt(e){if(!E.length)return;let t=U[W%U.length],n=T[E[t]];O.uRipples.value[W%3].set(n.x,n.z,e,1),N[t]=1,at.needsUpdate=!0,W++}let G=0,K=!1,q=new c;q.connect(document);function J(){u.render(y,b)}let Ot=!1;function kt(){Ot||(Ot=!0,e.classList.add(`ready`))}let At=0,Y=0,X=0,Z=0;function jt(e){if(At+=e,Z>1||At<1||(X+=e,Y++,Y<90&&(X<3||Y<8)))return;let t=X/Y;X=0,Y=0,Z===0&&t>1/42&&u.getPixelRatio()>1?(u.setPixelRatio(1),mt(),Z=1):(Z=2,t>1/24&&Nt())}let Mt=!1;function Nt(){Mt=!0,$(),J()}function Pt(e){q.update(e);let t=q.getDelta();jt(t);let n=Math.min(t,.05);G+=n,Q(n),J(),kt()}function Q(e){O.uTime.value=G,j.uniforms.uTime.value=G,R.uniforms.uTime.value=G,G>=Et&&(Dt(G),Et=G+4.8);let t=!1;for(let n=0;n<N.length;n++)N[n]>.001?(N[n]*=Math.exp(-e*.9),t=!0):N[n]!==0&&(N[n]=0,t=!0);t&&(at.needsUpdate=!0);let n=G-V<2.5;if(e>0){B.x=p(B.x,n?z.x:0,yt,.55,e),B.y=p(B.y,n?z.y:0,bt,.55,e),n&&(ht.setFromCamera(z,b),ht.ray.intersectPlane(gt,_t)&&vt.copy(_t)),H=p(H,+!!n,xt,n?.35:.8,e);let t=O.uPointer.value;t.x=p(t.x,vt.x,St,.22,e),t.y=p(t.y,vt.z,Ct,.22,e),t.w=h.clamp(H,0,1)}b.position.set(x.x+B.x*.7,x.y+B.y*.35,x.z),b.lookAt(Le)}function Ft(){K||t.still||Mt||(K=!0,u.setAnimationLoop(Pt))}function $(){K=!1,u.setAnimationLoop(null)}let It=()=>document.visibilityState===`visible`?Ft():$();document.addEventListener(`visibilitychange`,It);let Lt=e=>{e.preventDefault(),$(),t.onContextLost?.()};_.addEventListener(`webglcontextlost`,Lt);let Rt=new ResizeObserver(mt);Rt.observe(e),pt(t.dark),mt(),t.still?(G=2.4,Dt(.2),Q(0),J(),kt()):u.compileAsync(y,b).catch(()=>{}).finally(()=>{document.visibilityState===`visible`&&Ft()});function zt(){$(),Rt.disconnect(),q.dispose(),document.removeEventListener(`visibilitychange`,It),window.removeEventListener(`pointermove`,wt),document.documentElement.removeEventListener(`pointerleave`,Tt),_.removeEventListener(`webglcontextlost`,Lt),Ze.dispose(),k.dispose(),A.dispose(),rt.dispose(),j.dispose(),M.dispose(),P.dispose(),L.dispose(),R.dispose(),Be.dispose(),u.dispose(),u.getContext().isContextLost()||u.forceContextLoss(),_.remove()}function Bt(e){$(),G=0,Et=.8,W=0,O.uRipples.value.forEach(e=>e.set(0,0,0,0)),N.fill(0),V=-1e9,H=0,B.set(0,0);for(let e of[yt,bt,xt,St,Ct])e.v=0;let t=1/60;for(;G+t<=e;)G+=t,Q(t);Q(0),J(),kt()}return{setTheme:pt,dispose:zt,debug:{renderer:u,scene:y,camera:b,seek:Bt,resume:Ft,time:()=>G,adapt:jt,frozen:()=>Mt}}}var Le=t();function Re(){let e=(0,g.useRef)(null),[t,n]=(0,g.useState)(0);return(0,g.useEffect)(()=>{let t=e.current;if(!t)return;let r=null;try{r=x(t,{dark:!1,still:matchMedia(`(prefers-reduced-motion: reduce)`).matches,onContextLost:()=>window.setTimeout(()=>n(e=>e+1),1e3)})}catch{return}return()=>{r?.dispose()}},[t]),(0,Le.jsx)(`div`,{ref:e,className:`hive-canvas`})}export{Re as default};