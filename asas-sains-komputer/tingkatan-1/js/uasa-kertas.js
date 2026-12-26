// Kertas UASA sebenar: soalan yang sama dilukis seperti kertas bercetak A4. Boleh dijawab di skrin, ditanda dengan pen merah, atau dicetak kosong.
// Fail ini hanya melukis dan menerima jawapan. Markah, masa dan simpanan kekal dalam uasa.js.
const KertasAsli=(()=>{
const LEBAR=794,ISI=1000,H4='ABCD',MK=n=>`<p class="kt-mk">[${n} markah]</p>`;
const KET={A:['Setiap soalan diikuti oleh empat pilihan jawapan <b>A</b>, <b>B</b>, <b>C</b> dan <b>D</b>.','Pilih satu jawapan yang betul dan <b>bulatkan</b> hurufnya.'],B:['Jawab semua soalan pada ruang yang disediakan.'],C:['Jawab semua soalan. Tulis jawapan pada ruang yang disediakan.']};
const JM={A:10,B:40,C:20},NO={A:'1 hingga 10',B:'11 hingga 20',C:'21 dan 22'};
const rasmi=s=>s.replace(/\bKau\b/g,'Anda').replace(/\bkau\b/g,'anda').replace(/\bKalau\b/g,'Jika').replace(/\bkalau\b/g,'jika');
const T=p=>(p.ulangan||p.o).map(String),padan=p=>p.j==='pd'&&p.l&&!p.ulangan&&!p.baris&&/^Padankan/.test(p.t),polos=s=>String(s).replace(/<[^>]+>/g,'').replace(/"/g,'');
const PEN=y=>`<svg class="kt-pen" viewBox="0 0 24 24" role="img" aria-label="${y?'Betul':'Salah'}"><path d="${y?'M3 13c2 2 4 5 5 8C10 13 15 6 22 2':'M4 4c5 5 10 10 16 16M20 3C15 9 9 15 4 21'}"/></svg>`;
const BULAT='<svg class="kt-bl" viewBox="0 0 40 40" aria-hidden="true"><path d="M27 5C14 1 3 9 4 21c1 11 12 16 22 13 10-3 13-14 8-22C30 5 20 3 12 8"/></svg>';
const arah=p=>p.j==='bs'?'Tandakan (✓) pada ruangan <b>Betul</b> atau <b>Salah</b>.':padan(p)?'Lukis garisan untuk memadankan jawapan.':p.j==='pd'&&!p.l?'Gunakan jawapan di dalam kotak.':p.j==='pd'?'Pilih jawapan daripada kotak dan tulis pada ruang yang disediakan.':'';

// bahagian menulis tanpa markah tiada dalam kertas sebenar, kecuali kalau dah dijawab dalam gaya game
const guna=(q,i)=>q.p.map((p,k)=>k).filter(k=>q.p[k].j!=='tb'||!K.kosong&&K.J[i]?.[k]);
let K=null; // {Q,J,s,semak,latihan,kosong,ubah,semakQ}
const jw=(i,k)=>K.kosong?null:K.J[i]?.[k],sm=i=>K.semak||!!K.s?.[i];
/* satu bahagian soalan */
function bhg(q,i,k){const p=q.p[k],j=jw(i,k),S=sm(i),b=S?Ujian.semakP.baris(p,j):null,D=S?'disabled':'',id=`data-s="${i}" data-k="${k}"`,banyak=q.p.length>1;let h='';
 const garis=(n,kelas='')=>{const v=j?.[n],t=v==null?'':T(p)[v];return`<button class="kt-ln ${kelas} ${t?'ada':''}" ${id} data-dst="${n}" ${D} aria-label="Ruang jawapan ${n+1}${t?': '+polos(t):', kosong'}"><span>${t||'&nbsp;'}</span></button>${b?PEN(b[n])+(b[n]?'':`<em class="kt-btl">${p.a[n]}</em>`):''}`};
 const bank=()=>`<div class="kt-bank">${T(p).map((x,n)=>{const g=!p.ulangan&&j?.includes(n);return`<button class="kt-tl ${g?'guna':''}" ${id} data-src="${n}" ${D||(g?'disabled':'')} aria-pressed="false">${x}</button>`}).join('')}</div>`;
 if(p.j==='pg')h=`<div class="kt-op ${p.o.some(x=>x.includes('frg'))?'gb':''}">${p.o.map((x,n)=>`<button ${id} data-o="${n}" aria-pressed="${j===n}" ${D}><b>${H4[n]}${j===n?BULAT:''}</b><span>${x}</span>${b&&(n===j||n===p.a)?PEN(n===p.a):''}</button>`).join('')}</div>`;
 if(p.j==='bs')h=`<table class="kt-bs"><tr><th>Pernyataan</th><th>Betul</th><th>Salah</th>${b?'<th class="kt-tp"></th>':''}</tr>${p.r.map((r,n)=>`<tr><td>${rasmi(r[0])}${b?`<em class="kt-btl">${rasmi(r[2])}</em>`:''}</td>${[true,false].map(v=>`<td class="${b&&r[1]===v?'kunci':''}"><button ${id} data-n="${n}" data-v="${+v}" aria-pressed="${j?.[n]===v}" aria-label="Pernyataan ${n+1}: ${v?'Betul':'Salah'}" ${D}>${j?.[n]===v?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 13c2 2 4 5 5 8C10 13 15 6 22 2"/></svg>':''}</button></td>`).join('')}${b?`<td class="kt-tp">${PEN(b[n])}</td>`:''}</tr>`).join('')}</table>`;
 if(p.j==='pd'){
  if(padan(p))h=`<div class="kt-pd" ${id}><div>${p.l.map((l,n)=>`<button data-kiri="${n}" ${id} ${D} aria-pressed="false" aria-label="${polos(l)||'Rajah '+(n+1)}${j?.[n]!=null?', dipadankan dengan '+polos(T(p)[j[n]]):''}"><span>${rasmi(l)}</span><i class="tk"></i></button>`).join('')}</div><div>${T(p).map((x,n)=>`<button data-kanan="${n}" ${id} ${D} aria-pressed="false"><i class="tk"></i><span>${x}</span></button>`).join('')}</div><svg class="kt-gr" aria-hidden="true"></svg></div>${b?.includes(false)?`<div class="kt-bt">${p.l.map((l,n)=>b[n]?'':`<p>${l} <span>→</span> ${p.a[n]}</p>`).join('')}</div>`:''}`;
  else if(p.l)h=bank()+`<div class="kt-is ${p.baris?'baris':''}">${p.l.map((l,n)=>`<div><span>${rasmi(l)}</span><span class="kt-jw">${garis(n)}</span></div>`).join('')}</div>`;
  else h=`<div class="kt-kod">${p.h.replace(/⟦(\d)⟧/g,(_,n)=>garis(+n,'dlm'))}</div>`+bank()}
 if(p.j==='is')h=`<div class="kt-is">${p.r.map((r,n)=>`<label><span>${rasmi(r.l)}</span><span class="kt-jw">${r.u==='ringgit'?'RM ':''}<input ${id} data-n="${n}" inputmode="numeric" autocomplete="off" maxlength="14" value="${esc(String(j?.[n]??''))}" ${D}>${r.u&&r.u!=='ringgit'?' '+r.u:''}${b?PEN(b[n])+(b[n]?'':`<em class="kt-btl">${r.bin?r.a[0]:fmt(r.a[0])}</em>`):''}</span></label>`).join('')}</div>`;
 if(p.j==='tb')h=`<textarea class="kt-tb" ${id} rows="4" maxlength="500" aria-label="Ruang jawapan" ${S?'readonly':''}>${esc(j||'')}</textarea>`;
 const n=b?b.filter(Boolean).length:0,a=arah(p);
 return`<div class="kt-p" data-bh="${i}.${k}">${banyak?`<b class="kt-hf">(${'abcdefgh'[k]})</b>`:''}<div><p class="kt-so">${rasmi(p.t)}${a?` <span>${a}</span>`:''}</p>${p.h&&!(p.j==='pd'&&!p.l)?`<div class="kt-ra">${p.h}</div>`:''}${h}${q.b==='A'?'':p.m?MK(p.m):'<p class="kt-mk">[Latihan menulis, tidak dikira markah]</p>'}${S?`<p class="kt-sb">${p.j==='tb'?`<b>Contoh jawapan:</b> ${rasmi(p.c)}`:`<b>${n} / ${p.m}</b> ${rasmi(p.w)}`}</p>`:K.latihan&&p.k?`<p class="kt-pt" hidden>${rasmi(p.k)}</p>`:''}</div></div>`}
const alat=(q,i)=>K.latihan&&!sm(i)?`<div class="kt-al np"><button data-pt="${i}">Petunjuk</button><button data-sk="${i}">Semak jawapan</button><span role="status"></span></div>`:'';
/* blok yang tidak boleh dipecahkan antara dua halaman */
function blok(q,i){const no=`<b class="kt-no">${i+1}</b>`,bdr=!K.kosong&&!K.semak&&K.ubah?`<button class="kt-fl np" data-fl="${i}" aria-pressed="${!!K.f?.[i]}" aria-label="Tanda soalan ${i+1}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 22V3h13l-3 5 3 5H5"/></svg></button>`:'';
 if(q.b!=='C')return[no+`<div>${q.p.map((_,k)=>bhg(q,i,k)).join('')}${alat(q,i)}</div>`+bdr];
 return[no+`<div><p class="kt-so"><b>${q.tajuk}</b></p><p class="kt-so">${rasmi(q.t||'')}</p>${q.h?`<div class="kt-ra">${q.h}</div>`:''}</div>`+bdr,...guna(q,i).map((k,n,L)=>`<b class="kt-no"></b><div>${bhg(q,i,k)}${n===L.length-1?alat(q,i):''}</div>`)]}
const kepala=b=>`<div class="kt-bg"><h2>Bahagian ${b}</h2><p>[${JM[b]} markah]</p><p>Soalan ${NO[b]}. ${KET[b].join(' ')}</p></div>`;
const muka=(o,n)=>{const m=o.markah,dp=v=>`<td>${m?`<em>${v}</em>`:''}</td>`,B=o.Q.map((q,i)=>[q,i]).filter(([q])=>q.b!=='A'),th=new Date(o.tarikh||Date.now()).getFullYear();
 return`<div class="kt-at"><b>Latihan</b><p>Asas Sains Komputer<br>Tingkatan 1<br>${th}<br>${o.latihan?'Tanpa had masa':'1 jam 30 minit'}</p></div>
 <div class="kt-tj"><p>Latihan EduGames</p><h1>Ujian Akhir Sesi Akademik ${th}</h1><h2>Asas Sains Komputer</h2><h2>Tingkatan 1</h2><p>${o.latihan?'Latihan tanpa had masa':'Satu jam tiga puluh minit'}</p></div>
 <p class="kt-jb">Jangan buka kertas soalan ini sehingga diberitahu</p>
 <table class="kt-nm"><tr><th>Nama</th><td>${esc(o.nama||'')}</td></tr><tr><th>Tingkatan</th><td></td></tr></table>
 <div class="kt-ar"><div><h3>Arahan</h3><ol><li>Tulis <b>nama</b> dan <b>tingkatan</b> anda pada petak yang disediakan.</li><li>Kertas soalan ini mengandungi tiga bahagian: <b>Bahagian A</b>, <b>Bahagian B</b> dan <b>Bahagian C</b>.</li><li>Jawab <b>semua</b> soalan.</li><li>Tulis jawapan pada ruang yang disediakan dalam kertas soalan ini.</li><li>Jika anda hendak menukar jawapan, padamkan jawapan yang telah dibuat. Kemudian tulis jawapan yang baharu.</li><li>Markah bagi setiap soalan ditunjukkan dalam kurungan.</li></ol>
 ${o.ubah?'<div class="kt-cr np"><b>Menjawab di skrin</b><p>Tekan huruf untuk membulatkannya. Tekan perkataan dalam kotak, kemudian garisan jawapan. Untuk padanan, tekan kiri kemudian kanan, atau seret.</p></div>':''}</div>
 <table class="kt-pm"><tr><th colspan="4">Untuk Kegunaan Pemeriksa</th></tr><tr><th>Bahagian</th><th>Soalan</th><th>Markah penuh</th><th>Markah diperoleh</th></tr><tr><td>A</td><td>1 – 10</td><td>10</td>${dp(m?.A)}</tr>${B.map(([q,i])=>`<tr>${q.no===1?`<td rowspan="${q.b==='B'?10:2}">${q.b}</td>`:''}<td>${i+1}</td><td>${q.m}</td>${dp(m?.Q[i])}</tr>`).join('')}<tr><th colspan="2">Jumlah</th><th>70</th>${dp(m?.J)}</tr></table></div>
 <p class="kt-bc">Kertas soalan ini mengandungi ${n} halaman bercetak.<br>Soalan ditulis khas untuk EduGames. Ini bukan kertas rasmi KPM.</p>`};
/* skema jawapan untuk salinan bercetak */
const skema=(q,i)=>{const s=p=>p.j==='pg'?`<b>${H4[p.a]}</b>${q.b==='A'?'':' '+p.o[p.a]}`:p.j==='bs'?p.r.map((r,n)=>`${n+1}. ${r[1]?'Betul':'Salah'}`).join(', '):p.j==='pd'?(p.l?p.l.map((l,n)=>`<span class="kt-ps">${rasmi(l)} → <b>${p.a[n]}</b></span>`).join(''):p.a.map((a,n)=>`${n+1}. <b>${a}</b>`).join(', ')):p.j==='is'?p.r.map(r=>`<span class="kt-ps">${rasmi(r.l)}: <b>${r.u==='ringgit'?'RM':''}${r.a[0]}${r.u&&r.u!=='ringgit'?' '+r.u:''}</b></span>`).join(''):`Contoh: ${rasmi(p.c)}`;return`<b class="kt-no">${i+1}</b><div>${q.p.filter(p=>p.j!=='tb').map((p,k)=>`<p>${q.p.length>1?`(${'abcdefgh'[k]}) `:''}${q.b!=='A'?`[${p.m}] `:''}${s(p)}</p>`).join('')}</div>`};

/* bahagikan blok kepada halaman A4. Ukuran dibuat pada lebar kertas sebenar, jadi susunan sama pada skrin dan cetakan */
async function lukis(tempat,o){K=o;try{await Promise.all([document.fonts.load('700 20px Grandstander'),document.fonts.load('900 20px Grandstander')])}catch{}
 const B=[];let bb='';o.Q.forEach((q,i)=>{const L=blok(q,i);L.forEach((h,n)=>{const baru=q.b!==bb||q.b==='C'&&!n;B.push({h:(q.b!==bb?kepala(q.b):'')+`<div class="kt-s" data-q="${i}" data-n="${n}">${h}</div>`,baru});bb=q.b})});
 if(o.skema){const G=o.Q.map((q,i)=>[q,i]);B.push({baru:1,sk:1,h:`<div class="kt-bg"><h2>Skema jawapan</h2><p>Simpan halaman ini. Jangan beri bersama kertas soalan.</p></div><div class="kt-ska">${G.filter(([q])=>q.b==='A').map(([q,i])=>`<div class="kt-s">${skema(q,i)}</div>`).join('')}</div>`});G.filter(([q])=>q.b!=='A').forEach(([q,i])=>B.push({sk:1,h:`<div class="kt-s sk">${skema(q,i)}</div>`}))}
 const U=document.createElement('div');U.className='kt ukur';U.innerHTML=`<section class="kt-m"><div class="kt-dl">${B.map(b=>`<div class="kt-u">${b.h}</div>`).join('')}</div></section>`;document.body.append(U);const R=[...U.querySelectorAll('.kt-u')].map(e=>e.offsetHeight);U.remove();
 const P=[];let t=1e9;B.forEach((b,n)=>{if(b.baru||t+R[n]>ISI){P.push([]);t=0}P.at(-1).push(b);t+=R[n]});
 const nS=P.filter(p=>!p[0].sk).length+1;
 const kaki=(n,akhir,sk)=>`<footer><span>Latihan EduGames</span><b>${n}</b><span>${sk?'Skema jawapan':akhir?'':'Lihat halaman sebelah'}</span></footer>`;
 tempat.innerHTML=`<div class="kt ${K.semak?'tanda':''}"><section class="kt-m muka" data-m="1"><div class="kt-dl">${muka(o,nS)}</div>${kaki(1,false)}</section>${P.map((p,n)=>{const sk=!!p[0].sk,ak=n+2===nS;return`<section class="kt-m" data-m="${n+2}"><div class="kt-dl">${p.map(b=>b.h).join('')}${ak?'<p class="kt-tm">Kertas soalan tamat</p>':''}</div>${kaki(n+2,ak,sk)}</section>`}).join('')}</div>`;
 const akar=tempat.firstChild;garisSemua(akar);if(o.ubah&&!o.semak)ikat(akar);return{halaman:P.length+1,akar}}

/* garisan padanan */
function garisan(w){const s=w.querySelector('.kt-gr'),i=+w.dataset.s,k=+w.dataset.k,p=K.Q[i].p[k],j=jw(i,k),r=w.getBoundingClientRect(),z=r.width/w.offsetWidth||1,ti=e=>{const a=e.querySelector('.tk').getBoundingClientRect();return[(a.left+a.width/2-r.left)/z,(a.top+a.height/2-r.top)/z]},ki=n=>ti(w.querySelector(`[data-kiri="${n}"]`)),ka=n=>ti(w.querySelector(`[data-kanan="${n}"]`));if(!r.width)return;
 const L=(a,b,c)=>`<path class="${c}" d="M${a} Q${(a[0]+b[0])/2} ${(a[1]+b[1])/2+4} ${b}"/>`;let h='';s.setAttribute('viewBox',`0 0 ${w.offsetWidth} ${w.offsetHeight}`);
 p.l.forEach((_,n)=>{const v=j?.[n],y=v!=null&&T(p)[v]===p.a[n];if(v!=null)h+=L(ki(n),ka(v),'');if(sm(i)&&!y){{const a=ki(n),x=a[0]-1,q=a[1];h+=`<path class="m" d="M${x-7} ${q-7}l14 14M${x+7} ${q-7}l-14 14"/>`}}});s.innerHTML=h}
const garisSemua=a=>a.querySelectorAll('.kt-pd').forEach(garisan);
let tg=0;const semulaGaris=()=>{clearTimeout(tg);tg=setTimeout(()=>document.querySelectorAll('#ujian .kt-pd').forEach(garisan),60)};addEventListener('resize',semulaGaris);addEventListener('beforeprint',()=>document.querySelectorAll('#ujian .kt-pd').forEach(garisan));

/* jawapan: tekan sumber kemudian sasaran, atau seret */
function ikat(akar){let pilih=null,g=null;const el=(i,k)=>akar.querySelector(`[data-bh="${i}.${k}"]`);
 const ulang=(i,k,f)=>{const w=el(i,k),pt=w.querySelector('.kt-pt')?.hidden===false;w.outerHTML=bhg(K.Q[i],i,k);const n=el(i,k);if(pt)n.querySelector('.kt-pt').hidden=false;n.querySelectorAll('.kt-pd').forEach(garisan);if(f)n.querySelector(f)?.focus({preventScroll:true});K.ubah(i)};
 const A=(i,k)=>K.J[i][k]??=K.Q[i].p[k].j==='pd'?K.Q[i].p[k].a.map(()=>null):[];
 const batal=()=>{akar.querySelectorAll('.sel').forEach(e=>{e.classList.remove('sel');e.setAttribute('aria-pressed','false')});pilih=null};
 const tanda=e=>{const s=pilih===e;batal();if(!s){pilih=e;e.classList.add('sel');e.setAttribute('aria-pressed','true')}};
 const sama=(a,b)=>a.dataset.s===b.dataset.s&&a.dataset.k===b.dataset.k;
 const sasar=(a,e)=>e&&!e.disabled&&sama(a,e)&&(a.dataset.src!=null&&e.dataset.dst!=null||a.dataset.kiri!=null&&e.dataset.kanan!=null||a.dataset.kanan!=null&&e.dataset.kiri!=null);
 const letak=(a,e)=>{const i=+a.dataset.s,k=+a.dataset.k,J=A(i,k);tick(1);if(a.dataset.src!=null)J[+e.dataset.dst]=+a.dataset.src;else{const n=+(a.dataset.kiri??e.dataset.kiri),v=+(a.dataset.kanan??e.dataset.kanan);J.forEach((x,m)=>{if(x===v)J[m]=null});J[n]=v}pilih=null;ulang(i,k,e.dataset.dst!=null?`[data-dst="${e.dataset.dst}"]`:`[data-kiri="${e.dataset.kiri??a.dataset.kiri}"]`)};
 let baruSeret=false;
 akar.onclick=x=>{if(baruSeret){baruSeret=false;return}const e=x.target.closest('button');if(!e||e.disabled)return;const d=e.dataset,i=+d.s,k=+d.k;
  if(d.o!=null){K.J[i][k]=K.J[i][k]===+d.o?null:+d.o;tick(1);return ulang(i,k,`[data-o="${d.o}"]`)}
  if(d.v!=null){const J=A(i,k),v=!!+d.v;J[+d.n]=J[+d.n]===v?null:v;tick(1);return ulang(i,k,`[data-n="${d.n}"][data-v="${d.v}"]`)}
  if(d.fl!=null){const y=K.bendera(+d.fl);e.setAttribute('aria-pressed',y);return}
  if(d.pt!=null){akar.querySelectorAll(`[data-q="${d.pt}"] .kt-pt`).forEach(p=>p.hidden=false);e.hidden=true;return tick(1)}
  if(d.sk!=null)return K.semakQ(+d.sk,e);
  if(pilih&&sasar(pilih,e))return letak(pilih,e);
  if(d.dst!=null){if(pilih)return toast('Perkataan itu untuk soalan lain.');const J=A(i,k);if(J[+d.dst]==null)return toast('Tekan satu jawapan dalam kotak dahulu.');J[+d.dst]=null;tick(1);return ulang(i,k,`[data-dst="${d.dst}"]`)}
  if(d.kiri!=null&&pilih===e){const J=A(i,k);if(J[+d.kiri]!=null){J[+d.kiri]=null;pilih=null;return ulang(i,k,`[data-kiri="${d.kiri}"]`)}}
  if(d.src!=null||d.kiri!=null||d.kanan!=null)tanda(e)};
 akar.oninput=x=>{const e=x.target,d=e.dataset;if(d.s==null)return;const i=+d.s,k=+d.k;if(e.tagName==='TEXTAREA')K.J[i][k]=e.value;else A(i,k)[+d.n]=e.value;K.ubah(i,true)};
 akar.onkeydown=x=>{if(x.key==='Enter'&&x.target.tagName==='INPUT'){const L=[...akar.querySelectorAll('.kt-is input:not(:disabled)')];L[L.indexOf(x.target)+1]?.focus()}if(x.key==='Escape')batal()};
 akar.onpointerdown=x=>{baruSeret=false;const e=x.target.closest('[data-src],[data-kiri],[data-kanan]');if(!e||e.disabled||x.button||x.pointerType!=='mouse'&&e.dataset.src==null&&!x.target.closest('.tk'))return;g={e,x:x.clientX,y:x.clientY,h:null,id:x.pointerId}};
 const bawah=x=>{const e=document.elementFromPoint(x.clientX,x.clientY)?.closest('button');return e&&g&&sasar(g.e,e)?e:null};
 akar.onpointermove=x=>{if(!g||x.pointerId!==g.id)return;if(!g.h){if(Math.hypot(x.clientX-g.x,x.clientY-g.y)<7)return;akar.setPointerCapture(g.id);batal();if(g.e.dataset.src!=null){g.h=g.e.cloneNode(true);g.h.className='kt-tl kt-hantu';document.body.append(g.h)}else{const s=g.e.closest('.kt-pd').querySelector('.kt-gr'),r=s.getBoundingClientRect(),a=g.e.querySelector('.tk').getBoundingClientRect();g.r=r;g.a=[a.left+a.width/2-r.left,a.top+a.height/2-r.top];g.h=document.createElementNS('http://www.w3.org/2000/svg','path');s.append(g.h)}}
  if(g.a)g.h.setAttribute('d',`M${g.a}L${x.clientX-g.r.left} ${x.clientY-g.r.top}`);else{g.h.style.left=x.clientX+'px';g.h.style.top=x.clientY+'px'}
  const o=bawah(x);akar.querySelectorAll('.over').forEach(e=>e!==o&&e.classList.remove('over'));o?.classList.add('over')};
 const habis=x=>{if(!g||x.pointerId!==g.id)return;const o=g.h&&x.type==='pointerup'?bawah(x):null,a=g.e;if(g.h){g.h.remove();baruSeret=true;setTimeout(()=>baruSeret=false,60)}g=null;akar.querySelectorAll('.over').forEach(e=>e.classList.remove('over'));if(o)letak(a,o)};akar.onpointerup=akar.onpointercancel=habis}
// lukis semula satu soalan selepas disemak
const segarQ=(akar,i)=>{const L=blok(K.Q[i],i);akar.querySelectorAll(`[data-q="${i}"]`).forEach(e=>{e.innerHTML=L[+e.dataset.n];e.querySelectorAll('.kt-pd').forEach(garisan)})};
return{lukis,segarQ}})();
