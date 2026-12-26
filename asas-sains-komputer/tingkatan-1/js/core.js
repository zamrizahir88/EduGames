// Alat asas: pemain, mata, bunyi, kesan visual, Kelip, seret & lepas
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const wait=ms=>new Promise(r=>setTimeout(r,calm?Math.min(ms,150):ms));
const esc=s=>s.replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`);
const COLORS=[['Kuning','#ffc928'],['Hijau','#7be06b'],['Biru','#5cc8ff'],['Merah jambu','#ff8fc0']];

/* simpanan: dalam peranti ini, dan ke awan kalau pemain log masuk (awan.js) */
// setiap subjek ada id sendiri, jadi kemajuan tak bercampur. Subjek baru: tukar id dan nama
const GAME={id:'ask-t1',nama:'Asas Sains Komputer',ting:'Tingkatan 1'};
const KEY='edugames:'+GAME.id;
let db={players:[],cur:-1,sound:true};
try{const LAMA='kembara-kelip-v1',old=localStorage.getItem(LAMA),d=JSON.parse(localStorage.getItem(KEY)??old);if(Array.isArray(d?.players))db=d;if(old!==null){localStorage.setItem(KEY,JSON.stringify(db));localStorage.removeItem(LAMA)}}catch{}
const tulis=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch{}};
const save=()=>{tulis();Awan.later()};
let me=null;
const prog=id=>(me.L[id]??={s:[],got:[],st:0,done:false});
function usePlayer(i){db.cur=i;Peta.reset();me=db.players[i];document.documentElement.style.setProperty('--tail',COLORS[me.c][1]);tulis();shown=me.p;drawHud()}

/* bunyi */
let ac;
function beep(...fs){if(!db.sound)return;try{ac??=new AudioContext();fs.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.09;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.17)})}catch{}}
const yay=()=>beep(523,659,784),oops=()=>beep(233,185),tick=on=>beep(on?620:390);

/* Robo-Kelip kecil untuk bual, senarai dan bar atas */
document.body.insertAdjacentHTML('afterbegin',ROBO_DEFS);
const kelip=(c=COLORS[me?.c||0][1])=>`<span class="kelip">${robo('idle',{tail:c,code:'1011'})}</span>`;
const STAR='<path d="M50 4q5 0 8 7l10 20 22 4q9 2 3 10L77 61l4 23q1 9-8 6L50 79 27 90q-9 3-8-6l4-23L7 45q-6-8 3-10l22-4 10-20q3-7 8-7z"/>';
const SPARK='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1q2 9 11 11-9 2-11 11-2-9-11-11 9-2 11-11z" fill="#d9480f"/></svg>';

/* bar atas */
let shown=0;
const ic=(d,x='')=>`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}${x}</svg>`,NO='<path class="no" d="M3 3l18 18"/>';
const CLOUD={ok:'Kemajuan dah disimpan',simpan:'Tengah simpan',tunggu:'Tengah simpan',gagal:'Belum dapat simpan. Akan cuba lagi',luar:'Belum log masuk'};
function drawHud(){
 const h=$('#hud');h.hidden=!me;if(!me)return;const s=me.uid?(Awan.state||'luar'):'';
 const v=document.body.dataset.v,b=v==='ujian'?['Dunia','peta']:v==='lesson'?['Peta','bab'+(location.hash.match(/\d/)||[2])[0]]:v==='laluan'?['Dunia','peta']:['Depan',''];
 h.innerHTML=`<button id="back" aria-label="Balik ke ${b[0]}">${ic('<path d="M14 5l-7 7 7 7"/>')}<span class="t">${b[0]}</span></button>
 <button class="who" aria-label="Pemain: ${esc(me.n)}. Tukar pemain">${kelip()}<span>${esc(me.n)}</span></button>
 ${s?`<span id="cl" data-s="${s}" role="img" aria-label="${CLOUD[s]}" title="${CLOUD[s]}">${ic('<path d="M7 19a5 5 0 0 1-.5-9.900A6.500 6.500 0 0 1 19 10.500 4.300 4.300 0 0 1 18 19z"/>',s==='ok'?'<path d="M9 14l2 2 4-4"/>':s==='gagal'||s==='luar'?'<path d="M12 11v3M12 16.500v.1"/>':'')}</span>`:''}
 <div id="pts" role="status">${SPARK}<span id="ptn">${shown}</span><small>mata</small></div>
 <button id="mu" aria-label="Muzik" aria-pressed="${db.music!==false}">${ic('<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>'+NO)}</button>
 <button id="snd" aria-label="Bunyi kesan" aria-pressed="${db.sound}">${ic('<path d="M4 9v6h4l5 4V5L8 9zM16.500 9q2 3 0 6"/>'+NO)}</button>`;
 $('#snd').onclick=()=>{db.sound=!db.sound;tulis();drawHud();tick(1);$('#snd').focus()};
 $('#mu').onclick=()=>{db.music=db.music===false;tulis();drawHud();suasana();$('#mu').focus()};
 $('#back').onclick=()=>location.hash=b[1];$('.who').onclick=()=>location.hash='masuk'}
function countUp(){const el=$('#ptn');if(!el)return;const from=shown,to=me.p,t0=performance.now(),run=t=>{const k=calm?1:Math.min(1,(t-t0)/450);shown=Math.round(from+(to-from)*k);const e=$('#ptn');if(e)e.textContent=shown;if(k<1&&me)requestAnimationFrame(run)};requestAnimationFrame(run);const p=$('#pts');p.classList.remove('bump');void p.offsetWidth;p.classList.add('bump');beep(880,1175)}

/* mata: setiap id dibayar sekali sahaja, jadi ulang main tak boleh kumpul mata tanpa had */
function award(les,id,n,el){
 const L=prog(les);if(id){if(L.got.includes(id))return 0;L.got.push(id)}
 me.p+=n;save();
 const a=el.getBoundingClientRect(),b=$('#pts').getBoundingClientRect(),d=document.createElement('div');d.className='plus';d.textContent='+'+n;
 d.style.left=Math.min(innerWidth-80,a.left+a.width/2-30)+'px';d.style.top=Math.max(70,Math.min(innerHeight-80,a.top+a.height/2-25))+'px';
 if(calm){countUp();return n}
 document.body.append(d);const r=d.getBoundingClientRect(),x=b.left+b.width/2-r.left-r.width/2,y=b.top-r.top;
 d.animate([{transform:'scale(.2)',opacity:0},{transform:'scale(1.4) rotate(-8deg)',opacity:1,offset:.22},{transform:'scale(1.2)',offset:.45},{transform:`translate(${x*.45}px,${y*.75}px) scale(1)`,offset:.75},{transform:`translate(${x}px,${y}px) scale(.45)`}],{duration:1250,easing:'ease-in-out'}).onfinish=()=>{d.remove();countUp()};
 return n}

/* kanvas: kelip-kelip di belakang, percikan di depan */
const FX=[],fxc=$('#fx'),flc=$('#flies');let fxOn=false;
function size(){for(const c of[fxc,flc]){const k=Math.min(2,devicePixelRatio||1);c.width=innerWidth*k;c.height=innerHeight*k;c.getContext('2d').setTransform(k,0,0,k,0,0)}}size();addEventListener('resize',size);
function fxLoop(){const g=fxc.getContext('2d');g.clearRect(0,0,innerWidth,innerHeight);for(let i=FX.length-1;i>=0;i--){const p=FX[i];p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.vx*=.985;p.life-=p.d;p.a+=p.va;if(p.life<=0){FX.splice(i,1);continue}g.save();g.globalAlpha=Math.min(1,p.life*2);g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle=p.c;if(p.star){g.beginPath();for(let k=0;k<8;k++){const r=k%2?p.r*.35:p.r;g.lineTo(Math.cos(k*Math.PI/4)*r,Math.sin(k*Math.PI/4)*r)}g.fill()}else g.fillRect(-p.r/2,-p.r/3,p.r,p.r*.66);g.restore()}
 if(FX.length)requestAnimationFrame(fxLoop);else{fxOn=false;g.clearRect(0,0,innerWidth,innerHeight)}}
function burst(x,y,n=30,pw=7){if(calm)return;for(let i=0;i<n;i++){const a=Math.random()*6.283,v=Math.random()*pw+1.5;FX.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,g:.13,life:1,d:.012+Math.random()*.012,a,va:Math.random()*.3-.15,r:R(6,13),star:i%2,c:['#ffc928','#ff6272','#38d39f','#5cc8ff','#fff3b0'][i%5]})}if(!fxOn){fxOn=true;requestAnimationFrame(fxLoop)}}
const sparks=el=>{const r=el.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,46,9)};
async function fireworks(){for(let i=0;i<6;i++){burst(R(innerWidth*.15,innerWidth*.85),R(110,innerHeight*.5),42,8);beep(R(400,900));await wait(330)}}
const FL=Array.from({length:innerWidth<600?14:26},()=>({x:Math.random(),y:Math.random(),a:Math.random()*6.283,p:Math.random()*6.283,s:.0004+Math.random()*.0005}));
const dot=document.createElement('canvas');dot.width=dot.height=40;{const g=dot.getContext('2d'),q=g.createRadialGradient(20,20,0,20,20,20);q.addColorStop(0,'#fffbd0');q.addColorStop(.2,'#ffe066');q.addColorStop(1,'#ffc92800');g.fillStyle=q;g.fillRect(0,0,40,40)}
function flies(t){const g=flc.getContext('2d'),w=innerWidth,h=innerHeight;g.clearRect(0,0,w,h);for(const f of FL){f.a+=(Math.random()-.5)*.25;f.x=(f.x+Math.cos(f.a)*f.s+1)%1;f.y=(f.y+Math.sin(f.a)*f.s+1)%1;g.globalAlpha=Math.max(0,Math.sin(t/900+f.p));g.drawImage(dot,f.x*w-13,f.y*h-13,26,26)}requestAnimationFrame(flies)}
if(!calm)requestAnimationFrame(flies);

/* seret & lepas + ketik untuk letak */
let picked=null;
function dnd(onPlace){
 picked=null;
 const place=(tile,slot)=>{picked=null;$$('.tile').forEach(t=>t.classList.remove('sel'));tick(1);onPlace(tile.dataset.t,+slot.dataset.i)};
 $$('.tile').forEach(t=>{
  let g=null,x0,y0,dx,dy,down=false,dragged=false;
  const over=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest('.slot:not(:disabled)');
  const clear=()=>{down=false;g?.remove();g=null;$$('.slot.over').forEach(s=>s.classList.remove('over'))};
  t.onpointerdown=e=>{if(t.disabled||e.button)return;down=true;dragged=false;x0=e.clientX;y0=e.clientY;const r=t.getBoundingClientRect();dx=x0-r.left;dy=y0-r.top;t.setPointerCapture(e.pointerId)};
  t.onpointermove=e=>{if(!down)return;if(!g&&Math.hypot(e.clientX-x0,e.clientY-y0)>7){g=t.cloneNode(true);g.classList.add('ghost');g.removeAttribute('data-t');document.body.append(g);dragged=true}
   if(g){g.style.left=e.clientX-dx+'px';g.style.top=e.clientY-dy+'px';const o=over(e);$$('.slot').forEach(s=>s.classList.toggle('over',s===o))}};
  t.onpointerup=e=>{const s=g&&over(e);clear();if(s)place(t,s)};
  t.onpointercancel=clear;
  t.onclick=()=>{if(dragged){dragged=false;return}const was=picked===t;$$('.tile').forEach(k=>k.classList.remove('sel'));picked=was?null:t;if(!was)t.classList.add('sel')};
 });
 $$('.slot').forEach(s=>s.onclick=()=>picked?place(picked,s):onPlace(null,+s.dataset.i));
}

