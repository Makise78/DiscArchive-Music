// The native bridge is only present in the desktop build. Keep folder editing in the local player.
export function createPreferences(React,icon,toast){
  const {createElement:h,useState,useRef,useLayoutEffect}=React;
  const pages=[['general','常规','options'],['folders','曲库目录','folder'],['updates','版本与更新','sync']];
  const api=window.discSettings;
  const versionType={Portable:'免安装版',Setup:'安装版',Dev:'开发版'};
  const button=(label,handler,props={})=>h('button',{type:'button',onClick:handler,...props},label);
  const copy=(title,note)=>h('div',null,h('strong',null,title),h('p',null,note));
  function General({state,send}){
    return h('div',{className:'pref-general'},
      h('h3',null,'关闭主窗口时'),
      h('div',{className:'pref-choices'},[
        [false,'退出播放器','停止播放并退出程序。'],
        [true,'收起到系统托盘','在后台继续播放，单击托盘图标可恢复窗口。']
      ].map(([value,title,note])=>h('label',{key:title},
        h('input',{type:'radio',name:'window-close',checked:state.closeToTray===value,
          onChange:()=>send('closeToTray',value)}),copy(title,note)))),
      h('div',{className:'pref-hint'},icon('disc',18),
        h('p',null,'右键点击托盘图标，可以切歌、暂停播放或退出播放器。')),
      h('div',{className:'pref-toggle'},
        copy('自动检查更新','启动时检查，之后每 12 小时检查一次。仅在确认后下载。'),
        button(null,()=>send('autoCheck',!state.autoCheck),{role:'switch','aria-label':'自动检查更新','aria-checked':state.autoCheck})))
  }
  function Updates({state,send}){
    const {phase,percent,release,checkedAt,message,onExit,kind}=state;
    const stamp=checkedAt?new Date(checkedAt).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}):'';
    const status={
      checking:'正在检查更新…',idle:state.autoCheck?'自动检查已开启':'自动检查已关闭',
      current:'已是最新版本',ready:'下载完成，文件校验通过',downloading:'正在下载 '+percent+'%',
      available:release?'发现新版本 v'+release.version:'',error:'检查未完成'
    };
    return h('div',{className:'pref-updates'},
      h('div',{className:'pref-product'},icon('disc',44),
        copy('DiscArchive Music','v'+state.version+'  ·  '+versionType[kind]+'  ·  Windows x64')),
      h('div',{'aria-live':'polite',className:'pref-state'},
        h('strong',null,status[phase]),
        release?h('small',null,phase==='available'?'':'v'+release.version+'  ·  ',(release.size/1048576).toFixed(1)+' MB'):
          stamp&&h('small',null,'上次检查 '+stamp)),
      message&&h('p',{role:'alert'},message),
      !release&&!message&&h('p',null,'从 GitHub 获取正式版本。下载完成后，可以立即重启更新，也可以在退出时安装。'),
      release&&h('p',{className:'pref-notes'},release.notes),
      phase==='downloading'&&h('progress',{'aria-label':'下载进度',max:100,value:percent}),
      phase==='ready'&&h('p',null,onExit?'下次退出时自动安装。收起到托盘会继续播放。':'现在更新将停止播放并重新启动。直接退出会丢弃本次下载。'),
      h('div',{className:'pref-actions'},
        button('GitHub 发布页',()=>send('release'),{className:'pref-link'}),
        phase==='ready'?h(React.Fragment,null,
          button(onExit?'取消退出时更新':'退出时更新',()=>send('later',!onExit)),
          button('立即更新并重启',()=>send('install'),{className:'pref-primary'})):
        phase==='downloading'?button('取消下载',()=>send('cancel')):
        h(React.Fragment,null,
          button(phase==='checking'?'检查中…':'检查更新',()=>send('check'),{disabled:phase==='checking',className:release?'':'pref-primary'}),
          release&&kind!=='Dev'&&button('下载更新',()=>send('download'),{className:'pref-primary'}))))
  }
  return function Preferences({tab,setTab,busy,open,close,children}){
    const [state,setState]=useState(null),[error,setError]=useState('');
    const latestOpen=useRef(open);
    latestOpen.current=open;
    async function send(action,value){
      setError('');
      try{const snapshot=await api.request(action,value);if(action==='get')setState(snapshot)}
      catch{setError('操作未完成，请检查网络或本地写入权限后重试。')}
    }
    useLayoutEffect(()=>{
      api.listen(setState,()=>latestOpen.current('general'),version=>toast('发现新版本 v'+version+'，请在设置中查看。',5500));
      send('get');
      return ()=>api.listen(null,null,null)
    },[]);
    return h('div',{className:'pref-layout'},
      h('aside',null,h('h2',{id:'pref-heading'},'设置'),
        h('nav',{'aria-label':'设置分类'},pages.map(([id,label,symbol])=>
          button(h(React.Fragment,null,icon(symbol,18),label,
            id==='updates'&&state?.release&&h('span',{className:'pref-dot','aria-label':'有新版本'})),
            ()=>setTab(id),{key:id,'aria-pressed':tab===id,disabled:!!busy}))),
        h('div',{className:'pref-mark'},'DISC™',state&&h('span',null,'v'+state.version))),
      h('section',{key:tab,className:'pref-panel'},
        button(icon('close',18),close,{'aria-label':'关闭设置',className:'pref-close',disabled:!!busy}),
        tab==='folders'?children:h(React.Fragment,null,
          h('h2',null,tab==='general'?'常规':'版本与更新'),
          state?h(tab==='general'?General:Updates,{state,send}):!error&&h('p',null,'读取设置中…'),
          error&&h('p',{role:'alert'},error))))
  }
}
