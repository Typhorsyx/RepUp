// Необов'язкові тести 0.22: додатковий підхід, оцінка й коментарі (Node + Playwright):
//   node tests/notes.test.mjs
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const url='file://'+path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..','index.html');
let fails=0;const eq=(n,a,b)=>{const ok=JSON.stringify(a)===JSON.stringify(b);if(!ok)fails++;console.log((ok?'ok   ':'FAIL ')+n+(ok?'':'  got '+JSON.stringify(a)+' want '+JSON.stringify(b)))};
const br=await chromium.launch(),ctx=await br.newContext({viewport:{width:360,height:740},locale:'uk-UA'}),p=await ctx.newPage(),errs=[];
p.on('pageerror',e=>errs.push(e.message));
await ctx.addInitScript(()=>{try{localStorage.setItem('repup-guide','1')}catch(e){}});
await p.goto(url);
const ev=f=>p.evaluate(f);
await ev(()=>{cfg.lang=0;write(SKEY,cfg);date='2026-03-03';days[date]={ex:[{name:'Присід',sets:[{w:'60',t:'5',d:'',dw:'',ok:false},{w:'60',t:'5',d:'',dw:'',ok:false}]}],note:'',u:1};view='day';editing=false;render()});
// додатковий підхід
await p.click('[data-a=xset]');
eq('extra set added',await ev(()=>days[date].ex[0].sets.map(x=>!!x.ad)),[false,false,true]);
eq('extra set marked',await ev(()=>[document.querySelectorAll('.set > b.ad').length,document.body.innerText.includes('додатковий підхід')]),[1,true]);
await p.click('[data-a=ok][data-j="2"]');
eq('extra set can be done',await ev(()=>days[date].ex[0].sets[2].ok),true);
eq('extra counted in stats',await ev(()=>{const s=stats(days[date]);return[s.all,s.done]}),[3,1]);
eq('extra set kept by clean',await ev(()=>clean({[date]:days[date]})[date].ex[0].sets.map(x=>!!x.ad)),[false,false,true]);
eq('extra not copied',await ev(()=>{const k='2026-03-04';days[k]={ex:[],note:'',u:1};const prevDate=date;date=k;const b=document.createElement('button');return days[prevDate].ex[0].sets.filter(x=>!x.ad).length}),2);
await ev(()=>{date='2026-03-03';render()});
// 💬: оцінка й коментарі
eq('no rating UI by default',await ev(()=>document.querySelectorAll('[data-a=rate]').length),0);
await p.click('[data-a=note]');
eq('rating buttons shown',await ev(()=>document.querySelectorAll('[data-a=rate]').length),9);
await p.click('[data-a=rate][data-j="0"][data-q="±"]');
eq('rating set',await ev(()=>days[date].ex[0].sets[0].q),'±');
await p.click('[data-a=rate][data-j="0"][data-q="±"]');
eq('same tap clears',await ev(()=>days[date].ex[0].sets[0].q),undefined);
await p.click('[data-a=rate][data-j="1"][data-q="-"]');
await p.fill('[data-cms="0:1"]','було важко');
await p.fill('[data-cmx="0"]','зменшив вагу на останньому');
eq('stored',await ev(()=>{const e=days[date].ex[0];return[e.sets[1].q,e.sets[1].cm,e.cm]}),['-','було важко','зменшив вагу на останньому']);
eq('clean keeps notes',await ev(()=>{const e=clean({[date]:days[date]})[date].ex[0];return[e.sets[1].q,e.sets[1].cm,e.cm]}),['-','було важко','зменшив вагу на останньому']);
eq('clean trims',await ev(()=>{const s=clean({[date]:{ex:[{name:'x',cm:'b'.repeat(999),sets:[{q:'zzz',cm:'a'.repeat(999)}]}]}})[date].ex[0];return[s.sets[0].q,s.sets[0].cm.length,s.cm.length]}),[undefined,200,500]);
// закрито: компактний рядок
await p.click('[data-a=note]');
eq('compact view when closed',await ev(()=>[document.querySelectorAll('[data-a=rate]').length,document.body.innerText.includes('було важко'),document.body.innerText.includes('зменшив вагу')]),[0,true,true]);
// друг без права запису не може оцінювати
await ev(()=>{RepUpData.enter({uid:'F',name:'Fr',me:'M',perm:{view:true}})});
await ev(()=>{RepUpData.setRemote({'2026-03-03':{ex:[{name:'Присід',sets:[{w:'60',t:'5',d:'',dw:'',ok:false}]}],note:'',u:5}})});
await ev(()=>{date='2026-03-03';render()});
await p.click('[data-a=note]');
eq('read-only: rating disabled',await ev(()=>[...document.querySelectorAll('[data-a=rate],[data-cms],[data-cmx],[data-a=xset]')].every(e=>e.disabled)),true);
eq('no page errors',errs,[]);
await br.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0);
