'use strict';
const {spawn}=require('node:child_process');
const fs=require('node:fs'),path=require('node:path');
const {randomUUID}=require('node:crypto');

// Launch a separate Windows GUI process. The app and NSIS portable wrapper must both
// be able to exit without retaining a handle to the helper or its installation directory.
function launchInstaller({source,sha256,portable,version,from},restart,folder){
  fs.mkdirSync(folder,{recursive:true});
  const helper=path.join(folder,'DiscUpdate-'+randomUUID()+'.exe');
  fs.writeFileSync(helper,fs.readFileSync(path.join(__dirname,'DiscUpdate.exe')),{flag:'wx'});
  const env={...process.env,DISC_UPDATE_SOURCE:source,DISC_UPDATE_HASH:sha256,DISC_UPDATE_VERSION:version,
    DISC_UPDATE_FROM:from,DISC_UPDATE_PID:String(process.pid),DISC_UPDATE_PORTABLE:portable||'',
    DISC_UPDATE_RESTART:restart?'1':'0'};
  for(const name of ['PORTABLE_EXECUTABLE_FILE','PORTABLE_EXECUTABLE_DIR','PORTABLE_EXECUTABLE_APP_FILENAME'])delete env[name];
  const child=spawn(helper,[],{cwd:folder,windowsHide:true,env,detached:true,stdio:'ignore'});
  return new Promise((resolve,reject)=>{
    child.once('error',reject);
    child.once('spawn',()=>{child.unref();resolve()})
  })
}
function cleanInstallers(folder){
  try{
    for(const name of fs.readdirSync(folder)){
      if(!/^DiscUpdate-[a-f0-9-]{36}\.exe$/i.test(name))continue;
      try{fs.unlinkSync(path.join(folder,name))}catch{/* Still finishing the previous install. */}
    }
  }catch{/* First run or read-only profile. */}
}
module.exports={launchInstaller,cleanInstallers};
