var U=n=>{throw TypeError(n)};var Q=(n,t,e)=>t.has(n)||U("Cannot "+e);var c=(n,t,e)=>(Q(n,t,"read from private field"),e?e.call(n):t.get(n)),p=(n,t,e)=>t.has(n)?U("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(n):t.set(n,e),g=(n,t,e,o)=>(Q(n,t,"write to private field"),o?o.call(n,e):t.set(n,e),e),y=(n,t,e)=>(Q(n,t,"access private method"),e);import{d as ye,V as R,e as Z,a as x,c as re,b as B,G as M,D as ce,P as $,n as xe,B as Me,C as Y,S as K,u as Se,v as ze,M as be,I as Pe,O as ke,j as Te,w as J,k as Ae,W as Fe,s as Ce,p as Oe,h as Le,q as Re,x as Ee,r as Ge,H as De,y as Ve,R as _e,g as je}from"./three-BYxC1wcA.js";import{c as H}from"./math-B4BgQ-1T.js";import{j as Ie,k as qe,b as he,l as He,m as de,h as We,n as Xe,G as Be}from"./createSnitch-BAA7val5.js";import{e as Ne,a as Qe,b as W,f as Ze,c as ee,g as $e,Q as Ke,d as Ue,t as Ye}from"./fly-CymS02cZ.js";import{P as Je}from"./index-C1T3ifUG.js";import{c as et}from"./createLeafTexture-Dq-oSKMF.js";import"./react-CpBKTXw1.js";const l=(n,t,e)=>new R(n,t,e),te=1.9,G={pond:{at:l(-7.4,0,-6),hand:0,way:[l(-1.7,0,-1.1),l(-3.2,0,-2.9),l(-4.3,0,-3.3),l(-5.6,0,-4.6)],eye:l(-.6,2.3,3.6),look:l(-3.9,.7,-3)},museum:{at:l(0,0,-13.5),hand:0,way:[l(0,0,-1.9),l(.7,0,-4.2),l(-.5,0,-6.6),l(0,0,-9.2)],eye:l(1.9,2.5,5),look:l(-.2,1.1,-5)},diary:{at:l(7.4,0,-6),hand:1,way:[l(1.7,0,-1.1),l(3.2,0,-2.9),l(4.3,0,-3.3),l(5.6,0,-4.6)],eye:l(.6,2.3,3.6),look:l(3.9,.7,-3)}},le=({way:n})=>new ye(n),b={arrival:{eye:l(0,11,25),look:l(0,1.5,-6)},welcome:{eye:l(0,1.75,5),look:l(0,.95,0)},portrait:{eye:l(.35,1.7,2.7),look:l(0,1.3,0)},choice:{eye:l(0,4.2,11.5),look:l(0,.2,-3)}},tt=n=>Je.find(({place:t})=>t===n).name;function se(n,t,[e,o,h],[s,a,i]){const r=new x(new Me(e,o,h),t);return r.position.set(s,a,i),r.castShadow=r.receiveShadow=!0,n.add(r),r}function st({stone:n,petalMaterial:t}){const e=new M,o=new x(new xe(1.75,.16,18,72).rotateX(Math.PI/2),n);o.position.y=.12,o.castShadow=o.receiveShadow=!0;const h=new x(new $(6.5,6.5).rotateX(-Math.PI/2),new B({map:he("255,247,222"),transparent:!0,depthWrite:!1}));h.position.y=.04;const s=de(t),a=Ne();return a.update(1),s.add(a.group),s.position.y=.28,e.add(o,h,s),{group:e,update(i){s.scale.setScalar(1.5+Math.sin(i*.9)*.025),s.rotation.y=i*.05,h.material.opacity=.75+Math.sin(i*.9)*.2}}}function at(){const n=He();n.position.z=-1.5;const t=new M;return t.add(n),{group:t}}function ot(){const n=new M,t=Ie();se(n,t,[2.3,.2,1.7],[0,.1,0]),se(n,t,[1.8,.5,1.2],[0,.45,0]);const e=new M,o=qe(tt("diary")),h=new B({map:o,side:ce}),s=.62;let a=e;const i=[];for(let d=0;d<5;d++){const u=new M;u.position.x=d?s:0;const k=new $(s,2.1).translate(s/2,0,0),f=k.attributes.uv;for(let w=0;w<f.count;w++)f.setX(w,(d+f.getX(w))/5);const L=new x(k,h);L.castShadow=!0,u.add(L),a.add(u),a=u,i.push(u)}const r=new x(new $(5,4),new B({map:he("255,205,120"),transparent:!0,opacity:.35,depthWrite:!1}));return r.position.set(0,2.1,-.7),n.add(r,e),{group:n,update(d){const u=.34+.1*Math.sin(d*.8);i.forEach((k,f)=>k.rotation.y=f?(f%2?2:-2)*u:-u),e.position.set(-s*2.5*Math.cos(u),2.15+Math.sin(d*1.1)*.07,0),e.rotation.x=-.1}}}function nt(n){const t=new Z({color:9275284,roughness:.75});return Object.entries({pond:st,museum:at,diary:ot}).map(([o,h])=>{const s=h({stone:t,petalMaterial:n}),{at:a}=G[o];s.group.position.copy(a),s.group.rotation.y=Math.atan2(-a.x,4-a.z);const i=new x(new re(o==="museum"?3.6:2.1,12,8),new B({visible:!1}));return i.position.y=1.5,i.userData.place=o,s.group.add(i),{place:o,target:i,...s}})}const it=Array.from({length:46},(n,t)=>{const e=(t*.618%1)**.8;return[(t%2?1:-1)*(1.7+5.5*(t*.377%1)),2.2+2.9*(t*.271%1),1.2-11*e]}),rt=[{make:()=>W({feathers:"snowy",flying:!0,letter:!0}),size:1.5,way:{y:3.7,z:-3.5,radiusX:6,radiusZ:5,turns:.05}},{make:()=>W({feathers:"tawny",flying:!0,phase:2}),size:1.3,way:{y:5.4,z:-8,radiusX:8,radiusZ:5,turns:-.042,phase:2}},{make:()=>W({feathers:"grey",flying:!0,phase:5}),size:1.2,way:{x:2,y:7,z:-12,radiusX:7,radiusZ:4,turns:.047,phase:4}},{make:()=>({group:ee()}),size:1,way:{y:4.6,z:-5,radiusX:7.5,radiusZ:4,turns:.075,phase:3,bank:.6}},{make:()=>({group:ee()}),size:1,way:{y:3.2,z:-6,radiusX:5,radiusZ:3,turns:-.085,phase:1,bank:.6}},{make:We,size:1.1,way:{y:2.2,z:.4,radiusX:1.7,radiusZ:1.1,turns:.16,rise:.55}}];function ct({time:n,viewHeight:t}){const e=new M,o=Qe(it,{time:n,viewHeight:t,size:.95});e.add(o.group);const h=rt.map(({make:a,size:i,way:r})=>{const d=a();return d.group.scale.setScalar(i),e.add(d.group),{...d,way:r}}),s=[{feathers:"tawny",x:-1.45,z:.75,turn:.5,phase:1},{feathers:"snowy",x:1.5,z:.6,turn:-.5,phase:4}].map(({x:a,z:i,turn:r,...d})=>{const u=W(d);return u.group.position.set(a,.1,i),u.group.rotation.y=r,u.group.scale.setScalar(.95),e.add(u.group),u});return{group:e,update(a){o.update();for(const{group:i,way:r,update:d}of h)Ze(i,a,r),d==null||d(a);for(const i of s)i.update(a)}}}const ae=8,ht=.9,X=.1,oe=X;function dt({settled:n}){const t=new M,e=new M,o=new Z({color:10130592,roughness:.85});for(const[s,a,i]of[[te,.2,X-.1],[te+.16,.1,X-.11]]){const r=new x(new Y(s,s+.05,a,64),o);r.position.y=i,r.receiveShadow=!0,e.add(r)}t.add(e);const h=Object.entries(G).map(([s,a],i)=>{const r=new Z({color:10130592,roughness:.85,emissive:16762977,emissiveIntensity:0}),d=le(a),u=Array.from({length:ae},(k,f)=>{const L=.44+.05*Math.sin(f*2.7+i),w=new x(new Y(L,L+.05,.22,9+f%3*2),r);return d.getPointAt((f+.35)/(ae-.3),w.position),w.position.x+=.07*Math.sin(f*4.1),w.rotation.y=f*1.3,w.receiveShadow=w.castShadow=!0,t.add(w),w});return{place:s,material:r,stones:u,delay:1.2+i*.35,light:0}});return{group:t,update(s,a,i){for(const r of h)r.light+=((r.place===i?1:0)-r.light)*(1-Math.exp(-s*4)),r.material.emissiveIntensity=.05+r.light*(.55+.08*Math.sin(a*3)),r.stones.forEach((d,u)=>{const f=1-(1-(n?1:H((a-r.delay-u*.22)/ht,0,1)))**3;d.position.y=X-.11-(1-f)*.6})}}}const lt=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`,ue=`
float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9, 78.2, 37.7))) * 43758.5); }
vec3 night(vec3 d, float disc) {
  float y = max(d.y, 0.);
  vec3 c = mix(vec3(.30, .27, .42), vec3(.045, .06, .15), smoothstep(0., .42, y));
  c += vec3(.34, .17, .10) * exp(-y * 9.);
  // Thin clouds and the moon behind them
  float a = atan(d.x, -d.z);
  float cloud = sin(a * 3. + y * 9.) * sin(a * 7. - y * 21. + 1.) * .5 + sin(a * 13. + y * 33.) * .2;
  c += vec3(.10, .10, .16) * smoothstep(.1, .8, cloud) * smoothstep(.5, .12, y);
  vec3 moon = normalize(vec3(-.42, .40, -1.));
  float m = max(dot(normalize(d), moon), 0.);
  c += vec3(.55, .60, .78) * (pow(m, 22.) * .22 + pow(m, 260.) * .4 * disc);
  c = mix(c, vec3(1., .97, .88), disc * smoothstep(.9988, .9991, m));
  float far = .075 + .03 * sin(a * 3. + 1.) + .016 * sin(a * 8.) + .005 * sin(a * 31.);
  float near = .034 + .014 * sin(a * 5. + 3.) + .008 * sin(a * 13. + 1.) + .005 * abs(sin(a * 90.));
  c = mix(vec3(.155, .15, .25), c, smoothstep(far - .004, far + .006, y));
  c = mix(vec3(.07, .085, .14), c, smoothstep(near - .003, near + .004, y));
  return c;
}`,ut=`
varying vec3 vDir;
uniform float time;
${ue}
void main() {
  vec3 d = normalize(vDir), c = night(d, 1.);
  vec3 cell = floor(d * 130.);
  float s = hash(cell);
  if (s > .9945) c += vec3(1., .95, .85) * smoothstep(.4, 0., length(fract(d * 130.) - .5)) * (.55 + .45 * sin(time * 1.5 + s * 9000.)) * smoothstep(.12, .22, d.y);
  gl_FragColor = vec4(c, 1.);
}`,pt=`
varying vec3 vPos;
void main() {
  vPos = (modelMatrix * vec4(position, 1.)).xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.);
}`,mt=`
uniform float time;
varying vec3 vPos;
${ue}
void main() {
  vec3 V = cameraPosition - vPos;
  float far = length(V);
  V /= far;
  vec2 g = vec2(0.), x = vPos.xz;
  float f = 1.4, a = .035, an = .6;
  for (int i = 0; i < 6; i++) {
    vec2 d = vec2(cos(an), sin(an));
    g += d * a * cos(dot(x, d) * f + time * (.4 + sqrt(f) * .35) + float(i) * 1.7) / (1. + far * f * .015);
    f *= 1.7; a *= .84; an += 2.2;
  }
  vec3 N = normalize(vec3(-g.x, 1., -g.y));
  vec3 Q = reflect(-V, N);
  Q.y = abs(Q.y);
  float fresnel = .25 + .75 * pow(1. - max(dot(N, V), 0.), 2.5);
  vec3 c = mix(vec3(.035, .075, .13), night(Q, 0.), fresnel);
  // Candlelight from the castle and round the stone
  c += vec3(1., .62, .25) * .5 * exp(-pow(vPos.x * .28 + g.x * 9., 2.)) * smoothstep(-13., -7., vPos.z) * smoothstep(3., -5., vPos.z) * (.55 + 2.2 * g.y);
  c += vec3(1., .66, .3) * .2 * exp(-dot(vPos.xz, vPos.xz) * .06);
  // Rings that travel out from the round stone
  float r = length(vPos.xz);
  c += .05 * smoothstep(.96, 1., sin(r * 5. - time * 1.4)) * exp(-r * .22);
  c = mix(c, night(vec3(-V.x, .002, -V.z), 0.), smoothstep(16., 46., far));
  gl_FragColor = vec4(c, 1.);
}`,ft=`
attribute float seed;
uniform float time, viewHeight;
varying float vTurn, vFade;
void main() {
  vec3 p = position;
  float fall = mod(position.y - time * (.22 + .12 * fract(seed * 7.)), 7.);
  p.y = fall;
  p.x += sin(time * .5 + seed * 20.) * .7;
  p.z += cos(time * .4 + seed * 13.) * .5;
  vec4 m = viewMatrix * vec4(p, 1.);
  vTurn = seed * 6.28 + time * (.5 + seed);
  vFade = smoothstep(0., .6, fall) * smoothstep(7., 5.8, fall);
  gl_PointSize = viewHeight * (.085 + .05 * fract(seed * 3.)) / -m.z;
  gl_Position = projectionMatrix * m;
}`,gt=`
varying float vTurn, vFade;
void main() {
  vec2 q = gl_PointCoord - .5;
  float c = cos(vTurn), s = sin(vTurn);
  q = mat2(c, -s, s, c) * q;
  q.x /= .35 + .3 * abs(sin(vTurn * .7));
  float t = q.y + .5;
  float w = 1.32 * pow(max(t, 0.), .8) * pow(max(1. - t, 0.), .62) * .5;
  float shape = smoothstep(0., .05, w - abs(q.x));
  if (shape < .01) discard;
  gl_FragColor = vec4(mix(vec3(1., .93, .78), vec3(.95, .72, .70), t * t), shape * vFade * .8);
}`,pe=[[-3.4,1.6,.5],[3.6,1.2,.46],[-2.3,-5,.44],[2.5,-5.4,.5],[-6.6,-1.6,.42],[6.7,-1.7,.45],[-4,-9.5,.55],[4.2,-9.8,.5],[-10.6,-3.2,.5],[10.8,-3.4,.5],[-5.4,4.6,.55],[5.8,4.4,.5]];function vt(){const n=et(1),t=new be({map:n,color:11125940,emissive:1058332,side:ce}),e=pe.flatMap(([s,a,i],r)=>[{x:s+.75*Math.cos(r*2.4),z:a+.75*Math.sin(r*2.4),scale:.55+.2*(r%3),turn:r},{x:s-.8*Math.cos(r*1.9),z:a-.8*Math.sin(r*1.9),scale:.4+i*.4,turn:r*2.1}]),o=new Pe($e(1,1),t,e.length),h=new ke;return e.forEach(({x:s,z:a,scale:i,turn:r},d)=>{h.position.set(s,.012+d%4*.004,a),h.rotation.y=r,h.scale.setScalar(i),h.updateMatrix(),o.setMatrixAt(d,h.matrix)}),o.frustumCulled=!1,o}function wt({time:n,viewHeight:t}){const o=new Float32Array(270),h=new Float32Array(90);for(let i=0;i<90;i++)o.set([i*.618%1*24-12,i*.377%1*7,i*.271%1*20-13],i*3),h[i]=i*.733%1;const s=new Te;s.setAttribute("position",new J(o,3)),s.setAttribute("seed",new J(h,1));const a=new Ae(s,new K({uniforms:{time:n,viewHeight:t},vertexShader:ft,fragmentShader:gt,transparent:!0,depthWrite:!1}));return a.frustumCulled=!1,a.renderOrder=5,a}function yt({time:n,viewHeight:t,petalMaterial:e}){const o=new M,h=new x(new re(55,48,24),new K({uniforms:{time:n},side:Se,depthWrite:!1,vertexShader:lt,fragmentShader:ut}));h.renderOrder=-1;const s=new x(new ze(52,64).rotateX(-Math.PI/2),new K({uniforms:{time:n},vertexShader:pt,fragmentShader:mt})),a=de(e,pe.map(([i,r,d],u)=>({x:i,y:.03,z:r,scale:d,turn:u*1.3})));return o.add(h,s,vt(),a,wt({time:n,viewHeight:t})),o}const ne=2.6,xt=.8,ie=1.9;var S,T,N,D,A,V,_,F,C,v,j,P,I,z,m,me,fe,ge,E,O,q,ve,we;class Ft{constructor({canvas:t,container:e,reducedMotion:o,settled:h,onChoose:s}){p(this,m);p(this,S,{value:0});p(this,T,{value:600});p(this,N,performance.now());p(this,D,performance.now());p(this,A,0);p(this,V,new Ke);p(this,_,new AbortController);p(this,F,new R);p(this,C,new R);p(this,v,b.arrival);p(this,j,1);p(this,P,1);p(this,I,null);p(this,z,null);p(this,O,()=>{const t=this.container.clientWidth||1,e=this.container.clientHeight||1,{pixelRatio:o}=c(this,V);this.renderer.setPixelRatio(o),this.renderer.setSize(t,e,!1),c(this,T).value=e*o,this.camera.aspect=t/e,this.camera.fov=H(48/Math.sqrt(Math.min(1,this.camera.aspect/1.3)),48,72),this.camera.updateProjectionMatrix(),g(this,j,this.camera.aspect<1?1.55:1)});p(this,q,t=>{const e=t-c(this,D);g(this,D,t),c(this,V).measure(e)&&c(this,O).call(this),y(this,m,ve).call(this,H(e/1e3,0,.05),(t-c(this,N))/1e3),this.renderer.render(this.scene,this.camera),g(this,A,requestAnimationFrame(c(this,q)))});Object.assign(this,{canvas:t,container:e,reducedMotion:o,onChoose:s}),this.renderer=new Fe({canvas:t,antialias:!0}),this.renderer.outputEncoding=Ce,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Oe,this.camera=new Le(48,1,.1,120),y(this,m,me).call(this,h),y(this,m,ge).call(this),h&&g(this,v,b.choice),c(this,F).copy(c(this,v).eye),c(this,C).copy(c(this,v).look),c(this,O).call(this),this.resizeObserver=new ResizeObserver(c(this,O)),this.resizeObserver.observe(e),g(this,A,requestAnimationFrame(c(this,q)))}introduce(t,e=!1){g(this,P,1.5),g(this,v,t?G[t]:e?b.portrait:b.welcome),y(this,m,E).call(this,t)}offerPaths(){g(this,P,1.5),g(this,v,b.choice),y(this,m,E).call(this,null)}pointTo(t){c(this,z)||y(this,m,E).call(this,t)}walkTo(t,e){y(this,m,E).call(this,t),this.guide.present(!1);const o=le(G[t]);g(this,z,{way:o,length:o.getLength(),done:-ie,onArrive:e}),g(this,P,2.2)}dispose(){cancelAnimationFrame(c(this,A)),c(this,_).abort(),this.resizeObserver.disconnect(),Ue(this.scene),this.renderer.dispose()}}S=new WeakMap,T=new WeakMap,N=new WeakMap,D=new WeakMap,A=new WeakMap,V=new WeakMap,_=new WeakMap,F=new WeakMap,C=new WeakMap,v=new WeakMap,j=new WeakMap,P=new WeakMap,I=new WeakMap,z=new WeakMap,m=new WeakSet,me=function(t){this.scene=new Re,this.scene.fog=new Ee(2894404,20,75);const e=new Ge(13030143,.75);e.position.set(-5,9,5),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.bias=-6e-4,e.shadow.normalBias=.03,Object.assign(e.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:.5,far:34}),this.scene.add(new De(11187430,5917252,.75),e,y(this,m,fe).call(this));const o=Xe({blush:!0});this.paths=dt({settled:t}),this.destinations=nt(o),this.guide=new Be,this.guide.position.y=oe,this.magic=ct({time:c(this,S),viewHeight:c(this,T)}),this.scene.add(this.magic.group,yt({time:c(this,S),viewHeight:c(this,T),petalMaterial:o}),this.paths.group,...this.destinations.map(({group:h})=>h),this.guide.group),Ye(this.scene)},fe=function(){const t=new Ve(16758886,1.15,13,1.4);return t.position.set(.6,3,2.6),t},ge=function(){const{signal:t}=c(this,_),e=new _e,o=this.destinations.map(({target:s})=>s),h=s=>{var u;const{left:a,top:i,width:r,height:d}=this.canvas.getBoundingClientRect();return e.setFromCamera(new je((s.clientX-a)/r*2-1,1-(s.clientY-i)/d*2),this.camera),((u=e.intersectObjects(o)[0])==null?void 0:u.object.userData.place)??null};this.canvas.addEventListener("click",s=>{const a=h(s);a&&this.onChoose(a)},{signal:t}),this.canvas.addEventListener("pointermove",s=>{const a=s.pointerType==="mouse"?h(s):null;this.canvas.style.cursor=a?"pointer":"default",a&&c(this,v)===b.choice&&this.pointTo(a)},{signal:t})},E=function(t){if(g(this,I,t),!t){this.guide.face(0),this.guide.present(!0);return}const{hand:e}=G[t];this.guide.face(e?.6:-.6),this.guide.present(!0,e)},O=new WeakMap,q=new WeakMap,ve=function(t,e){var s;c(this,S).value=this.reducedMotion?0:e,this.paths.update(t,e,c(this,I)),this.magic.update(c(this,S).value);for(const a of this.destinations)(s=a.update)==null||s.call(a,c(this,S).value);c(this,z)&&y(this,m,we).call(this,t),this.guide.update(t,e,c(this,z)?ne:0);const o=this.reducedMotion?1:1-Math.exp(-t*c(this,P)),{eye:h}=c(this,v);c(this,F).lerp(c(this,v)===b.choice?h.clone().multiplyScalar(c(this,j)):h,o),c(this,C).lerp(c(this,v).look,o),this.camera.position.copy(c(this,F)),this.reducedMotion||(this.camera.position.y+=Math.sin(e*.5)*.04),this.camera.lookAt(c(this,C))},we=function(t){const e=c(this,z);e.done+=ne*t;const{position:o}=this.guide,h=e.way.getPointAt(0),s=e.done<0?h.multiplyScalar(1+e.done/ie):e.way.getPointAt(H(e.done/e.length,0,1)),a=s.x-o.x,i=s.z-o.z,r=Math.hypot(a,i);if(r>1e-4){this.guide.face(Math.atan2(a,i));const d=3.4/r;g(this,v,{eye:new R(s.x-a*d,2.5,s.z-i*d),look:new R(s.x+a/r*3,1.3,s.z+i/r*3)})}o.set(s.x,oe,s.z),e.done/e.length>=xt&&e.onArrive&&(e.onArrive(),e.onArrive=null)};export{Ft as LandingScene};
