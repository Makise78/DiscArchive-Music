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

test('NSIS checks the existing install before removal and propagates consent or cancellation',
  {skip:process.platform!=='win32',timeout:30000},t=>{
    const compiler=cachedNSIS();
    if(!compiler)return t.skip('Set MAKENSIS or build the Windows packages once to cache NSIS');
    const dir=fs.mkdtempSync(path.join(os.tmpdir(),'disc-permissions-'));
    const exe=path.join(dir,'probe.exe'),target=path.join(dir,'DiscArchive Music.exe');
    t.after(()=>fs.rmSync(dir,{recursive:true,force:true,maxRetries:5,retryDelay:200}));
    const source=path.resolve(__dirname,'../desktop/install-permissions.nsh');
    execFileSync(compiler,['/V2','/DOUTPUT='+exe,'/DSOURCE='+source,path.join(__dirname,'permissions.nsi')],{windowsHide:true});
    const setup=path.join(dir,'manual-setup.exe');
    execFileSync(compiler,['/V2','/DCHECK_SETUP_MANIFEST','/DOUTPUT='+setup,'/DSOURCE='+source,
      path.join(__dirname,'permissions.nsi')],{windowsHide:true});
    assert.match(fs.readFileSync(setup,'latin1'),/requestedExecutionLevel level="requireAdministrator"/);
    const run=(env={})=>{
      const result=require('node:child_process').spawnSync(exe,['/S'],{windowsHide:true,timeout:4000,env:{
        ...process.env,TEST_DIR:dir,TEST_ORIGINAL:dir,TEST_MACHINE:'0',TEST_ADMIN:'0',
        TEST_INNER:'0',TEST_UPGRADE:'1',TEST_ERROR:'0',...env
      }});
      assert.ifError(result.error);
      return result.status
    };
    assert.equal(run(),0,'no previous installation');
    fs.writeFileSync(target,'unchanged');
    assert.equal(run(),0,'ordinary writable directory');
    fs.chmodSync(target,0o444);
    try{
      assert.equal(run(),73,'return elevated child result to the older helper');
      assert.equal(run({TEST_ERROR:'1223'}),1223,'cancelled by user');
      assert.equal(run({TEST_ADMIN:'1',TEST_INNER:'1'}),5,'no retry when still denied');
      assert.equal(run({TEST_MACHINE:'1'}),0,'machine-wide installs use the built-in handler');
      assert.equal(run({TEST_UPGRADE:'0'}),0,'manual install is unchanged');
      assert.equal(fs.readFileSync(target,'utf8'),'unchanged')
    }finally{fs.chmodSync(target,0o666)}
    assert.equal(run({TEST_ADMIN:'1',TEST_INNER:'1'}),0,'access granted');
    assert.equal(run({TEST_ADMIN:'1',TEST_INNER:'1',TEST_ORIGINAL:dir+'-other'}),5,'do not change target')
  });

function cachedNSIS(){
  const cache=path.join(process.env.LOCALAPPDATA,'electron-builder','Cache');
  const cachedCompiler=()=>fs.existsSync(cache)&&fs.readdirSync(cache,{recursive:true})
    .find(f=>/^nsis-[\d.]+[\\/]nsis-[^\\/]+[\\/]makensis\.exe$/i.test(f));
  const cached=cachedCompiler();
  return process.env.MAKENSIS||(cached&&path.join(cache,cached));
}

test('uninstaller protects unrelated files, rejects target changes and leaves an entry on failed removal',
  {skip:process.platform!=='win32',timeout:45000},t=>{
    const compiler=cachedNSIS();
    if(!compiler)return t.skip('Set MAKENSIS or build the Windows packages once to cache NSIS');
    const dir=fs.mkdtempSync(path.join(os.tmpdir(),'disc-uninstall-'));
    const id=crypto.randomUUID();
    const project=path.resolve(__dirname,'..'),target=path.join(dir,'本地 测试'),layout=path.join(dir,'win-unpacked');
    const setup=path.join(dir,'test.exe'),runner=path.join(dir,'uninstall.exe');
    const entry=path.join(target,'Uninstall DiscArchive Music.exe');
    const app=path.join(target,'DiscArchive Music.exe'),archive=path.join(target,'resources','app.asar');
    const song=path.join(target,'保留歌曲.flac');
    t.after(()=>{
      const key='HKCU\\Software\\DiscArchive-Uninstall-Test\\'+id;
      require('node:child_process').spawnSync('reg.exe',['delete',key,'/f'],{windowsHide:true});
      fs.rmSync(dir,{recursive:true,force:true,maxRetries:5,retryDelay:200})
    });
    for(const root of [target,layout]){
      fs.mkdirSync(path.join(root,'resources'),{recursive:true});
      fs.writeFileSync(path.join(root,'resources','app.asar'),'archive');
      fs.writeFileSync(path.join(root,'DiscArchive Music.exe'),'player');
    }
    fs.writeFileSync(song,'user data');
    fs.writeFileSync(path.join(layout,'missing.pak'),'partially uninstalled');
    execFileSync(compiler,['/V2','/DOUTPUT='+setup,'/DTARGET='+target,'/DTEST_ID='+id,
      '/DPROJECT_DIR='+project,'/DSOURCE='+path.join(project,'desktop/install-permissions.nsh'),
      path.join(__dirname,'uninstall.nsi')],{windowsHide:true});
    execFileSync(setup,['/S'],{windowsHide:true,timeout:5000});
    fs.copyFileSync(entry,runner);
    const run=(env={})=>{
      const child=require('node:child_process').spawnSync(runner,['/S','_?='+target],{windowsHide:true,windowsVerbatimArguments:true,timeout:8000,
        env:{...process.env,TEST_ERROR:'0',TEST_INNER:'0',TEST_ADMIN:'0',TEST_ORIGINAL:target,...env}});
      assert.ifError(child.error);
      return child.status
    };
    assert.equal(run({TEST_INNER:'1',TEST_ADMIN:'1',TEST_ORIGINAL:dir}),5,'deny changed installation path');
    fs.chmodSync(app,0o444);
    try{
      assert.equal(run({TEST_ERROR:'1223'}),1223,'preserve cancellation');
      assert.equal(run(),5,'failed elevated uninstall');
      assert.equal(run({TEST_ADMIN:'1'}),5,'no elevation loop');
      assert(fs.existsSync(archive)&&fs.existsSync(app)&&fs.existsSync(entry))
    }finally{fs.chmodSync(app,0o666)}
    const lock="$stream=[IO.File]::Open($env:LOCK_FILE,'Open','Read','None');try { $child=Start-Process -FilePath $env:RUN_FILE -ArgumentList ('/S _?='+$env:APP_DIR) -WindowStyle Hidden -PassThru -Wait; exit $child.ExitCode }finally{$stream.Dispose()}";
    const busy=require('node:child_process').spawnSync('powershell.exe',['-NoProfile','-NonInteractive','-Command',lock],
      {windowsHide:true,timeout:10000,env:{...process.env,LOCK_FILE:archive,RUN_FILE:runner,APP_DIR:target}});
    assert.equal(busy.status,32,busy.stderr.toString());
    assert(fs.existsSync(app)&&fs.existsSync(entry)&&fs.existsSync(archive));
    const profile=path.join(target,'test-profile'),cache=path.join(profile,'Cache','Cache_Data');
    const cachedSetup=path.join(target,'test-updater','installer.exe');
    fs.mkdirSync(cache,{recursive:true});
    fs.mkdirSync(path.dirname(cachedSetup));
    fs.writeFileSync(path.join(profile,'Preferences'),'retain');
    fs.writeFileSync(path.join(cache,'sample'),'disposable');
    fs.writeFileSync(cachedSetup,'old installer');
    assert.equal(run(),0,'retry after unlocking');
    assert(!fs.existsSync(cache)&&!fs.existsSync(cachedSetup));
    assert.equal(fs.readFileSync(path.join(profile,'Preferences'),'utf8'),'retain');
    assert(!fs.existsSync(app)&&!fs.existsSync(entry)&&!fs.existsSync(archive));
    assert.equal(fs.readFileSync(song,'utf8'),'user data');
    // No unrelated files -> remove even the application directory.
    fs.renameSync(target,path.join(dir,'retained'));
    fs.cpSync(layout,target,{recursive:true});
    execFileSync(setup,['/S'],{windowsHide:true,timeout:5000});
    assert.equal(run({TEST_INNER:'1',TEST_ADMIN:'1'}),0);
    assert(!fs.existsSync(target),'no empty install tree remains');
    // If an earlier removal already deleted the directory, finish unregistering.
    fs.mkdirSync(target);
    execFileSync(setup,['/S'],{windowsHide:true,timeout:5000});
    fs.unlinkSync(entry);
    fs.rmdirSync(target);
    assert.equal(run(),0);
    assert(!fs.existsSync(target));
    const key='HKCU\\Software\\DiscArchive-Uninstall-Test\\'+id;
    assert.equal(require('node:child_process').spawnSync('reg.exe',['query',key],{windowsHide:true}).status,1)
  });
