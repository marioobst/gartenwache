import {progress} from './storage.js';
const $=id=>document.getElementById(id);
function openDialog(dialog){if(!dialog||dialog.open)return;document.dispatchEvent(new Event('garden:pause'));dialog.showModal();}
for(const button of document.querySelectorAll('[data-close-dialog]'))button.addEventListener('click',()=>button.closest('dialog')?.close());
for(const dialog of document.querySelectorAll('dialog'))dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();});
$('settings-open')?.addEventListener('click',()=>openDialog($('settings-dialog')));
const remember=$('remember-progress'),settingsStatus=$('settings-status');
const syncRemember=()=>{if(remember)remember.checked=progress.remember;};syncRemember();progress.subscribe(syncRemember);
remember?.addEventListener('change',()=>{
  const requested=remember.checked,ok=progress.setRemember(requested);syncRemember();
  settingsStatus.textContent=ok?(requested?'Deine Auszeichnungen werden ab jetzt nur auf diesem Gerät gemerkt.':'Die gespeicherten Auszeichnungen wurden vom Gerät entfernt. Für diese Sitzung bleiben sie sichtbar.'):'Der Browser hat den Speicherzugriff nicht erlaubt. Bitte prüfe die Website-Daten in den Browsereinstellungen.';
});
$('clear-progress')?.addEventListener('click',()=>{const ok=progress.clear();settingsStatus.textContent=ok?'Die gespeicherten Auszeichnungen wurden gelöscht.':'Die Daten konnten nicht gelöscht werden. Bitte verwende die Website-Datenverwaltung Deines Browsers.';});
const motion=$('reduce-motion');if(motion){motion.checked=matchMedia('(prefers-reduced-motion: reduce)').matches;motion.addEventListener('change',()=>document.dispatchEvent(new CustomEvent('garden:motion',{detail:motion.checked})));}
const sound=$('sound-toggle');sound?.addEventListener('click',()=>{const on=sound.getAttribute('aria-pressed')!=='true';sound.setAttribute('aria-pressed',String(on));sound.setAttribute('aria-label',on?'Ton ausschalten':'Ton einschalten');sound.querySelector('.sound-symbol').textContent=on?'♫':'♪';document.dispatchEvent(new CustomEvent('garden:sound',{detail:on}));});

const shareDialog=$('share-dialog');
if(shareDialog){
  const url=document.querySelector('link[rel="canonical"]').href;
  const title=document.querySelector('meta[property="og:title"]').content;
  const encode=encodeURIComponent,text=`${title} ${url}`;
  const links={bluesky:`https://bsky.app/intent/compose?text=${encode(text)}`,facebook:`https://www.facebook.com/sharer/sharer.php?u=${encode(url)}`,telegram:`https://t.me/share/url?url=${encode(url)}&text=${encode(title)}`,whatsapp:`https://wa.me/?text=${encode(text)}`,x:`https://x.com/intent/post?url=${encode(url)}&text=${encode(title)}`};
  for(const link of shareDialog.querySelectorAll('[data-share]'))link.href=links[link.dataset.share];
  $('share-email').href=`mailto:?subject=${encode(title)}&body=${encode(title+'\n\n'+url)}`;
  const input=$('share-url'),status=$('share-status');input.value=url;input.addEventListener('click',()=>input.select());
  $('share-open').addEventListener('click',()=>{status.textContent='';openDialog(shareDialog);});
  $('share-copy').addEventListener('click',async()=>{
    status.textContent='';
    try{if(!navigator.clipboard?.writeText)throw new Error();await navigator.clipboard.writeText(url);status.textContent='Link kopiert!';}
    catch{input.focus();input.select();let copied=false;try{copied=document.execCommand('copy');}catch{}status.textContent=copied?'Link kopiert!':'Bitte den markierten Link kopieren.';}
  });
  $('share-device').addEventListener('click',async()=>{status.textContent='';if(typeof navigator.share!=='function'){status.textContent='Dein Browser bietet kein Geräte-Teilen-Menü. Nutze Link kopieren oder einen der Dienste.';return;}try{await navigator.share({title,url});}catch(error){if(error.name!=='AbortError')status.textContent='Das Teilen-Menü konnte nicht geöffnet werden. Nutze Link kopieren.';}});
}
export {openDialog};
