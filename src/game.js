import {GardenGame,GARDENS,TOWERS,VISITORS,DIFFICULTIES,towerStats,upgradeCost,waveInfo} from './engine.js';
import {GardenRenderer,drawPlant} from './render.js';
import {progress} from './storage.js';
import {openDialog} from './site.js';
const $=id=>document.getElementById(id);
let game=new GardenGame(),selectedType='sunflower',selectedPad=null,speed=1,last=0,time=0,uiClock=0,uiKey='',audio=null,soundOn=false,renderPaused=false;
const renderer=new GardenRenderer($('garden-canvas'));
const visitorPlurals={snail:'Schnecken',aphid:'Blattläuse',beetle:'Käfer',moth:'Nachtfalter',baron:'Schneckenbarone'};
const descriptions={sunflower:['Eine sonnige Begrüßung.','Schickt gezielt Sonnenkerne auf die Reise. Zuverlässig am Boden und in der Luft.'],lavender:['Ein Duft zum Durchatmen.','Duftwolken bremsen Schnecken, Käfer und Blattläuse. Deine anderen Pflanzen gewinnen wertvolle Zeit.'],sprinkler:['Ein kleiner Sommerregen.','Ein Spritzer für die ganze Gruppe. Besonders stark gegen dichte Besucherreihen am Boden.'],hive:['Die fleißigste Nachbarschaft.','Zwei flinke Bienen helfen gleichzeitig. Große Reichweite und besonders gut gegen Nachtfalter.']};
function announce(text){$('game-status').textContent=text;}
function sound(kind){if(!soundOn)return;try{if(!audio)audio=new AudioContext();if(audio.state==='suspended')audio.resume().catch(()=>{});const t=audio.currentTime,o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.setValueAtTime(kind==='repel'?660:kind==='escape'?160:kind==='build'?440:kind==='won'?880:330,t);o.frequency.exponentialRampToValueAtTime(kind==='escape'?90:kind==='won'?1320:550,t+.13);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.025,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.23);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.25);}catch{}}
document.addEventListener('garden:sound',e=>{soundOn=e.detail;if(soundOn)sound('build');});
document.addEventListener('garden:motion',e=>{renderer.reduced=e.detail;});
function pause(){if(game.state==='wave'&&!game.paused){game.paused=true;showMessage('Gartenpause.','Deine Pflanzen warten auf Dich. Weiter geht’s, wenn Du bereit bist.','Weiterspielen','EIN MOMENT IM GRÜNEN');updateUI(true);}}
function showMessage(title,body,action,eyebrow){$('board-message').hidden=false;$('message-title').textContent=title;$('message-body').textContent=body;$('message-action').textContent=action;$('message-eyebrow').textContent=eyebrow;$('medals').textContent=game.state==='won'?'✦'.repeat(game.medals):'';$('medals').setAttribute('aria-label',game.state==='won'?`${game.medals} von 3 Blüten`:'');$('message-secondary').hidden=!['won','lost'].includes(game.state);}
function hideMessage(){$('board-message').hidden=true;}
document.addEventListener('garden:pause',pause);window.addEventListener('blur',pause);document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
document.addEventListener('keydown',e=>{
  if(document.querySelector('dialog[open]')||e.target.closest('input,textarea,select')||e.ctrlKey||e.metaKey||e.altKey)return;
  if(['1','2','3','4'].includes(e.key)){selectedType=Object.keys(TOWERS)[Number(e.key)-1];selectedPad=null;updateUI(true);}
  if(e.key==='Escape')pause();
  if(e.code==='Space'&&!e.target.closest('button,a')){e.preventDefault();if(game.state==='build')startWave();else if(game.paused)resume();else pause();}
});
function createCards(){
  for(const [type,t] of Object.entries(TOWERS)){
    const button=document.createElement('button');button.type='button';button.className='tower-card';button.dataset.type=type;button.setAttribute('aria-pressed',String(type===selectedType));button.setAttribute('aria-label',`${t.name}, ${t.cost} Sonnenlicht. ${t.sub}`);
    button.innerHTML=`<span class="tower-icon"><canvas width="96" height="96" aria-hidden="true"></canvas></span><span><strong>${t.name}</strong><small>${type==='sunflower'?'Gezielt & zuverlässig':type==='lavender'?'Bremsender Duft':type==='sprinkler'?'Gegen ganze Gruppen':'Zwei flinke Helfer'}</small></span><span class="tower-price"><span aria-hidden="true">☀</span> ${t.cost}</span>`;
    const ctx=button.querySelector('canvas').getContext('2d');ctx.translate(48,57);ctx.scale(.82,.82);drawPlant(ctx,type,1,0);
    button.querySelector('canvas').style.width='48px';button.querySelector('canvas').style.height='48px';
    button.addEventListener('click',()=>{selectedType=type;selectedPad=null;updateUI(true);announce(`${t.name} gewählt. Tippe auf einen freien Bauplatz.`);});$('tower-options').append(button);
  }
}
function createPads(){
  $('build-pads').replaceChildren();
  game.garden.pads.forEach(([x,y],index)=>{
    const button=document.createElement('button');button.type='button';button.className='build-pad';button.dataset.pad=index;button.style.left=`${x/10}%`;button.style.top=`${y/10}%`;button.textContent='+';
    button.addEventListener('mouseenter',()=>{if(selectedPad===null)button.classList.add('hover');});button.addEventListener('mouseleave',()=>button.classList.remove('hover'));
    button.addEventListener('click',()=>{
      if(['won','lost'].includes(game.state))return;
      const tower=game.towers.find(t=>t.pad===index);
      if(tower){selectedPad=index;selectedType=tower.type;}
      else if(game.build(index,selectedType)){selectedPad=index;announce(`${TOWERS[selectedType].name} auf Bauplatz ${index+1} gepflanzt.`);}
      else announce(`Für ${TOWERS[selectedType].name} brauchst Du ${TOWERS[selectedType].cost} Sonnenlicht. Du hast ${game.coins}.`);
      handleEvents();updateUI(true);
    });$('build-pads').append(button);
  });
}
function resetGarden(map=game.map,difficulty=game.difficulty){game=new GardenGame(map,difficulty);selectedPad=null;selectedType='sunflower';speed=1;renderer.particles=[];uiKey='';hideMessage();createPads();updateUI(true);announce(`${game.garden.name}. ${DIFFICULTIES[difficulty].name}. Dein Garten ist bereit.`);}
function resume(){game.paused=false;last=0;hideMessage();updateUI(true);}
$('message-action').addEventListener('click',()=>{if(game.paused)resume();else if(game.state==='won'&&game.map<2)resetGarden(game.map+1);else resetGarden();});
$('message-secondary').addEventListener('click',()=>{openDialog($('gardens-dialog'));renderGardens();});
$('pause-game').addEventListener('click',()=>game.paused?resume():pause());
$('game-speed').addEventListener('click',()=>{speed=speed===1?2:1;updateUI(true);});
function startWave(){if(game.state==='wave'){game.paused?resume():pause();return;}if(!game.towers.length){announce('Pflanze zuerst einen Verteidiger auf einem freien Bauplatz.');$('tactical-note').textContent='Wähle eine Pflanze und tippe dann auf einen hellen Bauplatz.';return;}if(game.startWave()){selectedPad=null;hideMessage();handleEvents();updateUI(true);}}
$('start-wave').addEventListener('click',startWave);
$('upgrade-tower').addEventListener('click',()=>{if(game.upgrade(selectedPad)){announce('Deine Pflanze ist gewachsen.');handleEvents();updateUI(true);}});
$('sell-tower').addEventListener('click',()=>{if(game.sell(selectedPad)){selectedPad=null;handleEvents();updateUI(true);announce('Die Pflanze wurde umgesetzt. 70 Prozent des eingesetzten Sonnenlichts sind wieder verfügbar.');}});
function renderGardens(){
  $('garden-choices').replaceChildren();
  GARDENS.forEach((g,i)=>{
    const button=document.createElement('button');button.type='button';button.className=`garden-choice${game.map===i?' current':''}`;button.dataset.map=i;
    const medals=progress.data.medals[i];button.innerHTML=`<span class="garden-preview" aria-hidden="true">${['✺','❧','☾'][i]}</span><strong>${g.name}</strong><small>${i===0?'Zum Kennenlernen':i===1?'Duft & Flügel':'Im Mondschein'}</small><span class="garden-medals" aria-label="${medals} von 3 Blüten">${'✦'.repeat(medals)}${'·'.repeat(3-medals)}</span>`;
    button.addEventListener('click',()=>{const difficulty=document.querySelector('input[name=difficulty]:checked').value;resetGarden(i,difficulty);$('gardens-dialog').close();});$('garden-choices').append(button);
  });
}
$('choose-garden').addEventListener('click',()=>{renderGardens();document.querySelector(`input[name=difficulty][value=${game.difficulty}]`).checked=true;openDialog($('gardens-dialog'));});
$('open-help').addEventListener('click',()=>openDialog($('help-dialog')));
function handleEvents(){
  const events=game.drainEvents();renderer.addEvents(events);
  for(const e of events){
    if(['build','upgrade','repel','escape','won'].includes(e.type))sound(e.type);
    if(e.type==='wave')announce(`Welle ${e.wave} beginnt. ${waveInfo(e.wave).map(v=>`${v.count} ${v.count===1?v.name:visitorPlurals[v.type]}`).join(', ')}.`);
    if(e.type==='clear')announce(`Welle ${e.wave} geschafft. Du hast ${game.coins} Sonnenlicht und ${game.health} Gartenglück.`);
    if(e.type==='escape')announce(`Ein Gartenbesucher hat das Beet erreicht. Noch ${game.health} Gartenglück.`);
    if(e.type==='won'){
      const saved=progress.record(game.map,game.medals,game.score);
      showMessage('Dein Garten blüht!',`Alle 10 Wellen geschafft. ${game.score} Punkte und ${game.health} Gartenglück. ${game.map<2?'Der nächste Garten wartet auf Dich.':'Drei Gärten, unzählige kleine Pläne. Spiele noch einmal mit einer neuen Strategie.'}`,game.map<2?'Zum nächsten Garten':'Noch eine Gartenrunde','WUNDERBAR GEWACHSEN');
      announce(`Garten geschafft. ${game.medals} von 3 Blüten. ${game.score} Punkte.${!saved?' Dein Browser konnte den Fortschritt nicht speichern.':''}`);
    }
    if(e.type==='lost'){showMessage('Morgen wächst ein neuer Plan.','Die Beete waren zu verlockend. Versuch es mit mehr Pflanzen an den Kurven oder einer anderen Mischung.','Noch einmal versuchen','DIE NATUR HAT IHREN EIGENEN KOPF');announce('Die Runde ist beendet. Du kannst diesen Garten erneut versuchen.');}
  }
}
function updateUI(force=false){
  const key=[game.coins,game.health,game.wave,game.state,game.paused,selectedType,selectedPad,speed,...game.towers.map(t=>t.level)].join(':');if(!force&&key===uiKey)return;uiKey=key;
  $('garden-name').replaceChildren(document.createTextNode(game.garden.name),Object.assign(document.createElement('span'),{textContent:'.'}));$('garden-tag').textContent=game.garden.tag;
  $('board-frame').dataset.theme=game.garden.theme;
  $('coins').textContent=game.coins;$('health').innerHTML=`${game.health} <em>/ 20</em>`;$('wave').innerHTML=`${game.wave} <em>/ 10</em>`;
  for(const b of document.querySelectorAll('.tower-card')){b.setAttribute('aria-pressed',String(b.dataset.type===selectedType));b.classList.toggle('insufficient',game.coins<TOWERS[b.dataset.type].cost);}
  for(const b of $('build-pads').children){const pad=Number(b.dataset.pad),t=game.towers.find(t=>t.pad===pad);b.classList.toggle('occupied',!!t);b.classList.toggle('selected',pad===selectedPad);b.textContent=t?'':'+';b.setAttribute('aria-label',t?`Bauplatz ${pad+1}: ${TOWERS[t.type].name}, Stufe ${t.level}. Zum Verbessern auswählen.`:`Bauplatz ${pad+1}, frei. ${TOWERS[selectedType].name} für ${TOWERS[selectedType].cost} Sonnenlicht pflanzen.`);b.disabled=['won','lost'].includes(game.state)||game.paused;}
  const tower=game.towers.find(t=>t.pad===selectedPad),type=tower?.type||selectedType,stats=towerStats(type,tower?.level||1);
  $('detail-kicker').textContent=`${stats.name.toUpperCase()} · ${tower?'STUFE '+tower.level:'DEIN NÄCHSTER VERTEIDIGER'}`;$('detail-name').textContent=descriptions[type][0];$('detail-description').textContent=descriptions[type][1];$('detail-range').textContent=stats.range;$('detail-damage').textContent=Number(stats.damage.toFixed(1));
  document.querySelector('.plant-panel').classList.toggle('has-selection',!!tower);
  $('upgrade-controls').hidden=!tower||['won','lost'].includes(game.state);if(tower){const cost=upgradeCost(tower);$('upgrade-tower').textContent=cost===null?'Voll aufgeblüht':`Verbessern · ${cost} ☀`;$('upgrade-tower').disabled=cost===null||game.coins<cost;$('sell-tower').textContent=`Umsetzen · +${Math.floor(tower.spent*.7)} ☀`;}
  const active=game.state==='wave';$('start-wave').disabled=!['build','wave'].includes(game.state);$('start-wave').textContent=game.state==='build'?`Welle ${game.wave+1} starten`:active?(game.paused?'Weiterspielen':'Gartenpause'):'Gartenrunde beendet';
  $('pause-game').disabled=!active;$('pause-game').textContent=game.paused?'▷':'Ⅱ';$('pause-game').setAttribute('aria-label',game.paused?'Spiel fortsetzen':'Spiel pausieren');$('game-speed').textContent=`${speed}×`;$('game-speed').setAttribute('aria-label',`Spieltempo: ${speed===1?'einfach':'doppelt'}`);
  if(active){$('wave-description').textContent=`${game.enemies.length+game.queue.length} Besucher noch unterwegs · ${DIFFICULTIES[game.difficulty].name}`;$('board-legend').textContent='Pflanzen antippen, verbessern und den Garten im Blick behalten.';}
  else if(game.state==='build'){const info=waveInfo(game.wave+1),plural={snail:'Schnecken',aphid:'Blattläuse',beetle:'Käfer',moth:'Nachtfalter',baron:'Schneckenbaron'};$('wave-description').textContent=`Als Nächstes: ${info.map(v=>`${v.count} ${plural[v.type]}`).join(' · ')}`;$('board-legend').textContent=game.towers.length?'Dein Plan wächst. Bereit für die nächste Welle?':'Wähle eine Pflanze. Tippe auf einen Bauplatz.';}
  else $('wave-description').textContent=`${game.repelled} Besucher zurückgeschickt · ${game.score} Punkte`;
  if(game.towers.length)$('tactical-note').textContent=game.wave>=4?'Nachtfalter? Sonnenblumen und Bienen helfen auch in der Luft.':'Tipp: An Kurven bleiben Deine Pflanzen länger in Reichweite.';
}
createCards();createPads();updateUI(true);
new ResizeObserver(()=>renderer.resize()).observe($('garden-canvas'));
function frame(now){const dt=last?Math.min((now-last)/1000,.05):0;last=now;if(!game.paused)time+=dt;for(let i=0;i<speed;i++)game.tick(dt);handleEvents();uiClock+=dt;if(uiClock>.12){updateUI();uiClock=0;}const hover=$('build-pads').querySelector('.hover');const selection=selectedPad!==null?{pad:selectedPad,type:selectedType}:hover?{pad:Number(hover.dataset.pad),type:selectedType}:null;renderer.render(game,selection,time,dt);if(!renderPaused)requestAnimationFrame(frame);}
requestAnimationFrame(frame);
window.addEventListener('pagehide',()=>{pause();renderPaused=true;audio?.close().catch(()=>{});audio=null;});
window.addEventListener('pageshow',e=>{if(e.persisted){renderPaused=false;last=0;requestAnimationFrame(frame);}});
