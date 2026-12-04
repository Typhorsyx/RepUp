// Необов'язкові тести 0.16: вправи «на час», таймер/секундомір, музика (потрібні Node, Playwright і ffmpeg):
//   node tests/features.test.mjs
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';
import http from 'node:http';
import {execFileSync} from 'node:child_process';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
let fails=0;const eq=(n,a,b)=>{const ok=JSON.stringify(a)===JSON.stringify(b);if(!ok)fails++;console.log((ok?'ok   ':'FAIL ')+n+(ok?'':'  got '+JSON.stringify(a)+' want '+JSON.stringify(b)))};
const yes=(n,v,extra='')=>{if(!v)fails++;console.log((v?'ok   ':'FAIL ')+n+(v?'':'  '+extra))};
const near=(n,a,b,tol)=>yes(n,Math.abs(a-b)<=tol,'got '+a+' want '+b+' ±'+tol);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

// ---- тестові аудіофайли (синус 440 Гц із різною гучністю)
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'repup-audio-'));
const enc=execFileSync('ffmpeg',['-hide_banner','-encoders']).toString();
const mk=(name,vol,codec)=>{const f=path.join(dir,name);execFileSync('ffmpeg',['-y','-v','error','-f','lavfi','-i','sine=frequency=440:duration=3','-af','volume='+vol,'-ar','44100','-ac','2',...(codec?['-c:a',codec]:[]),f]);return f};
const files={quiet:mk('quiet.wav',.8),loud:mk('loud.flac',4)};   // амплітуда ≈0.1 і ≈0.5
if(/libmp3lame/.test(enc))files.mid=mk('mid.mp3',2.4,'libmp3lame');
if(/libvorbis/.test(enc))files.ogg=mk('vorbis.ogg',2.4,'libvorbis');
const junk=path.join(dir,'broken.mp3');fs.writeFileSync(junk,'це не аудіо');

// ---- локальний сервер (IndexedDB і service worker не працюють з file://)
const MIME={'.html':'text/html','.js':'text/javascript','.png':'image/png','.webmanifest':'application/manifest+json'};
const srv=http.createServer((q,r)=>{const f=path.join(root,q.url.split('?')[0]==='/'?'index.html':decodeURIComponent(q.url.split('?')[0]));
  if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);r.end();return}
  r.writeHead(200,{'content-type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
await new Promise(r=>srv.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+srv.address().port+'/';

const br=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']}),ctx=await br.newContext({viewport:{width:360,height:740},serviceWorkers:'block'}),p=await ctx.newPage(),errs=[];
p.on('pageerror',e=>errs.push(e.message));
await ctx.addInitScript(()=>{try{localStorage.setItem('repup-guide','1')}catch(e){}});
await p.goto(url);await p.waitForFunction(()=>window.RepUpMusic&&window.RepUpTimer);
const ev=f=>p.evaluate(f);
await ev(()=>{cfg.lang=0;write(SKEY,cfg);render()});

// ================= вправи «на час»
eq('tsec',await ev(()=>[tsec('45'),tsec('1:30'),tsec('1:02:03'),tsec('1,5'),tsec(''),tsec('abc'),tsec('1:xx')]),[45,90,3723,1.5,0,0,0]);
eq('trng',await ev(()=>[trng('45-60'),trng('1:00-1:30'),trng('90'),trng(''),trng('60 – 45')]),[[45,60],[60,90],[90,90],[0,0],[45,60]]);
eq('fmtT',await ev(()=>[fmtT(45),fmtT(75),fmtT(3600),clk(5)]),['45','1:15','1:00:00','0:05']);
eq('state time',await ev(()=>['30','45','50','60','70','20','0'].map(d=>state({ok:true,t:'45-60',d},{m:'t'}))),['mid','full','full','full','over','low','fail']);
eq('state reps unchanged',await ev(()=>state({ok:true,t:'6-8',d:'7'},{})),'full');
eq('stats time',await ev(()=>{const s=stats({ex:[{m:'t',sets:[{ok:true,t:'60',d:'1:15',w:'20'},{ok:false,t:'60',d:''}]},{sets:[{ok:true,w:'50',t:'3',d:'3',dw:'50'}]}]});return[s.all,s.done,s.reps,s.kg,s.sec,s.hasT,s.hasR]}),[3,2,3,150,75,true,true]);
eq('clean keeps m',await ev(()=>{const c=clean({'2026-06-06':{ex:[{name:'Планка',m:'t',sets:[{w:'',t:'60',d:'',ok:false}]},{name:'Ривок',sets:[{w:'',t:'3',d:'',ok:false}]}],u:1}})['2026-06-06'];return[c.ex[0].m,'m' in c.ex[1],JSON.stringify(c).includes('undefined')]}),['t',false,false]);

await ev(()=>{view='day';date=iso(new Date());render()});
await p.click('[data-a=edit]');
await p.selectOption('#add [name=m]','t');
eq('form switches to time',await ev(()=>{const f=document.querySelector('#add [name=t]');return[f.placeholder,f.value,f.closest('label').firstChild.textContent]}),['45-60','','Час (с або м:с)']);
await p.fill('#add [name=name]','Планка');await p.fill('#add [name=t]','45-60');await p.fill('#add [name=n]','2');
await p.click('#add button.primary');
eq('time exercise saved',await ev(()=>[days[date].ex[0].m,days[date].ex[0].sets.length,days[date].ex[0].sets[0].t]),['t',2,'45-60']);
yes('mode toggle button',await p.locator('[data-a=mode]').count()===1);
await p.click('[data-a=edit]');
await p.click('[data-a=ok][data-j="0"]');
eq('ok fills lower bound time',await ev(()=>days[date].ex[0].sets[0].d),'45');
yes('summary has time column',(await p.locator('#sum').innerText()).includes('0:45'));
yes('plate green',await p.locator('.plate.full').count()===1);
// копія тренування зберігає тип
await ev(()=>{const d=days[date];const n=iso(new Date(Date.now()+864e5));days[n]={ex:[],note:'',u:0};date=n;render()});
await p.click('[data-a=copy]');
eq('repeat last keeps m',await ev(()=>days[date].ex[0].m),'t');
await ev(()=>{date=iso(new Date());render()});

// ---- таймер для підходу
await p.click('[data-a=tmx]');
eq('timer bound',await ev(()=>({v:view,m:RepUpTimer._t.S.m,dur:RepUpTimer._t.S.dur,b:RepUpTimer._t.S.bound,sel:RepUpTimer._t.S.sel.split('|').slice(1).join('|')})),{v:'tm',m:'t',dur:60,b:true,sel:'0|1'});
yes('bound label shown',(await p.locator('#app').innerText()).includes('Планка'));
await p.fill('#tcus','0:02');await p.press('#tcus','Enter');
eq('custom duration',await ev(()=>RepUpTimer._t.S.dur),2);
await p.click('#app [data-t=start]');
yes('dock hidden on timer page',await p.locator('#dockT').isHidden());
await sleep(900);
yes('countdown running',/0:0[12]/.test(await p.locator('#tbig').innerText()));
await sleep(1900);
eq('timer finished',await ev(()=>[RepUpTimer._t.S.run,RepUpTimer._t.S.done]),[false,true]);
yes('result card',(await p.locator('#app').innerText()).includes('0:02'));
await p.click('#app [data-t=rec]');
eq('record goes to set and back to day',await ev(()=>[view,days[date].ex[0].sets[1].d,days[date].ex[0].sets[1].ok,RepUpTimer._t.S.bound]),['day','2',true,false]);
// секундомір, коло, запис без прив’язки
await p.click('#tabTm');await p.click('#app [data-t=mode][data-v=s]');await p.click('#app [data-t=start]');
await p.waitForSelector('#dockT',{state:'attached'});
await sleep(1300);await p.click('#app [data-t=lap]');
yes('dock visible on other tab while running',await ev(()=>(view='day',render(),!document.getElementById('dockT').hidden)));
await p.click('#dockT [data-t=open]');
await p.click('#app [data-t=pause]');
const sw=await ev(()=>RepUpTimer._t.S);
yes('stopwatch counted',sw.acc>=1200&&sw.acc<3000,'acc '+sw.acc);eq('one lap',sw.laps.length,1);
yes('record card for stopwatch',(await p.locator('#app [data-t=rec]').count())===1);
// стан таймера переживає перезавантаження
await p.click('#app [data-t=reset]');await p.click('#app [data-t=mode][data-v=t]');await p.fill('#tcus','5:00');await p.press('#tcus','Enter');await p.click('#app [data-t=start]');
await p.reload();await p.waitForFunction(()=>window.RepUpTimer);
eq('timer survives reload',await ev(()=>[RepUpTimer._t.S.run,RepUpTimer._t.S.end>Date.now(),!document.getElementById('dockT').hidden]),[true,true,true]);
await p.click('#dockT [data-t=pause]');await p.click('#tabTm');await p.click('#app [data-t=reset]');
// перемикання типу вправи з підтвердженням
if(process.env.SHOTS){fs.mkdirSync(process.env.SHOTS,{recursive:true});await ev(()=>{view='day';date=iso(new Date());render()});await p.screenshot({path:process.env.SHOTS+'/day-time.png',fullPage:true});
  await p.click('[data-a=tmx]').catch(()=>{});await p.screenshot({path:process.env.SHOTS+'/timer-bound.png',fullPage:true})}
await ev(()=>{cfg.lang=0;view='day';date=iso(new Date());render()});
await p.click('[data-a=edit]');
await p.click('[data-a=mode]');
eq('mode switch asks to confirm',await ev(()=>days[date].ex[0].m),'t');
await p.click('[data-a=mode]');
eq('mode switched to reps, data cleared',await ev(()=>[days[date].ex[0].m,days[date].ex[0].sets.every(x=>!x.ok&&!x.d&&!x.t)]),[undefined,true]);
await p.click('[data-a=edit]');

// ================= вкладки на вузькому екрані
for(const w of [360,320]){await p.setViewportSize({width:w,height:740});await ev(()=>{view='day';render()});
  eq('no horizontal overflow @'+w,await ev(()=>document.documentElement.scrollWidth<=innerWidth),true);
  eq('tab labels not clipped @'+w,await ev(()=>['tabDay','tabHist'].every(i=>{const b=document.getElementById(i);return b.scrollWidth<=b.clientWidth+1})),true)}
await p.setViewportSize({width:360,height:740});

// ================= музика
await p.click('#tabMu');
eq('empty library',await ev(()=>RepUpMusic._t.S.tracks.length),0);
const names=Object.values(files);
await p.setInputFiles('#mfile',names);
await p.waitForFunction(n=>RepUpMusic._t.S.tracks.length===n,names.length,{timeout:20000});
eq('tracks imported',await ev(()=>RepUpMusic._t.S.tracks.length),names.length);
eq('durations',await ev(()=>RepUpMusic._t.S.tracks.map(x=>x.dur)),names.map(()=>3));
await p.setInputFiles('#mfile',[junk]);
await p.waitForFunction(()=>/formatted|формат|format/i.test(document.querySelector('#app [role=status]')?.textContent||''),null,{timeout:10000}).catch(()=>{});
eq('broken file rejected',await ev(()=>RepUpMusic._t.S.tracks.length),names.length);
// плейлист
await p.click('#app [data-m=newpl]');await p.fill('[data-in=nm]','Розминка');await p.press('[data-in=nm]','Enter');
eq('playlist created, edit mode',await ev(()=>[RepUpMusic._t.S.lists.length,RepUpMusic._t.S.lists[0].name,document.querySelectorAll('[data-ck]').length]),[1,'Розминка',names.length]);
await p.locator('[data-ck]').nth(0).check();await p.locator('[data-ck]').nth(1).check();
eq('tracks added to playlist',await ev(()=>RepUpMusic._t.S.lists[0].ids.length),2);
await p.click('#app [data-m=dn]:not([disabled])');
eq('reorder',await ev(()=>{const l=RepUpMusic._t.S.lists[0],tr=RepUpMusic._t.S.tracks;return l.ids[0]===tr[1].id&&l.ids[1]===tr[0].id}),true);
await p.click('#app [data-m=edit]');
// режими
const modes=await ev(()=>{const M=RepUpMusic._t,S=M.S,q=S.lists[0].ids,all=S.tracks.map(x=>x.id),out={};
  S.list=S.lists[0].id;S.cur=q[0];
  S.mode='seq';out.seq=[M.pickNext(true)===q[1],M.pickNext(false)===q[1]];S.cur=q[1];out.seqEnd=[M.pickNext(true),M.pickNext(false)===q[0]];
  S.mode='loop';out.loop=M.pickNext(true)===q[0];
  S.mode='one';out.one=[M.pickNext(true)===S.cur,M.pickNext(false)===q[0]];
  S.mode='once';out.once=[M.pickNext(true),M.pickNext(false)===q[0]];
  S.list='all';S.cur=all[0];S.mode='shuffle';M.bag.length=0;const sh=[];for(let i=0;i<all.length-1;i++)sh.push(M.pickNext(false));
  out.shuffle=[new Set(sh).size===all.length-1,!sh.includes(all[0])];
  S.mode='random';out.random=Array.from({length:60},()=>M.pickNext(false)).every(x=>x!==all[0]);
  S.mode='seq';return out});
eq('mode seq',modes.seq,[true,true]);eq('mode seq end',modes.seqEnd,[null,true]);eq('mode loop',modes.loop,true);eq('mode one',modes.one,[true,true]);eq('mode once',modes.once,[null,true]);
eq('mode shuffle unique',modes.shuffle,[true,true]);eq('mode random never same',modes.random,true);
await p.click('#app [data-m=mode][data-v=loop]');eq('mode button',await ev(()=>RepUpMusic._t.S.mode),'loop');
await p.click('#app [data-m=mode][data-v=seq]');
// відтворення
await p.click('#app [data-m=view][data-v=all]');
await p.locator('#app [data-m=pid]').first().click();
await p.waitForFunction(()=>RepUpMusic._t.au.currentTime>0.3,null,{timeout:10000});
yes('playing from IndexedDB',await ev(()=>!RepUpMusic._t.au.paused));
await p.click('#app [data-m=play]');eq('pause',await ev(()=>RepUpMusic._t.au.paused),true);
await p.click('#app [data-m=play]');eq('resume',await ev(()=>RepUpMusic._t.au.paused),false);
await p.click('#app [data-m=next]');
await p.waitForFunction(()=>RepUpMusic._t.S.cur===RepUpMusic._t.S.tracks[1].id,null,{timeout:5000});
yes('next track',true);
// міні-плеєр на інших вкладках
await p.click('#tabDay');
yes('mini player on workout tab',await ev(()=>!document.getElementById('dockM').hidden&&getComputedStyle(document.getElementById('dockM')).display!=='none'));
await p.click('#dockM [data-m=play]');eq('mini player pause',await ev(()=>RepUpMusic._t.au.paused),true);
await p.click('#tabMu');
yes('mini player hidden on music tab',await ev(()=>getComputedStyle(document.getElementById('dockM')).display==='none'));
// вирівнювання гучності
await p.click('#app [data-m=snd]');
await p.locator('[data-fx=norm]').check();
await p.waitForFunction(()=>RepUpMusic._t.S.tracks.every(x=>x.g!==undefined),null,{timeout:30000});
const g=await ev(()=>Object.fromEntries(RepUpMusic._t.S.tracks.map(x=>[x.name,x.g])));
console.log('     gains',JSON.stringify(g));
// ffmpeg при моно→стерео ослабляє на 3 дБ, тож реальні амплітуди ≈0.07 / 0.35 / 0.21 → очікувані поправки 3.16 / 0.63 / 1.05
near('gain quiet',g.quiet,3.16,.3);near('gain loud',g.loud,.63,.08);
if(g.mid)near('gain mp3',g.mid,1.05,.15);if(g.vorbis)near('gain ogg',g.vorbis,1.05,.15);
near('levels equalised: quiet*0.07 vs loud*0.35 (same output level)',g.quiet*.0707,g.loud*.3536,.02);
yes('quiet boosted, loud cut',g.quiet>1&&g.loud<1);
yes('audio graph created',await ev(()=>!!RepUpMusic._t.G));
await p.locator('[data-eq=b]').fill('6');
eq('eq applied',await ev(()=>[RepUpMusic._t.S.eq.b,RepUpMusic._t.S.eq.p,RepUpMusic._t.G.lo.gain.value]),[6,'custom',6]);
await p.click('#app [data-m=pre][data-v=flat]');
eq('preset flat',await ev(()=>[RepUpMusic._t.S.eq.b,RepUpMusic._t.G.lo.gain.value]),[0,0]);
await p.locator('[data-fx=comp]').check();
eq('compressor on',await ev(()=>RepUpMusic._t.S.comp),true);
await p.locator('#app [data-m=pid]').first().click();
await p.waitForFunction(()=>RepUpMusic._t.au.currentTime>0.2,null,{timeout:10000});
yes('plays through graph',await ev(()=>!RepUpMusic._t.au.paused&&Math.abs(RepUpMusic._t.G.tg.gain.value-RepUpMusic._t.S.tracks.find(x=>x.id===RepUpMusic._t.S.cur).g)<1e-6));
// перезавантаження: бібліотека, плейлист і налаштування на місці, файли читаються з IndexedDB
await p.reload();await p.waitForFunction(()=>window.RepUpMusic);await p.click('#tabMu');
eq('library persists',await ev(()=>[RepUpMusic._t.S.tracks.length,RepUpMusic._t.S.lists.length,RepUpMusic._t.S.norm,RepUpMusic._t.S.comp]),[names.length,1,true,true]);
await p.locator('#app [data-m=pid]').first().click();
await p.waitForFunction(()=>RepUpMusic._t.au.currentTime>0.2,null,{timeout:10000});
yes('plays after reload',true);
// видалення
await p.click('#app [data-m=edit]');
const before=await ev(()=>RepUpMusic._t.S.tracks.length);
await p.locator('#app [data-m=del]').first().click();await p.locator('#app [data-m=del]').first().click();
await p.waitForFunction(n=>RepUpMusic._t.S.tracks.length===n-1,before,{timeout:5000});
eq('blob removed from IndexedDB',await ev(()=>new Promise(r=>{const q=indexedDB.open('repup-music');q.onsuccess=()=>{const c=q.result.transaction('b').objectStore('b').count();c.onsuccess=()=>r(c.result)}})),before-1);
await p.click('#app [data-m=edit]');

// ================= скріншоти для ручної перевірки
const shots=process.env.SHOTS;
if(shots){fs.mkdirSync(shots,{recursive:true});
  await ev(()=>{RepUpMusic._t.S.cur=RepUpMusic._t.S.tracks[0].id});
  await p.click('#tabMu');await p.screenshot({path:shots+'/music.png',fullPage:true});
  await p.click('#tabTm');await p.screenshot({path:shots+'/timer.png',fullPage:true});
  await ev(()=>{view='day';date=iso(new Date());render()});await p.screenshot({path:shots+'/day.png',fullPage:true})}
eq('no page errors',errs,[]);
await br.close();srv.close();fs.rmSync(dir,{recursive:true,force:true});
console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0);
