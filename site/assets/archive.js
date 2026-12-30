import {shelfIndices,createShelfPool,rulerKeys} from "./shelf-window.js";
import {createDeck,printSpine} from "./music.js";
import{r as s,a as Hi,j as r,M,u as Zt,C as zo,b as Io,c as fe,d as At,B as dn,e as ra,S as vo,V as No,f as wt,N as Jt,g as qi,F as Fr,h as Aa,T as zr,i as eo,k as tr,E as Ki,l as Ft,D as ar,m as wo,L as nr,H as aa,n as Zi,P as Lo,o as Ji,p as Qi,A as ec,G as tc,q as Ro,s as un,t as oc,v as fn,w as mn,x as rc,O as hn,W as ac,y as nc,R as sc,z as ic,I as cc,_ as pn,J as lc,K as dc,Q as uc,U as fc,X as mc,Y as hc,Z as pc}from"./vendor-three-D3gZV0S1.js";const Deck=createDeck(s);(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&n(l)}).observe(document,{childList:!0,subtree:!0});function t(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(a){if(a.ep)return;a.ep=!0;const i=t(a);fetch(a.href,i)}})();const gc=e=>(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function vc(e,o,t=[]){if(o==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:gc(e),size:24,node:o,...t.length>0?{aliases:t}:{}}}const xc=e=>{let o="",t=!1;for(const n of e){if(n==="-"||n==="_"||n<=" "){t=o.length>0;continue}o.length===0?o+=n.toLowerCase():o+=t?n.toUpperCase():n,t=!1}return o},wc=e=>{const o=xc(e);return o.charAt(0).toUpperCase()+o.slice(1)},Jr=(...e)=>{const o=new Set;for(const t of e)if(typeof t=="string")for(const n of t.split(/\s+/))n&&o.add(n);return[...o].join(" ")},uo={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function Ur(e){return e!=null}function yc(e,o={}){const t=o.attributeNames??{},n=w=>t[w]??w,a=e.size??e.width??uo.width,i=e.size??e.height??uo.height,l=e.aliases?.filter(w=>typeof w=="string"&&w.trim()!=="").map(w=>`lucide-${w}`)??[],v=[...e.name?[`lucide-${e.name}`]:[],...l],c=o.className?.split(" ").filter(Boolean)??[],d=o.includeDefaultClasses===!1?Jr(...c):Jr("lucide",...v,...c);let m=o.strokeWidth??uo["stroke-width"];if(o.absoluteStrokeWidth){const w=Number(m)*Number(e.size??e.width??uo.width)/Number(o.size??o.width??uo.width);Number.isFinite(w)&&(m=w)}return["svg",{...Object.entries(uo).reduce((w,[k,f])=>(w[n(k)]=f,w),{}),..."color"in o&&o.color&&{[n("stroke")]:o.color},..."size"in o&&Ur(o.size)&&{[n("width")]:o.size,[n("height")]:o.size},..."width"in o&&Ur(o.width)&&{[n("width")]:o.width},..."height"in o&&Ur(o.height)&&{[n("height")]:o.height},[n("stroke-width")]:m,...d&&{[n("class")]:d},[n("viewBox")]:`0 0 ${a} ${i}`,...o.hasA11yProp===!1?{[n("aria-hidden")]:"true"}:{},..."attributes"in o&&o.attributes},e.node.map(w=>{const[k,f,p]=w,T=o.nonScalingStroke?{[n("vector-effect")]:"non-scaling-stroke",...f}:f;return p?[k,T,p]:[k,T]})]}function bc(e,o={}){return yc(e,{...o,attributeNames:{...o.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}const kc=e=>{if(e==null||typeof e!="object")return!1;for(const o in e)if(Object.prototype.hasOwnProperty.call(e,o)&&(o.startsWith("aria-")||o==="role"||o==="title")&&e[o]!=null)return!0;return!1},Sc=s.createContext({}),Mc=()=>s.useContext(Sc),Cc=s.forwardRef(({color:e,size:o,width:t,height:n,strokeWidth:a,absoluteStrokeWidth:i,nonScalingStroke:l,className:v="",children:c,iconNode:d=[],icon:m={node:d,aliases:[],size:24},...b},w)=>{const{size:k=24,strokeWidth:f=2,absoluteStrokeWidth:p=!1,nonScalingStroke:T=!1,color:u="currentColor",className:C=""}=Mc()??{},D=!!c||kc(b),[E,_,A=[]]=bc(m,{color:e??u,width:t??o??k,height:n??o??k,strokeWidth:a??f,absoluteStrokeWidth:i??p,nonScalingStroke:l??T,className:Jr(C,v),hasA11yProp:D,attributes:b});return s.createElement(E,{ref:w,..._},[...A.map(([h,g])=>s.createElement(h,g)),...Array.isArray(c)?c:[c]])});function Uo(e,o=[],t=[]){const n=typeof e=="string"?vc(e,o,t):e,a=s.forwardRef(({className:i,...l},v)=>s.createElement(Cc,{ref:v,icon:n,className:i,...l}));return n.name&&(a.displayName=wc(n.name)),a}const gn={name:"arrow-left",size:24,node:[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]};gn.node;const Qr=Uo(gn),vn={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};vn.node;const Rc=Uo(vn),xn={name:"moon",size:24,node:[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]]};xn.node;const wn=Uo(xn),yn={name:"sun",size:24,node:[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]};yn.node;const bn=Uo(yn),kn={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};kn.node;const Ta=Uo(kn);var ea=Hi();function po(e,o,t){return Math.min(Math.max(e,o),t)}function Sn(e){return 1-Math.pow(1-e,3)}function Mn(e){return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}function _c(e){return e*e*(3-2*e)}function Cn(e){const o=Math.sin(e*12.9898)*43758.5453;return o-Math.floor(o)}function Ot(e,o,t,n){e.drawImage(o,0,0,o.width,o.height,0,0,t,n)}function go(e,o,t,n=1,a=0,i=0){const l=e.cellSize*n;e.ctx.drawImage(o,t.x*e.dpr,t.y*e.dpr,e.cellSize*e.dpr,e.cellSize*e.dpr,t.centerX+a-l/2,t.centerY+i-l/2,l,l)}const _o=[0,.34,.58,.78,1],Ac=1,Tc=760;function Ko(e,o){for(let t=0;t<_o.length-1;t+=1)if(e<=_o[t+1]){const n=(e-_o[t])/(_o[t+1]-_o[t]);return o[t]+(o[t+1]-o[t])*Sn(n)}return o[o.length-1]}const Dc={name:"Shockwave Grid",draw(e,o){const{ctx:t,cells:n,cellSize:a,dpr:i,maxDistance:l}=e,v=Tc*e.speed,c=Ac*e.speed,d=o-e.start;Ot(t,e.from,e.width,e.height);const m=(d-v)/c-a*1.5;m>0&&(t.save(),t.beginPath(),t.arc(e.x,e.y,m,0,Math.PI*2),t.clip(),Ot(t,e.to,e.width,e.height),t.restore());const b=m-a;let w=!0;for(const k of n){const f=Math.hypot(k.centerX-e.x,k.centerY-e.y);if(f<b)continue;const p=po((d-f*c)/v,0,1);if(p<=0){w=!1;continue}if(p>=1){go(e,e.to,k);continue}w=!1;const T=Math.pow(1-po(f/l,0,1),1.25),u=(k.centerX-e.x)/l*22*T,C=(k.centerY-e.y)/l*22*T,D=Ko(p,[1,1-.18*T,1+.16*T,.985,1]),E=Ko(p,[0,0,u,u*-.18,0]),_=Ko(p,[0,0,C,C*-.18,0]),A=Ko(p,[1,1-.08*T,1+.08*T,1.02,1]),h=po((p-.38)/.24,0,1),g=a*D,x=k.centerX+E-g/2,S=k.centerY+_-g/2;t.fillStyle="rgba(0, 0, 0, 0.3)",t.fillRect(k.x,k.y,a,a),h<1&&t.drawImage(e.roundedFrom,k.x*i,k.y*i,a*i,a*i,x,S,g,g),h>0&&(t.globalAlpha=h,t.drawImage(e.roundedTo,k.x*i,k.y*i,a*i,a*i,x,S,g,g),t.globalAlpha=1),Math.abs(A-1)>.004&&(t.fillStyle=A>1?`rgba(255, 255, 255, ${(A-1).toFixed(3)})`:`rgba(0, 0, 0, ${(1-A).toFixed(3)})`,t.fillRect(x,S,g,g))}return w}},Ec=.85,Pc=460,Nc={name:"Tile Flip Array",draw(e,o){const{ctx:t,cells:n,cellSize:a,dpr:i}=e,l=Pc*e.speed,v=Ec*e.speed,c=o-e.start;e.firstFrame&&Ot(t,e.from,e.width,e.height);let d=!0;for(let m=0;m<n.length;m+=1){if(e.done[m])continue;const b=n[m],w=Math.hypot(b.centerX-e.x,b.centerY-e.y),k=(c-w*v)/l;if(k<=0){d=!1;continue}if(k>=1){go(e,e.to,b),e.done[m]=1;continue}d=!1,t.fillStyle="rgba(0, 0, 0, 0.3)",t.fillRect(b.x,b.y,a,a);const f=Math.abs(Math.cos(Math.PI*k)),p=a*f,T=b.centerY-p/2,u=k<.5?e.roundedFrom:e.roundedTo;t.drawImage(u,b.x*i,b.y*i,a*i,a*i,b.x,T,a,p);const C=.28*Math.sin(Math.PI*k);t.fillStyle=`rgba(0, 0, 0, ${C.toFixed(3)})`,t.fillRect(b.x,T,a,p)}return d}},Lc=620,jc=.12,Ic=340,Fc={name:"Pixel Dust Fade",draw(e,o){const{ctx:t,cells:n,cellSize:a}=e,i=Ic*e.speed,l=o-e.start;e.firstFrame&&Ot(t,e.from,e.width,e.height);let v=!0;for(let c=0;c<n.length;c+=1){if(e.done[c])continue;const d=n[c],m=Math.hypot(d.centerX-e.x,d.centerY-e.y),b=(Cn(c+1)*Lc+m*jc)*e.speed,w=(l-b)/i;if(w<=0){v=!1;continue}if(w>=1){go(e,e.to,d),e.done[c]=1;continue}v=!1,t.fillStyle="rgba(0, 0, 0, 0.3)",t.fillRect(d.x,d.y,a,a);const k=1-.4*Math.sin(Math.PI*w),f=_c(po((w-.2)/.6,0,1));f<1&&go(e,e.roundedFrom,d,k),f>0&&(t.globalAlpha=f,go(e,e.roundedTo,d,k),t.globalAlpha=1);const p=.16*Math.sin(Math.PI*w),T=a*k;t.fillStyle=`rgba(255, 255, 255, ${p.toFixed(3)})`,t.fillRect(d.centerX-T/2,d.centerY-T/2,T,T)}return v}},zc=.55,Uc=90,Bc=380,Wc={name:"Slatted Screen Sweep",draw(e,o){const{ctx:t,cells:n,cellSize:a,dpr:i}=e,l=Bc*e.speed,v=o-e.start;e.firstFrame&&Ot(t,e.from,e.width,e.height);let c=!0;for(let d=0;d<n.length;d+=1){if(e.done[d])continue;const m=n[d],b=((m.x+m.y)*zc+Cn(d+1)*Uc)*e.speed,w=(v-b)/l;if(w<=0){c=!1;continue}if(w>=1){go(e,e.to,m),e.done[d]=1;continue}c=!1;const k=Sn(w),f=a*k;t.drawImage(e.to,m.x*i,m.y*i,a*i,f*i,m.x,m.y,a,f);const p=.25*Math.sin(Math.PI*w);t.fillStyle=`rgba(255, 255, 255, ${p.toFixed(3)})`,t.fillRect(m.x,Math.max(m.y,m.y+f-2),a,2)}return c}},Oc=1280,Gc=`
attribute vec2 a_position;
varying vec2 v_uv;

void main() {
  v_uv = vec2(a_position.x * 0.5 + 0.5, 0.5 - a_position.y * 0.5);
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`,$c=`
precision highp float;

uniform sampler2D u_from;
uniform sampler2D u_to;
uniform vec2 u_resolution;
uniform vec2 u_origin;
uniform float u_progress;
uniform float u_max_distance;
uniform float u_time;

varying vec2 v_uv;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));

  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  mat2 rotate = mat2(0.80, 0.60, -0.60, 0.80);

  for (int i = 0; i < 5; i++) {
    value += amplitude * valueNoise(p);
    p = rotate * p * 2.05 + vec2(17.2, 8.4);
    amplitude *= 0.5;
  }

  return value;
}

vec2 fbmGradient(vec2 p) {
  float e = 0.035;
  float center = fbm(p);
  return vec2(fbm(p + vec2(e, 0.0)) - center, fbm(p + vec2(0.0, e)) - center) / e;
}

void main() {
  vec2 px = v_uv * u_resolution;
  vec2 delta = px - u_origin;
  float distanceFromOrigin = length(delta);
  vec2 direction = distanceFromOrigin > 0.001 ? delta / distanceFromOrigin : vec2(0.0);
  vec2 tangent = vec2(-direction.y, direction.x);
  float aspect = u_resolution.x / u_resolution.y;

  float eased = u_progress * u_progress * (3.0 - 2.0 * u_progress);
  float life = sin(3.14159265 * u_progress);
  vec2 domain = vec2(px.x / u_resolution.y, px.y / u_resolution.y);
  vec2 flowDomain = domain * 5.4 + vec2(u_time * 0.15, -u_time * 0.12);
  float surfaceNoise = fbm(flowDomain + direction * 0.55);
  float angularNoise = fbm(vec2(atan(delta.y, delta.x) * 2.3, distanceFromOrigin * 0.01) + u_time * 0.18);
  float radius = eased * (u_max_distance + 130.0);
  float signedDistance = distanceFromOrigin - radius;

  float reveal = 1.0 - smoothstep(-42.0, 34.0, signedDistance);
  float front = 1.0 - smoothstep(0.0, 44.0, abs(signedDistance));

  float waveCoord = distanceFromOrigin - radius;
  float ringFrequency = 0.118;
  float ringPhase = waveCoord * ringFrequency + angularNoise * 0.8;
  float ringEnvelope =
    exp(-abs(waveCoord) * 0.011) *
    smoothstep(-330.0, -10.0, waveCoord) *
    (1.0 - smoothstep(170.0, 390.0, waveCoord));
  float ringTrain = sin(ringPhase) * ringEnvelope * life;
  float fineRings = sin(waveCoord * 0.24 - u_time * 3.0 + surfaceNoise * 2.2) * ringEnvelope * 0.18 * life;
  float ripples = ringTrain + fineRings;

  float crest =
    pow(max(0.0, 0.5 + 0.5 * sin(ringPhase)), 1.55) *
    ringEnvelope *
    life;
  float trough =
    pow(max(0.0, 0.5 - 0.5 * sin(ringPhase)), 1.45) *
    ringEnvelope *
    life;
  float wake = exp(-abs(waveCoord + 105.0) * 0.015) * life * 0.38;
  float backwash = exp(-abs(waveCoord + 210.0) * 0.012) * life * 0.2;

  vec2 grad = fbmGradient(flowDomain + ripples * 0.06);
  vec2 curl = vec2(grad.y, -grad.x);

  float liquid = crest * 1.4 + trough * 0.75 + wake + backwash;
  vec2 displacementPx =
    direction * ((ripples * 58.0) + liquid * 14.0) +
    tangent * ((surfaceNoise - 0.5) * liquid * 18.0) +
    curl * (life * 18.0 * (front + ringEnvelope * 0.35));
  vec2 displacement = displacementPx / u_resolution;

  float chroma = crest * life * 2.6 / min(u_resolution.x, u_resolution.y);
  vec2 uvFrom = clamp(v_uv + displacement * 0.72, 0.0, 1.0);
  vec2 uvTo = clamp(v_uv - displacement * 0.58, 0.0, 1.0);

  vec4 outgoing;
  outgoing.r = texture2D(u_from, clamp(uvFrom + direction * chroma, 0.0, 1.0)).r;
  outgoing.g = texture2D(u_from, uvFrom).g;
  outgoing.b = texture2D(u_from, clamp(uvFrom - direction * chroma, 0.0, 1.0)).b;
  outgoing.a = 1.0;

  vec4 incoming;
  incoming.r = texture2D(u_to, clamp(uvTo - direction * chroma * 0.8, 0.0, 1.0)).r;
  incoming.g = texture2D(u_to, uvTo).g;
  incoming.b = texture2D(u_to, clamp(uvTo + direction * chroma * 0.8, 0.0, 1.0)).b;
  incoming.a = 1.0;

  float revealWithFoam = clamp(reveal + front * 0.04 + ringTrain * 0.035, 0.0, 1.0);
  vec4 color = mix(outgoing, incoming, revealWithFoam);

  float mainBrightRing = smoothstep(0.22, 0.78, crest) * ringEnvelope;
  float mainDarkRing = smoothstep(0.2, 0.74, trough) * ringEnvelope;
  float caustic =
    pow(max(0.0, sin((px.x * aspect + px.y) * 0.036 + u_time * 7.0 + surfaceNoise * 6.0)), 8.0) *
    (crest + wake * 0.42) * life;
  float foam = smoothstep(0.5, 1.0, crest * (0.48 + 0.52 * fbm(domain * 22.0 - u_time * 0.65))) * life;

  color.rgb += caustic * vec3(0.16, 0.25, 0.34);
  color.rgb += foam * vec3(0.12, 0.16, 0.18);
  color.rgb += mainBrightRing * vec3(0.16, 0.20, 0.25);
  color.rgb -= mainDarkRing * 0.14;
  color.rgb += crest * vec3(0.035, 0.05, 0.065);
  color.rgb -= trough * 0.045;
  color.rgb -= backwash * 0.035;

  gl_FragColor = color;
}
`;let Br=null;function Da(e,o,t){const n=e.createShader(o);if(!n)throw new Error("Unable to create WebGL shader.");if(e.shaderSource(n,t),e.compileShader(n),!e.getShaderParameter(n,e.COMPILE_STATUS)){const a=e.getShaderInfoLog(n)||"Unknown shader compile error.";throw e.deleteShader(n),new Error(a)}return n}function Kt(e,o,t){const n=e.getUniformLocation(o,t);if(!n)throw new Error(`Missing WebGL uniform ${t}.`);return n}function Vc(){const e=document.createElement("canvas"),o=e.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,preserveDrawingBuffer:!0,premultipliedAlpha:!1})||null;if(!o)return null;const t=Da(o,o.VERTEX_SHADER,Gc),n=Da(o,o.FRAGMENT_SHADER,$c),a=o.createProgram();if(!a)throw new Error("Unable to create WebGL program.");if(o.attachShader(a,t),o.attachShader(a,n),o.linkProgram(a),o.deleteShader(t),o.deleteShader(n),!o.getProgramParameter(a,o.LINK_STATUS))throw new Error(o.getProgramInfoLog(a)||"Unknown WebGL link error.");const i=o.createBuffer(),l=o.createTexture(),v=o.createTexture();if(!i||!l||!v)throw new Error("Unable to allocate WebGL buffers.");o.bindBuffer(o.ARRAY_BUFFER,i),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),o.STATIC_DRAW);for(const c of[l,v])o.bindTexture(o.TEXTURE_2D,c),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE);return{canvas:e,gl:o,program:a,positionBuffer:i,fromTexture:l,toTexture:v,locations:{position:o.getAttribLocation(a,"a_position"),from:Kt(o,a,"u_from"),to:Kt(o,a,"u_to"),resolution:Kt(o,a,"u_resolution"),origin:Kt(o,a,"u_origin"),progress:Kt(o,a,"u_progress"),maxDistance:Kt(o,a,"u_max_distance"),time:Kt(o,a,"u_time")}}}function Ea(e,o,t){e.bindTexture(e.TEXTURE_2D,o),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t)}function Xc(e,o,t){if(Br??=Vc(),!Br)return!1;const{canvas:n,gl:a,program:i,positionBuffer:l,fromTexture:v,toTexture:c,locations:d}=Br;return(n.width!==e.from.width||n.height!==e.from.height)&&(n.width=e.from.width,n.height=e.from.height),a.viewport(0,0,n.width,n.height),a.useProgram(i),Ea(a,v,e.from),Ea(a,c,e.to),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,v),a.uniform1i(d.from,0),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,c),a.uniform1i(d.to,1),a.bindBuffer(a.ARRAY_BUFFER,l),a.enableVertexAttribArray(d.position),a.vertexAttribPointer(d.position,2,a.FLOAT,!1,0,0),a.uniform2f(d.resolution,e.width,e.height),a.uniform2f(d.origin,e.x,e.y),a.uniform1f(d.progress,t),a.uniform1f(d.maxDistance,e.maxDistance),a.uniform1f(d.time,(o-e.start)/1e3),a.drawArrays(a.TRIANGLES,0,6),e.ctx.drawImage(n,0,0,n.width,n.height,0,0,e.width,e.height),!0}const Yc={name:"Midnight Black Tide",draw(e,o){const t=po((o-e.start)/(Oc*e.speed),0,1),n=Mn(t);try{if(Xc(e,o,n))return t>=1}catch(a){console.warn("Liquid Wave WebGL fallback:",a)}return Ot(e.ctx,t<1?e.from:e.to,e.width,e.height),t>=1}},Hc=`
attribute vec2 a_position;
varying vec2 v_uv;

void main() {
  v_uv = vec2(a_position.x * 0.5 + 0.5, 0.5 - a_position.y * 0.5);
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`,qc=`
precision highp float;

uniform sampler2D u_from;
uniform sampler2D u_to;
uniform vec2 u_resolution;
uniform vec2 u_origin;
uniform float u_progress;
uniform float u_max_distance;
uniform float u_time;

varying vec2 v_uv;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  mat2 rotate = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 5; i++) {
    value += amplitude * valueNoise(p);
    p = rotate * p * 2.04 + vec2(19.1, 7.7);
    amplitude *= 0.5;
  }
  return value;
}

vec2 rotate2(vec2 p, float angle) {
  float s = sin(angle);
  float c = cos(angle);
  return mat2(c, -s, s, c) * p;
}

vec4 sampleChromatic(sampler2D tex, vec2 uv, vec2 dir, float amount) {
  vec4 color;
  color.r = texture2D(tex, clamp(uv + dir * amount, 0.0, 1.0)).r;
  color.g = texture2D(tex, clamp(uv, 0.0, 1.0)).g;
  color.b = texture2D(tex, clamp(uv - dir * amount, 0.0, 1.0)).b;
  color.a = 1.0;
  return color;
}
`;function Pa(e,o,t){const n=e.createShader(o);if(!n)throw new Error("Unable to create WebGL shader.");if(e.shaderSource(n,t),e.compileShader(n),!e.getShaderParameter(n,e.COMPILE_STATUS)){const a=e.getShaderInfoLog(n)||"Unknown shader compile error.";throw e.deleteShader(n),new Error(a)}return n}function Kc(e){const o=document.createElement("canvas"),t=o.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,preserveDrawingBuffer:!0,premultipliedAlpha:!1})||null;if(!t)return null;const n=Pa(t,t.VERTEX_SHADER,Hc),a=Pa(t,t.FRAGMENT_SHADER,`${qc}
${e}`),i=t.createProgram();if(!i)throw new Error("Unable to create WebGL program.");if(t.attachShader(i,n),t.attachShader(i,a),t.linkProgram(i),t.deleteShader(n),t.deleteShader(a),!t.getProgramParameter(i,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(i)||"Unknown WebGL link error.");const l=t.createBuffer(),v=t.createTexture(),c=t.createTexture();if(!l||!v||!c)throw new Error("Unable to allocate WebGL buffers.");t.bindBuffer(t.ARRAY_BUFFER,l),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),t.STATIC_DRAW);for(const d of[v,c])t.bindTexture(t.TEXTURE_2D,d),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);return{canvas:o,gl:t,program:i,positionBuffer:l,fromTexture:v,toTexture:c,textureWidth:0,textureHeight:0,texturesUploaded:!1,locations:{position:t.getAttribLocation(i,"a_position"),from:t.getUniformLocation(i,"u_from"),to:t.getUniformLocation(i,"u_to"),resolution:t.getUniformLocation(i,"u_resolution"),origin:t.getUniformLocation(i,"u_origin"),progress:t.getUniformLocation(i,"u_progress"),maxDistance:t.getUniformLocation(i,"u_max_distance"),time:t.getUniformLocation(i,"u_time")}}}function Na(e,o,t){e.bindTexture(e.TEXTURE_2D,o),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t)}function yt(e,o,t){let n=null;return{name:e,draw(a,i){const l=po((i-a.start)/(o*a.speed),0,1),v=Mn(l);try{if(n??=Kc(t),!n)return Ot(a.ctx,l<1?a.from:a.to,a.width,a.height),l>=1;const{canvas:c,gl:d,program:m,positionBuffer:b,fromTexture:w,toTexture:k,locations:f}=n;(c.width!==a.from.width||c.height!==a.from.height)&&(c.width=a.from.width,c.height=a.from.height,n.textureWidth=c.width,n.textureHeight=c.height,n.texturesUploaded=!1),d.viewport(0,0,c.width,c.height),d.useProgram(m),(a.firstFrame||!n.texturesUploaded||n.textureWidth!==a.from.width||n.textureHeight!==a.from.height)&&(Na(d,w,a.from),Na(d,k,a.to),n.textureWidth=a.from.width,n.textureHeight=a.from.height,n.texturesUploaded=!0),d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,w),f.from&&d.uniform1i(f.from,0),d.activeTexture(d.TEXTURE1),d.bindTexture(d.TEXTURE_2D,k),f.to&&d.uniform1i(f.to,1),d.bindBuffer(d.ARRAY_BUFFER,b),d.enableVertexAttribArray(f.position),d.vertexAttribPointer(f.position,2,d.FLOAT,!1,0,0),f.resolution&&d.uniform2f(f.resolution,a.width,a.height),f.origin&&d.uniform2f(f.origin,a.x,a.y),f.progress&&d.uniform1f(f.progress,v),f.maxDistance&&d.uniform1f(f.maxDistance,a.maxDistance),f.time&&d.uniform1f(f.time,(i-a.start)/1e3),d.drawArrays(d.TRIANGLES,0,6),a.ctx.drawImage(c,0,0,c.width,c.height,0,0,a.width,a.height)}catch(c){console.warn(`${e} WebGL fallback:`,c),Ot(a.ctx,l<1?a.from:a.to,a.width,a.height)}return l>=1}}}const Zc=yt("Glass Lens Pulse",1120,`
void main() {
  vec2 px = v_uv * u_resolution;
  vec2 delta = px - u_origin;
  float d = length(delta);
  vec2 dir = d > 0.001 ? delta / d : vec2(0.0);
  float life = sin(3.14159265 * u_progress);
  float radius = mix(18.0, u_max_distance + 160.0, u_progress);
  float lensWidth = mix(92.0, 34.0, u_progress);
  float signedDistance = d - radius;
  float lensBand = 1.0 - smoothstep(0.0, lensWidth, abs(signedDistance));
  float lensInterior = 1.0 - smoothstep(radius - lensWidth * 0.35, radius + lensWidth * 0.65, d);
  float reveal = smoothstep(-lensWidth * 0.7, lensWidth * 0.8, radius - d);

  // A travelling magnifying lens: content under the bubble bends toward the
  // click origin, while the outer rim bends sharply in the opposite direction.
  float magnify = lensInterior * life;
  vec2 pivot = u_origin / u_resolution;
  vec2 lensUv = pivot + (v_uv - pivot) * (1.0 - 0.105 * magnify);
  vec2 rimPull = dir * lensBand * life * 56.0 / u_resolution;
  float chroma = lensBand * life * 4.4 / min(u_resolution.x, u_resolution.y);

  vec4 fromColor = sampleChromatic(u_from, lensUv + rimPull * 0.78, dir, chroma);
  vec4 toColor = sampleChromatic(u_to, lensUv - rimPull * 0.42, -dir, chroma * 0.72);
  vec4 color = mix(fromColor, toColor, reveal);
  color.rgb += lensBand * life * vec3(0.22, 0.26, 0.30);
  color.rgb -= lensInterior * life * 0.055;
  gl_FragColor = color;
}
`),Jc=yt("Flux Ring Ripple",1420,`
float colorDodge(float base, float blend) {
  return blend >= 0.995 ? 1.0 : min(base / (1.0 - blend), 1.0);
}

void main() {
  vec2 uv = v_uv;
  vec2 center = u_origin / u_resolution;
  vec2 p = uv - center;
  float aspect = u_resolution.x / u_resolution.y;
  p.x *= aspect;

  float dist = length(p);
  float maxDist = length(vec2(max(center.x, 1.0 - center.x) * aspect, max(center.y, 1.0 - center.y)));
  float normDist = clamp(dist / maxDist, 0.0, 1.0);

  float sigma = 0.15;
  float waveFreq = 5.0;
  float pushAmt = 0.145;
  float caStrengthBase = 0.02;
  float glowAmount = 0.73;
  float noiseWarp = 1.0;

  float noiseLarge = fbm(p * 4.0 + vec2(u_progress * 1.0, u_progress * 0.5));
  float noiseSmall = fbm(p * 12.0 + vec2(u_progress * 2.0, -u_progress * 1.5));
  float coverage = 1.0 + 0.5 * noiseWarp + 0.1;
  float waveFront = u_progress * coverage;
  float warpScale = smoothstep(0.0, 0.05, u_progress);
  float warpedDist =
    normDist +
    (noiseLarge - 0.5) * noiseWarp * warpScale +
    (noiseSmall - 0.5) * (noiseWarp * 0.9) * warpScale;

  float delta = warpedDist - waveFront;
  float baseEnvelope = exp(-delta * delta / (2.0 * sigma * sigma));
  float ripples = max(0.0, cos(delta * waveFreq));
  float envelope = baseEnvelope * ripples;
  float gate = smoothstep(0.0, 0.05, u_progress) * (1.0 - smoothstep(0.85, 1.0, u_progress));
  envelope *= gate;

  vec2 dir = dist > 0.001 ? normalize(p) : vec2(0.0);
  float pinchSigma = 0.10;
  float pinchG = exp(-dist * dist / (2.0 * pinchSigma * pinchSigma));
  float pinchPulse = (1.0 - smoothstep(0.0, 0.42, u_progress)) * 0.3;
  float pinchDisp = (dist / (pinchSigma * pinchSigma)) * pinchG * 0.01 * pinchPulse;
  vec2 toEdge = min(uv, 1.0 - uv);
  float edgeFade = smoothstep(0.0, 0.14, min(toEdge.x, toEdge.y));
  pinchDisp *= edgeFade;

  vec2 uvOffset = dir * (envelope * pushAmt - pinchDisp);
  uvOffset.x /= aspect;
  vec2 caOffset = dir * envelope * caStrengthBase;
  caOffset.x /= aspect;

  vec4 fromColor = vec4(
    texture2D(u_from, clamp(uv - uvOffset - caOffset, 0.0, 1.0)).r,
    texture2D(u_from, clamp(uv - uvOffset, 0.0, 1.0)).g,
    texture2D(u_from, clamp(uv - uvOffset + caOffset, 0.0, 1.0)).b,
    1.0
  );
  vec4 toColor = vec4(
    texture2D(u_to, clamp(uv - uvOffset - caOffset, 0.0, 1.0)).r,
    texture2D(u_to, clamp(uv - uvOffset, 0.0, 1.0)).g,
    texture2D(u_to, clamp(uv - uvOffset + caOffset, 0.0, 1.0)).b,
    1.0
  );

  float feather = 0.04 + 0.05 * noiseLarge;
  float reveal = smoothstep(waveFront + feather, waveFront - feather, warpedDist);
  reveal *= smoothstep(0.0, 0.05, u_progress);
  vec4 color = mix(fromColor, toColor, reveal);

  float glow = envelope * glowAmount;
  color.r = colorDodge(color.r, glow);
  color.g = colorDodge(color.g, glow);
  color.b = colorDodge(color.b, glow);
  color.rgb *= 1.0 - 0.16 * pinchG * edgeFade * pinchPulse;
  gl_FragColor = vec4(clamp(color.rgb, 0.0, 1.0), 1.0);
}
`),Qc=yt("Prism Light Sweep",860,`
vec3 cosinePalette(float t) {
  vec3 a = vec3(0.48, 0.42, 0.62);
  vec3 b = vec3(0.52, 0.45, 0.38);
  vec3 c = vec3(1.00, 0.86, 0.72);
  vec3 d = vec3(0.02, 0.23, 0.48);
  return a + b * cos(6.2831853 * (c * t + d));
}

void main() {
  vec2 px = v_uv * u_resolution;
  vec2 axis = normalize(vec2(1.0, -0.16));
  vec2 normal = vec2(-axis.y, axis.x);
  float travel = u_progress * (u_resolution.x + 360.0) - 180.0;
  float coord = dot(px, axis);
  float bandCoord = coord - travel;
  float wave = sin(dot(px, normal) * 0.027 + u_time * 5.6) * 18.0;
  wave += sin(dot(px, normal) * 0.061 - u_time * 4.2) * 7.0;
  float signedBand = bandCoord + wave;
  float band = exp(-signedBand * signedBand * 0.00042);
  float core = exp(-signedBand * signedBand * 0.0018);
  float reveal = smoothstep(-64.0, 46.0, -signedBand);
  float ripple = sin(dot(px, normal) * 0.16 + u_time * 8.0) * band;
  vec2 offset = normal * ripple * 20.0 / u_resolution + axis * core * 10.0 / u_resolution;
  float chroma = band * 5.4 / min(u_resolution.x, u_resolution.y);
  vec4 fromColor = sampleChromatic(u_from, v_uv + offset, normal, chroma);
  vec4 toColor = sampleChromatic(u_to, v_uv - offset * 0.45, -normal, chroma * 0.7);
  vec4 color = mix(fromColor, toColor, reveal);
  vec3 glow = cosinePalette(coord * 0.004 + u_time * 0.22);
  color.rgb = mix(color.rgb, glow, band * 0.55);
  color.rgb += core * vec3(0.55, 0.50, 0.62);
  color.rgb *= 1.0 + band * 0.18;
  gl_FragColor = color;
}
`),el=yt("Blooming Ink Drift",1260,`
void main() {
  vec2 px = v_uv * u_resolution;
  vec2 delta = px - u_origin;
  float d = length(delta);
  float angle = atan(delta.y, delta.x);
  vec2 domain = px / u_resolution.y;
  float n = fbm(domain * 3.8 + vec2(u_time * 0.16, -u_time * 0.12));
  float petal = fbm(vec2(angle * 2.2, d * 0.008) + u_time * 0.18);
  float radius = u_progress * (u_max_distance + 180.0);
  float edge = d - radius - (n - 0.5) * 120.0 * sin(3.14159265 * u_progress) - (petal - 0.5) * 80.0;
  float reveal = 1.0 - smoothstep(-74.0, 46.0, edge);
  float feather = 1.0 - smoothstep(0.0, 120.0, abs(edge));
  vec2 flow = vec2(valueNoise(domain * 9.0 + u_time), valueNoise(domain * 9.0 - u_time)) - 0.5;
  vec2 uv = v_uv + flow * feather * 0.045;
  vec4 fromColor = texture2D(u_from, clamp(uv, 0.0, 1.0));
  vec4 toColor = texture2D(u_to, clamp(v_uv - flow * feather * 0.03, 0.0, 1.0));
  vec4 color = mix(fromColor, toColor, reveal);
  color.rgb -= feather * (1.0 - reveal) * 0.18;
  color.rgb += feather * reveal * vec3(0.06, 0.04, 0.08);
  gl_FragColor = color;
}
`),tl=yt("Polar Light Veil",1120,`
void main() {
  vec2 px = v_uv * u_resolution;
  vec2 delta = px - u_origin;
  vec2 domain = px / u_resolution.y;
  vec2 drift = vec2(u_time * 0.16, u_progress * 1.15);
  float low = valueNoise(domain * 2.15 + drift);
  float mid = valueNoise(domain * 4.4 - drift * 0.7) * 0.5;
  float flow = low * 0.72 + mid;
  float ribbonA = sin(domain.y * 7.4 + flow * 4.6 - u_progress * 8.4 + delta.x * 0.0032);
  float ribbonB = sin(domain.y * 12.0 - domain.x * 2.1 + flow * 2.6 - u_progress * 5.2);
  float band = smoothstep(0.28, 0.9, 0.5 + 0.36 * ribbonA + 0.18 * ribbonB);
  float front = dot(px - u_origin, normalize(vec2(0.55, 0.84))) + u_progress * (u_resolution.x + u_resolution.y) - u_resolution.y * 0.55;
  float settle = smoothstep(0.84, 1.0, u_progress);
  float reveal = smoothstep(-100.0, 88.0, front + (flow - 0.5) * 160.0);
  reveal = mix(reveal, 1.0, settle);
  band *= 1.0 - settle;
  vec2 flowOffset = vec2(ribbonB * 0.45, flow - 0.5) * band * 48.0 / u_resolution;
  vec4 fromColor = texture2D(u_from, clamp(v_uv + flowOffset, 0.0, 1.0));
  vec4 toColor = texture2D(u_to, clamp(v_uv - flowOffset * 0.55, 0.0, 1.0));
  vec4 color = mix(fromColor, toColor, reveal);
  color.rgb += band * (1.0 - abs(reveal - 0.5) * 1.4) * vec3(0.08, 0.22, 0.26);
  color.rgb += pow(band, 8.0) * vec3(0.10, 0.28, 0.34);
  gl_FragColor = color;
}
`),ol=yt("Shattered Glass Burst",1160,`
void main() {
  vec2 px = v_uv * u_resolution;
  vec2 delta = px - u_origin;
  float d = length(delta);
  vec2 dir = d > 0.001 ? delta / d : vec2(0.0);
  vec2 cell = floor(px / 54.0);
  vec2 local = fract(px / 54.0) - 0.5;
  float shard = hash21(cell);
  float shard2 = hash21(cell + 19.7);
  vec2 shardDir = normalize(vec2(shard - 0.5, shard2 - 0.5));
  float radius = u_progress * (u_max_distance + 160.0);
  float active = smoothstep(-40.0, 70.0, radius - d);
  float settle = smoothstep(0.68, 1.0, u_progress);
  float crack = smoothstep(0.018, 0.0, abs(local.x * shardDir.y - local.y * shardDir.x));
  vec2 offset = shardDir * active * (1.0 - settle) * (28.0 + shard * 44.0) / u_resolution;
  float reveal = active;
  float chroma = crack * active * 3.8 / min(u_resolution.x, u_resolution.y);
  vec4 fromColor = sampleChromatic(u_from, v_uv + offset, shardDir, chroma);
  vec4 toColor = sampleChromatic(u_to, v_uv - offset * 0.35, -shardDir, chroma * 0.7);
  vec4 color = mix(fromColor, toColor, reveal);
  color.rgb += crack * active * (1.0 - settle) * vec3(0.32, 0.36, 0.42);
  color.rgb -= active * (1.0 - settle) * 0.06;
  gl_FragColor = color;
}
`),rl=yt("Liquid Chrome Melt",1320,`
void main() {
  vec2 px = v_uv * u_resolution;
  vec2 delta = px - u_origin;
  float d = length(delta);
  vec2 dir = d > 0.001 ? delta / d : vec2(0.0);
  float life = sin(3.14159265 * u_progress);
  vec2 domain = px / u_resolution.y;

  float flow = fbm(domain * 3.2 + vec2(u_time * 0.4, -u_time * 0.3));
  float ridges = fbm(domain * 7.5 - vec2(u_time * 0.6, u_time * 0.2));
  float radius = u_progress * (u_max_distance + 220.0);
  float edge = d - radius + (flow - 0.5) * 220.0 * life;
  float reveal = 1.0 - smoothstep(-90.0, 70.0, edge);
  float band = 1.0 - smoothstep(0.0, 150.0, abs(edge));

  vec2 metalGrad = vec2(
    fbm(domain * 6.0 + vec2(0.04, 0.0)) - flow,
    fbm(domain * 6.0 + vec2(0.0, 0.04)) - flow
  );
  vec2 warp = (dir * band * 70.0 + metalGrad * band * 120.0) / u_resolution;
  float chroma = band * life * 6.5 / min(u_resolution.x, u_resolution.y);

  vec4 fromColor = sampleChromatic(u_from, v_uv + warp, dir, chroma);
  vec4 toColor = sampleChromatic(u_to, v_uv - warp * 0.5, -dir, chroma * 0.6);
  vec4 color = mix(fromColor, toColor, reveal);

  float sheen = pow(max(0.0, 0.5 + 0.5 * sin(ridges * 9.0 + edge * 0.05)), 6.0) * band * life;
  float rim = pow(band, 2.5) * life;
  color.rgb += sheen * vec3(0.55, 0.62, 0.78);
  color.rgb += rim * vec3(0.30, 0.36, 0.50);
  color.rgb = mix(color.rgb, color.rgb * vec3(0.78, 0.86, 1.06), rim * 0.6);
  gl_FragColor = color;
}
`),al=yt("Hyperspace Light Warp",1080,`
void main() {
  vec2 center = u_origin / u_resolution;
  vec2 rel = v_uv - center;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 arel = vec2(rel.x * aspect, rel.y);
  float dist = length(arel);
  float angle = atan(arel.y, arel.x);
  float life = sin(3.14159265 * u_progress);

  float streak = fbm(vec2(angle * 5.0, dist * 3.0 - u_time * 4.0));
  float streak2 = fbm(vec2(angle * 11.0 + 4.0, dist * 6.0 - u_time * 7.0));
  float warpAmount = (0.18 + streak * 0.5 + streak2 * 0.3) * life;
  vec2 pull = normalize(rel + 1e-4) * warpAmount * (0.25 + u_progress * 0.9);

  float reveal = smoothstep(0.0, 1.0, u_progress * 1.45 - dist * 0.85);
  float chroma = warpAmount * 7.0 / min(u_resolution.x, u_resolution.y);
  vec2 radialDir = normalize(rel + 1e-4);

  vec4 fromColor = sampleChromatic(u_from, clamp(v_uv + pull, 0.0, 1.0), radialDir, chroma);
  vec4 toColor = sampleChromatic(u_to, clamp(v_uv - pull * 0.4, 0.0, 1.0), -radialDir, chroma * 0.7);
  vec4 color = mix(fromColor, toColor, reveal);

  float lines = pow(max(0.0, streak2), 3.0) * life * (1.0 - reveal);
  float core = exp(-dist * 4.5) * life;
  color.rgb += lines * vec3(0.40, 0.55, 0.95);
  color.rgb += core * vec3(0.6, 0.7, 1.0);
  gl_FragColor = color;
}
`),nl=yt("Kaleidoscope Bloom",1240,`
void main() {
  vec2 center = u_origin / u_resolution;
  vec2 rel = v_uv - center;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 arel = vec2(rel.x * aspect, rel.y);
  float r = length(arel);
  float a = atan(arel.y, arel.x);
  float life = sin(3.14159265 * u_progress);

  float segments = 8.0;
  float wedge = 6.2831853 / segments;
  float spin = u_time * 0.8 + u_progress * 2.2;
  float folded = mod(a + spin, wedge);
  folded = abs(folded - wedge * 0.5);
  vec2 kuv = center + vec2(cos(folded), sin(folded)) * r / vec2(aspect, 1.0);

  float petals = 0.5 + 0.5 * sin(folded * segments * 1.5 + r * 14.0 - u_time * 3.0);
  float bloom = smoothstep(0.0, 1.0, u_progress * 1.5 - r * 1.1);
  float mirrorMix = (1.0 - bloom) * life;
  vec2 sampleUv = mix(v_uv, clamp(kuv, 0.0, 1.0), mirrorMix);

  float chroma = petals * life * 4.0 / min(u_resolution.x, u_resolution.y);
  vec2 dir = normalize(rel + 1e-4);
  vec4 fromColor = sampleChromatic(u_from, sampleUv, dir, chroma);
  vec4 toColor = sampleChromatic(u_to, sampleUv, dir, chroma * 0.6);
  vec4 color = mix(fromColor, toColor, bloom);

  color.rgb += petals * mirrorMix * vec3(0.22, 0.18, 0.30);
  color.rgb += pow(petals, 5.0) * life * vec3(0.30, 0.26, 0.40);
  gl_FragColor = color;
}
`),sl=yt("Electric Arc Surge",1100,`
void main() {
  vec2 px = v_uv * u_resolution;
  vec2 delta = px - u_origin;
  float d = length(delta);
  vec2 dir = d > 0.001 ? delta / d : vec2(0.0);
  float angle = atan(delta.y, delta.x);
  float life = sin(3.14159265 * u_progress);

  float radius = u_progress * (u_max_distance + 180.0);
  float jag = fbm(vec2(angle * 6.0, d * 0.012 - u_time * 3.0)) - 0.5;
  float edge = d - radius + jag * 150.0 * life;
  float reveal = 1.0 - smoothstep(-60.0, 60.0, edge);
  float band = 1.0 - smoothstep(0.0, 90.0, abs(edge));

  float bolt = pow(max(0.0, 1.0 - abs(jag) * 6.0), 4.0) * band * life;
  float branches = pow(max(0.0, fbm(vec2(angle * 18.0, d * 0.05 - u_time * 6.0))), 5.0) * band * life;
  float flicker = 0.7 + 0.3 * sin(u_time * 40.0 + angle * 10.0);

  float chroma = band * life * 5.5 / min(u_resolution.x, u_resolution.y);
  vec2 jitter = dir * band * 30.0 / u_resolution;
  vec4 fromColor = sampleChromatic(u_from, v_uv + jitter, dir, chroma);
  vec4 toColor = sampleChromatic(u_to, v_uv - jitter * 0.4, -dir, chroma * 0.6);
  vec4 color = mix(fromColor, toColor, reveal);

  color.rgb += bolt * flicker * vec3(0.55, 0.78, 1.05);
  color.rgb += branches * flicker * vec3(0.40, 0.62, 1.0);
  color.rgb += pow(band, 3.0) * life * vec3(0.18, 0.30, 0.55);
  gl_FragColor = color;
}
`),il=yt("Energy Halo Blast",1160,`
void main() {
  vec2 px = v_uv * u_resolution;
  vec2 delta = px - u_origin;
  float d = length(delta);
  vec2 dir = d > 0.001 ? delta / d : vec2(0.0);
  float life = sin(3.14159265 * u_progress);

  float radius = u_progress * (u_max_distance + 200.0);
  float front = d - radius;
  float reveal = 1.0 - smoothstep(-30.0, 50.0, front);

  float rings = sin(front * 0.07 - u_time * 6.0);
  float ringEnergy = exp(-abs(front) * 0.006) * life;
  float halo = pow(max(0.0, rings), 3.0) * ringEnergy;
  float compress = (1.0 - smoothstep(0.0, 120.0, abs(front))) * life;

  vec2 push = dir * (halo * 60.0 - compress * 26.0) / u_resolution;
  float chroma = ringEnergy * 6.0 / min(u_resolution.x, u_resolution.y);
  vec4 fromColor = sampleChromatic(u_from, v_uv + push, dir, chroma);
  vec4 toColor = sampleChromatic(u_to, v_uv - push * 0.4, -dir, chroma * 0.6);
  vec4 color = mix(fromColor, toColor, reveal);

  color.rgb += halo * vec3(0.30, 0.45, 0.70);
  color.rgb += pow(max(0.0, rings), 8.0) * ringEnergy * vec3(0.5, 0.6, 0.9);
  color.rgb -= compress * 0.05;
  gl_FragColor = color;
}
`),cl=yt("Digital Glitch Tear",920,`
void main() {
  float life = sin(3.14159265 * u_progress);

  float band = floor(v_uv.y * 26.0);
  float seed = hash21(vec2(band, floor(u_time * 18.0)));
  float seed2 = hash21(vec2(band + 7.0, floor(u_time * 24.0)));
  float slice = (seed - 0.5) * 0.22 * life;
  float blockShift = step(0.82, seed2) * (seed2 - 0.91) * 0.6 * life;
  vec2 tornUv = vec2(v_uv.x + slice + blockShift, v_uv.y);

  float threshold = hash21(vec2(band, 3.0));
  float reveal = smoothstep(threshold - 0.15, threshold + 0.15, u_progress);

  float ca = (0.006 + seed * 0.02) * life;
  vec4 fromColor;
  fromColor.r = texture2D(u_from, clamp(tornUv + vec2(ca, 0.0), 0.0, 1.0)).r;
  fromColor.g = texture2D(u_from, clamp(tornUv, 0.0, 1.0)).g;
  fromColor.b = texture2D(u_from, clamp(tornUv - vec2(ca, 0.0), 0.0, 1.0)).b;
  fromColor.a = 1.0;

  vec4 toColor;
  toColor.r = texture2D(u_to, clamp(vec2(v_uv.x + blockShift, v_uv.y) + vec2(ca, 0.0), 0.0, 1.0)).r;
  toColor.g = texture2D(u_to, clamp(vec2(v_uv.x + blockShift, v_uv.y), 0.0, 1.0)).g;
  toColor.b = texture2D(u_to, clamp(vec2(v_uv.x + blockShift, v_uv.y) - vec2(ca, 0.0), 0.0, 1.0)).b;
  toColor.a = 1.0;

  vec4 color = mix(fromColor, toColor, reveal);

  float scan = 0.92 + 0.08 * sin(v_uv.y * u_resolution.y * 1.6);
  float sparkle = step(0.97, hash21(v_uv * u_resolution + u_time)) * life;
  color.rgb *= scan;
  color.rgb += sparkle * 0.4;
  color.rgb += step(0.86, seed2) * life * vec3(0.0, 0.18, 0.22);
  gl_FragColor = color;
}
`),ll=yt("Spiral Vortex Pull",1260,`
void main() {
  vec2 center = u_origin / u_resolution;
  vec2 rel = v_uv - center;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 arel = vec2(rel.x * aspect, rel.y);
  float r = length(arel);
  float a = atan(arel.y, arel.x);
  float life = sin(3.14159265 * u_progress);

  float twist = (2.6 / (r + 0.18)) * life;
  float swirlA = a + twist;
  vec2 swirled = center + vec2(cos(swirlA), sin(swirlA)) * r / vec2(aspect, 1.0);

  float reveal = smoothstep(0.0, 1.0, u_progress * 1.5 - r * 1.0);
  float spokes = 0.5 + 0.5 * sin(swirlA * 6.0 - u_time * 4.0);
  float chroma = life * (1.0 - r) * 5.0 / min(u_resolution.x, u_resolution.y);
  vec2 tangent = vec2(-arel.y, arel.x) / (r + 0.001);

  vec4 fromColor = sampleChromatic(u_from, clamp(swirled, 0.0, 1.0), tangent, chroma);
  vec4 toColor = sampleChromatic(u_to, clamp(mix(swirled, v_uv, reveal), 0.0, 1.0), tangent, chroma * 0.5);
  vec4 color = mix(fromColor, toColor, reveal);

  color.rgb += spokes * life * (1.0 - reveal) * vec3(0.14, 0.16, 0.26);
  color.rgb += exp(-r * 5.0) * life * vec3(0.3, 0.34, 0.5);
  gl_FragColor = color;
}
`),Fo=[el,Nc,Fc,Wc,Yc,ol,Zc,Jc,Dc,Qc,tl,rl,al,nl,sl,il,cl,ll],Rt=32,dl=8;function La(e,o,t,n,a){const i=e.getContext("2d");i.setTransform(t,0,0,t,0,0),i.fillStyle=o,i.fillRect(0,0,n,a)}function ul(e,o){const t=e.getContext("2d"),n=window.devicePixelRatio||1,a=window.innerWidth,i=window.innerHeight,l=Math.max(1,Math.ceil(a/Rt)),v=Math.max(1,Math.ceil(i/Rt)),c=l*Rt,d=v*Rt,m=Math.hypot(c,d),b=Math.max(1,Math.round(c*n)),w=Math.max(1,Math.round(d*n));e.width=b,e.height=w,e.style.width=`${c}px`,e.style.height=`${d}px`,t.setTransform(n,0,0,n,0,0);const k=Array.from({length:v*l},(h,g)=>{const x=g%l*Rt,S=Math.floor(g/l)*Rt;return{x,y:S,centerX:x+Rt/2,centerY:S+Rt/2}}),f=new Uint8Array(k.length),p=document.createElement("canvas"),T=document.createElement("canvas"),u=document.createElement("canvas"),C=document.createElement("canvas"),D=document.createElement("canvas");for(const h of[p,T,u,C,D])h.width=b,h.height=w;La(p,o.fromColor,n,c,d),La(T,o.toColor,n,c,d);const E=D.getContext("2d");E.setTransform(n,0,0,n,0,0),E.clearRect(0,0,c,d),E.fillStyle="#ffffff",E.beginPath();for(const h of k)E.roundRect(h.x,h.y,Rt,Rt,dl);E.fill();for(const[h,g]of[[p,u],[T,C]]){const x=g.getContext("2d");x.setTransform(1,0,0,1,0,0),x.globalCompositeOperation="source-over",x.drawImage(h,0,0),x.globalCompositeOperation="destination-in",x.drawImage(D,0,0),x.globalCompositeOperation="source-over"}const _={ctx:t,from:p,to:T,roundedFrom:u,roundedTo:C,cells:k,cellSize:Rt,dpr:n,width:c,height:d,maxDistance:m,speed:o.speed,x:Math.min(Math.max(o.originX,0),c),y:Math.min(Math.max(o.originY,0),d),start:performance.now(),firstFrame:!0,done:f};let A=!1;return new Promise(h=>{let g=0;const x=S=>{const j=o.transition.draw(_,S);if(_.firstFrame=!1,!A&&S-_.start>=120&&(A=!0,o.onCover?.()),j){cancelAnimationFrame(g),A||o.onCover?.(),h();return}g=requestAnimationFrame(x)};g=requestAnimationFrame(x)})}const Rn=s.createContext(null),fl="Shockwave Grid",ml="rgba(0, 0, 0, 0)",hl="#000000";function pl(e){return Fo.find(o=>o.name===e)??Fo[0]}function gl({children:e,effect:o=fl,fromColor:t=ml,toColor:n=hl}){const a=s.useRef(null),i=s.useRef(!1),l=s.useMemo(()=>({effect:o,fromColor:t,toColor:n}),[o,t,n]),v=s.useRef(l);v.current=l;const c=s.useCallback(()=>{if(a.current)return a.current;const b=document.createElement("canvas");return b.setAttribute("aria-hidden","true"),Object.assign(b.style,{position:"fixed",top:"0",left:"0",pointerEvents:"none",zIndex:"2147483647",display:"none"}),document.body.appendChild(b),a.current=b,b},[]),d=s.useCallback(async b=>{if(i.current){b.onCover?.();return}i.current=!0;const w=v.current,k=c(),f=window.matchMedia("(prefers-reduced-motion: reduce)").matches;k.style.display="block";try{await ul(k,{transition:pl(b.effect??w.effect),fromColor:b.fromColor??w.fromColor,toColor:b.toColor??w.toColor,originX:b.originX??window.innerWidth/2,originY:b.originY??window.innerHeight/2,speed:f?.002:1,onCover:b.onCover})}finally{k.style.display="none",i.current=!1}},[c]);s.useEffect(()=>()=>{a.current?.remove(),a.current=null},[]);const m=s.useMemo(()=>({config:l,sweep:d}),[l,d]);return r.jsx(Rn.Provider,{value:m,children:e})}function _n(){const e=s.useContext(Rn);if(!e)throw new Error("useGridTransition must be used within a <GridTransitionProvider>.");return e}const vl="gridtransition:navigate";function An(e){window.history.pushState({},"",e),window.dispatchEvent(new Event(vl))}function xl(e){return e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||e.button!==0}function Tn(e,o){if(!e||o==="_blank")return!1;try{return new URL(e,window.location.href).origin===window.location.origin}catch{return!1}}s.forwardRef(function({href:e,sweep:o,onClick:t,target:n,...a},i){const{sweep:l}=_n(),v=s.useCallback(c=>{t?.(c),!(c.defaultPrevented||xl(c)||!Tn(e,n))&&(c.preventDefault(),l({...o,originX:o?.originX??c.clientX,originY:o?.originY??c.clientY,onCover:()=>An(e)}))},[e,t,l,o,n]);return r.jsx("a",{ref:i,href:e,target:n,onClick:v,...a})});function wl(){const{sweep:e}=_n();return s.useEffect(()=>{const o=t=>{if(t.defaultPrevented||t.metaKey||t.altKey||t.ctrlKey||t.shiftKey||t.button!==0)return;const n=t.target?.closest("a");if(!n||n.hasAttribute("data-grid-skip")||n.hasAttribute("download"))return;const a=n.getAttribute("href")??"",i=n.getAttribute("target")??void 0;Tn(a,i)&&(t.preventDefault(),e({originX:t.clientX,originY:t.clientY,onCover:()=>An(a)}))};return document.addEventListener("click",o),()=>document.removeEventListener("click",o)},[e]),null}Fo.map(e=>e.name);const ja="https://x.com/yixiang6688",Ia="Inspired by Radiohead and Gorillaz—sixteen imagined pressings in polycarbonate and light, preserving the quiet ritual of holding a compact disc.",yl=760;function Zo(e,o,t){const n=M.clamp((t-e)/(o-e),0,1);return n*n*(3-2*n)}function bl(e){const o=1-e;return 1-o*o}function Fa({loaderStyle:e,theme:o,footerProgressRef:t,wakeFooterRef:n,onClose:a,onOpenIndex:i,onOpenDesignSystem:l,onOpenDisclaimer:v,onReplayIntro:c}){const d=s.useId().replace(/:/g,""),m=s.useRef(null),b=s.useRef(null),w=s.useRef(null),k=s.useRef(null),f=s.useRef(null),p=s.useRef(null),T=s.useRef(null),u=s.useRef(null),C=s.useRef([]);s.useEffect(()=>{const E=u.current;if(!E)return;const _=()=>{E.style.fontSize="100px";const g=C.current[0],x=C.current[C.current.length-1];if(!g||!x)return;const S=x.offsetLeft+x.offsetWidth-g.offsetLeft;if(S>10){const F=E.clientWidth/S*100*.96;E.style.fontSize=`${F.toFixed(2)}px`}};_();let A=!0;document.fonts?.ready.then(()=>{A&&_()});const h=new ResizeObserver(_);return h.observe(document.documentElement),()=>{A=!1,h.disconnect()}},[]),s.useEffect(()=>{const E=[-.95,-.44,.02,.54,1],_=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let A=-1;const h=G=>{if(!(t&&A===G)){if(A=G,T.current&&(T.current.style.transform=`translate3d(0, ${(-G*48).toFixed(2)}px, 0)`),u.current&&(u.current.style.height=`${(.37+G*.23).toFixed(4)}em`,!t&&T.current)){const Y=parseFloat(u.current.style.fontSize);T.current.style.marginTop=`${-G*.23*Y}px`}for(let Y=0;Y<E.length;Y++){const H=C.current[Y];if(!H)continue;const B=E[Y],z=-G*B*.035,V=G*(.26*(1-B*B)+.04),ie=-G*B*11.5,ce=1+G*(.16*(B*B)-.12);H.style.transform=`translate3d(${z.toFixed(4)}em, ${V.toFixed(4)}em, 0) rotate(${ie.toFixed(2)}deg) scale(${ce.toFixed(4)})`}}};if(!t){const G=p.current,Y=G?.closest(".ad-d2-scroll"),H=G?.nextElementSibling;if(!G||!Y||!H||_)return;let B=0;const z=()=>{if(!B)return;const ce=Y.scrollHeight-Y.clientHeight-Y.scrollTop,q=M.clamp(1-ce/B,0,1);h(q*q*(3-2*q))},V=()=>{B=H.offsetHeight,G.style.top=`${Y.clientHeight-G.offsetHeight}px`,z()},ie=new ResizeObserver(V);for(const ce of[Y,G,H])ie.observe(ce);return Y.addEventListener("scroll",z,{passive:!0}),V(),()=>{Y.removeEventListener("scroll",z),ie.disconnect()}}const x=window.matchMedia("(pointer: coarse)").matches?5:10;let S=M.clamp(t.current,0,2.85),j=performance.now(),F=_?"done":"idle",U=0,K=0;const P=()=>{w.current&&w.current.setAttribute("stdDeviation","0"),k.current&&k.current.setAttribute("values","1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"),b.current&&(b.current.style.filter="")},L=G=>{K=0;const Y=Math.min((G-j)/1e3,.05);j=G;const H=M.clamp(t.current,0,2.85);S=_?H:M.damp(S,H,6.2,Y),Math.abs(S-H)<4e-4&&(S=H);const B=M.clamp(S,0,1),z=M.clamp(S-1,0,1),V=M.clamp((S-2)/.85,0,1),ie=V*V*(3-2*V);if(!_&&(B<.08&&F!=="idle"?(F="idle",P()):B>=.16&&F==="idle"&&(F="playing",U=G,w.current&&w.current.setAttribute("stdDeviation",String(x)),k.current&&k.current.setAttribute("values","1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"),b.current&&(b.current.style.filter=`url(#af-goo-${d})`)),F==="playing")){const Ne=Math.min(1,(G-U)/yl);if(Ne>=1)F="done",P();else{const we=bl(Ne),ne=x*(1-we),te=20+-19*we,Qe=-8+8*we;w.current&&w.current.setAttribute("stdDeviation",ne.toFixed(3)),k.current&&k.current.setAttribute("values",`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${te.toFixed(3)} ${Qe.toFixed(3)}`)}}const ce=(1-Zo(0,.88,B))*18,q=-z*74,_e=Zo(.14,.68,B)*(1-Zo(.22,.68,z)),ze=`translate3d(0, ${(ce+q).toFixed(3)}dvh, 0)`;if(m.current&&(m.current.style.opacity=_e.toFixed(4),m.current.style.transform=ze),f.current&&(f.current.style.opacity=_e.toFixed(4),f.current.style.transform=ze),p.current){const Ne=(1-z)*70,we=Zo(.18,.64,z);p.current.style.opacity=we.toFixed(4),p.current.style.transform=`translate3d(0, ${Ne.toFixed(3)}dvh, 0)`,p.current.style.pointerEvents=z>.45?"auto":"none"}h(ie),(S!==H||F==="playing")&&(K=requestAnimationFrame(L))},N=()=>{K||(j=performance.now(),K=requestAnimationFrame(L))};return n&&(n.current=N),window.addEventListener("resize",N),N(),()=>{n&&(n.current=null),window.removeEventListener("resize",N),cancelAnimationFrame(K),P()}},[t,n,d]);const D=r.jsx("footer",{ref:p,className:t?"af-footer-section":"af-footer-section af-detail-footer",role:"contentinfo","aria-label":"Site footer",style:t?{opacity:0,transform:"translate3d(0, 70dvh, 0)"}:void 0,children:r.jsxs("div",{className:"af-f1-layout",children:[r.jsxs("div",{ref:T,className:"af-f1-upper",children:[r.jsxs("div",{className:"af-f1-band",children:[r.jsxs("div",{className:"af-f1-right-cols",children:[r.jsxs("div",{className:"af-col",children:[r.jsx("span",{className:"af-col-label",children:"About"}),r.jsx("p",{className:"af-copy",children:"Designed by Yi Xiang. An AI-reimagined archive of sixteen fictional albums (1993–2026), paying tribute to the tactile ritual of the physical CD."})]}),r.jsxs("nav",{className:"af-col","aria-label":"Footer navigation",children:[r.jsx("span",{className:"af-col-label",children:"Explore"}),r.jsx("button",{type:"button",className:"af-link",onClick:a,children:"Back to Stack"}),r.jsx("button",{type:"button",className:"af-link",onClick:i,children:"All Pressings (16)"}),r.jsx("button",{type:"button",className:"af-link",onClick:l,children:"Design System"}),r.jsx("button",{type:"button",className:"af-link",onClick:()=>c(e),children:"Replay Intro"})]}),r.jsxs("div",{className:"af-col",children:[r.jsx("span",{className:"af-col-label",children:"Connect"}),r.jsx("a",{className:"af-link",href:ja,target:"_blank",rel:"noopener noreferrer",children:"Twitter ↗"}),r.jsx("a",{className:"af-link",href:"https://www.xiangyidesign.com",target:"_blank",rel:"noopener noreferrer",children:"Portfolio ↗"}),r.jsx("a",{className:"af-link",href:"mailto:yix2614@gmail.com",children:"yix2614@gmail.com ↗"})]}),r.jsxs("div",{className:"af-col",children:[r.jsx("span",{className:"af-col-label",children:"Rights"}),r.jsx("p",{className:"af-copy muted",children:"Unofficial, non-commercial WebGL & AI tribute inspired by Radiohead and Gorillaz. Original works belong to their owners."}),r.jsx("button",{type:"button",className:"af-link",onClick:v,children:"Read Disclaimer"})]})]}),r.jsx("div",{className:"af-cd-slot",id:t?"af-cd-slot":void 0,"aria-hidden":t?!0:void 0,children:!t&&r.jsx("img",{src:"/"+(o==="light"?"artwork/summit-echo-case-light.webp":"artwork/summit-echo-case.webp"),width:364,height:322,loading:"lazy",decoding:"async",alt:"Silver disc in The Mountain Echo jewel case"})})]}),r.jsxs("div",{className:"af-meta-strip",children:[r.jsx("span",{className:"af-mono-muted",children:"© 2026 Yi Xiang · DISC™ Archive"}),r.jsx("span",{className:"af-mono-muted",children:"Scroll up to return"})]})]}),r.jsx("div",{ref:u,className:"af-giant-brand","aria-hidden":"true",children:["D","I","S","C","™"].map((E,_)=>r.jsx("span",{ref:A=>{C.current[_]=A},className:"af-brand-char",children:E},_))})]})});return t?r.jsxs(r.Fragment,{children:[r.jsx("svg",{style:{position:"absolute",width:0,height:0,pointerEvents:"none"},width:"0",height:"0","aria-hidden":"true",focusable:"false",children:r.jsx("defs",{children:r.jsxs("filter",{id:`af-goo-${d}`,x:"-12%",y:"-20%",width:"124%",height:"140%",colorInterpolationFilters:"sRGB",children:[r.jsx("feGaussianBlur",{ref:w,in:"SourceGraphic",stdDeviation:"0",result:"blur"}),r.jsx("feColorMatrix",{ref:k,in:"blur",mode:"matrix",values:"1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"})]})})}),r.jsx("section",{ref:m,className:"af-tribute-section","aria-label":"Archive Statement",style:{opacity:0,transform:"translate3d(0, 16dvh, 0)"},children:r.jsxs("div",{className:"af-tribute-copy",children:[r.jsx("h2",{ref:b,className:"af-tribute-headline",children:Ia}),r.jsx("div",{className:"af-tribute-foot af-tribute-foot-spacer","aria-hidden":"true",children:r.jsx("span",{className:"af-author-btn",children:"About author"})})]})}),r.jsx("div",{ref:f,className:"af-tribute-front",style:{opacity:0,transform:"translate3d(0, 16dvh, 0)"},children:r.jsxs("div",{className:"af-tribute-copy",children:[r.jsx("div",{className:"af-tribute-headline af-tribute-ghost","aria-hidden":"true",children:Ia}),r.jsx("div",{className:"af-tribute-foot",children:r.jsx("a",{className:"af-author-btn",href:ja,target:"_blank",rel:"noopener noreferrer",children:"About author"})})]})}),D]}):r.jsxs("div",{className:"af-detail-pull",children:[D,r.jsx("div",{className:"af-detail-runway","aria-hidden":"true"})]})}const Dn={id:"ok-computer",demoAudioUrl:"/audio/across-the-stars.mp3",tracks:[{no:"01",title:"Airbag Relay",duration:"04:44",note:"Cold-start distorted cello swell"},{no:"02",title:"Paranoid Switchboard",duration:"06:23",note:"Four-movement electromechanical suite"},{no:"03",title:"Subterranean Modem",duration:"04:27",note:"Slow Rhodes drift over rain tape"},{no:"04",title:"Exit Protocol (Lobby)",duration:"04:24",note:"Whispered acoustic & choir crescendo"},{no:"05",title:"Let Down Frame",duration:"04:59",note:"Polyrhythmic arpeggio interlocking"},{no:"06",title:"Karma Tracer",duration:"04:21",note:"Detuned piano & oscillation tail"},{no:"07",title:"Fitter Synthetic",duration:"01:57",note:"Monologue synthesized through dial filter"},{no:"08",title:"Electioneering Wire",duration:"03:50",note:"High-gain telegraph pulse"},{no:"09",title:"Climbing the Server Shaft",duration:"04:45",note:"Bow-scraped upright bass drone"},{no:"10",title:"No Surprises Loop",duration:"03:48",note:"Music-box glockenspiel lullaby"},{no:"11",title:"Lucky Carrier Wave",duration:"04:19",note:"Three-note harmonic beacon"},{no:"12",title:"Vacant Exchange (Coda)",duration:"05:30",note:"Empty carrier tone fading into hiss"}]},B0={audioUrl:Dn.demoAudioUrl,durationSec:165,waveform:[42,50,53,49,48,43,43,42,47,57,61,71,69,69,62,59,61,57,63,71,71,82,75,74,68,68,65,72,79,74,73,72,68,63,64,67,71,78,75,78,71,67,68,65,71,73,67,69,71,62,59,61,61,61,69,68,70,72,68,61,63,61,60,60,68,65,70,67,68,67,67,71,82,79,59,30,56,70,76,68,65,63,66,69,74,76,73,68,72,68,70,70,78,69,79,74,62,69,64,70,72,90,93,88,87,88,83,89,96,88,72,74,67,73,69,69,74,66,39,26,6,2,1,1,0,0,0,0]},kl=.96,Wr=.916,Ao=.28,En="/models/cd-disc.glb",za=[3.2,-1.35,-3.7];function Nt(e){return`/artwork/${e}.webp`}function Pn(e){return e.endsWith("-disc")?Nt(e):e==="kid-b-cover"?"/artwork/kid-b-disc.webp":e==="ok-transmitter-cover"?"/artwork/ok-transmitter-disc.webp":void 0}function Sl(){const e=document.createElement("canvas");e.width=e.height=1024;const o=e.getContext("2d");o.fillStyle="#000",o.fillRect(0,0,1024,1024),o.lineCap="round";let t=739;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);for(let a=0;a<85;a++){const i=n()*Math.PI*2,l=165+320*Math.sqrt(n()),v=(.04+.16*n()**2)*(n()<.5?1:-1);o.strokeStyle=`rgba(255,255,255,${.035+.14*n()**1.6})`,o.lineWidth=.35+n()*.55,o.beginPath(),o.arc(512,512,l,i,i+v,v<0),o.stroke()}for(let a=0;a<24;a++){const i=n()*Math.PI*2,l=180+300*Math.sqrt(n()),v=512+Math.cos(i)*l,c=512+Math.sin(i)*l,d=i+Math.PI/2+(n()-.5)*.9,m=10+48*n()**2,b=Math.cos(d)*m,w=Math.sin(d)*m;o.strokeStyle=`rgba(255,255,255,${.04+.16*n()**1.5})`,o.lineWidth=.38+n()*.48,o.beginPath(),o.moveTo(v,c),o.quadraticCurveTo(v+b*.5-w*.08,c+w*.5+b*.08,v+b,c+w),o.stroke()}return new zo(e)}function Or(e,o,t,n){e.customProgramCacheKey=()=>`disc-surface-v3-${t}`,e.onBeforeCompile=a=>{a.uniforms.discWear={value:o},n&&(a.uniforms.discRimDetail={value:n}),a.vertexShader=`
      varying vec2 discPlane;
      varying vec3 trackTangent;
      ${a.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        discPlane = position.xz;
        trackTangent = normalMatrix * vec3(-position.z, 0., position.x);
      `)}
    `;const i=t==="label"?`
      #include <roughnessmap_fragment>
      float labelScrape = texture2D(discWear, .5 + discPlane / 1.832).r;
      float inkLuma = dot(diffuseColor.rgb, vec3(.2126, .7152, .0722));
      // Silkscreen white base is slightly more satin; dark printed inks are subtly glossier.
      roughnessFactor = clamp(roughnessFactor + (inkLuma - .5) * .09 + labelScrape * .22, .18, .92);
    `:t==="data"?`
      #include <roughnessmap_fragment>
      float dataScrape = texture2D(discWear, .5 + discPlane.yx / 1.832).r;
      roughnessFactor = clamp(roughnessFactor + dataScrape * .18, .08, .55);
    `:`
      #include <roughnessmap_fragment>
    `,l=t==="label"?`
      vec2 discUV = .5 + discPlane / 1.832;
      float scrape = texture2D(discWear, discUV).r;
      vec2 rimData = texture2D(discRimDetail, discUV).rg;
      float labelRadius = length(discPlane);
      // Soft contact AO where the label sits inside the outer tray collar and around the center hub.
      float outerSeatAO = smoothstep(.919, .876, labelRadius);
      float innerHubAO = smoothstep(.248, .295, labelRadius);
      outgoingLight *= mix(.80, 1., outerSeatAO * innerHubAO);
      // Subtle silkscreen offset micro-grain + authentic curved rim legal micro-typography.
      float inkGrain = fract(sin(dot(floor(discPlane * 420.), vec2(127.1, 311.7))) * 43758.5453) - .5;
      outgoingLight *= (1. + inkGrain * .026);
      float labelLuma = dot(outgoingLight, vec3(.2126, .7152, .0722));
      vec3 rimInkColor = mix(vec3(.78, .77, .74), vec3(.10, .10, .11), smoothstep(.24, .52, labelLuma));
      outgoingLight = mix(outgoingLight, rimInkColor, rimData.r * .62);
      // Hairline exposed metallic silver registration rim at silkscreen edges.
      outgoingLight = mix(outgoingLight, vec3(.74, .77, .82), rimData.g * .45);
      // Barely perceptible vintage ink sheen wear.
      vec3 abrasion = mix(vec3(.55, .54, .52), vec3(.24, .22, .20), clamp(labelLuma, 0., 1.));
      outgoingLight = mix(outgoingLight, abrasion, scrape * .07);
    `:t==="hub"?`
      float hubR = length(discPlane);
      vec3 hubEye = normalize(vViewPosition);
      float fresnel = pow(max(0., 1. - abs(dot(normal, hubEye))), 3.0);
      // Razor-sharp glass-clear polycarbonate stacking ring, inner bore bevel, and outer edge light-piping.
      float dStack = (hubR - .234) / .0038;
      float dInnerStep = (hubR - .276) / .0035;
      float dBore = (hubR - .122) / .0045;
      float dRim = (hubR - .913) / .0055;
      float stackingRing = exp(-(dStack * dStack));
      float innerStep = exp(-(dInnerStep * dInnerStep));
      float boreEdge = exp(-(dBore * dBore));
      float outerRim = exp(-(dRim * dRim));
      vec3 polyTint = vec3(.94, .97, 1.);
      outgoingLight += polyTint * (.18 * fresnel + .28 * stackingRing + .18 * innerStep + .32 * boreEdge + .34 * outerRim);
    `:`
      vec3 eye = normalize(vViewPosition);
      float radial = length(discPlane);
      float theta = atan(discPlane.y, discPlane.x);
      vec3 tangent = normalize(trackTangent);
      vec3 acrossTrack = normalize(cross(normal, tangent));
      float scrape = texture2D(discWear, .5 + discPlane.yx / 1.832).r;
      vec3 silver = vec3(.93, .96, 1.);
      ${t==="data"?`
        float track = 1500. * radial + 0.1 * sin(theta);
        float lines = cos(track) * (1. - smoothstep(.8, 3.14, fwidth(track)));
        vec3 diffraction = vec3(0.);
        float specAniso = 0.;
        float broadSheen = 0.;

        // Integrate 3 studio strip lamps for rich multi-lobe CD bow-tie iridescence.
        vec3 lampPositions[3];
        lampPositions[0] = vec3(${za.join(", ")});
        lampPositions[1] = vec3(-2.9, 2.2, -3.4);
        lampPositions[2] = vec3(0.3, 3.6, -2.1);

        vec3 lampAxes[3];
        lampAxes[0] = vec3(0., .92, 0.);
        lampAxes[1] = vec3(.22, .88, 0.);
        lampAxes[2] = vec3(.92, 0., 0.);

        float lampWeights[3];
        lampWeights[0] = 1.00;
        lampWeights[1] = 0.78;
        lampWeights[2] = 0.56;

        for (int lampIndex = 0; lampIndex < 3; ++lampIndex) {
          vec3 lightPosition = (viewMatrix * vec4(lampPositions[lampIndex], 1.)).xyz;
          vec3 axisDir = mat3(viewMatrix) * lampAxes[lampIndex];
          float w = lampWeights[lampIndex];
          for (int sampleIndex = -1; sampleIndex <= 1; ++sampleIndex) {
            vec3 stripOffset = axisDir * (float(sampleIndex) * .88);
            vec3 lamp = normalize(lightPosition + stripOffset + vViewPosition);
            vec3 halfVec = normalize(lamp + eye);
            float ndotl = max(0., dot(normal, lamp));
            vec3 directions = lamp + eye;
            float alongTrack = dot(directions, tangent);
            float trackRatio = alongTrack / (.115 + .04 * scrape);
            float trackGate = exp(-(trackRatio * trackRatio));
            // 1600nm CD track pitch grating equation across 1st, 2nd & subtle 3rd diffraction orders.
            float pathDifferenceNm = 1600. * abs(dot(directions, acrossTrack));
            vec3 orders = visibleSpectrum(pathDifferenceNm)
              + .62 * visibleSpectrum(pathDifferenceNm * .5)
              + .24 * visibleSpectrum(pathDifferenceNm * .3333);
            float sampleWeight = sampleIndex == 0 ? .44 : .28;
            diffraction += orders * trackGate * ndotl * sampleWeight * w;

            float groove = abs(dot(tangent, halfVec));
            float gCore = groove * 19.;
            float core = exp(-(gCore * gCore));
            float shine = pow(max(0., dot(normal, halfVec)), 9.);
            specAniso += ndotl * core * sampleWeight * w;
            broadSheen += ndotl * shine * sampleWeight * w;
          }
        }
        // Subtle radial bevel transitions at inner lead-in and outer lead-out.
        float zoneEdge = smoothstep(.372, .392, radial) * smoothstep(.902, .878, radial);
        // Sculpted high-contrast metallic sweep with crisp studio specular flash lobe.
        float metallicSweep = .56 + .58 * smoothstep(-.85, .85, discPlane.x * .68 - discPlane.y * .73);
        float liquidSilver = (.016 + .095 * broadSheen + .26 * specAniso) * metallicSweep * (1. + .12 * lines);
        float scratchSparkle = .14 * scrape * (.3 + specAniso * 1.4);
        // High-contrast vivid rainbow diffraction fans + crisp bright specular flare.
        float diffLuma = dot(diffraction, vec3(.2126, .7152, .0722));
        vec3 vividDiffraction = mix(vec3(diffLuma), diffraction, 1.38);
        outgoingLight += silver * (liquidSilver + scratchSparkle) * mix(.80, 1., zoneEdge)
          + vividDiffraction * (2.65 * (1. + .08 * lines));
      `:`
        // Glossy black-chrome inner clamping mirror band & outer lead-out rim.
        vec3 lightPosition = (viewMatrix * vec4(${za.join(", ")}, 1.)).xyz;
        vec3 toLight = normalize(lightPosition + vViewPosition);
        vec3 halfVector = normalize(eye + toLight);
        float groove = abs(dot(tangent, halfVector));
        float shine = pow(max(0., dot(normal, halfVector)), 18.);
        float lit = smoothstep(.1, .82, dot(normal, toLight));
        float core = exp(-((groove * 28.) * (groove * 28.)));
        float bandLines = cos(radial * 345.) * (1. - smoothstep(.8, 3.14, fwidth(radial * 345.)));

        // High-contrast etched IFPI / matrix barcode ticks on the glossy dark mirror band.
        float matrixZone = smoothstep(.295, .300, radial) * (1. - smoothstep(.338, .343, radial));
        float barAngle = floor((theta + 3.14159265) * 48.);
        float barHash = fract(sin(barAngle * 127.1 + 31.7) * 43758.5453);
        float barcode = matrixZone * step(.44, barHash) * smoothstep(.301, .306, radial) * (1. - smoothstep(.331, .336, radial));
        float dSeam = (radial - .354) / .0020;
        float ringSeam = exp(-(dSeam * dSeam));

        outgoingLight += silver * (
          .018 + lit * (.04 + .12 * shine + .16 * core + .012 * bandLines)
          + (.28 * barcode + .14 * ringSeam) * (.55 + lit)
        );
      `}
    `;a.fragmentShader=`
      uniform sampler2D discWear;
      ${t==="label"?"uniform sampler2D discRimDetail;":""}
      varying vec2 discPlane;
      varying vec3 trackTangent;
      ${t==="data"?`
        float sq(float x) { return x * x; }
        vec3 visibleSpectrum(float nm) {
          vec3 rgb = vec3(
            exp(-sq((nm - 612.) / 52.)) + .38 * exp(-sq((nm - 424.) / 24.)),
            exp(-sq((nm - 540.) / 44.)),
            exp(-sq((nm - 452.) / 38.))
          );
          return rgb * smoothstep(380., 418., nm) * (1. - smoothstep(668., 735., nm));
        }
      `:""}
      ${a.fragmentShader.replace("#include <roughnessmap_fragment>",i).replace("#include <opaque_fragment>",l+"#include <opaque_fragment>")}
    `}}let Gr=null;function Nn(){return Gr||(Gr=Sl()),Gr}let $r=null;function Ln(){if($r)return $r;const e=1024,o=document.createElement("canvas");o.width=o.height=e;const t=o.getContext("2d");t.clearRect(0,0,e,e);const n=e/2,a=e/2,i="ALL RIGHTS OF THE PRODUCER AND OF THE OWNER OF THE RECORDED WORK RESERVED · UNAUTHORISED COPYING, HIRING, LENDING, PUBLIC PERFORMANCE AND BROADCASTING PROHIBITED · MADE IN THE EU · LC 0299 · COMPACT DISC DIGITAL AUDIO · ";t.save(),t.font='600 9.5px "Helvetica Neue", Arial, sans-serif',t.fillStyle="rgba(255, 0, 0, 0.85)",t.textAlign="center",t.textBaseline="middle";const l=478,v=i+i,c=v.length,d=Math.PI*2/c;for(let b=0;b<c;b++){const w=b*d-Math.PI/2;t.save(),t.translate(n+Math.cos(w)*l,a+Math.sin(w)*l),t.rotate(w+Math.PI/2),t.fillText(v[b],0,0),t.restore()}t.restore(),t.strokeStyle="rgba(0, 255, 0, 0.72)",t.lineWidth=4.5,t.beginPath(),t.arc(n,a,504,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(0, 255, 0, 0.55)",t.lineWidth=2.6,t.beginPath(),t.arc(n,a,159,0,Math.PI*2),t.stroke();const m=new zo(o);return m.anisotropy=16,$r=m,m}function jn(e){const{scene:o}=Zt(En),t=Io(Pn(e)??Nt(e)),n=t.image,a=n instanceof HTMLImageElement?n.naturalWidth/n.naturalHeight:1,{model:i,geometries:l,label:v,discMaterials:c}=s.useMemo(()=>{const d=o.clone(!0);d.rotation.x=Math.PI/2;const m=Nn(),b=Ln(),w=new fe({roughness:.34,metalness:.02,clearcoat:.32,clearcoatRoughness:.22,envMapIntensity:.85});Or(w,m,"label",b);const k=[],f=[];return d.traverse(p=>{if(!(p instanceof At)||Array.isArray(p.material))return;const T=p.geometry.clone();f.push(T);const u=T.getAttribute("position");for(let C=0;C<u.count;C++){const D=u.getX(C),E=u.getZ(C),_=Math.hypot(D,E);if(_<=Ao)continue;const A=Ao+(_-Ao)*(Wr-Ao)/(kl-Ao);u.setX(C,D*A/_),u.setZ(C,E*A/_)}if(T.computeBoundingSphere(),p.geometry=T,p.material.name==="Unprinted charcoal label"){const C=new Float32Array(u.count*2);for(let D=0;D<u.count;D++)C[D*2]=.5+u.getX(D)/(2*Wr*Math.max(a,1)),C[D*2+1]=.5-u.getZ(D)/(2*Wr*Math.max(1/a,1));T.setAttribute("uv",new dn(C,2)),p.material=w}else if(p.material instanceof fe&&p.material.name==="Clear polycarbonate hub"){const C=new fe({color:"#06070a",transparent:!0,opacity:.16,depthWrite:!1,roughness:.015,metalness:.02,ior:1.58,clearcoat:1,clearcoatRoughness:.012,envMapIntensity:3});Or(C,m,"hub"),k.push(C),p.material=C}else if(p.material instanceof ra){const C=p.material.name==="Silver diffraction data"?"data":p.material.name==="Mirror band"?"mirror":null;if(!C)return;const D=C==="data"?new fe({color:"#9aa5b6",metalness:.98,roughness:.11,clearcoat:.92,clearcoatRoughness:.025,iridescence:.45,iridescenceIOR:1.35,iridescenceThicknessRange:[170,360],envMapIntensity:1.15}):new fe({color:"#22262e",metalness:.96,roughness:.045,clearcoat:1,clearcoatRoughness:.018,envMapIntensity:1.85});Or(D,m,C),k.push(D),p.material=D}}),{model:d,geometries:f,label:w,discMaterials:k}},[o,a]);return s.useEffect(()=>()=>{Io.clear(Pn(e)??Nt(e));t.dispose()},[e,t]),s.useLayoutEffect(()=>{(t.colorSpace!==vo||t.anisotropy!==16)&&(t.colorSpace=vo,t.anisotropy=16,t.needsUpdate=!0),v.map||(v.needsUpdate=!0),v.map=t},[t,v]),s.useEffect(()=>()=>{l.forEach(d=>d.dispose()),v.dispose(),c.forEach(d=>d.dispose())},[l,v,c]),i}Zt.preload(En);const In="/textures/spine-paper-normal.jpg",Fn="/textures/spine-paper-roughness.jpg",zn="/textures/spine-paper-wear.png",Cl={},sr=()=>undefined,Oa=[[-.944,.066],[-1.112,.066],[-1.112,-.058],[-.944,-.058]],Ga=.168+.124+.168,Wt=[0,.168/Ga,.292/Ga,1];function Un(e){return Array.from(e).reduce((o,t)=>o*31+t.charCodeAt(0)>>>0,4271)}function Bn(e){let o=e>>>0;return()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296)}let Jo=null,$a=null;function Wn(e){const o=e.image;if(!(o instanceof HTMLImageElement)||o.naturalWidth===0)return null;if(Jo&&$a===o)return Jo;const t=o.naturalWidth,n=o.naturalHeight,a=document.createElement("canvas");a.width=t,a.height=n;const i=a.getContext("2d");i.drawImage(o,0,0,t,n);const l=i.getImageData(0,0,t,n).data,v=()=>{const u=document.createElement("canvas");u.width=t,u.height=n;const C=u.getContext("2d");return{c:u,ctx:C,imgData:C.createImageData(t,n)}},c=v(),d=v(),m=v(),b=v(),w=c.imgData.data,k=d.imgData.data,f=m.imgData.data,p=b.imgData.data;for(let u=0;u<l.length;u+=4){const C=l[u],D=l[u+1],E=l[u+2],_=l[u+3];w[u]=236,w[u+1]=224,w[u+2]=198,w[u+3]=C,k[u]=56,k[u+1]=42,k[u+2]=28,k[u+3]=D,f[u]=E,f[u+1]=Math.max(0,E-4),f[u+2]=Math.max(0,E-11),f[u+3]=255,p[u]=_,p[u+1]=_,p[u+2]=_,p[u+3]=255}c.ctx.putImageData(c.imgData,0,0),d.ctx.putImageData(d.imgData,0,0),m.ctx.putImageData(m.imgData,0,0),b.ctx.putImageData(b.imgData,0,0);const T=new zo(b.c);return T.colorSpace=Jt,$a=o,Jo={pulpLight:c.c,grimeDark:d.c,fiberGrain:m.c,edgeAlpha:b.c,edgeAlphaTexture:T},Jo}function Rl(e,o,t){const n=new qi,a=[],i=[],l=[],v=[],c=.928,d=[[0,0,1],[-1,0,0],[0,0,-1]],m=Bn(Un(e)^2654435769),b=m()*Math.PI*2,w=m()*Math.PI*2,k=m()*Math.PI*2,f=(m()-.5)*1.1,p=(m()-.5)*1.1,T=t==="stack"?3:5,u=t==="stack"?12:28,C=(_,A,h)=>{const[g,x]=Oa[_],[S,j]=Oa[_+1],[F,,U]=d[_];let K=g+(S-g)*A;const P=-c+2*c*h;let L=x+(j-x)*A;const N=Math.sin(P*5.8+b+_*1.1)*.0018+Math.sin(P*13.5+w+A*2.4)*.001+Math.cos(P*23+k-A*3.1)*55e-5,G=(P-f)/.14,Y=(P-p)/.11,H=-.0022*Math.exp(-G*G)-.0016*Math.exp(-Y*Y);let B=0;if(_===0&&A>.76||_===1&&A<.24){const q=_===0?(A-.76)/.24:(.24-A)/.24;B-=q*q*.0038}if(_===1&&A>.76||_===2&&A<.24){const q=_===1?(A-.76)/.24:(.24-A)/.24;B-=q*q*.0038}const z=Math.max(0,1-Math.min(h,1-h)/.09),V=-(z*z)*(.0024+.0014*Math.sin(A*5.2+b)),ie=z*Math.sin(A*9+w+_*2.1)*.0025*o,ce=Math.min(.0018,(N+H+B+V)*(.72+.28*o));return K+=F*ce,L+=U*ce,[K,P+ie,L]},D=_=>{const A=v.length;for(let h=0;h<3;h++){const g=a.length/3,x=[];for(let P=0;P<=u;P++){const L=[],N=P/u;for(let G=0;G<=T;G++)L.push(C(h,G/T,N));x.push(L)}const[S,j,F]=d[h],U=_?-1:1;for(let P=0;P<=u;P++){const L=P/u;for(let N=0;N<=T;N++){const G=N/T,Y=x[P][N],H=x[P][Math.max(0,N-1)],B=x[P][Math.min(T,N+1)],z=x[Math.max(0,P-1)][N],V=x[Math.min(u,P+1)][N],ie=B[0]-H[0],ce=B[1]-H[1],q=B[2]-H[2],_e=V[0]-z[0],ze=V[1]-z[1],Ne=V[2]-z[2];let we=ze*q-Ne*ce,ne=Ne*ie-_e*q,te=_e*ce-ze*ie;const Qe=Math.hypot(we,ne,te)||1;we/=Qe,ne/=Qe,te/=Qe,we*S+ne*j+te*F<0&&(we=-we,ne=-ne,te=-te);const Mt=(we*.82+S*.18)*U,Lt=(ne*.82+j*.18)*U,lt=(te*.82+F*.18)*U,Ye=Math.hypot(Mt,Lt,lt)||1;a.push(Y[0],Y[1],Y[2]),i.push(Mt/Ye,Lt/Ye,lt/Ye),l.push(Wt[h]+(Wt[h+1]-Wt[h])*G,L)}}const K=T+1;for(let P=0;P<u;P++)for(let L=0;L<T;L++){const N=g+P*K+L,G=N+1,Y=N+K+1,H=N+K;_?v.push(N,G,Y,N,Y,H):v.push(N,Y,G,N,H,Y)}}return v.length-A},E=D(!1);if(t==="hero"){const _=D(!0);n.addGroup(0,E,0),n.addGroup(E,_,1)}return n.setAttribute("position",new Fr(a,3)),n.setAttribute("normal",new Fr(i,3)),n.setAttribute("uv",new Fr(l,2)),n.setIndex(v),n}function _l(e,o,t,n,a,i){const l=i?.styleId??e,v=i?.artist??"Dialsilt";const m=Cl[l]??.38,b=a==="stack"?320:512,w=a==="stack"?1280:2048,k=768,f=3072,p=b/k,T=document.createElement("canvas");T.width=b,T.height=w;const u=T.getContext("2d");u.scale(p,p);const C=t.image,g=printSpine(u,Wt,k,f,C,o,v),x=Bn(Un(e));const S=Wn(n.wearMap);if(S){u.globalCompositeOperation="multiply",u.globalAlpha=g?.34:.62,u.drawImage(S.fiberGrain,0,0,k,f),u.globalCompositeOperation=g?"overlay":"soft-light",u.globalAlpha=g?.44:.56,u.drawImage(S.fiberGrain,0,0,k,f),u.globalCompositeOperation="source-over";const P=u.createLinearGradient(0,0,0,290);P.addColorStop(0,`rgba(174, 140, 92, ${.26*m})`),P.addColorStop(1,"rgba(174, 140, 92, 0)"),u.fillStyle=P,u.fillRect(0,0,k,290);const L=u.createLinearGradient(0,f-290,0,f);if(L.addColorStop(0,"rgba(174, 140, 92, 0)"),L.addColorStop(1,`rgba(164, 128, 80, ${.28*m})`),u.fillStyle=L,u.fillRect(0,f-290,k,290),u.globalAlpha=Math.min(1,.72*m),u.drawImage(S.grimeDark,0,0,k,f),u.globalAlpha=Math.min(1,(g?.9:.72)*m),u.drawImage(S.pulpLight,0,0,k,f),a==="stack"){u.globalAlpha=.45,u.fillStyle="#14100c";for(let N=0;N<12;N++){const G=N%2===0;u.beginPath(),u.ellipse(x()*k,G?0:f,4+x()*10,3+x()*7,0,0,Math.PI*2),u.fill()}}u.globalAlpha=1}const j=Wt.map(P=>P*k);for(let P=0;P<18;P++){const N=j[Math.floor(x()*j.length)]+(x()-.5)*44,G=x()*f;u.fillStyle=x()<.72?"#e6dac0":"#4a3a2b",u.globalAlpha=(.28+x()*.36)*m,u.beginPath(),u.ellipse(N,G,1.5+x()*4.5,3+x()*11,(x()-.5)*.9,0,Math.PI*2),u.fill()}u.globalAlpha=1;const F=new zo(T);F.colorSpace=vo,F.anisotropy=a==="stack"?8:16;const K={geometry:Rl(e,m,a),texture:F};return K}function Al(e,o){e.colorSpace=Jt,e.anisotropy=8,o.colorSpace=Jt,o.anisotropy=8}function On(e,o,t,n,a="hero",i){Al(n.normalMap,n.roughnessMap);const{geometry:l,texture:v}=_l(e,o,t,n,a,i),c=Wn(n.wearMap);if(a==="stack"){const k=new ra({map:v,normalMap:n.normalMap,normalScale:new No(.85,.85),roughnessMap:n.roughnessMap,roughness:1,metalness:0,envMapIntensity:.34}),f=new At(l,k);return f.name="Three-sided spine insert",{mesh:f,material:k,inside:null}}const d=c?.edgeAlphaTexture??null,m=new fe({map:v,alphaMap:d,normalMap:n.normalMap,normalScale:new No(.95,.95),roughnessMap:n.roughnessMap,roughness:1,metalness:0,sheen:.36,sheenRoughness:.88,sheenColor:new wt("#efe2c6"),envMapIntensity:.32,alphaTest:d?.45:0}),b=new fe({color:"#d4cab4",alphaMap:d,normalMap:n.normalMap,normalScale:new No(.75,.75),roughness:.96,metalness:0,sheen:.3,sheenRoughness:.92,sheenColor:new wt("#ede0c4"),envMapIntensity:.24,alphaTest:d?.45:0}),w=new At(l,[m,b]);return w.name="Three-sided spine insert",{mesh:w,material:m,inside:b}}function Tl(e,o,t="hero",n){const a=n?.styleId??e,[i,l,v]=Io([In,Fn,zn]),c=Io(sr(a,t)??Nt(a)),d=s.useMemo(()=>On(e,o,c,{normalMap:i,roughnessMap:l,wearMap:v},t,n),[e,o,c,i,l,v,t,n?.styleId,n?.artist]);return s.useEffect(()=>()=>{d.material.map.dispose(),d.mesh.geometry.dispose(),d.material.dispose(),d.inside?.dispose()},[d]),d}const Gn="/models/cd-jewel-case.glb",$n="/models/cd-disc.glb",Dl="/textures/case-aging-pack.jpg",El="/textures/case-aging-normal.jpg",Pl="/textures/case-cycles-baked.jpg",Nl=.96,ta=.916,To=.28;function Xa(e,o,t,n){const a=e.onBeforeCompile;e.onBeforeCompile=(i,l)=>{a.call(e,i,l),i.uniforms.uCastShadow=o.uCastShadow,i.uniforms.uWaveBlend=o.uWaveBlend,i.uniforms.uDepthDim=o.uDepthDim,n&&(i.uniforms.discRimDetail={value:n}),i.vertexShader=`
      varying vec2 caseXY;
      ${t?"varying vec2 discLocalXZ;":""}
      ${i.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        caseXY = ${t?"vec2(position.x + 0.115, -position.z)":"position.xy"};
        ${t?"discLocalXZ = position.xz;":""}
      `)}
    `,i.fragmentShader=`
      varying vec2 caseXY;
      ${t?`varying vec2 discLocalXZ;
uniform sampler2D discRimDetail;`:""}
      uniform float uCastShadow;
      uniform float uWaveBlend;
      uniform float uDepthDim;
      ${i.fragmentShader.replace("#include <opaque_fragment>",`
        // Sculpted top-left studio key falloff across each disc, tray card & spine face.
        float studioGrad = mix(0.82, 1.10, smoothstep(-1.15, 1.15, -caseXY.x * 0.44 + caseXY.y * 0.68));
        // Physical hard-to-soft cast shadow from the jewel case packed directly in front:
        // Skewed: front neighbor sits bottom-left -> crisp angled cast shadow across lower-left, light on upper-right.
        // Wave: front neighbor sits upper-left -> crisp angled cast shadow across upper-left, light on lower-right.
        float skewAxis = caseXY.x * 0.72 + caseXY.y * 0.56;
        float waveAxis = caseXY.x * 0.64 - caseXY.y * 0.60;
        float shadowAxis = mix(skewAxis, waveAxis, uWaveBlend);
        float mainCast = smoothstep(-0.32, 0.26, shadowAxis);
        float contactCast = smoothstep(-0.68, -0.14, shadowAxis);
        float interCaseShadow = mix(1.0 - 0.76 * uCastShadow, 1.0 - 0.05 * uCastShadow, mainCast * (0.68 + 0.32 * contactCast));
        ${t?`
          vec2 discUV = 0.5 + discLocalXZ / 1.832;
          vec2 rimData = texture2D(discRimDetail, discUV).rg;
          float radialDist = length(caseXY - vec2(0.115, 0.0));
          // Deep recessed tray-well outer AO + central hub clamping-ring contact AO.
          float edgeContact = smoothstep(0.865, 0.918, radialDist);
          float hubContact = 1.0 - smoothstep(0.245, 0.340, radialDist);
          float rimAO = 1.0 - 0.34 * edgeContact - 0.28 * hubContact;
          float inkGrain = fract(sin(dot(floor(discLocalXZ * 380.0), vec2(127.1, 311.7))) * 43758.5453) - 0.5;
          outgoingLight *= (1.0 + inkGrain * 0.024);
          float luma = dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722));
          vec3 rimInkColor = mix(vec3(0.76, 0.75, 0.72), vec3(0.09, 0.09, 0.10), smoothstep(0.24, 0.52, luma));
          outgoingLight = mix(outgoingLight, rimInkColor, rimData.r * 0.54);
          outgoingLight = mix(outgoingLight, vec3(0.66, 0.70, 0.76), rimData.g * 0.34);
        `:`
          float rimAO = 1.0;
          // Cheap fibrous cardstock grazing sheen (replaces heavy MeshPhysicalMaterial sheen in Stack!)
          float paperGrazing = pow(max(0.0, 1.0 - abs(dot(normal, normalize(vViewPosition)))), 3.0);
          outgoingLight += vec3(0.94, 0.88, 0.76) * (0.044 * paperGrazing);
        `}
        outgoingLight *= studioGrad * interCaseShadow * rimAO * uDepthDim;
        #include <opaque_fragment>
      `)}
    `},e.customProgramCacheKey=()=>`stack-occlusion-${t?"disc-v4":"spine-v4"}`}function Ll(e,o,t,n){e.onBeforeCompile=a=>{a.uniforms.agingPack={value:o},a.uniforms.agingNormal={value:t},a.uniforms.uWearTransform={value:n},a.vertexShader=`
      varying vec3 lidLocalPos;
      varying vec3 lidTanX;
      varying vec3 lidTanZ;
      ${a.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        lidLocalPos = position;
        lidTanX = normalize(normalMatrix * vec3(1.0, 0.0, 0.0));
        lidTanZ = normalize(normalMatrix * vec3(0.0, 0.0, 1.0));
      `)}
    `,a.fragmentShader=`
      varying vec3 lidLocalPos;
      varying vec3 lidTanX;
      varying vec3 lidTanZ;
      uniform sampler2D agingPack;
      uniform sampler2D agingNormal;
      uniform vec4 uWearTransform;
      ${a.fragmentShader.replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          vec2 rawUV = clamp((lidLocalPos.xz - vec2(-0.902, -0.952)) / vec2(2.006, 1.904), vec2(0.0), vec2(1.0));
          vec2 flippedUV = vec2(
            uWearTransform.x > 0.5 ? 1.0 - rawUV.x : rawUV.x,
            uWearTransform.y > 0.5 ? 1.0 - rawUV.y : rawUV.y
          );
          // Safe interior crop [0.02..0.98] + per-slot offset: NEVER clamps at UV borders (prevents stretched edge mosaic!).
          vec2 wearUV = flippedUV * 0.88 + 0.06 + vec2(uWearTransform.z * 0.08, uWearTransform.z * 0.06);
          float ageStrength = uWearTransform.w;
          float uvEdge = min(min(rawUV.x, 1.0 - rawUV.x), min(rawUV.y, 1.0 - rawUV.y));
          // Sample with negative mip bias (-1.4) so 2K hairline scratches & pinpoint dust motes survive Stack minification!
          vec3 agingSharp = texture2D(agingPack, wearUV, -1.4).rgb;
          vec3 agingSoft = texture2D(agingPack, wearUV).rgb;
          float shelfScuff = max(agingSharp.r, agingSoft.r) * ageStrength;
          float smudgeHaze = agingSoft.g * ageStrength;
          float dustLayer = max(agingSharp.b, agingSoft.b) * ageStrength;
          float hingeDx = (rawUV.x - 0.04) / 0.18;
          // Uneven patchy vintage UV yellowing along oxidized edges, top rim & corners.
          float yellowRaw = 0.48 + 0.36 * sin(wearUV.x * 4.8 + wearUV.y * 3.6 + 0.7)
                                 + 0.28 * cos(wearUV.y * 7.2 - wearUV.x * 4.4 + 2.1);
          float yellowPatch = smoothstep(0.18, 0.92, yellowRaw);
          float topExposure = smoothstep(0.45, 0.0, rawUV.y) * 0.38;
          float cornerBias = smoothstep(0.32, 0.0, uvEdge) * 0.90;
          float vintagePatina = clamp(
            (0.10 + cornerBias + exp(-(hingeDx * hingeDx)) * 0.72 + topExposure)
            * (0.26 + 0.92 * yellowPatch) * (0.62 + 0.58 * smudgeHaze),
            0.0, 1.0
          ) * ageStrength;
          roughnessFactor = clamp(roughnessFactor + 0.36 * shelfScuff + 0.24 * smudgeHaze + 0.30 * dustLayer, 0.036, 0.82);
        `).replace("#include <clearcoat_normal_fragment_maps>",`
          #include <clearcoat_normal_fragment_maps>
          #ifdef USE_CLEARCOAT
            vec3 nMap = texture2D(agingNormal, wearUV, -1.2).xyz * 2.0 - 1.0;
            float sx = uWearTransform.x > 0.5 ? -1.0 : 1.0;
            float sy = uWearTransform.y > 0.5 ? -1.0 : 1.0;
            clearcoatNormal = normalize(clearcoatNormal + (lidTanX * (nMap.x * sx) + lidTanZ * (nMap.y * sy)) * (0.26 * ageStrength));
          #endif
        `).replace("#include <lights_physical_fragment>",`
          #include <lights_physical_fragment>
          float glassFacing = abs(dot(normal, normalize(vViewPosition)));
        `).replace("#include <opaque_fragment>",`
          vec3 viewDirN = normalize(vViewPosition);
          vec3 worldNorm = normalize(inverseTransformDirection(normal, viewMatrix));
          vec3 worldRefl = normalize(inverseTransformDirection(reflect(-viewDirN, normal), viewMatrix));
          float keyMask = smoothstep(-0.35, 0.75, dot(worldNorm, normalize(vec3(-0.55, 0.72, 0.42))));
          float glassRim = pow(max(0.0, 1.0 - glassFacing), 3.4);
          float specPeak = max(totalSpecular.r, max(totalSpecular.g, totalSpecular.b));

          // Full edge-to-edge aged vintage polystyrene lid in Stack (NO edge fade moat — runs seamlessly into the rim bevel!):
          // - Crisp fine scratches & dust specks clearly read over dark & light covers alike.
          // - Organic uneven handling smudge & warm vintage patina (instead of a flat uniform gray sheet).
          float lidSweep = smoothstep(0.72, 0.98, dot(worldRefl, normalize(vec3(-0.30, 0.76, 0.58))));
          float diagonalBand = smoothstep(0.84, 0.99, dot(worldRefl, normalize(vec3(-0.48, 0.62, 0.62))));
          float specGate = max(lidSweep, diagonalBand);
          float scratchGate = 0.48 + 0.58 * (specGate * specGate) + 0.36 * glassRim;
          float dustGate = 0.42 + 0.42 * keyMask + 0.28 * glassRim;
          // Threshold cleanly above background haze so pinpoint 2K motes & hairs read crisply without edge blotches!
          float dustSpeck = smoothstep(0.15, 0.54, dustLayer);
          float scratchLine = smoothstep(0.05, 0.48, shelfScuff);
          float organicSmudge = pow(clamp(smudgeHaze, 0.0, 1.0), 1.35);

          // Subtle diagonal studio reflection gliding full-bleed across the glossy lid right into the molded rim.
          float reflCoord = (rawUV.x - 0.5) * 0.78 - (rawUV.y - 0.5) * 0.92 + dot(worldRefl, vec3(0.24, -0.20, 0.12));
          float softboxEdge = smoothstep(-0.32, -0.02, reflCoord) * (1.0 - smoothstep(0.14, 0.48, reflCoord));
          float softboxPeak = smoothstep(-0.10, 0.04, reflCoord) * (1.0 - smoothstep(0.05, 0.20, reflCoord));

          vec3 agedTint = mix(vec3(0.94, 0.92, 0.87), vec3(0.98, 0.88, 0.60), vintagePatina * 0.68);
          vec3 hazeCol = mix(vec3(0.32, 0.31, 0.28), vec3(0.52, 0.44, 0.26), vintagePatina * 0.78);
          vec3 dustTint = vec3(0.92, 0.88, 0.80);

          float scratchAlpha = clamp(scratchGate * 0.48 * scratchLine, 0.0, 0.60);
          float dustAlpha = clamp(dustGate * (0.048 * dustLayer + 0.42 * dustSpeck), 0.0, 0.54);
          float hazeAlpha = clamp((0.010 + 0.095 * organicSmudge + 0.062 * vintagePatina) * (0.58 + 0.42 * keyMask), 0.0, 0.15);
          float reflAlpha = clamp((0.040 * softboxEdge + 0.038 * softboxPeak + 0.024 * lidSweep + 0.036 * glassRim) * mix(0.45, 1.0, keyMask), 0.0, 0.12);

          vec3 lidPremul = agedTint * (scratchAlpha * 0.92)
                         + dustTint * (dustAlpha * 0.88)
                         + hazeCol * (hazeAlpha * 0.74)
                         + vec3(0.96, 0.98, 1.0) * (reflAlpha * 0.84)
                         + min(outgoingLight, vec3(0.16)) * 0.12;
          float signatureAlpha = clamp(totalEmissiveRadiance.r, 0.0, 1.0);
          lidPremul = mix(lidPremul, vec3(0.86), signatureAlpha);
          float lidAlpha = mix(clamp(scratchAlpha + dustAlpha + hazeAlpha + reflAlpha + min(specPeak, 0.22) * 0.06, 0.0, 0.64), 1.0, signatureAlpha);
          outgoingLight = lidAlpha > 0.001 ? (lidPremul / lidAlpha) : vec3(0.0);
          diffuseColor.a = lidAlpha;
          #include <opaque_fragment>
        `)}
    `},e.customProgramCacheKey=()=>"stack-aged-lid-v21"}function Vr(e,o,t){e.onBeforeCompile=n=>{n.uniforms.uBackdrop=t.uBackdrop,n.uniforms.uViewportPx=t.uViewportPx,n.uniforms.uCyclesBaked=t.uCyclesBaked,n.uniforms.uLightMode=t.uLightMode,n.vertexShader=`
      varying vec3 dielecLocalPos;
      varying vec2 vCyclesUv;
      ${n.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        dielecLocalPos = position;
        vCyclesUv = uv;
      `)}
    `,n.fragmentShader=`
      varying vec3 dielecLocalPos;
      varying vec2 vCyclesUv;
      uniform sampler2D uBackdrop;
      uniform vec2 uViewportPx;
      uniform sampler2D uCyclesBaked;
      uniform float uLightMode;
      ${n.fragmentShader.replace("#include <lights_physical_fragment>",`
          #include <lights_physical_fragment>
          float glassFacing = abs(dot(normal, normalize(vViewPosition)));
          #ifdef USE_IRIDESCENCE
            material.iridescence *= 1.0 - smoothstep(0.30, 0.82, glassFacing);
          #endif
        `).replace("#include <opaque_fragment>",`
          vec3 viewDirN = normalize(vViewPosition);
          vec3 worldNorm = normalize(inverseTransformDirection(normal, viewMatrix));
          vec3 worldRefl = normalize(inverseTransformDirection(reflect(-viewDirN, normal), viewMatrix));
          float keyMask = smoothstep(-0.35, 0.75, dot(worldNorm, normalize(vec3(-0.55, 0.72, 0.42))));
          float glassRim = pow(max(0.0, 1.0 - glassFacing), ${o==="rear"?"3.8":"3.4"});
          float specPeak = max(totalSpecular.r, max(totalSpecular.g, totalSpecular.b));
          vec2 screenUV = gl_FragCoord.xy / max(vec2(1.0), uViewportPx);
          ${o==="frame"?`
            // 1. Sample Cycles-baked physical thickness (R), 8-bounce crevice AO (G) & mold bevel curvature (B).
            vec3 cyc = texture2D(uCyclesBaked, vCyclesUv).rgb;
            float cycThick = clamp(cyc.r, 0.0, 1.0);
            float cycAO = clamp(cyc.g, 0.0, 1.0);
            float cycCurv = clamp(cyc.b, 0.0, 1.0);

            // 2. Real IOR 1.59 screen-space refraction + subtle chromatic dispersion through thick plastic walls!
            float refractAmt = (0.006 + 0.024 * cycThick) * (0.45 + 0.75 * (1.0 - glassFacing));
            vec2 refrOff = -normal.xy * refractAmt;
            vec3 refracted = vec3(
              texture2D(uBackdrop, clamp(screenUV + refrOff * 0.93, vec2(0.002), vec2(0.998))).r,
              texture2D(uBackdrop, clamp(screenUV + refrOff,        vec2(0.002), vec2(0.998))).g,
              texture2D(uBackdrop, clamp(screenUV + refrOff * 1.07, vec2(0.002), vec2(0.998))).b
            );

            // 3. Uneven vintage UV yellowing modulated by true Cycles wall thickness & oxidized corner patches.
            float uvRaw = 0.50 + 0.34 * sin(dielecLocalPos.x * 2.9 + dielecLocalPos.y * 2.1 + 0.6)
                               + 0.28 * cos(dielecLocalPos.y * 4.8 - dielecLocalPos.z * 3.9 + 1.7)
                               + 0.16 * sin((dielecLocalPos.x - dielecLocalPos.y) * 6.9);
            float uvPatch = smoothstep(0.20, 0.92, uvRaw);
            float hingeBias = smoothstep(0.20, -1.08, dielecLocalPos.x);
            float rimBias = smoothstep(0.55, 1.02, max(abs(dielecLocalPos.x) / 1.12, abs(dielecLocalPos.y) / 0.96));
            float edgeYellow = clamp((0.12 + 0.55 * cycThick + 0.42 * rimBias + 0.42 * hingeBias) * (0.22 + 0.88 * uvPatch), 0.0, 1.0);

            // 4. Physical Beer-Lambert thickness absorption + Cycles dark micro-crevices + aged vintage smoke/yellowing!
            float bevelGlint = smoothstep(0.10, 0.50, specPeak);
            vec3 absorbCoeff = mix(vec3(0.58, 0.62, 0.72), vec3(0.58, 0.78, 1.28), edgeYellow * 0.78) * mix(1.0, 0.42, uLightMode);
            vec3 transmittance = exp(-absorbCoeff * (0.38 + 1.80 * cycThick) * (0.82 + 0.92 * (1.0 - glassFacing)));
            float creviceAO = mix(mix(0.16, 0.54, uLightMode), 1.0, smoothstep(0.05, 0.82, cycAO));
            float tirDark = mix(1.0, mix(0.24, 0.62, uLightMode), glassRim * (0.42 + 0.58 * cycThick) * (1.0 - bevelGlint));
            vec3 refractedBody = refracted * transmittance * creviceAO * tirDark;

            // 5. Crisp aged-polystyrene specular highlights focused onto true molded bevels (cycCurv) & oxidized rims.
            float directionalBoost = mix(0.28, 1.0, keyMask * keyMask);
            float bevelFocus = 0.36 + 0.64 * cycCurv;
            vec3 bevelCol = mix(vec3(0.96, 0.96, 0.94), vec3(0.98, 0.87, 0.58), edgeYellow * 0.68);
            vec3 specSurf = outgoingLight * mix(0.26, 1.0, smoothstep(0.03, 0.22, specPeak)) * mix(vec3(1.0), vec3(1.0, 0.91, 0.70), edgeYellow * 0.58)
                          + bevelCol * directionalBoost * (0.44 * bevelGlint * bevelFocus + 0.16 * glassRim * smoothstep(0.03, 0.20, specPeak))
                          + vec3(0.95, 0.84, 0.54) * (0.055 * directionalBoost * glassRim * edgeYellow * (0.35 + 0.65 * cycThick));
            #ifdef USE_IRIDESCENCE
              float phase = 1.6 + glassFacing * 8.4 + normal.x * 1.6;
              vec3 spectrum = .53 + .47 * cos(phase + vec3(0.0, 2.0944, 4.1888));
              specSurf += spectrum * (0.14 * directionalBoost * (1.0 - smoothstep(0.32, 0.82, glassFacing)) * bevelGlint);
            #endif

            // Subtle matching aged-polystyrene haze on the molded bevel so lid-to-frame transition is seamless!
            vec3 rimHaze = mix(vec3(0.18, 0.17, 0.15), vec3(0.30, 0.24, 0.14), edgeYellow * 0.75)
                         * (0.045 + 0.040 * cycThick) * (0.55 + 0.45 * keyMask) * creviceAO;
            outgoingLight = refractedBody + rimHaze + specSurf;
            // Heavier solid refracted plastic replacement on thick aged walls & crevices (airy clear glass in Light Mode).
            float wallAlpha = clamp(mix(0.56, 0.44, uLightMode) + 0.42 * cycThick + 0.38 * glassRim + 0.30 * (1.0 - cycAO) + min(specPeak, 0.95) * 0.55, 0.0, 0.98);
            diffuseColor.a = wallAlpha;
          `:o==="hub"?`
            // Solid refracted glossy polycarbonate central clamping hub (bends background completely cleanly!).
            vec2 hubOff = -normal.xy * (0.018 * (0.45 + 0.75 * (1.0 - glassFacing)));
            vec3 hubRefr = texture2D(uBackdrop, clamp(screenUV + hubOff, vec2(0.002), vec2(0.998))).rgb;
            float bevelGlint = smoothstep(0.10, 0.48, specPeak);
            float directionalBoost = mix(0.30, 1.0, keyMask * keyMask);
            float hubTransmit = mix(mix(0.18, 0.64, uLightMode), mix(0.42, 0.88, uLightMode), glassFacing);
            outgoingLight = hubRefr * hubTransmit + outgoingLight * mix(0.85, 0.55, uLightMode)
                          + vec3(0.96, 0.98, 1.0) * directionalBoost * (0.46 * bevelGlint + 0.18 * glassRim * smoothstep(0.03, 0.20, specPeak));
            diffuseColor.a = clamp(mix(0.76, 0.62, uLightMode) + 0.22 * glassRim + min(specPeak, 0.9) * 0.40, 0.0, 0.98);
          `:`
            // Crystal-clear rear shell pane with subtle Cycles edge crevice AO & zero gray fill.
            float rearAO = mix(0.55, 1.0, smoothstep(0.05, 0.75, texture2D(uCyclesBaked, vCyclesUv).g));
            outgoingLight = min(outgoingLight, vec3(0.025)) * rearAO + vec3(0.92, 0.96, 1.0) * (0.025 * glassRim * mix(0.45, 1.0, keyMask));
          `}
          #include <opaque_fragment>
        `)}
    `},e.customProgramCacheKey=()=>`stack-cycles-refract-${o}-v5`}function jl(e,o){e.customProgramCacheKey=()=>"stack-disc-data-diffraction-v2",e.onBeforeCompile=t=>{t.uniforms.discWear={value:o},t.vertexShader=`
      varying vec2 discPlane;
      varying vec3 trackTangent;
      ${t.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        discPlane = position.xz;
        trackTangent = normalMatrix * vec3(-position.z, 0.0, position.x);
      `)}
    `,t.fragmentShader=`
      uniform sampler2D discWear;
      varying vec2 discPlane;
      varying vec3 trackTangent;
      float sq(float x) { return x * x; }
      vec3 visibleSpectrum(float nm) {
        vec3 rgb = vec3(
          exp(-sq((nm - 612.0) / 52.0)) + 0.38 * exp(-sq((nm - 424.0) / 24.0)),
          exp(-sq((nm - 540.0) / 44.0)),
          exp(-sq((nm - 452.0) / 38.0))
        );
        return rgb * smoothstep(380.0, 418.0, nm) * (1.0 - smoothstep(668.0, 735.0, nm));
      }
      ${t.fragmentShader.replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          float dataScrape = texture2D(discWear, 0.5 + discPlane.yx / 1.832).r;
          roughnessFactor = clamp(roughnessFactor + dataScrape * 0.16, 0.08, 0.52);
        `).replace("#include <opaque_fragment>",`
          vec3 eye = normalize(vViewPosition);
          float radial = length(discPlane);
          float theta = atan(discPlane.y, discPlane.x);
          vec3 tangent = normalize(trackTangent);
          vec3 acrossTrack = normalize(cross(normal, tangent));
          float scrape = texture2D(discWear, 0.5 + discPlane.yx / 1.832).r;
          vec3 silver = vec3(0.93, 0.96, 1.0);

          float track = 1500.0 * radial + 0.1 * sin(theta);
          float lines = cos(track) * (1.0 - smoothstep(0.8, 3.14, fwidth(track)));
          vec3 diffraction = vec3(0.0);
          float specAniso = 0.0;
          float broadSheen = 0.0;

          // 3 studio strip lamps positioned in the -X hemisphere (facing the disc data backs in Shelf)
          // spanning -Z, 0, and +Z so (lamp + eye) cancels grazing Z and sweeps smoothly through
          // visible 1st–5th order CD diffraction bands across the entire disc face.
          vec3 lampPositions[3];
          lampPositions[0] = vec3(-5.8, 2.4, -3.2);
          lampPositions[1] = vec3(-6.2, -1.6, 0.4);
          lampPositions[2] = vec3(-4.4, 3.2, 4.2);

          vec3 lampAxes[3];
          lampAxes[0] = vec3(0.0, 0.92, 0.0);
          lampAxes[1] = vec3(0.0, 0.88, 0.25);
          lampAxes[2] = vec3(0.15, 0.85, 0.0);

          float lampWeights[3];
          lampWeights[0] = 1.00;
          lampWeights[1] = 0.88;
          lampWeights[2] = 0.72;

          for (int lampIndex = 0; lampIndex < 3; ++lampIndex) {
            vec3 lightPosition = (viewMatrix * vec4(lampPositions[lampIndex], 1.0)).xyz;
            vec3 axisDir = mat3(viewMatrix) * lampAxes[lampIndex];
            float w = lampWeights[lampIndex];
            for (int sampleIndex = -1; sampleIndex <= 1; ++sampleIndex) {
              vec3 stripOffset = axisDir * (float(sampleIndex) * 0.95);
              vec3 lamp = normalize(lightPosition + stripOffset + vViewPosition);
              vec3 halfVec = normalize(lamp + eye);
              float ndotl = max(0.0, dot(normal, lamp));
              vec3 directions = lamp + eye;
              float alongTrack = dot(directions, tangent);
              float trackRatio = alongTrack / (0.18 + 0.05 * scrape);
              float trackGate = exp(-(trackRatio * trackRatio));
              // 1600nm CD track pitch across 1st–5th diffraction orders (covers both head-on & grazing Shelf angles).
              float pathDifferenceNm = 1600.0 * abs(dot(directions, acrossTrack));
              vec3 orders = visibleSpectrum(pathDifferenceNm)
                + 0.78 * visibleSpectrum(pathDifferenceNm * 0.5)
                + 0.58 * visibleSpectrum(pathDifferenceNm * 0.3333)
                + 0.44 * visibleSpectrum(pathDifferenceNm * 0.25)
                + 0.32 * visibleSpectrum(pathDifferenceNm * 0.2);
              float sampleWeight = sampleIndex == 0 ? 0.44 : 0.28;
              diffraction += orders * trackGate * ndotl * sampleWeight * w;

              float groove = abs(dot(tangent, halfVec));
              float gCore = groove * 15.0;
              float core = exp(-(gCore * gCore));
              float shine = pow(max(0.0, dot(normal, halfVec)), 8.0);
              specAniso += ndotl * core * sampleWeight * w;
              broadSheen += ndotl * shine * sampleWeight * w;
            }
          }

          float zoneEdge = smoothstep(0.372, 0.392, radial) * smoothstep(0.902, 0.878, radial);
          float metallicSweep = 0.62 + 0.58 * smoothstep(-0.85, 0.85, discPlane.x * 0.68 - discPlane.y * 0.73);
          float liquidSilver = (0.08 + 0.14 * broadSheen + 0.34 * specAniso) * metallicSweep * (1.0 + 0.12 * lines);
          float scratchSparkle = 0.14 * scrape * (0.3 + specAniso * 1.4);
          float diffLuma = dot(diffraction, vec3(0.2126, 0.7152, 0.0722));
          vec3 vividDiffraction = mix(vec3(diffLuma), diffraction, 1.48);
          outgoingLight += silver * (liquidSilver + scratchSparkle) * mix(0.82, 1.0, zoneEdge)
            + vividDiffraction * (3.15 * (1.0 + 0.08 * lines));
          #include <opaque_fragment>
        `)}
    `}}function Il(e,o){const n=.02+M.clamp(7-o,0,15)*.045;return M.clamp((e-n)/.86,0,1)}function Fl(e,o,t){return e.set(t*.34,-t*.42,o*.34+t*1.85)}function Xr(e){const o=M.clamp(e,0,1),t=.12,n=1-t;if(o<=t)return o*o/(2*t*n);if(o>=1-t){const a=1-o;return 1-a*a/(2*t*n)}return(o-t*.5)/n}function zl(e){const o=e.clone(!0);o.rotation.x=Math.PI/2;const t=[];return o.traverse(n=>{if(!(n instanceof At)||Array.isArray(n.material))return;const a=n.geometry.clone();t.push(a);const i=a.getAttribute("position");for(let l=0;l<i.count;l++){const v=i.getX(l),c=i.getZ(l),d=Math.hypot(v,c);if(d<=To)continue;const m=To+(d-To)*(ta-To)/(Nl-To);i.setX(l,v*m/d),i.setZ(l,c*m/d)}a.computeBoundingSphere(),n.geometry=a}),{template:o,geometries:t}}const Ul=2,Ya=[In,Fn,zn,Dl,El,Pl];function Bl({albums:e,activeIndex:o,layout:t,skipEntrance:n,entranceReplay:a,holdEntrance:i=!1,active:l=!0,inspectTransition:v=!1,inspectProgressRef:c,footerProgressRef:d,footerInvalidateRef:m,loaderSceneReadyRef:b,theme:w="dark",onCalloutAnchor:k,onSelectIndex:f,onInspect:p,onInspectTransitionDone:T}){const seed=s.useMemo(()=>shelfIndices(e.length,o),[e]),sleeveURL=song=>Nt(song.coverId).replace("/artwork/","/artwork/stack/"),A=s.useMemo(()=>seed.map(index=>sleeveURL(e[index])),[e,seed]);Io.preload(Ya);const{scene:h,materials:g}=Zt(Gn),x=g["Clear front lid glazing"],S=x instanceof ra?x.emissiveMap:null,{scene:j}=Zt($n),[F,U,K,P,L,N]=Io(Ya);P.anisotropy=16,L.anisotropy=16,(N.flipY||N.colorSpace!==Jt||N.anisotropy!==8)&&(N.flipY=!1,N.colorSpace=Jt,N.anisotropy=8,N.needsUpdate=!0);const G=Aa(zr,A),{camera:B,gl:z,invalidate:V,pointer:ie,scene:ce,size:q,viewport:_e}=eo(),ze=Math.min(_e.dpr,1.5),Ne=Math.max(1,Math.round(q.width*ze)),we=Math.max(1,Math.round(q.height*ze)),ne=tr(Ne,we,{samples:0,type:aa,minFilter:nr,magFilter:nr,generateMipmaps:!1}),te=s.useMemo(()=>({uBackdrop:{value:ne.texture},uViewportPx:{value:new No(1,1)},uCyclesBaked:{value:N},uLightMode:{value:w==="light"?1:0}}),[N]);te.uBackdrop.value=ne.texture,te.uLightMode.value=w==="light"?1:0;const Qe=s.useMemo(()=>new wt,[]),Mt=s.useMemo(()=>new wt(0,0,0),[]),Lt=s.useMemo(()=>new wt(4.8,4.8,4.8),[]),lt=Math.min(_e.dpr,2);te.uViewportPx.value.set(Math.max(1,Math.round(q.width*lt)),Math.max(1,Math.round(q.height*lt)));const[Ye,Ge]=s.useState(null),ft=s.useRef(null),zt=s.useRef([]),dt=s.useRef([]),Ke=s.useMemo(()=>new Ki,[]),ot=s.useRef(o),Ze=s.useRef(0),et=s.useRef(o);et.current=o;const jt=s.useRef({rack:t==="rack"?1:0,wave:t==="wave"?1:0,shelf:t==="shelf"?1:0,arc:t==="arc"?1:0}),Tt=s.useRef(a),mt=s.useRef(t),ht=s.useRef(!1),Ce=s.useRef(n||t!=="rack"?3.5:0),he=s.useRef(o),Ue=s.useRef(t==="wave"&&!n?0:2.5),at=s.useRef(o),tt=s.useRef(t==="shelf"&&!n?0:2.5),bt=s.useRef(o),He=s.useRef(t==="arc"&&!n?0:2.5),Gt=s.useRef(o),Ct=s.useRef(new Ft(.05,0,0)),Z=s.useRef(new Ft),de=s.useMemo(()=>({current:new Float32Array(e.length)}),[e.length]),Ae=s.useRef(0),Le=s.useRef(0),xe=s.useRef(0),ye=s.useRef(!1),be=s.useRef(!1),ut=s.useRef(new Ft),Te=s.useRef(new Ft),Re=s.useRef(32),rt=s.useMemo(()=>{const current=new Float32Array(e.length);if(n)current[o]=1;return {current}},[e.length]),pt=s.useMemo(()=>({current:new Float32Array(e.length)}),[e.length]),ke=s.useRef(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);s.useEffect(()=>{const oe=requestAnimationFrame(()=>V());return V(),()=>cancelAnimationFrame(oe)},[V]),s.useEffect(()=>{if(mt.current===t&&Tt.current===a)return;Tt.current=a,mt.current=t;const oe=ke.current,J=et.current;jt.current={rack:t==="rack"?1:0,wave:t==="wave"?1:0,shelf:t==="shelf"?1:0,arc:t==="arc"?1:0},ht.current=!0,Ze.current=0,oe||(rt.current.fill(0),pt.current.fill(0)),t==="rack"?(Ce.current=oe?3.5:0,he.current=J):t==="wave"?(Ue.current=oe?2.5:0,at.current=J):t==="shelf"?(tt.current=oe?2.5:0,bt.current=J):t==="arc"&&(He.current=oe?2.5:0,Gt.current=J);const $=requestAnimationFrame(()=>V());return V(),()=>cancelAnimationFrame($)},[t,a,V]),s.useEffect(()=>(document.body.style.cursor=l&&Ye!==null?"pointer":"",()=>{document.body.style.cursor=""}),[l,Ye]),s.useEffect(()=>{v||(xe.current=0,ye.current=!1,be.current=!1,c&&(c.current=0)),l?ht.current=!v&&ht.current:Ge(null),V()},[l,o,Ye,t,v,w,V]);const ve=s.useMemo(()=>{const oe=new fe({color:"#020304",transparent:!0,opacity:.04,depthWrite:!1,side:ar,roughness:.14,metalness:0,ior:1.59,clearcoat:0,envMapIntensity:.06});Vr(oe,"rear",te);const J=new fe({color:"#2c3038",transparent:!0,opacity:.16,depthWrite:!1,roughness:.024,metalness:.02,ior:1.59,clearcoat:.92,clearcoatRoughness:.022,envMapIntensity:2.5,iridescence:.14,iridescenceIOR:1.34,iridescenceThicknessRange:[215,285]});Vr(J,"frame",te);const $=new fe({color:"#050608",transparent:!0,opacity:.78,depthWrite:!1,roughness:.022,metalness:.02,ior:1.58,clearcoat:1,clearcoatRoughness:.018,envMapIntensity:2.85});Vr($,"hub",te);const me=new fe({color:"#b4becb",metalness:.94,roughness:.12,clearcoat:.9,clearcoatRoughness:.025,envMapIntensity:1.55});jl(me,Nn());const ue=new fe({color:"#22262e",metalness:.96,roughness:.045,clearcoat:1,clearcoatRoughness:.018,envMapIntensity:1.85}),{template:Ie,geometries:qe}=zl(j);return{rear:oe,crystalFrame:J,hubMat:$,dataMetal:me,mirrorMetal:ue,discTemplate:Ie,discGeometries:qe}},[j,te]);s.useEffect(()=>()=>{ve.rear.dispose(),ve.crystalFrame.dispose(),ve.hubMat.dispose(),ve.dataMetal.dispose(),ve.mirrorMetal.dispose(),ve.discGeometries.forEach(oe=>oe.dispose())},[ve]);const Be=s.useMemo(()=>{const oe=Ln();return seed.map(($,slot)=>{const J=e[$],me=J.coverId,ue=G[slot];ue.colorSpace=vo;ue.anisotropy=16;ue.needsUpdate=true;const Ie=M.clamp(1.08-((Number(J.year)||2018)-1993)/48,.64,1.08),qe=new Zi(($+Math.floor($/9))%2,Math.floor($/2)%2,$*41%13/13-.5,Ie),pe=new fe({color:"#f2efe8",emissive:"#ffffff",emissiveMap:S,emissiveIntensity:S?.62:0,transparent:!0,opacity:.005,depthWrite:!1,roughness:.038,metalness:0,ior:1.59,clearcoat:.18,clearcoatRoughness:.062,envMapIntensity:.24});Ll(pe,P,L,qe);const nt=h.clone(!0),st=(e.length-1-$)*4,y=[],R=[];nt.traverse(re=>{if(!(re instanceof At))return;const Ee=Array.isArray(re.material)?re.material[0]?.name:re.material?.name;let ae=2;Ee==="Clear front lid glazing"?(re.material=pe,ae=3):Ee==="Clear rear shell glazing"?(re.material=ve.rear,ae=1):(re.material=ve.crystalFrame,ae=2),re.renderOrder=st+ae,R.push({mesh:re,offset:ae}),y.push(re)});const W={uCastShadow:{value:$===0?0:1},uWaveBlend:{value:0},uDepthDim:{value:1}},O=new fe({map:ue,roughness:.44,metalness:.01,clearcoat:.08,clearcoatRoughness:.3,envMapIntensity:.28});Xa(O,W,!0,oe);const ee=ve.discTemplate.clone(!0),se=ue.image,I=se instanceof HTMLImageElement?se.naturalWidth/se.naturalHeight:16/9,X=[];ee.traverse(re=>{if(!(!(re instanceof At)||Array.isArray(re.material)))if(re.material.name==="Unprinted charcoal label"){const Ee=re.geometry.clone(),ae=Ee.getAttribute("position"),kt=new Float32Array(ae.count*2);for(let it=0;it<ae.count;it++)kt[it*2]=.5+ae.getX(it)/(2*ta*Math.max(I,1)),kt[it*2+1]=.5-ae.getZ(it)/(2*ta*Math.max(1/I,1));Ee.setAttribute("uv",new dn(kt,2)),re.geometry=Ee,re.material=O,re.renderOrder=st,R.push({mesh:re,offset:0}),X.push(Ee)}else re.material.name==="Clear polycarbonate hub"?(re.material=ve.hubMat,re.renderOrder=st+1,R.push({mesh:re,offset:1}),y.push(re)):re.material.name==="Silver diffraction data"?(re.material=ve.dataMetal,re.renderOrder=st,R.push({mesh:re,offset:0})):re.material.name==="Mirror band"&&(re.material=ve.mirrorMetal,re.renderOrder=st,R.push({mesh:re,offset:0}))}),ee.position.set(.115,0,-.0389);const Fe=On(J.id,J.title,ue,{normalMap:F,roughnessMap:U,wearMap:K},"stack",{styleId:me,artist:J.artist});return Xa(Fe.material,W,!1),Fe.mesh.renderOrder=st,R.push({mesh:Fe.mesh,offset:0}),nt.add(ee,Fe.mesh),{index:$,wear:qe,root:nt,lidMat:pe,labelMat:O,labelGeometries:X,spine:Fe,occlusionUniforms:W,shellMeshes:y,orderedMeshes:R}})},[e,h,seed,G,F,U,K,P,L,S,ve]),pool=s.useMemo(()=>createShelfPool({tracks:e,slots:Be,loader:new zr,source:sleeveURL,colorSpace:vo,labelRadius:ta,invalidate:V,prepare:(song,cover)=>_l(song.id,song.title,cover,{normalMap:F,roughnessMap:U,wearMap:K},"stack",{styleId:song.coverId,artist:song.artist})}),[Be]);s.useEffect(()=>()=>{pool.dispose();Aa.clear(zr,A)},[pool]);const le=s.useMemo(()=>({nextCase:0}),[Be]);s.useEffect(()=>()=>{Be.forEach(({lidMat:oe,labelMat:J,labelGeometries:$,spine:me})=>{oe.dispose(),J.dispose(),$.forEach(ue=>ue.dispose()),me.material.dispose(),me.inside?.dispose()})},[Be]),s.useEffect(()=>{i?(Ce.current=0,Ue.current=0,t==="shelf"&&(tt.current=0),ht.current=!0,rt.current.fill(0),pt.current.fill(0),V()):(at.current=o,he.current=o,V())},[i,o,t,V]),s.useEffect(()=>(m&&(m.current=V),()=>{m&&(m.current=null),b&&(b.current=!1)}),[m,b,V]),wo((oe,J)=>{if(!l){ot.current=o;Ze.current=0;pool.update(o);return}const $=Math.min(J,.05),me=i&&le.nextCase<Be.length;let ue=me;const Ie=M.clamp(d?.current??0,0,2.85),qe=ke.current?Ie:M.damp(Ae.current,Ie,6.2,$);Math.abs(qe-Ie)>4e-4&&(ue=!0),Ae.current=Math.abs(qe-Ie)<3e-4?Ie:qe;const pe=M.clamp(Ae.current,0,1),nt=M.clamp(Ae.current-1,0,1);pe>.001&&!ke.current&&(Le.current+=$,(nt<.995||Math.abs(qe-Ie)>4e-4)&&(ue=!0));const st=.594,y=1-4*Math.pow(1-st,3),R=1.4483,W=.36,O=.92,ee=.28,se=t==="shelf"||jt.current.shelf>.5,I=se?ee:st*O,X=W+I;if(v){const Q=ke.current?X:Math.min(X,xe.current+$);xe.current=Q,Q<X?ue=!0:ye.current||(ye.current=!0,T?.())}const De=xe.current,Fe=M.clamp(De/W,0,1),re=Math.max(0,De-W),Ee=M.clamp(re/I,0,1),ae=Ee<=0?0:Ee<.5?4*Ee*Ee*Ee:1-Math.pow(-2*Ee+2,3)/2,kt=Ee*st,ur=(kt<=0?0:kt<.5?4*kt*kt*kt:1-4*Math.pow(1-kt,3))/y;c&&(c.current=Ee);const $o=1.95;if(i)Ce.current=0,Ue.current=0;else{Ce.current<$o&&(Ce.current=ke.current?$o:Ce.current+$,ue=!0);const Q=2.05;t==="wave"&&Ue.current<Q&&(Ue.current=ke.current?Q:Ue.current+$,ue=!0)}const bo=1.9;!i&&t==="shelf"&&tt.current<bo&&(tt.current=ke.current?bo:tt.current+$,ue=!0);const na=1.95;t==="arc"&&He.current<na&&(He.current=ke.current?na:He.current+$,ue=!0);const $t=jt.current,Zn=["rack","wave","shelf","arc"],Jn=t==="rack"?5.8:6.4;let fr=0;for(const Q of Zn){const ge=t===Q?1:0,Pe=ke.current?ge:M.damp($t[Q],ge,Jn,$);Math.abs(Pe-ge)>8e-4&&(ue=!0),$t[Q]=Math.abs(Pe-ge)<5e-4?ge:Pe,fr+=$t[Q]}const Vo=fr>1e-4?1/fr:1,We=$t.rack*Vo,Se=$t.wave*Vo,$e=$t.shelf*Vo,Me=$t.arc*Vo,Qn=ot.current,mr=Deck.drag.position??(ke.current?o:M.damp(ot.current,o,7.5,$));Math.abs(mr-o)>8e-4&&(ue=!0),ot.current=Math.abs(mr-o)<5e-4?o:mr;const es=$>5e-4?M.clamp((ot.current-Qn)/$,-40,40):0,hr=ke.current?0:M.damp(Ze.current,es,10.5,$);Math.abs(hr)>.008&&(ue=!0),Ze.current=Math.abs(hr)<.004?0:hr;const sa=M.clamp(Math.sign(Ze.current)*Math.sqrt(Math.abs(Ze.current))*.055,-.3,.3),ts=Math.min(.09,Math.abs(Ze.current)*.014),to=q.width/Math.max(1,q.height),gt=to<=1.05,os=1-Math.pow(1-M.clamp(Ce.current/1.38,0,1),4),rs=1-Math.pow(1-M.clamp(Ue.current/1.45,0,1),4),as=1-Math.pow(1-M.clamp(tt.current/1.38,0,1),4),ns=1-Math.pow(1-M.clamp(He.current/1.4,0,1),4),ia=gt?42:34.5,ss=ia*(100/7.5/35),is=7.2,pr=1-M.smoothstep(to,.75,1.05),cs=gt?9.1-1.1*pr:7.8,ls=32,ds=gt?7.2-.9*pr:5.75,us=42,fs=gt?7.2:5.85,ms=40,Vt=ht.current;if(Vt&&(ht.current=!1),ae>0&&!be.current&&(be.current=!0,ut.current.copy(B.position),Te.current.copy(Ct.current),Re.current=B instanceof Lo?B.fov:32),B instanceof Lo){const Q=is*We+ls*Se+us*$e+ms*Me,ge=.22*M.smoothstep(q.height,960,1598)*M.smoothstep(q.width,1440,2400),Pe=1+(.4*pr-ge)*(Se+$e),ct=M.radToDeg(2*Math.atan(Math.tan(M.degToRad(Q/2))/Pe)),ro=M.lerp(ct,32,pe),Oe=ae>0?M.lerp(Re.current,31,ae):ro,vt=Vt||ke.current||ae>0?Oe:M.damp(B.fov,Oe,6.2,$);Math.abs(vt-Oe)>.02?(B.fov=vt,B.updateProjectionMatrix(),ue=!0):B.fov!==Oe&&(B.fov=Oe,B.updateProjectionMatrix())}const hs=.55*We+.25*Se+.36*$e+.16*Me,ps=.35*We+.18*Se+.2*$e+.12*Me,gs=ie.x*hs,vs=ss*We+ie.y*ps,xs=ia*We+cs*Se+ds*$e+fs*Me,gr=1-os,Xo=t==="wave"?1-rs:0,ca=t==="shelf"?1-as:0,vr=t==="arc"?1-ns:0,la=gt?8.8:6.8,ws=gs-1.35*We*gr-.55*Se*Xo+.35*Me*vr,ys=vs+3.6*We*gr+.75*Se*Xo+.42*$e*ca-.35*Me*vr,bs=xs+11.5*We*gr+3.4*Se*Xo+2.8*$e*ca+2.2*Me*vr,xr=ae>0?M.lerp(ut.current.x,-.9,ae):M.lerp(ws,0,pe),wr=ae>0?M.lerp(ut.current.y,.81,ae):M.lerp(ys,0,pe),yr=ae>0?M.lerp(ut.current.z,7.3125,ae):M.lerp(bs,la,pe),da=Vt||ae>0?xr:M.damp(B.position.x,xr,5.8,$),ua=Vt||ae>0?wr:M.damp(B.position.y,wr,5.8,$),fa=Vt||ae>0?yr:M.damp(B.position.z,yr,5.8,$);(Vt||Math.abs(da-xr)>.005||Math.abs(ua-wr)>.005||Math.abs(fa-yr)>.005)&&(ue=!0),B.position.set(da,ua,fa);const ma=ae>0?M.lerp(Te.current.x,0,ae):.18*We*(1-pe),ha=ae>0?M.lerp(Te.current.y,0,ae):(-.18*Se*Xo+.04*Me)*(1-pe),pa=ae>0?M.lerp(Te.current.z,0,ae):0;Vt||ae>0?Ct.current.set(ma,ha,pa):Ct.current.set(M.damp(Ct.current.x,ma,6.5,$),M.damp(Ct.current.y,ha,6.5,$),M.damp(Ct.current.z,pa,6.5,$)),B.lookAt(Ct.current);const br=M.clamp((pe-.32)/.68,0,1),kr=Math.max(br*br*(3-2*br),ae);ft.current&&ft.current.rotation.set((M.degToRad(-34)*Se+M.degToRad(-30)*Me)*(1-kr),(M.degToRad(-50)*Se+M.degToRad(-30)*Me)*(1-kr),0);const ga=Math.min(.98,to*.86),va=ga/.98,ks=.96*va,Ss=.68*va,Ms=gt?2.25:Math.max(1.5,to*1.5),oo=[],xa=le.nextCase===0?1:Ul;const start=pool.update(ot.current),size=Be.length;for(let Q=start;Q<start+size;Q++){const slot=Q%size,ge=zt.current[slot],Pe=dt.current[slot];if(!ge||!Pe)continue;if(Be[slot].index!==Q){ge.visible=false;rt.current[Q]=pt.current[Q]=0;continue}if(me){if(ge.visible=Q-start>=le.nextCase&&Q-start<le.nextCase+xa,!ge.visible)continue;ge.position.set(0,0,-(Q-start)*.012),ge.rotation.set(0,0,0),ge.scale.setScalar(.16);continue}const ct=Q===e.length-1,ro=!ct&&pe>.001?pe*18:0,Oe=Q-(ot.current+ro),vt=Q===o,_s=Q===Ye&&!vt,As=Q-he.current,Ts=.04+M.clamp(7-As,0,15)*.044,Sr=M.clamp((Ce.current-Ts)/.72,0,1),Ds=1-Math.pow(1-Sr,4.2),Es=Q-at.current,Mr=Il(Ue.current,Es),ao=t==="wave"?Math.pow(1-Mr,4.2):0,Ps=Math.abs(Q-bt.current),Ns=.02+Math.min(Ps,7)*.052,Cr=M.clamp((tt.current-Ns)/.8,0,1),Ls=1-Math.pow(1-Cr,4.2),no=t==="shelf"?1-Ls:0,Dt=Q===Gt.current,Rr=1-Math.pow(1-M.clamp(He.current/.82,0,1),3),ya=1-Math.pow(1-M.clamp(He.current/.72,0,1),2.4),js=Math.abs(Q-Gt.current),Is=.14+Math.min(js,5)*.075,_r=Dt?M.clamp(He.current/.82,0,1):M.clamp((He.current-Is)/.88,0,1),ba=1-Math.pow(1-_r,3.6),Yo=t==="arc"?1-ba:0,Fs=t==="wave"?Mr>.002:t==="shelf"?Cr>.002:t==="arc"?_r>.002:Sr>.002,zs=Me>.5?5.6:9.2,ka=ct&&pe>.001||Math.abs(Oe)<=zs&&Fs&&pe<.75;if(ge.visible=ka,!ka)continue;oo.push(Q);const Us=t==="wave"?Mr>.7:t==="shelf"?Cr>.68:t==="arc"?_r>.65:Sr>.76,Ar=vt&&Us?1:0,Tr=_s?1:0;rt.current[Q]=ke.current?Ar:M.damp(rt.current[Q],Ar,8.2,$),pt.current[Q]=ke.current?Tr:M.damp(pt.current[Q],Tr,10.5,$);const ko=rt.current[Q],so=pt.current[Q];(Math.abs(ko-Ar)>.001||Math.abs(so-Tr)>.001)&&(ue=!0);const Dr=ko*1+so*.55,io=1-Ds,Bs=Oe*.56+io*3.4,Ws=-io*3.8,Os=-(Oe*.56)*Ms-io*9.5,Gs=-io*.22,$s=-Math.PI/6+io*.38,Vs=0,Xs=1*(1-.18*io),Ys=-ao*2.2,Hs=Math.sin(ao*Math.PI)*.55-ao*1.6,qs=-Oe*ks-ao*9.5;Fl(Ke,Oe,ao);const Ks=.94*(1-.2*ao),Zs=Oe===0?0:Math.sign(Oe),Js=Oe*Ss+Zs*no*1.6,Qs=-no*5.2,ei=-Math.min(Math.abs(Oe),7)*.05-no*5.2,ti=no*.28,oi=Math.PI/2-no*.48,ri=0,ai=1.02*(1-.16*no),Er=Oe*.35,ni=t==="arc"&&Dt?-5.2*(1-Rr):0,si=t==="arc"&&Dt?-1.4*(1-Rr):0,ii=t==="arc"&&Dt?-(Math.PI/2)*(1-ya):0,ci=t==="arc"&&Dt?1.1*Math.pow(1-ya,2):0,Sa=vt?.5+.5*so:so,li=Math.sin(Er)*3.15*2.4+(Dt?0:Math.sign(Oe)*Yo*5.6),di=(vt?.07:0)-ts*(vt?.7:1)+(Dt?ni:-Yo*2.4),ui=2.4*1.28*(1-Math.cos(Er))+(Dt?si:-Yo*4.2),fi=Sa*.21*ie.y,mi=-Er+sa*(vt?1:1.12)+Sa*.21*ie.x+(Dt?ii:-Math.sign(Oe)*Yo*.45),hi=-sa*.32*(vt?.7:1)+ci,pi=vt?1.08:Math.max(.8,1-Math.abs(Oe)*.12),gi=t==="arc"?Dt?.76+.24*Rr:.7+.3*ba:1,vi=pi*gi;let co=Bs*We+Ys*Se+Js*$e+li*Me,So=Ws*We+Hs*Se+Qs*$e+di*Me,lo=Os*We+qs*Se+ei*$e+ui*Me,Mo=Gs*We+Ke.x*Se+ti*$e+fi*Me,Xt=$s*We+Ke.y*Se+oi*$e+mi*Me,Co=Vs*We+Ke.z*Se+ri*$e+hi*Me;const xi=Xs*We+Ks*Se+ai*$e+vi*Me,wi=1+(ko*.035+so*.015)*(1-Me);let Yt=ga*xi*wi;if(pe>.001&&ct){const xt=Xr(pe),Ve=Xr(nt),Ut=1-Ve,Bt=Le.current,Ca=ke.current?0:Math.sin(Bt*.72)*.045*Ut,Di=ke.current?0:Math.sin(Bt*1.15)*.052*Ut,Ei=ke.current?0:Math.cos(Bt*.85)*.036*Ut,Pi=ke.current?0:Math.sin(Bt*.92)*.032*Ut;let Lr=gt?0:2.68,jr=gt?1.25:-.45,Ht=.25;const Ra=Ve>0?document.getElementById("af-cd-slot"):null;if(Ra&&q.width>0&&q.height>0){const qt=Ra.getBoundingClientRect(),Vi=qt.top-(1-nt)*q.height*.7,Xi=Math.max(80,qt.height),qo=2*(la-.2)*Math.tan(M.degToRad(16)),Ir=qo*to;Ht=M.clamp(Xi/q.height*qo/1.98*.68,.18,.28),Ht=Math.min(Ht,qt.width/q.width*Ir/2.22,qt.height/q.height*qo/1.98);const Yi=qt.right/q.width*2-1;Lr=q.width<=649?((qt.left+qt.width/2)/q.width-.5)*Ir:Yi*(Ir*.5)-2.22*Ht*.5,jr=(1-Vi/q.height*2)*(qo*.5)-1.98*Ht*.5}const Ni=-Math.sin(Ve*Math.PI*2)*.14,Li=Math.sin(Ve*Math.PI*2)*.16,ji=Math.sin(Ve*Math.PI)*.2,Ii=gt?Lr*Ve+Math.sin(Ve*Math.PI)*.35:M.lerp(-1.35,Lr,Ve)+Ca,Fi=(gt?M.lerp(.95,jr,Ve):M.lerp(.28,jr,Ve))+Ni+Di,zi=M.lerp(.55,.2,Ve),_a=Xr(Ae.current*.5),Ui=M.lerp(.14,0,Ve)+ji+Ei,Bi=M.lerp(Xt,0,xt),Wi=q.width<=1023||gt?Math.sin(Math.PI*_a)*.85:0,Oi=Bi+Math.PI*3*_a+Wi,Gi=M.lerp(-.18,0,Ve)+Li+Pi,$i=gt?M.lerp(.48,Ht,Ve):M.lerp(.54,Ht,Ve);co=M.lerp(co,Ii,xt),So=M.lerp(So,Fi,xt),lo=M.lerp(lo,zi,xt),Mo=M.lerp(Mo,Ui,xt),Xt=Oi,Co=M.lerp(Co,Gi,xt),Yt=M.lerp(Yt,$i,xt)}let Pr=Yt*1.16;if(De>0)if(vt){if(Ee>0){const xt=Math.min(1,to*1.18);if(co=M.lerp(co,0,ae),So=M.lerp(So,0,ae),lo=M.lerp(lo,0,ae),Mo=M.lerp(Mo,0,ae),Co=M.lerp(Co,0,ae),Yt=M.lerp(Yt,xt,ae),Pr=M.lerp(Pr,xt,ae),se)Xt=M.lerp(Xt,R,ae);else{const Ve=(M.degToRad(-50)*Se+M.degToRad(-30)*Me)*(1-kr),Ut=M.degToRad(-50)*Se+M.degToRad(-30)*Me+Xt,Bt=R-Math.PI*2;Xt=M.lerp(Ut,Bt,ur)-Ve}}}else{const xt=Oe<0?-1:1,Ve=Fe*Fe*Fe;if(Fe>=1){ge.visible=!1;continue}const Ut=-xt*Ve*12,Bt=xt*Ve*12.5;co+=Bt*($e+Me+We),lo+=Ut*Se}ge.position.set(co,So,lo),ge.rotation.set(Mo,Xt,Co),ge.scale.set(Yt,Yt,Pr);const Ho=(1-pe)*(1-ae),yi=Dr*(.95*We+.45*Se-.32*$e)*Ho,bi=Dr*(-.1*We+.12*Se)*Ho,ki=Dr*(.22*Se+.08*Me)*Ho;Pe.position.set(yi,bi,ki);const Nr=Be[slot].occlusionUniforms,Si=Q>0?1:0,Mi=Q>0?Math.min(1,rt.current[Q-1]+pt.current[Q-1]*.5):0,Ma=Math.min(1,ko*.94+so*.55),Ci=We+Se,Ri=Si*(1-Ma)*(1-Mi*.25)*Ci+.16*($e+Me)*(1-Ma);Nr.uCastShadow.value=Ri*Ho,Nr.uWaveBlend.value=Se+.55*Me;const _i=M.lerp(1,.72,Math.min(1,Math.abs(Oe)/5.2)),Ai=1*We+.92*Se+1*$e+.96*Me,Ti=M.lerp(M.lerp(_i,1.04,ko)*Ai,1.05,ct?pe:0);Nr.uDepthDim.value=M.lerp(Ti,1,vt?ae:0)}let wa=!1;if(k){const Q=Be[o%size].index===o&&dt.current[o%size];if(!!Q&&!!ft.current&&!i&&!v&&pe<.03&&rt.current[o]>.35&&Q&&ft.current){ft.current.updateWorldMatrix(!0,!0),wa=!0,Z.current.set(M.lerp(1.06,-1.04,$e),.54,.07),Z.current.applyMatrix4(Q.matrixWorld).project(B);const Pe=(Z.current.x*.5+.5)*q.width,ct=(-Z.current.y*.5+.5)*q.height;k(Pe,ct,Z.current.z<1)}else k(0,0,!1)}if($e+Me>.04&&ft.current){wa||ft.current.updateWorldMatrix(!0,!0);const Q=B.position,ge=de.current;for(const Pe of oo){const ct=dt.current[Pe%size];ct&&(ct.getWorldPosition(Z.current),ge[Pe]=Z.current.distanceToSquared(Q))}oo.sort((Pe,ct)=>ge[ct]-ge[Pe]);for(let Pe=0;Pe<oo.length;Pe++){const ct=Pe*4;for(const ro of Be[oo[Pe]%size].orderedMeshes)ro.mesh.renderOrder=ct+ro.offset}}else for(const Q of oo){const ge=(e.length-1-Q)*4;for(const Pe of Be[Q%size].orderedMeshes)Pe.mesh.renderOrder=ge+Pe.offset}const Cs=z.getRenderTarget();z.getClearColor(Qe);const Rs=z.getClearAlpha();try{for(const Q of Be)for(const ge of Q.shellMeshes)ge.visible=!1;z.setClearColor(w==="light"?Lt:Mt,1),z.setRenderTarget(ne),z.render(ce,B)}finally{for(const Q of Be)for(const ge of Q.shellMeshes)ge.visible=!0;z.setClearColor(Qe,Rs),z.setRenderTarget(Cs)}me&&(le.nextCase+=xa),b&&(b.current=!me),ue&&V()});function Je(oe,J){oe.stopPropagation(),J===o?p(J):f(J)}return r.jsx("group",{ref:ft,visible:l,onPointerMove:l?()=>V():void 0,onPointerOut:l?()=>Ge(null):void 0,children:Be.map(({root:oe},J)=>r.jsx("group",{ref:$=>{zt.current[J]=$},children:r.jsxs("group",{ref:$=>{dt.current[J]=$},children:[r.jsx("primitive",{object:oe}),r.jsxs("mesh",{position:[0,0,0],raycast:function(ray,hits){if(l&&zt.current[J]?.visible)At.prototype.raycast.call(this,ray,hits)},onClick:l?$=>Je($,Be[J].index):void 0,onPointerOver:l?$=>{$.stopPropagation(),Ge(Be[J].index)}:void 0,onPointerOut:$=>{$.stopPropagation(),Ge(me=>me===Be[J].index?null:me)},children:[r.jsx("boxGeometry",{args:[2.28,1.98,.2]}),r.jsx("meshBasicMaterial",{transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1})]})]})},J))})}Zt.preload(Gn);Zt.preload($n);const Bo={lid:[[-1.071,-.991,.088],[-1.069,-.992,.088],[-.888,-.992,.088],[1.067,-.984,.088],[1.076,-.983,.088],[1.086,-.98,.088],[1.095,-.976,.088],[1.103,-.972,.088],[1.111,-.966,.088],[1.118,-.959,.088],[1.124,-.951,.088],[1.128,-.943,.088],[1.132,-.934,.088],[1.135,-.924,.088],[1.136,-.915,.088],[1.136,.915,.088],[1.135,.924,.088],[1.132,.934,.088],[1.128,.943,.088],[1.124,.951,.088],[1.118,.959,.088],[1.111,.966,.088],[1.103,.972,.088],[1.095,.976,.088],[1.086,.98,.088],[1.076,.983,.088],[1.067,.984,.088],[-.888,.992,.088],[-1.069,.992,.088],[-1.071,.991,.088]],spine:[[-1.071,-.991,.088],[-1.069,-.992,.088],[-.888,-.992,.088],[-.881,-.991,.088],[-.879,-.989,.088],[-.879,.989,.088],[-.881,.991,.088],[-.888,.992,.088],[-1.069,.992,.088],[-1.071,.991,.088]],rear:[[-1.136,-.91,-.081],[-1.135,-.92,-.081],[-1.133,-.929,-.081],[-1.13,-.938,-.081],[-1.126,-.947,-.081],[-1.121,-.955,-.081],[-1.116,-.961,-.081],[-1.113,-.964,-.081],[-1.107,-.969,-.081],[-1.099,-.974,-.081],[-1.09,-.978,-.081],[-1.081,-.981,-.081],[-1.072,-.983,-.081],[-1.065,-.984,-.081],[1.062,-.984,-.081],[1.072,-.983,-.081],[1.081,-.981,-.081],[1.09,-.978,-.081],[1.099,-.974,-.081],[1.107,-.969,-.081],[1.114,-.962,-.081],[1.121,-.955,-.081],[1.126,-.947,-.081],[1.13,-.938,-.081],[1.133,-.929,-.081],[1.135,-.92,-.081],[1.136,-.91,-.081],[1.136,.91,-.081],[1.135,.92,-.081],[1.133,.929,-.081],[1.13,.938,-.081],[1.126,.947,-.081],[1.121,.955,-.081],[1.114,.962,-.081],[1.107,.969,-.081],[1.099,.974,-.081],[1.09,.978,-.081],[1.081,.981,-.081],[1.072,.983,-.081],[1.062,.984,-.081],[-1.065,.984,-.081],[-1.072,.983,-.081],[-1.081,.981,-.081],[-1.09,.978,-.081],[-1.099,.974,-.081],[-1.107,.969,-.081],[-1.113,.964,-.081],[-1.116,.961,-.081],[-1.121,.955,-.081],[-1.126,.947,-.081],[-1.13,.938,-.081],[-1.133,.929,-.081],[-1.135,.92,-.081],[-1.136,.91,-.081]],pockets:[[[.602,.799,-.01],[.634,.766,-.01],[.869,.529,-.01],[.919,.479,-.01],[.93,.49,-.01],[.939,.502,-.01],[.948,.515,-.01],[.964,.541,-.01],[.97,.555,-.01],[.975,.57,-.01],[.979,.585,-.01],[.985,.615,-.01],[.986,.63,-.01],[.986,.646,-.01],[.985,.661,-.01],[.983,.676,-.01],[.98,.691,-.01],[.976,.706,-.01],[.971,.721,-.01],[.965,.735,-.01],[.958,.749,-.01],[.95,.762,-.01],[.941,.775,-.01],[.931,.787,-.01],[.921,.798,-.01],[.898,.818,-.01],[.885,.827,-.01],[.872,.835,-.01],[.844,.849,-.01],[.83,.854,-.01],[.815,.858,-.01],[.8,.861,-.01],[.785,.863,-.01],[.754,.865,-.01],[.738,.864,-.01],[.723,.862,-.01],[.693,.854,-.01],[.679,.849,-.01],[.665,.843,-.01],[.651,.836,-.01],[.638,.828,-.01],[.625,.819,-.01],[.613,.81,-.01]],[[.602,-.799,-.01],[.613,-.81,-.01],[.625,-.819,-.01],[.638,-.828,-.01],[.651,-.836,-.01],[.665,-.843,-.01],[.679,-.849,-.01],[.693,-.854,-.01],[.723,-.862,-.01],[.738,-.864,-.01],[.754,-.865,-.01],[.785,-.863,-.01],[.8,-.861,-.01],[.815,-.858,-.01],[.83,-.854,-.01],[.844,-.849,-.01],[.872,-.835,-.01],[.885,-.827,-.01],[.898,-.818,-.01],[.921,-.798,-.01],[.931,-.787,-.01],[.941,-.775,-.01],[.95,-.762,-.01],[.958,-.749,-.01],[.965,-.735,-.01],[.971,-.721,-.01],[.976,-.706,-.01],[.98,-.691,-.01],[.983,-.676,-.01],[.985,-.661,-.01],[.986,-.646,-.01],[.986,-.63,-.01],[.985,-.615,-.01],[.979,-.585,-.01],[.975,-.57,-.01],[.97,-.555,-.01],[.964,-.541,-.01],[.948,-.515,-.01],[.939,-.502,-.01],[.93,-.49,-.01],[.919,-.479,-.01],[.869,-.529,-.01],[.634,-.766,-.01]],[[-.756,.63,-.01],[-.755,.615,-.01],[-.749,.585,-.01],[-.745,.57,-.01],[-.74,.555,-.01],[-.734,.541,-.01],[-.718,.515,-.01],[-.709,.502,-.01],[-.7,.49,-.01],[-.689,.479,-.01],[-.639,.529,-.01],[-.404,.766,-.01],[-.372,.799,-.01],[-.383,.81,-.01],[-.395,.819,-.01],[-.408,.828,-.01],[-.421,.836,-.01],[-.435,.843,-.01],[-.449,.849,-.01],[-.463,.854,-.01],[-.478,.858,-.01],[-.493,.862,-.01],[-.508,.864,-.01],[-.524,.865,-.01],[-.555,.863,-.01],[-.57,.861,-.01],[-.585,.858,-.01],[-.6,.854,-.01],[-.614,.849,-.01],[-.642,.835,-.01],[-.655,.827,-.01],[-.668,.818,-.01],[-.691,.798,-.01],[-.701,.787,-.01],[-.711,.775,-.01],[-.72,.762,-.01],[-.728,.749,-.01],[-.735,.735,-.01],[-.741,.721,-.01],[-.746,.706,-.01],[-.75,.691,-.01],[-.753,.676,-.01],[-.755,.661,-.01],[-.756,.646,-.01]],[[-.756,-.646,-.01],[-.755,-.661,-.01],[-.753,-.676,-.01],[-.75,-.691,-.01],[-.746,-.706,-.01],[-.741,-.721,-.01],[-.735,-.735,-.01],[-.728,-.749,-.01],[-.72,-.762,-.01],[-.711,-.775,-.01],[-.701,-.787,-.01],[-.691,-.798,-.01],[-.668,-.818,-.01],[-.655,-.827,-.01],[-.642,-.835,-.01],[-.614,-.849,-.01],[-.6,-.854,-.01],[-.585,-.858,-.01],[-.57,-.861,-.01],[-.555,-.863,-.01],[-.524,-.865,-.01],[-.508,-.864,-.01],[-.493,-.862,-.01],[-.478,-.858,-.01],[-.463,-.854,-.01],[-.449,-.849,-.01],[-.435,-.843,-.01],[-.421,-.836,-.01],[-.408,-.828,-.01],[-.395,-.819,-.01],[-.383,-.81,-.01],[-.372,-.799,-.01],[-.404,-.766,-.01],[-.639,-.529,-.01],[-.689,-.479,-.01],[-.7,-.49,-.01],[-.709,-.502,-.01],[-.718,-.515,-.01],[-.734,-.541,-.01],[-.74,-.555,-.01],[-.745,-.57,-.01],[-.749,-.585,-.01],[-.755,-.615,-.01],[-.756,-.63,-.01]]],bevels:[[[1.062,.955,.027],[-.8,.955,.027]],[[-.905,.955,.032],[-.905,-.955,.031]],[[-.8,-.955,.026],[1.062,-.955,.026]],[[1.107,-.91,.026],[1.107,.91,.027]],[[1.062,.979,.022],[-.8,.979,.022]],[[-.8,-.979,.021],[1.062,-.979,.021]],[[1.131,-.91,.021],[1.131,.91,.022]],[[-.93,.98,.028],[-.93,-.98,.028]],[[1.062,.98,-.008],[-.8,.98,-.008]],[[-.93,.98,.027],[-.93,-.98,.027]],[[-.8,-.98,-.008],[1.062,-.98,-.008]],[[1.132,-.91,-.008],[1.132,.91,-.008]],[[1.062,.981,-.01],[-.8,.981,-.01]],[[-.8,-.981,-.01],[1.062,-.981,-.01]],[[1.133,-.91,-.01],[1.133,.91,-.01]],[[1.062,.983,-.01],[-.8,.983,-.01]],[[-.8,-.983,-.01],[1.062,-.983,-.01]],[[1.135,-.91,-.01],[1.135,.91,-.01]],[[1.062,.984,-.008],[-.8,.984,-.008]],[[-.934,.984,.027],[-.934,-.984,.027]],[[-.8,-.984,-.008],[1.062,-.984,-.008]],[[1.136,-.91,-.008],[1.136,.91,-.008]],[[-.933,.983,.028],[-.933,-.983,.028]],[[1.062,.981,.08],[-.8,.981,.08]],[[-.931,.981,.08],[-.931,-.981,.08]],[[-.8,-.981,.08],[1.062,-.981,.08]],[[1.133,-.91,.08],[1.133,.91,.08]],[[-.8,.952,.064],[1.062,.952,.064]],[[-.902,-.952,.064],[-.902,.952,.064]],[[1.062,-.952,.064],[-.8,-.952,.064]],[[1.104,.91,.064],[1.104,-.91,.064]],[[1.062,.953,.083],[-.8,.953,.083]],[[-.903,.953,.083],[-.903,-.953,.083]],[[-.8,-.953,.083],[1.062,-.953,.083]],[[1.105,-.91,.083],[1.105,.91,.083]],[[1.062,.98,-.077],[-.955,.98,-.077]],[[-.955,-.98,-.077],[1.062,-.98,-.077]],[[1.132,-.91,-.077],[1.132,.91,-.077]],[[1.062,.984,-.02],[-.941,.984,-.02]],[[-.941,-.984,-.02],[1.062,-.984,-.02]],[[1.136,-.91,-.02],[1.136,.91,-.02]],[[1.062,.976,-.013],[-.941,.976,-.013]],[[-.941,-.976,-.013],[1.062,-.976,-.013]],[[1.128,.06,-.013],[1.128,.91,-.013]],[[1.128,-.91,-.013],[1.128,-.06,-.013]],[[1.062,.976,.02],[-.941,.976,.02]],[[-.941,-.976,.02],[1.062,-.976,.02]],[[1.128,-.91,.02],[1.128,.91,.02]],[[1.062,.955,.024],[-.955,.955,.024]],[[-.955,-.955,.024],[1.062,-.955,.024]],[[1.107,-.91,.024],[1.107,.91,.024]],[[1.116,-.91,-.066],[1.116,.91,-.066]],[[-.953,.969,-.081],[1.062,.969,-.081]],[[1.062,-.969,-.081],[-.953,-.969,-.081]],[[1.121,.91,-.081],[1.121,-.91,-.081]],[[1.062,.964,-.061],[-.941,.964,-.061]],[[-.941,-.964,-.061],[1.062,-.964,-.061]],[[1.113,-.901,-.072],[1.113,.901,-.072]],[[-.952,.968,-.08],[1.042,.968,-.08]],[[1.042,-.968,-.08],[-.952,-.968,-.08]],[[1.113,.901,-.075],[1.113,-.901,-.075]],[[1.042,.967,-.081],[-.953,.967,-.081]],[[-.953,-.967,-.081],[1.042,-.967,-.081]],[[1.108,-.901,-.081],[1.108,.901,-.081]],[[1.113,-.901,-.076],[1.113,.901,-.076]],[[1.113,-.901,-.066],[1.113,.901,-.066]],[[1.108,-.901,-.061],[1.108,.901,-.061]],[[-1.124,.91,-.081],[-1.124,-.91,-.081]],[[-.953,.972,.089],[-.953,-.972,.089]],[[-1.124,-.91,.089],[-1.124,.91,.089]],[[-.941,.963,-.061],[-.941,-.963,-.061]],[[-1.113,.963,-.061],[-.941,.963,-.061]],[[-1.115,-.961,-.061],[-1.115,.961,-.061]],[[-.941,-.963,-.061],[-1.113,-.963,-.061]],[[-1.115,.961,.069],[-1.115,-.961,.069]],[[-.941,-.963,.069],[-.941,.963,.069]],[[-.941,-.964,-.061],[-.941,.964,-.061]],[[-1.136,.91,-.069],[-1.136,-.91,-.069]],[[-1.136,.91,.077],[-1.136,-.91,.077]],[[-.941,-.984,.077],[-.941,.984,.077]]]},yo=[];function Wo(e,o,t=!1,n=!1){e.forEach((a,i)=>{yo.push({from:a,to:e[(i+1)%e.length],start:o+i/e.length*.13,detail:t,icon:n})})}function Oo(e,o,t,n,a,i,l=!1,v=!1){const c=Array.from({length:a},(d,m)=>{const b=m/a*Math.PI*2;return[e+t*Math.cos(b),o+t*Math.sin(b),n]});Wo(c,i,l,v)}Wo(Bo.lid,0,!1,!0);Wo(Bo.rear,.12);Wo(Bo.spine,.24,!1,!0);const Wl=[[[-1.071,.991,.088],[-1.065,.984,-.081],!1],[[-1.071,-.991,.088],[-1.065,-.984,-.081],!1],[[-1.136,.91,.077],[-1.136,.91,-.081],!1],[[-1.136,-.91,.077],[-1.136,-.91,-.081],!1],[[-.888,.992,.088],[-.941,.984,-.081],!0],[[-.888,-.992,.088],[-.941,-.984,-.081],!0],[[1.067,.984,.088],[1.062,.984,-.081],!1],[[1.067,-.984,.088],[1.062,-.984,-.081],!1],[[1.136,.915,.088],[1.136,.91,-.081],!1],[[1.136,-.915,.088],[1.136,-.91,-.081],!1],[[-1.136,-.91,-.028],[-1.136,.91,-.028],!0],[[-1.136,-.91,.024],[-1.136,.91,.024],!0],[[-1.136,-.91,.077],[-1.136,.91,.077],!1],[[-1.136,-.91,-.081],[-1.136,.91,-.081],!1]];for(const[e,[o,t,n]]of Wl.entries())yo.push({from:o,to:t,start:.22+e%6*.025,detail:n});const Ha=14;for(let e=1;e<Ha;e++){const o=-.91+e/Ha*1.82;yo.push({from:[-1.136,o,.077],to:[-1.136,o,-.081],start:.34+e%7*.022,detail:!0})}for(const[e,[o,t]]of Bo.bevels.entries())yo.push({from:o,to:t,start:.28+e%9*.036,detail:!0});for(const e of Bo.pockets)Wo(e,.62,!0);const Qt=.115,xo=-.0389;Oo(Qt,0,.937,-.06,56,.25,!0);Oo(Qt,0,.916,xo,56,.31,!1,!0);Oo(Qt,0,.87,xo,56,.37);Oo(Qt,0,.115,xo,24,.45,!1,!0);Oo(Qt,0,.24,xo,24,.49,!0);const qa=56;for(let e=0;e<qa;e++){const o=e/qa*Math.PI*2,t=Math.cos(o),n=Math.sin(o);yo.push({from:[Qt+.25*t,.25*n,xo],to:[Qt+.87*t,.87*n,xo],start:.55+e%8*.027,detail:!0,icon:e%7===0})}function Ol(e,o){const t=o===null?0:Math.min(1,Math.max(0,(e-o)/350)),n=t*t*(3-2*t),a=(o??e)/3100;return{spin:a+(Math.round(a)-a)*n,draft:Math.min(1,e/1650),lift:n}}function Ka(e,{width:o,height:t,sceneWidth:n,pixelRatio:a,dockY:i},{spin:l,draft:v,lift:c,theme:d}){const m=e.canvas,b=Math.round(o*a),w=Math.round(t*a);(m.width!==b||m.height!==w)&&(m.width=b,m.height=w),e.setTransform(a,0,0,a,0,0),e.clearRect(0,0,o,t);const k=Math.min(n,t)*.125*(1-c)+11*c,f=o/2,p=t*.49*(1-c)+i*c,T=l*Math.PI*2,u=.24*(1-c),C=Math.cos(T),D=Math.sin(T),E=Math.cos(u),_=Math.sin(u);function A([F,U,K]){const P=-F*D+K*C,L=k/(1-(U*_+P*E)*.15);return[f+(F*C+K*D)*L,p-(U*E-P*_)*L]}e.strokeStyle=d==="light"?"#12151a":"#f0f4ff",e.lineWidth=1.35-.45*c;const h=new Path2D,g=new Path2D,x=new Path2D,S=new Path2D;for(const{from:F,to:U,start:K,detail:P,icon:L}of yo){const N=Math.min(1,(v-K)/.2);if(N<=0)continue;const G=1-(1-N)**3,[Y,H]=A(F),[B,z]=A(U),V=P?L?S:g:L?x:h;V.moveTo(Y,H),V.lineTo(Y+(B-Y)*G,H+(z-H)*G)}const j=(1-c)**2;e.globalAlpha=.46*j,e.stroke(g),e.globalAlpha=.46+.13*c,e.stroke(S),e.globalAlpha=.97*j,e.stroke(h),e.globalAlpha=.97,e.stroke(x),e.globalAlpha=1}function ir(e,o,t,n,a){const i=document.createElement("canvas");i.width=Math.max(1,Math.round(o*n)),i.height=Math.max(1,Math.round(t*n));const l=i.getContext("2d");return a&&(l.fillStyle=a,l.fillRect(0,0,i.width,i.height)),l.drawImage(e,0,0,i.width,i.height),i}function Vn(e,o,t,n,a,i,l,v,c){const d=Fo.find(b=>b.name==="Flux Ring Ripple");if(!d)return;const m={ctx:e,from:o,to:t,width:n,height:a,dpr:i,x:l,y:v,start:c,roundedFrom:o,roundedTo:t,cells:[],cellSize:32,speed:1,maxDistance:Math.hypot(Math.max(l,n-l),Math.max(v,a-v)),firstFrame:!0,done:new Uint8Array(0)};return b=>{const w=d.draw(m,b);return m.firstFrame=!1,w}}let Pt=0,St=null,Et=0,or,mo=!1;function Xn(){return mo}function ho(e){document.documentElement.dataset.theme=e,document.querySelector("#site-favicon")?.setAttribute("href",`/favicon-${e}.svg`);const o=document.querySelector('meta[name="theme-color"]');o&&o.setAttribute("content",e==="light"?"#ffffff":"#000000"),window.dispatchEvent(new CustomEvent("disc-dom-theme",{detail:e}))}async function Gl(e,o,t,n){const a=document.documentElement,i=256,l=Math.max(1,Math.round(i*innerHeight/innerWidth)),v=document.createElement("canvas");v.width=i,v.height=l;const c=v.getContext("2d"),d=ir(v,i,l,1,"#000"),m=ir(v,i,l,1,"#fff");a.classList.add("theme-page-reveal");const b=document.startViewTransition(()=>{n===Pt&&t()});or=b;try{if(await b.ready,n!==Pt)return;const w=performance.now(),k=Vn(c,d,m,i,l,1,e*i/innerWidth,o*l/innerHeight,w);for(;k&&n===Pt&&!k(performance.now());)a.style.setProperty("--theme-wave-mask",`url(${v.toDataURL()})`),await rr()}catch{}finally{b.skipTransition(),or===b&&(or=void 0,a.classList.remove("theme-page-reveal"),a.style.removeProperty("--theme-wave-mask"))}}function rr(){return new Promise(e=>requestAnimationFrame(()=>e()))}async function $l({originX:e,originY:o,nextTheme:t,switchTheme:n}){const a=++Pt;if(or?.skipTransition(),window.matchMedia("(prefers-reduced-motion: reduce)").matches){Et&&(cancelAnimationFrame(Et),Et=0),St?.remove(),St=null,mo=!1,document.documentElement.classList.remove("is-theme-rippling"),ho(t),n();return}const l=document.querySelector("#case-stage canvas"),v=Fo.find(_=>_.name==="Flux Ring Ripple"),c=!l||!!document.querySelector(".ad-d2-scroll[data-reading]"),d=!!document.querySelector(".af-footer-section");if(v&&(c||d||document.querySelector(".ad-d2-scroll"))&&typeof document.startViewTransition=="function"){St?.remove(),St=null,mo=!1,document.documentElement.classList.remove("is-theme-rippling"),await Gl(e,o,()=>{ho(t),ea.flushSync(n)},a);return}if(!v){ho(t),n();return}const m=window.innerWidth,b=window.innerHeight,w=Math.min(window.devicePixelRatio||1,2),f=(t==="light"?"dark":"light")==="light"?"#ffffff":"#000000";if(!St&&(document.documentElement.classList.add("is-theme-rippling"),await new Promise(_=>window.setTimeout(_,160)),a!==Pt))return;const p=document.createElement("canvas"),u=ir(c?p:St??l,m,b,w,c?"#000":St?void 0:f);Et&&(cancelAnimationFrame(Et),Et=0),St?.remove(),St=null;const C=document.createElement("canvas");C.setAttribute("aria-hidden","true"),C.width=u.width,C.height=u.height,Object.assign(C.style,{position:c?"fixed":"absolute",inset:"0",width:`${m}px`,height:`${b}px`,pointerEvents:"none",zIndex:c?"9999":"1",mixBlendMode:c?"difference":"normal"});const D=C.getContext("2d");D.setTransform(w,0,0,w,0,0),D.drawImage(u,0,0,m,b),(c?document.body:l.parentElement??document.body).appendChild(C),St=C,document.documentElement.classList.add("is-theme-rippling");try{if(mo=!0,ea.flushSync(()=>{n()}),await rr(),a!==Pt||(await rr(),a!==Pt)||(await rr(),a!==Pt))return;const A=ir(c?p:l,m,b,w,c?"#fff":t==="light"?"#ffffff":"#000000"),h=performance.now(),g=Vn(D,u,A,m,b,w,Math.min(Math.max(e,0),m),Math.min(Math.max(o,0),b),h);if(!g)return;let x=!1;await new Promise(S=>{const j=F=>{if(a!==Pt){S();return}const U=Math.min(Math.max((F-h)/1420,0),1),K=U<.5?4*U*U*U:1-Math.pow(-2*U+2,3)/2;if(!x&&K>=.4&&(x=!0,mo=!1,ho(t),c&&(C.style.filter="invert(1)")),g(F)){Et=0,S();return}Et=requestAnimationFrame(j)};Et=requestAnimationFrame(j)})}finally{a===Pt&&(mo=!1,ho(t),C.remove(),document.documentElement.classList.remove("is-theme-rippling"),St===C&&(St=null),Et=0)}}const Yn=2e3,fo=[{percent:0,earliest:0},{percent:12,earliest:420},{percent:34,earliest:820},{percent:75,earliest:1320},{percent:100,earliest:Yn}];function Yr(e){const o=getComputedStyle(e),t=parseFloat(o.getPropertyValue("--stage-topbar-inset"))+parseFloat(o.getPropertyValue("--control-height"))/2;return{width:e.clientWidth,height:e.clientHeight,sceneWidth:e.parentElement.clientWidth,pixelRatio:Math.min(window.devicePixelRatio||1,1.5),dockY:t}}const Vl=["Modeling jewel frame","Drafting 120mm optical mesh","Calibrating bevel topology","Preparing the stage"];function Hn({styleVariant:e,parked:o,theme:t,replayKey:n,onHome:a,sceneReadyRef:i,onRevealStart:l,onDone:v}){const{active:c,progress:d}=Ji(),m=s.useRef(c),b=s.useRef(d);m.current=c,b.current=d;const[w,k]=s.useState(0),[f,p]=s.useState(!1),[T,u]=s.useState(0),C=s.useRef(null),[D,E]=s.useState(()=>document.documentElement.dataset.theme==="light"?"light":t),_=s.useRef(null);s.useEffect(()=>{_.current?.postMessage({type:"theme",theme:D})},[D]);const A=s.useRef(D);A.current=D,s.useEffect(()=>{Xn()||E(t)},[t]),s.useEffect(()=>{const g=x=>{const S=x.detail;(S==="dark"||S==="light")&&E(S)};return window.addEventListener("disc-dom-theme",g),()=>window.removeEventListener("disc-dom-theme",g)},[]),s.useEffect(()=>{if(!o)return;const g=C.current,x=g?.getContext("2d");if(!g||!x)return;const S=()=>Ka(x,Yr(g),{spin:0,draft:1,lift:1,theme:D});return S(),window.addEventListener("resize",S),()=>window.removeEventListener("resize",S)},[o,D]),s.useEffect(()=>{if(o)return;k(0),p(!1),u(0);const g=C.current,x=g?.getContext("2d"),S=window.matchMedia("(prefers-reduced-motion: reduce)").matches,j=S?0:350,F=performance.now();let U=null,K=0,P=!1,L=g&&Yr(g),N;const G=()=>{_.current?.terminate(),_.current=null,N?.remove(),P=!1,g&&(g.style.visibility="")};if(g&&L&&!S&&typeof Worker<"u"&&typeof g.transferControlToOffscreen=="function")try{N=g.cloneNode(!1),N.width=Math.round(L.width*L.pixelRatio),N.height=Math.round(L.height*L.pixelRatio),g.after(N);const z=new Worker(new URL("/assets/loaderWire.worker-B2q2qrjI.js",import.meta.url),{type:"module"});_.current=z,z.onerror=G,z.onmessage=()=>{P=!0,g.style.visibility="hidden"};const V=N.transferControlToOffscreen();z.postMessage({type:"start",canvas:V,view:L,start:performance.timeOrigin+F,theme:A.current},[V])}catch{G()}const Y=()=>{if(!g)return;const z=Yr(g);L&&z.width===L.width&&z.height===L.height&&z.sceneWidth===L.sceneWidth&&z.pixelRatio===L.pixelRatio&&z.dockY===L.dockY||(L=z,_.current?.postMessage({type:"resize",view:L}))},H=new ResizeObserver(Y);g&&H.observe(g),window.addEventListener("resize",Y);const B=z=>{const V=z-F;if(U===null){const ie=V>=1680?3:V>=1120?2:V>=610?1:0;u(ie);const ce=!m.current&&i?.current!==!1,q=ce&&V>=Yn,_e=ce?100:b.current;k(ze=>{let Ne=ze;for(;Ne<fo.length-2;){const we=fo[Ne+1];if(V<we.earliest||_e<we.percent)break;Ne+=1}return q?fo.length-1:Ne}),q&&(U=z,_.current?.postMessage({type:"leave",at:V}),p(!0),l())}if(U!==null&&z-U>=j){v();return}if(!P&&x&&L){const ie=S?{spin:0,draft:1,lift:0}:Ol(V,U===null?null:U-F);Ka(x,L,{...ie,theme:A.current})}K=requestAnimationFrame(B)};return K=requestAnimationFrame(B),()=>{H.disconnect(),window.removeEventListener("resize",Y),G(),cancelAnimationFrame(K)}},[o,e,n,i,l,v]);const h=fo[w].percent;return r.jsxs("div",{className:`cd-loader style-${e}${o?" parked":f?" leaving":""}`,role:o?void 0:"status","aria-live":o?void 0:"polite","aria-label":o?void 0:`Loading disc archive ${h}%`,children:[r.jsx("canvas",{ref:C,className:"cd-loader-wire","aria-hidden":"true"}),o&&r.jsx("button",{type:"button",className:"cd-loader-home","aria-label":"DISC™ home",onClick:a}),r.jsxs("div",{className:"cd-loader-chrome",children:[r.jsx("div",{className:"cd-loader-count","aria-hidden":"true",children:r.jsxs("div",{className:`cd-count-reels${h===100?" wide":""}`,children:[[0,1,2].map(g=>r.jsx("span",{className:"cd-count-window",children:r.jsx("span",{className:"cd-count-track",style:{transform:`translateY(${-w}em)`,transitionDelay:`${g*35}ms`},children:fo.map(({percent:x})=>r.jsx("span",{className:"cd-count-row",children:x?String(x).padStart(3," ")[g]:""},x))})},g)),r.jsx("span",{className:"cd-count-window cd-count-suffix",children:r.jsx("span",{className:"cd-count-track",style:{transform:`translateY(${-w}em)`,transitionDelay:"70ms"},children:fo.map(({percent:g})=>r.jsx("span",{className:"cd-count-row",children:r.jsx("span",{className:"cd-count-unit",children:g?"%":""})},g))})})]})}),r.jsx("div",{className:"cd-loader-bottom","aria-hidden":"true",children:r.jsx("div",{className:"cd-loader-status",children:r.jsx("div",{className:"cd-loader-message",children:Vl.map((g,x)=>r.jsx("span",{className:x===T?"active":void 0,children:g},g))})})})]})]})}const Xl="https://x.com/yixiang6688",Za="yix2614@gmail.com";function Yl({onClose:e}){return r.jsx("div",{className:"dscl-backdrop archive-glass",role:"dialog","aria-modal":"true","aria-owns":"disclaimer-close","aria-label":"Project Disclaimer",onClick:o=>{o.target instanceof Element&&!o.target.closest("a")&&!window.getSelection()?.toString()&&e()},children:r.jsxs("div",{className:"dscl-sheet",children:[r.jsx("div",{className:"dscl-stage",children:r.jsxs("div",{className:"dscl-v1","aria-label":"Disclaimer manifesto",children:[r.jsxs("div",{className:"dscl-row",children:[r.jsx("span",{className:"dscl-word",children:"An independent"}),r.jsx("span",{className:"dscl-disc","aria-hidden":"true",children:r.jsx("img",{src:Nt("plastic-tide-disc"),alt:"",loading:"eager",decoding:"async"})}),r.jsx("span",{className:"dscl-word",children:"compact disc"}),r.jsx("span",{className:"dscl-serif",children:"archive"}),r.jsx("span",{className:"dscl-word",children:"and a"})]}),r.jsxs("div",{className:"dscl-row",children:[r.jsx("span",{className:"dscl-word",children:"personal"}),r.jsx("span",{className:"dscl-serif",children:"WebGL"}),r.jsx("span",{className:"dscl-word",children:"study of light and"})]}),r.jsxs("div",{className:"dscl-row",children:[r.jsxs("span",{className:"dscl-cover-fan","aria-hidden":"true",children:[r.jsx("img",{className:"fan-a",src:Nt("kid-b-cover"),alt:"",loading:"eager",decoding:"async"}),r.jsx("img",{className:"fan-b",src:Nt("ok-transmitter-cover"),alt:"",loading:"eager",decoding:"async"})]}),r.jsx("span",{className:"dscl-serif",children:"AI-generated artwork."}),r.jsx("span",{className:"dscl-word",children:"Sixteen fictional releases"})]}),r.jsxs("div",{className:"dscl-row",children:[r.jsx("span",{className:"dscl-word",children:"inspired by"}),r.jsx("span",{className:"dscl-serif",children:"Radiohead"}),r.jsx("span",{className:"dscl-word",children:"&"}),r.jsx("span",{className:"dscl-serif",children:"Gorillaz."}),r.jsx("span",{className:"dscl-sleeve","aria-hidden":"true",children:r.jsx("img",{src:Nt("the-bent-strings-cover"),alt:"",loading:"eager",decoding:"async"})})]}),r.jsxs("div",{className:"dscl-row",children:[r.jsx("span",{className:"dscl-word",children:"A non-commercial"}),r.jsx("span",{className:"dscl-serif",children:"portfolio project"})]}),r.jsxs("div",{className:"dscl-row",children:[r.jsx("span",{className:"dscl-disc is-slow","aria-hidden":"true",children:r.jsx("img",{src:Nt("demon-nights-disc"),alt:"",loading:"eager",decoding:"async"})}),r.jsx("span",{className:"dscl-word",children:"with no official affiliation."})]})]})}),r.jsxs("footer",{className:"dscl-foot",children:[r.jsxs("p",{className:"dscl-legal",children:["Art direction and AI-assisted cover design by"," ",r.jsx("a",{className:"dscl-inline-link",href:Xl,target:"_blank",rel:"noreferrer",children:"Yi Xiang ↗"})," ","for the fictional acts Dialsilt and Murkrelay. DISC™ is unaffiliated with Radiohead, Gorillaz and their labels. Each release credits its third-party imagery.",r.jsx("br",{}),"Audio · ",r.jsx("a",{className:"dscl-inline-link",href:"https://opengameart.org/content/across-the-stars",children:"Across the Stars"})," by Indieteur · ",r.jsx("a",{className:"dscl-inline-link",href:"/audio/wsos/LICENSES.json",children:"7 tracks by WSOS Team"})," · ",r.jsx("a",{className:"dscl-inline-link",href:"https://creativecommons.org/publicdomain/zero/1.0/",children:"CC0 1.0"}),".",r.jsx("br",{}),"Motion reference · ",r.jsx("a",{className:"dscl-inline-link",href:"https://github.com/m1ckc3s/ripple",target:"_blank",rel:"noreferrer",children:"Ripple by m1ckc3s ↗"}),". "," ",r.jsx("a",{className:"dscl-inline-link",href:"/third-party-notices.txt",children:"Software licenses ↗"})]}),r.jsxs("a",{className:"dscl-contact",href:`mailto:${Za}`,children:[Za," ↗"]})]})]})})}const Hl=540,ql=80,Kl=920,Ja=420;function Zl(e){const o=1-e;return 1-o*o}function Qa(e){return e*e}function Jl({onBeginKvReveal:e,onComplete:o}){const t=s.useId().replace(/:/g,""),[n,a]=s.useState(!1),i=s.useRef([null,null]),l=s.useRef([null,null]),v=s.useRef([null,null]),c=s.useRef(0),d=s.useRef(!1),m=s.useRef(!1),b=s.useRef(!1),w=s.useRef(0),k=s.useRef([]),f=s.useCallback(()=>{if(d.current)return;d.current=!0,w.current=performance.now(),a(!0);const p=window.setTimeout(()=>{m.current||(m.current=!0,e())},90);k.current.push(p)},[e]);return s.useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){m.current||(m.current=!0,e()),b.current||(b.current=!0,o());return}const u=window.matchMedia("(pointer: coarse)").matches?7:13,C=(h,g,x,S,j)=>{const F=i.current[h],U=l.current[h],K=v.current[h];U&&U.setAttribute("stdDeviation",g.toFixed(3)),K&&K.setAttribute("values",`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${x.toFixed(3)} ${S.toFixed(3)}`),F&&(F.style.filter=j?`url(#intro-goo-${t}-${h})`:"")};for(let h=0;h<2;h++)C(h,u,20,-8,!0);const D=performance.now(),E=window.setTimeout(f,Kl);k.current.push(E);const _=h=>{if(d.current){const g=h-w.current,x=Math.min(1,g/Ja),S=Qa(x),j=u*S,F=1+19*S,U=0+-8*S;for(let K=0;K<2;K++)C(K,j,F,U,!0);x<1?c.current=requestAnimationFrame(_):(c.current=0,b.current||(b.current=!0,o()))}else{let g=!1;for(let x=0;x<2;x++){const S=h-D-x*ql;if(S<=0){g=!0;continue}const j=Math.min(1,S/Hl);if(j>=1){C(x,0,1,0,!1);continue}g=!0;const F=Zl(j),U=u*(1-F),K=20+-19*F,P=-8+8*F;C(x,U,K,P,!0)}g?c.current=requestAnimationFrame(_):c.current=0}};c.current=requestAnimationFrame(_);const A=h=>{(h.key==="Escape"||h.key===" "||h.key==="Enter")&&(h.preventDefault(),f())};return window.addEventListener("keydown",A),()=>{window.removeEventListener("keydown",A),c.current&&cancelAnimationFrame(c.current),k.current.forEach(h=>window.clearTimeout(h)),k.current=[]}},[t,f,e,o]),s.useEffect(()=>{if(!n||c.current)return;const T=window.matchMedia("(pointer: coarse)").matches?7:13,u=C=>{const D=C-w.current,E=Math.min(1,D/Ja),_=Qa(E),A=T*_,h=1+19*_,g=-8*_;for(let x=0;x<2;x++){const S=i.current[x],j=l.current[x],F=v.current[x];j&&j.setAttribute("stdDeviation",A.toFixed(3)),F&&F.setAttribute("values",`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${h.toFixed(3)} ${g.toFixed(3)}`),S&&(S.style.filter=`url(#intro-goo-${t}-${x})`)}E<1?c.current=requestAnimationFrame(u):(c.current=0,b.current||(b.current=!0,o()))};c.current=requestAnimationFrame(u)},[n,t,o]),r.jsxs("div",{className:n?"intro-card is-exiting":"intro-card",role:"status","aria-live":"polite",onClick:f,children:[r.jsx("svg",{className:"intro-goo-defs",width:"0",height:"0","aria-hidden":"true",focusable:"false",children:r.jsx("defs",{children:[0,1].map(p=>r.jsxs("filter",{id:`intro-goo-${t}-${p}`,x:"-15%",y:"-30%",width:"130%",height:"160%",colorInterpolationFilters:"sRGB",children:[r.jsx("feGaussianBlur",{ref:T=>{l.current[p]=T},in:"SourceGraphic",stdDeviation:"0",result:"blur"}),r.jsx("feColorMatrix",{ref:T=>{v.current[p]=T},in:"blur",mode:"matrix",values:"1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"})]},p))})}),r.jsxs("h1",{className:"intro-headline",lang:"en",children:[r.jsxs("span",{ref:p=>{i.current[0]=p},className:"intro-line",children:["Your ",r.jsx("em",{className:"intro-serif",children:"music collection,"})]}),r.jsxs("span",{ref:p=>{i.current[1]=p},className:"intro-line",children:["one ",r.jsx("em",{className:"intro-serif",children:"disc"})," at a time."]})]})]})}const Hr=new URLSearchParams(window.location.search).get("material")!=="custom",Ql="/models/cd-jewel-case.glb",Po={color:"#fcfbf7",ior:1.59,transmission:1,roughness:.026,attenuationColor:"#faf6ec",attenuationDistance:12,clearcoat:.72,clearcoatRoughness:.036,envMapIntensity:1.9},en={clearcoat:.14,specularIntensity:.46},tn=.004,on=.011,rn=.99;function Do(e,o){return new fe({...Po,roughness:e,thickness:o})}function qr(e,o,t){if(!(e instanceof fe))return;const n=e.onBeforeCompile,a=e.customProgramCacheKey;return e.onBeforeCompile=(i,l)=>{n.call(e,i,l),t&&(i.uniforms.uCyclesBaked={value:t}),i.vertexShader=`
      varying vec3 polyLocalPos;
      ${t?"varying vec2 vPolyCyclesUv;":""}
      ${i.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        polyLocalPos = position;
        ${t?"vPolyCyclesUv = uv;":""}
      `)}
    `,i.fragmentShader=`
      varying vec3 polyLocalPos;
      ${t?`varying vec2 vPolyCyclesUv;
uniform sampler2D uCyclesBaked;`:""}
      ${i.fragmentShader.replace("#include <lights_physical_fragment>",`
        #include <lights_physical_fragment>
        float polyFacing = abs(dot(normal, normalize(vViewPosition)));
        #ifdef USE_IRIDESCENCE
          material.iridescence *= 1.0 - smoothstep(0.32, 0.82, polyFacing);
        #endif
      `).replace("#include <opaque_fragment>",`
        vec3 polyWorldNorm = normalize(inverseTransformDirection(normal, viewMatrix));
        float polyKeyMask = smoothstep(-0.35, 0.75, dot(polyWorldNorm, normalize(vec3(-0.55, 0.72, 0.42))));
        float polyDir = mix(0.55, 1.0, polyKeyMask);
        float polyEdge = 1.0 - smoothstep(0.32, 0.84, polyFacing);
        float polyTightRim = pow(max(0.0, 1.0 - polyFacing), 3.8);
        float polySpec = max(totalSpecular.r, max(totalSpecular.g, totalSpecular.b));
        ${t?`
          vec3 polyCyc = texture2D(uCyclesBaked, vPolyCyclesUv).rgb;
          float polyThick = clamp(polyCyc.r, 0.0, 1.0);
          float polyAO = clamp(polyCyc.g, 0.0, 1.0);
          float polyCurv = clamp(polyCyc.b, 0.0, 1.0);
        `:`
          float polyThick = 0.35;
          float polyAO = 1.0;
          float polyCurv = 0.5;
        `}

        // Subtle, uneven vintage UV yellowing concentrated in Cycles-measured thick rims, spine hinge & corners.
        float uvRaw = 0.50 + 0.34 * sin(polyLocalPos.x * 2.9 + polyLocalPos.y * 2.1 + 0.6)
                           + 0.28 * cos(polyLocalPos.y * 4.8 - polyLocalPos.z * 3.9 + 1.7)
                           + 0.16 * sin((polyLocalPos.x - polyLocalPos.y) * 6.9);
        float uvPatch = smoothstep(0.20, 0.92, uvRaw);
        float hingeBias = smoothstep(0.20, -1.08, polyLocalPos.x);
        float rimBias = smoothstep(0.55, 1.02, max(abs(polyLocalPos.x) / 1.12, abs(polyLocalPos.y) / 0.96));
        float edgeYellow = clamp((0.12 + 0.52 * polyThick + 0.45 * rimBias + 0.42 * hingeBias) * (0.20 + 0.90 * uvPatch), 0.0, 1.0);
        // Physical TIR dark-wall contrast + Cycles multi-bounce dark micro-crevices + thickness Beer-Lambert absorption!
        float polyCrispGlint = smoothstep(0.06, 0.48, polySpec);
        float polyCrevice = mix(0.26, 1.0, smoothstep(0.05, 0.82, polyAO));
        float polyTirDark = mix(1.0, 0.44, polyEdge * (0.35 + 0.65 * polyThick) * (1.0 - smoothstep(0.02, 0.22, polySpec)));
        outgoingLight *= polyCrevice * polyTirDark * mix(vec3(1.0), vec3(1.0, 0.91, 0.70), edgeYellow * (0.38 + 0.35 * polyThick));

        // Luminous beveled rim highlights focused onto true molded edges (polyCurv) + restrained warm edge glow.
        float bevelFocus = 0.42 + 0.58 * polyCurv;
        vec3 bevelCol = mix(vec3(0.97, 0.98, 1.0), vec3(0.98, 0.90, 0.66), edgeYellow * 0.56);
        outgoingLight += bevelCol * polyDir * (0.38 * polyCrispGlint * bevelFocus + 0.14 * polyTightRim * smoothstep(0.02, 0.18, polySpec));
        outgoingLight += vec3(0.95, 0.85, 0.58) * (0.042 * polyDir * polyEdge * edgeYellow * polyThick);
        #ifdef USE_IRIDESCENCE
          float phase = 1.6 + polyFacing * 8.4 + normal.x * 1.6;
          vec3 spectrum = .53 + .47 * cos(phase + vec3(0.0, 2.0944, 4.1888));
          outgoingLight += spectrum * (.13 * polyDir * polyEdge * polyCrispGlint);
        #endif
        #include <opaque_fragment>
      `)}
    `},e.customProgramCacheKey=()=>`polystyrene-edge-optics-cycles-v11-${o}`,e.needsUpdate=!0,()=>{e.onBeforeCompile=n,e.customProgramCacheKey=a,e.needsUpdate=!0}}function Qo(e,o,t,n=!1){const a=e.onBeforeCompile;return e.onBeforeCompile=(i,l)=>{a.call(e,i,l),i.uniforms.agingPack={value:o},i.uniforms.agingNormal={value:t},i.uniforms.rearWear={value:n?1:0},i.vertexShader=`
      varying vec3 surfacePosition;
      varying vec3 surfaceTangentX;
      varying vec3 surfaceTangentZ;
      ${i.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        surfacePosition = position;
        surfaceTangentX = normalize(normalMatrix * vec3(1., 0., 0.));
        surfaceTangentZ = normalize(normalMatrix * vec3(0., 0., 1.));
      `)}
    `,i.fragmentShader=`
      varying vec3 surfacePosition;
      varying vec3 surfaceTangentX;
      varying vec3 surfaceTangentZ;
      uniform sampler2D agingPack;
      uniform sampler2D agingNormal;
      uniform float rearWear;

      ${i.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        vec2 wearUV = (surfacePosition.xz - vec2(-.902, -.952)) / vec2(2.006, 1.904);
        float exterior = step(.075, surfacePosition.y);
        float wearWeight = mix(.55, 1.0, exterior);
        wearUV.x = mix(1. - wearUV.x, wearUV.x, exterior);
        if (rearWear > .5) {
          vec2 rearUV = (surfacePosition.xz + vec2(1.124, .972)) / vec2(2.237, 1.944);
          wearUV = vec2(rearUV.y, 1. - rearUV.x);
          wearWeight = .55 * step(surfacePosition.y, -.078);
        }
        vec2 clampedUV = clamp(wearUV, vec2(.002), vec2(.998));
        float uvEdge = min(min(clampedUV.x, 1.0 - clampedUV.x), min(clampedUV.y, 1.0 - clampedUV.y));
        vec3 aging = texture2D(agingPack, clampedUV).rgb;
        float shelfScuff = aging.r * wearWeight;
        float smudgeHaze = aging.g * wearWeight;
        float dustLayer = aging.b * wearWeight;
        float hingeDx = (clampedUV.x - 0.04) / 0.18;
        // High-contrast patchy UV yellowing: clean in some zones, distinctly warm aged-amber right up to oxidized edges/corners!
        float yellowRaw = 0.48 + 0.36 * sin(clampedUV.x * 4.8 + clampedUV.y * 3.6 + 0.7)
                               + 0.28 * cos(clampedUV.y * 7.2 - clampedUV.x * 4.4 + 2.1);
        float yellowPatch = smoothstep(0.18, 0.92, yellowRaw);
        float topExposure = smoothstep(0.45, 0.0, clampedUV.y) * 0.38;
        float cornerBias = smoothstep(0.28, 0.0, uvEdge) * 0.88;
        float vintagePatina = clamp(
          (0.04 + cornerBias + exp(-(hingeDx * hingeDx)) * 0.72 + topExposure)
          * (0.24 + 0.92 * yellowPatch) * (0.65 + 0.55 * smudgeHaze),
          0.0, 1.0
        ) * wearWeight;
        // Roughness modulation: crisp scratches, handling haze & dust motes.
        roughnessFactor = clamp(roughnessFactor + .32 * shelfScuff + .18 * smudgeHaze + .26 * dustLayer, .028, .76);
      `).replace("#include <clearcoat_normal_fragment_maps>",`
        #include <clearcoat_normal_fragment_maps>
        #ifdef USE_CLEARCOAT
          // Perturb ONLY clearcoatNormal with the 2K subpixel scratch + dust normal map so cover art stays crisp!
          vec3 nMap = texture2D(agingNormal, clampedUV).xyz * 2. - 1.;
          float flipX = rearWear > .5 ? 1. : mix(-1., 1., exterior);
          clearcoatNormal = normalize(clearcoatNormal + (surfaceTangentX * (nMap.x * flipX) + surfaceTangentZ * nMap.y) * (.22 * wearWeight));
        #endif
      `).replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        // Balanced lived-in plastic optics: clearly legible fine scratches + uneven edge yellowing + clean dust.
        vec3 viewDirW = normalize(vViewPosition);
        vec3 worldNormalW = normalize(inverseTransformDirection(normal, viewMatrix));
        vec3 reflected = reflect(-viewDirW, normal);
        vec3 worldReflection = normalize(inverseTransformDirection(reflected, viewMatrix));
        float overhead = smoothstep(.24, .95, dot(worldReflection, normalize(vec3(-.35, .74, .58))));
        float keyRim = smoothstep(.44, .97, dot(worldReflection, normalize(vec3(-.80, .52, .30))));
        float grazing = pow(max(0., 1. - abs(dot(normal, viewDirW))), 2.8);
        float specPeakGate = max(overhead, keyRim);
        // Clearly legible delicate hairline scratches straight-on, flaring crisply brighter when tilted into key light!
        float scratchGate = .34 + .62 * (specPeakGate * specPeakGate) + .38 * grazing;
        float dustKey = smoothstep(-.35, .82, dot(worldNormalW, normalize(vec3(-.48, .66, .58))));
        float dustGate = .22 + .40 * dustKey + .28 * grazing;
        float dustSpeck = smoothstep(.28, .86, dustLayer);
        vec3 agedTint = mix(vec3(.94, .93, .90), vec3(.98, .91, .72), vintagePatina * .58);
        vec3 dustTint = vec3(.90, .88, .82);
        totalEmissiveRadiance += agedTint * scratchGate * (.42 * shelfScuff);
        totalEmissiveRadiance += dustTint * dustGate * (.026 * dustLayer + .14 * dustSpeck);
      `).replace("#include <opaque_fragment>",`
        float paneFacing = abs(dot(normal, normalize(vViewPosition)));
        float paneFresnel = pow(max(0., 1. - paneFacing), 3.4);
        // Subtle uneven UV-cream absorption across oxidized edges & patchy corners (natural vintage warmth, not orange).
        outgoingLight *= mix(vec3(1.0), vec3(1.0, 0.94, 0.78), vintagePatina * 0.48);
        // Delicate smoky plastic veil.
        float milkyVeil = clamp((0.012 + 0.072 * smudgeHaze + 0.026 * vintagePatina) * (0.65 + 0.35 * dustKey), 0.0, 0.12);
        vec3 milkyCol = mix(vec3(.095, .092, .085), vec3(.145, .130, .092), vintagePatina * .62);
        outgoingLight = mix(outgoingLight, max(outgoingLight, milkyCol), milkyVeil);
        vec3 patinaTint = mix(vec3(.93, .93, .93), vec3(.98, .90, .68), vintagePatina * .55);
        outgoingLight += patinaTint * (.048 * paneFresnel);
        #include <opaque_fragment>
      `)}
    `},e}const e0=oc.transmission_pars_fragment.replace("return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );",`vec2 lidTexel = 1.0 / max(vec2(1.0), vec2(textureSize(lidBackdrop, 0)));
  // Subtle physical optical diffusion through slightly worn 1.2mm polystyrene: ~0.65px clean -> ~2.15px over hazy smudges.
  float lidBlurPx = mix(0.65, 2.15, clamp((roughness - 0.026) * 3.2, 0.0, 1.0));
  vec2 lidOff = lidTexel * lidBlurPx;
  vec4 lt0 = texture2D(lidBackdrop, clamp(fragCoord.xy, vec2(0.001), vec2(0.999)));
  vec4 lt1 = texture2D(lidBackdrop, clamp(fragCoord.xy + vec2( lidOff.x,  lidOff.y), vec2(0.001), vec2(0.999)));
  vec4 lt2 = texture2D(lidBackdrop, clamp(fragCoord.xy + vec2(-lidOff.x,  lidOff.y), vec2(0.001), vec2(0.999)));
  vec4 lt3 = texture2D(lidBackdrop, clamp(fragCoord.xy + vec2( lidOff.x, -lidOff.y), vec2(0.001), vec2(0.999)));
  vec4 lt4 = texture2D(lidBackdrop, clamp(fragCoord.xy + vec2(-lidOff.x, -lidOff.y), vec2(0.001), vec2(0.999)));
  return lt0 * 0.36 + (lt1 + lt2 + lt3 + lt4) * 0.16;`);function Kr(e,o,t=!1){e.customProgramCacheKey=()=>t?"transmission-backdrop-wear-v11":"transmission-backdrop-v3";const n=e.onBeforeCompile;e.onBeforeCompile=(a,i)=>{n.call(e,a,i),a.uniforms.lidBackdrop={value:o},a.fragmentShader=a.fragmentShader.replace("#include <transmission_pars_fragment>",`uniform sampler2D lidBackdrop;
${e0}`)}}function t0({hintRef:e,lidPose:o,discId:t,coverId:n,artist:a,discTitle:i,animateEnter:l=!1,centerOnOpen:v=!0,active:c=!0,theme:d="dark",detailScrollRef:m,playerBoundsRef:b,isPlayingRef:w,onToggleLid:k}){const{scene:f,animations:p,materials:T}=Zt(Ql),u=T["Clear front lid glazing"],C=u instanceof fe?u.emissiveMap:null,D=n??t,E=jn(D),_=Tl(t,i,"hero",{styleId:D,artist:a}),[A,h,g]=Io(["/textures/case-aging-pack.jpg","/textures/case-aging-normal.jpg","/textures/case-cycles-baked.jpg"]);A.anisotropy=16,h.anisotropy=16,(g.flipY||g.colorSpace!==Jt||g.anisotropy!==8)&&(g.flipY=!1,g.colorSpace=Jt,g.anisotropy=8,g.needsUpdate=!0);const{camera:x,gl:S,invalidate:j,scene:F,size:U,viewport:K}=eo(),P=s.useRef(null),L=s.useRef(null),N=s.useRef(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches),G=s.useRef(l&&!N.current?0:1),Y=s.useRef(0),H=s.useRef(null),B=s.useRef(0),z=s.useMemo(()=>new Ft,[]),V=s.useMemo(()=>new Ft,[]),ie=s.useMemo(()=>{const Z=new Qi().setFromObject(f),de=new Ft;return Z.getSize(de),{x:Math.max(.1,de.x),y:Math.max(.1,de.y)}},[f]),ce=s.useRef(null),q=typeof window<"u"&&window.matchMedia("(pointer: coarse)").matches,_e=Math.min(K.dpr,q?1.5:2),ze=Math.min(K.dpr,q?1:1.25),Ne={type:aa,samples:0,minFilter:nr,magFilter:nr,generateMipmaps:!1},we=tr(Math.max(1,Math.round(U.width*_e)),Math.max(1,Math.round(U.height*_e)),Ne),ne=tr(Math.max(1,Math.round(U.width*ze)),Math.max(1,Math.round(U.height*ze)),Ne),te=tr(Math.max(1,Math.round(U.width*ze)),Math.max(1,Math.round(U.height*ze)),Ne),Qe=s.useRef(!1);s.useEffect(()=>{if(c||q||!Hr||Qe.current)return;const Z=()=>{if(Qe.current||S.getContext().isContextLost())return;const Le=new At(new un(.001,.001),new fe({transmission:1}));Le.frustumCulled=!1,Le.layers.set(31);const xe=x.layers.mask,ye=x.viewport,be=S.getRenderTarget();F.add(Le);try{x.layers.set(31),x.viewport=te.viewport,S.setRenderTarget(te),S.render(F,x),Qe.current=!0}finally{x.layers.mask=xe,x.viewport=ye,S.setRenderTarget(be),F.remove(Le),Le.geometry.dispose(),Le.material.dispose()}};let de;const Ae=window.setTimeout(()=>{typeof window.requestIdleCallback=="function"?de=window.requestIdleCallback(Z,{timeout:300}):Z()},420);return()=>{window.clearTimeout(Ae),de!==void 0&&window.cancelIdleCallback(de)}},[c,x,S,q,te,F]);const Mt=s.useMemo(()=>new wt,[]),Lt=s.useMemo(()=>new wt(0,0,0),[]),lt=s.useMemo(()=>new wt(5.2,5.2,5.2),[]),{model:Ye,mixer:Ge,actions:ft,materials:zt,glazingMeshes:dt,rearMeshes:Ke,trimMeshes:ot,lidEdgeMeshes:Ze,thickMeshes:et,frontGlazing:jt,rearGlazing:Tt,trim:mt,thickFront:ht,thickPreview:Ce}=s.useMemo(()=>{const Z=f.clone(!0),de=Z.getObjectByName("FrontLid"),Ae=new ec(Z),Le=p.map(le=>{const Je=Ae.clipAction(le).play();return Je.paused=!0,Je}),xe=Do(.048,.02);xe.transmission=.99;const ye=Do(.036,.01);ye.side=ar,Qo(ye,A,h,!0),Kr(ye,te.texture,!0);const be=Do(Po.roughness,tn);be.setValues(en),be.emissive.set(16777215),be.emissiveMap=C,be.emissiveIntensity=C?.62:0,Qo(be,A,h),Kr(be,we.texture,!0);const ut=Do(.045,.016),Te=Do(Po.roughness,on);Te.transmission=rn,Kr(Te,ne.texture);const Re=[],rt=[],pt=[],ke=[],ve=[],Be=new Map([["Clear rear shell glazing",ye],["Clear front lid glazing",be],["Clear spine and hinge glazing",Te]]);return Z.traverse(le=>{le instanceof At&&(Array.isArray(le.material)?le.material=le.material.map(Je=>Be.get(Je.name)??xe):le.material=Be.get(le.material.name)??xe,le.material===be&&rt.push(le),le.material===Te&&Re.push(le),le.material===ye&&pt.push(le),le.material===xe&&ke.push(le),le.renderOrder=le.material===be?3:le.material===Te?2:le.material===ye?0:1)}),de?.traverse(le=>{le instanceof At&&le.material===xe&&ve.push(le)}),{model:Z,mixer:Ae,actions:Le,materials:[be,ye,xe,Te,ut],glazingMeshes:rt,rearMeshes:pt,trimMeshes:ke,lidEdgeMeshes:ve,thickMeshes:Re,frontGlazing:be,rearGlazing:ye,trim:xe,thickFront:Te,thickPreview:ut}},[f,p,A,h,C,we,ne,te]);s.useEffect(()=>{const Z=new tc;Z.position.set(.115,0,-.0389);const de=E.clone(!0);de.position.set(0,0,0),Z.add(de),H.current=Z;const Ae=_.mesh.clone();return Ye.add(Z,Ae),j(),()=>{H.current===Z&&(H.current=null),Ye.remove(Z,Ae)}},[Ye,E,_,j]);const he=s.useRef(o),Ue=s.useRef(null),at=s.useRef(null),tt=s.useRef(null),bt=s.useRef(null),He=s.useRef(null);s.useLayoutEffect(()=>{for(const Le of[at,tt,He,bt,Ue]){const xe=Le.current;xe instanceof fe&&"defines"in xe&&Object.assign(xe.defines,{USE_TRANSMISSION:""})}const Z=qr(bt.current,"lid-edge",g),de=qr(Ue.current,"spine-thick",g),Ae=qr(He.current,"trim",g);return()=>{Z?.(),de?.(),Ae?.()}},[g]),s.useLayoutEffect(()=>{const Z=at.current,de=tt.current,Ae=Z instanceof fe?Z.onBeforeCompile:void 0,Le=de instanceof fe?de.onBeforeCompile:void 0;return Z instanceof fe&&(Qo(Z,A,h),Z.customProgramCacheKey=()=>"drei-front-wear-v3",Z.needsUpdate=!0),de instanceof fe&&(Qo(de,A,h,!0),de.customProgramCacheKey=()=>"drei-rear-wear-v3",de.needsUpdate=!0),()=>{Z instanceof fe&&Ae&&(Z.onBeforeCompile=Ae),de instanceof fe&&Le&&(de.onBeforeCompile=Le)}},[A,h]),s.useEffect(()=>()=>zt.forEach(Z=>Z.dispose()),[zt]),s.useEffect(()=>{c&&l&&!N.current?G.current=0:l||(G.current=1),c||(Y.current=0),j()},[c,l,t,j]),s.useEffect(()=>{j()},[o,d,j]),s.useEffect(()=>{if(c||!H.current||ce.current===H.current)return;let Z;const de=()=>{if(!H.current||ce.current===H.current||S.getContext().isContextLost())return;ce.current=H.current;const Le=at.current instanceof fe?at.current:jt,xe=tt.current instanceof fe?tt.current:Tt,ye=He.current instanceof fe?He.current:mt,be=bt.current instanceof fe?bt.current:ye;for(const Re of dt)Re.material=Le;for(const Re of Ke)Re.material=xe;for(const Re of ot)Re.material=ye;for(const Re of Ze)Re.material=be;S.initRenderTarget(we),S.initRenderTarget(ne),S.initRenderTarget(te);const ut=S.getRenderTarget(),Te=Ue.current instanceof fe?Ue.current:ht;try{S.setRenderTarget(we);for(const rt of et)rt.material=Te;S.compile(Ye,x,F);const Re=et[0];Re&&(Re.material=Ce,S.compile(Re,x,F))}finally{for(const Re of et)Re.material=Te;S.setRenderTarget(ut)}},Ae=window.setTimeout(()=>{typeof window.requestIdleCallback=="function"?Z=window.requestIdleCallback(de,{timeout:260}):de()},240);return()=>{window.clearTimeout(Ae),Z!==void 0&&window.cancelIdleCallback(Z)}},[c,E,_,we,ne,te,x,S,F,Ye,dt,Ke,ot,Ze,et,jt,Tt,mt,ht,Ce]),wo((Z,de)=>{if(!c)return;const Ae=at.current instanceof fe?at.current:jt,Le=tt.current instanceof fe?tt.current:Tt,xe=He.current instanceof fe?He.current:mt;for(const I of dt)I.material=Ae;for(const I of Ke)I.material=Le;for(const I of ot)I.material=xe;const ye=bt.current instanceof fe?bt.current:xe;for(const I of Ze)I.material=ye;const be=Math.min(de,.05),ut=o;let Te=!1;const Re=.594,rt=1-4*Math.pow(1-Re,3),pt=1.4483;G.current<1&&(G.current=N.current?1:Math.min(1,G.current+be/.38),Te=!0);const ke=Re+G.current*(1-Re),ve=1-4*Math.pow(1-ke,3),Be=Math.max(0,(1-ve)/(1-rt)),je=M.clamp(m?.current??0,0,1),le=N.current?je:M.damp(Y.current,je,7.5,be);Math.abs(le-je)>8e-4?(Y.current=le,Te=!0):Y.current=je;const Je=Y.current,oe=Je>.04?0:ut,J=N.current?oe:M.damp(he.current,oe,6.4,be);Math.abs(J-oe)>8e-4?(he.current=J,Te=!0):he.current=oe;for(const I of ft)I.time=he.current*I.getClip().duration;Ge.update(0);const $=U.width/Math.max(1,U.height),me=Math.min(1,$*1.18),ue=Math.min(.86,$*(Deck.sideSpace.matches ? .56 : .7)),Ie=v?M.lerp(me,ue,he.current):me;Ye.scale.setScalar(Ie);let qe=-1.05,pe=.25,nt=.22;if(Je>.001&&U.width>0&&U.height>0){const I=b?.current?.();if(I&&I.width>10&&I.height>10){const X=(ae,kt,it)=>{const ur=ae/U.width*2-1,$o=1-kt/U.height*2;if(it.set(ur,$o,.5).unproject(x),it.sub(x.position).normalize(),Math.abs(it.z)>.001){const bo=-x.position.z/it.z;it.set(x.position.x+it.x*bo,x.position.y+it.y*bo,0)}};X(I.left+I.width*.5,I.top+I.height*.5,z),qe=z.x,pe=z.y,X(I.left,I.top,z),X(I.right,I.bottom,V);const De=Math.abs(V.x-z.x),Fe=Math.abs(z.y-V.y),re=De/(ie.x*Math.max(.2,Ie)),Ee=Fe/(ie.y*Math.max(.2,Ie));nt=M.clamp(Math.min(re,Ee),.08,.65)}}const st=w?.current??!1,y=st?1.38:0;if(B.current=N.current?0:M.damp(B.current,y,5.2,be),H.current&&B.current>.005?(H.current.rotation.z-=be*B.current,Te=!0):B.current<=.005&&(B.current=0),P.current){const I=M.lerp(1,nt,Je),X=M.lerp(0,qe,Je),De=M.lerp(0,pe,Je),Fe=v&&!Deck.sideSpace.matches?he.current*.96*Ie*I:0;P.current.position.set(Fe+X,De,0),P.current.rotation.set(0,Be*pt,0),P.current.scale.setScalar(I)}const R=e?.current;if(c&&R&&!R.dataset.dismissed&&Je<.24){const I=z.set(U.width<=649?-.45:.72,U.width<=649?.86:.55,.08);Ye.localToWorld(I).project(x);const X=(I.x+1)*U.width/2,De=(1-I.y)*U.height/2;R.style.transform=`translate3d(min(${X}px, calc(${U.width}px - 100%)), ${De}px, 0)`,G.current===1&&!R.dataset.anchored&&(R.dataset.anchored="true")}if(Te&&j(),!Ke.length&&!et.length&&!dt.length)return;const W=S.getRenderTarget(),O=x.viewport;S.getClearColor(Mt);const ee=S.getClearAlpha(),se=Ue.current instanceof fe?Ue.current:ht;for(const I of dt)I.visible=!1;try{S.setClearColor(d==="light"?lt:Lt,1);for(const I of et)I.material=Ce;if(Ke.length||ot.length||Ze.length){for(const I of Ke)I.visible=!1;for(const I of ot)I.visible=!1;for(const I of Ze)I.visible=!1;S.setRenderTarget(te),S.render(F,x);for(const I of Ke)I.visible=!0;for(const I of ot)I.visible=!0;for(const I of Ze)I.visible=!0}for(const I of et)I.visible=!1;S.setRenderTarget(ne),S.render(F,x);for(const I of et)I.visible=!0;S.setRenderTarget(we),Hr&&!q&&O===void 0&&(x.viewport=te.viewport),S.render(F,x)}finally{x.viewport=O,S.setClearColor(Mt,ee),S.setRenderTarget(W);for(const I of et)I.visible=!0,I.material=se;for(const I of dt)I.visible=!0;for(const I of Ke)I.visible=!0;for(const I of ot)I.visible=!0;for(const I of Ze)I.visible=!0}},-1);function Gt(Z){if(Z.button!==0)return;(m?.current??0)>.04||(Z.stopPropagation(),e?.current&&(e.current.dataset.dismissed="true"),L.current={x:Z.clientX,y:Z.clientY})}function Ct(Z){if(Z.button!==0)return;if((m?.current??0)>.04){L.current=null;return}Z.stopPropagation();const de=L.current;L.current=null,!(!de||!k)&&Math.hypot(Z.clientX-de.x,Z.clientY-de.y)<6&&k()}return r.jsxs(r.Fragment,{children:[r.jsx("group",{ref:P,visible:c,onPointerDown:c?Gt:void 0,onPointerUp:c?Ct:void 0,children:r.jsx("primitive",{object:Ye})}),Hr&&r.jsxs(r.Fragment,{children:[r.jsx("mesh",{visible:!1,children:r.jsx(Ro,{ref:at,buffer:we.texture,emissive:"#ffffff",emissiveMap:C,emissiveIntensity:C?.62:0,...Po,...en,thickness:tn,chromaticAberration:.0015,anisotropicBlur:.012,samples:5,resolution:1})}),r.jsx("mesh",{visible:!1,children:r.jsx(Ro,{ref:tt,buffer:te.texture,side:ar,color:"#fcfaf5",ior:1.59,transmission:1,thickness:.01,roughness:.028,attenuationColor:"#faf3e4",attenuationDistance:11,clearcoat:.7,clearcoatRoughness:.038,envMapIntensity:1.88,chromaticAberration:.0015,anisotropicBlur:.01,samples:4,resolution:1})}),r.jsx("mesh",{visible:!1,children:r.jsx(Ro,{ref:He,buffer:te.texture,color:"#fcfaf4",ior:1.59,transmission:.992,thickness:.02,roughness:.03,attenuationColor:"#f9f1de",attenuationDistance:10,clearcoat:.52,clearcoatRoughness:.055,envMapIntensity:1.65,chromaticAberration:.005,anisotropicBlur:.01,samples:3,resolution:1})}),r.jsx("mesh",{visible:!1,children:r.jsx(Ro,{ref:bt,buffer:te.texture,color:"#fcfaf4",ior:1.59,transmission:.992,thickness:.02,roughness:.028,attenuationColor:"#f9f1de",attenuationDistance:10,clearcoat:.82,clearcoatRoughness:.034,envMapIntensity:2.18,iridescence:.14,iridescenceIOR:1.34,iridescenceThicknessRange:[215,285],chromaticAberration:.006,anisotropicBlur:.01,samples:3,resolution:1})}),r.jsx("mesh",{visible:!1,children:r.jsx(Ro,{ref:Ue,buffer:ne.texture,...Po,thickness:on,transmission:rn,roughness:.028,attenuationColor:"#f9f1de",attenuationDistance:10,clearcoat:.78,clearcoatRoughness:.034,envMapIntensity:2.08,iridescence:.12,iridescenceIOR:1.35,iridescenceThicknessRange:[210,290],chromaticAberration:.004,anisotropicBlur:.004,samples:3,resolution:1})})]})]})}const o0="/textures/cd-studio.hdr";function r0({theme:e}){const o=jn("demon-nights-disc"),t=s.useMemo(()=>o.clone(!0),[o]),{size:n,viewport:a}=eo(),i=s.useRef(null),l=s.useRef(null),v=s.useRef(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches),d=Math.min(n.width*.42,n.height*.72)*.69,m=a.height/Math.max(1,n.height),b=d*m/1.832;wo((k,f)=>{const p=Math.min(f,.05);l.current&&!v.current&&(l.current.rotation.z+=p*.55)});const w=e==="light";return r.jsxs(r.Fragment,{children:[r.jsx(rc,{files:o0,environmentIntensity:w?.52:.4,environmentRotation:[1.15,1.45,.2]}),r.jsx("ambientLight",{intensity:w?.3:.14}),r.jsx("directionalLight",{position:[-8,10,-2],intensity:w?.95:.85,color:"#fffcf5"}),r.jsx("directionalLight",{position:[6.5,6.8,2.6],intensity:w?.6:.55,color:"#dce8ff"}),r.jsx(hn,{enablePan:!1,enableZoom:!1,enableDamping:!0,dampingFactor:.06}),r.jsx("group",{ref:i,scale:b,rotation:[-.08,.14,0],children:r.jsx("group",{ref:l,children:r.jsx("primitive",{object:t})})})]})}function a0({theme:e,onToggleTheme:o,onReturnHome:t,onOpenIndex:n,onOpenDisclaimer:a}){return r.jsxs("div",{className:"nf-root",children:[r.jsx("div",{className:"nf-bg-num","aria-label":"404",children:r.jsxs("div",{className:"nf-404-row",children:[r.jsx("span",{className:"nf-digit",children:"4"}),r.jsx("span",{className:"nf-cd-slot","aria-hidden":"true"}),r.jsx("span",{className:"nf-digit",children:"4"})]})}),r.jsx("div",{className:"nf-stage","aria-label":"Interactive 3D compact disc",children:r.jsx(fn,{dpr:[1,2],camera:{position:[0,0,-6.2],fov:31},gl:{alpha:!0,antialias:!0,toneMapping:mn,toneMappingExposure:1.08},children:r.jsx(s.Suspense,{fallback:null,children:r.jsx(r0,{theme:e})})})}),r.jsx(Hn,{styleVariant:"01",onHome:t,parked:!0,theme:e,replayKey:0,onRevealStart:()=>{},onDone:()=>{}}),r.jsxs("header",{className:"stage-topbar nf-topbar",children:[r.jsxs("div",{className:"stage-topbar-left",children:[r.jsx("button",{type:"button",className:"stage-wordmark",onClick:t,children:"DISC™"}),r.jsxs("nav",{className:"stage-h-list","aria-label":"Archive navigation",children:[r.jsx("button",{type:"button",className:"stage-h-item muted",onClick:n,children:"Index"}),r.jsx("button",{type:"button",className:"stage-h-item muted",onClick:a,children:"Disclaimer"})]})]}),r.jsx("div",{className:"stage-topbar-right nf-topbar-right",children:r.jsx("button",{type:"button",className:"stage-theme-button","aria-label":e==="dark"?"Switch to light mode":"Switch to dark mode",title:e==="dark"?"Switch to light mode":"Switch to dark mode",onClick:i=>o(e==="dark"?"light":"dark",i),children:e==="dark"?r.jsx(bn,{size:18,"aria-hidden":"true"}):r.jsx(wn,{size:18,"aria-hidden":"true"})})})]}),r.jsx("div",{className:"nf-bottom",children:r.jsxs("button",{type:"button",className:"nf-return-btn",onClick:t,children:[r.jsx(Qr,{size:15,strokeWidth:1.65,"aria-hidden":"true"}),r.jsx("span",{children:"Back to Archive"})]})})]})}function n0({calloutRef:e,albumId:o,note:t,specTag:n,revealed:a}){return r.jsx("div",{ref:e,className:"stage-callout","aria-hidden":"true",children:a&&r.jsxs("div",{className:"stage-callout-inner",children:[r.jsxs("svg",{className:"stage-callout-svg",width:"82",height:"66",viewBox:"0 0 82 66",fill:"none",children:[r.jsx("circle",{cx:"10",cy:"56",r:"7.5",className:"stage-callout-ring"}),r.jsx("circle",{cx:"10",cy:"56",r:"3.4",className:"stage-callout-dot"}),r.jsx("polyline",{points:"10,56 44,16 74,16",pathLength:1,className:"stage-callout-line"}),r.jsx("rect",{x:"72",y:"11",width:"10",height:"10",className:"stage-callout-square"})]}),r.jsxs("div",{className:"stage-callout-stack",children:[r.jsx("div",{className:"stage-callout-primary",children:t}),r.jsx("div",{className:"stage-callout-secondary",children:n})]})]},o)})}const s0=700,i0=90,c0=3,cr=1,Eo=64,an=114,l0=5600,d0=[-2,-1,1,2];function u0({selectedYear:e,albumByYear:o,revealed:t,onSelectAlbum:n}){const qn=o.size,jo=rulerKeys(qn,e,Math.max(16,Math.ceil(window.innerWidth/128)+6));const a=s.useRef(null),i=s.useRef(null),l=s.useRef([]),v=s.useRef(e),c=s.useRef(e),d=s.useRef(0),[m,b]=s.useState(!1);c.current=e,s.useEffect(()=>{if(!t){b(!1);return}if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){b(!0);return}const f=window.setTimeout(()=>b(!0),2050);return()=>window.clearTimeout(f)},[t]),s.useEffect(()=>{const k=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,f=C=>{const E=(a.current?.clientWidth||window.innerWidth||1280)*.5,_=62,A=Math.max(l0,(E*E+_*_)/(2*_)),h=S=>Math.sqrt(A*A-S*S)-A,g=Math.max(-E,(cr-C-.5)*Eo),x=Math.min(E,(qn-C+.5)*Eo);for(let S=0;S<jo.length;S++){const j=l.current[S];if(!j)continue;const K=(jo[S]-C)*Eo;if(K+Eo/2<g||K-Eo/2>x){j.style.visibility="hidden",j.style.display="none";continue}j.style.display="",j.style.visibility="visible";const P=h(K),L=-Math.asin(K/A)*180/Math.PI;j.style.transform=`translate3d(${K.toFixed(2)}px, ${P.toFixed(2)}px, 0) rotate(${L.toFixed(2)}deg)`}i.current?.setAttribute("d",`M ${E+g} ${an+h(g)} A ${A} ${A} 0 0 0 ${E+x} ${an+h(x)}`)},p=()=>f(v.current);if(window.addEventListener("resize",p),k)return v.current=c.current,f(v.current),()=>window.removeEventListener("resize",p);let T=performance.now();const u=C=>{const D=Math.min((C-T)/1e3,.05);T=C;const E=c.current,_=v.current,A=_+(E-_)*(1-Math.exp(-7.2*D));if(Math.abs(A-E)<6e-4){v.current=E,f(E),d.current=0;return}v.current=A,f(A),d.current=requestAnimationFrame(u)};return d.current&&cancelAnimationFrame(d.current),d.current=requestAnimationFrame(u),()=>{window.removeEventListener("resize",p),d.current&&(cancelAnimationFrame(d.current),d.current=0)}},[e]);const w=t?m?"sf-arc-back is-settled":"sf-arc-back is-entering":"sf-arc-back is-pending";return r.jsx("div",{className:w,children:r.jsxs("div",{ref:a,className:"sf-zwave-ruler",role:"tablist","aria-label":"3D Z-Wave optical timeline",children:[r.jsx("span",{className:"sf-zwave-dot","aria-hidden":"true"}),r.jsx("svg",{className:"sf-zwave-svg","aria-hidden":"true",focusable:"false",children:r.jsx("path",{ref:i,className:"sf-zwave-line",d:""})}),r.jsx("div",{className:"sf-zwave-stage",children:jo.map((k,f)=>{const p=o.get(k),T=p!==void 0,u=k===e,D={"--dist":Math.min(12,Math.abs(k-e))},E=r.jsxs("span",{className:"sf-zwave-comb","aria-hidden":"true",children:[r.jsx("i",{className:"sf-zwave-sub"}),r.jsx("i",{className:"sf-zwave-sub"}),r.jsx("i",{className:"sf-zwave-major"}),r.jsx("i",{className:"sf-zwave-sub"}),r.jsx("i",{className:"sf-zwave-sub"})]});return T?r.jsxs("button",{ref:_=>{l.current[f]=_},type:"button",role:"tab","aria-selected":u,style:D,className:u?"sf-zwave-node has-album active":"sf-zwave-node has-album",onClick:()=>n(p),children:[r.jsx("span",{className:"sf-zwave-yr",children:Deck.pad(k)}),E]},k):r.jsxs("div",{ref:_=>{l.current[f]=_},style:D,className:"sf-zwave-node","aria-hidden":"true",children:[r.jsx("span",{className:"sf-zwave-yr",children:Deck.pad(k)}),E]},k)})})]})})}function f0(e){const o=1-e;return 1-o*o}function m0({bottom:e=!1,selectedYear:o,albumByYear:t,onSelectAlbum:n,labels:a}){const i=rulerKeys(t.size,o,e?12:26),l=e?10:-2.6,v=-(o-1)*l;return r.jsxs("div",{className:e?"sf-arc-ruler is-bottom":"sf-arc-ruler is-right",role:"tablist","aria-label":"Optical curved timeline",children:[r.jsx("span",{className:"sf-arc-dot","aria-hidden":"true"}),r.jsx("div",{className:"sf-arc-wheel",style:{transform:`rotate(${v.toFixed(3)}deg)`},children:i.map((c,d)=>{const m=t.get(c),b=m!==void 0,w=c===o,k=(c-1)*l;return r.jsxs("div",{className:"sf-arc-group",children:[d0.map(f=>r.jsx("span",{className:"sf-arc-sub-spoke",style:{transform:`rotate(${(k+f*(l/5)).toFixed(3)}deg)`},"aria-hidden":"true",children:r.jsx("i",{className:"sf-arc-sub-tick"})},f)),b?r.jsxs("button",{type:"button",role:"tab","aria-selected":w,className:w?"sf-arc-spoke has-album active":"sf-arc-spoke has-album",style:{transform:`rotate(${k.toFixed(3)}deg)`},onClick:()=>n(m),children:[r.jsx("span",{className:"sf-arc-yr",children:a?.[d]??Deck.pad(c)}),r.jsx("i",{className:"sf-arc-major-tick","aria-hidden":"true"})]}):r.jsxs("div",{className:"sf-arc-spoke",style:{transform:`rotate(${k.toFixed(3)}deg)`},"aria-hidden":"true",children:[r.jsx("span",{className:"sf-arc-yr",children:a?.[d]??Deck.pad(c)}),r.jsx("i",{className:"sf-arc-major-tick"})]})]},c)})})]})}function h0({albums:e,activeSlot:o,selected:t,mode:n,layout:a="wave",revealed:i=!0,onSelectAlbum:l,onStep:v,layoutSwitch:c,onExitInspect:d}){const jo=s.useMemo(()=>e.map((_,i)=>i+1),[e.length]),m=s.useId().replace(/:/g,""),b=e.length,w=String(o+1).padStart(2,"0"),k=String(b).padStart(2,"0"),f=s.useMemo(()=>new Map(jo.map((num,i)=>[num,i])),[jo]);const p=o+1-cr+.5,T=n==="stack"&&a!=="shelf",u=n==="stack"&&a==="shelf",C=s.useRef([null,null,null]),D=s.useRef([null,null,null]),E=s.useRef([null,null,null]),_=s.useRef(!1),A=s.useRef(0);return s.useEffect(()=>{if(!i)return;const h=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,g=()=>{for(let P=0;P<c0;P++){const L=C.current[P];L&&(L.style.filter="")}};if(h){g(),_.current=!0;return}const x=typeof window<"u"&&window.matchMedia("(pointer: coarse)").matches,S=x?5:10,j=[0,1,2];_.current=!0,A.current&&(cancelAnimationFrame(A.current),A.current=0);const F=P=>P===0?S:x?2.5:4.2;for(const P of j){const L=C.current[P],N=D.current[P],G=E.current[P];N&&N.setAttribute("stdDeviation",F(P).toFixed(3)),G&&G.setAttribute("values","1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"),L&&(L.style.filter=`url(#kv-goo-${m}-${P})`)}const U=performance.now(),K=P=>{let L=!1;for(const N of j){const G=N===1?i0:0,Y=P-U-G,H=C.current[N],B=D.current[N],z=E.current[N];if(Y<=0){L=!0;continue}const V=Math.min(1,Y/s0);if(V>=1){B&&B.setAttribute("stdDeviation","0"),z&&z.setAttribute("values","1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"),H&&(H.style.filter="");continue}L=!0;const ie=f0(V),ce=F(N)*(1-ie),q=20+-19*ie,_e=-8+8*ie;B&&B.setAttribute("stdDeviation",ce.toFixed(3)),z&&z.setAttribute("values",`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${q.toFixed(3)} ${_e.toFixed(3)}`)}L?A.current=requestAnimationFrame(K):A.current=0};return A.current=requestAnimationFrame(K),()=>{A.current&&(cancelAnimationFrame(A.current),A.current=0),g()}},[t.id,i,m]),r.jsxs(r.Fragment,{children:[T&&r.jsx(u0,{selectedYear:o+1,albumByYear:f,revealed:i,onSelectAlbum:l}),u&&i&&r.jsx(m0,{selectedYear:o+1,albumByYear:f,onSelectAlbum:l}),r.jsxs("footer",{className:"sf-root sf-v07",children:[r.jsx("svg",{className:"sf-goo-svg","aria-hidden":"true",focusable:"false",children:r.jsx("defs",{children:[0,1,2].map(h=>r.jsxs("filter",{id:`kv-goo-${m}-${h}`,x:"-25%",y:"-25%",width:"150%",height:"150%",colorInterpolationFilters:"sRGB",children:[r.jsx("feGaussianBlur",{ref:g=>{D.current[h]=g},in:"SourceGraphic",stdDeviation:"0",result:"blur"}),r.jsx("feColorMatrix",{ref:g=>{E.current[h]=g},in:"blur",type:"matrix",values:"1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"})]},h))})}),r.jsxs("div",{className:"sf-v07-wrap",children:[!T&&!u&&r.jsxs("div",{className:"sf-v07-ruler",role:"tablist","aria-label":"Optical timeline",style:{"--active-offset":p},children:[r.jsx("div",{className:"sf-v07-dot-row","aria-hidden":"true",children:r.jsx("span",{className:"sf-v07-dot"})}),r.jsx("div",{className:"sf-v07-viewport",children:r.jsx("div",{className:"sf-v07-track",children:jo.map(h=>{const g=f.get(h),x=g!==void 0,S=h===o+1,j=r.jsxs("span",{className:"sf-v07-comb","aria-hidden":"true",children:[r.jsx("i",{className:"sf-v07-sub"}),r.jsx("i",{className:"sf-v07-sub"}),r.jsx("i",{className:"sf-v07-major"}),r.jsx("i",{className:"sf-v07-sub"}),r.jsx("i",{className:"sf-v07-sub"})]});return x?r.jsxs("button",{type:"button",role:"tab","aria-selected":S,className:S?"sf-v07-cell has-album active":"sf-v07-cell has-album",onClick:()=>l(g),children:[r.jsx("span",{className:"sf-v07-yr",children:h}),j]},h):r.jsxs("div",{className:"sf-v07-cell","aria-hidden":"true",children:[r.jsx("span",{className:"sf-v07-yr",children:h}),j]},h)})})})]}),r.jsxs("div",{className:"sf-v07-main",children:[r.jsxs("div",{className:"sf-v07-left","aria-live":"polite",children:[r.jsxs("div",{ref:h=>{C.current[1]=h},className:"sf-v07-meta",children:[r.jsxs("span",{className:"sf-mono-bright",children:[w," / ",k]}),t.artist&&r.jsx("span",{className:"sf-mono-bright",title:t.artist,children:t.artist}),r.jsx("span",{className:"sf-mono-dim",children:t.catalogNo}),r.jsxs("span",{className:"sf-mono-dim",children:[t.format,"  /  ",t.duration]})]}),r.jsx("div",{className:"sf-title-wrap",children:r.jsx("h1",{ref:h=>{C.current[0]=h},className:"sf-v07-title",title:t.title,children:t.title})}),r.jsx(Deck.Progress,{song:t})]}),r.jsx("div",{className:"sf-v07-note",children:r.jsx("p",{ref:h=>{C.current[2]=h},className:"sf-album-description",title:t.description,children:t.description})}),r.jsxs("div",{className:"sf-v07-actions",children:[n==="inspect"?r.jsxs("button",{type:"button",className:"sf-pill-btn",onClick:d,children:[r.jsx(Qr,{size:20,strokeWidth:1.5,"aria-hidden":"true"}),r.jsx("span",{children:"Back"})]}):r.jsxs("div",{className:"sf-step-group",role:"group","aria-label":"播放控制",children:[r.jsx(Deck.Mode,{}),r.jsx("button",{type:"button",className:"sf-circle-btn","aria-label":"Previous disc",onClick:()=>Deck.step(-1),children:r.jsx(Qr,{className:"sf-arrow-icon",strokeWidth:1.35,"aria-hidden":"true"})}),r.jsx(Deck.Play,{song:t}),r.jsx("button",{type:"button",className:"sf-circle-btn","aria-label":"Next disc",onClick:()=>Deck.step(1),children:r.jsx(Rc,{className:"sf-arrow-icon",strokeWidth:1.35,"aria-hidden":"true"})})]}),c]})]})]})]})]})}const p0={uniforms:{tDiffuse:{value:null},uResolution:{value:new No(1,1)},uStackDof:{value:1},uLightMode:{value:0},uTransparent:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 uResolution;
    uniform float uStackDof;
    uniform float uLightMode;
    uniform float uTransparent;
    varying vec2 vUv;

    void main() {
      vec4 baseSample = texture2D(tDiffuse, vUv);
      if (uTransparent > 0.5 && baseSample.a <= 0.002) {
        gl_FragColor = vec4(0.0);
        return;
      }

      vec2 centered = vUv - 0.5;
      float r = length(centered * vec2(1.12, 1.0));

      // Ultra-subtle telephoto peripheral falloff in Stack mode (center hero CD stays 100% tack-sharp).
      float blurPx = uStackDof * (1.0 - uTransparent) * smoothstep(0.38, 0.90, r) * 0.85;
      vec3 color;
      if (blurPx > 0.04) {
        vec2 off = (blurPx / max(vec2(1.0), uResolution));
        vec3 c0 = baseSample.rgb;
        vec3 c1 = texture2D(tDiffuse, clamp(vUv + vec2( off.x,  off.y), vec2(0.001), vec2(0.999))).rgb;
        vec3 c2 = texture2D(tDiffuse, clamp(vUv + vec2(-off.x,  off.y), vec2(0.001), vec2(0.999))).rgb;
        vec3 c3 = texture2D(tDiffuse, clamp(vUv + vec2( off.x, -off.y), vec2(0.001), vec2(0.999))).rgb;
        vec3 c4 = texture2D(tDiffuse, clamp(vUv + vec2(-off.x, -off.y), vec2(0.001), vec2(0.999))).rgb;
        color = c0 * 0.48 + (c1 + c2 + c3 + c4) * 0.13;
      } else {
        color = baseSample.rgb;
      }

      // Gentle optical vignette at extreme frame corners (ultra-clean in light studio mode & skipped when transparent).
      float vigDark = mix(1.0, 0.86, smoothstep(0.42, 0.98, r));
      float vigLight = mix(1.0, 0.985, smoothstep(0.55, 1.0, r));
      color *= mix(mix(vigDark, vigLight, uLightMode), 1.0, uTransparent);

      // Delicate 35mm film grain (keeps darkroom blacks organic while keeping light studio whites crisp).
      float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
      vec2 px = floor(vUv * uResolution);
      float grain = fract(sin(dot(px, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
      float grainDark = mix(0.009, 0.003, smoothstep(0.05, 0.72, luma));
      float grainLight = mix(0.003, 0.001, smoothstep(0.20, 0.92, luma));
      color = clamp(color + grain * mix(grainDark, grainLight, uLightMode) * (1.0 - uTransparent), 0.0, 1.0);

      // Keep the transparent light-mode clear color out of the premultiplied canvas.
      float alpha = mix(1.0, baseSample.a, uTransparent);
      gl_FragColor = vec4(min(color, vec3(alpha)), alpha);
    }
  `};function g0(){const o=document.createElement("canvas");o.width=256,o.height=256;const t=o.getContext("2d"),n=t.createRadialGradient(256*.48,256*.44,256*.06,256*.5,256*.5,256*.78);n.addColorStop(0,"#ffffff"),n.addColorStop(.55,"#fdfdfc"),n.addColorStop(.86,"#f8f8f6"),n.addColorStop(1,"#f4f4f1"),t.fillStyle=n,t.fillRect(0,0,256,256);const a=new zo(o);return a.colorSpace=vo,a}function v0({mode:e,theme:o,transparent:t=!1}){const{gl:n,scene:a,camera:i,size:l,viewport:v,invalidate:c}=eo(),d=s.useMemo(()=>new wt("#000000"),[]),m=s.useMemo(()=>new wt("#ffffff"),[]),b=s.useMemo(()=>g0(),[]);s.useEffect(()=>()=>{b.dispose()},[b]),s.useEffect(()=>{const p=a.background,T=a.backgroundIntensity;return t?(a.background=null,a.backgroundIntensity=1):(a.background=o==="light"?b:d,a.backgroundIntensity=o==="light"?6.5:1),c(),()=>{a.background=p,a.backgroundIntensity=T}},[a,o,t,d,b,c]);const w=typeof window<"u"&&window.matchMedia("(pointer: coarse)").matches,k=w?1.5:2,f=s.useMemo(()=>{const p=Math.min(v.dpr,k),T=Math.max(1,Math.round(l.width*p)),u=Math.max(1,Math.round(l.height*p)),C=Math.min(w?2:4,n.capabilities.maxSamples),D=new ac(T,u,{type:aa,samples:C}),E=new nc(n,D);E.setPixelRatio(p),E.setSize(l.width,l.height);const _=new sc(a,i),A=new ic,h=new cc(p0);return h.uniforms.uResolution.value.set(T,u),h.uniforms.uStackDof.value=e==="stack"?1:0,h.uniforms.uLightMode.value=o==="light"?1:0,E.addPass(_),E.addPass(A),E.addPass(h),{composer:E,target:D,renderPass:_,outputPass:A,opticsPass:h}},[n,a,i]);return s.useEffect(()=>{const p=Math.min(v.dpr,k),T=Math.max(1,Math.round(l.width*p)),u=Math.max(1,Math.round(l.height*p));f.composer.setPixelRatio(p),f.composer.setSize(l.width,l.height),f.opticsPass.uniforms.uResolution.value.set(T,u),c()},[f,l.width,l.height,v.dpr,c]),s.useEffect(()=>()=>{f.composer.dispose(),f.target.dispose(),f.outputPass.dispose(),f.opticsPass.dispose()},[f]),s.useEffect(()=>{f.renderPass.clearColor=t?o==="light"?m:d:null,f.renderPass.clearAlpha=t?0:1,f.opticsPass.uniforms.uTransparent.value=t?1:0,c()},[f,e,o,t,m,d,c]),wo((p,T)=>{const u=Math.min(T,.05);let C=!1;const D=e==="stack"?1:0,E=f.opticsPass.uniforms.uStackDof.value,_=M.damp(E,D,6.5,u);Math.abs(_-D)>.002?(f.opticsPass.uniforms.uStackDof.value=_,C=!0):f.opticsPass.uniforms.uStackDof.value=D;const A=o==="light"?1:0,h=f.opticsPass.uniforms.uLightMode.value,g=M.damp(h,A,8,u);Math.abs(g-A)>.002?(f.opticsPass.uniforms.uLightMode.value=g,C=!0):f.opticsPass.uniforms.uLightMode.value=A,C&&c(),f.renderPass.camera=i,f.composer.render()},1),null}const x0="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20175%2053'%3e%3cpath%20fill='%23231f20'%20d='M%2054.035156%2036.539062%20C%2052.21875%2037.71875%2050.054688%2038.398438%2047.734375%2038.398438%20L%2037.734375%2038.398438%20L%2037.734375%2041.199219%20C%2037.734375%2047.605469%2032.539062%2052.800781%2026.132812%2052.800781%20C%2019.726562%2052.800781%2014.53125%2047.605469%2014.53125%2041.199219%20L%2014.53125%2038.398438%20L%2011.730469%2038.398438%20C%205.324219%2038.398438%200.132812%2033.207031%200.132812%2026.800781%20C%200.132812%2020.394531%205.324219%2015.199219%2011.730469%2015.199219%20L%2014.53125%2015.199219%20L%2014.53125%2012.398438%20C%2014.53125%205.992188%2019.726562%200.800781%2026.132812%200.800781%20L%2054.933594%200.800781%20C%2059.488281%200.800781%2063.414062%203.429688%2065.304688%207.207031%20L%2069.332031%2015.261719%20L%2073.339844%207.242188%20C%2075.230469%203.460938%2079.136719%200.800781%2083.734375%200.800781%20C%2088.289062%200.800781%2092.214844%203.429688%2094.105469%207.207031%20L%2098.132812%2015.261719%20L%20102.140625%207.242188%20C%20104.03125%203.460938%20107.9375%200.800781%20112.53125%200.800781%20L%20148.53125%200.800781%20C%20154.9375%200.800781%20160.132812%205.992188%20160.132812%2012.398438%20L%20160.132812%2015.199219%20L%20162.933594%2015.199219%20C%20169.339844%2015.199219%20174.53125%2020.394531%20174.53125%2026.800781%20C%20174.53125%2033.207031%20169.339844%2038.398438%20162.933594%2038.398438%20L%20160.132812%2038.398438%20L%20160.132812%2041.199219%20C%20160.132812%2047.605469%20154.9375%2052.800781%20148.53125%2052.800781%20L%20119.734375%2052.800781%20C%20114.84375%2052.800781%20110.660156%2049.773438%20108.953125%2045.496094%20L%20108.507812%2046.390625%20C%20106.613281%2050.171875%20102.6875%2052.800781%2098.132812%2052.800781%20C%2093.574219%2052.800781%2089.652344%2050.164062%2087.761719%2046.390625%20L%2083.734375%2038.339844%20L%2079.707031%2046.390625%20C%2077.8125%2050.171875%2073.886719%2052.800781%2069.332031%2052.800781%20C%2064.773438%2052.800781%2060.851562%2050.164062%2058.960938%2046.390625%20L%2054.035156%2036.539062%20'/%3e%3cpath%20fill='%23fff'%20d='M%20123.332031%2030.398438%20L%20123.332031%2037.597656%20L%20144.933594%2037.597656%20L%20144.933594%2030.398438%20Z%20M%20116.132812%2026.800781%20C%20116.132812%2024.8125%20117.746094%2023.199219%20119.734375%2023.199219%20L%20144.933594%2023.199219%20L%20144.933594%2016%20L%20114.757812%2016%20L%20101.351562%2042.808594%20C%20100.761719%2043.988281%2099.542969%2044.800781%2098.132812%2044.800781%20C%2096.722656%2044.800781%2095.503906%2043.988281%2094.914062%2042.808594%20L%2083.734375%2020.449219%20L%2072.550781%2042.808594%20C%2071.960938%2043.988281%2070.742188%2044.800781%2069.332031%2044.800781%20C%2067.925781%2044.800781%2066.703125%2043.988281%2066.113281%2042.808594%20L%2052.707031%2016%20L%2029.734375%2016%20L%2029.734375%2023.199219%20L%2047.734375%2023.199219%20C%2049.722656%2023.199219%2051.332031%2024.8125%2051.332031%2026.800781%20C%2051.332031%2028.789062%2049.722656%2030.398438%2047.734375%2030.398438%20L%2029.734375%2030.398438%20L%2029.734375%2041.199219%20C%2029.734375%2043.1875%2028.121094%2044.800781%2026.132812%2044.800781%20C%2024.144531%2044.800781%2022.53125%2043.1875%2022.53125%2041.199219%20L%2022.53125%2030.398438%20L%2011.730469%2030.398438%20C%209.742188%2030.398438%208.132812%2028.789062%208.132812%2026.800781%20C%208.132812%2024.8125%209.742188%2023.199219%2011.730469%2023.199219%20L%2022.53125%2023.199219%20L%2022.53125%2012.398438%20C%2022.53125%2010.410156%2024.144531%208.800781%2026.132812%208.800781%20L%2054.933594%208.800781%20C%2056.34375%208.800781%2057.5625%209.609375%2058.152344%2010.789062%20L%2069.332031%2033.148438%20L%2080.496094%2010.820312%20C%2081.101562%209.609375%2082.324219%208.800781%2083.734375%208.800781%20C%2085.140625%208.800781%2086.363281%209.609375%2086.953125%2010.789062%20L%2098.132812%2033.148438%20L%20109.296875%2010.820312%20C%20109.902344%209.609375%20111.121094%208.800781%20112.53125%208.800781%20L%20148.53125%208.800781%20C%20150.519531%208.800781%20152.132812%2010.410156%20152.132812%2012.398438%20L%20152.132812%2023.199219%20L%20162.933594%2023.199219%20C%20164.921875%2023.199219%20166.53125%2024.8125%20166.53125%2026.800781%20C%20166.53125%2028.789062%20164.921875%2030.398438%20162.933594%2030.398438%20L%20152.132812%2030.398438%20L%20152.132812%2041.199219%20C%20152.132812%2043.1875%20150.519531%2044.800781%20148.53125%2044.800781%20L%20119.734375%2044.800781%20C%20117.746094%2044.800781%20116.132812%2043.1875%20116.132812%2041.199219%20L%20116.132812%2026.800781%20'/%3e%3c/svg%3e",oa=()=>Promise.resolve(),Go=new URLSearchParams(window.location.search),_t=Go.get("view"),b0=Go.get("story"),k0=Go.get("layout"),Zr=Go.get("theme"),It=Go.get("ui")==="0",S0=typeof window<"u"&&window.matchMedia("(pointer: coarse)").matches,M0=S0?1.5:2,lr=window.location.pathname.replace(/\/+$/,"")||"/",nn=lr==="/design-system",sn=lr.startsWith("/disc/")?lr.slice(6):null;function dr(e){return e.toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}function C0(){return Zr==="light"||Zr==="dark"?Zr:"dark"}const er=[-1.04,0,0],Kn=_t==="spine"?[-4.65,.2,.94]:_t==="back"?[.25,.42,-6.5]:[-.9,.81,7.3125],R0=[-1.35,16.7,46],_0=[-.55,.75,11.2],A0=[0,.42,8.25],T0=[.35,-.35,7.65],D0="/textures/cd-studio.hdr";function E0({mode:e,theme:o,prepareInspect:t=!0}){const{gl:n,scene:a,invalidate:i}=eo(),l=dc({files:D0}),v=s.useRef(null),c=t||e==="inspect",d=s.useMemo(()=>{if(!c)return null;const m=o==="light",b=new pc(n),w=new uc;w.background=new wt(m?"#262930":"#4b5056");const k=new un(1,1),f=new fc({transparent:!0,depthWrite:!1,blending:mc,vertexShader:`varying vec2 cardUV;
        void main() {
          cardUV = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,fragmentShader:`varying vec2 cardUV;
        void main() {
          float radius = length((cardUV - 0.5) * 2.0);
          float falloff = 1.0 - smoothstep(0.0, 1.0, radius);
          gl_FragColor = vec4(vec3(1.8, 1.84, 1.9), falloff);
        }`}),p=new At(k,f);p.position.set(1.45,.45,4),p.rotation.set(0,Math.PI,-.26),p.scale.set(1.35,3.4,1),w.add(p);const T=[[-3.2,3.8,1.8,3.6,1.25,m?4.2:5.5],[2,-4,1,3.5,1.1,m?2.4:2.8],[-4,1,0,1.6,5,m?4:5],[4,2,-1,1.5,4,m?3:3.5]],u=[];for(const[D,E,_,A,h,g]of T){const x=new hc({color:new wt(g,g,g),toneMapped:!1,side:ar});u.push(x);const S=new At(k,x);S.position.set(D,E,_),S.scale.set(A,h,1),S.lookAt(0,0,0),w.add(S)}const C=b.fromScene(w,0,.1,100);return k.dispose(),f.dispose(),u.forEach(D=>D.dispose()),b.dispose(),C},[n,o,c]);return s.useEffect(()=>()=>d?.dispose(),[d]),s.useEffect(()=>{const m=e==="inspect"?"inspect":"stack";v.current=m,a.environment=m==="inspect"&&d?d.texture:l,i()},[e,l,d,a,i]),null}function P0({mode:e,layout:o,theme:t,enteringDetail:n=!1,inspectProgressRef:a}){const{scene:i,invalidate:l}=eo(),v=s.useRef(null),c=s.useRef(null),d=s.useRef(null),m=s.useRef(null),b=s.useRef(null),w=s.useRef(e),k=e==="inspect"?"inspect":o,f=s.useRef({rack:k==="rack"?1:0,wave:k==="wave"?1:0,shelf:k==="shelf"?1:0,arc:k==="arc"?1:0,inspect:k==="inspect"?1:0}),p=s.useRef(e==="inspect"?t==="light"?2.25:4:t==="light"?.34:.12),T=s.useCallback(()=>{const u=t==="light",{rack:C,wave:D,shelf:E,arc:_,inspect:A}=f.current,h=C+D+E+_+A||1,g=C/h,x=D/h,S=E/h,j=_/h,F=A/h,U=u?1.08:1,K=u?1.38:1,P=1.25;if(i.environmentIntensity=(1.85*g+1.5*x+1.75*S+1.62*j)*U+P*F,i.environmentRotation.set(M.degToRad(60)*x+M.degToRad(36)*j,M.degToRad(60)*x+M.degToRad(22)*S+M.degToRad(38)*j,0),v.current&&(v.current.intensity=p.current),c.current){c.current.position.set(-4*g-5.2*x-3.2*S-4.6*j-6.5*F,5.4*g+2.2*x+4.4*S+3.6*j+3.4*F,5.2*g+5.6*x+6.2*S+5.8*j+1.8*F);const L=u?1.45:1.1;c.current.intensity=(1.75*g+1.28*x+1.65*S+1.48*j)*(u?1.06:1)+L*F}if(d.current){const L=u?.9:.75;d.current.intensity=(1.05*g+.62*x+1.15*S+.85*j)*(u?1.08:1)+L*F}if(m.current){m.current.position.set(4.8*(g+x+j)+5.2*S+5.5*F,-.6*(g+x+j)+2*S+1.8*F,2.8*(g+x+j)+4.6*S+1.4*F);const L=.42;m.current.intensity=(.38*g+.3*x+.92*S+.45*j)*K+L*F}if(b.current){const L=u?.9:.85;b.current.intensity=(1.2*g+.95*x+1.1*S+1.32*j)*(u?.92:1)+L*F}},[i,t,e,n,a]);return s.useEffect(()=>{const u=t==="light";p.current=e==="inspect"?u?2.25:4:u?.34:.12,w.current=e,T(),l()},[e,o,t,n,T,l]),wo((u,C)=>{const D=t==="light",E=e==="inspect"||n?"inspect":o,_=Math.min(C,.05);let A=!1;for(const x of["rack","wave","shelf","arc","inspect"]){const S=E===x?1:0,j=E==="inspect"?4.2:5.8,F=M.damp(f.current[x],S,j,_);Math.abs(F-S)>=5e-4?(f.current[x]=F,A=!0):f.current[x]=S}const h=e==="inspect"?D?4.35:4:n?D?.45:.24:D?.34:.12,g=M.damp(p.current,h,5.2,_);Math.abs(g-h)>=.004?(p.current=g,A=!0):p.current=h,A&&(T(),l())}),r.jsxs(r.Fragment,{children:[r.jsx("ambientLight",{ref:v,intensity:e==="inspect"?t==="light"?2.25:4:t==="light"?.34:.12,color:t==="light"?"#f7f5f0":"#f4f7fc"}),r.jsx("directionalLight",{ref:c,position:[-4,5.4,5.2],intensity:1.75,color:"#fffdf8"}),r.jsx("directionalLight",{ref:d,position:[-5.6,2.2,-1.4],intensity:1.05,color:"#f5f8ff"}),r.jsx("directionalLight",{ref:m,position:[4.8,-.6,2.8],intensity:.38,color:t==="light"?"#f5f2eb":"#dce8ff"}),r.jsx("directionalLight",{ref:b,position:[2.8,-1.2,-5],intensity:1.2,color:"#eef5ff"})]})}function N0({id:e}){return r.jsx("div",{className:"disc-image","aria-hidden":"true",children:r.jsx("img",{src:Nt(e),alt:"",loading:"lazy"})})}function L0({album:e,open:o,active:t,animateEnter:n,cameraView:a,cameraTick:i,theme:l,detailVariant:v,detailScrollRef:c,playerBoundsRef:d,detailInvalidateRef:m,isPlayingRef:b,hintRef:w,onToggleLid:k}){const f=s.useRef(null),{camera:p,invalidate:T,size:u}=eo(),C=s.useRef(!1),D=s.useRef(new Ft(...Kn)),E=s.useRef(new Ft(..._t==="spine"?er:[0,0,0])),_=u.width/Math.max(1,u.height);return s.useEffect(()=>(m&&(m.current=T),()=>{m&&(m.current=null)}),[m,T]),s.useEffect(()=>{if(!t){C.current=!1;return}const A=_<1.05;let h=0,g=0,x=0;const S=!A&&(v==="D1"||v==="D3")?1.25:0;if(a==="spine"?(h=er[0],g=er[1],x=S):a==="back"?h=-S:h=S,E.current.set(h,g,x),a==="spine")D.current.set(-4.65,g+.2,x+.94);else if(a==="back")D.current.set(h+.25,g+.42,-6.5);else{const j=S?7.65:7.3125;D.current.set(h-.9,g+.81,j)}i===0?(p.position.copy(D.current),p instanceof Lo&&(p.fov=31,p.updateProjectionMatrix()),f.current&&(f.current.target.copy(E.current),f.current.update()),C.current=!1):C.current=!0,T()},[t,a,i,v,_,p,T]),wo((A,h)=>{if(!t)return;const g=Math.min(h,.05),S=(c?.current??0)>.04;if(f.current&&(f.current.enabled=t&&!S),S){const F=p.position.distanceTo(D.current),U=f.current?f.current.target.distanceTo(E.current):0;F>.008||U>.008?(p.position.x=M.damp(p.position.x,D.current.x,7.2,g),p.position.y=M.damp(p.position.y,D.current.y,7.2,g),p.position.z=M.damp(p.position.z,D.current.z,7.2,g),f.current&&(f.current.target.lerp(E.current,Math.min(1,g*8)),f.current.update()),T()):(p.position.copy(D.current),f.current&&(f.current.target.copy(E.current),f.current.update()));return}if(!C.current)return;let j=!1;p instanceof Lo&&Math.abs(p.fov-31)>.04?(p.fov=M.damp(p.fov,31,6.5,g),p.updateProjectionMatrix(),j=!0):p instanceof Lo&&p.fov!==31&&(p.fov=31,p.updateProjectionMatrix()),p.position.x=M.damp(p.position.x,D.current.x,6.2,g),p.position.y=M.damp(p.position.y,D.current.y,6.2,g),p.position.z=M.damp(p.position.z,D.current.z,6.2,g),f.current&&(f.current.target.lerp(E.current,Math.min(1,g*7.5)),f.current.update()),!j&&p.position.distanceTo(D.current)<.015?(p.position.copy(D.current),f.current&&(f.current.target.copy(E.current),f.current.update()),C.current=!1):T()}),r.jsxs(r.Fragment,{children:[r.jsx(hn,{ref:f,enabled:t,target:_t==="spine"?er:[0,0,0],enablePan:!1,enableZoom:v!=="D2",enableDamping:!0,dampingFactor:.06,minDistance:3.05,maxDistance:9.5,onStart:()=>{C.current=!1,w.current&&(w.current.dataset.dismissed="true")}}),r.jsx(t0,{hintRef:w,discId:e.id,coverId:e.coverId,artist:e.artist,discTitle:e.title,lidPose:o?1:0,active:t,theme:l,animateEnter:n,centerOnOpen:a!=="spine",detailScrollRef:c,playerBoundsRef:d,isPlayingRef:b,onToggleLid:k})]})}function cn(e,albums){return albums.findIndex(t=>t.id===e)}function ln(e){const o=`/disc/${e.id}`,t=new URL(window.location.href);t.pathname===o&&!t.searchParams.has("story")||(t.pathname=o,t.searchParams.delete("story"),window.history[window.location.pathname.startsWith("/disc/")?"replaceState":"pushState"]({...window.history.state,discStory:!window.location.pathname.startsWith("/disc/")||!!window.history.state?.discStory},"",t))}function j0({tracks:Xe}){const e=_t==="spine"||_t==="back"||_t==="inspect",o=false,t=location.pathname.startsWith("/disc/")?location.pathname.slice(6):null,n=cn(t,Xe),a=n>=0?Xe[n].id:null,l=false,v=Deck.layout.shelf||(k0==="shelf"?"shelf":"wave"),[c,d]=s.useState(l?"not-found":o?"design-system":"collection"),[m,b]=s.useState(a),[w,k]=s.useState(!1),[f,p]=s.useState(a?n:Deck.initial(Xe)),[T,u]=s.useState(f),C="D2",[D,E]=s.useState(_t==="spine"?"spine":_t==="back"?"back":"front"),[_,A]=s.useState(0),[h,g]=s.useState(e||a?"inspect":"stack"),[x,S]=s.useState(h==="stack"),[j,F]=s.useState(e||!!a||It);s.useEffect(()=>{if(j)return;const y=window.setTimeout(()=>{s.startTransition(()=>F(!0))},950);return()=>window.clearTimeout(y)},[j]),s.useEffect(()=>{h==="stack"&&S(!0)},[h]),s.useEffect(()=>{if(c!=="collection"||h!=="stack"||w||f===T)return;let y;const R=()=>s.startTransition(()=>u(f)),W=window.setTimeout(()=>{window.requestIdleCallback?y=window.requestIdleCallback(R):R()},350);return()=>{window.clearTimeout(W),y!==void 0&&window.cancelIdleCallback(y)}},[c,h,w,f,T]);const[U,K]=s.useState(v),[P,L]=s.useState(()=>matchMedia("(max-width: 649px)").matches);s.useEffect(()=>{const y=matchMedia("(max-width: 649px)"),R=()=>L(y.matches);return R(),y.addEventListener("change",R),()=>y.removeEventListener("change",R)},[]);const[N,G]=s.useState(()=>Deck.layout.theme||C0()),[Y,H]=s.useState("01"),[B,z]=s.useState(!Deck.layout.entered&&!It&&!o&&!l&&!a&&!e),[V,ie]=s.useState(!1),[ce,q]=s.useState(!Deck.layout.entered&&!It&&!o&&!l&&!a&&!e);s.useEffect(()=>{if(c!=="collection"||h!=="stack"||ce)return;const y=()=>{oa().catch(()=>{})};if(window.requestIdleCallback){const W=window.requestIdleCallback(y,{timeout:1500});return()=>window.cancelIdleCallback(W)}const R=window.setTimeout(y,250);return()=>window.clearTimeout(R)},[c,h,ce]);const[_e,ze]=s.useState(!1),[Ne,we]=s.useState(0),[ne,te]=s.useState(null),Qe=s.useRef(null);function Mt(){Qe.current&&(Qe.current.hidden=!0)}function Lt(y,R,W){const O=Qe.current,ee=O?.querySelector("img");if(!O||!ee)return;const se=`/index-covers/${y}.webp`;ee.getAttribute("src")!==se&&(ee.src=se),O.hidden=!1;const I=14,X=R+I+O.offsetWidth<=window.innerWidth?R+I:R-I-O.offsetWidth;O.style.left=Math.max(0,X)+"px",O.style.top=Math.max(0,Math.min(W+I,window.innerHeight-O.offsetHeight-I))+"px"}const[lt,Ye]=s.useState(!1),Ge=s.useRef(0),ft=s.useRef(null),zt=s.useRef(null),dt=s.useRef(0),Ke=s.useRef(0),ot=s.useRef(null),Ze=s.useRef(null),et=s.useRef(!1),[jt,Tt]=s.useState(!1),mt=s.useRef(null),ht=s.useRef(!1),Ce=s.useCallback(()=>{mt.current!==null&&(cancelAnimationFrame(mt.current),mt.current=null)},[]),he=s.useCallback(y=>{const R=M.clamp(y,0,2.85);R!==Ge.current&&(Ge.current=R,ft.current?.()),zt.current?.(),Ye(R>.002)},[]),Ue=s.useCallback((y,R=1050)=>{Ce();const W=M.clamp(y,0,2.85),O=Ge.current;if(Math.abs(W-O)<.002||window.matchMedia("(prefers-reduced-motion: reduce)").matches){he(W);return}const ee=performance.now(),se=I=>{const X=Math.min((I-ee)/R,1),De=X<.5?4*X*X*X:1-Math.pow(-2*X+2,3)/2;he(O+(W-O)*De),X<1?mt.current=requestAnimationFrame(se):mt.current=null};mt.current=requestAnimationFrame(se)},[Ce,he]);s.useEffect(()=>Ce,[Ce]);const at=s.useCallback(y=>{Ce(),y&&H(y),te(null),he(0),K("wave"),g("stack"),ie(!1),q(!0),z(!0),we(R=>R+1)},[Ce,he]),tt=s.useCallback(()=>{},[]),bt=s.useCallback(()=>{ze(!0),z(!1),ie(!0)},[]),He=s.useCallback(()=>{q(!1)},[]),Gt=s.useCallback(()=>{ie(!1)},[]),[Ct,Z]=s.useState(!!a&&Deck.layout.lid),[de,Ae]=s.useState(0),[Le,xe]=s.useState(e||It||Deck.layout.entered),ye=s.useRef(null),be=s.useRef({at:-1/0,delta:0,distance:0,stepped:!1,peak:0,trough:1/0,steadySince:0}),ut=s.useRef(null),Te=s.useRef(null),Re=s.useRef(null),rt=s.useCallback(()=>{const y=Ke.current>.04;y&&Z(!1),Tt(y),Ze.current?.()},[]),pt=s.useCallback((y,R,W)=>{const O=Re.current;if(!O)return;if(!W){O.style.opacity="0";return}const ee=window.innerWidth;let se=Math.min(Math.max(y,60),ee-290);if(ee<=649){const X=O.offsetWidth,De=y>ee/2;O.toggleAttribute("data-left",De);const Fe=De?X-10+8:18,re=De?ee-18:ee-X+2;se=Math.max(Fe,Math.min(y,re))}const I=Math.min(Math.max(R,110),window.innerHeight-190);O.style.transform=`translate3d(${se.toFixed(1)}px, ${I.toFixed(1)}px, 0)`,O.style.opacity="1"},[]),ke=s.useCallback((y,R)=>{if(y===N)return;const W=R?.currentTarget.getBoundingClientRect(),O=R&&R.clientX>0?R.clientX:W?W.left+W.width/2:window.innerWidth-80,ee=R&&R.clientY>0?R.clientY:W?W.top+W.height/2:40;$l({originX:O,originY:ee,nextTheme:y,switchTheme:()=>G(y)})},[N]);s.useEffect(()=>{Xn()||ho(N)},[N]),s.useEffect(()=>{if(c==="not-found")document.title="404 — Track Not Found · DISC™";else if(c==="design-system")document.title="Design System — DISC™";else if(m){const ee=Xe.find(se=>se.id===m);document.title=ee?`${ee.title} — DISC™`:"DISC™ — 本地音乐"}else document.title="DISC™ — 本地音乐";const y=document.querySelector('meta[name="robots"]'),R=document.querySelector('link[rel="canonical"]');if(c!=="collection"){R?.remove(),y&&(y.content="noindex, follow");return}y&&(y.content="noindex, nofollow");const W=Xe.find(ee=>ee.id===m),O=R??document.createElement("link");O.rel="canonical",O.href=new URL(W?"/disc/"+W.id:"/",location.origin).href,R||document.head.append(O)},[c,m]);const ve=Xe[f],[Be]=s.useState(()=>{try{const y=document.createElement("canvas").getContext("webgl2");return y?.getExtension("WEBGL_lose_context")?.loseContext(),!!y}catch{return!1}}),je=s.useCallback(y=>{p(R=>M.clamp(R+y,0,Xe.length-1))},[]),le=s.useCallback((y,R=!0)=>{te(null),Ce(),he(0);const W=typeof y=="number"?M.clamp(y,0,Xe.length-1):Math.max(0,Xe.findIndex(O=>O.id===Dn.id));p(W),u(W),Z(!1),xe(!0),E("front"),A(0),k(!1),R&&ln(Xe[W]),b(Xe[W].id),g("inspect")},[Ce,he]),Je=s.useCallback(y=>{oa().catch(()=>{}),te(null),Ce(),he(0),p(y),s.startTransition(()=>{u(y)}),Z(!1),E("front"),A(0),k(!0)},[Ce,he]),oe=s.useCallback(()=>{k(!1),xe(!0),ln(Xe[f]),b(Xe[f].id),g("inspect")},[f]),J=s.useCallback(()=>{k(!1),Z(!1),xe(!0),b(null),Tt(!1),g("stack")},[]),$=s.useCallback(()=>{J(),Ce(),d("collection"),te(null),he(0),z(!1),ie(!1),q(!1),xe(window.matchMedia("(prefers-reduced-motion: reduce)").matches),Ae(y=>y+1),et.current=!1,Ke.current=0},[J,Ce,he]);function me(){(window.location.pathname!=="/"||window.location.search||window.location.hash)&&window.history.pushState(null,"","/"),p(Math.floor((Xe.length-1)/2)),K("wave"),$()}const ue=s.useCallback(()=>{Z(y=>!y)},[]);s.useEffect(()=>{if(!ne)return;const y=document.querySelector(".stage-drawer, .dscl-backdrop");if(!y)return;if(ne==="index")return Deck.focusIndex(y,()=>te(null));const R=document.activeElement,W=Array.from(y.querySelectorAll("button:not([disabled]), a[href]")),O=document.getElementById("disclaimer-close");ne==="disclaimer"&&O&&W.unshift(O),W[0]?.focus({preventScroll:!0});function ee(se){if(se.key==="Escape")se.preventDefault(),se.stopPropagation(),te(null);else if(se.key==="Tab"){const I=W[0],X=W[W.length-1],De=document.activeElement;(!W.includes(De)||De===(se.shiftKey?I:X))&&(se.preventDefault(),(se.shiftKey?X:I)?.focus())}}return window.addEventListener("keydown",ee,!0),()=>{window.removeEventListener("keydown",ee,!0),R instanceof HTMLElement&&R.isConnected&&R.focus({preventScroll:!0})}},[ne]),s.useEffect(()=>{function y(R){if(!(R.target instanceof HTMLInputElement||B||m||ne||R.defaultPrevented)){if(lt){if(R.key==="Escape")R.preventDefault(),Ue(0,900);else if(R.key==="ArrowDown"||R.key==="ArrowRight"){R.preventDefault();const W=Ge.current;Ue(W<.95?1:W<1.95?2:2.85,850)}else if(R.key==="ArrowUp"||R.key==="ArrowLeft"){R.preventDefault();const W=Ge.current;Ue(W>2.05?2:W>1.05?1:0,850)}return}R.target instanceof HTMLButtonElement&&(R.key==="Enter"||R.key===" ")||(h==="stack"?R.key==="ArrowRight"||R.key==="ArrowUp"?(R.preventDefault(),je(1)):R.key==="ArrowLeft"||R.key==="ArrowDown"?(R.preventDefault(),je(-1)):(R.key==="Enter"||R.key===" ")&&(R.preventDefault(),Be?Je(f):le(f)):R.key==="Escape"?(R.preventDefault(),J()):R.key===" "&&(R.preventDefault(),ue()))}}return window.addEventListener("keydown",y),()=>window.removeEventListener("keydown",y)},[B,m,ne,lt,h,f,je,he,Je,J,ue]);function Ie(y){const R=document.querySelector(".ad-d2-scroll");R&&(R.scrollTop+=y)}function qe(y){return false;const R=Ge.current;if(R<=5e-4&&!(y>0&&f===Xe.length-1))return!1;Ce();const W=R+y*.00138;return R<1&&W>=1||R>1&&W<=1?(he(1),!0):(he(W),!0)}function pe(y){const R=y.deltaMode===1?16:y.deltaMode===2?window.innerHeight:1;if(m){if(ne||y.target instanceof Element&&y.target.closest(".ad-d2-scroll"))return;Ie(y.deltaY*R);return}if(B||ne||w||h!=="stack")return;const W=Math.abs(y.deltaY)>=Math.abs(y.deltaX)?y.deltaY:y.deltaX;if(!W||y.ctrlKey)return;const O=W*R,ee=y.timeStamp,se=Math.abs(O),I=R===1?75:48,X=be.current,De=ee-X.at,Fe=X.delta;if(X.at=ee,X.delta=O,(De>160||O*Fe<0)&&(X.stepped=!1,X.distance=0),Ge.current<=5e-4&&X.stepped){X.peak=Math.max(X.peak,se),se<X.peak*.7&&(X.trough=Math.min(X.trough,se));const re=se>=X.trough*1.5+4&&se>=Math.abs(Fe),Ee=O===Fe&&De>=40&&se>=Math.max(I,X.peak);Math.abs(se-Math.abs(Fe))>1&&(X.steadySince=ee);const ae=se>=X.peak*.8&&ee-X.steadySince>=260;if(!Ee&&!ae){if(!re){X.distance=0;return}if(X.distance===0||Math.abs(X.distance+O)<I){X.distance+=O;return}}X.stepped=!1}if(Ge.current>5e-4){X.distance=0;const re=ut.current;if(re&&Ge.current===1){const Ee=ee-re.lastAt>160||O*re.delta<0,ae=ee-re.at>450&&Math.abs(O)>=Math.abs(re.delta)&&Math.abs(O)>=12;if(re.lastAt=ee,re.delta=O,!Ee&&!ae)return}qe(O),ut.current=Ge.current===1?{at:ee,lastAt:ee,delta:O}:null;return}X.distance+=O,Math.abs(X.distance)>=I&&(je(Math.sign(X.distance)),X.distance=0,X.stepped=!0,X.steadySince=ee,X.peak=se,X.trough=1/0)}s.useEffect(()=>{function y(){const R=window.location.pathname.replace(/\/+$/,"")||"/",W=R.startsWith("/disc/")?R.slice(6):new URLSearchParams(window.location.search).get("story"),O=cn(W,Xe);O>=0?le(O,!1):(m||w)&&$()}return window.addEventListener("popstate",y),()=>window.removeEventListener("popstate",y)},[m,w,le,$]);function nt(){const y=new URL(window.location.href),R=y.pathname.startsWith("/disc/")||y.searchParams.has("story");if(R&&window.history.state?.discStory){window.history.back();return}R&&(y.pathname="/",y.searchParams.delete("story"),window.history.replaceState(window.history.state,"",y)),$()}Deck.useView({songs:Xe,index:f,song:ve,shelf:U,theme:N,open:Ct,detail:!!m,blocked:!!ne||ce||w,loading:ce,webgl:Be,indexOpen:ne==="index",browse:p,invalidate:zt,search:()=>{he(0);te("index")},select:i=>{if(m)le(i);else{p(i);u(i)}},enter:()=>le(f),close:nt});const st=h==="stack"&&!w&&!m&&!ne&&r.jsx("div",{className:"stage-seg",role:"group","aria-label":"Stack layout",children:[["wave","Wave"],["shelf","Shelf"]].map(([y,R])=>r.jsx("button",{type:"button",className:U===y?"stage-seg-btn active":"stage-seg-btn","aria-pressed":U===y,onClick:()=>K(y),children:R},y))});return r.jsxs("main",{className:ce?"archive is-loading":"archive",onWheel:m?pe:void 0,onTouchStart:y=>{const R=y.target,W=y.touches[0],O=m||h==="stack"&&!ce&&!w;ye.current=O&&!ne&&y.touches.length===1&&!(R instanceof Element&&R.closest('.ad-d2-scroll, input, [role="slider"]'))?{x:W.clientX,y:W.clientY,vertical:!1}:null},onTouchMove:y=>{const R=ye.current;if(!R||ne||y.touches.length!==1)return;const W=y.touches[0],O=R.y-W.clientY;if(!R.vertical){if(Math.max(Math.abs(O),Math.abs(W.clientX-R.x))<8)return;if(Math.abs(W.clientX-R.x)>Math.abs(O)){ye.current=null;return}R.vertical=!0}if(m)Ie(O);else if(!qe(O)){if(Math.abs(O)<40)return;je(Math.sign(O)),ye.current=null;return}!m&&Ge.current===1&&(ye.current=null),R.y=W.clientY},onTouchEnd:()=>{ye.current=null},onTouchCancel:()=>{ye.current=null},children:[r.jsxs("section",{className:`stage-shell mode-${h} layout-${U}${lt?" footer-open":""}${m?" detail-open":""}${jt?" detail-player-docked":""}`,onWheel:m?void 0:pe,"aria-label":h==="stack"?"CD stack collection":`${ve.title} 360° view`,children:[Be?r.jsx("div",{className:"stage",id:"case-stage",children:r.jsxs(fn,{dpr:[1,M0],frameloop:"demand",camera:{position:e?Kn:v==="wave"?_0:v==="shelf"?A0:v==="arc"?T0:R0,fov:e?31:v==="wave"?32:v==="shelf"?42:v==="arc"?40:7.2},gl:{alpha:!0,antialias:!1,preserveDrawingBuffer:!0,toneMapping:mn,toneMappingExposure:1.06},onCreated:({gl:y})=>{y.debug.checkShaderErrors=!1},children:[r.jsx(v0,{mode:h,theme:N,transparent:!0}),r.jsxs(s.Suspense,{fallback:null,children:[r.jsx(E0,{mode:h,theme:N,prepareInspect:j||w}),r.jsx(P0,{mode:h,layout:U,theme:N,enteringDetail:w,inspectProgressRef:dt}),(x||h==="stack")&&r.jsx(Bl,{albums:Xe,activeIndex:f,layout:U,entranceReplay:de,skipEntrance:Le,holdEntrance:ce,active:h==="stack",inspectTransition:w,inspectProgressRef:dt,footerProgressRef:Ge,footerInvalidateRef:zt,loaderSceneReadyRef:ht,theme:N,onCalloutAnchor:pt,onSelectIndex:y=>{w||(he(0),p(y))},onInspect:Je,onInspectTransitionDone:oe}),(j||h==="inspect"||w)&&r.jsx(s.Suspense,{fallback:null,children:r.jsx(L0,{hintRef:Te,album:Xe[T],open:Ct,active:h==="inspect",theme:N,animateEnter:!0,cameraView:D,cameraTick:_,detailVariant:m?C:null,detailScrollRef:Ke,playerBoundsRef:ot,detailInvalidateRef:Ze,isPlayingRef:et,onToggleLid:ue})})]})]})}):r.jsx("button",{type:"button",className:"fallback-wrap",onClick:()=>m?nt():le(f),"aria-label":m?"返回曲库":"查看歌曲",children:r.jsx(N0,{id:ve.coverId??ve.id})}),!It&&r.jsxs("header",{className:"stage-topbar",children:[r.jsxs("div",{className:"stage-topbar-left",children:[r.jsx("button",{type:"button",className:"stage-wordmark","aria-label":"DISC™ home",onClick:me,children:"DISC™"}),r.jsxs("nav",{className:"stage-h-list","aria-label":"Archive navigation",children:[r.jsx("button",{type:"button",className:ne==="index"?"stage-h-item":"stage-h-item muted","aria-expanded":ne==="index",onClick:()=>{he(0),te(y=>y==="index"?null:"index")},children:"曲库 ("+Xe.length+")"}),r.jsx(Deck.Sync,{}),!ne&&r.jsx(Deck.Now,{song:ve})]})]}),r.jsxs("div",{className:"stage-topbar-right",children:[!P&&st,ne==="disclaimer"?r.jsx("button",{type:"button",className:"stage-theme-button",id:"disclaimer-close","aria-label":"Close disclaimer",title:"Close",onClick:()=>te(null),children:r.jsx(Ta,{size:16,strokeWidth:1.75,"aria-hidden":"true"})}):r.jsx("button",{type:"button",className:"stage-theme-button","aria-label":N==="dark"?"Switch to light mode":"Switch to dark mode",title:N==="dark"?"Switch to light mode":"Switch to dark mode",onClick:y=>ke(N==="dark"?"light":"dark",y),children:N==="dark"?r.jsx(bn,{size:18,"aria-hidden":"true"}):r.jsx(wn,{size:18,"aria-hidden":"true"})})]})]}),!It&&!m&&!w&&h==="stack"&&!lt&&!ne&&r.jsx(n0,{calloutRef:Re,albumId:ve.id,note:ve.note,specTag:ve.specTag,revealed:!ce}),!It&&!m&&!w&&h==="stack"&&r.jsx(h0,{albums:Xe,activeSlot:f,selected:ve,mode:h,layout:U,revealed:!ce,onSelectAlbum:y=>{p(y)},layoutSwitch:P&&!lt?st:null,onStep:je,onExitInspect:J,onOpenIndex:()=>te(y=>y==="index"?null:"index"),onOpenColophon:()=>{te(null),he(1)}}),lt&&h==="stack"&&r.jsx(Fa,{theme:N,loaderStyle:Y,footerProgressRef:Ge,wakeFooterRef:ft,onClose:()=>Ue(0,900),onOpenIndex:()=>{he(0),te("index")},onOpenDesignSystem:()=>{he(0),d("design-system"),window.history.replaceState(null,"","/?view=design-system")},onOpenDisclaimer:()=>{he(0),te("disclaimer")},onOpenFeaturedStory:()=>le(),onReplayIntro:y=>at(y)}),ne==="disclaimer"?r.jsx(Yl,{onClose:()=>te(null)}):ne&&r.jsx("div",{className:"stage-drawer-backdrop",role:"presentation",onClick:()=>te(null),children:r.jsxs("aside",{className:`stage-drawer drawer-${ne}${ne==="index"?" archive-glass":""}`,onScroll:Mt,role:"dialog","aria-modal":"true","aria-label":ne==="index"?"本地曲库":"Archive colophon",onClick:y=>y.stopPropagation(),children:[r.jsxs("div",{className:"stage-drawer-head",children:[r.jsx("span",{className:"stage-drawer-kicker",children:ne==="index"?"本地曲库":"02 / Archive Colophon"}),r.jsx("button",{type:"button",className:"stage-h-item","aria-label":ne==="index"?"关闭曲库":void 0,onClick:()=>te(null),children:ne==="index"?r.jsx("span",{className:"index-close-icon",children:r.jsx(Ta,{size:18,"aria-hidden":"true"})}):r.jsxs(r.Fragment,{children:["Close ",r.jsx("span",{"aria-hidden":"true",children:"×"})]})})]}),ne==="index"?r.jsx(Deck.TrackIndex,{selected:f,onSelect:le,navigateTo:ln,showCover:Lt,hideCover:Mt,children:ea.createPortal(r.jsx("span",{ref:Qe,className:"flat-cd stage-index-cover",hidden:!0,children:r.jsx("img",{alt:""})}),document.body)}):r.jsxs("div",{className:"stage-colophon-grid",children:[r.jsxs("div",{className:"stage-colophon-col",children:[r.jsx("h2",{className:"stage-colophon-heading",children:"DISC™ Optical Archive"}),r.jsx("p",{className:"stage-colophon-copy",children:"An interactive monograph examining physical jewel-case materiality, polycarbonate refraction, and 1600nm compact-disc diffraction across sixteen pressings from 1993 to 2026."}),r.jsx("p",{className:"stage-colophon-legal",children:"Independent design & WebGL study. Non-commercial archival tribute."})]}),r.jsxs("div",{className:"stage-colophon-col",children:[r.jsx("span",{className:"stage-colophon-label",children:"Specification"}),r.jsxs("dl",{className:"stage-colophon-specs",children:[r.jsxs("div",{children:[r.jsx("dt",{children:"Format"}),r.jsx("dd",{children:"120mm Red Book CD-DA"})]}),r.jsxs("div",{children:[r.jsx("dt",{children:"Renderer"}),r.jsx("dd",{children:"WebGL 2 / Three.js / AgX"})]}),r.jsxs("div",{children:[r.jsx("dt",{children:"Typography"}),r.jsx("dd",{children:"Switzer, Geist Serif, Geist Mono"})]}),r.jsxs("div",{children:[r.jsx("dt",{children:"Grid"}),r.jsx("dd",{children:"12 / 8 / 4 Full-Bleed Swiss"})]})]})]}),r.jsxs("div",{className:"stage-colophon-col",children:[r.jsx("span",{className:"stage-colophon-label",children:"Navigation & Intro"}),r.jsxs("div",{className:"stage-colophon-links",children:[r.jsx("button",{type:"button",className:"stage-action-link",onClick:()=>{te(null),d("design-system"),window.history.replaceState(null,"","/?view=design-system")},children:"Design System ↗"}),r.jsx("button",{type:"button",className:"stage-action-link",onClick:()=>le(),children:"Featured Story: OK Transmitter ↗"})]}),r.jsxs("div",{className:"stage-colophon-intro",children:[r.jsx("span",{className:"stage-colophon-label",children:"Replay 3D Intro"}),r.jsx("div",{className:"stage-h-list",children:["01","02","03"].map(y=>r.jsxs("button",{type:"button",className:Y===y?"stage-h-item":"stage-h-item muted",onClick:()=>at(y),children:["Intro ",y]},y))})]})]})]})]})}),!It&&(B||_e&&h==="stack"&&!w)&&r.jsx(Hn,{onHome:me,parked:!B,styleVariant:Y,theme:N,replayKey:Ne,sceneReadyRef:Be?ht:void 0,onRevealStart:tt,onDone:bt}),!It&&V&&r.jsx(Jl,{onBeginKvReveal:He,onComplete:Gt})]}),m&&!ne&&r.jsx(Deck.Detail,{song:ve,onBack:nt,open:Ct,playingRef:et,invalidate:Ze,webgl:Be})]})}lc.createRoot(document.getElementById("root")).render(r.jsxs(gl,{effect:"Flux Ring Ripple",children:[r.jsx(wl,{}),r.jsx(Deck.Library,{stage:j0})]}));export{m0 as A,n0 as S,Vn as a,Nt as b,Uo as c,Pn as d,B0 as e,Dn as o,ir as s};
