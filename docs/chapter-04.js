'use strict'
// Alat gambar dan angka yang dipakai semua kegiatan Bab 4.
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

// Bidang x–y untuk pasangan nilai. Judul sumbu tegak ditulis di kiri atas.
const datar=(ax,bx,ay,by,{tx=[],ty=[],lx='x',ly='y',h=240,kiri=40,ujung=300,atasY=24,fx=number,fy=number,kisi=false}={})=>{
  const X=skala(ax,bx,kiri,ujung),Y=skala(ay,by,h-42,atasY),d=h-42
  return {X,Y,h,d,kisi:kisi?tx.map(v=>garis(X(v),d,X(v),atasY,'stroke="var(--line)"')).join('')+ty.map(v=>garis(kiri,Y(v),ujung,Y(v),'stroke="var(--line)"')).join(''):'',
    sumbu:garis(kiri,d,ujung,d,'stroke="var(--ink)"')+garis(kiri,d,kiri,atasY,'stroke="var(--ink)"')+tx.map(v=>garis(X(v),d,X(v),d+5,'stroke="var(--ink)"')+teks(Math.min(X(v),310-fx(v).length*3.7),d+20,fx(v),tengah+' font-size="13"')).join('')+ty.map(v=>garis(kiri-5,Y(v),kiri,Y(v),'stroke="var(--ink)"')+teks(kiri-8,Y(v)+4.5,fy(v),kanan+' font-size="13"')).join('')+teks((kiri+ujung)/2,h-4,lx,tengah+' font-size="13" class="q"')+teks(4,13,ly,'font-size="13" class="q"')}
}
const poligon=(P,X,Y,o)=>P.length?`<path d="M${P.map(([x,y])=>X(x).toFixed(1)+' '+Y(y).toFixed(1)).join('L')}Z" ${o}/>`:''
// Peta kepadatan: kotak kecil yang makin gelap kalau kepadatannya makin besar. dalam(x, y) menentukan kotak yang digambar.
const petaPadat=(f,X,Y,ax,bx,ay,by,n,m,maks,dalam=()=>true)=>seq(n,i=>seq(m,j=>{const x=ax+(i+.5)*(bx-ax)/n,y=ay+(j+.5)*(by-ay)/m,v=Math.min(1,f(x,y)/maks);return v>.0005&&dalam(x,y)?kotak(X(ax+i*(bx-ax)/n),Y(ay+(j+1)*(by-ay)/m),X((bx-ax)/n)-X(0)+.3,Y(0)-Y((by-ay)/m)+.3,`fill="var(--accent)" fill-opacity="${(.06+.8*v).toFixed(3)}"`):''}).join('')).join('')
// Sampul Bab 4: delapan hari, dua catatan. Pasangannya dibuka, dipisah, lalu dipasangkan dengan cara lain.
labs.payung=root=>{
  root.innerHTML='<div class="kicker">Catatan 8 hari</div><div role="status" aria-atomic="true"></div><div class="btns"><button type="button" class="go"></button></div>'
  const H=[1,1,1,0,1,0,0,0],A=[1,1,0,0,1,1,0,0],B=[1,0,0,1,0,1,1,0],next=$('button',root)
  const awan=(x,y,h)=>h?`<path d="M${x-10} ${y+3}a6 6 0 0 1 2-11a8 8 0 0 1 15 2a5 5 0 0 1 2 9z" fill="var(--accent)"/>`+[-6,1,8].map(d=>garis(x+d,y+7,x+d-3,y+14,'stroke="var(--accent)" stroke-width="2"')).join(''):`<circle cx="${x}" cy="${y+1}" r="6.5" fill="var(--gold)" stroke="var(--contrast)" stroke-width="1.5"/>`+seq(8,i=>{const t=i*Math.PI/4;return garis(x+9.5*Math.cos(t),y+1+9.5*Math.sin(t),x+13*Math.cos(t),y+1+13*Math.sin(t),'stroke="var(--contrast)" stroke-width="1.5"')}).join('')
  const payung=(x,y,p)=>p?`<path d="M${x-13} ${y+2}a13 12 0 0 1 26 0z" fill="var(--contrast)"/><path d="M${x} ${y+2}v9a3.5 3.5 0 0 0 7 0" fill="none" stroke="var(--contrast)" stroke-width="2"/>`:`<path d="M${x-7} ${y-5}l14 14M${x+7} ${y-5}l-14 14" stroke="var(--muted)" stroke-width="2"/>`
  const pasangan=P=>H.map((h,i)=>{const x=4+76*(i%4),y=2+76*Math.floor(i/4),basah=h&&!P[i];return kotak(x,y,70,70,`rx="9" fill="${basah?'#fff6e0':'#fff'}" stroke="${basah?'var(--contrast)':'var(--line)'}" stroke-width="${basah?2.5:1.2}"`)+teks(x+35,y+19,'Hari '+(i+1),tengah+' font-size="13"')+awan(x+19,y+42,h)+payung(x+51,y+42,P[i])}).join('')
  // Setelah dipisah hanya ada satu gambar dan satu hitungan per baris, supaya tidak terbaca sebagai pasangan baru.
  const pisah=[['4 hari hujan','dari 8 hari',x=>awan(x,0,1)],['4 hari membawa payung','dari 8 hari',x=>payung(x,0,1)]].map(([n,k,g],r)=>{const y=4+76*r;return kotak(4,y,298,66,'rx="9" fill="#fff" stroke="var(--line)" stroke-width="1.2"')+`<g transform="translate(40 ${y+34}) scale(1.35)">${g(0)}</g>`+teks(78,y+30,n,'font-size="17" font-weight="700"')+teks(78,y+50,k,'font-size="14"')}).join('')
  const isi=[
    [pasangan(A),'1 hari hujan tanpa payung','Setiap kotak adalah satu hari: kiri cuaca, kanan payung. Silang berarti tidak membawa payung. Kotak bertepi tebal: hujan tanpa payung.','Pisahkan catatannya','Delapan hari. Hujan di hari 1, 2, 3, dan 5. Payung dibawa di hari 1, 2, 5, dan 6. Hari 3 hujan tanpa payung.'],
    [pisah,'0 sampai 4 hari hujan tanpa payung','Kedua hitungan masih ada, tetapi pasangannya hilang. Sekarang kamu tidak bisa tahu angka yang mana.','Coba pasangan lain','Dua hitungan terpisah: 4 hari hujan dan 4 hari membawa payung, masing-masing dari 8 hari.'],
    [pasangan(B),'3 hari hujan tanpa payung','Tetap 4 hari hujan dan 4 hari membawa payung. Tetapi dengan pasangan ini ada 3 hari hujan tanpa payung, bukan 1.','Kembali ke catatan asli','Delapan hari dengan pasangan lain. Hujan di hari 1, 2, 3, dan 5. Payung dibawa di hari 1, 4, 6, dan 7. Hari 2, 3, dan 5 hujan tanpa payung.']]
  function show(k){
    $('[role=status]',root).innerHTML=svg(306,150,isi[k][0],isi[k][4])+`<div class="tumpuk">${isi.map((s,i)=>`<div class="tally3"${i===k?'':' aria-hidden="true"'}><b>${s[1]}</b><small>${s[2]}</small></div>`).join('')}</div>`
    next.textContent=isi[k][3];next.onclick=()=>show((k+1)%3)
  }
  show(0)
}
// §4.1 Distribusi gabungan dan marginal
const cacahDadu=(x,y)=>{const i=(x+y)/2,j=(x-y)/2;return y<0||!Number.isInteger(i)||i>6||j<1?0:y===0?1:2}
// Tabel 4.1.1: kolom jumlah 2..12, baris selisih 0..5. terang(x, y) memilih sel yang ditandai.
const tabelDadu=(terang,alt)=>{
  const X=x=>40+(x-2)*24.4,Y=y=>30+y*23;let s=teks(172,12,'jumlah x',tengah+' font-size="13" class="q"')+teks(2,12,'selisih y','font-size="13" class="q"')
  for(let x=2;x<=12;x++)s+=teks(X(x)+12,26,x,tengah+' font-size="13"')
  for(let y=0;y<6;y++){s+=teks(28,Y(y)+17,y,kanan+' font-size="13"');for(let x=2;x<=12;x++){const n=cacahDadu(x,y),t=terang(x,y);s+=kotak(X(x),Y(y),24.4,23,`fill="${t?'var(--gold)':n?'var(--selected)':'#fff'}" stroke="${t?'var(--contrast)':'var(--line)'}" stroke-width="${t?2:1}"`)+(n||t?teks(X(x)+12.2,Y(y)+16,n,tengah+` font-size="13"${n?' font-weight="700"':''}`):'')}}
  return svg(312,172,s,alt)
}
define('selDadu','4.1',0,'sel-dadu','Isi sel','Pilih jumlah dan selisih.',[
  [{x:5,y:3},'Jumlah 5, selisih 3','Dua hasil cocok: 4 lalu 1, dan 1 lalu 4. Jadi f(5, 3) = 2/36 = 1/18.','Ganti ke jumlah 6, selisih 0'],
  [{x:6,y:0},'Jumlah 6, selisih 0','Hanya 3 dan 3 yang cocok. Menukar kedua dadu tidak memberi hasil baru. Jadi f(6, 0) = 1/36.','Coba jumlah 5, selisih 2'],
  [{x:5,y:2},'Sel yang kosong','Tidak ada hasil yang cocok. Jumlah ganjil selalu datang bersama selisih ganjil. Tekan “Atur sendiri” untuk mencari sel kosong yang lain.']
],()=>[range('x','Jumlah x',2,12,5)+range('y','Selisih y',0,5,3),({x,y})=>{
  const n=cacahDadu(x,y),hasil=[];let s=teks(172,12,'dadu kedua',tengah+' font-size="13" class="q"')+teks(2,12,'dadu pertama','font-size="13" class="q"')
  for(let j=1;j<=6;j++)s+=teks(50+(j-.5)*42,28,j,tengah+' font-size="13"')
  for(let i=1;i<=6;i++){s+=teks(40,32+(i-1)*25+17,i,kanan+' font-size="13"');for(let j=1;j<=6;j++){const c=i+j===x&&Math.abs(i-j)===y;if(c)hasil.push(`(${i}, ${j})`);s+=kotak(50+(j-1)*42,32+(i-1)*25,42,25,`fill="${c?'var(--gold)':'#fff'}" stroke="${c?'var(--contrast)':'var(--line)'}" stroke-width="${c?2:1}"`)+teks(50+(j-.5)*42,32+(i-1)*25+17,(i+j)+'; '+Math.abs(i-j),tengah+` font-size="13"${c?' font-weight="700"':' class="q"'}`)}}
  const atasnya=(x+y)/2,sebab=(x+y)%2?'Jumlah dan selisih dua bilangan bulat selalu sama-sama genap atau sama-sama ganjil.':atasnya>6?`Dadu yang lebih besar harus menunjukkan ${atasnya}, padahal paling besar 6.`:`Dadu yang lebih kecil harus menunjukkan ${number((x-y)/2)}, padahal paling kecil 1.`
  return [hint('Gambar pertama: 36 hasil. Isi kotaknya jumlah; selisih. Gambar kedua: banyaknya hasil untuk setiap pasangan. Bagi dengan 36 untuk mendapat peluang. Sel kosong berarti 0.')+'<div class="berdampingan">'+svg(312,186,s,`Tiga puluh enam hasil dua dadu. ${n?`Yang cocok: ${daftar(hasil)}.`:'Tidak ada yang cocok.'}`)+tabelDadu((a,b)=>a===x&&b===y,`Tabel banyaknya hasil. Sel jumlah ${x} dan selisih ${y} berisi ${n}.`)+'</div>'+metrics(['Hasil yang cocok',n,'dari 36'],[`f(${x}, ${y})`,n?pecahan(n,36):'0',n?'≈ '+number(n/36,4):'']),
    n?`${daftar(hasil)} memberi jumlah ${x} dan selisih ${y}.`:sebab]
}])

define('marginalDadu','4.1',0,'marginal-dadu','Satu angka saja','Pilih angka dan nilainya.',[
  [{a:0,k:1},'Selisih 1, jumlah berapa pun','Lima sel di baris itu masing-masing berisi 2 hasil. Jumlahnya 10 dari 36.','Ganti ke jumlah 7'],
  [{a:1,k:7},'Jumlah 7, selisih berapa pun','Sekarang yang dijumlahkan satu kolom: 2 + 2 + 2 = 6 dari 36.','Ganti ke jumlah 12'],
  [{a:1,k:12},'Jumlah 12','Kolom ini hanya berisi satu hasil, yaitu 6 dan 6. Tekan “Atur sendiri” untuk mencoba nilai lain.']
],()=>[pick('a','Angka yang ingin diketahui',['Selisih Y','Jumlah X'],0)+range('k','Nilai yang dipilih',0,12,1),({a,k})=>{
  const X=+a===1,N=X?seq(13,i=>sum(seq(6,y=>cacahDadu(i,y)))):seq(6,y=>sum(seq(11,i=>cacahDadu(i+2,y)))),n=N[k]||0,isi=(X?seq(6,y=>cacahDadu(k,y)):seq(11,i=>cacahDadu(i+2,k))).filter(v=>v),P=X?N.slice(2).map(v=>v/36):N.map(v=>v/36),nama=X?'jumlah':'selisih'
  return [hint(`Tabel: banyaknya hasil untuk setiap pasangan, dari 36. Diagram batang: peluang marginal ${X?'X, yaitu jumlah':'Y, yaitu selisih'}.`)+'<div class="berdampingan">'+tabelDadu((x,y)=>(X?x:y)===+k&&cacahDadu(x,y)>0,`Tabel banyaknya hasil. ${X?'Kolom jumlah':'Baris selisih'} ${k} berisi ${n} hasil.`)+petaBatang(P,X?2:0,{lab:nama,h:170,warna:v=>v===+k?EMAS:UNGU,alt:`Peluang marginal ${nama}. Nilai ${k} berpeluang ${n} per 36.`})+'</div>'+metrics(['Jumlah hasil',n,'dari 36'],[`f${X?'ₓ':'ᵧ'}(${k})`.replace('fₓ','f<sub>X</sub>').replace('fᵧ','f<sub>Y</sub>'),n?pecahan(n,36):'0',n?'≈ '+number(n/36,4):'']),
    n?`${isi.length>1?isi.join(' + ')+' = ':''}${n} hasil dengan ${nama} ${k}. Pembaginya tetap 36, karena tidak ada hasil yang disisihkan.`:`${X?'Jumlah':'Selisih'} ${k} tidak mungkin terjadi dengan dua dadu. Peluangnya 0.`]
}])

define('geserSel','4.1',0,'geser-sel','Marginal tidak cukup','Geser isi satu sel.',[
  [{k:2},'Tabel pertama','Baris atas berisi 4 titik dan kolom kiri berisi 6 titik. Peluang X = Y adalah 6/12. Sesudah ini dua titik bergerak berlawanan: satu titik atas ke kanan dan satu titik bawah ke kiri.','Pindahkan dua titik'],
  [{k:1},'Tabel kedua','Satu titik atas pindah ke kanan, satu titik bawah pindah ke kiri. Kedua kotak X = Y masing-masing kehilangan satu titik, jadi isinya turun dari 6 ke 4 dan peluangnya 4/12. Jumlah di pinggir sama persis, karena kedua gerakan saling mengimbangi.','Kosongkan sel kiri atas'],
  [{k:0},'Sel kiri atas kosong','Dua gerakan itu diulang sekali lagi. Jumlah di pinggir masih sama. Peluang X = Y tinggal 2/12. Tekan “Atur sendiri” untuk mencoba semuanya.']
],()=>[range('k','Titik di sel (0, 0)',0,4,2),({k})=>{
  const T=[[k,4-k],[6-k,2+k]],X=j=>62+j*88,Y=i=>34+i*66;let s=teks(106,14,'y = 0',tengah+' font-size="14"')+teks(194,14,'y = 1',tengah+' font-size="14"')+teks(274,14,'jumlah',tengah+' font-size="13" class="q"')
  T.forEach((r,i)=>{s+=teks(50,Y(i)+36,'x = '+i,kanan+' font-size="14"');r.forEach((n,j)=>{const sama=i===j;s+=kotak(X(j),Y(i)-8,84,62,`fill="${sama?'#fff6e0':'#fff'}" stroke="${sama?'var(--contrast)':'var(--edge)'}" stroke-width="${sama?2:1}"`)+seq(n,q=>`<circle cx="${X(j)+18+24*(q%3)}" cy="${Y(i)+8+28*Math.floor(q/3)}" r="7" fill="var(--accent)"/>`).join('')});s+=teks(274,Y(i)+30,sum(r),tengah+' font-size="17" font-weight="700"')})
  s+=teks(50,178,'jumlah',kanan+' font-size="13" class="q"')+[0,1].map(j=>teks(X(j)+42,179,T[0][j]+T[1][j],tengah+' font-size="17" font-weight="700"')).join('')+teks(274,179,12,tengah+' font-size="17" font-weight="700"')
  return [hint('Satu titik berpeluang 1/12. Dua kotak bertepi tebal adalah sel dengan X = Y: keduanya 0, atau keduanya 1.')+svg(312,188,s,`Tabel dua kali dua. Baris x = 0 berisi ${k} dan ${4-k}. Baris x = 1 berisi ${6-k} dan ${2+k}. Jumlah baris 4 dan 8, jumlah kolom 6 dan 6.`)+metrics(['P(X = Y)',pecahan(2+2*k,12),`${k} + ${2+k} = ${2+2*k} dari 12`],['P(X = 0) dan P(Y = 0)','1/3 dan 1/2','tidak berubah']),
    `Isi selnya berubah, tetapi jumlah baris tetap 4 dan 8, dan jumlah kolom tetap 6 dan 6.${k===2?'':` Dibanding tabel pertama, ${Math.abs(k-2)} titik atas pindah ke ${k<2?'kanan':'kiri'} dan ${Math.abs(k-2)} titik bawah pindah ke ${k<2?'kiri':'kanan'}.`}${k===2?' Tabel ini bisa dibuat dari dua dadu: X = 1 kalau dadu pertama lebih dari 2, Y = 1 kalau dadu kedua genap.':''}`]
}])

// P(X + Y ≥ c) dan luas daerahnya untuk kepadatan 6xy² di persegi satuan.
const massaKanan=c=>{if(c<=1)return 1-c**5/10;const F=y=>y**3-(c*c*y**3-c*y**4*1.5+.6*y**5);return F(1)-F(c-1)}
define('massaLuas','4.1',0,'massa-luas','Luas dan peluang','Geser garis batas.',[
  [{c:1},'Garis tepat di tengah','Luasnya separuh persegi. Tetapi peluangnya 0,9, karena kepadatan di kanan atas jauh lebih besar.','Geser garis ke c = 1,5'],
  [{c:1.5},'Sudut kanan atas','Luasnya tinggal 0,125. Peluangnya masih sekitar 0,4344.','Geser garis ke c = 0,5'],
  [{c:.5},'Sudut kiri bawah terpotong','Yang dibuang juga seluas 0,125. Tetapi peluang yang hilang hanya sekitar 0,0031. Tekan “Atur sendiri” untuk menggeser garisnya.']
],()=>[range('c','Batas c',0,2,1,'',.1),({c})=>{
  const D=datar(0,1,0,1,{tx:[0,.5,1],ty:[0,.5,1],h:270,kiri:44,ujung:248}),{X,Y}=D,m=massaKanan(c),L=c<=1?1-c*c/2:(2-c)**2/2
  const luar=c<=0?[]:c<=1?[[0,0],[c,0],[0,c]]:[[0,0],[1,0],[1,c-1],[c-1,1],[0,1]],ujung=c<=1?[[c,0],[0,c]]:[[1,c-1],[c-1,1]]
  return [hint('Kepadatan 6xy². Makin gelap, makin besar. Bagian yang diburamkan tidak dihitung.')+svg(312,270,petaPadat((x,y)=>6*x*y*y,X,Y,0,1,0,1,16,16,6)+poligon(luar,X,Y,'fill="#fff" fill-opacity=".74"')+kotak(X(0),Y(1),X(1)-X(0),Y(0)-Y(1),'fill="none" stroke="var(--edge)"')+garis(X(ujung[0][0]),Y(ujung[0][1]),X(ujung[1][0]),Y(ujung[1][1]),'stroke="var(--contrast)" stroke-width="3"')+D.sumbu,`Persegi satuan dengan kepadatan yang membesar ke kanan atas. Garis x + y = ${number(c,1)}. Peluang di kanan atas garis ${m===0?'0':lisan(m)}, luasnya ${number(L,4)}.`)+kunci([['Garis x + y = c','var(--contrast)']])+metrics([`P(X + Y ≥ ${number(c,1)})`,m===1||m===0?m:m>.99995?number(m,6):bulatkan(m,4),'peluang'],['Luas daerah',bulatkan(L,4),'dari luas persegi 1']),
    c===0?'Seluruh persegi dihitung. Peluang dan luasnya sama-sama 1.':c===2?'Garisnya hanya menyentuh sudut. Peluang dan luasnya sama-sama 0.':`Peluang dan luas berbeda. Peluang menjumlahkan kepadatan dikali luas kotak kecil, sedangkan luas menghitung semua kotak sama.`]
}])

// Tinggi irisan dikali lebar kecil memberi hampiran peluang satu pita tegak.
const pita=v=>`Pita tegak selebar 0,01 di sini berpeluang kira-kira ${number(v,4)} × 0,01 ≈ ${number(v*.01,4)}.`
define('segitiga','4.1',0,'segitiga','Batas irisan','Geser irisan tegak.',[
  [{d:0,x:.2},'Irisan di x = 0,2','Di dalam segitiga kecil, y berjalan dari garis y = x sampai garis x + y = 1. Di sini dari 0,2 sampai 0,8.','Geser irisan ke x = 0,5'],
  [{d:0,x:.5},'Irisan di x = 0,5','Kedua garis bertemu di y = 0,5. Panjang irisannya 0, jadi tingginya di gambar kedua juga 0. Di kanan titik ini segitiganya habis. Karena itu x hanya berjalan sampai ½.','Ganti ke bagian sisanya'],
  [{d:1,x:.2},'Bagian sisanya','Irisannya mulai dari 0,8 dan tidak punya batas atas. Batas bawahnya berganti di x = ½. Lebih mudah menghitung segitiga kecil, lalu menguranginya dari 1. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('d','Bagian yang dihitung',['x + y kurang dari 1','x + y paling sedikit 1'],0)+range('x','Letak irisan x',.05,2,.2,'',.05),({d,x})=>{
  const A=+d===1,D=datar(0,2.5,0,3,{tx:[0,1,2],ty:[0,1,2,3],h:246,kiri:36,ujung:300}),{X,Y}=D,bw=A?Math.max(x,1-x):x,at=A?Infinity:1-x,ada=A||x<.5,I=t=>A?Math.exp(-Math.max(t,1-t)):t<.5?Math.exp(-t)-Math.exp(t-1):0,v=I(x),tot=A?2*Math.exp(-.5)-Math.exp(-1):1-2*Math.exp(-.5)+Math.exp(-1)
  const daerah=A?[[0,1],[.5,.5],[2.5,2.5],[2.5,3],[0,3]]:[[0,0],[.5,.5],[0,1]]
  const g1=svg(312,246,petaPadat((a,b)=>Math.exp(-b),X,Y,0,2.5,0,3,25,30,1,(a,b)=>b>a-.15)+poligon([[0,0],[2.5,2.5],[2.5,0]],X,Y,'fill="#fff"')+poligon(daerah,X,Y,'fill="var(--gold)" fill-opacity=".42" stroke="var(--contrast)" stroke-width="1.5"')+garis(X(0),Y(0),X(2.5),Y(2.5),'stroke="var(--accent)" stroke-width="2"')+garis(X(0),Y(1),X(1),Y(0),'stroke="var(--contrast)" stroke-width="2"')+(ada?garis(X(x),Y(bw),X(x),Y(Math.min(3,at)),'stroke="var(--ink)" stroke-width="5"')+titik(X(x),Y(bw),true,'var(--ink)',5)+(A?`<path d="M${X(x).toFixed(1)} ${(Y(3)-8).toFixed(1)}l-6 10h12z" fill="var(--ink)"/>`:titik(X(x),Y(at),true,'var(--ink)',5)):x===.5?titik(X(.5),Y(.5),true,'var(--ink)',5):'')+D.sumbu+teks(X(1.72),Y(1.45),'y = x','font-size="13"')+teks(X(.86),Y(.28),'x + y = 1','font-size="13"'),`Daerah di atas garis y = x. ${ada?`Irisan di x = ${number(x,2)} mulai dari y = ${number(bw,2)} ${A?'ke atas tanpa batas':'sampai y = '+number(at,2)}.`:x===.5?'Di x = 0,5 irisannya hanya satu titik, yaitu y = 0,5.':'Tidak ada irisan di x ini.'}`)
  const m=A?.8:1,E=bidang(0,2.5,m,{tx:[0,.5,1,1.5,2,2.5],ty:[0,m/2,m],lab:'x',h:150,kiri:36})
  const g2=svg(312,150,E.latar+luasan(I,E.X,E.Y,0,A?2.5:.5,'fill="var(--gold)" fill-opacity=".6" stroke="var(--contrast)" stroke-width="1.5"',200)+E.sumbu+garis(E.X(x),E.Y(0),E.X(x),E.Y(v),'stroke="var(--ink)" stroke-width="4"')+titik(E.X(x),E.Y(v),true,'var(--ink)',4.5),`Hasil integral terhadap y untuk setiap x. Di x = ${number(x,2)} tingginya ${number(v,4)}.`)
  return [hint(`Gambar pertama: biru adalah kepadatan, kuning bagian yang dihitung. ${A?'Bagian kuning berlanjut ke atas dan ke kanan, di luar gambar.':'Segitiga kuning tertutup, jadi seluruhnya terlihat. Hanya bagian biru yang berlanjut di luar gambar.'} Gambar kedua: untuk setiap x, kepadatan di irisan itu dijumlahkan ke arah y. Tingginya bukan peluang. ${A?`Luas kuning yang terlihat sekitar ${number(tot-Math.exp(-2.5),4)}. Di kanan x = 2,5 masih ada ekor seluas sekitar ${number(Math.exp(-2.5),4)}. Peluang seluruhnya adalah jumlah keduanya.`:'Luas kuningnya adalah peluang.'}`)+'<div class="berdampingan">'+g1+g2+'</div>'+metrics(['Tinggi di gambar kedua',v===0?'0':'≈ '+number(v,4),`di x = ${number(x,2)}`],['Peluang seluruhnya','≈ '+number(tot,4),A?'2e<sup>−1/2</sup> − e<sup>−1</sup>':'1 − 2e<sup>−1/2</sup> + e<sup>−1</sup>']),
    A?(x<.5?`Untuk x = ${number(x,2)}, y mulai dari 1 − x = ${number(1-x,2)}.`:`Untuk x = ${number(x,2)}, y mulai dari x sendiri, yaitu ${number(x,2)}.`)+' Tidak ada batas atas. '+pita(v):x<.5?`Untuk x = ${number(x,2)}, y berjalan dari ${number(x,2)} sampai ${number(1-x,2)}. `+pita(v):x===.5?'Untuk x = 0,5, kedua batas y sama-sama 0,5. Panjang irisannya 0, jadi tingginya 0.':`Untuk x = ${number(x,2)}, tidak ada y yang memenuhi kedua syarat. Tingginya 0.`]
}])
// §4.2 Distribusi bersyarat dan kebebasan
const KEDAI=[[2,2,0],[3,4,3],[0,0,4]],HARGA=[10,20,30]
const NILAI=[['0 topping','1 topping','2 topping'],['10 ribu','20 ribu','30 ribu']]
define('saringTabel','4.2',0,'saring','Saring tabel','Pilih yang diketahui.',[
  [{a:0,k:0},'Tanpa topping','Dari 18 pembeli, tinggal 4. Dua membayar 10 ribu dan dua membayar 20 ribu. Jadi peluangnya masing-masing 1/2.','Ganti ke satu topping'],
  [{a:0,k:1},'Satu topping','Sekarang 10 pembeli tersisa. Peluang membayar lebih dari 10 ribu adalah (4 + 3)/10 = 7/10.','Balik: bayarannya 30 ribu'],
  [{a:1,k:2},'Yang diketahui bayarannya','Kolom 30 ribu berisi 7 pembeli. Tiga memesan satu topping dan empat memesan dua. Pembaginya sekarang 7. Tekan “Atur sendiri” untuk mencoba kelompok lain.']
],()=>[pick('a','Yang sudah diketahui',['Banyak topping x','Bayaran y'],0)+pick('k','Banyak topping',NILAI[0],0),({a,k})=>{
  // Nama pilihan dan judul kelompoknya mengikuti jenis keterangan, juga untuk pembaca layar.
  const pilihan=$('[name=k]',document.querySelector('[data-lab=saringTabel]')).closest('fieldset');$('legend',pilihan).textContent=+a?'Bayaran':'Banyak topping';$$('label span',pilihan).forEach((s,i)=>{s.textContent=NILAI[+a][i]})
  const baris=+a===0,isi=baris?KEDAI[k]:KEDAI.map(r=>r[k]),n=sum(isi),nama=baris?`dengan ${k} topping`:`yang membayar ${HARGA[k]} ribu`,X=j=>70+j*66,Y=i=>38+i*48;let s=teks(168,13,'bayaran y, ribu rupiah',tengah+' font-size="13" class="q"')+teks(2,13,'topping x','font-size="13" class="q"')+teks(288,32,'jumlah',tengah+' font-size="13" class="q"')
  HARGA.forEach((h,j)=>{s+=teks(X(j)+31,32,h,tengah+' font-size="14"')})
  KEDAI.forEach((r,i)=>{s+=teks(56,Y(i)+29,i,kanan+' font-size="14"')+teks(288,Y(i)+29,sum(r),tengah+' font-size="15"');r.forEach((c,j)=>{const t=baris?i===+k:j===+k;s+=kotak(X(j),Y(i),62,46,`fill="${t?'#fff6e0':'#fff'}" stroke="${t?'var(--contrast)':'var(--line)'}" stroke-width="${t?2:1}"`)+seq(c,q=>`<circle cx="${X(j)+(c===1?31:20+22*(q%2))}" cy="${Y(i)+(c<3?23:14+18*Math.floor(q/2))}" r="6.5" fill="${t?'var(--accent)':'#fff'}" stroke="${t?'var(--accent)':'var(--edge)'}" stroke-width="1.5"/>`).join('')})})
  s+=teks(56,Y(3)+14,'jumlah',kanan+' font-size="13" class="q"')+seq(3,j=>teks(X(j)+31,Y(3)+15,sum(KEDAI.map(r=>r[j])),tengah+' font-size="15"')).join('')+teks(288,Y(3)+15,18,tengah+' font-size="15"')
  const label=baris?HARGA:[0,1,2],B=bidang(-.6,2.6,1,{ty:[0,.5,1],h:150}),bar=svg(312,150,B.latar+isi.map((c,i)=>c?kotak(B.X(i-.3),B.Y(c/n),B.X(.6)-B.X(0),B.Y(0)-B.Y(c/n),EMAS)+teks(B.X(i),Math.max(14,B.Y(c/n)-5),`${c}/${n}`,tengah+' font-size="13" font-weight="700"'):'').join('')+B.sumbu+label.map((v,i)=>teks(B.X(i),B.d+20,v,tengah+' font-size="13"')).join('')+teks(170,146,baris?'bayaran y, ribu rupiah':'banyak topping x',tengah+' font-size="13" class="q"'),`Peluang bersyarat di antara pembeli ${nama}: ${daftar(isi.map((c,i)=>`${label[i]} berpeluang ${c} per ${n}`))}.`)
  return [hint('Titik penuh: pembeli yang tersisa. Titik kosong: sudah disisihkan. Diagram batang: peluang di antara yang tersisa.')+'<div class="berdampingan">'+svg(312,200,s,`Delapan belas pembeli. ${n} pembeli ${nama}.`)+bar+'</div>'+metrics(['Pembagi',n,'pembeli yang tersisa'],['Jumlah peluang','1',`(${isi.filter(c=>c).join(' + ')})/${n}`]),
    `Di antara ${n} pembeli ${nama}: ${daftar(isi.map((c,i)=>c?`${c===n?'semuanya':c+' orang'} ${baris?`membayar ${label[i]} ribu`:`memesan ${label[i]} topping`} (peluang ${c}/${n}${c===n?' = 1':''})`:'').filter(Boolean))}.`]
}])

define('duaLampu','4.2',0,'lampu','Dua lampu','Geser waktu padam pertama.',[
  [{x:.5},'Padam 0,5 bulan sejak awal','Irisan hanya punya y di atas 0,5. Setelah dibagi luasnya, rata-rata Y menjadi 1,5 bulan sejak awal.','Geser x ke 2 bulan'],
  [{x:2},'Padam 2 bulan sejak awal','Kurvanya sama, tetapi mulai dari 2. Rata-rata Y menjadi 3 bulan sejak awal. Ragamnya tetap 1 bulan². Tekan “Atur sendiri” untuk mencoba x lain.']
],()=>[range('x','Waktu padam pertama x',.25,4,.5,' bulan',.25),({x})=>{
  const D=datar(0,5,0,7,{tx:[0,1,2,3,4,5],ty:[0,2,4,6],lx:'x, bulan',ly:'y, bulan',h:214}),{X,Y}=D
  const g1=svg(312,214,petaPadat((a,b)=>Math.exp(-b),X,Y,0,5,0,7,25,28,1,(a,b)=>b>a-.3)+poligon([[0,0],[5,5],[5,0]],X,Y,'fill="#fff"')+garis(X(0),Y(0),X(5),Y(5),'stroke="var(--accent)" stroke-width="1.5"')+garis(X(x),Y(x),X(x),Y(7),'stroke="var(--contrast)" stroke-width="4"')+titik(X(x),Y(x),true,'var(--contrast)',4.5)+D.sumbu+teks(X(3.5),Y(2.55),'y = x','font-size="13"'),`Kepadatan gabungan di atas garis y = x. Irisan tegak di x = ${number(x,2)} mulai dari y = ${number(x,2)}.`)
  const f=y=>y<x?0:Math.exp(x-y),g=y=>y*Math.exp(-y),B=bidang(0,8,1,{tx:[0,1,2,3,4,5,6,7,8],ty:[0,.5,1],lab:'waktu padam lampu kedua y, bulan',h:184}),e=Math.exp(x-8),e0=9*Math.exp(-8)
  const g2=svg(312,184,B.latar+luasan(f,B.X,B.Y,x,8,'fill="var(--gold)" fill-opacity=".55" stroke="none"')+B.sumbu+garis(B.X(x),B.Y(0),B.X(x),B.Y(1),'stroke="var(--contrast)" stroke-width="2.5"')+kurva(f,B.X,B.Y,x,8,'stroke="var(--contrast)" stroke-width="2.5"')+kurva(g,B.X,B.Y,0,8,'stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="6 4"')+garis(B.X(1+x),B.Y(0)-30,B.X(1+x),B.Y(0)-9,'stroke="var(--ink)" stroke-width="2.5"')+`<path d="M${B.X(1+x).toFixed(1)} ${(B.Y(0)-1).toFixed(1)}l-6 -10h12z" fill="var(--ink)"/>`,`Sebaran Y setelah x diketahui mulai dari ${number(x,2)} dan turun. Rata-ratanya ${number(1+x,2)}.`)
  return [hint(`Gambar pertama: makin gelap, makin besar kepadatan gabungan. Gambar kedua: irisan itu setelah dibagi luasnya, e⁻ˣ. Panah menunjuk rata-ratanya. Di kanan gambar masih ada ${ekorTeks(e)} peluang untuk kurva setelah x diketahui, dan ${ekorTeks(e0)} untuk kurva sebelumnya.`)+'<div class="berdampingan">'+g1+g2+'</div>'+kunci([['Setelah x diketahui','var(--gold)'],['Sebelum x diketahui, putus-putus','var(--accent)']])+metrics([`E(Y | X = ${number(x,2)})`,number(1+x,2)+' bulan','tanpa syarat: 2'],['Ragam bersyarat','1 bulan²','tanpa syarat: 2']),
    `Lampu kedua baru menyala ${number(x,2)} bulan sejak awal, lalu bertahan rata-rata 1 bulan. Jadi rata-rata waktu padamnya ${number(x,2)} + 1 = ${number(1+x,2)} bulan sejak awal.`]
}])

const BERSYARAT=[[[10,.5],[20,.5]],[[10,.3],[20,.4],[30,.3]],[[30,1]]]
define('tebakLab','4.2',0,'tebakan','Tebakan terbaik','Geser tebakan.',[
  [{x:1,c:10},'Menebak 10 ribu','Untuk pembeli dengan satu topping, tebakan ini terlalu rendah. Rata-rata galat kuadratnya 160.','Geser tebakan ke 20 ribu'],
  [{x:1,c:20},'Menebak rata-rata kelompok','Galatnya turun menjadi 60. Itu yang paling kecil, dan sama dengan ragam kelompok ini.','Ganti ke tanpa topping'],
  [{x:0,c:20},'Kelompok lain, tebakan sama','Untuk pembeli tanpa topping, tebakan 20 memberi galat 50. Rata-rata kelompoknya 15, dengan galat 25. Tekan “Atur sendiri” untuk mencarinya.']
],()=>[pick('x','Banyak topping',['0','1','2'],1)+range('c','Tebakan',5,35,10,' ribu'),({x,c})=>{
  const P=BERSYARAT[x],m=sum(P.map(([y,p])=>y*p)),v=sum(P.map(([y,p])=>p*(y-m)**2)),G=t=>v+(t-m)**2,g=G(+c),B=bidang(5,35,700,{tx:[5,10,15,20,25,30,35],ty:[0,350,700],lab:'tebakan, ribu rupiah',h:200,kiri:44})
  return [hint('Sumbu tegak: rata-rata kuadrat selisih antara bayaran dan tebakan, dalam (ribu rupiah)².')+svg(312,200,B.latar+B.sumbu+kurva(G,B.X,B.Y,5,35)+putus(B.X(m),B.Y(0),B.Y(G(m)))+titik(B.X(m),B.Y(v),false)+tanda(B.X(c),B.Y(g)),`Kurva galat kuadrat terhadap tebakan. Titik terendah di ${number(m)}, dengan galat ${number(v)}. Tebakan ${c} memberi galat ${number(g)}.`)+metrics(['Galat tebakanmu',number(g,2),`tebakan ${c} ribu`],['Galat paling kecil',number(v,2),`tebakan ${number(m)} ribu`]),
    +c===m?`Ini tebakan terbaik untuk kelompok dengan ${x} topping. ${v===0?'Galatnya 0, karena semua pembeli di kelompok ini membayar sama.':'Galat yang tersisa adalah ragam kelompok.'}`:`Galatnya ${number(v)} + (${c} − ${number(m)})² = ${number(g)}. Bagian kedua hilang kalau kamu menebak ${number(m)}.`]
}])

define('cekSel','4.2',0,'cek-sel','Periksa sel','Pilih sel.',[
  [{t:0,x:0,y:0},'Sel x = 10, y = 1','Isinya 0,1. Hasil kali pinggirnya 0,5 × 0,2 = 0,1. Sama. Tetapi baru satu sel yang diperiksa.','Periksa sel y = 3'],
  [{t:0,x:0,y:2},'Sel x = 10, y = 3','Isinya 0,2, sedangkan hasil kali pinggirnya 0,25. Berbeda. Jadi X dan Y tidak bebas.','Ganti ke tabel hasil kali'],
  [{t:1,x:0,y:2},'Tabel lain, pinggir sama','Tabel ini dibuat dengan mengalikan pinggirnya. Semua selnya cocok, jadi bebas. Tekan “Atur sendiri” untuk memeriksa sel lain.']
],()=>{
  const T=[[[.1,.2,.2],[.1,.1,.3]],[[.1,.15,.25],[.1,.15,.25]]],fy=[.2,.3,.5]
  return [pick('t','Tabel',['Tabel dari contoh','Tabel hasil kali'],0)+pick('x','Nilai x',['10','20'],0)+pick('y','Nilai y',['1','2','3'],0),({t,x,y})=>{
    const M=T[t],f=M[x][y],k=.5*fy[y],cocok=Math.abs(f-k)<1e-12,Xs=j=>66+j*56,Ys=i=>30+i*40;let s=[1,2,3].map((v,j)=>teks(Xs(j)+26,24,'y = '+v,tengah+' font-size="13"')).join('')+teks(268,24,'jumlah',tengah+' font-size="13" class="q"')
    M.forEach((r,i)=>{s+=teks(58,Ys(i)+24,'x = '+(i+1)*10,kanan+' font-size="13"')+teks(268,Ys(i)+24,'0,5',tengah+` font-size="15"${i===+x?' font-weight="700"':''}`);r.forEach((v,j)=>{const t=i===+x&&j===+y,c=Math.abs(v-.5*fy[j])<1e-12;s+=kotak(Xs(j),Ys(i),52,36,`fill="${t?'#fff6e0':'#fff'}" stroke="${t?'var(--contrast)':'var(--line)'}" stroke-width="${t?2.5:1}"`)+teks(Xs(j)+22,Ys(i)+23,number(v),tengah+' font-size="15"')+teks(Xs(j)+44,Ys(i)+14,c?'✓':'✗',tengah+` font-size="13" style="fill:${c?'var(--accent)':'var(--contrast)'}"`)})})
    s+=teks(58,Ys(2)+16,'jumlah',kanan+' font-size="13" class="q"')+fy.map((v,j)=>teks(Xs(j)+26,Ys(2)+16,number(v),tengah+` font-size="15"${j===+y?' font-weight="700"':''}`)).join('')+teks(268,Ys(2)+16,1,tengah+' font-size="15"')
    return [hint('Tanda ✓ berarti isi sel sama dengan hasil kali kedua pinggirnya. Tanda ✗ berarti berbeda.')+svg(312,136,s,`Tabel peluang dua baris tiga kolom. Sel terpilih berisi ${number(f)}, hasil kali pinggirnya ${number(k)}.`)+metrics(['Isi sel',number(f)],['Hasil kali pinggir',number(k),`0,5 × ${number(fy[y])}`]),
      (cocok?'Sel ini cocok. ':'Sel ini tidak cocok. ')+(+t?'Di tabel ini keenam sel cocok, jadi X dan Y bebas.':'Di tabel ini empat dari enam sel tidak cocok, jadi X dan Y tidak bebas.')]
  }]
})

const BENTUK=[
  {n:'Persegi, 4xy',f:(x,y)=>4*x*y,m:4,c:x=>y=>2*y,a:()=>0},
  {n:'Persegi, x + y',f:(x,y)=>x+y,m:2,c:x=>y=>(x+y)/(x+.5),a:()=>0},
  {n:'Segitiga, rata 2',f:(x,y)=>y>x?2:0,m:4,c:x=>y=>1/(1-x),a:x=>x}]
define('bentukDaerah','4.2',0,'bentuk-daerah','Bentuk daerah','Pilih kepadatan.',[
  [{b:0,x:.2},'Daerah persegi, 4xy','Sebaran Y setelah x diketahui naik lurus. Sekarang geser x dan lihat apakah kurvanya berubah.','Geser x ke 0,8'],
  [{b:0,x:.8},'Kurvanya tidak berubah','Irisannya lebih gelap, tetapi setelah dibagi luasnya, kurvanya sama persis. Jadi X dan Y bebas.','Ganti ke x + y'],
  [{b:1,x:.8},'Daerahnya sama, tetapi tidak bebas','Daerahnya juga persegi. Tetapi kurvanya lebih datar daripada di x kecil. Jadi bentuk daerah saja belum cukup.','Ganti ke segitiga'],
  [{b:2,x:.8},'Batasnya ikut bergerak','Di segitiga, y harus lebih dari x. Di sini hanya dari 0,8 sampai 1. Jadi pasti tidak bebas. Tekan “Atur sendiri” untuk membandingkan.']
],()=>[pick('b','Kepadatan',BENTUK.map(v=>v.n),0)+range('x','Nilai x yang diketahui',.1,.9,.2,'',.1),({b,x})=>{
  const K=BENTUK[b],D=datar(0,1,0,1,{tx:[0,.5,1],ty:[0,.5,1],h:216,kiri:80,ujung:230}),{X,Y}=D,c=K.c(x),a=K.a(x),m=b==2&&x>.75?10:4,B=bidang(0,1,m,{tx:[0,.5,1],ty:[0,m/2,m],lab:'y',h:164})
  const g1=svg(312,216,(b==2?poligon([[0,0],[1,1],[0,1]],X,Y,'fill="var(--accent)" fill-opacity=".46" stroke="var(--accent)" stroke-width="1.5"'):petaPadat(K.f,X,Y,0,1,0,1,20,20,K.m))+kotak(X(0),Y(1),X(1)-X(0),Y(0)-Y(1),'fill="none" stroke="var(--line)"')+garis(X(x),Y(a),X(x),Y(1),'stroke="var(--contrast)" stroke-width="4"')+D.sumbu,`Kepadatan gabungan ${K.n}. Irisan di x = ${number(x,1)}.`)
  const g2=svg(312,164,B.latar+luasan(c,B.X,B.Y,a,1)+B.sumbu+kurva(c,B.X,B.Y,a,1,'stroke="var(--contrast)" stroke-width="2.5"'),`Sebaran Y setelah x diketahui, dari y = ${number(a,1)} sampai 1.`)
  const r=b==0?2/3:b==1?(x/2+1/3)/(x+.5):(1+x)/2
  return [hint(`${b==2?'Gambar pertama: kepadatannya 2 untuk 0&nbsp;&lt;&nbsp;x&nbsp;&lt;&nbsp;y&nbsp;&lt;&nbsp;1, dan 0 di luar segitiga itu.':`Gambar pertama: kepadatannya ${b==1?'x + y':'4xy'} untuk x dan y di antara 0 dan 1. Makin gelap, makin besar.`} Gambar kedua: irisan di x setelah dibagi luasnya. Luas kuningnya selalu 1.${m===10?' Sumbu tegaknya sekarang sampai 10.':''}`)+'<div class="berdampingan">'+g1+g2+'</div>'+metrics(['Nilai y yang mungkin',`${number(a,1)} sampai 1`],[`E(Y | X = ${number(x,1)})`,bulatkan(r,4)]),
    b==0?'f(y | x) = 2y untuk semua x. X dan Y bebas.':b==1?`f(y | x) = (${number(x,1)} + y) ÷ ${number(x+.5,1)}. Kurvanya bergantung pada x, jadi tidak bebas.`:`f(y | x) rata setinggi 1 ÷ (1 − ${number(x,1)}) ${bulatkan(1/(1-x),2).startsWith('≈')?'':'= '}${bulatkan(1/(1-x),2)}, hanya untuk y di atas ${number(x,1)}. Tidak bebas.`]
}])

define('jumlahNormal','4.2',0,'jumlah-normal','Jumlah dua normal','Geser simpangan baku.',[
  [{s:3,t:4},'Simpangan baku 3 dan 4','Ragamnya 9 dan 16. Jumlahnya 25, jadi simpangan baku total 5 menit, bukan 7.','Samakan keduanya menjadi 4'],
  [{s:4,t:4},'Simpangan baku 4 dan 4','Ragamnya 16 + 16 = 32. Simpangan baku total sekitar 5,66, bukan 8.','Kecilkan yang pertama menjadi 1'],
  [{s:1,t:4},'Satu jauh lebih kecil','Ragamnya 1 + 16 = 17, jadi simpangan baku total sekitar 4,12. Yang besar hampir menentukan semuanya. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('s','Simpangan baku menunggu σ',1,4,3,' menit',.5)+range('t','Simpangan baku di jalan τ',1,4,4,' menit',.5),({s,t})=>{
  const r=Math.hypot(s,t),N=(m,d)=>x=>gauss((x-m)/d)/d,B=bidang(-2,50,.4,{tx:[0,10,20,30,40,50],ty:[0,.2,.4],lab:'menit',h:206}),neg=Phi(-10/s)
  return [hint(`Rata-rata totalnya 10 + 20 = 30 menit, apa pun simpangan bakunya. Model normal di sini hampiran: waktu menunggu bisa negatif dengan peluang ${ekorTeks(neg)}.`)+svg(312,206,B.latar+luasan(N(30,r),B.X,B.Y,-2,50,'fill="var(--gold)" fill-opacity=".55" stroke="var(--contrast)" stroke-width="2"',240)+B.sumbu+kurva(N(10,s),B.X,B.Y,-2,50,'stroke="var(--accent)" stroke-width="2.5"',240)+kurva(N(20,t),B.X,B.Y,-2,50,'stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="6 4"',240),`Tiga kurva normal: menunggu berpusat di 10, di jalan berpusat di 20, dan jumlahnya berpusat di 30 dengan simpangan baku ${number(r,2)}.`)+kunci([['Menunggu, garis penuh','var(--accent)'],['Di jalan, putus-putus','var(--accent)'],['Jumlah','var(--gold)']])+metrics(['Simpangan baku total',bulatkan(r,2)+' menit'],['Kalau simpangan baku dijumlahkan',number(s+t,1)+' menit','ini keliru']),
    `Ragam total ${number(s,1)}² + ${number(t,1)}² = ${number(s*s+t*t,2)}. Akarnya ${bulatkan(r,2)}. Ini memakai syarat bahwa kedua waktu saling bebas.`]
}])
// §4.3 Transformasi dua peubah
define('jumlahPoisson','4.3',0,'pesanan','Total pesanan','Pilih total.',[
  [{a:2,b:1,u:3},'Total 3 pesanan','Empat pasangan memberi total 3. Jumlah peluangnya sekitar 0,2240. Itu sama dengan Poisson dengan rata-rata 3.','Ganti ke total 0'],
  [{a:2,b:1,u:0},'Tidak ada pesanan','Hanya satu pasangan, yaitu (0, 0). Rata-rata totalnya 2 + 1 = 3, jadi peluangnya sekitar 0,0498.','Naikkan rata-rata aplikasi ke 3'],
  [{a:2,b:3,u:0},'Masih bertanya total 0','Yang berubah hanya rata-rata aplikasi, dari 1 ke 3. Rata-rata totalnya menjadi 2 + 3 = 5. Peluang total 0 turun dari 0,0498 ke 0,0067.','Tanyakan total 5'],
  [{a:2,b:3,u:5},'Sekarang tepat 5 pesanan','Rata-ratanya tetap 5. Yang berganti hanya pertanyaannya. Total 5 datang dari enam pasangan, dan jumlah peluangnya sekitar 0,1755. Tekan “Atur sendiri” untuk mengubah kedua jalur.']
],()=>[range('a','Rata-rata telepon θ',.5,4,2,'',.5)+range('b','Rata-rata aplikasi λ',.5,4,1,'',.5)+range('u','Total u',0,8,3),({a,b,u})=>{
  const n=9,X=x=>46+(x+.5)*28,Y=y=>238-(y+.5)*25,P=(x,y)=>poi(a,x)*poi(b,y),m=Math.max(...seq(n,x=>Math.max(...seq(n,y=>P(x,y))))),l=a+b,pu=poi(l,u);let s=garis(46,238,298,238,'stroke="var(--ink)" stroke-width="1.5"')+garis(46,20,46,238,'stroke="var(--ink)" stroke-width="1.5"')+teks(172,272,'telepon x',tengah+' font-size="13" class="q"')+teks(2,12,'aplikasi y','font-size="13" class="q"')
  s+=garis(X(-.5),Y(u+.5),X(u+.5),Y(-.5),'stroke="var(--contrast)" stroke-width="16" stroke-opacity=".16" stroke-linecap="round"')
  for(let i=0;i<n;i++){s+=teks(X(i),255,i,tengah+' font-size="13"')+teks(36,Y(i)+4,i,kanan+' font-size="13"');for(let j=0;j<n;j++){const t=i+j===u,r=Math.sqrt(P(i,j)/m)*11.5;s+=r>.35||t?`<circle cx="${X(i)}" cy="${Y(j)}" r="${Math.max(r,t?1.6:.5).toFixed(2)}" fill="${t?'var(--gold)':'var(--accent)'}" fill-opacity="${t?1:.55}" stroke="${t?'var(--contrast)':'none'}" stroke-width="1.5"/>`:''}}
  const N=15,sisa=poiEkor(l,N)
  return [hint(`Gambar pertama: pasangan dengan 0 sampai 8 pesanan di setiap jalur. Makin besar lingkarannya, makin besar peluangnya. Lingkaran kuning punya total ${u}. Yang kuning dan sangat kecil diperbesar supaya terlihat. Pasangan lain yang peluangnya sangat kecil tidak digambar. Gambar kedua: peluang setiap total. Peluang total ${N} atau lebih, di luar gambar, ${ekorTeks(sisa)}.`)+'<div class="berdampingan">'+svg(312,276,s,`Pasangan pesanan telepon dan aplikasi dari 0 sampai 8. ${u+1} pasangan dengan total ${u} ditandai.`)+petaBatang(seq(N,k=>poi(l,k)),0,{lab:'total u',h:190,warna:v=>v===+u?EMAS:UNGU,alt:`Sebaran total, Poisson dengan rata-rata ${number(l)}. Total ${u} berpeluang ${lisan(pu)}.`})+'</div>'+metrics([`P(total = ${u})`,kira(pu),`dari ${u+1} pasangan`],['Rata-rata total',number(l),`${number(a)} + ${number(b)}`]),
    u===0?`Total 0 berarti kedua jalur kosong. Peluangnya kira-kira ${number(poi(a,0),4)} × ${number(poi(b,0),4)}, atau tepatnya e pangkat −${number(l)}.`:`Jumlahkan peluang ${u>2?`(${u}, 0), (${u-1}, 1), dan seterusnya sampai (0, ${u})`:daftar(seq(u+1,v=>`(${u-v}, ${v})`))}. Hasilnya sama dengan PMF Poisson dengan rata-rata ${number(l)}.`]
}])

define('luasBerubah','4.3',0,'luas-berubah','Luas yang berubah','Kecilkan kotak.',[
  [{v:.5,h:.2},'Kotak bersisi 0,2','Luas daerah asalnya sekitar 1,68 kali luas kotak. Rumus Jacobi di sudut kotak memberi 1/0,5 = 2. Belum dekat.','Kecilkan h ke 0,05'],
  [{v:.5,h:.05},'Kotak bersisi 0,05','Perbandingannya naik menjadi sekitar 1,91. Makin kecil kotaknya, makin dekat ke 2.','Geser v ke 0,8'],
  [{v:.8,h:.05},'Di tempat lain','Di v = 0,8, nilai 1/v adalah 1,25. Perbandingan luasnya sekitar 1,21. Jadi peregangan bergantung pada letaknya. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('v','Letak v',.5,.8,.5,'',.05)+range('h','Sisi kotak h',.01,.2,.2,'',.01),({v,h})=>{
  const u=.25,o={tx:[0,.5,1],ty:[0,.5,1],h:216,kiri:80,ujung:230},D=datar(0,1,0,1,{...o,lx:'u',ly:'v'}),E=datar(0,1,0,1,o),asal=[...seq(13,i=>{const x=v+h*i/12;return [x,u/x]}),...seq(13,i=>{const x=v+h*(12-i)/12;return [x,(u+h)/x]})],r=Math.log1p(h/v)/h,L=h*h*r
  const g1=svg(312,216,poligon([[0,0],[1,1],[0,1]],D.X,D.Y,'fill="var(--soft)" stroke="var(--edge)"')+poligon([[u,v],[u+h,v],[u+h,v+h],[u,v+h]],D.X,D.Y,EMAS)+D.sumbu,`Bidang baru. Kotak bersisi ${number(h,2)} dengan sudut kiri bawah u = 0,25 dan v = ${number(v,2)}.`)
  const g2=svg(312,216,kotak(E.X(0),E.Y(1),E.X(1)-E.X(0),E.Y(0)-E.Y(1),'fill="var(--soft)" stroke="var(--edge)"')+poligon(asal,E.X,E.Y,EMAS)+E.sumbu,`Bidang lama. Daerah asal kotak itu, di antara x = ${number(v,2)} dan ${number(v+h,2)}.`)
  return [hint('Gambar pertama: kotak di bidang baru (u, v), di dalam daerah u kurang dari v. Gambar kedua: daerah asalnya di bidang lama (x, y), dengan x = v dan y = u/v.')+'<div class="berdampingan">'+g1+g2+'</div>'+metrics(['Luas lama ÷ luas baru',bulatkan(r,3),`kira-kira `+`${number(+L.toPrecision(3),7)} ÷ ${number(h*h,4)}`],['|J| = 1/v',bulatkan(1/v,3),`di v = ${number(v,2)}`]),
    `Untuk satu x, tinggi daerah lama adalah h/x. Dijumlahkan dari x = ${number(v,2)} sampai ${number(v+h,2)}, luasnya h × ln(1 + h/v). Peluang di kedua daerah sama, jadi kepadatan baru lebih besar. Pengalinya mendekati 1/v saat kotaknya mengecil.`]
}])

define('hasilKali','4.3',0,'hasil-kali','Hasil kali dua beta','Ubah bobot.',[
  [{a:1,b:1,c:1},'Semua bobot 1','X seragam dari 0 sampai 1. Y beta(2, 1). Hasil kalinya beta(1, 2), dengan rata-rata 1/3.','Naikkan β menjadi 3'],
  [{a:1,b:3,c:1},'Bobot β naik','X sekarang cenderung kecil dan Y cenderung besar. Hasil kalinya beta(1, 4), dengan rata-rata 1/5.','Naikkan α menjadi 4'],
  [{a:4,b:3,c:1},'Bobot α naik','Hasil kalinya beta(4, 4). Kurvanya setangkup di 0,5. Tekan “Atur sendiri” untuk mencoba bobot lain.']
],()=>[range('a','Bobot α',1,4,1)+range('b','Bobot β',1,4,1)+range('c','Bobot γ',1,4,1),({a,b,c})=>{
  const X=betaPdf(a,b),Y=betaPdf(a+b,c),U=betaPdf(a,b+c),m=[2,4,8].find(v=>v>=Math.max(...[X,Y,U].map(f=>Math.max(...seq(101,i=>f(i/100)))))-1e-9),B=bidang(0,1,m,{tx:[0,.25,.5,.75,1],ty:[0,m/2,m],lab:'bagian',h:210})
  return [hint('Ketiga peubah bernilai di antara 0 dan 1. Kurva kuning adalah sebaran hasil kali U = XY. X dan Y dianggap saling bebas.')+svg(312,210,B.latar+luasan(U,B.X,B.Y,0,1,'fill="var(--gold)" fill-opacity=".55" stroke="var(--contrast)" stroke-width="2.5"')+B.sumbu+kurva(X,B.X,B.Y,0,1,'stroke="var(--accent)" stroke-width="2.5"')+kurva(Y,B.X,B.Y,0,1,'stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="6 4"'),`Kurva X beta(${a}, ${b}), Y beta(${a+b}, ${c}), dan hasil kalinya beta(${a}, ${b+c}).`)+kunci([[`X, beta(${a}, ${b}), garis penuh`,'var(--accent)'],[`Y, beta(${a+b}, ${c}), putus-putus`,'var(--accent)'],[`XY, beta(${a}, ${b+c})`,'var(--gold)']])+metrics(['Rata-rata X × rata-rata Y',`${pecahan(a,a+b)} × ${pecahan(a+b,a+b+c)}`],['Rata-rata XY',pecahan(a,a+b+c),`α ÷ (α + β + γ)`]),
    `Hasil kalinya beta(α, β + γ) = beta(${a}, ${b+c}). Ini berlaku karena parameter pertama Y sama dengan α + β, yaitu ${a+b}.`]
}])

define('normalPutar','4.3',0,'normal-putar','Jumlah dan selisih','Geser simpangan baku Y.',[
  [{t:1,u:2},'Simpangan baku sama','Di bidang baru, kurvanya tetap lingkaran. Kalau jumlahnya 2, pusat sebaran selisih tetap 0. Jumlah tidak memberi keterangan tentang selisih.','Naikkan simpangan baku Y ke 2'],
  [{t:2,u:2},'Y lebih menyebar','Kurvanya menjadi lonjong dan miring. Kalau jumlahnya 2, pusat sebaran selisih turun ke −1,2. Jadi keduanya tidak bebas.','Kembali ke jumlah 0'],
  [{t:2,u:0},'Jumlahnya 0','Di sini pusatnya 0. Satu irisan saja belum cukup. Kebebasan butuh semua irisan punya sebaran yang sama. Tekan “Atur sendiri” untuk menggeser u.']
],()=>[range('t','Simpangan baku Y, τ',.5,2,1,'',.25)+range('u','Jumlah yang diketahui u',-3,3,2,'',.5),({t,u})=>{
  const o={tx:[-4,0,4],h:216,kiri:80,ujung:230},D=datar(-5,5,-5,5,{...o,ty:[-4,0,4]}),E=datar(-5,5,-5,5,{...o,ty:[-4,0,4],lx:'u = x + y',ly:'v = x − y'}),L=r=>seq(73,i=>[r*Math.cos(i*Math.PI/36),t*r*Math.sin(i*Math.PI/36)]),W=P=>P.map(([x,y])=>[x+y,x-y]),k=(1-t*t)/(1+t*t),pus=nol(u*k),bungkus=(G,s)=>s+G.sumbu
  const ELIPS=['fill="var(--selected)" stroke="var(--accent)" stroke-width="2"','fill="#c9c7f0" stroke="var(--accent)" stroke-width="2"']
  const silang=G=>garis(G.X(-5),G.Y(0),G.X(5),G.Y(0),TIPIS)+garis(G.X(0),G.Y(-5),G.X(0),G.Y(5),TIPIS)
  const a=Math.max(-5,u-5),b=Math.min(5,u+5)
  const g1=svg(312,216,bungkus(D,poligon(L(2),D.X,D.Y,ELIPS[0])+poligon(L(1),D.X,D.Y,ELIPS[1])+silang(D)+garis(D.X(a),D.Y(u-a),D.X(b),D.Y(u-b),'stroke="var(--contrast)" stroke-width="2.5"')+titik(D.X((u+pus)/2),D.Y((u-pus)/2),true,'var(--contrast)',5)),`Bidang lama. Kurva kepadatan sama dan garis x + y = ${number(u,1)}.`)
  const g2=svg(312,216,bungkus(E,poligon(W(L(2)),E.X,E.Y,ELIPS[0])+poligon(W(L(1)),E.X,E.Y,ELIPS[1])+silang(E)+garis(E.X(u),E.Y(-5),E.X(u),E.Y(5),'stroke="var(--contrast)" stroke-width="2.5"')+titik(E.X(u),E.Y(pus),true,'var(--contrast)',5)),`Bidang baru. Garis u = ${number(u,1)}, dengan pusat sebaran v di ${number(pus,2)}.`)
  return [hint('X dan Y normal, saling bebas, berpusat di 0. Di setiap kurva tertutup, kepadatannya sama. Garis cokelat: semua titik dengan jumlah u. Titik cokelat: pusat sebaran di garis itu. Di luar kedua kurva kepadatannya kecil, tetapi tidak 0.')+'<div class="berdampingan">'+g1+g2+'</div>'+metrics([`Pusat V kalau U = ${number(u,1)}`,bulatkan(pus,2)],['Ragam X dan Y',`1 dan ${number(t*t,4)}`,t===1?'sama':'berbeda']),
    t===1?'Ragamnya sama. Pusat dan lebar sebaran V sama untuk semua u, jadi U dan V bebas.':`Ragamnya berbeda. Pusat V adalah u × (1 − ${number(t*t,4)}) ÷ (1 + ${number(t*t,4)}), jadi ikut berubah bersama u. U dan V tidak bebas.`]
}])

define('rasioNormal','4.3',0,'rasio','Rasio dua normal','Geser batas c.',[
  [{c:1},'Rasio di antara −1 dan 1','Setiap sektor membuka 90 derajat. Jadi bagiannya 180 dari 360 derajat, dan peluangnya tepat 1/2.','Geser c ke 3'],
  [{c:3},'Rasio di antara −3 dan 3','Sektornya melebar, tetapi peluangnya baru sekitar 0,7952.','Geser c ke 5'],
  [{c:5},'Ekor yang tebal','Masih ada sekitar 0,1257 peluang rasionya lebih jauh dari 5. Untuk satu normal standar, peluang sejauh itu kurang dari 0,0001. Tekan “Atur sendiri” untuk mencoba c lain.']
],()=>[range('c','Batas c',0,5,1,'',.25),({c})=>{
  const R=3,D=datar(-R,R,-R,R,{tx:[-2,0,2],ty:[-2,0,2],h:216,kiri:80,ujung:230}),{X,Y}=D,p=2*Math.atan(c)/Math.PI,at=c<=1?[[0,0],[c*R,R],[-c*R,R]]:[[0,0],[R,R/c],[R,R],[-R,R],[-R,R/c]],L=r=>seq(73,i=>[r*Math.cos(i*Math.PI/36),r*Math.sin(i*Math.PI/36)]),f=u=>1/(Math.PI*(1+u*u)),B=bidang(-6,6,.4,{tx:[-6,-4,-2,0,2,4,6],ty:[0,.2,.4],lab:'rasio u = x/y',h:176})
  const g1=svg(312,216,(c>0?poligon(at,X,Y,'fill="var(--gold)" fill-opacity=".6" stroke="var(--contrast)" stroke-width="1.5"')+poligon(at.map(([x,y])=>[x,-y]),X,Y,'fill="var(--gold)" fill-opacity=".6" stroke="var(--contrast)" stroke-width="1.5"'):garis(X(0),Y(-R),X(0),Y(R),'stroke="var(--contrast)" stroke-width="2"'))+[1,2].map(r=>poligon(L(r),X,Y,'fill="none" stroke="var(--accent)" stroke-width="1.8"')).join('')+D.sumbu,c===0?'Garis tegak x = 0, tempat rasionya 0.':`Dua sektor di sekitar sumbu y, tempat rasio x per y dari ${number(-c,2)} sampai ${number(c,2)}.`)
  const g2=svg(312,176,B.latar+luasan(f,B.X,B.Y,-c,c)+B.sumbu+kurva(f,B.X,B.Y,-6,6),c===0?'Kepadatan Cauchy. Di satu titik luasnya 0.':`Kepadatan Cauchy. Luas dari ${number(-c,2)} sampai ${number(c,2)} adalah ${number(p,4)}.`)
  return [hint(`Gambar pertama: lingkaran adalah titik dengan kepadatan sama. ${c===0?'Garis cokelat adalah titik dengan rasio 0.':'Bagian kuning memenuhi syarat, dan berlanjut di luar gambar.'} Gambar kedua: kepadatan rasio. Di luar −6 sampai 6 masih ada ${ekorTeks(1-2*Math.atan(6)/Math.PI)} peluang.`)+'<div class="berdampingan">'+g1+g2+'</div>'+metrics([c===0?'P(X/Y = 0)':`P(−${number(c,2)} ≤ X/Y ≤ ${number(c,2)})`,c===0?'0':c===1?'0,5':'≈ '+number(p,4)],['Sudut kedua sektor',bulatkan(360*p,1)+'°','dari 360°']),
    c===0?'Rasio tepat 0 berarti x tepat 0. Titik-titik itu hanya satu garis, jadi peluangnya 0.':`Setiap sektor membuka ${bulatkan(180*p,1).replace('≈','sekitar')} derajat. Dua sektor dibagi 360 derajat memberi peluangnya.`]
}])
// §4.4 Model bertingkat dan campuran
define('telurLab','4.4',0,'telur','Telur yang bertahan','Atur modelnya.',[
  [{l:5,p:.4,x:2},'Dua telur bertahan','Rata-rata ada 5 telur, dan setiap telur bertahan dengan peluang 0,4. Dua yang bertahan bisa berasal dari 2 telur, 3 telur, dan seterusnya.','Ganti ke tidak ada yang bertahan'],
  [{l:5,p:.4,x:0},'Tidak ada yang bertahan','Ini bisa terjadi walaupun telurnya banyak. Jumlah semua bagian kuning sekitar 0,1353, yaitu e pangkat −2.','Naikkan peluang bertahan ke 0,8'],
  [{l:5,p:.8,x:0},'Peluang bertahan lebih besar','Rata-rata yang bertahan naik dari 2 menjadi 4. Peluang tidak ada yang bertahan turun menjadi sekitar 0,0183. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('l','Rata-rata telur λ',1,8,5)+range('p','Peluang bertahan p',.1,.9,.4,'',.1)+range('x','Yang bertahan x',0,8,2),({l,p,x})=>{
  const N=19,Y=seq(N,y=>poi(l,y)),G=seq(N,y=>y<x?0:poi(l,y)*bino(y,p,x)),m=l*p,t=poi(m,x),maks=Math.max(...Y),a=[.1,.2,.3,.4].find(v=>v>=maks),B=bidang(-.7,N-.3,a,{ty:[0,a/2,a],lab:'banyaknya telur y',h:180})
  const g1=svg(312,180,B.latar+batang(Y,B.X,B.Y,0,()=>UNGU)+batang(G,B.X,B.Y,0,()=>EMAS)+B.sumbu+sumbuBulat(0,N-1).map(v=>teks(B.X(v),B.d+20,v,tengah+' font-size="13"')).join(''),`Sebaran banyaknya telur dengan rata-rata ${l}. Bagian kuning adalah peluang bersama ${x} telur bertahan.`)
  return [hint(`Gambar pertama: tinggi penuh adalah peluang banyaknya telur. Bagian kuningnya adalah peluang banyak telur itu dan tepat ${x} bertahan. Gambar kedua: sebaran yang bertahan. Batang kuningnya adalah jumlah semua bagian kuning, termasuk yang di luar gambar pertama. Di luar gambar, peluang ada ${N} telur atau lebih ${ekorTeks(poiEkor(l,N))}, dan bagian kuningnya ${ekorTeks(t*poiEkor(l*(1-p),N-x))}. Peluang ${N} atau lebih bertahan ${ekorTeks(poiEkor(m,N))}.`)+'<div class="berdampingan">'+g1+petaBatang(seq(N,k=>poi(m,k)),0,{lab:'yang bertahan x',h:180,warna:v=>v===+x?EMAS:UNGU,alt:`Sebaran yang bertahan, Poisson dengan rata-rata ${number(m)}. Nilai ${x} berpeluang ${lisan(t)}.`})+'</div>'+metrics([`P(${x} bertahan)`,kira(t)],['Rata-rata bertahan',number(m),`${l} × ${number(p)}`]),
    `Yang bertahan mengikuti Poisson dengan rata-rata ${l} × ${number(p)} = ${number(m)}.`]
}])

define('rataKelompok','4.4',0,'rata-kelompok','Rata-rata kelompok','Ubah besar kelas.',[
  [{a:20,b:20},'Kelas sama besar','Bobotnya sama, jadi rata-rata semua siswa memang 70.','Ubah A menjadi 10, B menjadi 30'],
  [{a:10,b:30},'Kelas B tiga kali lebih besar','Rata-rata semua siswa 75. Kelas B lebih banyak memengaruhinya.','Tukar: A 30, B 10'],
  [{a:30,b:10},'Kelas A lebih besar','Sekarang rata-ratanya 65. Rata-rata kelasnya tidak berubah, hanya bobotnya. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('a','Siswa kelas A',5,40,20,'',5)+range('b','Siswa kelas B',5,40,20,'',5),({a,b})=>{
  const n=a+b,r=(a*60+b*80)/n,X=skala(50,90,20,292);let s=garis(20,120,292,120,'stroke="var(--ink)" stroke-width="2"')+[50,60,70,80,90].map(v=>garis(X(v),120,X(v),126,'stroke="var(--ink)"')+teks(X(v),142,v,tengah+' font-size="13"')).join('')+teks(156,182,'nilai rata-rata kelas',tengah+' font-size="13" class="q"')
  ;[[60,a,'A'],[80,b,'B']].forEach(([v,k,h])=>{const t=k*2;s+=kotak(X(v)-24,119-t,48,t,UNGU)+teks(X(v),160,`${h}: ${k} siswa`,tengah+' font-size="13" font-weight="700"')})
  s+=`<path d="M${X(r).toFixed(1)} 118l-7 -12h14z" fill="var(--contrast)"/>`+garis(X(r),84,X(r),108,'stroke="var(--contrast)" stroke-width="3"')
  return [hint('Tinggi kotak sebanding dengan banyaknya siswa. Panah menunjuk rata-rata semua siswa.')+svg(312,188,s,`Kelas A di 60 dengan ${a} siswa, kelas B di 80 dengan ${b} siswa. Rata-rata semuanya ${number(r,2)}.`)+metrics(['Rata-rata semua siswa',bulatkan(r,2)],['Rata-rata 60 dan 80 tanpa bobot','70',a===b?'kebetulan sama':'berbeda']),
    `(${a} × 60 + ${b} × 80) ÷ ${n} = ${bulatkan(r,2).replace('≈ ','kira-kira ')}. Bobotnya ${pecahan(a,n)} dan ${pecahan(b,n)}.`]
}])

const nbGagal=(a,b,y)=>Math.exp(lgamma(y+a)-lgamma(a)-lgamma(y+1)-a*Math.log1p(b)+y*(Math.log(b)-Math.log1p(b)))
// Dua diagram batang berdampingan di sumbu yang sama: batang kiri P, batang kanan Q.
const duaBatang=(P,Q,o)=>{const N=P.length,a=[.1,.15,.2,.3,.4,.5,.6,.8,1].find(v=>v>=Math.max(...P,...Q)),B=bidang(-.7,N-.3,a,{ty:[0,a/2,a],lab:o.lab,h:208,kiri:48}),b=(R,d,w)=>R.map((q,i)=>kotak(B.X(i+d),B.Y(q),B.X(.38)-B.X(0),B.Y(0)-B.Y(q),w)).join('');return svg(312,208,B.latar+b(P,-.4,'fill="var(--accent)"')+b(Q,.02,EMAS.replace('1.5','1'))+B.sumbu+sumbuBulat(0,N-1).map(v=>teks(B.X(v),B.d+20,v,tengah+' font-size="13"')).join(''),o.alt)}
define('poissonGamma','4.4',0,'poisson-gamma','Rata-rata yang acak','Ubah bentuk dan skala.',[
  [{a:4,b:1},'Rata-rata 4','Kedua sebaran punya rata-rata 4. Ragam Poisson 4, sedangkan ragam campurannya 8.','Ganti ke α = 1, β = 4'],
  [{a:1,b:4},'Rata-rata tetap 4, lebih beragam','Sekarang campurannya paling sering memberi 0, tetapi kadang memberi angka besar. Ragamnya 20.','Ganti ke α = 8, β = 0,5'],
  [{a:8,b:.5},'Rata-rata hampir tetap','Rata-rata gamma masih 4, tetapi ragamnya hanya 2. Campurannya mendekati Poisson, dengan ragam 6. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('a','Bentuk α',1,8,4)+range('b','Skala β',.25,4,1,'',.25),({a,b})=>{
  const m=a*b,N=m<=8?21:41,P=seq(N,k=>poi(m,k)),Q=seq(N,k=>nbGagal(a,b,k)),sisa=Math.max(0,1-sum(Q))
  return [hint(`Kedua sebaran punya rata-rata ${number(m,2)}. Nilai ${N} atau lebih tidak digambar. Peluangnya ${ekorTeks(poiEkor(m,N))} untuk Poisson dan ${ekorTeks(sisa)} untuk campuran.`)+duaBatang(P,Q,{lab:'banyaknya kejadian y',alt:`Poisson dan campuran Poisson-gamma dengan rata-rata ${number(m,2)}. Ragamnya ${number(m,2)} dan ${number(m*(1+b),4)}.`})+kunci([['Poisson, rata-rata tetap','var(--accent)'],['Rata-rata diundi dari gamma','var(--gold)']])+metrics(['Ragam Poisson',number(m,2)],['Ragam campuran',number(m*(1+b),4),`${number(m,2)} + ${number(m*b,4)}`]),
    `Tambahan ragamnya αβ² = ${number(m*b,4)}. Itu ragam dari rata-rata yang diundi.`]
}])

define('khiLab','4.4',0,'khi-nonpusat','Khi-kuadrat nonpusat','Geser λ.',[
  [{p:4,l:0},'λ = 0','K mengikuti Poisson dengan rata-rata λ. Untuk λ = 0, yaitu kasus batasnya, K pasti 0. Derajat bebasnya 4 + 2 × 0 = 4, jadi tidak ada yang dicampur. Rata-ratanya 4.','Naikkan λ ke 2'],
  [{p:4,l:2},'λ = 2','Sekarang K bisa 0, 1, 2, dan seterusnya. Setiap K memberi khi-kuadrat dengan derajat bebas 4 + 2K, lalu semuanya dicampur. Rata-ratanya 4 + 2 × 2 = 8.','Naikkan λ ke 5'],
  [{p:4,l:5},'λ = 5','Bobotnya pindah ke derajat bebas yang lebih besar. Rata-ratanya 14, dan sebarannya lebih lebar. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('p','Derajat bebas p',2,8,4)+range('l','Parameter λ',0,5,2,'',.5),({p,l})=>{
  const K=l===0?1:25,w=seq(K,k=>poi(l,k)),f=x=>sum(w.map((q,k)=>q*gammaPdf(p/2+k,2)(x))),T=40,m=[.1,.2,.5].find(v=>v>=Math.max(...seq(81,i=>f(i/2)))-1e-9),B=bidang(0,T,m,{tx:[0,10,20,30,40],ty:[0,m/2,m],lab:'x',h:206}),r=p+2*l,ek=Math.max(0,sum(w.map((q,k)=>q*gammaInc(p/2+k,T/2)[1])))
  return [hint(`Panah menunjuk rata-rata. ${l===0?'Hanya ada satu komponen, jadi kurvanya tepat.':'Kurva tipis hanya digambar untuk komponen dengan bobot paling sedikit 0,01. Kurva tebal juga menjumlahkan komponen yang lebih kecil, sampai K = 24. Rumusnya punya tak hingga banyak suku, tetapi sisanya terlalu kecil untuk terlihat.'} Peluang di kanan 40 ${ekorTeks(ek)}.`)+svg(312,206,B.latar+luasan(f,B.X,B.Y,0,T,'fill="var(--gold)" fill-opacity=".5" stroke="var(--contrast)" stroke-width="2.5"',200)+B.sumbu+(l===0?'':w.map((q,k)=>q<.01?'':kurva(x=>q*gammaPdf(p/2+k,2)(x),B.X,B.Y,0,T,'stroke="var(--accent)" stroke-width="1.3"',160)).join(''))+garis(B.X(r),B.Y(0)-30,B.X(r),B.Y(0)-9,'stroke="var(--ink)" stroke-width="2.5"')+`<path d="M${B.X(r).toFixed(1)} ${(B.Y(0)-1).toFixed(1)}l-6 -10h12z" fill="var(--ink)"/>`,`Kepadatan khi-kuadrat nonpusat dengan p = ${p} dan λ = ${number(l,1)}. Rata-ratanya ${number(r,1)}.`)+kunci(l===0?[['Khi-kuadrat biasa','var(--gold)']]:[['Campuran','var(--gold)'],['Komponen dikali bobot','var(--accent)']])+metrics(['Rata-rata',number(r,1),`${p} + 2 × ${number(l,1)}`],['Ragam',number(2*p+8*l,1),`2 × ${p} + 8 × ${number(l,1)}`]),
    l===0?`λ = 0 adalah kasus batas. K pasti 0, jadi ini khi-kuadrat biasa dengan ${p} derajat bebas.`:`Bobot terbesar ada di K = ${daftar([...new Set([Math.ceil(l)-1,Math.floor(l)])].map(String))}, yaitu derajat bebas ${daftar([...new Set([Math.ceil(l)-1,Math.floor(l)])].map(k=>String(p+2*k)))}.`]
}])

define('betaBinomial','4.4',0,'beta-binomial','Peluang yang acak','Ubah α dan β.',[
  [{a:1,b:1},'Peluangnya seragam','Beta(1, 1) memberi peluang yang sama untuk selang P yang sama panjang. Akibatnya hasil 0 sampai 10 sukses sama mungkin, masing-masing 1/11.','Ganti ke α = β = 5'],
  [{a:5,b:5},'P lebih sering di tengah','Kedua sebaran berpusat di 5. Ragam campurannya masih lebih besar: sekitar 4,55 dibanding 2,5.','Ganti ke α = 2, β = 8'],
  [{a:2,b:8},'P lebih sering kecil','Rata-ratanya turun menjadi 2. Peluang tidak ada sukses lebih besar untuk campuran. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('a','Parameter α',1,10,1)+range('b','Parameter β',1,10,1),({a,b})=>{
  const n=10,q=a/(a+b),LB=(u,v)=>lgamma(u)+lgamma(v)-lgamma(u+v),P=seq(n+1,x=>bino(n,q,x)),Q=seq(n+1,x=>Math.exp(lpilih(n,x)+LB(x+a,n-x+b)-LB(a,b))),s=a+b,v=n*a*b*(s+n)/(s*s*(s+1)),v0=n*q*(1-q)
  return [hint(`Kedua sebaran punya rata-rata 10 × ${pecahan(a,s)}, yaitu ${bulatkan(n*q,2)}. P diundi sekali di awal, lalu dipakai untuk kesepuluh percobaan.`)+duaBatang(P,Q,{lab:'banyaknya sukses dari 10',alt:`Binomial dan beta-binomial dengan rata-rata ${number(n*q,2)}. Ragamnya ${number(v0,3)} dan ${number(v,3)}.`})+kunci([['Peluang tetap','var(--accent)'],['Peluang diundi dari beta','var(--gold)']])+metrics(['Ragam, peluang tetap',bulatkan(v0,3)],['Ragam, peluang acak',bulatkan(v,3)]),
    a===1&&b===1?'Beta(1, 1) adalah sebaran seragam. Kesebelas hasil punya peluang yang sama, 1/11.':`Ragam campuran ${bulatkan(v/v0,2).replace('≈ ','sekitar ')} kali ragam dengan peluang tetap.`]
}])

define('ragamTotal','4.4',0,'ragam-total','Dua sumber ragam','Geser jarak dan simpangan.',[
  [{d:6,s:1},'Pengamatan 2, 4, 8, dan 10','Ragam di dalam kelompok 1. Ragam antar rata-rata kelompok 9. Totalnya 10.','Perbesar simpangan ke 3'],
  [{d:6,s:3},'Di dalam kelompok lebih menyebar','Ragam di dalam naik menjadi 9. Bagian antar kelompok tetap 9. Totalnya 18.','Dekatkan kedua kelompok'],
  [{d:0,s:3},'Pusat kelompok sama','Bagian antar kelompok menjadi 0. Mengetahui kelompoknya tidak mengurangi ragam. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('d','Jarak pusat kelompok',0,8,6)+range('s','Simpangan di dalam',0,3,1,'',.5),({d,s})=>{
  const A=6-d/2,C=6+d/2,X=skala(-2,14,16,296),dalam=s*s,antar=d*d/4,tot=dalam+antar,L=skala(0,25,0,280);let g=''
  ;[[A,40,'Kelompok 1','var(--accent)'],[C,84,'Kelompok 2','var(--contrast)']].forEach(([c,y,n,w])=>{g+=teks(2,y-16,n,'font-size="13"')+garis(X(-1),y,X(13),y,TIPIS)+garis(X(c),y-9,X(c),y+9,`stroke="${w}" stroke-width="2.5"`)+[c-s,c+s].map((v,i)=>titik(X(v),y+(s===0?(i?7:-7):0),true,w,5.5)).join('')})
  g+=garis(X(-2),112,X(14),112,'stroke="var(--ink)" stroke-width="1.5"')+[-2,0,2,4,6,8,10,12,14].map(v=>garis(X(v),112,X(v),117,'stroke="var(--ink)"')+teks(X(v),133,v<0?'−'+-v:v,tengah+' font-size="13"')).join('')+putus(X(6),20,112)
  g+=teks(16,160,'ragam total','font-size="13" class="q"')+(tot?kotak(16,168,L(dalam),22,'fill="var(--selected)" stroke="var(--accent)" stroke-width="1.5"')+kotak(16+L(dalam),168,L(antar),22,EMAS):garis(16,168,16,190,'stroke="var(--ink)" stroke-width="2"'))
  return [hint('Setiap titik adalah satu pengamatan dengan bobot 1/4. Kalau dua nilai sama, titiknya ditumpuk. Garis tegak pendek: rata-rata kelompok. Garis putus-putus: rata-rata semuanya, yaitu 6.')+svg(312,196,g,`Kelompok 1 di ${number(A-s,1)} dan ${number(A+s,1)}. Kelompok 2 di ${number(C-s,1)} dan ${number(C+s,1)}. Ragam total ${number(tot,2)}.`)+kunci([['Di dalam kelompok','var(--selected)'],['Antar kelompok','var(--gold)']])+metrics(['Ragam total',number(tot,2),`${number(dalam,2)} + ${number(antar,2)}`],['Setelah kelompok diketahui',number(dalam,2)]),
    tot===0?'Keempat pengamatan bernilai 6. Ragamnya 0.':`Di dalam kelompok ${number(s,1)}² = ${number(dalam,2)}. Antar kelompok (${number(d,0)}/2)² = ${number(antar,2)}.`]
}])
// §4.5 Kovarians dan korelasi
const TINGGI=[150,160,170,180,190],BERAT=[[50,65,60,75,80],[60,80,66,50,74],[80,75,60,65,50]]
define('kovLab','4.5',0,'tinggi-berat','Kovarians dan satuan','Ganti satuan atau data.',[
  [{g:0,s:0},'Tinggi dalam cm','Rata-rata hasil kalinya 140 cm·kg. Korelasinya sekitar 0,927. Hampir semua persegi panjang bertanda plus.','Tulis tinggi dalam meter'],
  [{g:0,s:1},'Tinggi dalam meter','Kovariansnya menjadi 1,4 m·kg. Orangnya sama, gambarnya sama, dan korelasinya tetap.','Ganti datanya, tetap dalam meter'],
  [{g:1,s:1},'Data tanpa arah yang jelas','Plus dan minus hampir seimbang. Korelasinya sekitar −0,027. Tekan “Atur sendiri” untuk melihat data yang turun.']
],()=>[pick('g','Data',['Naik bersama','Tanpa arah','Berlawanan'],0)+pick('s','Satuan tinggi',['cm','m'],0),({g,s})=>{
  const y=BERAT[g],mx=170,my=sum(y)/5,K=TINGGI.map((t,i)=>nol((t-mx)*(y[i]-my))),c=sum(K)/5,vx=200,vy=sum(y.map(v=>(v-my)**2))/5,r=c/Math.sqrt(vx*vy),q=+s?100:1,sat=+s?'m':'cm'
  const D=datar(145,195,45,85,{tx:[150,160,170,180,190],ty:[50,60,70,80],lx:`tinggi, ${sat}`,ly:'berat, kg',h:240,fx:v=>number(v/q,2)}),{X,Y}=D
  const kotak2=TINGGI.map((t,i)=>{const a=Math.min(X(t),X(mx)),b=Math.min(Y(y[i]),Y(my)),w=Math.abs(X(t)-X(mx)),h=Math.abs(Y(y[i])-Y(my));return w*h<1?'':kotak(a,b,w,h,K[i]>0?'fill="var(--accent)" fill-opacity=".16" stroke="var(--accent)"':'fill="var(--gold)" fill-opacity=".3" stroke="var(--contrast)" stroke-dasharray="4 3"')}).join('')
  const label=TINGGI.map((t,i)=>teks(X(t)+(t===mx?14:t===150?12:0),Y(y[i])+(t===mx?-7:y[i]>=my?-9:t===150?-7:20),K[i]>0?'+':K[i]<0?'−':'0',tengah+' font-size="16" font-weight="700"')).join('')
  return [hint('Garis putus-putus: kedua rata-rata. Setiap persegi panjang punya sisi sebesar kedua simpangan. Yang biru bertanda +: hasil kalinya positif. Yang kuning bertanda −: hasil kalinya negatif. Tanda 0: tepat di rata-rata, jadi tidak menyumbang.')+svg(312,240,kotak2+garis(X(mx),Y(45),X(mx),Y(85),PUTUS)+garis(X(145),Y(my),X(195),Y(my),PUTUS)+TINGGI.map((t,i)=>titik(X(t),Y(y[i]))).join('')+label+D.sumbu,`Lima orang. Berat berturut-turut ${y.join(', ')} kg. Rata-rata hasil kali simpangan bertandanya ${number(c/q,3)} ${sat} kg.`)+metrics(['Kovarians',`${number(c/q,3)} ${sat}·kg`],['Korelasi',bulatkan(r,3),'tanpa satuan']),
    `Hasil kalinya ${K.map(v=>number(v/q,2)).join('; ')}. Rata-ratanya ${number(c/q,3)}.`]
}])

define('ragamDua','4.5',0,'ragam-dua','Ragam jumlah','Geser korelasi.',[
  [{r:0},'Korelasi 0','Kedua sisi saling tegak lurus. Sisi ketiga adalah √(9 + 16) = 5.','Naikkan korelasi ke 1'],
  [{r:1},'Korelasi 1','Kedua sisi searah. Simpangan bakunya dijumlahkan: 3 + 4 = 7.','Turunkan korelasi ke −1'],
  [{r:-1},'Korelasi −1','Kedua sisi berlawanan arah dan saling menutupi. Simpangan bakunya tinggal 1. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('r','Korelasi ρ',-1,1,0,'',.1),({r})=>{
  const v=25+24*r,s=Math.sqrt(Math.max(0,v)),u=26,ox=118,oy=128,ax=ox+3*u,bx=ax+4*r*u,by=oy-4*Math.sqrt(Math.max(0,1-r*r))*u,lurus=Math.abs(r)===1,geser=lurus?9:0
  const anak=(x1,y1,x2,y2,w,l,o='')=>{const a=Math.atan2(y2-y1,x2-x1);return garis(x1,y1,x2-7*Math.cos(a),y2-7*Math.sin(a),`stroke="${w}" stroke-width="${l}" ${o}`)+`<path d="M${x2.toFixed(1)} ${y2.toFixed(1)}L${(x2-11*Math.cos(a-.42)).toFixed(1)} ${(y2-11*Math.sin(a-.42)).toFixed(1)}L${(x2-11*Math.cos(a+.42)).toFixed(1)} ${(y2-11*Math.sin(a+.42)).toFixed(1)}Z" fill="${w}"/>`}
  const g=anak(ox,oy,ax,oy,'var(--accent)',3.5)+anak(ax,oy-geser,bx,by-geser,'var(--accent)',3.5,'stroke-dasharray="7 4"')+anak(ox,oy+geser,bx,by+geser,'var(--contrast)',4)+(lurus?'':titik(ox,oy,true,'var(--ink)',3.5))
  return [hint(`Panah penuh: simpangan baku X, panjang 3. Panah putus-putus: simpangan baku Y, panjang 4. Panah cokelat: simpangan baku X + Y. Bagian mendatar panah kedua 4ρ = ${number(4*r,1)}.${lurus?' Ketiga panah digeser sedikit supaya semuanya terlihat.':''}`)+svg(312,150,g,`Tiga panah. Panjang pertama 3, kedua 4, dan panah hasilnya ${number(s,2)}.`)+kunci([['X','var(--accent)'],['Y, putus-putus','var(--accent)'],['X + Y','var(--contrast)']])+metrics(['Simpangan baku X + Y',bulatkan(s,2)],['Ragam X + Y',number(v,1),`9 + 16 + 2 × ${number(12*r,1)}`]),
    `(3 + ${number(4*r,1)})² + 16 × (1 − ${number(r*r,2)}) = ${number(v,1)}. ${r===0?'Ragamnya dijumlahkan apa adanya.':r>0?'Gejolaknya saling menguatkan, jadi ragam total lebih besar dari 25.':'Gejolaknya saling menutupi, jadi ragam total lebih kecil dari 25.'}`]
}])

define('pitaLab','4.5',0,'pita','Lebar pita','Geser lebar pita.',[
  [{c:1},'Lebar pita 1','Untuk x yang sama, y masih bisa berubah sejauh 1. Korelasinya sekitar 0,7071.','Sempitkan pita ke 0,1'],
  [{c:.1},'Lebar pita 0,1','Titiknya sangat dekat ke garis. Korelasinya naik menjadi sekitar 0,995. Kovariansnya tetap 1/12.','Lebarkan pita ke 2'],
  [{c:2},'Lebar pita 2','Sekarang rentang Z dua kali rentang X. Korelasinya turun menjadi sekitar 0,4472. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('c','Lebar pita c',.1,2,1,'',.1),({c})=>{
  const D=datar(0,1,0,3,{tx:[0,.5,1],ty:[0,1,2,3],h:250,kiri:80,ujung:230}),{X,Y}=D,r=1/Math.sqrt(1+c*c),vy=(1+c*c)/12
  return [hint(`Titik jatuh merata di dalam pita. Kepadatannya 1/c ${Math.abs(1/c-+(1/c).toFixed(2))<1e-9?'=':'≈'} ${number(1/c,2)}, dan luas pitanya c. Garis cokelat: rata-rata Y untuk setiap x.`)+svg(312,250,poligon([[0,0],[1,1],[1,1+c],[0,c]],X,Y,'fill="var(--selected)" stroke="var(--accent)" stroke-width="2"')+garis(X(0),Y(c/2),X(1),Y(1+c/2),'stroke="var(--contrast)" stroke-width="2.5"')+D.sumbu,`Pita miring dari garis y = x sampai y = x + ${number(c,1)}.`)+metrics(['Korelasi',bulatkan(r,4),`1 ÷ √(1 + ${number(c*c,2)})`],['Ragam Y',bulatkan(vy,4),'ragam X tetap 1/12']),
    `Kovariansnya selalu 1/12. ${c<1?'Rentang Z lebih sempit daripada rentang X, jadi korelasinya tinggi.':c===1?'Rentang Z sama lebar dengan rentang X.':'Rentang Z lebih lebar daripada rentang X, jadi korelasinya lebih rendah.'}`]
}])

define('parabolaLab','4.5',0,'parabola','Pita melengkung','Geser dasar parabola.',[
  [{a:0},'Dasar di tengah','Sisi kiri turun dan sisi kanan naik. Keduanya seimbang, jadi korelasinya tepat 0.','Geser dasar ke 0,5'],
  [{a:.5},'Dasar di 0,5','Sekarang sebagian besar titik ada di sisi yang turun. Korelasinya sekitar −0,8876.','Geser dasar ke 1'],
  [{a:1},'Dasar di ujung kanan','Hampir seluruh kurva turun. Korelasinya sekitar −0,968. Tebal pitanya tidak pernah berubah. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('a','Dasar parabola a',-1,1,0,'',.25),({a})=>{
  const m=a===0||Math.abs(a)<=.25?2:4.5,t=m===2?[0,1,2]:[0,2,4],D=datar(-1,1,0,m,{tx:[-1,-.5,0,.5,1],ty:t,h:226}),{X,Y}=D,f=x=>(x-a)**2,c=nol(-2*a/3),vy=4/45+4*a*a/3+1/1200,r=nol(c/Math.sqrt(vy/3)),xs=seq(61,i=>-1+i/30)
  return [hint(`X seragam dari −1 sampai 1. Untuk setiap x, y ada di antara (x − a)² dan (x − a)² + 0,1. Garis putus-putus: rata-rata X.${m===2?'':' Sumbu tegaknya sekarang sampai 4,5, jadi pita setebal 0,1 tampak lebih tipis.'}`)+svg(312,226,poligon([...xs.map(x=>[x,f(x)]),...xs.slice().reverse().map(x=>[x,f(x)+.1])],X,Y,'fill="var(--accent)" stroke="var(--accent)" stroke-width="1"')+garis(X(0),Y(0),X(0),Y(m),PUTUS)+D.sumbu,`Pita tipis mengikuti parabola dengan dasar di x = ${number(a,2)}.`)+metrics(['Korelasi',bulatkan(r,4)],['Kovarians',c===0?'0':bulatkan(c,4),'−2a/3']),
    a===0?'Kecenderungan lurusnya 0, padahal y hampir ditentukan oleh x.':`Dasarnya di ${a>0?'kanan':'kiri'}, jadi lebih banyak titik di sisi yang ${a>0?'turun':'naik'}. Korelasinya ${a>0?'negatif':'positif'}.`]
}])

define('normalDua','4.5',0,'normal-dua','Normal bivariat','Geser korelasi.',[
  [{r:.8,x:1.5},'Korelasi 0,8, x = 1,5','Pusat sebaran Y pindah ke 0,8 × 1,5 = 1,2. Simpangan bakunya mengecil dari 1 menjadi 0,6.','Ubah korelasi ke 0'],
  [{r:0,x:1.5},'Korelasi 0','Gambar atas: kedua kurva tertutup menjadi lingkaran, dan garis rata-rata Y mendatar di 0. Gambar bawah: kurva kuning, sebaran Y setelah x diketahui, berimpit dengan garis putus-putus, yaitu marginal Y. Jadi mengetahui x tidak mengubah sebaran Y.','Ubah korelasi ke −0,8'],
  [{r:-.8,x:1.5},'Korelasi −0,8','Elipsnya miring turun. Pusat sebaran Y sekarang −1,2. Simpangan bakunya 0,6, sama seperti untuk 0,8. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('r','Korelasi ρ',-.9,.9,.8,'',.1)+range('x','Nilai x yang diketahui',-2,2,1.5,'',.5),({r,x})=>{
  const q=Math.sqrt(1-r*r),m=nol(r*x),D=datar(-3,3,-3,3,{tx:[-2,0,2],ty:[-2,0,2],h:216,kiri:80,ujung:230}),{X,Y}=D,L=k=>seq(73,i=>{const a=i*Math.PI/36;return [k*Math.cos(a),k*(r*Math.cos(a)+q*Math.sin(a))]}),B=bidang(-4,4,1,{tx:[-4,-2,0,2,4],ty:[0,.5,1],lab:'y',h:176}),h=y=>gauss((y-m)/q)/q
  const g1=svg(312,216,poligon(L(2),X,Y,'fill="var(--selected)" stroke="var(--accent)" stroke-width="2"')+poligon(L(1),X,Y,'fill="#c9c7f0" stroke="var(--accent)" stroke-width="2"')+garis(X(-3),Y(-3*r),X(3),Y(3*r),'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="6 4"')+garis(X(x),Y(-3),X(x),Y(3),'stroke="var(--contrast)" stroke-width="2.5"')+titik(X(x),Y(m),true,'var(--contrast)',5)+D.sumbu,`Dua kurva kepadatan sama untuk korelasi ${number(r,1)}. Garis tegak di x = ${number(x,1)}, pusat y di ${number(m,2)}.`)
  const g2=svg(312,176,B.latar+luasan(h,B.X,B.Y,-4,4,'fill="var(--gold)" fill-opacity=".55" stroke="var(--contrast)" stroke-width="2.5"',160)+B.sumbu+kurva(gauss,B.X,B.Y,-4,4,'stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="6 4"'),`Sebaran Y setelah x diketahui berpusat di ${number(m,2)} dengan simpangan baku ${number(q,3)}.`)
  return [hint('Di setiap kurva tertutup, kepadatannya sama. Garis tegak: x yang diketahui. Garis putus-putus cokelat: rata-rata Y untuk setiap x. Gambar kedua: sebaran Y. Kedua ekornya masih berlanjut di luar −4 sampai 4.')+'<div class="berdampingan">'+g1+g2+'</div>'+kunci([['Setelah x diketahui','var(--gold)'],['Marginal Y, putus-putus','var(--accent)']])+metrics([`E(Y | X = ${number(x,1)})`,number(m,2),`${number(r,1)} × ${number(x,1)}`],['Simpangan baku bersyarat',bulatkan(q,3),`√(1 − ${number(r*r,2)})`]),
    r===0?'Korelasinya 0, jadi kedua kurva di gambar bawah berimpit untuk setiap x. Karena (X, Y) normal bivariat, X dan Y bebas.':`Ragam Y turun dari 1 menjadi ${number(1-r*r,2)}. Penurunan ini sama untuk semua x.`]
}])
// §4.6 Distribusi multivariat
define('kubusLab','4.6',0,'kubus','Sumbangan setiap suku','Ubah batasnya.',[
  [{a:.5,b:.75,d:.5},'Kotak di contoh','Keempat suku menyumbang 12, 27, 48, dan 84 dari 1.024. Jumlahnya 171/1.024, sekitar 0,167.','Hapus syarat X₂ dan X₄'],
  [{a:.5,b:1,d:0},'Hanya X₁ yang dibatasi','Peluang X₁ di bawah 1/2 adalah 13/32, sekitar 0,4063. Itu kurang dari 1/2, karena nilai kecil lebih jarang.','Hapus semua syarat'],
  [{a:1,b:1,d:0},'Tanpa syarat','Setiap suku menyumbang 1/4. Jumlahnya 1. Tekan “Atur sendiri” untuk memilih batas lain.']
],()=>[range('a','Batas atas X₁',0,1,.5,'',.25)+range('b','Batas atas X₂',0,1,.75,'',.25)+range('d','Batas bawah X₄',0,1,.5,'',.25),({a,b,d})=>{
  const K=Math.round(4*a),L=Math.round(4*b),e=Math.round(4*d),D=4-e,T=[K**3*L*D,K*L**3*D,16*K*L*D,K*L*(64-e**3)],n=sum(T),p=n/4096,P=[[0,a],[0,b],[0,1],[d,1]],X=skala(0,1,52,288)
  const g1=P.map(([u,v],i)=>{const y=14+i*30;return teks(40,y+12,'X'+bawah(i+1),kanan+' font-size="14"')+kotak(X(0),y,X(1)-X(0),16,'fill="#fff" stroke="var(--line)"')+(v>u?kotak(X(u),y,X(v)-X(u),16,UNGU):garis(X(u),y-3,X(u),y+19,'stroke="var(--contrast)" stroke-width="3"'))}).join('')+[0,.25,.5,.75,1].map(v=>teks(X(v),146,number(v),tengah+' font-size="13"')).join('')
  const m=Math.max(.25,rapih(Math.max(...T)/4096)),B=bidang(.4,4.6,m,{ty:[0,m/2,m],tx:[1,2,3,4],lab:'suku ke-',h:160,kiri:58,fy:v=>number(v,3)})
  return [hint('Pita ungu: nilai yang dihitung. X₃ tidak dibatasi. Batang kuning: bagian peluang dari suku x₁², x₂², x₃², dan x₄².')+'<div class="berdampingan">'+svg(312,154,g1,`X1 dari 0 sampai ${number(a,2)}, X2 dari 0 sampai ${number(b,2)}, X3 dari 0 sampai 1, X4 dari ${number(d,2)} sampai 1.`)+svg(312,160,B.latar+batang(T.map(v=>v/4096),B.X,B.Y,1,()=>EMAS,.6)+B.sumbu,`Sumbangan keempat suku: ${T.map(v=>number(v/4096,4)).join('; ')}.`)+'</div>'+metrics(['Peluang kotak',n===0?'0':n===4096?'1':bulatkan(p,4),n===0||n===4096?'':pecahan(n,4096)],['Volume kotak',bulatkan(a*b*(1-d),4)]),
    n===0?'Salah satu pita tidak punya panjang. Peluangnya 0.':`${T.map(v=>pecahan(v,4096)).join(' + ')} = ${pecahan(n,4096)}.`]
}])

const NILAI4=[[1,6],[1,3],[1,2],[2,3],[5,6]]
define('bersyaratEmpat','4.6',0,'bersyarat-empat','Dua angka diketahui','Pilih x₁ dan x₂.',[
  [{u:1,v:3},'x₁ = 1/3, x₂ = 2/3','Peluang X₃ > 3/4 dan X₄ < 1/2 adalah 203/1.408, sekitar 0,1442.','Ganti keduanya ke 1/6'],
  [{u:0,v:0},'Keduanya 1/6','Kepadatannya lebih bergantung pada x₃ dan x₄. Peluang kotaknya naik menjadi sekitar 0,1575.','Ganti keduanya ke 5/6'],
  [{u:4,v:4},'Keduanya 5/6','Warnanya lebih rata. Peluangnya sekitar 0,1364. Kalau benar-benar rata, peluangnya 1/8. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('u','Nilai x₁',NILAI4.map(([a,b])=>a+'/'+b),1)+pick('v','Nilai x₂',NILAI4.map(([a,b])=>a+'/'+b),3),({u,v})=>{
  const f=([a,b])=>a/b,c=f(NILAI4[u])**2+f(NILAI4[v])**2,z=c+2/3,h=(x,y)=>(c+x*x+y*y)/z,p=(c/8+37/384+1/96)/z
  const D=datar(0,1,0,1,{tx:[0,.5,.75,1],ty:[0,.5,1],lx:'x₃',ly:'x₄',h:216,kiri:80,ujung:230}),{X,Y}=D
  return [hint('Makin gelap, makin padat. Skala warnanya sama untuk semua pilihan. Kotak bergaris tebal: X₃ di atas 3/4 dan X₄ di bawah 1/2.')+svg(312,216,petaPadat(h,X,Y,0,1,0,1,20,20,3)+kotak(X(0),Y(1),X(1)-X(0),Y(0)-Y(1),'fill="none" stroke="var(--edge)"')+kotak(X(.75),Y(.5),X(1)-X(.75),Y(0)-Y(.5),'fill="var(--gold)" fill-opacity=".3" stroke="var(--contrast)" stroke-width="3"')+D.sumbu,`Kepadatan x3 dan x4. Peluang kotaknya ${number(p,4)}.`)+metrics(['Peluang di kotak',bulatkan(p,4),'setelah x₁ dan x₂ diketahui'],['Tanpa keterangan','≈ 0,1426','73/512']),
    `Kepadatannya mendekati ${number(c/z,2)} saat x₃ dan x₄ mendekati 0, dan mendekati ${number((c+2)/z,2)} saat keduanya mendekati 1.`]
}])

const faktor3=(k,t,j)=>Math.round(Math.exp(lgamma(11)-lgamma(k+1)-lgamma(t+1)-lgamma(j+1))),minum=(k,t)=>k+t>10?0:faktor3(k,t,10-k-t)*.5**k*.3**t*.2**(10-k-t)
define('tigaMinuman','4.6',0,'tiga-minuman','Sepuluh pesanan','Pilih susunannya.',[
  [{k:5,t:3},'5 kopi, 3 teh, 2 jus','Ini susunan yang paling mungkin. Peluangnya 0,08505, dan susunan lain lebih kecil.','Ganti ke 10 kopi'],
  [{k:10,t:0},'10 kopi','Hanya ada satu urutan. Peluangnya 1/1.024, kurang dari 0,001.','Ganti ke 3 kopi, 3 teh'],
  [{k:3,t:3},'3 kopi, 3 teh, 4 jus','Urutannya lebih banyak, 4.200. Tetapi setiap urutan lebih jarang. Peluangnya 0,02268. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('k','Banyaknya kopi',0,10,5)+range('t','Banyaknya teh yang diinginkan',0,10,3),({k,t:w})=>{
  const t=Math.min(w,10-k),j=10-k-t,c=faktor3(k,t,j),s=.5**k*.3**t*.2**j,p=c*s,D=datar(-.6,10.6,-.6,10.6,{tx:[0,2,4,6,8,10],ty:[0,2,4,6,8,10],lx:'kopi',ly:'teh',h:246,kiri:66,ujung:246}),{X,Y}=D
  const g=seq(11,a=>seq(11-a,b=>{const q=minum(a,b),r=Math.sqrt(q/.08505)*7.4,ini=a===k&&b===t;return r<.7&&!ini?'':`<circle cx="${X(a).toFixed(1)}" cy="${Y(b).toFixed(1)}" r="${Math.max(ini?4.5:0,r).toFixed(1)}" ${ini?'fill="var(--gold)" stroke="var(--contrast)" stroke-width="2.5"':UNGU}/>`}).join('')).join('')
  return [hint(`Luas lingkaran sebanding dengan peluangnya. Yang terlalu kecil tidak digambar. Pilihanmu selalu digambar, dan diperbesar kalau terlalu kecil. Kuning: ${k} kopi, ${t} teh, ${j} jus.${w>t?` Hanya tersisa ${10-k} pesanan, jadi tehnya dibatasi menjadi ${t}.`:''}`)+svg(312,246,g+D.sumbu,`Peta 66 susunan. Susunan terpilih berpeluang ${lisan(p)}.`)+metrics(['Peluang susunan ini',p<5e-5?'≈ '+ilmiah(p):bulatkan(p,5),`${number(c)} × ${ilmiah(s,3)}`],['Banyak urutan',number(c),`10! ÷ (${k}! × ${t}! × ${j}!)`]),
    `Satu urutan berpeluang 0,5${atas(k)} × 0,3${atas(t)} × 0,2${atas(j)}, yaitu ${Math.abs(+(s/10**Math.floor(Math.log10(s))).toFixed(3)-s/10**Math.floor(Math.log10(s)))<1e-9?'':'sekitar '}${ilmiah(s,3)}.`]
}])

define('sisaKategori','4.6',0,'sisa-kategori','Jus sudah diketahui','Geser banyaknya jus.',[
  [{j:2},'2 jus','Jus sesuai rata-ratanya, yaitu 2. Sisa 8 pesanan, dan rata-rata kopi 8 × 0,625 = 5. Pusatnya sama seperti semula.','Naikkan jus ke 6'],
  [{j:6},'6 jus','Tinggal 4 pesanan. Rata-rata kopi turun dari 5 menjadi 2,5.','Turunkan jus ke 0'],
  [{j:0},'Tidak ada jus','Semua 10 pesanan adalah kopi atau teh. Rata-rata kopi naik menjadi 6,25. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('j','Banyaknya jus',0,10,2),({j})=>{
  const n=10-j,P=seq(11,k=>bino(10,.5,k)),Q=seq(11,k=>bino(n,.625,k)),v=n*.625*.375
  return [hint('Batang ungu: kopi sebelum jus diketahui. Batang kuning: kopi setelah jus diketahui. Jumlah kopi, teh, dan jus selalu 10.')+duaBatang(P,Q,{lab:'banyaknya kopi',alt:`Setelah ${j} jus diketahui, rata-rata kopi ${number(n*.625,3)}.`})+kunci([['Sebelum: binomial(10; 0,5)','var(--accent)'],[n?`Sesudah: binomial(${n}; 0,625)`:'Sesudah: pasti 0','var(--gold)']])+metrics(['Rata-rata kopi',number(n*.625,3),`${n} × 0,625`],['Ragam kopi',bulatkan(v,3),'sebelumnya 2,5']),
    n===0?'Semua pesanan jus. Kopi pasti 0.':`Di antara pesanan yang bukan jus, kopi muncul dengan peluang 0,5 ÷ 0,8 = 0,625.`]
}])

const TAHU=[['Belum ada',()=>true],['A = 1',(a)=>a===1],['A = 1 dan B = 1',(a,b)=>a===1&&b===1],['A = 1 dan B = 0',(a,b)=>a===1&&b===0],['B = 0',(a,b)=>b===0]]
define('tigaKoin','4.6',0,'tiga-koin','Dua koin dan C','Pilih keterangannya.',[
  [{d:0},'Belum ada keterangan','Dari empat hasil, dua memberi C = 1. Peluangnya 1/2.','Beri tahu A = 1'],
  [{d:1},'A = 1','Tersisa dua hasil. Satu memberi C = 1. Peluangnya tetap 1/2. Jadi A sendiri tidak membantu.','Beri tahu juga B = 1'],
  [{d:2},'A = 1 dan B = 1','Tersisa satu hasil, dan C pasti 1. Dua keterangan bersama-sama menentukan C. Tekan “Atur sendiri” untuk pilihan lain.']
],()=>[pick('d','Yang diketahui',TAHU.map(v=>v[0]),0),({d})=>{
  const H=[[1,1],[1,0],[0,1],[0,0]],s=H.filter(([a,b])=>TAHU[d][1](a,b)),c=s.filter(([a,b])=>a===b).length
  return [hint('Empat hasil yang sama mungkin. C = 1 kalau A dan B sama. Baris kuning: hasil yang masih mungkin dan memberi C = 1. Baris yang dicoret tidak cocok dengan keterangan.')+`<table class="koin"><caption class="sr">Empat hasil dua koin dan nilai C</caption><thead><tr><th>A</th><th>B</th><th>C</th><th>Masih mungkin?</th></tr></thead><tbody>${H.map(([a,b])=>{const y=TAHU[d][1](a,b);return `<tr class="${y?a===b?'pilih':'sisa':'buang'}"><td>${a}</td><td>${b}</td><td>${+(a===b)}</td><td>${y?'✓ ya':'× tidak'}</td></tr>`}).join('')}</tbody></table>`+metrics([+d?`P(C = 1 | ${TAHU[d][0]})`:'P(C = 1)',pecahan(c,s.length),`${c} dari ${s.length} hasil`],['Kalau bebas bersama','1/2','tidak pernah berubah']),
    s.length===1?`Setelah keterangan ini, peluang bersyaratnya ${c} bukan lagi 1/2. Jadi A, B, dan C tidak bebas bersama.`:'Peluangnya masih 1/2.']
}])

const padam=(n,r)=>{const y=seq(4,()=>-Math.log(r())).sort((a,b)=>a-b);return y.map((v,i)=>v-(i?y[i-1]:0))}
const acakKe=n=>{const r=undian(n*104729+17);for(let i=0;i<5;i++)r();return r}
define('jarakPadam','4.6',0,'jarak-padam','Jarak waktu padam','Ganti undiannya.',[
  [{m:0,n:1},'Rata-rata menurut teori','Rata-rata waktu tunggunya 1/4, 1/3, 1/2, lalu 1 tahun. Yang terakhir paling lama, karena tinggal satu lampu.','Undi satu kali'],
  [{m:1,n:1},'Satu undian','Satu undian bisa jauh dari rata-rata. Waktu tunggu pertama bahkan bisa lebih lama daripada yang kedua.','Rata-ratakan 2.000 undian'],
  [{m:2,n:1},'Rata-rata 2.000 undian','Rata-ratanya kembali dekat ke 0,25, 0,333, 0,5, dan 1. Tekan “Atur sendiri” untuk mengganti nomor undian.']
],()=>[pick('m','Yang ditampilkan',['Rata-rata teori','Satu undian','Rata-rata 2.000 undian'],0)+range('n','Nomor undian simulasi',1,20,1),({m:w,n})=>{
  const m=+w,T=[1/4,1/3,1/2,1],r=acakKe(n+(m===2?100:0)),U=m===0?T:m===1?padam(n,r):(()=>{const s=[0,0,0,0];for(let i=0;i<2000;i++)padam(n,r).forEach((v,k)=>s[k]+=v);return s.map(v=>v/2000)})(),W=U.map((v,i)=>sum(U.slice(0,i+1))),A=Math.max(2.5,Math.ceil(W[3]*1.02*2)/2),X=skala(0,A,16,298),st=A<=3?.5:A<=6?1:2,tx=seq(Math.floor(A/st)+1,i=>i*st)
  const g1=U.map((v,i)=>kotak(X(W[i]-v),34,X(W[i])-X(W[i]-v),22,i%2?EMAS:UNGU)).join('')+W.map((v,i)=>garis(X(v),28,X(v),62,'stroke="var(--ink)" stroke-width="1.5"')+titik(X(v),28-(i%2?14:0),true,'var(--ink)',3.5)+(i%2?garis(X(v),14,X(v),28,'stroke="var(--ink)" stroke-width="1.5"'):'')).join('')+garis(X(0),62,X(A),62,'stroke="var(--ink)"')+tx.map(v=>garis(X(v),62,X(v),67,'stroke="var(--ink)"')+teks(Math.max(X(v),14),82,number(v,1),tengah+' font-size="13"')).join('')+teks(157,98,'tahun sejak awal',tengah+' font-size="13" class="q"')
  const M=rapih(Math.max(1,...U)*1.02),B=bidang(.4,4.6,M,{ty:[0,M/2,M],tx:[1,2,3,4],lab:'waktu tunggu ke-',h:170,fy:v=>number(v,2)})
  const g2=B.latar+batang(U,B.X,B.Y,1,i=>i%2?UNGU:EMAS,.55)+(m===0?'':T.map((v,i)=>garis(B.X(i+.65),B.Y(v),B.X(i+1.35),B.Y(v),'stroke="var(--contrast)" stroke-width="3"')).join(''))+B.sumbu
  return [hint(`Gambar pertama: titik ke-1 sampai ke-4 menandai ${m===1?'saat lampu padam di satu undian':m?'rata-rata waktu padam dari 2.000 undian':'rata-rata waktu padam menurut teori'}. Gambar kedua: panjang keempat waktu tunggu.${m?' Garis cokelat: rata-rata teori.':' Nomor undian tidak mengubah teori.'}`)+'<div class="berdampingan">'+svg(312,104,g1,`Lampu padam di ${W.map(v=>number(v,2)).join('; ')} tahun.`)+svg(312,170,g2,`Waktu tunggu ${U.map(v=>number(v,3)).join('; ')} tahun.`)+'</div>'+metrics(['Lampu terakhir padam',bulatkan(W[3],3)+' tahun',m===0?'rata-rata, 25/12':m===1?`undian nomor ${n}`:'rata-rata 2.000 undian'],['Waktu tunggu terpanjang','ke-'+(U.indexOf(Math.max(...U))+1),bulatkan(Math.max(...U),3)+' tahun']),
    `Keempat waktu tunggunya ${U.map(v=>number(v,3)).join('; ')} tahun.`]
}])
// §4.7 Ketaksamaan
const PANGKAT=[[2,2,'2','2'],[3,1.5,'3','3/2'],[1.5,3,'3/2','3']]
define('youngLab','4.7',0,'dua-luas','Dua luas','Ubah a, b, dan p.',[
  [{k:0,a:1,b:1.5},'p = 2, a = 1, b = 1,5','Kurvanya garis lurus. Kedua luas berjumlah 1,625. Persegi panjangnya 1,5. Kelebihannya 0,125.','Samakan a dengan b'],
  [{k:0,a:1.5,b:1.5},'Kurva lewat sudut','Sekarang tidak ada kelebihan. Luasnya masing-masing 1,125. Jumlahnya 2,25, sama dengan persegi panjang.','Coba p = 3'],
  [{k:1,a:.5,b:.25},'p = 3, a = 0,5, b = 0,25','Sekarang kurvanya y = x². Supaya lewat di sudut, b harus a². Di sini 0,25 = 0,5². Jumlah kedua luas 0,125, sama dengan ab. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('k','Pangkat p dan q',['p = 2, q = 2','p = 3, q = 3/2','p = 3/2, q = 3'],0)+range('a','Lebar a',.25,1.5,1,'',.25)+range('b','Tinggi b',.25,1.5,1.5,'',.25),({k,a,b})=>{
  const [p,q,tp,tq]=PANGKAT[k],f=x=>x**(p-1),h=y=>y**(q-1),A=a**p/p,C=b**q/q,s=nol(A+C-a*b),n=40
  const D=datar(0,2.4,0,2.4,{tx:[0,.5,1,1.5,2],ty:[0,.5,1,1.5,2],lx:'a',ly:'b',h:216,kiri:80,ujung:230}),{X,Y}=D
  const bawahK=[[0,0],...seq(n+1,i=>[a*i/n,f(a*i/n)]),[a,0]],kiriK=[[0,0],...seq(n+1,i=>[h(b*i/n),b*i/n]),[0,b]]
  return [hint('Ungu: luas di bawah kurva sampai a. Kuning: luas di kiri kurva sampai b. Persegi panjang bergaris tebal: a × b.')+svg(312,216,poligon(bawahK,X,Y,'fill="var(--accent)" fill-opacity=".28" stroke="none"')+poligon(kiriK,X,Y,'fill="var(--gold)" fill-opacity=".6" stroke="none"')+kurva(f,X,Y,0,p===3?Math.sqrt(2.4):2.4,'stroke="var(--accent)" stroke-width="2.5"',80)+kotak(X(0),Y(b),X(a)-X(0),Y(0)-Y(b),'fill="none" stroke="var(--contrast)" stroke-width="3"')+D.sumbu,`Kurva y = x pangkat ${number(p-1,1)}. Luas ungu ${number(A,3)}, luas kuning ${number(C,3)}, persegi panjang ${number(a*b,4)}.`)+metrics(['Kedua luas',bulatkan(A+C,4),`${bulatkan(A,3)} dan ${bulatkan(C,3)}`],['Persegi panjang ab',bulatkan(a*b,4)]),
    s===0?'Kurva lewat tepat di sudut persegi panjang. Kedua ruas sama.':`Kelebihannya ${bulatkan(s,4).replace('≈ ','sekitar ')}. Ia selalu positif kalau kurva tidak lewat di sudut.`]
}])

define('cauchyLab','4.7',0,'batas-kali','Batas hasil kali','Geser c.',[
  [{c:3},'c = 3','Semua titik ada di garis y = x. Rata-rata hasil kalinya 14/3, sama dengan batasnya.','Naikkan c ke 6'],
  [{c:6},'c = 6','Titik ketiga keluar dari garis. Rata-rata hasil kalinya sekitar 7,667, dan batasnya sekitar 7,986.','Ubah c ke −3'],
  [{c:-3},'c = −3','Rata-rata xy sekarang −4/3, dan nilai mutlaknya 4/3. Rata-rata |xy| masih 14/3, sama dengan batas, karena |y| = |x|. Bedanya muncul karena tanda xy berganti. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('c','Nilai c',-6,6,3),({c})=>{
  const s=5+3*c,t=5+3*Math.abs(c),b=Math.sqrt(14*(5+c*c))/3,sama=Math.abs(c)===3,k=(5+3*c)/14
  const D=datar(0,3.4,-6.6,6.6,{tx:[0,1,2,3],ty:[-6,-3,0,3,6],h:226}),{X,Y}=D
  return [hint('Tiga pasangan yang sama mungkin. Garis tegak ke setiap titik menunjukkan nilai y. Garis cokelat putus-putus: y = x dan y = −x.')+svg(312,226,garis(X(0),Y(0),X(3.4),Y(0),'stroke="var(--edge)"')+garis(X(0),Y(0),X(3.4),Y(3.4),PUTUS)+garis(X(0),Y(0),X(3.4),Y(-3.4),PUTUS)+[[1,1],[2,2],[3,c]].map(([x,y])=>garis(X(x),Y(0),X(x),Y(y),'stroke="var(--accent)" stroke-width="2"')+titik(X(x),Y(y),true,'var(--accent)',5.5)).join('')+D.sumbu,`Titik (1, 1), (2, 2), dan (3, ${number(c)}).`)+metrics(['|E(XY)|',bulatkan(Math.abs(s)/3,3),`|1 + 4 ${c<0?'−':'+'} ${number(3*Math.abs(c))}| ÷ 3`],['E|XY|',bulatkan(t/3,3)],['Batas',sama?'≈ 4,667':bulatkan(b,3),`√(14/3) × √(${5+c*c}/3)`]),
    sama?(c>0?'Y = X, jadi ketiganya sama, yaitu 14/3.':'|Y| = |X|, jadi yang kedua sama dengan batas. Yang pertama lebih kecil karena tandanya berganti.'):`Batasnya lebih besar, karena |y| bukan kelipatan tetap dari |x|.`]
}])

const LENGKUNG=[['x²',x=>x*x,x=>2*x,1],['1/x',x=>1/x,x=>-1/x/x,1],['ln x',x=>Math.log(x),x=>1/x,-1]]
const sumbuLengkung=k=>[{m:16,min:0,ty:[0,4,8,12,16]},{m:2.2,min:0,ty:[0,.5,1,1.5,2]},{m:1.6,min:-.8,ty:[-.5,0,.5,1,1.5]}][k]
const petak=(k,lab,h=216)=>{const s=sumbuLengkung(k),X=skala(0,4.1,44,300),Y=skala(s.min,s.m,h-42,12),d=h-42;return {X,Y,h,dasar:garis(44,d,300,d,'stroke="var(--ink)"')+garis(44,d,44,12,'stroke="var(--ink)"')+[0,1,2,3,4].map(v=>garis(X(v),d,X(v),d+5,'stroke="var(--ink)"')+teks(X(v),d+20,v,tengah+' font-size="13"')).join('')+s.ty.map(v=>garis(39,Y(v),44,Y(v),'stroke="var(--ink)"')+teks(36,Y(v)+4.5,number(v),kanan+' font-size="13"')).join('')+(k===2?garis(44,Y(0),300,Y(0),'stroke="var(--line)"'):'')+teks(172,h-4,lab,tengah+' font-size="13" class="q"')}}
define('busurLab','4.7',0,'busur','Tali busur','Geser λ.',[
  [{k:0,l:.5},'x², di tengah tali','Di x = 2, tali busur setinggi 5. Kurvanya setinggi 4. Talinya di atas.','Ganti ke ln x'],
  [{k:2,l:.5},'ln x, di tengah tali','Di x = 2, tali busur sekitar 0,5493 dan kurvanya sekitar 0,6931. Sekarang talinya di bawah.','Ganti ke 1/x'],
  [{k:1,l:.5},'1/x, di tengah tali','Tali busur sekitar 0,6667 dan kurvanya 0,5. Contoh ini memperlihatkan bentuk cembung. Bukti untuk semua titik memakai turunan kedua. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('k','Fungsi g',LENGKUNG.map(v=>v[0]),0)+range('l','Bobot λ untuk titik kiri, x = 1',0,1,.5,'',.1),({k,l})=>{
  const [n,g,u,c]=LENGKUNG[k],P=petak(k,'x'),{X,Y}=P,z=+(l+3*(1-l)).toFixed(6),t=nol(l*g(1)+(1-l)*g(3)),v=nol(g(z)),sama=l===0||l===1,a=k===1?1/2.2:k===2?Math.exp(-.8):0
  return [hint('Kurva ungu: g. Garis cokelat: tali busur dari x = 1 ke x = 3. Titik kuning: di tali busur. Titik putih: di kurva. Garis putus-putus pendek: garis singgung di kedua ujung. Saat λ naik dari 0 ke 1, kedua titik bergerak dari kanan ke kiri.')+svg(312,216,P.dasar+kurva(g,X,Y,a,4,'stroke="var(--accent)" stroke-width="3"')+garis(X(1),Y(g(1)),X(3),Y(g(3)),'stroke="var(--contrast)" stroke-width="2.5"')+[[1,.5,1.7],[3,2.3,3.7]].map(([x,p,q])=>garis(X(p),Y(g(x)+u(x)*(p-x)),X(q),Y(g(x)+u(x)*(q-x)),'stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="5 4"')).join('')+garis(X(z),Y(t),X(z),Y(v),'stroke="var(--ink)" stroke-width="2"')+[1,3].map(x=>titik(X(x),Y(g(x)),true,'var(--contrast)',4)).join('')+titik(X(z),Y(v),false,'var(--accent)',5)+tanda(X(z),Y(t)),`Fungsi ${n}. Di x = ${number(z,2)}, tali busur ${number(t,4)} dan kurva ${number(v,4)}.`)+metrics(['Tinggi tali busur',bulatkan(t,4),`${number(l,1)} × g(1) + ${number(1-l,1)} × g(3)`],['Tinggi kurva',bulatkan(v,4),`g(${number(z,2)})`]),
    sama?'Di ujung, tali busur dan kurva bertemu.':`Di sini tali busurnya di ${c>0?'atas':'bawah'} kurva, dan kedua garis singgung di ${c>0?'bawah':'atas'}nya. Begitulah bentuk fungsi ${c>0?'cembung':'cekung'}.`]
}])

define('jensenLab','4.7',0,'jensen','Rata-rata nilai','Sebarkan nilainya.',[
  [{k:0,d:1},'x², kartu 1, 2, 3','Rata-rata kuadratnya 14/3, sekitar 4,667. Kuadrat rata-ratanya 4. Selisihnya ragam X, yaitu 2/3.','Sebarkan d ke 1,5'],
  [{k:0,d:1.5},'x², lebih menyebar','Rata-ratanya tetap 2, tetapi selisihnya naik menjadi 1,5.','Ganti ke 1/x'],
  [{k:1,d:1.5},'1/x, d = 1,5','Nilai 0,5 memberi 1/x = 2, jauh di atas yang lain. Rata-ratanya sekitar 0,9286, sedangkan 1/2 = 0,5. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('k','Fungsi g',LENGKUNG.map(v=>v[0]),0)+range('d','Sebaran d',0,1.5,1,'',.25),({k,d})=>{
  const [n,g,u,c]=LENGKUNG[k],P=petak(k,'x'),{X,Y}=P,V=[2-d,2,2+d],e=nol(sum(V.map(g))/3),m=g(2),s=nol(e-m),a=k===1?1/2.2:k===2?Math.exp(-.8):0,L=x=>m+u(2)*(x-2),lo=k===0?1:0
  return [hint(`Kurva ungu: g. Garis putus-putus: garis singgung di x = 2. Titik ungu: g untuk kartu 2 − d dan 2 + d. Titik putih: g(2), nilai untuk kartu tengah. Titik kuning: rata-rata ketiga nilai.${d?'':' Saat d = 0, semua titik berimpit.'}`)+svg(312,216,P.dasar+kurva(g,X,Y,a,4,'stroke="var(--accent)" stroke-width="3"')+garis(X(lo),Y(L(lo)),X(4),Y(L(4)),'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="6 4"')+(d?garis(X(2),Y(e),X(2),Y(m),'stroke="var(--ink)" stroke-width="2"')+V.map(x=>x===2?'':titik(X(x),Y(g(x)),true,'var(--accent)',5)).join(''):'')+tanda(X(2),Y(e))+titik(X(2),Y(m),false,'var(--accent)',4),`Fungsi ${n}. Rata-rata nilai ${number(e,4)}, nilai di rata-rata ${number(m,4)}.`)+metrics(['E(g(X))',bulatkan(e,4),'rata-rata nilai'],['g(E(X))',bulatkan(m,4),'nilai di rata-rata 2']),
    d===0?'Ketiga kartu bernomor 2. X selalu 2, jadi keduanya sama.':`E(g(X)) dikurangi g(E(X)) adalah ${bulatkan(s,4).replace('≈ ','sekitar ')}. ${c>0?'Kurvanya di atas garis singgung, jadi rata-rata nilainya lebih besar.':'Kurvanya di bawah garis singgung, jadi rata-rata nilainya lebih kecil.'}`]
}])

define('tigaRata','4.7',0,'tiga-rata-rata','Pergi dan pulang','Ubah kecepatannya.',[
  [{a:10,b:30},'Pergi 10, pulang 30','Pergi 3 jam, pulang 1 jam. 60 km dalam 4 jam memberi 15 km/jam, yaitu rata-rata harmonik.','Percepat pulangnya ke 60'],
  [{a:10,b:60},'Pulang 60 km/jam','Waktu pulang tinggal setengah jam, tetapi pergi tetap 3 jam. Kecepatan rata-ratanya hanya naik ke sekitar 17,14 km/jam.','Samakan keduanya di 20'],
  [{a:20,b:20},'Keduanya 20','Kalau kecepatannya sama, ketiga rata-rata juga sama. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('a','Kecepatan pergi, km/jam',5,60,10,'',5)+range('b','Kecepatan pulang, km/jam',5,60,30,'',5),({a,b})=>{
  const H=2*a*b/(a+b),G=Math.sqrt(a*b),A=(a+b)/2,X=skala(0,60,20,292),t=30/a,u=30/b,T=skala(0,12,20,292)
  const baris=(v,y,n,w)=>garis(X(0),y,X(60),y,'stroke="var(--line)"')+`<path d="M${X(v).toFixed(1)} ${y-8}L${(X(v)+8).toFixed(1)} ${y}L${X(v).toFixed(1)} ${y+8}L${(X(v)-8).toFixed(1)} ${y}Z" fill="${w}" stroke="var(--ink)"/>`+teks(20,y-12,n,'font-size="13"')
  const g=[a,b].map(v=>garis(X(v),14,X(v),150,'stroke="var(--edge)" stroke-dasharray="4 4"')).join('')+baris(H,40,'harmonik','var(--gold)')+baris(G,88,'geometrik','#fff')+baris(A,136,'aritmetik','var(--accent)')+garis(20,154,292,154,'stroke="var(--ink)"')+[0,10,20,30,40,50,60].map(v=>garis(X(v),154,X(v),159,'stroke="var(--ink)"')+teks(X(v),174,v,tengah+' font-size="13"')).join('')+teks(156,190,'km/jam',tengah+' font-size="13" class="q"')
  const r=kotak(T(0),4,T(t)-T(0),22,UNGU)+kotak(T(t),4,T(t+u)-T(t),22,EMAS)+garis(20,26,292,26,'stroke="var(--ink)"')+[0,2,4,6,8,10,12].map(v=>garis(T(v),26,T(v),31,'stroke="var(--ink)"')+teks(T(v),46,v,tengah+' font-size="13"')).join('')+teks(156,62,'jam',tengah+' font-size="13" class="q"')
  return [hint('Garis putus-putus: kedua kecepatan. Belah ketupat: ketiga rata-rata. Di bawah: lama pergi (ungu) lalu lama pulang (kuning), untuk jalan 30 km.')+'<div class="berdampingan">'+svg(312,194,g,`Harmonik ${number(H,2)}, geometrik ${number(G,2)}, aritmetik ${number(A,2)} km per jam.`)+svg(312,66,r,`Pergi ${number(t,2)} jam, pulang ${number(u,2)} jam.`)+'</div>'+metrics(['Harmonik',bulatkan(H,2),'jarak ÷ waktu'],['Geometrik',bulatkan(G,2)],['Aritmetik',bulatkan(A,2)]),
    `Total waktu ${bulatkan(t+u,3).replace('≈ ','sekitar ')} jam untuk 60 km. Kecepatan rata-rata di sepanjang jalan ${bulatkan(H,2).replace('≈ ','sekitar ')} km/jam.`]
}])

const PASANG=[['h = x², ikut naik',x=>x*x,1],['h = 7 − x, turun',x=>7-x,-1],['h = (x − 3,5)², turun lalu naik',x=>(x-3.5)**2,0],['h = 1 untuk 5 dan 6, selain itu 0',x=>+(x>=5),1]]
define('searahLab','4.7',0,'dadu-searah','Dua fungsi dadu','Pilih h.',[
  [{k:0},'Keduanya naik','Rata-rata hasil kalinya 73,5. Hasil kali rata-ratanya sekitar 53,083. Nilai besar bertemu nilai besar.','Ganti ke h yang turun'],
  [{k:1},'Satu naik, satu turun','Rata-rata hasil kalinya sekitar 9,333, lebih kecil daripada 12,25.','Ganti ke turun lalu naik'],
  [{k:2},'Tidak searah dan tidak berlawanan','Di sini keduanya kebetulan sama, sekitar 10,208. Teorema ini tidak memberi kesimpulan untuk h seperti ini. Tekan “Atur sendiri” untuk pilihan lain.']
],()=>[pick('k','Fungsi h',PASANG.map(v=>v[0]),0),({k})=>{
  const [n,h,c]=PASANG[k],V=seq(6,i=>i+1),H=V.map(h),e=sum(V.map((x,i)=>x*H[i]))/6,m=3.5*sum(H)/6,a=Math.max(...H),maks=rapih(a),B=bidang(.4,6.6,maks,{tx:V,ty:[0,maks/2,maks],lab:'angka dadu x',h:180,kiri:46})
  return [hint('Batang: nilai h untuk setiap angka dadu. g adalah angka dadunya sendiri, jadi selalu naik.')+svg(312,180,B.latar+batang(H,B.X,B.Y,1,()=>UNGU,.6)+B.sumbu,`Nilai h: ${H.map(v=>number(v,2)).join('; ')}.`)+metrics(['E(g(X)h(X))',bulatkan(e,3),'rata-rata hasil kali'],['E(g(X)) E(h(X))',bulatkan(m,3),`3,5 × E(h(X)), dengan E(h(X)) ${Number.isInteger(+(sum(H)/6*1000).toFixed(6))?'=':'≈'} ${number(sum(H)/6,3)}`]),
    Math.abs(e-m)<1e-9?'Keduanya sama, walaupun g dan h tidak bebas.':e>m?'Searah, jadi rata-rata hasil kalinya lebih besar.':'Berlawanan, jadi rata-rata hasil kalinya lebih kecil.']
}])
// §4.9 Catatan
const ribu=v=>number(v,1)+' ribu'
define('duaAmplop','4.9',0,'dua-amplop','Isi yang tetap','Simpan atau tukar.',[
  [{s:0,m:100},'Selalu simpan','Separuh waktu kamu memegang 100 ribu, separuh waktu 200 ribu. Rata-ratanya 150 ribu.','Selalu tukar'],
  [{s:1,m:100},'Selalu tukar','Sekarang hasilnya 200 ribu atau 100 ribu. Rata-ratanya tetap 150 ribu.','Ganti isi kecil menjadi 40 ribu'],
  [{s:1,m:40},'Isi kecil 40 ribu','Rata-rata menyimpan dan menukar sama-sama 60 ribu. Satu kali menukar bisa menambah atau mengurangi 40 ribu, tetapi rata-rata perubahannya 0. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('s','Pilihanmu',['Selalu simpan','Selalu tukar'],0)+range('m','Isi amplop kecil m, ribu rupiah',10,200,100,'',10),({s,m})=>{
  const t=+s,K=[[m,2*m],[2*m,m]],a=rapih(2*m),X=skala(0,a,16,296)
  const g=K.map(([x,y],i)=>{const h=t?y:x,d=h-x,y0=20+i*74;return teks(16,y0,`Kamu mengambil ${ribu(x)}`,'font-size="14" font-weight="700"')+kotak(X(0),y0+10,X(x)-X(0),14,'fill="#fff" stroke="var(--accent)" stroke-width="1.5"')+kotak(X(0),y0+28,X(h)-X(0),14,EMAS)}).join('')+garis(16,142,296,142,'stroke="var(--ink)"')+[0,a/2,a].map(v=>teks(Math.min(X(v),310-number(v).length*3.7),160,number(v),tengah+' font-size="13"')).join('')+teks(156,176,'ribu rupiah',tengah+' font-size="13" class="q"')
  return [hint(`Dua keadaan yang sama mungkin. Batang putih: isi amplop yang kamu ambil. Batang kuning: isi yang akhirnya kamu bawa setelah ${t?'menukar':'menyimpan'}.`)+svg(312,180,g,`Keadaan pertama membawa pulang ${t?2*m:m} ribu, keadaan kedua ${t?m:2*m} ribu.`)+metrics(['Rata-rata yang dibawa',ribu(1.5*m),`(${number(t?2*m:m)} + ${number(t?m:2*m)}) ÷ 2`],['Perubahan rata-rata','0',t?`+${number(m)} atau −${number(m)}`:'tidak menukar']),
    `Jumlah kedua amplop selalu ${ribu(3*m)}. ${t?'Yang bertambah di satu keadaan sama dengan yang berkurang di keadaan lain.':'Tekan “Selalu tukar” untuk membandingkan.'}`.replace('Tekan “Selalu tukar” untuk membandingkan.','Kalau ditukar, rata-ratanya sama.')]
}])

const LIHAT=[50,100,200,400]
define('amplopDiskret','4.9',0,'amplop-peluang','Model diskret','Pilih isi yang terlihat.',[
  [{x:1,a:60,b:25},'Kamu melihat 100 ribu','Kamu memegang 100 ribu. Peluang awalnya 0,60 untuk M = 50, jadi amplopmu yang besar, dan 0,25 untuk M = 100, jadi amplopmu yang kecil. Itu bobotnya. Setelah isinya terlihat, bagi dengan jumlahnya, 0,85. Peluang amplopmu kecil menjadi 0,25/0,85, sekitar 0,294. Karena 0,60 lebih dari 2 × 0,25, simpan. Rata-rata amplop lain sekitar 94,1 ribu.','Ganti ke 200 ribu'],
  [{x:2,a:60,b:25},'Kamu melihat 200 ribu','Kamu memegang 200 ribu. Bobotnya 0,25 kalau amplopmu yang besar, dan 0,15 kalau amplopmu yang kecil. Karena 0,25 kurang dari 2 × 0,15, tukar. Rata-rata amplop lain 212,5 ribu.','Ganti ke 400 ribu'],
  [{x:3,a:60,b:25},'Kamu melihat 400 ribu','Amplop kecil tidak pernah berisi 400 ribu. Jadi ini pasti amplop besar. Simpan. Tekan “Atur sendiri” untuk mencoba.']
],()=>[pick('x','Isi yang kamu lihat',LIHAT.map(v=>v+' ribu'),1)+range('a','Peluang M = 50, dalam %',0,100,60,'%',5)+range('b','Peluang M = 100 yang diinginkan, dalam %',0,100,25,'%',5),({x:i,a,b:w})=>{
  const b=Math.min(w,100-a),c=100-a-b,P={50:a,100:b,200:c},x=LIHAT[i],u=P[x]||0,v=P[x/2]||0,T=u+v,e=T?(2*x*u+x/2*v)/T:0,X=skala(0,100,16,296)
  const batas=w>b?`Jumlah peluang harus 100%, jadi M = 100 dibatasi menjadi ${b}%. `:''
  const g=[[u,`M = ${x}, amplopmu kecil`,UNGU],[v,`M = ${x/2}, amplopmu besar`,EMAS]].map(([q,n,o],k)=>teks(16,18+k*52,`${n}: ${number(q/100,2)}`,'font-size="14"')+(q?kotak(X(0),26+k*52,X(q)-X(0),18,o):garis(X(0),26+k*52,X(0),44+k*52,'stroke="var(--ink)" stroke-width="2"'))).join('')+garis(16,102,296,102,'stroke="var(--ink)"')+[0,.5,1].map(t=>teks(Math.min(X(t*100),310-number(t).length*3.7),120,number(t),tengah+' font-size="13"')).join('')
  const putus=T===0?'tidak mungkin':e>x?'tukar':e<x?'simpan':'seri'
  return [hint(`${batas}Peluang M: 50 ribu ${a}%, 100 ribu ${b}%, 200 ribu ${c}%. Batang: peluang awal untuk dua nilai M yang mungkin, kalau amplopmu kecil atau besar. Faktor ½ untuk memilih amplop tidak digambar. Batangnya belum dibagi dengan jumlahnya.`)+svg(312,126,g,`Kamu memegang ${x} ribu. Bobotnya ${number(u/100,2)} kalau amplop yang kamu pegang kecil, dan ${number(v/100,2)} kalau amplop yang kamu pegang besar. ${T?`Peluang memegang yang kecil ${number(u/100,2)} dibagi ${number(T/100,2)}.`:'Angka ini tidak mungkin terlihat.'}`)+metrics(['Rata-rata amplop lain',T?bulatkan(e,1)+' ribu':'tidak ada',T?`kamu melihat ${x} ribu`:'peluang melihatnya 0'],['Peluang amplopmu kecil',T?bulatkan(u/T,3):'tidak ada',T?`${number(u/100,2)} ÷ ${number(T/100,2)}`:'']),
    T===0?`Dengan peluang ini, angka ${x} ribu tidak pernah muncul. Jadi tidak ada keputusan yang perlu dibuat.`:putus==='seri'?'Seri: menukar dan menyimpan memberi rata-rata yang sama.':`Lebih baik ${putus}. Bobot kalau amplopmu besar ${number(v/100,2)}, ${v<2*u?'kurang':'lebih'} dari dua kali bobot kalau amplopmu kecil, 2 × ${number(u/100,2)} = ${number(2*u/100,2)}.`]
}])

define('amplopKontinu','4.9',0,'amplop-kurva','Model kontinu','Geser angka yang terlihat.',[
  [{l:1,x:2},'Kamu melihat 200 ribu','Persegi panjang di x lebih rendah, tetapi dua kali lebih lebar. Rata-rata amplop lain sekitar 2,27 satuan, yaitu sekitar 227 ribu. Ini lebih dari 200 ribu. Jadi tukar.','Geser ke 400 ribu'],
  [{l:1,x:4},'Kamu melihat 400 ribu','Sekarang amplop besar jauh lebih mungkin. Rata-rata amplop lain sekitar 3,28 satuan, yaitu sekitar 328 ribu. Ini kurang dari 400 ribu. Jadi simpan.','Ubah laju menjadi 0,5'],
  [{l:.5,x:4},'Isi amplop biasanya lebih besar','Dengan laju 0,5, rata-rata isi amplop kecil naik menjadi 2 satuan, yaitu 200 ribu. Ambangnya ikut naik ke sekitar 5,55 satuan. Jadi 400 ribu sekarang layak ditukar. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('x','Angka yang kamu lihat x, dalam satuan 100 ribu',.5,6,2,'',.5)+range('l','Laju λ',.5,2,1,'',.5),({x,l})=>{
  const f=t=>l*Math.exp(-l*t),u=f(x),v=f(x/2)/2,w=u/(u+v),e=w*2*x+(1-w)*x/2,ambang=2*Math.log(4)/l,cetak=ambang/2,d=.5,B=bidang(0,7,l,{tx:[0,1,2,3,4,5,6,7],ty:[0,l/2,l],lab:'isi amplop kecil M, × 100 ribu',h:210,kiri:46,fy:t=>number(t,2)}),{X,Y}=B
  const petak=(p,w,o)=>kotak(X(p),Y(f(p)),X(w)-X(0),Y(0)-Y(f(p)),o+' stroke-width="2"'),g=B.latar+petak(x/2,d/2,'fill="var(--gold)" stroke="var(--contrast)"')+petak(x,d,'fill="var(--selected)" stroke="var(--accent)"')+kurva(f,X,Y,0,7)+B.sumbu+teks(X(x/2)+2,Y(f(x/2))-6,'x/2','font-size="13" font-weight="700"')+teks(X(x)+6,Y(f(x))-6,'x','font-size="13" font-weight="700"')
  return [hint(`Ungu, di x: amplopmu yang kecil, lebar 0,5. Kuning, di x/2: amplopmu yang besar, lebar 0,25. Perbandingan luasnya sama dengan perbandingan bobotnya.${Math.min(u,2*v)<.02*l?' Persegi panjang yang sangat rendah menempel di sumbu, di bawah hurufnya.':''} Kurva: PDF isi amplop kecil. Di kanan 7 masih ada peluang ${ekorTeks(Math.exp(-7*l))}.`)+svg(312,210,g,`Persegi panjang di x = ${number(x,1)} setinggi ${angka(u)}. Persegi panjang di x/2 = ${number(x/2,2)} setinggi ${angka(2*v)}, dengan lebar setengahnya.`)+metrics(['Rata-rata amplop lain',bulatkan(e,2)+' satuan',`sekitar ${number(100*e,0)} ribu; kamu melihat ${number(100*x)} ribu`],['Peluang amplopmu kecil',bulatkan(w,3)],['Ambang 2 ln 4 ÷ λ',bulatkan(ambang,2)+' satuan',`sekitar ${number(100*ambang,0)} ribu`]),
    `${number(x,1)} ${x<ambang?'kurang':'lebih'} dari ambang, jadi lebih baik ${x<ambang?'tukar':'simpan'}. ${x>cetak&&x<ambang?`Ambang di cetakan buku, 2 ln 2 ÷ λ, hanya sekitar ${number(cetak,2)}. Ia menyuruh menyimpan di sini, dan itu keliru.`:''}`.trim()]
}])

define('pangkatLab','4.9',0,'geser-pangkat','Rata-rata pangkat','Geser pangkatnya.',[
  [{r:1,c:60},'r = 1, aritmetik','(10 + 20 + 60) ÷ 3 = 30.','Geser r ke −1'],
  [{r:-1,c:60},'r = −1, harmonik','Angka kecil sekarang lebih berpengaruh. Hasilnya 18.','Geser r ke 0'],
  [{r:0,c:60},'r = 0, geometrik','Di pangkat 0 kita memakai limitnya: akar pangkat tiga dari 12.000, sekitar 22,89. Kurvanya terus naik dari kiri ke kanan. Tekan “Atur sendiri” untuk mencoba.']
],()=>[range('r','Pangkat r',-6,6,1,'',.5)+range('c','Angka ketiga',5,60,60,'',5),({r,c})=>{
  const V=[10,20,c],A=r=>Math.abs(r)<1e-9?Math.cbrt(V[0]*V[1]*V[2]):(sum(V.map(v=>v**r))/3)**(1/r),a=A(r),B=bidang(-6,6,60,{tx:[-6,-4,-2,0,2,4,6],ty:[0,20,40,60],lab:'pangkat r',h:204}),{X,Y}=B,lo=Math.min(...V),hi=Math.max(...V),nama={'-1':'harmonik','0':'geometrik','1':'aritmetik'}[String(r)]
  return [hint('Garis putus-putus: angka terkecil dan terbesar. Kurva: rata-rata pangkat untuk setiap r. Titik putih: r = −1, 0, dan 1. Titik kuning: pilihanmu sekarang. Ia bisa menutupi satu titik putih.')+svg(312,204,B.latar+[lo,hi].map(v=>garis(X(-6),Y(v),X(6),Y(v),PUTUS)).join('')+kurva(A,X,Y,-6,6)+[-1,0,1].map(q=>titik(X(q),Y(A(q)),false,'var(--accent)',4)).join('')+tanda(X(r),Y(a))+B.sumbu,`Untuk r = ${number(r,1)}, rata-rata pangkatnya ${number(a,2)}.`)+metrics([`Rata-rata pangkat ${number(r,1)}`,bulatkan(a,2),nama||''],['Terkecil dan terbesar',`${number(lo)} dan ${number(hi)}`]),
    r===0?'Nilai di r = 0 adalah limit dari kedua sisi.':r>1?'Angka besar mendapat pengaruh lebih besar.':r<1?'Dibandingkan dengan rata-rata biasa, angka kecil mendapat pengaruh lebih besar.':'Ini rata-rata biasa.']
}])

// Kepadatan Y setelah syarat dengan tebal e. cara 0: pita selisih. cara 1: sektor rasio.
const borelPdf=(cara,e)=>{const P=cara?(Math.atan(1+e)-Math.atan(1-e))/Math.PI:2*Phi(e/Math.SQRT2)-1;return [y=>gauss(y)*(cara?Math.max(0,Phi(Math.abs(y)/(1-e))-Phi(Math.abs(y)/(1+e))):Phi(y+e)-Phi(y-e))/P,P]}
const borelLimit=cara=>y=>cara?Math.abs(y)*Math.exp(-y*y):Math.exp(-y*y)/Math.sqrt(Math.PI)
const simpson=(f,a,b,n)=>{const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=(i%2?4:2)*f(a+i*h);return s*h/3}
define('borelLab','4.9',0,'pita-irisan','Dua cara mendekat','Perkecil ε.',[
  [{k:0,e:.5},'Pita: selisih paling jauh 0,5','Pita sama lebar di mana-mana. Nilai Y paling sering di dekat 0.','Ganti ke sektor sudut'],
  [{k:1,e:.5},'Sektor: rasio di antara 0,5 dan 1,5','Sektor sangat sempit di dekat pusat. Nilai Y di dekat 0 menjadi jarang, dan kurvanya punya dua puncak.','Perkecil ε ke 0,05'],
  [{k:1,e:.05},'Sektor yang sangat tipis','Kurvanya hampir berimpit dengan limitnya, |y| kali e pangkat −y². Bentuknya tetap dua puncak, tidak berubah menjadi kurva pita. Tekan “Atur sendiri” untuk membandingkan.']
],()=>[pick('k','Cara mendekati garis y = x',['Pita: |y − x| ≤ ε','Sektor: |y/x − 1| ≤ ε'],0)+range('e','Tebal ε',.05,.9,.5,'',.05),({k,e})=>{
  const c=+k,[f,P]=borelPdf(c,e),L=borelLimit(c),D=datar(-3,3,-3,3,{tx:[-2,0,2],ty:[-2,0,2],h:216,kiri:80,ujung:230}),{X,Y}=D,M=3
  let daerah
  if(c){const a=1+e,b=1-e,u=[[0,0],[M/a,M],[M,M],[M,M*b]];daerah=poligon(u,X,Y,EMAS)+poligon(u.map(([x,y])=>[-x,-y]),X,Y,EMAS)}
  else daerah=poligon([[-M,-M],[-M,-M+e],[M-e,M],[M,M],[M,M-e],[-M+e,-M]],X,Y,EMAS)
  const B=bidang(-3,3,.6,{tx:[-3,-2,-1,0,1,2,3],ty:[0,.2,.4,.6],lab:'y',h:186}),p=2*simpson(f,0,.5,200),v=2*simpson(y=>y*y*f(y),0,9,1200)
  const g1=svg(312,216,[1,2].map(r=>poligon(seq(72,i=>[r*Math.cos(i*Math.PI/36),r*Math.sin(i*Math.PI/36)]),X,Y,'fill="none" stroke="var(--line)" stroke-width="1.5"')).join('')+daerah+garis(X(-3),Y(-3),X(3),Y(3),'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="6 4"')+D.sumbu,c?`Dua sektor sudut di sekitar garis y = x, untuk rasio dari ${number(1-e,2)} sampai ${number(1+e,2)}.`:`Pita di sekitar garis y = x, untuk selisih paling jauh ${number(e,2)}.`)
  const g2=svg(312,186,B.latar+kurva(f,B.X,B.Y,-3,3,'stroke="var(--accent)" stroke-width="3.5"',240)+kurva(L,B.X,B.Y,-3,3,'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="6 4"',240)+B.sumbu,`Sebaran Y dengan tebal ${number(e,2)}. Ragamnya ${number(v,3)}.`)
  return [hint(`Gambar pertama: garis putus-putus adalah y = x. Di setiap lingkaran, kepadatan gabungannya sama. Daerah kuning ${c?'melebar makin jauh dari pusat':'sama lebar di mana-mana, 2ε ke arah tegak'}, dan berlanjut di luar gambar.${c?' Titik dengan x = 0 diabaikan, karena berpeluang 0.':''} Gambar kedua: sebaran Y di daerah kuning, dan limitnya saat ε menuju 0. Kedua kurva masih berlanjut di luar −3 sampai 3.`)+'<div class="berdampingan">'+g1+g2+'</div>'+kunci([[`Tebal ${number(e,2)}`,'var(--accent)'],['Limit, putus-putus','var(--contrast)']])+metrics(['P(|Y| &lt; 1/2)',bulatkan(p,4),`limitnya ≈ ${c?'0,2212':'0,5205'}`],['Ragam Y',bulatkan(v,3),`limitnya ${c?'1':'0,5'}`]),
    `Peluang daerah kuning ${bulatkan(P,4).replace('≈ ','sekitar ')}, jadi pembagiannya sah. ${e<=.1?'Daerahnya sudah sangat tipis, tetapi kedua cara tetap memberi limit yang berbeda.':'Tepat di garis y = x, peluangnya 0.'}`]
}])
// Baris ringkas di atas pengatur ditulis learn.js sebagai "nama = nilai". Kalau nilainya hampiran atau batas, tanda samanya dibuang.
const rapikanStatus=new MutationObserver(M=>{for(const e of new Set(M.map(m=>m.target.nodeType===1?m.target:m.target.parentElement))){if(!e?.classList.contains('peek'))continue;const a=e.textContent,b=a.replace(/ = ([≈<>])/g,' $1');if(a!==b)e.textContent=b}})
if($('main'))rapikanStatus.observe($('main'),{childList:true,subtree:true})
init()
