// Tingkatan 1 Bab 2.1: sistem nombor perduaan (2.1.1 hingga 2.1.6)
const dgHint=(n,l)=>(g,m)=>{const v=parseInt(g,2),f=vals(l).find(x=>x<=n);return`Jumlah kau <b>${v}</b>, ${v>n?'terlebih '+(v-n):'kurang '+(n-v)}. `+(m>1?`Petunjuk: ambil ${f} dulu, baki ${n-f}. Kotak mana muat baki tu?`:`Mula dari kiri: muat tak dalam ${n}?`)};
const toBin=(n,l,t)=>digits({t:t||`Tukar <b>${n}</b> kepada perduaan. Seret 1 atau 0, atau tekan nombor kemudian tekan kotak.`,labels:vals(l),a:bin(n,l),hint:dgHint(n,l),why:`${working(n)}, jadi ${n} = ${b2(bin(n,l))}.`});
const orderBin=(ns,l)=>{const s=[...ns].sort((a,b)=>a-b),L=s.length===3?['Kecil','Tengah','Besar']:['Paling kecil','','','Paling besar'];return place({t:'Susun daripada <b>paling kecil</b> kepada <b>paling besar</b>.',slots:L,a:s.map(x=>bin(x,l)),why:'Susunannya: '+s.map(x=>`${bin(x,l)} (${x})`).join(', ')+'.',hint:'Kotak merah belum kena. Tukar setiap nombor kepada perpuluhan dulu, baru banding.'})};
const pickSome=(a,b,n)=>mix(Array.from({length:b-a+1},(_,i)=>i+a)).slice(0,n);

/* ---------- 2.1.1 ---------- */
function counter(t,base,from,to,end){let n=from;const s=x=>x.toString(base),L=s(to).length;
 screen(t,`<div class="row"><span class="code" id="cn">${s(n).padStart(L,'\u2007')}</span>${base===2?'<span class="total" id="cd"></span>':''}</div><button class="btn" id="inc">Tambah 1</button>`);
 const show=()=>{$('#cn').textContent=s(n).padStart(L,'\u2007');if($('#cd'))$('#cd').textContent=n+' biji'};show();
 $('#inc').onclick=e=>{const a=s(n).length;n++;show();beep(300+n*40);if(n===to){e.target.disabled=true;ok(end)}else if(s(n).length>a)say(`Digit dah habis, jadi kita buka <b>tempat baru</b> di kiri: ${s(n)}.`);else say(`Sekarang ${s(n)}. Tekan lagi.`)}}
lesson('2.1.1',{title:'Kenal 0 dan 1',where:'2.1.1 di Gerai Corak Lampu',col:['#1fa8a0','#fff0bd'],win:'0 dan 1 dah jadi kawan kau!',
 try(){const seen=new Set();tryScreen('Hai, aku <b>Kelip</b>! Dengan 3 lampu je, ada <b>8 corak</b> berlainan. Boleh kau jumpa semuanya? Tekan lampu dan kumpul coraknya.',bulbs([4,2,1],0,{hide:1,dig:1})+'<div class="seen"></div>');
  const add=n=>{if(seen.has(n))return;seen.add(n);$('.seen').insertAdjacentHTML('beforeend',`<span>${bin(n,3)}</span>`);if(seen.size===8)return tryWin('Lapan corak, semua jumpa! Komputer simpan <b>semua benda</b> macam ni: dengan corak 0 dan 1.',$('.bulbs'));say(`${seen.size} daripada 8 corak. `+(seen.size>5?'Sikit lagi! Tengok mana yang belum ada.':'Teruskan!'))};add(0);wireBulbs(add)},
 notes:[
  ()=>counter('Kita biasa kira guna 10 digit: 0 sampai 9. Itu <b>nombor perpuluhan</b>, asas 10. Apa jadi lepas 9? Cuba.',10,7,11,'Lepas 9 digit dah habis, jadi kita tulis 10. Satu di kiri maksudnya <b>satu kumpulan sepuluh</b>.'),
  ()=>{const o=['3 × 100 = <b>300</b>','4 × 10 = <b>40</b>','5 × 1 = <b>5</b>'];let k=new Set();screen('Nilai digit bergantung pada <b>tempatnya</b>. Tekan setiap digit dalam 345.',`<div class="digits">${[3,4,5].map((d,i)=>`<button class="digit" data-i="${i}">${d}</button>`).join('')}</div><ul class="steps"></ul>`);$$('.digit').forEach(b=>b.onclick=()=>{const i=b.dataset.i;if(k.has(i))return;k.add(i);b.classList.add('sel');tick(1);$('.steps').insertAdjacentHTML('beforeend',`<li>${o[i]}</li>`);if(k.size===3)ok('300 + 40 + 5 = 345. Ke kiri satu tempat, nilainya <b>darab 10</b>.')})},
  ()=>counter('Komputer pula kira guna dua digit je: 0 dan 1. Itu <b>nombor perduaan</b>, asas 2. Tekan dan perhati bila tempat baru dibuka.',2,0,8,'Nampak tak? Tempat baru dibuka pada 2, 4 dan 8. Dalam perduaan, ke kiri satu tempat, nilainya <b>darab 2</b>.'),
  ()=>noteQ(bucket({t:'Asingkan ciri-ciri ni ke bakul yang betul.',bins:['Perpuluhan','Perduaan'],items:[['Asas 10',0],['Asas 2',1],['Digit 0 hingga 9',0],['Digit 0 dan 1',1],['Tempat: 1, 10, 100',0],['Tempat: 1, 2, 4',1]],why:'Senang ingat: asas tu <b>berapa banyak digit</b> yang boleh dipakai.'})),
  ()=>noteQ(pick({t:'Satu daripada ni <b>bukan</b> nombor perduaan. Yang mana?',a:'1021',no:['1011','110','10000'],why:'Ada digit 2! Perduaan cuma terima 0 dan 1.',hint:'Yang tu ok, semua digitnya 0 atau 1. Cari yang ada digit lain.'}))],
 practice:[
  ()=>bucket({t:'Mana boleh jadi nombor perduaan, mana tak boleh?',bins:['Boleh','Tak boleh'],items:[['1101',0],['1000',0],['11',0],['120',1],['1013',1],['9',1]],why:'Kalau ada digit selain 0 dan 1, itu bukan perduaan.'}),
  ()=>place({t:'Dalam nombor <b>2406</b>, berapa nilai setiap digit?',slots:['Digit 2','Digit 4','Digit 0','Digit 6'],a:['2000','400','0','6'],why:'2000 + 400 + 0 + 6 = 2406.',hint:'Tempat dari kanan: 1, 10, 100, 1000.'}),
  ()=>place({t:'Sambung kiraan perduaan selepas <b>100</b>.',slots:['1','2','3','4'],a:['101','110','111','1000'],why:'100, 101, 110, 111, lepas tu semua penuh, jadi buka tempat baru: 1000.',hint:'Tambah 1 setiap kali. Bila hujungnya 1, jadikan 0 dan bawa ke kiri.'})],
 quiz:()=>some([
  ()=>{const v=pickSome(3,15,3).map(x=>bin(x));const bad=mix(['102','1201','1131','210','10021'])[0];return pick({t:'Yang mana <b>bukan</b> nombor perduaan?',a:bad,no:v,why:`${bad} ada digit selain 0 dan 1.`})},
  ()=>{const n=R(3,14);return type({t:`Dalam perduaan, apa nombor <b>selepas ${bin(n)}</b>?`,a:bin(n+1),bin:1,why:`${bin(n)} ialah ${n}, jadi seterusnya ${n+1}, iaitu ${b2(bin(n+1))}.`})},
  ()=>{const d=pickSome(1,9,3),i=R(0,2),v=[100,10,1];return type({t:`Dalam nombor perpuluhan <b>${d.join('')}</b>, berapa nilai digit <b>${d[i]}</b>?`,a:d[i]*v[i],why:`${d[i]} di tempat ${v[i]}: ${d[i]} × ${v[i]} = <b>${d[i]*v[i]}</b>.`})},
  ()=>orderBin(pickSome(2,15,3),4),
  ()=>pick({t:'Nombor perduaan guna asas berapa?',a:'Asas 2',no:['Asas 1','Asas 8','Asas 10'],why:'Ada dua digit je, 0 dan 1, jadi asas 2.'}),
  ()=>{const n=R(2,4);return type({t:`Kalau ada <b>${n} lampu</b>, berapa corak hidup dan padam yang boleh dibuat?`,a:2**n,why:`Setiap lampu gandakan pilihan: ${Array(n).fill(2).join(' × ')} = <b>${2**n}</b>.`})},
  ()=>pick({t:'Kenapa komputer guna 0 dan 1?',a:'Sebab isyarat elektrik ada dua keadaan: hidup dan padam',no:['Sebab 0 dan 1 paling cepat ditaip','Sebab komputer tak kenal warna','Sebab nombor lain terlalu besar'],why:'1 mewakili isyarat hidup, 0 mewakili isyarat padam.'})],5)});

/* ---------- 2.1.2 ---------- */
lesson('2.1.2',{title:'Mentol jadi nombor!',where:'2.1.2 di Gerai Mentol',col:['#d93a4c','#ffc928'],win:'satu pasar malam terang sebab kau!',
 try(){tryScreen('Gerai ni perlukan kuasa <b>13</b> tepat-tepat. Tekan mentol untuk hidupkan. Jangan lebih, nanti litar pintas!',bulbs([8,4,2,1],0)+'<div class="row"><span class="total">Kuasa: 0</span><span class="sum" id="s"></span></div>');
  wireBulbs(t=>{$('.total').textContent='Kuasa: '+t;$('#s').textContent=t?parts(t).join(' + '):'';if(t===13)tryWin('Terang pun! Kau baru je baca nombor perduaan <b>1101</b>. Serius, tu je caranya.',$('.bulbs'));else if(t>13)say('Alamak, kuasa '+t+' tu terlebih. Cuba padam satu.');else say(t?`Baru ${t}. Kurang ${13-t} lagi.`:'Gelapnya! Mula dengan mentol paling besar.')})},
 notes:[
 ()=>{ // hidup / padam
  let seen=new Set();
  screen('Komputer cuma tahu dua benda: <b>hidup</b> dan <b>padam</b>. Hidup kita tulis 1, padam kita tulis 0. Cuba hidupkan, lepas tu padamkan.',
   bulbs([1],0,{hide:1})+`<div class="total">0 = padam</div>`);
  wireBulbs(t=>{seen.add(t);$('.total').textContent=t?'1 = hidup':'0 = padam';if(seen.size===2)ok('Siap! Nombor yang guna 0 dan 1 je dipanggil <b>nombor perduaan</b> <i>(binary)</i>.')})},
 ()=>{ // gandaan
  let k=0;
  screen('Setiap tempat ada nilainya. Mula dari <b>kanan</b> dengan 1, kemudian gandakan setiap kali kita ke kiri.',
   `<div class="places">${vals(8).map(()=>'<div class="place">?</div>').join('')}</div><button class="btn" id="dbl">Mula dengan 1</button>`);
  $('#dbl').onclick=e=>{const p=$$('.place')[7-k];p.textContent=2**k;p.classList.add('show');beep(300+k*70);k++;
   if(k<8)e.target.textContent=`Gandakan: ${2**(k-1)} × 2`;else{e.target.disabled=true;e.target.textContent='Dah penuh!';ok('Perasan tak? Setiap satu ialah <b>dua kali ganda</b> jirannya di sebelah kanan. Itulah <b>nilai tempat</b>.')}}},
 ()=>{ // terbang
  screen('Nak tukar <b>1011</b><sub>2</sub>? Ambil nilai mentol yang hidup je, lepas tu campur.',
   bulbs([8,4,2,1],11,{lock:1,dig:1})+`<div class="row"><span class="total" id="tot">0</span><span class="sum" id="s"></span></div><div class="row" style="margin-top:16px"><button class="btn" id="step">Satu langkah</button><button class="btn alt" id="play">Main semua</button><button class="btn alt" id="again">Ulang</button></div>`);
  const bs=$$('.bulb');let i=0,sum=0,got=[],busy=false,run=0;
  const draw=()=>{$('#tot').textContent=sum;$('#s').textContent=got.join(' + ')};
  const set=b=>{busy=b;$('#step').disabled=$('#play').disabled=b||i>3};
  async function step(id){const b=bs[i],v=+b.dataset.v;
   if(b.classList.contains('on')){await fly($('.val',b),$('#tot'),v);if(id!==run||!b.isConnected)return;sum+=v;got.push(v);beep(400+sum*30);say(`Digit 1 di tempat ${v}. <b>Ambil ${v}!</b>`)}
   else{say(`Digit 0 di tempat ${v}. Padam, jadi <b>langkau</b>.`);await wait(700);if(id!==run||!b.isConnected)return}
   i++;draw();if(i===4)ok('8 + 2 + 1 = 11. Jadi <b>1011</b><sub>2</sub> = <b>11</b><sub>10</sub>. Nombor kecil di bawah tu tunjuk asas yang dipakai.')}
  $('#step').onclick=async()=>{if(busy)return;const id=run;set(true);await step(id);if(id===run&&bs[0].isConnected)set(false)};
  $('#play').onclick=async()=>{if(busy)return;const id=run;set(true);while(i<4&&id===run&&bs[0].isConnected){await step(id);await wait(650)}if(id===run&&bs[0].isConnected)set(false)};
  $('#again').onclick=()=>{run++;i=0;sum=0;got=[];draw();set(false);say('Ok, dari mula. Tengok mentol mana yang bagi nilai.')}},
 ()=>{ // pilih digit
  screen('Giliran kau. Dalam <b>10010</b><sub>2</sub>, tekan digit yang <b>menyumbang nilai</b>.',
   `<div class="digits">${[...'10010'].map((d,i)=>`<button class="digit" data-i="${i}" aria-pressed="false">${d}</button>`).join('')}</div><button class="btn" id="chk">Semak</button>`);
  $$('.digit').forEach(d=>d.onclick=()=>{d.setAttribute('aria-pressed',d.classList.toggle('sel'));tick(1)});
  $('#chk').onclick=()=>{const s=$$('.digit.sel').map(d=>d.dataset.i).join('');
   if(s==='03'){$$('.digit').forEach(d=>d.disabled=true);$('#chk').disabled=true;ok('Betul! Tempatnya 16 dan 2, jadi 16 + 2 = <b>18</b>.',1)}
   else say(s?'Hampir. Digit 0 maksudnya padam, jadi tak bagi apa-apa. Cari semua digit 1.':'Pilih digit dulu, baru semak.',s?'oops':'')}},
 ()=>{ // perangkap
  screen('Awas, ini perangkap paling popular! Apa nilai <b>101</b><sub>2</sub> dalam perpuluhan?',
   `<div class="opts"><button class="opt">101</button><button class="opt">5</button><button class="opt">2</button><button class="opt">3</button></div>`);
  $$('.opt').forEach(o=>o.onclick=()=>{const why={101:'Itu kalau baca macam nombor biasa. Tengok <sub>2</sub> kecil tu: ni perduaan!',2:'Kau kira berapa banyak digit 1 ya? Kita campur <b>nilai tempat</b>, bukan bilangan.',3:'Tempat paling kiri bukan 2. Dari kanan: 1, 2, 4.'};
   if(o.textContent==='5'){o.classList.add('right');lock();ok('Tak terpedaya! 4 + 1 = <b>5</b>. Resepi penuh: <b>tulis nilai tempat, ambil yang 1, campur.</b>',1)}
   else{o.classList.add('wrong');o.disabled=true;say(why[o.textContent],'oops')}})}
],
 practice:[[6,4],[21,5],[27,5]].map(([n,l])=>()=>toBin(n,l,`Buat nombor <b>${n}</b>. Isi kotak supaya jumlahnya tepat.`)),
 quiz:()=>{const n=R(5,14),b=bin(n,4),m=R(17,30),e=mix([11,13,14,19,21,22,25,26,28])[0],p=parts(e),bad=mix(p.filter(v=>v>=4))[0],w=bad===4?3:bad-2,y=R(33,60);return[
  pick({t:`Berapakah ${b2(b)} dalam perpuluhan?`,a:n,no:[parseInt([...b].reverse().join(''),2),parts(n).length,n+1,n-1,n+2],why:working(n)+'.'}),
  bulbQ({t:`Hidupkan mentol sampai jadi <b>${m}</b>. Kali ni aku tak kira untuk kau!`,vs:vals(5),a:m,why:working(m)+'.'}),
  spot({t:`Alamak, aku silap kira ${b2(bin(e,5))}. Tekan nilai yang <b>salah</b>.`,parts:p.map(v=>v===bad?w:v),join:'+',bad:p.indexOf(bad),fix:bad,why:`${w} bukan nilai tempat. Sepatutnya ${bad}: ${working(e)}.`}),
  type({t:`Yang ni panjang sikit. ${b2(bin(y,6))} bersamaan berapa?`,a:y,why:`Nilai tempat bermula dengan 32: ${working(y)}.`}),
  orderBin(pickSome(8,30,3),5)]}});

/* ---------- 2.1.3 ---------- */
const divRows=n=>{const r=[];while(n){r.push([n,n>>1,n&1]);n>>=1}return r};
function takeAway(t,n,l){const vs=vals(l),st=[];let left=n;
 screen(t,`<div class="slots">${vs.map((v,i)=>`<div class="slotbox">${v}<div class="slot" data-i="${i}"></div></div>`).join('')}</div><div class="row"><span class="total" id="lf">Baki: ${n}</span></div><p class="big" id="qq"></p><div class="row"><button class="btn tap" data-y="1">Boleh, ambil</button><button class="btn alt tap" data-y="0">Tak boleh</button></div>`);
 const q=()=>$('#qq').textContent=`Boleh ambil ${vs[st.length]} daripada ${left}?`;q();
 $$('.tap').forEach(b=>b.onclick=()=>{const v=vs[st.length],can=v<=left;if(!!+b.dataset.y!==can)return say(can?`${v} muat dalam ${left}. Cuba lagi.`:`${v} lebih besar daripada ${left}, jadi tak muat.`,'oops');
  const s=$$('.slot')[st.length];s.textContent=can?1:0;s.classList.add('full','pop');if(can)left-=v;st.push(can?1:0);$('#lf').textContent='Baki: '+left;beep(can?620:380);say(can?`Ambil ${v}, tulis <b>1</b>. Baki tinggal ${left}.`:`Tak muat, tulis <b>0</b>. Baki kekal ${left}.`);
  if(st.length===l){$('#qq').textContent=`${n} = ${st.join('')}`;$$('.tap').forEach(x=>x.disabled=true);ok(`Siap! ${working(n)}, jadi ${n} = ${b2(st.join(''))}. Ini <b>kaedah ambil daripada baki</b>.`)}else q()})}
lesson('2.1.3',{title:'Nombor jadi perduaan',where:'2.1.3 di Kedai Syiling',col:['#e07b1a','#fff0bd'],win:'semua syiling dah jadi perduaan!',
 try(){tryScreen('Harga layang-layang ni <b>19 sen</b>. Ada satu je bagi setiap syiling. Tekan syiling untuk bayar tepat-tepat.',`<div class="coins">${[16,8,4,2,1].map(v=>`<button class="coin tap" data-v="${v}" aria-pressed="false">${v}</button>`).join('')}</div><span class="total">Bayar: 0</span>`);
  $$('.coin').forEach(c=>c.onclick=()=>{c.setAttribute('aria-pressed',c.classList.toggle('sel'));tick(1);const t=$$('.coin.sel').reduce((s,x)=>s+ +x.dataset.v,0);$('.total').textContent='Bayar: '+t;if(t===19)tryWin('Cun! Kau ambil 16, 2 dan 1. Tulis 1 untuk yang diambil, 0 untuk yang tinggal: <b>10011</b>. Itulah 19 dalam perduaan!',$('.coins'));else say(t>19?`${t} sen terlebih. Simpan balik satu.`:`Baru ${t} sen. Kurang ${19-t}.`)})},
 notes:[
  ()=>takeAway('Cara 1: tanya setiap nilai tempat dari kiri, <b>"muat tak?"</b> Jom tukar 13.',13,4),
  ()=>{const r=divRows(13);let i=0;screen('Cara 2: <b>bahagi dengan 2</b> dan simpan bakinya. Teruskan sampai hasilnya 0.','<ul class="steps"></ul><button class="btn" id="dv">13 ÷ 2</button>');$('#dv').onclick=e=>{const[a,q,m]=r[i++];$('.steps').insertAdjacentHTML('beforeend',`<li>${a} ÷ 2 = ${q}, baki <b>${m}</b></li>`);beep(350+i*70);if(i===r.length){e.target.disabled=true;ok('Dah sampai 0, jadi berhenti. Bakinya ialah digit perduaan kita. Tapi nak baca dari mana?')}else{e.target.textContent=`${q} ÷ 2`;say(`${a} ÷ 2 = ${q}, baki ${m}. Sekarang bahagi ${q} pula.`)}}},
  ()=>{const r=divRows(13);let k=r.length-1,o='';screen('Baca baki <b>dari bawah ke atas</b>. Tekan bakinya ikut urutan tu.',`<div class="work stack">${r.map((x,i)=>`<button class="opt tap" data-i="${i}">${x[0]} ÷ 2 = ${x[1]}, baki <b>${x[2]}</b></button>`).join('')}</div><span class="code" id="cn">?</span>`);$$('.opt').forEach(b=>b.onclick=()=>{if(+b.dataset.i!==k)return say('Bukan yang tu. Mula dari baris <b>paling bawah</b>, naik satu demi satu.','oops');b.classList.add('right');b.disabled=true;o+=r[k][2];$('#cn').textContent=o;tick(1);if(--k<0)ok(`13 = ${b2('1101')}. Sama macam cara pertama!`,1)})},
  ()=>noteQ(pick({t:'Perangkap! 6 ÷ 2 = 3 baki 0, 3 ÷ 2 = 1 baki 1, 1 ÷ 2 = 0 baki 1. Jadi 6 ialah...',a:'110',no:['011','101','111'],why:'Baca dari bawah: 1, 1, 0. Semak: 4 + 2 = 6.',hint:'Cuba semak dengan nilai tempat 4, 2, 1. Jumlahnya mesti 6.'})),
  ()=>noteQ(digits({t:'Sekarang tulis <b>baki</b> untuk setiap bahagian, bermula dengan 22.',labels:['22÷2','11÷2','5÷2','2÷2','1÷2'],a:'01101',why:`Baca terbalik: 22 = ${b2('10110')}. Semak: 16 + 4 + 2 = 22.`,hint:'Nombor genap bakinya 0, nombor ganjil bakinya 1.'}))],
 practice:[()=>toBin(10,4),()=>toBin(25,5),()=>toBin(44,6)],
 quiz:()=>some([
  ()=>{const n=R(5,15);return type({t:`Tukar <b>${n}</b> kepada nombor perduaan.`,a:bin(n),bin:1,why:`${working(n)}, jadi ${b2(bin(n))}.`})},
  ()=>{const n=R(17,31);return type({t:`Tukar <b>${n}</b> kepada nombor perduaan.`,a:bin(n),bin:1,why:`${working(n)}, jadi ${b2(bin(n))}.`})},
  ()=>{const n=mix([19,20,22,25,26,28])[0],a=bin(n);return pick({t:`Yang mana sama dengan <b>${n}</b>?`,a,no:[[...a].reverse().join('').replace(/^0+/,''),bin(n+1),bin(n-1),bin(n+2)],why:`${working(n)}, jadi ${b2(a)}.`})},
  ()=>{const n=mix([22,26,41,50,37])[0],r=divRows(n),b=R(1,r.length-2);return spot({t:`Aku tukar <b>${n}</b>, tapi ada satu <b>baki yang silap</b>. Tekan barisnya.`,stack:1,parts:r.map((x,i)=>`${x[0]} ÷ 2 = ${x[1]}, baki ${i===b?1-x[2]:x[2]}`),bad:b,fix:`baki ${r[b][2]}`,why:`${r[b][0]} nombor ${r[b][2]?'ganjil, bakinya 1':'genap, bakinya 0'}. Jawapan penuh: ${b2(bin(n))}.`})},
  ()=>{const n=R(33,60);return pick({t:`Nak tukar <b>${n}</b> guna kaedah ambil daripada baki. Nilai tempat mana diambil dulu?`,a:32,no:[64,16,1],why:`32 ialah nilai tempat terbesar yang muat dalam ${n}.`})},
  ()=>{const s=pickSome(4,15,3);return place({t:'Padankan nombor dengan perduaannya.',slots:s,a:s.map(x=>bin(x,4)),why:s.map(x=>`${x} = ${bin(x,4)}`).join(', ')+'.'})},
  ()=>toBin(R(34,62),6)],5)});

/* ---------- 2.1.4 ---------- */
const addD=(x,y,t)=>{const s=x+y,a=bin(s);return digits({t:t||`Kira ${b2(bin(x))} + ${b2(bin(y))}. Mula dari kanan.`,g:{a:bin(x),b:bin(y),op:'+'},a,why:`${bin(x)} + ${bin(y)} = <b>${a}</b>. Semak: ${x} + ${y} = ${s}.`,hint:(g,m)=>m>1?`Semak dengan perpuluhan: ${x} + ${y} = ${s}, tapi jawapan kau ${parseInt(g,2)}.`:'Ada lajur yang belum kena. Ingat: 1 + 1 = 10, tulis 0 dan bawa 1.'})};
lesson('2.1.4',{title:'Tambah perduaan',where:'2.1.4 di Kaunter Campur',col:['#2f9e5b','#fff0bd'],win:'kaunter campur pun tak boleh lawan kau!',
 try(){let c=[1,1,2,4,8],pickd=null;tryScreen('Peraturan gerai: dua syiling yang <b>sama</b> boleh bercantum jadi satu yang lebih besar. Cantumkan semua sampai tinggal satu!','<div class="coins"></div>');
  const draw=()=>{$('.coins').innerHTML=c.map((v,i)=>`<button class="coin tap" data-i="${i}">${v}</button>`).join('');$$('.coin').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;tick(1);if(pickd===null){pickd=i;b.classList.add('sel');return}if(pickd===i){pickd=null;b.classList.remove('sel');return}
   if(c[pickd]!==c[i]){$$('.coin')[pickd].classList.remove('sel');pickd=null;return say('Tak boleh, nilainya tak sama. Cari kembar.','oops')}
   const v=c[i]*2,k=pickd;c=c.filter((_,j)=>j!==i&&j!==k);c.unshift(v);pickd=null;draw();$('.coin').classList.add('in');beep(300+v*30);if(c.length===1)tryWin('Bum, jadi 16! Dalam perduaan pun sama: <b>1 + 1</b> bercantum, lalu <b>bawa 1</b> ke tempat sebelah kiri.',$('.coins'));else say(`${v/2} + ${v/2} = ${v}. Ada kembar baru tak?`)})};draw()},
 notes:[
  ()=>flip('Ada lima peraturan je. Tekan setiap kad.',[['0 + 0','= 0'],['0 + 1','= 1'],['1 + 0','= 1'],['1 + 1','= 10, tulis 0 bawa 1'],['10 + 1','= 11, tulis 1 bawa 1']],'10 dalam perduaan tu maksudnya <b>dua</b>, bukan sepuluh. Yang lain sama macam biasa.'),
  ()=>stepCol(`Jom tambah ${b2('101')} + ${b2('11')} satu lajur demi satu, dari kanan.`,'101','11','+',`101 + 11 = <b>1000</b>. Semak: 5 + 3 = 8. Tepat!`),
  ()=>noteQ(pick({t:'Di satu lajur, kita jumpa <b>1 + 1</b>. Apa yang kau buat?',a:'Tulis 0, bawa 1',no:['Tulis 2','Tulis 1, bawa 0','Tulis 1, bawa 1'],why:'1 + 1 = 10. Digit kanan (0) ditulis, digit kiri (1) dibawa.',hint:'1 + 1 = 10 dalam perduaan. Digit mana ditulis, digit mana dibawa?'})),
  ()=>stepCol(`Yang ni ada <b>1 + 1 + 1</b>. Perhati ${b2('111')} + ${b2('11')}.`,'111','11','+','1 + 1 + 1 = 11: tulis 1, bawa 1. Hasilnya <b>1010</b>. Semak: 7 + 3 = 10.'),
  ()=>noteQ(pick({t:`Kawan aku kata ${b2('10')} + ${b2('10')} = ${b2('20')}. Betul ke?`,a:'Salah, jawapannya 100',no:['Betul','Salah, jawapannya 11','Salah, jawapannya 1000'],why:'Tak ada digit 2 dalam perduaan. 2 + 2 = 4, iaitu 100.',hint:'Tukar ke perpuluhan: 2 + 2. Lepas tu tulis dalam perduaan.'}))],
 practice:[()=>addD(4,3),()=>addD(5,6),()=>addD(11,7)],
 quiz:()=>some([
  ()=>addD(R(4,7),R(1,3)),
  ()=>addD(R(9,15),R(3,7)),
  ()=>{const x=R(5,15),y=R(3,12);return type({t:`Berapakah ${b2(bin(x))} + ${b2(bin(y))}? Jawab dalam perduaan.`,a:bin(x+y),bin:1,why:`${x} + ${y} = ${x+y}, iaitu ${b2(bin(x+y))}.`})},
  ()=>pick({t:'1 + 1 + 1 dalam perduaan ialah...',a:'11',no:['3','10','111'],why:'Tiga dalam perduaan ialah 11: tulis 1, bawa 1.'}),
  ()=>{const x=R(5,12),y=R(4,9),s=x+y;return pick({t:`${b2(bin(x))} + ${b2(bin(y))} = ?`,a:bin(s),no:[bin(s+1),bin(s-1),bin(s+2),bin(x^y)],why:`Semak: ${x} + ${y} = ${s} = ${b2(bin(s))}.`})},
  ()=>{const p=[[3,1],[2,5],[6,4]].map(([a,b])=>[a+R(0,1),b]),bad=R(0,2);return spot({t:'Satu daripada jumlah ni <b>salah</b>. Yang mana?',stack:1,parts:p.map(([a,b],i)=>`${bin(a)} + ${bin(b)} = ${bin(a+b+(i===bad?1:0))}`),bad,fix:bin(p[bad][0]+p[bad][1]),why:`Semak: ${p[bad][0]} + ${p[bad][1]} = ${p[bad][0]+p[bad][1]}, iaitu ${bin(p[bad][0]+p[bad][1])}.`})}],5)});

/* ---------- 2.1.5 ---------- */
const subD=(x,y,t)=>{const s=x-y,n=bin(x).length,a=bin(s,n);return digits({t:t||`Kira ${b2(bin(x))} − ${b2(bin(y))}. Mula dari kanan, isi 0 di depan kalau perlu.`,g:{a:bin(x),b:bin(y),op:'−'},a,why:`${bin(x)} − ${bin(y)} = <b>${bin(s)}</b>. Semak: ${x} − ${y} = ${s}.`,hint:(g,m)=>m>1?`Semak dengan perpuluhan: ${x} − ${y} = ${s}, tapi jawapan kau ${parseInt(g,2)}.`:'Ada lajur yang belum kena. Kalau 0 − 1, pinjam dari kiri: jadi 10 − 1 = 1.'})};
lesson('2.1.5',{title:'Tolak perduaan',where:'2.1.5 di Kaunter Pinjam',col:['#5b7be0','#ffd6df'],win:'pinjam sana sini pun masih tepat!',
 try(){let c=[8];tryScreen('Ada satu syiling <b>8</b> je, tapi aku nak bayar <b>1</b>. Tekan syiling untuk pecahkannya kepada dua. Dapatkan syiling 1, lepas tu bayar.','<div class="coins"></div><button class="btn act" id="pay" disabled>Bayar 1</button>');
  const draw=()=>{$('.coins').innerHTML=c.map((v,i)=>`<button class="coin tap in" data-i="${i}">${v}</button>`).join('');$('#pay').disabled=!c.includes(1);$$('.coin').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,v=c[i];if(v===1)return say('Syiling 1 dah paling kecil. Tekan "Bayar 1".');c.splice(i,1,v/2,v/2);c.sort((a,b)=>b-a);beep(700-v*30);draw();say(`${v} dipecahkan jadi ${v/2} dan ${v/2}.`+(c.includes(1)?' Dah ada 1!':''))})};draw();
  $('#pay').onclick=()=>{c.splice(c.lastIndexOf(1),1);draw();tryWin(`Tinggal ${c.join(' + ')} = 7. Memecahkan syiling besar tu dipanggil <b>pinjam</b>. Itu je rahsia tolak perduaan.`,$('.coins'))}},
 notes:[
  ()=>flip('Empat peraturan tolak. Tekan setiap kad.',[['0 − 0','= 0'],['1 − 0','= 1'],['1 − 1','= 0'],['10 − 1','= 1, lepas pinjam']],'Tiga yang pertama senang. Yang keempat berlaku bila kita <b>pinjam</b>: 10 tu maksudnya dua, dan 2 − 1 = 1.'),
  ()=>stepCol(`Mula dengan yang tak perlu pinjam: ${b2('1101')} − ${b2('101')}.`,'1101','101','−','1101 − 101 = <b>1000</b>. Semak: 13 − 5 = 8.'),
  ()=>stepCol(`Sekarang ${b2('1010')} − ${b2('11')}. Perhati bila 0 kena tolak 1.`,'1010','11','−','Digit merah tu dah berubah sebab dipinjam. Hasilnya <b>111</b>. Semak: 10 − 3 = 7.'),
  ()=>noteQ(pick({t:'Lajur ni <b>0 − 1</b>. Apa langkah betul?',a:'Pinjam dari kiri, jadi 10 − 1 = 1',no:['Tulis 1 je terus','Tulis 0','Terbalikkan jadi 1 − 0'],why:'Satu dari tempat sebelah kiri bernilai dua di tempat kita.',hint:'0 tak cukup untuk ditolak 1. Dari mana kita boleh dapat lebih?'})),
  ()=>noteQ(pick({t:`Kenapa dalam perduaan, 10 − 1 <b>bukan</b> 9?`,a:'Sebab 10 perduaan ialah dua, jadi hasilnya 1',no:['Sebab komputer bundarkan nombor','Sebab 9 terlalu besar','Sebab kena tambah dulu'],why:`${b2('10')} = 2, dan 2 − 1 = 1.`,hint:`Berapa nilai ${b2('10')} dalam perpuluhan?`}))],
 practice:[()=>subD(7,2),()=>subD(10,5),()=>subD(20,7)],
 quiz:()=>some([
  ()=>subD(R(5,7),R(1,4)),
  ()=>subD(R(9,15),R(3,7)),
  ()=>{const x=R(16,24),y=R(5,12);return type({t:`Berapakah ${b2(bin(x))} − ${b2(bin(y))}? Jawab dalam perduaan.`,a:bin(x-y),bin:1,why:`${x} − ${y} = ${x-y}, iaitu ${b2(bin(x-y))}.`})},
  ()=>{const x=R(9,15),y=R(3,6),s=x-y;return pick({t:`${b2(bin(x))} − ${b2(bin(y))} = ?`,a:bin(s),no:[bin(s+1),bin(s-1),bin(s+2),bin(x+y)],why:`Semak: ${x} − ${y} = ${s} = ${b2(bin(s))}.`})},
  ()=>pick({t:'Bila kita pinjam 1 dari tempat sebelah kiri, ia bernilai berapa di tempat kita?',a:'Dua (10)',no:['Satu (1)','Sepuluh','Kosong (0)'],why:'Setiap tempat bernilai dua kali ganda tempat di kanannya.'}),
  ()=>{const p=[[7,3],[12,5],[9,4]].map(([a,b])=>[a+R(0,2),b]),bad=R(0,2);return spot({t:'Satu daripada ni <b>salah</b>. Yang mana?',stack:1,parts:p.map(([a,b],i)=>`${bin(a)} − ${bin(b)} = ${bin(a-b+(i===bad?1:0))}`),bad,fix:bin(p[bad][0]-p[bad][1]),why:`Semak: ${p[bad][0]} − ${p[bad][1]} = ${p[bad][0]-p[bad][1]}, iaitu ${bin(p[bad][0]-p[bad][1])}.`})}],5)});

/* ---------- 2.1.6 ---------- */
const asc=c=>bin(c.charCodeAt(),8);
const chart=s=>`<div class="chart">${[...s].map(c=>`<span><b>${c}</b>${asc(c)}</span>`).join('')}</div>`;
const WORDS=['KEM','API','BAS','PEN','JAM','ROTI','BUKU','KUIH','ITIK','TEH'];
const decode=w=>{const ex=mix([...'AEIOUBKMST'].filter(c=>!w.includes(c))).slice(0,2),show=[...new Set([...w,...ex])].sort().join('');return place({t:'Baca kod rahsia ni. Seret huruf yang betul ke setiap kod.',h:chart(show),slots:[...w].map(asc),a:[...w],extra:ex,why:`Mesejnya <b>${w}</b>!`,hint:'Kotak merah belum kena. Banding 5 digit terakhir kod tu dengan carta.'})};
lesson('2.1.6',{title:'Kod rahsia ASCII',where:'2.1.6 di Gerai Kod Rahsia',col:['#8a4bd0','#7be0d0'],win:'tak ada kod rahsia yang selamat dengan kau!',
 try(){let got='';const ks='ABEHILOT',T='HAI';tryScreen('Ada mesej rahsia! Tekan kekunci untuk tengok kodnya, dan cari tiga huruf yang sepadan ikut urutan.',`<div class="chart">${[...T].map((c,i)=>`<span data-c="${i}">${asc(c)}</span>`).join('')}</div><div class="keys">${[...ks].map(c=>`<button class="key tap">${c}</button>`).join('')}</div><span class="code" id="cn">????????</span>`);
  $$('.key').forEach(k=>k.onclick=()=>{const c=k.textContent;$('#cn').textContent=`${c} = ${asc(c)}`;tick(1);if(c===T[got.length]){const s=$(`[data-c="${got.length}"]`);s.innerHTML=`<b>${c}</b>${asc(c)}`;s.classList.add('pop');got+=c;if(got===T)return tryWin('Mesejnya <b>HAI</b>! Setiap aksara ada kod sendiri. Itulah <b>kod ASCII</b>.',$('.keys'));say(`${c} sepadan! Cari kod seterusnya.`)}else say(`Kod ${c} tak sama dengan kod ${got.length+1}. Cuba kekunci lain.`)})},
 notes:[
  ()=>{const seen=new Set();screen('Bila kau tekan papan kekunci, komputer terima <b>nombor</b>, bukan huruf. Cuba tiga kekunci berlainan.',`<div class="keys">${[...'Aa5@Z?'].map(c=>`<button class="key">${c}</button>`).join('')}</div><span class="code" id="cn">...</span><div class="big" id="scr">Skrin: </div>`);$$('.key').forEach(k=>k.onclick=async()=>{const c=k.textContent;await fly(k,$('#cn'),c);if(!k.isConnected)return;$('#cn').textContent=asc(c);tick(1);$('#scr').textContent+=c;seen.add(c);if(seen.size===3)ok('Huruf, angka dan simbol semua ada kod. ASCII ada <b>128 aksara</b>, cukup untuk bahasa Inggeris.');else say(`Kekunci ${esc(c)} dihantar sebagai ${asc(c)}, lepas tu skrin papar ${esc(c)}.`)})},
  ()=>{let n=65;screen('Kod huruf <b>berturutan</b>. A ialah 65. Tekan untuk huruf seterusnya.',`<span class="code" id="cn"></span><br><button class="btn" id="nx2">Huruf seterusnya</button>`);const d=()=>$('#cn').textContent=`${String.fromCharCode(n)} = ${n} = ${bin(n,8)}`;d();$('#nx2').onclick=e=>{n++;d();beep(300+(n-64)*60);if(n===70){e.target.disabled=true;ok('Jadi kalau tahu A, kau boleh kira huruf lain: B = 65 + 1, C = 65 + 2 dan seterusnya.')}}},
  ()=>{screen('Rahsia comel: <b>A</b> dan <b>a</b> cuma beza satu mentol. Cari mentol yang tukar A jadi a.',bulbs(vals(8),65,{dig:1})+'<div class="big" id="scr">A</div>');wireBulbs(t=>{const c=t>32&&t<127?String.fromCharCode(t):'(bukan huruf)';$('#scr').textContent=c;if(t===97){lock();ok('Mentol 32! Semua huruf kecil = huruf besar + 32.')}else say(`Sekarang nilainya ${t}: ${esc(c)}. Sasaran kita a, iaitu 97.`)})},
  ()=>noteQ(digits({t:'Angka pun ada corak: <b>0011</b> diikuti nilainya. Jadi untuk aksara <b>7</b>, apa empat digit terakhir? 0011 ....',labels:[8,4,2,1],a:'0111',why:'Kod aksara 7 ialah <b>00110111</b>.',hint:'Tulis 7 dalam perduaan: 4 + 2 + 1.'})),
  ()=>noteQ(pick({t:`Tambah aksara 2 dan 5 guna kod: ambil empat digit terakhir, <b>0010 + 0101</b>, dan letak balik 0011 di depan. Hasilnya aksara apa?`,a:'7 (00110111)',no:['25 (00100101)','6 (00110110)','3 (00110011)'],why:'0010 + 0101 = 0111, jadi 0011 0111, iaitu aksara 7.',hint:'Tambah 0010 dan 0101 dulu. Itu 2 + 5.'}))],
 practice:[()=>decode('KEM'),()=>digits({t:'Bina kod untuk huruf <b>C</b>. Petunjuk: A = 01000001.',a:asc('C'),why:'C ialah 65 + 2 = 67, iaitu <b>01000011</b>.',hint:'A, B, C. Tambah 2 kepada kod A.'}),()=>decode('ROTI')],
 quiz:()=>some([
  ()=>decode(mix(WORDS)[0]),
  ()=>{const n=R(1,9);return type({t:`Taip kod ASCII penuh (8 digit) untuk aksara <b>${n}</b>. Ingat: bermula dengan 0011.`,a:asc(''+n),bin:1,why:`0011 diikuti ${bin(n,4)}: <b>${asc(''+n)}</b>.`})},
  ()=>{const k=R(1,8),c=String.fromCharCode(65+k);return pick({t:`Kalau A = 01000001, huruf apa <b>${asc(c)}</b>?`,a:c,no:[-1,1,2,3].map(d=>String.fromCharCode(65+k+d)),why:`Nilainya ${65+k}, iaitu ${k} huruf selepas A.`})},
  ()=>{const a=R(1,4),b=R(1,5);return pick({t:`Kod aksara <b>${a}</b> ditambah kod aksara <b>${b}</b> (empat digit terakhir sahaja). Hasilnya kod untuk aksara...`,a:a+b,no:[a+b+1,Math.abs(a-b),`${a}${b}`,a+b+2],why:`${bin(a,4)} + ${bin(b,4)} = ${bin(a+b,4)}, jadi 0011${bin(a+b,4)} = aksara ${a+b}.`})},
  ()=>{const a=R(6,9),b=R(1,5);return type({t:`Kod aksara <b>${a}</b> tolak kod aksara <b>${b}</b> (empat digit terakhir sahaja). Hasilnya aksara apa?`,a:a-b,why:`${bin(a,4)} − ${bin(b,4)} = ${bin(a-b,4)}, iaitu aksara ${a-b}.`})},
  ()=>{const c=mix([...'BDGKM'])[0];return pick({t:`Kod <b>${c}</b> ialah ${asc(c)}. Yang mana kod huruf kecil <b>${c.toLowerCase()}</b>?`,a:asc(c.toLowerCase()),no:[asc(String.fromCharCode(c.charCodeAt()+1)),bin(c.charCodeAt()-32,8),asc(String.fromCharCode(c.charCodeAt()+33))],why:'Tambah 32: tempat 32 bertukar daripada 0 kepada 1.'})},
  ()=>pick({t:'Apa fungsi kod ASCII?',a:'Mewakili aksara dengan nombor perduaan',no:['Memampatkan gambar','Menukar bunyi kepada teks','Mempercepat Internet'],why:'Setiap huruf, angka dan simbol ada kod perduaannya.'})],5)});
