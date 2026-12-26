// Level Mentol jadi nombor (2.1.2). Nombor dipilih rawak setiap kali main
LARIAN['2.1.2']={
 kisah:'<h2>Larian Kelip: Gerai Mentol</h2><p>Raja Pepijat dah padamkan lampu pasar malam. Pukul lampu dari bawah untuk buat nombor pada pagar, dan sampai ke <b>suis utama</b>.</p>',
 ingat:'<b>Ingat ni:</b> nilai lampu dari kanan ialah 1, 2, 4, 8. Campurkan nilai lampu yang menyala, itulah nombornya.',
 bina(A){
  const satu=a=>A.acak(a)[0],pilihan=n=>A.acak([n,...A.acak([n^1,n^2,n^4,n^8].filter(x=>x>0)).slice(0,2)]),corak=satu(['1001','0110','1010','0101']);
  A.mula(1.5);A.hujung(153);
  // 1. belajar bergerak
  A.tanah(-4,17);A.hias('gerai',5);A.hias('tiang',8.5);A.papan(3.4,4.6,'Kumpul cahaya','sepanjang jalan');A.baris(5.5,8,3);A.cip(9,11,8);A.cip(11,13,7);A.lengkung(9.6,6.6,4,.9,.6);A.hias('gerai',15,{c:1});A.lengkung(16.6,7,5,.9,1.4);
  A.tanah(20.2,46);A.papan(23.2,4.6,'Lompat dan pukul','lampu dari bawah');
  A.lampu({dari:22,hingga:35.6,nilai:[4,2,1],di:[[26,5],[28.4,5],[30.8,5]],pagar:35,sasar:satu([3,5,6])});A.hias('tiang',25,{w:330});
  // 2. pepijat, terbang, corak rahsia
  A.cek(37);A.pepijat(42,38.5,45.5);A.terbang(44,5.6,39,45.5);A.hias('poster',41,{kod:corak});A.baris(43.4,8,2);
  A.para(47.4,7.6,2);A.para(50.6,6.4,2);A.cahaya([48.4,6.8],[51.6,5.6]);A.papan(44.6,2.6,'Tahan butang','lompat untuk','terbang');
  A.lengkung(53.4,6.6,6,.85,.4);
  A.tanah(59,88);A.hias('gerai',61,{c:2});A.pepijat(71,69.6,72.9);
  A.lampu({jenis:'corak',dari:60,hingga:70,corak,di:[[62.6,5],[64.4,5],[66.2,5],[68,5]]});
  A.hati(71,8);A.cip(73,75.2,8);A.para(80,7,2.2);
  A.lampu({dari:71.6,hingga:84.6,nilai:[8,4,2,1],di:[[73.4,4],[75.9,5],[77.9,5],[80.5,3]],pagar:84,sasar:satu([9,10,11,12,13])});A.hias('tiang',72.4,{w:420});A.baris(76,8,3);
  // 3. baca lampu, pijak nombor
  A.cek(86);const n1=satu([5,6,9,10]),n2=satu([7,11,13,14]);
  A.jaring(88,98.4);A.baca({dari:85.6,hingga:100.6,betul:n1,pilih:pilihan(n1),di:[[89.2,8],[92.3,7.6],[95.4,8]],pagar:100.4,papar:93.3,tunjuk:true});A.tanah(98.4,103);A.cahaya([90.2,6.9],[93.3,6.5],[96.4,6.9]);A.cek(102);
  A.jaring(103,113.4);A.baca({dari:101.6,hingga:115.6,betul:n2,pilih:pilihan(n2),di:[[104.2,8],[107.3,7],[110.4,8]],pagar:115.4,papar:108.3,tunjuk:false});A.tanah(113.4,119);A.cahaya([105.2,6.9],[108.3,5.9],[111.4,6.9]);
  // 4. para bergerak dan suis utama
  A.cek(117);A.para(119.6,8,2.2,{ke:[122.6,7]});A.para(124.6,6.4,2.2,{ke:[127.4,7.6],fasa:2});A.cahaya([121,6.4],[123,5.6],[126,5],[128.4,5.8]);
  A.tanah(130.2,157);A.hati(131.6,8);A.hias('gerai',133.4,{c:1});A.pepijat(144,140.5,147.8);
  const r=A.acak([6,7,9,10,11,12,13,14]).slice(0,3);
  A.lampu({dari:131,hingga:149,nilai:[8,4,2,1],di:[[133.4,5],[135.3,5],[137.2,5],[139.1,5]],pagar:148,akhir:true,medan:140.5,sasar:r[0],pusingan:r.slice(1)});A.hias('tiang',133.8,{w:420});A.hias('menara',153,{y:5});A.raja(153,5);A.baris(132.6,8,2)}};
