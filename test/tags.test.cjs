'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs/promises');
const {createPlayer}=require('../player.cjs');

function silentWav(){
  const wav=Buffer.alloc(44+8000);
  wav.write('RIFF');wav.writeUInt32LE(wav.length-8,4);wav.write('WAVEfmt ',8);
  wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22);
  wav.writeUInt32LE(8000,24);wav.writeUInt32LE(8000,28);wav.writeUInt16LE(1,32);
  wav.writeUInt16LE(8,34);wav.write('data',36);wav.writeUInt32LE(8000,40);wav.fill(128,44);
  return wav
}
async function fixture(t){
  const tmp=await fs.mkdtemp(path.join(__dirname,'tag-test-'));
  const dir=path.join(tmp,'音乐'),file=path.join(dir,'样本.wav');
  await fs.mkdir(dir);await fs.writeFile(file,silentWav());
  const app=createPlayer(dir,{configFile:path.join(tmp,'settings.json')});
  t.after(async()=>{
    app.server.close();app.server.closeAllConnections();
    if(path.dirname(path.resolve(tmp))===__dirname&&path.basename(tmp).startsWith('tag-test-'))
      await fs.rm(tmp,{recursive:true,force:true})
  });
  const {address,data:initial}=await app.start();
  assert.equal(initial.needsScan,true);
  assert.equal(initial.tracks.length,0);
  const scan=()=>fetch(address+'api/library/scan',{method:'POST',headers:{
    'Content-Type':'application/json',Origin:new URL(address).origin},body:'{}'}).then(r=>r.json());
  const data=await scan();
  const url=song=>new URL(song.audio.replace('/listen/','/api/tags/'),address);
  const send=(song,fields,cover)=>fetch(url(song),{method:'POST',
    headers:{'Content-Type':'application/json',Origin:new URL(address).origin},body:JSON.stringify({fields,cover})});
  const batch=(songs,fields,cover)=>fetch(address+'api/tags/batch',{method:'POST',
    headers:{'Content-Type':'application/json',Origin:new URL(address).origin},
    body:JSON.stringify({tracks:songs.map(({id,slotKey})=>({id,slotKey})),fields,cover})});
  return {url,send,batch,address,file,dir,track:data.tracks[0],tmp,scan}
}
test('library reads, tag saves and startup keep the last manual scan',async t=>{
  const {dir,address,track,send,tmp,scan}=await fixture(t);
  await fs.writeFile(path.join(dir,'放入后尚未扫描.wav'),silentWav());
  const get=()=>fetch(address+'api/library').then(r=>r.json());
  assert.equal((await get()).tracks.length,1);
  const saved=await (await send(track,{title:'标签更新'})).json();
  assert.equal(saved.library.tracks.length,1);
  const restored=createPlayer(dir,{configFile:path.join(tmp,'settings.json')});
  t.after(()=>{restored.server.close();restored.server.closeAllConnections()});
  const {data}=await restored.start();
  assert.deepEqual(data.tracks,saved.library.tracks);
  assert.equal((await scan()).tracks.length,2);
  assert.equal((await get()).tracks.length,2)
});
test('restored tags work with 1.4 indexes, validate changes and keep device IDs after saving',async t=>{
  const {tmp,dir,file}=await fixture(t);
  const configFile=path.join(tmp,'settings.json'),index=path.join(tmp,'settings-index.json');
  const read=async()=>JSON.parse(await fs.readFile(index,'utf8'));
  const legacy=await read();
  assert.equal(legacy.records[0].stat.dev,(await fs.stat(file)).dev);
  delete legacy.records[0].stat.dev;
  await fs.writeFile(index,JSON.stringify(legacy));
  const player=createPlayer(dir,{configFile});
  t.after(()=>{player.server.close();player.server.closeAllConnections()});
  const {address,data}=await player.start();
  const endpoint=song=>new URL(song.audio.replace('/listen/','/api/tags/'),address);
  const url=endpoint(data.tracks[0]);
  assert.equal((await fetch(url)).status,200);
  assert.deepEqual(await read(),legacy);
  const saved=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json',Origin:new URL(address).origin},
    body:JSON.stringify({fields:{title:'旧索引编辑'}})});
  assert.equal(saved.status,200);
  const track=(await saved.json()).library.tracks[0];
  assert.equal(track.title,'旧索引编辑');
  assert.equal((await read()).records[0].stat.dev,(await fs.stat(file)).dev);
  const next=createPlayer(dir,{configFile});
  t.after(()=>{next.server.close();next.server.closeAllConnections()});
  const restarted=await next.start();
  const restored=new URL(endpoint(track).pathname,restarted.address);
  assert.equal((await fetch(restored)).status,200);
  await fs.appendFile(file,'changed');
  assert.equal((await fetch(restored)).status,409)
});
test('overlapping folders scan once and editing the second copy of a filename leaves the first untouched',async t=>{
  const {address,tmp,dir,file,track,send}=await fixture(t);
  const second=path.join(tmp,'第二个目录'),nested=path.join(second,'专辑');
  await fs.mkdir(nested,{recursive:true});
  await fs.writeFile(path.join(second,'样本.wav'),silentWav());
  await fs.writeFile(path.join(second,'样本.lrc'),'第二份歌词');
  await fs.writeFile(path.join(nested,'另一首.wav'),silentWav());
  const change=folders=>fetch(new URL('/api/library/settings',address),{method:'POST',
    headers:{'Content-Type':'application/json',Origin:new URL(address).origin},body:JSON.stringify({folders,recursive:true})});
  const merged=await (await change([dir,second,dir,nested])).json();
  assert.deepEqual(merged.folders,[dir,second,nested]);
  assert.equal(merged.tracks.length,3);
  assert.equal(merged.tracks[0].audio,track.audio);
  assert.equal(merged.tracks[0].fileName,path.basename(file));
  const other=merged.tracks.find(s=>s.directory===second);
  assert.notEqual(other.id,track.id);
  const lyrics=new URL(other.audio.replace('/listen/','/lyrics/'),address);
  assert.equal(await (await fetch(lyrics)).text(),'第二份歌词');
  const updated=await (await send(other,{title:'仅修改副本'})).json();
  assert.equal(updated.library.tracks.find(s=>s.id===other.id).title,'仅修改副本');
  assert.deepEqual(await fs.readFile(file),silentWav());
  const configFile=path.join(tmp,'settings.json');
  assert.deepEqual(JSON.parse(await fs.readFile(configFile,'utf8')).folders,merged.folders);
  const select=trackId=>fetch(new URL('/api/library/selection',address),{method:'POST',
    headers:{'Content-Type':'application/json',Origin:new URL(address).origin},body:JSON.stringify({trackId})});
  assert.equal((await select(other.id)).status,204);
  assert.equal((await select('not-in-library')).status,409);
  for(const bad of [[],[dir,'relative'],[dir,path.join(tmp,'missing')]])assert.equal((await change(bad)).status,400);
  const restart=createPlayer(undefined,{configFile});
  t.after(()=>{restart.server.close();restart.server.closeAllConnections()});
  const {data,address:restored}=await restart.start();
  assert.equal(data.tracks.length,3);
  assert.equal((await (await fetch(new URL('/api/library',restored))).json()).activeDirectory,second);
  const remaining=await (await change([nested,second])).json();
  assert.equal(remaining.tracks.length,2);
  assert.deepEqual(new Set(remaining.tracks.map(s=>s.audio)),new Set(data.tracks.slice(1).map(s=>s.audio)));
  assert.equal((await fetch(new URL(track.audio,address))).status,404);
  assert.deepEqual(await fs.readFile(file),silentWav());
  assert.equal((await (await change([dir])).json()).activeDirectory,null)
});
test('load a legacy folder and keep working when another root goes offline',async t=>{
  const {tmp,dir,track}=await fixture(t);
  const configFile=path.join(tmp,'legacy.json');
  const start=async settings=>{
    await fs.writeFile(configFile,JSON.stringify(settings));
    const app=createPlayer(undefined,{configFile});
    t.after(()=>{app.server.close();app.server.closeAllConnections()});
    await app.start();
    await app.db.refresh();
    return app.db
  };
  const legacy=await start({folder:dir,recursive:true});
  assert.deepEqual(legacy.current().folders,[dir]);
  assert.equal(legacy.current().recursive,true);
  const missing=path.join(tmp,'移动硬盘');
  const db=await start({folders:[missing,dir],recursive:false});
  assert.deepEqual(db.current().unavailable,[missing]);
  assert.equal(db.current().tracks[0].audio,track.audio);
  await fs.mkdir(missing);await fs.writeFile(path.join(missing,'新歌.wav'),silentWav());
  const reconnected=await db.refresh();
  assert.deepEqual(reconnected.unavailable,[]);
  assert.equal(reconnected.tracks.length,2)
});
test('save fields and cover without a backup, preserve samples and reload metadata',async t=>{
  const {url,send,address,file,track,tmp,dir}=await fixture(t);
  const originalId=(await fs.stat(file,{bigint:true})).ino;
  const fields={title:'新歌名',artist:'歌手',date:'2025',composer:'作曲',track:'3',tracktotal:'12',
    lyrics:'[00:00]第一行\n[00:01]第二行'};
  const png='iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=';
  const response=await send(track,fields,{action:'replace',data:png,width:1,height:1});
  const saved=await response.json();
  assert.equal(response.status,200,saved.error);
  assert.equal(Object.hasOwn(saved,'backup'),false);
  assert.deepEqual((await fs.readFile(file)).subarray(44,8044),silentWav().subarray(44));
  const next=saved.library.tracks[0];
  assert.equal(next.title,fields.title);assert.equal(next.year,'2025');assert.equal(next.seconds,1);
  assert.notEqual(track.audio,next.audio);
  assert.equal((await send(track,{title:'过期'})).status,409);
  const cover=await fetch(address+'index-covers/'+next.coverId+'.webp');
  assert.equal(Buffer.from(await cover.arrayBuffer()).toString('base64'),png);
  assert.equal(await fetch(new URL(next.audio.replace('/listen/','/lyrics/'),address)).then(r=>r.text()),fields.lyrics);
  const update=await send(next,{tracktotal:'14',artist:''},{action:'clear'}).then(r=>r.json());
  const read=await fetch(url(update.library.tracks[0])).then(r=>r.json());
  assert.equal(Object.hasOwn(read,'backupDir'),false);
  assert.equal((await fs.stat(file,{bigint:true})).ino,originalId);
  await fs.rename(file,file+'.moved');
  await fs.rename(file+'.moved',file);
  assert.deepEqual(await fs.readdir(dir),['样本.wav']);
  await assert.rejects(fs.stat(path.join(tmp,'tag-backups')),{code:'ENOENT'});
  assert.equal(read.pictures,0);assert.equal(read.fields.track,'3');assert.equal(read.fields.tracktotal,'14');
  assert.equal(read.fields.composer,fields.composer);assert.equal(read.fields.artist||'','')
});
test('reject invalid edits and external changes without touching the source',async t=>{
  const {send,file,dir,track,tmp}=await fixture(t);
  assert.equal((await send(track,{track:'-1'})).status,400);
  assert.equal((await send(track,{},{action:'replace',data:'bad',width:1,height:1})).status,400);
  assert.equal((await send(track,{unknown:'bad'})).status,422);
  assert.equal((await send(track,{artist:'未保存',date:'invalid-date'})).status,422);
  assert.deepEqual(await fs.readFile(file),silentWav());
  await fs.appendFile(file,'changed');
  assert.equal((await send(track,{artist:'过期'})).status,409);
  assert.deepEqual(await fs.readdir(dir),['样本.wav']);
  await assert.rejects(fs.stat(path.join(tmp,'tag-backups')),{code:'ENOENT'});
  assert.deepEqual(await fs.readFile(file),Buffer.concat([silentWav(),Buffer.from('changed')]))
});
test('single and batch saves never create, update or prune legacy backups',async t=>{
  const {tmp,send,track,batch,dir}=await fixture(t);
  const old=path.join(tmp,'tag-backups');
  // More than ten entries catches a regression to the old retention policy.
  for(let i=0;i<11;i++){
    const sub=path.join(old,String(20260101000000000n+BigInt(i))+'-abcdef01');
    await fs.mkdir(sub,{recursive:true});
    await fs.writeFile(path.join(sub,'样本.wav.bak'),'legacy '+i)
  }
  const list=async()=>(await fs.readdir(old,{recursive:true})).sort();
  const before=await list();
  const first=await send(track,{artist:'单曲'}).then(r=>r.json());
  const second=await batch(first.library.tracks,{album:'批量'}).then(r=>r.json());
  assert.equal(second.library.tracks[0].album,'批量');
  assert.deepEqual(await list(),before);
  assert.equal(await fs.readFile(path.join(old,'20260101000000000-abcdef01','样本.wav.bak'),'utf8'),'legacy 0');
  assert.deepEqual(await fs.readdir(dir),['样本.wav'])
});
test('batch checks the complete selection and shared fields before writing',async t=>{
  const {batch,track,file,address}=await fixture(t);
  for(const [songs,fields,cover] of [
    [[],{artist:'x'}],[[track,track],{artist:'x'}],[[track,{}],{artist:'x'}],
    [[track],{title:'x'}],[[track],{artist:' '}],[[track],{lyrics:'x'}],[[track],{track:'3'}],
    [[track],{},{action:'clear'}],[[track],{}]
  ])assert.equal((await batch(songs,fields,cover)).status,400);
  assert.equal((await fetch(address+'api/tags/batch',{method:'POST',body:'{}'})).status,403);
  assert.deepEqual(await fs.readFile(file),silentWav())
});
test('batch preserves distinct tags, skips stale files and leaves no backup or work copies',async t=>{
  const {batch,dir,file,send,track,url,address,tmp}=await fixture(t);
  const fields={title:'独立标题',lyrics:'测试文本',track:'4',genre:'保留'};
  await send(track,fields);
  const nested=path.join(dir,'第二张');
  await fs.mkdir(nested);
  const copy=path.join(nested,path.basename(file)),changed=path.join(dir,'已变更.wav');
  await fs.writeFile(copy,silentWav());await fs.writeFile(changed,silentWav());
  await fs.writeFile(path.join(dir,'未选中.wav'),silentWav());
  const {tracks}=await fetch(address+'api/library/settings',{method:'POST',
    headers:{'Content-Type':'application/json',Origin:new URL(address).origin},
    body:JSON.stringify({folders:[dir],recursive:true})}).then(r=>r.json());
  const first=tracks.find(s=>s.id===track.id),second=tracks.find(s=>s.directory===nested);
  const other=tracks.find(s=>s.fileName==='未选中.wav'),stale=tracks.find(s=>s.fileName==='已变更.wav');
  await fs.appendFile(changed,'changed');
  await fs.writeFile(path.join(dir,'未扫描.wav'),silentWav());
  const png='iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=';
  const shared={artist:'同一位',album:'同一张'};
  const before=(await fs.readdir(dir,{recursive:true})).sort();
  const identities=async()=>Promise.all([file,copy].map(async f=>(await fs.stat(f,{bigint:true})).ino));
  const ids=await identities();
  const result=await batch([first,stale,second],shared,{action:'replace',data:png,width:1,height:1}).then(r=>r.json());
  const {library,results}=result;
  assert.equal(library.tracks.length,4);
  assert.deepEqual(results.map(r=>!!r.error),[false,true,false]);
  assert.match(results[1].error,/文件已变化/);
  assert.equal(Object.hasOwn(result,'backup'),false);
  assert.deepEqual(await identities(),ids);
  assert.deepEqual((await fs.readdir(dir,{recursive:true})).sort(),before);
  await assert.rejects(fs.stat(path.join(tmp,'tag-backups')),{code:'ENOENT'});
  assert.deepEqual(await fs.readFile(changed),Buffer.concat([silentWav(),Buffer.from('changed')]));
  const updated=s=>library.tracks.find(t=>t.id===s.id);
  for(const item of [stale,other])assert.deepEqual(updated(item),item);
  for(const item of [first,second]){
    const next=updated(item);
    assert.notEqual(next.slotKey,item.slotKey);
    const actual=await fetch(url(next)).then(r=>r.json());
    for(const [key,v] of Object.entries(shared))assert.equal(actual.fields[key],v);
    for(const [key,v] of Object.entries(fields))assert.equal(actual.fields[key]||'',item===first?v:'');
    assert.equal(actual.pictures,1);
    const image=await fetch(address+'index-covers/'+next.coverId+'.webp');
    assert.equal(Buffer.from(await image.arrayBuffer()).toString('base64'),png)
  }
  const retry=await batch([first],{album:'过期'}).then(r=>r.json());
  assert.match(retry.results[0].error,/已变更/);
  assert.equal(retry.library.revision,library.revision);
  assert.equal(await fetch(address+'api/tags/progress').then(r=>r.json()),null)
});
