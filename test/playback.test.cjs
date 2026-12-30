'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises'),os=require('node:os'),path=require('node:path');
const {createPlayer}=require('../player.cjs');

test('distinguish track end from manual skips and respect folder bounds',async()=>{
  const {createPlayOrder}=await import('../site/assets/play-order.js');
  const {step}=createPlayOrder(),songs=[1,2,3];
  assert.equal(step(songs,2,1,'order',true),null);
  assert.equal(step(songs,1,1,'order',true),2);
  assert.equal(step(songs,2,1,'loop',true),0);
  assert.equal(step(songs,0,-1,'loop'),2);
  assert.equal(step(songs,1,1,'single',true),1);
  assert.equal(step(songs,1,1,'single'),2);
  assert.equal(step([],0,1,'shuffle'),null);
  assert.equal(step([1],0,1,'shuffle'),0)
});

test('shuffle visits the folder once per round, allows retracing steps and resets on folder change',async()=>{
  const {createPlayOrder}=await import('../site/assets/play-order.js');
  const {step}=createPlayOrder(()=>.33),songs=[1,2,3,4,5,6];
  let i=2;
  for(let round=0;round<12;round++){
    const seen=new Set([i]);
    for(let k=1;k<songs.length;k++){
      i=step(songs,i,1,'shuffle',true);
      assert.ok(i>=0&&i<songs.length&&!seen.has(i));seen.add(i)
    }
    const end=i;
    i=step(songs,i,1,'shuffle',true);
    assert.notEqual(i,end);
    assert.equal(step(songs,i,-1,'shuffle'),end);
    assert.equal(step(songs,end,1,'shuffle'),i)
  }
  const pair=[7,8];
  assert.equal(step(pair,1,1,'shuffle'),0);
  assert.equal(step(pair,0,1,'shuffle'),1)
});

test('play mode survives a server restart independently of music settings and index',async t=>{
  const dir=await fs.mkdtemp(path.join(os.tmpdir(),'disc-mode-'));
  const configFile=path.join(dir,'library.json');
  t.after(()=>fs.rm(dir,{recursive:true,force:true}));
  async function run(testServer){
    const player=createPlayer(dir,{configFile});
    const {address}=await player.start();
    try{
      const send=mode=>fetch(address+'api/playback',{method:'POST',headers:{Origin:new URL(address).origin,
        'Content-Type':'application/json'},body:JSON.stringify({mode})});
      const read=async()=> (await (await fetch(address+'api/library')).json()).playMode;
      await testServer(send,read)
    }finally{player.server.close();player.server.closeAllConnections()}
  }
  await run(async(send,read)=>{
    assert.equal(await read(),'loop');
    assert.equal((await send('shuffle')).status,200);
    assert.equal((await send('bad')).status,400);
    assert.equal(await read(),'shuffle')
  });
  await run(async(_,read)=>assert.equal(await read(),'shuffle'));
  assert.deepEqual(await fs.readdir(dir),['library-playback.json'])
});

test('the three built-in backgrounds serve playable byte ranges without a library scan',async t=>{
  const dir=await fs.mkdtemp(path.join(os.tmpdir(),'disc-bg-'));
  const player=createPlayer(dir,{configFile:path.join(dir,'library.json')});
  t.after(async()=>{player.server.close();player.server.closeAllConnections();await fs.rm(dir,{recursive:true,force:true})});
  const {address}=await player.start();
  for(const id of ['aurora','snow','stars']){
    const file=address+'assets/sky-'+id;
    const preview=await fetch(file+'.webp',{method:'HEAD'});
    assert.equal(preview.headers.get('content-type'),'image/webp');
    const res=await fetch(file+'.mp4',{headers:{Range:'bytes=0-11'}});
    assert.equal(res.status,206);
    assert.equal(res.headers.get('content-type'),'video/mp4');
    assert.match(res.headers.get('content-range'),/^bytes 0-11\/\d+$/);
    assert.equal(Buffer.from(await res.arrayBuffer()).toString('ascii',4,8),'ftyp');
    const missing=await fetch(file+'.mp4',{headers:{Range:'bytes=999999999-'}});
    assert.equal(missing.status,416)
  }
});
