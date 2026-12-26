// Alat Bab 4: blok kod yang betul-betul boleh dijalankan, robot pelukis, pelayar web mini dan pembina kod
const Studio=(()=>{
const lepas=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

/* ---------- blok kod ----------
 satu baris: 'kategori: teks'. Dua ruang di depan = duduk dalam blok atas.
 [nama] pemboleh ubah, (nilai) input, {syarat} syarat */
const isi=t=>lepas(t).replace(/\[([^\]]*)\]/g,'<em>$1</em>').replace(/\(([^)]*)\)/g,'<i>$1</i>').replace(/\{([^}]*)\}/g,'<u>$1</u>');
const pecah=t=>{const m=t.match(/^( *)(\w+): (.*)$/);return{d:m[1].length/2,k:m[2],t:m[3]}};
const bongkah=t=>{const b=pecah(t);return`<span class="bk k-${b.k}">${isi(b.t)}</span>`};
const blok=(L,o={})=>`<ol class="bks ${o.kecil?'kecil':''}">${L.map((t,i)=>`<li data-b="${i}" style="--d:${pecah(t).d}">${o.tekan?`<button class="tap" data-b="${i}">${bongkah(t)}</button>`:bongkah(t)}</li>`).join('')}</ol>`;
const tanda=L=>$$('.bks li',main).forEach(e=>e.classList.toggle('on',L.includes(+e.dataset.b)));

/* jalankan blok. env:{jawapan,V}. pulang {V,O,P,S}: pemboleh ubah, kata-kata, laluan robot, langkah */
function jalan(L,env={},maks=140){const B=L.map(pecah),V={...env.V},O=[],P=[],S=[];let k=0;
 const nil=s=>{s=String(s).trim().replace(/^\((.*)\)$/,'$1').trim();let m;if(m=s.match(/^(.+?) ([+*\/-]) (.+)$/)){const a=+nil(m[1]),b=+nil(m[3]);return{'+':a+b,'-':a-b,'*':a*b,'/':a/b}[m[2]]}if(m=s.match(/^\[(.+)\]$/))return m[1]==='jawapan'?env.jawapan??0:V[m[1]]??0;return s!==''&&!isNaN(s)?+s:s};
 const uji=t=>{const m=t.match(/\{(.+) ([<>=]) (.+)\}/),a=nil(m[1]),b=nil(m[3]);return m[2]==='>'?a>b:m[2]==='<'?a<b:a==b};
 const hab=(i,d)=>{while(i<B.length&&B[i].d>d)i++;return i},cat=(b,m,o)=>S.push({b,v:{...V},m,o});
 const run=(i,e)=>{while(i<e&&k++<maks){const{d,t}=B[i],j=hab(i+1,d);let m;
  if(m=t.match(/^ulang \((\d+)\)/))for(let r=1;r<=+m[1]&&k<maks;r++){cat(i,`Pusingan <b>${r}</b> daripada ${m[1]}.`);run(i+1,j)}
  else if(t.startsWith('ulang sehingga')){while(k++<maks){const y=uji(t);cat(i,`Syarat ${y?'<b>benar</b>, jadi gelung berhenti.':'<b>palsu</b>, jadi ulang lagi.'}`);if(y)break;run(i+1,j)}}
  else if(t.startsWith('jika {')){const y=uji(t);cat(i,`Syarat <b>${y?'benar':'palsu'}</b>.${y?' Masuk ke dalam.':' Langkau blok dalamnya.'}`);if(y)run(i+1,j);if(B[j]?.d===d&&B[j].t.startsWith('jika tidak')){const z=hab(j+1,d);if(!y)run(j+1,z);i=z;continue}}
  else if(m=t.match(/^tetapkan \[(.+?)\] kepada (.+)$/)){V[m[1]]=nil(m[2]);cat(i,`Kotak <b>${m[1]}</b> sekarang ${V[m[1]]}.`)}
  else if(m=t.match(/^tukar \[(.+?)\] sebanyak (.+)$/)){const n=nil(m[2]);V[m[1]]=(+V[m[1]]||0)+n;cat(i,`<b>${m[1]}</b> ${n<0?'kurang':'tambah'} ${Math.abs(n)}, jadi ${V[m[1]]}.`)}
  else if(m=t.match(/^sebut (.+)$/)){const x=nil(m[1]);O.push(x);cat(i,`Robot sebut <b>${lepas(x)}</b>.`,x)}
  else if(m=t.match(/^tanya \((.+)\)/)){cat(i,`Robot tanya. Kau jawab <b>${env.jawapan}</b>, dan ia disimpan dalam jawapan.`)}
  else if(m=t.match(/^gerak \((-?\d+)\)/)){P.push(['g',+m[1]]);cat(i,`Gerak ${m[1]} langkah.`)}
  else if(m=t.match(/^pusing \((-?\d+)\)/)){P.push(['p',+m[1]]);cat(i,`Pusing ${m[1]} darjah.`)}
  else cat(i,'Program bermula.');
  i=j}};run(0,B.length);return{V,O,P,S}}

/* ---------- pentas ---------- */
const kotakV=V=>Object.entries(V).map(([n,v])=>`<span>${n}<b data-v="${n}">${v}</b></span>`).join('');
const pentas=(o={})=>`<div class="pts ${o.kelas||''}"><div class="jv">${kotakV(o.V||{})}</div><div class="ptb">${o.kata===undefined||o.kata===''?'':`<p>${lepas(o.kata)}</p>`}${kelip()}</div></div>`;
// jalankan blok langkah demi langkah. Pesan dibina sendiri daripada apa yang berlaku
function langkah(t,L,env,akhir){const S=jalan(L,env).S;let i=0,lama={};
 screen(t,`<div class="dc"><div>${blok(L)}</div><div class="dk"><div id="pt" style="width:100%">${pentas()}</div><button class="btn act" id="step">Jalankan satu blok</button></div></div>`);
 $('#step').onclick=e=>{const s=S[i++];tanda([s.b]);$('#pt').innerHTML=pentas({V:s.v,kata:s.o});for(const n in s.v)if(lama[n]!==s.v[n])$(`[data-v="${n}"]`,main).classList.add('pop');lama=s.v;beep(360+i%12*30);say(s.m);
  if(i===S.length){e.target.disabled=true;setTimeout(()=>$('#step')===e.target&&ok(akhir),calm?0:1000)}else e.target.textContent='Blok seterusnya'}}

/* ---------- robot pelukis ---------- */
function lukisan(P){let x=0,y=0,a=-90;const T=[[0,0]];for(const[j,n]of P){if(j==='p')a+=n;else{x+=n*Math.cos(a*Math.PI/180);y+=n*Math.sin(a*Math.PI/180);T.push([x,y])}}
 const X=T.map(p=>p[0]),Y=T.map(p=>p[1]),w=Math.max(230,Math.max(...X)-Math.min(...X)+60),h=Math.max(190,Math.max(...Y)-Math.min(...Y)+60),cx=(Math.max(...X)+Math.min(...X))/2,cy=(Math.max(...Y)+Math.min(...Y))/2;
 return`<div class="kvs"><svg viewBox="${cx-w/2} ${cy-h/2} ${w} ${h}" role="img" aria-label="Lukisan robot"><path d="M${T.map(p=>p.map(n=>n.toFixed(1)).join(' ')).join('L')}" pathLength="1"/><g transform="translate(${x} ${y}) rotate(${a+90})"><rect x="-12" y="-12" width="24" height="24" rx="8" fill="#5b8cff" stroke="#101a40" stroke-width="3"/><path d="M0-22l7 10H-7z" fill="#ffc928" stroke="#101a40" stroke-width="2.500" stroke-linejoin="round"/></g></svg></div>`}
const lakar=L=>lukisan(jalan(L).P);
const gelungLukis=(n,s,p=50)=>['ev: bila bendera ditekan',`kawal: ulang (${n}) kali`,`  gerak: gerak (${p}) langkah`,`  gerak: pusing (${s}) darjah`];

/* ---------- HTML ---------- */
const warnaH=t=>t.split(/(<[^>]*>)/).map(x=>x[0]==='<'&&x.endsWith('>')?`<b>${lepas(x).replace(/&quot;.*?&quot;/g,'<i>$&</i>')}</b>`:lepas(x)).join('');
const garisH=t=>`<code class="gh">${warnaH(t.trim())}</code>`,tg=t=>`<code class="tg">${lepas(t)}</code>`;
const kodH=(L,o={})=>`<ol class="khl ${o.kecil?'kecil':''}">${L.map((t,i)=>`<li data-b="${i}" style="--d:${t.match(/^ */)[0].length/2}">${o.tekan?`<button class="tap" data-b="${i}">${garisH(t)}</button>`:garisH(t)}</li>`).join('')}</ol>`;
const GB={'kucing':'<rect width="160" height="110" fill="#ffe3b0"/><path d="M50 100V52l-6-26 20 12h32l20-12-6 26v48z" fill="#ff9b3d"/><circle cx="66" cy="60" r="6" fill="#2a1f55"/><circle cx="94" cy="60" r="6" fill="#2a1f55"/><path d="M75 71h10l-5 6zM30 68l22 4M30 82l22-3M130 68l-22 4M130 82l-22-3" fill="#ff6272" stroke="#2a1f55" stroke-width="2.500" stroke-linecap="round"/>',
 'pantai':'<rect width="160" height="110" fill="#7fd4ff"/><circle cx="126" cy="26" r="15" fill="#ffc928"/><path d="M0 60h160v50H0z" fill="#1f8fc4"/><path d="M0 84q50-16 160 0v26H0z" fill="#ffe0a0"/><path d="M40 92q0-34 8-48" stroke="#8a5a2a" stroke-width="6" fill="none"/><path d="M48 44q-26-8-34 10 18-8 34-10zM48 44q22-14 36 6-18-6-36-6zM48 44q-10-20 8-28 2 16-8 28z" fill="#2f9a5a"/>',
 'roket':'<rect width="160" height="110" fill="#17113b"/><circle cx="24" cy="22" r="2.500" fill="#fff"/><circle cx="130" cy="34" r="3" fill="#fff"/><circle cx="112" cy="86" r="2" fill="#fff"/><g class="bobb"><path d="M80 12q22 22 14 58H66q-8-36 14-58z" fill="#fff"/><path d="M66 52L52 74h14zM94 52l14 22H94z" fill="#ff6272"/><circle cx="80" cy="42" r="8" fill="#5b8cff"/><path d="M70 72h20l-10 26z" fill="#ffc928"/></g>',
 'logo':'<rect width="160" height="110" rx="14" fill="#5b8cff"/><circle cx="52" cy="55" r="26" fill="#ffc928"/><path d="M44 42l22 13-22 13z" fill="#101a40"/><text x="118" y="66" text-anchor="middle" font-size="30" font-weight="900" fill="#fff">KEM</text>',
 'banner':'<rect width="420" height="64" fill="#5b8cff"/><circle cx="36" cy="32" r="18" fill="#ffc928"/><path d="M30 22l16 10-16 10z" fill="#101a40"/><text x="224" y="42" text-anchor="middle" font-size="28" font-weight="900" fill="#fff">KEM STUDIO GAME</text>'};
const gambar=(src,alt='',w,h)=>{const n=src.replace(/\.(png|gif|jpg)$/,''),g=/\.(png|gif|jpg)$/.test(src)&&GB[n];return g?`<svg class="wg" viewBox="${n==='banner'?'0 0 420 64':'0 0 160 110'}" preserveAspectRatio="none" style="width:${w||(n==='banner'?420:160)}px;${h?`height:${h}px`:''}" role="img" aria-label="${lepas(alt||n)}">${g}</svg>`:`<span class="wx" role="img" aria-label="Gambar rosak"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3h20v18H2z" fill="#fff" stroke="#8d82b5" stroke-width="2"/><path d="M4 18l6-8 4 5 2-2 4 5z" fill="#8bd0a4"/><path d="M14 3l-4 9 5 3-4 6" stroke="#e0324f" stroke-width="2.500" fill="none"/></svg>${lepas(alt)}</span>`};
// pelayar mini: baca HTML macam pelayar sebenar, kemudian lukis dalam tetingkap kecil
function pelayar(src,o={}){const d=new DOMParser().parseFromString(src,'text/html'),b=d.body,tukar=(e,h)=>{const t=d.createElement('template');t.innerHTML=h;const n=t.content.firstChild;while(e.firstChild&&!/^(IMG|INPUT)$/.test(e.tagName))n.append(e.firstChild);e.replaceWith(n)};
 $$('h1,h2,h3,h4,h5,h6',b).forEach(e=>tukar(e,`<div class="wh w${e.tagName[1]}"></div>`));
 $$('a',b).forEach(e=>tukar(e,`<span class="${e.getAttribute('href')?'wl':''}" ${e.getAttribute('href')?`role="link" tabindex="0" data-h="${lepas(e.getAttribute('href'))}"`:''}></span>`));
 $$('form',b).forEach(e=>tukar(e,'<div class="wf"></div>'));
 $$('input',b).forEach(e=>tukar(e,`<button type="button" class="wb">${lepas(e.getAttribute('value')||'Hantar')}</button>`));
 $$('img',b).forEach(e=>tukar(e,gambar(e.getAttribute('src')||'',e.getAttribute('alt')||'',+e.getAttribute('width')||0,+e.getAttribute('height')||0)));
 $$('[id]',b).forEach(e=>e.removeAttribute('id'));$$('textarea,select',b).forEach(e=>e.setAttribute('aria-label',e.tagName==='SELECT'?'Senarai pilihan':'Ruang komen'));
 return tetingkap(d.title||'Tanpa tajuk',b.innerHTML.trim()||'<p class="wk">Halaman kosong</p>',o.nama)}
const tetingkap=(t,h,n='')=>`<div class="web"><div class="wt"><i></i><i></i><i></i><span>${lepas(t)}</span></div>${n?`<div class="wa">${lepas(n)}</div>`:''}<div class="wis">${h}</div></div>`;
const asas=(t,L)=>['<html>','<head>',`<title>${t}</title>`,'</head>','<body>',...L,'</body>','</html>'];

/* ---------- pembina kod: seret kepingan masuk ke barisnya, pratonton berubah terus ----------
 kod: baris tetap; '?' (boleh ada ruang di depan) ialah tempat kosong yang diisi oleh a mengikut turutan */
function binaQ(o){const web=o.web,r=web?garisH:t=>bongkah(t.trim()),ruang=t=>t.match(/^ */)[0],K=o.kod,T=mix([...o.a,...(o.extra||[])]),st=o.a.map(()=>null),kosong=K.map((t,i)=>t.trim()==='?'?i:-1).filter(i=>i>=0);
 const penuh=s=>{const L=[];K.forEach((t,i)=>{const n=kosong.indexOf(i);if(n<0)L.push(t);else if(s[n]!==null)L.push(ruang(t)+s[n])});return L},lihat=o.lihat||(web?L=>pelayar(L.join('\n')):L=>{const h=jalan(L,o.env);return pentas({V:h.V,kata:h.O.at(-1)})});
 const sah=s=>o.sah?o.sah(s):s.every((x,i)=>x===o.a[i]);
 return{...o,mentah:o.a,a:o.a.map(r),h:(o.h||'')+`<div class="bn"><ol class="${web?'khl':'bks'} bnk">${K.map((t,i)=>{const n=kosong.indexOf(i);return`<li style="--d:${ruang(t).length/2}">${n<0?r(t):`<button class="slot" data-i="${n}" aria-label="Baris kosong ${n+1}"></button>`}</li>`}).join('')}</ol><div class="bnv">${lihat(penuh(st))}</div></div><div class="tray txt bnt"></div>${CHK}`,
 w:sub=>{const draw=()=>{$('.tray',main).innerHTML=T.map((x,i)=>st.includes(i)?'':`<button class="tile" data-t="${i}">${r(x)}</button>`).join('');$$('.slot',main).forEach((e,i)=>{e.classList.remove('wrong');e.innerHTML=st[i]===null?'':r(T[st[i]]);e.classList.toggle('full',st[i]!==null)});$('.bnv',main).innerHTML=lihat(penuh(st.map(i=>i===null?null:T[i])));dnd((t,i)=>{st[i]=t===null?null:+t;draw()})};draw();
  $('#chk').onclick=()=>{if(st.includes(null))return sub(null,'Ada baris kosong lagi. Isi semua dulu.');const s=st.map(i=>T[i]),b=sah(s),bad=s.map((x,i)=>!b&&x!==o.a[i]);$$('.slot',main).forEach((e,i)=>e.classList.toggle('wrong',bad[i]));sub(b,s)}},
 reveal:()=>{$$('.slot',main).forEach((e,i)=>{e.innerHTML=r(o.a[i]);e.className='slot full right'});$('.bnv',main).innerHTML=lihat(penuh(o.a))}}}

/* ---------- skrin nota yang selalu dipakai ---------- */
// tekan semua butang; setiap satu tukar paparan
function semua(t,B,papar,pesan,akhir){const s=new Set();screen(t,`<div class="dc"><div id="pv">${papar(-1)}</div><div class="dk">${B.map((b,i)=>`<button class="tap lk" data-s="${i}">${b}</button>`).join('')}</div></div>`);
 $$('[data-s]').forEach(b=>b.onclick=()=>{const i=+b.dataset.s;$$('[data-s]').forEach(x=>x.classList.toggle('on',x===b));$('#pv').innerHTML=papar(i);s.add(i);beep(380+i*70);if(s.size===B.length&&$('#n').disabled)ok(pesan[i]+' '+akhir);else say(pesan[i])})}
// tarik penggelongsor sampai jumpa semua keputusan yang berbeza
function sapu(t,o,akhir){const s=new Set();screen(t,`<div class="dc"><div id="pv"></div><div class="dk">${slider('s','',o.maks,o.v||0)}<div class="kotakn" id="kn"></div></div></div>`);
 const f=()=>{const r=o.f(+$('#s').value);$('#sl').innerHTML=r.l;$('#pv').innerHTML=r.h;$('#kn').innerHTML=r.m;if(r.b)tanda(r.b);s.add(r.k);if(s.size>=o.n)ok(akhir)};$('#s').oninput=f;f()}
const cubaQ=(q,menang)=>{let m=0;tryScreen(q.t,q.h);q.w((g,x)=>g===null?say(x):g?tryWin(menang,$('.bn,.lkr,.slots',main)):say(hintOf(q,x,++m),'oops'))};
return{lepas,bongkah,blok,tanda,jalan,pentas,langkah,lukisan,lakar,gelungLukis,garisH,tg,kodH,gambar,pelayar,tetingkap,asas,binaQ,semua,sapu,cubaQ}})();
