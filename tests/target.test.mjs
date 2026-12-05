// Необов'язкові тести 0.23: ціль часу вправи, кольори, рекомендація (Node + Playwright):
//   node tests/target.test.mjs
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const url='file://'+path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..','index.html');
let fails=0;const eq=(n,a,b)=>{const ok=JSON.stringify(a)===JSON.stringify(b);if(!ok)fails++;console.log((ok?'ok   ':'FAIL ')+n+(ok?'':'  got '+JSON.stringify(a)+' want '+JSON.stringify(b)))};
const br=await chromium.launch(),ctx=await br.newContext({viewport:{width:360,height:900},locale:'uk-UA'}),p=await ctx.newPage(),errs=[];
p.on('pageerror',e=>errs.push(e.message));
await ctx.addInitScript(()=>{try{localStorage.setItem('repup-guide','1')}catch(e){}});
await p.goto(url);
const ev=f=>p.evaluate(f);
// кольори: ціль 30:00
eq('colors for 30:00',await ev(()=>[15*60,15*60+1,29*60,30*60,34*60+59,35*60,37*60+29,37*60+30,39*60+59,40*60,44*60+59,45*60,90*60].map(s=>gtCls(s,1800))),
  ['full','mid','mid','mid','mid','half','half','low','low','fail','fail','over','over']);
eq('colors scale with target',await ev(()=>[gtCls(300,600),gtCls(301,600),gtCls(700,600),gtCls(900,600),gtCls(0,0)]),['full','mid','half','over','']);
eq('tgParse',await ev(()=>[tgParse('30'),tgParse('1:30'),tgParse('7,5'),tgParse(''),tgParse('abc'),tgParse('99999')]),[1800,90,450,0,0,86400]);
// рекомендація: медіана з минулих тренувань, мін. 2
await ev(()=>{cfg.lang=0;cfg.xt=true;write(SKEY,cfg);
  const mk=(k,sec,name='Присід')=>{days[k]={ex:[{name,ts:1e12,te:1e12+sec*1000,sets:[{w:'',t:'5',d:'5',dw:'',ok:true}]}],note:'',u:1}};
  mk('2026-04-01',1500);date='2026-04-10';days[date]={ex:[{name:'Присід',sets:[{w:'',t:'5',d:'',dw:'',ok:false}]}],note:'',u:1};view='day';editing=false;render()});
eq('one sample: no recommendation',await ev(()=>recT('Присід')),0);
await ev(()=>{days['2026-04-02']={ex:[{name:'Присід',ts:1e12,te:1e12+1700e3,sets:[{w:'',t:'5',d:'5',dw:'',ok:true}]}],note:'',u:1};days['2026-04-03']={ex:[{name:'Присід',ts:1e12,te:1e12+1900e3,sets:[{w:'',t:'5',d:'5',dw:'',ok:true}]}],note:'',u:1}});
eq('median of 3, rounded to 30s',await ev(()=>recT('Присід')),1710);
eq('future/today days ignored',await ev(()=>{days['2026-04-20']={ex:[{name:'Присід',ts:1,te:1+9999e3,sets:[{ok:true}]}],note:'',u:1};const r=recT('Присід');delete days['2026-04-20'];return r}),1710);
eq('explicit beats recommended',await ev(()=>[tgOf({name:'Присід',tg:600}),tgOf({name:'Присід'}),tgOf({name:'Інше'})]),[{s:600,rec:false},{s:1710,rec:true},null]);
// інтерфейс: підказка до старту, колір під час вправи
await ev(()=>render());
eq('pill before start shows ≈ recommended',await ev(()=>document.querySelector('.xt .tgp')?.textContent),'ціль ≈ 28:30');
await p.click('[data-a=tmr][data-w=xs]');
eq('running pill is live',await ev(()=>{const el=document.querySelector('[data-gtl]');return[!!el,el.className]}),[true,'tgp full']);
await ev(()=>{const e=days[date].ex[0];e.ts=Date.now()-40*60*1000;e.tg=1800;render()});
eq('40 min of 30 → red',await ev(()=>document.querySelector('[data-gtl]').className),'tgp fail');
await p.waitForTimeout(1200);
eq('stays red after tick',await ev(()=>document.querySelector('[data-gtl]').className),'tgp fail');
await p.click('[data-a=tmr][data-w=xe]');
eq('finished keeps color',await ev(()=>[document.querySelectorAll('[data-gtl]').length,document.querySelector('.xt .tgp').className]),[0,'tgp fail']);
// редагування й додавання
await p.click('[data-a=edit]');
await p.fill('[data-gti="0"]','45');
eq('edit target saved',await ev(()=>days[date].ex[0].tg),2700);
await p.fill('[data-gti="0"]','');
eq('empty clears target',await ev(()=>days[date].ex[0].tg),undefined);
await p.fill('#add [name=name]','Тяга');await p.fill('#add [name=tg]','20');await p.click('#add button.primary');
eq('add with target',await ev(()=>days[date].ex.at(-1).tg),1200);
eq('clean keeps/limits tg',await ev(()=>{const e=clean({[date]:{ex:[{name:'a',tg:99999,sets:[{}]},{name:'b',tg:-5,sets:[{}]}]}})[date].ex;return[e[0].tg,e[1].tg]}),[86400,undefined]);
// без «Час вправ» поля цілі немає
await ev(()=>{cfg.xt=false;editing=true;render()});
eq('no target fields when timing off',await ev(()=>[document.querySelectorAll('#add [name=tg]').length,document.querySelectorAll('[data-gti]').length]),[0,0]);
eq('no page errors',errs,[]);
await br.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0);
