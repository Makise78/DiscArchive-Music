// React selects whole songs. The WebGL stack follows the fractional position between them.
export function createDiscDrag(){
  const drag={position:null,bind};
  return drag;

  function bind(count,current,browse,invalidate){
    const stage=document.querySelector('.mode-stack > :is(.stage,.fallback-wrap)');
    if(!stage||count<2)return;
    let hold=null,skipClick=false;

    function down(e){
      if(e.pointerType!=='mouse'||e.button!==0||e.defaultPrevented)return;
      if(hold)finish();
      skipClick=false;
      const step=Math.max(65,Math.min(108,stage.clientHeight*.105));
      hold={id:e.pointerId,target:e.target,x:e.clientX,y:e.clientY,axis:null,index:current(),step};
      // Keep the original canvas as the click target, including on a simple press.
      e.target.setPointerCapture(e.pointerId)
    }
    function move(e){
      if(!hold||e.pointerId!==hold.id)return;
      if(!(e.buttons&1)){finish();return}
      const dx=hold.x-e.clientX,dy=hold.y-e.clientY;
      if(!hold.axis){
        if(Math.hypot(dx,dy)<6)return;
        hold.axis=Math.abs(dx)>=Math.abs(dy)?'x':'y';
        skipClick=true;
        stage.classList.add('is-disc-dragging')
      }
      e.preventDefault();
      e.stopPropagation();
      const delta=hold.axis==='x'?dx:dy;
      // Bound each increment so reversing direction at either end responds immediately.
      drag.position=Math.min(count-1,Math.max(0,(drag.position??hold.index)+delta/hold.step));
      hold.x=e.clientX;hold.y=e.clientY;
      const index=Math.round(drag.position);
      if(index!==hold.index){hold.index=index;browse(index)}
      invalidate.current?.()
    }
    function finish(e){
      if(!hold||(e?.pointerId!=null&&hold.id!==e.pointerId))return;
      const {target,id}=hold;
      hold=null;
      if(drag.position!==null){
        drag.position=null;
        stage.classList.remove('is-disc-dragging');
        invalidate.current?.()
      }
      if(target.hasPointerCapture(id))target.releasePointerCapture(id)
    }
    function click(e){
      if(!skipClick||!e.detail)return;
      skipClick=false;
      e.preventDefault();e.stopImmediatePropagation()
    }
    // Releases can land outside the canvas when a window or a dialog takes focus.
    const controller=new AbortController(),options={capture:true,signal:controller.signal};
    stage.addEventListener('pointerdown',down,options);
    stage.addEventListener('click',click,options);
    window.addEventListener('pointermove',move,options);
    for(const name of ['pointerup','pointercancel','lostpointercapture','blur'])
      window.addEventListener(name,finish,{...options,capture:name!=='blur'});
    return ()=>{
      finish();
      controller.abort()
    }
  }
}
