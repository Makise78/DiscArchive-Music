'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
test('crop handles preserve the fixed corner and keep source pixels in bounds',async()=>{
  const {resizeBox}=await import('../site/assets/crop.js');
  const photo={w:1000,h:600};
  assert.deepEqual(resizeBox({x:500,y:400},{x:-5,y:30},photo,'free','nw'),{x:0,y:30,w:500,h:370});
  assert.deepEqual(resizeBox({x:100,y:100},{x:980,y:550},photo,'square','se'),{x:100,y:100,w:500,h:500});
  assert.deepEqual(resizeBox({x:200,y:500},{x:900,y:110},photo,'native','ne'),{x:200,y:80,w:700,h:420});
  assert.deepEqual(resizeBox({x:912,y:44},{x:110,y:500},photo,'free'),{x:110,y:44,w:802,h:456});
  for(const mode of ['free','square','native'])for(const corner of ['nw','ne','sw','se']){
    for(const size of [photo,{w:30,h:600},{w:600,h:30}]){
      const box=resizeBox({x:18,y:22},{x:-80,y:2000},size,mode,corner);
      assert.ok(box.x>=0&&box.y>=0&&box.w>=1&&box.h>=1);
      assert.ok(box.x+box.w<=size.w&&box.y+box.h<=size.h);
      if(mode==='square')assert.equal(box.w,box.h)
    }
  }
});
