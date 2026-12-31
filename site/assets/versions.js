// Local notes stay readable offline. Only the native updater can offer a download.
export const versions=[
  ['1.8.0',"移除动态背景和设置窗口，恢复顶栏的目录和托盘按钮。\n点击版本号查看历史记录、检查更新，发现新版时显示红点。\n安装前检查目录权限，需要时由 Windows 请求管理员授权。"],
  ['1.7.0','新增设置窗口，支持自动和手动检查更新、后台下载、签名和文件校验，可立即重启或退出时安装。'],
  ['1.6.1','标签直接写入原文件，取消自动备份和整首音频的临时副本，减少磁盘占用。'],
  ['1.6.0','保存标签后可继续编辑。支持跨目录批量修改标签和封面，写入前核对清单，失败项可单独重试。'],
  ['1.5.0','标签编辑器按文件夹选歌。任务栏缩略图和托盘菜单支持播放、暂停和切歌。'],
  ['1.4.0','支持封面裁剪、收起到系统托盘，以及顺序播放、列表循环、单曲循环和随机播放。'],
  ['1.3.0','复用 3D 模型，减少大曲库翻阅卡顿。目录可逐层展开，启动时读取上次手动扫描的结果。'],
  ['1.2.0','可按文件夹浏览、播放并记住上次选择。单击唱片盒即可开合。'],
  ['1.1.0','支持拖动唱片架，同一个曲库可添加多个音乐文件夹。'],
  ['1.0.0','首个 Windows 桌面版。提供 Wave 和 Shelf 两种唱片视图、歌曲搜索、点阵波形、逐行歌词和标签编辑。']
];

export function createVersions(React,icon){
  const {createElement:h,useState,useRef,useLayoutEffect,createContext,useContext}=React;
  const api=window.discUpdates;
  if(!api){
    const passthrough=({children})=>children;
    return {Brand:passthrough,VersionProvider:passthrough}
  }
  const VersionContext=createContext(null);
  const kinds={Portable:'免安装版',Setup:'安装版',Dev:'开发版'};
  const button=(label,onClick,props={})=>h('button',{type:'button',onClick,...props},label);
  function Brand({children}){
    const {state,open}=useContext(VersionContext);
    const title=state?.release?'发现新版本 v'+state.release.version:'版本与更新';
    return h('span',{className:'disc-brand'},children,
      state&&button('v'+state.version,open,{className:'disc-version',title,'aria-label':'v'+state.version+' · '+title,
        'aria-haspopup':'dialog','data-update':state.release?'true':undefined}))
  }
  function History({version}){
    return h('ol',{className:'version-history',tabIndex:0,'aria-label':'版本记录'},
      versions.map(([id,notes])=>h('li',{key:id},h('strong',null,'v'+id,id===version&&h('small',null,'当前')),h('p',null,notes))))
  }
  function Updates({state,send}){
    const {version,phase,percent,release,checkedAt,message,onExit,kind,autoCheck}=state;
    const stamp=checkedAt?new Date(checkedAt).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}):'';
    const status={
      checking:'正在检查更新…',idle:'本版更新',current:'已是最新版本',
      ready:'下载完成，文件校验通过',downloading:'正在下载 '+percent+'%',
      available:release?'发现新版本 v'+release.version:'',error:'检查未完成'
    };
    const notes=release?release.notes:versions.find(([id])=>id===version)?.[1];
    return h(React.Fragment,null,
      h('section',{className:'version-content','aria-label':'更新详情',tabIndex:release?0:undefined},
        h('div',{className:'version-status','aria-live':'polite'},
          h('strong',null,status[phase]),
          release?h('small',null,phase==='available'?'':'v'+release.version+' · ',(release.size/1048576).toFixed(1)+' MB'):
            stamp&&h('small',null,'上次检查 '+stamp)),
        phase==='downloading'&&h('progress',{'aria-label':'下载进度',max:100,value:percent}),
        message&&h('p',{role:'alert'},message),
        phase==='ready'&&h('p',null,onExit?'退出时自动安装。收起到托盘会继续播放。':'立即更新将停止播放并重启。直接退出会丢弃本次下载。',
          kind==='Setup'&&' Windows 可能会请求管理员授权。'),
        notes&&h('p',{className:'version-notes'},notes)),
      h('div',{className:'version-auto'},
        h('div',null,h('strong',null,'自动检查更新'),h('p',null,'启动时及每 12 小时检查一次，确认后才下载。')),
        button(null,()=>send('autoCheck',!autoCheck),{role:'switch','aria-label':'自动检查更新','aria-checked':autoCheck})),
      h('div',{className:'version-actions'},
        button('GitHub 发布页',()=>send('release'),{className:'version-link'}),
        phase==='ready'?h(React.Fragment,null,
          button(onExit?'取消退出时更新':'退出时更新',()=>send('later',!onExit)),
          button('立即更新并重启',()=>send('install'),{className:'version-primary'})):
        phase==='downloading'?button('取消下载',()=>send('cancel')):
        h(React.Fragment,null,
          button(phase==='checking'?'检查中…':'检查更新',()=>send('check'),{disabled:phase==='checking',className:release?'':'version-primary'}),
          release&&kind!=='Dev'&&button('下载更新',()=>send('download'),{className:'version-primary',disabled:phase==='checking'}))))
  }
  function VersionProvider({children}){
    const dialog=useRef(null);
    const [state,setState]=useState(null),[error,setError]=useState(''),[history,setHistory]=useState(false);
    async function send(action,value){
      setError('');
      try{
        const snapshot=await api.request(action,value);
        if(action==='get')setState(current=>current??snapshot)
      }catch{setError('操作未完成，请检查网络或本地写入权限后重试。')}
    }
    useLayoutEffect(()=>{
      api.listen(setState);
      send('get');
      return ()=>api.listen(null)
    },[]);
    function open(){
      if(document.querySelector('dialog[open]'))return;
      dialog.current.showModal()
    }
    return h(VersionContext.Provider,{value:{state,open}},children,
      state&&h('dialog',{ref:dialog,className:'music-settings versions','aria-labelledby':'versions-title',
        onKeyDown:e=>e.stopPropagation(),onClose:()=>{setHistory(false);setError('');dialog.current?.querySelector('.version-content')?.scrollTo(0,0)}},
        h('header',null,icon('disc',42),
          h('div',null,h('h2',{id:'versions-title'},'DiscArchive Music'),
            h('p',null,'v'+state.version+'  ·  '+kinds[state.kind]+'  ·  Windows x64')),
          button(icon('close',18),()=>dialog.current.close(),{'aria-label':'关闭版本窗口',className:'version-close'})),
        h('nav',{'aria-label':'版本信息'},
          button('版本与更新',()=>setHistory(false),{'aria-pressed':!history}),
          button('历史版本',()=>setHistory(true),{'aria-pressed':history})),
        error&&h('p',{role:'alert'},error),
        history?h(History,{version:state.version}):h(Updates,{state,send})))
  }
  return {Brand,VersionProvider}
}
