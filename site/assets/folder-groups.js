const parts=path=>path.split(/[\\/]+/).filter(Boolean);
const order=new Intl.Collator('zh-CN',{numeric:true,sensitivity:'base'});

// Build intermediate folders even when only their descendants contain music.
export function folderTree(groups){
  const roots=new Map();
  for(const group of groups.values()){
    let siblings=roots,path=group.folder;
    const names=[parts(group.folder).at(-1)||group.folder,...parts(group.relativeDir)];
    let node;
    for(let i=0;i<names.length;i++){
      if(i)path=path.replace(/[\\/]+$/,'')+(path.includes('\\')?'\\':'/')+names[i];
      if(!siblings.has(path))siblings.set(path,{path,name:names[i],children:new Map(),total:0,group:null});
      node=siblings.get(path);
      node.total+=group.songs.length;
      siblings=node.children
    }
    node.group=group
  }
  return roots
}

// Flatten only the open branches so the picker can page through folders and files together.
export function chooserRows(roots,toggled,searching=false){
  const rows=[];
  function visit(nodes,depth,parent){
    for(const node of nodes.values()){
      const open=searching!==toggled.has(node.path);
      const index=rows.length;
      rows.push({node,depth,parent,open});
      if(!open)continue;
      visit(node.children,depth+1,index);
      for(const song of node.group?.songs||[])rows.push({song,depth:depth+1,parent:index})
    }
  }
  visit(roots,0,-1);
  return rows
}

// A search builds a filtered tree. Selecting a collapsed branch should include
// all its matching files, including those beyond the picker's visible page.
export function folderSongIds(node){
  const ids=[];
  function visit(branch){
    for(const song of branch.group?.songs||[])ids.push(song.id);
    for(const child of branch.children.values())visit(child)
  }
  visit(node);
  return ids
}

// Each recording belongs only to the directory that actually contains it.
export function groupFolders(tracks){
  const groups=new Map(),roots=new Map(),names=new Map();
  for(const song of tracks){
    const {directory,folder,relativeDir}=song;
    if(!groups.has(directory)){
      if(!roots.has(folder))roots.set(folder,roots.size);
      const path=[parts(folder).at(-1),...parts(relativeDir)];
      const name=path.pop(),key=name.toLowerCase();
      names.set(key,(names.get(key)||0)+1);
      groups.set(directory,{directory,folder,relativeDir,name,parent:path.join(' / '),songs:[]})
    }
    groups.get(directory).songs.push(song)
  }
  const sorted=Array.from(groups.values()).sort((a,b)=>
    roots.get(a.folder)-roots.get(b.folder)||order.compare(a.relativeDir,b.relativeDir));
  for(const group of sorted){
    if(names.get(group.name.toLowerCase())>1){
      group.parent=parts(group.directory).slice(0,-1).join(' / ')
    }
  }
  return new Map(sorted.map(group=>[group.directory,group]))
}
