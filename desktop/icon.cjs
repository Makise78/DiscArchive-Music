'use strict';
// Orthographic view of the player's wireframe, seen from the side with the hinge on the right.
const fs=require('node:fs'),path=require('node:path');
const {Resvg}=require('@resvg/resvg-js');
const assets=path.resolve(__dirname,'../site/assets');
const worker=fs.readFileSync(path.join(assets,fs.readdirSync(assets).find(n=>n.startsWith('loaderWire.worker-'))),'utf8');
const model=worker.match(/const m=(\{lid:.*?\}),l=\[\];/)[1];
const points=JSON.parse(model.replace(/([a-z]+):/g,'"$1":').replace(/(^|[^\d])\./g,'$10.'));
const [,cx,outer,face,inner,hole,hub,spokes]=worker.match(
  /const c=([\d.]+),i=.*?;d\(c,0,([\d.]+),.*?\),d\(c,0,([\d.]+),.*?\),d\(c,0,([\d.]+),.*?\),d\(c,0,([\d.]+),.*?\),d\(c,0,([\d.]+),.*?\);const T=(\d+);/
).map(Number);
const round=v=>+v.toFixed(2);
function svg(size){
  const scale=size>=64?423:401;
  const x=v=>round(512-v*scale),y=v=>round(512-v*scale);
  const compact=size<48;
  const ring=(r,w,stroke='#f3f6ff')=>'<circle cx="'+x(cx)+'" cy="512" r="'+round(r*scale)+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
  const polygon=(list,stroke,width,fill='none')=>'<polygon points="'+list.map(([a,b])=>x(a)+','+y(b)).join(' ')+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'"/>';
  const ink='#090b10',white='#f4f7ff',gray='#9da7ba';
  const px=1024/size,weight=Math.max(8,px*1.22),line=Math.max(4.5,px*.84);
  const parts=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="'+size+'" height="'+size+'" fill="none" stroke-linejoin="round" stroke-linecap="round">'];
  parts.push(polygon(points.rear,ink,weight+Math.max(17,px*1.45),ink));
  if(size>=96){
    for(const p of points.pockets)parts.push(polygon(p,'#757f91',line));
    parts.push('<rect x="'+x(1.105)+'" y="'+y(.954)+'" width="'+round(2.038*scale)+'" height="'+round(1.908*scale)+'" rx="20" stroke="#8c94a4" stroke-width="'+line+'"/>');
  }
  parts.push(polygon(points.rear,white,weight));
  for(const v of (size>=96?[-.888,-.941,-1.071]:[-.92])){
    parts.push('<path d="M'+x(v)+' '+y(.977)+'V'+y(-.977)+'" stroke="'+(v===-.941?gray:white)+'" stroke-width="'+(compact?line:line*1.2)+'"/>');
  }
  if(size>=80)parts.push(ring(outer,line,gray),ring(inner,line,gray),ring(hub,line,gray));
  const count=size>=128?spokes:size>=64?28:size>=40?16:size>=24?12:8;
  let d='';
  for(let i=0;i<count;i++){
    const a=i*Math.PI*2/count,dx=Math.cos(a),dy=Math.sin(a);
    const start=compact?.365:size<80?.29:.25,end=compact?.78:.87;
    d+='M'+x(cx+start*dx)+' '+y(start*dy)+'L'+x(cx+end*dx)+' '+y(end*dy)
  }
  parts.push('<path d="'+d+'" stroke="'+(compact?'#d0d6e4':'#8993a6')+'" stroke-width="'+line+'"/>');
  parts.push(ring(face,weight),ring(compact?.17:hole,Math.max(line*1.4,px)));
  return parts.join('\n')+'\n</svg>'
}
const render=size=>new Resvg(svg(size)).render().asPng();
const sizes=[16,20,24,32,40,48,64,96,128,256],images=sizes.map(render);
const header=Buffer.alloc(6+16*sizes.length);
header.writeUInt16LE(1,2);header.writeUInt16LE(sizes.length,4);
let pos=header.length;
for(let i=0;i<sizes.length;i++){
  const p=6+16*i;
  header[p]=header[p+1]=sizes[i]%256;
  header.writeUInt16LE(1,p+4);header.writeUInt16LE(32,p+6);
  header.writeUInt32LE(images[i].length,p+8);header.writeUInt32LE(pos,p+12);
  pos+=images[i].length
}
fs.writeFileSync(path.join(__dirname,'disc.ico'),Buffer.concat([header,...images]));
fs.writeFileSync(path.join(__dirname,'disc.svg'),svg(1024));
fs.writeFileSync(path.join(__dirname,'disc.png'),render(512));

// Windows uses its own light/dark setting for the taskbar, independent of the player.
const controls=path.join(__dirname,'controls');
fs.mkdirSync(controls,{recursive:true});
const shapes={
  previous:'M3 4h3v16H3zM20 4v16L7 12z',
  play:'M6 3.5v17L20 12z',
  pause:'M5 4h5v16H5zM14 4h5v16h-5z',
  next:'M18 4h3v16h-3zM4 4v16l13-8z'
};
for(const [theme,ink] of [['light','#202020'],['dark','#ffffff']]){
  for(const [action,d] of Object.entries(shapes)){
    const source='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32">'+
      '<path d="'+d+'" fill="'+ink+'" stroke="'+ink+'" stroke-width="0.9" stroke-linejoin="round"/></svg>';
    fs.writeFileSync(path.join(controls,theme+'-'+action+'.png'),new Resvg(source).render().asPng())
  }
}
