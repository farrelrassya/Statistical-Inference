'use strict'
// Alat gambar dan angka yang dipakai semua kegiatan Bab 5.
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
const bulatkan=(x,d=2)=>{const r=Math.round(x*10**d)/10**d;return (Math.abs(r-x)<1e-9?'':'≈ ')+angka(x,d)}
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
const bulatTepat=(p,d=4)=>{const r=Math.round(p*10**d)/10**d;return Math.abs(r-p)<1e-13?number(p,d):p<5*10**-d?'≈ '+ilmiah(p):kira(p,1-p,d)}
// Angka di dalam kalimat: "sekitar" kalau dibulatkan.
const kata=(x,d=2)=>bulatkan(x,d).replace('≈ ','sekitar ')
// Lintasan yang boleh keluar dari gambar. Bagian di luar lo..hi tidak digambar. Mengembalikan [gambar, banyak titik di luar].
const lintasan=(M,X,Y,lo,hi,o)=>{let d='',pena=false,luar=0;M.forEach((m,i)=>{if(m<lo||m>hi){luar++;pena=false;return}d+=(pena?'L':'M')+X(i+1).toFixed(1)+' '+Y(m).toFixed(1);pena=true});return [`<path d="${d}" fill="none" stroke-linejoin="round" ${o}/>`,luar]}
// Rata-rata berjalan: rata-rata dari 1, 2, 3, ... data pertama.
const berjalan=D=>{let s=0;return D.map((x,i)=>(s+=x)/(i+1))}
// Sampul Bab 5: satu kotak tetap berisi 10 telur. Setiap pengambilan memberi 3 telur dan satu rata-rata baru. Telurnya dikembalikan setelah ketiganya ditimbang.
labs.telur=root=>{
  root.innerHTML='<div class="kicker">Satu kotak, 10 telur, berat dalam gram</div><div class="layar"></div><div class="ket" role="status" aria-atomic="true"></div><div class="btns"><button type="button" class="go">Ambil 3 telur lagi</button><button type="button">Mulai lagi</button></div>'
  const W=[52,55,57,58,59,61,62,63,65,68],MAKS=40,[ambil,ulang]=$$('button',root);let u,S
  const undiTelur=()=>{const a=seq(10,i=>i);for(let i=0;i<3;i++){const j=i+Math.floor(u()*(10-i));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,3).sort((p,q)=>p-q)}
  const jumlah=s=>sum(s.map(i=>W[i])),X=skala(53,67,16,290)
  function show(){
    const s=S.at(-1),n=S.length,J=S.map(jumlah),kini=J.at(-1),c={}
    const telur=W.map((w,i)=>{const x=32+60.5*(i%5),y=34+62*Math.floor(i/5),on=s.includes(i);return `<path d="M${x} ${y-27}c13 0 21 19 21 31a21 20 0 0 1 -42 0c0 -12 8 -31 21 -31z" fill="${on?'var(--gold)':'#fff'}" stroke="${on?'var(--contrast)':'var(--edge)'}" stroke-width="${on?2.5:1.2}"/>`+teks(x,y+9,w,tengah+` font-size="16" font-weight="${on?700:500}"`)}).join('')
    const titik3=J.map((j,i)=>{c[j]=(c[j]||0)+1;const akhir=i===n-1;return `<circle cx="${X(j/3).toFixed(1)}" cy="${(206-6.4*c[j]).toFixed(1)}" r="${akhir?4.6:3}" fill="${akhir?'var(--gold)':'var(--accent)'}" stroke="${akhir?'var(--contrast)':'var(--accent)'}" stroke-width="${akhir?2:.5}"/>`}).join('')
    const sumbu=garis(X(53),208,X(67),208,'stroke="var(--ink)"')+[54,57,60,63,66].map(v=>garis(X(v),208,X(v),213,'stroke="var(--ink)"')+teks(X(v),228,v,tengah+' font-size="13"')).join('')+teks(153,245,'rata-rata 3 telur, gram',tengah+' font-size="13" class="q"')
    $('.layar',root).innerHTML=svg(306,250,telur+garis(X(60),150,X(60),208,'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="5 4"')+teks(X(60)+5,148,'kesepuluh telur: 60',tengah+' font-size="13"')+titik3+sumbu,`Kotak berisi telur ${W.join(', ')} gram. Terambil ${daftar(s.map(i=>W[i]))} gram. ${n} rata-rata sampel sudah dicatat di sumbu dari 54 sampai 66 gram.`)
    const isi=(r,n,s,u,tutup)=>`<div class="tally3"${tutup?' aria-hidden="true"':''}><b>${r}\u00a0gram</b><small>Pengambilan ke-${n}: (${s})\u00a0÷\u00a03.</small><small>${u}</small></div>`,AWAL='Telur kuning yang terambil. Garis putus-putus: rata-rata kesepuluh telur, 60\u00a0gram.',lanjut=(p,q)=>`Sejauh ini dari ${p} sampai ${q}\u00a0gram. Rata-rata kesepuluh telur tetap 60\u00a0gram.`
    // Dua salinan tersembunyi menahan tinggi keterangan, supaya tombolnya tidak bergeser.
    $('.ket',root).innerHTML='<div class="tumpuk">'+isi('≈ 65,33',40,'63 + 65 + 68',lanjut('54,67','65,33'),true)+isi('≈ 65,33',40,'63 + 65 + 68',AWAL,true)+isi(bulatkan(kini/3),n,s.map(i=>W[i]).join(' + '),n===1?AWAL:lanjut(number(Math.min(...J)/3,2),number(Math.max(...J)/3,2)))+'</div>'
    ambil.disabled=n>=MAKS;ambil.textContent=n>=MAKS?'Sudah 40 kali':'Ambil 3 telur lagi';ulang.disabled=n===1
  }
  const mulai=()=>{u=acak(5003,1);S=[undiTelur()];show()}
  ambil.onclick=()=>{S.push(undiTelur());show();if(ambil.disabled)ulang.focus()}
  ulang.onclick=()=>{mulai();ambil.focus()}
  mulai()
}
// §5.1 Sampel acak
define('kartuLab','5.1',0,'dua-kartu','Dua kartu','Pilih caranya, lalu ubah banyaknya kartu.',[
  [{m:0,n:5,x:1},'Kartu dikembalikan','Semua 25 pasangan sama mungkin, termasuk dua kartu yang sama. Kalau kartu pertama nomor 1, peluang kartu kedua juga nomor 1 adalah 1/25 dibagi jumlah barisnya, 1/5. Hasilnya 1/5.','Jangan dikembalikan'],
  [{m:1,n:5,x:1},'Kartu tidak dikembalikan','Kartu pertama tetap nomor 1, tetapi sekarang disisihkan. Kotaknya tinggal berisi 4 kartu, jadi nomor 1 tidak bisa terambil lagi. Pasangan di diagonal menjadi mustahil. Jumlah setiap kolom tetap 1/5. Jadi kartu kedua punya sebaran yang sama dengan kartu pertama, tetapi keduanya tidak bebas.','Kurangi menjadi 3 kartu'],
  [{m:1,n:3,x:1},'Kotak berisi 3 kartu, yang pertama tetap nomor 1','Kartu pertama masih disisihkan, jadi tersisa nomor 2 dan 3. Sebelum kartu pertama dibuka, peluang kartu kedua nomor 2 adalah 1/3. Setelah kartu pertama ternyata nomor 1, peluangnya 1/2. Hitungannya: isi kotak 1/6 dibagi jumlah baris 1/3. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('m','Setelah kartu pertama',['Dikembalikan','Tidak dikembalikan'],0)+range('n','Banyaknya kartu N',3,6,5)+choose('x','Kartu pertama',[[1,'Nomor 1'],[2,'Nomor 2'],[3,'Nomor 3']],1)+'<small>Tiga nomor ini contoh. Kalau kartu pertama nomor lain, baca barisnya dengan cara yang sama.</small>',({m,n,x})=>{
  const d=m?n*(n-1):n*n,w=(304-44-48)/n,h=30,X=i=>44+w*(i-1),Y=j=>54+h*(j-1),p=(i,j)=>m&&i===j?0:1,lain=x===1?2:1
  const sel=seq(n,i=>seq(n,j=>{const a=i+1,b=j+1,v=p(a,b),on=a===x;return kotak(X(b),Y(a),w-3,h-3,`rx="4" fill="${on?'var(--gold)':v?'var(--selected)':'#fff'}" stroke="${on?'var(--contrast)':'var(--edge)'}"`)+teks(X(b)+w/2-1.5,Y(a)+19,v?`1/${d}`:'0',tengah+' font-size="13"')}).join('')).join('')
  const H=Y(n)+h
  return [hint(`Baris: kartu pertama. Kolom: kartu kedua. Angka di kotak: peluang pasangan itu. Baris kuning: kartu pertama nomor ${x}. Di tepi: jumlah setiap baris dan setiap kolom.`)+svg(312,H+32,teks(4,16,'pertama ↓','font-size="13" class="q"')+teks(44+w*n/2,16,'kartu kedua →',tengah+' font-size="13" class="q"')+teks(304,16,'jumlah',kanan+' font-size="13" class="q"')+seq(n,j=>teks(X(j+1)+w/2-1.5,42,j+1,tengah+' font-size="14" font-weight="700"')).join('')+seq(n,i=>teks(28,Y(i+1)+19,i+1,tengah+' font-size="14" font-weight="700"')+teks(304,Y(i+1)+19,`1/${n}`,kanan+` font-size="13" font-weight="${i+1===x?700:400}"`)).join('')+sel+garis(4,H+3,304,H+3,'stroke="var(--ink)"')+teks(4,H+22,'jml','font-size="13" class="q"')+seq(n,j=>teks(X(j+1)+w/2-1.5,H+22,`1/${n}`,tengah+' font-size="13"')).join(''),`Tabel ${n} kali ${n}. ${m?`Peluang di diagonal 0, yang lain 1/${d}.`:`Semua peluang 1/${d}.`} Jumlah setiap baris dan setiap kolom 1/${n}.`)+metrics(['Kartu kedua nomor\u00a0'+x,m?'0':`1/${n}`,m?`0 ÷ 1/${n}`:`1/${d} ÷ 1/${n}`],['Kartu kedua nomor\u00a0'+lain,m?`1/${n-1}`:`1/${n}`,`1/${d} ÷ 1/${n}`]),
    m?`Kedua peluang itu dihitung setelah kartu pertama diketahui nomor ${x}. Sebelum itu, setiap nomor punya peluang 1/${n} di posisi kedua. Karena berubah, keduanya tidak bebas.`:`Kedua peluang itu dihitung setelah kartu pertama diketahui nomor ${x}. Nilainya sama dengan sebelum kartu pertama dibuka, 1/${n}. Jadi keduanya bebas.`]
}])

define('papanLab','5.1',0,'umur-papan','Umur papan','Ubah rata-rata umur dan banyaknya papan.',[
  [{b:4,n:1,t:2},'Satu papan','Rata-rata umur papan 4 tahun. Peluang satu papan bertahan lebih dari 2 tahun sekitar 0,6065.','Pasang 3 papan'],
  [{b:4,n:3,t:2},'Tiga papan, semuanya harus bertahan','Kalikan tiga kali: 0,6065 × 0,6065 × 0,6065, sekitar 0,2231.','Pasang 10 papan'],
  [{b:4,n:10,t:2},'Sepuluh papan','Peluangnya tinggal sekitar 0,0067. Setiap papan cukup awet, tetapi kita meminta semuanya bertahan sekaligus. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('b','Rata-rata umur β',1,10,4,' tahun')+range('n','Banyaknya papan n',1,20,1)+range('t','Harus bertahan lebih dari',0,6,2,' tahun',.5),({b,n,t})=>{
  const f=x=>Math.exp(-x/b)/b,p=Math.exp(-t/b),P=seq(20,i=>Math.exp(-t*(i+1)/b)),s=P[n-1],e12=Math.exp(-12/b),m=rapih(1.02/b),A=bidang(0,12,m,{tx:[0,2,4,6,8,10,12],ty:[0,m],lab:'umur satu papan, tahun',h:150,kiri:46}),B=bidang(.3,20.7,1,{tx:[1,5,10,15,20],ty:[0,.5,1],lab:'banyaknya papan n',h:160,kiri:46})
  return [hint(`Atas: kepadatan umur satu papan, per tahun. Luas kuning dari ${number(t)} sampai 12 tahun ${kata(p-e12,4)}. Bagian di atas 12 tahun tidak tergambar, luasnya ${kata(e12,4)}. Jumlahnya peluang satu papan bertahan. Bawah: peluang semua papan bertahan, batang kuning untuk n yang dipilih.`)+'<div class="berdampingan">'+svg(312,150,A.latar+luasan(f,A.X,A.Y,t,12)+kurva(f,A.X,A.Y,0,12)+A.sumbu,`Kepadatan eksponensial dengan rata-rata ${b} tahun. Luas di kanan ${number(t)} tahun ${ekorTeks(p)}.`)+svg(312,160,B.latar+batang(P,B.X,B.Y,1,i=>i===n?EMAS:UNGU,.7)+B.sumbu,`Peluang semua ${n} papan bertahan ${ekorTeks(s)}.`)+'</div>'+metrics(['Satu papan',t===0?'1':kira(p,-Math.expm1(-t/b)),t===0?'pasti':`e pangkat −${number(t/b,3)}`],[n===1?'Semua, n = 1':`Semua ${n} papan`,t===0?'1':kiraKecil(s,-Math.expm1(-t*n/b)),t===0?'pasti':`e pangkat −${number(t*n/b,3)}`]),
    t===0?'Umur papan selalu lebih dari 0 dengan peluang 1, jadi kedua peluangnya 1.':n===1?'Dengan satu papan, kedua peluang itu sama.':`Papan-papannya bebas, jadi peluangnya dikalikan ${n} kali. Rata-rata umur satu papan tetap ${b} tahun.${s<.01?' Batangnya terlalu pendek untuk terlihat, tetapi peluangnya tetap positif.':''}`]
}])

const ISI=[20,50,100,1000],BAGIAN=[.5,.8,.9]
define('sepuluhLab','5.1',0,'sepuluh-kartu','Dengan atau tanpa pengembalian','Ubah banyaknya kartu dan banyaknya pengambilan.',[
  [{i:3,g:1,k:10},'1.000 kartu, 10 pengambilan','800 dari 1.000 kartu bernomor di atas 200. Tanpa pengembalian, peluang semuanya di atas 200 sekitar 0,1062. Kalau kartunya dikembalikan, sekitar 0,1074. Hampir sama.','Kecilkan menjadi 50 kartu'],
  [{i:1,g:1,k:10},'50 kartu, 40 di antaranya besar','Sekarang 10 kartu adalah seperlima dari isi kotak. Tanpa pengembalian peluangnya sekitar 0,0825. Dengan pengembalian tetap sekitar 0,1074.','Ambil 17 dari 20 kartu'],
  [{i:0,g:1,k:17},'20 kartu, 17 pengambilan','Hanya ada 16 kartu besar. Mengambil 17 kartu besar tanpa pengembalian mustahil, jadi peluangnya tepat 0. Dengan pengembalian masih mungkin. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('i','Banyaknya kartu N',ISI.map(v=>number(v)),3)+pick('g','Bagian kartu besar',['50%','80%','90%'],1)+range('k','Banyaknya pengambilan',1,20,10),({i,g,k})=>{
  const N=ISI[i],q=BAGIAN[g],M=Math.round(N*q),h=j=>{let r=1;for(let a=0;a<j;a++)r*=Math.max(0,M-a)/(N-a);return r},A=seq(20,j=>h(j+1)),B=seq(20,j=>q**(j+1)),a=A[k-1],b=B[k-1],D=bidang(.3,20.7,1,{tx:[1,5,10,15,20],ty:[0,.25,.5,.75,1],lab:'banyaknya pengambilan',h:200,kiri:46})
  return [hint('Batang: peluang semua kartu besar tanpa pengembalian. Batang kuning untuk banyaknya pengambilan yang dipilih. Lingkaran putih: peluang kalau setiap kartu dikembalikan.')+svg(312,200,D.latar+batang(A,D.X,D.Y,1,j=>j===k?EMAS:UNGU,.7)+B.map((v,j)=>titik(D.X(j+1),D.Y(v),false,'var(--contrast)',3.2)).join('')+D.sumbu,`N = ${N}, ${M} kartu besar, ${k} pengambilan. Tanpa pengembalian ${a===0?'0':ekorTeks(a)}, dengan pengembalian ${ekorTeks(b)}.`)+metrics(['Tanpa pengembalian',a===0?'0':bulatTepat(a),`${number(M)} kartu besar dari ${number(N)}`],['Dengan pengembalian',bulatTepat(b),`${number(q)} pangkat ${k}`]),
    k>M?`Kartu besarnya hanya ${M}. Tanpa pengembalian, ${k} kartu besar mustahil didapat, jadi peluangnya tepat 0. Ini berbeda dari batang yang hanya terlalu pendek untuk terlihat.`:k===1?'Untuk satu pengambilan, mengembalikan atau tidak tentu tidak ada bedanya.':`Tanpa pengembalian peluangnya lebih kecil. ${k} kartu adalah ${kata(100*k/N,1)}% dari isi kotak, dan hasil tanpa pengembalian ${kata(100*a/b,1)}% dari hasil dengan pengembalian.`]
}])
// §5.2 Jumlah dan rata-rata sampel
const TELUR=[56,58,61,65]
define('seimbangLab','5.2',0,'titik-seimbang','Titik seimbang','Geser a.',[
  [{a:57},'Coba a = 57','Jarak dari a ke keempat data: 1, 1, 4, dan 8. Dikuadratkan lalu dijumlahkan: 1 + 1 + 16 + 64 = 82.','Geser a ke 60'],
  [{a:60},'a = 60, rata-ratanya','Sekarang jumlahnya 16 + 4 + 1 + 25 = 46. Ini titik terendah kurva.','Geser a ke 63'],
  [{a:63},'a = 63','Jumlahnya kembali 82. Kurvanya setangkup di sekitar rata-rata: bergeser 3 ke kiri atau ke kanan menambah 4 × 9 = 36. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('a','Angka pembanding a',54,67,57,' gram',.5),({a})=>{
  const q=TELUR.map(x=>(x-a)**2),s=sum(q),f=v=>46+4*(v-60)**2,A=skala(54,67,46,300),B=bidang(54,67,250,{tx:[54,56,58,60,62,64,66],ty:[0,100,200],lab:'angka pembanding a, gram',h:190,kiri:46})
  const atasG=TELUR.map((x,i)=>{const y=22+17*i;return garis(A(a),y,A(x),y,'stroke="var(--accent)" stroke-width="2"')+titik(A(x),y,true,'var(--accent)',4.5)+teks(x<a?A(x)-9:A(x)+9,y+4.5,x,(x<a?kanan:'')+' font-size="13"')}).join('')+garis(A(a),10,A(a),86,'stroke="var(--contrast)" stroke-width="2.5"')
  return [hint('Atas: empat telur dan jaraknya ke a, garis cokelat. Bawah: jumlah kuadrat jarak untuk setiap a. Titik kuning: a yang kamu pilih.')+'<div class="berdampingan">'+svg(312,92,atasG,`Data 56, 58, 61, 65 gram. Garis pembanding di ${number(a)}.`)+svg(312,190,B.latar+kurva(f,B.X,B.Y,54,67)+B.sumbu+tanda(B.X(a),B.Y(s)),`Jumlah kuadrat jarak ${number(s)} untuk a = ${number(a)}. Nilai terkecil 46 di a = 60.`)+'</div>'+metrics(['Jumlah kuadrat',number(s),q.map(v=>number(v)).join(' + ')],['Kelebihan dari 46',number(s-46),a===60?'paling kecil':`4 × ${number(Math.abs(a-60))}²`]),
    a===60?'a sama dengan rata-rata data. Tidak ada angka lain yang memberi jumlah lebih kecil.':`a berjarak ${number(Math.abs(a-60))} gram dari rata-rata. Jumlahnya lebih besar ${number(s-46)}.`]
}])

const daduP=n=>{let d=[1];for(let i=0;i<n;i++){const e=Array(d.length+5).fill(0);d.forEach((p,s)=>{for(let k=0;k<6;k++)e[s+k]+=p/6});d=e}return d}
define('daduRata','5.2',0,'rata-dadu','Rata-rata dadu','Tambah banyaknya dadu.',[
  [{n:1},'Satu dadu','Keenam angka sama mungkin. Peluang hasilnya antara 3 dan 4 adalah 2 dari 6.','Rata-ratakan 4 dadu'],
  [{n:4},'Rata-rata 4 dadu','Pusatnya tetap 3,5. Simpangan bakunya separuh dari satu dadu. Peluang di antara 3 dan 4 naik menjadi sekitar 0,5216.','Rata-ratakan 10 dadu'],
  [{n:10},'Rata-rata 10 dadu','Peluangnya sekarang sekitar 0,6870. Hasil seperti 1 atau 6 masih mungkin, tetapi jarang sekali. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('n','Banyaknya dadu n',1,16,1),({n})=>{
  const P=daduP(n),s=Math.sqrt(35/12/n),dalam=i=>Math.abs((n+i)/n-3.5)<=.5+1e-9,p=sum(P.filter((v,i)=>dalam(i))),m=rapih(Math.max(...P)*1.04),B=bidang(.7,6.3,m,{tx:[1,2,3,4,5,6],ty:[0,m/2,m],lab:'rata-rata angka dadu',h:196,kiri:50}),w=Math.min(.5,.86/n),A=daduP(1)
  return [hint('Batang: peluang setiap nilai rata-rata. Kuning: rata-rata di antara 3 dan 4. Garis putus-putus: pusat 3,5. Garis tebal di bawahnya: satu simpangan baku ke kiri dan ke kanan.')+svg(312,196,B.latar+P.map((q,i)=>{const v=(n+i)/n;return kotak(B.X(v-w/2),B.Y(q),B.X(w)-B.X(0),B.Y(0)-B.Y(q),dalam(i)?EMAS.replace('1.5',n>6?'.7':'1.5'):UNGU)}).join('')+B.sumbu+putus(B.X(3.5),10,B.Y(0))+garis(B.X(3.5-s),B.Y(0)-3,B.X(3.5+s),B.Y(0)-3,'stroke="var(--ink)" stroke-width="5"'),`Sebaran rata-rata ${n} dadu. Simpangan baku ${number(s,3)}.`)+metrics(['Simpangan baku',bulatkan(s,3),n===1?'satu dadu':`1,708 ÷ √${n}`],['Di antara 3 dan 4',bulatkan(p,4),'peluang, ujung ikut']),
    n===1?'Rata-rata satu dadu adalah angkanya sendiri.':`Rata-rata dari semua kemungkinan tetap 3,5. Dengan ${n} dadu, simpangan bakunya ${kata(100/Math.sqrt(n),1)}% dari simpangan baku satu dadu.`]
}])

const KARTU3=[[1,2,3],[1,2,6]]
const semuaRagam=(pop,n)=>{let L=[[0,0,1]];for(let i=0;i<n;i++){const m=new Map;for(const [a,b,c] of L)for(const x of pop){const k=(a+x)+','+(b+x*x),v=m.get(k);if(v)v[2]+=c;else m.set(k,[a+x,b+x*x,c])}L=[...m.values()]}const h=new Map;for(const [a,b,c] of L){const t=n*b-a*a;h.set(t,(h.get(t)||0)+c)}return [...h].sort((p,q)=>p[0]-q[0])}
define('bagiLab','5.2',0,'bagi-berapa','Dibagi n atau n − 1','Ganti pembaginya.',[
  [{k:0,n:2,b:1},'Dibagi n = 2','Dua kartu diambil dari kartu 1, 2, 3, dengan pengembalian. Ada 9 pasangan. Kalau kuadratnya dibagi 2, rata-rata dari semua pasangan hanya 1/3. Ragam kotaknya 2/3.','Bagi dengan n − 1'],
  [{k:0,n:2,b:0},'Dibagi n − 1 = 1','Sekarang rata-ratanya 2/3, tepat sama dengan ragam kotaknya. Satu sampel bisa memberi 0 atau 2. Yang tepat adalah rata-ratanya.','Ambil 5 kartu'],
  [{k:0,n:5,b:0},'Lima kartu','Rata-ratanya tetap 2/3. Nilainya sekarang lebih berkumpul. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('k','Isi kotak',['1, 2, 3','1, 2, 6'],0)+range('n','Banyaknya kartu n',2,6,2)+pick('b','Pembagi',['n − 1','n'],1),({k,n,b})=>{
  const pop=KARTU3[k],H=semuaRagam(pop,n),N=3**n,d=n*(b?n:n-1),V=H.map(([t,c])=>[t/d,c/N]),s2=k?14/3:2/3,e=sum(V.map(([v,p])=>v*p)),es=sum(V.map(([v,p])=>Math.sqrt(v)*p)),bx=k?13:2.2,m=rapih(Math.max(...V.map(v=>v[1]))*1.04),tebal=Math.min(5,Math.max(1.2,.6*Math.min(...V.slice(1).map((v,i)=>v[0]-V[i][0]))*260/(1.04*bx))),B=bidang(-.04*bx,bx,m,{tx:k?[0,2,4,6,8,10,12]:[0,.5,1,1.5,2],ty:[0,m/2,m],lab:'ragam satu sampel',h:190,kiri:50})
  return [hint(`Garis tegak: nilai ragam yang mungkin dan peluangnya, dari ${number(N)} sampel yang sama mungkin. Garis putus-putus: ragam kotak. Segitiga kuning: rata-rata dari semua sampel.${tebal<4?' Kalau garisnya rapat, baca angkanya di daftar di bawah gambar.':''}`)+svg(312,190,B.latar+V.map(([v,p])=>garis(B.X(v),B.Y(0),B.X(v),B.Y(p),`stroke="var(--accent)" stroke-width="${tebal.toFixed(1)}"`)).join('')+B.sumbu+putus(B.X(s2),8,B.Y(0))+`<path d="M${B.X(e).toFixed(1)} ${(B.Y(0)-12).toFixed(1)}l7 13h-14z" fill="var(--gold)" stroke="var(--contrast)" stroke-width="1.5"/>`,`Sebaran ragam sampel dengan pembagi ${b?'n':'n − 1'}. Rata-ratanya ${number(e,4)}, ragam kotak ${number(s2,4)}.`)+metrics(['Rata-rata ragam',pecahan(Math.round(e*3*(b?n:1)),3*(b?n:1)),`ragam kotak ${pecahan(Math.round(s2*3),3)}`],['Rata-rata akarnya',bulatkan(es,4),`simpangan baku kotak ${bulatkan(Math.sqrt(s2),4)}`])+`<details class="angka"><summary>Lihat semua nilai ragam</summary><div class="tab rapat"><table><thead><tr><th scope="col">Ragam</th><th scope="col">Banyaknya sampel</th></tr></thead><tbody>${H.map(([t,c])=>`<tr><th scope="row">${bulatkan(t/d,4)}</th><td>${number(c)} dari ${number(N)}</td></tr>`).join('')}</tbody></table></div></details>`,
    b?`Dengan pembagi n, rata-ratanya hanya ${n-1}/${n} dari ragam kotak. Hasilnya cenderung terlalu kecil.`:`Dengan pembagi n − 1, rata-rata ragamnya tepat. Tetapi rata-rata akarnya masih di bawah simpangan baku kotak.`]
}])

define('rataanLab','5.2',0,'sebaran-rataan','Kepadatan rata-rata','Ubah n.',[
  [{k:0,n:4},'Empat telur','Berat telur normal dengan pusat 60 gram dan simpangan baku 4 gram. Rata-rata 4 telur juga normal, dengan simpangan baku 2 gram.','Kurangi ke 1 telur'],
  [{k:0,n:1},'Satu telur','Populasinya tetap, hanya n turun dari 4 ke 1. Simpangan bakunya naik dari 2 ke 4 gram. Peluang di antara 58 dan 62 gram turun dari sekitar 0,6827 ke 0,3829. Bentuknya tetap normal.','Satu waktu tunggu, n = 1'],
  [{k:1,n:1},'Satu waktu tunggu','Sekarang n tetap 1, hanya populasinya yang berganti. Waktu tunggu bus eksponensial dengan rata-rata 10 menit. Bentuknya jauh dari normal.','Rata-ratakan 10 hari'],
  [{k:1,n:10},'Rata-rata 10 hari','Rata-ratanya gamma dengan bentuk 10 dan skala 1. Pusatnya tetap 10 menit, tetapi nilai dekat 0 menjadi jarang. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('k','Populasi',['Berat telur, normal','Waktu tunggu, eksponensial'],0)+range('n','Ukuran sampel n',1,30,4),({k,n})=>{
  const s=k?10/Math.sqrt(n):4/Math.sqrt(n),f=k?gammaPdf(n,10/n):x=>gauss((x-60)/s)/s,g=k?gammaPdf(1,10):x=>gauss((x-60)/4)/4,[a,b]=k?[0,30]:[48,72],m=rapih(Math.max(...seq(241,i=>Math.max(f(a+(b-a)*i/240),g(a+(b-a)*i/240))))*1.03),B=bidang(a,b,m,{tx:k?[0,5,10,15,20,25,30]:[48,52,56,60,64,68,72],ty:[0,m/2,m],lab:k?'rata-rata waktu tunggu, menit':'rata-rata berat, gram',h:196,kiri:50})
  const p=k?gammaInc(n,1.2*n)[0]-gammaInc(n,.8*n)[0]:pusat(2/s),lo=k?8:58,hi=k?12:62,q=k?gammaInc(n,3*n)[1]:0
  return [hint(`Kurva tebal: kepadatan rata-rata n data. Kurva tipis: kepadatan satu data. Luas kuning: rata-rata di antara ${lo} dan ${hi}.${k?` Di atas 30 menit ada peluang ${ekorTeks(q)} untuk rata-rata n data dan ${ekorTeks(Math.exp(-3))} untuk satu data yang tidak tergambar.`:` Di luar 48 sampai 72 gram ada peluang ${ekorTeks(2*ekorZ(12/s))} untuk rata-rata n data dan ${ekorTeks(2*ekorZ(3))} untuk satu data yang tidak tergambar.`}`)+svg(312,196,B.latar+luasan(f,B.X,B.Y,lo,hi)+kurva(g,B.X,B.Y,a,b,TIPIS)+kurva(f,B.X,B.Y,a,b,undefined,240)+B.sumbu,`Kepadatan rata-rata ${n} data. Simpangan baku ${number(s,3)}.`)+metrics(['Simpangan baku',bulatkan(s,3),`${k?10:4} ÷ √${n}, ${k?'menit':'gram'}`],[`Di antara ${lo} dan ${hi}`,kira(p),'peluang']),
    k?`Rata-rata ${n} waktu tunggu: gamma dengan bentuk ${n} dan skala ${bulatkan(10/n,3).replace('≈ ','kira-kira ')} menit. Rata-ratanya tetap 10 menit.`:`Rata-rata ${n} telur: normal dengan pusat 60 dan ragam 16/${n}.`]
}])

define('konvolusiLab','5.2',0,'geser-tumpang','Menjumlahkan dua peubah','Geser z.',[
  [{k:0,z:.5},'Jumlah z = 0,5','Supaya jumlahnya 0,5, w harus di antara 0 dan 0,5. Panjang tumpang tindihnya 0,5, dan itulah kepadatan jumlahnya.','Geser z ke 1,5'],
  [{k:0,z:1.5},'Jumlah z = 1,5','Sekarang w paling kecil 0,5, karena peubah kedua paling besar 1. Tumpang tindihnya kembali 0,5.','Ganti ke waktu tunggu'],
  [{k:1,z:1.5},'Dua waktu tunggu','Setiap w di antara 0 dan z memberi tinggi yang sama, e pangkat −z. Luasnya z kali tinggi itu, sekitar 0,3347. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('k','Kedua peubah',['Seragam 0 sampai 1','Eksponensial, rata-rata 1'],0)+range('z','Jumlah z',0,4,.5,'',.1),({k,z})=>{
  const a=k?0:Math.max(0,z-1),b=k?z:Math.min(1,z),t=k?Math.exp(-z):1,f=v=>k?v*Math.exp(-v):v<=1?v:v<2?2-v:0,d=Math.max(0,b-a),l=nol(d*t),A=bidang(-.5,4.2,1.25,{tx:[0,1,2,3,4],ty:[0,1],lab:'w, nilai peubah pertama',h:160,kiri:40}),B=bidang(-.5,4.2,k?.45:1.1,{tx:[0,1,2,3,4],ty:k?[0,.2,.4]:[0,.5,1],lab:'jumlah z',h:160,kiri:40}),{X,Y}=A
  const satu=k?kurva(w=>Math.exp(-w),X,Y,0,4.2,'stroke="var(--accent)" stroke-width="2.5"')+kurva(w=>Math.exp(w-z),X,Y,-.5,z,PUTUS)+garis(X(z),Y(1),X(z),Y(0),PUTUS):kotak(X(0),Y(1),X(1)-X(0),Y(0)-Y(1),'fill="none" stroke="var(--accent)" stroke-width="2.5"')+(()=>{const p=Math.max(-.5,z-1);return garis(X(p),Y(1),X(z),Y(1),PUTUS)+garis(X(z),Y(1),X(z),Y(0),PUTUS)+(z-1>=-.5?garis(X(z-1),Y(1),X(z-1),Y(0),PUTUS):'')})()
  return [hint(`Atas: garis ungu kepadatan peubah pertama di w. Garis putus-putus kepadatan peubah kedua di z − w. Kuning: hasil kali keduanya. Bawah: kepadatan jumlahnya, dengan titik di z.`)+'<div class="berdampingan">'+svg(312,160,A.latar+(d>0?kotak(X(a),Y(t),X(b)-X(a),Y(0)-Y(t),EMAS):'')+satu+A.sumbu,d>1e-9?`Daerah kuning dari w = ${number(a,1)} sampai ${number(b,1)}, tinggi ${number(t,4)}.`:'Tidak ada daerah kuning, karena lebarnya 0.')+svg(312,160,B.latar+kurva(f,B.X,B.Y,0,4.2)+B.sumbu+tanda(B.X(z),B.Y(l)),`Kepadatan jumlah di z = ${number(z,1)} adalah ${number(l,4)}.`)+'</div>'+metrics(['w yang mungkin',d>1e-9?`${number(a,1)} sampai ${number(b,1)}`:z===0?'hanya 0':Math.abs(z-2)<1e-9?'hanya 1':'tidak ada'],['Kepadatan jumlah',bulatkan(l,4),d>1e-9?k?`${number(d,1)} × e pangkat −${number(z,1)}`:`${number(d,1)} × 1`:'']),
    d<=1e-9?(z===0||Math.abs(z-2)<1e-9?`Jumlah ${number(z,1)} hanya bisa didapat dengan satu pasangan, yaitu ${z===0?'0 dan 0':'1 dan 1'}. Lebar tumpang tindihnya 0, jadi kepadatannya 0.`:`Dua angka di antara 0 dan 1 tidak mungkin berjumlah ${number(z,1)}. Kepadatannya 0.`):k?'Batas integralnya 0 sampai z, karena kedua waktu tunggu tidak boleh negatif.':`Batas bawahnya ${number(a,1)} dan batas atasnya ${number(b,1)}. Di luar itu salah satu kepadatannya 0.`]
}])

const cauchyAcak=u=>Math.tan(Math.PI*(u()-.5))
define('cauchyRata','5.2',0,'rata-cauchy-lab','Rata-rata yang tidak tenang','Tambah datanya.',[
  [{n:50},'50 data pertama','Garis ungu adalah rata-rata dari data normal. Garis cokelat dari data Cauchy. Di awal keduanya masih bergerak.','Lanjut ke 1.000 data'],
  [{n:1000},'1.000 data','Rata-rata normal sudah menempel di 0. Rata-rata Cauchy masih bisa melompat, karena satu data yang sangat jauh menarik semuanya. Tekan “Atur sendiri” untuk mengundi lagi.']
],()=>{let ke=1,simpan;const data=()=>{if(simpan?.[0]!==ke){const u=acak(5204,ke),N=seq(1000,()=>normalAcak(u)),C=seq(1000,()=>cauchyAcak(u));simpan=[ke,berjalan(N),berjalan(C),C]}return simpan};return [range('n','Banyaknya data n',50,1000,50,'',50)+undi(),({n},act)=>{
  if(act==='undi')ke++
  const [,A,C,D]=data(),a=A.slice(0,n),c=C.slice(0,n),B=datar(0,n,-4,4,{tx:[0,n/2,n],ty:[-4,-2,0,2,4],lx:'banyaknya data',ly:'rata-rata sejauh ini',h:230}),X=skala(0,n,40,300),[pa,la]=lintasan(a,X,B.Y,-4,4,'stroke="var(--accent)" stroke-width="2.5"'),[pc,lc]=lintasan(c,X,B.Y,-4,4,'stroke="var(--contrast)" stroke-width="2"'),maks=D.slice(0,n).reduce((m,x)=>Math.abs(x)>Math.abs(m)?x:m,0),i=D.indexOf(maks),lama=i?C[i-1]:0,baru=C[i]
  return [hint(`Undian ke-${ke}. Yang digambar adalah rata-rata berjalan, bukan datanya. Garis ungu: normal standar. Garis cokelat: Cauchy standar. ${la+lc?`Garis terputus kalau rata-ratanya di luar −4 sampai 4: ${number(la)} kali untuk normal dan ${number(lc)} kali untuk Cauchy.`:'Semua rata-rata tergambar.'}`)+svg(312,230,garis(40,B.Y(0),300,B.Y(0),'stroke="var(--edge)"')+pc+pa+B.sumbu,`Rata-rata berjalan dari ${n} data normal dan ${n} data Cauchy. Nilai terakhir ${number(a.at(-1),3)} dan ${number(c.at(-1),3)}.`)+metrics(['Rata-rata normal',bulatkan(a.at(-1),3),`setelah ${number(n)} data`],['Rata-rata Cauchy',bulatkan(c.at(-1),3),`setelah ${number(n)} data`]),
    `Data Cauchy yang paling jauh dari 0 sejauh ini ${kata(maks,1)}, yaitu data ke\u2011${number(i+1)}. ${i?`Saat data itu masuk, rata-ratanya ${baru>lama?'naik':'turun'} dari ${kata(lama,2)} menjadi ${kata(baru,2)}.`:'Karena ia data pertama, rata-ratanya saat itu sama dengan data itu.'}`]
}]})
// §5.3 Sampel dari populasi normal. Contoh: isi kopi kemasan, pusat 250 gram, simpangan baku 3 gram.
const bertanda=x=>x>0?'+'+number(x):number(x)
define('residuLab','5.3',0,'simpangan-terakhir','Simpangan terakhir','Geser tiga simpangan.',[
  [{a:-3,b:0,c:-1},'Empat kemasan','Berat 248, 251, 250, dan 255 gram. Rata-ratanya 251. Tiga simpangan pertama −3, 0, dan −1. Supaya jumlahnya 0, yang keempat harus +4.','Ubah kemasan ketiga'],
  [{a:-3,b:0,c:3},'Simpangan ketiga menjadi +3','Sekarang yang keempat harus 0. Ragam sampel ikut berubah menjadi 6, dan kita tidak perlu tahu rata-ratanya.','Buat ketiganya +2'],
  [{a:2,b:2,c:2},'Tiga simpangan +2','Yang keempat harus −6. Jadi S² cukup dihitung dari tiga simpangan pertama. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('a','Simpangan kemasan 1',-6,6,-3,' gram')+range('b','Simpangan kemasan 2',-6,6,0,' gram')+range('c','Simpangan kemasan 3',-6,6,-1,' gram'),({a,b,c})=>{
  const d=nol(-(a+b+c)),D=[a,b,c,d],q=sum(D.map(x=>x*x)),X=skala(-18,18,64,296)
  const baris=D.map((x,i)=>{const y=14+34*i;return teks(4,y+15,'kem. '+(i+1),'font-size="13"')+(x?kotak(Math.min(X(0),X(x)),y,Math.abs(X(x)-X(0)),20,i===3?EMAS:UNGU):garis(X(0),y,X(0),y+20,`stroke="var(--${i===3?'gold':'accent'})" stroke-width="5"`))+teks(x<0?X(0)+8:X(0)-8,y+15,bertanda(x),(x<0?'':kanan)+' font-size="14" font-weight="700"')}).join('')
  return [hint('Batang: simpangan setiap kemasan dari rata-rata keempatnya, dalam gram. Ke kanan lebih berat, ke kiri lebih ringan. Ungu: kamu pilih. Kuning: terpaksa mengikuti. Simpangan 0 digambar sebagai garis tegak.')+svg(312,178,garis(X(0),8,X(0),146,'stroke="var(--ink)"')+baris+[-18,-12,-6,0,6,12,18].map(v=>garis(X(v),146,X(v),151,'stroke="var(--ink)"')+teks(X(v),168,number(v),tengah+' font-size="13"')).join('')+garis(X(-18),146,X(18),146,'stroke="var(--ink)"'),`Simpangan ${D.map(bertanda).join(', ')} gram. Yang keempat ditentukan tiga lainnya.`)+metrics(['Simpangan kemasan 4',bertanda(d),'gram, supaya jumlahnya 0'],['Ragam sampel S²',bulatkan(q/3,2),`${number(q)} ÷ 3, gram kuadrat`]),
    q===0?'Semua simpangan 0, jadi keempat kemasan sama berat dan S² = 0.':`Jumlah kuadratnya ${D.map(x=>number(x*x)).join(' + ')} = ${number(q)}. Rata-rata keempat kemasan boleh berapa saja, S² tidak berubah.`]
}])

const sampelBebas=(k,n,ke)=>{const u=acak(5302+k,ke);return seq(300,()=>{const x=seq(n,()=>k?-10*Math.log(u()):250+3*normalAcak(u));return [rata(x),Math.sqrt(ragam(x))]})}
define('bebasLab','5.3',0,'rata-lawan-simpangan','Rata-rata dan simpangan baku','Bandingkan dua populasi.',[
  [{k:0,n:5},'Kopi kemasan, normal','Setiap titik adalah satu sampel berisi 5 kemasan. Ada 300 sampel. Separuh yang simpangan bakunya besar tidak punya rata-rata yang lebih tinggi atau lebih rendah secara berarti.','Ganti ke waktu tunggu'],
  [{k:1,n:5},'Waktu tunggu, tidak normal','Di sini titiknya naik ke kanan. Di undian ini, 150 sampel dengan simpangan baku kecil punya rata-rata 7,44 menit. Yang simpangan bakunya besar punya rata-rata 13,22 menit. Kedua angka itu rata-rata waktu tunggu, bukan simpangan baku. Ini petunjuk bahwa keduanya tidak bebas. Alasan pastinya ada di bawah kegiatan ini. Tekan “Atur sendiri” untuk mencoba.']
],()=>{
  let ke=1
  return [pick('k','Populasi',['Kopi, normal','Waktu tunggu, eksponensial'],0)+range('n','Ukuran setiap sampel n',2,20,5)+undi('Undi 300 sampel lagi'),({k,n},act)=>{
    if(act==='undi')ke++
    const P=sampelBebas(k,n,ke).sort((p,q)=>p[1]-q[1]),m1=rata(P.slice(0,150).map(p=>p[0])),m2=rata(P.slice(150).map(p=>p[0])),[a,b,t]=k?[0,40,40]:[242,258,10],B=datar(a,b,0,t,{tx:k?[0,10,20,30,40]:[242,246,250,254,258],ty:k?[0,10,20,30,40]:[0,2,4,6,8,10],lx:k?'rata-rata sampel, menit':'rata-rata sampel, gram',ly:'simpangan baku sampel',h:250}),luar=P.filter(p=>p[0]<a||p[0]>b||p[1]>t).length,wajar=2*3/Math.sqrt(n)*Math.sqrt(2/150),sat=k?'menit':'gram'
    return [hint(`${k?'Populasi: eksponensial dengan rata-rata 10 menit.':'Populasi: normal dengan rata-rata 250 dan simpangan baku 3 gram.'} Undian ke-${ke}, 300 sampel. Bulatan kosong dan garis penuh: 150 sampel dengan simpangan baku lebih kecil, dan rata-ratanya. Bulatan kuning dan garis putus-putus: 150 sampel dengan simpangan baku lebih besar, dan rata-ratanya.${luar?` ${luar} sampel di luar gambar.`:''}`)+svg(312,250,P.map(([x,s],i)=>x>=a&&x<=b&&s<=t?`<circle cx="${B.X(x).toFixed(1)}" cy="${B.Y(s).toFixed(1)}" r="2.8" ${i<150?'fill="#fff" stroke="var(--accent)" stroke-width="1.2"':'fill="var(--gold)" stroke="var(--contrast)" stroke-width="1"'}/>`:'').join('')+garis(B.X(m1),24,B.X(m1),B.d,'stroke="var(--accent)" stroke-width="2.5"')+putus(B.X(m2),24,B.d)+B.sumbu,`300 sampel berukuran ${n}. Rata-rata kelompok bersimpangan kecil ${number(m1,2)} ${sat}, bersimpangan besar ${number(m2,2)} ${sat}.`)+metrics([k?'Rata-rata waktu tunggu':'Rata-rata berat',bulatkan(m1,2),`${sat}, dari 150 sampel yang simpangan bakunya kecil`],[k?'Rata-rata waktu tunggu':'Rata-rata berat',bulatkan(m2,2),`${sat}, dari 150 sampel yang simpangan bakunya besar`]),
      k?`Selisih kedua rata-rata itu ${kata(m2-m1,2)} menit. Waktu tunggu yang sangat lama menaikkan rata-rata dan simpangan baku sekaligus.`:`Selisih kedua rata-rata itu ${kata(Math.abs(m2-m1),2)} gram. Untuk populasi normal selisih yang sebenarnya 0. Galat baku selisih dua kelompok ini 3 × √(2 ÷ (150 × ${n})), sekitar ${number(wajar/2,2)} gram. Di kira-kira 95% undian selisihnya tidak lebih dari dua kali itu, ${number(wajar,2)} gram.`]
  }]
})

define('khiLab','5.3',0,'sebaran-ragam','Sebaran ragam sampel','Ubah n.',[
  [{n:4},'Ragam dari 4 kemasan','Ragam populasinya 9. Peluang S² di antara 4,5 dan 13,5 hanya sekitar 0,4700. Kurvanya condong: kebanyakan S² di bawah 9, sebagian kecil jauh di atasnya.','Timbang 10 kemasan'],
  [{n:10},'Ragam dari 10 kemasan','Peluangnya naik menjadi sekitar 0,7343. Rata-rata S² tetap 9.','Timbang 50 kemasan'],
  [{n:50},'Ragam dari 50 kemasan','Sekarang sekitar 0,9854. Kurvanya lebih sempit dan lebih setangkup. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('n','Banyaknya kemasan n',2,60,4),({n})=>{
  const v=n-1,f=gammaPdf(v/2,18/v),m=v<3?.15:rapih(Math.max(...seq(301,i=>f(i/10)))*1.03),B=bidang(0,30,m,{tx:[0,4.5,9,13.5,20,25,30],ty:[0,m/2,m],lab:'ragam sampel S², gram kuadrat',h:200,kiri:50}),G=x=>gammaInc(v/2,x*v/18),p=G(13.5)[0]-G(4.5)[0],r=G(9)[0],[K]=kurvaBatas(f,B.X,B.Y,0,30,m),l=G(30)[1]
  return [hint(`Kurva: kepadatan S². Luas kuning: S² di antara 4,5 dan 13,5, yaitu paling jauh 50% dari 9. Garis putus-putus: ragam populasi 9. Di atas 30 ada peluang ${ekorTeks(l)} yang tidak tergambar.${v===1?' Di dekat 0 kurvanya naik tanpa batas, jadi puncaknya terpotong.':''}`)+svg(312,200,B.latar+luasan(f,B.X,B.Y,4.5,13.5)+K+B.sumbu+putus(B.X(9),10,B.Y(0)),`Kepadatan ragam sampel dari ${n} kemasan. Peluang di antara 4,5 dan 13,5: ${lisan(p)}.`)+metrics(['Di antara 4,5 dan 13,5',kira(p),'peluang'],['Di bawah 9',kira(r),'peluang S² < σ²'.replace('<','&lt;')]),
    `(n − 1)S²/9 berdistribusi khi-kuadrat dengan derajat bebas ${v}. Rata-rata S² selalu 9, dan simpangan bakunya ${kata(9*Math.sqrt(2/v),2)}.`]
}])

// Peluang di bawah 0,001 ditulis dengan pangkat sepuluh, supaya perbandingannya masih bisa diperiksa.
const halus=p=>p<.001?'≈ '+ilmiah(p,3):kira(p),halusTeks=p=>'sekitar '+(p<.001?ilmiah(p,3):number(p,4))
define('tLab','5.3',0,'t-lawan-normal','t dan normal','Ubah n dan batasnya.',[
  [{n:4,k:2},'4 kemasan, batas 2','Kalau dibagi dengan σ/√n, peluang selisihnya lebih dari 2 satuan sekitar 0,0455. Kalau σ diganti s dari 4 kemasan, peluangnya sekitar 0,1393. Itu kira-kira tiga kalinya.','Coba hanya 2 kemasan'],
  [{n:2,k:2},'2 kemasan, batas 2','Dengan 2 kemasan, s sangat tidak menentu. Peluangnya sekitar 0,2952.','Timbang 30 kemasan'],
  [{n:30,k:2},'30 kemasan, batas 2','Kedua kurva hampir berimpit. Peluangnya sekitar 0,0549, tetap sedikit lebih besar daripada 0,0455. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('n','Banyaknya kemasan n',2,60,4)+range('k','Batas k',1,4,2,'',.5),({n,k})=>{
  const v=n-1,f=tPdf(v),B=bidang(-5,5,.4,{tx:[-4,-2,0,2,4],ty:[0,.2,.4],lab:'selisih dalam satuan galat baku',h:200}),p=ekorT(v,k),q=2*ekorZ(k)
  return [hint(`Kurva tebal: t dengan derajat bebas ${v}. Kurva putus-putus: normal standar. Luas kuning yang tampak: |T| dari ${number(k,1)} sampai 5, di kedua sisi, ${halusTeks(p-ekorT(v,5))}. Di luar gambar masih ada ${halusTeks(ekorT(v,5))}. Jumlahnya peluang |T| lebih dari ${number(k,1)}.${p<.02?' Warna kuningnya tipis sekali, jadi baca angkanya.':''}`)+svg(312,200,B.latar+luasan(f,B.X,B.Y,-5,-k)+luasan(f,B.X,B.Y,k,5)+kurva(gauss,B.X,B.Y,-5,5,PUTUS)+kurva(f,B.X,B.Y,-5,5)+B.sumbu,`Kepadatan t dengan derajat bebas ${v} dan normal standar. Peluang di luar ${number(k,1)}: ${lisan(p)} untuk t, ${lisan(q)} untuk normal.`)+metrics(['Dibagi s/√n',halus(p),`peluang |T| > ${number(k,1)}`.replace('>','&gt;')],['Dibagi σ/√n',halus(q),`peluang |Z| > ${number(k,1)}`.replace('>','&gt;')]),
    `Peluang dengan s ${kata(p/q,2)} kali peluang dengan σ. ${v===1?'Derajat bebas 1 adalah Cauchy, jadi rata-ratanya pun tidak ada.':v===2?'Dengan derajat bebas 2, ragam T tak berhingga.':`Simpangan baku T ${kata(Math.sqrt(v/(v-2)),3)}, lebih besar daripada 1.`}`]
}])

define('fLab','5.3',0,'rasio-dua-ragam','Rasio dua ragam','Ubah kedua ukuran sampel.',[
  [{n:4,m:4},'4 kemasan dari tiap mesin','Ragam kedua mesin sebenarnya sama. Peluang rasio ragam sampelnya di antara ½ dan 2 hanya sekitar 0,4164. Jadi rasio seperti 3 belum membuktikan apa-apa.','Tambah mesin kedua saja'],
  [{n:4,m:61},'4 dan 61 kemasan','Rata-rata rasionya sekarang dekat 1, yaitu 60/58. Tetapi peluangnya baru sekitar 0,5601, karena pembilangnya masih dari 4 kemasan.','Tambah keduanya'],
  [{n:61,m:61},'61 dari tiap mesin','Peluangnya sekitar 0,9919. Rasionya baru berkumpul di dekat 1 kalau kedua sampelnya besar. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('n','Kemasan dari mesin 1, n',2,61,4)+range('m','Kemasan dari mesin 2, m',2,61,4),({n,m})=>{
  const p=n-1,q=m-1,f=fPdf(p,q),t=p===1?1.5:rapih(Math.max(...seq(501,i=>f(i/100)))*1.03),B=bidang(0,5,t,{tx:[0,.5,1,2,3,4,5],ty:[0,t/2,t],lab:'rasio S² mesin 1 dan mesin 2',h:200,kiri:46}),P=fCdf(p,q,2)[0]-fCdf(p,q,.5)[0],[K]=kurvaBatas(f,B.X,B.Y,0,5,t,undefined,400),l=fCdf(p,q,5)[1]
  return [hint(`Ragam kedua mesin dianggap sama. Kurva: kepadatan rasio ragam sampelnya. Luas kuning: rasio di antara ½ dan 2. Garis putus-putus: rasio 1. Di atas 5 ada peluang ${ekorTeks(l)} yang tidak tergambar.${p===1?' Di dekat 0 kurvanya naik tanpa batas, jadi puncaknya terpotong.':''}`)+svg(312,200,B.latar+luasan(f,B.X,B.Y,.5,2)+K+B.sumbu+putus(B.X(1),10,B.Y(0)),`Kepadatan F dengan derajat bebas ${p} dan ${q}. Peluang di antara setengah dan dua: ${lisan(P)}.`)+metrics(['Di antara ½ dan 2',kira(P),'peluang'],['Rata-rata rasio',q>2?bulatkan(q/(q-2),3):'tak berhingga',q>2?`${q} ÷ ${q-2}`:'karena m kurang dari 4']),
    `Rasionya berdistribusi F dengan derajat bebas ${p} dan ${q}. ${q<=2?'Rata-ratanya tak berhingga, walaupun setiap rasio yang teramati berhingga.':'Rata-ratanya hanya bergantung pada m. Sebaran nilainya bergantung pada n dan m.'}`]
}])
// §5.4 Statistik urutan
const GANG=[3,4,4,5,6,7,7,8,10]
const median=a=>{const s=[...a].sort((x,y)=>x-y),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2}
define('gangLab','5.4',0,'keluarga-baru','Keluarga baru','Ubah pendapatan keluarga baru.',[
  [{g:0,k:10},'Sembilan keluarga','Pendapatan mereka 3 sampai 10 juta rupiah sebulan. Rata-rata dan mediannya kebetulan sama, 6 juta.','Satu keluarga pindah masuk'],
  [{g:1,k:10},'Keluarga baru berpenghasilan 10 juta','Rata-ratanya menjadi 6,4 juta. Sekarang ada 10 keluarga, jadi mediannya titik tengah data ke-5 dan ke-6, yaitu 6,5 juta.','Ganti menjadi 500 juta'],
  [{g:1,k:500},'Keluarga baru berpenghasilan 500 juta','Rata-ratanya melonjak menjadi 55,4 juta. Mediannya tetap 6,5 juta, karena urutan di tengah tidak berubah. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('g','Keluarga baru',['Belum pindah','Sudah pindah'],0)+range('k','Pendapatan keluarga baru',5,500,10,' juta',5),({g,k})=>{
  const D=g?[...GANG,k]:GANG,m=rata(D),q=median(D),X=skala(0,12,86,276),c={},y0=84,panah=(y,w)=>`<path d="M282 ${y}h20m-7-6l7 6l-7 6" fill="none" stroke="var(--${w})" stroke-width="2.5"/>`
  const dot=(v,baru)=>{c[v]=(c[v]||0)+1;return titik(X(v),y0-10-15*(c[v]-1),true,baru?'var(--contrast)':'var(--accent)',6)}
  const isi=GANG.map(v=>dot(v)).join('')+(g?k<=12?dot(k,1):panah(y0-10,'contrast')+teks(304,y0-24,`${k} juta`,kanan+' font-size="13" font-weight="700"'):'')
  const ket=(v,y,nama,w)=>teks(4,y+5,nama,'font-size="13"')+garis(X(0),y,X(12),y,'stroke="var(--line)"')+(v<=12?titik(X(v),y,true,`var(--${w})`,6)+teks(v>9?X(v)-12:X(v)+12,y+5,bulatkan(v,2),(v>9?kanan:'')+' font-size="14" font-weight="700"'):panah(y,w)+teks(274,y+5,bulatkan(v,2),kanan+' font-size="14" font-weight="700"'))
  return [hint(`Baris atas: setiap titik satu keluarga. Sumbu: pendapatan sebulan, juta rupiah.${g?' Titik atau panah cokelat di baris atas: keluarga baru.':''} Dua baris di bawah: letak median dan rata-rata.${g&&k>12?' Panah berarti nilainya di luar gambar.':''}`)+svg(312,184,teks(4,y0-6,'keluarga','font-size="13"')+isi+garis(X(0),y0,X(12),y0,'stroke="var(--ink)"')+[0,2,4,6,8,10,12].map(v=>garis(X(v),y0,X(v),y0+5,'stroke="var(--ink)"')+teks(X(v),y0+20,v,tengah+' font-size="13"')).join('')+ket(q,132,'median','accent')+ket(m,164,'rata-rata','contrast'),`${D.length} keluarga. Rata-rata ${number(m,2)} juta, median ${number(q,2)} juta.`)+metrics(['Rata-rata',bulatkan(m,2),`juta, ${sum(D)} ÷ ${D.length}`],['Median',bulatkan(q,2),`juta, ${D.length%2?'data ke\u20115':'di antara data ke\u20115 dan ke\u20116'}`]),
    !g?'Empat keluarga di bawah 6 juta dan empat di atasnya. Penggeser pendapatan keluarga baru berpengaruh setelah “Sudah pindah” dipilih.':k>10?`${number(D.filter(v=>v<m).length)} dari 10 keluarga berpenghasilan di bawah rata-rata. Separuhnya di bawah median.`:'Keluarga baru masih mirip dengan yang lain, jadi kedua ukuran hanya bergeser sedikit.']
}])

const HARI=[28,24,33,21,30,25,52,27,22,31,38,25]
// {b} menurut buku: bilangan bulat terdekat, setengah dibulatkan ke atas. Dihitung dengan bilangan bulat supaya batasnya tepat.
const bulatBuku=(n,P)=>Math.floor((2*n*P+100)/200)
define('persentilLab','5.4',0,'cari-persentil','Persentil','Ubah n dan persennya.',[
  [{n:12,p:65},'Persentil ke\u201165 dari 12 hari','Di atas median, hitung dari ujung atas. 12 × 0,35 = 4,2, dibulatkan menjadi 4. Data ke\u20114 dari atas adalah data ke\u20119 dari bawah, yaitu 31 menit.','Cari mediannya'],
  [{n:12,p:50},'Persentil ke\u201150','Ini median. Ada 12 data, jadi ambil titik tengah data ke\u20116 dan ke\u20117: 27,5 menit.','Cari kuartil bawah'],
  [{n:12,p:25},'Persentil ke\u201125','Di bawah median, hitung dari ujung bawah. 12 × 0,25 = 3, jadi data ke\u20113, yaitu 24 menit. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('n','Banyaknya hari n',4,12,12)+range('p','Persentil ke-',5,95,65,'',5),({n,p})=>{
  const A=HARI.slice(0,n),U=[...A].sort((a,b)=>a-b),sah=2*n*p>100&&2*n*(100-p)>100,tengahnya=p===50,a=p<50?bulatBuku(n,p):n+1-bulatBuku(n,100-p),I=!sah?[]:tengahnya?(n%2?[(n+1)/2]:[n/2,n/2+1]):[a],nilai=tengahnya?median(U):U[a-1],w=288/12,X=i=>12+w*i
  const baris=(D,y,pilih)=>D.map((v,i)=>kotak(X(i)+1,y,w-2,28,`rx="4" ${pilih(i)?EMAS:'fill="#fff" stroke="var(--edge)"'}`)+teks(X(i)+w/2,y+19,v,tengah+` font-size="13"${pilih(i)?' font-weight="700"':''}`)).join('')
  const no=(y,k)=>seq(k,i=>teks(X(i)+w/2,y,i+1,tengah+' font-size="13" class="q"')).join('')
  return [hint('Lama perjalanan dalam menit. Atas: menurut hari. Bawah: data yang sama setelah diurutkan. Angka di atas kotak: hari ke berapa, lalu urutan ke berapa. Kuning: data yang dipakai.')+svg(312,178,teks(12,14,'hari ke','font-size="13" class="q"')+no(32,n)+baris(A,38,()=>false)+teks(12,100,'urutan ke','font-size="13" class="q"')+no(118,n)+baris(U,124,i=>I.includes(i+1)),`Data terurut ${U.join(', ')}. ${sah?`Persentil ke-${p} adalah ${number(nilai,1)}.`:'Persentil ini tidak didefinisikan.'}`)+metrics(['Urutan yang dipakai',sah?I.join(' dan '):'tidak ada',sah?tengahnya?'posisi tengah':p<50?`{${number(n*p/100,2)}} = ${a}`:`${n+1} − {${number(n*(100-p)/100,2)}}`:`n = ${n} terlalu sedikit`],['Persentil ke-'+p,sah?number(nilai,1):'tidak ada',sah?'menit':'']),
    !sah?`Untuk n = ${n}, persentil hanya didefinisikan kalau persennya lebih dari ${bulatkan(50/n,2).replace('≈ ','sekitar ')} dan kurang dari ${bulatkan(100-50/n,2).replace('≈ ','sekitar ')}.`:`${!tengahnya?`Persentil ke-${100-p} memakai urutan ke\u2011${n+1-a}, cerminannya dari ujung lain.`:n%2?`Data ke\u2011${I[0]} tepat di tengah. Dihitung dari ujung lain pun urutannya tetap ke\u2011${I[0]}.`:`Kalau dihitung dari ujung lain, data ke\u2011${I[0]} menjadi ke\u2011${I[1]}, dan sebaliknya. Rata-rata keduanya tetap ${number(nilai,1)} menit.`} Hari ke berapa data itu terjadi tidak berpengaruh.`]
}])

define('cacahLab','5.4',0,'hitung-dadu','Menghitung yang kecil','Ubah j dan x.',[
  [{n:3,j:2,x:2},'Angka tengah ≤ 2','Lempar 3 dadu dan urutkan. Angka di posisi 2 tidak melebihi 2 tepat ketika sedikitnya 2 dadu menunjukkan 1 atau 2. Peluangnya 7/27.','Naikkan x menjadi 3'],
  [{n:3,j:2,x:3},'Angka tengah ≤ 3','Sekarang setiap dadu berpeluang 1/2 untuk menunjukkan 1, 2, atau 3. Peluangnya tepat 1/2.','Ganti ke angka terbesar'],
  [{n:3,j:3,x:3},'Angka terbesar ≤ 3','Ketiga dadu harus menunjukkan 1, 2, atau 3. Peluangnya 1/8. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('n','Banyaknya dadu n',2,6,3)+range('j','Posisi j setelah diurutkan',1,6,2)+range('x','Batas x',1,6,2),({n,j:jj,x})=>{
  const j=Math.min(jj,n),N=6**n,c=(k,x)=>pilih(n,k)*x**k*(6-x)**(n-k),ekor=x=>sum(seq(n-j+1,i=>c(j+i,x))),a=ekor(x),b=ekor(x-1),P=seq(n+1,k=>c(k,x)/N)
  return [hint(`Batang: peluang banyaknya dadu yang angkanya ≤ ${x}, dari ${n} dadu. Kuning: sedikitnya ${j} dadu.${a/N<.01?` Batang kuningnya hampir tidak terlihat, karena peluangnya hanya sekitar ${ilmiah(a/N)}.`:''}${jj>n?` Hanya ada ${n} dadu, jadi j dianggap ${n}.`:''}`)+petaBatang(P,0,{lab:`banyaknya dadu yang angkanya ≤ ${x}`,warna:k=>k>=j?EMAS:UNGU,alt:`Peluang banyaknya dadu. Jumlah batang kuning ${lisan(a/N)}.`,h:200})+metrics([`Posisi ${j}: angka ≤ ${x}`,a===N?'1':pecahan(a,N),a===N?'pasti':bulatTepat(a/N)],[`Posisi ${j}: angka = ${x}`,pecahan(a-b,N),`${pecahan(a,N)} − ${pecahan(b,N)}`]),
    `Setiap dadu angkanya ≤ ${x} dengan peluang ${pecahan(x,6)}. Peluang angka di posisi ${j} tepat ${x} adalah peluang ≤ ${x} dikurangi peluang ≤ ${x-1}, keduanya untuk posisi ${j}.`]
}])

define('urutLab','5.4',0,'angka-acak-terurut','Angka acak yang diurutkan','Ubah n dan j.',[
  [{n:5,j:3},'Angka tengah dari 5','Lima angka acak dari 0 sampai 1 diurutkan. Yang ketiga paling sering di dekat 0,5.','Lihat yang terbesar'],
  [{n:5,j:5},'Angka terbesar dari 5','Kurvanya menempel ke 1. Rata-ratanya 5/6, bukan 1.','Ambil 10 angka'],
  [{n:10,j:10},'Angka terbesar dari 10','Rata-ratanya naik menjadi 10/11. Simpangan bakunya mengecil. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('n','Banyaknya angka n',1,12,5)+range('j','Urutan ke j dari bawah',1,12,3),({n,j:jj})=>{
  const j=Math.min(jj,n),f=betaPdf(j,n-j+1),m=rapih(Math.max(1.5,...seq(201,i=>f(i/200)))*1.02),B=bidang(0,1,m,{tx:[0,.25,.5,.75,1],ty:[0,m/2,m],lab:'nilai',h:206,kiri:44}),e=j/(n+1),s=Math.sqrt(j*(n-j+1)/(n+1)**2/(n+2))
  return [hint(`Kurva tebal: kepadatan angka urutan ke\u2011${j}. ${n>1?'Kurva tipis: urutan lainnya, sebagian bisa terpotong di atas gambar. ':''}Garis putus-putus: rata-ratanya.${jj>n?` Hanya ada ${n} angka, jadi j dianggap ${n}.`:''}`)+svg(312,206,B.latar+seq(n,i=>i+1===j?'':kurvaBatas(betaPdf(i+1,n-i),B.X,B.Y,0,1,m,TIPIS,160)[0]).join('')+kurva(f,B.X,B.Y,0,1,undefined,200)+B.sumbu+putus(B.X(e),10,B.Y(0)),`Kepadatan urutan ke-${j} dari ${n} angka acak: beta(${j}, ${n-j+1}). Rata-rata ${number(e,3)}.`)+metrics(['Rata-rata',pecahan(j,n+1),'j ÷ (n + 1)'],['Simpangan baku',bulatkan(s,4),`beta(${j}, ${n-j+1})`]),
    n===1?'Dengan satu angka tidak ada yang perlu diurutkan. Kepadatannya tetap 1.':`Rata-rata semua urutan membagi jarak 0 sampai 1 menjadi ${n+1} bagian yang sama panjang.`]
}])

define('segitigaLab','5.4',0,'rentang-dan-tengah','Rentang dan titik tengah','Pindahkan irisannya.',[
  [{n:5,i:0,t:.6},'Irisan di r = 0,6','Kalau rentangnya 0,6, titik tengahnya hanya bisa di antara 0,3 dan 0,7. Panjang irisannya 0,4.','Ganti ke irisan v'],
  [{n:5,i:1,t:.25},'Irisan di v = 0,25','Kalau titik tengahnya 0,25, rentangnya harus kurang dari 0,5. Di batas 0,5 angka terkecil tepat 0, dan lebih dari itu ia di bawah 0.','Pindah ke v = 0,75'],
  [{n:5,i:1,t:.75},'Irisan di v = 0,75','Panjang irisannya kembali 0,5. Sekarang yang membatasi adalah ujung atas, 1. Karena itu rumus kepadatan v punya dua cabang. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('n','Banyaknya angka n',2,10,5)+pick('i','Yang ditetapkan',['Rentang r','Titik tengah v'],0)+range('t','Letak irisan',.05,.95,.6,'',.05),({n,i,t})=>{
  const f=r=>n*(n-1)*r**(n-2),B=datar(0,1,0,1,{tx:[0,.25,.5,.75,1],ty:[0,.5,1],lx:'rentang r',ly:'titik tengah v',h:244,kiri:40}),[a,b]=i?[0,2*Math.min(t,1-t)]:[t/2,1-t/2],g=i?v=>n*(2*Math.min(v,1-v))**(n-1):r=>n*(n-1)*r**(n-2)*(1-r),y=g(t),m=rapih(Math.max(...seq(401,k=>g(k/400)))*1.03),C=bidang(0,1,m,{tx:[0,.25,.5,.75,1],ty:[0,m/2,m],lab:i?'titik tengah v':'rentang r',h:170,kiri:40})
  const iris=i?garis(B.X(a),B.Y(t),B.X(b),B.Y(t),'stroke="var(--contrast)" stroke-width="5"'):garis(B.X(t),B.Y(a),B.X(t),B.Y(b),'stroke="var(--contrast)" stroke-width="5"')
  return [hint(`Angka acak dari 0 sampai 1. Gambar pertama: semua pasangan r dan v yang mungkin ada di dalam segitiga, tanpa garis batasnya. ${n===2?'Untuk n = 2 kepadatannya rata.':'Makin gelap, makin padat. Bagian yang putih tetap mungkin, hanya kepadatannya sangat kecil.'} Garis cokelat: irisan. Gambar kedua: kepadatan ${i?'v':'r'} saja. Titik kuning: hasil mengintegralkan kepadatan gabungan di sepanjang irisan itu.`)+'<div class="berdampingan">'+svg(312,244,petaPadat(f,B.X,B.Y,0,1,0,1,40,80,n===2?4:n*(n-1),(r,v)=>v>r/2&&v<1-r/2)+poligon([[0,0],[1,.5],[0,1]],B.X,B.Y,'fill="none" stroke="var(--accent)" stroke-width="2"')+iris+B.sumbu,`Segitiga dengan sudut (0, 0), (1, ½), dan (0, 1). Irisan di ${i?'v':'r'} = ${number(t,2)} dari ${number(a,3)} sampai ${number(b,3)}.`)+svg(312,170,C.latar+kurva(g,C.X,C.Y,0,1,undefined,200)+C.sumbu+tanda(C.X(t),C.Y(y)),`Kepadatan ${i?'titik tengah':'rentang'}. Di ${number(t,2)} nilainya ${y<5e-5?'sekitar '+ilmiah(y):kata(y,4)}.`)+'</div>'+metrics(['Panjang irisan',number(b-a,3),`${number(a,3)} sampai ${number(b,3)}`],[`Kepadatan ${i?'v':'r'} di ${number(t,2)}`,y<5e-5?'≈ '+ilmiah(y):bulatkan(y,4),i?`${n} × ${number(b,2)}${atas(n-1)}`:`${n*(n-1)} × ${number(t,2)}${atas(n-2)} × ${number(1-t,2)}`]),
    i?t===.5?'Tepat di tengah kedua cabang bertemu. Di sinilah v paling padat.':`Di sini berlaku cabang ${t<.5?'pertama, karena v kurang dari ½':'kedua, karena v lebih dari ½'}.`:`Di irisan ini kepadatannya sama di semua v, jadi cukup dikalikan panjang irisannya. Rentang dibagi panjang selang berdistribusi beta(${n-1}, 2).`]
}])
// §5.5 Kekonvergenan
define('peluangLab','5.5',0,'dekat-setengah','Peluang dekat ½','Ubah banyaknya lemparan.',[
  [{n:10,e:0},'10 lemparan','Proporsi angka bisa 0, 0,1, 0,2, dan seterusnya. Yang jaraknya kurang dari 0,1 dari ½ hanya tepat 5 angka. Peluangnya sekitar 0,2461.','Lempar 100 kali'],
  [{n:100,e:0},'100 lemparan','Sekarang proporsi dari 0,41 sampai 0,59 ikut dihitung. Peluangnya sekitar 0,9431. Batas Chebyshev hanya menjamin sedikitnya 3/4.','Lempar 400 kali'],
  [{n:400,e:0},'400 lemparan','Peluangnya sekitar 0,9999. Hampir semua kemungkinan berkumpul di dekat ½. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('n','Banyaknya lemparan n',10,400,10,'',10)+pick('e','Jarak dari ½ kurang dari',['0,1','0,05'],0),({n,e})=>{
  const t=e?20:10,eps=1/t,dalam=k=>t*Math.abs(2*k-n)<2*n,P=seq(n+1,k=>bino(n,.5,k)),p=sum(P.filter((v,k)=>dalam(k))),q=sum(P.filter((v,k)=>!dalam(k))),m=rapih(Math.max(...P)*1.03),B=bidang(0,1,m,{tx:[0,.25,.5,.75,1],ty:[0,m/2,m],lab:'proporsi angka',h:190,kiri:50}),w=Math.max(.5,.8*260/n),t4=t*t/4
  return [hint(`Tinggi batang: peluang setiap proporsi dari ${n} lemparan koin adil. Kuning: jaraknya dari ½ kurang dari ${number(eps,2)}.${n>100?' Proporsi yang jauh dari ½ tetap mungkin, tetapi batangnya terlalu pendek untuk terlihat.':''}`)+svg(312,190,B.latar+P.map((v,k)=>v/m>.002?kotak(B.X(k/n)-w/2,B.Y(v),w,B.Y(0)-B.Y(v),dalam(k)?`fill="var(--gold)" stroke="var(--contrast)" stroke-width="${n>60?.4:1.2}"`:'fill="var(--accent)"'):'').join('')+B.sumbu,`Peluang proporsi angka dari ${n} lemparan. Di dekat setengah: ${lisan(p,q)}.`)+metrics(['Peluang di dekat ½',kira(p,q),'dihitung tepat'],['Jaminan Chebyshev',n>t4?'≥ '+pecahan(n-t4,n):'tidak ada',n>t4?`1 − ${t4}/${n}`:'tidak ada jaminan positif']),
    `Di luar jarak itu masih ada peluang ${ekorTeks(q)}.${q<5e-5?` Nilainya sekitar ${ilmiah(q)}, bukan 0.`:''}`]
}])

// 200 lintasan, masing-masing 2.000 lemparan. Yang disimpan banyaknya angka sesudah setiap lemparan.
const lintasanKoin=ke=>{const u=acak(5505,ke),N=2000,C=new Int16Array(200*N),akhir=[new Int16Array(200),new Int16Array(200)];for(let p=0;p<200;p++)for(let i=1,s=0;i<=N;i++){s+=u()<.5;C[p*N+i-1]=s;const d=Math.abs(2*s-i);if(5*d>=i)akhir[0][p]=i;if(10*d>=i)akhir[1][p]=i}return {C,akhir,N}}
define('lintasanLab','5.5',0,'satu-lintasan','Satu lintasan','Geser titik mulai.',[
  [{n:100,e:0},'Pita ± 0,1','Ada 200 orang, masing-masing melempar koin 2.000 kali. Pada lemparan ke\u2011100, peluang proporsi satu orang berada di luar pita ± 0,1 sekitar 5,69%. Tepat di tepi dihitung di luar. Di undian ini ada 7 dari 200 orang.','Persempit pita ke ± 0,05'],
  [{n:100,e:1},'Pita ± 0,05','Lemparannya tetap ke\u2011100. Hanya pitanya yang menyempit, dan peluang di luar naik ke sekitar 36,82%. Di undian ini, 74 dari 200 orang berada di luar tepat di lemparan ke\u2011100. Hitungan kedua lain lagi: mulai lemparan ke\u2011100 sampai ke\u20112.000, 121 orang keluar setidaknya sekali. Yang 74 tadi ikut terhitung.','Geser ke 200'],
  [{n:200,e:1},'Mulai lemparan ke\u2011200','Di lemparan ke\u2011200 ada 35 orang di luar. Mulai lemparan itu, 55 orang keluar setidaknya sekali, termasuk yang 35.','Geser ke 1.000'],
  [{n:1000,e:1},'Mulai lemparan ke\u20111.000','Di lemparan ke\u20111.000 ada 2 orang di luar. Mulai dari situ tidak ada orang lain yang keluar, jadi hitungannya juga 2. Simulasi berhenti di 2.000, jadi ia tidak bisa membuktikan apa yang terjadi seterusnya. Tekan “Atur sendiri” untuk mencoba.']
],()=>{
  let ke=1,D
  return [range('n','Mulai melihat dari lemparan ke-',50,2000,100,'',50)+pick('e','Lebar pita di sekitar ½',['± 0,1','± 0,05'],1)+undi('Undi 200 orang lagi'),({n,e},act)=>{
    if(act==='undi')ke++
    if(!D||act==='undi')D=lintasanKoin(ke)
    const {C,akhir,N}=D,eps=e?.05:.1,kali=e?10:5,tepat=sum(seq(200,p=>+(kali*Math.abs(2*C[p*N+n-1]-n)>=n))),nanti=sum(seq(200,p=>+(akhir[e][p]>=n))),B=datar(0,N,.3,.7,{tx:[0,500,1000,1500,2000],ty:[.3,.4,.5,.6,.7],lx:'lemparan ke',ly:'proporsi angka',h:236,kiri:40}),I=[...seq(50,i=>2*i+1),...seq(190,i=>110+10*i)]
    const jalan=p=>{let d='',pena=false;const J=[...new Set([...I,n,...(akhir[e][p]?[akhir[e][p]]:[])])].sort((a,b)=>a-b);for(const i of J){const v=C[p*N+i-1]/i;if(v<.3||v>.7){pena=false;continue}d+=(pena?'L':'M')+B.X(i).toFixed(1)+' '+B.Y(v).toFixed(1);pena=true}return `<path d="${d}" fill="none" stroke="var(--${akhir[e][p]>=n?'contrast':'accent'})" stroke-width="1.1"/>`}
    const g=Math.sqrt(tepat*(200-tepat)/200)/200
    return [hint(`Undian ke-${ke}. Hanya 12 dari 200 orang yang digambar. Pita kuning: jarak dari ½ kurang dari ${number(eps,2)}. Tepat di tepi dihitung di luar. Garis putus-putus: lemparan ke-${number(n)}. Cokelat: orang yang di luar pita di situ atau sesudahnya. Ungu: tidak. Warna memakai semua 2.000 lemparan, sedangkan garisnya diringkas. Proporsi di luar 0,3 sampai 0,7 tidak tergambar.`)+svg(312,236,kotak(B.X(0),B.Y(.5+eps),B.X(N)-B.X(0),B.Y(.5-eps)-B.Y(.5+eps),'fill="var(--gold)" fill-opacity=".35"')+seq(12,jalan).join('')+putus(B.X(n),24,B.d)+B.sumbu,`Proporsi angka 12 orang sampai 2.000 lemparan. Di lemparan ke-${n}, ${tepat} dari 200 orang di luar pita. Mulai lemparan itu sampai yang ke-2.000, ${nanti} orang di luar setidaknya sekali.`)+metrics([`Di luar tepat di ${number(n)}`,`${tepat} dari 200`,'orang'],[`Di luar mulai ${number(n)}`,`${nanti} dari 200`,'setidaknya sekali, sampai 2.000']),
      (tepat?`${tepat}/200 = ${number(tepat/200,3)} menaksir peluang berada di luar pita pada lemparan ke-${number(n)}. Galat baku taksiran ini ${kata(g,3)}.`:`Tidak ada yang di luar pita pada lemparan ke-${number(n)}. Itu bukan bukti bahwa peluangnya 0. Kejadian yang peluangnya 0,5% pun tidak muncul pada kira-kira 37% simulasi dengan 200 orang.`)+(n===N?' Simulasi berhenti di sini, jadi kedua angkanya selalu sama.':' Angka kedua mencakup yang pertama, jadi tidak pernah lebih kecil.')]
  }]
})

// Urutan jendela: blok k berisi k jendela selebar 1/k. Kedua ujung setiap jendela ikut.
const jendela=n=>{let k=1,a=0;while(a+k<n){a+=k;k++}return [k,n-a-1]}
define('sapuLab','5.5',0,'jendela-menyapu','Jendela yang menyapu','Maju satu per satu.',[
  [{s:.375,n:5},'X₅ di s = 0,375','Jendela ke\u20115 dari 1/3 sampai 2/3. Titik s ada di dalamnya, jadi X₅ = s + 1 = 1,375.','Maju ke X₆'],
  [{s:.375,n:6},'X₆ di s yang sama','Jendela ke\u20116 dari 2/3 sampai 1. Titik s di luar, jadi X₆ kembali menjadi 0,375.','Maju ke X₁₂'],
  [{s:.375,n:12},'X₁₂ melompat lagi','Jendelanya sekarang hanya selebar 1/5, tetapi kembali memuat s. Setiap blok pasti memuat s setidaknya sekali. Jadi lompatan ini tidak pernah berhenti. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('s','Titik s',0,1,.375,'',.125)+range('n','Nomor n',1,21,5),({s,n})=>{
  const X=skala(0,1,50,296),[k0,j0]=jendela(n),ada=(k,j)=>s*k>=j-1e-9&&s*k<=j+1+1e-9,kena=ada(k0,j0),rows=seq(6,r=>{const k=r+1,y=26+28*r;return teks(4,y+15,`k = ${k}`,'font-size="13"')+seq(k,j=>kotak(X(j/k)+.5,y,X(1/k)-X(0)-1,20,`fill="${ada(k,j)?'var(--gold)':'#fff'}" stroke="var(--edge)"`)).join('')}).join(''),total=seq(21,i=>jendela(i+1)).filter(([k,j])=>ada(k,j)).length
  return [hint('Setiap baris satu blok. Blok k berisi k jendela, dibaca dari kiri ke kanan, lalu turun ke blok berikutnya. Kuning: jendela yang memuat s. Kotak bergaris tebal: jendela ke-'+n+'. Garis putus-putus: s.')+svg(312,222,rows+kotak(X(j0/k0)+1,26+28*(k0-1),X(1/k0)-X(0)-2,20,'fill="none" stroke="var(--contrast)" stroke-width="3.5"')+putus(X(s),12,194)+[0,.25,.5,.75,1].map(v=>garis(X(v),194,X(v),199,'stroke="var(--ink)"')+teks(X(v),214,number(v),tengah+' font-size="13"')).join('')+garis(X(0),194,X(1),194,'stroke="var(--ink)"'),`Jendela ke-${n} dari ${pecahan(j0,k0)} sampai ${pecahan(j0+1,k0)}. Titik s = ${number(s)} ada di ${kena?'dalam':'luar'}.`)+metrics([`X${bawah(n)}(s)`,number(s+(kena?1:0)),kena?'s + 1, di dalam jendela':'s, di luar jendela'],[`P(X${bawah(n)} ≠ X)`,pecahan(1,k0),'lebar jendela']),
    `Dari 21 nilai pertama, ${total} yang sama dengan s + 1. ${[0,1].includes(s)?'':seq(6,i=>i+1).some(k=>Math.abs(s*k-Math.round(s*k))<1e-9&&k>1)?'Titik ini kadang tepat di batas dua jendela, jadi keduanya memuat s. ':''}Peluangnya mengecil, tetapi untuk s yang tetap nilainya terus melompat.`]
}])

define('maksLab','5.5',0,'angka-terbesar','Angka terbesar','Ubah n dan t.',[
  [{n:5,t:1},'5 angka acak','Ambil 5 angka acak dari 0 sampai 1. Kalikan jarak yang terbesar ke 1 dengan 5. Peluang hasilnya paling besar 1 sekitar 0,6723.','Ambil 20 angka'],
  [{n:20,t:1},'20 angka acak','Peluangnya sekitar 0,6415, mendekati nilai limit 0,6321.','Ambil 100 angka'],
  [{n:100,t:1},'100 angka acak','Kedua kurva hampir berimpit. Jaraknya sendiri mengecil, tetapi setelah dikali n sebarannya menetap. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('n','Banyaknya angka n',1,100,5)+range('t','Batas t',.25,5,1,'',.25),({n,t})=>{
  const F=t=>t<=0?0:t>=n?1:-Math.expm1(n*Math.log1p(-t/n)),G=t=>-Math.expm1(-t),B=bidang(0,6,1,{tx:[0,1,2,3,4,5,6],ty:[0,.5,1],lab:'t',h:196}),a=F(t),b=G(t)
  return [hint('Kurva tebal: peluang n(1 − angka terbesar) paling besar t. Kurva putus-putus: peluang limitnya, 1 − e pangkat −t. Titik kuning: t yang dipilih. Di atas 6 tidak tergambar.')+svg(312,196,B.latar+kurva(G,B.X,B.Y,0,6,PUTUS)+kurva(F,B.X,B.Y,0,6,undefined,240)+B.sumbu+tanda(B.X(t),B.Y(a)),`CDF untuk n = ${n}. Di t = ${number(t,2)} nilainya ${lisan(a)}, limitnya ${lisan(b)}.`)+metrics([`n = ${n}`,a===1?'1':kira(a,a<1?Math.exp(n*Math.log1p(-t/n)):0),a===1?'pasti, karena t ≥ n':'1 − (1 − t/n)ⁿ'],['Limit',kira(b),'1 − e pangkat −t']),
    `Rata-rata jarak angka terbesar ke 1 adalah 1/${n+1}. Untuk t lebih besar daripada n, peluangnya tepat 1.`]
}])

define('cltLab','5.5',0,'menuju-normal','Menuju normal','Ubah populasi dan n.',[
  [{k:0,n:1,z:1},'Satu waktu tunggu','Waktu tunggu eksponensial dengan rata-rata 5 menit punya simpangan baku 5 menit. Kurangi 5, lalu bagi 5. Hasilnya paling besar 1 kalau waktunya paling lama 10 menit. Peluangnya sekitar 0,8647. Normal memberi 0,8413.','Rata-ratakan 5'],
  [{k:0,n:5,z:1},'Rata-rata dari 5','Simpangan baku rata-ratanya sekarang 5/√5, sekitar 2,24 menit. Kurvanya mulai berbentuk lonceng, tetapi masih condong. Peluangnya sekitar 0,8475.','Rata-ratakan 30'],
  [{k:0,n:30,z:1},'Rata-rata dari 30','Peluangnya sekitar 0,8425. Bedanya dengan normal tinggal sekitar 0,0012. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('k','Populasi',['Waktu tunggu, eksponensial','Dadu adil'],0)+range('n','Ukuran sampel n',1,50,1)+range('z','Batas z',-2,2,1,'',.5),({k,n,z})=>{
  let p,isi,m
  const f=v=>{const x=1+v/Math.sqrt(n);return x<0?0:gammaPdf(n,1/n)(x)/Math.sqrt(n)},q=Phi(z)
  if(!k){const t=n+z*Math.sqrt(n);p=t<=0?0:gammaInc(n,t)[0];m=n===1?1:.6;const a=Math.max(-4,-Math.sqrt(n));isi=B=>luasan(f,B.X,B.Y,a,z)+(n===1?garis(B.X(-1),B.Y(0),B.X(-1),B.Y(1),'stroke="var(--accent)" stroke-width="3"'):'')+kurva(f,B.X,B.Y,a,4,undefined,240)}
  else{const P=daduP(n),s=Math.sqrt(35/12*n),v=i=>(n+i-3.5*n)/s,d=1/s;p=v(0)>z+1e-9?0:v(5*n)<=z+1e-9?1:sum(P.filter((x,i)=>v(i)<=z+1e-9));m=.6;isi=B=>P.map((x,i)=>Math.abs(v(i))<4&&x*s/m>.002?kotak(B.X(v(i)-d/2),B.Y(x*s),B.X(d)-B.X(0),B.Y(0)-B.Y(x*s),v(i)<=z+1e-9?EMAS.replace('1.5',n>12?'.4':'1.2'):'fill="var(--selected)" stroke="var(--accent)" stroke-width=".6"'):'').join('')}
  const B=bidang(-4,4,m,{tx:[-4,-2,0,2,4],ty:[0,m/2,m],lab:'rata-rata yang dibakukan',h:200,kiri:44})
  return [hint(`${k?'Batang: luasnya peluang setiap hasil, karena tingginya peluang dibagi lebar batang.':'Kurva tebal: kepadatan rata-rata yang dibakukan.'} Kurva putus-putus: normal standar. Kuning: hasil paling besar ${number(z,1)}. Hasil di luar −4 sampai 4${k?' dan batang yang sangat pendek':''} tidak tergambar, tetapi ikut dihitung dalam peluangnya.`)+svg(312,200,B.latar+isi(B)+kurva(gauss,B.X,B.Y,-4,4,PUTUS)+B.sumbu,`Sebaran rata-rata yang dibakukan, n = ${n}. Peluang paling besar ${number(z,1)}: ${p===0||p===1?p:lisan(p)}, normal ${lisan(q)}.`)+metrics([`Peluang ≤ ${number(z,1)}`,p===0||p===1?String(p):kira(p),k?`jumlah dadu ≤ ${number(Math.floor(3.5*n+z*Math.sqrt(35/12*n)+1e-9))}`:`rata-rata ≤ ${bulatkan(5+5*z/Math.sqrt(n)).replace('≈ ','sekitar ')} menit`],['Menurut normal',kira(q),'pendekatan']),
    k&&(p===0||p===1)?`Untuk ${n} dadu, hasil yang dibakukan hanya dari ${kata(-2.5*n/Math.sqrt(35/12*n))} sampai ${kata(2.5*n/Math.sqrt(35/12*n))}. Jadi peluangnya tepat ${p}.`:p===0?`Waktu tunggu tidak pernah negatif. Untuk n = ${n}, hasil yang dibakukan paling kecil ${kata(-Math.sqrt(n))}, dan peluang mencapainya 0.`:`${k?'':n>1?`Jumlah ${n} waktu tunggu eksponensial yang saling bebas bersebaran gamma dengan bentuk ${n}. Dari situ peluangnya dihitung. `:''}Selisih kedua peluang ${Math.abs(p-q)<5e-5?'kurang dari 0,0001':kata(Math.abs(p-q),4)}.${k?' Hasil dadu melompat-lompat, jadi selisihnya ikut naik turun saat n berubah.':''}`]
}])

define('negbinLab','5.5',0,'hitung-gagal','Menghitung kegagalan','Ubah n dan batasnya.',[
  [{n:10,b:11},'Rata-rata dari 10 hitungan','Setiap hitungan: banyaknya gagal sebelum 10 sukses, dengan peluang sukses ½. Peluang rata-ratanya paling besar 11 sekitar 0,7761. Normal memberi 0,7602.','Ambil 30 hitungan'],
  [{n:30,b:11},'Rata-rata dari 30 hitungan','Yang tepat sekitar 0,8916. Normal memberi 0,8897. Dengan koreksi kontinu hasilnya 0,8935.','Ambil 60 hitungan'],
  [{n:60,b:11},'Rata-rata dari 60 hitungan','Yang tepat sekitar 0,9572, dan normal memberi 0,9584. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('n','Banyaknya hitungan n',10,60,10,'',10)+range('b','Batas rata-rata',8,12,11,'',.1),({n,b})=>{
  const t=Math.round(n*b),s=Math.sqrt(20/n),L=seq(12*n+1,i=>4*n+i),P=L.map(y=>negbin(10*n,.5,y)),p=sum(seq(t+1,y=>negbin(10*n,.5,y))),q=Phi((b-10)/s),c=Phi((t+.5-10*n)/Math.sqrt(20*n)),m=rapih(Math.max(...P)*n*1.03),B=bidang(4,16,m,{tx:[4,6,8,10,12,14,16],ty:[0,m/2,m],lab:'rata-rata banyaknya gagal',h:200,kiri:46}),w=(B.X(1)-B.X(0))/n
  return [hint(`Batang: luasnya peluang setiap rata-rata, karena tingginya peluang dibagi lebar batang, 1/${n}. Kuning: paling besar ${number(b,1)}. Kurva putus-putus: normal dengan pusat 10 dan simpangan baku √(20/${n}). Batang yang sangat pendek dan hasil di luar 4 sampai 16 tidak tergambar, tetapi ikut dihitung.`)+svg(312,200,B.latar+L.map((y,i)=>P[i]*n/m>.002?kotak(B.X(y/n)-w/2,B.Y(P[i]*n),w,B.Y(0)-B.Y(P[i]*n),`fill="var(--${y<=t?'gold':'selected'})"`):'').join('')+kurva(x=>gauss((x-10)/s)/s,B.X,B.Y,4,16,PUTUS,200)+B.sumbu,`Sebaran rata-rata ${n} hitungan. Peluang paling besar ${number(b,1)}: ${lisan(p)}. Normal: ${lisan(q)}.`)+metrics(['Peluang tepat',kira(p),`jumlah gagal ≤ ${number(t)}`],['Normal',kira(q),`dengan koreksi ${kira(c)}`]),
    `Selisih normal dari yang tepat ${kata(Math.abs(q-p),4)}. Dengan koreksi kontinu ${kata(Math.abs(c-p),4)}. Koreksi memakai batas ${number(t+.5,1)} untuk jumlahnya.`]
}])

const PBER=[.1,.3,.5]
define('slutskyLab','5.5',0,'ganti-sigma','Mengganti σ dengan S','Ubah n.',[
  [{p:0,n:10},'10 pembeli','Sebanyak 10% pembeli mengembalikan barang. Dari 10 pembeli, selisih yang dibakukan dengan S berada di antara −1,96 dan 1,96 hanya dengan peluang sekitar 0,6497. Di normal baku, pembandingnya, peluang itu sekitar 0,95.','Ambil 100 pembeli'],
  [{p:0,n:100},'100 pembeli','Peluangnya naik menjadi sekitar 0,9324.','Ambil 400 pembeli'],
  [{p:0,n:400},'400 pembeli','Sekarang sekitar 0,9494, dekat dengan 0,95. Limitnya benar, tetapi tidak berkata seberapa besar n yang dibutuhkan. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('p','Peluang mengembalikan p',['0,1','0,3','0,5'],0)+range('n','Banyaknya pembeli n',5,400,10,'',5),({p:i,n})=>{
  const p=PBER[i],P=seq(n+1,k=>bino(n,p,k)),T=k=>{const h=k/n,v=n/(n-1)*h*(1-h);return v>0?Math.sqrt(n/v)*(h-p):NaN},st=seq(n+1,k=>k===0||k===n?2:Math.abs(T(k))<=1.96+1e-12?0:1),c=sum(P.filter((v,k)=>st[k]===0)),z=P[0]+P[n],s=Math.sqrt(n*p*(1-p)),a=Math.max(0,Math.floor(n*p-5*s-1)),b=Math.min(n,Math.ceil(n*p+5*s+1)),m=rapih(Math.max(...P)*1.04),B=bidang(a-.7,b+.7,m,{tx:sumbuBulat(a,b,7),ty:[0,m/2,m],lab:'banyaknya yang mengembalikan',h:196,kiri:50}),w=Math.max(.9,Math.min(22,.8*(B.X(1)-B.X(0)))),W=['fill="var(--gold)" stroke="var(--contrast)" stroke-width=".8"','fill="var(--accent)"','fill="#fff" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="3 2"']
  return [hint(`Batang: peluang setiap hasil. Kuning: selisih yang dibakukan ada di antara −1,96 dan 1,96. Ungu: di luar itu. Batang kosong bergaris putus-putus: S = 0, jadi selisihnya tidak bisa dibakukan, dan kita menghitungnya sebagai di luar.${a>0||b<n?' Hasil yang sangat jarang tidak tergambar.':''}`)+svg(312,196,B.latar+P.map((v,k)=>k>=a&&k<=b&&v/m>.002?kotak(B.X(k)-w/2,B.Y(v),w,B.Y(0)-B.Y(v),W[st[k]]):'').join('')+B.sumbu,`Peluang banyaknya pengembalian dari ${n} pembeli. Di dalam ±1,96: ${lisan(c)}. S sama dengan 0: ${z<5e-5?'sekitar '+ilmiah(z):lisan(z)}.`)+metrics(['Di antara ±1,96',kira(c),'S = 0 dihitung di luar'],['Peluang S = 0',z<5e-5?'≈ '+ilmiah(z):kira(z),'semua mengembalikan, atau tidak satu pun']),
    `Normal baku memberi sekitar 0,95 sebagai pembanding untuk n yang sangat besar. Untuk n = ${n}, selisihnya ${kata(Math.abs(c-.95),4)}.`]
}])

const PODDS=[[1,2],[2,3],[3,4],[9,10]]
define('deltaLab','5.5',0,'garis-singgung','Garis singgung','Ubah p dan n.',[
  [{p:1,n:30},'30 percobaan, p = 2/3','Garis singgung memberi simpangan baku sekitar 0,7746 untuk odds. Kalau setidaknya satu percobaan gagal, yang dihitung tepat sekitar 1,0822. Untuk n sekecil ini, lengkungan kurvanya masih berpengaruh.','Naikkan n menjadi 100'],
  [{p:1,n:100},'100 percobaan','Sebaran proporsinya menyempit, jadi kurvanya hampir lurus di sana. Hampirannya sekitar 0,4243. Yang tepat, dengan syarat yang sama, sekitar 0,4575.','Naikkan n menjadi 1.000'],
  [{p:1,n:1000},'1.000 percobaan','Hampirannya sekitar 0,1342, dan yang tepat sekitar 0,1351. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('p','Peluang sukses p',['1/2','2/3','3/4','9/10'],1)+range('n','Banyaknya percobaan n',10,1000,30,'',10),({p:i,n})=>{
  const [a,b]=PODDS[i],p=a/b,o=a/(b-a),g=x=>x/(1-x),d=1/(1-p)**2,s=Math.sqrt(p*(1-p)/n),h=s*d,P=seq(n,k=>bino(n,p,k)),S=sum(P),e=sum(P.map((v,k)=>v*k/(n-k)))/S,t=Math.sqrt(sum(P.map((v,k)=>v*(k/(n-k)-e)**2))/S),z=p**n,m=[3,6,9,30][i],B=datar(0,1,0,m,{tx:[0,.25,.5,.75,1],ty:[0,m/3,2*m/3,m],lx:'proporsi sukses',ly:'odds',h:240,kiri:36}),lo=p-s,hi=Math.min(1,p+s),L=x=>o+d*(x-p),xa=Math.max(0,p-o/d),xb=Math.min(1,p+(m-o)/d)
  return [hint(`Kurva tebal: odds dari setiap proporsi. Garis putus-putus: garis singgung di p. Titik kuning: odds di p. Pita kuning: proporsi dalam satu simpangan baku dari p. Di dekat 1 oddsnya naik tanpa batas dan tidak tergambar.`)+svg(312,240,kotak(B.X(lo),24,B.X(hi)-B.X(lo),B.d-24,'fill="var(--gold)" fill-opacity=".45"')+kurvaBatas(g,B.X,B.Y,0,.999,m)[0]+garis(B.X(xa),B.Y(L(xa)),B.X(xb),B.Y(L(xb)),PUTUS)+B.sumbu+tanda(B.X(p),B.Y(o)),`Kurva odds dan garis singgung di p = ${a}/${b}. Simpangan baku proporsi ${number(s,4)}.`)+metrics(['Hampiran',bulatkan(h,4),'simpangan baku odds'],['Dihitung tepat',bulatkan(t,4),'kalau setidaknya satu gagal']),
    `Odds populasinya ${number(o)}. Peluang semua percobaan sukses ${z<5e-5?'sekitar '+ilmiah(z):'sekitar '+number(z,4)}. Saat itu oddsnya tak berhingga, jadi kasus itu dikeluarkan dari hitungan tepat.${z>.01?' Di sini bagian yang dikeluarkan tidak kecil, jadi kedua angka tidak menggambarkan kumpulan hasil yang sama.':''}`]
}])

define('deltaDuaLab','5.5',0,'turunan-nol','Saat turunannya nol','Ubah n dan x.',[
  [{n:10,x:.5},'10 lemparan','Ragam satu lemparan koin adil ¼. Taksirannya p̂(1 − p̂), dengan p̂ proporsi angka. Kalikan kekurangan taksiran itu dari ¼ dengan n. Peluang hasilnya paling besar 0,5 sekitar 0,8906. Limitnya sekitar 0,8427.','Lempar 50 kali'],
  [{n:50,x:.5},'50 lemparan','Peluangnya sekitar 0,8811. Anak tangganya makin rapat.','Lempar 400 kali'],
  [{n:400,x:.5},'400 lemparan','Peluangnya sekitar 0,8530. Tangganya mengikuti kurva limit. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('n','Banyaknya lemparan n',10,400,10,'',10)+range('x','Batas x',.05,2,.5,'',.05),({n,x})=>{
  const H=new Map;seq(n+1,k=>{const w=(2*k-n)**2;H.set(w,(H.get(w)||0)+bino(n,.5,k))});const V=[...H].map(([w,p])=>[w/(4*n),p]).sort((a,b)=>a[0]-b[0]),G=t=>pusat(2*Math.sqrt(t)),p=sum(V.filter(v=>v[0]<=x+1e-9).map(v=>v[1])),q=sum(V.filter(v=>v[0]>x+1e-9).map(v=>v[1])),B=bidang(0,2.2,1,{tx:[0,.5,1,1.5,2],ty:[0,.5,1],lab:'x',h:200})
  let d=`M${B.X(0).toFixed(1)} ${B.Y(0).toFixed(1)}`,c=0;for(const [w,r] of V){if(w>2.2)break;d+=`L${B.X(w).toFixed(1)} ${B.Y(c).toFixed(1)}`;c+=r;d+=`L${B.X(w).toFixed(1)} ${B.Y(c).toFixed(1)}`}d+=`L${B.X(2.2).toFixed(1)} ${B.Y(c).toFixed(1)}`
  return [hint('Koin adil. Tangga tebal: peluang n(¼ − p̂(1 − p̂)) paling besar x. Kurva putus-putus: peluang limitnya, seperempat khi-kuadrat dengan derajat bebas 1. Titik kuning: x yang dipilih.')+svg(312,200,B.latar+kurva(G,B.X,B.Y,0,2.2,PUTUS,200)+`<path d="${d}" fill="none" stroke="var(--accent)" stroke-width="2.5"/>`+B.sumbu+tanda(B.X(x),B.Y(p)),`CDF untuk n = ${n}. Di x = ${number(x,2)} nilainya ${lisan(p,q)}, limitnya ${lisan(G(x))}.`)+metrics([`n = ${n}`,kira(p,q),`peluang ≤ ${number(x,2)}`],['Limit',kira(G(x)),'dari khi-kuadrat']),
    'Taksiran p̂(1 − p̂) tidak pernah lebih dari ¼, ragam populasinya. Karena itu hasil limitnya satu sisi, tidak setangkup seperti normal. Taksiran ini membagi dengan n. Ragam sampel S² membagi dengan n − 1, jadi tidak pernah lebih kecil.']
}])
// §5.6 Membangkitkan sampel acak. Kode undian: 5601 eksponensial, 5602 larva, 5614 terima-tolak, 5604 Box–Muller, 5605 Metropolis, 5611 kelompok lampu.
const kecil=x=>x<.0005?'sekitar '+ilmiah(x):kata(x,4),koor=v=>{v=nol(v);const a=Math.abs(v);return a===0?'0':a<.0005?ilmiah(v):number(v,a<.095?4:2)},tinggiHist=(c,N,lebar,min)=>{const m=rapih(Math.max(min,...c.map(v=>v/N/lebar))*1.02);return {m,ty:[0,m/2,m]}}
const bulat=(x,y,r,o)=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${(+r).toFixed(1)}" ${o}/>`
define('kelompokLab','5.6',0,'sepuluh-lampu','Sepuluh lampu','Ubah jam, batas, dan banyaknya kelompok.',[
  [{h:500,t:6,n:0},'100 kelompok','Setiap kelompok berisi 10 lampu. Umur lampu eksponensial dengan rata-rata 1.000 jam. Dalam simulasi ini, 73 dari 100 kelompok masih punya sedikitnya 6 lampu menyala setelah 500 jam.','Undi 1.000 kelompok'],
  [{h:500,t:6,n:1},'1.000 kelompok','Hasil simulasinya 640 dari 1.000. Taksiran galat bakunya turun dari sekitar 0,044 menjadi sekitar 0,015.','Undi 10.000 kelompok'],
  [{h:500,t:6,n:2},'10.000 kelompok','Proporsinya 0,6455. Dari rumus sekitar 0,6494, jadi besar galatnya sekitar 0,004. Taksiran galat bakunya sekitar 0,005, jadi selisih sebesar itu wajar. Tekan “Atur sendiri” untuk mencoba.']
],()=>{
  let ke=1,D
  return [range('h','Lama menyala h',250,2000,500,' jam',250)+range('t','Sedikitnya t lampu',1,10,6)+pick('n','Banyaknya kelompok',['100','1.000','10.000'],0)+undi('Undi kelompok baru'),({h,t,n:i},act)=>{
    if(act==='undi')ke++
    if(!D||act==='undi'){const u=acak(5611,ke);D=Float32Array.from({length:1e5},()=>-1000*Math.log1p(-u()))}
    const N=[100,1000,10000][i],H=Array(11).fill(0);for(let g=0;g<N;g++){let c=0;for(let j=0;j<10;j++)c+=D[10*g+j]>=h;H[c]++}
    const p1=Math.exp(-h/1000),P=seq(11,k=>bino(10,p1,k)),p=sum(P.slice(t)),q=sum(P.slice(0,t)),a=sum(H.slice(t)),m=rapih(Math.max(...P,...H.map(v=>v/N))*1.04),B=bidang(-.6,10.6,m,{tx:seq(11,k=>k),ty:[0,m/2,m],lab:`lampu yang masih menyala setelah ${number(h)} jam`,h:200,kiri:44}),g=Math.sqrt(a*(N-a)/N)/N
    return [hint(`Undian ke-${ke}. Batang: peluang menurut rumus. Kuning: sedikitnya ${t} lampu menyala. Bulatan: bagian dari ${number(N)} kelompok simulasi.`)+svg(312,200,B.latar+batang(P,B.X,B.Y,0,k=>k>=t?EMAS:UNGU)+B.sumbu+H.map((v,k)=>bulat(B.X(k),B.Y(v/N),4,'fill="#fff" stroke="var(--ink)" stroke-width="2"')).join(''),`Banyaknya lampu yang menyala dari 10. Peluang sedikitnya ${t}: ${lisan(p,q)}. Simulasi: ${number(a)} dari ${number(N)} kelompok.`)+metrics(['Simulasi',`${number(a)} dari ${number(N)}`,bulatkan(a/N,4)],['Menurut rumus',p<5e-5?'≈ '+ilmiah(p):kira(p,q),'dihitung tepat']),
      `Satu ulangan adalah satu kelompok berisi 10 lampu. ${a===0||a===N?`Simulasi memberi ${a?'semua':'0'} kelompok. Itu tidak berarti peluangnya tepat ${a?1:0}.`:`Taksiran galat baku proporsinya ${g<.0005?'sekitar '+ilmiah(g):kata(g,3)}. Selisih mutlaknya dari rumus kali ini ${kecil(Math.abs(a/N-p))}.`}`]
  }]
})

define('balikLab','5.6',0,'angka-ke-umur','Dari angka acak ke umur','Geser angka acaknya.',[
  [{u:.5,l:1},'Angka acak 0,5','Cari 0,5 di sumbu tegak, jalan ke kanan sampai kurva, lalu turun. Umur lampunya sekitar 693 jam. Separuh lampu mati sebelum itu.','Ganti ke 0,9'],
  [{u:.9,l:1},'Angka acak 0,9','Umurnya sekitar 2.303 jam. Angka di antara 0,9 dan 1 semuanya menjadi umur yang lebih panjang dari ini.','Ganti ke 0,1'],
  [{u:.1,l:1},'Angka acak 0,1','Gambar memakai ln(1 − u). Untuk u = 0,1 yang masuk ke logaritma 0,9, dan umurnya sekitar 105 jam. Kalau u langsung yang masuk, yaitu 0,1, hasilnya sekitar 2.303 jam. Keduanya memakai angka acak yang sama. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('u','Angka acak u',.01,.99,.5,'',.01)+pick('l','Rata-rata umur λ',['500 jam','1.000 jam','2.000 jam'],1),({u,l:i})=>{
  const l=[500,1000,2000][i],F=x=>-Math.expm1(-x/l),x=-l*Math.log1p(-u),B=datar(0,5*l,0,1,{tx:i===2?[0,4000,8000]:seq(6,k=>k*l),ty:[0,.25,.5,.75,1],lx:'umur lampu, jam',ly:'angka acak u',h:236,kiri:44})
  return [hint(`Kurva: bagian lampu yang sudah mati sampai umur itu, kalau rata-ratanya ${number(l)} jam. Garis putus-putus: dari u ke umur. Kurvanya berlanjut ke kanan gambar.`)+svg(312,236,`<path d="M${B.X(0)} ${B.Y(u).toFixed(1)}H${B.X(x).toFixed(1)}V${B.d}" fill="none" stroke="var(--contrast)" stroke-width="2" stroke-dasharray="5 4"/>`+kurva(F,B.X,B.Y,0,5*l)+B.sumbu+tanda(B.X(x),B.Y(u)),`Angka acak ${number(u,2)} menjadi umur ${number(x,0)} jam.`)+metrics(['Umur, pakai 1 − u',bulatkan(x,0)+' jam',`−λ ln(1 − u), masuk ${number(1-u,2)}`],['Umur, pakai u langsung',bulatkan(-l*Math.log(u),0)+' jam',`−λ ln(u), masuk ${number(u,2)}`]),
    `${Math.abs(u-.5)<1e-9?'Untuk u = 0,5 kedua cara memberi umur yang sama, karena 1 − u juga 0,5.':`Kedua umur ini memakai angka acak yang sama, u = ${number(u,2)}. Yang berbeda angka yang masuk ke logaritma: ${number(1-u,2)} atau ${number(u,2)}.`} Kalau U seragam di (0, 1), 1 − U juga seragam di sana. Jadi kedua cara memberi sebaran umur yang sama, walaupun umur untuk satu u bisa berbeda.`]
}])

define('histLab','5.6',0,'sepuluh-ribu-umur','Histogram hasil undian','Pilih banyaknya angka.',[
  [{n:0},'100 angka acak','Setiap angka acak diubah menjadi waktu dengan rata-rata 2. Dari 100 angka, rata-ratanya sekitar 1,887 dan ragam sampelnya sekitar 2,975. Batangnya masih kasar.','Ambil 1.000 angka'],
  [{n:1},'1.000 angka acak','Rata-ratanya sekitar 1,997 dan ragamnya sekitar 3,747.','Ambil 10.000 angka'],
  [{n:2},'10.000 angka acak','Rata-ratanya sekitar 1,988 dan ragamnya sekitar 3,985. Batangnya mengikuti kurva. Tekan “Atur sendiri” untuk mencoba.']
],()=>{
  let ke=1,D
  return [pick('n','Banyaknya angka',['100','1.000','10.000'],0)+undi('Undi angka baru'),({n:i},act)=>{
    if(act==='undi')ke++
    if(!D||act==='undi'){const u=acak(5601,ke);D=seq(10000,()=>-2*Math.log1p(-u()))}
    const N=[100,1000,10000][i],A=D.slice(0,N),[c,luar]=kelas(A,0,10,20),m=rata(A),s=ragam(A),t=Math.max(.5,...c.map(v=>v/N/.5)),M=rapih(t*1.02),B=bidang(0,10,M,{tx:[0,2,4,6,8,10],ty:[0,M/2,M],lab:'waktu',h:200,kiri:44})
    return [hint(`Undian ke-${ke}. Batang: kepadatan dari ${number(N)} hasil, lebar kelas 0,5. Kurva: kepadatan eksponensial dengan rata-rata 2. ${luar?`${number(luar)} hasil di atas 10 tidak tergambar.`:'Tidak ada hasil di atas 10.'}`)+svg(312,200,B.latar+batangKelas(c,N,0,10,B.X,B.Y)+kurva(x=>.5*Math.exp(-x/2),B.X,B.Y,0,10,'stroke="var(--contrast)" stroke-width="2.5"')+B.sumbu,`Histogram ${N} hasil. Rata-rata ${number(m,3)}, ragam sampel ${number(s,3)}.`)+metrics(['Rata-rata hasil',bulatkan(m,3),'populasinya 2'],['Ragam sampel',bulatkan(s,3),'populasinya 4']),
      `Galat baku rata-ratanya 2/√${number(N)} ${i===1?'≈ 0,063':'= '+number(2/Math.sqrt(N),2)}. Selisih sebesar satu atau dua kali angka itu wajar.`]
  }]
})

define('boxLab','5.6',0,'jarak-dan-arah','Jarak dan arah','Geser kedua angka acak.',[
  [{a:.5,b:.125},'Jarak dulu, lalu arah','Angka pertama 0,5 menjadi jarak sekitar 1,18 dari pusat. Angka kedua 0,125 menjadi arah 45 derajat. Hasilnya dua angka normal, masing-masing sekitar 0,83.','Kecilkan angka pertama'],
  [{a:.05,b:.125},'Jarak lebih jauh','Angka pertama 0,05 memberi jarak sekitar 2,45. Arahnya tetap.','Putar ke 180 derajat'],
  [{a:.05,b:.5},'Arah berbalik','Jaraknya tetap, arahnya 180 derajat. X menjadi sekitar −2,45 dan Y menjadi 0. Tekan “Atur sendiri” untuk mencoba.']
],()=>{
  const u=acak(5604,1),T=seq(400,()=>{const r=Math.sqrt(-2*Math.log(u())),s=2*Math.PI*u();return [r*Math.cos(s),r*Math.sin(s)]})
  return [range('a','Angka acak pertama u₁',.01,.99,.5,'',.01)+range('b','Angka acak kedua u₂',0,.995,.125,'',.005),({a,b})=>{
    const r=Math.sqrt(-2*Math.log(a)),w=2*Math.PI*b,x=nol(r*Math.cos(w)),y=nol(r*Math.sin(w)),B=datar(-4,4,-4,4,{tx:[-4,-2,0,2,4],ty:[-4,-2,0,2,4],lx:'x',ly:'y',h:308,kiri:40,ujung:282}),R=B.X(r)-B.X(0)
    return [hint('Bulatan ungu: 400 pasangan dari undian tetap. Lingkaran: semua titik berjarak R. Ruas garis dan titik kuning: pasangan yang kamu pilih.')+svg(312,308,garis(B.X(-4),B.Y(0),B.X(4),B.Y(0),'stroke="var(--line)"')+garis(B.X(0),B.Y(-4),B.X(0),B.Y(4),'stroke="var(--line)"')+T.filter(([p,q])=>Math.abs(p)<4&&Math.abs(q)<4).map(([p,q])=>bulat(B.X(p),B.Y(q),2,'fill="var(--accent)" fill-opacity=".45"')).join('')+bulat(B.X(0),B.Y(0),R,'fill="none" stroke="var(--contrast)" stroke-dasharray="4 4"')+garis(B.X(0),B.Y(0),B.X(x),B.Y(y),'stroke="var(--contrast)" stroke-width="2.5"')+B.sumbu+tanda(B.X(x),B.Y(y)),`Jarak ${number(r,2)}, arah ${number(b*360,1)} derajat. Titiknya ${koor(x)} dan ${koor(y)}.`)+metrics(['Pasangan (x, y)',`${koor(x)} dan ${koor(y)}`,'dibulatkan'],['Jarak R',bulatkan(r),`arah ${number(b*360,1)}°`]),
      'Jarak dan arah diambil dari dua angka acak yang saling bebas. Karena setiap arah sama mungkin, tidak ada sumbu yang istimewa.']
  }]
})

define('diskretLab','5.6',0,'potong-penggaris','Memotong penggaris','Geser angka acaknya.',[
  [{u:.4},'Angka acak 0,40','Penggaris dari 0 sampai 1 dipotong menjadi lima bagian. Panjang setiap bagian sama dengan peluang satu hasil. Angka 0,40 jatuh di bagian untuk 2 sukses.','Geser ke 0,50'],
  [{u:.5},'Angka acak 0,50','Batas antara 2 dan 3 sukses ada di 1971/4096, sekitar 0,4812. Jadi 0,50 sudah masuk bagian untuk 3.','Geser ke 0,01'],
  [{u:.01},'Angka acak 0,01','Bagian untuk 0 sukses sangat sempit, hanya sampai 81/4096, sekitar 0,0198. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('u','Angka acak u',.01,.99,.4,'',.01),({u})=>{
  const C=[81,621,1971,3471,4096],y=C.findIndex(c=>u*4096<=c),X=skala(0,1,14,298),lo=y?C[y-1]:0
  return [hint('Setiap potongan adalah satu hasil dari 4 percobaan dengan peluang sukses 5/8. Angka di dalamnya banyaknya sukses. Kuning: potongan tempat u jatuh.')+svg(312,124,C.map((c,k)=>{const a=k?C[k-1]:0;return kotak(X(a/4096),40,X(c/4096)-X(a/4096),40,k===y?EMAS:UNGU)+(k?teks(X((a+c)/8192),65,k,tengah+' font-size="15" font-weight="700"'):teks(X(.0099),32,'0',tengah+' font-size="15" font-weight="700"'))}).join('')+C.slice(1,4).map(c=>garis(X(c/4096),80,X(c/4096),86,'stroke="var(--ink)"')+teks(X(c/4096),102,number(c/4096,3),tengah+' font-size="13"')).join('')+teks(X(0),102,'0',tengah+' font-size="13"')+teks(X(1),102,'1',tengah+' font-size="13"')+garis(X(u),36,X(u),84,'stroke="var(--contrast)" stroke-width="3"')+teks(Math.max(X(.09),Math.min(X(.95),X(u))),y?32:120,'u',tengah+' font-size="13" font-weight="700"'),`Angka acak ${number(u,2)} jatuh di potongan untuk ${y} sukses.`)+metrics(['Hasil',`${y} sukses`,'dari 4 percobaan'],['Panjang potongan',pecahan(C[y]-lo,4096),bulatkan((C[y]-lo)/4096,4)]),
    `Potongan ini dari ${y?`${number(lo)}/4.096, tidak termasuk,`:'0'} sampai ${y===4?'1':number(C[y])+'/4.096, termasuk'}. Pas di batas, angka masuk ke potongan sebelah kiri.`]
}])

const LARVA=[19,32,29,13,8,12,16,20,14,17,22,18,23],S2LARVA=ragam(LARVA)
const undiLarva=ke=>{const u=acak(5602,ke),l=243/13,C=[];for(let k=0,p=Math.exp(-l),s=0;k<200&&s<1-1e-15;k++,p*=l/k){s+=p;C.push(s)}return seq(5000,()=>seq(13,()=>{const v=u();let k=0;while(k<C.length-1&&C[k]<v)k++;return k}))}
define('larvaLab','5.6',0,'tiga-belas-tangkapan','Tangkapan larva','Bandingkan data dengan simulasi.',[
  [{l:0},'Data yang sebenarnya','Ada 13 tangkapan, berisi 8 sampai 32 larva. Rata-ratanya 243/13, sekitar 18,69. Ragam sampelnya sekitar 44,90. Kalau datanya Poisson, rata-rata dan ragam populasinya harus sama.','Simulasikan sekali'],
  [{l:1},'Satu ulangan','Satu ulangan berarti 13 angka baru dari Poisson dengan rata-rata 243/13. Kali ini ragamnya sekitar 19,94. Satu ulangan belum cukup untuk menilai.','Ulangi 5.000 kali'],
  [{l:2},'5.000 ulangan','Ragamnya melebihi 44,90 hanya pada 23 dari 5.000 ulangan. Jadi ragam sebesar data jarang muncul kalau modelnya Poisson. Tekan “Atur sendiri” untuk mencoba.']
],()=>{
  let ke=1,D
  return [pick('l','Yang dilihat',['Data asli','Satu ulangan','5.000 ulangan'],0)+undi('Undi simulasi baru'),({l},act)=>{
    if(act==='undi')ke++
    if(!D||act==='undi'){const S=undiLarva(ke);D=[S[0],S.map(ragam)]}
    if(l<2){const A=l?D[0]:LARVA,B=bidang(0,45,6,{tx:[0,10,20,30,40],ty:[],lab:'banyaknya larva per tangkapan',h:150,kiri:16}),t={};return [hint(l?`Undian ke-${ke}, ulangan pertama. Setiap titik satu tangkapan simulasi. Garis putus-putus: rata-ratanya.`:'Setiap titik satu tangkapan. Garis putus-putus: rata-ratanya. Data ini tetap. Yang bisa diundi ulang hanya simulasinya.')+svg(312,150,putus(B.X(rata(A)),12,B.d)+A.map(v=>{const k=t[v]=(t[v]||0)+1;return bulat(B.X(v),B.d-8-13*(k-1),5.5,l?EMAS:'fill="var(--accent)"')}).join('')+B.sumbu,`Tiga belas tangkapan ${l?'simulasi':''}: ${daftar([...A].sort((a,b)=>a-b).map(String))}.`)+metrics(['Rata-rata',bulatkan(rata(A)),`${sum(A)} ÷ 13`],['Ragam sampel',bulatkan(ragam(A)),'pembagi 12']),l?'Semua angka ini dari komputer. Bandingkan ragamnya dengan 44,90 dari data.':'Ragam datanya lebih dari dua kali rata-ratanya. Apakah itu kebetulan?']}
    const V=D[1],a=V.filter(v=>v>S2LARVA+1e-9).length,[c,luar]=kelas(V,0,60,24),m=rapih(Math.max(...c)/5000/2.5*1.03),B=bidang(0,60,m,{tx:[0,15,30,45,60],ty:[0,m/2,m],lab:'ragam sampel dari 13 tangkapan',h:200,kiri:48}),g=Math.sqrt(a*(5000-a)/5000)/5000
    return [hint(`Undian ke-${ke}. Batang: kepadatan 5.000 ragam simulasi, lebar kelas 2,5. Garis putus-putus: ragam data, 44,90. ${luar?`${luar} ragam di atas 60 tidak tergambar, tetapi ikut dihitung.`:'Tidak ada ragam di atas 60.'} Batang di kanan garis sangat pendek.`)+svg(312,200,B.latar+batangKelas(c,5000,0,60,B.X,B.Y)+putus(B.X(S2LARVA),12,B.d)+B.sumbu,`Histogram 5.000 ragam sampel. ${a} di antaranya lebih dari 44,90.`)+metrics(['Ragam > 44,90',`${a} dari 5.000`,bulatkan(a/5000,4)],['Rata-rata ragam',bulatkan(rata(V)),'populasinya sekitar 18,69']),
      `Taksiran galat baku proporsinya ${kata(g,4)}. Proporsi ini menaksir peluang melihat ragam sebesar itu kalau modelnya Poisson. Ia bukan peluang bahwa modelnya benar.`]
  }]
})

const ATAP=[['uniform',2.67],['uniform',4],['uniform',1.5],['beta(2; 6)',1.68]],BTARGET=betaPdf(2.7,6.3),BKANDIDAT=betaPdf(2,6)
define('tolakLab','5.6',0,'terima-atau-tolak','Terima atau tolak','Ganti kandidat dan atapnya.',[
  [{k:0},'Atap sedikit di atas puncak','Calon diambil dari sebaran uniform. Puncak target sekitar 2,66974, jadi atapnya 2,67. Titik dijatuhkan merata ke dalam kotak itu. Titik di bawah kurva diterima. Peluang diterimanya 1/2,67, sekitar 0,375.','Naikkan atapnya ke 4'],
  [{k:1},'Atap terlalu tinggi','Atap 4 juga sah, tetapi lebih boros. Peluang diterimanya tinggal 1/4.','Turunkan atapnya ke 1,5'],
  [{k:2},'Atap terlalu rendah','Puncak kurva terpotong. Lebih banyak yang diterima, tetapi histogramnya cenderung rata di tengah. Sebaran hasilnya bukan target.','Pakai kandidat beta(2; 6)'],
  [{k:3},'Kandidat yang mirip target','Calon sekarang diambil dari beta(2; 6), dan atapnya 1,68 kali kepadatan kandidat itu. Jadi lebih sedikit ruang kosong. Peluang diterimanya 1/1,68, sekitar 0,595. Tekan “Atur sendiri” untuk mencoba.']
],()=>{
  let ke=1
  return [pick('k','Kandidat dan atap M',ATAP.map(([a,m])=>`${a}, M = ${number(m)}`),0)+undi('Undi 2.000 titik baru'),({k},act)=>{
    if(act==='undi')ke++
    const [nama,M]=ATAP[k],u=acak(5614,ke*10+k),T=[],g=k===3?BKANDIDAT:()=>1,atap=x=>M*g(x)
    for(let i=0;i<2000;i++){let v;if(k===3){const L=seq(8,()=>Math.log(u()));v=(L[0]+L[1])/sum(L)}else v=u();const t=u()*atap(v);T.push([v,t,t<=BTARGET(v)])}
    const A=T.filter(t=>t[2]).map(t=>t[0]),my=k===3?6:M>3?4:3,B=datar(0,1,0,my,{tx:[0,.25,.5,.75,1],ty:seq(my/(my===6?2:1)+1,i=>i*(my===6?2:1)),lx:'nilai kandidat v',ly:'tinggi titik',h:216,kiri:30}),[c]=kelas(A,0,1,20),th=tinggiHist(c,A.length,.05,2.67),H=bidang(0,1,th.m,{tx:[0,.25,.5,.75,1],ty:th.ty,lab:'nilai yang diterima',h:180,kiri:34}),un=2000*(k===3?9:2)
    return [hint(`Undian ke-${ke}. Gambar pertama: 300 dari 2.000 titik. Kuning diterima, kosong ditolak. Kurva tebal: target beta(2,7; 6,3). Garis putus-putus: atapnya. Gambar kedua: histogram semua nilai yang diterima, dengan kurva target.`)+svg(312,216,T.slice(0,300).map(([v,t,o])=>bulat(B.X(v),B.Y(t),2.6,o?'fill="var(--gold)" stroke="var(--contrast)" stroke-width=".8"':'fill="#fff" stroke="var(--accent)" stroke-width=".8"')).join('')+kurva(BTARGET,B.X,B.Y,0,1)+kurva(atap,B.X,B.Y,0,1,PUTUS)+B.sumbu,`Kandidat ${nama}, atap ${number(M)}. ${A.length} dari 2.000 titik diterima.`)+svg(312,180,H.latar+batangKelas(c,A.length,0,1,H.X,H.Y,'fill="var(--gold)" stroke="var(--contrast)" stroke-width=".8"')+kurva(BTARGET,H.X,H.Y,0,1)+H.sumbu,`Histogram ${A.length} nilai yang diterima dan kurva target.`)+metrics(['Diterima',`${number(A.length)} dari 2.000`,k===2?'peluang ≈ 0,4994':`peluang 1/${number(M)}`],['Angka acak per hasil',bulatkan(un/A.length,1),`${k===3?9:2} untuk setiap titik`]),
      k===2?'Atap 1,5 lebih rendah daripada puncak target, sekitar 2,66974. Luas di bawah kurva yang terpotong sekitar 0,749. Dibagi luas kotak 1,5, peluang diterimanya sekitar 0,4994.':k===3?'Percobaannya lebih sedikit, tetapi setiap kandidat beta(2; 6) butuh 8 angka acak, ditambah 1 untuk mengujinya. Jadi cara ini tidak otomatis lebih cepat.':`Rata-rata perlu ${number(M)} titik untuk satu hasil, masing-masing dari 2 angka acak.`]
  }]
})

define('metroLab','5.6',0,'pindah-atau-bertahan','Pindah atau bertahan','Jalankan rantainya.',[
  [{i:1,l:0},'Langkah pertama','Rantai mulai di 0,756, tempat kepadatan targetnya kecil. Usulnya 0,059. Kepadatan di sana lebih besar, jadi usul itu pasti diterima.','Ambil langkah kedua'],
  [{i:2,l:0},'Langkah kedua','Usulnya 0,68. Peluang diterimanya hanya sekitar 0,211, dan angka acaknya 0,916. Usul ditolak, jadi rantai bertahan di 0,059 dan nilai itu dicatat sekali lagi.','Jalankan sampai 60'],
  [{i:60,l:0},'Enam puluh langkah','Rantai sering bertahan. Garis datar berarti usulnya ditolak.','Kumpulkan 5.000 langkah'],
  [{i:60,l:1},'5.000 langkah','Histogramnya mengikuti kurva target, walaupun nilai yang berurutan saling bergantung. Tekan “Atur sendiri” untuk mencoba.']
],()=>{
  let ke=1,D
  return [range('i','Langkah ke',1,60,1)+pick('l','Yang dilihat',['60 langkah pertama','5.000 langkah'],0)+undi('Undi rantai baru'),({i,l},act)=>{
    if(act==='undi')ke++
    if(!D||act==='undi'){const u=acak(5605,ke);let z=u();D=[{z}];for(let k=0;k<5000;k++){const U=u(),V=u(),r=Math.min(BTARGET(V)/BTARGET(z),1),ok=U<=r,dari=z;if(ok)z=V;D.push({z,V,U,r,ok,dari})}}
    if(l){const Z=D.slice(1).map(d=>d.z),[c]=kelas(Z,0,1,20),th=tinggiHist(c,5000,.05,2.67),B=bidang(0,1,th.m,{tx:[0,.25,.5,.75,1],ty:th.ty,lab:'nilai rantai',h:200,kiri:38}),n=D.filter(d=>d.ok).length;return [hint(`Rantai ke-${ke}. Gambar ini selalu memakai semua 5.000 langkah. Batang: kepadatannya, termasuk nilai yang dicatat berulang. Kurva: target beta(2,7; 6,3).`)+svg(312,200,B.latar+batangKelas(c,5000,0,1,B.X,B.Y)+kurva(BTARGET,B.X,B.Y,0,1,'stroke="var(--contrast)" stroke-width="2.5"')+B.sumbu,`Histogram 5.000 langkah rantai. Rata-ratanya ${number(rata(Z),3)}.`)+metrics(['Usul diterima',`${number(n)} dari 5.000`,bulatkan(n/5000,3)],['Rata-rata rantai',bulatkan(rata(Z),3),'target 2,7/9 = 0,3']),'Lima ribu angka ini saling bergantung, karena posisi yang usulnya ditolak dicatat berulang. Pengulangan itu dapat membuat galat baku rata-ratanya lebih besar daripada untuk 5.000 angka bebas.']}
    const d=D[i],ak=i>12?60:12,B=datar(0,ak,0,1,{tx:i>12?[0,10,20,30,40,50,60]:[0,2,4,6,8,10,12],ty:[0,.25,.5,.75,1],lx:'langkah',ly:'nilai rantai',h:226,kiri:42}),J=D.slice(0,i+1)
    return [hint(`Rantai ke-${ke}. Titik kuning: pindah ke usul baru. Titik kosong: usul ditolak, nilai lama dicatat lagi. Silang: usul pada langkah ${i}. Titik ungu: nilai awal.`)+svg(312,226,`<path d="M${J.map((d,k)=>B.X(k).toFixed(1)+' '+B.Y(d.z).toFixed(1)).join('L')}" fill="none" stroke="var(--accent)" stroke-width="1.2"/>`+J.map((d,k)=>bulat(B.X(k),B.Y(d.z),3.2,k===0?'fill="var(--accent)"':d.ok?EMAS.replace('1.5','1'):'fill="#fff" stroke="var(--accent)" stroke-width="1.3"')).join('')+garis(B.X(i)-5,B.Y(d.V)-5,B.X(i)+5,B.Y(d.V)+5,'stroke="var(--contrast)" stroke-width="2"')+garis(B.X(i)-5,B.Y(d.V)+5,B.X(i)+5,B.Y(d.V)-5,'stroke="var(--contrast)" stroke-width="2"')+B.sumbu,`Langkah ${i}: usul ${number(d.V,3)}, ${d.ok?'diterima':'ditolak'}. Rantai sekarang di ${number(d.z,3)}.`)+metrics(['Usul v',bulatkan(d.V,3),`dari ${number(d.dari,3)}`],['Peluang diterima',d.r===1?'1':d.r<.0005?'≈ '+ilmiah(d.r):bulatkan(d.r,3),`angka acak ${number(d.U,3)}`]),
      d.ok?`Angka acaknya tidak melebihi peluang itu. Rantai pindah ke ${number(d.z,3)}.`:`Angka acaknya lebih besar daripada peluang itu. Rantai bertahan di ${number(d.z,3)}.`]
  }]
})
// §5.8 Catatan. Kode undian: 5805 rantai cuaca, 5806 Gibbs.
const ALFA=[3,2,1.5],nisbahLevy=(a,t)=>a===2?1/(2*Math.log(t)):t**(2-a)*(2-a)/(a*(t**(2-a)-1))
define('levyLab','5.8',0,'ekor-lawan-tengah','Ekor lawan tengah','Ubah batas t dan beratnya ekor.',[
  [{a:0,m:1},'Ragam berhingga, α = 3','Di t = 10 perbandingannya sekitar 0,037. Makin jauh batasnya, makin kecil peran ekor.','Beratkan ekornya'],
  [{a:1,m:1},'Ragam tak berhingga, α = 2','Di t = 10 perbandingannya sekitar 0,217. Ia masih menuju 0, tetapi sangat pelan.','Beratkan lagi'],
  [{a:2,m:1},'Ekor lebih berat, α = 1,5','Di t = 10 perbandingannya sekitar 0,487. Sejauh apa pun batasnya, ia tidak turun di bawah 1/3. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('a','Peluang |X| > t',['t⁻³, α = 3','t⁻², α = 2','t⁻¹·⁵, α = 1,5'],0)+range('m','Batas t = 10 pangkat m',.5,8,1,'',.5),({a:i,m:l})=>{
  const a=ALFA[i],t=10**l,r=nisbahLevy(a,t),B=bidang(.4,8,1,{tx:[1,2,3,4,5,6,7,8],ty:[0,.25,.5,.75,1],lab:'m, dengan t = 10 pangkat m',h:210,kiri:46}),K=ALFA.map((b,k)=>kurva(v=>nisbahLevy(b,10**v),B.X,B.Y,.4,8,k===i?undefined:TIPIS,150,1)).join('')
  return [hint(`Kurva tebal: α = ${number(a,1)}. Kurva tipis: dua ekor lainnya, yang lebih berat selalu di atas. Titik kuning: batas yang dipilih.`)+svg(312,210,B.latar+K+B.sumbu+tanda(B.X(l),B.Y(Math.min(1,r))),`Perbandingan ekor dan tengah untuk α = ${number(a,1)} di t = 10 pangkat ${number(l,1)}: ${r<5e-4?ilmiah(r):number(r,4)}.`)+metrics(['Perbandingan',r<5e-4?'≈ '+ilmiah(r):bulatkan(r,4),`di t = 10${l%1?`^${number(l,1)}`:atas(l)}`],['Limitnya',a===1.5?'1/3':'0',a===1.5?'syarat gagal':'syarat dipenuhi']),
    a===3?'Ragamnya berhingga, yaitu 3, dan rata-ratanya 0. Jadi teorema limit pusat biasa sudah cukup, dengan pembagi √(3n).':a===2?'Ragamnya tak berhingga. Momen kedua terpotongnya, yaitu rata-rata X² setelah nilai di luar ±t diganti 0, hanya tumbuh seperti logaritma t. Jumlahnya masih menuju normal kalau dibagi √(n ln n), bukan √n.':'Satu data yang sangat besar bisa menguasai jumlahnya. Jumlahnya tidak menuju normal dengan pembagi apa pun.']
}])

define('samaLab','5.8',0,'galat-bersama','Galat yang ikut bersama','Ubah korelasi dan n.',[
  [{n:4,r:0},'Pengukuran tanpa korelasi','Empat pengukuran tidak berkorelasi, masing-masing dengan ragam σ². Dalam jangka panjang, rata-rata ragam sampelnya tepat σ².','Beri korelasi 0,5'],
  [{n:4,r:.5},'Galat yang sama ikut masuk','Keempatnya kadang sama-sama terlalu panjang. Selisih antarpengukuran mengecil, jadi rata-rata ragam sampelnya hanya setengah σ². Padahal ragam rata-rata sampelnya 0,625σ², lebih besar daripada σ²/4 untuk data bebas.','Beri korelasi −0,3'],
  [{n:4,r:-.3},'Saling menutup','Sekarang rata-rata ragam sampelnya 1,3 kali σ². Untuk empat pengukuran, korelasi yang sama untuk semua pasangan tidak bisa di bawah −1/3. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('n','Banyaknya pengukuran n',2,10,4)+range('r','Korelasi setiap pasangan ρ',-1,1,0,'',.05),({n,r})=>{
  const bawah=-1/(n-1),sah=r>=bawah-1e-9,e=nol(1-r),v=nol((1+(n-1)*r)/n),X=skala(0,2,16,296),b=(y,w,nama,o)=>teks(16,y-6,nama,'font-size="13"')+kotak(X(0),y,Math.max(w>0?1.5:0,X(w)-X(0)),22,o)
  const isi=sah?b(34,e,'rata-rata ragam sampel, dibagi σ²',EMAS)+b(88,v,'ragam rata-rata sampel, dibagi σ²',UNGU):teks(156,70,'tidak ada sebaran seperti ini',tengah+' font-size="14"')
  return [hint(sah?'Garis putus-putus: nilai yang diharapkan kalau ragam sampel tak bias. Garis titik-titik: nilai terbesar yang mungkin untuk n ini.':'Korelasi ini tidak mungkin untuk semua pasangan sekaligus.')+svg(312,150,isi+(sah?putus(X(1),30,60)+garis(X(n/(n-1)),30,X(n/(n-1)),60,'stroke="var(--ink)" stroke-width="2" stroke-dasharray="1.5 4"'):'')+garis(X(0),118,X(2),118,'stroke="var(--ink)"')+[0,.5,1,1.5,2].map(t=>garis(X(t),118,X(t),123,'stroke="var(--ink)"')+teks(X(t),138,number(t),tengah+' font-size="13"')).join(''),sah?`Rata-rata ragam sampel ${number(e,2)} kali σ². Ragam rata-rata sampel ${number(v,3)} kali σ².`:`Korelasi ${number(r,2)} tidak mungkin untuk ${n} peubah.`)+metrics(['Rata-rata S² ÷ σ²',sah?number(e,2):'–','1 − ρ'],['Ragam rata-rata ÷ σ²',sah?bulatkan(v,3):'–',sah?`kalau bebas: 1/${n}`:'']),
    !sah?`Kalau korelasinya ${number(r,2)}, ragam rata-ratanya akan negatif. Untuk n = ${n}, batas bawahnya ${n===2?'−1':'−1/'+(n-1)}.`:r===1?'Karena rata-rata dan ragamnya juga sama, semua pengukuran sama dengan peluang 1. Selisihnya 0, jadi ragam sampelnya juga 0.':Math.abs(r-bawah)<1e-9?`Jumlah semua simpangan 0 dengan peluang 1. Rata-rata sampelnya tidak berubah, dan rata-rata ragam sampelnya mencapai nilai terbesar, ${pecahan(n,n-1)} kali σ².`:r>0?'Ragam sampel cenderung terlalu kecil: nilai harapannya di bawah σ². Satu sampel tetap bisa memberi ragam yang besar.':r<0?'Ragam sampel cenderung terlalu besar: nilai harapannya di atas σ². Satu sampel tetap bisa memberi ragam yang kecil.':'Korelasi 0 sudah cukup supaya ragam sampel tak bias. Pengukurannya tidak harus saling bebas.']
}])

// Batas untuk pengamatan baru. k = K/20, jadi semua perbandingan memakai bilangan bulat.
const batasBaru=(n,k)=>{const K=Math.round(20*k),N=n+1,T=n*n*K*K,Q=400*(n*n-1)+n*K*K;if(T<=Q)return {T,Q,N,v:N,awal:N,ganjil:false};const a=Math.floor(N*Q/T),g=a%2===1,turun=g&&T*(1+a*(N-a))>Q*N*(N-a);return {T,Q,N,awal:a,v:turun?a-1:a,ganjil:g,turun}}
define('sawLab','5.8',0,'pengukuran-keempat','Pengukuran berikutnya','Ubah n dan k.',[
  [{n:3,k:1.5},'Tiga pengukuran, k = 1,5','Hitung peluangnya sebelum keempat angka dilihat. Untuk populasi normal, pengukuran keempat berjarak sedikitnya 1,5 simpangan baku dengan peluang sekitar 0,3235. Untuk populasi kontinu apa pun, peluangnya paling besar 1/2.','Kecilkan k menjadi 1,25'],
  [{n:3,k:1.25},'Hitungan ganjil diturunkan','Hitungan pertama membolehkan 3 dari 4 angka berada jauh. Tetapi supaya semua simpangan berjumlah 0, tiga simpangan sebesar itu butuh jumlah kuadrat yang melebihi yang tersedia. Jadi paling banyak 2, dan batasnya tetap 1/2.','Pakai 6 pengukuran'],
  [{n:6,k:1.25},'Enam pengukuran, k tetap 1,25','Hanya n yang berubah, dari 3 ke 6. Sekarang 5 dari 7 angka memang bisa jauh, jadi hitungan ganjil bertahan. Contohnya simpangan 1, 1, 1, −1, −1, −1/2, −1/2. Jumlahnya 0, dan lima yang pertama jauh. Batas umumnya 5/7. Peluang “kalau normal” dihitung terpisah, dari distribusi t.','Naikkan k ke 1,7'],
  [{n:6,k:1.7},'Jaraknya naik ke 1,7','Sekarang n tetap 6 dan syarat jauhnya lebih ketat. Paling banyak 3 dari 7 angka bisa jauh. Contohnya simpangan 1, 1, −1, dan empat kali −1/4. Jumlahnya 0, dan tiga yang pertama jauh. Batas umumnya turun dari 5/7 ke 3/7. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('n','Banyaknya pengukuran awal n',2,30,3)+range('k','Jarak k, dalam simpangan baku',1,6,1.5,'',.05),({n,k})=>{
  const h=batasBaru(n,k),e=ekorT(n-1,k/Math.sqrt(1+1/n)),B=bidang(1,6,1,{tx:[1,2,3,4,5,6],ty:[0,.25,.5,.75,1],lab:'k',h:210,kiri:46}),s=v=>Math.min(1,(n*n-1)/(n*n*v*v)+1/n)
  let d='',lama=null;for(let i=0;i<=100;i++){const v=1+i/20,y=batasBaru(n,v),q=y.v/y.N;d+=lama===null?`M${B.X(v).toFixed(1)} ${B.Y(q).toFixed(1)}`:q!==lama?`H${B.X(v).toFixed(1)}V${B.Y(q).toFixed(1)}`:'';lama=q}d+=`H${B.X(6).toFixed(1)}`
  return [hint('Garis tangga: batas untuk semua populasi kontinu, dihitung di k kelipatan 0,05. Kurva tipis: batas sederhana. Kurva putus-putus: peluang tepat kalau populasinya normal. Titik kuning: k yang dipilih.')+svg(312,210,B.latar+kurva(s,B.X,B.Y,1,6,TIPIS,200)+kurva(v=>ekorT(n-1,v/Math.sqrt(1+1/n)),B.X,B.Y,1,6,PUTUS,120)+`<path d="${d}" fill="none" stroke="var(--accent)" stroke-width="3"/>`+B.sumbu+tanda(B.X(k),B.Y(h.v/h.N)),`n = ${n}, k = ${number(k,2)}. Batas ${h.v} per ${h.N}. Kalau normal, peluangnya ${lisan(e)}.`)+metrics(['Batas umum',h.v===h.N?'1':pecahan(h.v,h.N),h.v===h.N?'belum memberi informasi':`${h.v} dari ${h.N} angka`],['Kalau normal',e<5e-5?'≈ '+ilmiah(e):kira(e),`dari t, derajat bebas ${n-1}`]),
    h.T<=h.Q?'Di sini t tidak lebih dari 1, jadi batasnya 1. Peluang memang tidak pernah lebih dari 1, jadi batas ini belum memberi informasi.':`t = ${pecahan(h.T,h.Q)}. ${h.N} ÷ t ${h.N*h.Q%h.T?'dibulatkan ke bawah menjadi':'tepat'} ${h.awal}. ${!h.ganjil?'Genap, jadi langsung dipakai.':h.turun?`Ganjil dan t melewati batas ${pecahan(h.N*(h.N-h.awal),1+h.awal*(h.N-h.awal))}, jadi diturunkan menjadi ${h.v}.`:`Ganjil, tetapi t tidak melewati batas ${pecahan(h.N*(h.N-h.awal),1+h.awal*(h.N-h.awal))}, jadi tetap dipakai.`}`]
}])

const DLT=[.05,.1,.2]
define('ekorLab','5.8',0,'jumlah-sisa','Menjumlahkan semua sisa','Ubah n dan lebar pita.',[
  [{d:1,n:100},'Mulai dari lemparan ke\u2011100','Koin adil dilempar terus. Apakah proporsi angkanya suatu saat masih lebih dari 0,1 jauhnya dari ½? Batas untuk seluruh sisa lintasan sekitar 13,4. Peluang tidak pernah lebih dari 1, jadi batas ini belum berguna.','Mulai dari 300'],
  [{d:1,n:300},'Mulai dari lemparan ke\u2011300','Sekarang batasnya sekitar 0,2388. Jadi dengan peluang sedikitnya 0,76, proporsinya tidak keluar dari 0,4 sampai 0,6 mulai dari lemparan ke\u2011300, termasuk lemparan itu.','Mulai dari 500'],
  [{d:1,n:500},'Mulai dari lemparan ke\u2011500','Batasnya turun menjadi sekitar 0,0043. Ini berlaku untuk lemparan ke\u2011500 dan semua lemparan sesudahnya, tanpa akhir. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('d','Jarak dari ½ lebih dari δ',['0,05','0,1','0,2'],1)+range('n','Mulai dari lemparan ke-',50,3000,100,'',50),({d:i,n})=>{
  const d=DLT[i],kl=(.5+d)*Math.log(1+2*d)+(.5-d)*Math.log(1-2*d),c=Math.exp(-kl),satu=2*Math.exp(-kl*n),semua=satu/-Math.expm1(-kl),maks=[3000,1000,400][i],M=Math.min(maks,Math.max(n,1)),B=bidang(0,maks,1,{tx:[0,maks/2,maks],ty:[0,.25,.5,.75,1],lab:'mulai dari lemparan ke-',h:206,kiri:46}),G=x=>2*Math.exp(-kl*x)/-Math.expm1(-kl),g=x=>2*Math.exp(-kl*x),tulis=x=>x>=.0005?bulatkan(x,x>1?1:4):'≈ '+ilmiah(x)
  return [hint(`Kurva tebal: batas untuk semua lemparan dari n ke atas. Kurva putus-putus: batas untuk lemparan ke-n saja. Keduanya dipotong di 1. ${n>maks?`n = ${number(n)} di luar gambar.`:'Titik kuning: n yang dipilih.'}`)+svg(312,206,B.latar+kurva(g,B.X,B.Y,0,maks,PUTUS,200,1)+kurva(G,B.X,B.Y,0,maks,undefined,200,1)+B.sumbu+(n>maks?'':tanda(B.X(M),B.Y(Math.min(1,semua)))),`Batas untuk semua lemparan mulai ${n}: ${semua>1?'lebih dari 1':semua<5e-4?ilmiah(semua):number(semua,4)}.`)+metrics(['Dari n ke atas',tulis(semua),semua>=1?'belum berguna':'batas peluang'],['Di n saja',tulis(satu),satu>=1?'belum berguna':'batas peluang']),
    `Di sini c ${kata(c,4)}. Batas pertama adalah 2cⁿ ÷ (1 − c), jumlah deret geometrik mulai dari n.`]
}])

define('rantaiLab','5.8',0,'cuaca-besok','Cuaca besok','Ubah kebiasaan cuacanya.',[
  [{a:.2,b:.4},'Cuaca yang agak menetap','Sesudah hari cerah, besok hujan dengan peluang 0,2. Sesudah hujan, besok cerah dengan peluang 0,4. Hari pertama cerah. Dalam 2.000 hari, 665 hari hujan. Limitnya 1/3.','Buat cuacanya sangat menetap'],
  [{a:.05,b:.1},'Cuaca yang sangat menetap','Limitnya tetap 1/3. Tetapi hujan datang dalam rentetan panjang, jadi rata-ratanya lebih lambat tenang.','Kunci cuacanya'],
  [{a:0,b:0},'Cuaca yang terkunci','Hari pertama cerah, jadi selamanya cerah. Rata-ratanya bergantung pada hari pertama. Di sini syarat teoremanya gagal. Tekan “Atur sendiri” untuk mencoba.']
],()=>{
  let ke=1
  return [range('a','Sesudah cerah, peluang besok hujan',0,1,.2,'',.05)+range('b','Sesudah hujan, peluang besok cerah',0,1,.4,'',.05)+undi('Undi 2.000 hari baru'),({a,b},act)=>{
    if(act==='undi')ke++
    const u=acak(5805,ke),S=[0];for(let i=1;i<2000;i++)S.push(S[i-1]?+(u()>=b):+(u()<a))
    const R=berjalan(S),n=sum(S),kunci=a+b===0,p=kunci?0:a/(a+b),l=1-a-b,B=datar(0,2000,0,1,{tx:[0,500,1000,1500,2000],ty:[0,.25,.5,.75,1],lx:'hari ke',ly:'bagian hari hujan sampai hari itu',h:224,kiri:42}),w=(B.X(2000)-B.X(0))/60
    const g=Math.abs(l)<1?Math.sqrt(Math.max(0,p*(1-p)/2000*(1+l)/(1-l))):0
    return [hint(`Undian ke-${ke}. Baris kotak: 60 hari pertama, yang gelap hujan. Garis tebal: bagian hari hujan dari hari pertama. ${kunci?'':'Garis putus-putus: limitnya.'}`)+svg(312,26,S.slice(0,60).map((v,i)=>kotak(B.X(0)+i*w,4,w-.6,16,v?'fill="var(--accent)"':'fill="var(--tint)" stroke="var(--edge)" stroke-width=".6"')).join(''),`Enam puluh hari pertama: ${sum(S.slice(0,60))} hari hujan.`)+svg(312,224,(kunci?'':garis(B.X(0),B.Y(p),B.X(2000),B.Y(p),'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="5 4"'))+`<path d="M${R.map((v,i)=>i<100||i%10===9?B.X(i+1).toFixed(1)+' '+B.Y(v).toFixed(1):'').filter(Boolean).join('L')}" fill="none" stroke="var(--accent)" stroke-width="2.5"/>`+B.sumbu,`Bagian hari hujan setelah 2.000 hari: ${number(n/2000,3)}.`)+metrics(['Hari hujan',`${number(n)} dari 2.000`,bulatkan(n/2000,4)],['Limitnya',kunci?'–':p===0||p===1?String(p):bulatkan(p,4),kunci?'bergantung hari pertama':'a ÷ (a + b)']),
      kunci?'Kalau hari pertama hujan, hasilnya 1, bukan 0.':p===0?'Sesudah cerah tidak pernah hujan, dan hari pertama cerah.':p===1?'Begitu hujan, seterusnya hujan.':l===-1?'Cuaca pasti berganti setiap hari. Bagian hujannya tetap menuju ½, walaupun cuaca pada satu hari tertentu sudah pasti.':`Setelah rantai lama berjalan, korelasi dua hari berurutan r = 1 − a − b, yaitu ${number(nol(l),2)}. Untuk rantai panjang, galat baku bagian hujan ${kata(g,4)}. Ini pendekatan: galat baku untuk data bebas, ${kata(Math.sqrt(p*(1-p)/2000),4)}, dikalikan √((1 + r)/(1 − r)).`]
  }]
})

const RGIB=[0,.5,.9,.99]
define('gibbsLab','5.8',0,'mendatar-lalu-tegak','Mendatar, lalu tegak','Jalankan rantainya.',[
  [{r:1,i:1,l:0},'Satu putaran','Mulai di kiri atas, jauh dari elips. Tetapkan y, lalu undi x yang baru: gerak mendatar. Tetapkan x itu, lalu undi y yang baru: gerak tegak.','Jalankan 20 putaran'],
  [{r:1,i:20,l:0},'Dua puluh putaran','Rantainya cepat masuk ke daerah yang padat dan menjelajahinya dengan langkah mendatar dan tegak.','Naikkan korelasi ke 0,99'],
  [{r:3,i:20,l:0},'Lorong yang sempit','Lompatan pertama jauh, sampai ke dekat ujung lorong yang sempit dan miring. Sesudah itu geraknya cenderung pendek dan merayap searah lorong. Setelah 20 putaran rantainya belum juga menyentuh elips.','Kumpulkan 2.000 putaran'],
  [{r:3,i:20,l:1},'2.000 putaran','Titiknya mengikuti elips. Tetapi setelah rantai lama berjalan, dua nilai x yang berurutan berkorelasi sekitar 0,98. Jadi untuk menaksir rata-rata x, 2.000 titik ini hanya setara dengan sekitar 20 titik bebas. Tekan “Atur sendiri” untuk mencoba.']
],()=>{
  let ke=1
  return [pick('r','Korelasi ρ',['0','0,5','0,9','0,99'],1)+range('i','Banyaknya putaran',1,40,1)+pick('l','Yang dilihat',['Jalurnya','2.000 putaran'],0)+undi('Undi jalur baru'),({r:j,i,l},act)=>{
    if(act==='undi')ke++
    const r=RGIB[j],u=acak(5806,ke),s=Math.sqrt(1-r*r);let x=-3,y=3;const P=[];for(let k=0;k<2000;k++){x=r*y+s*normalAcak(u);y=r*x+s*normalAcak(u);P.push([x,y])}
    const B=datar(-4,4,-4,4,{tx:[-4,-2,0,2,4],ty:[-4,-2,0,2,4],lx:'x',ly:'y',h:300,kiri:40,ujung:274}),c=Math.sqrt(-2*Math.log(.05)),E=seq(73,k=>{const w=k*Math.PI/36;return [c*Math.cos(w),c*(r*Math.cos(w)+s*Math.sin(w))]}),el=poligon(E,B.X,B.Y,'fill="var(--gold)" fill-opacity=".3" stroke="var(--contrast)" stroke-dasharray="5 4"'),jep=v=>Math.max(-4,Math.min(4,v))
    let d=`M${B.X(-3).toFixed(1)} ${B.Y(3).toFixed(1)}`;P.slice(0,i).forEach(([p,q])=>d+=`H${B.X(jep(p)).toFixed(1)}V${B.Y(jep(q)).toFixed(1)}`)
    const Z=P.slice(l?100:0),mx=rata(Z.map(p=>p[0])),my=rata(Z.map(p=>p[1])),kor=sum(Z.map(p=>(p[0]-mx)*(p[1]-my)))/Math.sqrt(sum(Z.map(p=>(p[0]-mx)**2))*sum(Z.map(p=>(p[1]-my)**2))),luar=P.filter(p=>Math.abs(p[0])>4||Math.abs(p[1])>4).length,akhir=P[i-1]
    return [hint(l?`Undian ke-${ke}. Gambar ini selalu memakai semua 2.000 putaran. Setiap titik hasil satu putaran. Elips memuat 95% massa sebaran target.${luar?` ${luar} titik di luar gambar.`:''}`:`Undian ke-${ke}. Titik kosong: awal. Garis: ${i} putaran pertama. Titik kuning: posisi terakhir. Elips memuat 95% massa sebaran target.${P.slice(0,i).some(p=>Math.abs(p[0])>4||Math.abs(p[1])>4)?' Sebagian jalur keluar dari gambar dan dipotong di tepi ±4.':''}`)+svg(312,300,el+(l?P.filter(p=>Math.abs(p[0])<=4&&Math.abs(p[1])<=4).map(([p,q])=>bulat(B.X(p),B.Y(q),1.6,'fill="var(--accent)" fill-opacity=".5"')).join(''):`<path d="${d}" fill="none" stroke="var(--accent)" stroke-width="1.6"/>`+bulat(B.X(-3),B.Y(3),4.5,'fill="#fff" stroke="var(--accent)" stroke-width="2"'))+B.sumbu+(l?'':tanda(B.X(jep(akhir[0])),B.Y(jep(akhir[1])))),l?`Dua ribu titik dari rantai Gibbs dengan korelasi ${number(r,2)}.`:`Jalur ${i} putaran. Posisi terakhir ${koor(akhir[0])} dan ${koor(akhir[1])}.`)+metrics(l?['Korelasi titik',bulatkan(kor),'dari 1.900 putaran terakhir']:['Posisi (x, y)',`${koor(akhir[0])} dan ${koor(akhir[1])}`,`setelah ${i} putaran`],['Korelasi target',number(r,2),`x berurutan, jangka panjang: ${number(r*r,4)}`]),
      (l?'Seratus putaran awal tidak ikut dihitung dalam korelasi, untuk mengurangi pengaruh titik awal yang jauh. ':'')+(r===0?'Kalau x dan y bebas, setiap putaran adalah pasangan baru yang tidak bergantung pada yang lama.':`Undian x memakai rata-rata ${number(r,2)} kali y dan simpangan baku ${kata(s,3)}. Undian y memakai x dengan cara yang sama.`)]
  }]
})
// Baris ringkas di atas pengatur ditulis learn.js sebagai "nama = nilai". Kalau nilainya hampiran atau batas, tanda samanya dibuang.
const rapikanStatus=new MutationObserver(M=>{for(const e of new Set(M.map(m=>m.target.nodeType===1?m.target:m.target.parentElement))){if(!e?.classList.contains('peek'))continue;const a=e.textContent,b=a.replace(/ = ([≈<>])/g,' $1');if(a!==b)e.textContent=b}})
if($('main'))rapikanStatus.observe($('main'),{childList:true,subtree:true})
init()
