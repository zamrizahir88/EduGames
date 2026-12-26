// Muzik asli EduGames: semua lagu ditulis sebagai corak not dan dimainkan terus oleh pelayar (tiada fail audio).
// Lagu: satu rentetan melodi setiap bar. "-" tahan not, "." senyap. Dram 16 langkah: k tendang, s snar, h hihat, d dung kompang, t tak kompang.
const Muzik=(()=>{
 const SEMI={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
 const midi=n=>{const m=/^([A-G])([#b]?)(\d)$/.exec(n);return SEMI[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12*(+m[3]+1)};
 const hz=m=>440*2**((m-69)/12);
 const CH={maj:[0,4,7,12],min:[0,3,7,12]};
 const chord=s=>{const min=s.endsWith('m'),r=min?s.slice(0,-1):s;return CH[min?'min':'maj'].map(x=>midi(r+'3')+x)};
 const SONGS={
  peta:{n:'Peta kembara',bpm:106,vol:.95,lead:'pluck',leadV:.2,bass:'soft',arp:4,arpV:.045,
   ch:'C Am F G C Am F G',
   mel:['E5 - G5 - E5 - D5 C5','C5 - A4 - E5 - - -','A4 - C5 - F5 - E5 C5','D5 - - - . . B4 D5','E5 - G5 - C6 - G5 E5','A5 - E5 - C5 - - -','A4 C5 F5 - A5 - F5 -','G5 - D5 - B4 - . .'],
   dr:['d..t..d.d..t..t.','d..t..d.d.tt..t.'],hat:'..h...h...h...h.'},
  aksiA:{n:'Larian Neon',bpm:150,vol:.8,lead:'saw',leadV:.13,bass:'drive',arp:2,arpV:.04,
   ch:'Am F G Em Am F G E F G Am Am F G E E',
   mel:['A4 C5 E5 - D5 C5 D5 E5','F5 - E5 D5 C5 - A4 C5','D5 - B4 D5 G5 - F5 D5','E5 - - - . B4 D5 E5','A5 - E5 C5 E5 D5 C5 A4','C5 - A4 C5 F5 - E5 F5','G5 - F5 D5 B4 - D5 F5','E5 - G#5 - B5 - . .',
    'A5 - - G5 F5 - E5 F5','G5 - - F5 D5 - B4 D5','E5 - C5 - A4 - C5 E5','A5 - - - . . A4 B4','C5 C5 . A4 C5 - F5 -','D5 D5 . B4 D5 - G5 -','E5 E5 . B4 E5 - G#5 -','B5 - G#5 - E5 - D5 B4'],
   dr:['k...s...k.k.s...','k...s...k.k.s...','k...s...k.k.s...','k...s..kk.k.s.ss'],hat:'h.hhh.hhh.hhh.hh',extra:'............t.t.'},
  aksiB:{n:'Kejar di Pasar Malam',bpm:138,vol:.84,lead:'reed',leadV:.15,bass:'bounce',arp:0,arpV:.05,
   ch:'Dm Dm Gm A Dm Bb A A Gm Gm Dm Dm Bb C A A',
   mel:['D5 . D5 E5 F5 - E5 D5','A5 - G5 F5 D5 - . .','Bb4 - D5 - G5 - F5 D5','E5 - C#5 - A4 - . .','D5 . D5 E5 F5 - G5 A5','Bb5 - A5 G5 F5 - D5 -','C#5 - E5 - G5 - E5 C#5','A4 - - - . A4 C#5 E5',
    'G5 - Bb5 A5 G5 - D5 -','G5 A5 Bb5 - D5 - . .','F5 - A5 G5 F5 - D5 -','F5 G5 A5 - A4 - . .','D5 - F5 - Bb5 - A5 F5','E5 - G5 - C6 - Bb5 G5','A5 - - G5 E5 - C#5 -','A4 . C#5 . E5 . A5 .'],
   dr:['k.....k.k.....k.','k.....k.k...k.k.'],hat:'h.h.h.h.h.h.h.h.',extra:'d.ttd.t.d.ttdtt.',stab:'....x.......x...'},
  kod:{n:'Pintu rahsia',bpm:92,vol:1.15,lead:'bell',leadV:.17,bass:'drone',arp:0,arpV:0,
   ch:'Em C Am B Em C Am B',
   mel:['E5 . . . B4 . . .','G4 . . . E5 . . .','C5 . . . A4 . E5 .','D#5 . . . F#5 . . .','G5 . . . E5 . . .','E5 . G5 . C5 . . .','A4 . C5 . E5 . . .','B4 . . . D#5 . . .'],
   dr:['k.......k.......'],hat:'h...h...h...h.h.',extra:'..........t.....'},
  bos:{n:'Raja Pepijat',bpm:150,vol:.74,lead:'saw',leadV:.13,bass:'drive',arp:2,arpV:.04,boss:true,
   ch:'Cm Cm Ab G Cm Cm Fm G',
   mel:['C5 C5 . Eb5 C5 . G4 Bb4','C5 - Eb5 - G5 - F#5 G5','Ab5 - G5 Eb5 C5 - Eb5 -','B4 - D5 - G5 - . .','C5 C5 . Eb5 G5 - Eb5 C5','C6 - Bb5 G5 Eb5 - G5 -','F5 - Ab5 - C6 - Ab5 F5','G5 - - - B4 D5 F5 B5'],
   dr:['k.k.s..kk.k.s..k','k.k.s..kk.k.s.ss'],hat:'h.hhh.hhh.hhh.hh',extra:'d...d.t.d...d.t.'},
  belajar:{n:'Lampu malam',bpm:70,vol:.8,lead:'pluck',leadV:.13,bass:'soft',arp:4,arpV:.022,
   ch:'C Am F G C Em F G Am Em F C Dm Am F G',
   mel:['E5 - - - G5 - - -','. . E5 - C5 - - -','A4 - - - C5 - F5 -','D5 - - - . . . .','G5 - - - E5 - - -','. . B4 - G4 - - -','C5 - - - A4 - C5 -','B4 - - - . . . .',
    'C5 - - - E5 - - -','. . D5 - B4 - - -','A4 - C5 - F5 - - -','E5 - - - . . . .','D5 - - - F5 - - -','. . E5 - C5 - - -','A4 - - - C5 - - -','D5 - - - . . . .'],
   dr:['................'],hat:'................'},
  menang:{n:'Menang',bpm:150,vol:.9,once:true,lead:'pluck',leadV:.24,bass:'soft',arp:2,arpV:.06,ch:'C F G C',mel:['C5 E5 G5 C6 - G5 C6 -','A5 - F5 A5 C6 - A5 -','B5 - G5 B5 D6 - - -','C6 - - - - - - -'],dr:['k...s...k...s.ss','k...s...k...s.ss','k...s...k.s.ssss','k...............'],hat:'h.h.h.h.h.h.h.h.',end:3},
  kalah:{n:'Cuba lagi',bpm:112,vol:.95,once:true,lead:'pluck',leadV:.2,bass:'soft',arp:0,arpV:0,ch:'Am Dm E Am',mel:['E5 - D5 - C5 - B4 -','D5 - C5 - A4 - F4 -','G#4 - B4 - E4 - - -','A4 - - - - - - -'],dr:['d.......d.......','d.......d.......','d...t...t.......','d...............'],hat:'................',end:3}};
 // kira not melodi sekali sahaja: [langkah mula, nada, panjang dalam langkah]
 for(const s of Object.values(SONGS)){s.ch=s.ch.split(' ').map(chord);s.bars=s.ch.length;s.notes=s.mel.map(b=>{const t=b.split(' '),q=16/t.length,o={};t.forEach((x,i)=>{if(x==='.'||x==='-')return;let l=1;while(t[i+l]==='-')l++;o[i*q]=[midi(x),l*q]});return o})}

 let noiseMap=new WeakMap();
 const noise=c=>{if(!noiseMap.has(c)){const b=c.createBuffer(1,c.sampleRate,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;noiseMap.set(c,b)}return noiseMap.get(c)};
 const env=(c,out,t,v,a,len,rel=.05)=>{const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,t+Math.max(a,len));g.gain.exponentialRampToValueAtTime(.0005,t+Math.max(a,len)+rel);g.connect(out);return g};
 const osc=(c,out,type,f,t,end,det=0)=>{const o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);o.detune.value=det;o.connect(out);o.start(t);o.stop(end+.06);return o};
 const lp=(c,out,f,q=.7)=>{const x=c.createBiquadFilter();x.type='lowpass';x.frequency.value=f;x.Q.value=q;x.connect(out);return x};
 const LEAD={
  pluck(c,o,f,t,l,v){const g=env(c,o,t,v,.004,.02,Math.max(.35,l));osc(c,g,'triangle',f,t,t+.5+l);const h=env(c,o,t,v*.22,.003,.01,.12);osc(c,h,'sine',f*4,t,t+.2)},
  saw(c,o,f,t,l,v){const g=env(c,lp(c,o,3600),t,v,.008,l*.85,.07);osc(c,g,'sawtooth',f,t,t+l+.1,-7);osc(c,g,'square',f,t,t+l+.1,7);const s=env(c,o,t,v*.35,.008,l*.7,.07);osc(c,s,'triangle',f/2,t,t+l+.1)},
  reed(c,o,f,t,l,v){const g=env(c,lp(c,o,2700,2.5),t,v,.018,l*.85,.06),a=osc(c,g,'square',f*.985,t,t+l+.1);a.frequency.linearRampToValueAtTime(f,t+.045);if(l>.3){const m=c.createOscillator(),mg=c.createGain();m.frequency.value=6;mg.gain.value=f*.012;m.connect(mg).connect(a.frequency);m.start(t+.15);m.stop(t+l+.15)}osc(c,g,'sawtooth',f,t,t+l+.1,5)},
  bell(c,o,f,t,l,v){for(const[k,a,r]of[[1,1,1.5],[2.76,.3,.7],[5.4,.12,.3]]){const g=env(c,o,t,v*a,.003,.01,r);osc(c,g,'sine',f*k,t,t+r)}}};
 const bass=(c,o,m,t,l,v,f=520)=>{const g=env(c,lp(c,o,f,4),t,v,.006,l*.8,.05);osc(c,g,'sawtooth',hz(m),t,t+l+.1);const s=env(c,o,t,v*.8,.006,l*.8,.05);osc(c,s,'sine',hz(m),t,t+l+.1)};
 const hit=(c,o,t,v,len,type,f)=>{const n=c.createBufferSource(),b=c.createBiquadFilter();n.buffer=noise(c);b.type=type;b.frequency.value=f;n.connect(b).connect(env(c,o,t,v,.001,.002,len));n.start(t,Math.random()*.5);n.stop(t+len+.05)};
 const DR={
  k(c,o,t){const g=env(c,o,t,.6,.002,.03,.17),x=osc(c,g,'sine',150,t,t+.25);x.frequency.exponentialRampToValueAtTime(44,t+.11)},
  s(c,o,t){hit(c,o,t,.26,.13,'highpass',1500);osc(c,env(c,o,t,.2,.001,.01,.08),'triangle',190,t,t+.12)},
  h(c,o,t,a){hit(c,o,t,a?.085:.05,.035,'highpass',8000)},
  d(c,o,t){const g=env(c,o,t,.42,.002,.03,.2),x=osc(c,g,'sine',185,t,t+.28);x.frequency.exponentialRampToValueAtTime(105,t+.1);hit(c,o,t,.08,.03,'bandpass',900)},
  t(c,o,t){hit(c,o,t,.3,.045,'bandpass',2100);osc(c,env(c,o,t,.13,.001,.008,.05),'triangle',430,t,t+.08)}};
 // satu langkah (1/16 bar). e = tenaga bos 0..1 (0 = hampir kalah, muzik paling sengit)
 function step(c,o,s,n,t,q,e=1){const bar=Math.floor(n/16)%s.bars,k=n%16,ch=s.ch[bar],root=ch[0]-12,ending=s.end===bar;
  const m=s.notes[bar][k];if(m){LEAD[s.lead](c,o,hz(m[0]),t,m[1]*q,s.leadV);if(s.boss&&e<.35)LEAD.saw(c,o,hz(m[0]+12),t,m[1]*q,s.leadV*.35)}
  if(ending){if(!k){bass(c,o,root,t,q*6,.2);ch.forEach(x=>LEAD.pluck(c,o,hz(x+12),t,.6,.09))}}
  else{
   if(s.bass==='drive'&&k%2===0)bass(c,o,root+(k%8===6?12:k===12?7:0),t,q*1.8,.2,600);
   if(s.bass==='bounce'&&'0 3 6 8 11 14'.split(' ').includes(''+k))bass(c,o,root+[0,0,0,12,0,0,7,0,0,0,0,12,0,0,7,0][k],t,q*2.2,.24,560);
   if(s.bass==='soft'&&(k===0||k===6||k===8||k===14))bass(c,o,root+(k===8?7:0),t,q*(k%8?1.6:4),.17,340);
   if(s.bass==='drone'&&(k===0||k===8))bass(c,o,root,t,q*7,.17,260);
   if(s.arp&&k%s.arp===0){const i=[0,1,2,3,2,1,2,3][(n/s.arp)%8|0],g=env(c,lp(c,o,2400),t,s.arpV,.003,.02,.13);osc(c,g,'square',hz(ch[i]+12),t,t+.2)}
   if(s.stab?.[k]==='x')ch.slice(0,3).forEach(x=>{const g=env(c,lp(c,o,2200),t,.05,.004,.05,.09);osc(c,g,'sawtooth',hz(x+12),t,t+.2)})}
  const d=s.dr[bar%s.dr.length][k];if(DR[d])DR[d](c,o,t);
  if(!ending&&s.hat[k]==='h')DR.h(c,o,t,k%4===0);
  const x=s.extra?.[k];if(DR[x]&&(!s.boss||e<.7))DR[x](c,o,t);
  if(s.boss&&e<.35&&k%4===2)DR.t(c,o,t)}
 // out = paras akhir supaya semua lagu sama kuat dan tak pecah
 const OUT={peta:.95,belajar:.6,aksiA:.9,aksiB:.74,kod:.76,bos:.84,menang:.88,kalah:.95};
 const chain=(c,id)=>{const g=c.createGain(),z=c.createDynamicsCompressor(),o=c.createGain();g.gain.value=SONGS[id].vol;o.gain.value=OUT[id];z.threshold.value=-14;z.ratio.value=5;z.attack.value=.004;z.release.value=.16;g.connect(z).connect(o);return[g,o]};

 let ctx,cur=null,timer,n=0,next=0,bus,an,master,volume=.7,energy=1,onStop=null,marks=[],qt;
 const tempo=s=>s.boss?s.bpm+(1-energy)*38:s.bpm;
 function start(){if(!ctx){ctx=new AudioContext();master=ctx.createGain();master.gain.value=volume;an=ctx.createAnalyser();an.fftSize=256;master.connect(an);an.connect(ctx.destination)}ctx.resume()}
 function stop(fade=.25){clearInterval(timer);if(bus){const b=bus;b.gain.cancelScheduledValues(ctx.currentTime);b.gain.setTargetAtTime(0,ctx.currentTime,fade/3);setTimeout(()=>b.disconnect(),fade*1000+300);bus=null}cur=null;marks=[]}
 function play(id,done){start();if(cur===id&&!SONGS[id].once)return;stop();cur=id;onStop=done;const s=SONGS[id],[g,z]=chain(ctx,id);bus=ctx.createGain();z.connect(bus);bus.connect(master);n=0;next=ctx.currentTime+.08;
  const tick=()=>{if(cur!==id)return;while(next<ctx.currentTime+.14){const q=60/tempo(s)/4;if(s.once&&n>=s.bars*16){clearInterval(timer);setTimeout(()=>{if(cur===id){stop();onStop?.()}},500);return}step(ctx,g,s,n,next,q,energy);marks.push([next,n]);next+=q;n++}};
  tick();timer=setInterval(tick,30)}
 document.addEventListener('visibilitychange',()=>{if(ctx)document.hidden?ctx.suspend():ctx.resume()});
 return{SONGS,play,stop,get now(){return cur},get playing(){return cur},
  set volume(v){volume=v;if(master)master.gain.setTargetAtTime(v,ctx.currentTime,.03)},get volume(){return volume},
  set energy(v){energy=v},
  // senyap sekejap bila pelajaran mainkan bunyi sendiri
  senyap(sec){if(!bus)return;const b=bus;clearTimeout(qt);b.gain.setTargetAtTime(0,ctx.currentTime,.03);qt=setTimeout(()=>bus===b&&b.gain.setTargetAtTime(1,ctx.currentTime,.4),sec*1000)},
  duck(on){if(bus)bus.gain.setTargetAtTime(on?.3:1,ctx.currentTime,.1)},
  beat(){if(!ctx||!cur)return-1;let b=-1;while(marks.length&&marks[0][0]<=ctx.currentTime)b=marks.shift()[1];return b},
  sfx(...f){start();f.forEach((x,i)=>LEAD.pluck(ctx,master,x,ctx.currentTime+i*.07,.05,.16))},
  async render(id,bars,e=1){const s=SONGS[id],q=60/s.bpm/4,N=(bars??s.bars)*16,c=new OfflineAudioContext(1,Math.ceil((N*q+1)*44100),44100),[g,z]=chain(c,id);z.connect(c.destination);for(let i=0;i<N;i++)step(c,g,s,i,i*q+.02,q,e);return(await c.startRendering()).getChannelData(0)}}
})();
