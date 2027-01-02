'use strict'
// Alat gambar dan angka yang dipakai semua kegiatan Bab 9.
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
// Sampul Bab 9: pita di sekitar rata-rata empat botol. Setiap pita hasil undian. Urutannya sama setiap kali halaman dibuka.
labs.botol=root=>{
  root.innerHTML='<div class="kicker"></div><div class="layar"></div><div class="ket" role="status" aria-atomic="true"></div><div class="btns"><button type="button" class="go"></button><button type="button"></button></div>'
  // Rata-rata mesin 602 ml, simpangan baku isi satu botol 4 ml, empat botol per pengukuran. Pitanya rata-rata ± 4 ml.
  const MU=602,SB=4,LEBAR=4,N=20,KODE=957,[kiri,lain]=$$('button',root),PELUANG=2*Phi(2)-1
  const ukur=k=>{const u=acak(KODE,k),x=seq(4,()=>MU+SB*normalAcak(u));return {x,m:rata(x)}},memuat=p=>Math.abs(p.m-MU)<=LEBAR
  // tahap 0: mengukur. 1: meramal. 2: patokan dibuka.
  let tahap=0,ada=1,putaran=0,tebak=0
  const pita=b=>seq(N,i=>ukur(b*N+i)),kena=b=>pita(b).filter(memuat).length
  const satu=p=>`Pita ke-${ada}: sekitar ${number(p.m-LEBAR,1)} sampai ${number(p.m+LEBAR,1)} ml`
  const isi=(t,p,n,semua)=>t===0?`<b>${p}</b><small>${ada===1?'Tengahnya rata-rata keempat botol. Lebarnya 4 ml ke kiri dan 4 ml ke kanan. Titik kecil: isi setiap botol.':'Empat botol baru, jadi rata-ratanya lain dan pitanya bergeser. Mesinnya tidak disetel ulang, jadi rata-rata mesinnya tetap.'} Rata-rata mesin masih tertutup.</small>`
    :t===1?'<b>Ramalkan dulu</b><small>Ke-20 pita ini mengejar satu angka yang sama, yaitu rata-rata mesin. Angkanya masih tertutup. Menurutmu, apakah semua pita memuatnya?</small>'
    :`<div class="duaTebak"><div><small>Hasil undian putaran ini</small><b>${n} dari 20</b></div><div><small>Peluang satu pita, menurut model</small><b>${kira(PELUANG)}</b></div></div><small>Rata-rata mesin 602 ml. ${semua} Jumlahnya bisa berbeda di setiap putaran. Yang tetap adalah peluangnya.</small>`
  const ringkas=()=>{const a=seq(putaran+1,kena);return putaran?`Sejauh ini ${number(sum(a))} dari ${number(N*(putaran+1))} pita memuatnya.`:`Ramalanmu “${tebak?'ada yang meleset':'semua memuatnya'}” ${(a[0]<N)===!!tebak?'cocok':'tidak cocok'} dengan putaran ini.`}
  function gambarPita(){
    const P=pita(putaran).slice(0,ada),y=i=>9+i*8.2,buka=tahap===2
    // Skala biasanya 590 sampai 614 ml. Kalau ada pita yang lebih jauh, skalanya melebar ke dua sisi supaya lebar semua pita tetap terlihat utuh.
    let luas=12;while(P.some(p=>Math.abs(p.m-MU)+LEBAR>luas))luas+=4
    const X=skala(MU-luas,MU+luas,8,284),jarak=luas>16?8:4,tanda=seq(20,i=>MU-luas+2+i*jarak).filter(v=>v<=MU+luas)
    // Titik botol yang berdekatan ditaruh di baris lain. Letak mendatarnya tidak diubah.
    const baris=[];const titikBotol=x=>[...x].sort((a,b)=>a-b).map(v=>{let k=0;while(baris[k]!==undefined&&X(v)-baris[k]<10)k++;baris[k]=X(v);return `<circle cx="${X(v).toFixed(1)}" cy="${(y(0)+14+k*11).toFixed(1)}" r="3.6" fill="var(--gold)" stroke="var(--contrast)" stroke-width="1.2"/>`}).join('')
    return garis(8,176,284,176,'stroke="var(--ink)"')+tanda.map(v=>garis(X(v),176,X(v),181,'stroke="var(--ink)"')+teks(X(v),195,v,tengah+' font-size="13"')).join('')+teks(150,211,(luas>12?'isi, ml (skala dilebarkan)':'isi, ml')+(buka?' · garis tegak: mesin':''),tengah+' font-size="13" class="q"')
      +(ada===1?teks(150,92,'Pita berikutnya muncul di bawahnya.',tengah+' font-size="13" fill="var(--quiet)"'):'')
      +P.map((p,i)=>{const ya=!buka||memuat(p),w=ya?'var(--accent)':'var(--contrast)',baru=!buka&&tahap===0&&i===ada-1
        return garis(X(p.m-LEBAR),y(i),X(p.m+LEBAR),y(i),`stroke="${w}" stroke-width="${baru?5:3.4}"${ya?'':' stroke-dasharray="6 3"'}${!buka&&!baru?' stroke-opacity=".55"':''}`)}).join('')
      +(buka?garis(X(MU),2,X(MU),176,'stroke="var(--ink)" stroke-width="1.8"'):'')
      +P.map((p,i)=>{const ya=!buka||memuat(p),w=ya?'var(--accent)':'var(--contrast)',baru=!buka&&tahap===0&&i===ada-1
        return `<circle cx="${X(p.m).toFixed(1)}" cy="${y(i).toFixed(1)}" r="${baru?4:2.6}" fill="#fff" stroke="${w}" stroke-width="1.6"/>`
          +(baru&&ada===1?titikBotol(p.x):'')+(ya?'':garis(293,y(i)-3,299,y(i)+3,'stroke="var(--contrast)" stroke-width="1.8"')+garis(293,y(i)+3,299,y(i)-3,'stroke="var(--contrast)" stroke-width="1.8"'))}).join('')
  }
  function show(){
    const p=ukur(putaran*N+ada-1),n=tahap===2?kena(putaran):0
    $('.kicker',root).innerHTML=tahap===0?`Pengukuran ke-${ada}<br>4 botol, rata-rata ≈ ${number(p.m,1)} ml`:tahap===1?'20 pengukuran<br>masing-masing 4 botol':`Putaran ${putaran+1}<br>✕ meleset · ○ tengah pita`
    $('.layar',root).innerHTML=svg(306,214,gambarPita(),tahap===0?`${ada} pita. Pita terakhir dari ${number(p.m-LEBAR,1)} sampai ${number(p.m+LEBAR,1)} ml. Rata-rata mesin belum dibuka.`:tahap===1?'Dua puluh pita dengan lebar yang sama dan letak yang berbeda-beda. Rata-rata mesin belum dibuka.':`Rata-rata mesin 602 ml ditandai garis tegak. ${n} dari 20 pita memuatnya.`)
    // Salinan tersembunyi menahan tinggi keterangan, supaya tombolnya tidak bergeser. Isinya hanya contoh panjang kalimat.
    $('.ket',root).innerHTML=`<div class="tumpuk"><div class="tally3">${isi(tahap,satu(p),n,tahap===2?ringkas():'')}</div><div class="tally3" aria-hidden="true">${isi(2,'','20','Ramalanmu “semua memuatnya” tidak cocok dengan putaran ini.')}</div><div class="tally3" aria-hidden="true">${isi(0,'Pita ke-20: sekitar 600,0 sampai 600,0 ml')}</div></div>`
    kiri.textContent=['Ukur 4 botol lagi','Semua memuatnya','20 pita baru'][tahap];lain.textContent=['Ukur sampai 20 kali','Ada yang meleset','Mulai lagi'][tahap];lain.classList.toggle('go',tahap===1)
  }
  kiri.onclick=()=>{if(tahap===0){ada++;if(ada===N)tahap=1}else if(tahap===1){tebak=0;tahap=2}else putaran++;show()}
  lain.onclick=()=>{if(tahap===0){ada=N;tahap=1}else if(tahap===1){tebak=1;tahap=2}else{tahap=0;ada=1;putaran=0}show()}
  show()
}
// Baris ringkas di atas pengatur ditulis learn.js sebagai "nama = nilai". Kalau nilainya hampiran atau batas, tanda samanya dibuang.
const rapikanStatus=new MutationObserver(M=>{for(const e of new Set(M.map(m=>m.target.nodeType===1?m.target:m.target.parentElement))){if(!e?.classList.contains('peek'))continue;const a=e.textContent,b=a.replace(/ = ([≈<>])/g,' $1');if(a!==b)e.textContent=b}})
if($('main'))rapikanStatus.observe($('main'),{childList:true,subtree:true})
// §9.1 Penaksir selang, peluang cakupan, dan koefisien kepercayaan. Semua nilai dihitung, tanpa undian.
define('ujungLab','9.1',0,'ujung-selang','Ujung yang ikut dan yang tidak','Ganti bentuk selangnya atau geser calon beratnya.',[
  [{b:0,v:21},'Di tengah selang','21 kg ada di antara 20,3 dan 22,3. Ia masuk, apa pun jenis kurungnya.','Geser calonnya ke 22,3'],
  [{b:0,v:22.3},'Tepat di ujung kanan','Kurung siku, jadi ujungnya ikut. 22,3 masuk.','Ganti menjadi kurung biasa'],
  [{b:1,v:22.3},'Ujungnya dilepas','Kurung biasa, jadi 22,3 tidak masuk. Nilai yang sedikit lebih kecil, misalnya 22,2, masih masuk.','Batas atas saja, kurung siku'],
  [{b:3,v:22.3},'Hanya batas atas','Bentuknya menjadi (−∞; 22,3]. Kurung di kanan kembali siku, jadi 22,3 ikut lagi. Calonnya belum digeser.','Geser calonnya ke 18'],
  [{b:3,v:18},'Jauh di kiri','Bentuk selangnya tetap. 18 kg juga masuk, karena sisi kirinya tidak dibatasi. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('b','Bentuk selang',['[20,3; 22,3]','(20,3; 22,3)','[20,3; 22,3)','(−∞; 22,3]','[20,3; ∞)'],0)+range('v','Calon berat μ',18,24,21,' kg',.1),({b,v})=>{
  const V=Math.round(v*10),lo=b===3?-Infinity:203,hi=b===4?Infinity:223,kiriIkut=b!==1,kananIkut=b===0||b===3,masuk=(V>lo||(V===lo&&kiriIkut))&&(V<hi||(V===hi&&kananIkut)),X=skala(180,240,22,290),y=64,nama=['[20,3; 22,3]','(20,3; 22,3)','[20,3; 22,3)','(−∞; 22,3]','[20,3; ∞)'][b]
  const a=b===3?10:X(203),z=b===4?302:X(223)
  const isi=garis(10,y,302,y,'stroke="var(--edge)"')+garis(a,y,z,y,'stroke="var(--accent)" stroke-width="9"')+(b===3?'':titik(X(203),y,kiriIkut,'var(--accent)',8))+(b===4?'':titik(X(223),y,kananIkut,'var(--accent)',8))
    +[180,190,200,210,220,230,240].map(k=>garis(X(k),y+12,X(k),y+17,'stroke="var(--ink)"')+teks(X(k),y+33,number(k/10),tengah+' font-size="13"')).join('')+teks(156,y+54,'calon berat μ, kg',tengah+' font-size="13" class="q"')
    +`<path d="M${X(V).toFixed(1)} ${y-12} l-7 -13 h14 z" fill="var(--contrast)"/>`+teks(X(V),y-32,number(V/10),tengah+' font-size="14" font-weight="700"')
  const tepat=V===lo||V===hi
  return [hint('Garis tebal: nilai yang masuk. Bulatan penuh: ujungnya ikut. Bulatan kosong: ujungnya tidak ikut.'+(b>2?' Sisi yang tidak dibatasi berlanjut di luar gambar.':''))+svg(312,126,isi,`Selang ${nama}. Calon ${number(V/10)} kg ${masuk?'masuk':'tidak masuk'}.`)
    +metrics(['Calon μ',number(V/10)+' kg','yang diperiksa'],['Termasuk?',masuk?'Ya':'Tidak',nama]),
    tepat?`Calonnya tepat di ujung. ${masuk?'Kurungnya siku, jadi ia ikut.':'Kurungnya biasa, jadi ia tidak ikut.'}`:masuk?'Calonnya memenuhi setiap batas yang ada.':`Calonnya ${V<lo?'di bawah batas bawah':'di atas batas atas'}.`]
}])

define('koperLab','9.1',0,'koper','Menimbang koper','Ubah jangkauan rentang atau banyaknya bacaan. Simpangan baku satu bacaan 1 kg.',[
  [{w:1,n:4},'Satu kg ke setiap sisi','Galat bakunya 0,5 kg, jadi jangkauannya 2 galat baku. Peluang cakupannya sekitar 0,95.','Persempit menjadi 0,5 kg'],
  [{w:.5,n:4},'Separuh lebarnya','Jangkauannya tinggal 1 galat baku. Peluangnya turun menjadi sekitar 0,68.','Persempit sampai 0'],
  [{w:0,n:4},'Kembali ke satu titik','Lebarnya 0, jadi luasnya 0. Jawaban satu titik punya peluang 0 untuk tepat.','Jangkauan 0,5 kg, tetapi 16 bacaan'],
  [{w:.5,n:16},'Lebih banyak bacaan','Galat bakunya turun menjadi 0,25 kg. Jangkauan 0,5 kg sekarang 2 galat baku lagi, jadi peluangnya kembali sekitar 0,95. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('w','Jangkauan ke setiap sisi',0,2,1,' kg',.1)+range('n','Banyaknya bacaan n',1,16,4,' bacaan'),({w,n})=>{
  const W=Math.round(w*10)/10,g=1/Math.sqrt(n),z=W/g,q=2*ekorZ(z),p=z===0?0:z<2.5?pusat(z):1-q,f=t=>gauss(t/g)/g,m=rapih(f(0)*1.02),{X,Y,latar,sumbu}=bidang(-2.5,2.5,m,{tx:[-2,-1,0,1,2],ty:[0,m/2,m],lab:'selisih dari berat sebenarnya, kg',h:216,kiri:40,puncak:16})
  const isi=latar+luasan(f,X,Y,-W,W,UNGU,120)+kurva(f,X,Y,-2.5,2.5,undefined,260)+(W?garis(X(-W),Y(0),X(-W),Y(f(W)),'stroke="var(--accent)" stroke-width="2"')+garis(X(W),Y(0),X(W),Y(f(W)),'stroke="var(--accent)" stroke-width="2"'):garis(X(0),Y(0),X(0),Y(f(0)),'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="5 4"'))+sumbu
  return [hint(W?'Mendatar: rata-rata bacaan dikurangi berat sebenarnya. Tegak: kerapatan per kg, jadi boleh lebih dari 1. Peluang dibaca dari luasnya. Luas berwarna: rata-ratanya cukup dekat, jadi rentangnya memuat berat itu.':'Mendatar: rata-rata bacaan dikurangi berat sebenarnya. Tegak: kerapatan per kg, jadi boleh lebih dari 1. Garis putus-putus: satu titik saja. Di atas satu titik tidak ada luas, jadi peluangnya 0.')+svg(312,216,isi,`Sebaran rata-rata ${n} bacaan. Peluang jaraknya paling besar ${number(W)} kg ${lisan(p,q)}.`)
    +metrics(['Peluang cakupan',W?pasti(p,q):'0',`± ${number(W)} kg`],['Galat baku',bulatkan(g,3)+' kg',`1 ÷ akar ${n}`],['Lebar rentang',number(2*W)+' kg',`${kata(z).replace('sekitar ','≈ ')} galat baku per sisi`]),
    W===0?'Kalau rentangnya hanya satu titik, peluangnya 0 untuk n berapa pun. Menambah bacaan membuat rata-ratanya lebih dekat, tetapi tidak membuatnya tepat.':`Peluangnya hanya bergantung pada jangkauan dibagi galat baku. Berat koper yang sebenarnya tidak dipakai di hitungan ini.`]
}])

define('busLab','9.1',0,'dua-bus','Dikali atau ditambah','Ubah jarak antarbus, banyaknya hari, atau c. Y waktu tunggu terlama. Resep yang dikali selalu [Y, 2Y]. Resep yang ditambah [Y + c, Y + 5].',[
  [{t:10,n:5,c:0},'Bus setiap 10 menit','Bandingkan [Y, 2Y] dengan [Y, Y + 5]. Di θ ini cakupan keduanya sama persis, 31/32, jadi kedua titiknya berimpit.','Ubah menjadi setiap 40 menit'],
  [{t:40,n:5,c:0},'Bus setiap 40 menit','Bayangkan jalur lain, dengan lima catatan baru. Resep yang dikali tetap 31/32. Resep yang ditambah turun menjadi sekitar 0,487.','Ubah menjadi setiap 4 menit'],
  [{t:4,n:5,c:0},'Bus setiap 4 menit','Jalur lain lagi. Tambahan 5 menit melebihi seluruh jarak antarbus, jadi resep yang ditambah selalu memuat θ. Cakupannya 1.','Naikkan c menjadi 4'],
  [{t:4,n:5,c:4},'Ujung bawahnya ikut ditambah','Sekarang selangnya mulai dari Y + 4. Itu selalu melewati 4, kecuali kalau kamu tidak menunggu sama sekali. Cakupannya 0. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('t','Jarak antarbus yang sebenarnya θ',1,60,10,' menit')+range('n','Banyaknya hari n',1,10,5,' hari')+range('c','Tambahan bawah c',0,4,0,' menit'),({t,n,c})=>{
  const A=1-2**-n,bp=v=>Math.max(0,v),f=v=>bp(1-c/v)**n-bp(1-5/v)**n,q=f(t),{X,Y,latar,sumbu}=bidang(0,60,1,{tx:[0,10,20,30,40,50,60],ty:[0,.5,1],lab:'jarak antarbus θ, menit',h:216,kiri:38,puncak:14}),beda=seq(61,i=>i).filter(v=>v>0)
  const sama=Math.abs(A-q)<1e-12,arah=f(t+1)>q?'naik':'turun',P=[];for(let v=.02;v<60;v+=v<8?.04:.4)P.push(v);P.push(5,60);P.sort((a,b)=>a-b)
  const isi=latar+garis(X(0),Y(A),X(60),Y(A),'stroke="var(--accent)" stroke-width="3"')+`<path d="M${P.map(v=>X(v).toFixed(1)+' '+Y(f(v)).toFixed(1)).join('L')}" fill="none" stroke="var(--contrast)" stroke-width="2.6" stroke-dasharray="7 4"/>`+garis(X(t),Y(0),X(t),Y(Math.max(A,q)),'stroke="var(--muted)" stroke-dasharray="2 3"')+sumbu+titik(X(t),Y(A),true,'var(--accent)',5.5)+titik(X(t),Y(q),true,'var(--contrast)',5.5)
  return [hint(`Garis penuh: dikali, [Y, 2Y]. Garis putus-putus: ditambah, [${c?`Y + ${c}`:'Y'}, Y + 5]. Sumbu tegak: peluang cakupan. ${sama?'Kedua titik berimpit di θ yang kamu pilih.':'Titiknya menandai θ yang kamu pilih.'}`)+svg(312,216,isi,`Di θ = ${t} menit, resep yang dikali punya cakupan ${bulatTepat(A)} dan resep yang ditambah ${bulatTepat(q)}.`)
    +metrics(['Dikali',bulatTepat(A),`1 − (1/2)${atas(n)}`],['Ditambah',bulatTepat(q),t<=c?'θ tidak lebih dari c':t<5?'θ di bawah 5 menit':'θ sedikitnya 5 menit']),
    sama?(c===0&&t===10?'Di sini 5 menit tepat separuh θ. Jadi kedua resep meleset pada kejadian yang sama: semua waktu tunggu kurang dari 5 menit.':'Untuk θ ini peluang cakupannya sama. Selangnya sendiri tetap berbeda, dan keduanya bisa meleset pada hari-hari yang berbeda.')
      :q===0?(t<c?`Ujung bawahnya Y + ${c} sudah melebihi θ = ${t}, berapa pun lama menunggumu. Jadi selangnya tidak pernah memuat θ.`:`Ujung bawahnya Y + ${c} melebihi θ = ${t}, kecuali kalau kamu tidak menunggu sama sekali. Peluang untuk itu 0.`)
      :q===1?(t===5?'Y + 5 tidak pernah kurang dari θ. Keduanya sama hanya kalau Y = 0. Ujung bawahnya Y, dan Y tidak pernah lebih dari θ.':'Y + 5 selalu melebihi θ, karena Y tidak pernah negatif. Ujung bawahnya Y, dan Y tidak pernah lebih dari θ.')
      :t<=5?`Ujung atasnya Y + 5 tidak pernah kurang dari θ. Selangnya meleset hanya kalau ujung bawahnya melewati θ, yaitu kalau Y lebih dari ${t-c} menit.`
      :c===0?'Untuk θ di atas 5 menit, resep yang ditambah terus turun dan menuju 0. Resep yang dikali tidak berubah.'
      :`Dari θ = ${t} ke ${t+1} menit, cakupan resep yang ditambah ${arah}. ${arah==='naik'?'Jadi untuk c > 0 ia tidak selalu turun. Tetapi untuk θ yang makin besar ia akhirnya menuju 0.':'Untuk θ yang makin besar ia menuju 0.'}`]
}])
// §9.2 bagian 1: membalik uji. Semua nilai dihitung, tanpa undian.
// Titik dengan luas kanan p. f: fungsi yang turun.
const balikEkor=(f,p,a,b)=>{for(let i=0;i<200;i++){const c=(a+b)/2;if(f(c)>p)a=c;else b=c}return (a+b)/2}
const zKanan=p=>balikEkor(ekorZ,p,-9,9)
const tEkor=(v,t)=>t>=0?ekorT(v,t)/2:1-ekorT(v,-t)/2
const tKanan=(v,p)=>p===.5?0:p>.5?-tKanan(v,1-p):balikEkor(t=>tEkor(v,t),p,0,400)
const AA=[.1,.05,.01],ANAMA=['0,10','0,05','0,01']
const rentang=(a,b,d=3)=>`${number(a,d)} sampai ${number(b,d)}`
const panahKiri=(x,y,c)=>`<path d="M${x} ${y}l11 -6v12z" fill="${c}"/>`,panahKanan=(x,y,c)=>`<path d="M${x} ${y}l-11 -6v12z" fill="${c}"/>`

define('pitaLab','9.2',0,'pita','Satu pita untuk uji dan selang','Pilih yang dikunci, lalu geser data atau labelnya. Ada 25 bungkus, dan simpangan baku satu bungkus 1 gram.',[
  [{c:0,x:499.7,m:500,a:1},'Label dikunci di 500','Garis tebal mendatar: semua rata-rata sampel yang membuat label 500 tidak ditolak. Rata-rata kita, 499,7, ada di garis itu.','Sekarang kunci datanya'],
  [{c:1,x:499.7,m:500,a:1},'Data dikunci di 499,7','Titiknya tidak bergerak. Garis tebalnya sekarang tegak: semua label yang tidak ditolak oleh data ini. Label 500 ada di garis itu.','Geser labelnya ke 500,2'],
  [{c:1,x:499.7,m:500.2,a:1},'Label di luar selang','Titiknya keluar dari pita. Kalau kamu menguji 500,2 dengan data ini, label itu ditolak.','Ubah α menjadi 0,01'],
  [{c:1,x:499.7,m:500.2,a:2},'α lebih kecil, pita lebih lebar','Uji dengan α = 0,01 lebih jarang menolak, jadi lebih banyak label yang lolos. Sekarang 500,2 ikut masuk. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('c','Yang dikunci',['label μ₀','data x̄'],0)+range('x','Rata-rata sampel x̄',499,501,499.7,' gram',.05)+range('m','Label μ₀',499,501,500,' gram',.05)+pick('a','Taraf uji α',ANAMA,1),({c,x,m,a})=>{
  const K=498.4,M=501.6,px=Math.round(x*20)/20,pm=Math.round(m*20)/20,h=zKanan(AA[a]/2)*.2,d=Math.abs(Math.round((px-pm)*100))/100,masuk=d<=h,{X,Y,sumbu}=datar(K,M,K,M,{tx:[499,500,501],ty:[499,500,501],lx:'rata-rata sampel x̄, gram',ly:'label μ, gram',h:262,kiri:46})
  const isi=poligon([[K,K+h],[M-h,M],[M,M],[M,M-h],[K+h,K],[K,K]],X,Y,UNGU)+sumbu
    +(c===0?garis(X(K),Y(pm),X(M),Y(pm),'stroke="var(--muted)" stroke-dasharray="3 4"')+garis(X(Math.max(K,pm-h)),Y(pm),X(Math.min(M,pm+h)),Y(pm),'stroke="var(--contrast)" stroke-width="5"')
      :garis(X(px),Y(K),X(px),Y(M),'stroke="var(--muted)" stroke-dasharray="3 4"')+garis(X(px),Y(Math.max(K,px-h)),X(px),Y(Math.min(M,px+h)),'stroke="var(--accent)" stroke-width="5"'))+tanda(X(px),Y(pm))
  const p=c===0?pm:px
  return [hint('Pita berwarna: pasangan data dan label yang cocok menurut uji. Bulatan: pasanganmu sekarang. Garis tebal: semua yang lolos kalau satu sumbu dikunci.')+svg(312,262,isi,`Rata-rata ${number(px,2)} dan label ${number(pm,2)}. Pasangan ini ${masuk?'di dalam':'di luar'} pita.`)
    +metrics([c===0?'Rata-rata yang lolos':'Label yang lolos',`≈ ${rentang(p-h,p+h)}`,c===0?'gram, kumpulan data A(μ₀)':'gram, selang C'],['Jarak data dan label',bulatkan(d/.2,2),'galat baku'],['Keputusan',masuk?'tidak ditolak':'ditolak',`batas ${kata(h/.2,3).replace('sekitar ','≈ ')} galat baku`]),
    `Keputusannya sama, apa pun yang kamu kunci: ${masuk?'titiknya di dalam pita, jadi label itu tidak ditolak dan ada di dalam selang':'titiknya di luar pita, jadi label itu ditolak dan tidak ada di dalam selang'}.`]
}])

// Dua data eksponensial, kepercayaan 90%. r = T/λ. a dan b dari (9.2.6).
const EKSA=5.479174712316368,EKSB=.44132689536607306,EKSR=r=>r<=0?0:r*r*Math.exp(2-r)/4,EKSK=EKSR(EKSA)
define('kurvaLab','9.2',0,'dua-sumbu','Dua kurva dari satu rumus','Kunci λ₀ atau T, lalu geser yang lain. Dua baterai, kepercayaan 90%.',[
  [{c:0,t:8,l:4},'Parameternya dikunci di 4 jam','Sumbu mendatarnya data. Jumlah umur dari sekitar 1,77 sampai 21,92 jam tidak menolak λ₀ = 4. Hasil kita, 8 jam, tepat di puncak.','Sekarang kunci T di 8 jam'],
  [{c:1,t:8,l:4},'T dikunci di 8 jam','Sumbu mendatarnya sekarang parameter. Rata-rata umur dari sekitar 1,46 sampai 18,13 jam lolos.','Coba λ₀ = 1'],
  [{c:1,t:8,l:1},'Rata-rata yang terlalu kecil','Kalau rata-ratanya hanya 1 jam, jumlah 8 jam dari dua baterai terlalu besar. Rasionya sekitar 0,04, di bawah ambang.','T dua kali lipat, 16 jam'],
  [{c:1,t:16,l:1},'Selangnya ikut dua kali lipat','Sekarang dari sekitar 2,92 sampai 36,25 jam. Kedua ujungnya dikali dua, karena keduanya sebanding dengan T. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('c','Yang dikunci',['λ₀','T'],0)+range('t','Jumlah umur dua baterai T',1,16,8,' jam')+range('l','Rata-rata umur yang diduga λ₀',.5,7,4,' jam',.5),({c,t,l})=>{
  const f=c===0?v=>EKSR(v/l):v=>v<=0?0:EKSR(t/v),lo=c===0?EKSB*l:t/EKSA,hi=c===0?EKSA*l:t/EKSB,kini=c===0?t:l,r=t/l,g=EKSR(r),lolos=r>=EKSB&&r<=EKSA,{X,Y,latar,sumbu}=bidang(0,40,1,{tx:[0,10,20,30,40],ty:[0,.5,1],lab:c===0?'jumlah umur T, jam':'rata-rata umur λ, jam',h:222,kiri:38,puncak:16})
  const isi=latar+luasan(f,X,Y,lo,hi,UNGU,200)+kurva(f,X,Y,0,40,undefined,500)+garis(38,Y(EKSK),300,Y(EKSK),PUTUS)+garis(X(lo),Y(0),X(hi),Y(0),'stroke="var(--accent)" stroke-width="6"')+sumbu+titik(X(lo),Y(EKSK),true,'var(--contrast)',5)+titik(X(hi),Y(EKSK),true,'var(--contrast)',5)+tanda(X(kini),Y(g))
  return [hint('Sumbu tegak: rasio likelihood, paling besar 1. Garis putus-putus: ambang, sekitar 0,231. Arsiran menandai yang lolos. Luasnya bukan peluang. Bulatan: pilihanmu.')+svg(312,222,isi,`Rasio likelihood ${lisan(g)}. Yang lolos dari ${number(lo,2)} sampai ${number(hi,2)}.`)
    +metrics([c===0?'T yang lolos':'λ yang lolos',`≈ ${rentang(lo,hi,2)}`,'jam'],['T ÷ λ₀',bulatkan(r,3),'harus ≈ 0,441 sampai 5,479'],['Rasio likelihood',bulatTepat(g,3),lolos?'λ₀ tidak ditolak':'λ₀ ditolak']),
    `Yang menentukan hanya T ÷ λ₀. ${r>EKSA?'Jumlah umurnya terlalu besar untuk λ₀ ini.':r<EKSB?'Jumlah umurnya terlalu kecil untuk λ₀ ini.':'Nilainya ada di antara kedua batas, jadi pasangan ini lolos.'} Mengganti yang dikunci tidak mengubah keputusan, hanya mengganti sumbunya.`]
}])

define('satuSisiLab','9.2',0,'ganti-alternatif','Alternatif menentukan bentuk selang','Ganti alternatifnya atau geser label yang diuji. Derajat bebasnya 8, dan α = 0,05.',[
  [{h:1,m:24.5},'Curiga labelnya terlalu besar','Dengan H₁: μ < μ₀, uji ini menolak label yang terlalu besar untuk datanya. 24,5 masih lolos.','Naikkan labelnya ke 25'],
  [{h:1,m:25},'Label 25','Datanya 2 galat baku di bawah label. Batasnya sekitar 1,86, jadi 25 ditolak.','Ganti ke H₁ dua sisi'],
  [{h:0,m:25},'Curiga ke dua arah','Dengan H₁: μ ≠ μ₀, peluang salah tolaknya dibagi ke dua sisi, jadi batasnya sekitar 2,31. Sekarang 25 lolos lagi. Tetapi label yang terlalu kecil bisa ditolak.','Ganti ke H₁: μ > μ₀'],
  [{h:2,m:25},'Curiga labelnya terlalu kecil','Dengan H₁: μ > μ₀, uji ini hanya mencurigai label yang terlalu kecil. Hasilnya batas bawah, sekitar 23,07. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('h','Alternatif H₁',['μ ≠ μ₀','μ < μ₀','μ > μ₀'],1)+range('m','Label yang diuji μ₀',22,26,24.5,' gram',.1),({h,m})=>{
  const M=Math.round(m*10)/10,t=(24-M)/.5,k=tKanan(8,h===0?.025:.05),tolak=h===0?Math.abs(t)>k:h===1?t<-k:t>k,lo=h===1?-Infinity:24-k*.5,hi=h===2?Infinity:24+k*.5
  const X=skala(21.6,26.4,10,302),XT=skala(-4.8,4.8,10,302),y1=58,y2=146,T='stroke="var(--contrast)" stroke-width="8" stroke-opacity=".75"'
  const sb=(f,a,y,n)=>a.map(v=>garis(f(v),y+10,f(v),y+15,'stroke="var(--ink)"')+teks(f(v),y+30,number(v),tengah+' font-size="13"')).join('')+teks(156,y-22,n,tengah+' font-size="13" class="q"')
  const isi=sb(XT,[-4,-2,0,2,4],y1,'nilai t, kalau labelnya μ₀')+garis(10,y1,302,y1,'stroke="var(--edge)"')+(h!==2?garis(10,y1,XT(-k),y1,T):'')+(h!==1?garis(XT(k),y1,302,y1,T):'')+`<circle cx="${XT(t).toFixed(1)}" cy="${y1}" r="6.5" fill="var(--gold)" stroke="var(--contrast)" stroke-width="2"/>`
    +sb(X,[22,23,24,25,26],y2,'label μ₀ yang lolos, gram')+garis(10,y2,302,y2,'stroke="var(--edge)"')+garis(h===1?18:X(lo),y2,h===2?294:X(hi),y2,'stroke="var(--accent)" stroke-width="8"')+(h===1?panahKiri(6,y2,'var(--accent)'):titik(X(lo),y2,true,'var(--accent)',6))+(h===2?panahKanan(306,y2,'var(--accent)'):titik(X(hi),y2,true,'var(--accent)',6))+tanda(X(M),y2)
  const hasil=h===0?'≈ '+rentang(lo,hi,2):h===1?'paling besar ≈ '+number(hi,2):'paling kecil ≈ '+number(lo,2)
  return [hint('Garis atas: nilai t. Bagian tebal di tepi: daerah tolak. Garis bawah: label yang tidak ditolak. Panah berarti berlanjut tanpa batas. Bulatan kuning: label yang kamu uji.')+svg(312,182,isi,`Label ${number(M)} memberi t ${number(t,2)} dan ${tolak?'ditolak':'tidak ditolak'}. Label yang lolos ${hasil.replace('≈','sekitar')} gram.`)
    +metrics(['Nilai t',number(t,2),`batas ≈ ${h===0?'±':h===1?'−':''}${number(k,3)}`],['Keputusan',tolak?'ditolak':'tidak ditolak',`μ₀ = ${number(M)} gram`],['Label yang lolos',hasil,'gram']),
    h===0?'Dua batas, karena uji ini menolak di kedua sisi. Masing-masing sisi mendapat peluang 0,025.':h===1?'Hanya ada batas atas. Label yang kecil, seperti 22, tidak ditolak, karena uji ini tidak mencurigainya.':'Hanya ada batas bawah. Label yang besar, seperti 26, tidak ditolak, karena uji ini tidak mencurigainya.']
}])

// Binomial n = 10, α = 0,05. Batas bawah: P(T ≤ t − 1) = 0,95. Dihitung sekali.
const bawahBino=(n,t,a)=>t===0?0:balikEkor(p=>betaInc(t,n-t+1,p)[1],1-a,0,1)
const TANGGA=seq(11,t=>bawahBino(10,t,.05)),sampaiBino=(n,k,p)=>k<0?0:k>=n?1:betaInc(k+1,n-k,p)[1]
// Panah penunjuk dari atas, kiri, atau kanan. Ujungnya menunjuk titik, tetapi tidak menutupinya.
const panahPilih=(x,y,arah)=>`<path d="M${x.toFixed(1)} ${y.toFixed(1)}${['l-6 -11h12z','l-11 -6v12z','l11 -6v12z'][arah]}" fill="var(--gold)" stroke="var(--contrast)" stroke-width="1.5"/>`
define('tanggaLab','9.2',0,'tangga-biji','Tangga untuk sepuluh biji','Pilih yang dikunci, lalu geser peluang tumbuh atau banyaknya biji yang tumbuh.',[
  [{c:0,p:60,t:8},'Peluang yang diuji 0,6','Hasil 0 sampai 8 lolos. Peluangnya sekitar 0,954. Kalau berhenti di 7, peluangnya baru sekitar 0,833.','Naikkan p₀ sedikit, ke 0,65'],
  [{c:0,p:65,t:8},'Tangganya naik satu anak','Untuk p₀ = 0,65, hasil 0 sampai 8 baru berpeluang sekitar 91,4%. Supaya sedikitnya 95%, hasil 9 ikut diloloskan, dan jumlahnya menjadi sekitar 98,65%. Hasil 8 tetap lolos.','Kunci hasilnya di 8 biji'],
  [{c:1,p:65,t:8},'Baca mendatar','Semua p₀ di atas sekitar 0,493 lolos untuk 8 biji. Bulatan kosong: titik itu sendiri tidak ikut.','Kalau semua 10 biji tumbuh'],
  [{c:1,p:65,t:10},'Sepuluh dari sepuluh','Batas bawahnya sekitar 0,741, bukan 1. p₀ = 0,65 sekarang ditolak. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('c','Yang dikunci',['p₀','hasil t'],0)+range('p','Peluang tumbuh yang diuji p₀',0,100,60,'%')+range('t','Biji yang tumbuh t',0,10,8,' dari 10'),({c,p,t})=>{
  const P=p/100,k=seq(11,i=>i).find(i=>sampaiBino(10,i,P)>=.95),L=TANGGA[t],lolos=t<=k,{X,Y,sumbu}=datar(0,1,0,10,{tx:[0,.25,.5,.75,1],ty:[0,2,4,6,8,10],lx:'peluang tumbuh p₀',ly:'biji yang tumbuh',h:262,kiri:34,atasY:28})
  const anak=seq(11,i=>{const a=TANGGA[i],b=i===10?1:TANGGA[i+1];return garis(X(a),Y(i),X(b),Y(i),'stroke="var(--ink)" stroke-width="2"')+(i?titik(X(a),Y(i),false,'var(--ink)',2.8):'')+(i<10?titik(X(b),Y(i),true,'var(--ink)',2.8):'')}).join('')
  const isi=sumbu+(c===0?garis(X(P),Y(0),X(P),Y(10),'stroke="var(--muted)" stroke-dasharray="3 4"')+seq(11,i=>kotak(X(P)-6,Y(i)-6,12,12,i<=k?'fill="var(--selected)" stroke="var(--accent)" stroke-width="1.8"':'fill="#fff" stroke="var(--contrast)" stroke-width="1.8" stroke-dasharray="3 2"')).join('')
    :garis(X(0),Y(t),X(1),Y(t),'stroke="var(--muted)" stroke-dasharray="3 4"')+garis(X(L),Y(t),X(1),Y(t),'stroke="var(--accent)" stroke-width="6"'))+anak+(c===1?titik(X(L),Y(t),t===0,'var(--accent)',5.5)+titik(X(1),Y(t),true,'var(--accent)',5.5):'')+(c===1?panahPilih(X(P),Y(t)-9,0):P>.9?panahPilih(X(P)-10,Y(t),1):panahPilih(X(P)+10,Y(t),2))
  return [hint(c===0?'Tangga: hasil terbesar yang lolos untuk setiap p₀. Kotak berwarna: hasil yang lolos. Kotak putus-putus: hasil yang ditolak. Panah kuning: pilihanmu.':'Tangga: hasil terbesar yang lolos untuk setiap p₀. Garis tebal mendatar: p₀ yang lolos untuk hasilmu. Bulatan kosong: ujungnya tidak ikut. Panah kuning: pilihanmu.')+svg(312,262,isi,`Untuk p nol ${number(P,2)} hasil terbesar yang lolos ${k}. Untuk ${t} biji, p nol yang lolos ${t?'lebih dari sekitar '+number(L,4):'semuanya'}.`)
    +metrics(['Hasil terbesar yang lolos',`k(p₀) = ${k}`,`p₀ = ${number(P,2)}`],['P(T ≤ k)',bulatTepat(sampaiBino(10,k,P)),'sedikitnya 0,95'],['P(T ≤ k − 1)',k===0?'0':bulatTepat(sampaiBino(10,k-1,P)),'kurang dari 0,95'],['p₀ yang lolos',t?`di atas ≈ ${number(L,4)}`:'semua, 0 sampai 1',`kalau ${t} biji tumbuh`]),
    `${t} biji dan p₀ = ${number(P,2)}: ${lolos?`tidak ditolak, karena ${t} tidak lebih dari ${k}`:`ditolak, karena ${t} lebih dari ${k}`}. ${t===0?'Hasil 0 tidak pernah ditolak oleh uji ini.':`Dibaca dari selang: ${number(P,2)} ${lolos?'lebih besar dari':'tidak lebih dari'} ${kata(L,4)}.`}`]
}])
// §9.2 bagian 2: besaran pivot.
const gInv=(a,p)=>balikEkor(x=>gammaInc(a,x)[1],p,0,400)
const khiKanan=(v,p)=>p<=0?Infinity:p>=1?0:2*gInv(v/2,p)
const KA=khiKanan(20,.975),KB=khiKanan(20,.025)
define('pivotLab','9.2',0,'mana-pivot','Tiga besaran dari sepuluh baterai','Pilih besarannya, lalu geser rata-rata umur baterai. Kurva putus-putus: keadaan pembanding, rata-rata 4 jam.',[
  [{q:0,l:4},'Jumlah umur T','Mulai dari rata-rata 4 jam. Peluang T ada di antara kedua garis tegak 0,95.','Ubah rata-ratanya menjadi 6 jam'],
  [{q:0,l:6},'T ikut bergeser','Kurvanya pindah dan melebar. Peluang di antara garis yang sama tinggal sekitar 0,70. Jadi T bukan pivot.','Coba selisihnya, T − 10λ'],
  [{q:1,l:6},'Selisih dari rata-rata','Nilai harapannya sekarang tetap 0, tetapi lebarnya masih berubah. Peluangnya sekitar 0,80. Ini juga bukan pivot.','Coba rasionya, 2T/λ'],
  [{q:2,l:6},'Rasio','Kedua kurva berimpit. Untuk λ berapa pun peluangnya tetap 0,95. Inilah pivotnya. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('q','Besaran',['T','T − 10λ','2T/λ'],0)+range('l','Rata-rata umur yang sebenarnya λ',1,9,4,' jam',.5),({q,l})=>{
  const f=v=>x=>q===0?gammaPdf(10,v)(x):q===1?gammaPdf(10,v)(x+10*v):gammaPdf(10,2)(x),geser=q===1?40:0,a=q===2?KA:KA*2-geser,b=q===2?KB:KB*2-geser,ke1=x=>q===0?x/l:q===1?(x+10*l)/l:x/2,A=gammaInc(10,Math.max(0,ke1(a))),Z=gammaInc(10,ke1(b)),P=Math.max(0,Z[0]-A[0]),sisa=A[0]+Z[1]
  const [p0,p1]=q===0?[0,130]:q===1?[-50,70]:[0,50],top=rapih(Math.max(f(l)(q===0?9*l:q===1?-l:18),f(4)(q===0?36:q===1?-4:18))*1.03),{X,Y,latar,sumbu}=bidang(p0,p1,top,{tx:q===0?[0,40,80,120]:q===1?[-40,0,40]:[0,10,20,30,40,50],ty:[0,top/2,top],lab:['jumlah umur T, jam','T − 10λ, jam','2T/λ, tanpa satuan'][q],h:218,kiri:46,puncak:16})
  const isi=latar+luasan(f(l),X,Y,a,b,UNGU,200)+kurva(f(l),X,Y,p0,p1,undefined,300)+kurva(f(4),X,Y,p0,p1,PUTUS,300)+garis(X(a),16,X(a),Y(0),'stroke="var(--ink)" stroke-width="1.5"')+garis(X(b),16,X(b),Y(0),'stroke="var(--ink)" stroke-width="1.5"')+sumbu
  return [hint(`Kurva penuh: kerapatan ${['T','T − 10λ','2T/λ'][q]} untuk λ pilihanmu. Kurva putus-putus: untuk λ = 4. Kedua garis tegak tidak ikut digeser.`)+svg(312,218,isi,`Peluang besaran ini di antara kedua garis ${lisan(P,sisa)} untuk lambda ${number(l)}.`)
    +metrics(['Peluang di antara garis',q===2||l===4?'0,95':bulatTepat(P),`λ = ${number(l)} jam`],['Kedua garis',`≈ ${rentang(a,b,2)}`,q===2?'tanpa satuan':'jam']),
    q===2?'Sebaran 2T/λ sama untuk setiap λ, yaitu khi-kuadrat dengan derajat bebas 20.':l===4?'Ini keadaan pembandingnya. Ubah λ untuk melihat apakah kurvanya tetap di tempat.':q===0?'Kurvanya bergantung pada λ, jadi dua garis yang sama tidak bisa dipakai untuk semua λ.':'Pengurangan membuat nilai harapannya tetap 0. Puncak dan lebarnya masih bergantung pada λ. Untuk parameter skala, yang dicari adalah rasio.']
}])

define('ragamLab','9.2',0,'bagi-ekor','Selang 95% untuk ragam gula','Ubah bagian peluang meleset yang ditaruh di ekor kiri. Sisanya masuk ke ekor kanan. Ada 9 kotak, dan s = 1,5 gram.',[
  [{k:2.5,r:0},'Dibagi rata','Kedua ekor mendapat 2,5%. Selang ragamnya sekitar 1,03 sampai 8,26.','Pindahkan ke kiri: 4% dan 1%'],
  [{k:4,r:0},'Lebih banyak di kiri','Kedua ujungnya turun, tetapi ujung atas turun lebih jauh. Selangnya memendek menjadi sekitar 6,20.','Taruh semuanya di kiri'],
  [{k:5,r:0},'Semua di ekor kiri','Ekor kanannya 0, jadi tidak ada batas bawah yang positif. Selangnya di atas 0 sampai sekitar 6,59. Panjangnya naik lagi.','Taruh semuanya di kanan'],
  [{k:0,r:0},'Semua di ekor kanan','Ekor kirinya 0, jadi ragamnya tidak punya batas atas. Cakupannya tetap 95%. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('k','Peluang di ekor kiri',0,5,2.5,'%',.25)+pick('r','Parameter',['σ²','σ'],0),({k,r})=>{
  const ak=Math.round(k*100)/1e4,an=(500-Math.round(k*100))/1e4,a=khiKanan(8,1-ak),b=khiKanan(8,an),u=v=>r?Math.sqrt(v):v,lo=b===Infinity?0:u(18/b),hi=a===0?Infinity:u(18/a),f=gammaPdf(4,2),{X,Y,latar,sumbu}=bidang(0,24,.12,{tx:[0,4,8,12,16,20,24],ty:[0,.05,.1],lab:'(n − 1)S²/σ²',h:196,kiri:42,puncak:14})
  const isi=latar+(a>0?luasan(f,X,Y,0,a,EMAS):'')+luasan(f,X,Y,a,Math.min(24,b),UNGU,160)+(b<24?luasan(f,X,Y,b,24,EMAS):'')+kurva(f,X,Y,0,24,undefined,240)+(a>0?garis(X(a),14,X(a),Y(0),'stroke="var(--ink)" stroke-width="1.5"'):'')+(b<24?garis(X(b),14,X(b),Y(0),'stroke="var(--ink)" stroke-width="1.5"'):'')+sumbu
  const maks=r?5:17,XB=skala(0,maks,42,294),y=222,luar=hi===Infinity,isi2=garis(42,y,300,y,'stroke="var(--edge)"')+garis(XB(lo),y,luar?294:XB(hi),y,'stroke="var(--accent)" stroke-width="8"')+titik(XB(lo),y,lo>0,'var(--accent)',5.5)+(luar?panahKanan(308,y,'var(--accent)'):titik(XB(hi),y,true,'var(--accent)',5.5))+(r?[0,1,2,3,4,5]:[0,4,8,12,16]).map(v=>garis(XB(v),y+8,XB(v),y+13,'stroke="var(--ink)"')+teks(XB(v),y+28,v,tengah+' font-size="13"')).join('')+teks(168,y+45,r?'simpangan baku σ, gram':'ragam σ², gram²',tengah+' font-size="13" class="q"')
  const sat=r?'gram':'gram²',nama=r?'σ':'σ²'
  return [hint(`Atas: kerapatan pivot. Kuning: ekor, yaitu saat selangnya meleset. Bawah: selang yang dihasilkan.${luar?' Panah: tidak ada batas atas.':lo===0?' Bulatan kosong di 0: nol sendiri tidak ikut.':''}`)+svg(312,272,isi+isi2,`Ekor kiri ${number(ak*100,2)} persen, ekor kanan ${number(an*100,2)} persen. Selang dari ${number(lo,3)} sampai ${hi===Infinity?'tak hingga':number(hi,3)}.`)
    +metrics(['Ekor kiri dan kanan',`${number(ak*100,2)}% dan ${number(an*100,2)}%`,'jumlahnya selalu 5%'],['Selang',hi===Infinity?`mulai ≈ ${number(lo,3)}`:lo===0?`di atas 0 sampai ≈ ${number(hi,3)}`:`≈ ${rentang(lo,hi,3)}`,hi===Infinity?sat+', tanpa batas atas':sat],['Panjang',hi===Infinity?'tak hingga':bulatkan(hi-lo,3),sat]),
    `Cakupannya 95% untuk setiap pembagian. ${k===0?`Batas kiri pivotnya 0. Pivot yang sangat kecil berasal dari ${nama} yang sangat besar, jadi ${nama} tidak punya batas atas.`:k===5?`Batas kanan pivotnya tak hingga. Jadi data ini tidak memberi batas bawah yang positif untuk ${nama}. Nol hanya tepi, karena menurut model ${nama} harus positif.`:`Ekor kiri pivot menentukan ujung atas selang, karena ${nama} ada di bawah garis bagi.`}`]
}])
// §9.2 bagian 3: Sterne, CDF kontinu, CDF cacah.
const STEP=.442,bino3=p=>[0,1,2,3].map(k=>binom(3,p,k))
// Urutan: paling mungkin dulu. Kalau seri, yang lebih dekat ke tengah dulu.
const sterneA=p=>{const P=bino3(p),U=[0,1,2,3].sort((a,b)=>Math.abs(P[b]-P[a])>1e-13?P[b]-P[a]:Math.abs(a-1.5)-Math.abs(b-1.5));let s=0;const o=[];for(const k of U){if(s>=STEP-1e-13)break;o.push(k);s+=P[k]}return [o,s,P]}
const S1=1-Math.cbrt(STEP),PUNCAK1=p=>3*p*(1-p)**2,S2=balikEkor(p=>-PUNCAK1(p),-STEP,0,1/3),S3=balikEkor(PUNCAK1,STEP,1/3,1),S4=1/(1+Math.sqrt(3))
// Potongan C(x): [kiri, kanan, kiri ikut, kanan ikut].
const STERNEC=[[[0,S2,1,0],[S3,S4,0,0]],[[S1,1-S4,0,1]],[[S4,1-S1,1,0]],[[1-S4,1-S3,0,0],[1-S2,1,0,1]]]
define('sterneLab','9.2',0,'urut-peluang','Daerah lolos untuk tiga lemparan','Geser p. Targetnya 0,442. Batang berwarna adalah hasil yang diambil.',[
  [{p:.3},'p = 0,3','Yang paling mungkin adalah 1 bola, tetapi 0,441 belum sampai 0,442. Jadi 0 bola ikut diambil.','Naikkan sedikit, ke 0,33'],
  [{p:.33},'p = 0,33','Satu bola saja sudah cukup, sekitar 0,444. Hasil 0 keluar.','Naikkan lagi, ke 0,364'],
  [{p:.364},'p = 0,364','Hasil 1 tidak cukup lagi, dan temannya masih 0. Jadi 0 masuk untuk kedua kalinya.','Naikkan ke 0,37'],
  [{p:.37},'p = 0,37','Hasil 2 sekarang lebih mungkin dari 0. Hasil 0 keluar, dan kali ini tidak kembali. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('p','Peluang satu lemparan masuk p',0,1,.3,'',.001),({p})=>{
  const v=Math.round(p*1000)/1000,[A,s,P]=sterneA(v),{X,Y,latar,sumbu}=bidang(-.6,3.6,1,{tx:[0,1,2,3],ty:[0,.5,1],lab:'bola yang masuk',h:176,kiri:46,puncak:12}),XP=skala(0,1,46,290),y0=206,dy=19
  const isi=latar+P.map((q,k)=>q>0?kotak(X(k-.32),Y(q),X(.64)-X(0),Y(0)-Y(q),A.includes(k)?UNGU:'fill="#fff" stroke="var(--contrast)" stroke-dasharray="4 3"'):'').join('')+sumbu
  const ruas=(C,x0,y)=>C.map(([a,b,i,j])=>b-a<.01?kotak(x0(a),y-7,x0(b)-x0(a),14,'fill="var(--contrast)"'):garis(x0(a),y,x0(b),y,'stroke="var(--accent)" stroke-width="7"')+titik(x0(a),y,!!i,'var(--accent)',3.4)+titik(x0(b),y,!!j,'var(--accent)',3.4)).join('')
  const pita=STERNEC.map((C,x)=>teks(40,y0+x*dy+4.5,x,kanan+' font-size="13"')+garis(46,y0+x*dy,290,y0+x*dy,'stroke="var(--line)"')+ruas(C,XP,y0+x*dy)+(A.includes(x)?teks(309,y0+x*dy+4.5,'✓',kanan+' font-size="14" font-weight="700"'):'')).join('')
    +garis(XP(v),y0-12,XP(v),y0+3*dy+10,'stroke="var(--ink)" stroke-width="1.2" stroke-dasharray="3 3"')+[0,.25,.5,.75,1].map(t=>garis(XP(t),y0+3*dy+12,XP(t),y0+3*dy+17,'stroke="var(--ink)"')+teks(XP(t),y0+3*dy+32,number(t),tengah+' font-size="13"')).join('')+teks(168,y0+3*dy+49,'p yang lolos untuk setiap hasil',tengah+' font-size="13" class="q"')
  // Perbesaran potongan sempit, dengan koordinat yang sebenarnya.
  const kananya=v>.5,zx=kananya?3:0,z0=kananya?.63:.36,XZ=skala(z0,z0+.01,46,290),yz=358,[za,zb]=kananya?STERNEC[3][0]:STERNEC[0][1],dalam=v>=z0-1e-9&&v<=z0+.01+1e-9
  const lup=teks(4,yz-22,`Diperbesar: hasil ${zx}, p dari ${number(z0)} sampai ${number(z0+.01)}`,'font-size="13"')+teks(40,yz+4.5,zx,kanan+' font-size="13"')+garis(46,yz,290,yz,'stroke="var(--line)"')+garis(XZ(za),yz,XZ(zb),yz,'stroke="var(--contrast)" stroke-width="9"')+titik(XZ(za),yz,false,'var(--contrast)',4)+titik(XZ(zb),yz,false,'var(--contrast)',4)+(dalam?garis(XZ(v),yz-14,XZ(v),yz+12,'stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="3 3"'):'')+[0,.005,.01].map(t=>garis(XZ(z0+t),yz+12,XZ(z0+t),yz+17,'stroke="var(--ink)"')+teks(XZ(z0+t),yz+32,number(z0+t),tengah+' font-size="13"')).join('')
  const urut=[0,1,2,3].filter(k=>P[k]>0).sort((a,b)=>P[b]-P[a]||Math.abs(a-1.5)-Math.abs(b-1.5))
  return [hint('Atas: peluang setiap hasil. Batang berwarna diambil, batang putus-putus tidak. Bawah: himpunan C(x) untuk x = 0, 1, 2, 3. Tanda ✓: hasil yang lolos di p ini. Potongan yang sangat sempit digambar lebih tinggi, lalu diperbesar di bawahnya.')+svg(312,394,isi+pita+lup,`Di p ${number(v,3)} hasil yang diambil ${A.slice().sort().join(' dan ')}.`)
    +metrics(['Daerah lolos A(p)',himpunan(A.slice().sort()),`p = ${number(v,3)}`],['Peluangnya',bulatTepat(s),'sedikitnya 0,442'],['Urutan peluang',urut.join(', '),'dari yang paling mungkin']),
    `${A.length===1?`Hasil ${A[0]} sendirian sudah cukup.`:`Hasil ${A[0]} sendirian berpeluang ${kata(P[A[0]],4)}, belum cukup, jadi hasil ${A[1]} ditambahkan.`} ${A.includes(0)?'Hasil 0 lolos di p ini.':'Hasil 0 tidak lolos di p ini.'}`]
}])

define('geserLab','9.2',0,'dua-garis','Peringkat pengantaran tercepat','Ubah jatah ekor atau banyaknya pengantaran. Yang tercepat tetap 2,5 jam.',[
  [{a:5,n:4},'Jatah sama, 5% dan 5%','Kurva memotong kedua garis di sekitar 2,49 dan 1,75 jam.','Beri semua jatah ke α₂'],
  [{a:0,n:4},'Ujung atas tepat di 2,5','α₁ = 0, jadi garis bawah menempel di 0. μ tidak bisa lebih dari catatan tercepat, jadi ujung atasnya 2,5. Selangnya lebih pendek.','Beri semua jatah ke α₁'],
  [{a:10,n:4},'Tanpa batas bawah','α₂ = 0, jadi garis atas ada di 1. Kurvanya tidak pernah sampai ke sana. Data tidak memberi batas bawah untuk μ.','Coba 10 pengantaran'],
  [{a:5,n:10},'Lebih banyak pengantaran','Jatahnya kembali 5% dan 5%. Kurvanya lebih curam, jadi kedua titik potong berdekatan. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('a','Jatah ekor bawah α₁',0,10,5,'%')+range('n','Banyaknya pengantaran n',2,12,4),({a,n})=>{
  const a1=a/100,a2=(10-a)/100,F=m=>m>=2.5?0:1-Math.exp(-n*(2.5-m)),U=2.5+Math.log1p(-a1)/n,L=a2===0?-Infinity:2.5+Math.log(a2)/n,{X,Y,latar,sumbu}=bidang(0,3,1,{tx:[0,.5,1,1.5,2,2.5,3],ty:[0,.5,1],lab:'waktu minimum μ, jam',h:222,kiri:40,puncak:16})
  const isi=latar+garis(40,Y(a1),300,Y(a1),PUTUS)+garis(40,Y(1-a2),300,Y(1-a2),PUTUS)+kurva(F,X,Y,0,2.5,undefined,300)+kurva(F,X,Y,2.5,3,undefined,2)+sumbu+garis(a2===0?X(0):X(L),Y(0),X(U),Y(0),'stroke="var(--accent)" stroke-width="6"')+(a2===0?panahKiri(40,Y(0),'var(--accent)'):garis(X(L),Y(0),X(L),Y(1-a2),'stroke="var(--muted)" stroke-dasharray="3 4"')+titik(X(L),Y(1-a2),true,'var(--contrast)',5))+garis(X(U),Y(0),X(U),Y(a1),'stroke="var(--muted)" stroke-dasharray="3 4"')+titik(X(U),Y(a1),true,'var(--contrast)',5)
  return [hint(`Kurva: peluang catatan tercepat dari ${n} pengantaran adalah 2,5 jam atau kurang, untuk setiap μ. Garis putus-putus: α₁ di bawah dan 1 − α₂ di atas. Garis tebal di sumbu: μ yang lolos.`)+svg(312,222,isi,`Ujung atas ${number(U,3)} jam. ${a2===0?'Tidak ada ujung bawah.':`Ujung bawah ${number(L,3)} jam.`}`)
    +metrics(['Ujung bawah',a2===0?'tidak ada':bulatkan(L,3)+' jam',a2===0?'dari data saja':`α₂ = ${number(a2,2)}`],['Ujung atas',bulatkan(U,3)+' jam',`α₁ = ${number(a1,2)}`],['Panjang',a2===0?'tak hingga':bulatkan(U-L,3)+' jam',a2===0?'sebelum dipotong di 0':'cakupan 90%']),
    a2===0?`Di model lokasi umum μ boleh negatif, jadi selangnya berlanjut tanpa batas ke kiri. Untuk waktu yang nyata μ tidak negatif. Potong di 0: dari 0 sampai sekitar ${number(U,3)} jam.`:`Kedua ujung tidak pernah melewati 2,5 jam, karena pengantaran tidak bisa lebih cepat dari μ. ${a===0?'Ini pembagian yang terpendek untuk model ini.':'Memindahkan jatah dari α₁ ke α₂ memendekkan selangnya.'}`]
}])

// Selang Garwood untuk rata-rata Poisson per satuan, dari jumlah y di n satuan.
const garwood=(y,n,a)=>[y===0?0:khiKanan(2*y,1-a/2)/(2*n),khiKanan(2*y+2,a/2)/(2*n)]
define('garwoodLab','9.2',0,'salah-ketik','Ekor bawah dan ekor atas','Geser banyaknya salah ketik, atau λ yang diperiksa. Ada 10 halaman.',[
  [{y:6,l:.6,k:0},'6 salah ketik, λ = 0,6','Kedua ekor jauh di atas 0,05. Jadi λ = 0,6 lolos dari kedua penjaga.','Periksa λ = 1,2'],
  [{y:6,l:1.2,k:0},'λ = 1,2','Kalau rata-ratanya 1,2, hasil 6 atau kurang hanya berpeluang sekitar 0,046. Itu di bawah 0,05, jadi 1,2 dibuang.','Periksa λ = 0,25'],
  [{y:6,l:.25,k:0},'λ = 0,25','Sekarang ekor yang lain yang terlalu kecil. Hasil 6 atau lebih berpeluang sekitar 0,042.','Kalau tidak ada salah ketik'],
  [{y:0,l:.25,k:0},'0 salah ketik','Ekor “0 atau lebih” selalu 1, jadi tidak ada batas bawah selain 0. Ujung atasnya sekitar 0,300. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('y','Jumlah salah ketik y',0,20,6,' di 10 halaman')+range('l','λ yang diperiksa',0,3,.6,' per halaman',.05)+pick('k','Kepercayaan',['90%','95%','99%'],0),({y,l,k})=>{
  const al=AA[k],h=al/2,v=Math.round(l*20)/20,[lo,hi]=garwood(y,10,al),F=v=>poiSampai(10*v,y),G=v=>y===0?1:poiEkor(10*v,y),f=F(v),g=G(v),sf=v===0?0:poiEkor(10*v,y+1),sg=v===0?+(y>0):y===0?0:poiSampai(10*v,y-1),seri=poi(10*v,y),lolos=v>=lo&&v<=hi,luar=hi>3.6,{X,Y,latar,sumbu}=bidang(0,3.6,1,{tx:[0,1,2,3],ty:[0,.5,1],lab:'λ, salah ketik per halaman',h:226,kiri:40,puncak:16})
  const isi=latar+garis(40,Y(h),300,Y(h),'stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="2 3"')+kurva(F,X,Y,0,3.6,undefined,240)+kurva(G,X,Y,0,3.6,PUTUS,240)+sumbu+garis(X(lo),Y(0),luar?300:X(hi),Y(0),'stroke="var(--accent)" stroke-width="6"')+(luar?panahKanan(309,Y(0),'var(--accent)'):'')+garis(X(v),Y(0),X(v),Y(Math.max(f,g)),'stroke="var(--muted)" stroke-dasharray="3 4"')+titik(X(v),Y(f),true,'var(--accent)',5.2)+titik(X(v),Y(g),true,'var(--contrast)',5.2)
  const H=number(h,3),dd=[3,4,5,6].find(d=>[lo,hi].every(e=>Math.abs(e-v)<1e-12||number(e,d)!==number(v,d)))||7
  return [hint(`Garis penuh: peluang ${y} atau kurang. Garis putus-putus: peluang ${y} atau lebih. Garis titik-titik: jatah setiap penjaga, ${H}. Garis tebal di sumbu: λ yang lolos.`)+svg(312,226,isi,`Untuk lambda ${number(v,2)}, ekor bawah ${lisan(f,sf)} dan ekor atas ${lisan(g,sg)}. ${lolos?'Lolos.':'Dibuang.'}`)
    +metrics([`P(Y ≤ ${y})`,pasti(f,sf),f>=h?'penjaga 1: cukup':'penjaga 1: terlalu kecil'],[`P(Y ≥ ${y})`,pasti(g,sg),g>=h?'penjaga 2: cukup':'penjaga 2: terlalu kecil'],['λ yang lolos',(y===0?'0 sampai ≈ '+number(hi,dd):`≈ ${rentang(lo,hi,dd)}`),'per halaman']),
    `λ = ${number(v,2)} ${lolos?'lolos, karena kedua ekor sedikitnya':'dibuang, karena satu ekor kurang dari'} ${H}. ${v===0?y>0?'Kalau λ = 0, salah ketik tidak mungkin muncul sama sekali.':'Kalau λ = 0, hasil 0 pasti muncul, jadi kedua ekornya 1.':`Kedua ekor sama-sama menghitung hasil ${y}, dan P(Y = ${y}) ${seri<5e-5?'sekitar '+ilmiah(seri):kata(seri,4)}. Jadi jumlah kedua ekor melebihi 1 sebesar angka itu.`}${dd>3?' Keputusannya memakai ujung yang belum dibulatkan.':''}`]
}])
// §9.2 bagian 4: selang kredibel Poisson, dua penilaian, dan normal dengan prior.
const PRIOR=[[1,1],[5,.1],[20,.1]],PRIORN=['rata-rata 1, lemah','rata-rata 0,5, kuat','rata-rata 2, kuat']
const kredibelP=(y,n,a,b,al)=>{const k=2*(n+1/b);return [khiKanan(2*(y+a),1-al/2)/k,khiKanan(2*(y+a),al/2)/k]}
const duaPita=(X,y,baris)=>baris.map(([lo,hi,c,nama],i)=>teks(4,y+i*40-9,nama,'font-size="13"')+garis(40,y+i*40,300,y+i*40,'stroke="var(--line)"')+garis(X(lo),y+i*40,X(hi),y+i*40,`stroke="${c}" stroke-width="7"`)+titik(X(lo),y+i*40,true,c,4.5)+titik(X(hi),y+i*40,true,c,4.5)).join('')
define('duaSelangLab','9.2',0,'dua-selang','Data yang sama, prior yang berbeda','Ubah jumlah salah ketik di 10 halaman, atau ganti priornya. Semuanya 90%.',[
  [{y:6,p:0},'6 salah ketik, prior lemah','Bobot prior ini setara satu halaman dengan satu salah ketik. Kedua selang hampir sama.','Pakai prior yang kuat'],
  [{y:6,p:2},'Prior yang yakin pada 2','Bobot prior ini setara 10 halaman dengan 20 salah ketik. Selang kredibelnya tertarik ke atas. Garwood tidak bergerak.','Kalau tidak ada salah ketik?'],
  [{y:0,p:2},'0 salah ketik, prior yang sama','Datanya berkata dekat 0, priornya berkata 2. Kedua selang tidak bertemu sama sekali.','Kembali ke prior lemah'],
  [{y:0,p:0},'0 salah ketik, prior lemah','Kedua selang dekat lagi. Tetapi ujung bawah selang kredibel sedikit di atas 0. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('y','Jumlah salah ketik y',0,8,6,' di 10 halaman')+pick('p','Prior untuk λ',PRIORN,0),({y,p})=>{
  const [a,b]=PRIOR[p],K=kredibelP(y,10,a,b,.1),W=garwood(y,10,.1),f=gammaPdf(a+y,1/(10+1/b)),g=gammaPdf(a,b),puncak=Math.max(f(Math.max(0,(a+y-1)/(10+1/b))),p?g((a-1)*b):1),top=rapih(puncak*1.02),{X,Y,latar,sumbu}=bidang(0,3,top,{tx:[0,.5,1,1.5,2,2.5,3],ty:[0,top/2,top],lab:'λ, salah ketik per halaman',h:196,kiri:40,puncak:12})
  const isi=latar+luasan(f,X,Y,K[0],K[1],UNGU,120)+kurva(f,X,Y,0,3,undefined,240)+kurva(g,X,Y,0,3,PUTUS,240)+sumbu+duaPita(X,232,[[K[0],K[1],'var(--accent)','selang kredibel'],[W[0],W[1],'var(--contrast)','selang Garwood']]),terpisah=K[0]>W[1]
  return [hint('Garis penuh: kerapatan posterior. Garis putus-putus: kerapatan prior. Daerah berwarna: massa 90%. Di bawahnya kedua selang, pada sumbu yang sama.')+svg(312,286,isi,`Selang kredibel ${rentang(...K)}. Selang Garwood ${rentang(...W)}.`)
    +metrics(['Kredibel',`≈ ${rentang(...K)}`,`prior: a = ${a}, b = ${number(b)}`],['Garwood',y===0?'0 sampai ≈ '+teliti(W[1]):`≈ ${rentang(...W)}`,'tanpa prior'],['Rata-rata posterior',bulatkan((a+y)/(10+1/b),3),`data saja: ${number(y/10)}`]),
    `Bobot prior ini setara ${number(1/b)} halaman dengan ${a} salah ketik, dibanding 10 halaman yang benar-benar kamu baca. ${p?'Karena itu kita sebut kuat.':'Karena itu kita sebut lemah.'} ${terpisah?'Data dan prior sangat berbeda di sini, jadi kedua selang tidak bertemu.':'Selang Garwood hanya bergantung pada data, jadi ia tidak berubah kalau priornya diganti.'}`]
}])

const LAMD=[.001,.3,.6,3,10,20],teliti=(v,d=3)=>{const r=Math.round(v*10)/10;return number(v,Math.abs(v-r)<.0005&&Math.abs(v-r)>1e-9?d+1:d)}
define('silangLab','9.2',0,'dua-kunci','Dua cara menilai satu selang','Kalau data dikunci, hanya y yang dipakai. Kalau λ dikunci, hanya λ yang dipakai.',[
  [{q:0,s:0,y:6,l:2},'Datanya dikunci','6 salah ketik. Berapa massa posterior di dalam selang Garwood? Sekitar 0,947, lebih dari 0,90.','Coba 54 salah ketik'],
  [{q:0,s:0,y:54,l:2},'54 salah ketik','Sekarang massanya sekitar 0,862. Selang Garwood tidak pernah menjanjikan 0,90 menurut ukuran ini.','Kunci λ = 0,6, tetap Garwood'],
  [{q:1,s:0,y:6,l:2},'λ dikunci di 0,6, masih Garwood','Selang yang dinilai tetap Garwood. Sekarang λ yang tetap, dan yang diulang adalah mengambil data baru lalu membuat selangnya. Batang ungu: hasil yang selang Garwood‑nya memuat 0,6, yaitu 2 sampai 10. Jumlah peluangnya sekitar 0,940.','Ganti ke selang kredibel'],
  [{q:1,s:1,y:6,l:2},'λ sama, selang kredibel','Hanya cara membuat selangnya yang berganti. Dengan cara kredibel, hasil 2 memberi selang yang tidak memuat 0,6. Jadi tinggal hasil 3 sampai 10, dan jumlah peluangnya sekitar 0,895. Artinya, kalau λ = 0,6 dan datanya diambil berulang kali, selang buatan cara Garwood memuat 0,6 di sekitar 94% ulangan. Dengan cara kredibel, sekitar 89,5% ulangan. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('q','Yang dikunci',['data y','λ'],0)+pick('s','Selang yang dinilai',['Garwood','kredibel'],0)+range('y','Jumlah salah ketik y',0,54,6,' di 10 halaman')+pick('l','λ sebenarnya',LAMD.map(v=>number(v,3)),2),({q,s,y,l})=>{
  const nama=s?'selang kredibel':'selang Garwood'
  if(q===0){
    const S=s?kredibelP(y,10,1,1,.1):garwood(y,10,.1),f=gammaPdf(1+y,1/11),[lo,hi]=[gammaInc(1+y,11*S[0]),gammaInc(1+y,11*S[1])],m=hi[0]-lo[0],luar=lo[0]+hi[1],mx=rapih(Math.max(S[1],(y+1)/11+3*Math.sqrt(y+1)/11)),top=rapih(f(y/11)*1.02),{X,Y,latar,sumbu}=bidang(0,mx,top,{tx:[0,mx/4,mx/2,mx*3/4,mx],ty:[0,top/2,top],lab:'λ, salah ketik per halaman',h:232,kiri:40,puncak:14})
    const isi=latar+luasan(f,X,Y,S[0],S[1],UNGU,160)+kurva(f,X,Y,0,mx,undefined,300)+sumbu+garis(X(S[0]),Y(0),X(S[1]),Y(0),'stroke="var(--accent)" stroke-width="6"')
    return [hint(`Kurva: kerapatan posterior λ setelah ${y} salah ketik. Garis tebal di sumbu: ${nama}. Daerah berwarna: massa di dalamnya.`)+svg(312,232,isi,`Massa posterior di dalam ${nama} ${lisan(m,luar)}.`)
      +metrics(['Massa posterior',s?'0,90':bulatTepat(m),'yang acak: λ'],[s?'Selang kredibel':'Selang Garwood',y===0&&!s?'0 sampai ≈ '+teliti(S[1]):`≈ ${rentang(...S)}`,`dari y = ${y}`]),
      s?'Selang kredibel dibuat supaya massa ini tepat 0,90, untuk setiap data.':m>=.9?`Untuk data ini massanya lebih dari 0,90. ${y<31?'Mulai 31 salah ketik nilainya di bawah 0,90.':''}`:'Untuk data ini massanya kurang dari 0,90. Priornya menarik posterior ke bawah, sedangkan Garwood tidak ikut tertarik.']
  }
  const v=LAMD[l],mu=10*v,ikut=k=>s?(u=>u[0]>=.05&&u[1]>=.05)(gammaInc(1+k,11*v)):poiSampai(mu,k)>=.05&&poiEkor(mu,k)>=.05,bw=Math.max(0,Math.floor(mu-4*Math.sqrt(mu+1))),at=Math.ceil(mu+4*Math.sqrt(mu+1)),K=seq(at-bw+1,i=>bw+i),Y1=K.filter(ikut),c=sum(Y1.map(k=>poi(mu,k))),P=K.map(k=>poi(mu,k)),top=Math.min(1,rapih(Math.max(...P)*1.02)),{X,Y,latar,sumbu}=bidang(bw-.7,at+.7,top,{tx:sumbuBulat(bw,at,7),ty:[0,top/2,top],lab:'jumlah salah ketik di 10 halaman',h:232,kiri:46,puncak:14})
  const isi=latar+P.map((p,i)=>p>0?kotak(X(K[i]-.42),Y(p),X(.84)-X(0),Y(0)-Y(p),Y1.includes(K[i])?UNGU:EMAS):'').join('')+sumbu
  return [hint(`Batang: peluang setiap jumlah kalau λ = ${number(v,3)}. Ungu: ${nama} dari hasil itu memuat λ. Kuning: tidak memuat. ${bw>0?'Gambar hanya menunjukkan jumlah di sekitar rata-rata. Jumlah di luarnya sangat jarang, dan selangnya tidak memuat λ.':'Jumlah yang lebih besar sangat jarang, dan selangnya tidak memuat λ.'}`)+svg(312,232,isi,`Cakupan ${nama} di lambda ${number(v,3)} adalah ${Y1.length?lisan(c):'0'}.`)
    +metrics(['Cakupan',Y1.length?bulatTepat(c):'0','yang acak: data'],['y yang selangnya memuat λ',Y1.length?Y1.length===1?'hanya '+Y1[0]:`${Y1[0]} sampai ${Y1.at(-1)}`:'tidak ada',`λ = ${number(v,3)}`]),
    !Y1.length?'Semua selang kredibel mulai di atas 0,0046. Jadi λ sekecil ini tidak pernah termuat, padahal ia positif.':s?c>=.9?'Di λ ini cakupannya sedikitnya 0,90. Di λ lain belum tentu.':'Di λ ini cakupannya kurang dari 0,90. Selang kredibel memang tidak menjanjikan angka ini untuk setiap λ.':'Selang Garwood menjanjikan cakupan sedikitnya 0,90 untuk setiap λ, dan di sini janji itu terpenuhi.']
}])

const TAU=[.5,1,2,4],Z975=zKanan(.025)
define('normalLab','9.2',0,'tarikan','Dua penilaian untuk selang koper','Pilih yang dinilai, lalu geser angkanya. Selangnya 95%.',[
  [{q:0,v:20,t:1},'Koper 20 kg, sama dengan pusat prior','Cakupan selang kredibel sekitar 0,994. Tarikan ke pusat prior sedang menguntungkan.','Bagaimana kalau 23 kg?'],
  [{q:0,v:23,t:1},'Koper 23 kg','Tarikan yang sama sekarang merugikan. Cakupannya tinggal sekitar 0,410.','Longgarkan: τ = 4 kg'],
  [{q:0,v:23,t:3},'Prior yang longgar','Dengan τ = 4 kg tarikannya lemah. Cakupannya kembali ke sekitar 0,953.','Balik: nilai selang klasik'],
  [{q:1,v:23,t:1},'Massa posterior selang klasik','Sekarang yang dikunci rata-rata timbangan 23 kg, dengan τ = 1. Massanya sekitar 0,742, bukan 0,95. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('q','Yang dinilai',['cakupan selang kredibel','massa selang klasik'],0)+range('v','Berat θ, atau rata-rata timbangan x̄',14,26,20,' kg',.5)+pick('t','Simpangan baku prior τ',TAU.map(v=>number(v)+' kg'),1),({q,v,t})=>{
  const g=1/TAU[t]**2,k=Math.sqrt(1+g)*Z975,geser=u=>g*(u-20)/(q?Math.sqrt(1+g):1),luar=u=>{const m=Math.abs(geser(u));return ekorZ(k-m)+ekorZ(k+m)},f=u=>{const m=Math.abs(geser(u));return m>k?ekorZ(m-k)-ekorZ(m+k):1-luar(u)},{X,Y,latar,sumbu}=bidang(14,26,1,{tx:[14,16,18,20,22,24,26],ty:[0,.5,.95],lab:q?'rata-rata empat timbangan x̄, kg':'berat sebenarnya θ, kg',h:226,kiri:42,puncak:18}),c=f(v),pusatnya=(g*20+v)/(1+g),sd=1/Math.sqrt(1+g)
  const isi=latar+garis(42,Y(.95),300,Y(.95),PUTUS)+kurva(f,X,Y,14,26,undefined,240)+sumbu+garis(X(v),Y(0),X(v),Y(c),'stroke="var(--muted)" stroke-dasharray="3 4"')+tanda(X(v),Y(c))
  return [hint(q?'Kurva: massa posterior selang klasik 95%, untuk setiap rata-rata timbangan. Garis putus-putus: 0,95.':'Kurva: cakupan selang kredibel 95%, untuk setiap berat sebenarnya. Garis putus-putus: 0,95.')+svg(312,226,isi,`${q?'Massa posterior':'Cakupan'} ${lisan(c,luar(v))} di ${number(v)} kilogram.`)
    +metrics([q?'Massa posterior':'Cakupan',pasti(c,luar(v)),q?`x̄ = ${number(v)} kg`:`θ = ${number(v)} kg`],q?['Posterior berpusat di',bulatkan(pusatnya,2)+' kg',`simpangan baku ≈ ${number(sd,2)} kg`]:['Jarak dari pusat prior',number(Math.abs(v-20))+' kg',`τ = ${number(TAU[t])} kg`]),
    q?`Yang acak di sini θ. ${v===20?'Data dan prior sepakat di 20 kg.':`Posteriornya tertarik dari ${number(v)} ke arah 20 kg, sedangkan selang klasik tidak.`}`:`Yang acak di sini rata-rata empat timbangan. ${v===20?'Pusat prior berimpit dengan berat sebenarnya, jadi cakupannya paling tinggi.':'Makin jauh koper dari 20 kg, makin rendah cakupannya untuk τ ini.'}`]
}])
// §9.3 bagian 1: panjang selang untuk cakupan yang sama.
define('ekorLab','9.3',0,'bagi-ekor-normal','Tiga selang dari tabel, dan lainnya','Geser ekor kiri. Ekor kanan mendapat sisanya dari 10%.',[
  [{k:9},'9% di kiri, 1% di kanan','Batas kanannya harus pergi sampai sekitar 2,33. Jaraknya sekitar 3,667.','Pindahkan: 7,5% dan 2,5%'],
  [{k:7.5},'7,5% dan 2,5%','Batas kanan kembali ke sekitar 1,96. Batas kiri hanya bergeser sedikit. Jaraknya sekitar 3,399.','Bagi rata'],
  [{k:5},'5% dan 5%','Kurvanya sekarang dipotong pada tinggi yang sama di kedua sisi. Jaraknya sekitar 3,290.','Terus ke kiri: 1% dan 9%'],
  [{k:1},'1% dan 9%','Panjangnya naik lagi, sama dengan langkah pertama. Kurvanya simetris. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('k','Peluang di ekor kiri',.25,9.75,5,'%',.25),({k})=>{
  const A=Math.round(k*100)/1e4,a=-zKanan(A),b=zKanan(.1-A),pj=u=>zKanan(u/100)+zKanan(.1-u/100),{X,Y,latar,sumbu}=bidang(-3.5,3.5,.42,{tx:[-3,-2,-1,0,1,2,3],ty:[0,.2,.4],lab:'z',h:180,kiri:40,puncak:12})
  const isi=latar+luasan(gauss,X,Y,-3.5,a,EMAS)+luasan(gauss,X,Y,a,b,UNGU,120)+luasan(gauss,X,Y,b,3.5,EMAS)+kurva(gauss,X,Y,-3.5,3.5,undefined,200)+garis(X(a),Y(gauss(a)),X(3.5),Y(gauss(a)),'stroke="var(--ink)" stroke-dasharray="2 3"')+titik(X(a),Y(gauss(a)),true,'var(--ink)',3.8)+titik(X(b),Y(gauss(b)),true,'var(--ink)',3.8)+sumbu
  const XP=skala(0,10,40,300),YP=skala(3.2,4.5,330,222),isi2=[3.5,4,4.5].map(v=>garis(36,YP(v),300,YP(v),'stroke="var(--line)"')+teks(32,YP(v)+4.5,number(v),kanan+' font-size="13"')).join('')+teks(4,208,'panjang b − a','font-size="13"')+kurva(pj,XP,YP,.25,9.75,undefined,160)+garis(40,YP(3.2),300,YP(3.2),'stroke="var(--ink)"')+[0,2.5,5,7.5,10].map(v=>garis(XP(v),YP(3.2),XP(v),YP(3.2)+5,'stroke="var(--ink)"')+teks(Math.min(XP(v),292),YP(3.2)+20,number(v)+'%',tengah+' font-size="13"')).join('')+teks(170,YP(3.2)+38,'peluang di ekor kiri',tengah+' font-size="13" class="q"')+tanda(XP(k),YP(b-a))
  return [hint('Atas: kerapatan normal standar, kedua ekor kuning. Garis mendatar: tinggi kurva di batas kiri. Bawah: panjang untuk setiap pembagian. Sumbu tegaknya mulai dari 3,2.')+svg(312,376,isi+isi2,`Batas ${number(a,3)} dan ${number(b,3)}. Panjang ${number(b-a,4)}.`)
    +metrics(['Batas a dan b',`≈ ${rentang(a,b,2)}`,'di sumbu z'],['Panjang b − a',bulatkan(b-a,4),'galat baku'],['Untuk kopi',bulatkan(.2*(b-a),3)+' gram','cakupan 90%']),
    k===5?'Kedua batas sama tinggi di kurva. Ini pembagian yang paling pendek.':`Tinggi kurva di batas ${k>5?'kiri':'kanan'} lebih besar daripada di batas ${k>5?'kanan':'kiri'}. Jadi panjangnya masih bisa dikurangi.`]
}])

// Selang dengan tinggi kedua ujung sama untuk gamma bentuk a, skala 1, massa m. Mengembalikan [kiri, kanan, tinggi].
const hpdG=(a,m)=>{const f=gammaPdf(a,1);if(a<=1){const u=gInv(a,1-m);return [0,u,f(u)]}const mo=a-1,kaki=k=>[balikEkor(x=>-f(x),-k,0,mo),balikEkor(f,k,mo,mo+40+12*Math.sqrt(a))],mas=k=>{const [l,u]=kaki(k);return 1-gammaInc(a,l)[0]-gammaInc(a,u)[1]},k=balikEkor(mas,m,0,f(mo));return [...kaki(k),k]}
const PTG=hpdG(3,.5)
define('potongLab','9.3',0,'geser-selang','Yang hilang dan yang masuk','Geser selangnya ke kiri atau ke kanan. Geseran diukur dari posisi awal. Panjangnya tidak berubah.',[
  [{g:0},'Sebelum digeser','Kedua tepinya sama tinggi, dan massanya, yaitu luas di bawah kurva, 50%.','Geser 0,6 ke kanan'],
  [{g:.6},'Bertumpuk','Yang hilang di kiri kurvanya lebih tinggi daripada yang masuk di kanan, dan keduanya sama lebar. Jadi massanya turun, ke sekitar 0,466.','Dari awal, 0,6 ke kiri'],
  [{g:-.6},'Arah sebaliknya','Diukur dari posisi awal, sekarang 0,6 ke kiri. Massanya juga berkurang, ke sekitar 0,453.','Geser sampai terpisah'],
  [{g:2.5},'Tidak bertumpuk lagi','Seluruh selang awal hilang. Seluruh selang baru ada di tempat yang lebih rendah. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('g','Geseran dari posisi awal',-.8,4,0,'',.1),({g})=>{
  const v=Math.round(g*10)/10,f=gammaPdf(3,1),[a,b,c]=PTG,A=a+v,Z=b+v,G=x=>gammaInc(3,Math.max(0,x)),massa=G(Z)[0]-G(A)[0],pisah=A>=b,H=v>0?[a,Math.min(b,A)]:[Z,b],M=v>0?[Math.max(b,A),Z]:[A,a],hil=G(H[1])[0]-G(H[0])[0],mas=G(M[1])[0]-G(M[0])[0],{X,Y,latar,sumbu}=bidang(0,8,.3,{tx:[0,2,4,6,8],ty:[0,.1,.2,.3],lab:'x',h:226,kiri:40,puncak:14})
  const isi=latar+(v&&!pisah?luasan(f,X,Y,Math.max(a,A),Math.min(b,Z),UNGU):v?'':luasan(f,X,Y,a,b,UNGU))+(v?luasan(f,X,Y,H[0],H[1],'fill="#fff" stroke="var(--contrast)" stroke-width="1.5" stroke-dasharray="4 3"')+luasan(f,X,Y,M[0],M[1],EMAS):'')+kurva(f,X,Y,0,8,undefined,240)+garis(40,Y(c),300,Y(c),'stroke="var(--ink)" stroke-dasharray="2 3"')+sumbu+garis(X(A),Y(0),X(Z),Y(0),'stroke="var(--accent)" stroke-width="6"')
  return [hint('Garis titik-titik: tinggi kurva di kedua tepi awal. Kotak putus-putus: seluruh luas yang hilang. Kuning: seluruh luas yang masuk. Garis tebal di sumbu: selang sekarang.')+svg(312,226,isi,`Geseran ${number(v)}. Massa ${lisan(massa)}.`)
    +metrics(['Yang hilang',v?bulatTepat(hil):'0','kurvanya lebih tinggi'],['Yang masuk',v?bulatTepat(mas):'0','kurvanya lebih rendah'],['Massa sekarang',v?bulatTepat(massa):'0,5',`panjang ≈ ${number(b-a,3)}`]),
    v===0?'Semua yang di dalam selang setinggi garis itu atau lebih. Semua yang di luar lebih rendah.':'Lebar yang hilang dan yang masuk sama. Kurva di bagian yang hilang lebih tinggi, jadi massanya berkurang. Tidak ada selang sepanjang ini yang massanya melebihi 50%.']
}])

const F2=y=>gammaInc(2,y),KB2=(()=>{const g=a=>{const b=gInv(2,.1-F2(a)[0]);return a*a*gammaPdf(2,1)(a)-b*b*gammaPdf(2,1)(b)};return balikEkor(a=>-g(a),0,.3,.5318)})()
define('gammaLab','9.3',0,'dua-baterai-lagi','Empat cara membagi 10%','Geser ekor kiri untuk T/λ. Ekor kanan mendapat sisanya.',[
  [{k:.33},'Tinggi kurva gamma hampir sama','Ini langkah penggeser yang paling dekat dengan “tinggi sama”. Nilai pastinya sekitar 0,3322%. Selang untuk λ panjang sekali, hampir 94 jam.','Bagi rata: 5% dan 5%'],
  [{k:5},'Kedua ekor sama','Batas kirinya menjauh dari 0, dan selang untuk λ menyusut. Panjangnya sekitar 20,8 jam.','Dekati uji: 7,3%'],
  [{k:7.3},'Dekat dengan rasio likelihood','Selang dari uji di §9.2 membuang sekitar 7,2964% di kiri. Penggeser ini berhenti di 7,3%, jadi batas atasnya sedikit berbeda. Panjangnya sekitar 16,7 jam.','Cari yang terpendek'],
  [{k:9.88},'Hampir semuanya di kiri','Ini langkah penggeser yang paling pendek, sekitar 14,27 jam. Yang terpendek dari pivot ini ada di sekitar 9,8824%. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('k','Peluang di ekor kiri',.25,9.95,5,'%',.01),({k})=>{
  const kk=Math.round(k*100)/1e4,a=gInv(2,1-kk),b=gInv(2,.1-kk),f=gammaPdf(2,1),lo=8/b,hi=8/a,{X,Y,latar,sumbu}=bidang(0,12,.4,{tx:[0,2,4,6,8,10,12],ty:[0,.2,.4],lab:'T/λ, tanpa satuan',h:186,kiri:40,puncak:12}),lewat=b>12
  const isi=latar+luasan(f,X,Y,0,a,EMAS)+luasan(f,X,Y,a,Math.min(b,12),UNGU,140)+(lewat?'':luasan(f,X,Y,b,12,EMAS))+kurva(f,X,Y,0,12,undefined,240)+garis(X(a),Y(f(a)),X(a),Y(0),'stroke="var(--ink)" stroke-width="1.5"')+(lewat?'':garis(X(b),Y(f(b)),X(b),Y(0),'stroke="var(--ink)" stroke-width="1.5"'))+sumbu
  const XL=skala(0,120,40,300),y=222,isi2=teks(4,206,'selang untuk λ','font-size="13"')+garis(40,y,300,y,'stroke="var(--line)"')+garis(XL(lo),y,XL(hi),y,'stroke="var(--accent)" stroke-width="8"')+titik(XL(lo),y,true,'var(--accent)',4.5)+titik(XL(hi),y,true,'var(--accent)',4.5)+[0,30,60,90,120].map(v=>garis(XL(v),y+9,XL(v),y+14,'stroke="var(--ink)"')+teks(Math.min(XL(v),296),y+29,v,tengah+' font-size="13"')).join('')+teks(170,y+46,'rata-rata umur λ, jam',tengah+' font-size="13" class="q"')
  const [u,v]=[a*a*f(a),b*b*f(b)]
  return [hint('Atas: kerapatan T/λ, kedua ekor kuning. Bawah: selang untuk λ kalau T = 8 jam.'+(lewat?' Batas kanannya di luar gambar atas.':''))+svg(312,272,isi+isi2,`Selang lambda dari ${number(lo,2)} sampai ${number(hi,2)} jam. Panjang ${number(hi-lo,2)} jam.`)
    +metrics(['Selang untuk λ',`≈ ${rentang(lo,hi,2)}`,'jam'],['Panjang',bulatkan(hi-lo,2)+' jam','cakupan 90%'],['a²f(a) dan b²f(b)',`≈ ${number(u,4)} dan ${angka(v,4)}`,'sama kalau terpendek']),
    Math.abs(a-KB2)<.00012?'Tidak ada langkah penggeser yang lebih pendek. Yang terpendek sebenarnya ada di antara dua langkah, sekitar 9,8824%. Karena itu kedua angka terakhir dekat, tetapi belum sama.':a<KB2?'Batas kirinya masih terlalu dekat dengan 0. Memindahkan peluang ke ekor kiri memendekkan selang.':'Ekor kanannya terlalu kecil, jadi b pergi terlalu jauh. Panjangnya mulai naik lagi.']
}])
// §9.3 bagian 2: peluang memuat nilai yang salah. Rata-rata sebenarnya 500 gram.
const Z95=zKanan(.05),SELB=['dua sisi','batas bawah','batas atas']
const salahP=(j,d)=>j===0?Math.abs(d)>Z975?ekorZ(Math.abs(d)-Z975)-ekorZ(Math.abs(d)+Z975):1-ekorZ(Z975-d)-ekorZ(Z975+d):j===1?ekorZ(-Z95-d):ekorZ(d-Z95)
define('salahLab','9.3',0,'seberapa-sering-salah','Seberapa sering satu calon ikut masuk?','Pilih jenis selang 95%, lalu geser angka yang ditanyakan.',[
  [{j:0,v:500},'Nilai yang benar','Selang dua sisi memuat 500 gram dengan peluang 0,95. Ini cakupan yang biasa.','Tanyakan 499,5 gram'],
  [{j:0,v:499.5},'Nilai yang salah','Peluang selang dua sisi memuat 499,5 gram sekitar 0,295. Kita ingin angka ini kecil.','Ganti: batas bawah'],
  [{j:1,v:499.5},'Lebih teliti di kiri','Sekarang sekitar 0,196. Batas bawah memakai seluruh 5% untuk menyingkirkan nilai yang terlalu kecil.','Tanyakan 500,5 gram'],
  [{j:1,v:500.5},'Arah yang tidak dinilai','Setiap kali batas bawah memuat 500, ia juga memuat 500,5. Jadi peluangnya besar, dan itu bukan tanda buruk. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('j','Jenis selang',SELB,0)+range('v','Nilai yang ditanyakan',499,501,500,' gram',.05),({j,v})=>{
  const u=Math.round(v*100)/100,d=(u-500)/.2,f=x=>salahP(j,(x-500)/.2),p=salahP(j,d),q=j===0?1-p:j===1?ekorZ(Z95+d):ekorZ(Z95-d),{X,Y,latar,sumbu}=bidang(499,501,1,{tx:[499,499.5,500,500.5,501],ty:[0,.5,.95],lab:'nilai yang ditanyakan, gram',h:226,kiri:42,puncak:16}),bebas=j===1?u>500:j===2?u<500:false,utuh='stroke="var(--accent)" stroke-width="3"',lemah='stroke="var(--accent)" stroke-width="2" stroke-dasharray="2 4"'
  const isi=latar+garis(X(500),Y(0),X(500),Y(1),'stroke="var(--ink)" stroke-dasharray="2 3"')+(j?kurva(x=>salahP(0,(x-500)/.2),X,Y,499,501,'stroke="var(--contrast)" stroke-width="1.6" stroke-dasharray="6 3"',200):'')+kurva(f,X,Y,499,500,j===2?lemah:utuh,140)+kurva(f,X,Y,500,501,j===1?lemah:utuh,140)+sumbu+tanda(X(u),Y(p))
  return [hint(`Kurva: peluang selang memuat setiap nilai. Garis tegak: nilai yang benar, 500 gram.${j?' Bagian bertitik: arah yang tidak dinilai. Putus-putus: selang dua sisi.':''}`)+svg(312,226,isi,`Peluang selang ${SELB[j]} memuat ${number(u,2)} gram: ${lisan(p,q)}.`)
    +metrics(['Peluang termuat',u===500?'0,95':pasti(p,q),number(u,2)+' gram'],['Nilai ini',u===500?'benar':'salah',bebas?'arah tidak dinilai':u===500?'cakupan':'arah yang dinilai'],['Dua sisi',u===500?'0,95':bulatTepat(salahP(0,d)),'pembanding']),
    u===500?'500 gram nilai yang benar. Ketiga jenis selang memuatnya dengan peluang 0,95.':bebas?`Setiap kali ${SELB[j]} memuat 500 gram, ia pasti juga memuat nilai yang lebih ${j===1?'besar':'kecil'}. Jadi peluang ini sedikitnya 0,95, dan tidak dipakai untuk menilai ketelitiannya. Nilai itu sendiri tetap bisa tidak termuat.`:j?'Di arah ini selang satu sisi lebih jarang memuat nilai yang salah daripada selang dua sisi.':'Untuk selang dua sisi, nilai yang salah di kedua arah dihitung. Kita ingin peluangnya kecil.']
}])

define('luasLab','9.3',0,'luas-di-bawah-kurva','Puncak dan luas untuk setiap pembagian','Geser ekor kiri untuk Z. Ekor kanan mendapat sisanya dari 10%.',[
  [{k:5,n:0},'Bagi rata','Kurvanya paling tinggi di 500 gram, nilai yang benar. Luasnya sekitar 0,658 gram.','Pindahkan: 9% dan 1%'],
  [{k:9,n:0},'9% dan 1%','Puncaknya pindah ke sekitar 499,901 gram, dan tingginya sekitar 0,933. Luasnya naik ke sekitar 0,733 gram.','Balik: 1% dan 9%'],
  [{k:1,n:0},'1% dan 9%','Gambarnya seperti dicerminkan. Puncaknya sekarang di kanan 500 gram.','Bagi rata, 100 bungkus'],
  [{k:5,n:1},'Data lebih banyak','Bandingkan dengan langkah pertama. Galat bakunya sekarang 0,1 gram, jadi kurvanya menyempit dan luasnya tinggal setengah, sekitar 0,329 gram. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('k','Peluang di ekor kiri',.25,9.75,5,'%',.25)+pick('n','Banyaknya bungkus',['25','100'],0),({k,n})=>{
  const A=Math.round(k*100)/1e4,se=n?.1:.2,a=-zKanan(A),b=zKanan(.1-A),f=x=>{const d=(x-500)/se,l=a+d,r=b+d;return l>0?ekorZ(l)-ekorZ(r):r<0?ekorZ(-r)-ekorZ(-l):1-ekorZ(r)-ekorZ(-l)},rata5=A===.05,pu=rata5?500:500-se*(a+b)/2,t=f(pu),L=(b-a)*se,{X,Y,latar,sumbu}=bidang(498.8,501.2,1,{tx:[499,499.5,500,500.5,501],ty:[0,.5,.9],lab:'nilai yang ditanyakan, gram',h:226,kiri:42,puncak:16})
  const isi=latar+luasan(f,X,Y,498.8,501.2,UNGU,240)+kurva(f,X,Y,498.8,501.2,undefined,240)+garis(X(500),Y(0),X(500),Y(1),'stroke="var(--ink)" stroke-dasharray="2 3"')+sumbu+(rata5?'':titik(X(500),Y(.9),true,'var(--ink)',4))+tanda(X(pu),Y(t))
  return [hint('Kurva: peluang selang 90% memuat setiap nilai. Garis tegak: nilai yang benar. Titik kuning: puncak kurva. Luasnya dihitung sampai ekor di luar gambar.')+svg(312,226,isi,`Puncak ${number(t,4)} di ${number(pu,3)} gram. Luas ${number(L,3)} gram.`)
    +metrics(['Luas = rata-rata panjang',bulatkan(L,4)+' gram',`galat baku ${number(se)} gram`],['Peluang di puncak',rata5?'0,9':bulatTepat(t),rata5?'di 500 gram':`di ${kata(pu,3)} gram`],['Di nilai yang benar','0,9','cakupan']),
    rata5?'Tidak ada nilai salah yang termuat lebih sering daripada 500 gram. Selang ini tak bias.':`Ada nilai salah yang termuat lebih sering daripada nilai yang benar. Selang ini bias, dan luasnya lebih besar daripada pembagian rata untuk banyak bungkus yang sama.`]
}])
// §9.3 bagian 3: posterior gamma bentuk y + 1, laju 11.
const YH=[0,2,6,12],BINGKAI=[[.6,12,[0,.2,.4,.6],[0,4,8,12]],[1.2,3.2,[0,.4,.8,1.2],[0,1,2,3]],[1.6,1.9,[0,.4,.8,1.2,1.6],[0,.5,1,1.5]],[2.5,1.4,[0,.5,1,1.5,2,2.5],[0,.5,1]]]
define('hpdLab','9.3',0,'turunkan-air','Naskah 10 halaman, 6 salah ketik','Ubah massa di antara kedua pantai dan jumlah salah ketik. Skala gambar ikut berubah kalau jumlahnya diganti.',[
  [{m:20,y:2},'Puncaknya muncul dulu','Airnya masih tinggi. Kedua pantai ada di dekat puncak, 0,545. Massa di antaranya, sampai ke sumbu, 20%.','Turunkan airnya lagi'],
  [{m:50,y:2},'Pantainya melebar','Airnya turun, massanya naik ke 50%. Kedua pantai selalu sama tinggi, karena permukaan air datar.','Terus, sampai 90%'],
  [{m:90,y:2},'Inilah HPD 90%','Selangnya sekitar 0,253 sampai 1,005. Selang dua ekor sama sedikit lebih panjang.','Kalau tidak ada salah ketik?'],
  [{m:90,y:0},'Puncaknya di tepi','Dengan 0 salah ketik, kurvanya paling tinggi di 0 dan hanya turun. HPD‑nya mulai dari 0. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('m','Massa di antara kedua pantai',10,99,20,'%',1)+pick('y','Jumlah salah ketik',YH.map(String),2),({m,y})=>{
  const a=YH[y]+1,M=Math.round(m)/100,[l,u,k]=hpdG(a,M),L=l/11,U=u/11,K=k*11,el=gInv(a,(1+M)/2)/11,eu=gInv(a,(1-M)/2)/11,[bx,by,tx,ty]=BINGKAI[y],f=gammaPdf(a,1/11),{X,Y,latar,sumbu}=bidang(0,bx,by,{tx,ty,lab:'λ, salah ketik per halaman',h:214,kiri:40,puncak:16})
  const isi=latar+luasan(f,X,Y,L,U,UNGU,160)+kurva(f,X,Y,0,bx,undefined,240)+garis(40,Y(K),300,Y(K),'stroke="var(--contrast)" stroke-width="1.8" stroke-dasharray="7 4"')+sumbu+(y?titik(X(L),Y(K),true,'var(--ink)',3.8):'')+titik(X(U),Y(K),true,'var(--ink)',3.8)
  const baris=(t,y0,p,q,c)=>teks(4,y0-12,t,'font-size="13"')+garis(40,y0,300,y0,'stroke="var(--line)"')+garis(X(p),y0,X(q),y0,`stroke="${c}" stroke-width="6"`)+titik(X(p),y0,true,c,4)+titik(X(q),y0,true,c,4)
  const g3=v=>v>0&&v<.005?number(v,6):number(v,3),rg=(p,q)=>`${g3(p)} sampai ${g3(q)}`
  return [hint('Garis putus-putus: permukaan air. Arsiran: seluruh massa di antara kedua pantai, sampai ke sumbu. Panjang dihitung sebelum ujungnya dibulatkan.')+svg(312,298,isi+baris('HPD',246,L,U,'var(--accent)')+baris('dua ekor sama',286,el,eu,'var(--contrast)'),`HPD ${rg(L,U)}. Dua ekor sama ${rg(el,eu)}. Massa di antara kedua ujungnya ${number(M)}.`)
    +metrics(['HPD',`${L===0?'':'≈ '}${L===0?'0 sampai ≈ '+number(U,3):rg(L,U)}`,`panjang ≈ ${number(U-L,3)}`],['Dua ekor sama',`≈ ${rg(el,eu)}`,`panjang ≈ ${number(eu-el,3)}`],['Tinggi air k','≈ '+number(K,3),`massa ${number(m)}%`]),
    y?`Kedua pantai sama tinggi, ${number(K,3).replace(/^/,'sekitar ')}. Semua nilai di luar selang lebih rendah dari itu.`:'Di sini hanya ada satu pantai, di kanan. Ujung kirinya batas ruang parameter, yaitu 0. Selang dua ekor sama mulai sedikit di atas 0, jadi ia malah membuang nilai yang paling padat.']
}])
// §9.3 bagian 4: risiko selang normal dengan galat baku 0,2 gram.
const HARGA=[.1,.25,.5,1,1.5,2.5],PUNCAKR=[0,0,0,.5,1.5,2.5],cTerbaik=q=>q>=1/Math.sqrt(2*Math.PI)?0:Math.sqrt(-2*Math.log(q*Math.sqrt(2*Math.PI)))
define('risikoLab','9.3',0,'tawar-panjang','Harga 0,5 poin per gram','Geser c, lalu ganti harga satu gram. Sumbu tegaknya ikut berubah kalau harganya diganti.',[
  [{c:1.96,b:2},'Selang 95%','Biayanya 0,392 poin. Hadiahnya rata-rata hampir 0,95 poin. Risikonya sekitar −0,558.','Pendekkan: c = 1,66'],
  [{c:1.66,b:2},'Lebih pendek','Kamu menghemat 0,060 poin biaya. Hadiah rata-ratamu turun lebih sedikit, sekitar 0,047 poin. Risikonya turun ke sekitar −0,571.','Harga 0,1 dan c = 2,45'],
  [{c:2.45,b:0},'Harga yang murah','Harganya turun, jadi c kita naikkan. Panjang hampir gratis, dan selang dengan cakupan sekitar 0,986 lebih untung.','Harga 2,5 dan c = 0'],
  [{c:0,b:5},'Harga yang mahal','Kurvanya naik sejak c = 0, jadi c kita kembalikan ke 0. Yang terbaik hanya satu titik, dan cakupannya 0. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('c','Setengah lebar: c',0,3.5,1.96,' galat baku',.01)+pick('b','Harga satu gram',HARGA.map(v=>number(v)+' poin'),2),({c,b})=>{
  const u=Math.round(c*100)/100,q=HARGA[b]*.2,R=t=>2*q*t-(1-2*ekorZ(t)),biaya=2*q*u,cak=u?1-2*ekorZ(u):0,r=R(u),cb=cTerbaik(q),m=PUNCAKR[b],ty=m===0?[-1,-.75,-.5,-.25,0]:m===.5?[-1,-.5,0,.5]:m===1.5?[-1,0,1]:[-1,0,1,2],{X,Y,kisi,sumbu}=datar(0,3.5,-1,m,{tx:[0,.5,1,1.5,2,2.5,3,3.5],ty,lx:'c, dalam galat baku',ly:'risiko',h:230,kiri:48,kisi:true})
  const dekat=Math.abs(u-cb)<=.005000001
  return [hint('Kurva: risiko untuk setiap c. Makin rendah makin baik. Garis putus-putus: letak c yang sedang dipilih.')+svg(312,230,kisi+kurva(R,X,Y,0,3.5,undefined,200)+sumbu+garis(X(u),Y(-1),X(u),Y(r),'stroke="var(--muted)" stroke-dasharray="3 4"')+tanda(X(u),Y(r)),`Risiko ${number(r,4)} di c = ${number(u,2)}.`)
    +metrics(['Biaya panjang',bulatkan(biaya,4),`lebar ${number(.4*u,3)} gram`],['Cakupan',u?pasti(cak,2*ekorZ(u)):'0','hadiah rata-rata'],['Risiko',bulatkan(r,4),'biaya − cakupan']),
    dekat?(cb===0?'Melebarkan selang selalu menambah risiko untuk harga ini. Jadi c = 0 yang terbaik, walaupun tidak berguna.':`Tidak ada langkah penggeser yang lebih baik untuk harga ini. Titik terendah yang sebenarnya di c ≈ ${number(cb,4)}.`):u<cb?'Kurvanya masih turun ke kanan. Tambahan cakupan masih lebih besar daripada tambahan biayanya.':'Kurvanya sudah naik ke kanan. Selang ini terlalu lebar untuk harga sebesar ini.']
}])
// §9.5. Tabel 3 lemparan koin: pasangan (jumlah gambar, p) yang cocok menurut selang dua ekor sama 90%.
const CALONP=seq(9,i=>(i+1)/10),cocokB=(x,p)=>{const a=sum(seq(4-x,i=>bino(3,p,x+i))),b=sum(seq(x+1,i=>bino(3,p,i)));return a>=.05&&b>=.05},PENUHB=seq(4,x=>{const f=(p,k)=>sum(seq(4-k,i=>bino(3,p,k+i)));return [x?balikEkor(p=>-f(p,x),-.05,0,1):0,x<3?balikEkor(p=>1-f(p,x+1),.05,0,1):1]})
define('bidangLab','9.5',0,'potong-tabel','Satu tabel, dua potongan','Pilih arah potongannya, lalu pilih kolom atau barisnya.',[
  [{j:0,x:1,p:1},'Kunci datanya: 1 gambar','Baca kolom 1 ke atas dan ke bawah. Di antara sembilan calon, 0,1 sampai 0,8 cocok. Kalau semua p diperiksa, himpunannya sekitar 0,017 sampai 0,865.','Ganti data: 3 gambar'],
  [{j:0,x:3,p:1},'Kunci datanya: 3 gambar','Calon p yang kecil tidak lagi cocok. Yang bertanda 0,4 sampai 0,9. Kalau semua p diperiksa: sekitar 0,368 sampai 1.','Sekarang kunci p = 0,2'],
  [{j:1,x:3,p:1},'Kunci p = 0,2','Baca baris 0,2 ke samping. Hanya hasil 3 gambar yang tidak cocok, dengan peluang 0,2³ = 0,008. Jadi cakupannya 1 − 0,008 = 0,992, bukan 3 dibagi 4.','Kunci p = 0,9'],
  [{j:1,x:3,p:8},'Kunci p = 0,9','Dua hasil yang cocok. Peluangnya bersama 0,972, sedikitnya 0,90. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('j','Yang dikunci',['data','peluang p'],0)+range('x','Jumlah gambar, kalau datanya dikunci',0,3,1,'',1)+pick('p','Calon p, kalau p dikunci',CALONP.map(v=>number(v)),1),({j,x,p})=>{
  const X=i=>64+i*58,Y=i=>262-i*26,C=CALONP.map(q=>seq(4,i=>cocokB(i,q))),P=CALONP[p],A=seq(4,i=>i).filter(i=>C[p][i]),K=CALONP.filter((q,i)=>C[i][x]),cak=sum(A.map(i=>bino(3,P,i)))
  const isi=teks(4,16,'calon p','font-size="13"')+CALONP.map((q,i)=>teks(44,Y(i)+4.5,number(q),kanan+' font-size="13"')+seq(4,k=>{const aktif=j?i===p:k===x;return kotak(X(k),Y(i)-12,54,24,`fill="${C[i][k]?aktif?'var(--gold)':'var(--selected)':'#fff'}" stroke="${aktif?'var(--contrast)':'var(--edge)'}" stroke-width="${aktif?2:1}"`)+(C[i][k]?teks(X(k)+27,Y(i)+5,'✓',tengah+' font-size="14"'):'')}).join('')).join('')+seq(4,k=>teks(X(k)+27,294,k,tengah+' font-size="13"')).join('')+teks(178,312,'jumlah gambar dari 3 lemparan',tengah+' font-size="13" class="q"')
  return [hint('Tanda ✓: pasangan data dan p yang cocok. Kuning: potongan yang sedang dibaca.')+svg(312,320,isi,j?`Baris p ${number(P)}: hasil ${daftar(A.map(String))}.`:`Kolom ${x}: dari sembilan calon, ${number(K[0])} sampai ${number(K.at(-1))} cocok.`)
    +metrics(j?['A(p): hasil yang cocok',himpunan(A.map(String)),`p = ${number(P)}`]:['Calon yang cocok',rentang(K[0],K.at(-1),1),`dari sembilan, kalau ${x} gambar`],j?['Cakupan',A.length===4?'1':bulatTepat(cak),'jumlah peluangnya']:['C(x) lengkap',x?`≈ ${rentang(...PENUHB[x])}`:`0 sampai ≈ ${number(PENUHB[0][1],3)}`,'semua p, bukan hanya sembilan']),
    j?'Di baris ini p tetap dan hasilnya yang berganti. Peluang hasil yang bertanda, dijumlahkan, adalah cakupan di p itu. Jumlah gambar di pengatur tidak dipakai selama p dikunci.':'Di kolom ini datanya tetap dan calon p yang berganti. Calon p di pengatur tidak dipakai selama datanya dikunci.']
}])

const T4=tKanan(4,.025),KF=T4*T4/4
define('fiellerLab','9.5',0,'geser-penyebut','Perubahan 2 derajat dan 3 dus','Geser kedua rata-rata. Sumbu rasionya dimampatkan supaya ujung tak hingga ikut terlihat.',[
  [{x:2,y:3},'Penyebut yang jelas','Tinggi kurva adalah |t|, nilai mutlak statistik t untuk setiap calon rasio θ. Untuk θ = 1,5, selisih ȳ − θx̄ = 3 − 1,5 × 2 = 0, jadi |t| juga 0. Calon bertahan kalau |t| paling besar sekitar 2,776, batas t dengan 4 derajat bebas. Bukti tadi menguadratkan kedua sisi syarat itu, lalu memindahkan sukunya. Gambar ini memakai |t| sendiri, tanpa kuadrat. Calon yang bertahan membentuk satu selang.','Suhu berubah 1,4 saja'],
  [{x:1.4,y:3},'Hampir tak terbatas','Selangnya masih punya dua ujung, tetapi ujung kanannya sekitar 255 dus per derajat.','Suhu berubah 0,1 saja'],
  [{x:.1,y:3},'Dua sinar','Sekarang rasio yang sangat besar, positif maupun negatif, tidak tersingkir. Yang tersingkir tepat calon di antara kedua ujung.','Penjualan berubah 0,2'],
  [{x:.1,y:.2},'Seluruh garis','Seluruh kurva ada di bawah garis batas. Tidak ada rasio yang tersingkir. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('x','Rata-rata perubahan suhu',-3,3,2,' derajat',.1)+range('y','Rata-rata perubahan dus',-3,3,3,' dus',.1),({x,y})=>{
  const a=Math.round(x*10)/10,b=Math.round(y*10)/10,A=a*a-KF,B=a*b,C=b*b-KF,D=B*B-A*C,jenis=A>0?0:D>0?1:2,r=jenis===2?[]:[(B-Math.sqrt(D))/A,(B+Math.sqrt(D))/A].sort((p,q)=>p-q)
  const peta=t=>170+Math.atan(t/1.5)/(Math.PI/2)*126,Y=v=>190-v/9*160,W=w=>{const s=w*Math.PI/2;return 2*Math.abs(b*Math.cos(s)-1.5*a*Math.sin(s))/Math.hypot(Math.cos(s),1.5*Math.sin(s))},wd=t=>Math.atan(t/1.5)/(Math.PI/2),garisW=[...seq(241,i=>-1+i/120),...(a?[wd(b/a)]:[]),...r.map(wd)].sort((p,q)=>p-q),ticks=[[-4,'−4'],[-1,'−1'],[0,'0'],[1,'1'],[4,'4']]
  const isi=[0,3,6,9].map(v=>garis(40,Y(v),300,Y(v),'stroke="var(--line)"')+teks(34,Y(v)+4.5,v,kanan+' font-size="13"')).join('')+teks(4,14,'|t|: jarak dari 0, dalam galat baku','font-size="13"')+garis(44,Y(T4),296,Y(T4),'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="7 4"')+`<path d="M${garisW.map(w=>(170+126*w).toFixed(1)+' '+Y(W(w)).toFixed(1)).join('L')}" fill="none" stroke="var(--accent)" stroke-width="2.6"/>`+garis(44,Y(0),296,Y(0),'stroke="var(--ink)"')+ticks.map(([v,t])=>garis(peta(v),Y(0),peta(v),Y(0)+5,'stroke="var(--ink)"')+teks(peta(v),Y(0)+20,t,tengah+' font-size="12"')).join('')+teks(44,Y(0)+20,'−∞',tengah+' font-size="13"')+teks(296,Y(0)+20,'∞',tengah+' font-size="13"')+teks(170,Y(0)+38,'calon rasio θ, dus per derajat',tengah+' font-size="13" class="q"')
  const z=252,o='stroke="var(--accent)" stroke-width="8"',pk=panahKiri(40,z,'var(--accent)'),pn=panahKanan(300,z,'var(--accent)'),him=garis(44,z,296,z,'stroke="var(--line)"')+(jenis===0?garis(peta(r[0]),z,peta(r[1]),z,o)+r.map(v=>titik(peta(v),z,true,'var(--ink)',4)).join(''):jenis===1?garis(48,z,peta(r[0]),z,o)+garis(peta(r[1]),z,292,z,o)+pk+pn+r.map(v=>titik(peta(v),z,true,'var(--ink)',4)).join(''):garis(48,z,292,z,o)+pk+pn)
  const f=v=>number(v,Math.abs(v)>=100?1:3)
  return [hint('Kurva: |t| untuk setiap calon rasio. Garis putus-putus: batas ≈ 2,776. Garis tebal: calon yang tidak tersingkir, di garis batas atau di bawahnya. Sumbu mendatarnya dimampatkan, jadi jarak di gambar tidak sebanding dengan selisih rasio.')+svg(312,266,isi+him,jenis===0?`Selang ${f(r[0])} sampai ${f(r[1])}.`:jenis===1?`Dua sinar, sampai ${f(r[0])} dan mulai dari ${f(r[1])}.`:'Seluruh garis bilangan.')
    +metrics(['Taksiran ȳ / x̄',a===0?'tidak ada':bulatkan(nol(b/a),3),a===0?'penyebutnya 0':'dus per derajat'],['Bentuk',['selang terbatas','dua sinar','seluruh garis'][jenis],`A ${A>0?'positif':'negatif'}`],['Himpunan 95%',jenis===0?`≈ ${f(r[0])} sampai ${f(r[1])}`:jenis===1?`≤ ${f(r[0])} atau ≥ ${f(r[1])}`:'semua θ',jenis===2?'tidak ada ujung':'kedua ujung ikut, dibulatkan']),
    jenis===0?'Uji dua sisi 5% menolak “rata-rata perubahan suhu nol”. Karena itu himpunannya terbatas.':`Uji dua sisi 5% belum menolak “rata-rata perubahan suhu nol”, jadi rasio yang sangat besar tidak tersingkir. ${jenis===2?'Di sini tidak ada calon rasio yang tersingkir, karena seluruh kurva ada di bawah garis batas.':`Yang tersingkir tepat calon di antara kedua ujung. Rasio 0 ${C>0?'termasuk yang tersingkir':'tidak tersingkir'}.`}`]
}])

const NB=[4,16,100,10000],PB=[.5,.8,.9,.95,.99],cTol=(n,p)=>{const h=Z975/Math.sqrt(n);return balikEkor(c=>-(1-ekorZ(h+c)-ekorZ(c-h)),-p,0,12)}
define('tigaLab','9.5',0,'tiga-rentang','16 botol, rata-rata 601 ml','Pilih banyaknya botol dan bagian botol yang harus termuat.',[
  [{n:1,p:2},'16 botol, isi 90%','Rentang untuk rata-rata paling sempit. Di sini rentang untuk satu botol berikutnya sedikit lebih lebar daripada rentang untuk 90% dari semua botol.','Ukur 10.000 botol'],
  [{n:3,p:2},'10.000 botol','Rentang untuk rata-rata menyusut dari ±1,96 ke ±0,078 ml. Dua rentang lain menyusut jauh lebih sedikit, karena isi botol tetap berbeda-beda.','Minta isi 99%'],
  [{n:3,p:4},'Isi 99%','Hanya rentang toleransi yang melebar. Pertanyaannya sekarang lebih berat.','Kembali ke 4 botol'],
  [{n:0,p:4},'4 botol','Semua rentang melebar, karena letak pusatnya belum pasti. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('n','Banyaknya botol',NB.map(v=>number(v)),1)+pick('p','Bagian botol yang harus termuat',PB.map(v=>number(v*100)+'%'),2),({n,p})=>{
  const N=NB[n],W=[4*Z975/Math.sqrt(N),4*Z975*Math.sqrt(1+1/N),4*cTol(N,PB[p])],X=skala(586,616,40,300),nama=['rata-rata semua botol','satu botol berikutnya',`${number(PB[p]*100)}% dari semua botol`],warna=['var(--accent)','var(--contrast)','var(--ink)']
  const isi=W.map((w,i)=>{const y=40+i*50;return teks(4,y-13,nama[i],'font-size="13"')+garis(40,y,300,y,'stroke="var(--line)"')+garis(X(601-w),y,X(601+w),y,`stroke="${warna[i]}" stroke-width="7"`)+[-1,1].map(s=>garis(X(601+s*w),y-8,X(601+s*w),y+8,`stroke="${warna[i]}" stroke-width="2"`)).join('')}).join('')+garis(X(601),20,X(601),162,'stroke="var(--ink)" stroke-dasharray="2 3"')+garis(40,162,300,162,'stroke="var(--ink)"')+[586,591,596,601,606,611,616].map(v=>garis(X(v),162,X(v),167,'stroke="var(--ink)"')+teks(Math.min(X(v),296),182,v,tengah+' font-size="13"')).join('')+teks(170,200,'isi botol, ml',tengah+' font-size="13" class="q"')
  const r=(w,d=2)=>`≈ ${rentang(601-w,601+w,d)}`,t3=w=>`± ${w.toFixed(3).replace('.',',')} ml`,mirip=r(W[1])===r(W[2])
  return [hint('Tiga rentang pada sumbu yang sama. Garis tegak: rata-rata sampel, 601 ml.')+svg(312,206,isi,W.map((w,i)=>`${nama[i]}: ${rentang(601-w,601+w,2)} ml`).join('. ')+'.')
    +metrics(['Kepercayaan',r(W[0]),t3(W[0])],['Prediksi',r(W[1]),t3(W[1])],['Toleransi',r(W[2]),t3(W[2])]),
    `Ketiganya memakai jaminan 95%, tetapi untuk hal yang berbeda. ${mirip?`Ujung prediksi dan toleransi tampak sama karena dibulatkan. Setengah lebarnya ${W[1].toFixed(3).replace('.',',')} dan ${W[2].toFixed(3).replace('.',',')} ml.`:W[2]>W[1]?'Di sini rentang toleransi yang paling lebar.':'Di sini rentang prediksi yang paling lebar.'} Kalau bagian yang harus termuat diubah, hanya rentang toleransi yang berubah.`]
}])
init()
