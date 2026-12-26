// Latar, log masuk dan pertukaran skrin
const bintang=Array.from({length:60},()=>`<circle class="tw" cx="${R(0,1600)}" cy="${R(0,430)}" r="${R(1,3)}" fill="#fff"/>`).join('');
const moon='<circle cx="1260" cy="150" r="66" fill="#fff0bd"/><circle cx="1238" cy="134" r="12" fill="#ecd693"/><circle cx="1284" cy="172" r="17" fill="#ecd693"/><circle cx="1280" cy="118" r="8" fill="#ecd693"/>';
const palm=(x,k)=>`<g transform="translate(${x} 900) scale(${k})"><g class="sway"><path d="M-9 0Q4-130-10-250l15-2Q22-130 13 0z" fill="#160f38"/><path d="M-3-248q-80-46-120 26 60-30 120-26zM-3-248q-50-90-118-64 74 10 118 64zM-3-248q10-94 90-86-66 30-90 86zM-3-248q90-44 124 32-60-36-124-32zM-3-248q-60 20-60 90 24-60 60-90zM-3-248q58 20 62 86-28-58-62-86z" fill="#160f38"/></g></g>`;
const wrap=i=>`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice"><rect width="1600" height="900" fill="url(#gSky)"/>${bintang}${moon}${i}</svg>`;
const SCENES={
 login:wrap(`<path d="M0 640Q220 500 470 610T960 560 1600 620V900H0z" fill="#5a2f74"/><path d="M0 730Q300 620 620 710T1200 690 1600 730V900H0z" fill="#33205c"/>${pine(80,850,2.4,'#1d1545')}${pine(230,870,1.9,'#1d1545')}${pine(1390,870,2.1,'#1d1545')}${pine(1530,850,2.6,'#1d1545')}<path d="M0 810q400-50 800-20t800-4v114H0z" fill="#17113b"/><g transform="translate(190 660) scale(1.9)">${stopArt('#ff6272')}</g><g transform="translate(1190 660) scale(1.9)">${stopArt('#2fbf94')}</g><g transform="translate(140 860) scale(2.2)">${flame}</g>`),
 lesson1:wrap(`<path d="M0 660Q300 540 700 640T1600 600V900H0z" fill="#2f3a6b"/><path d="M0 760Q500 660 900 740T1600 700V900H0z" fill="#1c4a52"/>${[[60,2.9],[190,2.2],[320,1.7],[1290,1.8],[1420,2.4],[1550,3]].map(([x,k])=>pine(x,880,k,'#0c332f')).join('')}<g transform="translate(10 690) scale(1.9)">${stopArt('#ff8a2b')}</g><g transform="translate(1370 690) scale(1.9)">${stopArt('#2fbf94')}</g><path d="M0 862q400-24 800-8t800-2v48H0z" fill="#0a2624"/>`),
 lesson:wrap(`<path d="M0 700Q400 600 800 680T1600 660V900H0z" fill="#3b2467"/>${palm(110,1.5)}${palm(1500,1.7)}<g transform="translate(-20 500) scale(2)">${stallArt(20,'#1fa8a0')}</g><g transform="translate(1230 500) scale(2)">${stallArt(20,'#7a3fb0')}</g><path d="M0 890h1600v10H0z" fill="#17113b"/>`)};
let view='';
/* muzik latar: hanya selepas sentuhan pertama. Pelajaran guna lagu perlahan supaya senang fokus */
const AKSI='aksiA'; // Larian Neon. Tukar ke 'aksiB' untuk Larian Pasar Malam
let sentuh=false;Muzik.volume=.45;
function rentak(id){if(!id||!sentuh||db.music===false)return Muzik.stop();Muzik.play(id,suasana)}
const suasana=()=>view==='lari'?rentak(Larian.lagu()):view==='lesson'?rentak(D?.boss&&$('#board')&&qi<qs.length?AKSI:'belajar'):rentak('peta');
addEventListener('click',()=>{if(!sentuh){sentuh=true;if(!Muzik.now)suasana()}});
let px=innerWidth/2,py=innerHeight/2;addEventListener('pointerdown',e=>{px=e.clientX;py=e.clientY},true);
const PAGE={depan:'depan',login:'login',dunia:'map',laluan:'map',lesson:'lesson',lari:'lari'},CIRCUIT=`<svg><defs><pattern id="ct" width="360" height="360" patternUnits="userSpaceOnUse"><g fill="none" stroke="#2a2066" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M0 120h60l40 40v40M180 0v70l50 50h130M180 360v-60l-50-50M360 250h-90l-30 30v40M0 250h40"/></g><g fill="#2a2066"><circle cx="100" cy="206" r="8"/><circle cx="126" cy="246" r="8"/><circle cx="240" cy="326" r="8"/><circle cx="46" cy="250" r="8"/></g></pattern></defs><rect width="100%" height="100%" fill="#130e38"/><rect width="100%" height="100%" fill="url(#ct)"/></svg>`;
const DRAW={depan:depanView,login(){padam=null;loginView();if(Awan.web&&!Awan.ready)ambil()},dunia:Peta.dunia,laluan:()=>Peta.laluan(+location.hash.slice(4)),lesson(){const id=location.hash.slice(1);Peta.at(id.match(/\d/)[0],id);openLesson(id)},lari(){const id=location.hash.slice(6);Peta.at(id.match(/\d/)[0],id);Larian.buka(id)}};
function show(v){
 const swap=()=>{Larian.tutup();view=v;$('#toast')?.remove();Object.values(PAGE).forEach(x=>$('#'+x).hidden=x!==PAGE[v]);document.body.dataset.v=v;drawHud();if(v==='depan'||v==='login'||v==='lari')$('#hud').hidden=true;$('#scene').innerHTML=SCENES[v==='lesson'&&/^#C?1/.test(location.hash)?'lesson1':v]||CIRCUIT;scrollTo(0,0);DRAW[v]();suasana()};
 $('.iris')?.remove();
 if(!view||calm)return swap();
 const o=document.createElement('div');o.className='iris';document.body.append(o);
 o.animate([{clipPath:`circle(0 at ${px}px ${py}px)`},{clipPath:`circle(150% at ${px}px ${py}px)`}],{duration:420,easing:'ease-in',fill:'forwards'}).onfinish=()=>{swap();o.animate([{opacity:1},{opacity:0}],{duration:380,fill:'forwards'}).onfinish=()=>o.remove()}}
function route(){const h=location.hash.slice(1),b=h.match(/^bab(\d)$/)?.[1];show(!h?'depan':!me||h==='masuk'||h==='pemain'?'login':LARIAN[h.replace('lari-','')]&&h.startsWith('lari-')?'lari':LESSONS[h]?'lesson':Peta.BAB[b]?'laluan':'dunia')}
addEventListener('hashchange',route);
let rw=document.documentElement.clientWidth;addEventListener('resize',()=>{const w=document.documentElement.clientWidth;if(w!==rw){rw=w;if(view==='laluan')DRAW.laluan()}});
if(db.players[db.cur])usePlayer(db.cur);
route();
if(Awan.web&&db.players.some(p=>p.uid))Awan.load().catch(()=>Awan.onchange());
