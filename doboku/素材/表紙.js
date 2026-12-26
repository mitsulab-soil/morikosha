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
 $('#startWalk').textContent='使い方を見る　→'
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
 stage.append(cover,groups,finder,$('#zoneMenu'),town,lead)
 $('.tana').remove()
 cover.querySelector('h1').textContent='現場と、数千ページの基準書をつなぐ。'
 cover.querySelector('.coverIntro p').remove()
 
 
 const row=document.createElement('div');row.id='areas';row.setAttribute('aria-label','エリアで探す')
 const zones=[
  ['山・砂防','mountain sabo land','#854724'],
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
 function displayed(id){return [...row.children].find(e=>e.dataset.ids===id)||row.firstChild}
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
 const shortZones=['山・砂防','災害','川・ダム・海','道路・トンネル','橋梁','町・上下水道','庁舎・建機']
 const narrow=['山・砂防','災害','川・ダム','道・トンネル','橋梁','町・水道','庁舎・建機']
 function zoneNames(){zones.forEach(([title],i)=>{const btn=row.children[i+1];btn.textContent=compact.matches?narrow[i]:title;btn.setAttribute('aria-label',title)})}
 compact.addEventListener('change',zoneNames);zoneNames()
 const tips=document.createElement('div');tips.id='mobileTips'
 tips.innerHTML='<b>どの現場を見ますか？</b><span>看板をタップ。地図は指で拡大できます。</span>'
 const jumpbar=document.createElement('div');jumpbar.id='mobileShortcuts'
 jumpbar.innerHTML='<a href="#field/inspect">橋梁点検</a><a href="#field/patrol">道路巡回</a><a href="#field/disaster">災害復旧</a><a href="#books">資料集</a>'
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
 const query=search.querySelector('input');query.placeholder='現場・部材・条番号'
 query.addEventListener('focus',()=>{if(query.value)query.oninput()})
 query.addEventListener('input',()=>{tasks(false)})
 document.addEventListener('pointerdown',e=>{if(!finder.contains(e.target)&&!search.contains(e.target))finder.hidden=true})
 const buttons=Array.from(town.querySelectorAll('.district'))
 const positions=[[71,15],[49,12],[58,40],[41,63],[82,32],[43,87],[20,37],[15,65],[70,52],[73,71],[81,87],[30,15]]
 function labels(){
  const width=town.clientWidth,height=town.clientHeight;if(!height||!width)return
  const w=Math.min(width-14,(height-20)*1.93),h=Math.min(height-18,(width-14)/1.93)
  buttons.forEach((b,i)=>{
    let [x,y]=positions[i];const tight=width<710
    if(tight)[x,y]=[[76,-2],[48,8],[56,44],[38,68],[84,30],[38,111],[16,33],[12,73],[79,60],[68,86],[82,111],[22,0]][i]
    const px=width*.5+(x-50)*w*.01,py=height*.5+(y-50)*h*.01
    b.style.setProperty('left',Math.max(44,Math.min(width-44,px))+'px','important')
    b.style.setProperty('top',Math.max(18,Math.min(height-18,py))+'px','important')
  })
 }
 new ResizeObserver(labels).observe(town);labels()
})()
