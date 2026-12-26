// Muka depan dan halaman masuk
const raja=()=>`<svg class="raja" viewBox="0 0 300 300" role="img" aria-label="Raja Pepijat"><g class="rj">
<g fill="none" stroke="#3b0f2e" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"><path class="kl" d="M88 176L44 158 20 186M84 206L38 208 22 244M96 236L62 258 58 288"/><path class="kr" d="M212 176L256 158 280 186M216 206L262 208 278 244M204 236L238 258 242 288"/></g>
<path d="M150 128c56 0 78 42 74 88-4 46-34 72-74 72s-70-26-74-72c-4-46 18-88 74-88z" fill="#a51d49"/><path d="M150 128c56 0 78 42 74 88-4 46-34 72-74 72z" fill="#7d1239"/><path d="M150 140v148" stroke="#3b0f2e" stroke-width="6"/>
<g fill="#ff5c8a"><path d="M98 180h16v16H98zM114 196h12v12h-12zM104 232h20v14h-20z"/><path d="M186 176h16v16h-16zM174 192h12v12h-12zM180 228h20v14h-20z"/></g>
<path d="M112 74L92 44 104 40 82 12M188 74L208 44 196 40 218 12" fill="none" stroke="#3b0f2e" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><circle class="bip2" cx="82" cy="12" r="8" fill="#ffe14d"/><circle class="bip2" cx="218" cy="12" r="8" fill="#ffe14d"/>
<path d="M150 62c48 0 72 26 72 56 0 34-32 52-72 52s-72-18-72-52c0-30 24-56 72-56z" fill="#c22a58"/><path d="M86 98q20-30 60-32" stroke="#ff7fa3" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>
<path d="M104 70l-4-46 26 20 24-32 24 32 26-20-4 46q-46-14-92 0z" fill="#ffc928"/><path d="M104 70q46-14 92 0l1-12q-47-14-94 0z" fill="#d98d0c"/><circle cx="150" cy="44" r="7" fill="#d93a4c"/>
<path d="M98 96l44 18q-2 20-22 20-22-2-22-38zM202 96l-44 18q2 20 22 20 22-2 22-38z" fill="#fff6c9"/><g class="mata"><path d="M118 110h12v13h-12zM170 110h12v13h-12z" fill="#2a0b20"/></g>
<path d="M112 142h76q-4 20-38 20t-38-20z" fill="#2a0b20"/><path d="M118 142h12l-6 9zM138 142h12l-6 9zM158 142h12l-6 9z" fill="#fff"/></g></svg>`;
// kota cip: kiri dah menyala, kanan masih rosak
const menara=(x,w,h,on,c)=>{const y=520-h;let l='';for(let a=x+16;a<x+w-18;a+=24)for(let b=y+22;b<500;b+=30)l+=(a*7+b*13)%5?`<rect x="${a}" y="${b}" width="13" height="15" rx="3" fill="${on?((a+b)%3?'#ffd45e':'#8ff0ff'):(a*b)%7?'#1c1546':'#8c2a50'}"/>`:'';return`<g><path d="M${x+w/2-14} ${y}v-20h28v20" fill="${on?'#ffc928':'#392d70'}"/><rect x="${x}" y="${y}" width="${w}" height="${h+10}" rx="10" fill="${c}"/><rect x="${x}" y="${y}" width="${w}" height="9" rx="4" fill="#fff" opacity=".12"/>${l}</g>`};
const kota=()=>`<svg class="kota" viewBox="0 0 900 600" aria-hidden="true">
${menara(40,104,150,1,'#4a37a0')}${menara(300,96,170,1,'#4a37a0')}${menara(480,92,130,0,'#241a56')}${menara(790,90,170,0,'#241a56')}
${menara(150,136,240,1,'#5b45bd')}${menara(566,214,190,0,'#2d2167')}
<rect x="-2000" y="520" width="4900" height="80" fill="#1c5a4c"/><rect x="-2000" y="520" width="4900" height="12" fill="#2f8a72"/>
<g fill="none" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"><path class="arus" d="M-1990 560H190l24 22H400l22-22h38" stroke="#ffc928"/><path d="M520 560h90l22 22h170l20-22h2000" stroke="#0f3b32"/></g><g fill="#ffc928"><circle cx="190" cy="560" r="9"/><circle cx="400" cy="582" r="9"/><circle cx="460" cy="560" r="11"/></g><g fill="#0f3b32"><circle cx="520" cy="560" r="11"/><circle cx="632" cy="582" r="9"/><circle cx="802" cy="582" r="9"/></g>
<g class="bunga" stroke="#ffe27a" stroke-width="5" stroke-linecap="round"><path d="M478 548l8-14M490 560h14M480 572l9 12"/></g></svg>`;

function depanView(){
 const p=db.players[db.cur];
 $('#depan').innerHTML=`<div class="hero"><div class="tajuk"><p class="jenama">EduGames</p><h1>${GAME.nama.replace(/ (\S+)$/,'<br>$1')}</h1><p class="ting">${GAME.ting}</p><p><b>Kembara Robo-Kelip.</b> Raja Pepijat dah padamkan lampu di dalam komputer. Belajar, jawab dan nyalakan semula setiap dunia!</p><div class="row"><a class="btn go" href="#${p?'peta':'masuk'}">${p?'Sambung kembara':'Mula main'}</a>${p?`<a class="btn hantu" href="#masuk">Tukar pemain</a>`:''}</div>${p?`<p class="siapa">Pemain sekarang: <b>${esc(p.n)}</b>, ${p.p} mata</p>`:''}</div>
 <div class="pentas">${kota()}<button class="pk" aria-label="Kelip">${robo('glide',{code:'1011'})}</button><button class="pr" aria-label="Raja Pepijat">${raja()}</button><p class="kata" aria-live="polite"></p></div></div>
 <div class="bawah"><h2>Empat dunia untuk dibaiki</h2><div class="empat">${LANDS.map((l,i)=>`<div class="${Peta.BAB[i+1]?'':'off'}"><span style="--b:${l.bg}"><svg viewBox="-30 -6 380 212" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${ART[i]}</svg></span><strong>${l.n}</strong><small>${l.t}${Peta.BAB[i+1]?'':'<br>Akan datang'}</small></div>`).join('')}</div>
 <div class="ibubapa"><h2>Untuk ibu bapa dan cikgu</h2><p>Game percuma untuk ulang kaji Asas Sains Komputer Tingkatan 1, ikut susunan bab dalam sukatan KSSM. Projek ini tidak rasmi dan bukan keluaran Kementerian Pendidikan.</p><p>Boleh main tanpa akaun. Kalau log masuk dengan Google, e-mel hanya dipakai untuk kenal akaun. Rekod game simpan nama panggilan, warna lampu, mata dan kemajuan sahaja. Pemain lain tak nampak rekod anak anda.</p></div></div>`;
 const kata=$('.kata'),cakap=(t,k)=>{kata.textContent=t;kata.className='kata on '+k;clearTimeout(cakap.t);cakap.t=setTimeout(()=>kata.className='kata',2600)};
 $('.pk').onclick=()=>{const r=$('.pk .robo');r.dataset.pose='win';beep(523,659,784);cakap(mix(['Jom baiki komputer ni!','Lampu aku dah sedia!','Kau dan aku, satu pasukan!'])[0],'k');setTimeout(()=>r.isConnected&&(r.dataset.pose='glide'),1300)};
 $('.pr').onclick=()=>{const r=$('.raja');r.classList.remove('marah');void r.getBoundingClientRect();r.classList.add('marah');beep(150,110);cakap(mix(['Komputer ni aku yang punya!','Bzzt! Kau takkan dapat nyalakan semua!','Aku makan data untuk sarapan!'])[0],'r')}}

const GOOGLE='<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.500c3.540 0 6.710 1.220 9.210 3.600l6.850-6.850C35.900 2.380 30.470 0 24 0 14.620 0 6.510 5.380 2.560 13.220l7.980 6.190C12.430 13.720 17.740 9.500 24 9.500z"/><path fill="#4285F4" d="M46.980 24.550c0-1.570-.15-3.090-.38-4.550H24v9.020h12.940c-.58 2.960-2.260 5.480-4.780 7.180l7.730 6c4.510-4.180 7.090-10.360 7.090-17.650z"/><path fill="#FBBC05" d="M10.530 28.590c-.48-1.450-.76-2.990-.76-4.590s.27-3.140.76-4.590l-7.980-6.190C.92 16.460 0 20.120 0 24c0 3.880.92 7.540 2.560 10.780l7.970-6.190z"/><path fill="#34A853" d="M24 48c6.480 0 11.930-2.130 15.890-5.810l-7.730-6c-2.150 1.450-4.920 2.300-8.160 2.300-6.260 0-11.570-4.220-13.470-9.910l-7.980 6.190C6.510 42.620 14.620 48 24 48z"/></svg>';
const RALAT={'auth/popup-closed-by-user':'Tetingkap Google ditutup sebelum siap. Cuba lagi bila dah sedia.','auth/cancelled-popup-request':'','auth/popup-blocked':'Pelayar sekat tetingkap Google. Benarkan pop-up untuk laman ni, lepas tu cuba lagi.','auth/network-request-failed':'Internet tengah terputus. Semak sambungan, lepas tu cuba lagi.','auth/unauthorized-domain':'Alamat laman ni belum dibenarkan untuk log masuk Google. Beritahu pembuat game.','auth/admin-restricted-operation':'Akaun ni disekat oleh sekolah atau organisasi. Guna akaun lain atau main tanpa akaun.','auth/user-mismatch':'Pilih akaun Google yang sama dengan akaun yang nak dipadam.','permission-denied':'Rekod awan tak dapat dibuka. Main tanpa akaun dulu.'};
let padam=null,borang=false,sibuk=false,pesan='';
const ambil=()=>Awan.load().then(()=>pesan='').catch(e=>{console.warn('Awan:',e);pesan='Tak dapat sambung ke Google. Semak internet dan cuba lagi, atau main tanpa akaun.'}).finally(()=>view==='login'&&loginView());
const enter=i=>{padam=null;borang=false;pesan='';usePlayer(i);yay();location.hash='peta'};
function loginView(){
 const s=$('#login'),acc=Awan.mine(),baru=Awan.user&&!acc&&Awan.fresh,guests=db.players.map((p,i)=>[p,i]).filter(([p])=>!p.uid).sort((a,b)=>b[0].p-a[0].p);
 const sahkan=(t,y)=>`<div class="sahkan" role="alertdialog" aria-label="Sahkan padam"><p>${t}</p><div class="row"><button type="button" class="btn merah" id="ya" ${sibuk?'disabled':''}>${y}</button><button type="button" class="btn alt" id="jangan" ${sibuk?'disabled':''}>Jangan padam</button></div></div>`;
 const senarai=(g,a)=>g.map(([p,i])=>padam===p?sahkan(`Betul nak padam <b>${esc(p.n)}</b>? ${p.p} mata dan semua bintang akan hilang terus.`,'Ya, padam'):`<div class="baris"><button type="button" class="${a}" data-i="${i}">${kelip(COLORS[p.c][1])}<span>${esc(p.n)}</span><b>${p.p} mata</b></button><button type="button" class="buang" data-i="${i}" aria-label="Padam ${esc(p.n)}">Padam</button></div>`).join('');
 const akaun=()=>padam==='akaun'?sahkan('Betul nak padam akaun ni? Semua kemajuan EduGames dan log masuk akan hilang terus. Akaun Google kau sendiri tak terjejas.',sibuk?'Tengah padam':'Ya, padam akaun'):'<button type="button" class="pautan" id="pa">Padam akaun</button>';
 const nama=t=>`<form><label for="nm">Nama panggilan</label><input id="nm" maxlength="14" autocomplete="off" autocapitalize="words" spellcheck="false" aria-describedby="nt"><p class="small" id="nt">Guna nama samaran, tak perlu nama penuh.</p><div class="err" role="alert"></div><fieldset><legend>Warna lampu Kelip</legend><div class="lamps">${COLORS.map((c,i)=>`<label style="--c:${c[1]}"><input type="radio" name="c" value="${i}" aria-label="${c[0]}" ${i?'':'checked'}><i></i></label>`).join('')}</div></fieldset><button class="btn go">${t}</button></form>`;
 const old=$('#nm')?.value||'',fokus=document.activeElement?.id==='nm',warna=$('[name=c]:checked')?.value;
 let h;
 if(acc)h=`<h1>Hai, ${esc(acc.n)}!</h1><p>${acc.p} mata. ${CLOUD[Awan.state]||'Akaun Google dah bersambung'}.</p><button class="btn go lebar" id="terus">Sambung kembara</button>${guests.length?`<div class="saved"><h2>Pindahkan kemajuan tetamu ke akaun ni</h2>${senarai(guests,'pindah')}</div>`:''}<button class="btn alt lebar" id="keluar">Log keluar</button>${akaun()}`;
 else if(baru)h=`<h1>Selamat datang!</h1>${guests.length?`<div class="saved"><h2>Bawa kemajuan lama kau</h2>${senarai(guests,'pindah')}</div><h2 class="atau">Atau mula baru</h2>`:'<p>Satu langkah je lagi sebelum mula.</p>'}${nama('Mula kembara')}<button class="btn alt lebar" id="keluar">Guna akaun Google lain</button>${akaun()}`;
 else h=`<h1>Siapa nak main?</h1><button class="google" id="g" ${sibuk||(!Awan.ready&&!pesan&&Awan.web)?'disabled':''}>${GOOGLE}<span>${sibuk?'Tunggu sekejap':'Teruskan dengan Google'}</span></button><p class="small">Kemajuan disimpan dan boleh disambung di telefon atau komputer lain.</p>
 <h2 class="atau">Atau main tanpa akaun</h2>${guests.length?`<div class="saved">${senarai(guests,'main')}</div>`:''}${borang||!guests.length?nama('Mula sebagai tetamu'):'<button class="btn alt lebar" id="tambah">Pemain baru</button>'}<p class="small">Tanpa akaun, kemajuan hanya ada dalam peranti ini.</p>`;
 s.innerHTML=`<div class="card">${kelip(COLORS[acc?.c||0][1])}${h}<div class="err" id="pe" role="alert">${pesan}</div><a class="pulang" href="#">Balik ke muka depan</a></div>`;
 if($('#nm')){$('#nm').value=old;if(fokus)$('#nm').focus();if(warna)$(`[name=c][value="${warna}"]`).checked=true}
 $$('[name=c]',s).forEach(r=>r.onchange=()=>{$('.kelip .robo',s).style.setProperty('--tail',COLORS[r.value][1]);tick(1)});
 const tanya=x=>{padam=x;pesan='';loginView();$('#jangan')?.focus()};
 $$('.buang',s).forEach(b=>b.onclick=()=>tanya(db.players[b.dataset.i]));if($('#pa'))$('#pa').onclick=()=>tanya('akaun');
 if($('#jangan'))$('#jangan').onclick=()=>{padam=null;loginView()};
 if($('#ya'))$('#ya').onclick=async()=>{
  if(padam!=='akaun'){const n=padam.n;Awan.buang(padam);padam=null;loginView();return toast(`${esc(n)} dah dipadam.`)}
  sibuk=true;loginView();try{await Awan.hapus();padam=null;pesan='';toast('Akaun dan semua kemajuan dah dipadam.')}catch(e){console.warn('Padam:',e.code||e);pesan=RALAT[e.code]??'Akaun belum habis dipadam. Semak internet dan cuba sekali lagi.'}sibuk=false;if(view==='login')loginView()};
 $$('.main',s).forEach(b=>b.onclick=()=>enter(+b.dataset.i));
 $$('.pindah',s).forEach(b=>b.onclick=()=>{const g=db.players[b.dataset.i];if(acc){Object.assign(acc,gabung(acc,g));db.players=db.players.filter(p=>p!==g)}else{g.uid=Awan.user.uid;Awan.fresh=false}const p=acc||g;enter(db.players.indexOf(p));Awan.sync();toast('Kemajuan dah dipindahkan ke akaun Google.')});
 if($('#terus'))$('#terus').onclick=()=>enter(db.players.indexOf(acc));
 if($('#tambah'))$('#tambah').onclick=()=>{borang=true;loginView();$('#nm').focus()};
 if($('#keluar'))$('#keluar').onclick=async e=>{e.target.disabled=true;const ok=await Awan.logout().catch(()=>false);pesan=ok?'':'Kemajuan belum sempat disimpan, jadi kami tak log keluar dulu. Semak internet dan cuba lagi.';loginView()};
 if($('#g'))$('#g').onclick=async()=>{
  if(!Awan.web){pesan='Log masuk Google hanya jalan bila game dibuka dari laman web. Main tanpa akaun dulu.';return loginView()}
  if(!Awan.ready){pesan='';loginView();return ambil()}
  sibuk=true;pesan='';loginView();
  try{const p=await Awan.login();sibuk=false;if(view!=='login')return;if(p)enter(db.players.indexOf(p));else loginView()}
  catch(e){sibuk=false;console.warn('Masuk:',e.code||e);pesan=RALAT[e.code]??'Tak jadi log masuk. Cuba sekali lagi, atau main tanpa akaun.';if(view==='login')loginView()}};
 if($('form',s))$('form',s).onsubmit=e=>{e.preventDefault();const n=$('#nm').value.trim().replace(/\s+/g,' '),er=$('form .err');if(!n){er.textContent='Tulis nama dulu, baru boleh masuk kem.';$('#nm').focus();return oops()}
  if(!baru&&guests.some(([p])=>p.n.toLowerCase()===n.toLowerCase())){er.textContent=`Nama ${n} dah ada. Kalau itu kau, pilih di senarai atas.`;return oops()}
  const p={n,c:+$('[name=c]:checked').value,p:0,L:{}};if(baru){p.uid=Awan.user.uid;Awan.fresh=false}db.players.push(p);enter(db.players.length-1);if(p.uid)Awan.sync()}}
Awan.onchange=()=>{if(view==='login'&&!sibuk)loginView();if(me&&!$('#hud').hidden){const c=$('#cl');if(!c||c.dataset.s!==(Awan.state||'luar'))drawHud()}};
