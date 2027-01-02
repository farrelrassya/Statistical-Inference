'use strict'
// Alat gambar dan angka yang dipakai semua kegiatan Bab 12.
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
// Separuh lebar label sumbu. Tanda % lebih lebar daripada satu angka.
const lebarTeks=t=>(t.length+(t.includes('%')?1:0))*3.7
const bidang=(a,b,m,{tx=[],ty=[],lab='',kiri=40,h=190,min=0,puncak=12,fx=number,fy=number}={})=>{
  const X=skala(a,b,kiri,300),Y=skala(min,m,h-40,puncak),d=Y(min)
  return {X,Y,h,d,latar:ty.map(v=>garis(kiri-4,Y(v),300,Y(v),'stroke="var(--line)"')+teks(kiri-8,Y(v)+5,fy(v),kanan+' font-size="13"')).join(''),
    sumbu:garis(kiri,Y(0),300,Y(0),'stroke="var(--ink)"')+tx.map(v=>garis(X(v),d,X(v),d+5,'stroke="var(--ink)"')+teks(Math.min(X(v),310-lebarTeks(fx(v))),d+20,fx(v),tengah+' font-size="13"')).join('')+(lab?teks((kiri+300)/2,h-4,lab,tengah+' font-size="13" class="q"'):'')}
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
    sumbu:garis(kiri,d,ujung,d,'stroke="var(--ink)"')+garis(kiri,d,kiri,atasY,'stroke="var(--ink)"')+tx.map(v=>garis(X(v),d,X(v),d+5,'stroke="var(--ink)"')+teks(Math.min(X(v),310-lebarTeks(fx(v))),d+20,fx(v),tengah+' font-size="13"')).join('')+ty.map(v=>garis(kiri-5,Y(v),kiri,Y(v),'stroke="var(--ink)"')+teks(kiri-8,Y(v)+4.5,fy(v),kanan+' font-size="13"')).join('')+teks((kiri+ujung)/2,h-4,lx,tengah+' font-size="13" class="q"')+teks(4,13,ly,'font-size="13" class="q"')}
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
// Sampul Bab 12: lima pesanan antar. Semua angkanya data buatan yang disusun, tidak ada undian.
labs.kurir=root=>{
  root.innerHTML='<div class="kicker"></div><div class="layar"></div><div class="baca"></div><div class="ket" role="status" aria-atomic="true"></div><div class="btns"><button type="button"></button><button type="button"></button></div>'
  const LAMA=[6,8,10,12,14],[kiri,lain]=$$('button',root)
  let tahap=0,mutlak=0,tebak=0
  const X=skala(0,6,34,292),Y=skala(0,16,178,24)
  function gambar(){
    const D=LAMA.map((y,i)=>[i===4&&tahap?0:i+1,y]),f=x=>tahap&&!mutlak?10:4+2*x
    return [0,4,8,12,16].map(v=>garis(34,Y(v),292,Y(v),'stroke="var(--line)"')+teks(27,Y(v)+4.5,v,kanan+' font-size="13"')).join('')+[0,1,2,3,4,5,6].map(v=>garis(X(v),178,X(v),183,'stroke="var(--ink)"')+teks(X(v),198,v,tengah+' font-size="13"')).join('')+teks(163,216,'jarak yang tercatat, km',tengah+' font-size="13" class="q"')+teks(4,12,'lama, menit','font-size="13" class="q"')
      +garis(34,178,292,178,'stroke="var(--ink)"')+(tahap&&!mutlak?garis(X(0),Y(4),X(6),Y(16),'stroke="var(--muted)" stroke-width="2" stroke-dasharray="6 4"'):'')
      +D.map(([x,y])=>garis(X(x),Y(y),X(x),Y(f(x)),'stroke="var(--contrast)" stroke-width="2.6"')).join('')+garis(X(0),Y(f(0)),X(6),Y(f(6)),'stroke="var(--accent)" stroke-width="3.2"')
      +(tahap?garis(X(4.72),Y(14),X(.42),Y(14),'stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="2 4"')+`<path d="M${X(.42).toFixed(1)} ${Y(14).toFixed(1)}l9 -5v10Z" fill="var(--ink)"/>`+titik(X(5),Y(14),false,'var(--muted)',6):'')
      +D.map(([x,y],i)=>i===4?tanda(X(x),Y(y)):titik(X(x),Y(y),true,'var(--accent)',5.5)).join('')
  }
  const BACA=['Satu lingkaran: satu pesanan. Lingkaran besar: pesanan kelima, 5 km dan 14 menit. Garis tebal: garis kuadrat terkecil. Kelima titik tepat di garis itu.','Lingkaran besar: pesanan kelima, sekarang tercatat 0 km. Lingkaran kosong: letaknya semula. Garis tebal: garis yang baru. Garis putus-putus: garis semula. Ruas tegak: kesalahan setiap pesanan.','Lingkaran besar: pesanan kelima, tercatat 0 km. Lingkaran kosong: letaknya semula. Garis tebal: garis dengan jumlah nilai mutlak kesalahan terkecil. Ia sama dengan garis semula. Ruas tegak: kesalahan pesanan kelima.']
  const isi=(t,m,cocok)=>`<div class="duaTebak"><div><small>Kemiringan semula</small><b>2 menit per km</b></div><div><small>${m?'Cara nilai mutlak':'Setelah jarak berubah'}</small><b>${t?m?'2 menit per km':'0 menit per km':'?'}</b></div></div><small>${!t?'<b class="sebaris">Ramalkan dulu.</b> Empat pesanan lain tidak berubah. Kalau 5 km tercatat 0 km, kira-kira berapa kemiringan garis kuadrat terkecilnya?'
    :m?'Cara ini menjumlahkan besar setiap kesalahan. Tandanya dibuang, dan tidak ada yang dikuadratkan. Jumlah kesalahan kelima pesanan 10 menit dengan garis semula, dan 12 menit dengan garis datar. Ini baru membandingkan dua garis. <a href="#rumus-mutlak-kurir">Alasan untuk semua garis</a> ada di bawah.'
    :`Ramalanmu ${cocok?'cocok':'belum cocok'}. Garisnya sekarang datar di 10 menit. Jumlah kuadrat kesalahannya 40 menit². Kalau garis semula dipertahankan, pesanan kelima saja menyumbang 10² = 100 menit².`}</small>`
  function show(){
    const k=tahap+mutlak
    $('.kicker',root).innerHTML=`Contoh yang disusun<br>${['5 pesanan, catatan awal','satu jarak tercatat 0 km','satu jarak tercatat 0 km, cara lain'][k]}`
    $('.layar',root).innerHTML=svg(306,222,gambar(),`Lama antar dalam menit terhadap jarak dalam km. Pesanan: 1 km 6 menit, 2 km 8 menit, 3 km 10 menit, 4 km 12 menit, dan ${tahap?0:5} km 14 menit. ${['Garisnya 4 + 2 kali jarak.','Garis kuadrat terkecilnya datar di 10 menit.','Garis dengan jumlah nilai mutlak kesalahan terkecil 4 + 2 kali jarak.'][k]}`)
    $('.baca',root).innerHTML=`<div class="tumpuk">${[k,...[0,1,2].filter(v=>v!==k)].map((t,i)=>`<p${i?' aria-hidden="true"':''}>${BACA[t]}</p>`).join('')}</div>`
    $('.ket',root).innerHTML=`<div class="tumpuk"><div class="tally3">${isi(tahap,mutlak,tebak===1)}</div>${[[0,0],[1,0],[1,1]].map(([t,m])=>`<div class="tally3" aria-hidden="true">${isi(t,m,false)}</div>`).join('')}</div>`
    kiri.textContent=!tahap?'1 atau lebih':mutlak?'Pakai kuadrat lagi':'Pakai nilai mutlak';lain.textContent=!tahap?'Kurang dari 1':'Mulai lagi'
    kiri.classList.toggle('go',!!tahap);lain.classList.toggle('go',false)
  }
  kiri.onclick=()=>{if(!tahap){tebak=0;tahap=1}else mutlak=1-mutlak;show()}
  lain.onclick=()=>{if(!tahap){tebak=1;tahap=1}else tahap=mutlak=0;show()}
  show()
}
// Baris ringkas di atas pengatur ditulis learn.js sebagai "nama = nilai". Kalau nilainya hampiran atau batas, tanda samanya dibuang.
const rapikanStatus=new MutationObserver(M=>{for(const e of new Set(M.map(m=>m.target.nodeType===1?m.target:m.target.parentElement))){if(!e?.classList.contains('peek'))continue;const a=e.textContent,b=a.replace(/ = ([≈<>])/g,' $1');if(a!==b)e.textContent=b}})
if($('main'))rapikanStatus.observe($('main'),{childList:true,subtree:true})
// Alat regresi yang dipakai semua kegiatan Bab 12. Semuanya dihitung dari data, tanpa undian.
const TITIK24=[[3.74,3.22],[3.66,4.87],[.78,.12],[2.4,2.31],[2.18,4.25],[1.93,2.24],[.2,2.81],[2.5,3.71],[3.5,3.11],[1.35,.9],[2.36,4.39],[3.13,4.36],[1.22,1.23],[1,3.13],[1.29,4.05],[.95,2.28],[1.05,3.6],[2.92,5.39],[1.76,4.12],[.51,3.16],[2.17,4.4],[1.99,1.18],[1.53,2.54],[2.6,4.89]]
// Garis kuadrat terkecil dan ringkasannya dari daftar [x, y].
const regresi=D=>{const n=D.length,mx=rata(D.map(d=>d[0])),my=rata(D.map(d=>d[1])),sxx=sum(D.map(d=>(d[0]-mx)**2)),syy=sum(D.map(d=>(d[1]-my)**2)),sxy=sum(D.map(d=>(d[0]-mx)*(d[1]-my))),b=sxy/sxx;return {n,mx,my,sxx,syy,sxy,b,a:my-b*mx,rss:sum(D.map(d=>(d[1]-my-b*(d[0]-mx))**2))}}
const R24=regresi(TITIK24)
// Semua garis lewat dua titik yang jumlah selisih mutlaknya terkecil. Lebih dari satu anggota berarti pilihannya tidak tunggal.
const ladGaris=D=>{let m=Infinity,G=[];for(let i=0;i<D.length;i++)for(let j=0;j<i;j++){const [p,q]=D[i],[r,s]=D[j];if(p===r)continue;const b=(q-s)/(p-r),a=q-b*p,t=sum(D.map(([x,y])=>Math.abs(y-a-b*x)));if(t<m-1e-9){m=t;G=[[a,b]]}else if(t<m+1e-9&&!G.some(g=>Math.abs(g[0]-a)+Math.abs(g[1]-b)<1e-9))G.push([a,b])}return {m,G,a:G[0][0],b:G[0][1]}}
const tulisGaris=(a,b,d=2)=>{const p=nol(+a.toFixed(d)),q=nol(+b.toFixed(d));return q===0?number(p,d):p===0?`${q<0?'−':''}${Math.abs(q)===1?'':number(Math.abs(q),d)}x`:`${number(p,d)} ${q<0?'−':'+'} ${Math.abs(q)===1?'':number(Math.abs(q),d)}x`}
// Ruas garis y = a + bx yang ada di dalam kotak. Kosong kalau garisnya tidak lewat.
const ruas=(a,b,x0,x1,y0,y1)=>{const e=1e-9,T=(b===0?[x0,x1]:[x0,x1,(y0-a)/b,(y1-a)/b]).filter(x=>x>=x0-e&&x<=x1+e&&a+b*x>=y0-e&&a+b*x<=y1+e);if(T.length<2)return null;const u=Math.min(...T),v=Math.max(...T);return v-u>1e-6?[u,a+b*u,v,a+b*v]:null}
const gambarRuas=(a,b,[x0,x1,y0,y1],X,Y,o)=>{const r=ruas(a,b,x0,x1,y0,y1);return r?garis(X(r[0]),Y(r[1]),X(r[2]),Y(r[3]),o):''}
const PENUH='stroke="var(--accent)" stroke-width="3.2"',ABU='stroke="var(--muted)" stroke-width="2.2" stroke-dasharray="6 4"',HITAM='stroke="var(--ink)" stroke-width="2.4"'
const antara=(v,a,b)=>Math.min(b,Math.max(a,v))
// Kuantil dengan peluang dua ekor al untuk t, dan ekor atas al untuk F.
const kuantilT=(v,al)=>{let a=0,b=1;while(ekorT(v,b)>al)b*=2;for(let i=0;i<90;i++){const c=(a+b)/2;if(ekorT(v,c)>al)a=c;else b=c}return (a+b)/2}
const kuantilF=(p,q,al)=>{let a=0,b=1;while(fCdf(p,q,b)[1]>al)b*=2;for(let i=0;i<90;i++){const c=(a+b)/2;if(fCdf(p,q,c)[1]>al)a=c;else b=c}return (a+b)/2}
// §12.1. Tiga contoh kecil yang disusun. Tidak ada undian.
define('ukurLab','12.1',0,'ukur-lab','Seberapa landai garisnya kalau jarak diukur meleset?','Geser besar kesalahan ukurnya.',[
  [{d:0},'Jarak tercatat tepat','Dua jarak sebenarnya, 2 km dan 4 km, masing-masing dicatat dua kali. Lama antarnya 8 dan 12 menit. Empat catatan tampak sebagai dua lingkaran karena setiap pasang saling menutupi. Garisnya naik 2 menit untuk setiap km. Tebak dulu, apa yang terjadi kalau setiap jarak meleset 1 km, sekali ke bawah dan sekali ke atas?','Melesetkan 1 km'],
  [{d:1},'Meleset 1 km','Jarak 2 km tercatat 1 dan 3. Jarak 4 km tercatat 3 dan 5. Lama antarnya tetap. Kemiringannya turun menjadi 1 menit per km, separuh dari yang benar.','Melesetkan 2 km'],
  [{d:2},'Meleset 2 km','Kemiringannya tinggal 0,4 menit per km. Titiknya makin tersebar ke samping, sedangkan tingginya tidak berubah. Tekan “Atur sendiri” untuk mencoba besar yang lain.']
],()=>[range('d','Besar kesalahan ukur jarak',0,2,0,' km',.25),({d})=>{
  const D=[[2-d,8],[2+d,8],[4-d,12],[4+d,12]],R=regresi(D),{X,Y,sumbu}=datar(0,6,0,16,{tx:[0,1,2,3,4,5,6],ty:[0,4,8,12,16],lx:'jarak, km',ly:'lama, menit',h:250})
  const isi=sumbu+gambarRuas(4,2,[0,6,0,16],X,Y,ABU)+[[2,8],[4,12]].map(([x,y])=>(d?garis(X(x-d),Y(y),X(x+d),Y(y),'stroke="var(--contrast)" stroke-width="2"'):'')+titik(X(x),Y(y),false,'var(--muted)',6)).join('')+gambarRuas(R.a,R.b,[0,6,0,16],X,Y,PENUH)+D.map(([x,y])=>titik(X(x),Y(y),true,'var(--accent)',5)).join('')
  return [hint('Lingkaran penuh: jarak yang tercatat. Lingkaran kosong: jarak sebenarnya. Garis putus-putus: garis yang benar, 4 + 2x. Garis tebal: garis kuadrat terkecil dari yang tercatat.')+svg(312,250,isi,`Dua jarak sebenarnya 2 dan 4 km dengan kesalahan ukur ${number(d,2)} km. Kemiringan garis kuadrat terkecil ${kata(R.b,3)} menit per km.`)
    +metrics(['Kemiringan garis',bulatkan(R.b,3),'menit per km, yang benar 2'],['Ragam jarak tercatat',number(1+d*d,4),`1 + ${number(d,2)}² km²`],['Pengalinya',bulatkan(1/(1+d*d),3),`1 / (1 + ${number(d,2)}²)`]),
    `Jarak sebenarnya punya ragam 1 km², karena 2 dan 4 masing-masing berjarak 1 dari rata-ratanya. ${d?`Kesalahan ukur menambah ${number(d*d,4)} km². Kemiringannya menjadi 2 dibagi ${number(1+d*d,4)}.`:'Tanpa kesalahan ukur, garisnya tepat.'} Di sini semua ragam memakai pembagi 4, banyaknya catatan.`]
}])

define('batasLab','12.1',0,'batas-lab','Kapan garis lurus memberi peluang yang mustahil?','Geser jaraknya. Keduanya disusun supaya melewati peluang 0,3 di 2 km dan 0,5 di 4 km.',[
  [{x:2},'Jarak 2 km','Garis lurus dan kurva lengkung sama-sama memberi peluang terlambat 0,3, jadi lingkaran penuh menutupi lingkaran kosong. Artinya sekitar 3 dari 10 pesanan sejauh ini terlambat dalam jangka panjang. Tebak dulu, mana yang masih berupa peluang di 12 km?','Geser ke 12 km'],
  [{x:12},'Jarak 12 km','Garis lurus memberi 1,3, padahal peluang tidak bisa lebih dari 1. Kurva lengkung memberi sekitar 0,967. Ia makin dekat ke 1 tanpa pernah mencapainya. Tekan “Atur sendiri” untuk mencari jarak tempat garis lurus melewati 1.']
],()=>[range('x','Jarak',0,16,2,' km',.5),({x})=>{
  const b=Math.log(7/3)/2,a=-4*b,f=v=>1/(1+Math.exp(-a-b*v)),g=.1+.1*x,p=f(x),{X,Y,sumbu}=datar(0,16,0,1.8,{tx:[0,4,8,12,16],ty:[0,.5,1,1.5],lx:'jarak, km',ly:'peluang terlambat',h:250})
  const isi=kotak(X(0),Y(1.8),X(16)-X(0),Y(1)-Y(1.8),'fill="var(--sand)"')+teks(X(.6),Y(1.62),'di atas 1, mustahil','font-size="13"')+garis(X(0),Y(1),X(16),Y(1),'stroke="var(--contrast)" stroke-width="1.6"')+sumbu+garis(X(0),Y(.1),X(16),Y(1.7),PUTUS)+kurva(f,X,Y,0,16)+garis(X(x),Y(0),X(x),Y(Math.max(g,p)),TIPIS)+titik(X(x),Y(g),false,'var(--contrast)',6)+tanda(X(x),Y(p))
  return [hint('Garis putus-putus: 0,1 + 0,1x. Kurva tebal: bentuk logistik. Lingkaran kosong dan lingkaran penuh: nilai keduanya di jarak yang dipilih.')+svg(312,250,isi,`Di ${number(x,1)} km garis lurus memberi ${number(g,2)} dan kurva logistik memberi ${lisan(p,1-p,3)}.`)
    +metrics(['Garis lurus',number(g,2),g>1?'lebih dari 1':'masih berupa peluang'],['Kurva logistik',bulatTepat(p,3),'selalu di antara 0 dan 1'],['Terlambat dibagi tepat waktu',bulatkan(p/(1-p),3),'menurut kurva logistik']),
    `${g>1?`Pada ${number(x,1)} km garis lurus meramalkan lebih dari 100% pesanan terlambat. Modelnya tidak bisa dipakai di sini.`:g===1?'Di 9 km garis lurus tepat 1. Lebih jauh sedikit saja, nilainya sudah mustahil.':`Pada ${number(x,1)} km keduanya masih memberi peluang yang sah${x===2||x===4?', dan nilainya sama. Lingkaran penuh menutupi yang kosong':''}.`} Peluang di garis lurus naik 0,1 untuk setiap km. Di kurva lengkung, perbandingan terlambat dengan tepat waktu dikali 7/3 untuk setiap 2 km. Hitungannya ada di panel berikut.`]
}])

define('tarikLab','12.1',0,'tarik-lab','Seberapa kuat satu jarak menarik garisnya?','Geser jarak yang tercatat untuk pesanan kelima. Empat pesanan lain tetap.',[
  [{c:5,m:0},'Catatan yang benar','Pesanan kelima berjarak 5 km dan lamanya 14 menit. Semua titik di garis 4 + 2x. Tebak dulu, mana yang lebih besar pengaruhnya pada garis kuadrat terkecil, tercatat 4 km atau tercatat 0 km?','Catat 4 km'],
  [{c:4,m:0},'Tercatat 4 km','Kemiringannya malah naik sedikit, dari 2 menjadi sekitar 2,35 menit per km. Titik yang meleset bisa menarik garis ke atas juga. Jumlah kuadrat kesalahannya sekitar 2,35 menit². Kedua angka ini kebetulan sama, tetapi yang diukur berbeda.','Catat 0 km'],
  [{c:0,m:0},'Tercatat 0 km','Kemiringannya menjadi 0, sama seperti di sampul. Letak catatan yang salah ada di ujung, jadi tarikannya kuat.','Pakai nilai mutlak'],
  [{c:0,m:1},'Nilai mutlak','Garisnya kembali ke 4 + 2x. Cara ini tidak mengkuadratkan kesalahan. Tekan “Atur sendiri” dan geser jaraknya sampai lebih dari 6 km. Di sana cara ini pun ikut bergeser.']
],()=>[pick('m','Yang dijumlahkan',['kuadrat kesalahan','nilai mutlak kesalahan'],0)+range('c','Jarak tercatat, pesanan kelima',0,10,5,' km',.5),({c,m})=>{
  const D=[[1,6],[2,8],[3,10],[4,12],[c,14]],R=regresi(D),L=ladGaris(D),asal=L.G.find(g=>Math.abs(g[1]-2)<1e-9)||L.G[0],[a,b]=m?asal:[nol(R.a),nol(R.b)],r=D.map(([x,y])=>nol(y-a-b*x)),J=m?sum(r.map(Math.abs)):sum(r.map(v=>v*v)),J0=m?Math.abs(10-2*c):(10-2*c)**2,{X,Y,sumbu}=datar(0,10,0,20,{tx:[0,2,4,6,8,10],ty:[0,4,8,12,16,20],lx:'jarak yang tercatat, km',ly:'lama, menit',h:250})
  const isi=sumbu+gambarRuas(4,2,[0,10,0,20],X,Y,ABU)+D.map(([x,y])=>garis(X(x),Y(y),X(x),Y(antara(a+b*x,0,20)),'stroke="var(--contrast)" stroke-width="2.4"')).join('')+gambarRuas(a,b,[0,10,0,20],X,Y,PENUH)+D.map(([x,y],i)=>i===4?tanda(X(x),Y(y)):titik(X(x),Y(y),true,'var(--accent)',5)).join('')
  return [hint('Lingkaran besar: pesanan kelima. Garis putus-putus: 4 + 2x. Garis tebal: garis terbaik menurut cara yang dipilih. Ruas tegak: kesalahannya.')+svg(312,250,isi,`Lima pesanan. Pesanan kelima tercatat ${number(c,1)} km dan 14 menit. Garisnya ${tulisGaris(a,b)}.`)
    +metrics(['Kemiringan garis',bulatkan(b,3),'menit per km'],[m?'Jumlah nilai mutlak':'Jumlah kuadrat',bulatkan(J,2),m?'menit':'menit²'],['Kalau tetap 4 + 2x',number(J0,2),m?'menit':'menit²']),
    `${c===5?'Catatan kelima benar, jadi kedua cara memberi garis yang sama dengan kesalahan 0.':m?L.G.length>1?'Di 6 km ada lebih dari satu garis dengan jumlah nilai mutlak yang sama kecil. Yang digambar 4 + 2x. Garis 5 + 1,5x juga memberi 2 menit.':Math.abs(b-2)<1e-9?`Garis 4 + 2x tetap terpilih. Ia tepat di empat titik, dan hanya pesanan kelima yang meleset ${number(Math.abs(10-2*c),1)} menit.`:`Garisnya ikut bergeser. Pesanan kelima sekarang jauh di kanan, sehingga menarik garis ke arahnya memberi jumlah ${number(J,2)}, lebih kecil dari ${number(J0,2)}.`:`Garis 4 + 2x memberi jumlah kuadrat ${number(J0,2)} menit². Garis yang dipilih memberi ${kata(J,2)} menit², jadi garisnya bergeser${b===0?' sampai datar':''}. Kemiringannya ${kata(nol(b),2)} menit per km.`}${m&&c>6?' Tanpa kuadrat pun, titik yang jauh ke samping tetap bisa menarik garisnya.':''}`]
}])
// §12.2 pembuka dan bagian 1. duaGalatLab memakai angka yang dipilih. duaModelLab memakai undian berkode 1221.
define('duaGalatLab','12.2',0,'dua-galat-lab','Ke mana satu titik pindah kalau kedua alat meleset?','Geser kesalahan kedua alat.',[
  [{d:0,e:-.5},'Hanya y yang meleset','Titik sebenarnya (2; 2). Alat kedua membaca 0,5 terlalu rendah, jadi yang tercatat (2; 1,5). Tebak dulu, kalau hanya x yang meleset 1 ke kanan, apakah titiknya masih di garis?','Melesetkan x saja'],
  [{d:1,e:0},'Hanya x yang meleset','Yang tercatat (3; 2). Di x = 3 tinggi garisnya 2,5. Titiknya tampak 0,5 terlalu rendah, padahal y-nya benar.','Melesetkan keduanya'],
  [{d:1,e:.5},'Keduanya meleset','Yang tercatat (3; 2,5), tepat di garis. Titiknya tampak sempurna, padahal kedua bacaannya salah. Tekan “Atur sendiri” dan cari pasangan kesalahan lain yang membuat titiknya tetap di garis.']
],()=>[range('d','Kesalahan alat x, δ',-1.5,1.5,0,'',.25)+range('e','Kesalahan alat y, ε',-1.5,1.5,-.5,'',.25),({d,e})=>{
  const x=2+d,y=2+e,g=1+x/2,j=nol(y-g),{X,Y,sumbu,kisi}=datar(0,4,0,4,{tx:[0,1,2,3,4],ty:[0,1,2,3,4],lx:'x',ly:'y',h:272,kisi:true})
  const isi=kisi+sumbu+gambarRuas(1,.5,[0,4,0,4],X,Y,PENUH)+(d?garis(X(2),Y(2),X(x),Y(2),'stroke="var(--muted)" stroke-width="2.2" stroke-dasharray="4 4"'):'')+(e?garis(X(x),Y(2),X(x),Y(y),'stroke="var(--muted)" stroke-width="2.2" stroke-dasharray="4 4"'):'')+(j?garis(X(x)+5,Y(y),X(x)+5,Y(g),'stroke="var(--contrast)" stroke-width="3.2"'):'')+titik(X(2),Y(2),false,'var(--accent)',6.5)+tanda(X(x),Y(y))
  return [hint('Lingkaran kosong: titik sebenarnya. Lingkaran kuning: yang tercatat. Garis putus-putus: kedua kesalahan. Ruas tebal vertikal: selisih vertikal titik yang tercatat dengan garis.')+svg(312,272,isi,`Garis 1 tambah setengah x. Titik sebenarnya (2; 2). Yang tercatat (${number(x,2)}; ${number(y,2)}). Selisih vertikalnya dengan garis ${number(j,3)}.`)
    +metrics(['Yang tercatat',`(${number(x,2)}; ${number(y,2)})`,'sebenarnya (2; 2)'],['Tinggi garis di sana',number(g,3),`1 + ½ · ${number(x,2)}`],['Selisih vertikal',number(j,3),`ε − ½δ = ${number(e,2)} − ${d<0?'('+number(d/2,3)+')':number(d/2,3)}`]),
    `${d===0&&e===0?'Tidak ada yang meleset, jadi yang tercatat sama dengan titik sebenarnya. Lingkaran kuning menutupi lingkaran kosong.':j===0?'Titiknya tepat di garis, tetapi bukan di tempat yang benar. Kedua kesalahannya saling menutup karena ε sama dengan setengah δ. Selisih vertikalnya 0, jadi tidak ada ruas tebal.':`Titiknya ${j<0?'di bawah':'di atas'} garis, jadi selisihnya ${j<0?'negatif':'positif'}. Panjang ruas tebalnya ${number(Math.abs(j),3)}, yaitu selisih tanpa tandanya. Dari catatan saja, orang tidak bisa tahu berapa bagian yang berasal dari x dan berapa yang dari y.`}`]
}])

// Percobaan ke-r di model j. Enam objek, setiap objek memakai dua galat. Di model struktural nilai sebenarnya diundi lebih dulu.
const ulangModel=(j,r)=>{const u=acak(1221,1000*j+r),z=j?seq(6,()=>3.5+1.7*normalAcak(u)):[1,2,3,4,5,6];return z.map(v=>{const d=.35*normalAcak(u),e=.35*normalAcak(u);return [v,v+d,1+v/2+e]})}
define('duaModelLab','12.2',0,'dua-model-lab','Di mana bacaan objek pertama kalau percobaannya diulang?','Pilih modelnya, lalu geser banyaknya ulangan.',[
  [{j:0,n:1},'Satu percobaan','Nilai sebenarnya keenam objek ditahan di 1, 2, 3, 4, 5, dan 6. Setiap objek diukur sekali. Tebak dulu, kalau percobaannya diulang 100 kali, di mana bacaan objek pertama akan berkumpul?','Ulangi 100 kali'],
  [{j:0,n:100},'Seratus ulangan, objeknya tetap','Titik kecil adalah bacaan objek pertama dari semua ulangan. Semuanya di sekitar (1; 1,5), karena objeknya selalu sama. Yang berubah hanya kesalahan alat.','Undi objek baru juga'],
  [{j:1,n:100},'Seratus ulangan, objeknya baru','Setiap percobaan sekarang mengambil enam objek baru dari populasi. Bacaan objek pertama tersebar memanjang mengikuti garis. Tekan “Atur sendiri” untuk menambah ulangannya satu per satu.']
],()=>[pick('j','Nilai sebenarnya',['ditahan, fungsional','diundi, struktural'],0)+range('n','Banyaknya ulangan',1,100,1),({j,n})=>{
  const O=seq(n,r=>ulangModel(j,r)),D=O.map(o=>o[0]),A=O[n-1],K=[-2,9,-1,7],{X,Y,sumbu}=datar(K[0],K[1],K[2],K[3],{tx:[0,2,4,6,8],ty:[0,2,4,6],lx:'x',ly:'y',h:262}),dalam=([,x,y])=>x>=K[0]&&x<=K[1]&&y>=K[2]&&y<=K[3],luar=[...D,...A.slice(1)].filter(p=>!dalam(p)).length
  const mx=rata(D.map(p=>p[1])),my=rata(D.map(p=>p[2])),kov=n>1?sum(D.map(p=>(p[1]-mx)*(p[2]-my)))/(n-1):NaN,rg=ragam(D.map(p=>p[1]))
  const isi=sumbu+gambarRuas(1,.5,K,X,Y,'stroke="var(--accent)" stroke-width="2.4"')+D.slice(0,-1).filter(dalam).map(p=>titik(X(p[1]),Y(p[2]),true,'var(--contrast)',2)).join('')+A.map(([v,x,y],i)=>dalam([v,x,y])?garis(X(v),Y(1+v/2),X(x),Y(y),'stroke="var(--muted)" stroke-width="1.6"')+titik(X(v),Y(1+v/2),false,'var(--accent)',4.5)+(i?titik(X(x),Y(y),true,'var(--accent)',4.5):tanda(X(x),Y(y))):'').join('')
  return [hint('Lingkaran kosong: nilai sebenarnya di garis. Lingkaran penuh: bacaannya di ulangan terakhir. Lingkaran kuning: objek pertama. Titik kecil: bacaan objek pertama di ulangan sebelumnya.')+svg(312,262,isi,`Enam objek di garis 1 tambah setengah x pada ulangan ke-${n}. Objek pertama terbaca ${kata(A[0][1])} dan ${kata(A[0][2])}.`)
    +metrics(['Ragam x objek pertama',n>1?bulatkan(rg,3):'belum ada',`dari ${n} ulangan, teori ${j?'3,0125':'0,1225'}`],['Kovarians x dan y',n>1?bulatkan(kov,3):'belum ada',`objek pertama, teori ${j?'1,445':'0'}`],['Objek pertama kini',`≈ ${number(A[0][0],2)}`,'nilai sebenarnya'].map((t,i)=>i===1&&!j?'1':t)),
    `${j?'Nilai sebenarnya diundi dari populasi normal dengan rata-rata 3,5 dan simpangan baku 1,7. Ragam bacaan x menjumlahkan ragam objek dan ragam alat, 2,89 + 0,1225.':'Nilai sebenarnya objek pertama selalu 1. Ragam bacaan x hanya berasal dari alatnya, 0,35² = 0,1225, dan kedua bacaannya tidak berkaitan.'} ${n===1?'Ragam dan kovarians baru bisa dihitung dari dua ulangan atau lebih.':'Ragam dan kovarians dari ulangan memakai pembagi n − 1, dan hasil undiannya tidak tepat sama dengan teori.'}${luar?` Ada ${luar} bacaan di luar gambar yang tetap dihitung.`:''}`]
}])
// §12.2 bagian 2. Kedua kegiatan memakai satuan yang sama panjang di kedua sumbu, supaya sudut siku tampak siku.
const setara=(ax,bx,ay,by,o)=>datar(ax,bx,ay,by,{h:Math.round(260*(by-ay)/(bx-ax))+66,...o})
define('jarakLab','12.2',0,'jarak-lab','Titik mana di garis yang paling dekat?','Geser calon titik di sepanjang garis.',[
  [{t:1},'Lurus ke bawah','Calon titiknya (1; 1,5), tepat di bawah titik data. Jaraknya 2. Tebak dulu, ke kiri atau ke kanan supaya jaraknya lebih pendek?','Geser ke x = 1,8'],
  [{t:1.8},'Sudut siku','Jaraknya sekitar 1,789, yang terpendek. Ruasnya membentuk sudut siku dengan garis. Kalau kamu bergeser sedikit ke mana pun, jaraknya bertambah.','Geser ke x = 3'],
  [{t:3},'Terlalu jauh','Jaraknya naik lagi menjadi sekitar 2,236. Tekan “Atur sendiri” dan amati kurva kuadrat jaraknya di bawah.']
],()=>[range('t','Letak calon titik, x',0,4,1,'',.1),({t})=>{
  const y=1+t/2,q=(t-1)**2+(3.5-y)**2,tepat=Math.abs(t-1.8)<1e-9,{X,Y,sumbu,kisi}=setara(0,4,0,4,{tx:[0,1,2,3,4],ty:[0,1,2,3,4],kisi:true})
  const u=[1/Math.sqrt(1.25),.5/Math.sqrt(1.25)],v=[-u[1],u[0]],P=(a,b)=>[1.8+a*u[0]+b*v[0],1.9+a*u[1]+b*v[1]],[A,B,C]=[P(-.2,0),P(-.2,.2),P(0,.2)],S='stroke="var(--ink)" stroke-width="1.6"'
  const isi=kisi+sumbu+gambarRuas(1,.5,[0,4,0,4],X,Y,PENUH)+garis(X(1),Y(3.5),X(1),Y(1.5),ABU)+garis(X(1),Y(3.5),X(t),Y(y),'stroke="var(--contrast)" stroke-width="3"')+(tepat?garis(X(A[0]),Y(A[1]),X(B[0]),Y(B[1]),S)+garis(X(B[0]),Y(B[1]),X(C[0]),Y(C[1]),S):'')+titik(X(1),Y(3.5),true,'var(--ink)',5.5)+tanda(X(t),Y(y))
  const f=s=>(s-1)**2+(2.5-s/2)**2,L=bidang(0,4,10,{tx:[0,1,2,3,4],ty:[0,5,10],lab:'letak calon titik, x',h:150,puncak:26})
  const isi2=L.latar+kurva(f,L.X,L.Y,0,4)+L.sumbu+garis(L.X(t),L.Y(q),L.X(t),L.Y(0),TIPIS)+tanda(L.X(t),L.Y(q))+teks(4,13,'kuadrat jarak','font-size="13" class="q"')
  return [hint('Lingkaran hitam: titik data. Lingkaran kuning: calon titik di garis. Ruas tebal: jaraknya. Garis putus-putus: jarak vertikal.')+svg(312,326,isi,`Titik 1; 3,5 dan garis 1 tambah setengah x. Calon titiknya ${number(t,1)}; ${number(y,2)}. Jaraknya ${kata(Math.sqrt(q),3)}.`)+svg(312,150,isi2,`Kuadrat jarak terhadap letak calon titik. Di ${number(t,1)} nilainya ${number(q,4)}.`)
    +metrics(['Calon titik',`(${number(t,1)}; ${number(y,2)})`],['Jarak',bulatkan(Math.sqrt(q),3),'satuan gambar'],['Kuadrat jarak',number(q,4),'terkecil 3,2']),
    `${tepat?'Ini titik terdekat. Rumusnya memberi (1 + ½ · 2,5) / (1 + ¼) = 1,8.':`Kuadrat jaraknya ${number(q,4)}, lebih besar ${number(q-3.2,4)} dari yang terkecil.`} Kalau x dipertahankan di 1, kuadrat jaraknya 4. Pembagi 1 + b² = 1,25 mengubah 4 menjadi 3,2.`]
}])

define('ortoLab','12.2',0,'orto-lab','Jarak mana yang membuat garisnya terpilih?','Pilih jenis jaraknya, lalu putar garisnya.',[
  [{j:0,b:.7},'Jarak vertikal','Garis yang sedang diputar punya kemiringan 0,7. Jumlah kuadrat jarak vertikalnya sekitar 33,13. Yang terkecil ada di kemiringan sekitar 0,678, di antara dua takik penggeser. Tebak dulu, kalau yang dihitung jarak terpendek, apakah garis ini masih baik?','Ganti ke jarak terpendek saja'],
  [{j:1,b:.7},'Jarak terpendek, garis tetap 0,7','Garisnya tidak diputar. Yang berganti cara mengukur jaraknya, dan setiap ruas sekarang tegak lurus dengan garis. Jumlah kuadratnya sekitar 22,23, sedangkan yang terkecil sekitar 14,57. Jadi garis 0,7 tidak lagi baik.','Putar garisnya ke 1,9'],
  [{j:1,b:1.9},'Jarak terpendek, garis diputar','Jumlah kuadratnya turun ke sekitar 14,57. Kemiringan terbaik untuk jarak terpendek sekitar 1,876, jauh lebih curam dari 0,7.','Ganti ke jarak mendatar saja'],
  [{j:2,b:1.9},'Jarak mendatar, garis tetap 1,9','Garisnya tidak diputar. Sekarang setiap ruas mendatar. Jumlah kuadratnya sekitar 18,61, dan yang terkecil sekitar 17,33. Angka ini tidak dibandingkan dengan 14,57, karena jarak yang diukur berbeda.','Putar garisnya ke 2,8'],
  [{j:2,b:2.8},'Jarak mendatar, garis diputar','Jumlahnya turun ke sekitar 17,33. Yang terbaik untuk jarak mendatar sekitar 2,817. Itu garis yang didapat kalau x diramalkan dari y, lalu digambar di sumbu yang sama. Tekan “Atur sendiri” untuk memutar garisnya.']
],()=>[pick('j','Jarak yang dihitung',['vertikal','terpendek','mendatar'],0)+range('b','Kemiringan garis',-1,5,.7,'',.05),({j,b})=>{
  const a=R24.my-b*R24.mx,T=v=>{const s=R24.syy-2*v*R24.sxy+v*v*R24.sxx;return j===0?s:j===1?s/(1+v*v):v?s/(v*v):Infinity},q=T(b),D=R24.sxx-R24.syy,B=[R24.b,(-D+Math.sqrt(D*D+4*R24.sxy**2))/(2*R24.sxy),R24.syy/R24.sxy][j],min=T(B),K=[-1,5,0,6],{X,Y,sumbu}=setara(...K,{tx:[0,1,2,3,4],ty:[0,2,4,6]})
  let luar=0
  const kaki=TITIK24.map(([x,y])=>j===0?[x,a+b*x]:j===1?(t=>[t,a+b*t])((x+b*(y-a))/(1+b*b)):b?[(y-a)/b,y]:null)
  const ruasan=TITIK24.map(([x,y],i)=>{const k=kaki[i];if(!k)return '';let [u,v]=k;if(u<K[0]||u>K[1]||v<K[2]||v>K[3]){luar++;const s=Math.min(...[[u-x,u>x?K[1]-x:K[0]-x],[v-y,v>y?K[3]-y:K[2]-y]].filter(([d])=>Math.abs(d)>1e-12).map(([d,m])=>m/d));u=x+(u-x)*s;v=y+(v-y)*s}return garis(X(x),Y(y),X(u),Y(v),'stroke="var(--contrast)" stroke-width="1.8"')}).join('')
  const isi=sumbu+ruasan+gambarRuas(a,b,K,X,Y,PENUH)+TITIK24.map(([x,y])=>titik(X(x),Y(y),true,'var(--accent)',3.4)).join('')+tanda(X(R24.mx),Y(R24.my))
  const L=bidang(-1,5,60,{tx:[-1,0,1,2,3,4,5],ty:[0,30,60],lab:'kemiringan garis',h:160,puncak:26}),[G,atas]=kurvaBatas(T,L.X,L.Y,-1,5,60,undefined,600)
  const isi2=L.latar+G+L.sumbu+garis(L.X(B),L.Y(min),L.X(B),L.Y(0),PUTUS)+(q<=60?tanda(L.X(b),L.Y(q)):teks(L.X(b),L.Y(60)+14,'▲',tengah+' font-size="15" fill="var(--contrast)"'))+teks(4,13,'jumlah kuadrat jarak','font-size="13" class="q"')
  return [hint('Atas: 24 titik dan jaraknya ke garis. Lingkaran kuning: titik rata-rata.')+svg(312,326,isi,`Dua puluh empat titik dan garis ${tulisGaris(a,b)}. Jumlah kuadrat jarak ${['vertikal','terpendek','mendatar'][j]} ${isFinite(q)?kata(q):'tak terhingga'}.`)+hint(`Bawah: jumlah kuadrat jarak untuk setiap kemiringan. Garis putus-putus: kemiringan terbaik.${atas?' Kurva di atas 60 tidak digambar.':''}${q>60?' Segitiga: nilainya di atas gambar.':''}`)+svg(312,160,isi2,`Jumlah kuadrat jarak terkecil ${kata(min)} di kemiringan ${kata(B,3)}.`)
    +metrics(['Jumlah kuadrat jarak',isFinite(q)?bulatkan(q):'tak terhingga',['vertikal','terpendek','mendatar'][j]],['Yang terkecil',bulatkan(min),`di kemiringan ≈ ${number(B,3)}`],['Garisnya',tulisGaris(a,b),'dibulatkan dua angka']),
    `${j===2&&b===0?'Garis datar tidak bisa dicapai dari titik di luarnya kalau kita hanya bergerak mendatar. Jadi tidak ada jarak untuk dihitung. Di sini ditulis tak terhingga, karena jumlahnya membesar tanpa batas kalau kemiringannya mendekati 0.':q-min<.05*min?'Garis ini sudah dekat dengan yang terbaik untuk jenis jarak ini.':`Jumlahnya masih ${kata(q-min)} di atas yang terkecil.`} Semua garis di sini lewat titik rata-rata, sekitar (1,95; 3,18). Garis putus-putus di gambar bawah menandai kemiringan terbaik. Angka antarjenis jarak jangan dibandingkan, karena yang diukur berbeda.${luar?` Ada ${luar} ruas yang terpotong di tepi gambar.`:''}`]
}])
// §12.2 bagian 3. lambdaLab, pelanaLab, dan kembarLab dihitung dari data atau angka yang dipilih. separuhLab memakai undian berkode 1222.
// Kemiringan, sisa kuadrat terkecil, dan log-likelihood tertinggi untuk rasio ragam l.
const garisRasio=(l,R=R24)=>{const D=R.sxx-l*R.syy,A=Math.sqrt(D*D+4*l*R.sxy**2),b=D>0?2*R.sxy/(A+D):(A-D)/(2*l*R.sxy);return {b,a:R.my-b*R.mx,m:l*(R.syy-2*b*R.sxy+b*b*R.sxx)/(1+l*b*b)}}
const logTinggi=(l,R=R24)=>{const h=R.sxx/Math.sqrt(l),k=Math.sqrt(l)*R.syy;return R.n*Math.log(h+k+Math.sqrt((h-k)**2+4*R.sxy**2))}
const L5=[.01,.25,1,4,100]
define('lambdaLab','12.2',0,'lambda-lab','Alat mana yang lebih dipercaya?','Ubah rasio ragam kedua alat.',[
  [{i:0},'Galat x relatif kecil','Ragam alat x seperseratus ragam alat y. Semua titik dipindahkan hampir lurus ke atas atau ke bawah. Kemiringannya sekitar 0,69, dekat dengan garis biasa. Tebak dulu, ke mana garisnya berputar kalau kedua alat sama teliti?','Samakan kedua alat'],
  [{i:2},'Kedua alat sama teliti','Setiap titik dipindahkan lewat jalan terpendek. Garisnya berputar menjadi lebih curam, dengan kemiringan sekitar 1,88.','Buat alat x jauh lebih buruk'],
  [{i:4},'Galat y relatif kecil','Ragam alat x seratus kali ragam alat y. Semua titik dipindahkan hampir mendatar. Kemiringannya sekitar 2,81, dekat dengan garis balik. Tekan “Atur sendiri” untuk mencoba rasio lainnya.']
],()=>[pick('i','Ragam alat x dibagi ragam alat y, λ',L5.map(l=>number(l,2)),0),({i})=>{
  const l=L5[i],{a,b}=garisRasio(l),B=R24.syy/R24.sxy,K=[-1,5,0,6],{X,Y,sumbu}=setara(...K,{tx:[0,1,2,3,4],ty:[0,2,4,6]})
  const pindah=TITIK24.map(([x,y])=>{const u=(x+l*b*(y-a))/(1+l*b*b);return garis(X(x),Y(y),X(u),Y(a+b*u),'stroke="var(--contrast)" stroke-width="1.8"')}).join('')
  const isi=sumbu+gambarRuas(R24.a,R24.b,K,X,Y,ABU)+gambarRuas(R24.my-B*R24.mx,B,K,X,Y,'stroke="var(--ink)" stroke-width="2" stroke-dasharray="1.5 4"')+pindah+gambarRuas(a,b,K,X,Y,PENUH)+TITIK24.map(([x,y])=>titik(X(x),Y(y),true,'var(--accent)',3.4)).join('')+tanda(X(R24.mx),Y(R24.my))
  const L=bidang(-3,3,3,{tx:[-2,-1,0,1,2],ty:[0,1,2,3],lab:'rasio ragam λ, tiap tanda sepuluh kali lipat',h:166,puncak:26,fx:v=>number(10**v,2)})
  const isi2=L.latar+garis(40,L.Y(R24.b),300,L.Y(R24.b),ABU)+garis(40,L.Y(B),300,L.Y(B),'stroke="var(--ink)" stroke-width="2" stroke-dasharray="1.5 4"')+kurva(v=>garisRasio(10**v).b,L.X,L.Y,-3,3)+L.sumbu+tanda(L.X(Math.log10(l)),L.Y(b))+teks(4,13,'kemiringan','font-size="13" class="q"')
  const s=-1/(l*b)
  return [hint('Garis penuh: garis untuk rasio ini. Putus-putus: garis biasa. Titik-titik: garis balik. Ruas pendek: perpindahan setiap titik ke tebakan nilai sebenarnya.')+svg(312,326,isi,`Dua puluh empat titik dan garis ${tulisGaris(a,b)} untuk rasio ragam ${number(l,2)}.`)+hint('Kemiringan untuk setiap rasio. Ia selalu di antara garis biasa dan garis balik.')+svg(312,166,isi2,`Kemiringan naik dari ${number(R24.b,2)} ke ${number(B,2)} ketika rasionya membesar. Di ${number(l,2)} kemiringannya ${kata(b,3)}.`)
    +metrics(['Kemiringan',bulatkan(b,3),`intersep ${bulatkan(a,3)}`],['Kemiringan ruas',bulatkan(s,3),'perubahan y per satu x'],['λ',number(l,2),`simpangan baku alat x ${number(Math.sqrt(l),1)} kali alat y`]),
    `Semua ruas perpindahan sejajar. Titik di atas garis turun, titik di bawah garis naik. Dengan r selisih vertikal, x berubah λβ̂r/(1 + λβ̂²) dan y berubah −r/(1 + λβ̂²). Hasil baginya −1/(λβ̂) ${bulatkan(s,3).startsWith('≈')?bulatkan(s,3):'= '+bulatkan(s,3)}. ${l===1?'Untuk λ = 1 ruasnya tegak lurus dengan garis.':l<1?'Karena x lebih dipercaya, yang banyak diubah adalah y.':'Karena y lebih dipercaya, yang banyak diubah adalah x.'} Titik-titiknya tidak berubah. Yang berubah hanya anggapan kita tentang kedua alat.`]
}])

const P5=[1e-4,.01,R24.sxx/R24.syy,100,1e4],P5N=['0,0001','0,01','λ₀','100','10.000']
define('pelanaLab','12.2',0,'pelana-lab','Bisakah data memilih rasionya sendiri?','Pilih rasio ragamnya.',[
  [{i:2},'Semua turunannya nol','Di λ₀ ≈ 0,523 semua persamaan turunan terpenuhi. Kemiringannya sekitar 1,383. Tebak dulu, apakah likelihood di rasio lain lebih rendah atau lebih tinggi?','Coba λ = 100'],
  [{i:3},'Ternyata lebih tinggi','Di λ = 100 log-likelihoodnya sekitar 53,5 lebih besar. Jadi λ₀ bukan tempat nilai terbesar. Di arah rasio, λ₀ malah tempat terendah.','Coba λ = 10.000'],
  [{i:4},'Terus naik','Di λ = 10.000 nilainya naik lagi, menjadi sekitar 108,7 di atas λ₀. Tidak ada puncaknya. Tekan “Atur sendiri” dan coba rasio yang sangat kecil.']
],()=>[pick('i','Rasio ragam, λ',P5N,2),({i})=>{
  const l=P5[i],n0=logTinggi(P5[2]),f=v=>logTinggi(10**v)-n0,q=nol(logTinggi(l)-n0),{b}=garisRasio(l)
  const L=bidang(-4,4,120,{tx:[-4,-2,0,2,4],ty:[0,40,80,120],lab:'rasio ragam λ',h:220,puncak:28,fx:v=>v===-4?'0,0001':v===4?'10.000':number(10**v,2)})
  const isi=L.latar+kurva(f,L.X,L.Y,-4,4,undefined,400)+L.sumbu+garis(L.X(Math.log10(l)),L.Y(q),L.X(Math.log10(l)),L.Y(0),TIPIS)+tanda(L.X(Math.log10(l)),L.Y(q))+teks(4,13,'kenaikan log-likelihood dari λ₀','font-size="13" class="q"')
  return [hint('Untuk setiap rasio, garis, nilai sebenarnya, dan ragamnya sudah dipilih sebaik mungkin. Tinggi kurva: log-likelihood dikurangi nilainya di λ₀.')+svg(312,220,isi,`Kurva berbentuk lembah dengan dasar di rasio 0,523. Di rasio ${i===2?'0,523':P5N[i]} nilainya ${kata(q,1)} di atas dasar.`)
    +metrics(['λ',i===2?'≈ 0,523':P5N[i]],['Kenaikan log-likelihood',bulatkan(q,1),'dari λ₀'],['Kemiringan',bulatkan(b,3),'yang terbaik untuk λ ini']),
    `${i===2?'Di titik ini semua turunan nol, tetapi kurvanya paling rendah.':`Likelihoodnya ${q<5?'sekitar '+number(Math.exp(q),1):ilmiah(Math.exp(q)).replace(/^/,'sekitar ')} kali nilai di λ₀.`} Kurvanya naik ke kedua arah. Kalau λ dibiarkan bebas, likelihood selalu menyuruh kita menganggap salah satu alat hampir sempurna. Jadi λ harus datang dari luar data ini.`]
}])

// Model fungsional. Satu barisan 1.200 objek, lalu dihitung sampai objek ke-n. Objek ke-i memakai dua galat.
const S4=[12,60,300,1200],XI=[0,2,4,6,8,10]
const barisSeparuh=k=>{const u=acak(1222,k);let n=0,sx=0,sy=0,xx=0,yy=0,xy=0;const J=[];for(let i=0;i<1200;i++){const v=XI[i%6],x=v+.5*normalAcak(u),y=1+v/2+.5*normalAcak(u);n++;sx+=x;sy+=y;xx+=x*x;yy+=y*y;xy+=x*y;if(n%6===0){const R={n,mx:sx/n,my:sy/n,sxx:xx-sx*sx/n,syy:yy-sy*sy/n,sxy:xy-sx*sy/n},{b,m}=garisRasio(1,R);J.push({n,b,v:m/(2*n),w:m/(n-2)})}}return J}
define('separuhLab','12.2',0,'separuh-lab','Apakah data yang lebih banyak memperbaiki ragamnya?','Tambah objeknya, atau undi galat yang baru.',[
  [{j:0},'12 objek','Kemiringannya sudah dekat dengan 0,5. Taksiran ragamnya masih di bawah 0,25, ragam yang benar. Tebak dulu, apakah 1.200 objek akan membawanya ke 0,25?','Ukur 300 objek'],
  [{j:2},'300 objek','Kemiringannya makin dekat ke 0,5. Taksiran ragamnya mulai tenang, tetapi di sekitar garis 0,125.','Ukur 1.200 objek'],
  [{j:3},'1.200 objek','Taksiran ragamnya tetap di dekat 0,125, separuh dari yang benar. Tekan “Atur sendiri” lalu undi galat baru.']
],()=>{let k=0;return [pick('j','Banyaknya objek',S4.map(n=>number(n)),0)+undi('Undi galat baru'),({j},aksi)=>{
  if(aksi==='undi')k++
  const J=barisSeparuh(k).filter(o=>o.n<=S4[j]),A=J.at(-1),N=S4[j],L=bidang(0,N,.5,{tx:[0,N/2,N],ty:[0,.125,.25,.5],lab:'banyaknya objek',h:220,puncak:28,kiri:48,fy:v=>number(v,3)}),T=J.filter(o=>o.v<=.5)
  const isi=L.latar+garis(48,L.Y(.25),300,L.Y(.25),'stroke="var(--ink)" stroke-width="2"')+garis(48,L.Y(.125),300,L.Y(.125),PUTUS)+`<path d="M${T.map(o=>L.X(o.n).toFixed(1)+' '+L.Y(o.v).toFixed(1)).join('L')}" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linejoin="round"/>`+L.sumbu+(A.v<=.5?tanda(L.X(A.n),L.Y(A.v)):'')+teks(4,13,'taksiran ragam alat x','font-size="13" class="q"')
  return [hint('Garis ungu: taksiran dari (12.2.18) setiap kali enam objek ditambahkan. Garis hitam: ragam yang benar, 0,25. Putus-putus: separuhnya, 0,125.')+svg(312,220,isi,`Taksiran ragam dari 6 sampai ${number(N)} objek. Nilai terakhirnya ${kata(A.v,4)}. Ragam yang benar 0,25.`)
    +metrics(['Taksiran ragam',bulatkan(A.v,4),'dibagi 2n'],['Dibagi n − 2',bulatkan(A.w,4),'yang benar 0,25'],['Kemiringan',bulatkan(A.b,4),'yang benar 0,5']),
    `Barisan galat ke-${k+1}, ${number(N)} objek. Sekarang taksirannya ${kata(A.v,4)} dengan pembagi 2n = ${number(2*N)}, dan ${kata(A.w,4)} dengan pembagi n − 2 = ${number(N-2)}. Kalau objeknya terus ditambah, yang pertama mendekati 0,125 dan yang kedua mendekati 0,25. Hasil satu barisan tetap bisa meleset, terutama kalau objeknya sedikit.${J.length>T.length?` Ada ${J.length-T.length} nilai di atas 0,5 yang tidak digambar.`:''}`]
}]})

define('kembarLab','12.2',0,'kembar-lab','Berapa kemiringan yang cocok dengan data yang sama?','Ganti kemiringannya.',[
  [{b:1},'Kemiringan 1','Ragam objek 2. Alat x perlu ragam 1 dan alat y perlu ragam 4. Semuanya mungkin. Tebak dulu, apakah kemiringan 2 juga cocok dengan data yang sama?','Coba kemiringan 2'],
  [{b:2},'Kemiringan 2','Cocok juga. Ragam objek 1, alat x 2, dan alat y 2. Ragam x, ragam y, dan kovariansnya tidak berubah. Kedua rata-ratanya juga sama, dan hukumnya sama-sama normal bivariat. Jadi hukum datanya sama persis.','Coba kemiringan 3,5'],
  [{b:3.5},'Kemiringan 3,5','Bagian y dari objek menjadi 7, lebih besar dari 6. Ragam alat y harus −1, dan itu tidak mungkin. Tekan “Atur sendiri”. Cari kemiringan dengan ragam alat y tepat 0. Lalu cari dua angka bertetangga di kiri, yang satu mustahil dan yang lain mungkin.']
],()=>[range('b','Kemiringan, β',.25,4,1,'',.25),({b})=>{
  const o=2/b,d=nol(3-o),e=nol(6-2*b),sah=d>=0&&e>=0,Y=skala(0,9,214,24),W=62
  const batangR=(x,total,isi,sisa,nama)=>{const t=Math.min(isi,9);return kotak(x,Y(t),W,Y(0)-Y(t),UNGU)+(sisa>0?kotak(x,Y(total),W,Y(isi)-Y(total),EMAS):'')+(sisa<0?kotak(x,Y(t),W,Y(total)-Y(t),'fill="none" stroke="var(--contrast)" stroke-width="2.4" stroke-dasharray="5 4"'):'')+garis(x-9,Y(total),x+W+9,Y(total),'stroke="var(--ink)" stroke-width="2.6"')+teks(x+W/2,234,nama,tengah+' font-size="13"')}
  const isi=[0,3,6,9].map(v=>garis(36,Y(v),300,Y(v),'stroke="var(--line)"')+teks(30,Y(v)+5,v,kanan+' font-size="13"')).join('')+batangR(74,3,o,d,'ragam x')+batangR(200,6,b*2,e,'ragam y')+garis(36,Y(0),300,Y(0),'stroke="var(--ink)"')+teks(4,13,'ragam','font-size="13" class="q"')
  return [hint('Bagian bawah ungu: dari perbedaan objek. Bagian atas kuning: dari alatnya. Garis hitam: ragam yang harus dicapai. Kotak putus-putus: bagian objek yang sudah melewatinya.')+svg(312,242,isi,`Ragam x 3 dibagi menjadi objek ${kata(o,3)} dan alat ${kata(d,3)}. Ragam y 6 dibagi menjadi objek ${number(2*b,2)} dan alat ${number(e,2)}.`)
    +metrics(['Ragam objek',bulatkan(o,3),'kovarians 2 dibagi β'],['Ragam alat x',bulatkan(d,3),'3 − ragam objek'],['Ragam alat y',number(e,2),'6 − 2β']),
    `${sah?`Semua ragamnya tidak negatif, jadi kemiringan ${number(b,2)} cocok dengan data ini.${e===0?' Alat y dianggap tepat sempurna.':''}${d>0&&e>0?` Rasio ragam alatnya ${kata(d/e,3)}.`:''}`:`Ada ragam yang negatif, jadi kemiringan ${number(b,2)} tidak mungkin. Kotak putus-putus menandai kelebihannya.`}${b===.5?' Batas bawahnya 2/3, sedikit di kanan. Takik berikutnya, 0,75, sudah mungkin.':b===.75?' Batas bawahnya 2/3, di antara 0,5 yang mustahil dan angka ini.':''} Kemiringan yang mungkin ada di antara 2/3 dan 3. Kalau rasio ragam kedua alat diketahui, hanya satu kemiringan yang tersisa.`]
}])
// §12.2 bagian 4. cakupanLab memakai undian berkode 1223. cwLab dihitung dari 24 titik.
// Ringkasan untuk λ = 1. F(β) = puncak · sin² 2(θ − θ̂), dengan β = tan θ.
const arahCW=R=>{const D=R.sxx-R.syy,A=Math.hypot(D,2*R.sxy),H=R.sxx*R.syy-R.sxy**2;return {A,H,th:Math.atan2(2*R.sxy,D)/2,puncak:(R.n-2)*A*A/(4*H)}}
// Potongan himpunan di sumbu kemiringan, urut dari kiri. Ujung tak terbatas ditulis ±Infinity.
const potonganCW=(R,batas)=>{const {th,puncak}=arahCW(R),q=Math.sqrt(batas/puncak);if(q>=1)return [[-Infinity,Infinity]];const w=Math.asin(q)/2,S=Math.PI/2,O=[];for(const c of [th,th>0?th-S:th+S]){const a=c-w,b=c+w;if(b>S)O.push([Math.tan(a),Infinity],[-Infinity,Math.tan(b-Math.PI)]);else if(a<-S)O.push([-Infinity,Math.tan(b)],[Math.tan(a+Math.PI),Infinity]);else O.push([Math.tan(a),Math.tan(b)])}return O.sort((x,y)=>x[0]-y[0])}
const K4=[[4,1],[.25,1.5],[.01,10],[.0001,50]]
const ulangCakupan=(j,k)=>{const [t2,b]=K4[j],u=acak(1223,1000*j+k),s=Math.sqrt(t2),n=10,t=kuantilT(8,.1);let g=0,c=0,luas=0;for(let r=0;r<1000;r++){const R=regresi(seq(n,()=>{const v=s*normalAcak(u);return [v+normalAcak(u),b*v+normalAcak(u)]})),{A,H,puncak}=arahCW(R),B=garisRasio(1,R).b,sb=(1+B*B)*Math.sqrt(H)/A;if(Math.abs(B-b)<=t*sb/Math.sqrt(n-2))g++
  const N=b*R.syy+(1-b*b)*R.sxy-b*R.sxx,F=(n-2)*N*N/((1+b*b)**2*H);if(F<=t*t)c++
  if(potonganCW(R,t*t).some(p=>!isFinite(p[0])||!isFinite(p[1])))luas++}return {g,c,luas}}
define('cakupanLab','12.2',0,'cakupan-lab','Seberapa sering selangnya benar?','Pilih keadaannya, atau undi seribu ulangan lain.',[
  [{j:0},'Objeknya beragam','Ragam objek τ² = 4, empat kali ragam alat x, dan kemiringannya β = 1. Kedua cara memuat kemiringan yang benar di sekitar 90% ulangan. Skenario berikutnya mengubah dua hal: τ² menjadi 0,25 dan β menjadi 1,5. Tebak dulu, cara mana yang cakupannya tetap dekat 90% di skenario itu?','Pakai τ² = 0,25 dan β = 1,5'],
  [{j:1},'Objeknya kurang beragam','Selang Gleser sekarang benar di kurang dari 85% ulangan. Himpunan Creasy–Williams tetap di sekitar 90%. τ² dan β berganti bersama, jadi kita tidak tahu berapa bagian yang berasal dari masing-masing. Berikutnya τ² menjadi 0,0001 dan β menjadi 50. Tebak dulu, apakah selang Gleser masih benar di separuh ulangan?','Pakai τ² = 0,0001 dan β = 50'],
  [{j:3},'Objeknya hampir sama, garisnya curam','Selang Gleser gagal di sebagian besar ulangan. Himpunan Creasy–Williams masih di sekitar 90%, karena himpunannya sering tak terbatas. Tekan “Atur sendiri” untuk mengundi lagi.']
],()=>{let k=0,dulu=-1;return [pick('j','Keadaan yang sebenarnya',K4.map(([t,b])=>`τ² = ${number(t,4)}, β = ${number(b,1)}`),0)+undi('Undi 1.000 ulangan lain'),({j},aksi)=>{
  if(j!==dulu)k=0;dulu=j
  if(aksi==='undi')k++
  const {g,c,luas}=ulangCakupan(j,k),X=skala(0,100,8,296),b=(y,v,nama,o)=>teks(8,y-7,nama,'font-size="14"')+kotak(X(0),y,X(v/10)-X(0),26,o)+kotak(X(0),y,X(100)-X(0),26,'fill="none" stroke="var(--line)"')
  const isi=b(26,g,'Selang Gleser, selalu berhingga',UNGU)+b(88,c,'Himpunan Creasy–Williams',EMAS)+garis(X(90),20,X(90),122,PUTUS)+garis(X(0),122,X(100),122,'stroke="var(--ink)"')+[0,25,50,75,100].map(v=>garis(X(v),122,X(v),127,'stroke="var(--ink)"')+teks(antara(X(v),12,288),142,v+'%',tengah+' font-size="13"')).join('')
  return [hint('Panjang batang: bagian dari 1.000 ulangan yang himpunannya memuat kemiringan yang benar. Garis putus-putus: 90%.')+svg(312,148,isi,`Selang Gleser memuat kemiringan yang benar di ${number(g/10,1)} persen ulangan. Himpunan Creasy–Williams di ${number(c/10,1)} persen.`)
    +metrics(['Gleser',number(g/10,1)+'%',`${number(g)} dari 1.000`],['Creasy–Williams',number(c/10,1)+'%',`${number(c)} dari 1.000`],['Tak terbatas',number(luas/10,1)+'%','himpunan Creasy–Williams']),
    `Putaran ke-${k+1}. Kedua cara memakai 1.000 himpunan data yang sama, masing-masing 10 objek. Karena hanya 1.000 ulangan, persentasenya bisa bergeser beberapa poin dari satu putaran ke putaran lain. ${j===3?'Di keadaan ini ragam y yang berasal dari garis hanya 0,25 kali ragam alatnya, jadi arah garisnya hampir tidak terlihat.':'Cakupan ini milik keadaan yang dipilih. Di data sungguhan kita tidak tahu sedang berada di keadaan mana.'} Keempat keadaan berbeda di τ² dan β sekaligus. Bandingkan sebagai satu paket.`]
}]})

const A5=[.2,.1,.05,.01,.001]
define('cwLab','12.2',0,'cw-lab','Kemiringan mana yang tidak ditolak?','Ganti tingkat kepercayaannya.',[
  [{i:2,v:0},'Tingkat 95%','Kurvanya turun ke 0 di dua tempat, di sekitar −0,53 dan 1,88. Calon di sekitar keduanya diterima. Himpunannya dua selang berhingga. Tebak dulu, apa yang terjadi kalau tingkatnya dinaikkan ke 99%?','Naikkan ke 99%'],
  [{i:3,v:0},'Tingkat 99%','Batasnya naik di atas ujung kanan kurva. Semua kemiringan dari sekitar 0,595 ke kanan diterima, tanpa batas.','Lihat bagian yang jauh'],
  [{i:3,v:1},'Ekor yang di luar gambar tadi','Di kiri juga ada ekor. Semua kemiringan sampai sekitar −18,36 ikut diterima. Di gambar sudut, kedua ekor itu sebenarnya satu potongan yang melewati arah vertikal.','Naikkan ke 99,9%'],
  [{i:4,v:1},'Tingkat 99,9%','Batasnya di atas puncak kurva. Tidak ada kemiringan yang ditolak, jadi himpunannya seluruh garis bilangan. Tekan “Atur sendiri” untuk mencoba tingkat lainnya.']
],()=>[pick('i','Tingkat kepercayaan',A5.map(a=>number(100-100*a,1)+'%'),2)+pick('v','Kemiringan yang digambar',['−3 sampai 9','−22 sampai 12'],0),({i,v})=>{
  const batas=kuantilF(1,22,A5[i]),{th,puncak}=arahCW(R24),P=potonganCW(R24,batas),[a,b]=v?[-22,12]:[-3,9],f=x=>puncak*Math.sin(2*(Math.atan(x)-th))**2,q=Math.sqrt(batas/puncak),w=q<1?Math.asin(q)/2*180/Math.PI:NaN,D=th*180/Math.PI
  const {X,Y,latar,sumbu}=bidang(a,b,15,{tx:v?[-20,-15,-10,-5,0,5,10]:[-3,0,3,6,9],ty:[0,5,10,15],lab:'calon kemiringan, β',h:224,puncak:28}),tebal=(x,y,z,Z)=>garis(z(x),Z(0),z(y),Z(0),'stroke="var(--contrast)" stroke-width="7"'),panah=(x,y,s)=>teks(x,y,s,tengah+' font-size="15" fill="var(--contrast)"')
  const dalam=P.filter(([p,r])=>r>a&&p<b),isi=latar+kurva(f,X,Y,a,b,undefined,1400)+sumbu+dalam.map(([p,r])=>tebal(Math.max(p,a),Math.min(r,b),X,Y)).join('')+garis(40,Y(batas),300,Y(batas),PUTUS)+(P.some(p=>p[0]<a&&p[1]>a)?panah(48,Y(0)-7,'◀'):'')+(P.some(p=>p[1]>b&&p[0]<b)?panah(292,Y(0)-7,'▶'):'')+teks(4,13,'F','font-size="13" class="q"')
  const S=bidang(-90,90,15,{tx:[-90,-45,0,45,90],ty:[0,5,10,15],lab:'sudut garis, derajat',h:190,puncak:28}),busur=q>=1?[[-90,90]]:[D-90,D].flatMap(c=>c+w>90?[[c-w,90],[-90,c+w-180]]:c-w<-90?[[-90,c+w],[c-w+180,90]]:[[c-w,c+w]])
  const isi2=S.latar+kurva(t=>puncak*Math.sin(2*(t*Math.PI/180-th))**2,S.X,S.Y,-90,90,undefined,360)+S.sumbu+busur.map(([p,r])=>tebal(p,r,S.X,S.Y)).join('')+garis(40,S.Y(batas),300,S.Y(batas),PUTUS)+teks(4,13,'F','font-size="13" class="q"')
  const luar=P.filter(([p,r])=>r<=a||p>=b),tulis=([p,r])=>!isFinite(p)&&!isFinite(r)?'semua kemiringan':!isFinite(p)?`semua sampai ${number(r,3)}`:!isFinite(r)?`semua dari ${number(p,3)}`:`[${number(p,3)}; ${number(r,3)}]`
  return [hint('Kurva: F untuk setiap calon. Garis putus-putus: batasnya. Sumbu yang ditebalkan: calon yang diterima. Segitiga: bagian itu berlanjut sampai di luar gambar.'+(luar.length?` Di luar gambar masih ada bagian lain yang diterima, ${luar.map(tulis).join(' dan ')}.`:''))+svg(312,224,isi,`Statistik F terhadap kemiringan dengan dua dasar di sekitar −0,533 dan 1,876. Batasnya ${kata(batas)}. Yang diterima: ${P.map(tulis).join(', lalu ')}.`)+hint('Data yang sama, dengan sudut garis di sumbu mendatar. Sudut −90° dan 90° adalah garis vertikal yang sama.')+svg(312,190,isi2,`Statistik F terhadap sudut. Dua lembah berjarak 90 derajat, di sekitar −28,1 dan 61,9 derajat. ${q<1?`Setengah lebar setiap potongan ${kata(w,1)} derajat.`:'Semua sudut diterima.'}`)
    +metrics(['Batas F',bulatkan(batas,3),`ekor atas ${number(100*A5[i],1)}%`],['Puncak kurva',bulatkan(puncak,3),'di dua sudut'],['Setengah lebar',q<1?bulatkan(w,1)+'°':'semua sudut',q<1?'di sekitar tiap dasar':'batas di atas puncak']),
    `Himpunannya ${P.map(tulis).join(', lalu ')}. ${q<1?`Angka batasnya dibulatkan tiga angka. Di gambar sudut ada dua busur yang sama lebar.${busur.length>2?' Salah satunya melewati arah vertikal, jadi terpotong oleh tepi gambar dan tampak sebagai dua ruas.':''} Di gambar kemiringan lebarnya tampak berbeda, karena kemiringan berubah makin cepat di dekat arah vertikal.`:'Data ini tidak cukup untuk menolak satu kemiringan pun di tingkat setinggi itu.'} Himpunannya selalu memuat kemiringan positif dan negatif.`]
}])
// §12.3. Semua kegiatan dihitung dari rumus, data buku, atau contoh kecil yang disusun. Tidak ada undian.
const logis=w=>w>0?1/(1+Math.exp(-w)):Math.exp(w)/(1+Math.exp(w)),softplus=w=>w>0?w+Math.log1p(Math.exp(-w)):Math.log1p(Math.exp(w))
const ROKET=[[53,1],[57,1],[58,1],[63,1],[66,0],[67,0],[67,0],[67,0],[68,0],[69,0],[70,0],[70,0],[70,1],[70,1],[72,0],[73,0],[75,0],[75,1],[76,0],[76,0],[78,0],[79,0],[81,0]]
const llLogit=(a,b,D=ROKET)=>-D.reduce((s,[x,y])=>s+softplus(y?-(a+b*x):a+b*x),0)
// Intersep terbaik untuk kemiringan b. Jumlah peluang naik terhadap a, jadi cukup dibagi dua berulang.
const aTerbaik=(b,D=ROKET)=>{const m=D.reduce((s,[,y])=>s+y,0),t=D.map(([x])=>-b*x);let p=Math.min(...t)-12,q=Math.max(...t)+12;for(let i=0;i<90;i++){const c=(p+q)/2;if(D.reduce((s,[x])=>s+logis(c+b*x),0)<m)p=c;else q=c}return (p+q)/2}
// Peluang untuk pembaca. Nilai yang hampir 0 atau hampir 1 tidak ditulis tepat 0 atau 1.
const pLogit=(w,d=3)=>pasti(logis(w),logis(-w),d)
const kataP=(p,q,d=3)=>pasti(p,q,d).replace('≈ ','sekitar ').replace(/^(<|&lt;) ?/,'kurang dari ').replace(/^(>|&gt;) ?/,'lebih dari ')

define('oddsLab','12.3',0,'odds-lab','Bus lebih sering terlambat waktu hujan?','Ubah banyaknya hari bus terlambat.',[
  [{a:3,b:6},'3 dan 6 dari 12','Setiap kelompok 12 hari. Hari kering: 3 terlambat dan 9 tepat waktu, jadi oddsnya sepertiga. Hari hujan: 6 dan 6, jadi oddsnya 1. Rasio oddsnya 1 dibagi sepertiga, yaitu 3. Tebak dulu, kalau di setiap kelompok 3 hari tepat waktu diubah menjadi terlambat, apakah rasio oddsnya tetap 3?','Ubah 3 hari di keduanya'],
  [{a:6,b:9},'6 dan 9 dari 12','Setiap kelompok tetap 12 hari. Bagian yang terlambat 0,5 dan 0,75. Selisihnya sama seperti tadi, dan rasio oddsnya juga masih 3. Kesamaan ini khusus untuk angka ini.','Ubah 3 hari lagi'],
  [{a:9,b:12},'9 dan 12 dari 12','Semua 12 hari hujan terlambat. Oddsnya 12 dibagi 0, dan itu tidak punya nilai berhingga. Tanda ∞ berarti oddsnya membesar tanpa batas ketika bagian yang terlambat makin dekat ke 1. Selisih bagiannya tetap 0,25. Tekan “Atur sendiri” untuk mencoba angka lain.']
],()=>[range('a','Terlambat di hari kering',0,12,3,' hari')+range('b','Terlambat di hari hujan',0,12,6,' hari'),({a,b})=>{
  const X=skala(-3,3,16,296),baris=(y,k,nama)=>teks(8,y-7,nama,'font-size="14"')+seq(12,i=>kotak(8+i*24,y,21,21,i<k?EMAS:'fill="#fff" stroke="var(--line)" stroke-width="1.5"')+(i<k?teks(18.5+i*24,y+15.5,'T',tengah+' font-size="13"'):'')).join('')
  const lo=k=>k===0?-Infinity:k===12?Infinity:Math.log(k/(12-k)),od=k=>k===12?'tak terhingga':bulatkan(k/(12-k),3),lt=k=>k===0?'−∞':k===12?'∞':bulatkan(lo(k),3)
  const tandai=(k,y,nama,warna)=>{const v=lo(k);return isFinite(v)?titik(X(v),y,true,warna,6)+teks(antara(X(v),24,286),y-10,nama,tengah+' font-size="13"'):teks(v<0?8:304,y+5,v<0?'◀ '+nama:nama+' ▶',(v<0?'':kanan)+' font-size="13"')}
  const isi=baris(24,a,`Kering: ${a} dari 12 terlambat`)+baris(78,b,`Hujan: ${b} dari 12 terlambat`)+tandai(a,136,'kering','var(--accent)')+tandai(b,168,'hujan','var(--contrast)')+garis(X(-3),184,X(3),184,'stroke="var(--ink)"')+[-3,-2,-1,0,1,2,3].map(v=>garis(X(v),184,X(v),189,'stroke="var(--ink)"')+teks(X(v),203,number(v),tengah+' font-size="13"')).join('')+garis(X(0),126,X(0),184,TIPIS)+teks(156,221,'log odds',tengah+' font-size="13" class="q"')
  const r=a===0&&b===0||a===12&&b===12?'tidak tentu':a===0||b===12?'tak terhingga':b===0||a===12?'0':bulatkan(b*(12-a)/((12-b)*a),3)
  return [hint('Kotak kuning bertanda T: hari bus terlambat. Di bawahnya, letak log odds kedua kelompok.')+svg(312,226,isi,`Hari kering ${a} dari 12 terlambat, log odds ${lt(a)}. Hari hujan ${b} dari 12 terlambat, log odds ${lt(b)}.`)
    +metrics(['Odds kering',od(a),`${a} banding ${12-a}`],['Odds hujan',od(b),`${b} banding ${12-b}`],['Rasio odds',r,'hujan dibagi kering']),
    `Bagian hari yang terlambat ${kata(a/12,3)} di hari kering dan ${kata(b/12,3)} di hari hujan. ${r==='tidak tentu'?'Kedua kelompok seragam, jadi rasio oddsnya tidak bisa dihitung.':r==='tak terhingga'||r==='0'?'Kalau 0 dari 12 hari terlambat, oddsnya 0 dan log oddsnya turun tanpa batas, ditulis −∞. Kalau 12 dari 12, keduanya naik tanpa batas. Dari 12 hari saja, itu belum berarti peluang sebenarnya 0 atau 1.':a===b?'Kedua kelompok sama, jadi rasio oddsnya 1 dan selisih log oddsnya 0.':`Log odds hujan dikurangi log odds kering ${kata(nol(lo(b)-lo(a)),3)}. Itu log dari rasio oddsnya.${b<a?' Tandanya minus karena di sini hari hujan lebih jarang terlambat.':''}`}`]
}])

define('kurvaLab','12.3',0,'kurva-lab','Bagaimana bentuk kurvanya berubah?','Ubah titik tengah dan β.',[
  [{m:1,b:1.1,x:2},'Kurva bus','Titik tengahnya 1 jam dan β = 1,1. Sesudah 2 jam peluangnya sekitar 0,75. Garis putus-putus menunjukkan kecuraman di sana. Tebak dulu, apa yang terjadi kalau β dibuat lebih besar?','Naikkan β ke 2,5'],
  [{m:1,b:2.5,x:2},'Lebih curam','Peralihannya lebih cepat. Di 2 jam peluangnya sudah sekitar 0,92, dan di sana kurvanya justru sudah melandai. Titik tengahnya tetap 1 jam, karena α ikut berubah dari −1,1 ke −2,5.','Balik arahnya, β = −2,5'],
  [{m:1,b:-2.5,x:2},'Arahnya dibalik','Tanda β dibalik, dari 2,5 ke −2,5. Arahnya berganti, jadi sekarang peluangnya turun kalau x naik. Kecuramannya tetap. Titik tengahnya juga tetap 1 jam, karena α = −β · 1 ikut berubah dari −2,5 ke 2,5. Di 2 jam peluangnya berubah dari sekitar 0,924 ke 0,076, yaitu 1 dikurangi yang tadi.','Landaikan, β = −1,1'],
  [{m:1,b:-1.1,x:2},'Lebih landai','Arahnya tetap turun. Kurvanya lebih landai, karena 1,1 lebih kecil dari 2,5. Di 2 jam peluangnya sekitar 0,250, yaitu 1 dikurangi 0,750 di kurva pertama. Tekan “Atur sendiri” dan coba β = 0.']
],()=>[range('m','Titik tengah, −α/β',0,5,1,' jam',.5)+'<p class="hintline" id="kurva-tengah" style="min-height:3.1em"></p>'+range('b','β',-3,3,1.1,'',.1)+range('x','Lama hujan, x',0,5,2,' jam',.25),({m,b,x})=>{
  // Selama β = 0 tidak ada satu titik tengah. Kendalinya dinonaktifkan, nilainya disimpan, dan alasannya tertulis di bawahnya.
  const kendali=$('[data-lab=kurvaLab] [name=m]');kendali.disabled=!b;kendali.setAttribute('aria-describedby','kurva-tengah');$('#kurva-tengah').textContent=b?'Di titik tengah, peluangnya tepat ½ dan kurvanya paling curam.':'Saat β = 0, kurva datar. Pengatur ini dinonaktifkan.';if(!b)$('output',kendali.parentElement).textContent='tidak ada'
  const f=t=>logis(b*(t-m)),w=b*(x-m),q=f(x),s=b*q*(1-q),L=bidang(0,5,1,{tx:[0,1,2,3,4,5],ty:[0,.25,.5,.75,1],lab:'lama hujan, jam',h:226,puncak:26,fy:v=>number(v,2)}),{X,Y}=L
  let p=Math.max(0,x-1.1),r=Math.min(5,x+1.1);if(s){const u=x-q/s,v=x+(1-q)/s;p=Math.max(p,Math.min(u,v));r=Math.min(r,Math.max(u,v))}
  const isi=L.latar+kurva(f,X,Y,0,5,undefined,240)+L.sumbu+garis(X(p),Y(q+s*(p-x)),X(r),Y(q+s*(r-x)),PUTUS)+(b?titik(X(m),Y(.5),false,'var(--ink)',4.5):'')+tanda(X(x),Y(q))+teks(4,13,'peluang terlambat','font-size="13" class="q"')
  return [hint(b?'Lingkaran kuning: keadaan di x yang dipilih. Lingkaran kosong: titik tengah. Garis putus-putus: kemiringan kurva di x.':'Lingkaran kuning: keadaan di x yang dipilih. Kurvanya datar, jadi tidak ada titik tengah.')+svg(312,226,isi,`${b?`Kurva logistik dengan titik tengah ${number(m,1)} dan beta ${number(b,1)}`:'Garis datar dengan beta 0'}. Di ${number(x,2)} jam peluangnya ${kataP(q,logis(-w))}.`)
    +metrics(['Peluang',pLogit(w),`di x = ${number(x,2)}`],['Odds',bulatkan(Math.exp(w),3),`log odds ${number(nol(w),3)}`],['Kemiringan kurva',bulatkan(nol(s),3),'perubahan peluang per jam']),
    b===0?`Di kegiatan ini α dihitung dari −β kali titik tengah. Kalau β = 0, α ikut menjadi 0. Peluangnya ½ di semua x, jadi tidak ada satu titik tengah. Karena itu pengatur titik tengah dinonaktifkan. Nilai terakhirnya, ${number(m,1)} jam, dipakai lagi begitu β tidak 0. Di model umum dengan β = 0, α boleh angka lain. Peluangnya tetap sama di semua x, tetapi tidak harus ½.`:`α = −β · ${number(m,1)} = ${number(nol(-b*m),2)}. Satu jam lagi, odds dikalikan e<sup>β</sup>, sekitar ${number(Math.exp(b),3)}. Kurvanya paling curam di titik tengah. Di sana peluangnya ${b>0?'naik':'turun'} dengan laju ${number(Math.abs(b)/4,3)} per jam, yaitu |β|/4. ${x===m?'Kamu sedang berada di sana.':`Di x = ${number(x,2)} perubahannya ${Math.abs(s)<Math.abs(b)/40?'jauh lebih lambat':'lebih lambat'}.`}`]
}])

const CDF3=[['Logistik',logis,w=>logis(-w)],['Probit',w=>1-ekorZ(w),ekorZ],['Gumbel',w=>Math.exp(-Math.exp(-w)),w=>-Math.expm1(-Math.exp(-w))]]
define('hubungLab','12.3',0,'hubung-lab','Apa bedanya tiga penghubung?','Geser nilai garisnya.',[
  [{w:0},'w = 0','Logistik dan probit tepat setengah. Gumbel sekitar 0,368. Tebak dulu, kalau w diganti tandanya, apakah kedua peluang berjumlah 1?','Coba w = 1,5'],
  [{w:1.5},'w = 1,5','Logistik sekitar 0,818, probit sekitar 0,933, Gumbel sekitar 0,800. Ingat ketiga angka ini.','Coba w = −1,5'],
  [{w:-1.5},'w = −1,5','Logistik sekitar 0,182 dan probit sekitar 0,067. Keduanya pelengkap dari angka tadi. Gumbel hanya sekitar 0,011, jadi ia tidak simetris. Tekan “Atur sendiri” untuk mencoba w lain.']
],()=>[range('w','Nilai garis, w = α + βx',-4,4,0,'',.25),({w})=>{
  const L=bidang(-4,4,1,{tx:[-4,-2,0,2,4],ty:[0,.25,.5,.75,1],lab:'w = α + βx',h:226,puncak:26,fy:v=>number(v,2)}),{X,Y}=L,G=['stroke="var(--accent)" stroke-width="3"','stroke="var(--contrast)" stroke-width="2.6" stroke-dasharray="7 4"','stroke="var(--ink)" stroke-width="2.4" stroke-dasharray="1.5 4"'],C=['var(--accent)','var(--contrast)','var(--ink)']
  const isi=L.latar+garis(X(w),Y(1),X(w),Y(0),TIPIS)+CDF3.map(([,f],i)=>kurva(f,X,Y,-4,4,G[i],200)).join('')+L.sumbu+CDF3.map(([,f],i)=>titik(X(w),Y(f(w)),true,C[i],4.5)).join('')+teks(4,13,'peluang','font-size="13" class="q"')
  const J=CDF3.map(([n,f,g])=>[n,pasti(f(w),g(w),3),`di −w: ${pasti(f(-w),g(-w),3)}`])
  return [hint('Garis penuh: logistik. Putus-putus: probit. Titik-titik: Gumbel.')+svg(312,226,isi,`Di w = ${number(w,2)}, ${CDF3.map(([n,f,g])=>n.toLowerCase()+' '+kataP(f(w),g(w))).join(', ')}.`)+metrics(...J),
    `Untuk logistik dan probit, peluang di w dan di −w selalu berjumlah 1. Untuk Gumbel jumlahnya ${kata(CDF3[2][1](w)+CDF3[2][1](-w),3)}. Di tengah, di w = 0, probit lebih curam daripada logistik, 0,399 lawan 0,25. Di ujung sebaliknya, karena probit lebih cepat mendatar. Skala ketiga kurva berbeda, jadi β dari dua penghubung yang berbeda tidak bisa dibandingkan langsung.`]
}])

// Kedua susunan simetris terhadap 3,5, jadi intersep terbaik untuk kemiringan b adalah −3,5b.
const SUSUN=[[0,0,1,0,1,1],[0,0,0,1,1,1]],llSusun=(j,b)=>-SUSUN[j].reduce((s,y,i)=>s+softplus((y?-1:1)*b*(i+1-3.5)),0)
const BTUMPANG=(()=>{let p=0,q=5;for(let i=0;i<80;i++){const c=(p+q)/2;if(2.5*logis(-2.5*c)+1.5*logis(-1.5*c)-.5*logis(.5*c)>0)p=c;else q=c}return (p+q)/2})()
const ALFA35='Mengapa α = −3,5β? Dengan pilihan itu peluang di 1 dan 6 jam berjumlah 1, begitu juga di 2 dan 5 jam, serta 3 dan 4 jam. Jumlah semuanya 3, sama dengan banyaknya hari terlambat. Itu syarat α yang terbaik.'
define('pisahLab','12.3',0,'pisah-lab','Kapan β berhenti membesar?','Pilih susunan hasil dan β.',[
  [{j:0,b:1.2},'Hasilnya tumpang tindih','Hari ke-3 terlambat dan hari ke-4 tepat waktu. Log-likelihoodnya paling besar di β sekitar 1,21. Tebak dulu, apa yang terjadi kalau hasil kedua hari itu ditukar?','Tukar hasil hari 3 dan 4'],
  [{j:1,b:1.2},'Hasilnya terpisah','Sekarang semua hari terlambat ada di kanan. β = 1,2 bukan lagi yang terbaik. Kurva di gambar bawah masih naik ke kanan.','Naikkan β ke 8'],
  [{j:1,b:8},'Terus naik','Log-likelihoodnya sekitar −0,036, sudah dekat dengan 0. Nilai 0 tidak pernah tercapai, jadi tidak ada β terbaik. Tekan “Atur sendiri” dan coba β = 10.']
],()=>[pick('j','Susunan hasil',['tumpang tindih','terpisah'],0)+range('b','β',0,10,1.2,'',.1),({j,b})=>{
  const f=t=>logis(b*(t-3.5)),l=llSusun(j,b),L=bidang(.5,6.5,1,{tx:[1,2,3,4,5,6],ty:[0,.5,1],lab:'lama hujan, jam',h:190,puncak:28}),{X,Y}=L
  const isi=L.latar+kurva(f,X,Y,.5,6.5,undefined,300)+L.sumbu+SUSUN[j].map((y,i)=>y?titik(X(i+1),Y(1),true,'var(--contrast)',5.5):titik(X(i+1),Y(0),false,'var(--ink)',5.5)).join('')+teks(4,13,'peluang terlambat','font-size="13" class="q"')
  const M=bidang(0,10,0,{tx:[0,2,4,6,8,10],ty:[-10,-5,0],lab:'β',h:180,puncak:28,min:-10.5}),isi2=M.latar+kurva(v=>llSusun(j,v),M.X,M.Y,0,10,undefined,240)+M.sumbu+(j===0?garis(M.X(BTUMPANG),M.Y(llSusun(0,BTUMPANG)),M.X(BTUMPANG),M.Y(-10.5),PUTUS):'')+tanda(M.X(b),M.Y(l))+teks(4,13,'log-likelihood','font-size="13" class="q"')
  return [hint('Atas: lingkaran penuh di 1 terlambat, lingkaran kosong di 0 tepat waktu. Kurvanya peluang terlambat.')+svg(312,190,isi,`Enam hari dengan susunan ${j?'terpisah':'tumpang tindih'} dan kurva logistik dengan beta ${number(b,1)}.`)+hint(`Bawah: log-likelihood untuk setiap β.${j===0?' Garis putus-putus: puncaknya.':' Kurvanya tidak punya puncak.'}`)+svg(312,180,isi2,`Log-likelihood ${j?'terus naik mendekati 0':'naik sampai beta 1,21 lalu turun'}. Di beta ${number(b,1)} nilainya ${kata(l,3)}.`)
    +metrics(['Log-likelihood',bulatkan(l,3),`likelihood ${bulatkan(Math.exp(l),4)}`],['β terbaik',j?'tidak ada':'≈ 1,214',j?'selalu ada yang lebih baik':'satu puncak'],['α terbaik',number(nol(-3.5*b),2),'−3,5 β']),
    j===0?`${Math.abs(b-BTUMPANG)<.06?'Kamu sudah di dekat puncak.':b<BTUMPANG?'Kurvanya masih kurang curam untuk data ini.':'Kurvanya terlalu curam. Hari ke-3 dan hari ke-4 ada di sisi yang salah, dan kurva ini menganggap keduanya makin tidak mungkin.'} Dua hari yang salah tempat itu yang menahan β. ${ALFA35}`:`${b===0?'Kurva datar masih bisa diperbaiki.':'Setiap kenaikan β membuat keenam hasil lebih mungkin.'} Komputer yang mencari β akan terus melangkah ke kanan. Kalau programmu mencetak β yang sangat besar, periksa apakah datanya terpisah. ${ALFA35}`]
}])

const AR=aTerbaik(-.23216274421859633),BR=-.23216274421859633,LR=llLogit(AR,BR)
const tumpukRoket=(X,Y)=>{const n={};return ROKET.map(([x,y])=>{const k=n[x+'|'+y]=(n[x+'|'+y]||0)+1;return titik(X(x),y?Y(1)-9-9.5*(k-1):Y(0)+9+9.5*(k-1),true,y?'var(--contrast)':'var(--accent)',3.6)}).join('')}
define('challengerLab','12.3',0,'challenger-lab','Kurva mana yang paling cocok?','Ubah titik tengah dan β.',[
  [{m:72,b:-.1},'Tebakan pertama','Titik tengahnya 72°F. Kurvanya meramalkan kegagalan cincin di sekitar 13 penerbangan, padahal hanya terjadi di 7. Log-likelihoodnya sekitar −14,4. Tebak dulu, ke arah mana kurvanya perlu digeser?','Geser ke 65°F'],
  [{m:65,b:-.1},'Digeser ke kiri','Ramalannya turun menjadi sekitar 9. Log-likelihoodnya naik ke sekitar −11,7. Bentuknya masih terlalu landai.','Ubah β ke −0,23'],
  [{m:65,b:-.23},'Hampir di puncak','Ramalannya sekitar 7,2 penerbangan dan log-likelihoodnya sekitar −10,16. Yang terbaik ada di 64,8°F dan β ≈ −0,232. Tekan “Atur sendiri” dan coba β yang lebih curam.']
],()=>[range('m','Suhu dengan peluang setengah',55,75,72,' °F',.5)+range('b','β',-.6,0,-.1,'',.01),({m,b})=>{
  const a=-b*m,f=x=>logis(a+b*x),l=llLogit(a,b),h=ROKET.reduce((s,[x])=>s+f(x),0),X=skala(50,84,40,300),Y=skala(0,1,172,58)
  const isi=[0,.5,1].map(v=>garis(36,Y(v),300,Y(v),'stroke="var(--line)"')+teks(32,Y(v)+5,number(v,1),kanan+' font-size="13"')).join('')+kurva(f,X,Y,50,84,undefined,200)+(b?titik(X(m),Y(.5),false,'var(--ink)',4.5):'')+tumpukRoket(X,Y)+garis(40,212,300,212,'stroke="var(--ink)"')+[50,60,70,80].map(v=>garis(X(v),212,X(v),217,'stroke="var(--ink)"')+teks(X(v),232,v,tengah+' font-size="13"')).join('')+teks(170,251,'suhu, °F',tengah+' font-size="13" class="q"')+teks(4,14,'peluang ada cincin yang gagal','font-size="13" class="q"')
  return [hint('Titik di atas garis 1: penerbangan dengan kegagalan cincin. Titik di bawah garis 0: tanpa kegagalan. Suhu yang sama ditumpuk.'+(b?' Lingkaran kosong: titik tengah kurva.':' Kurvanya datar, jadi tidak ada titik tengah.'))+svg(312,256,isi,`Dua puluh tiga penerbangan dan ${b?`kurva logistik dengan titik tengah ${number(m,1)} derajat dan beta ${number(b,2)}`:'garis datar dengan beta 0'}.`)
    +metrics(['Log-likelihood',bulatkan(l,2),'yang terbaik ≈ −10,16'],['Jumlah yang diharapkan',bulatkan(h,2),'yang terjadi 7 penerbangan'],['Odds per 1°F',bulatkan(Math.exp(b),3),'pengali']),
    `${l>LR-.02?'Kurva ini praktis sama baiknya dengan yang terbaik.':`Log-likelihoodnya ${kata(LR-l,2)} di bawah yang terbaik. Jadi likelihood kurva terbaik ${LR-l<7?'sekitar '+number(Math.exp(LR-l),1):'lebih dari 1.000'} kali lebih besar.`} ${l>LR-.02?`Jumlah harapannya ${kata(h,2)}, dekat dengan 7.`:b===0?'Di kegiatan ini α dihitung dari −β kali titik tengah. Kalau β = 0, α ikut menjadi 0, jadi peluangnya ½ dan titik tengahnya diabaikan. Garis datar yang terbaik sebenarnya setinggi 7/23, dengan α ≈ −0,827.':Math.abs(h-7)<.1?'Jumlah harapannya cocok dengan 7. Itu satu dari dua syarat. Kecuramannya juga harus pas.':h>7?'Jumlah yang diharapkan kurva ini terlalu banyak.':'Jumlah yang diharapkan kurva ini terlalu sedikit.'} Grafiknya hanya dari 50 sampai 84°F, di sekitar suhu yang ada di data.`]
}])

const INFO=(()=>{let A=0,B=0,C=0;for(const [x] of ROKET){const q=logis(AR+BR*x),w=q*(1-q);A+=w;B+=w*x;C+=w*x*x}return {A,B,C,d:A*C-B*B,se:Math.sqrt(A/(A*C-B*B))}})()
define('ujiLogitLab','12.3',0,'uji-logit-lab','Mengapa kedua uji memberi angka berbeda?','Pilih kemiringan yang diuji.',[
  [{b:-.23},'Di dekat puncak','Di β₀ = −0,23 kedua kurva hampir berimpit. Kedua statistiknya hampir 0. Tebak dulu, apakah keduanya tetap berimpit di β₀ = 0?','Uji β₀ = 0'],
  [{b:0},'β₀ = 0','Log-likelihood yang sebenarnya turun lebih dalam daripada parabolanya. −2 log Λ sekitar 7,95, sedangkan Z² sekitar 4,60. Keduanya melewati batas 3,84.','Uji β₀ = −0,48'],
  [{b:-.48},'Ke arah lain','Di sini keadaannya terbalik. Kurva yang sebenarnya turun lebih pelan daripada parabola. Uji Wald menolak −0,48, uji rasio likelihood tidak. Tekan “Atur sendiri” untuk mencari batas masing-masing.']
],()=>[range('b','β₀ yang diuji',-.6,.05,-.23,'',.01),({b})=>{
  const r=Math.max(0,2*(LR-llLogit(aTerbaik(b),b))),z=((BR-b)/INFO.se)**2,L=bidang(-.6,.05,0,{tx:[-.6,-.4,-.2,0],ty:[-6,-4,-2,0],lab:'β₀',h:226,puncak:30,min:-7.2}),{X,Y}=L
  const f=v=>llLogit(aTerbaik(v),v)-LR,g=v=>-(((BR-v)/INFO.se)**2)/2,c=-1.920729
  const isi=L.latar+kurva(f,X,Y,-.6,.05,undefined,90)+kurva(g,X,Y,-.6,.05,PUTUS,90)+garis(40,Y(c),300,Y(c),'stroke="var(--ink)" stroke-width="2" stroke-dasharray="1.5 4"')+L.sumbu+garis(40,Y(-7.2),300,Y(-7.2),'stroke="var(--ink)"')+garis(X(b),Y(-7.2),X(b),Y(Math.max(f(b),g(b))),TIPIS)+titik(X(b),Y(g(b)),false,'var(--contrast)',5)+tanda(X(b),Y(f(b)))+teks(4,13,'log-likelihood di bawah puncak','font-size="13" class="q"')
  const A=x=>x>=3.841459?'ditolak di taraf 5%':'tidak ditolak di taraf 5%'
  return [hint('Garis penuh: log-likelihood dikurangi puncaknya. Putus-putus: parabola dengan lengkungan yang sama di puncak. Titik-titik: batas taraf 5%. Calon di bawahnya ditolak.')+svg(312,226,isi,`Untuk kemiringan yang diuji ${number(b,2)}, log-likelihood ${kata(-f(b),2)} di bawah puncak dan parabolanya ${kata(-g(b),2)} di bawah puncak.`)
    +metrics(['−2 log Λ',bulatkan(r,2),A(r)],['Z² dari uji Wald',bulatkan(z,2),A(z)],['Batas 5%','≈ 3,84','khi-kuadrat, db 1']),
    `Di sini H₀ adalah β = ${number(b,2)}. Z = (β̂ − β₀)/se, dan pembilang Λ memakai α terbaik untuk β₀ itu. −2 log Λ dua kali jarak kurva penuh dari puncak, dan Z² dua kali jarak parabola. Karena itu batas 3,84 digambar di −1,92. Calon yang tidak ditolak membentuk selang dengan tingkat sekitar 95%. Dari uji Wald sekitar −0,444 sampai −0,020. Dari rasio likelihood sekitar −0,515 sampai −0,061. Keduanya hampiran.`]
}])
// §12.4. Empat kegiatan dihitung dari data atau rumus. simLab memakai undian berkode 1241.
const POTO=[[20,1],[19.6,1.2],[19.6,1.1],[19.4,1.4],[18.4,2.3],[19,1.7],[19,1.7],[18.3,2.4],[18.2,2.1],[18.6,2.1],[19.2,1.2],[18.2,2.3],[18.7,1.9],[18.5,2.4],[18,2.6],[17.4,2.9],[16.5,4],[17.2,3.3],[17.3,3],[17.8,3.4],[17.3,2.9],[18.4,1.9],[16.9,3.9]]
// Garis Huber lewat kuadrat terkecil berbobot yang dihitung ulang, mulai dari garis LS.
const huberGaris=(D,k,maks=20000)=>{const R=regresi(D);let {a,b}=R;for(let i=0;i<maks;i++){let W=0,mx=0,my=0;const w=D.map(([x,y])=>{const r=Math.abs(y-a-b*x),v=r<=k?1:k/r;W+=v;mx+=v*x;my+=v*y;return v});mx/=W;my/=W;let p=0,q=0;D.forEach(([x,y],j)=>{p+=w[j]*(x-mx)*(y-my);q+=w[j]*(x-mx)**2});const c=p/q,d=my-c*mx,s=Math.abs(c-b)+Math.abs(d-a);a=d;b=c;if(s<1e-11)break}return {a,b}}
const SPOTO=Math.sqrt(regresi(POTO).rss/21)
const LEG3='Garis penuh: LS. Putus-putus: LAD. Titik-titik: Huber.',TITIK3='stroke="var(--ink)" stroke-width="2.6" stroke-dasharray="1.5 4.5"'

define('ladLab','12.4',0,'lad-lab','Ada berapa garis LAD?','Ubah tinggi garis di x = 1 dan x = 2.',[
  [{u:2,v:4},'Garis LS','Garis ini melewati rata-rata kedua kelompok. Jumlah kuadratnya 10 dan jumlah mutlaknya 6. Tebak dulu, kalau garisnya diubah, apakah kedua jumlah itu pasti naik?','Coba garis lain'],
  [{u:1.5,v:5.5},'Jumlah mutlaknya tetap 6','Garisnya jauh lebih curam, tetapi jumlah mutlaknya tidak berubah. Di kedua nilai x, garisnya masih di antara dua titik. Jumlah kuadratnya naik.','Naikkan sampai keluar'],
  [{u:3.5,v:5.5},'Keluar dari kelompok kiri','Di x = 1 garisnya sekarang di atas kedua titik. Jumlah mutlaknya naik menjadi 7. Tekan “Atur sendiri” untuk mencari semua garis yang jumlahnya 6.']
],()=>[range('u','Tinggi garis di x = 1',0,7,2,'',.5)+range('v','Tinggi garis di x = 2',0,7,4,'',.5),({u,v})=>{
  const D=[[1,1],[1,3],[2,2],[2,6]],b=v-u,a=u-b,r=D.map(([x,y])=>y-a-b*x),m=sum(r.map(Math.abs)),k=sum(r.map(t=>t*t)),{X,Y,kisi,sumbu}=datar(.5,2.5,0,7,{tx:[1,2],ty:[0,1,2,3,4,5,6,7],h:230})
  const isi=kisi+kotak(X(1)-9,Y(3),18,Y(1)-Y(3),'fill="var(--gold)" opacity=".35"')+kotak(X(2)-9,Y(6),18,Y(2)-Y(6),'fill="var(--gold)" opacity=".35"')+gambarRuas(a,b,[.5,2.5,0,7],X,Y,PENUH)+sumbu+D.map(([x,y])=>titik(X(x),Y(y))).join('')+[[1,u],[2,v]].map(([x,y])=>titik(X(x),Y(y),false,'var(--contrast)',5)).join('')
  return [hint('Lingkaran kosong: tinggi garis di kedua x. Daerah kuning: di antara dua titik dengan x yang sama.')+svg(312,230,isi,`Empat titik dan garis setinggi ${number(u,1)} di x = 1 dan ${number(v,1)} di x = 2.`)
    +metrics(['Jumlah mutlak',number(m,1),'terkecil 6'],['Jumlah kuadrat',number(k,2),'terkecil 10'],['Garis',tulisGaris(a,b,1),'tinggi y']),
    Math.abs(m-6)<1e-9?`Garis ini salah satu garis LAD. ${Math.abs(k-10)<1e-9?'Ia juga garis LS, satu-satunya.':'Jumlah kuadratnya lebih dari 10, jadi bukan garis LS.'} Semua garis yang lewat di kedua daerah kuning sama baiknya menurut LAD.`:`Garisnya keluar dari ${u<1||u>3?v<2||v>6?'kedua daerah kuning':'daerah kuning di x = 1':'daerah kuning di x = 2'}, jadi jumlah mutlaknya lebih dari 6.`]
}])

define('potorooLab','12.4',0,'potoroo-lab','Seberapa jauh hewan 15 bisa menarik garis?','Geser catatan hewan 15.',[
  [{x:18,y:2.6},'Catatan yang benar','Hewan 15 ada di (18; 2,6). Ketiga garis turun hampir 0,89 poin persentase untuk setiap tambahan 1 poin persentase O₂. Tebak dulu, kalau CO₂-nya salah tulis menjadi 8, garis mana yang bergeser?','Tulis CO₂ sebagai 8'],
  [{x:18,y:8},'Hanya y yang salah','Garis LAD tidak bergerak sama sekali. Huber bergeser sedikit lalu berhenti. LS ikut naik, dan kemiringannya berubah menjadi sekitar −0,99.','CO₂ kembali 2,6, O₂ jadi 10'],
  [{x:10,y:2.6},'Salah ketik di buku','CO₂-nya dikembalikan ke 2,6. Sekarang hanya O₂ yang salah, tertulis 10 dan seharusnya 18. LS menjadi landai, sekitar −0,23. LAD dan Huber masih −0,75 dan −0,68.','Tulis O₂ sebagai 2'],
  [{x:2,y:2.6},'Ketiganya menyerah','Hewan 15 sekarang sangat jauh di kiri. Semua garis hampir datar dan melewati dekat hewan itu. Cara yang tahan terhadap y belum tentu tahan terhadap x. Tekan “Atur sendiri” untuk mencari tempat LAD mulai menyerah.']
],()=>[range('x','O₂ hewan 15',0,21,18,'%',.5)+range('y','CO₂ hewan 15',0,8,2.6,'%',.2),({x,y})=>{
  const D=POTO.map((d,i)=>i===14?[x,y]:d),R=regresi(D),L=ladGaris(D),H=huberGaris(D,1.5*SPOTO),B=[0,21,0,8.4],{X,Y,kisi,sumbu}=datar(0,21,0,8.4,{tx:[0,5,10,15,20],ty:[0,2,4,6,8],lx:'O₂, persen',ly:'CO₂, persen',h:250})
  const isi=kisi+gambarRuas(R.a,R.b,B,X,Y,PENUH)+gambarRuas(L.a,L.b,B,X,Y,PUTUS)+gambarRuas(H.a,H.b,B,X,Y,TITIK3)+sumbu+D.map(([p,q],i)=>i===14?'':titik(X(p),Y(q),true,'var(--accent)',3)).join('')+tanda(X(x),Y(y))
  const s=v=>bulatkan(nol(v),3)
  return [hint(LEG3+' Lingkaran kuning: hewan 15.')+svg(312,250,isi,`Hewan 15 di ${number(x,1)} persen O₂ dan ${number(y,1)} persen CO₂. Kemiringan LS ${s(R.b)}, LAD ${s(L.b)}, Huber ${s(H.b)}.`)
    +metrics(['Kemiringan LS',s(R.b),'asli ≈ −0,894'],['LAD',s(L.b),L.G.length>1?'salah satu yang terbaik':'asli ≈ −0,889'],['Huber',s(H.b),'asli ≈ −0,885']),
    `Huber memakai k sekitar 0,352 poin persentase, tetap untuk semua posisi. Hewan 15 meleset ${kata(Math.abs(y-R.a-R.b*x),2)} poin persentase dari garis LS dan ${kata(Math.abs(nol(y-L.a-L.b*x)),2)} dari garis LAD. ${x>=16.5&&x<=20?'O₂-nya masih di rentang hewan lain, jadi LAD dan Huber sulit digeser.':Math.abs(L.b)<.2?'Garis LAD sudah mengikuti hewan 15.':'O₂-nya di luar rentang hewan lain, jadi tarikannya pada kemiringan membesar.'}`]
}])

const SEBAR=[['normal',s=>x=>Math.exp(-x*x/(2*s*s))/(s*Math.sqrt(2*Math.PI))],['logistik',s=>{const t=s*Math.sqrt(3)/Math.PI;return x=>{const e=Math.exp(-Math.abs(x)/t);return e/(t*(1+e)**2)}}],['eksponensial ganda',s=>{const t=s/Math.SQRT2;return x=>Math.exp(-Math.abs(x)/t)/(2*t)}],['seragam',s=>{const h=s*Math.sqrt(3);return x=>Math.abs(x)<=h?1/(2*h):0}]]
define('areLab','12.4',0,'are-lab','Kapan LAD lebih teliti?','Pilih sebaran galat dan simpangan bakunya.',[
  [{j:0,s:1},'Galat normal','Kepadatan di 0 sekitar 0,399. Ragam asimtotik adalah ragam kurva limit untuk galat kemiringan yang dikali √n. Dikali q, nilainya 1 untuk LS dan sekitar 1,571 untuk LAD. Jadi ketelitian LAD sekitar 64% dari LS. Tebak dulu, apakah perbandingan ini berubah kalau semua galatnya dua kali lebih besar?','Gandakan simpangan bakunya'],
  [{j:0,s:2},'Galat dua kali lebih besar','Kedua ragam asimtotik menjadi empat kali lipat. Perbandingannya tetap 64%. Yang penting bentuk sebarannya, bukan satuannya.','Ganti sebarannya'],
  [{j:2,s:2},'Galat eksponensial ganda','Simpangan bakunya sama, tetapi kurvanya runcing di 0. Sekarang LAD dua kali lebih teliti. Tekan “Atur sendiri” untuk mencoba dua sebaran lain.']
],()=>[pick('j','Sebaran galat',SEBAR.map(s=>s[0]),0)+range('s','Simpangan baku, σ',.5,2,1,'',.25),({j,s})=>{
  const f=SEBAR[j][1](s),g=SEBAR[0][1](s),p=f(0),e=4*s*s*p*p,m=Math.max(p,g(0)),L=bidang(-5,5,m*1.08,{tx:[-4,-2,0,2,4],ty:[0,m/2,m],lab:'galat',h:226,kiri:50,puncak:26,fy:v=>number(v,3)}),{X,Y}=L,h=s*Math.sqrt(3)
  const bentuk=j===3?`<path d="M${X(-5)} ${Y(0)}H${X(-h)}V${Y(p)}H${X(h)}V${Y(0)}H${X(5)}" fill="none" ${PENUH}/>`:kurva(f,X,Y,-5,5,PENUH,400)
  const isi=L.latar+(j?kurva(g,X,Y,-5,5,ABU,200):'')+bentuk+L.sumbu+garis(X(0),Y(0),X(0),Y(p),TIPIS)+tanda(X(0),Y(p))+teks(4,13,'kepadatan','font-size="13" class="q"')
  return [hint(`Lingkaran kuning: kepadatan di 0.${j?' Putus-putus: kurva normal dengan simpangan baku yang sama.':''}`)+svg(312,226,isi,`Kepadatan galat ${SEBAR[j][0]} dengan simpangan baku ${number(s,2)}. Tingginya di 0 ${kata(p,3)}.`)
    +metrics(['Ragam asimtotik LS × q',number(s*s,4),'σ²'],['Ragam asimtotik LAD × q',bulatkan(1/(4*p*p),3),'1 dibagi 4f(0)²'],['ARE LAD terhadap LS',bulatkan(e,3),'ragam asimtotik LS dibagi LAD']),
    `${e<1?`LAD perlu sekitar ${number(Math.round(100/e))} titik untuk menyamai LS dengan 100 titik.`:`LS perlu sekitar ${number(Math.round(100*e))} titik untuk menyamai LAD dengan 100 titik.`} Simpangan baku mengubah kedua ragam asimtotik dengan pengali yang sama. Perbandingan ini berlaku untuk banyak titik.`]
}])

define('huberLab','12.4',0,'huber-lab','Seberapa besar k yang dipakai?','Pilih data dan kelipatan s.',[
  [{j:1,c:1.5},'Pilihan di buku','k = 1,5s dengan data yang salah ketik. Bobot hewan 15 sekitar 0,067. Kemiringannya −0,679. Tebak dulu, ke mana garisnya bergerak kalau k diperbesar?','Naikkan k ke 5s'],
  [{j:1,c:5},'Hewan 15 lebih didengar','Bobotnya naik menjadi sekitar 0,42, dan kemiringannya tinggal −0,379.','Naikkan k ke 8s'],
  [{j:1,c:8},'Sama dengan LS','Tidak ada residu yang melewati k, jadi semua bobot 1. Garisnya berimpit dengan LS. Tekan “Atur sendiri”, lalu coba k yang sangat kecil.']
],()=>[pick('j','Data',['asli','salah ketik'],1)+range('c','k sebagai kelipatan s',.1,8,1.5,' s',.1),({j,c})=>{
  const k=c*SPOTO,D=POTO.map((d,i)=>i===14&&j?[10,2.6]:d),R=regresi(D),L=ladGaris(D),H=huberGaris(D,k),B=[9,21,0,6],{X,Y,kisi,sumbu}=datar(9,21,0,6,{tx:[10,12,14,16,18,20],ty:[0,1,2,3,4,5,6],lx:'O₂, persen',ly:'CO₂, persen',h:244})
  const r=D.map(([x,y])=>Math.abs(y-H.a-H.b*x)),w=r.map(t=>t<=k+1e-9?1:k/t),n=w.filter(t=>t<1).length
  const isi=kisi+`<path d="M${X(9)} ${Y(antara(H.a+9*H.b+k,0,6))}`+seq(61,i=>{const x=9+i*.2;return `L${X(x).toFixed(1)} ${Y(antara(H.a+x*H.b+k,0,6)).toFixed(1)}`}).join('')+seq(61,i=>{const x=21-i*.2;return `L${X(x).toFixed(1)} ${Y(antara(H.a+x*H.b-k,0,6)).toFixed(1)}`}).join('')+'Z" fill="var(--gold)" opacity=".3"/>'+gambarRuas(R.a,R.b,B,X,Y,TIPIS)+gambarRuas(L.a,L.b,B,X,Y,ABU)+gambarRuas(H.a,H.b,B,X,Y,PENUH)+sumbu+D.map(([x,y],i)=>titik(X(x),Y(y),w[i]===1,i===14?'var(--contrast)':'var(--accent)',i===14?5:3.4)).join('')
  return [hint('Garis tebal: Huber. Tipis: LS. Putus-putus: LAD. Pita kuning: residu yang tidak melewati k. Lingkaran kosong: bobotnya kurang dari 1. Cokelat: hewan 15.')+svg(312,244,isi,`Garis Huber dengan k ${kata(k,3)}. Kemiringannya ${kata(H.b,3)}. ${n} dari 23 hewan punya bobot di bawah 1.`)
    +metrics(['Kemiringan Huber',bulatkan(H.b,3),`LAD ${bulatkan(L.b,3)}, LS ${bulatkan(R.b,3)}`],['Bobot di bawah 1',n,'dari 23 hewan'],['Bobot hewan 15',w[14]===1?'1':bulatkan(w[14],3),`k ≈ ${number(k,3)} poin persentase`]),
    n===0?'Semua residu ada di dalam pita, jadi garis Huber sama dengan garis LS.':`${n>17?'Hampir semua skor residu sudah dibatasi di k atau −k, jadi garis ini dekat dengan LAD.':`${n} hewan punya residu yang besarnya melewati k. Skornya dibatasi di k atau −k. Yang lain dihitung biasa.`} ${j===0?'Di data asli tidak ada titik yang jauh, jadi pilihan k hampir tidak mengubah garisnya.':''}`]
}])

// simLab. x = −2, …, 2, α = 0, β = 1, k = 1,5. Satu putaran 2.000 himpunan data, dan semua putaran dijumlahkan.
const SX=[-2,-1,0,1,2],SSD=[1,Math.PI/Math.sqrt(3),Math.SQRT2],RONDE={}
const rondeLima=(j,k)=>RONDE[j+'|'+k]=RONDE[j+'|'+k]||(()=>{const u=acak(1241,1000*j+k),G=()=>{if(j===0)return normalAcak(u);let p=u();if(p<=0)p=1e-12;return (j===1?Math.log(p/(1-p)):p<.5?Math.log(2*p):-Math.log(2*(1-p)))/SSD[j]};const T=[0,0,0,0];let seri=0
  for(let r=0;r<2000;r++){const e=SX.map(G),ls=sum(SX.map((x,i)=>x*e[i]))/10,ujung=u();let m=Infinity,lo=0,hi=0;for(let a=0;a<5;a++)for(let b=0;b<a;b++){const c=(e[a]-e[b])/(SX[a]-SX[b]),d=e[a]-c*SX[a],t=sum(SX.map((x,i)=>Math.abs(e[i]-d-c*x)));if(t<m-1e-9){m=t;lo=hi=c}else if(t<m+1e-9){lo=Math.min(lo,c);hi=Math.max(hi,c)}}
    if(hi-lo>1e-9)seri++;T[0]+=ls*ls;T[1]+=((lo+hi)/2)**2;T[2]+=(ujung<.5?lo:hi)**2;T[3]+=huberGaris(SX.map((x,i)=>[x,e[i]]),1.5).b**2}
  return {T,seri}})()
define('simLab','12.4',0,'sim-lab','Undi sendiri lima titiknya','Pilih sebaran galat dan aturan LAD, lalu tambah putaran.',[
  [{j:0,t:0},'Galat normal','Batang LS dan Huber hampir sama panjang. Batang LAD lebih panjang, jadi kemiringannya kurang teliti. Tebak dulu, apa yang terjadi kalau LAD memakai salah satu ujung rentangnya?','Pakai ujung acak'],
  [{j:0,t:1},'Aturan memilih ikut menentukan','Datanya persis sama. Yang berubah hanya cara memilih saat garis LAD terbaiknya lebih dari satu. Ragam LAD naik. Di 2.000 undian pertama, LAD dibagi Huber sekitar 1,487.','Ganti galatnya, aturan tetap'],
  [{j:2,t:1},'Galat eksponensial ganda, ujung acak','Aturannya tetap ujung acak. Yang berganti sebaran galatnya, jadi datanya juga baru. Di 2.000 undian pertama, LAD dibagi Huber turun ke sekitar 1,358.','Kembali ke titik tengah'],
  [{j:2,t:0},'Galat sama, titik tengah','Datanya sama dengan langkah tadi. Hanya aturan memilihnya yang berganti, dan LAD dibagi Huber turun lagi ke sekitar 1,124. Untuk data yang banyak, LAD seharusnya menang di galat ini. Dengan lima titik belum terlihat. Tekan “Atur sendiri” untuk menambah putaran dan melihat seberapa stabil angkanya.']
],()=>{let k=0,dulu=-1;return [pick('j','Sebaran galat, simpangan baku 1',['normal','logistik','eksponensial ganda'],0)+pick('t','Kalau LAD tidak tunggal',['titik tengah','ujung acak'],0)+undi('Tambah 2.000 undian'),({j,t},aksi)=>{
  if(j!==dulu)k=0;dulu=j
  if(aksi==='undi')k++
  const A=[0,0,0,0];let seri=0;for(let i=0;i<=k;i++){const r=rondeLima(j,i);r.T.forEach((v,q)=>A[q]+=v);seri+=r.seri}
  const n=2000*(k+1),V=[A[0]/n,A[1+t]/n,A[3]/n],X=skala(0,.18,8,296),b=(y,v,nama,o)=>teks(8,y-7,`${nama}: ${kira(v,0,4)}`,'font-size="14"')+kotak(X(0),y,X(Math.min(v,.18))-X(0),22,o)
  const isi=b(24,V[0],'LS',UNGU)+b(76,V[1],'LAD',EMAS)+b(128,V[2],'Huber','fill="var(--accent)"')+garis(X(.1),18,X(.1),156,PUTUS)+garis(X(0),156,X(.18),156,'stroke="var(--ink)"')+[0,.05,.1,.15].map(v=>garis(X(v),156,X(v),161,'stroke="var(--ink)"')+teks(antara(X(v),12,288),176,number(v,2),tengah+' font-size="13"')).join('')
  return [hint('Panjang batang: rata-rata kuadrat selisih kemiringan dari nilai sebenarnya, 1. Garis putus-putus: ragam LS menurut rumus, 0,1.')+svg(312,182,isi,`Ragam kemiringan dari ${number(n)} undian. LS ${kata(V[0],4)}, LAD ${kata(V[1],4)}, Huber ${kata(V[2],4)}.`)
    +metrics(['LS dibagi Huber',bulatkan(V[0]/V[2],3),'di atas 1: Huber lebih teliti'],['LAD dibagi Huber',bulatkan(V[1]/V[2],3),'di atas 1: Huber lebih teliti'],['LAD tidak tunggal',bulatkan(100*seri/n,1)+'%','dari semua undian']),
    `${number(n)} himpunan data dari ${k+1} putaran. Dengan undian sebanyak ini, perbandingannya masih bisa meleset beberapa persen dari nilai jangka panjangnya. Menambah putaran membuatnya lebih stabil. Mengganti aturan LAD memakai undian yang sama. Mengganti sebaran galat memulai lagi dari satu putaran. Kesimpulannya untuk lima titik ini, bukan untuk data yang banyak.`]
}]})
// §12.6. lemahLab memakai undian berkode 1261, alatLab berkode 1262. Tiga kegiatan lain dihitung dari data atau rumus.
// Satu barisan 2.000 pesanan. Galat jarak memakai undian yang sama untuk semua ragam alat.
const N6=[20,200,2000],V6=[0,1,4]
const pesanan6=k=>{const u=acak(1261,k);return seq(2000,()=>{const t=5+2*normalAcak(u),d=normalAcak(u),y=4+2*t+normalAcak(u);return [t,d,y]})}
// Kemiringan kuadrat terkecil yang diperbarui setiap kali satu pesanan ditambahkan.
const miringBerjalan=D=>{let n=0,mx=0,my=0,sx=0,sxy=0;return D.map(([x,y])=>{n++;const dx=x-mx;mx+=dx/n;const dy=y-my;my+=dy/n;sx+=dx*(x-mx);sxy+=dx*(y-my);return sx>0?sxy/sx:NaN})}
define('lemahLab','12.6',0,'lemah-lab','Apakah data yang lebih banyak menolong?','Tambah pesanannya, ganti alatnya, atau undi pesanan baru.',[
  [{j:0,v:1},'20 pesanan','Alatnya kadang meleset, dengan ragam 1 km². Dari 20 pesanan, kemiringannya masih mudah berubah. Tebak dulu, ke angka mana garis ungu menuju kalau pesanannya 2.000?','Tambah sampai 2.000'],
  [{j:2,v:1},'2.000 pesanan','Kemiringannya tenang di dekat 1,6, tidak menuju 2. Untuk pertanyaan “berapa menit tambahannya kalau jarak sebenarnya naik 1 km”, jawabannya 2. Untuk meramal lama antar dari bacaan alat ini, yang cocok 1,6. Keduanya dibandingkan di bawah gambar.','Pakai alat yang sempurna'],
  [{j:2,v:0},'Alat tanpa galat','Pesanannya sama, tetapi sekarang jaraknya tercatat tepat. Kemiringannya mendekati 2. Tekan “Atur sendiri”, lalu coba alat dengan ragam 4 km².']
],()=>{let k=0;return [pick('j','Banyaknya pesanan',N6.map(n=>number(n)),0)+pick('v','Ragam galat jarak, km²',V6.map(v=>number(v)),1)+undi('Undi pesanan baru'),({j,v},aksi)=>{
  if(aksi==='undi')k++
  const V=V6[v],N=N6[j],M=miringBerjalan(pesanan6(k).slice(0,N).map(([t,d,y])=>[t+Math.sqrt(V)*d,y])),b=M[N-1],L=8/(4+V),P=M.map((m,i)=>[Math.log10(i+1),m]).slice(9),lo=Math.min(0,Math.floor(Math.min(...P.map(q=>q[1])))),hi=Math.max(3,Math.ceil(Math.max(...P.map(q=>q[1])))),langkah=Math.ceil((hi-lo)/5),ty=seq(hi-lo+1,i=>lo+i).filter(v=>v%langkah===0)
  // Rentang tegak melebar kalau ada nilai di luar 0 sampai 3, jadi semua titik barisan selalu tergambar.
  const {X,Y,d:alas,latar,sumbu}=bidang(1,Math.log10(2000),hi,{min:lo,tx:[1,Math.log10(20),Math.log10(200),Math.log10(2000)],ty,lab:'banyaknya pesanan, skala log',h:214,puncak:28,fx:t=>number(Math.round(10**t))})
  const isi=latar+garis(40,Y(2),300,Y(2),'stroke="var(--ink)" stroke-width="2"')+(V?garis(40,Y(L),300,Y(L),PUTUS):'')+`<path d="M${P.map(([t,m])=>X(t).toFixed(1)+' '+Y(m).toFixed(1)).join('L')}" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linejoin="round"/>`+sumbu.replace(/^<line[^>]*>/,garis(40,alas,300,alas,'stroke="var(--ink)"'))+tanda(X(Math.log10(N)),Y(b))+teks(4,13,'kemiringan, menit per km','font-size="13" class="q"')
  return [hint(`Garis ungu: kemiringan garis biasa, mulai dari 10 pesanan. Garis hitam: 2, kemiringan untuk jarak sebenarnya.${V?` Putus-putus: ${number(L,2)}, kemiringan untuk jarak tercatat.`:''} Lingkaran kuning: nilai terakhir, dari ${number(N)} pesanan. Di skala log, 20 ke 200 sama jauhnya dengan 200 ke 2.000.`)+svg(312,214,isi,`Kemiringan kuadrat terkecil dari 10 sampai ${number(N)} pesanan. Nilai terakhirnya ${kata(b,3)}. Untuk jarak sebenarnya 2, dan untuk jarak tercatat ${number(L,2)}.`)
    +metrics(['Kemiringan',bulatkan(b,3),`dari ${number(N)} pesanan`],['Tujuannya',number(L,2),`2 · 4/(4 + ${number(V)}), untuk jarak tercatat`],['Setelah dikalikan',bulatkan(b*(4+V)/4,3),`pengali ${number((4+V)/4,2)}, untuk jarak sebenarnya`]),
    `${V?`Kalau jarak sebenarnya 8 km, rata-rata lamanya 20 menit. Kalau alat ini mencatat 8 km, rata-ratanya ${number(4+5*(2-L)+8*L,1)} menit. <a href="#rumus-ramal-bacaan">Hitungannya di panel bacaan alat</a>.`:'Alatnya tepat, jadi jarak tercatat 8 km memang 8 km. Kedua pertanyaan punya jawaban yang sama, 20 menit.'} Barisan pesanan ke-${k+1}. Ragam jarak sebenarnya 4 km², dan ragam jarak tercatat di populasi ${number(4+V)} km². ${V?`Hanya ${number(400/(4+V))}% dari ragam itu berasal dari jarak yang sungguh berbeda. Kalau persentase ini diketahui dari luar data, kemiringannya bisa dikembalikan dengan pengali ${number((4+V)/4,2)}.`:'Semua perbedaan jarak yang tercatat memang nyata, jadi pengalinya 1.'} ${N===20?'Dengan 20 pesanan, hasil satu barisan masih bisa jauh dari tujuannya.':'Hasil satu barisan tidak tepat sama dengan tujuannya.'}${lo<0||hi>3?` Sumbu tegaknya dilebarkan, dari ${number(lo)} sampai ${number(hi)}, supaya semua nilai terlihat.`:''}`]
}]})

const CARA6=[1.6,.4,0,0],NAMA6=['zona yang jelas','zona yang hampir sama','lemparan koin','jarak tercatat']
// Satu putaran: 500 sampel berisi 100 pesanan. Mengembalikan kemiringan dua kelompok dan kemiringan biasa.
const putaran6=(j,k)=>{const u=acak(1262,1000*j+k),c=CARA6[j],s=Math.sqrt(4-c*c),W=[],O=[];let kosong=0;for(let r=0;r<500;r++){
  const D=seq(100,()=>{const z=u()<.5?1:-1,t=5+c*z+s*normalAcak(u),x=t+normalAcak(u),y=4+2*t+normalAcak(u);return [z,x,y]})
  if(j===3){const q=D.map(d=>d[1]).sort((a,b)=>a-b),m=(q[49]+q[50])/2;D.forEach(d=>{d[0]=d[1]>m?1:-1})}
  const A=D.filter(d=>d[0]===1),B=D.filter(d=>d[0]===-1);if(!A.length||!B.length){kosong++;continue}
  const p=rata(A.map(d=>d[1]))-rata(B.map(d=>d[1]));if(p===0){kosong++;continue}
  W.push((rata(A.map(d=>d[2]))-rata(B.map(d=>d[2])))/p);O.push(regresi(D.map(d=>[d[1],d[2]])).b)}
  return {W,O,kosong}}
// Median: rata-rata dua angka tengah kalau banyaknya genap. Batas 90%: angka urutan ke-⌈np⌉ untuk p = 0,05 dan 0,95.
const median6=a=>{const s=[...a].sort((x,y)=>x-y),n=s.length;return (s[Math.ceil(n/2)-1]+s[Math.floor(n/2)])/2}
const kuantil6=(a,p)=>[...a].sort((x,y)=>x-y)[Math.max(0,Math.ceil(a.length*p)-1)]
define('alatLab','12.6',0,'alat-lab','Cara membagi mana yang menemukan angka 2?','Pilih cara membagi pesanan menjadi dua kelompok.',[
  [{j:0},'Zona yang jelas','Zona jauh rata-rata 3,2 km lebih jauh. Kemiringan dari dua kelompok berkumpul di sekitar 2. Garis biasa berkumpul di sekitar 1,6. Tebak dulu, apa yang terjadi kalau selisih zonanya hanya 0,8 km?','Pakai zona yang hampir sama'],
  [{j:1},'Zona yang hampir sama','Pusatnya masih di dekat 2, tetapi sebarannya jauh lebih lebar. Satu sampel bisa memberi 1, dan sampel lain memberi 3.','Bagi dengan koin'],
  [{j:2},'Lemparan koin','Koin tidak berkaitan dengan jarak, jadi hasilnya berserakan. Menurut teori mediannya tepat 1,6, sama dengan tujuan garis biasa. Median dari 500 sampel bisa meleset dari sana.','Bagi menurut jarak tercatat'],
  [{j:3},'Menurut jarak tercatat','Kelompoknya jelas berbeda jaraknya, dan hasilnya rapi. Tetapi pusatnya 1,6, sama dengan garis biasa. Rapi tidak berarti benar. Tekan “Atur sendiri” lalu undi sampel baru.']
],()=>{let k=0;return [pick('j','Pembagi kelompok',['zona jelas','zona hampir sama','koin','jarak tercatat'],0)+undi('Undi 500 sampel baru'),({j},aksi)=>{
  if(aksi==='undi')k++
  const {W,O,kosong}=putaran6(j,k),a=-1,b=5,K=60,q=W.length,[cw,lw]=kelas(W,a,b,K),[co,lo]=kelas(O,a,b,K),m=Math.max(...cw,...co)/q/.1,mm=rapih(m*1.02),G=(c,warna,nama,x)=>{const {X,Y,latar,sumbu}=bidang(a,b,mm,{tx:x?[-1,0,1,2,3,4,5]:[],ty:[],lab:x?'kemiringan, menit per km':'',h:148,puncak:28,kiri:14});return latar+batangKelas(c,q,a,b,X,Y,warna)+garis(X(2),22,X(2),Y(0),'stroke="var(--ink)" stroke-width="2"')+garis(X(1.6),22,X(1.6),Y(0),PUTUS)+sumbu+teks(4,13,nama,'font-size="13"')+teks(308,13,`tertinggi ${Math.max(...c)} sampel`,kanan+' font-size="13" class="q"')}
  const A=G(cw,UNGU,'dari dua kelompok',0),B=G(co,EMAS,'garis biasa',1),r=p=>[kuantil6(p,.05),median6(p),kuantil6(p,.95)],rw=r(W),ro=r(O),dekat=rata(W.map((v,i)=>Math.abs(v-2)<Math.abs(O[i]-2)?1:0))
  return [hint('Garis hitam: kemiringan yang benar, 2. Putus-putus: tujuan garis biasa, 1,6. Setiap batang selebar 0,1, dan tingginya sebanding dengan banyaknya sampel. Skala tegak dan mendatar kedua gambar sama.')+svg(312,268,A+`<g transform="translate(0 120)">${B}</g>`,`Dua histogram dari ${q} sampel. Dua kelompok: median ${kata(rw[1])}, batang tertinggi ${Math.max(...cw)} sampel. Garis biasa: median ${kata(ro[1])}, batang tertinggi ${Math.max(...co)} sampel. Yang benar 2.`)
    +metrics(['Dua kelompok',bulatkan(rw[1]),`median. 90% di tengah: ${number(rw[0],2)} sampai ${number(rw[2],2)}`],['Garis biasa',bulatkan(ro[1]),`median. 90% di tengah: ${number(ro[0],2)} sampai ${number(ro[2],2)}`],['Dua kelompok lebih dekat',bulatkan(100*dekat,1)+'%','ke angka 2, dari semua sampel']),
    `Putaran ke-${k+1}, dengan kelompok dari ${NAMA6[j]}. ${['Dalam undian ini zona memenuhi kedua syarat. Selisih jaraknya besar, jadi pembaginya biasanya jauh dari 0.','Zona masih memenuhi kedua syarat, tetapi selisih jaraknya kecil. Sebagian sampel punya pembagi yang dekat dengan 0.','Syarat pertama gagal. Pembaginya di populasi 0, dan yang terhitung hanya kebetulan. Menambah pesanan tidak menolong.','Syarat kedua gagal. Pesanan yang alatnya mencatat terlalu panjang lebih sering masuk kelompok jauh.'][j]}${lw?` Ada ${lw} hasil dua kelompok di luar gambar. Semuanya tetap dihitung.`:''}${lo?` Ada ${lo} hasil garis biasa di luar gambar.`:''}${kosong?` Ada ${kosong} sampel yang rasionya tidak terdefinisi, karena satu kelompok kosong atau pembaginya 0. Sampel itu tidak dipakai.`:''} Median adalah titik tengah kedua angka di tengah. Batas 90% adalah angka ke-${Math.ceil(q*.05)} dan ke-${Math.ceil(q*.95)} setelah diurutkan.`]
}]})

// Tiga dari empat paket. l(t) = 3t − 4 log(1 + e^t).
const AWAL6=[-2,0,2,3,4],l6=t=>3*t-4*softplus(t)
// Berhenti kalau lengkungannya sudah terlalu kecil untuk dipakai sebagai pembagi.
const jejak6=t=>{const T=[t];for(let i=0;i<7;i++){const w=4*logis(t)*logis(-t);if(w<1e-12)break;t+=(3-4*logis(t))/w;T.push(t)}return T}
define('bukitLab','12.6',0,'bukit-lab','Apakah setiap langkah mendekati puncak log-likelihood?','Pilih tebakan awal, lalu jalankan langkahnya.',[
  [{s:1,k:0},'Tebakan awal 0','Kurva ungu adalah log-likelihood. Garis putus-putus parabola tiruannya di tebakan sekarang. Puncak parabola ada di 1. Tebak dulu, apakah puncak log-likelihood di kiri atau di kanan angka 1?','Pindah ke puncak parabola'],
  [{s:1,k:1},'Langkah pertama','Tebakannya 1. Parabola baru hampir berimpit dengan log-likelihood di dekat puncaknya. Langkah berikutnya ke sekitar 1,096, sangat dekat dengan puncak log-likelihood di ln 3 ≈ 1,0986.','Coba mulai dari −2'],
  [{s:0,k:0},'Tebakan awal −2','Di sini log-likelihoodnya hampir lurus. Parabolanya lebar. Puncak parabola ada di sekitar 4,01, jauh melewati puncak log-likelihood.','Ikuti dua langkah'],
  [{s:0,k:2},'Malah menjauh','Dari 4,01 langkahnya kembali ke sekitar −9,24, di luar gambar. Langkah sesudahnya ke sekitar 7.694. Tekan “Atur sendiri” dan cari tebakan awal yang berayun dulu, lalu tetap sampai.']
],()=>[pick('s','Tebakan awal, θ',AWAL6.map(v=>number(v)),1)+range('k','Banyaknya langkah',0,7,0),({s,k})=>{
  const potong=(f,o)=>{let d='',pena=false;seq(241,j=>-6+j*.05).forEach(v=>{const y=f(v);if(!(y>=-12&&y<=2)){pena=false;return}d+=(pena?'L':'M')+X(v).toFixed(1)+' '+Y(y).toFixed(1);pena=true});return d?`<path d="${d}" fill="none" stroke-linejoin="round" ${o}/>`:''}
  const T=jejak6(AWAL6[s]),i=Math.min(k,T.length-1),t=T[i],w=4*logis(t)*logis(-t),U=3-4*logis(t),n=T[i+1]??(w>=1e-12?t+U/w:NaN),lanjut=isFinite(n),{X,Y,latar,sumbu}=bidang(-6,6,2,{min:-12,tx:[-6,-4,-2,0,2,4,6],ty:[-12,-9,-6,-3,0],lab:'θ',h:246,puncak:22}),Q=v=>l6(t)+U*(v-t)-w*(v-t)**2/2,lama=i?l6(T[i-1]):null,kini=l6(t),muat=(v,y)=>v>=-6&&v<=6&&y>=-12&&y<=2,ada=muat(t,kini),adaN=lanjut&&muat(n,Q(n)),parabola=lanjut?potong(Q,PUTUS):''
  const d=Y(-12),isi=latar+garis(X(Math.log(3)),Y(-12),X(Math.log(3)),Y(l6(Math.log(3))),TIPIS)+potong(l6,'stroke="var(--accent)" stroke-width="3"')+parabola+garis(40,d,300,d,'stroke="var(--ink)"')+sumbu.replace(/^<line[^>]*>/,'')+(adaN?titik(X(n),Y(Q(n)),false,'var(--contrast)',5.5):'')+(ada?tanda(X(t),Y(kini)):teks(t<0?44:298,Y(-10.6),t<0?'◀':'▶',(t<0?'':kanan)+' font-size="15" style="fill:var(--contrast)"'))+teks(4,13,'log-likelihood','font-size="13" class="q"')
  const selesai=Math.abs(U)<1e-7&&ada,luar=[ada?'':`tebakan sekarang, di θ ${kata(t,2)}`,parabola||!lanjut?'':'seluruh parabola',adaN||!lanjut?'':`puncak parabola, di θ ${kata(n,2)}`].filter(Boolean)
  return [hint(`Kurva: log-likelihood untuk 3 dari 4 paket. Garis tipis: letak puncak log-likelihood. ${ada?'Lingkaran kuning: tebakan sekarang. ':''}${parabola?'Putus-putus: parabola tiruan. ':''}${adaN?'Lingkaran kosong: puncak parabola, yaitu tebakan berikutnya. ':''}${luar.length?`Di luar gambar: ${daftar(luar)}. `:''}${ada?'':'Segitiga kecil menunjuk ke arahnya. '}${lanjut?'':'Parabola tidak digambar, karena lengkungannya hampir 0.'}`.trim())+svg(312,246,isi,`Tebakan ke-${i} ${kata(t,4)}, log-likelihood ${kata(kini,4)}. ${lanjut?`Puncak parabola, tebakan berikutnya, ${kata(n,4)}.`:'Langkah berikutnya tidak bisa dihitung.'} Puncak log-likelihood di sekitar 1,0986.`)
    +metrics(['Tebakan sekarang',bulatkan(t,4),`setelah ${i} langkah`],['Tebakan berikutnya',lanjut?bulatkan(n,4):'tidak ada',`kemiringan ${bulatkan(U,4)}`],['Log-likelihood',bulatkan(kini,4),`lengkungan ${w<1e-12?'hampir 0':bulatkan(w,4)}`]),
    `${!lanjut?`Lengkungannya sudah terlalu kecil untuk dipakai sebagai pembagi. Komputer berhenti di sini tanpa jawaban.${k>i?` Langkah ke-${i+1} dan seterusnya tidak bisa dijalankan.`:''}`:selesai?'Kemiringannya sudah hampir 0, jadi tebakannya tidak bergerak lagi. Inilah puncak log-likelihood, dengan peluang sekitar 0,75.':i===0?`Di tebakan awal, harapannya ${kata(4*logis(t),3)} paket tepat waktu, sedangkan yang terjadi 3.`:kini<lama-1e-12?`Log-likelihoodnya turun dari ${kata(lama,4)}. Langkah ini terlalu panjang. Di sini setengah langkah perlu dicoba.`:`Log-likelihoodnya naik dari ${kata(lama,4)}. Jarak tebakan dari puncak log-likelihood sekarang ${kata(Math.abs(t-Math.log(3)),4)}.`}`]
}])

// Kuadrat terkecil berbobot yang diulang untuk logit. Jumlah terpusat dipakai supaya tetap teliti ketika bobotnya kecil.
const kecil6=x=>x===0?'0':Math.abs(x)<1e-6?'hampir 0':kata(x,4)
const PISAH6=[[0,0],[1,0],[2,1],[3,1]]
const ulang6=(D,k)=>{let a=0,b=0;const J=[];for(let i=0;i<=k;i++){
  const w=D.map(([x])=>logis(a+b*x)*logis(-a-b*x)),sisa=D.map(([x,y])=>y?logis(-a-b*x):-logis(a+b*x)),W=sum(w),m=sum(D.map(([x],i)=>w[i]*x))/W,S=sum(D.map(([x],i)=>w[i]*(x-m)**2)),Ua=sum(sisa),Ub=sum(D.map(([x],i)=>x*sisa[i])),Uc=sum(D.map(([x],i)=>(x-m)*sisa[i]))
  const db=Uc/S,da=Ua/W-db*m;J.push({a,b,l:llLogit(a,b,D),se:1/Math.sqrt(S),Ua,Ub,da,db,w});a+=da;b+=db}return J}
define('iterasiLab','12.6',0,'iterasi-lab','Apakah tebakannya sudah berhenti?','Pilih data dan banyaknya langkah.',[
  [{j:0,k:0},'Roket, tebakan awal','Semua peluang dianggap 0,5. Garisnya datar. Tebak dulu, berapa langkah yang diperlukan sampai kurvanya tidak bergerak lagi?','Ambil satu langkah'],
  [{j:0,k:1},'Satu langkah','Kurvanya sudah turun terhadap suhu. Putus-putus adalah kurva sebelumnya.','Sampai langkah kelima'],
  [{j:0,k:5},'Lima langkah','Kedua kurva berimpit. Jumlah selisihnya hampir 0, dan langkah berikutnya hampir 0. Galat baku kemiringannya sekitar 0,108, sama dengan §12.3.','Ganti ke data terpisah'],
  [{j:1,k:5},'Data yang terpisah','Empat titik dengan hasil 0, 0, 1, 1. Setelah lima langkah, β sudah sekitar 8,63 dan masih bertambah sekitar 2 setiap langkah. Galat bakunya jauh lebih besar lagi. Tekan “Atur sendiri” dan tambah langkahnya.']
],()=>[pick('j','Data',['roket, 23 penerbangan','empat titik terpisah'],0)+range('k','Banyaknya langkah',0,10,0),({j,k})=>{
  const D=j?PISAH6:ROKET,J=ulang6(D,k),A=J[k],P=k?J[k-1]:null,B=j?[-.3,3.3]:[50,84],{X,Y,d:alas,latar,sumbu}=bidang(B[0],B[1],1.14,{min:-.2,tx:j?[0,1,2,3]:[55,60,65,70,75,80],ty:[0,.5,1],lab:j?'x':'suhu saat meluncur, °F',h:246,puncak:22,kiri:44,fy:v=>number(v,1)}),hit={}
  const isi=latar+(P?kurva(x=>logis(P.a+P.b*x),X,Y,B[0],B[1],ABU,240):'')+kurva(x=>logis(A.a+A.b*x),X,Y,B[0],B[1],'stroke="var(--accent)" stroke-width="3"',240)+sumbu.replace(/^<line[^>]*>/,garis(44,alas,300,alas,'stroke="var(--ink)"'))+D.map(([x,y])=>{const q=hit[x+','+y]=(hit[x+','+y]||0)+1;return `<circle cx="${X(x).toFixed(1)}" cy="${(Y(y)+(y?-1:1)*(q-1)*7.5).toFixed(1)}" r="${j?4.5:3.1}" fill="var(--contrast)"/>`}).join('')+teks(4,13,j?'peluang hasil 1':'peluang cincin gagal','font-size="13" class="q"')
  const diam=Math.max(Math.abs(A.da),Math.abs(A.db))<1e-6&&Math.max(Math.abs(A.Ua),Math.abs(A.Ub))<1e-4
  return [hint(`${j?'Titik: data, dengan hasil 0 atau 1.':'Satu titik satu penerbangan. Tinggi 1 berarti sedikitnya satu cincin gagal, tinggi 0 berarti tidak ada. Kalau suhu dan hasilnya sama, titiknya berjajar ke atas dari 1 atau ke bawah dari 0.'} Garis penuh: kurva sekarang.${P?' Putus-putus: kurva satu langkah sebelumnya.':''}`)+svg(312,246,isi,`${j?'Empat titik dengan hasil 0, 0, 1, 1':'Dua puluh tiga penerbangan, 7 dengan cincin gagal'}. Kurva logistik setelah ${k} langkah. Alfa ${kata(A.a,4)}, beta ${kata(A.b,4)}, log-likelihood ${kata(A.l,4)}.`)
    +metrics(['β',bulatkan(A.b,4),`α ${bulatkan(A.a,4)}`],['Langkah berikutnya',Math.abs(A.db)<1e-12?'hampir 0':bulatkan(A.db,4),'perubahan β'],['Galat baku β',bulatkan(A.se,3),`log-likelihood ${bulatkan(A.l,4)}`]),
    `Selisih data dan harapan: jumlahnya ${kecil6(A.Ua)}, dan setelah dikalikan ${j?'x':'suhu'} ${kecil6(A.Ub)}. ${diam?'Keduanya hampir 0 dan β tidak bergerak lagi. Hasil ini boleh disebut taksiran.':j?k<3?'Kurvanya makin curam setiap langkah.':'Log-likelihoodnya mendekati 0 dari bawah, tetapi β tidak mendekati angka mana pun. Hasil ini tidak boleh disebut taksiran.':'Masih ada yang bergerak, jadi komputer belum boleh berhenti.'}`]
}])

// Lima cara memasang garis. Semua calon garis diperiksa satu per satu.
const KUMPUL6=[[[1,6],[2,8],[3,10],[4,12],[5,14]],[[1,6],[2,8],[3,10],[4,42],[5,14]],[[1,6],[2,8],[3,10],[4,12],[20,14]]],BATAS6=[[0,6,0,16],[0,6,0,45],[0,21,0,16]]
const sisa6=(D,a,b)=>D.map(([x,y])=>nol(y-a-b*x)),urut=a=>[...a].sort((x,y)=>x-y)
const dalam6=(D,a,b)=>{const r=sisa6(D,a,b),x=urut(D.map(d=>d[0])),V=[x[0]-1,...x.slice(1).map((v,i)=>(v+x[i])/2),x.at(-1)+1],c=f=>D.reduce((s,[x],i)=>s+(f(x,r[i])?1:0),0);return Math.min(...V.map(v=>Math.min(c((x,e)=>x<v?e>=0:e<=0),c((x,e)=>x<v?e<=0:e>=0))))}
const UKUR6=[(D,a,b)=>sum(sisa6(D,a,b).map(r=>r*r)),(D,a,b)=>sum(sisa6(D,a,b).map(Math.abs)),(D,a,b)=>sum(urut(sisa6(D,a,b)).map((r,i)=>(i-(D.length-1)/2)*r)),(D,a,b)=>urut(sisa6(D,a,b).map(r=>r*r))[(D.length-1)/2],(D,a,b)=>dalam6(D,a,b)]
const calon6=D=>D.flatMap(([x,y],i)=>D.slice(0,i).map(([p,q])=>{const b=(y-q)/(x-p);return [y-b*x,b]}))
const garis6=(D,c)=>{if(c===0){const R=regresi(D);return [R.a,R.b]}
  let L=calon6(D);if(c===2)L=L.map(([,b])=>[urut(D.map(([x,y])=>y-b*x))[(D.length-1)/2],b])
  if(c===3){const h=(D.length+1)/2;L=L.flatMap(([,b])=>{const e=urut(D.map(([x,y])=>y-b*x));return seq(D.length-h+1,i=>[(e[i]+e[i+h-1])/2,b])})}
  const t=c===4?-1:1;return L.reduce((m,g)=>t*UKUR6[c](D,...g)<t*UKUR6[c](D,...m)-1e-9?g:m)}
const CARAN6=['LS','LAD','peringkat','LMS','terdalam'],UKURN6=['Jumlah kuadrat residu','Jumlah selisih mutlak','D dari peringkat','Median kuadrat residu','Kedalaman']
define('kokohLab','12.6',0,'kokoh-lab','Cara mana yang menemukan 4 + 2x?','Pilih kumpulan data dan cara memasang garisnya.',[
  [{d:1,c:0},'Waktu salah, LS','Satu lama 12 menit tertulis 42. Garis LS menjadi 1 + 5x. Tebak dulu, apakah LAD juga ikut tertarik?','Pakai LAD'],
  [{d:1,c:1},'Waktu salah, LAD','LAD tepat di 4 + 2x. Titik yang salah dibiarkan jauh di atas garis.','Sekarang jaraknya yang salah'],
  [{d:2,c:1},'Jarak salah, LAD','Jarak 5 tertulis 20. LAD sekarang melewati titik yang salah itu, dengan kemiringan hanya sepertiga. Titik yang jauh ke samping menarik LAD juga.','Pakai LMS'],
  [{d:2,c:3},'Jarak salah, LMS','Empat titik sepakat, dan LMS mengikuti mereka. Titik yang salah dibiarkan jauh di bawah garis. Tekan “Atur sendiri” dan coba garis terdalam.']
],()=>[pick('d','Kumpulan data',['semua benar','waktu salah','jarak salah'],1)+pick('c','Cara',CARAN6,0),({d,c})=>{
  const D=KUMPUL6[d],[a,b]=garis6(D,c),K=BATAS6[d],{X,Y,sumbu,kisi}=datar(...K,{tx:d===2?[0,5,10,15,20]:[0,1,2,3,4,5,6],ty:d===1?[0,10,20,30,40]:[0,4,8,12,16],lx:'jarak, km',ly:'lama, menit',h:244}),u=UKUR6[c](D,a,b),v=UKUR6[c](D,4,2),sama=Math.abs(a-4)<1e-9&&Math.abs(b-2)<1e-9,salah=[-1,3,4][d],r=nol(D[Math.max(0,salah)][1]-a-b*D[Math.max(0,salah)][0])
  const isi=kisi+gambarRuas(4,2,K,X,Y,ABU)+gambarRuas(a,b,K,X,Y,PENUH)+sumbu+D.map(([x,y],i)=>i===salah?tanda(X(x),Y(y)):titik(X(x),Y(y),true,'var(--accent)',5)).join('')
  return [hint(`Garis penuh: pilihan ${CARAN6[c]}. Putus-putus: 4 + 2x, yang benar.${d?' Lingkaran kuning: titik yang salah ketik.':''} Skala gambar berbeda untuk setiap kumpulan.`)+svg(312,244,isi,`Lima pesanan. Garis ${CARAN6[c]} ${tulisGaris(a,b)}. Garis yang benar 4 + 2x.`)
    +metrics(['Kemiringan',bulatkan(b,3),`yang benar 2`],['Intersep',bulatkan(a,3),'yang benar 4'],[UKURN6[c],bulatkan(u,3),`untuk 4 + 2x: ${bulatkan(v,3)}`]),
    `${sama?d?`Garisnya tepat 4 + 2x. Titik yang salah ${r>0?'di atas':'di bawah'} garis, dengan selisih vertikal ${number(r,2)} menit.`:'Semua titik tepat di garis, jadi kelima cara memberi jawaban yang sama.':`Cara ini lebih menyukai garisnya sendiri daripada 4 + 2x, karena ${c===4?'kedalamannya lebih besar':'ukurannya lebih kecil'}. Selisih vertikal titik yang salah ${kata(r,2)} menit${Math.abs(r)<1?', jadi titik itu justru tampak cocok':''}.`} ${c===4?'Untuk kedalaman, angka yang besar lebih baik.':'Untuk cara ini, angka yang kecil lebih baik.'}`]
}])
init()
