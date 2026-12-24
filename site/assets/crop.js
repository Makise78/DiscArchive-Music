const clamp=(n,min,max)=>Math.max(min,Math.min(n,max));
const ratios=[['square','1:1'],['native','原图比例'],['free','自由']];
function centered({w,h},mode){
  const size=Math.min(w,h);
  return mode==='square'?{x:Math.round((w-size)/2),y:Math.round((h-size)/2),w:size,h:size}:{x:0,y:0,w,h}
}
function translate(box,dx,dy,size){
  return {...box,x:clamp(box.x+dx,0,size.w-box.w),y:clamp(box.y+dy,0,size.h-box.h)}
}
// Keep the opposite corner anchored while fitting the requested ratio inside the source.
export function resizeBox(anchor,point,size,mode,corner){
  const sx=corner?(corner.includes('w')?-1:1):(point.x<anchor.x?-1:1);
  const sy=corner?(corner.includes('n')?-1:1):(point.y<anchor.y?-1:1);
  const maxW=sx===1?size.w-anchor.x:anchor.x,maxH=sy===1?size.h-anchor.y:anchor.y;
  if(!maxW||!maxH)return null;
  let w=clamp(sx*(point.x-anchor.x),1,maxW),h=clamp(sy*(point.y-anchor.y),1,maxH);
  if(mode!=='free'){
    const ratio=mode==='square'?1:size.w/size.h;
    const extent=Math.min(Math.max(w,h*ratio),maxW,maxH*ratio);
    w=clamp(Math.round(extent),1,maxW);h=clamp(Math.round(extent/ratio),1,maxH)
  }
  return {x:anchor.x+(sx<0?-w:0),y:anchor.y+(sy<0?-h:0),w,h}
}

export function createCropEditor({createElement:h,useState,useRef,Fragment}){
  return function CropEditor({source,selection,apply,cancel}){
    const image=useRef(null),drag=useRef(null);
    const [size,setSize]=useState(null),[box,setBox]=useState(null);
    const [mode,setMode]=useState(selection?.mode||'square'),[error,setError]=useState('');
    function loaded({target}){
      const dims={w:target.naturalWidth,h:target.naturalHeight};
      setSize(dims);setBox(selection?.box||centered(dims,mode))
    }
    function reset(value){
      setMode(value);setBox(centered(size,value));setError('')
    }
    function point(e,bound=false){
      const rect=image.current.getBoundingClientRect();
      const x=Math.round((e.clientX-rect.left)*size.w/rect.width),y=Math.round((e.clientY-rect.top)*size.h/rect.height);
      return bound?{x:clamp(x,0,size.w),y:clamp(y,0,size.h)}:{x,y}
    }
    function start(e){
      if(!box||e.button!==0||drag.current)return;
      e.preventDefault();e.currentTarget.focus();e.currentTarget.setPointerCapture(e.pointerId);
      const corner=e.target.dataset.corner,origin=point(e,!corner);
      const anchor=corner?{x:box.x+(corner.includes('w')?box.w:0),y:box.y+(corner.includes('n')?box.h:0)}:origin;
      drag.current={id:e.pointerId,box,origin,anchor,corner,move:!corner&&!!e.target.closest('.crop-box')};
      setError('')
    }
    function move(e){
      const d=drag.current;
      if(!d||d.id!==e.pointerId)return;
      const pos=point(e),dx=pos.x-d.origin.x,dy=pos.y-d.origin.y;
      if(d.corner){
        // Use the drag distance, so grabbing inside a handle never shifts the selection.
        const sx=d.corner.includes('w')?-1:1,sy=d.corner.includes('n')?-1:1;
        pos.x=d.anchor.x+sx*d.box.w+dx;pos.y=d.anchor.y+sy*d.box.h+dy;
        if(mode!=='free'){
          const ratio=mode==='square'?1:size.w/size.h;
          if(Math.abs(dx)>Math.abs(dy)*ratio)pos.y=d.anchor.y;
          else pos.x=d.anchor.x
        }
      }
      const next=d.move?translate(d.box,dx,dy,size):resizeBox(d.anchor,pos,size,mode,d.corner);
      if(next)setBox(next)
    }
    function nudge(e){
      const delta={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
      if(!delta||!box)return;
      e.preventDefault();
      const step=e.shiftKey?10:1;
      setBox(translate(box,delta[0]*step,delta[1]*step,size))
    }
    function finish(){
      const {x,y,w,h}=box;
      if(w>12000||h>12000||w*h>40000000)return setError('选区尺寸过大，请缩小选区。');
      if(w===size.w&&h===size.h)return apply(source.action?source:null);
      const canvas=document.createElement('canvas');
      try{
        canvas.width=w;canvas.height=h;
        canvas.getContext('2d').drawImage(image.current,x,y,w,h,0,0,w,h);
        // Preserve transparency, and use the original file on every subsequent edit.
        const url=canvas.toDataURL(source.url.startsWith('data:image/jpeg')?'image/jpeg':'image/png',.96);
        if(url==='data:,')throw Error();
        if(url.length>10*1024*1024*4/3+32)return setError('裁剪结果超过 10 MB，请缩小选区。');
        apply({action:'replace',width:w,height:h,url,source,selection:{mode,box}})
      }catch{setError('无法裁剪图片，请缩小选区或换一张封面。')}
      finally{canvas.width=canvas.height=0}
    }
    const button=(text,onClick,props)=>h('button',{type:'button',onClick,disabled:!box,...props},text);
    return h(Fragment,null,
      h('header',null,h('div',null,h('h2',{id:'crop-heading'},'裁剪封面'),
        h('p',null,'拖动选区移动，拖动四角缩放，也可在框外重新选取。')),
        button('重置',()=>reset(mode))),
      h('div',{className:'tag-content crop-content'},
        h('div',{className:'crop-stage'},
          h('div',{className:'crop-image',tabIndex:0,role:'group','aria-label':'裁剪选区，方向键微调位置',
            style:size?{'--ratio':size.w/size.h}:undefined,onKeyDown:nudge,
            onPointerDown:start,onPointerMove:move,onLostPointerCapture:e=>{if(drag.current?.id===e.pointerId)drag.current=null}},
            h('img',{ref:image,src:source.url,alt:'待裁剪封面',draggable:false,onLoad:loaded,onError:()=>setError('无法加载这张封面。')}),
            box&&h('div',{className:'crop-box',style:{left:box.x*100/size.w+'%',top:box.y*100/size.h+'%',
              width:box.w*100/size.w+'%',height:box.h*100/size.h+'%'}},
              ['nw','ne','se','sw'].map(c=>h('i',{key:c,'data-corner':c}))))),
        h('div',{className:'crop-tools'},h('div',{role:'group','aria-label':'裁剪比例'},
          ratios.map(([key,label])=>button(label,()=>key==='free'?setMode(key):reset(key),{key,'aria-pressed':mode===key}))),
          box&&h('output',null,box.w+' × '+box.h+' px'))),
      h('footer',null,
        h('div',{className:'tag-note',role:error?'alert':'status'},error||'保存标签后生效'),
        button('取消',cancel,{disabled:false}),
        button('使用原图',()=>apply(source.action?source:null)),
        button('应用裁剪',finish,{className:'tag-save'})))
  }
}
