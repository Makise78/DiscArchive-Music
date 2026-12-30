'use strict';
const fs=require('node:fs/promises'),path=require('node:path'),http=require('node:http');
const {createHash}=require('node:crypto'),{pipeline}=require('node:stream/promises');
const {spawn}=require('node:child_process');
const {parse,types,sniff,lyricLimit}=require('./metadata.cjs');
const {readTags,saveTags,saveBatch,tagMessage,TagError,bodyLimit}=require('./tag-editor.cjs');
const {findLyrics}=require('./online-lyrics.cjs');
const {settingsFile,readSettings,saveSettings,folderList,pathKey,pickFolder}=require('./library-settings.cjs');
const root=path.resolve(__dirname,'site');
const defaultMusic=process.env.DISC_MUSIC_DIR||'H:\\音乐';
const mime={css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',html:'text/html; charset=utf-8',jpg:'image/jpeg',png:'image/png',svg:'image/svg+xml',webp:'image/webp',mp4:'video/mp4',woff:'font/woff',woff2:'font/woff2',ttf:'font/ttf',glb:'model/gltf-binary',hdr:'application/octet-stream',json:'application/json'};
const hash=str=>createHash('sha256').update(str).digest('hex').slice(0,24);
const clock=sec=>sec?Math.floor(sec/60)+':'+String(Math.floor(sec)%60).padStart(2,'0'):'—';
const sort=new Intl.Collator('zh-CN',{numeric:true,sensitivity:'base'});
const isSame=(a,b)=>a.size===b.size&&a.mtimeMs===b.mtimeMs&&a.ino===b.ino&&a.ctimeMs===b.ctimeMs;
function library(input,recursive=false){
  const folders=(Array.isArray(input)?input:[input]).map(dir=>path.resolve(dir));
  let files=new Map(),covers=new Map(),pending,manifest;
  function publish(next,pictures,unavailable,skipped,needsScan=false){
    const tracks=Array.from(next.values(),item=>item.song);
    const problem=unavailable.length===folders.length?'音乐文件夹未连接或无法读取':'';
    const revision=hash(JSON.stringify([folders,recursive,unavailable,skipped,needsScan,tracks.map(t=>t.slotKey)]));
    files=next;covers=pictures;
    manifest={revision,folders,folder:folders[0],recursive,unavailable,skipped,problem,tracks,needsScan};return manifest
  }
  // Save only metadata and artwork offsets. Music, images and lyrics stay in their own files.
  function snapshot(){
    const stat=({size,mtimeMs,ctimeMs,ino,nlink,dev})=>({size,mtimeMs,ctimeMs,ino,nlink,dev});
    const records=Array.from(files.values(),item=>{
      const {file,root,song,data}=item,pic=covers.get(song.coverId);
      return {name:path.relative(root,file),root,folder:song.folder,stat:stat(item.stat),data,
        image:pic.file===file?null:{name:path.basename(pic.file),art:pic.art,stat:stat(pic.stat)}}
    });
    return {version:1,folders,recursive,unavailable:manifest.unavailable,skipped:manifest.skipped,records}
  }
  async function restore(indexFile){
    try{
      const saved=JSON.parse(await fs.readFile(indexFile,'utf8'));
      if(saved.version!==1||JSON.stringify(saved.folders)!==JSON.stringify(folders)||saved.recursive!==recursive)
        throw Error('directory settings changed');
      const next=new Map(),pictures=new Map(),roots=new Map();
      for(const {name,root,folder,stat,data,image} of saved.records){
        if(!folders.includes(folder)||path.isAbsolute(name)||name.split(path.sep).includes('..')||
           (!recursive&&name!==path.basename(name))||!types[path.extname(name).toLowerCase()])throw Error('invalid index');
        if(!roots.has(folder))roots.set(folder,pathKey(folder)===pathKey(root)?folder:await fs.realpath(folder));
        if(pathKey(roots.get(folder))!==pathKey(root))throw Error('root changed');
        const file=path.join(root,name);
        if(image&&(path.basename(image.name)!==image.name||!/\.(png|jpe?g|webp)$/i.test(image.name)))throw Error('invalid artwork');
        const pic=image?path.join(path.dirname(file),image.name):file;
        add(next,pictures,{file,root,folder},stat,data,pic,image?.stat||stat,image?.art||data.art)
      }
      return publish(next,pictures,saved.unavailable,saved.skipped)
    }catch{
      return publish(new Map(),new Map(),[],0,true)
    }
  }
  function add(next,pictures,{file,root,folder},st,data,source,picStat,art){
    const id='m-'+hash(pathKey(file)),ext=path.extname(file);
    const {title,artist,album,year,format,seconds,spec}=data;
    const version=hash([id,file,st.mtimeMs,st.ctimeMs,st.ino,st.size,source,picStat.mtimeMs,picStat.size].join('|'));
    const coverId=version+'-disc',index=next.size+1;
    const song={id,coverId,title,artist,album,year,format,spec,seconds,duration:clock(seconds),
      directory:path.dirname(file),fileName:path.basename(file),folder,relativeDir:path.relative(root,path.dirname(file)),
      audio:'/listen/'+id+'/'+version,hasCover:!!art,slotKey:version,catalogNo:'CD-'+String(index).padStart(3,'0'),
      description:album||spec,note:format,specTag:spec.replace(format+' · ','')===format?clock(seconds):spec.substring(format.length+3)};
    next.set(id,{file,root,stat:st,data,song,mime:types[ext.toLowerCase()]});
    pictures.set(coverId,{file:source,stat:picStat,art,song})
  }
  async function scan(edited){
    const visited=new Set(),unavailable=[],images=new Map(),entries=[];
    let skipped=0;
    if(edited){
      // Refresh only the edited recordings, without discovering new files.
      for(const old of files.values())entries.push({file:old.file,root:old.root,folder:old.song.folder,old});
      unavailable.push(...manifest.unavailable);skipped=manifest.skipped
    }else for(const folder of folders){
      let root;
      try{root=await fs.realpath(folder)}catch{unavailable.push(folder);continue}
      const queue=[root],names=[];
      while(queue.length){
        const dir=queue.pop(),key=pathKey(dir);
        // A recursive root may already have covered another selected folder.
        if(visited.has(key))continue;
        let children;
        try{children=await fs.readdir(dir,{withFileTypes:true})}
        catch{if(dir===root)unavailable.push(folder);else skipped++;continue}
        visited.add(key);
        for(const item of children){
          if(item.isSymbolicLink())continue;
          const file=path.join(dir,item.name);
          if(recursive&&item.isDirectory())queue.push(file);
          if(!item.isFile())continue;
          if(types[path.extname(item.name).toLowerCase()])names.push(file);
          else if(/\.(png|jpe?g|webp)$/i.test(item.name))images.set(file.toLowerCase(),file)
        }
      }
      names.sort((a,b)=>sort.compare(a,b)||a.localeCompare(b));
      for(const file of names)entries.push({file,root,folder})
    }
    const next=new Map(),pictures=new Map();
    for(const entry of entries){
      if(edited&&!edited.has(entry.old)){
        const {song}=entry.old;next.set(song.id,entry.old);pictures.set(song.coverId,covers.get(song.coverId));continue
      }
      const {file}=entry;
      const id='m-'+hash(pathKey(file)),ext=path.extname(file);
      try{
        const st=await fs.lstat(file);if(!st.isFile()||!st.size)continue;
        const old=files.get(id);
        const data=old&&isSame(st,old.stat)?old.data:await parse(file,st);
        let art=data.art,source=file,picStat=st;
        if(!art){
          outer:for(const key of [path.basename(file,ext).toLowerCase(),'cover','folder'])for(const suffix of ['.jpg','.jpeg','.png','.webp']){
            const candidate=path.join(path.dirname(file),key+suffix);
            const img=edited?candidate:images.get(candidate.toLowerCase());if(!img)continue;
            const info=await fs.lstat(img).catch(()=>null);if(!info?.isFile()||info.size>32*1024*1024)continue;
            const h=await fs.open(img,'r');let type;
            try{const head=Buffer.alloc(12);await h.read(head,0,12,0);type=sniff(head)}finally{await h.close()}
            if(type){art={offset:0,size:info.size,type};source=img;picStat=info;break outer}
          }
        }
        add(next,pictures,entry,st,data,source,picStat,art)
      }catch(e){if(e.code!=='ENOENT')console.warn('跳过无法读取的文件',file,e.code||'')}
    }
    return publish(next,pictures,unavailable,skipped)
  }
  return {snapshot,restore,refresh:edited=>pending??=scan(edited).finally(()=>{pending=null}),track:id=>files.get(id),picture:id=>covers.get(id),current:()=>manifest};
}
function fallback(song){
  const hue=parseInt(song.slotKey.slice(0,4),16)%360;
  const text=Array.from(song.title).slice(0,2).join('').replace(/[<>&]/g,'');
  return '<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024"><defs><linearGradient id="a" x2="1" y2="1"><stop stop-color="hsl('+hue+',40%,54%)"/><stop offset="1" stop-color="hsl('+((hue+62)%360)+',48%,14%)"/></linearGradient></defs><path fill="url(#a)" d="M0 0H1024V1024H0z"/><circle cx="512" cy="512" r="394" fill="none" stroke="#fff" opacity=".28" stroke-width="2"/><g text-anchor="middle" fill="white" font-family="Arial, sans-serif"><text x="512" y="342" font-size="154" font-weight="bold">'+text+'</text><text x="512" y="803" font-size="46" letter-spacing="10">'+song.format+'</text></g></svg>';
}
function slice(header,size){
  if(header===undefined)return [0,size-1];
  const m=/^bytes=(\d*)-(\d*)$/i.exec(header.trim());
  if(!m||(!m[1]&&!m[2]))return;
  const start=m[1]?Number(m[1]):Math.max(0,size-Number(m[2]));
  const end=m[1]&&m[2]?Math.min(size-1,Number(m[2])):size-1;
  if(Number.isSafeInteger(start)&&Number.isSafeInteger(end)&&start>=0&&start<=end&&start<size)return [start,end];
}
function createPlayer(dir,{configFile=settingsFile,chooseFolder=pickFolder,lookup=findLyrics}={}){
  let db=library(dir||defaultMusic),changing=false,savingTags=false,activeDirectory=null;
  let batchProgress=null;
  const indexFile=path.join(path.dirname(configFile),path.parse(configFile).name+'-index.json');
  const modeFile=path.join(path.dirname(configFile),path.parse(configFile).name+'-playback.json');
  const modes=['loop','order','single','shuffle'];
  let playMode='loop';
  async function saveIndex(){
    try{await saveSettings(indexFile,db.snapshot())}
    catch{db.current().indexError=true}
  }
  const server=http.createServer(async(req,res)=>{
    function send(status,body='',type='text/plain; charset=utf-8'){
      res.writeHead(status,{'Content-Type':type,'Content-Length':Buffer.byteLength(body)});res.end(req.method==='HEAD'?undefined:body)
    }
    res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Cross-Origin-Resource-Policy','same-origin');res.setHeader('Referrer-Policy','no-referrer');
    res.setHeader('X-Frame-Options','DENY');
    try{
      const port=server.address().port;
      if(!['127.0.0.1:'+port,'localhost:'+port].includes(req.headers.host)||req.headers['sec-fetch-site']==='cross-site'||
        req.headers.origin&&req.headers.origin!=='http://'+req.headers.host)return send(403);
      const p=new URL(req.url,'http://127.0.0.1').pathname;
      const json=(status,obj)=>send(status,JSON.stringify(obj),'application/json; charset=utf-8');
      const online=/^\/api\/lyrics\/(m-[a-f0-9]{24})\/([a-f0-9]{24})$/.exec(p);
      if(online){
        if(req.method!=='POST')return send(405);
        if(req.headers.origin!=='http://'+req.headers.host)return send(403);
        const item=db.track(online[1]);
        if(!item||item.song.slotKey!==online[2])return send(409);
        const {song}=item;
        // Some formats have a known duration only once the browser has opened the audio.
        const duration=Number(req.headers['x-track-seconds']);
        const seconds=song.seconds||(duration>0&&duration<=86400?duration:0);
        const controller=new AbortController();
        res.once('close',()=>controller.abort());
        try{
          const result=await lookup({title:song.title,artist:song.artist,album:song.album,seconds},controller.signal);
          if(res.destroyed)return;
          if(db.track(song.id)?.song.slotKey!==song.slotKey)return send(409);
          return result?json(200,result):send(204)
        }catch{
          if(!res.destroyed)return json(503,{error:'暂时无法连接歌词服务'})
          return
        }
      }
      const tag=/^\/api\/tags\/(m-[a-f0-9]{24})\/([a-f0-9]{24})$/.exec(p);
      const target=()=>{
        const entry=db.track(tag[1]);
        if(!entry||entry.song.slotKey!==tag[2])throw new TagError(409,'歌曲已变更，请重新打开编辑器。');
        return entry
      };
      if(tag&&req.method==='GET'){
        const entry=target();
        const result=await readTags(entry,entry.root);
        target();
        return json(200,result)
      }
      if(p==='/api/tags/progress'&&req.method==='GET')return json(200,batchProgress);
      const batch=p==='/api/tags/batch';
      if(tag||batch||p==='/api/playback'||p==='/api/library/browse'||p==='/api/library/settings'||p==='/api/library/selection'||p==='/api/library/scan'){
        if(req.method!=='POST')return send(405);
        if(req.headers.origin!=='http://'+req.headers.host||req.headers['content-type']?.split(';')[0]!=='application/json')return send(403);
        const busy=()=>json(409,{error:'曲库正在更新，请稍后再试。'});
        if(changing)return busy();
        const chunks=[],limit=tag||batch?bodyLimit:32768;
        let length=0;
        for await(const chunk of req){
          length+=chunk.length;
          if(length>limit)return json(413,{error:'提交内容过大。'});
          chunks.push(chunk)
        }
        let options;
        try{options=JSON.parse(Buffer.concat(chunks).toString('utf8'))}catch{return json(400,{error:'无法读取请求。'})}
        if(changing)return busy();
        changing=true;
        try{
          if(p==='/api/playback'){
            if(!modes.includes(options?.mode))return json(400,{error:'无效的播放模式。'});
            await saveSettings(modeFile,{mode:options.mode});
            playMode=options.mode;
            return json(200,{playMode})
          }
          if(batch){
            savingTags=true;
            batchProgress={done:0,total:0};
            const {edited,results}=await saveBatch(options,db.track,batchProgress);
            if(edited.size){
              await db.refresh(edited);
              await saveIndex()
            }
            return json(200,{library:db.current(),results})
          }
          if(tag){
            savingTags=true;
            const entry=target();
            await saveTags(entry,entry.root,options);
            const library=await db.refresh(new Set([entry]));
            await saveIndex();
            return json(200,{library})
          }
          if(p==='/api/library/scan'){
            const data=await db.refresh();
            if(!data.problem)await saveIndex();
            return json(200,{...data,activeDirectory})
          }
          if(p==='/api/library/browse'){
            const controller=new AbortController();
            res.once('close',()=>controller.abort());
            const current=db.current();
            try{
              const picked=await chooseFolder(current.folders.find(f=>!current.unavailable.includes(f))||'',controller.signal);
              const folders=Array.isArray(picked)?picked:picked?[picked]:[];
              return json(200,{folders,folder:folders[0]||''})
            }catch{return json(503,{error:'无法打开文件夹选择器，请直接输入完整路径。'})}
          }
          if(p==='/api/library/selection'){
            const song=db.track(options?.trackId)?.song;
            if(!song)return json(409,{error:'曲库已更新，请重新选择文件夹。'});
            const {folders,folder,recursive}=db.current();
            try{await saveSettings(configFile,{folders,folder,recursive,activeDirectory:song.directory})}
            catch{return json(500,{error:'未能记住所选文件夹。'})}
            activeDirectory=song.directory;
            return send(204)
          }
          const folders=folderList(options);
          if(!folders||typeof options.recursive!=='boolean')return json(400,{error:'请至少填写一个完整的文件夹路径，例如 D:\\音乐。'});
          const recursive=options.recursive;
          const next=library(folders,recursive),data=await next.refresh();
          // Retain a disconnected disk, but catch mistyped paths before saving.
          const known=new Set(db.current().folders.map(pathKey));
          const invalid=data.unavailable.find(dir=>!known.has(pathKey(dir)));
          if(invalid||data.problem)return json(400,{error:'无法读取「'+(invalid||folders[0])+'」，请检查路径、连接和访问权限。'});
          const preferred=data.tracks.some(s=>s.directory===activeDirectory)?activeDirectory:null;
          try{await saveSettings(configFile,{folders,folder:folders[0],recursive,activeDirectory:preferred})}
          catch{return json(500,{error:'无法保存曲库设置，原曲库已保留。'})}
          db=next;activeDirectory=preferred;
          await saveIndex();
          return json(200,{...data,activeDirectory})
        }finally{savingTags=false;changing=false;batchProgress=null}
      }
      if(!['GET','HEAD'].includes(req.method))return send(405);
      if(p==='/api/library'){
        const data=db.current();
        const etag='"'+data.revision+'-'+playMode+'"';
        res.setHeader('ETag',etag);
        return req.headers['if-none-match']===etag?send(304):json(200,{...data,activeDirectory,playMode})
      }
      const pic=/^\/(?:artwork\/(?:stack\/)?|index-covers\/)([a-f0-9]{24}-disc)\.webp$/.exec(p);
      if(pic){
        const item=db.picture(pic[1]);if(!item)return send(404);
        const {song,art,file,stat}=item;
        if(art){
          try{
            const check=await fs.lstat(file);
            if(check.isFile()&&isSame(check,stat)){
              let bytes;
              if(art.ogg)bytes=await parse(file,check,{readArt:true});
              else{
                const f=await fs.open(file,'r');
                try{
                  const b=Buffer.alloc(art.size);
                  if((await f.read(b,0,b.length,art.offset)).bytesRead===b.length)bytes=b
                }finally{await f.close()}
              }
              if(bytes&&sniff(bytes)===art.type){
                res.setHeader('Cache-Control','private, max-age=3600');return send(200,bytes,art.type)
              }
            }
          }catch{}
        }
        return send(200,fallback(song),'image/svg+xml; charset=utf-8')
      }
      const lyrics=p.startsWith('/lyrics/');
      const audioPath=lyrics?p.replace('/lyrics/','/listen/'):p;
      const a=/^\/listen\/(m-[a-f0-9]{24})\/([a-f0-9]{24})$/.exec(audioPath);
      if(a){
        const entry=db.track(a[1]);if(!entry||entry.song.audio!==audioPath)return send(404);
        const {file,stat,mime:type}=entry;
        const info=await fs.lstat(file);if(!info.isFile()||!isSame(info,stat))return send(410);
        if(lyrics){
          // Resolve only this recording's sidecar. Lyrics never enter the library manifest.
          const stem=file.slice(0,-path.extname(file).length);
          for(const name of [stem+'.lrc',file+'.lrc']){
            try{
              const st=await fs.lstat(name);
              if(!st.isFile()||!st.size||st.size>lyricLimit)continue;
              const handle=await fs.open(name,'r');
              try{
                if(!isSame(await handle.stat(),st))continue;
                const bytes=Buffer.alloc(st.size);
                if((await handle.read(bytes,0,st.size,0)).bytesRead!==st.size)continue;
                if(!bytes.toString('utf8').trim())continue;
                res.setHeader('X-Lyrics-Source','lrc');
                return send(200,bytes,'application/octet-stream')
              }finally{await handle.close()}
            }catch(err){if(!['ENOENT','EACCES','EPERM'].includes(err.code))throw err}
          }
          const text=await parse(file,info,{readLyrics:true});
          if(!text)return send(204);
          res.setHeader('X-Lyrics-Source','embedded');
          return send(200,text)
        }
        const part=slice(req.headers.range,stat.size);res.setHeader('Accept-Ranges','bytes');
        if(!part){res.setHeader('Content-Range','bytes */'+stat.size);return send(416)}
        const [start,end]=part;
        if(req.headers.range)res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+stat.size);
        const fileHandle=await fs.open(file,'r');
        try{
          if(!isSame(await fileHandle.stat(),stat))return send(410);
          res.writeHead(req.headers.range?206:200,{'Content-Type':type,'Content-Length':end-start+1});
          if(req.method==='HEAD')return res.end();
          await pipeline(fileHandle.createReadStream({start,end,autoClose:false}),res)
        }finally{await fileHandle.close()}
        return;
      }
      let relative;
      if(p==='/'||/^\/disc\/[a-zA-Z0-9-]+$/.test(p))relative='index.html';
      else if(/^\/(?:(?:assets|textures|models|_resources)\/)?[\w-]+(?:\.[\w-]+)+$/.test(p))relative=p.slice(1);
      else return send(404);
      const type=mime[path.extname(relative).slice(1)];if(!type)return send(404);
      if(relative!=='index.html')res.setHeader('Cache-Control','private, max-age=300');
      const asset=await fs.readFile(path.join(root,relative));
      if(type==='video/mp4'){
        res.setHeader('Accept-Ranges','bytes');
        if(req.headers.range){
          const part=slice(req.headers.range,asset.length);
          if(!part){res.setHeader('Content-Range','bytes */'+asset.length);return send(416)}
          const [start,end]=part;
          res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+asset.length);
          return send(206,asset.subarray(start,end+1),type)
        }
      }
      return send(200,asset,type);
    }catch(err){
      if(res.headersSent){if(!res.destroyed)res.destroy();return}
      if(req.url.startsWith('/api/tags/')){
        return send(err.status||500,JSON.stringify({error:tagMessage(err)}),'application/json; charset=utf-8')
      }
      send(err.code==='ENOENT'?404:500)
    }
  });
  return {get db(){return db},get savingTags(){return savingTags},server,async start(port=0){
    try{
      const {mode}=JSON.parse(await fs.readFile(modeFile,'utf8'));
      if(modes.includes(mode))playMode=mode
    }catch{/* Missing or unreadable preference keeps the original list loop. */}
    if(!dir){
      const saved=await readSettings(configFile);
      if(saved){db=library(saved.folders,saved.recursive);activeDirectory=saved.activeDirectory}
    }
    const data=await db.restore(indexFile);
    await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(port,'127.0.0.1',resolve)});
    return {data,address:'http://127.0.0.1:'+server.address().port+'/'};
  }}
}
if(require.main===module){
  createPlayer().start().then(({data,address})=>{
    console.log('\n  DISC™    MUSIC PLAYER\n\n  '+data.folder+'  ·  '+data.tracks.length+' 首歌曲\n  '+address+'\n\n  保持窗口开启，按 Ctrl+C 停止。');
    if(!process.argv.includes('--no-open')&&process.platform==='win32'){
      const app=spawn(path.join(process.env.SystemRoot,'System32','rundll32.exe'),['url.dll,FileProtocolHandler',address],{stdio:'ignore',detached:true,windowsHide:true});
      app.on('error',()=>console.log('请手动打开上面显示的地址'));app.unref();
    }
  }).catch(e=>{console.error(e.message);process.exitCode=1})
}
module.exports={createPlayer,library,slice,defaultMusic};
