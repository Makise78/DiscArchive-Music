'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {findLyrics,ranked}=require('../online-lyrics.cjs');
const track={title:'星光 (Star Light)',artist:'乐队、歌手',album:'夜',seconds:202};
const line='[00:01.10]星光';
const encoded=Buffer.from(line).toString('base64');
const row={id:1,title:'星光',artist:'乐队',seconds:202};
const lookup=(get,signal=new AbortController().signal)=>findLyrics(track,signal,get);

test('only matching recordings qualify, original title and all artists are preferred',()=>{
  const rows=[row,{...row,id:2,title:track.title,artist:track.artist,seconds:203},
    {...row,id:3,title:'星光 (Live)'},{...row,id:4,title:'星光 (伴奏)'},
    {...row,id:5,seconds:205},{...row,id:6,artist:'另一位'}];
  assert.deepEqual(ranked(track,rows).map(v=>v.id),[2,1]);
  assert.deepEqual(ranked({...track,seconds:0},rows).map(v=>v.id),[2])
});

test('KuGou follows the matching recording and reads UTF-8 LRC',async()=>{
  const result=await lookup(async (url,params)=>{
    if(url.includes('mobiles.kugou.com'))return {data:{info:[{songname:'星光',singername:'乐队',duration:202,hash:'a'.repeat(32)}]}};
    if(url.includes('krcs.kugou.com'))return {candidates:[{id:'1',accesskey:'test',duration:100000},{id:'2',accesskey:'test',duration:202000}]};
    if(url.includes('lyrics.kugou.com')&&params.id==='2')return {content:encoded};
    return null
  });
  assert.equal(result.source,'酷狗音乐');assert.equal(result.text,line)
});

test('QQ timed lyrics win over plain lyrics even if another provider fails',async()=>{
  const result=await lookup(async url=>{
    if(url.includes('kugou.com'))throw Error('offline');
    if(url.includes('c.y.qq.com'))return {data:{song:{list:[{songmid:'example123',songname:'星光',interval:202,singer:[{name:'歌手'}]}]}}};
    if(url.includes('u.y.qq.com'))return {lyric:{data:{lyric:encoded}}};
    if(url.includes('lrclib.net/api/get'))return {trackName:'星光',artistName:'乐队',duration:202,plainLyrics:'星光'};
    return null
  });
  assert.equal(result.source,'QQ 音乐');assert.equal(result.timed,true)
});

test('NetEase uses milliseconds and discards covers from a different singer',async()=>{
  const result=await lookup(async (url,params)=>{
    if(url.includes('163.com/api/search'))return {result:{songs:[
      {id:1,name:'星光',duration:202000,artists:[{name:'他人'}]},
      {id:2,name:'星光',duration:202100,artists:[{name:'乐队'}]}]}};
    if(url.includes('163.com/api/song/lyric')&&params.id===2)return {lrc:{lyric:line}};
    return null
  });
  assert.equal(result.source,'网易云音乐');assert.equal(result.text,line)
});

test('LRCLIB falls back to search, rejects the wrong length, then accepts plain lyrics',async()=>{
  const result=await lookup(async url=>{
    if(url.includes('lrclib.net/api/get'))return {trackName:'星光',artistName:'乐队',duration:223,syncedLyrics:line};
    if(url.includes('lrclib.net/api/search'))return [{trackName:'星光',artistName:'歌手',duration:202,plainLyrics:'样本'}];
    return null
  });
  assert.equal(result.source,'LRCLIB');assert.equal(result.timed,false);
  assert.equal(await lookup(async()=>null),null)
});

test('cancelling the lookup stops all pending requests',async()=>{
  const controller=new AbortController();
  let cancelled=0;
  const task=lookup((url,params,signal)=>new Promise((_,reject)=>{
    signal.addEventListener('abort',()=>{cancelled++;reject(signal.reason)},{once:true})
  }),controller.signal);
  controller.abort();
  await assert.rejects(task,{name:'AbortError'});assert.equal(cancelled,4)
});
