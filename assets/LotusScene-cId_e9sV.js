var Be=Object.defineProperty;var ce=c=>{throw TypeError(c)};var $e=(c,t,e)=>t in c?Be(c,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):c[t]=e;var lt=(c,t,e)=>$e(c,typeof t!="symbol"?t+"":t,e),jt=(c,t,e)=>t.has(c)||ce("Cannot "+e);var i=(c,t,e)=>(jt(c,t,"read from private field"),e?e.call(c):t.get(c)),a=(c,t,e)=>t.has(c)?ce("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(c):t.set(c,e),m=(c,t,e,s)=>(jt(c,t,"write to private field"),s?s.call(c,e):t.set(c,e),e),u=(c,t,e)=>(jt(c,t,"access private method"),e);import{d as je,R as qe,V as ae,w as Xe,e as Bt,x as Ye,b as Tt,P as Qe,i as V,A as we,s as he,y as xe,z as Wt,H as Ze,n as Ke,E as Je,g as ye,q as Jt,r as ze,S as ts,p as es,f as ss,D as is,G as le,J as Me,C as ns,k as os,W as rs,m as as}from"./three-DkLiFxVR.js";import{c as O,T as te,g as Pe,b as hs,a as cs,e as ls,t as us,p as ue,f as ms,Q as ds,d as ps}from"./createLeafGeometry-BQSu6_3w.js";import{c as fs}from"./createLeafTexture-DLJ0rtq9.js";import{P as qt}from"./Pond-BGFdL78l.js";import"./index-Bbd47o_R.js";import"./react-CpBKTXw1.js";const S={yaw:.35,pitch:.21,zoom:1,x:0,y:.36,z:0},me=["x","y","z"],vs=.05,gs=1.5,ws=9,xs=6e3;var ut,w,j,q,X,F,mt;class ys{constructor(){lt(this,"camera",new je(38,1,.1,60));a(this,ut,{...S,yaw:-.1,pitch:.15});a(this,w,{...S,yaw:.2,pitch:.15});a(this,j,3);a(this,q,.15);a(this,X,1);a(this,F,1);a(this,mt,-1e9)}get zoom(){return i(this,ut).zoom}setSize(t,e){m(this,X,t),m(this,F,e),this.camera.aspect=t/e,m(this,j,Math.max(3.6,1.22/(.344*this.camera.aspect)))}touch(){m(this,mt,performance.now())}turn(t,e){i(this,w).yaw+=t,i(this,w).pitch=O(i(this,w).pitch+e,vs,gs),this.touch()}turnByPixels(t,e){const s=.0062/Math.sqrt(i(this,w).zoom);this.turn(-t*s,e*s)}zoomBy(t,e=null){const s=i(this,w),n=O(s.zoom*t,1,ws);if(n>s.zoom&&e){const r=1-s.zoom/n;for(const o of me)s[o]+=(e[o]-s[o])*r}else if(n<s.zoom){const r=s.zoom>1?(n-1)/(s.zoom-1):0;for(const o of me)s[o]=S[o]+(s[o]-S[o])*r}s.zoom=n,this.touch()}reset(){const t=Math.round((i(this,w).yaw-S.yaw)/te);Object.assign(i(this,w),S,{yaw:S.yaw+t*te}),this.touch()}faceFront(){i(this,w).yaw=S.yaw,i(this,w).pitch=S.pitch}update({dt:t,timestamp:e,unlocked:s,slow:n,autoTurn:r}){const o=i(this,ut),h=i(this,w);r&&e-i(this,mt)>xs&&h.zoom<1.05&&(h.yaw+=t*.07);const l=1-Math.exp(-t*(n?1.1:9));for(const B in o)o[B]+=(h[B]-o[B])*l;m(this,q,i(this,q)+((s?-.05:.15)-i(this,q))*Math.min(1,t*1.2));const{camera:p}=this,v=Math.cos(o.pitch)*i(this,j);p.position.set(o.x+Math.sin(o.yaw)*v,o.y+Math.sin(o.pitch)*i(this,j),o.z+Math.cos(o.yaw)*v),p.lookAt(o.x,o.y,o.z),p.zoom=o.zoom,p.setViewOffset(i(this,X),i(this,F),0,i(this,F)*i(this,q),i(this,X),i(this,F)),p.updateMatrixWorld()}}ut=new WeakMap,w=new WeakMap,j=new WeakMap,q=new WeakMap,X=new WeakMap,F=new WeakMap,mt=new WeakMap;const zs=14,Ms=new Xe(new Bt(0,1,0),0);var C,dt,Y,Q,T,Ot,ee;class Ps{constructor({camera:t,lotus:e,lilyPads:s}){a(this,T);a(this,C,new qe);a(this,dt,new ae);a(this,Y,1);a(this,Q,1);this.camera=t,this.lotus=e,this.lilyPads=s}setSize(t,e){m(this,Y,t),m(this,Q,e)}pick(t,e){u(this,T,Ot).call(this,t,e);const[s]=i(this,C).intersectObjects(this.lotus.meshes),[n]=i(this,C).intersectObjects(this.lilyPads.meshes);if(s&&(!n||s.distance<n.distance))return{petal:this.lotus.petalOf(s.object),uv:s.uv,point:s.point};if(n)return{pad:this.lilyPads.padOf(n.object),point:n.point};const r=u(this,T,ee).call(this);return r&&{water:!0,point:r}}petalPoint(t,e){var s;return u(this,T,Ot).call(this,t,e),((s=i(this,C).intersectObjects(this.lotus.meshes)[0])==null?void 0:s.point)??null}waterPoint(t,e){return u(this,T,Ot).call(this,t,e),u(this,T,ee).call(this)}flowerPoint(){return this.petalPoint(i(this,Y)/2,i(this,Q)*.45)}}C=new WeakMap,dt=new WeakMap,Y=new WeakMap,Q=new WeakMap,T=new WeakSet,Ot=function(t,e){i(this,dt).set(t/i(this,Y)*2-1,1-e/i(this,Q)*2),i(this,C).setFromCamera(i(this,dt),this.camera)},ee=function(){const t=i(this,C).ray.intersectPlane(Ms,new Bt);return t&&t.distanceTo(this.camera.position)<zs?t:null};const bs=5,Ss=45,As=38,Dt=.14;var y,Z,W,E,pt,Et,d,be,Lt,Se,Ae,se,ie,ke,ne,ft,It,Ut,Ht;class ks{constructor({canvas:t,rig:e,picker:s,lilyPads:n,scene:r}){a(this,d);lt(this,"hovered",null);a(this,y,new Map);a(this,Z,0);a(this,W,0);a(this,E,[0,0]);a(this,pt,new AbortController);a(this,Et,t=>{const{clientX:e,clientY:s,pointerId:n}=t;try{this.canvas.setPointerCapture(n)}catch{}if(this.canvas.toggleAttribute("data-held",!0),i(this,y).set(n,[e,s]),this.rig.touch(),i(this,y).size===2){m(this,W,u(this,d,ie).call(this).gap),this.lilyPads.release();return}m(this,Z,0),m(this,E,[e,s]);const r=this.picker.pick(e,s);r!=null&&r.petal?this.scene.touchPetal(r.petal,r.uv):r!=null&&r.pad?u(this,d,be).call(this,r.pad,e,s):r!=null&&r.water&&(this.scene.disturbWater(r.point,.24),this.scene.splash(r.point,18,1))});a(this,Lt,t=>{const{clientX:e,clientY:s,pointerId:n,pointerType:r}=t,o=i(this,y).get(n);if(!o){r==="mouse"&&u(this,d,Se).call(this,e,s);return}const h=e-o[0],l=s-o[1];i(this,y).set(n,[e,s]),m(this,Z,i(this,Z)+(Math.abs(h)+Math.abs(l))),this.rig.touch(),i(this,y).size===2?u(this,d,ke).call(this):i(this,y).size===1&&u(this,d,Ae).call(this,e,s,h,l)});a(this,ft,t=>{i(this,y).delete(t.pointerId),!i(this,y).size&&(this.lilyPads.release(),this.canvas.toggleAttribute("data-held",!1))});a(this,It,t=>{t.preventDefault();const e=t.deltaY*(t.deltaMode===1?30:1),s=t.ctrlKey?.012:.0022;u(this,d,ne).call(this,Math.exp(-O(e,-120,120)*s),t.clientX,t.clientY)});a(this,Ut,{ArrowLeft:()=>this.rig.turn(-Dt,0),ArrowRight:()=>this.rig.turn(Dt,0),ArrowUp:()=>this.rig.turn(0,Dt),ArrowDown:()=>this.rig.turn(0,-Dt),"+":()=>this.rig.zoomBy(1.3,this.picker.flowerPoint()),"=":()=>this.rig.zoomBy(1.3,this.picker.flowerPoint()),"-":()=>this.rig.zoomBy(1/1.3),0:()=>this.rig.reset()});a(this,Ht,t=>{const e=i(this,Ut)[t.key];e&&(t.preventDefault(),e())});Object.assign(this,{canvas:t,rig:e,picker:s,lilyPads:n,scene:r});const o=(h,l,p)=>t.addEventListener(h,l,{...p,signal:i(this,pt).signal});o("pointerdown",i(this,Et)),o("pointermove",i(this,Lt)),o("pointerup",i(this,ft)),o("pointercancel",i(this,ft)),o("pointerleave",()=>this.hovered=null),o("wheel",i(this,It),{passive:!1}),o("keydown",i(this,Ht))}dispose(){i(this,pt).abort()}}y=new WeakMap,Z=new WeakMap,W=new WeakMap,E=new WeakMap,pt=new WeakMap,Et=new WeakMap,d=new WeakSet,be=function(t,e,s){const n=this.picker.waterPoint(e,s);n&&(this.lilyPads.grab(t,n),this.scene.disturbWater(n,.1))},Lt=new WeakMap,Se=function(t,e){const s=this.picker.pick(t,e);this.hovered=(s==null?void 0:s.petal)??null,this.canvas.style.cursor=s!=null&&s.pad?"move":"",s!=null&&s.water&&u(this,d,se).call(this,t,e,Ss)&&this.scene.disturbWater(s.point,.06)},Ae=function(t,e,s,n){if(this.lilyPads.isDragging){const o=this.picker.waterPoint(t,e);o&&this.lilyPads.dragTo(o);return}if(i(this,Z)>bs&&this.rig.turnByPixels(s,n),!u(this,d,se).call(this,t,e,As))return;const r=this.picker.pick(t,e);r!=null&&r.water&&(this.scene.disturbWater(r.point,.13),this.scene.splash(r.point,5,.65))},se=function(t,e,s){return Math.hypot(t-i(this,E)[0],e-i(this,E)[1])<=s?!1:(m(this,E,[t,e]),!0)},ie=function(){const[t,e]=[...i(this,y).values()];return{gap:Math.hypot(t[0]-e[0],t[1]-e[1]),x:(t[0]+e[0])/2,y:(t[1]+e[1])/2}},ke=function(){const{gap:t,x:e,y:s}=u(this,d,ie).call(this);i(this,W)>0&&t>0&&u(this,d,ne).call(this,t/i(this,W),e,s),m(this,W,t)},ne=function(t,e,s){this.rig.zoomBy(t,t>1?this.picker.petalPoint(e,s):null)},ft=new WeakMap,It=new WeakMap,Ut=new WeakMap,Ht=new WeakMap;const Ts=`uniform sampler2D source;
uniform float strength;
varying vec2 vUv;

void main() {
  gl_FragColor = vec4(texture2D(source, vUv).rgb * strength, 1.);
}
`,Cs=`uniform sampler2D source;
uniform vec2 direction;
uniform float threshold;
varying vec2 vUv;

void main() {
  vec3 c = vec3(0.);
  float sum = 0.;
  for (int i = -8; i <= 8; i++) {
    float f = float(i), w = exp(-f * f * .035);
    c += max(texture2D(source, vUv + direction * f).rgb - threshold, 0.) * w;
    sum += w;
  }
  gl_FragColor = vec4(c / sum / (1. - threshold), 1.);
}
`,de=`varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0., 1.);
}
`,Ds=.36,pe=()=>new xe(4,4,{minFilter:Wt,magFilter:Wt});var L,Nt,I,U,H,K,_t;class Rs{constructor(t){a(this,K);a(this,L,pe());a(this,Nt,new Ye(-1,1,1,-1,0,1));a(this,I,new Tt(new Qe(2,2)));a(this,U,new V({depthTest:!1,depthWrite:!1,uniforms:{source:{value:null},direction:{value:new ae},threshold:{value:0}},vertexShader:de,fragmentShader:Cs}));a(this,H,new V({depthTest:!1,depthWrite:!1,transparent:!0,blending:we,uniforms:{source:{value:null},strength:{value:.6}},vertexShader:de,fragmentShader:Ts}));this.renderer=t,this.input=pe(),this.input.texture.encoding=he,i(this,I).frustumCulled=!1}setSize(t,e){this.input.setSize(t,e),i(this,L).setSize(t,e)}blur(){const{source:t,direction:e,threshold:s}=i(this,U).uniforms;t.value=this.input.texture,s.value=Ds,e.value.set(1.5/this.input.width,0),u(this,K,_t).call(this,i(this,U),i(this,L)),t.value=i(this,L).texture,s.value=0,e.value.set(0,1.5/this.input.height),u(this,K,_t).call(this,i(this,U),this.input)}addToScreen(t){i(this,H).uniforms.source.value=this.input.texture,i(this,H).uniforms.strength.value=t,u(this,K,_t).call(this,i(this,H),null)}dispose(){this.input.dispose(),i(this,L).dispose(),i(this,I).geometry.dispose(),i(this,U).dispose(),i(this,H).dispose()}}L=new WeakMap,Nt=new WeakMap,I=new WeakMap,U=new WeakMap,H=new WeakMap,K=new WeakSet,_t=function(t,e){i(this,I).material=t,this.renderer.setRenderTarget(e),this.renderer.render(i(this,I),i(this,Nt))};const $t=new Bt(-.13,.135,-.98).normalize();function Os(){const c=new Ze(11065578,862754,.5),t=new Ke(14085375,.62);t.position.copy($t).setY(.75);const e=new Je(13497343,.3,3.4,1.6);return e.position.set(0,.75,0),{lights:[c,t,e],lamp:e}}const _s=`varying float vGlow;

void main() {
  float d = length(gl_PointCoord - .5) * 2.;
  gl_FragColor = vec4(vec3(1., .86, .5), (exp(-d * d * 26.) + exp(-d * d * 5.) * .22 * (1. - d)) * vGlow * step(d, 1.));
}
`,Fs=`attribute float seed;
uniform float time, viewHeight, lit;
varying float vGlow;

void main() {
  vec3 p = position + vec3(sin(time * .31 + seed), sin(time * .43 + seed * 1.7) * .5, cos(time * .27 + seed * 1.3)) * .28;
  vec4 m = viewMatrix * vec4(p, 1.);
  vGlow = (.25 + .75 * pow(.5 + .5 * sin(time * 1.1 + seed * 3.), 2.)) * lit;
  gl_PointSize = viewHeight * .035 / -m.z;
  gl_Position = projectionMatrix * m;
}
`;function Ws({time:c,viewHeight:t,lit:e}){const s=Pe.fireflies,n=new Float32Array(s*3),r=new Float32Array(s);for(let l=0;l<s;l++){const p=l*2.4,v=.5+3.2*Math.sqrt(l/s);n.set([Math.cos(p)*v,.15+l*.37%1*1.3,Math.sin(p)*v],l*3),r[l]=l*7.3}const o=new ye;o.setAttribute("position",new Jt(n,3)),o.setAttribute("seed",new Jt(r,1));const h=new ze(o,new V({uniforms:{time:c,viewHeight:t,lit:e},transparent:!0,depthWrite:!1,blending:we,vertexShader:Fs,fragmentShader:_s}));return h.frustumCulled=!1,h.renderOrder=9,h}const Es=`varying vec3 vDir;

float random(vec3 p) {
  return fract(sin(dot(p, vec3(12.9, 78.2, 37.7))) * 43758.5);
}

void main() {
  vec3 n = normalize(vDir), c = sky(n);
  // Twinkling stars, one per lucky cell of a grid
  vec3 cell = floor(n * 150.), f = fract(n * 150.) - .5;
  float s = random(cell);
  if (n.y > .09 && s > .9965)
    c += vec3(.8, .92, 1.) * smoothstep(.34, 0., length(f)) * (.55 + .45 * sin(time * 1.6 + s * 9000.)) * smoothstep(.09, .2, n.y);
  gl_FragColor = vec4(c, 1.);
}
`,Ls=`varying vec3 vDir;

void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}
`,Te=`// Night sky for a direction d: gradient, moon with halo, far hills.
// Shared by the sky dome and by the reflections in the water.
uniform vec3 moonDir;
uniform float time;

vec3 sky(vec3 d) {
  float y = max(d.y, 0.);
  vec3 c = mix(vec3(.12, .27, .33), vec3(.012, .04, .08), smoothstep(0., .5, y));
  float m = max(dot(d, moonDir), 0.);
  c += vec3(.62, .78, .86) * (pow(m, 14.) * .16 + pow(m, 220.) * .35);
  c = mix(c, vec3(.97, .98, .93), smoothstep(.99935, .9995, m));
  float a = atan(d.x, d.z);
  float hills = .05 + .018 * sin(a * 3. + .6) + .011 * sin(a * 8. + 2.) + .006 * sin(a * 21.) + .004 * sin(a * 47. + 1.);
  vec3 far = mix(vec3(.10, .22, .27), vec3(.022, .06, .075), smoothstep(0., .05, y));
  return mix(far, c, smoothstep(hills - .003, hills + .004, y));
}
`;function Is(c){return new Tt(new ts(40,48,24),new V({side:es,depthWrite:!1,uniforms:{moonDir:{value:$t},time:c},vertexShader:Ls,fragmentShader:Te+Es}))}const Us=`void main() {
  vec2 q = gl_PointCoord - .5;
  float d = length(q) * 2.;
  if (d > 1.) discard;
  float shine = smoothstep(.45, 0., length(q - vec2(-.14, -.16)) * 2.);
  gl_FragColor = vec4(mix(vec3(.35, .62, .7), vec3(1.), shine), (.35 + .65 * shine) * smoothstep(1., .75, d));
}
`,Hs=`uniform float viewHeight;

void main() {
  vec4 m = viewMatrix * vec4(position, 1.);
  gl_PointSize = viewHeight * .03 / -m.z;
  gl_Position = projectionMatrix * m;
}
`,Xt=90,Ns=3.2,fe=-9;var J,vt,tt;class Gs{constructor(t){a(this,J,new Float32Array(Xt*3).fill(fe));a(this,vt,new Float32Array(Xt*3));a(this,tt,0);const e=new ye;e.setAttribute("position",new Jt(i(this,J),3)),this.points=new ze(e,new V({uniforms:{viewHeight:t},transparent:!0,depthWrite:!1,vertexShader:Hs,fragmentShader:Us})),this.points.frustumCulled=!1,this.points.renderOrder=8}splash(t,e,s,n){for(let r=0;r<s;r++){const o=r*2.4+Math.random(),h=(.12+Math.random()*.3)*n,l=i(this,tt)*3;i(this,J).set([t+Math.cos(o)*.03,.01,e+Math.sin(o)*.03],l),i(this,vt).set([Math.cos(o)*h,(.65+Math.random()*.8)*n,Math.sin(o)*h],l),m(this,tt,(i(this,tt)+1)%Xt)}}update(t){const e=i(this,J),s=i(this,vt);for(let n=1;n<e.length;n+=3)if(!(e[n]<-1)){s[n]-=Ns*t;for(let r=n-1;r<=n+1;r++)e[r]+=s[r]*t;e[n]<0&&(e[n]=fe)}this.points.geometry.attributes.position.needsUpdate=!0}}J=new WeakMap,vt=new WeakMap,tt=new WeakMap;const Vs=[[.98,.75,.46],[-1.05,.62,.42],[.35,-1.2,.5],[-.95,-.75,.36],[1.5,-.45,.34],[-.2,1.45,.33],[-1.85,-.1,.28],[1.95,.6,.24],[-1.5,1.4,.26]],ve=3.1;function Bs(c){const t=fs(c);return new ss({map:t,bumpMap:t,bumpScale:.006,roughness:.6,metalness:0,side:is})}var x,et,gt,g,Ce,De,Re,Oe,_e,Fe;class $s{constructor({reducedMotion:t,onWake:e}){a(this,g);a(this,x,null);a(this,et);a(this,gt);m(this,et,t),m(this,gt,e);const s=[0,.5,1].map(Bs);this.pads=Vs.map(([n,r,o],h)=>({mesh:new Tt(hs(o,h),s[h%3]),x:n,z:r,radius:o,vx:0,vz:0,angle:h*1.9+.6,spin:0,rock:0,phase:h*2.3,sinceWake:0})),this.meshes=this.pads.map(n=>n.mesh)}padOf(t){return this.pads.find(e=>e.mesh===t)}get isDragging(){return i(this,x)!==null}grab(t,e){m(this,x,{pad:t,offsetX:t.x-e.x,offsetZ:t.z-e.z,x:t.x,z:t.z}),t.rock=.09}dragTo(t){i(this,x).x=t.x+i(this,x).offsetX,i(this,x).z=t.z+i(this,x).offsetZ}release(){m(this,x,null)}push(t,e,s){for(const n of this.pads){const r=n.x-t,o=n.z-e,h=Math.hypot(r,o)+.05,l=s*1.5/(1+h*h*5);n.vx+=r/h*l,n.vz+=o/h*l,n.rock=Math.min(.12,n.rock+s*.35/(1+h*2))}}update(t,e){for(const s of this.pads)u(this,g,Ce).call(this,s,t),u(this,g,De).call(this,s,t),u(this,g,Re).call(this,s,t),u(this,g,Oe).call(this,s,t,e),u(this,g,_e).call(this,s,t),u(this,g,Fe).call(this,s,e)}}x=new WeakMap,et=new WeakMap,gt=new WeakMap,g=new WeakSet,Ce=function(t,e){var n;if(((n=i(this,x))==null?void 0:n.pad)!==t)return;const s=Math.min(1,e*10);t.vx+=(O((i(this,x).x-t.x)*9,-4,4)-t.vx)*s,t.vz+=(O((i(this,x).z-t.z)*9,-4,4)-t.vz)*s},De=function(t,e){const s=Math.hypot(t.x,t.z)||.01,n=.22+t.radius*.85;let r=0;s<n?r=(n-s)*14*e:s>ve&&(r=-(s-ve)*5*e),t.vx+=t.x/s*r,t.vz+=t.z/s*r},Re=function(t,e){for(const s of this.pads){if(s===t)continue;const n=t.x-s.x,r=t.z-s.z,o=Math.hypot(n,r)||.01,h=(t.radius+s.radius)*.97-o;if(h<=0)continue;const l=h*16*e;t.vx+=n/o*l,t.vz+=r/o*l,t.spin+=h*e*1.5}},Oe=function(t,e,s){i(this,et)||(t.vx+=Math.sin(s*.23+t.phase)*.006*e,t.vz+=Math.cos(s*.19+t.phase)*.006*e);const n=Math.exp(-e*1.3);t.vx*=n,t.vz*=n,t.spin=(t.spin+(t.vx*.12-t.vz*.08)*e)*n,t.x+=t.vx*e,t.z+=t.vz*e,t.angle+=t.spin*e,t.rock*=Math.exp(-e*.9)},_e=function(t,e){const s=Math.hypot(t.vx,t.vz);if(t.sinceWake+=s*e,t.sinceWake<=.2||s<=.12)return;t.sinceWake=0;const n=t.radius*.7/s;i(this,gt).call(this,t.x-t.vx*n,t.z-t.vz*n,Math.min(.16,s*.12))},Fe=function(t,e){const s=i(this,et)?0:1;t.mesh.position.set(t.x,.022+Math.sin(e*.9+t.phase)*.004*s,t.z),t.mesh.rotation.set(Math.sin(e*3.1+t.phase)*t.rock+Math.sin(e*.8+t.phase)*.008*s+t.vz*.05,t.angle,Math.cos(e*2.7+t.phase)*t.rock-t.vx*.05,"XZY")};const js=`uniform sampler2D map;
uniform vec3 moonDir;
uniform vec4 hit; // uv of the last touch, its time, its strength
uniform float time, phase, warm;
varying vec2 vUv;
varying vec3 vNormal, vPos;

void main() {
  vec4 t = texture2D(map, vUv);
  vec3 N = normalize(vNormal), E = normalize(cameraPosition - vPos);
  float moon = max(dot(N, normalize(moonDir + vec3(0, .6, 0))), 0.);
  float rim = pow(1. - abs(dot(N, E)), 2.5);
  float heart = exp(-dot(vPos, vPos) * 1.1);
  float light = .92 + .4 * moon + .35 * rim + .05 * sin(time * 1.1 + phase) + warm * .3;
  // A ring of light runs out from the touched spot
  float age = time - hit.z, d = distance(vUv * vec2(1., 2.), hit.xy * vec2(1., 2.));
  light += hit.w * (exp(-pow((d - age * .9) * 5., 2.)) * 1.1 + exp(-d * d * 9.) * .8) * exp(-age * 1.3);
  vec3 c = t.rgb * light * mix(vec3(.86, .96, 1.), vec3(1., .93, .74), heart * .75);
  gl_FragColor = vec4(c, t.a);
}
`,qs=`varying vec2 vUv;
varying vec3 vNormal, vPos;

void main() {
  vUv = uv;
  vNormal = normalize(mat3(modelMatrix) * normal);
  vec4 w = modelMatrix * vec4(position, 1.);
  vPos = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,Xs=[{count:9,length:1.08,width:.25,baseAngle:95,tipAngle:62,twist:0},{count:9,length:1.04,width:.26,baseAngle:79,tipAngle:40,twist:.5},{count:8,length:.97,width:.25,baseAngle:62,tipAngle:26,twist:0},{count:8,length:.85,width:.23,baseAngle:46,tipAngle:16,twist:.5},{count:6,length:.66,width:.2,baseAngle:33,tipAngle:9,twist:.1}];var wt,D,xt,Gt,We;class Ys{constructor({time:t,textures:e,reducedMotion:s}){a(this,Gt);lt(this,"group",new le);lt(this,"petals",[]);a(this,wt,cs());a(this,D,0);a(this,xt);m(this,xt,s),Xs.forEach((n,r)=>u(this,Gt,We).call(this,n,r,t,e)),this.group.add(i(this,wt).group),this.meshes=this.petals.map(n=>n.mesh)}petalOf(t){return this.petals.find(e=>e.mesh===t)}touch(t,e,s){t.mesh.material.uniforms.hit.value.set(e.x,e.y,s,1),t.nodVelocity+=.9}rock(t,e,s){m(this,D,Math.min(1,i(this,D)+s*2/(1+Math.hypot(t,e)*2)))}update({dt:t,now:e,openness:s,hovered:n}){const r=i(this,xt);i(this,wt).update(s),m(this,D,i(this,D)*Math.exp(-t*.8)),r||this.group.rotation.set(Math.sin(e*2.1)*.02*i(this,D)+Math.sin(e*.6)*.006,0,Math.cos(e*1.8)*.02*i(this,D)+Math.cos(e*.5)*.006);for(const o of this.petals){const h=O(s*1.3-o.ring*.07,0,1),l=h*(2-h);o.nodVelocity+=(-o.nod*38-o.nodVelocity*3.2)*t,o.nod+=o.nodVelocity*t,o.warmth+=((n===o?1:0)-o.warmth)*Math.min(1,t*7);const p=r?0:Math.sin(e*.8+o.phase)*.011;o.mesh.material.uniforms.warm.value=o.warmth,o.mesh.rotation.x=-o.closedAngle*(1-l)+(o.lean+p)*l+o.nod*.14,o.mesh.scale.setScalar(.62+.38*l)}}sortPetals(t){this.group.updateMatrixWorld(!0);for(const{mesh:e,middle:s}of this.petals)e.localToWorld(s.copy(e.geometry.userData.middle)),e.renderOrder=-s.distanceTo(t.position)}}wt=new WeakMap,D=new WeakMap,xt=new WeakMap,Gt=new WeakSet,We=function(t,e,s,n){const r=ls(t);for(let o=0;o<t.count;o++){const h=this.petals.length,l=new V({vertexShader:qs,fragmentShader:js,transparent:!0,depthWrite:!1,uniforms:{map:{value:n.forPetal(h)},moonDir:{value:$t},hit:{value:new Me(0,0,-99,0)},phase:{value:h*1.7},warm:{value:0},time:s}}),p=new Tt(r,l);p.position.z=.05;const v=new le;v.rotation.y=(o+t.twist+Math.sin(h*5)*.09)/t.count*te,v.position.y=.07+e*.012,v.add(p),this.group.add(v),this.petals.push({mesh:p,ring:e,closedAngle:us((t.baseAngle+t.tipAngle)/2+7+e*1.5),phase:h*1.7,lean:Math.sin(h*3.1)*.045,nod:0,nodVelocity:0,warmth:0,middle:new Bt})}};const Qs=`uniform sampler2D reflection;
uniform vec2 resolution;
uniform vec4 ripples[RIPPLE_COUNT]; // x, z, start time, strength
uniform float lit;
varying vec3 vPos;

void main() {
  vec2 g = vec2(0.), x = vPos.xz;
  vec3 V = cameraPosition - vPos;
  float far = length(V);
  V /= far;

  // Slope of the wind waves
  float f = 2.6, a = .026, an = .4;
  for (int i = 0; i < 7; i++) {
    vec2 d = vec2(cos(an), sin(an));
    x += g * .16;
    g += d * a * cos(dot(x, d) * f + time * (.5 + sqrt(f) * .42) + float(i) * 1.9) / (1. + far * f * .02);
    f *= 1.63;
    a *= .86;
    an += 2.1;
  }

  // Slope of the touch ripples
  for (int i = 0; i < RIPPLE_COUNT; i++) {
    vec2 d = vPos.xz - ripples[i].xy;
    float r = length(d) + 1e-4, t = time - ripples[i].z;
    if (t < 5.) {
      float k = (r - t * .6) * 4.2;
      g += d / r * ripples[i].w * exp(-k * k - t * .75) * cos(r * 34. - t * 19.);
    }
  }

  vec3 N = normalize(vec3(-g.x, 1., -g.y)), Q = reflect(-V, N);
  Q.y = abs(Q.y);
  vec3 Z = normalize(vec3(Q.x, Q.y + .1, Q.z));
  float fresnel = .06 + .94 * pow(1. - max(dot(N, V), 0.), 4.);

  vec4 m = texture2D(reflection, gl_FragCoord.xy / resolution + N.xz * vec2(.32, .42) / (1. + far * .12));
  vec3 s = sky(Z) * .9, c = vec3(.006, .045, .06) + vec3(.0, .03, .03) * max(dot(N, V), 0.);
  c = mix(c, s, fresnel);
  c = mix(c, m.rgb / max(m.a, .001), m.a * (.42 + .4 * fresnel));

  // Light of the flower in the water, moon glitter, wave crests
  float rr = length(vPos.xz);
  c += vec3(.16, .42, .48) * lit * exp(-rr * rr * .55) * (.28 + g.x * 1.6 + g.y * 1.6);
  c += vec3(.9, .97, 1.) * pow(max(dot(normalize(Q), moonDir), 0.), 700.) * .75;
  c += vec3(.35, .5, .55) * clamp((g.x + g.y) * .5, 0., 1.) * .25;

  // Melt into the horizon
  c = mix(c, sky(normalize(vec3(-V.x, .004, -V.z))), smoothstep(9., 34., far));
  gl_FragColor = vec4(c, 1.);
}
`,Zs=`varying vec3 vPos;

void main() {
  vPos = (modelMatrix * vec4(position, 1.)).xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.);
}
`,Yt=14;var yt,st;class Ks{constructor(t){a(this,yt,Array.from({length:Yt},()=>new Me(0,0,-99,0)));a(this,st,0);this.reflection=new xe(4,4,{minFilter:Wt,magFilter:Wt}),this.reflection.texture.encoding=he,this.uniforms={reflection:{value:this.reflection.texture},resolution:{value:new ae},moonDir:{value:$t},ripples:{value:i(this,yt)},lit:{value:0},time:t},this.mesh=new Tt(new ns(38,64).rotateX(-Math.PI/2),new V({defines:{RIPPLE_COUNT:Yt},uniforms:this.uniforms,vertexShader:Zs,fragmentShader:Te+Qs}))}addRipple(t,e,s){i(this,yt)[i(this,st)].set(t,e,this.uniforms.time.value,s),m(this,st,(i(this,st)+1)%Yt)}setResolution(t,e){this.uniforms.resolution.value.set(t,e)}dispose(){this.reflection.dispose()}}yt=new WeakMap,st=new WeakMap;const Qt=10,Zt=19,A=Pe.petalTextureWidth,b=A*2,ge=A*ms,Rt=32;function Kt(c,t){const e=document.createElement("canvas");return e.width=c,e.height=t,e}var N,k,zt,Mt,it,nt,Pt,ot,M,oe,re,Ee,Le;class Js{constructor(t){a(this,M);a(this,N,Kt(A,b));a(this,k,Kt(A/8,b/8));a(this,zt,`600 ${Rt}px ${getComputedStyle(document.body).fontFamily}`);a(this,Mt,[]);a(this,it,0);a(this,nt,0);a(this,Pt,!1);a(this,ot,()=>{i(this,Pt)||(clearTimeout(i(this,nt)),m(this,nt,setTimeout(()=>u(this,M,oe).call(this),300)))});var e,s;this.textures=Array.from({length:Qt},()=>{const n=new os(Kt(A,b));return n.anisotropy=t,n}),u(this,M,oe).call(this),document.fonts.ready.then(i(this,ot)),(s=(e=document.fonts).addEventListener)==null||s.call(e,"loadingdone",i(this,ot))}forPetal(t){return this.textures[t*3%Qt]}dispose(){var t,e;m(this,Pt,!0),clearTimeout(i(this,it)),clearTimeout(i(this,nt)),(e=(t=document.fonts).removeEventListener)==null||e.call(t,"loadingdone",i(this,ot));for(const s of this.textures)s.dispose()}}N=new WeakMap,k=new WeakMap,zt=new WeakMap,Mt=new WeakMap,it=new WeakMap,nt=new WeakMap,Pt=new WeakMap,ot=new WeakMap,M=new WeakSet,oe=function(){const t=i(this,N).getContext("2d");t.font=i(this,zt),m(this,Mt,qt.map(e=>t.measureText(e).width/Rt)),u(this,M,re).call(this,0)},re=function(t){clearTimeout(i(this,it)),!(t>=Qt)&&(u(this,M,Ee).call(this,t),u(this,M,Le).call(this,this.textures[t]),m(this,it,setTimeout(()=>u(this,M,re).call(this,t+1),30)))},Ee=function(t){const e=i(this,N).getContext("2d"),s=(r,o)=>A/2+r*ge*ue(o);let n=t*37;e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,A,b),e.font=i(this,zt),e.textAlign="center",e.textBaseline="middle";for(let r=0;r<Zt;r++){const o=((r+.5)/Zt*2-1)*.965,h=v=>2*ge*ue(v)/Zt*1.08;let l=.05+.012*(r%4),p=0;for(;l<.985;){const v=n*83%qt.length,B=Ct=>i(this,Mt)[v]*Ct/b;let _=h(Math.min(l+.04,.95));for(let Ct=0;Ct<2;Ct++)_=h(Math.min(l+B(_)/2,.97));const ct=l+B(_);if(_<5){l+=.012;continue}if(ct>.993){if(n++,++p>40)break;continue}const $=(l+ct)/2;e.fillStyle=$<.3?`rgb(${225+$*95|0},${238+$*50|0},${170+$*270|0})`:"#fbfeff",e.save(),e.translate(s(o,$),b*(1-$)),e.rotate(Math.atan2(-(ct-l)*b,s(o,ct)-s(o,l))),e.scale(_/Rt,_/Rt),e.fillText(qt[v],0,0),e.restore(),n++,l=ct+_*.16/b}}},Le=function(t){const e=i(this,k).getContext("2d");e.clearRect(0,0,i(this,k).width,i(this,k).height),e.drawImage(i(this,N),0,0,i(this,k).width,i(this,k).height);const s=t.image.getContext("2d");s.globalCompositeOperation="copy",s.fillStyle="rgba(9,46,60,.6)",s.fillRect(0,0,A,b),s.globalCompositeOperation="source-over",s.globalAlpha=.42,s.drawImage(i(this,k),0,0,A,b),s.globalAlpha=1,s.drawImage(i(this,N),0,0),t.needsUpdate=!0};const ti=5200,ei=.05;var G,bt,St,Vt,At,R,kt,P,z,rt,f,Ie,Ue,at,ht,He,Ne,Ge,Ve,Ft;class ci{constructor({canvas:t,container:e,reducedMotion:s}){a(this,f);a(this,G,{value:0});a(this,bt,{value:600});a(this,St,new ds);a(this,Vt,performance.now());a(this,At,performance.now());a(this,R,0);a(this,kt,0);a(this,P,0);a(this,z,null);a(this,rt,0);a(this,at,()=>{const t=this.container.clientWidth||1,e=this.container.clientHeight||1,{pixelRatio:s}=i(this,St),n=Math.round(t*s),r=Math.round(e*s);this.renderer.setPixelRatio(s),this.renderer.setSize(t,e,!1),this.water.reflection.setSize(n>>1||1,r>>1||1),this.glowPass.setSize(n>>2||1,r>>2||1),i(this,bt).value=r,this.rig.setSize(t,e),this.picker.setSize(t,e),this.screen={width:t*s,height:e*s}});a(this,ht,t=>{const e=t-i(this,At);m(this,At,t),i(this,St).measure(e)&&i(this,at).call(this),u(this,f,He).call(this,t,O(e/1e3,0,ei)),u(this,f,Ge).call(this),m(this,R,requestAnimationFrame(i(this,ht)))});this.container=e,this.reducedMotion=s,this.renderer=new rs({canvas:t,antialias:!0}),this.renderer.outputEncoding=he,this.renderer.autoClear=!1,this.renderer.setClearColor(0,0),u(this,f,Ie).call(this),u(this,f,Ue).call(this,t),i(this,at).call(this),this.resizeObserver=new ResizeObserver(i(this,at)),this.resizeObserver.observe(e),m(this,R,requestAnimationFrame(i(this,ht)))}setAnticipation(t){m(this,kt,t*.018)}bloom(){i(this,z)??m(this,z,{startedAt:performance.now(),from:i(this,P)})}zoomIn(){this.rig.zoomBy(1.5,this.picker.flowerPoint())}zoomOut(){this.rig.zoomBy(1/1.5)}resetView(){this.rig.reset()}setPaused(t){cancelAnimationFrame(i(this,R)),t||m(this,R,requestAnimationFrame(i(this,ht)))}dispose(){cancelAnimationFrame(i(this,R)),this.resizeObserver.disconnect(),this.controls.dispose(),this.petalTextures.dispose(),this.water.dispose(),this.glowPass.dispose(),ps(this.scene),this.renderer.dispose()}touchPetal(t,e){this.lotus.touch(t,e,i(this,G).value),m(this,rt,1.6)}disturbWater({x:t,z:e},s){this.water.addRipple(t,e,s),this.lilyPads.push(t,e,s),this.lotus.rock(t,e,s)}splash({x:t,z:e},s,n){this.droplets.splash(t,e,s,n)}}G=new WeakMap,bt=new WeakMap,St=new WeakMap,Vt=new WeakMap,At=new WeakMap,R=new WeakMap,kt=new WeakMap,P=new WeakMap,z=new WeakMap,rt=new WeakMap,f=new WeakSet,Ie=function(){const t=i(this,G),e=i(this,bt),{reducedMotion:s}=this;this.scene=new as;const{lights:n,lamp:r}=Os();this.lamp=r,this.sky=Is(t),this.petalTextures=new Js(this.renderer.capabilities.getMaxAnisotropy()),this.lotus=new Ys({time:t,textures:this.petalTextures,reducedMotion:s}),this.water=new Ks(t),this.droplets=new Gs(e),this.lilyPads=new $s({reducedMotion:s,onWake:(o,h,l)=>this.water.addRipple(o,h,l)}),this.fireflies=Ws({time:t,viewHeight:e,lit:this.water.uniforms.lit}),this.glowPass=new Rs(this.renderer),this.unreflected=[this.sky,this.water.mesh,this.droplets.points,...this.lilyPads.meshes,this.fireflies],this.scene.add(...n,this.lotus.group,...this.unreflected)},Ue=function(t){const{lotus:e,lilyPads:s}=this;this.rig=new ys,this.picker=new Ps({camera:this.rig.camera,lotus:e,lilyPads:s}),this.controls=new ks({canvas:t,rig:this.rig,picker:this.picker,lilyPads:s,scene:this})},at=new WeakMap,ht=new WeakMap,He=function(t,e){const s=(t-i(this,Vt))/1e3;i(this,G).value=s;const n=i(this,z)?t-i(this,z).startedAt:-1;u(this,f,Ne).call(this,n,e),m(this,rt,i(this,rt)*Math.exp(-e*.75)),this.water.uniforms.lit.value=.35+.65*i(this,P)+i(this,rt),this.lamp.intensity=.1+.22*i(this,P),this.droplets.update(e),this.lotus.update({dt:e,now:s,openness:i(this,P),hovered:this.controls.hovered}),this.lilyPads.update(e,s),i(this,z)&&n<300&&this.rig.faceFront(),this.rig.update({dt:e,timestamp:t,unlocked:i(this,z)!==null,slow:i(this,z)!==null&&n<5e3,autoTurn:!this.reducedMotion}),this.lotus.sortPetals(this.rig.camera)},Ne=function(t,e){if(!i(this,z)){m(this,P,i(this,P)+(i(this,kt)-i(this,P))*Math.min(1,e*1.6));return}const s=this.reducedMotion?1:O(t/ti,0,1);m(this,P,i(this,z).from+(1-i(this,z).from)*(s*s*(3-2*s)))},Ge=function(){u(this,f,Ve).call(this);const{input:t}=this.glowPass;this.water.setResolution(t.width,t.height),u(this,f,Ft).call(this,t),this.glowPass.blur(),this.water.setResolution(this.screen.width,this.screen.height),u(this,f,Ft).call(this,null);const e=.5+.4*i(this,P)+.06*Math.sin(i(this,G).value*1.2);this.glowPass.addToScreen(e/(1+(this.rig.zoom-1)*.25))},Ve=function(){for(const t of this.unreflected)t.visible=!1;this.lotus.group.scale.y=-1,u(this,f,Ft).call(this,this.water.reflection),this.lotus.group.scale.y=1;for(const t of this.unreflected)t.visible=!0},Ft=function(t){this.renderer.setRenderTarget(t),this.renderer.clear(),this.renderer.render(this.scene,this.rig.camera)};export{ci as LotusScene};
