import test from 'node:test';
import assert from 'node:assert/strict';
import {GardenGame,GARDENS,TOWERS,towerStats,upgradeCost,makePath,pointOnPath} from '../src/engine.js';
test('build, upgrade and sell conserve the documented economy and reject invalid actions',()=>{
  const g=new GardenGame();assert.equal(g.build(-1,'sunflower'),false);assert.equal(g.build(0,'unknown'),false);
  assert.equal(g.build(0,'sunflower'),true);assert.equal(g.coins,130);assert.equal(g.build(0,'hive'),false);
  assert.equal(g.upgrade(0),true);assert.equal(g.coins,83);assert.equal(g.upgrade(0),true);assert.equal(g.coins,11);
  assert.equal(g.upgrade(0),false);assert.equal(g.build(1,'hive'),false);
  assert.equal(g.sell(0),true);assert.equal(g.coins,132);assert.equal(g.towers.length,0);assert.equal(g.sell(0),false);
});
test('route endpoints, traversal and enemy positions use the same smooth path',()=>{
  for(const garden of GARDENS){const p=makePath(garden.points);assert.ok(p.length>1500);assert.deepEqual([pointOnPath(p,0).x,pointOnPath(p,0).y],garden.points[0]);assert.deepEqual([pointOnPath(p,p.length).x,pointOnPath(p,p.length).y],garden.points.at(-1));
    let last=pointOnPath(p,0);for(let d=1;d<p.length;d+=3){const next=pointOnPath(p,d);assert.ok(Number.isFinite(next.x)&&Number.isFinite(next.y));assert.ok(Math.hypot(next.x-last.x,next.y-last.y)<=3.01);last=next;}}
});
test('no towers means no wave, pausing freezes all simulation and invalid time is harmless',()=>{
  const g=new GardenGame();assert.equal(g.startWave(),false);g.build(0,'sunflower');assert.equal(g.startWave(),true);assert.equal(g.startWave(),false);
  for(let i=0;i<20;i++)g.tick(.1);g.paused=true;const snapshot=JSON.stringify(g);g.tick(.1);g.tick(NaN);g.tick(-1);g.tick(Infinity);assert.equal(JSON.stringify(g),snapshot);
});
test('escaping visitors remove health, a defeated garden is terminal',()=>{
  const g=new GardenGame();g.build(6,'lavender');g.startWave();g.health=1;g.enemies=[];g.queue=[];g.spawn('baron');g.enemies[0].distance=g.path.length-1;g.tick(.1);assert.equal(g.health,0);assert.equal(g.state,'lost');assert.equal(g.startWave(),false);assert.equal(g.build(0,'sunflower'),false);assert.equal(g.upgrade(6),false);
});
test('damage rewards each visitor once, armor and air immunities work',()=>{
  const g=new GardenGame();g.wave=1;g.spawn('beetle');const e=g.enemies[0],hp=e.hp;g.damage(e,10,true);assert.ok(Math.abs(e.hp-(hp-8.2))<1e-8);assert.equal(e.slow,2);
  const coins=g.coins;g.damage(e,1000);g.damage(e,1000);assert.equal(g.coins,coins+12);assert.equal(g.repelled,1);
  g.spawn('moth');const moth=g.enemies.at(-1);g.damage(moth,1,true);assert.equal(moth.slow,0);
});
test('all three gardens are winnable with a mixed, affordable strategy on balanced difficulty',()=>{
  const outcomes=[];
  for(let map=0;map<3;map++){
    const g=new GardenGame(map,'normal'),order=[1,0,3,4,5,2,6,7];let steps=0;
    while(!['won','lost'].includes(g.state)&&steps++<100000){
      const missing=order.find(p=>!g.towers.some(t=>t.pad===p));
      if(missing!==undefined){const type=(missing===3||missing===5)?'hive':missing===4?'lavender':'sunflower';if(g.coins>=TOWERS[type].cost)g.build(missing,type);}
      else for(const t of g.towers){const price=upgradeCost(t);if(price&&g.coins>=price)g.upgrade(t.pad);}
      if(g.state==='build')g.startWave();g.tick(.05);g.drainEvents();assert.ok(g.coins>=0);assert.ok(g.health>=0&&g.health<=20);
    }
    assert.equal(g.state,'won',`garden ${map} must be winnable`);assert.equal(g.wave,10);assert.ok(g.medals>=1);assert.ok(g.score>0);outcomes.push({garden:g.garden.name,health:g.health,seconds:Math.round(g.elapsed)});
  }
  console.log('Balanced campaign results:',outcomes);
});
test('difficulty changes starting resources and visitor strength',()=>{
  const easy=new GardenGame(0,'calm'),hard=new GardenGame(0,'hard');assert.ok(easy.coins>hard.coins);easy.spawn('snail');hard.spawn('snail');assert.ok(easy.enemies[0].hp<hard.enemies[0].hp);assert.ok(easy.enemies[0].speed<hard.enemies[0].speed);
  assert.throws(()=>new GardenGame(9));assert.throws(()=>new GardenGame(0,'invalid'));assert.equal(towerStats('invalid'),null);assert.equal(towerStats('hive',99),null);
});
