'use strict';
// Compile only the files shipped with the x64 player into the NSIS uninstaller.
// A file placed beside the player after installation must never become a target.
const fs=require('node:fs'),path=require('node:path');
function inventory(root){
  const files=[],directories=[];
  for(const item of fs.readdirSync(root,{recursive:true,withFileTypes:true})){
    const name=path.relative(root,path.join(item.parentPath,item.name)).split(path.sep).join('\\');
    if(!/^[a-zA-Z0-9_., @()+\\-]+$/.test(name)||(!item.isDirectory()&&!item.isFile()))
      throw Error('Unexpected package path: '+name);
    (item.isDirectory()?directories:files).push(name)
  }
  for(const name of ['DiscArchive Music.exe','resources\\app.asar']){
    if(!files.includes(name))throw Error('Missing package file: '+name)
  }
  directories.sort((a,b)=>a.length-b.length);
  // Check parent directories before probing their contents. Remove the executable last.
  files.sort((a,b)=>Number(a==='DiscArchive Music.exe')-Number(b==='DiscArchive Music.exe'));
  return [
    ...directories.map(name=>'!insertmacro discCheckFolder "'+name+'"'),
    ...files.map(name=>'!insertmacro discCheckFile "'+name+'"'),
    '!insertmacro discCheckFile "${UNINSTALL_FILENAME}"',
    ...files.map(name=>'!insertmacro discRemoveFile "'+name+'"'),
    ...directories.reverse().map(name=>'RMDir "$INSTDIR\\'+name+'"'),
    '!insertmacro discRemoveFile "${UNINSTALL_FILENAME}"',
    'RMDir "$INSTDIR"','ClearErrors',''
  ].join('\n')
}
if(require.main===module){
  const [, ,uninstaller,out]=process.argv;
  fs.writeFileSync(out,inventory(path.join(path.dirname(uninstaller),'win-unpacked')))
}
module.exports={inventory};
