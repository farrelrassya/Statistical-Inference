'use strict'
// Alat gambar dan angka yang dipakai semua kegiatan Bab 1.
const teks=(x,y,s,o='')=>`<text x="${x}" y="${y}" ${o}>${s}</text>`
const tengah='text-anchor="middle"'
const garis=(x1,y1,x2,y2,o='stroke="var(--edge)"')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${o}/>`
const kotak=(x,y,w,h,o)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" ${o}/>`
// Titik penuh berarti ujungnya ikut. Titik kosong berarti ujungnya tidak ikut.
const titik=(x,y,ikut=true,c='var(--accent)',r=4.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${ikut?c:'#fff'}" stroke="${c}" stroke-width="2"/>`
const skala=(a,b,p,q)=>v=>p+(v-a)/(b-a)*(q-p)
const undian=benih=>{let s=benih;return ()=>((s=s*16807%2147483647)/2147483647)}
const faktorial=n=>n<2?1:n*faktorial(n-1)
// Hasil setiap langkah perkalian ini selalu bilangan bulat, jadi tidak ada galat pembulatan.
const pilih=(n,r)=>{if(r<0||r>n)return 0;let c=1;for(let k=1;k<=Math.min(r,n-r);k++)c=c*(n-k+1)/k;return c}
const fpb=(a,b)=>b?fpb(b,a%b):a
const pecahan=(a,b)=>{const d=fpb(Math.abs(a),b)||1;return b/d===1?String(a/d):number(a/d)+'/'+number(b/d)}
const atasBawah=(a,b)=>number(a)+'/'+number(b)
const daftar=a=>a.length?a.length===1?a[0]:a.slice(0,-1).join(', ')+(a.length>2?',':'')+' dan '+a.at(-1):'tidak ada'
const himpunan=a=>a.length?'{'+a.join(', ')+'}':'∅'
// Peluang p dengan sisa q = 1 − p. Sisa dihitung terpisah supaya nilai hampir 0 atau hampir 1 tidak tertulis sebagai 0 atau 1.
const peluang=(p,q=1-p,d=4)=>p>0&&p<.5*10**-d?'<'+number(10**-d,d):q>0&&q<.5*10**-d?'>'+number(1-10**-d,d):number(p,d)
const kira=(...a)=>{const s=peluang(...a);return /^[<>]/.test(s)?esc(s[0])+' '+s.slice(1):'≈ '+s}
const lisan=(...a)=>peluang(...a).replace('<','kurang dari ').replace('>','lebih dari ')
const ubin=(items)=>`<div class="ubin">${items.map(([t,c=''])=>`<span class="${c}">${t}</span>`).join('')}</div>`
const kunci=items=>`<div class="kunci">${items.map(([t,c])=>`<span><i style="background:${c}"></i>${t}</span>`).join('')}</div>`
const logistik=x=>1/(1+Math.exp(-x))
const padatLogistik=x=>{const e=Math.exp(-Math.abs(x));return e/(1+e)**2}

// Sampul. Jeruk tetap tiga, yang berubah hanya pembaginya.
labs.toples=root=>{
  root.innerHTML='<div class="kicker">Ambil 1 permen · Semua permen sama mungkin terambil</div><div role="status" aria-atomic="true"></div><div class="btns"><button type="button" class="go"></button></div>'
  const next=$('button',root)
  function show(mint){
    const n=3+mint
    const isi=seq(10,i=>{
      const x=30+61*(i%5),y=32+62*Math.floor(i/5),jeruk=i<3,ada=i<n
      return ada?`<circle cx="${x}" cy="${y}" r="24" fill="${jeruk?'var(--gold)':'var(--tint)'}" stroke="${jeruk?'var(--contrast)':'var(--accent)'}" stroke-width="${jeruk?2.5:1.5}"/>`+teks(x,y+5,jeruk?'Jeruk':'Mint',tengah+' font-size="14"'+(jeruk?' font-weight="650"':'')):`<circle cx="${x}" cy="${y}" r="24" fill="none" stroke="var(--muted)" stroke-dasharray="4 4"/>`+teks(x,y+5,'keluar',tengah+' font-size="13"')
    }).join('')
    $('[role=status]',root).innerHTML=svg(306,124,isi,'Isi toples: 3 permen jeruk dan '+mint+' permen mint')+`<div class="tally3"><b>3 dari ${n} · ${pct(3/n,1)}</b><small>${mint===7?'Ada 3 permen jeruk di antara 10 permen di toples.':'Permen jeruknya tetap 3, tetapi isi toples tinggal 9. Peluangnya naik karena pembaginya berkurang.'}</small></div>`
    next.textContent=mint===7?'Keluarkan 1 permen mint':'Masukkan kembali permen mint'
    next.onclick=()=>show(mint===7?6:7)
  }
  show(7)
}
// §1.1 Himpunan
const jenis=[['♣','keriting'],['♦','wajik'],['♥','hati'],['♠','sekop']]
define('kartu','1.1',0,'kartu','Kejadian pada jenis kartu','Pilih kejadian dan ubah isinya.',[
  [{op:0},'Kejadian A','A berisi ♣ dan ♦. Kartu yang bertanda ✓ membuat A terjadi.','Lihat kejadian B'],
  [{op:1},'Kejadian B','B berisi ♦, ♥, dan ♠. Perhatikan ♦. Jenis ini ada di A dan juga di B.','Gabungkan A dan B'],
  [{op:2},'A atau B','Gabungan memuat semua yang ada di paling sedikit satu daftar. ♦ tetap dihitung sekali.','Cari yang ada di dua-duanya'],
  [{op:3},'A dan B','Irisan hanya memuat jenis yang ada di kedua daftar.','Balik A'],
  [{op:4},'Bukan A','Komplemen memuat sisa ruang sampel di luar A.','Balik gabungannya'],
  [{op:5},'Di luar gabungan A dan B','Gabungannya sudah memuat keempat jenis. Di luar gabungan itu tidak ada yang tersisa. Tekan “Atur sendiri” untuk mengubah isi A dan B.']
],()=>{
  const a=[1,1,0,0],b=[0,1,1,1]
  const nama=['A','B','A ∪ B','A ∩ B','Aᶜ','(A ∪ B)ᶜ']
  const uji=[i=>a[i],i=>b[i],i=>a[i]||b[i],i=>a[i]&&b[i],i=>!a[i],i=>!(a[i]||b[i])]
  return [pick('op','Kejadian yang dilihat',nama,0),({op},act)=>{
    if(/^[ab][0-3]$/.test(act)){const s=act[0]==='a'?a:b;s[act[1]]=1-s[act[1]]}
    const hasil=jenis.map((_,i)=>!!uji[op](i)),isi=jenis.filter((_,i)=>hasil[i])
    const gambar=svg(308,150,jenis.map(([s,n],i)=>{
      const x=4+77*i,y=hasil[i],merah=i===1||i===2
      return kotak(x,4,69,92,`rx="9" fill="${y?'var(--selected)':'#fff'}" stroke="${y?'var(--accent)':'var(--edge)'}" stroke-width="${y?2.5:1.2}"`)+
        teks(x+34.5,50,s,tengah+` font-size="34" style="fill:${merah?'var(--contrast)':'var(--ink)'}"`)+teks(x+34.5,74,n,tengah+' font-size="14"')+(y?teks(x+34.5,91,'✓',tengah+' font-size="14" font-weight="700" class="a"'):'')+
        teks(x+34.5,117,a[i]?'di A':'–',tengah+' font-size="14"')+teks(x+34.5,138,b[i]?'di B':'–',tengah+' font-size="14"')
    }).join(''),'Empat jenis kartu. '+jenis.map(([s,n],i)=>n+(hasil[i]?' termasuk ':' tidak termasuk ')+nama[op]).join(', '))
    const tombol=s=>`<div class="ubin bebas">${jenis.map(([k],i)=>`<button type="button" data-act="${s}${i}" aria-pressed="${!!(s==='a'?a:b)[i]}" aria-label="${jenis[i][1]} di ${s.toUpperCase()}">${s.toUpperCase()} ${k} ${(s==='a'?a:b)[i]?'✓':'–'}</button>`).join('')}</div>`
    return [gambar+`<p class="lead">${nama[op]} = ${himpunan(isi.map(x=>x[0]))}</p>`+tombol('a')+tombol('b'),
      isi.length===4?nama[op]+' memuat semua anggota ruang sampel, jadi pasti terjadi.':isi.length?`${nama[op]} memuat ${isi.length} dari 4 hasil. Kejadian ini terjadi kalau kartunya ${isi.map(x=>x[1]).join(' atau ')}.`:nama[op]+' kosong. Tidak ada kartu yang bisa membuatnya terjadi.']
  }]
})

const hukum=[
  {n:'∩ dibagi ke ∪',k:'A ∩ (B ∪ C)',r:'(A ∩ B) ∪ (A ∩ C)',t:3,f:(a,b,c)=>[['B ∪ C',b||c],['A ∩ (B ∪ C)',a&&(b||c)],['A ∩ B',a&&b],['A ∩ C',a&&c],['(A ∩ B) ∪ (A ∩ C)',(a&&b)||(a&&c)]]},
  {n:'∪ dibagi ke ∩',k:'A ∪ (B ∩ C)',r:'(A ∪ B) ∩ (A ∪ C)',t:3,f:(a,b,c)=>[['B ∩ C',b&&c],['A ∪ (B ∩ C)',a||(b&&c)],['A ∪ B',a||b],['A ∪ C',a||c],['(A ∪ B) ∩ (A ∪ C)',(a||b)&&(a||c)]]},
  {n:'De Morgan untuk ∪',k:'(A ∪ B)ᶜ',r:'Aᶜ ∩ Bᶜ',t:2,f:(a,b)=>[['A ∪ B',a||b],['(A ∪ B)ᶜ',!(a||b)],['Aᶜ',!a],['Bᶜ',!b],['Aᶜ ∩ Bᶜ',!a&&!b]]},
  {n:'De Morgan untuk ∩',k:'(A ∩ B)ᶜ',r:'Aᶜ ∪ Bᶜ',t:2,f:(a,b)=>[['A ∩ B',a&&b],['(A ∩ B)ᶜ',!(a&&b)],['Aᶜ',!a],['Bᶜ',!b],['Aᶜ ∪ Bᶜ',!a||!b]]}
]
define('hukum','1.1',0,'ikuti-x','Hukum himpunan','Tentukan letak x dan bandingkan dua ruas.',[
  [{h:0,a:1,b:1,c:0},'x ada di A dan B','Untuk satu titik x ada tiga pertanyaan: di A atau tidak, di B atau tidak, di C atau tidak. Di sini jawabannya ya, ya, tidak. Baca tabel dari atas. Baris tebal adalah jawaban ruas kiri dan ruas kanan.','Pindahkan x ke C saja'],
  [{h:0,a:0,b:0,c:1},'Sekarang x hanya di C','x ada di B ∪ C, tetapi bukan di A. Kedua ruas sama-sama menolak.','Lihat hukum yang kedua'],
  [{h:1,a:1,b:0,c:0},'x hanya di A','Untuk A ∪ (B ∩ C), berada di A saja sudah cukup. Ruas kanan juga menerima.','Coba De Morgan'],
  [{h:2,a:0,b:0,c:0},'x di luar A dan B','Tidak masuk gabungan berarti tidak di A dan tidak di B.','Ganti ke irisan'],
  [{h:3,a:1,b:0,c:0},'x di A, tidak di B','Syarat “di A dan di B” gagal karena satu syarat saja tidak terpenuhi. Tekan “Atur sendiri” untuk mencoba letak lain.']
],()=>{
  const pusat=[[112,76],[188,76],[150,136]],R=58
  const jala=[];for(let y=12;y<=200;y+=11)for(let x=40;x<=260;x+=11)jala.push([x,y,...pusat.map(([a,b])=>Number((x-a)**2+(y-b)**2<R**2))])
  // Letak x dipilih sejauh mungkin dari semua garis lingkaran, supaya penandanya tidak menyentuh daerah lain.
  const letak=(k,t)=>{
    let baik=[40,24,0]
    if(k.slice(0,t).every(v=>!v))return baik
    for(let y=12;y<=200;y+=2)for(let x=40;x<=260;x+=2){
      const jarak=pusat.slice(0,t).map(([a,b],i)=>(k[i]?1:-1)*(R-Math.hypot(x-a,y-b))),m=Math.min(...jarak)
      if(m>baik[2])baik=[x,y,m]
    }
    return baik
  }
  const yt=[[1,'Ya'],[0,'Tidak']]
  return [pick('h','Hukum',hukum.map(h=>h.n),0)+choose('a','x ada di A?',yt,1)+choose('b','x ada di B?',yt,1)+choose('c','x ada di C?',yt,0),({h,a,b,c})=>{
    const H=hukum[h],nilai=H.f(a,b,c).map(([t,v])=>[t,!!v]),n=2**H.t
    let cocok=0;for(let k=0;k<n;k++){const v=H.f(k>>2&1,k>>1&1,k&1),w=H.t===3?v:H.f(k>>1&1,k&1);cocok+=Number(!!w[1][1]===!!w[4][1])}
    const [px,py]=letak([a,b,c],H.t)
    const g=svg(300,206,jala.map(p=>{const on=H.f(p[2],p[3],p[4])[1][1];return `<circle cx="${p[0]}" cy="${p[1]}" r="${on?3.6:1.5}" fill="${on?'var(--plot)':'var(--muted)'}"/>`}).join('')+
      pusat.slice(0,H.t).map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${R}" fill="none" stroke="var(--deep)" stroke-width="2"/>`+teks([62,238,214][i],[30,30,190][i],'ABC'[i],tengah+' font-size="18" font-weight="700"')).join('')+
      `<circle cx="${px}" cy="${py}" r="10" fill="var(--gold)" stroke="var(--contrast)" stroke-width="2"/>`+teks(px,py+5,'x',tengah+' font-size="15" font-weight="700"'),
      `Titik besar menandai ${H.k}. x berada ${['A','B','C'].slice(0,H.t).map((s,i)=>([a,b,c][i]?'di ':'di luar ')+s).join(', ')}.`)
    const ya=v=>v?'✓ ya':'– tidak'
    const tab=`<div class="tab"><table><thead><tr><th scope="col">Apakah x ada di</th><th scope="col">Jawaban</th></tr></thead><tbody>${nilai.map(([t,v],i)=>`<tr class="${i===1||i===4?'marked':''}"><th scope="row">${i===1?'Kiri · ':i===4?'Kanan · ':''}${t}</th><td>${ya(v)}</td></tr>`).join('')}</tbody></table></div>`
    return [g+hint('Titik besar: bagian yang termasuk '+H.k)+tab,`Ruas kiri dan kanan sama-sama menjawab “${nilai[1][1]?'ya':'tidak'}”. ${H.t===2?'C tidak dipakai di hukum ini, jadi tinggal dua pertanyaan: x di A atau tidak, dan di B atau tidak. Ada 2 × 2 = 4':'Pertanyaannya tiga: x di A atau tidak, di B atau tidak, dan di C atau tidak. Ada 2 × 2 × 2 = 8'} pola jawaban. ${cocok===n?'Kedua ruas sepakat di semua pola itu.':`Kedua ruas sepakat di ${cocok} pola.`}`]
  }]
})

define('takhingga','1.1',0,'selang-melebar','Selang yang melebar','Geser n dan x.',[
  [{n:1,x:30},'Mulai dari satu himpunan','A₁ hanya berisi titik 1. Garis tegak menunjukkan x = 0,3.','Tambah sampai A₃'],
  [{n:3,x:30},'Ujung kiri bergerak ke 1/3','Ketiga selang sama-sama berakhir di 1. Titik 0,3 belum tercakup karena 1/3 lebih besar dari 0,3.','Tambah A₄'],
  [{n:4,x:30},'x masuk di A₄','1/4 lebih kecil dari 0,3. Sejak A₄, semua selang berikutnya memuat x.','Pindahkan x lebih dekat ke 0'],
  [{n:4,x:3},'Titik 0,03 masih di luar','Empat himpunan belum cukup. Kita perlu i yang membuat 1/i ≤ 0,03.','Pakai 34 himpunan'],
  [{n:34,x:3},'Akhirnya masuk juga','Setiap x di antara 0 dan 1, sekecil apa pun, punya i yang cukup besar. Titik 0 tidak pernah masuk. Tekan “Atur sendiri” untuk mencari i bagi titik lain.']
],()=>[range('n','Jumlah himpunan n',1,100,1)+range('x','Letak x, dalam perseratus',1,100,30),({n,x})=>{
  const X=skala(0,1,50,292),pertama=Math.ceil(100/x-1e-9),v=number(x/100,2)
  let pakai=seq(Math.min(n,7),i=>i+1);if(n>7)pakai=[1,2,3,4,...(pertama>4&&pertama<n?[pertama]:[]),n]
  const baris=pakai.map((i,k)=>{const y=18+19*k,ada=1/i<=x/100+1e-12;return garis(38,y,X(1/i)-7,y,'stroke="var(--edge)" stroke-dasharray="1 4"')+garis(X(1/i),y,X(1),y,`stroke="${ada?'var(--accent)':'var(--muted)'}" stroke-width="5"`)+titik(X(1/i),y,true,ada?'var(--accent)':'var(--muted)',4)+titik(X(1),y,true,ada?'var(--accent)':'var(--muted)',4)+teks(34,y+5,'A'+String(i).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]),'text-anchor="end" font-size="13"')}).join('')
  const dasar=160,masuk=n>=pertama
  const g=svg(310,212,baris+garis(X(x/100),6,X(x/100),dasar+24,'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="4 3"')+garis(X(0),dasar+24,X(1),dasar+24,'stroke="var(--ink)"')+
    kotak(X(1/n),dasar,X(1)-X(1/n),9,'fill="var(--ochre)"')+titik(X(1/n),dasar+4.5,true,'var(--contrast)')+titik(X(1),dasar+4.5,true,'var(--contrast)')+
    [0,.25,.5,.75,1].map(t=>garis(X(t),dasar+21,X(t),dasar+28,'stroke="var(--ink)"')+teks(X(t),dasar+45,number(t,2),tengah+' font-size="13"')).join(''),`${n} selang dari 1/i sampai 1. Gabungannya dari 1/${n} sampai 1. x sama dengan ${v}.`)
  return [g+(n>7?hint('Hanya '+pakai.length+' dari '+n+' selang yang digambar. Hitungannya memakai semua.'):'')+kunci([['Gabungan '+n+' himpunan','var(--ochre)'],['Selang yang memuat x','var(--accent)'],['Belum memuat x','var(--muted)']])+metrics(['Gabungan sampai n',n===1?'{1}':'[1/'+n+', 1]'],['Pertama memuat x','i = '+pertama]),
    `x = ${v} ${masuk?'sudah masuk gabungan, sejak A dengan i = '+pertama+'.':'belum masuk. Perlu n paling sedikit '+pertama+'.'} ${n>1?'Gabungan ini masih menyisakan celah (0, 1/'+n+').':'A₁ hanya berisi titik 1.'} Irisannya selalu {1}.`]
}])

define('partisi','1.1',0,'potong-garis','Partisi garis bilangan','Geser titik x.',[
  [{x:2.5},'x = 2,5 ada di satu potongan','Setiap potongan dimulai di bilangan bulat dan berhenti sebelum bilangan bulat berikutnya.','Geser tepat ke 3'],
  [{x:3},'Tepat di garis potong','Ujung kiri [3, 4) ikut, ujung kanan [2, 3) tidak. Jadi x = 3 hanya masuk satu potongan.','Mundur sedikit'],
  [{x:2.9},'Sedikit sebelum 3','x = 2,9 masih milik [2, 3). Tekan “Atur sendiri” untuk menggeser x ke mana saja.']
],()=>[range('x','Letak x',0,5.9,2.5,'',.1),({x})=>{
  const X=skala(0,6,14,296),i=Math.floor(x+1e-9)
  const g=svg(310,118,seq(6,k=>{const on=k===i,c=on?'var(--accent)':'var(--muted)',y=k%2?62:44;return garis(X(k),y,X(k+1),y,`stroke="${c}" stroke-width="${on?8:4}"`)+titik(X(k),y,true,c)+titik(X(k+1),y,false,c)+garis(X(k),92,X(k),98,'stroke="var(--ink)"')+teks(X(k),114,k,tengah+' font-size="14"')}).join('')+garis(X(0),92,X(6),92,'stroke="var(--ink)"')+teks(X(6),114,'…',tengah+' font-size="14"')+
    garis(X(x),17,X(x),92,'stroke="var(--contrast)" stroke-width="2"')+teks(Math.min(286,Math.max(24,X(x))),13,'x = '+number(x,1),tengah+' font-size="14" class="k" font-weight="650"'),`Potongan satu satuan dari 0. x = ${number(x,1)} ada di potongan dari ${i} sampai sebelum ${i+1}.`)
  return [g+kunci([['Titik penuh: ujung ikut','var(--accent)'],['Titik kosong: ujung tidak ikut','#fff']])+metrics(['Potongan yang memuat x',`[${i}, ${i+1})`],['Jumlah potongan','1']),`${i} ≤ ${number(x,1)} < ${i+1}, jadi x masuk [${i}, ${i+1}) saja.${x===i?' Titik ini ada di garis potong dan ikut potongan di kanannya.':''}`]
}])
// §1.2 Dasar teori peluang
define('panah','1.2',0,'papan','Papan panah','Pilih skor dan lempar panah.',[
  [{i:1},'Pita terluar','Kelima pita sama lebarnya, tetapi luasnya tidak. Jari-jari luar pita ini 5 dan jari-jari dalamnya 4, dihitung dalam lebar satu pita. Luas lingkaran sebanding dengan kuadrat jari-jari, jadi bagiannya (25 − 16)/25 = 9/25.','Lihat pusat papan'],
  [{i:5},'Lingkaran tengah','Jari-jarinya 1, sedangkan jari-jari papan 5. Bagian luasnya 1²/5² = 1/25. Itu sebabnya skor 5 jarang.','Lihat skor 3'],
  [{i:3},'Pita tengah','Skor 3 mendapat 5 dari 25. Jumlah kelima luasnya 9 + 7 + 5 + 3 + 1 = 25. Tekan “Atur sendiri” untuk melempar panah acak.']
],()=>{
  const acak=undian(2002);let lemparan=[]
  return [range('i','Skor',1,5,1)+button('lempar','Lempar 100 panah')+button('hapus','Cabut semua panah',''),({i},act)=>{
    if(act==='lempar')lemparan=lemparan.concat(seq(100,()=>{const r=Math.sqrt(acak()),t=2*Math.PI*acak();return [r*Math.cos(t),r*Math.sin(t),5-Math.min(4,Math.floor(r*5))]})).slice(-2000)
    if(act==='hapus')lemparan=[]
    const c=130,R=122,luar=6-i,dalam=5-i,luas=11-2*i,n=lemparan.length,k=lemparan.filter(p=>p[2]===i).length
    const jari=(r,s)=>{const x=c+s*R*r/5,t=r>1?c+s*(R*r/5-13):x+s*12;return garis(c,c,x,c,'stroke="var(--contrast)" stroke-width="2.5"')+`<circle cx="${t}" cy="${c-12}" r="9" fill="#fff" stroke="var(--contrast)"/>`+teks(t,c-7,r,tengah+' font-size="14" class="k" font-weight="650"')}
    const g=svg(260,260,[1,2,3,4,5].map(s=>`<circle cx="${c}" cy="${c}" r="${R*(6-s)/5}" fill="${s===i?'var(--gold)':s%2?'#fff':'var(--tint)'}" stroke="var(--deep)" stroke-width="1.5"/>`).join('')+
      lemparan.slice(-400).map(([x,y])=>`<circle cx="${(c+R*x).toFixed(1)}" cy="${(c+R*y).toFixed(1)}" r="2" fill="var(--accent)"/>`).join('')+
      jari(luar,1)+(dalam?jari(dalam,-1):'')+
      [1,2,3,4,5].map(s=>`<circle cx="${c}" cy="${c-R*(5.5-s)/5*(s===5?0:1)}" r="10" fill="#fff" stroke="var(--edge)"/>`+teks(c,c-R*(5.5-s)/5*(s===5?0:1)+5,s,tengah+' font-size="14" font-weight="650"')).join(''),`Papan dengan lima pita. Skor ${i} disorot. Jari-jari luarnya ${luar}${dalam?` dan jari-jari dalamnya ${dalam}`:''}, dalam lebar satu pita. Pita ini menempati ${luas} dari 25 bagian luas.`)
    return [hint(`Ruas ke kanan: jari-jari luar, ${luar}. ${dalam?`Ruas ke kiri: jari-jari dalam, ${dalam}.`:'Pusat papan tidak punya jari-jari dalam.'} Satuannya lebar satu pita.`)+g+(n>400?hint('Hitungan memakai paling banyak 2.000 lemparan terbaru. Gambar menunjukkan 400 panah terbaru.'):'')+metrics(['Peluang skor '+i,luas+'/25'],[n?'Hasil '+number(n)+' lemparan':'Dalam persen',n?pct(k/n,1):pct(luas/25)]),
      n?`Prediksi dari luas ${pct(luas/25)}. Dalam ${number(n)} lemparan acak, ${number(k)} mendapat skor ${i}, yaitu ${pct(k/n,1)}. Hasil lemparan berubah-ubah, prediksinya tetap.`:`Luas lingkaran adalah π × jari-jari². Luas pita dibagi luas papan: ${dalam?`(π × ${luar}² − π × ${dalam}²)`:`(π × ${luar}²)`}/(π × 5²). π ada di pembilang dan penyebut, jadi tercoret. Sisanya ${dalam?`(${luar**2} − ${dalam**2})`:luar**2}/25${dalam?` = ${luas}/25`:''}.`]
  }]
})

const subhimpunan=[[],[1],[2],[3],[1,2],[1,3],[2,3],[1,2,3]]
define('sigma','1.2',0,'sigma','Aljabar sigma pada {1, 2, 3}','Susun koleksi.',[
  [{k:0},'Koleksi terkecil','Isinya hanya ∅ dan {1, 2, 3}. Komplemen ∅ adalah {1, 2, 3}, dan sebaliknya.','Masukkan {1} saja'],
  [{k:1},'{1} masuk, koleksinya rusak','Kalau {1} ada, komplemennya {2, 3} juga harus ada.','Lengkapi dengan {2, 3}'],
  [{k:2},'Sekarang lengkap','Setiap komplemen dan gabungan dari keempat himpunan ini tetap ada di dalam koleksi.','Masukkan semuanya'],
  [{k:3},'Kedelapan himpunan bagian','Ini koleksi yang biasa dipakai kalau ruang sampelnya berhingga. Tekan “Atur sendiri” untuk menyusun koleksimu.']
],()=>{
  const awal=[[0,7],[0,1,7],[0,1,6,7],[0,1,2,3,4,5,6,7]];let isi=new Set(awal[0]),lama=0
  const nama=i=>himpunan(subhimpunan[i]),cari=a=>subhimpunan.findIndex(s=>s.length===a.length&&s.every(x=>a.includes(x)))
  return [pick('k','Mulai dari',['∅ dan S','Tambah {1}','Tambah {2, 3}','Semua'],0),({k},act)=>{
    if(k!==lama||!act){if(k!==lama)isi=new Set(awal[k]);lama=k}
    if(/^h\d$/.test(act)){const i=+act[1];isi.has(i)?isi.delete(i):isi.add(i)}
    const ada=[...isi].sort();let gagal=''
    if(!isi.has(0))gagal='Syarat a gagal: ∅ belum ada di koleksi.'
    if(!gagal)for(const i of ada){const c=cari([1,2,3].filter(x=>!subhimpunan[i].includes(x)));if(!isi.has(c)){gagal=`Syarat b gagal: komplemen ${nama(i)} adalah ${nama(c)}, dan itu belum ada.`;break}}
    if(!gagal)for(const i of ada)for(const j of ada){const g=cari([1,2,3].filter(x=>subhimpunan[i].includes(x)||subhimpunan[j].includes(x)));if(!gagal&&!isi.has(g))gagal=`Syarat c gagal: gabungan ${nama(i)} dan ${nama(j)} adalah ${nama(g)}, dan itu belum ada.`}
    const petak=`<div class="ubin">${subhimpunan.map((_,i)=>`<button type="button" data-act="h${i}" aria-pressed="${isi.has(i)}" class="${isi.has(i)?'ya':''}">${isi.has(i)?'✓ ':''}${nama(i)}</button>`).join('')}</div>`
    return [petak+metrics(['Himpunan di koleksi',isi.size+' dari 8'],['Aljabar sigma?',gagal?'Bukan':'Ya']),gagal||'Ketiga syarat terpenuhi. Komplemen dan gabungan tidak pernah keluar dari koleksi.']
  }]
})

define('gabung','1.2',0,'hujan-macet','Hujan atau macet','Atur tiga jumlah hari.',[
  [{a:30,b:40,c:20},'50 hari hujan atau macet','Ada 30 hari hujan dan 40 hari macet. Kalau dijumlahkan hasilnya 70, tetapi 20 hari terhitung dua kali.','Hapus tumpang tindihnya'],
  [{a:30,b:40,c:0},'Tidak ada hari yang sama','Hujan dan macet sekarang saling lepas. Jumlahnya langsung 70, tanpa pengurangan.','Coba dua kejadian yang hampir pasti'],
  [{a:95,b:95,c:90},'Dua kejadian 95%','Irisannya tidak bisa kurang dari 90 hari, karena harinya hanya 100. Ini batas Bonferroni.','Perbesar irisannya'],
  [{a:95,b:95,c:95},'Irisan terbesar','Irisan paling besar 95, yaitu saat kedua kejadian selalu bersamaan. Batas bawahnya tetap 90. Tekan “Atur sendiri” untuk mencoba angka lain.']
],()=>[range('a','Hari hujan (A)',0,100,30)+range('b','Hari macet (B)',0,100,40)+range('c','Usulan hari hujan dan macet',0,100,20),({a,b,c})=>{
  const min=Math.max(0,a+b-100),max=Math.min(a,b),k=Math.min(max,Math.max(min,c)),u=a+b-k,batas=a+b-100
  const petak=`<div class="grid10" role="img" aria-label="100 hari. ${a-k} hanya hujan, ${k} hujan dan macet, ${b-k} hanya macet, ${100-u} tidak keduanya.">${seq(100,i=>{const j=i<a-k?0:i<a?1:i<u?2:3;return `<span style="display:grid;place-items:center;aspect-ratio:1;border-radius:4px;font-size:12px;line-height:1;font-weight:650;background:${['var(--tint)','var(--accent)','var(--sand)','#fff'][j]};color:${['var(--deep)','#fff','var(--contrast)','var(--quiet)'][j]};border:1px solid ${['var(--accent)','var(--accent)','var(--focus)','var(--line)'][j]}">${['A','AB','B','·'][j]}</span>`}).join('')}</div>`
  return [petak+(k!==c?hint(`Usulan irisan ${c} dibatasi menjadi ${k}`):'')+kunci([['A hujan saja','var(--tint)'],['AB keduanya','var(--accent)'],['B macet saja','var(--sand)'],['· tidak keduanya','#fff']])+metrics(['P(A ∪ B)',pct(u/100)],['P(A ∩ B)',pct(k/100)]),
    `${a} + ${b} − ${k} = ${u} dari 100 hari. Macet tanpa hujan: ${b} − ${k} = ${b-k}. Batas Bonferroni untuk irisan: ${a} + ${b} − 100 = ${batas}%${batas<0?', benar tetapi tidak berguna':''}.${k!==c?` Usulanmu ${c} hari tidak mungkin terjadi. Dengan ${a} hari hujan dan ${b} hari macet, irisannya harus ${min===max?min:min+' sampai '+max}, jadi yang dihitung ${k} hari.`:''}`]
}])

define('boole','1.2',0,'kupon','Tiga hadiah, dua puluh kupon','Geser kupon yang ditandai.',[
  [{k:1,s:5,t:9},'Hadiah pertama','Hadiah pertama menandai kupon 1 sampai 8. Belum ada yang terhitung dua kali.','Tambah hadiah kedua'],
  [{k:2,s:5,t:9},'Kupon 5 sampai 8 dobel','Hadiah kedua menandai kupon 5 sampai 12. Empat kupon sudah punya tanda, jadi hanya 4 kupon yang baru.','Tambah hadiah ketiga'],
  [{k:3,s:5,t:9},'Jumlah tanda melebihi 20','Ada 24 tanda, padahal kuponnya 20. Batas Boole menjadi 1,2. Itu benar, tetapi tidak berguna. Tiga hadiah ini tidak bisa dipisah, karena perlu 3 × 8 = 24 kupon berbeda.','Coba dua hadiah tanpa tumpang tindih'],
  [{k:2,s:9,t:13},'Dua hadiah tanpa tumpang tindih','Hadiah ketiga dilepas, dan hadiah kedua pindah ke kupon 9 sampai 16. Tandanya turun dari 24 ke 16. Kupon yang mendapat hadiah tetap 16, yaitu nomor 1 sampai 16. Yang hilang hanya 8 tanda dobel. Tekan “Atur sendiri” untuk mengubah banyaknya hadiah dan menggesernya.']
],()=>[range('k','Jumlah hadiah',1,3,1)+range('s','Hadiah 2 mulai dari kupon',1,13,5)+range('t','Hadiah 3 mulai dari kupon',1,13,9),({k,s,t})=>{
  const mulai=[1,s,t].slice(0,k),pernah=new Set(),baru=[],W=14.6
  const baris=mulai.map((m,i)=>{let b=0;const g=seq(8,j=>{const n=m+j,dobel=pernah.has(n);if(!dobel)b++;return [n,dobel]});g.forEach(([n])=>pernah.add(n));baru.push(b)
    const y=8+36*i;return teks(0,y+18,'A'+'₁₂₃'[i],'font-size="15" font-weight="650"')+g.map(([n,d])=>kotak(24+W*(n-1)+.8,y,W-1.6,26,`rx="3" fill="${d?'#fff':'var(--accent)'}" stroke="var(--accent)" ${d?'stroke-dasharray="3 2"':''}`)+(d?teks(24+W*(n-.5),y+18,'×',tengah+' font-size="14" class="k"'):'')).join('')}).join('')
  const yb=122,g=svg(318,160,baris+seq(20,i=>kotak(24+W*i+.8,yb,W-1.6,14,`rx="3" fill="${pernah.has(i+1)?'var(--gold)':'#fff'}" stroke="var(--focus)"`)).join('')+[1,5,10,15,20].map(n=>teks(24+W*(n-.5),yb+32,n,tengah+' font-size="13"')).join(''),`Dua puluh kupon. ${mulai.map((m,i)=>'Hadiah '+(i+1)+' menandai kupon '+m+' sampai '+(m+7)).join('. ')}. ${pernah.size} kupon bertanda.`)
  return [g+kunci([['Tanda baru','var(--accent)'],['× sudah ditandai','#fff'],['Kupon bertanda','var(--gold)']])+metrics(['P(gabungan)',pecahan(pernah.size,20)==='1'?'1':pernah.size+'/20'],['Jumlah peluang',8*k+'/20']),
    `Bagian baru: ${baru.join(' + ')} = ${pernah.size} kupon. Tanpa memeriksa kupon yang sama: ${seq(k,()=>8).join(' + ')} = ${8*k}. ${pernah.size===8*k?'Keduanya sama karena tidak ada yang dobel.':pernah.size+'/20 ≤ '+8*k+'/20, sesuai ketaksamaan Boole.'}`]
}])

define('lotre','1.2',0,'empat-cara','Empat cara menghitung','Ubah dua aturan.',[
  [{u:1,k:0,n:4},'Urutan dicatat, angka tidak kembali','Baris adalah angka pertama, kolom angka kedua. Diagonal dibuang karena angka yang sama tidak bisa keluar dua kali.','Kembalikan angkanya'],
  [{u:1,k:1,n:4},'Angka boleh keluar lagi','Diagonal ikut dihitung. Semua 4 × 4 kotak sah.','Abaikan urutannya'],
  [{u:0,k:1,n:4},'(1, 3) dan (3, 1) jadi satu','Kotak di bawah diagonal hanya mengulang yang di atas. Diagonalnya tetap, karena {1, 1} tidak punya pasangan.','Larang pengulangan lagi'],
  [{u:0,k:0,n:4},'Cara menghitung tiket lotre','Tersisa kelompok tanpa urutan dan tanpa angka berulang. Tekan “Atur sendiri” untuk mengubah banyaknya angka.']
],()=>[choose('u','Urutan dicatat?',[[1,'Ya'],[0,'Tidak']],1)+choose('k','Angka dikembalikan?',[[0,'Tidak'],[1,'Ya']],0)+range('n','Jumlah angka n',2,6,4),({u,k,n})=>{
  const sah=(i,j)=>(k||i!==j)&&(u||i<=j);let c=0
  const sel=seq(n,i=>'<span class="kepala">'+(i+1)+'</span>'+seq(n,j=>{const s=sah(i,j);c+=Number(s);return `<span class="${s?'muda':''}">${s?(i+1)+', '+(j+1):'·'}</span>`}).join('')).join('')
  const petak=`<div class="petak" style="grid-template-columns:repeat(${n+1},1fr);max-width:${Math.min(330,(n+1)*56)}px" role="img" aria-label="${c} dari ${n*n} pasangan dihitung">${'<span class="kepala"></span>'+seq(n,j=>'<span class="kepala">'+(j+1)+'</span>').join('')+sel}</div>`
  const rumus=u?(k?`${n}² = ${c}`:`${n} × ${n-1} = ${c}`):(k?`${n} × ${n+1} / 2 = ${c}`:`${n} × ${n-1} / 2 = ${c}`)
  const besar=u?(k?44**6:faktorial(1)*44*43*42*41*40*39):(k?pilih(49,6):pilih(44,6))
  return [hint('Baris: angka pertama · Kolom: angka kedua')+petak+metrics(['Dua dari '+n+' angka',rumus],['Lotre 6 dari 44',number(besar)]),
    `${u?'Urutan dicatat':'Urutan diabaikan'}, ${k?'angka boleh berulang':'angka tidak berulang'}. ${c} kotak dihitung. ${!u&&k?'Ada '+n+' kotak diagonal yang hanya punya satu urutan, jadi '+n*n+' tidak bisa sekadar dibagi 2.':!u?'Tepat separuh dari '+n*(n-1)+' kotak, karena setiap kelompok punya 2 urutan.':k?'Tidak ada kotak yang dibuang.':'Sebanyak '+n+' kotak di diagonal dibuang.'}`]
}])

define('bintang','1.2',0,'penanda','Penanda dan dinding','Taruh penanda ke kotak.',[
  [{n:4,act:'contoh0'},'Empat kotak, tiga penanda','Kotak 1 berisi satu penanda dan kotak 3 berisi dua. Ini sama dengan kelompok {1, 3, 3}.','Pindahkan semuanya ke kotak 2'],
  [{n:4,act:'contoh1'},'Tiga penanda di satu kotak','Deretannya sekarang |MMM||. Jumlah M dan dinding tidak berubah, hanya tempatnya.','Sebar penandanya'],
  [{n:4,act:'contoh2'},'Deretan lain, hasil lain','Setiap susunan 3 M dan 3 dinding menggambarkan tepat satu hasil. Jadi ada 6 tempat, dan kita memilih 3 untuk M. Tekan “Atur sendiri” untuk menaruh penandamu.']
],()=>{
  const contoh=[[1,0,2,0],[0,3,0,0],[1,0,1,1]];let isi=[...contoh[0]]
  return [range('n','Jumlah kotak n',2,6,4)+button('kosong','Kosongkan kotak',''),({n},act)=>{
    if(/^contoh/.test(act))isi=[...contoh[+act.at(-1)]]
    if(act==='kosong')isi=seq(n,()=>0)
    while(isi.length<n)isi.push(0)
    isi.length=n
    if(/^t\d$/.test(act)&&sum(isi)<8)isi[+act[1]]++
    const r=sum(isi),deret=isi.map(x=>'M'.repeat(x)).join('|'),kel=isi.flatMap((x,i)=>seq(x,()=>i+1))
    const bin=`<div class="bins">${isi.map((x,i)=>`<div><span class="beads">${x?'M'.repeat(x).split('').join(' '):'–'}</span><b>${i+1}</b></div>`).join('')}</div><div class="ubin bebas">${isi.map((_,i)=>`<button type="button" data-act="t${i}" ${r>=8?'disabled':''}>+ kotak ${i+1}</button>`).join('')}</div>`
    return [bin+`<div class="stars" aria-label="Deretan ${deret.replaceAll('|',' dinding ')}">${deret.split('').map(c=>c==='|'?'<i>|</i>':c).join('')}</div>`+metrics(['Panjang deretan',`${r} + ${n-1} = ${n+r-1}`],['Jumlah hasil',number(pilih(n+r-1,r))]),
      `Kelompoknya ${himpunan(kel)}. Ada ${r} penanda dan ${n-1} dinding. ${r?`Memilih ${r} dari ${n+r-1} tempat untuk M memberi ${number(pilih(n+r-1,r))} hasil berbeda.`:'Tanpa penanda, hanya ada satu hasil.'}${r>=8?' Batas kegiatan ini 8 penanda.':''}`]
  }]
})

define('poker','1.2',0,'poker','Merakit tangan poker','Pilih jenis tangan.',[
  [{j:0},'Empat as','Empat kartunya sudah pasti. Keputusan yang tersisa hanya kartu kelima, dari 48 kartu lain.','Boleh empat kartu apa saja'],
  [{j:1},'Empat kartu senilai','Sekarang nilainya boleh dipilih. Ada 13 nilai, jadi jumlahnya 13 kali lipat.','Lihat tepat satu pasang'],
  [{j:2},'Tepat satu pasang','Tiga kartu lain harus punya nilai yang berbeda-beda. Kalau tidak, muncul pasangan kedua atau tiga kartu senilai. Tekan “Atur sendiri” untuk membandingkan ketiganya.']
],()=>{
  const data=[['Empat as',[['1','as keempatnya'],['48','kartu kelima']],['A♣','A♦','A♥','A♠','7♦'],4],['Empat kartu senilai',[['13','nilai'],['48','kartu kelima']],['9♣','9♦','9♥','9♠','K♣'],4],['Tepat satu pasang',[['13','nilai pasangan'],['6','2 dari 4 jenis'],['220','3 dari 12 nilai lain'],['64','jenis untuk 3 kartu']],['9♣','9♥','4♦','J♠','2♣'],2]]
  return [pick('j','Jenis tangan',data.map(d=>d[0]),0),({j})=>{
    const [n,f,kartu,sama]=data[j],k=f.reduce((s,x)=>s*Number(x[0]),1),T=pilih(52,5)
    return [`<div class="deck compact" role="img" aria-label="Contoh tangan: ${kartu.join(', ')}">${kartu.map((c,i)=>`<span class="card"><b class="${i<sama?'win':''}">${c}</b></span>`).join('')}</div>`+hint('Satu contoh tangan')+`<div class="rantai">${f.map(([a,b])=>`<span><b>${a}</b><small>${b}</small></span>`).join('<i>×</i>')}</div>`+metrics(['Jumlah tangan',number(k)],['Peluang',k/T<.001?'1 dari '+number(T/k,0):pct(k/T)]),
      `${f.map(x=>x[0]).join(' × ')} = ${number(k)} tangan. Pembaginya ${number(T)}, yaitu jumlah semua tangan yang mungkin.`]
  }]
})

define('mekanisme','1.2',0,'dua-mekanisme','Dua cara mengundi','Pilih cara dan kelompok.',[
  [{m:0,g:4},'{1, 3} punya dua jalan','Ambil dua kali dengan pengembalian. (1, 3) dan (3, 1) sama-sama menghasilkan {1, 3}. Jadi 2 dari 9.','Bandingkan dengan {1, 1}'],
  [{m:0,g:0},'{1, 1} hanya punya satu jalan','Kedua tarikan harus 1. Hanya satu dari 9 kotak yang cocok.','Ganti cara mengundinya'],
  [{m:1,g:4},'Satu dari enam kertas','Sekarang keenam kelompok ditulis di kertas, lalu satu kertas diambil. {1, 3} menjadi 1 dari 6. Undiannya memang berbeda.','Kembali ke undian pertama'],
  [{m:0,g:4},'Tidak mencatat urutan tidak mengubah undian','Pengamat yang lupa mencatat urutan tetap melihat undian yang sama. Peluang {1, 3} tetap 2/9. Tekan “Atur sendiri” untuk mengulang undian ratusan kali.']
],()=>{
  const kel=[[1,1],[2,2],[3,3],[1,2],[1,3],[2,3]],nama=kel.map(himpunan),acak=undian(77);let c=seq(6,()=>0),lama=0
  return [pick('m','Cara mengundi',['Ambil dua kali','Satu dari 6 kertas'],0)+pick('g','Kelompok',nama,4)+button('undi','Undi 180 kali'),({m,g},act)=>{
    if(m!==lama){c=seq(6,()=>0);lama=m}
    if(act==='undi')for(let t=0;t<180;t++){
      if(m)c[Math.floor(acak()*6)]++
      else{const a=1+Math.floor(acak()*3),b=1+Math.floor(acak()*3);c[kel.findIndex(([x,y])=>x===Math.min(a,b)&&y===Math.max(a,b))]++}
    }
    const N=sum(c),[x,y]=kel[g],cocok=m?1:x===y?1:2,dari=m?6:9
    const petak=m?ubin(kel.map((_,i)=>[nama[i],i===g?'emas':''])):`<div class="petak" style="grid-template-columns:repeat(3,1fr);max-width:230px" role="img" aria-label="Sembilan hasil berurutan, ${cocok} cocok dengan ${nama[g]}">${seq(9,i=>{const a=1+Math.floor(i/3),b=1+i%3,s=Math.min(a,b)===x&&Math.max(a,b)===y;return `<span class="${s?'emas':''}" style="font-size:15px">(${a}, ${b})</span>`}).join('')}</div>`
    return [hint(m?'Enam kertas, satu diambil':'Sembilan hasil dengan urutan')+petak+metrics(['P('+nama[g]+')',cocok+'/'+dari],N?['Dari '+number(N)+' undian',pct(c[g]/N,1)]:['Dalam persen',pct(cocok/dari,1)]),
      `${cocok} dari ${dari} hasil yang sama mungkin cocok dengan ${nama[g]}.${N?` Dalam ${number(N)} undian acak, ${nama[g]} muncul ${number(c[g])} kali. Prediksinya sekitar ${number(N*cocok/dari,0)} kali.`:''}`]
  }]
})

define('rataan','1.2',0,'rata-rata-sampel','Rata-rata empat pengambilan','Pilih satu rata-rata.',[
  [{r:9},'Rata-rata 4,75','Hanya kelompok {2, 4, 4, 9} yang memberi rata-rata ini. Kelompok itu punya 12 urutan dari 256.','Lihat rata-rata 8'],
  [{r:21},'Dua kelompok, satu rata-rata','{2, 9, 9, 12} dan {4, 4, 12, 12} sama-sama berjumlah 32. Urutannya 12 dan 6, jadi totalnya 18.','Lihat batang tertinggi'],
  [{r:16},'Rata-rata yang paling sering','6,75 muncul dari {2, 4, 9, 12}. Keempat angkanya berbeda, jadi ada 4! = 24 urutan.','Lihat ujung kiri'],
  [{r:1},'Rata-rata terkecil','Rata-rata 2 hanya muncul kalau keempat pengambilan menghasilkan 2. Cuma ada satu urutan. Tekan “Atur sendiri” untuk menelusuri semua rata-rata.']
],()=>{
  const kel={};let n=0
  for(const a of [2,4,9,12])for(const b of [2,4,9,12])for(const c of [2,4,9,12])for(const d of [2,4,9,12]){const u=[a,b,c,d],s=sum(u),k=[...u].sort((x,y)=>x-y).join(', ');kel[s]??={};(kel[s][k]??=[]).push('('+u.join(', ')+')');n++}
  const nilai=Object.keys(kel).map(Number).sort((a,b)=>a-b),hit=s=>sum(Object.values(kel[s]).map(x=>x.length)),X=skala(2,12,34,300),Y=skala(0,24,150,14)
  return [range('r','Nomor batang, mulai 1 dari kiri',1,nilai.length,9),({r})=>{
    const s=nilai[r-1],k=Object.entries(kel[s]),h=hit(s)
    const g=svg(312,192,[0,6,12,18,24].map(v=>garis(34,Y(v),304,Y(v),'stroke="var(--line)"')+teks(28,Y(v)+5,v,'text-anchor="end" font-size="13"')).join('')+nilai.map(v=>kotak(X(v/4)-2.8,Y(hit(v)),5.6,150-Y(hit(v)),`fill="${v===s?'var(--contrast)':'var(--plot)'}"`)).join('')+garis(30,150,306,150,'stroke="var(--ink)"')+[2,4,6,8,10,12].map(v=>teks(X(v),168,v,tengah+' font-size="13"')).join('')+teks(167,187,'Rata-rata sampel',tengah+' font-size="13" class="q"')+`<path d="M${X(s/4)-5} ${Y(h)-10}h10l-5 7z" fill="var(--contrast)"/>`,`Histogram jumlah urutan untuk 31 rata-rata dari 2 sampai 12. Rata-rata ${number(s/4,2)} dihasilkan ${h} dari 256 urutan.`)
    return [hint('Tinggi batang: jumlah urutan dari 256. Populasi: 2, 4, 9, 12.')+g+grid(['Sampel','Urutan'],k.map(([a,b])=>['{'+a+'}',b.length]))+`<details class="source"><summary>Lihat ${h} urutannya</summary><p style="font-size:14px">${k.flatMap(x=>x[1]).join(', ')}</p></details>`+metrics(['Rata-rata',number(s/4,2)],['Peluang',h+'/256']),
      `Ada ${k.length===1?'satu sampel':k.length+' sampel'} tanpa urutan dengan rata-rata ${number(s/4,2)}, dan ${h} dari 256 urutan, sekitar ${pct(h/256)}. Ke-35 sampel tidak sama mungkin.`]
  }]
})
// §1.3 Peluang bersyarat dan kebebasan
define('as','1.3',0,'empat-as','Kartu as yang tersisa','Pilih jumlah as yang sudah keluar.',[
  [{i:2},'Dua as sudah keluar','Tersisa 50 kartu dengan 2 as. Kalikan peluang dua kartu berikutnya: 2/50 × 1/49.','Mundur ke awal'],
  [{i:0},'Belum ada kartu yang terbuka','Semua 52 kartu masih tertutup. Empat pecahan harus dikalikan, jadi peluangnya sangat kecil.','Buka satu as'],
  [{i:1},'Satu as keluar','Sekarang 51 kartu dengan 3 as. Pecahan pertama hilang dari perkalian karena sudah terjadi.','Buka as ketiga'],
  [{i:3},'Tinggal satu kartu lagi','Dari 49 kartu, hanya satu yang as. Peluangnya 1/49. Tekan “Atur sendiri” untuk membandingkan keempat keadaan.']
],()=>[range('i','Kartu as yang sudah terbuka',0,3,2),({i})=>{
  const d=['A♣','A♦','A♥','A♠'],k=pilih(52-i,4-i),f=seq(4-i,j=>[4-i-j,52-i-j])
  return [`<div class="deck" role="img" aria-label="${i} kartu as terbuka, ${4-i} kartu belum dibuka">${d.map((c,j)=>`<span class="card"><b class="${j<i?'':'back'}">${j<i?c:'?'}</b>Kartu ${j+1}</span>`).join('')}</div>`+`<div class="rantai">${f.map(([a,b],j)=>`<span><b>${a}/${b}</b><small>kartu ${i+j+1} as</small></span>`).join('<i>×</i>')}</div>`+metrics(['Sisa tumpukan',`${4-i} as dari ${52-i}`],['Empat as',`1/${number(k)}`]),
    `${i?`Kalau ${i} kartu pertama as, peluang`:'Peluang'} keempat kartu as adalah 1/${number(k)} ≈ ${number(1/k,i?5:7)}.`]
}])

define('tahanan','1.3',0,'jawaban-sipir','Jawaban sipir','Atur kebiasaan sipir.',[
  [{q:5},'Sipir memilih nama secara adil','Kalau A diampuni, sipir menyebut B di 10 kejadian dan C di 10 kejadian. Kalau C diampuni, dia terpaksa menyebut B.','Ubah kebiasaannya'],
  [{q:10},'Sipir selalu menyebut B kalau bisa','Sekarang “B dihukum” muncul di 20 kejadian saat A diampuni. Peluang A menjadi 20 dari 40.','Ubah ke arah sebaliknya'],
  [{q:0},'Sipir menghindari nama B','Kalau A diampuni, dia selalu menyebut C. Jadi jawaban “B” berarti C yang diampuni.','Kembali ke sipir yang adil'],
  [{q:5},'Aturan semula memberi 1/3','A yakin peluangnya 1/2, tetapi itu hanya benar kalau sipir selalu menyebut B saat A diampuni. Tekan “Atur sendiri” untuk mencoba kebiasaan lain.']
],()=>[range('q','Saat A diampuni, dari 10 kali sipir menyebut B',0,10,5),({q})=>{
  const a=2*q,t=a+20,baris=[['A diampuni',a,20-a],['B diampuni',0,20],['C diampuni',20,0]]
  const g=svg(310,150,teks(112,14,'Sipir menyebut B','font-size="13" class="k"')+teks(304,14,'menyebut C','text-anchor="end" font-size="13" class="q"')+baris.map(([n,b,c],i)=>{const y=26+42*i,W=9.6;return teks(0,y+20,n,'font-size="14"')+kotak(112,y,W*b,28,'fill="var(--gold)" stroke="var(--contrast)"')+kotak(112+W*b,y,W*c,28,'fill="var(--tint)" stroke="var(--accent)"')+(b?teks(112+W*b/2,y+19,b,tengah+' font-size="14" font-weight="650"'):'')+(c?teks(112+W*(b+c/2),y+19,c,tengah+' font-size="14"'):'')}).join(''),`Enam puluh kejadian. Sipir menyebut B ${a} kali saat A diampuni, 0 kali saat B diampuni, dan 20 kali saat C diampuni.`)
  return [hint('Model: 60 kejadian dengan proporsi tepat, bukan hasil undian')+g+metrics(['Sipir menyebut B',`${a} + 20 = ${t}`],['P(A | sipir menyebut B)',`${a}/${t} = ${pecahan(a,t)}`]),
    `Dari ${t} kejadian saat sipir menyebut B, A diampuni ${a} kali. ${q===5?'Peluang A tetap 1/3.':q>5?'Peluang A lebih besar dari 1/3, karena sipir lebih suka menyebut B.':'Peluang A lebih kecil dari 1/3, karena sipir lebih suka menyebut C.'}`]
}])

define('morse','1.3',0,'morse','Titik dan garis','Atur gangguan.',[
  [{e:1,t:0},'Kamu menerima titik','Dari 24 titik yang dikirim, 21 sampai dengan benar. Dari 32 garis, 4 berubah menjadi titik. Jadi ada 25 titik yang diterima.','Hilangkan gangguannya'],
  [{e:0,t:0},'Saluran bersih','Tidak ada simbol yang berubah. Semua titik yang diterima memang titik.','Buat gangguannya parah'],
  [{e:4,t:0},'Separuh simbol terbalik','Simbol yang diterima tidak lagi memberi petunjuk. Peluangnya kembali ke 3/7, bagian titik di antara semua simbol.','Kembali ke gangguan 1/8'],
  [{e:1,t:0},'Gangguan 1/8 lagi, masih titik','Hasilnya kembali ke 21/25, sama seperti contoh pertama. Sesudah ini gangguannya tetap. Yang diganti hanya simbol yang diterima.','Sekarang terima garis'],
  [{e:1,t:1},'Kalau yang diterima garis','Gangguannya tetap 1/8. Dari 31 garis yang diterima, 28 memang garis. Tekan “Atur sendiri” untuk mencoba gangguan lain.']
],()=>[range('e','Peluang terbalik, dalam perdelapan',0,8,1)+pick('t','Simbol yang diterima',['Titik','Garis'],0),({e,t})=>{
  const tt=24-3*e,tg=3*e,gt=4*e,gg=32-4*e,benar=t?gg:tt,salah=t?tg:gt,n=benar+salah,nama=['titik','garis'][t],lain=['garis','titik'][t]
  const sel=(v,on,ok)=>`<td class="${on?'emph':''}">${v}${on?(ok?' ✓':' ×'):''}</td>`
  const tab=`<div class="tab"><table><thead><tr><th scope="col">Dari 56 simbol</th><th scope="col">Diterima titik</th><th scope="col">Diterima garis</th></tr></thead><tbody><tr><th scope="row">Dikirim titik, 24</th>${sel(tt,!t,true)}${sel(tg,!!t,false)}</tr><tr><th scope="row">Dikirim garis, 32</th>${sel(gt,!t,false)}${sel(gg,!!t,true)}</tr><tr><th scope="row">Jumlah diterima</th><td class="${t?'':'emph'}">${tt+gt}</td><td class="${t?'emph':''}">${tg+gg}</td></tr></tbody></table></div>`
  const b=300,g=svg(306,46,kotak(3,4,b*benar/n,30,'fill="var(--accent)"')+kotak(3+b*benar/n,4,b*salah/n,30,'fill="var(--sand)" stroke="var(--contrast)"')+(benar/n>.2?teks(3+b*benar/n/2,24,benar+' '+nama,tengah+' font-size="14" class="w" font-weight="650"'):'')+(salah/n>.2?teks(3+b*(benar+salah/2)/n,24,salah+' '+lain,tengah+' font-size="14" class="k" font-weight="650"'):''),`Dari ${n} ${nama} yang diterima, ${benar} dikirim sebagai ${nama} dan ${salah} dikirim sebagai ${lain}.`)
  return [tab+hint(`Asal dari ${n} ${nama} yang diterima. Angkanya proporsi model, bukan hasil undian.`)+g+metrics([`Kirim ${nama}, kalau terima ${nama}`,`${benar}/${n}`],['Dalam persen',pct(benar/n)]),
    `Pembaginya ${n}, yaitu semua ${nama} yang diterima. Dari ${n} ${nama} yang diterima ini, ${benar} memang dikirim sebagai ${nama} dan ${salah} semula ${lain}.${e===8?' Semua simbol terbalik, jadi yang diterima selalu salah.':''}`]
}])

define('kotakbebas','1.3',0,'persegi-bebas','Persegi peluang','Atur tiga peluang.',[
  [{a:30,x:40,y:40},'B sama seringnya di dalam dan di luar A','A berarti pelanggan memesan teh, 30%. B berarti dia membayar tunai. Di kolom A, B mengisi 40%. Di luar A, B juga 40%. Yang memesan teh dan membayar tunai 30% × 40% = 12%.','Bedakan isi kolomnya'],
  [{a:30,x:70,y:40},'B lebih sering muncul di kolom A','Di dalam A, B sekarang 70%. Di luar A tetap 40%. Tingginya berbeda, jadi A dan B tidak bebas. Ini belum berarti A menyebabkan B.','Samakan lagi, lalu lihat nontunai'],
  [{a:30,x:40,y:40},'Komplemennya juga bebas','Bagian putih adalah yang membayar nontunai, 60% di kedua kolom. Yang memesan teh dan membayar nontunai 30% × 60% = 18%. Jadi A dan “bukan B” juga bebas. Tekan “Atur sendiri” untuk mengatur persegimu.']
],()=>[range('a','P(A)',0,100,30,'%',5)+range('x','Tinggi B di kolom A',0,100,40,'%',5)+range('y','Tinggi B di kolom bukan A',0,100,40,'%',5),({a,x,y})=>{
  const ab=a*x/1e4,cb=(100-a)*y/1e4,b=ab+cb,hasil=a/100*b,bebas=Math.abs(ab-hasil)<1e-9,X=40,S=200,w=S*a/100
  const g=svg(300,246,kotak(X,16,S,S,'fill="#fff" stroke="var(--deep)" stroke-width="1.5"')+kotak(X,16+S*(1-x/100),w,S*x/100,'fill="var(--accent)"')+kotak(X+w,16+S*(1-y/100),S-w,S*y/100,'fill="var(--gold)"')+garis(X+w,10,X+w,222,'stroke="var(--deep)" stroke-width="2"')+
    (a>=15?teks(X+w/2,234,'A '+a+'%',tengah+' font-size="14"'):'')+(a<=75?teks(X+w+(S-w)/2,234,'bukan A '+(100-a)+'%',tengah+' font-size="14"'):'')+(a>=15&&x>=12?teks(X+w/2,16+S*(1-x/200)+5,'B',tengah+' font-size="15" class="w" font-weight="650"'):'')+(a<=85&&y>=12?teks(X+w+(S-w)/2,16+S*(1-y/200)+5,'B',tengah+' font-size="15" font-weight="650"'):''),`Persegi peluang. A selebar ${a} persen. ${a?`B mengisi ${x} persen kolom A.`:'Kolom A tidak ada, jadi P(B|A) tidak terdefinisi.'} ${a<100?`B mengisi ${y} persen kolom bukan A.`:'Kolom bukan A tidak ada, jadi P(B|bukan A) tidak terdefinisi.'}`)
  return [hint('A: memesan teh · B: membayar tunai · Putih: membayar nontunai')+g+metrics(['P(A ∩ B)',pct(ab),'teh dan tunai'],['P(A) × P(B)',pct(hasil)]),`P(B) seluruhnya ${pct(b)}. ${bebas?a===0||a===100?`A berpeluang ${a}%, jadi A bebas dari kejadian apa pun. Kolom ${a?'bukan A':'A'} lebarnya 0. Pengatur tingginya diabaikan, dan P(B|${a?'bukan A':'A'}) tidak terdefinisi.`:`Irisannya sama dengan hasil kali, jadi A dan B bebas. Memesan teh dan membayar nontunai juga dua kejadian yang saling bebas. Peluang keduanya terjadi ${a}% × ${100-x}% = ${pct(a/100*(1-b))}.`:`Tinggi B berbeda, ${x}% di kolom A dan ${y}% di luar A. Irisannya berbeda dari hasil kali, jadi A dan B tidak bebas.`}`]
}])

define('demere','1.3',0,'de-mere','Paling sedikit satu angka 6','Atur jumlah lemparan.',[
  [{n:1},'Satu lemparan','Hanya satu dari enam sisi yang cocok, sekitar 16,7%.','Tambah menjadi 3'],
  [{n:3},'Tiga lemparan belum cukup','Peluang tanpa angka 6 adalah 5/6 × 5/6 × 5/6, masih di atas separuh.','Tambah satu lagi'],
  [{n:4},'Empat lemparan melewati 50%','Peluang menang sekitar 51,77%. Kalau hadiah menang sama besar dengan kerugian saat kalah, pemain unggul tipis. Tekan “Atur sendiri” untuk bermain sendiri.']
],()=>{
  const acak=undian(1654);let main=0,menang=0,akhir=[],lama=0
  return [range('n','Jumlah lemparan',1,12,4)+button('main','Mainkan 100 taruhan'),({n},act)=>{
    if(n!==lama){main=menang=0;akhir=[];lama=n}
    if(act==='main')for(let t=0;t<100;t++){akhir=seq(n,()=>1+Math.floor(acak()*6));main++;menang+=Number(akhir.includes(6))}
    const p=1-(5/6)**n,X=skala(1,12,38,292),Y=skala(0,1,150,12)
    const g=svg(310,190,[0,.25,.5,.75,1].map(v=>garis(30,Y(v),302,Y(v),`stroke="${v===.5?'var(--contrast)':'var(--line)'}" ${v===.5?'stroke-dasharray="5 4"':''}`)+teks(24,Y(v)+5,100*v,'text-anchor="end" font-size="13"')).join('')+seq(12,i=>{const q=1-(5/6)**(i+1);return kotak(X(i+1)-8,Y(q),16,150-Y(q),`fill="${i+1===n?'var(--accent)':'var(--selected)'}" stroke="var(--accent)"`)+teks(X(i+1),167,i+1,tengah+' font-size="13"')}).join('')+teks(165,186,'Jumlah lemparan',tengah+' font-size="13" class="q"'),`Peluang paling sedikit satu angka 6 untuk 1 sampai 12 lemparan. Untuk ${n} lemparan, ${pct(p)}.`)
    return [hint('Peluang dalam persen. Garis putus-putus: 50%.')+g+(akhir.length?hint('Taruhan terakhir: '+akhir.join(', ')):'')+metrics(['Prediksi','≈ '+pct(p)],main?['Dari '+number(main)+' taruhan',pct(menang/main,1)]:['Tanpa angka 6','≈ '+pct(1-p)]),
      `1 − (5/6)${String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d])} ≈ ${number(p,4)}. ${p>.5?'Peluang menang lebih besar daripada kalah.':'Peluang kalah masih lebih besar.'}${main?` Dalam simulasi, ${number(menang)} dari ${number(main)} taruhan menang.`:''}`]
  }]
})

define('dadu','1.3',0,'dua-dadu','Tiga kejadian pada dua dadu','Pilih irisan.',[
  [{k:3},'Ketiganya bertemu di satu kotak','Hanya (4, 4) yang kembar, jumlahnya 7 sampai 10, dan jumlahnya 2, 7, atau 8. Peluangnya 1/36, sama dengan hasil kalinya.','Periksa B dan C'],
  [{k:2},'B dan C tidak bebas','Ada 11 kotak dengan jumlah 7 atau 8. Hasil kalinya hanya 6 kotak.','Periksa A dan B'],
  [{k:0},'A dan B juga tidak bebas','Ada 2 kotak kembar dengan jumlah 7 sampai 10. Hasil kalinya 3 kotak.','Periksa A dan C'],
  [{k:1},'A dan C kebetulan bebas','Ada 2 kotak, sama dengan hasil kali 1/6 × 1/3. Satu pasangan yang cocok tidak menyelamatkan yang lain. Tekan “Atur sendiri” untuk melihat semuanya lagi.']
],()=>[pick('k','Irisan',['A ∩ B','A ∩ C','B ∩ C','A ∩ B ∩ C'],3),({k})=>{
  const A=(i,j)=>i===j,Bb=(i,j)=>i+j>=7&&i+j<=10,C=(i,j)=>[2,7,8].includes(i+j),pakai=[[A,Bb],[A,C],[Bb,C],[A,Bb,C]][k],kali=[3,2,6,1][k],nm=['P(A) × P(B)','P(A) × P(C)','P(B) × P(C)','P(A) × P(B) × P(C)'][k];let n=0
  const isi=seq(6,i=>`<span class="kepala">${i+1}</span>`+seq(6,j=>{const s=pakai.map(f=>f(i+1,j+1)),semua=s.every(Boolean);n+=Number(semua);return `<span class="${semua?'ya':s.some(Boolean)?'muda':''}" aria-hidden="true">${semua?'✓ ':''}${i+j+2}</span>`}).join('')).join('')
  return [hint('Angka di kotak: jumlah kedua dadu · Baris: dadu 1 · Kolom: dadu 2')+`<div class="petak" role="img" aria-label="${n} dari 36 kotak masuk irisan" style="grid-template-columns:repeat(7,1fr)"><span class="kepala"></span>${seq(6,j=>`<span class="kepala">${j+1}</span>`).join('')}${isi}</div>`+kunci([['✓ Masuk irisan','var(--accent)'],['Hanya masuk sebagian kejadian','var(--selected)']])+metrics(['Peluang irisan',n+'/36'],[nm,kali+'/36']),
    `${n} dari 36 kotak masuk irisan. ${n===kali?'Nilainya sama dengan hasil kali.':'Hasil kalinya '+kali+'/36, jadi tidak sama.'} A: kembar, 6 kotak. B: jumlah 7 sampai 10, 18 kotak. C: jumlah 2, 7, atau 8, 12 kotak.`]
}])

define('huruf','1.3',0,'sembilan-susunan','Sembilan susunan huruf','Pilih posisi huruf a.',[
  [{k:0},'Huruf pertama a','Tiga susunan cocok: aaa, abc, dan acb. Jadi 3 dari 9.','Minta huruf kedua juga a'],
  [{k:3},'Dua posisi berisi a','Hanya aaa yang cocok. 1/9 sama dengan 1/3 × 1/3, jadi pasangan ini bebas.','Minta ketiganya a'],
  [{k:6},'Ketiga posisi berisi a','Tetap hanya aaa. Kalau ketiganya saling bebas, peluangnya seharusnya 1/27. Tekan “Atur sendiri” untuk memeriksa pasangan lain.']
],()=>[pick('k','Posisi yang harus a',['A₁','A₂','A₃','A₁ ∩ A₂','A₁ ∩ A₃','A₂ ∩ A₃','A₁ ∩ A₂ ∩ A₃'],0),({k})=>{
  const s=['aaa','bbb','ccc','abc','bca','cba','acb','bac','cab'],pos=[[0],[1],[2],[0,1],[0,2],[1,2],[0,1,2]][k],c=s.filter(x=>pos.every(i=>x[i]==='a')),d=3**pos.length
  return [`<div class="petak" role="img" aria-label="Sembilan susunan. Yang cocok: ${c.join(', ')}" style="grid-template-columns:repeat(3,1fr);max-width:240px">${s.map(x=>`<span class="${c.includes(x)?'emas':''}" style="font-size:18px">${c.includes(x)?'✓ ':''}${x}</span>`).join('')}</div>`+metrics(['Peluang',c.length+'/9'],[pos.length>1?'Hasil kali':'Sebagai pecahan','1/'+d]),
    `Yang cocok: ${daftar(c)}. ${pos.length===1?'Setiap posisi berpeluang 1/3.':c.length/9===1/d?'Sama dengan hasil kali, jadi syarat ini terpenuhi.':'1/9 tidak sama dengan 1/27, jadi ketiganya tidak saling bebas.'}`]
}])

define('tigakoin','1.3',0,'model-koin','Bobot delapan hasil','Geser bobot.',[
  [{t:0},'Semua hasil berbobot 1/8','Keempat syarat terpenuhi: tiga pasangan dan satu untuk ketiganya.','Ubah bobotnya sedikit'],
  [{t:4},'Pasangannya masih cocok','Hasil dengan 1 atau 3 kepala mendapat bobot lebih besar. Setiap pasangan tetap 1/4, tetapi irisan ketiganya bukan 1/8 lagi.','Geser sampai ujung'],
  [{t:8},'Dua lemparan membocorkan yang ketiga','Sekarang hanya hasil dengan 1 atau 3 kepala yang mungkin. Kalau dua lemparan pertama kepala, yang ketiga pasti kepala. Tekan “Atur sendiri” untuk menggeser sendiri.']
],()=>[range('t','Pergeseran bobot, dalam per-64',-8,8,0),({t})=>{
  const s=['HHH','HHT','HTH','THH','TTH','THT','HTT','TTT'],b=s.map(x=>8+([...x].filter(c=>c==='H').length%2?t:-t)),jum=f=>sum(b.filter((_,i)=>f(s[i])))
  const g=svg(310,150,s.map((x,i)=>{const X=8+37.5*i,h=b[i]*5.6;return kotak(X,112-h,30,h,'fill="var(--plot)"')+teks(X+15,106-h,b[i],tengah+' font-size="13"')+teks(X+15,130,x,tengah+' font-size="13"')}).join('')+garis(4,112,306,112,'stroke="var(--ink)"')+garis(4,112-44.8,306,112-44.8,'stroke="var(--contrast)" stroke-dasharray="5 4"'),`Bobot delapan hasil dalam per-64: ${s.map((x,i)=>x+' '+b[i]).join(', ')}.`)
  const p=(a,c)=>jum(x=>x[a]==='H'&&x[c]==='H'),q=b[0],cek=(v,w)=>v===w?'✓ cocok':'× tidak'
  return [hint('Bobot dalam per-64. Garis putus-putus: 8/64 = 1/8.')+g+grid(['Syarat','Irisan','Hasil kali',''],[['H₁, H₂',p(0,1)+'/64','16/64',cek(p(0,1),16)],['H₁, H₃',p(0,2)+'/64','16/64',cek(p(0,2),16)],['H₂, H₃',p(1,2)+'/64','16/64',cek(p(1,2),16)],['Ketiganya',q+'/64','8/64',cek(q,8)]]),
    `Setiap Hᵢ tetap berpeluang 32/64 = 1/2. ${t===0?'Semua syarat terpenuhi, jadi H₁, H₂, H₃ saling bebas.':'Setiap pasangan bebas, tetapi irisan ketiganya '+q+'/64, bukan 8/64. Jadi ketiganya tidak saling bebas.'}`]
}])
// §1.4 Peubah acak
define('survei','1.4',0,'survei','Dari deretan jawaban ke jumlah','Atur jumlah orang dan jumlah setuju.',[
  [{n:3,i:2},'Tiga orang dulu','Ada 8 deretan jawaban. Tiga di antaranya punya dua angka 1: 110, 101, dan 011.','Tanya 10 orang'],
  [{n:10,i:5},'Sepuluh orang','Deretannya menjadi 1.024, tetapi jumlah setujunya hanya 11 kemungkinan.','Tanya 50 orang'],
  [{n:50,i:25},'Lima puluh orang','Nilai di tengah paling sering, karena paling banyak deretan yang menghasilkannya.','Lihat 27 orang setuju'],
  [{n:50,i:27},'Tepat 27 orang setuju','Peluang tepat 27 dari 50 orang setuju sekitar 9,6%, sedikit di bawah puncaknya. Tekan “Atur sendiri” untuk memilih angka lain.']
],()=>[range('n','Jumlah orang n',1,50,3)+range('i','Usulan jumlah setuju i',0,50,2),({n,i})=>{
  const k=Math.min(i,n),T=2**n,c=pilih(n,k),p=seq(n+1,j=>pilih(n,j)/T),m=Math.max(...p),X=skala(-.5,n+.5,12,300),Y=skala(0,m,150,16),w=Math.max(1.5,(288/(n+1))*.78)
  const tanda=n<=10?seq(n+1,j=>j):seq(6,j=>Math.round(j*n/5))
  const g=svg(312,192,p.map((q,j)=>kotak(X(j)-w/2,Y(q),w,150-Y(q),`fill="${j===k?'var(--contrast)':'var(--plot)'}"`)).join('')+garis(8,150,304,150,'stroke="var(--ink)"')+[...new Set(tanda)].map(j=>teks(X(j),168,j,tengah+' font-size="13"')).join('')+teks(156,187,'Jumlah orang yang setuju',tengah+' font-size="13" class="q"')+`<path d="M${X(k)-5} ${Y(p[k])-10}h10l-5 7z" fill="var(--contrast)"/>`,`Peluang jumlah setuju dari ${n} orang. Untuk ${k} orang, ${pct(p[k])}.`)
  const s=n<=4?ubin(seq(T,v=>v.toString(2).padStart(n,'0')).map(t=>[t,[...t].filter(x=>x==='1').length===k?'emas':''])):''
  return [hint(k!==i?`Usulan ${i} dibatasi menjadi ${k}, karena hanya ada ${n} orang.`:'Model: semua deretan sama mungkin')+s+g+metrics(['Jumlah deretan',number(T)],['Nilai X yang mungkin',n+1]),
    `${number(c)} dari ${number(T)} deretan memuat tepat ${k} jawaban setuju. Peluang tepat ${k} dari ${n} orang setuju ${kira(p[k],1-p[k],6)}, atau ${pct(p[k],4)}.`]
}])

define('jumlahdadu','1.4',0,'jumlah-dadu','Jumlah dua dadu','Pilih jumlah.',[
  [{x:7},'Jumlah 7','Cari semua pasangan dadu yang jumlahnya 7. Ada enam. Kumpulan pasangan itu disebut prapeta dari 7. Jadi peluang X = 7 adalah 6/36.','Pilih jumlah 2'],
  [{x:2},'Jumlah 2','Hanya pasangan (1, 1) yang jumlahnya 2. Jadi prapeta dari 2 berisi satu pasangan.','Pilih angka yang tidak mungkin'],
  [{x:13},'Jumlah 13','Tidak ada pasangan yang jumlahnya 13. Jadi prapeta dari 13 kosong, dan peluangnya 0. Tekan “Atur sendiri” untuk memilih jumlah lain.']
],()=>[range('x','Jumlah kedua dadu x',1,13,7),({x})=>{
  const c=seq(36,i=>[1+Math.floor(i/6),1+i%6]).filter(([a,b])=>a+b===x)
  return [hint('Baris: dadu 1 · Kolom: dadu 2 · Isi: jumlahnya')+`<div class="petak" role="img" aria-label="${c.length} dari 36 hasil berjumlah ${x}" style="grid-template-columns:repeat(7,1fr)"><span class="kepala"></span>${seq(6,j=>`<span class="kepala">${j+1}</span>`).join('')}${seq(6,a=>`<span class="kepala">${a+1}</span>`+seq(6,b=>`<span class="${a+b+2===x?'emas':''}">${a+b+2===x?'✓ ':''}${a+b+2}</span>`).join('')).join('')}</div>`+metrics(['Hasil yang cocok',c.length],[`P(X = ${x})`,c.length?pecahan(c.length,36):'0']),
    c.length?`${c.length>1?'Semua pasangan':'Satu-satunya pasangan'} yang jumlahnya ${x}: ${c.map(([a,b])=>`(${a}, ${b})`).join(', ')}. ${c.length>1?'Kumpulan':'Himpunan'} ini disebut prapeta dari ${x}. Peluangnya ${c.length}/36.`:`Tidak ada pasangan yang jumlahnya ${x}, jadi prapeta dari ${x} adalah himpunan kosong. Nilai X hanya dari 2 sampai 12.`]
}])

define('petakan','1.4',0,'delapan-hasil','Tiga aturan untuk delapan hasil','Pilih aturan dan nilai.',[
  [{f:0,x:1},'X menghitung kepala','HTT, THT, dan TTH sama-sama memberi 1. Peluangnya 3/8.','Lihat nilai 3'],
  [{f:0,x:3},'Nilai 3','Hanya HHH yang memberi 3. Hasil lain tetap ada, tetapi masuk ke nilai lain.','Ganti aturannya'],
  [{f:1,x:1},'X menandai “semua sama”','X = 1 kalau ketiga hasil sama. Sekarang yang terkumpul HHH dan TTT. Ruang sampelnya tidak berubah.','Coba aturan ketiga'],
  [{f:2,x:0},'X mencatat kapan kepala pertama muncul','Kalau kepala tidak pernah muncul, kita beri nilai 0. Hanya TTT yang begitu. Tekan “Atur sendiri” untuk memilih nilai lain.']
],()=>[pick('f','Aturan X',['Jumlah kepala','1 kalau semua sama','Urutan kepala pertama'],0)+range('x','Nilai x',0,3,1),({f,x})=>{
  const s=['HHH','HHT','HTH','THH','TTH','THT','HTT','TTT'],F=[t=>[...t].filter(c=>c==='H').length,t=>Number(new Set(t).size===1),t=>t.indexOf('H')+1][f],c=s.filter(t=>F(t)===x)
  const sebaran=[0,1,2,3].map(v=>[v,s.filter(t=>F(t)===v).length]).filter(v=>v[1])
  return [`<div class="ubin" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));width:min(100%,360px);margin:auto">${s.map(t=>`<span class="${F(t)===x?'emas':''}">${F(t)===x?'✓ ':''}${t}<br>→ ${F(t)}</span>`).join('')}</div>`+grid(['Nilai x','Hasil','P(X = x)'],sebaran.map(([v,n])=>[v,n,n+'/8']),sebaran.findIndex(v=>v[0]===x))+metrics(['Hasil yang terkumpul',c.length+' dari 8'],[`P(X = ${x})`,c.length?pecahan(c.length,8):'0']),
    c.length?`Prapeta dari ${x} adalah ${himpunan(c)}.`:`Aturan ini tidak pernah memberi nilai ${x}, jadi peluangnya 0.`]
}])
// §1.5 Fungsi distribusi kumulatif
const koin3=[1,3,3,1],F3=x=>x<0?0:sum(koin3.slice(0,Math.min(3,Math.floor(x+1e-9))+1))/8
// Tangga CDF. Titik penuh di kiri setiap anak tangga, titik kosong di ujung kanannya.
const tangga=(X,Y,a,b,lompat,F)=>{
  const t=[a,...lompat.filter(x=>x>a&&x<b),b]
  return t.slice(0,-1).map((u,i)=>{const v=t[i+1],y=Y(F(u));return garis(X(u),y,X(v),y,'stroke="var(--accent)" stroke-width="3"')+(i<t.length-2?titik(X(v),y,false)+garis(X(v),y-5,X(v),Y(F(v))+5,'stroke="var(--muted)" stroke-dasharray="3 3"'):'')}).join('')+t.slice(1,-1).map(v=>titik(X(v),Y(F(v)))).join('')
}
const sumbuF=(X,Y,a,b,tanda,level,lab='x')=>level.map(([v,s])=>garis(X(a)-4,Y(v),X(b),Y(v),'stroke="var(--line)"')+teks(X(a)-9,Y(v)+5,s,'text-anchor="end" font-size="13"')).join('')+garis(X(a),Y(0),X(b),Y(0),'stroke="var(--ink)"')+tanda.map(v=>garis(X(v),Y(0),X(v),Y(0)+5,'stroke="var(--ink)"')+teks(X(v),Y(0)+20,number(v),tengah+' font-size="13"')).join('')+teks(X(b),Y(0)+36,lab,'text-anchor="end" font-size="14" font-style="italic" class="q"')
define('tangga','1.5',0,'tangga','CDF jumlah kepala','Geser x.',[
  [{x:2},'Tepat di x = 2','Nilai 0, 1, dan 2 sudah terkumpul. Peluangnya 1/8 + 3/8 + 3/8 = 7/8.','Mundur sedikit'],
  [{x:1.9},'Sedikit sebelum 2','Nilai 2 belum ikut, jadi tinggal 4/8. Beda 3/8 itu peluang X = 2.','Geser ke 2,5'],
  [{x:2.5},'Di antara dua bilangan bulat','X tidak pernah bernilai 2,5. Peluang yang terkumpul sampai sana tetap 7/8.','Geser ke kiri 0'],
  [{x:-0.5},'Sebelum nilai pertama','Belum ada yang terkumpul, jadi nilainya 0. Tekan “Atur sendiri” untuk menggeser x sendiri.']
],()=>[range('x','Batas x',-1,4,2,'',.1),({x})=>{
  const X=skala(-1,4,44,300),Y=skala(0,1,168,16),f=F3(x),ikut=[0,1,2,3].filter(k=>k<=x+1e-9)
  const g=svg(312,206,sumbuF(X,Y,-1,4,[0,1,2,3],[[0,'0'],[.125,'1/8'],[.5,'1/2'],[.875,'7/8'],[1,'1']])+tangga(X,Y,-1,4,[0,1,2,3],F3)+garis(X(x),Y(0),X(x),Y(f),'stroke="var(--contrast)" stroke-width="2"')+`<circle cx="${X(x)}" cy="${Y(f)}" r="7" fill="var(--gold)" stroke="var(--contrast)" stroke-width="2"/>`,`Grafik tangga F. Di x = ${number(x,1)} nilainya ${pecahan(f*8,8)}.`)
  return [g+kunci([['Titik penuh: nilai di titik itu','var(--accent)'],['Titik kosong: tidak ikut','#fff']])+metrics(['F('+number(x,1)+')',pecahan(f*8,8)],['Dalam persen',pct(f)]),
    ikut.length?`Nilai yang tidak melebihi ${number(x,1)}: ${daftar(ikut.map(String))}. Jumlah peluangnya ${ikut.map(k=>koin3[k]+'/8').join(' + ')}${ikut.length>1?' = '+f*8+'/8':''}.`:`Tidak ada nilai X yang kurang dari atau sama dengan ${number(x,1)}.`]
}])

define('kuantil','1.5',0,'baca-terbalik','Dari tinggi ke nilai','Pilih tinggi u.',[
  [{u:60},'Tinggi 0,60','Di x = 0 dan x = 1, F baru 1/8 dan 1/2. Di x = 2, F langsung 7/8, sudah melampaui 0,60. Jadi Q(0,60) = 2.','Turunkan tepat ke 0,50'],
  [{u:50},'Tepat sama dengan F(1)','F(1) = 0,50, jadi x = 1 memenuhi F(x) ≥ 0,50. Itu nilai terkecil yang memenuhi.','Coba tinggi kecil'],
  [{u:5},'Tinggi 0,05','F(0) = 0,125 sudah melampaui 0,05. Jadi Q(0,05) = 0. Tekan “Atur sendiri” untuk mengundi banyak nilai u.']
],()=>{
  const acak=undian(153),Q=u=>[0,1,2,3].find(k=>F3(k)>=u-1e-12);let c=[0,0,0,0]
  return [range('u','Tinggi u, dalam perseratus',1,99,60)+button('undi','Undi 200 nilai u')+button('hapus','Hapus hasil undian',''),({u},act)=>{
    if(act==='undi')for(let i=0;i<200;i++)c[Q(acak())]++
    if(act==='hapus')c=[0,0,0,0]
    const v=u/100,q=Q(v),X=skala(-1,4,44,300),Y=skala(0,1,168,16),N=sum(c)
    const g=svg(312,206,sumbuF(X,Y,-1,4,[0,1,2,3],[[0,'0'],[.125,'1/8'],[.5,'1/2'],[.875,'7/8'],[1,'1']])+tangga(X,Y,-1,4,[0,1,2,3],F3)+`<path d="M${X(-1)} ${Y(v)}H${X(q)}V${Y(0)}" fill="none" stroke="var(--contrast)" stroke-width="2.5"/><path d="M${X(q)-5} ${Y(0)-9}h10l-5 8z" fill="var(--contrast)"/>`,`Garis mendatar setinggi ${number(v,2)} berhenti di x = ${q}, nilai pertama tempat F mencapai atau melampaui tinggi itu. F(${q}) = ${pecahan(F3(q)*8,8)}.`)
    return [hint('Garis putus-putus vertikal hanya menandai lompatan. F tidak punya nilai di sepanjang garis itu.')+g+(N?grid(['Nilai x','Dari '+number(N)+' undian','Prediksi'],[0,1,2,3].map(k=>[k,pct(c[k]/N,1),pct(koin3[k]/8,1)])):'')+metrics(['u',number(v,2)],['Q(u)',q]),
      `${q} adalah nilai x terkecil dengan F(x) ≥ ${number(v,2)}. ${N?'Yang acak adalah u. Frekuensinya mendekati prediksi, tetapi tidak harus sama.':'Panjang rentang u yang menuju '+q+' adalah '+koin3[q]+'/8, sama dengan P(X = '+q+').'}`]
  }]
})

define('geometrik','1.5',0,'sampai-kepala','Lemparan sampai kepala pertama','Atur p dan x.',[
  [{p:30,x:1},'Satu lemparan','Dengan peluang kepala 0,3, kamu selesai di lemparan pertama dengan peluang 30%.','Beri empat lemparan'],
  [{p:30,x:4},'Paling banyak empat lemparan','Kamu gagal hanya kalau keempatnya ekor, peluangnya 0,7⁴ = 0,2401. Jadi F(4) = 0,7599.','Geser ke 4,5'],
  [{p:30,x:4.5},'Di antara 4 dan 5','Setengah lemparan tidak ada. Nilainya tetap F(4).','Naikkan peluang kepala'],
  [{p:60,x:4},'Koin yang lebih sering kepala','Tangganya naik lebih cepat. Tekan “Atur sendiri” untuk mencoba nilai lain.']
],()=>[range('p','Peluang kepala p',5,95,30,'%',5)+range('x','Batas x',0,15,1,'',.5),({p,x})=>{
  const a=p/100,F=v=>v<1?0:1-(1-a)**Math.floor(v+1e-9),f=F(x),sisa=x<1?1:(1-a)**Math.floor(x),tepat=x<1?0:(1-a)**(Math.floor(x)-1)*a,X=skala(-1,15.9,38,302),Y=skala(0,1,168,16),n=Math.floor(x)
  const g=svg(312,206,sumbuF(X,Y,-1,15.9,[0,5,10,15],[[0,'0'],[.25,'0,25'],[.5,'0,5'],[.75,'0,75'],[1,'1']])+tangga(X,Y,-1,15.9,seq(15,i=>i+1),F)+garis(X(x),Y(0),X(x),Y(f),'stroke="var(--contrast)" stroke-width="2"')+`<circle cx="${X(x)}" cy="${Y(f)}" r="6.5" fill="var(--gold)" stroke="var(--contrast)" stroke-width="2"/>`,`Grafik CDF geometrik dengan p = ${number(a,2)}. Di x = ${number(x,1)} nilainya ${lisan(f,sisa)}.`)
  return [g+metrics(['F('+number(x,1)+')',esc(peluang(f,sisa))],['Belum selesai',esc(peluang(sisa,f))]),n<1?'Kepala butuh paling sedikit satu lemparan, jadi F(x) = 0 untuk setiap x < 1.'.replace('<','&lt;'):`1 − ${number(1-a,2)}${String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d])} ${kira(f,sisa)}. Peluang selesai tepat di lemparan ke-${n} ${kira(tepat)}. F makin dekat ke 1, tetapi selalu kurang dari 1.`]
}])

define('macet','1.5',0,'alat-macet','Alat yang macet di nol','Atur peluang macet.',[
  [{e:20,y:-0.1},'Sedikit di kiri nol','Alat bekerja di 80% pembacaan, dan separuhnya negatif: 80% × ½ = 0,40. Di y = −0,1 baru terkumpul sekitar 0,38. Dari −0,1 sampai tepat sebelum nol, bertambah sekitar 0,02 lagi, jadi 0,40.','Pindah ke 0'],
  [{e:20,y:0},'Di titik nol','Sesaat sebelum nol, F sudah mendekati 0,40. Tepat di nol, 20% pembacaan macet ikut, jadi F(0) = 0,60. Lompatannya dihitung dari 0,40, bukan dari 0,38: 0,60 − 0,40 = 0,20.','Perbesar peluang macet'],
  [{e:60,y:0},'Alat lebih sering macet','Alat bekerja hanya di 40% pembacaan, jadi limit dari kiri 40% × ½ = 0,20. Lompatannya menjadi 0,60, dan bagian halusnya makin landai. Tekan “Atur sendiri” untuk mencoba nilai lain.']
],()=>[range('e','Peluang macet ε',5,95,20,'%',5)+range('y','Batas y',-5,5,-0.1,'',.1),({e,y})=>{
  const a=e/100,v=Math.abs(y)<1e-9?0:y,F=t=>(1-a)*logistik(t)+(t>=0?a:0),f=F(v),X=skala(-5,5,40,300),Y=skala(0,1,168,16),kiri=(1-a)/2
  const jalur=(u,w)=>'M'+seq(41,i=>{const t=u+(w-u)*i/40;return X(t).toFixed(1)+' '+Y((1-a)*logistik(t)+(u>=0?a:0)).toFixed(1)}).join('L')
  const g=svg(312,206,sumbuF(X,Y,-5,5,[-4,-2,0,2,4],[[0,'0'],[.25,'0,25'],[.5,'0,5'],[.75,'0,75'],[1,'1']],'y')+`<path d="${jalur(-5,0)}" fill="none" stroke="var(--accent)" stroke-width="3"/><path d="${jalur(0,5)}" fill="none" stroke="var(--accent)" stroke-width="3"/>`+garis(X(0),Y(kiri)-5,X(0),Y(kiri+a)+5,'stroke="var(--muted)" stroke-dasharray="3 3"')+titik(X(0),Y(kiri),false)+titik(X(0),Y(kiri+a))+garis(X(v),Y(0),X(v),Y(f),'stroke="var(--contrast)" stroke-width="2"')+`<circle cx="${X(v)}" cy="${Y(f)}" r="6.5" fill="var(--gold)" stroke="var(--contrast)" stroke-width="2"/>`,`CDF campuran dengan lompatan ${number(a,2)} di nol. Di y = ${number(v,1)} nilainya ${number(f,4)}.`)
  return [g+metrics(['F('+number(v,1)+')',number(f,4)],['P(Y = 0)',number(a,2)]),`Kalau y mendekati nol dari kiri, F mendekati ${100-e}% × ½ = ${number(kiri,3)}. Tepat di nol, F(0) = ${number(kiri+a,3)}, jadi lompatannya ${number(a,2)}. ${v<0?`Di y = ${number(v,1)}, F masih sekitar ${number(kiri-f,3)} di bawah limit itu, dan pembacaan macet belum ikut.`:'Batas y sudah mencakup nol, jadi semua pembacaan macet ikut.'}`]
}])

define('kembar','1.5',0,'kepala-ekor','Jumlah kepala dan jumlah ekor','Pilih hasil lemparan.',[
  [{s:1},'Hasil HHT','X = 2 dan Y = 1. Nilainya berbeda pada hasil ini.','Coba hasil yang semuanya ekor'],
  [{s:7},'Hasil TTT','X = 0 dan Y = 3. Tetap berbeda. Sekarang lihat tabelnya: peluang X dan Y sama di setiap baris.','Kembali ke HHT'],
  [{s:1},'Sebaran sama, nilai tidak','Kedelapan hasil selalu memberi nilai yang berbeda, karena X + Y = 3. Tekan “Atur sendiri” untuk memeriksa hasil lain.']
],()=>{
  const s=['HHH','HHT','HTH','THH','TTH','THT','HTT','TTT']
  return [pick('s','Hasil lemparan',s,1),({s:i})=>{
    const x=[...s[i]].filter(c=>c==='H').length,y=3-x
    return [`<div class="coinrow" style="grid-template-columns:repeat(3,58px);justify-content:center">${[...s[i]].map(c=>`<span class="coin ${c==='H'?'heads':''}" style="display:grid;place-items:center;border:1.5px solid ${c==='H'?'var(--contrast)':'var(--muted)'}">${c}</span>`).join('')}</div>`+hint('H kepala · T ekor')+metrics(['X, jumlah kepala',x],['Y, jumlah ekor',y])+grid(['k','P(X = k)','P(Y = k)'],[0,1,2,3].map(k=>[k,koin3[k]+'/8',koin3[k]+'/8'])),`Pada ${s[i]}, X = ${x} dan Y = ${y}, jadi X ≠ Y. Tabelnya tidak berubah, karena tabel merangkum kedelapan hasil.`]
  }]
})
// §1.6 Massa dan kepadatan
const jalan=(f,X,Y,a,b,n=80)=>seq(n+1,i=>{const t=a+(b-a)*i/n;return X(t).toFixed(1)+' '+Y(f(t)).toFixed(1)}).join('L')
const daerah=(f,X,Y,a,b)=>`<path d="M${X(a)} ${Y(0)}L${jalan(f,X,Y,a,b)}L${X(b)} ${Y(0)}Z" fill="var(--gold)" stroke="var(--contrast)" stroke-width="1.5"/>`
const sumbuX=(X,Y,a,b,tanda,lab)=>garis(X(a),Y(0),X(b),Y(0),'stroke="var(--ink)"')+tanda.map(v=>garis(X(v),Y(0),X(v),Y(0)+5,'stroke="var(--ink)"')+teks(X(v),Y(0)+20,number(v),tengah+' font-size="13"')).join('')+teks((X(a)+X(b))/2,Y(0)+38,lab,tengah+' font-size="13" class="q"')
// L(1) − L(1 − ε) dihitung dengan expm1 agar selang sangat sempit tetap teliti.
const ujung1=e=>Math.exp(-1)*Math.expm1(e)/((1+Math.exp(-1))*(1+Math.exp(e-1)))
define('menyusut','1.6',0,'menyusut','Selang yang menyempit','Atur lebar selang.',[
  [{k:0},'Selang dari 0 sampai 1 °C','Lebarnya 1 °C. Luas berwarna sekitar 0,231, jadi peluangnya sekitar 23,1%.','Persempit menjadi 0,1 °C'],
  [{k:1},'Selang dari 0,9 sampai 1 °C','Lebarnya sepersepuluh. Peluangnya turun menjadi sekitar 2%.','Persempit lagi'],
  [{k:3},'Selang selebar 0,001 °C','Peluangnya sekitar 0,0002. Peluang dibagi lebar mendekati 0,1966, yaitu tinggi kurva di 1.','Lihat titiknya saja'],
  [{k:7},'Tepat 1 °C','Selang yang mana pun masih lebih besar dari satu titik. Batas peluangnya nol, jadi P(X = 1) = 0. Tekan “Atur sendiri” untuk mengatur lebarnya.']
],()=>[range('k','Langkah penyempitan (0: lebar 1 °C, 7: satu titik)',0,7,0),({k})=>{
  const X=skala(-5,5,10,302),Y=skala(0,.26,140,10),nol=k===7,e=nol?0:10**-k,p=nol?0:ujung1(e)
  const g=svg(312,184,(nol?garis(X(1),Y(0),X(1),Y(padatLogistik(1)),'stroke="var(--contrast)" stroke-width="1.5"'):daerah(padatLogistik,X,Y,1-Math.max(e,.02),1))+`<path d="M${jalan(padatLogistik,X,Y,-5,5)}" fill="none" stroke="var(--accent)" stroke-width="3"/>`+sumbuX(X,Y,-5,5,[-4,-2,0,1,2,4],'Selisih termometer, °C'),nol?'Kurva kepadatan dengan satu garis tegak di 1. Garis ideal tidak punya lebar, jadi luasnya nol.':`Kurva kepadatan. Luas di atas selang dari ${number(1-e,6)} sampai 1 adalah ${number(p,9)}.`)
  const baris=[0,1,2,3,4,5,6].map(j=>{const h=10**-j,q=ujung1(h);return [number(h,6)+' °C',number(q,j<3?6:9),number(q/h,5)]})
  return [(nol?hint('Garis tegak menandai titik 1. Garis ideal tidak punya lebar.'):k>1?hint('Selang berwarna digambar lebih lebar dari ukuran sebenarnya agar terlihat.'):hint('Luas berwarna adalah peluangnya'))+g+grid(['Lebar selang','Peluang','Peluang ÷ lebar'],baris.slice(Math.max(0,Math.min(k,6)-2),Math.max(3,Math.min(k,6)+1)),nol?-1:Math.min(k,2))+metrics([nol?'P(X = 1)':'Peluang selang',nol?'0':number(p,k<3?6:9)],['Lebar',nol?'0 °C':number(e,6)+' °C']),
    nol?'Tidak ada lebar, jadi tidak ada luas. Tinggi kurva di 1 tetap sekitar 0,1966 per °C.':`P(${number(1-e,6)} < X ≤ 1) ≈ ${number(p,k<3?6:9)}. Kalau dibagi lebarnya: ${number(p/e,5)} per °C.`.replace('<','&lt;')]
}])

define('massa','1.6',0,'massa','Jumlah batang peluang','Atur p, a, dan b.',[
  [{p:30,a:2,b:4},'Lemparan ke-2 sampai ke-4','Jumlahkan tiga batang: 0,21 + 0,147 + 0,1029 = 0,4599.','Ambil satu batang saja'],
  [{p:30,a:2,b:2},'Tepat lemparan ke-2','Satu batang sudah punya peluang sendiri, 0,21. Ini beda dengan peubah acak kontinu.','Mulai dari lemparan pertama'],
  [{p:30,a:1,b:4},'Paling banyak empat lemparan','Kalau mulai dari 1, jumlahnya sama dengan F(4) = 0,7599. Tekan “Atur sendiri” untuk memilih rentang lain.']
],()=>[range('p','Peluang kepala p',5,95,30,'%',5)+range('a','Mulai dari lemparan a',1,12,2)+range('b','Sampai lemparan b',1,12,4),({p,a,b})=>{
  const t=p/100,r=1-t,f=k=>r**(k-1)*t,ada=a<=b,P=ada?r**(a-1)-r**b:0,Q=ada?(1-r**(a-1))+r**b:1,X=skala(.4,12.6,48,306),m=t,Y=skala(0,m,150,24)
  const g=svg(312,194,[0,.5,1].map(v=>garis(44,Y(m*v),308,Y(m*v),'stroke="var(--line)"')+teks(40,Y(m*v)+5,number(m*v,3),'text-anchor="end" font-size="12"')).join('')+seq(12,i=>{const k=i+1,on=ada&&k>=a&&k<=b;return kotak(X(k)-8,Y(f(k)),16,150-Y(f(k)),`fill="${on?'var(--gold)':'var(--selected)'}" stroke="${on?'var(--contrast)':'var(--accent)'}"`)+teks(X(k),168,k,tengah+` font-size="13"${on?' font-weight="700"':''}`)}).join('')+(ada?garis(X(a)-9,154,X(b)+9,154,'stroke="var(--contrast)" stroke-width="4"'):'')+teks(176,188,'Lemparan saat kepala pertama muncul',tengah+' font-size="13" class="q"'),`Batang peluang untuk lemparan 1 sampai 12. ${ada?`Yang dijumlahkan ${a} sampai ${b}, hasilnya ${lisan(P,Q)}.`:'Tidak ada batang yang dijumlahkan.'}`)
  return [g+metrics([`P(${a} ≤ X ≤ ${b})`,esc(peluang(P,Q))],['Batang yang dijumlahkan',ada?b-a+1:0]),ada?`${a>1?`F(${b}) − F(${a-1})`:`F(${b})`} ${kira(P,Q)}. Batang sesudah 12 tidak digambar. Peluang kepala pertama muncul setelah lemparan ke-12 ${kira(r**12)}.`:`Batas awal ${a} lebih besar dari batas akhir ${b}. Tidak ada lemparan yang memenuhi keduanya, jadi peluangnya 0.`]
}])

define('luas','1.6',0,'luas','Luas di bawah kurva logistik','Atur kedua batas.',[
  [{a:-1,b:1},'Meleset kurang dari 1 °C, dua arah','Selisihnya bacaan dikurangi suhu sebenarnya. Dari −1 sampai 1, bacaan yang terlalu rendah dan yang terlalu tinggi sama-sama dihitung. Luasnya sekitar 0,462117, atau 46,2%.','Ambil yang terlalu tinggi'],
  [{a:0,b:1},'Terlalu tinggi, kurang dari 1 °C','Sekarang hanya selisih positif, dari 0 sampai 1. Kurvanya simetris, jadi luasnya setengah dari tadi: sekitar 0,231059, atau 23,1%.','Geser selang yang sama lebar'],
  [{a:3,b:4},'Lebarnya sama, kurvanya lebih rendah','Selang dari 3 sampai 4 juga selebar 1 °C, tetapi peluangnya hanya sekitar 0,029.','Rapatkan kedua batas'],
  [{a:1,b:1},'Kedua batas di titik yang sama','Lebarnya nol, jadi luasnya nol. Tekan “Atur sendiri” untuk memilih batas lain.']
],()=>[range('a','Batas pertama, °C',-5,5,-1,'',.1)+range('b','Batas kedua, °C',-5,5,1,'',.1),({a,b})=>{
  const u=Math.min(a,b),v=Math.max(a,b),z=t=>Math.abs(t)<1e-9?0:t,P=logistik(v)-logistik(u),X=skala(-5,5,40,304),Y=skala(0,.26,140,10),n=t=>number(z(t),1)
  const g=svg(312,184,[0,.1,.2].map(h=>garis(36,Y(h),304,Y(h),'stroke="var(--line)"')+teks(32,Y(h)+5,number(h,1),'text-anchor="end" font-size="13"')).join('')+(v>u?daerah(padatLogistik,X,Y,u,v):garis(X(u),Y(0),X(u),Y(padatLogistik(u)),'stroke="var(--contrast)" stroke-width="2"'))+`<path d="M${jalan(padatLogistik,X,Y,-5,5)}" fill="none" stroke="var(--accent)" stroke-width="3"/>`+sumbuX(X,Y,-5,5,[-4,-2,0,2,4],'Bacaan dikurangi suhu sebenarnya, °C'),`Kurva kepadatan logistik untuk bacaan dikurangi suhu sebenarnya. Luas dari ${n(u)} sampai ${n(v)} adalah ${number(P,6)}.`)
  return [hint('Sumbu tegak: kepadatan per °C')+g+metrics(['Peluang',number(P,6)],['Dalam persen',pct(P)]),`F(${n(v)}) − F(${n(u)}) ≈ ${number(logistik(v),6)} − ${number(logistik(u),6)}. ${v===u?'Selang tanpa lebar berpeluang 0.':z(u)>=0?'Selang ini ada di sisi bacaan yang terlalu tinggi.':z(v)<=0?'Selang ini ada di sisi bacaan yang terlalu rendah.':'Selang ini memuat bacaan yang terlalu rendah dan yang terlalu tinggi.'} ${v===u?'':a>b?'Batasnya ditukar supaya yang kecil ada di kiri.':'Kurva masih berlanjut di kiri −5 dan di kanan 5.'}`]
}])

define('normalkan','1.6',0,'normalkan','Luas yang dijadikan 1','Pilih kurva.',[
  [{h:0,M:2},'Segitiga seluas 2','h(x) = x di antara 0 dan 2. Luasnya 2 × 2 / 2 = 2. Bagi semua tingginya dengan 2, dan luasnya menjadi 1.','Coba ekor yang panjang'],
  [{h:1,M:10},'Ekor panjang, luas terbatas','Luas h(x) = 1/x² dari 1 sampai M adalah 1 − 1/M. Selalu bertambah, tetapi mendekati 1. Jadi kurva ini sudah menjadi kepadatan.','Coba ekor yang lebih tebal'],
  [{h:2,M:10},'Luasnya tumbuh tanpa batas','Pada h(x) = 1/x, luas sampai 10 sekitar 2,3 dan sampai 100 sekitar 4,6. Luasnya bisa melewati angka berapa pun. Tidak ada K yang bisa dipakai.','Coba satu titik saja'],
  [{h:3,M:10},'Satu titik tidak punya luas','h hanya positif di x = 1. Luasnya 0, jadi pembaginya nol. Tekan “Atur sendiri” untuk mencoba semuanya lagi.']
],()=>[choose('h','Kurva h',[[0,'x di antara 0 dan 2'],[1,'1/x² mulai dari 1'],[2,'1/x mulai dari 1'],[3,'Hanya di titik 1']],0)+range('M','Batas kanan M',0,10,2,'',.5),({h,M})=>{
  const F=[t=>t>0&&t<2?t:0,t=>t>=1?1/t**2:0,t=>t>=1?1/t:0,()=>0][h],L=m=>[Math.min(m,2)**2/2,m>1?1-1/m:0,m>1?Math.log(m):0,0][h],awal=h?1:0,akhir=h?10:2,X=skala(0,10,30,304),Y=skala(0,2.1,140,8),K=['2','1','tak berhingga','0'][h]
  const s=Math.min(M,akhir),g=svg(312,184,[0,1,2].map(v=>garis(26,Y(v),304,Y(v),'stroke="var(--line)"')+teks(21,Y(v)+5,v,'text-anchor="end" font-size="13"')).join('')+(h<3&&s>awal?`<path d="M${X(awal)} ${Y(0)}L${jalan(t=>h===0?t:h===1?1/t**2:1/t,X,Y,awal,s)}L${X(s)} ${Y(0)}Z" fill="var(--gold)"/>`:'')+(h<3?`<path d="M${jalan(t=>h===0?t:h===1?1/t**2:1/t,X,Y,awal,akhir)}" fill="none" stroke="var(--accent)" stroke-width="3"/>`:titik(X(1),Y(1)))+garis(X(M),Y(0),X(M),8,'stroke="var(--contrast)" stroke-width="1.5" stroke-dasharray="5 4"')+sumbuX(X,Y,0,10,[0,2,4,6,8,10],'x'),`Kurva ${['h(x) = x di antara 0 dan 2','h(x) = 1/x kuadrat mulai dari 1','h(x) = 1/x mulai dari 1','h yang hanya positif di titik 1'][h]}. Luas sampai ${number(M,1)} adalah ${number(L(M),4)}.`)
  return [g+grid(['Batas kanan M','Luas sampai M'],[10,100,1000].map(m=>[number(m),number(L(m),4)]))+metrics([`Luas sampai ${number(M,1)}`,number(L(M),4)],['Luas seluruhnya K',K]),
    ['K = 2, jadi f(x) = x/2 di antara 0 dan 2. Di luar itu f(x) = 0.',M<=1?'Kurva baru mulai di x = 1, jadi luas sampai M ≤ 1 adalah 0. Geser M ke kanan.':`Luas dari 1 sampai M adalah 1 − 1/M, di sini ${number(1-1/M,4)}. Limitnya 1, jadi K = 1 dan f(x) = 1/x² untuk x ≥ 1.`,M<=1?'Kurva baru mulai di x = 1, jadi luas sampai M ≤ 1 adalah 0. Geser M ke kanan.':`Luas dari 1 sampai M adalah ln M, di sini ${number(Math.log(M),4)}. Nilainya tumbuh tanpa batas, jadi kurva ini tidak bisa dijadikan kepadatan.`,'K = 0, jadi h(x)/K tidak terdefinisi. Sebagai PMF, satu titik dengan nilai 1 justru sah.'][h]]
}])
// §1.8 Inklusi-eksklusi dan batas bertahap
const tahap=(r,m)=>sum(seq(m,i=>(-1)**i*(i+1>r?0:pilih(r,i+1))))
const tanda=x=>number(x).replace('-','−')
define('klub','1.8',0,'klub','Empat klub','Atur jumlah siswa dan tahap.',[
  [{m:1},'Jumlahkan semua daftar','Siswa yang ikut dua klub terhitung 2 kali, yang ikut tiga klub 3 kali. Jumlahnya 26.','Kurangi semua pasangan'],
  [{m:2},'Kurangi irisan dua-dua','Yang ikut dua klub sudah tepat 1. Yang ikut tiga klub menjadi 0, dan yang ikut empat klub menjadi −2. Kita mengurangi terlalu banyak.','Tambahkan kelompok tiga klub'],
  [{m:3},'Tambah irisan tiga-tiga','Yang ikut tiga klub sudah tepat 1. Yang ikut empat klub sekarang terhitung 2 kali.','Kurangi kelompok empat klub'],
  [{m:4},'Kurangi irisan empat klub','Semua anggota klub terhitung tepat satu kali. Jumlahnya 15. Tekan “Atur sendiri” untuk membuat kelasmu sendiri.']
],()=>[range('m','Hitung sampai tahap',1,4,1)+range('n0','Siswa tanpa klub',0,10,5)+range('n1','Ikut satu klub',0,10,8)+range('n2','Ikut dua klub',0,10,4)+range('n3','Ikut tiga klub',0,10,2)+range('n4','Ikut empat klub',0,10,1),({m,n0,n1,n2,n3,n4})=>{
  const n=[n0,n1,n2,n3,n4],N=sum(n),P=[1,2,3,4].map(k=>sum(n.map((c,r)=>c*(k>r?0:pilih(r,k))))),ikut=N-n0,total=sum(P.slice(0,m).map((v,i)=>(-1)**i*v))
  const isi=n.map((c,r)=>seq(c,()=>{const t=tahap(r,m);return `<span class="${r&&t===1?'ya':r?'emas':''}">${tanda(t)}</span>`}).join('')).join('')
  const ket=N?`<div class="petak" role="img" aria-label="${N} siswa. ${n.map((c,r)=>c?`${c} siswa dengan ${r} klub terhitung ${tahap(r,m)} kali`:'').filter(Boolean).join('. ')}." style="grid-template-columns:repeat(10,1fr)">${isi}</div>`:hint('Belum ada siswa.')
  return [ket+kunci([['Terhitung tepat 1','var(--accent)'],['Belum tepat','var(--sand)'],['0 · tanpa klub','var(--soft)']])+grid(['Tahap','Perubahan','Jumlah'],P.map((v,i)=>[i+1,(i%2?'− ':'+ ')+v,i<m?tanda(sum(P.slice(0,i+1).map((u,j)=>(-1)**j*u))):'…']),m-1)+metrics(['Jumlah di tahap '+m,tanda(total)],['Siswa yang ikut klub',ikut]),
    N?`${total===ikut?'Jumlahnya sudah tepat.':m%2?`Tahap ganjil: ${tanda(total)} adalah batas atas untuk ${ikut}.`:`Tahap genap: ${tanda(total)} adalah batas bawah untuk ${ikut}.`} Kalau satu siswa dipilih acak, peluangnya ikut klub ${ikut}/${N}.`:'Kelasnya kosong, jadi tidak ada siswa yang bisa dipilih dan peluangnya tidak terdefinisi.']
}])

define('galat','1.8',0,'semua-ikut','Semua orang ikut semua klub','Atur jumlah klub.',[
  [{n:3},'Tiga klub','Hasilnya 3, lalu 0, lalu 1. Setiap tahap lebih dekat ke jawaban 1.','Tambah menjadi empat klub'],
  [{n:4},'Empat klub','P₁ = 4 dan P₂ = 6, jadi P tidak selalu mengecil. Hasil tahap 2 adalah −2.','Tambah menjadi lima'],
  [{n:5},'Lima klub','Batas atas di tahap 1 dan tahap 3 sama-sama 5. Dua tahap tambahan tidak menolong.','Tambah menjadi enam'],
  [{n:6},'Enam klub','Batas atasnya memburuk dari 6 menjadi 11, baru membaik di tahap 5. Arah batasnya tetap benar. Tekan “Atur sendiri” untuk mencoba jumlah lain.']
],()=>[range('n','Jumlah klub n',1,8,3),({n})=>{
  const s=seq(n,i=>tahap(n,i+1)),lo=Math.min(0,...s),hi=Math.max(...s,1),X=skala(.5,n+.5,40,304),Y=skala(lo,hi,160,24),w=Math.min(30,190/n)
  const g=svg(312,210,s.map((v,i)=>{const atas=v>0;return kotak(X(i+1)-w/2,Math.min(Y(v),Y(0)),w,Math.max(1.5,Math.abs(Y(v)-Y(0))),`fill="${i%2?'var(--sand)':'var(--plot)'}" stroke="${i%2?'var(--contrast)':'var(--accent)'}"`)+teks(X(i+1),atas?Y(v)-6:Y(v)+16,tanda(v),tengah+' font-size="13" font-weight="650"')+teks(X(i+1),200,i+1,tengah+' font-size="13"')}).join('')+garis(36,Y(0),306,Y(0),'stroke="var(--ink)"')+garis(36,Y(1),306,Y(1),'stroke="var(--contrast)" stroke-width="2" stroke-dasharray="6 4"')+teks(32,Y(0)+5,'0','text-anchor="end" font-size="13"')+(Math.abs(Y(1)-Y(0))>13?teks(32,Y(1)+5,'1','text-anchor="end" font-size="13" class="k"'):''),`Hasil tiap tahap untuk ${n} klub: ${s.join(', ')}. Jawaban yang benar 1.`)
  const ganjil=s.filter((_,i)=>i%2===0)
  return [hint('Angka di bawah: tahap. Garis putus-putus: jawaban yang benar, 1.')+g+kunci([['Tahap ganjil, batas atas','var(--plot)'],['Tahap genap, batas bawah','var(--sand)']])+metrics([n===1?'P₁':'P₁ sampai P'+[...String(n)].map(d=>'₀₁₂₃₄₅₆₇₈₉'[d]).join(''),seq(n,i=>pilih(n,i+1)).join(', ')],['Batas atas terkecil dari tahap ganjil',Math.min(...ganjil)]),
    `Hasil tiap tahap: ${s.map(tanda).join(', ')}. ${ganjil.some((v,i)=>i&&v>ganjil[i-1])?'Ada batas atas yang lebih jauh daripada batas atas sebelumnya.':ganjil.some((v,i)=>i&&v===ganjil[i-1]&&v!==1)?'Ada batas atas yang tidak membaik.':'Batas atasnya tidak pernah memburuk.'}`]
}])

define('runtun','1.8',0,'runtun','Lima kepala berturut-turut','Atur jumlah lemparan.',[
  [{n:20,m:1},'Tahap 1, batas atas','Runtun mulai di lemparan pertama, atau sesudah ekor. Jadi HHHHHH hanya punya satu permulaan. Mulai di posisi 1 perlu 5 kepala, peluangnya 1/32. Mulai di satu dari 15 posisi berikutnya perlu ekor lalu 5 kepala, masing-masing 1/64. Jumlahnya 1/32 + 15/64 = 0,265625.','Kurangi dua runtun sekaligus'],
  [{n:20,m:2},'Tahap 2, batas bawah','Kurangi 0,015869. Hasilnya 0,249756, sudah sangat dekat.','Tambah tahap 3'],
  [{n:20,m:3},'Tahap 3, tepat','Dalam 20 lemparan paling banyak ada tiga runtun yang terpisah. Jadi hasilnya sudah tepat. Tekan “Atur sendiri” untuk mengubah jumlah lemparan.']
],()=>{
  const acak=undian(1988);let d=''
  // Jumlah cara memilih k awal runtun berjarak paling sedikit 6, dengan awal terakhir di n − 4.
  const c=(a,k)=>a>=k&&k>=0?pilih(a,k):0
  const Pk=(n,k)=>(k===1?1/32:n-10>0?c(n-10-5*(k-2),k-1)/32/64**(k-1):0)+(n>5?c(n-5-5*(k-1),k)/64**k:0)
  const tepat=n=>{let s=[1,0,0,0,0],h=0;for(let i=0;i<n;i++){h+=s[4]/2;s=[sum(s)/2,s[0]/2,s[1]/2,s[2]/2,s[3]/2]}return h}
  return [range('n','Jumlah lemparan n',5,60,20)+choose('m','Hitung sampai tahap',[[1,'1'],[2,'2'],[3,'3']],1)+button('lempar','Lempar sekali, n koin'),({n,m},act)=>{
    if(act==='lempar'||d&&d.length!==n)d=act==='lempar'?seq(n,()=>acak()<.5?'H':'T').join(''):''
    const P=[1,2,3].map(k=>Pk(n,k)),h=[P[0],P[0]-P[1],P[0]-P[1]+P[2]],e=tepat(n),hi=Math.max(...h,e)*1.18,X=skala(0,hi,0,196)
    const g=svg(312,150,[...h.map((v,i)=>['Tahap '+(i+1),v,i%2?'var(--sand)':'var(--plot)',i<m]),['Tepat',e,'var(--gold)',true]].map(([t,v,w,on],i)=>{const y=6+36*i;return teks(0,y+18,t,'font-size="14"'+(on?'':' class="q"'))+(on?kotak(62,y,Math.max(1,X(v)),26,`fill="${w}" stroke="var(--contrast)"`)+teks(68+X(v),y+18,number(v,4),'font-size="13" font-weight="650"'):teks(68,y+18,'belum dihitung','font-size="13" class="q"'))}).join(''),`Hasil tahap 1 sampai ${m} untuk ${n} lemparan dibandingkan dengan peluang tepat ${number(e,6)}.`)
    const l=d.match(/H{5,}/g)||[],s=d?`<div class="graph-note" style="overflow-wrap:anywhere;font-family:var(--mono)">${d.replace(/H{5,}/g,x=>'<b style="background:var(--sand);color:var(--contrast)">'+x+'</b>')}</div>`:''
    return [g+s+metrics(['Hasil tahap '+m,number(h[m-1],6)],['Peluang tepat',number(e,6)]),`P₁ = 1/32${n>5?` + ${n-5}/64`:''} = ${number(P[0],6)}. Posisi 1 perlu 5 kepala${n>5?`. ${n>6?`Tiap posisi dari 2 sampai ${n-4}`:'Posisi 2'} perlu ekor lalu 5 kepala`:''}. P₂ = ${number(P[1],6)}, P₃ = ${number(P[2],6)}. ${Math.abs(h[m-1]-e)<1e-12?'Hasil tahap ini sudah tepat.':(m%2?'Tahap ganjil memberi batas atas.':'Tahap genap memberi batas bawah.')+(number(h[m-1],6)===number(e,6)?' Kedua angka terlihat sama karena pembulatan. Selisihnya kurang dari 0,000001, tetapi tidak nol.':'')}${d?l.length?` Di lemparan ini ada ${l.length} runtun lima kepala atau lebih.`:' Di lemparan ini tidak ada lima kepala berturut-turut.':''}`]
  }]
})
init()
