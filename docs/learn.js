// Shared numeric helpers for the interactive lessons.
const $=(s,node=document)=>node.querySelector(s)
const $$=(s,node=document)=>[...node.querySelectorAll(s)]
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
const sum=a=>a.reduce((s,x)=>s+x,0)
const number=(x,d=5)=>x.toLocaleString('id-ID',{maximumFractionDigits:d}).replace('-','−')
function pct(p,d=2){
  if(!Number.isFinite(p)||p< -1e-12||p>1+1e-12)throw RangeError('Invalid probability '+p)
  const t=100*Math.min(1,Math.max(0,p))
  if(t>0&&t<0.5*10**-d)return '&lt;'+number(10**-d,d)+'%'
  if(t<100&&t>100-0.5*10**-d)return '&gt;'+number(100-10**-d,d)+'%'
  return number(t,d)+'%'
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const randomInt=n=>Math.floor(Math.random()*n)
const labs=Object.create(null),walkthroughs=Object.create(null),activities=[]
function define(key,section,after,link,title,manual,steps,factory){
  if(labs[key])throw Error(key)
  activities.push({key,section,after,link,title,manual})
  walkthroughs[key]=steps
  labs[key]=root=>setup(root,...factory())
}
const hint=s=>'<div class="graph-note">'+s+'</div>'
const svg=(w,h,s,label)=>`<svg class="figure" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`
// The recap checklist stays separate from the page completion tracker.
labs.mastery=root=>{
  const boxes=$$('input[type=checkbox]',root)
  const count=()=>{$('p',root).textContent=boxes.filter(b=>b.checked).length+' dari '+boxes.length+' konsep dikuasai'}
  for(const box of boxes){
    box.checked=read('skill.'+box.name)==='1'
    box.onchange=()=>{save('skill.'+box.name,box.checked?'1':'0');count()}
  }
  count()
}
function range(key,label,min,max,val,unit='',step=1){
  return `<label class="slider"><span>${label} <output data-unit="${unit}">${val}${unit}</output></span><input name="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${val}" aria-label="${label}"></label>`
}
function choose(key,label,options,val){
  return `<fieldset><legend>${label}</legend><div class="select">${options.map(([x,txt])=>`<label><input type="radio" name="${key}" value="${x}" ${x===val?'checked':''}><span>${txt}</span></label>`).join('')}</div></fieldset>`
}
const button=(action,t,kind='go')=>`<button type="button" class="${kind}" data-act="${action}">${t}</button>`
const metric=(title,val,more='')=>`<div class="metric"><span>${title}</span><strong>${val}</strong>${more?`<small>${more}</small>`:''}</div>`
const metrics=(...items)=>`<div class="metrics">${items.map(item=>metric(...item)).join('')}</div>`
const meter=(label,p,alt=false)=>`<div class="meter"><span>${label}</span><b>${pct(p)}</b><div><i class="${alt?'clay':''}" style="width:${Math.min(100,100*p)}%"></i></div></div>`
const python=(text)=>`<details class="source"><summary>Lihat kode Python</summary><pre><code>${esc(text)}</code></pre></details>`
function setup(root,controls,draw) {
  const steps=typeof walkthroughs==='undefined'?null:walkthroughs[root.dataset.lab]
  const key=root.dataset.lab
  root.innerHTML=`<form autocomplete="off" onsubmit="return false" class="inputs">${controls}</form><div class="out"><div class="view"></div><div class="insight" role="status"></div></div>`
  const view=$('.view',root), insight=$('.insight',root),inputs=$('.inputs',root)
  let step=0,guide,tip,lead,next,count,free,peek,lastNote
  const guided=()=>root.classList.contains('guided')
  function refreshPeek(){
    if(!peek||guided())return
    const metrics=$$('.metric',view).map(m=>$('span',m).textContent+' = '+$('strong',m).textContent)
    const bars=$$('.meter',view).map(m=>$('span',m).textContent+' = '+$('b',m).textContent)
    const msg=metrics.length?metrics.slice(0,2).join(' · '):bars.join(' · ')
    peek.textContent=msg
  }
  function update(action='',target=null){
    const values={}
    for(const el of $$('input,select',inputs)){
      if(el.type==='radio'&&!el.checked)continue
      values[el.name]=el.type==='text'?el.value:Number(el.value)
      if(el.type==='range'){
        const out=$('output',el.parentElement)
        out.textContent=number(+el.value)+out.dataset.unit
      }
    }
    const open=$('details[open]',view)
    const [display,note]=draw(values,action,target)
    view.innerHTML=display
    if(open&&$('details',view))$('details',view).open=true
    lastNote=note
    insight.innerHTML=guided()&&steps[step][4]||note
    refreshPeek()
    if(action&&target&&!target.isConnected){
      const replacement=$$('button',view).find(b=>b.dataset.act===action)
      if(replacement)replacement.focus({preventScroll:true})
    }
  }
  function showExample(){
    const [params,title,clue,label]=steps[step]
    root.classList.remove('explored')

    for(const input of $$('input',inputs)){
      if(!Object.hasOwn(params,input.name))continue
      const setting=String(params[input.name])
      if(input.type==='radio')input.checked=input.value===setting
      else input.value=setting
    }
    count.textContent=`Contoh · ${step+1} dari ${steps.length}`
    lead.textContent=title
    tip.textContent=clue
    next.textContent=step===steps.length-1?'Atur sendiri →':label+' →'
    free.textContent=step===steps.length-1?'↻ Ulangi contoh':'Atur sendiri'
    update(params.act||'')
  }
  function reset(){
    const fresh=root.cloneNode(false)
    fresh.className='workspace'
    root.replaceWith(fresh)
    labs[key](fresh)
    $('.advance',fresh)?.focus({preventScroll:true})
    align(fresh)
  }
  function align(el){
    if(el.getBoundingClientRect().top < -8) el.scrollIntoView({block:'start',behavior:'instant'})
  }
  function unlock(){
    root.classList.remove('guided')
    if(steps[step][0].resetOnFree)update()
    insight.innerHTML=lastNote
    refreshPeek()
    $('input:not(:disabled):not([type=radio]), input:checked, button:not(.restart):not(:disabled)',inputs)?.focus({preventScroll:true})
    align(root)
  }
  root.addEventListener('input',e=>update('',e.target))
  root.addEventListener('click',e=>{
    const b=e.target.closest('[data-act]')
    if(!b||b.disabled)return
    update(b.dataset.act,b)
    // Inspecting a point, tile or card does not end a worked example.
    if(guided()){
      insight.innerHTML=lastNote
      root.classList.add('explored')
    }
  })
  if(!steps){update();return}
  root.classList.add('guided','hasExample')
  guide=document.createElement('div')
  guide.className='walkthrough'
  guide.innerHTML='<div aria-live="polite" aria-atomic="true"><span class="exampleNo"></span><h3></h3><p></p></div><div class="walkActions"><button type="button" class="advance go"></button><button type="button" class="manual"></button></div>'
  // Reserve the tallest explanation in this example at the current screen width.
  // Layout-only placeholders are hidden from reading and keyboard navigation.
  const messages=guide.firstElementChild
  messages.classList.add('sampleText')
  for(const [,heading,tipText] of steps){
    const spacer=document.createElement('div')
    spacer.className='reserveText'
    spacer.setAttribute('aria-hidden','true')
    spacer.dataset.heading=heading
    spacer.dataset.tip=tipText
    messages.append(spacer)
  }
  root.prepend(guide)
  count=$('.exampleNo',guide)
  lead=$('h3',guide)
  tip=$('p',guide)
  next=$('.advance',guide)
  free=$('.manual',guide)
  const resetBtn=document.createElement('button')
  resetBtn.type='button'
  resetBtn.className='restart'
  resetBtn.textContent='↻ Ulangi contoh'
  resetBtn.onclick=reset
  inputs.append(resetBtn)
  if($('input[type=range]',inputs)){
    peek=document.createElement('div')
    peek.className='peek'
    peek.setAttribute('aria-hidden','true')
    inputs.prepend(peek)
  }
  next.onclick=()=>{
    if(step===steps.length-1)return unlock()
    step++
    showExample()
    align(root)
  }
  free.onclick=()=>step===steps.length-1?reset():unlock()
  showExample()
}

// Small shared patterns for two-way tables, probability ratios and visual comparisons.
const pick=(key,label,names,idx=0)=>choose(key,label,names.map((text,i)=>[i,text]),idx)
const grid=(headers,rows,active=-1)=>`<div class="tab"><table><thead><tr>${headers.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r,i)=>`<tr class="${i===active?'marked':''}"><th scope="row">${r[0]}</th>${r.slice(1).map(c=>'<td>'+c+'</td>').join('')}</tr>`).join('')}</tbody></table></div>`
const chapterNo=String(typeof document==='undefined'?0:document.body.dataset.chapter).padStart(2,'0')
const keyPrefix='textbook.'+document.body.dataset.book+'.c'+chapterNo+'.v1.'
const memory={}
function read(k){
  try{return localStorage.getItem(keyPrefix+k)??memory[k]}catch{return memory[k]}
}
function save(k,v){
  memory[k]=v
  try{localStorage.setItem(keyPrefix+k,v)}catch{}
}
function progress(){
  const entries=$$('[data-progress]')
  const done=entries.filter(a=>read('done.'+a.dataset.progress)==='1')
  entries.forEach(a=>{
    $('i',a).textContent=done.includes(a)?'✓':''
    if(done.includes(a))$('i',a).setAttribute('aria-label','Selesai')
    else $('i',a).removeAttribute('aria-label')
  })
  $$('progress').forEach(p=>p.value=done.length)
  $$('.progressText').forEach(p=>p.textContent=done.length+' dari '+entries.length+' halaman selesai')
  const resume=$('#resume')
  if(resume){
    const next=entries.find(a=>!done.includes(a))
    resume.href=next?.href||resume.dataset.review||entries[0]?.href||'#daftar'
    resume.innerHTML=(!done.length?'Mulai belajar':next?'Lanjut ke §'+next.dataset.progress:(resume.dataset.review?'Ulangi rangkuman':'Ulangi pelajaran'))+' <span>→</span>'
  }
  const end=$('#finish')
  if(end){
    const id='done.'+document.body.dataset.section
    const finished=read(id)==='1'
    end.textContent=finished?'✓ Selesai · Batalkan':'Tandai selesai'
    end.setAttribute('aria-pressed',finished)
    end.onclick=()=>{save(id,finished?'0':'1');progress()}
  }
}
function connectQuiz(question){
  const answers=$$('.options button',question)
  const feedback=$('p',question), key=Number(question.dataset.answer)
  const hint=document.createElement('p')
  hint.className='nudge'
  hint.hidden=true
  hint.setAttribute('role','status')
  const reveal=document.createElement('button')
  reveal.className='moreAnswer'
  reveal.textContent='Lihat pembahasan'
  reveal.hidden=true
  question.append(hint,reveal)
  const wrong=new Set()
  function show(right){
    reveal.hidden=hint.hidden=true
    feedback.hidden=false
    $('b',feedback).textContent=right?'Tepat.':'Jawaban '+ 'ABC'[key]+'.'
  }
  reveal.onclick=()=>show(false)
  answers.forEach((b,i)=>b.onclick=()=>{
    answers.forEach(option=>option.setAttribute('aria-pressed',option===b))
    const right=i===key
    if(!right)wrong.add(i)
    question.classList.toggle('miss',!right)
    if(right||wrong.size>=2)return show(right)
    feedback.hidden=true
    hint.textContent='Petunjuk · '+question.dataset.hint
    hint.hidden=reveal.hidden=false
  })
}

function init(){
  const chapters=$('#chapters')
  if(chapters){
    const media=matchMedia('(max-width: 920px)')
    chapters.open=!media.matches
    media.addEventListener('change',()=>chapters.open=!media.matches)
  }
  for(const question of $$('.question'))connectQuiz(question)
  progress()
  window.addEventListener('pageshow',progress)
  window.addEventListener('storage',progress)
  for(const el of $$('[data-lab]'))labs[el.dataset.lab](el)
}
