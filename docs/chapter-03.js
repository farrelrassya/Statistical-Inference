'use strict'
// Alat gambar dan angka yang dipakai semua kegiatan Bab 3.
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
// Peluang yang sangat kecil tetap ditulis dengan angkanya, misalnya kalau dipakai sebagai pembagi.
const kiraKecil=(p,q=1-p)=>p>0&&p<5e-5?'≈ '+ilmiah(p):kira(p,q)
// Peluang di luar gambar. Nilai positif tidak pernah ditulis sebagai 0.
const ekorTeks=v=>(v<5e-5?'':'sekitar ')+lisan(v)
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
// Titik tempat fungsi turun f memotong tinggi m. Kurva digambar mulai dari sana, bukan diratakan di tepi gambar.
const potongTurun=(f,m,a,b)=>{for(let i=0;i<60;i++){const c=(a+b)/2;if(f(c)>m)a=c;else b=c}return b}
// Batas sumbu yang enak dibaca.
const rapih=v=>{const p=10**Math.floor(Math.log10(v));return p*[1,2,3,4,6,8,10].find(k=>k*p>=v-1e-12)}

// Fungsi peluang. Semua dihitung lewat logaritma supaya angka besar tidak meluap.
const lgamma=x=>{if(x<.5)return Math.log(Math.PI/Math.sin(Math.PI*x))-lgamma(1-x);if(Number.isInteger(x)&&x<171)return Math.log(faktorial(x-1));x--;let a=.99999999999980993;[676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61502916214059,12.507343278686905,-.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7].forEach((c,i)=>a+=c/(x+i+1));const t=x+7.5;return .5*Math.log(2*Math.PI)+(x+.5)*Math.log(t)-t+Math.log(a)}
const lpilih=(n,k)=>lgamma(n+1)-lgamma(k+1)-lgamma(n-k+1)
const xlogy=(x,y)=>x===0?0:x*Math.log(y)
const bino=(n,p,k)=>k<0||k>n?0:Math.exp(lpilih(n,k)+xlogy(k,p)+(n-k===0?0:(n-k)*Math.log1p(-p)))
const poi=(l,k)=>k<0?0:l===0?+(k===0):Math.exp(k*Math.log(l)-l-lgamma(k+1))
const negbin=(r,p,y)=>y<0?0:Math.exp(lpilih(r+y-1,y)+r*Math.log(p)+(y?y*Math.log1p(-p):0))
const hiper=(N,M,K,x)=>x<Math.max(0,K-N+M)||x>Math.min(K,M)?0:Math.exp(lpilih(M,x)+lpilih(N-M,K-x)-lpilih(N,K))
// Ekor dijumlahkan langsung dari suku positif, tidak lewat 1 dikurangi jumlah lain.
const poiEkor=(l,m)=>{if(m<=0)return 1;let t=poi(l,m),s=0,k=m;while(t>0&&(k<l||t>s*1e-17)){s+=t;k++;t*=l/k}return Math.min(1,s)}
const poiSampai=(l,m)=>{let s=0;for(let k=m;k>=0;k--)s+=poi(l,k);return Math.min(1,s)}
// Ekor atas normal standar. Pecahan berlanjut dipakai untuk z besar.
const ekorZ=z=>{if(z<0)return 1-ekorZ(-z);if(z<2.5)return .5-pusat(z)/2;let f=0;for(let k=80;k>0;k--)f=k/(z+f);return gauss(z)/(z+f)}
const Phi=z=>ekorZ(-z)
// CDF gamma bentuk a, skala 1: deret untuk x kecil, pecahan berlanjut untuk x besar. Mengembalikan [bawah, atas].
const gammaInc=(a,x)=>{if(x<=0)return [0,1];const w=Math.exp(a*Math.log(x)-x-lgamma(a));if(x<a+1){let s=1/a,t=s;for(let k=1;k<2000&&t>s*1e-17;k++){t*=x/(a+k);s+=t}return [w*s,1-w*s]}let b=x+1-a,c=1e300,d=1/b,h=d;for(let i=1;i<2000;i++){const an=-i*(i-a);b+=2;d=1/(an*d+b);c=b+an/c;const e=d*c;h*=e;if(Math.abs(e-1)<1e-16)break}return [1-w*h,w*h]}
const gammaPdf=(a,b)=>x=>x<0?0:x===0?(a<1?Infinity:a===1?1/b:0):Math.exp((a-1)*Math.log(x)-x/b-lgamma(a)-a*Math.log(b))
const betaPdf=(a,b)=>x=>x<0||x>1?0:x===0?(a<1?Infinity:a===1?b:0):x===1?(b<1?Infinity:b===1?a:0):Math.exp((a-1)*Math.log(x)+(b-1)*Math.log1p(-x)+lgamma(a+b)-lgamma(a)-lgamma(b))
// Batang peluang untuk nilai bulat, sebagai luas persegi panjang dengan lebar hampir 1.
const batang=(P,X,Y,mulai,warna,w=.8)=>P.map((q,i)=>q>0?kotak(X(mulai+i-w/2),Y(q),X(w)-X(0),Y(0)-Y(q),warna(mulai+i)):'').join('')
// Tanda sumbu bulat dengan jarak yang muat.
const sumbuBulat=(a,b,maks=8)=>{const s=[1,2,3,5,10,20,25,50,100,200,500].find(s=>(b-a)/s<=maks);const o=[];for(let v=Math.ceil(a/s)*s+0;v<=b;v+=s)o.push(v===0?0:v);return o}

// Diagram batang untuk peluang nilai bulat. P[i] adalah peluang nilai mulai+i. bulat: peluang pembanding yang digambar sebagai titik.
const petaBatang=(P,mulai,{lab='nilai',alt,warna=()=>UNGU,bulat=null,rata=null,h=208,a=mulai-.7,b=mulai+P.length-.3,puncakY=0})=>{
  const m=Math.min(1,rapih(Math.max(puncakY,...P,...(bulat||[0]))*1.04)),{X,Y,latar,sumbu}=bidang(a,b,m,{tx:sumbuBulat(Math.ceil(a),Math.floor(b)),ty:[0,m/2,m],lab,h,kiri:46}),w=Math.min(.82,26/(X(1)-X(0)))
  const isi=latar+batang(P,X,Y,mulai,warna,w)+sumbu+(bulat?bulat.map((q,i)=>q>0?`<circle cx="${X(mulai+i).toFixed(1)}" cy="${Y(q).toFixed(1)}" r="${Math.min(4.2,Math.max(2,(X(1)-X(0))*.3)).toFixed(1)}" fill="#fff" stroke="var(--contrast)" stroke-width="2"/>`:'').join(''):'')+(rata===null?'':garis(X(rata),8,X(rata),Y(0),'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="5 4"'))
  return svg(312,h,isi,alt)
}

// Kurva yang bisa keluar dari atas gambar. Garisnya berhenti tepat di tepi, tidak diratakan. Mengembalikan [gambar, terpotong].
const kurvaBatas=(f,X,Y,a,b,m,o='stroke="var(--accent)" stroke-width="3"',n=240)=>{
  const dalam=t=>f(t)<=m,tepi=(p,q)=>{for(let i=0;i<50;i++){const c=(p+q)/2;if(dalam(c)===dalam(p))p=c;else q=c}return dalam(p)?p:q}
  let bagian=[],kini=[],potong=false;const T=seq(n+1,i=>a+(b-a)*i/n)
  T.forEach((t,i)=>{
    const d=dalam(t);if(!d)potong=true
    if(i&&d!==dalam(T[i-1])){const c=tepi(T[i-1],t);kini.push(c);if(!d){bagian.push(kini);kini=[]}}
    if(d)kini.push(t)
  })
  if(kini.length)bagian.push(kini)
  return [bagian.map(k=>`<path d="M${k.sort((x,y)=>x-y).map(t=>X(t).toFixed(1)+' '+Y(f(t)).toFixed(1)).join('L')}" fill="none" stroke-linejoin="round" ${o}/>`).join(''),potong]
}
const putus=(x,y0,y1)=>garis(x,y0,x,y1,'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="5 4"')
const TIPIS='stroke="var(--edge)" stroke-width="1.5"',PUTUS='stroke="var(--contrast)" stroke-width="2.2" stroke-dasharray="6 4"'
// Tulis angka dengan ≈ kalau dibulatkan.
const bulatkan=(x,d=2)=>{const r=Math.round(x*10**d)/10**d;return (Math.abs(r-x)<1e-9?'':'≈ ')+angka(x,d)}
// Lima angka penting, dengan bentuk ilmiah untuk nilai kecil atau besar.
const penting=(x,d=5)=>{if(x===0)return '0';const e=Math.floor(Math.log10(Math.abs(x)));return e<-2||e>5?ilmiah(x,d-1):number(x,Math.max(0,d-1-e))}
// Kurva pembanding selain yang sedang dipilih.
const tipis=(nilai,kini,nama='')=>{const a=nilai.filter(v=>v!==kini);return 'Kurva tipis: '+nama+daftar(a.map(v=>number(v,2)))+'.'}
// Sampul Bab 3: satu deret lemparan, dua aturan berhenti.
labs.lempar=root=>{
  root.innerHTML='<div class="kicker">Satu contoh deret 10 lemparan, dibaca dari kiri</div><div role="status" aria-atomic="true"></div><div class="btns"><button type="button" class="go"></button></div>'
  const D=[1,0,0,1,0,1,1,0,0,1],next=$('button',root)
  const isi=[
    ['5 masuk, 5 meleset','Bulatan penuh dengan tanda ✓ berarti masuk. Tekan tombol untuk memilih kapan kamu berhenti.','Berhenti setelah 10 lemparan'],
    ['Jumlah masuk: 5','Jumlah lemparan sudah ditentukan, yaitu 10. Yang berubah-ubah adalah jumlah yang masuk.','Berhenti setelah 3 masuk'],
    ['Jumlah lemparan: 6','Jumlah yang masuk sudah ditentukan, yaitu 3. Yang berubah-ubah adalah jumlah lemparan. Empat lemparan terakhir tidak pernah dilakukan.','Kembali ke deretnya']]
  function show(k){
    const s=D.map((v,i)=>{const x=33+60*(i%5),y=34+56*Math.floor(i/5),luar=k===2&&i>5,hitung=k&&v&&!luar
      return `<g${luar?' opacity=".32"':''}><circle cx="${x}" cy="${y}" r="21" fill="${v?(hitung?'var(--gold)':'var(--accent)'):'#fff'}" stroke="${hitung?'var(--contrast)':'var(--accent)'}" stroke-width="${hitung?3:1.8}"${luar?' stroke-dasharray="4 4"':''}/>`+teks(x,y+6,v?'✓':'✗',tengah+` font-size="17" font-weight="700"${v&&!hitung?' style="fill:#fff"':''}`)+'</g>'}).join('')+(k===2?`<path d="M${33+60*0+30} 62V118" stroke="var(--contrast)" stroke-width="3"/>`:'')
    $('[role=status]',root).innerHTML=svg(306,122,s,['Sepuluh lemparan: masuk pada lemparan 1, 4, 6, 7, dan 10','Semua 10 lemparan dihitung, 5 di antaranya masuk','Lemparan berhenti di lemparan ke-6, saat bola ketiga masuk'][k])+`<div class="tally3"><b>${isi[k][0]}</b><small>${isi[k][1]}</small></div>`
    next.textContent=isi[k][2];next.onclick=()=>show((k+1)%3)
  }
  show(0)
}
// §3.1 Mengenal keluarga distribusi
define('setelan','3.1',0,'setelan','Setelan mesin','Geser μ.',[
  [{mu:1000,x:1003},'Mesin disetel ke 1.000 gram','Ini satu anggota keluarga, dengan rata-rata μ = 1.000 gram. Garis tegak ada di x = 1.003 gram. Sekitar 27% paket seberat itu atau lebih.','Geser setelan ke 1.005 gram'],
  [{mu:1005,x:1003},'Kurvanya pindah 5 gram','Lebar dan tinggi puncaknya tetap. Hanya letaknya yang berubah. Sekarang sekitar 66% paket beratnya 1.003 gram atau lebih.','Geser setelan ke 990 gram'],
  [{mu:990,x:1003},'Setelan yang jauh lebih rendah','Di kurva ini 1.003 gram ada di ekor. Hanya sekitar 0,47% paket beratnya 1.003 gram atau lebih. Tekan “Atur sendiri” untuk mencoba setelan lain.']
],()=>[range('mu','Setelan μ',985,1015,1000,' gram')+range('x','Berat x yang dibaca',975,1025,1003,' gram'),({mu,x})=>{
  const f=m=>t=>gauss((t-m)/5)/5,{X,Y,latar,sumbu}=bidang(970,1030,.09,{tx:[970,985,1000,1015,1030],ty:[0,.04,.08],lab:'berat, gram',h:204}),t=f(mu)(x),z=(x-mu)/5,e=ekorZ(z)
  const isi=latar+luasan(f(mu),X,Y,x,1030,'fill="var(--sand)"')+sumbu+[985,990,995,1000,1005,1010,1015].filter(m=>m!==mu).map(m=>kurva(f(m),X,Y,970,1030,'stroke="var(--edge)" stroke-width="1.3"')).join('')+kurva(f(mu),X,Y,970,1030)+garis(X(mu),Y(0),X(mu),Y(f(mu)(mu)),'stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="5 4"')+garis(X(x),Y(0),X(x),Y(t),'stroke="var(--contrast)" stroke-width="3"')+tanda(X(x),Y(t))
  return [hint('Sumbu tegak: kepadatan per gram. Kurva normal terus memanjang melewati kedua tepi gambar. Luas seluruhnya 1.')+svg(312,204,isi,`Kurva normal dengan rata-rata ${number(mu)} gram dan simpangan baku 5 gram. Daerah mulai dari x = ${number(x)} gram ke kanan diarsir.`)+kunci([['Setelan yang dipilih','var(--accent)'],['Anggota lain','var(--edge)'],['Paket seberat x atau lebih','var(--sand)']])+metrics(['Selisih x − μ',number(x-mu)+' gram',number(Math.abs(z),1)+' simpangan baku'],['Peluang berat x atau lebih',z===0?'0,5':kira(e,1-e),'luas arsiran']),
    `${x===mu?`x tepat di pusat kurva, ${number(mu)} gram.`:`x = ${number(x)} gram ada ${number(Math.abs(x-mu))} gram di ${x>mu?'kanan':'kiri'} pusat.`} Penggeser μ memindahkan kurva. Penggeser x hanya memindahkan garis tegak dan batas arsirannya.`]
}])

// Setiap titik naik ke baris pertama yang tidak menyentuh titik lain. Ukurannya mengecil kalau tumpukannya terlalu tinggi.
const tumpuk=(xs,tinggi,r0=5)=>{
  const urut=xs.map((x,i)=>[x,i]).sort((a,b)=>a[0]-b[0])
  for(let r=r0;;r-=.3){
    const d=2*r+.8,baris=[],lev=Array(xs.length)
    for(const [x,i] of urut){let k=0;while(baris[k]!==undefined&&x-baris[k]<d)k++;baris[k]=x;lev[i]=k}
    if(baris.length*d<=tinggi||r<1.5)return {r,d,lev}
  }
}
define('ambil','3.1',0,'ambil','Rata-rata sampel','Ambil paket baru.',[
  [{mu:1002,n:5},'Lima paket pertama','Timbangan menunjukkan lima berat ini. Rata-ratanya sekitar 1.005,08 gram, tidak sama dengan μ = 1.002 gram.','Ambil 5 paket lain'],
  [{mu:1002,n:5,act:'baru'},'Lima paket lain','μ tidak berubah. Paketnya baru, jadi rata-rata sampelnya menjadi sekitar 1.003,22 gram.','Ambil 50 paket baru'],
  [{mu:1002,n:50,act:'baru'},'Lima puluh paket','Rata-ratanya sekitar 1.002,64 gram. Dengan lebih banyak paket, rata-rata sampel biasanya lebih dekat ke μ. Tekan “Atur sendiri” untuk mencoba sendiri.']
],()=>{
  const acak=undian(3101),normal=()=>{const u=acak(),v=acak();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};let Z=seq(50,normal),lalu=null
  return [range('mu','Rata-rata model μ',990,1010,1002,' gram')+range('n','Jumlah paket n',1,50,5)+button('baru','Ambil paket baru'),({mu,n},act)=>{
    if(act==='baru')Z=seq(50,normal)
    const D=Z.slice(0,n).map(z=>mu+5*z),r=sum(D)/n,X=skala(970,1030,16,296),ada=D.filter(d=>d>=970&&d<=1030),luar=n-ada.length,T=tumpuk(ada.map(X),112,n>20?4:5)
    const isi=garis(16,136,296,136,'stroke="var(--ink)"')+[970,985,1000,1015,1030].map(v=>garis(X(v),136,X(v),141,'stroke="var(--ink)"')+teks(Math.min(X(v),310-number(v).length*3.7),180,number(v),tengah+' font-size="13"')).join('')+garis(X(mu),12,X(mu),136,'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="6 4"')+ada.map((d,i)=>`<circle cx="${X(d).toFixed(2)}" cy="${(135-T.r-T.d*T.lev[i]).toFixed(2)}" r="${T.r.toFixed(2)}" fill="var(--accent)"/>`).join('')+`<path d="M${X(r).toFixed(1)} 139l-9 16h18z" fill="var(--gold)" stroke="var(--contrast)" stroke-width="1.5"/>`+teks(156,199,'berat, gram',tengah+' font-size="13" class="q"')
    const apa=act==='baru'?(lalu&&lalu.n!==n?`Semua ${n} paket ini baru. μ tetap.`:'Paketnya baru, μ dan n tetap.'):lalu&&lalu.mu!==mu?'μ digeser. Undian yang sama ikut bergeser, jadi semua titik pindah bersama.':lalu&&lalu.n!==n?(n>lalu.n?'Paket sebelumnya tetap dipakai, lalu ditambah paket berikutnya.':'Sebagian paket terakhir tidak ikut dihitung.'):''
    lalu={mu,n}
    return [hint('Tinggi tumpukan hanya supaya setiap titik terlihat. Dalam praktik kamu bisa membaca semua berat, tetapi garis μ tidak terlihat.')+svg(312,206,isi,`${n} paket dengan rata-rata ${number(r,2)} gram. Rata-rata model ${number(mu)} gram.${luar?' '+luar+' paket di luar gambar.':''}`)+kunci([['Satu paket','var(--accent)'],['Rata-rata sampel, segitiga','var(--gold)'],['μ, garis putus-putus','var(--contrast)']])+metrics(['Rata-rata sampel','≈ '+number(r,2)+' gram','dihitung dari data'],['Rata-rata model μ',number(mu)+' gram','tidak teramati']),
      `${apa?apa+' ':''}Rata-rata sampel berjarak sekitar ${number(Math.abs(r-mu),2)} gram dari μ.${luar?` ${luar} paket ada di luar gambar, tetapi tetap ikut dihitung.`:''}`]
  }]
})
// §3.2 Distribusi diskret
const MODEL=[
  [{n:'Binomial',t:'10 lemparan',a:'jumlah bola yang masuk',x:'0 sampai 10',c:'peluang masuk tetap, lemparan saling bebas',k:'✓ masuk, ✗ meleset',s:'Secara umum: n percobaan, dan yang dihitung adalah keberhasilannya.'},
   {n:'Hipergeometrik',t:'10 barang dari 25',a:'jumlah barang rusak yang terambil',x:'0 sampai 6, karena hanya ada 6 yang rusak',c:'tidak dikembalikan, dan semua pilihan 10 barang sama mungkin',k:'✓ rusak, yaitu yang dihitung. ✗ baik',s:'Jawaban “ya” saja belum cukup. Peluangnya harus berubah karena barang tidak dikembalikan, dan pengambilannya acak merata.'}],
  [{n:'Binomial negatif',t:'3 bola masuk',a:'jumlah yang meleset sebelum selesai',x:'0, 1, 2, … tanpa batas',c:'peluang masuk tetap, lemparan saling bebas',k:'✓ masuk, ✗ meleset',s:'Kalau kamu berhenti setelah 1 keberhasilan dan menghitung percobaannya, modelnya geometrik.'},
   {n:'Di luar bab ini',t:'3 barang rusak ditemukan',a:'jumlah barang yang diambil',x:'terbatas oleh isi kotak',c:'tidak dikembalikan',k:'✓ rusak, ✗ baik',s:'Binomial negatif di halaman ini tidak cocok, karena peluang mendapat barang rusak berubah di setiap pengambilan.'}],
  [{n:'Poisson',t:'1 menit pengamatan',a:'jumlah telepon',x:'0, 1, 2, … tanpa batas',c:'satu per satu, laju tetap, selang terpisah saling bebas',k:'Setiap titik adalah satu telepon',s:'Ketiga syaratnya diperlukan. Laju yang tetap saja belum cukup.'},
   {n:'Poisson tidak cocok',t:'1 menit pengamatan',a:'jumlah telepon',x:'0, 1, 2, …',c:'selang terpisah tidak saling bebas',k:'Setiap titik adalah satu telepon',s:'Misalnya satu telepon memicu beberapa telepon lain. Syarat saling bebas tidak terpenuhi.'}]]
define('model','3.2',0,'model','Pilih model','Jawab dua pertanyaan.',[
  [{tetap:0,ubah:1},'Ambil 10 dari 25 suku cadang','Jumlah yang diambil sudah ditentukan. Barang yang diambil tidak dikembalikan, jadi isi kotak berubah.','Ganti menjadi 10 lemparan bola'],
  [{tetap:0,ubah:0},'Lempar bola 10 kali','Jumlah lemparan tetap. Hasil satu lemparan tidak mengubah peluang lemparan berikutnya.','Berhenti setelah 3 bola masuk'],
  [{tetap:1,ubah:0},'Lempar sampai 3 bola masuk','Sekarang jumlah yang masuk sudah ditentukan. Lamanya yang acak.','Ganti menjadi mencatat telepon'],
  [{tetap:2,ubah:0},'Catat telepon selama satu menit','Yang ditentukan adalah waktunya. Jumlah teleponnya acak. Tekan “Atur sendiri” untuk mencoba pasangan jawaban lain.']
],()=>[pick('tetap','Apa yang sudah ditentukan sebelum mulai?',['Jumlah percobaan','Jumlah keberhasilan','Lama pengamatan'],0)+pick('ubah','Apakah hasil sebelumnya mengubah peluang berikutnya?',['Tidak','Ya'],1),({tetap,ubah})=>{
  const m=MODEL[tetap][ubah],D=[1,0,0,1,0,1,0,1,0,0],bola=(v,x,y)=>`<circle cx="${x}" cy="${y}" r="10" fill="${v?'var(--gold)':'#fff'}" stroke="${v?'var(--contrast)':'var(--accent)'}" stroke-width="2"/>`+teks(x,y+5,v?'✓':'✗',tengah+' font-size="12" font-weight="700"')
  const batas=x=>garis(x,10,x,50,'stroke="var(--contrast)" stroke-width="3"')+teks(x,66,'berhenti',(x>270?kanan:tengah)+' font-size="13" font-weight="650"')
  let isi
  if(+tetap===2)isi=garis(14,34,290,34,'stroke="var(--ink)" stroke-width="2"')+[30,71,84,150,196,248].map(x=>`<circle cx="${x}" cy="34" r="6.5" fill="var(--gold)" stroke="var(--contrast)" stroke-width="2"/>`).join('')+batas(290)+teks(14,66,'mulai','font-size="13"')
  else{const n=+tetap?6:10;isi=D.slice(0,n).map((v,i)=>bola(v,16+28*i,30)).join('')+batas(16+28*(n-1)+17)}
  return [hint(m.k+'.')+svg(312,72,isi,['Sepuluh percobaan, lalu berhenti','Percobaan berlanjut sampai keberhasilan ketiga, yaitu di percobaan ke-6','Enam kejadian di garis waktu, lalu berhenti saat waktunya habis'][tetap])+`<div class="namaModel"><small>Model</small><b>${m.n}</b></div>`+grid(['Pertanyaan','Contoh ini'],[['Tetap',m.t],['Acak',m.a],['Nilai yang mungkin',m.x],['Syarat',m.c]]),m.s]
}])

define('seragam','3.2',0,'kupon','Nomor kupon','Atur nomor awal dan banyaknya.',[
  [{a:1,n:6},'Enam kupon, nomor 1 sampai 6','Setiap nomor berpeluang 1/6. Rata-ratanya 3,5, angka yang tidak tertulis di kupon mana pun.','Tambah menjadi 12 kupon'],
  [{a:1,n:12},'Dua belas kupon','Peluang setiap nomor menjadi setengahnya. Ragamnya naik dari sekitar 2,92 menjadi 11,92.','Kembali ke 6 kupon, mulai dari nomor 5'],
  [{a:5,n:6},'Nomor 5 sampai 10','Dibandingkan langkah pertama, rata-ratanya naik 4 menjadi 7,5 dan ragamnya tetap. Tekan “Atur sendiri” untuk mencoba nomor awal negatif.']
],()=>[range('a','Nomor pertama N₀',-5,5,1)+range('n','Banyaknya kupon',1,12,6),({a,n})=>{
  const b=a+n-1,v=(n*n-1)/12,m=(a+b)/2
  return [hint('Sumbu tegak: peluang. Jumlah tinggi semua batang 1.')+petaBatang(seq(n,()=>1/n),a,{a:-5.7,b:16.7,lab:'nomor kupon',rata:m,alt:`${n} nomor, dari ${number(a)} sampai ${number(b)}, masing-masing berpeluang ${n===1?'1':'1/'+n}.`})+kunci([['Peluang setiap nomor','var(--selected)'],['Rata-rata','var(--contrast)']])+metrics(['Rata-rata',number(m,1)],['Ragam',(Number.isInteger(v*100)?'':'≈ ')+number(v,2)]),
    n===1?`Hanya ada nomor ${number(a)}. Hasilnya sudah pasti, jadi ragamnya 0.`:`Nomornya ${number(a)} sampai ${number(b)}. Banyaknya ${number(b)} − ${a<0?'('+number(a)+')':number(a)} + 1 = ${n}, jadi setiap nomor berpeluang 1/${n}.`]
}])

define('hiper','3.2',0,'kotak','Ambil dari kotak','Atur isi kotak dan jumlah yang diambil.',[
  [{M:6,B:19,K:10,x:0},'Kotak di awal halaman','Ada 6 rusak dan 19 baik. Peluang tidak satu pun yang rusak terambil sekitar 0,0283. Batangnya pendek, di ujung kiri.','Baca nilai x = 2'],
  [{M:6,B:19,K:10,x:2},'Dua yang rusak','Ini nilai yang paling mungkin. Kalau barang dikembalikan setiap kali, peluangnya lebih kecil dan sebarannya lebih lebar.','Kurangi barang baik menjadi 9'],
  [{M:6,B:9,K:10,x:0},'Barang baiknya tidak cukup','Yang baik hanya 9, tetapi kamu mengambil 10. Jadi paling sedikit 1 yang rusak pasti terambil, dan peluang x = 0 adalah 0.','Perbesar kotaknya'],
  [{M:12,B:38,K:5,x:1},'Kotak besar, ambil sedikit','Lima dari 50 barang hampir tidak mengubah isi kotak. Batang dan titik hampir sama. Tekan “Atur sendiri” untuk mencoba isi lain.']
],()=>[range('M','Barang rusak M',0,20,6)+range('B','Barang baik N − M',9,40,19)+range('K','Jumlah diambil K',1,10,10)+range('x','Nilai x yang dibaca',0,10,0),({M,B,K,x})=>{
  const N=M+B,P=seq(11,k=>K<=M+B?hiper(N,M,K,k):0),Q=seq(11,k=>bino(K,M/N,k)),m=K*M/N,v=m*(1-M/N)*(N-K)/(N-1),lo=Math.max(0,K-B),hi=Math.min(K,M),sah=K<=N
  return [hint('Sumbu tegak: peluang. Batang yang sangat pendek bisa tidak terlihat.')+petaBatang(P,0,{lab:'jumlah barang rusak yang terambil',bulat:Q,warna:k=>k===x?EMAS:UNGU,alt:sah?`Peluang jumlah barang rusak dari ${K} barang yang diambil. Rata-ratanya ${number(m,2)}. Peluang x = ${x} adalah ${lisan(P[x])}.`:`Kotak berisi ${N} barang, jadi ${K} barang tidak bisa diambil tanpa dikembalikan. Hanya titik untuk pengambilan dengan pengembalian yang digambar.`})+kunci([['Tanpa dikembalikan','var(--selected)'],['Nilai x','var(--gold)'],['Dikembalikan, titik','var(--contrast)']])+metrics([`P(X = ${x})`,!sah?'–':P[x]===0?'0':P[x]===1?'1':kira(P[x]),sah?'tanpa dikembalikan':'tidak bisa diambil'],[`P(X = ${x})`,Q[x]===0?'0':Q[x]===1?'1':kira(Q[x]),'dikembalikan']),
    !sah?`Kotak hanya berisi ${N} barang, jadi kamu tidak bisa mengambil ${K} tanpa mengembalikan. Turunkan K menjadi ${N}, atau tambah isi kotak.`:`Isi kotak ${N} barang. Yang mungkin: ${lo===hi?'hanya '+lo:lo+' sampai '+hi} rusak. Rata-ratanya ${K} × ${M}/${N}${Number.isInteger(m*100)?' = ':' ≈ '}${number(m,2)}, ragamnya ${v===0?'0':'sekitar '+angka(v,2)}.`]
}])

define('binomial','3.2',0,'lemparan','Jumlah keberhasilan','Atur n dan p.',[
  [{n:10,p:50},'Sepuluh lemparan, p = 0,5','Rata-ratanya 5. Batang 4, 5, dan 6 ada dalam jarak satu simpangan baku, yaitu sekitar 1,58.','Naikkan p menjadi 0,8'],
  [{n:10,p:80},'Lebih sering masuk','Rata-ratanya pindah ke 8. Batangnya condong, dengan ekor ke kiri.','Naikkan n menjadi 40'],
  [{n:40,p:80},'Empat puluh lemparan','Rata-ratanya 32. Simpangan bakunya hanya dua kali lipat, walaupun n empat kali lipat. Tekan “Atur sendiri” untuk mencoba p = 0 atau p = 1.']
],()=>[range('n','Jumlah percobaan n',1,40,10)+range('p','Peluang berhasil',0,100,50,'%',5),({n,p})=>{
  const q=p/100,P=seq(n+1,k=>bino(n,q,k)),m=n*p/100,v=n*p*(100-p)/1e4,s=Math.sqrt(v),dalam=k=>Math.abs(k-m)<=s+1e-9,T=sum(P.filter((_,k)=>dalam(k)))
  return [hint('Sumbu tegak: peluang. Batang yang sangat pendek bisa tidak terlihat.')+petaBatang(P,0,{lab:'jumlah keberhasilan',rata:m,warna:k=>dalam(k)?EMAS:UNGU,alt:`Distribusi binomial dengan n = ${n} dan p = ${number(q,2)}. Rata-rata ${number(m,2)}, simpangan baku ${number(s,2)}.`})+kunci([['Dalam satu simpangan baku','var(--gold)'],['Lebih jauh','var(--selected)'],['Rata-rata','var(--contrast)']])+metrics(['Rata-rata np',number(m,2)],['Simpangan baku',(Number.isInteger(Math.round(s*1e6)/1e4)?'':'≈ ')+number(s,2)]),
    v===0?`${p?'Setiap percobaan berhasil':'Tidak ada percobaan yang berhasil'}. Hasilnya pasti ${m}, jadi ragamnya 0.`:`Ragamnya ${n} × ${number(q,2)} × ${number(1-q,2)} = ${number(v,4)}. Peluang semua batang emas ${T>1-1e-12?'= 1':kira(T)}.`]
}])

define('dadu','3.2',0,'taruhan','Setidaknya sekali','Atur banyaknya lemparan.',[
  [{g:0,n:4},'Satu dadu, 4 lemparan','Peluang mendapat angka 6 setidaknya sekali sekitar 51,8%, sedikit di atas setengah.','Pindah ke dua dadu, 24 lemparan'],
  [{g:1,n:24},'Dua dadu, 24 lemparan','Rata-rata jumlah keberhasilannya sama, 2/3. Tetapi peluang setidaknya sekali hanya sekitar 49,1%.','Tambah satu lemparan'],
  [{g:1,n:25},'Dua dadu, 25 lemparan','Baru di lemparan ke-25 peluangnya melewati setengah. Tekan “Atur sendiri” untuk mencoba jumlah lain.']
],()=>[pick('g','Permainan',['A · satu dadu','B · dua dadu'],0)+range('n','Banyaknya lemparan n',1,40,4),({g,n})=>{
  const p=[1/6,1/36],F=(q,k)=>-Math.expm1(k*Math.log1p(-q)),{X,Y,latar,sumbu}=bidang(0,40,1.04,{tx:[0,10,20,30,40],ty:[0,.5,1],lab:'banyaknya lemparan n',h:204}),y=F(p[g],n),z=Math.exp(n*Math.log1p(-p[g]))
  const isi=latar+garis(X(0),Y(.5),X(40),Y(.5),'stroke="var(--contrast)" stroke-width="1.5" stroke-dasharray="5 4"')+sumbu+[0,1].map(j=>seq(40,i=>`<circle cx="${X(i+1).toFixed(1)}" cy="${Y(F(p[j],i+1)).toFixed(1)}" r="2.6" fill="${j===+g?'var(--accent)':'#fff'}" stroke="${j===+g?'var(--accent)':'var(--muted)'}" stroke-width="1.2"/>`).join('')).join('')+garis(X(n),Y(0),X(n),Y(y),'stroke="var(--contrast)" stroke-width="2"')+tanda(X(n),Y(y))
  return [hint('Sumbu tegak: peluang berhasil setidaknya sekali. Garis putus-putus ada di 0,5.')+svg(312,204,isi,`Peluang berhasil setidaknya sekali dalam ${n} lemparan adalah ${lisan(y,z)}.`)+kunci([['Permainan yang dipilih','var(--accent)'],['Permainan lain','var(--muted)']])+metrics(['Setidaknya sekali',kira(y,z)],['Rata-rata jumlah',(n%[6,36][g]===0?'':'≈ ')+number(n*p[g],3)]),
    `Tidak pernah berhasil: (${['5/6','35/36'][g]})${atas(n)} ${kira(z,y).replace(/^≈/,'≈')}. Kurangkan dari 1.`]
}])

define('telepon','3.2',0,'telepon','Jumlah telepon','Atur kesibukan dan lama pengamatan.',[
  [{r:5,t:1,k:0},'Satu menit pengamatan','Rata-rata 5 telepon per 3 menit berarti λ = 5/3 untuk satu menit. Tanpa telepon sama sekali berarti tepat 0, peluangnya sekitar 0,1889. Nol telepon atau lebih mencakup semua hasil, jadi peluangnya 1.','Lihat paling sedikit 2 telepon'],
  [{r:5,t:1,k:2},'Paling sedikit dua','Jumlahkan semua batang mulai dari 2. Peluangnya sekitar 0,496.','Amati selama 3 menit'],
  [{r:5,t:3,k:2},'Tiga menit pengamatan','Sekarang λ = 5. Peluang paling sedikit dua telepon naik menjadi sekitar 0,960. Tekan “Atur sendiri” untuk mencoba kesibukan lain.']
],()=>[range('r','Rata-rata telepon per 3 menit',1,15,5)+range('t','Lama pengamatan',.5,6,1,' menit',.5)+range('k','Paling sedikit k telepon',0,15,0),({r,t,k})=>{
  const l=r*t/3,akhir=Math.max(8,k+1,Math.ceil(l+4.5*Math.sqrt(l)+2)),P=seq(akhir+1,x=>poi(l,x)),samar=k&&Math.max(...P.slice(k))<.004*Math.max(...P),atasK=poiEkor(l,k),bawahK=k?poiSampai(l,k-1):0,sisa=poiEkor(l,akhir+1),utuh=Number.isInteger(l*100)
  return [hint(`Sumbu tegak: peluang. Gambar berhenti di ${akhir} telepon. Peluang sesudahnya ${sisa<5e-5?'kurang dari 0,0001':'sekitar '+number(sisa,4)}.${samar?' Batang emasnya terlalu pendek untuk terlihat.':''}`)+petaBatang(P,0,{lab:'jumlah telepon',rata:l,warna:x=>x>=k?EMAS:UNGU,alt:`Distribusi Poisson dengan rata-rata ${number(l,2)}. Peluang paling sedikit ${k} telepon ${k?lisan(atasK,bawahK):'1'}.`})+kunci([[k?`Paling sedikit ${k}`:'Nol atau lebih','var(--gold)'],...(k?[[`Kurang dari ${k}`,'var(--selected)']]:[]),['Rata-rata λ','var(--contrast)']])+metrics(['P(X = 0)',kira(poi(l,0)),'tanpa telepon'],[`P(X ≥ ${k})`,k?kira(atasK,bawahK):'1',k?`${k} telepon atau lebih`:'semua hasil']),
    `λ = ${r} × ${number(t,1)} ÷ 3 ${utuh?'=':'≈'} ${number(l,2)} telepon selama ${number(t,1)} menit. ${k?`Lawan dari “paling sedikit ${k}” adalah 0${k>1?' sampai '+(k-1):''} telepon.`:`Tanpa telepon berarti tepat 0, peluangnya ${kira(poi(l,0))}. Nol telepon atau lebih selalu terjadi, jadi peluangnya 1.`}`]
}])

define('hampir','3.2',0,'hampiran','Binomial dan Poisson','Atur n dan λ.',[
  [{l:1,n:6},'Baru 6 percobaan','λ = 3, jadi p = 0,5. Batang binomial lebih mengumpul daripada titik Poisson.','Naikkan n menjadi 30'],
  [{l:1,n:30},'Tiga puluh percobaan','p turun menjadi 0,1. Selisih terbesarnya sekitar 0,012.','Naikkan n menjadi 300'],
  [{l:1,n:300},'Tiga ratus percobaan','p tinggal 0,01. Batang dan titik hampir berimpit. Tekan “Atur sendiri” untuk mengganti λ.']
],()=>[pick('l','Rata-rata λ',['1','3','5'],1)+range('n','Jumlah percobaan n',6,300,6,'',6),({l,n})=>{
  const L=[1,3,5][l],p=L/n,A=14,P=seq(A,k=>bino(n,p,k)),Q=seq(A,k=>poi(L,k)),d=Math.max(...seq(n+1,k=>Math.abs(bino(n,p,k)-poi(L,k)))),v=L*(1-p)
  return [hint('Sumbu tegak: peluang. Gambar berhenti di 13.')+petaBatang(P,0,{lab:'jumlah keberhasilan',bulat:Q,puncakY:.37,alt:`Binomial dengan n = ${n} dan rata-rata ${L}, dibandingkan dengan Poisson. Selisih terbesar di satu nilai ${lisan(d)}.`})+kunci([['Binomial','var(--selected)'],['Poisson, titik','var(--contrast)']])+metrics(['Peluang p = λ/n',(Number.isInteger(p*1e4)?'':'≈ ')+angka(p,4)],['Selisih terbesar',kira(d)]),
    `Rata-rata keduanya ${L}. Ragam binomial ${L} × (1 − p)${Number.isInteger(Math.round(v*1e8)/1e4)?' = ':' ≈ '}${number(v,4)}, ragam Poisson ${L}.`]
}])

define('negatif','3.2',0,'dua-hitungan','Percobaan dan kegagalan','Atur r, p, dan yang dihitung.',[
  [{c:0,r:3,p:50},'Hitung semua percobaan','Kamu berhenti di bola masuk ketiga. X paling kecil 3, dan rata-ratanya 6.','Hitung kegagalannya saja'],
  [{c:1,r:3,p:50},'Buang 3 keberhasilan','Batangnya sama, hanya bergeser 3 ke kiri. Rata-ratanya menjadi 3. Ini konvensi yang dipakai di halaman ini.','Turunkan peluang berhasil ke 30%'],
  [{c:1,r:3,p:30},'Lebih sulit berhasil','Rata-rata kegagalan naik menjadi 7, dan sebarannya jauh lebih lebar. Tekan “Atur sendiri” untuk mengganti r.']
],()=>[pick('c','Yang dihitung',['X, percobaan','Y, kegagalan'],0)+range('r','Keberhasilan yang dicari r',1,10,3)+range('p','Peluang berhasil',20,100,50,'%',5),({c,r,p})=>{
  const q=p/100,g=+c?0:r,m=r*(1-q)/q,v=m/q,akhir=Math.max(8,Math.ceil(m+4.5*Math.sqrt(v)+1)),P=seq(akhir+1,y=>negbin(r,q,y)),sisa=Math.max(0,1-sum(P)),R=m+g
  return [hint(p===100?'Sumbu tegak: peluang. Hanya ada satu nilai yang mungkin.':`Sumbu tegak: peluang. Gambar berhenti di ${akhir+g}. Peluang sesudahnya ${sisa<1e-4?'kurang dari 0,0001':'sekitar '+number(sisa,4)}.`)+petaBatang(P,g,{a:-.7,b:akhir+g+.7,lab:+c?'jumlah kegagalan Y':'jumlah percobaan X',rata:R,alt:`Distribusi ${+c?'jumlah kegagalan':'jumlah percobaan'} sampai ${r} keberhasilan, dengan peluang berhasil ${number(q,2)}. Rata-rata ${number(R,2)}.`})+kunci([['Peluang','var(--selected)'],['Rata-rata','var(--contrast)']])+metrics([`Rata-rata ${+c?'Y':'X'}`,(Number.isInteger(Math.round(R*1e6)/1e4)?'':'≈ ')+number(R,2)],['Ragam',(Number.isInteger(Math.round(v*1e6)/1e4)?'':'≈ ')+number(v,2),'sama untuk X dan Y']),
    p===100?`Semua percobaan berhasil. Kamu selalu selesai dalam ${r} percobaan tanpa kegagalan.`:+c?`Y = X − ${r}. Nilai terkecilnya 0, yaitu kalau ${r===1?'percobaan pertama langsung berhasil':'semua '+r+' percobaan pertama berhasil'}.`:`X = Y + ${r}. Nilai terkecilnya ${r}, karena kamu perlu ${r} keberhasilan.`]
}])

define('ingatan','3.2',0,'menunggu','Menunggu keberhasilan','Atur p dan lamanya gagal.',[
  [{p:25,t:0},'Belum mencoba','Kedua gambar sama. Peluang berhasil di percobaan pertama 25%.','Anggap sudah gagal 3 kali'],
  [{p:25,t:3},'Sudah gagal 3 kali','Percobaan 1 sampai 3 sudah lewat. Di antara orang yang masih menunggu, bentuk peluangnya sama seperti di awal, hanya mulai dari percobaan ke-4.','Anggap sudah gagal 8 kali'],
  [{p:25,t:8},'Sudah gagal 8 kali','Yang sampai ke sini lebih sedikit, sekitar 10%. Tetapi peluang berhasil di percobaan berikutnya tetap 25%. Tekan “Atur sendiri” untuk mengganti p.']
],()=>[range('p','Peluang berhasil',10,90,25,'%',5)+range('t','Sudah gagal t kali',0,10,0),({p,t})=>{
  const q=p/100,A=18,f=x=>q*(1-q)**(x-1),P=seq(A,i=>f(i+1)),Q=seq(A,i=>i+1>t?f(i+1-t):0),s=(1-q)**t,luar=v=>v<.0005?'kurang dari 0,1%':'sekitar '+number(100*v,1)+'%',warna=x=>x===t+1?EMAS:x<=t?'fill="var(--sand)" stroke="var(--edge)"':UNGU
  return [hint(`Sumbu tegak: peluang. Gambar berhenti di percobaan ke-18. Yang tidak terlihat: ${luar((1-q)**A)} di gambar atas, ${luar((1-q)**(A-t))} di gambar bawah.`)+'<div class="berdampingan">'+petaBatang(P,1,{h:158,lab:'percobaan ke-x, dihitung dari awal',warna,puncakY:q,alt:`Peluang keberhasilan pertama di setiap percobaan, dari awal. Di percobaan ke-${t+1} nilainya ${lisan(f(t+1))}.`})+petaBatang(Q,1,{h:158,lab:'percobaan ke-x, sesudah gagal '+t+' kali',warna,puncakY:q,alt:`Peluang bersyarat setelah ${t} kegagalan. Di percobaan ke-${t+1} nilainya ${number(q,2)}.`})+'</div>'+kunci([['Percobaan berikutnya','var(--gold)'],['Sesudahnya','var(--selected)'],...(t?[['Sudah lewat','var(--sand)']]:[])])+metrics(['Sampai di sini',t?kiraKecil(s):'1','P(X > '+t+')'],['Berhasil berikutnya',number(q,2),'kalau sudah gagal '+t+' kali']),
    t?`Bagi setiap batang yang tersisa di gambar atas dengan P(X > ${t}) ${kiraKecil(s)}. Hasilnya gambar bawah.`:'Belum ada percobaan yang lewat, jadi tidak ada yang perlu dibagi.']
}])
// §3.3 Distribusi kontinu
define('penalti','3.3',0,'penalti','Batang dan kurva','Atur batasnya.',[
  [{ar:0,ko:0,k:13,p:60},'Luas berhenti tepat di 13','Separuh kanan batang 13 belum ikut dihitung. Hasilnya sekitar 0,2071, sedangkan hitungan binomial memberi sekitar 0,2677.','Geser batas luas ke 13,5'],
  [{ar:0,ko:1,k:13,p:60},'Batas digeser setengah','Sekarang seluruh batang 13 ikut. Hasilnya sekitar 0,2701, jauh lebih dekat.','Balik arah: paling sedikit 13'],
  [{ar:1,ko:1,k:13,p:60},'Arah sebaliknya','Supaya batang 13 tetap ikut, batasnya sekarang digeser ke kiri, menjadi 12,5.','Ganti: paling banyak 21, peluang 90%'],
  [{ar:0,ko:1,k:21,p:90},'Kurvanya mulai tidak cocok','Pertanyaannya sekarang: peluang paling banyak 21 penalti masuk, kalau setiap penalti masuk dengan peluang 90%. Batangnya condong dan berhenti di 25, sedangkan kurva normal simetris dan terus melewati 25. Rata-rata hanya 25 × 0,1 = 2,5 penalti yang gagal, di bawah pedoman 5. Tekan “Atur sendiri” untuk mencoba nilai lain.']
],()=>[pick('ar','Peluang',['Paling banyak k','Paling sedikit k'],0)+pick('ko','Batas luas',['Tepat di k','Geser ½'],0)+range('k','Nilai k',0,25,13)+range('p','Peluang masuk',10,90,60,'%',5),({ar,ko,k,p})=>{
  const n=25,q=p/100,P=seq(n+1,x=>bino(n,q,x)),mu=n*p/100,s=Math.sqrt(n*p*(100-p))/100,naik=+ar,c=k+(+ko?(naik?-.5:.5):0),z=(c-mu)/s,f=x=>gauss((x-mu)/s)/s,ikut=x=>naik?x>=k:x<=k
  const T=sum(P.filter((_,x)=>ikut(x))),L=sum(P.filter((_,x)=>!ikut(x))),H=naik?ekorZ(z):Phi(z),I=naik?Phi(z):ekorZ(z),m=rapih(Math.max(...P)*1.05),{X,Y,latar,sumbu}=bidang(-.9,25.9,m,{tx:[0,5,10,15,20,25],ty:[0,m/2,m],lab:'jumlah penalti yang masuk',h:214,kiri:46})
  const a=naik?Math.min(25.9,Math.max(-.9,c)):-.9,b=naik?25.9:Math.min(25.9,c)
  const isi=latar+luasan(f,X,Y,a,b,'fill="var(--gold)"')+P.map((v,x)=>v>0?kotak(X(x-.5),Y(v),X(1)-X(0),Y(0)-Y(v),`fill="${ikut(x)?'var(--accent)':'none'}" fill-opacity=".18" stroke="var(--accent)" stroke-width="1.2"`):'').join('')+sumbu+kurva(f,X,Y,-.9,25.9,'stroke="var(--contrast)" stroke-width="2.5"',160)+putus(X(c),Y(0),10)
  const np=Math.round(n*p)/100,nq=Math.round(n*(100-p))/100
  return [hint('Sumbu tegak: peluang per batang, atau kepadatan normal. Kurva normal terus memanjang melewati kedua tepi.')+svg(312,214,isi,`Batang binomial dengan n = 25 dan p = ${number(q,2)}, dan kurva normal dengan pusat ${number(mu,2)}. Batas luas di ${number(c,1)}.`)+kunci([['Batang yang dihitung','color-mix(in srgb,var(--accent) 18%,#fff)'],['Hampiran normal','var(--gold)']])+metrics(['Tepat, binomial',L===0?'1':kira(T,L)],['Kurva normal',Math.abs(z)<1e-12?'0,5':kira(H,I),'batas di '+number(c,1)]),
    `z = (${number(c,1)} − ${number(mu,2)}) ÷ ${number(s,3)} ${Math.abs(z)<1e-12?'= 0':'≈ '+number(z,3)}. Dari 25 penalti, rata-rata np = ${number(np,2)} masuk dan n(1 − p) = ${number(nq,2)} gagal. ${Math.min(np,nq)>=5?'Keduanya paling sedikit 5, jadi pedoman untuk memakai kurva normal terpenuhi.':'Salah satunya kurang dari 5, jadi pedoman untuk memakai kurva normal tidak terpenuhi.'} Pedoman ini tidak bergantung pada k, dan tidak menjamin hasilnya tepat.`]
}])

define('gamma','3.3',0,'bentuk-skala','Bentuk dan skala','Atur α dan β.',[
  [{a:1,b:2},'α = 1','Kurvanya turun sejak awal. Ini distribusi eksponensial dengan rata-rata 2 menit.','Naikkan α menjadi 3'],
  [{a:3,b:2},'α = 3','Bentuknya berubah: naik dulu, lalu turun. Rata-ratanya 3 × 2 = 6 menit.','Naikkan β menjadi 3'],
  [{a:3,b:3},'β = 3','Kurva yang sama diregangkan 1,5 kali ke kanan. Bentuknya tetap. Rata-ratanya 9 menit dan puncaknya lebih rendah. Tekan “Atur sendiri” untuk mencoba α di bawah 1.']
],()=>[range('a','Bentuk α',.5,6,1,'',.5)+range('b','Skala β',.5,3,2,' menit',.5),({a,b})=>{
  const f=gammaPdf(a,b),m=.5,{X,Y,latar,sumbu}=bidang(0,30,m,{tx:[0,10,20,30],ty:[0,.25,.5],lab:'waktu x, menit',h:204,kiri:46}),[g,pot]=kurvaBatas(f,X,Y,0,30,m,undefined,600),r=a*b,ek=gammaInc(a,30/b)[1]
  return [hint(`Sumbu tegak: kepadatan per menit. Gambar berhenti di 30 menit, dan peluang sesudahnya ${ekorTeks(ek)}.${pot?' Sebagian kurva ada di atas tepi gambar.':''}`)+svg(312,204,latar+sumbu+putus(X(r),Y(0),12)+g,`Kepadatan gamma dengan bentuk ${number(a,1)} dan skala ${number(b,1)} menit. Rata-ratanya ${number(r,2)} menit.`)+metrics(['Rata-rata αβ',number(r,2)+' menit'],['Simpangan baku',bulatkan(b*Math.sqrt(a))+' menit']),
    `${a<1?'α kurang dari 1, jadi kurvanya naik tanpa batas di dekat 0. Luasnya tetap 1.':a===1?'α = 1, jadi kurva mulai dari tinggi 1/β dan terus turun.':`Puncaknya di (α − 1)β = ${number((a-1)*b,2)} menit, di kiri rata-rata.`} Ragamnya αβ² = ${number(a*b*b,3)} menit².`]
}])

define('antre','3.3',0,'antre','Waktu dan jumlah','Atur m, x, dan β.',[
  [{m:1,x:4,b:4},'Pelanggan pertama','Peluang pelanggan pertama datang dalam 4 menit sama dengan peluang ada paling sedikit 1 pelanggan dalam 4 menit. Keduanya sekitar 0,632.','Tunggu pelanggan ketiga'],
  [{m:3,x:4,b:4},'Pelanggan ketiga','Dalam 4 menit jarang ada 3 pelanggan. Luas emas di atas dan jumlah tinggi batang emas di bawah sama-sama turun menjadi sekitar 0,080.','Perpanjang waktunya menjadi 12 menit'],
  [{m:3,x:12,b:4},'Dua belas menit','Rata-rata jumlahnya sekarang 3. Luas emas di atas dan jumlah tinggi batang emas di bawah tetap sama, sekitar 0,577. Tekan “Atur sendiri” untuk mencoba x = 0.']
],()=>[range('m','Pelanggan ke-m',1,6,1)+range('x','Waktu x',0,30,4,' menit')+range('b','Rata-rata jarak datang β',1,4,4,' menit'),({m,x,b})=>{
  const f=gammaPdf(m,b),tp=m===1?1/b:f((m-1)*b),M=rapih(tp*1.04),{X,Y,latar,sumbu}=bidang(0,30,M,{tx:[0,10,20,30],ty:[0,M/2,M],lab:'waktu sampai pelanggan ke-'+m+', menit',h:160,kiri:46}),l=x/b,[bw,at]=gammaInc(m,l),A=Math.max(9,m+2,Math.ceil(l+4*Math.sqrt(l)+1)),P=seq(A+1,k=>poi(l,k)),J=poiEkor(l,m),K=poiSampai(l,m-1)
  const t1=x===0?'0':kira(l<m?bw:1-at,l<m?1-bw:at),t2=x===0?'0':kira(J,K)
  return [hint('Atas, sumbu tegak: kepadatan per menit. Bawah: peluang. Kedua gambar berhenti di tepi, tetapi peluangnya dihitung utuh.')+'<div class="berdampingan">'+svg(312,160,latar+luasan(f,X,Y,0,x,'fill="var(--gold)"')+sumbu+kurva(f,X,Y,0,30,undefined,240)+putus(X(x),Y(0),12),`Kepadatan waktu sampai pelanggan ke-${m}. Luas sampai ${x} menit diwarnai.`)+petaBatang(P,0,{h:160,lab:'jumlah pelanggan dalam '+x+' menit',warna:k=>k>=m?EMAS:UNGU,alt:`Peluang jumlah pelanggan dalam ${x} menit, dengan rata-rata ${number(l,2)}. Batang mulai dari ${m} diwarnai emas.`})+'</div>'+metrics([`Waktu ≤ ${x} menit`,t1,'luas emas di atas'],[`Jumlah ≥ ${m}`,t2,'jumlah tinggi batang emas']),
    x===0?'Dalam 0 menit belum ada yang datang. Kedua peluangnya 0.':`Rata-rata jumlah pelanggan dalam ${x} menit adalah ${x}/${b}${Number.isInteger(l*100)?' = ':' ≈ '}${number(l,2)}. “Pelanggan ke-${m} sudah datang” dan “paling sedikit ${m} pelanggan” adalah kejadian yang sama.`]
}])

const PANGKAT=[['0,5',.5],['1',1],['2',2]]
define('aus','3.3',0,'aus','Umur barang','Atur γ, β, dan umur t.',[
  [{g:1,b:10,t:0},'γ = 1, tanpa ingatan','Garisnya datar. Barang baru dan barang tua sama-sama bertahan setahun lagi dengan peluang sekitar 0,905.','Ganti γ menjadi 2'],
  [{g:2,b:10,t:0},'γ = 2, barang yang aus','Barang baru masih sama, sekitar 0,905. Tetapi kurvanya turun dengan umur.','Lihat barang berumur 5 tahun'],
  [{g:2,b:10,t:5},'Umur 5 tahun','Peluang bertahan setahun lagi tinggal sekitar 0,333. Tekan “Atur sendiri” untuk mencoba γ = 0,5.']
],()=>[pick('g','Pangkat γ',PANGKAT.map(x=>x[0]),1)+range('b','Parameter β',2,20,10)+range('t','Umur sekarang t',0,10,0,' tahun'),({g,b,t})=>{
  const G=PANGKAT[g][1],h=(c,v)=>Math.exp(-((v+1)**c-v**c)/b),{X,Y,latar,sumbu}=bidang(0,10,1,{tx:[0,2,4,6,8,10],ty:[0,.5,1],lab:'umur sekarang t, tahun',h:200,puncak:16}),y=h(G,t),S=Math.exp(-(t**G)/b)
  const isi=latar+sumbu+PANGKAT.map((q,i)=>i===+g?'':kurva(v=>h(q[1],v),X,Y,0,10,TIPIS,200)).join('')+kurva(v=>h(G,v),X,Y,0,10,undefined,200)+garis(X(t),Y(0),X(t),Y(y),'stroke="var(--contrast)" stroke-width="2"')+tanda(X(t),Y(y))
  return [hint('Sumbu tegak: peluang bertahan satu tahun lagi, kalau barang sudah berumur t.')+svg(312,200,isi,`Untuk γ = ${PANGKAT[g][0]} dan umur ${t} tahun, peluang bertahan satu tahun lagi ${lisan(y)}.`)+kunci([['γ yang dipilih','var(--accent)'],['γ yang lain','var(--edge)']])+metrics(['Bertahan setahun lagi',kira(y)],[`Mencapai umur ${t}`,t?kiraKecil(S):'1']),
    `${['Peluang bertahan naik dengan umur. Barang yang lolos dari masa awal lebih awet.','Peluang bertahan sama di setiap umur.','Peluang bertahan turun dengan umur. Barangnya aus.'][g]} Skala dalam tahun adalah β pangkat 1/γ${[b*b,b,Math.sqrt(b)][g]%1===0?' = ':' ≈ '}${number([b*b,b,Math.sqrt(b)][g],2)} tahun.`]
}])

define('normal','3.3',0,'simpangan-baku','Jarak dari pusat','Atur jaraknya.',[
  [{a:1,s:0},'Satu simpangan baku','Sekitar 68,3% luas ada di antara −1 dan 1. Batasnya tepat di kedua titik belok.','Lebarkan menjadi 2'],
  [{a:2,s:0},'Dua simpangan baku','Sekarang sekitar 95,4%. Tambahannya lebih kecil daripada langkah pertama, karena kurvanya makin rendah.','Ganti sumbunya menjadi gram'],
  [{a:2,s:1},'Paket gula','Gambarnya sama. Hanya angka sumbunya yang berubah: dua simpangan baku adalah 10 gram. Tekan “Atur sendiri” untuk mencoba tiga simpangan baku.']
],()=>[range('a','Jarak dalam simpangan baku',0,4,1,'',.1)+pick('s','Satuan sumbu',['z, normal standar','Gram, μ = 1.000 dan σ = 5'],0),({a,s})=>{
  const g=+s,v=nol(a),f=z=>gauss(z)/(g?5:1),{X,Y,latar,sumbu}=bidang(-4,4,g?.09:.45,{tx:[-4,-2,0,2,4],ty:g?[0,.04,.08]:[0,.2,.4],fx:z=>g?number(1000+5*z):number(z),lab:g?'berat, gram':'z, tanpa satuan',h:204,kiri:46}),p=pusat(v),q=2*ekorZ(v),B=z=>g?number(1000+5*z,1):number(nol(z)+0,1)
  const isi=latar+luasan(f,X,Y,-v,v,'fill="var(--gold)"')+sumbu+[-1,1].map(z=>garis(X(z),Y(0),X(z),Y(f(z)),'stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="3 3"')+titik(X(z),Y(f(z)),false,'var(--accent)',4)).join('')+kurva(f,X,Y,-4,4)
  return [hint(`Sumbu tegak: kepadatan${g?' per gram':''}. Kedua ekor terus memanjang melewati tepi gambar. Bulatan kosong: titik belok.`)+svg(312,204,isi,`Kurva normal. Daerah dari ${B(-v)} sampai ${B(v)} diwarnai. Titik belok ada satu simpangan baku dari pusat.`)+metrics(['Di dalam',v===0?'0':kira(p,q)],['Di luar',v===0?'1':kira(q,p)]),
    v===0?'Jaraknya 0. Satu titik tidak punya luas, jadi peluangnya 0.':`Dari ${B(-v)} sampai ${B(v)}${g?' gram':''}. Peluangnya hanya bergantung pada jarak ${number(v,1)} simpangan baku, bukan pada satuannya.`]
}])

const bentukBeta=(a,b)=>a===1&&b===1?'Kurvanya rata. Ini distribusi seragam di antara 0 dan 1.':a<1&&b<1?'Kedua parameter kurang dari 1, jadi kurvanya berbentuk U dan naik tanpa batas di kedua ujung.':a>1&&b>1?`Keduanya lebih dari 1, jadi ada satu puncak, di x = ${number((a-1)/(a+b-2),3)}.`:a>=1&&b<=1?`Kurvanya naik terus${b<1?', dan tanpa batas di dekat 1':''}.`:`Kurvanya turun terus${a<1?', dan tanpa batas di dekat 0':''}.`
const gambarBeta=(a,b,m,lain=[])=>{const {X,Y,latar,sumbu}=bidang(0,1,m,{tx:[0,.25,.5,.75,1],ty:[0,m/2,m],lab:'proporsi x',h:214,kiri:36}),[g,pot]=kurvaBatas(betaPdf(a,b),X,Y,0,1,m,undefined,400)
  return [X,Y,latar+sumbu+lain.map(([c,d])=>kurvaBatas(betaPdf(c,d),X,Y,0,1,m,TIPIS,300)[0]).join('')+g,pot]}
define('beta','3.3',0,'bentuk-beta','Bentuk beta','Atur α dan β.',[
  [{a:2,b:6},'α = 2, β = 6','Puncaknya di kiri, di sekitar 0,17. Rata-ratanya 0,25.','Tukar menjadi α = 6, β = 2'],
  [{a:6,b:2},'Ditukar','Kurvanya menjadi bayangan cermin. Rata-ratanya 0,75.','Turunkan β menjadi 1'],
  [{a:6,b:1},'β = 1','Puncak di bagian dalam hilang. Kurvanya naik terus sampai tepi kanan.','Turunkan keduanya menjadi 0,5'],
  [{a:.5,b:.5},'Keduanya 0,5','Hasil yang paling sering ada di dekat 0 atau dekat 1. Kurvanya keluar dari atas gambar. Tekan “Atur sendiri” untuk mencoba α = β = 1.']
],()=>[range('a','Parameter α',.5,8,2,'',.5)+range('b','Parameter β',.5,8,6,'',.5),({a,b})=>{
  const m=4,[X,Y,isi,pot]=gambarBeta(a,b,m),r=a/(a+b),v=a*b/((a+b)**2*(a+b+1))
  return [hint(`Sumbu tegak: kepadatan. Garis putus-putus: rata-rata.${pot?' Kurvanya keluar dari atas gambar, tetapi luasnya tetap 1.':''}`)+svg(312,214,putus(X(r),Y(0),12)+isi,`Kepadatan beta dengan α = ${number(a,1)} dan β = ${number(b,1)}. Rata-ratanya ${number(r,3)}.`)+metrics(['Rata-rata',bulatkan(r,3)],['Ragam',bulatkan(v,4)]),bentukBeta(a,b)]
}])

define('simetris','3.3',0,'beta-simetris','Beta simetris','Atur α = β.',[
  [{a:1},'α = β = 1','Kurvanya rata. Ragamnya 1/12, sekitar 0,083.','Naikkan menjadi 4'],
  [{a:4},'α = β = 4','Ada puncak di ½. Ragamnya turun menjadi 1/36, sekitar 0,028.','Naikkan menjadi 15'],
  [{a:15},'α = β = 15','Hampir semua peluang ada di antara 0,3 dan 0,7.','Turunkan menjadi 0,5'],
  [{a:.5},'α = β = 0,5','Kurvanya berbalik menjadi U. Ragamnya naik menjadi 1/8, tetapi rata-ratanya tetap ½. Tekan “Atur sendiri” untuk mencoba nilai lain.']
],()=>[range('a','Nilai α = β',.5,15,1,'',.5),({a})=>{
  const m=5,[X,Y,isi,pot]=gambarBeta(a,a,m,[.5,1,2,4,8,15].filter(c=>c!==a).map(c=>[c,c])),v=1/(4*(2*a+1))
  return [hint(`Sumbu tegak: kepadatan. ${tipis([.5,1,2,4,8,15],a)}${pot?' Kurvanya keluar dari atas gambar.':''}`)+svg(312,214,putus(X(.5),Y(0),12)+isi,`Kepadatan beta simetris dengan α = β = ${number(a,1)}, berpusat di 0,5.`)+kunci([['Pilihanmu','var(--accent)'],['Nilai lain','var(--edge)'],['Rata-rata','var(--contrast)']])+metrics(['Ragam',bulatkan(v,4),'1 ÷ '+number(4*(2*a+1))],['Simpangan baku',bulatkan(Math.sqrt(v),3)]),bentukBeta(a,a)]
}])

define('cauchy','3.3',0,'ekor-cauchy','Dua ekor','Atur jarak dan pusatnya.',[
  [{d:2,c:0},'Lebih jauh dari 2','Normal standar: sekitar 4,6%. Cauchy: sekitar 29,5%. Dari bentuknya saja, kedua kurva masih terlihat mirip.','Perbesar jaraknya menjadi 5'],
  [{d:5,c:0},'Lebih jauh dari 5','Di normal peluangnya kurang dari satu per sejuta. Di Cauchy masih sekitar 12,6%.','Geser pusatnya ke 2'],
  [{d:5,c:2},'Pusat baru, peluang sama','θ menggeser kedua kurva. Peluang yang diukur dari pusat tidak berubah. Tekan “Atur sendiri” untuk mencoba jarak 20.']
],()=>[range('d','Jarak d dari pusat',1,20,2)+range('c','Pusat θ',-3,3,0),({d,c})=>{
  const f=x=>1/(Math.PI*(1+(x-c)**2)),g=x=>gauss(x-c),{X,Y,latar,sumbu}=bidang(-10,10,.45,{tx:[-10,-5,0,5,10],ty:[0,.2,.4],lab:'x',h:204}),C=2*Math.atan(1/d)/Math.PI,N=2*ekorZ(d),ki=c-d,ka=c+d
  const isi=latar+luasan(f,X,Y,-10,Math.max(-10,ki),'fill="var(--gold)"')+luasan(f,X,Y,Math.min(10,ka),10,'fill="var(--gold)"')+sumbu+kurva(g,X,Y,-10,10,PUTUS,240)+kurva(f,X,Y,-10,10,undefined,240)+[ki,ka].filter(v=>v>=-10&&v<=10).map(v=>garis(X(v),Y(0),X(v),Y(.1),'stroke="var(--contrast)" stroke-width="1.5"')).join('')
  return [hint('Sumbu tegak: kepadatan. Gambar hanya sampai −10 dan 10. Kedua ekor masih berlanjut, dan peluangnya dihitung seluruhnya.')+svg(312,204,isi,`Kurva Cauchy dan normal dengan pusat ${number(c)}. Ekor Cauchy lebih jauh dari ${d} diwarnai.`)+kunci([['Cauchy','var(--accent)'],['Normal, putus-putus','var(--contrast)'],['Ekor Cauchy','var(--gold)']])+metrics([`Cauchy, lebih dari ${d}`,kira(C)],[`Normal, lebih dari ${d}`,kiraKecil(N)]),
    `Jarak diukur dari θ = ${number(c)}.${ki<=-10&&ka>=10?' Kedua ekor emasnya ada di luar gambar.':ki<=-10?' Ekor emas sebelah kiri ada di luar gambar.':ka>=10?' Ekor emas sebelah kanan ada di luar gambar.':''} Untuk jarak besar, peluang Cauchy turun kira-kira seperti 2/(πd).`]
}])

define('lognormal','3.3',0,'miring','Dua kurva miring','Atur rata-rata dan simpangan baku.',[
  [{m:3,s:1.5},'Rata-rata 3, simpangan baku 1,5','Kedua kurva hampir berimpit. Dari gambar data saja, sulit memilih salah satunya.','Naikkan simpangan bakunya menjadi 3'],
  [{m:3,s:3},'Simpangan baku 3','Di dekat 0 keduanya berpisah. Gamma ini mulai dari tinggi 1/3, sedangkan lognormal selalu mulai dari 0.','Turunkan simpangan bakunya menjadi 0,5'],
  [{m:3,s:.5},'Simpangan baku 0,5','Keduanya kembali mirip, dan hampir simetris. Tekan “Atur sendiri” untuk mencoba rata-rata lain.']
],()=>[range('m','Rata-rata',1,6,3,'',.5)+range('s','Simpangan baku',.5,4,1.5,'',.5),({m,s})=>{
  const w=Math.log1p(s*s/m/m),u=Math.log(m)-w/2,L=x=>x<=0?0:gauss((Math.log(x)-u)/Math.sqrt(w))/Math.sqrt(w)/x,a=m*m/s/s,b=s*s/m,G=gammaPdf(a,b),M=.9,{X,Y,latar,sumbu}=bidang(0,12,M,{tx:[0,4,8,12],ty:[0,.45,.9],lab:'x',h:210,kiri:46})
  const [l,p1]=kurvaBatas(L,X,Y,0,12,M,undefined,600),[g,p2]=kurvaBatas(G,X,Y,0,12,M,PUTUS,600),eL=ekorZ((Math.log(12)-u)/Math.sqrt(w)),eG=gammaInc(a,12/b)[1]
  return [hint(`Sumbu tegak: kepadatan. Gambar berhenti di x = 12.${p1||p2?' Sebagian kurva ada di atas tepi gambar.':''}`)+svg(312,210,latar+sumbu+g+l,`Kepadatan lognormal dan gamma dengan rata-rata ${number(m,1)} dan simpangan baku ${number(s,1)}.`)+kunci([['Lognormal','var(--accent)'],['Gamma, putus-putus','var(--contrast)']])+metrics(['Lognormal, lebih dari 12',kiraKecil(eL)],['Gamma, lebih dari 12',kiraKecil(Math.max(eG,0))]),
    `Lognormal memakai μ ≈ ${number(u,3)} dan σ² ≈ ${number(w,3)} untuk log x. Gamma memakai α ${Number.isInteger(a*1000)?'=':'≈'} ${number(a,3)} dan β ${Number.isInteger(b*1000)?'=':'≈'} ${number(b,3)}.`]
}])

define('laplace','3.3',0,'runcing','Eksponensial ganda','Atur pusat dan skala.',[
  [{m:0,s:1},'μ = 0, σ = 1','Puncaknya runcing dan lebih tinggi. Simpangan bakunya √2, sekitar 1,41, bukan 1.','Lebarkan skalanya menjadi 2'],
  [{m:0,s:2},'σ = 2','Kurvanya dua kali lebih lebar, dan tinggi puncaknya tinggal separuh. Normal pembandingnya ikut melebar.','Geser pusatnya ke 3'],
  [{m:3,s:2},'μ = 3','Kedua kurva bergeser tanpa berubah bentuk. Tekan “Atur sendiri” untuk mencoba skala kecil.']
],()=>[range('m','Pusat μ',-4,4,0)+range('s','Skala σ',.5,3,1,'',.5),({m,s})=>{
  const sb=s*Math.SQRT2,f=x=>Math.exp(-Math.abs(x-m)/s)/(2*s),g=x=>gauss((x-m)/sb)/sb,M=rapih(1/(2*s)*1.04),{X,Y,latar,sumbu}=bidang(-10,10,M,{tx:[-10,-5,0,5,10],ty:[0,M/2,M],lab:'x',h:204,kiri:46}),luar=(Math.exp(-(10-m)/s)+Math.exp(-(10+m)/s))/2
  return [hint(`Sumbu tegak: kepadatan. Gambar hanya dari −10 sampai 10. Peluang eksponensial ganda di luar gambar ${ekorTeks(luar)}.`)+svg(312,204,latar+sumbu+kurva(g,X,Y,-10,10,PUTUS,240)+kurva(f,X,Y,-10,m,undefined,120)+kurva(f,X,Y,m,10,undefined,120),`Kurva runcing berpusat di ${number(m)} dengan skala ${number(s,1)}, dan kurva normal dengan ragam yang sama.`)+kunci([['Eksponensial ganda','var(--accent)'],['Normal, putus-putus','var(--contrast)']])+metrics(['Simpangan baku σ√2',bulatkan(sb,3)],['Ragam 2σ²',number(2*s*s,2)]),
    `Tinggi puncaknya 1/(2σ) ${Number.isInteger(1000/(2*s))?'=':'≈'} ${number(1/(2*s),3)}. Lebih jauh dari tiga simpangan baku: sekitar 0,0144 untuk eksponensial ganda, dan 0,0027 untuk normal.`]
}])
// §3.4 Keluarga eksponensial
define('ringkas','3.4',0,'catatan','Dua catatan','Atur kepala di setiap catatan.',[
  [{a:6,b:6},'Enam kepala, dua urutan','Urutan di A dan B berbeda, tetapi sama-sama punya 6 kepala. Kedua kurva berimpit, dan puncaknya di p = 0,6.','Acak urutan B lagi'],
  [{a:6,b:6,act:'acak'},'Urutan baru, kurva sama','Kepala di B berpindah tempat. Kurvanya tidak berubah.','Kurangi kepala di B menjadi 3'],
  [{a:6,b:3},'Jumlahnya berbeda','Sekarang kurva B pindah. Puncaknya di p = 0,3. Tekan “Atur sendiri” untuk mencoba 0 atau 10 kepala.']
],()=>{
  const acak=undian(3407),urut=()=>seq(10,i=>[acak(),i]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]),UA=[0,1,3,5,6,8,2,7,4,9];let UB=urut()
  return [range('a','Kepala di A',0,10,6)+range('b','Kepala di B',0,10,6)+button('acak','Acak urutan B'),({a,b},act)=>{
    if(act==='acak')UB=urut()
    const isi10=(U,t)=>{const s=new Set(U.slice(0,t));return seq(10,i=>s.has(i))},A=isi10(UA,a),B=isi10(UB,b)
    const f=t=>p=>{const q=t/10,m=xlogy(t,q)+xlogy(10-t,1-q);return p<=0?+(t===0):p>=1?+(t===10):Math.exp(xlogy(t,p)+xlogy(10-t,1-p)-m)}
    const baris=(C,y,n,c)=>teks(6,y+5,n,'font-size="14" font-weight="700"')+C.map((k,i)=>`<circle cx="${40+i*27}" cy="${y}" r="11" fill="${k?c:'#fff'}" stroke="var(--${n==='A'?'accent':'contrast'})" stroke-width="1.5"/>`+teks(40+i*27,y+4.5,k?'K':'E',tengah+` font-size="12" font-weight="700"${k&&n==='A'?' style="fill:#fff"':''}`)).join('')
    const {X,Y,latar,sumbu}=bidang(0,1,1,{tx:[0,.25,.5,.75,1],ty:[0,.5,1],lab:'peluang kepala p',h:186})
    const sama=a===b,tulis=C=>C.map(k=>k?'K':'E').join(' ')
    return [svg(312,68,baris(A,17,'A','var(--accent)')+baris(B,51,'B','var(--gold)'),`Catatan A: ${tulis(A)}. Catatan B: ${tulis(B)}.`)+hint('K kepala, E ekor. Sumbu tegak: peluang catatan itu dibagi nilai terbesarnya.')+svg(312,186,latar+sumbu+kurva(f(a),X,Y,0,1,'stroke="var(--accent)" stroke-width="5"',200)+kurva(f(b),X,Y,0,1,'stroke="var(--gold)" stroke-width="2.5" stroke-dasharray="7 5"',200),`Kurva A memuncak di p = ${number(a/10,1)}. Kurva B memuncak di p = ${number(b/10,1)}.${sama?' Keduanya berimpit.':''}`)+kunci([['A','var(--accent)'],['B, putus-putus','var(--gold)']])+metrics(['Puncak A',number(a/10,1),a+' dari 10'],['Puncak B',number(b/10,1),b+' dari 10']),
      sama?`Jumlah kepalanya sama, yaitu ${a}. Kedua kurva berimpit, apa pun urutannya.`:`Jumlah kepalanya berbeda, ${a} dan ${b}. Kedua kurva juga berbeda.${[a,b].some(t=>t===0||t===10)?' Puncak di 0 atau 1 tidak membuktikan bahwa koinnya selalu memberi hasil yang sama. Datanya baru 10 lemparan.':''}`]
  }]
})

define('rakit','3.4',0,'rakit','Tiga faktor','Atur p dan x.',[
  [{p:50,x:6},'Koin seimbang','Bobotnya log 1 = 0, jadi faktor ketiga 1 untuk semua x. Yang membedakan tinggi batang hanya h(x).','Naikkan p menjadi 60%'],
  [{p:60,x:6},'p = 60%','Bobotnya sekarang positif. Faktor ketiga membesar kalau x bertambah, jadi puncaknya pindah dari x = 5 ke x = 6.','Lihat x = 9'],
  [{p:60,x:9},'x = 9','c(p) dan bobotnya tetap, karena p tidak berubah. Yang berubah h(x) dan pangkat x. Tekan “Atur sendiri” untuk mencoba p di bawah 50%.']
],()=>[range('p','Peluang kepala p',5,95,50,'%',5)+range('x','Jumlah kepala x',0,10,6),({p,x})=>{
  const q=p/100,w=nol(Math.log(q/(1-q))),c=(1-q)**10,h=pilih(10,x),e=Math.exp(w*x),P=seq(11,k=>bino(10,q,k))
  return [hint('Sumbu tegak: peluang.')+petaBatang(P,0,{h:176,lab:'jumlah kepala x',warna:k=>k===x?EMAS:UNGU,alt:`Peluang binomial dengan n = 10 dan p = ${number(q,2)}. Di x = ${x} peluangnya ${lisan(P[x])}.`})+grid(['Tiga faktor','Nilai'],[['1. h(x), dari data',number(h)],['2. c(p), dari p','≈ '+penting(c)],['3. exp(w × x)',w===0||x===0?'1':'≈ '+penting(e)]])+metrics(['Hasil kali ketiganya',kiraKecil(P[x]),'f(x | p)'],['Bobot w',w===0?'0':'≈ '+penting(w),'dipakai di faktor 3']),
    (w===0?'p = 50%. Setiap kepala tambahan mengalikan faktor ketiga dengan 1.':`Setiap kepala tambahan mengalikan faktor ketiga dengan ${number(p)}/${number(100-p)}. ${w>0?'Rasio ini lebih dari 1, jadi bobotnya positif.':'Rasio ini kurang dari 1, jadi bobotnya negatif.'}`)+' Hasil kalinya dihitung sebelum dibulatkan.']
}])

define('dukungan','3.4',0,'dukungan','Batas yang mungkin','Pilih keluarga dan geser θ.',[
  [{k:0,t:1},'Batas ikut θ, θ = 1','Waktu tunggu tidak mungkin kurang dari 1. Hasil x = 1,5 masih punya kepadatan positif.','Geser θ menjadi 2'],
  [{k:0,t:2},'θ = 2','Garis tebalnya sekarang mulai dari 2. Kepadatan di x = 1,5 menjadi 0. Ini bukan keluarga eksponensial.','Ganti ke distribusi eksponensial'],
  [{k:1,t:2},'Batas tetap di 0','Di distribusi eksponensial, garis tebalnya selalu mulai dari 0. Yang berubah hanya tingginya. Tekan “Atur sendiri” untuk menggeser θ.']
],()=>[pick('k','Keluarga',['Batas ikut θ','Distribusi eksponensial'],0)+range('t','Parameter θ',.5,4,1,'',.5),({k,t})=>{
  const geser=!+k,a=geser?t:0,f=x=>x<a?0:Math.exp((a-x)/t)/t,m=2,{X,Y,latar,sumbu,d}=bidang(0,10,m,{tx:[0,2,4,6,8,10],ty:[0,1,2],lab:'waktu x',h:210}),y=f(1.5)
  const isi=latar+sumbu+(a>0?garis(X(0),Y(0),X(a),Y(0),'stroke="var(--accent)" stroke-width="3"')+garis(X(a),Y(0),X(a),Y(1/t),'stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="3 3"'):'')+kurva(f,X,Y,a,10,undefined,200)+garis(X(a),d+4,300,d+4,'stroke="var(--gold)" stroke-width="7"')+tanda(X(1.5),Y(y))
  return [hint('Sumbu tegak: kepadatan. Garis emas tebal: nilai x yang kepadatannya positif. Garis itu berlanjut ke kanan gambar. Bulatan: kepadatan di x = 1,5.')+svg(312,210,isi,`Kepadatan dengan θ = ${number(t,1)}. Kepadatannya positif mulai dari x = ${number(a,1)}.`)+metrics(['Mulai dari',number(a,1),geser?'ikut θ':'selalu 0'],['Kepadatan di 1,5',y===0?'0':bulatkan(y,4)]),
    geser?`Batasnya θ = ${number(t,1)}. Karena batas ini ikut parameter, rumusnya tidak bisa ditulis sebagai keluarga eksponensial.`:`Batasnya tidak memakai θ. Di sini θ = ${number(t,1)} hanya rata-rata waktu tunggunya.`]
}])

define('alami','3.4',0,'putar','Parameter alami','Atur η₁ dan η₂.',[
  [{a:1,b:0},'η₁ = 1, η₂ = 0','Ini normal standar: μ = 0 dan σ = 1.','Naikkan η₂ menjadi 2'],
  [{a:1,b:2},'η₂ = 2','Kurvanya bergeser ke 2. Lebarnya tetap.','Naikkan η₁ menjadi 4'],
  [{a:4,b:2},'η₁ = 4','η₂ tetap 2, tetapi kurvanya menyempit dan pusatnya kembali ke 0,5. Jadi η₂ bukan rata-rata.','Turunkan η₁ menjadi 0'],
  [{a:0,b:2},'η₁ = 0','Fungsinya terus naik ke kanan. Luasnya tak hingga, jadi tidak ada kepadatan. Tekan “Atur sendiri” dan pilih η₁ positif untuk kembali ke kurva normal.']
],()=>[range('a','Parameter η₁',-1,4,1,'',.25)+range('b','Parameter η₂',-4,4,0,'',.5),({a,b})=>{
  const ada=a>0,mu=ada?nol(b/a):null,s=ada?1/Math.sqrt(a):null,f=ada?x=>gauss((x-mu)/s)/s:x=>Math.exp(-a*x*x/2+b*x),m=ada?.9:4,{X,Y,latar,sumbu}=bidang(-8,8,m,{tx:[-8,-4,0,4,8],ty:[0,m/2,m],lab:'x',h:204,kiri:46}),[g,pot]=kurvaBatas(f,X,Y,-8,8,m,ada?undefined:'stroke="var(--contrast)" stroke-width="3" stroke-dasharray="7 5"',640)
  const jauh=ada&&Math.abs(mu)>8
  return [hint(ada?`Sumbu tegak: kepadatan.${jauh?' Puncaknya ada di luar gambar.':''}`:`Sumbu tegak: exp(−η₁x²/2 + η₂x), belum kepadatan.${pot?' Kurvanya keluar dari atas gambar.':''}`)+svg(312,204,latar+sumbu+(ada&&Math.abs(mu)<=8?putus(X(mu),Y(0),12):'')+g,ada?`Kurva normal dengan rata-rata ${number(mu,2)} dan simpangan baku ${number(s,2)}.`:'Fungsi yang luasnya tak hingga. Kurvanya tidak turun ke 0 di setidaknya satu sisi.')+metrics(['Rata-rata η₂/η₁',ada?bulatkan(mu,3):'–'],['Ragam 1/η₁',ada?bulatkan(1/a,3):'–']),
    jauh?`Puncaknya di x ${Number.isInteger(mu*100)?'=':'≈'} ${number(mu,2)}, di luar gambar. Yang terlihat hanya ekornya. Dekatkan η₂ ke 0 atau naikkan η₁ sampai puncaknya kembali.`:ada?`σ = 1/√η₁ ${Number.isInteger(s*100)?'=':'≈'} ${number(s,3)}. Mengubah η₁ menggeser pusat juga, kecuali kalau η₂ = 0.`:`Luasnya tak hingga. Syaratnya η₁ > 0. Geser η₁ ke kanan sampai positif untuk mendapat kurva normal.`]
}])

define('parabola','3.4',0,'parabola','Keluarga melengkung','Atur μ.',[
  [{m:1},'μ = 1','Ragamnya 1² = 1. Titiknya ada di parabola.','Naikkan μ menjadi 3'],
  [{m:3},'μ = 3','Pusatnya pindah ke 3, dan simpangan bakunya ikut menjadi 3. Kurvanya jauh lebih lebar.','Ganti μ menjadi −2'],
  [{m:-2},'μ = −2','Ragamnya 4. Tanda μ hanya menentukan sisi kiri atau kanan. Tekan “Atur sendiri” untuk mencoba μ = 0.']
],()=>[range('m','Rata-rata μ',-3,3,1,'',.5),({m})=>{
  const ada=m!==0,s=Math.abs(m),P=bidang(-3.3,3.3,10,{tx:[-3,-2,-1,0,1,2,3],ty:[0,5,10],lab:'rata-rata μ',h:170}),K=bidang(-12,12,.9,{tx:[-12,-6,0,6,12],ty:[0,.4,.8],lab:'hasil pengamatan x',h:170})
  const atas=kotak(P.X(-3.3),P.Y(10),P.X(3.3)-P.X(-3.3),P.Y(0)-P.Y(10),'fill="var(--tint)"')+P.latar+P.sumbu+kurva(v=>v*v,P.X,P.Y,-3.16,3.16)+titik(P.X(0),P.Y(0),false,'var(--accent)',5)+(ada?tanda(P.X(m),P.Y(m*m)):'')
  const bawah=K.latar+K.sumbu+(ada?putus(K.X(m),K.Y(0),12)+kurva(x=>gauss((x-m)/s)/s,K.X,K.Y,-12,12,undefined,300):'')
  return [hint('Atas, sumbu tegak: ragam σ². Bidang berwarna: semua pilihan di keluarga penuh. Bawah: kepadatan.')+'<div class="berdampingan">'+svg(312,170,atas,`Parabola σ² = μ². ${ada?`Titik pilihan ada di μ = ${number(m,1)} dan σ² = ${number(m*m,2)}.`:'Titik (0, 0) tidak ikut.'}`)+svg(312,170,bawah,ada?`Kurva normal dengan rata-rata ${number(m,1)} dan simpangan baku ${number(s,1)}.`:'Tidak ada kurva, karena ragamnya 0.')+'</div>'+metrics(['Ragam σ² = μ²',ada?number(m*m,2):'–'],['P(X < 0)',ada?kira(m>0?ekorZ(1):Phi(1)):'–']),
    ada?`Satu angka μ menentukan pusat dan lebarnya. Nol selalu berjarak tepat satu simpangan baku dari pusat, jadi P(X < 0) hanya bergantung pada tanda μ.`:'μ = 0 tidak termasuk keluarga ini. Ragamnya 0, jadi tidak ada kepadatan. Geser μ ke kiri atau ke kanan.']
}])
// §3.5 Keluarga lokasi dan skala
define('cairan','3.5',0,'cairan','Satu termometer','Atur suhu sebenarnya.',[
  [{m:40},'Cairan pertama, 40 °C','Galat kali ini sekitar +1,3 °C. Jadi termometer menunjukkan sekitar 41,3 °C.','Pindah ke cairan 60 °C'],
  [{m:60},'Cairan kedua, 60 °C','Galatnya dibuat sama supaya kamu bisa membandingkan. Bacaannya sekitar 61,3 °C. Kurva hasil bacanya bergeser 20 derajat.','Baca sekali lagi'],
  [{m:60,act:'baca'},'Bacaan baru','Galatnya sekarang lain, tetapi kedua kurvanya tetap. Tekan “Atur sendiri” untuk mencoba suhu lain.']
],()=>{
  const acak=undian(3515),galat=()=>{const u=acak(),v=acak();return 2*Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};let z=1.3
  return [range('m','Suhu sebenarnya μ',34,66,40,' °C')+button('baca','Baca sekali lagi'),({m},act)=>{
    if(act==='baca')z=galat()
    const f=x=>gauss(x/2)/2,A=bidang(-30,30,.22,{tx:[-30,-20,-10,0,10,20,30],ty:[0,.1,.2],lab:'galat Z, °C',h:156}),C=bidang(20,80,.22,{tx:[20,30,40,50,60,70,80],ty:[0,.1,.2],lab:'angka yang terbaca X, °C',h:156}),x=m+z
    // Galat yang hampir nol mendapat angka tambahan supaya tidak tertulis ±0.
    const d=Math.abs(z)<.05?Math.min(12,Math.ceil(-Math.log10(Math.abs(z)||1e-12))):1,zt=(z>0?'+':'')+number(z,d),xt=number(x,d)
    return [hint('Sumbu tegak: kepadatan per °C. Bulatan: satu bacaan yang sama di kedua gambar. Garis putus-putus: pusat. Kedua ekor kurva terus berlanjut di luar gambar.')+'<div class="berdampingan">'+svg(312,156,A.latar+putus(A.X(0),A.Y(0),10)+A.sumbu+kurva(f,A.X,A.Y,-30,30,undefined,360)+tanda(A.X(z),A.Y(f(z))),`Kurva galat berpusat di 0. Galat kali ini ${zt} derajat.`)+svg(312,156,C.latar+putus(C.X(m),C.Y(0),10)+C.sumbu+kurva(t=>f(t-m),C.X,C.Y,20,80,undefined,360)+tanda(C.X(x),C.Y(f(z))),`Kurva bacaan berpusat di ${m}. Bacaan kali ini ${xt} derajat.`)+'</div>'+metrics(['Galat Z','≈ '+zt+' °C'],['Terbaca X','≈ '+xt+' °C']),
      `${m} ${z<0?'−':'+'} ${number(Math.abs(z),d)} ≈ ${xt} °C. ${Math.abs(z)>4?'Galat di luar −4 sampai 4 derajat jarang, tetapi mungkin. ':''}Dalam praktik kamu hanya melihat angka ${xt}. μ dan galatnya tidak terlihat.`]
  }]
})

define('geser','3.5',0,'geser','Keluarga lokasi','Geser μ.',[
  [{m:0,s:0},'μ = 0','Ini kurva bakunya, normal standar. Kurva tebal dan tipis berimpit. Luas dari −1 sampai 2 sekitar 0,8186.','Geser μ menjadi 2'],
  [{m:2,s:0},'μ = 2, selang ikut','Selangnya sekarang dari 1 sampai 4. Luasnya tetap sekitar 0,8186.','Kembalikan selang ke −1 sampai 2'],
  [{m:2,s:1},'Selang tetap di tempat','Kurvanya sudah pindah, tetapi selangnya tidak. Luasnya turun menjadi sekitar 0,4987. Tekan “Atur sendiri” untuk mencoba μ negatif.']
],()=>[range('m','Lokasi μ',-3,4,0,'',.5)+pick('s','Selang',['Ikut μ','Tetap −1 sampai 2'],0),({m,s})=>{
  const a=+s?-1:m-1,b=+s?2:m+2,{X,Y,latar,sumbu}=bidang(-6,8,.45,{tx:[-6,-4,-2,0,2,4,6,8],ty:[0,.2,.4],lab:'x',h:200}),f=x=>gauss(x-m),p=Phi(b-m)-Phi(a-m)
  return [hint(`Sumbu tegak: kepadatan. Kurva tipis: normal standar, μ = 0.${m===0?' Sekarang kedua kurva berimpit.':''}`)+svg(312,200,latar+luasan(f,X,Y,a,b,'fill="var(--gold)"')+sumbu+kurva(gauss,X,Y,-6,8,'stroke="var(--muted)" stroke-width="1.5"',160)+kurva(f,X,Y,-6,8,undefined,160)+putus(X(m),Y(0),10),`Kurva normal yang digeser ke ${number(m,1)}. Daerah dari ${number(a,1)} sampai ${number(b,1)} diwarnai.`)+metrics(['Selang',number(a,1)+' sampai '+number(b,1)],['Peluangnya',kira(p)]),
    +s?m===0?'Selangnya sama dengan selang baku, karena μ = 0.':m===1?'Diukur dari pusat, selangnya dari −2 sampai 1. Itu cermin dari −1 sampai 2. Kurvanya simetris, jadi peluangnya kebetulan sama dengan saat μ = 0.':`Diukur dari pusat, selangnya sekarang dari ${number(-1-m,1)} sampai ${number(2-m,1)}. Peluangnya berbeda dari 0,8186.`:'Diukur dari pusat, selangnya selalu dari −1 sampai +2. Peluangnya tidak berubah.']
}])

define('ambang','3.5',0,'ambang','Parameter ambang','Geser μ.',[
  [{m:0},'μ = 0','Ini distribusi eksponensial biasa. Peluang menunggu lebih dari 3 menit sekitar 0,0498.','Geser μ menjadi 2'],
  [{m:2},'μ = 2','Hasil di bawah 2 menit sekarang mustahil. Peluang lebih dari 3 menit naik menjadi sekitar 0,3679.','Geser μ menjadi 4'],
  [{m:4},'μ = 4','Semua hasil paling sedikit 4 menit, jadi peluang lebih dari 3 menit tepat 1. Tekan “Atur sendiri” untuk mencoba nilai lain.']
],()=>[range('m','Ambang μ',-2,6,0,' menit',.5),({m})=>{
  const f=c=>x=>x<c?0:Math.exp(c-x),{X,Y,latar,sumbu}=bidang(-2,10,1.1,{tx:[-2,0,2,4,6,8,10],ty:[0,.5,1],lab:'waktu x, menit',h:200}),p=m>=3?1:Math.exp(m-3),gbr=(c,o)=>garis(X(c),Y(0),X(c),Y(1),o+' stroke-dasharray="3 3"')+kurva(f(c),X,Y,c,10,o,160)
  return [hint(`Sumbu tegak: kepadatan per menit. ${tipis([0,2,4],m,'μ = ')} Gambar berhenti di 10 menit, dan peluang sesudahnya ${ekorTeks(Math.exp(m-10))}.`)+svg(312,200,latar+luasan(f(m),X,Y,Math.max(3,m),10,'fill="var(--gold)"')+sumbu+[0,2,4].filter(c=>c!==m).map(c=>gbr(c,TIPIS)).join('')+garis(X(-2),Y(0),X(m),Y(0),'stroke="var(--accent)" stroke-width="3"')+gbr(m,'stroke="var(--accent)" stroke-width="3"'),`Kepadatan eksponensial yang mulai dari ${number(m,1)} menit.`)+metrics(['Hasil terkecil',number(m,1)+' menit'],['Lebih dari 3 menit',m>=3?'1':kira(p)]),
    m<0?'μ negatif membuat hasil negatif mungkin. Kalau x adalah waktu, model seperti ini tidak masuk akal, jadi μ dibatasi mulai dari 0.':m>3?'Semua hasil lebih dari 3 menit, jadi peluangnya tepat 1.':m===3?'Hasil terkecilnya tepat 3 menit, dan peluang mendapat tepat 3 menit adalah 0. Jadi peluang lebih dari 3 menit tepat 1.':`Rata-ratanya μ + 1 = ${number(m+1,1)} menit. Di sini μ bukan rata-rata, melainkan batas bawah.`]
}])

const BAKU=[['Normal',gauss,a=>pusat(a)],['Eksponensial ganda',x=>Math.exp(-Math.abs(x))/2,a=>1-Math.exp(-a)],['Eksponensial',x=>x<0?0:Math.exp(-x),a=>1-Math.exp(-a)]]
// Peluang bentuk baku k di bawah a atau di atas b, untuk a < 0 < b.
const ekorBaku=(k,a,b)=>[ekorZ(-a)+ekorZ(b),(Math.exp(a)+Math.exp(-b))/2,Math.exp(-b)][k]
define('skala','3.5',0,'regang','Keluarga skala','Atur σ dan bentuknya.',[
  [{s:1,k:0},'σ = 1','Ini bentuk bakunya. Tinggi di tengah sekitar 0,4.','Regangkan menjadi σ = 2'],
  [{s:2,k:0},'σ = 2','Dua kali lebih lebar, dan puncaknya tinggal separuh. Daerah emas ikut melebar, tetapi luasnya tetap sekitar 0,683.','Mampatkan menjadi σ = 0,5'],
  [{s:.5,k:0},'σ = 0,5','Sekarang sempit dan tinggi. Luas daerah emas masih sama.','Ganti ke bentuk eksponensial'],
  [{s:2,k:2},'Eksponensial, σ = 2','Titik 0 tetap di tempatnya, jadi kurvanya hanya melebar ke kanan. Tekan “Atur sendiri” untuk mencoba bentuk lain.']
],()=>[range('s','Skala σ',.5,3,1,'',.25)+pick('k','Bentuk baku',BAKU.map(x=>x[0]),0),({s,k})=>{
  const [n,f,F]=BAKU[k],g=c=>x=>f(x/c)/c,eks=+k===2,m=+k===1?1.1:+k===2?2.1:.9,a=eks?-1:-7,b=eks?9:7,{X,Y,latar,sumbu}=bidang(a,b,m,{tx:eks?[0,2,4,6,8]:[-6,-4,-2,0,2,4,6],ty:+k===1?[0,.5,1]:eks?[0,1,2]:[0,.4,.8],lab:'x',h:204})
  const gbr=(c,o)=>(eks?garis(X(0),Y(0),X(0),Y(1/c),o):'')+(+k===1?kurva(g(c),X,Y,a,0,o,140)+kurva(g(c),X,Y,0,b,o,140):kurva(g(c),X,Y,eks?0:a,b,o,280)),tp=f(0)/s
  return [hint(`Sumbu tegak: kepadatan. ${tipis([.5,1,2],s,'σ = ')} Gambar dipotong di tepi. Peluang di luarnya ${ekorTeks(ekorBaku(k,a/s,b/s))}.`)+svg(312,204,latar+luasan(g(s),X,Y,eks?0:-s,s,'fill="var(--gold)"')+sumbu+[.5,1,2].filter(c=>c!==s).map(c=>gbr(c,TIPIS)).join('')+gbr(s,'stroke="var(--accent)" stroke-width="3"'),`Bentuk ${n.toLowerCase()} dengan skala ${number(s,2)}. Tinggi tertingginya ${number(tp,3)}.`)+metrics(['Tinggi di 0',bulatkan(tp,3)],['Dari −σ sampai σ',kira(F(1))]),
    `Lebarnya dikali ${number(s,2)} dan tingginya dibagi ${number(s,2)}.${eks?' Di kiri 0 tidak ada peluang, jadi daerah emasnya mulai dari 0.':''} Luas daerah emasnya tidak bergantung pada σ.`]
}])

define('gabung','3.5',0,'gabung','Lokasi dan skala','Atur μ dan σ.',[
  [{m:0,s:1,k:0},'Mulai dari bentuk baku','Titik z = 1 ada di x = 1, dengan tinggi sekitar 0,242.','Regangkan: σ = 2'],
  [{m:0,s:2,k:0},'Diregangkan dulu','Titiknya pindah ke x = 2. Tingginya tinggal setengah.','Geser: μ = 3'],
  [{m:3,s:2,k:0},'Lalu digeser','Titiknya sekarang di x = 3 + 2 × 1 = 5. Tingginya tidak berubah lagi. Tekan “Atur sendiri” untuk memilih bentuk lain.']
],()=>[range('m','Lokasi μ',-4,4,0,'',.5)+range('s','Skala σ',.5,3,1,'',.5)+pick('k','Bentuk baku',BAKU.map(x=>x[0]),0),({m,s,k})=>{
  const [n,f,F]=BAKU[k],g=x=>f((x-m)/s)/s,eks=+k===2,t=rapih(Math.max(f(0),f(0)/s)*1.04),{X,Y,latar,sumbu}=bidang(-10,10,t,{tx:[-10,-5,0,5,10],ty:[0,t/2,t],lab:'x',h:204,kiri:46})
  const gbr=(h,c,o)=>eks?garis(X(c),Y(0),X(c),Y(h(c)),o)+kurva(h,X,Y,c,10,o,240):kurva(h,X,Y,-10,c,o,160)+kurva(h,X,Y,c,10,o,160),x=m+s,luar=eks?Math.exp(-(10-m)/s):ekorBaku(k,(-10-m)/s,(10-m)/s),sebelah=eks?1-Math.exp(-1):.5+F(1)/2
  return [hint(`Sumbu tegak: kepadatan. Kurva tipis: bentuk baku. Bulatan kosong: titik z = 1. Bulatan emas: tempatnya yang baru.${m===0&&s===1?' Sekarang kedua kurva dan kedua titik berimpit.':x===1?' Titiknya kebetulan tetap di x = 1, tetapi kurvanya berbeda.':''} Peluang di luar gambar ${ekorTeks(luar)}.`)+svg(312,204,latar+sumbu+gbr(f,0,'stroke="var(--muted)" stroke-width="1.5"')+gbr(g,m,'stroke="var(--accent)" stroke-width="3"')+titik(X(1),Y(f(1)),false,'var(--muted)',5)+tanda(X(x),Y(g(x))),`Bentuk ${n.toLowerCase()} dengan lokasi ${number(m,1)} dan skala ${number(s,1)}. Titik z = 1 pindah ke ${number(x,1)}.`)+metrics(['Letak μ + σ',number(x,1)],['Tinggi f(1)/σ',bulatkan(f(1)/s,3)]),
    `P(X ≤ ${number(x,1)}) = P(Z ≤ 1) ${kira(sebelah)}. Nilai ini tidak bergantung pada μ dan σ. Peluangnya dihitung sampai ujung distribusi, bukan sampai tepi gambar.`]
}])
// §3.6 Ketaksamaan dan identitas
// Empat bentuk dengan rata-rata 0 dan simpangan baku 1: [nama, kepadatan, P(|Z| ≥ t)]. Bentuk terakhir diskret.
const LEBAR3=Math.sqrt(3),MELESET=[['Normal',gauss,t=>2*ekorZ(t)],['Seragam',z=>Math.abs(z)<=LEBAR3?1/(2*LEBAR3):0,t=>t<LEBAR3?1-t/LEBAR3:0],['Miring',z=>z<-1?0:Math.exp(-1-z),t=>Math.exp(-1-t)+(t<1?1-Math.exp(t-1):0)],['Tiga nilai',null,t=>t<=2?.25:0]]
define('meleset','3.6',0,'meleset','Batas dan peluang','Pilih bentuk dan jarak.',[
  [{b:0,t:2},'Bentuk normal','Peluang meleset 10 menit atau lebih sekitar 0,0455, atau 4,55%. Batasnya 0,25, atau 25%. Batas itu jauh lebih besar, tetapi berlaku untuk semua bentuk.','Ganti ke bentuk miring'],
  [{b:2,t:2},'Bentuk miring','Peluang meleset 10 menit atau lebih sekitar 0,0498, semuanya di sisi 40 menit atau lebih. Batasnya tetap 0,25, karena rata-rata dan simpangan bakunya sama.','Ganti ke tiga nilai'],
  [{b:3,t:2},'Hanya tiga nilai yang mungkin','Waktunya 20, 30, atau 40 menit, dengan peluang 0,125, 0,75, dan 0,125. Peluang melesetnya tepat 0,25, sama dengan batasnya.','Lebarkan jarak menjadi 2,5'],
  [{b:3,t:2.5},'Batas bukan taksiran','Sekarang tidak ada hasil yang meleset sejauh itu. Batasnya masih 0,16. Batas hanya mengatakan “tidak lebih dari”. Tekan “Atur sendiri” untuk mencoba jarak lain.']
],()=>[pick('b','Bentuk sebaran',MELESET.map(x=>x[0]),0)+range('t','Jarak t',.5,4,2,' simpangan baku',.1),({b,t})=>{
  const [n,f,P]=MELESET[b],d=+b===3,p=P(t),batas=1/(t*t),m=d?1:+b===2?1.1:.45,{X,Y,latar,sumbu}=bidang(-4.4,4.4,m,{tx:[-4,-2,0,2,4],ty:d?[0,.5,1]:+b===2?[0,.5,1]:[0,.2,.4],fx:z=>number(30+5*z),fy:v=>number(d?v:v/5,2),lab:'waktu perjalanan, menit',h:204,kiri:46})
  const W=.5,isi=d?[[-2,.125],[0,.75],[2,.125]].map(([z,q])=>kotak(X(z-W/2),Y(q),X(W)-X(0),Y(0)-Y(q),Math.abs(z)>=t?EMAS:UNGU)).join(''):''
  const ujung=+b===1?LEBAR3:4.4,gbr=d?'':+b===1?luasan(f,X,Y,-LEBAR3,Math.max(-LEBAR3,-t),EMAS)+luasan(f,X,Y,Math.min(LEBAR3,t),LEBAR3,EMAS):luasan(f,X,Y,+b===2?-1:-4.4,-t,EMAS)+luasan(f,X,Y,t,4.4,EMAS)
  const gk=d?'':+b===1?`<path d="M${X(-4.4)} ${Y(0)}H${X(-LEBAR3).toFixed(1)}V${Y(f(0)).toFixed(1)}H${X(LEBAR3).toFixed(1)}V${Y(0)}H${X(4.4)}" fill="none" stroke="var(--accent)" stroke-width="3"/>`:+b===2?garis(X(-4.4),Y(0),X(-1),Y(0),'stroke="var(--accent)" stroke-width="3"')+garis(X(-1),Y(0),X(-1),Y(1),'stroke="var(--accent)" stroke-width="3"')+kurva(f,X,Y,-1,4.4):kurva(f,X,Y,-4.4,4.4)
  const kiri=30-5*t,kan=30+5*t,tepat=+b===3&&t===2
  return [hint(`Sumbu tegak: ${d?'peluang':'kepadatan per menit'}. Garis putus-putus: ${number(kiri,1)} dan ${number(kan,1)} menit.${+b===0||+b===2?` ${+b?'Ekor kanan':'Kedua ekor'} berlanjut melewati gambar.`:''}`)+svg(312,204,latar+(d?isi:gbr)+sumbu+gk+putus(X(-t),Y(0),12)+putus(X(t),Y(0),12),`Sebaran ${n.toLowerCase()} dengan rata-rata 30 menit dan simpangan baku 5 menit. Hasil ${number(kiri,1)} menit atau kurang, dan ${number(kan,1)} menit atau lebih, diwarnai emas.`)+metrics(['Peluang meleset',p===0?'0':p===.25?'0,25':kira(p),'bentuk '+n.toLowerCase()],['Batas 1/t²',bulatkan(batas,4),batas>1?'lebih dari 1':'semua bentuk']),
    t<=1?'Untuk t sampai 1, batasnya 1 atau lebih. Setiap peluang memang tidak lebih dari 1, jadi batas ini tidak menambah keterangan.':tepat?'Peluangnya tepat sama dengan batasnya. Jadi 1/t² tidak bisa dikecilkan kalau bentuk sebarannya tidak diketahui.':p===0?'Tidak ada hasil yang meleset sejauh ini. Batasnya tetap benar, tetapi jauh dari peluang sebenarnya.':p<batas/10?'Peluangnya kurang dari sepersepuluh batasnya.':`Bandingkan peluang dengan batasnya: ${pct(p)} ÷ ${pct(batas)} ≈ ${number(p/batas,2)}. Peluang melesetnya tetap ${pct(p)}. Angka ${number(p/batas,2)} hanya menunjukkan seberapa dekat peluang itu dengan batasnya.`]
}])

define('pilih-t','3.6',0,'pilih-t','Batas lewat MGF','Geser t.',[
  [{a:2,t:.5},'t = 0,5','Batasnya sekitar 0,4169. Peluang sebenarnya sekitar 0,0228.','Geser t menjadi 2'],
  [{a:2,t:2},'t = 2','Ini titik terendahnya: e⁻², sekitar 0,1353. Untuk normal standar, t terbaik sama dengan a.','Geser t menjadi 3,5'],
  [{a:2,t:3.5},'t terlalu besar','Batasnya naik lagi menjadi sekitar 0,4169. Semua t positif di sini memberi batas yang benar, tetapi tidak sama ketatnya. Tekan “Atur sendiri” untuk mengganti a.']
],()=>[range('a','Batas a',.5,4,2,'',.5)+range('t','Pilihan t',.1,6,.5,'',.1),({a,t})=>{
  const f=s=>Math.exp(s*s/2-a*s),v=f(t),p=ekorZ(a),m=1.5,{X,Y,latar,sumbu}=bidang(0,6,m,{tx:[0,1,2,3,4,5,6],ty:[0,.5,1,1.5],lab:'t',h:200}),[g,pot]=kurvaBatas(f,X,Y,0,6,m),luar=v>m
  return [hint(`Sumbu tegak: batas untuk P(Z ≥ ${number(a,1)}). Garis mendatar putus-putus: peluang sebenarnya. Garis tegak putus-putus: t yang dipilih.${pot?' Kurvanya keluar dari atas gambar.':''}`)+svg(312,200,latar+sumbu+garis(X(0),Y(p),X(6),Y(p),PUTUS)+g+putus(X(t),Y(0),12)+(luar?'':tanda(X(t),Y(v))),`Kurva batas terhadap t, paling rendah di t = ${number(a,1)}. Pada t = ${number(t,1)} batasnya ${angka(v,4)}.`)+kunci([['Batas','var(--accent)'],['Peluang sebenarnya','var(--contrast)']])+metrics(['Batas di t ini',Math.abs(v-1)<1e-9?'1':'≈ '+angka(v,4)],['Sebenarnya',kira(p),`P(Z ≥ ${number(a,1)})`]),
    (luar?'Titiknya ada di atas gambar. ':'')+(v>1+1e-12?'Batasnya lebih dari 1, jadi tidak memberi keterangan.':Math.abs(t-a)<1e-9?'Ini t terbaik untuk a yang dipilih, tetapi batasnya tetap lebih besar dari peluang sebenarnya.':Math.abs(v-1)<1e-9?'Batasnya tepat 1, jadi tidak memberi keterangan.':`Batas ini benar, tetapi belum yang terkecil. Yang terkecil ada di t = ${number(a,1)}, yaitu ${kira(f(a))}.`)]
}])

// Banyaknya angka penting yang perlu ditulis supaya hasil kali yang tampil cocok dengan hasil yang dibulatkan.
const cukup=(p,k,d=4)=>{for(let n=5;n<12;n++)if((+p.toPrecision(n)*k).toPrecision(d)===(p*k).toPrecision(d))return n;return 12}
define('tangga','3.6',0,'tangga','Peluang dari sebelumnya','Atur λ dan x.',[
  [{l:3,x:0},'Mulai dari nol','P(X = 0) = e⁻³, sekitar 0,0498. Semua batang lain dihitung dari sini.','Kalikan dengan 3 ÷ 1'],
  [{l:3,x:1},'Kalikan 3 ÷ 1','Peluangnya tiga kali lebih besar, sekitar 0,1494.','Kalikan dengan 3 ÷ 2'],
  [{l:3,x:2},'Kalikan 3 ÷ 2','Pengalinya 1,5, jadi peluangnya masih naik menjadi sekitar 0,2240.','Kalikan dengan 3 ÷ 3'],
  [{l:3,x:3},'Kalikan 3 ÷ 3','Pengalinya 1, jadi dua batang terakhir sama tinggi. Sesudah ini pengalinya kurang dari 1. Tekan “Atur sendiri” untuk meneruskan.']
],()=>[range('l','Rata-rata λ',1,8,3)+range('x','Nilai x',0,14,0),({l,x})=>{
  const P=seq(15,i=>poi(l,i)),k=x?l/x:1
  return [hint(`Sumbu tegak: peluang. Batang bergaris putus-putus: langkah berikutnya. Gambar berhenti di x = 14. Peluang X > 14 ${ekorTeks(poiEkor(l,15))}.`)+petaBatang(P,0,{lab:'x',alt:`Peluang Poisson dengan rata-rata ${l}, dihitung sampai x = ${x}.`,warna:i=>i===x?EMAS:i<x?UNGU:'fill="none" stroke="var(--edge)" stroke-dasharray="3 3"'})+metrics([`P(X = ${x})`,kiraKecil(P[x])],x?['Pengali λ ÷ x',bulatkan(k,4),`dari P(X = ${x-1})`]:['Nilai awal','e'+atas(-l)]),
    x===0?'Belum ada pengali. Nilai awalnya e pangkat −λ.':`${penting(P[x-1],cukup(P[x-1],k))} × ${l}/${x} ≈ ${penting(P[x],4)}. Pembulatan dilakukan di akhir. ${k>1?'Pengalinya lebih dari 1, jadi peluangnya naik.':k===1?'Pengalinya 1, jadi peluangnya tetap.':'Pengalinya kurang dari 1, jadi peluangnya turun.'}`]
}])

const STEIN=[['g(x) = x',x=>x,()=>1,(c,s)=>s*s],['g(x) = x²',x=>x*x,x=>2*x,(c,s)=>2*c*s*s],['g(x) = x³',x=>x**3,x=>3*x*x,(c,s)=>3*s*s*(c*c+s*s)]]
define('stein','3.6',0,'stein','Dua luas','Atur g, θ, dan σ.',[
  [{g:0,c:1,s:1},'g(x) = x','Kedua totalnya 1, yaitu ragamnya. Bentuk kurvanya berbeda, tetapi totalnya sama.','Ganti ke g(x) = x²'],
  [{g:1,c:1,s:1},'g(x) = x²','Di kiri pusat, kurva pertama negatif. Setelah dijumlahkan, totalnya 2. Kurva kedua juga memberi 2.','Geser pusatnya ke 0'],
  [{g:1,c:0,s:1},'Pusat di 0','Bagian positif dan negatif sama besar di kedua gambar. Keduanya 0. Tekan “Atur sendiri” untuk mencoba g(x) = x³.']
],()=>[pick('g','Fungsi g',STEIN.map(x=>x[0]),0)+range('c','Rata-rata θ',-2,2,1,'',.5)+range('s','Simpangan baku σ',.5,1.5,1,'',.25),({g,c,s})=>{
  const [n,G,D,V]=STEIN[g],f=x=>gauss((x-c)/s)/s,A=x=>G(x)*(x-c)*f(x),C=x=>s*s*D(x)*f(x),a=c-5*s,b=c+5*s,N=400,T=seq(N+1,i=>a+(b-a)*i/N)
  const hi=Math.max(...T.map(A),...T.map(C)),lo=Math.min(0,...T.map(A),...T.map(C)),q=rapih(Math.max(hi,-lo)*1.05),min=lo<-q*.02?(-lo<=q/2?-q/2:-q):0,total=h=>{const d=.02*s;let z=0;for(let i=-500;i<500;i++){const u=c+i*d;z+=(h(u)+4*h(u+d/2)+h(u+d))*d/6}return nol(z)}
  const satu=(h,judul,alt)=>{const B=bidang(-9.6,9.6,q,{min,tx:[-8,-4,0,4,8],ty:min?[min,0,q]:[0,q/2,q],lab:judul,h:170,kiri:52}),pos=x=>Math.max(0,h(x)),neg=x=>Math.min(0,h(x));return svg(312,170,B.latar+luasan(pos,B.X,B.Y,a,b,'fill="var(--gold)"',N)+luasan(neg,B.X,B.Y,a,b,'fill="var(--selected)"',N)+B.sumbu+kurva(h,B.X,B.Y,a,b,'stroke="var(--accent)" stroke-width="2.5"',N)+putus(B.X(c),B.d,8),alt)}
  const I=total(A),J=total(C),v=V(c,s)
  return [hint('Garis putus-putus: θ. Skala tegak kedua gambar sama. Ekor yang hampir nol tidak diwarnai, tetapi ikut dihitung.')+'<div class="berdampingan">'+satu(A,'x · gambar pertama: g(x)(x − θ) f(x)',`Kurva g(x) kali x dikurangi θ kali kepadatan. Totalnya ${number(I,3)}.`)+satu(C,'x · gambar kedua: σ² g′(x) f(x)',`Kurva σ kuadrat kali turunan g kali kepadatan. Totalnya ${number(J,3)}.`)+'</div>'+kunci([['Positif','var(--gold)'],['Negatif','var(--selected)']])+metrics(['Total pertama',bulatkan(nol(I),3),'E[g(X)(X − θ)]'],['Total kedua',bulatkan(nol(J),3),'σ² E g′(X)']),
    `${n}. Kedua totalnya ${Number.isInteger(Math.round(v*1e7)/1e4)?'':'sekitar '}${number(v,3)}${v===0?', karena bagian positif dan negatif saling menghapus':''}.`]
}])

const GESER=[['g(x) = 1',x=>1],['g(x) = x',x=>x],['g(x) = x²',x=>x*x]]
define('geser-indeks','3.6',0,'geser-indeks','Batang yang bergeser','Atur g, λ, dan x.',[
  [{g:0,l:3,x:2},'Satu batang, dua tempat','Batang x = 2 di gambar pertama sama tinggi dengan batang y = 3 di gambar kedua.','Geser ke x = 3'],
  [{g:0,l:3,x:3},'Pasangan berikutnya','x = 3 berpasangan dengan y = 4. Setiap batang hanya pindah satu langkah ke kanan, jadi totalnya sama.','Ganti ke g(x) = x²'],
  [{g:2,l:3,x:3},'Pola yang sama','Tinggi batangnya berubah, tetapi pasangannya tetap. Kedua totalnya 36. Tekan “Atur sendiri” untuk mencoba λ lain.']
],()=>[pick('g','Fungsi g',GESER.map(x=>x[0]),0)+range('l','Rata-rata λ',1,5,3)+range('x','Nilai x',0,10,2),({g,l,x})=>{
  const [n,G]=GESER[g],K=12,A=seq(K+1,i=>l*G(i)*poi(l,i)),C=seq(K+2,i=>i?i*G(i-1)*poi(l,i):0),m=rapih(Math.max(...A)*1.05),tot=[l,l*l,l*(l+l*l)][g]
  const satu=(P,z,lab,alt)=>{const B=bidang(-.7,13.7,m,{tx:[0,2,4,6,8,10,12],ty:[0,m/2,m],lab,h:164,kiri:46});return svg(312,164,B.latar+batang(P,B.X,B.Y,0,i=>i===z?EMAS:UNGU)+B.sumbu+`<path d="M${B.X(z).toFixed(1)} ${B.d+2}l-4 7h8z" fill="var(--contrast)"/>`,alt)}
  const sisa=l*(g==0?poiEkor(l,13):g==1?l*poiEkor(l,12):l*l*poiEkor(l,11)+l*poiEkor(l,12))
  return [hint(`Skala tegak kedua gambar sama. Segitiga menandai pasangannya, juga kalau tingginya 0. Jumlah tinggi semua batang di luar gambar ${ekorTeks(sisa)}.`)+'<div class="berdampingan">'+satu(A,x,'x · tinggi λ g(x) P(X = x)',`Batang pertama. Di x = ${x} tingginya ${angka(A[x],4)}.`)+satu(C,x+1,'y · tinggi y g(y − 1) P(X = y)',`Batang kedua, bergeser satu ke kanan. Di y = ${x+1} tingginya ${angka(C[x+1],4)}.`)+'</div>'+metrics([`Tinggi di x = ${x}`,A[x]===0?'0':'≈ '+angka(A[x],4)],[`Tinggi di y = ${x+1}`,C[x+1]===0?'0':'≈ '+angka(C[x+1],4)]),
    `${n}. Kalau semua batang dijumlahkan sampai tak hingga, kedua gambar memberi total ${number(tot)}.`]
}])
// §3.8 Catatan tentang distribusi
define('potong','3.8',0,'potong','Potongan waktu','Pilih panjang potongan.',[
  [{h:0},'Satu jam penuh','Dengan laju 3 orang per jam, satu jam sering berisi dua orang atau lebih. Potongan ini masih terlalu panjang.','Potong setiap 15 menit'],
  [{h:2},'Setiap 15 menit','Sebagian besar potongan kosong atau berisi satu orang. Yang berisi dua atau lebih tinggal sedikit.','Potong setiap 1 menit'],
  [{h:4},'Setiap 1 menit','Peluang tepat satu, dibagi panjang selang, mendekati laju 3 per jam. Untuk dua atau lebih, hasilnya mendekati 0. Tekan “Atur sendiri” untuk mengundi lagi.']
],()=>{
  const acak=undian(3803),undi=()=>{const r=[];let t=0;while(true){t-=20*Math.log(acak());if(t>=240)return r;r.push(t)}};let D=undi()
  return [pick('h','Panjang potongan',['1 jam','30 menit','15 menit','5 menit','1 menit'],0)+button('undi','Undi kedatangan baru'),({h},act)=>{
    if(act==='undi')D=undi()
    const m=[60,30,15,5,1][h],n=240/m,C=seq(n,i=>D.filter(t=>t>=i*m&&t<(i+1)*m).length),X=skala(0,60,52,300),j=m/60,a=3*Math.exp(-3*j),x=3*j,b=-(Math.expm1(-x)+x*Math.exp(-x))/j
    const isi=seq(4,r=>{const y=12+r*40;return teks(44,y+19,'Jam '+(r+1),kanan+' font-size="13"')+seq(60/m,c=>{const k=C[r*60/m+c];return kotak(X(c*m),y,X(m)-X(0),28,`fill="${k===0?'#fff':k===1?'var(--selected)':'var(--gold)'}" stroke="var(--edge)" stroke-width="${m===1?.5:1}"`)}).join('')+D.filter(t=>t>=r*60&&t<(r+1)*60).map(t=>garis(X(t-r*60),y-3,X(t-r*60),y+31,'stroke="var(--contrast)" stroke-width="2"')).join('')}).join('')+[0,15,30,45,60].map(v=>garis(X(v),172,X(v),177,'stroke="var(--ink)"')+teks(Math.min(X(v),302),192,v,tengah+' font-size="13"')).join('')+garis(52,172,300,172,'stroke="var(--ink)"')+teks(176,210,'menit dalam jam itu',tengah+' font-size="13" class="q"')
    const k0=C.filter(v=>v===0).length,k1=C.filter(v=>v===1).length,k2=n-k0-k1
    return [hint('Empat jam pengamatan. Garis tegak tebal: satu kedatangan. Jarak antarkedatangan diundi dari distribusi eksponensial dengan rata-rata 20 menit. Dua kedatangan yang sangat dekat bisa tampak sebagai satu garis.')+svg(312,214,isi,`${D.length} kedatangan dalam empat jam, dibagi menjadi ${n} potongan. ${k0} kosong, ${k1} berisi satu, ${k2} berisi dua atau lebih.`)+kunci([['Kosong','#fff'],['Satu','var(--selected)'],['Dua atau lebih','var(--gold)']])+metrics(['P(tepat satu) ÷ h','≈ '+number(a,3),'per jam, dari teori'],['P(dua atau lebih) ÷ h','≈ '+number(b,3),'per jam, dari teori']),
      `Di hasil acak ini ada ${n} potongan: ${k0} kosong, ${k1} berisi satu, dan ${k2} berisi dua atau lebih. h = ${m===60?'1 jam':'1/'+60/m+' jam'}.`]
  }]
})

define('kesamaan','3.8',0,'kesamaan','Batas yang tercapai','Pilih n dan k.',[
  [{n:0,k:2},'Satu pengamatan','Peluang meleset 2σ tepat 0,25. Batas 1/(nk²) juga 0,25. Jadi batasnya tercapai.','Rata-ratakan dua pengamatan'],
  [{n:1,k:2},'Dua pengamatan','Sekarang kedua pengamatan harus sama-sama di ujung yang sama. Peluangnya sekitar 0,0313, jauh di bawah batas 0,125.','Kecilkan jarak menjadi k = 1'],
  [{n:1,k:1},'Dua pengamatan, k = 1','Setiap pengamatan hanya bernilai μ − σ atau μ + σ. Rata-ratanya meleset σ dengan peluang 0,5. Batasnya juga 0,5.','Tambah menjadi tiga pengamatan'],
  [{n:2,k:1},'Tiga pengamatan','Peluangnya 0,25, sedangkan batasnya sekitar 0,3333. Untuk tiga pengamatan atau lebih, tidak ada distribusi yang mencapai batas. Tekan “Atur sendiri” untuk mencoba yang lain.']
],()=>[pick('n','Banyaknya pengamatan n',['1','2','3','4'],0)+range('k','Jarak k',1,3,2,'',.5),({n,k})=>{
  const N=+n+1,q=1/(2*k*k),z=k===1?0:1-2*q;let P=[1];for(let i=0;i<N;i++){const R=Array(P.length+2).fill(0);P.forEach((v,j)=>{R[j]+=v*q;R[j+1]+=v*z;R[j+2]+=v*q});P=R}
  const p=P[0]+P.at(-1),batas=1/(N*k*k),m=Math.min(1,rapih(Math.max(...P)*1.04)),{X,Y,latar,sumbu}=bidang(-3.5,3.5,m,{tx:[-3,-2,-1,0,1,2,3],ty:[0,m/2,m],lab:'(rata-rata − μ) ÷ σ',h:204,kiri:46}),w=Math.min(.3,.7*k/N),sama=Math.abs(p-batas)<1e-12
  const pendek=Y(0)-Y(P[0])<3
  return [hint(`Sumbu tegak: peluang. Sumbu mendatar sudah dibagi σ, jadi garis putus-putusnya di −${number(k,1)} dan ${number(k,1)}. Jarak aslinya ${k===1?'':number(k,1)}σ. Satu pengamatan: peluang ${bulatkan(q,4)} di masing-masing ujung${z>0?`, ${bulatkan(z,4)} di tengah`:''}.${pendek?' Batang emasnya terlalu pendek untuk terlihat. Segitiga menandai letaknya.':''}`)+svg(312,204,latar+P.map((v,j)=>v>0?kotak(X((j-N)*k/N-w/2),Y(v),X(w)-X(0),Y(0)-Y(v),j===0||j===2*N?EMAS:UNGU):'').join('')+sumbu+putus(X(-k),Y(0),10)+putus(X(k),Y(0),10)+(pendek?[-k,k].map(v=>`<path d="M${X(v).toFixed(1)} ${(Y(0)-3).toFixed(1)}l-5 -9h10z" fill="var(--gold)" stroke="var(--contrast)" stroke-width="1.5"/>`).join(''):''),`Sebaran rata-rata dari ${N} pengamatan. Peluang meleset paling sedikit ${number(k,1)}σ adalah ${lisan(p)}.`)+metrics(['Peluang meleset',bulatkan(p,4)],['Batas 1/(nk²)',bulatkan(batas,4)]),
    `Peluang kedua ujung: 2 × (1/${number(2*k*k,1)})${N>1?atas(N):''} ${bulatkan(p,4).startsWith('≈')?'':'= '}${p<5e-5?'≈ '+penting(p,4):bulatkan(p,4)}. `+(sama?'Peluangnya tepat sama dengan batasnya.':N===2?'Batasnya tidak tercapai. Untuk n = 2, hanya k = 1 yang bisa.':'Batasnya tidak tercapai. Untuk n = 3 atau lebih, distribusi apa pun tidak bisa mencapainya.')]
}])

const PUNCAK=[['Normal',t=>2*ekorZ(t)],['Seragam',t=>Math.max(0,1-t/Math.sqrt(3))],['Eksponensial ganda',t=>Math.exp(-Math.SQRT2*t)]]
const batasGauss=t=>t*t>=4/3?4/(9*t*t):1-t/Math.sqrt(3),batasVP=t=>t*t>=8/3?4/(9*t*t):Math.min(1,4/(3*t*t)-1/3),batasC=t=>Math.min(1,1/(t*t))
define('satu-puncak','3.8',0,'satu-puncak','Tiga batas','Pilih bentuk dan jarak.',[
  [{b:0,t:2},'Dua simpangan baku','Chebychev memberi 0,25. Syarat satu puncak menurunkannya menjadi sekitar 0,1111. Peluang untuk normal sekitar 0,0455.','Lebarkan menjadi tiga'],
  [{b:0,t:3},'Tiga simpangan baku','Batas untuk satu puncak sekitar 0,0494, kurang dari 5%. Ini aturan tiga sigma.','Ganti ke seragam, t = 1'],
  [{b:1,t:1},'Batas Gauss tercapai','Untuk seragam, peluangnya tepat sama dengan batas Gauss, sekitar 0,4226. Kedua batas lain masih 1. Tekan “Atur sendiri” untuk mencoba jarak lain.']
],()=>[pick('b','Bentuk sebaran',PUNCAK.map(x=>x[0]),0)+range('t','Jarak t',.3,4,2,' simpangan baku',.1),({b,t})=>{
  const [n,P]=PUNCAK[b],{X,Y,latar,sumbu}=bidang(0,4,1,{tx:[0,1,2,3,4],ty:[0,.5,1],lab:'jarak t, dalam simpangan baku',h:214}),p=P(t),c=batasC(t),v=batasVP(t),g=batasGauss(t),T=x=>x===1?'1':kira(x),sama=Math.abs(p-g)<1e-12
  return [hint('Sumbu tegak: peluang meleset lebih dari t. Yang dibaca adalah tinggi titik, bukan luas warnanya. Batas yang melebihi 1 dipotong menjadi 1. Mulai t sekitar 1,63, garis Vysochanskiĭ–Petunin berimpit dengan garis Gauss.')+svg(312,214,latar+luasan(P,X,Y,0,4,'fill="var(--gold)"',160)+sumbu+kurva(batasC,X,Y,0.01,4,'stroke="var(--muted)" stroke-width="2"',320)+kurva(batasVP,X,Y,.01,4,'stroke="var(--contrast)" stroke-width="2.5" stroke-dasharray="7 4"',320)+kurva(batasGauss,X,Y,0,4,'stroke="var(--accent)" stroke-width="2.5"',320)+garis(X(t),Y(0),X(t),10,'stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="2 3"')+titik(X(t),Y(c),true,'var(--muted)',4)+titik(X(t),Y(v),true,'var(--contrast)',4)+titik(X(t),Y(g),true,'var(--accent)',4)+tanda(X(t),Y(p)),`Peluang meleset untuk bentuk ${n.toLowerCase()} dan tiga batas atasnya, terhadap jarak. Di t = ${number(t,1)} peluangnya ${p===0?'0':lisan(p)}.`)+kunci([['Sebenarnya','var(--gold)'],['Chebychev','var(--muted)'],['Vysochanskiĭ–Petunin','var(--contrast)'],['Gauss','var(--accent)']])+grid(['Batas','Nilai'],[['Chebychev',T(c)],['Vysochanskiĭ–Petunin',T(v)],['Gauss, dari puncak',T(g)]])+metrics(['Sebenarnya',p===0?'0':kira(p),n.toLowerCase()],['Batas terkecil',T(g),v===g?'Gauss dan V–P':'Gauss']),
    (sama?'Titik emas berimpit dengan titik Gauss. Untuk seragam, batas Gauss tercapai selama t tidak lebih dari √(4/3), sekitar 1,155. ':'')+(t<=1+1e-9?'Chebychev dan Vysochanskiĭ–Petunin berimpit di 1, jadi hanya batas Gauss yang memberi keterangan. Untuk memakainya, kamu harus tahu letak puncaknya.':v===g?'Titik Gauss dan titik Vysochanskiĭ–Petunin berimpit. Nilainya 4/9 dari batas Chebychev.':t*t<4/3?'Ketiga batas kurang dari 1, jadi semuanya memberi keterangan. Batas Gauss paling kecil.':'Batas Vysochanskiĭ–Petunin lebih besar dari batas Gauss, karena puncaknya boleh di mana saja.')]
}])

// λ(θ) untuk ν(x) = e^(−x)/(1 + x²), x > 0. Dihitung dengan x = tan φ. Hanya berhingga untuk θ ≤ 1.
const lamBrown=th=>{const a=1-th;if(a<0)return Infinity;if(a===0)return Math.PI/2;const N=2000,d=Math.PI/2/N,f=i=>i===N?0:Math.exp(-a*Math.tan(i*d));let s=f(0);for(let i=1;i<N;i++)s+=(i%2?4:2)*f(i);return s*d/3}
define('batas-alami','3.8',0,'batas-alami','Batas parameter','Geser θ dan t.',[
  [{th:0,t:.5},'Masih di dalam','θ + t = 0,5, masih di garis tebal. Jadi MGF di t = 0,5 berhingga.','Geser θ menjadi 0,5'],
  [{th:.5,t:.5},'Tepat di ujung','θ + t = 1. Ujung ini masih termasuk, jadi MGF di t = 0,5 tetap berhingga.','Geser θ menjadi 1'],
  [{th:1,t:.5},'Keluar dari batas','Kepadatan untuk θ = 1 tetap sah. Tetapi θ + t = 1,5 sudah di luar, jadi MGF‑nya tak hingga. Ini terjadi untuk semua t di atas 0. Tekan “Atur sendiri” untuk mencoba t negatif.']
],()=>[range('th','Parameter θ',-2,1.5,0,'',.25)+range('t','Nilai t',-1.5,1.5,.5,'',.25),({th,t})=>{
  const L=lamBrown(th),u=th+t,M=lamBrown(u),ada=th<=1,bisa=u<=1,X1=skala(-3.5,3,16,300),gar=garis(16,40,300,40,'stroke="var(--edge)" stroke-width="2"')+garis(16,40,X1(1),40,'stroke="var(--accent)" stroke-width="5"')+seq(7,i=>i-3).map(v=>garis(X1(v),46,X1(v),51,'stroke="var(--ink)"')+teks(Math.min(X1(v),304),66,number(v),tengah+' font-size="13"')).join('')+titik(X1(1),40,true,'var(--accent)',5)
  // Letak tengah kedua label: di atas titiknya, tetap di dalam gambar, dan tidak bertumpuk.
  const jepit=(v,w)=>Math.min(308-w/2,Math.max(4+w/2,v)),LT=14,LU=42,jarak=(LT+LU)/2+8;let cT=jepit(X1(th),t===0?76:LT),cU=jepit(X1(u),LU)
  if(t!==0&&Math.abs(cU-cT)<jarak){const s=t>0?1:-1,geser=(jarak-Math.abs(cU-cT))/2;cT=jepit(cT-s*geser,LT);cU=jepit(cT+s*jarak,LU);cT=jepit(cU-s*jarak,LT)}
  const atasan=teks(cT,16,t===0?'θ = θ + t':'θ',tengah+' font-size="14" font-weight="700"')+(t===0?'':teks(cU,16,'θ + t',tengah+' font-size="14" font-weight="700"'))
  const g1=svg(312,72,gar+atasan+garis(cT,21,X1(th),40,'stroke="var(--ink)" stroke-width="1.5"')+(t===0?'':garis(cU,21,X1(u),40,'stroke="var(--contrast)" stroke-width="1.5"'))+titik(X1(th),40,true,'var(--ink)',5)+tanda(X1(u),40),`Garis bilangan. Nilai yang boleh: sampai 1. θ = ${number(th,2)}, θ + t = ${number(u,2)}.`)
  const f=x=>Math.exp((th-1)*x)/(1+x*x)/L,m=ada?rapih(f(0)*1.04):1,B=bidang(0,8,m,{tx:[0,2,4,6,8],ty:[0,m/2,m],lab:'x',h:176,kiri:46})
  const g2=ada?svg(312,176,B.latar+luasan(f,B.X,B.Y,0,8,'fill="var(--tint)"',200)+B.sumbu+garis(B.X(0),B.Y(0),B.X(0),B.Y(f(0)),'stroke="var(--accent)" stroke-width="3"')+kurva(f,B.X,B.Y,0,8,undefined,200),`Kepadatan untuk θ = ${number(th,2)}. Ekor kanannya berlanjut melewati gambar.`):''
  return [hint(`Garis bilangan: nilai θ.${ada?' Gambar kedua: kepadatan f(x | θ). Ekornya berlanjut melewati gambar. λ(θ) dan MGF dihitung secara numerik.':''}`)+'<div class="berdampingan">'+g1+g2+'</div>'+metrics(['λ(θ)',ada?'≈ '+number(L,4):'tak hingga'],[`MGF di t = ${number(t,2)}`,!ada?'–':t===0?'1':bisa?'≈ '+number(M/L,4):'tak hingga']),
    !ada?'θ lebih dari 1, jadi luasnya tak hingga. Kurvanya tidak bisa dijadikan kepadatan.':th===1?'θ = 1 adalah ujung. Rata-rata dari e pangkat tX berhingga untuk semua t ≤ 0, dan tak hingga untuk semua t > 0. Jadi setiap selang terbuka yang memuat 0 juga memuat t yang harapannya tak hingga. Karena itu MGF‑nya tidak ada.':bisa?`θ + t = ${number(u,2)}, masih boleh. Karena θ kurang dari 1, selalu ada t positif kecil yang masih boleh.`:`θ + t = ${number(u,2)}, lebih dari 1. MGF tak hingga di t ini, tetapi masih berhingga untuk t sampai ${number(1-th,2)}.`]
}])
// Baris ringkas di atas pengatur ditulis learn.js sebagai "nama = nilai". Kalau nilainya hampiran atau batas, tanda samanya dibuang.
const rapikanStatus=new MutationObserver(M=>{for(const e of new Set(M.map(m=>m.target.nodeType===1?m.target:m.target.parentElement))){if(!e?.classList.contains('peek'))continue;const a=e.textContent,b=a.replace(/ = ([≈<>])/g,' $1');if(a!==b)e.textContent=b}})
if($('main'))rapikanStatus.observe($('main'),{childList:true,subtree:true})
init()
