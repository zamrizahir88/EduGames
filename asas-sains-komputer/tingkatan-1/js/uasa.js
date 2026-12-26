// Dewan Ujian: latihan gaya UASA. Mod latihan dan mod peperiksaan, keputusan, semakan dan sijil.
// Kertas yang sedang dijawab disimpan dalam me.u pada peranti ini. Rekod terbaik masuk ke me.L.U1 dan ikut ke awan.
const Ujian=(()=>{
const TEMPOH=90*60e3,LULUS=35,JUMLAH=70,HB=['Bab 1','Bab 2','Bab 3','Bab 4'],NB=['Pemikiran komputasional','Perwakilan data','Algoritma','Kod arahan'];
const NS={A:'Pilih satu jawapan',B:'Padan, isi dan susun',C:'Selesaikan masalah'};
const RUPA={game:'<svg viewBox="0 0 92 70" aria-hidden="true"><rect width="92" height="70" rx="9" fill="#e9ebf6"/><path d="M0 9a9 9 0 019-9h74a9 9 0 019 9v4H0z" fill="#2a1f55"/><rect x="12" y="21" width="68" height="38" rx="6" fill="#fff"/><path d="M19 29h34" stroke="#2a1f55" stroke-width="4" stroke-linecap="round"/><rect x="19" y="36" width="54" height="7" rx="3.500" fill="#cfd4f5"/><rect x="19" y="47" width="54" height="7" rx="3.500" fill="#2f3a9e"/></svg>',asli:'<svg viewBox="0 0 92 70" aria-hidden="true"><rect width="92" height="70" rx="9" fill="#c9ccd8"/><path d="M22 6h48v64H22z" fill="#fff"/><path d="M34 14h24M29 24h34M29 31h28M35 40h22M35 47h18M35 54h24" stroke="#222" stroke-width="2.500"/><path d="M29 40h1M29 47h1M29 54h1" stroke="#222" stroke-width="3"/><ellipse cx="29.500" cy="47" rx="5" ry="4.500" fill="none" stroke="#1a3fb0" stroke-width="2"/></svg>'};
const E=()=>$('#ujian');let hal='',tik=0,tulisN=0,amaran=0,baruSiap=false;
const u=()=>me.u,exam=()=>u().mod==='p',simpan=()=>{clearTimeout(tulisN);tulisN=0;tulis()},kejap=()=>{clearTimeout(tulisN);tulisN=setTimeout(simpan,300)};
addEventListener('pagehide',()=>tulisN&&simpan());
const ada=()=>me?.u&&!me.u.siap,tarikh=t=>new Date(t).toLocaleDateString('ms-MY',{day:'numeric',month:'long',year:'numeric'});
const jam=ms=>{const s=Math.max(0,Math.ceil(ms/1000)),m=Math.floor(s/60);return`${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`};
// paparan kertas: gaya game atau kertas UASA sebenar. Pilihan diingat bagi setiap pemain
const asli=()=>me.ug==='asli',noS=i=>asli()?`${i+1}`:`${u().Q[i].b}${u().Q[i].no}`;
const saiz=h=>{let e=$('#uj-pg');if(!e){e=document.createElement('style');e.id='uj-pg';document.head.append(e)}e.textContent=`@page{size:A4 ${h?'landscape':'portrait'};margin:0}`};
const nl=les=>les.replace(/[ab]$/,'');

/* ---------- semak jawapan ---------- */
const jubin=p=>(p.ulangan||p.o).map(String);
const kemas=v=>String(v??'').trim().replace(/[\s,]/g,'').replace(/^rm/i,'').replace(/(bit|bait|kb|mb|gb|km|bps|kbps|piksel|minit|ringgit|%|°)$/i,'');
const samaIs=(r,v)=>{v=kemas(v);if(!v)return false;if(r.bin)return/^[01]+$/.test(v)&&r.a.some(a=>strip0(v)===strip0(a));return/^\d+(\.\d+)?$/.test(v)&&r.a.some(a=>+v===+a)};
const baris=(p,j)=>p.j==='pg'?[j===p.a]:p.j==='bs'?p.r.map((r,i)=>j?.[i]===r[1]):p.j==='pd'?p.a.map((a,i)=>j?.[i]!=null&&jubin(p)[j[i]]===a):p.j==='is'?p.r.map((r,i)=>samaIs(r,j?.[i])):[];
const markahP=(p,j)=>baris(p,j).filter(Boolean).length;
const isiP=(p,j)=>{if(p.j==='tb')return null;if(p.j==='pg')return j==null?0:1;const n=p.m,k=Array.from({length:n},(_,i)=>j?.[i]).filter(x=>x!=null&&String(x).trim()!=='').length;return k/n};
const J=(q,p)=>u().J[q]?.[p],isiQ=i=>{const L=u().Q[i].p.map((p,k)=>isiP(p,J(i,k))).filter(x=>x!==null);return L.reduce((a,b)=>a+b,0)/L.length};
const markahQ=i=>u().Q[i].p.reduce((s,p,k)=>s+markahP(p,J(i,k)),0);
const jum=f=>u().Q.reduce((s,q,i)=>{if(f&&!f(q))return s;s[0]+=markahQ(i);s[1]+=q.m;return s},[0,0]);

/* ---------- lukis satu bahagian soalan ---------- */
const TANDA=y=>`<svg class="uj-t" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${y?'Betul':'Salah'}"><path d="${y?'M4 13l5 5L20 6':'M6 6l12 12M18 6L6 18'}"/></svg>`;
const SEB='<svg class="uj-t" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" role="img" aria-label="Sebahagian betul"><path d="M5 12h14"/></svg>';
function bahagian(q,i,k,o={}){const p=q.p[k],j=J(i,k),b=o.semak?baris(p,j):null,kunci=o.semak?'disabled':'',banyak=q.p.length>1;let h='';
 const kepala=`<div class="uj-pt">${banyak?`<b class="uj-h">(${'abcdefgh'[k]})</b>`:''}<div><span class="uj-so">${p.t}</span> ${banyak?`<small class="uj-mk ${p.m?'':'pj'}">[${p.m?p.m+' markah':'latihan menulis, tidak dikira markah'}]</small>`:''}</div></div>`;
 if(p.j==='pg'){const gambar=p.o.some(x=>x.includes('frg'));h=`<div class="uj-op ${gambar?'gb':(n=>n<9?'pendek pdk':n<16?'pendek':'')(Math.max(...p.o.map(x=>x.replace(/<[^>]+>/g,'').replace(/&\w+;/g,'<').length)))}">${p.o.map((x,n)=>`<button class="uj-o ${b?(n===p.a?'y':n===j?'n':''):''}" data-k="${k}" data-o="${n}" aria-pressed="${j===n}" ${kunci}><b>${'ABCD'[n]}</b><span>${x}</span>${b&&(n===p.a||n===j)?TANDA(n===p.a):''}</button>`).join('')}</div>`}
 if(p.j==='bs')h=`<div class="uj-bs">${p.r.map((r,n)=>`<div class="${b?(b[n]?'y':'n'):''}"><span>${r[0]}${b?`<small>${r[2]}</small>`:''}</span><div role="group" aria-label="Pernyataan ${n+1}">${[true,false].map(v=>`<button data-k="${k}" data-n="${n}" data-v="${+v}" aria-pressed="${j?.[n]===v}" class="${b&&r[1]===v?'betul':''}" ${kunci}>${v?'Betul':'Salah'}</button>`).join('')}</div></div>`).join('')}</div>`;
 if(p.j==='pd'){const T=jubin(p),slot=n=>{const v=j?.[n],t=v==null?'':T[v];return`<button class="slot ${v==null?'':'full'} ${b?(b[n]?'y':'n'):''}" data-i="${k*100+n}" aria-label="Kotak ${n+1}${t?': '+t.replace(/<[^>]+>/g,'').replace(/"/g,''):', kosong'}" ${kunci}>${b&&!b[n]?`${t?`<s>${t}</s>`:''}<em>${p.a[n]}</em>`:t}</button>`};
  h=p.l?`<div class="uj-pd ${p.baris?'baris':''}">${p.l.map((l,n)=>`<div><span>${l}</span>${slot(n)}</div>`).join('')}</div>`:'';
  if(!o.semak)h+=`<div class="uj-tr">${T.map((x,n)=>!p.ulangan&&j?.includes(n)?'':`<button class="tile" data-t="${k*100+n}">${x}</button>`).join('')||'<small>Semua kotak dah diisi. Tekan kotak untuk keluarkan jawapan.</small>'}</div>`;
  if(!p.l)return bungkus(kepala+`<div class="uj-kod">${p.h.replace(/⟦(\d)⟧/g,(_,n)=>slot(+n).replace('class="slot','class="slot dlm'))}</div>`+h)}
 if(p.j==='is')h=`<div class="uj-is">${p.r.map((r,n)=>`<label class="${b?(b[n]?'y':'n'):''}"><span>${r.l}</span><span class="uj-in">${r.u==='ringgit'?'<i>RM</i>':''}<input data-k="${k}" data-n="${n}" inputmode="numeric" autocomplete="off" maxlength="14" value="${esc(String(j?.[n]??''))}" ${kunci}>${r.u&&r.u!=='ringgit'?`<i>${r.u}</i>`:''}</span>${b&&!b[n]?`<em>Jawapan: ${r.bin?r.a[0]:fmt(r.a[0])}</em>`:''}</label>`).join('')}</div>`;
 if(p.j==='tb')h=`<textarea class="uj-tb" data-k="${k}" rows="3" maxlength="500" aria-label="Jawapan kau" ${o.semak?'readonly':''}>${esc(j||'')}</textarea>`;
 return bungkus(kepala+(p.h?`<div class="uj-ra">${p.h}</div>`:'')+h);
 function bungkus(x){const d=b?b.filter(Boolean).length:0;return`<div class="uj-p" data-bhg="${k}">${x}${o.semak?p.j==='tb'?`<div class="uj-w"><b>Contoh jawapan</b> ${p.c} <span>Bandingkan dengan jawapan kau. Ayat boleh berbeza kalau maksudnya sama.</span></div>`:`<div class="uj-w ${d===p.m?'y':d?'':'n'}"><b>${d} / ${p.m} markah</b> ${p.w}</div>`:o.petunjuk&&p.k?`<div class="uj-pk"><button data-pk="${k}">Petunjuk</button><p hidden>${p.k}</p></div>`:''}</div>`}}
const badan=(q,i,o)=>`${q.b==='C'?`<h3>${q.tajuk}</h3>`:''}<div class="${q.h?'uj-dua':''}">${q.t?`<div class="uj-ce"><p>${q.t}</p>${q.h||''}</div>`:''}<div>${q.p.map((_,k)=>bahagian(q,i,k,o)).join('')}</div></div>`;

/* ---------- halaman mula ---------- */
const siapBab=()=>Object.keys(Peta.BAB).filter(b=>Peta.BAB[b].every(z=>z.ids.every(id=>me.L[id]?.done))).map(Number);
const layak=()=>!!me.L.U1?.done&&siapBab().length===4;
function mula(){hal='mula';tutupJam();kelas();const L=me.L.U1,sb=siapBab(),buang=!!ada();
 E().innerHTML=`<div class="uj-m"><header>${kelip()}<div><h1>Dewan Ujian</h1><p>Latihan gaya UASA untuk Asas Sains Komputer Tingkatan 1. Setiap kertas soalannya baharu.</p></div></header>
 ${ada()?`<div class="uj-sb"><div><strong>${exam()?'Peperiksaan kau belum habis':'Latihan kau belum habis'}</strong><span>${u().Q.filter((_,i)=>isiQ(i)===1).length} daripada 22 soalan dah dijawab.${exam()?` Baki masa <b id="uj-bk">${jam(u().tamat-Date.now())}</b>, dan masa masih berjalan.`:''}</span></div><button class="btn go" id="uj-sambung">Sambung</button></div>`:''}
 <fieldset class="uj-gy"><legend>Pilih rupa kertas</legend>${[['game','Gaya game','Satu soalan pada satu masa'],['asli','Kertas UASA','Helaian A4 seperti di sekolah']].map(([v,t,k])=>`<label><input type="radio" name="uj-gy" value="${v}" ${(asli()?'asli':'game')===v?'checked':''}>${RUPA[v]}<span><b>${t}</b><small>${k}</small></span></label>`).join('')}</fieldset>
 <div class="uj-md"><div><h2>Latihan</h2><ul><li>Tiada had masa</li><li>Ada petunjuk untuk setiap soalan</li><li>Jawapan dan sebab keluar terus</li></ul><button class="btn ${buang?'alt':'go'}" data-mod="l">Mula latihan</button></div>
 <div><h2>Peperiksaan sebenar</h2><ul><li>1 jam 30 minit, masa tidak boleh dihentikan</li><li>Tiada petunjuk</li><li>Markah keluar selepas kertas dihantar</li></ul><button class="btn ${buang?'alt':'go'}" data-mod="p">Mula peperiksaan</button></div></div>
 <div id="uj-sah" aria-live="polite"></div>
 <table class="uj-f"><caption>Format kertas</caption><tr><th>Bahagian</th><th>Soalan</th><th>Markah</th></tr><tr><td>A. ${NS.A}</td><td>10</td><td>10</td></tr><tr><td>B. ${NS.B}</td><td>10</td><td>40</td></tr><tr><td>C. ${NS.C}</td><td>2</td><td>20</td></tr><tr><td>Jumlah</td><td>22</td><td>70</td></tr></table>
 <div class="uj-rk"><h2>Jawab di atas kertas</h2><p>Cetak satu kertas baharu, siap dengan skema jawapan pada halaman berasingan.</p><div class="row"><button class="btn alt" id="uj-ct">Sediakan kertas cetak</button></div></div>
 <div class="uj-rk"><h2>Sijil</h2><p>Lengkapkan kedua-duanya untuk dapat sijil dengan nama kau.</p><ul><li class="${sb.length===4?'y':''}">${TANDA(sb.length===4)}<span>Siapkan semua khemah dan cabaran dalam empat bab. <b>${sb.length} / 4 bab</b></span></li><li class="${L?.done?'y':''}">${TANDA(!!L?.done)}<span>Dapat sekurang-kurangnya ${LULUS} daripada ${JUMLAH} markah dalam Peperiksaan sebenar. <b>${L?.got.some(x=>x[0]==='r')?`Terbaik ${L.st} / ${JUMLAH}`:'Belum cuba'}</b></span></li></ul><div class="row">${layak()?'<button class="btn go" id="uj-sj">Lihat sijil</button>':''}${me.u?.siap?'<button class="btn alt" id="uj-lp">Keputusan terakhir</button>':''}</div></div>
 <p class="uj-nt">Format ikut kertas UASA. Soalannya ditulis khas untuk EduGames, bukan soalan sebenar KPM.</p></div>`;
 $$('[data-mod]',E()).forEach(b=>b.onclick=()=>{if(!ada())return baharu(b.dataset.mod);$('#uj-sah').innerHTML=`<div class="uj-sb"><div><strong>Buang kertas yang belum habis?</strong><span>Jawapan dalam kertas tu akan hilang.</span></div><div class="row"><button class="btn go" id="uj-ya">Buang dan mula baharu</button><button class="btn alt" id="uj-tk">Simpan</button></div></div>`;$('#uj-ya').onclick=()=>baharu(b.dataset.mod);$('#uj-tk').onclick=()=>{$('#uj-sah').innerHTML='';b.focus()};$('#uj-ya').scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});$('#uj-ya').focus({preventScroll:true})});
 if($('#uj-sambung'))$('#uj-sambung').onclick=()=>kertas(u().i);if($('#uj-sj'))$('#uj-sj').onclick=sijil;if($('#uj-lp'))$('#uj-lp').onclick=hasil;
 $$('[name=uj-gy]',E()).forEach(r=>r.onchange=()=>{me.ug=r.value;simpan();tick(1)});$('#uj-ct').onclick=cetak;
 if(ada()&&exam())mulaJam();lagu()}
function baharu(mod){const Q=SoalanUASA.kertas(me.ue||[]),t=Date.now();me.ue=[...Q.map(q=>q.id),...(me.ue||[])].slice(0,44);me.u={mod,Q,J:Q.map(q=>q.p.map(()=>null)),i:0,f:[],s:[],mula:t,tamat:mod==='p'?t+TEMPOH:0,siap:0};amaran=0;simpan();beep(523,784);kertas(0)}

/* ---------- masa ---------- */
const tutupJam=()=>{clearInterval(tik);tik=0};
function mulaJam(){tutupJam();const f=()=>{if(!ada()||!exam())return tutupJam();const b=u().tamat-Date.now();if(b<=0)return hantar(true);const e=$('#uj-jam')||$('#uj-bk');if(e)e.textContent=jam(b);$('.uj-jm')?.classList.toggle('dekat',b<600e3);
  const a=b<300e3?2:b<600e3?1:0;if(a>amaran&&hal!=='mula'){toast(a===2?'Tinggal 5 minit. Semak soalan yang kosong.':'Tinggal 10 minit.')}amaran=Math.max(amaran,a)};f();if(ada())tik=setInterval(f,1000)}

/* ---------- kertas ---------- */
const kelas=()=>document.body.classList.toggle('kertas',['kertas','semak','tanda','cetak'].includes(hal));
const keadaan=i=>{const s=u().s[i];if(s){const m=markahQ(i);return m===u().Q[i].m?'y':m?'sb':'n'}const d=isiQ(i);return d===1?'siap':d>0?'sb':''};
const NK={y:'betul',n:'salah',siap:'dah dijawab',sb:'belum lengkap','':'belum dijawab'};
const petaS=()=>['A','B','C'].map(b=>`<div><b>Bahagian ${b}</b><div>${u().Q.map((q,i)=>q.b!==b?'':`<button data-q="${i}" class="${keadaan(i)} ${u().f[i]?'fl':''}" ${i===u().i&&hal==='kertas'?'aria-current="step"':''} aria-label="Soalan ${noS(i)}, ${u().s[i]&&keadaan(i)==='sb'?'separuh betul':NK[keadaan(i)]}${u().f[i]?', ditanda':''}">${asli()?i+1:q.no}</button>`).join('')}</div></div>`).join('');
const atas=t=>`<div class="uj-atas"><button id="uj-kl" aria-label="Keluar dari kertas">${ic('<path d="M14 5l-7 7 7 7"/>')}<span>Keluar</span></button><strong>${t}</strong>${exam()?`<span class="uj-jm" role="timer" aria-label="Baki masa">${ic('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>')}<b id="uj-jam">${jam(u().tamat-Date.now())}</b></span>`:'<span class="uj-jm">Latihan</span>'}</div>`;
const keluar=()=>{simpan();lepasSkrol();mula();scrollTo(0,0)};
const tukar=()=>`<button class="btn alt" id="uj-tg">${asli()?'Tukar ke gaya game':'Tukar ke kertas UASA'}</button>`,ikatTukar=()=>$('#uj-tg').onclick=()=>{me.ug=asli()?'game':'asli';simpan();hal='';kertas(u().i)};
function kertas(i,gerak=true){if(asli())return kertasAsli(i);hal='kertas';u().i=i;simpan();kelas();const q=u().Q[i],L=u().Q.length,semak=!!u().s[i],lat=!exam();
 E().innerHTML=`${atas(`Bahagian ${q.b}`)}<div class="uj-k"><aside class="uj-ps" id="uj-ps">${petaS()}${tukar()}<button class="btn alt" id="uj-hb">${lat?'Tamatkan latihan':'Semak dan hantar'}</button></aside>
 <article class="uj-q" tabindex="-1" aria-label="Soalan ${q.b}${q.no}"><div class="uj-qk"><h2>Soalan ${q.no}</h2><span>${NS[q.b]}, ${q.m} markah</span></div>${badan(q,i,{semak,petunjuk:lat})}<div id="uj-sm">${lat&&!semak?'<button class="btn go" id="uj-ck">Semak jawapan</button><p role="status"></p>':''}</div></article></div>
 <div class="uj-bw"><button class="btn alt" id="uj-bl" ${i?'':'disabled'}>Sebelum</button><button class="uj-fl" id="uj-fl" aria-pressed="${!!u().f[i]}">${ic('<path d="M5 22V3h13l-3 5 3 5H5"/>')}<span>Tanda</span></button><button class="uj-sn" id="uj-sn" aria-expanded="false">${q.b}${q.no}<small>Senarai</small></button><button class="btn go" id="uj-nx">${i<L-1?'Seterusnya':lat?'Tamat':'Semak'}</button></div>`;
 sambung(i);if(gerak){scrollTo(0,0);$('.uj-q').focus({preventScroll:true})}
 ikatTukar();$('#uj-kl').onclick=keluar;$('#uj-bl').onclick=()=>kertas(i-1);$('#uj-nx').onclick=()=>i<L-1?kertas(i+1):semakan();$('#uj-hb').onclick=semakan;
 $('#uj-fl').onclick=()=>{u().f[i]=!u().f[i];tick(u().f[i]);simpan();$('#uj-fl').setAttribute('aria-pressed',u().f[i]);segar()};
 $('#uj-sn').onclick=()=>{const b=$('#uj-ps').classList.toggle('buka');$('#uj-sn').setAttribute('aria-expanded',b)};
 if($('#uj-ck')){let sekali=false;$('#uj-ck').onclick=()=>{const d=isiQ(i),n=$('#uj-sm p');if(!d)return n.textContent='Jawab dahulu, baru boleh semak. Tekan Petunjuk kalau perlukan bantuan.';if(d<1&&!sekali){sekali=true;return n.textContent='Ada bahagian yang belum dijawab. Tekan sekali lagi kalau mahu semak juga.'}
  u().s[i]=1;const m=markahQ(i),penuh=m===q.m,y=scrollY;penuh?yay():m?beep(523,659):oops();kertas(i,false);scrollTo(0,y);if(penuh)sparks($('.uj-w'));$('.uj-w')?.scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'})}}
 if(!tik&&exam())mulaJam();lagu()}
const segar=()=>{$$('#uj-ps>div').forEach(e=>e.remove());$('#uj-ps').insertAdjacentHTML('afterbegin',petaS());pautan()};
const pautan=()=>$$('#uj-ps [data-q],.uj-sr [data-q]').forEach(b=>b.onclick=()=>kertas(+b.dataset.q));
// sambungkan semua kawalan soalan. Hanya bahagian yang berubah dilukis semula
function sambung(i){const q=u().Q[i],A=u().J[i],akar=$('.uj-q');pautan();if(u().s[i])return;
 const ubah=()=>{simpan();segar();const n=$('#uj-sm p');if(n)n.textContent=''},lukis=k=>{$(`[data-bhg="${k}"]`,akar).outerHTML=bahagian(q,i,k,{petunjuk:!exam()});ubah();ikat()};
 const ikat=()=>{
  $$('.uj-o',akar).forEach(b=>b.onclick=()=>{const k=+b.dataset.k;A[k]=+b.dataset.o;tick(1);$$(`.uj-o[data-k="${k}"]`,akar).forEach(x=>x.setAttribute('aria-pressed',x===b));ubah()});
  $$('.uj-bs button',akar).forEach(b=>b.onclick=()=>{const k=+b.dataset.k,n=+b.dataset.n;(A[k]??=[])[n]=!!+b.dataset.v;tick(1);$$('button',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',x===b));ubah()});
  $$('.uj-is input',akar).forEach(e=>{e.oninput=()=>{(A[+e.dataset.k]??=[])[+e.dataset.n]=e.value;kejap();segar()};e.onchange=ubah;e.onkeydown=x=>{if(x.key==='Enter'){const L=$$('.uj-is input',akar);(L[L.indexOf(e)+1]||e).focus();if(e===L.at(-1))e.blur()}}});
  $$('.uj-tb',akar).forEach(e=>e.oninput=()=>{A[+e.dataset.k]=e.value;kejap()});
  $$('[data-pk]',akar).forEach(b=>b.onclick=()=>{b.nextElementSibling.hidden=false;b.hidden=true;tick(1)});
  dnd((t,s)=>{const k=Math.floor(s/100),n=s%100;if(t!==null&&Math.floor(t/100)!==k)return toast('Jubin ni untuk bahagian lain dalam soalan.');const a=A[k]??=q.p[k].a.map(()=>null);if(t===null&&a[n]===null)return;const pk=$(`[data-bhg="${k}"] .uj-pk p`,akar)?.hidden===false;a[n]=t===null?null:t%100;lukis(k);if(pk)$(`[data-pk="${k}"]`,akar).click();$(`.slot[data-i="${s}"]`,akar)?.focus({preventScroll:true})})};
 ikat()}

/* ---------- kertas UASA sebenar: semua soalan pada helaian A4 ---------- */
const markahB=()=>({A:jum(q=>q.b==='A')[0],B:jum(q=>q.b==='B')[0],C:jum(q=>q.b==='C')[0],J:jum()[0],Q:u().Q.map((_,i)=>markahQ(i))});
const bawahA=(a,b)=>`<div class="uj-bw asli"><button class="btn alt" id="uj-bl">Halaman sebelum</button>${a}<button class="btn go" id="uj-nx">Halaman seterusnya</button>${b||''}</div>`;
let ikutSkrol=null;const lepasSkrol=()=>{if(ikutSkrol)removeEventListener('scroll',ikutSkrol);ikutSkrol=null};
const keQ=(i,l=true)=>{const e=$(`.kt-s[data-q="${i}"]`);if(e)scrollTo({top:e.getBoundingClientRect().top+scrollY-($('.uj-atas')?.offsetHeight||0)-16,behavior:l&&!calm?'smooth':'auto'})};
// butang halaman dan nombor halaman yang sedang dibaca
function halaman(n,f){lepasSkrol();const M=$$('.kt-m',E()),kini=()=>{let k=0;if(scrollY>200&&innerHeight+scrollY>=document.documentElement.scrollHeight-4)return M.length-1;const g=Math.min(innerHeight*.45,240);M.forEach((m,i)=>{if(m.getBoundingClientRect().top<g)k=i});return k},ke=k=>{const m=M[Math.max(0,Math.min(n-1,k))];scrollTo({top:m.getBoundingClientRect().top+scrollY-$('.uj-atas').offsetHeight-12,behavior:calm?'auto':'smooth'})};
 let r=0;const f2=()=>{r=0;if(!$('.kt'))return lepasSkrol();const k=kini();$('#uj-hl').textContent=`${k+1} / ${n}`;$('#uj-bl').disabled=!k;$('#uj-nx').textContent=k<n-1?'Halaman seterusnya':f.akhir;f.gerak?.()};
 ikutSkrol=()=>{r||=requestAnimationFrame(f2)};addEventListener('scroll',ikutSkrol,{passive:true});f2();$('#uj-bl').onclick=()=>ke(kini()-1);$('#uj-nx').onclick=()=>{const k=kini();k<n-1?ke(k+1):f.tamat()}}
async function kertasAsli(i){if(hal==='kertas'&&$('.kt')){$('#uj-ps').classList.remove('buka');$('#uj-sn').setAttribute('aria-expanded',false);return keQ(i)}
 const lat=!exam(),x=u(),kosong=!i&&!x.J.flat().some(v=>v!=null);hal='kertas';x.i=i;simpan();kelas();saiz();
 E().innerHTML=`${atas(lat?'Kertas latihan':'Kertas UASA')}<div class="uj-k asli"><aside class="uj-ps" id="uj-ps">${petaS()}${tukar()}<button class="btn alt" id="uj-hb">${lat?'Tamatkan latihan':'Semak dan hantar'}</button></aside><article id="uj-kt" tabindex="-1" aria-label="Kertas soalan"></article></div>${bawahA('<button class="uj-sn" id="uj-sn" aria-expanded="false"><span id="uj-hl"></span><small>Senarai</small></button>')}`;
 ikatTukar();pautan();$('#uj-kl').onclick=keluar;$('#uj-hb').onclick=semakan;$('#uj-sn').onclick=()=>{const b=$('#uj-ps').classList.toggle('buka');$('#uj-sn').setAttribute('aria-expanded',b)};
 if(exam())mulaJam();lagu();
 const h=await KertasAsli.lukis($('#uj-kt'),{tarikh:x.mula,Q:x.Q,J:x.J,s:x.s,f:x.f,nama:me.n,latihan:lat,ubah:(n,taip)=>{x.i=n;taip?kejap():simpan();segar()},bendera:n=>{x.f[n]=!x.f[n];tick(x.f[n]);simpan();segar();return x.f[n]},
  semakQ(n,e){const d=isiQ(n),t=e.parentNode.querySelector('span');if(!d)return t.textContent='Jawab dahulu, baru boleh semak.';if(d<1&&!e.dataset.sekali){e.dataset.sekali=1;return t.textContent='Ada ruang yang kosong. Tekan sekali lagi untuk semak juga.'}
   x.s[n]=1;x.i=n;const m=markahQ(n);simpan();m===x.Q[n].m?yay():m?beep(523,659):oops();KertasAsli.segarQ($('.kt'),n);segar()}});
 if(hal!=='kertas'||u()!==x||!$('.kt'))return;
 if(kosong)scrollTo(0,0);else keQ(i,false);$('#uj-kt').focus({preventScroll:true});
 halaman(h.halaman,{akhir:lat?'Tamat':'Semak',tamat:semakan,gerak(){let q=x.i;for(const e of $$('.kt-s[data-q]')){const r=e.getBoundingClientRect();if(r.bottom>innerHeight*.3){q=+e.dataset.q;break}}if(q!==x.i){x.i=q;kejap();$$('#uj-ps [data-q]').forEach(b=>+b.dataset.q===q?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'))}}})}
// kertas yang dah dihantar, ditanda dengan pen merah
async function tanda(){const x=u();hal='tanda';tutupJam();kelas();saiz();E().innerHTML=`<div class="uj-atas"><button id="uj-kl">${ic('<path d="M14 5l-7 7 7 7"/>')}<span>Keputusan</span></button><strong>Kertas yang ditanda</strong><span class="uj-jm">${jum()[0]} / ${JUMLAH}</span></div><div class="uj-k asli satu"><article id="uj-kt"></article></div>${bawahA('<span id="uj-hl" class="uj-hl"></span>')}`;$('#uj-kl').onclick=()=>{hasil();scrollTo(0,0)};
 const h=await KertasAsli.lukis($('#uj-kt'),{tarikh:x.mula,Q:x.Q,J:x.J,s:x.s,nama:me.n,latihan:!exam(),semak:true,markah:markahB()});if(hal!=='tanda')return;scrollTo(0,0);halaman(h.halaman,{akhir:'Keputusan',tamat:()=>{hasil();scrollTo(0,0)}});lagu()}
// kertas kosong untuk dicetak. Tidak mengganggu kertas yang sedang dijawab
async function cetak(){const Q=SoalanUASA.kertas([...(u()?.Q||[]).map(q=>q.id),...(me.ue||[])].slice(0,44));let sk=true;hal='cetak';tutupJam();kelas();saiz();
 E().innerHTML=`<div class="uj-atas"><button id="uj-kl">${ic('<path d="M14 5l-7 7 7 7"/>')}<span>Balik</span></button><strong>Kertas cetak</strong><label class="uj-cs"><input type="checkbox" id="uj-cs" checked> Skema jawapan</label></div><div class="uj-k asli satu"><article id="uj-kt"></article></div>${bawahA('<span id="uj-hl" class="uj-hl"></span>','<button class="btn go" id="uj-pr">Cetak</button>')}`;
 $('#uj-kl').onclick=()=>{mula();scrollTo(0,0)};const f=async()=>{const h=await KertasAsli.lukis($('#uj-kt'),{Q,nama:me.n,kosong:true,skema:sk});if(hal==='cetak')halaman(h.halaman,{akhir:'Halaman pertama',tamat:()=>scrollTo(0,0)})};await f();if(hal!=='cetak')return;scrollTo(0,0);$('#uj-cs').onchange=e=>{sk=e.target.checked;f()};$('#uj-pr').onclick=()=>print();lagu()}

/* ---------- semakan sebelum hantar ---------- */
function semakan(){hal='semak';simpan();kelas();const lat=!exam(),K=u().Q.map((q,i)=>[q,i]).filter(([,i])=>isiQ(i)<1),F=u().Q.map((q,i)=>[q,i]).filter(([,i])=>u().f[i]),btn=L=>`<div class="uj-sr">${L.map(([q,i])=>`<button data-q="${i}">${noS(i)}</button>`).join('')}</div>`;
 E().innerHTML=`${atas(lat?'Tamatkan latihan':'Semak dan hantar')}<div class="uj-k satu"><article class="uj-q" tabindex="-1"><h2>${K.length?`${K.length} soalan belum lengkap`:'Semua soalan dah dijawab'}</h2>${K.length?`<p>Tekan nombor untuk kembali ke soalan itu.</p>${btn(K)}`:`<p>${lat?'Kau boleh lihat keputusan sekarang.':'Kalau masih ada masa, semak sekali lagi sebelum hantar.'}</p>`}${F.length?`<h3>Soalan yang kau tanda</h3>${btn(F)}`:''}
 <p>${lat?'Soalan yang kosong tidak mendapat markah.':'Selepas dihantar, jawapan tidak boleh diubah. Soalan yang kosong tidak mendapat markah.'}</p><div class="row"><button class="btn go" id="uj-hn">${lat?'Lihat keputusan':'Hantar kertas'}</button><button class="btn alt" id="uj-bk2">Kembali ke soalan</button></div></article></div>`;
 pautan();$('#uj-kl').onclick=keluar;$('#uj-bk2').onclick=()=>kertas(u().i);$('#uj-hn').onclick=()=>hantar(false);scrollTo(0,0);$('.uj-q').focus({preventScroll:true});if(!tik&&exam())mulaJam()}
function hantar(habis){if(!ada())return;tutupJam();const x=u(),m=jum()[0];x.siap=habis?x.tamat:Date.now();x.habis=habis;x.m=m;
 if(exam()){const L=prog('U1'),d=new Date(x.siap),k=`r${m}-${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}`;if(m>L.st||!L.got.some(g=>g[0]==='r')){L.got=L.got.filter(g=>g[0]!=='r');L.got.push(k)}L.st=Math.max(L.st,m);if(m>=LULUS)L.done=true}
 save();baruSiap=true;hasil();scrollTo(0,0)}

/* ---------- keputusan ---------- */
function hasil(){hal='hasil';kelas();drawHud();const x=u(),[m]=jum(),ex=exam(),nm=esc(me.n),bab=[1,2,3,4].map(b=>{const[a,n]=jum(q=>q.bab===b);return{b,a,n,p:a/n}}),P=bab.map(z=>z.p),hi=Math.max(...P),lo=Math.min(...P);
 // khemah yang paling banyak hilang markah dalam setiap bab
 const lemah=b=>{const S={};x.Q.forEach((q,i)=>{if(q.bab===b)S[q.les]=(S[q.les]||0)+q.m-markahQ(i)});return Object.entries(S).sort((a,c)=>c[1]-a[1]).find(z=>z[1]>0)?.[0]};
 const kata=m>=60?`Hebat betul, ${nm}! Kau dah menguasai hampir semuanya.`:m>=LULUS?`Bagus, ${nm}! Kau lulus latihan ni. Tengok bab yang boleh ditambah lagi.`:`Jangan risau, ${nm}. Sekarang kau dah tahu bab mana nak diulang kaji.`;
 E().innerHTML=`<div class="uj-m"><header>${kelip()}<div><h1>${ex?'Keputusan peperiksaan':'Keputusan latihan'}</h1><p>${x.habis?'Masa dah tamat, jadi kertas kau dihantar sendiri. ':''}${kata}</p></div></header>
 <div class="uj-sk"><div class="uj-bs2"><strong>${m}</strong><span>daripada ${JUMLAH} markah</span><small>${tarikh(x.siap)}${ex?`, siap dalam ${Math.max(1,Math.round((x.siap-x.mula)/60e3))} minit`:''}</small></div><table>${['A','B','C'].map(b=>{const[a,n]=jum(q=>q.b===b);return`<tr><td>Bahagian ${b}</td><td><i style="--w:${a/n*100}%"></i></td><td>${a} / ${n}</td></tr>`}).join('')}</table></div>
 <h2>Kekuatan setiap bab</h2><div class="uj-bb">${bab.map(z=>{const l=lemah(z.b),t=z.p===hi&&hi>lo&&hi>0?'Paling kuat':z.p===lo&&lo<.85?'Perlu ulang kaji':'';return`<div><div><b>${HB[z.b-1]}: ${NB[z.b-1]}</b>${t?`<em class="${t[1]==='a'?'y':'n'}">${t}</em>`:''}</div><i style="--w:${z.p*100}%;--c:${LANDS[z.b-1].tent}"></i><span>${z.a} / ${z.n}</span>${l&&z.p<.85?`<a href="#${l}">Ulang kaji ${nl(l)}: ${LESSONS[l].title}</a>`:`<small>${l?'Hampir penuh':'Markah penuh'}</small>`}</div>`}).join('')}</div>
 ${ex||layak()?`<div class="uj-sb ${layak()?'':'biasa'}"><div><strong>${layak()?'Sijil kau dah sedia!':m>=LULUS?'Satu langkah lagi untuk sijil':'Sijil'}</strong><span>${layak()?'Empat bab siap dan peperiksaan lulus.':m>=LULUS||me.L.U1?.done?`Peperiksaan dah lulus. Siapkan semua khemah dalam empat bab. Sekarang ${siapBab().length} / 4 bab.`:`Perlu ${LULUS} markah untuk lulus. Kurang ${LULUS-m} markah lagi.`}</span></div>${layak()?'<button class="btn go" id="uj-sj">Lihat sijil</button>':''}</div>`:''}
 <h2>Semak setiap soalan</h2><p class="uj-kp"><button class="btn alt" id="uj-td">Lihat kertas yang ditanda</button></p><div class="uj-tp" role="group" aria-label="Tapis soalan"><button data-tp="0" aria-pressed="true">Semua</button><button data-tp="1" aria-pressed="false">Yang hilang markah</button></div><div id="uj-se">${x.Q.map((q,i)=>{const n=markahQ(i);return`<details data-d="${i}" class="${n===q.m?'y':n?'sb':'n'}"><summary>${n&&n<q.m?SEB:TANDA(n===q.m)}<b>${noS(i)}</b><span>${(q.tajuk||q.p[0].t).replace(/<sub>2<\/sub>/g,'₂').replace(/<[^>]+>/g,'')}</span><strong>${n} / ${q.m}</strong></summary></details>`}).join('')}</div>
 <div class="row uj-ak"><button class="btn go" id="uj-lg">Kertas baharu</button><a class="btn alt" href="#peta">Peta dunia</a></div><p class="uj-nt">Ini latihan EduGames. Markah ini bukan keputusan rasmi UASA.</p></div>`;
 $$('#uj-se details').forEach(d=>d.ontoggle=()=>{if(d.open&&!d.dataset.ok){d.dataset.ok=1;const i=+d.dataset.d;d.insertAdjacentHTML('beforeend',`<div class="uj-q">${badan(x.Q[i],i,{semak:true})}</div>`)}});
 $$('[data-tp]',E()).forEach(b=>b.onclick=()=>{$$('[data-tp]',E()).forEach(y=>y.setAttribute('aria-pressed',y===b));const t=+b.dataset.tp;$$('#uj-se details').forEach(d=>d.hidden=t&&d.classList.contains('y'));tick(1);let n=$('#uj-ks');n?.remove();if(t&&!$('#uj-se details:not([hidden])'))$('#uj-se').insertAdjacentHTML('beforeend','<p id="uj-ks">Tiada. Semua soalan dapat markah penuh!</p>')});
 $('#uj-lg').onclick=()=>{mula();scrollTo(0,0)};$('#uj-td').onclick=tanda;if($('#uj-sj'))$('#uj-sj').onclick=sijil;
 if(baruSiap){baruSiap=false;const e=$('.uj-bs2'),lulus=ex&&m>=LULUS;let n=award('U1',ex?'siap-p':'siap-l',ex?50:30,e);if(lulus)n+=award('U1','lulus',100,e);if(n)$('.uj-m header p').insertAdjacentHTML('beforeend',` <b>+${n} mata.</b>`);if(m>=LULUS)yay();if(m>=60||layak()&&lulus)fireworks()}
 lagu()}

/* ---------- sijil: satu gambar yang dilukis terus, boleh disimpan atau dicetak ---------- */
async function lukisSijil(c,nama){const g=c.getContext('2d'),W=c.width=1600,H=c.height=1130,F=(s,w=700)=>`${w} ${s}px Grandstander,"Comic Sans MS",sans-serif`;try{await Promise.all([500,700,900].map(w=>document.fonts.load(F(40,w))))}catch{}
 const kotak=(x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()},T=(t,y,s,w,f)=>{g.font=F(s,w);g.fillStyle=f;g.textAlign='center';g.fillText(t,W/2,y)};
 g.fillStyle='#17113b';g.fillRect(0,0,W,H);g.strokeStyle='#352a7c';g.lineWidth=7;g.lineCap=g.lineJoin='round';
 for(const s of[1,-1]){g.save();if(s<0){g.translate(W,H);g.rotate(Math.PI)}for(let i=0;i<4;i++){g.beginPath();g.moveTo(0,90+i*46);g.lineTo(120+i*34,90+i*46);g.lineTo(210+i*34,-i*0);g.stroke()}g.restore()}
 kotak(62,62,W-124,H-124,44,'#ffc928');kotak(74,74,W-148,H-148,36,'#fffdf5');
 // khemah empat dunia di bawah
 LANDS.forEach((l,i)=>{const x=[190,330,1270,1410][i],y=985;g.fillStyle=l.tent;g.beginPath();g.moveTo(x-58,y);g.lineTo(x,y-92);g.lineTo(x+58,y);g.fill();g.fillStyle='#17113b';g.beginPath();g.moveTo(x-20,y);g.lineTo(x,y-46);g.lineTo(x+20,y);g.fill();g.strokeStyle='#17113b';g.lineWidth=5;g.beginPath();g.moveTo(x,y-92);g.lineTo(x,y-118);g.stroke();g.fillStyle='#ffc928';g.fillRect(x,y-118,24,15)});
 g.fillStyle='#17113b';g.fillRect(120,985,1360,6);
 T('EduGames',150,34,900,'#5038ad');T('Sijil Latihan UASA',236,82,900,'#2a1f55');T('Asas Sains Komputer Tingkatan 1',292,38,700,'#5b5185');
 T('Diberikan kepada',378,32,500,'#5b5185');let s=104;g.font=F(s,900);while(g.measureText(nama).width>1150&&s>40)g.font=F(s-=4,900);T(nama,486,s,900,'#c2410c');const w=Math.min(1150,g.measureText(nama).width+90);g.fillStyle='#ffc928';g.fillRect((W-w)/2,512,w,7);
 const r=me.L.U1.got.find(x=>x[0]==='r')||`r${me.L.U1.st}-`,d=r.split('-')[1];
 T('kerana menamatkan empat bab dan lulus peperiksaan latihan dengan',574,32,500,'#3d3270');T(`${me.L.U1.st} daripada ${JUMLAH} markah`,642,56,900,'#0d7f5f');
 // pingat
 const px=W/2,py=790;g.fillStyle='#7a3fb0';for(const k of[-1,1]){g.beginPath();g.moveTo(px+k*18,py+50);g.lineTo(px+k*74,py+148);g.lineTo(px+k*40,py+138);g.lineTo(px+k*16,py+162);g.fill()}g.fillStyle='#ffc928';g.beginPath();g.arc(px,py,92,0,7);g.fill();g.fillStyle='#2a1f55';g.beginPath();g.arc(px,py,74,0,7);g.fill();g.save();g.translate(px-52,py-52);g.scale(1.04,1.04);g.fillStyle='#ffc928';g.fill(new Path2D(STAR.match(/d="([^"]+)"/)[1]));g.restore();
 if(d)T(tarikh(new Date(+d.slice(0,4),+d.slice(4,6)-1,+d.slice(6))),972,30,700,'#3d3270');
 T('Ini sijil latihan EduGames, bukan sijil atau keputusan rasmi KPM.',1030,26,500,'#5b5185')}
function sijil(){if(!layak())return mula();hal='sijil';tutupJam();kelas();saiz(1);
 E().innerHTML=`<div class="uj-m"><header>${kelip()}<div><h1>Sijil kau</h1><p>Tahniah, ${esc(me.n)}! Tukar nama kalau mahu nama penuh pada sijil.</p></div></header><canvas id="uj-cv" role="img"></canvas><div class="uj-sf"><label>Nama pada sijil <input id="uj-nm" maxlength="40" autocomplete="off" value="${esc(me.n)}"></label><button class="btn go" id="uj-dl">Simpan gambar</button><button class="btn alt" id="uj-pr">Cetak</button><button class="btn alt" id="uj-bl">Balik</button></div><p class="uj-nt">Nama yang ditaip di sini hanya untuk gambar sijil. Ia tidak disimpan di mana-mana.</p></div>`;
 const c=$('#uj-cv'),nama=()=>$('#uj-nm').value.trim()||me.n,f=()=>{c.setAttribute('aria-label',`Sijil Latihan UASA untuk ${nama()}, ${me.L.U1.st} daripada ${JUMLAH} markah`);return lukisSijil(c,nama())};let t;f();
 $('#uj-nm').oninput=()=>{clearTimeout(t);t=setTimeout(f,150)};$('#uj-dl').onclick=async()=>{clearTimeout(t);await f();c.toBlob(b=>{const a=document.createElement('a'),l=URL.createObjectURL(b);a.href=l;a.download='sijil-latihan-uasa.png';a.click();setTimeout(()=>URL.revokeObjectURL(l),4000)})};
 $('#uj-pr').onclick=async()=>{clearTimeout(t);await f();print()};$('#uj-bl').onclick=()=>{mula();scrollTo(0,0)};scrollTo(0,0);lagu()}

const lagu=()=>view==='ujian'&&suasana();
const kad=()=>{const L=me.L.U1,b=ada();return`<button class="uj-kad" id="uj-kad">${`<svg viewBox="0 0 120 96" aria-hidden="true"><path d="M14 10h70a8 8 0 0 1 8 8v66a8 8 0 0 1-8 8H14a8 8 0 0 1-8-8V18a8 8 0 0 1 8-8z" fill="#fff"/><path d="M34 4h30v14H34z" fill="#ff6272"/><g fill="none" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M18 36l6 6 10-12M18 60l6 6 10-12" stroke="#0d7f5f"/><path d="M46 38h32M46 62h32M46 80h20" stroke="#b7addf"/></g><path d="M112 22l-34 48-4 16 14-9 33-47z" fill="#ffc928" stroke="#2a1f55" stroke-width="4" stroke-linejoin="round"/></svg>`}<span><strong>Dewan Ujian</strong><small>${b?'Ada kertas yang belum habis. Tekan untuk sambung.':'Cuba kertas gaya UASA: 22 soalan, 70 markah.'}</small></span><em>${layak()?'Sijil sedia':L?.got.some(x=>x[0]==='r')?`Terbaik ${L.st} / ${JUMLAH}`:'Buka bila-bila masa'}</em></button>`};
return{kad,layak,
 buka(){if(ada()&&exam()&&Date.now()>=u().tamat)return hantar(true);mula()},
 tutup(){tutupJam();lepasSkrol();if(tulisN)simpan();hal='';document.body.classList.remove('kertas');if(E())E().innerHTML=''},
 lagu:()=>hal==='kertas'||hal==='semak'?(me.u?.mod==='p'?null:'belajar'):['hasil','sijil','tanda','cetak'].includes(hal)?'belajar':'peta',
 semakP:{baris,markahP,samaIs}}})();
