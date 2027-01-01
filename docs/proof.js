// Two explanations for every formula. Story Proof is on the left and always comes first, Rigorous Proof is on the right.
// Each formula keeps its own state. The markup already holds both, this file only adds the tabs and the movement.
(()=>{
'use strict'
const calm=matchMedia('(prefers-reduced-motion: reduce)')
const names=['Story Proof','Rigorous Proof']
// The first part is always shown. Then the gesture on touch screens, or the place of the other tab with a mouse.
const hints=[['Kenapa rumus ini masuk akal?','Geser ke kiri untuk melihat langkahnya.','Langkahnya ada di tab kanan.'],['Ini syarat dan langkahnya.','Geser ke kanan untuk kembali ke cerita.','Ceritanya ada di tab kiri.']]
const make=(tag,attrs,text)=>{
  const e=document.createElement(tag)
  for(const k in attrs)e.setAttribute(k,attrs[k])
  if(text)e.textContent=text
  return e
}
const setup=box=>{
  const details=box.closest('details'),view=box.querySelector('.proofView'),track=box.querySelector('.proofTrack')
  const panels=['story','rigorous'].map(n=>track.querySelector(`[data-proof="${n}"]`))
  const bar=make('div',{class:'proofTabs',role:'tablist','aria-label':'Dua penjelasan rumus ini'})
  const tabs=panels.map((p,i)=>{
    const t=make('button',{type:'button',role:'tab',id:p.id+'-tab','aria-controls':p.id},names[i])
    p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby',t.id);p.setAttribute('tabindex','0')
    t.addEventListener('click',()=>go(i))
    bar.append(t)
    return t
  })
  const hint=make('p',{class:'proofHint'}),lines=hints.map(h=>{
    const l=make('span',{},h[0]+' ')
    l.append(make('span',{class:'byTouch'},h[1]),make('span',{class:'byMouse'},h[2]))
    return l
  })
  hint.append(...lines)
  let at=-1,stop=null
  const mark=()=>{
    tabs.forEach((t,i)=>{t.setAttribute('aria-selected',String(i===at));t.tabIndex=i===at?0:-1})
    lines.forEach((l,i)=>l.classList.toggle('on',i===at))
  }
  const go=(i,smooth=true)=>{
    if(stop)stop()
    if(i===at)return
    const from=panels[at],to=panels[i],inside=from&&from.contains(document.activeElement),tall=view.offsetHeight
    at=i
    mark()
    if(inside)tabs[i].focus({preventScroll:true})
    // Only the active side can be reached while both are on screen during the movement.
    panels.forEach((p,j)=>j===i?p.removeAttribute('inert'):p.setAttribute('inert',''))
    to.hidden=false
    const end=()=>{
      stop=null
      panels.forEach((p,j)=>{p.hidden=j!==at})
      box.classList.remove('sliding')
    }
    // Start the other side at its first line if the reader had scrolled past the tabs.
    const back=()=>{if(smooth&&details.open&&bar.getBoundingClientRect().top<0)bar.scrollIntoView({block:'start',behavior:'instant'})}
    if(!from||!smooth||!details.open||calm.matches||!view.animate){end();back();return}
    box.classList.add('sliding')
    const how={duration:300,easing:'cubic-bezier(.3,.65,.25,1)',fill:'both'},x=j=>`translateX(${-50*j}%)`
    const moves=[track.animate([{transform:x(1-i)},{transform:x(i)}],how),view.animate([{height:tall+'px'},{height:to.offsetHeight+'px'}],how)]
    stop=()=>{end();moves.forEach(m=>m.cancel())}
    moves[0].onfinish=()=>stop&&stop()
    back()
  }
  bar.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return
    const i={ArrowLeft:0,Home:0,ArrowRight:1,End:1}[e.key]
    if(i===undefined)return
    e.preventDefault()
    go(i);tabs[i].focus({preventScroll:true})
  })
  // A short sideways swipe changes the side. Wide formulas, text selection, vertical scrolling and the
  // browser's own gesture at the screen edge are left alone.
  let start=null
  view.addEventListener('touchstart',e=>{
    start=null
    if(e.touches.length!==1)return
    const t=e.touches[0]
    if(t.clientX<20||t.clientX>innerWidth-20)return
    for(let n=e.target;n&&n!==view;n=n.parentElement)if(n.scrollWidth>n.clientWidth+1&&/auto|scroll/.test(getComputedStyle(n).overflowX))return
    start={x:t.clientX,y:t.clientY,time:e.timeStamp}
  },{passive:true})
  view.addEventListener('touchcancel',()=>{start=null},{passive:true})
  view.addEventListener('touchend',e=>{
    if(!start||e.touches.length)return
    const t=e.changedTouches[0],dx=t.clientX-start.x,dy=t.clientY-start.y,slow=e.timeStamp-start.time>900,picked=getSelection()
    start=null
    if(slow||Math.abs(dx)<45||Math.abs(dx)<1.8*Math.abs(dy)||picked&&!picked.isCollapsed&&view.contains(picked.anchorNode))return
    go(dx<0?1:0)
  },{passive:true})
  details.addEventListener('toggle',()=>go(0,false))
  box.prepend(bar,hint)
  box.classList.add('ready')
  go(0,false)
}
document.querySelectorAll('.proofs').forEach(setup)
})()
