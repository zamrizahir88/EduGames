// Tingkatan 1 Bab 1: asas pemikiran komputasional (1.1.1 hingga 1.1.5). Semua kes dan contoh ditulis sendiri.
const TEK=['Leraian','Pengecaman corak','Peniskalaan','Pengitlakan'];
const TEK_KERJA=['Pecahkan masalah besar jadi bahagian kecil','Cari yang sama dan yang berbeza','Simpan yang penting, tinggalkan yang lain','Bina model yang boleh dipakai semula'];
const TEK_KES=[
 ['Kelip bahagikan kerja kemas kem kepada dapur, khemah dan padang.','Aina asingkan projek sekolah jadi lima tugasan kecil.','Cikgu pecahkan sukan sekolah kepada acara, hadiah dan makanan.'],
 ['Kelip perasan lampu kem terpadam setiap kali hujan.','Hakim nampak semua jejak tu ada tiga jari.','Mei perasan jawapan soalan 1, 2 dan 3 dicari dengan cara yang sama.'],
 ['Nak kira kayu api, Kelip abaikan warna dan bau kayu tu.','Peta kem tunjuk jalan sahaja, pokok kecil tak dilukis.','Nak pilih bas, Ravi cuma tengok masa dan tambang.'],
 ['Kelip tulis satu formula yang boleh kira timbunan kayu mana-mana saiz.','Sofea tulis langkah pasang khemah yang boleh ikut untuk semua khemah.','Satu resipi yang jadi, tak kira untuk 4 orang atau 40 orang.']];
const teknikQ=i=>{const s=mix(TEK_KES[i])[0];return pick({t:`${s} Teknik apa ni?`,a:TEK[i],no:TEK.filter((_,j)=>j!==i),why:`${TEK[i]}: ${TEK_KERJA[i].toLowerCase()}.`,hint:g=>`${g} tu untuk: ${TEK_KERJA[TEK.indexOf(g)].toLowerCase()}. Cuba lagi.`})};
const abc=i=>'ABCDEF'[i];

/* gambar timbunan kayu: l batang selapis, n lapisan */
const kayu=(l,n,maks=n)=>`<svg viewBox="0 0 ${l*24+4} ${maks*24+4}" aria-hidden="true">${Array.from({length:n*l},(_,i)=>{const x=14+(i%l)*24,y=maks*24-10-Math.floor(i/l)*24;return`<circle cx="${x}" cy="${y}" r="11.500" fill="#8a5424"/><circle cx="${x}" cy="${y}" r="8" fill="#f0c481"/><circle cx="${x}" cy="${y}" r="3.500" fill="none" stroke="#c98f4b" stroke-width="2"/>`}).join('')}</svg>`;

/* ---------- 1.1.1 ---------- */
lesson('1.1.1',{title:'Empat kuasa penyiasat',where:'1.1.1 di Pondok Kes',col:['#17806a','#ffc928'],win:'empat kuasa tu dah jadi milik kau!',
 try(){let jum=0,k=0;tryScreen('Kes pertama! Unggun api malam ni nak pakai semua kayu ni. <b>Berapa batang semuanya?</b> Jangan kira satu-satu. Tekan satu timbunan demi satu timbunan.',`<div class="timbun">${[1,2,3,4].map(n=>`<button class="tap" data-n="${n}" aria-label="Timbunan ${n}">${kayu(4,n,4)}<b>?</b></button>`).join('')}</div><span class="total" id="jm">Jumlah: 0</span>`);
  $$('.timbun button').forEach(b=>b.onclick=()=>{if(b.classList.contains('on'))return;const n=+b.dataset.n;b.classList.add('on');$('b',b).textContent=`4 × ${n} = ${4*n}`;jum+=4*n;$('#jm').textContent='Jumlah: '+jum;beep(400+jum*12);
   if(++k===4)tryWin('40 batang! Tadi kau pecahkan masalah, nampak corak 4 selapis, abaikan warna kayu, dan pakai cara yang sama setiap kali. Itulah <b>pemikiran komputasional</b>.',$('.timbun'));else say(`Timbunan ni ${n} lapis, setiap lapis 4 batang. Tinggal ${4-k} timbunan.`)})},
 notes:[
  ()=>flip('<b>Pemikiran komputasional</b> bukan maksudnya fikir macam komputer. Ia cara <b>manusia</b> selesaikan masalah, langkah demi langkah. Ada empat teknik. Buka semua fail kes ni.',TEK.map((t,i)=>[t,TEK_KERJA[i]]),'Empat teknik, satu pasukan. Selalunya dipakai ikut turutan ni.'),
  ()=>noteQ(place({t:'Kes besar baru masuk! Susun teknik ikut <b>turutan</b> biasa.',slots:['1','2','3','4'],a:TEK,why:'Pecahkan dulu, cari corak, ambil yang penting, baru bina model.',hint:'Mula dengan memecahkan masalah. Model dibina paling akhir.'})),
  ()=>noteQ(bucket({t:'Kelip nak kira bilangan kayu api. Mana maklumat <b>penting</b>, mana tak penting?',bins:['Penting','Tak penting'],items:[['Batang selapis',0],['Bilangan lapisan',0],['Warna kayu',1],['Bau kayu',1],['Siapa yang potong',1]],why:'Inilah <b>peniskalaan</b>. Warna dan bau tak ubah jumlah kayu.'})),
  ()=>{screen('Corak tadi boleh jadi satu <b>model</b>: 4 × bilangan lapisan. Tarik sampai 10 lapis. Formulanya tetap sama.','<div id="wb" class="tinggi"></div>'+slider('s','',9));const f=()=>{const n=+$('#s').value+1;$('#wb').innerHTML=kayu(4,n,10);$('#sl').innerHTML=`4 × ${n} = <b>${4*n} batang</b>`;if(n===10)ok('Itulah <b>pengitlakan</b>: satu formula, boleh jawab timbunan setinggi mana pun.')};$('#s').oninput=f;f()},
  ()=>noteQ(place({t:'Dalam buku, setiap teknik ada nama Inggeris juga. Padankan.',slots:TEK,a:['Decomposition','Pattern Recognition','Abstraction','Generalisation'],why:'Decompose maksudnya leraikan, pattern maksudnya corak.',hint:'Pattern = corak. Abstract = ambil inti sahaja. General = umum.'}))],
 practice:[
  ()=>place({t:'Padankan teknik dengan kerjanya.',slots:TEK,a:['Pecahkan','Cari yang sama','Ambil yang penting','Bina model'],why:'Leraian pecahkan, corak cari persamaan, peniskalaan pilih, pengitlakan bina model.',hint:'Kotak merah belum kena. Ingat balik fail kes tadi.'}),
  ()=>teknikQ(2),
  ()=>{const l=R(3,6),n=R(5,9);return type({t:`Setiap lapisan ada <b>${l} kotak</b>. Kalau ada <b>${n} lapisan</b>, berapa kotak semuanya?`,a:l*n,h:`<div class="tinggi">${kayu(l,3)}</div>`,why:`Guna model yang sama: ${l} × ${n} = <b>${l*n}</b>.`,hint:`Darabkan kotak selapis dengan bilangan lapisan.`})}],
 quiz:()=>some([
  ()=>teknikQ(0),()=>teknikQ(1),()=>teknikQ(2),()=>teknikQ(3),
  ()=>pick({t:'Pemikiran komputasional ialah cara siapa selesaikan masalah?',a:'Manusia, dengan atau tanpa bantuan mesin',no:['Komputer sahaja, tanpa manusia','Robot yang boleh berfikir sendiri','Orang yang pandai menaip sahaja'],why:'Komputer tak boleh fikir sendiri. Manusia yang fikir, mesin boleh bantu.'}),
  ()=>{const i=R(0,2);return pick({t:`Lepas <b>${TEK[i].toLowerCase()}</b>, biasanya teknik apa pula?`,a:TEK[i+1],no:TEK.filter((_,j)=>j!==i+1),why:'Turutannya: '+TEK.join(', ').toLowerCase()+'.'})},
  ()=>pick({t:'Hasil teknik <b>pengitlakan</b> boleh jadi apa?',a:'Formula atau langkah yang boleh dipakai semula',no:['Senarai barang yang tak penting','Masalah yang lebih besar','Jawapan untuk satu soalan sahaja'],why:'Model boleh jadi formula, peraturan atau langkah-langkah.'}),
  ()=>{const l=R(3,5),a=mix([2,3,4,5]).slice(0,3).sort();return type({t:`Tiga timbunan, setiap lapis ada <b>${l} kayu</b>. Tingginya ${a.join(', ')} lapis. Berapa kayu semuanya?`,a:l*(a[0]+a[1]+a[2]),why:a.map(x=>l*x).join(' + ')+` = <b>${l*(a[0]+a[1]+a[2])}</b>.`})}],5)});

/* ---------- 1.1.2 ---------- */
const TERTIB=[
 ['cuci tangan',['Basahkan tangan','Sapu sabun','Gosok semua jari','Bilas dengan air']],
 ['hantar surat',['Tulis surat','Masukkan dalam sampul','Lekat setem','Pos surat']],
 ['tanam pokok',['Gali lubang','Letak anak pokok','Timbus dengan tanah','Siram air']],
 ['goreng telur',['Panaskan minyak','Pecahkan telur','Balikkan telur','Angkat dan hidang']]];
const tertibQ=k=>{const[n,s]=TERTIB[k];return place({t:`Susun langkah <b>${n}</b> ikut tertib.`,slots:['1','2','3','4'],a:s,why:s.join(', ').toLowerCase().replace(/^./,c=>c.toUpperCase())+'.',hint:'Bayangkan kau buat sendiri. Apa yang mesti siap dulu?'})};
const kosQ=()=>{const a=R(2,5),x=R(2,5)*10,b=R(3,6),y=R(2,9);return type({t:`Kos kem: <b>${a} khemah</b> harga RM${x} satu, dan <b>${b} lampu</b> harga RM${y} satu. Jumlahnya berapa ringgit?`,a:a*x+b*y,why:`Khemah: ${a} × ${x} = ${a*x}. Lampu: ${b} × ${y} = ${b*y}. Jumlah <b>RM${a*x+b*y}</b>.`,hint:`Leraikan dulu. Khemah sahaja: ${a} × ${x} = ${a*x}. Sekarang kira lampu.`})};
lesson('1.1.2',{title:'Pecahkan kes besar',where:'1.1.2 di Tapak Unggun Api',col:['#c2500c','#ffe2a8'],win:'kes besar pun kau boleh leraikan!',
 try(){const P=[['Makanan','Beli ayam','Bakar ayam'],['Tempat','Cari tapak','Susun kerusi'],['Persembahan','Pilih lagu','Berlatih']];let n=0;
  tryScreen('Cikgu suruh Kelip buat <b>malam unggun api</b>. Besarnya kerja! Tekan kerja tu untuk pecahkan, sampai semuanya jadi kecil.','<div class="pokok"><button class="tap akar">Malam unggun api</button><div class="dahan"></div></div>');
  $('.akar').onclick=e=>{e.target.disabled=true;e.target.classList.add('on');beep(300,450);$('.dahan').innerHTML=P.map((p,i)=>`<div><button class="tap" data-i="${i}">${p[0]}</button><div class="daun"></div></div>`).join('');say('Dah jadi tiga bahagian. Tapi masih besar. Pecahkan lagi!');
   $$('.dahan .tap').forEach(b=>b.onclick=()=>{const p=P[b.dataset.i];b.disabled=true;b.classList.add('on');b.nextElementSibling.innerHTML=p.slice(1).map(x=>`<span>${x}</span>`).join('');beep(500+n*90,650+n*90);if(++n===3)tryWin('Satu kerja besar dah jadi enam kerja kecil. Boleh bahagi dengan kawan pula. Itulah <b>leraian</b>!',$('.pokok'));else say(`Kemas! Tinggal ${3-n} bahagian lagi.`)})}},
 notes:[
  ()=>flip('Tak tahu nak pecahkan macam mana? <b>Tanya soalan.</b> Contohnya, untuk kemas beg sekolah. Buka semua.',[['Nak bawa apa?','Buku ikut jadual esok'],['Mana dulu?','Buku berat masuk dulu'],['Letak mana?','Bekas air di poket tepi'],['Bila siap?','Lepas semak senarai']],'Setiap jawapan jadi satu bahagian kecil. Sekarang sesiapa pun boleh ikut.'),
  ()=>noteQ(tertibQ(0)),
  ()=>{const K=[['Khemah',4,30],['Meja',2,15],['Lampu',5,8]];let j=0,k=0;screen('Kira kos kem sekali gus memang pening. Leraikan: tekan <b>satu barang</b> demi satu barang.',`<div class="kos">${K.map((x,i)=>`<button class="tap" data-i="${i}"><b>${x[0]}</b><span>${x[1]} × RM${x[2]}</span></button>`).join('')}</div><span class="total" id="jm">RM0</span>`);
   $$('.kos .tap').forEach(b=>b.onclick=()=>{const x=K[b.dataset.i];b.disabled=true;b.classList.add('on');$('span',b).textContent=`${x[1]} × RM${x[2]} = RM${x[1]*x[2]}`;j+=x[1]*x[2];$('#jm').textContent='RM'+j;beep(400+k*120);if(++k===3)ok('120 + 30 + 40 = <b>RM190</b>. Tiga kiraan senang, satu jawapan besar.');else say(`${x[0]}: RM${x[1]*x[2]}. Teruskan.`)})},
  ()=>noteQ(pick({t:'Kelip goreng telur: pecahkan telur, balikkan, hidang. Telur melekat! Langkah apa <b>tertinggal</b>?',a:'Panaskan minyak',no:['Basuh pinggan','Beli ayam','Tutup lampu'],why:'Satu langkah hilang pun boleh rosakkan hasil. Sebab tu kena <b>tertib</b> dan lengkap.',hint:'Apa yang perlu ada dalam kuali sebelum telur masuk?'})),
  ()=>noteQ(bucket({t:'Kelip nak buat <b>majlis hari jadi</b>. Asingkan kerja kecil ke bahagian yang betul.',bins:['Makanan','Hiasan'],items:[['Tempah kek',0],['Tiup belon',1],['Bancuh air',0],['Gantung lampu',1],['Goreng mi',0]],why:'Dah terasing, dua orang boleh buat serentak.'}))],
 practice:[
  ()=>tertibQ(2),
  ()=>kosQ(),
  ()=>bucket({t:'Projek <b>papan cerita kelas</b>. Kerja mana masuk bahagian mana?',bins:['Isi','Bahan'],items:[['Tulis cerita',0],['Beli kertas',1],['Pilih gambar',0],['Pinjam gunting',1],['Semak ejaan',0]],why:'Isi ialah apa yang orang baca. Bahan ialah apa yang kita guna.'})],
 quiz:()=>some([
  ()=>tertibQ(R(0,1)),()=>tertibQ(R(2,3)),kosQ,
  ()=>pick({t:'Apa gunanya leraian?',a:'Masalah besar jadi lebih senang difahami',no:['Masalah jadi lebih besar','Kita tak perlu selesaikan masalah','Semua langkah boleh dilangkau'],why:'Bahagian kecil boleh diteliti dan diselesaikan satu demi satu.'}),
  ()=>{const[n,s]=mix(TERTIB)[0],i=R(1,2);return pick({t:`Langkah ${n}: ${s.filter((_,j)=>j!==i).join(', ').toLowerCase()}. Apa yang <b>tertinggal</b>?`,a:s[i],no:mix(TERTIB.filter(x=>x[0]!==n).map(x=>x[1][i])),why:`Turutan penuh: ${s.join(', ').toLowerCase()}.`})},
  ()=>pick({t:'Mana satu <b>leraian</b> untuk kerja "bersihkan kem"?',a:'Sapu khemah, basuh pinggan, kutip sampah',no:['Bersihkan kem cepat-cepat','Kem mesti bersih','Tunggu hujan bersihkan kem'],why:'Kerja besar tu dipecahkan jadi tiga kerja kecil yang jelas.'}),
  ()=>{const a=R(2,4),b=R(5,9),c=R(2,4);return type({t:`Lawatan: <b>${a} bas</b>, setiap bas ada <b>${b} baris</b>, setiap baris <b>${c} orang</b>. Berapa orang semuanya?`,a:a*b*c,why:`Satu bas: ${b} × ${c} = ${b*c}. ${a} bas: ${b*c} × ${a} = <b>${a*b*c}</b>.`})},
  ()=>pick({t:'Kenapa langkah perlu disusun ikut <b>tertib</b>?',a:'Sebab ada langkah yang mesti siap dulu',no:['Supaya senarai nampak panjang','Sebab komputer suka nombor','Tertib tak penting langsung'],why:'Contohnya, tak boleh pos surat sebelum tulis surat.'})],5)});

/* ---------- 1.1.3 ---------- */
const BTK=[['bulat','<circle cx="30" cy="30" r="22" fill="#ff6272"/>'],['segi tiga','<path d="M30 6l26 46H4z" fill="#38b98f"/>'],['bintang','<path d="M30 3l8 18 19 2-14 13 4 19-17-10-17 10 4-19L3 23l19-2z" fill="#ffb700"/>'],['petak','<rect x="8" y="8" width="44" height="44" rx="6" fill="#4a86e8"/>']];
const btk=i=>`<svg class="btk" viewBox="0 0 60 60" role="img" aria-label="${BTK[i][0]}">${BTK[i][1]}</svg>`;
const ULANG=[[0,1],[0,0,1],[0,1,1],[0,1,2]];
const barisCorak=(s,n)=>`<div class="jejak">${Array.from({length:n},(_,i)=>btk(s[i%s.length])).join('')}<b>?</b></div>`;
const corakQ=()=>{const u=mix(ULANG)[0],m=mix([0,1,2,3]),s=u.map(i=>m[i]),n=R(6,8);return pick({t:'Apa bentuk <b>seterusnya</b>?',h:barisCorak(s,n),a:btk(s[n%s.length]),no:[0,1,2,3].filter(i=>i!==s[n%s.length]).map(btk),why:`Yang berulang: ${s.map(i=>BTK[i][0]).join(', ')}.`,hint:`Cari kumpulan yang berulang. Dia bermula semula setiap ${s.length} bentuk.`})};
const nomborQ=()=>{const a=R(1,9),d=R(2,9),s=[0,1,2,3].map(i=>a+i*d);return type({t:`Sambung corak: <b>${s.join(', ')}, ?</b>`,a:a+4*d,why:`Setiap kali tambah ${d}: ${s[3]} + ${d} = <b>${a+4*d}</b>.`,hint:`Beza antara ${s[0]} dan ${s[1]} ialah ${d}. Sama tak untuk yang lain?`})};
const SISI=[3,4,5,6,8],NSISI={3:'segi tiga',4:'segi empat',5:'pentagon',6:'heksagon',8:'oktagon'};
const poligon=n=>{const P=Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2-Math.PI/2+(n%2?0:Math.PI/n);return[110+80*Math.cos(a),100+80*Math.sin(a)]});return`<svg viewBox="0 0 220 200" role="img" aria-label="${NSISI[n]}"><path d="M${P.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')}z" fill="#c8f3e4" stroke="#17806a" stroke-width="7" stroke-linejoin="round"/>${P.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#ffc928" stroke="#17113b" stroke-width="3"/>`).join('')}</svg>`};
lesson('1.1.3',{title:'Jejak yang berulang',where:'1.1.3 di Denai Hutan',col:['#38b98f','#fff0bd'],win:'tak ada corak yang boleh lari daripada mata kau!',
 try(){const Q=[[0,1],[2,2,1],[3,0,0,2]];let k=0;tryScreen('Bekalan makanan hilang! Ada <b>jejak pelik</b> atas tanah. Jejak apa yang seterusnya?','<div id="jj"></div>');
  const soal=()=>{const s=Q[k],n=[5,7,9][k],a=s[n%s.length];$('#jj').innerHTML=barisCorak(s,n)+`<div class="row">${[0,1,2,3].map(i=>`<button class="tap btkb" data-i="${i}">${btk(i)}</button>`).join('')}</div>`;
   $$('.btkb').forEach(b=>b.onclick=()=>{if(+b.dataset.i!==a){b.disabled=true;return say(`Bukan yang tu. Kumpulan yang berulang ada ${s.length} bentuk. Sebut kuat-kuat dari mula.`,'oops')}beep(500+k*150,700+k*150);if(++k===3)tryWin('Jumpa! Bila tahu apa yang berulang, kau boleh <b>teka</b> apa yang akan datang. Itulah pengecaman corak.',$('.jejak'));else{soal();say(`Betul! Jejak ${k+1} lebih susah sikit.`)}})};soal()},
 notes:[
  ()=>{let A=[6,3,8,2],n=0;screen('Corak pun ada dalam <b>cara kerja</b>. Susun kad dari kecil ke besar: tekan satu kad untuk banding dengan jiran <b>kanan</b> dia.','<div class="digits" id="kd"></div>');const draw=()=>{$('#kd').innerHTML=A.map((x,i)=>`<button class="digit tap" data-i="${i}">${x}</button>`).join('');$$('#kd .tap').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i===A.length-1)return say(`${A[i]} dah paling hujung, tak ada jiran kanan.`);if(A[i]<A[i+1])return say(`${A[i]} lebih kecil daripada ${A[i+1]}. Biarkan.`);[A[i],A[i+1]]=[A[i+1],A[i]];n++;beep(400+n*70);draw();if(A.every((x,j)=>!j||A[j-1]<x)){lock();ok(`Siap dengan ${n} pertukaran. Setiap langkah <b>sama</b>: banding dua, yang kecil ke kiri. Yang <b>berbeza</b> cuma nombornya.`)}else say(`Tukar! ${A[i]} ke kiri, ${A[i+1]} ke kanan.`)})};draw()},
  ()=>noteQ(bucket({t:'Pengecaman corak maksudnya cari <b>persamaan</b> dan <b>perbezaan</b>. Banding dua khemah ni.',bins:['Sama','Berbeza'],items:[['Bentuk',0],['Warna',1],['Ada bendera',0],['Saiz',1]],why:'Bentuk dan bendera sama. Warna dan saiz pula berbeza.'})),
  ()=>{screen('Kelip berjalan keliling setiap bentuk. Tarik, dan perhati berapa <b>darjah</b> dia pusing di setiap bucu.','<div id="wb" class="tinggi"></div>'+slider('s','',4));const f=()=>{const n=SISI[+$('#s').value];$('#wb').innerHTML=poligon(n);$('#sl').innerHTML=`${NSISI[n]}: 360 ÷ ${n} = <b>${360/n}°</b>`;if(n===8)ok('Nampak coraknya? <b>360 ÷ bilangan sisi.</b> Ingat satu corak, boleh lukis semua bentuk.')};$('#s').oninput=f;f()},
  ()=>noteQ(type({t:'Lampu kem berkelip pada saat ke <b>4, 7, 10, 13</b>. Bila dia berkelip lagi?',a:16,unit:'saat',why:'Tambah 3 setiap kali. 13 + 3 = 16.',hint:'Berapa beza antara 4 dan 7? Antara 7 dan 10?'}))],
 practice:[
  corakQ,
  ()=>place({t:'Sambung corak <b>5, 10, 15</b>.',slots:['4','5','6'],a:['20','25','30'],extra:['22'],why:'Tambah 5 setiap kali.',hint:'Semua nombor ni ada beza yang sama.'}),
  ()=>{const n=mix([3,4,5,6])[0];return type({t:`Nak lukis <b>${NSISI[n]}</b> yang semua sisinya sama. Berapa darjah pusing di setiap bucu?`,a:360/n,unit:'°',h:`<div class="tinggi">${poligon(n)}</div>`,why:`360 ÷ ${n} = <b>${360/n}</b>.`,hint:`Kira bilangan sisi, lepas tu 360 bahagi dengan bilangan tu.`})}],
 quiz:()=>some([
  corakQ,nomborQ,
  ()=>{const a=mix([2,3,4,5,6,7,8,9]).slice(0,2).sort((x,y)=>y-x);return pick({t:`Kad <b>${a[0]}</b> di kiri, kad <b>${a[1]}</b> di kanan. Nak susun kecil ke besar, buat apa?`,a:'Tukar tempat',no:['Biarkan','Buang satu kad'],why:`${a[1]} lebih kecil, jadi dia patut ke kiri.`})},
  ()=>{const n=mix([4,5,6,8])[0];return type({t:`Bentuk ada <b>${n} sisi</b> yang sama panjang. Berapa darjah pusing setiap bucu?`,a:360/n,unit:'°',why:`360 ÷ ${n} = <b>${360/n}</b>.`})},
  ()=>{const m=mix([1,2,3]),h=['Isnin','Selasa','Rabu','Khamis','Jumaat'];return pick({t:'Kantin jual nasi lemak pada Isnin, mi pada Selasa, nasi lemak pada Rabu, mi pada Khamis. Jumaat?',a:'Nasi lemak',no:['Mi','Roti canai','Kantin tutup'],why:'Dua menu bersilih ganti: nasi lemak, mi, nasi lemak, mi.'})},
  ()=>pick({t:'Kenapa corak berguna?',a:'Cara yang sama boleh dipakai untuk masalah serupa',no:['Supaya masalah nampak cantik','Supaya tak perlu fikir langsung','Sebab semua masalah sama sahaja'],why:'Jumpa corak, guna semula cara yang dah jadi.'}),
  ()=>{const d=R(2,5),a=R(21,30);return type({t:`Corak menurun: <b>${[0,1,2,3].map(i=>a-i*d).join(', ')}, ?</b>`,a:a-4*d,why:`Tolak ${d} setiap kali: ${a-3*d} − ${d} = <b>${a-4*d}</b>.`})},
  ()=>place({t:'Asalnya <b>5, 2, 4</b>. Susun dari kecil ke besar.',slots:['Kecil','Tengah','Besar'],a:['2','4','5'],why:'2, 4, 5. Banding dua-dua sampai semua kena.'})],5)});

/* ---------- 1.1.4 ---------- */
// peta jarak: N = nama dan kedudukan (%), E = [a,b,jarak,rosak,kedudukan label]
const jarakPeta=(N,E,o={})=>`<div class="jarak"><svg viewBox="0 0 100 75" preserveAspectRatio="none" aria-hidden="true">${E.map(([a,b,,r],i)=>`<path data-e="${i}" class="${r?'rosak':''}" d="M${N[a][1]} ${N[a][2]*.75}L${N[b][1]} ${N[b][2]*.75}"/>`).join('')}</svg>${E.map(([a,b,d,r,t=.5],i)=>{const x=N[a][1]+(N[b][1]-N[a][1])*t,y=N[a][2]+(N[b][2]-N[a][2])*t;return`<${o.tepi?'button':'span'} class="jr ${o.tepi?'tap':''} ${r?'rosak':''}" data-e="${i}" style="left:${x}%;top:${y}%">${r?'roboh':d}</${o.tepi?'button':'span'}>`}).join('')}${N.map((n,i)=>`<${o.tepi?'span':'button'} class="nod ${o.tepi?'':'tap'}" data-n="${i}" style="left:${n[1]}%;top:${n[2]}%">${n[0]}</${o.tepi?'span':'button'}>`).join('')}</div>`;
const laluanQ=()=>{const n=mix(['Sungai','Bukit','Gua','Ladang']).slice(0,3),a=R(4,7),b=a+R(2,4),c=b+R(2,4),J=mix([[n[0],a,1],[n[1],b,0],[n[2],c,0]]);return pick({t:`Pilih laluan <b>paling dekat</b> yang selamat. Jambatan di laluan ${n[0]} dah roboh.`,h:`<ul class="steps">${J.map(x=>`<li>${x[0]}: <b>${x[1]} km</b></li>`).join('')}</ul>`,a:n[1],no:[n[0],n[2]],why:`${n[0]} tak boleh lalu. Antara yang tinggal, ${n[1]} paling dekat, ${b} km.`,hint:'Ada dua syarat: jalan mesti elok, dan jaraknya paling dekat.'})};
const PENTING=[
 ['pilih <b>bas</b> ke sekolah',['Masa bertolak','Tambang'],['Warna bas','Nama pemandu']],
 ['beli <b>kasut sukan</b>',['Saiz kaki','Harga'],['Bentuk kotak','Lagu di kedai']],
 ['pilih <b>tapak khemah</b>',['Tanah rata','Jauh dari sungai deras'],['Warna rumput','Bentuk awan']]];
const pentingQ=k=>{const[t,p,x]=PENTING[k];return bucket({t:`Nak ${t}. Mana penting, mana tak?`,bins:['Penting','Tak penting'],items:[...p.map(s=>[s,0]),...x.map(s=>[s,1])],why:`${p.join(' dan ')} mengubah keputusan. Yang lain tak.`})};
lesson('1.1.4',{title:'Pilih yang penting',where:'1.1.4 di Jambatan Kayu',col:['#1c5fc4','#ffc928'],win:'keputusan kau memang tepat!',
 try(){const B=[['Lampu suluh',1],['Air',1],['Peta',1],['Wisel',1],['Bantal besar',0],['Televisyen',0],['Patung',0],['Kasut tinggi',0]],s=new Set();
  tryScreen('Kelip nak jejak pencuri <b>malam ni dalam hutan</b>. Beg dia muat <b>empat barang</b> je. Pilih yang paling penting.',`<div class="beg">${mix(B).map(b=>`<button class="tap" data-p="${b[1]}" aria-pressed="false">${b[0]}</button>`).join('')}</div><span class="total" id="jm">Beg: 0 / 4</span>`);
  $$('.beg .tap').forEach(b=>b.onclick=()=>{if(!s.has(b)&&s.size===4)return say('Beg dah penuh. Keluarkan satu barang dulu.');s.has(b)?s.delete(b):s.add(b);const y=s.has(b);b.classList.toggle('on',y);b.setAttribute('aria-pressed',y);tick(y);$('#jm').textContent=`Beg: ${s.size} / 4`;
   if(s.size<4)return;const x=[...s].filter(e=>e.dataset.p==='0');if(x.length)say(`${x[0].textContent} tak tolong dalam hutan gelap. Tukar dengan yang lain.`,'oops');else tryWin('Tepat! Kau pilih ikut <b>apa yang tugas tu perlukan</b>, bukan ikut suka. Itulah aspek penting.',$('.beg'))})},
 notes:[
  ()=>noteQ(pick({t:'<b>Aspek penting</b> ialah perkara yang boleh <b>ubah hasil</b>. Kelip nak masak nasi. Mana satu aspek penting?',a:'Banyak mana air',no:['Warna periuk','Jenama dapur','Lagu di radio'],why:'Terlebih air, nasi jadi bubur. Warna periuk tak ubah apa-apa.',hint:'Cuba tanya: kalau yang tu berubah, nasi jadi lain tak?'})),
  ()=>{const N=[['Kem',11,50],['Jeti',38,13],['Bukit',38,87],['Gua',55,58],['Pondok',87,60]],E=[[0,1,4],[0,2,6],[1,3,5],[1,4,3,1,.52],[2,3,2],[3,4,4,0,.5],[2,4,9,0,.55]];let j=[0],km=0;
   screen('Cari laluan <b>paling dekat</b> dari Kem ke Pondok. Tekan tempat satu demi satu. Awas, ada jambatan roboh!',jarakPeta(N,E)+'<div class="row"><span class="total" id="jm">0 km</span><button class="btn alt" id="again">Ulang</button></div>');
   const mula=()=>{j=[0];km=0;draw()},draw=()=>{$('#jm').textContent=km+' km';$$('.nod').forEach((b,i)=>b.classList.toggle('on',j.includes(i)));$$('.jarak path').forEach((p,i)=>p.classList.toggle('on',j.some((a,q)=>q&&[a,j[q-1]].sort().join()===E[i].slice(0,2).sort().join())))};$('#again').onclick=()=>{mula();say('Ok, mula semula dari Kem.')};
   $$('.nod').forEach((b,i)=>b.onclick=()=>{if(j.at(-1)===4)mula();const a=j.at(-1);if(i===a)return;const e=E.find(x=>x[0]===a&&x[1]===i||x[0]===i&&x[1]===a);if(j.includes(i))return say('Dah lalu situ. Pilih tempat lain, atau tekan Ulang.');if(!e)return say(`Tak ada jalan terus dari ${N[a][0]} ke ${N[i][0]}.`);if(e[3])return say('Jambatan tu dah roboh! Cari jalan lain.','oops');
    j.push(i);km+=e[2];beep(400+j.length*90);draw();if(i!==4)return say(`Sampai ${N[i][0]}. Dah ${km} km.`);if(km===12){lock();ok('Kem, Bukit, Gua, Pondok: <b>12 km</b>. Dua aspek penting di sini: jalan elok, dan jarak paling dekat.')}else say(`Sampai, tapi ${km} km. Ada yang lebih dekat. Tekan Ulang dan cuba lagi!`,'oops')});draw()},
  ()=>{const N=[['A',11,34],['B',34,84],['C',46,16],['D',72,74],['E',89,22]],E=[[0,1,2],[1,2,3],[0,2,4],[2,3,5],[1,3,6],[3,4,1],[2,4,7]];let P=[];
   screen('Sekarang sambung lampu ke <b>semua</b> khemah, guna wayar <b>paling pendek</b>. Tekan nombor jarak, mula dari yang paling kecil.',jarakPeta(N,E,{tepi:1})+'<div class="row"><span class="total" id="jm">0 m</span><button class="btn alt" id="again">Ulang</button></div>');
   const kum=()=>{const g=N.map((_,i)=>i);for(const i of P){const a=g[E[i][0]],b=g[E[i][1]];g.forEach((x,k)=>{if(x===a)g[k]=b})}return g},draw=()=>{$('#jm').textContent=P.reduce((s,i)=>s+E[i][2],0)+' m';$$('.jarak path').forEach((p,i)=>p.classList.toggle('on',P.includes(i)));$$('.jr').forEach((p,i)=>p.classList.toggle('on',P.includes(i)))};
   $('#again').onclick=()=>{P=[];draw();say('Ok, cabut semua wayar. Mula dari jarak paling kecil.')};
   $$('.jr').forEach((b,i)=>b.onclick=()=>{if(P.includes(i)){P=P.filter(x=>x!==i);draw();return say('Wayar dicabut.')}const g=kum();if(g[E[i][0]]===g[E[i][1]])return say(`${N[E[i][0]][0]} dan ${N[E[i][1]][0]} dah bersambung. Wayar ni membazir.`);P.push(i);beep(400+P.length*100);draw();if(P.length<4)return say(`${4-P.length} sambungan lagi.`);const s=P.reduce((q,x)=>q+E[x][2],0);if(s===11){lock();ok('1 + 2 + 3 + 5 = <b>11 meter</b>. Yang 4 dilangkau sebab A dan C dah bersambung melalui B.')}else say(`Semua menyala, tapi guna ${s} m. Boleh lebih pendek. Tekan Ulang dan mula dari 1.`,'oops')});draw()},
  ()=>noteQ(pentingQ(0))],
 practice:[
  ()=>pentingQ(2),
  laluanQ,
  ()=>{const d=[R(3,9),R(3,9),R(3,9)];return type({t:`Kelip jalan dari A ke B <b>${d[0]} km</b>, B ke C <b>${d[1]} km</b>, C ke D <b>${d[2]} km</b>. Jumlahnya?`,a:d[0]+d[1]+d[2],unit:'km',why:`${d.join(' + ')} = <b>${d[0]+d[1]+d[2]} km</b>.`})}],
 quiz:()=>some([
  laluanQ,()=>pentingQ(1),
  ()=>{const a=[R(4,8),R(3,7),R(5,9)],b=[R(4,8),R(6,9)],x=a[0]+a[1]+a[2],y=b[0]+b[1];if(x===y)b[1]++;const Y=b[0]+b[1];return pick({t:'Dua-dua laluan elok. Mana lebih <b>dekat</b>?',h:`<ul class="steps"><li>Laluan 1: ${a.join(' + ')} km</li><li>Laluan 2: ${b.join(' + ')} km</li></ul>`,a:x<Y?'Laluan 1':'Laluan 2',no:[x<Y?'Laluan 2':'Laluan 1'],why:`Laluan 1 ialah ${x} km, laluan 2 ialah ${Y} km.`})},
  ()=>pick({t:'Apa itu <b>aspek penting</b>?',a:'Perkara yang mempengaruhi hasil',no:['Perkara yang paling mahal','Perkara yang paling cantik','Semua perkara yang ada'],why:'Kalau perkara tu berubah, hasilnya pun berubah.'}),
  ()=>pick({t:'Nak elak hujan masa berkelah, maklumat apa paling penting?',a:'Ramalan cuaca',no:['Harga tikar','Warna bakul','Nombor telefon kawan'],why:'Ramalan cuaca terus bagitahu ada hujan atau tidak.'}),
  ()=>pick({t:'Ambulans pilih laluan ke hospital. Aspek mana <b>tak penting</b>?',a:'Pemandangan cantik',no:['Jarak','Jalan sesak','Jalan rosak'],why:'Yang lain ubah masa perjalanan. Pemandangan tak.'}),
  ()=>{const s=mix([2,3,4,5,6,7,8]).slice(0,3).sort((a,b)=>a-b);return pick({t:`Sambung A, B dan C guna wayar paling pendek. Jaraknya A–B ${s[0]} m, B–C ${s[1]} m, A–C ${s[2]} m. Wayar mana <b>tak perlu</b>?`,a:'A–C',no:['A–B','B–C'],why:`A dan C dah bersambung melalui B. Jimat ${s[2]} m.`})},
  ()=>pentingQ(mix([0,2])[0])],5)});

/* ---------- 1.1.5 ---------- */
// masukkan yang paling besar dulu ke ruang pertama yang muat
const susunMuat=(it,cap)=>{const B=[];for(const v of[...it].sort((a,b)=>b-a)){let b=B.find(b=>b.reduce((s,x)=>s+x,0)+v<=cap);b?b.push(v):B.push([v])}return B};
const setMuat=(cap,n)=>{for(;;){const it=Array.from({length:n},()=>R(2,cap-2)),s=it.reduce((a,b)=>a+b,0),B=susunMuat(it,cap);if(B.length===Math.ceil(s/cap)&&B.length>1&&B.length<5)return[it,B]}};
const muatQ=()=>{const v=mix([['kotak','muat','kg','Barang'],['bot','muat','orang','Kumpulan'],['cakera','simpan','GB','Fail']])[0],cap=mix([8,10,12])[0],[it,B]=setMuat(cap,R(4,5));return type({t:`${v[3]} saiz <b>${it.join(', ')}</b> ${v[2]}. Satu ${v[0]} boleh ${v[1]} <b>${cap} ${v[2]}</b>, dan setiap satu tak boleh dibelah. Berapa ${v[0]} paling sedikit?`,a:B.length,unit:v[0],why:B.map((b,i)=>`${abc(i)}: ${b.join(' + ')}`).join('. ')+`. Jadi <b>${B.length} ${v[0]}</b>.`,hint:`Susun dari paling besar: ${[...it].sort((a,b)=>b-a).join(', ')}. Isi satu demi satu.`})};
function muatNota(t,it,cap,n,unit,siap,nota){const st=it.map(()=>null),jum=b=>it.reduce((s,v,i)=>s+(st[i]===b?v:0),0);
 const html=`<div class="muat">${Array.from({length:n},(_,b)=>`<div><b>${abc(b)}</b><button class="slot bin" data-i="${b}" aria-label="Kotak ${abc(b)}"></button><small></small></div>`).join('')}</div><div class="tray mid"></div>`;nota?screen(t,html):tryScreen(t,html);
 const draw=()=>{$('.tray',main).innerHTML=it.map((v,i)=>st[i]===null?`<button class="tile" data-t="${i}">${v}</button>`:'').join('');$$('.muat .slot').forEach((e,b)=>{e.innerHTML=it.map((v,i)=>st[i]===b?`<span style="flex:${v}">${v}</span>`:'').join('');e.nextElementSibling.textContent=`${jum(b)} / ${cap} ${unit}`});
  dnd((t,b)=>{if(t===null){const k=st.lastIndexOf(b);if(k>=0)st[k]=null;return draw()}if(jum(b)+it[t]>cap){draw();return say(`${jum(b)} + ${it[t]} = ${jum(b)+it[t]}, lebih daripada ${cap}. Cuba kotak lain.`)}st[t]=b;beep(400+it[t]*30);draw();const l=st.filter(x=>x===null).length;if(!l)siap();else if(l<3&&!st.some((x,i)=>x===null&&Array.from({length:n},(_,b)=>jum(b)+it[i]<=cap).some(Boolean)))say('Alamak, yang tinggal dah tak muat. Tekan kotak untuk keluarkan satu, dan cuba yang besar dulu.');else say(`Tinggal ${l} lagi.`)})};draw()}
lesson('1.1.5',{title:'Satu cara, banyak kes',where:'1.1.5 di Stor Bekalan',col:['#7a3fb0','#38d39f'],win:'satu cara je, banyak kes selesai!',
 try(){muatNota('Kelip jumpa semula bekalan yang dicuri! Masukkan semua ke dalam <b>tiga kotak</b>. Setiap kotak muat <b>10 kg</b> je.',[5,8,4,2,6,5],10,3,'kg',()=>tryWin('Semua muat! Cuba ingat balik: lagi senang kalau masukkan yang <b>besar dulu</b>, kan?',$('.muat')))},
 notes:[
  ()=>{const it=[8,7,5,4,3,2,1],B=[[],[],[]];let i=0;screen('Ini cara yang kemas: susun dari besar ke kecil, lepas tu masukkan ke <b>kotak pertama yang muat</b>. Kotak muat 10 kg.',`<div class="jejak kecil" id="br"></div><div class="muat">${B.map((_,b)=>`<div><b>${abc(b)}</b><div class="slot bin"></div><small></small></div>`).join('')}</div><button class="btn" id="step">Masukkan 8</button>`);
   const sum=b=>b.reduce((s,x)=>s+x,0),draw=()=>{$('#br').innerHTML=it.map((v,k)=>`<i class="${k<i?'dah':k===i?'kini':''}">${v}</i>`).join('');$$('.muat .slot').forEach((e,b)=>{e.innerHTML=B[b].map(v=>`<span style="flex:${v}">${v}</span>`).join('');e.nextElementSibling.textContent=`${sum(B[b])} / 10 kg`})};draw();
   $('#step').onclick=e=>{const v=it[i],b=B.findIndex(x=>sum(x)+v<=10),x=B.slice(0,b).map((q,k)=>`${abc(k)} tak muat`).join(', ');B[b].push(v);i++;beep(350+i*60);draw();if(i===it.length){e.target.disabled=true;ok('Tiga kotak penuh, tak ada ruang membazir!')}else{e.target.textContent='Masukkan '+it[i];say(`${x?x+', jadi ':''}${v} masuk ke kotak <b>${abc(b)}</b>.`)}}},
  ()=>muatNota('Kes lain: <b>empat kumpulan</b> nak naik bot. Satu bot muat <b>8 orang</b>, dan kawan satu kumpulan tak nak berpisah. Boleh pakai cara yang sama?',[3,6,2,5],8,2,'orang',()=>{lock();ok('Dua bot je! Kotak dan bot memang lain, tapi <b>caranya sama</b>.')},1),
  ()=>noteQ(bucket({t:'Banding kes kotak dengan kes bot. Mana yang sama?',bins:['Sama','Berbeza'],items:[['Ada had muatan',0],['Isi yang besar dulu',0],['kg dan orang',1],['Kotak dan bot',1],['Tak boleh dibelah',0]],why:'Yang sama tu yang penting. Sebab itulah satu cara boleh selesaikan dua-dua kes.'})),
  ()=>flip('Kenapa penyiasat suka cari <b>persamaan</b>? Buka semua.',[['Lebih cepat','Tak perlu fikir cara baru dari mula'],['Lebih mudah','Guna cara yang dah terbukti jadi'],['Boleh kongsi','Kawan pun boleh ikut cara yang sama']],'Lagi banyak corak yang kau jumpa, lagi cepat masalah selesai.'),
  ()=>noteQ(pick({t:'Cara "masukkan yang besar dulu" sesuai untuk kes mana lagi?',a:'Simpan fail besar ke dalam pemacu USB',no:['Pilih warna baju raya','Teka nombor telefon','Baca buku cerita'],why:'Pemacu USB pun ada had, dan fail tak boleh dibelah. Sama macam kotak!',hint:'Cari kes yang ada <b>had muatan</b>.'}))],
 practice:[
  ()=>place({t:'Barang berat <b>4, 9, 2, 6</b> kg. Susun ikut turutan masuk kotak.',slots:['Pertama','Kedua','Ketiga','Keempat'],a:['9','6','4','2'],why:'Yang besar dulu, sebab ruang kecil senang diisi kemudian.',hint:'Mula dari yang paling berat.'}),
  muatQ,
  ()=>pick({t:'Kes A: susun buku ikut tinggi. Kes B: susun murid ikut tinggi. Apa <b>persamaannya</b>?',a:'Banding dua, tukar kalau perlu',no:['Dua-dua tentang buku','Dua-dua tentang murid','Tak ada persamaan'],why:'Benda berbeza, tapi cara menyusun sama.'})],
 quiz:()=>some([
  muatQ,muatQ,
  ()=>{const cap=10,a=R(6,8),b=R(5,a-1),c=R(2,4),B=[[a],[b]],i=a+c<=cap?0:b+c<=cap?1:2;return pick({t:`Kotak muat 10 kg. Kotak A dah ada <b>${a} kg</b>, kotak B ada <b>${b} kg</b>. Barang <b>${c} kg</b> masuk kotak mana dulu?`,a:'Kotak '+abc(i),no:[0,1,2].filter(x=>x!==i).map(x=>'Kotak '+abc(x)),why:i===0?`${a} + ${c} = ${a+c}. Kotak pertama dah muat.`:i===1?`A tak muat (${a+c} kg). B muat: ${b} + ${c} = ${b+c}.`:'A dan B dua-dua tak muat, jadi buka kotak C.'})},
  ()=>pick({t:'Isi beg galas dan isi lori. Apa yang <b>sama</b>?',a:'Dua-dua ada had muatan',no:['Dua-dua ada enjin','Dua-dua dibawa ke sekolah','Dua-dua sama berat'],why:'Bila had muatan sama-sama ada, cara mengisi pun boleh sama.'}),
  ()=>pick({t:'Barang mana patut masuk kotak <b>dulu</b>?',a:'Yang paling besar',no:['Yang paling kecil','Yang paling cantik','Yang paling baru'],why:'Barang kecil senang diselit ke ruang yang tinggal.'}),
  ()=>pick({t:'Kes mana <b>serupa</b> dengan "susun murid ikut tinggi"?',a:'Susun fail ikut saiz',no:['Lukis bulatan','Pilih lagu kegemaran','Tutup lampu'],why:'Dua-dua susun ikut ukuran, dari kecil ke besar.'}),
  ()=>pick({t:'Jumpa persamaan antara dua masalah. Apa untungnya?',a:'Cara lama boleh dipakai semula',no:['Masalah kedua hilang sendiri','Kena buat dua cara baru','Jawapannya mesti sama'],why:'Caranya sama, tapi jawapan boleh lain.'}),
  ()=>{const s=mix([3,4,5,6,7,8,9]).slice(0,4),d=[...s].sort((a,b)=>b-a);return place({t:`Kumpulan ${s.join(', ')} orang nak naik bas. Susun ikut turutan masuk.`,slots:['1','2','3','4'],a:d,why:'Paling ramai dulu: '+d.join(', ')+'.'})}],5)});
