'use strict';
// This isolated preload owns the window buttons. The player has no Node or IPC access.
const {contextBridge,ipcRenderer}=require('electron');
const command=action=>ipcRenderer.send('disc:window',action);
// Only expose the three playback states and transport commands to the local player.
let transport;
contextBridge.exposeInMainWorld('discTransport',{
  listen(callback){if(typeof callback==='function')transport=callback},
  update(state){if(['empty','paused','playing'].includes(state))command('media:'+state)}
});
ipcRenderer.on('disc:transport',(_,action)=>transport?.(action));
let preferences,showSettings,announce;
contextBridge.exposeInMainWorld('discSettings',{
  listen(onChange,onOpen,onFound){
    preferences=onChange;showSettings=onOpen;announce=onFound
  },
  request:(action,value)=>ipcRenderer.invoke('disc:settings',action,value)
});
ipcRenderer.on('disc:update-found',(_,version)=>announce?.(version));
ipcRenderer.on('disc:preferences',(_,state)=>preferences?.(state));
// Register before the player's Escape shortcut so leaving fullscreen keeps the current disc open.
window.addEventListener('keydown',event=>{
  if(!event.isTrusted||event.isComposing)return;
  const exit=event.key==='Escape'&&document.documentElement.classList.contains('disc-fullscreen')&&
    !document.querySelector('dialog[open],.lyric-menu,.play-mode-options,.stage-drawer[role=dialog]');
  if(event.key!=='F11'&&!exit)return;
  event.preventDefault();event.stopImmediatePropagation();
  if(!event.repeat)command('fullscreen')
},true);
const shapes={
  fullscreen:'M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4',
  settings:'M10 2h4l.6 2.5 2 .95 2.4-.8 2 3.45-1.85 1.8v2.2L21 14l-2 3.45-2.4-.8-2 .95L14 20h-4l-.6-2.4-2-.95-2.4.8L3 14l1.85-1.9V9.9L3 8.1l2-3.45 2.4.8 2-.95L10 2ZM15.2 11a3.2 3.2 0 1 0-6.4 0 3.2 3.2 0 1 0 6.4 0Z',
  exit:'M4 8h4V4m8 0v4h4M4 16h4v4m8 0v-4h4',
  minimize:'M4 12h16',
  maximize:'M6 4.5h12a1.5 1.5 0 0 1 1.5 1.5v12a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V6A1.5 1.5 0 0 1 6 4.5Z',
  restore:'M8 7V4h12v12h-3M4 8h12v12H4Z',
  close:'M5 5l14 14M19 5 5 19'
};
const labels={fullscreen:'全屏 (F11)',exit:'退出全屏 (F11)',settings:'设置',minimize:'最小化',maximize:'最大化',restore:'还原窗口',close:'关闭'};
function update(button,key){
  button.title=labels[key];
  button.setAttribute('aria-label',labels[key]);
  button.querySelector('path').setAttribute('d',shapes[key])
}
window.addEventListener('DOMContentLoaded',()=>{
  document.documentElement.classList.add('disc-desktop');
  const style=document.createElement('link');
  style.rel='stylesheet';style.href='/assets/desktop.css';
  document.head.append(style);
  const controls=document.createElement('div');
  controls.id='disc-controls';
  controls.setAttribute('role','group');
  controls.setAttribute('aria-label','窗口控制');
  const buttons={};
  for(const key of ['fullscreen','settings','minimize','maximize','close']){
    const btn=document.createElement('button');
    btn.type='button';btn.dataset.action=key;
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
    svg.append(document.createElementNS(svg.namespaceURI,'path'));
    btn.append(svg);
    update(btn,key);
    if(key==='settings'){
      btn.setAttribute('aria-haspopup','dialog');
      btn.addEventListener('click',()=>showSettings?.())
    }else btn.addEventListener('click',()=>command(key));
    buttons[key]=btn;controls.append(btn)
  }
  ipcRenderer.on('disc:preferences',(_,state)=>{
    buttons.settings.toggleAttribute('data-update',!!state.release);
    buttons.settings.title=state.release?'设置 · 发现新版本 v'+state.release.version:'设置';
    buttons.close.title=state.closeToTray?'关闭到系统托盘':'关闭'
  });
  const drag=document.createElement('div');drag.id='disc-drag';drag.setAttribute('aria-hidden','true');
  document.body.append(drag,controls);
  // Chromium treats draggable pixels as a native caption. Keep the actual rectangles
  // of the navigation, the current track and window buttons out of that region.
  let left,right;
  function positionDrag(){
    const start=left?.getBoundingClientRect().right??0;
    const end=Math.min(right?.getBoundingClientRect().left??innerWidth,controls.getBoundingClientRect().left);
    drag.style.left=Math.ceil(start+7)+'px';
    drag.style.right=Math.ceil(innerWidth-end+7)+'px'
  }
  const sizes=new ResizeObserver(positionDrag);
  function watchToolbar(){
    if(left?.isConnected&&right?.isConnected)return;
    const bar=document.querySelector('.stage-topbar');
    left=bar?.querySelector('.stage-topbar-left');
    right=bar?.querySelector('.stage-topbar-right');
    sizes.disconnect();
    for(const el of [document.documentElement,controls,left,right])if(el)sizes.observe(el);
    positionDrag()
  }
  watchToolbar();
  new MutationObserver(watchToolbar).observe(document.getElementById('root'),{subtree:true,childList:true});
  ipcRenderer.on('disc:state',(_,state)=>{
    document.documentElement.classList.toggle('disc-fullscreen',state.fullscreen);
    update(buttons.fullscreen,state.fullscreen?'exit':'fullscreen');
    update(buttons.maximize,state.maximized?'restore':'maximize')
  });
  command('ready')
},{once:true})
