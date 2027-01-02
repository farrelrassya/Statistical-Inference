'use strict'
// Alat gambar dan angka yang dipakai semua kegiatan Bab 7.
const teks=(x,y,s,o='')=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" ${o}>${s}</text>`
const tengah='text-anchor="middle"',kanan='text-anchor="end"'
const garis=(x1,y1,x2,y2,o='stroke="var(--edge)"')=>`<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" ${o}/>`
const kotak=(x,y,w,h,o)=>`<rect x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" width="${Math.max(0,w).toFixed(1)}" height="${Math.max(0,h).toFixed(1)}" ${o}/>`
// Titik penuh berarti ujungnya ikut. Titik kosong berarti ujungnya tidak ikut.
const titik=(x,y,ikut=true,c='var(--accent)',r=4.5)=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" fill="${ikut?c:'#fff'}" stroke="${c}" stroke-width="2"/>`
const tanda=(x,y)=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="6.5" fill="var(--gold)" stroke="var(--contrast)" stroke-width="2"/>`
const skala=(a,b,p,q)=>v=>p+(v-a)/(b-a)*(q-p)
// Pembangkit angka acak semu mulberry32 (32 bit). Hasilnya selalu di antara 0 dan 1, tidak pernah tepat 0 atau 1.
const undian=benih=>{let a=benih|0;return ()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return (((t^t>>>14)>>>0)+.5)/4294967296}}
// Undian ke-k untuk kegiatan berkode tertentu. Urutannya sama setiap kali halaman dibuka, supaya bisa diperiksa.
const acak=(kode,k)=>undian(kode*100003+k*7919)
const normalAcak=u=>{const r=Math.sqrt(-2*Math.log(u()));return r*Math.cos(2*Math.PI*u())}
const rata=a=>sum(a)/a.length
const ragam=a=>{const m=rata(a);return a.length>1?sum(a.map(x=>(x-m)**2))/(a.length-1):NaN}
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
const TIPIS='stroke="var(--muted)" stroke-width="1.3"',PUTUS='stroke="var(--contrast)" stroke-width="2.2" stroke-dasharray="6 4"'
// Tulis angka dengan ≈ kalau dibulatkan.
const bulatkan=(x,d=2)=>{const r=Math.round(x*10**d)/10**d;if(x!==0&&r===0)return '≈ '+ilmiah(x);return (Math.abs(r-x)<1e-9?'':'≈ ')+angka(x,d)}
// Lima angka penting, dengan bentuk ilmiah untuk nilai kecil atau besar.
const penting=(x,d=5)=>{if(x===0)return '0';const e=Math.floor(Math.log10(Math.abs(x)));return e<-2||e>5?ilmiah(x,d-1):number(x,Math.max(0,d-1-e))}
// Kurva pembanding selain yang sedang dipilih.
const tipis=(nilai,kini,nama='')=>{const a=nilai.filter(v=>v!==kini);return 'Kurva tipis: '+nama+daftar(a.map(v=>number(v,2)))+'.'}

// Bidang x–y untuk pasangan nilai. Judul sumbu tegak ditulis di kiri atas.
const datar=(ax,bx,ay,by,{tx=[],ty=[],lx='x',ly='y',h=240,kiri=40,ujung=300,atasY=24,fx=number,fy=number,kisi=false}={})=>{
  const X=skala(ax,bx,kiri,ujung),Y=skala(ay,by,h-42,atasY),d=h-42
  return {X,Y,h,d,kisi:kisi?tx.map(v=>garis(X(v),d,X(v),atasY,'stroke="var(--line)"')).join('')+ty.map(v=>garis(kiri,Y(v),ujung,Y(v),'stroke="var(--line)"')).join(''):'',
    sumbu:garis(kiri,d,ujung,d,'stroke="var(--ink)"')+garis(kiri,d,kiri,atasY,'stroke="var(--ink)"')+tx.map(v=>garis(X(v),d,X(v),d+5,'stroke="var(--ink)"')+teks(Math.min(X(v),310-fx(v).length*3.7),d+20,fx(v),tengah+' font-size="13"')).join('')+ty.map(v=>garis(kiri-5,Y(v),kiri,Y(v),'stroke="var(--ink)"')+teks(kiri-8,Y(v)+4.5,fy(v),kanan+' font-size="13"')).join('')+teks((kiri+ujung)/2,h-4,lx,tengah+' font-size="13" class="q"')+teks(4,13,ly,'font-size="13" class="q"')}
}
const poligon=(P,X,Y,o)=>P.length?`<path d="M${P.map(([x,y])=>X(x).toFixed(1)+' '+Y(y).toFixed(1)).join('L')}Z" ${o}/>`:''
// Peta kepadatan: kotak kecil yang makin gelap kalau kepadatannya makin besar. dalam(x, y) menentukan kotak yang digambar.
const petaPadat=(f,X,Y,ax,bx,ay,by,n,m,maks,dalam=()=>true)=>seq(n,i=>seq(m,j=>{const x=ax+(i+.5)*(bx-ax)/n,y=ay+(j+.5)*(by-ay)/m,v=Math.min(1,f(x,y)/maks);return v>.0005&&dalam(x,y)?kotak(X(ax+i*(bx-ax)/n),Y(ay+(j+1)*(by-ay)/m),X((bx-ax)/n)-X(0)+.3,Y(0)-Y((by-ay)/m)+.3,`fill="var(--accent)" fill-opacity="${(.06+.8*v).toFixed(3)}"`):''}).join('')).join('')
// CDF beta. Mengembalikan [bawah, atas], keduanya dihitung langsung supaya ekor kecil tidak hilang.
const betaInc=(a,b,x)=>{if(x<=0)return [0,1];if(x>=1)return [1,0];const cf=(a,b,x)=>{const T=1e-300,g=v=>Math.abs(v)<T?T:v;let c=1,d=1/g(1-(a+b)*x/(a+1)),h=d;for(let m=1;m<3000;m++){const k=2*m;let e=m*(b-m)*x/((a+k-1)*(a+k));d=1/g(1+e*d);c=g(1+e/c);h*=d*c;e=-(a+m)*(a+b+m)*x/((a+k)*(a+k+1));d=1/g(1+e*d);c=g(1+e/c);const f=d*c;h*=f;if(Math.abs(f-1)<1e-16)break}return h},w=Math.exp(lgamma(a+b)-lgamma(a)-lgamma(b)+a*Math.log(x)+b*Math.log1p(-x));return x<(a+1)/(a+b+2)?(v=>[v,1-v])(w*cf(a,b,x)/a):(v=>[1-v,v])(w*cf(b,a,1-x)/b)}
// Ekor dua sisi distribusi t: P(|T| ≥ k).
const ekorT=(v,k)=>betaInc(v/2,.5,v/(v+k*k))[0]
const tPdf=v=>x=>Math.exp(lgamma((v+1)/2)-lgamma(v/2)-.5*Math.log(v*Math.PI)-(v+1)/2*Math.log1p(x*x/v))
const fPdf=(p,q)=>x=>x<0?0:x===0?(p<2?Infinity:p===2?1:0):Math.exp(lgamma((p+q)/2)-lgamma(p/2)-lgamma(q/2)+p/2*Math.log(p/q)+(p/2-1)*Math.log(x)-(p+q)/2*Math.log1p(p*x/q))
const fCdf=(p,q,x)=>betaInc(p/2,q/2,p*x/(p*x+q))
// Histogram kepadatan: luas semua batang adalah bagian data yang masuk ke gambar.
const kelas=(data,a,b,n)=>{const c=Array(n).fill(0);let luar=0;for(const x of data){const i=Math.floor((x-a)/(b-a)*n);if(i>=0&&i<n)c[i]++;else luar++}return [c,luar]}
const batangKelas=(c,N,a,b,X,Y,o=UNGU)=>c.map((k,i)=>k?kotak(X(a+i*(b-a)/c.length),Y(k/N/((b-a)/c.length)),X((b-a)/c.length)-X(0),Y(0)-Y(k/N/((b-a)/c.length)),o):'').join('')
const undi=(t='Undi ulang')=>`<button type="button" class="undi" data-act="undi">⟳ ${t}</button>`
// Peluang dengan empat angka di belakang koma. Kalau kebetulan tepat, tandanya tidak ditulis. Nilai kecil ditulis dengan pangkat sepuluh.
// Urutannya penting: nol sejati dulu, lalu nilai kecil yang positif, baru kesamaan dengan hasil pembulatan.
const bulatTepat=(p,d=4)=>{if(p===0)return '0';const r=Math.round(p*10**d)/10**d;if(p<5*10**-d)return Math.abs(r-p)<1e-10*p?number(r,d):'≈ '+ilmiah(p);if(p<1&&r>=1)return kira(p,1-p,d);return Math.abs(r-p)<1e-13?number(r,d):kira(p,1-p,d)}
// Angka di dalam kalimat: "sekitar" kalau dibulatkan.
const kata=(x,d=2)=>bulatkan(x,d).replace('≈ ','sekitar ')
// Lintasan yang boleh keluar dari gambar. Bagian di luar lo..hi tidak digambar. Mengembalikan [gambar, banyak titik di luar].
const lintasan=(M,X,Y,lo,hi,o)=>{let d='',pena=false,luar=0;M.forEach((m,i)=>{if(m<lo||m>hi){luar++;pena=false;return}d+=(pena?'L':'M')+X(i+1).toFixed(1)+' '+Y(m).toFixed(1);pena=true});return [`<path d="${d}" fill="none" stroke-linejoin="round" ${o}/>`,luar]}
// Rata-rata berjalan: rata-rata dari 1, 2, 3, ... data pertama.
const berjalan=D=>{let s=0;return D.map((x,i)=>(s+=x)/(i+1))}
// Sampul Bab 7: menebak banyaknya bus dari nomor yang lewat. Dua hari, kota yang sama, 48 bus.
labs.bus=root=>{
  root.innerHTML='<div class="kicker"></div><div class="layar"></div><small class="graph-note">Bulatan: bus yang lewat. Segitiga: tebakan tiap aturan. Garis putus-putus, setelah jawabannya dibuka: jumlah bus sebenarnya.</small><div class="ket" role="status" aria-atomic="true"></div><div class="btns"><button type="button" class="go"></button><button type="button">Mulai lagi</button></div>'
  const BUS=[[8,31,24,41],[3,8,14,41]],N=48,[maju,ulang]=$$('button',root)
  // Setiap keadaan: hari, banyak bus yang sudah dicatat, dan apakah jumlah sebenarnya sudah dibuka.
  const LANGKAH=[[0,1,0],[0,2,0],[0,3,0],[0,4,0],[0,4,1],[1,4,1]]
  const TOMBOL=['Catat bus berikutnya','Catat bus berikutnya','Catat bus berikutnya','Buka jawabannya','Coba di hari lain','Selesai']
  let k=0
  const hitung=([h,n])=>{const D=BUS[h].slice(0,n);return {D,besar:Math.max(...D),dua:2*rata(D)-1}}
  const KET=LANGKAH.map((l,i)=>{const {D,besar,dua}=hitung(l),mustahil=dua<besar
    const b=i===0?'Baru satu bus. Tebakan kedua aturan masih jauh berbeda.':i<3?'Datanya bertambah, jadi kedua tebakan ikut dihitung ulang.':i===3?'Empat bus sudah dicatat. Mana yang kamu percaya?':i===4?`Ternyata ada ${N} bus. “Nomor terbesar” meleset ${N-besar}. “2 × rata-rata −\u00a01” meleset ${Math.abs(dua-N)}.`:`Busnya tetap ${N}. Kali ini “2 × rata-rata −\u00a01” mustahil, karena bus nomor ${besar} sudah lewat.`
    return `<div class="duaTebak"><div><small>Nomor terbesar</small><b>▼ ${number(besar)}</b></div><div><small>2 × rata-rata −\u00a01</small><b>▲ ${number(dua)}${mustahil?' ✕':''}</b></div></div><small>${b}</small>`})
  function show(){
    const l=LANGKAH[k],{D,besar,dua}=hitung(l),X=skala(0,60,14,292),buka=l[2],y=92
    $('.kicker',root).innerHTML=`Hari ke-${l[0]+1}<br>Nomor yang lewat: ${D.join(', ')}`
    // Penanda hanya memuat angkanya. Nama aturannya ada di kotak di bawah, supaya tidak ada tulisan yang dilewati garis.
    const panah=(v,atas,c)=>`<path d="M${X(v).toFixed(1)} ${atas?y-12:y+12} l-7 ${atas?-12:12} h14 z" fill="var(--${c})"/>`+teks(X(v),atas?y-30:y+40,number(v),tengah+' font-size="14" font-weight="700"')
    const isi=garis(14,y,292,y,'stroke="var(--ink)"')+[0,10,20,30,40,50,60].map(v=>garis(X(v),y-4,X(v),y+4,'stroke="var(--ink)"')).join('')+[0,20,40,60].map(v=>teks(X(v),172,v,tengah+' font-size="13"')+garis(X(v),150,X(v),155,'stroke="var(--ink)"')).join('')+garis(14,150,292,150,'stroke="var(--edge)"')
      +(buka?garis(X(N),22,X(N),150,'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="5 4"')+teks(X(N),14,`sebenarnya ${N}`,tengah+' font-size="13" font-weight="700"'):'')
      +D.map(d=>titik(X(d),y,true,'var(--accent)',5)).join('')+panah(besar,true,'accent')+panah(dua,false,'contrast')+teks(153,192,'nomor bus',tengah+' font-size="13" class="q"')
    $('.layar',root).innerHTML=svg(306,198,isi,`Nomor bus yang lewat: ${D.join(', ')}. Tebakan dengan nomor terbesar: ${number(besar)}. Tebakan dengan dua kali rata-rata dikurangi 1: ${number(dua)}.${buka?` Jumlah bus sebenarnya ${N}.`:''}`)
    // Salinan tersembunyi menahan tinggi keterangan, supaya tombolnya tidak bergeser.
    $('.ket',root).innerHTML='<div class="tumpuk">'+KET.map((t,i)=>`<div class="tally3"${i===k?'':' aria-hidden="true"'}>${t}</div>`).join('')+'</div>'
    maju.textContent=TOMBOL[k];maju.disabled=k===LANGKAH.length-1;ulang.disabled=!k
  }
  maju.onclick=()=>{k++;show();if(maju.disabled)ulang.focus()}
  ulang.onclick=()=>{k=0;show();maju.focus()}
  show()
}
// §7.1 Penaksir dan taksiran. Kegiatan pertama eksak. Kegiatan kedua dan ketiga memakai undian berbenih tetap.
const ATURAN=['Rata-rata','Median','Tengah dua ujung','Selalu 300'],RUMUS_ATURAN=[a=>sum(a)/a.length,a=>{const s=[...a].sort((x,y)=>x-y),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2},a=>(Math.min(...a)+Math.max(...a))/2,()=>300]
define('aturanLab','7.1',0,'banyak-aturan','Satu data, banyak aturan','Ubah berat satu mangga atau ganti aturannya.',[
  [{d:435,r:0},'Pakai rata-rata','Jumlahkan kelima berat, lalu bagi 5. Hasilnya 340 gram.','Ganti ke median'],
  [{d:435,r:1},'Datanya sama, aturannya lain','Median mengambil mangga yang di tengah setelah diurutkan, yaitu 325 gram.','Ganti ke tengah dua ujung'],
  [{d:435,r:2},'Hanya melihat dua mangga','Aturan ini menjumlahkan yang teringan dan yang terberat, lalu membagi 2. Hasilnya 362,5 gram.','Ganti ke “selalu 300”'],
  [{d:435,r:3},'Aturan yang tidak melihat data','Aturan ini melapor 300 gram untuk data apa pun. Menurut definisi, ini tetap penaksir. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('d','Berat mangga kelima',355,495,435,' gram',5)+pick('r','Aturan yang dipakai',ATURAN,0),({d,r})=>{
  const D=[290,310,325,340,d],T=RUMUS_ATURAN.map(f=>f(D)),X=skala(270,500,16,296),y=70,pakai=[[1,1,1,1,1],[0,0,1,0,0],[1,0,0,0,1],[0,0,0,0,0]][r]
  const isi=teks(16,16,'berat lima mangga, gram','font-size="13"')+garis(16,y,296,y,'stroke="var(--ink)"')+[300,350,400,450,500].map(v=>garis(X(v),y,X(v),y+5,'stroke="var(--ink)"')+teks(Math.min(X(v),286),y+21,v,tengah+' font-size="13"')).join('')+D.map((v,i)=>titik(X(v),y,true,pakai[i]?'var(--accent)':'var(--muted)',pakai[i]?6:4)).join('')
    +`<path d="M${X(T[r]).toFixed(1)} ${y-12} l-7 -13 h14 z" fill="var(--contrast)"/>`+teks(Math.max(52,Math.min(252,X(T[r]))),y-31,`taksiran ${number(T[r],1)}`,tengah+' font-size="13" font-weight="700"')
  return [hint(`Mangga yang tetap: 290, 310, 325, dan 340 gram. Mangga kelima: ${number(d)} gram. ${r===3?'Semua titik kecil dan abu-abu, karena aturan ini tidak memakai data.':'Titik besar: mangga yang angkanya dipakai untuk menghitung hasil akhir aturan ini.'} Segitiga: taksirannya.`)+svg(312,104,isi,`Lima mangga: ${D.join(', ')} gram. Aturan ${ATURAN[r].toLowerCase()} memberi taksiran ${number(T[r],1)} gram.`)
    +metrics(...ATURAN.map((n,i)=>[n,(i===r?'▸ ':'')+number(T[i],1),'gram'])),
    r===0?`Jumlah kelima berat ${number(sum(D))} gram. Dibagi 5, hasilnya ${number(T[0],1)} gram. Setiap mangga ikut menentukan.`:r===1?`Yang di tengah mangga 325 gram. Selama mangga kelima lebih berat daripada itu, mediannya tidak berubah.`:r===2?`(290 + ${d}) : 2 = ${number(T[2],1)}. Tiga mangga yang di tengah tidak memengaruhi hasilnya.`:'Taksirannya selalu 300 gram. Kebetulan bisa dekat, tetapi data apa pun tidak akan memperbaikinya.']
}])

// Kebun kecil berisi 20 mangga. Rata-ratanya tepat 330 gram.
const KEBUN=[245,260,270,280,285,295,300,305,315,320,325,335,340,350,355,365,380,395,415,465]
define('kebunLab','7.1',0,'kebun-sama','Kebun yang sama, sampel yang lain','Tekan “Undi ulang semuanya” untuk mengganti seluruh kumpulan sampel, atau ganti aturannya.',[
  [{r:0,m:0},'Satu sampel','Lima mangga diambil secara acak. Setiap mangga dikembalikan sebelum pengambilan berikutnya. Taksirannya satu angka.','Kumpulkan 10 sampel'],
  [{r:0,m:1},'Sepuluh sampel','Garis tegak di bawah menandai taksiran kesepuluh sampel. Kalau dua sampel memberi taksiran yang sama, garisnya lebih tinggi. Kebunnya sendiri tidak berubah.','Kumpulkan 200 sampel'],
  [{r:0,m:2},'Dua ratus sampel','Taksirannya berkumpul di sekitar 330 gram, yaitu rata-rata kebun. Ada juga yang meleset jauh.','Ganti aturannya: ambil yang terberat'],
  [{r:2,m:2},'Aturan lain, pola lain','Menurut model ini, peluang mangga terberat dalam sampel melebihi 330 gram sekitar 95%. Di kumpulan ini terjadi pada 187 dari 200 sampel. Tekan “Atur sendiri” untuk mencoba.']
],()=>{let ke=1;return [pick('r','Aturan yang dipakai',['Rata-rata','Median','Yang terberat'],0)+pick('m','Banyak sampel yang dikumpulkan',['1','10','200'],0)+undi('Undi ulang semuanya'),({r,m},act)=>{
  if(act==='undi')ke++
  const M=[1,10,200][m],f=[RUMUS_ATURAN[0],RUMUS_ATURAN[1],a=>Math.max(...a)][r],ambil=k=>{const u=acak(711,k);return seq(5,()=>KEBUN[Math.floor(20*u())])}
  const S=seq(M,i=>ambil((ke-1)*200+i+1)),T=S.map(f),A=S[M-1],t=T[M-1],X=skala(240,470,16,296),y=60,Y=160
  const kali=KEBUN.map(w=>A.filter(v=>v===w).length),c=T.reduce((o,v)=>(o[v]=(o[v]||0)+1,o),{}),maks=Math.max(...Object.values(c)),tinggi=Math.min(34,M===1?20:M===10?12:34/maks)
  const ganda=KEBUN.map((_,i)=>i).filter(i=>kali[i]>1),lebih=T.filter(v=>v>330).length
  const isi=teks(16,14,'kebun: 20 mangga, gram','font-size="13"')+KEBUN.map((w,i)=>titik(X(w),y+(i%2?6.5:-6.5),kali[i]>0,kali[i]?'var(--accent)':'var(--muted)',kali[i]?4.6:3)).join('')+ganda.map((i,j)=>{const geser=j&&X(KEBUN[i])-X(KEBUN[ganda[j-1]])<24?14:0,ty=y-18-geser;return garis(X(KEBUN[i]),ty+3,X(KEBUN[i]),y+(i%2?1:-12),'stroke="var(--muted)"')+teks(X(KEBUN[i]),ty,kali[i]+'×',tengah+' font-size="13" font-weight="700"')}).join('')
    +garis(X(330),y+15,X(330),Y,'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="5 4"')+teks(X(330)+6,y+32,'rata-rata kebun 330','font-size="13"')
    +garis(16,Y,296,Y,'stroke="var(--ink)"')+[250,300,350,400,450].map(v=>garis(X(v),Y,X(v),Y+5,'stroke="var(--ink)"')+teks(X(v),Y+32,v,tengah+' font-size="13"')).join('')+Object.entries(c).map(([v,n])=>garis(X(+v),Y,X(+v),Y-tinggi*n,'stroke="var(--accent)" stroke-width="2"')).join('')+`<path d="M${X(t).toFixed(1)} ${Y+6} l-6 11 h12 z" fill="var(--contrast)"/>`+teks(156,Y+52,'taksiran dari tiap sampel, gram',tengah+' font-size="13" class="q"')
  return [hint(`Bagian atas gambar: 20 mangga di kebun, disusun dua baris supaya titiknya tidak bertumpuk. Titik penuh: mangga dalam sampel ${M>1?'terakhir':'ini'}, yaitu ${A.map(v=>number(v)).join(', ')} gram.${ganda.length?' Tanda × menunjukkan berapa kali mangga itu terambil.':''} Bagian bawah: garis tegak menandai taksiran${M>1?', makin tinggi kalau makin banyak sampel memberi angka itu':''}. Segitiga: taksiran dari sampel ${M>1?'terakhir':'ini'}.`)+svg(312,216,isi,`Kebun dengan rata-rata 330 gram. ${M} sampel dikumpulkan. Taksiran dari sampel terakhir ${number(t,1)} gram, yang terkecil ${number(Math.min(...T),1)}, yang terbesar ${number(Math.max(...T),1)}.`)
    +metrics(['Parameter','330','gram, selalu sama'],[M>1?'Taksiran sampel terakhir':'Taksiran sampel ini',number(t,1),'gram'],['Rata-rata taksiran',bulatkan(rata(T),1),`gram, dari ${M} sampel`]),
    M===1?`Taksirannya ${number(t,1)} gram, ${t===330?'kebetulan tepat sama dengan rata-rata kebun':`meleset ${number(Math.abs(t-330),1)} gram dari rata-rata kebun`}. Di dunia nyata kamu hanya melihat angka ini, bukan angka 330.`:`Dari ${M} sampel, taksiran terkecil ${number(Math.min(...T),1)} dan terbesar ${number(Math.max(...T),1)} gram. ${r===2?`Taksirannya di atas 330 gram pada ${lebih} dari ${M} sampel. Dalam model, itu gagal hanya kalau kelima mangga berasal dari 11 mangga yang di bawah 330 gram. Peluangnya (11/20)⁵, sekitar 0,05.`:r===1?'Median kebun ini 322,5 gram, bukan 330. Jadi median sampel lebih cocok untuk menebak angka yang di tengah daripada rata-ratanya.':'Yang acak adalah sampelnya. Karena itu taksirannya ikut acak.'}`]
}]})

define('negatifLab','7.1',0,'taksiran-negatif','Taksiran yang mustahil','Ubah berat sebenarnya atau banyak penimbangan.',[
  [{w:1,n:4},'Garam seberat 1 gram','Galat tiap penimbangan bersebaran normal dengan simpangan baku 2 gram. Setelah 4 penimbangan, rata-ratanya negatif dengan peluang sekitar 0,1587.','Timbang 16 kali'],
  [{w:1,n:16},'Lebih banyak penimbangan','Simpangan baku rata-ratanya turun dari 1 gram menjadi 0,5 gram. Peluang taksiran negatif ikut turun.','Ganti dengan benda 3 gram'],
  [{w:3,n:16},'Benda yang lebih berat','Peluangnya sekarang sangat kecil, tetapi tidak nol. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('w','Berat sebenarnya θ',0,4,1,' gram',.5)+range('n','Banyak penimbangan n',1,25,4,' kali'),({w,n})=>{
  const s=2/Math.sqrt(n),p=ekorZ(w/s),f=x=>gauss((x-w)/s)/s,a=-6,b=8,m=rapih(f(w)*1.05),{X,Y,latar,sumbu}=bidang(a,b,m,{tx:[-4,-2,0,2,4,6],ty:[0,m/2,m],lab:'rata-rata penimbangan, gram',h:206,kiri:46})
  const isi=latar+luasan(f,X,Y,a,0,EMAS)+kurva(f,X,Y,a,b,undefined,280)+sumbu+garis(X(0),12,X(0),Y(0),'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="5 4"')
  return [hint('Kurva: sebaran rata-rata penimbangan, sebelum menimbang. Sumbu tegak: kepadatan peluang. Daerah kuning: rata-ratanya negatif, padahal berat tidak mungkin negatif. Daerah itu bisa terlalu tipis untuk terlihat. Angka di bawah menghitung seluruh ekor kiri, termasuk yang di luar gambar.')+svg(312,206,isi,`Sebaran rata-rata dari ${n} penimbangan, berpusat di ${number(w)} gram. Peluang negatif ${lisan(p,1-p)}.`)+metrics(['Simpangan baku rata-rata',bulatkan(s,3),'gram'],['Peluang taksiran negatif',w===0?'0,5':kiraKecil(p,1-p),'']),
    w===0?'Timbangannya kosong. Rata-rata galatnya sama mungkin positif atau negatif, jadi peluangnya 0,5. Menambah penimbangan menyempitkan kurva, tetapi tidak mengubah peluang ini.':`Rata-rata penimbangan berpusat di ${number(w)} gram. Supaya hasilnya negatif, ${n>1?`rata-rata dari ${n} galat`:'galatnya'} harus kurang dari −${number(w)} gram.`]
}])
// §7.2 bagian 1: metode momen. Dua kegiatan pertama eksak. Kegiatan Satterthwaite memakai undian berbenih tetap.
const TUNGGU=[12,15,11,14,18]
define('momenLab','7.2',0,'cocok-momen','Cocokkan dua momen','Geser pusat dan ragam model.',[
  [{m:12,v:4},'Modelnya belum cocok','Di data, rata-ratanya 14 dan rata-rata kuadratnya 202. Model ini punya 12 dan 148.','Geser pusatnya ke 14'],
  [{m:14,v:4},'Rata-ratanya sudah cocok','Rata-rata kuadrat model menjadi 14² + 4 = 200. Masih kurang 2.','Naikkan ragamnya menjadi 6'],
  [{m:14,v:6},'Kedua angka cocok','14² + 6 = 202. Inilah taksiran metode momen: pusat 14 menit dan ragam 6 menit kuadrat. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('m','Pusat model θ',10,18,12,' menit',.5)+range('v','Ragam model σ²',1,12,4,' menit²',.5),({m,v})=>{
  const k2=m*m+v,f=x=>gauss((x-m)/Math.sqrt(v))/Math.sqrt(v),{X,Y,latar,sumbu,d}=bidang(5,25,.42,{tx:[5,10,15,20,25],ty:[0,.2,.4],lab:'lama menunggu, menit',h:200,kiri:38})
  const isi=latar+kurva(f,X,Y,5,25,undefined,240)+sumbu+TUNGGU.map(x=>titik(X(x),d-7,true,'var(--contrast)',4.5)).join('')
  return [hint('Kurva: kepadatan model normal, per menit. Lima titik: data. Cocokkan kedua angka di bawah gambar, bukan tinggi kurvanya.')+svg(312,200,isi,`Model normal dengan pusat ${number(m)} dan ragam ${number(v)}, digambar bersama lima data.`)
    +metrics(['Rata-rata data','14','menit'],['Rata-rata model',(m===14?'✓ ':'')+number(m),'menit'],['Rata-rata kuadrat data','202','menit²'],['Rata-rata kuadrat model',(k2===202?'✓ ':'')+number(k2),`menit² = ${number(m)}² + ${number(v)}`]),
    m===14&&v===6?'Dua angka data, dua parameter. Hanya pasangan 14 dan 6 yang mencocokkan keduanya. Model normal di sini pendekatan, karena lama menunggu tidak bisa negatif. Dengan pusat 14 dan ragam 6, peluang di bawah 0 kurang dari satu per seratus juta.':m===14?`Rata-ratanya cocok. Rata-rata kuadratnya ${k2<202?`masih kurang ${number(202-k2)}`:`kelebihan ${number(k2-202)}`}, jadi ragamnya perlu ${k2<202?'dinaikkan':'diturunkan'}.`:k2===202?'Rata-rata kuadratnya kebetulan cocok, tetapi rata-ratanya belum. Keduanya harus cocok sekaligus.':`Rata-rata modelnya ${m<14?'terlalu kecil':'terlalu besar'}. Cocokkan pusatnya dulu.`]
}])

// Semua pemeriksaan kasus memakai bilangan bulat, supaya v = x̄ dikenali dengan tepat.
const EMPAT=[[16,18,22,25],[2,2,2,2],[0,0,0,0]]
define('pengunjungMomenLab','7.2',0,'tebak-k','Tebak banyaknya pengunjung','Ubah hari kelima satu per satu.',[
  [{c:0,x:27},'Data di awal','Rata-rata pembeli 21,6 dan ragamnya 17,04. Tebakannya sekitar 102,3 pengunjung per hari.','Jadikan hari kelima 28 pembeli'],
  [{c:0,x:28},'Hanya satu pembeli lebih banyak','Kedua batang makin sama panjang. Tebakannya melonjak menjadi sekitar 194,8 pengunjung.','Jadikan 29 pembeli'],
  [{c:0,x:29},'Kedua batang tepat sama','Rata-rata dan ragamnya sama-sama 22. Rumusnya membagi dengan nol, jadi tidak ada tebakan.','Jadikan 30 pembeli'],
  [{c:0,x:30},'Ragamnya lebih besar daripada rata-rata','Hasil hitungannya negatif. Tidak mungkin ada −178,6 pengunjung. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('x','Pembeli di hari kelima',0,35,27,' orang')+pick('c','Empat hari pertama',EMPAT.map(a=>a.join(', ')),0),({c,x})=>{
  const D=[...EMPAT[c],x],s=sum(D),q=sum(D.map(a=>a*a)),M=Math.max(...D),m=s/5,v=(5*q-s*s)/25,e=5*s-5*q+s*s
  const kasus=s===0?'nol':e===0?'sama':e<0?'negatif':s*s<M*e?'kurang':'sah',k=s*s/e,pp=e/(5*s),bulat=kasus==='sah'&&s*s%e===0
  const maks=Math.max(1,rapih(Math.max(m,v,1e-9))),X=skala(0,maks,14,286),bar=(y,a,t,o)=>teks(14,y-7,t,'font-size="13"')+kotak(14,y,X(a)-14,20,o)
  const isi=bar(22,m,`rata-rata pembeli: ${bulatkan(m,2).replace('≈ ','')}`,UNGU)+bar(74,v,`ragam v: ${bulatkan(v,2).replace('≈ ','')}`,EMAS)+[[18,48],[72,112]].map(([a,b])=>garis(X(m),a,X(m),b,'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="5 4"')).join('')+garis(14,112,286,112,'stroke="var(--ink)"')+[0,maks/2,maks].map(t=>garis(X(t),112,X(t),117,'stroke="var(--ink)"')+teks(X(t),133,number(t),(t===maks?kanan:tengah)+' font-size="13"')).join('')
  const tak=['tidak ada','✕'],K=kasus==='nol'||kasus==='sama'?['—','pembaginya 0']:kasus==='negatif'?['✕ '+bulatkan(k,1),'mustahil: negatif']:kasus==='kurang'?['✕ '+bulatkan(k,2),`mustahil: ada hari dengan ${M} pembeli`]:[bulatkan(k,1),'orang per hari'],P=kasus==='nol'||kasus==='sama'?['—',kasus==='nol'?'0 : 0':'p = 0 tidak cocok dengan data ini']:kasus==='negatif'?['✕ '+bulatkan(pp,4),'mustahil: negatif']:[bulatkan(pp,4),'']
  return [hint(`Pembeli per hari: ${D.join(', ')}. Batang ungu: rata-ratanya. Batang kuning: ragamnya, dengan pembagi 5. Kalau batang kuning melewati garis putus-putus, rumusnya memberi angka negatif.`)+svg(300,140,isi,`Rata-rata pembeli ${kata(m)}, ragam ${kata(v)}.`)
    +metrics(['Selisih x̄ − v',bulatkan(e/25,2),'menjadi pembagi'],['Taksiran k',...K],['Taksiran p',...P]),
    {nol:'Tidak ada pembeli sama sekali. Data ini cocok dengan p = 0 dan banyak pengunjung berapa pun, jadi rumusnya tidak bisa memilih.',sama:`Rata-rata dan ragamnya sama, ${number(m)}. Untuk binomial dengan p > 0, ragam selalu lebih kecil daripada rata-rata. Jadi tidak ada k dan p yang cocok tepat.`,negatif:'Ragamnya lebih besar daripada rata-ratanya. Tidak ada binomial yang rata-rata dan ragam populasinya sama dengan kedua angka ini, jadi rumusnya memberi angka negatif. Sampel seperti ini sendiri masih bisa muncul dari binomial.',kurang:`Hasil rumusnya ${kata(k)} orang, lebih sedikit daripada ${M} pembeli di hari teramai. Jadi taksiran ini tidak mungkin benar.`,sah:`${pp===1?`Taksiran p = 1 berarti: menurut model, semua pengunjung membeli. Ini tafsiran, bukan catatan. Data ${D.join(', ')} juga bisa muncul kalau ${2*M} orang datang dan masing-masing membeli dengan peluang 0,5`:`Menurut taksiran ini, peluang seorang pengunjung membeli ${kata(pp,3)}`}. ${bulat?'Taksiran k kali ini kebetulan bilangan bulat.':'Taksiran k di sini pecahan, padahal banyaknya orang harus bulat.'}${e/25<1?' Pembaginya kecil, jadi tebakan ini sangat peka.':''}`}[kasus]]
}])

// Tambah angka di belakang koma kalau pembulatannya jatuh tepat di batas yang tidak tercapai.
const batasi=(x,b,d=2)=>{while(d<9&&+x.toFixed(d)===b&&x!==b)d++;return bulatkan(x,d)}
// Y₁ khi-kuadrat derajat 4 dan Y₂ khi-kuadrat derajat 12, dibuat dari logaritma angka acak seragam.
define('satterLab','7.2',0,'derajat-bebas','Dua cara menebak derajat bebas','Ubah bagian potongan pertama atau banyak undian.',[
  [{c:.5,m:0},'Satu pasang data','Jumlahnya kurang dari 1, jadi cara pertama memberi derajat bebas negatif. Rumus Satterthwaite tetap positif.','Kumpulkan 200 undian'],
  [{c:.5,m:1},'Dua ratus undian','Cara pertama sering negatif atau sangat besar. Rumus Satterthwaite selalu di antara 4 dan 16.','Perbesar bagian potongan pertama'],
  [{c:.9,m:1},'Potongan pertama menguasai jumlahnya','Derajat bebas ν dari model sekitar 4,92, dekat dengan 4 milik potongan pertama. Taksiran tiap undian masih bisa jauh dari itu. Tekan “Atur sendiri” untuk mencoba.']
],()=>{let ke=1;return [range('c','Bagian rata-rata dari potongan pertama',.1,.9,.5,'',.1)+pick('m','Banyak undian',['1','200'],0)+undi(),({c,m},act)=>{
  if(act==='undi')ke++
  const M=m?200:1,nu=1/(c*c/4+(1-c)*(1-c)/12),D=seq(M,i=>{const u=acak(730,(ke-1)*200+i+1),khi=n=>-2*sum(seq(n/2,()=>Math.log(u()))),w1=c/4*khi(4),w2=(1-c)/12*khi(12),T=w1+w2;return {w1,w2,T,a:2/(T*T-1),b:T*T/(w1*w1/4+w2*w2/12)}})
  const X=skala(-10,30,16,296),neg=D.filter(d=>d.a<0).length,luar=D.filter(d=>d.a<-10||d.a>30).length,o=D[M-1]
  const baris=(y,f,t,w)=>teks(16,y-36,t,'font-size="13"')+garis(16,y,296,y,'stroke="var(--edge)"')+D.filter(d=>f(d)>=-10&&f(d)<=30).map(d=>garis(X(f(d)),y,X(f(d)),y-(M>1?20:24),`stroke="var(--${w})" stroke-width="${M>1?1.4:3}"${M>1?' stroke-opacity=".55"':''}`)).join('')
  const isi=baris(56,d=>d.a,'cara pertama','contrast')+baris(132,d=>d.b,'rumus Satterthwaite','accent')+[[28,60],[104,150]].map(([a,b])=>garis(X(0),a,X(0),b,'stroke="var(--ink)" stroke-dasharray="2 3"')+garis(X(nu),a,X(nu),b,'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="5 4"')).join('')+garis(16,150,296,150,'stroke="var(--ink)"')+[-10,0,10,20,30].map(v=>garis(X(v),150,X(v),155,'stroke="var(--ink)"')+teks(Math.min(286,X(v)),171,number(v),tengah+' font-size="13"')).join('')+teks(156,191,'taksiran derajat bebas',tengah+' font-size="13" class="q"')
  return [hint(`Setiap garis tegak: taksiran dari satu undian. Garis putus-putus tebal: ν dari model, ${kata(nu)}. Garis titik-titik: angka nol. ${luar?`${M===1?'Hasil cara pertama':`Ada ${luar} hasil cara pertama yang`} berada di luar gambar.`:'Semua hasil cara pertama ada di dalam gambar.'}`)+svg(312,196,isi,`Taksiran derajat bebas dari ${M} undian. Derajat bebas dari model ${kata(nu)}. Cara pertama negatif pada ${neg} undian.`)
    +metrics(...(M===1?[['Jumlah a₁Y₁ + a₂Y₂',batasi(o.T,1,3),o.T<1?'kurang dari 1':'lebih dari 1'],['Cara pertama',bulatkan(o.a,2),o.a<0?'✕ negatif':''],['Satterthwaite',bulatkan(o.b,2),'']]:[['Cara pertama negatif',String(neg),'dari 200 undian'],['Satterthwaite terkecil',batasi(Math.min(...D.map(d=>d.b)),4),''],['Satterthwaite terbesar',batasi(Math.max(...D.map(d=>d.b)),16),'']])),
    M===1?`Dua potongannya ${kata(o.w1,3)} dan ${kata(o.w2,3)}. ${o.a<0?'Jumlahnya kurang dari 1, jadi cara pertama membagi 2 dengan angka negatif.':'Jumlahnya lebih dari 1, jadi kali ini cara pertama positif.'}`:`Batas bawahnya 4 dan batas atasnya 4 + 12 = 16. Semua hasil Satterthwaite ada di antaranya. Hasil cara pertama tidak punya batas seperti itu.`]
}]})
// §7.2 bagian 2: likelihood maksimum. Semua nilai eksak dari rumus, tanpa undian.
define('puncakLab','7.2',0,'geser-theta','Cari puncak likelihood','Geser θ.',[
  [{t:2},'Terlalu ke kiri','Dengan θ = 2, jumlah kuadrat jarak ke data 0 + 1 + 25 = 26. Likelihoodnya jauh dari puncak.','Geser θ ke 3'],
  [{t:3},'Lebih dekat','Jumlah kuadratnya turun menjadi 1 + 0 + 16 = 17, dan likelihoodnya naik.','Geser θ ke 4'],
  [{t:4},'Di puncak','Jumlah kuadratnya 4 + 1 + 9 = 14. Tidak ada θ lain yang memberi jumlah lebih kecil. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('t','Nilai θ yang dicoba',0,8,2,'',.25),({t})=>{
  const D=[2,3,7],q=sum(D.map(x=>(x-t)**2)),f=x=>Math.exp(-1.5*(x-4)**2),{X,Y,latar,sumbu,d}=bidang(0,8,1,{tx:[0,2,4,6,8],ty:[0,.5,1],lab:'θ, dan letak data',h:206,kiri:38})
  const isi=latar+kurva(f,X,Y,0,8,undefined,240)+sumbu+D.map(x=>titik(X(x),d-16,false,'var(--contrast)',4.5)).join('')+garis(X(t),Y(f(t)),X(t),Y(0),'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="5 4"')+tanda(X(t),Y(f(t)))
  return [hint('Kurva: likelihood, dibagi nilai puncaknya. Lingkaran kecil di atas sumbu: letak data 2, 3, dan 7. Tingginya tidak punya arti. Bulatan kuning: θ yang kamu coba.')+svg(312,206,isi,`Likelihood untuk pusat normal. Di θ = ${number(t)} nilainya ${kata(f(t),4)} dari puncak.`)
    +metrics(['Jumlah kuadrat jarak',bulatkan(q,4),''],['Likelihood terhadap puncak',t===4?'1':bulatTepat(f(t)),'']),
    t===4?'θ = 4 adalah rata-rata data. Jumlah kuadrat jaraknya paling kecil, jadi likelihoodnya paling besar.':`Jumlah kuadratnya ${number(q-14,4)} lebih besar daripada di puncak. Itu sama dengan 3 × (4 − ${number(t)})², karena ada 3 data.`]
}])

define('bernoulliLab','7.2',0,'puncak-di-tepi','Bolehkah memilih tepinya?','Ubah banyak yang tumbuh atau ganti ruang parameternya.',[
  [{y:3,r:0},'Tiga dari lima tumbuh','Puncaknya di p = 0,6, yaitu 3 dari 5. Puncak ini ada di bagian dalam.','Jadikan kelimanya tumbuh'],
  [{y:5,r:0},'Semuanya tumbuh','Kurvanya naik terus. Titik tertingginya di tepi, p = 1, dan nilai itu diizinkan.','Larang p = 0 dan p = 1'],
  [{y:5,r:1},'Tepinya dilarang','Likelihood bisa didekatkan ke 1 sesukamu, tetapi tidak pernah tercapai. MLE tidak ada. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('y','Benih yang tumbuh, dari 5',0,5,3)+pick('r','Nilai p yang diizinkan',['0 ≤ p ≤ 1','0 < p < 1'],0),({y,r})=>{
  const f=p=>p**y*(1-p)**(5-y),h=y/5,tepi=y===0||y===5,ada=!(tepi&&r),m=rapih(f(h)),{X,Y,latar,sumbu}=bidang(0,1,m,{tx:[0,.2,.4,.6,.8,1],ty:[0,m/2,m],lab:'p, peluang tumbuh',h:206,kiri:50,puncak:16})
  const isi=latar+kurva(f,X,Y,0,1,undefined,200)+sumbu+(ada?garis(X(h),Y(f(h)),X(h),Y(0),'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="5 4"')+tanda(X(h),Y(f(h))):titik(X(h),Y(f(h)),false,'var(--contrast)',6))+(r&&!tepi?titik(X(0),Y(f(0)),false)+titik(X(1),Y(f(1)),false):r?titik(X(1-h),Y(f(1-h)),false):'')
  return [hint(`Kurva: likelihood p⁠${atas(y)}(1 − p)${atas(5-y)}. ${ada?'Bulatan kuning: puncaknya.':'Lingkaran kosong: ujung yang tidak diizinkan.'}`)+svg(312,206,isi,`Likelihood untuk ${y} dari 5 benih yang tumbuh. ${ada?`Puncaknya di p = ${number(h)}.`:'Puncaknya berada di ujung yang tidak diizinkan.'}`)
    +metrics(['MLE untuk p',ada?number(h):'tidak ada',ada?`${y} dari 5`:`mendekati ${number(h)}`],[ada?'Likelihood di puncak':'Batas atas likelihood',bulatTepat(f(h)),ada?'':'tidak tercapai']),
    !ada?`Ambil p berapa pun di antara 0 dan 1. Selalu ada p yang sedikit lebih ${h?'besar':'kecil'} dengan likelihood lebih tinggi. Jadi tidak ada yang terbesar.`:tepi?`Kurvanya ${h?'naik':'turun'} terus dari kiri ke kanan. Di p = ${h} kemiringannya tidak nol, tetapi itu tetap titik tertinggi.`:`Di sebelah kiri ${number(h)} kurvanya naik, di sebelah kanannya turun. Di puncaknya kurva mendatar.`]
}])

// Perbandingan L(k) terhadap L(k−1) dihitung lewat logaritma. Selisih di bawah 1e-11 berarti tepat sama.
define('banyakLab','7.2',0,'tebak-pengunjung','Naik satu demi satu','Ubah p atau ganti datanya.',[
  [{c:0,p:.2},'Lima hari di toko','Kalau satu dari lima pengunjung membeli, puncaknya di 108 pengunjung.','Pakai satu hari saja, satu pembeli'],
  [{c:1,p:.2},'Satu pembeli, p = 0,2','Ada dua batang yang sama tinggi: k = 4 dan k = 5. Keduanya MLE.','Ubah p menjadi 0,3'],
  [{c:1,p:.3},'Sekarang satu puncak','1 : 0,3 bukan bilangan bulat, jadi puncaknya hanya k = 3. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('p','Peluang membeli p, sudah diketahui',.1,.9,.2,'',.1)+pick('c','Pembeli per hari',['16, 18, 22, 25, 27','1','0, 0, 0'],0),({c,p})=>{
  const D=[[16,18,22,25,27],[1],[0,0,0]][c],n=D.length,M=Math.max(...D),q=1-p,r=k=>n*Math.log(k*q)-sum(D.map(x=>Math.log(k-x))),L=k=>sum(D.map(x=>lpilih(k,x)+x*Math.log(p)+(k-x)*Math.log(q)))
  let k=M;while(c<2&&r(k+1)>=-1e-11)k++
  const seri=c<2&&k>M&&Math.abs(r(k))<1e-11,pun=seri?[k-1,k]:[k],s=Math.max(3,Math.sqrt(Math.max(1,k)*q/(n*p))),a=c===2?0:Math.max(M,Math.floor(k-3*s)),b=c===2?8:Math.ceil(k+3*s)+1,P=seq(b-a+1,i=>Math.exp(L(a+i)-L(k)))
  return [hint(`Batang: likelihood tiap k, dibagi nilai puncaknya. Batang kuning: ${seri?'kedua puncak':'puncaknya'}.${c===0?' k di bawah 27 tidak mungkin, karena ada hari dengan 27 pembeli.':''}`)+petaBatang(P,a,{lab:'k, banyaknya pengunjung per hari',warna:v=>pun.includes(v)?EMAS:UNGU,alt:`Likelihood untuk k dari ${a} sampai ${b}. Puncaknya di k = ${pun.join(' dan ')}.`})
    +metrics(['MLE untuk k',pun.join(' dan '),seri?'dua-duanya':'orang per hari'],['Pengali dari k\u00a0−\u00a01 ke\u00a0k',k>M?(seri?'1 kali':bulatkan(Math.exp(r(k)),5)+' kali'):'—',k>M?`untuk k = ${k}`:k?`L(${k-1}) = 0, tidak bisa membagi`:'k = −1 tidak ada'],['Pengali dari k ke\u00a0k\u00a0+\u00a01',bulatkan(c===2?q**3:Math.exp(r(k+1)),5)+' kali',`untuk k = ${k}`]),
    c===2?'Tidak ada pembeli sama sekali. Setiap tambahan pengunjung membuat hasil ini lebih jarang, jadi puncaknya k terkecil yang diizinkan. Kalau k harus positif, jawabannya 1.':seri?`Naik dari ${k-1} ke ${k} tidak mengubah likelihood. Jadi data ini tidak bisa memilih salah satu.`:k===M?`Di bawah ${M} likelihoodnya 0. Di atasnya likelihoodnya langsung turun. Jadi puncaknya nilai terkecil yang mungkin.`:`Sampai k = ${k} pengalinya lebih dari 1, sesudahnya kurang dari 1. Di situ puncaknya.`]
}])

define('invarianLab','7.2',0,'ganti-parameter','Dua p untuk satu η','Geser η.',[
  [{e:.16},'η = 0,16','Nilai ini datang dari p = 0,2 dan p = 0,8. Yang kedua jauh lebih cocok dengan 7 dari 10.','Naikkan η menjadi 0,21'],
  [{e:.21},'η = 0,21','Sekarang p = 0,3 dan p = 0,7. Yang kanan tepat di puncak kurva, jadi inilah η terbaik.','Naikkan η menjadi 0,25'],
  [{e:.25},'η = 0,25','Kedua titik bertemu di p = 0,5. Likelihoodnya turun lagi. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('e','Nilai η = p(1 − p)',0,.25,.16,'',.01),({e})=>{
  const a=Math.sqrt(Math.max(0,1-4*e)),p2=(1+a)/2,p1=(1-a)/2,f=p=>p===0||p===1?0:Math.exp(7*Math.log(p/.7)+3*Math.log((1-p)/.3)),l1=f(p1),l2=f(p2),satu=p2-p1<1e-9,puncak=Math.abs(e-.21)<1e-9,{X,Y,latar,sumbu}=bidang(0,1,1,{tx:[0,.2,.4,.6,.8,1],ty:[0,.5,1],lab:'p, peluang tumbuh',h:210,kiri:38,puncak:16})
  const isi=latar+kurva(f,X,Y,0,1,undefined,200)+sumbu+garis(X(p2),Y(l2),X(p2),Y(0),'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="5 4"')+(satu?'':garis(X(p1),Y(l1),X(p1),Y(0),'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="5 4"')+titik(X(p1),Y(l1),false,'var(--contrast)',5.5))+tanda(X(p2),Y(l2)),t=v=>puncak&&v===l2?'1':bulatTepat(v)
  return [hint(`Kurva: likelihood untuk p dari 7 berhasil dalam 10 percobaan, dibagi puncaknya. ${satu?'Kedua nilai p bertemu di 0,5.':'Kedua titik memberi η yang sama. Bulatan kuning: yang likelihoodnya lebih besar, kecuali kalau keduanya 0.'}`)+svg(312,210,isi,`Nilai η ${number(e)} berasal dari p ${kata(p1,3)} dan ${kata(p2,3)}.`)
    +metrics(...(satu?[['Likelihood di p = 0,5',t(l2),'']]:[[`Di p ${puncak?'= ':Math.abs(p1*100-Math.round(p1*100))<1e-7?'= ':'≈ '}${number(p1,3)}`,t(l1),''],[`Di p ${Math.abs(p2*100-Math.round(p2*100))<1e-7?'= ':'≈ '}${number(p2,3)}`,t(l2),'']]),['Likelihood untuk η',t(Math.max(l1,l2)),satu?'dari satu p saja':e===0?'keduanya 0':'yang lebih besar']),
    puncak?'p = 0,7 adalah puncak dari semua p. Karena itu η = 0,7 × 0,3 = 0,21 juga puncak dari semua η.':e===0?'η = 0 hanya terjadi kalau p = 0 atau p = 1. Keduanya tidak mungkin memberi 7 berhasil dan 3 gagal, jadi likelihoodnya 0.':satu?`Hanya p = 0,5 yang memberi η = 0,25. Jadi likelihood untuk η sama dengan likelihood di p = 0,5, sekitar ${number(l2,4)} dari puncak.`:`Likelihood untuk η diambil dari p yang lebih baik. Nilainya ${kata(Math.max(l1,l2),4)} dari puncak.`]
}])

// Garis tinggi dihitung dari rumus: untuk setiap ragam s, letak θ dengan L/L̂ = c punya bentuk tertutup.
define('petaLab','7.2',0,'dua-parameter','Naik ke puncak bukit','Ubah pusat, ragam, atau datanya.',[
  [{c:0,t:12,s:3},'Di lereng bukit','Pusat 12 dan ragam 3. Garis-garis itu seperti garis tinggi di peta gunung.','Geser pusatnya ke 14'],
  [{c:0,t:14,s:3},'Pusat terbaik','Untuk ragam berapa pun, pusat terbaiknya 14. Sekarang tinggal mencari ragamnya.','Naikkan ragamnya menjadi 6'],
  [{c:0,t:14,s:6},'Di puncak','Ragam terbaiknya 6, yaitu rata-rata kuadrat jarak ke 14.','Ganti datanya: semua 14'],
  [{c:1,t:14,s:1},'Data baru, pembanding baru','Sekarang kelima angkanya 14. Puncak tadi milik data lama, jadi pembandingnya juga diganti: pusat 14 dan ragam 1. Kita mulai tepat di situ, jadi rasionya 1.','Kecilkan ragam ke 0,25'],
  [{c:1,t:14,s:.25},'Ragamnya dibagi 4','Semua jarak ke 14 nol, jadi hanya ragam yang berpengaruh. Membaginya dengan 4 mengalikan likelihood dengan 4 pangkat 5/2, yaitu 32. Ragam harus lebih dari 0, tetapi selalu ada yang lebih kecil lagi. Jadi tidak ada maksimum. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('t','Pusat θ',10,18,12,' menit',.5)+range('s','Ragam σ²',.25,16,3,' menit²',.25)+pick('c','Lima data',['12, 15, 11, 14, 18','14, 14, 14, 14, 14'],0),({c,t,s})=>{
  const v=c?0:6,acu=c?1:6,ll=(t,s)=>-2.5*Math.log(s)-5*(v+(t-14)**2)/(2*s),l0=ll(14,acu),X=skala(10,18,44,300),Y=skala(0,16,206,28),lev=c?[.01,1,32,1e3]:[.01,.1,.5,.9]
  const kontur=lev.map((L,i)=>{const P=[];for(let s=.01;s<=16.0001;s+=s<1?.01:.05){const g=2*s/5*(-Math.log(L)-l0-2.5*Math.log(s)-5*v/(2*s));if(g>=0)P.push([Math.sqrt(g),s])}if(!P.length)return '';const k=[...P.map(([d,s])=>[14-d,s]),...P.reverse().map(([d,s])=>[14+d,s])].map(([a,b])=>[Math.max(10,Math.min(18,a)),b]);return `<path d="M${k.map(([a,b])=>X(a).toFixed(1)+' '+Y(b).toFixed(1)).join('L')}Z" fill="var(--accent)" fill-opacity="${.07+.06*i}" stroke="var(--accent)" stroke-width="1"/>`}).join('')
  const R=Math.exp(ll(t,s)-l0),isi=kontur+garis(44,206,300,206,'stroke="var(--ink)"')+garis(44,206,44,28,'stroke="var(--ink)"')+[10,12,14,16,18].map(a=>garis(X(a),206,X(a),211,'stroke="var(--ink)"')+teks(Math.min(290,X(a)),226,a,tengah+' font-size="13"')).join('')+[4,8,12,16].map(b=>garis(39,Y(b),44,Y(b),'stroke="var(--ink)"')+teks(34,Y(b)+5,b,kanan+' font-size="13"')).join('')+(c?garis(44,206,300,206,'stroke="var(--contrast)" stroke-width="3" stroke-dasharray="7 4"'):titik(X(14),Y(6),true,'var(--contrast)',3.5))+tanda(X(t),Y(s))+teks(172,246,'pusat θ, menit',tengah+' font-size="13" class="q"')+teks(44,14,'ragam σ², menit²','font-size="13" class="q"')
  return [hint(c?'Warna lebih gelap: likelihood lebih tinggi. Batas warnanya 0,01, 1, 32, dan 1.000 kali likelihood di pusat 14 dan ragam 1. Garis putus-putus di bawah: ragam 0, yang tidak diizinkan. Bulatan kuning: pilihanmu.':'Warna lebih gelap: likelihood lebih tinggi. Batas warnanya 1%, 10%, 50%, dan 90% dari puncak. Titik kecil: puncak. Bulatan kuning: pilihanmu.')+svg(312,252,isi,`Peta likelihood untuk pusat dan ragam. Pilihanmu: pusat ${number(t)}, ragam ${number(s)}.`)
    +metrics(['Rata-rata kuadrat jarak ke θ',number(v+(t-14)**2),'menit²'],[c?'Dibanding pusat 14, ragam 1':'Likelihood terhadap puncak',!c&&t===14&&s===6?'1':c&&R>=1?bulatkan(R,2)+' kali':bulatTepat(R),'']),
    c?(t===14?`Dengan pusat 14, semua jaraknya 0. Membagi ragam dengan 4 mengalikan likelihood dengan 4 pangkat 5/2 = 32. Selama ragamnya masih lebih dari 0, itu bisa diulang terus. Jadi likelihoodnya tidak punya puncak.`:`Dengan pusat ${number(t)}, jaraknya tidak nol, jadi ragam yang sangat kecil tidak cocok. Pusat 14 selalu lebih baik.`):t!==14?`Untuk ragam ${number(s)}, pusat 14 lebih baik daripada ${number(t)}.`:s===6?'Tidak ada pasangan lain yang setinggi ini.':`Pusatnya sudah terbaik. Ragamnya ${s<6?'terlalu kecil':'terlalu besar'}.`]
}])

// Profil untuk k. Logaritma dijumlahkan per faktor. Pencarian berhenti di batas dari C dan D, jadi puncaknya puncak global.
const PROFIL={},profil=x5=>PROFIL[x5]||(PROFIL[x5]=(()=>{
  const x=[16,18,22,25,x5],m=sum(x)/5,M=Math.max(...x),s=sum(x),l=k=>sum(x.map(a=>sum(seq(a,j=>Math.log(k-j)))))+s*Math.log(m/k)+(k>m?5*(k-m)*Math.log1p(-m/k):0),D=(5*m*m-sum(x.map(a=>a*(a-1))))/2,C=sum(x.map(a=>sum(seq(a,j=>j*j)))),batas=Math.ceil(M-1+C/D)
  let h=M,b=l(M);for(let k=M+1;k<=batas;k++){const v=l(k);if(v>b){b=v;h=k}}
  return {x,m,M,l,h,b,batas,jauh:Math.exp(s*Math.log(m)-s-b)}
})())
define('rapuhLab','7.2',0,'rapuh','Tebakan yang rapuh','Ubah hari kelima atau ganti tampilannya.',[
  [{x:27,t:0},'Data di awal','Puncaknya di k = 99. Setelah itu kurvanya turun sangat pelan.','Jadikan hari kelima 28 pembeli'],
  [{x:28,t:0},'Satu pembeli lebih banyak','Puncaknya pindah ke k = 191. Kurvanya hampir tidak berubah bentuk.','Lihat puncaknya dari dekat'],
  [{x:28,t:1},'Dari dekat','Di sekitar puncak, selisihnya hanya beberapa per sepuluh juta. k = 190 sedikit di bawah k = 191. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('x','Pembeli di hari kelima',22,28,27,' orang')+pick('t','Tampilan',['k sampai 400','Dekat puncak'],0),({x,t})=>{
  const {m,M,l,h,b,batas,jauh}=profil(x),turun=k=>b-l(k)
  let isi,alt
  if(!t){
    const {X,Y,latar,sumbu}=bidang(20,400,1,{tx:[50,100,200,300,400],ty:[0,.5,1],lab:'k, banyaknya pengunjung per hari',h:214,kiri:38,puncak:18}),P=seq(400-M+1,i=>[M+i,Math.exp(-turun(M+i))])
    isi=latar+`<path d="M${P.map(([k,v])=>X(k).toFixed(1)+' '+Y(v).toFixed(1)).join('L')}" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linejoin="round"/>`+sumbu+garis(X(h),Y(1),X(h),Y(0),'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="5 4"')+tanda(X(h),Y(1));alt=`Likelihood profil untuk k dari ${M} sampai 400, puncaknya di ${h}.`
  }else{
    const K=seq(9,i=>h-4+i).filter(k=>k>=M),V=K.map(turun),e=Math.floor(Math.log10(Math.max(...V))),mk=Math.ceil(Math.max(...V)/10**e),{X,Y,latar,sumbu,d}=bidang(h-4.6,h+4.6,0,{min:-mk,tx:[h-4,h-2,h,h+2,h+4].filter(k=>k>=M),ty:[-mk,-mk/2,0],lab:'k',h:214,kiri:44,puncak:30})
    isi=latar+garis(44,d,300,d,'stroke="var(--ink)"')+sumbu.replace(/<line[^>]*>/,'')+K.map((k,i)=>garis(X(k),d,X(k),Y(-V[i]/10**e),'stroke="var(--edge)" stroke-width="2"')+(k===h?tanda(X(k),Y(0)):titik(X(k),Y(-V[i]/10**e)))).join('')+teks(4,14,`selisih log likelihood dari puncak, × 10${atas(e)}`,'font-size="13" class="q"');alt=`Selisih log likelihood dari puncak untuk k di sekitar ${h}.`
  }
  return [hint(t?'Setiap titik: log likelihood dikurangi nilai puncaknya, jadi puncak ada di 0 dan yang lain negatif. Skalanya sangat diperbesar. Dua kotak terakhir menulis jarak yang sama ke puncak sebagai angka positif.':'Kurva: likelihood untuk tiap k, memakai p terbaiknya masing-masing, dibagi nilai puncak. k selalu bilangan bulat. Garisnya hanya menghubungkan titik-titik itu, dan gambarnya berhenti di 400. Bulatan kuning: puncak.')+svg(312,214,isi,alt)
    +metrics(['MLE untuk k',number(h),'orang per hari'],['MLE untuk p',bulatkan(m/h,4),''],[`Keunggulan atas k\u00a0=\u00a0${h-1}`,h>M?'≈ '+ilmiah(turun(h-1),3):'—','selisih log likelihood'],[`Keunggulan atas k\u00a0=\u00a0${h+1}`,'≈ '+ilmiah(turun(h+1),3),'selisih log likelihood']),
    t?`Selisih dengan kedua tetangganya positif, jadi ${h} lebih tinggi daripada ${h-1} dan ${h+1}. Setelah k = ${number(batas)} kurvanya terbukti turun terus, dan semua k sebelum itu sudah diperiksa.`:`Kalau k dibuat sangat besar, likelihoodnya mendekati ${lisan(jauh,1-jauh,3)} dari puncak. Jadi menurut data ini, k yang sangat besar ${jauh>.9?'hampir sama cocoknya dengan puncak':jauh>.5?'sedikit kurang cocok daripada puncak':'jauh kurang cocok daripada puncak'}.`]
}])
// §7.2 bagian 3: Bayes. Semua kurva eksak.
const PRIOR=[[1,1,'rata'],[8,2,'80%, 10 benih'],[80,20,'80%, 100 benih']]
define('posteriorLab','7.2',0,'perbarui','Perbarui keyakinanmu','Ganti prior, banyaknya benih, atau bagian yang tumbuh.',[
  [{a:1,n:0,b:100},'Bungkus berkata 80%','Prior berpusat di 0,8, dengan bobot setara 10 benih. Lima benih tumbuh semua. Taksiran Bayes naik dari 0,8 menjadi sekitar 0,867, bukan menjadi 1.','Tanam 50 benih, semuanya tumbuh'],
  [{a:1,n:1,b:100},'Data yang lebih banyak','Bobot data naik dari 1/3 menjadi 5/6. Taksirannya sekitar 0,967.','Pakai prior yang lebih yakin'],
  [{a:2,n:1,b:100},'Prior yang lebih yakin','Sekarang priornya setara 100 benih. Taksirannya ditarik kembali menjadi sekitar 0,867. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('b','Bagian benih yang tumbuh',0,100,100,'%',20)+pick('n','Benih yang ditanam',['5','50'],0)+pick('a','Prior',['Rata','80%, setara 10 benih','80%, setara 100 benih'],1),({a,n,b})=>{
  const [al,be]=PRIOR[a],N=n?50:5,y=Math.round(N*b/100),f0=betaPdf(al,be),fl=betaPdf(y+1,N-y+1),fp=betaPdf(y+al,N-y+be),P=seq(401,i=>i/400),m=rapih(Math.max(...P.map(p=>Math.max(f0(p),fp(p))))),pB=(y+al)/(al+be+N),{X,Y,latar,sumbu,d}=bidang(0,1,m,{tx:[0,.2,.4,.6,.8,1],ty:[0,m/2,m],lab:'p, peluang benih tumbuh',h:216,kiri:38,puncak:14})
  const [gl,potong]=kurvaBatas(fl,X,Y,0,1,m,'stroke="var(--muted)" stroke-width="2" stroke-dasharray="2 3"',400)
  const isi=latar+luasan(fp,X,Y,0,1,'fill="var(--selected)"',200)+gl+kurva(f0,X,Y,0,1,'stroke="var(--contrast)" stroke-width="2.4" stroke-dasharray="7 4"',300)+kurva(fp,X,Y,0,1,undefined,300)+sumbu+`<path d="M${X(pB)} ${d-1}l-6 -11h12z" fill="var(--gold)" stroke="var(--contrast)" stroke-width="1.5"/>`
  return [hint(`Garis putus-putus: prior. Garis titik-titik: likelihood, diskalakan supaya luasnya 1. Garis penuh: posterior. Segitiga: taksiran Bayes.${a===0?' Dengan prior rata, likelihood dan posterior berimpit.':''}${potong?' Likelihood melewati tepi atas gambar.':''}`)+svg(312,216,isi,`Prior, likelihood, dan posterior untuk peluang tumbuh. Taksiran Bayes ${kata(pB,3)}.`)
    +metrics(['Taksiran Bayes',bulatkan(pB,3),'rata-rata posterior'],['Dari data saja',number(y/N),`${y} dari ${N}`],['Bobot data',`${number(N)}/${number(al+be+N)}`,`prior setara ${al+be} benih`]),
    `Posteriornya beta(${y} + ${al}, ${N-y} + ${be}) = beta(${y+al}, ${N-y+be}). Rata-ratanya ${y+al} dibagi ${al+be+N}.${a===0?` Kurva posterior dan likelihood berimpit. MLE mengambil puncaknya, ${number(y/N)}. Taksiran Bayes mengambil titik seimbangnya, jadi sedikit ditarik ke 0,5.`:''}`]
}])
define('tarikLab','7.2',0,'dua-pusat','Tarik-menarik dua angka','Ubah hasil timbangan atau keyakinan awalnya.',[
  [{x:520,t:1},'Sama-sama teliti','Prior dan timbangan punya simpangan baku 10 gram. Taksirannya tepat di tengah, 510 gram.','Buat priornya lebih yakin'],
  [{x:520,t:0},'Prior sangat yakin','Simpangan baku prior 2 gram. Taksirannya hanya bergeser menjadi sekitar 500,77 gram.','Buat priornya kabur'],
  [{x:520,t:2},'Prior yang kabur','Simpangan baku prior 50 gram. Taksirannya sekitar 519,23 gram, hampir sama dengan timbangan. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('x','Hasil timbangan x',470,530,520,' gram',5)+pick('t','Simpangan baku prior τ',['2 gram','10 gram','50 gram'],1),({x,t})=>{
  const T=[2,10,50][t],v=100*T*T/(100+T*T),a=(T*T*x+100*500)/(T*T+100),n=(m,s)=>u=>gauss((u-m)/s)/s,f0=n(500,T),fl=n(x,10),fp=n(a,Math.sqrt(v)),m=rapih(Math.max(fp(a),f0(500))),{X,Y,latar,sumbu,d}=bidang(440,560,m,{tx:[440,470,500,530,560],ty:[0,m/2,m],lab:'berat paket θ, gram',h:216,kiri:44,puncak:14})
  const isi=latar+luasan(fp,X,Y,440,560,'fill="var(--selected)"',240)+kurva(fl,X,Y,440,560,'stroke="var(--muted)" stroke-width="2" stroke-dasharray="2 3"',240)+kurva(f0,X,Y,440,560,'stroke="var(--contrast)" stroke-width="2.4" stroke-dasharray="7 4"',240)+kurva(fp,X,Y,440,560,undefined,240)+sumbu+`<path d="M${X(a)} ${d-1}l-6 -11h12z" fill="var(--gold)" stroke="var(--contrast)" stroke-width="1.5"/>`
  return [hint(`Garis putus-putus: prior, berpusat di 500. Garis titik-titik: likelihood dari satu timbangan. Garis penuh: posterior. Segitiga: taksiran Bayes. Sumbu tegak: kepadatan per gram.${T===50?' Ekor prior melewati tepi gambar.':''}${T===10&&x===500?' Di sini prior dan likelihood berimpit, jadi hanya terlihat satu garis.':''}`)+svg(312,216,isi,`Prior berpusat di 500, timbangan ${x}, dan posterior berpusat di ${kata(a)} gram.`)
    +metrics(['Taksiran Bayes',bulatkan(a,2),'gram'],['Bobot timbangan',pecahan(T*T,T*T+100),`bobot prior ${pecahan(100,T*T+100)}`],['Simpangan baku posterior',bulatkan(Math.sqrt(v),2),'gram']),
    x===500?'Timbangan dan prior sama-sama menunjuk 500. Taksirannya tetap 500, tetapi kamu jadi lebih yakin.':`Taksirannya selalu di antara 500 dan ${x}. Simpangan baku posterior lebih kecil daripada milik prior dan milik timbangan.`]
}])
// §7.2 bagian 4: EM. Tanpa undian. Data telepon: y₁ = 12, (9, 15), (11, 25), x₁ hilang.
const emLog=(b,T)=>-b*T[0]+12*Math.log(b*T[0])+[[9,15],[11,25]].reduce((s,[x,y],i)=>s-(b+1)*T[i+1]+y*Math.log(b)+(x+y)*Math.log(T[i+1]),0),EM0=emLog(2,[6,8,12])
const emJalan=(t0,R)=>{const J=[{t:t0}];for(let r=1;r<=R;r++){const t=J[r-1].t,b=52/(t+20),T=[(t+12)/(b+1),24/(b+1),36/(b+1)];J.push({t:T[0],b,T,l:emLog(b,T)})}return J}
define('teleponLab','7.2',0,'isi-yang-hilang','Isi, hitung, ulangi','Ganti tebakan awal atau banyaknya putaran.',[
  [{t:0,r:0},'Tebakan awal','Isi catatan yang hilang dengan angka sembarang yang positif, misalnya 2 telepon.','Jalankan satu putaran'],
  [{t:0,r:1},'Setelah satu putaran','Dengan isian 2, pengalinya 52 : 22, sekitar 2,364. Dari situ isian barunya 14 dibagi (52 : 22 + 1), sekitar 4,162.','Jalankan satu putaran lagi'],
  [{t:0,r:2},'Setelah dua putaran','Isiannya naik lagi menjadi sekitar 5,127. Pengalinya turun menjadi sekitar 2,152.','Jalankan sampai sepuluh putaran'],
  [{t:0,r:10},'Setelah sepuluh putaran','Isiannya sudah sangat dekat ke 6, dan pengalinya ke 2. Itu MLE yang dicari. 6 adalah taksiran rata-rata, bukan catatan yang hilang. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('r','Banyak putaran',0,12,0,' putaran')+pick('t','Tebakan awal untuk catatan yang hilang',['2','6','20'],0),({t,r})=>{
  const t0=[2,6,20][t],J=emJalan(t0,12),o=J[r],{X,Y,latar,sumbu}=bidang(-.5,12.5,20,{tx:[0,2,4,6,8,10,12],ty:[0,6,10,20],lab:'putaran ke-',h:208,kiri:38,puncak:14})
  const isi=latar+garis(38,Y(6),300,Y(6),'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="5 4"')+sumbu+(r?`<path d="M${J.slice(0,r+1).map((a,i)=>X(i).toFixed(1)+' '+Y(a.t).toFixed(1)).join('L')}" fill="none" stroke="var(--accent)" stroke-width="1.6"/>`:'')+J.slice(0,r+1).map((a,i)=>i===r?tanda(X(i),Y(a.t)):titik(X(i),Y(a.t))).join('')
  const d=r?EM0-o.l:0,dekat=(x,b)=>{let d=3;while(d<9&&+x.toFixed(d)===b&&Math.abs(x-b)>1e-12)d++;return bulatkan(x,d)}
  return [hint('Setiap titik: isian untuk catatan Minggu di cabang 1, yaitu taksiran τ₁. Bulatan kuning: putaran terakhir. Garis putus-putus: 6, taksiran rata-rata yang didapat dengan mencari puncak likelihood secara langsung.')+svg(312,208,isi,`Taksiran rata-rata cabang pertama setelah ${r} putaran: ${kata(o.t,3)}.`)
    +metrics(['Isian sekarang, τ₁',dekat(o.t,6),'telepon per jam'],['Pengali Senin β',r?dekat(o.b,2):'—',r?`52 : (isian sebelumnya + 20)`:'belum dihitung'],['Jarak log likelihood ke puncak',r?(d<1e-13?'0':d<5e-5?'≈ '+ilmiah(d):bulatkan(d,4)):'—',r?'makin kecil makin dekat':'belum dihitung']),
    !r?'Belum ada hitungan. Satu putaran memakai isian ini untuk menghitung pengali, lalu memakai pengali itu untuk membuat isian baru.':t0===6?'Kamu mulai tepat di jawabannya. Putaran berikutnya tidak mengubah apa pun.':`Cabang 2 dan 3 juga ikut ditaksir: τ₂ ${kata(o.T[1],3)} dan τ₃ ${kata(o.T[2],3)}.${r>1?` Dibanding putaran ke-${r-1}, log likelihoodnya naik ${kata(o.l-J[r-1].l,4)}.`:''}`]
}])
define('naikLab','7.2',0,'dua-bagian-naik','Model lama melawan satu calon','Ubah kedua peluang milik calon.',[
  [{a:.4,b:.1},'Q tetap, L naik','Calon pertama memberi 0,4 dan 0,1. Perubahan Q tepat 0, tetapi peluang yang terlihat naik dari 0,4 menjadi 0,5.','Coba 0,25 dan 0,25'],
  [{a:.25,b:.25},'Bagian kedua nol','Perbandingan teh dan kopi sama seperti di model lama. Jadi seluruh kenaikan log L berasal dari Q.','Coba 0,3 dan 0,05'],
  [{a:.3,b:.05},'Calon yang ditolak','Q calon ini lebih kecil daripada Q model lama. Jadi langkah M tidak akan memilihnya, dan ini bukan langkah EM. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('a','Peluang membayar dan teh, calon',.05,.6,.4,'',.05)+range('b','Peluang membayar dan kopi, calon',.05,.4,.1,'',.05),({a,b})=>{
  const A=Math.round(a*20),C=Math.round(b*20),q=Math.abs(A*C-16)<1e-9?0:.5*Math.log(A*C/16),l=A+C===8?0:Math.log((A+C)/8),k=A===C?0:l-q,X=skala(-1.5,1.1,16,296)
  const bar=(y,v,t,o)=>teks(16,y-7,t,'font-size="13"')+(v===0?garis(X(0),y,X(0),y+18,'stroke="var(--contrast)" stroke-width="3"'):kotak(Math.min(X(0),X(v)),y,Math.abs(X(v)-X(0)),18,o))
  const isi=[[18,40],[66,88],[114,140]].map(([a,b])=>garis(X(0),a,X(0),b,'stroke="var(--ink)"')).join('')+bar(20,q,'perubahan Q',UNGU)+bar(68,k,'beda sebaran teh atau kopi',EMAS)+bar(116,l,'jumlah: perubahan log L','fill="var(--accent)"')+garis(16,140,296,140,'stroke="var(--ink)"')+[-1,-.5,0,.5,1].map(v=>garis(X(v),140,X(v),145,'stroke="var(--ink)"')+teks(X(v),161,number(v),tengah+' font-size="13"')).join('')
  const s=v=>v===0?'0':bulatkan(v,4)
  return [hint('Batang ke kanan berarti naik, ke kiri berarti turun. Batang ketiga sama dengan jumlah kedua batang di atasnya.')+svg(312,168,isi,`Kenaikan Q ${kata(q,3)}, bagian kedua ${kata(k,3)}, kenaikan log likelihood ${kata(l,3)}.`)
    +metrics(['Perubahan Q',s(q),`½ log(${number(a)} × ${number(b)}) − ½ log 0,04`],['Bagian kedua',s(k),'tidak pernah negatif'],['Perubahan log L',s(l),`L dari 0,4 menjadi ${number(a+b)}`]),
    A===4&&C===4?'Modelnya sama dengan model lama, jadi tidak ada yang berubah.':`Setelah melihat pelanggan membayar, peluang ia memesan teh ${pecahan(A,A+C)} menurut calon dan 1/2 menurut model lama. ${k===0?'Keduanya sama, jadi bagian kedua 0.':'Keduanya berbeda, jadi bagian kedua positif.'}${q<0&&l>0?' Q-nya lebih kecil daripada model lama, jadi langkah M menolaknya, walaupun L-nya lebih besar.':q<0?' Q-nya lebih kecil daripada model lama, jadi langkah M menolaknya. Teorema tidak berbicara tentang calon seperti ini.':''}`]
}])
// §7.3 bagian 1: rata-rata kuadrat galat. Semua nilai eksak.
define('duaTimbanganLab','7.3',0,'dua-timbangan','Timbangan mana yang dipilih?','Ubah bias atau banyaknya penimbangan.',[
  [{b:2,n:0},'Menimbang satu kali','Timbangan pertama: 1 + 2² = 5. Timbangan kedua: 9 + 0 = 9. Untuk sekali timbang, MSE yang pertama lebih kecil.','Timbang 4 kali, ambil rata-ratanya'],
  [{b:2,n:1},'Rata-rata dari 4 penimbangan','Naik turunnya mengecil, tetapi bias 2 gram tetap ada. Sekarang 4,25 melawan 2,25. MSE yang kedua lebih kecil.','Kecilkan biasnya menjadi 1 gram'],
  [{b:1,n:1},'Bias yang lebih kecil','Dengan bias 1 gram, MSE timbangan pertama 0,25 + 1 = 1,25. Yang pertama menang lagi. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('b','Bias timbangan pertama',0,4,2,' gram',.5)+pick('n','Banyaknya penimbangan',['1','4','16'],0),({b,n})=>{
  const N=[1,4,16][n],s1=1/Math.sqrt(N),s2=3/Math.sqrt(N),m1=b*b+1/N,m2=9/N,f=(m,s)=>x=>gauss((x-m)/s)/s,f1=f(100+b,s1),f2=f(100,s2),m=rapih(f1(100+b)),{X,Y,latar,sumbu}=bidang(92,108,m,{tx:[92,96,100,104,108],ty:[0,m/2,m],lab:n?`rata-rata dari ${N} penimbangan, gram`:'hasil satu penimbangan, gram',h:212,kiri:38,puncak:20})
  const isi=latar+garis(X(100),16,X(100),Y(0),'stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="2 3"')+kurva(f1,X,Y,92,108,undefined,320)+kurva(f2,X,Y,92,108,'stroke="var(--contrast)" stroke-width="2.4" stroke-dasharray="7 4"',320)+sumbu
  return [hint(`Garis penuh: timbangan pertama. Garis putus-putus: timbangan kedua. Garis tegak: berat sebenarnya, 100 gram. Sumbu tegak: kepadatan per gram. Kurva menunjukkan sebaran ${n?`rata-rata ${N} penimbangan`:'satu hasil'} kalau diulang terus.`)+svg(312,212,isi,`Sebaran rata-rata ${N} penimbangan untuk dua timbangan.`)
    +metrics(['MSE timbangan pertama',number(m1,4),`gram² = ${number(1/N,4)} + ${number(b*b)}`],['MSE timbangan kedua',number(m2,4),`gram² = ${number(m2,4)} + 0`]),
    `${m1<m2?'Timbangan pertama':'Timbangan kedua'} punya MSE lebih kecil. ${N>1?`Ragamnya dibagi ${N}, sedangkan bias tidak ikut mengecil.`:b?'Bias dikuadratkan, jadi bias yang dua kali lebih besar terasa empat kali lebih berat.':'Tanpa bias, yang dibandingkan hanya ragamnya.'}`]
}])
define('ragamDuaLab','7.3',0,'dua-ragam','Bagi n − 1 atau n?','Ubah banyaknya data.',[
  [{n:5},'Lima data','MSE S² adalah 0,5 kali σ⁴, semuanya dari ragam. Dengan pembagi n, MSE‑nya 0,36 kali σ⁴, dan 0,04 di antaranya kuadrat bias.','Kurangi menjadi 2 data'],
  [{n:2},'Dua data','Bedanya paling besar di sini: 2 melawan 0,75, keduanya kali σ⁴.','Tambah menjadi 30 data'],
  [{n:30},'Tiga puluh data','Keduanya hampir sama. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('n','Banyaknya data n',2,30,5),({n})=>{
  const a=2/(n-1),v=2*(n-1)/(n*n),b=1/(n*n),c=v+b,m=rapih(a),X=skala(0,m,14,286),isi=teks(14,16,'S², pembagi n − 1','font-size="13"')+kotak(14,23,X(a)-14,24,UNGU)+teks(14,74,'pembagi n','font-size="13"')+kotak(14,81,X(v)-14,24,UNGU)+kotak(X(v),81,X(b)-14,24,EMAS)+garis(14,116,286,116,'stroke="var(--ink)"')+[0,m/2,m].map(t=>garis(X(t),116,X(t),121,'stroke="var(--ink)"')+teks(X(t),137,number(t,4),(t===m?kanan:tengah)+' font-size="13"')).join('')+teks(150,155,'MSE dibagi σ⁴',tengah+' font-size="13" class="q"')
  return [hint('Bagian ungu: ragam penaksir. Bagian kuning: kuadrat bias. Data dianggap normal. Semua angka sudah dibagi σ⁴. Misalnya kalau σ² = 6, kalikan dengan 36.')+svg(300,160,isi,`MSE dibagi sigma pangkat empat: ${kata(a,4)} untuk S kuadrat dan ${kata(c,4)} dengan pembagi n.`)
    +metrics(['MSE S²',bulatkan(a,4),'kali σ⁴'],['MSE dengan pembagi n',bulatkan(c,4),'kali σ⁴'],['Kuadrat bias',bulatkan(b,4),`1/${n}² kali σ⁴`]),
    `Dengan pembagi n, rata-rata taksiran ragam adalah ${n-1}/${n} dari ragam sebenarnya. MSE‑nya ${kata(100*(1-c/a),1)}% lebih kecil daripada MSE S².`]
}])
define('kurvaMseLab','7.3',0,'dua-kurva','Dua kurva yang berpotongan','Geser p atau ganti n.',[
  [{p:.5,n:0},'Empat data, p = 0,5','Di tengah, MSE Bayes lebih kecil: sekitar 0,0278 melawan 0,0625.','Geser p ke 0,1'],
  [{p:.1,n:0},'Empat data, p = 0,1','Di dekat tepi, MSE MLE lebih kecil: 0,0225 melawan sekitar 0,0278.','Pakai 400 data'],
  [{p:.1,n:3},'Empat ratus data','Sekarang Bayes hanya menang di sekitar tengah, kira-kira dari 0,348 sampai 0,652. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('p','Nilai p yang sebenarnya',0,1,.5,'',.05)+pick('n','Banyaknya data n',['4','25','100','400'],0),({p,n})=>{
  const N=[4,25,100,400][n],s=Math.sqrt(N),f=p=>p*(1-p)/N,c=1/(4*(s+1)**2),t=.5-.5*Math.sqrt(1-N/(s+1)**2),m=rapih(.25/N),{X,Y,latar,sumbu}=bidang(0,1,m,{tx:[0,.2,.4,.6,.8,1],ty:[0,m/2,m],lab:'p yang sebenarnya',h:212,kiri:58,puncak:16,fy:v=>number(v,5)}),menang=f(p)<c
  const isi=latar+kotak(X(t),16,X(1-t)-X(t),Y(0)-16,'fill="var(--selected)"')+kurva(f,X,Y,0,1,undefined,200)+garis(X(0),Y(c),X(1),Y(c),'stroke="var(--contrast)" stroke-width="2.4" stroke-dasharray="7 4"')+sumbu+`<circle cx="${X(p).toFixed(1)}" cy="${Y(c).toFixed(1)}" r="8" fill="none" stroke="var(--contrast)" stroke-width="2.2"/>`+titik(X(p),Y(f(p)),true,'var(--accent)',3.6)
  return [hint(`Garis penuh dan titik: MSE untuk MLE. Garis putus-putus dan lingkaran: MSE taksiran Bayes dengan prior beta(${number(s/2)}, ${number(s/2)}). Daerah berwarna: p yang membuat MSE Bayes lebih kecil. Warna itu bukan peluang p berada di sana.${Math.abs(f(p)-c)<m*.03?' Di p ini kedua penanda hampir berimpit.':''}`)+svg(312,212,isi,`MSE untuk ${N} data. Bayes lebih baik untuk p antara ${kata(t,3)} dan ${kata(1-t,3)}.`)
    +metrics(['MSE MLE',f(p)===0?'0':bulatkan(f(p),6),`di p = ${number(p)}`],['MSE Bayes',bulatkan(c,6),'sama untuk semua p'],['MSE Bayes lebih kecil',`${number(t,3)}–${number(1-t,3)}`,'selang p, dibulatkan']),
    p===0||p===1?'Di ujung ini semua data sama, jadi MLE selalu tepat. Taksiran Bayes tetap ditarik ke tengah.':menang?`Di p = ${number(p)}, MSE MLE lebih kecil. Kamu tidak tahu p, jadi kamu juga tidak tahu sedang berada di daerah mana.`:`Di p = ${number(p)}, MSE taksiran Bayes lebih kecil. Kamu tidak tahu p, jadi kamu juga tidak tahu sedang berada di daerah mana.`]
}])
// §7.3 bagian 2: penaksir tak bias terbaik. Semua nilai eksak.
define('kombinasiLab','7.3',0,'dua-rumus-pesan','Campur dua penaksir','Ubah koefisien a, λ, atau banyaknya menit.',[
  [{a:0,l:4,n:0},'Hanya ragam sampel','Dengan 5 menit dan λ = 4, ragam hasil penaksiran ini 8,8. Itu bukan ragam pesan per menit, yang besarnya 4.','Campur separuh-separuh'],
  [{a:.5,l:4,n:0},'Separuh-separuh','Ragamnya turun menjadi 2,8. Rata-ratanya tetap 4.','Pakai rata-rata sampel saja'],
  [{a:1,l:4,n:0},'Hanya rata-rata sampel','Ragamnya 0,8. Ini titik terendah kurvanya. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('a','Koefisien rata-rata sampel a',-.5,1.5,0,'',.1)+range('l','Rata-rata sebenarnya λ',1,10,4,' pesan',1)+pick('n','Banyaknya menit n',['5','20'],0),({a,l,n})=>{
  const N=[5,20][n],f=a=>l/N+(1-a)**2*2*l*l/(N-1),m=rapih(f(-.5)),{X,Y,latar,sumbu}=bidang(-.5,1.5,m,{tx:[-.5,0,.5,1,1.5],ty:[0,m/2,m],lab:'koefisien rata-rata sampel, a',h:208,kiri:44,puncak:16})
  const isi=latar+garis(X(-.5),Y(l/N),X(1.5),Y(l/N),PUTUS)+kurva(f,X,Y,-.5,1.5)+sumbu+tanda(X(a),Y(f(a)))
  return [hint('Kurva: ragam campuran, dalam kuadrat pesan. Garis putus-putus: λ/n, ragam rata-rata sampel. Bulatan kuning: pilihanmu. Skala tegaknya berubah kalau λ atau n diganti.')+svg(312,208,isi,`Ragam campuran menurut koefisien a. Nilai terendahnya ${kata(l/N,3)} di a = 1.`)
    +metrics(['Rata-rata penaksir',number(l),'sama untuk semua a'],['Ragam penaksir',bulatkan(f(a),4),'pesan²'],['Ragam kalau a = 1',bulatkan(l/N,4),'pesan²']),
    Math.abs(a-1)<1e-9?'Ini campuran terbaik. Tidak ada koefisien lain yang ragamnya lebih kecil.':a>1||a<0?`Sebagian ${a>1?'S²':'rata-rata sampel'} dikurangkan. Hasilnya tetap tak bias, tetapi ragamnya ${kata(f(a)/(l/N),2)} kali ragam rata-rata sampel, dan taksirannya kadang negatif.`:`Ragamnya ${kata(f(a)/(l/N),2)} kali ragam rata-rata sampel.`]
}])
define('informasiLab','7.3',0,'tajamnya-puncak','Puncak yang tajam, batas yang kecil','Ubah banyaknya menit atau λ.',[
  [{n:0,l:4},'Satu menit','Puncaknya lebar. Informasinya 1/4, jadi batas ragamnya 4.','Catat 4 menit'],
  [{n:1,l:4},'Empat menit','Puncaknya lebih tajam. Informasinya 1, batas ragamnya 1.','Catat 16 menit'],
  [{n:2,l:4},'Enam belas menit','Informasinya 4, batasnya 0,25. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('n','Banyaknya menit n',['1','4','16'],0)+range('l','Rata-rata sebenarnya λ',1,9,4,' pesan',1),({n,l})=>{
  const N=[1,4,16][n],f=t=>N*(l*Math.log(t/l)-(t-l)),X=skala(0,12,40,300),Y=skala(-4,0,168,20),pos=t=>f(t)>=-4
  const akar=(p,q)=>{for(let i=0;i<60;i++){const c=(p+q)/2;if(pos(c)===pos(p))p=c;else q=c}return pos(p)?p:q},k=akar(1e-9,l),r=pos(12)?12:akar(l,12)
  const isi=[-4,-2,0].map(v=>garis(36,Y(v),300,Y(v),'stroke="var(--line)"')+teks(32,Y(v)+5,number(v),kanan+' font-size="13"')).join('')+garis(40,168,300,168,'stroke="var(--ink)"')+[0,2,4,6,8,10,12].map(v=>garis(X(v),168,X(v),173,'stroke="var(--ink)"')+teks(Math.min(X(v),302),188,number(v),tengah+' font-size="13"')).join('')+garis(X(l),20,X(l),168,PUTUS)+kurva(f,X,Y,k,r,undefined,200)+titik(X(l),Y(0))+teks(170,205,'λ yang dicoba, calon nilai',tengah+' font-size="13" class="q"')
  return [hint(`Kurva: log likelihood dikurangi nilai tertingginya, jadi tinggi puncaknya 0. Letak puncaknya di λ = ${l}, karena data contoh dipilih supaya rata-ratanya tepat ${l}. Ini bukan hasil undian. Garis putus-putus: λ yang sebenarnya.`)+svg(312,209,isi,`Log likelihood Poisson untuk ${N} menit dengan rata-rata ${l}.`)
    +metrics(['Informasi',pecahan(N,l),'n/λ'],['Batas ragam',bulatkan(l/N,4),'λ/n'],['Ragam rata-rata sampel',bulatkan(l/N,4),'tepat di batas']),
    `Turunan kedua di puncak kurva ini −${pecahan(N,l)}. Informasinya ${pecahan(N,l)}. ${n?`Dibanding satu menit, informasinya ${N} kali lipat dan batasnya dibagi ${N}.`:'Setiap menit tambahan membawa informasi yang sama besar.'} λ yang lebih besar membuat puncaknya lebih lebar.`]
}])
define('maksLab','7.3',0,'maks-lawan-batas','Ragam di bawah “batas”','Ubah banyaknya waktu tunggu yang dicatat.',[
  [{n:5},'Lima kali menunggu','Rumus batasnya memberi 20. Padahal dua penaksir tak bias ini ragamnya lebih kecil.','Kurangi menjadi 1 kali'],
  [{n:1},'Satu kali menunggu','Keduanya sama, yaitu dua kali waktu tunggu. Ragamnya sekitar 33,3, masih di bawah 100.','Tambah menjadi 20 kali'],
  [{n:20},'Dua puluh kali menunggu','Ragam yang memakai waktu terlama jauh lebih kecil. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('n','Banyaknya waktu tunggu n',1,20,5,' kali'),({n})=>{
  const b=100/n,u=100/(3*n),v=100/(n*(n+2)),m=rapih(b),X=skala(0,m,14,286),bar=(y,w,t,o)=>teks(14,y,t,'font-size="13"')+kotak(14,y+7,Math.max(X(w)-14,1),20,o)
  const isi=bar(16,b,'rumus batas θ²/n (tidak berlaku)','fill="none" stroke="var(--contrast)" stroke-width="2" stroke-dasharray="5 4"')+bar(62,u,'2 × rata-rata waktu tunggu',UNGU)+bar(108,v,'(n + 1)/n × waktu terlama',EMAS)+garis(14,146,286,146,'stroke="var(--ink)"')+[0,m/2,m].map(t=>garis(X(t),146,X(t),151,'stroke="var(--ink)"')+teks(X(t),167,number(t),(t===m?kanan:tengah)+' font-size="13"')).join('')+teks(150,185,'ragam, menit²',tengah+' font-size="13" class="q"')
  return [hint('Jarak antarbus yang sebenarnya 10 menit. Kedua penaksir ini tak bias. Skala mendatarnya berubah kalau n diganti.')+svg(300,190,isi,`Rumus batas ${kata(b)}, ragam dua kali rata-rata ${kata(u)}, ragam dari waktu terlama ${kata(v)}.`)
    +metrics(['Rumus batas',bulatkan(b,3),'menit²'],['Dari rata-rata',bulatkan(u,3),'menit²'],['Dari waktu terlama',bulatkan(v,3),'menit²']),
    n===1?'Dengan satu waktu tunggu, rata-rata dan waktu terlama adalah angka yang sama.':`Kedua ragam lebih kecil daripada rumus batasnya. Jadi rumus itu tidak berlaku di sini. Ragam dari waktu terlama hanya 1/${n+2} dari rumus batas.`]
}])
// §7.3 bagian 3: Rao–Blackwell, penaksir nol, dan kelengkapan. Semua nilai eksak.
define('raoLab','7.3',0,'tiga-lampu','Ganti dengan rata-rata kelompok','Ubah banyaknya lampu yang menyala, atau peluangnya.',[
  [{t:2,p:.7},'Dua lampu menyala','Ada tiga susunan. Penaksir malas menjawab 1, 1, dan 0. Rata-ratanya 2/3.','Lihat kalau hanya satu yang menyala'],
  [{t:1,p:.7},'Satu lampu menyala','Jawabannya 1, 0, dan 0. Rata-ratanya 1/3.','Lihat kalau semua menyala'],
  [{t:3,p:.7},'Semua menyala','Hanya ada satu susunan, jadi tidak ada yang dirata-ratakan. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('t','Hasil yang dilihat: lampu menyala',0,3,2,' lampu',1)+range('p','Peluang menyala p',.1,.9,.7,'',.1),({t,p})=>{
  const S=[[1,1,1],[1,1,0],[1,0,1],[0,1,1],[1,0,0],[0,1,0],[0,0,1],[0,0,0]].filter(s=>sum(s)===t),v=p*(1-p),y=i=>48+i*40
  const isi=teks(70,18,'lampu 1, 2, 3',tengah+' font-size="13"')+teks(232,18,'jawaban lampu 1',tengah+' font-size="13"')+S.map((s,i)=>s.map((a,j)=>`<circle cx="${34+j*36}" cy="${y(i)}" r="13" ${a?EMAS:'fill="#fff" stroke="var(--edge)" stroke-width="1.5"'}/>`+(a?teks(34+j*36,y(i)+5,'✓',tengah+' font-size="13"'):teks(34+j*36,y(i)+5,'–',tengah+' font-size="13"'))).join('')+garis(134,y(i),206,y(i),'stroke="var(--edge)" stroke-dasharray="3 4"')+teks(232,y(i)+6,s[0],tengah+' font-size="17" font-weight="700"')).join('')
  return [hint('Setiap baris satu susunan dengan jumlah yang sama. ✓ berarti menyala. Di dalam satu kelompok, semua susunan sama mungkin.')+svg(300,160,isi,`${S.length} susunan dengan ${t} lampu menyala.`)
    +metrics(['Jawaban baru',pecahan(t,3),`rata-rata ${S.length} jawaban`],['Ragam lampu pertama',bulatkan(v,4),`p(1 − p), p = ${number(p)}`],['Ragam jawaban baru',bulatkan(v/3,4),'p(1 − p)/3']),
    `Kedua ragam dihitung atas semua hasil yang mungkin dengan p = ${number(p)}. Ragamnya turun menjadi sepertiganya. Jawaban baru t/3 tidak memerlukan p.`]
}])
define('sinusLab','7.3',0,'jarum-detik','Tambahkan jarum detik','Ubah pengali b dan waktu palang ditutup.',[
  [{b:0,s:0},'Tanpa tambahan','Ragamnya 1/12, sekitar 0,0833, kapan pun palang ditutup.','Pakai b = 0,15 menit'],
  [{b:.15,s:0},'Sedikit tambahan','Di θ = 0 ragamnya turun menjadi sekitar 0,0468. Jadi X − ½ bukan yang terbaik.','Pindahkan waktu palang ke θ = 0,5'],
  [{b:.15,s:.5},'Palang ditutup di tengah menit','Di sini tambahan yang sama memperburuk: sekitar 0,1423. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('b','Pengali posisi jarum b',-.5,.5,0,' menit',.05)+range('s','Waktu palang ditutup θ',0,1,0,' menit',.05),({b,s})=>{
  const f=t=>1/12+b*b/2-b*Math.cos(2*Math.PI*t)/Math.PI,m=rapih(Math.max(f(0),f(.5),.1)),{X,Y,latar,sumbu}=bidang(0,1,m,{tx:[0,.25,.5,.75,1],ty:[0,m/2,m],lab:'waktu palang ditutup θ, menit',h:208,kiri:48,puncak:16}),v=f(s),d=v-1/12
  const isi=latar+garis(X(0),Y(1/12),X(1),Y(1/12),PUTUS)+kurva(f,X,Y,0,1,undefined,160)+sumbu+tanda(X(s),Y(v))
  return [hint(`Garis putus-putus: ragam X − ½. Kurva: ragam X − ½ + b sin(2πX). Bulatan kuning: θ pilihanmu. Kalau θ ditambah 1, polanya berulang.${b===0?' Sekarang b = 0, jadi kedua garis berimpit.':''}`)+svg(312,208,isi,`Ragam penaksir untuk θ antara 0 dan 1 kalau pengali jarum ${number(b)} menit.`)
    +metrics(['Rata-rata penaksir',bulatkan(s,2),'sama dengan θ'],['Ragam sekarang',bulatkan(v,4),'menit²'],['Ragam X − ½','≈ 0,0833','menit²']),
    Math.abs(b)<1e-9?'b = 0, jadi penaksirnya masih X − ½.':Math.abs(d)<1e-9?'Ragamnya sama dengan semula.':d<0?'Di θ ini ragamnya lebih kecil. Satu θ seperti ini sudah cukup untuk menunjukkan X − ½ bukan yang terbaik.':'Di θ ini ragamnya lebih besar. Tambahan ini tidak menang untuk semua θ.']
}])
define('satuLab','7.3',0,'tepat-satu-benar','Dari 0 dan 1 menjadi taksiran','Ubah banyaknya orang atau peluang benar per soal.',[
  [{n:0,p:.5},'Dua orang, tiga soal','Peluang benar per soal 0,5. Peluang tepat satu benar dari tiga soal 0,375. Rata-rata taksiran terbaik untuk peluang tepat satu benar juga tepat 0,375.','Ubah peluang per soal ke 0,2'],
  [{n:0,p:.2},'Soal yang lebih sulit','Peluang benar per soal turun dari 0,5 ke 0,2. Soal yang benar bisa yang mana saja dari 3, peluang soal itu benar 0,2, dan dua lainnya harus salah, 0,8². Jadi peluang tepat satu benar 3 × 0,2 × 0,8² = 0,384. Ia naik sedikit dari 0,375, karena peluang dua lainnya salah membesar dari 0,25 ke 0,64. Taksirannya tetap tak bias.','Tambah menjadi delapan orang'],
  [{n:2,p:.2},'Delapan orang','Ada 24 jawaban. Peluang per soal tetap 0,2, jadi rata-rata taksirannya tetap 0,384. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('n','Banyaknya orang n',['2','4','8'],0)+range('p','Peluang benar per soal θ',.1,.9,.5,'',.1),({n,p})=>{
  const N=[2,4,8][n],k=3,M=k*N,phi=seq(M+1,t=>k*pilih(k*(N-1),t-1)/pilih(M,t)),P=seq(M+1,t=>bino(M,p,t)),e=sum(P.map((q,t)=>q*phi[t])),g=k*p*(1-p)**2,e2=sum(P.map((q,t)=>q*k*(t/M)*(1-t/M)**2)),top=phi.indexOf(Math.max(...phi))
  return [hint('Setiap orang menjawab 3 soal. Batang: taksiran φ(t) kalau seluruhnya ada t jawaban benar. Batangnya tidak berubah kalau θ diubah. Yang berubah adalah peluang setiap t, jadi bobot rata-ratanya.')+petaBatang(phi,0,{lab:'t, banyaknya jawaban benar',alt:`Taksiran terbaik untuk t dari 0 sampai ${M}. Tertinggi di t = ${top}.`,puncakY:.6})
    +metrics(['Peluang yang dicari',bulatkan(g,4),'tepat satu benar dari 3 soal'],['Rata-rata φ(T)',bulatkan(e,4),'tak bias'],['Rata-rata MLE',bulatkan(e2,4),'masukkan t/(3n)']),
    `Kalau t/(3n) langsung dimasukkan ke rumus peluangnya, hasilnya MLE. Rata-ratanya ${kata(e2/g,3)} kali peluang yang dicari. Rata-rata φ(T) selalu tepat, untuk θ mana pun.`]
}])
// §7.3 bagian 4: kerugian, risiko, dan kerugian harapan posterior. Semua nilai dihitung, tanpa undian.
const RUGI=[['Mutlak',(a,t)=>Math.abs(a-t),'kg'],['Kuadrat',(a,t)=>(a-t)**2,'kg²'],['Tidak setangkup',(a,t)=>(a<t?1:10)*(a-t)**2,'kg²'],['Relatif',(a,t)=>(a-t)**2/(Math.abs(t)+1),'']]
define('rugiLab','7.3',0,'tali-panjat','Seberapa mahal kesalahannya?','Ubah taksiran dan jenis kerugiannya.',[
  [{a:55,k:1},'Terlalu tinggi 5 kg','Kerugian kuadratnya 25. Kalau taksirannya 45, kerugiannya juga 25.','Hukum taksiran yang terlalu tinggi'],
  [{a:55,k:2},'Sepuluh kali lebih mahal','Sekarang kerugiannya 250, karena taksirannya di atas 50.','Turunkan taksiran ke 45 kg'],
  [{a:45,k:2},'Terlalu rendah 5 kg','Kerugiannya kembali 25. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('a','Taksiran kekuatan tali',40,60,55,' kg',1)+pick('k','Jenis kerugian',RUGI.map(r=>r[0]),1),({a,k})=>{
  const [nama,L,sat]=RUGI[k],f=x=>L(x,50),m=rapih(Math.max(f(40),f(60))),{X,Y,latar,sumbu}=bidang(39,61,m,{tx:[40,45,50,55,60],ty:[0,m/2,m],lab:'taksiran a, kg',h:204,kiri:50,puncak:16}),lain=100-a
  const isi=latar+garis(X(50),16,X(50),Y(0),PUTUS)+kurva(f,X,Y,40,50,undefined,80)+kurva(f,X,Y,50,60,undefined,80)+sumbu+tanda(X(a),Y(f(a)))
  return [hint('Garis putus-putus: kekuatan yang sebenarnya, 50 kg. Skala tegaknya berubah kalau jenis kerugiannya diganti.')+svg(312,204,isi,`Kerugian ${nama.toLowerCase()} untuk taksiran dari 40 sampai 60 kg.`)
    +metrics(['Meleset',number(Math.abs(a-50)),a===50?'kg':a>50?'kg, terlalu tinggi':'kg, terlalu rendah'],['Kerugian',bulatkan(f(a),3),sat||'kuadrat dibagi 51'],[`Kalau taksirannya ${number(lain)}`,bulatkan(f(lain),3),sat||'kuadrat dibagi 51']),
    a===50?'Taksirannya tepat, jadi semua jenis kerugian memberi 0.':k===2?(a>50?`Kerugian ini sama dengan menaksir ${kata((a-50)*Math.sqrt(10),1)} kg terlalu rendah.`:`Kalau melesetnya ${number(50-a)} kg ke atas, kerugiannya sepuluh kali lipat.`):k===0?'Setiap tambahan 1 kg kesalahan menambah kerugian 1.':k===1?'Kesalahan dua kali lebih besar merugikan empat kali lebih banyak.':'Kuadrat kesalahannya dibagi |50| + 1 = 51. Untuk tali yang lebih kuat, kesalahan yang sama dihitung lebih ringan.']
}])
// Digamma lewat rekursi dan deret asimtotik.
const digamma=x=>{let s=0;while(x<12){s-=1/x;x++}const y=1/(x*x);return s+Math.log(x)-.5/x-y*(1/12-y*(1/120-y*(1/252-y*(1/240-y/132))))}
define('skalaLab','7.3',0,'pembagi-mana','Cari pembagi terbaik','Ganti pembagi, jenis kerugian, atau banyaknya data.',[
  [{d:0,k:0,n:5},'Dibagi n − 1','Untuk 5 data, risiko kuadrat S² adalah 0,5 kali σ⁴.','Bagi dengan n + 1'],
  [{d:2,k:0,n:5},'Dibagi n + 1','Risikonya sekitar 0,333 kali σ⁴. Ini titik terendah kurvanya.','Ganti ke kerugian Stein'],
  [{d:2,k:1,n:5},'Kerugian yang lain','Dengan kerugian Stein, titik terendahnya pindah ke n − 1. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('d','Jumlah kuadrat dibagi',['n − 1','n','n + 1','n + 3'],0)+pick('k','Jenis kerugian',['Kuadrat','Stein'],0)+range('n','Banyaknya data n',3,20,5),({d,k,n})=>{
  const D=n-1+[0,1,2,4][d],b=(n-1)/D,c=-1-(digamma((n-1)/2)+Math.log(2/(n-1))),f=k?b=>b-Math.log(b)+c:b=>2*b*b/(n-1)+(b-1)**2,bt=k?1:(n-1)/(n+1),m=rapih(Math.max(f(.3),f(1.7))),{X,Y,latar,sumbu}=bidang(.3,1.7,m,{tx:[.4,.7,1,1.3,1.6],ty:[0,m/2,m],lab:'pengali b untuk S²',h:208,kiri:46,puncak:16}),nama=['n − 1','n','n + 1','n + 3'][d]
  const isi=latar+garis(X(bt),Y(f(bt)),X(bt),Y(0),PUTUS)+kurva(f,X,Y,.3,1.7,undefined,160)+sumbu+tanda(X(b),Y(f(b)))
  return [hint(`${k?`Kurva: risiko Stein untuk setiap pengali b, tanpa satuan. Untuk ${n} data normal, rata-rata log(S²/σ²) sekitar ${number(-1-c,4)}.`:'Kurva: angka pengali σ⁴ dalam risiko, untuk setiap pengali b. Untuk mendapat risikonya, kalikan dengan σ⁴.'} Garis putus-putus: b terbaik. Bulatan kuning: pilihanmu.`)+svg(312,208,isi,`Risiko menurut pengali b untuk ${n} data. Terkecil di b sekitar ${number(bt,3)}.`)
    +metrics(['Pengali b',pecahan(n-1,D),`(n − 1) dibagi (${nama})`],['Risiko',bulatkan(f(b),4),k?'tanpa satuan':'kali σ⁴'],['Risiko terkecil',bulatkan(f(bt),4),k?'tanpa satuan':'kali σ⁴']),
    Math.abs(b-bt)<1e-9?`Untuk kerugian ${k?'Stein':'kuadrat'}, ini pembagi terbaik.`:`Yang terbaik dibagi ${k?'n − 1':'n + 1'}. Risiko pilihanmu ${kata(f(b)/f(bt),3)} kali risiko terkecil.`]
}])
define('tindakanLab','7.3',0,'pilih-tindakan','Pilih satu angka dari posterior','Geser taksiranmu sedekat mungkin ke titik terendah.',[
  [{y:10,a:1,k:0},'Sepuluh dari sepuluh','Taksiran 1 memberi rata-rata kerugian kuadrat sekitar 0,0128. Itu belum yang terkecil.','Geser ke 0,92'],
  [{y:10,a:.92,k:0},'Dekat titik terendah','Kerugiannya turun menjadi sekitar 0,0059. Titik terendahnya rata-rata posterior, sekitar 0,917.','Pakai kerugian mutlak'],
  [{y:10,a:.92,k:1},'Kerugian mutlak','Titik terendahnya pindah ke median, sekitar 0,939. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('y','Berhasil dari 10 percobaan y',0,10,10,' kali',1)+range('a','Taksiranmu a',0,1,1,'',.01)+pick('k','Jenis kerugian',['Kuadrat','Mutlak','Terlalu tinggi 10×'],0),({y,a,k})=>{
  const A=y+1,C=11-y,n=A+C,mu=A/n,v=A*C/(n*n*(n+1)),I=x=>betaInc(A,C,x)[0],I1=x=>betaInc(A+1,C,x)[0],I2=x=>betaInc(A+2,C,x)[0],m2=A*(A+1)/(n*(n+1)),bw=x=>x*x*I(x)-2*x*mu*I1(x)+m2*I2(x)
  const f=[x=>v+(x-mu)**2,x=>2*(x*I(x)-mu*I1(x))+mu-x,x=>v+(x-mu)**2+9*bw(x)][k]
  let p=0,q=1;for(let i=0;i<200;i++){const c=p+(q-p)/3,d=q-(q-p)/3;if(f(c)<f(d))q=d;else p=c}
  const med=(()=>{let p=0,q=1;for(let i=0;i<60;i++){const c=(p+q)/2;if(I(c)<.5)p=c;else q=c}return (p+q)/2})(),bt=k===0?mu:k===1?med:(p+q)/2,m=rapih(Math.max(f(0),f(1))),{X,Y,latar,sumbu}=bidang(0,1,m,{tx:[0,.2,.4,.6,.8,1],ty:[0,m/2,m],lab:'taksiran a',h:208,kiri:46,puncak:16}),nama=['rata-rata posterior','median posterior','dicari dengan komputer'][k];let D=4;while(D<9&&f(a)!==f(bt)&&f(a).toFixed(D)===f(bt).toFixed(D)&&Math.abs(a-bt)>1e-9)D++
  const isi=latar+garis(X(bt),16,X(bt),Y(0),PUTUS)+kurva(f,X,Y,0,1,undefined,200)+sumbu+tanda(X(a),Y(f(a)))
  return [hint(`Kurva: rata-rata kerugian menurut posterior, untuk setiap taksiran a. Garis putus-putus: taksiran dengan kerugian terkecil.${Math.abs(a-bt)>1e-6&&Math.abs(a-bt)<.02?' Kamu sudah sangat dekat. Kedua angkanya hanya berbeda di desimal belakang.':''}`)+svg(312,208,isi,`Kerugian harapan posterior untuk ${y} dari 10. Terkecil di sekitar ${number(bt,3)}.`)
    +metrics(['Rata-rata kerugian',bulatkan(f(a),D),`kalau a = ${number(a)}`],['Terkecil',bulatkan(f(bt),D),`di a ${y===5&&k<2?'=':'≈'} ${number(bt,3)}`],['Titik terendah',bulatkan(bt,4),nama]),
    `Posteriornya beta(${A}, ${C}). MLE‑nya ${number(y/10)}. ${k===2?'Karena taksiran yang terlalu tinggi lebih mahal, titik terendahnya lebih kecil daripada rata-rata posterior.':y===5?'Posteriornya setangkup, jadi rata-rata dan mediannya sama-sama 0,5.':`Rata-rata posterior ${kata(mu,4)}, median ${kata(med,4)}.`}`]
}])
// §7.5: EM di dua bukit, metode momen yang dirapikan, bias taksiran Bayes, dan delapan toko. Semua dihitung langsung, tanpa undian.
const KANTONG=[-6,-5,0,1,5,6,7]
const dariB=(x,t)=>1/(1+Math.exp(-(t*x-t*t/2)/4))
const langkahEM=t=>{const w=KANTONG.map(x=>dariB(x,t));return sum(w.map((v,i)=>v*KANTONG[i]))/sum(w)}
const tinggiMesin=t=>sum(KANTONG.map(x=>Math.log(.5*Math.exp(-x*x/8)+.5*Math.exp(-((x-t)**2)/8))))
const PUNCAK=(()=>{let t=6;for(let i=0;i<200;i++)t=langkahEM(t);return t})()
define('mendakiLab','7.5',0,'mendaki','Mendaki dalam kabut','Pilih tempat mulai, lalu tentukan berapa langkah EM yang diambil.',[
  [{a:-1,r:0},'Mulai dari −1 gram','Tebakan awalnya −1 gram, dekat dasar lembah. Puncak tertinggi ada di sekitar 5,90.','Ambil satu langkah EM'],
  [{a:-1,r:1},'Satu langkah','Tebakannya pindah ke sekitar −1,79 gram. Tempat itu lebih tinggi.','Teruskan sampai 12 langkah'],
  [{a:-1,r:12},'Dekat puncak yang rendah','Setelah 12 langkah, tebakannya sekitar −5,42 gram. Itu sangat dekat dengan puncak bukit kiri. Langkah berikutnya hampir tidak mengubahnya.','Mulai dari 1 gram, 12 langkah'],
  [{a:1,r:12},'Tempat mulai yang lain','Dari 1 gram, 12 langkah membawanya ke sekitar 5,90 gram, sangat dekat dengan puncak tertinggi. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('a','Tebakan awal θ',-8,8,-1,' gram',1)+range('r','Banyaknya langkah EM',0,12,0,' langkah',1),({a,r})=>{
  const J=[a];for(let i=0;i<r;i++)J.push(langkahEM(J.at(-1)))
  const t=J.at(-1),m=tinggiMesin(PUNCAK),f=v=>tinggiMesin(v)-m,g=Math.max(0,-f(t)),{X,Y,latar,sumbu}=bidang(-8,8,0,{min:-10,tx:[-8,-4,0,4,8],ty:[0,-5,-10],lab:'tebakan θ, gram',h:210,kiri:38,puncak:14})
  const dasar=garis(38,Y(-10),300,Y(-10),'stroke="var(--ink)"')
  const isi=latar+dasar+sumbu.replace(/^<line[^>]*>/,'')+kurva(f,X,Y,-8,8,undefined,240)+J.slice(0,-1).map(v=>titik(X(v),Y(f(v)),true,'var(--accent)',3.2)).join('')+tanda(X(t),Y(f(t)))
  const naik=r?tinggiMesin(t)-tinggiMesin(J.at(-2)):0,diam=r>0&&Math.abs(t-J.at(-2))<5e-4
  return [hint('Kurva: log likelihood untuk setiap θ, dikurangi nilainya di puncak tertinggi. Jadi puncak itu di angka 0, dan −5 berarti 5 lebih rendah. Bulatan kuning: tebakan sekarang. Titik ungu: tebakan sebelumnya. Titik yang berdekatan bisa bertumpuk. EM sendiri tidak melihat kurva ini.')+svg(312,210,isi,`Log likelihood dengan dua bukit. Tebakan sekarang ${kata(t,2)} gram setelah ${r} langkah.`)
    +metrics(['Tebakan sekarang',r?bulatkan(t,2):number(a),'gram'],['Di bawah puncak tertinggi',g<5e-5?'< 0,0001':bulatkan(g,g<.01?4:2),'satuan log likelihood'],['Puncak tertinggi',bulatkan(PUNCAK,2),'gram']),
    r===0?'Belum ada langkah. Geser banyaknya langkah untuk mulai mendaki.':diam?(t<0?'Langkah terakhir sudah sangat kecil. Tebakannya sangat dekat dengan puncak kiri, yang sekitar 5,98 lebih rendah daripada puncak kanan.':'Langkah terakhir sudah sangat kecil. Tebakannya sangat dekat dengan puncak kanan, yang tertinggi.'):`Langkah terakhir menaikkan log likelihood ${naik<5e-5?'kurang dari 0,0001':kata(naik,naik<.01?4:2)}. Langkah EM tidak pernah menurunkannya.`]
}])
define('momenBusLab','7.5',0,'rapikan-momen','Rapikan taksiran momen','Ubah waktu tunggu yang terlama. Empat yang lain tetap 1, 2, 3, dan 4 menit.',[
  [{y:15},'Kamu pernah menunggu 15 menit','Dua kali rata-rata memberi 10 menit. Itu tidak mungkin, karena jarak antarbus paling sedikit 15 menit.','Ganti yang terlama menjadi 6 menit'],
  [{y:6},'Terlama 6 menit','Dua kali rata-rata memberi 6,4 menit, jadi kali ini masih mungkin. Setelah dirapikan, 7,2 menit. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('y','Waktu tunggu terlama',5,20,15,' menit',1),({y})=>{
  const m=2*(10+y)/5,k=1.2*y,X=skala(0,25,20,300),d=118,bad=m<y-1e-9
  const isi=kotak(X(0),34,X(y)-X(0),d-34,'fill="var(--selected)"')+garis(20,d,300,d,'stroke="var(--ink)"')+[0,5,10,15,20,25].map(v=>garis(X(v),d,X(v),d+5,'stroke="var(--ink)"')+teks(Math.min(X(v),294),d+20,number(v),tengah+' font-size="13"')).join('')
    +[1,2,3,4,y].map(v=>titik(X(v),d-12,true,'var(--accent)',4.5)).join('')+teks(20,22,'θ tidak mungkin di daerah ungu','font-size="13"')
    +garis(X(m),58,X(m),d-24,'stroke="var(--contrast)" stroke-width="2.4" stroke-dasharray="5 3"')+teks(X(m),52,'2x̄',tengah+' font-size="13" class="k"')
    +garis(X(k),84,X(k),d-2,'stroke="var(--accent)" stroke-width="3"')+teks(Math.min(X(k)+5,254),80,'dirapikan','font-size="13" class="a"')+teks(160,d+40,'menit',tengah+' font-size="13" class="q"')
  return [hint('Titik: lima waktu tunggu. Daerah ungu: jarak antarbus yang lebih pendek daripada waktu tunggu terlama. Garis putus-putus: dua kali rata-rata. Garis penuh: setelah dirapikan.')+svg(312,164,isi,`Waktu tunggu terlama ${y} menit. Dua kali rata-rata ${number(m)} menit, setelah dirapikan ${number(k)} menit.`)
    +metrics(['Dua kali rata-rata',number(m),bad?'menit, mustahil':'menit, masih mungkin'],['Setelah dirapikan',number(k),`6/5 × ${y} menit`],['Terlama',number(y),'menit']),
    bad?`Jarak antarbus tidak mungkin ${number(m)} menit, karena kamu pernah menunggu ${y} menit.`:`Dua kali rata-rata ${Math.abs(m-k)<1e-9?'kebetulan sama dengan hasil yang dirapikan':'tidak melanggar apa pun di sini'}. Aturannya tetap bisa memberi hasil mustahil pada data lain.`]
}])
define('biasBayesLab','7.5',0,'bayes-dan-bias','Bisakah taksiran Bayes tak bias?','Ubah peluang tumbuh yang sebenarnya dan banyaknya benih.',[
  [{p:.4,n:0},'Peluang sebenarnya 0,4','Kalau 5 benih ditanam berulang-ulang, rata-rata taksiran Bayes sekitar 0,667. Jauh di atas 0,4.','Tanam 50 benih'],
  [{p:.4,n:1},'Benih lebih banyak','Rata-ratanya turun menjadi sekitar 0,467. Biasnya mengecil, tetapi belum nol.','Ganti peluang sebenarnya menjadi 0,8'],
  [{p:.8,n:1},'Tempat biasnya nol','Di 0,8 kedua garis berpotongan. Hanya di sana biasnya nol. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('p','Peluang tumbuh sebenarnya p',0,1,.4,'',.05)+pick('n','Benih yang ditanam',['5','50','500'],0),({p,n})=>{
  const N=[5,50,500][n],f=v=>(N*v+8)/(N+10),e=f(p),b=nol(e-p),{X,Y,latar,sumbu}=bidang(0,1,1,{tx:[0,.2,.4,.6,.8,1],ty:[0,.5,1],lab:'p yang sebenarnya',h:210,kiri:38,puncak:12})
  const isi=latar+sumbu+garis(X(0),Y(0),X(1),Y(1),'stroke="var(--contrast)" stroke-width="2.2" stroke-dasharray="7 4"')+kurva(f,X,Y,0,1,undefined,2)+(b?garis(X(p),Y(p),X(p),Y(e),'stroke="var(--ink)" stroke-dasharray="2 3"'):'')+titik(X(p),Y(p),false,'var(--contrast)',4.5)+(b?tanda(X(p),Y(e)):`<circle cx="${X(p).toFixed(1)}" cy="${Y(e).toFixed(1)}" r="9" fill="none" stroke="var(--contrast)" stroke-width="2"/>`)
  return [hint(`Garis penuh: rata-rata taksiran Bayes kalau percobaan diulang terus. Garis putus-putus: letaknya kalau tak bias. Kalau garis penuh di atas, biasnya positif. Kalau di bawah, negatif. Jarak tegak kedua garis menunjukkan besar bias, tanpa tandanya.${n===2?' Dengan 500 benih, kedua garis hampir berimpit.':''}${b&&Math.abs(b)<.06?' Kedua bulatan berdekatan atau bertumpuk. Baca biasnya dari angka di bawah.':''}`)+svg(312,210,isi,`Rata-rata taksiran Bayes ${kata(e,4)} untuk p sebenarnya ${number(p)} dan ${N} benih.`)
    +metrics(['Rata-rata taksiran',bulatkan(e,4),`(${number(N)}p + 8)/${number(N+10)}`],['Nilai sebenarnya',number(p),'p'],['Bias',b?bulatkan(b,4):'0',b>0?'terlalu tinggi':b<0?'terlalu rendah':'rata-rata = p']),
    b?`Taksirannya rata-rata terlalu ${b>0?'tinggi':'rendah'} karena ditarik ke 0,8, pusat priornya.`:'Di titik ini biasnya nol. Tak bias meminta biasnya nol untuk setiap p, bukan hanya di satu titik.']
}])
const TOKO=[-2,-1.5,-1,-.5,.5,1,1.5,2]
// Posterior τ² dengan prior rata di (0, ∞). v = 1/(1 + τ²) punya kepadatan sebanding v² e^(−Sv/2) di (0, 1) untuk delapan toko.
const hierarki=S=>{const q=k=>{const n=2000;let s=0;for(let i=0;i<=n;i++){const v=i/n;s+=(i===0||i===n?1:i%2?4:2)*v**k*Math.exp(-S*v/2)}return s/(3*n)};return {kali:1-q(3)/q(2),tau:q(1)/q(2)-1}}
define('tokoLab','7.5',0,'delapan-toko','Seberapa jauh hasil toko ditarik?','Ubah sebaran hasil kedelapan toko dan cara menangani τ².',[
  [{s:1,c:0},'Bayes empiris','Rata-rata kuadrat kedelapan hasil 1,875. Taksiran τ² adalah 0,875, jadi setiap hasil dikalikan sekitar 0,467.','Rapatkan hasil semua toko'],
  [{s:0,c:0},'Hasil yang rapat','Rata-rata kuadratnya kurang dari 1, jadi taksiran τ² adalah 0. Semua toko ditarik sampai 0.','Pakai Bayes hierarkis'],
  [{s:0,c:1},'Bayes hierarkis','Sekarang τ² punya sebaran, bukan satu angka. Setiap hasil dikalikan sekitar 0,331, jadi tidak ditarik habis. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('s','Sebaran hasil toko',['Rapat','Sedang','Lebar'],1)+pick('c','Cara menangani τ²',['Empiris','Hierarkis'],0),({s,c})=>{
  const k=[.5,1,2][s],D=TOKO.map(v=>v*k),R=sum(D.map(v=>v*v))/8,h=hierarki(8*R),tau=c?h.tau:Math.max(0,R-1),q=c?h.kali:tau/(1+tau),X=skala(-4,4,20,292),a=50,z=128
  const isi=teks(20,22,'hasil minggu ini','font-size="13"')+garis(20,a,292,a,'stroke="var(--edge)"')+garis(20,z,292,z,'stroke="var(--ink)"')+[-4,-2,0,2,4].map(v=>garis(X(v),z,X(v),z+5,'stroke="var(--ink)"')+teks(X(v),z+20,number(v),tengah+' font-size="13"')).join('')+D.map(v=>garis(X(v),a,X(v*q),z,'stroke="var(--muted)" stroke-dasharray="2 3"')).join('')+D.map(v=>titik(X(v),a)+titik(X(v*q),z,false,'var(--contrast)',4)).join('')+teks(156,z+40,'taksiran setelah ditarik, juta rupiah',tengah+' font-size="13" class="q"')
  return [hint(`Titik atas: selisih penjualan dari target, satu titik untuk satu toko. Titik bawah: taksiran untuk toko yang sama. Skalanya tetap, jadi penarikannya bisa dibandingkan.${q===0?' Kedelapan titik bawah bertumpuk di 0.':s===0?' Titik bawah bisa bertumpuk. Nilai setiap toko ada di tabel.':''}`)+svg(312,172,isi,`Delapan hasil toko dikalikan ${kata(q,3)}.`)
    +metrics([c?'Rata-rata posterior τ²':'Taksiran τ²',bulatkan(tau,3),'(juta rupiah)²'],['Pengali',bulatkan(q,3),'τ²/(1 + τ²)'.replace(/^/,c?'rata-rata ':'')],['Toko teratas',bulatkan(D[7]*q,2),`juta rupiah, dari ${number(D[7])}`])
    +`<div class="tab rapat daftarToko"><table><caption>Setiap toko, juta rupiah. Taksiran dibulatkan ke dua desimal.</caption><tbody>${[0,4].map(o=>`<tr><th scope="row">Toko</th>${seq(4,i=>`<th scope="col">${o+i+1}</th>`).join('')}</tr><tr><th scope="row">Hasil</th>${seq(4,i=>`<td>${number(D[o+i])}</td>`).join('')}</tr><tr><th scope="row">Taksiran</th>${seq(4,i=>`<td>${q?number(D[o+i]*q,2):0}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
    c?`Yang dirata-ratakan pengalinya, bukan τ². Kalau rata-rata τ² dimasukkan ke τ²/(1 + τ²), hasilnya ${kata(tau/(1+tau),3)}, bukan ${kata(q,3)}.`:q===0?`Rata-rata kuadratnya ${kata(R,3)}, kurang dari 1. Naik turun sebesar itu bisa dijelaskan oleh kebetulan saja. Itu belum membuktikan semua toko sama.`:`Rata-rata kuadratnya ${number(R)}. Kurangi 1 untuk naik turun kebetulan. Sisanya ${number(tau)}.`]
}])
// Baris ringkas di atas pengatur ditulis learn.js sebagai "nama = nilai". Kalau nilainya hampiran atau batas, tanda samanya dibuang.
const rapikanStatus=new MutationObserver(M=>{for(const e of new Set(M.map(m=>m.target.nodeType===1?m.target:m.target.parentElement))){if(!e?.classList.contains('peek'))continue;const a=e.textContent,b=a.replace(/ = ([≈<>])/g,' $1');if(a!==b)e.textContent=b}})
if($('main'))rapikanStatus.observe($('main'),{childList:true,subtree:true})
init()
