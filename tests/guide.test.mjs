// Необов'язкові тести 0.21: інтерактивний гайд (Node + Playwright):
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
const n=await p.evaluate(()=>GD.length);eq('12 steps',n,12);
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
eq('every step has 3 languages',await p.evaluate(()=>GD.every(s=>s.h.length===3&&s.b.length>=1&&s.b.every(l=>l.length===3&&l.every(x=>x&&x.length>3)))),true);
// 3b) підсвічування і переходи по сторінках
await p.evaluate(()=>{cfg.lang=0;write(SKEY,cfg);render()});
await p.click('[data-a=guide]');
const overlap0=(sel)=>p.evaluate(sel=>{const h=document.querySelector('#gd .gh').getBoundingClientRect(),t=document.querySelector(sel).getBoundingClientRect();return h.width>0&&h.left<=t.left+1&&h.top<=t.top+1&&h.right>=t.right-1&&h.bottom>=t.bottom-1},sel);
const overlap=async sel=>{for(let i=0;i<20;i++){if(await overlap0(sel))return true;await p.waitForTimeout(100)}return false};
await p.click('#gd [data-g=next]');await p.waitForTimeout(350);
eq('step 2 highlights Workout tab',await overlap('#tabDay'),true);
await p.click('#gd [data-g=next]');await p.click('#gd [data-g=next]');await p.waitForTimeout(350);
eq('step 4 highlights Edit button',await overlap('[data-a=edit]'),true);
await p.click('#gd [data-g=next]');await p.waitForTimeout(350);
eq('step 5 opens edit mode and highlights form',await p.evaluate(()=>[editing,!!document.getElementById('add')]),[true,true]);
eq('form highlighted',await overlap('#add'),true);
await p.click('#gd [data-g=next]');await p.waitForTimeout(350);
eq('step 6 shows demo circles, no hole',await p.evaluate(()=>[document.querySelectorAll('#gd .gdemo .plate').length,document.querySelector('#gd .gh').classList.contains('off'),editing]),[6,true,false]);
await p.click('#gd [data-g=next]');await p.click('#gd [data-g=next]');await p.waitForTimeout(350);
eq('step 8 moves to History',await p.evaluate(()=>view),'hist');
eq('History tab highlighted',await overlap('#tabHist'),true);
// клік по підсвіченому місцю = «Далі»
await p.click('#gd .gh');
eq('click on highlight advances',await p.evaluate(()=>[gi,view]),[8,'tm']);
await p.keyboard.press('Escape');
eq('closing restores original view/date/edit',await p.evaluate(()=>[view,editing,date===iso(new Date())]),['cfg',false,true]);
eq('no page errors',errs,[]);
await ctx.close();

// 3c) пояснення до вправ
({ctx,p,errs}=await open(()=>{try{localStorage.setItem('repup-guide','1')}catch(e){}}));
await p.evaluate(()=>{date='2026-08-01';render()});
await p.click('[data-a=edit]');
await p.fill('#add [name=name]','Ривок');await p.fill('#add [name=how]','Широкий хват, спина рівна');
await p.click('#add button.primary');
eq('how saved on exercise',await p.evaluate(()=>days['2026-08-01'].ex[0].how),'Широкий хват, спина рівна');
await p.fill('[data-how="0"]','Хват ширше, пауза внизу');
eq('how edited',await p.evaluate(()=>days['2026-08-01'].ex[0].how),'Хват ширше, пауза внизу');
await p.click('[data-a=edit]');
eq('details shown when not editing',await p.evaluate(()=>document.querySelector('details.how p')?.textContent),'Хват ширше, пауза внизу');
// нова вправа з тією ж назвою бере останнє пояснення
await p.evaluate(()=>{date='2026-08-02';render()});
await p.click('[data-a=edit]');await p.fill('#add [name=name]','Ривок');await p.click('#add button.primary');
eq('reused explanation',await p.evaluate(()=>days['2026-08-02'].ex[0].how),'Хват ширше, пауза внизу');
eq('clean keeps how',await p.evaluate(()=>clean({'2026-09-09':{u:1,ex:[{name:'x',how:'hi',sets:[{w:'',t:'1',d:'',ok:false}]}]}})['2026-09-09'].ex[0].how),'hi');
eq('no page errors',errs,[]);
await ctx.close();

// 4) пристрій із уже збереженими днями: гайд сам не з'являється
({ctx,p,errs}=await open(()=>{try{localStorage.setItem('workout-days',JSON.stringify({'2026-01-01':{ex:[],note:'x',u:1}}))}catch(e){}}));
eq('existing user: no auto guide',await shown(p),false);
await ctx.close();

await br.close();
console.log(fails?fails+' FAILED':'all passed');process.exit(fails?1:0);
