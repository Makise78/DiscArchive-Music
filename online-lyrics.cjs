'use strict';
// Plain lyrics only. All destinations are fixed here, and searches use library metadata.
const {lyricLimit}=require('./metadata.cjs');
const maxResponse=2*1024*1024;
const cooldown=new Map();
const providers=[['酷狗音乐',kugou],['QQ 音乐',qq],['网易云音乐',netease],['LRCLIB',lrclib]];

async function getJSON(endpoint,params,signal){
  const url=new URL(endpoint);
  url.search=new URLSearchParams(params);
  const host=url.hostname;
  if(Date.now()<(cooldown.get(host)||0))throw Error('busy');
  const headers={'User-Agent':'DiscArchive-Music/1.0','Accept':'application/json'};
  if(host.endsWith('.y.qq.com'))headers.Referer='https://y.qq.com/';
  if(host==='music.163.com')headers.Referer='https://music.163.com/';
  if(host==='lrclib.net')headers['Lrclib-Client']='DiscArchive-Music/1.0 (http://localhost/)';
  const response=await fetch(url,{signal,headers,redirect:'error',credentials:'omit'});
  if(!response.ok||Number(response.headers.get('content-length'))>maxResponse){
    await response.body?.cancel();
    if(response.status===404)return null;
    if([429,503].includes(response.status)){
      const wait=Number(response.headers.get('retry-after'))||60;
      cooldown.set(host,Date.now()+Math.max(wait,5)*1000)
    }
    throw Error('unavailable')
  }
  const buffers=[];
  let size=0;
  for await(const chunk of response.body){
    size+=chunk.length;
    if(size>maxResponse)throw Error('response too large');
    buffers.push(chunk)
  }
  return JSON.parse(Buffer.concat(buffers).toString('utf8').replace(/^\uFEFF/,''))
}

const str=value=>typeof value==='string'?value.trim():'';
const array=value=>Array.isArray(value)?value:[];
const entities={'amp':'&','quot':'"','apos':"'",'lt':'<','gt':'>'};
function unescapeText(value){
  return str(value).replace(/&(#\d{1,7}|#x[0-9a-f]{1,6}|amp|quot|apos|lt|gt);/gi,(all,key)=>{
    if(key[0]!=='#')return entities[key.toLowerCase()];
    const n=key[1].toLowerCase()==='x'?parseInt(key.slice(2),16):Number(key.slice(1));
    return n>0&&n<=0x10ffff?String.fromCodePoint(n):all
  })
}
const norm=value=>str(value).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');
const bare=value=>str(value).normalize('NFKC').replace(/\s*(?:\([^()]*\)|\[[^\]]*\]|<[^>]*>|【[^】]*】)\s*$/u,'').trim();
const artistNames=value=>str(value).split(/\s*(?:[、,，;；&／/]|(?:feat|ft)\.?\s+)\s*/i).map(s=>s.trim()).filter(Boolean);
const wordless=/伴奏|纯音乐|instrumental|off vocal|karaoke/i;
const alternate=/\b(?:live|remix|acoustic|cover|demo|remaster(?:ed)?)\b|现场版|翻唱|混音版/i;
function ranked(track,rows){
  const title=norm(track.title),simple=norm(bare(track.title)),artists=artistNames(track.artist).map(norm).filter(Boolean);
  const matches=[];
  for(const row of rows){
    const gap=track.seconds?Math.abs(track.seconds-Number(row.seconds)):0;
    if(!row.id||!Number.isFinite(gap)||gap>2)continue;
    const exact=title===norm(row.title);
    if(!exact&&(!simple||simple!==norm(bare(row.title))||alternate.test(row.title)!==alternate.test(track.title)))continue;
    if(wordless.test(row.title)!==wordless.test(track.title))continue;
    const other=artistNames(row.artist).map(norm).filter(Boolean);
    const common=artists.filter(name=>other.some(x=>name===x||
      (Math.min(x.length,name.length)>1&&(x.includes(name)||name.includes(x))))).length;
    if(artists.length&&!common)continue;
    if(!track.seconds&&(!exact||!common))continue;
    matches.push({...row,score:(exact?0:10)+(common===artists.length?0:4)+gap})
  }
  return matches.sort((a,b)=>a.score-b.score)
}
function lyrics(value){
  const text=str(value);
  if(!text||Buffer.byteLength(text)>lyricLimit)return null;
  const body=text.replace(/\[[^\]\r\n]*\]/g,'').trim();
  if(!body)return null;
  if(body.length<60&&/纯音乐[，, ]*请欣赏|此歌曲为纯音乐|纯音乐，无歌词/i.test(body))return {instrumental:true};
  return {text,timed:/\[(?:\d+:)?\d{1,4}:[0-5]?\d(?:[.:]\d{1,3})?\][^\r\n]*[^\s\]]/u.test(text)}
}
const from64=value=>Buffer.from(str(value),'base64').toString('utf8');
async function firstLyrics(track,items,read){
  let plain=null;
  for(const row of ranked(track,items).slice(0,2)){
    const result=await read(row.id);
    if(result?.timed)return result;
    plain??=result
  }
  return plain
}
async function kugou(track,get){
  const results=await get('https://mobiles.kugou.com/api/v3/search/song',{format:'json',page:1,pagesize:10,showtype:1,keyword:track.words});
  const items=array(results?.data?.info).map(x=>({id:/^[a-f\d]{32}$/i.test(x.hash)?x.hash:null,
    title:x.songname,artist:x.singername,seconds:x.duration}));
  return firstLyrics(track,items,async hash=>{
    const data=await get('https://krcs.kugou.com/search',{ver:1,man:'yes',client:'mobi',keyword:'',
      duration:track.seconds?Math.round(track.seconds*1000):'',hash});
    for(const candidate of array(data?.candidates).slice(0,3)){
      if(track.seconds&&!(Math.abs(candidate.duration/1000-track.seconds)<=2))continue;
      const {id,accesskey}=candidate;
      if(!/^\d+$/.test(id)||!str(accesskey))continue;
      const row=await get('https://lyrics.kugou.com/download',{ver:1,client:'pc',id,accesskey,fmt:'lrc',charset:'utf8'});
      const found=lyrics(from64(row?.content));
      if(found)return found
    }
  })
}
async function qq(track,get){
  const result=await get('https://c.y.qq.com/soso/fcgi-bin/search_for_qq_cp',{format:'json',p:1,n:20,w:track.words});
  const items=array(result?.data?.song?.list).map(x=>({id:/^[a-z0-9]{8,32}$/i.test(str(x.songmid))?x.songmid:null,
    title:unescapeText(x.songname),artist:array(x.singer).map(s=>unescapeText(s.name)).join('、'),seconds:x.interval}));
  return firstLyrics(track,items,async songMID=>{
    const data=JSON.stringify({comm:{ct:24,cv:0},lyric:{module:'music.musichallSong.PlayLyricInfo',method:'GetPlayLyricInfo',param:{songMID}}});
    const row=await get('https://u.y.qq.com/cgi-bin/musicu.fcg',{data});
    const found=lyrics(unescapeText(from64(row?.lyric?.data?.lyric)));
    if(found)return found;
    const fallback=await get('https://c.y.qq.com/lyric/fcgi-bin/fcg_query_lyric_new.fcg',{songmid:songMID,format:'json',nobase64:1});
    return lyrics(unescapeText(fallback?.lyric))
  })
}
async function netease(track,get){
  const data=await get('https://music.163.com/api/search/get/web',{type:1,limit:8,s:track.words});
  const items=array(data?.result?.songs).map(x=>({id:/^\d+$/.test(x.id)?x.id:null,
    title:x.name,artist:array(x.artists).map(a=>a.name).join('、'),seconds:x.duration/1000}));
  return firstLyrics(track,items,async id=>{
    const data=await get('https://music.163.com/api/song/lyric',{id,lv:-1,kv:-1,tv:-1,yv:-1});
    return lyrics(data?.lrc?.lyric)||(data?.nolyric?{instrumental:true}:null)
  })
}
async function lrclib(track,get){
  const query={track_name:track.title};
  if(track.artist)query.artist_name=track.artist;
  const rows=records=>records.map(x=>({id:x,title:x.trackName,artist:x.artistName,seconds:x.duration}));
  const parse=x=>lyrics(x.syncedLyrics)||lyrics(x.plainLyrics)||(x.instrumental?{instrumental:true}:null);
  let plain=null;
  if(track.seconds&&track.artist){
    const record=await get('https://lrclib.net/api/get',{...query,album_name:track.album,duration:Math.round(track.seconds)});
    if(record&&ranked(track,rows([record])).length){
      plain=parse(record);
      if(plain?.timed)return plain
    }
  }
  const search=await get('https://lrclib.net/api/search',{...query,...(track.first?{artist_name:track.first}:{})});
  for(const {id} of ranked(track,rows(array(search)))){
    const result=parse(id);
    if(result?.timed)return result;
    plain??=result
  }
  return plain
}

async function findLyrics(song,signal,get=getJSON){
  const title=str(song.title),artist=song.artist==='未知歌手'?'':str(song.artist);
  const first=artistNames(artist)[0]||artist,seconds=Number(song.seconds)||0;
  if(!norm(title)||(!artist&&!seconds))return null;
  const track={title,artist,first,seconds,album:str(song.album),words:[bare(title)||title,first].filter(Boolean).join(' ')};
  const cancel=new AbortController();
  const abort=()=>cancel.abort();
  signal.throwIfAborted();
  signal.addEventListener('abort',abort,{once:true});
  const timeout=setTimeout(abort,8000);
  const ask=(url,params)=>get(url,params,cancel.signal);
  let patience;
  try{
    // Start together. Give earlier providers a short chance to finish when a timed result arrives.
    const results=[],pending=new Set(providers.map((_,i)=>i));
    let answered=0;
    return await new Promise((resolve,reject)=>{
      function finish(){
        clearTimeout(patience);
        if(signal.aborted)return reject(signal.reason);
        const timed=results.find(x=>x?.timed);
        if(timed)return resolve(timed);
        if(!answered)return reject(Error('暂时无法连接歌词服务'));
        resolve(results.find(x=>x?.text)||results.find(x=>x?.instrumental)||null)
      }
      cancel.signal.addEventListener('abort',finish,{once:true});
      providers.forEach(async ([source,search],i)=>{
        try{
          const match=await search(track,ask);
          answered++;
          if(match)results[i]={source,...match}
        }catch{/* One provider being offline must not discard a match from another. */}
        if(cancel.signal.aborted)return;
        pending.delete(i);
        const best=results.findIndex(x=>x?.timed);
        if(!pending.size||(best>=0&&best<Math.min(...pending)))finish();
        else if(best>=0&&!patience)patience=setTimeout(finish,350)
      })
    })
  }finally{
    clearTimeout(timeout);clearTimeout(patience);
    signal.removeEventListener('abort',abort);
    cancel.abort()
  }
}
module.exports={findLyrics,ranked};
