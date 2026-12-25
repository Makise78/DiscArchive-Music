import {decode} from './lyrics.js';
import {createCropEditor} from './crop.js';
import {chooserRows,folderTree,groupFolders,folderSongIds} from './folder-groups.js';
import {createBatchEditor} from './tags-batch.js';

const tabs=['基本信息','更多标签','内嵌歌词'];
const groups=[
  [['title','标题'],['artist','艺术家'],['album','专辑'],['albumartist','专辑艺术家'],['date','年份 / 日期'],['genre','流派'],
   ['track','音轨号',1],['tracktotal','音轨总数',1],['disc','碟号',1],['disctotal','碟总数',1],['comment','注释',4]],
  [['subtitle','副标题'],['composer','作曲'],['lyricist','作词'],['conductor','指挥'],['remixer','混音'],['label','唱片公司'],
   ['catalognumber','目录号'],['isrc','ISRC'],['language','语言'],['bpm','BPM'],['grouping','分组'],['media','介质'],
   ['mood','情绪'],['originaldate','原始发行日期'],['copyright','版权'],['encoder','编码工具'],
   ['sortname_artist','艺术家排序名'],['sortname_album','专辑排序名']],
  [['lyrics','歌词',4]]
];
const numberKeys=['track','tracktotal','disc','disctotal','bpm'];
const fileData=file=>new Promise((resolve,reject)=>{
  const reader=new FileReader();
  reader.onload=()=>resolve(reader.result);
  reader.onerror=()=>reject(Error('无法读取图片。'));
  reader.readAsDataURL(file)
});
async function picture(file){
  if(file.size>10*1024*1024)throw Error('封面大小不能超过 10 MB。');
  const img=await createImageBitmap(file).catch(()=>{throw Error('无法解码图片，请选择 JPG 或 PNG。')});
  const {width,height}=img;
  let url;
  try{
    if(width>12000||height>12000||width*height>40000000)throw Error('图片尺寸过大，请缩小后再试。');
    if(['image/png','image/jpeg'].includes(file.type))url=await fileData(file);
    else{
      const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
      canvas.getContext('2d').drawImage(img,0,0);url=canvas.toDataURL('image/png')
    }
  }finally{img.close()}
  if(url.length>10*1024*1024*4/3+32)throw Error('转换后的封面超过 10 MB。');
  return {action:'replace',width,height,url}
}
const imagePatch=cover=>cover?.url?{action:'replace',width:cover.width,height:cover.height,data:cover.url.split(',')[1]}:cover;
async function request(song,options){
  const url=song?song.audio.replace('/listen/','/api/tags/'):'/api/tags/batch';
  const response=await fetch(url,{cache:'no-store',...options});
  if([404,405].includes(response.status))throw Error('请重新启动 Offline.cmd 后再编辑标签。');
  const data=await response.json();
  if(!response.ok)throw Error(data.error||'无法处理标签。');
  return data
}
const problem=e=>e instanceof TypeError?'无法连接本地播放器，请检查启动窗口。':e.message;

export function createTagEditor(React,icon,commit,useMatches){
  const {createElement:h,useState,useRef,useLayoutEffect,useEffect}=React;
  const CropEditor=createCropEditor(React);

  function SongChooser({songs,current,choose,selection,onSelection}){
    const [query,setQuery]=useState(''),[limit,setLimit]=useState(60);
    const [expanded,setExpanded]=useState(()=>new Set()),[collapsed,setCollapsed]=useState(()=>new Set());
    const input=useRef(null),rows=useRef(null),matches=useMatches(songs,query);
    const searching=!!query.trim(),toggled=searching?collapsed:expanded;
    const roots=React.useMemo(()=>folderTree(groupFolders(matches.map(row=>row.song))),[matches]);
    const items=React.useMemo(()=>chooserRows(roots,toggled,searching),[roots,toggled,searching]);
    useLayoutEffect(()=>{input.current.focus()},[]);
    function search(text){
      setQuery(text);setCollapsed(new Set());setLimit(60);rows.current.scrollTop=0
    }
    function toggle(path){
      const next=new Set(toggled);
      if(!next.delete(path))next.add(path);
      (searching?setCollapsed:setExpanded)(next)
    }
    function mark(ids,checked){
      const next=new Set(selection);
      for(const id of ids)checked?next.add(id):next.delete(id);
      onSelection(next)
    }
    function pick(song){
      if(selection)mark([song.id],!selection.has(song.id));
      else choose(song)
    }
    function navigate(e){
      if(e.nativeEvent.isComposing||e.keyCode===229)return;
      const start=e.target===input.current,row=e.target.closest('[data-index]');
      if(!start&&!row)return;
      const focus=i=>rows.current.querySelector('[data-index="'+i+'"]')?.focus();
      const item=row&&items[Number(row.dataset.index)];
      if(e.key==='Enter'&&start){
        e.preventDefault();
        const first=searching&&items.find(item=>item.song);
        if(first)pick(first.song);else focus(0)
      }else if(e.key==='ArrowDown'||e.key==='ArrowUp'){
        e.preventDefault();
        const index=start?-1:Number(row.dataset.index);
        if(e.key==='ArrowDown')focus(index+1);
        else if(index>0)focus(index-1);else input.current.focus()
      }else if(item&&e.key==='ArrowLeft'){
        e.preventDefault();
        if(item.open)toggle(item.node.path);
        else if(item.parent>=0)focus(item.parent);else input.current.focus()
      }else if(item?.node&&e.key==='ArrowRight'){
        e.preventDefault();
        if(item.open)focus(Number(row.dataset.index)+1);else toggle(item.node.path)
      }else if(e.key==='Escape'&&query){
        e.preventDefault();search('');input.current.focus()
      }
    }
    function renderRow({node,song,depth,open},index){
      const props={type:'button','data-index':index,'data-nested':depth>0||undefined,style:{'--depth':Math.min(depth,8)}};
      if(node){
        const {name,path,total}=node;
        const parts=path.split(/[\\/]/),sep=path.includes('\\')?'\\':'/';
        const shortPath=path.length>48&&parts.length>4?[parts[0],'…',...parts.slice(-2)].join(sep):path;
        return h('button',{...props,key:'dir:'+path,className:'tag-folder',title:path,
          'aria-expanded':open,onClick:()=>toggle(path)},
          icon('chevron',15),icon('folder',18),h('span',null,h('strong',null,name),
            depth===0&&h('small',null,shortPath)),h('small',null,total+' 首'))
      }
      const file=song.fileName||song.title,selected=selection?selection.has(song.id):current.id===song.id;
      const details=[song.title!==file.replace(/\.[^.]+$/,'')&&song.title,song.artist,song.album].filter(Boolean).join(' · ');
      return h('button',{...props,key:song.id,className:'tag-file',onClick:()=>pick(song),
        title:[song.directory,file,details].join('\n'),'aria-current':selected?'true':undefined},
        h('img',{alt:'',loading:'lazy',src:'/index-covers/'+song.coverId+'.webp'}),
        h('span',null,h('strong',null,file),h('small',null,details)),
        h('small',null,selected&&!selection?'编辑中':song.format,h('br'),song.catalogNo))
    }
    function multiRow(item,index){
      const {node,song}=item,ids=node?folderSongIds(node):[song.id];
      const count=ids.reduce((n,id)=>n+Number(selection.has(id)),0);
      const mixed=count>0&&count<ids.length;
      return h('div',{className:'tag-multi-row',key:node?.path||song.id},
        h('input',{type:'checkbox',checked:count===ids.length,ref:el=>{if(el)el.indeterminate=mixed},
          'aria-label':'选择'+(node?'文件夹 '+node.name:'文件 '+song.fileName),title:node?.path||song.directory,
          onChange:e=>mark(ids,e.target.checked)}),renderRow(item,index))
    }
    return h('div',{className:'tag-chooser',onKeyDown:navigate},
      h('div',{className:'tag-search'},icon('search',18),
        h('input',{ref:input,type:'search',value:query,autoComplete:'off',spellCheck:false,
          placeholder:'搜索文件夹、文件名、歌名、歌手或专辑','aria-label':'搜索要编辑的歌曲',onChange:e=>search(e.target.value)}),
        h('small',{role:'status'},matches.length+' 首')),
      selection&&h('div',{className:'tag-multi-tools'},
        h('span',{role:'status'},'已选 '+selection.size+' 首'),
        h('button',{type:'button',disabled:!matches.length,onClick:()=>mark(matches.map(r=>r.song.id),true)},searching?'全选搜索结果':'全选'),
        h('button',{type:'button',disabled:!selection.size,onClick:()=>onSelection(new Set())},'清空选择')),
      h('div',{ref:rows,className:'tag-choices',role:'group','aria-label':'按文件夹选择歌曲',onScroll:e=>{
        const el=e.currentTarget;
        if(limit<items.length&&el.scrollHeight-el.scrollTop-el.clientHeight<240)setLimit(limit+60)
      }},
        !matches.length&&h('p',{className:'tag-loading'},'没有找到匹配的歌曲'),
        items.slice(0,limit).map(selection?multiRow:renderRow)))
  }

  function useDialog(dirty){
    const dialog=useRef(null);
    useLayoutEffect(()=>{
      const el=dialog.current;el.showModal();
      return ()=>el.close()
    },[]);
    useEffect(()=>{
      if(!dirty||!document.documentElement.classList.contains('disc-desktop'))return;
      function warn(e){e.preventDefault();e.returnValue=true}
      window.addEventListener('beforeunload',warn);
      return ()=>window.removeEventListener('beforeunload',warn)
    },[dirty]);
    return dialog
  }
  const batchTarget={title:'批量修改'};
  function SingleEditor({song,songs,selectSong,close,openBatch}){
    const picker=useRef(null),importer=useRef(null),body=useRef(null);
    const [data,setData]=useState(null),[fields,setFields]=useState({}),[tab,setTab]=useState(0);
    const [cover,setCover]=useState(null),[busy,setBusy]=useState(''),[error,setError]=useState('');
    const [discard,setDiscard]=useState(false),[showPath,setShowPath]=useState(false);
    const [choosing,setChoosing]=useState(false);
    const [crop,setCrop]=useState(null),[saved,setSaved]=useState('');
    const next=discard&&discard!==true?discard:null;
    useEffect(()=>{
      const controller=new AbortController();
      request(song,{signal:controller.signal}).then(info=>{
        if(controller.signal.aborted)return;
        setData(info);setFields(info.fields);setBusy('')
      }).catch(e=>{
        if(controller.signal.aborted)return;
        setError(problem(e));setBusy('');setData(null);setFields({})
      });
      return ()=>controller.abort()
    },[song.audio]);
    const patch=Object.fromEntries(Object.entries(fields).filter(([k,v])=>v!==(data?.fields[k]??'')));
    const dirty=!!cover||Object.keys(patch).length>0,locked=!!busy||!!data?.readonly;
    const dialog=useDialog(dirty||!!crop);
    function cancel(){
      if(busy)return;
      if(crop){setCrop(null);return}
      if(choosing){setChoosing(false);return}
      if(discard){setDiscard(false);return}
      if(!dirty)close();else setDiscard(true)
    }
    function switchTo(target){
      if(target===batchTarget)openBatch(data?.fields||{});else selectSong(target)
    }
    function choose(target){
      setChoosing(false);
      if(target.audio===song.audio)return;
      if(dirty)setDiscard(target);else switchTo(target)
    }
    function change(key,v){
      setFields(prev=>({...prev,[key]:v}));setError('');setSaved('');setDiscard(false)
    }
    function changeCover(next){setCover(next);setError('');setSaved('');setDiscard(false);setCrop(null)}
    async function pick(e,lyrics){
      const file=e.target.files[0];e.target.value='';
      if(!file)return;
      setBusy('正在读取文件…');setError('');
      try{
        if(lyrics)change('lyrics',await decode(file));
        else setCrop({source:await picture(file)})
      }catch(err){setError(err.message)}finally{setBusy('')}
    }
    async function save(){
      if(locked||!data||!dirty)return;
      for(const key of numberKeys){
        const n=patch[key];
        if(n&&(!/^\d{1,5}$/.test(n)||Number(n)<1||Number(n)>65535)){
          setError(groups.flat().find(([k])=>k===key)[1]+'需填写 1 至 65535 的整数。');
          setTab(key==='bpm'?1:0);return
        }
      }
      setError('');setDiscard(false);setBusy('正在校验标签并备份原文件…');
      try{
        const {library}=await commit([song],()=>request(song,{method:'POST',headers:{'Content-Type':'application/json'},
          body:JSON.stringify({fields:patch,cover:imagePatch(cover)})}));
        const target=library.tracks.find(t=>t.id===(next?.id||song.id));
        setCover(null);
        setData({...data,fields,pictures:cover?Number(!!cover.url):data.pictures});
        if(!target){
          setBusy('');setData(null);setFields({});setError('已写入文件，但无法重新读取，请重新扫描曲库。');return
        }
        setSaved(library.indexError?'标签已保存，未能更新曲库索引':'已保存 · 原文件已备份');
        // Keep the dialog and active tab. Reload the saved fields from the new file version.
        setBusy('正在更新标签…');
        selectSong(target);
        if(next===batchTarget)openBatch(fields)
      }catch(err){setError(problem(err));setBusy('')}
    }
    function keydown(e){
      e.stopPropagation();
      if(!e.nativeEvent.isComposing&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){
        e.preventDefault();if(!discard&&!choosing&&!crop)save()
      }
    }
    function button(label,onClick,props={}){
      return h('button',{type:'button',onClick,disabled:!!busy,...props},label)
    }
    function field([name,label,span=2]){
      const multi=name==='lyrics'||name==='comment';
      return h('label',{key:name,className:'tag-field tag-span-'+span},
        h('span',null,label),
        h(multi?'textarea':'input',{name,value:fields[name]??'',title:multi?undefined:fields[name],disabled:locked,autoComplete:'off',spellCheck:false,
          inputMode:numberKeys.includes(name)?'numeric':undefined,maxLength:name==='lyrics'?240000:4096,
          rows:multi?name==='lyrics'?12:2:undefined,placeholder:name==='lyrics'?'粘贴歌词或导入 LRC / TXT 文件':undefined,
          onChange:e=>change(name,e.target.value)}))
    }
    const image=cover?cover.url:(data?.pictures?'/index-covers/'+song.coverId+'.webp':null);
    const coverText=cover?(image?'待写入 · '+cover.width+' × '+cover.height:'保存后移除内嵌封面'):
      data?.pictures?'内嵌封面'+(data.pictures>1?' · '+data.pictures+' 张':''):'无内嵌封面';
    const note=error||busy||data?.readonly||saved;
    if(crop)return h('dialog',{className:'tag-editor crop-editor',ref:dialog,'aria-labelledby':'crop-heading',
      onKeyDown:keydown,onCancel:e=>{e.preventDefault();cancel()}},
      h(CropEditor,{...crop,apply:changeCover,cancel}));
    return h('dialog',{className:'tag-editor',ref:dialog,'aria-labelledby':'tag-heading',
      onKeyDown:keydown,onCancel:e=>{e.preventDefault();cancel()}},
      h('header',null,
        h('div',null,h('h2',{id:'tag-heading'},choosing?'选择要编辑的歌曲':'编辑音乐标签'),
          h('p',{title:song.directory},choosing?'只切换编辑对象，不影响播放':data?data.format+'  ·  '+data.name:song.title)),
        button('批量修改',()=>choose(batchTarget),{className:'tag-select'}),
        choosing?button('返回编辑',cancel):h(React.Fragment,null,
          button(h(React.Fragment,null,icon('search',15),'选择歌曲'),()=>{setDiscard(false);setChoosing(true)},{className:'tag-select'}),
          button(icon('close',18),cancel,{'aria-label':'关闭标签编辑器',className:'tag-close'}))),
      choosing?h(SongChooser,{songs,current:song,choose}):h(React.Fragment,null,
      data&&h('nav',{'aria-label':'标签分类'},tabs.map((item,index)=>button(item,()=>{
        setTab(index);body.current.scrollTop=0
      },{key:item,'aria-pressed':tab===index}))),
      h('div',{className:'tag-content',ref:body},
        !data?h('div',{className:'tag-loading',role:'status'},error?'未能打开标签':'正在读取音乐标签…'):
        h('div',{className:'tag-page tag-page-'+tab},
          tab===0&&h('section',{className:'tag-art'},
            h('div',{className:'tag-preview'},image?h('img',{src:image,alt:'内嵌封面'}):icon('disc',60)),
            h('div',{className:'tag-art-tools'},
              h('p',null,coverText),
              h('input',{ref:picker,type:'file',accept:'image/jpeg,image/png,image/webp,image/gif,image/bmp',hidden:true,
                'aria-label':'选择封面图片',onChange:e=>pick(e,false)}),
              button(data.pictures||image?'更换封面':'添加封面',()=>picker.current.click(),{disabled:locked}),
              image&&button('裁剪封面',()=>setCrop({source:cover?.source||cover||{url:image},selection:cover?.selection}),{disabled:locked}),
              cover?button('撤销封面修改',()=>changeCover(null),{className:'tag-quiet'}):
                !!image&&button(data.pictures>1?'移除全部封面':'移除封面',()=>changeCover({action:'clear'}),{className:'tag-quiet',disabled:locked}))),
          h('div',{className:'tag-grid'},groups[tab].map(field)),
          tab===2&&h('div',{className:'tag-lyric-tools'},
            h('p',null,'写入歌曲文件。播放时，同名 .lrc 文件优先。'),
            h('input',{hidden:true,ref:importer,type:'file',accept:'.lrc,.txt','aria-label':'选择内嵌歌词文件',onChange:e=>pick(e,true)}),
            button('导入歌词',()=>importer.current.click(),{disabled:locked})))),
      h('footer',null,discard?
        h(React.Fragment,null,h('span',{className:'tag-prompt',role:'status'},next===batchTarget?'单曲还有未保存的修改。进入批量修改？':next?'有未保存的修改。切换到《'+next.title+'》？':'放弃尚未保存的修改？'),
          button('继续编辑',()=>setDiscard(false)),
          next?button('放弃并切换',()=>switchTo(next)):button('放弃修改',close,{className:'tag-save'}),
          next&&button('保存并切换',save,{className:'tag-save'})):
        h(React.Fragment,null,
          h('div',{className:'tag-note',role:error?'alert':'status'},note||(data&&button(
            showPath?data.backupDir:'写入原文件前自动备份 · 保留最近 10 份',()=>setShowPath(x=>!x),
            {title:'备份目录 · '+data.backupDir,className:'tag-quiet'}))),
          button(dirty?'取消':'关闭',cancel),button('保存修改',save,{className:'tag-save',disabled:!dirty||locked,title:'保存修改 (Ctrl+S)'})))))
  }
  const BatchEditor=createBatchEditor(React,{icon,SongChooser,CropEditor,useDialog,commit,request,problem,picture,imagePatch});
  return function TagEditor(props){
    const [template,setTemplate]=useState(null);
    return template?h(BatchEditor,{...props,template,back:()=>setTemplate(null)}):h(SingleEditor,{...props,openBatch:setTemplate})
  }
}
