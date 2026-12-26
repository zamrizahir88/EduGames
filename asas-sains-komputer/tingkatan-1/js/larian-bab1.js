// Larian Kelip Bab 1: Kem Penyiasat. Guna susun() dan pembina soalan daripada larian-bab2.js
const NT=['Leraian','Pengecaman\ncorak','Peniskalaan','Pengitlakan'],NTR=NT.map(t=>t.replace('\n',' '));
const D5=[[3,6.3],[5.4,5.3],[7.8,6.3],[10.2,5.3],[12.6,6.3]],D4=[[3,6.3],[5.2,5.3],[7.4,6.3],[9.6,5.3]];
const HUTAN={langit:['#06231f','#125246','#6fae7a'],tanah:['#5a3a1c','#2a190c','#4fae5a','#43290f'],k0:['#0b3b33','#0e443a','#09332c'],k1:['#1f7a5c','#28886a','#196a50'],kaki:'#082a25'};
const urutTeknik=()=>soalUrut('Pukul teknik ikut turutan',NT,'Pecahkan dulu, cari corak, pilih yang penting, akhir sekali bina model.',NTR.join(', ')+'.');
const urutKerja=(nama,s)=>soalUrut(`Pukul langkah ${S_(nama)} ikut tertib`,s,'Bayangkan kau buat sendiri. Apa yang mesti siap dulu?',s.map(t=>t.replace('\n',' ')).join(', ')+'.');
const KES_T=[['Kelip bahagi kerja kem jadi lima tugasan.','Sukan sekolah dipecahkan ikut acara.'],['Lampu padam setiap kali hujan.','Semua jejak tu ada tiga jari.'],['Peta tunjuk jalan je, pokok kecil tak dilukis.','Kira kayu, abaikan warnanya.'],['Satu formula untuk semua timbunan.','Satu cara pasang untuk semua khemah.']];
const pijakTeknik=i=>soalPijak(`${satu(KES_T[i])} <strong>Teknik apa?</strong>`,NT[i],mix(NT.filter((_,j)=>j!==i)).slice(0,2),'Bukan yang tu. Ingat balik kerja setiap teknik.',`${NTR[i]}: ${TEK_KERJA[i].toLowerCase()}.`,`Cari teknik untuk: ${TEK_KERJA[i].toLowerCase()}.`);
const padanTeknik=()=>{const m=mix([0,1,2]);return{soal:'Tukar blok supaya padan dengan kerjanya',tanda:'?',set:m.map(()=>NT.slice(0,3)),nama:m.map(i=>['Pecahkan','Cari sama','Pilih penting'][i]),mula:m.map(i=>(i+1)%3),
 semak:n=>{const s=n.findIndex((v,i)=>v!==m[i]);return s<0?null:`Blok "${['Pecahkan','Cari sama','Pilih penting'][m[s]]}" belum kena.`},petua3:'Leraian pecahkan. Corak cari yang sama. Peniskalaan pilih yang penting.',kenapa:'Ngam! Setiap teknik ada kerjanya sendiri.'}};
const timbun=t=>{const a=[3,4,5],b=[2,3,4];return{soal:`Buat timbunan ${S_(t+' kayu')}`,tanda:t,set:[a,b],nama:['selapis','lapisan'],mula:[0,0],
 papar:k=>{const x=a[k.lampu[0].n],y=b[k.lampu[1].n];return`<div class="lr-fo lr-kayu">${kayu(x,y,4)}<div>${x} × ${y} = ${x*y}</div></div>`},
 semak:([i,j])=>{const z=a[i]*b[j];return z===t?null:`${a[i]} × ${b[j]} = ${z}. ${z<t?`Kurang ${t-z} lagi.`:`Terlebih ${z-t}.`}`},petua3:(()=>{for(const x of a)for(const y of b)if(x*y===t)return`Cuba ${x} selapis, ${y} lapisan.`})(),kenapa:`${t} kayu! Selapis × lapisan, formula yang sama setiap kali.`}};
const sambung=(u,kata='Sambung coraknya')=>{const m=mix([0,1,2,3]),s=u.map(i=>m[i]),n=s.length*2+R(0,s.length-1),A=i=>s[i%s.length],siri=[A(n),A(n+1),A(n+2)],lain=[0,1,2,3].filter(i=>!siri.includes(i));
 return{siri,huruf:[...siri,satu(lain)],awal:Array.from({length:Math.min(n,7)},(_,i)=>A(n-Math.min(n,7)+i)),soal:kata,tanda:'?',petua:`Yang berulang: ${s.map(i=>BTK[i][0]).join(', ')}.`,kenapa:`Betul! Yang berulang ialah ${s.map(i=>BTK[i][0]).join(', ')}.`}};
const ambilQ=(soal,betul,buang,petua,kenapa)=>({soal,ambil:betul,huruf:[...betul,...buang],tanda:'✓',petua,kenapa});
const AMBIL=()=>mix([
 ambilQ('Masuk hutan waktu malam. Ambil yang <strong>penting</strong>',['Lampu','Air','Peta'],['Bantal','TV'],'Benda tu tak tolong dalam hutan gelap.','Lampu, air dan peta. Tanpa satu pun, siasatan jadi susah.'),
 ambilQ('Nak masak nasi. Ambil yang <strong>penting</strong>',['Beras','Air','Api'],['Radio','Topi'],'Kalau tak ada benda tu, nasi masih boleh masak.','Beras, air dan api. Yang lain tak ubah nasi tu.'),
 ambilQ('Nak pilih bas. Tengok yang <strong>penting</strong>',['Masa','Tambang','Arah'],['Warna\nbas','Lagu'],'Perkara tu tak ubah sampai atau tidak.','Masa, tambang dan arah yang tentukan pilihan.'),
 ambilQ('Nak beli kasut. Tengok yang <strong>penting</strong>',['Saiz','Harga','Selesa'],['Kotak','Lagu\nkedai'],'Perkara tu tak ubah kasut yang dipakai.','Saiz, harga dan selesa. Kotaknya dibuang juga nanti.')]);
const PECAH=()=>mix([
 ambilQ('Pecahkan kerja <strong>majlis hari jadi</strong>',['Tempah\nkek','Jemput\nkawan','Gantung\nbelon'],['Tukar\ntayar','Baja\npokok'],'Itu bukan bahagian majlis hari jadi.','Satu majlis dah jadi tiga kerja kecil.'),
 ambilQ('Pecahkan kerja <strong>kemas khemah</strong>',['Sapu\nlantai','Lipat\nselimut','Susun\nbeg'],['Cuci\nkereta','Siram\npokok'],'Itu bukan kerja dalam khemah.','Tiga kerja kecil, tiga orang boleh buat serentak.'),
 ambilQ('Pecahkan kerja <strong>lawatan sekolah</strong>',['Tempah\nbas','Beli\ntiket','Bawa\nbekal'],['Cat\ndinding','Goreng\nikan'],'Itu tak ada kaitan dengan lawatan.','Bas, tiket dan bekal. Lawatan pun jadi senang diurus.')]);
const TERTIB_L=()=>mix([['cuci tangan',['Basahkan\ntangan','Sapu\nsabun','Gosok\njari','Bilas\nair']],['hantar surat',['Tulis\nsurat','Masuk\nsampul','Lekat\nsetem','Pos\nsurat']],['tanam pokok',['Gali\nlubang','Letak\npokok','Timbus\ntanah','Siram\nair']],['goreng telur',['Panaskan\nminyak','Pecahkan\ntelur','Balikkan\ntelur','Hidang\ntelur']],['pasang khemah',['Pilih\ntapak','Bentang\nkhemah','Tegakkan\ntiang','Pacak\npasak']]]);
const lampuCorak=()=>{const[a,h,t]=satu([[['1000','0100','0010'],'0001','Lampu tu bergerak ke kanan, satu demi satu.'],[['1010','0101','1010'],'0101','Dua baris bersilih ganti.'],[['0001','0011','0111'],'1111','Setiap baris tambah satu lampu dari kanan.'],[['1111','0111','0011'],'0001','Setiap baris padam satu lampu dari kiri.']]);
 return{soal:`Baris lampu seterusnya?<span class="lr-bl">${a.map(r=>`<span>${[...r].map(c=>`<i class="bl ${c==='1'?'y':''}"></i>`).join('')}</span>`).join('')}</span>`,sasar:h,bulat:true,tanda:'?',petua:t,kenapa:t}};
const siriNo=()=>{const a=R(2,9),d=R(2,6),s=[0,1,2,3].map(i=>a+i*d),b=a+4*d;return soalPijak(`Sambung: ${S_(s.join(', ')+', ?')}`,b,[b-1,b+d-(d===1?-1:0)+1],`Beza setiap nombor ialah ${d}.`,`Tambah ${d} setiap kali: ${s[3]} + ${d} = ${b}.`,`Kira ${s[3]} + ${d}.`)};
// dua peringkat jalan, setiap satu ada tiga pilihan. Yang paling pendek dah roboh
const laluan=()=>{const N=mix(['Jeti','Bukit','Gua','Ladang','Paya','Denai','Kolam']).slice(0,6),J=[0,1].map(()=>{const p=R(3,5);return mix([[p-1,1],[p+R(0,1),0],[p+R(2,4),0]])}),min=J.map(x=>Math.min(...x.filter(y=>!y[1]).map(y=>y[0]))),nm=(i,j)=>N[i*3+j];
 return{soal:'Pilih jalan paling dekat yang selamat',tanda:'km',set:[N.slice(0,3),N.slice(3)],nama:['mula','lepas tu'],mula:J.map(x=>x.findIndex(y=>y[1])),
  papar:k=>`<div class="lr-jln">${[0,1,2].map(j=>[0,1].map(i=>`<span class="${k.lampu[i].n===j?'y':''}">${nm(i,j)} ${J[i][j][1]?'<s>roboh</s>':J[i][j][0]+' km'}</span>`).join('')).join('')}</div>`,
  semak:n=>{const r=n.findIndex((j,i)=>J[i][j][1]);if(r>=0)return`Jambatan ${nm(r,n[r])} dah roboh. Pilih jalan lain.`;const s=n.reduce((q,j,i)=>q+J[i][j][0],0);return s===min[0]+min[1]?null:`Jumlah ${s} km. Ada yang lebih dekat.`},
  petua3:`Cuba ${min.map((m,i)=>nm(i,J[i].findIndex(y=>!y[1]&&y[0]===m))).join(', lepas tu ')}.`,kenapa:`${min[0]} + ${min[1]} = ${min[0]+min[1]} km, dan jalannya elok.`}};
// susun barang ke dalam kotak yang ada had
const muatan=(n,kotak,unit='kg')=>{let it,B;const cap=10;do[it,B]=setMuat(cap,n);while(B.length!==kotak);const jum=(k,b)=>k.reduce((s,v,i)=>s+(v===b?it[i]:0),0),sisa=[...B.map(b=>[...b])],jawab=it.map(v=>{const b=sisa.findIndex(x=>x.includes(v));sisa[b].splice(sisa[b].indexOf(v),1);return b});
 return{soal:`Bahagikan ke ${S_(kotak)} ${unit==='kg'?'kotak':'bot'}, had ${cap} ${unit}`,tanda:cap,set:it.map(()=>['A','B','C'].slice(0,kotak)),nama:it.map(v=>`${v} ${unit}`),mula:it.map(()=>0),
  papar:k=>`<div class="lr-bar">${Array.from({length:kotak},(_,b)=>{const j=jum(k.lampu.map(l=>l.n),b);return`<div class="${j>cap?'lebih':''}">${abc(b)}: ${j} / ${cap}<u><i style="width:${Math.min(100,j/cap*100)}%"></i></u></div>`}).join('')}</div>`,
  semak:n=>{for(let b=0;b<kotak;b++){const j=jum(n,b);if(j>cap)return`${abc(b)} ada ${j} ${unit}, lebih ${j-cap}. Pindahkan satu ke tempat lain.`}return null},petua3:`Cuba ${it.map((v,i)=>`${v} di ${abc(jawab[i])}`).join(', ')}.`,kenapa:'Muat semua! Masukkan yang besar dulu, yang kecil isi ruang tinggal.'}};
const urutBesar=()=>{const s=mix([2,3,4,5,6,7,8,9]).slice(0,4).sort((a,b)=>b-a).map(v=>v+' kg');return soalUrut('Yang mana masuk kotak dulu? Pukul dari <strong>paling besar</strong>',s,'Mula dengan yang paling berat.',s.join(', ')+'. Yang kecil senang diselit kemudian.')};

/* ---------- 1.1.1 ---------- */
LARIAN['1.1.1']={hutan:true,
 kisah:'<h2>Larian Kelip: Fail Kes</h2><p>Bekalan kem dicuri! Raja Pepijat lari ke dalam hutan sambil padamkan semua lampu. Guna <b>empat teknik</b> penyiasat untuk buka jalan.</p>',
 ingat:'<b>Ingat ni:</b> leraian pecahkan, pengecaman corak cari yang sama, peniskalaan pilih yang penting, pengitlakan bina model.',
 tema:HUTAN,
 bina(A){const K=susun(A),t=mix([0,1,2,3]),k=mix([9,10,12,15,16,20]);
  K.mula('FAIL KES','#7be0a0',['Kumpul cahaya','sepanjang denai']);K.jalan(6);K.blok('pusing',[timbun(8)],2);K.poster();K.jalan(7,{pepijat:1,papan:['Pijak pepijat','dari atas']});K.para();
  K.pijak(pijakTeknik(t[0]));K.rahsia();K.blok('urut',[urutTeknik()],4,{besar:1});K.pegas();
  K.pijak(pijakTeknik(t[1]));K.gerak();K.blok('pusing',[padanTeknik()],3,{besar:1});K.pijak(pijakTeknik(t[2]));
  K.akhir('pusing',k.slice(0,3).sort((a,b)=>a-b).map(timbun),2,{lebar:5.7})}};

/* ---------- 1.1.2 ---------- */
LARIAN['1.1.2']={hutan:true,
 kisah:'<h2>Larian Kelip: Pecahkan Kerja</h2><p>Titi di sungai dah hanyut. Susun <b>langkah kerja</b> ikut tertib, dan setiap langkah jadi papan titi yang baru.</p>',
 ingat:'<b>Ingat ni:</b> leraian maksudnya pecahkan kerja besar jadi bahagian kecil, lepas tu siapkan satu demi satu ikut tertib.',
 tema:{...HUTAN,langit:['#2a120a','#8a3f1c','#f0a04a'],k0:['#3a1c10','#442214','#32180d'],k1:['#8a5a1f','#9a6828','#7a4e1a'],kaki:'#2a140a',tanah:['#5a3a1c','#2a190c','#c9a03a','#43290f']},
 bina(A){const K=susun(A),L=TERTIB_L().map(x=>urutKerja(...x)),p=PECAH(),a=R(2,4),x=satu([10,20]),b=R(2,4),y=R(3,6),c=a*x+b*y,m=R(3,6),n=R(2,4);
  K.mula('PECAHKAN KERJA','#ffb35c',['Langkah tersusun','jadi titi']);K.blok('urut',[L[0]],4,{besar:1,titi:1});K.jalan(7,{pepijat:1});K.blok('kutip',[p[0]],5,{di:D5});K.poster();K.reput();
  K.pijak(soalPijak(`${a} khemah RM${x}, ${b} lampu RM${y}. ${S_('Jumlah?')}`,`RM${c}`,[`RM${c-y}`,`RM${c+x}`],`Leraikan. Khemah dulu: ${a} × ${x} = ${a*x}.`,`${a*x} + ${b*y} = ${c} ringgit.`,`${a*x} campur ${b} × ${y}.`));
  K.jalan(7,{terbang:1});K.blok('urut',[L[1]],4,{besar:1,titi:1});K.rahsia();K.ombak();
  K.pijak(soalPijak('<strong>Leraian</strong> maksudnya buat apa?','Pecahkan',['Gabungkan','Padamkan'],'Leraian buat masalah besar jadi kecil.','Pecahkan masalah besar jadi bahagian kecil.','Fikir: besar jadi kecil.'));
  K.kelip();K.blok('kutip',[p[1]],5,{di:D5});K.pegas();
  K.pijak(soalPijak(`${m} barisan, ${n} meja setiap baris. ${S_('Berapa meja?')}`,m*n,[m+n,m*n+n],'Kira satu barisan dulu, lepas tu ulang.',`${m} × ${n} = ${m*n} meja.`,`Darabkan ${m} dengan ${n}.`));
  K.akhir('urut',L.slice(2,5),4,{besar:1})}};

/* ---------- 1.1.3 ---------- */
LARIAN['1.1.3']={hutan:true,
 kisah:'<h2>Larian Kelip: Jejak Hutan</h2><p>Pencuri tu tinggalkan <b>jejak yang berulang</b>. Tangkap bentuk yang betul untuk sambung coraknya, dan kejar dia!</p>',
 ingat:'<b>Ingat ni:</b> cari apa yang berulang. Bila dah jumpa, kau boleh teka apa yang akan datang.',
 tema:{...HUTAN,langit:['#0a1c3a','#24507a','#8fd0b0'],k0:['#0e3344','#123c4e','#0b2b3a'],k1:['#1f7f8a','#2a8f98','#187078'],kaki:'#082430'},
 bina(A){const K=susun(A),u=mix([[0,0,1],[0,1,1],[0,1,2]]);
  K.mula('JEJAK HUTAN','#8fe0ff',['Tangkap bentuk','ikut corak']);K.jalan(5);K.blok('kutip',[sambung([0,1])],4,{di:D4});K.gerak();K.poster();K.pijak(siriNo());
  K.jalan(7,{pepijat:1});K.blok('pola',[lampuCorak()],4);K.lif();K.blok('kutip',[sambung(u[0])],4,{di:D4});K.rahsia();K.reput();K.pijak(siriNo());
  K.percik();K.blok('pola',[lampuCorak()],4);K.kelip();K.pijak(soalPijak('Nampak corak yang sama. Boleh guna <strong>cara lama</strong>?','Boleh',['Tak boleh'],'Corak sama, cara pun boleh sama.','Boleh! Sebab tu corak buat kerja jadi cepat.','Fikir balik apa gunanya corak.'));
  K.akhir('kutip',[sambung(u[1]),sambung(u[2]),sambung([0,0,1,2])],4,{di:D4,lebar:7.6})}};

/* ---------- 1.1.4 ---------- */
LARIAN['1.1.4']={hutan:true,
 kisah:'<h2>Larian Kelip: Jambatan Kayu</h2><p>Raja Pepijat robohkan jambatan dan campur aduk semua barang. Ambil yang <b>penting</b> je, dan pilih jalan paling dekat yang masih elok.</p>',
 ingat:'<b>Ingat ni:</b> aspek penting ialah perkara yang boleh ubah hasil. Yang lain, tinggalkan.',
 tema:{...HUTAN,langit:['#0a1440','#2f4a9a','#a8c8f0'],k0:['#13265a','#182d66','#10204c'],k1:['#2f6a9a','#3a78a8','#285c88'],kaki:'#0c1a44',tanah:['#4a3a5a','#1f182c','#7ab0f0','#392c48']},
 bina(A){const K=susun(A),a=AMBIL();
  K.mula('JAMBATAN KAYU','#a8c8ff',['Ambil yang','penting je']);K.jalan(5);K.blok('kutip',[a[0]],5,{di:D5});K.para();K.jalan(7,{pepijat:1,terbang:1});
  K.pijak(soalPijak('Pilih laluan ke hospital. Mana <strong>tak penting</strong>?','Pemandangan',['Jarak','Jalan sesak'],'Yang tu ubah masa perjalanan.','Pemandangan cantik tak buat kita sampai cepat.','Cari yang tak ubah masa.'));
  K.blok('pusing',[laluan()],2);K.poster();K.angin();K.blok('kutip',[a[1]],5,{di:D5});K.rahsia();K.ombak();
  K.pijak(soalPijak('Jambatan A 3 km tapi roboh. B 5 km, C 8 km. <strong>Pilih?</strong>','B',['A','C'],'Jalan mesti elok, dan paling dekat.','A tak boleh lalu. B lebih dekat daripada C.','A dah roboh. Banding B dan C.'));
  K.pegas();K.jalan(6,{terbang:1});K.pijak(soalPijak('Kira bilangan kayu. Mana <strong>penting</strong>?','Lapisan',['Warna','Bau'],'Yang tu tak ubah jumlah kayu.','Bilangan lapisan ubah jumlahnya. Itu penting.','Cari yang ubah jawapan.'));
  K.akhir('pusing',[laluan(),laluan(),laluan()],2,{lebar:5.7})}};

/* ---------- 1.1.5 ---------- */
LARIAN['1.1.5']={hutan:true,
 kisah:'<h2>Larian Kelip: Stor Bekalan</h2><p>Bekalan dah dijumpai! Bahagikan ke dalam kotak dan bot tanpa terlebih had. <b>Satu cara</b> je untuk semua kes.</p>',
 ingat:'<b>Ingat ni:</b> kes boleh berbeza, tapi kalau cirinya sama, cara yang sama boleh dipakai semula.',
 tema:{...HUTAN,langit:['#1c0c34','#5a2f7a','#e08ab0'],k0:['#2a1748','#321d54','#24133e'],k1:['#6a3f9a','#784cac','#5c3488'],kaki:'#1c0e34',tanah:['#5a3a1c','#2a190c','#b07ae0','#43290f']},
 bina(A){const K=susun(A);
  K.mula('STOR BEKALAN','#d8b0ff',['Masukkan yang','besar dulu']);K.jalan(5);K.blok('urut',[urutBesar()],4);K.tali();K.jalan(6,{pepijat:1});K.blok('pusing',[muatan(3,2)],3);K.poster();K.lif();
  K.pijak(soalPijak('Kotak ada had berat. Bot ada had <strong>apa?</strong>','Orang',['Warna','Cuaca'],'Fikir apa yang boleh jadi terlalu banyak.','Had orang. Dua-dua ada had, jadi caranya sama.','Berapa ramai boleh naik?'));
  K.gerak();K.rahsia();K.blok('pusing',[muatan(4,2,'org')],4);K.percik();
  K.pijak(soalPijak('Kes serupa dengan <strong>susun buku ikut tinggi</strong>?','Susun fail\nikut saiz',['Pilih\nlagu','Lukis\nbulatan'],'Yang tu tak ada kerja menyusun.','Dua-dua menyusun ikut ukuran.','Cari yang menyusun ikut ukuran.'));
  K.tali(-115);K.reput();K.blok('urut',[urutBesar()],4);K.akhir('pusing',[muatan(4,2),muatan(4,2,'org'),muatan(4,3)],4)}};

/* ---------- Cabaran Bab 1: lawan Raja Pepijat ---------- */
LARIAN.C1={hutan:true,
 kisah:'<h2>Tangkap Raja Pepijat</h2><p>Dia menyorok di pondok hujung hutan! Jawab soalan untuk <b>pecahkan perisai</b>, lepas tu <b>lompat atas kepala dia</b>. Lima perisai semuanya.</p>',
 ingat:'<b>Bab 1 dalam satu ayat:</b> pecahkan masalah, cari corak, pilih yang penting, dan bina cara yang boleh dipakai semula.',
 menang:'Semua lampu Kem Penyiasat menyala semula!',pergi:'Ambillah kem ni! Pasar malam tu aku punya!',
 tema:{langit:['#04121a','#14403e','#c0563e'],tanah:['#4a2c1a','#1e110a','#ff8a5c','#38200f'],k0:['#0a2c2c','#0d3434','#082525'],k1:['#1f6a58','#287a66','#185a4a'],kaki:'#061c1c'},
 bina(A){const K=susun(A),W=[[2.8,5],[5.5,5],[8.2,5],[10.9,5]];
  K.mula('RAJA PEPIJAT','#ff8a5c',['Dia tunggu','di pondok']);K.jalan(7,{pepijat:1});K.pijak(pijakTeknik(R(0,3)));K.poster();K.gerak();K.jalan(6,{terbang:1});K.rahsia();K.reput();K.jalan(6,{gerai:0});
  K.arena([
   {jenis:'pola',soal:lampuCorak(),n:4,kuasa:['anak'],rehat:7,ejek:'Macam mana kau jumpa aku? Anak-anak, serang!'},
   {jenis:'urut',soal:urutTeknik(),n:4,w:120,di:W,kuasa:['hujan','anak'],rehat:6.5,hujan:2,ejek:'Rasakan hujan bit rosak aku!'},
   {jenis:'pusing',soal:muatan(4,2),n:4,kuasa:['hentak','hujan'],rehat:6,hujan:2,ejek:'Aku hentak sampai bergegar!'},
   {jenis:'kutip',soal:sambung(satu([[0,1,1],[0,0,1],[0,1,2]])),n:4,di:[[5.6,6.3],[7.8,5.3],[10,6.3],[12.2,5.3]],kuasa:['gelap','hujan'],rehat:6.5,hujan:2,ejek:'Aku padamkan semua lampu!'},
   {jenis:'pusing',soal:satu([laluan(),timbun(satu([12,15,16,20]))]),n:2,kuasa:['hentak','hujan','anak'],rehat:5.2,hujan:3,ejek:'Cukup! Ini semua kuasa aku!'}],
   {kena:'Kena! Lampu kem dah menyala sikit.',suis:'Raja Pepijat dah kalah! Lari ke suis dan nyalakan kem!'},'kem')}};
