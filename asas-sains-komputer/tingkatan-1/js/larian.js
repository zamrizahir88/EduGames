// Larian Kelip: enjin permainan lari dan lompat. Setiap level ditulis dalam fail sendiri (contoh larian-2.1.2.js)
const LARIAN={};
const Larian=(()=>{
const T=48,GH=528,STEP=1/120,LARI=275,LOMPAT=780,GRAV=1900,LAYANG=105;
const rasa=(s,w,h)=>{const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent(s.replace('<svg',`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"`));return i};
const FONT='Grandstander,"Comic Sans MS",sans-serif';
let S=null,LV=null,ID='',mod='mati',raf=0,akhir=0,sisa=0,cv,g,W=0,H=0,sk=1,VW=0,VH=0,IMG=null,ro=null;
const key={l:0,r:0,j:0};

/* bunyi kesan */
function bunyi(a,b,d,ty='square',v=.05){if(!db.sound)return;try{ac??=new AudioContext();const o=ac.createOscillator(),n=ac.createGain(),t=ac.currentTime;o.type=ty;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);n.gain.setValueAtTime(v,t);n.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(n).connect(ac.destination);o.start(t);o.stop(t+d+.02)}catch{}}

/* ---------- bina dunia ---------- */
function bina(){
 S={t:0,sol:[],syil:[],musuh:[],kump:[],papan:[],cek:[],hati:[],hias:[],zarah:[],jaring:[],pegas:[],kipas:[],percik:[],bhg:[],nyawa:3,cahaya:0,jum:0,salah:0,cip:false,litX:0,masa:0,cam:0,goyang:0,raja:null,kini:null,siap:false,
  p:{x:0,y:0,w:28,h:60,vx:0,vy:0,on:null,muka:1,coy:0,buf:0,kebal:0,sakit:0,pose:'',layang:false,safe:0}};
 const A={T,acak:mix,
  tanah(a,b,y=9){S.sol.push({t:'tanah',x:a*T,y:y*T,w:(b-a)*T,h:GH-y*T+400})},
  cip(a,b,y){S.sol.push({t:'cip',x:a*T,y:y*T,w:(b-a)*T,h:(9-y)*T})},
  para(a,y,w,o={}){const s={t:'para',satu:true,x:a*T,y:y*T,w:w*T,h:16,...o};if(o.ke)Object.assign(s,{x0:a*T,y0:y*T,x1:o.ke[0]*T,y1:o.ke[1]*T});S.sol.push(s);return s},
  cahaya(...xy){for(const[x,y]of xy)S.syil.push({x:x*T,y:y*T})},baris(x,y,n,d=1){for(let i=0;i<n;i++)S.syil.push({x:(x+i*d)*T,y:y*T})},
  lengkung(x,y,n,d=.9,k=1.2){for(let i=0;i<n;i++){const u=i/(n-1)*2-1;S.syil.push({x:(x+i*d)*T,y:(y-k*(1-u*u))*T})}},
  pepijat(x,a,b,o={}){S.musuh.push({x:x*T,y:9*T-30,w:40,h:30,vx:-52,a:a*T,b:b*T,...o})},
  terbang(x,y,a,b){S.musuh.push({x:x*T,y:y*T,y0:y*T,w:40,h:30,vx:-62,a:a*T,b:b*T,fly:true})},
  papan(x,y,...t){S.papan.push({x:x*T,y:y*T,t})},cek(x){S.cek.push({x:x*T,on:false})},hati(x,y){S.hati.push({x:x*T,y:y*T})},hias(j,x,o={}){S.hias.push({j,x:x*T,...o})},
  // kumpulan lampu: nilai, kedudukan [x,y], dan pagar yang dibuka
  lampu(o){const k={jenis:'angka',salah:0,siap:false,pus:0,...o,a:o.dari*T,b:o.hingga*T};k.lampu=o.di.map(([x,y],i)=>{const l={t:'lampu',x:x*T,y:y*T,w:60,h:50,v:o.nilai?.[i]??0,on:false,k,i,hit:0};S.sol.push(l);return l});if(o.pagar!==undefined){k.pg={t:'pagar',x:o.pagar*T,y:-3000,w:o.akhir?96:44,h:3000+9*T,k,buka:0,akhir:o.akhir};S.sol.push(k.pg)}S.kump.push(k);return k},
  // baca lampu: pijak nombor yang betul
  baca(o){const k={jenis:'baca',salah:0,siap:false,...o,a:o.dari*T,b:o.hingga*T};k.nom=o.pilih.map((n,i)=>{const s={t:'nombor',satu:true,x:o.di[i][0]*T,y:o.di[i][1]*T,w:(o.w||2)*T,h:20,n,k,runtuh:0,hilang:0};S.sol.push(s);return s});k.pg={t:'pagar',x:o.pagar*T,y:-3000,w:44,h:3000+9*T,k,buka:0,pasif:true};S.sol.push(k.pg);S.kump.push(k);return k},
  jaring(a,b){S.jaring.push({x:a*T,w:(b-a)*T,y:10.1*T,tek:0})},
  pegas(x){S.pegas.push({x:x*T,tek:0})},kipas(a,b){S.kipas.push({x:a*T,w:(b-a)*T})},percik(x,fasa=0){S.percik.push({x:x*T,fasa})},
  bhg(j,a,b,o){S.bhg.push({j,a,b,...o})},belt(a,b,v){S.sol.push({t:'belt',x:a*T,y:9*T,w:(b-a)*T,h:46,belt:v})},
  // titi digit: muncul bila soalan pagar dah betul
  titi(a,w,n,k){for(let i=0;i<n;i++)S.sol.push({t:'titi',satu:true,x:(a+i*w)*T,y:9*T,w:w*T,h:18,k,i,hilang:1})},
  // kumpulan soalan umum: pola, pusing, urut, lajur, kutip
  kump(o){const k={salah:0,siap:false,...o,a:o.dari*T,b:o.hingga*T};k.lampu=(o.jenis==='kutip'?[]:o.di).map(([x,y],i)=>{const l={t:'lampu',x:x*T,y:y*T,w:o.w||60,h:50,v:0,on:false,k,i,hit:0,n:0};S.sol.push(l);return l});
   k.auto=['urut','lajur','kutip'].includes(o.jenis);k.pg={t:'pagar',x:o.pagar*T,y:-3000,w:o.akhir?96:44,h:3000+9*T,k,buka:0,akhir:o.akhir,pasif:k.auto};S.sol.push(k.pg);k.pusingan=o.soalan.slice(1);k.jum=o.soalan.length;k.ke=1;muat(k,o.soalan[0]);S.kump.push(k);return k},
  raja(x,y){S.raja={x:x*T,y:y*T,lari:0,marah:0}},mula(x){S.p.x=x*T;S.p.y=9*T-60;S.p.safe=S.p.x;S.cekX=S.p.x},hujung(x){S.end=x*T},
  // lawan bos: lihat larian-bos.js
  bos(o){const dinding={t:'dinding',x:o.a*T-22,y:-3000,w:24,h:3000+9*T,hilang:1};S.sol.push(dinding);S.bos=Bos.baru({...o,dinding,kiri:(o.a+o.zon[0])*T,kanan:(o.a+o.zon[1])*T});S.raja={x:0,y:0,lari:0,marah:0,bos:true}}};
 LV.bina(A);S.jum=S.syil.length;S.kini=null;S.cam=0}

/* ---------- fizik ---------- */
const tindih=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
const padat=s=>!(s.hilang>0)&&!s.k?.tidur&&!(s.t==='pagar'&&s.k.siap&&s.k.bos===undefined);
function langkah(d){
 if(mod!=='main'&&mod!=='menang')return;
 const p=S.p;S.t+=d;S.goyang=Math.max(0,S.goyang-d*2.4);
 for(const s of S.sol){
  if(s.ke){const u=(1-Math.cos((S.t*(s.laju||.9)+(s.fasa||0))))/2,nx=s.x0+(s.x1-s.x0)*u,ny=s.y0+(s.y1-s.y0)*u;s.dx=nx-s.x;s.dy=ny-s.y;s.x=nx;s.y=ny}
  if(s.hit>0)s.hit-=d;
  if(s.t==='titi')s.hilang=s.k.siap?0:1;
  if(s.kelip!==undefined){const u=(S.t+s.kelip)%4;s.hilang=u>2.7?.1:0;s.nazak=u>2.1&&u<=2.7}
  if(s.t==='nombor'||s.reput){if(s.runtuh>0&&(s.runtuh-=d)<=0){s.hilang=1.8;s.runtuh=0;if(p.on===s)p.on=null;serpih(s.x+s.w/2,s.y,s.reput?'#e9b872':'#ff8fa8',12);bunyi(200,60,.3,'sawtooth')}else if(s.hilang>0)s.hilang-=d}
  if(s.t==='pagar'&&s.k.siap&&s.buka<1)s.buka=Math.min(1,s.buka+d*2.2)}
 for(const e of S.pegas)e.tek=Math.max(0,e.tek-d*3);
 for(const j of S.jaring)j.tek=Math.max(0,j.tek-d*3);
 zarah(d);
 if(S.raja){S.raja.marah=Math.max(0,S.raja.marah-d);if(S.raja.lari)S.raja.lari+=d}
 if(mod==='menang')return tamatAksi(d);
 S.masa+=d;musuh(d);if(S.bos){Bos.langkah(d);if(mod!=='main')return}
 // lampu dipadamkan sebelum pusingan seterusnya
 for(const k of S.kump){if(k.kunci>0&&(k.kunci-=d)<=0){if(k.nanti){k.ke++;muat(k,k.nanti);k.nanti=null}else k.lampu.forEach(l=>l.on=false);panel()}if(k.jenis==='lajur')for(const l of k.lampu)if(l.padam>0&&(l.padam-=d)<=0)l.on=false}
 // gerak kiri kanan
 const arah=p.sakit>.25?0:key.r-key.l,a=p.on?2600:1750;
 if(arah){p.vx+=Math.sign(arah*LARI-p.vx)*Math.min(Math.abs(arah*LARI-p.vx),a*(p.vx*arah<0?1.6:1)*d);p.muka=arah}
 else if(p.sakit<=.25)p.vx-=Math.sign(p.vx)*Math.min(Math.abs(p.vx),(p.on?2400:900)*d);
 p.kebal=Math.max(0,p.kebal-d);p.sakit=Math.max(0,p.sakit-d);p.buf-=d;p.coy=p.on?.1:p.coy-d;
 if(p.on?.belt)p.x+=p.on.belt*d;
 if(p.on?.ke){p.x+=p.on.dx||0;p.y=p.on.y-p.h}
 // lompat: ada masa ihsan di tepi (coyote) dan butang yang ditekan awal tetap dikira
 if(p.buf>0&&p.coy>0){p.vy=-LOMPAT;p.on=null;p.coy=p.buf=0;p.naik=true;bunyi(330,720,.13);debu(p.x+p.w/2,p.y+p.h,5)}
 p.layang=!p.on&&key.j&&p.vy>0&&p.sakit<=0;
 p.vy+=GRAV*(p.naik&&p.vy<0&&!key.j?2.3:1)*d;p.vy=Math.min(p.vy,p.layang?LAYANG:820);
 if(key.j&&!p.on&&p.sakit<=0&&S.kipas.some(e=>p.x+p.w>e.x&&p.x<e.x+e.w)){p.vy+=((p.y>3.4*T?-230:30)-p.vy)*Math.min(1,7*d);p.layang=true;p.naik=false}
 const kaki=p.y+p.h;
 p.x+=p.vx*d;
 for(const s of S.sol)if(!s.satu&&padat(s)&&tindih(p,s)){if(p.vx>0||(!p.vx&&p.x<s.x)){p.x=s.x-p.w;if(s.t==='pagar')semak(s)}else p.x=s.x+s.w;p.vx=0}
 p.x=Math.max(0,Math.min(p.x,S.end));
 const dulu=p.on;p.on=null;p.y+=p.vy*d;let kena=null,luas=0;
 for(const s of S.sol){if(!padat(s)||!tindih(p,s))continue;
  if(s.satu){if(p.vy>=0&&kaki<=s.y+(s.ke?8:3))mendarat(s,dulu);continue}
  if(p.vy>=0&&kaki<=s.y+8)mendarat(s,dulu);
  else if(p.vy<0){const o=Math.min(p.x+p.w,s.x+s.w)-Math.max(p.x,s.x);if(o>luas){luas=o;kena=s}}}
 if(kena){p.y=kena.y+kena.h;p.vy=60;if(kena.t==='lampu')pukul(kena);else bunyi(140,90,.08)}
 for(const j of S.jaring)if(p.vy>0&&p.x+p.w>j.x&&p.x<j.x+j.w&&p.y+p.h>j.y&&p.y+p.h<j.y+60){p.vy=-1080;p.naik=false;j.tek=1;j.px=p.x+p.w/2;bunyi(180,620,.25,'sine',.12)}
 for(const e of S.pegas)if(p.vy>=0&&Math.abs(p.x+p.w/2-e.x)<24&&p.y+p.h>9*T-22&&p.y+p.h<=9*T+6){p.vy=-1080;p.on=null;p.naik=false;e.tek=1;bunyi(200,760,.25,'sine',.12)}
 for(const e of S.percik)if(p.kebal<=0&&nyala(e)===2&&Math.abs(p.x+p.w/2-e.x)<30&&p.y+p.h>9*T-50)luka(Math.sign(p.x+p.w/2-e.x)||-1);
 if(p.on?.t==='tanah'){const s=p.on;if(p.x>s.x+10&&p.x+p.w<s.x+s.w-10)p.safe=Math.max(s.x+14,Math.min(p.x,s.x+s.w-p.w-14))}
 if(p.y>GH+120)jatuh();
 kutip();
 // kumpulan soalan yang sedang dekat
 const c=p.x+p.w/2,k=S.kump.find(k=>k.jenis!=='corak'&&!k.siap&&!k.tidur&&c>k.a&&c<k.b)||null;if(k!==S.kini){S.kini=k;panel()}
 const pose=p.sakit>0?'hurt':!p.on?(p.layang?'glide':'jump'):Math.abs(p.vx)>25?'run':'idle';if(pose!==p.pose){p.pose=pose;$('#lr-kelip .robo').dataset.pose=pose}
}
function mendarat(s,dulu){const p=S.p;if(p.vy>420&&!dulu)debu(p.x+p.w/2,s.y,6);p.y=s.y-p.h;p.vy=0;p.on=s;p.naik=false;if(s.t==='nombor'&&!s.k.siap&&!s.runtuh)pijak(s);if(s.reput&&!s.runtuh)s.runtuh=.8}
const nyala=e=>{const u=(S.t+e.fasa)%3;return u<1?2:u>2.4?1:0};
function musuh(d){const p=S.p;
 for(const e of S.musuh){if(e.mati){e.mati+=d;continue}
  if(e.jatuh){e.vy=(e.vy||0)+900*d;e.y+=e.vy*d;if(e.y>=9*T-e.h){e.y=9*T-e.h;e.jatuh=false;S.goyang=.5;debu(e.x+20,e.y+30,8)}}
  else{e.x+=e.vx*d;if(e.x<e.a){e.x=e.a;e.vx=Math.abs(e.vx)}if(e.x+e.w>e.b){e.x=e.b-e.w;e.vx=-Math.abs(e.vx)}if(e.fly)e.y=e.y0+Math.sin(S.t*2.2+e.a)*26}
  if(!tindih(p,{x:e.x+5,y:e.y+4,w:e.w-10,h:e.h-4}))continue;
  if(p.vy>40&&p.y+p.h<e.y+20){e.mati=.01;p.vy=key.j?-720:-460;p.naik=false;serpih(e.x+20,e.y+15,'#ff5c8a',14);bunyi(520,140,.16);S.goyang=Math.max(S.goyang,.25)}
  else if(p.kebal<=0)luka(Math.sign(p.x-e.x)||-1)}
 S.musuh=S.musuh.filter(e=>!(e.mati>.35))}
function tolakNyawa(){if(!db.santai)S.nyawa--;hudKemas();S.goyang=1;bunyi(300,80,.35,'sawtooth',.07);if(S.nyawa<=0){mod='kalah';setTimeout(()=>S&&mod==='kalah'&&kadKalah(),650);$('#lr-kelip .robo').dataset.pose='hurt';S.p.pose='hurt';return true}}
function luka(a){const p=S.p;p.kebal=1.6;p.sakit=.45;p.vx=a*240;p.vy=-330;p.on=null;tolakNyawa()}
// jatuh sebab baru kena langgar tidak tolak nyawa dua kali
function jatuh(){const p=S.p;if(p.kebal<=0&&tolakNyawa())return;p.x=p.safe;p.y=9*T-p.h-40;p.vx=p.vy=0;p.kebal=1.6;p.sakit=0;p.on=null}
function kutip(){const p=S.p,cx=p.x+p.w/2,cy=p.y+p.h/2;
 S.syil=S.syil.filter(s=>{if(Math.abs(s.x-cx)>30||Math.abs(s.y-cy)>46)return true;S.cahaya++;serpih(s.x,s.y,'#ffe27a',5);bunyi(880+S.cahaya%8*60,1320+S.cahaya%8*60,.09,'triangle',.09);$('#lr-ch').textContent=S.cahaya;return false});
 for(const k of S.kump)if(k.jenis==='kutip'&&!k.siap&&!k.tidur&&!k.sedia&&!(k.kunci>0))for(const e of k.item)if(!e.on&&S.t>(e.rehat||0)&&Math.abs(e.x-cx)<(k.q.ambil?50:38)&&Math.abs(e.y-cy)<52){const Q=k.q,U=Q.kata||Q.siri||Q.ambil;if(Q.ambil?Q.ambil.includes(e.c):e.c===U[k.dapat]){e.on=true;k.dapat++;(k.ada??=[])[k.dapat-1]=e.c;serpih(e.x,e.y,'#7df0ff',14);beep(500+k.dapat*120);if(k.dapat===U.length){betul(k,Q.kenapa);break}else panel()}else{e.rehat=S.t+1.8;silap(k,!Q.kata?[Q.ambil?`${rata(e.c)}? ${Q.petua}`:Q.petua,Q.petua2||Q.petua]:[`Itu ${e.c}. Cari huruf yang kodnya ${asc(k.q.kata[k.dapat])}.`,`Banding digit hujung kod dalam carta. Cari ${asc(k.q.kata[k.dapat])}.`,`Cari huruf ${k.q.kata[k.dapat]}.`])}}
 S.hati=S.hati.filter(s=>{if(S.nyawa>=3||Math.abs(s.x-cx)>32||Math.abs(s.y-cy)>46)return true;S.nyawa++;hudKemas();serpih(s.x,s.y,'#ff6272',12);yay();return false});
 for(const c of S.cek)if(!c.on&&cx>c.x&&cx<c.x+T*3){c.on=true;S.cekX=c.x;serpih(c.x,7*T,'#ffc928',16);beep(523,784);if(!S.kini)kata('Pos selamat dah menyala.','baik',1300)}
 if(S.hadiah&&!S.cip&&Math.abs(S.hadiah.x-cx)<38&&Math.abs(S.hadiah.y-cy)<52){S.cip=true;serpih(S.hadiah.x,S.hadiah.y,'#7df0ff',26);beep(659,880,1175,1568);kata('Cip Rahsia jumpa! Mata tajam betul.','baik')}}

/* ---------- soalan ---------- */
const rata=t=>t.replace('-\n','').replace('\n',' ');
const jumlah=k=>k.lampu.reduce((s,l)=>s+(l.on?l.v:0),0);
const jalan=k=>k.lampu.filter(l=>l.on).map(l=>l.v).join(' + ');
const kod=(n,b)=>n.toString(2).padStart(b,'0');
// sediakan satu soalan untuk satu kumpulan
function muat(k,q){k.q=q;k.akhirSalah=null;k.cuba=0;k.tanda=q.tanda??'?';k.lampu.forEach((l,i)=>{l.on=l.siap=l.tuju=false;l.n=q.mula?.[i]??0;l.set=q.set?.[i]});
 if(k.jenis==='urut'){k.kira=0;let s;do s=mix(q.urut);while(s.join()===q.urut.join());k.lampu.forEach((l,i)=>l.txt=s[i])}
 if(k.jenis==='lajur'){const h=q.op==='+'?q.a+q.b:q.a-q.b,n=Math.max(bin(h).length,bin(q.a).length);Object.assign(k,{n,h:bin(h,n),A:bin(q.a).padStart(n,' '),B:bin(q.b).padStart(n,' '),c:0,simpan:0,pinjam:false,tulis:''});k.lampu.forEach((l,i)=>l.txt=['0','1','Pinjam'][i])}
 if(k.jenis==='kutip'){k.dapat=0;let s;do s=mix(q.huruf);while(q.siri&&s[0]===q.siri[0]&&s[1]===q.siri[1]);k.item=k.di.map(([x,y],i)=>({c:s[i],x:x*T,y:y*T,y0:y*T}))}}
function silap(k,p){k.salah++;S.salah++;k.cuba=(k.cuba||0)+1;oops();S.goyang=.4;kata(p[Math.min(k.cuba,p.length)-1],'salah',5200);panel()}
const lajurKini=k=>{const i=k.n-1-k.c,a=+k.A[i]||0,b=+k.B[i]||0;return{i,a,b}};
function pukulLajur(k,l){const{a,b}=lajurKini(k),pj=l.i===2;l.on=true;l.padam=.25;
 if(k.q.op==='+'){const j=a+b+k.simpan,u=[a,b,...(k.simpan?[1]:[])].join(' + ');if(l.i!==j%2)return silap(k,[`Kira lajur yang menyala: ${u}.`,`${u} = ${bin(j)}. ${j>1?`Tulis ${j%2}, bawa 1.`:`Tulis ${j}.`}`]);k.simpan=j>1?1:0;k.nota=k.simpan?`${u} = ${bin(j)}. Tulis ${j%2}, bawa 1.`:`${u} = ${j}.`}
 else{const x=a-k.simpan+(k.pinjam?2:0);if(pj){if(x>=b||k.pinjam)return silap(k,[`Tak perlu pinjam. ${x>1?10:x} cukup untuk ditolak ${b}.`]);k.pinjam=true;yay();kata(`Dah pinjam 1 dari kiri. Sekarang 10 − ${b}.`,'baik');return panel()}
  if(x<b)return silap(k,[`${x} − ${b} tak cukup. Pinjam dulu dari kiri.`,'Pukul blok Pinjam, baru tulis jawapan.']);const j=x-b;if(l.i!==j)return silap(k,[`Kira lajur yang menyala: ${x>1?10:x} − ${b}.`,`${x>1?'10 − 1 = 1, sebab 10 tu maksudnya dua':`${x} − ${b} = ${j}`}. Tulis ${j}.`]);k.simpan=k.pinjam?1:0;k.pinjam=false;k.nota=`${x>1?10:x} − ${b} = ${j}.`}
 k.tulis=l.i+k.tulis;k.c++;k.cuba=0;serpih(l.x+30,l.y,'#ffe27a',10);if(k.c===k.n)return betul(k,k.q.kenapa);beep(500,700);kata(k.nota,'baik',2600);panel()}
function pukulUmum(k,l){if(k.sedia)return;
 if(k.jenis==='pola'){l.on=!l.on;tick(l.on)}
 else if(k.jenis==='pusing'){l.n=(l.n+1)%l.set.length;tick(1)}
 else if(k.jenis==='lajur')return pukulLajur(k,l);
 else{if(l.siap)return;const mau=k.q.urut[k.kira];if(l.txt!==mau)return silap(k,[k.q.petua,`Seterusnya ${mau}.`]);l.siap=l.on=true;k.kira++;k.cuba=0;beep(400+k.kira*110);serpih(l.x+30,l.y,'#ffe27a',12);if(k.kira===k.q.urut.length)return betul(k,k.q.kenapa)}
 l.tuju=false;panel()}
function semakUmum(k){const q=k.q;if(k.auto)return k.sedia?mulaMenang(k.q.kenapa):void 0;
 if(k.jenis==='pola'){const b=k.lampu.map(l=>+l.on).join('');if(k.akhirSalah===b)return;k.akhirSalah=b;if(!+b&&+q.sasar){kata('Pukul blok dari bawah dulu, lepas tu datang ke sini.','');return}
  if(b===q.sasar)return betul(k,q.kenapa);const s=k.lampu.filter((l,i)=>l.on!==(q.sasar[i]==='1'));if(k.cuba>=2)s[0].tuju=true;return silap(k,[q.petua,q.petua2||`Ada ${s.length} blok yang belum kena. ${q.petua}`,'Pukul blok yang tengah berkelip.'])}
 const n=k.lampu.map(l=>l.n),b=n.join();if(k.akhirSalah===b)return;k.akhirSalah=b;const m=q.semak(n);if(!m)return betul(k,q.kenapa);silap(k,[m,m,q.petua3||m])}
function pukul(l){if(l.hit>0)return;l.hit=.22;const k=l.k;if(k.siap||k.kunci>0)return;k.akhirSalah=null;if(!k.q){tick(!l.on);if(!l.on)serpih(l.x+30,l.y+10,'#ffe27a',8)}
 if(k.q){}else l.on=!l.on;
 for(const e of S.musuh)if(!e.mati&&e.x+e.w>l.x&&e.x<l.x+l.w&&Math.abs(e.y+e.h-l.y)<8){e.mati=.01;serpih(e.x+20,e.y,'#ff5c8a',12)}
 if(k.q)return pukulUmum(k,l);
 if(k.jenis==='corak'){if(k.lampu.every((x,i)=>x.on===(k.corak[i]==='1'))){k.siap=true;S.hadiah={x:k.lampu[1].x+100,y:7.2*T};kata('Corak rahsia betul! Ambil cip tu.','baik');yay()}return}
 panel()}
function semak(s){const k=s.k,n=jumlahSelamat(k);if(k.bos!==undefined){if(k.sedia){Bos.tamat();return mulaMenang(LV.menang)}if(k.siap)return}if(k.sedia)return semakUmum(k);if(s.pasif){if(!s.kata||S.t-s.kata>4){s.kata=S.t;kata(k.jenis==='kutip'?k.q.kata?'Tangkap huruf ikut kod dulu.':k.q.siri?k.q.teks?'Tangkap semua output ikut turutan dulu.':'Tangkap bentuk ikut corak dulu.':'Tangkap semua yang betul dulu.':k.q?'Jawab soalan di atas dulu, baru terbuka.':'Pijak nombor yang sama dengan lampu, baru pagar ni terbuka.','')}return}
 if(k.kunci>0)return;if(k.q)return semakUmum(k);if(k.akhirSalah===n)return;k.akhirSalah=n;
 if(!n){kata('Belum ada lampu menyala. Lompat dan pukul lampu dari bawah.','');return}
 if(n===k.sasar)return betul(k);
 k.salah++;S.salah++;oops();S.goyang=.4;k.pus=0;const beza=k.sasar-n,besar=[...k.lampu].sort((a,b)=>b.v-a.v),R=[];let r=k.sasar;for(const l of besar)if(l.v<=r){R.push(l);r-=l.v}
 const ubah=k.lampu.find(l=>l.on!==R.includes(l));
 if(k.salah===1)kata(`${jalan(k)}${k.lampu.filter(l=>l.on).length>1?` = ${n}`:' sahaja'}. ${beza>0?`Kurang ${beza} lagi.`:`Terlebih ${-beza}.`}`,'salah');
 else if(k.salah===2)kata(`Mula dengan lampu paling besar yang muat dalam ${k.sasar}, iaitu ${R[0].v}. Lepas tu cari baki ${k.sasar-R[0].v}.`,'salah',5200);
 else{ubah.tuju=true;kata(`Cuba ${ubah.on?'padamkan':'nyalakan'} lampu ${ubah.v}. Dia tengah berkelip.`,'salah',5200)}}
const jumlahSelamat=k=>k.lampu?jumlah(k):0;
function betul(k,t){if(k.q)return betulUmum(k,t);yay();const n=k.sasar,b=k.lampu.length;serpih(k.pg.x,6*T,'#ffc928',26);k.lampu.forEach(l=>l.tuju=false);
 t=`${jalan(k)}${k.lampu.filter(l=>l.on).length>1?` = ${n}`:''}. Dalam perduaan, ${n} ialah ${kod(n,b)}.`;
 if(k.pusingan?.length){k.sasar=k.pusingan.shift();k.ke=(k.ke||1)+1;k.akhirSalah=0;k.kunci=1.1;S.raja.marah=1.2;S.goyang=.8;kata(t+' Raja Pepijat tukar nombor!','baik',3600);if(!S.musuh.some(e=>!e.mati&&e.x>k.medan*T-9))S.musuh.push({x:(k.medan+1)*T,y:60,w:40,h:30,vx:-60,a:(k.medan||0)*T||k.a+30,b:k.pg.x-10,jatuh:true});litKe(k.pg.x-300);return panel()}
 k.siap=true;if(k.pg.akhir)return mulaMenang(t);litKe(k.pg.x+T*2);kata(t,'baik',4200);panel()}
function betulUmum(k,t){yay();if(k.bos!==undefined){k.lampu.forEach(l=>l.tuju=false);return Bos.betul(k,t)}serpih(k.pg.x,6*T,'#ffc928',26);k.lampu.forEach(l=>l.tuju=false);const ak=k.pg.akhir;
 if(k.pusingan.length){k.nanti=k.pusingan.shift();k.kunci=1.4;kata(t+(ak?' Raja Pepijat tukar soalan!':''),'baik',4200);if(ak){S.raja.marah=1.2;S.goyang=.8;if(!S.musuh.some(e=>!e.mati&&e.x>k.medan*T-9))S.musuh.push({x:(k.medan+1)*T,y:60,w:40,h:30,vx:-60,a:k.medan*T,b:k.pg.x-10,jatuh:true});litKe(k.pg.x-300)}return panel()}
 if(ak&&k.auto){k.sedia=true;kata(t+' Sekarang lari ke suis utama!','baik',5000);return panel()}
 k.siap=true;if(ak)return mulaMenang(t);litKe(k.pg.x+T*2);kata(t,'baik',4600);panel()}
function pijak(s){const k=s.k;if(k.q&&s.n===k.betul){k.siap=true;s.ok=true;yay();serpih(s.x+T,s.y,'#38d39f',22);litKe(k.pg.x+T*2);kata(k.q.kenapa,'baik',4600);panel();return}
 if(k.q){s.runtuh=.45;return silap(k,[k.q.petua,k.q.petua2||k.q.petua])}
 if(s.n===k.betul){k.siap=true;s.ok=true;yay();serpih(s.x+T,s.y,'#38d39f',22);litKe(k.pg.x+T*2);kata(`Betul! ${kod(k.betul,4)} ialah ${vals(4).filter(v=>k.betul&v).join(' + ')} = ${k.betul}.`,'baik',4200);panel();return}
 s.runtuh=.45;k.salah++;S.salah++;oops();const a=vals(4).filter(v=>k.betul&v);
 kata(k.salah===1?'Bukan yang tu. Campurkan nilai lampu yang menyala sahaja.':`Lampu menyala: ${a.join(', ')}. Campurkan semua: ${a.join(' + ')} = ?`,'salah',4600)}
const litKe=x=>S.litX=Math.max(S.litX,x);

/* ---------- zarah ---------- */
function serpih(x,y,c,n){if(calm)n=Math.min(n,4);for(let i=0;i<n;i++){const a=Math.random()*6.283,v=60+Math.random()*220;S.zarah.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,h:.4+Math.random()*.4,m:.8,c,r:3+Math.random()*5,g:500})}}
function debu(x,y,n){for(let i=0;i<n;i++)S.zarah.push({x:x+(Math.random()-.5)*20,y:y-3,vx:(Math.random()-.5)*110,vy:-Math.random()*50,h:.3+Math.random()*.2,m:.5,c:'#cfc4ff',r:5,g:0,b:1})}
function zarah(d){for(const z of S.zarah){z.h-=d;z.x+=z.vx*d;z.y+=z.vy*d;z.vy+=z.g*d}S.zarah=S.zarah.filter(z=>z.h>0)}

/* ---------- lukis ---------- */
const kotak=(x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const teks=(t,x,y,s,c,al='center')=>{g.font=`900 ${s}px ${FONT}`;g.fillStyle=c;g.textAlign=al;g.textBaseline='middle';g.fillText(t,x,y+s*.08)};
let KOTA=null;
const TEMA={langit:['#130e38','#38246e','#a04a7c'],tanah:['#1c5a4c','#0c2e2a','#38a184','#123f36'],k0:['#211850','#281d5e','#1d1548'],k1:['#4a37a0','#5642b4','#43318f'],kaki:'#1a1246'};
function buatKota(){const M={...TEMA,...LV.tema};if(LV.hutan)return buatHutan(M);if(LV.dapur)return buatDapur(M);if(LV.studio)return buatStudio(M);const mk=on=>{const c=document.createElement('canvas'),k=Math.min(1.5,sk*Math.min(2,devicePixelRatio||1));c.width=1200*k;c.height=420*k;const q=c.getContext('2d');q.scale(k,k);let x=0,i=0;while(x<1190){const w=[84,120,96,140,104,76][i%6],h=[170,290,220,340,190,260,310][i%7],xx=Math.min(x,1200-w);q.fillStyle=(on?M.k1:M.k0)[i%3];q.beginPath();q.roundRect(xx,420-h,w-8,h+10,8);q.fill();for(let a=xx+12;a<xx+w-26;a+=22)for(let b=434-h;b<410;b+=28){const m=(a*7+b*13+i*5|0)%7;q.fillStyle=on?(m<2?'#5b48b8':m<5?'#ffd45e':'#8ff0ff'):(m===3?'#6b2347':'#17103d');q.fillRect(a,b,12,14)}x+=w+(i%3)*14;i++}return c};KOTA=[mk(0),mk(1)]}
// hutan pain di belakang; yang dah dibaiki ada lampu
function buatHutan(M){const mk=on=>{const c=document.createElement('canvas'),k=Math.min(1.5,sk*Math.min(2,devicePixelRatio||1));c.width=1200*k;c.height=420*k;const q=c.getContext('2d');q.scale(k,k);
 const pokok=(x,y,h,w)=>{q.fillStyle='#00000055';q.fillRect(x-7,y-20,14,30);q.fillStyle=(on?M.k1:M.k0)[(x/50|0)%3];for(let i=0;i<4;i++){const a=y-16-h*i*.21,b=w*(1-i*.2);q.beginPath();q.moveTo(x-b/2,a);q.quadraticCurveTo(x,a+9,x+b/2,a);q.lineTo(x,a-h*.4);q.fill()}
  if(on)for(let i=0;i<5;i++){const a=y-26-h*.17*i,b=(i%2?1:-1)*w*(.3-i*.05);q.fillStyle=i%2?'#ffd45e':'#fff3bd';q.globalAlpha=.28;q.beginPath();q.arc(x+b,a,10,0,7);q.fill();q.globalAlpha=1;q.beginPath();q.arc(x+b,a,4,0,7);q.fill()}};
 for(let i=0;i<13;i++){const x=i*92+30,h=[230,310,190,280,350,210,260][i%7],w=[130,150,120,140,160,126,136][i%7];for(const d of[-1200,0,1200])if(x+d>-100&&x+d<1300)pokok(x+d,424,h,w)}return c};KOTA=[mk(0),mk(1)]}
// dapur besar di belakang: rak, periuk dan ketuhar. Yang dah dibaiki ada api dan lampu
function buatDapur(M){const mk=on=>{const c=document.createElement('canvas'),k=Math.min(1.5,sk*Math.min(2,devicePixelRatio||1));c.width=1200*k;c.height=420*k;const q=c.getContext('2d');q.scale(k,k);const K=on?M.k1:M.k0,kt=(x,y,w,h,r,f)=>{q.fillStyle=f;q.beginPath();q.roundRect(x,y,w,h,r);q.fill()},ap='#ffc928',gl='#150807';
 for(let i=0;i<6;i++){const x=i*200,f=K[i%3];if(i%2){kt(x+6,150,188,280,[16,16,0,0],f);kt(x+60,-20,80,176,8,f);kt(x+28,190,144,110,14,gl);if(on){q.globalAlpha=.9;kt(x+36,198,128,94,10,'#ff8a2b');q.globalAlpha=1;for(let j=0;j<4;j++){q.fillStyle=j%2?ap:'#fff0b0';q.beginPath();q.moveTo(x+52+j*28,288);q.quadraticCurveTo(x+48+j*28,250,x+66+j*28,226);q.quadraticCurveTo(x+84+j*28,254,x+76+j*28,288);q.fill()}}for(let j=0;j<4;j++){q.fillStyle=on?ap:gl;q.beginPath();q.arc(x+44+j*37,170,8,0,7);q.fill()}}
  else{kt(x+4,300,192,130,[12,12,0,0],f);kt(x+16,326,78,90,6,on?M.k1[(i+1)%3]:gl);kt(x+106,326,78,90,6,on?M.k1[(i+1)%3]:gl);for(const y of[130,212]){kt(x+8,y+50,184,11,5,f);for(let j=0;j<4;j++){const w=[34,26,38,28][(j+i)%4],h=[34,44,28,38][(j+i+y)%4];kt(x+18+j*44,y+50-h,w,h,7,on?['#2ec4c6',ap,'#ff6272','#fff0cf'][(j+i+(y>150?1:0))%4]:f);kt(x+16+j*44,y+46-h,w+4,8,4,on?'#fff':gl)}}kt(x+54,264,76,38,[4,4,16,16],on?'#cfc8ee':gl);kt(x+44,264,96,8,4,on?'#fff':gl)}}return c};KOTA=[mk(0),mk(1)]}
// studio game di belakang: monitor kod, meja dan pelayan. Yang dah dibaiki, skrinnya hidup
function buatStudio(M){const mk=on=>{const c=document.createElement('canvas'),k=Math.min(1.5,sk*Math.min(2,devicePixelRatio||1));c.width=1200*k;c.height=420*k;const q=c.getContext('2d');q.scale(k,k);const K=on?M.k1:M.k0,gl='#070b22',W=['#ff6272','#ffc928','#38d39f','#5b8cff','#8ff0ff'],kt=(x,y,w,h,r,f)=>{q.fillStyle=f;q.beginPath();q.roundRect(x,y,w,h,r);q.fill()},kod=(x,y,n,w)=>{for(let j=0;j<n;j++){const d=[0,14,14,28,0,14][j%6];kt(x+d,y+j*17,w*[.7,.5,.62,.36,.55,.42][(j+x/7|0)%6],8,4,on?W[(j+x/11|0)%5]:'#1a2454')}};
 for(let i=0;i<6;i++){const x=i*200,f=K[i%3];if(i%3===0){kt(x+4,70,192,360,[14,14,0,0],f);for(let j=0;j<6;j++){kt(x+20,90+j*50,160,38,7,gl);for(let l=0;l<5;l++){q.fillStyle=on&&(l+j*2+i)%3?W[(l+j)%5]:'#1a2454';q.beginPath();q.arc(x+38+l*18,109+j*50,5,0,7);q.fill()}kt(x+132,103+j*50,36,12,4,on?'#8ff0ff55':'#1a2454')}}
  else if(i%3===1){kt(x+10,120,180,128,14,f);kt(x+22,132,156,104,8,gl);kod(x+34,144,5,120);kt(x+88,248,24,46,0,f);kt(x+58,288,84,12,6,f);kt(x-6,300,212,16,6,f);kt(x+14,316,16,110,0,f);kt(x+170,316,16,110,0,f);kt(x+44,318,112,62,[0,0,10,10],f);kt(x+88,340,24,8,4,on?'#ffc928':gl)}
  else{kt(x+14,40,172,150,14,f);kt(x+26,52,148,126,8,on?'#5cc8ff':gl);if(on){q.fillStyle='#38a184';q.beginPath();q.ellipse(x+70,178,62,38,0,Math.PI,0);q.fill();q.beginPath();q.ellipse(x+142,178,32,24,0,Math.PI,0);q.fill();kt(x+26,164,148,14,[0,0,8,8],'#7be06b');kt(x+58,134,28,30,9,'#17113b');kt(x+62,139,20,12,5,'#7dfbe6');for(let j=0;j<3;j++){q.fillStyle='#ffc928';q.beginPath();q.arc(x+108+j*20,112,7,0,7);q.fill()}}kt(x+24,230,152,200,[12,12,0,0],f);kt(x+38,248,124,70,8,gl);kod(x+48,258,3,96);kt(x+38,332,56,80,6,gl);kt(x+106,332,56,80,6,gl)}}return c};KOTA=[mk(0),mk(1)]}
function lampuGantung(cam,W=['#120605','#ffd873','#d9622a']){for(let i=0;i<9;i++){const x=((i*230-cam*.14)%2070+2070)%2070-90,h=[70,120,90][i%3];g.strokeStyle=W[0];g.lineWidth=4;g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke();g.globalAlpha=.13;g.fillStyle=W[1];g.beginPath();g.moveTo(x-22,h+16);g.lineTo(x+22,h+16);g.lineTo(x+110,h+250);g.lineTo(x-110,h+250);g.fill();g.globalAlpha=1;g.fillStyle=W[2];g.beginPath();g.arc(x,h+18,30,Math.PI,0);g.fill();g.fillStyle='#fff0b0';g.beginPath();g.ellipse(x,h+19,17,7,0,0,7);g.fill()}}
function lukis(){
 const M={...TEMA,...LV.tema},p=S.p,cam=S.cam,top=GH-VH,gx=calm?0:(Math.random()-.5)*S.goyang*7,gy=calm?0:(Math.random()-.5)*S.goyang*7;
 g.setTransform(sk,0,0,sk,0,0);
 const sky=g.createLinearGradient(0,0,0,VH);sky.addColorStop(0,M.langit[0]);sky.addColorStop(.55,M.langit[1]);sky.addColorStop(1,M.langit[2]);g.fillStyle=sky;g.fillRect(0,0,VW,VH);
 if(LV.dapur)lampuGantung(cam);else if(LV.studio)lampuGantung(cam,['#060a20','#9fd0ff','#5b8cff']);else{
 g.fillStyle='#fff';for(let i=0;i<46;i++){g.globalAlpha=.35+.4*Math.abs(Math.sin(i*7+(calm?0:S.t)*(.4+i%5*.15)));const x=((i*197.3-cam*.04)%(VW+20)+VW+20)%(VW+20);g.fillRect(x,(i*91.7)%(VH*.62),i%7?2:3,i%7?2:3)}g.globalAlpha=1;
 g.fillStyle='#fff0bd';g.beginPath();g.arc(VW*.8,Math.max(110,VH*.2),38,0,7);g.fill();g.fillStyle='#ecd693';for(const[a,b,r]of[[-12,-8,7],[14,12,9],[10,-16,5]]){g.beginPath();g.arc(VW*.8+a,Math.max(110,VH*.2)+b,r,0,7);g.fill()}}
 // bandar cip: bahagian yang dah dibaiki menyala
 const px=.32,off=cam*px,by=VH-(GH-9*T)-420+34,litS=(S.litX-cam)*1;for(let n=0;n<2;n++){g.save();if(n){g.beginPath();g.rect(-10,0,Math.max(0,litS+10),VH);g.clip()}for(let x=-(off%1200);x<VW;x+=1200)g.drawImage(KOTA[n],x,by,1200,420);g.restore()}
 g.fillStyle=M.kaki;g.fillRect(0,by+418,VW,VH);
 g.translate(-cam+gx,-top+gy);
 const lihat=(x,w=0)=>x+w>cam-80&&x<cam+VW+80;
 if(S.bos)Bos.belakang();
 for(const h of S.hias)if(lihat(h.x-110,340))hias(h);
 for(const j of S.jaring)jaring(j);
 for(const k of S.papan)if(lihat(k.x-180,360))papan(k);
 for(const c of S.cek)if(lihat(c.x))cek(c);
 for(const s of S.sol)if(!s.k?.tidur&&lihat(s.x,s.w))pepejal(s);
 for(const k of S.kump){if(k.papar&&lihat(k.a,k.b-k.a))paparan(k);if(k.item&&!k.siap&&!k.tidur&&!k.sedia&&lihat(k.a,k.b-k.a))k.item.forEach(huruf)}
 for(const e of S.pegas)if(lihat(e.x))pegas(e);
 for(const e of S.kipas)if(lihat(e.x,e.w))kipas(e);
 for(const e of S.percik)if(lihat(e.x))percik(e);
 for(const s of S.syil)if(lihat(s.x)){const y=s.y+(calm?0:Math.sin(S.t*3+s.x)*4);g.globalAlpha=.3;g.fillStyle='#ffc928';g.beginPath();g.arc(s.x,y,17,0,7);g.fill();g.globalAlpha=1;bintang(s.x,y,12,'#ffe27a')}
 for(const s of S.hati)if(lihat(s.x))hati(s.x,s.y+(calm?0:Math.sin(S.t*3)*4),15);
 if(S.hadiah&&!S.cip){const h=S.hadiah,y=h.y+(calm?0:Math.sin(S.t*3)*5);g.globalAlpha=.3;g.fillStyle='#7df0ff';g.beginPath();g.arc(h.x,y,34,0,7);g.fill();g.globalAlpha=1;g.fillStyle='#d8b04a';for(let i=-1;i<2;i++){g.fillRect(h.x-24,y+i*11-3,48,6);g.fillRect(h.x+i*11-3,y-24,6,48)}kotak(h.x-18,y-18,36,36,6,'#17506b');bintang(h.x,y,11,'#7df0ff')}
 for(const e of S.musuh)if(lihat(e.x))pepijat(e);
 if(S.bos)Bos.depan();
 if(S.raja&&(!S.raja.bos||S.raja.lari)&&lihat(S.raja.x-80,160)){const r=S.raja,L=r.lari,s=1+r.marah*.06*Math.sin(S.t*40);g.save();g.translate(r.x+L*L*240+(r.marah?Math.sin(S.t*60)*4:0),r.y-L*L*330);g.rotate(L*.7);g.scale(s,s);if(IMG.raja.complete)g.drawImage(IMG.raja,-75,-146,150,150);g.restore()}
 for(const z of S.zarah){g.globalAlpha=Math.min(1,z.h/z.m*1.6);g.fillStyle=z.c;if(z.b){g.beginPath();g.arc(z.x,z.y,z.r,0,7);g.fill()}else g.fillRect(z.x-z.r/2,z.y-z.r/2,z.r,z.r)}g.globalAlpha=1;
 if(S.kini?.lampu?.length&&!S.kini.siap&&!S.kini.salah&&!S.kini.lampu.some(l=>l.on)){const l=S.kini.lampu[0],m=l.x+l.w/2,y=l.y+l.h+22+(calm?0:Math.abs(Math.sin(S.t*4))*10);g.fillStyle='#fff';g.beginPath();g.moveTo(m,y-10);g.lineTo(m+12,y+6);g.lineTo(m-12,y+6);g.fill()}
 // Robo-Kelip ialah SVG di atas kanvas
 const z=W/VW,k=78*z,el=$('#lr-kelip');el.style.width=k+'px';el.style.transform=`translate(${(p.x+p.w/2-cam+gx)*z-k*.52}px,${(p.y+p.h-top+gy)*z-k*236/212*.957}px) scaleX(${p.muka})`;el.style.opacity=p.kebal>0&&mod==='main'&&Math.floor(S.t*14)%2?.35:1}
function bintang(x,y,r,c){g.fillStyle=c;g.beginPath();for(let i=0;i<8;i++){const q=i%2?r*.42:r,a=i*Math.PI/4;g.lineTo(x+Math.sin(a)*q,y-Math.cos(a)*q)}g.fill()}
function hati(x,y,r){g.fillStyle='#ff6272';g.beginPath();g.moveTo(x,y+r);g.bezierCurveTo(x-r*1.7,y-r*.2,x-r*.9,y-r*1.3,x,y-r*.4);g.bezierCurveTo(x+r*.9,y-r*1.3,x+r*1.7,y-r*.2,x,y+r);g.fill()}
function tmuat(t,x,y,s,c,w){t=String(t);if(t.includes('\n')){const B=t.split('\n'),z=Math.min(20,...B.map(b=>{g.font=`900 20px ${FONT}`;return 20*w/g.measureText(b).width}));B.forEach((b,i)=>teks(b,x,y+(i-(B.length-1)/2)*z,z,c));return}g.font=`900 ${s}px ${FONT}`;const m=g.measureText(t).width;teks(t,x,y,m>w?s*w/m:s,c)}
function pegas(e){const y=9*T,h=e.tek*16;g.strokeStyle='#cfc4ff';g.lineWidth=5;g.lineJoin='round';g.beginPath();for(let i=0;i<5;i++)g.lineTo(e.x+(i%2?14:-14),y-i*(4+h/4));g.stroke();kotak(e.x-25,y-26-h,50,11,5,'#ff8a2b')}
function kipas(e){g.save();g.beginPath();g.rect(e.x,GH-VH,e.w,9.8*T+VH);g.clip();g.strokeStyle='#bff4ff';g.lineCap='round';g.lineWidth=4;const n=Math.ceil(e.w/46);for(let i=0;i<n;i++){const u=((calm?0:S.t*.55)+i*.37)%1,y=10*T-u*7*T;g.globalAlpha=.42*Math.sin(u*3.14);g.beginPath();g.moveTo(e.x+20+i*46,y);g.quadraticCurveTo(e.x+30+i*46,y-22,e.x+20+i*46,y-46);g.stroke()}g.restore();g.globalAlpha=1;for(let x=e.x+40;x<e.x+e.w-20;x+=130){kotak(x-34,10.1*T,68,90,10,'#2a2066');g.fillStyle='#7df0ff';const w=Math.abs(Math.cos(calm?0:S.t*16+x))*28+4;g.beginPath();g.ellipse(x,10.1*T,w,6,0,0,7);g.fill()}}
function percik(e){const y=9*T,m=nyala(e);kotak(e.x-22,y-9,44,11,4,'#0d0929');g.fillStyle=m?'#ffc928':'#6c5fb0';g.beginPath();g.arc(e.x-12,y-9,5,0,7);g.arc(e.x+12,y-9,5,0,7);g.fill();if(m===2){g.strokeStyle='#fff6b0';g.lineWidth=4;g.lineJoin='round';for(let j=-1;j<2;j++){g.beginPath();for(let i=0;i<5;i++)g.lineTo(e.x+j*12+(i%2?9:-9)*Math.sin(S.t*30+i+j),y-9-i*11);g.stroke()}}else if(m){g.fillStyle='#fff6b0';g.fillRect(e.x-3+Math.sin(S.t*40)*8,y-22,5,8)}}
function huruf(e){if(e.on)return;const y=e.y0+(calm?0:Math.sin(S.t*2.2+e.x)*9),r=S.t<(e.rehat||0);e.y=e.y0;g.globalAlpha=r?.3:1;if(typeof e.c==='number'){kotak(e.x-28,y-25,56,56,16,'#0c0826');kotak(e.x-28,y-29,56,56,16,'#fff');bentuk(e.c,e.x,y-1,19);g.globalAlpha=1;return}if(e.c.length>1&&isNaN(e.c)){kotak(e.x-49,y-23,98,52,14,'#0c0826');kotak(e.x-49,y-27,98,52,14,'#ffe9a8');tmuat(e.c,e.x,y-1,24,'#2a1f55',88);g.globalAlpha=1;return}kotak(e.x-26,y-23,52,52,14,'#0c0826');kotak(e.x-26,y-27,52,52,14,'#7be0d0');tmuat(e.c,e.x,y,34,'#2a1f55',42);g.globalAlpha=1}
function bentuk(n,x,y,r){g.fillStyle=['#ff6272','#38b98f','#ffb700','#4a86e8'][n];g.beginPath();if(n===0)g.arc(x,y,r,0,7);if(n===1){g.moveTo(x,y-r);g.lineTo(x+r*1.05,y+r*.85);g.lineTo(x-r*1.05,y+r*.85)}if(n===2)for(let i=0;i<10;i++){const q=i%2?r*.48:r*1.15,a=i*Math.PI/5;g.lineTo(x+Math.sin(a)*q,y-Math.cos(a)*q)}if(n===3)g.roundRect(x-r*.9,y-r*.9,r*1.8,r*1.8,4);g.fill()}
function neon(h){g.font=`900 26px ${FONT}`;const w=g.measureText(h.t).width+44,y=3.6*T;g.strokeStyle='#0d0929';g.lineWidth=7;g.beginPath();g.moveTo(h.x-w/2+18,9*T);g.lineTo(h.x-w/2+18,y+20);g.moveTo(h.x+w/2-18,9*T);g.lineTo(h.x+w/2-18,y+20);g.stroke();kotak(h.x-w/2,y,w,54,14,'#17113b');g.strokeStyle=h.c;g.lineWidth=4;g.stroke();teks(h.t,h.x,y+28,26,h.c)}
function hias(h){const on=h.x<S.litX;if(h.j==='neon')return neon(h);
 if(h.j==='gerai'){const i=(LV.dapur?IMG.dapur:LV.studio?IMG.studio:LV.hutan?IMG.khemah:IMG.gerai)[h.c||0];g.globalAlpha=on?1:.55;if(i.complete)g.drawImage(i,h.x-100,9*T-178,200,178);g.globalAlpha=1}
 if(h.j==='tiang'){g.strokeStyle='#0d0929';g.lineWidth=5;g.beginPath();g.moveTo(h.x,9*T);g.lineTo(h.x,5.2*T);g.stroke();g.lineWidth=2.5;const w=h.w||240;g.beginPath();g.moveTo(h.x,5.3*T);g.quadraticCurveTo(h.x+w/2,6.8*T,h.x+w,5.3*T);g.stroke();for(let i=1;i<6;i++){const u=i/6,x=h.x+w*u,y=5.3*T+3*T*u*(1-u)+7;if(on){g.globalAlpha=.25;g.fillStyle='#ffc928';g.beginPath();g.arc(x,y,16,0,7);g.fill();g.globalAlpha=1}g.fillStyle=on?['#ffc928','#ff8fc0','#7be06b'][i%3]:'#4a3d7e';g.beginPath();g.arc(x,y,7,0,7);g.fill()}}
 if(h.j==='poster'){kotak(h.x-74,4.9*T,148,96,10,'#e9b872');teks('RAHSIA',h.x,4.9*T+22,18,'#5c3410');[...h.kod].forEach((c,i)=>{const x=h.x-48+i*32,y=4.9*T+62;if(c==='1'){g.globalAlpha=.5;g.fillStyle='#fff3bd';g.beginPath();g.arc(x,y,17,0,7);g.fill();g.globalAlpha=1}g.fillStyle=c==='1'?'#ffb700':'#5c3410';g.beginPath();g.arc(x,y,11,0,7);g.fill()});g.fillStyle='#8a5424';g.fillRect(h.x-4,4.9*T+96,8,9*T-4.9*T-96)}
 if(h.j==='menara'&&LV.dapur)return ketuhar(h.x,on);if(h.j==='menara'&&LV.studio)return skrinBesar(h.x,on);
 if(h.j==='menara'&&LV.hutan)return pondok(h.x,on);
 if(h.j==='menara'){kotak(h.x-90,h.y*T,180,9*T-h.y*T+10,12,on?'#5b45bd':'#2d2167');g.fillStyle=on?'#ffd45e':'#5d1f40';for(let a=0;a<6;a++)for(let b=0;b<5;b++)g.fillRect(h.x-70+a*25,h.y*T+24+b*32,14,16)}}
function skrinBesar(x,on){const y=9*T,X=x-124,Y=y-300;kotak(x-92,y-130,20,134,4,'#24346f');kotak(x+72,y-130,20,134,4,'#24346f');kotak(X-12,Y-12,272,184,16,'#5b8cff');kotak(X-4,Y-4,256,168,10,'#101a40');
 if(on){g.save();g.beginPath();g.roundRect(X,Y,248,160,8);g.clip();g.fillStyle='#5cc8ff';g.fillRect(X,Y,248,160);g.fillStyle='#38a184';g.beginPath();g.ellipse(x-50,Y+138,92,50,0,0,7);g.ellipse(x+74,Y+140,70,34,0,0,7);g.fill();g.fillStyle='#7be06b';g.fillRect(X,Y+126,248,34);for(let i=0;i<4;i++){g.fillStyle='#ffc928';g.beginPath();g.arc(x-14+i*28,Y+66+(calm?0:Math.sin(S.t*4+i)*5),9,0,7);g.fill()}const b=calm?0:Math.abs(Math.sin(S.t*4))*22;kotak(x-88,Y+88-b,36,38,12,'#17113b');kotak(x-83,Y+94-b,26,16,6,'#7dfbe6');g.restore()}
 else for(let j=0;j<6;j++)kotak(X+18+(j%3)*18,Y+18+j*22,[120,80,140,60,110,90][j],9,4,'#24346f');for(let i=0;i<3;i++){g.fillStyle=on?['#ff6272','#ffc928','#38d39f'][i]:'#1a2454';g.beginPath();g.arc(x-30+i*30,Y-32,9,0,7);g.fill()}}
function ketuhar(x,on){const y=9*T;kotak(x-34,y-330,68,150,8,'#7a3718');kotak(x-46,y-338,92,20,8,'#a8501f');kotak(x-112,y-196,224,200,[60,60,6,6],'#a8430f');kotak(x-112,y-60,224,64,6,'#7a2e08');kotak(x-70,y-150,140,104,[50,50,10,10],'#1c0906');if(on){g.globalAlpha=.35;kotak(x-84,y-164,168,124,40,'#ffc928');g.globalAlpha=1;kotak(x-62,y-142,124,90,[44,44,8,8],'#ff8a2b');for(let i=0;i<4;i++){const h=34+(calm?0:Math.sin(S.t*9+i*2)*8);g.fillStyle=i%2?'#fff0b0':'#ffc928';g.beginPath();g.moveTo(x-52+i*28,y-54);g.quadraticCurveTo(x-52+i*28,y-54-h*.7,x-40+i*28,y-60-h);g.quadraticCurveTo(x-26+i*28,y-54-h*.7,x-28+i*28,y-54);g.fill()}}for(let i=0;i<3;i++){g.fillStyle=on?'#ffc928':'#4a1a06';g.beginPath();g.arc(x-40+i*40,y-26,10,0,7);g.fill()}}
function pondok(x,on){const y=9*T;for(let i=0;i<5;i++)kotak(x-100,y-30-i*30,200,29,6,i%2?'#8a5730':'#9b6233');g.fillStyle='#d93a4c';g.beginPath();g.moveTo(x-124,y-148);g.lineTo(x,y-226);g.lineTo(x+124,y-148);g.fill();if(on){g.globalAlpha=.3;kotak(x-88,y-124,72,64,14,'#ffc928');g.globalAlpha=1}kotak(x-78,y-114,52,44,6,on?'#ffd873':'#3a2214');g.fillStyle='#5c3617';g.fillRect(x-54,y-114,4,44);kotak(x+22,y-104,48,104,6,'#5c3617')}
function jaring(j){const y=j.y,m=j.px||j.x;g.fillStyle='#0c0826';g.fillRect(j.x,y+20,j.w,200);g.strokeStyle='#7df0ff';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(j.x,y);g.quadraticCurveTo(m,y+j.tek*50,j.x+j.w,y);g.stroke();g.lineWidth=2;g.globalAlpha=.5;for(let x=j.x+20;x<j.x+j.w;x+=28){g.beginPath();g.moveTo(x,y+4);g.lineTo(x+10,y+18);g.lineTo(x+20,y+4);g.stroke()}g.globalAlpha=1}
function papan(k){g.font=`700 20px ${FONT}`;const w=Math.max(...k.t.map(t=>g.measureText(t).width))+36,h=k.t.length*26+20,y=k.y;g.fillStyle='#8a5424';g.fillRect(k.x-5,y+h-4,10,9*T-y-h+4);kotak(k.x-w/2,y+4,w,h,12,'#8a5424');kotak(k.x-w/2,y,w,h,12,'#f0c481');g.fillStyle='#4a2a0c';g.textAlign='center';g.textBaseline='middle';k.t.forEach((t,i)=>g.fillText(t,k.x,y+24+i*26))}
function cek(c){g.fillStyle='#0d0929';g.fillRect(c.x-3,6.4*T,6,2.6*T);if(c.on){g.globalAlpha=.35;g.fillStyle='#ffc928';g.beginPath();g.arc(c.x,6.2*T,34,0,7);g.fill();g.globalAlpha=1}kotak(c.x-15,5.8*T,30,38,12,c.on?'#ffc928':'#5a4aa3');kotak(c.x-10,5.8*T-6,20,8,3,'#0d0929');kotak(c.x-10,5.8*T+36,20,8,3,'#0d0929')}
function pepejal(s){
 if(s.t==='tanah'){const b=g.createLinearGradient(0,s.y,0,GH+20);const M=LV.tema?.tanah||TEMA.tanah;b.addColorStop(0,M[0]);b.addColorStop(1,M[1]);g.fillStyle=b;g.beginPath();g.roundRect(s.x,s.y,s.w,s.h,[10,10,0,0]);g.fill();kotak(s.x,s.y,s.w,13,[10,10,4,4],M[2]);
  g.lineWidth=4;g.lineJoin='round';const a=Math.max(s.x+16,Math.floor((S.cam-200)/120)*120),z=Math.min(s.x+s.w-16,S.cam+VW+200);for(let x=Math.floor(a/120)*120;x<z;x+=120){const q=Math.max(x,s.x+16),r=Math.min(x+120,s.x+s.w-16);if(r-q<60)continue;const on=x<S.litX;g.strokeStyle=on?'#ffc928':M[3];g.beginPath();g.moveTo(q,s.y+38);g.lineTo(q+34,s.y+38);g.lineTo(q+50,s.y+54);g.lineTo(r,s.y+54);g.stroke();g.fillStyle=g.strokeStyle;g.beginPath();g.arc(q+2,s.y+38,6,0,7);g.arc(r-4,s.y+54,6,0,7);g.fill()}}
 else if(s.t==='belt'){kotak(s.x,s.y,s.w,s.h,16,'#241a56');kotak(s.x,s.y,s.w,14,7,'#6c5fb0');g.fillStyle='#ffc928';const o=((calm?0:S.t*s.belt)%48+48)%48;for(let x=s.x+o;x<s.x+s.w-14;x+=48){if(x<s.x+8)continue;const q=Math.sign(s.belt)*7;g.beginPath();g.moveTo(x-q,s.y+2);g.lineTo(x+q,s.y+7);g.lineTo(x-q,s.y+12);g.fill()}g.fillStyle='#0d0929';for(let x=s.x+22;x<s.x+s.w;x+=44){g.beginPath();g.arc(x,s.y+30,9,0,7);g.fill()}}
 else if(s.t==='titi'){if(s.hilang>0)return;kotak(s.x+2,s.y,s.w-4,40,9,'#a8690a');kotak(s.x+2,s.y,s.w-4,34,9,'#ffc928');tmuat((s.k.q.urut||s.k.q.sasar)[s.i],s.x+s.w/2,s.y+17,26,'#2a1f55',s.w-14)}
 else if(s.t==='cip'){g.fillStyle='#d8b04a';for(let y=s.y+12;y<s.y+s.h-6;y+=20){g.fillRect(s.x-7,y,7,9);g.fillRect(s.x+s.w,y,7,9)}kotak(s.x,s.y,s.w,s.h,8,'#3a2d82');kotak(s.x,s.y,s.w,10,[8,8,3,3],'#7a68d6');g.strokeStyle='#5a4aa3';g.lineWidth=3;g.strokeRect(s.x+12,s.y+20,s.w-24,Math.max(4,s.h-32))}
 else if(s.t==='para'){if(s.hilang>0){g.globalAlpha=.14}else if(s.nazak)g.globalAlpha=.55+.4*Math.sin(S.t*30);const c=s.reput?['#c98f4b','#f0c481']:s.kelip!==undefined?['#8ff0ff','#fff']:s.ke?['#2ec4b6','#fff']:['#ff6272','#fff'];const n=Math.round(s.w/24),w=s.w/n;for(let i=0;i<n;i++){g.fillStyle=c[i%2];g.beginPath();g.roundRect(s.x+i*w,s.y+8,w+.5,20,[0,0,10,10]);g.fill()}kotak(s.x-5+(s.runtuh>0?Math.sin(S.t*60)*3:0),s.y,s.w+10,12,6,'#ffd873');g.globalAlpha=1}
 else if(s.t==='nombor'){if(s.hilang>0){g.globalAlpha=Math.max(0,.25-s.hilang*.1)}const x=s.x+(s.runtuh?Math.sin(S.t*70)*4:0);kotak(x,s.y+5,s.w,42,14,'#0c0826');kotak(x,s.y,s.w,42,14,s.ok?'#38d39f':s.runtuh?'#ff8fa8':'#fff');tmuat(s.n,x+s.w/2,s.y+21,29,'#2a1f55',s.w-12);g.globalAlpha=1}
 else if(s.t==='lampu'&&s.k.q)blok(s);
 else if(s.t==='lampu'){const y=s.y-(s.hit>0?Math.sin(s.hit/.22*Math.PI)*11:0),r=s.k.jenis==='corak',c=s.x+30,pu=s.tuju&&Math.sin(S.t*9)>0;
  if(s.on){const h=g.createRadialGradient(c,y+20,6,c,y+20,74);h.addColorStop(0,'#ffdc55aa');h.addColorStop(1,'#ffdc5500');g.fillStyle=h;g.fillRect(c-76,y-56,152,152)}
  kotak(s.x,y+5,60,50,13,'#0c0826');kotak(s.x,y,60,50,13,pu?'#38d39f':s.on?'#ffc928':r?'#4c2a78':'#3d3183');g.strokeStyle=s.on?'#fff3bd':r?'#a06ae0':'#8676d8';g.lineWidth=4;g.beginPath();g.roundRect(s.x+2,y+2,56,46,11);g.stroke();
  if(r){g.fillStyle=s.on?'#fff':'#1b1042';g.beginPath();g.arc(c,y+25,11,0,7);g.fill()}else teks(s.v,c,y+26,31,s.on?'#2a1f55':'#fff');
  g.fillStyle='#8d85b5';g.fillRect(c-6,y-8,12,9);g.fillStyle=s.on?'#ffe98a':'#6c5fb0';g.beginPath();g.arc(c,y-19,14,0,7);g.fill();g.fillStyle='#ffffff88';g.beginPath();g.arc(c-5,y-24,4,0,7);g.fill()}
 else if(s.t==='pagar'){const y0=GH-VH-10,y1=9*T,up=s.buka*(y1-y0),k=s.k;if(s.akhir){suis(s);return}if(up<y1-y0){g.save();g.beginPath();g.rect(s.x-40,y0,s.w+80,y1-y0);g.clip();g.translate(0,-up);kotak(s.x,y0,s.w,y1-y0,4,'#241a56');for(let y=y0+8;y<y1;y+=36){g.fillStyle='#ff5c8a';g.globalAlpha=.55+.35*Math.sin(S.t*4+y);g.fillRect(s.x+8,y,s.w-16,14)}g.globalAlpha=1;
   if(!s.pasif){kotak(s.x-24,y1-196,s.w+48,84,16,'#17113b');g.strokeStyle='#ffc928';g.lineWidth=4;g.stroke();tanda(k,s.x+s.w/2,y1-153,48,80)}g.restore()}}}
function tanda(k,x,y,s,w){if(!k.q)return teks(k.sasar,x,y,s,'#ffc928');const q=k.q;if(q.gambar){const r=q.gambar[q.baris],z=Math.min(15,w/r.length);[...r].forEach((c,i)=>{g.fillStyle=c==='1'?'#ffc928':'#3d3183';g.fillRect(x-z*r.length/2+i*z+1,y-z/2,z-2,z-2)})}else tmuat(k.tanda,x,y,s,'#ffc928',w)}
function blok(s){const k=s.k,q=k.q,j=k.jenis,y=s.y-(s.hit>0?Math.sin(s.hit/.22*Math.PI)*11:0),c=s.x+s.w/2,on=s.on,pu=s.tuju&&Math.sin(S.t*9)>0,px=!!q.gambar;
 if(on){const h=g.createRadialGradient(c,y+20,6,c,y+20,74);h.addColorStop(0,'#ffdc55aa');h.addColorStop(1,'#ffdc5500');g.fillStyle=h;g.fillRect(c-76,y-56,152,152)}
 const al=j==='pusing'?'#1f7f86':j==='urut'?'#7a3fb0':s.i===2&&j==='lajur'?'#b04a2a':'#3d3183';kotak(s.x,y+5,s.w,50,px?4:13,'#0c0826');kotak(s.x,y,s.w,50,px?4:13,pu?'#38d39f':s.siap?'#38d39f':on?'#ffc928':al);g.strokeStyle=on?'#fff3bd':'#a99bf0';g.lineWidth=4;g.beginPath();g.roundRect(s.x+2,y+2,s.w-4,46,px?3:11);g.stroke();
 const t=j==='pola'?q.bulat?'':+on:j==='pusing'?s.set[s.n]:s.txt;tmuat(t,c,y+26,j==='pola'||j==='lajur'?31:25,on||s.siap?'#2a1f55':'#fff',s.w-10);
 if(q.bulat){g.fillStyle=on?'#fff':'#1b1042';g.beginPath();g.arc(c,y+25,12,0,7);g.fill()}
 if(j==='pola'&&!px){g.fillStyle='#8d85b5';g.fillRect(c-6,y-8,12,9);g.fillStyle=on?'#ffe98a':'#6c5fb0';g.beginPath();g.arc(c,y-19,14,0,7);g.fill();if(q.nilai)teks(q.nilai[s.i],c,y-46,20,'#cfc4ff')}
 if(j==='pusing'){if(q.nama)tmuat(q.nama[s.i],c,y-16,17,'#bff4ff',s.w+24);if(q.bar)for(let i=0;i<s.set.length;i++){g.fillStyle=i<=s.n?'#ffc928':'#ffffff30';g.fillRect(s.x+8,y-16-i*15,s.w-16,11)}}}
function suis(s){const y=9*T;kotak(s.x,y-150,s.w,150,14,'#2a2066');g.strokeStyle='#8676d8';g.lineWidth=5;g.beginPath();g.roundRect(s.x+3,y-147,s.w-6,150,12);g.stroke();kotak(s.x+12,y-132,s.w-24,58,10,'#0d0929');s.k.siap||s.k.sedia?teks('✓',s.x+s.w/2,y-103,44,'#38d39f'):tanda(s.k,s.x+s.w/2,y-103,44,62);kotak(s.x-8,y-52,26,30,6,'#0d0929');g.fillStyle=s.k.siap?'#38d39f':'#ff6272';g.beginPath();g.arc(s.x+s.w/2+14,y-36,11,0,7);g.fill()}
function paparan(k){const w=236,x=k.papar*T-w/2,y=1.6*T;g.strokeStyle='#0d0929';g.lineWidth=5;g.beginPath();g.moveTo(x+30,GH-VH);g.lineTo(x+30,y+6);g.moveTo(x+w-30,GH-VH);g.lineTo(x+w-30,y+6);g.stroke();kotak(x,y,w,112,18,'#17113b');g.strokeStyle=k.siap?'#38d39f':'#ffc928';g.lineWidth=4;g.stroke();[...kod(k.betul,4)].forEach((c,i)=>{const a=x+40+i*52,on=c==='1';if(on){g.globalAlpha=.3;g.fillStyle='#ffc928';g.beginPath();g.arc(a,y+40,26,0,7);g.fill();g.globalAlpha=1}g.fillStyle=on?'#ffdc55':'#4a3d7e';g.beginPath();g.arc(a,y+40,17,0,7);g.fill();g.fillStyle='#8d85b5';g.fillRect(a-7,y+14,14,10);teks(k.tunjuk?8>>i:c,a,y+86,24,on?'#fff':'#a79cd0')})}
function pepijat(e){const m=e.mati?Math.max(.1,1-e.mati*4):1,x=e.x+20,y=e.y+30,k=e.vx>0?1:-1,f=S.t*(calm?0:14);g.save();g.translate(x,y);g.scale(k,m);
 if(e.fly){g.fillStyle='#ffd6e6aa';for(const a of[-.5,.15]){g.save();g.translate(-4,-24);g.rotate(a+Math.sin(S.t*50)*.35);g.beginPath();g.ellipse(-4,-13,7,16,0,0,7);g.fill();g.restore()}}
 else{g.strokeStyle='#3b0f2e';g.lineWidth=4;g.lineCap='round';for(let i=-1;i<2;i++){g.beginPath();g.moveTo(i*10,-8);g.lineTo(i*12+Math.sin(f+i*2)*5,0);g.stroke()}}
 g.fillStyle='#c22a58';g.beginPath();g.ellipse(0,-16,21,14,0,0,7);g.fill();g.fillStyle='#8f1a43';g.beginPath();g.ellipse(-5,-19,14,9,0,0,7);g.fill();g.fillStyle='#ff7fa3';g.fillRect(-14,-24,6,6);g.fillRect(-4,-20,5,5);g.fillRect(-10,-13,5,5);
 g.fillStyle='#fff6c9';g.beginPath();g.arc(12,-18,7,0,7);g.fill();g.fillStyle='#2a0b20';g.fillRect(12,-20,5,6);g.strokeStyle='#3b0f2e';g.lineWidth=4;g.beginPath();g.moveTo(5,-27);g.lineTo(19,-22);g.stroke();g.restore()}

/* ---------- gelung ---------- */
function kamera(d){const p=S.p,t=p.x+p.w/2-VW*(VW<620?.42:.38)+p.muka*VW*.06;S.cam+=(t-S.cam)*Math.min(1,d*5);S.cam=Math.max(0,Math.min(S.cam,S.end+T*2-VW))}
function gelung(t){raf=requestAnimationFrame(gelung);const d=Math.min(.1,(t-akhir)/1000||0);akhir=t;if(!S||!W)return;
 if(mod==='main'||mod==='menang'){sisa+=d;while(sisa>=STEP&&(mod==='main'||mod==='menang')){langkah(STEP);sisa-=STEP}kamera(d)}else if(mod==='mula'){S.t+=d;kamera(1)}lukis()}
function saiz(){const s=$('#lr-pentas');if(!s)return;const r=s.getBoundingClientRect(),q=Math.min(2,devicePixelRatio||1);if(!r.width)return;W=r.width;H=r.height;const k=Math.min(H/GH,W/470);cv.width=W*q;cv.height=H*q;cv.style.width=W+'px';cv.style.height=H+'px';sk=k*q;VW=W/k;VH=H/k;buatKota();if(S)kamera(1)}

/* ---------- paparan atas ---------- */
let tk;function kata(t,c='',ms=3200){const k=$('#lr-kata');if(!k)return;k.textContent=t;k.className='on '+c;letakKata();clearTimeout(tk);tk=setTimeout(()=>k.className='',ms)}
const HATI='<svg viewBox="0 0 30 28" aria-hidden="true"><path d="M15 27C-6 13 4-3 15 6 26-3 36 13 15 27z"/></svg>';
function hudKemas(){const n=$('#lr-ny');n.innerHTML=db.santai?'<span>Santai</span>':[0,1,2].map(i=>`<i class="${i<S.nyawa?'y':''}">${HATI}</i>`).join('');n.setAttribute('aria-label',db.santai?'Mod santai, nyawa tak berkurang':`${S.nyawa} daripada 3 nyawa`)}
// telefon tegak: mesej duduk betul-betul di bawah kotak soalan
function letakKata(){const s=$('#lr-soal');$('#lr-kata').style.setProperty('--atas',(s.classList.contains('on')?s.offsetTop+s.offsetHeight+10:70)+'px')}
function hudUmum(k){const q=k.q,S1=`<b>${q.soal}</b>`;
 if(k.jenis==='pola'&&!q.gambar)return S1+`<div class="sel">${k.lampu.map((l,i)=>`<span class="${l.on?'y':''}">${q.bulat?`<i class="bl ${l.on?'y':''}"></i>`:+l.on}${q.nilai?`<em>${q.nilai[i]}</em>`:''}</span>`).join('')}</div>`;
 if(q.gambar)return S1+`<div class="lr-px" style="grid-template-columns:repeat(${k.lampu.length},1fr)">${q.gambar.map((r,j)=>[...r].map((c,i)=>j<q.baris?`<i class="${c==='1'?'y':''}"></i>`:j===q.baris?`<i class="kini ${k.lampu[i].on?'y':''}">${c}</i>`:'<i></i>').join('')).join('')}</div>`;
 if(k.jenis==='lajur'){const i=lajurKini(k).i,r=(t,s,f)=>`<tr><th>${s}</th>${[...t].map((c,j)=>`<td class="${j===i&&k.c<k.n?'kini':''}">${f?f(c,j):c}</td>`).join('')}</tr>`,d=k.tulis.padStart(k.n,'?');
  return S1+`<table class="lr-lj">${r(' '.repeat(k.n),'',(c,j)=>q.op==='+'?(j===i&&k.simpan?'<sup>1</sup>':''):(j===i?(k.pinjam?'<sup>10</sup>':k.simpan?'<sup>0</sup>':''):''))}${r(k.A,'')}${r(k.B,q.op==='+'?'+':'−')}${r(d,'=')}</table>`}
 if(k.jenis==='kutip'&&q.siri)return S1+`<div class="lr-siri">${q.awal.map(i=>btk(i)).join('')}${q.siri.map((c,i)=>i<k.dapat?q.teks?`<i class="y">${c}</i>`:btk(c):`<i class="${i===k.dapat?'kini':''}">?</i>`).join('')}</div>`;
 if(k.jenis==='kutip'&&q.ambil)return S1+`<div class="lr-ambil">${q.ambil.map((_,i)=>`<span class="${i<k.dapat?'y':''}">${i<k.dapat?rata(k.ada[i]).replace(/</g,'&lt;'):'?'}</span>`).join('')}</div>`;
 if(k.jenis==='kutip')return S1+`<div class="sel">${[...q.kata].map((c,i)=>`<span class="${i<k.dapat?'y':''}">${i<k.dapat?c:'?'}</span>`).join('')}</div>${k.dapat<q.kata.length?`<strong class="kd">${asc(q.kata[k.dapat])}</strong>`:''}<div class="lr-ct">${[...q.huruf].sort().map(c=>`<span><b>${c}</b>${asc(c)}</span>`).join('')}</div>`;
 return S1+(q.papar?.(k)||'')}
function panel(){const e=$('#lr-soal'),k=S.kini;if(!k||k.siap||(k.papar&&VW>700)){e.className='';return}e.className='on';
 if(k.jenis==='baca'&&!k.q){e.innerHTML=`<b>Lampu ni nombor berapa?</b><div class="sel">${[...kod(k.betul,4)].map((c,i)=>`<span class="${c==='1'?'y':''}">${k.tunjuk?8>>i:''}<em>${c}</em></span>`).join('')}</div>`;return}
 if(k.q){e.innerHTML=k.sedia?'<b>Lari ke suis utama!</b>':(k.jum>1?`<small>${k.ke} / ${k.jum}</small>`:'')+hudUmum(k);if(!k.sedia)k.q.lepas?.(e,k);letakKata();return}
 const n=jumlah(k);e.innerHTML=`<b>Buat nombor <strong>${k.sasar}</strong></b><div class="sel">${k.lampu.map(l=>`<span class="${l.on?'y':''}">${l.v}<em>${l.on?1:0}</em></span>`).join('')}<u>= ${n}</u></div>`}

/* ---------- skrin mula, jeda, kalah, tamat ---------- */
const sentuhan=()=>matchMedia('(pointer:coarse)').matches;
function kad(h,c=''){const k=$('#lr-kad');k.innerHTML=`<div class="lr-k ${c}" role="dialog" aria-modal="true">${h}</div>`;k.hidden=false;setTimeout(()=>$('.go',k)?.focus({preventScroll:true}),30)}
const tutup=()=>$('#lr-kad').hidden=true;
const togol=()=>`<div class="lr-t">${[['music','Muzik',db.music!==false],['sound','Bunyi',db.sound],['santai','Mod santai',!!db.santai]].map(([k,n,v])=>`<button data-k="${k}" aria-pressed="${v}">${n}<small>${v?'Buka':'Tutup'}</small></button>`).join('')}</div><p class="small">Mod santai: nyawa tak berkurang.</p>`;
function wireTogol(f){$$('.lr-t button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;db[k]=k==='music'?db.music===false:!db[k];tulis();if(k==='music')suasana();if(k==='santai'&&db.santai)S.nyawa=3;hudKemas();tick(1);f();$(`.lr-t [data-k=${k}]`).focus()})}
function kadMula(){mod='mula';kad(`${LV.kisah}<div class="lr-c">${sentuhan()?'<span><b>◀ ▶</b> gerak</span><span><b>▲</b> lompat</span><span><b>tahan ▲</b> terbang</span>':'<span><b>← →</b> gerak</span><span><b>Space</b> lompat</span><span><b>tahan Space</b> terbang</span>'}</div><div class="row"><button class="btn go">Mula lari</button><button class="btn alt" id="lr-x">Balik ke peta</button></div>${sentuhan()&&innerHeight>innerWidth?'<p class="small">Pusingkan telefon kalau nak pandangan lebih luas.</p>':''}`);
 $('#lr-kad .go').onclick=()=>{tutup();mod='main';akhir=performance.now();suasana();fokus()};$('#lr-x').onclick=keluar}
const fokus=()=>$('#lr-pentas').focus({preventScroll:true}),keluar=()=>location.hash='bab'+ID.match(/\d/)[0];
function jeda(){if(mod!=='main')return;mod='jeda';key.l=key.r=key.j=0;Muzik.duck(true);const f=()=>{kad(`<h2>Rehat sekejap</h2>${togol()}<div class="row"><button class="btn go">Sambung</button><button class="btn alt" id="lr-u">Mula semula</button><button class="btn alt" id="lr-x">Balik ke peta</button></div>`);wireTogol(f);$('#lr-kad .go').onclick=sambung;$('#lr-u').onclick=ulang;$('#lr-x').onclick=keluar};f()}
function sambung(){tutup();mod='main';akhir=performance.now();Muzik.duck(false);fokus()}
function ulang(){Muzik.energy=1;bina();tutup();hudKemas();$('#lr-ch').textContent=0;$('#lr-jm').textContent=S.jum;panel();mod='main';akhir=performance.now();suasana();Muzik.duck(false);fokus()}
function kadKalah(){rentak('kalah');kad(`<h2>Lampu Kelip malap sekejap</h2><p>${Bos.aktif(S)?'Tak apa. Perisai yang dah pecah kekal pecah. Sambung lawan!':'Tak apa. Pagar yang dah terbuka kekal terbuka. Sambung dari pos selamat terakhir.'}</p>${togol()}<div class="row"><button class="btn go">Cuba lagi</button><button class="btn alt" id="lr-x">Balik ke peta</button></div>`);const w=()=>wireTogol(()=>{$('.lr-t').outerHTML=togol().split('<p')[0];w()});w();
 $('#lr-kad .go').onclick=()=>{const p=S.p;S.nyawa=3;p.x=S.cekX;p.y=9*T-p.h;p.safe=p.x;p.vx=p.vy=0;p.kebal=1.6;p.sakit=0;p.on=null;p.pose='';for(const k of S.kump)if(!k.siap){k.akhirSalah=null}if(Bos.aktif(S))Bos.semula();hudKemas();S.cam=p.x;tutup();mod='main';akhir=performance.now();suasana();fokus()};$('#lr-x').onclick=keluar}
let mt=0;function mulaMenang(t){mod='menang';mt=0;key.l=key.r=key.j=0;S.p.muka=1;S.p.vx=0;S.p.on||(S.p.vy=0);S.musuh.forEach(e=>e.mati=.01);S.kini=null;panel();kata(t,'baik',4200)}
function tamatAksi(d){const p=S.p,l=mt;mt+=d;const lantai=9*T-p.h;if(p.y<lantai)p.y=Math.min(lantai,p.y+420*d);S.musuh=S.musuh.filter(e=>!(e.mati&&(e.mati+=d)>.35));const di=x=>l<x&&mt>=x,pose=x=>{p.pose=x;$('#lr-kelip .robo').dataset.pose=x};
 if(di(.05))pose('plug');if(di(1)){litKe(1e6);S.goyang=1;S.raja.marah=.6;bunyi(120,900,.7,'sawtooth',.07);serpih(p.x+60,p.y+20,'#ffc928',40)}
 if(di(1.6)){S.raja.lari=.01;kata('Raja Pepijat: '+(LV.pergi||'Aku akan balik!'),'salah',2600)}
 if(di(1.8)){pose('win');rentak('menang')}for(const x of[2,2.4,2.8,3.2])if(di(x))serpih(S.cam+VW*Math.random(),120+Math.random()*150,['#ffc928','#38d39f','#ff8fc0','#5cc8ff'][x*5%4|0],30);if(di(3.9))kadTamat()}
function kadTamat(){mod='tamat';S.siap=true;const L=prog(ID),perlu=Math.ceil(S.jum*.8),b=[S.bos?['lari1','Kalahkan Raja Pepijat',true,60]:['lari1','Sampai ke suis utama',true,30],['lari2',`Jawapan salah paling banyak ${S.bos?3:2} (kau: ${S.salah})`,S.salah<=(S.bos?3:2),20],['lari3',`Kumpul ${perlu} cahaya (kau: ${S.cahaya})`,S.cahaya>=perlu,20],['cip','Jumpa Cip Rahsia',S.cip,20]];
 let baru=0;for(const[id,,y,n]of b)if(y&&!L.got.includes(id)){L.got.push(id);baru+=n}me.p+=baru;save();shown=me.p;const n=b.slice(0,3).filter(x=>x[2]).length,m=Math.floor(S.masa/60),s=Math.floor(S.masa%60);
 const U=Peta.BAB[ID.match(/\d/)[0]].flatMap(z=>z.ids).filter(i=>LARIAN[i]),lps=U[U.indexOf(ID)+1];
 kad(`<h2>${S.bos?'Raja Pepijat tewas!':['','Lampu dah menyala!','Terang betul!','Cemerlang!'][n]}</h2>${starRow(n)}<ul class="lr-s">${b.slice(0,3).map(x=>`<li class="${x[2]?'y':''}">${x[1]}</li>`).join('')}<li class="${S.cip?'y':''} cip">${S.cip?'Cip Rahsia dah jadi milik kau':'Ada satu Cip Rahsia belum dijumpai'}</li></ul><p>${baru?`<b>+${baru} mata.</b> `:''}Masa: ${m} minit ${s} saat.</p><p class="lr-i">${LV.ingat}</p><div class="row">${lps?`<a class="btn go" href="#lari-${lps}">Level seterusnya</a>`:''}<button class="btn ${lps?'alt':'go'}" id="lr-u">Main lagi</button><button class="btn alt" id="lr-x">Peta kembara</button></div>`,'tamat');
 $('#lr-u').onclick=ulang;$('#lr-x').onclick=keluar;if(n===3&&!calm)fireworks()}

/* ---------- kawalan ---------- */
const KEY_={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'j',KeyW:'j',Space:'j'};
function tekan(k,v){if(k==='j'){if(v&&!key.j&&S)S.p.buf=.13}key[k]=v}
addEventListener('keydown',e=>{if(mod==='mati')return;if(e.code==='Escape'||e.code==='KeyP'){if(mod==='main')jeda();else if(mod==='jeda')sambung();return}const k=KEY_[e.code];if(!k||mod!=='main')return;e.preventDefault();if(!e.repeat)tekan(k,1)});
addEventListener('keyup',e=>{const k=KEY_[e.code];if(k&&mod!=='mati')tekan(k,0)});
addEventListener('blur',()=>jeda());document.addEventListener('visibilitychange',()=>document.hidden&&jeda());
// jari boleh gelongsor antara butang tanpa diangkat
function sentuhButang(){const c=$('#lr-btn'),jari=new Map(),kemas=()=>{const a=[...jari.values()];for(const k of['l','r','j']){const v=a.includes(k)?1:0;if(v!==key[k])tekan(k,v);$(`[data-b=${k}]`,c).classList.toggle('on',!!v)}};
 const di=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-b]')?.dataset.b;
 c.onpointerdown=e=>{e.preventDefault();c.setPointerCapture(e.pointerId);jari.set(e.pointerId,di(e));kemas()};c.onpointermove=e=>{if(jari.has(e.pointerId)){jari.set(e.pointerId,di(e));kemas()}};c.onpointerup=c.onpointercancel=c.onlostpointercapture=e=>{jari.delete(e.pointerId);kemas()};c.oncontextmenu=e=>e.preventDefault()}

function buka(id){tutupGame();ID=id;LV=LARIAN[id];
 IMG??={raja:rasa(raja(),300,300),gerai:['#ff6272','#1fa8a0','#7a3fb0'].map(c=>rasa(`<svg viewBox="-6 118 102 84">${stallArt(0,c)}</svg>`,408,336)),dapur:['#2ec4c6','#ffc928','#ff6272'].map((c,i)=>rasa(`<svg viewBox="-4 0 108 90"><path d="M4 38h92v52H4z" fill="${c}"/><path d="M0 32h100v10H0z" fill="#2a1f55"/>${i===0?'<path d="M22 54h56v28H22z" fill="#17113b"/><path d="M28 78q2-14 9-18 8 6 7 18zM46 78q3-18 10-20 9 8 8 20z" fill="#ff8a2b"/><path d="M26 14h40v18H26z" fill="#59516f"/><path d="M22 11h48v6H22z" fill="#8d85b5"/><path d="M38 7q-5-4 0-7M52 7q-5-4 0-7" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>':i===1?'<path d="M12 50h34v34H12zM54 50h34v34H54z" fill="#d99a10"/><path d="M38 64v8M62 64v8" stroke="#fff" stroke-width="4"/><path d="M20 32V17h22v15z" fill="#e8b56a"/><path d="M54 32q0-20 16-20t16 20z" fill="#cfc8ee"/><circle cx="70" cy="10" r="4" fill="#cfc8ee"/>':'<path d="M14 52h72v7H14zM14 68h72v7H14z" fill="#fff" opacity=".55"/><path d="M18 32l4-18h14l4 18zM60 32V9h12v23z" fill="#7de3e0"/><path d="M58 6h16v6H58z" fill="#fff"/>'}</svg>`,408,340)),studio:['#5b8cff','#ff6272','#ffc928'].map((c,i)=>rasa(`<svg viewBox="-4 0 108 90"><path d="M2 58h96v7H2zM10 65h7v25h-7zM83 65h7v25h-7z" fill="${c}"/><path d="M2 58h96v3H2z" fill="#fff" opacity=".35"/>${i===0?'<rect x="14" y="8" width="52" height="38" rx="6" fill="#24346f"/><rect x="18" y="12" width="44" height="30" rx="3" fill="#0a1033"/><path d="M23 19h18M27 26h22M27 33h14" stroke="#ffc928" stroke-width="3.500" stroke-linecap="round"/><path d="M34 46h12v8H34zM26 53h28v5H26z" fill="#24346f"/><rect x="72" y="22" width="18" height="36" rx="4" fill="#38d39f"/><path d="M76 29h10M76 36h10" stroke="#0a1033" stroke-width="3"/>':i===1?'<path d="M16 34q0-12 12-12h38q12 0 14 12l4 16q1 8-6 8-5 0-9-8H27q-4 8-9 8-7 0-6-8z" fill="#cfd8ff"/><path d="M30 30v12M24 36h12" stroke="#17113b" stroke-width="5" stroke-linecap="round"/><circle cx="64" cy="33" r="4" fill="#ff6272"/><circle cx="72" cy="40" r="4" fill="#38d39f"/>':'<path d="M12 6h48v52H12z" fill="#fff"/><path d="M17 11h38v12H17zM17 27h16v26H17zM37 27h18v26H37z" fill="#5b8cff" opacity=".6"/><path d="M74 58l-3-26h20l-3 26z" fill="#ff6272"/><path d="M76 32l-4-20M82 32V8M87 32l6-18" stroke="#ffb35c" stroke-width="5" stroke-linecap="round"/>'}</svg>`,408,340)),khemah:['#2fbf94','#ff8a2b','#ff6272'].map(c=>rasa(`<svg viewBox="-12 -8 144 106" preserveAspectRatio="xMidYMax meet">${stopArt(c)}</svg>`,408,336))};
 $('#lari').innerHTML=`<div id="lr-pentas" tabindex="-1" aria-label="Larian Kelip"><canvas></canvas><div id="lr-kelip">${robo('idle',{code:'1111',tail:COLORS[me.c][1]})}</div><div id="lr-hud"><div id="lr-ny" role="img"></div><div id="lr-cahaya"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1q2 9 11 11-9 2-11 11-2-9-11-11 9-2 11-11z"/></svg><span id="lr-ch">0</span>/<span id="lr-jm"></span></div><button id="lr-j" aria-label="Rehat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h4v16H7zM14 4h4v16h-4z"/></svg></button></div><div id="lr-soal"></div><div id="lr-kata" role="status"></div></div><div id="lr-btn"><button data-b="l" aria-label="Kiri"><svg viewBox="0 0 24 24"><path d="M16 4L6 12l10 8z"/></svg></button><button data-b="r" aria-label="Kanan"><svg viewBox="0 0 24 24"><path d="M8 4l10 8-10 8z"/></svg></button><button data-b="j" aria-label="Lompat"><svg viewBox="0 0 24 24"><path d="M12 5l9 13H3z"/></svg></button></div><div id="lr-kad" hidden></div>`;
 cv=$('#lari canvas');g=cv.getContext('2d');bina();$('#lr-jm').textContent=S.jum;$('#lr-j').onclick=jeda;sentuhButang();hudKemas();saiz();ro=new ResizeObserver(saiz);ro.observe($('#lr-pentas'));document.fonts?.load(`900 30px Grandstander`).catch(()=>{});kadMula();raf=requestAnimationFrame(gelung)}
function tutupGame(){cancelAnimationFrame(raf);ro?.disconnect();mod='mati';S=null;Muzik.energy=1;key.l=key.r=key.j=0;Muzik.duck(false);const l=$('#lari');if(l)l.innerHTML=''}
return{buka,tutup:tutupGame,lagu:()=>['main','menang','jeda'].includes(mod)?(Bos.aktif(S)?'bos':AKSI):'belajar',
 alat:{T,GH,kata,luka,serpih,bunyi,debu,kotak,teks,bintang,hati,pepejal,huruf,pepijat,tindih,litKe,panel:()=>panel(),suasana:()=>suasana(),goyang:v=>S.goyang=Math.max(S.goyang,v),get S(){return S},get g(){return g},get raja(){return IMG.raja},get pandang(){return{VW,VH,cam:S.cam}}},uji:{get S(){return S},get mod(){return mod},langkah,kamera,key,tekan,lukis}}})();
