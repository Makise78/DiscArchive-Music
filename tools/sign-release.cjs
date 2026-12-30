'use strict';
// Release-time tool only. The application contains the public key, never this tool or the signing key.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {execFileSync}=require('node:child_process');
const {version}=require('../package.json');
const dist=path.resolve(__dirname,'../dist');
const publicFile=path.resolve(__dirname,'../desktop/update-public.json');
const local=path.join(process.env.LOCALAPPDATA,'DiscArchive-Release');
const privateFile=path.join(local,'update-signing-v1.dpapi');
function protect(input,encrypt){
  // Pass key material through anonymous pipes, never the command line or stdout of this tool.
  const script="$ErrorActionPreference='Stop';Add-Type -AssemblyName System.Security;"+
    "$bytes=[Convert]::FromBase64String([Console]::In.ReadToEnd());"+
    "[Console]::Write([Convert]::ToBase64String([Security.Cryptography.ProtectedData]::"+
    (encrypt?'Protect':'Unprotect')+"($bytes,$null,'CurrentUser')))";
  return Buffer.from(execFileSync(path.join(process.env.SystemRoot,'System32/WindowsPowerShell/v1.0/powershell.exe'),
    ['-NoProfile','-NonInteractive','-Command',script],{windowsHide:true,input:input.toString('base64'),encoding:'utf8'}),'base64')
}
if(process.argv[2]==='--init'){
  if(fs.existsSync(publicFile)||fs.existsSync(privateFile))throw Error('Signing key already exists. Refusing to rotate it.');
  const {publicKey,privateKey}=crypto.generateKeyPairSync('ed25519');
  const encrypted=protect(privateKey.export({type:'pkcs8',format:'der'}),true);
  fs.mkdirSync(local,{recursive:true});
  fs.writeFileSync(privateFile,encrypted,{flag:'wx'});
  fs.writeFileSync(publicFile,JSON.stringify(publicKey.export({format:'jwk'}))+'\n',{flag:'wx'});
  console.log('Created the public update key and a Windows user-protected signing key.');
}else{
  const notes=fs.readFileSync(path.join(__dirname,'release-notes.txt'),'utf8').trim();
  if(!notes||notes.length>4000)throw Error('Invalid release notes');
  const files={};
  for(const kind of ['Portable','Setup']){
    const bytes=fs.readFileSync(path.join(dist,'DiscArchive-Music-'+version+'-'+kind+'-x64.exe'));
    files[kind]={size:bytes.length,sha256:crypto.createHash('sha256').update(bytes).digest('hex')}
  }
  const payload={version,notes,files};
  const key=crypto.createPrivateKey({key:protect(fs.readFileSync(privateFile),false),format:'der',type:'pkcs8'});
  const message=Buffer.from(JSON.stringify(payload));
  const signature=crypto.sign(null,message,key);
  if(!crypto.verify(null,message,crypto.createPublicKey({key:require(publicFile),format:'jwk'}),signature))
    throw Error('Release key mismatch');
  fs.writeFileSync(path.join(dist,'disc-update.json'),JSON.stringify({payload,signature:signature.toString('base64')},null,2)+'\n');
  console.log('Created and verified signed update manifest for v'+version)
}
