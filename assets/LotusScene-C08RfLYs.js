var Ze=Object.defineProperty;var pe=l=>{throw TypeError(l)};var Ke=(l,t,e)=>t in l?Ze(l,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):l[t]=e;var pt=(l,t,e)=>Ke(l,typeof t!="symbol"?t+"":t,e),Zt=(l,t,e)=>t.has(l)||pe("Cannot "+e);var i=(l,t,e)=>(Zt(l,t,"read from private field"),e?e.call(l):t.get(l)),a=(l,t,e)=>t.has(l)?pe("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(l):t.set(l,e),m=(l,t,e,s)=>(Zt(l,t,"write to private field"),s?s.call(l,e):t.set(l,e),e),u=(l,t,e)=>(Zt(l,t,"access private method"),e);import{f as Je,e as ts,V as me,p as es,g as Xt,q as ss,b as _t,P as is,k as X,A as Se,s as Yt,r as be,t as Nt,H as ns,o as os,u as rs,i as de,v as oe,w as Ae,S as as,x as hs,C as Te,F as fe,h as cs,D as ls,G as ve,y as ke,c as us,W as ms,n as ds}from"./three-CGbWvE6j.js";import{c as I,T as ft,e as Ce,b as ps,a as fs,t as vs,p as ge,f as gs,Q as ws,d as xs}from"./createPetalGeometry-DnfqW1MF.js";import{P as Kt}from"./index-BF-HgbdX.js";import"./react-CpBKTXw1.js";const R={yaw:.35,pitch:.21,zoom:1,x:0,y:.36,z:0},we=["x","y","z"],ys=.05,Ms=1.5,zs=9,Ps=6e3;var vt,M,Z,K,J,N,gt;class Ss{constructor(){pt(this,"camera",new Je(38,1,.1,60));a(this,vt,{...R,yaw:-.1,pitch:.15});a(this,M,{...R,yaw:.2,pitch:.15});a(this,Z,3);a(this,K,.15);a(this,J,1);a(this,N,1);a(this,gt,-1e9)}get zoom(){return i(this,vt).zoom}setSize(t,e){m(this,J,t),m(this,N,e),this.camera.aspect=t/e,m(this,Z,Math.max(3.6,1.22/(.344*this.camera.aspect)))}touch(){m(this,gt,performance.now())}turn(t,e){i(this,M).yaw+=t,i(this,M).pitch=I(i(this,M).pitch+e,ys,Ms),this.touch()}turnByPixels(t,e){const s=.0062/Math.sqrt(i(this,M).zoom);this.turn(-t*s,e*s)}zoomBy(t,e=null){const s=i(this,M),n=I(s.zoom*t,1,zs);if(n>s.zoom&&e){const r=1-s.zoom/n;for(const o of we)s[o]+=(e[o]-s[o])*r}else if(n<s.zoom){const r=s.zoom>1?(n-1)/(s.zoom-1):0;for(const o of we)s[o]=R[o]+(s[o]-R[o])*r}s.zoom=n,this.touch()}reset(){const t=Math.round((i(this,M).yaw-R.yaw)/ft);Object.assign(i(this,M),R,{yaw:R.yaw+t*ft}),this.touch()}faceFront(){i(this,M).yaw=R.yaw,i(this,M).pitch=R.pitch}update({dt:t,timestamp:e,unlocked:s,slow:n,autoTurn:r}){const o=i(this,vt),h=i(this,M);r&&e-i(this,gt)>Ps&&h.zoom<1.05&&(h.yaw+=t*.07);const c=1-Math.exp(-t*(n?1.1:9));for(const w in o)o[w]+=(h[w]-o[w])*c;m(this,K,i(this,K)+((s?-.05:.15)-i(this,K))*Math.min(1,t*1.2));const{camera:d}=this,p=Math.cos(o.pitch)*i(this,Z);d.position.set(o.x+Math.sin(o.yaw)*p,o.y+Math.sin(o.pitch)*i(this,Z),o.z+Math.cos(o.yaw)*p),d.lookAt(o.x,o.y,o.z),d.zoom=o.zoom,d.setViewOffset(i(this,J),i(this,N),0,i(this,N)*i(this,K),i(this,J),i(this,N)),d.updateMatrixWorld()}}vt=new WeakMap,M=new WeakMap,Z=new WeakMap,K=new WeakMap,J=new WeakMap,N=new WeakMap,gt=new WeakMap;const bs=14,As=new es(new Xt(0,1,0),0);var E,wt,tt,et,_,Wt,re;class Ts{constructor({camera:t,lotus:e,lilyPads:s}){a(this,_);a(this,E,new ts);a(this,wt,new me);a(this,tt,1);a(this,et,1);this.camera=t,this.lotus=e,this.lilyPads=s}setSize(t,e){m(this,tt,t),m(this,et,e)}pick(t,e){u(this,_,Wt).call(this,t,e);const[s]=i(this,E).intersectObjects(this.lotus.meshes),[n]=i(this,E).intersectObjects(this.lilyPads.meshes);if(s&&(!n||s.distance<n.distance))return{petal:this.lotus.petalOf(s.object),uv:s.uv,point:s.point};if(n)return{pad:this.lilyPads.padOf(n.object),point:n.point};const r=u(this,_,re).call(this);return r&&{water:!0,point:r}}petalPoint(t,e){var s;return u(this,_,Wt).call(this,t,e),((s=i(this,E).intersectObjects(this.lotus.meshes)[0])==null?void 0:s.point)??null}waterPoint(t,e){return u(this,_,Wt).call(this,t,e),u(this,_,re).call(this)}flowerPoint(){return this.petalPoint(i(this,tt)/2,i(this,et)*.45)}}E=new WeakMap,wt=new WeakMap,tt=new WeakMap,et=new WeakMap,_=new WeakSet,Wt=function(t,e){i(this,wt).set(t/i(this,tt)*2-1,1-e/i(this,et)*2),i(this,E).setFromCamera(i(this,wt),this.camera)},re=function(){const t=i(this,E).ray.intersectPlane(As,new Xt);return t&&t.distanceTo(this.camera.position)<bs?t:null};const ks=5,Cs=45,Rs=38,Et=.14;var b,st,U,H,xt,Ut,f,Re,Ht,De,Oe,ae,he,_e,ce,yt,Gt,Vt,$t;class Ds{constructor({canvas:t,rig:e,picker:s,lilyPads:n,scene:r}){a(this,f);pt(this,"hovered",null);a(this,b,new Map);a(this,st,0);a(this,U,0);a(this,H,[0,0]);a(this,xt,new AbortController);a(this,Ut,t=>{const{clientX:e,clientY:s,pointerId:n}=t;try{this.canvas.setPointerCapture(n)}catch{}if(this.canvas.toggleAttribute("data-held",!0),i(this,b).set(n,[e,s]),this.rig.touch(),i(this,b).size===2){m(this,U,u(this,f,he).call(this).gap),this.lilyPads.release();return}m(this,st,0),m(this,H,[e,s]);const r=this.picker.pick(e,s);r!=null&&r.petal?this.scene.touchPetal(r.petal,r.uv):r!=null&&r.pad?u(this,f,Re).call(this,r.pad,e,s):r!=null&&r.water&&(this.scene.disturbWater(r.point,.24),this.scene.splash(r.point,18,1))});a(this,Ht,t=>{const{clientX:e,clientY:s,pointerId:n,pointerType:r}=t,o=i(this,b).get(n);if(!o){r==="mouse"&&u(this,f,De).call(this,e,s);return}const h=e-o[0],c=s-o[1];i(this,b).set(n,[e,s]),m(this,st,i(this,st)+(Math.abs(h)+Math.abs(c))),this.rig.touch(),i(this,b).size===2?u(this,f,_e).call(this):i(this,b).size===1&&u(this,f,Oe).call(this,e,s,h,c)});a(this,yt,t=>{i(this,b).delete(t.pointerId),!i(this,b).size&&(this.lilyPads.release(),this.canvas.toggleAttribute("data-held",!1))});a(this,Gt,t=>{t.preventDefault();const e=t.deltaY*(t.deltaMode===1?30:1),s=t.ctrlKey?.012:.0022;u(this,f,ce).call(this,Math.exp(-I(e,-120,120)*s),t.clientX,t.clientY)});a(this,Vt,{ArrowLeft:()=>this.rig.turn(-Et,0),ArrowRight:()=>this.rig.turn(Et,0),ArrowUp:()=>this.rig.turn(0,Et),ArrowDown:()=>this.rig.turn(0,-Et),"+":()=>this.rig.zoomBy(1.3,this.picker.flowerPoint()),"=":()=>this.rig.zoomBy(1.3,this.picker.flowerPoint()),"-":()=>this.rig.zoomBy(1/1.3),0:()=>this.rig.reset()});a(this,$t,t=>{const e=i(this,Vt)[t.key];e&&(t.preventDefault(),e())});Object.assign(this,{canvas:t,rig:e,picker:s,lilyPads:n,scene:r});const o=(h,c,d)=>t.addEventListener(h,c,{...d,signal:i(this,xt).signal});o("pointerdown",i(this,Ut)),o("pointermove",i(this,Ht)),o("pointerup",i(this,yt)),o("pointercancel",i(this,yt)),o("pointerleave",()=>this.hovered=null),o("wheel",i(this,Gt),{passive:!1}),o("keydown",i(this,$t))}dispose(){i(this,xt).abort()}}b=new WeakMap,st=new WeakMap,U=new WeakMap,H=new WeakMap,xt=new WeakMap,Ut=new WeakMap,f=new WeakSet,Re=function(t,e,s){const n=this.picker.waterPoint(e,s);n&&(this.lilyPads.grab(t,n),this.scene.disturbWater(n,.1))},Ht=new WeakMap,De=function(t,e){const s=this.picker.pick(t,e);this.hovered=(s==null?void 0:s.petal)??null,this.canvas.style.cursor=s!=null&&s.pad?"move":"",s!=null&&s.water&&u(this,f,ae).call(this,t,e,Cs)&&this.scene.disturbWater(s.point,.06)},Oe=function(t,e,s,n){if(this.lilyPads.isDragging){const o=this.picker.waterPoint(t,e);o&&this.lilyPads.dragTo(o);return}if(i(this,st)>ks&&this.rig.turnByPixels(s,n),!u(this,f,ae).call(this,t,e,Rs))return;const r=this.picker.pick(t,e);r!=null&&r.water&&(this.scene.disturbWater(r.point,.13),this.scene.splash(r.point,5,.65))},ae=function(t,e,s){return Math.hypot(t-i(this,H)[0],e-i(this,H)[1])<=s?!1:(m(this,H,[t,e]),!0)},he=function(){const[t,e]=[...i(this,b).values()];return{gap:Math.hypot(t[0]-e[0],t[1]-e[1]),x:(t[0]+e[0])/2,y:(t[1]+e[1])/2}},_e=function(){const{gap:t,x:e,y:s}=u(this,f,he).call(this);i(this,U)>0&&t>0&&u(this,f,ce).call(this,t/i(this,U),e,s),m(this,U,t)},ce=function(t,e,s){this.rig.zoomBy(t,t>1?this.picker.petalPoint(e,s):null)},yt=new WeakMap,Gt=new WeakMap,Vt=new WeakMap,$t=new WeakMap;const Os=`uniform sampler2D source;
uniform float strength;
varying vec2 vUv;

void main() {
  gl_FragColor = vec4(texture2D(source, vUv).rgb * strength, 1.);
}
`,_s=`uniform sampler2D source;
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
`,xe=`varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0., 1.);
}
`,Es=.36,ye=()=>new be(4,4,{minFilter:Nt,magFilter:Nt});var G,Bt,V,$,B,it,It;class Fs{constructor(t){a(this,it);a(this,G,ye());a(this,Bt,new ss(-1,1,1,-1,0,1));a(this,V,new _t(new is(2,2)));a(this,$,new X({depthTest:!1,depthWrite:!1,uniforms:{source:{value:null},direction:{value:new me},threshold:{value:0}},vertexShader:xe,fragmentShader:_s}));a(this,B,new X({depthTest:!1,depthWrite:!1,transparent:!0,blending:Se,uniforms:{source:{value:null},strength:{value:.6}},vertexShader:xe,fragmentShader:Os}));this.renderer=t,this.input=ye(),this.input.texture.encoding=Yt,i(this,V).frustumCulled=!1}setSize(t,e){this.input.setSize(t,e),i(this,G).setSize(t,e)}blur(){const{source:t,direction:e,threshold:s}=i(this,$).uniforms;t.value=this.input.texture,s.value=Es,e.value.set(1.5/this.input.width,0),u(this,it,It).call(this,i(this,$),i(this,G)),t.value=i(this,G).texture,s.value=0,e.value.set(0,1.5/this.input.height),u(this,it,It).call(this,i(this,$),this.input)}addToScreen(t){i(this,B).uniforms.source.value=this.input.texture,i(this,B).uniforms.strength.value=t,u(this,it,It).call(this,i(this,B),null)}dispose(){this.input.dispose(),i(this,G).dispose(),i(this,V).geometry.dispose(),i(this,$).dispose(),i(this,B).dispose()}}G=new WeakMap,Bt=new WeakMap,V=new WeakMap,$=new WeakMap,B=new WeakMap,it=new WeakSet,It=function(t,e){i(this,V).material=t,this.renderer.setRenderTarget(e),this.renderer.render(i(this,V),i(this,Bt))};const Qt=new Xt(-.13,.135,-.98).normalize();function Ws(){const l=new ns(11065578,862754,.5),t=new os(14085375,.62);t.position.copy(Qt).setY(.75);const e=new rs(13497343,.3,3.4,1.6);return e.position.set(0,.75,0),{lights:[l,t,e],lamp:e}}const Is=`varying float vGlow;

void main() {
  float d = length(gl_PointCoord - .5) * 2.;
  gl_FragColor = vec4(vec3(1., .86, .5), (exp(-d * d * 26.) + exp(-d * d * 5.) * .22 * (1. - d)) * vGlow * step(d, 1.));
}
`,Ls=`attribute float seed;
uniform float time, viewHeight, lit;
varying float vGlow;

void main() {
  vec3 p = position + vec3(sin(time * .31 + seed), sin(time * .43 + seed * 1.7) * .5, cos(time * .27 + seed * 1.3)) * .28;
  vec4 m = viewMatrix * vec4(p, 1.);
  vGlow = (.25 + .75 * pow(.5 + .5 * sin(time * 1.1 + seed * 3.), 2.)) * lit;
  gl_PointSize = viewHeight * .035 / -m.z;
  gl_Position = projectionMatrix * m;
}
`;function Ns({time:l,viewHeight:t,lit:e}){const s=Ce.fireflies,n=new Float32Array(s*3),r=new Float32Array(s);for(let c=0;c<s;c++){const d=c*2.4,p=.5+3.2*Math.sqrt(c/s);n.set([Math.cos(d)*p,.15+c*.37%1*1.3,Math.sin(d)*p],c*3),r[c]=c*7.3}const o=new de;o.setAttribute("position",new oe(n,3)),o.setAttribute("seed",new oe(r,1));const h=new Ae(o,new X({uniforms:{time:l,viewHeight:t,lit:e},transparent:!0,depthWrite:!1,blending:Se,vertexShader:Ls,fragmentShader:Is}));return h.frustumCulled=!1,h.renderOrder=9,h}const Us=`varying vec3 vDir;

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
`,Hs=`varying vec3 vDir;

void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}
`,Ee=`// Night sky for a direction d: gradient, moon with halo, far hills.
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
`;function Gs(l){return new _t(new as(40,48,24),new X({side:hs,depthWrite:!1,uniforms:{moonDir:{value:Qt},time:l},vertexShader:Hs,fragmentShader:Ee+Us}))}const Vs=`void main() {
  vec2 q = gl_PointCoord - .5;
  float d = length(q) * 2.;
  if (d > 1.) discard;
  float shine = smoothstep(.45, 0., length(q - vec2(-.14, -.16)) * 2.);
  gl_FragColor = vec4(mix(vec3(.35, .62, .7), vec3(1.), shine), (.35 + .65 * shine) * smoothstep(1., .75, d));
}
`,$s=`uniform float viewHeight;

void main() {
  vec4 m = viewMatrix * vec4(position, 1.);
  gl_PointSize = viewHeight * .03 / -m.z;
  gl_Position = projectionMatrix * m;
}
`,Jt=90,Bs=3.2,Me=-9;var nt,Mt,ot;class js{constructor(t){a(this,nt,new Float32Array(Jt*3).fill(Me));a(this,Mt,new Float32Array(Jt*3));a(this,ot,0);const e=new de;e.setAttribute("position",new oe(i(this,nt),3)),this.points=new Ae(e,new X({uniforms:{viewHeight:t},transparent:!0,depthWrite:!1,vertexShader:$s,fragmentShader:Vs})),this.points.frustumCulled=!1,this.points.renderOrder=8}splash(t,e,s,n){for(let r=0;r<s;r++){const o=r*2.4+Math.random(),h=(.12+Math.random()*.3)*n,c=i(this,ot)*3;i(this,nt).set([t+Math.cos(o)*.03,.01,e+Math.sin(o)*.03],c),i(this,Mt).set([Math.cos(o)*h,(.65+Math.random()*.8)*n,Math.sin(o)*h],c),m(this,ot,(i(this,ot)+1)%Jt)}}update(t){const e=i(this,nt),s=i(this,Mt);for(let n=1;n<e.length;n+=3)if(!(e[n]<-1)){s[n]-=Bs*t;for(let r=n-1;r<=n+1;r++)e[r]+=s[r]*t;e[n]<0&&(e[n]=Me)}this.points.geometry.attributes.position.needsUpdate=!0}}nt=new WeakMap,Mt=new WeakMap,ot=new WeakMap;const Q=1024,L=Q/2;function qs(l){let t=l;return()=>(t=t*16807%2147483647)/2147483647}function Xs(l){const t=document.createElement("canvas");t.width=t.height=Q;const e=t.getContext("2d"),s=qs(l*99+7),n=e.createRadialGradient(L,L,20,L,L,L);n.addColorStop(0,`hsl(${96+l*14},42%,44%)`),n.addColorStop(.3,`hsl(${112+l*14},44%,31%)`),n.addColorStop(.86,`hsl(${120+l*12},46%,23%)`),n.addColorStop(.97,"hsl(70,40%,28%)"),n.addColorStop(1,"hsl(22,45%,24%)"),e.fillStyle=n,e.fillRect(0,0,Q,Q);for(let h=0;h<900;h++)e.fillStyle=`hsla(${80+s()*60},45%,${14+s()*40}%,.07)`,e.beginPath(),e.ellipse(s()*Q,s()*Q,6+s()*38,4+s()*20,s()*6,0,7),e.fill();e.lineCap="round";const r=(h,c,d,p,w,y)=>{const v=h+Math.cos(d)*p,P=c+Math.sin(d)*p;if(e.lineWidth=w,e.strokeStyle=`hsla(88,48%,62%,${.2+w*.07})`,e.beginPath(),e.moveTo(h,c),e.lineTo(v,P),e.stroke(),!y)return;const S=.17+s()*.1;r(v,P,d+S,p*.62,w*.62,y-1),r(v,P,d-S,p*.62,w*.62,y-1)};for(let h=0;h<19;h++)r(L,L,h/19*ft+.16,205,5,3);const o=new Te(t);return o.encoding=Yt,o.anisotropy=8,o}const Y=80,te=12;function Ys(l,t){const e=[],s=[],n=[],r=.16+.05*(t%3);for(let h=0;h<=te;h++){const c=h/te;for(let d=0;d<=Y;d++){const p=d/Y,w=Math.min(p,1-p)*Y,y=w<3?1-.05*(3-w)**1.4*c:1,v=r/2*c+p*(ft-r*c),P=1+.018*Math.sin(v*5+t)+.01*Math.sin(v*11+t*2),S=c*y*P,Qe=.035*c**9*(1+.6*Math.sin(v*3+t*2))+.005*Math.sin(v*7+t)*c*c;e.push(Math.cos(v)*S*l,Qe*l*2.2,Math.sin(v)*S*l),s.push(.5+Math.cos(v)*S*.48,.5+Math.sin(v)*S*.48)}}for(let h=0;h<te;h++)for(let c=0;c<Y;c++){const d=h*(Y+1)+c,p=d+Y+1;n.push(d,d+1,p,d+1,p+1,p)}const o=new de;return o.setAttribute("position",new fe(e,3)),o.setAttribute("uv",new fe(s,2)),o.setIndex(n),o.computeVertexNormals(),o}const Qs=[[.98,.75,.46],[-1.05,.62,.42],[.35,-1.2,.5],[-.95,-.75,.36],[1.5,-.45,.34],[-.2,1.45,.33],[-1.85,-.1,.28],[1.95,.6,.24],[-1.5,1.4,.26]],ze=3.1;function Zs(l){const t=Xs(l);return new cs({map:t,bumpMap:t,bumpScale:.006,roughness:.6,metalness:0,side:ls})}var z,rt,zt,x,Fe,We,Ie,Le,Ne,Ue;class Ks{constructor({reducedMotion:t,onWake:e}){a(this,x);a(this,z,null);a(this,rt);a(this,zt);m(this,rt,t),m(this,zt,e);const s=[0,.5,1].map(Zs);this.pads=Qs.map(([n,r,o],h)=>({mesh:new _t(Ys(o,h),s[h%3]),x:n,z:r,radius:o,vx:0,vz:0,angle:h*1.9+.6,spin:0,rock:0,phase:h*2.3,sinceWake:0})),this.meshes=this.pads.map(n=>n.mesh)}padOf(t){return this.pads.find(e=>e.mesh===t)}get isDragging(){return i(this,z)!==null}grab(t,e){m(this,z,{pad:t,offsetX:t.x-e.x,offsetZ:t.z-e.z,x:t.x,z:t.z}),t.rock=.09}dragTo(t){i(this,z).x=t.x+i(this,z).offsetX,i(this,z).z=t.z+i(this,z).offsetZ}release(){m(this,z,null)}push(t,e,s){for(const n of this.pads){const r=n.x-t,o=n.z-e,h=Math.hypot(r,o)+.05,c=s*1.5/(1+h*h*5);n.vx+=r/h*c,n.vz+=o/h*c,n.rock=Math.min(.12,n.rock+s*.35/(1+h*2))}}update(t,e){for(const s of this.pads)u(this,x,Fe).call(this,s,t),u(this,x,We).call(this,s,t),u(this,x,Ie).call(this,s,t),u(this,x,Le).call(this,s,t,e),u(this,x,Ne).call(this,s,t),u(this,x,Ue).call(this,s,e)}}z=new WeakMap,rt=new WeakMap,zt=new WeakMap,x=new WeakSet,Fe=function(t,e){var n;if(((n=i(this,z))==null?void 0:n.pad)!==t)return;const s=Math.min(1,e*10);t.vx+=(I((i(this,z).x-t.x)*9,-4,4)-t.vx)*s,t.vz+=(I((i(this,z).z-t.z)*9,-4,4)-t.vz)*s},We=function(t,e){const s=Math.hypot(t.x,t.z)||.01,n=.22+t.radius*.85;let r=0;s<n?r=(n-s)*14*e:s>ze&&(r=-(s-ze)*5*e),t.vx+=t.x/s*r,t.vz+=t.z/s*r},Ie=function(t,e){for(const s of this.pads){if(s===t)continue;const n=t.x-s.x,r=t.z-s.z,o=Math.hypot(n,r)||.01,h=(t.radius+s.radius)*.97-o;if(h<=0)continue;const c=h*16*e;t.vx+=n/o*c,t.vz+=r/o*c,t.spin+=h*e*1.5}},Le=function(t,e,s){i(this,rt)||(t.vx+=Math.sin(s*.23+t.phase)*.006*e,t.vz+=Math.cos(s*.19+t.phase)*.006*e);const n=Math.exp(-e*1.3);t.vx*=n,t.vz*=n,t.spin=(t.spin+(t.vx*.12-t.vz*.08)*e)*n,t.x+=t.vx*e,t.z+=t.vz*e,t.angle+=t.spin*e,t.rock*=Math.exp(-e*.9)},Ne=function(t,e){const s=Math.hypot(t.vx,t.vz);if(t.sinceWake+=s*e,t.sinceWake<=.2||s<=.12)return;t.sinceWake=0;const n=t.radius*.7/s;i(this,zt).call(this,t.x-t.vx*n,t.z-t.vz*n,Math.min(.16,s*.12))},Ue=function(t,e){const s=i(this,rt)?0:1;t.mesh.position.set(t.x,.022+Math.sin(e*.9+t.phase)*.004*s,t.z),t.mesh.rotation.set(Math.sin(e*3.1+t.phase)*t.rock+Math.sin(e*.8+t.phase)*.008*s+t.vz*.05,t.angle,Math.cos(e*2.7+t.phase)*t.rock-t.vx*.05,"XZY")};const Js=`uniform sampler2D map;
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
`,ti=`varying vec2 vUv;
varying vec3 vNormal, vPos;

void main() {
  vUv = uv;
  vNormal = normalize(mat3(modelMatrix) * normal);
  vec4 w = modelMatrix * vec4(position, 1.);
  vPos = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,ei=[{count:9,length:1.08,width:.25,baseAngle:95,tipAngle:62,twist:0},{count:9,length:1.04,width:.26,baseAngle:79,tipAngle:40,twist:.5},{count:8,length:.97,width:.25,baseAngle:62,tipAngle:26,twist:0},{count:8,length:.85,width:.23,baseAngle:46,tipAngle:16,twist:.5},{count:6,length:.66,width:.2,baseAngle:33,tipAngle:9,twist:.1}];var Pt,F,St,jt,He;class si{constructor({time:t,textures:e,reducedMotion:s}){a(this,jt);pt(this,"group",new ve);pt(this,"petals",[]);a(this,Pt,ps());a(this,F,0);a(this,St);m(this,St,s),ei.forEach((n,r)=>u(this,jt,He).call(this,n,r,t,e)),this.group.add(i(this,Pt).group),this.meshes=this.petals.map(n=>n.mesh)}petalOf(t){return this.petals.find(e=>e.mesh===t)}touch(t,e,s){t.mesh.material.uniforms.hit.value.set(e.x,e.y,s,1),t.nodVelocity+=.9}rock(t,e,s){m(this,F,Math.min(1,i(this,F)+s*2/(1+Math.hypot(t,e)*2)))}update({dt:t,now:e,openness:s,hovered:n}){const r=i(this,St);i(this,Pt).update(s),m(this,F,i(this,F)*Math.exp(-t*.8)),r||this.group.rotation.set(Math.sin(e*2.1)*.02*i(this,F)+Math.sin(e*.6)*.006,0,Math.cos(e*1.8)*.02*i(this,F)+Math.cos(e*.5)*.006);for(const o of this.petals){const h=I(s*1.3-o.ring*.07,0,1),c=h*(2-h);o.nodVelocity+=(-o.nod*38-o.nodVelocity*3.2)*t,o.nod+=o.nodVelocity*t,o.warmth+=((n===o?1:0)-o.warmth)*Math.min(1,t*7);const d=r?0:Math.sin(e*.8+o.phase)*.011;o.mesh.material.uniforms.warm.value=o.warmth,o.mesh.rotation.x=-o.closedAngle*(1-c)+(o.lean+d)*c+o.nod*.14,o.mesh.scale.setScalar(.62+.38*c)}}sortPetals(t){this.group.updateMatrixWorld(!0);for(const{mesh:e,middle:s}of this.petals)e.localToWorld(s.copy(e.geometry.userData.middle)),e.renderOrder=-s.distanceTo(t.position)}}Pt=new WeakMap,F=new WeakMap,St=new WeakMap,jt=new WeakSet,He=function(t,e,s,n){const r=fs(t);for(let o=0;o<t.count;o++){const h=this.petals.length,c=new X({vertexShader:ti,fragmentShader:Js,transparent:!0,depthWrite:!1,uniforms:{map:{value:n.forPetal(h)},moonDir:{value:Qt},hit:{value:new ke(0,0,-99,0)},phase:{value:h*1.7},warm:{value:0},time:s}}),d=new _t(r,c);d.position.z=.05;const p=new ve;p.rotation.y=(o+t.twist+Math.sin(h*5)*.09)/t.count*ft,p.position.y=.07+e*.012,p.add(d),this.group.add(p),this.petals.push({mesh:d,ring:e,closedAngle:vs((t.baseAngle+t.tipAngle)/2+7+e*1.5),phase:h*1.7,lean:Math.sin(h*3.1)*.045,nod:0,nodVelocity:0,warmth:0,middle:new Xt})}};const ii=`uniform sampler2D reflection;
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
`,ni=`varying vec3 vPos;

void main() {
  vPos = (modelMatrix * vec4(position, 1.)).xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.);
}
`,ee=14;var bt,at;class oi{constructor(t){a(this,bt,Array.from({length:ee},()=>new ke(0,0,-99,0)));a(this,at,0);this.reflection=new be(4,4,{minFilter:Nt,magFilter:Nt}),this.reflection.texture.encoding=Yt,this.uniforms={reflection:{value:this.reflection.texture},resolution:{value:new me},moonDir:{value:Qt},ripples:{value:i(this,bt)},lit:{value:0},time:t},this.mesh=new _t(new us(38,64).rotateX(-Math.PI/2),new X({defines:{RIPPLE_COUNT:ee},uniforms:this.uniforms,vertexShader:ni,fragmentShader:Ee+ii}))}addRipple(t,e,s){i(this,bt)[i(this,at)].set(t,e,this.uniforms.time.value,s),m(this,at,(i(this,at)+1)%ee)}setResolution(t,e){this.uniforms.resolution.value.set(t,e)}dispose(){this.reflection.dispose()}}bt=new WeakMap,at=new WeakMap;const se=10,ie=19,D=Ce.petalTextureWidth,C=D*2,Pe=D*gs,Ft=32;function ne(l,t){const e=document.createElement("canvas");return e.width=l,e.height=t,e}var j,O,At,Tt,ht,ct,kt,lt,T,le,ue,Ge,Ve;class ri{constructor(t){a(this,T);a(this,j,ne(D,C));a(this,O,ne(D/8,C/8));a(this,At,`600 ${Ft}px ${getComputedStyle(document.body).fontFamily}`);a(this,Tt,[]);a(this,ht,0);a(this,ct,0);a(this,kt,!1);a(this,lt,()=>{i(this,kt)||(clearTimeout(i(this,ct)),m(this,ct,setTimeout(()=>u(this,T,le).call(this),300)))});var e,s;this.textures=Array.from({length:se},()=>{const n=new Te(ne(D,C));return n.anisotropy=t,n}),u(this,T,le).call(this),document.fonts.ready.then(i(this,lt)),(s=(e=document.fonts).addEventListener)==null||s.call(e,"loadingdone",i(this,lt))}forPetal(t){return this.textures[t*3%se]}dispose(){var t,e;m(this,kt,!0),clearTimeout(i(this,ht)),clearTimeout(i(this,ct)),(e=(t=document.fonts).removeEventListener)==null||e.call(t,"loadingdone",i(this,lt));for(const s of this.textures)s.dispose()}}j=new WeakMap,O=new WeakMap,At=new WeakMap,Tt=new WeakMap,ht=new WeakMap,ct=new WeakMap,kt=new WeakMap,lt=new WeakMap,T=new WeakSet,le=function(){const t=i(this,j).getContext("2d");t.font=i(this,At),m(this,Tt,Kt.map(e=>t.measureText(e).width/Ft)),u(this,T,ue).call(this,0)},ue=function(t){clearTimeout(i(this,ht)),!(t>=se)&&(u(this,T,Ge).call(this,t),u(this,T,Ve).call(this,this.textures[t]),m(this,ht,setTimeout(()=>u(this,T,ue).call(this,t+1),30)))},Ge=function(t){const e=i(this,j).getContext("2d"),s=(r,o)=>D/2+r*Pe*ge(o);let n=t*37;e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,D,C),e.font=i(this,At),e.textAlign="center",e.textBaseline="middle";for(let r=0;r<ie;r++){const o=((r+.5)/ie*2-1)*.965,h=p=>2*Pe*ge(p)/ie*1.08;let c=.05+.012*(r%4),d=0;for(;c<.985;){const p=n*83%Kt.length,w=S=>i(this,Tt)[p]*S/C;let y=h(Math.min(c+.04,.95));for(let S=0;S<2;S++)y=h(Math.min(c+w(y)/2,.97));const v=c+w(y);if(y<5){c+=.012;continue}if(v>.993){if(n++,++d>40)break;continue}const P=(c+v)/2;e.fillStyle=P<.3?`rgb(${225+P*95|0},${238+P*50|0},${170+P*270|0})`:"#fbfeff",e.save(),e.translate(s(o,P),C*(1-P)),e.rotate(Math.atan2(-(v-c)*C,s(o,v)-s(o,c))),e.scale(y/Ft,y/Ft),e.fillText(Kt[p],0,0),e.restore(),n++,c=v+y*.16/C}}},Ve=function(t){const e=i(this,O).getContext("2d");e.clearRect(0,0,i(this,O).width,i(this,O).height),e.drawImage(i(this,j),0,0,i(this,O).width,i(this,O).height);const s=t.image.getContext("2d");s.globalCompositeOperation="copy",s.fillStyle="rgba(9,46,60,.6)",s.fillRect(0,0,D,C),s.globalCompositeOperation="source-over",s.globalAlpha=.42,s.drawImage(i(this,O),0,0,D,C),s.globalAlpha=1,s.drawImage(i(this,j),0,0),t.needsUpdate=!0};const ai=5200,hi=.05;var q,Ct,Rt,qt,Dt,W,Ot,k,A,ut,g,$e,Be,mt,dt,je,qe,Xe,Ye,Lt;class fi{constructor({canvas:t,container:e,reducedMotion:s}){a(this,g);a(this,q,{value:0});a(this,Ct,{value:600});a(this,Rt,new ws);a(this,qt,performance.now());a(this,Dt,performance.now());a(this,W,0);a(this,Ot,0);a(this,k,0);a(this,A,null);a(this,ut,0);a(this,mt,()=>{const t=this.container.clientWidth||1,e=this.container.clientHeight||1,{pixelRatio:s}=i(this,Rt),n=Math.round(t*s),r=Math.round(e*s);this.renderer.setPixelRatio(s),this.renderer.setSize(t,e,!1),this.water.reflection.setSize(n>>1||1,r>>1||1),this.glowPass.setSize(n>>2||1,r>>2||1),i(this,Ct).value=r,this.rig.setSize(t,e),this.picker.setSize(t,e),this.screen={width:t*s,height:e*s}});a(this,dt,t=>{const e=t-i(this,Dt);m(this,Dt,t),i(this,Rt).measure(e)&&i(this,mt).call(this),u(this,g,je).call(this,t,I(e/1e3,0,hi)),u(this,g,Xe).call(this),m(this,W,requestAnimationFrame(i(this,dt)))});this.container=e,this.reducedMotion=s,this.renderer=new ms({canvas:t,antialias:!0}),this.renderer.outputEncoding=Yt,this.renderer.autoClear=!1,this.renderer.setClearColor(0,0),u(this,g,$e).call(this),u(this,g,Be).call(this,t),i(this,mt).call(this),this.resizeObserver=new ResizeObserver(i(this,mt)),this.resizeObserver.observe(e),m(this,W,requestAnimationFrame(i(this,dt)))}setAnticipation(t){m(this,Ot,t*.018)}bloom(){i(this,A)??m(this,A,{startedAt:performance.now(),from:i(this,k)})}zoomIn(){this.rig.zoomBy(1.5,this.picker.flowerPoint())}zoomOut(){this.rig.zoomBy(1/1.5)}resetView(){this.rig.reset()}setPaused(t){cancelAnimationFrame(i(this,W)),t||m(this,W,requestAnimationFrame(i(this,dt)))}dispose(){cancelAnimationFrame(i(this,W)),this.resizeObserver.disconnect(),this.controls.dispose(),this.petalTextures.dispose(),this.water.dispose(),this.glowPass.dispose(),xs(this.scene),this.renderer.dispose()}touchPetal(t,e){this.lotus.touch(t,e,i(this,q).value),m(this,ut,1.6)}disturbWater({x:t,z:e},s){this.water.addRipple(t,e,s),this.lilyPads.push(t,e,s),this.lotus.rock(t,e,s)}splash({x:t,z:e},s,n){this.droplets.splash(t,e,s,n)}}q=new WeakMap,Ct=new WeakMap,Rt=new WeakMap,qt=new WeakMap,Dt=new WeakMap,W=new WeakMap,Ot=new WeakMap,k=new WeakMap,A=new WeakMap,ut=new WeakMap,g=new WeakSet,$e=function(){const t=i(this,q),e=i(this,Ct),{reducedMotion:s}=this;this.scene=new ds;const{lights:n,lamp:r}=Ws();this.lamp=r,this.sky=Gs(t),this.petalTextures=new ri(this.renderer.capabilities.getMaxAnisotropy()),this.lotus=new si({time:t,textures:this.petalTextures,reducedMotion:s}),this.water=new oi(t),this.droplets=new js(e),this.lilyPads=new Ks({reducedMotion:s,onWake:(o,h,c)=>this.water.addRipple(o,h,c)}),this.fireflies=Ns({time:t,viewHeight:e,lit:this.water.uniforms.lit}),this.glowPass=new Fs(this.renderer),this.unreflected=[this.sky,this.water.mesh,this.droplets.points,...this.lilyPads.meshes,this.fireflies],this.scene.add(...n,this.lotus.group,...this.unreflected)},Be=function(t){const{lotus:e,lilyPads:s}=this;this.rig=new Ss,this.picker=new Ts({camera:this.rig.camera,lotus:e,lilyPads:s}),this.controls=new Ds({canvas:t,rig:this.rig,picker:this.picker,lilyPads:s,scene:this})},mt=new WeakMap,dt=new WeakMap,je=function(t,e){const s=(t-i(this,qt))/1e3;i(this,q).value=s;const n=i(this,A)?t-i(this,A).startedAt:-1;u(this,g,qe).call(this,n,e),m(this,ut,i(this,ut)*Math.exp(-e*.75)),this.water.uniforms.lit.value=.35+.65*i(this,k)+i(this,ut),this.lamp.intensity=.1+.22*i(this,k),this.droplets.update(e),this.lotus.update({dt:e,now:s,openness:i(this,k),hovered:this.controls.hovered}),this.lilyPads.update(e,s),i(this,A)&&n<300&&this.rig.faceFront(),this.rig.update({dt:e,timestamp:t,unlocked:i(this,A)!==null,slow:i(this,A)!==null&&n<5e3,autoTurn:!this.reducedMotion}),this.lotus.sortPetals(this.rig.camera)},qe=function(t,e){if(!i(this,A)){m(this,k,i(this,k)+(i(this,Ot)-i(this,k))*Math.min(1,e*1.6));return}const s=this.reducedMotion?1:I(t/ai,0,1);m(this,k,i(this,A).from+(1-i(this,A).from)*(s*s*(3-2*s)))},Xe=function(){u(this,g,Ye).call(this);const{input:t}=this.glowPass;this.water.setResolution(t.width,t.height),u(this,g,Lt).call(this,t),this.glowPass.blur(),this.water.setResolution(this.screen.width,this.screen.height),u(this,g,Lt).call(this,null);const e=.5+.4*i(this,k)+.06*Math.sin(i(this,q).value*1.2);this.glowPass.addToScreen(e/(1+(this.rig.zoom-1)*.25))},Ye=function(){for(const t of this.unreflected)t.visible=!1;this.lotus.group.scale.y=-1,u(this,g,Lt).call(this,this.water.reflection),this.lotus.group.scale.y=1;for(const t of this.unreflected)t.visible=!0},Lt=function(t){this.renderer.setRenderTarget(t),this.renderer.clear(),this.renderer.render(this.scene,this.rig.camera)};export{fi as LotusScene};
