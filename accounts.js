import cfg from './firebase-config.js';
const B='https://www.gstatic.com/firebasejs/11.0.2/',AL='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
// [укр, eng, рус]
const T={
off:['Акаунти ще не налаштовані: додайте дані Firebase у файл firebase-config.js.','Accounts are not set up yet: add your Firebase details to firebase-config.js.','Аккаунты ещё не настроены: добавьте данные Firebase в файл firebase-config.js.'],
load:['Завантаження…','Loading…','Загрузка…'],
net:['Не вдалося підключитися. Для акаунтів потрібен інтернет.','Could not connect. Accounts need internet.','Не удалось подключиться. Для аккаунтов нужен интернет.'],
retry:['Спробувати ще раз','Try again','Повторить'],
signin:['Увійти','Sign in','Войти'],reg:['Реєстрація','Register','Регистрация'],name:['Ім’я','Name','Имя'],email:['Email','Email','Email'],
pass:['Пароль (від 6 символів)','Password (6+ characters)','Пароль (от 6 символов)'],forgot:['Забули пароль?','Forgot password?','Забыли пароль?'],
google:['Увійти через Google','Continue with Google','Войти через Google'],needEmail:['Введіть email.','Enter your email.','Введите email.'],
sent:['Лист для скидання пароля надіслано.','Password reset email sent.','Письмо для сброса пароля отправлено.'],
yourId:['Ваш ID','Your ID','Ваш ID'],copy:['Копіювати ID','Copy ID','Копировать ID'],copied:['ID скопійовано.','ID copied.','ID скопирован.'],
saveName:['Зберегти ім’я','Save name','Сохранить имя'],saved:['Збережено.','Saved.','Сохранено.'],out:['Вийти','Sign out','Выйти'],
friends:['Друзі','Friends','Друзья'],addPh:['ID друга','Friend’s ID','ID друга'],addBtn:['Надіслати заявку','Send request','Отправить заявку'],
noFr:['Друзів поки немає. Попросіть ID у друга й надішліть йому заявку.','No friends yet. Ask a friend for their ID and send a request.','Друзей пока нет. Попросите ID у друга и отправьте ему заявку.'],
rm:['Видалити','Remove','Удалить'],sure:['Точно?','Sure?','Точно?'],added:['Друга додано.','Friend added.','Друг добавлен.'],
nf:['Такого ID не існує.','No such ID.','Такого ID не существует.'],self:['Це ваш власний ID.','That is your own ID.','Это ваш собственный ID.'],
dup:['Цей друг уже доданий.','Already in your friends.','Этот друг уже добавлен.'],bad:['ID має 8 символів: літери та цифри.','An ID is 8 letters and digits.','ID состоит из 8 символов: буквы и цифры.'],
eExists:['Цей email уже зареєстровано.','This email is already registered.','Этот email уже зарегистрирован.'],eEmail:['Некоректний email.','Invalid email.','Некорректный email.'],
eWeak:['Пароль закороткий (мінімум 6 символів).','Password too short (6+ characters).','Пароль слишком короткий (минимум 6 символов).'],
eCred:['Невірний email або пароль.','Wrong email or password.','Неверный email или пароль.'],eNet:['Немає зв’язку.','No connection.','Нет связи.'],
cloudOk:['Хмара: тренування синхронізовано.','Cloud: workouts synced.','Облако: тренировки синхронизированы.'],
cloudErr:['Хмара: не вдалося синхронізувати (немає зв’язку або не опубліковані правила Firestore).','Cloud: could not sync (no connection, or the Firestore rules are not published).','Облако: не удалось синхронизировать (нет связи или не опубликованы правила Firestore).'],
syncing:['Хмара: синхронізація…','Cloud: syncing…','Облако: синхронизация…'],syncNow:['Синхронізувати зараз','Sync now','Синхронизировать сейчас'],lastSync:['остання синхронізація','last sync','последняя синхронизация'],
permBtn:['Права друга','Friend’s permissions','Права друга'],pView:['Перегляд моїх тренувань','View my workouts','Просмотр моих тренировок'],pAdd:['Додавання нових тренувань','Add new workouts','Добавление новых тренировок'],pEdit:['Редагування моїх тренувань','Edit my workouts','Редактирование моих тренировок'],
permHint:['Додавання й редагування включають перегляд.','Add and edit include view.','Добавление и редактирование включают просмотр.'],
sv:['перегляд','view','просмотр'],sa:['додавання','add','добавление'],se:['редагування','edit','редактирование'],
openW:['Тренування','Workouts','Тренировки'],noAcc:['Немає доступу до тренувань','No access to workouts','Нет доступа к тренировкам'],acc:['Ваш доступ','Your access','Ваш доступ'],
lost:['Доступ закрито або змінено.','Access was removed or changed.','Доступ закрыт или изменён.'],
reqTitle:['Заявки в друзі','Friend requests','Заявки в друзья'],accept:['Прийняти','Accept','Принять'],decline:['Відхилити','Decline','Отклонить'],
sentTitle:['Надіслані заявки','Sent requests','Отправленные заявки'],waiting:['очікує відповіді','waiting for a reply','ожидает ответа'],cancel:['Скасувати','Cancel','Отменить'],
sentOk:['Заявку надіслано. Друг має її прийняти.','Request sent. Your friend has to accept it.','Заявка отправлена. Друг должен её принять.'],
already:['Заявку вже надіслано.','Request already sent.','Заявка уже отправлена.'],
nowFriend:['тепер у ваших друзях.','is now your friend.','теперь в ваших друзьях.'],declined:['заявку відхилено.','request declined.','заявка отклонена.'],
eGen:['Щось пішло не так. Спробуйте ще раз.','Something went wrong. Try again.','Что-то пошло не так. Попробуйте ещё раз.'],
block:['Заблокувати','Block','Заблокировать'],unblock:['Розблокувати','Unblock','Разблокировать'],blockedTitle:['Заблоковані','Blocked','Заблокированные'],
blockedHint:['Заблоковані не можуть надсилати вам заявки. Відхилена заявка тимчасово (на 3 дні) не дозволяє надсилати нові.','Blocked people can’t send you requests. A declined request also pauses new ones for 3 days.','Заблокированные не могут отправлять вам заявки. Отклонённая заявка также временно (на 3 дня) не даёт отправлять новые.'],
noSend:['Заявку не надіслано.','The request was not sent.','Заявка не отправлена.'],rmByFr:['прибрав(ла) вас із друзів.','removed you from friends.','убрал(а) вас из друзей.']};
const HARD=8e15,PAUSE=3*864e5,BLOCK_UNTIL=8.64e15;
let L=0,host=null,F=null,started=false,wired=false;
const S={fail:false,mode:'in',email:'',pass:'',name:'',nn:'',add:'',msg:'',user:null,me:null,fr:[],st:'init',ready:false,busy:false,rm:null,open:null,req:[],sent:[],blocked:[]};
const t=k=>T[k][window.RepUpData?.lang?.()??L],esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),fmt=c=>c.slice(0,4)+'-'+c.slice(4);
const gen=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>AL[b%32]).join('');
const sortFr=()=>S.fr.sort((a,b)=>String(a.name).localeCompare(b.name));
const errMsg=e=>{const c=e?.code||'';return t(/exists|already-in-use/.test(c)?'eExists':/invalid-email/.test(c)?'eEmail':/weak/.test(c)?'eWeak':/credential|user-not-found|wrong-password/.test(c)?'eCred':/network/.test(c)?'eNet':'eGen')};
async function start(){
  if(started)return;started=true;
  if(!cfg||String(cfg.apiKey).startsWith('PASTE')){S.st='off';return draw()}
  try{
    const[A,Au,Fs]=await Promise.all(['app','auth','firestore'].map(n=>import(B+'firebase-'+n+'.js')));
    const app=A.initializeApp(cfg);F={Au,Fs,auth:Au.getAuth(app),db:Fs.getFirestore(app)};
    S.st='ok';Au.onAuthStateChanged(F.auth,onUser);
  }catch(e){S.st='net';started=false}
  draw();
}
async function onUser(u){
  S.user=u;S.me=null;S.fr=[];S.sent=[];S.req=[];S.blocked=[];
  if(!u){stopSync();stopSocial();window.RepUpData?.leave();window.RepUpData?.reset?.()}
  S.fail=false;
  if(u){try{await profile(u);await friends()}catch(e){S.msg=t('eGen');if(!S.me)S.fail=true}}
  S.ready=true;draw();
  if(u&&S.me){startSync();startSocial()}
}
// ---- заявки в друзі
const so={u1:null,u2:null,u3:null,busy:new Set()},badge=()=>window.RepUpData?.badge?.(S.req.length);
function stopSocial(){so.u1?.();so.u2?.();so.u3?.();so.u1=so.u2=so.u3=null;S.req=[];badge()}
function startSocial(){
  stopSocial();const{Fs,db}=F,me=S.user.uid;
  so.u1=Fs.onSnapshot(Fs.collection(db,'users',me,'requests'),async snap=>{
    const list=[];
    await Promise.all(snap.docs.map(async d=>{const r=d.data();
      try{const c=await Fs.getDoc(Fs.doc(db,'codes',String(r.code)));if(c.exists()&&c.data().uid===d.id)list.push({uid:d.id,code:r.code,name:c.data().name})}catch(e){}}));
    S.req=list.sort((a,b)=>String(a.name).localeCompare(b.name));badge();soft()},()=>{});
  so.u2=Fs.onSnapshot(Fs.collection(db,'users',me,'accepts'),async snap=>{for(const d of snap.docs)await takeAccept(d)},()=>{});
  so.u3=Fs.onSnapshot(Fs.collection(db,'users',me,'removals'),async snap=>{for(const d of snap.docs)await takeRemoval(d)},()=>{});
}
// друг прибрав мене зі своїх друзів: прибираю його у себе й відкликаю свої права для нього
async function takeRemoval(d){
  const key='r'+d.id;if(so.busy.has(key))return;so.busy.add(key);
  try{const{Fs,db}=F,me=S.user.uid,f=S.fr.find(x=>x.uid===d.id),at=+d.data().at||0,added=f?.addedAt?.toMillis?.()||0;
    if(f&&!(added&&at&&at<added)){      // позначка старіша за поточну дружбу — ігнорую
      await Fs.deleteDoc(Fs.doc(db,'users',me,'friends',f.code));
      try{await Fs.deleteDoc(Fs.doc(db,'users',me,'grants',f.uid))}catch(e){}
      S.fr=S.fr.filter(x=>x!==f);if(S.open===f.code)S.open=null;S.msg=f.name+' '+t('rmByFr');S.fresh=true;
    }
    await Fs.deleteDoc(Fs.doc(db,'users',me,'removals',d.id));soft();
  }catch(e){}finally{so.busy.delete(key)}
}
// скасувати старі позначки «прибрав зі списку» між нами (після нової дружби)
async function clearRemovals(other){
  const{Fs,db}=F,me=S.user.uid;
  try{await Fs.deleteDoc(Fs.doc(db,'users',other,'removals',me))}catch(e){}
  try{await Fs.deleteDoc(Fs.doc(db,'users',me,'removals',other))}catch(e){}
}
async function acceptReq(r){
  const{Fs,db}=F,me=S.user.uid;
  await clearRemovals(r.uid);
  await Fs.setDoc(Fs.doc(db,'users',r.uid,'accepts',me),{uid:me,code:S.me.code,name:S.me.name});
  await Fs.setDoc(Fs.doc(db,'users',me,'friends',r.code),{uid:r.uid,name:r.name,addedAt:Fs.serverTimestamp()});
  await Fs.deleteDoc(Fs.doc(db,'users',me,'requests',r.uid));
  try{await Fs.deleteDoc(Fs.doc(db,'users',me,'blocked',r.uid))}catch(e){}
  if(!S.fr.some(f=>f.uid===r.uid))S.fr.push({code:r.code,uid:r.uid,name:r.name});
  S.req=S.req.filter(x=>x.uid!==r.uid);sortFr();await grants();badge();
}
// мене прийняли: додаю друга собі
async function takeAccept(d){
  if(so.busy.has(d.id))return;so.busy.add(d.id);
  try{const{Fs,db}=F,me=S.user.uid,a=d.data();
    const c=await Fs.getDoc(Fs.doc(db,'codes',String(a.code)));
    if(c.exists()&&c.data().uid===d.id){
      await clearRemovals(d.id);
      await Fs.setDoc(Fs.doc(db,'users',me,'friends',a.code),{uid:d.id,name:c.data().name,addedAt:Fs.serverTimestamp()});
      if(!S.fr.some(f=>f.uid===d.id))S.fr.push({code:a.code,uid:d.id,name:c.data().name});
      S.msg=c.data().name+' '+t('nowFriend');S.fresh=true;sortFr();await grants();
    }
    await Fs.deleteDoc(Fs.doc(db,'users',me,'accepts',d.id));
    try{await Fs.deleteDoc(Fs.doc(db,'users',me,'sent',d.id))}catch(e){}
    S.sent=S.sent.filter(x=>x.uid!==d.id);soft();
  }catch(e){}finally{so.busy.delete(d.id)}
}
// чорний список (until дуже далеко) і «паузи» після відхилених заявок; прострочені паузи прибираю
async function loadBlocked(){
  const{Fs,db}=F,s=await Fs.getDocs(Fs.collection(db,'users',S.user.uid,'blocked')),now=Date.now();
  s.docs.forEach(d=>{if(+d.data().until<now)Fs.deleteDoc(d.ref).catch(()=>{})});
  S.blocked=s.docs.map(d=>({uid:d.id,...d.data()})).filter(x=>+x.until>=HARD).sort((a,b)=>String(a.name).localeCompare(b.name));
}
const hold=(r,until)=>F.Fs.setDoc(F.Fs.doc(F.db,'users',S.user.uid,'blocked',r.uid),{uid:r.uid,code:r.code,name:r.name,until,at:Date.now()});
async function loadSent(){
  const{Fs,db}=F,s=await Fs.getDocs(Fs.collection(db,'users',S.user.uid,'sent'));
  S.sent=s.docs.map(d=>({uid:d.id,...d.data()}));await checkSent();
}
// заявки, які зникли без прийняття, вважаються відхиленими
async function checkSent(){
  if(!S.user||!F)return;const{Fs,db}=F,me=S.user.uid,gone=[];
  await Promise.all(S.sent.map(async x=>{try{
    if((await Fs.getDoc(Fs.doc(db,'users',x.uid,'requests',me))).exists())return;
    if(S.fr.some(f=>f.uid===x.uid))return;
    if((await Fs.getDoc(Fs.doc(db,'users',me,'accepts',x.uid))).exists())return;
    gone.push(x)}catch(e){}}));
  if(!gone.length)return;
  for(const x of gone){try{await Fs.deleteDoc(Fs.doc(db,'users',me,'sent',x.uid))}catch(e){}}
  S.sent=S.sent.filter(x=>!gone.includes(x));S.msg=gone.map(g=>g.name).join(', ')+': '+t('declined');S.fresh=true;
}
// ---- права: що я дав другу (give) і що друг дав мені (got)
async function grants(){
  const{Fs,db}=F;
  await Promise.all(S.fr.map(async f=>{if(!f.uid)return;
    try{const[a,b]=await Promise.all([Fs.getDoc(Fs.doc(db,'users',S.user.uid,'grants',f.uid)),Fs.getDoc(Fs.doc(db,'users',f.uid,'grants',S.user.uid))]);
      f.give=a.exists()?a.data():null;f.got=b.exists()?b.data():null}catch(e){}}));
}
async function setGrant(code,key,val){
  const f=S.fr.find(x=>x.code===code);if(!f?.uid)return;
  const g={view:!!f.give?.view,add:!!f.give?.add,edit:!!f.give?.edit};g[key]=val;
  if(val&&key!=='view')g.view=true;if(!g.view){g.add=false;g.edit=false}
  await run(async()=>{const{Fs,db}=F,ref=Fs.doc(db,'users',S.user.uid,'grants',f.uid);
    if(!g.view)await Fs.deleteDoc(ref);else await Fs.setDoc(ref,{...g,updatedAt:Fs.serverTimestamp()});
    f.give=g.view?g:null});
}
// ---- хмарна синхронізація власних тренувань
const sy={unsub:null,dirty:new Set(),timer:0,st:'off'};
const tmo=(p,ms=10000)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(new Error('timeout')),ms))]);
function stopSync(){sy.unsub?.();sy.unsub2?.();sy.unsub=sy.unsub2=null;sy.st='off';clearTimeout(sy.timer);clearTimeout(sy.ptimer);sy.dirty.clear();const D=window.RepUpData;if(D){D.onSave=null;D.onPrefs=null}}
async function pushPrefs(){const D=window.RepUpData;if(!D||!S.user||!F)return;try{await tmo(F.Fs.updateDoc(F.Fs.doc(F.db,'users',S.user.uid),{prefs:D.prefs()}))}catch(e){}}
function startSync(){
  const D=window.RepUpData;if(!D||!F||!S.user)return;stopSync();
  const uid=S.user.uid,{Fs,db}=F,col=Fs.collection(db,'users',uid,'days');
  try{const last=localStorage.getItem('repup-sync-uid');if(last&&last!==uid)D.swap(last);localStorage.setItem('repup-sync-uid',uid)}catch(e){}
  sy.st='wait';
  D.onSave=k=>{sy.dirty.add(k);clearTimeout(sy.timer);sy.timer=setTimeout(pushDays,600)};
  D.onPrefs=()=>{clearTimeout(sy.ptimer);sy.ptimer=setTimeout(pushPrefs,600)};
  sy.unsub2=Fs.onSnapshot(Fs.doc(db,'users',uid),snap=>{const p=snap.data()?.prefs;if(p&&D.applyPrefs(p))soft();else if(D.prefs().pu>(+p?.pu||0))pushPrefs()},()=>{});
  sy.unsub=Fs.onSnapshot(col,snap=>{const map={};snap.forEach(d=>{map[d.id]=d.data()});
    D.friendDays?.(uid,map,id=>S.fr.find(f=>f.uid===id)?.name);        // нові дні від друзів → «Нове від друзів»
    const cached=!!snap.metadata?.fromCache;      // без мережі знімок може бути порожнім: це не означає, що днів у хмарі немає
    D.merge(map,cached).forEach(k=>sy.dirty.add(k));if(!cached){sy.st='ok';sy.last=Date.now();if(sy.dirty.size)pushDays()}soft()},
    e=>{sy.st='err';soft()});
}
async function pushDays(){
  const D=window.RepUpData;if(!D||!S.user||!F)return;
  const{Fs,db}=F,col=Fs.collection(db,'users',S.user.uid,'days'),keys=[...sy.dirty];sy.dirty.clear();
  try{for(const k of keys){const v=D.get(k);if(v)await tmo(Fs.setDoc(Fs.doc(col,k),v))}sy.st='ok';sy.last=Date.now()}
  catch(e){keys.forEach(k=>sy.dirty.add(k));sy.st='err'}
  soft();
}
// ---- відкрити тренування друга
function openFriend(f){
  return run(async()=>{
    const D=window.RepUpData,{Fs,db}=F;if(!D)return;
    const g=await Fs.getDoc(Fs.doc(db,'users',f.uid,'grants',S.user.uid));
    if(!g.exists()||!g.data().view){f.got=null;S.msg=t('lost');return}
    f.got=g.data();const col=Fs.collection(db,'users',f.uid,'days');let unsub=()=>{};
    D.enter({uid:f.uid,name:f.name,me:S.user.uid,perm:{view:true,add:!!f.got.add,edit:!!f.got.edit},write:(k,v)=>Fs.setDoc(Fs.doc(col,k),v),leave:()=>unsub()});
    unsub=Fs.onSnapshot(col,snap=>{const m={};snap.forEach(d=>{m[d.id]=d.data()});D.setRemote(m)},e=>D.fail());
  });
}
async function profile(u){
  const{Fs,db}=F,ref=Fs.doc(db,'users',u.uid),s=await Fs.getDoc(ref);
  if(s.exists()){S.me=s.data();S.nn=S.me.name;return}
  const name=(S.name.trim()||u.displayName||(u.email||'').split('@')[0]||'User').slice(0,40);
  for(let i=0;i<6;i++){
    const code=gen(),b=Fs.writeBatch(db);
    b.set(Fs.doc(db,'codes',code),{uid:u.uid,name});b.set(ref,{code,name,createdAt:Fs.serverTimestamp()});
    try{await b.commit();S.me={code,name};S.nn=name;return}catch(e){if(e.code!=='permission-denied')throw e}
  }
  throw new Error('code');
}
async function friends(){
  const{Fs,db}=F,col=Fs.collection(db,'users',S.user.uid,'friends'),s=await Fs.getDocs(col);
  S.fr=s.docs.map(d=>({code:d.id,...d.data()}));sortFr();draw();
  await Promise.all(S.fr.map(async f=>{try{const c=await Fs.getDoc(Fs.doc(db,'codes',f.code));
    if(c.exists()&&c.data().name!==f.name){f.name=c.data().name;await Fs.updateDoc(Fs.doc(col,f.code),{name:f.name})}}catch(e){}}));
  sortFr();await grants();await loadSent();try{await loadBlocked()}catch(e){}
}
async function run(fn){
  if(S.busy)return;S.busy=true;S.msg='';draw();
  try{await fn()}catch(e){if(!/popup-closed|cancelled/.test(e?.code||''))S.msg=errMsg(e)}
  S.busy=false;draw();
}
const acts={
  in:()=>{S.mode='in';S.msg='';draw()},reg:()=>{S.mode='reg';S.msg='';draw()},retry:()=>{started=false;S.st='init';start();draw()},
  go:()=>run(async()=>{const{Au,auth}=F;S.email=S.email.trim();
    if(S.mode==='reg')await Au.createUserWithEmailAndPassword(auth,S.email,S.pass);else await Au.signInWithEmailAndPassword(auth,S.email,S.pass);S.pass=''}),
  google:()=>run(()=>F.Au.signInWithPopup(F.auth,new F.Au.GoogleAuthProvider())),
  forgot:()=>run(async()=>{if(!S.email.trim()){S.msg=t('needEmail');return}await F.Au.sendPasswordResetEmail(F.auth,S.email.trim());S.msg=t('sent')}),
  reprof:()=>{if(S.user)onUser(S.user)},
  out:()=>F.Au.signOut(F.auth),
  copy:async()=>{try{await navigator.clipboard.writeText(S.me.code);S.msg=t('copied')}catch(e){S.msg=fmt(S.me.code)}draw()},
  saveName:()=>run(async()=>{const name=S.nn.trim().slice(0,40);if(!name)return;const{Fs,db}=F,b=Fs.writeBatch(db);
    b.set(Fs.doc(db,'codes',S.me.code),{uid:S.user.uid,name});b.update(Fs.doc(db,'users',S.user.uid),{name});await b.commit();S.me.name=name;S.msg=t('saved')}),
  add:()=>run(async()=>{
    const code=S.add.toUpperCase().replace(/[^A-Z0-9]/g,''),{Fs,db}=F;
    if(!/^[A-HJ-NP-Z2-9]{8}$/.test(code)){S.msg=t('bad');return}
    if(code===S.me.code){S.msg=t('self');return}
    if(S.fr.some(f=>f.code===code)){S.msg=t('dup');return}
    const c=await Fs.getDoc(Fs.doc(db,'codes',code));if(!c.exists()){S.msg=t('nf');return}
    const to=c.data().uid,name=c.data().name,me=S.user.uid;
    const inc=S.req.find(r=>r.uid===to);
    if(inc){await acceptReq(inc);S.add='';S.msg=t('added');return}          // він уже надіслав заявку мені
    const sentRef=Fs.doc(db,'users',me,'sent',to);
    if(S.sent.some(x=>x.uid===to)){S.msg=t('already');return}
    await clearRemovals(to);
    if(!(await Fs.getDoc(Fs.doc(db,'users',to,'requests',me))).exists()){
      try{await Fs.setDoc(Fs.doc(db,'users',to,'requests',me),{uid:me,code:S.me.code,name:S.me.name,at:Date.now()})}
      catch(e){S.msg=/permission/.test(e?.code||'')?t('noSend'):errMsg(e);return}      // заблокований або заявка на паузі
    }
    await Fs.setDoc(sentRef,{uid:to,code,name,at:Date.now()});
    S.sent.push({uid:to,code,name,at:Date.now()});S.add='';S.msg=t('sentOk')}),
  accept:b=>run(async()=>{const r=S.req.find(x=>x.uid===b.dataset.u);if(r){await acceptReq(r);S.msg=t('added')}}),
  decline:b=>run(async()=>{const r=S.req.find(x=>x.uid===b.dataset.u);
    if(r)try{await hold(r,Date.now()+PAUSE)}catch(e){}      // пауза: нові заявки від нього кілька днів не пройдуть
    await F.Fs.deleteDoc(F.Fs.doc(F.db,'users',S.user.uid,'requests',b.dataset.u));S.req=S.req.filter(x=>x.uid!==b.dataset.u);badge()}),
  block:b=>run(async()=>{const r=S.req.find(x=>x.uid===b.dataset.u);if(!r)return;
    await hold(r,BLOCK_UNTIL);
    await F.Fs.deleteDoc(F.Fs.doc(F.db,'users',S.user.uid,'requests',r.uid));
    S.req=S.req.filter(x=>x.uid!==r.uid);S.blocked=S.blocked.filter(x=>x.uid!==r.uid).concat([{uid:r.uid,code:r.code,name:r.name,until:BLOCK_UNTIL}]);badge()}),
  unblock:b=>run(async()=>{await F.Fs.deleteDoc(F.Fs.doc(F.db,'users',S.user.uid,'blocked',b.dataset.u));S.blocked=S.blocked.filter(x=>x.uid!==b.dataset.u)}),
  cancel:b=>run(async()=>{const u=b.dataset.u,{Fs,db}=F;try{await Fs.deleteDoc(Fs.doc(db,'users',u,'requests',S.user.uid))}catch(e){}
    await Fs.deleteDoc(Fs.doc(db,'users',S.user.uid,'sent',u));S.sent=S.sent.filter(x=>x.uid!==u)}),
  syncNow:()=>run(async()=>{const D=window.RepUpData,{Fs,db}=F;sy.st='wait';
    try{const s=await tmo(Fs.getDocs(Fs.collection(db,'users',S.user.uid,'days')));const m={};s.forEach(d=>{m[d.id]=d.data()});D.merge(m).forEach(k=>sy.dirty.add(k));await pushDays();pushPrefs()}
    catch(e){sy.st='err'}}),
  perm:b=>{S.open=S.open===b.dataset.c?null:b.dataset.c;draw()},
  openF:b=>{const f=S.fr.find(x=>x.code===b.dataset.c);if(f?.uid)openFriend(f)},
  rm:(b)=>{const c=b.dataset.c;
    if(S.rm!==c){S.rm=c;draw();setTimeout(()=>{if(S.rm===c){S.rm=null;draw()}},3000);return}
    S.rm=null;run(async()=>{const f=S.fr.find(x=>x.code===c),{Fs,db}=F;
      if(f?.uid)try{await Fs.deleteDoc(Fs.doc(db,'users',S.user.uid,'grants',f.uid))}catch(e){}
      await Fs.deleteDoc(Fs.doc(db,'users',S.user.uid,'friends',c));S.fr=S.fr.filter(x=>x.code!==c);
      // повідомляю друга, щоб і в нього я зник зі списку
      if(f?.uid)try{await Fs.setDoc(Fs.doc(db,'users',f.uid,'removals',S.user.uid),{uid:S.user.uid,at:Date.now()})}catch(e){}})}
};
const inp=(k,label,type,ac)=>'<label>'+label+'<input data-in="'+k+'" type="'+type+'" autocomplete="'+ac+'"'+(k==='email'?' inputmode="email" autocapitalize="off"':'')+' value="'+esc(S[k])+'"></label>';
const pl=g=>g?[g.view&&t('sv'),g.add&&t('sa'),g.edit&&t('se')].filter(Boolean).join(', '):'';
function friendRow(f,d){
  const o=S.open===f.code,g=f.give||{},ck=(k,l)=>'<label class="ck"><input type="checkbox" data-gr="'+k+'" data-c="'+f.code+'"'+(g[k]?' checked':'')+d+'>'+l+'</label>';
  return '<div class="stack" style="border-top:1px solid var(--line);padding-top:10px"><div class="row between"><div><b>'+esc(f.name)+'</b><br><small>'+esc(fmt(f.code))+'</small></div>'+
    '<button data-ac="rm" data-c="'+f.code+'"'+(S.rm===f.code?' class="fail"':'')+'>'+t(S.rm===f.code?'sure':'rm')+'</button></div>'+
    '<div class="row between"><small>'+(f.got?.view?t('acc')+': '+pl(f.got):t('noAcc'))+'</small>'+(f.got?.view?'<button class="primary" data-ac="openF" data-c="'+f.code+'"'+d+'>'+t('openW')+'</button>':'')+'</div>'+
    '<button data-ac="perm" data-c="'+f.code+'" aria-expanded="'+o+'">'+t('permBtn')+(pl(g)?' · '+pl(g):'')+(o?' ▴':' ▾')+'</button>'+
    (o?ck('view',t('pView'))+ck('add',t('pAdd'))+ck('edit',t('pEdit'))+'<small>'+t('permHint')+'</small>':'')+'</div>';
}
const reqCard=d=>S.req.length?'<section class="card stack"><h2>'+t('reqTitle')+' · '+S.req.length+'</h2>'+S.req.map(r=>'<div class="stack" style="border-top:1px solid var(--line);padding-top:10px"><div><b>'+esc(r.name)+'</b><br><small>'+esc(fmt(r.code))+'</small></div><div class="row" style="flex-wrap:wrap"><button class="primary" data-ac="accept" data-u="'+r.uid+'"'+d+'>'+t('accept')+'</button><button data-ac="decline" data-u="'+r.uid+'"'+d+'>'+t('decline')+'</button><button data-ac="block" data-u="'+r.uid+'"'+d+'>'+t('block')+'</button></div></div>').join('')+'</section>':'';
const blockedRows=d=>S.blocked.length?'<h2 style="margin-top:8px">'+t('blockedTitle')+'</h2>'+S.blocked.map(x=>'<div class="row between"><div><b>'+esc(x.name)+'</b><br><small>'+esc(fmt(String(x.code||'????????').padEnd(8,'?').slice(0,8)))+'</small></div><button data-ac="unblock" data-u="'+x.uid+'"'+d+'>'+t('unblock')+'</button></div>').join('')+'<small>'+t('blockedHint')+'</small>':'';
const sentRows=d=>S.sent.length?'<h2 style="margin-top:8px">'+t('sentTitle')+'</h2>'+S.sent.map(x=>'<div class="row between"><div><b>'+esc(x.name)+'</b><br><small>'+esc(fmt(String(x.code||'').padEnd(8,'?').slice(0,8)))+' · '+t('waiting')+'</small></div><button data-ac="cancel" data-u="'+x.uid+'"'+d+'>'+t('cancel')+'</button></div>').join(''):'';
function html(){
  if(S.st==='off')return '<p>'+t('off')+'</p>';
  if(S.st==='net')return '<p>'+t('net')+'</p><button data-ac="retry">'+t('retry')+'</button>';
  if(S.st==='init'||!S.ready)return '<p>'+t('load')+'</p>';
  const m=S.msg?'<p role="status">'+esc(S.msg)+'</p>':'',d=S.busy?' disabled':'';
  if(!S.user)return '<section class="card stack"><div class="row"><button data-ac="in" class="'+(S.mode==='in'?'primary':'')+'">'+t('signin')+'</button><button data-ac="reg" class="'+(S.mode==='reg'?'primary':'')+'">'+t('reg')+'</button></div>'+
    (S.mode==='reg'?inp('name',t('name'),'text','nickname'):'')+inp('email',t('email'),'email','email')+inp('pass',t('pass'),'password',S.mode==='reg'?'new-password':'current-password')+
    '<button class="primary" data-ac="go"'+d+'>'+t(S.mode==='in'?'signin':'reg')+'</button>'+(S.mode==='in'?'<button data-ac="forgot"'+d+'>'+t('forgot')+'</button>':'')+
    '<button data-ac="google"'+d+'>'+t('google')+'</button>'+m+'</section>';
  if(!S.me)return '<p>'+t(S.fail?'eNet':'load')+'</p>'+m+(S.fail?'<button class="primary" data-ac="reprof"'+d+'>'+t('retry')+'</button><button data-ac="out">'+t('out')+'</button>':'');
  return '<section class="card stack"><small>'+esc(S.user.email||'')+'</small><div><small>'+t('yourId')+'</small><div class="num" style="font-size:36px;letter-spacing:.06em">'+esc(fmt(S.me.code))+'</div></div>'+
    '<button data-ac="copy">'+t('copy')+'</button>'+inp('nn',t('name'),'text','nickname')+'<button data-ac="saveName"'+d+'>'+t('saveName')+'</button>'+(sy.st!=='off'?'<small>'+t(sy.st==='ok'?'cloudOk':sy.st==='wait'?'syncing':'cloudErr')+(sy.st==='ok'&&sy.last?' · '+t('lastSync')+' '+new Date(sy.last).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}):'')+'</small><button data-ac="syncNow"'+d+'>'+t('syncNow')+'</button>':'')+'</section>'+
    reqCard(d)+'<section class="card stack"><h2>'+t('friends')+'</h2><div class="row"><input data-in="add" aria-label="'+t('addPh')+'" placeholder="'+t('addPh')+'" autocapitalize="characters" autocomplete="off" value="'+esc(S.add)+'"><button class="primary" data-ac="add"'+d+'>'+t('addBtn')+'</button></div>'+m+
    (S.fr.length?S.fr.map(f=>friendRow(f,d)).join(''):'<small>'+t('noFr')+'</small>')+sentRows(d)+blockedRows(d)+'</section>'+
    '<button data-ac="out">'+t('out')+'</button>';
}
function draw(){pend=false;if(host?.isConnected&&host.dataset.v==='fr')host.innerHTML=html()}
// перемальовування з фону (хмара, заявки): не збиваємо введення; відкладене виконується, коли поле втратило фокус
let pend=false;
const typingHere=()=>{const a=document.activeElement;return !!(a&&host?.contains(a)&&a.matches('input[data-in]'))};
function soft(){if(typingHere()){pend=true;return}draw()}
function wire(){
  if(wired)return;wired=true;
  host.addEventListener('click',ev=>{const b=ev.target.closest('[data-ac]');if(b&&host.dataset.v==='fr'&&acts[b.dataset.ac])acts[b.dataset.ac](b)});
  host.addEventListener('change',ev=>{const k=ev.target.dataset?.gr;if(k)setGrant(ev.target.dataset.c,k,ev.target.checked)});
  host.addEventListener('focusout',()=>{if(pend)setTimeout(()=>{if(pend&&!typingHere())draw()},600)});
  host.addEventListener('input',ev=>{const k=ev.target.dataset?.in;if(k)S[k]=ev.target.value});
  host.addEventListener('keydown',ev=>{const k=ev.target.dataset?.in;if(ev.key==='Enter'&&k)acts[k==='add'?'add':k==='nn'?'saveName':'go']()});
}
window.RepUpAccounts={show(el,lang){host=el;L=lang;wire();if(!S.fresh)S.msg='';S.fresh=false;draw();start();if(S.user&&S.fr.length)grants().then(draw);if(S.user&&S.me)checkSent().then(draw)}};
// старт одразу при завантаженні (а не лише після відкриття вкладки 👥), щоб синхронізація й сповіщення працювали завжди
addEventListener('online',()=>{if(!started)start();else if(S.user&&!S.me)onUser(S.user)});
start();
