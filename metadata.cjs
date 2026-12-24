'use strict';
// Bounded reads: never load a whole recording for tags. Store only artwork offsets.
const fs=require('node:fs/promises'), path=require('node:path');
const types={'.flac':'audio/flac','.mp3':'audio/mpeg','.wav':'audio/wav','.m4a':'audio/mp4','.ogg':'audio/ogg','.opus':'audio/ogg','.aac':'audio/aac','.mp4a':'audio/mp4'};
const limit=32*1024*1024;
const lyricLimit=512*1024;
const lyricTags=new Set(['LYRICS','UNSYNCEDLYRICS','UNSYNCHRONIZEDLYRICS','SYNCEDLYRICS','SYNCHRONIZEDLYRICS']);
function clean(s){return String(s||'').replace(/[\x00-\x1f\x7f]/g,' ').trim().slice(0,450)}
function value(m,key,v){
  key=key.toUpperCase().replace(/[\s_-]/g,'');
  if(lyricTags.has(key)){
    if(m.readLyrics&&v.length<=lyricLimit){
      const text=v.replaceAll('\0','\n').trim();
      if(text&&(!m.lyrics||/\[\d+:\d{2}/.test(text)))m.lyrics=text
    }
    return
  }
  v=clean(v);
  if(!v)return;
  if(key==='ARTIST') m.artists.push(...v.split(/[;；]/).map(clean).filter(Boolean));
  else if(['TITLE','ALBUM','DATE','YEAR','ALBUMARTIST','PERFORMER'].includes(key)) m[key] ||= v;
}
function sniff(b){
  if(b[0]===255&&b[1]===216)return 'image/jpeg';
  if(b[0]===137&&b.toString('ascii',1,4)==='PNG')return 'image/png';
  if(b.toString('ascii',8,12)==='WEBP')return 'image/webp';
  if(b.toString('ascii',0,3)==='GIF')return 'image/gif';
}
async function consider(m,read,offset,size,front=true){
  if(size<=0||size>limit||m.art?.front||(!front&&m.art))return;
  const type=sniff(await read(offset,Math.min(size,12)));
  if(type)m.art={offset,size,type,front}
}
async function flac(m,read,base){
  for(let i=0,pos=base+4;i<256;i++){
    const b=await read(pos,4), type=b[0]&127, len=b.readUIntBE(1,3);pos+=4;
    if(type===0&&len>=34){
      const d=await read(pos,34);m.rate=d.readUIntBE(10,3)>>>4;m.bits=((d.readUInt16BE(12)>>4)&31)+1;
      m.seconds=(d.readUIntBE(13,5)%2**36)/m.rate;
    }else if(type===4&&len<4*1024*1024){
      const d=await read(pos,len);let p=4+d.readUInt32LE(0),count=d.readUInt32LE(p);p+=4;
      for(let j=0;j<Math.min(count,8192)&&p+4<=len;j++){
        const sz=d.readUInt32LE(p);p+=4;
        if(sz<=(m.readLyrics?lyricLimit:16384)&&p+sz<=len){const s=d.toString('utf8',p,p+sz),x=s.indexOf('=');if(x>0&&x<100)value(m,s.slice(0,x),s.slice(x+1))}
        p+=sz;
      }
    }else if(type===6&&len>=32){
      const h=await read(pos,8),p=8+h.readUInt32BE(4);
      if(p+24<=len){
        const q=p+4+(await read(pos+p,4)).readUInt32BE(0)+16;
        if(q+4<=len){const size=(await read(pos+q,4)).readUInt32BE(0);if(q+4+size<=len)await consider(m,read,pos+q+4,size,h.readUInt32BE(0)===3)}
      }
    }
    pos+=len;if(b[0]&128)break;
  }
}
function syncsafe(b,o){return b[o]*2097152+b[o+1]*16384+b[o+2]*128+b[o+3]}
async function id3(m,read,b,base=0,bound=Infinity){
  const ver=b[3],end=Math.min(bound,base+10+syncsafe(b,6)),step=ver===2?6:10;let p=base+10;
  if(b[5]&64){const h=await read(p,4);p+=ver===4?syncsafe(h,0):4+h.readUInt32BE(0)}
  const tags={TIT2:'TITLE',TPE1:'ARTIST',TPE2:'ALBUMARTIST',TALB:'ALBUM',TYER:'YEAR',TDRC:'DATE',TT2:'TITLE',TP1:'ARTIST',TAL:'ALBUM'};
  for(let i=0;i<1024&&p+step<end;i++){
    const h=await read(p,step),key=h.toString('latin1',0,step===6?3:4),n=ver===4?syncsafe(h,4):ver===2?h.readUIntBE(3,3):h.readUInt32BE(4);p+=step;
    if(!n||p+n>end||!/^[A-Z0-9]+$/.test(key))break;
    if(tags[key]&&n<16384){
      const d=await read(p,n),enc=['windows-1252',d[1]===254?'utf-16be':'utf-16le','utf-16be','utf-8'][d[0]]||'utf-8';
      const str=new TextDecoder(enc).decode(d.subarray(1));for(const t of str.split('\0'))value(m,tags[key],t)
    }else if(m.readLyrics&&['USLT','ULT','TXXX','TXX'].includes(key)&&n<=lyricLimit){
      const d=await read(p,n),isText=key[0]==='T',start=isText?1:4,wide=d[0]===1||d[0]===2;
      let q=start;
      if(wide){while(q+1<n&&d.readUInt16BE(q)!==0)q+=2}
      else{while(q<n&&d[q]!==0)q++}
      const body=q+(wide?2:1);
      const enc=['windows-1252',d[start]===254||d[body]===254?'utf-16be':'utf-16le','utf-16be','utf-8'][d[0]]||'utf-8';
      const decoder=new TextDecoder(enc);
      const tag=isText?decoder.decode(d.subarray(start,q)):'LYRICS';
      if(body<n&&lyricTags.has(tag.toUpperCase().replace(/[\s_-]/g,'')))value(m,tag,decoder.decode(d.subarray(body)))
    }else if(key==='APIC'||key==='PIC'){
      const d=await read(p,Math.min(n,8192));let q=key==='APIC'?d.indexOf(0,1)+1:4;
      const front=d[q++]===3;
      if(d[0]===1||d[0]===2){while(q+1<d.length&&d.readUInt16BE(q)!==0)q+=2;q+=2}
      else {q=d.indexOf(0,q)+1;if(!q){p+=n;continue}}
      if(q<n)await consider(m,read,p+q,n-q,front);
    }
    p+=n;
  }
  return end+((b[5]&16)?10:0)
}
async function mp4(m,read,size){
  let budget=4096;
  const fields={'©nam':'TITLE','©ART':'ARTIST','aART':'ALBUMARTIST','©alb':'ALBUM','©day':'DATE','©lyr':'LYRICS'};
  async function walk(start,end,parent,depth){
    for(let p=start;budget-->0&&p+8<=end&&depth<8;){
      const h=await read(p,8),name=h.toString('latin1',4,8);let n=h.readUInt32BE(),at=p+8;
      if(n===1){n=Number((await read(at,8)).readBigUInt64BE());at+=8}
      if(!n||p+n>end||p+n<at)return;
      const next=p+n;
      if(['moov','udta','meta','ilst','covr'].includes(name)||fields[name])await walk(at+(name==='meta'?4:0),next,name,depth+1);
      if(name==='mvhd'){const d=await read(at,32);m.seconds=d[0]?Number(d.readBigUInt64BE(24))/d.readUInt32BE(20):d.readUInt32BE(16)/d.readUInt32BE(12)}
      if(name==='data'&&at+8<next){
        at+=8;
        if(parent==='covr')await consider(m,read,at,next-at);
        else if(fields[parent]&&next-at<(parent==='©lyr'?(m.readLyrics?lyricLimit:0):8192))value(m,fields[parent],(await read(at,next-at)).toString('utf8'))
      }
      p=next;
    }
  }
  await walk(0,size,'',0)
}
async function wave(m,read,size){
  // ID3 and artwork follow the PCM data in files saved by the editor.
  let bytes=0,rate=0;
  for(let p=12,i=0;i<1024&&p+8<=size;i++){
    const head=await read(p,8),name=head.toString('ascii',0,4).toLowerCase();
    const len=head.readUInt32LE(4);p+=8;
    if(p+len>size)break;
    if(name==='fmt '&&len>=16){
      const fmt=await read(p,16);m.rate=fmt.readUInt32LE(4);m.bits=fmt.readUInt16LE(14);rate=fmt.readUInt32LE(8)
    }else if(name==='data')bytes+=len;
    else if(name==='id3 '&&len>=10)await id3(m,read,await read(p,10),p,p+len);
    p+=len+(len%2)
  }
  if(rate)m.seconds=bytes/rate
}
async function ogg(m,read,size,readArt){
  // Only the first two packets are needed. A base64 picture can span many Ogg pages.
  const parts=[];
  let packet=0,total=0,serial;
  for(let p=0;packet<2&&p+27<=size&&p<limit;){
    const h=await read(p,27);p+=27;
    if(h.toString('ascii',0,4)!=='OggS')return;
    serial??=h.readUInt32LE(14);
    const segments=await read(p,h[26]);p+=segments.length;
    if(h.readUInt32LE(14)!==serial){p+=segments.reduce((a,b)=>a+b,0);continue}
    let start=p;
    for(const n of segments){
      p+=n;
      if(n<255){
        if(packet===1)parts.push(await read(start,p-start));
        start=p;if(++packet===2)break
      }
    }
    if(packet===1&&p>start)parts.push(await read(start,p-start))
  }
  if(packet!==2)return;
  const buf=Buffer.concat(parts);
  const offset=buf.toString('ascii',0,8)==='OpusTags'?8:buf.toString('ascii',0,7)==='\x03vorbis'?7:0;
  if(!offset)return;
  let p=offset+4+buf.readUInt32LE(offset);
  total=buf.readUInt32LE(p);p+=4;
  for(let i=0;i<Math.min(total,8192)&&p+4<=buf.length;i++){
    const n=buf.readUInt32LE(p);p+=4;
    if(p+n>buf.length)break;
    const item=buf.subarray(p,p+n);p+=n;
    const eq=item.subarray(0,100).indexOf(61);if(eq<1)continue;
    const key=item.toString('utf8',0,eq).toUpperCase();
    if(key==='METADATA_BLOCK_PICTURE'||key==='COVERART'){
      if(m.readLyrics||m.art?.front)continue;
      const pic=Buffer.from(item.toString('ascii',eq+1),'base64');
      let bytes=pic,front=true;
      if(key==='METADATA_BLOCK_PICTURE'){
        if(pic.length<32)continue;
        const desc=8+pic.readUInt32BE(4);if(desc+24>pic.length)continue;
        const len=desc+20+pic.readUInt32BE(desc);if(len+4>pic.length)continue;
        bytes=pic.subarray(len+4,len+4+pic.readUInt32BE(len));front=pic.readUInt32BE()===3
      }
      const type=sniff(bytes);
      if(type&&(!m.art||front)){
        m.art={ogg:true,front,type};
        if(readArt)m.bytes=bytes
      }
    }else if(n<=(m.readLyrics?lyricLimit:16384))value(m,key,item.toString('utf8',eq+1))
  }
}
async function parse(file,stat,{readLyrics=false,readArt=false}={}){
  const ext=path.extname(file),format=ext.slice(1).toUpperCase(),m={artists:[],readLyrics};
  const fd=await fs.open(file,'r');
  async function read(pos,n){
    if(pos<0||n<0||pos+n>stat.size||n>limit)throw Error('tag size');
    const b=Buffer.alloc(n);if((await fd.read(b,0,n,pos)).bytesRead!==n)throw Error('short read');return b
  }
  try{
    let b=await read(0,12),pos=0;
    if(b.toString('ascii',0,3)==='ID3'){pos=await id3(m,read,b);if(format==='FLAC')b=await read(pos,12)}
    if(b.toString('latin1',0,4)==='fLaC')await flac(m,read,pos);
    else if(b.toString('latin1',4,8)==='ftyp')await mp4(m,read,stat.size);
    else if(format==='WAV'&&stat.size>=44)await wave(m,read,stat.size);
    else if(b.toString('ascii',0,4)==='OggS')await ogg(m,read,stat.size,readArt);
  }catch{ /* partially copied track or malformed tags: fall back to the name */ }
  finally{await fd.close()}
  if(readArt)return m.bytes;
  if(readLyrics)return m.lyrics||'';
  const stem=path.basename(file,ext).replace(/^\d{1,3}[.、 _-]+\s*/,'')||path.basename(file,ext);
  const split=stem.split(/\s+[-–—]\s+|[-–—](?=[\u3000-\u9fff])/);
  const title=m.TITLE||split[0]||stem, artist=[...new Set(m.artists)].join('、')||m.PERFORMER||m.ALBUMARTIST||split.slice(1).join(' - ')||'未知歌手';
  const seconds=Number.isFinite(m.seconds)&&m.seconds>0?m.seconds:0;
  const year=(m.DATE||m.YEAR||'').match(/(?:19|20)\d\d/)?.[0]||'';
  const spec=[format,m.bits&&m.bits+' bit',m.rate&&+(m.rate/1000).toFixed(2)+' kHz'].filter(Boolean).join(' · ');
  return {title,artist,album:m.ALBUM||'',year,format,seconds,spec,art:m.art||null};
}
module.exports={parse,types,sniff,lyricLimit};
