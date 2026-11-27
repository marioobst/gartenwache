// Original simulation for Gartenwache. No DOM, network, timers or storage.
export const TOWERS = Object.freeze({
  sunflower: {name:'Sonnenblume',sub:'Sonnenkerne · auch gegen Falter',cost:55,damage:6,range:210,cooldown:.72,color:'#f9ce63',symbol:'✺',kind:'seed'},
  lavender: {name:'Lavendel',sub:'Duftwolken bremsen Bodenbesucher',cost:65,damage:2.5,range:195,cooldown:.6,color:'#c2a2f5',symbol:'❧',kind:'scent'},
  sprinkler: {name:'Regentanz',sub:'Wassertropfen treffen ganze Gruppen',cost:95,damage:9,range:190,cooldown:1.1,color:'#83d5e5',symbol:'◈',kind:'water'},
  hive: {name:'Bienenhotel',sub:'Zwei flinke Helfer · auch gegen Falter',cost:125,damage:5,range:245,cooldown:.6,color:'#f6b678',symbol:'⬡',kind:'bee'}
});
export const VISITORS = Object.freeze({
  snail:{name:'Schnecke',hp:22,speed:65,bounty:8,harm:1,color:'#d4a787'},
  aphid:{name:'Blattlaus',hp:14,speed:112,bounty:7,harm:1,color:'#aadd79'},
  beetle:{name:'Käfer',hp:48,speed:67,bounty:12,harm:1,armor:.18,color:'#8a759f'},
  moth:{name:'Nachtfalter',hp:25,speed:100,bounty:10,harm:1,air:true,color:'#edd9be'},
  baron:{name:'Schneckenbaron',hp:340,speed:44,bounty:55,harm:3,color:'#dda861'}
});
export const GARDENS = [
  {id:'morgen',name:'Morgentau',tag:'Der erste Gartentag',description:'Ein sonniger Kräutergarten. Lerne Deine Pflanzen kennen und halte die Beete frei.',theme:'morning',
    points:[[-60,260],[220,260],[220,470],[530,470],[530,220],[780,220],[780,740],[1060,740]],
    pads:[[120,450],[360,320],[370,650],[650,370],[640,650],[890,440],[370,840],[890,870]],goal:[955,740],start:[45,260]},
  {id:'lavendel',name:'Lavendelhang',tag:'Zwischen Duft und Flügeln',description:'Lange Wege, flinke Gäste. Kombiniere Duftwolken mit Bienen und gezielten Sonnenkernen.',theme:'lavender',
    points:[[-60,190],[700,190],[700,430],[250,430],[250,730],[770,730],[770,1060]],
    pads:[[210,310],[470,310],[840,310],[560,560],[120,570],[420,850],[900,640],[620,880]],goal:[770,945],start:[45,190]},
  {id:'mond',name:'Mondlicht',tag:'Die letzte Gartenwache',description:'Wenn die Glühwürmchen kommen, wird es lebendig. Bewahre auch im Mondschein einen kühlen Kopf.',theme:'moon',
    points:[[-60,500],[260,500],[260,220],[740,220],[740,510],[490,510],[490,790],[1060,790]],
    pads:[[120,300],[130,700],[440,350],[580,90],[880,350],[650,650],[320,850],[870,920]],goal:[955,790],start:[45,500]}
];
export const DIFFICULTIES={
  calm:{name:'Gemütlich',hp:.78,speed:.92,gold:220},
  normal:{name:'Ausgewogen',hp:1,speed:1,gold:185},
  hard:{name:'Knifflig',hp:1.22,speed:1.06,gold:170}
};
const COMPOSITIONS=[
  [['snail',6]], [['snail',5],['aphid',4]], [['snail',5],['beetle',3]],
  [['aphid',10],['snail',3]], [['beetle',5],['moth',4]],
  [['snail',8],['aphid',8]], [['beetle',6],['moth',5]],
  [['aphid',14],['beetle',5]], [['moth',10],['beetle',7]],
  [['beetle',6],['aphid',8],['baron',1]]
];
export function waveInfo(number){
  return (COMPOSITIONS[number-1]||[]).map(([type,count])=>({type,count,...VISITORS[type]}));
}
export function towerStats(type,level=1){
  const t=TOWERS[type]; if(!t||!Number.isInteger(level)||level<1||level>3)return null;
  return {...t,damage:t.damage*(1+.68*(level-1)),range:t.range+20*(level-1),cooldown:t.cooldown/(1+.12*(level-1))};
}
export function upgradeCost(tower){return tower.level>=3?null:Math.round(TOWERS[tower.type].cost*(tower.level===1?.85:1.3));}

// Replace sharp path corners with quadratic arcs; enemies and the drawing use
// this exact sampled geometry, so visible routes and targeting stay aligned.
export function makePath(points,radius=52){
  const out=[points[0]];
  for(let i=1;i<points.length-1;i++){
    const a=points[i-1],b=points[i],c=points[i+1];
    const al=Math.hypot(a[0]-b[0],a[1]-b[1]),cl=Math.hypot(c[0]-b[0],c[1]-b[1]);
    const r=Math.min(radius,al/3,cl/3);
    const before=[b[0]+(a[0]-b[0])*r/al,b[1]+(a[1]-b[1])*r/al];
    const after=[b[0]+(c[0]-b[0])*r/cl,b[1]+(c[1]-b[1])*r/cl];
    out.push(before);
    for(let n=1;n<=10;n++){const t=n/10,u=1-t;out.push([u*u*before[0]+2*u*t*b[0]+t*t*after[0],u*u*before[1]+2*u*t*b[1]+t*t*after[1]]);}
  }
  out.push(points.at(-1));
  let length=0;
  const segments=[];
  for(let i=1;i<out.length;i++){const a=out[i-1],b=out[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l){segments.push({a,b,start:length,length:l});length+=l;}}
  return {points:out,segments,length};
}
export function pointOnPath(path,distance){
  const d=Math.max(0,Math.min(distance,path.length));
  const s=path.segments.find(s=>s.start+s.length>=d)||path.segments.at(-1);
  const t=(d-s.start)/s.length;
  return {x:s.a[0]+(s.b[0]-s.a[0])*t,y:s.a[1]+(s.b[1]-s.a[1])*t,angle:Math.atan2(s.b[1]-s.a[1],s.b[0]-s.a[0])};
}
export class GardenGame{
  constructor(map=0,difficulty='normal'){
    if(!Number.isInteger(map)||!GARDENS[map])throw new Error('Unknown garden');
    if(!DIFFICULTIES[difficulty])throw new Error('Unknown difficulty');
    this.map=map;this.garden=GARDENS[map];this.difficulty=difficulty;this.path=makePath(this.garden.points);
    this.coins=DIFFICULTIES[difficulty].gold;this.health=20;this.wave=0;this.state='build';this.paused=false;
    this.towers=[];this.enemies=[];this.projectiles=[];this.events=[];this.queue=[];this.spawnTimer=0;this.nextId=1;this.repelled=0;this.elapsed=0;
  }
  emit(type,data={}){this.events.push({type,...data});}
  drainEvents(){return this.events.splice(0);}
  build(pad,type){
    if(!['build','wave'].includes(this.state)||!Number.isInteger(pad)||!this.garden.pads[pad]||!TOWERS[type])return false;
    if(this.towers.some(t=>t.pad===pad)||this.coins<TOWERS[type].cost)return false;
    const [x,y]=this.garden.pads[pad];this.coins-=TOWERS[type].cost;
    this.towers.push({pad,type,x,y,level:1,cooldown:0,spent:TOWERS[type].cost,aim:0,pulse:0});this.emit('build',{x,y,type});return true;
  }
  upgrade(pad){
    const t=this.towers.find(t=>t.pad===pad);if(!t||!['build','wave'].includes(this.state))return false;
    const cost=upgradeCost(t);if(cost===null||this.coins<cost)return false;
    this.coins-=cost;t.spent+=cost;t.level++;this.emit('upgrade',{x:t.x,y:t.y});return true;
  }
  sell(pad){
    const i=this.towers.findIndex(t=>t.pad===pad);if(i<0||!['build','wave'].includes(this.state))return false;
    this.coins+=Math.floor(this.towers[i].spent*.7);this.towers.splice(i,1);this.emit('sell');return true;
  }
  startWave(){
    if(this.state!=='build'||!this.towers.length||this.wave>=10)return false;
    this.wave++;this.state='wave';this.paused=false;this.spawnTimer=.4;
    // Interleave visitor types instead of placing each species in a large block.
    const groups=COMPOSITIONS[this.wave-1].map(([type,count])=>({type,count}));
    while(groups.some(g=>g.count>0))for(const g of groups)if(g.count>0){this.queue.push(g.type);g.count--;}
    this.emit('wave',{wave:this.wave});return true;
  }
  spawn(type){
    const def=VISITORS[type],d=DIFFICULTIES[this.difficulty];
    const maxHp=def.hp*d.hp*(1+this.map*.15)*(1+(this.wave-1)*.055);
    this.enemies.push({id:this.nextId++,type,hp:maxHp,maxHp,distance:0,slow:0,flash:0,dead:false,...pointOnPath(this.path,0),speed:def.speed*d.speed});
  }
  damage(enemy,amount,slow=false){
    if(enemy.dead)return;
    enemy.hp-=amount*(1-(VISITORS[enemy.type].armor||0));enemy.flash=.14;
    if(slow&&!VISITORS[enemy.type].air)enemy.slow=2;
    if(enemy.hp<=0){enemy.dead=true;this.coins+=VISITORS[enemy.type].bounty;this.repelled++;this.emit('repel',{x:enemy.x,y:enemy.y,coins:VISITORS[enemy.type].bounty});}
  }
  tick(dt){
    if(!Number.isFinite(dt)||dt<=0||this.state!=='wave'||this.paused)return;
    dt=Math.min(dt,.1);this.elapsed+=dt;this.spawnTimer-=dt;
    while(this.queue.length&&this.spawnTimer<=0){this.spawn(this.queue.shift());this.spawnTimer+=.9-Math.min(.32,this.wave*.025);}
    for(const e of this.enemies){
      if(e.dead)continue;
      e.slow=Math.max(0,e.slow-dt);e.flash=Math.max(0,e.flash-dt);
      e.distance+=e.speed*(e.slow>0?.52:1)*dt;Object.assign(e,pointOnPath(this.path,e.distance));
      if(e.distance>=this.path.length){e.dead=true;this.health=Math.max(0,this.health-VISITORS[e.type].harm);this.emit('escape',{x:e.x,y:e.y});}
    }
    if(this.health<=0){this.state='lost';this.projectiles=[];this.queue=[];this.emit('lost');return;}
    for(const p of this.projectiles){
      if(p.done)continue;
      const target=this.enemies.find(e=>e.id===p.target&&!e.dead);
      if(!target){p.done=true;continue;}
      const dx=target.x-p.x,dy=target.y-p.y,d=Math.hypot(dx,dy),step=p.speed*dt;
      if(d<=step){
        p.done=true;
        if(p.kind==='water'){
          for(const e of this.enemies)if(!e.dead&&!VISITORS[e.type].air&&Math.hypot(e.x-target.x,e.y-target.y)<85)this.damage(e,p.damage);
          this.emit('splash',{x:target.x,y:target.y});
        }else this.damage(target,p.damage,p.kind==='scent');
      }else{p.x+=dx/d*step;p.y+=dy/d*step;}
    }
    this.enemies=this.enemies.filter(e=>!e.dead);this.projectiles=this.projectiles.filter(p=>!p.done);
    for(const t of this.towers){
      t.cooldown-=dt;t.pulse=Math.max(0,t.pulse-dt);
      if(t.cooldown>0)continue;
      const stats=towerStats(t.type,t.level);
      const targets=this.enemies.filter(e=>Math.hypot(e.x-t.x,e.y-t.y)<=stats.range&&(!VISITORS[e.type].air||['sunflower','hive'].includes(t.type))).sort((a,b)=>b.distance-a.distance);
      if(!targets.length)continue;
      t.cooldown=stats.cooldown;t.pulse=.18;t.aim=Math.atan2(targets[0].y-t.y,targets[0].x-t.x);
      for(const e of targets.slice(0,t.type==='hive'?2:1))this.projectiles.push({x:t.x,y:t.y,target:e.id,damage:stats.damage,kind:stats.kind,speed:t.type==='hive'?470:570,color:stats.color,done:false});
    }
    if(!this.queue.length&&!this.enemies.length){
      this.projectiles=[];this.coins+=25+this.wave*3;
      if(this.wave===10){this.state='won';this.emit('won',{medals:this.medals});}
      else {this.state='build';this.emit('clear',{wave:this.wave});}
    }
  }
  get medals(){return this.state!=='won'?0:this.health>=18?3:this.health>=10?2:1;}
  get score(){return this.repelled*10+this.health*100+this.coins;}
}
