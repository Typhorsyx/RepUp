// Необов'язкові тести 0.17: час тренування, вправ і підходів (Node + Playwright):
//   node tests/timing.test.mjs
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const url='file://'+path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..','index.html');
let fails=0;const eq=(n,a,b)=>{const ok=JSON.stringify(a)===JSON.stringify(b);if(!ok)fails++;console.log((ok?'ok   ':'FAIL ')+n+(ok?'':'  got '+JSON.stringify(a)+' want '+JSON.stringify(b)))};
const yes=(n,v,x='')=>{if(!v)fails++;console.log((v?'ok   ':'FAIL ')+n+(v?'':'  '+x))};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const br=await chromium.launch(),ctx=await br.newContext({viewport:{width:360,height:740}}),p=await ctx.newPage(),errs=[];
p.on('pageerror',e=>errs.push(e.message));
await ctx.addInitScript(()=>{try{localStorage.setItem('repup-guide','1')}catch(e){}});
await p.goto(url);
const ev=f=>p.evaluate(f);
await ev(()=>{cfg.lang=0;write(SKEY,cfg);view='day';date=iso(new Date());render()});

// ---- чисті функції
eq('tt keeps valid',await ev(()=>[tt({ts:1000,te:2000}),tt({ts:1000,te:500}),tt({ts:'x'}),tt({te:5}),tt({ts:1e9,te:'abc'})]),[{ts:1000,te:2000},{ts:1000},{},{},{ts:1000000000}]);
eq('dur',await ev(()=>[dur({ts:1000,te:4000}),dur({}),dur(null)]),[3,0,0]);
eq('clean keeps timing',await ev(()=>{const c=clean({'2026-07-07':{ts:5000,te:9000,ex:[{name:'A',ts:6000,te:8000,sets:[{w:'1',t:'1',d:'1',ok:true,ts:6100,te:6900},{w:'',t:'',d:'',ok:false}]}],u:1}})['2026-07-07'];
  return[c.ts,c.te,c.ex[0].ts,c.ex[0].te,c.ex[0].sets[0].ts,c.ex[0].sets[0].te,'ts' in c.ex[0].sets[1],JSON.stringify(c).includes('undefined')]}),[5000,9000,6000,8000,6100,6900,false,false]);

// ---- тренування
yes('start button shown',await p.locator('[data-a=tmr][data-w=ws]').count()===1);
await p.click('[data-a=tmr][data-w=ws]');
eq('workout started',await ev(()=>[typeof days[date].ts,days[date].te]),['number',undefined]);
yes('live counter shown',await p.locator('[data-live=w]').count()===1);
await sleep(1300);
yes('live counter ticks',/0:0[1-3]/.test(await p.locator('[data-live=w]').innerText()),await p.locator('[data-live=w]').innerText());
// без хронометражу вправ і підходів кнопок на картці нема
await p.click('[data-a=edit]');await p.fill('#add [name=name]','Ривок');await p.fill('#add [name=t]','3');await p.fill('#add [name=n]','3');await p.click('#add button.primary');await p.click('[data-a=edit]');
eq('no exercise timing buttons by default',await p.locator('[data-w=xs]').count(),0);
eq('plate not in go-mode by default',await p.locator('.plate.go').count(),0);

// ---- налаштування
await p.click('#tabSet');
await p.locator('[data-tg=xt]').check();await p.locator('[data-tg=st]').check();
eq('settings saved',await ev(()=>[cfg.xt,cfg.st,RepUpData.prefs().xt,RepUpData.prefs().st]),[true,true,true,true]);
await p.click('#tabDay');
eq('exercise start button',await p.locator('[data-w=xs]').count(),1);
eq('plates in go-mode',await p.locator('.plate.go').count(),3);

// ---- підхід: старт → готово
await p.locator('[data-a=ok][data-j="0"]').click();
let s=await ev(()=>({set:days[date].ex[0].sets[0],ex:{ts:days[date].ex[0].ts,te:days[date].ex[0].te}}));
yes('set started, not done',!!s.set.ts&&!s.set.te&&!s.set.ok);
yes('exercise auto-started',!!s.ex.ts&&!s.ex.te);
eq('plate shows live counter',await p.locator('.plate.run [data-live]').count(),1);
await sleep(1200);
await p.locator('[data-a=ok][data-j="0"]').click();
s=await ev(()=>days[date].ex[0].sets[0]);
yes('set finished with duration',s.ok&&s.te>=s.ts+1000&&s.d==='3',JSON.stringify(s));
yes('set duration line shown',(await p.locator('.stm').first().innerText()).includes('0:01'));
await sleep(1100);
// другий підхід: старт; відпочинок рахується між підходами
await p.locator('[data-a=ok][data-j="1"]').click();
await sleep(600);
// завершення підходу введенням повторів вручну
await p.locator('input[data-f=d][data-j="1"]').fill('3');
s=await ev(()=>days[date].ex[0].sets[1]);
yes('typing reps finishes running set',s.ok&&!!s.te&&!!s.ts);
yes('rest shown before set 2',(await p.locator('.stm').nth(1).innerText()).includes('відпочинок 0:0'),await p.locator('.stm').nth(1).innerText());
// скасування готовності прибирає час підходу
await p.locator('[data-a=ok][data-j="1"]').click();
eq('un-done clears set timing',await ev(()=>{const x=days[date].ex[0].sets[1];return[x.ok,'ts' in x,'te' in x]}),[false,false,false]);
// третій підхід, і вправа завершується сама
await p.locator('[data-a=ok][data-j="1"]').click();await sleep(300);await p.locator('[data-a=ok][data-j="1"]').click();
await p.locator('[data-a=ok][data-j="2"]').click();await sleep(300);await p.locator('[data-a=ok][data-j="2"]').click();
eq('exercise finished automatically',await ev(()=>[!!days[date].ex[0].te,days[date].ex[0].sets.every(x=>x.ok)]),[true,true]);
yes('exercise time shown',(await p.locator('.xt').innerText()).includes('Час вправи'));
// продовжити / скинути вправу
await p.click('[data-w=xc]');eq('exercise resumed',await ev(()=>'te' in days[date].ex[0]),false);
await p.click('[data-w=xe]');eq('exercise stopped manually',await ev(()=>'te' in days[date].ex[0]),true);
await p.click('[data-w=xr]');eq('reset asks to confirm',await ev(()=>!!days[date].ex[0].ts),true);
await p.click('[data-w=xr]');eq('exercise timing reset',await ev(()=>'ts' in days[date].ex[0]),false);
// ручний старт вправи
await p.click('[data-w=xs]');eq('manual exercise start',await ev(()=>!!days[date].ex[0].ts&&!days[date].ex[0].te),true);
// знову відкриваємо підхід і закриваємо тренування: незавершені підходи прибираються, вправа й тренування завершуються
await p.locator('[data-a=ok][data-j="0"]').click();   // done → undone
await p.locator('[data-a=ok][data-j="0"]').click();   // старт підходу
await p.click('[data-a=tmr][data-w=we]');
eq('workout finished',await ev(()=>{const d=days[date];return[!!d.te,!!d.ex[0].te,'ts' in d.ex[0].sets[0]]}),[true,true,false]);
yes('finished card shows duration',(await p.locator('#app').innerText()).includes('Тривалість тренування'));
// історія показує тривалість
await p.click('#tabHist');yes('history shows duration',(await p.locator('.day').first().innerText()).includes('⏱'));await p.click('#tabDay');
await p.click('[data-w=wc]');eq('resume workout',await ev(()=>'te' in days[date]),false);
await p.click('[data-w=we]');
await p.click('[data-w=wr]');eq('workout reset asks to confirm',await ev(()=>!!days[date].ts),true);
await p.click('[data-w=wr]');eq('workout reset',await ev(()=>['ts' in days[date],'te' in days[date]]),[false,false]);

// ---- «забута» зупинка: тривалість береться за часом останньої зміни
await ev(()=>{const d=days[date],n=Date.now();d.ts=n-13*36e5;d.u=n-12*36e5;delete d.te;write(KEY,days);render()});
await p.click('[data-w=we]');
yes('stale stop uses last edit time',await ev(()=>{const d=days[date];return d.te-d.ts<=2*36e5}),await ev(()=>String((days[date].te-days[date].ts)/36e5)));

// ---- чужі тренування: лише перегляд
await ev(()=>{const k=iso(new Date());const friend={};friend[k]={ex:[{name:'Присід',ts:1000,te:61000,sets:[{w:'',t:'5',d:'5',ok:true,ts:1000,te:30000}]}],note:'',u:1,ts:1000,te:3601000};
  RepUpData.enter({uid:'f',name:'Друг',me:'me',perm:{view:true,add:true,edit:true},write(){},leave(){}});RepUpData.setRemote(friend)});
eq('friend view has no timing controls',await p.locator('[data-a=tmr]').count(),0);
yes('friend view shows recorded time',(await p.locator('#app').innerText()).includes('Тривалість тренування'));
await ev(()=>RepUpData.leave());

// ---- майбутній день: кнопки старту нема
await ev(()=>{view='day';date=iso(new Date(Date.now()+3*864e5));render()});
eq('no start button for future day',await p.locator('[data-w=ws]').count(),0);

// ---- імпорт/експорт налаштувань
eq('takePrefs applies booleans',await ev(()=>{cfg.xt=false;cfg.st=false;takePrefs({xt:true,st:true,lang:0});return[cfg.xt,cfg.st]}),[true,true]);
eq('applyPrefs applies booleans',await ev(()=>{RepUpData.applyPrefs({xt:false,st:false,lang:0,pu:Date.now()+1e6});return[cfg.xt,cfg.st]}),[false,false]);
eq('no page errors',errs,[]);
await br.close();
console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0);
