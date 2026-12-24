// The existing camera culls cases beyond 9.2 positions. Keep two more on
// either side for texture loading without changing the visible distance.
const radius=11;
export const shelfSize=radius*2+1;
export function shelfStart(count,position){
  return Math.max(0,Math.min(count-shelfSize,Math.round(position)-radius))
}
export function shelfIndices(count,position){
  const start=shelfStart(count,position),size=Math.min(count,shelfSize),indices=[];
  for(let i=start;i<start+size;i++)indices[i%size]=i;
  return indices
}

// Slots keep their model, glazing, shaders and buffers. Only the printed
// sleeve, label artwork and per-track wear change when a slot wraps around.
export function createShelfPool({tracks,slots,loader,source,prepare,invalidate,colorSpace,labelRadius}){
  const count=slots.length,pending=new Map(),ready=new Map();
  let start=-1,center=0,disposed=false,dirty=true;
  const wanted=i=>!disposed&&i>=start&&i<start+count;

  function release(slot){
    slot.labelMat.map.dispose();
    slot.spine.material.map.dispose();
    slot.spine.mesh.geometry.dispose()
  }
  function install(index,cover){
    const slot=slots[index%count],song=tracks[index];
    cover.colorSpace=colorSpace;cover.anisotropy=16;cover.needsUpdate=true;
    const {geometry,texture}=prepare(song,cover);
    release(slot);
    slot.labelMat.map=cover;
    slot.spine.mesh.geometry=geometry;
    slot.spine.material.map=texture;
    const aspect=cover.image.naturalWidth/cover.image.naturalHeight||1;
    for(const geometry of slot.labelGeometries){
      const uv=geometry.getAttribute('uv'),position=geometry.getAttribute('position');
      const width=2*labelRadius*Math.max(aspect,1),height=2*labelRadius*Math.max(1/aspect,1);
      for(let i=0;i<uv.count;i++)uv.setXY(i,.5+position.getX(i)/width,.5-position.getZ(i)/height);
      uv.needsUpdate=true
    }
    const age=Math.max(.64,Math.min(1.08,1.08-((Number(song.year)||2018)-1993)/48));
    slot.wear.set((index+Math.floor(index/9))%2,Math.floor(index/2)%2,index*41%13/13-.5,age);
    slot.index=index
  }
  function load(index){
    const texture=loader.load(source(tracks[index]),cover=>{
      pending.delete(index);
      dirty=true;
      if(!wanted(index)){cover.dispose()}
      else ready.set(index,cover);
      if(!disposed)invalidate()
    },undefined,()=>{
      pending.delete(index);texture.dispose();
      dirty=true;
      // Retry on the next window change, never spin on a broken image.
      if(wanted(index))ready.set(index,null);
      if(!disposed)invalidate()
    });
    pending.set(index,texture)
  }
  function update(position){
    const next=shelfStart(tracks.length,position);
    if(next===start&&!dirty)return start;
    dirty=false;
    if(next!==start){
      start=next;
      for(const [i,texture] of ready){
        if(!wanted(i)||!texture){texture?.dispose();ready.delete(i)}
      }
    }
    center=Math.round(position);
    // Limit concurrent decodes and generate at most one new spine per frame.
    let applied=false;
    for(let d=0;d<count;d++){
      for(let side=0;side<(d?2:1);side++){
        const i=center+(side?-d:d);
        if(!wanted(i)||slots[i%count].index===i||pending.has(i))continue;
        if(ready.has(i)){
          const texture=ready.get(i);
          if(!texture)continue;
          if(applied){dirty=true;invalidate();return start}
          install(i,texture);ready.delete(i);applied=true
        }else if(pending.size<3)load(i)
      }
    }
    return start
  }
  function dispose(){
    disposed=true;
    for(const slot of slots)release(slot);
    for(const texture of ready.values())texture?.dispose();
    ready.clear();pending.clear()
  }
  return {update,dispose}
}

// Restrict both rulers to nearby tracks. Keep absolute positions for clicks
// and for the animated wheel rotation, including at either end of the shelf.
export function rulerKeys(total,selected,range){
  const first=Math.max(1,selected-range),last=Math.min(total,selected+range);
  return Array.from({length:last-first+1},(_,i)=>first+i)
}
