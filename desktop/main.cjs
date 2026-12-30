'use strict';
const {app,BrowserWindow,dialog,ipcMain,screen,Menu,Tray,nativeTheme,nativeImage,net,shell}=require('electron');
const path=require('node:path');
const fs=require('node:fs');
const {createPlayer}=require('../player.cjs');
const {createUpdater,releases}=require('./updates.cjs');
const {launchInstaller,cleanInstallers}=require('./installer.cjs');

const name='DiscArchive Music';
app.setName(name);
app.setAppUserModelId('local.discarchive.music');
const stateFile=path.join(app.getPath('userData'),'window.json');
let win,player,origin,tray;
let updater,quitting=false,installNow=false;
let transportState='empty',retryToolbar;
const icons=new Map();

function mediaControls(){
  const playing=transportState==='playing';
  return [['previous','上一曲'],[playing?'pause':'play',playing?'暂停':'播放'],['next','下一曲']].map(([id,label],i)=>({
    id,label,enabled:transportState!=='empty',
    click:()=>{
      if(transportState!=='empty'&&win&&!win.isDestroyed())
        win.webContents.send('disc:transport',i===1?'toggle':id)
    }
  }))
}
function updateThumbnail(attempt=0){
  clearTimeout(retryToolbar);
  if(process.platform!=='win32'||!win||win.isDestroyed()||tray)return;
  const theme=nativeTheme.shouldUseDarkColorsForSystemIntegratedUI?'dark':'light';
  const buttons=mediaControls().map(({id,label,click,enabled})=>{
    const file=theme+'-'+id+'.png';
    if(!icons.has(file))icons.set(file,nativeImage.createFromPath(path.join(__dirname,'controls',file)));
    return {icon:icons.get(file),tooltip:label,click,flags:enabled?[]:['disabled']}
  });
  // The taskbar may not yet have created the button for a newly shown window.
  if(!win.setThumbarButtons(buttons)&&attempt<5)
    retryToolbar=setTimeout(()=>updateThumbnail(attempt+1),200*(attempt+1))
}
function updateTrayMenu(){
  if(!tray||tray.isDestroyed())return;
  tray.setContextMenu(Menu.buildFromTemplate([
    {label:'显示播放器',click:activate},
    {type:'separator'},
    ...mediaControls().map(({label,enabled,click})=>({label,enabled,click})),
    {type:'separator'},
    {label:'退出播放器',click:()=>quitPlayer()}
  ]))
}
function setTransportState(state){
  if(transportState===state)return;
  transportState=state;
  if(tray)updateTrayMenu();else updateThumbnail()
}

function removeTray(){
  if(tray&&!tray.isDestroyed())tray.destroy();
  tray=null
}

function hideToTray(){
  if(tray||!win?.isVisible())return;
  try{
    tray=new Tray(path.join(__dirname,'disc.ico'));
    tray.setToolTip(name+' · 单击恢复窗口');
    tray.on('click',activate);
    updateTrayMenu();
    win.hide()
  }catch{
    removeTray();
    dialog.showMessageBox(win,{type:'warning',title:name,message:'系统托盘暂时不可用，请使用最小化。'})
  }
}

function activate(){
  if(!win||win.isDestroyed())return;
  if(win.isMinimized())win.restore();
  win.show();win.focus()
}

function quitPlayer(install=false){
  if(!win||win.isDestroyed())return;
  quitting=true;installNow=install;
  win.close()
}
function trusted(event){
  return !!win&&!win.isDestroyed()&&event.sender===win.webContents&&
    event.senderFrame===win.webContents.mainFrame&&!!origin&&new URL(event.senderFrame.url).origin===origin
}
async function settingsCommand(event,action,value){
  if(!trusted(event))throw Error('Invalid window');
  switch(action){
    case 'get':event.sender.send('disc:preferences',updater.state);break;
    case 'autoCheck':case 'closeToTray':case 'backgroundEnabled':case 'background':
      updater.set(action,value);break;
    case 'check':void updater.check();break;
    case 'download':void updater.download();break;
    case 'cancel':updater.cancel();break;
    case 'later':updater.later(value);break;
    case 'install':
      if(updater.state.phase==='ready')quitPlayer(true);
      break;
    case 'release':await shell.openExternal(releases+'/latest');break;
    default:throw Error('Invalid settings action')
  }
  return updater.state
}

function initialBounds(){
  let saved;
  try{saved=JSON.parse(fs.readFileSync(stateFile,'utf8'))}catch{}
  if(saved&&['x','y','width','height'].every(key=>Number.isSafeInteger(saved[key]))&&saved.width>0&&saved.height>0){
    const {x,y,width,height,maximized}=saved;
    const area=screen.getDisplayMatching({x,y,width,height}).workArea;
    if(x>=area.x&&x+width<=area.x+area.width&&y>=area.y&&y+height<=area.y+area.height)
      return {bounds:{x,y,width,height},maximized:maximized===true}
  }
  const area=screen.getPrimaryDisplay().workArea;
  const width=Math.min(1460,Math.round(area.width*.88));
  const height=Math.min(930,Math.round(area.height*.88),Math.round(width*.72));
  return {bounds:{width,height},maximized:false}
}
function rememberBounds(){
  try{
    fs.mkdirSync(path.dirname(stateFile),{recursive:true});
    fs.writeFileSync(stateFile,JSON.stringify({...win.getNormalBounds(),maximized:win.isMaximized()}))
  }catch{/* A read-only profile should not prevent closing the app. */}
}

// DWM clips the real window, including the WebGL canvas, and keeps native resizing and shadows.
function roundWindow(window){
  if(process.platform!=='win32')return;
  try{
    const dwm=require('koffi').load(path.join(process.env.SystemRoot,'System32','dwmapi.dll'));
    const set=dwm.func('int32_t __stdcall DwmSetWindowAttribute(uintptr_t, uint32_t, const void *, uint32_t)');
    const handle=window.getNativeWindowHandle().readBigUInt64LE();
    const attr=(key,value)=>set(handle,key,new Uint32Array([value]),4);
    // DWMWA_WINDOW_CORNER_PREFERENCE = DWMWCP_ROUND, no contrasting frame border.
    if(attr(33,2)===0){attr(34,0xfffffffe);return}
  }catch(err){console.warn('DWM:',err.message)}
  // Earlier versions of Windows do not support DWM's corner preference.
  const clip=()=>{
    if(window.isDestroyed()||window.isMinimized())return;
    if(window.isMaximized()||window.isFullScreen()){window.setShape([]);return}
    const [width,height]=window.getSize(),radius=10;
    const rows=[{x:0,y:radius,width,height:height-2*radius}];
    for(let y=0;y<radius;y++){
      const x=Math.round(radius-Math.sqrt(radius**2-(radius-y-.5)**2));
      for(const top of [y,height-y-1])rows.push({x,y:top,width:width-2*x,height:1})
    }
    window.setShape(rows)
  };
  clip();
  for(const event of ['resize','maximize','unmaximize','enter-full-screen','leave-full-screen'])window.on(event,clip)
}

async function chooseFolder(current){
  const result=await dialog.showOpenDialog(win,{title:'选择曲库目录',defaultPath:current||undefined,
    buttonLabel:'添加到曲库',properties:['openDirectory','multiSelections','dontAddToRecent']});
  return result.canceled?[]:result.filePaths
}

function toggleFullscreen(){
  win.setFullScreen(!win.isFullScreen())
}
function publishState(){
  if(!win||win.isDestroyed()||win.webContents.isDestroyed())return;
  win.webContents.send('disc:state',{maximized:win.isMaximized(),fullscreen:win.isFullScreen()})
}
function handleCommand(event,action){
  if(!trusted(event))return;
  switch(action){
    case 'ready': publishState();break;
    case 'media:empty':case 'media:paused':case 'media:playing':
      setTransportState(action.slice(6));break;
    case 'minimize':win.minimize();break;
    case 'maximize':
      if(win.isFullScreen())win.setFullScreen(false);
      else if(win.isMaximized())win.unmaximize();
      else win.maximize();
      break;
    case 'fullscreen':toggleFullscreen();break;
    case 'close':win.close();break
  }
}
async function start(){
  Menu.setApplicationMenu(null);
  const {bounds,maximized}=initialBounds();
  const area=screen.getPrimaryDisplay().workArea;
  win=new BrowserWindow({
    ...bounds,minWidth:Math.min(850,area.width),minHeight:Math.min(560,area.height),
    title:name,icon:path.join(__dirname,'disc.ico'),
    show:false,frame:false,thickFrame:true,resizable:true,hasShadow:true,
    autoHideMenuBar:true,backgroundColor:'#000000',
    webPreferences:{preload:path.join(__dirname,'preload.cjs'),contextIsolation:true,
      sandbox:true,nodeIntegration:false,webviewTag:false,spellcheck:false}
  });
  roundWindow(win);
  const contents=win.webContents;
  const updateFolder=path.join(app.getPath('userData'),'updater');
  cleanInstallers(updateFolder);
  updater=createUpdater({
    version:app.getVersion(),folder:updateFolder,
    portable:app.isPackaged?process.env.PORTABLE_EXECUTABLE_FILE:undefined,packaged:app.isPackaged,
    fetch:(url,options)=>net.fetch(url,options),
    publish:state=>{if(!contents.isDestroyed())contents.send('disc:preferences',state)},
    notify:version=>{
      if(!contents.isDestroyed())contents.send('disc:update-found',version);
      if(tray&&!tray.isDestroyed())tray.setToolTip(name+' · 发现新版本 v'+version)
    }
  });
  contents.setWindowOpenHandler(()=>({action:'deny'}));
  contents.on('will-navigate',e=>e.preventDefault());
  contents.on('will-redirect',e=>e.preventDefault());
  contents.on('will-prevent-unload',event=>{
    if(!win.isVisible())activate();
    const answer=dialog.showMessageBoxSync(win,{type:'question',title:name,message:'标签还有未保存的修改，确定退出吗？',
      buttons:['继续编辑','放弃修改并退出'],defaultId:0,cancelId:0,noLink:true});
    if(answer===1)event.preventDefault();
    else quitting=installNow=false
  });
  const refreshToolbar=()=>updateThumbnail();
  contents.on('did-start-navigation',({isMainFrame,isSameDocument})=>{
    if(isMainFrame&&!isSameDocument)setTransportState('empty')
  });
  win.on('show',()=>{removeTray();refreshToolbar()});
  win.on('restore',refreshToolbar);
  nativeTheme.on('updated',refreshToolbar);
  app.on('before-quit',()=>{quitting=true});
  win.on('query-session-end',()=>{quitting=true});
  win.on('close',event=>{
    if(!quitting&&updater.state.closeToTray){
      event.preventDefault();hideToTray();return
    }
    if(player?.savingTags){
      event.preventDefault();
      quitting=installNow=false;
      if(!win.isVisible())activate();
      dialog.showMessageBox(win,{type:'info',title:name,message:'正在保存歌曲标签，请稍后再关闭。'});
      return
    }
    rememberBounds()
  });
  ipcMain.on('disc:window',handleCommand);
  ipcMain.handle('disc:settings',settingsCommand);
  for(const type of ['maximize','unmaximize','enter-full-screen','leave-full-screen','restore'])win.on(type,publishState);
  win.once('ready-to-show',()=>{
    if(maximized)win.maximize();
    win.show()
  });
  win.on('closed',async()=>{
    clearTimeout(retryToolbar);
    nativeTheme.removeListener('updated',refreshToolbar);
    removeTray();
    ipcMain.removeListener('disc:window',handleCommand);
    ipcMain.removeHandler('disc:settings');
    win=null;
    player?.server.close();player?.server.closeAllConnections();
    const update=await updater.stop(installNow);
    if(update){
      try{await launchInstaller(update,installNow,updateFolder)}
      catch{dialog.showErrorBox(name,'无法启动更新程序，请从 GitHub 发布页手动更新。')}
    }
    app.quit()
  });
  player=createPlayer(undefined,{chooseFolder});
  const {address}=await player.start();
  origin=new URL(address).origin;
  await contents.loadURL(address);
  updater.start()
}

if(!app.requestSingleInstanceLock())app.quit();
else{
  // Wait for the close handler to hand off any explicitly requested update.
  app.on('window-all-closed',()=>{});
  app.on('second-instance',activate);
  app.whenReady().then(start).catch(err=>{
    dialog.showErrorBox(name,'无法启动本地音乐播放器。\n'+err.message);
    app.quit()
  })
}
