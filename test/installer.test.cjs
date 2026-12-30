'use strict';
// Exercise the actual Windows helper after the calling process exits, using only
// disposable stand-ins. No player installation or user profile is involved.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto');
const {execFileSync}=require('node:child_process');
const {setTimeout:sleep}=require('node:timers/promises');
const {cleanInstallers}=require('../desktop/installer.cjs');

test('Windows update survives player exit, replaces portable, passes only the requested flags to setup',
  {skip:process.platform!=='win32',timeout:60000},async t=>{
    const root=fs.mkdtempSync(path.join(os.tmpdir(),'disc-update-test-'));
    t.after(()=>fs.rmSync(root,{recursive:true,force:true,maxRetries:5,retryDelay:200}));
    const dir=path.join(root,'升级 测试 & QA');
    fs.mkdirSync(dir);
    const csc=path.join(process.env.SystemRoot,'Microsoft.NET/Framework64/v4.0.30319/csc.exe');
    const binary=path.join(root,'DiscUpdate.exe');
    const mod=path.join(root,'installer.cjs');
    fs.copyFileSync(require.resolve('../desktop/installer.cjs'),mod);
    const compile=(src,out)=>execFileSync(csc,['/nologo','/target:winexe','/codepage:65001','/out:'+out,src],{windowsHide:true});
    compile(path.join(__dirname,'../desktop/DiscUpdate.cs'),binary);
    const stub=path.join(root,'stub.cs');
    function fixture(version){
      const exe=path.join(root,version+'.exe');
      fs.writeFileSync(stub,'using System; using System.IO; using System.Reflection;'+
        '[assembly: AssemblyProduct("DiscArchive Music")][assembly: AssemblyFileVersion("'+version+'")]'+
        'class Stub { static void Main(string[] args){File.WriteAllText(Path.Combine(AppDomain.CurrentDomain.BaseDirectory,"started.txt"),string.Join(" ",args));}}');
      compile(stub,exe);
      return exe
    }
    const old=fixture('1.6.1'),next=fixture('1.7.0');
    const sha256=crypto.createHash('sha256').update(fs.readFileSync(next)).digest('hex');
    const marker=path.join(dir,'started.txt');
    const runner=path.join(root,'app.cjs');
    fs.writeFileSync(runner,"const [data,folder,restart]=process.argv.slice(2);require('./installer.cjs').launchInstaller(JSON.parse(data),restart==='true',folder).then(()=>setTimeout(()=>{},200))");
    for(const portable of [true,false])for(const restart of [false,true]){
      const source=path.join(dir,'DiscArchive-Update-'+crypto.randomUUID()+(portable?'.part':'.exe'));
      const target=portable?path.join(dir,'唱片.exe'):null;
      if(target)fs.copyFileSync(old,target);
      fs.copyFileSync(next,source);
      const spec={source,portable:target,sha256,from:'1.6.1',version:'1.7.0'};
      execFileSync(process.execPath,[runner,JSON.stringify(spec),root,String(restart)],{windowsHide:true,timeout:8000});
      const deadline=Date.now()+7500;
      while(Date.now()<deadline&&(fs.existsSync(source)||((restart||!portable)&&!fs.existsSync(marker))))await sleep(50);
      assert(!fs.existsSync(source),'helper failed to finish');
      await sleep(100);
      if(portable)assert.deepEqual(fs.readFileSync(target),fs.readFileSync(next));
      if(portable&&!restart)assert(!fs.existsSync(marker));
      else{
        assert.equal(fs.readFileSync(marker,'utf8'),portable?'':restart?'/S --updated --force-run':'/S --updated');
        fs.unlinkSync(marker)
      }
    }
    cleanInstallers(root);
    assert.deepEqual(fs.readdirSync(root).filter(name=>name.startsWith('DiscUpdate-')),[])
  })
