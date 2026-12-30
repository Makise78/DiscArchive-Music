'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto');
const {createUpdater,newer,verifyManifest,preferences,releases}=require('../desktop/updates.cjs');

const {publicKey,privateKey}=crypto.generateKeyPairSync('ed25519');
const bytes=Buffer.from('download fixture');
const asset={size:bytes.length,sha256:crypto.createHash('sha256').update(bytes).digest('hex')};
function release(version='1.10.0',files={Setup:asset,Portable:asset}){
  const payload={version,files,notes:'更新说明'};
  return {payload,signature:crypto.sign(null,Buffer.from(JSON.stringify(payload)),privateKey).toString('base64')}
}
function fixture(t,{portable=false,manifest=release(),response=()=>new Response(bytes)}={}){
  const folder=fs.mkdtempSync(path.join(os.tmpdir(),'disc-qa-'));
  t.after(()=>fs.rmSync(folder,{recursive:true,force:true}));
  const events=[],urls=[],notices=[];
  const opts={folder,version:'1.7.0',publicKey,packaged:true,portable:portable?path.join(folder,'播放器.exe'):undefined,
    publish:state=>events.push(state),notify:version=>notices.push(version),
    fetch:async(url,options)=>{
      urls.push(url);
      if(url.endsWith('disc-update.json'))return Response.json(manifest);
      return response(options)
    }};
  return {folder,client:createUpdater(opts),opts,events,urls,notices}
}
test('only stable, strictly newer releases qualify',()=>{
  assert(newer('1.10.0','1.7.0'));
  for(const v of ['1.7.0','1.6.9','1.10.0-beta','1.8','2.0.00','1.8.0/../../x',null])
    assert(!newer(v,'1.7.0'))
});
test('release must be signed, valid and match the selected package',()=>{
  const changed=release();changed.payload.notes='edited';
  assert.throws(()=>verifyManifest(changed,'Portable',publicKey));
  assert.throws(()=>verifyManifest(release(),'Portable'));
  assert.throws(()=>verifyManifest(release('1.8.0',{Setup:asset}),'Portable',publicKey));
  assert.throws(()=>verifyManifest(release('1.8.0',{Setup:{...asset,size:-1}}),'Setup',publicKey));
  assert.throws(()=>verifyManifest(release('foo'),'Setup',publicKey))
});
test('close behavior and automatic check preferences persist independently',async t=>{
  const {client,opts}=fixture(t);
  assert.deepEqual(preferences(null),{closeToTray:false,autoCheck:true,backgroundEnabled:false,background:'aurora'});
  client.set('closeToTray',true);client.set('autoCheck',false);
  assert.throws(()=>client.set('autoCheck','yes'));
  assert.throws(()=>client.set('url',true));
  const next=createUpdater(opts);
  assert.equal(next.state.closeToTray,true);assert.equal(next.state.autoCheck,false);
  await next.check(true);assert.equal(next.state.phase,'idle');
  await next.check();assert.equal(next.state.phase,'available');
  await client.stop();await next.stop()
});
test('appearance is opt-in, exclusive and remembered independently of update settings',async t=>{
  const {client,opts}=fixture(t);
  assert.deepEqual(preferences({autoCheck:false,closeToTray:true}),{
    closeToTray:true,autoCheck:false,background:'aurora',backgroundEnabled:false
  });
  assert.equal(preferences({background:'other'}).background,'aurora');
  assert.throws(()=>client.set('background','combined'));
  assert.throws(()=>client.set('backgroundEnabled',1));
  for(const style of ['aurora','snow','stars']){
    client.set('background',style);
    assert.equal(client.state.background,style);
    assert.equal(client.state.backgroundEnabled,true);
  }
  client.set('backgroundEnabled',false);
  client.set('autoCheck',false);
  const restored=createUpdater(opts);
  assert.equal(restored.state.backgroundEnabled,false);
  restored.set('backgroundEnabled',true);
  assert.equal(restored.state.background,'stars');
  assert.equal(restored.state.autoCheck,false);
  await client.stop();await restored.stop()
});
for(const kind of ['Setup','Portable'])test(kind+' checks first, downloads only on request, hands off verified files',async t=>{
  const {client,urls,notices,opts,events}=fixture(t,{portable:kind==='Portable'});
  await client.check(true);
  assert.deepEqual(notices,['1.10.0']);
  assert.deepEqual(urls,[releases+'/latest/download/disc-update.json']);
  await Promise.all([client.download(),client.download()]);
  assert.equal(urls.length,2);
  assert.equal(urls[1],releases+'/download/v1.10.0/DiscArchive-Music-1.10.0-'+kind+'-x64.exe');
  assert.equal(client.state.phase,'ready');assert.equal(client.state.percent,100);
  assert(events.some(x=>x.phase==='downloading'));
  assert(!JSON.stringify(events).includes(opts.folder));
  client.later(true);
  const file=await client.stop();
  assert.equal(file.portable,opts.portable);
  assert.deepEqual(fs.readFileSync(file.source),bytes)
});
test('no update with identical or older versions, invalid signature, or offline',async t=>{
  for(const v of ['1.7.0','1.6.1']){
    const {client,urls}=fixture(t,{manifest:release(v)});
    await client.check();await client.download();
    assert.equal(client.state.phase,'current');assert.equal(urls.length,1)
  }
  const {client,opts}=fixture(t,{manifest:{payload:{version:'9.9.9'},signature:'invalid'}});
  await client.check();assert.equal(client.state.phase,'error');
  const offline=createUpdater({...opts,fetch:async()=>{throw Error('offline')}});
  await offline.check();assert.equal(offline.state.phase,'error')
});
test('corrupt, truncated or oversize package is discarded, ready updates require consent',async t=>{
  for(const data of ['download fixturE','short','download fixture too long']){
    const {client,folder}=fixture(t,{portable:true,response:()=>new Response(data)});
    await client.check();await client.download();
    assert.equal(client.state.phase,'available');assert.equal(await client.stop(true),undefined);
    assert.deepEqual(fs.readdirSync(folder),[])
  }
  const {client,folder}=fixture(t,{portable:true});
  await client.check();await client.download();client.later(true);client.later(false);
  assert.equal(await client.stop(),undefined);assert.deepEqual(fs.readdirSync(folder),[])
});
test('cancellation and exit clean up a download in progress',{timeout:5000},async t=>{
  for(const cancel of [true,false]){
    const {client,folder}=fixture(t,{portable:true,response:()=>new Response(new ReadableStream({
      start(out){out.enqueue(bytes.subarray(0,4))}
    }))});
    await client.check();const download=client.download();
    for(let i=0;i<100&&!client.state.percent;i++)await new Promise(r=>setTimeout(r,5));
    assert(client.state.percent>0);
    if(cancel)client.cancel();else await client.stop();
    await download;assert.deepEqual(fs.readdirSync(folder),[])
  }
})
