'use strict';
const path=require('node:path');
const {execFileSync}=require('node:child_process');
const dir=path.resolve(__dirname,'../desktop');
const csc=path.join(process.env.SystemRoot,'Microsoft.NET/Framework64/v4.0.30319/csc.exe');
execFileSync(csc,['/nologo','/target:winexe','/platform:x64','/optimize+','/codepage:65001',
  '/reference:System.Windows.Forms.dll','/out:DiscUpdate.exe','DiscUpdate.cs'],{cwd:dir,windowsHide:true,stdio:'inherit'});
