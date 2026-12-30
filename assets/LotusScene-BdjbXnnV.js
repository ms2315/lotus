var je=Object.defineProperty;var le=l=>{throw TypeError(l)};var Xe=(l,t,e)=>t in l?je(l,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):l[t]=e;var lt=(l,t,e)=>Xe(l,typeof t!="symbol"?t+"":t,e),Xt=(l,t,e)=>t.has(l)||le("Cannot "+e);var i=(l,t,e)=>(Xt(l,t,"read from private field"),e?e.call(l):t.get(l)),a=(l,t,e)=>t.has(l)?le("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(l):t.set(l,e),m=(l,t,e,s)=>(Xt(l,t,"write to private field"),s?s.call(l,e):t.set(l,e),e),u=(l,t,e)=>(Xt(l,t,"access private method"),e);import{h as $e,R as qe,g as he,N as Ye,V as Bt,Q as Qe,a as Tt,P as Ze,S as G,A as xe,s as ce,U as ye,X as Wt,H as Ke,r as Je,y as ts,j as ze,w as Jt,k as Me,G as te,c as es,u as ss,e as is,D as ns,Y as Pe,v as os,i as rs,W as as,q as hs}from"./three-BYxC1wcA.js";import{c as D,T as ee,t as cs}from"./math-B4BgQ-1T.js";import{i as be,a as ls,b as ue,c as us,t as ms,f as ps,g as ds,e as fs,h as vs,p as me,T as gs,Q as ws,d as xs}from"./fly-CymS02cZ.js";import{c as ys}from"./createLeafTexture-Dq-oSKMF.js";import{P as $t}from"./Pond-D8E_PPmw.js";import"./index-CHISxeB_.js";import"./react-CpBKTXw1.js";const S={yaw:.35,pitch:.21,zoom:1,x:0,y:.36,z:0},pe=["x","y","z"],zs=.05,Ms=1.5,Ps=9,bs=6e3;var ut,w,X,$,q,L,mt;class Ss{constructor(){lt(this,"camera",new $e(38,1,.1,60));a(this,ut,{...S,yaw:-.1,pitch:.15});a(this,w,{...S,yaw:.2,pitch:.15});a(this,X,3);a(this,$,.15);a(this,q,1);a(this,L,1);a(this,mt,-1e9)}get zoom(){return i(this,ut).zoom}setSize(t,e){m(this,q,t),m(this,L,e),this.camera.aspect=t/e,m(this,X,Math.max(3.6,1.22/(.344*this.camera.aspect)))}touch(){m(this,mt,performance.now())}turn(t,e){i(this,w).yaw+=t,i(this,w).pitch=D(i(this,w).pitch+e,zs,Ms),this.touch()}turnByPixels(t,e){const s=.0062/Math.sqrt(i(this,w).zoom);this.turn(-t*s,e*s)}zoomBy(t,e=null){const s=i(this,w),n=D(s.zoom*t,1,Ps);if(n>s.zoom&&e){const r=1-s.zoom/n;for(const o of pe)s[o]+=(e[o]-s[o])*r}else if(n<s.zoom){const r=s.zoom>1?(n-1)/(s.zoom-1):0;for(const o of pe)s[o]=S[o]+(s[o]-S[o])*r}s.zoom=n,this.touch()}reset(){const t=Math.round((i(this,w).yaw-S.yaw)/ee);Object.assign(i(this,w),S,{yaw:S.yaw+t*ee}),this.touch()}faceFront(){i(this,w).yaw=S.yaw,i(this,w).pitch=S.pitch}update({dt:t,timestamp:e,unlocked:s,slow:n,autoTurn:r}){const o=i(this,ut),h=i(this,w);r&&e-i(this,mt)>bs&&h.zoom<1.05&&(h.yaw+=t*.07);const c=1-Math.exp(-t*(n?1.1:9));for(const B in o)o[B]+=(h[B]-o[B])*c;m(this,$,i(this,$)+((s?-.05:.15)-i(this,$))*Math.min(1,t*1.2));const{camera:p}=this,v=Math.cos(o.pitch)*i(this,X);p.position.set(o.x+Math.sin(o.yaw)*v,o.y+Math.sin(o.pitch)*i(this,X),o.z+Math.cos(o.yaw)*v),p.lookAt(o.x,o.y,o.z),p.zoom=o.zoom,p.setViewOffset(i(this,q),i(this,L),0,i(this,L)*i(this,$),i(this,q),i(this,L)),p.updateMatrixWorld()}}ut=new WeakMap,w=new WeakMap,X=new WeakMap,$=new WeakMap,q=new WeakMap,L=new WeakMap,mt=new WeakMap;const As=14,ks=new Ye(new Bt(0,1,0),0);var C,pt,Y,Q,T,Dt,se;class Ts{constructor({camera:t,lotus:e,lilyPads:s}){a(this,T);a(this,C,new qe);a(this,pt,new he);a(this,Y,1);a(this,Q,1);this.camera=t,this.lotus=e,this.lilyPads=s}setSize(t,e){m(this,Y,t),m(this,Q,e)}pick(t,e){u(this,T,Dt).call(this,t,e);const[s]=i(this,C).intersectObjects(this.lotus.meshes),[n]=i(this,C).intersectObjects(this.lilyPads.meshes);if(s&&(!n||s.distance<n.distance))return{petal:this.lotus.petalOf(s.object),uv:s.uv,point:s.point};if(n)return{pad:this.lilyPads.padOf(n.object),point:n.point};const r=u(this,T,se).call(this);return r&&{water:!0,point:r}}petalPoint(t,e){var s;return u(this,T,Dt).call(this,t,e),((s=i(this,C).intersectObjects(this.lotus.meshes)[0])==null?void 0:s.point)??null}waterPoint(t,e){return u(this,T,Dt).call(this,t,e),u(this,T,se).call(this)}flowerPoint(){return this.petalPoint(i(this,Y)/2,i(this,Q)*.45)}}C=new WeakMap,pt=new WeakMap,Y=new WeakMap,Q=new WeakMap,T=new WeakSet,Dt=function(t,e){i(this,pt).set(t/i(this,Y)*2-1,1-e/i(this,Q)*2),i(this,C).setFromCamera(i(this,pt),this.camera)},se=function(){const t=i(this,C).ray.intersectPlane(ks,new Bt);return t&&t.distanceTo(this.camera.position)<As?t:null};const Cs=5,Os=45,Rs=38,Ot=.14;var y,Z,W,E,dt,Et,d,Se,Ft,Ae,ke,ie,ne,Te,oe,ft,It,Ut,Nt;class Ds{constructor({canvas:t,rig:e,picker:s,lilyPads:n,scene:r}){a(this,d);lt(this,"hovered",null);a(this,y,new Map);a(this,Z,0);a(this,W,0);a(this,E,[0,0]);a(this,dt,new AbortController);a(this,Et,t=>{const{clientX:e,clientY:s,pointerId:n}=t;try{this.canvas.setPointerCapture(n)}catch{}if(this.canvas.toggleAttribute("data-held",!0),i(this,y).set(n,[e,s]),this.rig.touch(),i(this,y).size===2){m(this,W,u(this,d,ne).call(this).gap),this.lilyPads.release();return}m(this,Z,0),m(this,E,[e,s]);const r=this.picker.pick(e,s);r!=null&&r.petal?this.scene.touchPetal(r.petal,r.uv):r!=null&&r.pad?u(this,d,Se).call(this,r.pad,e,s):r!=null&&r.water&&(this.scene.disturbWater(r.point,.24),this.scene.splash(r.point,18,1))});a(this,Ft,t=>{const{clientX:e,clientY:s,pointerId:n,pointerType:r}=t,o=i(this,y).get(n);if(!o){r==="mouse"&&u(this,d,Ae).call(this,e,s);return}const h=e-o[0],c=s-o[1];i(this,y).set(n,[e,s]),m(this,Z,i(this,Z)+(Math.abs(h)+Math.abs(c))),this.rig.touch(),i(this,y).size===2?u(this,d,Te).call(this):i(this,y).size===1&&u(this,d,ke).call(this,e,s,h,c)});a(this,ft,t=>{i(this,y).delete(t.pointerId),!i(this,y).size&&(this.lilyPads.release(),this.canvas.toggleAttribute("data-held",!1))});a(this,It,t=>{t.preventDefault();const e=t.deltaY*(t.deltaMode===1?30:1),s=t.ctrlKey?.012:.0022;u(this,d,oe).call(this,Math.exp(-D(e,-120,120)*s),t.clientX,t.clientY)});a(this,Ut,{ArrowLeft:()=>this.rig.turn(-Ot,0),ArrowRight:()=>this.rig.turn(Ot,0),ArrowUp:()=>this.rig.turn(0,Ot),ArrowDown:()=>this.rig.turn(0,-Ot),"+":()=>this.rig.zoomBy(1.3,this.picker.flowerPoint()),"=":()=>this.rig.zoomBy(1.3,this.picker.flowerPoint()),"-":()=>this.rig.zoomBy(1/1.3),0:()=>this.rig.reset()});a(this,Nt,t=>{const e=i(this,Ut)[t.key];e&&(t.preventDefault(),e())});Object.assign(this,{canvas:t,rig:e,picker:s,lilyPads:n,scene:r});const o=(h,c,p)=>t.addEventListener(h,c,{...p,signal:i(this,dt).signal});o("pointerdown",i(this,Et)),o("pointermove",i(this,Ft)),o("pointerup",i(this,ft)),o("pointercancel",i(this,ft)),o("pointerleave",()=>this.hovered=null),o("wheel",i(this,It),{passive:!1}),o("keydown",i(this,Nt))}dispose(){i(this,dt).abort()}}y=new WeakMap,Z=new WeakMap,W=new WeakMap,E=new WeakMap,dt=new WeakMap,Et=new WeakMap,d=new WeakSet,Se=function(t,e,s){const n=this.picker.waterPoint(e,s);n&&(this.lilyPads.grab(t,n),this.scene.disturbWater(n,.1))},Ft=new WeakMap,Ae=function(t,e){const s=this.picker.pick(t,e);this.hovered=(s==null?void 0:s.petal)??null,this.canvas.style.cursor=s!=null&&s.pad?"move":"",s!=null&&s.water&&u(this,d,ie).call(this,t,e,Os)&&this.scene.disturbWater(s.point,.06)},ke=function(t,e,s,n){if(this.lilyPads.isDragging){const o=this.picker.waterPoint(t,e);o&&this.lilyPads.dragTo(o);return}if(i(this,Z)>Cs&&this.rig.turnByPixels(s,n),!u(this,d,ie).call(this,t,e,Rs))return;const r=this.picker.pick(t,e);r!=null&&r.water&&(this.scene.disturbWater(r.point,.13),this.scene.splash(r.point,5,.65))},ie=function(t,e,s){return Math.hypot(t-i(this,E)[0],e-i(this,E)[1])<=s?!1:(m(this,E,[t,e]),!0)},ne=function(){const[t,e]=[...i(this,y).values()];return{gap:Math.hypot(t[0]-e[0],t[1]-e[1]),x:(t[0]+e[0])/2,y:(t[1]+e[1])/2}},Te=function(){const{gap:t,x:e,y:s}=u(this,d,ne).call(this);i(this,W)>0&&t>0&&u(this,d,oe).call(this,t/i(this,W),e,s),m(this,W,t)},oe=function(t,e,s){this.rig.zoomBy(t,t>1?this.picker.petalPoint(e,s):null)},ft=new WeakMap,It=new WeakMap,Ut=new WeakMap,Nt=new WeakMap;const _s=`uniform sampler2D source;
uniform float strength;
varying vec2 vUv;

void main() {
  gl_FragColor = vec4(texture2D(source, vUv).rgb * strength, 1.);
}
`,Ls=`uniform sampler2D source;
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
`,Ws=.36,fe=()=>new ye(4,4,{minFilter:Wt,magFilter:Wt});var F,Ht,I,U,N,K,_t;class Es{constructor(t){a(this,K);a(this,F,fe());a(this,Ht,new Qe(-1,1,1,-1,0,1));a(this,I,new Tt(new Ze(2,2)));a(this,U,new G({depthTest:!1,depthWrite:!1,uniforms:{source:{value:null},direction:{value:new he},threshold:{value:0}},vertexShader:de,fragmentShader:Ls}));a(this,N,new G({depthTest:!1,depthWrite:!1,transparent:!0,blending:xe,uniforms:{source:{value:null},strength:{value:.6}},vertexShader:de,fragmentShader:_s}));this.renderer=t,this.input=fe(),this.input.texture.encoding=ce,i(this,I).frustumCulled=!1}setSize(t,e){this.input.setSize(t,e),i(this,F).setSize(t,e)}blur(){const{source:t,direction:e,threshold:s}=i(this,U).uniforms;t.value=this.input.texture,s.value=Ws,e.value.set(1.5/this.input.width,0),u(this,K,_t).call(this,i(this,U),i(this,F)),t.value=i(this,F).texture,s.value=0,e.value.set(0,1.5/this.input.height),u(this,K,_t).call(this,i(this,U),this.input)}addToScreen(t){i(this,N).uniforms.source.value=this.input.texture,i(this,N).uniforms.strength.value=t,u(this,K,_t).call(this,i(this,N),null)}dispose(){this.input.dispose(),i(this,F).dispose(),i(this,I).geometry.dispose(),i(this,U).dispose(),i(this,N).dispose()}}F=new WeakMap,Ht=new WeakMap,I=new WeakMap,U=new WeakMap,N=new WeakMap,K=new WeakSet,_t=function(t,e){i(this,I).material=t,this.renderer.setRenderTarget(e),this.renderer.render(i(this,I),i(this,Ht))};const jt=new Bt(-.13,.135,-.98).normalize();function Fs(){const l=new Ke(11065578,862754,.5),t=new Je(14085375,.62);t.position.copy(jt).setY(.75);const e=new ts(13497343,.3,3.4,1.6);return e.position.set(0,.75,0),{lights:[l,t,e],lamp:e}}const Is=`varying float vGlow;

void main() {
  float d = length(gl_PointCoord - .5) * 2.;
  gl_FragColor = vec4(vec3(1., .86, .5), (exp(-d * d * 26.) + exp(-d * d * 5.) * .22 * (1. - d)) * vGlow * step(d, 1.));
}
`,Us=`attribute float seed;
uniform float time, viewHeight, lit;
varying float vGlow;

void main() {
  vec3 p = position + vec3(sin(time * .31 + seed), sin(time * .43 + seed * 1.7) * .5, cos(time * .27 + seed * 1.3)) * .28;
  vec4 m = viewMatrix * vec4(p, 1.);
  vGlow = (.25 + .75 * pow(.5 + .5 * sin(time * 1.1 + seed * 3.), 2.)) * lit;
  gl_PointSize = viewHeight * .035 / -m.z;
  gl_Position = projectionMatrix * m;
}
`;function Ns({time:l,viewHeight:t,lit:e}){const s=be.fireflies,n=new Float32Array(s*3),r=new Float32Array(s);for(let c=0;c<s;c++){const p=c*2.4,v=.5+3.2*Math.sqrt(c/s);n.set([Math.cos(p)*v,.15+c*.37%1*1.3,Math.sin(p)*v],c*3),r[c]=c*7.3}const o=new ze;o.setAttribute("position",new Jt(n,3)),o.setAttribute("seed",new Jt(r,1));const h=new Me(o,new G({uniforms:{time:l,viewHeight:t,lit:e},transparent:!0,depthWrite:!1,blending:xe,vertexShader:Us,fragmentShader:Is}));return h.frustumCulled=!1,h.renderOrder=9,h}const Hs=.42;function Vs({time:l,viewHeight:t}){const e=new te;e.scale.setScalar(Hs);const s=Array.from({length:26},(o,h)=>{const c=h*2.4,p=4+7*(h*.377%1);return[Math.cos(c)*p,2.3+2.4*(h*.618%1),Math.sin(c)*p]}),n=ls(s,{time:l,viewHeight:t,size:.34}),r=[{...ue({feathers:"snowy",flying:!0,letter:!0}),way:{y:3.4,radiusX:5.4,radiusZ:5,turns:.045}},{...ue({feathers:"tawny",flying:!0,phase:3}),way:{y:4.4,radiusX:8,radiusZ:7,turns:-.04,phase:2}},{group:us(),way:{y:3.8,radiusX:7,radiusZ:7.5,turns:.07,phase:4,bank:.6}}];return e.add(n.group,...r.map(o=>o.group)),ms(e),{group:e,update(o){n.update();for(const{group:h,way:c,update:p}of r)ps(h,o,c),p==null||p(o)}}}const Gs=`varying vec3 vDir;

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
`,Bs=`varying vec3 vDir;

void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}
`,Ce=`// Night sky for a direction d: gradient, moon with halo, far hills.
// Shared by the sky dome and by the reflections in the water.
uniform vec3 moonDir;
uniform float time;

// One tower of the castle: middle, half width, height, height of the roof
float tower(vec2 p, float x, float w, float h, float roof) {
  float across = abs(p.x - x);
  float body = smoothstep(w + .0015, w, across) * step(p.y, h);
  float top = smoothstep(.0015, 0., across - w * 1.3 * (1. - (p.y - h) / roof)) * step(h, p.y);
  return max(body, top);
}

float castle(vec2 p) {
  float c = tower(p, .30, .012, .175, .055);
  c = max(c, tower(p, .272, .017, .135, .045));
  c = max(c, tower(p, .335, .015, .14, .045));
  c = max(c, tower(p, .215, .011, .115, .035));
  c = max(c, tower(p, .385, .013, .118, .04));
  c = max(c, tower(p, .165, .009, .085, .03));
  c = max(c, tower(p, .43, .009, .088, .03));
  c = max(c, tower(p, .30, .05, .095, .038));
  return max(c, step(abs(p.x - .298), .13) * step(p.y, .07));
}

vec3 sky(vec3 d) {
  float y = max(d.y, 0.);
  vec3 c = mix(vec3(.12, .27, .33), vec3(.012, .04, .08), smoothstep(0., .5, y));
  float m = max(dot(d, moonDir), 0.);
  c += vec3(.62, .78, .86) * (pow(m, 14.) * .16 + pow(m, 220.) * .35);
  c = mix(c, vec3(.97, .98, .93), smoothstep(.99935, .9995, m));
  float a = atan(d.x, d.z);
  float hills = .05 + .018 * sin(a * 3. + .6) + .011 * sin(a * 8. + 2.) + .006 * sin(a * 21.) + .004 * sin(a * 47. + 1.);
  vec3 far = mix(vec3(.10, .22, .27), vec3(.022, .06, .075), smoothstep(0., .05, y));
  vec3 seen = mix(far, c, smoothstep(hills - .003, hills + .004, y));
  // The castle stands on the hills, with a light in many of its windows
  vec2 p = vec2((atan(d.x, -d.z) - .1) * 2. + .3, (y - .026) * 2.);
  float inside = castle(p) * step(d.z, 0.) * step(.028, y);
  vec2 grid = p * vec2(125., 80.), at = fract(grid) - .5;
  float lit = step(.52, fract(sin(dot(floor(grid), vec2(12.9, 78.2))) * 43758.5)) * step(.05, p.y) * step(abs(at.x), .17) * step(abs(at.y), .27);
  return mix(seen, mix(vec3(.028, .05, .075), vec3(1., .72, .32), lit * castle(p + vec2(.004, .006)) * castle(p + vec2(-.004, .006))), inside);
}
`;function js(l){return new Tt(new es(40,48,24),new G({side:ss,depthWrite:!1,uniforms:{moonDir:{value:jt},time:l},vertexShader:Bs,fragmentShader:Ce+Gs}))}const Xs=`void main() {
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
`,qt=90,qs=3.2,ve=-9;var J,vt,tt;class Ys{constructor(t){a(this,J,new Float32Array(qt*3).fill(ve));a(this,vt,new Float32Array(qt*3));a(this,tt,0);const e=new ze;e.setAttribute("position",new Jt(i(this,J),3)),this.points=new Me(e,new G({uniforms:{viewHeight:t},transparent:!0,depthWrite:!1,vertexShader:$s,fragmentShader:Xs})),this.points.frustumCulled=!1,this.points.renderOrder=8}splash(t,e,s,n){for(let r=0;r<s;r++){const o=r*2.4+Math.random(),h=(.12+Math.random()*.3)*n,c=i(this,tt)*3;i(this,J).set([t+Math.cos(o)*.03,.01,e+Math.sin(o)*.03],c),i(this,vt).set([Math.cos(o)*h,(.65+Math.random()*.8)*n,Math.sin(o)*h],c),m(this,tt,(i(this,tt)+1)%qt)}}update(t){const e=i(this,J),s=i(this,vt);for(let n=1;n<e.length;n+=3)if(!(e[n]<-1)){s[n]-=qs*t;for(let r=n-1;r<=n+1;r++)e[r]+=s[r]*t;e[n]<0&&(e[n]=ve)}this.points.geometry.attributes.position.needsUpdate=!0}}J=new WeakMap,vt=new WeakMap,tt=new WeakMap;const Qs=[[.98,.75,.46],[-1.05,.62,.42],[.35,-1.2,.5],[-.95,-.75,.36],[1.5,-.45,.34],[-.2,1.45,.33],[-1.85,-.1,.28],[1.95,.6,.24],[-1.5,1.4,.26]],ge=3.1;function Zs(l){const t=ys(l);return new is({map:t,bumpMap:t,bumpScale:.006,roughness:.6,metalness:0,side:ns})}var x,et,gt,g,Oe,Re,De,_e,Le,We;class Ks{constructor({reducedMotion:t,onWake:e}){a(this,g);a(this,x,null);a(this,et);a(this,gt);m(this,et,t),m(this,gt,e);const s=[0,.5,1].map(Zs);this.pads=Qs.map(([n,r,o],h)=>({mesh:new Tt(ds(o,h),s[h%3]),x:n,z:r,radius:o,vx:0,vz:0,angle:h*1.9+.6,spin:0,rock:0,phase:h*2.3,sinceWake:0})),this.meshes=this.pads.map(n=>n.mesh)}padOf(t){return this.pads.find(e=>e.mesh===t)}get isDragging(){return i(this,x)!==null}grab(t,e){m(this,x,{pad:t,offsetX:t.x-e.x,offsetZ:t.z-e.z,x:t.x,z:t.z}),t.rock=.09}dragTo(t){i(this,x).x=t.x+i(this,x).offsetX,i(this,x).z=t.z+i(this,x).offsetZ}release(){m(this,x,null)}push(t,e,s){for(const n of this.pads){const r=n.x-t,o=n.z-e,h=Math.hypot(r,o)+.05,c=s*1.5/(1+h*h*5);n.vx+=r/h*c,n.vz+=o/h*c,n.rock=Math.min(.12,n.rock+s*.35/(1+h*2))}}update(t,e){for(const s of this.pads)u(this,g,Oe).call(this,s,t),u(this,g,Re).call(this,s,t),u(this,g,De).call(this,s,t),u(this,g,_e).call(this,s,t,e),u(this,g,Le).call(this,s,t),u(this,g,We).call(this,s,e)}}x=new WeakMap,et=new WeakMap,gt=new WeakMap,g=new WeakSet,Oe=function(t,e){var n;if(((n=i(this,x))==null?void 0:n.pad)!==t)return;const s=Math.min(1,e*10);t.vx+=(D((i(this,x).x-t.x)*9,-4,4)-t.vx)*s,t.vz+=(D((i(this,x).z-t.z)*9,-4,4)-t.vz)*s},Re=function(t,e){const s=Math.hypot(t.x,t.z)||.01,n=.22+t.radius*.85;let r=0;s<n?r=(n-s)*14*e:s>ge&&(r=-(s-ge)*5*e),t.vx+=t.x/s*r,t.vz+=t.z/s*r},De=function(t,e){for(const s of this.pads){if(s===t)continue;const n=t.x-s.x,r=t.z-s.z,o=Math.hypot(n,r)||.01,h=(t.radius+s.radius)*.97-o;if(h<=0)continue;const c=h*16*e;t.vx+=n/o*c,t.vz+=r/o*c,t.spin+=h*e*1.5}},_e=function(t,e,s){i(this,et)||(t.vx+=Math.sin(s*.23+t.phase)*.006*e,t.vz+=Math.cos(s*.19+t.phase)*.006*e);const n=Math.exp(-e*1.3);t.vx*=n,t.vz*=n,t.spin=(t.spin+(t.vx*.12-t.vz*.08)*e)*n,t.x+=t.vx*e,t.z+=t.vz*e,t.angle+=t.spin*e,t.rock*=Math.exp(-e*.9)},Le=function(t,e){const s=Math.hypot(t.vx,t.vz);if(t.sinceWake+=s*e,t.sinceWake<=.2||s<=.12)return;t.sinceWake=0;const n=t.radius*.7/s;i(this,gt).call(this,t.x-t.vx*n,t.z-t.vz*n,Math.min(.16,s*.12))},We=function(t,e){const s=i(this,et)?0:1;t.mesh.position.set(t.x,.022+Math.sin(e*.9+t.phase)*.004*s,t.z),t.mesh.rotation.set(Math.sin(e*3.1+t.phase)*t.rock+Math.sin(e*.8+t.phase)*.008*s+t.vz*.05,t.angle,Math.cos(e*2.7+t.phase)*t.rock-t.vx*.05,"XZY")};const Js=`uniform sampler2D map;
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
`,ei=[{count:9,length:1.08,width:.25,baseAngle:95,tipAngle:62,twist:0},{count:9,length:1.04,width:.26,baseAngle:79,tipAngle:40,twist:.5},{count:8,length:.97,width:.25,baseAngle:62,tipAngle:26,twist:0},{count:8,length:.85,width:.23,baseAngle:46,tipAngle:16,twist:.5},{count:6,length:.66,width:.2,baseAngle:33,tipAngle:9,twist:.1}];var wt,O,xt,Vt,Ee;class si{constructor({time:t,textures:e,reducedMotion:s}){a(this,Vt);lt(this,"group",new te);lt(this,"petals",[]);a(this,wt,fs());a(this,O,0);a(this,xt);m(this,xt,s),ei.forEach((n,r)=>u(this,Vt,Ee).call(this,n,r,t,e)),this.group.add(i(this,wt).group),this.meshes=this.petals.map(n=>n.mesh)}petalOf(t){return this.petals.find(e=>e.mesh===t)}touch(t,e,s){t.mesh.material.uniforms.hit.value.set(e.x,e.y,s,1),t.nodVelocity+=.9}rock(t,e,s){m(this,O,Math.min(1,i(this,O)+s*2/(1+Math.hypot(t,e)*2)))}update({dt:t,now:e,openness:s,hovered:n}){const r=i(this,xt);i(this,wt).update(s),m(this,O,i(this,O)*Math.exp(-t*.8)),r||this.group.rotation.set(Math.sin(e*2.1)*.02*i(this,O)+Math.sin(e*.6)*.006,0,Math.cos(e*1.8)*.02*i(this,O)+Math.cos(e*.5)*.006);for(const o of this.petals){const h=D(s*1.3-o.ring*.07,0,1),c=h*(2-h);o.nodVelocity+=(-o.nod*38-o.nodVelocity*3.2)*t,o.nod+=o.nodVelocity*t,o.warmth+=((n===o?1:0)-o.warmth)*Math.min(1,t*7);const p=r?0:Math.sin(e*.8+o.phase)*.011;o.mesh.material.uniforms.warm.value=o.warmth,o.mesh.rotation.x=-o.closedAngle*(1-c)+(o.lean+p)*c+o.nod*.14,o.mesh.scale.setScalar(.62+.38*c)}}sortPetals(t){this.group.updateMatrixWorld(!0);for(const{mesh:e,middle:s}of this.petals)e.localToWorld(s.copy(e.geometry.userData.middle)),e.renderOrder=-s.distanceTo(t.position)}}wt=new WeakMap,O=new WeakMap,xt=new WeakMap,Vt=new WeakSet,Ee=function(t,e,s,n){const r=vs(t);for(let o=0;o<t.count;o++){const h=this.petals.length,c=new G({vertexShader:ti,fragmentShader:Js,transparent:!0,depthWrite:!1,uniforms:{map:{value:n.forPetal(h)},moonDir:{value:jt},hit:{value:new Pe(0,0,-99,0)},phase:{value:h*1.7},warm:{value:0},time:s}}),p=new Tt(r,c);p.position.z=.05;const v=new te;v.rotation.y=(o+t.twist+Math.sin(h*5)*.09)/t.count*ee,v.position.y=.07+e*.012,v.add(p),this.group.add(v),this.petals.push({mesh:p,ring:e,closedAngle:cs((t.baseAngle+t.tipAngle)/2+7+e*1.5),phase:h*1.7,lean:Math.sin(h*3.1)*.045,nod:0,nodVelocity:0,warmth:0,middle:new Bt})}};const ii=`uniform sampler2D reflection;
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
`,Yt=14;var yt,st;class oi{constructor(t){a(this,yt,Array.from({length:Yt},()=>new Pe(0,0,-99,0)));a(this,st,0);this.reflection=new ye(4,4,{minFilter:Wt,magFilter:Wt}),this.reflection.texture.encoding=ce,this.uniforms={reflection:{value:this.reflection.texture},resolution:{value:new he},moonDir:{value:jt},ripples:{value:i(this,yt)},lit:{value:0},time:t},this.mesh=new Tt(new os(38,64).rotateX(-Math.PI/2),new G({defines:{RIPPLE_COUNT:Yt},uniforms:this.uniforms,vertexShader:ni,fragmentShader:Ce+ii}))}addRipple(t,e,s){i(this,yt)[i(this,st)].set(t,e,this.uniforms.time.value,s),m(this,st,(i(this,st)+1)%Yt)}setResolution(t,e){this.uniforms.resolution.value.set(t,e)}dispose(){this.reflection.dispose()}}yt=new WeakMap,st=new WeakMap;const Qt=10,Zt=19,A=be.petalTextureWidth,b=A*2,we=A*gs,Rt=32;function Kt(l,t){const e=document.createElement("canvas");return e.width=l,e.height=t,e}var H,k,zt,Mt,it,nt,Pt,ot,M,re,ae,Fe,Ie;class ri{constructor(t){a(this,M);a(this,H,Kt(A,b));a(this,k,Kt(A/8,b/8));a(this,zt,`600 ${Rt}px ${getComputedStyle(document.documentElement).getPropertyValue("--noto").trim()}`);a(this,Mt,[]);a(this,it,0);a(this,nt,0);a(this,Pt,!1);a(this,ot,()=>{i(this,Pt)||(clearTimeout(i(this,nt)),m(this,nt,setTimeout(()=>u(this,M,re).call(this),300)))});var e,s;this.textures=Array.from({length:Qt},()=>{const n=new rs(Kt(A,b));return n.anisotropy=t,n}),u(this,M,re).call(this),document.fonts.ready.then(i(this,ot)),(s=(e=document.fonts).addEventListener)==null||s.call(e,"loadingdone",i(this,ot))}forPetal(t){return this.textures[t*3%Qt]}dispose(){var t,e;m(this,Pt,!0),clearTimeout(i(this,it)),clearTimeout(i(this,nt)),(e=(t=document.fonts).removeEventListener)==null||e.call(t,"loadingdone",i(this,ot));for(const s of this.textures)s.dispose()}}H=new WeakMap,k=new WeakMap,zt=new WeakMap,Mt=new WeakMap,it=new WeakMap,nt=new WeakMap,Pt=new WeakMap,ot=new WeakMap,M=new WeakSet,re=function(){const t=i(this,H).getContext("2d");t.font=i(this,zt),m(this,Mt,$t.map(e=>t.measureText(e).width/Rt)),u(this,M,ae).call(this,0)},ae=function(t){clearTimeout(i(this,it)),!(t>=Qt)&&(u(this,M,Fe).call(this,t),u(this,M,Ie).call(this,this.textures[t]),m(this,it,setTimeout(()=>u(this,M,ae).call(this,t+1),30)))},Fe=function(t){const e=i(this,H).getContext("2d"),s=(r,o)=>A/2+r*we*me(o);let n=t*37;e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,A,b),e.font=i(this,zt),e.textAlign="center",e.textBaseline="middle";for(let r=0;r<Zt;r++){const o=((r+.5)/Zt*2-1)*.965,h=v=>2*we*me(v)/Zt*1.08;let c=.05+.012*(r%4),p=0;for(;c<.985;){const v=n*83%$t.length,B=Ct=>i(this,Mt)[v]*Ct/b;let _=h(Math.min(c+.04,.95));for(let Ct=0;Ct<2;Ct++)_=h(Math.min(c+B(_)/2,.97));const ct=c+B(_);if(_<5){c+=.012;continue}if(ct>.993){if(n++,++p>40)break;continue}const j=(c+ct)/2;e.fillStyle=j<.3?`rgb(${225+j*95|0},${238+j*50|0},${170+j*270|0})`:"#fbfeff",e.save(),e.translate(s(o,j),b*(1-j)),e.rotate(Math.atan2(-(ct-c)*b,s(o,ct)-s(o,c))),e.scale(_/Rt,_/Rt),e.fillText($t[v],0,0),e.restore(),n++,c=ct+_*.16/b}}},Ie=function(t){const e=i(this,k).getContext("2d");e.clearRect(0,0,i(this,k).width,i(this,k).height),e.drawImage(i(this,H),0,0,i(this,k).width,i(this,k).height);const s=t.image.getContext("2d");s.globalCompositeOperation="copy",s.fillStyle="rgba(9,46,60,.6)",s.fillRect(0,0,A,b),s.globalCompositeOperation="source-over",s.globalAlpha=.42,s.drawImage(i(this,k),0,0,A,b),s.globalAlpha=1,s.drawImage(i(this,H),0,0),t.needsUpdate=!0};const ai=5200,hi=.05;var V,bt,St,Gt,At,R,kt,P,z,rt,f,Ue,Ne,at,ht,He,Ve,Ge,Be,Lt;class gi{constructor({canvas:t,container:e,reducedMotion:s}){a(this,f);a(this,V,{value:0});a(this,bt,{value:600});a(this,St,new ws);a(this,Gt,performance.now());a(this,At,performance.now());a(this,R,0);a(this,kt,0);a(this,P,0);a(this,z,null);a(this,rt,0);a(this,at,()=>{const t=this.container.clientWidth||1,e=this.container.clientHeight||1,{pixelRatio:s}=i(this,St),n=Math.round(t*s),r=Math.round(e*s);this.renderer.setPixelRatio(s),this.renderer.setSize(t,e,!1),this.water.reflection.setSize(n>>1||1,r>>1||1),this.glowPass.setSize(n>>2||1,r>>2||1),i(this,bt).value=r,this.rig.setSize(t,e),this.picker.setSize(t,e),this.screen={width:t*s,height:e*s}});a(this,ht,t=>{const e=t-i(this,At);m(this,At,t),i(this,St).measure(e)&&i(this,at).call(this),u(this,f,He).call(this,t,D(e/1e3,0,hi)),u(this,f,Ge).call(this),m(this,R,requestAnimationFrame(i(this,ht)))});this.container=e,this.reducedMotion=s,this.renderer=new as({canvas:t,antialias:!0}),this.renderer.outputEncoding=ce,this.renderer.autoClear=!1,this.renderer.setClearColor(0,0),u(this,f,Ue).call(this),u(this,f,Ne).call(this,t),i(this,at).call(this),this.resizeObserver=new ResizeObserver(i(this,at)),this.resizeObserver.observe(e),m(this,R,requestAnimationFrame(i(this,ht)))}setAnticipation(t){m(this,kt,t*.018)}bloom(){i(this,z)??m(this,z,{startedAt:performance.now(),from:i(this,P)})}zoomIn(){this.rig.zoomBy(1.5,this.picker.flowerPoint())}zoomOut(){this.rig.zoomBy(1/1.5)}resetView(){this.rig.reset()}setPaused(t){cancelAnimationFrame(i(this,R)),t||m(this,R,requestAnimationFrame(i(this,ht)))}dispose(){cancelAnimationFrame(i(this,R)),this.resizeObserver.disconnect(),this.controls.dispose(),this.petalTextures.dispose(),this.water.dispose(),this.glowPass.dispose(),xs(this.scene),this.renderer.dispose()}touchPetal(t,e){this.lotus.touch(t,e,i(this,V).value),m(this,rt,1.6)}disturbWater({x:t,z:e},s){this.water.addRipple(t,e,s),this.lilyPads.push(t,e,s),this.lotus.rock(t,e,s)}splash({x:t,z:e},s,n){this.droplets.splash(t,e,s,n)}}V=new WeakMap,bt=new WeakMap,St=new WeakMap,Gt=new WeakMap,At=new WeakMap,R=new WeakMap,kt=new WeakMap,P=new WeakMap,z=new WeakMap,rt=new WeakMap,f=new WeakSet,Ue=function(){const t=i(this,V),e=i(this,bt),{reducedMotion:s}=this;this.scene=new hs;const{lights:n,lamp:r}=Fs();this.lamp=r,this.sky=js(t),this.petalTextures=new ri(this.renderer.capabilities.getMaxAnisotropy()),this.lotus=new si({time:t,textures:this.petalTextures,reducedMotion:s}),this.water=new oi(t),this.droplets=new Ys(e),this.lilyPads=new Ks({reducedMotion:s,onWake:(o,h,c)=>this.water.addRipple(o,h,c)}),this.fireflies=Ns({time:t,viewHeight:e,lit:this.water.uniforms.lit}),this.magic=Vs({time:t,viewHeight:e}),this.glowPass=new Es(this.renderer),this.unreflected=[this.sky,this.water.mesh,this.droplets.points,...this.lilyPads.meshes,this.fireflies,this.magic.group],this.scene.add(...n,this.lotus.group,...this.unreflected)},Ne=function(t){const{lotus:e,lilyPads:s}=this;this.rig=new Ss,this.picker=new Ts({camera:this.rig.camera,lotus:e,lilyPads:s}),this.controls=new Ds({canvas:t,rig:this.rig,picker:this.picker,lilyPads:s,scene:this})},at=new WeakMap,ht=new WeakMap,He=function(t,e){const s=(t-i(this,Gt))/1e3;i(this,V).value=s;const n=i(this,z)?t-i(this,z).startedAt:-1;u(this,f,Ve).call(this,n,e),m(this,rt,i(this,rt)*Math.exp(-e*.75)),this.water.uniforms.lit.value=.35+.65*i(this,P)+i(this,rt),this.lamp.intensity=.1+.22*i(this,P),this.droplets.update(e),this.lotus.update({dt:e,now:s,openness:i(this,P),hovered:this.controls.hovered}),this.lilyPads.update(e,s),this.magic.update(this.reducedMotion?0:s),i(this,z)&&n<300&&this.rig.faceFront(),this.rig.update({dt:e,timestamp:t,unlocked:i(this,z)!==null,slow:i(this,z)!==null&&n<5e3,autoTurn:!this.reducedMotion}),this.lotus.sortPetals(this.rig.camera)},Ve=function(t,e){if(!i(this,z)){m(this,P,i(this,P)+(i(this,kt)-i(this,P))*Math.min(1,e*1.6));return}const s=this.reducedMotion?1:D(t/ai,0,1);m(this,P,i(this,z).from+(1-i(this,z).from)*(s*s*(3-2*s)))},Ge=function(){u(this,f,Be).call(this);const{input:t}=this.glowPass;this.water.setResolution(t.width,t.height),u(this,f,Lt).call(this,t),this.glowPass.blur(),this.water.setResolution(this.screen.width,this.screen.height),u(this,f,Lt).call(this,null);const e=.5+.4*i(this,P)+.06*Math.sin(i(this,V).value*1.2);this.glowPass.addToScreen(e/(1+(this.rig.zoom-1)*.25))},Be=function(){for(const t of this.unreflected)t.visible=!1;this.lotus.group.scale.y=-1,u(this,f,Lt).call(this,this.water.reflection),this.lotus.group.scale.y=1;for(const t of this.unreflected)t.visible=!0},Lt=function(t){this.renderer.setRenderTarget(t),this.renderer.clear(),this.renderer.render(this.scene,this.rig.camera)};export{gi as LotusScene};
