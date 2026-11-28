import {TOWERS,VISITORS,towerStats,pointOnPath} from './engine.js';
const TAU=Math.PI*2;
function ellipse(ctx,x,y,rx,ry,fill,stroke){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,TAU);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.stroke();}}
function leaf(ctx,x,y,rotation,size,color){ctx.save();ctx.translate(x,y);ctx.rotate(rotation);ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(size,-size*.75,size*1.5,0);ctx.quadraticCurveTo(size,size*.8,0,0);ctx.fill();ctx.strokeStyle='#ffffff20';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(size*1.2,0);ctx.stroke();ctx.restore();}
function shade(ctx,x,y,r,light,dark){const g=ctx.createRadialGradient(x-r*.3,y-r*.4,1,x,y,r);g.addColorStop(0,light);g.addColorStop(1,dark);return g;}
export function drawPlant(ctx,type,level=1,time=0,aim=0,pulse=0){
  ctx.save();const wave=Math.sin(time*1.8)*.018;ctx.rotate(wave);
  ellipse(ctx,0,23,41,17,'#08231b55');
  ellipse(ctx,0,18,34,13,'#284a2c','#87a65e');
  for(let i=0;i<5;i++)leaf(ctx,0,13,-Math.PI+i*.6,18,i%2?'#81b75c':'#558d48');
  if(type==='sunflower'){
    ctx.strokeStyle='#55823c';ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,16);ctx.quadraticCurveTo(-8,-10,0,-32);ctx.stroke();
    leaf(ctx,-2,-3,-.55,18,'#9bca67');leaf(ctx,-1,2,Math.PI+.35,17,'#5fa848');
    ctx.translate(Math.cos(aim)*pulse*12,-31+Math.sin(aim)*pulse*8);
    for(let layer=0;layer<2;layer++)for(let i=0;i<11;i++){ctx.save();ctx.rotate(i*TAU/11+layer*.23);ellipse(ctx,0,-24,9,18,layer?'#f4cb58':'#c99531','#f6d87a50');ctx.restore();}
    ellipse(ctx,0,0,21,21,shade(ctx,0,0,21,'#8d643c','#563e2c'),'#e8b958');
    for(let i=0;i<13;i++){const a=i*2.4,r=Math.sqrt(i)*4.7;ellipse(ctx,Math.cos(a)*r,Math.sin(a)*r,1.5,2,'#c8984b');}
    if(level>1){ellipse(ctx,-7,-5,2.4,3,'#291f19');ellipse(ctx,7,-5,2.4,3,'#291f19');ctx.strokeStyle='#281f1a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,7,.2,Math.PI-.2);ctx.stroke();}
  }else if(type==='lavender'){
    for(let i=0;i<5+level;i++){const x=(i-3)*9,y=-32-Math.cos((i-3)*.45)*15;ctx.strokeStyle='#759855';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,14);ctx.quadraticCurveTo(x,-7,x,y);ctx.stroke();
      for(let j=0;j<5;j++){const f=j%2?-1:1;ellipse(ctx,x+f*4,y+j*5,5.5,3.5,j%2?'#d9c2fc':'#9c7cc2');}}
    ellipse(ctx,0,-48,48,32,'#bd9af30a');
  }else if(type==='sprinkler'){
    ctx.fillStyle='#4b8376';ctx.fillRect(-19,-16,38,31);ellipse(ctx,0,12,22,9,'#3c6b5d','#8fc4a3');ellipse(ctx,0,-16,20,9,'#78baa9','#b4debb');
    ctx.save();ctx.translate(0,-24);ctx.rotate(aim);ctx.fillStyle='#8ad1d3';ctx.fillRect(-30,-6,60,12);ellipse(ctx,29,0,5,8,'#c4e8df');ellipse(ctx,-29,0,5,8,'#a0ced2');ellipse(ctx,0,0,10,10,'#f3d48b','#765c3c');ctx.restore();
    if(level>1){ctx.strokeStyle='#f2d595';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,-18,29,0,Math.PI);ctx.stroke();}
  }else{
    for(let row=0;row<3;row++)ellipse(ctx,0,5-row*13,29-row*3,13,'#ca8f4d','#f4c983');
    ellipse(ctx,0,-25,19,12,'#e4b56a','#ffe0a1');ellipse(ctx,0,4,9,8,'#4e382c');
    for(let i=0;i<Math.min(3,level+1);i++){const a=time*1.4+i*TAU/3,x=Math.cos(a)*39,y=-17+Math.sin(a)*15;ellipse(ctx,x-3,y-5,5,7,'#d6eff0aa');ellipse(ctx,x+3,y-5,5,7,'#d6eff0aa');ellipse(ctx,x,y,7,4,'#f8d571');ctx.strokeStyle='#715c30';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y-3);ctx.lineTo(x,y+3);ctx.stroke();}
  }
  if(level>1){for(let i=0;i<level;i++){ellipse(ctx,(i-(level-1)/2)*9,36,2.8,2.8,'#fff0ae');}}
  ctx.restore();
}
function drawVisitor(ctx,e,time){
  const type=e.type,def=VISITORS[type],large=type==='baron';
  ctx.save();ctx.rotate(e.angle);const move=Math.sin(time*11+e.id)*2;
  if(large)ctx.scale(1.65,1.65);
  ellipse(ctx,0,9,25,10,'#08231b44');
  if(type==='snail'||large){
    ellipse(ctx,3,4,26,11,'#b5bd83','#4d6544');
    ctx.strokeStyle='#bdc78f';ctx.lineWidth=3;for(const y of [-7,7]){ctx.beginPath();ctx.moveTo(21,y*.55);ctx.lineTo(32,y+move*.5);ctx.stroke();ellipse(ctx,32,y+move*.5,3,3,'#182d25');}
    ellipse(ctx,-4,-4,18,18,shade(ctx,-4,-4,18,large?'#e9bd76':'#dab08f',large?'#9b683f':'#856347'),'#e5c4a1');
    ctx.strokeStyle='#674b36';ctx.lineWidth=2.2;ctx.beginPath();for(let i=0;i<35;i++){const a=i*.24,r=.5+i*.35,x=-4+Math.cos(a)*r,y=-4+Math.sin(a)*r;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();
    if(large){ctx.fillStyle='#f4d77d';ctx.beginPath();ctx.moveTo(-16,-19);ctx.lineTo(-17,-31);ctx.lineTo(-8,-25);ctx.lineTo(-3,-36);ctx.lineTo(3,-25);ctx.lineTo(12,-31);ctx.lineTo(10,-18);ctx.closePath();ctx.fill();}
  }else if(type==='aphid'){
    for(let i=0;i<3;i++){ctx.strokeStyle='#52804b';ctx.lineWidth=3;const x=i*10-12;for(const y of [-1,1]){ctx.beginPath();ctx.moveTo(x,y*8);ctx.lineTo(x+move,y*18);ctx.stroke();}}
    ellipse(ctx,-4,0,21,15,shade(ctx,-4,0,22,'#d2ef8b','#619343'),'#40623c');ellipse(ctx,17,0,10,11,'#a5c86b');ellipse(ctx,20,-5,2.3,2.3,'#223a2b');ellipse(ctx,20,5,2.3,2.3,'#223a2b');
  }else if(type==='beetle'){
    ctx.strokeStyle='#4a3f55';ctx.lineWidth=4;for(let i=0;i<3;i++)for(const y of [-1,1]){const x=i*9-13;ctx.beginPath();ctx.moveTo(x,y*10);ctx.lineTo(x+move,y*22);ctx.stroke();}
    ellipse(ctx,0,0,23,19,shade(ctx,0,0,25,'#baa4d0','#64527f'),'#4b3f5c');ctx.strokeStyle='#494351';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-22,0);ctx.lineTo(19,0);ctx.stroke();ellipse(ctx,22,0,10,10,'#695a78');ellipse(ctx,25,-5,2.4,2.4,'#f3edd5');ellipse(ctx,25,5,2.4,2.4,'#f3edd5');
  }else{
    const flap=Math.sin(time*16+e.id)*.28;ctx.save();ctx.scale(1,.75+flap);ellipse(ctx,-5,-14,19,16,'#e8dcc4','#a68a70');ellipse(ctx,-5,14,19,16,'#d8c2aa','#a68a70');ellipse(ctx,-8,-14,5,5,'#ac8e7a');ellipse(ctx,-8,14,5,5,'#ac8e7a');ctx.restore();ellipse(ctx,5,0,19,4,'#b4a083');ellipse(ctx,20,0,5,5,'#eadfc6');
  }
  if(e.flash>0){ctx.globalAlpha=e.flash*3;ellipse(ctx,0,0,28,22,'#fffbd7');ctx.globalAlpha=1;}
  ctx.restore();
  if(e.hp<e.maxHp){const width=large?58:38;ctx.fillStyle='#0c281bba';ctx.fillRect(-width/2,-(large?63:33),width,5);ctx.fillStyle=e.slow>0?'#c5a5ee':'#e2ebaa';ctx.fillRect(-width/2,-(large?63:33),width*Math.max(0,e.hp/e.maxHp),5);}
}
export class GardenRenderer{
  constructor(canvas){this.canvas=canvas;this.ctx=canvas.getContext('2d');this.cache=document.createElement('canvas');this.art=new Image();this.art.src=new URL('./garden-art.webp',import.meta.url).href;this.art.onload=()=>{this.key='';};this.width=0;this.height=0;this.particles=[];this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;}
  resize(){const r=this.canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);this.width=Math.round(r.width);this.height=Math.round(r.height);this.dpr=d;this.canvas.width=Math.round(r.width*d);this.canvas.height=Math.round(r.height*d);this.key='';}
  sprite(ctx,x,y,draw){ctx.save();ctx.translate(x,y);ctx.scale(1,this.width/this.height);draw();ctx.restore();}
  terrain(game){
    const key=`${game.map}:${this.width}:${this.height}:${this.art.complete}`;if(key===this.key)return;this.key=key;
    this.cache.width=this.canvas.width;this.cache.height=this.canvas.height;const c=this.cache.getContext('2d');c.scale(this.cache.width/1000,this.cache.height/1000);
    c.fillStyle='#477849';c.fillRect(0,0,1000,1000);if(this.art.complete&&this.art.naturalWidth)c.drawImage(this.art,0,0,1000,1000);
    if(game.map===1){c.fillStyle='#56498224';c.fillRect(0,0,1000,1000);}if(game.map===2){c.fillStyle='#062338a6';c.fillRect(0,0,1000,1000);}
    const path=()=>{c.beginPath();game.path.points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));};
    c.lineCap='round';c.lineJoin='round';
    path();c.strokeStyle='#122c2380';c.lineWidth=78;c.stroke();
    path();c.strokeStyle='#79623d';c.lineWidth=63;c.stroke();
    path();c.strokeStyle=game.map===2?'#9e9a7c':'#c3a475';c.lineWidth=57;c.stroke();
    path();c.strokeStyle=game.map===2?'#b2ac8f':'#dcc398';c.lineWidth=47;c.stroke();
    path();c.strokeStyle=game.map===2?'#c9c1a145':'#f8e0ad60';c.lineWidth=29;c.stroke();
    // Deterministic stones and path flecks: cached once, not random every frame.
    for(let i=0;i<game.path.length;i+=25){const p=pointOnPath(game.path,i),o=Math.sin(i*4.1)*18,x=p.x+Math.sin(p.angle)*o,y=p.y-Math.cos(p.angle)*o;ellipse(c,x,y,1.5+Math.abs(Math.sin(i))*2,1.8,'#755c3b33');}
    for(let i=0;i<game.path.length;i+=52){const p=pointOnPath(game.path,i);for(const side of [-1,1]){const x=p.x+Math.sin(p.angle)*34*side,y=p.y-Math.cos(p.angle)*34*side;ellipse(c,x,y,4+Math.abs(Math.sin(i))*3,3,'#8fa15e88');}}
    // A small vegetable bed marks the garden's destination.
    const [gx,gy]=game.garden.goal;this.sprite(c,gx,gy,()=>{
      c.save();c.translate(-20,-10);c.rotate(game.map===1?Math.PI/2:0);c.fillStyle='#644b34';c.fillRect(-30,-44,60,88);c.fillStyle='#8a6740';c.fillRect(-25,-39,50,78);
      for(let i=0;i<4;i++){const y=-29+i*20;ellipse(c,0,y,16,9,'#a5bd72','#45663b');leaf(c,0,y,-.6,11,'#b5cb83');leaf(c,0,y,Math.PI+.5,11,'#6e9756');}
      c.fillStyle='#b2915d';c.fillRect(-36,-48,9,98);c.fillRect(27,-48,9,98);c.restore();
    });
    const [ex,ey]=game.garden.start;this.sprite(c,ex,ey,()=>{c.save();c.translate(0,-65);c.fillStyle='#715b3c';c.fillRect(-3,0,6,50);c.fillStyle='#cfb37d';c.strokeStyle='#655337';c.lineWidth=2;c.beginPath();c.roundRect(-27,-15,54,33,6);c.fill();c.stroke();c.fillStyle='#577044';c.font='bold 26px Georgia';c.textAlign='center';c.fillText('❧',0,10);c.restore();});
  }
  addEvents(events){for(const e of events){if(e.type==='repel')this.particles.push({type:'reward',x:e.x,y:e.y,text:`+${e.coins}`,life:1,max:1});if(e.type==='splash')this.particles.push({type:'splash',x:e.x,y:e.y,life:.35,max:.35});if(['build','upgrade'].includes(e.type))this.particles.push({type:'bloom',x:e.x,y:e.y,life:.55,max:.55});}}
  render(game,selection,time,dt){
    if(!this.width||!this.height)return;this.terrain(game);const c=this.ctx;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,this.canvas.width,this.canvas.height);c.drawImage(this.cache,0,0);
    c.setTransform(this.canvas.width/1000,0,0,this.canvas.height/1000,0,0);
    if(selection){const tower=game.towers.find(t=>t.pad===selection.pad),type=tower?.type||selection.type;if(TOWERS[type]){const pad=game.garden.pads[selection.pad];if(pad){const r=towerStats(type,tower?.level||1).range;ellipse(c,pad[0],pad[1],r,r,`${TOWERS[type].color}14`);c.setLineDash([7,8]);c.lineWidth=2.2;ellipse(c,pad[0],pad[1],r,r,null,`${TOWERS[type].color}90`);c.setLineDash([]);}}}
    for(const t of [...game.towers].sort((a,b)=>a.y-b.y))this.sprite(c,t.x,t.y,()=>drawPlant(c,t.type,t.level,this.reduced?0:time,t.aim,t.pulse));
    for(const e of game.enemies)this.sprite(c,e.x,e.y,()=>drawVisitor(c,e,this.reduced?0:time));
    for(const p of game.projectiles)this.sprite(c,p.x,p.y,()=>{if(p.kind==='bee'){ellipse(c,-4,-4,6,4,'#d5e8d6aa');ellipse(c,4,-4,6,4,'#d5e8d6aa');ellipse(c,0,1,7,4,'#f7d871');c.fillStyle='#66522a';c.fillRect(-1,-2,2,7);}else{c.shadowColor=p.color;c.shadowBlur=10;c.fillStyle=p.color;c.beginPath();c.arc(0,0,p.kind==='water'?7:p.kind==='scent'?8:5,0,TAU);c.fill();c.shadowBlur=0;}});
    if(!game.paused)for(const p of this.particles)p.life-=dt;
    this.particles=this.particles.filter(p=>p.life>0);
    for(const p of this.particles){const progress=1-p.life/p.max;c.globalAlpha=p.life/p.max;
      if(p.type==='reward')this.sprite(c,p.x,p.y-35-progress*35,()=>{c.fillStyle='#fff0ac';c.strokeStyle='#173921';c.lineWidth=4;c.textAlign='center';c.font='bold 23px system-ui';c.strokeText(p.text,0,0);c.fillText(p.text,0,0);});
      else {const r=p.type==='splash'?progress*85:progress*65;c.lineWidth=p.type==='splash'?5:3;ellipse(c,p.x,p.y,r,r,null,p.type==='splash'?'#c5f4f1':'#f6e9b7');}
      c.globalAlpha=1;
    }
    if(!this.reduced)for(let i=0;i<9;i++){const x=(Math.sin(time*.12+i*9)*.5+.5)*1000,y=(Math.cos(time*.1+i*11)*.5+.5)*1000,a=.15+Math.sin(time*1.3+i)*.14;c.globalAlpha=a;ellipse(c,x,y,2.5,3.5,game.map===2?'#f5efb6':'#fff9c1');c.globalAlpha=1;}
  }
}
