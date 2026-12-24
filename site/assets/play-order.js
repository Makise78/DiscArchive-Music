// Indexes always refer to the current folder. Retain the path taken for Back / Forward.
export function createPlayOrder(random=Math.random){
  let folder,history=[],cursor=0;
  function shuffle(count,avoid){
    const list=Array.from({length:count},(_,i)=>i);
    for(let i=count-1;i>0;i--){
      const j=Math.floor(random()*(i+1));
      [list[i],list[j]]=[list[j],list[i]]
    }
    if(list[0]===avoid){
      const j=1+Math.floor(random()*(count-1));
      [list[0],list[j]]=[list[j],list[0]]
    }
    return list
  }
  function reset(){folder=null;history=[];cursor=0}
  function step(songs,at,delta,mode,ended=false){
    const n=songs.length;
    if(!n)return null;
    if(mode!=='shuffle'){
      if(ended&&mode==='order'&&at===n-1)return null;
      if(ended&&mode==='single')return at;
      return (at+delta+n)%n
    }
    if(n===1)return 0;
    if(folder!==songs||history[cursor]!==at){
      folder=songs;cursor=0;
      history=[at,...shuffle(n,at).filter(i=>i!==at)]
    }
    if(delta<0&&cursor===0){
      history=shuffle(n,at).reverse().concat(history.slice(0,2*n));
      cursor=n
    }else if(delta>0&&cursor===history.length-1){
      history=history.slice(-2*n).concat(shuffle(n,at));
      cursor=history.length-n-1
    }
    cursor+=delta;
    return history[cursor]
  }
  return {reset,step}
}
