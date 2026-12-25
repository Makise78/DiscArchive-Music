const fields=[
  ['artist','艺术家'],['album','专辑'],['albumartist','专辑艺术家'],
  ['date','年份 / 日期'],['genre','流派'],['composer','作曲']
];
function shortDirectory(track){
  const parts=track.directory.split(/[\\/]/);
  return parts.length>4?[parts[0],'…',...parts.slice(-2)].join(' / '):track.directory
}

export function createBatchEditor(React,{icon,SongChooser,CropEditor,useDialog,commit,request,problem,picture,imagePatch}){
  const {createElement:h,Fragment,useRef,useState,useEffect}=React;
  return function BatchEditor({songs,song,template,selectSong,back,close}){
    const [source,setSource]=useState(template);
    const [selected,setSelected]=useState(new Set()),[choice,setChoice]=useState(new Set());
    const [values,setValues]=useState({}),[checked,setChecked]=useState(new Set());
    const [cover,setCover]=useState(null),[crop,setCrop]=useState(null),picker=useRef(null);
    const [review,setReview]=useState(false),[discard,setDiscard]=useState(null);
    const [busy,setBusy]=useState(''),[error,setError]=useState(''),[report,setReport]=useState(null);
    const [progress,setProgress]=useState(null),[showPath,setShowPath]=useState(false);
    const targets=React.useMemo(()=>songs.filter(t=>selected.has(t.id)),[songs,selected]);
    const enabled=fields.filter(([key])=>checked.has(key));
    const dirty=!!(cover||enabled.length),dialog=useDialog(dirty||!!crop);
    const saving=busy==='saving';
    useEffect(()=>{
      if(!saving)return;
      const controller=new AbortController();
      const timer=setInterval(async()=>{
        try{
          const res=await fetch('/api/tags/progress',{cache:'no-store',signal:controller.signal});
          const state=await res.json();
          if(state?.total&&!controller.signal.aborted)setProgress(state)
        }catch{} // A missed progress update does not affect the write request.
      },500);
      return ()=>{clearInterval(timer);controller.abort()}
    },[saving]);
    function resetNote(){setDiscard(null);setError('');setReport(null);setShowPath(false)}
    function leave(action){
      if(busy)return;
      if(dirty)setDiscard(()=>action);else action()
    }
    function cancel(){
      if(busy)return;
      if(crop)setCrop(null);
      else if(discard)setDiscard(null);
      else if(review)setReview(false);
      else if(choice&&selected.size)setChoice(null);
      else leave(back)
    }
    function mark(key,on){
      resetNote();
      const next=new Set(checked);
      if(on)next.add(key);else next.delete(key);
      setChecked(next)
    }
    function fillFromSong(){
      // Only offer values actually read from the file, never library placeholders.
      const available=fields.slice(0,2).filter(([key])=>source[key]?.trim()&&!values[key]?.trim());
      if(!available.length)return null;
      const label=available.map(([,label])=>label).join('和');
      return button(h('span',null,'从《'+song.title+'》填入'+label),()=>{
        resetNote();
        setValues({...values,...Object.fromEntries(available.map(([key])=>[key,source[key]]))});
        setChecked(new Set([...checked,...available.map(([key])=>key)]))
      },{className:'batch-fill',title:available.map(([key,label])=>label+' · '+source[key]).join('\n')})
    }
    function changeCover(image){resetNote();setCover(image);setCrop(null)}
    async function pick(file){
      if(!file)return;
      setBusy('正在读取封面…');setError('');
      try{
        if(file==='current'){
          const res=await fetch('/index-covers/'+song.coverId+'.webp');
          file=await res.blob();
          if(!res.ok||file.type.includes('svg'))throw Error('读取封面失败，请重新选择图片。')
        }
        setCrop({source:await picture(file)})
      }catch(e){setError(problem(e))}finally{setBusy('')}
    }
    function preview(){
      if(!dirty||busy||!targets.length)return;
      const blank=enabled.find(([key])=>!values[key]?.trim());
      if(blank){setError('请填写「'+blank[1]+'」，或取消勾选以保留原值。');return}
      setError('');setReview(true)
    }
    async function save(){
      if(busy||!review)return;
      const tracks=targets.map(({id,slotKey})=>({id,slotKey}));
      const patch=Object.fromEntries(enabled.map(([key])=>[key,values[key].trim()]));
      setProgress({done:0,total:targets.length});setBusy('saving');resetNote();
      try{
        const {library,results,backup}=await commit(targets,()=>request(null,{method:'POST',
          headers:{'Content-Type':'application/json'},body:JSON.stringify({tracks,fields:patch,cover:imagePatch(cover)})}));
        const fresh=library.tracks.find(t=>t.id===song.id);
        if(fresh&&fresh.audio!==song.audio){
          selectSong(fresh);
          if(results.some(r=>r.id===song.id&&!r.error))setSource({...source,...patch})
        }
        const failed=results.filter(r=>r.error);
        setReport({backup,failed,count:results.length-failed.length,indexError:library.indexError});
        if(failed.length){
          // Retrying must not write to the files that already succeeded.
          setSelected(new Set(failed.map(f=>f.id)))
        }else{
          setChecked(new Set());setValues({});setCover(null)
        }
      }catch(e){setError(problem(e))}
      finally{setReview(false);setBusy('');setProgress(null)}
    }
    function keydown(e){
      e.stopPropagation();
      if(!e.nativeEvent.isComposing&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){
        e.preventDefault();
        if(!choice&&!crop&&!discard&&!review)preview()
      }
    }
    function button(label,onClick,props={}){
      return h('button',{type:'button',onClick,disabled:!!busy,...props},label)
    }
    function field([key,label]){
      const on=checked.has(key);
      return h('div',{key,className:'batch-field','data-checked':on},
        h('label',null,h('input',{type:'checkbox',checked:on,onChange:e=>mark(key,e.target.checked)}),label),
        h('input',{name:key,'aria-label':'批量填写'+label,type:'text',value:values[key]||'',maxLength:4096,autoComplete:'off',
          placeholder:on?'请填写'+label:'保留各自的值',
          onChange:e=>{setValues({...values,[key]:e.target.value});mark(key,!!e.target.value.trim())}}))
    }
    function art(){
      return h('section',{className:'tag-art'},
        h('div',{className:'tag-preview'},cover?h('img',{src:cover.url,alt:'批量封面预览'}):icon('disc',60)),
        h('div',{className:'tag-art-tools'},
          h('p',null,cover?'统一封面 · '+cover.width+' × '+cover.height:'保留各自的封面'),
          h('input',{ref:picker,type:'file',accept:'image/jpeg,image/png,image/webp,image/gif,image/bmp',hidden:true,
            'aria-label':'选择批量封面',onChange:e=>{pick(e.target.files[0]);e.target.value=''}}),
          button(cover?'更换封面':'选择封面',()=>picker.current.click()),
          cover?button('裁剪封面',()=>setCrop({source:cover.source||cover,selection:cover.selection})):
            song.hasCover&&button('用当前歌曲封面',()=>pick('current'),{title:'使用《'+song.title+'》的封面'}),
          cover&&button('撤销封面修改',()=>changeCover(null),{className:'tag-quiet'})))
    }
    function selection(){
      return h(Fragment,null,
        h('header',null,h('div',null,h('h2',{id:'tag-heading'},'批量选择歌曲'),
          h('p',null,'勾选文件夹可选中下级歌曲，搜索时只选中匹配项。')),
          button(selected.size?'返回编辑':'返回单曲',cancel)),
        h(SongChooser,{songs,selection:choice,onSelection:setChoice}),
        h('footer',null,h('div',{className:'tag-note'},'跨文件夹选择，切换搜索时保留已选歌曲'),
          button('编辑已选 '+choice.size+' 首',()=>{
            setSelected(choice);setChoice(null);resetNote()
          },{className:'tag-save',disabled:!choice.size})))
    }
    function confirmation(){
      return h(Fragment,null,
        h('header',null,h('div',null,h('h2',{id:'tag-heading'},saving?'正在批量保存':'确认修改 '+targets.length+' 首歌曲'),
          h('p',null,'只写入以下内容。每首歌都会先备份原文件。'))),
        h('div',{className:'tag-content batch-review'},
          h('div',{className:'batch-summary'},
            cover&&h('img',{src:cover.url,alt:'统一封面'}),
            h('dl',null,[...enabled,...(cover?[['cover','封面']]:[])].map(([key,label])=>
              h('div',{key},h('dt',null,label),h('dd',null,key==='cover'?'替换为左侧图片':values[key].trim()))))),
          h('ol',null,targets.map(t=>h('li',{key:t.id},
            h('strong',null,t.fileName),h('small',{title:t.directory},shortDirectory(t)))))),
        h('footer',null,saving?
          h('div',{className:'batch-progress',role:'status'},
            h('span',null,progress.done===progress.total?'正在更新曲库…':'正在备份并写入'),
            h('progress',{max:progress.total,value:progress.done}),progress.done+' / '+progress.total):
          h(Fragment,null,
            h('div',{className:'tag-note'},'批量备份需手动清理，请预留磁盘空间。'),
            button('返回修改',cancel),button('确认保存 '+targets.length+' 首',save,{className:'tag-save'}))))
    }
    function edit(){
      const failed=report?.failed.length;
      const byId=failed?new Map(targets.map(t=>[t.id,t])):null;
      const message=report&&('已保存 '+report.count+' 首'+(failed?'，失败 '+failed+' 首，仅保留失败项':' · 已备份')+
        (report.indexError?' · 未能更新曲库索引':''));
      return h(Fragment,null,
        h('header',null,h('div',null,h('h2',{id:'tag-heading'},'批量修改 · '+targets.length+' 首'),
          h('p',null,'输入后自动勾选，取消勾选可保留各自的原值。')),
          button('重新选歌',()=>{setChoice(selected);setDiscard(null)}),
          button('返回单曲',()=>leave(back)),
          button(icon('close',18),()=>leave(close),{'aria-label':'关闭标签编辑器',className:'tag-close'})),
        h('div',{className:'tag-content'},
          !!failed&&h('div',{className:'batch-errors',role:'alert'},
            report.failed.map(({id,error})=>{
              const t=byId.get(id);
              return h('p',{key:id},h('strong',{title:t?.directory},t?shortDirectory(t)+' / '+t.fileName:id),' · ',error)
            })),
          h('div',{className:'tag-page tag-page-0'},art(),h('div',{className:'batch-grid'},fields.map(field),fillFromSong()))),
        h('footer',null,discard?
          h(Fragment,null,h('span',{className:'tag-prompt'},'放弃尚未保存的批量修改？'),
            button('继续编辑',()=>setDiscard(null)),button('放弃修改',discard,{className:'tag-save'})):
          h(Fragment,null,
            h('div',{className:'tag-note',role:error?'alert':'status'},
              error||busy||(report?button(showPath?report.backup:message,()=>setShowPath(!showPath),
                {className:'tag-quiet',title:'点击查看备份路径 · '+report.backup}):'每首歌的标题、音轨号和歌词都会保留。')),
            button(failed?'重试失败项':'批量保存',preview,{className:'tag-save',disabled:!!busy||!dirty||!targets.length}))))
    }
    return h('dialog',{className:'tag-editor '+(crop?'crop-editor':'batch-editor'),ref:dialog,
      'aria-labelledby':crop?'crop-heading':'tag-heading',onKeyDown:keydown,onCancel:e=>{e.preventDefault();cancel()}},
      crop?h(CropEditor,{...crop,apply:changeCover,cancel}):choice?selection():review?confirmation():edit())
  }
}
