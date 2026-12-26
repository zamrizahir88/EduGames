// Larian Kelip Bab 3: Kem Dapur Robot. Guna susun() dan pembina soalan daripada larian-bab2.js
const DAPUR={langit:['#2a0f0a','#5a2412','#a8501f'],tanah:['#7a4a2a','#3a1f10','#ffb35c','#5a3218'],k0:['#3a170d','#431b10','#33140b'],k1:['#8a3f1c','#9a4a20','#7a3718'],kaki:'#26100a'};
// pseudokod kecil dalam kotak soalan. Dua ruang di depan = masuk ke dalam
const KD=(...L)=>`<span class="lr-kd">${L.map(t=>`<span style="--d:${t.match(/^ */)[0].length/2}">${t.trim()}</span>`).join('')}</span>`;
const LT_='&lt;',GT_='&gt;',opNama={'<':LT_,'>':GT_},opT=o=>opNama[o]||o,banding=(v,o,n)=>({'<':v<n,'≤':v<=n,'>':v>n,'≥':v>=n,'=':v===n})[o];
const RES3=()=>mix([['teh ais',['Didihkan\nair','Bancuh\nteh','Masuk\nais','Hidang\nteh']],['kek cawan',['Bancuh\nadunan','Isi ke\ncawan','Bakar\nkek','Hias\nkek']],['nasi goreng',['Panaskan\nkuali','Tumis\nbawang','Masuk\nnasi','Hidang\nnasi']],['sandwic',['Bentang\nroti','Letak\ntelur','Tutup\nroti','Potong\ndua']],['bubur',['Basuh\nberas','Rebus\nberas','Tambah\ngaram','Hidang\nbubur']]]);
const resepi=x=>soalUrut(`Pukul langkah ${S_(x[0])} ikut turutan`,x[1],'Robot ikut bulat-bulat. Apa yang mesti siap dulu?',rata3(x[1])+'.');
const rata3=L=>L.map(t=>t.replace('\n',' ')).join(', ');
const TUGAS=['Mula','Data','Proses','Soalan'],RUPA=['Bujur','Condong','Segi empat','Berlian'];
const bentukQ=()=>{const m=mix([0,1,2,3]).slice(0,3);return{soal:'Tukar blok supaya padan dengan bentuk carta alir',tanda:'?',set:m.map(()=>TUGAS),nama:m.map(i=>RUPA[i]),mula:m.map(i=>(i+1)%4),
 papar:()=>`<div class="lr-rupa">${m.map(i=>`<svg viewBox="-2 -2 54 36" aria-hidden="true">${['<rect y="5" width="50" height="22" rx="11"/>','<path d="M9 5h41l-9 22H0z"/>','<rect y="5" width="50" height="22" rx="3"/>','<path d="M25 0l25 16-25 16L0 16z"/>'][i]}</svg>`).join('')}</div>`,
 semak:n=>{const s=n.findIndex((v,i)=>v!==m[i]);return s<0?null:`Bentuk ${RUPA[m[s]].toLowerCase()} belum padan.`},petua3:'Bujur mula, condong data, segi empat proses, berlian soalan.',kenapa:'Ngam! Setiap bentuk ada tugasnya sendiri.'}};
const jelasL=()=>mix([
 ambilQ('Tangkap arahan yang <strong>jelas</strong>',['Kacau\n2 minit','Tambah\n3 sudu','Potong\n8 keping'],['Kacau\nsekejap','Tambah\nsikit'],'Berapa lama? Berapa banyak? Robot tak tahu.','Semua ada nombor, jadi robot tak perlu teka.'),
 ambilQ('Tangkap arahan yang <strong>jelas</strong>',['Maju\n4 petak','Bakar\n180 °C','Rehat\n5 minit'],['Maju\njauh sikit','Bakar\npanas-panas'],'Arahan tu tak boleh diukur.','4 petak, 180 °C, 5 minit. Semua boleh disemak.')]);

/* ---------- pilihan ---------- */
// cari pengendali yang betul daripada tiga data contoh
const opQ3=()=>{const[v,p]=satu([['umur','Boleh masuk'],['suhu','Hidup kipas'],['baki','Isi stok'],['berat','Guna troli']]),n=R(5,30),O=['=','<','>','≤','≥'],o=satu(O.slice(1)),D=[n-1,n,n+1];return{soal:'Pilih simbol supaya jadual ni betul',tanda:'?',set:[O],nama:['simbol'],mula:[0],
 papar:k=>{const x=O[k.lampu[0].n];return`<div class="lr-dua">${KD(`JIKA ${v} <i>${opT(x)}</i> ${n}`,`  PAPAR "${p}"`)}<table class="lr-uji"><tr>${D.map(d=>`<td>${d}</td>`).join('')}</tr><tr>${D.map(d=>`<td>${banding(d,o,n)?'✓':'✗'}</td>`).join('')}</tr></table></div>`},
 semak:([i])=>{const s=D.find(d=>banding(d,O[i],n)!==banding(d,o,n));return s===undefined?null:`Cuba ${s}: ${s} ${O[i]} ${n} ${banding(s,O[i],n)?'benar':'palsu'}, tapi jadual kata ${banding(s,o,n)?'✓':'✗'}.`},petua3:`${o==='≥'||o==='≤'?`${n} pun ✓, jadi guna simbol yang ada garis bawah.`:`${n} ✗, jadi simbol tak ada garis bawah.`}`,kenapa:`${v} ${o} ${n}. Semua data contoh padan!`}};
// nyalakan nombor yang memenuhi syarat
const benarQ=()=>{let o,n,D,b;do{o=satu(['<','>','≤','≥']);n=R(4,15);D=mix([n,n-1,n+1,n+satu([-3,-2,2,3])]);b=D.map(d=>banding(d,o,n)?'1':'0').join('')}while(!+b||b==='1111');return{soal:`Nyalakan nilai n yang benar: ${S_(`n&nbsp;${opT(o)}&nbsp;${n}`)}`,sasar:b,nilai:D,tanda:'?',petua:`${o==='≥'||o==='≤'?`Garis bawah maksudnya ${n} pun dikira.`:`Tak ada garis bawah, jadi ${n} tak dikira.`}`,kenapa:`Yang benar: ${D.filter(d=>banding(d,o,n)).join(', ')}.`}};
const gredQ=()=>{const[t,u,G,H]=satu([['Tentukan saiz setiap telur','g',['Besar','Sedang','Kecil'],[60,50]],['Tentukan harga setiap umur','thn',['Dewasa','Remaja','Kanak'],[18,12]],['Tentukan api setiap suhu','°C',['Tutup','Kecil','Besar'],[200,150]]]),D=mix([H[0]+satu([0,4]),satu([H[1],H[0]-1]),H[1]-satu([1,5])]),a=D.map(d=>d>=H[0]?0:d>=H[1]?1:2);return{soal:t,tanda:'?',set:a.map(()=>G),nama:D.map(d=>`${d} ${u}`),mula:a.map(i=>(i+1)%3),papar:()=>KD(`JIKA ≥ ${H[0]}: ${G[0]}`,`JIKA ≥ ${H[1]}: ${G[1]}`,`JIKA TIDAK: ${G[2]}`),
 semak:n=>{const s=n.findIndex((v,i)=>v!==a[i]);return s<0?null:`Semak ${D[s]} ${u} dari syarat paling atas.`},petua3:`${D.map((d,i)=>`${d} ${G[a[i]]}`).join(', ')}.`,kenapa:'Tepat! Syarat pertama yang benar terus dipakai.'}};

/* ---------- gelung ---------- */
const gelungNo=()=>{const N=[2,3,4,5],n=satu(N),d=satu([2,3,4,5]),t=n*d,b=satu(['jumlah','gula','telur']);return{soal:`Set gelung supaya ${b} jadi ${S_(t)}`,tanda:t,set:[N,N],nama:['ulang','tambah'],mula:[0,0].map(()=>n===2||d===2?3:0),
 papar:k=>{const x=N[k.lampu[0].n],y=N[k.lampu[1].n];return KD(`${b} = 0`,`UNTUK bil = 1 HINGGA <i>${x}</i>`,`  TAMBAH <i>${y}</i> kepada ${b}`)},
 semak:([i,j])=>{const z=N[i]*N[j];return z===t?null:`${N[i]} kali tambah ${N[j]} jadi ${z}. ${z<t?`Kurang ${t-z}.`:`Terlebih ${z-t}.`}`},petua3:`Cuba ulang ${n} kali, tambah ${d}.`,kenapa:`Siap! Gelung tu bagi tepat ${t}.`}};
// jalankan gelung kecil. pulang senarai output
const larian=(a,o,b,d)=>{const L=[];let n=a;while(banding(n,o,b)&&L.length<8){L.push(n);n+=d}return L};
const keluarQ=(m=4)=>{const turun=Math.random()<.35,d=(turun?-1:1)*R(1,3),a=turun?R(14,18):R(1,5),o=turun?'≥':satu(['≤','<']),z=a+d*(m-1),b=o==='<'?z+d:z,s=larian(a,o,b,d).map(String),x=String(z+d);return{siri:s,teks:true,awal:[],huruf:[...s,x],soal:`Tangkap output ikut turutan${KD(`n = ${a}`,`SELAGI n ${opT(o)} ${b}`,'  PAPAR n',`  ${turun?'TOLAK':'TAMBAH'} ${Math.abs(d)}`)}`,tanda:'?',petua:`Mula dengan ${a}, ${turun?'tolak':'tambah'} ${Math.abs(d)} setiap pusingan.`,kenapa:`${s.join(', ')}. ${x} tak keluar sebab syaratnya dah palsu.`}};
const GEL3=['UNTUK','SELAGI','ULANG-\nSEHINGGA'],gelungP=i=>soalPijak([['Goncang <strong>5 kali</strong>. Gelung mana?'],['Selagi ada pinggan kotor, basuh. Mungkin <strong>tak ada langsung</strong>.'],['Rasa dulu, tambah garam, ulang sampai <strong>sedap</strong>.']][i][0],GEL3[i],GEL3.filter((_,j)=>j!==i),['Bilangannya dah tahu.','Syarat mesti diuji dulu.','Buat dulu sekali, baru uji.'][i],['UNTUK, sebab dah tahu 5 kali.','SELAGI uji dulu. Kalau tak ada, terus langkau.','ULANG-SEHINGGA buat dulu, baru uji.'][i]);

/* ---------- ralat ---------- */
const baikiQ=()=>{const O=['≤','<'],z=R(4,6),A=[0,1,2],B=[z-1,z,z+1],D=[1,2],sasar=larian(1,'≤',z,1).join(' '),r=R(0,2),mula=[r===0?0:1,0,r===1?0:1,r===2?1:0],J=n=>larian(A[n[0]],O[n[1]],B[n[2]],D[n[3]]);return{soal:`Baiki kod. Patut keluar ${S_('1&nbsp;–&nbsp;'+z)}`,tanda:'?',set:[A,O,B,D],nama:['mula','simbol','had','tambah'],mula,
 papar:k=>{const n=k.lampu.map(l=>l.n);return`<div class="lr-dua">${KD(`n = <i>${A[n[0]]}</i>`,`SELAGI n <i>${opT(O[n[1]])}</i> <i>${B[n[2]]}</i>`,`  PAPAR n, TAMBAH <i>${D[n[3]]}</i>`)}<div class="lr-out">Keluar:<br><b>${J(n).join(' ')||'tiada'}</b></div></div>`},
 semak:n=>{const s=J(n);return s.join(' ')===sasar?null:`Keluar ${s.join(', ')||'kosong'}. ${s[0]!==1?'Nombor mula belum betul.':s[1]!==2?'Lompatannya terlalu besar.':s.at(-1)<z?`${z} belum keluar.`:'Terlebih nombor.'}`},petua3:`Cuba mula 1, ≤, ${z}, tambah 1.`,kenapa:`Dah betul: ${sasar.replaceAll(' ',', ')}.`}};
const operasiQ=()=>{const O=['+','−','×'],F=[(a,b)=>a+b,(a,b)=>a-b,(a,b)=>a*b],[t,a,b,f,g]=satu([['Harga 3 kek RM5, kupon RM2',3,5,2,1],['4 dulang, 6 biskut sedulang, tambah 5',4,6,2,0],['2 kotak, 8 biji sekotak, 3 pecah',2,8,2,1]]),c=+t.match(/(\d+)( pecah)?$/)[1],h=F[g](F[f](a,b),c);return{soal:t,tanda:h,set:[O,O],nama:['pertama','kedua'],mula:[0,2],
 papar:k=>{const[i,j]=k.lampu.map(l=>l.n);return`<div class="lr-dua">${KD(`x = ${a} <i>${O[i]}</i> ${b}`,`x = x <i>${O[j]}</i> ${c}`)}<div class="lr-out">Dapat <b>${F[j](F[i](a,b),c)}</b><br>Patut <b>${h}</b></div></div>`},
 semak:([i,j])=>{const z=F[j](F[i](a,b),c);return i===f&&j===g?null:z===h?'Jumlahnya kena, tapi kiraannya tak ikut cerita.':`Dapat ${z}, patutnya ${h}. Satu simbol tak kena.`},petua3:`Cuba ${O[f]} dulu, lepas tu ${O[g]}.`,kenapa:`${a} ${O[f]} ${b} ${O[g]} ${c} = ${h}. Ralat dah dibaiki!`}};

/* ---------- robot di petak ---------- */
const PANAH=['↑','→','↓','←'],HALA=[[0,-1],[1,0],[0,1],[-1,0]];
const arahQ=n=>{const W=4,H=3;let P,A;do{let x=R(0,W-1),y=R(0,H-1);P=[[x,y]];A=[];while(A.length<n){const o=mix([0,1,2,3]).find(d=>{const X=x+HALA[d][0],Y=y+HALA[d][1];return X>=0&&Y>=0&&X<W&&Y<H&&!P.some(p=>p[0]===X&&p[1]===Y)});if(o===undefined)break;x+=HALA[o][0];y+=HALA[o][1];A.push(o);P.push([x,y])}}while(A.length<n||new Set(A).size<2);
 const di=(x,y)=>P.some(p=>p[0]===x&&p[1]===y),K=P[n];
 // tepi laluan jadi kaunter, supaya setiap arahan penting
 const jejak=a=>{let[x,y]=P[0];const L=[[x,y]];for(let i=0;i<a.length;i++){x+=HALA[a[i]][0];y+=HALA[a[i]][1];if(!di(x,y))return{L,langgar:i};L.push([x,y])}return{L}};
 return{soal:'Hantar robot ke <strong>K</strong>',tanda:'K',set:A.map(()=>PANAH),nama:A.map((_,i)=>String(i+1)),mula:A.map((d,i)=>(d+1+(i%2))%4),
 papar:k=>{const{L,langgar}=jejak(k.lampu.map(l=>l.n));let q='';for(let y=0;y<H;y++)for(let x=0;x<W;x++)q+=`<rect x="${x*30+1}" y="${y*30+1}" width="28" height="28" rx="6" fill="${x===K[0]&&y===K[1]?'#ffc928':di(x,y)?'#ffe3bf':'#6b2f12'}"/>`;const e=L.at(-1);
  return`<div class="lr-peta"><svg viewBox="0 0 ${W*30} ${H*30}" role="img" aria-label="Peta dapur">${q}<text x="${K[0]*30+15}" y="${K[1]*30+22}" text-anchor="middle" font-size="19" font-weight="900" fill="#2a1f55">K</text><path d="M${L.map(p=>`${p[0]*30+15} ${p[1]*30+15}`).join('L')}" fill="none" stroke="#0f7c80" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect x="${P[0][0]*30+6}" y="${P[0][1]*30+6}" width="18" height="18" rx="6" fill="#2ec4c6" stroke="${langgar===0?'#e0324f':'#17113b'}" stroke-width="${langgar===0?4:2.5}"/>${L.length>1?`<circle cx="${e[0]*30+15}" cy="${e[1]*30+15}" r="6" fill="${langgar===undefined?'#0f7c80':'#e0324f'}"/>`:''}</svg></div>`},
 semak:a=>{const{L,langgar}=jejak(a);if(langgar!==undefined)return`Arahan ${langgar+1} langgar kaunter. Tukar blok ${langgar+1}.`;const e=L.at(-1);return e[0]===K[0]&&e[1]===K[1]?null:'Robot belum sampai ke K.'},petua3:`Cuba ${A.map(d=>PANAH[d]).join(' ')}.`,kenapa:'Sampai! Setiap arahan kena pada tempatnya.'}};
const hargaL=()=>{const h=R(3,5),d=R(1,2),a=[1,2,3,4].map(i=>String(i*h-(i>=3?d:0)));return{siri:a,teks:true,awal:[],huruf:[...a,String(3*h)],soal:`Tangkap harga ikut turutan${KD('UNTUK bil = 1 HINGGA 4',`  harga = bil × ${h}`,`  JIKA bil ≥ 3, TOLAK ${d}`,'  PAPAR harga')}`,tanda:'RM',petua:`bil 1 dan 2 tiada potongan. Mula bil 3, tolak ${d}.`,kenapa:`${a.join(', ')}. Bil 3 dan 4 dapat potongan.`}};

/* ---------- 3.1 ---------- */
LARIAN['3.1']={dapur:true,
 kisah:'<h2>Larian Kelip: Lorong Resipi</h2><p>Raja Pepijat campur aduk semua resipi. Robot dapur dah pening! Susun <b>langkah yang betul</b> dan buka jalan ke ketuhar besar.</p>',
 ingat:'<b>Ingat ni:</b> algoritma mesti jelas, ikut urutan, dan ada penamat. Carta alir guna bentuk, pseudokod guna ayat.',
 tema:DAPUR,
 bina(A){const K=susun(A),r=RES3().map(resepi),j=jelasL(),s=mix([0,1,2,3]),SO=['Bentuk untuk <strong>mula dan tamat</strong>?','Bentuk untuk <strong>input dan output</strong>?','Bentuk untuk <strong>satu tindakan</strong>?','Bentuk untuk <strong>soalan ya atau tidak</strong>?'];const pj=i=>soalPijak(SO[i],RUPA[i],mix(RUPA.filter((_,x)=>x!==i)).slice(0,2),'Bukan bentuk tu. Ingat balik carta alir.',`${RUPA[i]}: ${TUGAS[i].toLowerCase()}.`,'Berlian bertanya, condong bawa data, segi empat buat kerja, bujur di hujung.');
  K.mula('LORONG RESIPI','#ffb35c',['Kumpul cahaya','sepanjang dapur']);K.jalan(6);K.blok('urut',[r[0]],4,{besar:1});K.poster();K.jalan(7,{pepijat:1,papan:['Pijak pepijat','dari atas']});K.pijak(pj(s[0]));K.para();
  K.blok('kutip',[j[0]],5,{di:D5});K.rahsia();K.tali();K.pijak(pj(s[1]));K.blok('pusing',[bentukQ()],3,{besar:1});K.pegas();
  K.pijak(soalPijak('Baris <strong>terakhir</strong> pseudokod?','TAMAT',['MULA','JIKA'],'Baris terakhir mesti tutup algoritma.','MULA di atas, TAMAT di bawah.','Apa lawan MULA?'));
  K.akhir('urut',r.slice(1,4),4,{besar:1})}};

/* ---------- 3.1.1 ---------- */
LARIAN['3.1.1']={dapur:true,
 kisah:'<h2>Larian Kelip: Dua Cabang</h2><p>Setiap pintu dapur ada <b>syarat</b>. Pilih simbol yang betul, dan pintu tu akan terbuka untuk kau.</p>',
 ingat:'<b>Ingat ni:</b> JIKA syarat benar, buat ini. JIKA TIDAK, buat yang lain. ≥ dan ≤ terima nombor yang sama.',
 tema:{...DAPUR,langit:['#2a0a18','#6a1a30','#d9604a'],k0:['#3a1020','#451426','#330d1b'],k1:['#a03a4a','#b04654','#8e3040'],kaki:'#260a14',tanah:['#7a3a3a','#3a1818','#ff9a8a','#5a2828']},
 bina(A){const K=susun(A),n=R(6,20);
  K.mula('DUA CABANG','#ff9ab0',['Syarat benar,','pintu terbuka']);K.jalan(5);K.blok('pusing',[opQ3()],1,{besar:1});K.poster();K.reput();
  K.pijak(soalPijak(`Umur ${n}. JIKA umur ≥ ${n}, masuk. <strong>Jadi?</strong>`,'Masuk',['Tak boleh'],`${n} sama dengan ${n}. ≥ terima yang sama.`,`${n} ≥ ${n} benar, jadi boleh masuk.`));
  K.jalan(7,{pepijat:1});K.blok('pola',[benarQ()],4);K.gerak();K.rahsia();K.pijak(soalPijak('Merah, kuning, hijau. Tiga tindakan. <strong>Pilihan apa?</strong>','Pelbagai',['Tunggal','Dwi'],'Kira berapa tindakan berbeza.','Lebih daripada dua, jadi pelbagai pilihan.','Tunggal satu, dwi dua.'));
  K.percik();K.blok('pusing',[gredQ()],3,{besar:1});K.lif();K.jalan(6,{terbang:1});K.pijak(soalPijak('Ada tiket, masuk. Tak ada, beli dulu. <strong>Pilihan apa?</strong>','Dwi',['Tunggal','Pelbagai'],'Ada dua tindakan di situ.','Dua tindakan, pilih satu. Itu dwipilihan.','Kira tindakannya: masuk, atau beli.'));
  K.akhir('pusing',[opQ3(),opQ3(),opQ3()],1,{lebar:5.7,besar:1})}};

/* ---------- 3.1.2 ---------- */
LARIAN['3.1.2']={dapur:true,
 kisah:'<h2>Larian Kelip: Gelung Periuk</h2><p>Periuk besar tak berhenti berpusing! Set <b>gelung</b> supaya dia ulang dengan bilangan yang tepat, tak kurang dan tak lebih.</p>',
 ingat:'<b>Ingat ni:</b> UNTUK bila tahu berapa kali. SELAGI uji dulu. ULANG–SEHINGGA buat dulu, baru uji.',
 tema:{...DAPUR,langit:['#062024','#125258','#5ab0a0'],k0:['#0b3034','#0e383c','#09292c'],k1:['#1f7a7c','#28888a','#196a6c'],kaki:'#082226',tanah:['#3a5a5a','#182c2c','#7de3d0','#2a4444']},
 bina(A){const K=susun(A),g=mix([0,1,2]);
  K.mula('GELUNG PERIUK','#7de3e0',['Ulang sampai','syarat cukup']);K.jalan(5);K.blok('pusing',[gelungNo()],2);K.tali();K.jalan(6,{pepijat:1});K.pijak(gelungP(g[0]));K.ombak();K.poster();
  K.blok('kutip',[keluarQ()],5,{di:D5});K.pegas();K.pijak(gelungP(g[1]));K.rahsia();K.kelip();K.blok('pusing',[gelungNo()],2);K.angin();K.jalan(6,{terbang:1});K.pijak(gelungP(g[2]));
  K.akhir('kutip',[keluarQ(),keluarQ(),keluarQ()],5,{di:D5,lebar:9.6})}};

/* ---------- 3.1.3 ---------- */
LARIAN['3.1.3']={dapur:true,
 kisah:'<h2>Larian Kelip: Bengkel Ralat</h2><p>Raja Pepijat dah rosakkan kod robot. Tengok apa yang keluar, banding dengan apa yang patut keluar, dan <b>baiki satu demi satu</b>.</p>',
 ingat:'<b>Ingat ni:</b> robot ikut arahan. Kalau hasil salah, cari langkah yang salah. Semak dengan data contoh.',
 tema:{...DAPUR,langit:['#160a30','#4a2478','#c05a9a'],k0:['#231248','#2b1854','#1d0f3e'],k1:['#64389a','#7244aa','#563088'],kaki:'#170b30',tanah:['#4a3a6a','#201838','#c0a0ff','#382a54']},
 bina(A){const K=susun(A),r=RES3().map(resepi);
  K.mula('BENGKEL RALAT','#d8b0ff',['Banding hasil,','cari silapnya']);K.jalan(5);K.blok('pusing',[operasiQ()],2);K.para();K.jalan(7,{pepijat:1});
  K.pijak(soalPijak('Resipi: hidang, masak, potong. <strong>Ralat apa?</strong>','Urutan\nsalah',['Tiada\nralat','Robot\nrosak'],'Boleh ke hidang sebelum masak?','Langkahnya ada, tapi urutannya salah.','Tengok turutannya.'));
  K.poster();K.blok('pusing',[baikiQ()],4);K.reput();K.rahsia();K.pijak(soalPijak('Semakan yang guna <strong>data contoh</strong>?','Semakan\nmeja',['Langkah demi\nlangkah','Teka\nsahaja'],'Yang tu tak guna data contoh.','Semakan meja: kira sendiri, banding dengan jangkaan.','Boleh dibuat atas meja dengan pen dan kertas.'));
  K.lif();K.blok('urut',[r[0]],4,{besar:1});K.percik();K.jalan(6,{terbang:1});K.pijak(soalPijak('Data mana cari ralat <strong>kes sama</strong>? Cari nombor terbesar.','8 dan 8',['2 dan 9','7 dan 1'],'Dua nombor tu berbeza.','8 dan 8 uji apa jadi bila sama.','Cari pasangan yang sama.'));
  K.akhir('pusing',[baikiQ(),baikiQ(),baikiQ()],4)}};

/* ---------- 3.1.4 ---------- */
LARIAN['3.1.4']={dapur:true,
 kisah:'<h2>Larian Kelip: Lantai Dapur</h2><p>Ketuhar besar di hujung dapur dah hampir menyala. Tulis <b>arahan robot</b> satu demi satu dan hantar semua pesanan ke tempatnya.</p>',
 ingat:'<b>Ingat ni:</b> kenal masalah, tentukan input, proses dan output, reka algoritma, lepas tu tulis dan semak.',
 tema:{...DAPUR,langit:['#0a1636','#24488a','#f0a05a'],k0:['#14244e','#1a2c5a','#101e44'],k1:['#2f5aa0','#3a68b0','#284e8e'],kaki:'#0c1838',tanah:['#5a4a3a','#2a2018','#ffc070','#44382a']},
 bina(A){const K=susun(A);
  K.mula('LANTAI DAPUR','#ffc070',['Satu blok,','satu arahan']);K.jalan(5);K.blok('pusing',[arahQ(3)],3);K.gerak();K.jalan(7,{pepijat:1});
  K.pijak(soalPijak('Langkah <strong>pertama</strong> bina algoritma?','Kenal pasti\nmasalah',['Tulis\nkod','Lukis\ncarta'],'Kau perlu tahu masalahnya dulu.','Faham masalah dulu, baru cari jalan.','Apa yang nak diselesaikan?'));
  K.poster();K.blok('urut',[soalUrut('Pukul ikut turutan merancang',['Kenal\nmasalah','Tentukan\ninput','Tentukan\nproses','Tentukan\noutput'],'Masalah dulu. Data masuk, diproses, baru keluar.','Masalah, input, proses, output.')],4,{besar:1,titi:1});K.ombak();
  K.blok('kutip',[hargaL()],5,{di:D5});K.rahsia();K.pegas();K.blok('pusing',[arahQ(4)],4);K.angin();
  K.pijak(soalPijak('JIKA duduk <strong>dalam gelung</strong>. Bila disemak?','Setiap\npusingan',['Sekali\nje','Tak\npernah'],'Semua dalam gelung diulang.','Setiap pusingan syarat tu disemak semula.','Apa jadi pada benda dalam gelung?'));
  K.akhir('pusing',[arahQ(4),arahQ(4),arahQ(4)],4)}};

/* ---------- Cabaran Bab 3 ---------- */
LARIAN.C3={dapur:true,
 kisah:'<h2>Ketuhar Raja Pepijat</h2><p>Dia dah rampas ketuhar besar! Jawab soalan untuk <b>pecahkan perisai</b>, lepas tu <b>lompat atas kepala dia</b>. Lima perisai semuanya.</p>',
 ingat:'<b>Bab 3 dalam satu ayat:</b> susun langkah yang jelas, pilih ikut syarat, ulang bila perlu, dan semak sampai betul.',
 menang:'Ketuhar menyala! Jamuan Kem Dapur Robot boleh mula!',pergi:'Simpanlah kek tu! Studio game tu aku punya!',
 tema:{...DAPUR,langit:['#1c0508','#5a1414','#e0602a']},
 bina(A){const K=susun(A),W=[[2.8,5],[5.5,5],[8.2,5],[10.9,5]],a5=arahQ(4);
  K.mula('RAJA PEPIJAT','#ff8a5c',['Dia tunggu','di ketuhar']);K.jalan(7,{pepijat:1});K.pijak(gelungP(R(0,2)));K.poster();K.reput();K.jalan(6,{terbang:1});K.rahsia();K.gerak();K.jalan(6,{gerai:0});
  K.arena([
   {jenis:'pola',soal:benarQ(),n:4,kuasa:['anak'],rehat:7,ejek:'Dapur ni aku punya! Anak-anak, serang!'},
   {jenis:'urut',soal:resepi(RES3()[0]),n:4,w:120,di:W,kuasa:['hujan','anak'],rehat:6.5,hujan:2,ejek:'Resipi aku: hujan bit rosak!'},
   {jenis:'pusing',soal:gelungNo(),n:2,kuasa:['hentak','hujan'],rehat:6,hujan:2,ejek:'Ulang hentak sampai kau pening!'},
   {jenis:'kutip',soal:keluarQ(3),n:4,di:[[5.6,6.3],[7.8,5.3],[10,6.3],[12.2,5.3]],kuasa:['gelap','hujan'],rehat:6.5,hujan:2,ejek:'Aku tutup semua lampu dapur!'},
   {jenis:'pusing',soal:a5,n:4,kuasa:['hentak','hujan','anak'],rehat:5.2,hujan:3,ejek:'Algoritma terakhir aku. Kau takkan lepas!'}],
   {kena:'Kena! Ketuhar dah panas sikit.',suis:'Raja Pepijat dah kalah! Lari ke suis dan nyalakan ketuhar!'},'dapur')}};
