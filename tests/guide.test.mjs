// Необов'язкові тести 0.18: гайд (Node + Playwright):
//   node tests/guide.test.mjs
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const url='file://'+path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..','index.html');
let fails=0;const eq=(n,a,b)=>{const ok=JSON.stringify(a)===JSON.stringify(b);if(!ok)fails++;console.log((ok?'ok   ':'FAIL ')+n+(ok?'':'  got '+JSON.stringify(a)+' want '+JSON.stringify(b)))};
const br=await chromium.launch();
const open=async(init)=>{const ctx=await br.newContext({viewport:{width:360,height:740},locale:'uk-UA'}),p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));if(init)await p.addInitScript(init);await p.goto(url);return{ctx,p,errs}};
const shown=p=>p.evaluate(()=>!!document.getElementById('gd'));
const title=p=>p.evaluate(()=>document.getElementById('gh')?.textContent);
const clicks=p=>p.evaluate(()=>[...document.querySelectorAll('#gd button')].map(b=>b.textContent));

// 1) чистий пристрій: гайд сам відкривається
let {ctx,p,errs}=await open();
eq('first run shows guide',await shown(p),true);
eq('main is inert',await p.evaluate(()=>document.querySelector('main').inert),true);
eq('step 1 has no Back',(await clicks(p)).includes('Назад')||(await clicks(p)).includes('Back'),false);
// далі до кінця
const n=await p.evaluate(()=>GD.length);eq('6 steps',n,6);
for(let i=1;i<n;i++){await p.click('#gd [data-g=next]')}
eq('last step: no Skip visible',await p.evaluate(()=>document.querySelector('#gd [data-g=skip]').hidden),true);
eq('last step: Done label',await p.locator('#gd [data-g=next]').textContent(),'Готово');
await p.click('#gd [data-g=back]');
eq('Back goes to previous step',await p.evaluate(()=>gi),n-2);
await p.click('#gd [data-g=next]');await p.click('#gd [data-g=next]');
eq('Done closes',await shown(p),false);
eq('main not inert after',await p.evaluate(()=>document.querySelector('main').inert),false);
eq('flag saved',await p.evaluate(()=>localStorage.getItem('repup-guide')),'1');
await p.reload();
eq('not shown again',await shown(p),false);
// 2) з налаштувань
await p.click('#tabSet');await p.click('[data-a=guide]');
eq('reopens from settings',await shown(p),true);
eq('starts at step 1',await p.evaluate(()=>gi),0);
await p.keyboard.press('Escape');
eq('Escape closes',await shown(p),false);
// 3) перемикач мови не чіпає pu (щоб не перезаписати хмарні налаштування)
await p.click('[data-a=guide]');
await p.click('#gd [data-g=lang][data-l="1"]');
eq('lang switches to EN',await p.evaluate(()=>[cfg.lang,document.getElementById('gh').textContent,document.querySelector('#gd [data-g=next]').textContent]),[1,'Welcome to RepUp','Next']);
eq('lang switch keeps pu',await p.evaluate(()=>+cfg.pu||0),0);
await p.click('#gd [data-g=lang][data-l="2"]');
eq('RU title',await title(p),'Добро пожаловать в RepUp');
await p.click('#gd [data-g=skip]');
eq('Skip closes',await shown(p),false);
eq('every step has 3 languages',await p.evaluate(()=>GD.every(s=>s.h.length===3&&s.b.length>=3&&s.b.every(l=>l.length===3&&l.every(x=>x&&x.length>3)))),true);
eq('no page errors',errs,[]);
await ctx.close();

// 4) пристрій із уже збереженими днями: гайд сам не з'являється
({ctx,p,errs}=await open(()=>{try{localStorage.setItem('workout-days',JSON.stringify({'2026-01-01':{ex:[],note:'x',u:1}}))}catch(e){}}));
eq('existing user: no auto guide',await shown(p),false);
await ctx.close();

await br.close();
console.log(fails?fails+' FAILED':'all passed');process.exit(fails?1:0);
