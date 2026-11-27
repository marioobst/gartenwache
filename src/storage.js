export const STORAGE_KEY='gartenwache-progress-v1';
const empty=()=>({version:1,medals:[0,0,0],scores:[0,0,0]});
export function parseProgress(raw){
  if(typeof raw!=='string'||raw.length>1024)return null;
  try{const p=JSON.parse(raw);if(p?.version!==1||!Array.isArray(p.medals)||!Array.isArray(p.scores)||p.medals.length!==3||p.scores.length!==3)return null;
    if(!p.medals.every(x=>Number.isInteger(x)&&x>=0&&x<=3)||!p.scores.every(x=>Number.isInteger(x)&&x>=0&&x<=100000))return null;
    return {version:1,medals:[...p.medals],scores:[...p.scores]};
  }catch{return null;}
}
export function createProgressStore(storage=null){
  let data=empty(),remember=false;const listeners=new Set();
  try{const p=parseProgress(storage?.getItem(STORAGE_KEY));if(p){data=p;remember=true;}}catch{/* A blocked store must not block the game. */}
  const notify=()=>{for(const f of listeners)f();};
  function save(){if(!remember)return true;try{if(!storage)throw new Error('No storage');storage.setItem(STORAGE_KEY,JSON.stringify(data));return true;}catch{remember=false;notify();return false;}}
  return {
    get data(){return {version:1,medals:[...data.medals],scores:[...data.scores]};},
    get remember(){return remember;},
    setRemember(value){
      if(value){remember=true;const ok=save();notify();return ok;}
      try{storage?.removeItem(STORAGE_KEY);remember=false;notify();return true;}catch{return false;}
    },
    record(map,medals,score){
      if(!Number.isInteger(map)||map<0||map>2||!Number.isInteger(medals)||medals<1||medals>3||!Number.isInteger(score)||score<0||score>100000)return false;
      data.medals[map]=Math.max(data.medals[map],medals);data.scores[map]=Math.max(data.scores[map],score);const ok=save();notify();return ok;
    },
    clear(){try{storage?.removeItem(STORAGE_KEY);}catch{return false;}data=empty();remember=false;notify();return true;},
    subscribe(fn){listeners.add(fn);return()=>listeners.delete(fn);}
  };
}
let browserStorage=null;try{if(typeof window!=='undefined')browserStorage=window.localStorage;}catch{}
export const progress=createProgressStore(browserStorage);
