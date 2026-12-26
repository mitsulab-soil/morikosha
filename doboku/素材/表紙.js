// 杜工舎の棚。案内役と検索は既存の機能に接続する。
;(()=>{
 const $=s=>document.querySelector(s)
 const nav=$('#pages'),toggle=$('#navToggle')
 function menu(open){nav.classList.toggle('isOpen',open);toggle.setAttribute('aria-expanded',open);toggle.textContent=open?'閉じる':'メニュー'}
 if(nav&&toggle){
   toggle.onclick=()=>menu(!nav.classList.contains('isOpen'))
   nav.addEventListener('click',()=>menu(false))
   document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('isOpen')){menu(false);toggle.focus()}})
 }
 const cover=$('#map .cover');if(!cover)return
 const talk=$('#friends .iu'),words=$('#friends span'),tsugi=$('#friends button'),gen=$('#friends button:last-child')
 const pets=[...cover.querySelectorAll('.animal')]
 const hide=()=>{talk.hidden=true;pets.forEach(p=>p.setAttribute('aria-expanded','false'))}
 hide()
 for(const b of [tsugi,gen])b.addEventListener('click',()=>{hide();talk.hidden=false})
 talk.addEventListener('click',e=>{if(e.target.closest('.shut,a'))hide()})
 pets.forEach((b,i)=>b.onclick=()=>{
   const was=b.getAttribute('aria-expanded')==='true';hide();if(was)return
   b.setAttribute('aria-expanded','true');talk.hidden=false
   words.innerHTML=(i?'<b>ゆず</b>　条番号がわかれば、基準書のページを探せるよ。 <a href="#ref">工事基準へ →</a>':'<b>ゆー</b>　橋の下から、桁と橋脚を見てみよう。 <a href="#field/inspect">橋梁点検へ →</a>')+' <button class="shut" aria-label="閉じる">×</button>'
 })
 document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()})
 cover.append($('#friends'),$('#startWalk'))
 $('#startWalk').textContent='使い方を見る'
 $('#map .tana').after($('.mapLead'))
 $('.mapLead').append($('.notice'))
 $('#groups').append($('#overlay'))
 const tools=$('#groupTools'),util=document.createElement('div');util.className='utilList';util.append(...tools.querySelectorAll('a'))
 $('.basin').append(util);$('#town').after($('.basin'))
 $('#map .tsuri').before($('#uses'))
 $('#field .cols').after($('#workbook'))
 const workbook=$('#workbook'),jump=document.createElement('button')
 jump.textContent='構造・点検資料を見る ↓';jump.onclick=()=>workbook.scrollIntoView({block:'start'})
 $('#field .row').append(jump)
 const route=()=>{
   const page=location.hash.slice(1).split('/')[0]||'map'
   hide()
   for(const a of nav.querySelectorAll('a')){if(a.getAttribute('href')==='#'+page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
   jump.hidden=workbook.hidden||!workbook.firstElementChild
   if(page!=='map')$('main').prepend($('.notice'))
   else $('.mapLead').append($('.notice'))
   $('.notice').open=false
 }
 window.addEventListener('hashchange',route);route()
})()
;(()=>{
 const $=s=>document.querySelector(s),map=$('#map'),town=$('#town');if(!town)return
 const stage=document.createElement('div');stage.id='atlas'
 const cover=$('.cover'),lead=$('.mapLead'),groups=$('#groups'),search=$('#groupTools'),finder=$('#finder')
 map.prepend(stage)
 stage.append(groups,finder,$('#zoneMenu'),town,lead);town.append(cover)
 $('.tana').remove()
 
 
 const row=document.createElement('div');row.id='areas';row.setAttribute('aria-label','エリアで探す')
 const zones=[
  ['山の工事','mountain sabo forest land','#854724'],
  ['災害','disaster','#9c4223'],
  ['川・ダム・海','dam river pond coast','#116380'],
  ['道路・トンネル','road tunnel patrol newroad traffic','#764c2b'],
  ['橋梁','bridge inspect','#933a33'],
  ['町・上下水道','city park water sewer','#196146'],
  ['庁舎・建機','design documents machines safety drone','#514871']
 ]
 const compact=matchMedia('(max-width:740px)')
 const hiddenTabs=[...groups.querySelectorAll('button[data-ids]')]
 const all=hiddenTabs[0]
 const tools=document.createElement('div');tools.className='fieldTools'
 groups.before(tools);tools.append(search,row,$('#overlay'))
 const choose=document.createElement('button');choose.textContent='業務別';choose.id='byTask';choose.setAttribute('aria-expanded','false');tools.append(choose)
 function tasks(show){choose.setAttribute('aria-expanded',show);groups.classList.toggle('tasksOpen',show)}
 choose.onclick=()=>tasks(!groups.classList.contains('tasksOpen'))
 row.append(document.createElement('button'));row.firstChild.textContent='全景';row.firstChild.onclick=()=>all.click()
 function displayed(id){return [...row.children].find(e=>e.dataset.ids?.split(' ').includes(id?.split(' ')[0]))||row.firstChild}
 function pressed(b){for(let k of row.children)k.setAttribute('aria-pressed',k===b)}
 pressed(row.firstChild)
 zones.forEach(([label,ids,color],i)=>{
  const tab=all.cloneNode(false);tab.className='zoneTab';tab.dataset.ids=ids;tab.textContent=label;tab.style.display='none'
  const button=document.createElement('button');button.textContent=label;button.dataset.ids=ids;button.style.setProperty('--zone',color);row.append(button)
  let idsSet=ids.split(' ');button.onclick=()=>{
    if(button.getAttribute('aria-pressed')==='true'){all.click();return}
    all.click()
    const ghost=hiddenTabs.find(x=>x.dataset.ids===ids)
    if(ghost)ghost.click()
    else{
     const original=hiddenTabs.find(x=>x.dataset.ids.split(' ')[0]===idsSet[0])||hiddenTabs[1]
     original.click()
     tab.dispatchEvent(new MouseEvent('click',{bubbles:true}))
     for(const b of town.querySelectorAll('[data-site]'))b.classList.toggle('offZone',!idsSet.includes(b.dataset.site))
     Array.from($('#places').children).forEach((b,k)=>b.hidden=!idsSet.includes(sites[k].id))
     $('#riverGuide').hidden=true
     $('#zoneMenu').style.setProperty('--zone',color)
    }
    pressed(button)
    window.projectTown?.focus(idsSet[0])
  }
  groups.append(tab)
  for(const id of idsSet){
   for(const b of document.querySelectorAll('.district[data-ids^="'+id+' "],.district[data-ids="'+id+'"]'))b.style.setProperty('--zone',color)
   let k=sites.findIndex(s=>s.id===id);$('#lessons').children[k]?.style.setProperty('--zone',color)
  }
 })
 groups.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tasks(false);pressed(displayed(b.dataset.ids));if(b===all){$('#zoneMenu').hidden=true;town.classList.remove('hasFocus')}})
 const shortZones=['山の工事','災害','川・ダム・海','道路・トンネル','橋梁','町・上下水道','庁舎・建機']
 const narrow=['山の工事','災害','川・ダム','道・トンネル','橋梁','町・水道','庁舎・建機']
 function zoneNames(){zones.forEach(([title],i)=>{const btn=row.children[i+1];btn.textContent=compact.matches?narrow[i]:title;btn.setAttribute('aria-label',title)})}
 compact.addEventListener('change',zoneNames);zoneNames()
 const tips=document.createElement('div');tips.id='mobileTips'
 tips.innerHTML='<b>どの現場を見ますか？</b><span>看板をタップ。地図は指で拡大できます。</span>'
 const jumpbar=document.createElement('div');jumpbar.id='mobileShortcuts'
 jumpbar.innerHTML='<a href="工事の流れ.html">工事の流れ</a><a href="#field/inspect">橋梁点検</a><a href="#field/patrol">道路巡回</a><a href="#field/disaster">災害復旧</a>'
 town.append(tips,jumpbar)
 const enlarge=document.createElement('button');enlarge.className='fillMap'
 const nav=$('.kbt-nav')
 if(nav){
  nav.append(enlarge)
  nav.firstElementChild.textContent='全景'
  const render=()=>{enlarge.textContent=stage.classList.contains('expanded')?'戻す':'全画面';enlarge.setAttribute('aria-pressed',stage.classList.contains('expanded'))}
  const full=v=>{stage.classList.toggle('expanded',v);document.body.classList.toggle('wideMap',v);render()}
  enlarge.onclick=()=>full(!stage.classList.contains('expanded'));render()
  window.addEventListener('hashchange',()=>{full(false);tasks(false);finder.hidden=true;pressed(row.firstChild)})
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){full(false);tasks(false);finder.hidden=true}})
 }
 window.addEventListener('resize',()=>{document.documentElement.style.setProperty('--headH',$('.studio-head').offsetHeight+'px')})
 window.dispatchEvent(new Event('resize'))
 const query=search.querySelector('input');const searchHint=()=>query.placeholder=query.clientWidth<145?'検索':query.clientWidth<255?'現場を検索':'現場・部材・条番号で検索'
 searchHint();new ResizeObserver(searchHint).observe(query)
 query.addEventListener('focus',()=>{if(query.value)query.oninput()})
 query.addEventListener('input',()=>{tasks(false)})
 document.addEventListener('pointerdown',e=>{if(!finder.contains(e.target)&&!search.contains(e.target))finder.hidden=true})
 // 位置はカメラに投影した施設から取得。看板はその周囲の空いた場所に置く。
 const markers=document.createElementNS('http://www.w3.org/2000/svg','svg')
 markers.classList.add('pointers');markers.setAttribute('aria-hidden','true');town.append(markers)
 const buttons=Array.from(town.querySelectorAll('.district'))
 const title=town.querySelector('.district[data-ids^="design "]')
 if(title){
  title.setAttribute('aria-label',title.textContent)
  const detail=document.createElement('span');detail.textContent='｜設計・積算'
  title.lastChild.textContent='庁舎';title.append(detail)
 }
 const direction={
  forest:[-.77,-.69],sabo:[-.12,-1.33],dam:[0,-1.45],mountain:[.55,-1.45],water:[1,-.88],sewer:[.97,-.83],
  park:[.95,-.26],river:[-1,-.55],tunnel:[-1,-.48],road:[-1,.62],
  bridge:[-1,.95],coast:[-.42,1.4],design:[1,.03],machines:[.55,1.4]
 }
 const clamp=(x,l,r)=>Math.max(l,Math.min(x,r))
 const inBox=(p,b,m=0)=>Math.abs(p.x-b.x)<b.w+m&&Math.abs(p.y-b.y)<b.h+m
 const crosses=(a,b,c,d)=>{
   const side=(p,q,r)=>(q.x-p.x)*(r.y-p.y)-(q.y-p.y)*(r.x-p.x)
   return side(a,b,c)*side(a,b,d)<0&&side(c,d,a)*side(c,d,b)<0
 }
 function layoutLabels(){
  const app=window.projectTown,W=town.clientWidth,H=town.clientHeight
  if(!W||!H||town.dataset.home!=='1'||!app?.landmarks||town.classList.contains('tracing'))return
  const small=W<640,rect=town.getBoundingClientRect()
  const blocks=[tips,jumpbar,nav,cover,town.querySelector('.atlasModes')].filter(el=>el?.offsetWidth).map(el=>{
   const r=el.getBoundingClientRect()
   return {x:r.left-rect.left+r.width/2,y:r.top-rect.top+r.height/2,w:r.width/2,h:r.height/2}
  })
  const points=buttons.map(b=>{
   const id=b.dataset.ids.split(' ')[0],p=app.landmarks[id].clone().project(app.camera)
   return {id,b,x:(1+p.x)*W/2,y:(1-p.y)*H/2,w:b.offsetWidth/2,h:b.offsetHeight/2}
  })
  const placed=[],lines=[]
  const index=Object.fromEntries(points.map(p=>[p.id,p]))
  // On phones, spread labels outwards in the same order as their target points.
  const phone=small&&index.dam&&index.coast
  const near=Math.min(68,W*.16),far=near*1.55
  const top=phone?index.dam.y:0,base=phone?index.coast.y:0
  const offsets={
   forest:[-near*.48,top-far*.47],sabo:[-near*.31,top-far*1.14],dam:[0,top-far],mountain:[near*.6,top-far*.74],
   tunnel:[-near*1.3,top+6],water:[near*.7,top+2],sewer:[near*.22,base-near*.38],
   river:[-near*.67,top+18],park:[near*1.48,top+near],
   road:[-near*1.33,base-8],bridge:[-near,base+near*.59],
   coast:[-near*.45,base+near*.68],design:[near*.26,base+near*.94],machines:[near*1.14,base+near*.45]
  }
  // Place the signs in the narrow central valley first.
  for(const id of (phone?['dam','sabo','forest','mountain','river','tunnel','water','park','bridge','road','design','machines','sewer','coast']:['river','bridge','park','design','tunnel','road','machines','water','sewer','coast','dam','sabo','forest','mountain'])){
   const p=index[id]
   if(!p)continue
   const {w,h,b}=p,[dx,dy]=direction[id]
   const unit=clamp(Math.min(W/22,H/10),28,72)
   const px=phone?p.x+offsets[id][0]:p.x+dx*(w+unit*.85),py=phone?offsets[id][1]:p.y+dy*(h+unit*.59)
   let best=null,score=Infinity
   function tryAt(cx,cy){
    const x=clamp(cx,w+6,W-w-6),y=clamp(cy,h+6,H-h-6),q={x,y,w,h}
    if(inBox(p,q,small?7:13))return
    const end={x:clamp(p.x,x-w+5,x+w-5),y:clamp(p.y,y-h+5,y+h-5)}
    let cost=Math.hypot(x-px,y-py)*.8+Math.hypot(p.x-end.x,p.y-end.y)*.45
    if(phone&&((cx-p.x)*offsets[id][0]<0||(cy-p.y)*(py-p.y)<0))cost+=2800
    if(cost>=score)return
    for(const o of blocks)if(inBox(q,{...o,w:o.w+w,h:o.h+h},small?4:8))cost+=50000
    if(cost>=score)return
    for(const other of points){
     if(inBox(other,q,small?5:unit*.43))cost+=1800
     if(other===p)continue
     const u=end.x-p.x,v=end.y-p.y
     const t=clamp(((other.x-p.x)*u+(other.y-p.y)*v)/(u*u+v*v),0,1)
     if(Math.hypot(p.x+t*u-other.x,p.y+t*v-other.y)<(small?6:10))cost+=200
    }
    for(const other of placed){
     if(crosses(p,end,other.p,other.end))cost+=300
     for(let t=.1;t<1;t+=.16){
      if(inBox({x:p.x+t*(end.x-p.x),y:p.y+t*(end.y-p.y)},other,2)
       ||inBox({x:other.p.x+t*(other.end.x-other.p.x),y:other.p.y+t*(other.end.y-other.p.y)},q,2)){cost+=800;break}
     }
    }
    if(cost<score){best={...q,end,p};score=cost}
   }
   tryAt(px,py)
   const step=small?8:12
   for(let r=1;r<=22&&score>step*(r-1)*.8;r++){
    for(let i=-r;i<=r;i++)for(const side of [-r,r]){
     tryAt(px+i*step,py+side*step);tryAt(px+side*step,py+i*step)
    }
   }
   if(!best)continue
   const {x,y,end}=best
   blocks.push(best);placed.push(best)
   b.style.setProperty('left',x+'px','important');b.style.setProperty('top',y+'px','important')
   const line='M'+p.x+' '+p.y+'L'+end.x+' '+end.y
   lines.push('<g data-anchor="'+id+'" style="color:'+b.style.getPropertyValue('--zone')+'"><path d="'+line+'" stroke="#fffef8" stroke-width="3.6"/><path d="'+line+'" stroke="currentColor" stroke-width="1.55"/><circle cx="'+p.x+'" cy="'+p.y+'" r="'+(small?3.1:4.5)+'" fill="currentColor" stroke="white" stroke-width="1.9"/></g>')
  }
  markers.innerHTML=lines.join('')
 }
 let frame
 function place(){cancelAnimationFrame(frame);frame=requestAnimationFrame(layoutLabels)}
 town.addEventListener('townlayout',place)
 new ResizeObserver(place).observe(town)
 new MutationObserver(place).observe(town,{attributes:true,attributeFilter:['class']})
 document.fonts.ready.then(place);place()
})()
