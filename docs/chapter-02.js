'use strict'
// Alat gambar dan angka yang dipakai semua kegiatan Bab 2.
const teks=(x,y,s,o='')=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" ${o}>${s}</text>`
const tengah='text-anchor="middle"',kanan='text-anchor="end"'
const garis=(x1,y1,x2,y2,o='stroke="var(--edge)"')=>`<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" ${o}/>`
const kotak=(x,y,w,h,o)=>`<rect x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" width="${Math.max(0,w).toFixed(1)}" height="${Math.max(0,h).toFixed(1)}" ${o}/>`
// Titik penuh berarti ujungnya ikut. Titik kosong berarti ujungnya tidak ikut.
const titik=(x,y,ikut=true,c='var(--accent)',r=4.5)=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" fill="${ikut?c:'#fff'}" stroke="${c}" stroke-width="2"/>`
const tanda=(x,y)=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="6.5" fill="var(--gold)" stroke="var(--contrast)" stroke-width="2"/>`
const skala=(a,b,p,q)=>v=>p+(v-a)/(b-a)*(q-p)
const undian=benih=>{let s=benih;return ()=>((s=s*16807%2147483647)/2147483647)}
const faktorial=n=>n<2?1:n*faktorial(n-1)
const pilih=(n,r)=>{if(r<0||r>n)return 0;let c=1;for(let k=1;k<=Math.min(r,n-r);k++)c=c*(n-k+1)/k;return c}
const fpb=(a,b)=>b?fpb(b,a%b):a
const pecahan=(a,b)=>{const d=fpb(Math.abs(a),b)||1;return b/d===1?String(a/d):number(a/d)+'/'+number(b/d)}
const daftar=a=>a.length?a.length===1?a[0]:a.slice(0,-1).join(', ')+(a.length>2?',':'')+' dan '+a.at(-1):'tidak ada'
const himpunan=a=>a.length?'{'+a.join(', ')+'}':'∅'
// Peluang p dengan sisa q = 1 − p. Sisa dihitung terpisah supaya nilai hampir 0 atau hampir 1 tidak tertulis sebagai 0 atau 1.
const peluang=(p,q=1-p,d=4)=>p>0&&p<.5*10**-d?'<'+number(10**-d,d):q>0&&q<.5*10**-d?'>'+number(1-10**-d,d):number(p,d)
const kira=(...a)=>{const s=peluang(...a);return /^[<>]/.test(s)?esc(s[0])+' '+s.slice(1):'≈ '+s}
const lisan=(...a)=>peluang(...a).replace('<','kurang dari ').replace('>','lebih dari ')
const atas=n=>String(n).replace(/[-\d]/g,d=>d==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[d])
const bawah=n=>String(n).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d])
// Bentuk ilmiah untuk angka yang sangat kecil atau sangat besar.
const ilmiah=(x,d=2)=>{if(x===0)return '0';let e=Math.floor(Math.log10(Math.abs(x))),m=x/10**e;if(Math.abs(+m.toFixed(d))>=10){m/=10;e++}return number(m,d)+' × 10'+atas(e)}
const angka=(x,d=4)=>x!==0&&(Math.abs(x)<.5*10**-d||Math.abs(x)>=1e7)?ilmiah(x):number(x,d)
const nol=x=>Math.abs(x)<1e-9?0:x
const kunci=items=>`<div class="kunci">${items.map(([t,c])=>`<span><i style="background:${c}"></i>${t}</span>`).join('')}</div>`
// Bidang gambar: sumbu mendatar a..b, sumbu tegak min..m. Judul sumbu tegak ditulis di atas gambar.
const bidang=(a,b,m,{tx=[],ty=[],lab='',kiri=40,h=190,min=0,puncak=12,fx=number,fy=number}={})=>{
  const X=skala(a,b,kiri,300),Y=skala(min,m,h-40,puncak),d=Y(min)
  return {X,Y,h,d,latar:ty.map(v=>garis(kiri-4,Y(v),300,Y(v),'stroke="var(--line)"')+teks(kiri-8,Y(v)+5,fy(v),kanan+' font-size="13"')).join(''),
    sumbu:garis(kiri,Y(0),300,Y(0),'stroke="var(--ink)"')+tx.map(v=>garis(X(v),d,X(v),d+5,'stroke="var(--ink)"')+teks(Math.min(X(v),310-fx(v).length*3.7),d+20,fx(v),tengah+' font-size="13"')).join('')+(lab?teks((kiri+300)/2,h-4,lab,tengah+' font-size="13" class="q"'):'')}
}
const jalur=(f,X,Y,a,b,n=120,maks=Infinity)=>seq(n+1,i=>{const t=a+(b-a)*i/n;return X(t).toFixed(1)+' '+Y(Math.min(maks,f(t))).toFixed(1)}).join('L')
const kurva=(f,X,Y,a,b,o='stroke="var(--accent)" stroke-width="3"',n=120,maks=Infinity)=>`<path d="M${jalur(f,X,Y,a,b,n,maks)}" fill="none" stroke-linejoin="round" ${o}/>`
const luasan=(f,X,Y,a,b,o='fill="var(--gold)" stroke="var(--contrast)" stroke-width="1.5"',n=80,maks=Infinity)=>b>a?`<path d="M${X(a).toFixed(1)} ${Y(0).toFixed(1)}L${jalur(f,X,Y,a,b,n,maks)}L${X(b).toFixed(1)} ${Y(0).toFixed(1)}Z" ${o}/>`:''
const EMAS='fill="var(--gold)" stroke="var(--contrast)" stroke-width="1.5"',UNGU='fill="var(--selected)" stroke="var(--accent)"'
const gauss=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)
// P(|Z| ≤ a) untuk normal standar, dari deret yang konvergen cepat.
const pusat=a=>{let s=a,t=a;for(let k=3;k<400&&t>1e-18;k+=2){t*=a*a/k;s+=t}return Math.min(1,2*gauss(a)*s)}
const binom=(n,p,k)=>k<0||k>n?0:pilih(n,k)*p**k*(1-p)**(n-k)
const DADU=[1,2,3,4,5,6]
const OLAH=[['Jarak ke angka 3',x=>Math.abs(x-3)],['Genap 1, ganjil 0',x=>x%2?0:1],['Sisi di bawah dadu',x=>7-x]]
// Titik tempat fungsi turun f memotong tinggi m. Kurva digambar mulai dari sana, bukan diratakan di tepi gambar.
const potongTurun=(f,m,a,b)=>{for(let i=0;i<60;i++){const c=(a+b)/2;if(f(c)>m)a=c;else b=c}return b}
// Batas sumbu yang enak dibaca.
const rapih=v=>{const p=10**Math.floor(Math.log10(v));return p*[1,2,3,4,6,8,10].find(k=>k*p>=v-1e-12)}
// Sampul Bab 2: jarak menjadi ongkos, lalu rata-ratanya.
labs.ongkos=root=>{
  root.innerHTML='<div class="kicker">10 pesanan · Setiap kotak satu pesanan</div><div role="status" aria-atomic="true"></div><div class="btns"><button type="button" class="go"></button></div>'
  const D=[1,1,1,1,1,2,2,2,4,4],g=x=>x<=2?10:10+5*(x-2),next=$('button',root)
  const isi=[['5 × 1 km, 3 × 2 km, 2 × 4 km','Jaraknya berbeda. Tekan tombol untuk menulis ongkosnya.','Ubah jarak menjadi ongkos'],['8 dari 10 · 80%','Jarak 1 km dan 2 km sama-sama Rp10 ribu, jadi peluangnya bergabung: 5/10 + 3/10.','Hitung rata-rata ongkosnya'],['Rata-rata Rp12 ribu','(8 × 10 + 2 × 20) ÷ 10 = 12. Jarak rata-ratanya 1,9 km, dan ongkos untuk 1,9 km hanya Rp10 ribu.','Kembali ke jarak']]
  function show(k){
    const s=D.map((x,i)=>{const a=6+60*(i%5),b=8+58*Math.floor(i/5),mahal=x===4;return kotak(a,b,54,48,`rx="8" fill="${mahal?'var(--gold)':'var(--tint)'}" stroke="${mahal?'var(--contrast)':'var(--accent)'}" stroke-width="${mahal?2.5:1.5}"`)+(k?teks(a+27,b+22,'Rp'+g(x),tengah+' font-size="14" font-weight="650"')+teks(a+27,b+38,'ribu',tengah+' font-size="13"'):teks(a+27,b+29,x+' km',tengah+' font-size="14" font-weight="650"'))}).join('')
    $('[role=status]',root).innerHTML=svg(306,122,s,k?'Ongkos 10 pesanan: delapan Rp10 ribu dan dua Rp20 ribu':'Jarak 10 pesanan: lima 1 km, tiga 2 km, dan dua 4 km')+`<div class="tally3"><b>${isi[k][0]}</b><small>${isi[k][1]}</small></div>`
    next.textContent=isi[k][2];next.onclick=()=>show((k+1)%3)
  }
  show(0)
}
// §2.1 Transformasi peubah acak
define('tebak','2.1',0,'tebak','Benar dan salah','Atur soal, peluang, dan y.',[
  [{n:4,p:25,y:1},'Tepat satu salah','Satu salah dari empat soal berarti tiga benar. Peluang X = 3 adalah 12/256, sekitar 4,7%. Itu juga peluang Y = 1.','Tanyakan dua salah'],
  [{n:4,p:25,y:2},'Tepat dua salah','Dua salah berarti dua benar. Batang yang dipakai pindah ke X = 2, peluangnya sekitar 21,1%.','Tanyakan semuanya salah'],
  [{n:4,p:25,y:4},'Keempatnya salah','Empat salah berarti tidak ada yang benar. Peluang X = 0 sekitar 31,6%.','Buat semua jawaban pasti benar'],
  [{n:4,p:100,y:0},'Kalau setiap jawaban pasti benar','X selalu 4, jadi Y selalu 0. Tekan “Atur sendiri” untuk mencoba jumlah soal dan peluang lain.']
],()=>[range('n','Jumlah soal n',1,8,4)+range('p','Peluang benar tiap soal',0,100,25,'%',5)+range('y','Jumlah salah y',0,8,1),({n,p,y})=>{
  const t=p/100,x=n-y,ada=y<=n,P=ada?binom(n,t,x):0,L=262/(n+1),maks=Math.max(...seq(n+1,k=>binom(n,t,k)))
  const baris=(f,pilihan,judul,dy,warna)=>{const Y=skala(0,maks,dy+92,dy+24);return teks(36,dy+15,judul,'font-size="14" font-weight="650"')+garis(36,dy+92,304,dy+92,'stroke="var(--ink)"')+seq(n+1,k=>{const on=ada&&k===pilihan,c=39+L*(k+.5);return kotak(c-Math.min(13,L*.38),Y(f(k)),Math.min(26,L*.76),dy+92-Y(f(k)),on?EMAS:warna)+teks(c,dy+108,k,tengah+` font-size="13"${on?' font-weight="700"':''}`)}).join('')}
  const g=svg(312,246,baris(k=>binom(n,t,k),x,'X, jumlah benar',0,UNGU)+baris(k=>binom(n,1-t,k),y,'Y, jumlah salah',126,UNGU),ada?`Dua grafik batang. X = ${x} dan Y = ${y} mempunyai peluang yang sama, ${lisan(P)}.`:`Y = ${y} tidak mungkin karena hanya ada ${n} soal.`)
  return [hint('Tinggi batang adalah peluang. Kedua grafik memakai skala yang sama.')+g+metrics([`P(Y = ${y})`,pct(P)],['Jumlah benar',ada?x:'–']),
    ada?`Y = ${y} hanya terjadi kalau X = ${n} − ${y} = ${x}. Peluangnya ${kira(P)}. Grafik Y adalah grafik X yang dibalik.`:`Hanya ada ${n} soal, jadi tidak mungkin ${y} jawaban salah. Nilai ini tidak punya asal, dan peluangnya 0.`]
}])

define('asal','2.1',0,'asal','Dari x ke y','Pilih aturan dan y.',[
  [{g:0,y:1},'Dua sisi menuju 1','Jarak dari 2 ke 3 adalah 1, dan jarak dari 4 ke 3 juga 1. Jadi P(Y = 1) = 1/6 + 1/6 = 2/6.','Cari asal nilai 3'],
  [{g:0,y:3},'Hanya satu sisi menuju 3','Cuma sisi 6 yang berjarak 3. Peluangnya 1/6.','Cari asal nilai 5'],
  [{g:0,y:5},'Tidak ada yang menuju 5','Himpunan asalnya kosong, jadi peluangnya 0.','Ganti aturannya'],
  [{g:1,y:1},'Tiga sisi menuju 1','Sisi 2, 4, dan 6 genap. Peluangnya 3/6. Tekan “Atur sendiri” untuk mencoba aturan ketiga.']
],()=>[pick('g','Aturan',OLAH.map(x=>x[0]),0)+range('y','Nilai y',0,6,1),({g,y})=>{
  const f=OLAH[+g][1],asal=DADU.filter(x=>f(x)===y),Yx=x=>34+(x-1)*36,Yy=v=>22+v*33
  const isi=teks(64,13,'x, sisi dadu',tengah+' font-size="13" class="q"')+teks(248,13,'y',tengah+' font-size="13" class="q"')
    +DADU.map(x=>{const on=f(x)===y;return garis(84,Yx(x),230,Yy(f(x))+10,on?'stroke="var(--contrast)" stroke-width="3.5"':'stroke="var(--muted)" stroke-width="1.3"')}).join('')
    +DADU.map(x=>{const on=f(x)===y;return kotak(46,Yx(x)-15,36,30,(on?EMAS:UNGU)+' rx="6"')+teks(64,Yx(x)+5,x,tengah+' font-size="15" font-weight="650"')}).join('')
    +seq(7,v=>{const on=v===y,ada=DADU.some(x=>f(x)===v);return `<circle cx="248" cy="${Yy(v)+10}" r="14" ${on?EMAS:ada?UNGU:'fill="#fff" stroke="var(--muted)" stroke-dasharray="3 3"'}/>`+teks(248,Yy(v)+15,v,tengah+' font-size="15" font-weight="650"')}).join('')
  return [svg(312,248,isi,`Panah dari sisi dadu ke nilai y. Asal nilai ${y}: ${himpunan(asal)}.`)+metrics(['Himpunan asal',himpunan(asal)],[`P(Y = ${y})`,asal.length+'/6']),
    asal.length?`${asal.length===1?'Hanya sisi':'Sisi'} ${daftar(asal.map(String))} yang menghasilkan ${y}. ${asal.length>1?'Setiap sisi membawa 1/6, jadi jumlahnya '+asal.length+'/6.':'Peluangnya 1/6.'}`:`Tidak ada sisi yang menghasilkan ${y}. Lingkaran putus-putus menandai nilai tanpa asal.`]
}])

define('sinus','2.1',0,'sinus','Dua bukit sin²','Geser ambang y.',[
  [{y:.5},'Ambang setengah','Garis emas menutup separuh panjang sumbu. Jadi P(Y ≤ 0,5) = 1/2.','Turunkan ke 0,25'],
  [{y:.25},'Ambang seperempat','Sin² bernilai 1/4 kalau sinusnya 1/2 atau −1/2. Panjang garis emas 1/3 dari seluruh sumbu, bukan 1/4.','Naikkan sampai puncak'],
  [{y:1},'Ambang di puncak','Semua nilai sin² paling besar 1, jadi peluangnya 1.','Turunkan ke bawah nol'],
  [{y:-.1},'Ambang negatif','Kuadrat tidak pernah negatif. Tidak ada x yang memenuhi, jadi peluangnya 0. Tekan “Atur sendiri” untuk menggeser ambang sendiri.']
],()=>[range('y','Ambang y',-.1,1.1,.5,'',.05),({y})=>{
  const v=nol(y),T=2*Math.PI,{X,Y,latar,sumbu,d}=bidang(0,T,1.12,{ty:[0,.5,1],lab:'x, dipilih seragam dari 0 sampai 2π',h:236,min:-.06})
  const a=v<=0?0:v>=1?Math.PI/2:Math.asin(Math.sqrt(v)),F=2*a/Math.PI,f=x=>Math.sin(x)**2,dalam=v>0&&v<1
  const r=v<0?[]:v>=1?[[0,T]]:v===0?[]:[[0,a],[Math.PI-a,Math.PI+a],[T-a,T]],akar=dalam?[a,Math.PI-a,Math.PI+a,T-a]:[]
  const isi=latar+r.map(([p,q])=>kotak(X(p),Y(v>1?1:v),X(q)-X(p),Y(0)-Y(v>1?1:v),'fill="var(--sand)"')).join('')+garis(X(0),Y(0),X(T),Y(0),'stroke="var(--ink)"')+kurva(f,X,Y,0,T)+garis(X(0),Y(v),X(T),Y(v),'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="6 4"')
    +r.map(([p,q])=>garis(X(p),Y(0),X(q),Y(0),'stroke="var(--contrast)" stroke-width="7"')).join('')+akar.map((x,i)=>garis(X(x),Y(0),X(x),Y(v),'stroke="var(--contrast)" stroke-dasharray="2 3"')+titik(X(x),Y(v),true,'var(--contrast)',4)+teks(X(x),d+9,'x'+bawah(i+1),tengah+' font-size="12.5" class="k"')).join('')
    +[[0,'0'],[Math.PI,'π'],[T,'2π']].map(([x,s])=>garis(X(x),Y(0),X(x),Y(0)+5,'stroke="var(--ink)"')+teks(X(x),d+27,s,tengah+' font-size="13"')).join('')+teks(170,243,'x, dipilih seragam dari 0 sampai 2π',tengah+' font-size="13" class="q"')
  return [hint('Sumbu tegak: sin²(x). Garis putus-putus adalah ambang y.')+svg(312,248,isi,`Grafik sin² dengan dua bukit. Ambang ${number(v,2)}. Bagian x yang memenuhi: ${pct(F,1)} dari seluruh panjang.`)+metrics([`P(Y ≤ ${number(v,2)})`,number(F,4)],['Kepadatan di y',v<0||v>1?'0':dalam?number(1/(Math.PI*Math.sqrt(v*(1-v))),4):'–']),
    v<0?'Ambang negatif tidak mencakup apa pun, karena kuadrat tidak pernah negatif.':v>1?'Ambangnya melewati puncak, jadi semua x ikut.':v===0?'Sin² bernilai tepat 0 hanya di titik π di dalam selang ini. Satu titik berpeluang 0. Kepadatan di tepi ini tidak berhingga, jadi tidak ditulis.':v===1?'Semua x ikut. Kepadatan di tepi ini tidak berhingga, jadi tidak ditulis.':`x₁ ≈ ${number(a,3)}. Panjang garis emas ${number(4*a,3)} dari ${number(T,3)}, yaitu ${pct(F,1)}.`]
}])

define('arah','2.1',0,'arah','Fungsi naik dan turun','Pilih fungsi dan y.',[
  [{g:0,y:.5},'Fungsi yang naik','√x ≤ 0,5 kalau x ≤ 0,25. Nilai yang rendah ada di kiri, jadi F(0,5) = 0,25.','Ganti dengan fungsi yang turun'],
  [{g:1,y:.5},'Fungsi yang turun','−log x ≤ 0,5 kalau x paling sedikit e pangkat −0,5, sekitar 0,6065. Nilai yang rendah sekarang ada di kanan. Peluangnya sekitar 1 − 0,6065 = 0,3935.','Naikkan y'],
  [{g:1,y:2},'Ambang lebih tinggi','−log x ≤ 2 kalau x paling sedikit e⁻², sekitar 0,1353. Peluangnya sekitar 0,8647. Tekan “Atur sendiri” untuk menggeser y sendiri.']
],()=>[pick('g','Y = g(X)',['√X, naik','−log X, turun'],0)+range('y','Nilai y',0,4,.5,'',.1),({g,y})=>{
  const naik=+g===0,inv=naik?y*y:Math.exp(-y),F=naik?Math.min(1,y*y):1-inv,f=naik?Math.sqrt:x=>x>0?-Math.log(x):99,m=naik?1.25:4.2
  const {X,Y,latar,sumbu}=bidang(0,1,m,{tx:[0,.25,.5,.75,1],ty:naik?[0,.5,1]:[0,1,2,3,4],lab:'x, dipilih seragam dari 0 sampai 1',h:204}),p=naik?0:inv,q=naik?Math.min(1,inv):1,t=Math.min(y,m)
  const isi=latar+(q>p?kotak(X(p),Y(t),X(q)-X(p),Y(0)-Y(t),'fill="var(--sand)"'):'')+sumbu+kurva(f,X,Y,naik?0:Math.exp(-m),1,'stroke="var(--accent)" stroke-width="3"',300,m)+(y>m?teks(170,24,`garis y = ${number(y,1)} ada di atas gambar ↑`,tengah+' font-size="13" class="k"'):garis(X(0),Y(t),X(1),Y(t),'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="6 4"'))+(q>p?garis(X(p),Y(0),X(q),Y(0),'stroke="var(--contrast)" stroke-width="7"'):'')
  return [hint('Sumbu tegak: y = g(x). Garis emas: semua x dengan g(x) ≤ y.')+svg(312,204,isi,`Grafik ${naik?'akar x yang naik':'minus log x yang turun'}. Bagian x yang memenuhi dari ${number(p,3)} sampai ${number(q,3)}.`)+metrics([`F(${number(y,1)})`,number(F,4)],[naik?'Syarat untuk x':'Batas kiri x, yaitu e⁻ʸ',naik?(y>=1?'semua x':'x ≤ '+number(inv,3)):y===0?'1':'≈ '+number(inv,4)]),
    naik?(y>=1?'√x tidak pernah lebih dari 1, jadi semua x memenuhi.':y===0?'Hanya titik x = 0 yang memenuhi, dan satu titik berpeluang 0.':`Untuk fungsi naik, F(y) adalah CDF X di ${number(inv,3)}. Nilainya ${number(F,4)}.`):y===0?'−log x selalu lebih dari 0 untuk x di antara 0 dan 1. Peluangnya 0.':`Untuk fungsi turun, F(y) = 1 − e⁻ʸ ≈ 1 − ${number(inv,4)} = ${number(1-+inv.toFixed(4),4)}. Semua x dari batas kiri sampai 1 ikut terhitung.`]
}])

define('regang','2.1',0,'regang','Irisan yang sama besar','Pilih transformasi.',[
  [{g:0,k:10},'Direntangkan dua kali','Sepuluh irisan selebar 0,1 menjadi selebar 0,2. Setiap irisan tetap membawa 10%, jadi kepadatannya turun dari 1 menjadi 0,5.','Ganti menjadi X²'],
  [{g:1,k:10},'Dimampatkan di dekat 0','Irisan pertama, dari 0 sampai 0,1, menjadi 0 sampai 0,01. Peluang 10% menumpuk di tempat yang sangat sempit.','Ganti menjadi √X'],
  [{g:2,k:10},'Dimampatkan di dekat 1','Sekarang irisan di dekat 1 yang menyempit, jadi kepadatannya lebih tinggi di sana.','Pakai irisan yang lebih tipis'],
  [{g:2,k:40},'Empat puluh irisan','Tinggi batang makin dekat dengan kurva kepadatan dari rumus. Tekan “Atur sendiri” untuk mencoba yang lain.']
],()=>[pick('g','Y = g(X)',['2X','X²','√X'],0)+range('k','Jumlah irisan',5,40,10,'',5),({g,k})=>{
  const G=[x=>2*x,x=>x*x,Math.sqrt][+g],D=[()=>.5,y=>y>0?.5/Math.sqrt(y):99,y=>2*y][+g],b=+g?1:2,m=[1.2,4,2.2][+g],nama=['2X','X²','√X'][+g]
  const Xa=skala(0,b,40,300),{X,Y,latar,sumbu}=bidang(0,b,m,{tx:+g?[0,.25,.5,.75,1]:[0,.5,1,1.5,2],ty:[[0,.5,1],[0,1,2,3,4],[0,1,2]][+g],lab:'y = '+nama.replace('X','x'),h:236,puncak:66})
  const W=seq(k,i=>[G(i/k),G((i+1)/k)]),warna=i=>`fill="${i%2?'var(--selected)':'var(--gold)'}" stroke="var(--accent)" stroke-width=".7"`
  const isi=teks(40,14,'x, setiap irisan membawa '+pct(1/k,1)+' peluang','font-size="13" class="q"')+seq(k,i=>kotak(Xa(i/k),20,Xa(1/k)-Xa(0),16,warna(i))).join('')+seq(k+1,i=>i%Math.ceil(k/10)?'':garis(Xa(i/k),36,X(G(i/k)),62,'stroke="var(--muted)"')).join('')
    +latar+W.map(([p,q],i)=>{const h=Math.min(m,1/k/(q-p));return kotak(X(p),Y(h),X(q)-X(p),Y(0)-Y(h),warna(i))}).join('')+sumbu+kurva(D,X,Y,+g===1?potongTurun(D,m,1e-9,1):0,b,'stroke="var(--contrast)" stroke-width="2.5"',200,m)
  const [p,q]=W[0],h=1/k/(q-p),[r,s]=W[k-1],H=1/k/(s-r)
  return [hint('Atas: irisan X. Bawah: irisan yang sama setelah menjadi Y. Tinggi = peluang dibagi lebar.')+svg(312,236,isi,`Irisan X yang sama lebar menjadi irisan ${nama}. Tinggi irisan pertama ${number(h,3)}, irisan terakhir ${number(H,3)}.`)+kunci([['Batang: peluang ÷ lebar','var(--gold)'],['Kurva: rumus kepadatan','var(--contrast)']])+metrics(['Tinggi irisan pertama',number(h,3)],['Tinggi irisan terakhir',number(H,3)]),
    `Irisan pertama berpindah dari selebar ${number(1/k,3)} menjadi ${number(q-p,4)}. ${number(1/k,3)} dibagi ${number(q-p,4)} adalah ${number(h,3)}.${h>m?' Batangnya dipotong di tepi atas gambar.':''}`]
}])

define('duacabang','2.1',0,'dua-cabang','Kuadrat dari normal','Geser y.',[
  [{y:1},'Y paling besar 1','Y ≤ 1 terjadi kalau Z ada di mana saja dari −1 sampai 1. Seluruh selang itu dihitung, jadi peluangnya sekitar 0,6827. Kepadatan di y = 1 hanya melihat dua ujungnya, −1 dan 1: (0,242 + 0,242)/2 = 0,242.','Perbesar y menjadi 4'],
  [{y:4},'Y paling besar 4','Selangnya menjadi −2 sampai 2, dengan peluang sekitar 0,9545. Untuk kepadatan di y = 4, dua cabangnya berangkat dari −2 dan 2, karena kuadrat keduanya 4.','Kecilkan sampai 0'],
  [{y:0},'Tepat di 0','Hanya Z = 0 yang memenuhi, jadi peluangnya 0. Kedua cabang bertemu di sini, dan rumus kepadatannya akan membagi dengan nol. Jadi kepadatan di y = 0 tidak ditulis. Tekan “Atur sendiri” untuk menggeser y sendiri.']
],()=>[range('y','Nilai y',0,6,1,'',.1),({y})=>{
  const a=Math.sqrt(y),F=pusat(a),f=v=>v>0?gauss(Math.sqrt(v))/Math.sqrt(v):99,A=bidang(-3.5,3.5,.44,{tx:[-3,-2,-1,0,1,2,3],ty:[0,.2,.4],lab:'z',h:150}),C=bidang(0,6,1.2,{tx:[0,1,2,3,4,5,6],ty:[0,.5,1],lab:'y = z²',h:158})
  const g=svg(312,150,A.latar+luasan(gauss,A.X,A.Y,-a,a)+A.sumbu+kurva(gauss,A.X,A.Y,-3.5,3.5)+(y>0?titik(A.X(-a),A.Y(gauss(a)))+titik(A.X(a),A.Y(gauss(a))):''),`Kurva normal standar. Luas dari ${number(-a,2)} sampai ${number(a,2)} adalah ${number(F,4)}.${y>0?' Dua titik menandai kedua ujungnya.':''}`)
  const h=svg(312,158,C.latar+(y>0?`<path d="M${C.X(0)} ${C.Y(0)}L${seq(121,i=>{const t=y*((i+.02)/120.02)**2;return C.X(t).toFixed(1)+' '+C.Y(Math.min(1.2,f(t))).toFixed(1)}).join('L')}L${C.X(y)} ${C.Y(0)}Z" ${EMAS}/>`:'')+C.sumbu+kurva(f,C.X,C.Y,potongTurun(f,1.2,1e-9,1),6,'stroke="var(--accent)" stroke-width="3"',200),`Kepadatan Y. Luas dari 0 sampai ${number(y,1)} adalah ${number(F,4)}.`)
  return [hint('Sumbu tegak kedua gambar: kepadatan. Kurva bawah naik tanpa batas di dekat 0, jadi sebagian daerah emasnya tidak tergambar. Kalau seluruhnya dihitung, luasnya sama dengan gambar atas.')+`<div class="berdampingan">${g}${h}</div>`+metrics([`P(Y ≤ ${number(y,1)})`,number(F,4)],['Kepadatan Y',y>0?number(f(y),4):'–']),
    y>0?`Peluang memakai seluruh selang dari −${number(a,3)} sampai ${number(a,3)}. Kepadatan hanya memakai kedua ujungnya, yang ditandai titik. Di sana kepadatan Z sama, ${number(gauss(a),4)}. Jumlahkan, lalu bagi 2√y = ${number(2*a,3)}.`:'Selangnya tinggal satu titik, jadi peluangnya 0. Kepadatan di dekat 0 membesar tanpa batas, jadi nilainya di y = 0 tidak ditulis. Luasnya tetap berhingga.']
}])

const LENGKUNG=[
  {nama:'Naik terus',F:x=>x<0?0:x>1?1:3*x*x-2*x**3,Q:u=>.5-Math.sin(Math.asin(1-2*u)/3)},
  {nama:'Ada bagian datar',F:x=>x<0?0:x<.5?1.6*x*x:x<=.6?.4:x<1?1-.6*((1-x)/.4)**2:1,Q:u=>u<=.4+1e-12?Math.sqrt(u/1.6):1-.4*Math.sqrt((1-u)/.6)},
  {nama:'Ada lompatan',F:x=>x<0?0:x<.4?.5*x:x<1?.5+.5*(x-.4)/.6:1,Q:u=>u<.2-1e-12?2*u:u<=.5+1e-12?.4:.4+1.2*(u-.5)}]
define('kuantil','2.1',0,'kuantil','Dari tinggi ke nilai','Pilih CDF dan u.',[
  [{b:0,u:50},'CDF yang selalu naik','Garis setinggi 0,5 memotong kurva di satu tempat saja, x = 0,5.','Ganti dengan CDF yang punya bagian datar'],
  [{b:1,u:40},'Tepat setinggi bagian datar','Semua x dari 0,5 sampai 0,6 punya F(x) = 0,4. Kita ambil yang pertama, x = 0,5. Peluang X jatuh di bagian datar itu nol.','Ganti dengan CDF yang melompat'],
  [{b:2,u:40},'Di tengah lompatan','Tidak ada x dengan F(x) tepat 0,4. Nilai pertama yang melampauinya x = 0,4, dan di sana F sudah 0,5.','Naikkan u sedikit'],
  [{b:2,u:45},'Masih di lompatan yang sama','Jawabannya tetap x = 0,4. Semua u dari 0,2 sampai 0,5 menuju titik itu. Tekan “Atur sendiri” untuk mencoba tinggi lain.']
],()=>[pick('b','Bentuk CDF',LENGKUNG.map(x=>x.nama),0)+range('u','Tinggi u, dalam perseratus',1,99,50),({b,u})=>{
  const {F,Q}=LENGKUNG[+b],v=u/100,q=Q(v),t=F(q+(+b===2&&Math.abs(q-.4)<1e-9?1e-9:0)),{X,Y,latar,sumbu}=bidang(0,1,1.02,{tx:[0,.2,.4,.6,.8,1],ty:[0,.25,.5,.75,1],lab:'x',h:210}),lompat=+b===2
  const c=lompat?garis(X(0),Y(0),X(.4),Y(.2),'stroke="var(--accent)" stroke-width="3"')+garis(X(.4),Y(.2)-5,X(.4),Y(.5)+5,'stroke="var(--muted)" stroke-dasharray="3 3"')+garis(X(.4),Y(.5),X(1),Y(1),'stroke="var(--accent)" stroke-width="3"')+titik(X(.4),Y(.2),false)+titik(X(.4),Y(.5)):kurva(F,X,Y,0,1,'stroke="var(--accent)" stroke-width="3"',200)
  const isi=latar+sumbu+c+`<path d="M${X(0)} ${Y(v).toFixed(1)}H${X(q).toFixed(1)}V${Y(0)}" fill="none" stroke="var(--contrast)" stroke-width="2.5"/><path d="M${(X(q)-5).toFixed(1)} ${Y(0)-9}h10l-5 8z" fill="var(--contrast)"/>`
  const datar=+b===1&&u===40,pas=Math.abs(q*1e3-Math.round(q*1e3))<1e-7,diLompat=lompat&&v>=.2&&v<.5
  return [hint('Sumbu tegak: F(x). Panah menunjuk ke x yang dipilih.')+svg(312,210,isi,`CDF ${LENGKUNG[+b].nama.toLowerCase()}. Tinggi ${number(v,2)} menuju x = ${number(q,3)}.`)+metrics(['x terkecil',pas?number(q,3):'≈ '+number(q,3)],['F di x itu',number(t,3)]),
    datar?'F bernilai 0,4 di sepanjang bagian datar. Infimumnya ujung kiri, x = 0,5.':diLompat?`F di x = 0,4 adalah 0,5, lebih besar dari ${number(v,2)}. Nilai F di antara 0,2 dan 0,5 tidak pernah tercapai, jadi F(X) tidak mungkin seragam.`:`Nilai terkecil dengan F(x) ≥ ${number(v,2)} adalah x ${pas?'=':'≈'} ${number(q,3)}. Di nilai itu, sebelum dibulatkan, F(x) tepat ${number(t,2)}.`]
}])
// §2.2 Nilai harapan
const ribu=(x,d=2)=>'Rp'+number(x,d)+'\u00a0ribu'
define('roda','2.2',0,'roda','Roda undian','Atur sektor.',[
  [{w0:5,w1:3,w2:2},'Roda awal','Rp0 paling sering keluar, jadi titik seimbangnya di kiri Rp10 ribu, yaitu Rp7 ribu.','Putar rodanya 100 kali'],
  [{w0:5,w1:3,w2:2,act:'putar'},'Seratus putaran','Rata-rata 100 putaran ini dekat dengan Rp7 ribu, tetapi tidak harus tepat sama.','Ganti 3 sektor Rp0 menjadi Rp20 ribu'],
  [{w0:2,w1:3,w2:5},'Hadiah besar lebih sering','Jumlah sektornya tetap 10. Batang di Rp20 ribu membesar dan titik seimbangnya bergeser ke Rp13 ribu.','Ganti 3 sektor Rp10 ribu menjadi Rp0'],
  [{w0:5,w1:0,w2:5},'Nilai yang tidak pernah keluar','Nilai harapannya Rp10 ribu, padahal tidak ada sektor Rp10 ribu. Tekan “Atur sendiri” untuk menyusun roda sendiri.']
],()=>{
  const acak=undian(2207);let c=[0,0,0],lalu=''
  return [range('w0','Sektor Rp0',0,10,5)+range('w1','Sektor Rp10 ribu',0,10,3)+range('w2','Sektor Rp20 ribu',0,10,2)+button('putar','Putar 100 kali'),({w0,w1,w2},act)=>{
    const w=[w0,w1,w2],W=sum(w),kini=w.join();if(kini!==lalu){c=[0,0,0];lalu=kini}
    if(!W)return [hint('Roda tanpa sektor')+svg(312,120,teks(156,64,'Belum ada sektor',tengah+' font-size="16" class="q"'),'Roda tanpa sektor')+metrics(['Nilai harapan','–'],['Jumlah sektor','0']),'Beri paling sedikit satu sektor. Tanpa sektor, peluangnya tidak bisa dihitung karena pembaginya nol.']
    if(act==='putar')for(let i=0;i<100;i++){const u=acak()*W;c[u<w0?0:u<w0+w1?1:2]++}
    const P=w.map(x=>x/W),m=10*P[1]+20*P[2],N=sum(c),r=N?(10*c[1]+20*c[2])/N:0,X=skala(0,20,60,252)
    const g=svg(312,186,P.map((q,i)=>kotak(X(10*i)-22,126-100*q,44,100*q,q?EMAS:'fill="none"')+teks(X(10*i),118-100*q,pct(q,1),tengah+' font-size="13" font-weight="650"')).join('')+garis(24,128,288,128,'stroke="var(--ink)" stroke-width="4"')+`<path d="M${X(m).toFixed(1)} 131l-11 19h22z" fill="var(--accent)"/>`+['Rp0','Rp10 ribu','Rp20 ribu'].map((s,i)=>teks(X(10*i),176,s,tengah+' font-size="13"')).join(''),`Papan jungkat-jungkit dengan berat di Rp0, Rp10 ribu, dan Rp20 ribu. Titik seimbang di ${ribu(m)}.`)
    return [hint('Tinggi batang adalah peluang. Segitiga adalah titik seimbang.')+g+(N?grid(['Hadiah','Dari '+number(N)+' putaran','Peluang'],['Rp0','Rp10 ribu','Rp20 ribu'].map((s,i)=>[s,number(c[i])+' kali',pct(P[i],1)])):'')+metrics(['Nilai harapan',ribu(m)],[N?'Rata-rata putaran':'Jumlah sektor',N?ribu(r):W]),
      `0 × ${number(P[0],3)} + 10 × ${number(P[1],3)} + 20 × ${number(P[2],3)} ${[...P].every(q=>Math.abs(q*1000-Math.round(q*1000))<1e-9)?'=':'≈'} ${number(m,2)}.${N?(w.filter(Boolean).length>1?' Rata-rata putaran bisa berubah setiap kali diundi. Nilai harapannya tetap.':' Hanya ada satu jenis hadiah, jadi rata-rata putaran selalu sama dengan nilai harapannya.'):''}`]
  }]
})

define('ekor','2.2',0,'ekor','Jumlah sampai M','Atur M.',[
  [{k:0},'Baru sampai 1','Kedua jumlah masih kecil: 0,2642 untuk eksponensial dan 0,2206 untuk Cauchy.','Perbesar M menjadi 10'],
  [{k:1},'Sampai 10','Jumlah eksponensial hampir 1, yaitu nilai harapannya. Jumlah Cauchy sudah 1,469.','Perbesar M menjadi 1.000'],
  [{k:3},'Sampai 1.000','k naik dua, jadi M dikali 100. Jumlah eksponensial masih bertambah, tetapi sisanya kurang dari 10⁻⁴⁰⁰, jadi tidak terlihat. Jumlah Cauchy naik dari 1,469 ke 4,3976.','Perbesar M menjadi satu juta'],
  [{k:6},'Sampai satu juta','k naik tiga, jadi M dikali 1.000. Jumlah Cauchy menjadi sekitar 8,7952. Kenaikannya 3 × 1,466, atau sekitar 1,466 setiap kali M dikali sepuluh. Tekan “Atur sendiri” untuk memperbesar M lagi.']
],()=>[range('k','Pangkat k, dengan M = 10 pangkat k',0,8,0),({k})=>{
  const M=10**k,E=v=>1-Math.exp(-v)*(1+v),C=v=>Math.log1p(v*v)/Math.PI,{X,Y,latar,sumbu}=bidang(0,8,12.5,{tx:[0,2,4,6,8],ty:[0,1,4,8,12],lab:'M',h:204,fx:v=>'10'+atas(v)})
  const isi=latar+sumbu+kurva(t=>E(10**t),X,Y,0,8,'stroke="var(--accent)" stroke-width="3"')+kurva(t=>C(10**t),X,Y,0,8,'stroke="var(--contrast)" stroke-width="3" stroke-dasharray="7 4"')+garis(X(k),Y(0),X(k),Y(Math.max(E(M),C(M))),'stroke="var(--muted)"')+titik(X(k),Y(E(M)),true,'var(--accent)',5.5)+titik(X(k),Y(C(M)),true,'var(--contrast)',5.5)
  return [hint('Sumbu tegak: jumlah |x| × kepadatan sampai M. Satu kenaikan k mengalikan M dengan 10. Pangkat yang ditulis di sumbu datar hanya k = 0, 2, 4, 6, 8. Dari satu tanda ke tanda berikutnya, M menjadi 100 kali lipat.')+svg(312,204,isi,`Jumlah sampai M = ${number(M)}. Eksponensial ${number(E(M),4)}, Cauchy ${number(C(M),4)}.`)+kunci([['Eksponensial, garis utuh','var(--accent)'],['Cauchy, garis putus-putus','var(--contrast)']])+metrics(['Eksponensial',k>1?'≈ 1':number(E(M),4)],['Cauchy',number(C(M),4)]),
    k>1?`Untuk M = ${number(M)}, sisa eksponensial sampai 1 kurang dari ${k===2?'10⁻⁴¹':'10⁻⁴⁰⁰'}. Untuk M sebesar ini, menaikkan k satu kali membuat 1 + M² hampir 100 kali lipat. Jadi Cauchy naik sekitar log(100)/π ≈ 1,466.`:`M = ${number(M)}. Eksponensial dengan rata-rata 1 mendekati 1. Cauchy sama dengan log(1 + M²) dibagi π.`]
}])

define('berjalan','2.2',0,'berjalan','Rata-rata berjalan','Pilih distribusi dan jumlah data.',[
  [{m:0,n:5000},'Waktu tunggu eksponensial','Rata-ratanya goyah di awal, lalu menetap di dekat 1. Itu nilai harapannya.','Ganti dengan Cauchy'],
  [{m:1,n:5000},'Data Cauchy','Kurvanya tenang sebentar, lalu meloncat ketika satu nilai yang sangat besar muncul. Tidak ada angka yang dituju.','Ambil data Cauchy yang baru'],
  [{m:1,n:5000,act:'baru'},'Data baru, loncatan di tempat lain','Ceritanya sama, tetapi letak loncatannya berbeda. Tekan “Atur sendiri” untuk mencoba jumlah data lain.']
],()=>{
  let acak=undian(4711),D
  const baru=()=>{const u=seq(5000,()=>acak());D=[u.map(x=>-Math.log(x)),u.map(x=>Math.tan(Math.PI*(x-.5)))].map(a=>{let s=0,b=0;return a.map((x,i)=>{s+=x;if(Math.abs(x)>Math.abs(b))b=x;return [s/(i+1),b]})})}
  baru()
  return [pick('m','Distribusi',['Eksponensial, rata-rata 1','Cauchy'],0)+range('n','Jumlah data',100,5000,5000,'',100)+button('baru','Ambil data baru'),({m,n},act)=>{
    if(act==='baru')baru()
    const d=D[+m],c=+m===1,[r,b]=d[n-1],T=seq(Math.min(n,400),i=>Math.ceil((i+1)*n/Math.min(n,400))),H=rapih(Math.max(2,...T.map(i=>Math.abs(d[i-1][0])))),lo=c?-H:0
    const {X,Y,latar,sumbu,d:dasar}=bidang(0,n,H,{min:lo,tx:[0,n/2,n],ty:c?[-H,-H/2,0,H/2,H]:[0,1,...(H>1?[H]:[])],lab:'',h:204,kiri:46})
    const isi=latar+garis(46,dasar,300,dasar,'stroke="var(--ink)"')+sumbu+teks(173,202,'jumlah data',tengah+' font-size="13" class="q"')+garis(X(0),Y(c?0:1),X(n),Y(c?0:1),'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="6 4"')+`<path d="M${T.map(i=>X(i).toFixed(1)+' '+Y(d[i-1][0]).toFixed(1)).join('L')}" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linejoin="round"/>`
    return [hint(c?'Sumbu tegak: rata-rata semua data sampai titik itu. Garis putus-putus hanya menandai 0.':'Sumbu tegak: rata-rata semua data sampai titik itu. Garis putus-putus adalah nilai harapan, 1.')+svg(312,204,isi,`Rata-rata berjalan dari ${number(n)} data ${c?'Cauchy':'eksponensial'}. Nilai terakhir ${number(r,3)}.`)+metrics(['Rata-rata '+number(n)+' data',number(r,3)],['Nilai paling jauh dari 0',number(b,1)]),
      (c?`Satu nilai sebesar ${number(b,1)} sendirian menggeser rata-rata ${number(n)} data sebanyak ${number(Math.abs(b)/n,3)}.`:`Nilai terbesar hanya ${number(b,1)}, jadi pengaruhnya ke rata-rata ${number(n)} data kecil.`)]
  }]
})

define('titikb','2.2',0,'titik-b','Tebakan b','Geser b.',[
  [{b:10},'Tebak Rp10 ribu','Rata-rata dendanya 70 poin. Yang 61 muncul karena hadiahnya acak, yang 9 karena tebakan meleset Rp3 ribu dari nilai harapan.','Tebak Rp0'],
  [{b:0},'Tebak nilai yang paling sering','Rp0 paling sering keluar, tetapi rata-rata dendanya 110 poin. Kalau Rp20 ribu keluar, dendanya 400 poin.','Tebak nilai harapannya'],
  [{b:7},'Tebak Rp7 ribu','Tinggal 61 poin. Tidak ada tebakan lain yang lebih murah. Tekan “Atur sendiri” untuk memeriksanya.']
],()=>[range('b','Tebakan b, ribu rupiah',0,20,10,'',.5),({b})=>{
  const f=t=>61+(7-t)**2,{X,Y,latar,sumbu}=bidang(0,20,240,{tx:[0,5,7,10,15,20],ty:[0,61,120,180,240],lab:'tebakan b, ribu rupiah',h:204})
  const isi=latar+sumbu+garis(X(0),Y(61),X(20),Y(61),'stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"')+kurva(f,X,Y,0,20)+garis(X(b),Y(0),X(b),Y(61),'stroke="var(--accent)" stroke-width="6"')+garis(X(b),Y(61),X(b),Y(f(b)),'stroke="var(--contrast)" stroke-width="6"')+tanda(X(b),Y(f(b)))
  return [hint('Sumbu tegak: rata-rata denda dalam poin. Satu poin adalah kuadrat selisih Rp1 ribu.')+svg(312,204,isi,`Kurva rata-rata denda dengan titik terendah 61 di b = 7. Di b = ${number(b,1)} nilainya ${number(f(b),2)} poin.`)+kunci([['Karena hadiahnya acak: 61','var(--accent)'],['Karena tebakan meleset','var(--contrast)']])+metrics(['Rata-rata denda',number(f(b),2)+' poin'],['Karena meleset',number((7-b)**2,2)+' poin']),
    `0,5 × (0 − ${number(b,1)})² + 0,3 × (10 − ${number(b,1)})² + 0,2 × (20 − ${number(b,1)})² = ${number(f(b),2)} poin. ${b===7?'Ini nilai terkecil.':'Di b = 7 nilainya 61.'}`]
}])

define('duajalan','2.2',0,'dua-jalan','Dua cara menjumlahkan','Pilih aturan dan jalan.',[
  [{g:0,j:0},'Lewat x','Ada enam sisi, masing-masing berpeluang 1/6. Jumlah y adalah 9, jadi rata-ratanya 9/6 = 1,5.','Hitung lewat y'],
  [{g:0,j:1},'Lewat y','Sisi 2 dan 4 digabung karena keduanya menghasilkan 1. Barisnya lebih sedikit, hasilnya tetap 1,5.','Ganti aturannya'],
  [{g:1,j:1},'Genap 1, ganjil 0','Hanya ada dua baris. Rata-ratanya 1/2, sama dengan peluang sisi genap. Tekan “Atur sendiri” untuk mencoba yang lain.']
],()=>[pick('g','Aturan',OLAH.map(x=>x[0]),0)+pick('j','Jalan hitung',['Lewat x','Lewat y'],0),({g,j})=>{
  const f=OLAH[+g][1],y=DADU.map(f),S=sum(y),U=[...new Set(y)].sort((a,b)=>a-b),n=v=>y.filter(x=>x===v).length
  const T=+j===0?grid(['Sisi x','Nilai y','Peluang','y × peluang'],DADU.map((x,i)=>[x,y[i],'1/6',y[i]+'/6'])):grid(['Nilai y','Asal x','Peluang','y × peluang'],U.map(v=>[v,DADU.filter(x=>f(x)===v).join(', '),n(v)+'/6',v*n(v)+'/6']))
  return [hint(+j===0?'Satu baris untuk setiap sisi dadu':'Satu baris untuk setiap nilai y')+T+metrics(['Jumlah kolom terakhir',S+'/6'],['Nilai harapan',number(S/6,4)]),
    +j===0?`Enam baris, satu untuk setiap x. Jumlahnya ${S}/6.`:`${U.length===6?'Aturan ini tidak menggabungkan sisi, jadi barisnya tetap enam.':'Enam sisi digabung menjadi '+U.length+' baris.'} Jumlahnya tetap ${S}/6.`]
}])
// §2.3 Momen dan fungsi pembangkitnya
define('sebar','2.3',0,'sebar','Dua mesin','Atur isi kantong.',[
  [{d:2,s:0},'Mesin A','Isinya 498, 500, atau 502 gram. Simpangan bakunya sekitar 1,63 gram.','Lihat mesin B'],
  [{d:20,s:0},'Mesin B','Jarak isi ke rata-rata 10 kali lebih jauh. Simpangan bakunya 10 kali lipat, tetapi ragamnya 100 kali lipat.','Geser semua isi 10 gram'],
  [{d:20,s:10},'Semua isi bertambah 10 gram','Rata-ratanya menjadi 510 gram. Jarak ke rata-rata tidak berubah, jadi ragamnya tetap.','Samakan semua isi'],
  [{d:0,s:0},'Tidak ada selisih','Setiap kantong berisi tepat 500 gram. Ragamnya 0. Tekan “Atur sendiri” untuk mencoba jarak lain.']
],()=>[range('d','Jarak isi ke rata-rata',0,30,2,' gram')+range('s','Geser semua isi',-10,10,0,' gram'),({d,s})=>{
  const v=2*d*d/3,sb=Math.sqrt(v),m=500+s,X=skala(455,545,14,298),y=112,isi3=[m-d,m,m+d],baris=i=>52+20*i
  const isi=(sb?kotak(X(m-sb),40,X(m+sb)-X(m-sb),y-40,'fill="var(--sand)"'):'')+garis(14,y,298,y,'stroke="var(--ink)"')+[460,480,500,520,540].map(v=>garis(X(v),y,X(v),y+6,'stroke="var(--ink)"')+teks(X(v),y+22,v,tengah+' font-size="13"')).join('')+garis(X(m),28,X(m),y,'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="5 4"')+teks(X(m),20,'rata-rata '+m,tengah+' font-size="13" font-weight="650" class="k"')
    +isi3.map((v,i)=>garis(X(v),baris(i),X(v),y,'stroke="var(--accent)" stroke-width="1.3"')+titik(X(v),baris(i),true,'var(--accent)',5)).join('')+teks(156,y+44,'isi kantong, gram',tengah+' font-size="13" class="q"')
  return [hint('Setiap titik adalah satu isi, dan ketiganya sama mungkin. Tinggi titik hanya untuk memisahkannya. Pita terang: satu simpangan baku ke kiri dan ke kanan.')+svg(312,162,isi,`Tiga isi: ${m-d}, ${m}, dan ${m+d} gram. Simpangan baku ${number(sb,2)} gram.`)+metrics(['Ragam, gram²',number(v,2)],['Simpangan baku',number(sb,2)+' gram']),
    d?`(${d}² + 0² + ${d}²) ÷ 3 = ${2*d*d}/3${Number.isInteger(v)?' = ':' ≈ '}${number(v,2)}. Akarnya ${Number.isInteger(sb)?'':'sekitar '}${number(sb,2)}.`:`Ketiga isi sama, ${m} gram. Semua jaraknya 0.`]
}])

const LAMBDA=[['1',1],['1/3',1/3],['1/5',1/5],['2',2]]
define('skala','2.3',0,'skala','Kurva eksponensial','Pilih λ.',[
  [{l:0},'λ = 1','Rata-ratanya 1 dan simpangan bakunya 1. Daerah emas dari 0 sampai 2 memuat sekitar 86,5% peluang.','Kecilkan λ menjadi 1/3'],
  [{l:1},'λ = 1/3','Kurvanya lebih tinggi di dekat 0. Rata-rata dan simpangan bakunya menjadi sepertiganya. Peluang di daerah emas tetap 86,5%.','Kecilkan λ menjadi 1/5'],
  [{l:2},'λ = 1/5','Ragamnya tinggal 1/25. Bentuknya sama, hanya skalanya yang berbeda. Tekan “Atur sendiri” untuk mencoba λ = 2.']
],()=>[pick('l','Nilai λ',LAMBDA.map(x=>x[0]),0),({l})=>{
  const [nama,v]=LAMBDA[+l],{X,Y,latar,sumbu}=bidang(0,4,5.2,{tx:[0,1,2,3,4],ty:[0,1,2,3,4,5],lab:'x',h:210}),f=(q,x)=>Math.exp(-x/q)/q,r=v*v
  const isi=latar+luasan(x=>f(v,x),X,Y,0,Math.min(4,2*v))+sumbu+LAMBDA.map((q,i)=>i===+l?'':kurva(x=>f(q[1],x),X,Y,0,4,'stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="3 3"',240)).join('')+kurva(x=>f(v,x),X,Y,0,4,'stroke="var(--accent)" stroke-width="3"',240)+garis(X(v),Y(0),X(v),Y(f(v,v)),'stroke="var(--contrast)" stroke-width="2.5"')
  return [hint('Sumbu tegak: kepadatan. Garis tegak menandai rata-rata. Kurva tipis adalah pilihan λ yang lain.')+svg(312,210,isi,`Kepadatan eksponensial dengan λ = ${nama}. Daerah dari 0 sampai ${number(2*v,2)} diwarnai.`)+metrics(['Simpangan baku',number(v,3)],['Ragam',number(r,3)]),
    `Rata-rata λ = ${nama}. Satu simpangan baku ke kiri sampai di 0, dan ke kanan sampai di ${number(2*v,3)}. Peluangnya 1 − e⁻² ≈ 0,8647 untuk setiap λ.`]
}])

define('afin','2.3',0,'afin','Kali dan geser','Atur a dan b.',[
  [{a:1,b:0},'Belum diubah','Y sama dengan X. Rata-ratanya 3 dan simpangan bakunya sekitar 2,94.','Tambahkan 5'],
  [{a:1,b:5},'Digeser 5','Ketiga titik bergeser bersama. Rata-ratanya 8, simpangan bakunya tetap.','Kembalikan b ke 0, lalu kalikan X dengan 2'],
  [{a:2,b:0},'X awal diregangkan 2 kali','Geserannya sudah kembali ke 0. Jarak antartitik menjadi dua kali. Simpangan bakunya 2 kali lipat, ragamnya 4 kali lipat.','Ganti pengalinya menjadi −2'],
  [{a:-2,b:0},'Dibalik dan diregangkan','Urutan titiknya terbalik, tetapi sebarannya sama dengan pengali 2. Tekan “Atur sendiri” untuk mencoba a = 0.']
],()=>[range('a','Pengali a',-2,2,1,'',.5)+range('b','Geseran b',-6,6,0),({a,b})=>{
  const D=[0,2,7],m=a*3+b,v=a*a*26/3,X=skala(-21,21,12,300),baris=(d,y,nama,mu,sb,w)=>(sb?kotak(X(mu-sb),y-15,X(mu+sb)-X(mu-sb),30,'fill="var(--sand)"'):'')+garis(12,y+15,300,y+15,'stroke="var(--ink)"')+garis(X(mu),y-19,X(mu),y+15,'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="4 3"')+teks(12,y-20,nama,'font-size="14" font-weight="650"')+d.map((x,i)=>['<circle cx="'+X(x).toFixed(1)+`" cy="${y}" r="6.5" fill="${w}"/>`,`<rect x="${(X(x)-6).toFixed(1)}" y="${y-6}" width="12" height="12" fill="${w}"/>`,`<path d="M${X(x).toFixed(1)} ${y-8}l8 14h-16z" fill="${w}"/>`][i]).join('')
  const isi=baris(D,44,'X',3,Math.sqrt(26/3),'var(--accent)')+baris(D.map(x=>a*x+b),124,'Y = aX + b',m,Math.sqrt(v),'var(--accent)')+[-20,-10,0,10,20].map(t=>garis(X(t),139,X(t),145,'stroke="var(--ink)"')+teks(X(t),160,number(t),tengah+' font-size="13"')).join('')
  return [hint('Lingkaran, persegi, dan segitiga menandai nilai yang sama sebelum dan sesudah diubah. Pita terang: satu simpangan baku.')+svg(312,168,isi,`X bernilai 0, 2, dan 7. Y bernilai ${D.map(x=>number(a*x+b,1)).join(', ')}. Simpangan baku Y ${number(Math.sqrt(v),2)}.`)+metrics(['Rata-rata Y',number(m,1)],['Simpangan baku Y',number(Math.sqrt(v),2)]),
    a?`Ragam X adalah 26/3 ≈ 8,67. Ragam Y adalah ${a<0?'('+number(a,1)+')':number(a,1)}² × 26/3 ≈ ${number(v,2)}. Geseran ${number(b)} tidak ikut dihitung.`:`Kalau a = 0, Y selalu ${number(b)}. Ragamnya 0.`]
}])

define('miring','2.3',0,'miring','Kemiringan di nol','Atur h.',[
  [{h:1},'Titik kedua masih jauh','Kemiringan garisnya sekitar 2,46. Itu belum E(X), karena kurvanya melengkung.','Dekatkan h ke 0,5'],
  [{h:.5},'Setengah jalan','Kemiringannya turun menjadi sekitar 1,51.','Dekatkan h ke 0,1'],
  [{h:.1},'Hampir menempel','Kemiringannya sekitar 1,08, sudah dekat dengan E(X) = 1.','Biarkan h sampai di 0'],
  [{h:0},'Garis singgung','Di h = 0 kita memakai turunan. Kemiringannya tepat 1, yaitu E(X). Tekan “Atur sendiri” untuk mencoba h negatif.']
],()=>[range('h','Jarak h',-1,1,1,'',.1),({h})=>{
  const M=t=>((1+Math.exp(t))/2)**2,k=nol(h),s=k?(M(k)-1)/k:1,{X,Y,latar,sumbu}=bidang(-1.2,1.2,4.8,{tx:[-1,-.5,0,.5,1],ty:[0,1,2,3,4],lab:'t',h:214}),L=t=>1+s*t
  const a=-1.2,b=Math.min(1.2,3.7/s)
  const isi=latar+sumbu+garis(X(0),Y(0),X(0),Y(4.5),'stroke="var(--muted)" stroke-dasharray="3 3"')+kurva(M,X,Y,-1.2,1.2)+(()=>{const q=Math.max(a,-1/s);return garis(X(q),Y(L(q)),X(b),Y(L(b)),'stroke="var(--contrast)" stroke-width="2.5"')})()+titik(X(0),Y(1),true,'var(--contrast)',5)+(k?titik(X(k),Y(M(k)),true,'var(--contrast)',5):'')
  return [hint('Sumbu tegak: M(t). Kurva ungu adalah M, garis emas tua menghubungkan dua titik.')+svg(312,214,isi,`Kurva M(t). Kemiringan garis dari 0 ke ${number(k,1)} adalah ${number(s,3)}.`)+metrics(['Kemiringan garis',number(s,3)],['E(X)','1']),
    k?`(M(${number(k,1)}) − M(0)) ÷ ${k<0?'('+number(k,1)+')':number(k,1)} ≈ ${k<0?'('+number(M(k),4)+' − 1) ÷ ('+number(k,1)+')':'('+number(M(k),4)+' − 1) ÷ '+number(k,1)} ≈ ${number(s,3)}.`:'Membagi dengan h = 0 tidak bisa dilakukan. Kita memakai limitnya, yaitu turunan M di 0. Nilainya ½ × 1 + ¼ × 2 = 1.']
}])

define('batast','2.3',0,'batas-t','Bobot melawan ekor','Atur t dan α.',[
  [{t:0,k:2},'Tanpa bobot','Luasnya 1, karena kurvanya kepadatan biasa.','Naikkan t menjadi 0,5'],
  [{t:.5,k:2},'Ekornya lebih panjang','Luasnya menjadi 1/(1 − 0,5)² = 4, tetapi masih berhingga.','Naikkan t menjadi 1'],
  [{t:1,k:2},'Tepat di batas','Ekornya tidak turun lagi. Luasnya tak berhingga, jadi M(1) tidak ada.','Turunkan t menjadi −1'],
  [{t:-1,k:2},'t negatif','Bobotnya mempercepat penurunan, dan luasnya 1/4. Tekan “Atur sendiri” untuk mengganti α.']
],()=>[range('t','Nilai t',-1,1.2,0,'',.1)+range('k','Bentuk α',1,4,2),({t,k})=>{
  const v=nol(t),f=x=>x**(k-1)*Math.exp(-x*(1-v))/faktorial(k-1),{X,Y,latar,sumbu}=bidang(0,16,1.6,{tx:[0,4,8,12,16],ty:[0,.5,1,1.5],lab:'x',h:204}),ok=v<1-1e-9,M=ok?(1-v)**-k:Infinity
  const pot=x=>Math.min(1.6,f(x)),P=seq(321,i=>i/20),isi=latar+`<path d="M${X(0)} ${Y(0)}L${P.map(x=>X(x).toFixed(1)+' '+Y(pot(x)).toFixed(1)).join('L')}L${X(16)} ${Y(0)}Z" fill="${ok?'var(--gold)':'var(--sand)'}"/>`+sumbu+(()=>{const i=P.findIndex(x=>f(x)>1.6),q=i<0?16:P[Math.max(1,i)];return kurva(pot,X,Y,0,q,'stroke="var(--accent)" stroke-width="3"',240)})()
  return [hint('Sumbu tegak: bobot × kepadatan. Gambar berhenti di x = 16, tetapi luasnya dihitung sampai tak berhingga.')+svg(312,204,isi,ok?`Kurva turun ke nol. Luas seluruhnya ${number(M,4)}.`:'Kurva tidak turun ke nol. Luasnya tak berhingga.')+metrics([`M(${number(v,1)})`,ok?number(M,4):'∞'],['Laju turun 1 − t',number(1-v,1)]),
    ok?`1 ÷ (1 ${v<0?'+ '+number(-v,1):'− '+number(v,1)}${')'+atas(k)} ${Math.abs(M*1e4-Math.round(M*1e4))<1e-6?'=':'≈'} ${number(M,4)}.`:v>1.001?'Bobotnya naik lebih cepat daripada kepadatan turun. Kurvanya malah naik, jadi luasnya tak berhingga.':k===1?'Bobot dan penurunan saling menghapus. Kurvanya datar di 1, dan luas di bawah garis datar tak berhingga.':'Bobot dan penurunan saling menghapus. Yang tersisa pangkat x, jadi luasnya tak berhingga.']
}])

define('kembar','2.3',0,'kembar','Dua kurva, satu daftar momen','Pilih tampilan dan r.',[
  [{v:0,r:0},'Kepadatannya berbeda','Kurva kedua bergelombang di atas dan di bawah kurva pertama. Luas keduanya 1.','Lihat dalam skala log'],
  [{v:1,r:0},'Lonceng dan gelombang','Dalam log x, kurva pertama berbentuk lonceng. Di kiri dan kanan pusat, kelebihan dan kekurangan gelombang sama banyak.','Hitung rata-rata, r = 1'],
  [{v:1,r:1},'Sumbangan untuk rata-rata','Loncengnya bergeser 1 satuan dan tingginya sudah dibagi momennya. Gelombangnya berulang setiap 1 satuan, jadi kedua luas masih sama besar.','Naikkan r menjadi 3'],
  [{v:1,r:3},'Sumbangan untuk pangkat 3','Gambarnya sama lagi, hanya bergeser. Kedua momennya e pangkat 4,5. Tekan “Atur sendiri” untuk mencoba r lain.']
],()=>[pick('v','Tampilan',['Kepadatan x','Sumbangan dalam log x'],0)+range('r','Pangkat r',0,4,0),({v,r})=>{
  const E=Math.exp(r*r/2),L=+v===1,w=y=>1+Math.sin(2*Math.PI*y),f1=L?y=>gauss(y-r):x=>x>0?gauss(Math.log(x))/x:0,f2=L?y=>gauss(y-r)*w(y):x=>x>0?gauss(Math.log(x))/x*w(Math.log(x)):0
  const [a,b]=L?[r-3.5,r+3.5]:[0,4],{X,Y,latar,sumbu}=bidang(a,b,L?.82:1.25,{tx:L?[-3,-2,-1,0,1,2,3].map(x=>x+r):[0,1,2,3,4],ty:L?[0,.2,.4,.6,.8]:[0,.25,.5,.75,1],lab:L?'log x':'x',h:214})
  const isi=latar+sumbu+(L?luasan(f1,X,Y,a,b,'fill="var(--selected)"'):'')+kurva(f2,X,Y,a,b,'stroke="var(--contrast)" stroke-width="2.5"',500)+kurva(f1,X,Y,a,b,'stroke="var(--accent)" stroke-width="3" stroke-dasharray="7 4"',400)
  return [hint(L?'Sumbu tegak: sumbangan per satuan log x ke momen ke-r, dibagi besar momennya. Luas setiap kurva 1.':'Sumbu tegak: kepadatan. Gambar berhenti di x = 4, tetapi kurvanya masih berlanjut.')+svg(312,214,isi,L?`Sumbangan ke momen ke-${r} dalam log x. Kedua kurva berpusat di ${r} dan luasnya sama.`:'Dua kepadatan dari 0 sampai 4. Kurva kedua bergelombang di sekitar kurva pertama.')+kunci([['f₁, putus-putus','var(--accent)'],['f₂, garis utuh','var(--contrast)']])+metrics([`Momen ke-${r} dari f₁`,(r?'≈ ':'')+number(E,E<100?3:0)],[`Momen ke-${r} dari f₂`,(r?'≈ ':'')+number(E,E<100?3:0)]),
    r?`Keduanya e pangkat ${number(r*r/2,1)}. Mengganti r dengan bilangan bulat lain tidak akan membedakan kedua distribusi.`:L?'Untuk r = 0, momennya adalah luas kepadatan, yaitu 1.':'Momen ke-0 adalah luas seluruh kepadatan, yaitu 1. Ganti tampilan untuk melihat momen yang lebih tinggi.']
}])

define('hampiran','2.3',0,'hampiran','Binomial dan Poisson','Atur n dan λ.',[
  [{n:15,l:4.5},'Contoh dari buku','n = 15 dan p = 0,3. Selisih terbesarnya sekitar 0,035.','Perbesar n menjadi 50'],
  [{n:50,l:4.5},'Potongan lebih kecil','Peluang berhasil sekarang 0,09. Batangnya jauh lebih mirip.','Perbesar n menjadi 200'],
  [{n:200,l:4.5},'Hampir sama','Dengan p = 0,0225, kedua batang sulit dibedakan. Tekan “Atur sendiri” untuk mencoba rata-rata lain.']
],()=>[range('n','Jumlah percobaan n',5,200,15,'',5)+range('l','Rata-rata λ',.5,10,4.5,'',.5),({n,l})=>{
  const p=l/n
  if(p>1)return [hint('Peluang berhasil tidak boleh lebih dari 1')+svg(312,214,teks(156,106,'p = λ ÷ n lebih dari 1',tengah+' font-size="16" class="q"'),'Tidak ada grafik karena p lebih dari 1')+metrics(['p = λ ÷ n',number(p,2)],['Selisih terbesar','–']),`Rata-rata ${number(l,1)} tidak mungkin dicapai dengan ${n} percobaan. Perbesar n atau kecilkan λ.`]
  const B=seq(21,x=>x>n?0:binom(n,p,x)),Q=[Math.exp(-l)];for(let x=1;x<=20;x++)Q[x]=Q[x-1]*l/x
  const D=B.map((b,x)=>Math.abs(b-Q[x])),d=Math.max(...D),i=D.indexOf(d),m=rapih(Math.max(...B,...Q)),{X,Y,latar,sumbu}=bidang(-.5,20.5,m,{tx:[0,5,10,15,20],ty:[0,m/2,m],lab:'jumlah berhasil x',h:214,kiri:46}),w=5.2
  const isi=latar+sumbu+B.map((b,x)=>kotak(X(x)-w,Y(b),w,Y(0)-Y(b),'fill="var(--accent)"')+kotak(X(x),Y(Q[x]),w,Y(0)-Y(Q[x]),'fill="var(--gold)" stroke="var(--contrast)" stroke-width=".7"')).join('')
  // Ekor Poisson dijumlahkan langsung dari suku pertamanya. Mengurangkan dari 1 menghapus semua angka kalau ekornya sangat kecil.
  const ekorP=k=>{let t=Math.exp(-l),s=0;for(let x=1;x<=k+120;x++){t*=l/x;if(x>k)s+=t}return s},sisa=ekorP(20)
  return [hint('Tinggi batang adalah peluang.')+svg(312,214,isi,`Batang binomial dan Poisson untuk x dari 0 sampai 20. Selisih terbesar ${number(d,4)} di x = ${i}.`)+kunci([['Binomial, kiri','var(--accent)'],['Poisson, kanan','var(--gold)']])+metrics(['p = λ ÷ n',number(p,4)],['Selisih terbesar',number(d,4)]),
    `Di x = ${i}, binomial ${number(B[i],4)} dan Poisson ${number(Q[i],4)}.${n<20?` Binomial tidak pernah lebih dari ${n}. Poisson masih bisa, dengan peluang ≈ ${angka(ekorP(n),4)}.`:sisa>5e-5?` Peluang Poisson di atas 20 ≈ ${angka(sisa,4)}.`:''}`]
}])
// §2.4 Turunan di dalam integral
const BIRU='fill="var(--accent)"',TUA='fill="var(--contrast)"'
define('jendela','2.4',0,'jendela','Jendela yang ditarik','Atur tarikan.',[
  [{t:1,v:10,u:5},'Selama satu detik','Luasnya bertambah 450 cm². Pita kanan 200, pita atas 200, dan kotak sudut 50.','Perpendek menjadi 0,5 detik'],
  [{t:.5,v:10,u:5},'Setengah detik','Lajunya menjadi 425. Kotak sudut mengecil lebih cepat daripada kedua pita.','Perpendek menjadi 0,1 detik'],
  [{t:.1,v:10,u:5},'Sepersepuluh detik','Lajunya 405. Kotak sudut hampir tidak terlihat.','Ambil limitnya'],
  [{t:0,v:10,u:5},'Tepat di awal','Kotak sudut hilang dari hitungan. Lajunya 400 cm² per detik. Tekan “Atur sendiri” untuk mengganti kecepatan sisinya.']
],()=>[range('t','Lama tarikan',0,2,1,' detik',.1)+range('v','Laju lebar',0,15,10,' cm/detik')+range('u','Laju tinggi',0,10,5,' cm/detik'),({t,v,u})=>{
  const k=nol(t),a=v*k,b=u*k,s=3.7,x=36,y=176,W=40*s,H=20*s,A=20*a,B=40*b,C=a*b,r=k?(A+B+C)/k:20*v+40*u
  const isi=kotak(x,y-H,W,H,UNGU)+teks(x+W/2,y-H/2+5,'800 cm²',tengah+' font-size="14" font-weight="650"')+(a?kotak(x+W,y-H,a*s,H,EMAS):'')+(b?kotak(x,y-H-b*s,W,b*s,'fill="var(--sand)" stroke="var(--contrast)" stroke-width="1.5"'):'')+(a&&b?kotak(x+W,y-H-b*s,a*s,b*s,TUA):'')+teks(x+(W+a*s)/2,y+18,number(40+a,1)+' cm',tengah+' font-size="13"')+teks(x-6,y-(H+b*s)/2+4,number(20+b,1),'text-anchor="end" font-size="13"')
  return [hint('Ukuran digambar sesuai skala. Tinggi dan lebar dalam cm.')+svg(312,200,isi,`Jendela ${number(40+a,1)} kali ${number(20+b,1)} cm. Pita kanan ${number(A,1)}, pita atas ${number(B,1)}, sudut ${number(C,2)} cm².`)+kunci([['Pita kanan: '+number(A,1),'var(--gold)'],['Pita atas: '+number(B,1),'var(--sand)'],['Sudut: '+number(C,2),'var(--contrast)']])+metrics(['Luas tambahan',number(A+B+C,2)+' cm²'],[k?'Laju rata-rata':'Laju sesaat',number(r,1)]),
    k?`(${number(A,1)} + ${number(B,1)} + ${number(C,2)}) ÷ ${number(k,1)} = ${number(r,1)} cm² per detik. Tanpa sudut, lajunya ${number(20*v+40*u)}.`:`20 × ${v} + 40 × ${u} = ${number(r)} cm² per detik. Ini limit ketika lama tarikannya menuju 0.`]
}])

define('tiga','2.4',0,'tiga','Tiga sumber','Atur θ dan δ.',[
  [{q:1,e:1},'Langkah yang besar','θ naik dari 1 menjadi 2. Batas kiri, batas kanan, dan tinggi kurva semuanya bergerak. Laju rata-rata selama kenaikan ini 3,156. Laju sesaat di θ = 1 menurut aturan Leibniz 2,281.','Kecilkan δ menjadi 0,3'],
  [{q:1,e:.3},'Langkah lebih kecil','Laju rata-rata makin dekat dengan laju sesaat, karena jarak θ-nya makin pendek.','Kecilkan δ menjadi 0,1'],
  [{q:1,e:.1},'Langkah kecil','Kedua angka sudah berdekatan. Laju sesaat adalah limitnya ketika δ menuju 0. Tekan “Atur sendiri” untuk mengganti θ.']
],()=>[range('q','Nilai θ',0,1.5,1,'',.1)+range('e','Kenaikan δ',.1,1,1,'',.1),({q,e})=>{
  const a=t=>t/2,b=t=>2+t,f=(x,t)=>1+t*x/4,F=t=>b(t)-a(t)+t*(b(t)**2-a(t)**2)/8,z=q+e,K=f(b(q),q),L=-f(a(q),q)/2,I=(b(q)**2-a(q)**2)/8,S=K+L+I,R=(F(z)-F(q))/e
  const {X,Y,latar,sumbu}=bidang(0,4.6,4.2,{tx:[0,1,2,3,4],ty:[0,1,2,3,4],lab:'x',h:214}),P=(p,w)=>`<path d="M${p.map(c=>X(c[0]).toFixed(1)+' '+Y(c[1]).toFixed(1)).join('L')}Z" ${w}/>`
  const isi=latar+P([[a(q),0],[a(q),f(a(q),q)],[b(q),f(b(q),q)],[b(q),0]],UNGU)+P([[a(z),f(a(z),q)],[b(q),f(b(q),q)],[b(q),f(b(q),z)],[a(z),f(a(z),z)]],'fill="var(--sand)" stroke="var(--contrast)"')+P([[b(q),0],[b(q),f(b(q),z)],[b(z),f(b(z),z)],[b(z),0]],EMAS)+P([[a(q),0],[a(q),f(a(q),q)],[a(z),f(a(z),q)],[a(z),0]],'fill="#fff" stroke="var(--contrast)" stroke-dasharray="4 3" stroke-width="1.5"')+sumbu
  return [hint('Sumbu tegak: f(x, θ) = 1 + θx/4. Batasnya a = θ/2 dan b = 2 + θ.')+svg(312,214,isi,`Integral dari ${number(a(q),2)} sampai ${number(b(q),2)} berubah ketika θ naik ${number(e,1)}.`)+kunci([['Batas kanan, bertambah','var(--gold)'],['Batas kiri, terbuang','#fff'],['Kurva naik','var(--sand)']])+metrics(['Laju rata-rata',number(R,3)],['Laju sesaat',number(S,3)]),
    `Batas kanan ${number(K,3)}, batas kiri ${number(L,3)}, kurva ${number(I,3)}. Jumlahnya ${number(S,3)}, yaitu laju sesaat di θ = ${number(q,1)}. Laju rata-rata dari θ = ${number(q,1)} sampai ${number(z,1)} adalah ${number(R,3)}.`]
}])

define('gundukan','2.4',0,'gundukan','Gundukan yang menyempit','Atur y dan x.',[
  [{y:80,x:30},'Gundukan lebar','Di x = 0,3 tingginya 1,25. Luas gundukannya 1.','Sempitkan sampai y = 0,4'],
  [{y:40,x:30},'Makin tinggi','Di x = 0,3 tingginya sekarang 2,5. Luasnya tetap 1.','Sempitkan sampai y = 0,2'],
  [{y:20,x:30},'Sudah lewat','Gundukannya sekarang di kiri x = 0,3, jadi tinggi di sana 0 dan tetap 0 untuk y yang lebih kecil. Luasnya masih 1. Tekan “Atur sendiri” untuk memilih x lain.']
],()=>[range('y','Lebar y, dalam perseratus',5,100,80,'',5)+range('x','Titik x, dalam perseratus',5,95,30,'',5),({y,x})=>{
  const w=y/100,c=x/100,h=1/w,v=c<w?h:0,{X,Y,latar,sumbu}=bidang(0,1,20.5,{tx:[0,.25,.5,.75,1],ty:[0,5,10,15,20],lab:'x',h:214})
  const isi=latar+kotak(X(0),Y(h),X(w)-X(0),Y(0)-Y(h),EMAS)+kurva(t=>1/t,X,Y,1/20.5,1,'stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="6 4"',200)+sumbu+garis(X(c),Y(0),X(c),12,'stroke="var(--muted)" stroke-dasharray="3 3"')+titik(X(c),Y(v),true,'var(--contrast)',5.5)
  return [hint('Sumbu tegak: tinggi gundukan h(x, y). Kurva putus-putus 1/x adalah batas yang didekati gundukan untuk semua y positif, bukan hanya y yang bisa dipilih di sini.')+svg(312,214,isi,`Gundukan setinggi ${number(h,2)} dari 0 sampai ${number(w,2)}. Di x = ${number(c,2)} tingginya ${number(v,2)}.`)+metrics(['Luas gundukan','1'],[`Tinggi di x = ${number(c,2)}`,number(v,2)]),
    v?`Lebar ${number(w,2)} × tinggi ${number(h,2)}${Math.abs(h*100-Math.round(h*100))<1e-9?'':' (dibulatkan)'} = 1. Titik x masih di bawah gundukan.`:c===w?`Titik x tepat di tepi gundukan. Gundukannya berhenti sebelum x = ${number(c,2)}, jadi tingginya 0.`:`Untuk semua y yang lebih kecil dari ${number(c,2)}, tinggi di titik ini 0. Limitnya 0, padahal luasnya selalu 1.`]
}])

define('payung','2.4',0,'payung','Payung untuk turunan','Atur δ₀ dan λ.',[
  [{d:2,z:0},'λ tepat 1','Kurva ungu ada di bawah payung di semua x.','Geser λ ke ujung kiri selang'],
  [{d:2,z:-10},'λ paling kecil','λ = 0,8. Kurvanya lebih tinggi, tetapi masih di bawah payung yang sama.','Geser λ ke ujung kanan'],
  [{d:2,z:10},'λ paling besar','λ = 1,2. Ekornya lebih panjang, dan payungnya tetap cukup.','Lebarkan selangnya'],
  [{d:5,z:10},'δ₀ = 0,5','Selang yang lebih lebar memerlukan payung yang lebih tinggi. Luasnya tetap berhingga. Tekan “Atur sendiri” untuk mencoba yang lain.']
],()=>[range('d','Lebar δ₀, dalam persepuluh',1,8,2)+range('z','Letak λ: −10 kiri, 10 kanan',-10,10,0),({d,z})=>{
  const D=d/10,l=1+D*z/10,s=1+D,c=1-D,f=x=>Math.abs(x/l**2*(x/l-1)*Math.exp(-x/l)),g=x=>x*Math.exp(-x/s)/c**2*(x/c+1),P=seq(121,i=>i/10),m=rapih(Math.max(...P.map(g))),luas=(2*s**3/c+s**2)/c**2
  const {X,Y,latar,sumbu}=bidang(0,12,m,{tx:[0,3,6,9,12],ty:[0,m/2,m],lab:'x',h:204,kiri:46})
  return [hint('Sumbu tegak: besar turunan dari x × kepadatan eksponensial terhadap λ. Skalanya mengikuti payung.')+svg(312,204,latar+luasan(g,X,Y,0,12,'fill="var(--sand)"')+sumbu+kurva(g,X,Y,0,12,'stroke="var(--contrast)" stroke-width="2.5" stroke-dasharray="7 4"')+kurva(f,X,Y,0,12,'stroke="var(--accent)" stroke-width="3"',240),`Kurva turunan untuk λ = ${number(l,2)} berada di bawah payung. Luas payung ${number(luas,2)}.`)+kunci([['Besar turunan','var(--accent)'],['Payung g','var(--contrast)']])+metrics(['λ yang dipilih',number(l,2)],['Luas payung',number(luas,2)]),
    `Payungnya sama untuk semua λ dari ${number(c,1)} sampai ${number(s,1)}. Kalau δ₀ mencapai 1, pembaginya nol dan payung ini tidak bisa dipakai.`]
}])

define('seragam','2.4',0,'seragam','Kurva di semua θ','Atur n dan c.',[
  [{n:5,c:20},'Baru enam suku','Indeks 0 sampai 5 memberi enam turunan. Di θ = 0,2 jumlahnya 6 × 0,8⁵ = 1,96608. Nilai ini boleh melebihi 1, dan masih jauh dari 0.','Naikkan n menjadi 20'],
  [{n:20,c:20},'Dua puluh satu suku','Nilai terbesar dari c ke kanan tinggal sekitar 0,24.','Naikkan n menjadi 60'],
  [{n:60,c:20},'Hampir 0 untuk semua θ ≥ c','Nilai terbesarnya kurang dari 0,0001. Di kiri c, kurvanya justru makin curam.','Geser c ke 0,02'],
  [{n:60,c:2},'Terlalu dekat dengan 0','Di θ = 0,02 nilainya sekitar 18,2. Makin dekat c ke 0, makin besar n yang dibutuhkan. Tekan “Atur sendiri” untuk mencobanya.']
],()=>[range('n','Suku terakhir n',1,200,5)+range('c','Batas kiri c, dalam perseratus',1,60,20),({n,c})=>{
  const k=c/100,f=t=>(n+1)*(1-t)**n,v=f(k),m=rapih(n+1),{X,Y,latar,sumbu}=bidang(0,1,m,{tx:[0,.25,.5,.75,1],ty:[0,m/2,m],lab:'θ',h:204,kiri:46})
  return [hint('Sumbu tegak: Sₙ(θ), jumlah turunan peluang berindeks 0 sampai n. Skalanya berubah mengikuti n. Daerah terang adalah θ dari c ke kanan.')+svg(312,204,kotak(X(k),12,X(1)-X(k),Y(0)-12,'fill="var(--sand)"')+latar+sumbu+kurva(f,X,Y,0,1,'stroke="var(--accent)" stroke-width="3"',400)+garis(X(k),12,X(k),Y(0),'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="5 4"')+titik(X(k),Y(v),true,'var(--contrast)',5.5),`Kurva S dengan n = ${n}. Di θ = ${number(k,2)} nilainya ${v<1e-4?'kurang dari 0,0001':number(v,4)}.`)+metrics(['Terbesar untuk θ ≥ c',v<1e-4?'< 0,0001':number(v,v<10?4:2)],['Di dekat θ = 0',number(n+1)]),
    `(${n} + 1) × (1 − ${number(k,2)}) pangkat ${n} ${v<1e-4?'< 0,0001':'≈ '+number(v,v<10?4:2)}. Di dekat θ = 0, nilainya mendekati ${number(n+1)}, dan angka itu terus membesar.`]
}])
// §2.6 Miscellanea
define('koin','2.6',0,'koin','Peluang di dalam G(s)','Atur koin dan s.',[
  [{n:2,p:50,s:0},'Baca di s = 0','G(0) = 0,25, yaitu peluang 0 kepala. Kemiringannya 0,5, yaitu peluang tepat 1 kepala.','Geser s ke 1'],
  [{n:2,p:50,s:10},'Baca di s = 1','G(1) = 1, jumlah semua peluang. Kemiringannya 1, yaitu rata-rata jumlah kepala. Itu bukan peluang 1 kepala.','Lempar empat koin'],
  [{n:4,p:50,s:0},'Empat koin','Koefisiennya berubah, tetapi cara membacanya sama. Di s = 0, nilainya 0,0625 dan kemiringannya 0,25. Tekan “Atur sendiri” untuk mencoba koin yang tidak seimbang.']
],()=>[range('n','Jumlah koin n',1,6,2)+range('p','Peluang kepala',0,100,50,'%',5)+range('s','Letak s, dalam persepuluh',0,10,0),({n,p,s})=>{
  const q=p/100,z=s/10,G=t=>(1-q+q*t)**n,k=n*q*(1-q+q*z)**(n-1),v=G(z),B=seq(n+1,i=>binom(n,q,i)),L=264/(n+1),G4=x=>x<1&&x>1-5e-5?'> 0,9999':angka(x,4),sama=x=>(Math.abs(x*1e4-Math.round(x*1e4))<1e-9?'= ':'≈ ')+angka(x,4)
  const atasG=svg(312,128,teks(36,15,'Peluang jumlah kepala, dalam persen','font-size="14" font-weight="650"')+B.map((b,i)=>kotak(40+L*(i+.5)-Math.min(18,L*.36),104-72*b,Math.min(36,L*.72),72*b,i===0&&s===0||i===1&&s===0?EMAS:UNGU)+teks(40+L*(i+.5),98-72*b,(b>0&&b<5e-4?'<0,1':b<1&&b>.9995?'>99,9':number(b*100,1)),tengah+' font-size="12.5"')+teks(40+L*(i+.5),121,i,tengah+' font-size="13"')).join('')+garis(36,104,304,104,'stroke="var(--ink)"'),`Peluang jumlah kepala dari ${n} koin: ${B.map(b=>angka(b,4)).join('; ')}.`)
  const {X,Y,latar,sumbu}=bidang(0,1,1.08,{tx:[0,.25,.5,.75,1],ty:[0,.25,.5,.75,1],lab:'s',h:196}),T=t=>v+k*(t-z),batas=k?[Math.max(0,z-v/k),Math.min(1,z+(1.08-v)/k)]:[0,1]
  const g=svg(312,196,latar+sumbu+kurva(G,X,Y,0,1)+garis(X(batas[0]),Y(T(batas[0])),X(batas[1]),Y(T(batas[1])),'stroke="var(--contrast)" stroke-width="2.5" stroke-dasharray="7 4"')+titik(X(z),Y(v),true,'var(--contrast)',5.5),`Kurva G(s). Di s = ${number(z,1)} nilainya ${G4(v)} dan kemiringannya ${angka(k,4)}.`)
  return [hint('Atas: peluang. Bawah: G(s), dengan garis singgung putus-putus di s yang dipilih.')+`<div class="berdampingan">${atasG}${g}</div>`+metrics([`G(${number(z,1)})`,G4(v)],['Kemiringan di sana',angka(k,4)]),
    s===0?`Nilainya P(X = 0) ${sama(B[0])}. Kemiringannya P(X = 1) ${sama(B[1])}.`:s===10?`Nilainya jumlah semua peluang, 1. Kemiringannya E(X) = ${n} × ${number(q,2)} = ${number(n*q,2)}.`:`Di antara 0 dan 1, angka ini campuran semua peluang. Baca peluang di s = 0 dan rata-rata di s = 1.`]
}])

define('deret','2.6',0,'deret','Besar setiap suku','Atur t dan r.',[
  [{t:50,N:4},'t = 0,5, sampai r = 4','Suku eksponensial selalu menjadi setengahnya, dan jumlahnya menuju 2. Suku lognormal sudah mulai naik: suku r = 4 sekitar 7,76, dan jumlah kelima sukunya sekitar 12,39.','Lihat sampai r = 12'],
  [{t:50,N:12},'Suku lognormal terus naik','Sukunya hanya mengecil sekali di awal, lalu membesar tanpa batas. Deret dengan suku seperti itu tidak konvergen.','Kecilkan t menjadi 0,05'],
  [{t:5,N:12},'t yang sangat kecil','Suku lognormal turun sampai r = 5, lalu tetap naik. Ini terjadi untuk setiap t selain 0. Tekan “Atur sendiri” untuk mencoba t lain.']
],()=>[range('t','Nilai t, dalam perseratus',5,120,50,'',5)+range('N','Suku terakhir r',0,12,4),({t,N})=>{
  const v=t/100,le=r=>r*Math.log10(v),ll=r=>r*Math.log10(v)+(r*r/2)/Math.LN10-Math.log10(faktorial(r)),{X,Y,latar,sumbu,d}=bidang(0,12,25,{min:-17,tx:[0,2,4,6,8,10,12],ty:[-15,0,15],lab:'r',h:214,kiri:46,fy:x=>x?'10'+atas(x):'1'})
  const S=sum(seq(N+1,r=>10**le(r))),Q=sum(seq(N+1,r=>10**ll(r)))
  const isi=latar+garis(46,d,300,d,'stroke="var(--ink)"')+garis(46,Y(0),300,Y(0),'stroke="var(--muted)"')+sumbu.replace(/<line[^>]*\/>/,'')+seq(N+1,r=>titik(X(r),Y(le(r)),true,'var(--accent)',4.5)+`<path d="M${X(r).toFixed(1)} ${(Y(ll(r))-6).toFixed(1)}l6 10h-12z" fill="var(--contrast)"/>`).join('')
  const ya=x=>x<1e6?number(x,4):'≈ '+ilmiah(x)
  return [hint('Sumbu tegak: besar satu suku, bukan jumlahnya. Skalanya skala log: naik satu garis berarti 10¹⁵ kali lebih besar.')+svg(312,214,isi,`Besar suku ke-0 sampai ke-${N} untuk t = ${number(v,2)}. Suku terakhir eksponensial ${angka(10**le(N),4)}, lognormal ${angka(10**ll(N),4)}.`)+kunci([['Eksponensial, lingkaran','var(--accent)'],['Lognormal, segitiga','var(--contrast)']])+metrics([`Suku r = ${N}, eksponensial`,angka(10**le(N),4)],[`Suku r = ${N}, lognormal`,ya(10**ll(N))])+metrics(['Jumlah eksponensial',number(S,4)],['Jumlah lognormal',ya(Q)]),
    (v<1?`Jumlah eksponensial menuju 1 ÷ (1 − ${number(v,2)}) ${Math.abs(1e4/(1-v)-Math.round(1e4/(1-v)))<1e-6?'=':'≈'} ${number(1/(1-v),4)}.`:`Untuk t = ${number(v,2)}, suku eksponensial tidak mengecil, jadi MGF‑nya tidak ada di sini.`)+' Suku lognormal akhirnya selalu membesar.']
}])

define('lingkaran','2.6',0,'lingkaran','Titik pada lingkaran','Atur putaran.',[
  [{a:0},'Belum diputar','Semua titik ada di 1, jadi rata-ratanya juga 1.','Putar 90° per kepala'],
  [{a:90},'Seperempat putaran','Nilai 0 ada di kanan, 1 di atas, dan 2 di kiri. Kanan dan kiri sama-sama berbobot ¼, jadi tarikannya saling meniadakan. Atas berbobot ½, jadi titik seimbangnya setengah jalan ke atas, di 0,5i.','Putar 180° per kepala'],
  [{a:180},'Setengah putaran','Nilai 0 dan 2 ada di 1, sedangkan nilai 1 ada di −1. Beratnya sama, jadi titik seimbangnya 0.','Putar 360° per kepala'],
  [{a:360},'Satu putaran penuh','Semua titik kembali ke 1. Nilai bulat tidak bisa dibedakan dari t = 0. Tekan “Atur sendiri” untuk mencoba sudut lain.']
],()=>[range('a','Putaran per kepala',0,360,0,'°',15),({a})=>{
  const t=a*Math.PI/180,P=[.25,.5,.25],c=sum(P.map((p,x)=>p*Math.cos(t*x))),s=sum(P.map((p,x)=>p*Math.sin(t*x))),R=76,cx=156,cy=116,U=v=>cx+R*v,V=v=>cy-R*v
  const grup={};P.forEach((p,x)=>{const k=((a*x)%360);(grup[k]=grup[k]||{x:[],p:0}).x.push(x);grup[k].p+=p})
  // Angka ditulis di luar lingkaran, supaya tidak tertutup belah ketupat di titik seimbang.
  const isi=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--accent)" stroke-width="2"/>`+garis(U(-1.1),cy,U(1.1),cy,'stroke="var(--muted)"')+garis(cx,V(-1.1),cx,V(1.1),'stroke="var(--muted)"')+Object.entries(grup).map(([k,g])=>{const w=k*Math.PI/180,C=Math.cos(w),Q=Math.sin(w),x=U(C),y=V(Q),r=15*Math.sqrt(g.p),m=R+r+12;return garis(x,y,U(c),V(s),'stroke="var(--contrast)" stroke-dasharray="3 3"')+`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" ${UNGU}/>`+teks(cx+m*C,cy-m*Q+5,g.x.join(', '),`text-anchor="${C>.5?'start':C<-.5?'end':'middle'}" font-size="14" font-weight="650"`)}).join('')+`<path d="M${U(c).toFixed(1)} ${(V(s)-7).toFixed(1)}l7 7l-7 7l-7 -7z" fill="var(--contrast)" stroke="#fff" stroke-width="1.5"/>`
  const im=nol(s),re=nol(c),b=Math.hypot(re,im)
  return [hint('Lingkaran besar berjari-jari 1. Angka di luar lingkaran adalah jumlah kepala, dan luas titiknya sebanding dengan peluang. Belah ketupat: titik seimbang.')+svg(312,232,isi,`Titik seimbang di ${number(re,3)} mendatar dan ${number(im,3)} tegak.`)+metrics(['φ(t)',number(re,3)+(im<0?' − ':' + ')+number(Math.abs(im),3)+'i'],['Jarak dari pusat',number(b,3)]),
    `t = ${number(t,3)} radian. Bagian mendatar ¼ + ½ cos t + ¼ cos 2t. Bagian tegak, yang mengalikan i, ½ sin t + ¼ sin 2t. Jaraknya tidak pernah lebih dari 1.`]
}])

// CDF untuk kepadatan (1 − cos x)/(πx²), dihitung sekali dengan aturan Simpson.
const SEGITIGA=(()=>{const f=x=>x?(1-Math.cos(x))/(Math.PI*x*x):.5/Math.PI,h=.05,F=[.5];for(let i=0;i<240;i++)F.push(F[i]+h/6*(f(i*h)+4*f((i+.5)*h)+f((i+1)*h)));return x=>{const a=Math.abs(x)/h,i=Math.min(239,Math.floor(a)),v=F[i]+(F[i+1]-F[i])*(a-i);return x<0?1-v:v}})()
const GERIGI=x=>{const K=Math.floor(Math.abs(x)/Math.PI+1e-9);let m=0;for(let k=1;k<=K;k+=2)m+=2/(Math.PI*k)**2;if(x>=0)return .75+m;const Kk=Math.ceil(Math.abs(x)/Math.PI-1e-9)-1;let s=0;for(let k=1;k<=Kk;k+=2)s+=2/(Math.PI*k)**2;return .25-s}
define('lokal','2.6',0,'lokal','Sama di dekat nol','Atur t.',[
  [{t:5},'Di t = 0,5','Keduanya 0,5. Di antara −1 dan 1, kedua garis berimpit.','Geser ke t = 1'],
  [{t:10},'Di t = 1','Keduanya 0. Sampai di sini belum ada bedanya.','Geser ke t = 2'],
  [{t:20},'Di t = 2','Yang pertama tetap 0, yang kedua sudah kembali ke 1. Distribusinya memang berbeda, seperti terlihat di CDF. Tekan “Atur sendiri” untuk menggeser t.']
],()=>[range('t','Nilai t, dalam persepuluh',-40,40,5),({t})=>{
  const v=t/10,f=x=>Math.max(1-Math.abs(x),0),g=x=>{const r=Math.abs(x)%2;return r<=1?1-r:r-1},A=bidang(-4,4,1.12,{tx:[-4,-2,0,2,4],ty:[0,.5,1],lab:'t',h:150}),C=bidang(-10,10,1.05,{tx:[-10,-5,0,5,10],ty:[0,.5,1],lab:'x',h:164}),zig=seq(9,i=>A.X(i-4).toFixed(1)+' '+A.Y(i%2?0:1).toFixed(1)).join('L')
  const a=svg(312,150,kotak(A.X(-1),12,A.X(1)-A.X(-1),A.Y(0)-12,'fill="var(--sand)"')+A.latar+A.sumbu+`<path d="M${zig}" fill="none" stroke="var(--contrast)" stroke-width="2.5" stroke-dasharray="7 4"/>`+`<path d="M${[[-4,0],[-1,0],[0,1],[1,0],[4,0]].map(([x,y])=>A.X(x)+' '+A.Y(y)).join('L')}" fill="none" stroke="var(--accent)" stroke-width="3"/>`+titik(A.X(v),A.Y(f(v)),true,'var(--accent)',5.5)+titik(A.X(v),A.Y(g(v)),true,'var(--contrast)',4),`Dua fungsi karakteristik. Di t = ${number(v,1)} nilainya ${number(f(v),2)} dan ${number(g(v),2)}.`)
  const lompat=[-10,-3*Math.PI,-Math.PI,0,Math.PI,3*Math.PI,10],c=svg(312,164,C.latar+C.sumbu+seq(6,i=>garis(C.X(lompat[i]),C.Y(GERIGI(lompat[i])),C.X(lompat[i+1]),C.Y(GERIGI(lompat[i])),'stroke="var(--contrast)" stroke-width="2.5"')+(i?titik(C.X(lompat[i]),C.Y(GERIGI(lompat[i])),true,'var(--contrast)',3.5):'')).join('')+kurva(SEGITIGA,C.X,C.Y,-10,10,'stroke="var(--accent)" stroke-width="3"'),'Dua CDF. Yang pertama naik mulus, yang kedua berbentuk tangga dengan lompatan terbesar di 0.')
  return [hint('Atas: fungsi karakteristik, daerah terang |t| ≤ 1. Bawah: CDF kedua distribusi.')+`<div class="berdampingan">${a}${c}</div>`+kunci([['Pertama, kontinu','var(--accent)'],['Kedua, diskret','var(--contrast)']])+metrics([`φ₁(${number(v,1)})`,number(f(v),2)],[`φ₂(${number(v,1)})`,number(g(v),2)]),
    Math.abs(v)<=1?'Di daerah terang, keduanya sama: 1 − |t|. Dari sini saja kamu tidak bisa membedakannya.':Math.abs(f(v)-g(v))<1e-9?'Di titik ini keduanya kebetulan sama lagi, tetapi di sekitarnya berbeda.':`Selisihnya ${number(Math.abs(f(v)-g(v)),2)}. Nilai di luar daerah terang inilah yang membedakan distribusinya.`]
}])

define('mirip','2.6',0,'mirip','Tiga cara melihat','Pilih tampilan dan titik.',[
  [{v:0,u:55},'Lihat kepadatannya','Di x = 0,25 tingginya 0,387 dan 0,58. Bedanya terlihat.','Lihat selisih K₂ dan K₁'],
  [{v:1,u:25},'Selisih yang hampir nol','Puncak positifnya sekitar 1,3376 per satu miliar, di t = 0,25. Nilai mutlaknya sedikit lebih besar lagi di t = 0,75, tetapi bedanya tidak terlihat di sini.','Lihat fungsi karakteristiknya'],
  [{v:2,u:50},'Di t = 2π','Bagian imajinernya 0 untuk yang pertama dan sekitar 0,25 untuk yang kedua. Bedanya terlihat lagi. Tekan “Atur sendiri” untuk memeriksa titik lain.']
],()=>[pick('v','Tampilan',['Kepadatan','Selisih K₂ − K₁','Bagian imajiner φ'],0)+range('u','Letak titik, persen lebar gambar',0,100,55),({v,u})=>{
  const m=+v,a=u/100,ekor=.5*Math.exp(-2*Math.PI**2)
  if(m===0){const x=nol(-2.5+5*a),f=gauss,g=z=>gauss(z)*(1+.5*Math.sin(2*Math.PI*z)),{X,Y,latar,sumbu}=bidang(-2.5,2.5,.66,{tx:[-2,-1,0,1,2],ty:[0,.2,.4,.6],lab:'x',h:204})
    return [hint('Sumbu tegak: kepadatan')+svg(312,204,latar+sumbu+kurva(g,X,Y,-2.5,2.5,'stroke="var(--contrast)" stroke-width="2.5"',300)+kurva(f,X,Y,-2.5,2.5,'stroke="var(--accent)" stroke-width="3" stroke-dasharray="7 4"')+titik(X(x),Y(f(x)),true,'var(--accent)',5)+titik(X(x),Y(g(x)),true,'var(--contrast)',5),`Dua kepadatan. Di x = ${number(x,2)}: ${number(f(x),3)} dan ${number(g(x),3)}.`)+kunci([['f₁, normal standar','var(--accent)'],['f₂, bergelombang','var(--contrast)']])+metrics([`f₁(${number(x,2)})`,number(f(x),3)],[`f₂(${number(x,2)})`,number(g(x),3)]),`Di x = ${number(x,2)}, f₂ adalah ${number(1+.5*Math.sin(2*Math.PI*x),3)} kali f₁.`]}
  if(m===1){const D=z=>Math.log1p(ekor*Math.sin(2*Math.PI*z))*1e9,d=nol(D(a)),{X,Y,latar,sumbu,d:dasar}=bidang(0,1,1.6,{min:-1.6,tx:[0,.25,.5,.75,1],ty:[-1.5,-.75,0,.75,1.5],lab:'t',h:204,kiri:50})
    return [hint('Sumbu tegak: K₂(t) − K₁(t), dalam satuan sepermiliar (10⁻⁹). Polanya berulang setiap t bertambah 1.')+svg(312,204,latar+garis(50,dasar,300,dasar,'stroke="var(--ink)"')+sumbu+kurva(D,X,Y,0,1,'stroke="var(--contrast)" stroke-width="3"')+titik(X(a),Y(d),true,'var(--contrast)',5.5),`Selisih fungsi pembangkit kumulan, K₂(t) − K₁(t), di t = ${number(a,2)} adalah ${number(d,4)} sepermiliar.`)+metrics(['K₁(t) = t²/2',number(a*a/2,4)],['Selisih',Math.abs(d)<5e-5?'0':number(d,4)+' × 10⁻⁹']),`Kalau K₂ digambar bersama K₁ dengan skala biasa, kedua garis tampak berimpit. ${Math.abs(d)<5e-5?'Di titik ini selisihnya tepat 0.':'Selisihnya tidak nol, tetapi jauh di bawah satu piksel.'}`]}
  const t=4*Math.PI*a,g=z=>.25*(Math.exp(-((z-2*Math.PI)**2)/2)-Math.exp(-((z+2*Math.PI)**2)/2)),w=g(t),{X,Y,latar,sumbu}=bidang(0,4*Math.PI,.3,{tx:[0,Math.PI,2*Math.PI,3*Math.PI,4*Math.PI],ty:[0,.1,.2,.3],lab:'t',h:204,fx:z=>['0','π','2π','3π','4π'][Math.round(z/Math.PI)]}),kecil=x=>x===0||x===1?String(x):'≈ '+angka(x,4)
  return [hint('Sumbu tegak: bagian imajiner. Bagian realnya sama untuk keduanya, e pangkat −t²/2.')+svg(312,204,latar+sumbu+garis(X(0),Y(0),X(4*Math.PI),Y(0),'stroke="var(--accent)" stroke-width="3.5"')+kurva(g,X,Y,0,4*Math.PI,'stroke="var(--contrast)" stroke-width="3"')+titik(X(t),Y(0),true,'var(--accent)',5)+titik(X(t),Y(w),true,'var(--contrast)',5),`Bagian imajiner di t = ${number(t,2)}: 0 untuk yang pertama dan ${kecil(w)} untuk yang kedua.`)+kunci([['φ₁, selalu 0','var(--accent)'],['φ₂','var(--contrast)']])+metrics(['Bagian real keduanya',kecil(Math.exp(-t*t/2))],['Bagian imajiner φ₂',kecil(w)]),
    `t = ${number(a*4,2)}π ≈ ${number(t,2)}. Puncaknya dekat 2π, sesuai dengan irama gelombang pada f₂.`]
}])
// Baris ringkas di atas pengatur ditulis learn.js sebagai "nama = nilai". Kalau nilainya hampiran atau batas, tanda samanya dibuang.
const rapikanStatus=new MutationObserver(M=>{for(const e of new Set(M.map(m=>m.target.nodeType===1?m.target:m.target.parentElement))){if(!e?.classList.contains('peek'))continue;const a=e.textContent,b=a.replace(/ = ([≈<>])/g,' $1');if(a!==b)e.textContent=b}})
if($('main'))rapikanStatus.observe($('main'),{childList:true,subtree:true})
init()
