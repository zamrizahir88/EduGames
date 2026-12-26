// Enjin pelajaran: aliran Cuba dulu > Nota > Latihan > Kuiz, dan semua jenis soalan
const main=$('main'),LESSONS={};let LES='',D=null,missed=false;
const lesson=(id,d)=>LESSONS[id]=d;
// semua pelajaran satu bab ikut turutan, cabaran di hujung
const babIds=b=>Object.keys(LESSONS).filter(k=>k.match(/\d/)[0]===String(b));
// kuiz cabaran: n soalan campuran, setiap khemah mesti ada, elak soalan sama
function campur(b,n=15){const ids=babIds(b).filter(k=>k[0]!=='C'),one=id=>{const q=mix(LESSONS[id].quiz())[0];q.les=id;return q},out=ids.map(one);let g=[];while(out.length<n){if(!g.length)g=mix(ids);const id=g.pop();let q,c=0;do q=one(id);while(++c<20&&out.some(x=>x.t+x.h===q.t+q.h));out.push(q)}return mix(out)}
const bin=(n,l=1)=>n.toString(2).padStart(l,'0');
const vals=l=>Array.from({length:l},(_,i)=>2**(l-1-i));
const parts=n=>vals(12).filter(v=>n&v);
const working=n=>`${parts(n).join(' + ')} = <b>${n}</b>`;
const fmt=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'\u00a0');
const b2=s=>`<b>${s}</b><sub>2</sub>`;
const some=(a,n)=>{const o=[];for(const f of mix(a).slice(0,n)){let q,c=0;do q=f();while(++c<20&&o.some(x=>x.t+x.h===q.t+q.h));o.push(q)}return o};
const talk=t=>`<div class="talk">${kelip()}<div class="cakap"><div class="bubble">${t}</div><div class="balas" aria-live="polite"></div></div></div>`;
// balasan duduk di bawah soalan. Soalan dalam .bubble tak pernah diganti
function balas(t,c=''){const e=$('.balas',main);e.innerHTML=t;e.className='balas '+c;return e}
function say(t,mood=''){const b=$('.bubble',main),k=$('.kelip',main);balas(t,mood==='yay'?'good':mood==='oops'?'bad':'');k.classList.remove('yay','oops');void k.getBoundingClientRect();if(mood)k.classList.add(mood);const rb=$('.robo',k);rb.dataset.pose=mood==='yay'?'win':mood==='oops'?'hurt':'idle';if(mood)setTimeout(()=>rb.dataset.pose='idle',1500);if(mood==='yay')yay();if(mood==='oops'){missed=true;oops()}
 const y=b.getBoundingClientRect().top;if(mood&&y<70)scrollBy({top:y-90,behavior:calm?'auto':'smooth'})}
const bulbHTML=(v,on,o={})=>`<button class="bulb ${on?'on':''}" data-v="${v}" ${o.lock?'disabled':''} aria-pressed="${!!on}" aria-label="Mentol ${o.hide?'':v}"><span class="hang"><span class="cord"></span><svg viewBox="0 0 60 84"><circle class="halo" cx="30" cy="48" r="58" fill="url(#gHalo)"/><path d="M20 16h20c0 10 16 14 16 34a26 26 0 0 1-52 0c0-20 16-24 16-34z" fill="url(#gOff)"/><path class="lit" d="M20 16h20c0 10 16 14 16 34a26 26 0 0 1-52 0c0-20 16-24 16-34z" fill="url(#gOn)"/><path class="fil" d="M25 20v16l-4 12 5-7 4 9 4-9 5 7-4-12V20"/><path d="M13 45q1-10 9-15" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".65"/><rect x="18" y="0" width="24" height="19" rx="4" fill="url(#gMetal)"/><path d="M18 6h24M18 12h24" stroke="#17113b" stroke-width="2" opacity=".5"/></svg></span>${o.hide?'':`<span class="val">${v}</span>`}${o.dig?`<span class="dig">${on?1:0}</span>`:''}</button>`;
const bulbs=(vs,n,o)=>`<div class="bulbs">${vs.map(v=>bulbHTML(v,n&v,o)).join('')}</div>`;
function wireBulbs(cb){$$('.bulb').forEach(b=>b.onclick=()=>{const on=b.classList.toggle('on');b.setAttribute('aria-pressed',on);const d=$('.dig',b);if(d)d.textContent=on?1:0;tick(on);cb(lit(),b)})}
const lit=()=>$$('.bulb.on').reduce((s,b)=>s+ +b.dataset.v,0);
const lock=()=>$$('.bulb,.opt,.tile,.slot,.num,.act,.tap,input',main).forEach(b=>b.disabled=true);
async function fly(from,to,v){if(calm)return wait(100);const a=from.getBoundingClientRect(),b=to.getBoundingClientRect(),f=document.createElement('div');f.className='fly';f.textContent=v;f.style.left=a.left+'px';f.style.top=a.top+'px';document.body.append(f);
 const x=b.left-a.left+10,y=b.top-a.top;await f.animate([{transform:'none'},{transform:`translate(${x*.4}px,${y*.2-50}px) scale(1.35)`,offset:.4},{transform:`translate(${x}px,${y}px) scale(.8)`}],{duration:850,easing:'ease-in-out'}).finished;f.remove()}


/* aliran */
const STAGES=['Cuba dulu','Nota','Latihan','Kuiz'];let stage=0;
function drawNav(){const done=prog(LES).s,nav=$('#stages');nav.innerHTML=`<svg class="wire" viewBox="0 0 100 26" preserveAspectRatio="none"><path d="M0 4Q25 24 50 14T100 6" fill="none" stroke="#17113b" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>`+STAGES.map((s,i)=>`<button class="${done.includes(i)?'done':''}" ${i===stage?'aria-current="step"':''}><i></i>${s}</button>`).join('');$$('button',nav).forEach((b,i)=>b.onclick=()=>stageTo(i))}
function stageTo(i){stage=i;missed=false;drawNav();[()=>D.try(),()=>note(0),()=>practice(0),startQuiz][i]();scrollTo({top:0,behavior:calm?'auto':'smooth'})}
function finish(i){const L=prog(LES);if(!L.s.includes(i))L.s.push(i);save();if(!D.boss)drawNav()}
function openLesson(id){LES=id;D=LESSONS[id];const s=$('#lesson');$('h1',s).textContent=D.title;$('#where').textContent=D.where;s.style.setProperty('--a1',D.col[0]);s.style.setProperty('--a2',D.col[1]);$('#stages').hidden=!!D.boss;
 if(D.boss)return D.intro();const L=prog(id);stageTo([0,1,2,3].find(x=>!L.s.includes(x))??0)}
function tryScreen(t,html){main.innerHTML=talk(t)+html+`<div class="row end"><button class="btn alt" id="skip">Langkau</button><button class="btn go" id="n" disabled>Macam mana jadi?</button></div>`;$('#n').onclick=$('#skip').onclick=()=>stageTo(1)}
function tryWin(t,el=$('.bubble')){if(!$('#n').disabled)return;lock();say(t,'yay');sparks(el);award(LES,'try',10,el);$('#n').disabled=false;finish(0)}
let ni=0;
function note(i){ni=i;missed=false;const f=D.notes[i];typeof f==='function'?f():0}
function screen(t,html){const N=D.notes.length;main.innerHTML=talk(t)+html+`<div class="row end"><button class="btn alt" id="back">Balik</button><span class="small">Nota ${ni+1} / ${N}</span><button class="btn go" id="n" disabled>${ni<N-1?'Seterusnya':'Jom latihan'}</button></div>`;
 $('#back').onclick=()=>ni?note(ni-1):stageTo(0);$('#n').onclick=()=>ni<N-1?note(ni+1):stageTo(2)}
function ok(t,isQ){if(!$('#n').disabled)return;say(t,'yay');award(LES,'n'+ni,isQ&&!missed?10:5,$('#n'));$('#n').disabled=false;if(ni===D.notes.length-1)finish(1)}
const hintOf=(q,g,m)=>(typeof q.hint==='function'?q.hint(g,m):q.hint)||'Belum tepat. Cuba sekali lagi.';
function noteQ(q){screen(q.t,q.h);let m=0;q.w((good,g)=>{if(good===null)return say(g);if(good){lock();ok(q.why,true)}else say(hintOf(q,g,++m),'oops')})}
function practice(i){const N=D.practice.length,q=D.practice[i]();let miss=0;
 main.innerHTML=talk(q.t)+q.h+`<div class="row end"><span class="small">Latihan ${i+1} / ${N}</span><button class="btn go" id="n" disabled>${i<N-1?'Seterusnya':'Jom kuiz'}</button></div>`;
 q.w((good,g)=>{if(good===null)return say(g);if(!good)return say(hintOf(q,g,++miss),'oops');lock();say(mix(['Mantap!','Kemas!','Power!'])[0]+' '+q.why,'yay');const el=$('.slots,.opts,.colm,.bins,.bulbs,form',main)||$('.bubble');sparks(el);award(LES,'p'+i,[15,10][miss]??5,el);$('#n').disabled=false;if(i===N-1)finish(2)});
 $('#n').onclick=()=>i<N-1?practice(i+1):stageTo(3)}

/* kuiz */
let qs,qi,marks,streak,baruQ;
function startQuiz(){qs=D.quiz();qi=0;streak=0;marks=[];baruQ=0;if(D.boss)D.board();ask()}
const qbox=()=>D.boss?$('#q'):main;
function ask(){const q=qs[qi],N=qs.length;
 qbox().innerHTML=(D.boss?'':`<div class="dots" role="img" aria-label="Soalan ${qi+1} daripada ${N}">${qs.map((_,i)=>`<i class="${i===qi?'now':marks[i]===undefined?'':marks[i]?'y':'n'}"></i>`).join('')}</div>`)+talk(q.t)+q.h+`<div class="row end"><span class="small">Soalan ${qi+1} / ${N}</span><button class="btn go" id="n" disabled>${qi<N-1?'Seterusnya':'Tengok bintang'}</button></div>`;
 q.w((good,g)=>{if(good===null)return say(g);if(marks[qi]!==undefined)return;marks[qi]=good;lock();if(!good)q.reveal?.();streak=good?streak+1:0;let why=q.why;const el=$('.right',main)||$('#n');
  if(good){ // jawapan betul ke-c dibayar sekali sahaja: ulang kuiz cuma dapat mata bila skor lebih tinggi
   const L=prog(LES),c=marks.filter(Boolean).length,a=L.got.includes('q'+c)?0:10,x=streak>2&&!L.got.includes('b'+c)?5:0;if(streak>2)why+=` <b>${streak} betul berturut-turut${x?', bonus +5':''}!</b>`;if(a)L.got.push('q'+c);if(x)L.got.push('b'+c);if(a+x){award(LES,null,a+x,el);baruQ+=a+x}sparks(el)}
  say((good?mix(['Padu!','Betul!','Terbaik!'])[0]:'Tak apa, jom tengok.')+' '+why,good?'yay':'oops');$('#n').disabled=false;if(D.boss)D.light(qi,good);else $$('.dots i')[qi].className=good?'y':'n'});
 $('#n').onclick=()=>{qi++;qi<N?ask():result()}}
const mataQ=()=>baruQ?` Kuiz tadi: <b>+${baruQ}</b>.`:c0()?(prog(LES).got.includes('q'+qs.length)?' Semua mata kuiz ni dah dikutip.':' Mata untuk skor ni dah dikutip. Pecahkan rekod untuk dapat lagi.'):'',c0=()=>marks.some(Boolean);
const starRow=s=>`<div class="stars" role="img" aria-label="${s} daripada 3 bintang">${[0,1,2].map(i=>`<svg class="${i<s?'got':''}" style="animation-delay:${.3+i*.3}s" viewBox="0 0 100 96">${STAR}</svg>`).join('')}</div>`;
function result(){
 const c=marks.filter(Boolean).length,s=D.boss?(c>12?3:c>9?2:c>6?1:0):c===5?3:c>=3?2:c?1:0,L=prog(LES);L.st=Math.max(L.st,s);if(s)L.done=true;finish(3);
 if(D.boss)return D.end(c,s,L);
 const ids=babIds(LES.match(/\d/)[0]),next=ids[ids.indexOf(LES)+1],nm=esc(me.n);
 main.innerHTML=talk([`Tak apa ${nm}, semua orang pernah gelap dulu. Ulang nota kejap, lepas tu cuba lagi.`,`Unggun api khemah ni dah menyala, ${nm}! Cuba lagi untuk tambah bintang.`,`Terang betul, ${nm}! Sikit je lagi nak penuh.`,`Fuh ${nm}, ${D.win}`][s])+
 `<div class="big">${c} daripada 5 betul</div>${starRow(s)}<p class="small">Mata kau sekarang: <b>${me.p}</b>. Rekod khemah ni: ${L.st} bintang.${mataQ()}</p><div class="row">${LARIAN[LES]?`<a class="btn go" style="text-decoration:none" href="#lari-${LES}">Main Larian Kelip</a>`:''}${s&&next?'<button class="btn go" id="nx">Khemah seterusnya</button>':''}<button class="btn ${s&&next?'alt':'go'}" id="m">Peta kembara</button><button class="btn alt" id="r">Main lagi, soalan baru</button><button class="btn alt" id="v">Nota semula</button></div>`;
 if(s)yay();if(s===3)fireworks();if($('#nx'))$('#nx').onclick=()=>location.hash=next;$('#m').onclick=()=>location.hash='bab'+LES[0];$('#r').onclick=()=>stageTo(3);$('#v').onclick=()=>stageTo(1)}

/* jenis soalan: setiap satu pulangkan {t,h,w(submit),reveal,why,hint}. submit(betul, jawapan); submit(null,mesej) = belum lengkap */
const CHK='<button class="btn act" id="chk">Semak</button>';
function pick(o){const a=String(o.a),L=mix([a,...mix([...new Set(o.no.map(String))].filter(x=>x!==a)).slice(0,3)]),long=L.some(x=>x.replace(/<[^>]+>/g,'').length>9);
 return{...o,h:(o.h||'')+`<div class="opts ${long?'long':''}">${L.map((x,i)=>`<button class="opt" data-i="${i}">${x}</button>`).join('')}</div>`,
 w:sub=>$$('.opt',main).forEach(e=>e.onclick=()=>{const g=L[e.dataset.i];e.classList.add(g===a?'right':'wrong');if(g!==a)e.disabled=true;sub(g===a,g)}),
 reveal:()=>$(`.opt[data-i="${L.indexOf(a)}"]`,main).classList.add('right')}}
const strip0=s=>s.replace(/^0+(?=.)/,'');
function type(o){const a=String(o.a);return{...o,h:(o.h||'')+`<form class="row"><input class="num ${a.length>6?'w':''}" inputmode="numeric" maxlength="14" autocomplete="off" aria-label="Jawapan">${o.unit?`<b>${o.unit}</b>`:''}${CHK}</form>`,
 w:sub=>$('form',main).onsubmit=e=>{e.preventDefault();const v=$('.num',main).value.replace(/[\s,]/g,'');if(!(o.bin?/^[01]+$/:/^\d+$/).test(v))return sub(null,o.bin?'Taip nombor perduaan: guna 0 dan 1 je ya.':'Taip satu nombor dulu ya.');sub(o.bin?strip0(v)===strip0(a):+v===+a,v)}}}
function bulbQ(o){return{...o,h:bulbs(o.vs,0)+CHK,w:sub=>{wireBulbs(()=>{});$('#chk').onclick=()=>sub(lit()===o.a,lit())}}}
/* seret jubin ke kotak berlabel (juga untuk susun ikut urutan) */
function place(o){const T=mix([...o.a,...(o.extra||[])]).map(String),st=o.a.map(()=>null),txt=T.some(x=>x.length>6);
 return{...o,h:(o.h||'')+`<div class="slots wide ${txt?'txt':''} ${o.slots.length>4&&o.slots.some(x=>x.length>6)?'lbr':''}">${o.slots.map((x,i)=>`<div class="slotbox"><span>${x}</span><button class="slot" data-i="${i}" aria-label="Kotak ${i+1}"></button></div>`).join('')}</div><div class="tray ${txt?'txt':'mid'}"></div>${CHK}`,
 w:sub=>{const draw=()=>{$('.tray',main).innerHTML=T.map((x,i)=>st.includes(i)?'':`<button class="tile" data-t="${i}">${x}</button>`).join('');$$('.slot',main).forEach((e,i)=>{e.classList.remove('wrong');e.innerHTML=st[i]===null?'':T[st[i]];e.classList.toggle('full',st[i]!==null)});dnd((t,i)=>{st[i]=t===null?null:+t;draw()})};draw();
  $('#chk').onclick=()=>{if(st.includes(null))return sub(null,'Ada kotak kosong lagi. Isi semua dulu.');const bad=st.map((x,i)=>T[x]!==String(o.a[i]));$$('.slot',main).forEach((e,i)=>e.classList.toggle('wrong',bad[i]));sub(!bad.includes(true),st.map(x=>T[x]))}},
 reveal:()=>$$('.slot',main).forEach((e,i)=>{e.innerHTML=o.a[i];e.className='slot full right'})}}
/* isi 0 dan 1; g = {a,b,op} untuk bentuk lajur */
function digits(o){const n=o.a.length,st=Array(n).fill(null),slot=i=>`<button class="slot" data-i="${i}" aria-label="Kotak ${o.labels?.[i]??i+1}"></button>`,row=(s,c)=>`<i>${c}</i>`+[...s.padStart(n,' ')].map(d=>`<b>${d}</b>`).join('');
 return{...o,h:(o.h||'')+(o.g?`<div class="colm" style="--n:${n}">${row(o.g.a,'')}${row(o.g.b,o.g.op)}<hr><i></i>${st.map((_,i)=>slot(i)).join('')}</div>`:`<div class="slots">${st.map((_,i)=>`<div class="slotbox">${o.labels?.[i]??''}${slot(i)}</div>`).join('')}</div>`)+`<div class="tray"><button class="tile" data-t="1">1</button><button class="tile" data-t="0">0</button></div>${CHK}`,
 w:sub=>{dnd((t,k)=>{if(t===null&&st[k]===null)return sub(null,'Pilih 1 atau 0 dulu, baru tekan kotak.');st[k]=t;const s=$$('.slot',main)[k];s.textContent=t??'';s.classList.remove('wrong');s.classList.toggle('full',t!==null)});
  $('#chk').onclick=()=>{if(st.includes(null))return sub(null,'Ada kotak kosong lagi. Isi semua, termasuk yang 0.');sub(st.join('')===o.a,st.join(''))}},
 reveal:()=>$$('.slot',main).forEach((e,i)=>{e.textContent=o.a[i];e.className='slot full right'})}}
/* asingkan ke dalam bakul */
function bucket(o){const T=mix(o.items),st=T.map(()=>null);
 return{...o,h:`<div class="bins">${o.bins.map((b,i)=>`<div><b>${b}</b><button class="slot bin" data-i="${i}" aria-label="Bakul ${b.replace(/<[^>]+>/g,'')}"></button></div>`).join('')}</div><div class="tray txt"></div>${CHK}`,
 w:sub=>{const draw=()=>{$('.tray',main).innerHTML=T.map((x,i)=>st[i]===null?`<button class="tile" data-t="${i}">${x[0]}</button>`:'').join('');$$('.bin',main).forEach((e,b)=>e.innerHTML=T.map((x,i)=>st[i]===b?`<span data-k="${i}">${x[0]}</span>`:'').join(''));dnd((t,b)=>{if(t!==null)st[t]=b;else{const k=st.lastIndexOf(b);if(k>=0)st[k]=null}draw()})};draw();
  $('#chk').onclick=()=>{if(st.includes(null))return sub(null,'Masih ada yang belum masuk bakul.');const bad=T.map((x,i)=>st[i]!==x[1]);$$('.bin span',main).forEach(s=>s.classList.toggle('bad',bad[s.dataset.k]));sub(!bad.includes(true),bad.filter(Boolean).length)}},
 reveal:()=>$$('.bin',main).forEach((e,b)=>e.innerHTML=T.map(x=>x[1]===b?`<span>${x[0]}</span>`:'').join('')),
 hint:o.hint||(n=>`${n} salah tempat (yang merah). Tekan bakul untuk keluarkan yang terakhir.`)}}
/* cari bahagian yang silap */
function spot(o){return{...o,h:`<div class="work ${o.stack?'stack':''}">${o.parts.map((p,i)=>`<button class="opt" data-i="${i}">${p}</button>`).join(o.join||'')}</div>`,
 w:sub=>$$('.opt',main).forEach(e=>e.onclick=()=>{const g=+e.dataset.i===o.bad;if(g)fix();else e.classList.add('wrong'),e.disabled=true;sub(g)}),reveal:()=>fix()};
 function fix(){const x=$(`.opt[data-i="${o.bad}"]`,main);x.classList.add('right');x.innerHTML=`<s>${o.parts[o.bad]}</s> ${o.fix}`}}

/* tambah / tolak lajur demi lajur, dengan bawa dan pinjam */
function stepCol(t,a,b,op,end){const n=Math.max(a.length,b.length,op==='+'?bin(parseInt(a,2)+parseInt(b,2)).length:0),A=[...a.padStart(n,'0')].map(Number),B=[...b.padStart(n,'0')].map(Number),cy=Array(n+1).fill(0);let i=n-1;
 const pad=(s,k)=>k<n-s.length?'':s[k-(n-s.length)],cells=(c,f)=>Array.from({length:n},(_,k)=>`<b class="${c}" data-k="${k}">${f(k)}</b>`).join('');
 screen(t,`<div class="colm" style="--n:${n}"><i class="tiny">${op==='+'?'bawa':''}</i>${cells('cy',()=>'')}<i></i>${cells('ta',k=>pad(a,k))}<i>${op}</i>${cells('tb',k=>pad(b,k))}<hr><i></i>${cells('rs',()=>'')}</div><div class="row"><button class="btn" id="step">Lajur paling kanan</button><button class="btn alt" id="again">Ulang</button></div>`);
 const at=(c,k)=>$(`.${c}[data-k="${k}"]`,main);
 $('#again').onclick=()=>stepCol(t,a,b,op,end);
 $('#step').onclick=e=>{$$('.colm .hot').forEach(x=>x.classList.remove('hot'));let m,r;
  if(op==='+'){const c=cy[i],s=A[i]+B[i]+c;r=s%2;cy[i-1]=s>1?1:0;m=`${A[i]} + ${B[i]}${c?' + 1 yang dibawa':''} = <b>${bin(s)}</b>. Tulis ${r}`+(s>1?', <b>bawa 1</b> ke kiri.':'.');if(s>1&&i>0){at('cy',i-1).textContent='1';at('cy',i-1).classList.add('pop')}}
  else{let v=A[i];m='';if(v<B[i]){let k=i-1;while(!A[k])k--;for(let q=k;q<i;q++){A[q]=q===k?0:1;at('ta',q).textContent=A[q];at('ta',q).classList.add('chg','pop')}v=2;at('ta',i).textContent='10';at('ta',i).classList.add('chg','pop');m='0 tak cukup, jadi <b>pinjam</b> dari kiri. '}r=v-B[i];m+=`${v===2?'10':v} − ${B[i]} = <b>${r}</b>.`}
  ['ta','tb','rs'].forEach(c=>at(c,i).classList.add('hot'));at('rs',i).textContent=r;at('rs',i).classList.add('pop');beep(350+(n-i)*70);say(m);i--;
  if(i<0){e.target.disabled=true;setTimeout(()=>$('#step')===e.target&&ok(end),calm?0:1100)}else e.target.textContent='Lajur seterusnya'}}
/* kad selak: tekan semua untuk dedah */
function flip(t,cards,end){let k=0;screen(t,`<div class="cards">${cards.map(c=>`<button class="card2"><span>${c[0]}</span><em>${c[1]}</em></button>`).join('')}</div>`);$$('.card2').forEach(b=>b.onclick=()=>{if(b.classList.contains('open'))return;b.classList.add('open');beep(400+k*60);if(++k===cards.length)ok(end)})}
