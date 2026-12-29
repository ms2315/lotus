var zs=Object.defineProperty;var Ne=a=>{throw TypeError(a)};var Ps=(a,t,e)=>t in a?zs(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var tt=(a,t,e)=>Ps(a,typeof t!="symbol"?t+"":t,e),me=(a,t,e)=>t.has(a)||Ne("Cannot "+e);var i=(a,t,e)=>(me(a,t,"read from private field"),e?e.call(a):t.get(a)),c=(a,t,e)=>t.has(a)?Ne("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(a):t.set(a,e),d=(a,t,e,s)=>(me(a,t,"write to private field"),s?s.call(a,e):t.set(a,e),e),u=(a,t,e)=>(me(a,t,"access private method"),e);var de=(a,t,e,s)=>({set _(n){d(a,t,n,e)},get _(){return i(a,t,s)}});import{P as Ss,R as bs,V as Ie,a as As,b as $t,O as Ts,M as K,c as ks,S as J,A as Be,s as ae,W as Xe,L as Qt,H as Cs,D as Rs,d as Os,B as he,e as Pe,f as Ye,g as Ee,h as Ds,C as qe,F as Kt,i as Se,j as Is,G as be,k as Ze,I as Le,l as Es,m as Qe,n as _s,o as Ws,p as Ns}from"./three-i63wXE0B.js";import{P as fe}from"./index-gsNwXh1c.js";import"./react-CpBKTXw1.js";const bt=Math.PI*2,W=(a,t,e)=>Math.max(t,Math.min(e,a)),Ke=a=>a*Math.PI/180,D={yaw:.35,pitch:.21,zoom:1,x:0,y:.36,z:0},Fe=["x","y","z"],Ls=.05,Fs=1.5,Gs=9,Us=6e3;var At,P,it,nt,ot,V,Tt;class Hs{constructor(){tt(this,"camera",new Ss(38,1,.1,60));c(this,At,{...D,yaw:-.1,pitch:.15});c(this,P,{...D,yaw:.2,pitch:.15});c(this,it,3);c(this,nt,.15);c(this,ot,1);c(this,V,1);c(this,Tt,-1e9)}get zoom(){return i(this,At).zoom}setSize(t,e){d(this,ot,t),d(this,V,e),this.camera.aspect=t/e,d(this,it,Math.max(3.6,1.22/(.344*this.camera.aspect)))}touch(){d(this,Tt,performance.now())}turn(t,e){i(this,P).yaw+=t,i(this,P).pitch=W(i(this,P).pitch+e,Ls,Fs),this.touch()}turnByPixels(t,e){const s=.0062/Math.sqrt(i(this,P).zoom);this.turn(-t*s,e*s)}zoomBy(t,e=null){const s=i(this,P),n=W(s.zoom*t,1,Gs);if(n>s.zoom&&e){const r=1-s.zoom/n;for(const o of Fe)s[o]+=(e[o]-s[o])*r}else if(n<s.zoom){const r=s.zoom>1?(n-1)/(s.zoom-1):0;for(const o of Fe)s[o]=D[o]+(s[o]-D[o])*r}s.zoom=n,this.touch()}reset(){const t=Math.round((i(this,P).yaw-D.yaw)/bt);Object.assign(i(this,P),D,{yaw:D.yaw+t*bt}),this.touch()}faceFront(){i(this,P).yaw=D.yaw,i(this,P).pitch=D.pitch}update({dt:t,timestamp:e,unlocked:s,slow:n,autoTurn:r}){const o=i(this,At),h=i(this,P);r&&e-i(this,Tt)>Us&&h.zoom<1.05&&(h.yaw+=t*.07);const l=1-Math.exp(-t*(n?1.1:9));for(const y in o)o[y]+=(h[y]-o[y])*l;d(this,nt,i(this,nt)+((s?-.05:.15)-i(this,nt))*Math.min(1,t*1.2));const{camera:m}=this,f=Math.cos(o.pitch)*i(this,it);m.position.set(o.x+Math.sin(o.yaw)*f,o.y+Math.sin(o.pitch)*i(this,it),o.z+Math.cos(o.yaw)*f),m.lookAt(o.x,o.y,o.z),m.zoom=o.zoom,m.setViewOffset(i(this,ot),i(this,V),0,i(this,V)*i(this,nt),i(this,ot),i(this,V)),m.updateMatrixWorld()}}At=new WeakMap,P=new WeakMap,it=new WeakMap,nt=new WeakMap,ot=new WeakMap,V=new WeakMap,Tt=new WeakMap;const Vs=14,$s=new As(new $t(0,1,0),0);var L,kt,rt,at,_,Yt,Ae;class js{constructor({camera:t,lotus:e,lilyPads:s}){c(this,_);c(this,L,new bs);c(this,kt,new Ie);c(this,rt,1);c(this,at,1);this.camera=t,this.lotus=e,this.lilyPads=s}setSize(t,e){d(this,rt,t),d(this,at,e)}pick(t,e){u(this,_,Yt).call(this,t,e);const[s]=i(this,L).intersectObjects(this.lotus.meshes),[n]=i(this,L).intersectObjects(this.lilyPads.meshes);if(s&&(!n||s.distance<n.distance))return{petal:this.lotus.petalOf(s.object),uv:s.uv,point:s.point};if(n)return{pad:this.lilyPads.padOf(n.object),point:n.point};const r=u(this,_,Ae).call(this);return r&&{water:!0,point:r}}petalPoint(t,e){var s;return u(this,_,Yt).call(this,t,e),((s=i(this,L).intersectObjects(this.lotus.meshes)[0])==null?void 0:s.point)??null}waterPoint(t,e){return u(this,_,Yt).call(this,t,e),u(this,_,Ae).call(this)}flowerPoint(){return this.petalPoint(i(this,rt)/2,i(this,at)*.45)}}L=new WeakMap,kt=new WeakMap,rt=new WeakMap,at=new WeakMap,_=new WeakSet,Yt=function(t,e){i(this,kt).set(t/i(this,rt)*2-1,1-e/i(this,at)*2),i(this,L).setFromCamera(i(this,kt),this.camera)},Ae=function(){const t=i(this,L).ray.intersectPlane($s,new $t);return t&&t.distanceTo(this.camera.position)<Vs?t:null};const Bs=5,Xs=45,Ys=38,Bt=.14;var A,ht,$,j,Ct,Jt,g,Je,te,ts,es,Te,ke,ss,Ce,Rt,ee,se,ie;class qs{constructor({canvas:t,rig:e,picker:s,lilyPads:n,scene:r}){c(this,g);tt(this,"hovered",null);c(this,A,new Map);c(this,ht,0);c(this,$,0);c(this,j,[0,0]);c(this,Ct,new AbortController);c(this,Jt,t=>{const{clientX:e,clientY:s,pointerId:n}=t;try{this.canvas.setPointerCapture(n)}catch{}if(this.canvas.toggleAttribute("data-held",!0),i(this,A).set(n,[e,s]),this.rig.touch(),i(this,A).size===2){d(this,$,u(this,g,ke).call(this).gap),this.lilyPads.release();return}d(this,ht,0),d(this,j,[e,s]);const r=this.picker.pick(e,s);r!=null&&r.petal?this.scene.touchPetal(r.petal,r.uv):r!=null&&r.pad?u(this,g,Je).call(this,r.pad,e,s):r!=null&&r.water&&(this.scene.disturbWater(r.point,.24),this.scene.splash(r.point,18,1))});c(this,te,t=>{const{clientX:e,clientY:s,pointerId:n,pointerType:r}=t,o=i(this,A).get(n);if(!o){r==="mouse"&&u(this,g,ts).call(this,e,s);return}const h=e-o[0],l=s-o[1];i(this,A).set(n,[e,s]),d(this,ht,i(this,ht)+(Math.abs(h)+Math.abs(l))),this.rig.touch(),i(this,A).size===2?u(this,g,ss).call(this):i(this,A).size===1&&u(this,g,es).call(this,e,s,h,l)});c(this,Rt,t=>{i(this,A).delete(t.pointerId),!i(this,A).size&&(this.lilyPads.release(),this.canvas.toggleAttribute("data-held",!1))});c(this,ee,t=>{t.preventDefault();const e=t.deltaY*(t.deltaMode===1?30:1),s=t.ctrlKey?.012:.0022;u(this,g,Ce).call(this,Math.exp(-W(e,-120,120)*s),t.clientX,t.clientY)});c(this,se,{ArrowLeft:()=>this.rig.turn(-Bt,0),ArrowRight:()=>this.rig.turn(Bt,0),ArrowUp:()=>this.rig.turn(0,Bt),ArrowDown:()=>this.rig.turn(0,-Bt),"+":()=>this.rig.zoomBy(1.3,this.picker.flowerPoint()),"=":()=>this.rig.zoomBy(1.3,this.picker.flowerPoint()),"-":()=>this.rig.zoomBy(1/1.3),0:()=>this.rig.reset()});c(this,ie,t=>{const e=i(this,se)[t.key];e&&(t.preventDefault(),e())});Object.assign(this,{canvas:t,rig:e,picker:s,lilyPads:n,scene:r});const o=(h,l,m)=>t.addEventListener(h,l,{...m,signal:i(this,Ct).signal});o("pointerdown",i(this,Jt)),o("pointermove",i(this,te)),o("pointerup",i(this,Rt)),o("pointercancel",i(this,Rt)),o("pointerleave",()=>this.hovered=null),o("wheel",i(this,ee),{passive:!1}),o("keydown",i(this,ie))}dispose(){i(this,Ct).abort()}}A=new WeakMap,ht=new WeakMap,$=new WeakMap,j=new WeakMap,Ct=new WeakMap,Jt=new WeakMap,g=new WeakSet,Je=function(t,e,s){const n=this.picker.waterPoint(e,s);n&&(this.lilyPads.grab(t,n),this.scene.disturbWater(n,.1))},te=new WeakMap,ts=function(t,e){const s=this.picker.pick(t,e);this.hovered=(s==null?void 0:s.petal)??null,this.canvas.style.cursor=s!=null&&s.pad?"move":"",s!=null&&s.water&&u(this,g,Te).call(this,t,e,Xs)&&this.scene.disturbWater(s.point,.06)},es=function(t,e,s,n){if(this.lilyPads.isDragging){const o=this.picker.waterPoint(t,e);o&&this.lilyPads.dragTo(o);return}if(i(this,ht)>Bs&&this.rig.turnByPixels(s,n),!u(this,g,Te).call(this,t,e,Ys))return;const r=this.picker.pick(t,e);r!=null&&r.water&&(this.scene.disturbWater(r.point,.13),this.scene.splash(r.point,5,.65))},Te=function(t,e,s){return Math.hypot(t-i(this,j)[0],e-i(this,j)[1])<=s?!1:(d(this,j,[t,e]),!0)},ke=function(){const[t,e]=[...i(this,A).values()];return{gap:Math.hypot(t[0]-e[0],t[1]-e[1]),x:(t[0]+e[0])/2,y:(t[1]+e[1])/2}},ss=function(){const{gap:t,x:e,y:s}=u(this,g,ke).call(this);i(this,$)>0&&t>0&&u(this,g,Ce).call(this,t/i(this,$),e,s),d(this,$,t)},Ce=function(t,e,s){this.rig.zoomBy(t,t>1?this.picker.petalPoint(e,s):null)},Rt=new WeakMap,ee=new WeakMap,se=new WeakMap,ie=new WeakMap;function Zs(a){a.traverse(t=>{var e,s;(e=t.geometry)==null||e.dispose();for(const n of[t.material].flat())n&&((s=n.map)==null||s.dispose(),n.dispose());t.isInstancedMesh&&t.dispose()})}const Qs=`uniform sampler2D source;
uniform float strength;
varying vec2 vUv;

void main() {
  gl_FragColor = vec4(texture2D(source, vUv).rgb * strength, 1.);
}
`,Ks=`uniform sampler2D source;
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
`,Ge=`varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0., 1.);
}
`,Js=.36,Ue=()=>new Xe(4,4,{minFilter:Qt,magFilter:Qt});var B,ne,X,Y,q,ct,qt;class ti{constructor(t){c(this,ct);c(this,B,Ue());c(this,ne,new Ts(-1,1,1,-1,0,1));c(this,X,new K(new ks(2,2)));c(this,Y,new J({depthTest:!1,depthWrite:!1,uniforms:{source:{value:null},direction:{value:new Ie},threshold:{value:0}},vertexShader:Ge,fragmentShader:Ks}));c(this,q,new J({depthTest:!1,depthWrite:!1,transparent:!0,blending:Be,uniforms:{source:{value:null},strength:{value:.6}},vertexShader:Ge,fragmentShader:Qs}));this.renderer=t,this.input=Ue(),this.input.texture.encoding=ae,i(this,X).frustumCulled=!1}setSize(t,e){this.input.setSize(t,e),i(this,B).setSize(t,e)}blur(){const{source:t,direction:e,threshold:s}=i(this,Y).uniforms;t.value=this.input.texture,s.value=Js,e.value.set(1.5/this.input.width,0),u(this,ct,qt).call(this,i(this,Y),i(this,B)),t.value=i(this,B).texture,s.value=0,e.value.set(0,1.5/this.input.height),u(this,ct,qt).call(this,i(this,Y),this.input)}addToScreen(t){i(this,q).uniforms.source.value=this.input.texture,i(this,q).uniforms.strength.value=t,u(this,ct,qt).call(this,i(this,q),null)}dispose(){this.input.dispose(),i(this,B).dispose(),i(this,X).geometry.dispose(),i(this,Y).dispose(),i(this,q).dispose()}}B=new WeakMap,ne=new WeakMap,X=new WeakMap,Y=new WeakMap,q=new WeakMap,ct=new WeakSet,qt=function(t,e){i(this,X).material=t,this.renderer.setRenderTarget(e),this.renderer.render(i(this,X),i(this,ne))};const ce=new $t(-.13,.135,-.98).normalize();function ei(){const a=new Cs(11065578,862754,.5),t=new Rs(14085375,.62);t.position.copy(ce).setY(.75);const e=new Os(13497343,.3,3.4,1.6);return e.position.set(0,.75,0),{lights:[a,t,e],lamp:e}}const pe=Math.min(window.screen.width,window.screen.height)<700,_e={pixelRatio:Math.min(window.devicePixelRatio||1,pe?1.75:2),petalTextureWidth:pe?768:1024,fireflies:pe?45:80},He=.9,si=60,ii=30;var lt,ut;class ni{constructor(){tt(this,"pixelRatio",_e.pixelRatio);c(this,lt,0);c(this,ut,0)}measure(t){if(t>=400||(de(this,lt)._++,t>ii&&de(this,ut)._++,i(this,lt)<si))return!1;const e=i(this,ut)>40&&this.pixelRatio>He;return d(this,lt,0),d(this,ut,0),e&&(this.pixelRatio=Math.max(He,this.pixelRatio*.8)),e}}lt=new WeakMap,ut=new WeakMap;const oi=`varying float vGlow;

void main() {
  float d = length(gl_PointCoord - .5) * 2.;
  gl_FragColor = vec4(vec3(1., .86, .5), (exp(-d * d * 26.) + exp(-d * d * 5.) * .22 * (1. - d)) * vGlow * step(d, 1.));
}
`,ri=`attribute float seed;
uniform float time, viewHeight, lit;
varying float vGlow;

void main() {
  vec3 p = position + vec3(sin(time * .31 + seed), sin(time * .43 + seed * 1.7) * .5, cos(time * .27 + seed * 1.3)) * .28;
  vec4 m = viewMatrix * vec4(p, 1.);
  vGlow = (.25 + .75 * pow(.5 + .5 * sin(time * 1.1 + seed * 3.), 2.)) * lit;
  gl_PointSize = viewHeight * .035 / -m.z;
  gl_Position = projectionMatrix * m;
}
`;function ai({time:a,viewHeight:t,lit:e}){const s=_e.fireflies,n=new Float32Array(s*3),r=new Float32Array(s);for(let l=0;l<s;l++){const m=l*2.4,f=.5+3.2*Math.sqrt(l/s);n.set([Math.cos(m)*f,.15+l*.37%1*1.3,Math.sin(m)*f],l*3),r[l]=l*7.3}const o=new he;o.setAttribute("position",new Pe(n,3)),o.setAttribute("seed",new Pe(r,1));const h=new Ye(o,new J({uniforms:{time:a,viewHeight:t,lit:e},transparent:!0,depthWrite:!1,blending:Be,vertexShader:ri,fragmentShader:oi}));return h.frustumCulled=!1,h.renderOrder=9,h}const hi=`varying vec3 vDir;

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
`,ci=`varying vec3 vDir;

void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}
`,is=`// Night sky for a direction d: gradient, moon with halo, far hills.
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
`;function li(a){return new K(new Ee(40,48,24),new J({side:Ds,depthWrite:!1,uniforms:{moonDir:{value:ce},time:a},vertexShader:ci,fragmentShader:is+hi}))}const ui=`void main() {
  vec2 q = gl_PointCoord - .5;
  float d = length(q) * 2.;
  if (d > 1.) discard;
  float shine = smoothstep(.45, 0., length(q - vec2(-.14, -.16)) * 2.);
  gl_FragColor = vec4(mix(vec3(.35, .62, .7), vec3(1.), shine), (.35 + .65 * shine) * smoothstep(1., .75, d));
}
`,mi=`uniform float viewHeight;

void main() {
  vec4 m = viewMatrix * vec4(position, 1.);
  gl_PointSize = viewHeight * .03 / -m.z;
  gl_Position = projectionMatrix * m;
}
`,ve=90,di=3.2,Ve=-9;var mt,Ot,dt;class fi{constructor(t){c(this,mt,new Float32Array(ve*3).fill(Ve));c(this,Ot,new Float32Array(ve*3));c(this,dt,0);const e=new he;e.setAttribute("position",new Pe(i(this,mt),3)),this.points=new Ye(e,new J({uniforms:{viewHeight:t},transparent:!0,depthWrite:!1,vertexShader:mi,fragmentShader:ui})),this.points.frustumCulled=!1,this.points.renderOrder=8}splash(t,e,s,n){for(let r=0;r<s;r++){const o=r*2.4+Math.random(),h=(.12+Math.random()*.3)*n,l=i(this,dt)*3;i(this,mt).set([t+Math.cos(o)*.03,.01,e+Math.sin(o)*.03],l),i(this,Ot).set([Math.cos(o)*h,(.65+Math.random()*.8)*n,Math.sin(o)*h],l),d(this,dt,(i(this,dt)+1)%ve)}}update(t){const e=i(this,mt),s=i(this,Ot);for(let n=1;n<e.length;n+=3)if(!(e[n]<-1)){s[n]-=di*t;for(let r=n-1;r<=n+1;r++)e[r]+=s[r]*t;e[n]<0&&(e[n]=Ve)}this.points.geometry.attributes.position.needsUpdate=!0}}mt=new WeakMap,Ot=new WeakMap,dt=new WeakMap;const st=1024,H=st/2;function pi(a){let t=a;return()=>(t=t*16807%2147483647)/2147483647}function vi(a){const t=document.createElement("canvas");t.width=t.height=st;const e=t.getContext("2d"),s=pi(a*99+7),n=e.createRadialGradient(H,H,20,H,H,H);n.addColorStop(0,`hsl(${96+a*14},42%,44%)`),n.addColorStop(.3,`hsl(${112+a*14},44%,31%)`),n.addColorStop(.86,`hsl(${120+a*12},46%,23%)`),n.addColorStop(.97,"hsl(70,40%,28%)"),n.addColorStop(1,"hsl(22,45%,24%)"),e.fillStyle=n,e.fillRect(0,0,st,st);for(let h=0;h<900;h++)e.fillStyle=`hsla(${80+s()*60},45%,${14+s()*40}%,.07)`,e.beginPath(),e.ellipse(s()*st,s()*st,6+s()*38,4+s()*20,s()*6,0,7),e.fill();e.lineCap="round";const r=(h,l,m,f,y,M)=>{const p=h+Math.cos(m)*f,x=l+Math.sin(m)*f;if(e.lineWidth=y,e.strokeStyle=`hsla(88,48%,62%,${.2+y*.07})`,e.beginPath(),e.moveTo(h,l),e.lineTo(p,x),e.stroke(),!M)return;const v=.17+s()*.1;r(p,x,m+v,f*.62,y*.62,M-1),r(p,x,m-v,f*.62,y*.62,M-1)};for(let h=0;h<19;h++)r(H,H,h/19*bt+.16,205,5,3);const o=new qe(t);return o.encoding=ae,o.anisotropy=8,o}const et=80,ge=12;function gi(a,t){const e=[],s=[],n=[],r=.16+.05*(t%3);for(let h=0;h<=ge;h++){const l=h/ge;for(let m=0;m<=et;m++){const f=m/et,y=Math.min(f,1-f)*et,M=y<3?1-.05*(3-y)**1.4*l:1,p=r/2*l+f*(bt-r*l),x=1+.018*Math.sin(p*5+t)+.01*Math.sin(p*11+t*2),v=l*M*x,C=.035*l**9*(1+.6*Math.sin(p*3+t*2))+.005*Math.sin(p*7+t)*l*l;e.push(Math.cos(p)*v*a,C*a*2.2,Math.sin(p)*v*a),s.push(.5+Math.cos(p)*v*.48,.5+Math.sin(p)*v*.48)}}for(let h=0;h<ge;h++)for(let l=0;l<et;l++){const m=h*(et+1)+l,f=m+et+1;n.push(m,m+1,f,m+1,f+1,f)}const o=new he;return o.setAttribute("position",new Kt(e,3)),o.setAttribute("uv",new Kt(s,2)),o.setIndex(n),o.computeVertexNormals(),o}const wi=[[.98,.75,.46],[-1.05,.62,.42],[.35,-1.2,.5],[-.95,-.75,.36],[1.5,-.45,.34],[-.2,1.45,.33],[-1.85,-.1,.28],[1.95,.6,.24],[-1.5,1.4,.26]],$e=3.1;function xi(a){const t=vi(a);return new Se({map:t,bumpMap:t,bumpScale:.006,roughness:.6,metalness:0,side:Is})}var S,ft,Dt,z,ns,os,rs,as,hs,cs;class yi{constructor({reducedMotion:t,onWake:e}){c(this,z);c(this,S,null);c(this,ft);c(this,Dt);d(this,ft,t),d(this,Dt,e);const s=[0,.5,1].map(xi);this.pads=wi.map(([n,r,o],h)=>({mesh:new K(gi(o,h),s[h%3]),x:n,z:r,radius:o,vx:0,vz:0,angle:h*1.9+.6,spin:0,rock:0,phase:h*2.3,sinceWake:0})),this.meshes=this.pads.map(n=>n.mesh)}padOf(t){return this.pads.find(e=>e.mesh===t)}get isDragging(){return i(this,S)!==null}grab(t,e){d(this,S,{pad:t,offsetX:t.x-e.x,offsetZ:t.z-e.z,x:t.x,z:t.z}),t.rock=.09}dragTo(t){i(this,S).x=t.x+i(this,S).offsetX,i(this,S).z=t.z+i(this,S).offsetZ}release(){d(this,S,null)}push(t,e,s){for(const n of this.pads){const r=n.x-t,o=n.z-e,h=Math.hypot(r,o)+.05,l=s*1.5/(1+h*h*5);n.vx+=r/h*l,n.vz+=o/h*l,n.rock=Math.min(.12,n.rock+s*.35/(1+h*2))}}update(t,e){for(const s of this.pads)u(this,z,ns).call(this,s,t),u(this,z,os).call(this,s,t),u(this,z,rs).call(this,s,t),u(this,z,as).call(this,s,t,e),u(this,z,hs).call(this,s,t),u(this,z,cs).call(this,s,e)}}S=new WeakMap,ft=new WeakMap,Dt=new WeakMap,z=new WeakSet,ns=function(t,e){var n;if(((n=i(this,S))==null?void 0:n.pad)!==t)return;const s=Math.min(1,e*10);t.vx+=(W((i(this,S).x-t.x)*9,-4,4)-t.vx)*s,t.vz+=(W((i(this,S).z-t.z)*9,-4,4)-t.vz)*s},os=function(t,e){const s=Math.hypot(t.x,t.z)||.01,n=.22+t.radius*.85;let r=0;s<n?r=(n-s)*14*e:s>$e&&(r=-(s-$e)*5*e),t.vx+=t.x/s*r,t.vz+=t.z/s*r},rs=function(t,e){for(const s of this.pads){if(s===t)continue;const n=t.x-s.x,r=t.z-s.z,o=Math.hypot(n,r)||.01,h=(t.radius+s.radius)*.97-o;if(h<=0)continue;const l=h*16*e;t.vx+=n/o*l,t.vz+=r/o*l,t.spin+=h*e*1.5}},as=function(t,e,s){i(this,ft)||(t.vx+=Math.sin(s*.23+t.phase)*.006*e,t.vz+=Math.cos(s*.19+t.phase)*.006*e);const n=Math.exp(-e*1.3);t.vx*=n,t.vz*=n,t.spin=(t.spin+(t.vx*.12-t.vz*.08)*e)*n,t.x+=t.vx*e,t.z+=t.vz*e,t.angle+=t.spin*e,t.rock*=Math.exp(-e*.9)},hs=function(t,e){const s=Math.hypot(t.vx,t.vz);if(t.sinceWake+=s*e,t.sinceWake<=.2||s<=.12)return;t.sinceWake=0;const n=t.radius*.7/s;i(this,Dt).call(this,t.x-t.vx*n,t.z-t.vz*n,Math.min(.16,s*.12))},cs=function(t,e){const s=i(this,ft)?0:1;t.mesh.position.set(t.x,.022+Math.sin(e*.9+t.phase)*.004*s,t.z),t.mesh.rotation.set(Math.sin(e*3.1+t.phase)*t.rock+Math.sin(e*.8+t.phase)*.008*s+t.vz*.05,t.angle,Math.cos(e*2.7+t.phase)*t.rock-t.vx*.05,"XZY")};const Mi=`uniform sampler2D map;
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
`,zi=`varying vec2 vUv;
varying vec3 vNormal, vPos;

void main() {
  vUv = uv;
  vNormal = normalize(mat3(modelMatrix) * normal);
  vec4 w = modelMatrix * vec4(position, 1.);
  vPos = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,ls=2.4,Pi=19,we=130;function Si(a){const t=new Le(new Ze(.0025,.0035,.24,5),a,we),e=new Le(new Ee(.009,8,6).scale(1,2.4,1),a,we),s=new Es;for(let n=0;n<we;n++){const r=n*ls,o=.25+.4*(n%7)/7;s.rotation.set(0,-r,-o,"YXZ");for(const[h,l]of[[t,.12],[e,.24]]){const m=.09+Math.sin(o)*l;s.position.set(Math.cos(r)*m,.1+Math.cos(o)*l,Math.sin(r)*m),s.updateMatrix(),h.setMatrixAt(n,s.matrix)}}return t.frustumCulled=e.frustumCulled=!1,[t,e]}function bi(){const a=new be,t=new Se({color:15774761,emissive:11561472,emissiveIntensity:.75,roughness:.5}),e=new K(new Ze(.13,.055,.2,40),new Se({color:10134076,emissive:5921296,emissiveIntensity:.55,roughness:.6}));e.position.y=.2,a.add(e);const s=new Ee(.015,18,12);for(let r=0;r<Pi;r++){const o=r*ls,h=.026*Math.sqrt(r),l=new K(s,t);l.position.set(Math.cos(o)*h,.3,Math.sin(o)*h),a.add(l)}const n=Si(t);return a.add(...n),{group:a,update(r){e.visible=r>.1;for(const o of n)o.visible=r>.1,o.scale.setScalar(W(r*1.4-.1,.01,1))}}}const Re=a=>a<=0||a>=1?0:2.646*a**.8*(1-a)**.62,us=.485,zt=12,St=36,Pt=a=>1-(1-a/St)**1.9;function Ai({length:a,width:t,baseAngle:e,tipAngle:s,cup:n=.5}){const r=[],o=[],h=[],l=p=>Ke(e+(s-e)*p),m=[[0,0]];for(let p=1;p<=St;p++){const x=Pt(p)-Pt(p-1),v=l((Pt(p)+Pt(p-1))/2),[b,C]=m[p-1];m.push([b+Math.sin(v)*a*x,C+Math.cos(v)*a*x])}for(const p of[!1,!0]){const x=r.length/3;for(let v=0;v<=St;v++){const b=Pt(v),C=Re(b),G=l(b),[U,jt]=m[v];for(let le=0;le<=zt;le++){const N=le/zt*2-1,ue=N*C,Ms=t*.035*Math.sin(N*7+b*5)*N*N*b,We=n*t*C*N*N+Ms;r.push(ue*t*(1-.12*N*N),jt+Math.sin(G)*We,U-Math.cos(G)*We),o.push(.5+(p?ue:-ue)*us,b)}}for(let v=0;v<St;v++)for(let b=0;b<zt;b++){const C=x+v*(zt+1)+b,G=C+1,U=C+zt+1,jt=U+1;p?h.push(C,G,U,G,jt,U):h.push(C,U,G,G,U,jt)}}const f=new he;f.setAttribute("position",new Kt(r,3)),f.setAttribute("uv",new Kt(o,2)),f.setIndex(h),f.computeVertexNormals();const[y,M]=m[Math.round(St*.45)];return f.userData.middle=new $t(0,M,y),f}const Ti=[{count:9,length:1.08,width:.25,baseAngle:95,tipAngle:62,twist:0},{count:9,length:1.04,width:.26,baseAngle:79,tipAngle:40,twist:.5},{count:8,length:.97,width:.25,baseAngle:62,tipAngle:26,twist:0},{count:8,length:.85,width:.23,baseAngle:46,tipAngle:16,twist:.5},{count:6,length:.66,width:.2,baseAngle:33,tipAngle:9,twist:.1}];var It,F,Et,oe,ms;class ki{constructor({time:t,textures:e,reducedMotion:s}){c(this,oe);tt(this,"group",new be);tt(this,"petals",[]);c(this,It,bi());c(this,F,0);c(this,Et);d(this,Et,s),Ti.forEach((n,r)=>u(this,oe,ms).call(this,n,r,t,e)),this.group.add(i(this,It).group),this.meshes=this.petals.map(n=>n.mesh)}petalOf(t){return this.petals.find(e=>e.mesh===t)}touch(t,e,s){t.mesh.material.uniforms.hit.value.set(e.x,e.y,s,1),t.nodVelocity+=.9}rock(t,e,s){d(this,F,Math.min(1,i(this,F)+s*2/(1+Math.hypot(t,e)*2)))}update({dt:t,now:e,openness:s,hovered:n}){const r=i(this,Et);i(this,It).update(s),d(this,F,i(this,F)*Math.exp(-t*.8)),r||this.group.rotation.set(Math.sin(e*2.1)*.02*i(this,F)+Math.sin(e*.6)*.006,0,Math.cos(e*1.8)*.02*i(this,F)+Math.cos(e*.5)*.006);for(const o of this.petals){const h=W(s*1.3-o.ring*.07,0,1),l=h*(2-h);o.nodVelocity+=(-o.nod*38-o.nodVelocity*3.2)*t,o.nod+=o.nodVelocity*t,o.warmth+=((n===o?1:0)-o.warmth)*Math.min(1,t*7);const m=r?0:Math.sin(e*.8+o.phase)*.011;o.mesh.material.uniforms.warm.value=o.warmth,o.mesh.rotation.x=-o.closedAngle*(1-l)+(o.lean+m)*l+o.nod*.14,o.mesh.scale.setScalar(.62+.38*l)}}sortPetals(t){this.group.updateMatrixWorld(!0);for(const{mesh:e,middle:s}of this.petals)e.localToWorld(s.copy(e.geometry.userData.middle)),e.renderOrder=-s.distanceTo(t.position)}}It=new WeakMap,F=new WeakMap,Et=new WeakMap,oe=new WeakSet,ms=function(t,e,s,n){const r=Ai(t);for(let o=0;o<t.count;o++){const h=this.petals.length,l=new J({vertexShader:zi,fragmentShader:Mi,transparent:!0,depthWrite:!1,uniforms:{map:{value:n.forPetal(h)},moonDir:{value:ce},hit:{value:new Qe(0,0,-99,0)},phase:{value:h*1.7},warm:{value:0},time:s}}),m=new K(r,l);m.position.z=.05;const f=new be;f.rotation.y=(o+t.twist+Math.sin(h*5)*.09)/t.count*bt,f.position.y=.07+e*.012,f.add(m),this.group.add(f),this.petals.push({mesh:m,ring:e,closedAngle:Ke((t.baseAngle+t.tipAngle)/2+7+e*1.5),phase:h*1.7,lean:Math.sin(h*3.1)*.045,nod:0,nodVelocity:0,warmth:0,middle:new $t})}};const Ci=`uniform sampler2D reflection;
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
`,Ri=`varying vec3 vPos;

void main() {
  vPos = (modelMatrix * vec4(position, 1.)).xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.);
}
`,xe=14;var _t,pt;class Oi{constructor(t){c(this,_t,Array.from({length:xe},()=>new Qe(0,0,-99,0)));c(this,pt,0);this.reflection=new Xe(4,4,{minFilter:Qt,magFilter:Qt}),this.reflection.texture.encoding=ae,this.uniforms={reflection:{value:this.reflection.texture},resolution:{value:new Ie},moonDir:{value:ce},ripples:{value:i(this,_t)},lit:{value:0},time:t},this.mesh=new K(new _s(38,64).rotateX(-Math.PI/2),new J({defines:{RIPPLE_COUNT:xe},uniforms:this.uniforms,vertexShader:Ri,fragmentShader:is+Ci}))}addRipple(t,e,s){i(this,_t)[i(this,pt)].set(t,e,this.uniforms.time.value,s),d(this,pt,(i(this,pt)+1)%xe)}setResolution(t,e){this.uniforms.resolution.value.set(t,e)}dispose(){this.reflection.dispose()}}_t=new WeakMap,pt=new WeakMap;const ye=10,Me=19,I=_e.petalTextureWidth,O=I*2,je=I*us,Xt=32;function ze(a,t){const e=document.createElement("canvas");return e.width=a,e.height=t,e}var Z,E,Wt,Nt,vt,gt,Lt,wt,k,Oe,De,ds,fs;class Di{constructor(t){c(this,k);c(this,Z,ze(I,O));c(this,E,ze(I/8,O/8));c(this,Wt,`600 ${Xt}px ${getComputedStyle(document.body).fontFamily}`);c(this,Nt,[]);c(this,vt,0);c(this,gt,0);c(this,Lt,!1);c(this,wt,()=>{i(this,Lt)||(clearTimeout(i(this,gt)),d(this,gt,setTimeout(()=>u(this,k,Oe).call(this),300)))});var e,s;this.textures=Array.from({length:ye},()=>{const n=new qe(ze(I,O));return n.anisotropy=t,n}),u(this,k,Oe).call(this),document.fonts.ready.then(i(this,wt)),(s=(e=document.fonts).addEventListener)==null||s.call(e,"loadingdone",i(this,wt))}forPetal(t){return this.textures[t*3%ye]}dispose(){var t,e;d(this,Lt,!0),clearTimeout(i(this,vt)),clearTimeout(i(this,gt)),(e=(t=document.fonts).removeEventListener)==null||e.call(t,"loadingdone",i(this,wt));for(const s of this.textures)s.dispose()}}Z=new WeakMap,E=new WeakMap,Wt=new WeakMap,Nt=new WeakMap,vt=new WeakMap,gt=new WeakMap,Lt=new WeakMap,wt=new WeakMap,k=new WeakSet,Oe=function(){const t=i(this,Z).getContext("2d");t.font=i(this,Wt),d(this,Nt,fe.map(e=>t.measureText(e).width/Xt)),u(this,k,De).call(this,0)},De=function(t){clearTimeout(i(this,vt)),!(t>=ye)&&(u(this,k,ds).call(this,t),u(this,k,fs).call(this,this.textures[t]),d(this,vt,setTimeout(()=>u(this,k,De).call(this,t+1),30)))},ds=function(t){const e=i(this,Z).getContext("2d"),s=(r,o)=>I/2+r*je*Re(o);let n=t*37;e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,I,O),e.font=i(this,Wt),e.textAlign="center",e.textBaseline="middle";for(let r=0;r<Me;r++){const o=((r+.5)/Me*2-1)*.965,h=f=>2*je*Re(f)/Me*1.08;let l=.05+.012*(r%4),m=0;for(;l<.985;){const f=n*83%fe.length,y=v=>i(this,Nt)[f]*v/O;let M=h(Math.min(l+.04,.95));for(let v=0;v<2;v++)M=h(Math.min(l+y(M)/2,.97));const p=l+y(M);if(M<5){l+=.012;continue}if(p>.993){if(n++,++m>40)break;continue}const x=(l+p)/2;e.fillStyle=x<.3?`rgb(${225+x*95|0},${238+x*50|0},${170+x*270|0})`:"#fbfeff",e.save(),e.translate(s(o,x),O*(1-x)),e.rotate(Math.atan2(-(p-l)*O,s(o,p)-s(o,l))),e.scale(M/Xt,M/Xt),e.fillText(fe[f],0,0),e.restore(),n++,l=p+M*.16/O}}},fs=function(t){const e=i(this,E).getContext("2d");e.clearRect(0,0,i(this,E).width,i(this,E).height),e.drawImage(i(this,Z),0,0,i(this,E).width,i(this,E).height);const s=t.image.getContext("2d");s.globalCompositeOperation="copy",s.fillStyle="rgba(9,46,60,.6)",s.fillRect(0,0,I,O),s.globalCompositeOperation="source-over",s.globalAlpha=.42,s.drawImage(i(this,E),0,0,I,O),s.globalAlpha=1,s.drawImage(i(this,Z),0,0),t.needsUpdate=!0};const Ii=5200,Ei=.05;var Q,Ft,Gt,re,Ut,xt,Ht,R,T,yt,w,ps,vs,Mt,Vt,gs,ws,xs,ys,Zt;class Fi{constructor({canvas:t,container:e,reducedMotion:s}){c(this,w);c(this,Q,{value:0});c(this,Ft,{value:600});c(this,Gt,new ni);c(this,re,performance.now());c(this,Ut,performance.now());c(this,xt,0);c(this,Ht,0);c(this,R,0);c(this,T,null);c(this,yt,0);c(this,Mt,()=>{const t=this.container.clientWidth||1,e=this.container.clientHeight||1,{pixelRatio:s}=i(this,Gt),n=Math.round(t*s),r=Math.round(e*s);this.renderer.setPixelRatio(s),this.renderer.setSize(t,e,!1),this.water.reflection.setSize(n>>1||1,r>>1||1),this.glowPass.setSize(n>>2||1,r>>2||1),i(this,Ft).value=r,this.rig.setSize(t,e),this.picker.setSize(t,e),this.screen={width:t*s,height:e*s}});c(this,Vt,t=>{const e=t-i(this,Ut);d(this,Ut,t),i(this,Gt).measure(e)&&i(this,Mt).call(this),u(this,w,gs).call(this,t,W(e/1e3,0,Ei)),u(this,w,xs).call(this),d(this,xt,requestAnimationFrame(i(this,Vt)))});this.container=e,this.reducedMotion=s,this.renderer=new Ws({canvas:t,antialias:!0}),this.renderer.outputEncoding=ae,this.renderer.autoClear=!1,this.renderer.setClearColor(0,0),u(this,w,ps).call(this),u(this,w,vs).call(this,t),i(this,Mt).call(this),this.resizeObserver=new ResizeObserver(i(this,Mt)),this.resizeObserver.observe(e),d(this,xt,requestAnimationFrame(i(this,Vt)))}setAnticipation(t){d(this,Ht,t*.018)}bloom(){i(this,T)??d(this,T,{startedAt:performance.now(),from:i(this,R)})}zoomIn(){this.rig.zoomBy(1.5,this.picker.flowerPoint())}zoomOut(){this.rig.zoomBy(1/1.5)}resetView(){this.rig.reset()}dispose(){cancelAnimationFrame(i(this,xt)),this.resizeObserver.disconnect(),this.controls.dispose(),this.petalTextures.dispose(),this.water.dispose(),this.glowPass.dispose(),Zs(this.scene),this.renderer.dispose()}touchPetal(t,e){this.lotus.touch(t,e,i(this,Q).value),d(this,yt,1.6)}disturbWater({x:t,z:e},s){this.water.addRipple(t,e,s),this.lilyPads.push(t,e,s),this.lotus.rock(t,e,s)}splash({x:t,z:e},s,n){this.droplets.splash(t,e,s,n)}}Q=new WeakMap,Ft=new WeakMap,Gt=new WeakMap,re=new WeakMap,Ut=new WeakMap,xt=new WeakMap,Ht=new WeakMap,R=new WeakMap,T=new WeakMap,yt=new WeakMap,w=new WeakSet,ps=function(){const t=i(this,Q),e=i(this,Ft),{reducedMotion:s}=this;this.scene=new Ns;const{lights:n,lamp:r}=ei();this.lamp=r,this.sky=li(t),this.petalTextures=new Di(this.renderer.capabilities.getMaxAnisotropy()),this.lotus=new ki({time:t,textures:this.petalTextures,reducedMotion:s}),this.water=new Oi(t),this.droplets=new fi(e),this.lilyPads=new yi({reducedMotion:s,onWake:(o,h,l)=>this.water.addRipple(o,h,l)}),this.fireflies=ai({time:t,viewHeight:e,lit:this.water.uniforms.lit}),this.glowPass=new ti(this.renderer),this.unreflected=[this.sky,this.water.mesh,this.droplets.points,...this.lilyPads.meshes,this.fireflies],this.scene.add(...n,this.lotus.group,...this.unreflected)},vs=function(t){const{lotus:e,lilyPads:s}=this;this.rig=new Hs,this.picker=new js({camera:this.rig.camera,lotus:e,lilyPads:s}),this.controls=new qs({canvas:t,rig:this.rig,picker:this.picker,lilyPads:s,scene:this})},Mt=new WeakMap,Vt=new WeakMap,gs=function(t,e){const s=(t-i(this,re))/1e3;i(this,Q).value=s;const n=i(this,T)?t-i(this,T).startedAt:-1;u(this,w,ws).call(this,n,e),d(this,yt,i(this,yt)*Math.exp(-e*.75)),this.water.uniforms.lit.value=.35+.65*i(this,R)+i(this,yt),this.lamp.intensity=.1+.22*i(this,R),this.droplets.update(e),this.lotus.update({dt:e,now:s,openness:i(this,R),hovered:this.controls.hovered}),this.lilyPads.update(e,s),i(this,T)&&n<300&&this.rig.faceFront(),this.rig.update({dt:e,timestamp:t,unlocked:i(this,T)!==null,slow:i(this,T)!==null&&n<5e3,autoTurn:!this.reducedMotion}),this.lotus.sortPetals(this.rig.camera)},ws=function(t,e){if(!i(this,T)){d(this,R,i(this,R)+(i(this,Ht)-i(this,R))*Math.min(1,e*1.6));return}const s=this.reducedMotion?1:W(t/Ii,0,1);d(this,R,i(this,T).from+(1-i(this,T).from)*(s*s*(3-2*s)))},xs=function(){u(this,w,ys).call(this);const{input:t}=this.glowPass;this.water.setResolution(t.width,t.height),u(this,w,Zt).call(this,t),this.glowPass.blur(),this.water.setResolution(this.screen.width,this.screen.height),u(this,w,Zt).call(this,null);const e=.5+.4*i(this,R)+.06*Math.sin(i(this,Q).value*1.2);this.glowPass.addToScreen(e/(1+(this.rig.zoom-1)*.25))},ys=function(){for(const t of this.unreflected)t.visible=!1;this.lotus.group.scale.y=-1,u(this,w,Zt).call(this,this.water.reflection),this.lotus.group.scale.y=1;for(const t of this.unreflected)t.visible=!0},Zt=function(t){this.renderer.setRenderTarget(t),this.renderer.clear(),this.renderer.render(this.scene,this.rig.camera)};export{Fi as LotusScene};
