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
eGen:['Щось пішло не так. Спробуйте ще раз.','Something went wrong. Try again.','Что-то пошло не так. Попробуйте ещё раз.']};
let L=0,host=null,F=null,started=false,wired=false;
const S={mode:'in',email:'',pass:'',name:'',nn:'',add:'',msg:'',user:null,me:null,fr:[],st:'init',ready:false,busy:false,rm:null};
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
  if(u){try{await profile(u);await friends()}catch(e){S.msg=t('eGen')}}
  S.ready=true;draw();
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
  sortFr();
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
    S.fr.push({code,...d});sortFr();S.add='';S.msg=t('added')}),
  rm:(b)=>{const c=b.dataset.c;
    if(S.rm!==c){S.rm=c;draw();setTimeout(()=>{if(S.rm===c){S.rm=null;draw()}},3000);return}
    S.rm=null;run(async()=>{await F.Fs.deleteDoc(F.Fs.doc(F.db,'users',S.user.uid,'friends',c));S.fr=S.fr.filter(f=>f.code!==c)})}
};
const inp=(k,label,type,ac)=>'<label>'+label+'<input data-in="'+k+'" type="'+type+'" autocomplete="'+ac+'"'+(k==='email'?' inputmode="email" autocapitalize="off"':'')+' value="'+esc(S[k])+'"></label>';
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
    '<button data-ac="copy">'+t('copy')+'</button>'+inp('nn',t('name'),'text','nickname')+'<button data-ac="saveName"'+d+'>'+t('saveName')+'</button></section>'+
    '<section class="card stack"><h2>'+t('friends')+'</h2><div class="row"><input data-in="add" aria-label="'+t('addPh')+'" placeholder="'+t('addPh')+'" autocapitalize="characters" autocomplete="off" value="'+esc(S.add)+'"><button class="primary" data-ac="add"'+d+'>'+t('addBtn')+'</button></div>'+m+
    (S.fr.length?S.fr.map(f=>'<div class="row between"><div><b>'+esc(f.name)+'</b><br><small>'+fmt(f.code)+'</small></div><button data-ac="rm" data-c="'+f.code+'"'+(S.rm===f.code?' class="fail"':'')+'>'+t(S.rm===f.code?'sure':'rm')+'</button></div>').join(''):'<small>'+t('noFr')+'</small>')+'</section>'+
    '<button data-ac="out">'+t('out')+'</button>';
}
function draw(){if(host?.isConnected&&host.dataset.v==='fr')host.innerHTML=html()}
function wire(){
  if(wired)return;wired=true;
  host.addEventListener('click',ev=>{const b=ev.target.closest('[data-ac]');if(b&&host.dataset.v==='fr'&&acts[b.dataset.ac])acts[b.dataset.ac](b)});
  host.addEventListener('input',ev=>{const k=ev.target.dataset?.in;if(k)S[k]=ev.target.value});
  host.addEventListener('keydown',ev=>{const k=ev.target.dataset?.in;if(ev.key==='Enter'&&k)acts[k==='add'?'add':k==='nn'?'saveName':'go']()});
}
window.RepUpAccounts={show(el,lang){host=el;L=lang;wire();S.msg='';draw();start()}};
