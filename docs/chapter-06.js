'use strict'
// Alat gambar dan angka yang dipakai semua kegiatan Bab 6.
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
// Sampul Bab 6: catatan bus selama 5 hari. Satu tombol mengganti catatan lengkap dengan jumlahnya saja, lalu memperlihatkan semua catatan yang berjumlah sama.
labs.catatan=root=>{
  root.innerHTML='<div class="kicker">Catatan bus, Senin sampai Jumat</div><div class="layar"></div><div class="ket" role="status" aria-atomic="true"></div><div class="btns"><button type="button" class="go"></button><button type="button">Mulai lagi</button></div>'
  const HARI5=['Senin','Selasa','Rabu','Kamis','Jumat'],M=[[0,1,0,1,0],[1,0,0,0,1],[0,0,0,0,0]],[maju,ulang]=$$('button',root);let w,ringkas
  const semua=t=>seq(32,i=>seq(5,j=>i>>(4-j)&1)).filter(a=>sum(a)===t),sel=(x,y,s,on,g=1.2)=>kotak(x,y,s,s,`rx="${s/6}" fill="${on?'var(--gold)':'#fff'}" stroke="${on?'var(--contrast)':'var(--edge)'}" stroke-width="${on?g+.8:g}"`)
  const nama=x=>daftar(HARI5.filter((_,i)=>x[i]))
  function show(){
    const x=M[w],t=sum(x),K=semua(t),n=K.length
    let isi
    if(!ringkas)isi=x.map((v,i)=>{const X=4+60*i;return teks(X+27,70,HARI5[i],tengah+' font-size="14"')+sel(X,82,54,v)+teks(X+27,119,v,tengah+` font-size="26" font-weight="${v?700:500}"`)+teks(X+27,158,v?'terlambat':'tepat',tengah+' font-size="13"')}).join('')+teks(153,206,'1 = terlambat, 0 = tepat waktu',tengah+' font-size="13" class="q"')
    else{
      const dua=n>5,b=dua?Math.ceil(n/2):n,X0=dua?[12,166]:[89],Y0=92+(5-b)*14
      isi=kotak(63,6,180,40,'rx="8" fill="var(--selected)" stroke="var(--accent)"')+teks(153,32,`${t} hari terlambat`,tengah+' font-size="17" font-weight="700"')+teks(153,70,n>1?`${n} catatan yang cocok dengan angka ${t}`:`Hanya 1 catatan yang cocok dengan angka ${t}`,tengah+' font-size="13"')+K.map((a,i)=>a.map((v,j)=>sel(X0[dua?Math.floor(i/b):0]+26*j,Y0+28*(i%b),22,v,1)+teks(X0[dua?Math.floor(i/b):0]+26*j+11,Y0+28*(i%b)+16,v,tengah+' font-size="13"')).join('')).join('')
    }
    $('.layar',root).innerHTML=svg(306,236,isi,ringkas?`Yang disimpan hanya angka ${t}. Catatan yang cocok: ${K.map(a=>t?nama(a):'tidak ada hari terlambat').join('; ')}.`:`Catatan minggu ke-${w+1}: ${HARI5.map((h,i)=>h+(x[i]?' terlambat':' tepat waktu')).join(', ')}.`)
    const ket=(b,s,u,tutup)=>`<div class="tally3"${tutup?' aria-hidden="true"':''}><b>${b}</b><small>${s}</small><small>${u}</small></div>`
    const A=i=>ket(`Minggu ke-${i+1}`,sum(M[i])?`Terlambat pada hari ${nama(M[i])}.`:'Tidak pernah terlambat.','Catatan lengkap: kamu tahu apa yang terjadi setiap hari.',i!==w||ringkas)
    const R=i=>{const t=sum(M[i]),n=semua(t).length;return ket(`Tersimpan: ${t}`,n>1?`Hari apa? Tidak tahu lagi, ada ${n} kemungkinan.`:'Hari apa? Masih tahu, hanya ada 1 kemungkinan.',i===1?'Angkanya sama dengan minggu ke-1, padahal harinya lain.':`Berapa kali? Masih tahu, ${t} dari 5 hari.`,i!==w||!ringkas)}
    // Salinan tersembunyi menahan tinggi keterangan, supaya tombolnya tidak bergeser.
    $('.ket',root).innerHTML='<div class="tumpuk">'+seq(3,A).join('')+seq(3,R).join('')+'</div>'
    const akhir=w===2&&ringkas
    maju.disabled=akhir;maju.textContent=akhir?'Sudah 3 minggu':ringkas?`Buka minggu ke-${w+2}`:'Simpan jumlahnya saja';ulang.disabled=!w&&!ringkas
  }
  const mulai=()=>{w=0;ringkas=false;show()}
  maju.onclick=()=>{if(ringkas){w++;ringkas=false}else ringkas=true;show();if(maju.disabled)ulang.focus()}
  ulang.onclick=()=>{mulai();maju.focus()}
  mulai()
}
// §6.1 Ringkasan data. Delapan catatan tiga lemparan, dari 000 sampai 111.
const DELAPAN=[0,1,2,3,4,5,6,7].map(i=>[i>>2&1,i>>1&1,i&1]),URUT8=[0,4,2,1,6,5,3,7]
const LAPOR=[
  ['Jumlah bola masuk',x=>sum(x),t=>String(t)],
  ['Hasil lemparan pertama',x=>x[0],t=>t?'masuk':'gagal'],
  ['Pernah masuk atau tidak',x=>Math.max(...x),t=>t?'pernah':'tidak'],
  ['Semua hasil berurutan',x=>x.join(''),t=>t],
  ['Tidak melaporkan apa-apa',()=>0,()=>'kosong']
]
const TANYA=[
  ['Berapa yang masuk?',x=>String(sum(x))],
  ['Apakah lemparan pertama masuk?',x=>x[0]?'ya':'tidak'],
  ['Apakah semuanya masuk?',x=>sum(x)===3?'ya':'tidak'],
  ['Lebih banyak masuk daripada gagal?',x=>sum(x)>1?'ya':'tidak']
]
const amplop=s=>{const m=new Map;for(const i of URUT8){const t=LAPOR[s][1](DELAPAN[i]);if(!m.has(t))m.set(t,[]);m.get(t).push(i)}return [...m]}
// Letak bingkai setiap amplop: empat kartu per baris, tinggi bingkai mengikuti banyaknya baris kartu.
const susunAmplop=(K,tinggi,sisa)=>{let y=26;const P=K.map(([,a])=>{const h=tinggi*Math.ceil(a.length/4)+sisa,r=[y,h];y+=h+6;return r});return {P,H:y}}
const kartu3=(x,y,i,on,w=34)=>kotak(x,y,w,26,`rx="5" fill="${on?'var(--gold)':'#fff'}" stroke="${on?'var(--contrast)':'var(--edge)'}"`)+teks(x+w/2,y+18,DELAPAN[i].join(''),tengah+` font-size="14"${on?' font-weight="700"':''}`)
define('kelompokLab','6.1',0,'catatan-yang-sama','Laporan yang sama','Pilih laporannya, lalu pilih catatan yang terjadi.',[
  [{s:0,x:5},'Catatan 101, laporannya 2','Dua bola masuk, jadi laporannya 2. Ada tiga catatan yang memberi laporan itu. Dari angka 2 saja kamu tidak tahu mana yang terjadi.','Ganti catatannya'],
  [{s:0,x:6},'Catatan 110, laporannya tetap 2','Urutannya lain, tetapi jumlahnya sama. Orang yang hanya menerima laporan tidak melihat perubahan apa pun.','Laporkan hasil pertama saja'],
  [{s:1,x:6},'Laporan: hasil lemparan pertama','Sekarang kelompoknya berisi empat catatan, dengan jumlah bola masuk dari 1 sampai 3. Yang dibuang berbeda dari sebelumnya. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('s','Yang dilaporkan',LAPOR.map(a=>a[0]),0)+choose('x','Catatan yang terjadi',URUT8.map(i=>[i,DELAPAN[i].join('')]),5),({s,x})=>{
  const K=amplop(s),t=LAPOR[s][1](DELAPAN[x]),tulis=LAPOR[s][2],A=susunAmplop(K,31,7),n=K.find(a=>a[0]===t)[1].length,lain=K.find(a=>a[0]===t)[1].filter(i=>i!==x).map(i=>DELAPAN[i].join(''))
  const baris=K.map(([v,a],i)=>{const on=v===t,[y,h]=A.P[i];return kotak(4,y,304,h,`rx="7" fill="${on?'var(--selected)':'#fff'}" stroke="${on?'var(--accent)':'var(--line)'}"`)+teks(12,y+h/2+5,tulis(v),`font-size="14"${on?' font-weight="700"':''}`)+a.map((j,k)=>kartu3(98+50*(k%4),y+6+31*Math.floor(k/4),j,j===x,42)).join('')}).join('')
  return [hint('Setiap bingkai adalah satu kelompok. Kiri: laporannya. Kanan: semua catatan yang memberi laporan itu. Kuning: catatan yang terjadi.')+svg(312,A.H,teks(12,16,'laporan','font-size="13" class="q"')+teks(98,16,'catatan','font-size="13" class="q"')+baris,`${K.length} kelompok. ${K.map(([v,a])=>`Laporan ${tulis(v)}: ${a.map(i=>DELAPAN[i].join('')).join(', ')}`).join('. ')}. Catatan yang terjadi ${DELAPAN[x].join('')}.`)+metrics(['Laporannya',tulis(t),LAPOR[s][0].toLowerCase()],['Catatan yang cocok',n,`dari 8 catatan`]),
    n===1?'Hanya satu catatan yang cocok, jadi dalam kasus ini tidak ada yang hilang.':s===4?'Semua catatan masuk ke satu kelompok. Laporan seperti ini tidak memberi tahu apa-apa.':`Laporan ini tidak bisa membedakan ${DELAPAN[x].join('')} dari ${daftar(lain)}.`]
}])

define('jawabLab','6.1',0,'cocokkan-pertanyaan','Cocokkan pertanyaan','Pilih laporan dan pertanyaannya.',[
  [{s:0,q:0},'Jumlah menjawab “berapa yang masuk?”','Di setiap amplop, semua kartu memberi jawaban yang sama. Jadi labelnya saja sudah cukup untuk menjawab.','Tanyakan lemparan pertama'],
  [{s:0,q:1},'Jumlah belum tentu menjawab “apakah yang pertama masuk?”','Di amplop 1, kartu 100 menjawab ya dan kartu 010 menjawab tidak. Jumlah keduanya sama-sama 1, jadi kamu belum tahu. Untuk jumlah 0 dan 3 jawabannya pasti: tidak ada yang masuk, atau semuanya masuk.','Ganti laporannya'],
  [{s:1,q:1},'Hasil pertama menjawab pertanyaan itu','Sekarang setiap amplop sepakat. Tetapi laporan ini tidak bisa lagi menjawab berapa yang masuk. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('s','Yang dilaporkan',LAPOR.map(a=>a[0]),0)+pick('q','Pertanyaannya',TANYA.map(a=>a[0]),0),({s,q})=>{
  const K=amplop(s),f=TANYA[q][1],tulis=LAPOR[s][2],campur=([,a])=>new Set(a.map(i=>f(DELAPAN[i]))).size>1,c=K.filter(campur),A=susunAmplop(K,42,3)
  const baris=K.map((g,i)=>{const [v,a]=g,b=campur(g),[y,h]=A.P[i];return kotak(4,y,304,h,`rx="7" fill="#fff" stroke="${b?'var(--contrast)':'var(--line)'}" stroke-width="${b?2:1}"`)+teks(12,y+h/2+5,tulis(v),'font-size="14" font-weight="700"')+a.map((j,k)=>{const X=120+50*(k%4),Y=y+17+42*Math.floor(k/4);return teks(X,Y,DELAPAN[j].join(''),tengah+' font-size="13"')+teks(X,Y+18,f(DELAPAN[j]),tengah+' font-size="13" font-weight="700"')}).join('')}).join('')
  const beda=c.length?(([v,a])=>[v,a[0],a.find(i=>f(DELAPAN[i])!==f(DELAPAN[a[0]]))])(c[0]):null
  return [hint(`Setiap bingkai satu amplop. Angka atas: catatannya. Tebal di bawahnya: jawaban untuk catatan itu.${c.length?' Bingkai cokelat: jawabannya tidak seragam.':''}`)+svg(312,A.H,teks(12,16,'laporan','font-size="13" class="q"')+teks(102,16,'catatan dan jawabannya','font-size="13" class="q"')+baris,`Pertanyaan: ${TANYA[q][0]} ${K.map(([v,a])=>`Amplop ${tulis(v)}: ${a.map(i=>DELAPAN[i].join('')+' '+f(DELAPAN[i])).join(', ')}`).join('. ')}.`)+metrics(['Amplop yang seragam',`${K.length-c.length} dari ${K.length}`,LAPOR[s][0].toLowerCase()],['Bisa dijawab?',c.length?'Tidak selalu':'Ya','dari laporannya saja']),
    beda?`Kartu ${DELAPAN[beda[1]].join('')} dan ${DELAPAN[beda[2]].join('')} ada di amplop yang sama, tetapi jawabannya ${f(DELAPAN[beda[1]])} dan ${f(DELAPAN[beda[2]])}.${K.length>c.length?' Untuk amplop lain yang seragam, pertanyaannya masih bisa dijawab.':''}`:s===3?'Laporan ini sama dengan data aslinya, jadi semua pertanyaan tentang data bisa dijawab. Kekurangannya, tidak ada yang diringkas.':'Semua kartu di setiap amplop sepakat. Jadi jawabannya bisa ditulis langsung di label amplop.']
}])

const RINGKAS2=[['Rata-rata',(a,b)=>(a+b)/2],['Nilai terbesar',Math.max],['Selisih terbesar dan terkecil',(a,b)=>Math.abs(a-b)]]
define('garisLab','6.1',0,'bentuk-kelompok','Dua pengukuran','Pilih laporannya, lalu pindahkan titiknya.',[
  [{s:0,a:4,b:6},'Laporan: rata-rata','Pengukurannya 4 dan 6, jadi rata-ratanya 5. Semua titik di garis miring itu juga punya rata-rata 5.','Pindah ke titik lain di garis itu'],
  [{s:0,a:2,b:8},'Pengukuran 2 dan 8','Laporannya tetap 5, walaupun kedua pengukuran ini jauh lebih berbeda satu sama lain.','Laporkan selisihnya'],
  [{s:2,a:2,b:8},'Laporan: selisih terbesar dan terkecil','Sekarang kelompoknya dua garis sejajar. Yang hilang adalah letaknya: 2 dan 8 tidak bisa dibedakan dari 1 dan 7. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('s','Yang dilaporkan',RINGKAS2.map(r=>r[0]),0)+range('a','Pengukuran pertama x₁',0,10,4)+range('b','Pengukuran kedua x₂',0,10,6),({s,a,b})=>{
  const t=RINGKAS2[s][1](a,b),B=datar(0,10,0,10,{tx:[0,2,4,6,8,10],ty:[0,2,4,6,8,10],lx:'pengukuran pertama',ly:'pengukuran kedua',h:276,kiri:34,ujung:270,kisi:true}),{X,Y}=B,o='stroke="var(--accent)" stroke-width="3.5"',G=(x1,y1,x2,y2)=>garis(X(x1),Y(y1),X(x2),Y(y2),o)
  const j=2*t,bentuk=s===0?(j===0||j===20?titik(X(t),Y(t),true):G(Math.max(0,j-10),Math.min(10,j),Math.min(10,j),Math.max(0,j-10))):s===1?(t===0?titik(X(0),Y(0),true):G(0,t,t,t)+G(t,t,t,0)):t===0?G(0,0,10,10):t===10?titik(X(0),Y(10),true)+titik(X(10),Y(0),true):G(0,t,10-t,10)+G(t,0,10,10-t)
  const contoh=s===0?(j===0||j===20?null:a===Math.min(10,j)?[Math.max(0,j-10),Math.min(10,j)]:[Math.min(10,j),Math.max(0,j-10)]):s===1?(t===0?null:a===t&&b===0?[0,t]:[t,0]):t===10?[b,a]:a===t&&b===0||a===0&&b===t?[a+10-t,b+10-t]:a>b?[t,0]:[0,t]
  const tt=number(t,2),rupa=s===0?(j===0||j===20?'satu titik':'satu garis miring'):s===1?(t===0?'satu titik':'dua ruas garis yang membentuk siku'):t===0?'satu garis':t===10?'dua titik di sudut':'dua garis sejajar'
  return [hint((rupa==='satu titik'?'Di sudut ini hanya ada satu pasangan dari 0 sampai 10 dengan laporan itu, yaitu titik kuningnya sendiri.':`Ungu: semua pasangan dari 0 sampai 10 dengan laporan yang sama. Di sini bentuknya ${rupa}. Kuning: pasangan yang terjadi.`)+(rupa.includes('garis')?' Pengukuran berkoma juga ada di garisnya.':''))+svg(312,276,B.kisi+bentuk+B.sumbu+tanda(X(a),Y(b)),`Titik kuning (${a}, ${b}). ${RINGKAS2[s][0]} ${tt}. Pasangan dengan laporan yang sama berupa ${rupa}.`)+metrics([RINGKAS2[s][0],tt,s===0?`(${a} + ${b}) ÷ 2`:s===1?`dari ${a} dan ${b}`:`${Math.max(a,b)} − ${Math.min(a,b)}`],['Laporan yang sama',contoh?`${contoh[0]} dan ${contoh[1]}`:'tidak ada lagi',contoh?'contoh pasangan lain':'di antara 0 sampai 10']),
    !contoh?`Di antara 0 sampai 10, ${RINGKAS2[s][0].toLowerCase()} ${tt} hanya bisa berasal dari ${a} dan ${b}. Dalam kasus ini tidak ada yang hilang.`:s===0?'Rata-rata tidak memberi tahu seberapa jauh kedua pengukuran itu berbeda.':s===1?'Nilai terbesar tidak memberi tahu pengukuran mana yang lebih kecil, atau seberapa kecil.':t===0?'Kedua pengukuran pasti sama, tetapi selisih 0 tidak memberi tahu berapa nilainya.':t===10?'Di antara 0 sampai 10, selisih 10 hanya bisa berasal dari 0 dan 10. Jadi kedua nilainya diketahui. Yang tidak diketahui hanya mana yang diukur lebih dulu.':'Selisih tidak memberi tahu letak kedua pengukuran itu, dan tidak memberi tahu mana yang lebih besar.']
}])
// §6.2 Statistik cukup. Catatan tiga lampu memakai DELAPAN dan URUT8 dari §6.1.
const kata3=i=>DELAPAN[i].join(''),peluang3=(i,p)=>{const t=sum(DELAPAN[i]);return p**t*(1-p)**(3-t)}
define('pengamatLab','6.2',0,'dua-pengamat','Dua pengamat','Ubah p dan banyaknya ulangan.',[
  [{p:.6,N:0},'Satu ulangan','Rani mencatat hasil sebenarnya. Dimas hanya menerima jumlahnya, lalu mengundi satu dari semua catatan dengan jumlah itu. Di layar, jumlah kedua catatan sama. Urutannya bisa berbeda.','Ulangi 50 kali'],
  [{p:.6,N:1},'Lima puluh ulangan','Titik putih adalah frekuensi catatan buatan Dimas. Titiknya masih naik turun di sekitar batang, karena ulangannya sedikit.','Ulangi 2.000 kali'],
  [{p:.6,N:2},'Dua ribu ulangan','Titik putih sekarang dekat dengan semua batang. Batangnya dihitung dari model untuk catatan Rani. Tekan “Atur sendiri” untuk mengubah p atau mengundi lagi.']
],()=>{let ke=3;return [range('p','Peluang menyala p',.1,.9,.6,'',.1)+pick('N','Banyaknya ulangan',['1','50','2.000'],0)+undi(),({p,N},act)=>{
  if(act==='undi')ke++
  const n=[1,50,2000][N],u=acak(6201,ke),c=Array(8).fill(0);let sama=0,x=0,y=0
  for(let r=0;r<n;r++){x=0;for(let i=0;i<3;i++)x=2*x+(u()<p?1:0);const t=sum(DELAPAN[x]),K=URUT8.filter(i=>sum(DELAPAN[i])===t);y=K[Math.floor(u()*K.length)];c[y]++;sama+=x===y}
  const P=URUT8.map(i=>peluang3(i,p)),F=URUT8.map(i=>c[i]/n),m=rapih(Math.max(...P,...(N?F:[0]))*1.04),B=bidang(-.6,7.6,m,{ty:[0,m/2,m],h:190,kiri:46}),t=sum(DELAPAN[x])
  const gambar=svg(312,196,B.latar+batang(P,B.X,B.Y,0,()=>UNGU,.72)+B.sumbu+URUT8.map((i,k)=>teks(B.X(k),168,kata3(i),tengah+' font-size="13"')).join('')+(N?F.map((f,k)=>titik(B.X(k),B.Y(f),false,'var(--contrast)',4)).join(''):'')+teks(173,189,'catatan tiga lampu',tengah+' font-size="13" class="q"'),`Peluang delapan catatan untuk p = ${number(p)}: ${URUT8.map((i,k)=>`${kata3(i)} ${number(P[k],3)}`).join(', ')}.${N?` Frekuensi catatan Dimas: ${URUT8.map((i,k)=>`${kata3(i)} ${number(F[k],4)}`).join(', ')}.`:''}`)
  return [hint(`Batang: peluang setiap catatan Rani menurut model.${N?` Titik putih: bagian dari ${number(n)} catatan buatan Dimas.`:''} 1 berarti menyala.`)+gambar+(N?metrics(['Urutannya persis sama',`${number(sama)} dari ${number(n)}`,'catatan Rani dan Dimas'],['Frekuensi 111 buatan Dimas',bulatkan(F[7],4),`peluang 111: ${number(P[7],3)}`]):metrics(['Catatan Rani',kata3(x),`jumlahnya ${t}`],['Catatan Dimas',kata3(y),`dibuat dari jumlah ${t}`])),
    N?`Di ${number(n-sama)} dari ${number(n)} ulangan, urutan buatan Dimas berbeda dari yang asli. Yang sama adalah sebarannya, bukan catatan satu per satu. Angka acaknya tetap sampai kamu menekan “Undi ulang”.`:x===y?t===0||t===3?'Untuk jumlah ini hanya ada satu catatan, jadi Dimas pasti membuat yang sama.':'Kali ini urutannya kebetulan sama. Ulangi, dan kamu akan melihat yang berbeda.':'Jumlahnya sama, urutannya berbeda. Satu ulangan belum menunjukkan apa-apa tentang sebarannya.']
}]})

const RING3=[['Jumlah yang menyala',x=>String(sum(x)),1],['Hasil lampu pertama',x=>String(x[0]),0],['Hasil pertama dan jumlah',x=>`${x[0]} dan ${sum(x)}`,1],['Catatan lengkap',x=>x.join(''),1]]
define('bersyaratLab','6.2',0,'bagian-kartu','Peluang di dalam amplop','Pilih ringkasannya, lalu geser p.',[
  [{s:0,p:.8},'Ringkasan: jumlah yang menyala','Untuk p = 0,8, ketiga catatan di amplop 2 sama-sama berpeluang 1/3. Angka tipis di bawahnya untuk p = 0,5, dan nilainya juga 1/3.','Ganti ke hasil pertama'],
  [{s:1,p:.8},'Ringkasan: hasil lampu pertama','Di amplop 1, catatan 111 berpeluang 0,64 kalau p = 0,8, dan 0,25 kalau p = 0,5. Jadi isi amplopnya masih memberi petunjuk tentang p.','Tambahkan jumlahnya'],
  [{s:2,p:.8},'Ringkasan: hasil pertama dan jumlah','Di setiap kartu, angka tebal dan angka tipisnya sekarang sama. Ringkasan ini cukup, tetapi amplopnya lebih banyak daripada kalau hanya menyimpan jumlah. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('s','Ringkasannya',RING3.map(a=>a[0]),0)+range('p','Peluang menyala p',.1,.9,.8,'',.1),({s,p})=>{
  const m=new Map;for(const i of URUT8){const t=RING3[s][1](DELAPAN[i]);if(!m.has(t))m.set(t,[]);m.get(t).push(i)}
  const K=[...m],A=susunAmplop(K,58,4),bagian=(a,i,q)=>peluang3(i,q)/sum(a.map(j=>peluang3(j,q))),tulis=v=>{const k=[2,3].find(k=>Math.abs(v-1/k)<1e-12&&s!==1);return k?`1/${k}`:number(v,4)}
  const beda=sum(K.map(([,a])=>a.filter(i=>Math.abs(bagian(a,i,p)-bagian(a,i,.5))>1e-12).length))
  const baris=K.map(([v,a],k)=>{const [y,h]=A.P[k],g=a.some(i=>Math.abs(bagian(a,i,p)-bagian(a,i,.5))>1e-12);return kotak(4,y,304,h,`rx="7" fill="#fff" stroke="${g?'var(--contrast)':'var(--line)'}" stroke-width="${g?2:1}"`)+teks(12,y+h/2+5,v,'font-size="14" font-weight="700"')+a.map((i,j)=>{const X=120+50*(j%4),Y=y+17+58*Math.floor(j/4);return teks(X,Y,kata3(i),tengah+' font-size="13"')+teks(X,Y+18,tulis(bagian(a,i,p)),tengah+' font-size="14" font-weight="700"')+teks(X,Y+35,tulis(bagian(a,i,.5)),tengah+' font-size="13" class="q"')}).join('')}).join('')
  const contoh=K[1][1]
  return [hint(`Setiap bingkai satu amplop. Tebal: peluang catatan itu di dalam amplopnya untuk p = ${number(p)}. Tipis di bawahnya: untuk p = 0,5, sebagai pembanding.${beda?' Bingkai cokelat: ada angka yang berbeda.':''}`)+svg(312,A.H,teks(12,16,'ringkasan','font-size="13" class="q"')+teks(102,16,'catatan dan peluangnya','font-size="13" class="q"')+baris,`${RING3[s][0]}. ${K.map(([v,a])=>`Amplop ${v}: ${a.map(i=>`${kata3(i)} ${tulis(bagian(a,i,p))}, pembanding ${tulis(bagian(a,i,.5))}`).join('; ')}`).join('. ')}.`)+metrics(['Angka yang berbeda',`${beda} dari 8`,p===.5?'p sama dengan pembandingnya':'dibanding p = 0,5'],['Ringkasan ini',RING3[s][2]?'Cukup':'Tidak cukup','menurut bukti untuk semua p']),
    p===.5?'Pembandingnya juga p = 0,5, jadi tentu tidak ada yang berbeda. Geser p ke nilai lain.':beda?`Setelah tahu lampu pertama menyala, catatan 111 berpeluang ${number(p*p,2)}. Nilainya p², jadi berubah bersama p. Satu contoh seperti ini sudah membuktikan bahwa ringkasannya tidak cukup.`:`Kesamaan di dua nilai p ini baru contoh. ${s===3?'Di sini setiap amplop hanya berisi satu catatan, jadi peluangnya selalu 1.':'Buktinya: setiap catatan di satu amplop punya jumlah yang sama, jadi faktor yang memuat p juga sama dan tercoret.'}`]
}])

const TAKSI=[[3,7,5],[7,1,7],[2,4,3],[7,2.5,3],[0,7,4]],nomor=a=>a.map(v=>number(v)).join(' lalu ')
define('taksiLab','6.2',0,'taksi','Nomor taksi','Pilih nomor yang terlihat, lalu geser θ.',[
  [{d:0,t:10},'Terlihat nomor 3, 7, 5','Kalau ada 10 taksi, peluang mendapat persis urutan ini 1/1.000. Untuk θ di bawah 7 peluangnya 0, ditandai lingkaran kosong.','Ganti nomornya, yang terbesar tetap 7'],
  [{d:1,t:10},'Terlihat nomor 7, 1, 7','Semua batangnya sama seperti tadi. Nomor selain yang terbesar tidak mengubah petunjuk tentang θ.','Kecilkan θ menjadi 6'],
  [{d:1,t:6},'Kalau hanya ada 6 taksi','Nomor 7 tidak mungkin terlihat, jadi peluangnya tepat 0. Tekan “Atur sendiri” untuk mencoba data lain, termasuk yang tidak sah.']
],()=>[pick('d','Nomor yang terlihat',TAKSI.map(nomor),0)+range('t','Banyaknya taksi θ',1,12,10),({d,t})=>{
  const x=TAKSI[d],M=Math.max(...x),sah=x.every(v=>v>0&&Number.isInteger(v)),f=k=>sah&&k>=M?1/k**3:0,P=seq(12,i=>f(i+1)),m=rapih(sah?P[M-1]*1.04:.003),B=bidang(.3,12.7,m,{tx:[1,2,3,4,5,6,7,8,9,10,11,12],ty:[0,m/2,m],lab:'banyaknya taksi θ',h:200,kiri:52}),maks=t>=M?t===M?`${number(M**3-(M-1)**3)}/${number(t**3)}`:`${number(M**3-(M-1)**3)}/${number(t**3)}`:'0'
  return [hint(`Batang: peluang mendapat persis urutan ${nomor(x)}. ${P[t-1]?'Kuning: θ yang dipilih. Lingkaran kosong: peluangnya tepat 0.':`Lingkaran kosong: peluangnya tepat 0. Yang berbingkai cokelat θ = ${t}, yang dipilih.`}`)+svg(312,200,B.latar+batang(P,B.X,B.Y,1,k=>k===t?EMAS:UNGU,.7)+B.sumbu+P.map((q,i)=>q?'':titik(B.X(i+1),B.Y(0),false,i+1===t?'var(--contrast)':'var(--muted)',i+1===t?5:3.5)).join(''),`Data ${nomor(x)}. ${sah?`Peluangnya 0 untuk θ kurang dari ${M}, lalu 1 dibagi θ pangkat tiga.`:'Data ini tidak sah, jadi peluangnya 0 untuk semua θ.'} Di θ = ${t}: ${P[t-1]?'1/'+number(t**3):'0'}.`)+metrics(['Persis urutan itu',P[t-1]?'1/'+number(t**3):'0',P[t-1]?`1 ÷ ${t}³`:'mustahil'],['Nomor terbesar',number(M),sah?`peluang “nomor terbesar = ${M}”: ${maks}`:'datanya tidak sah']),
    !sah?`Nomor ${number(x.find(v=>!(v>0&&Number.isInteger(v))))} tidak pernah ada, berapa pun θ. Faktor h di rumus menjadi 0. Kalau data seperti ini muncul, model atau catatannya yang harus diperiksa.`:t<M?`θ = ${t} ditolak dengan pasti, karena nomor ${M} sudah terlihat. Ini petunjuk yang hanya datang dari nomor terbesar.`:`Di antara θ yang mungkin, θ = ${M} memberi peluang terbesar untuk data ini. Itu bukan peluang bahwa θ sama dengan ${M}.`]
}])

// Kepadatan gabungan tiga data berpusat 5 + e dan berjarak d, untuk normal dengan rata-rata mu dan simpangan baku s. Ditulis sebagai logaritma.
const lnNormal3=(e,d,mu,s)=>-1.5*Math.log(2*Math.PI*s*s)-(3*(5+e-mu)**2+2*d*d)/(2*s*s)
define('tetapLab','6.2',0,'sampel-sama-rata','Dua sampel','Ubah sampel B, lalu ganti parameternya.',[
  [{u:0,e:0,d:2},'Rata-rata sama, yang dicari μ','Sampel B adalah 3, 5, 7. Rasionya sama untuk μ = 4 dan μ = 6, dan kedua kurva menempel. Jadi untuk μ, kedua sampel memberi petunjuk yang sama.','Sekarang σ yang dicari'],
  [{u:1,e:0,d:2},'Rata-rata sama, yang dicari σ','Rasionya berbeda untuk σ = 1 dan σ = 2. Keduanya kurang dari 1. Kalau σ makin besar, rasionya mendekati 1 dari bawah. Puncak kurva B juga di σ yang lebih besar. Jadi rata-rata saja tidak cukup untuk σ.','Kembali ke μ, geser rata-ratanya'],
  [{u:0,e:.5,d:1},'Rata-rata berbeda','Sampel B adalah 4,5 lalu 5,5 lalu 6,5. Rasionya berubah bersama μ, jadi kedua sampel tidak boleh disatukan. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('u','Parameter yang dicari',['μ, dengan σ = 1','σ, dengan μ = 5'],0)+range('e','Geser rata-rata B',-1,1,0,'',.5)+range('d','Jarak antardata B',.5,2,2,'',.5),({u,e,d})=>{
  const L=(e,d)=>v=>u?lnNormal3(e,d,5,v):lnNormal3(e,d,v,1),a=L(0,1),b=L(e,d),[lo,hi]=u?[.3,3.5]:[3,7],puncak=f=>{let m=-Infinity;for(let i=0;i<=3200;i++)m=Math.max(m,f(lo+(hi-lo)*i/3200));return m},ma=u?a(Math.sqrt(2/3)):a(5),mb=u?b(Math.min(hi,Math.max(lo,Math.sqrt((3*e*e+2*d*d)/3)))):b(5+e),B=bidang(lo,hi,1,{tx:u?[.5,1,1.5,2,2.5,3,3.5]:[3,4,5,6,7],ty:[0,.5,1],lab:u?'simpangan baku σ':'rata-rata μ',h:196,kiri:42}),V=u?[1,2]:[4,6],R=V.map(v=>Math.exp(b(v)-a(v))),sama=Math.abs(R[0]-R[1])<1e-9*R[0],nm=u?'σ':'μ',dB=[5+e-d,5+e,5+e+d]
  return [hint(`Garis tebal: sampel A, ${[4,5,6].join(' lalu ')}. Garis putus-putus: sampel B, ${dB.map(v=>number(v)).join(' lalu ')}. Setiap kurva adalah kepadatan data itu untuk berbagai ${nm}, dibagi puncaknya sendiri supaya bentuknya bisa dibandingkan. Kedua rasio di bawah gambar memakai kepadatan asli, sebelum dibagi puncak.`)+svg(312,196,B.latar+kurva(v=>Math.exp(a(v)-ma),B.X,B.Y,lo,hi,'stroke="var(--accent)" stroke-width="5"',200)+kurva(v=>Math.exp(b(v)-mb),B.X,B.Y,lo,hi,'stroke="var(--contrast)" stroke-width="2.4" stroke-dasharray="6 4"',200)+B.sumbu,`Dua kurva kepadatan sebagai fungsi ${nm}, masing-masing dibagi puncaknya. ${sama?'Keduanya berimpit.':'Bentuk atau letaknya berbeda.'}`)+metrics([`Rasio B ÷ A di ${nm} = ${V[0]}`,(R[0]===1?'':'≈ ')+penting(R[0]),'kepadatan B dibagi kepadatan A'],[`Rasio B ÷ A di ${nm} = ${V[1]}`,(R[1]===1?'':'≈ ')+penting(R[1]),sama?'sama':'berbeda']),
    e===0&&d===1?'Kedua sampel persis sama, jadi rasionya 1.':sama?u?'Rasionya konstan untuk σ.':'Kedua rata-ratanya 5. Beda jarak antardata hanya mengalikan kurva dengan angka tetap. Kalau σ diketahui, beda itu tidak menunjuk μ.':u?`Rasionya berubah bersama σ. ${e===0?'Kedua rata-rata sama, tetapi jarak datanya berbeda.':'Jarak data ke μ = 5 berbeda.'} Kalau μ dan σ sama-sama tidak diketahui, rasio harus konstan di kedua arah. Itu hanya terjadi kalau rata-rata dan ragam sampelnya sama.`:`Rata-rata B ${number(5+e)}, jadi kurvanya berpusat di tempat lain. Jarak antardata tidak bisa memperbaikinya.`]
}])

define('geserLab','6.2',0,'geser-selang','Kedai satu jam','Geser kedatangan pertama dan rentangnya.',[
  [{a:4.2,r:.7},'Kedatangan 4,2 sampai 4,9','Kedai harus sudah buka pada 4,2 dan belum tutup pada 4,9. Jadi θ di antara 3,9 dan 4,2. Semua θ di sana sama cocoknya.','Perlebar rentangnya'],
  [{a:4.2,r:.9},'Rentangnya 0,9 jam','Sekarang θ hanya bisa di antara 4,1 dan 4,2. Rentang yang besar membuat petunjuknya lebih tajam.','Lebarkan sampai 1,1'],
  [{a:4.2,r:1.1},'Rentangnya 1,1 jam','Tidak ada θ yang cocok. Dua pembeli tidak mungkin berselisih lebih dari satu jam di kedai yang buka satu jam. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('a','Kedatangan pertama',3,6,4.2,'',.1)+range('r','Rentang',0,1.3,.7,' jam',.1),({a,r})=>{
  const A=Math.round(10*a),R=Math.round(10*r),b=(A+R)/10,l=(A+R-10)/10,ada=R<10,X=skala(1.8,7.5,10,302),t=(l+a)/2,sempit=R>7,z=a>4.5?22:206
  const sumbu=garis(10,176,302,176,'stroke="var(--ink)"')+[2,3,4,5,6,7].map(v=>garis(X(v),176,X(v),181,'stroke="var(--ink)"')+teks(X(v),196,v,tengah+' font-size="13"')).join('')+teks(156,214,'jam sesudah tengah hari',tengah+' font-size="13" class="q"')
  const data=teks(10,18,R?'kedatangan pertama dan terakhir':'semua kedatangan bersamaan','font-size="13"')+garis(X(a),38,X(b),38,'stroke="var(--contrast)" stroke-width="3"')+[a,b].map(v=>garis(X(v),38,X(v),176,'stroke="var(--contrast)" stroke-width="1" stroke-dasharray="3 4"')+titik(X(v),38,true,'var(--contrast)',6)).join('')
  const sel=ada?teks(10,72,'θ yang mungkin','font-size="13"')+(sempit?garis(X(l),90,X(a),90,'stroke="var(--accent)" stroke-width="9"')+garis(z,90,z+84,90,'stroke="var(--accent)" stroke-width="9"')+titik(z,90,false)+titik(z+84,90,false)+teks(z,110,number(l),tengah+' font-size="13"')+teks(z+84,110,number(a),tengah+' font-size="13"'):garis(X(l),90,X(a),90,'stroke="var(--accent)" stroke-width="9"')+titik(X(l),90,false)+titik(X(a),90,false))+teks(10,124,'contoh jam buka','font-size="13"')+kotak(X(t),134,X(t+1)-X(t),20,UNGU+' rx="4"'):teks(156,112,'tidak ada θ yang cocok',tengah+' font-size="16" font-weight="700"')
  return [hint(`Cokelat: kedatangan pertama dan terakhir. ${ada?'Garis ungu: semua θ yang masih mungkin, tanpa kedua ujungnya.'+(sempit?' Garis itu pendek, jadi digambar lagi di sampingnya dengan ukuran lebih besar, lengkap dengan kedua batasnya.':'')+' Kotak: satu contoh jam buka, dari θ sampai θ + 1, dengan θ di tengah garis itu.':'Kotak jam buka sepanjang 1 jam tidak bisa memuat keduanya.'}`)+svg(312,220,data+sel+sumbu,`Kedatangan dari ${number(a)} sampai ${number(b)}. ${ada?`θ di antara ${number(l)} dan ${number(a)}.`:'Tidak ada θ yang cocok.'}`)+metrics(['θ yang mungkin',ada?`${number(l)} &lt; θ &lt; ${number(a)}`:'tidak ada',ada?`${number(b)} − 1 &lt; θ &lt; ${number(a)}`:`rentang ${number(r)}, tidak kurang dari 1`],['Panjang selangnya',ada?number((10-R)/10):'0',ada?`1 − ${number(r)}`:'']),
    !ada?`${R===10?'Rentang tepat 1 juga tidak cocok, karena ujung selangnya tidak ikut. ':''}Kepadatannya 0 untuk semua θ. Data seperti ini tidak boleh ikut dibandingkan dengan kriteria rasio.`:R===0?'Dengan rentang 0 petunjuknya paling longgar: selangnya sepanjang 1 jam. Menurut model, dua pembeli atau lebih datang pada saat yang persis sama dengan peluang 0. Rumus kepadatannya tetap bisa dihitung di sana.':`Kedatangan lain di antara keduanya tidak mengubah selang ini. Yang harus disimpan hanya dua angka: pertama dan terakhir, atau rentang dan titik tengahnya, ${number((2*A+R)/20,2)}.`]
}])

define('rentangLab','6.2',0,'geser-semua','Yang bergeser dan yang tetap','Geser θ.',[
  [{t:1,n:5},'Kedai buka pada θ = 1','Lima pembeli. Kedatangan pertama biasanya tidak lama setelah kedai buka. Rentangnya paling sering di sekitar 0,75 jam, dan selalu kurang dari 1.','Mundurkan jam bukanya'],
  [{t:3,n:5},'Kedai buka pada θ = 3','Sebaran kedatangan pertama ikut bergeser 2 jam. Sebaran rentangnya tidak berubah sama sekali.','Ganti banyaknya pembeli'],
  [{t:3,n:2},'Hanya dua pembeli','Sebaran rentangnya berubah, karena n berubah. Ancillary berarti tidak bergantung pada θ. Ia boleh bergantung pada n yang diketahui. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('t','Waktu buka θ',0,4,1,'',.5)+range('n','Banyaknya pembeli n',2,10,5),({t,n})=>{
  const A=bidang(0,5,n,{tx:[0,1,2,3,4,5],ty:[0,n],lab:'kedatangan pertama, jam',h:160,kiri:40}),f=x=>n*(1-(x-t))**(n-1),g=r=>n*(n-1)*r**(n-2)*(1-r),pr=n===2?0:(n-2)/(n-1),m=rapih(g(pr)*1.03),C=bidang(0,1,m,{tx:[0,.25,.5,.75,1],ty:[0,m],lab:'rentang, jam',h:160,kiri:40})
  return [hint(`Atas: kepadatan kedatangan pertama. Kotak pucat: jam buka, dari ${number(t)} sampai ${number(t+1)}. Bawah: kepadatan rentang. Garis putus-putus: rata-ratanya.`)+'<div class="berdampingan">'+svg(312,160,kotak(A.X(t),A.Y(n),A.X(1)-A.X(0),A.Y(0)-A.Y(n),'fill="var(--selected)"')+A.latar+garis(A.X(t),A.Y(0),A.X(t),A.Y(n),'stroke="var(--accent)" stroke-width="1.5"')+kurva(f,A.X,A.Y,t,t+1)+A.sumbu+putus(A.X(t+1/(n+1)),10,A.Y(0)),`Kepadatan kedatangan pertama dari ${number(t)} sampai ${number(t+1)}, tertinggi di ${number(t)}.`)+svg(312,160,C.latar+kurva(g,C.X,C.Y,0,1)+C.sumbu+putus(C.X((n-1)/(n+1)),10,C.Y(0)),`Kepadatan rentang, beta(${n-1}, 2). Tidak bergantung pada θ.`)+'</div>'+metrics(['Rata-rata kedatangan pertama',bulatkan(t+1/(n+1),3),`${number(t)} + 1/${n+1}`],['Rata-rata rentang',pecahan(n-1,n+1),`sama untuk semua θ`]),
    `Rentangnya berdistribusi beta(${n-1}, 2), berapa pun θ. Melihat rentang saja tidak memberi tahu kapan kedai buka.`]
}])

const TENGAH9=[9.5,10,10.5]
define('sembilanLab','6.2',0,'dua-titik','Kapan rentang membantu','Pilih titik tengah dan rentangnya.',[
  [{m:1,r:0},'Hanya tahu titik tengahnya 10','Ada tiga θ yang cocok, 8, 9, dan 10. Untuk θ = 9 ada tiga pasangan yang cocok. Untuk 8 dan 10 masing-masing satu.','Beri tahu rentangnya 2'],
  [{m:1,r:3},'Titik tengah 10, rentang 2','Pasangannya pasti 9 dan 11. Keduanya berjarak 2, jadi yang satu θ dan yang lain θ + 2. Hanya θ = 9 yang tersisa.','Bagaimana kalau rentangnya 0?'],
  [{m:1,r:1},'Titik tengah 10, rentang 0','Kedua pengukuran 10. Ketiga θ kembali mungkin, masing-masing dengan satu pasangan. Petunjuknya paling kabur. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('m','Titik tengah M',TENGAH9.map(v=>number(v)),1)+pick('r','Rentang R',['Belum diketahui','0','1','2'],0),({m:im,r:ir})=>{
  const m=TENGAH9[im],r=ir-1,T=[7,8,9,10,11],D=T.map(t=>[t,seq(9,k=>[t+Math.floor(k/3),t+k%3]).filter(([a,b])=>(a+b)/2===m&&(r<0||Math.abs(a-b)===r))]),ok=D.filter(d=>d[1].length),PR=['3/9','4/9','2/9']
  const baris=D.map(([t,P],i)=>{const y=26+34*i,on=P.length;return kotak(4,y,304,30,`rx="7" fill="${on?'var(--selected)':'#fff'}" stroke="${on?'var(--accent)':'var(--line)'}"`)+teks(16,y+20,`θ = ${t}`,`font-size="14"${on?' font-weight="700"':''}`)+teks(74,y+20,on?P.map(([a,b])=>`(${a}, ${b})`).join(' '):'tidak ada yang cocok',`font-size="13"${on?'':' class="q"'}`)+teks(298,y+20,`${P.length}/9`,kanan+` font-size="14"${on?' font-weight="700"':''}`)}).join('')
  return [hint('Setiap baris satu nilai θ. Tengah: pasangan pengukuran yang cocok dengan yang kamu ketahui. Kanan: peluangnya kalau θ sebesar itu.')+svg(312,200,teks(74,16,'pasangan yang cocok','font-size="13" class="q"')+teks(298,16,'peluang',kanan+' font-size="13" class="q"')+baris,`Titik tengah ${number(m)}${r<0?'':`, rentang ${r}`}. ${D.map(([t,P])=>`θ = ${t}: ${P.length} dari 9`).join(', ')}.`)+metrics(['θ yang cocok',ok.length?ok.map(d=>d[0]).join(', '):'tidak ada',ok.length?`${ok.length} calon`:'datanya mustahil'],['Peluang rentang itu',r<0?'—':PR[r],r<0?'rentang belum diketahui':'sebelum melihat titik tengah']),
    !ok.length?Number.isInteger(m)?'Titik tengah bulat tidak mungkin punya rentang 1. Dua bilangan bulat yang berselisih 1 selalu punya titik tengah setengah bulat.':'Titik tengah setengah bulat hanya mungkin dari dua bilangan berurutan, jadi rentangnya pasti 1.':!Number.isInteger(m)?'Untuk titik tengah setengah bulat, rentangnya pasti 1. Jadi memberi tahu rentangnya tidak menambah apa-apa di sini.':r===2?'Rentang 2 sendirian tidak menunjuk θ mana pun. Bersama titik tengah, ia menentukan θ dengan pasti.':r===0?`Untuk setiap θ yang cocok, peluang mengamati pasangan (${m}, ${m}) adalah 1/9.`:'Peluang di kolom kanan bukan peluang θ. Itu peluang mendapat titik tengah ini kalau θ sebesar itu.']
}])

define('poinLab','6.2',0,'poin-nol','Poin nol','Ubah ketiga poinnya.',[
  [{a:1,b:-1,c:1},'Poin 1, −1, 1','Rata-ratanya 0 untuk p = 0,5 saja. Untuk p lain rata-ratanya positif. Jadi permainan ini tidak adil untuk semua p.','Coba poin lain'],
  [{a:3,b:-5,c:3},'Poin 3, −5, 3','Sekarang ada dua p yang adil, 0,25 dan 0,75. Untuk dua lampu, dua adalah yang terbanyak, kecuali semua poinnya nol.','Buat semua poin nol'],
  [{a:0,b:0,c:0},'Poin 0, 0, 0','Rata-ratanya 0 untuk semua p. Tidak ada pilihan lain yang bisa begitu. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('a','Poin kalau T = 0',-6,6,1)+range('b','Poin kalau T = 1',-6,6,-1)+range('c','Poin kalau T = 2',-6,6,1),({a,b,c})=>{
  const f=p=>a*(1-p)**2+2*b*p*(1-p)+c*p*p,nolSemua=!a&&!b&&!c,m=Math.max(1,Math.abs(a),Math.abs(b),Math.abs(c)),B=bidang(0,1,m,{tx:[0,.25,.5,.75,1],ty:[-m,0,m],lab:'peluang menyala p',h:210,kiri:40,min:-m})
  // Akar bentuk kuadrat A p² + Q p + a di antara 0 dan 1, tanpa ujungnya.
  const A=a-2*b+c,Q=2*(b-a),d=Q*Q-4*A*a,akar=(nolSemua?[]:A===0?(Q===0?[]:[-a/Q]):d<0?[]:d===0?[-Q/(2*A)]:[(-Q-Math.sqrt(d))/(2*A),(-Q+Math.sqrt(d))/(2*A)]).filter(p=>p>1e-12&&p<1-1e-12).sort((x,y)=>x-y),v=f(.9)
  return [hint(`Kurva: rata-rata poin untuk setiap p. ${akar.length?'Titik kuning: p yang membuat permainannya adil. ':''}Ujung 0 dan 1 tidak ikut, karena p di antaranya.`)+svg(312,210,B.latar+B.sumbu+kurva(f,B.X,B.Y,0,1)+titik(B.X(0),B.Y(a),false)+titik(B.X(1),B.Y(c),false)+akar.map(p=>tanda(B.X(p),B.Y(0))).join(''),`Rata-rata poin sebagai fungsi p untuk poin ${number(a)}, ${number(b)}, ${number(c)}. ${nolSemua?'Nol di semua p.':akar.length?`Nol di p = ${akar.map(p=>kata(p,3)).join(' dan ')}.`:'Tidak pernah nol.'}`)+metrics(['p yang adil',nolSemua?'semua p':akar.length?akar.map(p=>bulatkan(p,3)).join(' dan '):'tidak ada','di antara 0 dan 1'],['Rata-rata di p = 0,9',number(nol(v),4),`0,01 × ${a<0?`(${number(a)})`:a} + 0,18 × ${b<0?`(${number(b)})`:b} + 0,81 × ${c<0?`(${number(c)})`:c}`]),
    nolSemua?'Ini satu-satunya poin yang adil untuk semua p di antara 0 dan 1. Karena itu T lengkap.':akar.length===2?'Kalau p hanya boleh bernilai salah satu dari dua titik kuning itu, permainan ini selalu adil walaupun poinnya tidak nol. Keluarga sekecil itu tidak lengkap.':akar.length?'Adil untuk satu p belum cukup. Syaratnya harus berlaku untuk semua p.':'Permainan ini tidak adil untuk p mana pun.']
}])

define('basuLab','6.2',0,'undi-bagian','Bagian dan total','Ubah n dan θ, atau undi lagi.',[
  [{y:0,n:5,t:2},'Bagian lampu nomor 5','Kelima lampu diberi nomor sebelum dinyalakan. Kita ikuti nomor 5, entah padamnya lebih dulu atau belakangan. Setiap titik satu kelompok 5 lampu. Titiknya menyebar dengan pola yang sama di kiri dan kanan. Bagian rata-rata untuk total kecil dan total besar hampir sama, dekat 1/5.','Ganti θ menjadi 6'],
  [{y:0,n:5,t:6},'Rata-rata umur menjadi 6','Undian dasarnya sama seperti tadi. Semua umur dikalikan 3, jadi totalnya juga, dan skala sumbu mendatarnya ikut berubah. Bagian lampu nomor 5 tidak berubah sama sekali.','Lihat umurnya, bukan bagiannya'],
  [{y:1,n:5,t:6},'Umur lampu nomor 5','Sekarang ada pola. Di kelompok dengan total besar, lampu nomor 5 cenderung lebih awet. Jadi umur dan total tidak bebas. Tekan “Atur sendiri” untuk mencoba.']
],()=>{let ke=1;return [pick('y','Yang digambar',['Bagian lampu nomor n','Umur lampu nomor n'],0)+range('n','Banyaknya lampu n',2,10,5)+range('t','Rata-rata umur θ',1,10,2,' bulan')+undi('Undi 300 kelompok lagi'),({y,n,t},act)=>{
  if(act==='undi')ke++
  const u=acak(6208,ke),G=seq(300,()=>seq(10,()=>-Math.log(u()))),D=G.map(g=>{const a=g.slice(0,n),s=sum(a);return [t*s,y?t*a[n-1]:a[n-1]/s]}).sort((p,q)=>p[0]-q[0]),mx=rapih(t*(n+3.6*Math.sqrt(n))),my=y?rapih(5.2*t):1,B=datar(0,mx,0,my,{tx:[0,mx/2,mx],ty:[0,my/2,my],lx:'total umur, bulan',ly:y?`umur lampu nomor ${n}, bulan`:`bagian lampu nomor ${n}`,h:250,kiri:44}),luar=D.filter(p=>p[0]>mx||p[1]>my).length,k=D.slice(0,150),b=D.slice(150),mk=rata(k.map(p=>p[1])),mb=rata(b.map(p=>p[1])),batas=Math.min(mx,(D[149][0]+D[150][0])/2)
  return [hint(`300 titik hasil undian. Angka acaknya tetap sampai tombol undi ditekan. Garis tegak membagi 150 total terkecil dan 150 total terbesar. Garis mendatar: rata-rata di setiap belahan.${luar?` ${luar} titik ada di luar gambar, tetapi tetap ikut dihitung.`:''}`)+svg(312,250,D.filter(p=>p[0]<=mx&&p[1]<=my).map(p=>`<circle cx="${B.X(p[0]).toFixed(1)}" cy="${B.Y(p[1]).toFixed(1)}" r="2.2" fill="var(--accent)" fill-opacity=".55"/>`).join('')+garis(B.X(batas),24,B.X(batas),B.d,'stroke="var(--muted)" stroke-dasharray="3 4"')+garis(B.X(0),B.Y(mk),B.X(batas),B.Y(mk),'stroke="var(--contrast)" stroke-width="3.5"')+garis(B.X(batas),B.Y(mb),B.X(mx),B.Y(mb),'stroke="var(--contrast)" stroke-width="3.5"')+B.sumbu,`Diagram titik total umur dan ${y?'umur':'bagian'} lampu nomor ${n}. Rata-rata di belahan kiri ${number(mk,3)}, di belahan kanan ${number(mb,3)}.`)+metrics(['Rata-rata, total kecil',bulatkan(mk,3),'150 titik di kiri'],['Rata-rata, total besar',bulatkan(mb,3),'150 titik di kanan']),
    y?`Rata-rata teoretis umur satu lampu ${t} bulan. Untuk kelompok dengan total s bulan, rata-rata umur lampu nomor ${n} adalah s/${n} bulan. Sebabnya, umurnya sama dengan total dikali bagiannya, dan bagian itu bebas dari total dengan rata-rata 1/${n}.`:`Semua nomor setara. Jadi menurut teori, rata-rata bagian lampu nomor ${n} adalah ${n===2?'setengah':'1/'+n}, yaitu ${kata(1/n,3)}, di kedua belahan. Selisih yang terlihat datang dari undian. Gambar ini petunjuk, bukan bukti. Buktinya teorema Basu.`]
}]})
// §6.3 Prinsip likelihood.
define('kecocokanLab','6.3',0,'geser-p','Geser p','Ubah p dan banyaknya gambar.',[
  [{x:2,p:.3},'Coba p = 0,3','Hasilnya 2 gambar sebelum sisi angka ketiga. Kalau p = 0,3, peluang hasil itu 0,07938. Di grafik bawah, titiknya masih jauh di bawah puncak.','Ganti p menjadi 0,6'],
  [{x:2,p:.6},'Coba p = 0,6','Peluang hasil yang sama naik menjadi 0,20736. Ini puncak kurvanya. Tidak ada p lain yang memberi peluang lebih besar untuk 2 gambar.','Ganti hasilnya, p tetap'],
  [{x:6,p:.6},'Seandainya ada 6 gambar','Grafik atas tidak berubah bentuk, karena p tetap. Kurva bawah berganti, karena datanya lain. Puncaknya sekarang di 1/3. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('x','Gambar sebelum sisi angka ketiga x',0,10,2)+range('p','Peluang sisi angka p',.05,.95,.3,'',.05),({x,p})=>{
  const f=(x,p)=>negbin(3,p,x),P=seq(13,k=>f(k,p)),L=q=>q===0?0:q===1?+(x===0):f(x,q),pu=3/(3+x),mx=Math.max(...P,L(pu)),m=mx>.95?1:rapih(mx*1.04),A=bidang(-.6,12.6,m,{tx:seq(7,i=>2*i),ty:[0,m/2,m],lab:'banyaknya sisi gambar x',h:160,kiri:46}),B=bidang(0,1,m,{tx:[0,.2,.4,.6,.8,1],ty:[0,m/2,m],lab:'peluang sisi angka p',h:170,kiri:46}),v=f(x,p),ekor=sum([0,1,2].map(k=>bino(15,p,k))),px=A.Y(0)-A.Y(1),pendek=v*px<4,halus=P.filter((q,k)=>k!==x&&q*px<1).length
  return [hint(`Grafik atas: peluang melihat 0 sampai 12 sisi gambar saat p = ${number(p)}. Grafik bawah: hasilnya tetap ${x} sisi gambar, p digeser. Di ujung kiri, p = 0, kurva hanya menunjukkan nilai limitnya. Kedua grafik memakai skala tegak yang sama. Kuning: hasil ${x} sisi gambar di p = ${number(p)}. Garis putus-putus: puncak kurva.${pendek?` Batang untuk ${x} sisi gambar terlalu pendek untuk terlihat, jadi tempatnya diberi lingkaran kuning.`:''}${halus?` ${halus===1?'Satu batang lain':`${halus} batang lain`} lebih pendek dari tebal garis, tetapi peluangnya tidak nol.`:''}`)+'<div class="berdampingan">'+svg(312,160,A.latar+batang(P,A.X,A.Y,0,k=>k===x?EMAS:UNGU)+A.sumbu+(pendek?tanda(A.X(x),A.Y(v)):''),`Peluang banyaknya gambar untuk p = ${number(p)}. Peluang ${x} gambar ${lisan(v)}. Peluang lebih dari 12 gambar ${ekorTeks(ekor)}.`)+svg(312,170,B.latar+putus(B.X(pu),B.Y(L(pu)),B.Y(0))+kurva(L,B.X,B.Y,0,1,undefined,200)+B.sumbu+tanda(B.X(p),B.Y(v)),`Likelihood p untuk ${x} gambar. Puncaknya di p = ${pecahan(3,3+x)}. Di p = ${number(p)} nilainya ${lisan(v)}.`)+'</div>'+metrics(['Peluang hasil ini',bulatTepat(v,5),`kalau p = ${number(p)}`],['Dibanding puncaknya',Math.abs(p-pu)<1e-9?'100%':v/L(pu)<5e-5?'≈ '+ilmiah(100*v/L(pu))+'%':bulatkan(100*v/L(pu),2)+'%',`puncak di p = ${pecahan(3,3+x)}`]),
    x===0?`Tidak ada sisi gambar sama sekali. Semakin besar p, semakin cocok. Puncaknya di p = 1, di tepi kanan. Di grafik atas, hasil lebih dari 12 sisi gambar tidak terlihat. Peluangnya ${ekorTeks(ekor)}.`:`Total semua peluang adalah 1 kalau kita ikut menghitung hasil di luar grafik atas, yang peluangnya ${ekorTeks(ekor)}. Luas kurva bawah tidak harus 1. Jadi kurva bawah bukan sebaran untuk p.`]
}])

define('selangLab','6.3',0,'selang-kecil','Selang kecil','Ubah pembacaan dan lebar selangnya.',[
  [{x:252,e:0},'Selang 2 gram ke kiri dan kanan','Selangnya lebar. Rasio kedua peluangnya sekitar 2,07, sedangkan rasio kepadatannya sekitar 2,72. Belum sama.','Pakai ε = 0,5 gram'],
  [{x:252,e:2},'ε = 0,5 gram di tiap sisi','Lebar penuhnya 1 gram. Rasio peluangnya sudah sekitar 2,66. Kedua peluang mengecil, tetapi perbandingannya mendekati rasio kepadatan.','Pakai ε = 0,1 gram'],
  [{x:252,e:3},'ε = 0,1 gram di tiap sisi','Kedua rasio hampir sama. Karena itu kepadatan boleh dipakai untuk membandingkan dua parameter. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('x','Pembacaan timbangan x',247,259,252,' gram')+pick('e','ε, gram di tiap sisi',['2','1','0,5','0,1'],0),({x,e})=>{
  const s=2,T=[251,255],E=[2,1,.5,.1][e],f=t=>v=>gauss((v-t)/s)/s,P=T.map(t=>{const a=(x-E-t)/s,b=(x+E-t)/s;return a>0?ekorZ(a)-ekorZ(b):b<0?ekorZ(-b)-ekorZ(-a):1-ekorZ(b)-ekorZ(-a)}),D=T.map(t=>f(t)(x)),rP=P[0]/P[1],rD=Math.exp(253-x),B=bidang(244,262,.25,{tx:[245,250,255,260],ty:[0,.1,.2],lab:'hasil timbangan, gram',h:200,kiri:38})
  return [hint(`Model: bacaan timbangan normal dengan rata-rata θ dan simpangan baku 2 gram. Garis penuh: θ₁ = 251 gram. Garis putus-putus: θ₂ = 255 gram. Kedua rasio di bawah adalah nilai untuk θ₁ dibagi nilai untuk θ₂. Pita kuning: selang dari ${number(x-E)} sampai ${number(x+E)} gram, lebar penuhnya ${number(2*E)} gram.`)+svg(312,200,kotak(B.X(x-E),B.Y(.25),B.X(E)-B.X(-E),B.Y(0)-B.Y(.25),'fill="var(--gold)" fill-opacity=".45" stroke="var(--contrast)" stroke-width=".8"')+B.latar+kurva(f(251),B.X,B.Y,244,262,undefined,180)+kurva(f(255),B.X,B.Y,244,262,PUTUS,180)+B.sumbu+titik(B.X(x),B.Y(D[0]),true,'var(--accent)',4)+titik(B.X(x),B.Y(D[1]),true,'var(--contrast)',4),`Dua kurva normal berpusat 251 dan 255. Selang dari ${number(x-E)} sampai ${number(x+E)}. Peluangnya ${lisan(P[0])} dan ${lisan(P[1])}.`)+metrics(['Rasio peluang selang',x===253?'1':'≈ '+penting(rP,4),P.map(q=>{const s=kiraKecil(q).replaceAll('≈ ','');return /×/.test(s)?`(${s})`:s}).join(' ÷ ')+', dibagi sebelum dibulatkan'],['Rasio kepadatan',x===253?'1':'≈ '+penting(rD,4),'tidak bergantung pada ε']),
    x===253?'253 tepat di tengah 251 dan 255. Kedua parameter sama cocoknya, berapa pun lebar selangnya.':`Pembacaan ini lebih cocok dengan θ${x<253?'₁ = 251':'₂ = 255'}. Rasio peluang bergantung pada lebar selang yang kamu pilih. Rasio kepadatan adalah nilai yang didekatinya kalau selangnya makin sempit.`]
}])

define('tafsirLab','6.3',0,'dua-arti','Dua arti 95%','Ganti bacaannya, ubah n, atau undi lagi.',[
  [{c:0,n:4},'40 kelompok penimbangan','Setiap kelompok menimbang benda yang sama 4 kali. Berat sebenarnya μ tetap 250 gram. Yang berganti adalah rata-ratanya, jadi selangnya ikut berpindah. Sebagian besar selang memuat 250.','Lihat kelompok pertama saja'],
  [{c:1,n:4},'Bacaan fidusial','Hanya selang teratas tadi yang dipakai. Rata-ratanya sekarang angka tetap. Kurvanya memberi peluang kepada μ. Ini anggapan tambahan, bukan hasil pengukuran.','Kembali, pakai n = 16'],
  [{c:0,n:16},'Setiap rata-rata dari 16 penimbangan','Undian bakunya sama seperti tadi. Jarak setiap rata-rata ke 250 dan lebar selangnya sama-sama menjadi setengah. Jadi banyaknya selang yang memuat 250 tidak berubah. Tekan “Atur sendiri” untuk mencoba.']
],()=>{let ke=1;return [pick('c','Yang dianggap acak',['Rata-rata sampel','Parameter μ'],0)+range('n','Penimbangan per kelompok n',4,25,4)+undi(),({c,n},act)=>{
  if(act==='undi')ke++
  const u=acak(6304,ke),se=3/Math.sqrt(n),h=1.96*se,R=seq(40,()=>250+se*normalAcak(u)),kena=x=>Math.abs(x-250)<h,k=R.filter(kena).length,x0=R[0],jauh=Math.max(9.5,Math.ceil(Math.max(...R.map(x=>Math.abs(x-250)))+h+.5)),X=skala(250-jauh,250+jauh,12,300),as=garis(12,182,300,182,'stroke="var(--ink)"')+seq(2*Math.floor((jauh-1)/4)+1,i=>250+4*(i-Math.floor((jauh-1)/4))).map(v=>garis(X(v),182,X(v),187,'stroke="var(--ink)"')+teks(X(v),201,v,tengah+' font-size="13"')).join('')
  if(!c)return [hint(`Setiap garis satu kelompok berisi ${n} penimbangan, dengan σ = 3 gram: rata-ratanya ditambah dan dikurangi ${number(h,2)} gram. Garis tegak: μ = 250. Garis cokelat dengan titik kosong: selang yang tidak memuat μ. Angka acaknya tetap sampai kamu menekan “Undi ulang”.`)+svg(312,222,R.map((x,i)=>{const y=12+4.15*i,ok=kena(x);return garis(X(x-h),y,X(x+h),y,`stroke="var(--${ok?'accent':'contrast'})" stroke-width="${i?1.6:3}"`)+titik(X(x),y,ok,`var(--${ok?'accent':'contrast'})`,i?1.7:3)}).join('')+garis(X(250),6,X(250),182,'stroke="var(--ink)" stroke-width="1.2"')+as+teks(156,216,'berat, gram',tengah+' font-size="13" class="q"'),`40 selang dari 40 kelompok penimbangan. ${k} selang memuat 250 dan ${40-k} tidak.`)+metrics(['Selang yang memuat μ',`${k} dari 40`,'hasil undian ini'],['Menurut teori','≈ 95%','dari semua ulangan']),
    `Setiap selang yang sudah jadi memuat 250 atau tidak. Angka 95% menjelaskan seberapa sering caranya berhasil. Pada kenyataannya kamu hanya punya satu garis, dan tidak tahu letak garis tegaknya.`]
  const f=m=>gauss((m-x0)/se)/se,m=rapih(f(x0)*1.03),Y=skala(0,m,182,12)
  return [hint(`Kelompok pertama dari undian tadi, ${n} penimbangan dengan σ = 3 gram. Kurva: sebaran fidusial untuk μ, berpusat di rata-rata kelompok itu. Daerah kuning: dari ${number(x0-h,2)} sampai ${number(x0+h,2)}.`)+svg(312,222,luasan(f,X,Y,x0-h,x0+h)+kurva(f,X,Y,250-jauh,250+jauh,undefined,220)+as+teks(156,216,'nilai μ yang mungkin, gram',tengah+' font-size="13" class="q"'),`Kurva normal untuk μ berpusat ${number(x0,2)}. Luas tengahnya sekitar 95%.`)+metrics(['Rata-rata yang teramati',bulatkan(x0,2),'sekarang angka tetap'],['Luas daerah kuning','≈ 95%','menurut anggapan fidusial']),
    'Di sini μ diperlakukan seperti benda acak. Data saja tidak memaksa kamu membacanya begitu. Kurva ini juga tidak tahu bahwa, di simulasi ini, μ sebenarnya 250.']
}]})

define('bandingLab','6.3',0,'dua-aturan','Dua aturan berhenti','Ubah hasilnya, tampilannya, atau p.',[
  [{s:7,f:13,v:0,p:.35},'Tinggi aslinya','Kurva Ani lebih tinggi, karena lebih banyak urutan yang boleh. Di p = 0,35 nilainya sekitar 0,1844 dan 0,0645.','Samakan puncaknya'],
  [{s:7,f:13,v:1,p:.35},'Puncaknya disamakan','Setiap kurva dibagi puncaknya sendiri. Keduanya menempel. Jadi perbandingan antarnilai p sama untuk Ani dan Budi.','Geser p ke 0,6'],
  [{s:7,f:13,v:1,p:.6},'Di p = 0,6','Kedua peluangnya jauh lebih kecil, tetapi rasionya tetap 7/20. Tekan “Atur sendiri” untuk mencoba hasil lain.']
],()=>[range('s','Banyaknya sisi angka',1,12,7)+range('f','Banyaknya sisi gambar',0,15,13)+pick('v','Tampilan',['Tinggi asli','Puncak disamakan'],0)+range('p','Peluang sisi angka p',.05,.95,.35,'',.05),({s,f,v,p})=>{
  const n=s+f,c=s/n,inti=q=>q===0?0:q===1?+(f===0):Math.exp(lpilih(n,s)+s*Math.log(q)+(f?f*Math.log1p(-q):0)),L1=inti,L2=q=>c*inti(q),pu=s/n,a=L1(p),b=L2(p),tp=L1(pu),m=v||tp>.95?1:rapih(tp*1.04),k1=v?1/tp:1,k2=v?1/(c*tp):1,B=bidang(0,1,m,{tx:[0,.2,.4,.6,.8,1],ty:[0,m/2,m],lab:'peluang sisi angka p',h:200,kiri:48})
  return [hint(`Garis tebal: Ani berhenti setelah ${n} lemparan. Garis putus-putus: Budi berhenti di sisi angka ke-${s}.${v?' Setiap kurva dibagi puncaknya sendiri. Ketiga angka di bawah grafik tetap memakai peluang aslinya.':''} Garis tegak: p = ${number(p)}. Ujung p = 0 dan p = 1 hanya nilai batas.`)+svg(312,200,B.latar+garis(B.X(p),12,B.X(p),B.Y(0),'stroke="var(--muted)" stroke-dasharray="3 4"')+kurva(q=>k1*L1(q),B.X,B.Y,0,1,'stroke="var(--accent)" stroke-width="5"',220)+kurva(q=>k2*L2(q),B.X,B.Y,0,1,'stroke="var(--contrast)" stroke-width="2.4" stroke-dasharray="6 4"',220)+B.sumbu+titik(B.X(p),B.Y(k1*a),true,'var(--accent)',5)+(v?'':titik(B.X(p),B.Y(b),true,'var(--contrast)',4)),`Dua kurva likelihood untuk ${s} angka dan ${f} gambar. ${v?'Setelah dibagi puncaknya, keduanya berimpit.':`Puncaknya ${lisan(tp)} untuk Ani dan ${lisan(c*tp)} untuk Budi.`} Puncak di p = ${pecahan(s,n)}.`)+metrics(['Ani',bulatTepat(a),'peluang hasilnya'],['Budi',bulatTepat(b),'peluang hasilnya'],['Budi ÷ Ani',pecahan(s,n),'sama untuk 0 < p < 1'.replaceAll('<','&lt;')]),
    f===0?'Semua lemparan jatuh di sisi angka. Hanya ada satu urutan untuk Ani maupun Budi, jadi kedua kurva sama persis.':`Dari ${number(Math.round(pilih(n,s)))} urutan Ani, ada ${number(Math.round(pilih(n-1,s-1)))} yang berakhir dengan sisi angka. Hanya urutan itu yang cocok dengan cara Budi. Bagiannya ${pecahan(s,n)}. Bilangan itu tidak memuat p, jadi bentuk kurvanya tidak berubah.`]
}])

const BUDI=[[13,27132],[10,8008],[16,74613]]
define('campuranLab','6.3',0,'gabung-dua','Menggabungkan dua hasil','Pilih hasil Budi, lalu geser p.',[
  [{b:0,p:.3},'7 dari 20, atau 13 gambar','Kamu hanya diberi tahu bahwa hasilnya salah satu dari dua ini. Untuk setiap p, peluang hasil itu datang dari cara Ani 20/27. Batas ungu dan putih ada di posisi yang sama untuk semua p.','Ganti hasil Budi'],
  [{b:1,p:.3},'7 dari 20, atau 10 gambar','Sekarang batas ungu dan putih bergeser. Kalau kamu tahu hasilnya dari cara siapa, kamu mendapat petunjuk tentang p. Kedua hasil ini tidak boleh digabung.','Geser p ke 0,7'],
  [{b:1,p:.7},'Di p = 0,7','Bagian Ani turun menjadi sekitar 0,207. Di p = 0,3 tadi sekitar 0,769. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('b','Hasil Budi, gambar sebelum sisi angka ketujuh',['13','10','16'],0)+range('p','Peluang sisi angka p',.1,.9,.3,'',.1),({b,p})=>{
  const [g,c2]=BUDI[b],c1=77520,bagi=q=>c1/(c1+c2*(1-q)**(g-13)),Q=seq(9,i=>(i+1)/10),X=skala(0,1,46,300),w=bagi(p),f1=bino(20,p,7),f2=negbin(7,p,g)
  const baris=Q.map((q,i)=>{const y=24+19*i,on=Math.abs(q-p)<1e-9,x=X(bagi(q));return teks(38,y+13,number(q),kanan+` font-size="13"${on?' font-weight="700"':''}`)+kotak(46,y,x-46,15,UNGU)+kotak(x,y,300-x,15,'fill="#fff" stroke="var(--contrast)"')+(on?kotak(43,y-2,260,19,'fill="none" stroke="var(--ink)" stroke-width="2" rx="4"'):'')+garis(x,y,x,y+15,'stroke="var(--contrast)" stroke-width="3"')}).join('')
  return [hint(`Undian memilih cara Ani atau cara Budi, masing-masing dengan peluang ½. Setiap baris satu nilai p. Ungu: peluang hasilnya dari cara Ani. Putih: dari cara Budi. Keduanya dihitung setelah kamu tahu bahwa hasilnya “7 dari 20” atau “${g} gambar sebelum sisi angka ketujuh”.`)+svg(312,202,teks(38,14,'p',kanan+' font-size="13" class="q"')+teks(46,14,'dari cara Ani','font-size="13"')+teks(300,14,'dari cara Budi',kanan+' font-size="13"')+baris,`Bagian dari cara Ani untuk p dari 0,1 sampai 0,9: ${Q.map(q=>number(bagi(q),3)).join('; ')}.`)+metrics(['Dari cara Ani',b?bulatkan(w,3):'20/27',b?`di p = ${number(p)}`:'sama untuk semua p'],['Peluang amplop ini',bulatTepat((f1+f2)/2),`sebelum tahu hasilnya, di p = ${number(p)}`]),
    b?`Likelihood ${g>13?'Budi dibagi likelihood Ani':'Ani dibagi likelihood Budi'} adalah sekitar ${number(g>13?c2/c1:c1/c2,2)} × (1 − p)³. Pengali tetapnya tidak menjadi masalah. Tetapi (1 − p)³ masih memuat p, jadi keduanya tidak sebanding.`:'Peluang amplopnya tetap berubah bersama p. Yang tidak berubah adalah pembagian di dalamnya. Itulah arti cukup.']
}])

const SISA=(()=>{const d=[-5,-4,-3,-2,-1,0,0,1,2,3,4,5],k=Math.sqrt(110/12);return [['A, tanpa pola',[1,-3,4,0,-5,2,-1,5,-4,3,0,-2]],['B, naik menurut waktu',d],['C, dua kelompok',seq(12,i=>i<6?-k:k)]]})()
define('sisaLab','6.3',0,'periksa-sisa','Memeriksa model','Ganti riwayat dan μ.',[
  [{q:0,m:250},'Riwayat A, tanpa pola','Alat A menimbang dua belas kali, dan hasilnya dicatat menurut waktu. Sisanya naik turun tanpa arah. Model “saling bebas dengan rata-rata yang sama” tidak terlihat janggal.','Lihat riwayat B'],
  [{q:1,m:250},'Riwayat B, naik menurut waktu','Ini catatan alat lain, juga menurut waktu. Sejak dicatat angkanya memang naik, tidak ada yang mengurutkannya. Kumpulan angkanya sama dengan riwayat A, jadi ringkasannya sama. Tetapi alat B mungkin bergeser dari waktu ke waktu. Itu layak diselidiki.','Lihat riwayat C'],
  [{q:2,m:250},'Riwayat C, dua kelompok','Angkanya berbeda, tetapi rata-rata dan ragamnya masih sama. Enam penimbangan pertama di bawah rata-rata, enam berikutnya di atasnya. Ringkasan cukup tidak memperlihatkannya. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('q','Riwayat penimbangan',SISA.map(a=>a[0]),0)+range('m','Nilai μ yang dicoba',246,254,250,' gram'),({q,m})=>{
  const D=SISA[q][1],B=datar(.4,12.6,-6,6,{tx:[1,3,5,7,9,11],ty:[-6,-3,0,3,6],lx:'penimbangan ke-, menurut waktu',ly:'sisa, gram',h:230,kiri:36}),lnL=-6*Math.log(18*Math.PI)-(110+12*(250-m)**2)/18
  return [hint('Setiap titik satu penimbangan. Tinggi titik adalah sisanya: hasil penimbangan dikurangi rata-rata 250 gram. Ketiga riwayat ini dibuat untuk contoh, bukan hasil pengukuran atau simulasi.')+svg(312,230,garis(36,B.Y(0),300,B.Y(0),'stroke="var(--contrast)" stroke-dasharray="5 4"')+D.map((d,i)=>garis(B.X(i+1),B.Y(0),B.X(i+1),B.Y(d),'stroke="var(--accent)" stroke-width="2"')+titik(B.X(i+1),B.Y(d),true,'var(--accent)',4)).join('')+B.sumbu,`Riwayat ${'ABC'[q]}. Sisa dua belas penimbangan menurut waktu: ${D.map(d=>number(d,2)).join('; ')}.`)+metrics(['Rata-rata','250','gram'],['Ragam sampel','10','gram kuadrat'],[`Likelihood di μ = ${m}`,'≈ '+ilmiah(Math.exp(lnL)),'satuan kepadatan, σ = 3 gram']),
    ['Gambar tanpa pola tidak membuktikan modelnya benar. Ia hanya tidak memberi alasan untuk curiga.','Ketiga angka di atas sama dengan riwayat A. Kalau kamu hanya menerima ringkasannya, pola menurut waktu ini tidak terlihat. Jangan membuat pola seperti ini dengan mengurutkan angka dari kecil ke besar. Data apa pun akan tampak naik kalau diurutkan begitu, jadi itu tidak memberi bukti bahwa alatnya bergeser.','Model dengan satu rata-rata tampak tidak cocok. Periksa dulu kenapa ada dua kelompok. Baru sesudah itu ringkas datanya dengan model yang lebih sesuai.'][q]]
}])
// §6.4 Prinsip ekuivariansi. Semua nilai di sini eksak dari rumus, tanpa undian.
define('satuanLab','6.4',0,'dua-satuan','Dua satuan','Ubah diameter, aturan, atau satuan Yoga.',[
  [{d:17,r:0,u:0},'Keduanya memakai rata-rata','Wati mendapat 13 inci. Yoga mendapat 33,02 sentimeter. Diubah kembali ke inci, hasilnya juga 13.','Ganti aturannya menjadi rata-rata + 1'],
  [{d:17,r:2,u:0},'Rata-rata ditambah 1','Wati melapor 14 inci. Laporan Yoga kalau diubah ke inci sekitar 13,39. Kedua penanda tidak lagi segaris.','Ganti satuan Yoga menjadi kaki'],
  [{d:17,r:2,u:1},'Yoga mencatat dalam kaki','Bagi Yoga, angka 1 berarti 1 kaki, yaitu 12 inci. Laporannya setara dengan 25 inci. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('d','Diameter pohon ketiga',8,24,17,' inci')+pick('r','Aturan yang dipakai keduanya',['Rata-rata','Median','Rata-rata + 1'],0)+pick('u','Satuan catatan Yoga',['Sentimeter','Kaki'],0),({d,r,u})=>{
  const D=[10,12,d],c=u?1/12:2.54,sat=u?'kaki':'sentimeter',T=a=>r===1?[...a].sort((x,y)=>x-y)[1]:sum(a)/3+(r===2?1:0),w=T(D),y=T(D.map(x=>x*c)),back=y/c,cocok=Math.abs(back-w)<1e-9,X=skala(0,30,14,298)
  const b=(v,k=2)=>bulatkan(v,k),sumbu=(yy,n,f)=>garis(14,yy,298,yy,'stroke="var(--ink)"')+n.map(v=>garis(X(f(v)),yy,X(f(v)),yy+5,'stroke="var(--ink)"')+teks(X(f(v)),yy+19,number(v),tengah+' font-size="13"')).join('')
  const buah=yy=>`<circle cx="${X(d).toFixed(1)}" cy="${yy}" r="8" fill="none" stroke="var(--contrast)" stroke-width="2"/>`+[10,12].map(x=>titik(X(x),yy,false,'var(--accent)',3.6)).join('')
  const pen=(v,yy,w)=>`<path d="M${X(v).toFixed(1)} ${yy} l-7 -13 h14 z" fill="var(--${w})"/>`
  return [hint(`Catatan Wati: ${D.map(x=>number(x)).join('; ')} inci. Catatan Yoga: ${D.map(x=>b(x*c)).join('; ')} ${sat}. Kedua garis menunjukkan panjang yang sama. Lingkaran kecil: dua pohon pertama. Lingkaran besar: pohon ketiga.${d===10||d===12?` Pohon ketiga sama besar dengan pohon ${d===10?'pertama':'kedua'}, jadi lingkarannya berpusat di tempat yang sama.`:''} Segitiga: taksiran. Garis putus-putus meneruskan letak taksiran Wati ke garis Yoga. 1 inci = 2,54 sentimeter, 1 kaki = 12 inci.`)+svg(312,226,
    teks(14,14,'catatan Wati, inci','font-size="13"')+sumbu(74,[0,5,10,15,20,25,30],v=>v)+buah(74)+pen(w,62,'accent')+
    teks(14,221,`catatan Yoga, ${sat}`,'font-size="13"')+sumbu(182,u?[0,.5,1,1.5,2,2.5]:[0,15,30,45,60,75],v=>v/c)+buah(182)+pen(back,170,'contrast')+
    garis(X(w),99,X(w),176,'stroke="var(--accent)" stroke-dasharray="4 4"'),`Taksiran Wati ${kata(w)} inci. Taksiran Yoga ${kata(y)} ${sat}, setara dengan ${kata(back)} inci.`)+metrics(['Wati',`${b(w)}`,'inci'],['Yoga',`${b(y)}`,`${sat}, setara ${b(back)} inci`]),
    cocok?`Keduanya cocok. ${r===1?'Mengalikan semua data dengan angka positif tidak mengubah urutannya, jadi pohon yang di tengah tetap sama.':'Pengali satuan keluar dari jumlahnya, jadi rata-rata ikut dikalikan angka yang sama.'}`:`Keduanya berbeda ${kata(Math.abs(back-w))} inci. Rata-ratanya cocok. Yang tidak cocok adalah tambahan 1, karena bagi Yoga artinya 1 ${sat}.`]
}])

define('geserDataLab','6.4',0,'geser-pengukuran','Geser pengukuran','Ubah besar geserannya.',[
  [{a:0},'Catatan yang benar','Empat barang: 4, 5, 7, dan 8 gram. Rata-ratanya 6 gram. Yang terberat dan yang teringan berselisih 4 gram.','Tambah 3 gram ke semua catatan'],
  [{a:3},'Semua bertambah 3 gram','Rata-ratanya naik dari 6 ke 9 gram, juga bertambah 3. Rentangnya tetap 4 gram.','Kurangi 2 dari catatan awal'],
  [{a:-2},'Catatan awal dikurangi 2 gram','Kita mulai lagi dari catatan awal: 4, 5, 7, dan 8 gram. Rata-ratanya turun dari 6 ke 4 gram. Rentang tetap. Rata-rata kuadrat berubah, tetapi besarnya tidak bisa ditebak dari geseran saja. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('a','Geseran a dari catatan awal',-4,6,0,' gram'),({a})=>{
  const D=[4,5,7,8],E=D.map(x=>x+a),X=skala(-.5,14.5,12,300),m=6+a,q=sum(E.map(x=>x*x))/4,baris=(A,y,t,w)=>teks(12,y-26,t,'font-size="13"')+garis(12,y,300,y,'stroke="var(--line)"')+garis(X(A[0]),y+15,X(A[3]),y+15,'stroke="var(--contrast)" stroke-width="3"')+A.map(x=>titik(X(x),y,w)).join('')
  const pen=(v,y)=>`<path d="M${X(v).toFixed(1)} ${y-7} l-7 -12 h14 z" fill="var(--gold)" stroke="var(--contrast)"/>`
  return [hint(`Titik kosong: catatan yang benar. Titik penuh: catatan setelah ${a<0?'dikurangi':'ditambah'} ${number(Math.abs(a))} gram. Segitiga kuning: rata-rata. Garis cokelat: rentang. Rata-rata kuadrat: kuadratkan dulu setiap catatan, lalu hitung rata-ratanya.`)+svg(312,190,baris(D,44,'sebelum digeser',false)+pen(6,44)+baris(E,116,'sesudah digeser',true)+pen(m,116)+garis(12,150,300,150,'stroke="var(--ink)"')+[0,2,4,6,8,10,12,14].map(v=>garis(X(v),150,X(v),155,'stroke="var(--ink)"')+teks(X(v),169,v,tengah+' font-size="13"')).join('')+teks(156,185,'berat, gram',tengah+' font-size="13" class="q"'),`Sesudah digeser: ${daftar(E.map(x=>number(x)))} gram. Rata-rata ${number(m)} gram, rentang 4 gram.`)+metrics(['Rata-rata',number(m),`6 ${a<0?'−':'+'} ${number(Math.abs(a))} gram`],['Rentang','4','gram, tetap'],['Rata-rata kuadrat',number(q,1),'gram kuadrat, semula 38,5']),
    a===0?'Belum ada geseran. Ketiga ringkasan masih bernilai asli.':`Rata-rata ${a>0?'naik':'turun'} tepat sebesar geserannya: ekuivarian. Rentang tidak berubah: invarian. Rata-rata kuadrat berubah sebesar 2a × 6 + a² = ${number(12*a+a*a)}. Angka 6 itu rata-rata datanya, jadi perubahannya bergantung pada data.`]
}])

define('tukarLab','6.4',0,'tukar-sukses','Tukar hitungannya','Ubah bobot, angka tujuan, atau x.',[
  [{w:1,c:.5,x:7},'Aturan pertama: x/n','Wati melihat 7 tumbuh dan menaksir 0,7. Yoga melihat 3 tidak tumbuh dan menaksir 0,3 untuk peluang tidak tumbuh. Jadi baginya peluang tumbuh juga 0,7.','Tarik sedikit ke 0,5'],
  [{w:.9,c:.5,x:7},'Aturan kedua: ditarik ke 0,5','Wati menaksir p = 0,68. Yoga menaksir q = 0,32, lalu mengubahnya menjadi 1 − 0,32 = 0,68 untuk p. Kedua tanda masih berimpit untuk semua x.','Tarik ke 1, bukan ke 0,5'],
  [{w:.8,c:1,x:7},'Aturan ketiga: ditarik ke 1','Wati mendapat 0,76, Yoga mendapat 0,56. Selisihnya 0,2 untuk setiap x. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('w','Bobot data w',0,1,1,'',.1)+range('c','Ditarik ke angka c',0,1,.5,'',.1)+range('x','Benih yang tumbuh x, dari 10',0,10,7),({w,c,x})=>{
  const T=k=>w*k/10+(1-w)*c,U=k=>1-T(10-k),s=(1-w)*(2*c-1),sama=Math.abs(s)<1e-9,f=v=>number(Math.round(v*1e4)/1e4,4),B=datar(-.5,10.5,0,1,{tx:[0,2,4,6,8,10],ty:[0,.25,.5,.75,1],lx:'benih yang tumbuh x',ly:'taksiran peluang tumbuh',h:240,kiri:42,kisi:true})
  return [hint(`Aturan keduanya: w × (hitungan ÷ 10) + (1 − w) × c, dengan w = ${number(w)} dan c = ${number(c)}. Titik ungu: taksiran Wati. Lingkaran cokelat: satu dikurangi taksiran Yoga untuk peluang tidak tumbuh. Garis tegak: x = ${x}.`)+svg(312,240,B.kisi+garis(B.X(x),B.Y(0),B.X(x),B.Y(1),'stroke="var(--muted)" stroke-dasharray="3 4"')+B.sumbu+seq(11,k=>titik(B.X(k),B.Y(T(k)),true,'var(--accent)',4)+`<circle cx="${B.X(k).toFixed(1)}" cy="${B.Y(U(k)).toFixed(1)}" r="7" fill="none" stroke="var(--contrast)" stroke-width="2"/>`).join(''),`Taksiran Wati untuk x = ${x}: ${f(T(x))}. Taksiran Yoga: ${f(U(x))}. ${sama?'Keduanya sama untuk semua x.':'Keduanya berbeda untuk semua x.'}`)+metrics(['Wati, T(x)',f(T(x)),`dari ${x} tumbuh`],['Yoga, 1 − T(10 − x)',f(U(x)),`dari ${10-x} tidak tumbuh`],['Selisih',f(Math.abs(s)),'sama untuk semua x']),
    sama?(w===0?'Aturan ini selalu melapor 0,5, apa pun datanya. Ia ekuivarian, tetapi tidak memakai datanya sama sekali.':w===1?'Dengan w = 1, angka c tidak berpengaruh. Aturan x/n cocok untuk keduanya.':'Ekuivarian. Kalau hitungannya ditukar, 0,5 tetap 0,5. Jadi keduanya ditarik ke tempat yang sama.'):`Tidak ekuivarian. Wati menarik peluang tumbuh ke ${number(c)}. Yoga memakai aturan yang sama untuk peluang tidak tumbuh. Akibatnya ia menarik peluang tumbuh ke ${number(Math.round((1-c)*10)/10)}.`]
}])

define('susunLab','6.4',0,'susun-aturan','Susun aturan','Isi nilai aturan dan pilih n.',[
  [{n:0,a:.1,b:.3,c:.5},'Isi dua angka','Kamu memilih T(0) = 0,1 dan T(1) = 0,3. Maka T(4) = 0,9 dan T(3) = 0,7. Yang di tengah harus 0,5.','Coba isi yang di tengah dengan 0,4'],
  [{n:0,a:.1,b:.3,c:.4},'Yang di tengah bentrok','Dua dari empat tumbuh juga berarti dua tidak tumbuh. Kalau T(2) = 0,4, Yoga mendapat 1 − 0,4 = 0,6. Tidak cocok.','Ganti n menjadi 5'],
  [{n:1,a:.1,b:.3,c:.4},'Dengan n = 5 tidak ada yang di tengah','Sekarang T(2) berpasangan dengan T(3). Nilai 0,4 boleh, dan T(3) menjadi 0,6. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('n','Banyaknya benih n',['4','5'],0)+range('a','T(0)',0,1,.1,'',.05)+range('b','T(1)',0,1,.3,'',.05)+range('c','T(2)',0,1,.5,'',.05),({n:k,a,b,c})=>{
  const n=4+k,P=[a,b,c],f=v=>number(Math.round(v*100)/100,2),B=datar(-.5,5.5,0,1,{tx:seq(n+1,i=>i),ty:[0,.25,.5,.75,1],lx:'benih yang tumbuh x',ly:'taksiran T(x)',h:232,kiri:42,kisi:true}),bentrok=n===4&&Math.abs(c-.5)>1e-9,V=seq(n+1,i=>i<=2?P[i]:1-P[n-i])
  return [hint(`Titik ungu: nilai yang kamu isi. Lingkaran cokelat: satu dikurangi nilai pasangannya.${n===4?' Untuk n = 4, x = 2 berpasangan dengan dirinya sendiri.':''}`)+svg(312,232,B.kisi+garis(B.X(-.5),B.Y(.5),B.X(5.5),B.Y(.5),'stroke="var(--contrast)" stroke-dasharray="5 4"')+B.sumbu+[0,1,2].map(i=>titik(B.X(i),B.Y(P[i]),true,'var(--accent)',5)).join('')+seq(n+1,i=>i).filter(i=>i>2||(n===4&&i===2)).map(i=>`<circle cx="${B.X(i).toFixed(1)}" cy="${B.Y(1-P[n-i]).toFixed(1)}" r="8" fill="none" stroke="var(--contrast)" stroke-width="2.2"/>`).join(''),`Nilai yang diisi: T(0) = ${f(a)}, T(1) = ${f(b)}, T(2) = ${f(c)}. Pasangannya: ${n===4?`pembanding untuk T(2) ${f(1-c)}${bentrok?', berbeda dari yang diisi, hanya 0,5 yang memenuhi':''}, T(3) = ${f(1-b)}, T(4) = ${f(1-a)}`:`T(3) = ${f(1-c)}, T(4) = ${f(1-b)}, T(5) = ${f(1-a)}`}.`)+metrics(...(n===4?[['T(3)',f(1-b),'= 1 − T(1)'],['T(4)',f(1-a),'= 1 − T(0)']]:[['T(3)',f(1-c),'= 1 − T(2)'],['T(4)',f(1-b),'= 1 − T(1)'],['T(5)',f(1-a),'= 1 − T(0)']])),
    bentrok?`Belum sah. T(2) = ${f(c)}, tetapi pasangannya, yaitu dirinya sendiri, meminta 1 − ${f(c)} = ${f(1-c)}. Hanya 0,5 yang memenuhi.`:`Aturan ini ekuivarian. ${n===4?'Kamu hanya bebas memilih dua dari lima angka. T(2) harus 0,5.':'Kamu bebas memilih tiga dari enam angka.'}${V.every((v,i)=>i===0||v>=V[i-1]-1e-9)?'':' Tetapi taksirannya tidak selalu naik kalau yang tumbuh lebih banyak. Ekuivariansi tidak melarangnya, jadi kamu masih perlu akal sehat.'}`]
}])

const GRUP=(()=>{const tukar=x=>10-x,diam=x=>x,g=a=>x=>x+a
  return [
   {nama:'Tukar dan diam',isi:'{10 − x, x}',u:[[['tukar',tukar],['tukar',tukar],1,'Tukar membatalkan tukar. Diam membatalkan diam. Semua anggota punya pembalik.'],[['tukar',tukar],['diam',diam],1,'Tukar lalu diam sama dengan tukar. Ketiga pasangan lain juga menghasilkan tukar atau diam.'],[['diam',diam],null,1,'Diam memang ada di daftar.']]},
   {nama:'Hanya tukar',isi:'{10 − x}',u:[[['tukar',tukar],['tukar',tukar],1,'Tukar membatalkan tukar. Jadi syarat pembalik terpenuhi.'],[['tukar',tukar],['tukar',tukar],0,'Tukar dua kali sama dengan diam, tetapi diam tidak ada di daftar. Gagal.'],[['diam',diam],null,0,'Diam tidak ada di daftar, karena satu-satunya anggota kumpulan ini menukar hitungan.']]},
   {nama:'Semua geseran',isi:'x + a, a berapa saja',u:[[['tambah 4',g(4)],['kurang 4',g(-4)],1,'Geseran a dibatalkan oleh geseran −a. Keduanya ada di daftar, berapa pun a.'],[['tambah 4',g(4)],['kurang 1',g(-1)],1,'Tambah 4 lalu kurang 1 sama dengan tambah 3. Secara umum, a lalu b sama dengan a + b.'],[['tambah 0',g(0)],null,1,'Geseran dengan a = 0 adalah diam.']]},
   {nama:'Geser ke kanan saja',isi:'x + a, a ≥ 0',u:[[['tambah 4',g(4)],['kurang 4',g(-4)],0,'Untuk membatalkan tambah 4 kamu perlu kurang 4. Geseran ke kiri tidak ada di daftar. Gagal.'],[['tambah 4',g(4)],['tambah 1',g(1)],1,'Tambah 4 lalu tambah 1 sama dengan tambah 5. Jumlah dua angka yang tidak negatif tetap tidak negatif.'],[['tambah 0',g(0)],null,1,'Geseran dengan a = 0 adalah diam, dan ada di daftar.']]}]})()
define('grupLab','6.4',0,'periksa-grup','Periksa grup','Pilih kumpulan dan ujinya.',[
  [{k:0,u:0},'Tukar dan diam: pembalik','Mulai dari 3. Tukar membawanya ke 7. Tukar sekali lagi membawanya kembali ke 3.','Buang anggota “diam”, uji gabungan'],
  [{k:1,u:1},'Hanya tukar: gabungan','Tukar dua kali menghasilkan diam, dan diam sudah dibuang. Kumpulan ini bukan grup.','Uji geseran ke kanan'],
  [{k:3,u:0},'Geser ke kanan: pembalik','Setelah ditambah 4, tidak ada geseran ke kanan yang mengembalikannya ke 3. Kumpulan ini juga bukan grup. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('k','Kumpulan perubahan',GRUP.map(g=>g.nama),0)+pick('u','Yang diuji',['Pembalik','Gabungan','Diam'],0),({k,u})=>{
  const G=GRUP[k],[g,h,ok,ket]=G.u[u],X=skala(0,10,74,298),a=3,b=g[1](a),c=h?h[1](b):null,rel=(y)=>garis(74,y,298,y,'stroke="var(--line)"')+seq(11,i=>`<circle cx="${X(i).toFixed(1)}" cy="${y}" r="2.4" fill="var(--muted)"/>`).join('')
  const ada=i=>G.u[i][2],panah=(x1,y1,x2,y2,w,p)=>{const d=Math.hypot(x2-x1,y2-y1),e=(x2-x1)/d,f=(y2-y1)/d,X1=x1+e*8,Y1=y1+f*8,X2=x2-e*9,Y2=y2-f*9;return garis(X1,Y1,X2,Y2,`stroke="var(--${w})" stroke-width="2.4"${p?' stroke-dasharray="5 4"':''}`)+`<path d="M${X2.toFixed(1)} ${Y2.toFixed(1)} L${(X2-9*e-5*f).toFixed(1)} ${(Y2-9*f+5*e).toFixed(1)} L${(X2-9*e+5*f).toFixed(1)} ${(Y2-9*f-5*e).toFixed(1)} Z" fill="var(--${w})"/>`}
  const mundur=u===0&&!ok
  return [hint(`Isi kumpulan: ${G.isi}. ${k<2?'Di sini x hitungan bulat dari 0 sampai 10.':'Di sini x bilangan real apa pun. Yang digambar hanya sebagian garisnya.'} Contohnya mulai dari x = 3, tetapi syaratnya harus berlaku untuk semua x. ${h?`Langkah pertama: ${g[0]}. Langkah kedua: ${h[0]}${mundur?', tetapi langkah ini tidak ada di daftar':''}.`:'Satu langkah saja, dan titiknya harus tetap di 3.'}`)+svg(312,h?208:146,teks(0,29,'mulai','font-size="13"')+rel(25)+teks(0,89,h?'sesudah 1':'sesudah','font-size="13"')+rel(85)+(h?teks(0,149,'sesudah 2','font-size="13"')+rel(145):'')+panah(X(a),25,X(b),85,'accent',!h&&!ok)+(h?panah(X(b),85,X(c),145,'contrast',mundur)+titik(X(c),145,!mundur,'var(--contrast)',6):'')+titik(X(a),25,true,'var(--accent)',6)+titik(X(b),85,h||ok,'var(--accent)',6)+[0,2,4,6,8,10].map(v=>teks(X(v),h?177:117,v,tengah+' font-size="13"')).join('')+teks(186,h?199:139,'nilai x',tengah+' font-size="13" class="q"'),`${h?`3 menjadi ${b}, lalu ${c}.`:'3 tetap 3.'} ${ok?'Uji ini terpenuhi.':'Uji ini gagal.'}`)+metrics(['Uji ini',ok?'✓ terpenuhi':'✗ gagal',['pembalik','gabungan','diam'][u]],['Kumpulannya',ada(0)&&ada(1)?'grup':'bukan grup',ada(0)&&ada(1)?'kedua syarat terpenuhi':!ada(0)?'pembalik tidak lengkap':'gabungannya keluar']),ket]
}])
// §6.6 Catatan tentang reduksi data. Semua nilai eksak, tanpa undian.
const RODA_A=[4,4,4],RODA_B=[2,3,7],WARNA=['ungu','kuning','putih'],ISI=['var(--accent)','var(--gold)','#fff'],HURUF=['#fff','var(--ink)','var(--ink)']
const roda=(cx,cy,r,S,pilih=null)=>{let i=0;return S.map((n,w)=>seq(n,()=>{const a=(i++)*Math.PI/6-Math.PI/2,b=a+Math.PI/6,m=a+Math.PI/12,x=t=>(cx+r*Math.cos(t)).toFixed(1),y=t=>(cy+r*Math.sin(t)).toFixed(1),ya=!pilih||pilih[w];return `<path d="M${cx} ${cy} L${x(a)} ${y(a)} A${r} ${r} 0 0 1 ${x(b)} ${y(b)} Z" fill="${ISI[w]}" fill-opacity="${ya?1:.14}" stroke="var(--ink)" stroke-width="${pilih?ya?2.8:.5:1.4}"/>`+teks(cx+.72*r*Math.cos(m),cy+.72*r*Math.sin(m)+4.5,'UKP'[w],tengah+` font-size="13" font-weight="${ya?700:400}" style="fill:${ya?HURUF[w]:'var(--ink)'}"`)}).join('')).join('')}
define('rodaLab','6.6',0,'poin-roda','Poin dua roda','Ubah poin setiap warna.',[
  [{a:1,b:-1,c:0},'Ungu +1, kuning −1','Di roda A kedua warna sama banyak, jadi rata-ratanya 0. Di roda B kuning lebih banyak, jadi rata-ratanya sedikit di bawah 0.','Coba 1, 1, −2'],
  [{a:1,b:1,c:-2},'Poin 1, 1, −2','Di roda A masih 0. Di roda B putih jauh lebih banyak, jadi rata-ratanya −3/4. Belum berhasil.','Coba 4, −5, 1'],
  [{a:4,b:-5,c:1},'Poin 4, −5, 1','Keduanya 0. Tidak ada warna yang poinnya 0, tetapi rata-ratanya 0 di kedua roda. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('a','Poin ungu',-6,6,1)+range('b','Poin kuning',-6,6,-1)+range('c','Poin putih',-6,6,0),({a,b,c})=>{
  const P=[a,b,c],A=sum(P),Q=2*a+3*b+7*c,f=(n,d)=>n===0?'0':(n<0?'−':'')+pecahan(Math.abs(n),d),nolA=A===0,nolB=Q===0,semua=!a&&!b&&!c,tulis=S=>S.map((n,i)=>`${n} × ${P[i]<0?`(${number(P[i])})`:number(P[i])}`).join(' + ')
  return [hint(`U: ungu, ${number(a)} poin. K: kuning, ${number(b)} poin. P: putih, ${number(c)} poin. Setiap bagian roda sama mungkin terpilih.`)+svg(312,178,roda(78,92,66,RODA_A)+roda(234,92,66,RODA_B)+teks(78,16,'roda A',tengah+' font-size="13"')+teks(234,16,'roda B',tengah+' font-size="13"'),`Roda A: 4 ungu, 4 kuning, 4 putih. Roda B: 2 ungu, 3 kuning, 7 putih.`)+metrics(['Rata-rata roda A',f(A,3),`(${tulis(RODA_A)}) ÷ 12`],['Rata-rata roda B',f(Q,12),`(${tulis(RODA_B)}) ÷ 12`]),
    semua?'Semua poin nol, jadi rata-ratanya pasti nol. Ini tidak memberi tahu apa-apa. Cari poin lain.':nolA&&nolB?'Impas di kedua roda. Kedua syarat bersama-sama meminta poin ungu 4 kali poin putih, dan poin kuning −5 kali poin putih. Jadi poin yang impas selalu kelipatan dari 4, −5, 1. Adanya poin ini berarti warnanya tidak lengkap untuk dua roda tersebut.':nolA?'Impas di roda A saja. Supaya roda B juga impas, perbandingan poinnya harus diubah.':nolB?'Impas di roda B saja. Supaya roda A juga impas, jumlah ketiga poin harus 0.':'Belum impas di roda mana pun. Mulailah dengan tiga poin yang jumlahnya 0, supaya roda A impas.']
}])

define('himpunanLab','6.6',0,'semua-himpunan','Semua himpunan','Pilih warna yang masuk ke kumpulan.',[
  [{u:1,k:0,p:0},'Hanya ungu','Empat bagian di roda A, dua bagian di roda B. Peluangnya berbeda, jadi “apakah ungu?” memberi petunjuk tentang rodanya.','Tambahkan putih'],
  [{u:1,k:0,p:1},'Ungu atau putih','Delapan bagian melawan sembilan. Hampir sama, tetapi tetap berbeda.','Masukkan semua warna'],
  [{u:1,k:1,p:1},'Semua warna','Dua belas bagian di kedua roda. Tentu saja sama, karena warnanya pasti salah satu dari tiga. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('u','Ungu',['Tidak','Ya'],1)+pick('k','Kuning',['Tidak','Ya'],0)+pick('p','Putih',['Tidak','Ya'],0),({u,k,p})=>{
  const P=[u,k,p],A=sum(P.map((v,i)=>v*RODA_A[i])),Q=sum(P.map((v,i)=>v*RODA_B[i])),n=u+k+p,nama=WARNA.filter((_,i)=>P[i])
  const semua=seq(8,j=>[j&1,j>>1&1,j>>2&1]).sort((a,b)=>sum(a)-sum(b)),T=semua.map(s=>({s,a:sum(s.map((v,i)=>v*RODA_A[i])),b:sum(s.map((v,i)=>v*RODA_B[i])),nama:sum(s)===0?'kosong':sum(s)===3?'semua':WARNA.filter((_,i)=>s[i]).join(', ')}))
  const y0=196,baris=T.map((t,i)=>{const y=y0+18+20*i,on=t.s.every((v,j)=>v===P[j]);return (on?kotak(4,y-14,304,19,'fill="var(--gold)" fill-opacity=".35" stroke="var(--contrast)" rx="4"'):'')+teks(12,y,t.nama,'font-size="13"')+teks(170,y,t.a,kanan+' font-size="13"')+teks(226,y,t.b,kanan+' font-size="13"')+teks(300,y,t.a===t.b?'sama':'beda',kanan+' font-size="13"'+(t.a===t.b?' font-weight="700"':''))}).join('')
  return [hint(`U: ungu, K: kuning, P: putih. Bagian yang dipilih bergaris tebal dan berhuruf tebal. Setiap angka di tabel menunjukkan berapa dari 12 bagian roda yang terpilih.`)+svg(312,364,roda(78,90,64,RODA_A,P)+roda(234,90,64,RODA_B,P)+teks(78,16,'roda A',tengah+' font-size="13"')+teks(234,16,'roda B',tengah+' font-size="13"')+teks(12,y0-2,'kumpulan','font-size="13" class="q"')+teks(170,y0-2,'roda A',kanan+' font-size="13" class="q"')+teks(226,y0-2,'roda B',kanan+' font-size="13" class="q"')+baris,`Kumpulan: ${n?daftar(nama):'kosong'}. Roda A ${A} dari 12, roda B ${Q} dari 12. Dari delapan kumpulan, hanya yang kosong dan yang memuat semua warna yang sama.`)+metrics(['Roda A',A===0||A===12?String(A/12):pecahan(A,12),`${A} dari 12 bagian`],['Roda B',Q===0||Q===12?String(Q/12):pecahan(Q,12),`${Q} dari 12 bagian`]),
    n===0?'Kumpulan kosong tidak pernah terjadi di roda mana pun. Sama, tetapi tidak berguna.':n===3?'Kumpulan ini selalu terjadi. Jadi satu-satunya statistik ancillary di sini adalah yang nilainya tidak pernah berubah.':`Peluangnya berbeda: ${A} dan ${Q} dari 12. Pertanyaan ini masih memberi petunjuk tentang roda yang dipakai.`]
}])

define('korelasiLab','6.6',0,'dua-ringkasan','V dan T berkorelasi?','Ganti ringkasan dan p.',[
  [{t:0,p:.5},'T = lampu pertama','Kalau lampu pertama padam, rata-rata V adalah −0,5. Kalau menyala, 0,5. Jadi V ikut naik bersama T.','Ganti T menjadi jumlah'],
  [{t:1,p:.5},'T = jumlah kedua lampu','Kalau jumlahnya 1, V sama mungkin bernilai 1 atau −1. Rata-rata V selalu 0, berapa pun T. Kovariansnya 0.','Ubah p menjadi 0,8'],
  [{t:1,p:.8},'Dengan p = 0,8','Peluang dan luas setiap lingkaran berubah, tetapi rata-rata V setelah T diketahui tetap 0. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('t','Ringkasan T',['X₁','X₁ + X₂'],0)+range('p','Peluang lampu menyala p',.05,.95,.5,'',.05),({t,p})=>{
  const q=1-p,D=[[0,0],[0,1],[1,0],[1,1]].map(([x,y])=>({n:`${x}${y}`,t:t?x+y:x,v:x-y,w:(x?p:q)*(y?p:q)})),B=datar(-.5,(t?2:1)+.5,-1.5,1.5,{tx:t?[0,1,2]:[0,1],ty:[-1,0,1],lx:t?'T = jumlah yang menyala':'T = lampu pertama',ly:'V = X₁ − X₂',h:250,kiri:40}),K=(t?[0,1,2]:[0,1]).map(s=>[s,t?0:s-p]),f=v=>number(Math.round(v*1e4)/1e4,4)
  return [hint(`1 berarti menyala, 0 padam. Hasil 10 berarti hanya lampu pertama yang menyala. Lingkaran: empat hasil yang mungkin. Luasnya sebanding dengan peluangnya, yang ditulis di bawah gambar. Belah ketupat kuning, di kiri setiap nilai T: tingginya adalah rata-rata V kalau T bernilai itu. Kedua lampu saling bebas, masing-masing menyala dengan peluang ${number(p)}.`)+svg(312,296,garis(40,B.Y(0),300,B.Y(0),'stroke="var(--line)"')+B.sumbu+D.map(d=>{const r=26*Math.sqrt(d.w),x=B.X(d.t),y=B.Y(d.v);return `<circle class="hasil" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="var(--accent)" fill-opacity=".5"/>`+teks(x+27,y-(d.v===0?6:-4),d.n,'font-size="13"')}).join('')+K.map(([s,v])=>{const x=B.X(s)-32,y=B.Y(v);return `<path d="M${x.toFixed(1)} ${(y-7).toFixed(1)} l7 7 l-7 7 l-7 -7 z" fill="var(--gold)" stroke="var(--contrast)" stroke-width="1.8"/>`}).join('')+D.map((d,i)=>teks(42+76*i,270,d.n,tengah+' font-size="13" class="q"')+teks(42+76*i,288,f(d.w),tengah+' font-size="14" font-weight="700"')).join(''),`Peluang: ${D.map(d=>`${d.n} ${f(d.w)}`).join(', ')}. Rata-rata V setelah T diketahui: ${K.map(([s,v])=>`${f(v)} kalau T = ${s}`).join(', ')}.`)+metrics(['Rata-rata V','0','untuk semua p'],['Kovarians V dan T',t?'0':f(p*q),t?'untuk semua p':'= p(1 − p)'],['Peluang V = 0',f(p*p+q*q),'bergantung pada p']),
    t?'Jumlahnya cukup, jadi rata-rata V setelah T diketahui tidak memuat p. Rata-rata V sendiri 0 untuk semua p. Karena jumlahnya juga lengkap, rata-rata V harus 0 untuk setiap nilai T.':'Lampu pertama lengkap, tetapi tidak cukup. Rata-rata V setelah T diketahui adalah X₁ − p. Angka p masih ada di dalamnya, dan V berkorelasi dengan T.']
}])

const LAMPU=seq(8,i=>[i>>2&1,i>>1&1,i&1]).sort((a,b)=>sum(a)-sum(b)),RINGKAS=[['Selalu 0',()=>'0'],['Genap atau ganjil',x=>sum(x)%2?'ganjil':'genap'],['Jumlah',x=>String(sum(x))],['Jumlah dan lampu pertama',x=>`${sum(x)}; ${x[0]}`],['Seluruh catatan',x=>x.join('')]]
define('perluLab','6.6',0,'perlu-atau-cukup','Perlu atau cukup','Ganti ringkasannya.',[
  [{r:4},'Seluruh catatan','Setiap catatan punya kelompok sendiri. Tidak ada yang hilang, jadi cukup. Tetapi orang yang hanya tahu jumlahnya tidak bisa menulis ulang catatan ini, jadi tidak perlu.','Ganti menjadi genap atau ganjil'],
  [{r:1},'Genap atau ganjil','Siapa pun yang tahu jumlahnya bisa menjawab, jadi perlu. Tetapi 000 dan 110 tercampur, padahal petunjuknya tentang p berbeda. Tidak cukup.','Ganti menjadi jumlah'],
  [{r:2},'Jumlah','Perlu dan cukup. Inilah ringkasan cukup minimal. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('r','Ringkasan',RINGKAS.map(r=>r[0]),4),({r})=>{
  const f=RINGKAS[r][1],G=new Map;for(const x of LAMPU){const k=f(x);if(!G.has(k))G.set(k,[]);G.get(k).push(x)}
  const K=[...G],cukup=K.every(([,a])=>new Set(a.map(sum)).size===1),perlu=seq(4,s=>new Set(LAMPU.filter(x=>sum(x)===s).map(f)).size===1).every(Boolean),h=24+26*K.length
  return [hint('Tiga lampu, 1 berarti menyala. Setiap baris satu kelompok. '+(r===4?'Di kiri hanya nomor baris.':'Di kiri nilai ringkasannya.')+' Warna kartu menunjukkan jumlah yang menyala: makin gelap, makin banyak.')+svg(312,h+4,K.map(([k,a],i)=>{const y=8+26*i;return teks(42,y+16,r===4?i+1+'.':k,kanan+' font-size="13"')+kotak(47,y-1,a.length*32+4,24,'fill="none" stroke="var(--ink)" rx="5"')+a.map((x,j)=>{const s=sum(x);return kotak(50+32*j,y+2,29,18,`fill="var(--accent)" fill-opacity="${[0,.18,.4,1][s]}" stroke="var(--edge)" rx="3"`)+teks(64.5+32*j,y+15.5,x.join(''),tengah+` font-size="13" style="fill:${s===3?'#fff':'var(--ink)'}"`)}).join('')}).join(''),`${K.length} kelompok: ${K.map(([,a])=>a.map(x=>x.join('')).join(' ')).join('; ')}.`)+metrics(['Cukup?',cukup?'✓ ya':'✗ tidak',cukup?'jumlahnya sama di setiap baris':'ada baris dengan jumlah berbeda'],['Perlu?',perlu?'✓ ya':'✗ tidak',perlu?'bisa dihitung dari jumlahnya':'tidak bisa dihitung dari jumlahnya']),
    cukup&&perlu?'Perlu dan cukup, jadi cukup minimal. Setiap baris memuat semua catatan dengan jumlah yang sama, dan hanya itu.':cukup?'Cukup, tetapi berlebihan. Catatan dengan jumlah yang sama masih terpisah di beberapa baris.':r===0?'Perlu, karena angka 0 bisa ditulis siapa saja. Tetapi semua petunjuk tentang p hilang.':'Perlu, tetapi tidak cukup. Kelompoknya terlalu besar.']
}])

define('rasioLab','6.6',0,'rasio-dua-normal','Rasio dua normal','Ubah kedua data.',[
  [{a:0,b:1},'Data 0 dan 1','Data pertama cocok dengan pusat 0, data kedua cocok dengan pusat 1. Keduanya seimbang, jadi rasionya 1.','Jauhkan menjadi −1 dan 2'],
  [{a:-1,b:2},'Data −1 dan 2','Kedua kepadatan gabungan jauh lebih kecil. Tetapi jumlah datanya tetap 1, dan rasionya tetap 1.','Ganti menjadi 1 dan 1'],
  [{a:1,b:1},'Data 1 dan 1','Jumlahnya 2. Sekarang pusat 1 lebih cocok, sekitar 2,72 kali. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('a','Data pertama x₁',-2,3,0,'',.5)+range('b','Data kedua x₂',-2,3,1,'',.5),({a,b})=>{
  const f=t=>gauss(a-t)*gauss(b-t),F0=f(0),F1=f(1),s=a+b,R=Math.exp(s-1),B=bidang(-4,5,.42,{tx:[-4,-2,0,2,4],ty:[0,.2,.4],lab:'nilai data',h:200,kiri:38})
  return [hint('Setiap kurva adalah kepadatan satu pengukuran, dengan simpangan baku 1. Garis penuh: pusat θ = 0. Garis putus-putus: pusat θ = 1. Titik penuh: data pertama. Lingkaran besar: data kedua. Kedua data saling bebas, jadi f₀ adalah hasil kali dua tinggi kurva pusat 0, dan f₁ hasil kali dua tinggi kurva pusat 1. Rasionya dihitung sebelum f₀ dan f₁ dibulatkan.')+svg(312,200,B.latar+kurva(x=>gauss(x),B.X,B.Y,-4,5,undefined,180)+kurva(x=>gauss(x-1),B.X,B.Y,-4,5,PUTUS,180)+B.sumbu+`<circle cx="${B.X(b).toFixed(1)}" cy="${B.Y(0).toFixed(1)}" r="9" fill="none" stroke="var(--contrast)" stroke-width="2.4"/>`+titik(B.X(a),B.Y(0),true,'var(--accent)',5),`Dua kurva normal dengan pusat 0 dan 1. Data ${number(a)} dan ${number(b)}. Jumlahnya ${number(s)}.`)+metrics(['f₀, pusat 0',bulatTepat(F0),'kepadatan gabungan'],['f₁, pusat 1',bulatTepat(F1),'kepadatan gabungan'],['f₁ ÷ f₀',s===1?'1':'≈ '+penting(R,4),`e pangkat (${number(s)} − 1)`]),
    `Jumlah datanya ${number(s)}, rata-ratanya ${number(s/2,2)}. Semua pasangan dengan jumlah ${number(s)} memberi rasio yang sama. ${s===1?'Kedua pusat sama cocoknya.':s>1?'Pusat 1 lebih cocok.':'Pusat 0 lebih cocok.'}`]
}])
// Baris ringkas di atas pengatur ditulis learn.js sebagai "nama = nilai". Kalau nilainya hampiran atau batas, tanda samanya dibuang.
const rapikanStatus=new MutationObserver(M=>{for(const e of new Set(M.map(m=>m.target.nodeType===1?m.target:m.target.parentElement))){if(!e?.classList.contains('peek'))continue;const a=e.textContent,b=a.replace(/ = ([≈<>])/g,' $1');if(a!==b)e.textContent=b}})
if($('main'))rapikanStatus.observe($('main'),{childList:true,subtree:true})
init()
