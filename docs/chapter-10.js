'use strict'
// Alat gambar dan angka yang dipakai semua kegiatan Bab 10.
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
// Sampul Bab 10: 100 orang, masing-masing merata-ratakan n bacaan termometer. Undiannya sama setiap kali halaman dibuka.
labs.suhu=root=>{
  root.innerHTML='<div class="kicker"></div><div class="layar"></div><p class="baca">Satu kotak mewakili satu orang. <span><i class="isi"></i> di dalam batas</span> <span><i></i> di luar batas</span><br>Garis putus-putus menandai batas −0,2 dan +0,2 °C. Tanda negatif berarti rata-ratanya lebih dingin dari suhu kamar.</p><div class="ket" role="status" aria-atomic="true"></div><div class="btns"><button type="button" class="go"></button><button type="button"></button></div>'
  // Setiap bacaan = suhu kamar + galat normal dengan simpangan baku 1 °C. Yang digambar hanya galat rata-ratanya.
  const N=[4,25,100,400],ORANG=100,BATAS=.2,KODE=1001,[kiri,lain]=$$('button',root)
  // Lebar satu kolom 0,05 °C. Jarak antarkotak 4 mendatar dan 3,6 tegak, kotaknya 3 × 2,6, jadi selalu ada celah.
  const A=-1.75,L=.05,K=70,DASAR=216,ATAS=14,JARAK=3.6
  let tahap=0,i=0,putaran=0,tebak=0
  const galat=(i,b)=>{const u=acak(KODE,i*1000+b);return seq(ORANG,()=>{let s=0;for(let j=0;j<N[i];j++)s+=normalAcak(u);return s/N[i]})}
  const dekat=a=>a.filter(x=>Math.abs(x)<=BATAS).length,P=n=>pusat(BATAS*Math.sqrt(n)),sisa=n=>2*ekorZ(BATAS*Math.sqrt(n))
  function gambar(D){
    const X=skala(A,-A,13,293),c=Array(K).fill(0),letak=D.map(x=>{const k=Math.floor((x-A)/L+1e-9);return k<0||k>=K?null:[k,c[k]++,Math.abs(x)<=BATAS]}),luar=letak.filter(v=>!v).length
    // Kalau satu kolom luar biasa tinggi, jaraknya dirapatkan sedikit supaya semua kotak tetap di dalam gambar.
    const t=Math.min(JARAK,(DASAR-ATAS-4)/Math.max(1,...c)),h=t*.72
    const isi=letak.map(v=>v?`<rect x="${(X(A+v[0]*L)+.5+(v[2]?0:.35)).toFixed(2)}" y="${(DASAR-t*(v[1]+1)+(v[2]?0:.35)).toFixed(2)}" width="${v[2]?3:2.3}" height="${(v[2]?h:h-.7).toFixed(2)}" ${v[2]?'fill="var(--accent)"':'fill="#fff" stroke="var(--contrast)" stroke-width=".7"'}/>`:'').join('')
    const batas=x=>garis(X(x),ATAS,X(x),DASAR,'stroke="var(--accent)" stroke-dasharray="4 3"')
    return kotak(X(-BATAS),ATAS,X(BATAS)-X(-BATAS),DASAR-ATAS,'fill="var(--selected)"')+batas(-BATAS)+batas(BATAS)+isi+garis(13,DASAR,293,DASAR,'stroke="var(--ink)"')
      +[-1.5,-1,-.5,0,.5,1,1.5].map(v=>garis(X(v),DASAR,X(v),DASAR+5,'stroke="var(--ink)"')+teks(X(v),DASAR+20,number(v),tengah+' font-size="13"')).join('')+teks(153,DASAR+38,'rata-rata bacaan dikurangi suhu kamar, °C',tengah+' font-size="13" class="q"')
      +(tahap?'':teks(66,90,'batas ±0,2 °C',tengah+' font-size="13"')+garis(108,86,X(-BATAS)-3,86,'stroke="var(--ink)"'))+(luar?teks(8,24,`${luar} di luar gambar`,'font-size="13"'):'')
  }
  const isi=(t,i,k,cocok)=>t===0?'<b>Ramalkan dulu</b><small>Setiap orang membaca termometer 4 kali, lalu merata-ratakannya. Dari 100 orang, berapa yang rata-ratanya meleset paling jauh 0,2 °C?</small>'
    :`<div class="duaTebak"><div><small>Rata-ratanya meleset paling jauh 0,2 °C</small><b>${k} dari 100 orang</b></div><div><small>Peluangnya untuk satu orang, menurut model</small><b>${kira(P(N[i]),sisa(N[i]),i===3?5:4)}</b></div></div><small>${[
      `Ramalanmu ${cocok?'cocok':'belum cocok'}. Rata-rata 4 bacaan masih punya simpangan baku 0,5 °C, lebih besar dari batasnya. Peluang 0,3108 berarti sekitar 31 dari setiap 100 orang dalam jangka panjang. Tambah bacaannya, lalu perhatikan apakah kotaknya merapat ke 0.`,
      'Dengan 25 bacaan, simpangan baku rata-ratanya turun menjadi 0,2 °C. Batasnya tetap, kotaknya yang merapat.',
      'Dengan 100 bacaan, simpangan baku rata-ratanya 0,1 °C. Yang ditambah adalah bacaan setiap orang. Jumlah orangnya tetap 100.',
      'Dengan 400 bacaan, peluangnya sangat dekat ke 1 tetapi belum 1. Dari setiap 100.000 orang, sekitar 6 masih meleset lebih jauh dari 0,2 °C.'][i]}</small>`
  function show(){
    const D=tahap?galat(i,putaran):[],k=dekat(D),n=N[i]
    $('.kicker',root).innerHTML=tahap?`Kelompok ke-${putaran+1}<br>100 orang, ${n} bacaan per orang`:'100 orang<br>masing-masing 4 bacaan'
    $('.layar',root).innerHTML=svg(306,258,gambar(D),tahap?`Satu kotak untuk satu orang. ${k} dari 100 rata-rata meleset paling jauh 0,2 °C. Setiap rata-rata dari ${n} bacaan.`:'Sumbu rata-rata bacaan dikurangi suhu kamar, dari −1,75 sampai 1,75 °C. Daerah dari −0,2 sampai 0,2 °C diberi warna. Hasilnya belum dibuka.')
    // Salinan tersembunyi menahan tinggi keterangan, supaya tombolnya tidak bergeser.
    $('.ket',root).innerHTML=`<div class="tumpuk"><div class="tally3">${isi(tahap,i,k,(k<50)===!tebak)}</div>${[[0,0],[1,0],[1,3]].map(([a,b])=>`<div class="tally3" aria-hidden="true">${isi(a,b,100,false)}</div>`).join('')}</div>`
    kiri.textContent=tahap?i<3?`Pakai ${N[i+1]} bacaan`:'Mulai lagi':'Kurang dari 50';lain.textContent=tahap?'100 orang baru':'50 atau lebih';lain.classList.toggle('go',!tahap)
  }
  kiri.onclick=()=>{if(!tahap){tebak=0;tahap=1}else if(i<3){i++;putaran=0}else{tahap=0;i=0;putaran=0}show()}
  lain.onclick=()=>{if(!tahap){tebak=1;tahap=1}else putaran++;show()}
  show()
}
// Baris ringkas di atas pengatur ditulis learn.js sebagai "nama = nilai". Kalau nilainya hampiran atau batas, tanda samanya dibuang.
const rapikanStatus=new MutationObserver(M=>{for(const e of new Set(M.map(m=>m.target.nodeType===1?m.target:m.target.parentElement))){if(!e?.classList.contains('peek'))continue;const a=e.textContent,b=a.replace(/ = ([≈<>])/g,' $1');if(a!==b)e.textContent=b}})
if($('main'))rapikanStatus.observe($('main'),{childList:true,subtree:true})
// §10.1 bagian 1. Peluang dekat dihitung tepat dari sebaran Poisson untuk jumlah pembeli. Kurva likelihood memakai undian berbenih.
// Satu bilangan Poisson dari satu undian uniform, dengan membalik CDF.
const poissonAcak=(u,l)=>{const v=u();let p=Math.exp(-l),s=p,x=0;while(v>s&&x<2000){x++;p*=l/x;s+=p}return x}
// Kurva yang boleh keluar dari atas dan bawah gambar. Bagian di luar lo..hi tidak digambar.
const kurvaJendela=(f,X,Y,a,b,lo,hi,o,n=300)=>{let d='',pena=false,luar=false;for(let i=0;i<=n;i++){const t=a+(b-a)*i/n,v=f(t);if(!(v>=lo&&v<=hi)){pena=false;luar=true;continue}d+=(pena?'L':'M')+X(t).toFixed(1)+' '+Y(v).toFixed(1);pena=true}return [d?`<path d="${d}" fill="none" stroke-linejoin="round" ${o}/>`:'',luar]}
// Jumlah peluang Poisson(l) untuk y dari p sampai q.
const poiAntara=(l,p,q)=>{p=Math.max(0,p);if(q<p)return 0;let t=poi(l,p),s=0;for(let y=p;y<=q;y++){s+=t;t*=l/(y+1)}return Math.min(1,s)}
define('dekatLab','10.1',0,'mana-konsisten','Empat resep untuk rata-rata pembeli','Ganti resepnya, jarak yang diizinkan, atau banyaknya jam. Modelnya Poisson dengan λ = 4 pembeli per jam. Semua peluang dihitung tepat.',[
  [{r:0,e:1,n:10},'Rata-ratakan semua jam','Rata-rata yang benar di contoh ini λ = 4 pembeli per jam. Dengan 10 jam, peluang meleset kurang dari 0,5 pembeli per jam sekitar 0,52. Tebak dulu, kalau jamnya menjadi 100, peluangnya naik sedikit atau banyak?','Pakai 100 jam'],
  [{r:0,e:1,n:100},'Sepuluh kali lebih banyak jam','Peluangnya naik menjadi sekitar 0,99. Kurvanya bergerigi karena jumlah pembeli selalu bulat. Arah besarnya tetap menuju 1.','Pakai jam pertama saja'],
  [{r:1,e:1,n:100},'Hanya jam pertama','Pusatnya benar, jadi resep ini tak bias. Tetapi 99 jam lain dibuang, dan peluangnya tetap berapa pun n. Tak bias saja belum menjamin konsisten.','Rata-rata ditambah 3/n'],
  [{r:2,e:1,n:100},'Bias yang mengecil','Di n = 100 tambahannya tinggal 0,03 pembeli per jam. Resep ini bias di setiap n, tetapi konsisten. Sekarang tebak, bagaimana kalau rata-ratanya dikali 0,8?','Rata-rata dikali 0,8'],
  [{r:3,e:1,n:100},'Bias yang tidak mengecil','Resep ini merapat ke 3,2. Untuk jarak 0,5, peluang cukup dekat ke 4 menuju 0. Tekan “Atur sendiri”, lalu coba jarak 1. Hasilnya berbeda.']
],()=>[pick('r','Resep',['Rata-rata n jam','Jam pertama saja','Rata-rata + 3/n','0,8 × rata-rata'],0)+pick('e','Meleset kurang dari, pembeli per jam',['0,25','0,5','1'],1)+range('n','Banyaknya jam n',1,200,10,' jam'),({r,e,n})=>{
  // Jarak ditulis dalam seperempat pembeli supaya perbandingannya memakai bilangan bulat.
  const E=[1,2,4][e],eps=E/4,bawahKetat=x=>Math.floor(x)+1,atasKetat=x=>Math.ceil(x)-1
  const P=n=>r===0?poiAntara(4*n,bawahKetat((16-E)*n/4),atasKetat((16+E)*n/4)):r===1?poi(4,4):r===2?poiAntara(4*n,bawahKetat((16-E)*n/4-3),atasKetat((16+E)*n/4-3)):poiAntara(4*n,bawahKetat((80-5*E)*n/16),atasKetat((80+5*E)*n/16))
  const K=seq(200,i=>P(i+1)),q=K[n-1],{X,Y,latar,sumbu}=bidang(0,200,1,{tx:[0,50,100,150,200],ty:[0,.5,1],lab:'banyaknya jam n',h:212,kiri:38,puncak:14})
  const isi=latar+`<path d="M${K.map((v,i)=>X(i+1).toFixed(1)+' '+Y(v).toFixed(1)).join('L')}" fill="none" stroke="var(--accent)" stroke-width="2"/>`+garis(X(n),Y(0),X(n),Y(q),'stroke="var(--contrast)" stroke-width="1.6" stroke-dasharray="4 3"')+sumbu+titik(X(n),Y(q),true,'var(--contrast)',5)
  const nama=['Rata-rata n jam','Jam pertama','Rata-rata + 3/n','0,8 × rata-rata'][r],pusat=[4,4,4+3/n,3.2][r],sb=[2/Math.sqrt(n),2,2/Math.sqrt(n),1.6/Math.sqrt(n)][r]
  return [hint('Mendatar: banyaknya jam. Tegak: peluang meleset kurang dari jarak yang dipilih. Titik: n yang kamu pilih.')+svg(312,212,isi,`${nama}, n = ${n}: peluang meleset kurang dari ${number(eps)} pembeli per jam ${lisan(q)}.`)
    +metrics(['Peluang cukup dekat',pasti(q,1-q),`meleset &lt; ${number(eps)} per jam`],['Pusat resep',bulatkan(pusat,3),'nilai harapannya'],['Simpangan baku',bulatkan(sb,3),'pembeli per jam']),
    r===0?'Pusatnya tepat di 4 untuk setiap n, dan simpangan bakunya mengecil. Peluangnya menuju 1 untuk jarak berapa pun yang lebih dari 0.'
    :r===1?'Menambah jam tidak mengubah resep ini, karena jam yang baru tidak dipakai. Pusatnya benar, tetapi ia tidak konsisten.'
    :r===2?`Tambahannya sekarang ${kata(3/n,3)} pembeli per jam, dan menuju 0. Karena itu resep ini konsisten.${n<=6?' Di n sekecil ini tambahannya masih besar.':''}`
    :e===2?'Hati-hati. Untuk jarak 1 peluangnya memang menuju 1, karena 3,2 hanya berjarak 0,8 dari 4. Tetapi konsisten menuntut ini untuk setiap jarak. Di jarak 0,5 ia menuju 0.'
    :'Resep ini merapat ke 3,2. Jaraknya 0,8 dari yang benar, lebih besar dari jarak yang kamu izinkan. Jadi peluangnya menuju 0, walaupun di n kecil bisa naik dulu.']
}])

define('puncakLab','10.1',0,'peta-puncak','Peta kasar dan bukit yang sebenarnya','Ganti banyaknya jam, lalu undi catatan baru. λ yang benar 4 pembeli per jam.',[
  [{n:0},'Empat jam','Garis putus-putus adalah bukit yang sebenarnya. Garis penuh dihitung dari 4 catatan. Puncaknya adalah MLE, dan di model Poisson itu rata-rata catatannya. Di undian ini puncaknya di 6,25, jauh dari 4.','Pakai 25 jam'],
  [{n:1},'Dua puluh lima jam','Catatan ini diundi baru, jadi 4 jam yang tadi tidak ikut. Puncaknya sekarang di 3,92, hanya 0,08 dari 4. Tebak dulu, kalau jamnya 400, apakah jaraknya pasti lebih kecil lagi?','Pakai 400 jam'],
  [{n:3},'Empat ratus jam','Jaraknya 0,085, sedikit lebih jauh daripada undian 25 jam tadi. Satu undian memang bisa begitu. Yang menyusut adalah simpangan baku rata-ratanya, dari 0,4 menjadi 0,1 pembeli per jam. Jadi jarak yang besar makin jarang. Tekan “Atur sendiri”, lalu undi beberapa kali.']
],()=>{let k=0,dulu=0;return [pick('n','Banyaknya jam n',['4','25','100','400'],0)+undi('Catatan baru'),({n},aksi)=>{
  if(n!==dulu)k=0;dulu=n
  if(aksi==='undi')k++
  const N=[4,25,100,400][n],u=acak(1011,n*1000+k),D=seq(N,()=>poissonAcak(u,4)),m=sum(D)/N,a=1.5,b=8,lo=-1.5,hi=1
  const benar=t=>4*Math.log(t/4)-(t-4),data=t=>m*Math.log(t/4)-(t-4),X=skala(a,b,38,300),Y=skala(lo,hi,172,14),[g2,luar]=kurvaJendela(data,X,Y,a,b,lo,hi,'stroke="var(--accent)" stroke-width="3"'),tinggi=m>0?data(m):0,tampak=m>=a&&m<=b&&tinggi<=hi,hilang=tampak?'':m===0?' Semua catatan 0. Garis penuh turun terus, jadi tidak ada puncak di λ > 0.':m<a?' Puncak garis penuh berada di kiri gambar.':m>b?' Puncak garis penuh berada di kanan gambar.':' Puncak garis penuh berada di atas gambar.'
  const beda=Math.abs(m-4)*Math.log(4/a)
  const isi=[-1,0,1].map(v=>garis(34,Y(v),300,Y(v),'stroke="var(--line)"')+teks(30,Y(v)+5,number(v),kanan+' font-size="13"')).join('')+kurva(benar,X,Y,a,b,PUTUS)+g2+garis(X(4),Y(0),X(4),172,'stroke="var(--contrast)" stroke-width="1.4" stroke-dasharray="3 3"')+(tampak?garis(X(m),Y(tinggi),X(m),172,'stroke="var(--accent)" stroke-width="1.4"'):'')+garis(38,172,300,172,'stroke="var(--ink)"')+[2,3,4,5,6,7,8].map(v=>garis(X(v),172,X(v),177,'stroke="var(--ink)"')+teks(Math.min(X(v),296),192,v,tengah+' font-size="13"')).join('')+teks(169,210,'calon λ, pembeli per jam',tengah+' font-size="13" class="q"')+titik(X(4),Y(0),false,'var(--contrast)',5)+(tampak?titik(X(m),Y(tinggi),true,'var(--accent)',5):'')
  return [hint(`Tegak: log-likelihood rata-rata per jam, dikurangi nilainya di λ = 4. Garis putus-putus: bukit yang sebenarnya. Garis penuh: dari ${N} catatan.${luar?' Bagian kurva di luar skala tidak digambar.':''}${hilang}`)+svg(312,214,isi,`Dari ${N} catatan, puncak kurva data di ${number(m,4)}. Puncak bukit yang sebenarnya di 4.`)
    +metrics(['Puncak dari data',bulatkan(m,4),`rata-rata ${N} jam`],['Jarak dari 4',bulatkan(Math.abs(m-4),4),'pembeli per jam'],['Selisih kurva terbesar',bulatkan(beda,3),'di antara λ 1,5 dan 8']),
    `${m===4?'Kebetulan rata-rata undian ini tepat 4, jadi kedua kurva dan kedua puncaknya berimpit.':Math.abs(m-4)<.12?'Kedua puncak sangat berdekatan, jadi lingkarannya hampir bertumpuk di gambar.':'Kedua kurva berbeda karena rata-rata datanya tidak tepat 4.'} Ini undian ke-${k+1} untuk n = ${N}. Mengganti n memulai lagi dari undian pertama.`]
}]})
// §10.1 bagian 2. Kedua kegiatan menghitung langsung dari rumus, tanpa undian.
define('kacauLab','10.1',0,'jarang-kacau','Jarang, tetapi kacau','Ganti n dan ragam gangguannya. Perhatikan kurvanya dan ragamnya.',[
  [{n:0,g:1},'Peluang gangguan 1/4 per hari','Setiap hari alat terganggu dengan peluang 1/4, lepas dari hari lain. Saat terganggu, hasilnya punya ragam 4. Kurva Yₙ masih terlihat berbeda dari normal standar. Tebak dulu, kalau peluangnya 1/20 dan ragamnya 20, apakah ragam Yₙ turun?','Pakai n = 20'],
  [{n:1,g:1},'Lebih jarang, lebih parah','Kurvanya hampir berimpit dengan normal standar, tetapi ragamnya naik dari 1,75 menjadi 1,95.','Pakai n = 1.000'],
  [{n:3,g:1},'Kurva merapat, ragam menuju 2','Dari gambar, kamu tidak bisa membedakan kedua kurva. Ragam kurva limit 1. Ragam Yₙ hampir 2.','Ragam gangguan n²'],
  [{n:3,g:2},'Ragam yang tidak terbatas','Gambarnya hampir tidak berubah. Ragamnya sekarang sekitar 1.001. Kejadian satu per seribu ini menguasai ragam, tetapi hampir tidak menyentuh kurva. Tekan “Atur sendiri” untuk mencoba pasangan lain.']
],()=>[pick('n','n, dengan peluang gangguan 1/n per hari',['4','20','100','1.000'],0)+pick('g','Ragam saat terganggu',['1','n','n²'],1),({n,g})=>{
  const N=[4,20,100,1000][n],v=[1,N,N*N][g],s=Math.sqrt(v),F=y=>(1-1/N)*Phi(y)+Phi(y/s)/N,V=1-1/N+v/N
  // Selisih terbesar terjadi di tempat kedua kerapatan sama tinggi.
  const y0=v===1?0:Math.sqrt(2*Math.log(s)/(1-1/v)),beda=v===1?0:(pusat(y0)-pusat(y0/s))/2/N
  const {X,Y,latar,sumbu}=bidang(-4,4,1,{tx:[-4,-2,0,2,4],ty:[0,.5,1],lab:'y',h:212,kiri:38,puncak:14})
  return [hint('Tegak: peluang kumulatif, yaitu peluang hasilnya paling besar y. Garis penuh: Yₙ. Garis putus-putus: normal standar.')+svg(312,212,latar+kurva(F,X,Y,-4,4)+kurva(Phi,X,Y,-4,4,PUTUS)+sumbu,`Peluang kumulatif campuran dengan peluang gangguan satu per ${number(N)} dan ragam gangguan ${number(v)}, dibandingkan dengan CDF normal standar. Selisih terbesar ${kata(beda,4)}.`)
    +metrics(['Ragam Yₙ',bulatkan(V,3),'yang sebenarnya'],['Ragam kurva limit','1','ragam asimtotik'],['Selisih kurva terbesar',bulatkan(beda,4),s>1?`di y ≈ ±${number(y0,2)}`:'kurvanya sama']),
    g===0?'Kalau ragam gangguannya 1, gangguan tidak terlihat sama sekali. Yₙ tepat normal standar, dan kedua ragam sama.'
    :`Gangguan menyumbang 1/${number(N)} × ${number(v)} = ${number(v/N,2)} ke ragam. Peluangnya hanya 1/${number(N)}, jadi kurvanya tidak bisa bergeser lebih dari itu.`]
}])

define('skorLab','10.1',0,'skor-lurus','Kapan kurva boleh diganti garis lurus?','Ganti letak rata-rata sampel z dan banyaknya jam. Satu langkah z sama dengan setengah simpangan baku rata-rata. Modelnya Poisson dengan λ yang benar 4.',[
  [{z:3,n:0},'Empat jam','Garis penuh adalah kemiringan log-likelihood. Ia nol di MLE. Garis putus-putus menyinggungnya di λ yang benar. Keduanya memotong nol di tempat yang berbeda.','Pakai 25 jam'],
  [{z:3,n:1},'Dua puluh lima jam','Rata-ratanya tetap 1,5 simpangan baku di atas 4. Kurvanya lebih lurus di daerah ini, dan kedua titik potong mendekat. Tebak dulu, dengan 400 jam jaraknya tinggal berapa?','Pakai 400 jam'],
  [{z:3,n:3},'Empat ratus jam','Jarak kedua titik potong tinggal sekitar 0,1. Karena itu galat MLE boleh dihitung dari garis lurusnya kalau n besar. Tekan “Atur sendiri”, lalu geser letak rata-ratanya.']
],()=>[range('z','Letak rata-rata sampel, z',-4,4,3,'',1)+pick('n','Banyaknya jam n',['4','25','100','400'],0),({z,n})=>{
  const N=[4,25,100,400][n],r=Math.sqrt(N),u=z/2,m=4+2*u/r,a=-6,b=6,lo=-2,hi=2,skor=h=>r*(m/(4+h/r)-1),lurus=h=>u/2-h*m/16,akar=2*u,akarL=8*u/m,beda=Math.abs(akar-akarL)
  const {X,Y,sumbu}=datar(a,b,lo,hi,{tx:[-6,-4,-2,0,2,4,6],ty:[-2,-1,0,1,2],lx:'h = √n × (calon λ − 4)',ly:'kemiringan dibagi √n',h:236,kiri:34}),[g1,luar]=kurvaJendela(skor,X,Y,a,b,lo,hi,'stroke="var(--accent)" stroke-width="3"'),[g2]=kurvaJendela(lurus,X,Y,a,b,lo,hi,PUTUS)
  const dalam=akarL>=a&&akarL<=b
  return [hint(`Titik penuh: MLE, tempat garis penuh memotong nol. ${dalam?'Titik kosong: titik potong garis singgung.':`Titik potong garis singgung berada di luar gambar, di sebelah ${akarL<a?'kiri':'kanan'}, pada ${number(akarL,2)}.`}${luar?' Bagian kurva di luar skala tidak digambar.':''}`)+svg(312,236,garis(34,Y(0),300,Y(0),'stroke="var(--line)" stroke-width="1.5"')+sumbu+g2+g1+(dalam?titik(X(akarL),Y(0),false,'var(--contrast)',6.5):'')+titik(X(akar),Y(0),true,'var(--accent)',3.8),`Dengan ${N} jam dan rata-rata ${number(m,3)}, kemiringan nol di ${number(akar,3)} dan garis singgungnya nol di ${number(akarL,3)}.`)
    +metrics(['√n × galat MLE',bulatkan(akar,3),`rata-rata ${kata(m,3)}`],['Dari garis lurus',bulatkan(akarL,3),dalam?'titik kosong':'di luar gambar'],['Selisihnya',bulatkan(beda,3),`n = ${N}`]),
    z===0?'Rata-ratanya tepat 4, jadi kemiringan di λ yang benar sudah nol. Kedua titik berimpit di h = 0, yaitu di λ = 4.'
    :`Di pembesaran √n, galat MLE di contoh ini tetap ${number(akar,2)} untuk setiap n. Selisih dari garis lurusnya menuju 0, kira-kira separuh setiap kali n dikali empat kalau n sudah besar.`]
}])
// §10.1 bagian 3. Semua angka dihitung tepat dari modelnya, tanpa undian.
define('datarLab','10.1',0,'datar-di-tengah','Taksiran ragam di puncak bukit','Ganti p dan banyaknya benih. Batangnya peluang tepat dari model binomial.',[
  [{p:0,n:0,t:0},'Peluang tumbuh 0,2','Setiap batang adalah satu kemungkinan hasil dari 24 benih. Nilai taksirannya tersebar di kiri dan kanan 0,16. Tebak dulu, apa yang terjadi kalau p = 0,5?','Pakai p = 0,5'],
  [{p:2,n:0,t:0},'Tepat di puncak','Taksirannya tidak bisa melebihi 0,25, jadi semua hasil menumpuk di satu sisi. Rumus pertama memberi ragam 0. Ragam yang sebenarnya kecil, tetapi lebih dari 0.','Pakai 200 benih'],
  [{p:2,n:2,t:1},'Lebih banyak benih','Gambarnya diperbesar ke 0,2 sampai 0,25, supaya batang di dekat puncak terpisah. Tumpukannya tetap satu sisi. Rumus orde dua sekarang cocok sampai sekitar setengah persen. Tekan “Atur sendiri”, lalu coba p = 0,45.']
],()=>[pick('p','Peluang tumbuh p',['0,2','0,45','0,5'],0)+pick('n','Banyaknya benih n',['24','80','200'],0)+pick('t','Bagian sumbu yang digambar',['0 sampai 0,25','0,2 sampai 0,25'],0),({p,n,t})=>{
  const P=[.2,.45,.5][p],N=[24,80,200][n],h=P*(1-P)
  // Hasil s dan n − s memberi taksiran yang sama, jadi peluangnya digabung.
  const M=[];for(let s=0;s<=N/2;s++)M.push([s*(N-s)/N/N,bino(N,P,s)+(s*2===N?0:bino(N,P,N-s))])
  const E=h*(1-1/N),V=sum(M.map(([v,q])=>(v-E)**2*q)),delta=h*(1-2*P)**2/N,m=Math.min(1,rapih(Math.max(...M.map(v=>v[1])))),kiriX=t?.2:0,{X,Y,latar,sumbu}=bidang(kiriX,t?.252:.26,m,{tx:t?[.2,.21,.22,.23,.24,.25]:[0,.05,.1,.15,.2,.25],ty:[0,m/2,m],lab:'taksiran untuk p(1 − p)',h:212,kiri:44,puncak:16}),buang=sum(M.filter(v=>v[0]<kiriX-1e-12).map(v=>v[1]))
  const isi=latar+M.map(([v,q])=>v>=kiriX-1e-12?garis(X(v),Y(0),X(v),Y(q),'stroke="var(--accent)" stroke-width="'+(n===0?4:n===1?2.4:1.6)+'"'):'').join('')+sumbu+(h>=kiriX?garis(X(h),8,X(h),Y(0),'stroke="var(--contrast)" stroke-width="1.8" stroke-dasharray="4 3"'):'')
  return [hint(`Tinggi batang: peluang taksiran itu. ${h>=kiriX?'Garis putus-putus: nilai p(1 − p) yang benar.':'Nilai p(1 − p) yang benar, 0,16, ada di kiri gambar.'}${buang?` Peluang hasil di kiri 0,2, yang tidak digambar, ${lisan(buang)}.`:''}${t?` Peluang taksiran sedikitnya 0,249: ${lisan(sum(M.filter(v=>v[0]>=.249-1e-12).map(v=>v[1])))}.`:''}`)+svg(312,212,isi,`Sebaran taksiran p(1 − p) untuk p = ${number(P)} dan n = ${N}. Nilai yang benar ${number(h,4)}.`)
    +metrics(['Ragam sebenarnya','≈ '+ilmiah(V),'dari model binomial'],['Rumus pertama',delta===0?'0':'≈ '+ilmiah(delta),'h′(p)² p(1 − p)/n'],p===2?['Rumus orde dua','≈ '+ilmiah(1/8/N/N),'1/(8n²)']:['Kemiringan h′(p)',number(1-2*P),'1 − 2p']),
    `Hasil s dan ${N} − s memberi taksiran yang sama, jadi peluangnya digabung menjadi satu batang. `+(p===2?`Di p = 0,5 rumus pertama gagal karena kemiringannya 0. Rumus 1/(8n²) ${number((1/8/N/N/V-1)*100,1)}% lebih besar dari ragam yang sebenarnya.`
    :p===1?`Kemiringannya hanya 0,1. Rumus pertama memberi ${number(delta/V*100,0)}% dari ragam yang sebenarnya. Dekat puncak, n harus besar supaya rumus itu cukup baik.`
    :`Kemiringannya 0,6, jauh dari 0. Rumus pertama memberi ${number(delta/V*100,1)}% dari ragam yang sebenarnya.`)]
}])

define('sepiLab','10.1',0,'tanpa-pembeli','Dua cara menaksir peluang jam kosong','Ganti rata-rata pembeli, banyaknya jam, dan cara pembeli datang. Akar MSE dihitung tepat dari modelnya.',[
  [{m:0,l:4,n:24},'Dua puluh empat jam','Rata-ratanya 4 pembeli per jam, dan pembeli datang sendiri-sendiri. Galat khas cara 1 lebih dari tiga kali galat cara 2. Tebak dulu, kalau jamnya 240, apakah cara 1 menyusul?','Pakai 240 jam'],
  [{m:0,l:4,n:240},'Sepuluh kali lebih banyak jam','Kedua galat turun dengan laju yang sama, jadi cara 1 tetap tertinggal. Cara 1 hanya bisa menyamai cara 2 dengan jauh lebih banyak jam.','Rata-rata 1 pembeli'],
  [{m:0,l:1,n:240},'Warung yang lebih sepi','Sekarang jam kosong sering terjadi, jadi cara 1 lebih banyak belajar dari setiap jam. Jaraknya mengecil.','Kembali ke 4 pembeli'],
  [{m:0,l:4,n:240},'Kembali ke 4 pembeli per jam','Sebelum modelnya diganti, catat dulu pembandingnya. Rata-rata 4 pembeli, datang sendiri-sendiri, 240 jam. Peluang jam kosong sekitar 0,0183.','Pembeli selalu berdua'],
  [{m:1,l:4,n:240},'Pembeli berpasangan','Rata-ratanya tetap 4 pembeli dan jamnya tetap 240. Sekarang yang mengikuti Poisson adalah banyaknya pasangan, rata-rata 2 per jam. Peluang jam kosong naik dari sekitar 0,0183 ke 0,1353. Taksiran cara 2 menuju angka yang salah. Karena itu akar MSE‑nya tidak menuju 0, dan menambah jam tidak menolong. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('m','Pembeli datang',['sendiri-sendiri','selalu berdua'],0)+range('l','Rata-rata pembeli per jam λ',1,6,4,' orang',1)+range('n','Banyaknya jam n',12,480,24,' jam',12),({m,l,n})=>{
  // S/n rata-rata catatan. E e^(−kS/n) punya bentuk tertutup untuk Poisson, juga kalau setiap kedatangan membawa dua orang.
  const g=m+1,L=l/g,tau=Math.exp(-L),A=(k,N)=>N*L*(Math.expm1(-g*k/N)),mse1=N=>tau*(1-tau)/N
  const mse2=m?N=>Math.exp(A(2,N))-2*tau*Math.exp(A(1,N))+tau*tau:N=>{const d=k=>N*l*(Math.expm1(-k/N)+k/N);return tau*tau*(Math.expm1(d(2))-2*Math.expm1(d(1)))}
  const a=Math.sqrt(mse1(n)),b=Math.sqrt(mse2(n)),f1=N=>Math.sqrt(mse1(N)),f2=N=>Math.sqrt(mse2(N)),M=rapih(Math.max(f1(12),f2(12))),{X,Y,latar,sumbu}=bidang(0,480,M,{tx:[0,120,240,360,480],ty:[0,M/2,M],lab:'banyaknya jam n',h:212,kiri:46,puncak:14})
  return [hint('Tegak: akar MSE, yaitu ukuran khas galatnya. Makin kecil makin baik. Garis penuh: cara 1, bagian jam yang kosong. Garis putus-putus: cara 2, dari rata-rata dan rumus Poisson.')+svg(312,212,latar+kurva(f1,X,Y,12,480)+kurva(f2,X,Y,12,480,PUTUS)+sumbu+titik(X(n),Y(a),true,'var(--accent)',5)+titik(X(n),Y(b),false,'var(--contrast)',5),`Peluang jam kosong yang benar ${kata(tau,4)}. Dengan ${n} jam, akar MSE cara 1 ${kata(a,4)} dan cara 2 ${kata(b,4)}.`)
    +metrics(['Akar MSE cara 1',bulatkan(a,4),'menuju 0'],['Akar MSE cara 2',bulatkan(b,4),m?`menuju ${kata(tau-Math.exp(-l),4)}`:'menuju 0'],m?['Taksiran cara 2 menuju',bulatkan(Math.exp(-l),4),`yang benar ${kata(tau,4)}`]:['Jam yang setara',bulatkan(Math.expm1(l)/l,1)+'×','untuk cara 1, n besar']),
    m?`Banyaknya pasangan per jam mengikuti Poisson dengan rata-rata λ/2, yaitu ${number(l/2)}. Jadi peluang jam kosong e pangkat −λ/2, ${kata(tau,4)}. Cara 2 memakai e pangkat −λ, ${kata(Math.exp(-l),4)}. ${a<b?'Di n ini cara 1 sudah lebih teliti.':'Di n ini cara 2 masih lebih teliti karena ragamnya kecil. Kalau n terus naik, cara 1 akan menang.'}`
    :`Peluang jam kosong yang benar ${kata(tau,4)}. Kedua taksiran menuju angka itu. Pada n ini MSE cara 1 sekitar ${number(a*a/b/b,2)} kali MSE cara 2. Pada n yang sangat besar, perbandingannya menuju ${number(Math.expm1(l)/l,2)}.`]
}])

// Trigamma: geser ke atas dengan rumus rekursi, lalu pakai deret asimtotiknya.
const trigamma=x=>{let s=0;while(x<40){s+=1/x/x;x++}return s+1/x+1/(2*x*x)+1/(6*x**3)-1/(30*x**5)+1/(42*x**7)}
define('gammaLab','10.1',0,'dua-penaksir-gamma','Nilai satu data di tangan dua penaksir','Ganti rata-rata dan skalanya. Lihat bentuk sebarannya dan perbandingan kedua penaksir.',[
  [{m:10,b:0},'Sebaran yang hampir simetris','Dengan μ = 10 dan β = 1, bentuknya a = 10. Rata-rata sampel hanya perlu sekitar 5% lebih banyak data daripada MLE. Tebak dulu, apa yang terjadi kalau skalanya 5?','Pakai β = 5'],
  [{m:10,b:2},'Lebih miring','Rata-ratanya sama, 10. Sekarang a = 2, dan data kecil lebih sering muncul. Supaya sama telitinya, rata-rata sampel sekarang perlu sekitar 29% lebih banyak data.','Pakai μ = 1'],
  [{m:1,b:2},'Sangat miring','Sekarang a = 0,2. Kebanyakan data sangat dekat ke 0, dan sesekali ada yang besar. 100 data dengan MLE setara dengan sekitar 525 data dengan rata-rata sampel. Tekan “Atur sendiri” untuk mencoba pasangan lain.']
],()=>[range('m','Rata-rata μ',1,10,10,'',1)+pick('b','Skala β',['1','3','5','10'],0),({m,b})=>{
  const be=[1,3,5,10][b],a=m/be,r=a*trigamma(a),f=gammaPdf(a,be),maks=a>1?f((a-1)*be)*1.12:f(.06*m)*1.1,M=rapih(maks),{X,Y,latar,sumbu}=bidang(0,3*m,M,{tx:[0,m,2*m,3*m],ty:[0,M/2,M],lab:'satu data x',h:204,kiri:46,puncak:14}),[g,pot]=kurvaBatas(f,X,Y,0,3*m,M)
  return [hint(`Kurva: kerapatan satu data. Garis putus-putus: rata-rata μ.${pot?' Kurvanya naik melewati atas gambar di dekat 0.':''}`)+svg(312,204,latar+g+sumbu+putus(X(m),14,Y(0)),`Kerapatan gamma dengan rata-rata ${m} dan skala ${be}. Bentuk a ${kata(a,3)}.`)
    +metrics(['ARE(MLE, rata-rata)',bulatkan(r,4),'a × ψ₁(a)'],['ARE(rata-rata, MLE)',bulatkan(1/r,4),'kebalikannya'],['Bentuk a',bulatkan(a,3),'μ dibagi β']),
    `ARE ini ${kata(r,4)}. Kalikan dengan 100. Jadi kalau modelnya benar dan n besar, 100 data dengan MLE setara dengan sekitar ${number(100*r,0)} data dengan rata-rata sampel.`]
}])
// §10.1 bagian 4. Undian berbenih: kode 1021, 1022, dan 1023.
const KARTU=[2,4,9,12],RATA_KARTU=(()=>{const c={};for(let i=0;i<256;i++){const s=KARTU[i&3]+KARTU[i>>2&3]+KARTU[i>>4&3]+KARTU[i>>6];c[s]=(c[s]||0)+1}return c})()
define('kartuLab','10.1',0,'undi-empat','Mengundi ulang empat kartu','Ganti banyaknya undian ulang, lalu undi lagi. Keempat datanya selalu sama.',[
  [{B:0},'Satu undian ulang','Komputer mengambil empat kartu dengan pengembalian. Kartu yang sama boleh terambil lagi, dan ada kartu yang bisa tidak terambil. Satu hasil belum cukup untuk menghitung ragam.','Undi 10 kali'],
  [{B:1},'Sepuluh undian ulang','Ini kelompok baru yang berisi sepuluh undian. Undian tunggal yang tadi tidak ikut. Dari sepuluh rata-rata, ragamnya bisa dihitung. Hasilnya masih bisa jauh dari 3,92. Tebak dulu, dengan 1.000 undian seberapa dekat?','Undi 1.000 kali'],
  [{B:3},'Seribu undian ulang','Batangnya mengikuti titik-titik, yaitu peluang tepat dari 256 urutan. Ragamnya mendekati 3,92.','Undi 10.000 kali'],
  [{B:4},'Sepuluh ribu undian ulang','Bentuknya makin jelas, tetapi lebarnya tetap. Menambah undian tidak membuat rata-rata empat pelanggan lebih teliti. Tekan “Atur sendiri” untuk mengundi lagi.']
],()=>{let k=0,dulu=0;return [pick('B','Banyaknya undian ulang B',['1','10','100','1.000','10.000'],3)+undi(),({B},aksi)=>{
  if(B!==dulu)k=0;dulu=B
  if(aksi==='undi')k++
  const b=[1,10,100,1000,10000][B],u=acak(1021,B*1000+k),c={};let akhir=[],s1=0,s2=0
  for(let i=0;i<b;i++){akhir=seq(4,()=>KARTU[Math.floor(4*u())]);const s=sum(akhir);c[s]=(c[s]||0)+1;s1+=s/4;s2+=s*s/16}
  const r=s1/b,v=b>1?Math.max(0,(s2-b*r*r)/(b-1)):NaN,S=Object.keys(RATA_KARTU).map(Number),M=Math.min(1,rapih(Math.max(...S.map(s=>Math.max(RATA_KARTU[s]/256,(c[s]||0)/b)))*1.02)),{X,Y,latar,sumbu}=bidang(1.5,12.5,M,{tx:[2,4,6,8,10,12],ty:[0,M/2,M],lab:'rata-rata satu undian ulang, menit',h:216,kiri:46,puncak:14})
  const isi=latar+S.map(s=>c[s]?kotak(X(s/4)-2.4,Y(c[s]/b),4.8,Y(0)-Y(c[s]/b),UNGU):'').join('')+sumbu+S.map(s=>`<circle cx="${X(s/4).toFixed(1)}" cy="${Y(RATA_KARTU[s]/256).toFixed(1)}" r="2.2" fill="#fff" stroke="var(--contrast)" stroke-width="1.5"/>`).join('')
  return [hint('Batang: bagian undian yang memberi rata-rata itu. Titik: peluang tepatnya, dari 256 urutan.')+svg(312,216,isi,`${number(b)} undian ulang dari 2, 4, 9, dan 12. Rata-rata hasilnya ${kata(r,3)}.`)
    +metrics(['Rata-rata hasil',bulatkan(r,3),'idealnya 6,75'],['Ragam hasil',b>1?bulatkan(v,3):'belum ada',b>1?'pembagi B − 1':'perlu B ≥ 2'],['Ragam ideal','≈ 3,922','dari 256 urutan']),
    `Undian terakhir berisi ${daftar(akhir.map(x=>number(x)))}, dengan rata-rata ${number(rata(akhir))}. Ini putaran ke-${k+1} untuk B = ${number(b)}. Mengganti B memulai kelompok undian yang lain, dari putaran pertama.`]
}]})

define('ragamLab','10.1',0,'tabel-bootstrap','Empat angka untuk ragam yang sama','Ganti hasil datamu, peluang yang sebenarnya, atau banyaknya undian ulang.',[
  [{s:6,p:0,B:1},'Proporsimu tepat sama dengan p','Dari 24 benih, 6 tumbuh, dan peluang yang benar memang 1/4. Nilai bootstrap ideal lalu sama persis dengan ragam yang sebenarnya. Hasil dengan 1.000 undian berbeda sedikit karena undian.','Pindah ke puncak'],
  [{s:12,p:1,B:1},'Kemiringan nol','Dengan 12 dari 24 dan p = 1/2, rumus delta pertama memberi 0. Yang digambar di sini adalah rumus orde dua. Keempat angka kembali berdekatan.','Data yang kurang mewakili'],
  [{s:9,p:0,B:1},'Data meleset','Peluang yang benar 1/4, tetapi kebetulan 9 benih tumbuh. Semua cara yang hanya memakai data ikut meleset. Tebak dulu, apakah 10.000 undian menolong?','Pakai 10.000 undian'],
  [{s:9,p:0,B:2},'Undian tidak mengganti data','Di undian contoh ini, hasilnya lebih dekat ke nilai ideal untuk data ini. Nilai idealnya sendiri tetap jauh dari ragam yang sebenarnya. Tekan “Atur sendiri” untuk mencoba hasil lain.']
],()=>{let k=0,dulu='';return [range('s','Yang tumbuh dari 24 benih',0,24,6,' benih',1)+pick('p','Peluang yang sebenarnya p',['1/4','1/2','2/3'],0)+pick('B','Undian ulang B',['100','1.000','10.000'],1)+undi(),({s,p,B},aksi)=>{
  if(s+'|'+B!==dulu)k=0;dulu=s+'|'+B
  if(aksi==='undi')k++
  const N=24,P=[.25,.5,2/3][p],ph=s/N,b=[100,1000,10000][B],g=x=>x*(1-x),ragamG=q=>{const e=g(q)*(1-1/N);return sum(seq(N+1,j=>bino(N,q,j)*(g(j/N)-e)**2))}
  const u=acak(1022,B*100000+s*1000+k);let a=0,c=0;for(let i=0;i<b;i++){let t=0;for(let j=0;j<N;j++)if(N*u()<s)t++;const v=g(t/N);a+=v;c+=v*v}
  const mc=(c-a*a/b)/(b-1),delta=s*2===N?1/8/N/N:g(ph)*(1-2*ph)**2/N,nilai=[['Delta',delta],[`Undian, B = ${number(b)}`,mc],['Undian, ideal',ragamG(ph)],['Sebenarnya',ragamG(P)]]
  const ujung=Math.max(3,Math.ceil(Math.max(...nilai.map(v=>v[1]*1000))-1e-9)),X=skala(0,ujung,16,296),isi=seq(ujung+1,v=>garis(X(v),4,X(v),182,'stroke="var(--line)"')+teks(X(v),200,number(v),tengah+' font-size="13"')).join('')+nilai.map(([n,v],i)=>teks(18,18+i*45,n,'font-size="13"')+kotak(16,23+i*45,X(v*1000)-16,18,i===3?EMAS:UNGU)).join('')+garis(16,4,16,182,'stroke="var(--ink)"')+teks(156,219,'ragam × 1.000',tengah+' font-size="13" class="q"')
  return [hint(`Tiga batang pertama hanya memakai data, yaitu ${s} dari 24. Batang terakhir memakai p yang sebenarnya.${ujung>3?` Sumbunya diperpanjang sampai ${ujung} supaya semua batang muat.`:''}`)+svg(312,224,isi,nilai.map(([n,v])=>`${n} ${number(v*1000,3)} per seribu`).join('. ')+'.')
    +metrics(...nilai.map(([n,v],i)=>[n,bulatkan(v*1000,3),'per 1.000'])),
    (s===0||s===N?`Semua kartunya sama, jadi setiap undian ulang memberi hasil yang sama. Karena itu ketiga cara yang memakai data memberi ragam 0. Angka 0 itu menunjukkan datanya belum pernah memuat hasil yang lain. Ragam yang sebenarnya tetap lebih dari 0.`
    :s*2===N?`Proporsi datanya 1/2, jadi rumus delta pertama memberi 0. Di sini dipakai rumus orde dua, 1/(8n²).`
    :`Rumus delta pertama memakai proporsi data, ${kata(ph,3)}. ${Math.abs(ph-P)<1e-9?'Karena proporsi itu sama dengan p, nilai idealnya sama dengan yang sebenarnya.':'Proporsi itu berbeda dari p, jadi ketiga batang pertama bisa menjauh bersama-sama.'}`)+` Ini putaran ke-${k+1} untuk data dan B ini.`]
}]})

const SEMBILAN=[-1.81,.63,2.22,2.41,2.95,4.16,4.24,4.53,5.09]
define('sembilanLab','10.1',0,'undi-sembilan','Mengundi S² dari tiga sumber','Ganti sumber undian dan banyaknya undian ulang. Setiap undian berisi sembilan angka.',[
  [{a:1,B:1},'Dari kurva normal yang dicetak di buku','Setiap undian berisi sembilan angka dari n(2,71; 4,82), lalu dihitung S²-nya. Ragam dari 1.000 nilai S² itu berada di sekitar 5,81. Buku mencetak 4,33.','Undi 20.000 kali'],
  [{a:1,B:2},'Undian diperbanyak','Galat undian khasnya turun dari sekitar 0,34 menjadi sekitar 0,08. Hasilnya tetap di sekitar 5,81, sama dengan rumus normal. Undian tambahan tidak membawanya ke 4.','Pakai ragam MLE'],
  [{a:2,B:2},'Ragam MLE','Ragam MLE memakai pembagi 9, sekitar 4,285. Sasarannya turun menjadi sekitar 4,59. Di sini kita mengundi sembilan angka 20.000 kali, dan galat undian khasnya sekitar 0,061. Buku mengulangnya 1.000 kali. Dengan ulangan sesedikit itu galatnya sekitar 0,27, jadi hasil seperti 4,33 tidak aneh.','Undi dari datanya'],
  [{a:0,B:2},'Dari sembilan data itu sendiri','Tanpa model normal, sasarannya sekitar 4,52. Bentuknya ikut dipengaruhi data −1,81 yang letaknya agak jauh. Tekan “Atur sendiri” untuk mengundi lagi.']
],()=>{let k=0,dulu='';return [pick('a','Sumber undian',['sembilan data','normal, ragam 4,82','normal, ragam MLE'],1)+pick('B','Undian ulang B',['100','1.000','20.000'],1)+undi(),({a,B},aksi)=>{
  if(a+'|'+B!==dulu)k=0;dulu=a+'|'+B
  if(aksi==='undi')k++
  const b=[100,1000,20000][B],u=acak(1023,(a*3+B)*1000+k),m=rata(SEMBILAN),q2=rata(SEMBILAN.map(x=>(x-m)**2)),q4=rata(SEMBILAN.map(x=>(x-m)**4)),v=[q2,4.82,q2][a],s=Math.sqrt(v)
  const sasaran=a?v*v/4:(q4-.75*q2*q2)/9,V=seq(b,()=>{let t=0,w=0;for(let j=0;j<9;j++){const x=a?s*normalAcak(u):SEMBILAN[Math.floor(9*u())]-m;t+=x;w+=x*x}return (w-t*t/9)/8}),vb=ragam(V),e=rata(V)
  // Galat khas ragam dari B nilai, dihitung dari momen keempat undian itu sendiri.
  const mo4=rata(V.map(x=>(x-e)**4)),gal=Math.sqrt(Math.max(0,mo4-vb*vb)/b),[c,luar]=kelas(V,0,20,40),M=rapih(Math.max(...c)/b/.5*1.05),{X,Y,latar,sumbu}=bidang(0,20,M,{tx:[0,5,10,15,20],ty:[0,M/2,M],lab:'S² dari satu undian',h:208,kiri:46,puncak:14})
  return [hint(`Histogram ${number(b)} nilai S². Luas semua batang adalah bagian undian yang masuk ke gambar.${luar?` ${number(luar)} nilai yang besarnya 20 atau lebih tidak digambar.`:''}`)+svg(312,208,latar+batangKelas(c,b,0,20,X,Y)+sumbu,`Histogram ${number(b)} nilai S² dari undian. Ragamnya ${kata(vb,3)}.`)
    +metrics(['Ragam hasil undian',bulatkan(vb,3),`B = ${number(b)}`],['Sasaran, B → ∞',bulatkan(sasaran,3),a?'2σ⁴/8':'dari sembilan data'],['Galat undian khas',bulatkan(gal,3),'dari undian ini']),
    `Jarak hasil ini dari sasarannya ${kata(Math.abs(vb-sasaran),3)}. Galat undian mengecil kalau B naik, karena yang dihitung ragam dari lebih banyak nilai S². Jarak sasarannya dari ragam yang sebenarnya, 4, tidak ikut berubah. Ini putaran ke-${k+1} untuk pilihan ini.`]
}]})
// §10.2. Semua angka dihitung langsung, tanpa undian.
define('dorongLab','10.2',0,'dorong','Mendorong data paling besar','Pilih banyaknya data yang didorong dan seberapa jauh. Data lain tetap di tempatnya.',[
  [{n:0,m:1,d:1},'Satu data didorong','Angka 9 menjadi 109. Mediannya tetap 6. Rata-ratanya pindah sejauh sepertujuh dari dorongannya. Tebak dulu, berapa data yang harus didorong sampai mediannya ikut pindah?','Dorong 3 data'],
  [{n:0,m:3,d:1},'Tiga data','Mediannya masih 6, karena data keempat belum disentuh.','Dorong 4 data'],
  [{n:0,m:4,d:1},'Empat data','Sekarang data keempat ikut didorong, dan mediannya pindah sejauh dorongan penuh.','Dorong lebih jauh'],
  [{n:0,m:4,d:2},'Tidak ada batasnya','Dorongannya menjadi 1.000, dan mediannya ikut. Jadi untuk 7 data, 4 data sudah merusak median dan 3 data masih aman. Tekan “Atur sendiri”, lalu coba 8 data.']
],()=>[pick('n','Banyaknya data',['7 data','8 data'],0)+range('m','Data terbesar yang didorong',0,7,1,' data',1)+pick('d','Jauhnya dorongan',['10','100','1.000'],1),({n,m,d})=>{
  const N=n+7,q=m,D=[10,100,1000][d],x=seq(N,i=>i+3+(i>=N-q?D:0)),med=a=>N%2?a[(N-1)/2]:(a[N/2-1]+a[N/2])/2,awal=seq(N,i=>i+3),me0=med(awal),r0=rata(awal),geserM=j=>(med(seq(N,i=>i+3+(i>=N-j?D:0)))-me0)/D
  const {X,Y,latar,sumbu}=bidang(-.5,N+.5,1,{tx:seq(N+1,i=>i),ty:[0,.5,1],lab:'banyaknya data yang didorong',h:212,kiri:40,puncak:14}),kiriM=-5,kananR=5
  return [hint('Tegak: perpindahan taksiran dibagi jauhnya dorongan. Bulat penuh: rata-rata. Kotak kosong: median.')+svg(312,212,latar+kotak(X(q)-13,14,26,Y(0)-14,'fill="var(--selected)"')+sumbu+seq(N+1,j=>titik(X(j)+kananR,Y(j/N),true,'var(--accent)',4)+kotak(X(j)+kiriM-4,Y(geserM(j))-4,8,8,'fill="#fff" stroke="var(--contrast)" stroke-width="2"')).join(''),`Dari ${N} data, ${q} data terbesar didorong sejauh ${number(D)}. Rata-rata pindah ${kata(q*D/N,2)}, median pindah ${number(med(x)-me0)}.`)
    +metrics(['Rata-rata',bulatkan(rata(x),2),`semula ${number(r0)}`],['Median',number(med(x)),`semula ${number(me0)}`],['Yang merusak median',`${Math.ceil(N/2)} dari ${N}`,`aman sampai ${Math.ceil(N/2)-1}`]),
    `Datanya sekarang ${daftar(x.map(v=>number(v)))}.${N===8&&q===4?' Dengan 8 data, median adalah rata-rata dua data tengah. Satu di antaranya ikut pindah, jadi mediannya pindah separuh dorongan.':''}`]
}])

define('cemarLab','10.2',0,'cemar-berapa','Berapa persen pencemaran yang membalik pemenangnya?','Ganti bagian data yang tercemar dan lebarnya pencemar. Kedua sumber berpusat di tempat yang sama.',[
  [{c:0,t:0},'Data bersih','Semua data normal dengan simpangan baku 1. Pada sampel besar, ragam asimtotik rata-rata 1 dan median sekitar 1,57. Tebak dulu, dengan 5% pencemaran siapa yang menang?','Pakai 5%'],
  [{c:5,t:0},'Lima persen','Pencemarnya punya simpangan baku 3. Ragam asimtotik rata-rata naik 40%, ragam asimtotik median hanya sekitar 7%. Rata-rata masih menang, 1,4 lawan sekitar 1,68.','Pakai 15%'],
  [{c:15,t:0},'Lima belas persen','Sekarang median lebih teliti. Kedua garis berpotongan di sekitar 10%.','Pencemar lebih lebar'],
  [{c:15,t:2},'Simpangan baku pencemar 10','Ragam asimtotik rata-rata melonjak menjadi sekitar 15,9, jadi titik penuhnya keluar dari atas gambar. Ragam asimtotik median hanya naik ke sekitar 2,1. Tekan “Atur sendiri” untuk mencari titik potong lain.']
],()=>[range('c','Bagian yang tercemar δ',0,30,0,'%',1)+pick('t','Simpangan baku pencemar',['3','5','10'],0),({c,t})=>{
  const d=c/100,T=[3,5,10][t],vr=q=>1-q+q*T*T,vm=q=>Math.PI/2/(1-q+q/T)**2,M=4,{X,Y,latar,sumbu}=bidang(0,.3,M,{tx:[0,.1,.2,.3],ty:[0,1,2,3,4],lab:'bagian yang tercemar δ',h:220,kiri:34,puncak:14,fx:v=>number(v*100)+'%'}),[g,pot]=kurvaBatas(vr,X,Y,0,.3,M),a=vr(d),b=vm(d)
  let lo=0,hi=.3;for(let i=0;i<60;i++){const q=(lo+hi)/2;if(vr(q)<vm(q))lo=q;else hi=q}
  return [hint(`Tegak: ragam asimtotik, yaitu ragam kurva limit untuk galat yang dikali √n. Garis penuh: rata-rata. Garis putus-putus: median.${a>M?` Titik penuh berada di atas gambar, pada ${number(a,2)}.`:pot?' Garis rata-rata melewati atas gambar.':''}`)+svg(312,220,latar+kurva(vm,X,Y,0,.3,PUTUS)+g+sumbu+(a<=M?titik(X(d),Y(a),true,'var(--accent)',5):'')+titik(X(d),Y(b),false,'var(--contrast)',5),`Dengan ${c}% pencemaran, ragam asimtotik rata-rata ${kata(a,3)} dan ragam asimtotik median ${kata(b,3)}.`)
    +metrics(['Ragam asimtotik rata-rata',bulatkan(a,3),'galat × √n'],['Ragam asimtotik median',bulatkan(b,3),'galat × √n'],['ARE(median, rata-rata)',bulatkan(a/b,3),a>b?'median menang':'rata-rata menang']),
    `Di gambar ini, dari 0 sampai 30%, kedua garis untuk simpangan baku ${T} berpotongan di sekitar ${number(lo*100,2)}%. Di kiri titik itu rata-rata lebih teliti, di kanannya median.`]
}])

const SEBELAS=[-1.28,-.96,-.46,-.44,-.26,-.21,-.063,.39,3,6]
// Akar jumlah ψ Huber dengan membagi dua. Jumlahnya turun terhadap θ. Untuk sebelas data akarnya tunggal.
const huberAkar=(x,k)=>{let a=Math.min(...x),b=Math.max(...x);for(let i=0;i<200;i++){const c=(a+b)/2;if(sum(x.map(v=>Math.max(-k,Math.min(k,v-c))))>0)a=c;else b=c}return (a+b)/2}
define('huberLab','10.2',0,'huber-sebelas','Membatasi tarikan data yang jauh','Geser k, atau dorong data yang paling besar. Sepuluh data lainnya tetap.',[
  [{k:20,x:9},'Batas 10 mm','Dengan k = 10 tidak ada tarikan yang dipotong. Hasilnya sama dengan rata-rata. Tebak dulu, ke mana hasilnya pindah kalau k = 2?','Pakai k = 2'],
  [{k:4,x:9},'Batas 2 mm','Data 3, 6, dan 9 terlalu jauh, jadi masing-masing hanya menarik sekuat 2. Hasilnya turun ke sekitar 0,34.','Dorong data terbesar'],
  [{k:4,x:30},'Data terbesar di 30','Rata-ratanya naik dari 1,34 menjadi 3,25. Hasil Huber tidak bergerak sama sekali, karena tarikan data itu sudah dibatasi.','Perkecil k'],
  [{k:1,x:30},'Batas 0,5 mm','Hasilnya makin dekat ke median. Tarikan yang dipotong makin banyak. Tekan “Atur sendiri” untuk mencoba k lain.']
],()=>[range('k','Batas k, dalam setengah mm',1,20,20,' × 0,5 mm',1)+range('x','Letak data terbesar',7,30,9,' mm',1),({k,x})=>{
  const K=k/2,D=[...SEBELAS,x],h=huberAkar(D,K),m=rata(D),med=-.21,luar=D.filter(v=>Math.abs(v-h)>K+1e-9),X=skala(-2,30,14,300),Yb=136,tingkat=[],a=Math.max(-2,h-K),b=Math.min(30,h+K)
  const penanda=(v,y,t,c,f)=>garis(X(v),y-4,X(v),Yb+22,`stroke="${c}" stroke-width="1.8"${f?' stroke-dasharray="4 3"':''}`)+garis(X(v),y-4,104,y-4,`stroke="${c}" stroke-width="1.2"`)+teks(109,y,t,'font-size="13"')
  // Titik yang berdekatan disusun ke atas. Letak mendatarnya tidak diubah.
  const naik=D.map(v=>{let t=0;while((tingkat[t]||[]).some(w=>Math.abs(X(w)-X(v))<8.6))t++;(tingkat[t]=tingkat[t]||[]).push(v);return t})
  const isi=kotak(X(a),70,X(b)-X(a),Yb-48,'fill="var(--selected)"')+garis(14,Yb+22,300,Yb+22,'stroke="var(--ink)"')+[0,5,10,15,20,25,30].map(v=>garis(X(v),Yb+22,X(v),Yb+27,'stroke="var(--ink)"')+teks(X(v),Yb+42,number(v),tengah+' font-size="13"')).join('')+teks(157,Yb+60,'selisih, mm',tengah+' font-size="13" class="q"')
    +penanda(med,54,'median','var(--ink)',true)+penanda(h,36,'Huber','var(--contrast)')+penanda(m,18,'rata-rata','var(--accent)',true)+D.map((v,i)=>titik(X(v),Yb+10-naik[i]*10.5,Math.abs(v-h)<=K+1e-9,'var(--accent)',3.4)).join('')
  return [hint('Daerah berwarna: jarak paling jauh k dari hasil Huber. Titik penuh: tarikannya utuh. Titik kosong: tarikannya dibatasi di k. Titik disusun ke atas supaya kesebelasnya terlihat. Tingginya tidak bermakna.'+(Math.abs(X(h)-X(m))<2?' Garis Huber dan garis rata-rata bertumpuk.':Math.abs(X(h)-X(med))<2?' Garis Huber dan garis median hampir bertumpuk.':''))+svg(312,200,isi,`Sebelas selisih. Dengan k = ${number(K)}, hasil Huber ${kata(h,4)}, median −0,21, rata-rata ${kata(m,3)}. ${luar.length} data dibatasi.`)
    +metrics(['Huber, k = '+number(K),bulatkan(h,4),'mm'],['Median','−0,21','mm'],['Rata-rata',bulatkan(m,3),'mm']),
    luar.length?`${luar.length} data dibatasi: ${daftar(luar.map(v=>number(v)))}. Masing-masing menarik sekuat ${number(K)}, seolah jaraknya hanya ${number(K)} mm.`:'Tidak ada data yang dibatasi. Semua tarikan sebanding dengan jaraknya, jadi hasilnya sama dengan rata-rata.']
}])

// Ragam asimtotik Huber untuk sebaran dengan skala 1: normal, logistik, eksponensial ganda.
const ragamHuber=(s,k)=>{
  if(s===0){const P=pusat(k);return (P-2*k*gauss(k)+k*k*2*ekorZ(k))/P/P}
  if(s===2){const e=Math.exp(-k),P=-Math.expm1(-k);return (2-e*(2*k+2))/P/P}
  const P=Math.tanh(k/2),f=x=>x*x/(4*Math.cosh(x/2)**2),n=200,d=k/n;let t=f(0)+f(k);for(let i=1;i<n;i++)t+=(i%2?4:2)*f(i*d)
  return (2*t*d/3+k*k*(1-P))/P/P
}
// Nilai yang hampir 1 tetapi belum 1 tidak ditulis 1.
const dekat1=r=>r<1&&r>=.9995?'> 0,999':bulatkan(r,3).replace('<','&lt;')
define('kLab','10.2',0,'pilih-k','Memilih k untuk tiga sebaran','Geser k dan ganti sebarannya. Skala setiap sebaran 1.',[
  [{s:0,k:15},'Data normal, k = 1,5','Lawan rata-rata, Huber kalah sekitar 4%. Lawan median, ia menang jauh. Tebak dulu, apa yang terjadi kalau ekor datanya lebih tebal?','Eksponensial ganda'],
  [{s:2,k:15},'Ekor tebal','Sekarang Huber mengalahkan rata-rata, tetapi kalah dari median. Di sebaran ini median adalah MLE.','Pakai k = 0,5'],
  [{s:2,k:5},'Batas yang lebih ketat','Dengan k kecil, Huber mendekati median, jadi kekalahannya mengecil. Untuk data normal, k sekecil ini lebih mahal. Tekan “Atur sendiri” untuk membandingkan.']
],()=>[pick('s','Sebaran',['normal','logistik','eksponensial ganda'],0)+range('k','Batas k',1,40,15,' × 0,1',1),({s,k})=>{
  const K=k/10,vr=[1,Math.PI**2/3,2][s],vm=[Math.PI/2,4,1][s],v=ragamHuber(s,K),{X,Y,latar,sumbu}=bidang(0,4,2,{tx:[0,1,2,3,4],ty:[0,.5,1,1.5,2],lab:'batas k',h:216,kiri:38,puncak:14})
  return [hint('Tegak: ARE(Huber, pesaing). Garis penuh: lawan rata-rata. Garis putus-putus: lawan median. Di atas 1 berarti Huber lebih efisien.')+svg(312,216,latar+garis(38,Y(1),300,Y(1),'stroke="var(--ink)" stroke-width="1.4"')+kurva(q=>vr/ragamHuber(s,q),X,Y,.1,4)+kurva(q=>vm/ragamHuber(s,q),X,Y,.1,4,PUTUS)+sumbu+titik(X(K),Y(vr/v),true,'var(--accent)',5)+titik(X(K),Y(vm/v),false,'var(--contrast)',5),`Untuk k = ${number(K)}, ARE Huber lawan rata-rata ${kata(vr/v,3)} dan lawan median ${kata(vm/v,3)}.`)
    +metrics(['Lawan rata-rata',dekat1(vr/v),vr>v?'Huber menang':'rata-rata menang'],['Lawan median',dekat1(vm/v),vm>v?'Huber menang':'median menang'],['Ragam Huber',bulatkan(v,3),'asimtotik']),
    s===0?'Untuk data normal, rata-rata adalah MLE. Karena itu garis penuhnya tidak pernah melewati 1. Ia mendekati 1 kalau k besar.'
    :s===1?'Untuk data logistik, ada k yang mengalahkan keduanya. Di sekitar k = 1,5 Huber lebih efisien daripada rata-rata dan median.'
    :'Untuk eksponensial ganda, median adalah MLE. Karena itu garis putus-putusnya tidak pernah melewati 1. Ia mendekati 1 kalau k kecil.']
}])
// §10.3. Undian berbenih: kode 1031 (statistik loket) dan 1032 (uji Huber).
// Statistik rasio likelihood Poisson: y orang, m rata-rata jumlahnya menurut H₀.
const lrtPoi=(y,m)=>{const t=2*(m-y+(y?y*Math.log(y/m):0));return Math.abs(t)<1e-12?0:t}
const KRITIS={20:1.6423744151498164,10:2.705543454095404,5:3.841458820694124,1:6.634896601021214}
const ekorChi1=t=>t<=0?1:2*ekorZ(Math.sqrt(t))
// Kuantil eksak: nilai statistik terkecil yang peluang kumulatifnya sedikitnya q.
const kuantilLrt=(m,q)=>{const a=seq(Math.ceil(m+14*Math.sqrt(m)+30),y=>[lrtPoi(y,m),poi(m,y)]).sort((x,y)=>x[0]-y[0]);let s=0;for(const [t,p] of a){s+=p;if(s>=q-1e-13)return [t,s]}return a.at(-1)}
define('histLab','10.3',0,'gambar-10-3-1','Histogram statistik dan kurva χ²','Ganti banyaknya menit, pilih satu persentil, lalu undi lagi. Setiap undian adalah satu percobaan penuh dengan λ₀ = 5.',[
  [{n:2,q:2},'25 menit, 10.000 percobaan','Setiap percobaan menghasilkan jumlah orang dari model Poisson, lalu satu nilai statistik. Histogramnya mengikuti kurva χ² dengan derajat bebas 1. Tebak dulu, kalau waktunya hanya 1 menit, apa yang berubah?','Pakai 1 menit'],
  [{n:0,q:2},'Satu menit','Jumlah orangnya tetap bisa 0, 1, 2, dan seterusnya. Tetapi hanya beberapa jumlah yang sering muncul, dan setiap jumlah memberi satu nilai statistik. Karena itu histogramnya berlubang.','Lihat ekor yang jauh'],
  [{n:2,q:3},'Persentil 99%, 25 menit','Di ekor yang jauh, nilai statistiknya berjarak lebar. Persentil undian bisa jatuh di salah satu nilai yang bersebelahan. Tekan “Atur sendiri”, lalu undi beberapa kali.']
],()=>{let k=0,dulu=2;return [pick('n','Banyaknya menit n',['1','5','25','100'],2)+pick('q','Persentil',['80%','90%','95%','99%'],2)+undi('Undi 10.000 lagi'),({n,q},aksi)=>{
  if(n!==dulu)k=0;dulu=n
  if(aksi==='undi')k++
  const N=[1,5,25,100][n],m=5*N,Q=[.8,.9,.95,.99][q],c=[KRITIS[20],KRITIS[10],KRITIS[5],KRITIS[1]][q],B=10000,u=acak(1031,n*1000+k)
  // Jumlah n menit diundi langsung dari Poisson(5n). Sebarannya sama dengan menjumlahkan n menit.
  const T=seq(B,()=>lrtPoi(poissonAcak(u,m),m)).sort((a,b)=>a-b),qs=T[Math.ceil(Q*B)-1],[qe,cdf]=kuantilLrt(m,Q),[isiK,luar]=kelas(T,0,8,20),f=x=>x<=0?Infinity:Math.exp(-x/2)/Math.sqrt(2*Math.PI*x)
  const M=Math.max(1.2,rapih(Math.max(...isiK)/B/.4*1.02)),{X,Y,latar,sumbu}=bidang(0,8,M,{tx:[0,2,4,6,8],ty:[0,M/2,M],lab:'nilai statistik −2 log Λ',h:214,kiri:46,puncak:14}),[g]=kurvaBatas(f,X,Y,1e-6,8,M,'stroke="var(--contrast)" stroke-width="2.6"',800)
  return [hint(`Batang: bagian dari 10.000 undian, dibagi lebar batangnya. Garis: kepadatan χ² dengan derajat bebas 1, yang naik tanpa batas di dekat 0.${luar?` ${number(luar)} undian bernilai 8 atau lebih dan tidak digambar.`:''}`)+svg(312,214,latar+batangKelas(isiK,B,0,8,X,Y)+g+sumbu+(qs<8?putus(X(qs),16,Y(0)):''),`Histogram 10.000 nilai statistik untuk ${N} menit dan kurva kepadatan χ². Persentil ${number(Q*100)} persen dari undian ${kata(qs,3)}.`)
    +metrics([`Undian, ${number(Q*100)}%`,bulatkan(qs,3),'garis tegak'],['Eksak',bulatkan(qe,3),'dari Poisson'],['χ², batas limit',bulatkan(c,3),'derajat bebas 1']),
    `Menurut H₀, peluang statistiknya tepat 0 ${kata(poi(m,m),4)}, yaitu kalau jumlah orangnya tepat ${number(m)}. Peluang eksak mendapat nilai sampai dengan ${number(qe,3)} ${lisan(cdf).replace(/^(?=\d)/,'sekitar ')}. Ini putaran ke-${k+1} untuk n = ${N}.`]
}]})

define('loketLab','10.3',0,'ukuran-loket','Seberapa sering uji ini salah menolak?','Ganti banyaknya menit, rata-rata menurut H₀, dan taraf yang dijanjikan. Semua peluang dihitung tepat dari model Poisson.',[
  [{n:2,l:2,a:2},'25 menit, janji 5%','Batang berwarna emas adalah jumlah orang yang membuat kita menolak H₀. Jumlah peluangnya sekitar 4,9%, dekat dengan janji. Tebak dulu, kalau hanya 1 menit, apakah tetap dekat?','Pakai 1 menit'],
  [{n:0,l:2,a:2},'Satu menit','Peluangnya sekitar 7,2%. Uji ini salah menolak lebih sering dari yang dijanjikan.','Pakai 5 menit'],
  [{n:1,l:2,a:2},'Lima menit','Sekarang sekitar 4,5%, di bawah janji. Jadi ukurannya melompat ke atas dan ke bawah, lalu mendekat ketika n besar.','Loket yang jauh lebih sepi'],
  [{n:2,l:0,a:2},'Rata-rata 0,2 orang per menit','Waktunya kembali 25 menit, tetapi jumlah yang diharapkan hanya 5 orang. Hasilnya sama dengan 1 menit di loket yang ramai. Tekan “Atur sendiri” untuk mencari pasangan lain.']
],()=>[pick('n','Banyaknya menit n',['1','5','25','100'],2)+pick('l','Rata-rata menurut H₀, orang per menit',['0,2','1','5'],2)+pick('a','Taraf yang dijanjikan',['20%','10%','5%','1%'],2),({n,l,a})=>{
  const N=[1,5,25,100][n],L=[.2,1,5][l],m=N*L,A=[20,10,5,1][a],c=KRITIS[A],top=Math.ceil(m+14*Math.sqrt(m)+30),tolak=y=>lrtPoi(y,m)>c
  const R=seq(top,y=>y).filter(tolak),s=sum(R.map(y=>poi(m,y))),bwh=R.filter(y=>y<m),ats=R.find(y=>y>=m),sd=Math.sqrt(m),p=Math.max(0,Math.floor(m-4.2*sd-1)),r=Math.max(6,Math.ceil(m+4.4*sd)),P=seq(r-p+1,i=>poi(m,p+i)),sisa=sum(seq(top,y=>y).filter(y=>y<p||y>r).map(y=>poi(m,y)))
  const gam=petaBatang(P,p,{lab:`jumlah orang dalam ${N} menit`,warna:y=>tolak(y)?EMAS:UNGU,h:214,alt:`Peluang setiap jumlah orang menurut H₀. Ditolak kalau ${bwh.length?`paling banyak ${bwh.at(-1)} atau `:''}paling sedikit ${ats}. Ukuran ujinya ${kata(s,4)}.`})
  return [hint(`Tinggi batang: peluang menurut H₀. Emas: H₀ ditolak. Ungu: tidak ditolak.${sisa>0?` Peluang jumlah di luar gambar ${ekorTeks(sisa)}.`:''}`)+gam
    +metrics(['Ditolak kalau',(bwh.length?bwh.at(-1)?`≤ ${number(bwh.at(-1))} atau `:'0 atau ':'')+`≥ ${number(ats)}`,'orang'],['Ukuran sebenarnya',kiraKecil(s),`janjinya ${number(A/100,2)}`],['Diharapkan',number(m),'orang, n × λ₀']),
    `${s>A/100?`Peluang salah menolak ${kata(s/(A/100),2)} kali janjinya.`:`Peluang salah menolak ${kata(s/(A/100),2)} kali janjinya, jadi masih di bawahnya.`}${bwh.length?'':' Di ujung bawah tidak ada jumlah yang ditolak. Bahkan 0 orang belum melewati batas.'} Yang menentukan hanya hasil kali n × λ₀, di sini ${number(m)}.`]
}])

const ekorChi3=t=>t<=0?1:gammaInc(1.5,t/2)[1]
define('rasaLab','10.3',0,'lima-rasa','Apakah dua kelompok ini seragam di dalamnya?','Ubah banyaknya pembeli setiap rasa. Garis putus-putus adalah jumlah yang diharapkan menurut H₀.',[
  [{a:20,b:10,c:15,d:12,e:8},'65 pembeli','Rata-rata tiga rasa buah 15, dan rata-rata dua rasa susu 10. Statistiknya sekitar 4,20, di bawah batas 7,815. Tebak dulu, bagaimana kalau semua jumlahnya dikali empat?','Kalikan empat'],
  [{a:80,b:40,c:60,d:48,e:32},'260 pembeli, perbandingan sama','Persentasenya tidak berubah, tetapi statistiknya ikut dikali empat. Selisih persentase yang sama lebih meyakinkan kalau datanya lebih banyak.','Semua cocok'],
  [{a:15,b:15,c:15,d:10,e:10},'Tepat seperti H₀','Setiap jumlah sama dengan rata-rata kelompoknya. Statistiknya 0, nilai terkecil yang mungkin.','Satu rasa tidak laku'],
  [{a:25,b:20,c:0,d:10,e:10},'Jumlah nol','Rasa buah tetap berjumlah 45, jadi rata-ratanya tetap 15. Nanas menyumbang 0 ke statistik. Mangga dan jeruk sekarang di atas 15, jadi keduanya menyumbang angka positif. Statistiknya naik ke sekitar 37,05. Tekan “Atur sendiri” untuk mencoba jumlah lain.']
],()=>[[['a','Mangga',20],['b','Jeruk',10],['c','Nanas',15],['d','Cokelat',12],['e','Vanila',8]].map(([n,t,v])=>range(n,t,0,80,v,' orang',1)).join(''),({a,b,c,d,e})=>{
  const y=[a,b,c,d,e],n=sum(y),m=[1,1,1].map(()=>(a+b+c)/3).concat([1,1].map(()=>(d+e)/2)),nama=['Mangga','Jeruk','Nanas','Cokelat','Vanila']
  if(!n)return [hint('Belum ada pembeli, jadi tidak ada yang bisa digambar.')+svg(312,206,teks(156,100,'belum ada data',tengah+' font-size="15"'),'Belum ada data.')+metrics(['Statistik','belum ada','n = 0'],['Derajat bebas','3','4 − 1'],['Nilai‑p','belum ada','n = 0']),'Masukkan sedikitnya satu pembeli.']
  let t=2*sum(y.map((v,i)=>v?v*Math.log(v/m[i]):0));if(Math.abs(t)<1e-10)t=0
  const p=ekorChi3(t),M=Math.max(10,rapih(Math.max(...y,...m)*1.02)),Y=skala(0,M,164,14),kcl=m.some(v=>v<5)
  const isi=[0,M/2,M].map(v=>garis(32,Y(v),304,Y(v),'stroke="var(--line)"')+teks(28,Y(v)+5,number(v),kanan+' font-size="13"')).join('')+y.map((v,i)=>{const x=40+i*53+(i>2?6:0);return kotak(x,Y(v),40,164-Y(v),i<3?UNGU:EMAS)+garis(x-4,Y(m[i]),x+44,Y(m[i]),'stroke="var(--contrast)" stroke-width="2.4" stroke-dasharray="5 3"')+teks(x+20,182,nama[i],tengah+' font-size="12"')}).join('')+garis(32,164,304,164,'stroke="var(--ink)"')+teks(115,201,'rasa buah',tengah+' font-size="13" class="q"')+teks(252,201,'rasa susu',tengah+' font-size="13" class="q"')
  return [hint('Batang: jumlah pembeli. Garis putus-putus: rata-rata kelompoknya, yaitu jumlah yang diharapkan menurut H₀.')+svg(312,206,isi,y.map((v,i)=>`${nama[i]} ${v}, diharapkan ${kata(m[i],2)}`).join('. ')+'.')
    +metrics(['Statistik',bulatkan(t,3),'2 Σ y log(y/m)'],['Derajat bebas','3','4 − 1'],['Nilai‑p',t===0?'1':kiraKecil(p),'hampiran χ²']),
    `${t>7.814727903251178?'Statistiknya melewati 7,815, jadi H₀ ditolak pada taraf 5%.':'Statistiknya belum melewati 7,815, jadi pada taraf 5% kita tidak menolak H₀.'}${kcl?' Ada jumlah harapan di bawah 5, jadi hampiran χ² di sini perlu dibaca dengan hati-hati.':''}`]
}])

// Uji dua sisi 5% untuk peluang. j: 0 memakai p̂ di penyebut, 1 memakai p₀. c: koreksi kontinuitas 1/(2n).
const Z975=1.959963984540054
const tolakBin=(n,p0,y,j,c)=>{const h=y/n,d=Math.max(0,Math.abs(h-p0)-(c?.5/n:0)),v=(j?p0*(1-p0):h*(1-h))/n;return d>1e-12&&(v===0||d/Math.sqrt(v)>Z975+1e-12)}
define('duaUjiLab','10.3',0,'dua-penyebut','Dua uji, dua fungsi daya','Ganti banyaknya benih, nilai p₀, dan peluang tumbuh yang sebenarnya. Semua peluang dihitung tepat dari model binomial.',[
  [{n:1,a:1,p:30,c:0},'Kalau H₀ benar','Di p = p₀ = 0,3, uji Wald menolak dengan peluang sekitar 5,1% dan uji skor sekitar 7,75%. Keduanya dijanjikan 5%. Tebak dulu, mana yang lebih sering menolak kalau p = 0,5?','Geser p ke 0,5'],
  [{n:1,a:1,p:50,c:0},'Kalau p = 0,5','Uji skor lebih sering menolak, sekitar 66% lawan 50%. Sebagian keunggulan itu datang dari ukurannya yang lebih besar.','Setelan baru, p₀ = 0,1'],
  [{n:2,a:2,p:10,c:0},'Setelan baru: 50 benih, p = p₀ = 0,1','Tiga angka berganti: 50 benih, p₀ = 0,1, dan p yang sebenarnya juga 0,1. H₀ benar lagi, jadi yang terbaca peluang salah menolak. Uji Wald sekitar 12,11%, lebih dari dua kali taraf 5% yang dijanjikan. Kalau sedikit sekali yang tumbuh, penyebutnya ikut sangat kecil.','Geser p ke 0,2'],
  [{n:2,a:2,p:20,c:0},'Kedua garis berpotongan','Di p = 0,2 uji skor lebih sering menolak, sekitar 0,556 lawan 0,418. Di p = 0,12 uji Wald yang lebih sering, sekitar 0,084 lawan 0,072. Kedua garis berpotongan di sekitar p = 0,1234. Jadi tidak ada yang unggul di semua p.','Kembalikan p ke 0,1'],
  [{n:2,a:2,p:10,c:0},'p kembali ke 0,1','H₀ benar lagi. Peluang salah menolak uji Wald sekitar 0,1211 dan uji skor sekitar 0,0297. Taraf yang dijanjikan keduanya 0,05. Sekarang kita ubah ujinya saja.','Pakai koreksi kontinuitas'],
  [{n:2,a:2,p:10,c:1},'Dengan koreksi kontinuitas','Benih dan p tetap. Peluang salah menolak uji Wald turun dari sekitar 0,1211 ke 0,0370. Uji skor tetap sekitar 0,0297, karena daerah penolakannya di setelan ini tidak berubah. Tebak dulu, apa yang terjadi dengan daya uji Wald di p = 0,2?','Cek lagi di p = 0,2'],
  [{n:2,a:2,p:20,c:1},'Dengan koreksi, p = 0,2','Hanya p yang digeser. Bandingkan dengan contoh 4, yaitu p = 0,2 tanpa koreksi. Di sana daya uji Wald sekitar 0,418. Dengan koreksi dayanya sekitar 0,290. Jadi uji Wald lebih jarang salah menolak di p = 0,1, tetapi juga lebih jarang menemukan perbedaan di p = 0,2. Daya uji skor tetap sekitar 0,556. Tekan “Atur sendiri” untuk mencoba setelan lain.']
],()=>[pick('n','Banyaknya benih n',['10','25','50','100'],1)+pick('a','Peluang menurut H₀, p₀',['0,5','0,3','0,1'],1)+range('p','Peluang tumbuh yang sebenarnya p',0,100,30,'%',1)+pick('c','Koreksi kontinuitas',['tanpa','dengan'],0),({n,a,p,c})=>{
  const N=[10,25,50,100][n],p0=[.5,.3,.1][a],q=p/100,R=[0,1].map(j=>seq(N+1,y=>y).filter(y=>tolakBin(N,p0,y,j,c))),daya=(j,t)=>Math.min(1,sum(R[j].map(y=>bino(N,t,y)))),terima=(j,t)=>Math.min(1,sum(seq(N+1,y=>y).filter(y=>!R[j].includes(y)).map(y=>bino(N,t,y))))
  const D=datar(0,1,0,1,{tx:[0,.25,.5,.75,1],ty:[0,.25,.5,.75,1],lx:'peluang tumbuh yang sebenarnya p',ly:'peluang menolak H₀',h:226}),{X,Y}=D,w=daya(0,q),s=daya(1,q),tl=(j,t)=>{const d=daya(j,t),e=terima(j,t);return d===0?'0':e===0?'1':d<.5?kiraKecil(d):pasti(d,e)}
  const isi=D.sumbu+garis(X(0),Y(.05),X(1),Y(.05),TIPIS)+putus(X(p0),24,D.d)+kurva(t=>daya(0,t),X,Y,0,1,'stroke="var(--accent)" stroke-width="2.6"',160)+kurva(t=>daya(1,t),X,Y,0,1,PUTUS,160)+titik(X(q),Y(s),false,'var(--contrast)',7.5)+titik(X(q),Y(w),true,'var(--accent)',3.8)
  const daerah=j=>{const b=R[j].filter(y=>y<N*p0),t=R[j].filter(y=>y>N*p0);return (b.length?b.at(-1)?`≤ ${b.at(-1)}`:'0':'')+(b.length&&t.length?' atau ':'')+(t.length?`≥ ${t[0]}`:'')}
  return [hint('Garis penuh dan titik kecil penuh: uji Wald. Garis putus-putus dan cincin besar: uji skor. Garis tipis: 0,05. Garis tegak: p₀.')+svg(312,226,isi,`Peluang menolak pada p = ${number(q,2)}. Uji Wald ${lisan(w,terima(0,q))}, uji skor ${lisan(s,terima(1,q))}.`)
    +metrics(['Wald menolak',tl(0,q),`p = ${number(q,2)}`],['Skor menolak',tl(1,q),`p = ${number(q,2)}`],['Ukuran Wald',kira(daya(0,p0)),'di p₀, dijanjikan 0,05'],['Ukuran skor',kira(daya(1,p0)),'di p₀, dijanjikan 0,05']),
    `Wald menolak kalau yang tumbuh ${daerah(0)}. Skor menolak kalau ${daerah(1)}.${R[0].join()===R[1].join()?' Daerah penolakannya sama, jadi kedua garis berimpit.':''}`]
}])

// Uji Huber: 10.000 sampel berisi 15 data. Penaksirnya ikut bergeser bersama datanya, jadi satu kelompok sampel melayani semua geseran.
const GESER=[0,.25,.5,.75,1,2],SEBARAN=[['normal',1,u=>normalAcak(u)],['t, derajat bebas 5',Math.sqrt(5/3),u=>{const z=normalAcak(u);let c=0;for(let i=0;i<5;i++)c+=normalAcak(u)**2;return z/Math.sqrt(c/5)}],['logistik',Math.PI/Math.sqrt(3),u=>{const v=u();return Math.log(v/(1-v))}],['eksponensial ganda',Math.SQRT2,u=>{const v=u();return v<.5?Math.log(2*v):-Math.log(2*(1-v))}]]
// Akar Huber lewat langkah Newton dari median. Jumlah tarikannya lurus per potong, jadi langkahnya cepat berhenti.
const huberCepat=(x,k)=>{const n=x.length;let t=[...x].sort((a,b)=>a-b)[n>>1];for(let i=0;i<50;i++){let s=0,c=0;for(const v of x){const d=v-t;if(d>=k)s+=k;else if(d<=-k)s-=k;else{s+=d;c++}}if(Math.abs(s)<1e-10)return t;t+=c?s/c:s/n}return huberAkar(x,k)}
const ujiHuber=(x,k)=>{const n=x.length,t=huberCepat(x,k);let a=0,c=0,b=0;for(const v of x){const d=Math.abs(v-t);a+=Math.min(d*d,k*k);b+=d*d;if(d<k)c++}return [t,c?a/n/(c/n)**2:Infinity,b/n]}
const simHuber=(s,k,ke)=>{const u=acak(1032,(s*3+k)*1000+ke),K=[1,1.5,2][k],[,sd,f]=SEBARAN[s],W=GESER.map(()=>0),V=GESER.map(()=>0),z=1.6448536269514722;for(let b=0;b<10000;b++){const [t,v2,v3]=ujiHuber(seq(15,()=>f(u)),K);GESER.forEach((g,i)=>{const d=Math.sqrt(15)*Math.abs(t+g*sd);if(d>z*Math.sqrt(v2))W[i]++;if(d>z*Math.sqrt(v3))V[i]++})}return [W.map(x=>x/1e4),V.map(x=>x/1e4)]}
define('ujiHuberLab','10.3',0,'uji-huber-undian','Uji Huber dengan 15 data','Ganti sebaran data, batas k, dan jauhnya pergeseran. Setiap titik adalah bagian dari 10.000 sampel yang menolak H₀.',[
  [{s:0,k:1,g:0},'Data normal, H₀ benar','Janjinya 10%. Pada undian ini kedua uji menolak sekitar 13% dan 14%. Batas 1,645 terlalu kecil untuk 15 data. Tebak dulu, apakah ekor yang lebih tebal memperburuk keadaannya?','Eksponensial ganda'],
  [{s:3,k:1,g:0},'Eksponensial ganda, H₀ benar','Uji yang memakai ragam Huber masih di atas janji. Uji sederhana jatuh di sekitar 10%. Jangan buru-buru memujinya, lihat dayanya dulu.','Geser setengah σ'],
  [{s:3,k:1,g:2},'Bergeser setengah simpangan baku','Uji dengan ragam Huber lebih sering menemukan pergeseran ini. Uji sederhana memakai ragam yang terlalu besar untuk sebaran ini. Tekan “Atur sendiri” untuk mencoba sebaran lain.']
],()=>{let ke=0,dulu='',hasil=null,punya='';return [pick('s','Sebaran data',['normal','t, db 5','logistik','eksp. ganda'],0)+pick('k','Batas Huber k',['1','1,5','2'],1)+pick('g','Pergeseran dari θ₀, dalam σ',['0','0,25','0,5','0,75','1','2'],0)+undi('Undi 10.000 sampel lagi'),({s,k,g},aksi)=>{
  if(s+'|'+k!==dulu)ke=0;dulu=s+'|'+k
  if(aksi==='undi')ke++
  if(punya!==dulu+'|'+ke){hasil=simHuber(s,k,ke);punya=dulu+'|'+ke}
  const [W,V]=hasil,D=datar(0,2,0,1,{tx:[0,.5,1,1.5,2],ty:[0,.25,.5,.75,1],lx:'pergeseran, kali simpangan baku data',ly:'bagian sampel yang menolak',h:222,ujung:294}),{X,Y}=D,gal=p=>Math.sqrt(p*(1-p)/1e4)
  const lin=(A,o)=>`<path d="M${A.map((v,i)=>X(GESER[i]).toFixed(1)+' '+Y(v).toFixed(1)).join('L')}" fill="none" ${o}/>`,tulis=v=>v===1?'semua':v===0?'tidak ada':number(v,4)
  const isi=D.sumbu+garis(X(0),Y(.1),X(2),Y(.1),TIPIS)+kotak(X(GESER[g])-9,24,18,D.d-24,'fill="var(--selected)"')+lin(V,PUTUS)+lin(W,'stroke="var(--accent)" stroke-width="2.4"')+V.map((v,i)=>titik(X(GESER[i]),Y(v),false,'var(--contrast)',5.5)).join('')+W.map((v,i)=>titik(X(GESER[i]),Y(v),true,'var(--accent)',3.2)).join('')
  return [hint('Titik penuh: akar ragam Huber di penyebut. Titik kosong: akar rata-rata kuadrat residu di penyebut. Garis tipis: janji 0,1. Garis penghubung hanya membantu mata.')+svg(312,222,isi,`Bagian sampel yang menolak pada pergeseran ${number(GESER[g],2)} simpangan baku. Ragam Huber ${tulis(W[g])}, sederhana ${tulis(V[g])}.`)
    +metrics(['Ragam Huber',tulis(W[g]),'bagian menolak'],['Sederhana',tulis(V[g]),'bagian menolak'],['Galat simulasi khas',W[g]===0||W[g]===1?'tidak terbaca':'≈ '+number(gal(W[g]),4),'angka ragam Huber']),
    `${g?`σ sebaran ini ${kata(SEBARAN[s][1],3)}, jadi pergeserannya ${kata(GESER[g]*SEBARAN[s][1],3)} satuan data.`:'H₀ benar, jadi setiap penolakan adalah kesalahan.'}${W[g]===1||V[g]===1?` ${W[g]===1&&V[g]===1?'Kedua uji':W[g]===1?'Hanya uji dengan ragam Huber yang':'Hanya uji sederhana yang'} menolak di semua 10.000 sampel. Peluang sebenarnya tetap bisa sedikit di bawah 1.`:''} Galat simulasi khas menilai ketelitian angka simulasi ini, bukan ketelitian penaksir Huber. Ini putaran ke-${ke+1} untuk sebaran dan k ini.`]
}]})
// §10.4. Undian berbenih: kode 1041 (selang untuk rata-rata). Kegiatan lain dihitung tepat.
const Z95=1.6448536269514722
// Statistik rasio likelihood binomial di p.
const lrtBin=(n,y,p)=>{const f=(a,c)=>a===0?0:a*Math.log(c);return 2*(f(y,y/n)+f(n-y,1-y/n)-f(y,p)-f(n-y,1-p))}
// Batas selang 90% untuk y sukses dari n. cara: 0 Wald yang diubah di ujung, 1 skor, 2 skor terkoreksi, 3 rasio likelihood.
const selangBin=(n,y,cara)=>{
  const h=y/n,z=Z95
  if(cara===0){if(y===0)return [0,1-.05**(1/n)];if(y===n)return [.05**(1/n),1];const d=z*Math.sqrt(h*(1-h)/n);return [Math.max(0,h-d),Math.min(1,h+d)]}
  if(cara<3){const c=cara===2?.5/n:0,a=1+z*z/n,r=(g,s)=>{const b=2*g+z*z/n;return (b+s*Math.sqrt(Math.max(0,b*b-4*a*g*g)))/2/a};return [y===0?0:r(h-c,-1),y===n?1:r(h+c,1)]}
  const akar=(lo,hi,naik)=>{for(let i=0;i<120;i++){const c=(lo+hi)/2;if((lrtBin(n,y,c)>z*z)===naik)hi=c;else lo=c}return (lo+hi)/2}
  return [y===0?0:akar(1e-300,h,false),y===n?1:akar(h,1-1e-16,true)]
}
const CARA=['Wald','skor','skor terkoreksi','rasio likelihood'],rentang=([a,b],d=3)=>{const t=v=>number(Math.round(v*10**d)/10**d,d),p=v=>Math.abs(v-Math.round(v*10**d)/10**d)<1e-12;return (p(a)&&p(b)?'':'≈ ')+t(a)+'–'+t(b)}
define('tigaSelangLab','10.4',0,'gambar-10-4-1','Tiga selang untuk peluang tumbuh','Geser banyaknya benih yang tumbuh dari 12. Semua selang berjanji 90% pada sampel besar.',[
  [{y:11},'Sebelas dari 12 tumbuh','Batas kiri ketiganya berbeda jauh, dari sekitar 0,65 sampai 0,79. Selang Wald menyentuh 1 karena dipotong di sana. Tebak dulu, di hasil mana ketiganya paling mirip?','Pindah ke tengah'],
  [{y:6},'Enam dari 12 tumbuh','Ketiganya berpusat di 0,5. Selang skor terkoreksi sedikit lebih panjang.','Tidak ada yang tumbuh'],
  [{y:0},'Nol dari 12 tumbuh','Rumus Wald asli memberi selang dari 0 sampai 0. Di gambar ini batas atasnya diganti dengan 1 − 0,05 pangkat 1/12. Selang rasio likelihood jauh lebih pendek.','Satu dari 12'],
  [{y:1},'Satu dari 12 tumbuh','Sekarang selang Wald yang terpendek, sekitar 0,215 lawan 0,263 untuk rasio likelihood. Jadi rasio likelihood tidak selalu terpendek. Tekan “Atur sendiri” untuk melihat hasil lain.']
],()=>[range('y','Yang tumbuh dari 12 benih',0,12,11,' benih',1),({y})=>{
  const N=12,X=skala(0,1,26,298),J=[0,2,3],gaya=['stroke="var(--ink)" stroke-width="2.4" stroke-dasharray="2 2.6"','stroke="var(--contrast)" stroke-width="2.4" stroke-dasharray="7 3.5"','stroke="var(--accent)" stroke-width="2.6"'],bar=j=>250-j*17.4
  const isi=[0,.2,.4,.6,.8,1].map(v=>garis(X(v),26,X(v),258,'stroke="var(--line)"')+teks(X(v),274,number(v),tengah+' font-size="13"')).join('')+kotak(2,bar(y)-9.5,308,17,'fill="var(--selected)"')
    +seq(N+1,j=>(j%2===0?teks(20,bar(j)+4,j,kanan+' font-size="12"'):'')+`<g opacity="${j===y?1:.38}">`+J.map((c,i)=>{const [a,b]=selangBin(N,j,c),q=bar(j)+[-5,0,5][i];return garis(X(a),q,Math.max(X(b),X(a)+1),q,gaya[i])}).join('')+'</g>').join('')+teks(4,15,'banyaknya yang tumbuh','font-size="12.5" class="q"')+teks(162,291,'peluang tumbuh p',tengah+' font-size="13" class="q"')
  const S=J.map(c=>selangBin(N,y,c)),L=S.map(([a,b])=>b-a),pend=L.indexOf(Math.min(...L)),panj=L.indexOf(Math.max(...L)),nm=j=>CARA[J[j]]
  return [hint('Setiap baris satu hasil, dengan tiga selang. Titik-titik: Wald. Putus-putus: skor terkoreksi. Garis penuh: rasio likelihood. Baris berwarna adalah hasil yang kamu pilih.')+svg(312,296,isi,`Untuk ${y} dari 12. ${J.map((c,i)=>`${CARA[c]} ${rentang(S[i])}`).join('. ')}.`)
    +metrics(...J.map((c,i)=>[CARA[c][0].toUpperCase()+CARA[c].slice(1),rentang(S[i]),`panjang ${bulatkan(L[i],3)}`])),
    `Di hasil ini yang terpendek selang ${nm(pend)}, dan yang terpanjang selang ${nm(panj)}. Panjang saja belum menilai sebuah selang. Kita juga perlu tahu seberapa sering ia memuat p.`]
}])

// Cakupan di antara dua ujung selang: kumpulan hasilnya tetap, jadi cakupannya satu potong kurva mulus.
const potongCakup={},cakupPotong=(n,cara)=>{
  const k=n+'|'+cara;if(potongCakup[k])return potongCakup[k]
  const I=seq(n+1,y=>selangBin(n,y,cara)),E=[...new Set([0,1,...I.flat()])].sort((a,b)=>a-b),P=[];let min=[2]
  for(let i=0;i+1<E.length;i++){const a=E[i],b=E[i+1];if(b-a<1e-12)continue;const c=(a+b)/2,Y=seq(n+1,y=>y).filter(y=>I[y][0]<=c&&c<=I[y][1]),f=p=>sum(Y.map(y=>bino(n,p,y)));P.push([a,b,f,Y]);for(const [p,s] of [[a,'kanan'],[b,'kiri']])if(f(p)<min[0]-1e-12)min=[f(p),p,s]}
  return potongCakup[k]={I,P,min}
}
const urutanHasil=Y=>{if(!Y.length)return 'tidak ada';const r=[];let a=Y[0],b=a;for(const y of [...Y.slice(1),null]){if(y===b+1){b=y;continue}if(b===a+1)r.push(a,b);else r.push(a===b?String(a):a+' sampai '+b);a=b=y}return r.length<3?r.join(' atau '):r.slice(0,-1).join('; ')+'; atau '+r[r.length-1]}
define('cakupanLab','10.4',0,'gambar-10-4-2','Seberapa sering selang 90% memuat p?','Pilih cara membuat selang, banyaknya benih, dan peluang tumbuh yang sebenarnya. Cakupannya dihitung tepat dari model binomial.',[
  [{c:0,n:0,p:50,t:0},'Wald, 12 benih','Di p = 0,5 cakupannya sekitar 85,4%, di bawah janji 90%. Kurvanya melompat setiap kali satu hasil mulai atau berhenti memuat p. Tebak dulu, di mana cakupannya paling rendah?','Ke daerah terendah'],
  [{c:0,n:0,p:23,t:0},'Wald, p = 0,23','Cakupannya sekitar 76%. Batas terendahnya sedikit di kiri sini, sekitar 74,9%. Lihat lebih dekat tempat kurvanya terputus.','Lihat titik putus'],
  [{c:0,n:0,p:23,t:1},'Tepat di titik putus','Di p sekitar 0,2209 selang untuk 0 yang tumbuh berakhir. Ujungnya ikut termasuk. Jadi tepat di titik itu cakupannya masih sekitar 79,9%. Sedikit saja ke kanan, ia sudah turun ke sekitar 74,9%.','Skor terkoreksi'],
  [{c:2,n:0,p:23,t:0},'Skor terkoreksi, 12 benih','Sekarang seluruh kurva ada di atas 90%. Batas terendahnya sekitar 91,3%. Harganya adalah selang yang lebih panjang.','Rasio likelihood, p tetap'],
  [{c:3,n:0,p:23,t:0},'Rasio likelihood, p masih 0,23','Hanya cara membuat selangnya yang berganti. Di p = 0,23 cakupannya sekitar 91,9%, masih di atas janji 90%. Tetapi kurvanya turun tajam di tempat lain. Di mana?','Geser p ke 0,11'],
  [{c:3,n:0,p:11,t:0},'Cara sama, p = 0,11','Hanya p yang berganti. Cakupannya turun dari sekitar 91,9% ke 71,8%. Selang untuk 0 yang tumbuh terlalu pendek, jadi p = 0,11 tidak termuat.','Pakai 50 benih'],
  [{c:3,n:2,p:11,t:0},'Lima puluh benih','Di p = 0,11 cakupannya membaik. Tetapi batas terendahnya hanya pindah ke kiri, dan nilainya tidak naik. Tekan “Atur sendiri” untuk membandingkan keempat cara.']
],()=>[pick('c','Cara membuat selang',['Wald','skor','skor terkoreksi','rasio likelihood'],0)+pick('n','Banyaknya benih n',['12','25','50'],0)+range('p','Peluang tumbuh yang sebenarnya p',0,100,50,'%',1)+pick('t','Yang diperiksa',['p di penggeser','titik putus terendah'],0),({c,n,p,t})=>{
  const N=[12,25,50][n],{I,P,min}=cakupPotong(N,c),q=t?min[1]:p/100,Y=seq(N+1,y=>y).filter(y=>I[y][0]-1e-12<=q&&q<=I[y][1]+1e-12),luar=seq(N+1,y=>y).filter(y=>!Y.includes(y)),v=Math.min(1,sum(Y.map(y=>bino(N,q,y)))),s=sum(luar.map(y=>bino(N,q,y)))
  const D=datar(0,1,.65,1,{tx:[0,.25,.5,.75,1],ty:[.7,.8,.9,1],lx:'peluang tumbuh yang sebenarnya p',ly:'peluang selang memuat p',h:226}),{X,Y:T}=D
  // Di titik putus: limit dari kiri, nilai tepat di titik itu, limit dari kanan.
  const kr=P.find(x=>Math.abs(x[1]-q)<1e-9),kn=P.find(x=>Math.abs(x[0]-q)<1e-9),tiga=t&&kr&&kn?[kr[2](q),v,kn[2](q)]:null,sama=(a,b)=>Math.abs(a-b)<1e-9
  const isi=D.sumbu+garis(X(0),T(.9),X(1),T(.9),'stroke="var(--contrast)" stroke-width="1.6" stroke-dasharray="5 4"')+P.map(([a,b,f])=>kurva(f,X,T,a,b,'stroke="var(--accent)" stroke-width="2"',Math.max(3,Math.ceil((b-a)*160)))).join('')+(tiga?putus(X(q),24,D.d)+[tiga[0],tiga[2]].filter(x=>!sama(x,v)).map(x=>titik(X(q),T(x),false,'var(--contrast)',5)).join(''):'')+(tiga?titik(X(q),T(v),true,'var(--contrast)',5):tanda(X(q),T(v)))
  return [hint(tiga?'Titik penuh: cakupan tepat di titik putus. Titik kosong: nilai yang didekati dari samping, tetapi tidak tercapai di titik itu. Penggeser p tidak dipakai di sini.':'Garis mendatar putus-putus: janji 0,9. Kurva terputus di tempat cakupannya melompat. Sumbu tegaknya mulai dari 0,65.')+svg(312,226,isi,`Cakupan selang ${CARA[c]} untuk ${N} benih. Di p ${t?'sekitar '+number(q,4):'= '+number(q,2)} nilainya ${lisan(v,s)}. Batas terendahnya ${kata(min[0],4)}.`)
    +metrics(...(tiga?[['Dari kiri',bulatkan(tiga[0],4),sama(tiga[0],v)?'sama dengan nilainya':'didekati'],['Tepat di titik',bulatkan(v,4),`p ≈ ${number(q,4)}`],['Dari kanan',bulatkan(tiga[2],4),sama(tiga[2],v)?'sama dengan nilainya':'didekati']]:[['Cakupan',pasti(v,s),`p = ${number(q,2)}`],['Batas terendah',bulatkan(min[0],4),`di ${min[2]} p ≈ ${number(min[1],3)}`]])),
    `${t?`Tepat di p ≈ ${number(q,4)}`:`Pada p = ${number(q,2)}`}, hasil yang selangnya memuat p adalah ${urutanHasil(Y)}. ${tiga?`Batas terendah untuk semua p adalah ${kata(min[0],4)}, yaitu limit dari ${min[2]}. `:''}${min[0]>=.9?'Di setelan ini cakupannya tidak pernah di bawah 0,9.':'Di sebagian nilai p cakupannya di bawah 0,9, jadi janji 90% tidak dipenuhi untuk semua p.'}${c===0?' Selang Wald di sini sudah diubah untuk 0 dan semua yang tumbuh.':''}`]
}])

// Selang x̄ ± z·s/√n. Semua data dibakukan, jadi rata-rata sebenarnya 0 dan simpangan bakunya 1.
const EKSPON=['eksponensial',1,u=>-Math.log(u())-1]
define('zLab','10.4',0,'tabel-10-4-1-undian','Selang dengan z dan s','Ganti sebaran data, banyaknya data, dan janji cakupannya. Empat puluh selang pertama digambar, dan semuanya dihitung dari 10.000 sampel.',[
  [{s:0,n:1,a:0},'Data normal, n = 15','Janjinya 90%. Yang tepat untuk data normal sekitar 87,8%. Lebar selangnya ikut berubah karena s dihitung dari data. Tebak dulu, kalau datanya hanya 5, lebih baik atau lebih buruk?','Pakai 5 data'],
  [{s:0,n:0,a:0},'Lima data','Cakupannya turun ke sekitar 82%. Dengan sedikit data, s sering terlalu kecil, dan selangnya terlalu pendek.','Data yang miring'],
  [{s:4,n:1,a:0},'Sebaran eksponensial, n = 15','Sebarannya tidak simetris. Cakupannya lebih rendah daripada data normal dengan n yang sama.','Pakai 50 data'],
  [{s:4,n:2,a:0},'Eksponensial, n = 50','Cakupannya mendekati 90%. Inilah yang dijanjikan teorema limit pusat dan Slutsky. Tekan “Atur sendiri” untuk mencoba setelan lain.']
],()=>{let k=0,dulu='';return [pick('s','Sebaran data',['normal','t, db 5','logistik','eksp. ganda','eksponensial'],0)+pick('n','Banyaknya data n',['5','15','50'],1)+pick('a','Janji cakupan',['90%','95%'],0)+undi('Undi 10.000 sampel lagi'),({s,n,a},aksi)=>{
  if(s+'|'+n!==dulu)k=0;dulu=s+'|'+n
  if(aksi==='undi')k++
  const N=[5,15,50][n],z=[Z95,Z975][a],[,sd,f]=s<4?SEBARAN[s]:EKSPON,u=acak(1041,(s*3+n)*1000+k),G=[];let kena=0
  for(let b=0;b<10000;b++){let t=0,w=0;for(let i=0;i<N;i++){const x=f(u)/sd;t+=x;w+=x*x}const m=t/N,e=Math.sqrt(Math.max(0,w-t*t/N)/(N-1)/N);if(Math.abs(m)<=z*e)kena++;if(b<40)G.push([m*Math.sqrt(N),z*e*Math.sqrt(N)])}
  const c=kena/1e4,X=skala(-6,6,10,302);let pot=0
  const isi=[-6,-4,-2,0,2,4,6].map(v=>garis(X(v),6,X(v),214,'stroke="var(--line)"')+teks(X(v),231,number(v),tengah+' font-size="13"')).join('')+G.map(([m,h],i)=>{const a0=m-h,b0=m+h,ok=Math.abs(m)<=h,y=11+i*5.1;if(a0<-6||b0>6)pot++;return garis(X(Math.max(-6,a0)),y,X(Math.min(6,b0)),y,ok?'stroke="var(--accent)" stroke-width="2"':'stroke="var(--contrast)" stroke-width="3" stroke-dasharray="6 2.5"')}).join('')+garis(X(0),6,X(0),214,'stroke="var(--ink)" stroke-width="1.6"')+teks(156,247,'jarak dari rata-rata sebenarnya, dalam σ/√n',tengah+' font-size="12.5" class="q"'),gagal=G.filter(([m,h])=>Math.abs(m)>h).length
  return [hint(`Empat puluh selang pertama. Garis penuh: memuat rata-rata sebenarnya. Putus-putus dan tebal: tidak memuat, ${gagal} selang.${pot?` ${pot} selang lebih panjang dari gambar dan dipotong di tepi.`:''}`)+svg(312,252,isi,`Dari 40 selang pertama, ${gagal} tidak memuat rata-rata sebenarnya. Dari 10.000 selang, ${number(c*100,2)} persen memuatnya.`)
    +metrics(['Cakupan undian',number(c,4),'dari 10.000 sampel'],['Cakupan tepat',s?'belum dihitung':'≈ '+number(1-ekorT(N-1,z),4),s?'tidak ada rumus di sini':'dari sebaran t'],['Galat undian khas','≈ '+number(Math.sqrt(c*(1-c)/1e4),4),`janji ${number([.9,.95][a],2)}`]),
    `${s===4?'Sebaran eksponensial miring ke kanan, jadi kesalahannya tidak sama banyak di kedua sisi.':'Sebaran ini simetris.'} Lebar selangnya bergantung pada s, jadi berubah dari sampel ke sampel. Ini putaran ke-${k+1} untuk sebaran dan n ini.`]
}]})

const CHI2={1:[.10258658877510103,5.991464547107982],3:[1.6353828943279074,12.591587243743978],10:[10.850811394182587,31.410432844230925]}
// Hasil y yang selangnya memuat p, lalu peluangnya dari binomial negatif. Hasil y = 0 tidak memberi selang.
const cakupNb=(r,p)=>{const [a,b]=CHI2[r],lo=Math.max(1,Math.ceil(a/2/p-1e-12)),hi=Math.floor(b/2/p+1e-12);let s=0,t=negbin(r,p,lo);for(let y=lo;y<=hi;y++){s+=t;t*=(r+y)/(y+1)*(1-p)}return [Math.min(1,s),lo,hi]}
define('jarangLab','10.4',0,'seberapa-kecil','Seberapa kecil p yang cukup kecil?','Selangnya berjanji 90% kalau stikernya sangat langka. Ganti banyaknya stiker yang dicari dan peluang setiap bungkus. Cakupannya dihitung tepat dari binomial negatif.',[
  [{r:1,p:2},'Tiga stiker, p = 2%','Cakupannya hampir tepat 90%. Di sini stikernya memang langka. Tebak dulu, apa yang terjadi kalau p = 10%?','Pakai p = 10%'],
  [{r:1,p:10},'p = 10%','Cakupannya masih sekitar 87%. Hampirannya mulai melemah.','Pakai p = 50%'],
  [{r:1,p:50},'p = 50%','Cakupannya tinggal sekitar 68%. Stikernya tidak langka lagi, jadi dasar hampirannya hilang.','Cari 10 stiker'],
  [{r:2,p:50},'Sepuluh stiker, p = 50%','Lebih banyak stiker tidak menolong. Cakupannya malah turun ke sekitar 41%. Yang diperlukan adalah p yang kecil. Tekan “Atur sendiri” untuk mencari batasnya.']
],()=>[pick('r','Stiker yang dicari, nr',['1','3','10'],1)+range('p','Peluang stiker di setiap bungkus p',1,80,2,'%',1),({r,p})=>{
  const m=[1,3,10][r],q=p/100,[v,lo,hi]=cakupNb(m,q),D=datar(0,.8,0,1,{tx:[0,.2,.4,.6,.8],ty:[0,.25,.5,.75,1],lx:'peluang stiker di setiap bungkus p',ly:'peluang selang memuat p',h:222}),{X,Y}=D,t0=q**m
  const isi=D.sumbu+garis(X(0),Y(.9),X(.8),Y(.9),'stroke="var(--contrast)" stroke-width="1.6" stroke-dasharray="5 4"')+kurva(t=>cakupNb(m,t)[0],X,Y,.005,.8,'stroke="var(--accent)" stroke-width="2"',318)+tanda(X(q),Y(v))
  return [hint('Kurva menyambungkan cakupan tepat di 319 nilai p, mulai dari 0,005. Cakupan yang sebenarnya melompat, dan kurva ini bisa melewatkan lompatan, terutama untuk p kecil. Angka di p pilihanmu dihitung langsung. Garis putus-putus: janji 0,9.')+svg(312,222,isi,`Cakupan untuk ${m} stiker. Di p = ${number(q,2)} nilainya ${kata(v,4)}.`)
    +metrics(['Cakupan',kira(v,1-v),`p = ${number(q,2)}`],['Bungkus kosong',`${number(lo)}–${number(hi)}`,'yang selangnya memuat p'],['Tanpa bungkus kosong',t0<5e-5?kiraKecil(t0):bulatkan(t0,4),'dihitung gagal memuat']),
    `Rata-rata 2pY adalah 2nr(1 − p), di sini ${number(2*m*(1-q),2)}. Rata-rata χ² yang dipakai ${number(2*m)}. Keduanya hanya berdekatan kalau p kecil.`]
}])
// §10.6. Undian berbenih: kode 1061 (satu data, selang bootstrap) dan 1062 (cakupan selang bootstrap).
// n kali rata-rata kuadrat galat penaksir Hodges, tepat dari momen normal terpotong.
const hodges=(n,a,t)=>{const h=Math.sqrt(n)*t,r=n**.25,A=-r-h,B=r-h,M0=ekorZ(A)-ekorZ(B),M1=gauss(A)-gauss(B),M2=M0+A*gauss(A)-B*gauss(B),luar=ekorZ(-A)+ekorZ(B)+B*gauss(B)-A*gauss(A);return luar+a*a*M2-2*a*(1-a)*h*M1+(1-a)**2*h*h*M0}
const puncakHodges=(n,a)=>{const s=n**-.25;let b=0,v=-1;for(let i=0;i<=300;i++){const t=3*s*i/300,w=hodges(n,a,t);if(w>v){v=w;b=t}}let l=Math.max(0,b-.01*s),r=b+.01*s;for(let i=0;i<60;i++){const p=l+(r-l)/3,q=r-(r-l)/3;if(hodges(n,a,p)<hodges(n,a,q))l=p;else r=q}return [(l+r)/2,hodges(n,a,(l+r)/2)]}
// Dua kegiatan berikut memakai nilai sebenarnya di pengaturnya. Banyak desimalnya tetap, minusnya sama, dan pembaca layar menerima teks yang sama.
const angkaTetap=(x,d)=>x.toFixed(d).replace('.',',').replace('-','−')
const tulisPengatur=(lab,nama,isi)=>{const k=$(`[data-lab=${lab}] [name=${nama}]`);$('output',k.parentElement).textContent=isi;k.setAttribute('aria-valuetext',isi.replace('\u00a0',' '))}
define('hodgesLab','10.6',0,'titik-istimewa','Menang di satu titik, kalah di sekitarnya','Ganti banyaknya kantong, faktor a, dan selisih yang sebenarnya θ. Yang dibandingkan adalah rata-rata kuadrat galat (MSE) kedua cara. Semuanya dihitung dari rumus normal, tanpa simulasi.',[
  [{n:1,a:0,t:0},'Mesinnya tepat, 256 kantong','Di θ = 0 MSE aturan ini hanya sekitar 0,001 kali MSE rata-rata biasa. Tebak dulu, apa yang terjadi kalau mesinnya meleset 0,25 gram?','Geser θ ke 0,25'],
  [{n:1,a:0,t:.25},'Meleset 0,25 gram','Sekarang MSE‑nya sekitar 8,5 kali MSE rata-rata biasa. Aturan ini sering melaporkan 0, padahal selisihnya 4 galat baku.','Pakai 65.536 kantong'],
  [{n:3,a:0,t:.25},'Jauh lebih banyak kantong','θ tetap 0,25 gram. Di sini MSE‑nya sekarang sama dengan MSE rata-rata biasa, sampai tiga angka di belakang koma. Untuk n yang berhingga keduanya tidak harus persis sama. Tetapi puncak MSE‑nya naik ke sekitar 196 kali, dan letaknya pindah ke dekat 0.','Pakai a = 0,5 di θ = 0'],
  [{n:3,a:1,t:0},'Hanya ditarik separuh jalan','Dua hal berganti. Faktor a naik dari 0 ke 0,5, dan θ kembali dari 0,25 ke 0 gram. Kantongnya tetap 65.536. Di θ = 0 MSE‑nya sekitar 0,25 kali milik rata-rata biasa. Puncaknya sekitar 50,56 kali, lebih rendah daripada 196 kali tadi. Tekan “Atur sendiri”, lalu pilih θ = 0,05 dan 0,06 gram. Hasilnya sekitar 41,2 dan 46,7, masih di bawah puncak. Menurut hitungan kurva, puncak di sisi positif ada di antara kedua pilihan itu, sekitar 0,057 gram. Pengatur tidak bisa berhenti tepat di sana, karena langkahnya 0,01 gram.']
],()=>[pick('n','Banyaknya kantong n',['16','256','4.096','65.536'],1)+pick('a','Faktor a di dekat nol',['0','0,5'],0)+range('t','Selisih yang sebenarnya θ',-1,1,0,' gram',.01),({n,a,t})=>{
  // Posisi perseratusan dibulatkan dulu, jadi 0 tetap tepat 0.
  const q=Math.round(t*100)/100||0,qt=angkaTetap(q,2)+'\u00a0gram';tulisPengatur('hodgesLab','t',qt)
  const N=[16,256,4096,65536][n],A=[0,.5][a],v=hodges(N,A,q),[tp,vp]=puncakHodges(N,A),M=rapih(vp*1.04),D=datar(-1,1,0,M,{tx:[-1,-.5,0,.5,1],ty:[0,M/2,M],lx:'selisih yang sebenarnya θ, gram',ly:'MSE × n',h:232,kiri:46}),{X,Y}=D,c=N**-.25
  // Titik lebih rapat di sekitar nol, tempat kurvanya berubah cepat.
  const T=seq(801,i=>{const u=(i-400)/400;return Math.sign(u)*Math.abs(u)**2}),g=`<path d="M${T.map(z=>X(z).toFixed(1)+' '+Y(hodges(N,A,z)).toFixed(1)).join('L')}" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linejoin="round"/>`
  return [hint('Garis penuh: n kali MSE aturan Hodges. Garis mendatar putus-putus: n kali MSE rata-rata biasa, selalu 1. Titik: θ yang kamu pilih. Sumbu tegaknya ikut berubah kalau n atau a diganti. Angka “Terburuk” dicari di seluruh kurva dengan hitungan numerik. Nilai θ yang bisa dipilih berselang 0,01 gram, jadi puncaknya bisa berada di antara dua pilihan.')+svg(312,232,D.sumbu+garis(X(-1),Y(1),X(1),Y(1),PUTUS)+g+tanda(X(q),Y(v)),`MSE aturan Hodges dikali n untuk ${number(N)} kantong dan a = ${number(A)}. Di θ = ${qt} nilainya ${kata(v,3)}. Puncaknya ${kata(vp,2)} di θ sekitar ${number(tp,3)}.`)
    +metrics(['Di θ ini','≈ '+(v<5e-4?ilmiah(v):number(v,3)),`θ = ${qt}`],['Limit untuk θ ini',q===0?number(A*A,2):'1','θ tetap, n → ∞'],['Terburuk',bulatkan(vp,2),`di θ ≈ ±${number(tp,3)}`]),
    `Batas aturan ini ${number(c,4)} gram, atau ${number(N**.25)} galat baku. ${Math.abs(v-1)<5e-4?'Di θ ini MSE kedua cara sama, sampai tiga angka di belakang koma.':v<1?'Di θ ini MSE aturan Hodges lebih kecil daripada MSE rata-rata biasa.':`Di θ ini MSE aturan Hodges sekitar ${number(v,2)} kali MSE rata-rata biasa.`} Itu untuk ${number(N)} kantong. “Limit untuk θ ini” menjawab pertanyaan lain: θ tetap sama, dan kantongnya terus bertambah. Buktinya di panel <a href="#rumus-hodges">Penaksir Hodges</a>.`]
}])

define('edgeworthLab','10.6',0,'lihat-koreksi','Seberapa jauh galatnya berkurang?','Data dari sebaran gamma dengan bentuk a dan skala 1. Kemiringannya κ = 2/√a. Jumlah n data juga gamma, dengan bentuk na, jadi jawaban yang tepat dihitung dari CDF gamma itu.',[
  [{s:0,n:1,w:0},'Waktu eksponensial, 10 data','Yang tepat sekitar 0,5421. Normal memberi 0,5, dan hampiran dengan suku kedua juga sekitar 0,5421. Tebak dulu, di w = 1 mana yang lebih dekat?','Geser w ke 1'],
  [{s:0,n:1,w:1},'Tepat di w = 1','Suku keduanya nol, karena 1 − w² = 0. Jadi kedua hampiran sama, dan meleset sekitar 0,0033.','Lihat ekornya'],
  [{s:0,n:0,w:-2},'Ekor kiri, hanya 5 data','Dua hal berganti. Datanya tinggal 5, dan w = −2. Dengan suku kedua hasilnya negatif. Peluang tidak pernah negatif, jadi hampiran ini belum layak dipakai di sana.','Pakai 100 data'],
  [{s:0,n:3,w:-1.6},'Seratus data','Dua hal berganti lagi. Datanya 100, dan w = −1,6. Kesalahan normal paling besar sekitar 0,013. Dengan suku kedua hanya sekitar 0,0007. Tekan “Atur sendiri” untuk mencoba sebaran yang kurang miring.']
],()=>[pick('s','Sebaran satu data',['a = 1, κ = 2 (eksponensial)','a = 4, κ = 1','a = 16, κ = 0,5'],0)+pick('n','Banyaknya data n',['5','10','20','100'],1)+range('w','Nilai w',-3,3,0,'',.1),({s,n,w})=>{
  const z=Math.round(w*10)/10||0,zt=angkaTetap(z,1);tulisPengatur('edgeworthLab','w',zt)
  const al=[1,4,16][s],N=[5,10,20,100][n],k=2/Math.sqrt(al),m=al*N,tepat=z=>gammaInc(m,m+z*Math.sqrt(m)),sel=z=>k*(1-z*z)*gauss(z)/6/Math.sqrt(N),[p,sisa]=tepat(z),nor=Phi(z),ed=nor+sel(z)
  const G=z=>Phi(z)-tepat(z)[0],H=z=>G(z)+sel(z);let mg=0,mh=0;for(let i=-300;i<=300;i++){mg=Math.max(mg,Math.abs(G(i/100)));mh=Math.max(mh,Math.abs(H(i/100)))}
  const M=rapih(Math.max(mg,mh)*1.02),D=datar(-3,3,-M,M,{tx:[-3,-2,-1,0,1,2,3],ty:[-M,0,M],lx:'nilai w',ly:'hampiran − yang tepat',h:232,kiri:54,fx:v=>number(v),fy:v=>number(v,4)}),{X,Y}=D
  const tanpa=p===0,f=x=>x===0?'0':x<0?'≈ −'+(Math.abs(x)<5e-5?ilmiah(-x):number(-x,4)):kiraKecil(x)
  return [hint('Garis putus-putus: kesalahan hampiran normal. Garis penuh: kesalahan setelah suku kedua. Garis mendatar di tengah: tanpa kesalahan. Dua titik: w yang kamu pilih, di kedua garis. Kesalahan terbesar dicari di w yang berjarak 0,01.')+svg(312,232,D.sumbu+garis(X(-3),Y(0),X(3),Y(0),'stroke="var(--muted)"')+kurva(G,X,Y,-3,3,PUTUS,240)+kurva(H,X,Y,-3,3,'stroke="var(--accent)" stroke-width="2.8"',240)+titik(X(z),Y(G(z)),true,'var(--contrast)',6)+titik(X(z),Y(H(z)),true,'var(--accent)',3.6),`Kesalahan dua hampiran untuk ${N} data dengan kemiringan ${number(k,1)}. Paling besar ${kata(mg,4)} untuk normal dan ${kata(mh,4)} dengan suku kedua. Kedua titik ada di w = ${zt}. Di sana kesalahannya ${kata(nol(G(z)),4)} untuk normal dan ${kata(nol(H(z)),4)} dengan suku kedua.`)
    +metrics(['Yang tepat',tanpa?'0':pasti(p,sisa),`P(W ≤ ${zt})`],['Normal',z===0?'0,5':f(nor),'suku pertama'],['Dengan suku kedua',ed>=1?'≈ '+number(ed,4):f(ed),'Edgeworth']),
    `${tanpa?`Datanya tidak pernah negatif, jadi W tidak bisa di bawah ${number(-Math.sqrt(m),3).replace('-','−')}. `:''}${ed<0?'Dengan suku kedua hasilnya negatif. Itu tanda hampirannya belum layak di sini. ':ed>1?'Dengan suku kedua hasilnya lebih dari 1. Itu tanda hampirannya belum layak di sini. ':''}Di antara w = −3 dan 3, kesalahan terbesar normal ${kata(mg,4)}. Dengan suku kedua ${kata(mh,4)}.`]
}])

// Kuantil normal standar dengan membagi dua jarak.
const kuantilZ=p=>{let a=-9,b=9;for(let i=0;i<80;i++){const c=(a+b)/2;if(Phi(c)<p)a=c;else b=c}return (a+b)/2}
// Rata-rata ψ Huber(k) dari Z − t, dengan Z normal standar.
const lamHuber=(t,k)=>{const A=t-k,B=t+k;return -k*Phi(A)+k*ekorZ(B)+gauss(A)-gauss(B)-t*(Phi(B)-Phi(A))}
const KH=1.5,jepit=(r,k)=>Math.max(-k,Math.min(k,r))
// Statistik pada campuran (1 − d) normal standar + d titik x.
const geserT=(s,x,d)=>{
  if(s===0)return d*x
  if(s===1){const m=kuantilZ(.5/(1-d));return x>m?m:x<-m?-m:x}
  if(x===0)return 0
  let a=-9,b=9;for(let i=0;i<80;i++){const c=(a+b)/2;if((1-d)*lamHuber(c,KH)+d*jepit(x-c,KH)>0)a=c;else b=c}return (a+b)/2}
const pengaruh=(s,x)=>s===0?x:s===1?Math.sign(x)*Math.sqrt(Math.PI/2):jepit(x,KH)/(Phi(KH)-Phi(-KH))
define('pengaruhLab','10.6',0,'ukur-pengaruh','Campurkan sedikit, lalu ukur gesernya','Populasinya normal standar. Pilih statistik, letak campuran x, dan bagian campuran δ.',[
  [{s:0,d:1,x:3},'Rata-rata, campuran di 3','Lima persen populasi dipindah ke 3. Rata-ratanya bergeser 0,15. Dibagi 0,05, hasilnya 3, sama dengan jarak x dari pusat. Tebak dulu, berapa kalau statistiknya median?','Ganti ke median'],
  [{s:1,d:1,x:3},'Median, campuran di 3','Gesernya hanya sekitar 0,066. Dibagi 0,05 hasilnya sekitar 1,32. Limitnya sekitar 1,253.','Jauhkan ke 5'],
  [{s:1,d:1,x:5},'Median, campuran di 5','Tidak ada yang berubah. Angka 3 dan 5 sama-sama ada di kanan median yang baru, sekitar 0,066. Jadi keduanya menggesernya sama jauh.','Taruh di pusat'],
  [{s:1,d:1,x:0},'Tepat di median','Kedua sisi tetap seimbang, jadi mediannya tidak bergeser. Pengaruhnya 0.','Pakai Huber, x tetap 0'],
  [{s:2,d:1,x:0},'Huber, campuran di pusat','Huber juga tidak bergeser. Normal standar simetris, jadi tarikan dari kiri dan kanan tetap sama besar, dan campuran di 0 tidak menarik ke mana pun. Rata-rata, median, dan Huber semuanya tetap di 0.','Pindahkan campuran ke 3'],
  [{s:2,d:1,x:3},'Huber dengan k = 1,5','Sekarang Huber bergeser sekitar 0,091. Dibagi δ = 0,05 hasilnya sekitar 1,824. Itu untuk campuran 5%. Fungsi pengaruh adalah limitnya ketika δ menuju 0, sekitar 1,731. Di luar batas pengaruhnya berhenti naik. Tekan “Atur sendiri” untuk mengecilkan δ. Di setiap x yang tetap, kedua garis makin dekat.']
],()=>[pick('s','Statistik',['rata-rata','median','Huber, k = 1,5'],0)+pick('d','Bagian campuran δ',['20%','5%','0,1%'],1)+range('x','Letak campuran x',-5,5,3,'',.1),({s,d,x})=>{
  // Posisi persepuluhan dibulatkan dulu, jadi 0 tetap tepat 0. Angka di kendali dan pembacaan layar ditulis 3,0.
  const q=Math.round(x*10)/10||0,qt=q.toFixed(1).replace('.',',').replace('-','−'),kendali=$('[data-lab=pengaruhLab] [name=x]');$('output',kendali.parentElement).textContent=qt;kendali.setAttribute('aria-valuetext',qt)
  const L=[.2,.05,.001][d],g=geserT(s,q,L),r=g/L,i=pengaruh(s,q),D=datar(-5,5,-5,5,{tx:[-5,-2.5,0,2.5,5],ty:[-5,0,5],lx:'letak campuran x',ly:'geser ÷ δ',h:248,kiri:36}),{X,Y}=D
  const kiri=s===1?garis(X(-5),Y(pengaruh(1,-1)),X(0),Y(pengaruh(1,-1)),'stroke="var(--accent)" stroke-width="2.8"')+garis(X(0),Y(pengaruh(1,1)),X(5),Y(pengaruh(1,1)),'stroke="var(--accent)" stroke-width="2.8"')+titik(X(0),Y(pengaruh(1,-1)),false)+titik(X(0),Y(pengaruh(1,1)),false)+titik(X(0),Y(0)):kurva(z=>pengaruh(s,z),X,Y,-5,5,'stroke="var(--accent)" stroke-width="2.8"',200)
  const nama=['rata-rata','median','penaksir Huber'][s],dg=d===2?6:4,dekat=s===1&&Math.abs(q)<kuantilZ(.5/(1-L))
  return [hint(s===0?'Garis penuh: fungsi pengaruh. Garis putus-putus: geser dibagi δ. Untuk rata-rata keduanya berimpit di semua δ.':s===1?'Garis penuh: fungsi pengaruh. Garis putus-putus: geser dibagi δ. Titik kecil di tengah gambar: pengaruhnya 0 kalau x tepat di median. Di dekat loncatan itu δ harus sangat kecil supaya kedua garis dekat.':'Garis penuh: fungsi pengaruh. Garis putus-putus: geser dibagi δ. Makin kecil δ, makin dekat keduanya di setiap x yang tetap.')+svg(312,248,D.sumbu+garis(X(-5),Y(0),X(5),Y(0),'stroke="var(--line)"')+kiri+kurva(z=>geserT(s,z,L)/L,X,Y,-5,5,PUTUS,s===1?1000:160)+tanda(X(q),Y(r)),`Fungsi pengaruh ${nama} pada normal standar. Di x = ${qt} pengaruhnya ${kata(i,3)}, dan geser dibagi δ ${kata(r,3)}.`)
    +metrics(['Geser',bulatkan(nol(g),dg),`δ = ${number(L,3)}`],['Geser ÷ δ',bulatkan(nol(r),3),'untuk δ ini'],['Pengaruh',bulatkan(i,3),'δ → 0']),
    `${s===0?'Pengaruh pada rata-rata tidak punya batas.':s===1?'Pengaruh pada median tidak pernah lebih dari sekitar 1,253 di kedua arah.':'Pengaruh pada Huber tidak pernah lebih dari sekitar 1,731 di kedua arah.'} ${i===0?`Campurannya tepat di pusat, jadi ${nama} tidak bergeser.`:`Untuk δ = ${['20%','5%','0,1%'][d]} ini, ${nama} bergeser ${kata(Math.abs(g),dg)} ke ${g>0?'kanan':'kiri'}${dekat?', tepat ke x, karena x lebih dekat ke pusat daripada geser terbesarnya':''}. Perkiraan cepatnya, δ × pengaruh, ${s?'':'sama persis, yaitu '}${kata(L*i,dg)}.${i<0?' Tanda minus berarti ke kiri.':''}`}`]
}])

const TUNGGU=[[1,2,2,3,3,4,6,8,12,29],[1,2,3,10]]
const T90=[1.8331129326536335,2.3533634348018264]
// Satu undian ulang. Mengembalikan rata-ratanya dan T*. Galat baku nol memberi T* tak berhingga menurut tanda pembilang.
const undianUlang=(D,m,u)=>{const n=D.length;let a=0,b=0,sama=true,p=D[Math.floor(n*u())];for(let i=0;i<n;i++){const v=i?D[Math.floor(n*u())]:p;if(v!==p)sama=false;a+=v-m;b+=(v-m)**2}const r=a/n;return [m+r,sama?(r>0?Infinity:r<0?-Infinity:NaN):r/Math.sqrt((b-a*r)/(n-1)/n)]}
// Kelas [kiri, kanan). Nilai yang tepat di batas kelas dilekatkan dulu, supaya galat hitung tidak memindahkannya ke kelas sebelah.
const kelasLekat=(data,a,b,n)=>{const c=Array(n).fill(0);let luar=0;for(const x of data){const t=(x-a)/(b-a)*n,r=Math.round(t),i=isFinite(t)?Math.floor(Math.abs(t-r)<1e-11?r:t):-1;if(i>=0&&i<n)c[i]++;else luar++}return [c,luar]}
const urut=V=>V.sort((a,b)=>a===b?0:a<b?-1:1)
define('selangBootLab','10.6',0,'coba-selang','Dua selang dari undian yang sama','Pilih data, cara membuat selang, dan banyaknya undian ulang. Setiap undian mengambil data sebanyak aslinya, dengan pengembalian. Keempat waktu tunggu 1, 2, 3, dan 10 menit adalah contoh lain, terpisah dari sepuluh hari tadi.',[
  [{d:0,c:0,B:1},'Persentil, 10 hari','Histogram ini berisi rata-rata dari masing-masing 999 undian ulang. Garis tegak menandai urutan 5% dan 95%. Selangnya dari 3,5 sampai 11,6. Tebak dulu, apakah bootstrap-t lebih ke kanan?','Pakai bootstrap-t'],
  [{d:0,c:1,B:1},'Bootstrap-t, 10 hari','Sekarang setiap undian diukur dalam galat bakunya sendiri. Ekor kirinya jauh lebih panjang. Setelah dibalik, selangnya memanjang ke kanan.','Perbanyak undian'],
  [{d:0,c:1,B:2},'9.999 undian','Ini 9.999 undian baru dengan benih lain. Ujung selangnya hanya berubah sedikit. Undian yang banyak mengurangi galat undian. Ia tidak menambah data.','Contoh kedua'],
  [{d:1,c:1,B:2},'Contoh kedua, hanya empat data','Datanya 1, 2, 3, dan 10 menit. Undian yang semua angkanya sama punya galat baku 0. Selangnya sangat lebar, karena empat data hampir tidak memberi tahu bentuk ekornya. Tekan “Atur sendiri” untuk mengundi lagi.']
],()=>{let k=0,dulu='';return [pick('d','Data',['sepuluh hari tadi','contoh kedua: 1, 2, 3, 10 menit'],0)+pick('c','Cara',['persentil','bootstrap-t'],0)+pick('B','Undian ulang B',['199','999','9.999'],1)+undi(),({d,c,B},aksi)=>{
  if(d+'|'+B!==dulu)k=0;dulu=d+'|'+B
  if(aksi==='undi')k++
  const D=TUNGGU[d],n=D.length,m=rata(D),se=Math.sqrt(ragam(D)/n),b=[199,999,9999][B],u=acak(1061,(d*3+B)*1000+k),R=seq(b,()=>undianUlang(D,m,u)),V=urut(R.map(r=>r[c])),i=(b+1)/20-1,j=(b+1)*19/20-1,a=V[i],z=V[j],habis=R.filter(r=>!isFinite(r[1])).length
  const [lo,hi]=c?[m-z*se,m-a*se]:[a,z],bisa=isFinite(lo)&&isFinite(hi),[p,q]=c?[d?-12:-8,4]:d?[0,10]:[0,20],[isiK,luar]=kelasLekat(V,p,q,c?d?32:36:d?20:40),M=rapih(Math.max(...isiK)/b/((q-p)/isiK.length)*1.05)
  const {X,Y,latar,sumbu}=bidang(p,q,M,{tx:c?d?[-12,-8,-4,0,4]:[-8,-6,-4,-2,0,2,4]:d?[0,2,4,6,8,10]:[0,5,10,15,20],ty:[0,M/2,M],lab:c?'T* dari satu undian ulang':'rata-rata satu undian ulang, menit',h:214,kiri:46,puncak:14,fx:v=>String(v).replace('-','−')}),g=v=>v>p&&v<q?putus(X(v),14,Y(0)):'',neg=s=>s.replace('-','−'),sampai=(a,b)=>neg(number(a,2))+(a<0?' sampai ':'–')+neg(number(b,2))
  return [hint(`Data: ${D.slice(0,-1).join(', ')}, dan ${D[n-1]} menit. Luas semua batang adalah bagian undian yang masuk ke gambar. Setiap batang memuat tepi kirinya, tidak memuat tepi kanannya. Garis tegak: kuantil 5% dan 95%.${luar?` ${number(luar)} undian di luar gambar${[a,z].some(v=>v<=p||v>=q)?', termasuk salah satu kuantilnya':''}.`:''}`)+svg(312,214,latar+batangKelas(isiK,b,p,q,X,Y)+sumbu+g(a)+g(z),`Histogram ${number(b)} undian ulang. Selang 90 persen dari ${kata(lo,2)} sampai ${kata(hi,2)} menit.`)
    +metrics(['Selang 90%',bisa?(c?'≈ ':'')+sampai(lo,hi):'tidak ada','menit'],['Kuantil undian',`${c&&isFinite(a)?'≈ ':''}${isFinite(a)?neg(number(a,2)):'−∞'}; ${isFinite(z)?neg(number(z,2)):'+∞'}`,'5% dan 95%'],['Selang t biasa','≈ '+sampai(m-T90[d]*se,m+T90[d]*se),'pembanding']),
    `${!bisa?'Terlalu banyak undian yang galat bakunya 0, jadi kuantilnya tak berhingga dan selang ini tidak bisa dipakai. ':`Selang ini menjangkau ${kata(m-lo,2)} menit ke kiri dari rata-rata data ${number(m)}, dan ${kata(hi-m,2)} menit ke kanan. `}${c&&lo<0&&bisa?'Batas bawahnya negatif, padahal waktu tunggu tidak pernah negatif. ':''}${c?habis?`Ada ${number(habis)} undian yang galat bakunya 0. `:'Tidak ada undian yang galat bakunya 0. ':''}Ini putaran ke-${k+1} untuk data dan B ini. Data atau B yang lain memakai benih lain.`]
}]})

const EKSPONLAB=[['normal standar',u=>normalAcak(u),0],['eksponensial',u=>-Math.log(u()),1],['lognormal',u=>Math.exp(normalAcak(u)),Math.exp(.5)]],T90N=[2.13184678632665,1.7613101357748562,1.6765508919142635]
// 1.000 sampel, masing-masing diundi ulang 199 kali. Mencatat berapa kali μ di kiri selang dan di kanan selang.
const cakupBoot=(s,N,t90,u)=>{const C=[[0,0],[0,0],[0,0]],B=199,[,tarik,mu]=EKSPONLAB[s],A=new Float64Array(B),T=new Float64Array(B),x=new Float64Array(N)
  for(let r=0;r<1000;r++){let S=0;for(let i=0;i<N;i++)S+=x[i]=tarik(u);const m=S/N;let q=0;for(let i=0;i<N;i++)q+=(x[i]-m)**2;const se=Math.sqrt(q/(N-1)/N)
    for(let b=0;b<B;b++){let a=0,w=0,p=-1,sama=true;for(let i=0;i<N;i++){const j=Math.floor(N*u());if(i&&j!==p)sama=false;p=j;const v=x[j]-m;a+=v;w+=v*v}a/=N;A[b]=m+a;T[b]=sama?(a>0?Infinity:-Infinity):a/Math.sqrt((w-N*a*a)/(N-1)/N)}
    A.sort();T.sort();[[A[9],A[189]],[m-T[189]*se,m-T[9]*se],[m-t90*se,m+t90*se]].forEach(([l,h],c)=>{if(mu<l)C[c][0]++;else if(mu>h)C[c][1]++})}
  return C}
define('cakupBootLab','10.6',0,'ulang-cakupan','Ulangi seluruh percobaan','Pilih sebaran dan banyaknya data. Setiap putaran membuat 1.000 sampel, dan setiap sampel diundi ulang 199 kali.',[
  [{s:0,n:1},'Data normal, n = 15','Persentil memuat nilai yang benar lebih jarang daripada janji 90%. Dua cara lain dekat dengan janji. Tebak dulu, siapa yang paling terganggu kalau datanya miring?','Pakai lognormal'],
  [{s:2,n:1},'Data lognormal, n = 15','Ketiganya turun. Hampir semua kesalahan ada di satu sisi, yaitu selang yang seluruhnya terlalu rendah. Bootstrap-t paling sedikit terganggu.','Pakai 50 data'],
  [{s:2,n:2},'Data lognormal, n = 50','Di putaran ini ketiganya lebih dekat ke 90% daripada di putaran n = 15, tetapi masih di bawahnya. Untuk sebaran yang semiring ini, 50 data belum cukup.','Hanya 5 data'],
  [{s:1,n:0},'Data eksponensial, n = 5','Dengan lima data, persentil paling jauh dari janji. Bootstrap-t lebih baik, dengan selang yang bisa sangat lebar. Tekan “Atur sendiri” untuk mengundi lagi.']
],()=>{let k=0,dulu='';return [pick('s','Sebaran data',['normal','eksponensial','lognormal'],0)+pick('n','Banyaknya data n',['5','15','50'],1)+undi('Ulangi 1.000 sampel'),({s,n},aksi)=>{
  if(s+'|'+n!==dulu)k=0;dulu=s+'|'+n
  if(aksi==='undi')k++
  const N=[5,15,50][n],C=cakupBoot(s,N,T90N[n],acak(1062,(s*3+n)*1000+k)),nama=['Persentil','Bootstrap-t','t biasa'],atasM=Math.max(.1,rapih(Math.max(...C.flat())/1000*1.02)),X=skala(0,atasM,156,300),W=skala(0,atasM,156,12),f=v=>number(v/1000,3)
  const isi=[atasM/2,atasM].map(v=>garis(X(v),30,X(v),186,'stroke="var(--line)"')+garis(W(v),30,W(v),186,'stroke="var(--line)"')+teks(Math.min(X(v),296),203,number(v,3),tengah+' font-size="12.5"')+teks(Math.max(W(v),16),203,number(v,3),tengah+' font-size="12.5"')).join('')+teks(150,16,'selang terlalu tinggi',kanan+' font-size="12.5" class="q"')+teks(162,16,'selang terlalu rendah','font-size="12.5" class="q"')+nama.map((t,i)=>teks(12,46+i*50,t,'font-size="13"')+kotak(W(C[i][0]/1000),52+i*50,156-W(C[i][0]/1000),18,UNGU)+kotak(156,52+i*50,X(C[i][1]/1000)-156,18,EMAS)).join('')+garis(156,52,156,186,'stroke="var(--ink)"')+[X(.05),W(.05)].map(v=>garis(v,30,v,186,PUTUS)).join('')+teks(156,203,'0',tengah+' font-size="12.5"')+teks(156,221,'bagian sampel yang meleset',tengah+' font-size="13" class="q"')
  return [hint('Batang ke kiri: seluruh selang ada di atas nilai yang benar. Batang ke kanan: seluruh selang ada di bawahnya. Garis putus-putus: 0,05 di setiap sisi.')+svg(312,226,isi,nama.map((t,i)=>`${t}: ${f(C[i][0])} terlalu tinggi, ${f(C[i][1])} terlalu rendah`).join('. ')+'.')
    +metrics(...nama.map((t,i)=>[t,number(1-(C[i][0]+C[i][1])/1000,3),'cakupan undian'])),
    `Janjinya 0,9. Kalau cakupan sebenarnya 0,9, galat undian khas untuk 1.000 sampel sekitar 0,0095. Jadi beda yang kecil antarputaran wajar. Ini putaran ke-${k+1} untuk pilihan ini.`]
}]})
init()
