const maxBytes=512*1024;
export async function decode(file){
  if(file.size>maxBytes)throw Error('歌词文件不能超过 512 KB');
  const bytes=new Uint8Array(await file.arrayBuffer());
  const encoding=bytes[0]===255&&bytes[1]===254?'utf-16le':bytes[0]===254&&bytes[1]===255?'utf-16be':'utf-8';
  try{return new TextDecoder(encoding,{fatal:true}).decode(bytes)}
  catch{return new TextDecoder('gb18030').decode(bytes)}
}

export function parseLyrics(text){
  if(typeof text!=='string'||!text.trim()||text.length>maxBytes)return null;
  const offset=Number(text.match(/\[offset\s*:\s*([+-]?\d+)\s*\]/i)?.[1]||0);
  const plain=[],timed=new Map();
  for(const row of text.replace(/^\uFEFF/,'').replaceAll('\0','').split(/\r\n?|\n/)){
    const stamps=[];
    const words=row.replace(/\[(?:(\d{1,2}):)?(\d{1,4}):([0-5]?\d)(?:[.:](\d{1,3}))?\]/g,
      (_,h,m,s,fraction)=>{
        const ms=((Number(h||0)*60+Number(m))*60+Number(s))*1000+Number((fraction||'').padEnd(3,'0'));
        stamps.push(ms-offset);
        return ''
      }).replace(/<\d+:\d+(?:[.:]\d+)?>/g,'').replace(/^\s*\[(?:ar|ti|al|by|offset|length|re|ve|au|tool|language):[^\]]*\]/i,'').trim();
    if(!words)continue;
    if(!stamps.length)plain.push(words);
    for(const ms of stamps){
      // Keep simultaneous lines (for example a translation) in one cue.
      if(!timed.has(ms))timed.set(ms,new Set());
      timed.get(ms).add(words)
    }
    if(plain.length+timed.size>5000)return null
  }
  if(timed.size)return {synced:true,lines:[...timed].sort(([a],[b])=>a-b).map(([ms,group])=>({at:ms/1000,text:[...group].join('\n')}))};
  return plain.length?{synced:false,lines:plain.map(text=>({text}))}:null
}

export function currentLine(lines,seconds){
  let lo=0,hi=lines.length;
  while(lo<hi){
    const mid=(lo+hi)>>>1;
    if(lines[mid].at<=seconds)lo=mid+1;
    else hi=mid
  }
  return lo-1
}

async function getLocal(song,signal){
  const res=await fetch(song.audio.replace('/listen/','/lyrics/'),{signal,cache:'no-store'});
  if(res.status===204||res.status===404)return null;
  if(!res.ok)throw Error('本地歌词读取失败');
  const sheet=parseLyrics(await decode(await res.blob()));
  return sheet&&{...sheet,source:res.headers.get('X-Lyrics-Source')==='lrc'?'本地 LRC':'内嵌歌词'}
}

// Local lyrics take priority. The online switch and cache last for this page.
const onlineCache=new Map(),imports=new Map();
let onlineEnabled=true;
async function getOnline(song,seconds,signal){
  const key=song.audio+'@'+seconds;
  if(onlineCache.has(key))return onlineCache.get(key);
  const res=await fetch(song.audio.replace('/listen/','/api/lyrics/'),{
    method:'POST',signal,headers:{'X-Track-Seconds':String(seconds)}
  });
  if(res.status===204)return null;
  if(res.status===404||res.status===405)throw Error('请重新启动 Offline.cmd 以使用多源歌词');
  if(res.status===409)throw Error('歌曲已变化，请刷新曲库');
  if(!res.ok)throw Error('暂时无法连接歌词服务');
  const record=await res.json();
  const sheet=parseLyrics(record.text);
  if(!sheet&&record.instrumental)throw Error('纯音乐');
  if(!sheet)return null;
  sheet.source=record.source;
  if(onlineCache.size>=80)onlineCache.delete(onlineCache.keys().next().value);
  onlineCache.set(key,sheet);
  return sheet
}

export function createLyrics(React,seekTo,formatTime){
  const {createElement:h,useEffect,useLayoutEffect,useRef,useState}=React;

  const Lines=React.memo(function Lines({sheet,index,song}){
    const viewport=useRef(null),resume=useRef(null);
    const [manual,setManual]=useState(false);
    function browse(){
      if(!sheet.synced)return;
      setManual(true);clearTimeout(resume.current);
      resume.current=setTimeout(()=>setManual(false),5000)
    }
    useEffect(()=>()=>clearTimeout(resume.current),[]);
    useLayoutEffect(()=>{
      if(manual||!sheet.synced)return;
      const box=viewport.current,line=box.children[Math.max(0,index)];
      function center(animate){
        const target=line.offsetTop+(line.offsetHeight-box.clientHeight)/2;
        box.scrollTo({top:target,behavior:animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'})
      }
      center(Math.abs(box.scrollTop-line.offsetTop+box.clientHeight/2)<box.clientHeight);
      let width=box.clientWidth,height=box.clientHeight;
      const observer=new ResizeObserver(()=>{
        if(box.clientWidth===width&&box.clientHeight===height)return;
        width=box.clientWidth;height=box.clientHeight;center(false)
      });
      observer.observe(box);
      return ()=>observer.disconnect()
    },[sheet,index,manual]);
    return h('div',{className:'lyric-body'},
      h('div',{className:'lyric-lines'+(sheet.synced?' timed':''),ref:viewport,
        onWheel:browse,onTouchMove:browse,onKeyDown:e=>{if(['ArrowUp','ArrowDown','PageUp','PageDown'].includes(e.key))browse()}},
        sheet.lines.map((line,i)=>sheet.synced?
          h('button',{type:'button',key:i,className:'lyric-line'+(i===index?' current':''),
            'aria-current':i===index?'true':undefined,title:'跳转到 '+formatTime(Math.max(0,line.at)),
            onClick:()=>{setManual(false);seekTo(song,Math.max(0,line.at))}},line.text):
          h('p',{key:i,className:'lyric-line'},line.text))),
      manual&&h('button',{type:'button',className:'lyric-follow',onClick:()=>setManual(false)},'回到当前行'))
  });

  return function Lyrics({song,position,duration,visible,setVisible}){
    const seconds=song.seconds||Math.round(duration||0);
    const picker=useRef(null),tools=useRef(null),trigger=useRef(null);
    const [expanded,setExpanded]=useState(false);
    const [sheet,setSheet]=useState(()=>imports.get(song.audio)||null);
    const [online,setOnline]=useState(onlineEnabled),[message,setMessage]=useState('');
    const [attempt,setAttempt]=useState(0),[fileError,setFileError]=useState('');
    const imported=sheet?.source==='已导入';
    useEffect(()=>{
      if(!expanded)return;
      function outside(e){if(!tools.current?.contains(e.target))setExpanded(false)}
      function escape(e){
        if(e.key!=='Escape')return;
        e.preventDefault();e.stopPropagation();setExpanded(false);trigger.current?.focus()
      }
      document.addEventListener('pointerdown',outside,true);
      document.addEventListener('focusin',outside,true);
      document.addEventListener('keydown',escape,true);
      return ()=>{
        document.removeEventListener('pointerdown',outside,true);
        document.removeEventListener('focusin',outside,true);
        document.removeEventListener('keydown',escape,true)
      }
    },[expanded]);
    useEffect(()=>{
      if(!visible||imported)return;
      const controller=new AbortController(),{signal}=controller;
      let wait,timeout;
      setSheet(null);setMessage('正在读取歌词…');
      getLocal(song,signal).then(local=>{
        if(signal.aborted)return;
        if(local){setSheet(local);return}
        if(!online){setMessage('暂无本地歌词');return}
        setMessage('正在匹配歌词…');
        wait=setTimeout(async()=>{
          timeout=setTimeout(()=>{controller.abort();setMessage('歌词查询超时')},10000);
          try{
            const result=await getOnline(song,seconds,signal);
            if(signal.aborted)return;
            if(result)setSheet(result);
            else setMessage('没有找到匹配的歌词')
          }catch(err){
            if(signal.aborted)return;
            setMessage(err instanceof TypeError?'无法连接歌词服务':err.message)
          }finally{clearTimeout(timeout)}
        },400)
      }).catch(()=>{if(!signal.aborted)setMessage('本地歌词读取失败')});
      return ()=>{clearTimeout(wait);clearTimeout(timeout);controller.abort()}
    },[song.audio,seconds,visible,online,imported,attempt]);

    async function importFile(e){
      const file=e.target.files[0];e.target.value='';
      if(!file)return;
      try{
        const result=parseLyrics(await decode(file));
        if(!result)throw Error('未读到有效歌词');
        result.source='已导入';imports.set(song.audio,result);setSheet(result);setFileError('');
        setVisible(true);setExpanded(false)
      }catch(err){setFileError(err.message);setExpanded(true)}
    }
    function toggleOnline(){
      onlineEnabled=!online;setOnline(onlineEnabled);setFileError('')
    }
    function reload(){
      imports.delete(song.audio);setSheet(null);setFileError('');setAttempt(x=>x+1);
      setVisible(true);setExpanded(false)
    }
    const index=sheet?.synced?currentLine(sheet.lines,position):-1;
    return h(React.Fragment,null,
      h('div',{className:'lyric-tools',ref:tools},
        h('button',{className:'lyric-toggle',type:'button','aria-pressed':visible,
          title:visible?'收起歌词':'显示歌词',onClick:()=>{setExpanded(false);setVisible(!visible)}},'歌词'),
        h('button',{ref:trigger,className:'lyric-options',type:'button','aria-label':'歌词设置',title:'歌词设置',
          'aria-expanded':expanded,'aria-haspopup':'dialog',onClick:()=>setExpanded(!expanded)},
          h('svg',{width:14,height:14,viewBox:'0 0 16 16','aria-hidden':true},
            h('path',{d:'M3 6l5 5 5-5',fill:'none',stroke:'currentColor',strokeWidth:1.6,strokeLinecap:'round',strokeLinejoin:'round'}))),
        h('input',{ref:picker,type:'file',accept:'.lrc,.txt',hidden:true,onChange:importFile,'aria-label':'选择歌词文件'}),
        expanded&&h('div',{className:'lyric-menu',role:'dialog','aria-label':'歌词设置'},
          h('button',{type:'button',onClick:()=>picker.current.click(),title:'导入的歌词仅在当前页面有效'},
            imported?'更换歌词':'导入歌词',h('small',{'aria-hidden':true},'LRC / TXT')),
          (imported||!sheet)&&h('button',{type:'button',onClick:reload},imported?'还原歌词':'重新读取'),
          h('button',{type:'button',role:'switch','aria-checked':online,onClick:toggleOnline},
            '在线匹配',h('span',{className:'lyric-switch','aria-hidden':true})),
          visible&&sheet&&h('small',{className:'lyric-source'},'当前来源 · '+sheet.source),
          h('small',null,'优先使用本地歌词。在线匹配会用歌名、歌手、专辑和时长查询酷狗音乐、QQ 音乐、网易云音乐和 LRCLIB。'),
          fileError&&h('small',{role:'alert'},fileError))),
      visible&&h('aside',{className:'music-lyrics','aria-label':'歌曲歌词'},
        sheet?h(Lines,{key:sheet.source,sheet,index,song}):
          h('div',{className:'lyric-empty',role:'status'},message||'正在读取歌词…')))
  }
}
