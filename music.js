// RepUp: музика. Файли лежать в IndexedDB на цьому пристрої (у хмару й в експорт не потрапляють),
// список, плейлисти й налаштування звуку — в localStorage. Звук: еквалайзер, вирівнювання гучності, компресор (Web Audio).
const T={
add:['Додати музику','Add music','Добавить музыку'],
fmts:['MP3, M4A, FLAC та інші формати, які підтримує ваш пристрій. Файли зберігаються лише на цьому пристрої: вони не синхронізуються з хмарою й не входять в експорт.','MP3, M4A, FLAC and other formats your device supports. Files stay on this device only: they are not synced to the cloud or included in the export.','MP3, M4A, FLAC и другие форматы, которые поддерживает ваше устройство. Файлы хранятся только на этом устройстве: они не синхронизируются с облаком и не входят в экспорт.'],
empty:['Бібліотека порожня. Додайте файли з пристрою.','The library is empty. Add files from your device.','Библиотека пуста. Добавьте файлы с устройства.'],
emptyL:['Тут поки немає треків.','No tracks here yet.','Здесь пока нет треков.'],
nothing:['Нічого не грає','Nothing playing','Ничего не играет'],all:['Усі пісні','All songs','Все песни'],
lib:['Бібліотека','Library','Библиотека'],search:['Пошук','Search','Поиск'],
newPl:['Новий плейлист','New playlist','Новый плейлист'],plName:['Назва плейлиста','Playlist name','Название плейлиста'],create:['Створити','Create','Создать'],plN:['Плейлист','Playlist','Плейлист'],
playL:['Відтворити список','Play this list','Воспроизвести список'],edit:['Змінити','Edit','Изменить'],done:['Готово','Done','Готово'],del:['Видалити','Delete','Удалить'],sure:['Точно?','Sure?','Точно?'],
rmp:['Прибрати з плейлиста','Remove from playlist','Убрать из плейлиста'],addTo:['Треки в плейлисті','Tracks in this playlist','Треки в плейлисте'],name:['Назва','Name','Название'],delPl:['Видалити плейлист','Delete playlist','Удалить плейлист'],
clr:['Видалити всю музику','Delete all music','Удалить всю музыку'],
prev:['Попередній','Previous','Предыдущий'],next:['Наступний','Next','Следующий'],play:['Грати / пауза','Play / pause','Играть / пауза'],seek:['Перемотування','Seek','Перемотка'],
m_seq:['По порядку','In order','По порядку'],m_loop:['По колу','Repeat all','По кругу'],m_one:['Повтор треку','Repeat one','Повтор трека'],m_shuffle:['Перемішати','Shuffle','Перемешать'],m_random:['Випадковий','Random','Случайный'],m_once:['Один трек','Single track','Один трек'],
h_seq:['Список грає до кінця й зупиняється.','The list plays to the end and stops.','Список играет до конца и останавливается.'],
h_loop:['Після останнього треку знову перший.','After the last track it starts over.','После последнего трека снова первый.'],
h_one:['Поточний трек повторюється, поки ви не перемкнете.','The current track repeats until you skip.','Текущий трек повторяется, пока вы не переключите.'],
h_shuffle:['Випадковий порядок: кожен трек по разу, потім нове перемішування.','Random order: each track once, then a new shuffle.','Случайный порядок: каждый трек по разу, затем новое перемешивание.'],
h_random:['Кожен наступний трек обирається навмання й може повторитись.','Every next track is picked at random and may repeat.','Каждый следующий трек выбирается наугад и может повториться.'],
h_once:['Після завершення треку музика зупиняється.','Music stops when the track ends.','После завершения трека музыка останавливается.'],
snd:['Звук','Sound','Звук'],vol:['Гучність','Volume','Громкость'],bass:['Низькі','Bass','Низкие'],mid:['Середні','Mid','Средние'],treb:['Високі','Treble','Высокие'],
p_flat:['Рівний','Flat','Ровный'],p_bass:['Бас','Bass boost','Бас'],p_voice:['Голос','Voice','Голос'],p_bright:['Яскравий','Bright','Яркий'],p_work:['Тренування','Workout','Тренировка'],
norm:['Вирівнювати гучність між треками','Level volume between tracks','Выравнивать громкость между треками'],
normH:['Кожен трек один раз аналізується й отримує свою поправку, щоб тихі та гучні записи звучали однаково.','Each track is analysed once and gets its own correction so quiet and loud recordings sound alike.','Каждый трек один раз анализируется и получает свою поправку, чтобы тихие и громкие записи звучали одинаково.'],
comp:['Компресор (вирівнює гучні й тихі місця в треку)','Compressor (evens out loud and quiet parts inside a track)','Компрессор (выравнивает громкие и тихие места в треке)'],
compH:['Корисний у залі: тихі місця менше тонуть у шумі.','Handy in the gym: quiet parts get lost in the noise less.','Полезен в зале: тихие места меньше тонут в шуме.'],
fxH:['Ефекти працюють через Web Audio. Якщо на телефоні звук зникає при згорнутому застосунку або заблокованому екрані, вимкніть їх і перезапустіть застосунок.','Effects use Web Audio. If on your phone the sound stops when the app is minimized or the screen is locked, turn them off and restart the app.','Эффекты работают через Web Audio. Если на телефоне звук пропадает при свёрнутом приложении или заблокированном экране, отключите их и перезапустите приложение.'],
an:['Аналіз','Analysing','Анализ'],
added:['Додано треків','Tracks added','Добавлено треков'],bad:['Не вдалося додати (формат не підтримується):','Could not add (unsupported format):','Не удалось добавить (формат не поддерживается):'],
full:['Немає місця на пристрої.','Not enough storage on this device.','Нет места на устройстве.'],
lost:['Файл не знайдено в пам’яті:','File missing from storage:','Файл не найден в памяти:'],noPlay:['Не вдалося відтворити:','Could not play:','Не удалось воспроизвести:'],
used:['Музика на пристрої','Music on this device','Музыка на устройстве'],of:['з доступних','of available','из доступных'],mb:['МБ','MB','МБ'],gb:['ГБ','GB','ГБ']};
const MODES=['seq','loop','one','shuffle','random','once'],ICON={seq:'➡',loop:'🔁',one:'🔂',shuffle:'🔀',random:'🎲',once:'⏹'};
const PRE={flat:[0,0,0],bass:[6,0,-1],voice:[-2,4,1],bright:[0,0,5],work:[4,-1,3]};
const LS='repup-music',DBN='repup-music',TARGET=-16,MAXB=150*1048576;
const def=()=>({tracks:[],lists:[],mode:'seq',eq:{p:'flat',b:0,m:0,t:0},norm:false,comp:false,vol:1,list:'all',cur:''});
let L=0,host=null,wired=false,S=def();
try{const j=JSON.parse(localStorage.getItem(LS));if(j&&Array.isArray(j.tracks))S=Object.assign(def(),j)}catch(e){}
S.eq=Object.assign({p:'flat',b:0,m:0,t:0},S.eq);if(!MODES.includes(S.mode))S.mode='seq';if(!Array.isArray(S.lists))S.lists=[];
S.vol=Math.min(1,Math.max(0,+S.vol));if(!isFinite(S.vol))S.vol=1;
const U={view:S.list,edit:false,newOpen:false,name:'',q:'',msg:'',busy:false,seeking:false,sure:'',open:false,an:'',est:null};
let H=[],bag=[],url='',tok=0,unl=false,G=null,errN=0,aq=false;
const t=k=>T[k][L],esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const fmt=s=>{s=Math.max(0,Math.round(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const sg=n=>(n>0?'+':'')+n+' dB';
const save=()=>{try{S.list=S.list||'all';localStorage.setItem(LS,JSON.stringify(S))}catch(e){}};
const track=id=>S.tracks.find(x=>x.id===id);
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

// ---- сховище файлів (IndexedDB)
let dbp=null;
const db=()=>dbp||(dbp=new Promise((res,rej)=>{const r=indexedDB.open(DBN,1);r.onupgradeneeded=()=>r.result.createObjectStore('b');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
const tx=async(mode,fn)=>{const d=await db();return new Promise((res,rej)=>{const q=d.transaction('b',mode);let out;const r=fn(q.objectStore('b'));r.onsuccess=()=>{out=r.result};q.oncomplete=()=>res(out);q.onabort=q.onerror=()=>rej(q.error||r.error)})};
const bPut=(id,b)=>tx('readwrite',s=>s.put(b,id)),bGet=id=>tx('readonly',s=>s.get(id)),bDel=id=>tx('readwrite',s=>s.delete(id)),bClr=()=>tx('readwrite',s=>s.clear());

// ---- програвач
const au=new Audio();au.preload='auto';au.volume=S.vol;au.loop=S.mode==='one';
const loaded=()=>!!url&&au.src===url;
const playing=()=>loaded()&&!au.paused;
const silent=()=>{const n=800,b=new Uint8Array(44+n),d=new DataView(b.buffer),w=(o,s)=>[...s].forEach((c,i)=>{b[o+i]=c.charCodeAt(0)});
  w(0,'RIFF');d.setUint32(4,36+n,true);w(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,8000,true);d.setUint32(28,8000,true);d.setUint16(32,1,true);d.setUint16(34,8,true);w(36,'data');d.setUint32(40,n,true);b.fill(128,44);
  return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))};
// Safari дозволяє програвати пізніше лише елементу, який уже «розбудили» дотиком користувача
function unlock(){if(unl||url)return;unl=true;try{au.src=silent();au.play().catch(()=>{})}catch(e){}}

// граф Web Audio створюється лише коли потрібні ефекти (після створення елемент назавжди йде через нього)
const needGraph=()=>S.norm||S.comp||S.eq.b||S.eq.m||S.eq.t;
function graph(){
  if(G)return G;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
  try{const c=new AC(),mk=(ty,f,q)=>{const n=c.createBiquadFilter();n.type=ty;n.frequency.value=f;if(q)n.Q.value=q;return n};
    G={c,src:c.createMediaElementSource(au),tg:c.createGain(),lo:mk('lowshelf',120),mi:mk('peaking',1000,.9),hi:mk('highshelf',6000),cp:c.createDynamicsCompressor(),lm:c.createDynamicsCompressor(),out:c.createGain()};
    const set=(n,o)=>{for(const k in o)n[k].value=o[k]};
    set(G.cp,{threshold:-30,knee:20,ratio:4,attack:.01,release:.25});
    set(G.lm,{threshold:-1,knee:0,ratio:20,attack:.002,release:.1});   // захисний лімітер від перевантаження
    route();fx();return G}catch(e){G=null;return null}
}
function route(){
  if(!G)return;const g=G;[g.src,g.tg,g.lo,g.mi,g.hi,g.cp,g.lm,g.out].forEach(n=>{try{n.disconnect()}catch(e){}});
  const ch=[g.src,g.tg,g.lo,g.mi,g.hi,...(S.comp?[g.cp]:[]),g.lm,g.out,g.c.destination];for(let i=0;i<ch.length-1;i++)ch[i].connect(ch[i+1]);
}
function fx(){
  if(!G)return;G.lo.gain.value=S.eq.b;G.mi.gain.value=S.eq.m;G.hi.gain.value=S.eq.t;G.out.gain.value=S.vol;au.volume=1;applyGain();
}
function applyGain(){if(G){const tr=track(S.cur);G.tg.gain.value=S.norm&&tr&&tr.g?tr.g:1}}
function setVol(v){
  S.vol=v;if(G){G.out.gain.value=v;au.volume=1;return}
  au.volume=v;if(Math.abs(au.volume-v)>.01){graph();fx()}   // iOS не дає міняти гучність елемента — тоді через Web Audio
}
const resume=()=>{if(needGraph())graph();try{G?.c.resume()}catch(e){}};

// ---- аналіз гучності: наближена середня гучність (RMS із відкиданням тиші) на зниженій частоті дискретизації
async function gainFor(blob){
  if(blob.size>MAXB)return 1;
  const AC=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!AC)return 1;
  const ab=await blob.arrayBuffer(),oc=new AC(1,1,11025),buf=await new Promise((res,rej)=>{const p=oc.decodeAudioData(ab,res,rej);p?.catch?.(rej)});
  const n=buf.length,ch=buf.numberOfChannels,blk=Math.max(1,Math.round(buf.sampleRate*.4)),data=Array.from({length:ch},(_,c)=>buf.getChannelData(c)),pw=[];let peak=0;
  for(let s=0;s<n;s+=blk){const e=Math.min(n,s+blk);let sum=0;for(let c=0;c<ch;c++){const d=data[c];for(let i=s;i<e;i++){const v=d[i];sum+=v*v;const a=v<0?-v:v;if(a>peak)peak=a}}pw.push(sum/((e-s)*ch))}
  const db10=p=>10*Math.log10(Math.max(p,1e-12)),g1=pw.filter(p=>db10(p)>-70);if(!g1.length)return 1;
  const l0=db10(g1.reduce((a,b)=>a+b,0)/g1.length),g2=g1.filter(p=>db10(p)>l0-10),lv=db10(g2.reduce((a,b)=>a+b,0)/g2.length);
  let g=Math.pow(10,(TARGET-lv)/20);g=Math.min(g,3.98,peak>0?1/peak:3.98);g=Math.max(g,.2);return Math.round(g*1000)/1000;
}
async function analyzeAll(){
  if(aq)return;aq=true;
  try{const todo=S.tracks.filter(x=>x.g===undefined);let n=0;
    for(const tr of todo){U.an=(++n)+'/'+todo.length;draw();
      try{const b=await bGet(tr.id);tr.g=b?await gainFor(b):1}catch(e){tr.g=1}
      save();if(S.cur===tr.id)applyGain()}}
  finally{aq=false;U.an='';draw()}
}

// ---- черга
const qids=()=>(S.list==='all'?S.tracks.map(x=>x.id):S.lists.find(l=>l.id===S.list)?.ids||[]).filter(track);
function pickNext(auto){
  const q=qids();if(!q.length)return null;const i=q.indexOf(S.cur),m=S.mode;
  if(m==='shuffle'){while(bag.length&&!q.includes(bag.at(-1)))bag.pop();if(!bag.length)bag=shuf(q.filter(x=>x!==S.cur||q.length===1));return bag.pop()}
  if(m==='random'){const o=q.length>1?q.filter(x=>x!==S.cur):q;return o[Math.random()*o.length|0]}
  if(auto&&m==='once')return null;
  if(auto&&m==='one')return S.cur;
  if(i<0)return q[0];
  if(i+1<q.length)return q[i+1];
  return auto&&m==='seq'?null:q[0];
}
async function start(id,o={}){
  const tr=track(id);if(!tr)return;const my=++tok;
  if(S.cur&&S.cur!==id&&!o.back){H.push(S.cur);if(H.length>100)H.shift()}
  S.cur=id;bag=bag.filter(x=>x!==id);save();draw();dock();
  let blob;try{blob=await bGet(id)}catch(e){}
  if(my!==tok)return;
  if(!blob){U.msg=t('lost')+' '+tr.name;await removeTrack(id);if(my===tok&&++errN<5)next(true);return}
  if(url)URL.revokeObjectURL(url);
  url=URL.createObjectURL(blob);au.src=url;au.loop=S.mode==='one';applyGain();meta();
  try{await au.play();errN=0}catch(e){if(my===tok&&e?.name!=='AbortError')U.msg=t('noPlay')+' '+tr.name}
  if(S.norm&&tr.g===undefined)analyzeAll();
  draw();dock();
}
function stopPlay(){au.pause();try{au.currentTime=0}catch(e){}draw();dock()}
function next(auto){const id=pickNext(auto);if(id)start(id);else stopPlay()}
function prev(){
  if(loaded()&&au.currentTime>3){au.currentTime=0;return}
  if(S.mode==='shuffle'||S.mode==='random'){const p=H.pop();if(p&&track(p))return start(p,{back:1});if(loaded())au.currentTime=0;return}
  const q=qids(),i=q.indexOf(S.cur),id=i>0?q[i-1]:q.at(-1);if(id)start(id);
}
function toggle(){
  unlock();resume();
  if(!S.cur||!track(S.cur)){const q=qids();if(q.length)start(S.mode==='shuffle'||S.mode==='random'?q[Math.random()*q.length|0]:q[0]);return}
  if(!loaded())return void start(S.cur);
  if(au.paused)au.play().catch(()=>{});else au.pause();
}
async function removeTrack(id){
  S.tracks=S.tracks.filter(x=>x.id!==id);S.lists.forEach(l=>{l.ids=l.ids.filter(x=>x!==id)});bag=[];H=H.filter(x=>x!==id);
  try{await bDel(id)}catch(e){}
  if(S.cur===id){tok++;au.pause();if(url){URL.revokeObjectURL(url);url=''}au.removeAttribute('src');try{au.load()}catch(e){}S.cur=''}
  save();draw();dock();
}

// ---- додавання файлів
const probe=f=>new Promise((res,rej)=>{
  const a=new Audio(),u=URL.createObjectURL(f);let fin=false;
  const end=(fn,v)=>{if(fin)return;fin=true;URL.revokeObjectURL(u);a.removeAttribute('src');fn(v)};
  a.preload='metadata';a.onloadedmetadata=()=>end(res,isFinite(a.duration)?a.duration:0);a.onerror=()=>end(rej,new Error('fmt'));setTimeout(()=>end(rej,new Error('timeout')),20000);a.src=u});
async function addFiles(files){
  if(!files.length||U.busy)return;U.busy=true;U.msg='';let ok=0;const bad=[];
  try{navigator.storage?.persist?.()}catch(e){}
  const pl=S.lists.find(l=>l.id===U.view);
  for(const f of files){
    try{const dur=await probe(f),id=uid();await bPut(id,f);
      S.tracks.push({id,name:f.name.replace(/\.[^.]+$/,'').slice(0,120),dur:Math.round(dur),size:f.size});if(pl)pl.ids.push(id);ok++;save();draw()}
    catch(e){if(e?.name==='QuotaExceededError'){U.msg=t('full');break}bad.push(f.name)}
  }
  U.busy=false;bag=[];if(ok&&!U.msg)U.msg=t('added')+': '+ok;if(bad.length)U.msg=(U.msg?U.msg+'. ':'')+t('bad')+' '+bad.slice(0,3).join(', ')+(bad.length>3?'…':'');
  save();draw();dock();if(S.norm)analyzeAll();estimate();
}
function estimate(){try{navigator.storage?.estimate?.().then(e=>{U.est=e;const el=document.getElementById('mest');if(el)el.textContent=estTxt()})}catch(e){}}
const size=b=>b>=1073741824?(b/1073741824).toFixed(1)+' '+t('gb'):(b<1e7?(b/1048576).toFixed(1):Math.round(b/1048576))+' '+t('mb');
const estTxt=()=>{const own=S.tracks.reduce((a,x)=>a+(x.size||0),0);return t('used')+': '+S.tracks.length+' · '+size(own)+(U.est?.quota?' ('+t('of')+' '+size(U.est.quota)+')':'')};

// ---- Media Session (кнопки на екрані блокування)
function meta(){
  const ms=navigator.mediaSession,tr=track(S.cur);if(!ms||!tr||typeof MediaMetadata==='undefined')return;
  try{ms.metadata=new MediaMetadata({title:tr.name,artist:'RepUp',album:listName(S.list)})}catch(e){}
}
try{const ms=navigator.mediaSession;if(ms)for(const[a,f]of[['play',()=>{unlock();resume();if(loaded())au.play().catch(()=>{});else toggle()}],['pause',()=>au.pause()],['previoustrack',prev],['nexttrack',()=>next(false)],['seekto',e=>{if(loaded())au.currentTime=e.seekTime}]])try{ms.setActionHandler(a,f)}catch(e){}}catch(e){}
const listName=id=>id==='all'?t('all'):(S.lists.find(l=>l.id===id)?.name||t('all'));

// ---- відображення
function player(){
  const tr=track(S.cur),pl=playing(),d=loaded()&&isFinite(au.duration)?au.duration:tr?.dur||0,p=loaded()&&d?Math.round(au.currentTime/d*1000):0;
  return '<section class="card stack"><div><b id="mnow">'+esc(tr?tr.name:t('nothing'))+'</b><br><small>'+esc(listName(S.list))+'</small></div>'+
    '<input type="range" id="mseek" min="0" max="1000" value="'+p+'" aria-label="'+t('seek')+'"'+(tr?'':' disabled')+'><div class="row between"><small id="mt1">'+fmt(loaded()?au.currentTime:0)+'</small><small id="mt2">'+fmt(d)+'</small></div>'+
    '<div class="row" style="justify-content:center"><button data-m="prev" aria-label="'+t('prev')+'">⏮</button><button class="primary" data-m="play" style="min-width:72px" aria-label="'+t('play')+'">'+(pl?'⏸':'▶')+'</button><button data-m="next" aria-label="'+t('next')+'">⏭</button></div>'+
    '<div class="chips">'+MODES.map(m=>'<button data-m="mode" data-v="'+m+'" aria-pressed="'+(S.mode===m)+'">'+ICON[m]+' '+t('m_'+m)+'</button>').join('')+'</div><small>'+t('h_'+S.mode)+'</small></section>';
}
function rows(){
  const cur=S.lists.find(l=>l.id===U.view),ids=(cur?cur.ids:S.tracks.map(x=>x.id)).filter(track),q=U.q.trim().toLowerCase();
  const items=ids.filter(id=>!q||track(id).name.toLowerCase().includes(q));
  if(!items.length)return '<small>'+t(S.tracks.length?'emptyL':'empty')+'</small>';
  return items.map(id=>{const x=track(id),on=S.cur===id&&S.list===U.view,pos=cur?cur.ids.indexOf(id):0;
    return '<div class="row mrow"><button class="mt'+(on?' on':'')+'" data-m="pid" data-v="'+id+'">'+(on&&playing()?'⏸':'▶')+' '+esc(x.name)+'</button><small>'+fmt(x.dur)+'</small>'+
      (U.edit?(cur?'<button data-m="up" data-v="'+id+'" aria-label="↑"'+(pos?'':' disabled')+'>↑</button><button data-m="dn" data-v="'+id+'" aria-label="↓"'+(pos<cur.ids.length-1?'':' disabled')+'>↓</button><button data-m="rmp" data-v="'+id+'" aria-label="'+t('rmp')+'">✕</button>'
        :'<button data-m="del" data-v="'+id+'"'+(U.sure===id?' class="fail"':'')+'>'+t(U.sure===id?'sure':'del')+'</button>'):'')+'</div>'}).join('');
}
function library(){
  const cur=S.lists.find(l=>l.id===U.view);
  return '<section class="card stack"><h2>'+t('lib')+'</h2><div class="chips"><button data-m="view" data-v="all" aria-pressed="'+!cur+'">'+t('all')+'</button>'+
    S.lists.map(l=>'<button data-m="view" data-v="'+l.id+'" aria-pressed="'+(cur===l)+'">'+esc(l.name)+'</button>').join('')+'<button data-m="newpl" aria-label="'+t('newPl')+'">＋</button></div>'+
    (U.newOpen?'<div class="row"><input data-in="nm" maxlength="60" placeholder="'+t('plName')+'" aria-label="'+t('plName')+'" value="'+esc(U.name)+'"><button class="primary" data-m="mkpl">'+t('create')+'</button></div>':'')+
    '<div class="row" style="flex-wrap:wrap"><button class="primary" data-m="pick"'+(U.busy?' disabled':'')+'>'+t('add')+'</button><button data-m="playl"'+(S.tracks.length?'':' disabled')+'>'+t('playL')+'</button><button data-m="edit" aria-pressed="'+U.edit+'">'+t(U.edit?'done':'edit')+'</button></div>'+
    '<input type="file" id="mfile" hidden multiple accept="audio/*,.mp3,.m4a,.aac,.flac,.ogg,.opus,.wav">'+
    (U.edit&&cur?'<label>'+t('name')+'<input data-in="pn" maxlength="60" value="'+esc(cur.name)+'"></label>':'')+
    (S.tracks.length>8?'<input data-in="q" type="search" placeholder="'+t('search')+'" aria-label="'+t('search')+'" value="'+esc(U.q)+'">':'')+
    '<div id="mrows" class="stack" style="gap:4px">'+rows()+'</div>'+
    (U.edit&&cur?'<h2 style="margin-top:8px">'+t('addTo')+'</h2>'+S.tracks.map(x=>'<label class="ck"><input type="checkbox" data-ck="'+x.id+'"'+(cur.ids.includes(x.id)?' checked':'')+'>'+esc(x.name)+'</label>').join('')+
      '<button data-m="delpl"'+(U.sure==='pl'?' class="fail"':'')+'>'+t(U.sure==='pl'?'sure':'delPl')+'</button>':'')+
    (U.edit&&!cur&&S.tracks.length?'<button data-m="clr"'+(U.sure==='clr'?' class="fail"':'')+'>'+t(U.sure==='clr'?'sure':'clr')+'</button>':'')+
    '<small>'+t('fmts')+'</small><small id="mest">'+estTxt()+'</small>'+(U.msg?'<p role="status">'+esc(U.msg)+'</p>':'')+'</section>';
}
function sound(){
  const e=S.eq,sl=(k,l)=>'<label>'+l+' <small id="eq'+k+'">'+sg(e[k])+'</small><input type="range" min="-12" max="12" step="1" value="'+e[k]+'" data-eq="'+k+'"></label>';
  return '<section class="card stack"><div class="row between"><h2>'+t('snd')+'</h2><button data-m="snd" aria-expanded="'+U.open+'" aria-label="'+t('snd')+'">'+(U.open?'▴':'▾')+'</button></div>'+(U.open?
    '<label>'+t('vol')+'<input type="range" min="0" max="100" value="'+Math.round(S.vol*100)+'" data-vol="1"></label>'+
    '<div class="chips">'+Object.keys(PRE).map(p=>'<button data-m="pre" data-v="'+p+'" aria-pressed="'+(e.p===p)+'">'+t('p_'+p)+'</button>').join('')+'</div>'+sl('b',t('bass'))+sl('m',t('mid'))+sl('t',t('treb'))+
    '<label class="ck"><input type="checkbox" data-fx="norm"'+(S.norm?' checked':'')+'>'+t('norm')+'</label><small id="man">'+t('normH')+(U.an?' · '+t('an')+' '+U.an:'')+'</small>'+
    '<label class="ck"><input type="checkbox" data-fx="comp"'+(S.comp?' checked':'')+'>'+t('comp')+'</label><small>'+t('compH')+'</small><small>'+t('fxH')+'</small>':'')+'</section>';
}
const html=()=>player()+library()+sound();
function draw(){
  if(host?.isConnected&&host.dataset.v==='mu'){
    const a=document.activeElement;if(a&&host.contains(a)&&a.matches('input[data-in]'))return;   // не збиваємо введення
    host.innerHTML=html()}
}
function tick(){
  if(!loaded())return;
  const d=au.duration,c=au.currentTime;
  if(host?.isConnected&&host.dataset.v==='mu'){
    const a=document.getElementById('mt1'),b=document.getElementById('mt2'),s=document.getElementById('mseek');
    if(a&&!U.seeking)a.textContent=fmt(c);if(b&&isFinite(d))b.textContent=fmt(d);if(s&&!U.seeking&&isFinite(d)&&d>0)s.value=Math.round(c/d*1000)}
  try{if(navigator.mediaSession?.setPositionState&&isFinite(d)&&d>0)navigator.mediaSession.setPositionState({duration:d,position:Math.min(c,d),playbackRate:1})}catch(e){}
}
function dock(){
  const d=document.getElementById('dockM');if(!d)return;const tr=track(S.cur);
  if(!tr){d.hidden=true;d.innerHTML='';return}
  d.hidden=false;d.innerHTML='<button class="dt" data-m="open">🎵 '+esc(tr.name)+'</button><button data-m="prev" aria-label="'+t('prev')+'">⏮</button><button data-m="play" aria-label="'+t('play')+'">'+(playing()?'⏸':'▶')+'</button><button data-m="next" aria-label="'+t('next')+'">⏭</button>';
}

// ---- дії
const unfocus=()=>{try{document.activeElement?.blur()}catch(e){}};
function act(a,b){
  const v=b?.dataset?.v;unlock();U.msg='';unfocus();
  if(a==='open'){window.RepUpGo?.('mu');return}
  if(a==='play'){toggle();return}
  if(a==='prev'){resume();prev();return}
  if(a==='next'){resume();next(false);return}
  if(a==='mode'){S.mode=v;bag=[];au.loop=v==='one';save();draw();return}
  if(a==='pid'){resume();S.list=U.view;bag=[];save();if(S.cur===v&&loaded()){if(au.paused)au.play().catch(()=>{});else au.pause();draw()}else start(v);return}
  if(a==='playl'){resume();S.list=U.view;bag=[];const q=qids();if(q.length)start(S.mode==='shuffle'||S.mode==='random'?q[Math.random()*q.length|0]:q[0]);save();return}
  if(a==='view'){U.view=v;U.sure='';U.q='';save();draw();return}
  if(a==='edit'){U.edit=!U.edit;U.sure='';draw();return}
  if(a==='newpl'){U.newOpen=!U.newOpen;draw();return}
  if(a==='mkpl'){const l={id:uid(),name:U.name.trim().slice(0,60)||t('plN')+' '+(S.lists.length+1),ids:[]};S.lists.push(l);U.view=l.id;U.name='';U.newOpen=false;U.edit=true;save();draw();return}
  if(a==='pick'){document.getElementById('mfile')?.click();return}
  if(a==='snd'){U.open=!U.open;draw();return}
  if(a==='pre'){const p=PRE[v];if(p){S.eq={p:v,b:p[0],m:p[1],t:p[2]};if(needGraph())graph();fx();resume();save();draw()}return}
  if(['del','delpl','clr'].includes(a)){
    const k=a==='del'?v:a==='delpl'?'pl':'clr';
    if(U.sure!==k){U.sure=k;draw();setTimeout(()=>{if(U.sure===k){U.sure='';draw()}},3000);return}
    U.sure='';
    if(a==='del')removeTrack(v);
    else if(a==='delpl'){S.lists=S.lists.filter(l=>l.id!==U.view);if(S.list===U.view)S.list='all';U.view='all';U.edit=false;bag=[];save();draw()}
    else{tok++;au.pause();if(url){URL.revokeObjectURL(url);url=''}au.removeAttribute('src');S.tracks=[];S.lists.forEach(l=>{l.ids=[]});S.cur='';bag=[];H=[];bClr().catch(()=>{});save();draw();dock();estimate()}
    return}
  const l=S.lists.find(x=>x.id===U.view);
  if(l&&(a==='up'||a==='dn'||a==='rmp')){const i=l.ids.indexOf(v);if(i<0)return;
    if(a==='rmp')l.ids.splice(i,1);else{const j=a==='up'?i-1:i+1;if(j<0||j>=l.ids.length)return;[l.ids[i],l.ids[j]]=[l.ids[j],l.ids[i]]}
    bag=[];save();draw()}
}
function wire(){
  if(wired)return;wired=true;
  host.addEventListener('click',ev=>{const b=ev.target.closest('[data-m]');if(b&&host.dataset.v==='mu')act(b.dataset.m,b)});
  host.addEventListener('input',ev=>{const el=ev.target,d=el.dataset;
    if(d.eq){S.eq[d.eq]=+el.value;S.eq.p='custom';const x=document.getElementById('eq'+d.eq);if(x)x.textContent=sg(S.eq[d.eq]);if(needGraph())graph();fx();resume();save()}
    else if(d.vol){setVol(+el.value/100);save()}
    else if(el.id==='mseek'){U.seeking=true;const x=document.getElementById('mt1'),dd=loaded()&&isFinite(au.duration)?au.duration:0;if(x)x.textContent=fmt(+el.value/1000*dd)}
    else if(d.in==='q'){U.q=el.value;const r=document.getElementById('mrows');if(r)r.innerHTML=rows()}
    else if(d.in==='nm')U.name=el.value});
  host.addEventListener('change',ev=>{const el=ev.target,d=el.dataset;
    if(el.id==='mseek'){if(loaded()&&isFinite(au.duration))au.currentTime=+el.value/1000*au.duration;U.seeking=false}
    else if(el.id==='mfile'){const f=[...el.files];el.value='';addFiles(f)}
    else if(d.eq)draw()
    else if(d.fx){S[d.fx]=el.checked;save();if(el.checked)graph();route();fx();resume();if(d.fx==='norm'&&el.checked)analyzeAll();else draw()}
    else if(d.ck){const l=S.lists.find(x=>x.id===U.view);if(l){const i=l.ids.indexOf(d.ck);if(el.checked&&i<0)l.ids.push(d.ck);else if(!el.checked&&i>=0)l.ids.splice(i,1);bag=[];save();const r=document.getElementById('mrows');if(r)r.innerHTML=rows()}}
    else if(d.in==='pn'){const l=S.lists.find(x=>x.id===U.view);if(l){l.name=el.value.trim().slice(0,60)||l.name;save();unfocus();draw()}}});
  host.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&ev.target.dataset?.in==='nm'){ev.preventDefault();act('mkpl')}});
}
document.getElementById('dockM')?.addEventListener('click',ev=>{const b=ev.target.closest('[data-m]');if(b)act(b.dataset.m,b)});
au.addEventListener('ended',()=>{if(loaded())next(true)});
au.addEventListener('play',()=>{if(loaded()){draw();dock()}});au.addEventListener('pause',()=>{if(loaded()){draw();dock()}});
au.addEventListener('timeupdate',tick);au.addEventListener('durationchange',tick);
au.addEventListener('error',()=>{if(!loaded())return;const tr=track(S.cur);U.msg=t('noPlay')+' '+(tr?.name||'');if(++errN<3)next(true);else{errN=0;draw()}});
dock();

window.RepUpMusic={
  show(el,lang){host=el;L=lang;wire();U.view=S.lists.some(l=>l.id===U.view)||U.view==='all'?U.view:'all';U.sure='';draw();dock();estimate()},
  sync(lang){L=lang;dock()},
  _t:{S,pickNext,qids,gainFor,get bag(){return bag},get G(){return G},au}   // для тестів
};
