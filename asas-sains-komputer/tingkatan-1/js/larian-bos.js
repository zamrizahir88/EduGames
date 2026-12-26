// Lawan bos Raja Pepijat. Boleh dipakai semula untuk setiap bab: beri lima fasa soalan dan kuasa.
// Satu fasa: jawab soalan, perisai pecah, Raja jatuh pening, lompat atas kepala dia.
const Bos=(()=>{
const T=48,LANTAI=9*T,L=()=>Larian.alat,HX=46,HY=84;
const hidup=(v,a,b)=>Math.max(a,Math.min(v,b));
// o: a = petak mula arena, kiri/kanan = zon lapang tempat Raja jatuh, ks = kumpulan soalan ikut fasa
function baru(o){
 o.ks.forEach((k,i)=>k.tidur=i>0);
 return{...o,i:0,mod:'tunggu',t:0,x:(o.a+13)*T,y:4*T,rehat:5,giliran:0,hujan:[],ombak:[],marah:0,gelap:0,kilat:0,pusing:0,hala:-1,petua:0}}
const kini=b=>b.ks[Math.min(b.i,b.ks.length-1)];
const tukar=(b,m)=>{b.mod=m;b.t=0};

function langkah(d){
 const A=L(),S=A.S,b=S.bos,p=S.p,cx=p.x+p.w/2;b.t+=d;b.marah=Math.max(0,b.marah-d);b.kilat=Math.max(0,b.kilat-d);b.pusing+=d*b.i*.09;
 const f=b.fasa[Math.min(b.i,b.fasa.length-1)],mahuGelap=f.kuasa.includes('gelap')&&['serang','ancang','hentak','bangun'].includes(b.mod)?1:0;b.gelap+=(mahuGelap-b.gelap)*Math.min(1,d*2.5);
 peluru(A,S,b,p,d);
 if(b.petua>0&&(b.petua-=d)<=0&&!kini(b).salah&&!kini(b).siap)A.kata('Siapkan jawapan, lepas tu sentuh suis di kanan untuk tembak.','',4200);
 const apung=(x,y,k=2)=>{b.x+=(x-b.x)*Math.min(1,d*k);b.y+=(y+Math.sin(S.t*2.4)*9-b.y)*Math.min(1,d*k*1.6)};
 if(b.mod==='tunggu'){apung((b.a+12)*T,4*T);if(cx>(b.a+3)*T&&p.on){b.dinding.hilang=0;A.goyang(.7);A.bunyi(90,50,.5,'sawtooth',.08);mulaFasa(b);A.suasana()}return}
 if(b.mod==='serang'){
  // melayang di tepi, bukan di atas blok, supaya soalan tak terlindung
  const xs=(kini(b).item||kini(b).lampu).map(l=>l.x+(l.w||0)/2),k0=Math.min(...xs)-2.1*T,k1=Math.max(...xs)+2.3*T,tengah=(k0+k1)/2;
  apung(cx<tengah?hidup(cx-2.4*T,(b.a+1.4)*T,k0):hidup(cx+2.4*T,k1,b.kanan-T),5*T,1.4);b.hala=cx<b.x?-1:1;
  if(!kini(b).siap&&(b.rehat-=d)<=0){const q=f.kuasa.filter(k=>k!=='gelap');b.serang=q[b.giliran++%q.length];if(b.serang==='anak'&&S.musuh.filter(e=>!e.mati&&e.x>b.a*T).length>1)b.serang=q.includes('hujan')?'hujan':null;
   b.rehat=f.rehat;if(!b.serang)return;b.marah=1;A.bunyi(220,520,.4,'sawtooth',.05);
   if(b.serang==='hentak')b.sasar=hidup(cx,b.kiri+T,b.kanan-T);
   tukar(b,'ancang')}
  return}
 if(b.mod==='ancang'){ // setiap serangan ada amaran dulu
  if(b.serang==='hentak'){b.x+=(b.sasar-b.x)*Math.min(1,d*5);b.y+=(3.6*T-b.y)*Math.min(1,d*4);if(b.t>1.15)tukar(b,'hentak');return}
  apung(b.x,3.6*T);if(b.t<.7)return;
  if(b.serang==='hujan'){const n=f.hujan||2;for(let i=0;i<n;i++){const x=i?cx+(i%2?1:-1)*(1.9+Math.random()*1.4)*T*Math.ceil(i/2):cx;b.hujan.push({x:hidup(x,(b.a+1)*T,b.kanan),y:-1,t:1.1+i*.35,c:Math.random()<.5?'0':'1'})}}
  if(b.serang==='anak'){const x=cx>(b.kiri+b.kanan)/2?b.kiri+T*.6:b.kanan-T*1.2;S.musuh.push({x,y:60,w:40,h:30,vx:-58,a:b.kiri,b:b.kanan,jatuh:true})}
  tukar(b,'serang');return}
 if(b.mod==='hentak'){b.y+=1050*d;
  if(p.kebal<=0&&kena(p,b))A.luka(Math.sign(cx-b.x)||-1);
  if(b.y>=LANTAI){b.y=LANTAI;A.goyang(1);A.bunyi(120,40,.35,'sawtooth',.09);A.debu(b.x,LANTAI,14);for(const v of[-1,1])b.ombak.push({x:b.x+v*40,v:v*235});tukar(b,'bangun')}return}
 if(b.mod==='bangun'){if(b.t>1)tukar(b,'serang');return}
 if(b.mod==='jatuh'){ // cahaya kena perisai, Raja gugur ke zon lapang
  if(b.t<.45)return;if(!b.pecah){b.pecah=true;b.marah=.5;A.serpih(b.x,b.y-60,'#7df0ff',40);A.serpih(b.x,b.y-60,'#ff8fc0',24);A.goyang(1);A.bunyi(900,120,.5,'square',.07);b.vy=-260}
  b.vy+=1500*d;b.y+=b.vy*d;b.x+=(hidup(b.x,b.kiri+1.6*T,b.kanan-1.8*T)-b.x)*Math.min(1,d*5);
  if(b.y>=LANTAI&&b.vy>0){b.y=LANTAI;A.debu(b.x,LANTAI,16);A.goyang(.8);A.kata('Raja Pepijat pening! Lompat atas kepala dia!','baik',5200);tukar(b,'pening')}return}
 if(b.mod==='pening'){b.x+=b.hala*34*d;if(b.x<b.kiri+T)b.hala=1;if(b.x>b.kanan-1.3*T)b.hala=-1;
  if(p.vy>40&&kena(p,b)&&p.y+p.h<b.y-HY+46)pijak(A,S,b,p);return}
 if(b.mod==='sakit'){ // terbang naik sambil marah
  b.y+=(4*T-b.y)*Math.min(1,d*(b.t>.5?2.4:0));if(b.t<2.6)return;
  if(b.i>=b.ks.length){const k=b.ks.at(-1);k.siap=false;k.sedia=true;S.kini=null;A.kata(LARIAN_KATA(b,'suis'),'baik',6000);tukar(b,'tewas');return}
  const k=b.ks[b.i];if(k.lampu.some(l=>A.tindih(p,{x:l.x-4,y:l.y-4,w:l.w+8,h:l.h+8})))return;
  b.ks[b.i-1].tidur=true;k.tidur=false;S.kini=null;mulaFasa(b);return}
 if(b.mod==='tewas')apung(b.kanan+2.2*T,5*T+10,1.2)}
const LARIAN_KATA=(b,k)=>b.kata[k];
const kena=(p,b)=>p.x<b.x+HX&&p.x+p.w>b.x-HX&&p.y<b.y&&p.y+p.h>b.y-HY;
function mulaFasa(b){const A=L(),f=b.fasa[b.i],k=kini(b);b.rehat=6;b.pecah=false;b.petua=k.auto?0:4.6;Muzik.energy=1-b.i/b.ks.length;tukar(b,'serang');A.kata('Raja Pepijat: '+f.ejek,'salah',4200)}
function pijak(A,S,b,p){p.vy=-760;p.naik=false;p.kebal=Math.max(p.kebal,.7);b.i++;b.marah=1.1;A.goyang(1);A.serpih(b.x,b.y-HY,'#ffc928',46);A.bunyi(620,90,.35,'square',.08);A.bunyi(300,900,.3,'triangle',.1);
 A.litKe(b.i>=b.ks.length?1e6:(b.a+b.i*4)*T);S.musuh.forEach(e=>{if(!e.mati&&e.x>b.a*T)e.mati=.01});b.hujan=[];b.ombak=[];
 const baki=b.ks.length-b.i;if(S.nyawa<3)S.hati.push({x:b.kiri+1.2*T,y:8*T});
 A.kata(baki?`${LARIAN_KATA(b,'kena')} Tinggal ${baki} perisai lagi.`:'Semua perisai dah pecah!','baik',2600);tukar(b,'sakit')}
// dipanggil enjin bila jawapan betul
function betul(k,t){const A=L(),b=A.S.bos;k.siap=true;b.kilat=.75;b.petua=0;b.hujan=[];b.ombak=[];A.kata(t,'baik',3200);A.bunyi(300,1500,.5,'sawtooth',.07);A.panel();tukar(b,'jatuh')}
// cuba lagi selepas kalah: perisai yang pecah kekal pecah
function semula(){const A=L(),S=A.S,b=S.bos;b.hujan=[];b.ombak=[];S.musuh=S.musuh.filter(e=>e.x<b.a*T);if(['serang','ancang','hentak','bangun'].includes(b.mod)){b.rehat=6;tukar(b,'serang')}}
function peluru(A,S,b,p,d){
 const lampu=b.ks.find(k=>!k.tidur).lampu;
 b.hujan=b.hujan.filter(h=>{if(h.t>0){h.t-=d;h.y=20;return true}h.y+=560*d;
  if(p.kebal<=0&&Math.abs(h.x-p.x-p.w/2)<30&&h.y+17>p.y&&h.y-17<p.y+p.h){A.luka(Math.sign(p.x+p.w/2-h.x)||1);A.serpih(h.x,h.y,'#ff5c8a',10);return false}
  if(h.y>LANTAI-14||lampu.some(l=>h.x>l.x-14&&h.x<l.x+l.w+14&&h.y+16>l.y-26&&h.y<l.y+l.h)){A.serpih(h.x,h.y,'#ff8fa8',8);return false}return true});
 b.ombak=b.ombak.filter(o=>{o.x+=o.v*d;if(p.kebal<=0&&Math.abs(o.x-p.x-p.w/2)<26&&p.y+p.h>LANTAI-30)A.luka(Math.sign(o.v));return o.x>b.kiri-10&&o.x<b.kanan+10})}

/* ---------- lukis ---------- */
// roda pasar malam di belakang arena: sebahagian menyala setiap kali Raja kena pijak
function belakang(){const A=L(),b=A.S.bos;b.latar==='kem'?kem(A,A.g,b):b.latar==='dapur'?dapur(A,A.g,b):b.latar==='studio'?skrin(A,A.g,b):roda(A,A.g,b)}
// skrin gergasi: tiga petak terbuka setiap kali Raja kena, sampai seluruh game nampak
function skrin(A,g,b){const x=(b.a+10)*T,n=b.ks.length,w=11*T,h=6.2*T,X=x-w/2,Y=LANTAI-h-40;g.save();g.globalAlpha=.6;A.kotak(x-w*.32,LANTAI-60,26,64,2,'#24346f');A.kotak(x+w*.32-26,LANTAI-60,26,64,2,'#24346f');A.kotak(X-14,Y-14,w+28,h+28,20,'#2c3f8f');
 g.beginPath();g.rect(X,Y,w,h);g.clip();g.fillStyle='#3f86c0';g.fillRect(X,Y,w,h);g.fillStyle='#2c7a6a';g.beginPath();g.ellipse(X+w*.25,Y+h,w*.3,h*.42,0,0,7);g.ellipse(X+w*.8,Y+h,w*.32,h*.3,0,0,7);g.fill();g.fillStyle='#4fa85a';g.fillRect(X,Y+h*.84,w,h*.16);g.fillStyle='#e0b030';for(let i=0;i<4;i++){g.beginPath();g.arc(X+w*(.4+i*.09),Y+h*.42+(calm?0:Math.sin(A.S.t*3+i)*4),10,0,7);g.fill()}A.kotak(X+w*.16,Y+h*.66,44,48,14,'#17113b');A.kotak(X+w*.16+6,Y+h*.66+8,32,18,7,'#7dfbe6');
 const cw=w/n,ch=h/3;for(let i=0;i<n*3;i++){const c=i%n,r=i/n|0;if((c*2+r)%n<b.i)continue;g.globalAlpha=1;g.fillStyle=(c+r)%2?'#141f4e':'#101a40';g.fillRect(X+c*cw,Y+r*ch,cw+.6,ch+.6);g.globalAlpha=.35;for(let j=0;j<3;j++)A.kotak(X+c*cw+16+(j%2)*12,Y+r*ch+22+j*20,[52,34,44][(j+c)%3],7,3,['#ff6272','#ffc928','#38d39f','#5b8cff'][(i+j)%4])}g.restore()}
// ketuhar gergasi: api makin besar dan lampu tombol menyala setiap kali Raja kena
function dapur(A,g,b){const x=(b.a+10)*T,n=b.ks.length,w=9*T,h=6*T,y=LANTAI-h;g.save();g.globalAlpha=.5;A.kotak(x-50,-200,100,y+210,8,'#5a2410');A.kotak(x-w/2,y,w,h,[90,90,8,8],'#8a3a16');A.kotak(x-w/2+34,y+70,w-68,h-120,[60,60,14,14],'#1c0906');
 if(b.i){g.globalAlpha=.2+b.i*.05;A.kotak(x-w/2+44,y+80,w-88,h-140,[54,54,10,10],'#ff8a2b');g.globalAlpha=.6;for(let i=0;i<8;i++){const X=x-w/2+70+i*(w-140)/7,H=24+b.i*18+(calm?0:Math.sin(A.S.t*7+i*2)*9);g.fillStyle=i%2?'#ffe27a':'#ffb02e';g.beginPath();g.moveTo(X-18,LANTAI-58);g.quadraticCurveTo(X-16,LANTAI-58-H*.6,X,LANTAI-58-H);g.quadraticCurveTo(X+18,LANTAI-58-H*.6,X+18,LANTAI-58);g.fill()}}
 for(let i=0;i<n;i++){const X=x+(i-(n-1)/2)*66,y1=i<b.i;if(y1){g.globalAlpha=.3;g.fillStyle='#ffc928';g.beginPath();g.arc(X,y+38,28,0,7);g.fill()}g.globalAlpha=.7;g.fillStyle=y1?'#ffc928':'#3a140a';g.beginPath();g.arc(X,y+38,14,0,7);g.fill()}g.restore()}
// kem hutan: pondok penyiasat, tingkap dan tali lampu menyala sedikit demi sedikit
function kem(A,g,b){const x=(b.a+9.4)*T,w=8.4*T,h=4.2*T,n=b.ks.length*2,on=b.i*2;g.save();g.globalAlpha=.5;
 for(let i=0;i<7;i++)A.kotak(x-w/2,LANTAI-(i+1)*h/7,w,h/7-2,6,i%2?'#4a2c18':'#553420');g.fillStyle=on?'#8a2636':'#4a1c30';g.beginPath();g.moveTo(x-w/2-36,LANTAI-h);g.lineTo(x,LANTAI-h-2.6*T);g.lineTo(x+w/2+36,LANTAI-h);g.fill();
 A.kotak(x-34,LANTAI-128,68,128,8,'#2c190e');for(const[i,d]of[[0,-140],[1,140]]){const y=LANTAI-150;if(b.i>i*2){g.globalAlpha=.25;A.kotak(x+d-52,y-16,104,92,20,'#ffc928');g.globalAlpha=.6}A.kotak(x+d-36,y,72,60,8,b.i>i*2?'#ffd873':'#1c1430');g.globalAlpha=.5}
 g.strokeStyle='#0d0929';g.lineWidth=4;const X=i=>(b.a+1.6+i*15.4/(n-1))*T,Y=i=>1.7*T+Math.sin(i/(n-1)*Math.PI)*1.1*T;g.globalAlpha=.7;g.beginPath();for(let i=0;i<n;i++)g.lineTo(X(i),Y(i)-12);g.stroke();
 for(let i=0;i<n;i++){const y1=i<on;if(y1){g.globalAlpha=.28;g.fillStyle='#ffc928';g.beginPath();g.arc(X(i),Y(i),30,0,7);g.fill();g.globalAlpha=.85}else g.globalAlpha=.6;g.fillStyle=y1?['#ffc928','#ff8fc0','#7be06b','#5cc8ff'][i%4]:'#1d3a3a';g.beginPath();g.arc(X(i),Y(i),13,0,7);g.fill()}g.restore()}
function roda(A,g,b){const x=(b.a+10)*T,y=4.7*T,r=3.7*T,n=b.ks.length*2,on=b.i*2;
 g.save();g.globalAlpha=.5;g.strokeStyle='#0d0929';g.lineWidth=12;g.beginPath();g.moveTo(x-130,LANTAI);g.lineTo(x,y);g.lineTo(x+130,LANTAI);g.stroke();
 g.strokeStyle=on?'#8a6ae0':'#2f2368';g.lineWidth=7;g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.lineWidth=3;g.beginPath();g.arc(x,y,r*.72,0,7);g.stroke();
 for(let i=0;i<n;i++){const a=i/n*Math.PI*2+b.pusing-1.57,X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r,y1=i<on;g.strokeStyle=y1?'#c9b6ff':'#2f2368';g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();
  if(y1){g.globalAlpha=.3;g.fillStyle='#ffc928';g.beginPath();g.arc(X,Y,34,0,7);g.fill();g.globalAlpha=.6}A.kotak(X-17,Y-13,34,28,9,y1?['#ffc928','#ff8fc0','#7be06b','#5cc8ff','#ff8a2b'][i%5]:'#2a2062')}
 g.fillStyle=on?'#ffc928':'#3d3183';g.beginPath();g.arc(x,y,17,0,7);g.fill();g.restore()}
function depan(){const A=L(),g=A.g,S=A.S,b=S.bos,{VW,VH,cam}=A.pandang,top=A.GH-VH,k=b.ks.find(k=>!k.tidur),p=S.p;
 if(b.gelap>.02){const cx=p.x+p.w/2,cy=p.y+p.h/2,G=g.createRadialGradient(cx,cy,90,cx,cy,270);G.addColorStop(0,'rgba(6,3,26,0)');G.addColorStop(1,`rgba(6,3,26,${.86*b.gelap})`);g.fillStyle=G;g.fillRect(cam-40,top-40,VW+80,VH+80);
  // soalan dan suis kekal nampak dalam gelap
  k.lampu.forEach(A.pepejal);A.pepejal(k.pg);if(k.item&&!k.siap)k.item.forEach(A.huruf);S.musuh.forEach(A.pepijat);S.hati.forEach(h=>A.hati(h.x,h.y,15))}
 if(b.dinding.hilang===0){const x=b.dinding.x;A.kotak(x,top-10,b.dinding.w,LANTAI-top+10,4,'#241a56');g.fillStyle='#ff5c8a';for(let y=top;y<LANTAI;y+=36){g.globalAlpha=.55+.35*Math.sin(S.t*4+y);g.fillRect(x+6,y,b.dinding.w-12,14)}g.globalAlpha=1}
 for(const h of b.hujan){if(h.t>0){const u=1-Math.min(1,h.t);g.globalAlpha=.35+.35*Math.abs(Math.sin(S.t*12));g.fillStyle='#ff5c8a';g.beginPath();g.ellipse(h.x,LANTAI-3,10+u*22,6,0,0,7);g.fill();g.globalAlpha=.16;g.fillRect(h.x-14,top,28,LANTAI-top);g.globalAlpha=1}
  else{A.kotak(h.x-18,h.y-18,36,36,9,'#3b0f2e');A.kotak(h.x-15,h.y-15,30,30,7,'#ff5c8a');A.teks(h.c,h.x,h.y,25,'#fff')}}
 for(const o of b.ombak){g.strokeStyle='#fff6b0';g.lineWidth=5;g.lineJoin='round';for(let j=-1;j<2;j++){g.beginPath();for(let i=0;i<4;i++)g.lineTo(o.x+j*11+(i%2?8:-8)*Math.sin(S.t*30+i+j),LANTAI-2-i*11);g.stroke()}g.fillStyle='#ffc92855';g.beginPath();g.ellipse(o.x,LANTAI-12,30,22,0,0,7);g.fill()}
 if(S.raja.lari)return;
 if(b.mod==='ancang'&&b.serang==='hentak'){g.globalAlpha=.4+.4*Math.abs(Math.sin(S.t*14));g.fillStyle='#ff5c8a';g.beginPath();g.ellipse(b.sasar,LANTAI-4,56,10,0,0,7);g.fill();g.globalAlpha=1}
 // Raja: b.x tengah, b.y tapak kaki
 const pening=b.mod==='pening',sakit=b.mod==='sakit',perisai=!b.pecah&&!['tewas','sakit','pening'].includes(b.mod),z=1+b.marah*.06*Math.sin(S.t*38),gx=b.marah?Math.sin(S.t*55)*4:0;
 g.save();g.translate(b.x+gx,b.y);if(pening)g.rotate(Math.sin(S.t*5)*.13);if(sakit)g.rotate(Math.sin(S.t*20)*.2);g.scale(b.hala<0?z:-z,pening?.86:z);const im=A.raja;if(im.complete)g.drawImage(im,-62,-121,124,124);g.restore();
 if(perisai){const r=74+Math.sin(S.t*4)*2;g.globalAlpha=.16;g.fillStyle='#7df0ff';g.beginPath();g.arc(b.x,b.y-58,r,0,7);g.fill();g.globalAlpha=.9;g.strokeStyle='#7df0ff';g.lineWidth=4;g.setLineDash([26,9]);g.lineDashOffset=-S.t*40;g.stroke();g.setLineDash([]);g.globalAlpha=1}
 if(pening)for(let i=0;i<4;i++){const a=S.t*4+i*1.57;A.bintang(b.x+Math.cos(a)*48,b.y-118+Math.sin(a)*11,10,'#ffe27a')}
 // baki perisai di atas kepala
 if(b.mod!=='tunggu'&&b.mod!=='tewas'){const n=b.ks.length,y=b.y-(pening?146:148);for(let i=0;i<n;i++)A.kotak(b.x-n*11+i*22+2,y,18,10,4,i<n-b.i-(b.pecah&&!sakit?1:0)?'#7df0ff':'#00000070')}
 // pancaran cahaya dari suis
 if(b.kilat>0){const x=k.pg.x+20,y=LANTAI-110,u=Math.min(1,(.75-b.kilat)*5);g.globalAlpha=Math.min(1,b.kilat*2.5);g.lineCap='round';for(const[w,c]of[[30,'#ffc92866'],[14,'#ffe98a'],[5,'#fff']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(x+(b.x-x)*u,y+(b.y-58-y)*u);g.stroke()}g.globalAlpha=1}
 // anak panah kalau Raja pening tapi di luar skrin
 if(pening&&(b.x<cam+20||b.x>cam+VW-20)){const s=b.x<cam?-1:1,x=s<0?cam+34:cam+VW-34,y=7.2*T+Math.sin(S.t*8)*5;g.fillStyle='#ffc928';g.beginPath();g.moveTo(x+s*20,y);g.lineTo(x-s*12,y-20);g.lineTo(x-s*12,y+20);g.fill()}}
// masa menang: enjin ambil alih animasi Raja lari
function tamat(){const S=L().S,b=S.bos;S.raja.x=b.x;S.raja.y=b.y;Muzik.energy=1}
const aktif=S=>!!S?.bos&&S.bos.mod!=='tunggu';
return{baru,langkah,betul,semula,belakang,depan,tamat,aktif}})();
