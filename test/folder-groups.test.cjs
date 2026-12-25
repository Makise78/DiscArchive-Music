'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');

test('keep configured root order, sort albums naturally and keep nested tracks separate',async()=>{
  const {groupFolders}=await import('../site/assets/folder-groups.js');
  const track=(folder,relativeDir,id)=>({folder,relativeDir,directory:relativeDir?folder+'\\'+relativeDir:folder,id});
  const first='H:\\音乐',second='D:\\收藏';
  const groups=groupFolders([
    track(first,'专辑10',1),track(first,'专辑2',2),track(first,'专辑10',3),track(first,'',4),
    track(first,'专辑2\\现场',5),track(second,'专辑2',6),track(second,'专辑2\\现场',7)
  ]);
  const shelves=Array.from(groups.values());
  assert.deepEqual(shelves.map(g=>g.name),['音乐','专辑2','现场','专辑10','专辑2','现场']);
  assert.deepEqual(shelves.map(g=>g.songs.map(song=>song.id)),[[4],[2],[5],[1,3],[6],[7]]);
  assert.notEqual(shelves[1].parent,shelves[4].parent);
  assert.notEqual(shelves[2].parent,shelves[5].parent);
  assert.equal(groupFolders([]).size,0)
});
test('root view hides children, including nested folders without music of their own',async()=>{
  const {folderTree,groupFolders}=await import('../site/assets/folder-groups.js');
  const song=(folder,relativeDir)=>({folder,relativeDir,directory:folder+(relativeDir?'\\'+relativeDir:'')});
  const tree=folderTree(groupFolders([song('H:\\音乐',''),song('H:\\音乐','专辑\\现场'),song('D:\\音乐','精选')]));
  assert.equal(tree.size,2);
  const first=tree.get('H:\\音乐'),second=tree.get('D:\\音乐');
  assert.equal(first.total,2);assert.equal(first.group.songs.length,1);
  assert.equal(second.group,null);
  const middle=first.children.get('H:\\音乐\\专辑');
  assert.equal(middle.group,null);assert.equal(middle.children.size,1);
  assert.equal(middle.children.get('H:\\音乐\\专辑\\现场').group.songs.length,1)
});
test('tag picker groups duplicate names, root files and nested matches without changing the open folders',async()=>{
  const {folderTree,groupFolders,chooserRows}=await import('../site/assets/folder-groups.js');
  const first='D:\\音乐',second='H:\\音乐';
  const song=(folder,relativeDir,id)=>({id,folder,relativeDir,directory:folder+(relativeDir?'\\'+relativeDir:''),fileName:'副本.wav'});
  const songs=[song(first,'',1),song(first,'合集\\现场',2),song(second,'现场',3)];
  const roots=folderTree(groupFolders(songs));
  const expanded=new Set(),rows=()=>chooserRows(roots,expanded);
  assert.deepEqual(rows().map(r=>r.node.path),[first,second]);
  expanded.add(first);expanded.add(first+'\\合集');expanded.add(first+'\\合集\\现场');
  assert.deepEqual(rows().map(r=>[r.node?.name||r.song.id,r.depth,r.parent]),[
    ['音乐',0,-1],['合集',1,0],['现场',2,1],[2,3,2],[1,1,0],['音乐',0,-1]
  ]);
  const results=folderTree(groupFolders(songs.slice(1)));
  const files=hidden=>chooserRows(results,hidden,true).filter(row=>row.song).map(row=>row.song.id);
  assert.deepEqual(files(new Set()),[2,3]);
  assert.deepEqual(files(new Set([first])),[3]);
  assert.equal(rows().length,6)
});
test('selecting a branch includes collapsed descendants but only matching songs in a search',async()=>{
  const {groupFolders,folderTree,folderSongIds}=await import('../site/assets/folder-groups.js');
  const root='D:\\音乐',other='G:\\音乐';
  const tracks=Array.from({length:130},(_,id)=>{
    const folder=id===0?other:root,relativeDir=id%2?'':'专辑\\现场';
    return {id,folder,relativeDir,directory:folder+'\\'+relativeDir}
  });
  const branch=list=>folderTree(groupFolders(list)).get(root);
  assert.equal(new Set(folderSongIds(branch(tracks))).size,129);
  assert.deepEqual(folderSongIds(branch(tracks.filter(s=>s.id<4))),[1,3,2]);
  assert.deepEqual(folderSongIds(branch(tracks).children.get(root+'\\专辑')),tracks.filter(s=>s.id&&!(s.id%2)).map(s=>s.id))
});
