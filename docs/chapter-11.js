'use strict'
// Alat gambar dan angka yang dipakai semua kegiatan Bab 11.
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
// Sampul Bab 11: enam perjalanan di tiga rute. Semua angkanya data buatan yang disusun, tidak ada undian.
labs.rute=root=>{
  root.innerHTML='<div class="kicker"></div><div class="layar"></div><div class="baca"></div><div class="ket" role="status" aria-atomic="true"></div><div class="btns"><button type="button" class="go"></button><button type="button"></button></div>'
  const DATA=[[[2,4],[4,6],[6,8]],[[1,5],[3,7],[5,9]],[[3,7],[3,7],[3,7]]],NAMA=['A','B','C'],[kiri,lain]=$$('button',root)
  let tahap=0,d=0,pilih=-1,tebak=0
  const jk=(D,f)=>sum(D.flatMap((r,i)=>r.map(y=>(y-f(i))**2))),semua=D=>rata(D.flat())
  const X=skala(0,10,34,296),Y=i=>46+i*52
  function gambar(D){
    const g=semua(D),f=i=>tahap?rata(D[i]):g
    return [0,2,4,6,8,10].map(v=>garis(X(v),18,X(v),182,'stroke="var(--line)"')+teks(X(v),198,v,tengah+' font-size="13"')).join('')+teks(165,216,'lama perjalanan, menit',tengah+' font-size="13" class="q"')
      +garis(X(g),18,X(g),182,`stroke="var(--contrast)" stroke-width="${tahap?1.4:2.4}" stroke-dasharray="6 4"`)+teks(X(g),12,tahap?'rata-rata semua: '+number(g):'satu tebakan: '+number(g),tengah+' font-size="13"')
      +D.map((r,i)=>teks(6,Y(i)+5,NAMA[i],'font-size="15" font-weight="650"')+(tahap?kotak(X(f(i))-3,Y(i)-20,6,40,EMAS):'')+r.map((y,j)=>{const q=Y(i)+(j?10:-10),aktif=pilih===i*2+j;return garis(X(y),q,X(f(i)),q,`stroke="var(--contrast)" stroke-width="${aktif?5:2.4}"`)+(aktif?`<circle cx="${X(y).toFixed(1)}" cy="${q}" r="10.5" fill="none" stroke="var(--contrast)" stroke-width="2"/>`:'')+titik(X(y),q,true,'var(--accent)',6)}).join('')).join('')+garis(X(0),182,X(10),182,'stroke="var(--ink)"')
  }
  const BACA=['Satu lingkaran: satu perjalanan. Garis tegak putus-putus: tebakan 5 menit, rata-rata enam perjalanan. Garis mendatar: kesalahannya.','Batang pendek tegak: rata-rata rute itu, yang sekarang menjadi tebakannya. Garis tegak putus-putus: rata-rata enam perjalanan. Garis mendatar: kesalahannya.']
  const satu=(D,p)=>{const i=p>>1,y=D[i][p%2],g=semua(D),m=rata(D[i]),k=(a,b)=>`(${number(a)} − ${number(b)})² = ${number((a-b)**2)} menit²`;return `<b class="sebaris">Rute ${NAMA[i]}, perjalanan ${p%2+1}: ${y} menit.</b> Satu tebakan untuk semua memberi ${k(y,g)}. Tebakan rutenya memberi ${k(y,m)}. Lakukan ini untuk keenam perjalanan, lalu jumlahkan.`}
  const isi=(t,d,p,cocok)=>{const D=DATA[d],a=jk(D,()=>semua(D)),b=jk(D,i=>rata(D[i]))
    return `<div class="duaTebak"><div><small>Satu tebakan untuk semua</small><b>${number(a)} menit²</b></div><div><small>Satu tebakan per rute</small><b>${t?number(b)+' menit²':'?'}</b></div></div><small>${!t?'<b class="sebaris">Ramalkan dulu.</b> Angka kiri adalah jumlah kuadrat kesalahan. Kalau setiap rute ditebak dengan rata-ratanya sendiri, berapa sisanya, kurang dari 11 atau tidak?'
      :p>=0?satu(D,p):[`Ramalanmu ${cocok?'cocok':'belum cocok'}. Dengan tebakan per rute 3, 5, dan 7 menit, sisanya 6 menit². Tadi 22, jadi turunnya 16 menit². Penurunan itu berasal dari jarak antara rata-rata rute.`,
        'Di setiap rute, jarak kedua waktu dari rata-ratanya naik dari 1 ke 2 menit. Rata-rata rutenya tetap 3, 5, dan 7. Sekarang 40 menjadi 24 menit², jadi turunnya tetap 16.',
        'Hanya rata-rata rutenya yang berubah, semuanya menjadi 5 menit. Jarak di dalam rute tetap 2 menit. Tebakan per rute sama dengan satu tebakan. Sisanya sama-sama 24 menit², jadi turunnya 0.'][d]}</small>`}
  function show(){
    const D=DATA[d],a=jk(D,()=>semua(D)),b=jk(D,i=>rata(D[i]))
    $('.kicker',root).innerHTML=`Contoh yang disusun<br>${tahap?['waktu awal','jarak di dalam rute 1 → 2 menit','rata-rata sama, jarak tetap 2'][d]:'3 rute, 2 perjalanan per rute'}`
    $('.layar',root).innerHTML=svg(306,222,gambar(D),`Lama perjalanan dalam menit. ${D.map((r,i)=>`Rute ${NAMA[i]}: ${r.join(' dan ')}${tahap?', rata-rata '+rata(r):''}`).join('. ')}. ${tahap?'Tebakannya rata-rata setiap rute':'Tebakannya 5 untuk semua'}.`)
    $('.baca',root).innerHTML=`<div class="tumpuk">${[tahap,1-tahap].map((t,i)=>`<p${i?' aria-hidden="true"':''}>${BACA[t]}</p>`).join('')}</div>`
    $('.ket',root).innerHTML=`<div class="tumpuk"><div class="tally3">${isi(tahap,d,pilih,(b<a/2)===!tebak)}</div>${[[0,0,-1],[1,0,-1],[1,1,-1],[1,1,0],[1,2,-1]].map(([t,e,p])=>`<div class="tally3" aria-hidden="true">${isi(t,e,p,false)}</div>`).join('')}</div>`
    kiri.textContent=tahap?['Perlebar jarak di dalam rute','Samakan rata-rata rute saja','Mulai lagi'][d]:'Kurang dari 11';lain.textContent=tahap?pilih<0?'Hitung satu titik':pilih<5?'Titik berikutnya':'Kembali ke jumlah':'11 atau lebih';lain.classList.toggle('go',!tahap)
  }
  kiri.onclick=()=>{if(!tahap){tebak=0;tahap=1}else{d=(d+1)%3;if(!d)tahap=0;pilih=-1}show()}
  lain.onclick=()=>{if(!tahap){tebak=1;tahap=1}else pilih=pilih===5?-1:pilih+1;show()}
  show()
}
// Baris ringkas di atas pengatur ditulis learn.js sebagai "nama = nilai". Kalau nilainya hampiran atau batas, tanda samanya dibuang.
const rapikanStatus=new MutationObserver(M=>{for(const e of new Set(M.map(m=>m.target.nodeType===1?m.target:m.target.parentElement))){if(!e?.classList.contains('peek'))continue;const a=e.textContent,b=a.replace(/ = ([≈<>])/g,' $1');if(a!==b)e.textContent=b}})
if($('main'))rapikanStatus.observe($('main'),{childList:true,subtree:true})
// §11.1. Tidak ada undian. Data delapan siswa disusun untuk halaman ini.
const SISWA=[[1,54],[1,62],[2,58],[2,66],[3,68],[3,76],[4,84],[4,92]]
define('tigaTebakLab','11.1',0,'tiga-tebakan-lab','Satu angka, garis, atau rata-rata kelompok?','Pilih cara menebak, lalu geser jam belajar yang ditanyakan.',[
  [{c:0,x:2.5},'Satu angka untuk semua','Semua siswa ditebak 70, rata-rata delapan nilainya. Jumlah kuadrat kesalahannya 1.200. Tebak dulu, kalau kita boleh memakai garis miring, berapa yang tersisa?','Tarik garis'],
  [{c:1,x:2.5},'Satu garis','Garisnya 45 + 10x. Sisanya tinggal 200. Untuk siswa yang belajar 2,5 jam, garis memberi tebakan 70.','Pakai rata-rata kelompok'],
  [{c:2,x:2.5},'Rata-rata setiap kelompok','Sisanya 128, lebih kecil lagi. Untuk itu kita menaksir empat angka dari delapan siswa. Untuk 2,5 jam tidak ada kelompoknya, jadi tidak ada tebakan.','Pakai garis untuk 5 jam'],
  [{c:1,x:5},'Garis di luar data','Kita kembali ke garis, karena kelompok 5 jam belum pernah diamati. Garis memberi 95. Tidak ada siswa yang belajar selama itu, jadi kita tidak bisa memeriksa apakah garisnya masih lurus di sana. Tekan “Atur sendiri” untuk mencoba jam lain.']
],()=>[pick('c','Cara menebak',['satu angka','garis','rata-rata kelompok'],0)+range('x','Jam belajar yang ditanyakan',0,5,2.5,' jam',.5),({c,x})=>{
  const g=rata(SISWA.map(s=>s[1])),K={};for(const [a,b] of SISWA)(K[a]??=[]).push(b)
  const f=[()=>g,t=>45+10*t,t=>K[t]?rata(K[t]):null][c],S=sum(SISWA.map(([a,b])=>(b-f(a))**2)),t=f(x),luar=x<1||x>4
  const D=datar(0,5,40,100,{tx:[0,1,2,3,4,5],ty:[40,60,80,100],lx:'jam belajar',ly:'nilai latihan',h:236}),{X,Y}=D
  const isi=D.sumbu+(c<2?garis(X(c?0:0),Y(f(0)),X(5),Y(f(5)),'stroke="var(--contrast)" stroke-width="2.6"'):[1,2,3,4].map(v=>garis(X(v-.3),Y(f(v)),X(v+.3),Y(f(v)),'stroke="var(--contrast)" stroke-width="3.4"')).join(''))
    +SISWA.map(([a,b])=>garis(X(a),Y(b),X(a),Y(f(a)),'stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="3 3"')+titik(X(a),Y(b))).join('')+garis(X(x),D.d,X(x),24,'stroke="var(--muted)" stroke-dasharray="2 4"')+(t===null?'':tanda(X(x),Y(t)))
  const nama=['satu angka','garis','rata-rata kelompok'][c]
  return [hint('Titik: nilai siswa. Garis tebal: tebakannya. Garis putus-putus pendek: kesalahan setiap siswa. '+(t===null?'Garis tegak tipis: jam yang ditanyakan, tanpa tebakan.':'Lingkaran besar: tebakan untuk jam yang ditanyakan.'))+svg(312,236,isi,`Delapan nilai latihan menurut jam belajar. Tebakan dengan ${nama} menyisakan jumlah kuadrat ${number(S)}. ${t===null?`Tidak ada tebakan untuk ${number(x)} jam`:`Tebakan untuk ${number(x)} jam adalah ${number(t)}`}.`)
    +metrics(['Jumlah kuadrat kesalahan',number(S),'poin²'],['Angka yang ditaksir',String([1,2,4][c]),['rata-rata semua','tinggi dan kemiringan','satu untuk tiap kelompok'][c]],[`Tebakan untuk ${number(x)} jam`,t===null?'tidak ada':number(t),t===null?'tidak ada kelompoknya':'poin']),
    `${['Satu angka tidak memakai jam belajar sama sekali.','Garis memakai jam belajar sebagai angka, jadi ia bisa menebak di antara jam yang tercatat.','Setiap kelompok hanya memakai dua siswanya sendiri.'][c]} ${t===null?`Tidak ada siswa dengan ${number(x)} jam, jadi cara ini tidak punya jawaban.`:luar?c===0?'Tebakannya sama juga di luar 1 sampai 4 jam, tetapi di sana tidak ada data untuk memeriksanya.':`Jam ${number(x)} ada di luar data, yang berisi 1 sampai 4 jam. Tebakan di sana bergantung pada anggapan bahwa garisnya tetap lurus.`:`Tebakannya untuk ${number(x)} jam adalah ${number(t)} poin.`}`]
}])

define('rataSatuLab','11.1',0,'rata-atau-satu-lab','Seberapa dekat ke rata-rata yang sebenarnya?','Geser banyaknya siswa yang dirata-ratakan.',[
  [{n:1},'Satu siswa','Dengan satu siswa, rata-ratanya adalah nilai siswa itu sendiri. Kedua kurvanya berimpit, dan peluangnya sama, sekitar 0,383. Tebak dulu, berapa siswa yang dibutuhkan supaya peluangnya lewat 0,9?','Pakai 4 siswa'],
  [{n:4},'Rata-rata 4 siswa','Simpangan baku rata-ratanya turun dari 8 ke 4 poin. Peluangnya naik ke sekitar 0,683. Peluang untuk satu siswa baru tidak berubah.','Pakai 10 siswa'],
  [{n:10},'Rata-rata 10 siswa','Peluangnya sekitar 0,886, masih di bawah 0,9. Kurva satu siswa selebar tadi.','Tambah satu siswa'],
  [{n:11},'Rata-rata 11 siswa','Peluangnya sekitar 0,903. Jadi sedikitnya 11 siswa, karena 10 belum cukup dan peluangnya terus naik bersama banyaknya siswa. Tekan “Atur sendiri” untuk mencoba yang lain.']
],()=>[range('n','Siswa yang dirata-ratakan',1,50,1,' siswa',1),({n})=>{
  const s=8/Math.sqrt(n),f=x=>gauss((x-70)/s)/s,g=x=>gauss((x-70)/8)/8,m=rapih(f(70)*1.02),{X,Y,latar,sumbu}=bidang(46,94,m,{tx:[50,60,70,80,90],ty:[0,m/2,m],lab:'nilai, poin',h:230,kiri:46,puncak:34})
  const isi=kotak(X(66),34,X(74)-X(66),Y(0)-34,'fill="var(--selected)"')+latar+kurva(g,X,Y,46,94,PUTUS,160)+kurva(f,X,Y,46,94,'stroke="var(--accent)" stroke-width="3"',400)+sumbu+teks(4,13,'kepadatan','font-size="13" class="q"')
  return [hint('Garis penuh: rata-rata siswa yang kamu pilih. Garis putus-putus: nilai satu siswa baru. Daerah berwarna: paling jauh 4 poin dari 70. Gambar berhenti di 46 dan 94. Kurvanya masih berlanjut, jadi kedua ekornya tidak terlihat.')+svg(312,230,isi,`Kepadatan rata-rata ${n} siswa dan kepadatan satu siswa. Peluang rata-ratanya paling jauh 4 poin dari 70 ${lisan(pusat(.5*Math.sqrt(n)),2*ekorZ(.5*Math.sqrt(n)))}. Untuk satu siswa ${lisan(pusat(.5))}.`)
    +metrics([`Rata-rata ${n} siswa`,pasti(pusat(.5*Math.sqrt(n)),2*ekorZ(.5*Math.sqrt(n))),'peluang paling jauh 4 poin'],['Satu siswa baru',pasti(pusat(.5),2*ekorZ(.5)),'peluang paling jauh 4 poin'],['Simpangan baku rata-rata',bulatkan(s,2),'poin'],['Menebak siswa baru dengan rata-rata ini',bulatkan(8*Math.sqrt(1+1/n),2),'simpangan baku kesalahannya, poin']),
    n===1?'Rata-rata satu nilai sama dengan nilainya sendiri, jadi belum ada yang menjadi lebih teliti. Peluangnya belum lewat 0,9.':`Simpangan baku rata-ratanya 8 dibagi akar ${n}, yaitu ${kata(s,2)} poin. Peluangnya ${n>10?'sudah':'belum'} lewat 0,9. Siswa berikutnya tetap punya simpangan baku 8 poin.`]
}])
// §11.2 bagian 1 dan 2.
const IKAN=[[28,23,14,27],[33,36,34,29,31,34],[18,21,20,22,24],[11,14,11,16]],NIKAN=['Racun 1','Racun 2','Racun 3','Kontrol']
const plus=(x,d=2)=>(x>0?'+':'')+number(x,d)
define('geserLab','11.2',0,'geser-lab','Mengganti rata-rata acuan tanpa mengubah rata-rata kelompok','Geser μ. Rata-rata ketiga kelompok tetap 8, 11, dan 17.',[
  [{m:10},'Acuan 10','Efek ketiga kelompok −2, 1, dan 7. Jumlahnya 6. Tebak dulu, apa yang berubah kalau μ dinaikkan ke 12?','Naikkan μ ke 12'],
  [{m:12},'Jumlah efek nol','Setiap efek turun 2, menjadi −4, −1, dan 5. Rata-rata kelompoknya tetap. Di sini jumlah efeknya 0. Nilai μ sama dengan rata-rata 8, 11, dan 17.','Turunkan μ ke 11'],
  [{m:11},'Jumlah berbobot nol','Efeknya sekarang −3, 0, dan 6. Kalau setiap efek dikali ukuran kelompoknya, jumlahnya 2(−3) + 3(0) + 1(6) = 0. Dua kesepakatan, dua nilai μ. Tekan “Atur sendiri” untuk mencoba μ yang lain.']
],()=>[range('m','μ, rata-rata acuan',5,20,10,'',1),({m})=>{
  const T=[8,11,17],N=[2,3,1],t=T.map(v=>v-m),X=i=>75+i*75,Y=skala(0,20,182,14)
  const isi=[0,5,10,15,20].map(v=>garis(36,Y(v),262,Y(v),'stroke="var(--line)"')+teks(30,Y(v)+4.5,v,kanan+' font-size="13"')).join('')+T.map((v,i)=>garis(X(i),Y(m),X(i),Y(v),'stroke="var(--contrast)" stroke-width="5"')+garis(X(i)-20,Y(v),X(i)+20,Y(v),'stroke="var(--accent)" stroke-width="4"')+teks(X(i),236,'τ'+bawah(i+1)+' = '+plus(t[i]),tengah+' font-size="13" font-weight="650"')+teks(X(i),202,`kelompok ${i+1}`,tengah+' font-size="12"')+teks(X(i),218,`${N[i]} data`,tengah+' font-size="12" class="q"')).join('')+garis(36,Y(m),262,Y(m),'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="6 4"')+teks(267,Y(m)+4.5,'μ = '+m,'font-size="13"')
  const s=sum(t),w=sum(t.map((v,i)=>v*N[i]))
  return [hint('Garis mendatar pendek: rata-rata populasi kelompok. Garis putus-putus: μ. Batang tegak: efek τ setiap kelompok, dengan nilainya di bawah gambar.')+svg(312,244,isi,`Rata-rata kelompok 8, 11, dan 17. Dengan μ ${m}, efeknya ${t.map(v=>plus(v)).join(', ')}.`)
    +metrics(['Jumlah efek',plus(s),'τ₁ + τ₂ + τ₃'],['Jumlah berbobot',plus(w),'2τ₁ + 3τ₂ + 1τ₃'],['Selisih τ₃ − τ₁','9','sama untuk setiap μ']),
    `${s===0?'Nilai μ ini memenuhi syarat jumlah efek 0.':w===0?'Nilai μ ini memenuhi syarat jumlah berbobot 0.':'Nilai μ ini tidak memenuhi kedua syarat jumlah 0, tetapi rata-rata kelompoknya tetap benar.'} Dari data saja, nilai μ tidak bisa ditentukan.`]
}])

// Batas F(2, 15) untuk ekor 5% ditulis tertutup: P(F > f) = (1 + 2f/15)^(−7,5) untuk derajat bebas pembilang 2.
const BATAS215=7.5*(.05**(-1/7.5)-1),SDEV=[[1,1,1],[1,1,1],[3,1,1],[1,1,3]],UKUR=[[6,6,6],[3,5,10]]
// Peluang menolak yang tepat untuk galat normal, dari integral Imhof. Untuk galat eksponensial tidak dihitung.
const TOLAKF=[[.05,.05],null,[.08278,.22958],[.08278,.01307]]
const undiF=(g,u,k)=>{const r=acak(1121,1000*(2*g+u)+k),F=[];for(let q=0;q<2000;q++){const D=UKUR[u].map((n,i)=>seq(n,()=>g===1?-Math.log(r())-1:SDEV[g][i]*normalAcak(r))),m=D.map(rata),a=sum(D.flat())/18,B=sum(m.map((v,i)=>UKUR[u][i]*(v-a)**2)),W=sum(D.flatMap((d,i)=>d.map(x=>(x-m[i])**2)));F.push(B/2/(W/15))}return F}
define('asumsiLab','11.2',0,'asumsi-lab','Seberapa sering uji F salah menolak?','Semua rata-rata populasinya sama. Ganti bentuk galat dan ukuran kelompoknya.',[
  [{g:0,u:0},'Semua asumsi dipenuhi','Setiap percobaan berisi 18 pengamatan seluruhnya, 6 di setiap kelompok. Komputer membuat 2.000 percobaan. Peluang menolaknya tepat 5%, jadi rata-ratanya 100 dari 2.000. Tebak dulu, apa yang terjadi kalau simpangan baku kelompok 1 tiga kali yang lain?','Ragam berbeda'],
  [{g:2,u:0},'Ragam berbeda, ukuran sama','Simpangan baku kelompok 1 sekarang 3, yang lain 1. Jadi ragamnya 9 kali. Setiap kelompok punya 6 data. Bandingkan bagian yang ditolak dengan 5%.','Ukuran tak sama'],
  [{g:2,u:1},'Kelompok kecil yang paling beragam','Seluruhnya tetap 18, tetapi ukurannya 3, 5, dan 10. Kelompok yang simpangan bakunya 3 hanya punya 3 data. Ragam gabungan lebih banyak ditentukan kelompok besar yang ragamnya kecil, jadi ia terlalu kecil untuk kelompok 1.','Balik kelompoknya'],
  [{g:3,u:1},'Kelompok besar yang paling beragam','Sekarang kelompok dengan 10 data yang simpangan bakunya 3. Ragam gabungannya terlalu besar, jadi uji ini lebih jarang menolak. Tekan “Atur sendiri” untuk mencoba galat yang miring.']
],()=>{let k=0,dulu=-1;return [pick('g','Bentuk galat',['normal, ragam sama','eksponensial, ragam sama','normal, simpangan baku 3, 1, 1','normal, simpangan baku 1, 1, 3'],0)+pick('u','Ukuran kelompok',['6, 6, 6','3, 5, 10'],0)+undi('Undi 2.000 percobaan lain'),({g,u},aksi)=>{
  if(2*g+u!==dulu)k=0;dulu=2*g+u
  if(aksi==='undi')k++
  const F=undiF(g,u,k),t=F.filter(f=>f>BATAS215).length,L=BATAS215/15,U=33*L,[c,luar]=kelas(F,0,U,33),p=t/2000,sb=100*Math.sqrt(p*(1-p)/2000),M=Math.max(2,Math.ceil(2*Math.max(...c)/2000/L)/2),{X,Y,latar,sumbu}=bidang(0,U,M,{tx:[0,2,4,6,8],ty:[0,M/2,M],lab:'nilai F',h:232,puncak:34})
  const isi=latar+c.map((n,i)=>n?kotak(X(i*L),Y(n/2000/L),X(L)-X(0),Y(0)-Y(n/2000/L),i>=15?EMAS:UNGU):'').join('')+kurva(fPdf(2,15),X,Y,0,U,PUTUS)+putus(X(BATAS215),34,Y(0))+teks(X(BATAS215)+5,46,'batas ≈ 3,68','font-size="13"')+sumbu+teks(4,13,'kepadatan','font-size="13" class="q"')
  return [hint('Luas setiap batang: banyaknya nilai F di situ dibagi 2.000. Kurva putus-putus: sebaran F kalau semua asumsi dipenuhi. Tepat mulai dari garis batas ke kanan, H₀ ditolak.')+svg(312,232,isi,`Histogram 2.000 nilai F. ${t} di antaranya lebih besar dari batas. ${luar} nilai di sebelah kanan gambar tidak terlihat.`)
    +metrics(['Ditolak',number(t),'dari 2.000 percobaan'],['Bagiannya',number(t/20,2)+'%','di putaran ini'],['Peluang menolaknya',TOLAKF[g]?(g?'≈ ':'')+number(100*TOLAKF[g][u],2)+'%':'tidak dihitung',g?'sasarannya 5%':'sama dengan sasarannya']),
    `${['Semua asumsi dipenuhi, jadi peluang menolaknya tepat 5%.','Galatnya eksponensial dengan rata-rata 1, lalu dikurangi 1. Rata-ratanya jadi 0, ragamnya 1, dan bentuknya miring ke kanan. Peluangnya tidak kita hitung, jadi yang ada hanya hasil simulasi.','Simpangan baku kelompok 1 adalah 3, kelompok lain 1.','Simpangan baku kelompok 3 adalah 3, kelompok lain 1.'][g]} Setiap percobaan berisi 18 pengamatan seluruhnya, ${u?'3, 5, dan 10':'6, 6, dan 6'} di ketiga kelompok. Bagian yang ditolak berubah dari putaran ke putaran. Simpangan bakunya untuk 2.000 percobaan kira-kira ${number(sb,2)} poin persen, ditaksir dari putaran ini. ${luar?`Ada ${luar} nilai F di sebelah kanan gambar, yaitu sekitar 8,1 atau lebih. Semuanya ikut dihitung sebagai ditolak.`:''} Ini putaran ke-${k+1}.`]
}]})

define('kontrasLab','11.2',0,'kontras-lab','Kapan sebuah kombinasi menjadi kontras?','Atur empat koefisien, lalu naikkan semua rata-rata bersama-sama.',[
  [{a:1,b:-1,c:0,d:0,s:0},'Racun 1 dikurangi Racun 2','Koefisiennya 1, −1, 0, dan 0. Jumlahnya 0, jadi ini kontras. Hasilnya 23 − 32,83, sekitar −9,83. Tebak dulu, berapa hasilnya kalau semua rata-rata naik 10?','Naikkan semua 10'],
  [{a:1,b:-1,c:0,d:0,s:10},'Semua rata-rata naik 10','Hasilnya tetap sekitar −9,83. Tambahan 10 di Racun 1 dihapus oleh pengurangan 10 di Racun 2.','Ganti −1 menjadi 1'],
  [{a:1,b:1,c:0,d:0,s:10},'Jumlah, bukan selisih','Koefisiennya 1, 1, 0, dan 0. Jumlahnya 2. Kenaikan bersama 10 menambah hasilnya 20, jadi ini bukan kontras.','Bandingkan dengan rata-rata dua racun'],
  [{a:1,b:-.5,c:-.5,d:0,s:10},'Racun 1 dan rata-rata dua racun lain','Koefisiennya 1, −½, −½, dan 0. Jumlahnya 0 lagi. Hasilnya sekitar −3,92, berapa pun kenaikan bersamanya. Tekan “Atur sendiri” untuk menyusun perbandinganmu.']
],()=>[['a','b','c','d'].map((n,i)=>range(n,'Koefisien '+NIKAN[i],-2,2,[1,-1,0,0][i],'',.5)).join('')+range('s','Semua rata-rata naik',0,10,0,' satuan',1),v=>{
  const a=[v.a,v.b,v.c,v.d],m=IKAN.map(rata),K=m.map((x,i)=>a[i]*(x+v.s)),j=nol(sum(a)),h=nol(sum(K)),h0=nol(sum(m.map((x,i)=>a[i]*x))),nolSemua=a.every(x=>x===0)
  const X=skala(-90,90,70,304),Y=i=>34+i*34
  const isi=[-80,-40,0,40,80].map(t=>garis(X(t),14,X(t),154,'stroke="var(--line)"')+teks(X(t),170,number(t),tengah+' font-size="13"')).join('')+K.map((k,i)=>teks(4,Y(i)-3,NIKAN[i],'font-size="13"')+teks(4,Y(i)+12,'× '+number(a[i],1),'font-size="13" class="q"')+kotak(Math.min(X(0),X(k)),Y(i)-9,Math.abs(X(k)-X(0)),18,k>0?UNGU:EMAS)).join('')+garis(X(0),14,X(0),154,'stroke="var(--ink)"')+teks(187,188,'koefisien × rata-rata sampel',tengah+' font-size="13" class="q"')
  return [hint('Batang ke kanan menambah hasil. Batang ke kiri mengurangi hasil. Hasil kombinasi adalah jumlah keempatnya.')+svg(312,196,isi,`Koefisien ${a.map(x=>number(x,1)).join(', ')}. Jumlah koefisien ${number(j,1)}. Hasilnya ${kata(h)}.`)
    +metrics(['Jumlah koefisien',number(j,1),j===0?'kontras':'bukan kontras'],['Hasil sekarang',bulatkan(h),'satuan kerusakan'],['Tanpa kenaikan bersama',bulatkan(h0),'satuan kerusakan']),
    nolSemua?'Semua koefisien nol. Jumlahnya memang 0, tetapi hasilnya selalu 0 dan tidak membandingkan apa pun.':j===0?'Jumlah koefisiennya 0, jadi kenaikan bersama tidak mengubah hasil.':`Jumlah koefisiennya ${number(j,1)}. Setiap kenaikan bersama 1 satuan mengubah hasil sebesar ${number(j,1)}.`]
}])
// §11.2 bagian 3 dan 4.
// Kuantil t dua sisi: P(|T| > t) = al.
const kuantilT=(v,al)=>{let a=0,b=1;while(ekorT(v,b)>al)b*=2;for(let i=0;i<90;i++){const c=(a+b)/2;if(ekorT(v,c)>al)a=c;else b=c}return (a+b)/2}
// Kuantil F ekor atas: P(F > f) = al.
const kuantilF=(p,q,al)=>{let a=0,b=1;while(fCdf(p,q,b)[1]>al)b*=2;for(let i=0;i<90;i++){const c=(a+b)/2;if(fCdf(p,q,c)[1]>al)a=c;else b=c}return (a+b)/2}
const MIKAN=IKAN.map(rata),UIKAN=IKAN.map(a=>a.length),SSWIKAN=sum(IKAN.flatMap((a,i)=>a.map(x=>(x-MIKAN[i])**2))),S2IKAN=SSWIKAN/15
const KONTRAS=[['Racun 1 − Racun 2',[1,-1,0,0]],['Racun 1 − Racun 3',[1,0,-1,0]],['Racun 1 − Kontrol',[1,0,0,-1]],['Racun 2 − Racun 3',[0,1,-1,0]],['Racun 2 − Kontrol',[0,1,0,-1]],['Racun 3 − Kontrol',[0,0,1,-1]],['Racun 1 − rata-rata Racun 2 dan 3',[1,-.5,-.5,0]],['rata-rata tiga racun − Kontrol',[1/3,1/3,1/3,-1]]]
const nilaiKontras=a=>({d:sum(a.map((x,i)=>x*MIKAN[i])),se:Math.sqrt(S2IKAN*sum(a.map((x,i)=>x*x/UIKAN[i])))})
// Nilai p di dalam kalimat dan kotak angka: nilai kecil tetap tampil dengan pangkat sepuluh.
define('satuKontrasLab','11.2',0,'satu-kontras-lab','Satu perbandingan untuk data ikan','Pilih perbandingan dan tingkat kepercayaannya.',[
  [{j:0,t:1},'Racun 1 dan Racun 2','Selisih rata-ratanya sekitar −9,83. Selang 95% tidak memuat 0, jadi pada taraf 5% kita menolak bahwa kedua rata-rata populasinya sama. Tebak dulu, apakah Racun 1 juga berbeda dari rata-rata Racun 2 dan 3?','Ganti perbandingannya'],
  [{j:6,t:1},'Racun 1 dan rata-rata dua racun lain','Selisihnya sekitar −3,92 dengan galat baku 2,08. Nol ada di dalam selang, jadi kita tidak menolak pada taraf 5%.','Turunkan ke 90%'],
  [{j:6,t:0},'Selang 90%','Taksirannya sama, tetapi selangnya lebih pendek dan nol sekarang di luar. Jadi pada taraf 10% kita menolak. Tingkat kepercayaan perlu dipilih sebelum melihat hasilnya. Tekan “Atur sendiri” untuk perbandingan lain.']
],()=>[pick('j','Perbandingan',KONTRAS.map(k=>k[0]),0)+pick('t','Tingkat kepercayaan',['90%','95%','99%'],1),({j,t})=>{
  const [nama,a]=KONTRAS[j],{d,se}=nilaiKontras(a),al=[.1,.05,.01][t],q=kuantilT(15,al),lo=d-q*se,hi=d+q*se,T=d/se,p=ekorT(15,Math.abs(T)),masuk=lo<=0&&hi>=0,X=skala(-20,30,20,296)
  const isi=[-20,-10,0,10,20,30].map(v=>garis(X(v),18,X(v),84,`stroke="var(--${v?'line':'ink'})"`+(v?'':' stroke-width="1.6"'))+teks(X(v),102,v<0?number(v):v,tengah+' font-size="13"')).join('')+garis(X(lo),50,X(hi),50,'stroke="var(--accent)" stroke-width="5"')+[lo,hi].map(v=>garis(X(v),40,X(v),60,'stroke="var(--accent)" stroke-width="2.5"')).join('')+tanda(X(d),50)+teks(158,120,'selisih rata-rata, satuan kerusakan',tengah+' font-size="13" class="q"')
  return [hint('Lingkaran: selisih di sampel. Garis tebal: selang kepercayaannya. Garis tegak tebal: selisih 0.')+svg(312,128,isi,`${nama}. Taksiran ${kata(d)}, selang ${90+[0,5,9][t]}% dari ${kata(lo)} sampai ${kata(hi)}.`)
    +metrics(['Selang',`≈ ${number(lo,2)} sampai ${number(hi,2)}`,`tingkat kepercayaan ${[90,95,99][t]}%`],['Statistik t',bulatkan(T,3),`batasnya ${kata(q,3)}`],['Nilai p dua sisi',bulatTepat(p),'15 derajat bebas']),
    `Galat bakunya ${kata(se,3)}. ${masuk?`Nol ada di dalam selang, jadi pada taraf ${[10,5,1][t]}% kita tidak menolak bahwa selisihnya 0.`:`Nol ada di luar selang, jadi pada taraf ${[10,5,1][t]}% kita menolak bahwa selisihnya 0.`} Jaminan ini untuk satu perbandingan yang ditetapkan lebih dulu.`]
}])

// Tiga rute, dua perjalanan, setiap waktu berjarak 1 dari rata-rata rutenya. MSW = 6/3 = 2, derajat bebas 2 dan 3.
const BT3=kuantilT(3,.05)**2,BF23=2*kuantilF(2,3,.05)
define('sudutLab','11.2',0,'sudut-lab','Putar kontrasnya sampai paling besar','Putar arah kontrasnya, lalu ubah rata-rata rute B.',[
  [{f:90,m:5},'Arah yang tidak melihat perbedaan','Rata-rata rute A, B, dan C adalah 2, 5, dan 8 menit. Kontras ½, −1, ½ membandingkan rute B dengan rata-rata A dan C. Keduanya 5, jadi T² = 0. Tebak dulu, arah mana yang memberi T² terbesar?','Bandingkan A dan C'],
  [{f:0,m:5},'Arah yang terbesar','Kontras 1, 0, −1 memberi T² = 18. Itu juga nilai terbesar di semua arah. Untuk satu kontras yang dipilih sebelum melihat data, batasnya sekitar 10,13. Tetapi kita mencari di semua arah, jadi batasnya sekitar 19,1. Nilai terbesar 18 belum melewatinya.','Turunkan rute B ke 2'],
  [{f:0,m:2},'Puncaknya pindah','Rata-rata A dan B sekarang sama-sama 2. Di arah A lawan C, T² tetap 18. Tetapi nilai terbesar di semua arah sudah 24, dan itu melewati 19,1. Letaknya di arah lain.','Putar ke puncak'],
  [{f:150,m:2},'Rute C lawan dua rute lain','Kontras −½, −½, 1 memberi T² = 24, nilai terbesar di semua arah. Itu lebih dari 19,1, jadi uji F menolak bahwa ketiga rata-rata populasinya sama. Ini tidak berarti setiap pasangan berbeda. Rata-rata sampel A dan B malah sama. Tekan “Atur sendiri” untuk rata-rata lain.']
],()=>[range('f','Arah kontras',0,175,90,'°',5)+range('m','Rata-rata rute B',2,10,5,' menit',1),({f,m})=>{
  const M=[2,m,8],arah=g=>{const c=Math.cos(g*Math.PI/180)/Math.SQRT2,s=Math.sin(g*Math.PI/180)/Math.sqrt(6);return [c+s,-2*s,s-c]},T=g=>{const a=arah(g);return nol(sum(a.map((x,i)=>x*M[i])))**2/sum(a.map(x=>x*x))},bisa=Math.max(...seq(36,i=>T(5*i)))
  const a=arah(f),b=Math.max(...a.map(Math.abs)),r=rata(M),maks=sum(M.map(x=>(x-r)**2)),t=T(f),{X,Y,sumbu}=datar(0,180,0,40,{tx:[0,45,90,135,180],ty:[0,10,20,30,40],lx:'arah kontras, derajat',ly:'T²',h:236,ujung:214})
  const isi=sumbu+garis(X(0),Y(BT3),X(180),Y(BT3),'stroke="var(--muted)" stroke-width="1.8" stroke-dasharray="3 3"')+garis(X(0),Y(BF23),X(180),Y(BF23),PUTUS)+kurva(T,X,Y,0,180)+garis(X(f),Y(0),X(f),Y(t),'stroke="var(--contrast)" stroke-width="1.6"')+tanda(X(f),Y(t))+[[BT3,'satu kontras'],[BF23,'semua kontras']].map(([v,n])=>teks(219,Y(v)-2,number(v,2),'font-size="13"')+teks(219,Y(v)+12,n,'font-size="12" class="q"')).join('')
  const c=a.map(x=>nol(x/b)),puncak=maks-t<1e-9,bulat=c.some(x=>Math.abs(x-+x.toFixed(2))>1e-9)
  return [hint('Kurva: T² untuk setiap arah. Lingkaran: arah yang kamu pilih. Garis titik-titik: batas 5% untuk satu kontras. Garis putus-putus: batas 5% untuk semua kontras.')+svg(312,236,isi,`T kuadrat menurut arah kontras. Di ${f} derajat nilainya ${kata(t)}. Nilai terbesarnya ${kata(maks)}.`)
    +metrics(['Koefisien A, B, C',c.map(x=>number(x,2)).join(' ; '),'nilai mutlak terbesarnya dibuat 1'],['T² di arah ini',bulatkan(t),puncak?'tepat di puncak':'di bawah puncak'],['Terbesar di semua arah',bulatkan(maks),'SSB ÷ MSW, batas ≈ 19,1']),
    `Rata-rata rutenya 2, ${m}, dan 8 menit. Ragam gabungannya (MSW) 2. ${puncak?`Arah pilihanmu tepat di puncak, dengan nilai T² ${kata(maks)}.`:`Di arah pilihanmu nilai T² ${kata(t)}. Nilai terbesar di semua arah ${kata(maks)}.${maks-bisa<1e-9?'':` Penggeser melangkah 5°, jadi yang bisa dipilih paling besar ${kata(bisa)}.`}`}${bulat?' Koefisien di layar dibulatkan. T² dihitung dari nilai lengkapnya.':''} ${maks>BF23?'Nilai terbesar itu melewati 19,1, batas untuk pencarian di semua arah. Jadi uji F menolak bahwa ketiga rata-rata populasinya sama. Pasangan mana yang berbeda belum terjawab.':maks>BT3?'Nilai terbesar itu hanya melewati batas untuk satu kontras. Karena arahnya dicari dari data, batas yang dipakai 19,1, dan uji F tidak menolak.':'Nilai terbesar itu tidak melewati batas mana pun.'}`]
}])

const KCARI=[2,3,4,6,10]
const undiCari=(j,k)=>{const r=acak(1122,1000*j+k),g=KCARI[j],o=[];for(let q=0;q<2000;q++){const D=seq(g,()=>seq(5,()=>normalAcak(r))),m=D.map(rata),a=rata(m),W=sum(D.flatMap((d,i)=>d.map(x=>(x-m[i])**2)))/(4*g);o.push([Math.abs(m[0]-m[1])/Math.sqrt(W*.4),Math.sqrt(5*sum(m.map(x=>(x-a)**2))/W)])}return o}
define('cariLab','11.2',0,'cari-lab','Kontras yang ditetapkan dan kontras yang dicari','Ganti banyaknya kelompok, lalu bandingkan seberapa sering masing-masing melewati batas 5%.',[
  [{j:0},'Dua kelompok','Hanya ada satu perbandingan, jadi tidak ada yang bisa dicari. Kedua caranya selalu memberi hasil yang sama. Tebak dulu, apa yang terjadi dengan empat kelompok?','Pakai 4 kelompok'],
  [{j:2},'Empat kelompok','Peluang salah untuk kontras yang ditetapkan tetap 5%. Untuk kontras yang dicari, peluang melewati batas yang sama sekitar 25%. Hasil satu putaran bisa sedikit di atas atau di bawahnya.','Pakai 10 kelompok'],
  [{j:4},'Sepuluh kelompok','Peluangnya sekarang sekitar 90%, padahal semua rata-rata populasinya sama. Tekan “Atur sendiri” untuk mengundi lagi.']
],()=>{let k=0,dulu=-1;return [pick('j','Banyaknya kelompok',KCARI.map(String),0)+undi('Undi 2.000 percobaan lain'),({j},aksi)=>{
  if(j!==dulu)k=0;dulu=j
  if(aksi==='undi')k++
  const g=KCARI[j],v=4*g,t=kuantilT(v,.05),O=undiCari(j,k),n1=O.filter(o=>o[0]>t).length,n2=O.filter(o=>o[1]>t).length,L=t/8,n=Math.ceil(7/L),U=n*L,[c,luar]=kelas(O.map(o=>o[1]),0,U,n),M=Math.max(1,Math.ceil(2*Math.max(...c)/2000/L)/2),pj=fCdf(g-1,v,t*t/(g-1))
  const {X,Y,latar,sumbu}=bidang(0,U,M,{tx:[0,2,4,6],ty:[0,M/2,M],lab:'statistik kontras, tanpa tanda',h:232,puncak:34})
  const isi=latar+c.map((q,i)=>q?kotak(X(i*L),Y(q/2000/L),X(L)-X(0),Y(0)-Y(q/2000/L),i>=8?EMAS:UNGU):'').join('')+kurva(x=>2*tPdf(v)(x),X,Y,0,U,PUTUS)+putus(X(t),34,Y(0))+teks(X(t)+5,46,`batas ≈ ${number(t,2)}`,'font-size="13"')+sumbu+teks(4,13,'kepadatan','font-size="13" class="q"')
  return [hint('Histogram: statistik terbesar di antara semua kontras, dari 2.000 percobaan. Kurva putus-putus: sebaran statistik untuk satu kontras yang ditetapkan dulu.')+svg(312,232,isi,`Histogram statistik kontras terbesar untuk ${g} kelompok. ${n2} dari 2.000 melewati batas. Untuk kontras yang ditetapkan, ${n1} dari 2.000.`)
    +metrics(['Ditetapkan dulu',number(n1/20,2)+'%',`${number(n1)} dari 2.000, peluangnya 5%`],['Dicari dari data',number(n2/20,2)+'%',`${number(n2)} dari 2.000`],['Peluang untuk yang dicari',g===2?'5%':'≈ '+number(100*pj[1],2)+'%','dihitung dari sebaran F']),
    `Ada ${g} kelompok dengan masing-masing 5 pengamatan, jadi ${v} derajat bebas. ${g===2?'Satu-satunya perbandingan adalah selisih kelompok 1 dan 2. Mengalikannya dengan angka lain selain nol tidak mengubah statistik mutlaknya, jadi kedua cara sama.':'Yang ditetapkan dulu adalah selisih kelompok 1 dan 2. Kedua cara memakai data dan batas yang sama. Yang berbeda hanya cara memilih kontrasnya.'} Batasnya berganti kalau banyaknya kelompok berganti.${g===4?' Untuk data ikan, dengan 15 derajat bebas, peluangnya sekitar 25,15%.':''}${luar?` Ada ${luar} nilai di sebelah kanan gambar yang tetap dihitung.`:''} Ini putaran ke-${k+1}.`]
}]})
// §11.2 bagian 5 dan 6.
const PASANG=KONTRAS.slice(0,6),QT=kuantilT(15,.05),QS=Math.sqrt(3*kuantilF(3,15,.05)),qB=m=>kuantilT(15,.05/m)
const UJI4=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]]
// Galat terbesar di antara enam pasangan, dalam satuan galat bakunya, untuk satu percobaan buatan. Semua rata-rata populasi 0.
const undiBersama=k=>{const r=acak(1123,k);return seq(2000,()=>{const D=UIKAN.map(n=>seq(n,()=>normalAcak(r))),m=D.map(rata),s=sum(D.flatMap((d,i)=>d.map(x=>(x-m[i])**2)))/15;return UJI4.map(([i,j])=>Math.abs(m[i]-m[j])/Math.sqrt(s*(1/UIKAN[i]+1/UIKAN[j])))})}
define('bersamaLab','11.2',0,'bersama-lab','Berapa sering keenam selang benar semua?','Di setiap percobaan dibuat enam selang. Ganti pengalinya.',[
  [{c:0},'Enam selang 95% biasa','Setiap kotak adalah satu percobaan dengan enam selang. Tanda silang berarti sedikitnya satu selangnya tidak memuat nilai yang benar. Peluang salahnya untuk setiap selang 5%. Tebak dulu, kira-kira berapa persen percobaan yang semua selangnya benar?','Pakai Bonferroni'],
  [{c:1},'Pengali Bonferroni','Datanya sama, selangnya lebih lebar. Jaminannya, peluang semua selang benar sedikitnya 95%.','Pakai Scheffé'],
  [{c:2},'Pengali Scheffé','Selangnya sedikit lebih lebar lagi. Jaminan 95%-nya untuk semua kontras, jadi untuk enam pasangan saja peluangnya lebih dari 95%. Tekan “Atur sendiri” untuk mengundi lagi.']
],()=>{let k=0;return [pick('c','Pengali selang',['t ≈ 2,13','Bonferroni ≈ 3,04','Scheffé ≈ 3,14'],0)+undi('Undi 2.000 percobaan lain'),({c},aksi)=>{
  if(aksi==='undi')k++
  const q=[QT,qB(6),QS][c],O=undiBersama(k),salah=O.map(o=>o.filter(v=>v>q).length),baik=salah.filter(s=>!s).length,satu=sum(salah)/12000,X=i=>22+(i%20)*13.6,Y=i=>10+Math.floor(i/20)*13.6
  const isi=seq(100,i=>kotak(X(i),Y(i),11.4,11.4,salah[i]?EMAS:UNGU)+(salah[i]?garis(X(i)+2.5,Y(i)+2.5,X(i)+8.9,Y(i)+8.9,'stroke="var(--contrast)" stroke-width="2"')+garis(X(i)+8.9,Y(i)+2.5,X(i)+2.5,Y(i)+8.9,'stroke="var(--contrast)" stroke-width="2"'):'')).join('')
  const n=salah.slice(0,100).filter(Boolean).length
  return [hint('100 percobaan pertama dari 2.000. Kotak kosong: keenam selangnya benar. Kotak bersilang: ada selang yang meleset.')+svg(312,84,isi,`Dari 100 percobaan pertama, ${n} punya sedikitnya satu selang yang meleset.`)
    +metrics(['Keenamnya benar',number(baik/20,2)+'%',`${number(baik)} dari 2.000 percobaan`],['Percobaan dengan selang meleset',number(100-baik/20,2)+'%',`${number(2000-baik)} dari 2.000 percobaan`],['Selang yang meleset',bulatkan(satu*100,2)+'%',`${number(sum(salah))} dari 12.000 selang`],['Jaminannya',['95% per selang','≥ 95% bersama','95% semua kontras'][c],'kalau asumsinya benar']),
    `${['Setiap selang memang benar di sekitar 95% percobaan. Keenamnya benar bersama-sama jauh lebih jarang.','Peluang meleset setiap selang sekitar 0,83%, jadi jumlah keenam peluangnya 5%. Peluang sedikitnya satu meleset tidak lebih dari jumlah itu.','Scheffé juga menjaga kontras lain yang tidak kamu lihat di sini, jadi untuk enam pasangan ia lebih lebar dari yang perlu.'][c]} Satu percobaan bisa punya lebih dari satu selang yang meleset, jadi kedua persentase di atas punya pembagi yang berbeda. Ini putaran ke-${k+1}. Ketiga pengali dinilai pada data yang sama.`]
}]})

define('simultanLab','11.2',0,'simultan-lab','Lebar selang untuk ketiga cara','Pilih cara membuat selangnya. Untuk Bonferroni, geser juga banyaknya perbandingan.',[
  [{c:0,m:6},'Satu per satu','Selang t 95% untuk setiap pasangan ikan. Lima selang tidak memuat 0. Jaminan 95%-nya hanya untuk satu pasangan yang ditetapkan lebih dulu. Tebak dulu, berapa selang yang menyentuh 0 kalau keenamnya dijamin bersama?','Pakai Bonferroni'],
  [{c:1,m:6},'Enam perbandingan','Pengalinya naik dari sekitar 2,13 ke 3,04. Selang Racun 3 dan kontrol sekarang mulai dari sekitar 0,74, masih di atas 0.','Rencanakan 10'],
  [{c:1,m:10},'Sepuluh perbandingan','Pengalinya sekitar 3,29, lebih besar daripada Scheffé. Untuk data ini Bonferroni lebih pendek hanya sampai 7 perbandingan.','Pakai Scheffé'],
  [{c:2,m:10},'Semua kontras','Pengali Scheffé sekitar 3,14 dan tidak bergantung pada banyaknya perbandingan. Tekan “Atur sendiri” untuk mencari titik silangnya.']
],()=>[pick('c','Cara',['t satu per satu','Bonferroni','Scheffé'],0)+range('m','Banyaknya perbandingan m, khusus Bonferroni',1,20,6,'',1),({c,m})=>{
  const q=[QT,qB(m),QS][c],X=skala(-20,32,100,302),Y=i=>24+i*26,R=PASANG.map(([n,a])=>{const {d,se}=nilaiKontras(a);return [n,d,d-q*se,d+q*se]}),kena=R.filter(r=>r[2]<=0&&r[3]>=0).length
  const isi=[-20,-10,0,10,20,30].map(v=>garis(X(v),10,X(v),172,`stroke="var(--${v?'line':'ink'})"`)+teks(X(v),190,v<0?number(v):v,tengah+' font-size="13"')).join('')+R.map(([n,d,lo,hi],i)=>{const nol=lo<=0&&hi>=0,w=nol?'var(--contrast)':'var(--accent)';return teks(4,Y(i)+4.5,n.replace(/Racun /g,'R').replace('Kontrol','kontrol'),'font-size="13"')+garis(X(lo),Y(i),X(hi),Y(i),`stroke="${w}" stroke-width="3.4"${nol?' stroke-dasharray="5 3"':''}`)+[lo,hi].map(v=>garis(X(v),Y(i)-6,X(v),Y(i)+6,`stroke="${w}" stroke-width="2"`)).join('')+titik(X(d),Y(i),!nol,w,4.5)}).join('')+teks(200,208,'selisih, satuan kerusakan',tengah+' font-size="13" class="q"')
  return [hint('R1, R2, R3: ketiga racun. Garis putus-putus dengan titik kosong: selangnya memuat 0. Garis penuh: tidak memuat 0.')+svg(312,214,isi,`Enam selang dengan pengali ${kata(q,3)}. ${kena} selang memuat 0.`)
    +metrics(['Pengali yang dipakai',bulatkan(q,3),['t','Bonferroni, m = '+m,'Scheffé'][c]],['Selang yang memuat 0',kena+' dari 6','pasangan'],['Dibanding t biasa',bulatkan(q/QT,2)+' kali','lebar selangnya']),
    c===0?'Setiap selang punya jaminan 95% sendiri-sendiri. Peluang keenamnya benar sekaligus kurang dari 95%. Penggeser m hanya memengaruhi Bonferroni, jadi di sini gambarnya tidak berubah.':c===1?`${m<6?`Jaminan bersamanya hanya untuk ${m} perbandingan yang ditetapkan sebelum melihat data. Gambar ini memuat enam pasangan, jadi untuk semuanya perlu m sedikitnya 6.`:m===6?'Peluang keenam selang benar sekaligus sedikitnya 95%.':`Jaminannya untuk ${m} perbandingan yang ditetapkan di awal, termasuk enam pasangan ini.`} Pengalinya ${q<QS?'lebih kecil':'lebih besar'} daripada Scheffé, yang sekitar 3,140.`:'Jaminan 95%-nya berlaku untuk semua kontras sekaligus, termasuk yang kamu pilih setelah melihat data. Banyaknya perbandingan tidak perlu ditetapkan, jadi penggeser m tidak mengubah gambar ini. Penggeser itu hanya untuk Bonferroni.']
}])

define('tabelAnovaLab','11.2',0,'tabel-anova-lab','Ubah data ikan, lihat tabelnya berubah','Tambah atau kurangi setiap nilai di Racun 2, atau lebarkan jarak nilai dari rata-rata kelompoknya.',[
  [{g:0,s:1},'Data ikan','SSB sekitar 995,9 dan SSW sekitar 190,8. F sekitar 26,09. Tebak dulu, apa yang berubah kalau setiap nilai kerusakan di Racun 2 dikurangi 12?','Kurangi 12'],
  [{g:-12,s:1},'Nilai Racun 2 dikurangi 12','SSW tidak berubah, karena jarak setiap nilai ke rata-rata kelompoknya tetap. SSB turun, jadi F ikut turun.','Lebarkan isi kelompok'],
  [{g:-12,s:2},'Jarak di dalam kelompok dua kali','Setiap nilai sekarang dua kali lebih jauh dari rata-rata kelompoknya. SSB tetap, SSW menjadi empat kali, dan F menjadi seperempatnya. Tekan “Atur sendiri” untuk mencoba yang lain.']
],()=>[range('g','Tambahan untuk setiap nilai Racun 2',-20,10,0,' satuan',1)+range('s','Pengali jarak di dalam kelompok',.5,3,1,' kali',.5),({g,s})=>{
  const D=IKAN.map((a,i)=>a.map(x=>MIKAN[i]+(i===1?g:0)+s*(x-MIKAN[i]))),m=D.map(rata),a=sum(D.flat())/19,B=sum(m.map((v,i)=>UIKAN[i]*(v-a)**2)),W=sum(D.flatMap((d,i)=>d.map(x=>(x-m[i])**2))),F=B/3/(W/15),p=fCdf(3,15,F)[1]
  const X=skala(-12,54,62,304),Y=i=>22+i*30
  const isi=[-10,0,10,20,30,40,50].map(v=>garis(X(v),8,X(v),128,'stroke="var(--line)"')+teks(X(v),146,v<0?number(v):v,tengah+' font-size="13"')).join('')+garis(X(a),8,X(a),128,'stroke="var(--contrast)" stroke-width="1.6" stroke-dasharray="6 4"')+D.map((d,i)=>teks(4,Y(i)+4.5,NIKAN[i],'font-size="13"')+garis(X(m[i]),Y(i)-11,X(m[i]),Y(i)+11,'stroke="var(--contrast)" stroke-width="4"')+d.map((x,j)=>{const q=d.filter((v,l)=>Math.abs(v-x)<1e-9&&l<j).length,n=d.filter(v=>Math.abs(v-x)<1e-9).length;return titik(X(x),Y(i)+(n>1?(q?4.6:-4.6):0),true,'var(--accent)',4)}).join('')).join('')+teks(183,164,'kerusakan hati, satuan baku',tengah+' font-size="13" class="q"')
  const br=(n,db,jk,rk,f)=>`<tr><th scope="row">${n}</th><td>${db}</td><td>${jk}</td><td>${rk}</td><td>${f}</td></tr>`
  return [hint('Titik: satu nilai. Dua titik atas bawah: nilainya sama. Garis tegak tebal: rata-rata kelompok. Garis putus-putus: rata-rata semuanya.')+svg(312,170,isi,`Data yang diubah. Rata-rata kelompok ${m.map(x=>kata(x)).join(', ')}.`)
    +`<div class="tab rapat"><table><thead><tr><th scope="col">Sumber</th><th scope="col">db</th><th scope="col">JK</th><th scope="col">RK</th><th scope="col">F</th></tr></thead><tbody>${br('Antar',3,number(B,2),number(B/3,2),number(F,2))+br('Dalam',15,number(W,2),number(W/15,2),'')+br('Total',18,number(B+W,2),'','')}</tbody></table></div>`
    +metrics(['Nilai p',bulatTepat(p),'F dengan 3 dan 15 derajat bebas'],['Batas 5%','≈ '+number(kuantilF(3,15,.05),2),F>kuantilF(3,15,.05)?'F melewatinya':'F di bawahnya']),
    `db: derajat bebas. JK: jumlah kuadrat. RK: rata-rata kuadrat. Angka di tabel dibulatkan dua desimal. ${g===0&&s===1?'Ini data buku.':'Ini angka rekaan dari data yang diubah, hanya untuk belajar.'} ${F>kuantilF(3,15,.05)?'Pada taraf 5% uji F menolak bahwa semua rata-rata populasinya sama.':'Pada taraf 5% uji F tidak menolak. Ini tidak membuktikan bahwa semua rata-rata populasinya sama.'}`]
}])

const SETORTO=[['Racun 1 lawan Racun 2','dua racun pertama, per ikan, lawan Racun 3','semua ikan beracun lawan kontrol'],['Racun 1 lawan Racun 2','rata-rata dua kelompok lawan Racun 3','rata-rata tiga kelompok lawan kontrol'],['Racun 1 lawan kontrol','Racun 2 lawan kontrol','Racun 3 lawan kontrol']]
const KOEFORTO=[[[1,-1,0,0],[.4,.6,-1,0],[4/15,6/15,5/15,-1]],[[1,-1,0,0],[.5,.5,-1,0],[1/3,1/3,1/3,-1]],[[1,0,0,-1],[0,1,0,-1],[0,0,1,-1]]]
define('ortogonalLab','11.2',0,'ortogonal-lab','Apakah ketiga bagiannya pas dengan SSB?','Pilih tiga kontras untuk data ikan. Bandingkan jumlahnya dengan SSB.',[
  [{j:0},'Bobot menurut banyaknya ikan','Kontras kedua memakai rata-rata 10 ikan pertama, jadi bobotnya 0,4 dan 0,6. Ketiga bagiannya pas menjadi SSB. Tebak dulu, apakah masih pas kalau bobotnya dibuat sama, ½ dan ½?','Samakan bobotnya'],
  [{j:1},'Bobot sama untuk setiap kelompok','Jumlahnya sekitar 888,7, kurang dari SSB. Kontras ini ortogonal kalau semua kelompok sama besar. Di sini ukurannya 4, 6, 5, dan 4.','Bandingkan dengan kontrol'],
  [{j:2},'Semua lawan kontrol','Jumlahnya sekitar 1.286,3, lebih dari SSB. Ketiga kontras memakai kelompok kontrol yang sama, jadi sebagian perbedaan terhitung lebih dari sekali. Tekan “Atur sendiri” untuk melihatnya lagi.']
],()=>[pick('j','Tiga kontras',['bobot menurut banyaknya ikan','bobot sama per kelompok','masing-masing lawan kontrol'],0),({j})=>{
  const A=KOEFORTO[j],Q=A.map(a=>sum(a.map((x,i)=>x*MIKAN[i]))**2/sum(a.map((x,i)=>x*x/UIKAN[i]))),T=sum(Q),SSB=sum(MIKAN.map((m,i)=>UIKAN[i]*(m-446/19)**2)),H=[[0,1],[0,2],[1,2]].map(([a,b])=>nol(sum(A[a].map((x,i)=>x*A[b][i]/UIKAN[i])))),X=skala(0,1400,10,302),w=['fill="var(--selected)" stroke="var(--accent)"','fill="var(--accent)" stroke="var(--accent)"',EMAS]
  let s=0;const batang=Q.map((q,i)=>{const r=kotak(X(s),62,X(q)-X(0),26,w[i])+teks((X(s)+X(s+q))/2,80,i+1,tengah+` font-size="13" font-weight="650"${i===1?' style="fill:#fff"':''}`);s+=q;return r}).join('')
  const isi=[0,500,1000].map(v=>garis(X(v),14,X(v),96,'stroke="var(--line)"')+teks(Math.max(X(v),14),114,number(v),tengah+' font-size="13"')).join('')+kotak(X(0),20,X(SSB)-X(0),26,'fill="#fff" stroke="var(--ink)" stroke-width="1.5"')+teks(X(SSB/2),38,'SSB ≈ 995,9',tengah+' font-size="13"')+batang+garis(X(SSB),14,X(SSB),96,'stroke="var(--contrast)" stroke-width="1.8" stroke-dasharray="5 4"')+teks(156,131,'jumlah kuadrat',tengah+' font-size="13" class="q"'),pas=Math.abs(T-SSB)<1e-6
  return [hint('Batang atas: SSB. Batang bawah: jumlah kuadrat ketiga kontras, bernomor 1 sampai 3.')+svg(312,138,isi,`SSB sekitar 995,9. Ketiga kontras memberi ${Q.map(q=>kata(q,1)).join(', ')}, jumlahnya ${kata(T,1)}.`)
    +metrics(...Q.map((q,i)=>[`Kontras ${i+1}`,bulatkan(q),SETORTO[j][i]]),['Jumlahnya',bulatkan(T),pas?'sama dengan SSB':T<SSB?'kurang dari SSB':'lebih dari SSB']),
    `Syarat ortogonal: jumlah hasil kali koefisien dibagi ukuran kelompok harus 0. Untuk pasangan kontras 1–2, 1–3, dan 2–3 nilainya ${H.map(h=>kata(h,4)).join('; ')}. ${pas?'Semuanya 0, jadi ketiga bagiannya pas.':'Ada yang tidak 0, jadi kesamaannya tidak dijamin, dan di data ini jumlahnya memang berbeda.'}`]
}])
// §11.3 pembuka dan bagian 1. Semua angkanya dihitung dari data, tidak ada undian.
const ANGGUR=[[1971,5.6,116.37],[1973,3.2,82.77],[1974,4.5,110.68],[1975,4.2,97.5],[1976,5.2,115.88],[1977,2.7,80.19],[1978,4.8,125.24],[1979,4.9,116.15],[1980,4.7,117.36],[1981,4.1,93.31],[1982,4.4,107.46],[1983,5.4,122.3]]
const TITIK24=[[3.74,3.22],[3.66,4.87],[.78,.12],[2.4,2.31],[2.18,4.25],[1.93,2.24],[.2,2.81],[2.5,3.71],[3.5,3.11],[1.35,.9],[2.36,4.39],[3.13,4.36],[1.22,1.23],[1,3.13],[1.29,4.05],[.95,2.28],[1.05,3.6],[2.92,5.39],[1.76,4.12],[.51,3.16],[2.17,4.4],[1.99,1.18],[1.53,2.54],[2.6,4.89]]
// Garis kuadrat terkecil dan ringkasannya dari daftar [x, y].
const regresi=D=>{const n=D.length,mx=rata(D.map(d=>d[0])),my=rata(D.map(d=>d[1])),sxx=sum(D.map(d=>(d[0]-mx)**2)),syy=sum(D.map(d=>(d[1]-my)**2)),sxy=sum(D.map(d=>(d[0]-mx)*(d[1]-my))),b=sxy/sxx;return {n,mx,my,sxx,syy,sxy,b,a:my-b*mx,rss:sum(D.map(d=>(d[1]-my-b*(d[0]-mx))**2))}}
const RA=regresi(ANGGUR.map(d=>[d[2],d[1]])),R24=regresi(TITIK24)
const H24=sum(TITIK24.map(([x,y])=>{const b=R24.sxy/R24.syy;return (x-R24.mx-b*(y-R24.my))**2}))
const berTanda=(v,d=2)=>v>0?'+'+number(v,d):number(v,d)
// Kemiringan kalau satu tahun dikeluarkan, untuk kalimat di kegiatan.
const TANPA=ANGGUR.map((_,i)=>regresi(ANGGUR.filter((_,j)=>j!==i).map(d=>[d[2],d[1]])).b)
define('anggurLab','11.3',0,'anggur-lab','Bagaimana satu tahun ikut menentukan arah garis?','Pilih tahun yang ingin disorot. Datanya tetap 12 tahun dan garisnya tidak berubah.',[
  [{i:5},'Tahun 1977','Kemiringan garis adalah Sxy dibagi Sxx. Sxy adalah jumlah 12 hasil kali, satu untuk setiap tahun. Di tahun 1977 kedua selisihnya negatif, jadi hasil kalinya positif. Tebak dulu, apa tanda hasil kali tahun 1971, yang keduanya di atas rata-rata?','Sorot 1971'],
  [{i:0},'Tahun 1971','Kedua selisihnya positif, jadi hasil kalinya juga positif. Perhatikan bahwa garisnya tidak berubah. Kita hanya menyorot suku yang lain dari jumlah yang sama.','Sorot 1982'],
  [{i:10},'Tahun 1982','Tandannya sedikit di atas rata-rata, hasilnya sedikit di bawah. Hasil kalinya negatif dan sangat kecil, sampai persegi panjangnya hampir tidak terlihat. Hanya tahun ini yang hasil kalinya negatif. Tekan “Atur sendiri” untuk menyorot tahun lain.']
],()=>[pick('i','Tahun yang disorot',ANGGUR.map(d=>String(d[0])),0),({i})=>{
  const [th,y,x]=ANGGUR[i],dx=x-RA.mx,dy=y-RA.my,{X,Y,sumbu}=datar(76,130,2,6.5,{tx:[80,90,100,110,120],ty:[2,3,4,5,6],lx:'tandan, x',ly:'hasil panen, ton per acre',h:244})
  const isi=sumbu+kotak(Math.min(X(x),X(RA.mx)),Math.min(Y(y),Y(RA.my)),Math.abs(X(x)-X(RA.mx)),Math.abs(Y(y)-Y(RA.my)),dx*dy>0?UNGU:EMAS)+garis(X(RA.mx),Y(2),X(RA.mx),Y(6.4),PUTUS)+garis(X(76),Y(RA.my),X(130),Y(RA.my),PUTUS)+garis(X(76),Y(RA.a+76*RA.b),X(130),Y(RA.a+130*RA.b),'stroke="var(--accent)" stroke-width="2"')+ANGGUR.map(([t,b,a],j)=>j===i?'':titik(X(a),Y(b),true,'var(--accent)',4)).join('')+tanda(X(x),Y(y))
  return [hint('Lingkaran besar: tahun yang disorot. Garis putus-putus: rata-rata tandan dan rata-rata hasil. Luas persegi panjang: besarnya hasil kali tahun itu. Garis miring: garis kuadrat terkecil dari 12 tahun.')+svg(312,244,isi,`Dua belas tahun panen anggur. Tahun ${th}: tandan ${kata(x)} dan hasil ${kata(y,1)} ton per acre.`)
    +metrics(['Tandan − rata-rata',(dx>0?'≈ +':'≈ ')+number(dx,2),`${number(x,2)} − ${number(RA.mx,2)}`],['Hasil − rata-rata',berTanda(dy,3),`${number(y,1)} − 4,475`],['Hasil kalinya',(dx*dy>0?'≈ +':'≈ ')+number(dx*dy,3),`jumlah 12 tahun ≈ ${number(RA.sxy,2)}`]),
    `Hasil kali ini dihitung dari angka lengkap, lalu dibulatkan. Ia satu dari 12 suku yang membentuk Sxy. Jumlahnya, sekitar ${number(RA.sxy,2)}, dibagi Sxx, sekitar ${number(RA.sxx,2)}, memberi kemiringan sekitar ${number(RA.b,4)} ton per acre untuk setiap tambahan 1 di kolom tandan. Suku yang positif belum tentu membuat garisnya lebih curam. Kalau tahun ${th} dikeluarkan dan semuanya dihitung ulang, kemiringannya sekitar ${number(TANPA[i],4)}.`]
}])

define('garisLab','11.3',0,'garis-lab','Cari garis yang paling dekat','Pilih cara mengukur jarak dan garisnya. Kedua penggeser hanya berlaku untuk pilihan “geser sendiri”.',[
  [{g:0,c:2.55,d:.38,j:0},'Garis sembarang','Garis 2,55 + 0,38x mirip dengan garis di Gambar 11.3.1. Jumlah kuadrat jarak tegaknya sekitar 35,45. Tebak dulu, apakah garis yang lebih curam bisa lebih dekat?','Lihat yang terkecil'],
  [{g:1,c:2.55,d:.38,j:0},'Terkecil untuk jarak tegak','Garisnya sekitar 1,86 + 0,68x. Jumlah kuadrat jarak tegaknya turun ke sekitar 33,12. Tidak ada garis lain yang memberi angka lebih kecil.','Ukur mendatar'],
  [{g:1,c:2.55,d:.38,j:1},'Garis yang sama, jarak lain','Sekarang jaraknya diukur mendatar. Jumlah kuadratnya sekitar 71,95, dan ini belum yang terkecil.','Lihat yang terkecil'],
  [{g:2,c:2.55,d:.38,j:1},'Terkecil untuk jarak mendatar','Garisnya sekitar −2,31 + 2,82x, jauh lebih curam. Jumlah kuadrat jarak mendatarnya sekitar 17,33. Tekan “Atur sendiri”, lalu pilih “geser sendiri” supaya kedua penggesernya berlaku.']
],()=>[pick('j','Jarak yang diukur',['tegak','mendatar'],0)+pick('g','Garis',['geser sendiri','terkecil untuk jarak tegak','terkecil untuk jarak mendatar'],0)+range('c','Tinggi di x = 0, untuk “geser sendiri”',-3,5,2.55,'',.05)+range('d','Kemiringan, untuk “geser sendiri”',-1,3,.38,'',.02),({j,g,c,d})=>{
  const bb=R24.sxy/R24.syy,ab=R24.mx-bb*R24.my,[p,q]=[[nol(c),nol(d)],[R24.a,R24.b],[-ab/bb,1/bb]][g],V=sum(TITIK24.map(([x,y])=>(y-p-q*x)**2)),H=q===0?null:sum(TITIK24.map(([x,y])=>(x-(y-p)/q)**2)),{X,Y,sumbu}=datar(0,4,0,6,{tx:[0,1,2,3,4],ty:[0,1,2,3,4,5,6],lx:'x',ly:'y',h:266})
  // Ruas garis yang ada di dalam bidang 0..4 × 0..6. Kosong kalau garisnya tidak lewat, atau hanya menyentuh satu sudut.
  const e=1e-9,T=(q===0?[0,4]:[0,4,-p/q,(6-p)/q]).filter(x=>x>=-e&&x<=4+e&&p+q*x>=-e&&p+q*x<=6+e),u=Math.min(...T),v=Math.max(...T),tampak=T.length>1&&v-u>1e-6,tanpaJarak=j&&q===0
  const batas=(x,a,b)=>Math.min(b,Math.max(a,x)),ujung=([x,y])=>j?[batas((y-p)/q,0,4),y]:[x,batas(p+q*x,0,6)],luar=!tanpaJarak&&TITIK24.some(([x,y])=>j?(y-p)/q<-e||(y-p)/q>4+e:p+q*x<-e||p+q*x>6+e)
  const isi=(tanpaJarak?'':TITIK24.map(d=>{const [a,b]=ujung(d);return garis(X(d[0]),Y(d[1]),X(a),Y(b),'stroke="var(--contrast)" stroke-width="1.5"')}).join(''))+(tampak?garis(X(u),Y(p+q*u),X(v),Y(p+q*v),'stroke="var(--accent)" stroke-width="3.4"'):'')+sumbu+TITIK24.map(([x,y])=>titik(X(x),Y(y),true,'var(--accent)',3.4)).join('')
  const t4=p+4*q,rumus=`${number(p,2)} ${q<0?'−':'+'} ${number(Math.abs(q),2)}x`,tegak=['Jumlah kuadrat, tegak',bulatkan(V),`terkecil ≈ ${number(R24.rss,2)}`],datarJ=['Jumlah kuadrat, mendatar',H===null?'tidak ada':bulatkan(H),H===null?'garisnya datar':`terkecil ≈ ${number(H24,2)}`]
  return [hint((tampak?'Garis tebal: garis yang dipilih.':`Garis tebal tidak terlihat, karena ${T.length?'garisnya hanya menyentuh sudut gambar':'garisnya tidak melewati gambar'}. Tingginya ${number(p,2)} di x = 0 dan ${number(t4,2)} di x = 4. ${p+t4<6?'Naikkan':'Turunkan'} tinggi atau kemiringannya supaya terlihat.`)+(tanpaJarak?' Garisnya datar, jadi jarak mendatar tidak digambar.':' Garis tipis: jarak setiap titik ke garis itu.')+(luar?' Jarak yang keluar dari gambar dipotong di tepi, tetapi hitungannya lengkap.':''))+svg(312,266,isi,`Dua puluh empat titik dan garis y = ${kata(p)} ${q<0?'−':'+'} ${kata(Math.abs(q))}x. Jumlah kuadrat jarak tegak ${kata(V)}. ${H===null?'Jarak mendatar tidak ada.':`Jumlah kuadrat jarak mendatar ${kata(H)}.`}`)
    +metrics(...(j?[datarJ,tegak]:[tegak,datarJ]),['Garisnya',(g?'≈ ':'')+rumus,g?'dihitung dari data':'pilihanmu']),
    `${tanpaJarak?'Kalau kita bergerak mendatar dari sebuah titik, kita tidak pernah sampai ke garis datar, kecuali titiknya sudah ada di garis itu. Jadi jumlah kuadratnya tidak ada.':g===0?`Jumlah kuadrat jarak ${j?'mendatar':'tegak'}nya ${kata(j?H:V)}, sedangkan yang terkecil ${kata(j?H24:R24.rss)}.`:g===1?'Garis ini terbaik untuk jarak tegak, jadi untuk meramalkan y dari x.':'Garis ini terbaik untuk jarak mendatar, jadi untuk menebak x dari y.'} Kedua garis terbaik berbeda, tetapi sama-sama lewat titik rata-rata, sekitar (1,95; 3,18).${g?' Kedua penggeser tidak mengubah garis ini. Pilih “geser sendiri” untuk memakainya.':''}`]
}])
// §11.3 bagian 2 dan 3. Semuanya dihitung langsung, tidak ada undian.
define('bolaLab','11.3',0,'bola-lab','Geser bobotnya di sepanjang garis','Geser letaknya dan lihat jumlah kuadrat bobotnya.',[
  [{t:.5},'Mulai dari bobot (0; −1; 1)','Bobot ini memberi Y₃ − Y₂, selisih penjualan antara hari dengan dua jam membagikan brosur dan hari dengan satu jam. Penaksirnya tak bias. Jumlah kuadrat bobotnya 2, jadi ragamnya 2σ². Tebak dulu, ke mana kita harus bergeser supaya ragamnya turun?','Geser mendekat'],
  [{t:.2},'Lebih dekat ke titik asal','Bobotnya (−0,3; −0,4; 0,7). Penaksirnya tetap tak bias. Jumlah kuadratnya turun ke 0,74.','Lihat yang terdekat'],
  [{t:0},'Titik sentuh','Bobotnya (−0,5; 0; 0,5), jumlah kuadratnya 0,5. Lingkarannya tepat menyentuh garis. Inilah bobot kuadrat terkecil. Tekan “Atur sendiri” untuk mencoba arah sebaliknya.']
],()=>[range('t','Letak di garis, t yang sama seperti di bukti',-.5,.5,.5,'',.05),({t})=>{
  t=nol(t);const d=[-.5+t,nol(-2*t),.5+t].map(v=>nol(Math.round(v*100)/100)),q=.5+6*t*t,X=skala(-1.55,1.55,12,300),Y=v=>134-(X(v)-X(0)),u=1/Math.SQRT2,v=Math.sqrt(6)*t
  const isi=`<circle cx="${X(0)}" cy="${Y(0)}" r="${(X(Math.sqrt(q))-X(0)).toFixed(1)}" fill="var(--selected)" stroke="var(--accent)" stroke-width="1.6"/><circle cx="${X(0)}" cy="${Y(0)}" r="${(X(u)-X(0)).toFixed(1)}" fill="none" stroke="var(--ink)" stroke-dasharray="4 4"/>`+garis(X(u),Y(1.3),X(u),Y(-1.3),'stroke="var(--ink)" stroke-width="3"')+garis(X(0),Y(0),X(u),Y(v),'stroke="var(--contrast)" stroke-width="2.6"')+titik(X(0),Y(0),true,'var(--ink)',4)+tanda(X(u),Y(v))+teks(X(0)-9,Y(0)+5,'0',kanan+' font-size="13"')+teks(X(u)+12,Y(1.18),'tak bias','font-size="13"')
  return [hint('Ini bidang d₁ + d₂ + d₃ = 0, dilihat dari atas. Garis tebal: semua bobot tak bias untuk x = 0, 1, 2. Lingkaran: semua bobot dengan jumlah kuadrat yang sama. Lingkaran putus-putus: yang terkecil.')+svg(312,268,isi,`Bobot ${d.map(x=>kata(x)).join('; ')} pada garis bobot tak bias. Jaraknya dari titik asal ${kata(Math.sqrt(q))}.`)
    +metrics(['Bobotnya',d.map(x=>number(x,2)).join('; '),'jumlahnya 0'],['Jumlah d·x','1',`0·(${number(d[0],2)}) + 1·(${number(d[1],2)}) + 2·(${number(d[2],2)})`],['Jumlah kuadrat',bulatkan(q,3),'ragam dibagi σ²']),
    `${t===0?'Ini jarak terdekat. Ragam penaksirnya σ²/2, yaitu σ²/Sxx dengan Sxx = 2.':`Ragam penaksirnya ${kata(q,3)} kali σ², sedangkan bobot kuadrat terkecil memberi 0,5 kali σ². Keduanya sama-sama tak bias.`} Bobotnya (−½ + t; −2t; ½ + t), dan jumlah kuadratnya ½ + 6t².`]
}])

const LETAK=[['tiga di tiap ujung',[0,0,0,10,10,10]],['merata',[0,2,4,6,8,10]],['ujung dan tengah',[0,0,5,5,10,10]],['mengumpul di tengah',[4,4,5,5,6,6]]]
define('rancangLab','11.3',0,'rancang-lab','Enam pengamatan, di mana letaknya?','Pilih letak enam nilai x dan bentuk rata-rata populasinya.',[
  [{l:3,m:0},'Mengumpul di tengah','Keenam x ada di antara 4 dan 6. Sxx hanya 4, jadi ragam kemiringannya σ²/4. Tebak dulu, kalau keenamnya ditaruh di kedua ujung, ragamnya tinggal berapa persen dari semula?','Taruh di ujung'],
  [{l:0,m:0},'Tiga di tiap ujung','Sxx naik dari 4 ke 150, jadi ragamnya σ²/150. Itu 4/150, sekitar 2,67% dari ragam sebelumnya. Tidak ada letak lain di antara 0 dan 10 yang mengalahkannya.','Andaikan melengkung'],
  [{l:0,m:1},'Rata-ratanya melengkung','Sekarang rata-rata populasinya melengkung. Dengan dua letak x saja, garis lurus lewat tepat di kedua rata-rata itu. Datanya tidak akan memberi tanda apa pun bahwa modelnya salah.','Pindahkan dua titik ke tengah'],
  [{l:2,m:1},'Dua dipindah ke tengah','Pengamatannya tetap enam: dua di setiap ujung dan dua di tengah. Sxx turun dari 150 ke 100, tetapi rata-rata di tengah jelas menjauh dari garis. Kelengkungannya bisa diperiksa. Tekan “Atur sendiri” untuk mencoba pilihan lain.']
],()=>[pick('l','Letak x',LETAK.map(v=>v[0]),0)+pick('m','Rata-rata populasi',['lurus','melengkung'],0),({l,m})=>{
  const [nama,x]=LETAK[l],f=m?v=>2+.2*v+5.4*(1-((v-5)/5)**2):v=>2+.5*v,D=x.map(v=>[v,f(v)]),R=regresi(D),{X,Y,sumbu}=datar(-.9,10.9,0,10,{tx:[0,2,4,6,8,10],ty:[0,5,10],lx:'x',ly:'rata-rata populasi',h:232}),beda=[...new Set(x)],jauh=Math.max(...beda.map(v=>Math.abs(f(v)-R.a-R.b*v))),hitung={}
  const isi=sumbu+kurva(v=>f(v),X,Y,0,10,'stroke="var(--muted)" stroke-width="2" stroke-dasharray="6 4"')+garis(X(0),Y(R.a),X(10),Y(R.a+10*R.b),'stroke="var(--accent)" stroke-width="2.6"')+beda.map(v=>garis(X(v),Y(f(v)),X(v),Y(R.a+R.b*v),'stroke="var(--contrast)" stroke-width="2"')).join('')+x.map(v=>{const k=hitung[v]=(hitung[v]||0)+1,n=x.filter(w=>w===v).length;return titik(X(v)+(k-(n+1)/2)*9*(n>1),Y(f(v)),true,'var(--contrast)',4.5)}).join('')
  return [hint('Contoh yang disusun, tanpa galat acak. Garis putus-putus: rata-rata populasi. Titik: rata-rata di x yang dipilih, digeser sedikit kalau x-nya sama. Garis tebal: garis yang paling cocok dengan titik-titik itu, menurut jumlah kuadrat selisih tegaknya.')+svg(312,232,isi,`Enam nilai x dengan letak ${nama}. Rata-rata populasinya ${m?'melengkung':'lurus'}. Selisih tegak terbesar dari garis ${kata(nol(jauh))}.`)
    +metrics(['Sxx',number(R.sxx,0),`rata-rata x = ${number(R.mx,0)}`],['Ragam b',`σ²/${number(R.sxx,0)}`,'kalau modelnya lurus'],['Selisih tegak terbesar',bulatkan(nol(jauh)),'titik dari garis, di x yang dipilih']),
    `${m?(beda.length===2?'Rata-ratanya melengkung, tetapi di kedua letak itu selisihnya dari garis 0. Dua letak x tidak bisa memperlihatkan kelengkungan.':`Rata-ratanya melengkung, dan selisihnya dari garis di x yang dipilih sampai ${kata(jauh)}. ${jauh<.2?'Di rentang x sesempit ini kelengkungannya hampir tidak terlihat.':'Kelengkungan seperti ini bisa terlihat kalau galatnya tidak terlalu besar.'}`):'Rata-ratanya lurus, jadi semua titik tepat di garis. Yang membedakan keempat letak hanya ragam kemiringannya.'} Rata-rata populasi di contoh ini ${m?'2 + 0,2x + 5,4(1 − ((x − 5)/5)²)':'2 + 0,5x'}.`]
}])

define('duaNormalLab','11.3',0,'dua-normal-lab','Dari tinggi ayah ke tinggi anak','Geser korelasi dan tinggi ayah.',[
  [{r:.5,x:184},'Ayah setinggi 184 cm','Ayahnya 14 cm di atas rata-rata. Rata-rata tinggi anaknya hanya 7 cm di atas rata-rata, yaitu 177 cm. Tebak dulu, apa yang terjadi kalau korelasinya 0?','Korelasi 0'],
  [{r:0,x:184},'Korelasi 0','Garisnya datar. Tinggi ayah tidak mengubah rata-rata maupun simpangan baku tinggi anak.','Korelasi 0,9'],
  [{r:.9,x:184},'Korelasi 0,9','Rata-rata anaknya 182,6 cm, lebih dekat ke tinggi ayahnya tetapi tetap lebih pendek. Simpangan bakunya turun ke sekitar 3,05 cm. Tekan “Atur sendiri” untuk mencoba ayah yang pendek.']
],()=>[range('r','Korelasi ρ',-.9,.9,.5,'',.1)+range('x','Tinggi ayah',152,188,184,' cm',2),({r,x})=>{
  r=nol(Math.round(r*10)/10);const m=170+r*(x-170),s=7*Math.sqrt(1-r*r),{X,Y,sumbu}=datar(141,199,141,199,{tx:[150,160,170,180,190],ty:[150,160,170,180,190],lx:'tinggi ayah, cm',ly:'tinggi anak, cm',h:300})
  const elips=c=>'M'+seq(73,i=>{const w=i*Math.PI/36;return X(170+7*c*Math.cos(w)).toFixed(1)+' '+Y(170+7*c*(r*Math.cos(w)+Math.sqrt(1-r*r)*Math.sin(w))).toFixed(1)}).join('L'),lon='M'+seq(61,i=>{const y=m-3*s+6*s*i/60,g=(x>170?-1:1)*105/s*Math.exp(-(((y-m)/s)**2)/2);return [X(x)+g,Y(y)]}).map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')
  const isi=sumbu+[1,2].map(c=>`<path d="${elips(c)}" fill="var(--selected)" fill-opacity=".5" stroke="var(--accent)" stroke-width="1.3"/>`).join('')+garis(X(141),Y(141),X(199),Y(199),TIPIS+' stroke-dasharray="2 4"')+garis(X(141),Y(170-29*r),X(199),Y(170+29*r),'stroke="var(--accent)" stroke-width="2.8"')+garis(X(x),Y(141),X(x),Y(199),PUTUS)+`<path d="${lon}" fill="var(--gold)" fill-opacity=".45" stroke="var(--contrast)" stroke-width="1.5"/>`+tanda(X(x),Y(m))
  return [hint('Di sepanjang setiap elips, kepadatan pasangan tinggi ayah dan anak sama. Garis tebal: rata-rata tinggi anak untuk setiap tinggi ayah. Garis titik-titik: anak setinggi ayah. Kurva kuning: sebaran tinggi anak untuk ayah yang dipilih, digambar menyamping ke arah tengah. Makin jauh dari garis tegak, makin besar kepadatannya.')+svg(312,300,isi,`Korelasi ${kata(r,1)}. Untuk ayah ${x} cm, rata-rata tinggi anak ${kata(m,1)} cm dengan simpangan baku ${kata(s)} cm.`)
    +metrics(['Rata-rata tinggi anak',bulatkan(m,1)+' cm',`170 ${r<0?'−':'+'} ${number(Math.abs(r),1)}·(${number(x-170,0)})`],['Simpangan baku',bulatkan(s)+' cm','7·√(1 − ρ²)']),
    `${x===170?'Ayahnya tepat di rata-rata, jadi rata-rata anaknya juga 170 cm, berapa pun korelasinya.':r===0?'Tinggi ayah tidak mengubah ramalan tinggi anak.':`Ayahnya ${Math.abs(x-170)} cm ${x>170?'di atas':'di bawah'} rata-rata. Rata-rata tinggi anaknya ${kata(Math.abs(m-170),1)} cm ${m>170?'di atas':'di bawah'} rata-rata, jadi lebih dekat ke tengah.${r<0?' Korelasinya negatif, jadi letaknya terhadap rata-rata berbalik.':''}`} ${r===0?'Kalau tinggi ayah digeser, pusat kurva tetap di 170 cm dan simpangan bakunya tetap 7 cm.':'Kalau tinggi ayah digeser, pusat kurva ikut berpindah, tetapi simpangan bakunya tetap.'}`]
}])
// §11.3 bagian 4. slopeLab memakai undian berkode 1131, aturannya ditulis di catatan kerja sebelum dijalankan.
const undiSlope=(j,k)=>{const r=acak(1131,1000*j+k),x=ANGGUR.map(d=>RA.mx+(d[2]-RA.mx)/(j?2:1)),sxx=RA.sxx/(j?4:1),c=x.map(v=>(v-RA.mx)/sxx);return seq(2000,()=>{const e=x.map(()=>.36*normalAcak(r)),m=rata(e),b=sum(e.map((v,i)=>v*c[i])),s=sum(e.map((v,i)=>(v-m-b*(x[i]-RA.mx))**2))/10;return [.05+b,Math.sqrt(s/sxx),s]})}
define('slopeLab','11.3',0,'slope-lab','Kalau 12 tahun itu bisa diulang','Pilih sebaran x, lalu undi himpunan data yang lain.',[
  [{j:0},'Dua ribu ulangan','Setiap ulangan punya 12 tahun dengan galat baru, lalu garisnya dihitung lagi. Kemiringannya tersebar di sekitar 0,05, angka yang kita tetapkan. Tebak dulu, apa yang terjadi kalau nilai x-nya lebih rapat?','Rapatkan x'],
  [{j:1},'Nilai x dirapatkan','Jarak setiap x dari rata-rata dibagi dua. Sxx menjadi seperempatnya, jadi simpangan baku kemiringannya dua kali lipat. Selang 95%-nya tetap memuat 0,05 di sekitar 95% ulangan, karena selangnya ikut melebar. Tekan “Atur sendiri” untuk mengundi lagi.']
],()=>{let k=0,dulu=-1;return [pick('j','Nilai x',['seperti data anggur','dirapatkan separuh'],0)+undi('Undi 2.000 ulangan lain'),({j},aksi)=>{
  if(j!==dulu)k=0;dulu=j
  if(aksi==='undi')k++
  const t=kuantilT(10,.05),O=undiSlope(j,k),sd=.36/Math.sqrt(RA.sxx)*(j?2:1),muat=O.filter(([b,s])=>Math.abs(b-.05)<=t*s).length,n=40,[c,luar]=kelas(O.map(o=>o[0]),-.01,.11,n),M=Math.max(...c)/6>60?80:60,{X,Y,latar,sumbu}=bidang(-.01,.11,M,{tx:[0,.02,.04,.06,.08,.1],ty:[0,M/2,M],lab:'kemiringan dari setiap ulangan',h:232,puncak:34})
  const isi=latar+batangKelas(c,2000,-.01,.11,X,Y)+kurva(b=>gauss((b-.05)/sd)/sd,X,Y,-.01,.11,PUTUS)+putus(X(.05),34,Y(0))+sumbu+teks(4,13,'kepadatan','font-size="13" class="q"')
  return [hint('Histogram: 2.000 kemiringan. Kurva putus-putus: sebaran normal menurut Teorema 11.3.3. Garis tegak: kemiringan yang kita tetapkan, 0,05.')+svg(312,232,isi,`Histogram 2.000 kemiringan di sekitar 0,05. Simpangan baku menurut teori ${kata(sd,5)}.`)
    +metrics(['Rata-rata kemiringan',bulatkan(rata(O.map(o=>o[0])),5),'ditetapkan 0,05'],['Simpangan baku kemiringan',bulatkan(Math.sqrt(ragam(O.map(o=>o[0]))),5),`pembagi 1.999, teori ≈ ${number(sd,5)}`],['Rata-rata S²',bulatkan(rata(O.map(o=>o[2])),4),'menaksir ragam galat, 0,1296'],['Selang yang memuat 0,05',number(muat/20,2)+'%',`${number(muat)} dari 2.000`]),
    `Modelnya Y = −1 + 0,05x + galat, dengan galat normal bersimpangan baku 0,36. Setiap ulangan memberi satu garis, satu S², dan satu selang 95%. ${j?'Karena x lebih rapat, kemiringannya lebih sulit ditentukan.':'x-nya sama seperti di 12 tahun anggur.'} Persentase di atas berasal dari undian, jadi bisa sedikit berbeda dari 95%.${luar?` Ada ${luar} kemiringan di luar gambar yang tetap dihitung.`:''} Ini putaran ke-${k+1}.`]
}]})

define('ujiSlopeLab','11.3',0,'uji-slope-lab','Kemiringan mana yang masih cocok dengan data?','Geser kemiringan β₀ yang diuji.',[
  [{b:0},'Uji β₀ = 0','Statistiknya sekitar 7,09, jauh melewati batas 2,23. Kemiringan 0 ditolak. Tebak dulu, apakah 0,05 juga ditolak?','Uji 0,05'],
  [{b:.05},'Uji β₀ = 0,05','Statistiknya hanya sekitar 0,19. Angka 0,05 tidak ditolak. Ini belum membuktikan bahwa kemiringannya 0,05. Banyak angka lain yang juga tidak ditolak.','Uji 0,07'],
  [{b:.07},'Uji β₀ = 0,07','Sekarang statistiknya sekitar −2,57, melewati batas di sisi lain. Angka 0,07 ditolak, dan letaknya di luar selang 95%. Tekan “Atur sendiri” dan coba 0,0675. Nilai p-nya sekitar 0,0504, jadi belum ditolak.']
],()=>[range('b','Kemiringan yang diuji, β₀',0,.1,0,'',.0025),({b})=>{
  const s2=RA.rss/10,se=Math.sqrt(s2/RA.sxx),t=(RA.b-b)/se,q=kuantilT(10,.05),p=ekorT(10,Math.abs(t)),lo=RA.b-q*se,hi=RA.b+q*se,f=tPdf(10),{X,Y,latar,sumbu}=bidang(-8,8,.4,{tx:[-8,-4,0,4,8],ty:[0,.2,.4],lab:'statistik t',h:214,puncak:34}),U=skala(0,.1,40,296)
  const isi=latar+luasan(f,X,Y,-8,-q,EMAS)+luasan(f,X,Y,q,8,EMAS)+kurva(f,X,Y,-8,8)+putus(X(-q),60,Y(0))+putus(X(q),60,Y(0))+sumbu+garis(X(t),34,X(t),Y(0),'stroke="var(--ink)" stroke-width="2.4"')+tanda(X(t),34+6)+teks(4,13,'kepadatan','font-size="13" class="q"')
  const isi2=garis(40,34,296,34,'stroke="var(--ink)"')+[0,.02,.04,.06,.08,.1].map(v=>garis(U(v),34,U(v),39,'stroke="var(--ink)"')+teks(U(v),54,number(v,2),tengah+' font-size="13"')).join('')+garis(U(lo),20,U(hi),20,'stroke="var(--accent)" stroke-width="6"')+garis(U(RA.b),12,U(RA.b),28,'stroke="var(--ink)" stroke-width="2"')+tanda(U(b),34)
  return [hint('Atas: kurva t dengan 10 derajat bebas. Daerah kuning: 5% yang menolak. Lingkaran: statistik untuk β₀.')+svg(312,214,isi,`Kurva t dengan 10 derajat bebas. Statistiknya ${kata(t)}, batasnya sekitar 2,23 di kedua sisi.`)+hint('Bawah: garis tebal adalah selang 95% untuk β. Lingkaran: β₀.')+svg(312,62,isi2,`Selang 95% dari ${kata(lo,4)} sampai ${kata(hi,4)}. β₀ = ${kata(b,4)}.`)
    +metrics(['Statistik t',bulatkan(t,3),`(${number(RA.b,5)} − ${number(b,4)}) / ${number(se,5)}`],['Nilai p dua sisi',bulatTepat(p),p<.05?'di bawah 0,05':'0,05 atau lebih'],['Selang 95%',`≈ ${number(lo,4)} – ${number(hi,4)}`,b<lo||b>hi?'β₀ di luar selang':'β₀ di dalam selang']),
    `${Math.abs(t)>q?`β₀ = ${number(b,4)} ditolak pada taraf 5%, dan letaknya di luar selang 95%.`:`β₀ = ${number(b,4)} tidak ditolak pada taraf 5%, dan letaknya di dalam selang 95%.`} Kedua hal itu selalu terjadi bersama. Datanya tetap, jadi selangnya tidak bergeser. Penggeser bergerak per 0,0025, jadi ujung selangnya hanya bisa dicari kira-kira. Statistik dihitung dari angka lengkap. Rumus di bawahnya menampilkan angka yang sudah dibulatkan.`]
}])
// §11.3 bagian 5 dan 6. Semuanya dihitung dari data, tidak ada undian.
define('ramalLab','11.3',0,'ramal-lab','Rata-rata atau satu tahun?','Geser angka tandan.',[
  [{x:110},'Tandan 110','Ramalannya sekitar 4,62 ton per acre. Selang untuk rata-rata jauh lebih sempit daripada selang untuk satu tahun baru. Tebak dulu, apa yang terjadi pada keduanya kalau angkanya 125?','Geser ke 125'],
  [{x:125},'Tandan 125','Angka ini lebih jauh dari rata-rata tandan. Selang untuk rata-rata melebar cukup banyak, dari 0,48 menjadi 0,74. Selang untuk satu tahun hanya bertambah sedikit, karena sebagian besar lebarnya berasal dari galat tahun itu sendiri.','Geser ke 160'],
  [{x:160},'Tandan 160','Ini jauh di luar data. Rumusnya tetap memberi selang, tetapi tidak ada data yang bisa memeriksa apakah garisnya masih lurus di sini. Tekan “Atur sendiri” untuk mencoba angka lain.']
],()=>[range('x','Angka tandan, x₀',60,160,110,'',1),({x})=>{
  const s=Math.sqrt(RA.rss/10),q=kuantilT(10,.05),h=v=>1/12+(v-RA.mx)**2/RA.sxx,y=v=>RA.a+RA.b*v,w=(v,c)=>q*s*Math.sqrt(c+h(v)),{X,Y,sumbu}=datar(58,162,0,9,{tx:[60,80,100,120,140,160],ty:[0,3,6,9],lx:'tandan, x',ly:'hasil panen, ton per acre',h:264}),jauh=x<80.19||x>125.24
  const pita=(c,o)=>`<path d="M${seq(61,i=>58+104*i/60).map(v=>X(v).toFixed(1)+' '+Y(y(v)+w(v,c)).toFixed(1)).join('L')}L${seq(61,i=>162-104*i/60).map(v=>X(v).toFixed(1)+' '+Y(y(v)-w(v,c)).toFixed(1)).join('L')}Z" ${o}/>`
  const tiang=(c,d,o)=>garis(X(x)+d,Y(y(x)-w(x,c)),X(x)+d,Y(y(x)+w(x,c)),o)+[-1,1].map(k=>garis(X(x)+d-5,Y(y(x)+k*w(x,c)),X(x)+d+5,Y(y(x)+k*w(x,c)),o)).join('')
  const isi=`<rect x="${X(80.19).toFixed(1)}" y="24" width="${(X(125.24)-X(80.19)).toFixed(1)}" height="${(Y(0)-24).toFixed(1)}" fill="var(--selected)" fill-opacity=".55"/>`+pita(1,'fill="var(--gold)" fill-opacity=".2" stroke="var(--contrast)" stroke-width="1.3" stroke-dasharray="5 4"')+pita(0,'fill="var(--accent)" fill-opacity=".18" stroke="var(--accent)" stroke-width="1.3"')+garis(X(58),Y(y(58)),X(162),Y(y(162)),'stroke="var(--accent)" stroke-width="2.4"')+ANGGUR.map(([t,b,a])=>titik(X(a),Y(b),true,'var(--accent)',3.4)).join('')+tiang(1,0,'stroke="var(--contrast)" stroke-width="2.6"')+tiang(0,0,'stroke="var(--ink)" stroke-width="4"')+tanda(X(x),Y(y(x)))+sumbu
  const S=c=>`≈ ${number(y(x)-w(x,c),3)} – ${number(y(x)+w(x,c),3)}`
  return [hint('Pita dalam: selang 95% untuk rata-rata. Pita luar, garis putus-putus: selang 95% untuk satu pengamatan baru. Garis tengah: garis kuadrat terkecil. Lingkaran: ramalan di angka tandan yang dipilih. Latar berwarna: rentang data, 80,19 sampai 125,24.')+svg(312,264,isi,`Untuk tandan ${x}, ramalannya ${kata(y(x),3)}. Selang rata-rata ${S(0).replace('≈','sekitar').replace('–','sampai')}. Selang prediksi ${S(1).replace('≈','sekitar').replace('–','sampai')}.`)
    +metrics(['Titik tengah',bulatkan(y(x),3),'ton per acre'],['Selang untuk rata-rata',S(0),`lebar ≈ ${number(2*w(x,0),2)}`],['Selang satu tahun baru',S(1),`lebar ≈ ${number(2*w(x,1),2)}`]),
    `${jauh?`Angka ${x} ada di luar rentang data. Kedua selang hanya benar kalau garis lurus tetap berlaku di sini, dan data ini tidak bisa memeriksanya.`:`Untuk rata-rata, h₀ ≈ ${number(h(x),4)}. Untuk satu tahun baru dipakai 1 + h₀ ≈ ${number(1+h(x),4)}.`} Kedua selang dibuat untuk satu angka tandan yang ditetapkan lebih dulu. Pita di gambar hanya menyambung selang-selang itu, jadi bukan jaminan untuk semua x sekaligus.`]
}])

define('pitaLab','11.3',0,'pita-lab','Berapa pengali untuk satu titik, beberapa titik, dan semua titik?','Pilih cara membuat selangnya.',[
  [{c:0,x:3.5,m:2},'Satu titik, x = 3,5','Setengah lebar selang adalah pengali dikali taksiran galat baku rata-rata di titik itu. Di sini pengalinya t, sekitar 1,717. Jaminannya 90% untuk satu titik ini, yang ditetapkan sebelum melihat data. Tebak dulu, berapa pengalinya kalau kita ingin dua titik sekaligus?','Dua titik'],
  [{c:1,x:3.5,m:2},'Bonferroni, dua titik','Pengalinya naik ke sekitar 2,074. Masih di bawah pengali Scheffé, sekitar 2,263.','Tiga titik'],
  [{c:1,x:3.5,m:3},'Bonferroni, tiga titik','Pengalinya sekitar 2,270, sekarang sedikit di atas pengali Scheffé. Di gambar bedanya hampir tidak terlihat. Bandingkan angkanya, 2,2703 dan 2,2633.','Pakai Scheffé'],
  [{c:2,x:3.5,m:3},'Pita Scheffé','Satu pengali untuk semua x, termasuk titik yang dipilih setelah melihat data. Tekan “Atur sendiri” untuk membandingkan sendiri.']
],()=>[pick('c','Cara',['selang t, satu titik','Bonferroni, m titik','Scheffé, semua x'],0)+range('x','Letak titik, untuk selang t',0,4,3.5,'',.1)+range('m','Banyaknya titik m, untuk Bonferroni',1,10,2),({c,x,m})=>{
  const s=Math.sqrt(R24.rss/22),h=v=>1/24+(v-R24.mx)**2/R24.sxx,y=v=>R24.a+R24.b*v,M=Math.sqrt(2*kuantilF(2,22,.1)),k=c===0?kuantilT(22,.1):c===1?kuantilT(22,.1/m):M,w=(v,k)=>k*s*Math.sqrt(h(v)),{X,Y,sumbu}=datar(-.2,4.1,0,6,{tx:[0,1,2,3,4],ty:[0,1,2,3,4,5,6],lx:'x',ly:'y',h:266}),P=c===0?[x]:c===1?(m===1?[2]:seq(m,i=>.4+3.2*i/(m-1))):[]
  const tepi=(k,z,o)=>kurva(v=>y(v)+z*w(v,k),X,Y,0,4,o),isi=(c===2?`<path d="M${seq(61,i=>i/15).map(v=>X(v).toFixed(1)+' '+Y(y(v)+w(v,M)).toFixed(1)).join('L')}L${seq(61,i=>4-i/15).map(v=>X(v).toFixed(1)+' '+Y(y(v)-w(v,M)).toFixed(1)).join('L')}Z" fill="var(--gold)" fill-opacity=".3"/>`:'')+tepi(M,1,PUTUS)+tepi(M,-1,PUTUS)+garis(X(0),Y(y(0)),X(4),Y(y(4)),'stroke="var(--accent)" stroke-width="2.4"')+TITIK24.map(([a,b])=>titik(X(a),Y(b),true,'var(--accent)',2.8)).join('')+P.map(v=>garis(X(v),Y(y(v)-w(v,k)),X(v),Y(y(v)+w(v,k)),'stroke="var(--ink)" stroke-width="2.6"')+[-1,1].map(z=>garis(X(v)-5,Y(y(v)+z*w(v,k)),X(v)+5,Y(y(v)+z*w(v,k)),'stroke="var(--ink)" stroke-width="2.6"')).join('')).join('')+sumbu
  return [hint(`${c===2?'Daerah berwarna: pita Scheffé.':`Garis tegak: ${c===0?'selang t di titik yang dipilih':m===1?'selang Bonferroni di x = 2':'selang Bonferroni di '+m+' titik yang berjarak sama, dari x = 0,4 sampai 3,6'}.`} Garis putus-putus: tepi pita Scheffé 90%.`)+svg(312,266,isi,`Dua puluh empat titik dengan garis kuadrat terkecil. Pengali yang dipakai ${kata(k,3)}. Pengali Scheffé ${kata(M,3)}.`)
    +metrics(['Pengali yang dipakai','≈ '+number(k,4),c===0?'t dengan 22 derajat bebas':c===1?`luas ekor atas 0,1/${2*m}`:'√(2F)'],['Pengali Scheffé','≈ '+number(M,4),'tidak bergantung pada m'],['Jaminannya',['90% di satu titik',m===1?'90% di satu titik':`≥ 90% di ${m} titik`,'90% di semua x'][c],c===2?'boleh dipilih setelah melihat data':'ditetapkan sebelum melihat data']),
    `${c===0?`Di x = ${number(x,1)}, selangnya sekitar ${number(y(x)-w(x,k),3)} sampai ${number(y(x)+w(x,k),3)}. Menggeser titik mengubah lebarnya, tetapi pengalinya tetap.${x<.2||x>3.74?' Titik ini di luar rentang data, 0,2 sampai 3,74. Data tidak bisa memeriksa apakah garisnya masih lurus di sini.':''}`:c===1?`${m===1?'Untuk satu titik, Bonferroni sama dengan selang t biasa.':k>M?`Untuk ${m} titik, Bonferroni lebih lebar daripada Scheffé di setiap titik. Di sini lebih baik memakai Scheffé.`:`Untuk ${m} titik, Bonferroni masih lebih sempit daripada Scheffé.`}`:'Pitanya paling sempit di rata-rata x, sekitar 1,95, dan melebar ke kedua sisi.'} ${['Penggeser m tidak dipakai di sini.','Penggeser letak titik tidak dipakai di sini.','Kedua penggeser tidak dipakai di sini.'][c]} Ketiga cara memakai garis dan S yang sama.`]
}])
// §11.5. Hanya steinLab yang memakai undian. Benihnya 1151, ditetapkan sebelum dijalankan.
define('cochranLab','11.5',0,'cochran-lab','Pecah jumlah kuadrat tiga angka','Geser ketiga nilainya.',[
  [{a:3,b:3,c:3},'Tiga angka yang sama','Jumlah kuadratnya 27, dan semuanya masuk ke arah rata-rata. Tebak dulu, ke mana tambahannya pergi kalau angkanya menjadi 1, 3, 5?','Jadikan 1, 3, 5'],
  [{a:1,b:3,c:5},'Naik lurus','Rata-ratanya tetap 3, jadi bagian pertama tetap 27. Tambahan 8 masuk ke arah kemiringan. Patahannya 0 karena kenaikannya sama.','Jadikan 1, 2, 6'],
  [{a:1,b:2,c:6},'Tidak lagi lurus','Rata-ratanya masih 3. Kemiringannya memberi 12,5, dan patahannya 1,5. Jumlah ketiganya 41, sama dengan 1 + 4 + 36. Tekan “Atur sendiri” untuk mencoba angka lain.']
],()=>[range('a','Angka pertama',0,8,3,'',1)+range('b','Angka kedua',0,8,3,'',1)+range('c','Angka ketiga',0,8,3,'',1),({a,b,c})=>{
  const J=a*a+b*b+c*c,P=[(a+b+c)**2/3,(c-a)**2/2,(a-2*b+c)**2/6],X=skala(0,Math.max(J,1),10,302),W=['fill="var(--accent)"','fill="var(--gold)" stroke="var(--contrast)"','fill="#fff" stroke="var(--contrast)" stroke-dasharray="4 3"'],tumpuk=(v,y,f,n,min)=>{let s=0;return v.map((q,i)=>{const x=X(s);s+=q;const w=X(s)-x;return w<.5?'':kotak(x,y,w,30,f(i))+(w>min?teks(x+w/2,y+20,n(i),tengah+` font-size="13"${f(i)===W[0]?' style="fill:#fff"':''}`):'')}).join('')}
  const isi=teks(10,16,'kuadrat setiap angka','font-size="13"')+tumpuk([a*a,b*b,c*c],24,()=>'fill="var(--selected)" stroke="var(--accent)"',i=>['a²','b²','c²'][i],34)+teks(10,82,'dipecah menurut arah','font-size="13"')+tumpuk(P,90,i=>W[i],i=>['rata-rata','miring','patah'][i],64)
  return [hint(J?'Kedua baris sama panjang. Ungu: arah rata-rata. Kuning: arah kemiringan. Putih bergaris putus-putus: arah patahan. Bagian yang terlalu sempit tidak diberi tulisan.':'Semua angkanya 0, jadi tidak ada yang bisa dipecah.')+svg(312,128,isi,`Jumlah kuadrat ${number(J)} dipecah menjadi ${P.map(v=>kata(v,2)).join(', ')}.`)
    +metrics(['Arah rata-rata',tepat(P[0]),`(${a} + ${b} + ${c})²/3`],['Arah kemiringan',tepat(P[1]),`(${c} − ${a})²/2`],['Arah patahan',tepat(P[2]),`(${a} − ${2*b} + ${c})²/6`],['Jumlahnya',number(J),`${a*a} + ${b*b} + ${c*c}`]),
    `Ketiga arah saling tegak lurus dan masing-masing punya satu derajat bebas. ${!J?'Semua bagiannya 0.':P[2]<1e-9&&P[1]<1e-9?'Ketiga angkanya sama, jadi hanya arah rata-rata yang terisi.':P[2]<1e-9?'Ketiga angkanya segaris, jadi arah patahannya 0.':'Arah patahan mengukur seberapa jauh ketiga angka dari satu garis lurus.'} Pemecahan ini aljabar biasa. Sebaran khi-kuadrat baru muncul kalau angkanya berasal dari pengamatan normal yang saling bebas dengan ragam sama. Setelah dibagi σ², itu pun hanya untuk arah yang rata-rata populasinya 0.`]
}])
const tepat=v=>bulatkan(nol(v),2)

// Batas Tukey untuk empat kelompok dan 15 derajat bebas, peluang salah bersama 5%. Dihitung numerik dari sebaran rentang.
const QTUKEY=2.88215
define('tukeyLab','11.5',0,'tukey-lab','Enam pasangan ikan, empat pengali','Pilih pengalinya.',[
  [{c:0},'t untuk satu pasangan','Selang paling pendek, tetapi jaminan 95%-nya hanya untuk satu pasangan. Tebak dulu, mana yang paling pendek di antara tiga cara yang menjaga keenamnya?','Pakai Tukey'],
  [{c:1},'Tukey–Kramer','Pengalinya sekitar 2,882. Semua selang pasangan dijaga bersama.','Pakai Bonferroni'],
  [{c:2},'Bonferroni untuk enam pasangan','Pengalinya sekitar 3,036. Jaminannya serupa, selangnya sekitar 5% lebih lebar.','Pakai Scheffé'],
  [{c:3},'Scheffé','Pengalinya sekitar 3,140. Ia juga menjaga kontras yang tidak berupa pasangan. Tekan “Atur sendiri” untuk membandingkan lagi.']
],()=>[pick('c','Pengali',['t, satu pasangan','Tukey–Kramer','Bonferroni, m = 6','Scheffé'],0),({c})=>{
  const q=[QT,QTUKEY,qB(6),QS][c],X=skala(-20,32,100,302),Y=i=>24+i*26,R=PASANG.map(([n,a])=>{const {d,se}=nilaiKontras(a);return [n,d,d-q*se,d+q*se]}),kena=R.filter(r=>r[2]<=0&&r[3]>=0).length,r3=R[5]
  const isi=[-20,-10,0,10,20,30].map(v=>garis(X(v),10,X(v),172,`stroke="var(--${v?'line':'ink'})"`)+teks(X(v),190,v<0?number(v):v,tengah+' font-size="13"')).join('')+R.map(([n,d,lo,hi],i)=>{const nol=lo<=0&&hi>=0,w=nol?'var(--contrast)':'var(--accent)';return teks(4,Y(i)+4.5,n.replace(/Racun /g,'R').replace('Kontrol','kontrol'),'font-size="13"')+garis(X(lo),Y(i),X(hi),Y(i),`stroke="${w}" stroke-width="3.4"${nol?' stroke-dasharray="5 3"':''}`)+[lo,hi].map(v=>garis(X(v),Y(i)-6,X(v),Y(i)+6,`stroke="${w}" stroke-width="2"`)).join('')+titik(X(d),Y(i),!nol,w,4.5)}).join('')+teks(200,208,'selisih, satuan kerusakan',tengah+' font-size="13" class="q"')
  return [hint('R1, R2, R3: ketiga racun. Garis putus-putus dengan titik kosong: selangnya memuat 0. Garis penuh: tidak memuat 0.')+svg(312,214,isi,`Enam selang dengan pengali ${kata(q,3)}. ${kena} selang memuat 0.`)
    +metrics(['Pengali',bulatkan(q,3),['15 derajat bebas','4 kelompok, 15 derajat bebas','ekor atas 0,05/12','√(3F)'][c]],['R3 − kontrol',`≈ ${number(r3[2],2)} – ${number(r3[3],2)}`,'selang yang ujung bawahnya paling dekat ke 0'],['Yang dijaga',['satu pasangan','semua pasangan','semua pasangan','semua kontras'][c],'kalau asumsinya benar']),
    `${['Peluang keenam selang benar sekaligus kurang dari 95%.','Untuk ukuran kelompok yang berbeda, peluang keenamnya benar sedikitnya 95%.','Bonferroni tidak memakai hubungan antarpasangan, jadi selangnya lebih lebar dari yang perlu.','Untuk enam pasangan saja, Scheffé lebih lebar dari yang perlu.'][c]} Di data ini keempat pengali memberi kesimpulan yang sama. Hanya R1 dan R3 yang belum bisa dibedakan. Di data lain kesimpulannya bisa berbeda.`]
}])

const ROTI=[[13,15,20,24],[13,18,23,26],[16,21,23,28]]
define('blokLab','11.5',0,'blok-lab','Apa yang terjadi kalau tokonya diabaikan?','Ubah beda antartoko, lalu pilih cara menghitungnya.',[
  [{b:1,c:1},'Toko diabaikan','Data dari tabel, dihitung seolah semua pengamatan saling bebas. F hanya sekitar 0,59. Tebak dulu, apa yang terjadi kalau beda antartoko ikut dihitung, terpisah dari sisa?','Hitung dengan toko sebagai blok'],
  [{b:1,c:0},'Toko sebagai blok','Datanya sama. Sekarang beda antartoko dihitung sendiri. Jumlah kuadratnya, 240, tidak lagi masuk ke sisa. F naik dari sekitar 0,59 ke 16, sedangkan batasnya sekitar 5,14.','Samakan semua toko'],
  [{b:0,c:0},'Semua toko sama ramai','F dengan blok tetap 16, karena beda toko memang tidak pernah masuk ke sana. Sekarang lihat cara yang mengabaikan toko.','Hitung tanpa blok lagi'],
  [{b:0,c:1},'Blok yang tidak diperlukan','Tanpa beda antartoko, mengabaikannya memberi F = 24. Sisanya punya 9 derajat bebas, jadi batasnya juga lebih rendah, sekitar 4,26. Blok hanya menguntungkan kalau bloknya memang berbeda. Tekan “Atur sendiri”, lalu cari di antara dua setelan mana urutan kedua F berbalik.']
],()=>[range('b','Beda antartoko',0,1.5,1,' kali data',.25)+pick('c','Cara menghitung',['toko sebagai blok','toko diabaikan'],1),({b,c})=>{
  const D=ROTI.map(r=>r.map((v,j)=>v+(b-1)*[-6,-2,2,6][j])),B=240*b*b,E=c?6+B:6,v=c?9:6,F=16/(E/v),q=c?4.256495:5.143253,p=(1+2*F/v)**(-v/2),P=p<1e-4?'kurang dari 0,0001':'sekitar '+number(p,p<.01?4:3),{X,Y,sumbu}=datar(.7,4.9,6,34,{tx:[1,2,3,4],ty:[10,20,30],lx:'toko',ly:'roti terjual',h:236})
  const g=[['stroke="var(--accent)" stroke-width="2.4"','var(--accent)',true],['stroke="var(--contrast)" stroke-width="2.4" stroke-dasharray="7 4"','var(--contrast)',true],['stroke="var(--ink)" stroke-width="2" stroke-dasharray="2 4"','var(--ink)',false]]
  const isi=sumbu+D.map((r,i)=>r.slice(1).map((v,j)=>garis(X(j+1),Y(r[j]),X(j+2),Y(v),g[i][0])).join('')+r.map((v,j)=>titik(X(j+1),Y(v),g[i][2],g[i][1],4)).join('')+teks(X(4)+12,Y([r[3]-1.4,r[3],r[3]+1.2][i])+4.5,'ABC'[i],'font-size="14"')).join('')
  return [hint('Setiap garis satu resep. Garis yang hampir sejajar berarti beda antarresep hampir sama di semua toko. Titik bisa bertumpuk, seperti A dan B di toko 1 serta B dan C di toko 3. Setelan 1 memakai contoh di tabel. Setelan lain mengubah contoh itu, jadi jumlah rotinya bisa pecahan.')+svg(312,236,isi,`Penjualan tiga resep di empat toko. ${D.map((r,i)=>'Resep '+'ABC'[i]+': '+r.map(v=>number(v,1)).join(', ')).join('. ')}.`)
    +metrics(['Jumlah kuadrat resep','32','2 derajat bebas'],['Jumlah kuadrat toko',number(B),c?'masuk ke sisa':'dipisahkan dari sisa, 3 derajat bebas'],['Rata-rata kuadrat sisa',tepat(E/v),`${number(E)}/${v}`],['F untuk resep',tepat(F),c?`batas ≈ ${number(q,2)} kalau saling bebas`:`batas 5% ≈ ${number(q,2)}`]),
    `${c?`Ini hitungan seolah semua pengamatan saling bebas. Di hitungan itu, F ${F>q?'melewati':'tidak melewati'} batas dan nilai p-nya ${P}. Jangan dipakai untuk mengambil keputusan. Data dari satu toko bisa berkorelasi, jadi batas dan nilai p ini tidak dijamin benar.`:`F melewati batas, jadi hipotesis bahwa ketiga resep sama ditolak. Nilai p-nya ${P}. Mengubah beda antartoko tidak mengubah F ini.`} Rata-rata resep selalu 18, 20, dan 22.`]
}])

// Cakupan pita di satu rentang: rata-rata atas arah galat (A, B) dari peluang bahwa panjangnya masih di dalam batas.
const pitaBatas=(lo,hi,lurus)=>{
  const n=24,v=22,a=1/Math.sqrt(n),s=1/Math.sqrt(R24.sxx),K=360,gx=(x,t)=>Math.cos(t)*a+(x-R24.mx)*s*Math.sin(t),h=x=>1/n+(x-R24.mx)**2/R24.sxx,u=[lo,hi].map(x=>Math.atan((x-R24.mx)*s/a))
  // Galat terbesar per satuan panjang untuk setiap arah. Untuk bentuk Scheffé, 1 kalau arah terburuknya ada di dalam rentang.
  const m=seq(K,i=>{const t=Math.PI*(i+.5)/K-Math.PI/2;return lurus?Math.max(Math.abs(gx(lo,t)),Math.abs(gx(hi,t))):t>=u[0]&&t<=u[1]?1:Math.max(Math.abs(Math.cos(t-u[0])),Math.abs(Math.cos(t-u[1])))})
  const cak=c=>sum(m.map(g=>1-(1+(c/g)**2/v)**(-v/2)))/K
  let p=0,q=6;for(let i=0;i<40;i++){const c=(p+q)/2;if(cak(c)>.9)q=c;else p=c}
  return (p+q)/2
}
define('pitaRentangLab','11.5',0,'pita-rentang-lab','Tiga pita untuk rentang yang terbatas','Pilih bentuk pita dan lebar rentangnya.',[
  [{c:0,w:1},'Scheffé untuk semua x','Pengalinya sekitar 2,263. Pita ini menjaga semua x, padahal yang kita perlukan hanya x antara 1 dan 3. Tebak dulu, berapa persen lebarnya berkurang kalau penjagaannya dibatasi?','Batasi rentangnya'],
  [{c:1,w:1},'Scheffé hanya di rentang','Pengalinya turun ke sekitar 2,168, jadi lebarnya berkurang sekitar 4%.','Luruskan tepinya'],
  [{c:2,w:1},'Tepi lurus','Lebarnya sama di seluruh rentang. Di tengah ia lebih lebar daripada pita Scheffé terbatas, di ujung ia lebih sempit. Rata-rata setengah lebarnya lebih besar.','Persempit rentangnya'],
  [{c:2,w:.25},'Rentang 1,75 sampai 2,25','Di rentang yang sangat sempit, kedua bentuk hampir sama. Tekan “Atur sendiri” untuk mencoba rentang lain.']
],()=>[pick('c','Bentuk pita',['Scheffé, semua x','Scheffé, hanya di rentang','tepi lurus, hanya di rentang'],0)+range('w','Jarak dari 2 ke ujung rentang',.25,2,1,'',.25),({c,w})=>{
  const lo=2-w,hi=2+w,s=Math.sqrt(R24.rss/22),h=v=>1/24+(v-R24.mx)**2/R24.sxx,y=v=>R24.a+R24.b*v,M=Math.sqrt(2*kuantilF(2,22,.1)),M1=pitaBatas(lo,hi,false),d=pitaBatas(lo,hi,true),L=[v=>M*Math.sqrt(h(v)),v=>M1*Math.sqrt(h(v)),()=>d],rat=f=>sum(seq(400,i=>f(lo+(i+.5)*(hi-lo)/400)))/400,R=L.map(rat),{X,Y,sumbu}=datar(-.2,4.1,0,6,{tx:[0,1,2,3,4],ty:[0,1,2,3,4,5,6],lx:'x',ly:'y',h:266}),P=seq(41,i=>lo+(hi-lo)*i/40)
  const isi=`<path d="M${P.map(v=>X(v).toFixed(1)+' '+Y(y(v)+s*L[c](v)).toFixed(1)).join('L')}L${P.slice().reverse().map(v=>X(v).toFixed(1)+' '+Y(y(v)-s*L[c](v)).toFixed(1)).join('L')}Z" fill="var(--gold)" fill-opacity=".34" stroke="var(--contrast)" stroke-width="2"/>`+[1,-1].map(z=>kurva(v=>y(v)+z*s*M*Math.sqrt(h(v)),X,Y,0,4,'fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="3 4"')).join('')+garis(X(0),Y(y(0)),X(4),Y(y(4)),'stroke="var(--accent)" stroke-width="2.4"')+TITIK24.map(([a,b])=>titik(X(a),Y(b),true,'var(--accent)',2.8)).join('')+sumbu
  return [hint(`Daerah berwarna: pita yang dipilih, di x dari ${number(lo,2)} sampai ${number(hi,2)}. Garis titik-titik: tepi pita Scheffé untuk semua x.`)+svg(312,266,isi,`Pita di x dari ${number(lo,2)} sampai ${number(hi,2)}. Rata-rata setengah lebarnya ${kata(R[c]*s,3)}.`)
    +metrics([c<2?'Pengali √h(x)·S':'Setengah lebar dibagi S',bulatkan([M,M1,d][c],3),c?'dihitung numerik':'√(2F)'],['Rata-rata setengah lebar',bulatkan(R[c]*s,3),'di dalam rentang'],...[0,1,2].filter(i=>i!==c).map(i=>[['Scheffé, semua x','Scheffé, di rentang','Tepi lurus'][i],bulatkan(R[i]*s,3),'rata-rata setengah lebar'])),
    `${c?'Jaminan 90%-nya hanya untuk x di dalam rentang ini, yang ditetapkan sebelum melihat data.':'Jaminan 90%-nya untuk semua x, jadi di rentang ini saja peluangnya lebih dari 90%.'} ${lo<.2||hi>3.74?'Rentang ini melewati data, yang x-nya 0,2 sampai 3,74. Di luar itu data tidak bisa memeriksa apakah garisnya masih lurus.':'Semua pita memakai garis dan S yang sama.'}`]
}])

const POLA=[['semua 0',seq(10,()=>0)],['semua 1',seq(10,()=>1)],['semua 3',seq(10,()=>3)],['satu 10, sisanya 0',[10,...seq(9,()=>0)]]]
// Risiko tepat James–Stein untuk p = 10. 1/W dirata-ratakan lewat campuran Poisson dari khi-kuadrat.
const risikoStein=L=>{let s=0,t=Math.exp(-L/2);for(let j=0;j<400;j++){s+=t/(8+2*j);t*=L/2/(j+1)}return 10-64*s}
const undiStein=(j,k)=>{const r=acak(1151,1000*j+k),T=POLA[j][1];return seq(2000,()=>{const x=T.map(t=>t+normalAcak(r)),W=sum(x.map(v=>v*v)),m=1-8/W,rugi=q=>sum(x.map((v,i)=>(q*v-T[i])**2));return [rugi(1),rugi(m),rugi(Math.max(0,m)),(x[0]-T[0])**2,(m*x[0]-T[0])**2]})}
define('steinLab','11.5',0,'stein-lab','Sepuluh besaran, dua cara menaksir','Pilih θ yang sebenarnya, lalu undi.',[
  [{j:0},'Semua θ = 0','Sasaran penyusutannya tepat, jadi keuntungannya paling besar. Menurut teori, risiko James–Stein asli 2, sedangkan risiko X 10. Di 2.000 undian pertama, rata-rata kerugian James–Stein asli sekitar 2,10. Kalau setiap pengali negatif diganti 0, pada undian yang sama rata-rata kerugiannya sekitar 1,24. Tebak dulu, apakah keuntungannya hilang kalau semua θ = 3?','Jauhkan dari 0'],
  [{j:2},'Semua θ = 3','Sekarang 0 adalah sasaran yang salah. Keuntungan James–Stein asli tinggal sedikit, tetapi risikonya menurut teori tetap di bawah 10.','Satu yang besar'],
  [{j:3},'Satu θ = 10, sembilan lainnya 0','Jumlahnya masih lebih kecil daripada X. Lihat komponen pertama. Ia ikut ditarik ke 0, jadi rata-rata kuadrat galatnya lebih besar. Tekan “Atur sendiri” untuk mengundi lagi.']
],()=>{let k=0,dulu=-1;return [pick('j','Nilai θ',POLA.map(p=>p[0]),0)+undi('Undi 2.000 vektor lain'),({j},aksi)=>{
  if(j!==dulu)k=0;dulu=j
  if(aksi==='undi')k++
  const O=undiStein(j,k),m=seq(5,i=>rata(O.map(o=>o[i]))),L=sum(POLA[j][1].map(t=>t*t)),kalah=O.filter(o=>o[1]>o[0]).length,{X,Y,sumbu}=datar(-5,125,0,12,{tx:[0,40,80,120],ty:[0,2,4,6,8,10],lx:'jumlah kuadrat θ',ly:'rata-rata kerugian total',h:244})
  const isi=garis(X(-5),Y(10),X(125),Y(10),'stroke="var(--contrast)" stroke-width="2.4" stroke-dasharray="7 4"')+kurva(risikoStein,X,Y,0,125)+sumbu+garis(X(L),Y(m[0]),X(L),Y(m[1]),'stroke="var(--ink)" stroke-width="1.4"')+titik(X(L),Y(m[0]),false,'var(--contrast)',5.5)+tanda(X(L),Y(m[1]))
  return [hint('Garis putus-putus: risiko X, selalu 10. Kurva: risiko James–Stein menurut rumus. Kedua lingkaran: rata-rata dari 2.000 undian ini, kosong untuk X dan kuning untuk James–Stein. Sumbu mendatar: seberapa jauh kesepuluh θ dari sasaran 0, diukur dengan jumlah kuadratnya.')+svg(312,244,isi,`Risiko James–Stein naik dari 2 mendekati 10. Di jumlah kuadrat θ ${number(L)}, rata-rata kerugian James–Stein asli di undian ini ${kata(m[1],2)}, dan X ${kata(m[0],2)}.`)
    +metrics(['X, undian',bulatkan(m[0],2),'menurut rumus 10'],['James–Stein asli, teori',`${j?'≈ ':''}${number(risikoStein(L),2)}`,'risiko menurut rumus'],['James–Stein asli, undian',bulatkan(m[1],2),'rata-rata 2.000 kerugian'],['Pengali negatif jadi 0, undian',bulatkan(m[2],2),'undian yang sama'],['Undian saat X lebih baik',number(kalah/20,2)+'%',`${number(kalah)} dari 2.000 undian, kerugian totalnya lebih kecil`],['James–Stein, komponen 1',`≈ ${number(m[4],2)}`,`rata-rata kuadrat galat. X ≈ ${number(m[3],2)}`]),
    `${j===3?'Komponen pertama dirugikan, dan sembilan lainnya diuntungkan. Jaminannya hanya untuk jumlahnya.':'Di sini kesepuluh θ sama, jadi setiap komponen mendapat keuntungan yang sama, di luar naik turunnya undian.'} Menurut teori, mengganti pengali negatif dengan 0 tidak pernah menaikkan risiko. Di 2.000 undian ini, ${Math.abs(m[2]-m[1])<.005?'rata-rata kerugian kedua aturan hampir sama.':`rata-rata kerugian James–Stein asli ${kata(m[1],2)}. Dengan pengali negatif diganti 0, ${kata(m[2],2)}.`} Ini putaran ke-${k+1}.`]
}]})
init()
