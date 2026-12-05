// Необов'язкові тести логіки (для розробки). Потрібен Node і Playwright:
//   npm i playwright && npx playwright install chromium
//   node tests/logic.test.mjs
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const url='file://'+path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..','index.html');
let fails=0;const eq=(n,a,b)=>{const ok=JSON.stringify(a)===JSON.stringify(b);if(!ok)fails++;console.log((ok?'ok   ':'FAIL ')+n+(ok?'':'  got '+JSON.stringify(a)+' want '+JSON.stringify(b)))};
const br=await chromium.launch(),ctx=await br.newContext({acceptDownloads:true}),p=await ctx.newPage(),errs=[];
p.on('pageerror',e=>errs.push(e.message));
await ctx.addInitScript(()=>{try{localStorage.setItem('repup-guide','1')}catch(e){}});
await p.goto(url);
const ev=f=>p.evaluate(f);
// діапазони й кольори
eq('rng range',await ev(()=>rng('6-8')),[6,8]);
eq('rng single',await ev(()=>rng('50')),[50,50]);
eq('rng comma',await ev(()=>rng('52,5')),[52.5,52.5]);
eq('rng empty',await ev(()=>rng('')),[0,0]);
const st=await ev(()=>[['6-8',7],['6-8',9],['6-8',2],['6-8',3],['6-8',5],['6-8',0],['',5]].map(([t,d])=>state({ok:true,t,d:String(d)})));
eq('state',st,['full','over','low','half','mid','fail','full']);
eq('state not ok',await ev(()=>state({ok:false,t:'5',d:'5'})),'');
// тоннаж: фактична вага, інакше нижня межа плану
eq('stats',await ev(()=>stats({ex:[{sets:[{ok:true,w:'50-60',dw:'',d:'3'},{ok:true,w:'50',dw:'55',d:'2'},{ok:false,w:'50',d:'5'}]},{skip:true,sets:[{ok:true,w:'100',d:'1'}]}]})),{all:3,done:2,reps:5,kg:260,sec:0,hasT:false,hasR:true,hasW:true});
// захист від «u з майбутнього»
const u=await ev(()=>{const now=Date.now();return[sane('2026-01-01',{ex:[],u:now+9e9}).u<=now+3e5+1000,sane('2026-01-01',{ex:[],u:123}).u]});
eq('sane clamps future u',u,[true,123]);
eq('sane rejects bad key',await ev(()=>sane('bad',{ex:[],u:1})),null);
// слияние: новіший виграє
eq('merge newer wins',await ev(()=>{localStorage.clear();own['2026-02-02']={ex:[],note:'old',u:10,tp:{}};const up=RepUpData.merge({'2026-02-02':{ex:[],note:'new',u:20}});return[own['2026-02-02'].note,up]}),['new',[]]);
eq('merge older → up',await ev(()=>{const up=RepUpData.merge({'2026-02-02':{ex:[],note:'x',u:5}});return[own['2026-02-02'].note,up]}),['new',['2026-02-02']]);
// налаштування з файлу
eq('takePrefs ok',await ev(()=>{const r=takePrefs({lang:1,unit:'lb',sets:5,reps:2});return[r,cfg.lang,cfg.unit,cfg.sets,cfg.reps]}),[true,1,'lb',5,2]);
eq('takePrefs junk',await ev(()=>[takePrefs({lang:9,unit:'x',sets:99,reps:0}),takePrefs(null),cfg.lang]),[false,false,1]);
// резервні копії та експорт
await ev(()=>{localStorage.setItem(BAK+'abc',JSON.stringify({'2026-03-03':{ex:[]}}));view='cfg';render()});
eq('backup card shown',await ev(()=>!!document.querySelector('[data-a=bakx]')),true);
const [d1]=await Promise.all([p.waitForEvent('download'),p.click('[data-a=export]')]);
const exp=JSON.parse(await (await import('node:fs/promises')).readFile(await d1.path(),'utf8'));
eq('export has prefs',[exp.v,Object.keys(exp.prefs)],[2,["lang","unit","sets","reps","xt","st"]]);
const [d2]=await Promise.all([p.waitForEvent('download'),p.click('[data-a=bakx]')]);
eq('backup export',Object.keys(JSON.parse(await (await import('node:fs/promises')).readFile(await d2.path(),'utf8')).days),['2026-03-03']);
await p.click('[data-a=bakd]');await p.click('[data-a=bakd]');
eq('backup deleted',await ev(()=>[baks().length,!!document.querySelector('[data-a=bakx]')]),[0,false]);
// «Нове від друзів»
await ev(()=>{localStorage.clear();inbox=blankInbox();view='day';date='2026-07-07';render()});
eq('inbox first run is silent',await ev(()=>{RepUpData.friendDays('A',{'2026-07-01':{ex:[],by:'B',u:1},'2026-07-02':{ex:[],u:1}},()=>'Bob');return[inbox.items.length,inbox.seen,inbox.init]}),[0,['2026-07-01'],true]);
eq('inbox new friend day only',await ev(()=>{RepUpData.friendDays('A',{'2026-07-01':{ex:[],by:'B',u:1},'2026-07-09':{ex:[],by:'B',u:2},'2026-07-10':{ex:[],by:'A',u:2},'bad':{ex:[],by:'B',u:2}},()=>'Bob');return inbox.items.map(i=>[i.k,i.name])}),[['2026-07-09','Bob']]);
eq('inbox no repeat on edit',await ev(()=>{RepUpData.friendDays('A',{'2026-07-09':{ex:[],by:'B',u:99}},()=>'Bob');return inbox.items.length}),1);
eq('inbox saved per user',await ev(()=>JSON.parse(localStorage.getItem('repup-inbox-A')).seen.includes('2026-07-09')),true);
eq('inbox badge and card',await ev(()=>{render();return[document.querySelector('#tabDay .bdg')?.textContent,!!document.querySelector('[data-a=ibxOpen]')]}),['1',true]);
await p.click('[data-a=ibxOpen]');
eq('inbox open jumps to day and clears',await ev(()=>[date,inbox.items.length,!!document.querySelector('#tabDay .bdg'),!!document.querySelector('[data-a=ibxOpen]')]),['2026-07-09',0,false,false]);
await ev(()=>{RepUpData.friendDays('A',{'2026-08-01':{ex:[],by:'C',u:1}},()=>'');render()});
eq('unknown friend name fallback',await p.locator('#app').innerText().then(s=>s.includes('A friend')||s.includes('Друг')||s.includes('Друг')),true);
await p.click('[data-a=ibxClear]');
eq('inbox dismiss',await ev(()=>inbox.items.length),0);
await ev(()=>{RepUpData.reset();view='cfg';render()});
eq('version in settings',await p.locator('#app').innerText().then(s=>s.includes('RepUp 0.23')),true);
// інтерфейс: створити вправу й відмітити підхід
await ev(()=>{cfg.lang=0;write(SKEY,cfg);view='day';date='2026-04-04';render()});
await p.click('[data-a=edit]');
await p.fill('#add [name=name]','Ривок');await p.fill('#add [name=t]','3');await p.fill('#add [name=w]','50');await p.fill('#add [name=n]','2');
await p.click('#add button.primary');
await p.click('[data-a=edit]');
await p.click('[data-a=ok][data-j="0"]');
eq('ui set done',await ev(()=>[days['2026-04-04'].ex[0].sets.map(x=>x.ok),days['2026-04-04'].ex[0].sets[0].d,stats(days['2026-04-04']).kg]),[[true,false],'3',150]);
eq('clean caps 60 exercises',await ev(()=>clean({'2026-05-05':{ex:Array.from({length:70},()=>({name:'x',sets:[{w:'1',t:'1',d:'',ok:false}]})),u:1}})['2026-05-05'].ex.length),60);
// 0.19: автозаміна назв не склеює варіанти з різними цифрами; clean зберігає by і правильний cur; забутий підхід
eq('resolve keeps numbered variants',await ev(()=>{days={'2026-01-01':{u:1,note:'',ex:[{name:'Присід 1',sets:[{w:'',t:'5',d:'',dw:'',ok:false}]},{name:'Snatch pull',sets:[{w:'',t:'5',d:'',dw:'',ok:false}]}]}};return[resolve('Присід 2'),resolve('Snatch push'),resolve('Snatch pul')]}),['Присід 2','Snatch push','Ривкова тяга']);
eq('clean keeps by and remaps cur',await ev(()=>{const c=clean({'2026-06-06':{u:1,by:'friend1',cur:2,ex:[{name:'a',sets:[]},{name:'b',sets:[{w:'1',t:'1',d:'',ok:false}]},{name:'c',sets:[{w:'1',t:'1',d:'',ok:false}]}]}})['2026-06-06'];return[c.by,c.cur,c.ex.map(e=>e.name)]}),['friend1',1,['b','c']]);
eq('stale set stop',await ev(()=>{const n=Date.now(),o={ts:n-30*36e5};return stp(o,n,n-29*36e5)===n-29*36e5&&stp({ts:n-1000},n,0)===n}),true);
// 0.20: вправа без ваги
eq('bodyweight stats',await ev(()=>{const s=stats({ex:[{bw:true,sets:[{ok:true,w:'50',dw:'50',d:'8'}]}]});return[s.reps,s.kg,s.hasW]}),[8,0,false]);
eq('clean keeps bw',await ev(()=>clean({'2026-07-07':{u:1,ex:[{name:'Pull-ups',bw:true,sets:[{w:'',t:'8',d:'',ok:false}]}]}})['2026-07-07'].ex[0].bw),true);
await ev(()=>{view='day';date='2026-07-08';days['2026-07-08']={u:1,note:'',ex:[]};render()});
await p.click('[data-a=edit]');
await p.fill('#add [name=name]','Підтягування');await p.fill('#add [name=t]','8');await p.check('#add [name=bw]');
eq('weight field hidden for bw',await p.locator('#add [name=w]').evaluate(e=>e.closest('label').hidden),true);
await p.click('#add button.primary');
eq('bw exercise has no weight column',await ev(()=>[days['2026-07-08'].ex[0].bw,document.querySelectorAll('[data-card="0"] .set.nw').length>0,document.querySelectorAll('[data-card="0"] [data-f=dw]').length]),[true,true,0]);
await p.click('[data-a=nw]');
eq('toggle back to weighted',await ev(()=>[days['2026-07-08'].ex[0].bw,document.querySelectorAll('[data-card="0"] [data-f=dw]').length>0]),[undefined,true]);
eq('version',await ev(()=>document.body.innerText.includes('RepUp')&&true),true);
eq('no page errors',errs,[]);
await br.close();
console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0);
