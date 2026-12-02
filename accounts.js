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
friends:['Друзі','Friends','Друзья'],addPh:['ID друга','Friend’s ID','ID друга'],addBtn:['Додати','Add','Добавить'],
noFr:['Друзів поки немає. Попросіть ID у друга й додайте його.','No friends yet. Ask a friend for their ID and add it.','Друзей пока нет. Попросите ID у друга и добавьте его.'],
rm:['Видалити','Remove','Удалить'],sure:['Точно?','Sure?','Точно?'],added:['Друга додано.','Friend added.','Друг добавлен.'],
nf:['Такого ID не існує.','No such ID.','Такого ID не существует.'],self:['Це ваш власний ID.','That is your own ID.','Это ваш собственный ID.'],
dup:['Цей друг уже доданий.','Already in your friends.','Этот друг уже добавлен.'],bad:['ID має 8 символів: літери та цифри.','An ID is 8 letters and digits.','ID состоит из 8 символов: буквы и цифры.'],
eExists:['Цей email уже зареєстровано.','This email is already registered.','Этот email уже зарегистрирован.'],eEmail:['Некоректний email.','Invalid email.','Некорректный email.'],
eWeak:['Пароль закороткий (мінімум 6 символів).','Password too short (6+ characters).','Пароль слишком короткий (минимум 6 символов).'],
eCred:['Невірний email або пароль.','Wrong email or password.','Неверный email или пароль.'],eNet:['Немає зв’язку.','No connection.','Нет связи.'],
cloudOk:['Хмара: тренування синхронізовано.','Cloud: workouts synced.','Облако: тренировки синхронизированы.'],
cloudErr:['Хмара: помилка синхронізації. Опублікуйте оновлені правила Firestore.','Cloud: sync error. Publish the updated Firestore rules.','Облако: ошибка синхронизации. Опубликуйте обновлённые правила Firestore.'],
permBtn:['Права друга','Friend’s permissions','Права друга'],pView:['Перегляд моїх тренувань','View my workouts','Просмотр моих тренировок'],pAdd:['Додавання нових тренувань','Add new workouts','Добавление новых тренировок'],pEdit:['Редагування моїх тренувань','Edit my workouts','Редактирование моих тренировок'],
permHint:['Додавання й редагування включають перегляд. Друг побачить ваші тренування, лише якщо теж додав ваш ID.','Add and edit include view. Your friend only sees your workouts if they also added your ID.','Добавление и редактирование включают просмотр. Друг увидит ваши тренировки, только если тоже добавил ваш ID.'],
sv:['перегляд','view','просмотр'],sa:['додавання','add','добавление'],se:['редагування','edit','редактирование'],
openW:['Тренування','Workouts','Тренировки'],noAcc:['Немає доступу до тренувань','No access to workouts','Нет доступа к тренировкам'],acc:['Ваш доступ','Your access','Ваш доступ'],
lost:['Доступ закрито або змінено.','Access was removed or changed.','Доступ закрыт или изменён.'],
eGen:['Щось пішло не так. Спробуйте ще раз.','Something went wrong. Try again.','Что-то пошло не так. Попробуйте ещё раз.']};
let L=0,host=null,F=null,started=false,wired=false;
const S={mode:'in',email:'',pass:'',name:'',nn:'',add:'',msg:'',user:null,me:null,fr:[],st:'init',ready:false,busy:false,rm:null,open:null};
const t=k=>T[k][L],esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),fmt=c=>c.slice(0,4)+'-'+c.slice(4);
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
  S.user=u;S.me=null;S.fr=[];
  if(!u){stopSync();window.RepUpData?.leave()}
  if(u){try{await profile(u);await friends()}catch(e){S.msg=t('eGen')}}
  S.ready=true;draw();
  if(u&&S.me)startSync();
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
function stopSync(){sy.unsub?.();sy.unsub=null;sy.st='off';clearTimeout(sy.timer);sy.dirty.clear();const D=window.RepUpData;if(D)D.onSave=null}
function startSync(){
  const D=window.RepUpData;if(!D||!F||!S.user)return;stopSync();
  const uid=S.user.uid,{Fs,db}=F,col=Fs.collection(db,'users',uid,'days');
  const last=localStorage.getItem('repup-sync-uid');if(last&&last!==uid)D.swap(last);
  localStorage.setItem('repup-sync-uid',uid);
  D.onSave=k=>{sy.dirty.add(k);clearTimeout(sy.timer);sy.timer=setTimeout(pushDays,600)};
  sy.unsub=Fs.onSnapshot(col,snap=>{const map={};snap.forEach(d=>{map[d.id]=d.data()});
    D.merge(map).forEach(k=>sy.dirty.add(k));sy.st='ok';if(sy.dirty.size)pushDays();draw()},
    e=>{sy.st='err';draw()});
}
async function pushDays(){
  const D=window.RepUpData;if(!D||!S.user||!F)return;
  const{Fs,db}=F,col=Fs.collection(db,'users',S.user.uid,'days'),keys=[...sy.dirty];sy.dirty.clear();
  try{for(const k of keys){const v=D.get(k);if(v)await Fs.setDoc(Fs.doc(col,k),v)}sy.st='ok'}
  catch(e){keys.forEach(k=>sy.dirty.add(k));sy.st='err'}
  draw();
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
  sortFr();await grants();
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
    const d={uid:c.data().uid,name:c.data().name};
    await Fs.setDoc(Fs.doc(db,'users',S.user.uid,'friends',code),{...d,addedAt:Fs.serverTimestamp()});
    S.fr.push({code,...d});sortFr();await grants();S.add='';S.msg=t('added')}),
  perm:b=>{S.open=S.open===b.dataset.c?null:b.dataset.c;draw()},
  openF:b=>{const f=S.fr.find(x=>x.code===b.dataset.c);if(f?.uid)openFriend(f)},
  rm:(b)=>{const c=b.dataset.c;
    if(S.rm!==c){S.rm=c;draw();setTimeout(()=>{if(S.rm===c){S.rm=null;draw()}},3000);return}
    S.rm=null;run(async()=>{const f=S.fr.find(x=>x.code===c),{Fs,db}=F;
      if(f?.uid)try{await Fs.deleteDoc(Fs.doc(db,'users',S.user.uid,'grants',f.uid))}catch(e){}
      await Fs.deleteDoc(Fs.doc(db,'users',S.user.uid,'friends',c));S.fr=S.fr.filter(x=>x.code!==c)})}
};
const inp=(k,label,type,ac)=>'<label>'+label+'<input data-in="'+k+'" type="'+type+'" autocomplete="'+ac+'"'+(k==='email'?' inputmode="email" autocapitalize="off"':'')+' value="'+esc(S[k])+'"></label>';
const pl=g=>g?[g.view&&t('sv'),g.add&&t('sa'),g.edit&&t('se')].filter(Boolean).join(', '):'';
function friendRow(f,d){
  const o=S.open===f.code,g=f.give||{},ck=(k,l)=>'<label class="ck"><input type="checkbox" data-gr="'+k+'" data-c="'+f.code+'"'+(g[k]?' checked':'')+d+'>'+l+'</label>';
  return '<div class="stack" style="border-top:1px solid var(--line);padding-top:10px"><div class="row between"><div><b>'+esc(f.name)+'</b><br><small>'+fmt(f.code)+'</small></div>'+
    '<button data-ac="rm" data-c="'+f.code+'"'+(S.rm===f.code?' class="fail"':'')+'>'+t(S.rm===f.code?'sure':'rm')+'</button></div>'+
    '<div class="row between"><small>'+(f.got?.view?t('acc')+': '+pl(f.got):t('noAcc'))+'</small>'+(f.got?.view?'<button class="primary" data-ac="openF" data-c="'+f.code+'"'+d+'>'+t('openW')+'</button>':'')+'</div>'+
    '<button data-ac="perm" data-c="'+f.code+'" aria-expanded="'+o+'">'+t('permBtn')+(pl(g)?' · '+pl(g):'')+(o?' ▴':' ▾')+'</button>'+
    (o?ck('view',t('pView'))+ck('add',t('pAdd'))+ck('edit',t('pEdit'))+'<small>'+t('permHint')+'</small>':'')+'</div>';
}
function html(){
  if(S.st==='off')return '<p>'+t('off')+'</p>';
  if(S.st==='net')return '<p>'+t('net')+'</p><button data-ac="retry">'+t('retry')+'</button>';
  if(S.st==='init'||!S.ready)return '<p>'+t('load')+'</p>';
  const m=S.msg?'<p role="status">'+esc(S.msg)+'</p>':'',d=S.busy?' disabled':'';
  if(!S.user)return '<section class="card stack"><div class="row"><button data-ac="in" class="'+(S.mode==='in'?'primary':'')+'">'+t('signin')+'</button><button data-ac="reg" class="'+(S.mode==='reg'?'primary':'')+'">'+t('reg')+'</button></div>'+
    (S.mode==='reg'?inp('name',t('name'),'text','nickname'):'')+inp('email',t('email'),'email','email')+inp('pass',t('pass'),'password',S.mode==='reg'?'new-password':'current-password')+
    '<button class="primary" data-ac="go"'+d+'>'+t(S.mode==='in'?'signin':'reg')+'</button>'+(S.mode==='in'?'<button data-ac="forgot"'+d+'>'+t('forgot')+'</button>':'')+
    '<button data-ac="google"'+d+'>'+t('google')+'</button>'+m+'</section>';
  if(!S.me)return '<p>'+t('load')+'</p>'+m;
  return '<section class="card stack"><small>'+esc(S.user.email||'')+'</small><div><small>'+t('yourId')+'</small><div class="num" style="font-size:36px;letter-spacing:.06em">'+fmt(S.me.code)+'</div></div>'+
    '<button data-ac="copy">'+t('copy')+'</button>'+inp('nn',t('name'),'text','nickname')+'<button data-ac="saveName"'+d+'>'+t('saveName')+'</button>'+(sy.st!=='off'?'<small>'+t(sy.st==='ok'?'cloudOk':'cloudErr')+'</small>':'')+'</section>'+
    '<section class="card stack"><h2>'+t('friends')+'</h2><div class="row"><input data-in="add" aria-label="'+t('addPh')+'" placeholder="'+t('addPh')+'" autocapitalize="characters" autocomplete="off" value="'+esc(S.add)+'"><button class="primary" data-ac="add"'+d+'>'+t('addBtn')+'</button></div>'+m+
    (S.fr.length?S.fr.map(f=>friendRow(f,d)).join(''):'<small>'+t('noFr')+'</small>')+'</section>'+
    '<button data-ac="out">'+t('out')+'</button>';
}
function draw(){if(host?.isConnected&&host.dataset.v==='fr')host.innerHTML=html()}
function wire(){
  if(wired)return;wired=true;
  host.addEventListener('click',ev=>{const b=ev.target.closest('[data-ac]');if(b&&host.dataset.v==='fr'&&acts[b.dataset.ac])acts[b.dataset.ac](b)});
  host.addEventListener('change',ev=>{const k=ev.target.dataset?.gr;if(k)setGrant(ev.target.dataset.c,k,ev.target.checked)});
  host.addEventListener('input',ev=>{const k=ev.target.dataset?.in;if(k)S[k]=ev.target.value});
  host.addEventListener('keydown',ev=>{const k=ev.target.dataset?.in;if(ev.key==='Enter'&&k)acts[k==='add'?'add':k==='nn'?'saveName':'go']()});
}
window.RepUpAccounts={show(el,lang){host=el;L=lang;wire();S.msg='';draw();start();if(S.user&&S.fr.length)grants().then(draw)}};
