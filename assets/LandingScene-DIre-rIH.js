var J=a=>{throw TypeError(a)};var K=(a,t,e)=>t.has(a)||J("Cannot "+e);var h=(a,t,e)=>(K(a,t,"read from private field"),e?e.call(a):t.get(a)),u=(a,t,e)=>t.has(a)?J("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(a):t.set(a,e),m=(a,t,e,i)=>(K(a,t,"write to private field"),i?i.call(a,e):t.set(a,e),e),M=(a,t,e)=>(K(a,t,"access private method"),e);import{o as ve,e as V,f as S,b as g,S as ne,a as $,G as A,P as Y,c as Q,j as ge,B as ye,g as ie,F as xe,i as U,p as Me,C as Se,M as be,D as Pe,I as ze,O as Ae,q as Z,r as Te,W as Fe,s as ke,l as Oe,d as Ce,m as Re,t as Ge,n as Ve,H as De,R as Ee,V as Le}from"./three-DkLiFxVR.js";import{a as _e,c as H,b as je,Q as qe,d as Ie}from"./createLeafGeometry-BQSu6_3w.js";import{e as We,c as Be,f as re,b as He,g as Ne,G as Qe,t as Xe}from"./textures-DBGI8QSi.js";import{P as $e}from"./index-CJxqF257.js";import{c as Ke}from"./createLeafTexture-DLJ0rtq9.js";import"./react-CpBKTXw1.js";const d=(a,t,e)=>new V(a,t,e),ee=1.9,E={pond:{at:d(-7.4,0,-6),hand:0,way:[d(-1.7,0,-1.1),d(-3.2,0,-2.9),d(-4.3,0,-3.3),d(-5.6,0,-4.6)],eye:d(-.6,2.3,3.6),look:d(-3.9,.7,-3)},museum:{at:d(0,0,-13.5),hand:0,way:[d(0,0,-1.9),d(.7,0,-4.2),d(-.5,0,-6.6),d(0,0,-9.2)],eye:d(1.9,2.5,5),look:d(-.2,1.1,-5)},diary:{at:d(7.4,0,-6),hand:1,way:[d(1.7,0,-1.1),d(3.2,0,-2.9),d(4.3,0,-3.3),d(5.6,0,-4.6)],eye:d(.6,2.3,3.6),look:d(3.9,.7,-3)}},ce=({way:a})=>new ve(a),F={arrival:{eye:d(0,11,25),look:d(0,1.5,-6)},welcome:{eye:d(0,1.75,5),look:d(0,.95,0)},choice:{eye:d(0,4.2,11.5),look:d(0,.2,-3)}},he=a=>$e.find(({place:t})=>t===a).name;function v(a,t,[e,i,c],[s,n,o]){const r=new g(new ye(e,i,c),t);return r.position.set(s,n,o),r.castShadow=r.receiveShadow=!0,a.add(r),r}function de(a,t,e,i){const c=He([{text:a,y:.5,size:150}],{width:1024,height:1024*e/t,ground:"#000000",color:"#ffffff"});return new g(new Y(t,e),new $({color:i,alphaMap:c,transparent:!0,depthWrite:!1}))}function Ue({stone:a,petalMaterial:t}){const e=new A,i=new g(new ge(1.75,.16,18,72).rotateX(Math.PI/2),a);i.position.y=.12,i.castShadow=i.receiveShadow=!0;const c=new g(new Y(6.5,6.5).rotateX(-Math.PI/2),new $({map:Be("255,247,222"),transparent:!0,depthWrite:!1}));c.position.y=.04;const s=re(t),n=_e();return n.update(1),s.add(n.group),s.position.y=.28,e.add(i,c,s),{group:e,update(o){s.scale.setScalar(1.5+Math.sin(o*.9)*.025),s.rotation.y=o*.05,c.material.opacity=.75+Math.sin(o*.9)*.2}}}function Ye(a,t,e,i){const c=a/2,s=e/2,[n,o,r,l,f,P]=[[-c,0,s],[c,0,s],[0,t,s],[-c,0,-s],[c,0,-s],[0,t,-s]],x=[n,o,r,f,l,P,n,r,P,n,P,l,o,f,P,o,P,r,n,l,f,n,f,o],T=new ie;T.setAttribute("position",new xe(x.flat(),3)),T.computeVertexNormals();const y=new g(T,i);return y.castShadow=!0,y}function Je({stone:a}){const t=new A;for(let o=0;o<4;o++)v(t,a,[8.4-o*.4,.16,5-o*.55],[0,.08+o*.16,-.2]);v(t,a,[6.2,3,2.2],[0,2.1,-.9]);const e=new g(new Y(1.5,2.3),new $({color:16771517}));e.position.set(0,1.8,.21),t.add(e),v(t,a,[1.8,.14,.14],[0,3.02,.24]);for(const o of[-.82,.82])v(t,a,[.14,2.36,.14],[o,1.82,.24]);const i=new Q(.19,.235,2.7,24),c=new Q(.31,.27,.16,24);for(const o of[-3,-1.9,-1.15,1.15,1.9,3])for(const[r,l]of[[i,2.07],[c,.72],[c,3.48]]){const f=new g(r,a);f.position.set(o,l,1.05),f.castShadow=!0,t.add(f)}v(t,a,[7,.5,3.6],[0,3.82,-.2]);const s=Ye(7.4,1.35,3.8,a);s.position.set(0,4.07,-.2),t.add(s);const n=de(he("museum"),4,.5,"#8a6a4c");return n.position.set(0,3.82,1.62),t.add(n),{group:t}}function Ze(){const a=new A,t=We();v(a,t,[2.3,.2,1.7],[0,.1,0]),v(a,t,[1.8,.5,1.2],[0,.45,0]);const e=new A,i=new S({color:8081974,roughness:.6}),c=new S({color:5715746,roughness:.6}),s=new S({color:16116953,roughness:1}),n=new S({color:14267749,roughness:.35,emissive:4862472});v(e,s,[1.5,2.12,.3],[.02,0,0]);for(const r of[-.18,.18])v(e,i,[1.64,2.26,.06],[.03,0,r]);v(e,c,[.07,2.26,.42],[-.8,0,0]);for(const r of[-1.02,1.02])v(e,n,[1.36,.014,.01],[.06,r,.213]);for(const r of[-.62,.74])v(e,n,[.014,2.05,.01],[r,0,.213]);v(e,new S({color:10698554,roughness:.8}),[.09,.55,.012],[.4,-1.28,0]);const o=de(he("diary"),1.9,.5,"#ffe9b8");return o.position.set(.06,.3,.235),e.add(o),a.add(e),{group:a,update(r){e.position.y=2.1+Math.sin(r*1.1)*.07,e.rotation.set(-.14,Math.sin(r*.5)*.16,.03)}}}function et(a){const t=new S({color:16513007,roughness:.75});return Object.entries({pond:Ue,museum:Je,diary:Ze}).map(([i,c])=>{const s=c({stone:t,petalMaterial:a}),{at:n}=E[i];s.group.position.copy(n),s.group.rotation.y=Math.atan2(-n.x,4-n.z);const o=new g(new ne(i==="museum"?3.6:2.1,12,8),new $({visible:!1}));return o.position.y=1.5,o.userData.place=i,s.group.add(o),{place:i,target:o,...s}})}const te=8,tt=.9,N=.1,se=N;function st({settled:a}){const t=new A,e=new A,i=new S({color:16249318,roughness:.8});for(const[s,n,o]of[[ee,.2,N-.1],[ee+.16,.1,N-.11]]){const r=new g(new Q(s,s+.05,n,64),i);r.position.y=o,r.receiveShadow=!0,e.add(r)}t.add(e);const c=Object.entries(E).map(([s,n],o)=>{const r=new S({color:16249318,roughness:.8,emissive:16762977,emissiveIntensity:0}),l=ce(n),f=Array.from({length:te},(P,x)=>{const T=.44+.05*Math.sin(x*2.7+o),y=new g(new Q(T,T+.05,.22,9+x%3*2),r);return l.getPointAt((x+.35)/(te-.3),y.position),y.position.x+=.07*Math.sin(x*4.1),y.rotation.y=x*1.3,y.receiveShadow=y.castShadow=!0,t.add(y),y});return{place:s,material:r,stones:f,delay:1.2+o*.35,light:0}});return{group:t,update(s,n,o){for(const r of c)r.light+=((r.place===o?1:0)-r.light)*(1-Math.exp(-s*4)),r.material.emissiveIntensity=r.light*(.3+.08*Math.sin(n*3)),r.stones.forEach((l,f)=>{const x=1-(1-(a?1:H((n-r.delay-f*.22)/tt,0,1)))**3;l.position.y=N-.11-(1-x)*.6})}}}const ot=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`,le=`
vec3 dawn(vec3 d) {
  float y = max(d.y, 0.);
  vec3 c = mix(vec3(.985, .935, .885), vec3(.80, .885, .925), smoothstep(0., .45, y));
  vec3 sun = normalize(vec3(.12, .17, -1.));
  float s = max(dot(normalize(d), sun), 0.);
  c += vec3(1., .9, .72) * (pow(s, 26.) * .16 + smoothstep(.9975, .9985, s) * .3);
  float a = atan(d.x, -d.z);
  float far = .062 + .02 * sin(a * 4. + 1.) + .011 * sin(a * 9.);
  float near = .034 + .014 * sin(a * 5. + 3.) + .008 * sin(a * 13. + 1.);
  c = mix(vec3(.845, .875, .885), c, smoothstep(far - .004, far + .006, y));
  c = mix(vec3(.775, .825, .83), c, smoothstep(near - .003, near + .004, y));
  return c;
}`,at=`
varying vec3 vDir;
${le}
void main() {
  gl_FragColor = vec4(dawn(normalize(vDir)), 1.);
}`,nt=`
varying vec3 vPos;
void main() {
  vPos = (modelMatrix * vec4(position, 1.)).xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.);
}`,it=`
uniform float time;
varying vec3 vPos;
${le}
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
  vec3 c = mix(vec3(.62, .77, .78), dawn(Q), fresnel);
  // Rings that travel out from the round stone
  float r = length(vPos.xz);
  c += .05 * smoothstep(.96, 1., sin(r * 5. - time * 1.4)) * exp(-r * .22);
  c = mix(c, dawn(vec3(-V.x, .002, -V.z)), smoothstep(16., 46., far));
  gl_FragColor = vec4(c, 1.);
}`,rt=`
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
}`,ct=`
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
  gl_FragColor = vec4(mix(vec3(1., .985, .96), vec3(.97, .80, .81), t * t), shape * vFade * .95);
}`,ue=[[-3.4,1.6,.5],[3.6,1.2,.46],[-2.3,-5,.44],[2.5,-5.4,.5],[-6.6,-1.6,.42],[6.7,-1.7,.45],[-4,-9.5,.55],[4.2,-9.8,.5],[-10.6,-3.2,.5],[10.8,-3.4,.5],[-5.4,4.6,.55],[5.8,4.4,.5]];function ht(){const a=Ke(1),t=new be({map:a,emissive:4877132,side:Pe}),e=ue.flatMap(([s,n,o],r)=>[{x:s+.75*Math.cos(r*2.4),z:n+.75*Math.sin(r*2.4),scale:.55+.2*(r%3),turn:r},{x:s-.8*Math.cos(r*1.9),z:n-.8*Math.sin(r*1.9),scale:.4+o*.4,turn:r*2.1}]),i=new ze(je(1,1),t,e.length),c=new Ae;return e.forEach(({x:s,z:n,scale:o,turn:r},l)=>{c.position.set(s,.012+l%4*.004,n),c.rotation.y=r,c.scale.setScalar(o),c.updateMatrix(),i.setMatrixAt(l,c.matrix)}),i.frustumCulled=!1,i}function dt({time:a,viewHeight:t}){const i=new Float32Array(270),c=new Float32Array(90);for(let o=0;o<90;o++)i.set([o*.618%1*24-12,o*.377%1*7,o*.271%1*20-13],o*3),c[o]=o*.733%1;const s=new ie;s.setAttribute("position",new Z(i,3)),s.setAttribute("seed",new Z(c,1));const n=new Te(s,new U({uniforms:{time:a,viewHeight:t},vertexShader:rt,fragmentShader:ct,transparent:!0,depthWrite:!1}));return n.frustumCulled=!1,n.renderOrder=5,n}function lt({time:a,viewHeight:t,petalMaterial:e}){const i=new A,c=new g(new ne(55,48,24),new U({side:Me,depthWrite:!1,vertexShader:ot,fragmentShader:at}));c.renderOrder=-1;const s=new g(new Se(52,64).rotateX(-Math.PI/2),new U({uniforms:{time:a},vertexShader:nt,fragmentShader:it})),n=re(e,ue.map(([o,r,l],f)=>({x:o,y:.03,z:r,scale:l,turn:f*1.3})));return i.add(c,s,ht(),n,dt({time:a,viewHeight:t})),i}const oe=2.6,ut=.8,ae=1.9;var k,L,X,_,O,j,q,C,R,w,I,z,W,b,p,fe,pe,D,G,B,me,we;class xt{constructor({canvas:t,container:e,reducedMotion:i,settled:c,onChoose:s}){u(this,p);u(this,k,{value:0});u(this,L,{value:600});u(this,X,performance.now());u(this,_,performance.now());u(this,O,0);u(this,j,new qe);u(this,q,new AbortController);u(this,C,new V);u(this,R,new V);u(this,w,F.arrival);u(this,I,1);u(this,z,1);u(this,W,null);u(this,b,null);u(this,G,()=>{const t=this.container.clientWidth||1,e=this.container.clientHeight||1,{pixelRatio:i}=h(this,j);this.renderer.setPixelRatio(i),this.renderer.setSize(t,e,!1),h(this,L).value=e*i,this.camera.aspect=t/e,this.camera.fov=H(48/Math.sqrt(Math.min(1,this.camera.aspect/1.3)),48,72),this.camera.updateProjectionMatrix(),m(this,I,this.camera.aspect<1?1.55:1)});u(this,B,t=>{const e=t-h(this,_);m(this,_,t),h(this,j).measure(e)&&h(this,G).call(this),M(this,p,me).call(this,H(e/1e3,0,.05),(t-h(this,X))/1e3),this.renderer.render(this.scene,this.camera),m(this,O,requestAnimationFrame(h(this,B)))});Object.assign(this,{canvas:t,container:e,reducedMotion:i,onChoose:s}),this.renderer=new Fe({canvas:t,antialias:!0}),this.renderer.outputEncoding=ke,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Oe,this.camera=new Ce(48,1,.1,120),M(this,p,fe).call(this,c),M(this,p,pe).call(this),c&&m(this,w,F.choice),h(this,C).copy(h(this,w).eye),h(this,R).copy(h(this,w).look),h(this,G).call(this),this.resizeObserver=new ResizeObserver(h(this,G)),this.resizeObserver.observe(e),m(this,O,requestAnimationFrame(h(this,B)))}introduce(t){m(this,z,1.5),m(this,w,t?E[t]:F.welcome),M(this,p,D).call(this,t)}offerPaths(){m(this,z,1.5),m(this,w,F.choice),M(this,p,D).call(this,null)}pointTo(t){h(this,b)||M(this,p,D).call(this,t)}walkTo(t,e){M(this,p,D).call(this,t),this.guide.present(!1);const i=ce(E[t]);m(this,b,{way:i,length:i.getLength(),done:-ae,onArrive:e}),m(this,z,2.2)}dispose(){cancelAnimationFrame(h(this,O)),h(this,q).abort(),this.resizeObserver.disconnect(),Ie(this.scene),this.renderer.dispose()}}k=new WeakMap,L=new WeakMap,X=new WeakMap,_=new WeakMap,O=new WeakMap,j=new WeakMap,q=new WeakMap,C=new WeakMap,R=new WeakMap,w=new WeakMap,I=new WeakMap,z=new WeakMap,W=new WeakMap,b=new WeakMap,p=new WeakSet,fe=function(t){this.scene=new Re,this.scene.fog=new Ge(15985632,16,60);const e=new Ve(16772822,.55);e.position.set(5,9,6),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.bias=-6e-4,e.shadow.normalBias=.03,Object.assign(e.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:.5,far:34}),this.scene.add(new De(16777215,13622492,.82),e);const i=Ne({blush:!0});this.paths=st({settled:t}),this.destinations=et(i),this.guide=new Qe,this.guide.position.y=se,this.scene.add(lt({time:h(this,k),viewHeight:h(this,L),petalMaterial:i}),this.paths.group,...this.destinations.map(({group:c})=>c),this.guide.group),Xe(this.scene)},pe=function(){const{signal:t}=h(this,q),e=new Ee,i=this.destinations.map(({target:s})=>s),c=s=>{var f;const{left:n,top:o,width:r,height:l}=this.canvas.getBoundingClientRect();return e.setFromCamera(new Le((s.clientX-n)/r*2-1,1-(s.clientY-o)/l*2),this.camera),((f=e.intersectObjects(i)[0])==null?void 0:f.object.userData.place)??null};this.canvas.addEventListener("click",s=>{const n=c(s);n&&this.onChoose(n)},{signal:t}),this.canvas.addEventListener("pointermove",s=>{const n=s.pointerType==="mouse"?c(s):null;this.canvas.style.cursor=n?"pointer":"default",n&&h(this,w)===F.choice&&this.pointTo(n)},{signal:t})},D=function(t){if(m(this,W,t),!t){this.guide.face(0),this.guide.present(!0);return}const{hand:e}=E[t];this.guide.face(e?.6:-.6),this.guide.present(!0,e)},G=new WeakMap,B=new WeakMap,me=function(t,e){var s;h(this,k).value=this.reducedMotion?0:e,this.paths.update(t,e,h(this,W));for(const n of this.destinations)(s=n.update)==null||s.call(n,h(this,k).value);h(this,b)&&M(this,p,we).call(this,t),this.guide.update(t,e,h(this,b)?oe:0);const i=this.reducedMotion?1:1-Math.exp(-t*h(this,z)),{eye:c}=h(this,w);h(this,C).lerp(h(this,w)===F.choice?c.clone().multiplyScalar(h(this,I)):c,i),h(this,R).lerp(h(this,w).look,i),this.camera.position.copy(h(this,C)),this.reducedMotion||(this.camera.position.y+=Math.sin(e*.5)*.04),this.camera.lookAt(h(this,R))},we=function(t){const e=h(this,b);e.done+=oe*t;const{position:i}=this.guide,c=e.way.getPointAt(0),s=e.done<0?c.multiplyScalar(1+e.done/ae):e.way.getPointAt(H(e.done/e.length,0,1)),n=s.x-i.x,o=s.z-i.z,r=Math.hypot(n,o);if(r>1e-4){this.guide.face(Math.atan2(n,o));const l=3.4/r;m(this,w,{eye:new V(s.x-n*l,2.5,s.z-o*l),look:new V(s.x+n/r*3,1.3,s.z+o/r*3)})}i.set(s.x,se,s.z),e.done/e.length>=ut&&e.onArrive&&(e.onArrive(),e.onArrive=null)};export{xt as LandingScene};
