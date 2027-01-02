'use strict'
// Alat gambar dan angka yang dipakai semua kegiatan Bab 8.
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
const rapih=v=>{const p=10**Math.floor(Math.log10(v));return p*[1,2,3,4,6,8,10].find(k=>k*p>=v*(1-1e-12))}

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
// Peluang p dengan sisa q = 1 − p yang dihitung terpisah. Peluang yang hanya hampir 1 tidak pernah ditulis 1, dan 0,5 yang tepat tetap 0,5.
const pasti=(p,q,d=4)=>q===0?'1':q<.5*10**-d?kira(p,q,d):bulatTepat(p,d)
// Angka di dalam kalimat: "sekitar" kalau dibulatkan.
const kata=(x,d=2)=>bulatkan(x,d).replace('≈ ','sekitar ')
// Lintasan yang boleh keluar dari gambar. Bagian di luar lo..hi tidak digambar. Mengembalikan [gambar, banyak titik di luar].
const lintasan=(M,X,Y,lo,hi,o)=>{let d='',pena=false,luar=0;M.forEach((m,i)=>{if(m<lo||m>hi){luar++;pena=false;return}d+=(pena?'L':'M')+X(i+1).toFixed(1)+' '+Y(m).toFixed(1);pena=true});return [`<path d="${d}" fill="none" stroke-linejoin="round" ${o}/>`,luar]}
// Rata-rata berjalan: rata-rata dari 1, 2, 3, ... data pertama.
const berjalan=D=>{let s=0;return D.map((x,i)=>(s+=x)/(i+1))}
// Sampul Bab 8: menerima atau mengembalikan satu kiriman lampu. Semua angka dihitung dari model binomial, tanpa undian.
labs.kiriman=root=>{
  root.innerHTML='<div class="kicker"></div><div class="layar"></div><div class="ket" role="status" aria-atomic="true"></div><div class="btns"><button type="button" class="go"></button><button type="button"></button></div>'
  const N=20,BAIK=.03,BURUK=.15,[kiri,lain]=$$('button',root)
  // Aturan A (0): kembalikan kalau cacat ≥ 2. Aturan B (1): kembalikan kalau cacat ≥ 1. Keduanya hanya berbeda pada hasil 1 cacat.
  const sampai=(p,k)=>sum(seq(k+1,i=>binom(N,p,i))),SALAH=[1,0].map(k=>[1-sampai(BAIK,k),sampai(BURUK,k)]),NAMA=['A','B'],BATAS=['2 cacat atau lebih','1 cacat atau lebih']
  // tahap 0: satu hasil. 1: akibat keputusan. 2: dua calon aturan. 3: seberapa sering aturan itu salah.
  let tahap=0,pilih=0
  const KEADAAN=[[0,0],[1,0],[1,1],[2,0],[2,1],[3,0],[3,1]]
  const kotakIsi=(judul,isi,ok)=>`<div class="${ok===null?'':ok?'benar':'salah'}"><small>${judul}</small><b>${isi}</b></div>`
  const dua=(a,b)=>`<div class="duaTebak">${a}${b}</div>`,per100=v=>`≈ ${number(100*v,0)} dari 100`
  const isi=(t,p)=>t===0?dua(kotakIsi('Kiriman yang baik','3% cacat',null),kotakIsi('Kiriman yang buruk','15% cacat',null))+'<small>Hanya ada dua macam kiriman. Kamu tidak tahu mana yang datang pagi ini.</small>'
    :t===1?dua(kotakIsi('Kalau kirimannya baik',p?'✕ Pemasok rugi':'✓ Tepat',!p),kotakIsi('Kalau kirimannya buruk',p?'✓ Tepat':'✕ Pembeli rugi',!!p))+`<small>Sampelnya tidak bisa memastikan. Hasil “1 cacat” muncul pada sekitar ${number(100*binom(N,BAIK,1),0)} dari 100 kiriman baik dan ${number(100*binom(N,BURUK,1),0)} dari 100 kiriman buruk.</small>`
    :t===2?`<small>Pilihanmu baru menjawab satu hasil, yaitu 1 cacat. Sebuah aturan harus menjawab semua hasil. Anggap 0 cacat selalu diterima, dan 2 cacat atau lebih selalu dikembalikan. Tinggal dua calon aturan. Pilihanmu cocok dengan <b class="sebaris">aturan ${NAMA[p]}</b>.</small>`
    :dua(kotakIsi('Kiriman baik dikembalikan',per100(SALAH[p][0]),false),kotakIsi('Kiriman buruk diterima',per100(SALAH[p][1]),false))+`<small>Rata-rata menurut model. Yang kiri dari 100 kiriman baik, yang kanan dari 100 kiriman buruk. ${p?'Aturan B jarang meloloskan kiriman buruk, tetapi sering mengembalikan kiriman baik.':'Aturan A lebih jarang mengembalikan kiriman baik, tetapi lebih sering meloloskan kiriman buruk.'}</small>`
  const lampu=()=>seq(N,i=>{const x=24+(i%10)*28.6,y=46+Math.floor(i/10)*46,rusak=i===13
    return `<circle cx="${x.toFixed(1)}" cy="${y}" r="10" fill="${rusak?'#fff':'var(--gold)'}" stroke="var(--contrast)" stroke-width="2"/>`+kotak(x-4.5,y+11,9,7,'fill="var(--muted)"')+(rusak?garis(x-5,y-5,x+5,y+5,'stroke="var(--contrast)" stroke-width="2.5"')+garis(x-5,y+5,x+5,y-5,'stroke="var(--contrast)" stroke-width="2.5"'):'')}).join('')
  const duaAturan=p=>{const K=[['0 cacat',58,72],['1 cacat',134,82],['2 sampai 20',220,82]]
    return K.map(([n,x,w])=>teks(x+w/2,26,n,tengah+' font-size="14"')).join('')+[0,1].map(r=>{const y=40+r*50
      return teks(4,y+25,NAMA[r],'font-size="18" font-weight="700"')+(r===p?teks(20,y+24,'kamu','font-size="12"'):'')+K.map(([,x,w],k)=>{const kembali=k===2||(k===1&&r===1)
        return kotak(x,y,w,38,kembali?EMAS:UNGU)+teks(x+w/2,y+24,kembali?'kembalikan':'terima',tengah+' font-size="14"')}).join('')}).join('')}
  const batangDua=p=>{const X=v=>12+v*2.82
    return [[SALAH[p][0],'Dari 100 kiriman baik'],[1-SALAH[p][1],'Dari 100 kiriman buruk']].map(([k,nama],i)=>{const y=34+i*56,a=100*(1-k)
      return teks(12,y-8,nama,'font-size="14" font-weight="700"')+kotak(X(0),y,X(a)-X(0),24,UNGU)+kotak(X(a),y,X(100)-X(a),24,EMAS)})
      .join('')+kotak(12,130,12,12,UNGU)+teks(29,141,'diterima','font-size="14"')+kotak(120,130,12,12,EMAS)+teks(137,141,'dikembalikan','font-size="14"')}
  function show(){
    $('.kicker',root).innerHTML=tahap===0?'20 lampu diuji<br>1 cacat':tahap===1?`Keputusanmu:<br>${pilih?'kembalikan':'terima'}`:tahap===2?'Dua calon aturan,<br>beda hanya pada 1 cacat':`Aturan ${NAMA[pilih]}: kembalikan<br>kalau ada ${BATAS[pilih]}`
    $('.layar',root).innerHTML=svg(306,150,tahap<2?lampu():tahap===2?duaAturan(pilih):batangDua(pilih),tahap<2?'Dua puluh lampu yang diuji. Satu di antaranya cacat, ditandai silang.':tahap===2?'Aturan A: terima kalau 0 atau 1 cacat, kembalikan kalau 2 sampai 20 cacat. Aturan B: terima kalau 0 cacat, kembalikan kalau 1 sampai 20 cacat.':`Aturan ${NAMA[pilih]}: rata-rata sekitar ${number(100*SALAH[pilih][0],0)} dari 100 kiriman baik dikembalikan, dan sekitar ${number(100*SALAH[pilih][1],0)} dari 100 kiriman buruk diterima.`)
    // Salinan tersembunyi menahan tinggi keterangan, supaya tombolnya tidak bergeser.
    $('.ket',root).innerHTML='<div class="tumpuk">'+KEADAAN.map(([t,p])=>{const kini=t===tahap&&(t===0||p===pilih);return `<div class="tally3"${kini?'':' aria-hidden="true"'}>${isi(t,p)}</div>`}).join('')+'</div>'
    kiri.textContent=['Terima','Jadikan aturan','Seberapa sering salah?',`Lihat aturan ${NAMA[1-pilih]}`][tahap];lain.textContent=tahap?'Mulai lagi':'Kembalikan';lain.classList.toggle('go',tahap===0)
  }
  kiri.onclick=()=>{if(tahap===0){pilih=0;tahap=1}else if(tahap<3)tahap++;else pilih=1-pilih;show()}
  lain.onclick=()=>{if(tahap===0){pilih=1;tahap=1}else{tahap=0;pilih=0}show()}
  show()
}
// §8.1 Hipotesis, daerah tolak, dan statistik uji. Semua nilai dihitung, tanpa undian.
define('belahLab','8.1',0,'belah-garis','Membelah garis parameter','Ganti pertanyaannya atau geser nilai yang sebenarnya.',[
  [{q:0,t:0},'Apakah rata-ratanya berubah?','Bagian H₀ hanya satu titik, yaitu 0. Nilai yang sebenarnya sekarang 0, jadi H₀ benar.','Geser nilainya ke −1'],
  [{q:0,t:-1},'Meleset sedikit dari nol','Nilainya −1. Walaupun dekat dengan 0, H₀ sudah salah, karena H₀ menyebut tepat 0.','Ganti pertanyaannya'],
  [{q:1,t:-1},'Apakah rata-ratanya turun?','Sekarang H₁ berisi semua nilai di bawah 0. Titik 0 tetap milik H₀.','Kembalikan nilainya ke 0'],
  [{q:1,t:0},'Tepat di batas','Tidak berubah berarti tidak turun. Jadi di titik 0, H₀ benar. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('q','Pertanyaannya',['Berubah?','Turun?','Naik?'],0)+range('t','Rata-rata perubahan yang sebenarnya θ',-10,10,0,' mmHg'),({q,t})=>{
  const H0=[v=>v===0,v=>v>=0,v=>v<=0][q],benar0=H0(t),X=skala(-10,10,22,290),y=64,tebal=(a,b,c)=>garis(X(a),y,X(b),y,`stroke="var(--${c})" stroke-width="9"`)
  const isi=(q===0?tebal(-10,0,'gold')+tebal(0,10,'gold')+titik(X(0),y,true,'var(--accent)',8):tebal(-10,0,q===1?'gold':'accent')+tebal(0,10,q===1?'accent':'gold')+titik(X(0),y,true,'var(--accent)',8))
    +[-10,-5,0,5,10].map(v=>garis(X(v),y+12,X(v),y+17,'stroke="var(--ink)"')+teks(X(v),y+33,number(v),tengah+' font-size="13"')).join('')+teks(156,y+54,'θ, mmHg',tengah+' font-size="13" class="q"')
    +`<path d="M${X(t).toFixed(1)} ${y-11} l-7 -13 h14 z" fill="var(--contrast)"/>`+teks(Math.max(58,Math.min(254,X(t))),y-31,'yang sebenarnya',tengah+' font-size="13"')
  const nama=[['θ = 0','θ ≠ 0'],['θ ≥ 0','θ < 0'],['θ ≤ 0','θ > 0']][q].map(esc)
  return [hint('Yang digambar hanya nilai θ dari −10 sampai 10. Kedua ujungnya masih berlanjut. Segitiga menunjuk nilai yang sebenarnya. Di dunia nyata kamu tidak bisa melihat segitiga itu.')+svg(312,126,isi,`Garis nilai θ dari −10 sampai 10. H₀ berisi ${nama[0].replaceAll('&lt;','kurang dari')}. Nilai yang sebenarnya ${number(t)}.`)+kunci([['H₀: '+nama[0],'var(--accent)'],['H₁: '+nama[1],'var(--gold)']])
    +metrics(['Yang benar',benar0?'H₀':'H₁',benar0?nama[0]:nama[1]],['Nilai θ',number(t),'mmHg']),
    t===0?`Titik 0 milik H₀ di ketiga pertanyaan. ${q?'Tandanya ≥ atau ≤, jadi batasnya ikut masuk.':'Di sini H₀ memang hanya berisi titik itu.'}`:q===0?'Semua nilai selain 0 milik H₁, baik naik maupun turun.':benar0?`Rata-ratanya ${t>0?'naik':'turun'}, jadi jawaban untuk “${q===1?'turun':'naik'}?” adalah tidak. H₀ benar.`:`Rata-ratanya memang ${q===1?'turun':'naik'}, jadi H₁ benar.`]
}])

define('batasLab','8.1',0,'tepat-di-batas','Sampel yang tepat di batas','Ubah nilai pelanggan keempat, tanda di aturannya, atau ringkasannya.',[
  [{d:5,a:0,w:0},'Jelas di atas batas','Nilainya 2, 3, 4, dan 5. Rata-ratanya 3,5, lebih dari 3. H₀ ditolak.','Turunkan nilai keempat menjadi 3'],
  [{d:3,a:0,w:0},'Tepat di batas','Rata-ratanya tepat 3. Karena 3 tidak lebih dari 3, H₀ tidak ditolak.','Ganti tandanya menjadi ≥'],
  [{d:3,a:1,w:0},'Datanya sama, tandanya lain','Aturannya sekarang “3 atau lebih”. Sampelnya sama, tetapi H₀ menjadi ditolak.','Pakai jumlah, bukan rata-rata'],
  [{d:3,a:1,w:1},'Ringkasan lain, aturan sama','Jumlahnya 12, dan batasnya juga menjadi 12. Keputusannya tidak berubah. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('d','Nilai dari pelanggan keempat',1,5,5,' bintang')+pick('a','Tanda di aturannya',['lebih dari','sama atau lebih'],0)+pick('w','Ringkasan datanya',['Rata-rata','Jumlah'],0),({d,a,w})=>{
  const D=[2,3,4,d],J=sum(D),v=w?J:J/4,c=w?12:3,tolak=a?v>=c:v>c,lo=w?4:1,hi=w?20:5,X=skala(lo,hi,20,292),y=66,nm=w?'jumlah':'rata-rata',sg=a?'≥':'>'
  const isi=garis(X(c),y,X(hi),y,'stroke="var(--gold)" stroke-width="9"')+garis(X(lo),y,X(c),y,'stroke="var(--accent)" stroke-width="9"')+titik(X(c),y,!!a,'var(--contrast)',8)
    +(w?[4,8,12,16,20]:[1,2,3,4,5]).map(k=>garis(X(k),y+12,X(k),y+17,'stroke="var(--ink)"')+teks(X(k),y+33,k,tengah+' font-size="13"')).join('')+teks(156,y+54,nm+' keempat nilai',tengah+' font-size="13" class="q"')
    +`<path d="M${X(v).toFixed(1)} ${y-12} l-7 -13 h14 z" fill="var(--contrast)"/>`+teks(X(v),y-32,number(v,2),tengah+' font-size="14" font-weight="700"')
  return [hint(`Aturan: tolak H₀ kalau ${nm} ${esc(sg)} ${c}. Bulatan di batas ${a?'penuh, jadi batasnya ikut ditolak':'kosong, jadi batasnya tidak ikut ditolak'}.`)+svg(312,126,isi,`Nilai ${D.join(', ')}. ${w?'Jumlahnya':'Rata-ratanya'} ${number(v,2)}. Batasnya ${c}.`)+kunci([['tolak H₀','var(--gold)'],['jangan tolak H₀','var(--accent)']])
    +metrics([w?'Jumlah':'Rata-rata',number(v,2),`dari 2, 3, 4, ${d}`],['Keputusan',tolak?'Tolak H₀':'Jangan tolak',`batas ${c}`]),
    v===c?`${w?'Jumlahnya':'Rata-ratanya'} tepat di batas. Di sinilah tanda ${esc('>')} dan ≥ memberi keputusan yang berbeda.`:`${w?'Jumlahnya':'Rata-ratanya'} tidak di batas, jadi kedua tanda memberi keputusan yang sama.`]
}])

define('hasilLab','8.1',0,'satu-hasil','Seberapa sering hasil ini muncul?','Ubah banyaknya lampu cacat dari 20 lampu.',[
  [{x:1},'Satu cacat','Di kiriman 3% cacat, hasil ini muncul sekitar 34 dari 100 kali. Di kiriman 10% cacat, sekitar 27 dari 100 kali. Selisihnya kecil.','Bagaimana kalau tidak ada yang cacat?'],
  [{x:0},'Tidak ada yang cacat','Lebih sering dari kiriman yang baik. Tetapi kiriman 10% cacat masih memberi hasil ini sekitar 12 dari 100 kali.','Bagaimana kalau ada 5 yang cacat?'],
  [{x:5},'Lima cacat','Di kiriman 3% cacat, hasil ini muncul sekitar 2 dari 10.000 kali. Sangat jarang, tetapi tidak mustahil. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('x','Lampu cacat yang ditemukan x',0,20,1,' lampu'),({x})=>{
  const T=[.03,.06,.1,.15,.5],P=T.map(t=>bino(20,t,x)),m=rapih(Math.max(...P)*1.02),W=v=>v/m*168
  const isi=P.map((q,i)=>{const y=12+i*34;return teks(44,y+17,number(100*T[i])+'%',kanan+' font-size="14" font-weight="700"')+kotak(52,y+2,Math.max(W(q),0),20,T[i]>=.1?UNGU:EMAS)+teks(58+W(q),y+17,bulatTepat(q),'font-size="13"')}).join('')+garis(52,8,52,180,'stroke="var(--ink)"')+teks(4,198,'bagian cacat di kiriman dan peluang hasil ini','font-size="13" class="q"')
  const besar=P.indexOf(Math.max(...P))
  return [hint(`Batas yang kamu tetapkan 10%. Kelima kiriman ini hanya contoh. Setiap batang menjawab: kalau kirimannya seperti itu, berapa peluang menemukan tepat ${x} lampu cacat dari 20? Kelima peluang ini tidak berjumlah 1, karena keadaannya berbeda. Panjang batang berganti skala kalau x diubah.`)+svg(312,206,isi,`Peluang menemukan ${x} lampu cacat dari 20 pada lima macam kiriman: ${T.map((t,i)=>number(100*t)+'% cacat, '+bulatTepat(P[i])).join('; ')}.`)+kunci([['H₀: 10% cacat atau lebih','var(--selected)'],['H₁: kurang dari 10% cacat','var(--gold)']]),
    `Di antara kelima kiriman ini, hasil ${x} paling sering muncul di kiriman ${number(100*T[besar])}% cacat. Tidak satu pun peluangnya nol, jadi hasil ini tidak menyingkirkan keadaan mana pun.`]
}])
// §8.2 Menyusun uji. Semua nilai dihitung dari rumusnya, tanpa undian.
// Tulis dua angka yang dibandingkan dengan cukup banyak angka di belakang koma, supaya yang berbeda tidak terlihat sama.
const bedakan=(a,b,d=3)=>{while(d<12&&a!==b&&a.toFixed(d)===b.toFixed(d))d++;return [bulatkan(a,d),bulatkan(b,d)]}
const jarum=(x,y,c='var(--contrast)')=>`<path d="M${x.toFixed(1)} ${y.toFixed(1)}l-6 -11h12z" fill="${c}" stroke="var(--contrast)" stroke-width="1.5"/>`
// Tiga angka penting dalam bentuk desimal biasa, supaya muat di tabel sempit.
const ringkas3=x=>number(x,Math.max(0,2-Math.floor(Math.log10(x))))
const KEPUTUSAN=tolak=>tolak?'Tolak H₀':'Jangan tolak'
const CC=[.5,.1,.01]
define('kopiLab','8.2',0,'label-kopi','Rasio likelihood untuk label 500 gram','Ubah rata-rata timbangan, banyaknya bungkus, atau batas c.',[
  [{x:499.6,n:25,c:1},'Meleset 0,4 gram','Tinggi kurva di 500 sekitar 0,135. Masih di atas batas 0,1, jadi H₀ tidak ditolak.','Geser rata-ratanya ke 499,5'],
  [{x:499.5,n:25,c:1},'Meleset 0,5 gram','Tingginya turun menjadi sekitar 0,044. Sekarang di bawah batas, jadi H₀ ditolak.','Kembali ke 499,6, tetapi timbang 100 bungkus'],
  [{x:499.6,n:100,c:1},'Jaraknya sama, datanya lebih banyak','Kurvanya jauh lebih sempit. Di 500, tinggi kurva tinggal sekitar 0,0003 dari tinggi puncaknya, jadi H₀ ditolak.','Geser rata-ratanya ke 500'],
  [{x:500,n:100,c:1},'Rata-ratanya tepat 500','Puncaknya tepat di 500, jadi rasionya 1. Banyaknya bungkus tidak mengubahnya. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('x','Rata-rata timbangan',498.5,501.5,499.6,' gram',.1)+range('n','Banyaknya bungkus n',1,100,25,' bungkus')+pick('c','Batas c',['0,5','0,1','0,01'],1),({x,n,c})=>{
  const C=CC[c],d=Math.abs(Math.round(x*10)-5000)/10,l=Math.exp(-n*d*d/2),b=Math.sqrt(-2*Math.log(C)/n),tolak=l<=C,f=t=>Math.exp(-n*(t-x)**2/2),[dt,bt]=bedakan(d,b),{X,Y,latar,sumbu}=bidang(498,502,1,{tx:[498,499,500,501,502],ty:[0,.5,1],lab:'θ, gram',h:216,kiri:38,puncak:18})
  const isi=latar+kurva(f,X,Y,498,502,undefined,400)+garis(38,Y(C),300,Y(C),PUTUS)+garis(X(500),Y(0),X(500),Y(l),'stroke="var(--contrast)" stroke-width="4"')+sumbu+titik(X(500),Y(l),true,'var(--contrast)',5.5)
  return [hint(`Kurvanya kecocokan data dengan setiap θ, dibagi kecocokan terbaiknya. Puncaknya di ${number(x)} dengan tinggi 1. Batang tegak: tinggi di 500, yaitu λ. Garis putus-putus: batas c = ${number(C)}.`)+svg(312,216,isi,`Likelihood relatif berpuncak di ${number(x)} gram. Tingginya di 500 gram ${bulatTepat(l)}. Batasnya ${number(C)}.`)
    +metrics(['Rasio λ',bulatTepat(l),`batas ${number(C)}`],['Jarak ke 500',dt,`batas ${bt} gram`],['Keputusan',KEPUTUSAN(tolak),tolak?'λ ≤ c':'λ > c']),
    d===0?'Kalau rata-ratanya tepat 500, kedua penjelasan memakai θ yang sama. Rasionya 1.':tolak?`Jaraknya sudah mencapai batas. Dengan ${n} bungkus dan c = ${number(C)}, jarak ${bt.replace('≈ ','sekitar ')} gram atau lebih membuat H₀ ditolak.`:`Jaraknya belum mencapai batas. Ini bukan bukti bahwa θ tepat 500. Nilai θ di sekitar ${number(x)} malah lebih cocok.`]
}])

define('loketLab','8.2',0,'waktu-tercepat','Rasio likelihood untuk waktu tercepat','Ubah waktu tercepat, banyaknya pelanggan, atau batas c. H₀ berkata θ paling besar 2 menit.',[
  [{x:2.5,n:4,c:1},'Tercepat 2,5 menit','Waktu tercepatnya di atas 2, jadi rasionya sudah turun, menjadi sekitar 0,135. Batasnya 0,1, jadi H₀ belum ditolak.','Ubah waktu tercepat menjadi 2,6'],
  [{x:2.6,n:4,c:1},'Tercepat 2,6 menit','Rasionya sekitar 0,091, di bawah batas. H₀ ditolak.','Ubah waktu tercepat menjadi 1,8'],
  [{x:1.8,n:4,c:1},'Di bagian yang datar','Ada pelanggan yang selesai dalam 1,8 menit. Nilai θ terbaik, 1,8, sudah menuruti H₀. Rasionya 1.','Kembali ke 2,5, tetapi catat 8 pelanggan'],
  [{x:2.5,n:8,c:1},'Lebih banyak pelanggan','Dengan 8 pelanggan, rasionya turun lebih cepat, menjadi sekitar 0,018. H₀ ditolak. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('x','Waktu pelanggan tercepat',1,6,2.5,' menit',.05)+range('n','Banyaknya pelanggan n',1,12,4,' orang')+pick('c','Batas c',['0,5','0,1','0,01'],1),({x,n,c})=>{
  const C=CC[c],u=Math.max(0,Math.round(x*20)-40)/20,l=Math.exp(-n*u),b=2-Math.log(C)/n,tolak=l<=C,f=t=>t<=2?1:Math.exp(-n*(t-2)),[xt,bt]=bedakan(Math.round(x*20)/20,b),{X,Y,latar,sumbu}=bidang(1,6,1,{tx:[1,2,3,4,5,6],ty:[0,.5,1],lab:'waktu pelanggan tercepat, menit',h:216,kiri:38,puncak:18})
  const isi=latar+garis(X(2),Y(1),X(2),Y(0),'stroke="var(--muted)" stroke-dasharray="2 3"')+`<path d="M${X(1)} ${Y(1)}L${jalur(f,X,Y,2,6,300)}" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linejoin="round"/>`+garis(38,Y(C),300,Y(C),PUTUS)+(b<=6?garis(X(b),Y(C),X(b),Y(0),PUTUS):'')+sumbu+titik(X(x),Y(l),true,'var(--contrast)',6)
  return [hint(`Garis penuh: λ untuk setiap waktu tercepat yang mungkin. Ia datar sampai 2 menit, lalu turun. Garis putus-putus mendatar: c = ${number(C)}. ${b<=6?'Garis putus-putus tegak: batas waktunya.':'Batas waktunya di luar gambar.'}`)+svg(312,216,isi,`Rasio likelihood terhadap waktu tercepat. Di ${number(x,2)} menit tingginya ${bulatTepat(l)}.`)
    +metrics(['Rasio λ',bulatTepat(l),`batas ${number(C)}`],['Waktu tercepat',xt,`batas ${bt} menit`],['Keputusan',KEPUTUSAN(tolak),tolak?'λ ≤ c':'λ > c']),
    u===0?`Waktu tercepatnya tidak lebih dari 2 menit, jadi θ terbaiknya menuruti H₀. Selama c kurang dari 1, data seperti ini tidak pernah membuat H₀ ditolak.`:`Waktu tercepatnya ${number(u,2)} menit di atas 2. Rasionya e pangkat −(${n} × ${number(u,2)}).`]
}])

const KOPI4=[[498.6,499.2,500,500.6],[499.3,499.5,499.7,499.9],[497.8,499.6,499.8,501.2]]
define('ringkasLab','8.2',0,'dua-pengamat','Empat bungkus, satu rata-rata','Ganti datanya atau nilai θ yang disebut H₀.',[
  [{s:0,q:500},'Data pertama','Dihitung dari keempat angka atau dari rata-ratanya saja, rasionya sama: sekitar 0,726.','Ganti dengan data yang lebih rapat'],
  [{s:1,q:500},'Data yang lebih rapat','Kedua likelihood dari data lengkap naik. Keduanya naik dengan pengali yang sama, jadi rasionya tetap.','Ganti dengan data yang lebih menyebar'],
  [{s:2,q:500},'Data yang lebih menyebar','Kedua likelihood dari data lengkap turun, juga dengan pengali yang sama. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('s','Keempat berat, gram',['Sedang','Rapat','Menyebar'],0)+range('q','H₀ berkata θ =',498.5,501,500,' gram',.1),({s,q})=>{
  const D=KOPI4[s],Q=Math.round(q*10)/10,m=499.6,L=t=>Math.exp(-sum(D.map(v=>(v-t)**2))/2)/(2*Math.PI)**2,R=t=>Math.sqrt(2/Math.PI)*Math.exp(-2*(m-t)**2),r=Math.exp(-2*((Math.round(q*10)-4996)/10)**2),X=skala(497.5,501.5,20,292),y=64
  const isi=garis(20,y,292,y,'stroke="var(--ink)"')+[498,499,500,501].map(v=>garis(X(v),y,X(v),y+5,'stroke="var(--ink)"')+teks(X(v),y+20,v,tengah+' font-size="13"')).join('')+D.map(v=>titik(X(v),y-9,true,'var(--accent)',5.5)).join('')+jarum(X(m),y-20,'var(--gold)')+garis(X(Q),y-48,X(Q),y,PUTUS)
  const baris=(n,a,b)=>`<tr><th scope="row">${n}</th><td>${ringkas3(a)}</td><td>${ringkas3(b)}</td><td>${number(r,4)}</td></tr>`
  return [hint(`Titik: keempat bungkus, ${D.map(v=>number(v)).join(' · ')} gram. Segitiga: rata-ratanya, selalu 499,6. Garis putus-putus: nilai θ menurut H₀.`)+svg(312,92,isi,`Empat berat ${D.map(v=>number(v)).join(', ')} gram dengan rata-rata 499,6. H₀ berkata ${number(Q)}.`)
    +`<div class="tab rapat"><table><thead><tr><th scope="col">Dihitung dari</th><th scope="col">Di ${number(Q)}</th><th scope="col">Di 499,6</th><th scope="col">Rasio λ</th></tr></thead><tbody>${baris('Keempat berat',L(Q),L(m))}${baris('Rata-rata saja',R(Q),R(m))}</tbody></table></div>`,
    'Semua angka di tabel dibulatkan. Kolom kedua dan ketiga adalah tinggi likelihood. Baris pertama berganti kalau sebaran datanya berganti. Baris kedua tidak. Kedua rasionya selalu sama, karena pengalinya habis dibagi.']
}])

define('ragamLab','8.2',0,'ragam-tak-tahu','Ragam bebas dan ragam menurut H₀','Ubah jarak rata-rata, simpangan baku sampel, atau banyaknya bungkus. H₀ berkata μ paling besar 500.',[
  [{d:1,s:2,n:16},'Rata-rata 1 gram di atas 500','Ragam terbaiknya 3,75 gram² kalau μ bebas, dan 4,75 gram² menurut H₀. Rasionya sekitar 0,151.','Ubah rata-ratanya menjadi 499'],
  [{d:-1,s:2,n:16},'Rata-rata di bawah 500','Rata-rata 499 sudah menuruti H₀. Kedua penjelasan sama, jadi rasionya 1.','Kembali ke 501, dengan data yang lebih rapat'],
  [{d:1,s:1,n:16},'Jaraknya sama, naik turunnya lebih kecil','Sekarang t menjadi 4. Rasionya turun menjadi sekitar 0,003. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('d','Rata-rata sampel dikurangi 500',-2,2,1,' gram',.1)+range('s','Simpangan baku sampel s',1,4,2,' gram',.5)+range('n','Banyaknya bungkus n',2,20,16,' bungkus'),({d,s,n})=>{
  const D=Math.round(d*10)/10,t=D*Math.sqrt(n)/s,v=(n-1)*s*s/n,v0=v+D*D,lam=u=>u<=0?1:(1+u*u/(n-1))**(-n/2),l=lam(t),{X,Y,latar,sumbu}=bidang(-9,9,1,{tx:[-8,-4,0,4,8],ty:[0,.5,1],lab:'t, tanpa satuan',h:216,kiri:38,puncak:18})
  const isi=latar+kurva(lam,X,Y,-9,9,undefined,360)+sumbu+garis(X(t),Y(0),X(t),Y(l),'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="5 4"')+titik(X(t),Y(l),true,'var(--contrast)',6)
  return [hint('Garis penuh: λ untuk setiap nilai t. Ia datar di 1 sampai t = 0, lalu turun. Titik: data yang sekarang.')+svg(312,216,isi,`Rasio likelihood terhadap t. Sekarang t ${kata(t)} dan rasionya ${bulatTepat(l)}.`)
    +metrics(['Ragam, μ bebas',bulatkan(v),'gram²'],['Ragam terbaik H₀',bulatkan(D>0?v0:v),'gram²'],['Nilai t',bulatkan(t),'tanpa satuan'],['Rasio λ',bulatTepat(l),D>0?`(${bulatkan(v)} ÷ ${bulatkan(v0)}) pangkat ${number(n/2)}`.replace(/≈ /g,''):'kedua ragam sama']),
    D>0?`H₀ tidak mengizinkan rata-rata di atas 500, jadi μ terbaiknya 500. Ragamnya bertambah ${number(D)}² = ${number(D*D,2)} gram². Nilai λ dihitung dari ragam sebelum dibulatkan.`:D===0?'Rata-ratanya tepat 500, di batas H₀. Kedua penjelasan sama, jadi rasionya 1.':'Rata-ratanya menuruti H₀, jadi penjelasan terbaiknya sama. Data di sisi ini tidak pernah membuat H₀ ditolak selama c kurang dari 1.']
}])

define('ruteLab','8.2',0,'rute-baru','Peluang posterior untuk rute yang lambat','Ubah rata-rata keterlambatan, banyaknya perjalanan, atau batas keyakinannya. H₀ berkata θ paling besar 5 menit.',[
  [{x:5.5,n:9,q:0},'Rata-rata sampel 5,5 menit','Rata-rata posteriornya 4,75, tepat di tengah antara 4 dan 5,5. H₀ masih lebih mungkin.','Ubah rata-rata sampelnya menjadi 7'],
  [{x:7,n:9,q:0},'Rata-rata sampel 7 menit','Rata-rata posteriornya 5,5. Peluang θ lebih dari 5 sekitar 0,64, jadi H₀ ditolak.','Minta keyakinan 0,99'],
  [{x:7,n:9,q:2},'Minta keyakinan lebih tinggi','Peluangnya tetap sekitar 0,64. Belum sampai 0,99, jadi H₀ tidak ditolak.','Catat 36 perjalanan'],
  [{x:7,n:36,q:2},'Data empat kali lebih banyak','Loncengnya lebih sempit dan lebih dekat ke 7. Peluangnya sekitar 0,94, tetapi masih di bawah 0,99. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('x','Rata-rata keterlambatan sampel',-2,16,5.5,' menit',.5)+range('n','Banyaknya perjalanan n',1,36,9,' perjalanan')+pick('q','Tolak H₀ kalau peluang H₁ lebih dari',['0,5','0,9','0,99'],0),({x,n,q})=>{
  const Q=[.5,.9,.99][q],zq=[0,1.2815515655446004,2.3263478740408408][q],m=(4*n*x+144)/(4*n+36),v=144/(4*n+36),sd=Math.sqrt(v),P1=ekorZ((5-m)/sd),P0=ekorZ((m-5)/sd),tolak=P1>Q,f=t=>gauss((t-m)/sd)/sd,f0=t=>gauss((t-4)/2)/2,top=rapih(Math.max(f(m),f0(4))*1.03),b=((5+zq*sd)*(4*n+36)-144)/(4*n),[xt,bt]=bedakan(x,b,2)
  const {X,Y,latar,sumbu,d}=bidang(-4,18,top,{tx:[-4,0,5,10,15],ty:[0,top/2,top],lab:'θ, rata-rata keterlambatan, menit',h:216,kiri:44,puncak:16})
  const isi=latar+luasan(f,X,Y,-4,5,UNGU,160)+luasan(f,X,Y,5,18,EMAS,160)+kurva(f0,X,Y,-4,18,'stroke="var(--ink)" stroke-width="2" stroke-dasharray="2 4"',200)+garis(X(5),8,X(5),Y(0),'stroke="var(--contrast)" stroke-width="2"')+sumbu
  return [hint('Garis titik-titik: prior, sebelum ada data. Lonceng berwarna: posterior. Garis tegak: 5 menit. Sumbu tegak: kepadatan per menit.')+svg(312,216,isi,`Posterior berpusat di ${kata(m)} menit. Luas di kanan 5 menit ${lisan(P1,P0)}.`)+kunci([['H₀: θ ≤ 5','var(--selected)'],['H₁: θ &gt; 5','var(--gold)']])
    +metrics(['Peluang H₁',pasti(P1,P0),`batas ${number(Q)}`],['Rata-rata posterior',bulatkan(m),`simpangan baku ${bulatkan(sd)}`],['Rata-rata sampel',xt,`batas ${bt} menit`],['Keputusan',KEPUTUSAN(tolak),tolak?`peluang H₁ > ${number(Q)}`.replace('>','&gt;'):`peluang H₁ ≤ ${number(Q)}`]),
    `Bobot data ${pecahan(4*n,4*n+36)}, bobot prior ${pecahan(36,4*n+36)}. Peluang ini milik prior yang berpusat di 4 menit. Dengan prior lain, angkanya bisa lain.`]
}])

define('duaArahLab','8.2',0,'dua-arah','Gabungan dua daerah tolak','Ubah rata-rata timbangan atau kedua batasnya. Ada 25 bungkus dengan simpangan baku sampel 1 gram.',[
  [{d:-.3,k:-2,r:2},'Meleset sedikit','Nilai t-nya −1,5, di antara kedua batas, −2 dan 2. Belum ada cukup bukti isinya kurang, dan belum ada cukup bukti isinya lebih. H₀ tidak ditolak. Itu tidak membuktikan rata-ratanya tepat 500 gram.','Geser rata-ratanya ke 499,5'],
  [{d:-.5,k:-2,r:2},'Ada bukti isinya kurang','Sekarang t = −2,5, melewati batas kiri −2. Uji kiri menolak klaim “rata-ratanya sedikitnya 500 gram”. Jadi H₀, “tepat 500 gram”, ikut ditolak.','Geser rata-ratanya ke 500,5'],
  [{d:.5,k:-2,r:2},'Ada bukti isinya lebih','Sekarang t = 2,5, melewati batas kanan 2. Uji kanan menolak klaim “rata-ratanya paling banyak 500 gram”. H₀ ikut ditolak.','Jauhkan batas kanannya ke 3'],
  [{d:.5,k:-2,r:3},'Batas yang tidak sama','Batas kanannya 3, jadi t = 2,5 belum cukup untuk menolak klaim “paling banyak 500 gram”. Kedua batas tidak harus simetris. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('d','Rata-rata timbangan dikurangi 500',-1,1,-.3,' gram',.05)+range('k','Batas kiri, untuk bukti isinya kurang',-4,0,-2,'',.25)+range('r','Batas kanan, untuk bukti isinya lebih',0,4,2,'',.25),({d,k,r})=>{
  const t=Math.round(d*20)/4,A=t<=k,C=t>=r,X=skala(-5,5,20,292),pita=(y,kiri,kn)=>garis(X(-5),y,X(5),y,'stroke="var(--accent)" stroke-width="9"')+(kiri?garis(X(-5),y,X(k),y,'stroke="var(--gold)" stroke-width="9"')+titik(X(k),y,true,'var(--contrast)',6):'')+(kn?garis(X(r),y,X(5),y,'stroke="var(--gold)" stroke-width="9"')+titik(X(r),y,true,'var(--contrast)',6):'')
  const isi=garis(X(t),14,X(t),190,'stroke="var(--contrast)" stroke-width="2.4"')+[['Klaim: sedikitnya 500 g',1,0],['Klaim: paling banyak 500 g',0,1],['H₀: tepat 500 g',1,1]].map(([n,a,b],i)=>teks(20,32+i*56,n,'font-size="14" font-weight="700" stroke="#fff" stroke-width="4" paint-order="stroke"')+pita(48+i*56,a,b)).join('')+[-4,-2,0,2,4].map(v=>garis(X(v),180,X(v),186,'stroke="var(--ink)"')+teks(X(v),202,number(v),tengah+' font-size="13"')).join('')+teks(156,220,'t, tanpa satuan',tengah+' font-size="13" class="q"')
  const penuh=k===0&&r===0
  return [hint('Garis tegak: nilai t dari datamu. Setiap pita untuk satu klaim. Kalau garisnya jatuh di bagian kuning, klaim itu ditolak. Bulatan penuh: batasnya ikut ditolak.')+svg(312,226,isi,`Nilai t ${number(t,2)}. Batas kiri ${number(k,2)}, batas kanan ${number(r,2)}. Klaim sedikitnya 500 gram ${A?'ditolak':'tidak ditolak'}. Klaim paling banyak 500 gram ${C?'ditolak':'tidak ditolak'}.`)+kunci([['tolak','var(--gold)'],['jangan tolak','var(--accent)']])
    +metrics(['Cukup bukti isinya kurang?',A?'Ya':'Belum',`tolak “sedikitnya 500 g” kalau t ≤ ${number(k,2)}`],['Cukup bukti isinya lebih?',C?'Ya':'Belum',`tolak “paling banyak 500 g” kalau t ≥ ${number(r,2)}`],['H₀: tepat 500 g',KEPUTUSAN(A||C),`t = ${number(t,2)}`]),
    penuh?'Kedua batasnya 0. Setiap nilai t ada di salah satu sisi, jadi H₀ selalu ditolak, juga saat rata-ratanya tepat 500. Aturan seperti ini tidak berguna.':k===-r?`Kedua batas sama jauh dari nol. Aturannya menjadi: tolak H₀ kalau jarak t ke nol paling sedikit ${number(r,2)}.`:`Batas kirinya ${number(Math.abs(k),2)} dari nol dan batas kanannya ${number(r,2)} dari nol. Aturan ini lebih cepat menolak di sisi ${-k<r?'kiri':'kanan'}.`]
}])

define('kainLab','8.2',0,'kain-sofa','Daerah tolak di sudut kanan atas','Ubah rata-rata kekuatan 16 potong kain (simpangan baku sampel 4 pon) dan banyaknya potong yang lolos dari 58 potong lain.',[
  [{x:53,y:52},'Kuat, tetapi mudah terbakar','Kekuatannya melewati batas. Uji bakarnya belum, karena hanya 52 dari 58 yang lolos. H₀ tidak ditolak.','Naikkan yang lolos menjadi 57'],
  [{x:53,y:57},'Kedua kunci terbuka','Titiknya masuk ke sudut kanan atas. H₀ ditolak: kainnya dinyatakan memenuhi syarat.','Turunkan kekuatannya menjadi 52'],
  [{x:52,y:57},'Tepat di batas kekuatan','Sekarang t hitung tepat 2. Aturannya “lebih dari 2”, jadi uji kekuatan tidak menolak. Pintunya tertutup lagi. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('x','Rata-rata kekuatan',48,54,53,' pon',.25)+range('y','Potong yang lolos uji bakar',44,58,52,' dari 58'),({x,y})=>{
  const t=x-50,A=t>2,C=y>55,{X,Y,sumbu,kisi}=datar(-2.5,4.5,43,59,{tx:[-2,0,2,4],ty:[44,48,52,55,58],lx:'t hitung untuk kekuatan',ly:'banyaknya yang lolos uji bakar',h:244,kiri:34})
  const isi=kotak(X(2),Y(59),X(4.5)-X(2),Y(55)-Y(59),'fill="var(--gold)" fill-opacity=".55"')+garis(X(2),Y(43),X(2),Y(59),PUTUS)+garis(X(-2.5),Y(55),X(4.5),Y(55),PUTUS)+sumbu+titik(X(t),Y(y),true,'var(--accent)',7)
  return [hint('Setiap titik adalah satu pasangan hasil. Garis putus-putus: t batas = 2 dan b = 55 potong. Hasil tepat di garis belum melewati batas. Sudut berwarna: H₀ ditolak. Kedua batas ini contoh mainan. Peluang salahnya belum dihitung.')+svg(312,244,isi,`Kekuatan memberi t ${number(t,2)}. Yang lolos ${y} dari 58. ${A&&C?'Titiknya di dalam daerah tolak.':'Titiknya di luar daerah tolak.'}`)
    +metrics(['Cukup kuat?',A?'Ya':'Belum',`t hitung ${number(t,2)}, t batas 2`],['Cukup tahan api?',C?'Ya':'Belum',`${y} lolos, perlu 56 atau lebih`],['Keputusan',KEPUTUSAN(A&&C),A&&C?'kain memenuhi syarat':'belum terbukti memenuhi']),
    A&&C?'Kedua uji kecil menolak, jadi H₀ ditolak. Kesimpulan ini masih bisa salah. Di §8.3 batasnya dipilih lebih ketat, yaitu semua 58 potong harus lolos, supaya peluang salahnya kecil.':!A&&!C?'Tidak satu pun uji kecil menolak.':`Hanya uji ${A?'kekuatan':'bakar'} yang menolak. Satu kunci belum cukup, sebesar apa pun hasilnya.`]
}])
// §8.3 bagian 1. Semua peluang dihitung, tanpa undian.
// Titik dengan luas kanan p. f: ekor kanan yang turun.
const balikEkor=(f,p,a,b)=>{for(let i=0;i<200;i++){const c=(a+b)/2;if(f(c)>p)a=c;else b=c}return (a+b)/2}
const zKanan=p=>balikEkor(ekorZ,p,-9,9)
const tEkor=(v,t)=>t>=0?ekorT(v,t)/2:1-ekorT(v,-t)/2
const tKanan=(v,p)=>p===.5?0:p>.5?-tKanan(v,1-p):balikEkor(t=>tEkor(v,t),p,0,400)
const AA=[.1,.05,.01],ANAMA=['0,10','0,05','0,01']
const pq=pasti

define('alarmLab','8.3',0,'alarm-asap','Batas bunyi alarm','Ubah batas bunyi atau banyaknya sensor. Angka asap dari satu sensor bersebaran normal dengan rata-rata 2 saat memasak, 5 saat ada api, dan simpangan baku 1. Beberapa sensor membaca keadaan yang sama, saling bebas.',[
  [{b:3.5,n:1},'Batas di tengah','Alarm berbunyi kalau angka asapnya 3,5 atau lebih. Kedua galat sama, sekitar 0,067.','Buat lebih peka, batasnya 2,5'],
  [{b:2.5,n:1},'Lebih peka','Api hampir selalu ketahuan. Tetapi sekitar 31 dari 100 kali memasak, alarmnya berbunyi.','Buat kurang peka, batasnya 4,5'],
  [{b:4.5,n:1},'Kurang peka','Jarang berbunyi saat memasak. Sekarang sekitar 31 dari 100 api tidak ketahuan.','Kembali ke 3,5, dengan 4 sensor'],
  [{b:3.5,n:4},'Rata-rata empat sensor','Simpangan baku rata-ratanya sekarang separuh, jadi kedua lonceng menyempit. Kedua galat turun bersama menjadi sekitar 0,0013. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('b','Alarm berbunyi mulai dari angka asap',0,7,3.5,'',.1)+range('n','Banyaknya sensor yang dirata-ratakan',1,9,1,' sensor'),({b,n})=>{
  const sd=1/Math.sqrt(n),f=m=>x=>gauss((x-m)/sd)/sd,z1=(b-2)/sd,z2=(5-b)/sd,I=ekorZ(z1),II=ekorZ(z2),top=rapih(.4/sd),{X,Y,latar,sumbu}=bidang(-1.5,8.5,top,{tx:[0,2,4,6,8],ty:[0,top/2,top],lab:'angka asap',h:216,kiri:38,puncak:26})
  const isi=latar+luasan(f(2),X,Y,b,8.5,EMAS,160)+luasan(f(5),X,Y,-1.5,b,UNGU,160)+kurva(f(2),X,Y,-1.5,8.5,'stroke="var(--contrast)" stroke-width="2.4" stroke-dasharray="7 4"',300)+kurva(f(5),X,Y,-1.5,8.5,undefined,300)+garis(X(b),28,X(b),Y(0),'stroke="var(--ink)" stroke-width="2.4"')+sumbu+teks(X(2),22,'memasak',tengah+' font-size="13"')+teks(X(5),22,'api',tengah+' font-size="13"')
  return [hint('Lonceng putus-putus: angka asap saat memasak. Lonceng penuh: saat ada api. Tingginya kepadatan. Garis tegak: batas bunyi.')+svg(312,216,isi,`Batas bunyi ${number(b)}. Galat tipe I ${lisan(I,1-I)}, galat tipe II ${lisan(II,1-II)}.`)+kunci([['galat tipe I: berbunyi saat memasak','var(--gold)'],['galat tipe II: diam saat ada api','var(--selected)']])
    +metrics(['Galat tipe I',pq(I,ekorZ(-z1)),'kalau hanya memasak'],['Galat tipe II',pq(II,ekorZ(-z2)),'kalau ada api']),
    `Kalau batasnya digeser ke kanan, galat tipe I turun dan galat tipe II naik. ${n===1?'Dengan satu sensor, keduanya tidak bisa turun bersama.':`Dengan ${n} sensor yang saling bebas, kedua lonceng lebih sempit, jadi ada batas yang membuat keduanya lebih kecil.`}`]
}])

define('tehLab','8.3',0,'lima-cangkir','Dua aturan untuk lima cangkir','Ubah peluang benar atau ganti aturannya. H₀ berkata θ paling besar 0,5.',[
  [{t:50,r:0},'Menebak asal, aturan ketat','H₀ benar. Uji 1 menolaknya hanya 1 dari 32 kali.','Ganti ke aturan yang longgar'],
  [{t:50,r:1},'Menebak asal, aturan longgar','Uji 2 menolak H₀ separuh dari waktu. Itu galat tipe I yang besar.','Sekarang orangnya pandai, θ = 0,8'],
  [{t:80,r:1},'Pandai, aturan longgar','H₁ benar. Uji 2 mengakuinya sekitar 94 dari 100 kali.','Kembali ke aturan yang ketat'],
  [{t:80,r:0},'Pandai, aturan ketat','Uji 1 hanya mengakuinya sekitar 33 dari 100 kali. Galat tipe II-nya sekitar 0,67. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('t','Peluang benar yang sebenarnya θ',0,100,50,'%')+pick('r','Aturan: tolak H₀ kalau yang benar',['5','3, 4, atau 5'],0),({t,r})=>{
  const th=t/100,F=[u=>u**5,u=>10*u**3*(1-u)**2+5*u**4*(1-u)+u**5],G=[u=>1-u**5,u=>(1-u)**5+5*u*(1-u)**4+10*u*u*(1-u)**3],b=F[r](th),g=G[r](th),nol=t<=50,{X,Y,latar,sumbu}=bidang(0,1,1,{tx:[0,.25,.5,.75,1],ty:[0,.5,1],lab:'θ, peluang tebakan benar',h:216,kiri:38,puncak:26})
  const isi=latar+garis(X(.5),16,X(.5),Y(0),'stroke="var(--muted)" stroke-dasharray="2 3"')+kurva(F[1-r],X,Y,0,1,'stroke="var(--muted)" stroke-width="2" stroke-dasharray="6 4"')+kurva(F[r],X,Y,0,1)+sumbu+garis(X(th),Y(0),X(th),Y(b),'stroke="var(--contrast)" stroke-width="3"')+titik(X(th),Y(b),true,'var(--contrast)',6)+teks(X(.25),22,'H₀ benar',tengah+' font-size="13"')+teks(X(.75),22,'H₁ benar',tengah+' font-size="13"')
  return [hint(`Garis penuh: peluang aturan ini menolak H₀. Garis putus-putus: aturan yang lain. Nilai θ = 0,5 milik H₀.`)+svg(312,216,isi,`Fungsi daya. Di θ ${number(th,2)} peluang menolak ${lisan(b,g)}.`)
    +metrics(['Peluang menolak H₀',pq(b,g,5),`θ = ${number(th,2)}`],[nol?'Galat tipe I':'Galat tipe II',nol?pq(b,g,5):pq(g,b,5),nol?'menolak H₀ yang benar':'tidak menolak H₀ yang salah']),
    nol?'θ sekarang milik H₀. Setiap penolakan keliru, jadi kamu ingin titiknya serendah mungkin.':'θ sekarang milik H₁. Setiap “tidak menolak” keliru, jadi kamu ingin titiknya setinggi mungkin.']
}])

define('dayaLab','8.3',0,'kurva-daya','Daya uji satu sisi untuk isi kopi','Ubah rata-rata mesin, banyaknya bungkus, atau peluang galat tipe I yang kamu izinkan. Simpangan baku satu bungkus 1 gram.',[
  [{m:500,n:5,a:0},'Mesin tepat di 500','H₀ benar. Aturannya menolak 10 dari 100 kali, sesuai yang kamu izinkan.','Geser mesinnya ke 501'],
  [{m:501,n:5,a:0},'Kelebihan 1 gram','H₁ benar. Kelebihan ini ketahuan sekitar 83 dari 100 kali.','Izinkan galat tipe I hanya 0,01'],
  [{m:501,n:5,a:2},'Aturan lebih ketat','Batasnya menjauh. Kelebihan yang sama sekarang ketahuan sekitar 46 dari 100 kali saja.','Timbang 20 bungkus'],
  [{m:501,n:20,a:2},'Lebih banyak data','Galat bakunya mengecil, jadi kurvanya lebih curam. Dayanya sekitar 0,984. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('m','Rata-rata mesin yang sebenarnya θ',499.5,502,500,' gram',.05)+range('n','Banyaknya bungkus n',1,25,5,' bungkus')+pick('a','Galat tipe I yang diizinkan',ANAMA,0),({m,n,a})=>{
  const c=zKanan(AA[a]),M=Math.round(m*20)/20,u=t=>c-(t-500)*Math.sqrt(n),f=t=>ekorZ(u(t)),b=f(M),q=ekorZ(-u(M)),{X,Y,latar,sumbu}=bidang(499,502.5,1,{tx:[499,500,501,502],ty:[0,.5,1],lab:'θ, rata-rata mesin, gram',h:216,kiri:38,puncak:26}),nol=M<=500
  const isi=latar+garis(X(500),16,X(500),Y(0),'stroke="var(--muted)" stroke-dasharray="2 3"')+kurva(f,X,Y,499,502.5,undefined,240)+garis(38,Y(AA[a]),300,Y(AA[a]),'stroke="var(--contrast)" stroke-width="1.8" stroke-dasharray="5 4"')+sumbu+garis(X(M),Y(0),X(M),Y(b),'stroke="var(--contrast)" stroke-width="3"')+titik(X(M),Y(b),true,'var(--contrast)',6)+teks(X(499.5),22,'H₀',tengah+' font-size="13"')+teks(X(501.3),22,'H₁',tengah+' font-size="13"')
  return [hint(`Garis penuh: peluang H₀ ditolak. Garis putus-putus: galat tipe I yang diizinkan, ${ANAMA[a]}. Kurvanya melewati garis itu tepat di 500.`)+svg(312,216,isi,`Fungsi daya dengan ${n} bungkus. Di ${number(M,2)} gram peluang menolak ${lisan(b,q)}.`)
    +metrics(['Peluang menolak H₀',pq(b,q),nol?'galat tipe I':'daya'],['Batas rata-rata',bulatkan(500+c/Math.sqrt(n),3),'gram'],['Galat baku',bulatkan(1/Math.sqrt(n),3),'gram']),
    nol?'Mesinnya tidak kelebihan isi, jadi H₀ benar. Peluang menolaknya paling besar di 500.':b<.5?'Kelebihannya ada, tetapi lebih sering tidak ketahuan. “Tidak menolak H₀” di sini bukan bukti bahwa mesinnya baik.':'Kelebihannya lebih sering ketahuan daripada tidak.']
}])

define('rencanaLab','8.3',0,'berapa-bungkus','Cari n yang cukup','Ubah kelebihan yang ingin ditangkap, banyaknya bungkus, atau galat tipe I. Simpangan baku satu bungkus 1 gram. Targetnya daya paling sedikit 0,8.',[
  [{d:1,n:4,a:0},'Empat bungkus','Untuk kelebihan 1 gram, dayanya sekitar 0,764. Belum sampai 0,8.','Tambah satu bungkus'],
  [{d:1,n:5,a:0},'Lima bungkus','Dayanya sekitar 0,830. Targetnya tercapai, dan 5 adalah banyaknya data terkecil.','Ingin menangkap 0,5 gram'],
  [{d:.5,n:5,a:0},'Kelebihan yang lebih kecil','Dengan 5 bungkus, kelebihan 0,5 gram ketahuan sekitar 44 dari 100 kali saja.','Coba 19 bungkus'],
  [{d:.5,n:19,a:0},'Jaraknya separuh, datanya hampir empat kali','Dayanya sekitar 0,815. Dengan 18 bungkus masih sekitar 0,7995, belum sampai 0,8. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('d','Kelebihan isi yang ingin ditangkap',.5,2,1,' gram',.1)+range('n','Banyaknya bungkus n',1,50,4,' bungkus')+pick('a','Galat tipe I yang diizinkan',ANAMA,0),({d,n,a})=>{
  const c=zKanan(AA[a]),D=Math.round(d*10)/10,f=k=>ekorZ(c-D*Math.sqrt(k)),b=f(n),q=ekorZ(D*Math.sqrt(n)-c),perlu=((c+zKanan(.2))/D)**2,min=Math.ceil(perlu),{X,Y,latar,sumbu}=bidang(0,51,1,{tx:[1,10,20,30,40,50],ty:[0,.5,.8,1],lab:'banyaknya bungkus n',h:216,kiri:38,puncak:16})
  const isi=latar+garis(38,Y(.8),300,Y(.8),PUTUS)+seq(50,i=>{const k=i+1,y=f(k);return k===n?'':`<circle cx="${X(k).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="2.3" fill="${y>=.8?'var(--accent)':'#fff'}" stroke="var(--accent)" stroke-width="1.3"/>`}).join('')+sumbu+garis(X(n),Y(0),X(n),Y(b),'stroke="var(--contrast)" stroke-width="2.4"')+titik(X(n),Y(b),b>=.8,'var(--contrast)',6)
  return [hint('Setiap titik: daya untuk satu nilai n. Titik penuh berarti targetnya tercapai, titik kosong berarti belum. Garis putus-putus: target 0,8.')+svg(312,216,isi,`Dengan ${n} bungkus dayanya ${lisan(b,q)}. Banyaknya data terkecil ${min}.`)
    +metrics(['Daya',pq(b,q),b>=.8?'target tercapai':'belum sampai 0,8'],['n terkecil',number(min),`n harus paling sedikit ${bulatkan(perlu,3)}`]),
    `${b>=.8?n===min?'Ini banyaknya data terkecil yang cukup.':'Ini lebih dari cukup.':'Ini belum cukup.'} Kalau jarak yang ingin ditangkap menjadi separuh, syarat n-nya menjadi empat kali lipat sebelum dibulatkan.`]
}])

define('ekorLab','8.3',0,'bagi-ekor','Dua ekor untuk uji t','Geser bagian ekor kiri atau ganti ukuran totalnya. Datanya 10 bungkus, jadi derajat bebasnya 9.',[
  [{s:50,a:1},'Dibagi rata','Kedua ekor masing-masing 0,025. Batasnya sama jauh dari nol, sekitar 2,262.','Beri ekor kiri 20%'],
  [{s:20,a:1},'Ekor kiri lebih kecil','Batas kirinya menjauh ke sekitar −2,821. Batas kanannya mendekat ke sekitar 1,973.','Beri ekor kiri 0%'],
  [{s:0,a:1},'Semua di kanan','Tidak ada batas kiri. Ini uji satu sisi. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('s','Bagian anggaran untuk ekor kiri',0,100,50,'%',10)+pick('a','Ukuran total α',ANAMA,1),({s,a})=>{
  const A=AA[a],a1=A*s/100,a2=A*(100-s)/100,f=tPdf(9),tU=a1?-tKanan(9,a1):null,tL=a2?tKanan(9,a2):null,{X,Y,latar,sumbu}=bidang(-5.5,5.5,.4,{tx:[-4,-2,0,2,4],ty:[0,.2,.4],lab:'t, tanpa satuan',h:216,kiri:38,puncak:14})
  const isi=latar+(a1?luasan(f,X,Y,-5.5,tU,EMAS,60):'')+(a2?luasan(f,X,Y,tL,5.5,EMAS,60):'')+kurva(f,X,Y,-5.5,5.5,undefined,200)+[tU,tL].map(v=>v===null?'':garis(X(v),Y(.16),X(v),Y(0),PUTUS)).join('')+sumbu
  const tu=v=>v===null?'tidak ada':bulatkan(v,3)
  return [hint('Lonceng: sebaran t dengan 9 derajat bebas, kalau H₀ benar. Luas berwarna: peluang salah menolak. Kedua ekor berlanjut ke luar gambar.')+svg(312,216,isi,`Batas kiri ${tu(tU)}, batas kanan ${tu(tL)}. Luas kiri ${number(a1,4)}, luas kanan ${number(a2,4)}.`)
    +metrics(['Batas kiri',tu(tU),`luas kiri ${number(a1,4)}`],['Batas kanan',tu(tL),`luas kanan ${number(a2,4)}`],['Jumlah kedua luas',number(A,2),'ukuran uji']),
    s===50?'Dibagi rata, jadi aturannya cukup ditulis dengan jarak t ke nol.':s===0?'Hanya ekor kanan yang dipakai. Nilai t yang sangat negatif tidak membuat H₀ ditolak.':s===100?'Hanya ekor kiri yang dipakai. Nilai t yang besar tidak membuat H₀ ditolak.':'Anggaran yang kecil membeli batas yang jauh. Ukurannya tetap sama.']
}])
// §8.3 bagian 2. Semua peluang dihitung, tanpa undian.
const HARGA=[4,8,4],MANFAAT=[1,6,9] // dalam perenambelasan: peluang 0, 1, 2 angka untuk θ = 1/2 dan θ = 3/4
const keranjang=b=>[0,1,2].filter(i=>b[i]),jml=(A,b)=>sum(keranjang(b).map(i=>A[i]))
const TERBAIK=maks=>{let top=0;for(let m=0;m<8;m++){const b=[m&1,m>>1&1,m>>2&1];if(jml(HARGA,b)<=maks)top=Math.max(top,jml(MANFAAT,b))}return top}
define('belanjaLab','8.3',0,'belanja-hasil','Pilih isi daerah tolak','Pilih hasil mana yang membuat “koinnya seimbang” ditolak. Dua lemparan, koin seimbang melawan koin dengan peluang angka 3/4. Aturannya hanya melihat banyaknya angka, tanpa undian tambahan.',[
  [{a:0,b:0,c:1},'Beli “2 angka”','Harganya 1/4 dan manfaatnya 9/16. Tidak ada keranjang seharga 1/4 yang lebih baik.','Tukar dengan “0 angka”'],
  [{a:1,b:0,c:0},'Harga sama, manfaat kecil','Harganya tetap 1/4. Manfaatnya turun ke 1/16.','Beli “1 angka” dan “2 angka”'],
  [{a:0,b:1,c:1},'Dua barang terbaik','Harganya 3/4 dan manfaatnya 15/16. Ini juga yang terbaik untuk harga itu.','Beli “0 angka” dan “2 angka”'],
  [{a:1,b:0,c:1},'Keranjang yang janggal','Harganya 1/2 dan manfaatnya 5/8. Aturan rasio tidak bisa memberi ukuran 1/2. Di antara aturan yang hanya melihat banyaknya angka, ini yang terbaik. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('a','0 angka',['Jangan tolak','Tolak H₀'],0)+pick('b','1 angka',['Jangan tolak','Tolak H₀'],0)+pick('c','2 angka',['Jangan tolak','Tolak H₀'],1),({a,b,c})=>{
  const k=[a,b,c],H=jml(HARGA,k),M=jml(MANFAAT,k),T=TERBAIK(H),{X,Y,latar,sumbu}=bidang(-.6,2.6,.6,{tx:[0,1,2],ty:[0,.25,.5],lab:'banyaknya angka dari 2 lemparan',h:216,kiri:42,puncak:14})
  const isi=latar+[0,1,2].map(i=>kotak(X(i)-34,Y(HARGA[i]/16),30,Y(0)-Y(HARGA[i]/16),k[i]?EMAS:'fill="#fff" stroke="var(--contrast)" stroke-width="1.5" stroke-dasharray="4 3"')+kotak(X(i)+4,Y(MANFAAT[i]/16),30,Y(0)-Y(MANFAAT[i]/16),k[i]?'fill="var(--accent)" stroke="var(--accent)" stroke-width="1.5"':'fill="#fff" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="4 3"')).join('')+sumbu
  return [hint('Setiap hasil punya dua batang. Kiri: harganya, yaitu peluang untuk koin seimbang. Kanan: manfaatnya, yaitu peluang untuk koin 3/4. Batang penuh berarti hasil itu masuk daerah tolak.')+svg(312,216,isi,`Daerah tolak: ${keranjang(k).length?daftar(keranjang(k).map(i=>i+' angka')):'kosong'}. Ukuran ${pecahan(H,16)}, daya ${pecahan(M,16)}.`)+kunci([['harga','var(--gold)'],['manfaat','var(--accent)']])
    +metrics(['Ukuran (harga)',pecahan(H,16),`= ${number(H/16,4)}`],['Daya (manfaat)',pecahan(M,16),`= ${number(M/16,4)}`]),
    H===0?'Keranjang kosong: H₀ tidak pernah ditolak. Ukurannya 0 dan dayanya 0.':H===16?'Semua hasil dibeli: H₀ selalu ditolak. Dayanya 1, tetapi ukurannya juga 1.':M===T?`Dengan ukuran paling besar ${pecahan(H,16)}, tidak ada pilihan lain di sini yang dayanya lebih besar. Yang dibandingkan hanya aturan dari banyaknya angka, tanpa undian tambahan.`:`Ada keranjang yang tidak lebih mahal dengan daya ${pecahan(T,16)}. Jadi pilihan ini bukan yang terbaik.`]
}])

define('ambangLab','8.3',0,'batas-dan-k','Ubah tuntutan k','Ubah pangkat j. Angka k = 2ʲ adalah tuntutan pada rasio. Empat baterai, galat baku rata-ratanya 1 jam.',[
  [{j:0},'k = 1','Batasnya tepat di tengah, 9 jam. Ukurannya sekitar 0,159.','Tuntut rasio 4'],
  [{j:2},'k = 4','Batasnya bergerak ke kiri, ke sekitar 8,31 jam. Ukuran dan dayanya turun.','Turunkan k ke 1/4'],
  [{j:-2},'k = 1/4','Batasnya bergerak ke kanan, ke sekitar 9,69 jam. Ukuran dan dayanya naik. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('j','Pangkat j, dengan k = 2ʲ',-6,8,0,'',1),({j})=>{
  const k=2**j,b=9-.5*Math.log(k),f=m=>x=>gauss(x-m),I=ekorZ(10-b),D=ekorZ(8-b),{X,Y,latar,sumbu}=bidang(4.5,13.5,.4,{tx:[6,8,10,12],ty:[0,.2,.4],lab:'rata-rata umur 4 baterai, jam',h:216,kiri:38,puncak:26})
  const isi=latar+luasan(f(8),X,Y,4.5,b,UNGU,140)+luasan(f(10),X,Y,4.5,b,EMAS,140)+kurva(f(8),X,Y,4.5,13.5,undefined,240)+kurva(f(10),X,Y,4.5,13.5,'stroke="var(--contrast)" stroke-width="2.4" stroke-dasharray="7 4"',240)+garis(X(b),28,X(b),Y(0),'stroke="var(--ink)" stroke-width="2.4"')+sumbu+teks(X(7.4),22,'H₁: 8 jam',tengah+' font-size="13"')+teks(X(10.9),22,'H₀: 10 jam',tengah+' font-size="13"')
  return [hint('Garis tegak: batas. H₀ ditolak kalau rata-ratanya di kiri garis. Di garis itu, tinggi lonceng penuh tepat k kali tinggi lonceng putus-putus. Bagian yang tertutup warna emas tetap ikut dihitung dalam daya.')+svg(312,216,isi,`k = ${k>=1?number(k):'1/'+number(1/k)}. Batas ${number(b,3)} jam, ukuran ${lisan(I,1-I)}, daya ${lisan(D,1-D)}.`)+kunci([['ukuran: luas kiri untuk 10 jam','var(--gold)'],['daya: seluruh luas kiri untuk 8 jam','var(--selected)']])
    +metrics(['k',k>=1?number(k):'1/'+number(1/k),'tuntutan rasio'],['Batas',bulatkan(b,3),'jam'],['Ukuran',pasti(I,ekorZ(b-10)),'H₀ benar'],['Daya',pasti(D,ekorZ(b-8)),'H₁ benar']),
    j>0?'Tuntutannya lebih berat dari 1, jadi batasnya ada di kiri 9 jam.':j<0?'Tuntutannya lebih ringan dari 1, jadi batasnya ada di kanan 9 jam.':'Di 9 jam kedua lonceng sama tinggi.']
}])

// Empat pasang sebaran. r: rasio untuk t yang mungkin. kiri, kanan: rasio terbesar untuk t ≤ t₀ dan terkecil untuk t > t₀. ukur: P(T > t₀) menurut θ₁.
const AKAR=Math.SQRT2,KMAX=3+2*AKAR,KMIN=3-2*AKAR
const KELUARGA=[
  {nama:'Normal',a:-3,b:4,tx:[-2,0,2,4],ket:'θ₁ = 0 dan θ₂ = 1, simpangan baku 1',r:t=>Math.exp(t-.5),kiri:t=>Math.exp(t-.5),kanan:t=>Math.exp(t-.5),ukur:t=>[ekorZ(t),ekorZ(-t)]},
  {nama:'Binomial',a:-.5,b:5.5,tx:[0,1,2,3,4,5],ket:'5 percobaan, θ₁ = 1/2 dan θ₂ = 3/4',diskret:true,r:t=>3**t/32,kiri:t=>t<0?null:3**Math.floor(t)/32,kanan:t=>t>=5?null:3**(Math.floor(t)+1)/32,ukur:t=>{const u=sum(seq(6,k=>k>t?pilih(5,k)/32:0));return [u,1-u]}},
  {nama:'Seragam',a:0,b:2,tx:[0,.5,1,1.5,2],ket:'antara 0 dan θ, dengan θ₁ = 1 dan θ₂ = 2',r:t=>t<=1?.5:Infinity,kiri:t=>t<=0?null:t<=1?.5:Infinity,kanan:t=>t>=2?null:t<1?.5:Infinity,ukur:t=>[Math.max(0,1-t),Math.min(1,t)]},
  {nama:'Cauchy',a:-8,b:10,tx:[-8,-4,0,4,8],ket:'pusat θ₁ = 0 dan θ₂ = 2',r:t=>(1+t*t)/(1+(t-2)**2),kiri:t=>t<=1-AKAR?1:t>=1+AKAR?KMAX:Math.max(1,(1+t*t)/(1+(t-2)**2)),kanan:t=>t<1-AKAR?KMIN:t>=1+AKAR?1:Math.min(1,(1+t*t)/(1+(t-2)**2)),ukur:t=>{const u=.5-Math.atan(t)/Math.PI;return [u,1-u]}}]
define('rasioLab','8.3',0,'rasio-naik','Periksa arah rasionya','Ganti keluarga sebarannya, lalu geser batas t₀. Aturannya: tolak H₀ kalau T lebih dari t₀.',[
  [{f:0,p:50},'Normal: selalu naik','Rasionya tepat 1 di batas, lebih kecil di kirinya, dan lebih besar di kanannya. Karena itu kedua angka di bawah sama-sama 1. Yang di kanan hanya didekati.','Ganti ke binomial'],
  [{f:1,p:60},'Binomial: naik bertingkat','Nilainya hanya bilangan bulat, tetapi urutannya tetap naik.','Ganti ke seragam'],
  [{f:2,p:20},'Seragam: datar, lalu melompat','Rasio di kiri batas sama dengan rasio tepat di kanannya, yaitu 0,5. Seri boleh ditaruh di mana saja, jadi aturannya tetap benar.','Ganti ke Cauchy'],
  [{f:3,p:70},'Cauchy: naik, lalu turun lagi','Di kiri batas ada rasio yang lebih besar daripada rasio jauh di kanan. Menolak semua T yang besar bukan pilihan terbaik di sini. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('f','Keluarga sebaran',KELUARGA.map(k=>k.nama),0)+range('p','Letak batas t₀ di sepanjang sumbu',0,100,50,'%',10),({f,p})=>{
  const K=KELUARGA[f],t0=+(K.a+(K.b-K.a)*p/100).toFixed(6),m=8,L=K.kiri(t0),R=K.kanan(t0),[u,q]=K.ukur(t0),{X,Y,latar,sumbu}=bidang(K.a,K.b,m,{tx:K.tx,ty:[0,1,2,4,6,8],lab:'t',h:226,kiri:38,puncak:22})
  const cocok=L===null||R===null||L<=R+1e-12,PEN='stroke="var(--accent)" stroke-width="3"'
  const gbr=K.diskret?seq(6,t=>titik(X(t),Y(K.r(t)))).join(''):f===2?garis(X(0),Y(.5),X(1),Y(.5),PEN)+garis(X(1),Y(m)-4,X(2),Y(m)-4,PEN+' stroke-dasharray="3 4"')+teks(X(1.5),Y(m)+14,'∞',tengah+' font-size="18"'):kurvaBatas(K.r,X,Y,K.a,K.b,m,PEN,360)[0]
  const isi=latar+(t0<K.b?kotak(X(t0),22,X(K.b)-X(t0),Y(0)-22,'fill="var(--gold)" fill-opacity=".28"'):'')+garis(38,Y(1),300,Y(1),TIPIS+' stroke-dasharray="2 3"')+gbr+garis(X(t0),16,X(t0),Y(0),PUTUS)+sumbu
  const w=v=>v===null?'tidak ada':v===Infinity?'∞':bulatkan(v,3)
  return [hint(`${K.nama}, ${K.ket}. θ₁ milik H₀, dan θ₂ pembandingnya. Sumbu tegak: rasio kepadatan atau peluang menurut θ₂ dibagi menurut θ₁. Bagian berwarna: H₀ ditolak.${(f===0||f===3)?p===100?' Daerah tolaknya sekarang seluruhnya ada di luar sisi kanan gambar.':' Ia berlanjut ke luar sisi kanan gambar.':''}${f===0?' Kurvanya berlanjut ke atas gambar.':f===2?' Garis di atas berarti rasionya tak hingga, karena T lebih dari 1 mustahil kalau θ = 1.':''}`)+svg(312,226,isi,`Batas ${number(t0,2)}. Supremum rasio di kiri ${w(L)}, infimum rasio di kanan ${w(R)}.`)
    +metrics(['Batas t₀',number(t0,2),'tolak kalau T lebih besar'],['Ukuran',pasti(u,q),'menurut θ₁'],['Supremum di kiri',w(L),'t sampai dengan t₀'],['Infimum di kanan',w(R),'t lebih dari t₀']),
    u===0?'Ukurannya 0. Panel Karlin–Rubin meminta ukuran yang positif, jadi kasus ini tidak termasuk.':L===null?'Tidak ada nilai yang mungkin di kiri batas. H₀ selalu ditolak.':cocok?f===3?'Tepat di tengah, aturannya kebetulan mengikuti resep rasio untuk pasangan ini. Geser sedikit saja, dan itu hilang.':'Supremum adalah batas atas yang paling ketat, infimum batas bawah yang paling ketat. Keduanya boleh hanya didekati. Di sini rasio di kiri tidak pernah melebihi rasio di kanan, jadi aturannya mengikuti resep Neyman–Pearson.':'Ada rasio di kiri yang melebihi sebagian rasio di kanan. Aturan “tolak kalau T besar” bukan uji terbaik untuk pasangan ini.']
}])

define('tigaUjiLab','8.3',0,'tiga-uji','Geser nilai yang sebenarnya','Ubah selisih nilai sebenarnya dari θ₀, atau ganti α. Selisihnya negatif kalau θ di kiri θ₀. H₀ berkata selisihnya tepat 0.',[
  [{u:2,a:1},'Dua galat baku di kanan','Uji 2 paling sering menolak H₀, sekitar 64 dari 100 kali. Uji 3 sekitar 52 dari 100 kali. Uji 1 hampir tidak pernah.','Pindah ke kiri'],
  [{u:-2,a:1},'Dua galat baku di kiri','Sekarang Uji 1 yang paling sering menolak, dan Uji 2 hampir tidak pernah. Uji 3 tidak berubah.','Tepat di θ₀'],
  [{u:0,a:1},'H₀ benar','Ketiganya sama, 0,05. Jadi perbandingannya adil. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('u','Selisih θ dari θ₀',-4,4,2,' galat baku',.1)+pick('a','Ukuran α',ANAMA,1),({u,a})=>{
  const A=AA[a],z=zKanan(A),w=zKanan(A/2),x=nol(Math.round(u*10)/10),F=[v=>ekorZ(z+v),v=>ekorZ(z-v),v=>ekorZ(w-v)+ekorZ(w+v)],G=[v=>ekorZ(-z-v),v=>ekorZ(v-z),v=>1-F[2](v)],{X,Y,latar,sumbu}=bidang(-4,4,1,{tx:[-4,-2,0,2,4],ty:[0,.5,1],lab:'selisih θ dari θ₀, dalam galat baku',h:216,kiri:38,puncak:14})
  const o=['stroke="var(--contrast)" stroke-width="2.6" stroke-dasharray="7 4"','stroke="var(--ink)" stroke-width="2.4" stroke-dasharray="2 4"','stroke="var(--accent)" stroke-width="3"'],v=F.map((g,i)=>x===0?[A,1-A]:[g(x),G[i](x)])
  const isi=latar+F.map((g,i)=>kurva(g,X,Y,-4,4,o[i],200)).join('')+sumbu+garis(X(x),14,X(x),Y(0),'stroke="var(--muted)" stroke-width="1.6"')+v.map(([q],i)=>titik(X(x),Y(q),true,['var(--contrast)','var(--ink)','var(--accent)'][i],4.5)).join('')
  const nama=['Uji 1','Uji 2','Uji 3'],top=x<0?0:1
  return [hint('Putus-putus: Uji 1, menolak kalau rata-ratanya kecil. Titik-titik: Uji 2, menolak kalau rata-ratanya besar. Garis penuh: Uji 3, menolak di kedua sisi.')+svg(312,216,isi,nama.map((n,i)=>`${n} ${lisan(v[i][0],v[i][1])}`).join(', ')+'.')
    +metrics(...nama.map((n,i)=>[n,pasti(v[i][0],v[i][1]),['sisi kiri','sisi kanan','dua sisi'][i]])),
    x===0?'H₀ benar di sini. Peluang menolaknya sama untuk ketiga uji, yaitu α.':`H₀ salah di sini, jadi angka besar lebih baik. ${nama[top]} yang terbaik di sisi ini, tetapi ${nama[1-top]} bahkan lebih jarang menolak daripada saat H₀ benar.`]
}])
// §8.3 bagian 3. Semua peluang dihitung, tanpa undian.
define('persegiLab','8.3',0,'lingkaran-persegi','Ubah hasil kedua mesin','Ubah selisih rata-rata sampel setiap mesin dari 500, atau batas rasio c yang dipakai kedua uji. Selisihnya boleh negatif.',[
  [{x:1,y:1,c:0},'Kedua selisih kecil','Titiknya di dalam lingkaran. Kedua uji tidak menolak H₀.','Jauhkan keduanya ke 2'],
  [{x:2,y:2,c:0},'Di antara lingkaran dan persegi','Jarak gabungannya sekitar 2,83, lebih dari batas 2,45. LRT menolak. Selisih setiap mesin hanya 2, jadi UIT tidak menolak.','Satu jauh, satu dekat'],
  [{x:2.7,y:.3,c:0},'Satu mesin jauh','Mesin 1 saja sudah melewati batas. Kedua uji menolak H₀. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('x','Mesin 1: selisih dari 500',-3.2,3.2,1,' galat baku',.1)+range('y','Mesin 2: selisih dari 500',-3.2,3.2,1,' galat baku',.1)+pick('c','Batas rasio c',['0,05','0,10','0,15'],0),({x,y,c})=>{
  const C=[.05,.1,.15][c],a=Math.sqrt(-2*Math.log(C)),x1=nol(x),y1=nol(y),r=Math.hypot(x1,y1),m=Math.max(Math.abs(x1),Math.abs(y1)),L=r>a,U=m>a,s1=2*ekorZ(a),su=s1*(2-s1),{X,Y,sumbu}=datar(-3.5,3.5,-3.5,3.5,{tx:[-2,0,2],ty:[-2,0,2],lx:'mesin 1, galat baku',ly:'mesin 2, galat baku',h:282,kiri:58,ujung:274})
  const R=X(a)-X(0),isi=kotak(X(-3.5),Y(3.5),X(3.5)-X(-3.5),Y(-3.5)-Y(3.5),'fill="var(--gold)" fill-opacity=".22"')+kotak(X(-a),Y(a),2*R,2*R,'fill="#fff" stroke="var(--contrast)" stroke-width="2.4" stroke-dasharray="7 4"')+`<circle cx="${X(0).toFixed(1)}" cy="${Y(0).toFixed(1)}" r="${R.toFixed(1)}" fill="var(--selected)" stroke="var(--accent)" stroke-width="2.6"/>`+garis(X(-3.5),Y(0),X(3.5),Y(0),TIPIS)+garis(X(0),Y(-3.5),X(0),Y(3.5),TIPIS)+sumbu+tanda(X(x1),Y(y1))
  return [hint('Titik: hasil kedua mesin. Di luar lingkaran: LRT menolak H₀. Di luar persegi putus-putus: UIT menolak H₀.')+svg(312,282,isi,`Titik ${number(x1)} dan ${number(y1)}. LRT ${KEPUTUSAN(L)}, UIT ${KEPUTUSAN(U)}.`)
    +metrics(['Jarak gabungan',bulatkan(r,3),`batas ${bulatkan(a,3)}`],['Jarak terjauh',bulatkan(m,3),`batas ${bulatkan(a,3)}`],['LRT',KEPUTUSAN(L),`ukuran ${number(C,2)}`],['UIT',KEPUTUSAN(U),`ukuran ${bulatTepat(su)}`]),
    L&&!U?'Di sini LRT menolak dan UIT tidak. Arah sebaliknya tidak pernah terjadi, karena lingkarannya ada di dalam persegi.':'Lingkarannya selalu di dalam persegi. Jadi setiap kali UIT menolak, LRT juga menolak. Daerah di antara keduanya punya peluang positif, jadi ukuran UIT lebih kecil.']
}])

// P(T ≥ c) untuk t taksentral: T = (Z + δ)/S dengan S² = khi-kuadrat/v. Mengembalikan [peluang, sisanya], keduanya dijumlahkan langsung.
const tTaksentral=(v,d,c)=>{const N=1200,a=.25,b=2.1,h=(b-a)/N,k=Math.log(2)+v/2*Math.log(v/2)-lgamma(v/2);let p=0,q=0;for(let i=0;i<=N;i++){const s=a+i*h,w=(i===0||i===N?1:i%2?4:2)*Math.exp(k+(v-1)*Math.log(s)-v*s*s/2);p+=w*ekorZ(c*s-d);q+=w*ekorZ(d-c*s)}return [p*h/3,q*h/3]}
const PUNCAK=.95**58
define('ukuranKainLab','8.3',0,'ukuran-kain','Ubah mutu kain yang sebenarnya','Ubah kelebihan kekuatan atau peluang lolos uji bakar. Aturannya tetap: t hitung lebih dari 1,672 dan semua 58 potong lolos.',[
  [{d:0,q:95},'Gagal tipis di kedua syarat','Kedua pemeriksa harus tertipu sekaligus. Kalau hasilnya saling bebas, itu hanya sekitar 0,0026.','Buat kainnya lebih kuat'],
  [{d:3,q:95},'Kuat, tetapi belum tahan api','Kain ini masih belum memenuhi syarat. Sekarang uji kekuatan hampir selalu setuju, jadi peluang tertipunya naik ke sekitar 0,0463.','Buat sangat kuat'],
  [{d:6,q:95},'Hampir mencapai batas','Peluang tertipu sekitar 0,051, hampir sama dengan ukuran ujinya. Ukuran itu tidak pernah dilewati.','Perbaiki ketahanan apinya'],
  [{d:6,q:99},'Sekarang kainnya baik','Kedua syarat dipenuhi, jadi menolak H₀ adalah keputusan yang benar. Itu terjadi sekitar 56 dari 100 kali. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('d','Kelebihan kekuatan dari 50 pon',-2,6,0,' galat baku',.5)+range('q','Peluang lolos uji bakar θ₂',90,100,95,'%',.5),({d,q})=>{
  const [P1,Q1]=tTaksentral(57,d,1.672),th=q/100,P2=th**58,Q2=q===100?0:-Math.expm1(58*Math.log(th)),P=P1*P2,Q=Q1+Q2-Q1*Q2,lo=Math.max(0,P1-Q2),hi=Math.min(P1,P2),buruk=d<=0||q<=95,X=skala(0,1,16,296),beda=lo===0?hi:Math.min(Q1,Q2)
  // Angka di belakang koma ditambah sampai kedua ujung rentang terlihat berbeda.
  let dd=4;while(dd<9&&(number(lo,dd)===number(hi,dd)||lo>0&&+lo.toFixed(dd)===0))dd++
  const RT=`${lo===0?'0':number(lo,dd)} – ${hi<5e-4?ilmiah(hi):number(hi,dd)}`
  const baris=(y,nama,p,o)=>teks(16,y-6,nama,'font-size="13"')+kotak(16,y,280,16,'fill="#fff" stroke="var(--edge)"')+kotak(16,y,Math.max(1.5,X(p)-16),16,o)
  const isi=baris(24,'uji kekuatan menolak',P1,'fill="var(--accent)"')+baris(70,'uji bakar menolak',P2,'fill="var(--accent)"')+baris(116,'keduanya menolak, kalau saling bebas',P,'fill="var(--gold)" stroke="var(--contrast)"')+garis(X(PUNCAK),115,X(PUNCAK),140,'stroke="var(--contrast)" stroke-width="2.4" stroke-dasharray="4 3"')+[0,.5,1].map(v=>teks(X(v),158,number(v),`text-anchor="${v===0?'start':v===1?'end':'middle'}" font-size="13"`)).join('')
  return [hint('Panjang batang: peluang, dari 0 sampai 1. Peluang yang hampir 0 tetap digambar sebagai garis tipis. Garis putus-putus di batang bawah: 0,95⁵⁸ ≈ 0,0510, ukuran uji gabungannya, yaitu batas untuk kain yang belum memenuhi syarat.')+svg(312,164,isi,`Uji kekuatan menolak ${lisan(P1,Q1)}, uji bakar menolak ${lisan(P2,Q2)}, keduanya ${lisan(P,Q)}.`)
    +metrics(['Uji kekuatan',pasti(P1,Q1),'peluang menolak'],['Uji bakar',pasti(P2,Q2),'peluang menolak'],['Keduanya',pasti(P,Q),buruk?'keputusan salah':'keputusan benar'],['Tanpa anggapan saling bebas',beda<1e-9?pasti(hi,P1<=P2?Q1:Q2):RT,beda===0?'hanya satu nilai':beda<1e-9?'rentangnya sangat sempit':'rentang, dibulatkan']),
    `Peluang keduanya paling besar sama dengan yang lebih kecil dari dua peluang itu, dan paling kecil jumlahnya dikurangi 1, atau 0 kalau hasilnya negatif. ${Q1<.01?'Di sini uji kekuatan hampir selalu menolak, jadi rentangnya sempit. ':''}`+(buruk?`Kain ini belum memenuhi ${d<=0&&q<=95?'kedua syarat':d<=0?'syarat kekuatan':'syarat api'}. Jadi H₀ benar, dan meloloskannya adalah kesalahan. Peluangnya tidak pernah lebih dari 0,95⁵⁸, apa pun hubungan kedua uji.`:'Kedua syarat dipenuhi, jadi H₀ salah. Di sini kamu ingin batang bawahnya sepanjang mungkin. Batas di garis putus-putus hanya berlaku kalau H₀ benar.')]
}])
// §8.3 bagian 4. Semua peluang dihitung, tanpa undian.
// Lima cangkir: nilai‑p untuk x benar, dalam per tiga puluh dua. EKOR5[x] = 32 P(X ≥ x) untuk θ = 1/2.
const EKOR5=[32,31,26,16,6,1]
define('pSahLab','8.3',0,'p-sah','Ubah α dan θ','Ubah α atau peluang benar yang sebenarnya. Semua θ di sini milik H₀, yaitu paling besar 50%.',[
  [{a:5,t:50},'α = 0,05 untuk orang yang menebak','Hanya “5 benar” yang memberi p paling besar 0,05. Peluangnya 0,03125, tidak melewati 0,05.','Naikkan α ke 0,20'],
  [{a:20,t:50},'α = 0,20','Sekarang 4 atau 5 benar. Peluangnya 0,1875. Masih di bawah 0,20.','Naikkan α ke 0,50'],
  [{a:50,t:50},'α = 0,50','Nilai‑p untuk 3 benar tepat 0,5. Jadi p ≤ 0,5 terjadi untuk 3, 4, atau 5 benar, dan peluangnya juga tepat 0,5. Batasnya tersentuh, tetapi tidak dilewati.','Ganti ke θ = 30%'],
  [{a:50,t:30},'Orang yang menebak lebih buruk','Untuk θ lain di H₀, peluangnya lebih kecil lagi, sekitar 0,163. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('a','α, dalam perseratus',0,100,5,'',1)+range('t','Peluang benar yang sebenarnya θ',0,50,50,'%',5),({a,t})=>{
  const th=t/100,A=a/100,B=seq(6,x=>pilih(5,x)*th**x*(1-th)**(5-x)),masuk=seq(6,x=>x).filter(x=>EKOR5[x]*100<=32*a),sampai=x=>x===0?1:sum(B.slice(x)),P=masuk.length?sampai(masuk[0]):0,Q=masuk.length?sum(B.slice(0,masuk[0])):1,{X,Y,latar,sumbu}=bidang(0,1,1,{tx:[0,.25,.5,.75,1],ty:[0,.5,1],lab:'α',h:226,kiri:38,puncak:14})
  let d='';const tangga=[[0,0],...[5,4,3,2,1,0].map(x=>[EKOR5[x]/32,sampai(x)])]
  tangga.forEach(([p,v],i)=>{d+=garis(X(p),Y(v),X(i<6?tangga[i+1][0]:1),Y(v),'stroke="var(--accent)" stroke-width="3"')})
  const isi=latar+garis(X(0),Y(0),X(1),Y(1),PUTUS)+d+tangga.slice(1).map(([p,v])=>titik(X(p),Y(v),true,'var(--accent)',3.6)).join('')+sumbu+garis(X(A),Y(0),X(A),Y(P),'stroke="var(--contrast)" stroke-width="2"')+titik(X(A),Y(P),true,'var(--contrast)',6)
  return [hint('Tangga: peluang mendapat nilai‑p paling besar α. Garis putus-putus: α sendiri. Nilai‑p sah kalau tangga untuk setiap θ di H₀ tidak pernah di atas garis itu. Titik-titik: nilai‑p untuk 0 sampai 5 benar. '+(t===0?'Untuk θ = 0 hanya “0 benar” yang bisa terjadi, jadi nilai‑p‑nya selalu 1.':'Tangganya melompat setinggi peluang hasil itu.'))+svg(312,226,isi,`Untuk alfa ${number(A,2)}, peluang nilai‑p tidak lebih dari alfa ${lisan(P,Q)}.`)
    +metrics(['α',number(A,2)],['Peluang p ≤ α',pasti(P,Q,5),`θ = ${number(th,2)}`],['Hasil dengan p ≤ α',masuk.length?himpunan(masuk):'tidak ada','tebakan benar']),
    P===A?'Di sini peluangnya tepat sama dengan α. Itu masih memenuhi syarat.':P<A?'Peluangnya kurang dari α. Nilai‑p untuk data diskret sering lebih hati-hati daripada yang diminta.':'']
}])

define('pTLab','8.3',0,'geser-t','Ubah t dan n','Ubah nilai t, banyaknya data, atau arah H₁.',[
  [{t:-2.1,n:10,s:1},'Tekanan darah turun, dua sisi','Rata-rata perubahan 10 orang −4 mmHg dan simpangan baku sampelnya 6 mmHg. Jadi t sekitar −2,108. Pengatur ini memakai −2,1. Kedua ekor dijumlahkan, dan nilai‑p‑nya sekitar 0,065. Dengan t yang tidak dibulatkan, sekitar 0,064.','Hitung ekor kanan saja'],
  [{t:-2.1,n:10,s:0},'Ekor kanan, untuk kenaikan','Datanya sama, tetapi H₁ sekarang μ > μ₀: tekanan darah naik. Yang dihitung semua di kanan −2,1, jadi nilai‑p‑nya sekitar 0,967. Data yang turun tidak memberi bukti untuk kenaikan.','Hitung ekor kiri saja'],
  [{t:-2.1,n:10,s:2},'Ekor kiri, untuk penurunan','Kalau yang ditanyakan penurunan, H₁: μ < μ₀ memakai ekor kiri. Nilai‑p‑nya sekitar 0,033, separuh dari dua sisi. Arah ini harus dipilih sebelum melihat data. Sesudah ini contohnya berganti: data lain yang naik, diuji dengan ekor kanan.','Contoh kenaikan: +2,1, ekor kanan'],
  [{t:2.1,n:10,s:0},'Data lain yang naik','Ini contoh berbeda: rata-rata perubahannya naik, dan t = 2,1. Untuk H₁: μ > μ₀ yang dihitung ekor kanan, sekitar 0,033. Ini bukan data tekanan darah tadi. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('t','Nilai t dari data',-4,4,2.1,'',.1)+range('n','Banyaknya data n',2,40,10)+choose('s','Alternatif H₁',[[2,'μ < μ₀'],[1,'μ ≠ μ₀'],[0,'μ > μ₀']],1),({t,n,s})=>{
  const v=n-1,x=nol(Math.round(t*10)/10),f=tPdf(v),b=Math.abs(x),dua=x===0?1:ekorT(v,b),kanan=x===0?.5:x>0?dua/2:1-dua/2,kiri=x===0?.5:x<0?dua/2:1-dua/2,P=[kanan,dua,kiri][s],Q=[kiri,x===0?0:1-dua,kanan][s],{X,Y,latar,sumbu}=bidang(-5,5,.4,{tx:[-4,-2,0,2,4],ty:[0,.2,.4],lab:'t, tanpa satuan',h:216,kiri:38,puncak:14})
  const isi=latar+(s===2?'':luasan(f,X,Y,s?b:x,5,EMAS,120))+(s?luasan(f,X,Y,-5,s===2?x:-b,EMAS,120):'')+kurva(f,X,Y,-5,5,undefined,240)+sumbu+garis(X(x),14,X(x),Y(0),PUTUS)
  return [hint(`Lonceng: sebaran t dengan ${v} derajat bebas kalau μ = μ₀. Luas berwarna: nilai‑p. Garis putus-putus: nilai t dari data. Ekornya berlanjut ke luar gambar.`)+svg(312,216,isi,`Nilai t ${number(x)}. Nilai‑p ${['satu sisi kanan','dua sisi','satu sisi kiri'][s]} ${lisan(P,Q)}.`)
    +metrics(['Nilai‑p',pasti(P,Q),['satu sisi kanan','dua sisi','satu sisi kiri'][s]],['Taraf 0,05',P<=.05?'Tolak H₀':'Jangan tolak',P<=.05?'p ≤ 0,05':'p > 0,05'],['Taraf 0,01',P<=.01?'Tolak H₀':'Jangan tolak',P<=.01?'p ≤ 0,01':'p > 0,01']),
    s===0&&x<0||s===2&&x>0?'Datanya condong ke arah H₀, berlawanan dengan H₁. Nilai‑p lebih dari 0,5 bukan bukti bahwa H₀ benar. Data ini hanya tidak memberi bukti untuk H₁.':'Nilai‑p dihitung dengan mengandaikan μ = μ₀. Ia bukan peluang bahwa μ = μ₀.']
}])

define('fisherLab','8.3',0,'pupuk-baru','Ubah banyaknya pot yang berbuah','Ubah hasil setiap lima pot, lalu lipatgandakan datanya. H₁ berkata pupuk baru lebih baik.',[
  [{a:4,b:1,m:0},'4 dari 5 melawan 1 dari 5','Nilai‑p‑nya sekitar 0,103. Undian biasa cukup sering memberi hasil sekuat ini.','Pola sama, data dua kali'],
  [{a:4,b:1,m:1},'8 dari 10 melawan 2 dari 10','Persentasenya sama, tetapi nilai‑p turun ke sekitar 0,0115.','Hasil kedua kelompok sama'],
  [{a:3,b:3,m:1},'Tidak ada selisih','6 dari 10 di kedua kelompok. Nilai‑p‑nya sekitar 0,675. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('a','Berbuah dari setiap 5 pot pupuk baru',0,5,4,' pot')+range('b','Berbuah dari setiap 5 pot pupuk lama',0,5,1,' pot')+pick('m','Pot per kelompok',['5','10','15'],0),({a,b,m})=>{
  const k=m+1,n=5*k,s1=a*k,s2=b*k,s=s1+s2,lo=Math.max(0,s-n),hi=Math.min(n,s),T=pilih(2*n,s),W=seq(hi-lo+1,i=>pilih(n,lo+i)*pilih(n,s-lo-i)),F=W.map(w=>w/T),atasN=sum(W.slice(s1-lo)),P=s1===lo?1:atasN/T,Q=sum(W.slice(0,s1-lo))/T
  return [hint(`Dari ${2*n} pot, ${s} berbuah. Batang: peluang banyaknya pot pupuk baru di antara yang berbuah, kalau pupuknya tidak berpengaruh. Batang berwarna emas, dari ${s1} sampai ${hi}, dijumlahkan menjadi nilai‑p.${Math.max(...F.slice(s1-lo))/Math.max(...F)<.012?' Di sini batang emasnya terlalu pendek untuk terlihat, tetapi peluangnya tetap positif.':''}`)+petaBatang(F,lo,{lab:'pot pupuk baru yang berbuah',a:-.7,b:n+.7,warna:j=>j>=s1?EMAS:UNGU,alt:`Nilai‑p ${lisan(P,Q)}. Jumlahkan batang dari ${s1} sampai ${hi}.`})
    +metrics(['Nilai‑p',pasti(P,Q),`${number(Math.round(atasN))} dari ${number(Math.round(T))} undian`],['Pupuk baru',`${s1} dari ${n}`,'berbuah'],['Pupuk lama',`${s2} dari ${n}`,'berbuah']),
    lo===hi?'Kalau tidak ada pot yang berbuah, atau semuanya berbuah, hanya ada satu hasil yang mungkin. Datanya tidak bisa membedakan kedua pupuk, dan nilai‑p‑nya 1.':P===1?'Ini hasil paling rendah yang mungkin untuk pupuk baru, jadi semua batang ikut dijumlahkan.':'Banyaknya pot yang berbuah seluruhnya ditahan tetap. Yang diundi hanya pot yang mana.']
}])
// §8.3 bagian 5. Semua peluang dihitung, tanpa undian.
define('risikoLab','8.3',0,'risiko-melompat','Geser keadaan dan biaya','Ubah rata-rata yang sebenarnya, kedua biaya, atau α. Selisih negatif berarti di bawah 10 jam. H₀ berkata rata-rata umur baterai paling sedikit 10 jam.',[
  [{u:0,i:8,j:3,a:0},'Tepat 10 jam','H₀ benar. Kamu salah menuntut pada 10% pengulangan. Risikonya 8 × 0,10 = 0,8 juta.','Geser sedikit ke kiri'],
  [{u:-.1,i:8,j:3,a:0},'Sedikit di bawah 10 jam','Sekarang H₁ benar, dan yang salah adalah membiarkan. Risikonya melompat ke sekitar 2,64 juta.','Geser jauh ke kiri'],
  [{u:-3,i:8,j:3,a:0},'Jauh di bawah 10 jam','Datanya hampir selalu membuatmu menuntut. Risikonya turun ke sekitar 0,13 juta. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('u','Selisih dari 10 jam',-3,3,0,' galat baku',.1)+range('i','Biaya salah menuntut',1,10,8,' juta')+range('j','Biaya salah membiarkan',1,10,3,' juta')+pick('a','α',ANAMA,0),({u,i,j,a})=>{
  const A=AA[a],z=zKanan(A),x=nol(Math.round(u*10)/10),f0=v=>i*ekorZ(z+v),f1=v=>j*ekorZ(-z-v),b=x===0?A:ekorZ(z+x),q=x===0?1-A:ekorZ(-z-x),R=x>=0?i*b:j*q,temu=Math.abs(i*A-j*(1-A))<1e-9,m=rapih(Math.max(i*A,j*(1-A))*1.05),{X,Y,latar,sumbu}=bidang(-3,3,m,{tx:[-3,-2,-1,0,1,2,3],ty:[0,m/2,m],lab:'selisih dari 10 jam, dalam galat baku',h:216,kiri:42,puncak:26})
  const isi=latar+garis(X(0),30,X(0),Y(0),'stroke="var(--muted)" stroke-dasharray="2 3"')+kurva(f1,X,Y,-3,0)+kurva(f0,X,Y,0,3)+sumbu+(temu?'':titik(X(0),Y(j*(1-A)),false))+titik(X(0),Y(i*A),true)+garis(X(x),Y(0),X(x),Y(R),'stroke="var(--contrast)" stroke-width="2.4"')+titik(X(x),Y(R),true,'var(--contrast)',6)+teks(X(-1.6),20,'H₁ benar',tengah+' font-size="13"')+teks(X(1.6),20,'H₀ benar',tengah+' font-size="13"')
  return [hint('Tinggi kurva: risiko, dalam juta rupiah. '+(temu?'Dengan angka ini kedua sisi bertemu di 0.':'Titik kosong didekati dari kiri, tetapi tidak dicapai.'))+svg(312,216,isi,`Risiko ${angka(R)} juta rupiah.`)
    +metrics(['Risiko',bulatkan(R,4),'juta rupiah'],['Peluang menuntut',pasti(b,q),'menolak H₀'],['Yang salah sekarang',x>=0?'menuntut':'membiarkan',x>=0?'galat tipe I':'galat tipe II']),
    temu?'Dengan biaya dan α ini, kedua sisi bertemu di 0. Lompatannya kebetulan hilang.':`Di 0 nilainya ${kata(i*A,4)}. Dari kiri, kurvanya mendekati ${kata(j*(1-A),4)}. Perilaku datanya hampir sama. Yang berganti adalah keputusan mana yang salah, dan biayanya.`]
}])

define('obatLab','8.3',0,'obat-kolesterol','Biaya yang tumbuh bersama jarak','Ubah selisih yang sebenarnya atau kedua tetapan. H₀ berkata rata-rata kolesterolnya paling sedikit sama dengan sasaran. Ujinya uji normal satu sisi yang sama seperti tadi, dengan α = 0,10. Di sini b adalah kerugian per galat baku, dan c kerugian per kuadrat galat baku.',[
  [{u:-1,b:3,c:10},'Sedikit di bawah sasaran','Melewatkannya merugikan 3 × 1 = 3. Itu terjadi sekitar 61 dari 100 kali. Risikonya sekitar 1,83.','Geser ke sasaran'],
  [{u:0,b:3,c:10},'Tepat di sasaran','Kedua kerugian nol. Jadi risikonya 0, dan kurvanya tidak melompat.','Geser ke 2 di atas sasaran'],
  [{u:2,b:3,c:10},'Dua galat baku di atas sasaran','Menyatakan “sudah di bawah sasaran” merugikan 10 × 2² = 40. Tetapi itu sangat jarang, jadi risikonya hanya sekitar 0,021. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('u','Selisih rata-rata dari sasaran',-3,3,-1,' galat baku',.1)+range('b','Tetapan b, kalau terlewat',1,6,3)+range('c','Tetapan c, kalau salah dinyatakan',5,100,10,'',5),({u,b,c})=>{
  const z=zKanan(.1),x=nol(Math.round(u*10)/10),p=x===0?.1:ekorZ(z+x),q=x===0?.9:ekorZ(-z-x),f=v=>v<0?-b*v*ekorZ(-z-v):c*v*v*ekorZ(z+v),R=x===0?0:f(x),L=x<0?-b*x:c*x*x,m=rapih(Math.max(...seq(121,i=>f(-3+i*.05)))*1.05),{X,Y,latar,sumbu}=bidang(-3,3,m,{tx:[-3,-2,-1,0,1,2,3],ty:[0,m/2,m],lab:'selisih dari sasaran, dalam galat baku',h:216,kiri:42,puncak:26})
  const isi=latar+garis(X(0),30,X(0),Y(0),'stroke="var(--muted)" stroke-dasharray="2 3"')+kurva(f,X,Y,-3,3,undefined,240)+sumbu+garis(X(x),Y(0),X(x),Y(R),'stroke="var(--contrast)" stroke-width="2.4"')+titik(X(x),Y(R),true,'var(--contrast)',6)+teks(X(-1.6),20,'di bawah sasaran',tengah+' font-size="13"')+teks(X(1.6),20,'tidak di bawah',tengah+' font-size="13"')
  return [hint('Tinggi kurva: risiko, yaitu kerugian dikali peluang keputusan yang salah. Kedua sisi bertemu di 0.')+svg(312,216,isi,`Risiko ${angka(R)}.`)
    +metrics(['Kerugian kalau salah',bulatkan(L,4),x<0?'b × jarak':'c × jarak²'],['Peluang salah',x<0?pasti(q,p):pasti(p,q),x<0?'terlewat':'salah dinyatakan'],['Risiko',R===0?'0':bulatkan(R,4),'hasil kalinya']),
    x===0?'Tepat di sasaran, kerugian kedua keputusan sama-sama 0.':x<0?'Di sisi ini jarak yang lebih besar menaikkan kerugian, tetapi menurunkan peluang salah. Risikonya paling besar di tengah-tengah.':'Di sisi ini kerugiannya tumbuh dengan kuadrat jarak, sedangkan peluang salahnya turun. Di dekat 0 risikonya naik dulu. Lebih jauh, penurunan peluang yang menang, dan risikonya turun lagi.']
}])
// §8.5. Semua peluang dihitung, tanpa undian.
define('geserLab','8.5',0,'geser-kurva','Ubah rute B','Rute A tetap: normal, rata-rata 30 menit, simpangan baku 5 menit. Ubah rute B atau batas waktunya.',[
  [{m:36,s:5,x:35},'Lebarnya sama, pusatnya bergeser','Rute B melewati 35 menit sekitar 58 dari 100 kali. Rute A sekitar 16 dari 100 kali. Kurva B selalu di bawah kurva A.','Buat rute B tidak menentu'],
  [{m:36,s:8,x:35},'Lebarnya berbeda','Kedua kurva sekarang berpotongan di 20 menit. Di kanan 20, rute B lebih sering melewati batas.','Geser batas ke 18 menit'],
  [{m:36,s:8,x:18},'Di kiri titik potong','Untuk batas 18 menit urutannya terbalik: rute A yang lebih sering melewatinya. Jadi tidak ada yang lebih besar secara stokastik. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('m','Rata-rata rute B',25,42,36,' menit')+range('s','Simpangan baku rute B',3,9,5,' menit')+range('x','Batas waktu',15,55,35,' menit'),({m,s,x})=>{
  const A=t=>Phi((t-30)/5),K=t=>Phi((t-m)/s),a=ekorZ((x-30)/5),qa=ekorZ((30-x)/5),b=ekorZ((x-m)/s),qb=ekorZ((m-x)/s),{X,Y,latar,sumbu}=bidang(12,60,1,{tx:[20,30,40,50,60],ty:[0,.5,1],lab:'waktu tempuh, menit',h:216,kiri:38,puncak:14}),sama=s===5,pot=sama?null:(s*30-5*m)/(s-5)
  const isi=latar+kurva(A,X,Y,12,60,'stroke="var(--accent)" stroke-width="2.6" stroke-dasharray="7 4"',220)+kurva(K,X,Y,12,60,'stroke="var(--contrast)" stroke-width="2.6"',220)+sumbu+garis(X(x),14,X(x),Y(0),'stroke="var(--muted)" stroke-width="1.6"')+titik(X(x),Y(qa),true,'var(--accent)',5)+titik(X(x),Y(qb),true,'var(--contrast)',5)
  return [hint(`Putus-putus: rute A. Penuh: rute B. Tinggi titik: peluang perjalanannya paling lama ${x} menit. Angka di bawah: sisanya, yaitu peluang lebih dari ${x} menit.`)+svg(312,216,isi,`Peluang lebih dari ${x} menit: rute A ${lisan(a,qa)}, rute B ${lisan(b,qb)}.`)
    +metrics([`Rute A lebih dari ${x} menit`,pasti(a,qa)],[`Rute B lebih dari ${x} menit`,pasti(b,qb)],['Titik potong',sama?(m===30?'seluruhnya':'tidak ada'):bulatkan(pot,2),sama?(m===30?'kedua kurva sama':'lebarnya sama'):pot<12||pot>60?'menit, di luar gambar':'menit']),
    sama?m===30?'Kedua rute punya sebaran yang sama. Tidak ada yang lebih besar.':`Rute ${m>30?'B':'A'} lebih besar secara stokastik. Untuk setiap batas waktu, ia lebih sering melewatinya.`:`Simpangan bakunya berbeda, jadi kedua kurva pasti berpotongan${pot<12||pot>60?', walaupun di luar gambar':''}. Titiknya dicari dari (x − 30)/5 = (x − ${m})/${s}. Tidak ada rute yang lebih besar secara stokastik.`]
}])

define('tesLab','8.5',0,'tes-langka','Ubah penyakit dan tesnya','Semua angka untuk 100.000 orang yang dipilih acak dari penduduk. Banyaknya orang adalah nilai harapan, jadi bisa berupa pecahan.',[
  [{a:1,g:10,t:90},'1 dari 1.000 orang sakit','Dari sekitar 1.089 hasil positif, 90 berasal dari orang sakit. Peluang sakitnya sekitar 8,3%.','Penyakitnya lebih umum'],
  [{a:10,g:10,t:90},'10 dari 1.000 orang sakit','Tesnya sama, jadi r tetap 90. Titik mulainya berubah, dan peluang sakitnya naik ke sekitar 48%.','Penyakitnya sangat umum'],
  [{a:100,g:10,t:90},'100 dari 1.000 orang sakit','Sekarang peluangnya sekitar 91%. Tesnya tidak berubah sedikit pun. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('a','Yang sakit dari setiap 1.000 orang',1,500,1,' orang')+range('g','Positif dari setiap 1.000 orang sehat',1,200,10,' orang')+range('t','Positif dari setiap 100 orang sakit',50,100,90,' orang'),({a,g,t})=>{
  const S=a*t,H=(1000-a)*g/10,N=S+H,P=S/N,Q=H/N,r=t*10/g,X=v=>16+v*280
  const isi=teks(16,18,'dari semua yang positif:','font-size="13"')+kotak(16,26,280*P,34,'fill="var(--accent)" stroke="var(--accent)"')+kotak(X(P),26,280*Q,34,'fill="var(--gold)" stroke="var(--contrast)"')+[0,.5,1].map(v=>teks(X(v),80,number(v*100)+'%',`text-anchor="${v===0?'start':v===1?'end':'middle'}" font-size="13"`)).join('')
  return [hint(`Seluruh batang: semua orang dengan hasil positif. Dari 100.000 orang, diharapkan ${number(S,1)} orang sakit dan ${number(H,1)} orang sehat mendapat hasil positif.`)+svg(312,88,isi,`Dari ${number(N,1)} orang positif, ${number(S,1)} sakit dan ${number(H,1)} sehat.`)+kunci([['sakit','var(--accent)'],['sehat','var(--gold)']])
    +metrics(['Peluang sakit',pasti(P,Q),'sesudah hasil positif'],['Rasio r',bulatkan(r,2),`${t}% dibagi ${number(g/10,1)}%`],['Odds sebelum',`${a} : ${1000-a}`,'sakit : sehat'],['Odds sesudah',`${number(S,1)} : ${number(H,1)}`,'sakit : sehat']),
    `${Math.abs(r-1)<1e-12?'Tes ini tidak membedakan apa pun, karena r = 1. ':r<1?'Di sini hasil positif malah lebih mungkin untuk orang sehat. ':''}Kedua odds dihubungkan oleh satu perkalian: odds sesudah = r × odds sebelum.${P<.5&&r>1?' Buktinya mengarah ke sakit, tetapi sehat masih lebih mungkin.':''}`]
}])

define('duaUkuranLab','8.5',0,'p-lawan-posterior','Ubah data dan prior','Untuk dua sisi, H₀ berkata θ tepat 0,5. Peluang awalnya bisa kamu atur, dan sisanya tersebar merata. Untuk satu sisi, H₀ berkata θ paling besar 0,5, dan priornya seragam. Nilai‑p satu sisi dihitung di θ = 0,5, tempat ekornya paling besar.',[
  [{n:0,x:60,w:50},'60 dari 100','Dua sisi: nilai‑p sekitar 0,057, tetapi peluang posteriornya sekitar 0,523. Satu sisi: keduanya sekitar 0,02 sampai 0,03.','Lempar 400 kali, 55% angka'],
  [{n:2,x:55,w:50},'220 dari 400','Nilai‑p dua sisi sekitar 0,051, hampir sama dengan tadi. Peluang posteriornya malah naik ke sekitar 0,684.','Ganti peluang awalnya ke 10%'],
  [{n:2,x:55,w:10},'Prior yang berbeda','Nilai‑p tidak berubah, karena ia tidak memakai prior. Peluang posteriornya turun ke sekitar 0,194. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('n','Banyaknya lemparan',['100','200','400'],0)+range('x','Persentase angka',50,75,60,'%')+range('w','Peluang awal koin tepat seimbang',5,95,50,'%',5),({n,x,w})=>{
  const N=[100,200,400][n],k=N*x/100,f=j=>bino(N,.5,j),ekor=j=>{let s=0;for(let i=N;i>=j;i--)s+=f(i);return s},A=ekor(k),C=A-f(k),dua=k===N/2?1:2*A,f0=f(k),m1=1/(N+1),a=w/100*f0,b=(1-w/100)*m1,post=a/(a+b),satu=(A+ekor(k+1))/2,X=v=>16+v*280
  const V=[['dua sisi: nilai‑p',dua,1-dua,'var(--accent)'],['dua sisi: peluang posterior H₀',post,b/(a+b),'var(--gold)'],['satu sisi: nilai‑p',A,1-A,'var(--accent)'],['satu sisi: peluang posterior H₀',satu,1-satu,'var(--gold)']]
  const isi=V.map(([t,v,q,c],i)=>{const y=22+i*44+(i>1?10:0);return teks(16,y-6,t,'font-size="13"')+kotak(16,y,280,16,'fill="#fff" stroke="var(--edge)"')+kotak(16,y,Math.max(1.5,280*v),16,`fill="${c}" stroke="var(--contrast)"`)}).join('')+[0,.5,1].map(v=>teks(X(v),202,number(v),`text-anchor="${v===0?'start':v===1?'end':'middle'}" font-size="13"`)).join('')
  return [hint(`${k} angka dari ${N} lemparan. Nilai‑p dua sisi: peluang berjarak ${k-N/2} atau lebih dari ${N/2}, kalau koinnya seimbang. ${k===N/2?'Jaraknya 0, jadi semua hasil ikut dan nilai‑p‑nya 1.':'Kedua ekornya sama besar, jadi dua kali ekor kanan.'} Panjang batang dari 0 sampai 1. Nilai yang hampir 0 tetap digambar sebagai garis tipis.`)+svg(312,210,isi,V.map(v=>v[0]+' '+ekorTeks(v[1])).join(', ')+'.')
    +metrics(['Nilai‑p dua sisi',pasti(dua,1-dua),'kedua ekor'],['Posterior dua sisi',pasti(post,b/(a+b)),`awalnya ${number(w/100,2)}`],['Nilai‑p satu sisi',pasti(A,1-A),'ekor kanan'],['Posterior satu sisi',pasti(satu,1-satu),'prior seragam']),
    f0>m1?'Menurut H₀ data ini lebih mungkin daripada menurut lawannya yang tersebar merata. Jadi peluang posterior H₀ dua sisi naik dari peluang awalnya.':'Menurut H₀ data ini kurang mungkin daripada menurut lawannya yang tersebar merata. Jadi peluang posterior H₀ dua sisi turun dari peluang awalnya.']
}])

// Dua kelompok berisi 100 orang dengan peluang yang sama p: P(S₁ − S₂ ≥ d).
const SERATUS=seq(101,k=>lpilih(100,k))
const selisih=(p,d)=>{if(p<=0||p>=1)return d<=0?1:0;const B=seq(101,k=>Math.exp(SERATUS[k]+k*Math.log(p)+(100-k)*Math.log1p(-p)));let c=0,s=0;const F=B.map(b=>c+=b);for(let i=Math.max(0,d);i<=100;i++)s+=B[i]*F[Math.min(100,i-d)];return Math.min(1,s)}
// Daerah π kalau s dari 200 orang mengeklik. Setiap ekor dibuang kalau peluangnya paling besar b/2.
const masukAkal=(s,b)=>{const cari=(f,naik)=>{let a=0,c=1;for(let i=0;i<80;i++){const m=(a+c)/2;if((f(m)>b/2)===naik)c=m;else a=m}return (a+c)/2};return [s===0?0:cari(p=>betaInc(s,201-s,p)[0],true),s===200?1:cari(p=>betaInc(s+1,200-s,p)[1],false)]}
// Supremum P(S₁ − S₂ ≥ d) untuk π di antara a dan b: untuk d > 0 di π terdekat ke 1/2, untuk d ≤ 0 di π terjauh. Buktinya di panel rumus.
const puncakDi=(d,a,b)=>selisih(d>0?Math.min(b,Math.max(a,.5)):Math.abs(a-.5)>=Math.abs(b-.5)?a:b,d)
define('batasiLab','8.5',0,'batasi-p','Ubah data dan β','Setiap kelompok berisi 100 orang. π peluang klik yang sama untuk kedua kelompok, seperti kata H₀.',[
  [{a:9,b:1,c:0},'9 melawan 1, β = 0,001','Di seluruh H₀ supremumnya sekitar 0,144, di π = 0,5. Di daerah yang masuk akal hanya sekitar 0,052. Ditambah β, sekitar 0,053.','Ganti β ke 0,05'],
  [{a:9,b:1,c:2},'β terlalu besar','Daerahnya lebih sempit, tetapi biayanya 0,05. Hasilnya sekitar 0,082, lebih buruk daripada dengan β = 0,001.','Coba 54 melawan 46'],
  [{a:54,b:46,c:2},'54 melawan 46, β tetap 0,05','Hanya datanya yang berganti. Selisihnya tetap 8, tetapi sekarang π = 0,5 masuk akal. Supremumnya kembali ke sekitar 0,144. Ditambah β, hasilnya sekitar 0,194.','Kembalikan β ke 0,001'],
  [{a:54,b:46,c:0},'Datanya sama, β = 0,001','Hanya β yang turun, jadi hasilnya sekitar 0,145. Supremumnya tetap, karena puncak π = 0,5 ada di dalam daerah. Membatasi daerahnya tidak menurunkan apa pun, dan kamu tetap membayar β. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('a','Pesan baru: yang mengeklik',0,60,9,' orang')+range('b','Pesan lama: yang mengeklik',0,60,1,' orang')+pick('c','β',['0,001','0,01','0,05'],0),({a,b,c})=>{
  const be=[.001,.01,.05][c],d=a-b,[lo,hi]=masukAkal(a+b,be),semua=puncakDi(d,0,1),sempit=puncakDi(d,lo,hi),lewat=sempit+be>=1,pc=lewat?1:sempit+be,{X,Y,latar,sumbu}=bidang(0,1,1,{tx:[0,.25,.5,.75,1],ty:[0,.5,1],fy:v=>number(v*100)+'%',lab:'π, peluang klik',h:220,kiri:46,puncak:14}),jml=sempit+be,ujung=v=>v>0&&v<5e-5?ilmiah(v):number(v,4)
  const isi=latar+kotak(X(lo),14,Math.max(2,X(hi)-X(lo)),Y(0)-14,'fill="var(--gold)" fill-opacity=".35" stroke="var(--contrast)" stroke-dasharray="4 3"')+kurva(p=>selisih(p,d)/semua,X,Y,0,1,undefined,200)+sumbu+garis(46,Y(sempit/semua),300,Y(sempit/semua),PUTUS)
  return [hint(`Kurva: peluang selisihnya ${d<0?`−${-d}`:d} atau lebih, untuk setiap π. 100% di gambar berarti puncaknya, yaitu ${pasti(semua,1-semua)}. Bagian berwarna: π yang masih masuk akal. Garis putus-putus: supremum di bagian itu.`)+svg(312,220,isi,`Daerah ${ujung(lo)} sampai ${ujung(hi)}. Supremum seluruh H₀ ${lisan(semua,1-semua)}, supremum di daerah ${lisan(sempit,1-sempit)}.`)
    +metrics(['Nilai‑p biasa',pasti(semua,1-semua),'seluruh H₀'],['Dengan daerah',lewat?'1':sempit<5e-5?'≈ '+number(be,3):pasti(pc,1-pc),jml>1?'jumlahnya melebihi 1, jadi dipakai 1':lewat?'jumlahnya tepat 1':`${pasti(sempit,1-sempit).replace('≈ ','')} + ${number(be,3)}`],['Daerah π, dibulatkan',`${ujung(lo)} – ${ujung(hi)}`,`β = ${number(be,3)}`]),
    d<=0?'Pesan baru tidak lebih sering diklik di data ini. Nilai‑p biasa tepat 1. Di π = 0 atau π = 1 selisihnya selalu 0, dan itu sudah memenuhi syarat.':pc<semua?'Membatasi daerah menurunkan nilai‑p di sini. Tetapi β harus dipilih sebelum melihat data.':lo<=.5&&hi>=.5?'Membatasi daerah tidak menolong di sini, karena π = 0,5 ada di dalamnya. Biaya β hanya menambah.':'Membatasi daerah tidak menolong di sini. Supremumnya turun, tetapi kurang dari biaya β.']
}])
// Baris ringkas di atas pengatur ditulis learn.js sebagai "nama = nilai". Kalau nilainya hampiran atau batas, tanda samanya dibuang.
const rapikanStatus=new MutationObserver(M=>{for(const e of new Set(M.map(m=>m.target.nodeType===1?m.target:m.target.parentElement))){if(!e?.classList.contains('peek'))continue;const a=e.textContent,b=a.replace(/ = ([≈<>])/g,' $1');if(a!==b)e.textContent=b}})
if($('main'))rapikanStatus.observe($('main'),{childList:true,subtree:true})
init()
