'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');

test('every visible disc has a unique slot, including at both ends',async()=>{
  const {shelfIndices,shelfSize,rulerKeys}=await import('../site/assets/shelf-window.js');
  for(const n of [1,2,17,23,24,76,1000]){
    for(let pos=0;pos<n;pos+=.5){
      const indices=shelfIndices(n,pos);
      assert.equal(new Set(indices).size,Math.min(n,shelfSize));
      for(let i=Math.max(0,Math.ceil(pos-9.2));i<=Math.min(n-1,Math.floor(pos+9.2));i++)
        assert.equal(indices[i%indices.length],i)
    }
  }
  assert.equal(rulerKeys(1000,500,18).length,37);
  assert.equal(rulerKeys(1000,1000,26).at(-1),1000)
});

test('slot reuse prioritizes the current range, drops obsolete loads and disposes each texture',async()=>{
  const {createShelfPool,shelfIndices}=await import('../site/assets/shelf-window.js');
  const tracks=Array.from({length:1000},(_,index)=>({index}));
  const textures=[],loading=[];
  function texture(index){
    const data={index,image:{naturalWidth:800,naturalHeight:700},disposed:0,dispose(){this.disposed++}};
    textures.push(data);return data
  }
  const slots=shelfIndices(tracks.length,500).map(index=>({index,labelMat:{map:texture(index)},labelGeometries:[],
    spine:{mesh:{geometry:texture(index)},material:{map:texture(index)}},wear:{set(){}}}));
  const pool=createShelfPool({tracks,slots,invalidate(){},source:t=>t.index,
    prepare:(song,cover)=>{
      assert.equal(song.index,cover.index);
      return {geometry:texture(song.index),texture:texture(song.index)}
    },
    loader:{load(index,done){const cover=texture(index);loading.push(()=>done(cover));return cover}}});
  pool.update(500);
  assert.equal(loading.length,0);
  pool.update(503);assert.equal(loading.length,3);
  for(const to of [998,999,0,31,12,503]){
    for(let i=0;i<50;i++){
      pool.update(to);
      assert.ok(loading.length<=3);
      while(loading.length)loading.pop()()
    }
    assert.deepEqual(slots.map(s=>s.index),shelfIndices(1000,to));
    for(const s of slots)assert.equal(s.index,s.labelMat.map.index)
  }
  pool.update(700);pool.dispose();while(loading.length)loading.pop()();
  assert.ok(textures.every(t=>t.disposed===1))
});
