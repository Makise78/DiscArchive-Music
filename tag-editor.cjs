'use strict';
const fs=require('node:fs/promises'),path=require('node:path');
const {spawn}=require('node:child_process');
const {sniff}=require('./metadata.cjs');
// Windows must launch the tag writer outside Electron's read-only app.asar.
const runtimeRoot=process.versions.electron&&__dirname.endsWith('.asar')?process.resourcesPath:__dirname;
const helper=path.join(runtimeRoot,'tagger','DiscTags.exe');
const maxImage=10*1024*1024, bodyLimit=16*1024*1024;
const numbers=new Set(['track','tracktotal','disc','disctotal','bpm']);
const unchanged=(a,b)=>a.isFile()&&a.dev===b.dev&&a.ino===b.ino&&a.size===b.size&&a.mtimeMs===b.mtimeMs&&a.ctimeMs===b.ctimeMs;
class TagError extends Error{
  constructor(status,message){super(message);this.status=status}
}
function tagMessage(err){
  const messages={ENOENT:'找不到歌曲，请刷新曲库。',ENOSPC:'歌曲所在磁盘空间不足，无法保存标签。',EBUSY:'歌曲被其他程序占用，请稍后再试。',EACCES:'没有文件读写权限。',EPERM:'文件正被占用或不可写。'};
  return err instanceof TagError?err.message:messages[err.code]||'无法处理标签，请检查歌曲文件和目录权限。'
}

function invoke(job){
  return new Promise((resolve,reject)=>{
    // Never kill a writer while it is moving audio data inside the file.
    const proc=spawn(helper,[],{windowsHide:true,stdio:['pipe','pipe','ignore'],timeout:job.fields?0:90000});
    const chunks=[];
    let count=0;
    proc.on('error',()=>reject(new TagError(503,'无法启动标签组件，请检查 tagger 目录。')));
    proc.stdin.on('error',()=>{}); // An early exit is handled by close.
    proc.stdout.on('data',chunk=>{
      count+=chunk.length;
      if(count>bodyLimit)proc.kill();
      else chunks.push(chunk)
    });
    proc.on('close',code=>{
      try{
        if(code!==0)throw Error();
        const result=JSON.parse(Buffer.concat(chunks).toString('utf8'));
        if(result.error)return reject(new TagError(422,result.error));
        resolve(result)
      }catch{reject(new TagError(500,'标签组件未完成处理，请检查文件或稍后再试。'))}
    });
    proc.stdin.end(JSON.stringify(job))
  })
}

async function check(entry,root,write){
  const {file,stat}=entry;
  const [base,real,info]=await Promise.all([fs.realpath(root),fs.realpath(file),fs.lstat(file)]);
  const rel=path.relative(base,real);
  // Up to 1.4 the index omitted dev. Recover it only for the selected song, from
  // the library root, and still require the original file ID, size and timestamps.
  const expected=stat.dev===undefined?{...stat,dev:(await fs.stat(base)).dev}:stat;
  if(!rel||rel==='..'||rel.startsWith('..'+path.sep)||path.isAbsolute(rel)||!unchanged(info,expected))
    throw new TagError(409,'文件已变化，请关闭编辑器并重新扫描。');
  if(stat.dev===undefined)stat.dev=expected.dev;
  if(write){
    if(info.nlink>1)throw new TagError(409,'该文件有多个硬链接，暂不支持写入。');
    await fs.access(file,fs.constants.W_OK);
    // Pass exact identifiers so the helper can verify the opened file before writing.
    const exact=await fs.lstat(file,{bigint:true});
    if(!exact.isFile()||exact.nlink!==1n||Number(exact.ino)!==info.ino||Number(exact.dev)!==info.dev||
       Number(exact.size)!==info.size||Math.abs(Number(exact.mtimeNs)/1e6-info.mtimeMs)>0.001)
      throw new TagError(409,'文件已变化，请关闭编辑器并重新扫描。');
    return {ino:String(exact.ino),dev:String(exact.dev),size:String(exact.size),mtimeNs:String(exact.mtimeNs)}
  }
}
async function readTags(entry,root){
  await check(entry,root,false);
  const file=entry.file,ext=path.extname(file).toLowerCase();
  const result={name:path.basename(file),format:entry.data.format};
  if(ext==='.aac'){
    const {title,artist,album,year}=entry.data;
    return {...result,fields:{title,artist,album,date:year},pictures:0,readonly:'AAC 裸流仅支持查看。'}
  }
  const data=await invoke({file,ext});
  await check(entry,root,false);
  const canWrite=await fs.access(file,fs.constants.W_OK).then(()=>true,()=>false);
  const readonly=entry.stat.nlink>1?'多硬链接文件仅支持查看。':!canWrite?'当前文件只读。':'';
  return {...result,...data,readonly}
}
function changes({fields,cover}){
  const invalid=message=>{throw new TagError(400,message)};
  if(!fields||typeof fields!=='object'||Array.isArray(fields)||Object.keys(fields).length>30)invalid('标签格式无效。');
  for(const [key,v] of Object.entries(fields)){
    if(!/^[a-z_]{1,32}$/.test(key)||typeof v!=='string'||v.includes('\0')||
       v.length>(key==='lyrics'?240000:4096)||Buffer.byteLength(v)>500*1024)invalid('标签过长或包含无效字符。');
    if(numbers.has(key)&&v!==''&&(!/^\d{1,5}$/.test(v)||Number(v)<1||Number(v)>65535))invalid('音轨号、碟号和 BPM 需填写 1 至 65535 的整数。')
  }
  if(!cover&&!Object.keys(fields).length)invalid('没有需要保存的修改。');
  if(!cover||cover.action==='clear')return {fields,cover:cover?{action:'clear'}:null};
  const {data,width,height}=cover;
  if(cover.action!=='replace'||typeof data!=='string'||![width,height].every(n=>Number.isInteger(n)&&n>0&&n<=12000))invalid('图片无效或尺寸过大。');
  const bytes=Buffer.from(data,'base64'),mime=sniff(bytes);
  if(bytes.length<20||bytes.length>maxImage||!['image/png','image/jpeg'].includes(mime))invalid('请使用 10 MB 以内的 JPG 或 PNG 封面。');
  return {fields,cover:{action:'replace',data,width,height,mime}}
}

async function writeTags(entry,root,patch){
  const {file}=entry,ext=path.extname(file).toLowerCase();
  if(ext==='.aac')throw new TagError(422,'AAC 裸流不支持写入标签。');
  const expected=await check(entry,root,true);
  const result=await invoke({file,ext,expected,...patch});
  if(!result.verified)throw new TagError(422,'未能确认写入结果，请重新扫描并检查歌曲。')
}
async function saveTags(entry,root,options){
  await writeTags(entry,root,changes(options||{}))
}

// Validate the shared patch once. Keep per-recording fields out of a batch, even for API callers.
const shared=new Set(['artist','album','albumartist','genre','date','composer']);
async function saveBatch(options,lookup,progress){
  const {tracks}=options||{};
  if(!Array.isArray(tracks)||!tracks.length)throw new TagError(400,'请选择歌曲。');
  const patch=changes(options);
  if(Object.entries(patch.fields).some(([k,v])=>!shared.has(k)||!v.trim())||patch.cover?.action==='clear')
    throw new TagError(400,'批量修改仅支持填写公共标签或替换封面。');
  const seen=new Set();
  const jobs=tracks.map(item=>{
    const {id,slotKey}=item||{};
    if(typeof id!=='string'||typeof slotKey!=='string'||!/^m-[a-f0-9]{24}$/.test(id)||!/^[a-f0-9]{24}$/.test(slotKey)||seen.has(id))
      throw new TagError(400,'歌曲列表无效或包含重复项。');
    seen.add(id);
    const entry=lookup(id);
    return {id,entry:entry?.song.slotKey===slotKey?entry:null}
  });
  const edited=new Set(),results=[];
  progress.total=jobs.length;
  for(const {id,entry} of jobs){
    try{
      if(!entry)throw new TagError(409,'歌曲已变更，请重新选择。');
      await writeTags(entry,entry.root,patch);
      edited.add(entry);
      results.push({id})
    }catch(err){results.push({id,error:tagMessage(err)})}
    progress.done=results.length
  }
  return {edited,results}
}
module.exports={readTags,saveTags,saveBatch,tagMessage,TagError,bodyLimit};
