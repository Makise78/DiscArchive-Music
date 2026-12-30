'use strict';
const {spawn}=require('node:child_process');
const path=require('node:path');

// Windows keeps both the Electron app and the portable launcher locked until exit.
// The helper receives only main-process paths and a verified digest, never shell fragments.
const script=String.raw`
$ErrorActionPreference='Stop'
$source=$env:DISC_UPDATE_SOURCE
$portable=$env:DISC_UPDATE_PORTABLE
$restart=$env:DISC_UPDATE_RESTART -eq '1'
try {
  $appProcess=Get-Process -Id ([int]$env:DISC_UPDATE_PID) -ErrorAction SilentlyContinue
  if($appProcess -and !$appProcess.WaitForExit(30000)){throw 'busy'}
  $digest=[Security.Cryptography.SHA256]::Create()
  $stream=[IO.File]::OpenRead($source)
  try{$actual=[BitConverter]::ToString($digest.ComputeHash($stream)).Replace('-','')}
  finally{$stream.Dispose();$digest.Dispose()}
  if($actual -ne $env:DISC_UPDATE_HASH){throw 'digest'}
  $new=[Diagnostics.FileVersionInfo]::GetVersionInfo($source)
  if($new.ProductName -ne 'DiscArchive Music' -or $new.FileVersion -ne $env:DISC_UPDATE_VERSION){throw 'version'}
  if($portable){
    if([IO.Path]::GetDirectoryName($portable) -ne [IO.Path]::GetDirectoryName($source) -or
       [IO.Path]::GetExtension($portable) -ne '.exe' -or
       ((Get-Item -LiteralPath $portable).Attributes -band [IO.FileAttributes]::ReparsePoint)){throw 'path'}
    $old=[Diagnostics.FileVersionInfo]::GetVersionInfo($portable)
    if($old.ProductName -ne 'DiscArchive Music' -or $old.FileVersion -ne $env:DISC_UPDATE_FROM){throw 'original'}
    for($attempt=0;$attempt -lt 100;$attempt++){
      try{[IO.File]::Replace($source,$portable,[System.Management.Automation.Language.NullString]::Value);break}
      catch{if($attempt -ge 99){throw};Start-Sleep -Milliseconds 300}
    }
    if($restart){Start-Process -FilePath $portable -WorkingDirectory ([IO.Path]::GetDirectoryName($portable))}
  }else{
    $flags=@('/S','--updated')
    if($restart){$flags+='--force-run'}
    $installer=Start-Process -FilePath $source -ArgumentList $flags -PassThru
    $installer.WaitForExit()
    if($installer.ExitCode -ne 0){throw 'setup'}
  }
} catch {
  Add-Type -AssemblyName System.Windows.Forms
  [void][Windows.Forms.MessageBox]::Show('更新未能完成，请检查文件权限和磁盘空间，或从 GitHub 发布页手动更新。','DiscArchive Music')
} finally {
  if([IO.File]::Exists($source)){[IO.File]::Delete($source)}
}
`;
function launchInstaller({source,sha256,portable,version,from},restart){
  const root=process.env.SystemRoot;
  const env={...process.env,DISC_UPDATE_SOURCE:source,DISC_UPDATE_HASH:sha256,DISC_UPDATE_VERSION:version,
    DISC_UPDATE_FROM:from,DISC_UPDATE_PID:String(process.pid),DISC_UPDATE_PORTABLE:portable||'',
    DISC_UPDATE_RESTART:restart?'1':'0'};
  for(const name of ['PORTABLE_EXECUTABLE_FILE','PORTABLE_EXECUTABLE_DIR','PORTABLE_EXECUTABLE_APP_FILENAME'])delete env[name];
  const child=spawn(path.join(root,'System32/WindowsPowerShell/v1.0/powershell.exe'),
    ['-NoProfile','-NonInteractive','-Command',script],{cwd:root,windowsHide:true,env,detached:true,stdio:'ignore'});
  return new Promise((resolve,reject)=>{
    child.once('error',reject);
    child.once('spawn',()=>{child.unref();resolve()})
  })
}
module.exports={launchInstaller,script};
