// Alat Bab 3: carta alir yang menyala, pseudokod yang boleh dijejak, dan robot di atas petak dapur
const Dapur=(()=>{
const masih=e=>e.isConnected;

/* ---------- carta alir ----------
 baris: [{j:'tamat|data|proses|pilih',t:'teks',l:'label ke bawah',kanan:{j,t,l,ke,balik},kiri:{l,balik}}]
 id nod: r0.. (lajur utama), k0.. (kotak kanan). Garisan ikut nama nod asal. */
const TINGGI={tamat:40,data:50,proses:50,pilih:94},X=104,XK=290;
const bentuk=(j,x,y,w,h)=>{const a=x-w/2,b=y-h/2;return j==='pilih'?`<path d="M${x} ${b}L${a+w} ${y}L${x} ${b+h}L${a} ${y}z"/>`:j==='data'?`<path d="M${a+16} ${b}H${a+w}L${a+w-16} ${b+h}H${a}z"/>`:`<rect x="${a}" y="${b}" width="${w}" height="${h}" rx="${j==='tamat'?h/2:7}"/>`};
const tulis=(t,x,y,s=17)=>{const L=t.split('\n');return L.map((b,i)=>`<text x="${x}" y="${y+6+(i-(L.length-1)/2)*(s+2)}" font-size="${s}">${b}</text>`).join('')};
function carta(baris,o={}){let y=6;const P=baris.map(r=>{const h=TINGGI[r.j],c=y+h/2;y+=h+(r.kanan?46:28);return{...r,h,y:c}}),H=y-20-(baris.at(-1).kanan?18:0);
 const nod=(id,j,t,x,cy,w,h)=>`<g class="nd ${j}" data-n="${id}" ${o.tekan?`tabindex="0" role="button" aria-label="${t.replace('\n',' ')}"`:''}>${bentuk(j,x,cy,w,h)}${tulis(t,x,cy)}</g>`,
  garis=(id,d)=>`<path class="gr" data-g="${id}" d="${d}" marker-end="url(#anak)"/>`,label=(t,x,cy)=>`<text class="lb" x="${x}" y="${cy}" font-size="16">${t}</text>`;
 let G='',N='';
 P.forEach((r,i)=>{const w=r.j==='tamat'?112:176,n=P[i+1],b=r.y+r.h/2;N+=nod('r'+i,r.j,r.t,X,r.y,w,r.h);
  if(n&&!r.putus)G+=garis('r'+i,`M${X} ${b}V${n.y-n.h/2-3}`)+(r.l?label(r.l,X+28,b+19):'');
  if(r.kanan){const k=r.kanan,h=k.t.includes('\n')?56:50,ke=P[k.ke??i+1];N+=nod('k'+i,k.j||'proses',k.t,XK,r.y,118,h);G+=garis('r'+i+'k',`M${X+w/2} ${r.y}H${XK-62}`)+label(k.l||'Ya',X+w/2+10,r.y-9);
   if(k.balik!==undefined){const q=P[k.balik],ty=q.y-q.h/2-15;G+=garis('k'+i,`M${XK} ${r.y-h/2}V${ty}H${X+5}`)}
   else if(ke){const ty=ke.y-ke.h/2-13;G+=garis('k'+i,`M${XK} ${r.y+h/2}V${ty}H${X+5}`)}}
  if(r.kiri){const q=P[r.kiri.balik],ty=q.y-q.h/2-15;G+=garis('r'+i+'b',`M${X-w/2} ${r.y}H7V${ty}H${X-5}`)+label(r.kiri.l,X-w/2-2,r.y+34)}});
 return`<svg class="carta" viewBox="0 0 356 ${H}" role="group" aria-label="Carta alir"><defs><marker id="anak" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#8676d8"/></marker></defs>${G}${N}</svg>`}
// nyalakan laluan satu demi satu. ids campuran nod dan garisan
async function nyala(ids,akar=main){const c=$('.carta',akar);$$('.on',c).forEach(e=>e.classList.remove('on'));let i=0;for(const id of ids){if(!masih(c))return false;const n=$(`[data-n="${id}"]`,c),g=$(`[data-g="${id}"]`,c);if(n&&!n.classList.contains('on')){n.classList.add('on');beep(360+i++*55);await wait(calm?20:330)}if(g){g.classList.add('on');await wait(calm?5:140)}}return masih(c)}

/* ---------- pseudokod ---------- */
const warna=t=>t.replace(/(^|[\s(])([A-Z]{2,}(?:[ –][A-Z]{2,})*)(?=$|[\s:])/g,'$1<b>$2</b>');
const kod=(L,o={})=>`<ol class="kodp ${o.kecil?'kecil':''}">${L.map((b,i)=>{const d=b.match(/^ */)[0].length/2;return`<li data-b="${i}" style="--d:${d}">${o.tekan?`<button class="tap" data-b="${i}">${warna(b.trim())}</button>`:warna(b.trim())}</li>`}).join('')}</ol>`;
const tunjuk=i=>$$('.kodp li',main).forEach(e=>e.classList.toggle('on',+e.dataset.b===i||Array.isArray(i)&&i.includes(+e.dataset.b)));
/* jejak: S = [{b:baris,v:{nama:nilai},m:'pesan',o:'output'}] */
function jejak(t,L,S,siap,mula='Mula jejak'){const N=Object.keys(S[0].v||{});let i=0,out=[],lama={};
 screen(t,`<div class="jk">${kod(L)}<div><div class="jv">${N.map(n=>`<span>${n}<b data-v="${n}">?</b></span>`).join('')}</div><div class="jo"><small>Output</small><p></p></div><button class="btn act" id="step">${mula}</button></div></div>`);
 $('#step').onclick=e=>{const s=S[i++];tunjuk(s.b);for(const n of N){const v=s.v?.[n];if(v===undefined)continue;const x=$(`[data-v="${n}"]`,main);x.textContent=v;if(lama[n]!==v){x.classList.remove('pop');void x.offsetWidth;x.classList.add('pop')}lama[n]=v}
  if(s.o!==undefined){out.push(s.o);$('.jo p',main).innerHTML=out.map(x=>`<i>${x}</i>`).join('')}beep(360+i*25);say(s.m);
  if(i===S.length){e.target.disabled=true;setTimeout(()=>$('#step')===e.target&&ok(siap),calm?0:1000)}else e.target.textContent='Langkah seterusnya'}}

/* ---------- robot di petak dapur ----------
 peta: baris teks. # kaunter, . lantai, huruf lain ialah label petak, K ialah tempat hidang */
const ARAH=[[0,-1],[1,0],[0,1],[-1,0]],CMD={M:'Maju',R:'Pusing kanan',L:'Pusing kiri'},IK={M:'<path d="M12 20V5M5 11l7-7 7 7"/>',R:'<path d="M5 20v-7a5 5 0 0 1 5-5h9M14 3l5 5-5 5"/>',L:'<path d="M19 20v-7a5 5 0 0 0-5-5H5M10 3L5 8l5 5"/>'};
const ikon=c=>`<svg class="ik" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IK[c]}</svg>`;
const petak=(p,x,y)=>p[y]?.[x]??'#';
const robotSVG='<g class="rbt"><rect x="-19" y="-19" width="38" height="38" rx="12" fill="#17113b"/><rect x="-16" y="-16" width="32" height="32" rx="9" fill="#2ec4c6"/><path d="M0-28l8 11H-8z" fill="#ffc928" stroke="#17113b" stroke-width="2.500" stroke-linejoin="round"/><rect x="-12" y="-11" width="24" height="13" rx="6" fill="#123c4a"/><circle cx="-5" cy="-4.500" r="3" fill="#7dfbe6"/><circle cx="5" cy="-4.500" r="3" fill="#7dfbe6"/></g>';
function peta(p,s){const w=p[0].length,h=p.length;return`<svg class="pt" viewBox="-3 -3 ${w*50+6} ${h*50+6}" style="--w:${w}" role="img" aria-label="Lantai dapur ${w} kali ${h} petak">${p.map((r,y)=>[...r].map((c,x)=>`<rect x="${x*50+1.5}" y="${y*50+1.5}" width="47" height="47" rx="9" fill="${c==='#'?'#a8430f':c==='K'?'#ffc928':(x+y)%2?'#fff1dc':'#ffe3bf'}"/>${c==='#'?`<rect x="${x*50+8}" y="${y*50+7}" width="34" height="28" rx="6" fill="#c9682c"/><circle cx="${x*50+18}" cy="${y*50+21}" r="6" fill="#7a2e08"/><circle cx="${x*50+33}" cy="${y*50+21}" r="6" fill="#7a2e08"/>`:c!=='.'?`<text x="${x*50+25}" y="${y*50+35}" text-anchor="middle" font-size="27" font-weight="900" fill="${c==='K'?'#2a1f55':'#a8430f'}">${c}</text>`:''}`).join('')).join('')}<g class="rb" style="transform:translate(${s[0]*50+25}px,${s[1]*50+25}px)"><g class="rk" style="transform:rotate(${s[2]*90}deg)">${robotSVG}</g></g></svg>`}
// satu langkah arahan. pulang keadaan baru atau null kalau langgar
const gerak=(p,[x,y,d],c)=>{if(c==='R')return[x,y,d+1];if(c==='L')return[x,y,d-1];const[a,b]=ARAH[(d%4+4)%4],X=x+a,Y=y+b;return petak(p,X,Y)==='#'?null:[X,Y,d]};
const hasil=(p,s,prog)=>{for(const c of prog){s=gerak(p,s,c);if(!s)return null}return s};
const letak=s=>{const r=$('.rb',main);if(!r)return;r.style.transform=`translate(${s[0]*50+25}px,${s[1]*50+25}px)`;$('.rk',r).style.transform=`rotate(${s[2]*90}deg)`};
// jalankan arahan dengan animasi. f(i) dipanggil sebelum setiap langkah
async function lari(p,s,prog,f){letak(s);const r=$('.rb',main);r.classList.remove('langgar');await wait(calm?0:260);for(let i=0;i<prog.length;i++){if(!masih(r))return'pergi';f?.(i);const n=gerak(p,s,prog[i]);if(!n){r.classList.add('langgar');beep(180);await wait(calm?0:420);return{langgar:i,s}}s=n;letak(s);beep(prog[i]==='M'?420:560);await wait(calm?0:380)}return masih(r)?{s}:'pergi'}
/* papan arahan. o:{awal,ubah,maks}. siap(program,keputusan) */
const papan=o=>`<div class="rp"><div class="rg">${peta(o.peta,o.mula)}</div><div class="ra"><b>Arahan robot</b><ol class="rl"></ol>${o.ubah?'':`<div class="rc">${Object.keys(CMD).map(c=>`<button class="tap" data-c="${c}">${ikon(c)}${CMD[c]}</button>`).join('')}</div>`}<div class="row"><button class="btn act" id="chk">Jalankan</button>${o.ubah?'':'<button class="btn alt act" id="kos">Kosongkan</button>'}</div></div></div>`;
function wirePapan(o,cb){let P=[...(o.awal||'')],sibuk=false;const maks=o.maks||10;
 const draw=(k=-1)=>{$('.rl',main).innerHTML=P.map((c,i)=>`<li class="${i===k?'on':''}"><button class="tap" data-i="${i}" aria-label="${o.ubah?'Tukar':'Buang'} ${CMD[c]}">${ikon(c)}<span>${CMD[c]}</span></button></li>`).join('')||'<li class="kosong">Belum ada arahan</li>';
  $$('.rl .tap',main).forEach(b=>b.onclick=()=>{if(sibuk)return;const i=+b.dataset.i;if(o.ubah)P[i]={M:'R',R:'L',L:'M'}[P[i]];else P.splice(i,1);tick(1);letak(o.mula);draw()})};draw();
 $$('.rc .tap',main).forEach(b=>b.onclick=()=>{if(sibuk)return;if(P.length>=maks)return cb(null,null,`Cukup ${maks} arahan je. Tekan satu arahan untuk buang.`);P.push(b.dataset.c);beep(440+P.length*20);letak(o.mula);draw()});
 if($('#kos'))$('#kos').onclick=()=>{if(sibuk)return;P=[];letak(o.mula);draw()};
 $('#chk').onclick=async()=>{if(sibuk)return;if(!P.length)return cb(null,null,'Beri arahan dulu. Robot tak tahu nak buat apa.');sibuk=true;const r=await lari(o.peta,o.mula,P,draw);sibuk=false;if(r==='pergi')return;draw(r.langgar??-1);cb(P.join(''),r,r.langgar!==undefined?`Arahan ${r.langgar+1} buat robot langgar kaunter!`:petak(o.peta,r.s[0],r.s[1])==='K'?'':'Robot berhenti sebelum sampai ke K.')}}
// jenis soalan untuk latihan dan kuiz
const robotQ=o=>({...o,h:papan(o),w:sub=>wirePapan(o,(p,r,m)=>{if(p===null)return sub(null,m);sub(!m,m)}),hint:(g,m)=>g+(m>1?' '+(o.tip||''):' Cuba lagi.'),reveal:()=>{$('.rl',main).innerHTML=[...o.a].map(c=>`<li class="on"><button class="tap" disabled>${ikon(c)}<span>${CMD[c]}</span></button></li>`).join('')}});
return{carta,nyala,kod,tunjuk,jejak,peta,papan,wirePapan,robotQ,gerak,hasil,petak,ikon,CMD,lari,letak,ARAH}})();
