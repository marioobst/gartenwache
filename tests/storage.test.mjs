import test from 'node:test';import assert from 'node:assert/strict';
import {createProgressStore,parseProgress,STORAGE_KEY} from '../src/storage.js';
const adapter=()=>{const values=new Map();const writes=[];return {getItem:k=>values.get(k)||null,setItem(k,v){values.set(k,v);writes.push(k);},removeItem:k=>values.delete(k),values,writes};};
test('no writes before explicit opt-in; only medals and scores are persisted',()=>{
  const s=adapter(),p=createProgressStore(s);assert.equal(p.remember,false);p.record(0,2,1000);assert.equal(s.writes.length,0);p.setRemember(true);assert.equal(s.writes.length,1);assert.equal(s.writes[0],STORAGE_KEY);
  const data=JSON.parse(s.values.get(STORAGE_KEY));assert.deepEqual(Object.keys(data).sort(),['medals','scores','version']);assert.deepEqual(data.medals,[2,0,0]);
  const restored=createProgressStore(s);assert.equal(restored.remember,true);assert.deepEqual(restored.data,data);assert.equal(restored.setRemember(false),true);assert.equal(s.values.size,0);
});
test('malformed or oversized state is rejected; returned data cannot mutate stored data',()=>{
  for(const v of ['',null,'x','x'.repeat(2000),'{"version":2}',JSON.stringify({version:1,medals:[0,0,999],scores:[0,0,0]}),JSON.stringify({version:1,medals:[0,0,0],scores:[0,-1,0]})])assert.equal(parseProgress(v),null);
  const p=createProgressStore();const d=p.data;d.medals[0]=99;assert.equal(p.data.medals[0],0);assert.equal(p.record(0,4,100),false);assert.equal(p.record(4,2,100),false);
});
test('blocked browser storage does not prevent playing; reset removes only our one key',()=>{
  const blocked={getItem(){throw Error();},setItem(){throw Error();},removeItem(){throw Error();}};
  const p=createProgressStore(blocked);assert.equal(p.remember,false);assert.equal(p.setRemember(true),false);assert.equal(p.record(0,1,99),true);assert.equal(p.clear(),false);
  const s=adapter();s.values.set('unrelated','keep');const q=createProgressStore(s);q.setRemember(true);q.record(1,3,2000);assert.equal(q.clear(),true);assert.equal(s.values.get('unrelated'),'keep');assert.deepEqual(q.data.medals,[0,0,0]);
});
