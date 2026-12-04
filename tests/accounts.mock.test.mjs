// Необов'язковий тест клієнта акаунтів на імітації Firestore (правила тут НЕ перевіряються, лише клієнтська логіка).
//   node tests/accounts.mock.test.mjs      (потрібні Node, Python 3 і Playwright)
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {spawn} from 'node:child_process';
import path from 'node:path';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),PORT=8765;
const srv=spawn('python3',['-m','http.server',String(PORT),'-d',root],{stdio:'ignore'});
await new Promise(r=>setTimeout(r,800));
let fails=0;const eq=(n,a,b)=>{const ok=JSON.stringify(a)===JSON.stringify(b);if(!ok)fails++;console.log((ok?'ok   ':'FAIL ')+n+(ok?'':'  got '+JSON.stringify(a)+' want '+JSON.stringify(b)))};

const MOCK={
app:`export const initializeApp=c=>({c});`,
auth:`const M=globalThis.__M;export const getAuth=()=>({});
export const onAuthStateChanged=(a,cb)=>{setTimeout(()=>cb({uid:'A',email:'a@x.test',displayName:'Alice'}),0);return()=>{}};
export const signOut=async()=>{};export class GoogleAuthProvider{}`,
fs:`const M=globalThis.__M;
const seg=s=>s.split('/'),ref=p=>({path:p,id:p.split('/').pop(),get parent(){return{path:p.split('/').slice(0,-1).join('/')}}});
const err=c=>Object.assign(new Error(c),{code:c});
const snapOf=p=>{const pre=p+'/',docs=Object.keys(M.db).filter(k=>k.startsWith(pre)&&!k.slice(pre.length).includes('/')).sort().map(k=>({id:k.slice(pre.length),ref:ref(k),data:()=>({...M.db[k]}),exists:()=>true}));return{docs,forEach:f=>docs.forEach(f)}};
const notify=p=>{M.subs.forEach(s=>{if(s.p===p||s.p===p.split('/').slice(0,-1).join('/'))setTimeout(()=>s.cb(s.col?snapOf(s.p):{exists:()=>p in M.db,data:()=>M.db[p]&&{...M.db[p]}}),0)})};
// простіша імітація правил: заблокований (або на паузі) не може створити заявку
const check=(p,v)=>{const m=p.match(/^users\\/([^/]+)\\/requests\\/([^/]+)$/);if(m){const b=M.db['users/'+m[1]+'/blocked/'+m[2]];if(b&&b.until>Date.now())throw err('permission-denied')}};
M.notify=notify;
export const getFirestore=()=>({});
export const collection=(d,...s)=>({path:s.join('/'),col:true});
export const doc=(a,...s)=>a&&a.col?ref(a.path+'/'+s.join('/')):ref(s.join('/'));
export const serverTimestamp=()=>({toMillis:()=>Date.now()});
export const getDoc=async r=>({exists:()=>r.path in M.db,data:()=>({...M.db[r.path]}),id:r.id});
export const getDocs=async c=>snapOf(c.path);
export const setDoc=async(r,v)=>{check(r.path,v);M.db[r.path]={...v};M.log.push(['set',r.path]);notify(r.path)};
export const updateDoc=async(r,v)=>{M.db[r.path]={...M.db[r.path],...v};notify(r.path)};
export const deleteDoc=async r=>{delete M.db[r.path];M.log.push(['del',r.path]);notify(r.path)};
export const writeBatch=()=>{const o=[];return{set:(r,v)=>o.push(()=>M.db[r.path]={...v}),update:(r,v)=>o.push(()=>M.db[r.path]={...M.db[r.path],...v}),commit:async()=>o.forEach(f=>f())}};
export const onSnapshot=(r,cb)=>{const s={p:r.path,col:!!r.col,cb};M.subs.push(s);setTimeout(()=>cb(s.col?snapOf(s.p):{exists:()=>s.p in M.db,data:()=>M.db[s.p]&&{...M.db[s.p]}}),0);return()=>{M.subs=M.subs.filter(x=>x!==s)}};`
};
const seed=()=>{const now=Date.now(),db={};
db['users/A']={code:'AAAAAAAA',name:'Alice'};db['codes/AAAAAAAA']={uid:'A',name:'Alice'};
db['codes/BBBBBBBB']={uid:'B',name:'Bob'};db['codes/CCCCCCCC']={uid:'C',name:'Cat'};db['codes/DDDDDDDD']={uid:'D',name:'Dan'};db['codes/EEEEEEEE']={uid:'E',name:'Eve'};db['codes/ZZZZZZZZ']={uid:'Z',name:'Zed'};
db['users/A/friends/BBBBBBBB']={uid:'B',name:'Bob'};db['users/A/grants/B']={view:true};db['users/B/grants/A']={view:true};
db['users/A/removals/B']={uid:'B',at:now};                       // Боб прибрав мене зі списку
db['users/A/friends/EEEEEEEE']={uid:'E',name:'Eve'};db['users/A/grants/E']={view:true};   // Єва — друг, якого прибираю я
db['users/A/days/2026-05-05']={ex:[],note:'',u:1,by:'E',tp:{}};   // старий день від друга: не має сповіщати
db['users/A/requests/C']={uid:'C',code:'CCCCCCCC',name:'Cat',at:now};
db['users/A/requests/D']={uid:'D',code:'DDDDDDDD',name:'Dan',at:now};
db['users/Z/blocked/A']={uid:'A',until:8.64e15};                 // Зед заблокував мене
return db};

const br=await chromium.launch(),ctx=await br.newContext({locale:'en-GB',serviceWorkers:'block'}),p=await ctx.newPage(),errs=[];
p.on('pageerror',e=>errs.push(e.message));
await ctx.addInitScript(()=>{try{localStorage.setItem('repup-guide','1')}catch(e){}});
await p.addInitScript(db=>{globalThis.__M={db,subs:[],log:[]}},seed());
const B='https://www.gstatic.com/firebasejs/11.0.2/';
for(const[n,k]of[['app','app'],['auth','auth'],['firestore','fs']])await p.route(B+'firebase-'+n+'.js',r=>r.fulfill({contentType:'text/javascript',headers:{'access-control-allow-origin':'*'},body:MOCK[k]}));
await p.goto('http://localhost:'+PORT+'/');
// 0.19: синхронізація стартує без відкриття вкладки 👥
await p.waitForTimeout(1500);
eq('sync starts without opening friends tab',await p.evaluate(()=>typeof RepUpData.onSave),'function');
await p.click('#tabFr');
await p.waitForSelector('[data-ac=accept]',{timeout:8000}).catch(async e=>{console.log('BODY:',await p.locator('#app').innerText());throw e});
const M=()=>p.evaluate(()=>({keys:Object.keys(__M.db),db:__M.db}));
const has=async k=>(await M()).keys.includes(k);
const text=()=>p.locator('#app').innerText();

// 1. Боб прибрав мене: він зник у мене, права скасовано, позначку прибрано
eq('removed friend gone from list',[await p.locator('[data-c=BBBBBBBB]').count(),(await text()).includes('removed you from friends')],[0,true]);
eq('my friend doc for Bob deleted',await has('users/A/friends/BBBBBBBB'),false);
eq('my grant to Bob deleted',await has('users/A/grants/B'),false);
eq('removal marker consumed',await has('users/A/removals/B'),false);
eq('Eve still friend',(await text()).includes('Eve'),true);
// 2. заявки: три кнопки
eq('request has accept/decline/block',await p.locator('[data-ac=block]').count(),2);
// 3. блокування Cat
await p.click('[data-ac=block][data-u=C]');await p.waitForSelector('[data-ac=unblock]');
eq('block saved',[(await M()).db['users/A/blocked/C']?.until,await has('users/A/requests/C')],[8.64e15,false]);
eq('blocked listed',(await text()).includes('Cat'),true);
// 4. відхилення Dan: пауза, але в списку заблокованих його немає
await p.click('[data-ac=decline][data-u=D]');await p.waitForFunction(()=>!document.querySelector('[data-ac=decline]'));
const dn=(await M()).db['users/A/blocked/D'];
eq('decline pause ~3 days',[dn&&dn.until>Date.now()+2.9*864e5&&dn.until<Date.now()+3.1*864e5,await has('users/A/requests/D')],[true,false]);
eq('paused not in blocked list',await p.locator('[data-ac=unblock]').count(),1);
// 5. розблокувати Cat
await p.click('[data-ac=unblock]');await p.waitForFunction(()=>!document.querySelector('[data-ac=unblock]'));
eq('unblocked',await has('users/A/blocked/C'),false);
// 6. прибираю Eve: у неї з'являється позначка, мої права скасовано
await p.click('[data-ac=rm][data-c=EEEEEEEE]');await p.click('[data-ac=rm][data-c=EEEEEEEE]');
await p.waitForFunction(()=>!document.querySelector('[data-c=EEEEEEEE]'));
eq('Eve removal',[await has('users/A/friends/EEEEEEEE'),await has('users/A/grants/E'),(await M()).db['users/E/removals/A']?.uid],[false,false,'A']);
// 7. заявка тому, хто мене заблокував: помилка, запису немає
await p.fill('input[data-in=add]','ZZZZZZZZ');await p.click('[data-ac=add]');
await p.waitForSelector('[role=status]');
eq('send to blocker refused',[await has('users/Z/requests/A'),(await text()).includes('not sent')],[false,true]);
// 8. заявка нормальному користувачу проходить
await p.fill('input[data-in=add]','CCCCCCCC');await p.click('[data-ac=add]');
await p.waitForFunction(()=>__M.db['users/C/requests/A']);
eq('normal request sent',(await M()).db['users/C/requests/A'].uid,'A');
// 9. «Нове від друзів» через синхронізацію: старий день мовчки, новий день друга — сповіщення
await p.waitForFunction(()=>localStorage.getItem('repup-inbox-A'));
eq('initial sync silent',await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('repup-inbox-A'));return[s.init,s.seen,s.items.length]}),[true,['2026-05-05'],0]);
await p.evaluate(()=>{__M.db['users/A/days/2026-06-06']={ex:[],note:'',u:Date.now(),by:'E',tp:{}};__M.notify('users/A/days/2026-06-06')});
await p.waitForFunction(()=>JSON.parse(localStorage.getItem('repup-inbox-A')).items.length===1);
eq('new friend day notified',await p.evaluate(()=>JSON.parse(localStorage.getItem('repup-inbox-A')).items.map(i=>i.k)),['2026-06-06']);
eq('no page errors',errs,[]);
await br.close();srv.kill();
console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0);
