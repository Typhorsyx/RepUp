// RepUp: таймер і секундомір. Час рахується за годинником (а не за кроками), тому не збивається,
// а стан зберігається: відлік переживає перезавантаження сторінки. Результат можна записати в підхід вправи «Час».
const T={
tim:['Таймер','Timer','Таймер'],sw:['Секундомір','Stopwatch','Секундомер'],
start:['Старт','Start','Старт'],pause:['Пауза','Pause','Пауза'],cont:['Далі','Resume','Дальше'],reset:['Скинути','Reset','Сбросить'],lap:['Коло','Lap','Круг'],
cus:['м:сс або секунди','m:ss or seconds','м:сс или секунды'],ok:['OK','OK','OK'],
done:['Час вийшов','Time is up','Время вышло'],
res:['Результат','Result','Результат'],rec:['Записати в підхід','Save to set','Записать в подход'],
pick:['Підхід вправи «Час»','Set of a “Time” exercise','Подход упражнения «Время»'],
none:['У відкритому тренуванні немає вправ типу «Час». Додайте таку вправу в режимі редагування й оберіть тип «Час».','The open workout has no “Time” exercises. Add one in edit mode and choose the “Time” type.','В открытой тренировке нет упражнений типа «Время». Добавьте такое упражнение в режиме редактирования и выберите тип «Время».'],
saved:['Записано','Saved','Записано'],pset:['підхід','set','подход'],workout:['Тренування','Workout','Тренировка'],
snd:['Звуковий сигнал','Sound alert','Звуковой сигнал'],vib:['Вібрація','Vibration','Вибрация'],wake:['Не гасити екран, поки йде відлік','Keep the screen on while running','Не гасить экран, пока идёт отсчёт'],
hint:['Якщо згорнути застосунок надовго, телефон може призупинити сторінку: сигнал тоді спрацює, коли ви повернетесь.','If the app stays minimized for long, the phone may pause the page: the alert will then fire when you come back.','Если надолго свернуть приложение, телефон может приостановить страницу: сигнал сработает, когда вы вернётесь.'],
ntf:['Таймер завершено','Timer finished','Таймер завершён'],sec:['с','s','с'],laps:['Кола','Laps','Круги'],bound:['Для вправи','For exercise','Для упражнения']};
const KEY='repup-timer',PRE=[30,60,90,120,180,300],MAX=86399;
const def=()=>({m:'t',dur:60,left:60000,end:0,run:false,done:false,s0:0,acc:0,laps:[],snd:true,vib:true,wake:true,sel:'',bound:false,nd:false});
let S=def(),L=0,host=null,wired=false,iv=0,ac=null,wl=null;const U={msg:''};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY))||{})}catch(e){}
S.dur=Math.min(MAX,Math.max(1,Math.round(+S.dur)||60));if(!Array.isArray(S.laps))S.laps=[];if(S.m!=='s')S.m='t';
if(S.m==='t'&&S.run&&S.end<=Date.now()){S.run=false;S.left=0;S.done=true;S.nd=true}   // закінчився, поки застосунок був закритий
const t=k=>T[k][L],esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const now=()=>Date.now(),left=()=>S.run&&S.m==='t'?Math.max(0,S.end-now()):S.left,ms=()=>S.acc+(S.run&&S.m==='s'?now()-S.s0:0);
const clk=s=>{s=Math.max(0,Math.round(+s||0));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),r=String(s%60).padStart(2,'0');return h?h+':'+String(m).padStart(2,'0')+':'+r:m+':'+r};
const cs=v=>clk(Math.floor(v/1000))+'.'+String(Math.floor(v/10)%100).padStart(2,'0');
const tsec=v=>{const s=String(v??'').trim().replace(/,/g,'.');if(!s)return 0;if(s.includes(':')){const p=s.split(':').map(Number);return p.length<=3&&p.every(n=>isFinite(n)&&n>=0)?p.reduce((a,n)=>a*60+n,0):0}const n=parseFloat(s);return n>0?n:0};
const res=()=>S.m==='t'?Math.round((S.dur*1000-left())/1000):Math.round(ms()/1000);
const big=()=>S.m==='t'?clk(Math.ceil(left()/1000)):clk(Math.floor(ms()/1000))+'<small>.'+String(Math.floor(ms()/10)%100).padStart(2,'0')+'</small>';
const text=()=>S.nd&&!S.run?t('done'):S.m==='t'?clk(Math.ceil(left()/1000)):cs(ms());
const sets=()=>{try{return window.RepUpData?.timeSets?.()||[]}catch(e){return[]}};
const key=o=>o.k+'|'+o.i+'|'+o.j;

// ---- звук, вібрація, екран
function audio(){if(!ac){const AC=window.AudioContext||window.webkitAudioContext;if(AC)try{ac=new AC()}catch(e){}}try{ac?.resume?.()}catch(e){}return ac}
function beep(n=3){const c=ac;if(!c||!S.snd)return;
  for(let i=0;i<n;i++){const o=c.createOscillator(),g=c.createGain(),t0=c.currentTime+i*.28;o.frequency.value=i===n-1?1175:880;o.connect(g);g.connect(c.destination);
    g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.35,t0+.02);g.gain.linearRampToValueAtTime(0,t0+.2);o.start(t0);o.stop(t0+.22)}}
async function wake(on){
  try{if(on&&S.wake&&navigator.wakeLock&&!wl&&document.visibilityState==='visible'){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}
    else if(!on&&wl){const w=wl;wl=null;await w.release()}}catch(e){wl=null}
}
function notify(){
  try{if(typeof Notification!=='undefined'&&Notification.permission==='granted'&&localStorage.getItem('repup-notif')==='1'&&navigator.serviceWorker)
    navigator.serviceWorker.ready.then(r=>r.showNotification('RepUp',{body:t('ntf'),icon:'icon-192.png',tag:'repup-timer'})).catch(()=>{})}catch(e){}
}

// ---- керування
function loop(){clearInterval(iv);if(S.run)iv=setInterval(tick,100)}
function tick(){
  if(S.run&&S.m==='t'&&S.end<=now()){finish();return}
  const b=document.getElementById('tbig');if(b&&host?.isConnected&&host.dataset.v==='tm')b.innerHTML=big();
  const d=document.getElementById('dtT');if(d)d.textContent=text();
}
function finish(){
  S.run=false;S.left=0;S.done=true;S.nd=!(host?.isConnected&&host.dataset.v==='tm');save();loop();wake(false);
  beep();if(S.vib)try{navigator.vibrate?.([250,120,250,120,500])}catch(e){}
  if(document.hidden)notify();draw();dock();
}
function start(){
  audio();const n=now();
  if(S.m==='t'){if(S.done||S.left<=0){S.left=S.dur*1000;S.done=false}S.end=n+S.left}else S.s0=n;
  S.run=true;S.nd=false;U.msg='';save();loop();wake(true);draw();dock();tick();
}
function pause(){
  const n=now();if(S.m==='t')S.left=Math.max(0,S.end-n);else S.acc+=n-S.s0;
  S.run=false;save();loop();wake(false);draw();dock();
}
function reset(){
  S.run=false;S.done=false;S.nd=false;S.left=S.dur*1000;S.acc=0;S.laps=[];U.msg='';save();loop();wake(false);draw();dock();
}
function setDur(sec){if(S.run)return;S.dur=Math.min(MAX,Math.max(1,Math.round(sec)));S.left=S.dur*1000;S.done=false;S.nd=false;U.msg='';save();draw()}
function record(){
  const l=sets(),o=l.find(x=>key(x)===S.sel)||l.find(x=>!x.ok)||l[0];if(!o)return;
  if(window.RepUpData?.record(o.k,o.i,o.j,res())){
    const b=S.bound;S.bound=false;S.sel='';U.msg=t('saved')+': '+o.name+' · '+t('pset')+' '+(o.j+1);reset();
    if(b)window.RepUpGo?.('day');
  }
}

// ---- відображення
function html(){
  const R=res(),l=sets(),seg=['t','s'].map(v=>'<button data-t="mode" data-v="'+v+'" aria-pressed="'+(S.m===v)+'"'+(S.run&&S.m!==v?' disabled':'')+'>'+t(v==='t'?'tim':'sw')+'</button>').join('');
  const fresh=S.m==='t'?!S.run&&!S.done&&S.left===S.dur*1000:!S.run&&S.acc===0;
  let ctl;
  if(S.m==='t')ctl=(S.run?'<button class="tbtn primary" data-t="pause">'+t('pause')+'</button>':'<button class="tbtn primary" data-t="start">'+t(S.done||fresh?'start':'cont')+'</button>')+'<button class="tbtn" data-t="reset"'+(fresh?' disabled':'')+'>'+t('reset')+'</button>';
  else ctl=(S.run?'<button class="tbtn primary" data-t="pause">'+t('pause')+'</button><button class="tbtn" data-t="lap">'+t('lap')+'</button>':'<button class="tbtn primary" data-t="start">'+t(fresh?'start':'cont')+'</button>'+(fresh?'':'<button class="tbtn" data-t="reset">'+t('reset')+'</button>'));
  const dis=S.run?' disabled':'';
  const setup=S.m==='t'?'<div class="chips">'+PRE.map(v=>'<button data-t="dur" data-v="'+v+'" aria-pressed="'+(S.dur===v)+'"'+dis+'>'+clk(v)+'</button>').join('')+'</div>'+
    '<div class="row"><button data-t="adj" data-v="-10"'+dis+' aria-label="−10 '+t('sec')+'">−10</button><input id="tcus" inputmode="text" autocomplete="off" aria-label="'+t('cus')+'" placeholder="'+t('cus')+'" value="'+clk(S.dur)+'"'+dis+'><button data-t="adj" data-v="10"'+dis+' aria-label="+10 '+t('sec')+'">+10</button><button data-t="setc"'+dis+'>'+t('ok')+'</button></div>':'';
  const bnd=S.bound?l.find(x=>key(x)===S.sel):null;
  const laps=S.m==='s'&&S.laps.length?'<section class="card stack"><h2>'+t('laps')+'</h2>'+S.laps.map((v,i)=>[i,v]).reverse().slice(0,30).map(([i,v])=>'<div class="row between"><small>'+(i+1)+'</small><span class="num" style="font-size:20px">'+cs(v-(S.laps[i-1]||0))+'</span><small>'+cs(v)+'</small></div>').join('')+'</section>':'';
  let rec='';
  if(!S.run&&R>0){
    const cur=l.find(x=>key(x)===S.sel)||l.find(x=>!x.ok)||l[0];
    rec='<section class="card stack"><h2>'+t('res')+' · '+clk(R)+'</h2>'+(l.length?'<label>'+t('pick')+' <small>('+t('workout')+': '+esc(window.RepUpData?.dateLabel?.(l[0].k)||l[0].k)+')</small><select data-tsel="1">'+
      l.map(o=>'<option value="'+key(o)+'"'+(cur&&key(o)===key(cur)?' selected':'')+'>'+esc(o.name)+' · '+t('pset')+' '+(o.j+1)+(o.plan?' ('+esc(o.plan)+')':'')+(o.ok?' ✓':'')+'</option>').join('')+'</select></label><button class="primary" data-t="rec">'+t('rec')+'</button>':'<small>'+t('none')+'</small>')+'</section>';
  }
  const ck=(k,l)=>'<label class="ck"><input type="checkbox" data-tck="'+k+'"'+(S[k]?' checked':'')+'>'+l+'</label>';
  return '<div class="row tabs seg">'+seg+'</div><section class="card stack">'+(bnd?'<small>'+t('bound')+': <b>'+esc(bnd.name)+'</b> · '+t('pset')+' '+(bnd.j+1)+(bnd.plan?' ('+esc(bnd.plan)+')':'')+'</small>':'')+
    '<div class="tbig" id="tbig" role="timer">'+big()+'</div>'+(S.done&&S.m==='t'&&!S.run?'<p role="status" style="text-align:center"><b>'+t('done')+'</b></p>':'')+setup+'<div class="row">'+ctl+'</div></section>'+laps+rec+
    (U.msg?'<p role="status">'+esc(U.msg)+'</p>':'')+
    '<section class="card stack">'+ck('snd',t('snd'))+ck('vib',t('vib'))+ck('wake',t('wake'))+'<small>'+t('hint')+'</small></section>';
}
function draw(){if(host?.isConnected&&host.dataset.v==='tm')host.innerHTML=html()}
function dock(){
  const d=document.getElementById('dockT');if(!d)return;
  if(!(S.run||S.nd)){d.hidden=true;d.innerHTML='';return}
  d.hidden=false;d.innerHTML='<button class="dt" data-t="open"><span aria-hidden="true">⏱</span> <span id="dtT">'+esc(text())+'</span></button>'+(S.run?'<button data-t="pause" aria-label="'+t('pause')+'">⏸</button>':'<button data-t="dismiss" aria-label="OK">✕</button>');
}
function act(a,b){
  if(a==='open'){window.RepUpGo?.('tm');return}
  if(a==='dismiss'){S.nd=false;save();dock();return}
  if(a==='start')start();else if(a==='pause')pause();else if(a==='reset')reset();
  else if(a==='lap'){S.laps.push(ms());save();draw()}
  else if(a==='mode'){if(S.run)return;S.m=b.dataset.v==='s'?'s':'t';save();draw()}
  else if(a==='dur')setDur(+b.dataset.v);
  else if(a==='adj')setDur(S.dur+(+b.dataset.v));
  else if(a==='setc'){const v=tsec(document.getElementById('tcus')?.value);if(v>0)setDur(v);else draw()}
  else if(a==='rec')record();
}
function wire(){
  if(wired)return;wired=true;
  host.addEventListener('click',ev=>{const b=ev.target.closest('[data-t]');if(b&&host.dataset.v==='tm')act(b.dataset.t,b)});
  host.addEventListener('change',ev=>{const el=ev.target;
    if(el.dataset.tsel){S.sel=el.value;save()}
    else if(el.dataset.tck){S[el.dataset.tck]=el.checked;save();if(el.dataset.tck==='wake')wake(S.run&&el.checked)}
    else if(el.id==='tcus'){const v=tsec(el.value);if(v>0)setDur(v);else draw()}});
  host.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&ev.target.id==='tcus'){ev.preventDefault();act('setc')}});
}
document.getElementById('dockT')?.addEventListener('click',ev=>{const b=ev.target.closest('[data-t]');if(b)act(b.dataset.t,b)});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){if(S.run)wake(true);tick()}});
if(S.run)loop();
dock();

window.RepUpTimer={
  show(el,lang){host=el;L=lang;wire();if(S.nd){S.nd=false;save()}draw();dock()},
  sync(lang){L=lang;dock()},
  // з картки вправи «Час»: прив’язати до підходу й підготувати таймер (plan — верхня межа плану в секундах) або секундомір
  bind(ref,plan){
    S.sel=ref.k+'|'+ref.i+'|'+ref.j;S.bound=true;S.run=false;S.done=false;S.nd=false;S.acc=0;S.laps=[];U.msg='';
    if(plan>0){S.m='t';S.dur=Math.min(MAX,Math.round(plan));S.left=S.dur*1000}else S.m='s';
    loop();wake(false);save();dock()},
  _t:{S,tsec,clk}   // для тестів
};
