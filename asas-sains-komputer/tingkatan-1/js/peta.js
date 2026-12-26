// Peta: skrin 1 pilih dunia, skrin 2 laluan satu bab
const Peta=(()=>{
const stars=n=>`<span class="st" role="img" aria-label="${n} daripada 3 bintang">${[0,1,2].map(i=>`<svg class="${i<n?'y':''}" viewBox="0 0 100 96">${STAR}</svg>`).join('')}</span>`;
const I=(d,x='')=>`<svg class="ic" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}${x}</svg>`;
const num=(t,s=30)=>`<svg class="ic" viewBox="0 0 48 48" aria-hidden="true"><text x="24" y="${24+s*.4}" text-anchor="middle" font-size="${s}" font-weight="900" font-family="Grandstander,Comic Sans MS,sans-serif" fill="currentColor">${t}</text></svg>`;
const ICON={'1.1.1':I('<rect x="7" y="13" width="34" height="27" rx="4"/><path d="M17 13V7h14v6M7 25h34M24 22v7"/>'),'1.1.2':I('<rect x="17" y="5" width="14" height="11" rx="3"/><path d="M24 16v8M10 33v-9h28v9M24 24v9"/><path d="M6 37h8M20 37h8M34 37h8"/>'),'1.1.3':I('<circle cx="11" cy="14" r="6"/><circle cx="37" cy="14" r="6"/><path d="M24 8l6 11H18zM11 30l6 11H5zM37 30l6 11H31z"/><circle cx="24" cy="36" r="5"/>'),'1.1.4':I('<path d="M24 5l5.500 12.500L42 19l-9.500 8.500L35 41l-11-7-11 7 2.500-13.500L6 19l12.500-1.500z"/>'),'1.1.5':I('<rect x="6" y="24" width="16" height="16" rx="2"/><rect x="26" y="24" width="16" height="16" rx="2"/><rect x="16" y="6" width="16" height="16" rx="2"/>'),
 C1:I('<circle cx="20" cy="20" r="14"/><path d="M30 30l13 13M13 20q0-7 7-7"/>'),
 '3.1':I('<path d="M12 5h24v38H12z"/><path d="M19 15h10M19 24h10M19 33h6"/>'),'3.1.1':I('<path d="M24 5l12 12-12 12-12-12zM12 17H6v25M36 17h6v25M24 29v13"/>'),'3.1.2':I('<path d="M40 24a16 16 0 1 1-5-12M36 4v9h-9"/>'),'3.1.3':I('<path d="M30 7a11 11 0 0 0-13 14L6 32a5 5 0 0 0 8 8l11-11a11 11 0 0 0 14-13l-7 6-6-1-2-6z"/>'),'3.1.4':I('<rect x="9" y="16" width="30" height="24" rx="6"/><path d="M24 16V7M18 27v3M30 27v3M4 25v8M44 25v8"/>'),
 C3:I('<path d="M6 42h36M10 42V26h28v16M10 34q5 5 9 0t10 0 9 0M17 26v-9M24 26v-9M31 26v-9M17 9v1M24 9v1M31 9v1"/>'),
 '2.1.1':num('01',36),'2.1.2':I('<path d="M17 33c0-6-7-8-7-17a14 14 0 0 1 28 0c0 9-7 11-7 17zM19 42h10"/>'),'2.1.3':num('÷2',34),'2.1.4':I('<path d="M24 8v32M8 24h32"/>'),'2.1.5':I('<path d="M8 24h32"/>'),'2.1.6':I('<circle cx="15" cy="24" r="9"/><path d="M24 24h19v9M34 24v7"/>'),
 '2.2.1a':I('<rect x="6" y="9" width="36" height="30" rx="5"/><path d="M8 34l10-11 8 8 6-6 9 9"/><circle cx="32" cy="18" r="2"/>'),'2.2.1b':I('<path d="M6 20v8M15 12v24M24 6v36M33 14v20M42 20v8"/>'),'2.2.2':I('<circle cx="21" cy="21" r="14"/><path d="M31 31l11 11M21 15v12M15 21h12"/>'),'2.2.4':I('<path d="M6 18h8l11-9v30L14 30H6zM33 17q6 7 0 14M39 11q10 13 0 26"/>'),'2.2.6':I('<ellipse cx="24" cy="11" rx="16" ry="6"/><path d="M8 11v26q0 6 16 6t16-6V11M8 24q0 6 16 6t16-6"/>'),
 C2:`<svg class="ic" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" aria-hidden="true"><circle cx="24" cy="21" r="15"/><path d="M24 6v30M9 21h30M24 21L14 46M24 21l10 25"/><g fill="currentColor" stroke="none"><circle cx="24" cy="5" r="4.600"/><circle cx="24" cy="37" r="4.600"/><circle cx="8" cy="21" r="4.600"/><circle cx="40" cy="21" r="4.600"/><circle cx="13" cy="10" r="4.600"/><circle cx="35" cy="10" r="4.600"/><circle cx="24" cy="21" r="4"/></g></svg>`};
// bab yang dah siap: zon dan turutan khemah. Tambah bab baru di sini
const BAB={1:[{t:'1.1 Pemikiran komputasional',d:'Empat kuasa penyiasat',ids:['1.1.1','1.1.2','1.1.3','1.1.4','1.1.5','C1']}],
 3:[{t:'3.1 Pembangunan algoritma',d:'Arahan untuk robot dapur',ids:['3.1','3.1.1','3.1.2','3.1.3','3.1.4','C3']}],
 2:[{t:'2.1 Nombor',d:'Perduaan dan kod',ids:['2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6']},{t:'2.2 Imej, audio dan saiz',d:'Gambar, bunyi dan data',ids:['2.2.1a','2.2.1b','2.2.2','2.2.4','2.2.6','C2']}]};
const ids=b=>BAB[b].flatMap(z=>z.ids),st=id=>me.L[id]?.done?me.L[id].st:-1,doneN=b=>ids(b).filter(i=>st(i)>=0).length;
const name=id=>{if(id[0]==='C')return['Cabaran Bab '+id[1],LESSONS[id].title];const s=LANDS[id[0]-1].s.find(s=>(s[2]||s[0])===id);return[s[0].replace(' - ',' dan '),s[1]]};
let last={};

function dunia(){
 $('#map').innerHTML=`<h1>Pilih dunia</h1><p class="lead">Raja Pepijat dah rosakkan komputer. Baiki satu dunia demi satu!</p><div class="worlds">${LANDS.map((l,i)=>{const b=i+1,on=BAB[b],n=on?doneN(b):0,N=l.s.length+1;return`<button class="world ${on?'on':'off'}" data-b="${b}"><span class="cip" style="--b:${l.bg}"><svg viewBox="-30 -6 380 212" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${ART[i]}<path d="M-200 200h800v10h-800z" fill="#0004"/></svg></span><span class="tx"><strong>${l.n}</strong><small>${l.t}</small><span class="pb">${on?`<i><b style="width:${n/N*100}%"></b></i>${n} / ${N}`:'Akan datang'}</span></span></button>`}).join('')}</div>`;
 $$('.world').forEach(w=>w.onclick=()=>{const b=w.dataset.b;if(BAB[b]){beep(523,784);location.hash='bab'+b}else{beep(220);w.classList.remove('nudge');void w.offsetWidth;w.classList.add('nudge');toast(`${LANDS[b-1].n} belum siap lagi. Jom main di kem yang dah menyala dulu!`)}})}

function laluan(b){
 const all=ids(b),N=all.length,dn=doneN(b);
 $('#map').innerHTML=`<h1>${LANDS[b-1].n}</h1><p class="lead">${dn===N?'Semua dah dibaiki. Ulang mana-mana khemah untuk tambah bintang.':`${dn} daripada ${N} dah dibaiki.`}</p><div id="trail"></div><div id="camp" aria-live="polite"></div>`;
 const W=$('#trail').clientWidth,wide=W>=700,cols=wide?6:3,s=wide?82:66,bs=wide?104:80,k=wide?92:62,head=wide?112:96,rowH=wide?190:146,cw=W/cols,T=$('#trail');
 T.style.cssText=`--s:${s}px;--bs:${bs}px;--k:${k}px`;let y=0,html='',row=0;const pts=[];
 for(const z of BAB[b]){html+=`<div class="zone" style="top:${y+4}px">${z.t}<span>${z.d}</span></div>`;const top=y+head+k*.45;z.ids.forEach((id,j)=>{const r=Math.floor(j/cols),c=j%cols,R=row+r,cc=R%2?cols-1-c:c;pts.push({id,x:cw*(cc+.5),y:top+r*rowH+s/2,R})});const rows=Math.ceil(z.ids.length/cols);row+=rows;y=top+(rows-1)*rowH+s+(wide?58:58)}
 T.style.height=y+'px';
 const f=all.findIndex(i=>st(i)<0),nowI=f<0?N-1:f,done=i=>st(all[i])>=0,seg=(a,b)=>a.R===b.R?`M${a.x} ${a.y}H${b.x}`:(()=>{const o=(a.x>W/2?1:-1)*Math.min(cw*.46,wide?70:52);return`M${a.x} ${a.y}h${o*.6}l${o*.4} ${Math.abs(o*.4)}V${b.y-Math.abs(o*.4)}l${-o*.4} ${Math.abs(o*.4)}H${b.x}`})();
 const S=pts.slice(1).map((b,i)=>seg(pts[i],b));
 T.innerHTML=`<svg class="lines" aria-hidden="true">${S.map(d=>`<path class="a" d="${d}"/>`).join('')}${S.map(d=>`<path class="b" d="${d}"/>`).join('')}${S.map((d,i)=>done(i)?`<path class="c" d="${d}"/>`:'').join('')}</svg>${html}`+pts.map((p,i)=>`<button class="node ${done(i)?'done':''} ${i===nowI&&!done(i)?'now':''} ${p.id[0]==='C'?'boss':''}" data-i="${i}" style="left:${p.x}px;top:${p.y}px" aria-label="${name(p.id).join(', ')}">${ICON[p.id]}${done(i)?stars(st(p.id)):''}</button>`).join('')+`<div id="walk">${robo('idle',{code:'1011',tail:COLORS[me.c][1]})}</div>`;
 const w=$('#walk'),stand=i=>{const p=pts[i],h=(p.id[0]==='C'?bs:s)/2;w.style.left=p.x+'px';w.style.top=p.y-h-k*236/212*.955+'px'};let to,at=null;
 const choose=(i,walk)=>{const p=pts[i],n=name(p.id);if(walk&&at!==null&&at!==i){w.classList.toggle('left',p.x<pts[at].x);$('.robo',w).dataset.pose=p.R===pts[at].R?'run':'glide';clearTimeout(to);to=setTimeout(()=>{$('.robo',w).dataset.pose='idle';w.classList.remove('left')},560)}
  at=i;last[b]=p.id;stand(i);$$('.node').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===i));
  $('#camp').innerHTML=`${p.id[0]==='C'&&st(p.id)>1?`<span class="bdg">${LESSONS[p.id].badge}</span>`:''}<div><small>${n[0]}${i===nowI&&!done(i)?', seterusnya':''}</small><strong>${n[1]}</strong>${stars(Math.max(0,st(p.id)))}</div><div class="cmp"><a class="btn go" href="#${p.id}">${LARIAN[p.id]?(p.id[0]==='C'?'Kuiz':'Belajar'):done(i)?'Main lagi':'Main'}</a>${LARIAN[p.id]?`<a class="btn lari" href="#lari-${p.id}">${p.id[0]==='C'?'Lawan Raja':'Larian'}</a>`:''}</div>`};
 // mula dari khemah terakhir, kemudian jalan ke khemah seterusnya
 const from=all.indexOf(last[b]);w.style.transition='none';choose(from<0?nowI:from);void w.offsetWidth;w.style.transition='';
 if(from>=0&&from!==nowI&&done(from))setTimeout(()=>w.isConnected&&at===from&&choose(nowI,true),calm?0:900);
 $$('.node').forEach(b=>b.onclick=()=>{beep(440+b.dataset.i*30,660+b.dataset.i*30);choose(+b.dataset.i,true)})}
return{BAB,dunia,laluan,reset(){last={}},at(b,id){last[b]=id}}})();
