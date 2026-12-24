'use strict';
const fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os');
const {execFile}=require('node:child_process');
const {promisify}=require('node:util');

const settingsFile=path.join(process.env.LOCALAPPDATA||os.homedir(),'DiscArchive-Music','library.json');

function folderPath(value){
  if(typeof value!=='string')return null;
  const folder=value.trim().replace(/^"(.+)"$/,'$1');
  if(!path.isAbsolute(folder)||/[\0\r\n]/.test(folder))return null;
  if(process.platform==='win32'&&!/^(?:[a-z]:[\\/]|\\\\(?![.?]\\)[^\\]+\\[^\\]+)/i.test(folder))return null;
  return path.resolve(folder)
}
const pathKey=value=>process.platform==='win32'?value.toLowerCase():value;
function folderList(settings){
  // Older releases only saved "folder".
  const values=settings?.folders??[settings?.folder];
  if(!Array.isArray(values)||!values.length)return null;
  const roots=new Map();
  for(const value of values){
    const dir=folderPath(value);
    if(!dir)return null;
    const key=pathKey(dir);
    if(!roots.has(key))roots.set(key,dir)
  }
  return Array.from(roots.values())
}
async function readSettings(file){
  try{
    const saved=JSON.parse(await fs.readFile(file,'utf8'));
    const folders=folderList(saved);
    if(folders)return {folders,recursive:saved.recursive===true,activeDirectory:folderPath(saved.activeDirectory)}
  }catch(err){
    if(err.code!=='ENOENT')console.warn('无法读取曲库设置，将使用默认目录。')
  }
}
async function saveSettings(file,settings){
  await fs.mkdir(path.dirname(file),{recursive:true});
  const tmp=file+'.'+process.pid+'.tmp';
  try{
    await fs.writeFile(tmp,JSON.stringify(settings,null,2)+'\n','utf8');
    await fs.rename(tmp,file)
  }finally{await fs.unlink(tmp).catch(()=>{})}
}

// Keep paths out of the command text. Windows PowerShell runs the dialog in an STA.
const dialog=[
  "$ErrorActionPreference = 'Stop'",
  "[Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)",
  "Add-Type -AssemblyName System.Windows.Forms",
  "[Windows.Forms.Application]::EnableVisualStyles()",
  "$picker = [Windows.Forms.FolderBrowserDialog]::new()",
  "$owner = [Windows.Forms.Form]::new()",
  "try {",
  "  $owner.ShowInTaskbar = $false",
  "  $owner.Opacity = 0",
  "  $owner.TopMost = $true",
  "  $picker.Description = '选择曲库目录'",
  "  $picker.ShowNewFolderButton = $false",
  "  $picker.SelectedPath = $env:DISC_PICKER_START",
  "  $owner.Show()",
  "  if ($picker.ShowDialog($owner) -eq [Windows.Forms.DialogResult]::OK) {",
  "    [Console]::Write($picker.SelectedPath)",
  "  }",
  "} finally { $picker.Dispose(); $owner.Dispose() }"
].join('\n');

async function pickFolder(start,signal){
  if(process.platform!=='win32')throw Error('Windows folder picker unavailable');
  const exe=path.join(process.env.SystemRoot,'System32','WindowsPowerShell','v1.0','powershell.exe');
  const {stdout}=await promisify(execFile)(exe,['-NoProfile','-NonInteractive','-STA','-Command',dialog],{
    windowsHide:true,encoding:'utf8',signal,env:{...process.env,DISC_PICKER_START:start}
  });
  return stdout.trim()
}

module.exports={settingsFile,readSettings,saveSettings,folderList,pathKey,pickFolder};
