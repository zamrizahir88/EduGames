// Awan: log masuk Google dan simpan kemajuan. Kunci di bawah memang umum; data dijaga oleh firestore.rules
const FB={apiKey:'AIzaSyCA5Vz9UgTC6fJ5OyfNPjEtJ6fU0G9KCKw',authDomain:'edugames-5bd8f.firebaseapp.com',projectId:'edugames-5bd8f',messagingSenderId:'471962649923',appId:'1:471962649923:web:0528ab05ff4b8caf221bf6'};
// gabung dua rekod tanpa hilang apa-apa: ambil yang terbaik dari kedua-dua belah
function gabung(a,b){const L={};
 for(const k of new Set([...Object.keys(a.L||{}),...Object.keys(b.L||{})])){const x=a.L?.[k]||{},y=b.L?.[k]||{},u=f=>[...new Set([...(x[f]||[]),...(y[f]||[])])];L[k]={s:u('s').sort(),got:u('got'),st:Math.max(x.st||0,y.st||0),done:!!(x.done||y.done)}}
 return{n:a.n,c:a.c,p:Math.max(a.p||0,b.p||0),L}}
const Awan=(()=>{
 const V='https://www.gstatic.com/firebasejs/12.16.0/firebase-',web=/^https?:$/.test(location.protocol);
 const get=n=>import(V+n+'.js');
 let X,F,auth,store,loading,timer,run=null,again=false,henti=false;
 const A={web,user:null,fresh:false,ready:false,state:'',onchange(){},mine:()=>A.user&&db.players.find(p=>p.uid===A.user.uid)};
 const set=s=>{A.state=s;A.onchange()};
 A.load=()=>loading??=(async()=>{const[a,x,f]=await Promise.all([get('app'),get('auth'),get('firestore-lite')]);X=x;F=f;const app=a.initializeApp(FB);auth=x.getAuth(app);auth.languageCode='ms';store=f.getFirestore(app);await auth.authStateReady();A.user=auth.currentUser;A.ready=true;await settle();x.onAuthStateChanged(auth,u=>{if(!u&&A.user){A.user=null;A.fresh=false;set('luar')}});A.onchange()})().catch(e=>{loading=null;A.ready=false;throw e});
 const ref=()=>F.doc(store,'players',A.user.uid,'games',GAME.id);
 const google=()=>{const g=new X.GoogleAuthProvider();g.setCustomParameters({prompt:'select_account'});return g};
 // buang salinan pemain dari peranti ini
 A.buang=p=>{const cur=db.players[db.cur];db.players=db.players.filter(x=>x!==p);db.cur=db.players.indexOf(cur);if(me===p)me=null;tulis()};
 // selepas log masuk: jumpa rekod lama di awan, atau tandakan sebagai akaun baru
 async function settle(){A.fresh=false;if(!A.user)return;if(!A.mine()){const s=await F.getDoc(ref());if(s.exists()){const d=s.data();db.players.push({...gabung(d,d),uid:A.user.uid,ada:true});tulis()}else{A.fresh=true;return}}await A.sync()}
 A.login=async()=>{const r=await X.signInWithPopup(auth,google());A.user=r.user;await settle();A.onchange();return A.mine()};
 async function push(){const p=A.mine();if(!p)return false;set('simpan');
  try{let m;await F.runTransaction(store,async t=>{const s=await t.get(ref());if(!s.exists()&&p.ada)throw{code:'dipadam'};m=gabung(p,s.exists()?s.data():{});t.set(ref(),{...m,t:F.serverTimestamp()})});
   const z=gabung(p,m);p.p=z.p;p.L=z.L;p.ada=true;tulis();if(p===me&&shown!==me.p&&!$('#hud').hidden)countUp();set('ok');return true}
  catch(e){
   // rekod dah dipadam di peranti lain: jangan hidupkan semula
   if(e.code==='dipadam'){A.buang(p);await X.signOut(auth).catch(()=>{});A.user=null;A.fresh=false;set('');if(view!=='depan')location.hash='masuk';return true}
   console.warn('Awan:',e.code||e.message);set('gagal');clearTimeout(timer);timer=setTimeout(A.sync,30000);return false}}
 A.sync=async()=>{if(!A.user||!A.ready||henti)return false;clearTimeout(timer);timer=0;if(run){again=true;return run}
  run=(async()=>{let ok;do{again=false;ok=await push()}while(again&&ok);return ok})();try{return await run}finally{run=null}};
 A.later=()=>{if(me?.uid&&A.user?.uid===me.uid){if(A.state!=='simpan')set('tunggu');clearTimeout(timer);timer=setTimeout(A.sync,4000)}};
 // keluar hanya selepas semua disimpan, dan padam salinan dari peranti ini
 A.logout=async()=>{const p=A.mine();if(p&&!await A.sync())return false;await X.signOut(auth);if(p)A.buang(p);A.user=null;A.fresh=false;set('');return true};
 // padam semua rekod EduGames dan log masuk. Google minta sahkan semula kalau dah lama log masuk
 A.hapus=async()=>{const u=auth.currentUser,p=A.mine();if(Date.now()-Date.parse(u.metadata.lastSignInTime)>240000)await X.reauthenticateWithPopup(u,google());
  henti=true;clearTimeout(timer);timer=0;again=false;
  try{if(run)await run;const s=await F.getDocs(F.collection(store,'players',u.uid,'games'));for(const d of s.docs)await F.deleteDoc(d.ref);await X.deleteUser(u);if(p)A.buang(p);A.user=null;A.fresh=false;set('')}finally{henti=false}};
 addEventListener('online',()=>me?.uid&&(A.ready?A.sync():A.load().catch(()=>{})));
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer)A.sync()});
 return A})();
