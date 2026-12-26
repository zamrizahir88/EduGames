// Larian Kelip Bab 4: Kem Studio Game. Guna susun() dan pembina soalan daripada larian-bab2.js
const STUDIO={langit:['#0a1033','#1a2c72','#5b52b8'],tanah:['#2c3f8f','#131c4a','#7db0ff','#1f2d6c'],k0:['#121b48','#172255','#0f173f'],k1:['#2c3f8f','#34499f','#263883'],kaki:'#0a1030'};
const lepas4=t=>Studio.lepas(t).replace(/«/g,'<i>').replace(/»/g,'</i>'),masuk4=t=>t.match(/^ */)[0].length/2;
// blok kecil: 'kategori: teks', « » menandakan bahagian yang boleh ditukar. Dua ruang di depan = dalam blok lain
const KS=(...L)=>`<span class="lr-kd ks">${L.map(t=>{const[,j,x]=t.match(/^ *(\w+): (.*)$/);return`<span style="--d:${masuk4(t)}"><em class="k-${j}">${lepas4(x)}</em></span>`}).join('')}</span>`;
const KH=(...L)=>`<span class="lr-kd kh">${L.map(t=>`<span style="--d:${masuk4(t)}">${lepas4(t.trim())}</span>`).join('')}</span>`;
const senarai4=L=>KD(...L.map((t,i)=>`${i+1}. ${t}`)),nilai4=(k,set)=>k.lampu.map((l,i)=>set[i][l.n]);
// padankan setiap benda bernombor dengan pilihannya. D=[teks, jawapan]
const padan4=(soal,O,D,petua,kenapa)=>{const a=D.map(d=>O.indexOf(d[1]));return{soal,tanda:'?',set:D.map(()=>O),nama:D.map((_,i)=>String(i+1)),mula:a.map(i=>(i+1)%O.length),papar:()=>senarai4(D.map(d=>Studio.lepas(d[0]))),semak:n=>{const s=n.findIndex((v,i)=>v!==a[i]);return s<0?null:`Nombor ${s+1} belum kena. ${petua}`},petua3:`${D.map((d,i)=>`${i+1} ${d[1]}`).join(', ')}.`,kenapa}};
const tigaD=L=>mix(L).slice(0,3),mulaSalah=(set,ok)=>{const M=set.map(s=>s.map((_,i)=>i)).reduce((p,s)=>p.flatMap(a=>s.map(i=>[...a,i])),[[]]);return satu(M.filter(m=>!ok(m)))};

/* ---------- 4.1.1 pemboleh ubah ---------- */
const kiraOp=(a,o,b)=>({'+':a+b,'-':a-b,'*':a*b,'/':a/b})[o];
const kotakQ=()=>{const O=['+','-','*','/'],N=[2,3,4,5],a=satu([12,20,24,30]),L=O.flatMap((o,i)=>N.map((n,j)=>[i,j,kiraOp(a,o,n)])).filter(x=>Number.isInteger(x[2])),[i,j,t]=satu(L),set=[O,N],v=satu(['skor','syiling','permata']),ok=n=>kiraOp(a,O[n[0]],N[n[1]])===t;return{soal:`Jadikan ${v} tepat ${S_(t)}`,tanda:t,set,nama:['simbol','nombor'],mula:mulaSalah(set,ok),
 papar:k=>{const[o,n]=nilai4(k,set);return KS(`data: tetapkan ${v} kepada ${a}`,`data: tetapkan ${v} kepada ${v} «${o}» «${n}»`)},
 semak:n=>{if(ok(n))return null;const z=kiraOp(a,O[n[0]],N[n[1]]);return`${a} ${O[n[0]]} ${N[n[1]]} dapat ${Number.isInteger(z)?z:'nombor perpuluhan'}. ${z<t?'Kena besarkan lagi.':'Kena kecilkan lagi.'}`},petua3:`Cuba ${O[i]} dan ${N[j]}.`,kenapa:`${a} ${O[i]} ${N[j]} = ${t}. Isi kotak dah bertukar!`}};
const jenisD=()=>padan4('Apa jenis data setiap nilai?',['Nombor','Teks','Logik'],mix([satu([['7 nyawa','Nombor'],['36.5','Nombor'],['120','Nombor']]),satu([['"Boss Naga"','Teks'],['"Tahap 2"','Teks'],['"Kelip"','Teks']]),satu([['Benar','Logik'],['Palsu','Logik']])]),'Nombor boleh dikira, teks ada tanda petik, logik cuma Benar atau Palsu.','Tepat! Nombor, teks dan logik, tiga jenis berbeza.');
const skorL=()=>{const a=R(2,5),b=R(3,6),c=R(1,2),v=satu(['skor','nyawa','peluru']),s=[a,a+b,(a+b)*2,(a+b)*2-c].map(String),x=String((a+b)*2+c);return{siri:s,teks:true,awal:[],huruf:[...s,x],soal:`Tangkap isi ${v} satu-satu${KS(`data: tetapkan ${v} kepada ${a}`,`data: tukar ${v} sebanyak ${b}`,`data: tetapkan ${v} kepada ${v} * 2`,`data: tukar ${v} sebanyak -${c}`)}`,tanda:'?',petua:`Mula dengan ${a}. Tetapkan ganti isi, tukar tambah kepada isi lama.`,petua2:`${s.slice(0,3).join(', ')}, lepas tu tolak ${c}.`,kenapa:`${s.join(', ')}. Isi kotak berubah satu demi satu.`}};

/* ---------- 4.1.2 pilihan ---------- */
const syaratQ=()=>{const[v,p]=satu([['skor','Naik tahap'],['syiling','Beli topi'],['nyawa','Boleh lari'],['masa','Bunyi loceng']]),n=R(6,40),O=['=','<','>'],N=[n-1,n,n+1],D=[n-1,n,n+1],o=satu(O),set=[O,N],b=D.map(d=>banding(d,o,n)),ok=m=>D.every((d,i)=>banding(d,O[m[0]],N[m[1]])===b[i]);return{soal:'Set syarat supaya jadual betul',tanda:'?',set,nama:['simbol','nombor'],mula:mulaSalah(set,ok),
 papar:k=>{const[x,y]=nilai4(k,set);return`<div class="lr-dua">${KS(`kawal: jika ${v} «${x}» «${y}» maka`,`  rupa: sebut ${p}`)}<table class="lr-uji"><tr>${D.map(d=>`<td>${d}</td>`).join('')}</tr><tr>${b.map(d=>`<td>${d?'✓':'✗'}</td>`).join('')}</tr></table></div>`},
 semak:m=>{if(ok(m))return null;const i=D.findIndex((d,i)=>banding(d,O[m[0]],N[m[1]])!==b[i]);return`Cuba ${D[i]}: ${D[i]} ${O[m[0]]} ${N[m[1]]} ${b[i]?'palsu, tapi patut ✓':'benar, tapi patut ✗'}.`},petua3:`Cuba ${o} dan ${n}.`,kenapa:'Syarat tu padan dengan semua ujian!'}};
const hadiahQ=()=>{const[t,G,H]=satu([['Pingat apa untuk setiap skor?',['Emas','Perak','Gangsa'],[79,49]],['Lencana apa untuk setiap skor?',['Naga','Helang','Arnab'],[59,29]],['Kelajuan apa untuk setiap nilai?',['Turbo','Laju','Biasa'],[50,20]]]),D=mix([H[0]+satu([1,6]),satu([H[0],H[1]+1]),satu([H[1],H[1]-7])]),a=D.map(d=>d>H[0]?0:d>H[1]?1:2);return{soal:t,tanda:'?',set:a.map(()=>G),nama:D.map(String),mula:a.map(i=>(i+1)%3),papar:()=>KD(`JIKA &gt; ${H[0]}: ${G[0]}`,`JIKA TIDAK, JIKA &gt; ${H[1]}: ${G[1]}`,`JIKA TIDAK: ${G[2]}`),
 semak:n=>{const s=n.findIndex((v,i)=>v!==a[i]);return s<0?null:`Semak ${D[s]} dari syarat atas. ${D[s]===H[0]||D[s]===H[1]?`${D[s]} > ${D[s]} palsu!`:'Berhenti pada yang pertama benar.'}`},petua3:`${D.map((d,i)=>`${d} ${G[a[i]]}`).join(', ')}.`,kenapa:'Tepat! Syarat pertama yang benar terus dipakai.'}};
const TIGAIF=['IF','IF...ELSE','ELSE IF'],jenisIf=i=>soalPijak([`Hujan, buka payung. Tak hujan, <strong>tak buat apa</strong>.`,'Betul, sebut Hebat. Salah, sebut <strong>Cuba lagi</strong>.','Emas, Perak, Gangsa atau tiada. <strong>Empat jalan</strong>.'][i]+' Guna apa?',TIGAIF[i],TIGAIF.filter((_,j)=>j!==i),'Kira ada berapa jalan yang berbeza.',['Satu tindakan sahaja, jadi IF.','Dua tindakan, mesti jalan salah satu. IF...ELSE.','Lebih daripada dua jalan, jadi IF...ELSE IF...ELSE.'][i],'Satu jalan IF, dua jalan IF...ELSE, banyak jalan tambah ELSE IF.');

/* ---------- 4.1.3 ulangan ---------- */
const BENTUK4={3:'segi tiga',4:'segi empat',5:'segi lima',6:'segi enam'};
// jejak robot yang ulang n kali: maju, pusing s darjah
const jejak4=(n,s)=>{let x=0,y=0,h=-90;const P=[[0,0]];for(let i=0;i<n;i++){x+=50*Math.cos(h*Math.PI/180);y+=50*Math.sin(h*Math.PI/180);P.push([x,y]);h+=s}return P};
const gambar4=(P,isi)=>{const X=P.map(p=>p[0]),Y=P.map(p=>p[1]),a=Math.min(...X),b=Math.min(...Y),w=Math.max(...X)-a,h=Math.max(...Y)-b,m=Math.max(w,h,50)+18;return`<svg viewBox="${a+w/2-m/2} ${b+h/2-m/2} ${m} ${m}" aria-hidden="true"><path d="M${P.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')}" fill="${isi?'#ffc92855':'none'}" stroke="${isi?'#ffc928':'#7de3e0'}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/></svg>`};
const lukisQ=(beza)=>{let n;do n=R(3,6);while(n===beza);const N=[3,4,5,6],U=[60,72,90,120],set=[N,U],ok=m=>N[m[0]]===n&&N[m[0]]*U[m[1]]===360;return{n,soal:`Robot patut lukis ${S_(BENTUK4[n])}`,tanda:n,set,nama:['ulang','pusing'],mula:mulaSalah(set,ok),
 papar:k=>{const[a,s]=nilai4(k,set);return`<div class="lr-dua">${KS(`kawal: ulang «${a}» kali`,'  gerak: gerak 50 langkah',`  gerak: pusing «${s}» darjah`)}<div class="lr-lkr">${gambar4(jejak4(a,s),a*s===360)}</div></div>`},
 semak:m=>{if(ok(m))return null;const a=N[m[0]],s=U[m[1]];return a!==n?`${BENTUK4[n][0].toUpperCase()+BENTUK4[n].slice(1)} ada berapa sisi? Ulang sebanyak tu.`:a*s<360?`${a} × ${s} = ${a*s}. Belum cukup 360, bentuk tak bercantum.`:`${a} × ${s} = ${a*s}. Dah lebih 360, kurangkan pusingan.`},petua3:`360 ÷ ${n} = ${360/n}. Pusing ${360/n} darjah.`,kenapa:`${n} × ${360/n} = 360. Siap ${BENTUK4[n]}!`}};
const ulangQ=()=>{const N=[2,3,4,5],a=satu([0,5,10]),n=satu(N),d=satu(N),t=a+n*d,v=satu(['syiling','skor','tenaga']),set=[N,N],ok=m=>a+N[m[0]]*N[m[1]]===t;return{soal:`Set gelung supaya ${v} jadi ${S_(t)}`,tanda:t,set,nama:['ulang','tukar'],mula:mulaSalah(set,ok),
 papar:k=>{const[x,y]=nilai4(k,set);return KS(`data: tetapkan ${v} kepada ${a}`,`kawal: ulang «${x}» kali`,`  data: tukar ${v} sebanyak «${y}»`)},
 semak:m=>{if(ok(m))return null;const z=a+N[m[0]]*N[m[1]];return`${a} tambah ${N[m[0]]} kali ${N[m[1]]} jadi ${z}. ${z<t?`Kurang ${t-z}.`:`Terlebih ${z-t}.`}`},petua3:`Cuba ulang ${n} kali, tukar ${d}.`,kenapa:`${a} + ${n} × ${d} = ${t}. Gelung kau tepat!`}};
const ulangL=(m=4)=>{const turun=Math.random()<.4,d=turun?-R(1,3):R(1,4),a=turun?R(13,18):R(1,6),s=Array.from({length:m},(_,i)=>a+i*d),h=s.at(-1),v=satu(['bil','tenaga','roket']),o=turun?'<':'>',x=String(h+d);return{siri:s.map(String),teks:true,awal:[],huruf:[...s.map(String),x],soal:`Tangkap apa robot sebut${KS(`data: tetapkan ${v} kepada ${a}`,`kawal: ulang sehingga ${v} ${o} ${h}`,`  rupa: sebut ${v}`,`  data: tukar ${v} sebanyak ${d}`)}`,tanda:'?',petua:`Mula dengan ${a}, tukar ${d} setiap pusingan.`,kenapa:`${s.join(', ')}. Bila jadi ${x}, syaratnya benar dan gelung berhenti.`}};
const GEL4=['repeat','forever','repeat\nuntil'],gelungS=i=>soalPijak(['Tepuk tangan <strong>5 kali</strong>. Gelung mana?','Kipas berpusing <strong>tanpa henti</strong>. Gelung mana?','Jalan <strong>sehingga langgar dinding</strong>. Gelung mana?'][i],GEL4[i],GEL4.filter((_,j)=>j!==i),['Bilangannya dah tahu.','Tak ada penghujung.','Berhenti bila syarat jadi benar.'][i],['repeat, sebab dah tahu 5 kali.','forever berjalan sampai program dihentikan.','repeat until berhenti bila syarat benar.'][i]);

/* ---------- 4.1.4 fasa ---------- */
const FASA4=['Analisis','Reka','Kod','Uji'],KERJA4=[[['Tanya pelanggan nak apa','Analisis'],['Tentukan input dan output','Analisis']],[['Lukis carta alir','Reka'],['Lakar skrin game','Reka']],[['Susun blok jadi program','Kod'],['Taip arahan dalam editor','Kod']],[['Main dan cari pepijat','Uji'],['Cuba jawapan yang salah','Uji']]];
const fasaQ=()=>padan4('Kerja ni dalam fasa mana?',FASA4,tigaD(KERJA4).map(satu),'Faham dulu, lakar, bina, baru cuba.','Kemas! Setiap fasa ada kerjanya.');
const kuizQ=()=>{const O=['+','-','*'],B=['<','=','>'],a=R(3,9),b=R(3,9),i=R(0,2),[x,y]=i===1&&a<b?[b,a]:[a,b],t=['Tambah','Tolak','Darab'][i],set=[O,B],ok=m=>m[0]===i&&m[1]===1;return{soal:`Siapkan kod kuiz: ${S_(`${x} ${['+','−','×'][i]} ${y}`)}`,tanda:'?',set,nama:['kira','banding'],mula:mulaSalah(set,ok),
 papar:k=>{const[p,q]=nilai4(k,set);return KS(`data: tetapkan hasil kepada ${x} «${p}» ${y}`,`kawal: jika jawapan «${q}» hasil maka`,'  rupa: sebut Hebat!')},
 semak:m=>ok(m)?null:m[0]!==i?`${t} guna simbol lain.`:'Jawapan yang betul mesti sama dengan hasil.',petua3:`Cuba ${O[i]} dan =.`,kenapa:`Jawapan ${kiraOp(x,O[i],y)} dapat Hebat. Game kau dah pandai menilai!`}};
const FASAU=()=>soalUrut('Pukul fasa ikut turutan',['Analisis\nmasalah','Reka\nbentuk','Tulis\nkod','Uji dan\nbaiki'],'Boleh ke tulis kod sebelum tahu masalahnya?','Analisis, reka, kod, uji. Akhir sekali dokumentasi.');

/* ---------- 4.1.5 ralat ---------- */
const rosakQ=()=>{const A=['tetapkan','tukar'],N=[2,3,4],D=[2,5,10],n=satu(N),d=satu(D),t=n*d,v=satu(['skor','syiling','permata']),set=[A,N,D],f=m=>m[0]?N[m[1]]*D[m[2]]:D[m[2]],ok=m=>f(m)===t&&m[0]===1,r=R(0,2),j=[1,N.indexOf(n),D.indexOf(d)],mula=j.map((x,i)=>i===r?(x+1)%set[i].length:x);return{soal:`Baiki kod. ${v[0].toUpperCase()+v.slice(1)} patut jadi ${S_(t)}`,tanda:t,set,nama:['arahan','ulang','nilai'],mula:ok(mula)?[0,j[1],j[2]]:mula,
 papar:k=>{const m=k.lampu.map(l=>l.n),[a,b,c]=nilai4(k,set);return`<div class="lr-dua">${KS(`data: tetapkan ${v} kepada 0`,`kawal: ulang «${b}» kali`,`  data: «${a}» ${v} ${m[0]?'sebanyak':'kepada'} «${c}»`)}<div class="lr-out">Dapat <b>${f(m)}</b><br>Patut <b>${t}</b></div></div>`},
 semak:m=>ok(m)?null:!m[0]?'Tetapkan ganti isi setiap kali, jadi skor tak terkumpul.':`Dapat ${f(m)}, patutnya ${t}. ${f(m)<t?'Kurang lagi.':'Terlebih.'}`,petua3:`Cuba tukar, ulang ${n}, nilai ${d}.`,kenapa:`${n} × ${d} = ${t}. Pepijat dah lari!`}};
const RALAT4=['Sintaks','Logik','Masa\nlarian'],ralatQ=()=>padan4('Ralat jenis apa?',RALAT4,mix([satu([['Tertinggal kurungan','Sintaks'],['Tersalah eja arahan','Sintaks']]),satu([['Guna + sepatutnya *','Logik'],['Robot belok salah arah','Logik']]),satu([['Bahagi dengan 0','Masa\nlarian'],['Fail muzik tak jumpa','Masa\nlarian']])]),'Tak boleh jalan, hasil salah, atau terhenti tiba-tiba?','Tepat! Bila tahu jenis ralat, lagi senang nak baiki.');
const BAIKI4=()=>soalUrut('Pukul langkah membaiki ikut turutan',['Jalankan\nkod','Cari\nsilap','Baiki\nblok','Uji\nsemula'],'Jalankan dulu untuk nampak masalahnya.','Jalankan, cari, baiki, uji semula. Ulang sampai betul.');

/* ---------- 4.2 HTML ---------- */
const STR4=['Linear','Hierarki','Cabang','Roda'],strukQ=()=>padan4('Struktur laman yang mana?',STR4,tigaD([['Macam baca buku cerita','Linear'],['Macam salasilah keluarga','Hierarki'],['Menu sama di setiap laman','Cabang'],['Balik ke tengah dulu','Roda']]),'Linear satu jalan, hierarki dari atas ke bawah, cabang ikut menu, roda ikut tengah.','Ngam! Setiap struktur ada gayanya.');
const aturQ=()=>{const O=['Banner','Menu','Cerita','Iklan'],T4=['atas','kiri','kanan'],a=mix([0,1,2,3]).slice(0,3),x=[0,1,2,3].find(i=>!a.includes(i)),n4=['di atas','di kiri','di kanan'];return{soal:'Susun ikut pesanan',tanda:'?',set:a.map(()=>O),nama:T4,mula:a.map((i,j)=>(i+1+j%2)%4),
 papar:k=>{const v=k.lampu.map(l=>O[l.n]);return`<div class="lr-dua"><div class="lr-out">${mix2(a.map((i,j)=>`${O[i]} <b>${n4[j]}</b>`),a).join('<br>')}</div><div class="lr-lmn"><b>${v[0]}</b><b>${v[1]}</b><b>${v[2]}</b></div></div>`},
 semak:n=>{const s=n.findIndex((v,i)=>v!==a[i]);return s<0?null:`Pelanggan minta ${O[a[s]].toLowerCase()} ${n4[s]}.`},petua3:`${a.map((i,j)=>`${T4[j]} ${O[i]}`).join(', ')}.`,kenapa:`Pelanggan suka! ${O[x]} tak diminta, jadi tak payah letak.`}};
// susunan tetap tetapi tak ikut kedudukan, supaya pemain kena baca
const mix2=(L,a)=>a[0]%2?[L[2],L[0],L[1]]:[L[1],L[2],L[0]];
const LAKAR4=()=>soalUrut('Pukul kerja ikut turutan sebelum melakar',['Kumpul\nmaklumat','Susun\ntopik','Rancang\nmenu','Pilih\ngaya'],'Tak ada maklumat, tak ada apa nak disusun.','Kumpul, susun, rancang menu, pilih gaya. Baru lakar.');
const percayaQ=()=>ambilQ('Tangkap tanda maklumat <strong>boleh percaya</strong>',['Ada nama\npenulis','Ada\ntarikh','Buku\nrujukan'],['Tiada\nsumber','Sebar\ncepat!'],'Yang tu kena semak dulu.','Ada penulis, tarikh dan rujukan, baru boleh percaya.');
const tagKod=(beza)=>{const T=[['paling besar','h1'],['paling kecil','h6'],['perenggan biasa','p']],[u,t]=satu(T.filter(x=>x[1]!==beza)),w=satu(['Zon Naga','Kem Robot','Kucing Oyen','Roket Kelip']),A=['h1','h6','p'],B=['h1','/h1','/h6','/p'],set=[A.map(x=>`<${x}>`),B.map(x=>`<${x}>`)],ok=m=>A[m[0]]===t&&B[m[1]]==='/'+t;return{t,soal:`Jadikan tulisan ni ${S_(u)}`,tanda:'< >',set,nama:['buka','tutup'],mula:mulaSalah(set,ok),
 papar:k=>{const[a,b]=nilai4(k,set),e=A[k.lampu[0].n],y=B[k.lampu[1].n]==='/'+e;return`${KH(`«${a}»${w}«${b}»`)}<div class="lr-web s-${e}">${y?w:'?'}</div>`},
 semak:m=>{if(ok(m))return null;const a=A[m[0]],b=B[m[1]];return b[0]!=='/'?'Tag tutup mesti ada garis condong /.':b!=='/'+a?`<${a}> kena ditutup dengan </${a}>.`:t==='p'?'h untuk tajuk. Perenggan guna huruf lain.':`h1 paling besar, h6 paling kecil.`},petua3:`Cuba <${t}> dan </${t}>.`,kenapa:`<${t}> buka, </${t}> tutup. Pelayar terus faham!`}};
const RANGKA4=()=>soalUrut('Pukul rangka HTML ikut turutan',['<html>','<head>','<body>','</html>'],'Pembalut paling luar dulu. Kepala di atas badan.','html balut semua: head dulu, body, lepas tu tutup.');
const tutupT=()=>ambilQ('Tangkap semua <strong>tag tutup</strong>',mix(['</p>','</h1>','</body>','</head>','</title>']).slice(0,3),mix(['<p>','<h1>','<body>','<title>']).slice(0,2),'Yang tu tag buka. Cari yang ada /.','Tag tutup sentiasa ada garis condong.');
const kotak4=(r,L)=>`<div class="lr-fr" style="grid-template-${r?'rows':'columns'}:${L.map(x=>x+'fr').join(' ')}">${L.map((_,i)=>`<b>${i+1}</b>`).join('')}</div>`;
const bingkaiQ=(beza)=>{const A=['rows','cols'],N=[[30,70],[70,30],[50,50]],set=[A,N.map(x=>x.join('%,\n')+'%')];let i,j;do{i=R(0,1);j=R(0,2)}while(`${i}${j}`===beza);const ok=m=>m[0]===i&&m[1]===j;return{t:`${i}${j}`,soal:'Tiru bingkai <strong>Patut</strong>',tanda:'?',set,nama:['arah','saiz'],mula:mulaSalah(set,ok),
 papar:k=>{const[a,b]=k.lampu.map(l=>l.n);return`${KH(`<frameset «${A[a]}»="«${N[b].join('%,')}%»">`)}<div class="lr-dua tgh"><span>Patut</span>${kotak4(!i,N[j])}<span>Kau</span>${kotak4(!a,N[b])}</div>`},
 semak:m=>ok(m)?null:m[0]!==i?(i?'Bingkai tu berdiri sebelah-menyebelah. Guna cols.':'Bingkai tu bertindan atas bawah. Guna rows.'):'Arah dah betul. Semak saiz bahagian 1.',petua3:`Cuba ${A[i]} dan ${N[j].join('%, ')}%.`,kenapa:i?'cols bahagi dari kiri ke kanan.':'rows bahagi dari atas ke bawah.'}};
const MENU4=()=>soalUrut('Pukul kod menu ikut turutan',['<nav>','<ul>','<li>','</ul>'],'nav kawasan menu, ul senarai, li satu pilihan.','nav, ul, li, tutup ul. Lepas tu baru tutup nav.');
const pautanQ=()=>{const[w,f]=satu([['Galeri','galeri.html'],['Skor','skor.html'],['Oyen','oyen.html'],['Roket','roket.html']]),A=['src','href','alt'],B=[w,f],set=[A,B,B],ok=m=>m[0]===1&&m[1]===1&&m[2]===0;return{soal:`Tekan ${S_(w)}, pergi ke ${S_(f)}`,tanda:'?',set,nama:['atribut','alamat','tulisan'],mula:mulaSalah(set,ok),papar:k=>{const[a,b,c]=nilai4(k,set);return KH(`<a «${a}»="«${b}»">«${c}»</a>`)},
 semak:m=>ok(m)?null:m[0]!==1?'src dan alt untuk gambar. Pautan guna atribut lain.':m[1]!==1?'Alamat mesti nama fail yang nak dibuka.':'Tulisan di tengah ialah apa yang pelawat nampak.',petua3:`Cuba href, ${f}, ${w}.`,kenapa:`href simpan alamat, ${w} yang pelawat tekan.`}};
const kucing4=(w,h)=>`<svg width="${w}" height="${h}" viewBox="0 0 80 60" preserveAspectRatio="none" aria-hidden="true"><rect width="80" height="60" fill="#ffe3b0"/><path d="M24 52V22l6-14 8 10h8l8-10 6 14v30z" fill="#ff9d3c"/><circle cx="35" cy="30" r="3.500" fill="#2a1f55"/><circle cx="50" cy="30" r="3.500" fill="#2a1f55"/><path d="M39 37h7l-3.500 4z" fill="#2a1f55"/></svg>`;
const saizQ=()=>{const W=[60,120,180],H=[60,90,120],i=R(0,2),j=R(0,2),set=[W,H],ok=m=>m[0]===i&&m[1]===j;return{soal:`Buat gambar lebar ${S_(W[i])}, tinggi ${S_(H[j])}`,tanda:'px',set,nama:['width','height'],mula:mulaSalah(set,ok),papar:k=>{const[a,b]=nilai4(k,set);return`${KH(`<img src="oyen.png" width="«${a}»" height="«${b}»">`)}<div class="lr-gb">${kucing4(a*.45,b*.45)}</div>`},
 semak:m=>ok(m)?null:m[0]!==i?`width ialah lebar. Sekarang ${W[m[0]]}, patutnya ${W[i]}.`:`height ialah tinggi. Sekarang ${H[m[1]]}, patutnya ${H[j]}.`,petua3:`Cuba width ${W[i]} dan height ${H[j]}.`,kenapa:'width lebar, height tinggi. Oyen nampak kemas!'}};
const IZIN4=()=>ambilQ('Nak guna gambar orang? Tangkap <strong>cara betul</strong>',['Minta\nizin','Tulis\nsumber','Lukis\nsendiri'],['Padam\nnama','Ambil\nje'],'Yang tu tak hormat hak cipta.','Minta izin, tulis sumber, atau buat sendiri.');
const BORANG4=['select','option','textarea','input'],borangQ=()=>padan4('Tag mana untuk setiap kerja?',BORANG4,tigaD([['Kotak senarai pilihan','select'],['Satu pilihan dalam senarai','option'],['Ruang menaip panjang','textarea'],['Butang Hantar','input']]),'select kotaknya, option isinya, textarea untuk menaip, input butang.','Padu! Borang kau dah lengkap.');
const komenQ=()=>{const A=[2,3,4],B=[10,20,30],i=R(0,2),j=R(0,2),set=[A,B],ok=m=>m[0]===i&&m[1]===j;return{soal:`Buat ${S_(A[i])} baris, ${S_(B[j])} lajur`,tanda:'?',set,nama:['rows','cols'],mula:mulaSalah(set,ok),papar:k=>{const[a,b]=nilai4(k,set);return`${KH(`<textarea rows="«${a}»" cols="«${b}»">`)}<div class="lr-gb"><span class="lr-tx" style="width:${b*5}px;height:${a*11}px"></span></div>`},
 semak:m=>ok(m)?null:m[0]!==i?`rows ialah baris. Patutnya ${A[i]}.`:`cols ialah lajur. Patutnya ${B[j]}.`,petua3:`Cuba rows ${A[i]}, cols ${B[j]}.`,kenapa:'rows untuk baris, cols untuk lajur huruf.'}};
const taipQ=()=>padan4('Pelawat patut pilih atau taip?',['Pilih','Taip'],mix([...mix([['Bulan lahir','Pilih'],['Negeri','Pilih'],['Tahap permainan','Pilih']]).slice(0,2),...mix([['Cadangan untuk game','Taip'],['Cerita pengalaman','Taip']]).slice(0,1)]),'Jawapan terhad boleh dipilih. Jawapan bebas kena taip.','Betul! Pilih kalau jawapannya terhad, taip kalau bebas.');
const SELECT4=()=>soalUrut('Pukul kod senarai ikut turutan',['<select>','<option>','</option>','</select>'],'Kotak senarai dulu, baru pilihan di dalamnya.','select balut semua option.');
const baikiT=(beza)=>{let e;do e=satu([['h1','p'],['p','h2'],['title','h1'],['li','p']]);while(e[0]===beza);const[x,y]=e,[w,v]=[['Kem Naga','Jom masuk!'],['Zon Robot','Bawa bateri.'],['Roket','Tiga, dua, satu!']][R(0,2)],S1=[`<${x}>`,`</${x}>`,`</${y}>`],S2=[`<${y}>`,`</${x}>`,`</${y}>`],set=[S1,S2],ok=m=>m[0]===1&&m[1]===2;return{t:x,soal:'Tag tutup rosak! Baiki dua-dua',tanda:'/',set,nama:['baris 1','baris 2'],mula:mulaSalah(set,ok),papar:k=>{const[a,b]=nilai4(k,set);return KH(`<${x}>${w}«${a}»`,`<${y}>${v}«${b}»`)},
 semak:m=>{if(ok(m))return null;const s=m[0]===1?1:0,t=[x,y][s],c=set[s][m[s]];return c[1]!=='/'?`Baris ${s+1}: ${c} tu tag buka. Tutup perlukan /.`:`Baris ${s+1}: buka <${t}>, jadi tutup dengan </${t}>.`},petua3:`Cuba </${x}> dan </${y}>.`,kenapa:'Setiap tag ditutup dengan pasangannya. Laman dah kemas!'}};
const interQ=()=>padan4('Pelawat guna apa untuk buat ni?',['Pautan','Senarai','Komen'],mix([satu([['Pindah ke laman lain','Pautan'],['Buka laman Galeri','Pautan']]),satu([['Pilih satu daripada lima','Senarai'],['Pilih bulan lahir','Senarai']]),satu([['Tulis pendapat','Komen'],['Beri cadangan','Komen']])]),'Pautan untuk pindah, senarai untuk pilih, komen untuk menulis.','Laman kau dah interaktif!');
const KITAR4=()=>soalUrut('Pukul kitaran membaiki laman',['Buka\nlaman','Cari\nsilap','Baiki\nkod','Simpan,\nbuka lagi'],'Tengok lamannya dulu dalam pelayar.','Buka, cari, baiki, simpan. Ulang sampai tak ada ralat.');

/* ---------- 4.1.1 ---------- */
LARIAN['4.1.1']={studio:true,
 kisah:'<h2>Larian Kelip: Meja Kod</h2><p>Raja Pepijat dah kacau semua <b>kotak ingatan</b> studio. Tukar isinya supaya tepat, dan kod game akan hidup semula.</p>',
 ingat:'<b>Ingat ni:</b> tetapkan ganti isi kotak. Tukar tambah atau tolak daripada isi yang ada. Darab guna *, bahagi guna /.',
 tema:STUDIO,
 bina(A){const K=susun(A);
  K.mula('MEJA KOD','#7db0ff',['Isi kotak','boleh berubah']);K.jalan(5);K.blok('pusing',[kotakQ()],2);K.poster();K.jalan(7,{pepijat:1,papan:['Pijak pepijat','dari atas']});
  K.pijak(soalPijak('Dalam kod, <strong>darab</strong> guna simbol apa?','*',['#','/'],'Bukan yang tu. Ingat operator dalam nota.','* untuk darab, / untuk bahagi.','/ untuk bahagi.'));K.reput();
  K.blok('pusing',[jenisD()],3,{besar:1});K.rahsia();K.pijak(soalPijak('skor ada 5. <strong>Tetapkan</strong> skor kepada 8. Sekarang?','8',['13','5'],'Tetapkan buang isi lama, bukan tambah.','Tetapkan ganti isi, jadi 8. Kalau tukar, baru jadi 13.','Isi lama dah hilang.'));
  K.lif();K.blok('kutip',[skorL()],5,{di:D5});K.jalan(6,{terbang:1});K.pijak(soalPijak('Jawapan pengguna disimpan dalam kotak <strong>apa</strong>?','jawapan',['skor','bendera'],'Blok tanya ada kotaknya sendiri.','Blok tanya simpan dalam jawapan.','Namanya sama dengan apa yang pengguna beri.'));
  K.akhir('pusing',[kotakQ(),kotakQ(),kotakQ()],2,{lebar:5.7})}};

/* ---------- 4.1.2 ---------- */
LARIAN['4.1.2']={studio:true,
 kisah:'<h2>Larian Kelip: Bilik Pilihan</h2><p>Semua pintu studio dah tersilap <b>syarat</b>. Baiki satu demi satu supaya pemain dapat hadiah yang betul.</p>',
 ingat:'<b>Ingat ni:</b> komputer semak dari atas. Syarat pertama yang benar terus dipakai, yang lain dilangkau.',
 tema:{...STUDIO,langit:['#2a0f22','#6a2850','#e08a4a'],k0:['#35152c','#401a35','#2d1226'],k1:['#8a3a5a','#9a4566','#7a324f'],kaki:'#240c1d',tanah:['#7a3a4a','#381622','#ffb35c','#5a2836']},
 bina(A){const K=susun(A),j=mix([0,1,2]);
  K.mula('BILIK PILIHAN','#ffb35c',['Syarat benar,','jalan terbuka']);K.jalan(5);K.blok('pusing',[syaratQ()],2);K.para();K.poster();K.pijak(jenisIf(j[0]));K.jalan(7,{pepijat:1});
  K.blok('pusing',[hadiahQ()],3,{besar:1});K.kelip();K.rahsia();K.pijak(soalPijak('Lorong 14 min, Titi 9 min, Neon 11 min. <strong>Paling cepat?</strong>','Titi',['Lorong','Neon'],'Cepat maksudnya masa paling sikit.','9 minit paling sikit, jadi Titi.','Banding 14, 9 dan 11.'));
  K.percik();K.blok('urut',[soalUrut('Susun syarat supaya semua pingat boleh dapat',['mata\n> 79','mata\n> 49','mata\n> 19','jika\ntidak'],'Yang paling susah kena semak dulu.','Besar dulu. Kalau > 19 di atas, Emas takkan keluar!')],4,{besar:1});K.pijak(jenisIf(j[1]));
  K.akhir('pusing',[hadiahQ(),hadiahQ(),hadiahQ()],3,{besar:1})}};

/* ---------- 4.1.3 ---------- */
LARIAN['4.1.3']={studio:true,
 kisah:'<h2>Larian Kelip: Studio Lukis</h2><p>Robot pelukis asyik tersasar! Set <b>gelungnya</b>: berapa kali ulang, dan berapa darjah nak pusing.</p>',
 ingat:'<b>Ingat ni:</b> satu pusingan penuh ialah 360 darjah. Bahagi dengan bilangan sisi, dapatlah sudut pusing.',
 tema:{...STUDIO,langit:['#160a34','#48267e','#c86ab0'],k0:['#23124c','#2b185a','#1c0e40'],k1:['#6238a0','#7044b0','#54308c'],kaki:'#170a34',tanah:['#4c2f80','#221244','#ffc928','#38225f']},
 bina(A){const K=susun(A),g=mix([0,1,2]),a=lukisQ(),f=[lukisQ(a.n)];f.push(lukisQ(f[0].n));f.push(lukisQ(f[1].n));
  K.mula('STUDIO LUKIS','#e0b0ff',['Ulang, pusing,','jadi bentuk']);K.jalan(5);K.blok('pusing',[a],2);K.gerak();K.jalan(7,{pepijat:1});K.pijak(gelungS(g[0]));K.poster();
  K.blok('kutip',[ulangL()],5,{di:D5});K.pegas();K.pijak(gelungS(g[1]));K.rahsia();K.ombak();K.blok('pusing',[ulangQ()],2);K.angin();K.jalan(6,{terbang:1});K.pijak(gelungS(g[2]));
  K.akhir('pusing',f,2,{lebar:5.7})}};

/* ---------- 4.1.4 ---------- */
LARIAN['4.1.4']={studio:true,
 kisah:'<h2>Larian Kelip: Bilik Projek</h2><p>Pelanggan dah tunggu game kuiz mereka, tapi semua fasa bercampur. Susun balik <b>dari faham masalah sampai siap</b>.</p>',
 ingat:'<b>Ingat ni:</b> analisis, reka bentuk, pengekodan, uji dan nyahpepijat, dokumentasi.',
 tema:{...STUDIO,langit:['#06202c','#125060','#5ab8a0'],k0:['#0b2f3c','#0f3a48','#092833'],k1:['#1f7a80','#288a8e','#196a70'],kaki:'#071f29',tanah:['#2a6a6a','#0f3034','#ff9ac0','#1c4c4e']},
 bina(A){const K=susun(A);
  K.mula('BILIK PROJEK','#7de3d0',['Rancang dulu,','baru bina']);K.jalan(5);K.blok('urut',[FASAU()],4,{besar:1,titi:1});K.poster();K.jalan(6,{pepijat:1});
  K.pijak(soalPijak('Fasa <strong>paling akhir</strong> projek?','Dokumentasi',['Analisis','Pengekodan'],'Dah siap uji, apa yang tinggal?','Dokumentasi: panduan untuk pengguna dan pengatur cara.','Tulis panduan supaya orang lain faham.'));
  K.tali();K.blok('pusing',[kuizQ()],2);K.para();K.rahsia();K.blok('pusing',[fasaQ()],3,{besar:1});K.kelip();
  K.pijak(soalPijak('Manual cara main untuk siapa? <strong>Dokumentasi apa?</strong>','Luaran',['Dalaman','Rahsia'],'Pemain di luar pasukan pembina.','Luaran untuk pengguna, dalaman untuk pengatur cara.','Dalaman tu untuk orang yang baca kod.'));
  K.blok('kutip',[ambilQ('Tangkap hasil fasa <strong>reka bentuk</strong>',['Pseudo-\nkod','Carta\nalir','Lakaran\nskrin'],['Game\nsiap','Laporan\npepijat'],'Itu datang lepas fasa reka bentuk.','Pseudokod, carta alir dan lakaran skrin.')],5,{di:D5});K.jalan(6,{terbang:1});
  K.akhir('pusing',[fasaQ(),fasaQ(),fasaQ()],3,{besar:1})}};

/* ---------- 4.1.5 ---------- */
LARIAN['4.1.5']={studio:true,
 kisah:'<h2>Larian Kelip: Makmal Ujian</h2><p>Ni sarang anak-anak Raja Pepijat! Cari <b>blok yang rosak</b>, baiki, dan halau mereka keluar daripada kod.</p>',
 ingat:'<b>Ingat ni:</b> ralat sintaks tak boleh jalan. Ralat logik bagi hasil salah. Ralat masa larian terhenti tengah jalan.',
 tema:{...STUDIO,langit:['#240a18','#6a1e38','#4a8ab8'],k0:['#331022','#3e152a','#2a0c1b'],k1:['#8a2e4e','#9c3a5a','#7a2744'],kaki:'#1f0814',tanah:['#33506a','#152434','#8ff0ff','#24394c']},
 bina(A){const K=susun(A);
  K.mula('MAKMAL UJIAN','#8ff0ff',['Banding hasil,','cari pepijat']);K.jalan(7,{pepijat:1});K.blok('pusing',[rosakQ()],3);K.poster();K.reput();K.jalan(6,{terbang:1});
  K.pijak(soalPijak('Kod jalan, tapi skor <strong>salah</strong>. Ralat apa?','Logik',['Sintaks','Masa\nlarian'],'Kod tu tak terhenti dan boleh dibaca.','Hasil salah tapi program jalan, itu ralat logik.','Silapnya pada cara fikir, bukan ejaan.'));
  K.blok('pusing',[ralatQ()],3,{besar:1});K.rahsia();K.gerak();K.blok('urut',[BAIKI4()],4,{besar:1});K.jalan(7,{pepijat:1});K.percik();
  K.pijak(soalPijak('Jalankan <strong>satu blok demi satu</strong>. Teknik apa?','Langkah demi\nlangkah',['Teka\nsahaja','Padam\nsemua'],'Cara tu tak tunjuk di mana silapnya.','Langkah demi langkah, sampai nampak blok yang silap.','Namanya sama macam caranya.'));
  K.akhir('pusing',[rosakQ(),rosakQ(),rosakQ()],3,{lebar:5.7})}};

/* ---------- 4.2.1 ---------- */
LARIAN['4.2.1']={studio:true,
 kisah:'<h2>Larian Kelip: Dinding Lakaran</h2><p>Studio nak buka <b>laman web</b> sendiri, tapi lakarannya dah terbang merata. Baca pesanan pelanggan dan susun semula.</p>',
 ingat:'<b>Ingat ni:</b> kumpul maklumat dulu, susun, lepas tu baru lakar. Struktur laman: linear, hierarki, cabang, roda.',
 tema:{...STUDIO,langit:['#062420','#176050','#e8c05a'],k0:['#0b332d','#0f3e36','#092a25'],k1:['#1f8068','#289074','#19705a'],kaki:'#07231e',tanah:['#6a5a2a','#302810','#7be0a0','#4c401e']},
 bina(A){const K=susun(A);
  K.mula('DINDING LAKARAN','#7be0a0',['Lakar dulu,','baru kod']);K.jalan(5);K.blok('pusing',[aturQ()],3,{besar:1});K.pegas();K.jalan(7,{pepijat:1});K.poster();
  K.blok('urut',[LAKAR4()],4,{besar:1});K.ombak();K.pijak(soalPijak('Lakaran setiap laman dipanggil <strong>apa</strong>?','Papan cerita',['Papan kekunci','Papan skor'],'Macam lakaran komik, satu kotak satu laman.','Papan cerita tunjuk rupa laman sebelum dibina.','Orang buat filem pun guna.'));
  K.rahsia();K.blok('kutip',[percayaQ()],5,{di:D5});K.lif();K.blok('pusing',[strukQ()],3,{besar:1});K.jalan(6,{terbang:1});
  K.pijak(soalPijak('Dari laman Kucing mesti balik ke <strong>utama</strong> dulu. Struktur?','Roda',['Linear','Hierarki'],'Laman utama duduk di tengah.','Roda: semua jalan lalu tengah.','Macam ruji basikal.'));
  K.akhir('pusing',[aturQ(),aturQ(),aturQ()],3,{besar:1})}};

/* ---------- 4.2.2 ---------- */
LARIAN['4.2.2']={studio:true,
 kisah:'<h2>Larian Kelip: Bilik Web</h2><p>Semua <b>tag</b> laman dah tercerai daripada pasangannya. Satukan balik buka dan tutup, dan laman akan muncul.</p>',
 ingat:'<b>Ingat ni:</b> tag tutup ada garis condong. h1 tajuk paling besar, h6 paling kecil, p perenggan.',
 tema:{...STUDIO,langit:['#0a1c3c','#1c5a8a','#ff8a7a'],k0:['#10284e','#15315c','#0d2142'],k1:['#2a6ea0','#357eb0','#235f8c'],kaki:'#0a1a34',tanah:['#8a3f4a','#401820','#8ff0ff','#642c36']},
 bina(A){const K=susun(A),a=tagKod(),f=[tagKod(a.t)];f.push(tagKod(f[0].t));f.push(tagKod(f[1].t));
  K.mula('BILIK WEB','#8ff0ff',['Buka tag,','tutup tag']);K.jalan(5);K.blok('pusing',[a],2,{besar:1});K.jalan(7,{pepijat:1});K.poster();K.gerak();
  K.pijak(soalPijak('Tulisan yang pelawat nampak duduk <strong>dalam tag mana</strong>?','<body>',['<head>','<title>'],'Yang tu tak keluar dalam kawasan laman.','body simpan semua yang nampak pada laman.','Badan laman.'));
  K.blok('urut',[RANGKA4()],4,{besar:1,titi:1});K.rahsia();K.blok('kutip',[tutupT()],5,{di:D5});K.angin();
  K.pijak(soalPijak('Fail laman web disimpan dengan hujung <strong>apa</strong>?','.html',['.png','.mp3'],'Itu untuk gambar atau bunyi.','.html supaya pelayar tahu itu laman web.','Sama macam nama bahasanya.'));K.jalan(6,{terbang:1});
  K.akhir('pusing',f,2,{besar:1,lebar:5.7})}};

/* ---------- 4.2.4 ---------- */
LARIAN['4.2.4']={studio:true,
 kisah:'<h2>Larian Kelip: Dewan Paparan</h2><p>Skrin dewan berpecah tak tentu hala. Bahagikan semula <b>bingkainya</b> dan pasang menu supaya pelawat tak sesat.</p>',
 ingat:'<b>Ingat ni:</b> rows bahagi dari atas ke bawah, cols dari kiri ke kanan. Menu guna nav, ul dan li.',
 tema:{...STUDIO,langit:['#101040','#2c3a9a','#ff9d5c'],k0:['#181850','#1f205e','#131344'],k1:['#3a4ab0','#4658c0','#303e9a'],kaki:'#0e0e38',tanah:['#a8562a','#4c2410','#8fb4ff','#7a3e1e']},
 bina(A){const K=susun(A),a=bingkaiQ(),f=[bingkaiQ(a.t)];f.push(bingkaiQ(f[0].t));f.push(bingkaiQ(f[1].t));
  K.mula('DEWAN PAPARAN','#ffb35c',['rows mendatar,','cols menegak']);K.jalan(5);K.blok('pusing',[a],2,{besar:1});K.poster();K.reput();K.jalan(7,{pepijat:1});
  K.pijak(soalPijak('Gambar lebar <strong>paling atas</strong> laman?','Banner',['Frame','Menu'],'Dia tunjuk nama atau iklan laman.','Banner macam papan tanda kedai.','Macam sepanduk.'));
  K.rahsia();K.blok('urut',[MENU4()],4,{besar:1,titi:1});K.tali();K.pijak(soalPijak('Satu <strong>pilihan</strong> dalam menu guna tag apa?','<li>',['<nav>','<ul>'],'Yang tu membalut, bukan satu pilihan.','li untuk satu barang dalam senarai.','Paling dalam sekali.'));
  K.kelip();K.blok('kutip',[ambilQ('Tangkap <strong>jenis menu</strong>',['Jatuh\nbawah','Pelbagai\ntingkat','Terapung'],['Berlagu','Terbang'],'Tak ada menu macam tu dalam nota.','Jatuh bawah, pelbagai tingkat dan terapung.')],5,{di:D5});K.jalan(6,{terbang:1});
  K.akhir('pusing',f,2,{besar:1,lebar:5.7})}};

/* ---------- 4.2.5 ---------- */
LARIAN['4.2.5']={studio:true,
 kisah:'<h2>Larian Kelip: Galeri Studio</h2><p>Pautan galeri semuanya putus, gambar pula dah kemek. Sambung balik <b>pintu ke laman lain</b>!</p>',
 ingat:'<b>Ingat ni:</b> a dan href untuk pautan. img dan src untuk gambar. alt keluar kalau gambar tak jumpa.',
 tema:{...STUDIO,langit:['#0a2240','#2460a0','#ffc07a'],k0:['#0f2c52','#143660','#0c2444'],k1:['#2f72b0','#3a82c0','#275f98'],kaki:'#081b33',tanah:['#3a6a4a','#183020','#ffb35c','#294c35']},
 bina(A){const K=susun(A);
  K.mula('GALERI STUDIO','#ffc07a',['Pautan ialah','pintu laman']);K.jalan(5);K.blok('pusing',[pautanQ()],3,{besar:1});K.para();K.jalan(7,{pepijat:1});
  K.pijak(soalPijak('Logo kena <strong>tajam</strong>, kualiti tak hilang. Format?','PNG',['MP3','JPEG'],'MP3 untuk bunyi, JPEG kurangkan kualiti.','PNG mampat tanpa hilang kualiti.','Tiga huruf, bermula dengan P.'));K.poster();
  K.blok('pusing',[saizQ()],2);K.pegas();K.rahsia();K.pijak(soalPijak('Gambar tak jumpa. Teks <strong>apa</strong> yang keluar?','alt',['src','width'],'src alamat gambar, width lebarnya.','alt ialah teks ganti untuk gambar.','Teks alternatif.'));
  K.percik();K.blok('kutip',[IZIN4()],5,{di:D5});K.gerak();K.jalan(6,{terbang:1});K.pijak(soalPijak('Gambar yang <strong>bergerak</strong>. Format?','GIF',['JPEG','PNG'],'Yang tu gambar diam.','GIF boleh simpan beberapa gambar jadi animasi.','Selalu nampak dalam mesej kelakar.'));
  K.akhir('pusing',[pautanQ(),pautanQ(),pautanQ()],3,{besar:1})}};

/* ---------- 4.2.7 ---------- */
LARIAN['4.2.7']={studio:true,
 kisah:'<h2>Larian Kelip: Kaunter Pelawat</h2><p>Pelawat dah beratur, tapi borang kaunter tak lengkap. Pasang <b>senarai pilihan</b> dan <b>ruang komen</b> untuk mereka.</p>',
 ingat:'<b>Ingat ni:</b> select dan option untuk pilih. form, textarea dan input untuk menulis dan hantar.',
 tema:{...STUDIO,langit:['#280a2c','#702a6a','#7ac0d8'],k0:['#36123a','#421846','#2d0e30'],k1:['#8e3e86','#9e4a94','#7c3474'],kaki:'#220824',tanah:['#2a6078','#102a38','#ff9ad0','#1e465a']},
 bina(A){const K=susun(A);
  K.mula('KAUNTER PELAWAT','#ff9ad0',['Pilih atau taip,','tanya pelawat']);K.jalan(5);K.blok('pusing',[taipQ()],3);K.poster();K.jalan(7,{pepijat:1});K.ombak();
  K.blok('urut',[SELECT4()],4,{besar:1,titi:1});K.pijak(soalPijak('Kenapa senarai pilihan <strong>bagus</strong>?','Tak salah\neja',['Lebih\nbising','Boleh tulis\napa saja'],'Senarai cuma benarkan pilihan yang ada.','Semua orang pilih ejaan yang sama.','Ingat Selangor, Slangor, selngor?'));
  K.rahsia();K.blok('pusing',[komenQ()],2);K.lif();K.jalan(6,{terbang:1});K.blok('pusing',[borangQ()],3,{besar:1});K.reput();
  K.pijak(soalPijak('Kotak menaip dan butang duduk <strong>dalam tag apa</strong>?','<form>',['<title>','<li>'],'Tag tu untuk tajuk atau senarai.','form ialah borang yang balut semuanya.','Borang dalam bahasa Inggeris.'));
  K.akhir('pusing',[borangQ(),borangQ(),borangQ()],3,{besar:1})}};

/* ---------- 4.2.9 ---------- */
LARIAN['4.2.9']={studio:true,
 kisah:'<h2>Larian Kelip: Menara Pelancar</h2><p>Hari pelancaran! Tapi Raja Pepijat sempat rosakkan beberapa tag. <b>Baiki, simpan, buka semula</b>, dan hidupkan menara.</p>',
 ingat:'<b>Ingat ni:</b> periksa dalam pelayar, cari baris salah, baiki, simpan, buka semula. Ulang sampai bersih.',
 tema:{...STUDIO,langit:['#04182c','#0f4a6a','#ff7a7a'],k0:['#092640','#0d304e','#071f35'],k1:['#1f6a8c','#287a9c','#195a78'],kaki:'#04172a',tanah:['#1f7a70','#0c3430','#ff8a9a','#165a54']},
 bina(A){const K=susun(A),a=baikiT(),f=[baikiT(a.t)];f.push(baikiT(f[0].t));f.push(baikiT(f[1].t));
  K.mula('MENARA PELANCAR','#ff9aa8',['Semak semua,','baru lancar']);K.jalan(5);K.blok('pusing',[a],2,{besar:1});K.kelip();K.jalan(7,{pepijat:1});K.poster();
  K.blok('urut',[KITAR4()],4,{besar:1});K.pijak(soalPijak('Komen dalam kod. Pelawat <strong>nampak</strong> tak?','Tak nampak',['Nampak','Berkelip'],'Pelayar langkau komen.','Komen cuma untuk orang yang baca kod.','Komen ialah nota untuk diri sendiri.'));
  K.angin();K.rahsia();K.blok('pusing',[interQ()],3,{besar:1});K.para();K.jalan(6,{terbang:1});
  K.pijak(soalPijak('Laman <strong>pertama</strong> sesebuah tapak web?','Homepage',['Domain','Frameset'],'Domain ialah nama alamatnya.','Homepage, iaitu laman utama.','Rumah, tempat semua orang mula.'));
  K.akhir('pusing',f,2,{besar:1,lebar:5.7})}};

/* ---------- Cabaran Bab 4 ---------- */
const mataBos=()=>{let n,D,b;const o=satu(['>','<']);do{n=satu([20,49,50,79]);D=mix([n,n+1,n-1,n+satu([-12,12])]);b=D.map(d=>banding(d,o,n)?'1':'0').join('')}while(!+b||b==='1111');return{soal:`Nyalakan skor yang benar${KS(`kawal: jika skor ${o} ${n} maka`)}`,sasar:b,nilai:D,tanda:'?',petua:`${n} ${o} ${n} tu palsu, jadi ${n} tak dikira.`,kenapa:`Yang benar: ${D.filter(d=>banding(d,o,n)).join(', ')}.`}};
LARIAN.C4={studio:true,
 kisah:'<h2>Skrin Gergasi Raja Pepijat</h2><p>Malam pelancaran, tapi dia dah rampas <b>skrin gergasi</b>! Jawab soalan untuk <b>pecahkan perisai</b>, lepas tu <b>lompat atas kepala dia</b>. Lima perisai semuanya.</p>',
 ingat:'<b>Bab 4 dalam satu ayat:</b> simpan data, pilih ikut syarat, ulang ikut gelung, baiki ralat, dan bina laman dengan tag.',
 menang:'Skrin gergasi menyala! Game Kem Studio dah dilancarkan!',pergi:'Huh! Game kau best sangat, aku pun nak main!',
 tema:{...STUDIO,langit:['#0a0820','#2c1a5c','#c04a7a']},
 bina(A){const K=susun(A),W=[[2.8,5],[5.5,5],[8.2,5],[10.9,5]];
  K.mula('RAJA PEPIJAT','#ff8fb0',['Dia tunggu di','skrin gergasi']);K.jalan(7,{pepijat:1});K.pijak(gelungS(R(0,2)));K.poster();K.kelip();K.jalan(6,{terbang:1});K.rahsia();K.gerak();K.jalan(6,{gerai:0});
  K.arena([
   {jenis:'pola',soal:mataBos(),n:4,kuasa:['anak'],rehat:7,ejek:'Skrin ni aku punya! Anak-anak, serang!'},
   {jenis:'urut',soal:RANGKA4(),n:4,w:120,di:W,kuasa:['hujan','anak'],rehat:6.5,hujan:2,ejek:'Aku campak semua tag kau!'},
   {jenis:'pusing',soal:lukisQ(),n:2,kuasa:['hentak','hujan'],rehat:6,hujan:2,ejek:'Pusing-pusing, biar kau pening!'},
   {jenis:'kutip',soal:ulangL(3),n:4,di:[[5.6,6.3],[7.8,5.3],[10,6.3],[12.2,5.3]],kuasa:['gelap','hujan'],rehat:6.5,hujan:2,ejek:'Aku padam semua lampu studio!'},
   {jenis:'pusing',soal:rosakQ(),n:3,kuasa:['hentak','hujan','anak'],rehat:5.2,hujan:3,ejek:'Pepijat terakhir aku. Cubalah baiki!'}],
   {kena:'Kena! Beberapa petak skrin dah terbuka.',suis:'Raja Pepijat dah kalah! Lari ke suis dan hidupkan skrin gergasi!'},'studio')}};
