import {createLyrics} from './lyrics.js';
import {createTagEditor} from './tags.js';
import {createDiscDrag} from './disc-drag.js';
import {createPlayOrder} from './play-order.js';
import {groupFolders,folderTree} from './folder-groups.js';
import {createPreferences,createBackground} from './preferences.js';

// The Original player's Demon Nights profile keeps the bar usable during analysis.
const defaultWave=[93,70,79,80,76,93,69,84,76,75,87,65,88,69,77,77,
  67,80,77,76,69,75,80,86,73,82,77,80,78,81,79,60,
  56,62,54,70,63,59,61,59,64,83,74,81,83,81,96,77,
  79,85,70,91,70,86,87,81,88,72,84,81,75,82,68,83];

// Measure short sections of a low-rate copy. Playback stays on the original audio element.
async function readWave(src,signal){
  const res=await fetch(src,{signal,priority:'low'});
  if(!res.ok||Number(res.headers.get('Content-Length'))>96*1024*1024){
    await res.body?.cancel();
    return defaultWave
  }
  const bytes=await res.arrayBuffer();
  const buffer=await new OfflineAudioContext(1,1,8000).decodeAudioData(bytes);
  if(signal.aborted)return defaultWave;
  const energy=new Float64Array(64);
  for(let ch=0;ch<buffer.numberOfChannels;ch++){
    const samples=buffer.getChannelData(ch);
    for(let i=0;i<energy.length;i++){
      const start=Math.floor(i*samples.length/energy.length);
      const stop=Math.floor((i+1)*samples.length/energy.length);
      let sum=0;
      for(let j=start;j<stop;j++)sum+=samples[j]*samples[j];
      energy[i]+=sum/Math.max(1,stop-start);
    }
  }
  const peak=Math.max(...energy)||1;
  return Array.from(energy,x=>32+64*Math.pow(x/peak,.3))
}

/* The audio element lives above the archive so browsing or a new scan never restarts a song. */
export function createDeck(React) {
  const {createElement:h,useState,useEffect,useLayoutEffect,useSyncExternalStore}=React;
  const audio=document.createElement('audio');
  audio.preload='metadata';
  let current=null, snapshot=0, message='', view=null, latest=null, refreshing=null;
  const subs=new Set(), subscribe=f=>{subs.add(f);return()=>subs.delete(f)}, read=()=>snapshot;
  const emit=()=>{snapshot++;for(const cb of subs)cb()};
  const useAudio=()=>useSyncExternalStore(subscribe,read);
  const active=track=>track?.audio===current?.audio&&!audio.paused&&!audio.ended;
  const pad=x=>String(x).padStart(2,'0');
  const time=s=>Number.isFinite(s)?Math.floor(s/60)+':'+pad(Math.floor(s)%60):'0:00';
  const signals=['timeupdate','durationchange','loadedmetadata','volumechange','pause','play','playing','seeked','waiting','emptied'];
  signals.forEach(name=>audio.addEventListener(name,emit));
  let clearMessage;
  function toast(text,ms=2800){message=text;clearTimeout(clearMessage);emit();if(text)clearMessage=setTimeout(()=>{message='';emit()},ms)}
  audio.addEventListener('error',()=>{if(current&&audio.getAttribute('src')===current.audio)toast('无法播放这首歌，请检查文件或浏览器的音频支持。',4800)});
  function clear(){
    current=null;audio.pause();audio.removeAttribute('src');audio.load();
    if('mediaSession' in navigator)navigator.mediaSession.metadata=null;
    emit()
  }
  function loadSong(song){
    current=song;audio.src=song.audio;
    if('mediaSession' in navigator&&window.MediaMetadata){
      navigator.mediaSession.metadata=new MediaMetadata({title:song.title,artist:song.artist,album:song.album,artwork:[{src:'/index-covers/'+song.coverId+'.webp'}]});
    }
  }
  async function play(song){
    if(!song)return;
    if(current?.audio!==song.audio||audio.error)loadSong(song);
    try{await audio.play()}catch(e){if(e.name!=='AbortError'&&current===song)toast('这首歌未能播放，请点播放重试。',4500)}
    emit()
  }
  const toggle=song=>active(song)?audio.pause():play(song);
  const order=createPlayOrder();
  const modes={order:'顺序播放',loop:'列表循环',single:'单曲循环',shuffle:'随机播放'};
  let mode='loop',savingMode=Promise.resolve();
  function changeMode(next){
    if(mode===next)return;
    mode=next;order.reset();emit();
    savingMode=savingMode.then(async()=>{
      const res=await fetch('/api/playback',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({mode:next})});
      if(!res.ok)throw Error()
    }).catch(()=>{if(mode===next)toast('播放模式已切换，未能保存到下次启动。')})
  }
  function step(delta,fromAudio=false,ended=false){
    if(!view)return;
    const {songs,index,select}=view;
    const at=fromAudio?songs.findIndex(t=>t.id===current?.id):index;
    if(ended&&at<0)return;
    const i=order.step(songs,at<0?index:at,delta,mode,ended);
    if(i===null){emit();return}
    if(ended&&i===at){audio.currentTime=0;play(current);return}
    select(i);
    if(fromAudio||!audio.paused)play(songs[i])
  }
  audio.onended=()=>step(1,true,true);
  const desktop=window.discTransport;
  let sentState;
  function syncTransport(){
    if(!desktop)return;
    const state=!view?.song?'empty':active(current)?'playing':'paused';
    if(state!==sentState){sentState=state;desktop.update(state)}
  }
  if(desktop){
    for(const name of ['play','pause','ended','error','emptied'])audio.addEventListener(name,syncTransport);
    desktop.listen(action=>{
      if(!view?.song)return;
      if(action==='toggle')toggle(current||view.song);
      if(action==='previous'||action==='next')step(action==='previous'?-1:1,true);
      syncTransport()
    })
  }
  if('mediaSession' in navigator){
    for(const [key,cb] of Object.entries({play:()=>play(current||view?.song),pause:()=>audio.pause(),previoustrack:()=>step(-1,true),nexttrack:()=>step(1,true),seekto:e=>{if(Number.isFinite(e.seekTime))audio.currentTime=e.seekTime}})){
      try{navigator.mediaSession.setActionHandler(key,cb)}catch{}
    }
  }
  const layout={id:null,index:null,shelf:null,theme:null,lid:false,entered:false};
  const drag=createDiscDrag();
  function useView(options){
    useLayoutEffect(()=>{
      view=options;const {song,index,shelf,theme,open,loading,detail}=view;
      layout.id=song.id;layout.index=index;layout.shelf=shelf;layout.theme=theme;layout.lid=detail&&open;
      if(!loading)layout.entered=true;
      return ()=>{if(view===options)view=null};
    });
    useLayoutEffect(()=>{
      if(!desktop)return;
      syncTransport();
      return ()=>queueMicrotask(syncTransport)
    },[!!options.song]);
    const {blocked,detail,songs,browse,invalidate}=options;
    // Browsing folders in the drawer is silent. Switch the stack once it closes.
    useLayoutEffect(()=>{
      if(!options.indexOpen&&previewDirectory)activateFolder(previewDirectory)
    },[options.indexOpen]);
    useLayoutEffect(()=>{
      if(!blocked&&!detail)return drag.bind(songs.length,()=>view.index,browse,invalidate)
    },[blocked,detail,songs.length,browse,invalidate]);
  }
  function initial(tracks){
    const i=tracks.findIndex(s=>s.id===layout.id);
    return i>=0?i:Math.min(layout.index??Math.floor((tracks.length-1)/2),tracks.length-1);
  }
  function keys(e){
    const v=view;
    if(e.key==='Escape'&&document.querySelector('.lyric-menu,.play-mode-options'))return;
    if(v&&!v.loading&&!e.isComposing&&!e.defaultPrevented&&!e.altKey&&!e.target.closest?.('dialog,textarea,select,[contenteditable=true]')&&
       (((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')||
        (e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.target.closest?.('input')))){
      e.preventDefault();e.stopImmediatePropagation();openSearch();return
    }
    if(!v||v.blocked||e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented||
           e.target.closest?.('dialog,input,textarea,select,[contenteditable=true]'))return;
    if(e.key===' '&&!e.target.closest?.('button,a')){
      e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)toggle(v.song);
    }else if(e.key==='Escape'&&v.detail){
      e.preventDefault();e.stopImmediatePropagation();v.close();
    }else if(v.detail&&['ArrowRight','ArrowLeft'].includes(e.key)&&!e.target.closest?.('.music-lyrics')){
      e.preventDefault();e.stopImmediatePropagation();step(e.key==='ArrowRight'?1:-1)
    }else if(!v.webgl&&e.key==='Enter'&&!e.target.closest?.('button,a')){
      e.preventDefault();e.stopImmediatePropagation();v.enter()
    }
  }
  window.addEventListener('keydown',keys,true);
  let apply,openSettings,openEditor,savingTags=false,previewDirectory=null;
  function activateFolder(directory,song,navigate){
    previewDirectory=null;
    const group=latest.groups.get(directory);
    if(!group||group===latest.active)return;
    order.reset();
    layout.id=song?.id||group.songs[0].id;layout.index=null;layout.lid=false;
    if(song)navigate(song);
    else{
      if(location.pathname.startsWith('/disc/'))history.replaceState(null,'','/');
      if(current&&current.directory!==directory)clear()
    }
    latest={...latest,active:group,stageKey:latest.revision+':'+directory};
    apply(latest);
    fetch('/api/library/selection',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({trackId:group.songs[0].id})})
      .then(res=>{if(!res.ok)throw Error()}).catch(()=>toast('未能记住所选文件夹，下次启动时请重新选择。'))
  }
  function updateLibrary(result,user=false,edited=null){
    const prev=latest;
    if(result.revision===prev?.revision)return;
    const replacement=edited&&current&&edited.some(t=>t.audio===current.audio)
      &&result.tracks.find(t=>t.id===current.id&&t.audio!==current.audio);
    if(replacement){
      const position=audio.currentTime,resume=!audio.paused&&!audio.ended;
      loadSong(replacement);audio.currentTime=position;
      if(resume)play(replacement);
      emit()
    }else if(current&&!result.tracks.some(t=>t.audio===current.audio))clear();
    if(layout.id&&!result.tracks.some(t=>t.id===layout.id)){layout.id=null;layout.index=null;layout.lid=false}
    if(location.pathname.startsWith('/disc/')&&!result.tracks.some(t=>'/disc/'+t.id===location.pathname)){
      history.replaceState(null,'','/');
      layout.lid=false
    }
    if(prev&&result.tracks.length!==prev.tracks.length&&!user)toast('曲库已更新 · '+result.tracks.length+' 首');
    result.groups=groupFolders(result.tracks);
    const linked=location.pathname.startsWith('/disc/')&&result.tracks.find(t=>'/disc/'+t.id===location.pathname);
    result.active=result.groups.get(linked?.directory)||result.groups.get(prev?.active?.directory)
      ||result.groups.get(result.activeDirectory)||result.groups.values().next().value;
    if(!result.groups.has(previewDirectory))previewDirectory=null;
    // Changes elsewhere in the library should not reset this folder's camera.
    const before=prev?.active?.songs,after=result.active?.songs;
    const sameOrder=before&&after&&before.length===after.length&&after.every((t,i)=>t.id===before[i].id);
    if(sameOrder&&after.every((t,i)=>t.slotKey===before[i].slotKey&&t.catalogNo===before[i].catalogNo))
      result.active.songs=before;
    result.stageKey=sameOrder?prev.stageKey:result.revision+':'+result.active?.directory;
    latest=result;apply?.(result)
  }
  async function commitTags(songs,save){
    savingTags=true;
    try{
      const result=await save();
      updateLibrary(result.library,true,songs);
      return result
    }finally{savingTags=false}
  }
  function summary(list){
    if(list.indexError)return '扫描完成，但无法保存曲库索引';
    const skipped=list.skipped+list.unavailable.length;
    return list.problem||('曲库已同步 · '+list.tracks.length+' 首'+(skipped?' · 跳过 '+skipped+' 个无法读取的文件夹':''))
  }
  const directoryLabel=list=>list?.folders?.length>1?list.folders.length+' 个音乐文件夹':list?.folder||'';
  async function readLibrary(user=false){
    if(savingTags)return;
    if(refreshing)return;
    if(user)toast('正在扫描曲库…',60000);
    refreshing=(async()=>{
      try{
        const res=await fetch(user?'/api/library/scan':'/api/library',user?
          {method:'POST',headers:{'Content-Type':'application/json'},body:'{}'}:{cache:'no-store'});
        if(!res.ok)throw Error('music server');
        const result=await res.json();
        if(!latest&&Object.hasOwn(modes,result.playMode))mode=result.playMode;
        updateLibrary(result,user);
        if(user)toast(summary(result))
      }catch{if(!latest)apply?.({tracks:[],folder:'',problem:'本地播放器连接中断'});if(user)toast('请确认播放器窗口仍在运行')}
    })();try{await refreshing}finally{refreshing=null}
  }
  function Library({stage}){
    const [list,setList]=useState(null);
    const [background,setBackground]=useState(null);
    const [editing,setEditing]=useState(null);
    useLayoutEffect(()=>{openEditor=setEditing;return ()=>{openEditor=null}},[]);
    useEffect(()=>{
      apply=setList;readLibrary();
      return()=>{apply=null}
    },[]);
    const empty=!list?.tracks?.length;
    return h(React.Fragment,null,background&&h(Background,{style:background}),empty?h('div',{className:'music-empty'},
      h('strong',null,'DISC™'),h('div',null,h('span',{className:'music-mono'},directoryLabel(list)||'LOCAL MUSIC'),
      h('h1',null,!list?'正在读取曲库':list.needsScan?'准备好你的曲库':list.problem||'暂无歌曲'),
      list&&h('p',null,list.problem?'检查文件夹连接，或选择其他曲库目录。':'扫描一次建立曲库。添加或移除歌曲后，点击扫描更新。'),
      list&&h('div',{className:'music-empty-actions'},
        h('button',{className:'music-empty-scan',onClick:()=>readLibrary(true)},icon('sync',16),'扫描曲库'),h(FolderButton,{empty:true})))):h(stage,{key:list.stageKey,tracks:list.active.songs}),
      h(FolderSettings,{setBackground}),editing&&h(TagEditor,{key:editing.id,song:editing,songs:list.tracks,selectSong:setEditing,close:()=>setEditing(null)}),h(Notice))
  }
  function Notice(){useAudio();return message?h('div',{role:'status',className:'music-toast'},message):null}
  const paths={play:'M8 5v14l12-7z',pause:'M6 5h4v14H6zm8 0h4v14h-4z',prev:'M5 5h2v14H5zm14 0v14L8 12z',next:'M17 5h2v14h-2zM5 5v14l11-7z',sound:'M3 9h4l5-4v14l-5-4H3z M16 8a6 6 0 0 1 0 8 M19 5a10 10 0 0 1 0 14',mute:'M3 9h4l5-4v14l-5-4H3z M16 9l6 6 M22 9l-6 6',sync:'M20 4v6h-6M4 20v-6h6M20 10A8 8 0 0 0 6 6M4 14a8 8 0 0 0 14 4',back:'M20 12H4m7-7-7 7 7 7'};
  function icon(name,size=22){
    const solid=['play','pause','prev','next'].includes(name);
    return h('svg',{viewBox:'0 0 24 24',width:size,height:size,fill:solid?'currentColor':'none',stroke:solid?'none':'currentColor',strokeWidth:1.7,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:paths[name]}))
  }
  const button=(name,fn,child,cls='music-button')=>h('button',{type:'button',className:cls,title:name,'aria-label':name,onClick:fn},child);
  function Play({song,cls='sf-circle-btn music-play'}){
    useAudio();return button(active(song)?'暂停':'播放',()=>toggle(song),icon(active(song)?'pause':'play',25),cls);
  }
  paths.order='M3 5h14M3 12h10M3 19h7M18 10v10m-3-3 3 3 3-3';
  paths.loop='M3 11V9a4 4 0 0 1 4-4h13m-3-3 3 3-3 3M21 13v2a4 4 0 0 1-4 4H4m3-3-3 3 3 3';
  paths.single=paths.loop+'M10.5 10.5 12.5 9v6';
  paths.shuffle='M3 6h2c6 0 8 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3.5-1.4 5-3.2M14 9c1.6-2.2 2.8-3 4-3h3m-3-3 3 3-3 3';
  paths.check='M4 12l5 5L20 6';
  function Mode({detail=false}){
    useAudio();
    const [open,setOpen]=useState(false),root=React.useRef(null),trigger=React.useRef(null);
    function close(){setOpen(false);trigger.current?.focus({preventScroll:true})}
    useEffect(()=>{
      if(!open)return;
      function outside(e){if(!root.current?.contains(e.target))setOpen(false)}
      function escape(e){
        if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close()}
      }
      document.addEventListener('pointerdown',outside,true);
      document.addEventListener('focusin',outside,true);
      window.addEventListener('keydown',escape,true);
      return ()=>{
        document.removeEventListener('pointerdown',outside,true);
        document.removeEventListener('focusin',outside,true);
        window.removeEventListener('keydown',escape,true)
      }
    },[open]);
    const label='播放模式 · '+modes[mode];
    return h('div',{className:'play-mode',ref:root},
      h('button',{type:'button',className:detail?'music-button':'sf-circle-btn',ref:trigger,
        title:label,'aria-label':label,'aria-expanded':open,onClick:()=>setOpen(!open)},icon(mode,19)),
      open&&h('div',{className:'play-mode-options',role:'group','aria-label':'选择播放模式'},
        Object.entries(modes).map(([key,text])=>h('button',{key,type:'button','aria-pressed':mode===key,
          onClick:()=>{changeMode(key);close()}},icon(key,17),text,mode===key&&icon('check',15)))))
  }
  paths.folder='M3 7V5a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z M3 9h18';
  paths.search='M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6';
  paths.close='M6 6l12 12M18 6 6 18';
  paths.plus='M5 12h14M12 5v14';
  paths.options='M3 7h5m4 0h9M3 17h9m4 0h5M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M16 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0';
  paths.landscape='M5 3.5h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2ZM3 17l5-5 4 4 4-6 5 6M10 8.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z';
  paths.chevron='M9 5l7 7-7 7';
  paths.edit='M15 5l4 4m-3-5 1.2-1.2a2 2 0 0 1 2.8 0l1.2 1.2a2 2 0 0 1 0 2.8L8 20l-5 1 1-5z';
  paths.disc='M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0M14.5 12a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0M6 11a6 6 0 0 1 5-5m7 7a6 6 0 0 1-5 5';
  const TagEditor=createTagEditor(React,icon,commitTags,useMatches);
  const Preferences=createPreferences(React,icon,toast);
  const Background=createBackground(React,toast);
  function openSearch(){
    const field=document.getElementById('music-query');
    if(field){field.focus();field.select()}
    else view?.search()
  }
  function focusIndex(panel,close){
    const before=document.activeElement,field=panel.querySelector('#music-query');
    field.focus({preventScroll:true});
    function keydown(e){
      if(e.isComposing||e.keyCode===229||e.target.closest?.('dialog'))return;
      if(e.key==='Escape'){
        if(e.target===field&&field.value)return;
        e.preventDefault();e.stopPropagation();close()
      }else if(e.key==='Tab'){
        // Filtering and progressive rendering both change the last focusable row.
        const items=Array.from(panel.querySelectorAll('input,select,button:not([disabled]),a[href]')).filter(el=>el.getClientRects().length);
        const first=items[0],last=items[items.length-1];
        if(!panel.contains(e.target)||e.target===(e.shiftKey?first:last)){
          e.preventDefault();(e.shiftKey?last:first)?.focus()
        }
      }
    }
    window.addEventListener('keydown',keydown,true);
    return ()=>{
      window.removeEventListener('keydown',keydown,true);
      if(before instanceof HTMLElement&&before.isConnected)before.focus({preventScroll:true})
    }
  }
  const normalize=value=>value.normalize('NFKC').toLowerCase();
  const pageSize=80;
  function useMatches(songs,query){
    // Keep the original positions. A result's position in the filtered list is not its disc number.
    const index=React.useMemo(()=>songs.map((song,i)=>({
      song,i,text:normalize([song.title,song.artist,song.album,song.catalogNo,song.format,song.directory,song.fileName].join(' '))
    })),[songs]);
    const words=normalize(query).trim();
    return React.useMemo(()=>{
      if(!words)return index;
      const terms=words.split(/\s+/);
      return index.filter(row=>terms.every(term=>row.text.includes(term)))
    },[index,words]);
  }
  function FolderList({groups,group,choose}){
    const roots=React.useMemo(()=>folderTree(groups),[groups]);
    const [expanded,setExpanded]=useState(()=>new Set());
    const [compactOpen,setCompactOpen]=useState(false);
    function toggle(path){
      setExpanded(old=>{
        const next=new Set(old);
        if(!next.delete(path))next.add(path);
        return next
      })
    }
    function branch(nodes,depth){
      return Array.from(nodes.values(),node=>{
        const {path,name,children}=node,hasChildren=children.size>0,open=hasChildren&&expanded.has(path);
        const current=node.group===group;
        const label=!depth&&Array.from(roots.values()).some(root=>root!==node&&root.name===name)?path:name;
        function select(){
          if(hasChildren)toggle(path);
          if(node.group){choose(node.group);if(!hasChildren)setCompactOpen(false)}
        }
        return h('div',{key:path,className:'music-tree-branch'},
          h('div',{className:'music-folder-row',style:{'--depth':Math.min(depth,5)},'data-selected':current||undefined},
            hasChildren?h('button',{type:'button',className:'music-tree-toggle',onClick:()=>toggle(path),
              'aria-expanded':open,'aria-label':(open?'收起':'展开')+name},icon('chevron',14)):h('span'),
            h('button',{type:'button',className:'music-tree-name',title:path,
              'aria-expanded':hasChildren?open:undefined,'aria-pressed':node.group?current:undefined,
              onClick:select,'aria-controls':'music-results'},
              icon('folder',16),h('strong',null,label),
              h('span',{className:'music-folder-count'},node.group?.songs.length??node.total))),
          open&&h('div',{className:'music-tree-children'},branch(children,depth+1)))
      })
    }
    return h('nav',{className:'music-collections','aria-label':'曲库文件夹'},
      h('button',{className:'music-compact-folder',type:'button','aria-expanded':compactOpen,
        onClick:()=>setCompactOpen(!compactOpen)},icon('folder',16),h('strong',null,group.name),icon('chevron',14)),
      h('div',{className:'music-folder-list','data-visible':compactOpen||undefined},branch(roots,0)))
  }
  function TrackIndex({selected,onSelect,navigateTo,showCover,hideCover,children}){
    const field=React.useRef(null),list=React.useRef(null);
    const [query,setQuery]=useState(''),[limit,setLimit]=useState(pageSize);
    const {active,groups}=latest;
    const [directory,setDirectory]=useState(active.directory);
    const group=groups.get(directory)||active,songs=group.songs;
    const matches=useMatches(songs,query),words=query.trim();
    function chooseFolder(item){
      if(item===group)return;
      previewDirectory=item.directory;
      setDirectory(item.directory);change('')
    }
    function start(i){
      const song=songs[i];
      hideCover();
      if(group===active){previewDirectory=null;onSelect(i)}
      else activateFolder(group.directory,song,navigateTo);
      play(song)
    }
    function change(value){
      hideCover();list.current.scrollTop=0;setLimit(pageSize);setQuery(value)
    }
    function keydown(e){
      if(e.nativeEvent.isComposing||e.keyCode===229)return;
      if(e.key==='Escape'&&query){
        e.preventDefault();change('')
      }else if(e.key==='Enter'){
        e.preventDefault();if(matches.length)start(matches[0].i)
      }else if(e.key==='ArrowDown'){
        e.preventDefault();list.current.querySelector('a')?.focus()
      }
    }
    function navigate(e){
      if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;
      e.preventDefault();
      const row=e.target.closest('.music-result'),target=e.key==='ArrowDown'?row?.nextElementSibling:row?.previousElementSibling;
      if(target)target.querySelector(e.target.closest('button')?'button':'a')?.focus();
      else if(e.key==='ArrowUp')field.current.focus()
    }
    function scroll(e){
      hideCover();
      const el=e.currentTarget;
      if(limit<matches.length&&el.scrollHeight-el.scrollTop-el.clientHeight<240)setLimit(limit+pageSize)
    }
    return h(React.Fragment,null,children,
      h(FolderList,{groups,group,choose:chooseFolder}),
      h('div',{className:'music-search-bar',role:'search'},
        h('div',{className:'music-search-field'},icon('search',19),
          h('input',{ref:field,id:'music-query',type:'search',value:query,autoComplete:'off',spellCheck:false,
            'aria-label':'搜索曲库','aria-controls':'music-results',placeholder:'在「'+group.name+'」中搜索',
            onChange:e=>change(e.target.value),onKeyDown:keydown}),
          query&&button('清空搜索',()=>{change('');field.current.focus()},icon('close',16),'music-search-clear')),
        h('span',{role:'status',className:'music-search-count'},words?matches.length+' 首匹配':'共 '+songs.length+' 首'),
        h('button',{className:'music-play-folder',type:'button',onClick:()=>start(0),title:'从第一首开始播放'},
          icon('play',16),'播放文件夹')),
      h('div',{ref:list,id:'music-results',className:'stage-index-table',onScroll:scroll,onKeyDown:navigate},
        !matches.length&&h('div',{className:'music-search-empty'},
          h('strong',null,'没有找到歌曲'),h('span',null,'试试其他歌名、歌手或专辑。')),
        matches.slice(0,limit).map(({song,i})=>{
          const credit=[song.artist,song.album].filter(Boolean).join(' · ');
          const cover=(x,y)=>showCover(song.coverId??song.id,x,y);
          const edit=()=>{hideCover();openEditor(song)};
          return h('div',{key:song.id,className:'music-result',
            onContextMenu:e=>{e.preventDefault();edit()}},
            h('a',{href:'/disc/'+song.id,draggable:false,
            className:'stage-index-row'+(group===active&&i===selected?' active':''),
            onPointerMove:e=>{if(e.pointerType!=='touch')cover(e.clientX,e.clientY)},
            onPointerLeave:hideCover,onBlur:hideCover,
            onFocus:e=>{
              if(!e.currentTarget.matches(':focus-visible'))return;
              const box=e.currentTarget.getBoundingClientRect();cover(box.left+box.width/2,box.top)
            },
            onClick:e=>{
              if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
              e.preventDefault();start(i)
            }},
            h('span',{className:'stage-index-cat'},song.catalogNo),
            h('span',{className:'stage-index-title',title:song.title+'\n'+song.directory},song.title),
            h('span',{className:'stage-index-year'},song.format),
            h('span',{className:'stage-index-artist',title:credit},credit),
            h('span',{className:'stage-index-dur'},song.duration)),
            button('编辑音乐标签 · '+song.title,edit,icon('edit',16),'music-row-edit'))
        })))
  }
  function FolderButton({empty=false}){
    return h('button',{type:'button',className:empty?'music-empty-folder':'stage-h-item muted music-folder',
      'aria-label':'设置曲库目录','aria-haspopup':'dialog',title:'设置曲库目录'+(latest?.folder?' · '+directoryLabel(latest):''),
      onClick:()=>openSettings()},icon('folder',17),h('span',null,empty?(window.discSettings?'设置曲库目录':'选择曲库目录'):'目录'))
  }
  function Sync(){
    return h(React.Fragment,null,
      h('button',{type:'button',className:'stage-h-item muted music-search-button',title:'搜索曲库 (Ctrl+K)',
        'aria-label':'搜索曲库','aria-keyshortcuts':'Control+k Meta+k /','aria-haspopup':'dialog',onClick:openSearch},
        icon('search',17),h('span',null,'搜索')),
      !window.discSettings&&h(FolderButton),
      h('button',{type:'button',className:'stage-h-item muted music-tag-button',title:'编辑音乐标签',
        'aria-label':'编辑音乐标签','aria-haspopup':'dialog',onClick:()=>openEditor((view?.detail?view.song:current)||view?.song||latest?.tracks[0])},
        icon('edit',16),h('span',null,'标签')),
      button('扫描曲库',()=>readLibrary(true),icon('sync',16),'stage-h-item muted music-sync'))
  }
  function FolderSettings({setBackground}){
    const dialog=React.useRef(null),rows=React.useRef(null);
    const [tab,setTab]=useState('folders');
    const [folders,setFolders]=useState([]),[recursive,setRecursive]=useState(false);
    const [busy,setBusy]=useState(''),[error,setError]=useState('');
    useLayoutEffect(()=>{
      openSettings=(page='folders')=>{
        if(!dialog.current||document.querySelector('dialog[open]'))return;
        setTab(page);
        setFolders(latest?.folders||[]);setRecursive(!!latest?.recursive);setError('');
        dialog.current.showModal();
        if(rows.current)rows.current.scrollTop=0
      };
      return ()=>{openSettings=null}
    },[]);
    function change(next){setFolders(next);setError('')}
    function addPaths(paths,manual=false){
      const key=p=>p.trim().replaceAll('/','\\').replace(/\\+$/,'').toLowerCase();
      const next=folders.filter(p=>p.trim()),seen=new Set(next.map(key));
      for(const dir of paths){
        if(seen.has(key(dir)))continue;
        seen.add(key(dir));next.push(dir)
      }
      change(next);
      requestAnimationFrame(()=>{
        rows.current.scrollTop=rows.current.scrollHeight;
        if(manual)rows.current.querySelector('.music-path:last-child input')?.focus()
      })
    }
    async function request(action){
      if(busy)return;
      setBusy(action);setError('');
      try{
        const res=await fetch('/api/library/'+action,{method:'POST',headers:{'Content-Type':'application/json'},
          body:JSON.stringify(action==='browse'?{}:{folders,recursive})});
        if(res.status===405||res.status===404)throw Error('请重新启动播放器，再设置曲库目录。');
        const result=await res.json();
        if(!res.ok)throw Error(result.error||'无法设置曲库目录。');
        if(action==='browse'){
          if(result.folders.length)addPaths(result.folders)
        }else{
          dialog.current.close();updateLibrary(result,true);toast(summary(result))
        }
      }catch(err){setError(err instanceof TypeError?'无法连接播放器，请检查启动窗口。':err.message)}
      finally{setBusy('')}
    }
    const ready=folders.length>0&&folders.every(p=>p.trim());
    const form=h('form',{onSubmit:e=>{e.preventDefault();if(ready)request('settings')}},
        h('div',{className:'music-settings-heading'},
          h('h2',{id:'music-settings-title'},'曲库目录'),
          h('span',null,folders.filter(p=>p.trim()).length+' 个文件夹')),
        h('div',{className:'music-folders',ref:rows},
          !folders.length&&h('div',{className:'music-no-folders'},'添加一个或多个音乐文件夹'),
          folders.map((dir,i)=>h('div',{key:i,className:'music-path'},
            icon('folder',17),
            h('label',{title:dir},
              h('strong',null,dir.split(/[\\/]/).filter(Boolean).at(-1)||'新文件夹'),
              h('input',{type:'text',required:true,value:dir,disabled:!!busy,'aria-label':'音乐文件夹 '+(i+1),
                placeholder:'请输入完整路径，例如 D:\\音乐',autoComplete:'off',spellCheck:false,
                onChange:e=>change(folders.map((v,j)=>j===i?e.target.value:v))})),
            latest?.unavailable.includes(dir)&&h('span',{className:'music-offline'},'无法读取'),
            h('button',{type:'button',disabled:!!busy,'aria-label':'移除目录 '+(i+1),title:'从曲库移除',
              onClick:()=>change(folders.filter((_,j)=>i!==j))},icon('close',16))))),
        h('div',{className:'music-add-paths'},
          h('button',{type:'button',disabled:!!busy,onClick:()=>request('browse')},
            icon('plus',16),busy==='browse'?'选择中…':'添加文件夹'),
          h('button',{type:'button',disabled:!!busy,onClick:()=>addPaths([''],true)},'输入路径')),
        h('label',{className:'music-recursive'},h('input',{type:'checkbox',checked:recursive,disabled:!!busy,
          onChange:e=>setRecursive(e.target.checked)}),'包含子文件夹'),
        h('p',null,'在曲库中按文件夹浏览和播放。移除目录不会删除本地文件。'),
        error&&h('p',{role:'alert'},error),
        h('div',{className:'music-settings-actions'},
          h('button',{type:'button',disabled:!!busy,onClick:()=>dialog.current.close()},'取消'),
          h('button',{type:'submit',disabled:!!busy||!ready},busy==='settings'?'正在扫描…':'保存并扫描')));
    const settings=window.discSettings;
    return h('dialog',{ref:dialog,className:'music-settings'+(settings?' preferences':''),
      'aria-labelledby':settings?'pref-heading':'music-settings-title',
      onKeyDown:e=>e.stopPropagation(),onCancel:e=>{if(busy)e.preventDefault()}},
      settings?h(Preferences,{tab,setTab,busy,setBackground,open:page=>openSettings?.(page),close:()=>dialog.current.close()},form):form)
  }
  function Now({song}){
    useAudio();
    if(!current||current.id===song.id||audio.ended)return null;
    const here=()=>{let i=view.songs.findIndex(t=>t.id===current.id);if(i>=0)view.select(i)};
    return h('div',{className:'music-now'},h(Play,{song:current,cls:'music-button'}),button('定位到 '+current.title,here,current.title,'music-navigate'))
  }
  const waves=new Map();
  let analysis=Promise.resolve();
  function useWave(src,duration){
    const analyze=duration>0&&duration<=600&&!!window.OfflineAudioContext;
    useEffect(()=>{
      if(!analyze||waves.has(src))return;
      const controller=new AbortController(),{signal}=controller;
      // Skip tracks scrolled past quickly and keep at most one decoder in flight.
      const timer=setTimeout(()=>{
        analysis=analysis.then(async()=>{
          if(signal.aborted||waves.has(src))return;
          const levels=await readWave(src,signal).catch(()=>defaultWave);
          if(signal.aborted)return;
          if(waves.size>=128)waves.delete(waves.keys().next().value);
          waves.set(src,levels);
          emit()
        })
      },450);
      return ()=>{clearTimeout(timer);controller.abort()}
    },[src,analyze]);
    return waves.get(src)||defaultWave
  }
  const WaveBars=React.memo(function WaveBars({levels,played}){
    return h('div',{className:'music-waveform-bars','aria-hidden':true},
      Array.from({length:128},(_,i)=>{
        const level=levels[Math.round(i*(levels.length-1)/127)];
        const height=8+90*Math.min(1,Math.max(0,(level-32)/64));
        return h('span',{key:i,className:i<played?'is-played':undefined,style:{height:height+'%'}})
      }))
  });
  function seekTo(song,seconds){
    if(song.audio!==current?.audio||audio.error)play(song);
    audio.currentTime=seconds;emit()
  }
  const Lyrics=createLyrics(React,seekTo,time);
  const sideSpace=matchMedia('(min-width: 1024px) and (min-aspect-ratio: 4/3) and (min-height: 620px)');
  function Progress({song}){
    useAudio();
    const same=song.audio===current?.audio;
    const end=same&&Number.isFinite(audio.duration)?audio.duration:song.seconds;
    const pos=same?Math.min(audio.currentTime,end||Infinity):0;
    const levels=useWave(song.audio,end);
    const played=end?Math.floor(pos/end*128):0;
    return h('div',{className:'music-progress','aria-live':'off'},
      h('div',{className:'music-waveform'},
        h(WaveBars,{levels,played}),
        h('input',{type:'range','aria-label':'播放进度','aria-valuetext':time(pos),
          min:0,max:end||1,value:pos,disabled:!end,step:0.05,onChange:e=>seekTo(song,e.target.valueAsNumber)})),
      h('div',{className:'music-times'},h('span',null,time(pos)),h('span',null,end?time(end):'–:––')))
  }
  function Detail({song,open,onBack,playingRef,invalidate,webgl}){
    useAudio();
    useEffect(()=>{
      const disc=document.querySelector('.stage-shell.detail-open > :is(.stage,.fallback-wrap)');
      const edit=e=>{e.preventDefault();openEditor(song)};
      disc?.addEventListener('contextmenu',edit);
      return ()=>disc?.removeEventListener('contextmenu',edit)
    },[song]);
    const [showLyrics,setShowLyrics]=useState(()=>sideSpace.matches);
    useEffect(()=>{
      const resize=()=>setShowLyrics(sideSpace.matches);
      sideSpace.addEventListener('change',resize);
      return ()=>sideSpace.removeEventListener('change',resize)
    },[]);
    const playing=active(song);
    useLayoutEffect(()=>{playingRef.current=playing;invalidate.current?.();return()=>{playingRef.current=false;invalidate.current?.()}},[playing,playingRef,invalidate,song]);
    const silent=audio.muted||audio.volume===0;
    return h(React.Fragment,null,
      h('div',{className:'music-detail-actions','data-open':webgl&&open?'':undefined,
        onWheel:e=>e.stopPropagation(),onTouchStart:e=>e.stopPropagation()},
        button('返回曲库',onBack,h(React.Fragment,null,icon('back',17),'返回'),'music-back'),
        h(Lyrics,{key:song.audio,song,visible:showLyrics,setVisible:setShowLyrics,
          position:current?.audio===song.audio?audio.currentTime:0,
          duration:current?.audio===song.audio&&Number.isFinite(audio.duration)?audio.duration:song.seconds})
      ),
      h('section',{className:'music-detail','aria-label':'本地播放器'},
        h('div',{className:'music-info',onContextMenu:e=>{e.preventDefault();openEditor(song)}},
          h('div',{className:'music-mono'},[song.catalogNo,song.spec,song.year].filter(Boolean).join('  /  ')),
          h('h1',{title:song.title},song.title),
          h('p',{title:song.artist},song.artist),
          song.album&&song.album!==song.title&&h('small',{title:song.album},song.album)
        ),
        h('div',{className:'music-transport'},h(Progress,{song}),h('div',{className:'music-control'},
          h(Mode,{detail:true}),button('上一首',()=>step(-1),icon('prev')),h(Play,{song}),button('下一首',()=>step(1),icon('next')))),
        h('div',{className:'music-level'},button(silent?'取消静音':'静音',()=>{if(!audio.volume)audio.volume=.7;audio.muted=!silent},icon(silent?'mute':'sound',17)),
          h('input',{type:'range',min:0,max:1,step:.01,'aria-label':'音量',value:silent?0:audio.volume,onChange:e=>{audio.muted=false;audio.volume=Number(e.target.value)},style:{'--pct':(silent?0:audio.volume*100)+'%'}}))
      ))
  }
  return {Library,Play,Mode,Sync,Detail,Now,Progress,TrackIndex,focusIndex,useView,layout,initial,step,pad,sideSpace,drag};
}

/* Paint the actual three folds of the paper sleeve. All widths use the original model's UV seams. */
export function printSpine(ctx,edges,width,height,cover,title,artist){
  const test=document.createElement('canvas');test.width=test.height=14;
  const avg=test.getContext('2d',{willReadFrequently:true});
  avg.drawImage(cover,0,0,14,14);
  const pixels=avg.getImageData(0,0,14,14).data;
  let best=0,tone=[72,86,104],sum=0;
  for(let i=0;i<pixels.length;i+=4){
    const p=[pixels[i],pixels[i+1],pixels[i+2]],light=(p[0]*.2126+p[1]*.7152+p[2]*.0722);
    sum+=light;
    const weight=(Math.max(...p)-Math.min(...p)+12)*(1-Math.abs(light-128)/180);
    if(weight>best){best=weight;tone=p}
  }
  const bright=sum/196>116;
  const paper='rgb('+tone.map(c=>Math.round(bright?195+c*.20:13+c*.18)).join(',')+')';
  const ink=bright?'#17181a':'#fffaf1';
  const accent='rgb('+tone.map(c=>Math.round(bright?c*.66:c*.60+95)).join(',')+')';
  ctx.save();ctx.fillStyle=paper;ctx.fillRect(0,0,width,height);
  for(let j=0;j<3;j++){
    const from=edges[j]*width,to=edges[j+1]*width,depth=to-from;
    ctx.save();ctx.transform(0,1,1,0,from,0);ctx.beginPath();ctx.rect(0,0,height,depth);ctx.clip();
    const axis=depth*.50,pad=98,start=pad+22,line=height-start-pad;
    const font=(weight,pixels)=>weight+' '+pixels+'px "Switzer","Microsoft YaHei","Yu Gothic UI","Segoe UI",sans-serif';
    ctx.textAlign='left';ctx.textBaseline='middle';
    const ts=Math.round(depth*.51),as=Math.round(depth*.414);
    ctx.font=font(700,ts);const t=ctx.measureText(title).width;
    ctx.font=font(500,as);const a=ctx.measureText(artist).width;
    const gap=162,two=t+a+gap>line*1.14;
    ctx.fillStyle=accent;ctx.fillRect(0,0,32,depth);ctx.fillRect(height-34,0,34,depth);
    if(two){
      ctx.fillStyle=ink;ctx.font=font(700,Math.round(depth*.405));ctx.fillText(title,start,depth*.309,line);
      ctx.font=font(500,Math.round(depth*.315));ctx.globalAlpha=.91;ctx.fillText(artist,start,depth*.73,line);
    }else{
      const fit=Math.min(1,(line-gap)/Math.max(1,t+a));
      ctx.fillStyle=ink;ctx.font=font(700,ts);ctx.fillText(title,start,axis,t*fit+1);
      ctx.fillStyle=accent;ctx.fillRect(start+t*fit+53,axis-6,56,12);
      ctx.fillStyle=ink;ctx.globalAlpha=.9;ctx.font=font(500,as);ctx.fillText(artist,start+t*fit+gap,axis,a*fit+1)
    }
    ctx.restore()
  }
  ctx.restore();return !bright
}
