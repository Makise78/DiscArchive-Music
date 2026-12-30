'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {pipeline}=require('node:stream/promises');
const {Readable,Transform}=require('node:stream');
const key=crypto.createPublicKey({key:require('./update-public.json'),format:'jwk'});
const releases='https://github.com/Makise78/DiscArchive-Music/releases';
const latestURL=releases+'/latest/download/disc-update.json';
const period=12*60*60*1000;
const validVersion=v=>typeof v==='string'&&/^(0|[1-9]\d{0,7})\.(0|[1-9]\d{0,7})\.(0|[1-9]\d{0,7})$/.test(v);
function newer(next,current){
  if(!validVersion(next)||!validVersion(current))return false;
  const base=current.split('.').map(Number);
  for(const [i,n] of next.split('.').map(Number).entries())if(n!==base[i])return n>base[i];
  return false
}
function verifyManifest({payload,signature},kind,publicKey=key){
  if(!payload||typeof signature!=='string'||!crypto.verify(null,Buffer.from(JSON.stringify(payload)),publicKey,Buffer.from(signature,'base64')))
    throw Error('signature');
  const {version,notes,files}=payload,file=files?.[kind];
  if(!validVersion(version)||typeof notes!=='string'||notes.length>4000||
     !Number.isSafeInteger(file?.size)||file.size<1||file.size>512*1024*1024||
     typeof file.sha256!=='string'||!/^[0-9a-f]{64}$/.test(file.sha256))throw Error('invalid manifest');
  const name='DiscArchive-Music-'+version+'-'+kind+'-x64.exe';
  return {version,notes,size:file.size,sha256:file.sha256,url:releases+'/download/v'+version+'/'+name}
}
const backgrounds=['aurora','snow','stars'];
function preferences(data){
  return {closeToTray:data?.closeToTray===true,autoCheck:data?.autoCheck!==false,
    backgroundEnabled:data?.backgroundEnabled===true,
    background:backgrounds.includes(data?.background)?data.background:'aurora'}
}
function createUpdater({version,folder,portable,packaged,fetch,publish,notify=()=>{},publicKey=key}){
  const kind=portable?'Portable':'Setup';
  const prefFile=path.join(folder,'preferences.json');
  let options,checkTimer,job,offer,file,cleanup,stopped=false;
  try{options=JSON.parse(fs.readFileSync(prefFile,'utf8'))}catch{}
  const state={...preferences(options),version,kind:packaged?kind:'Dev',phase:'idle',checkedAt:0,
    release:null,percent:0,onExit:false,message:''};
  function emit(changes){
    Object.assign(state,changes);
    if(!stopped)publish({...state})
  }
  function schedule(delay=period){
    clearTimeout(checkTimer);
    if(!stopped&&packaged&&state.autoCheck)
      checkTimer=setTimeout(async()=>{await check(true);schedule()},delay)
  }
  function set(name,value){
    const next=preferences(state);
    if(name==='background'&&backgrounds.includes(value)){
      next.background=value;
      next.backgroundEnabled=true
    }else if(['closeToTray','autoCheck','backgroundEnabled'].includes(name)&&typeof value==='boolean'){
      next[name]=value
    }else throw Error('invalid preference');
    fs.mkdirSync(folder,{recursive:true});
    const tmp=prefFile+'.tmp';
    fs.writeFileSync(tmp,JSON.stringify(next));
    fs.renameSync(tmp,prefFile);
    emit(next);
    if(name==='autoCheck')schedule(1000)
  }
  async function check(auto=false){
    if(job||stopped||state.phase==='ready'||(auto&&(!state.autoCheck||offer)))return;
    const controller=job=new AbortController();
    emit({phase:'checking',message:''});
    let invalid=false;
    try{
      const response=await fetch(latestURL,{signal:AbortSignal.any([controller.signal,AbortSignal.timeout(18000)]),cache:'no-store'});
      if(!response.ok||!response.body)throw Error('unavailable');
      const parts=[];let size=0;
      for await(const chunk of response.body){
        size+=chunk.length;if(size>65536)throw Error('too large');
        parts.push(chunk)
      }
      invalid=true;
      const release=verifyManifest(JSON.parse(Buffer.concat(parts).toString('utf8')),kind,publicKey);
      if(stopped)return;
      const isNew=newer(release.version,version);
      offer=isNew?release:null;
      emit({checkedAt:Date.now(),phase:isNew?'available':'current',release:isNew?
        {version:release.version,notes:release.notes,size:release.size}:null});
      if(auto&&isNew)notify(release.version)
    }catch{
      emit({phase:offer?'available':'error',message:invalid?'更新信息未通过验证，请稍后重试。':'无法连接 GitHub，请检查网络后重试。'})
    }finally{job=null}
  }
  async function download(){
    if(stopped||job||!packaged||!offer||state.phase!=='available')return;
    const controller=job=new AbortController();
    const target=offer;
    emit({phase:'downloading',percent:0,message:''});
    let dest,finish;
    cleanup=new Promise(resolve=>{finish=resolve});
    try{
      const dir=portable?path.dirname(portable):path.join(folder,'updates');
      fs.mkdirSync(dir,{recursive:true});
      const signal=AbortSignal.any([controller.signal,AbortSignal.timeout(30*60*1000)]);
      const response=await fetch(target.url,{signal,cache:'no-store'});
      signal.throwIfAborted();
      if(!response.ok||!response.body)throw Error('download');
      const digest=crypto.createHash('sha256');
      let done=0;
      const progress=new Transform({transform(chunk,encoding,cb){
        done+=chunk.length;
        if(done>target.size)return cb(Error('integrity'));
        digest.update(chunk);
        const percent=Math.floor(100*done/target.size);
        if(percent!==state.percent)emit({percent});
        cb(null,chunk)
      }});
      const tmp=path.join(dir,'DiscArchive-Update-'+crypto.randomUUID()+(portable?'.part':'.exe'));
      const handle=await fs.promises.open(tmp,'wx');
      dest=tmp;
      // An idle web stream can otherwise leave pipeline waiting for another chunk on cancel.
      await pipeline(Readable.fromWeb(response.body),progress,handle.createWriteStream(),{signal});
      if(done!==target.size||digest.digest('hex')!==target.sha256)throw Error('integrity');
      controller.signal.throwIfAborted();
      file={source:dest,sha256:target.sha256,portable,version:target.version,from:version};
      dest=null;
      emit({phase:'ready',percent:100,onExit:false})
    }catch(err){
      const message=controller.signal.aborted?'已取消下载。':err.message==='integrity'?'文件校验失败，已取消安装。':
        ['EACCES','EPERM','EROFS'].includes(err.code)?'当前目录不可写，请从发布页手动更新。':
        err.code==='ENOSPC'?'磁盘可用空间不足。':'下载失败，请重试或打开发布页。';
      emit({phase:'available',percent:0,message})
    }finally{
      if(dest)await fs.promises.unlink(dest).catch(()=>{});
      job=null;finish()
    }
  }
  return {
    get state(){return {...state}},
    start(){schedule(8500)},set,check,download,
    cancel(){if(state.phase==='downloading')job?.abort()},
    later(value){if(file&&typeof value==='boolean')emit({onExit:value})},
    async stop(installNow=false){
      stopped=true;clearTimeout(checkTimer);job?.abort();
      if(cleanup)await cleanup;
      if(file&&(installNow||state.onExit))return file;
      if(file)try{fs.unlinkSync(file.source)}catch{}
    }
  }
}
module.exports={createUpdater,verifyManifest,newer,preferences,releases};
