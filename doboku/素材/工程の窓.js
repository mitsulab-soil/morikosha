;(()=>{
 const q=s=>document.querySelector(s),host=q('#look')||q('#shot'),nav=q('#steps')||q('#stageSteps')
 if(!host||!nav)return
 const node=(tag,c,str='')=>{const e=document.createElement(tag);e.className=c;e.textContent=str;return e}
 const section=host.closest('section')
 section.classList.add('openStage')
 const bar=node('div','stageBar'),select=node('select','stagePicker')
 select.setAttribute('aria-label','場面を選ぶ')
 bar.append(select);nav.before(bar)
 const buttons=()=>[...nav.querySelectorAll('button')]
 let signature
 const sync=()=>{
  const list=buttons(),lines=list.map((b,i)=>{
   const name=b.cloneNode(true)
   name.querySelectorAll('small,span').forEach(s=>s.remove())
   const title=(name.textContent.trim()||b.textContent).replace(/^0?\d+\s*[.．｜]?\s*/,'')
   return String(i+1).padStart(2,'0')+' / '+list.length+'　'+title
  })
  const key=lines.join('|')
  if(key!==signature){
   signature=key;select.replaceChildren(...lines.map((t,i)=>new Option(t,String(i))))
  }
  const i=list.findIndex(b=>b.getAttribute('aria-pressed')==='true'||b.hasAttribute('aria-current')&&b.getAttribute('aria-current')!=='false')
  if(i>=0)select.selectedIndex=i
  nav.hidden=!!lines.length
 }
 select.onchange=()=>buttons()[select.selectedIndex]?.click()
 new MutationObserver(sync).observe(nav,{attributes:true,attributeFilter:['aria-pressed','aria-current'],childList:true,subtree:true})
 sync()
 const width=()=>document.documentElement.style.setProperty('--scene-width',document.documentElement.clientWidth+'px')
 width();new ResizeObserver(width).observe(document.documentElement)
 const fold=(child,title)=>{
  const d=node('details','stageFold'),head=node('summary','',title)
  child.before(d);d.append(head,child)
  return {d,head}
 }
 const lens=q('#lens')
 if(lens){
  const {d}=fold(lens,'表示倍率')
  bar.append(d)
  const change=()=>d.hidden=lens.hidden
  change();new MutationObserver(change).observe(lens,{attributes:true,attributeFilter:['hidden']})
 }
 const links=q('#links')
 if(links){
  const {d,head}=fold(links,'基準と原頁')
  const refs=()=>{
   const count=links.querySelectorAll('a,button').length
   head.textContent='基準と原頁'+(count>1?'　'+count+'件':'')
   d.hidden=!links.textContent.trim()
   if(count===1){d.open=true;d.classList.add('single')}
   else{d.classList.remove('single');d.open=false}
  }
  refs();new MutationObserver(refs).observe(links,{childList:true,subtree:true})
 }
 // 比較・抜粋の詳細は必要なときに開き、原頁は常に1操作で表示する。
 const pair=q('#compareStage')
 if(pair){
  const {d}=fold(pair,pair.getAttribute('aria-label')||'二つの条件を比較')
  const controls=host.parentNode.querySelector('.controls')
  if(controls)controls.after(d)
 }
 const comparison=q('.openStage .compare')
 const variants=comparison?[...comparison.querySelectorAll('button:not(#openPage)')]:[]
 if(variants.length===3&&variants.map(b=>b.textContent.trim()).join()==='自動,現場,抜粋'){
  const mode=node('select','stageMode')
  mode.setAttribute('aria-label','現場と原頁の表示')
  ;['自動で切替','現場のみ','原頁の抜粋'].forEach((v,i)=>mode.add(new Option(v,String(i))))
  const update=()=>{const k=variants.findIndex(v=>v.getAttribute('aria-pressed')==='true');if(k>=0)mode.selectedIndex=k}
  mode.onchange=()=>variants[mode.selectedIndex].click()
  for(const b of variants){
   b.hidden=true;new MutationObserver(update).observe(b,{attributes:true,attributeFilter:['aria-pressed']})
  }
  comparison.prepend(mode);update()
 }
 const controls=host.parentNode.querySelector('.controls')
 if(controls){
  const prev=controls.querySelector('#prev,#prevStage'),next=controls.querySelector('#next,#nextStage')
  if(prev&&next){
   prev.setAttribute('aria-label','前の場面');next.setAttribute('aria-label','次の場面')
   prev.textContent='‹';next.textContent='›'
  }
 }
 const pals=host.nextElementSibling
 if(!pals?.classList.contains('framePals'))return
 const talk=pals.querySelector('.whisper'),pin=node('button','onSiteLine')
 pin.type='button';pin.hidden=true;pin.onclick=()=>talk.click();host.append(pin)
 let current=null
 // カメラが実際に案内役を捉えたときだけせりふを現場に移す。
 function place(){
  pin.hidden=true;pals.removeAttribute('data-voice')
  if(!current||pals.hidden||!talk.textContent)return
  const {cam,blocked}=current
  if(blocked||host.classList.contains('magnified')||document.activeElement===talk||pals.matches(':focus-within'))return
  const actor=(window.onSiteActors||[]).find(o=>{
   if(o.name!==(pals.dataset.who==='1'?'ゲン':'ツギ'))return false
   for(let p=o;p;p=p.parent){if(!p.visible)return false;if(p.isScene)return p===current.scene}
   return false
  })
  if(!actor)return
  const V=window.THREE.Vector3
  const p=actor.localToWorld(new V(0,1.04,0)).project(cam),f=actor.localToWorld(new V()).project(cam)
  if(p.z<=0||p.z>=1||Math.abs(p.x)>.88||p.y>.70||p.y<-.48||f.y<-.98||p.y-f.y<.14)return
  const width=host.clientWidth,height=host.clientHeight,x=(1+p.x)*width*.5,y=(1-p.y)*height*.5
  pin.textContent=actor.name+'　'+talk.textContent
  pin.hidden=false
  const left=Math.max(8,Math.min(width-pin.offsetWidth-8,x-pin.offsetWidth*(x<width*.5?.75:.25)))
  let top=y-13-pin.offsetHeight
  const risks=host.querySelectorAll('#caption,#phase,#spot,#pin,#pin2,#look small,.label')
  const collides=()=>top<9||[...risks].some(el=>el.offsetWidth&&el.offsetHeight&&
    el.offsetLeft<left+pin.offsetWidth+10&&el.offsetLeft+el.offsetWidth>left-10&&
    el.offsetTop<top+pin.offsetHeight+11&&el.offsetTop+el.offsetHeight>top-6)
  for(let i=0;i<6&&top>=24&&collides();i++)top-=15
  if(collides()){pin.hidden=true;return}
  const leader=Math.max(0,y-top-pin.offsetHeight-13)
  pin.style.cssText='left:'+left+'px;top:'+top+'px;--length:'+leader+'px;--point:'+Math.min(pin.offsetWidth-18,Math.max(16,x-left))+'px'
  pals.dataset.voice='scene'
 }
 let key=''
 window.stageProjection=(scene,cam,blocked=false)=>{
  const state=scene.uuid+cam.matrixWorld.elements.join()+' '+cam.projectionMatrix.elements.join()+' '+blocked+' '+host.clientWidth+' '+host.clientHeight
  if(key===state)return
  key=state;current={scene,cam,blocked};queueMicrotask(place)
 }
 new MutationObserver(place).observe(talk,{childList:true})
 new MutationObserver(place).observe(pals,{attributes:true,attributeFilter:['hidden','data-who']})
 window.dispatchEvent(new Event('resize'))
})()
