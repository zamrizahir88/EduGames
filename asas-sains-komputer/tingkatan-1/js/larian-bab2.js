// Larian Kelip Bab 2: sepuluh level. susun() menyambung bahagian jalan, halangan dan soalan dari kiri ke kanan.
const satu=a=>mix(a)[0];
function susun(A){let x=-4,g=-4,gc=0,rahsia;const T0=()=>A.tanah(g,x),
 lubang=w=>{T0();x+=w;g=x},tanda=(j,a,o)=>A.bhg(j,a,x,{x,...o});
 const K={
  mula(nama,warna,ajar){A.mula(1.5);A.hias('neon',5.6,{t:nama,c:warna});A.hias('gerai',9,{c:gc++%3});if(ajar)A.papan(12.4,4.6,...ajar);A.baris(4.5,8,3);x=14},
  jalan(w=7,o={}){const a=x;x+=w;if(o.gerai!==0)A.hias('gerai',a+w/2,{c:gc++%3});if(o.pepijat)A.pepijat(a+w-1.5,a+1,a+w-.6);if(o.terbang)A.terbang(a+w-2,5.6,a+.5,a+w-1);if(o.papan)A.papan(a+1.6,2.6,...o.papan);if(o.hati)A.hati(a+w-1,8);A.lengkung(a+w/2-1.4,o.terbang?8:6.9,4,.9,o.terbang?0:.7);tanda('jalan',a)},
  poster(){rahsia=satu(['1001','0110','1010','0101']);const a=x;x+=5;A.hias('poster',a+2.4,{kod:rahsia});tanda('jalan',a)},
  rahsia(){const a=x;x+=10.5;A.lampu({jenis:'corak',dari:a,hingga:a+9,corak:rahsia,di:[1.6,3.4,5.2,7].map(i=>[a+i,5])});tanda('rahsia',a)},
  // o.besar: blok lebar untuk perkataan
  blok(jenis,soalan,n,o={}){const a=x,J=o.besar?2.7:1.9,d=[...Array(n)].map((_,i)=>[a+3+i*J,5]),p=a+3+n*J+2.2;const k=A.kump({jenis,soalan,w:o.besar?120:0,di:o.di?.map(([i,y])=>[a+i,y])||d,dari:a+.4,hingga:p+.8,pagar:p});A.hias('tiang',a+1.6,{w:(n*J+1.6)*48});x=p+2.6;A.cek(p+1.7);tanda('blok',a,{k});
   if(o.titi){const b=x;A.jaring(b,b+n*2.4);lubang(n*2.4);A.titi(b,2.4,n,k);A.baris(b+1.2,8,n,2.4);tanda('titi',b);x+=1.5}return k},
  pijak(q){x+=1.5;const a=x,w=[q.betul,...q.lain].some(t=>String(t).length>7)?2.6:2,z=(w-2)/2;A.jaring(a,a+10.4);lubang(10.4);const k=A.baca({dari:a-2.4,hingga:x+2.2,betul:q.betul,pilih:mix([q.betul,...q.lain]),w,di:[[a+1.2-z,8],[a+4.3-z,7.4],[a+7.4-z,8]],pagar:x+2,q});A.cahaya([a+2.2,6.9],[a+5.3,6.3],[a+8.4,6.9]);const s=a;x+=4.6;A.cek(x-1.2);tanda('pijak',s,{k})},
  // halangan
  para(){const a=x;lubang(13);A.para(a+1.4,7.6,2);A.para(a+4.6,6.4,2);A.cahaya([a+2.4,6.8],[a+5.6,5.6]);A.lengkung(a+7.4,6.6,5,.95,.4);tanda('para',a);x+=1.5},
  gerak(){const a=x;lubang(11.2);A.para(a+.6,8,2.2,{ke:[a+3.6,7]});A.para(a+5.6,6.6,2.2,{ke:[a+8.4,7.6],fasa:2});A.cahaya([a+2,6.4],[a+4,5.6],[a+7,5],[a+9.4,5.8]);tanda('gerak',a);x+=1.5},
  pegas(){const a=x;x+=8.6;A.pegas(a+2);A.cip(a+4.2,a+6.4,5);A.cahaya([a+2,5.4],[a+3,3.6],[a+5.3,4.2]);tanda('pegas',a)},
  reput(){const a=x;lubang(12.4);[[1,8],[3.9,7.4],[6.8,8],[9.6,7.6]].forEach(([i,y])=>{A.para(a+i,y,1.8,{reput:true});A.cahaya([a+i+.9,y-1.1])});tanda('reput',a);x+=1.5},
  ombak(){const a=x;lubang(13);for(let i=0;i<4;i++){A.para(a+1+i*3,8.2,1.9,{ke:[a+1+i*3,6.4],fasa:i*1.2,laju:1.3});A.cahaya([a+1.9+i*3,5.6])}tanda('ombak',a);x+=1.5},
  kelip(){const a=x;lubang(13);for(let i=0;i<4;i++){A.para(a+1+i*3,[8,7.4,7.4,8][i],2,{kelip:(4-i*.7)%4});A.cahaya([a+2+i*3,6.3])}tanda('kelip',a);x+=1.5},
  lif(){const a=x;x+=9.4;A.para(a+1.6,8.7,2.3,{ke:[a+1.6,3.8],laju:.8});A.cip(a+4.4,a+7,4.4);A.cahaya([a+2.7,5.6],[a+2.7,3],[a+5.7,3.6]);tanda('lif',a)},
  angin(){const a=x;lubang(17);A.kipas(a+.6,a+16.4);A.para(a+7.4,7.4,2.2);A.baris(a+2.4,4.4,4,1.2);A.baris(a+11,4.4,4,1.2);A.papan(a-1.6,3.4,'Tahan lompat,','angin tolong angkat');tanda('angin',a);x+=1.5},
  tali(v=-95){const a=x;T0();x+=9;A.belt(a,x,v);g=x;A.baris(a+1.5,8,4,1.8);tanda('jalan',a);x+=1},
  percik(){const a=x;x+=9;A.percik(a+2.6);A.percik(a+6.2,1.5);A.cahaya([a+2.6,6.6],[a+4.4,8],[a+6.2,6.6]);tanda('percik',a)},
  akhir(jenis,soalan,n,o={}){A.hati(x+.8,8);const a=x,J=o.besar?2.7:1.9,d=[...Array(n)].map((_,i)=>[a+3+i*J,5]),m=a+3+Math.max(n*J,o.lebar||0)+.8,p=m+7.6;A.cek(a+.2);const k=A.kump({jenis,soalan,w:o.besar?120:0,di:o.di?.map(([i,y])=>[a+i,y])||d,dari:a+.4,hingga:p+1,pagar:p,akhir:true,medan:m});A.hias('tiang',a+2,{w:(m-a-2)*48});A.pepijat(p-3,m,p-.2);A.hias('menara',p+5,{y:5});A.raja(p+5,5);x=p+9;T0();A.hujung(p+5);tanda('akhir',a,{k})},
  // arena bos: setiap fasa {jenis,soal,n,di,kuasa,rehat,ejek}. Blok di tengah, zon lapang di kanan, suis di hujung
  arena(fasa,kata,latar){const a=x,p=a+22;A.hati(x-1.4,8);A.cek(a+.6);const ks=fasa.map((f,i)=>A.kump({jenis:f.jenis,soalan:[f.soal],w:f.w,di:f.di?.map(([i,y])=>[a+i,y])||[...Array(f.n)].map((_,j)=>[a+4.6+(5-f.n)*.95+j*1.9,5]),dari:a+.4,hingga:p+1,pagar:p,akhir:true,bos:i}));
   ks.forEach((k,i)=>{k.jum=fasa.length;k.ke=i+1});A.bos({a,zon:[15,21.6],ks,fasa,kata,latar});A.hias('menara',p+5,{y:5});x=p+9;T0();A.hujung(p+5);tanda('arena',a,{k:ks[0]})}};
 return K}

/* ---------- pembina soalan ---------- */
const S_=n=>`<strong>${n}</strong>`,duaS=(a,op,b)=>`${bin(a)} ${op} ${bin(b)}`;
const soalNilai=(n,l,lab=true)=>({soal:`Tulis ${S_(n)} dalam perduaan`,sasar:bin(n,l),nilai:lab?vals(l):null,tanda:n,kenapa:`${parts(n).join(' + ')} = ${n}, jadi ${n} ialah ${bin(n,l)}.`,petua:`Mula dari nilai paling besar yang muat dalam ${n}, iaitu ${parts(n)[0]}.`,petua2:parts(n).length>1?`Ambil ${parts(n)[0]}, baki ${n-parts(n)[0]}. Nilai mana muat dalam baki tu?`:`${n} ialah satu nilai tempat sahaja.`});
const lajurOk=(a,b)=>{let p=0;const n=bin(a).length;for(let i=0;i<n;i++){const x=(a>>i&1)-p;if(x<0)return false;p=x<(b>>i&1)?1:0}return true};
const soalTambah=(a,b)=>({soal:`Kira ${S_(duaS(a,'+',b))}`,op:'+',a,b,tanda:'+',kenapa:`${duaS(a,'+',b)} = ${bin(a+b)}. Semak: ${a} + ${b} = ${a+b}.`});
const soalTolak=(a,b)=>({soal:`Kira ${S_(duaS(a,'−',b))}`,op:'−',a,b,tanda:'−',kenapa:`${duaS(a,'−',b)} = ${bin(a-b)}. Semak: ${a} − ${b} = ${a-b}.`});
const pasang=(a1,a2,b1,b2,f)=>{const o=[];for(let a=a1;a<=a2;a++)for(let b=b1;b<=b2;b++)if(f(a,b))o.push([a,b]);return mix(o)};
const bawa=(a,b)=>(a&b)>0,perluPinjam=(a,b)=>a>b&&(b&~a)>0&&lajurOk(a,b);
const soalUrut=(soal,urut,petua,kenapa)=>({soal,urut,petua,kenapa,tanda:'1 2 3'});
const soalPijak=(soal,betul,lain,petua,kenapa,petua2)=>({soal,betul,lain,petua,kenapa,petua2});

/* ---------- 2.1.1 ---------- */
LARIAN['2.1.1']={
 kisah:'<h2>Larian Kelip: Corak Lampu</h2><p>Pintu pasar malam dikunci dengan kod 0 dan 1. Hidupkan lampu untuk <b>1</b>, padamkan untuk <b>0</b>, dan kejar Raja Pepijat!</p>',
 ingat:'<b>Ingat ni:</b> perduaan cuma guna dua digit, 0 dan 1. 1 maksudnya hidup, 0 maksudnya padam.',
 tema:{langit:['#0c1f3f','#1c4b6e','#3f9a94'],tanah:['#4a2f7a','#241447','#8f6ae0','#33205c'],k0:['#0f2b4a','#14365a','#0d2440'],k1:['#1f6f8f','#2a7f9c','#1a6080'],kaki:'#0a1f38'},
 bina(A){const K=susun(A),kd=mix(['101','110','011','010']),
   kodS=c=>({soal:`Buat kod ${S_(c)}<br><small>1 hidup, 0 padam</small>`,sasar:c,tanda:c,petua:'Baca kod dari kiri. 1 hidup, 0 padam.',kenapa:`Kod ${c}: ${[...c].map(d=>d==='1'?'hidup':'padam').join(', ')}.`}),
   sel=n=>({soal:`Nombor selepas ${S_(bin(n))}?`,sasar:bin(n+1,3),tanda:'?',petua:n%2?`Hujung ${bin(n)} ialah 1. Bila ditambah 1, hujungnya jadi 0 dan 1 dibawa ke kiri.`:`Hujung ${bin(n)} ialah 0. Tukar hujungnya jadi 1.`,kenapa:`Selepas ${bin(n)} ialah ${bin(n+1)}.`}),bad=satu(['102','210','121']);
  K.mula('CORAK LAMPU','#7be0d0',['Kumpul cahaya','sepanjang jalan']);K.jalan(6);K.blok('pola',[kodS(kd[0])],3);K.poster();K.jalan(7,{pepijat:1,papan:['Pijak pepijat','dari atas']});K.para();
  K.pijak(soalPijak('Mana <strong>bukan</strong> nombor perduaan?',bad,mix(['101','110','111','100']).slice(0,2),'Yang tu perduaan, semua digitnya 0 atau 1.',`${bad} ada digit 2. Perduaan cuma guna 0 dan 1.`,'Cari nombor yang ada digit 2.'));
  K.rahsia();K.blok('urut',[soalUrut('Pukul ikut kiraan perduaan',['1','10','11','100'],'Kira satu, dua, tiga, empat dalam perduaan. Mula dengan 1.','1, 10, 11, 100. Itulah satu, dua, tiga, empat.')],4);
  K.pegas();K.pijak(soalPijak('Perduaan guna <strong>asas</strong> berapa?','2',['8','10'],'Asas ialah bilangan digit yang boleh dipakai.','Ada dua digit sahaja, 0 dan 1, jadi asas 2.','Kira digitnya: 0 dan 1.'));
  K.gerak();K.akhir('pola',mix([1,2,3,4,5,6]).slice(0,3).map(sel),3)}};

/* ---------- 2.1.3 ---------- */
LARIAN['2.1.3']={
 kisah:'<h2>Larian Kelip: Kedai Syiling</h2><p>Jambatan pasar malam dah roboh. Tukar nombor kepada <b>perduaan</b>, dan digitnya akan jadi papan jambatan baru.</p>',
 ingat:'<b>Ingat ni:</b> ambil nilai tempat paling besar yang muat, tulis 1. Yang tak muat, tulis 0. Teruskan dengan bakinya.',
 tema:{langit:['#2a1030','#7a2f4a','#e88a4a'],tanah:['#7a4a1c','#3a2010','#f0b04a','#5a3414'],k0:['#3a1638','#451c40','#331234'],k1:['#9a3f5a','#a84c5e','#8a3654'],kaki:'#2a0f2c'},
 bina(A){const K=susun(A),n1=satu([5,6,9,10,12]),n2=satu([7,11,13,14]),n3=satu([22,25,26,19]),g=satu([13,17,21,9]),b=satu([35,41,50,58]);const f=mix([17,18,19,20,21,22,24,25,26,28]).slice(0,3);
  K.mula('KEDAI SYILING','#ffc928',['Buat nombor,','jambatan muncul']);K.blok('pola',[soalNilai(n1,4)],4,{titi:1});K.jalan(7,{pepijat:1});K.poster();K.pegas();
  K.pijak(soalPijak(`${S_(g+' ÷ 2')} bakinya berapa?`,'1',['0','2'],`${g} nombor ganjil. Kalau dibahagi 2, ada lebih atau tidak?`,`${g} ÷ 2 = ${g>>1}, baki 1. Nombor ganjil sentiasa berbaki 1.`,`${g>>1} × 2 = ${(g>>1)*2}. Berapa lagi nak cukup ${g}?`));
  K.reput();K.blok('pola',[soalNilai(n2,4,false)],4,{titi:1});K.rahsia();
  K.pijak(soalPijak(`Tukar ${S_(b)}. Ambil nilai tempat mana dulu?`,'32',['16','64'],`Pilih nilai paling besar yang tak lebih daripada ${b}.`,`32 paling besar yang muat dalam ${b}.`,`64 dah lebih daripada ${b}, dan 16 bukan yang paling besar.`));
  K.gerak();K.jalan(6,{terbang:1});K.akhir('pola',f.map((n,i)=>soalNilai(n,5)),5)}};

/* ---------- 2.1.4 ---------- */
LARIAN['2.1.4']={
 kisah:'<h2>Larian Kelip: Kaunter Campur</h2><p>Mesin kira dah rosak. Selesaikan tambah perduaan <b>satu lajur demi satu</b>, dari kanan. Pukul 0 atau 1 untuk tulis jawapan.</p>',
 ingat:'<b>Ingat ni:</b> 1 + 1 = 10, jadi tulis 0 dan bawa 1. 1 + 1 + 1 = 11, jadi tulis 1 dan bawa 1.',
 tema:{langit:['#07251f','#15564a','#7fb45a'],tanah:['#2f5a2a','#142c14','#8ad04a','#1f431c'],k0:['#0c352c','#114036','#0a2d26'],k1:['#23806a','#2c8f74','#1d725e'],kaki:'#072a22'},
 bina(A){const K=susun(A),a=pasang(2,5,1,3,(x,y)=>!bawa(x,y)&&x+y>3)[0],b=pasang(3,6,1,3,bawa)[0],c=pasang(5,7,3,3,(x,y)=>(x&1)&&(x&2))[0],f=[pasang(4,7,2,5,bawa)[0],pasang(5,7,3,7,bawa)[1],pasang(9,13,3,7,bawa)[2]];
  K.mula('KAUNTER CAMPUR','#8ad04a',['Lajur menyala','dikira dulu']);K.jalan(5);K.blok('lajur',[soalTambah(...a)],2);K.tali();K.jalan(6,{pepijat:1});
  K.pijak(soalPijak(`Dalam perduaan, ${S_('1 + 1')} = ?`,'10',['2','11'],'Digit 2 tak ada dalam perduaan, dan 11 tu tiga.','1 + 1 = 10. Tulis 0, bawa 1.','Dua dalam perduaan ditulis 10.'));
  K.poster();K.blok('lajur',[soalTambah(...b)],2);K.ombak();K.rahsia();
  K.pijak(soalPijak(`Dalam perduaan, ${S_('1 + 1 + 1')} = ?`,'11',['10','111'],'1 + 1 = 10. Lepas tu tambah 1 lagi.','1 + 1 + 1 = 11. Tulis 1, bawa 1.','10 + 1 = ?'));
  K.tali(-120);K.blok('lajur',[soalTambah(...c)],2);K.para();K.akhir('lajur',f.map(p=>soalTambah(...p)),2)}};

/* ---------- 2.1.5 ---------- */
LARIAN['2.1.5']={
 kisah:'<h2>Larian Kelip: Kaunter Pinjam</h2><p>Raja Pepijat dah curi baki syiling! Tolak <b>satu lajur demi satu</b>, dari kanan. Kalau tak cukup, pukul <b>Pinjam</b> dulu.</p>',
 ingat:'<b>Ingat ni:</b> kalau 0 − 1, pinjam 1 dari kiri. Dia jadi 10 (iaitu dua), dan 10 − 1 = 1.',
 tema:{langit:['#0a1640','#2a4a96','#8fb4e8'],tanah:['#2a4a8a','#12224a','#7ab0f0','#1c3468'],k0:['#122258','#182b68','#0f1d4c'],k1:['#3d5fc0','#4a6cce','#3553ac'],kaki:'#0c1a48'},
 bina(A){const K=susun(A),a=pasang(5,7,1,5,(x,y)=>x>y&&!(y&~x))[0],b=pasang(4,7,1,3,perluPinjam)[0],c=pasang(9,14,3,7,perluPinjam)[0],q=pasang(5,14,1,7,perluPinjam),f=[pasang(5,7,1,6,(x,y)=>x>y&&!(y&~x)&&x!==a[0])[0],q[0],q[1]];
  K.mula('KAUNTER PINJAM','#7ab0f0',['Kira dari','lajur kanan']);K.jalan(5);K.blok('lajur',[soalTolak(...a)],2);K.reput();K.poster();
  K.pijak(soalPijak(`${S_('0 − 1')}. Apa kena buat?`,'Pinjam',['Tulis 0','Tulis 2'],'0 tak cukup untuk ditolak 1. Dari mana boleh dapat lebih?','Pinjam 1 dari lajur sebelah kiri.','Minta 1 dari lajur sebelah kiri.'));
  K.blok('lajur',[soalTolak(...b)],3);K.pegas();K.jalan(7,{pepijat:1,terbang:1});
  K.pijak(soalPijak(`Dalam perduaan, ${S_('10 − 1')} = ?`,'1',['9','11'],'10 dalam perduaan bukan sepuluh.','10 tu dua, dan 2 − 1 = 1.','10 perduaan ialah dua. Dua tolak satu?'));
  K.rahsia();K.reput();K.blok('lajur',[soalTolak(...c)],3);K.gerak();K.akhir('lajur',f.map(p=>soalTolak(...p)),3)}};

/* ---------- 2.1.6 ---------- */
LARIAN['2.1.6']={
 kisah:'<h2>Larian Kelip: Gerai Kod Rahsia</h2><p>Huruf ASCII terlepas dan terapung merata! Tengok kod di atas, cari dalam carta, lepas tu <b>tangkap huruf yang betul</b>.</p>',
 ingat:'<b>Ingat ni:</b> setiap huruf, angka dan simbol ada kod ASCII sendiri. A ialah 65, B 66, C 67 dan seterusnya.',
 tema:{langit:['#1a0b3a','#5a2a96','#2fa89c'],tanah:['#1d5560','#0c2830','#4fd0c0','#143e48'],k0:['#2a1258','#331868','#240f4c'],k1:['#7a3fc0','#8a4fce','#6c35ac'],kaki:'#1c0c42'},
 bina(A){const K=susun(A),W=mix(['KEM','API','BAS','PEN','JAM','TEH']),h=w=>[...w,...mix([...'ABEKMOST'].filter(c=>!w.includes(c))).slice(0,1)],
   kata=w=>({kata:w,huruf:h(w),soal:'Cari huruf',tanda:'ASCII',kenapa:`Perkataannya ${w}!`}),n=satu([3,5,6,9]),k=satu([2,3,4]),H=String.fromCharCode(65+k);
  const D=[[3,6.3],[5.2,5.3],[7.4,6.3],[9.6,5.3]];
  K.mula('KOD RAHSIA','#7be0d0',['Banding kod','dengan carta']);K.jalan(5);K.blok('kutip',[kata(W[0])],4,{di:D});K.percik();K.jalan(6,{terbang:1});
  K.pijak(soalPijak(`A = 65. Kod huruf ${S_(H)}?`,65+k,[65+k-1,65+k+1],'Kod huruf berturutan: A 65, B 66, C 67.',`${H} ialah ${k} huruf selepas A: 65 + ${k} = ${65+k}.`,`Kira dari A: ${H} ialah ${k} huruf selepas A.`));
  K.poster();K.blok('pola',[{soal:`Kod aksara ${S_(n)}: 0011 lepas tu?`,sasar:bin(n,4),nilai:vals(4),tanda:n,petua:`Tulis ${n} dalam perduaan: ${parts(n).join(' + ')}.`,kenapa:`Kod penuh aksara ${n} ialah 0011${bin(n,4)}.`}],4);
  K.kelip();K.rahsia();K.blok('kutip',[kata(W[1])],4,{di:D});K.percik();
  K.pijak(soalPijak(`A = 65, jadi ${S_('a')} = ?`,97,[66,64],'Huruf kecil = huruf besar + 32.','65 + 32 = 97. Huruf kecil sentiasa 32 lebih.','Kira 65 + 32.'));
  K.para();K.akhir('kutip',W.slice(2,5).map(kata),4,{di:D,lebar:7.6})}};

/* ---------- 2.2.1 imej ---------- */
LARIAN['2.2.1a']={
 kisah:'<h2>Larian Kelip: Gerai Gambar</h2><p>Semua gambar dah hilang pikselnya. Pukul blok untuk warnakan piksel <b>1</b>, biarkan yang <b>0</b>, dan bina semula gambar baris demi baris.</p>',
 ingat:'<b>Ingat ni:</b> piksel ialah bintik terkecil dalam imej digital. Tambah satu bit, bilangan warnanya berganda dua.',
 tema:{langit:['#3a0f3a','#a03a78','#ffb0a0'],tanah:['#7a2a5a','#3a1230','#ff8fc0','#5a1c42'],k0:['#4c164a','#5a1d56','#421240'],k1:['#c04a8a','#d05a96','#ac407c'],kaki:'#38103a'},
 bina(A){const K=susun(A),G=mix([['rumah',['00100','01110','11111']],['cawan',['11110','11111','01110']],['bot',['00100','11111','01110']],['hati',['01010','11111','00100']]]),
   baris=(g,j,nm)=>({soal:'Warnakan baris ni',gambar:g,baris:j,sasar:g[j],tanda:'',petua:'1 diwarnakan, 0 dibiarkan. Baca dari kiri.',kenapa:j===g.length-1&&nm?`Siap! Gambar ${nm}.`:`Baris ${g[j]} dah siap.`}),b=satu([1,2,3]),w=satu([4,5,6]),t=satu([3,4]),r=satu(['1011','1101','0110','1001']);
  K.mula('GERAI GAMBAR','#ff8fc0',['1 warnakan,','0 biarkan']);K.blok('pola',[baris([r],0)],4);K.kelip();K.poster();
  K.pijak(soalPijak(`${S_(b+' bit')} boleh buat berapa warna?`,2**b,[2**b+2,2**b*2+(b===1?2:0)].map(v=>v===2**b?v+1:v),`Gandakan 2 sebanyak ${b} kali.`,`${Array(b).fill(2).join(' × ')} = ${2**b} warna.`,b===1?'1 bit ada dua kod: 0 dan 1.':`Kira ${Array(b).fill(2).join(' × ')}.`));
  K.jalan(7,{pepijat:1});K.pegas();K.blok('pola',G[0][1].slice(0,2).map((_,j)=>baris(G[0][1].slice(0,2),j)),5);K.rahsia();
  K.pijak(soalPijak(`Imej ${S_(`${w} × ${t}`)} ada berapa piksel?`,w*t,[w+t,w*t+w],'Darabkan panjang dengan lebar.',`${w} × ${t} = ${w*t} piksel.`,`${t} baris, setiap baris ${w} piksel.`));
  K.kelip();K.pijak(soalPijak('Nak <strong>cetak</strong> gambar tajam?','300 dpi',['24 dpi','72 dpi'],'Lebih tinggi dpi, lebih tajam.','300 dpi untuk cetakan, 72 dpi cukup untuk skrin.','72 dpi cuma cukup untuk skrin.'));
  K.akhir('pola',G[1][1].map((_,j)=>baris(G[1][1],j,G[1][0])),5)}};

/* ---------- 2.2.1 audio ---------- */
const gelung_=(h,n)=>{const X=170/h.length,P=h.map((v,i)=>[X*(i+.5),62-v*17]);return`<div class="lr-fo"><svg viewBox="0 0 170 70" aria-hidden="true">${h.map((v,i)=>`<rect x="${i*X+4}" y="${62-(n[i]+1)*17}" width="${X-8}" height="${(n[i]+1)*17+4}" rx="4" fill="${n[i]+1===v?'#38d39f':'#ffc928'}"/>`).join('')}<path d="M0 ${P[0][1]}${P.map(([x,y],i)=>i?` C${P[i-1][0]+X/2} ${P[i-1][1]} ${x-X/2} ${y} ${x} ${y}`:` L${x} ${y}`).join('')} L170 ${P.at(-1)[1]}" fill="none" stroke="#ff8fc0" stroke-width="5" stroke-linecap="round"/></svg></div>`};
LARIAN['2.2.1b']={
 kisah:'<h2>Larian Kelip: Gerai Karaoke</h2><p>Lagu karaoke dah bercelaru. Pukul blok sampai tangganya <b>ikut tinggi gelombang</b>. Itulah kerja pensampelan.</p>',
 ingat:'<b>Ingat ni:</b> kadar sampel ialah berapa kali bunyi diukur setiap saat, dalam hertz (Hz). Lebih kerap diukur, lebih tepat bunyinya.',
 tema:{langit:['#1c0840','#6a1f8a','#ff5f8a'],tanah:['#4a1f7a','#220c40','#c06aff','#34145a'],k0:['#2c0f5a','#36156a','#260c4e'],k1:['#8a2fb4','#9a3dc4','#7a28a0'],kaki:'#200a48'},
 bina(A){const K=susun(A),pilih=()=>{let h;do h=[0,0,0,0].map(()=>1+Math.floor(Math.random()*3));while(new Set(h).size<3);return h},
   fad=()=>{const h=pilih();return{soal:'Ikut tinggi gelombang',set:h.map(()=>['1','2','3']),bar:true,mula:[0,0,0,0],tanda:'♪',papar:k=>gelung_(h,k.lampu.map(l=>l.n)),semak:n=>{const s=n.findIndex((v,i)=>v+1!==h[i]);return s<0?null:`Blok ke-${s+1} ${n[s]+1<h[s]?'terlalu rendah':'terlalu tinggi'}. Ikut garis merah jambu.`},kenapa:'Ngam! Setiap ukuran disimpan sebagai nombor. Itu pensampelan.'}},s=satu([2,3]),b=satu([2,3]);
  K.mula('KARAOKE','#ff8fc0',['Pukul blok untuk','tukar tingginya']);K.jalan(5);K.blok('pusing',[fad()],4);K.ombak();K.poster();
  K.pijak(soalPijak(`8 000 Hz selama ${S_(s+' saat')}. Berapa sampel?`,fmt(8000*s),['8 000',fmt(8000*s+8000)],'8 000 Hz maksudnya 8 000 sampel setiap saat.',`8 000 × ${s} = ${fmt(8000*s)} sampel.`,`Darabkan 8 000 dengan ${s}.`));
  K.angin();K.jalan(7,{pepijat:1});K.rahsia();K.pijak(soalPijak(`${S_(b+' bit')} boleh simpan berapa aras?`,2**b,[2**b+1,2**b*2],`Gandakan 2 sebanyak ${b} kali.`,`${Array(b).fill(2).join(' × ')} = ${2**b} aras.`,`Kira ${Array(b).fill(2).join(' × ')}.`));
  K.ombak();K.pijak(soalPijak('Unit <strong>kadar sampel</strong>?','Hz',['dpi','piksel'],'Yang tu untuk imej, bukan bunyi.','Hertz (Hz): berapa sampel setiap saat.','Kadar sampel diukur dalam hertz.'));
  K.akhir('pusing',[fad(),fad(),fad()],4)}};

/* ---------- 2.2.2 ---------- */
const WD=[60,240,480],BT=[1,8,24],saizK=(w,b)=>w*w*.75*b/8/1024;
const cetak=(nama,had,w,b)=>({soal:nama,tanda:`${had} KB`,set:[WD,BT],nama:['piksel','bit'],mula:[2,2],
 papar:k=>{const x=WD[k.lampu[0].n],y=BT[k.lampu[1].n],z=saizK(x,y);return`<div class="lr-fo"><canvas></canvas><div>Had ${had} KB<br>Minimum ${w} piksel, ${b} bit<br><span class="${z>had?'lebih':''}">Sekarang ${z<10?z.toFixed(1):Math.round(z)} KB</span></div></div>`},
 lepas:(e,k)=>photo($('canvas',e),WD[k.lampu[0].n],BT[k.lampu[1].n]),
 semak:n=>{const x=WD[n[0]],y=BT[n[1]];return x<w?`Gambar terlalu kecil. Perlu sekurang-kurangnya ${w} piksel.`:y<b?`Warna tak cukup. Perlu sekurang-kurangnya ${b} bit.`:saizK(x,y)>had?`${Math.round(saizK(x,y))} KB, lebih daripada had ${had} KB. ${x>w?'Kurangkan piksel.':'Kurangkan bit.'}`:null},
 kenapa:`${w} piksel dan ${b} bit: jelas, dan muat dalam ${had} KB.`});
LARIAN['2.2.2']={
 kisah:'<h2>Larian Kelip: Kedai Cetak</h2><p>Fail gambar terlalu besar, sampai mesin tersangkut! Laras <b>piksel</b> dan <b>bit warna</b> supaya fail muat, tapi gambarnya masih jelas.</p>',
 ingat:'<b>Ingat ni:</b> lebih banyak piksel dan bit, lebih cantik gambarnya, tapi lebih besar failnya.',
 tema:{langit:['#062038','#125a86','#9ad8e0'],tanah:['#1f5f7a','#0c2c3c','#5ac8e8','#154658'],k0:['#0b2e4c','#103a5c','#092640'],k1:['#1f7fb0','#2c8ec0','#1a709c'],kaki:'#072440'},
 bina(A){const K=susun(A);
  const m=mix([cetak('Gambar laman web',60,240,8),cetak('Poster besar',200,480,8),cetak('Pelan hitam putih',25,480,1),cetak('Ikon penuh warna',10,60,24)]);
  K.mula('KEDAI CETAK','#5ac8e8',['Pukul blok untuk','tukar tetapan']);K.jalan(5);K.blok('pusing',[m[0]],2);K.tali();K.poster();
  K.pijak(soalPijak('Format untuk <strong>animasi</strong>?','GIF',['JPEG','BMP'],'Format tu gambarnya tak boleh bergerak.','GIF boleh simpan animasi, sehingga 256 warna.','Satu je format yang boleh bergerak.'));
  K.angin();K.jalan(7,{pepijat:1});K.blok('urut',[soalUrut('Pukul dari fail paling kecil<br><small>Dimensi sama, bit berbeza</small>',['1 bit','8 bit','24 bit'],'Lebih sedikit bit, lebih kecil failnya. Mula dari bit paling sikit.','1 bit, 8 bit, 24 bit. Lebih banyak bit, lebih besar fail.')],3);
  K.rahsia();K.pijak(soalPijak('Format <strong>tak dimampat</strong>, fail besar?','BMP',['JPEG','GIF'],'Format tu dimampatkan, jadi failnya kecil.','BMP simpan setiap piksel sepenuhnya.','JPEG dan GIF dua-dua dimampatkan.'));
  K.lif();K.akhir('pusing',m.slice(1),2)}};

/* ---------- 2.2.4 ---------- */
const HZ=[8000,10000,20000],BB=[8,16];
const rakam=t=>({soal:`Buat kadar bit ${S_(t+' kbps')}`,tanda:t,set:[['8 000','10 000','20 000'],BB,['Mono','Stereo']],nama:['Hz','bit','saluran'],mula:[0,0,0],
 papar:k=>{const[a,b,c]=k.lampu.map(l=>l.n),z=HZ[a]*BB[b]*(c+1)/1000;return`<div class="lr-fo"><div>${fmt(HZ[a])} × ${BB[b]} × ${c+1}<br><span class="${z>t?'lebih':''}">= ${z} kbps</span></div></div>`},
 semak:([a,b,c])=>{const z=HZ[a]*BB[b]*(c+1)/1000;return z===t?null:`${z} kbps. ${z>t?'Terlebih, kurangkan satu tetapan.':'Kurang lagi. Naikkan satu tetapan.'}`},petua3:`${rumus(t)} = ${t} kbps. Cuba tetapan tu.`,kenapa:`Tepat! ${t} kbps = ${fmt(t*1000)} bit sesaat.`});
function rumus(t){for(const h of HZ)for(const b of BB)for(const c of[1,2])if(h*b*c===t*1000)return`${fmt(h)} Hz × ${b} bit × ${c===1?'mono':'stereo'}`}
LARIAN['2.2.4']={
 kisah:'<h2>Larian Kelip: Studio Rakam</h2><p>Studio perlukan <b>kadar bit</b> yang tepat baru boleh mula rakam. Kadar bit = kadar sampel × kedalaman bit × saluran.</p>',
 ingat:'<b>Ingat ni:</b> kadar bit = kadar sampel × kedalaman bit × saluran. Mono darab 1, stereo darab 2.',
 tema:{langit:['#2c0818','#8a1f3f','#f08a70'],tanah:['#6a1f34','#300c18','#ff7f8f','#4c1424'],k0:['#3c0e26','#48142e','#340b20'],k1:['#b0325a','#c04068','#9c2a4e'],kaki:'#2c0a1c'},
 bina(A){const K=susun(A),k=satu([128,256,320]),f=[satu([80,128]),satu([160,256]),satu([320,640])];
  K.mula('STUDIO RAKAM','#ff8f9f',['Kadar × bit','× saluran']);K.jalan(5);K.pijak(soalPijak('Audio <strong>stereo</strong> ada berapa saluran?','2',['1','4'],'Fikir fon telinga: kiri dan kanan.','Stereo ada dua saluran: kiri dan kanan.','Satu saluran tu mono.'));
  K.blok('pusing',[rakam(satu([128,160]))],3);K.ombak();K.poster();K.jalan(7,{pepijat:1,terbang:1});
  K.blok('urut',[soalUrut('Lagu sama. Pukul dari fail paling kecil',['MIDI','MP3','WAV'],'Arahan not paling kecil, lepas tu yang dimampat, akhir sekali yang tak dimampat.','MIDI simpan arahan not, MP3 dimampat, WAV tak dimampat.')],3);
  K.percik();K.rahsia();K.pijak(soalPijak(`${S_(fmt(k*1000)+' bps')} = berapa kbps?`,k,[k*10,k/2],'Untuk tukar bps kepada kbps, bahagi dengan 1000.',`${fmt(k*1000)} ÷ 1000 = ${k} kbps.`,'Buang tiga sifar di hujung.'));
  K.lif();K.gerak();K.akhir('pusing',f.map(rakam),3)}};

/* ---------- 2.2.6 ---------- */
LARIAN['2.2.6']={
 kisah:'<h2>Larian Kelip: Gudang Data</h2><p>Kotak data berselerak di gudang. Pukul blok ikut <b>susunan saiz</b>, naik lif, dan sampai ke suis utama.</p>',
 ingat:'<b>Ingat ni:</b> 8 bit = 1 bait. Lepas tu semua 1024: bait, KB, MB, GB, TB. Naik unit, bahagi. Turun unit, darab.',
 tema:{langit:['#1a1408','#5a4a24','#e0b060'],tanah:['#5a4020','#2a1c0c','#e8a040','#402c14'],k0:['#2c2210','#362a14','#261d0c'],k1:['#8a6a30','#9a783a','#7a5c28'],kaki:'#1f180a'},
 bina(A){const K=susun(A),n=satu([2,3,4]),U=['bait','KB','MB','GB','TB'];
  const kotakS=()=>{const u=mix([0,1,2,3,4]).slice(0,4).sort((a,b)=>a-b),v=u.map(i=>`${satu(i===4?[1,2]:[2,5,8,9])} ${U[i]}`);return soalUrut('Pukul dari paling kecil',v,'Tengok unitnya dulu: bait, KB, MB, GB, TB.',v.join(', ')+'.')};
  K.mula('GUDANG DATA','#ffc928',['Tengok unit,','bukan nombor']);K.jalan(5);
  K.pijak(soalPijak(`${S_(n*8+' bit')} = berapa bait?`,n,[n*8,n+1],'8 bit = 1 bait. Bahagi dengan 8.',`${n*8} ÷ 8 = ${n} bait.`,`Berapa kali 8 masuk dalam ${n*8}?`));
  K.lif();K.blok('urut',[soalUrut('Pukul dari unit paling kecil',['bait','KB','MB','GB'],'Ingat: bait, kilo, mega, giga.','bait, KB, MB, GB. Setiap satu 1024 kali lebih besar.')],4);K.tali(-110);K.poster();
  K.pijak(soalPijak(`${S_('1 KB')} = berapa bait?`,'1024',['1000','8'],'Hampir 1000, tapi bukan 1000. Guna gandaan 2.','1 KB = 1024 bait.','2 didarab dengan 2 sepuluh kali.'));
  K.pegas();K.jalan(7,{pepijat:1});K.rahsia();K.pijak(soalPijak(`Tukar ${S_('KB ke MB')}. Buat apa dengan 1024?`,'Bahagi',['Darab','Tambah'],'MB lebih besar, jadi nombornya mesti jadi kecil.','Naik ke unit besar, bahagi 1024.','Nombornya mengecil bila dibahagi.'));
  K.lif();K.gerak();K.akhir('urut',[kotakS(),kotakS(),kotakS()],4)}};

/* ---------- Cabaran Bab 2: lawan Raja Pepijat ---------- */
LARIAN.C2={
 kisah:'<h2>Lawan Raja Pepijat</h2><p>Dia dah padamkan Roda Pasar Malam! Jawab soalan untuk <b>pecahkan perisai</b>, lepas tu <b>lompat atas kepala dia</b>. Lima perisai semuanya.</p>',
 ingat:'<b>Bab 2 dalam satu ayat:</b> nombor, huruf, gambar dan bunyi, semuanya disimpan dalam komputer sebagai 0 dan 1.',
 menang:'Roda Pasar Malam menyala semula!',pergi:'Tak guna! Jumpa kau di dunia lain!',
 tema:{langit:['#1a0626','#5a1440','#d8463e'],tanah:['#5a1f4a','#260c24','#ff5c8a','#40163a'],k0:['#2c0c34','#36103c','#260a2e'],k1:['#8a2f7a','#9a3d86','#7a286c'],kaki:'#1c0820'},
 bina(A){const K=susun(A),n=satu([10,11,13,14]),t=pasang(3,6,1,3,bawa)[0],k=pasang(4,7,1,3,perluPinjam)[0],w=satu(['KEM','API','BAS','PEN','JAM','TEH']),u=satu([['5 bit','1 bait','2 KB','1 MB'],['9 bait','5 KB','2 MB','1 GB'],['8 KB','3 MB','2 GB','1 TB']]);
  const lajur=satu([{soal:soalTambah(...t),n:2},{soal:soalTolak(...k),n:3}]),tetap=satu([{soal:rakam(satu([160,256])),n:3},{soal:cetak('Gambar laman web',60,240,8),n:2},{soal:cetak('Ikon penuh warna',10,60,24),n:2}]);
  K.mula('RAJA PEPIJAT','#ff5c8a',['Dia tunggu','di hujung sana']);K.jalan(7,{pepijat:1});K.pijak(soalPijak('Mana simpan <strong>bunyi</strong>?','WAV',['GIF','BMP'],'Yang tu format gambar.','WAV simpan bunyi tanpa dimampat.','GIF dan BMP dua-dua untuk gambar.'));
  K.poster();K.ombak();K.jalan(6,{terbang:1});K.rahsia();K.kelip();K.jalan(6,{gerai:0});
  K.arena([
   {jenis:'pola',soal:soalNilai(n,4),n:4,kuasa:['anak'],rehat:7,ejek:'Berani kau masuk! Anak-anak, serang!'},
   {jenis:'lajur',...lajur,kuasa:['hujan','anak'],rehat:6.5,hujan:2,ejek:'Rasakan hujan bit rosak aku!'},
   {jenis:'urut',soal:soalUrut('Pukul dari paling kecil',u,'Tengok unitnya dulu: bit, bait, KB, MB, GB, TB.',u.join(', ')+'.'),n:4,kuasa:['hentak','hujan'],rehat:6,hujan:2,ejek:'Aku hentak sampai bergegar!'},
   {jenis:'kutip',soal:{kata:w,huruf:[...w,...mix([...'ABEKMOST'].filter(c=>!w.includes(c))).slice(0,1)],soal:'Cari huruf',tanda:'ASCII',kenapa:`Perkataannya ${w}!`},n:4,di:[[5.6,6.3],[7.8,5.3],[10,6.3],[12.2,5.3]],kuasa:['gelap','hujan'],rehat:6.5,hujan:2,ejek:'Aku padamkan semua lampu!'},
   {jenis:'pusing',...tetap,kuasa:['hentak','hujan','anak'],rehat:5.2,hujan:3,ejek:'Cukup! Ini semua kuasa aku!'}],
   {kena:'Kena! Roda dah menyala sikit.',suis:'Raja Pepijat dah kalah! Lari ke suis dan hidupkan roda!'})}};
