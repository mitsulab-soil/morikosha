// 山道の模型、道路改良の条項と法面保護の各教材を同じ入口からたどる。
;(()=>{
 function createDesk({id,name,pages,prefix,groups,details,related,route,note}){
 if(!pages)return null
 const sabo=id==='sabo',road=id==='mountain',forest=id==='forest',siteName=name
 const el=(tag,cls,text)=>{
  const e=document.createElement(tag)
  if(cls)e.className=cls
  if(text)e.textContent=text
  return e
 }
 function link(title,key){
  const a=el('a','mtnLink',title),r=pages[prefix+key]
  if(r){
   a.href=r.url;a.dataset.guardKey=prefix+key;a.dataset.site=id
   a.title=r.book+'　'+r.clause+'　PDF '+r.page+'頁'
   a.append(el('small','',r.clause+' ・ PDF '+r.page+'頁'))
  }else a.href=key
  return a
 }
 // The reading order is just a tour of this model. No construction sequence is implied.
 let tour=false,playing=false,timer,advancing=false
 function stop(){
  clearTimeout(timer)
  playing=tour=false
 }
 function pause(){
  clearTimeout(timer)
  playing=false
  const b=document.querySelector('.mtnPlay')
  if(b)b.textContent='▶ 続き'
 }
 function go(pos){
  if(!tour)return
  if(pos===route.length){document.querySelector('.hillBack')?.click();return}
  const b=document.querySelector('.hillPins button:nth-of-type('+(route[pos]+1)+')')
  if(!b||!location.hash.startsWith('#field/'+id))return stop()
  advancing=true
  try{b.click()}finally{advancing=false}
 }
 function arrange(pos){
  clearTimeout(timer)
  if(!playing)return
  timer=setTimeout(()=>{
   if(document.hidden||document.querySelector('dialog[open]')||pos===route.length-1){pause();return}
   go(pos+1)
  },8500)
 }
 function walk(brief,i){
  const pos=route.indexOf(i),head=el('nav','mtnWalk')
  head.setAttribute('aria-label',siteName+'の見学。施工順序は示していません')
  const label=(sabo&&i<2?['掘削時の岩盤','清掃前のくぼみ'][i]:document.querySelector('.hillPins button:nth-of-type('+(i+1)+')').textContent)
  const prev=el('button','mtnPrev','‹ 前'),next=el('button','mtnNext',pos===5?'全景へ':'次 ›')
  const play=el('button','mtnPlay',playing?'Ⅱ 停止':'▶ 続き')
  const name=el('strong','',String(pos+1)+' / 6　'+label)
  name.setAttribute('aria-live','polite')
  const exit=el('button','mtnExit','終了')
  for(const b of [prev,next,play,exit])b.type='button'
  prev.disabled=pos===0;prev.onclick=()=>go(pos-1)
  next.onclick=()=>go(pos+1)
  play.onclick=()=>{
   if(playing)return pause()
   playing=true;play.textContent='Ⅱ 停止';arrange(pos)
  }
  exit.onclick=()=>document.querySelector('.hillBack').click()
  head.append(name,prev)
  if(pos<5)head.append(play)
  head.append(next)
  if(pos<5)head.append(exit)
  brief.prepend(head)
  arrange(pos)
 }
 document.addEventListener('click',e=>{
  if(e.target.closest('#replay')&&location.hash.split('/')[1]===id&&document.querySelector('#field.mountainVisit:not([hidden])')){
   e.preventDefault();e.stopImmediatePropagation()
   tour=true;playing=!matchMedia('(prefers-reduced-motion: reduce)').matches
   go(0);return
  }
  if(!tour||advancing)return
  if(e.target.closest('.hillBack,.mtnTabs,.mtnSections,.hillSelect,.mtnActions,.hillPins'))stop()
  else if(e.target.closest('a,.netSwitch'))pause()
 },true)
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&tour)pause()})
 window.addEventListener('hashchange',stop)

 let change
 function detail(brief,i,ref){
  const [label,k,text,go]=related[i]
  const links=el('nav','mtnRelated')
  links.setAttribute('aria-label','関連する条項と教材')
  links.append(link(label,k),link(text,go))
  if(tour&&advancing)walk(brief,i)
  brief.append(ref)
  if(sabo&&i===4){
   const water=el('button','netSwitch waterSwitch','水を隠して水叩きを見る')
   water.type='button';water.setAttribute('aria-pressed','false')
   water.onclick=()=>{
    const hidden=water.getAttribute('aria-pressed')==='true'
    window.projectField.showSaboWater(hidden)
    water.setAttribute('aria-pressed',String(!hidden))
    water.textContent=hidden?'水を隠して水叩きを見る':'水を重ねて見る'
   }
   brief.append(water)
  }
  if(id==='dam')window.pourDesk.compare(brief,i)
  if(id==='river')window.revetDesk.compare(brief,i)
  if(id==='disaster')window.floodDesk.compare(brief,i)
  if(forest)window.forestDesk.illustrate(brief,i)
  if(road&&i===1){
   const net=el('button','netSwitch','金網を隠してロープを見る')
   net.type='button';net.setAttribute('aria-pressed','false')
   net.onclick=()=>{
    const on=net.getAttribute('aria-pressed')==='true'
    window.projectField.showMesh(on)
    net.setAttribute('aria-pressed',String(!on))
    net.textContent=on?'金網を隠してロープを見る':'金網を重ねて見る'
   }
   brief.append(net)
  }
  brief.append(links)
  brief.append(el('small','cutawayNote',sabo&&i<2?'打込み前の岩盤の例です。完成例とは別の場面です。':note))
  const selected=details[i]
  change?.(groups.findIndex(g=>g[1].includes(selected)),selected)
 }
 function entry(menu){
  const box=el('section','mtnGuide'),tabs=el('div','mtnTabs'),sub=el('div','mtnSections')
  const body=el('div','mtnBody'),bar=el('div','mtnActions')
  const info=el('div','mtnGuideHead'),quote=el('p'),part=el('strong')
  const spray=el('section','sprayLinks'),flow=el('div')
  if(road){
  spray.append(el('h3','','法面吹付工の流れ'),el('small','','岩盤に補強用金網を設置する例'))
  ;['現地確認','下地処理','金網設置','吹付け','中断・再開','仕上がり'].forEach((label,i)=>{
   const a=el('a','',label);a.href='法面対策の手引き.html#spray-'+(i+1);flow.append(a)
  })
  spray.append(flow)
  }
  info.append(el('h3','',name+'の工種から調べる'),el('small','',id==='dam'?'国交省の設計編・維持管理編（ダム編） ／ 関東地方整備局の共通仕様書':id==='river'?'国交省の設計編・中小河川の点検要領 ／ 関東地方整備局の共通仕様書':id==='disaster'?'国土交通省　中小河川における応急工事の留意点（案）':forest?'林野庁　治山技術基準': '関東地方整備局　土木工事共通仕様書'))
  body.id=id+'Detail'
  body.setAttribute('aria-live','polite')
  body.append(part,quote,bar)
  tabs.setAttribute('role','group');tabs.setAttribute('aria-label',name+'の工種')
  sub.setAttribute('role','group');sub.setAttribute('aria-label','原文で確かめる項目')
  function button(row,title,fn){
   const b=el('button','',title);b.type='button'
   b.setAttribute('aria-controls',id+'Detail');b.onclick=fn;row.append(b)
  }
  const press=(row,k)=>Array.from(row.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===k)))
  function choose(group,key){
   const item=pages[prefix+key],n=groups[group][1].indexOf(key)
   press(sub,n)
   part.textContent=item.short
   quote.textContent=(n%2?'ゲン':'ツギ')+'　'+item.tip
   bar.replaceChildren(link('原文を見る',key))
   if(id==='dam')window.pourDesk.illustrate(body,key,bar)
   if(id==='river')window.revetDesk.illustrate(body,key,bar)
   if(sabo&&['dig','clean','mortar','bucket','vibrate','cure'].includes(key)){
    const n={dig:1,clean:2,mortar:3,bucket:4,vibrate:5,cure:6}[key]
    button(bar,'本体工の流れで見る ›',()=>window.saboDesk.phase(n-1))
   }
   if(forest&&['design','choose','plant','plan','items','hole','care','soil'].includes(key)){
    const n={design:1,choose:2,plan:4,items:4,plant:4,hole:5,soil:5,care:6}[key]
    button(bar,'流れの中で見る ›',()=>window.forestDesk.phase(n))
   }
   if((details.includes(key)||forest&&key==='stone')&&(!sabo||!["dig","clean"].includes(key))){
    const pin=forest&&key==='stone'?2:details.indexOf(key)+1
    const target=document.querySelector('.hillPins button:nth-of-type('+pin+')')
    if(target)button(bar,'3Dで'+(sabo&&pin<3?['岩盤','くぼみ'][pin-1]:target.textContent)+'へ　›',()=>target.click())
   }else if(id==='dam'){
    const step=({type:0,place:0,base:1,again:1,scope:2,plan:2,mix:2,clean:3,form:3,bucket:4,placecon:4,vibrate:5,cure:6,target:7,daily:7,record:7})[key]
    if(step!=null)button(bar,'流れの中で見る ›',()=>window.pourDesk.phase(step))
    else if(key==='equipment'||key==='basin')button(bar,key==='equipment'?'ゲートに寄る ›':'導流部に寄る ›',()=>document.querySelector('.hillPins button:nth-of-type('+(key==='equipment'?4:5)+')')?.click())
    else if(key==='work')bar.append(link('打込みの適用工法 ›','scope'))
    else bar.append(link('適用範囲の原文 ›','target'))
   }else if(id==='river'){
    const step=({purpose:0,types:0,scope:1,link:1,smooth:2,fill:2,other:3,bond:4,quality:5,concrete:6,range:7,target:7,sign:7})[key]
    if(step!=null)button(bar,'流れの中で見る ›',()=>window.revetDesk.phase(step))
    else if(key==='spur')bar.append(link('町の水制工を見る ›','#map/f'+window.projectTown.facilityDetails.findIndex(p=>p.name==='水制工')))
    else if(key==='drone')bar.append(link('ドローンの現場へ ›','#field/drone'))
    else if(['base','dry','wet','drain'].includes(key))button(bar,'3Dでブロックへ ›',()=>document.querySelector('.hillPins button:nth-of-type(3)')?.click())
    else bar.append(link('点検区間の原文 ›','range'))
   }else if(id==='disaster'){
    const n=({scope:1,term:1,start:1,judge:2,sheet:5,plan:6})[key]
    if(n)button(bar,n===5?'3Dで背面を見る ›':n===6?'3Dで監視設備を見る ›':'3Dで被災箇所を見る ›',()=>{
     document.querySelector('.hillPins button:nth-of-type('+n+')')?.click()
     if(key==='sheet')document.querySelector('.floodCompare [data-state=cut]')?.click()
    })
   }else if(key==='scope')bar.append(link('保護工の選定図　›','法面対策の手引き.html#flow'))
  }
  change=(index,key=groups[index][1][0])=>{
   const list=groups[index][1]
   press(tabs,index);sub.replaceChildren()
   sub.hidden=road&&index===3;spray.hidden=!road||index!==3
   list.forEach(k=>{
    button(sub,pages[prefix+k].short,()=>choose(index,k))
    if(forest)window.forestDesk.preview(sub.lastElementChild,k)
   })
   choose(index,key)
  }
  groups.forEach(([title],i)=>button(tabs,title,()=>change(i)))
  box.append(info,tabs,sub,spray,body);menu.append(box)
  const dedicated=road&&location.hash==='#field/mountain/spray'
  change(dedicated?3:0)
  const deep=new RegExp('^#field/'+id+'/spec'+prefix+'([a-z]+)$').exec(location.hash)
  if(deep&&pages[prefix+deep[1]]){
   const index=groups.findIndex(([,list])=>list.includes(deep[1]))
   if(index>=0){
    change(index,deep[1])
    requestAnimationFrame(()=>{
     if(!box.isConnected||location.hash!==deep[0])return
     history.replaceState(null,'','#field/'+id)
     box.scrollIntoView({block:'center',behavior:'instant'})
     bar.querySelector('a')?.click()
    })
   }
  }
  if(dedicated)requestAnimationFrame(()=>{if(box.isConnected)box.scrollIntoView({block:'center',behavior:'instant'})})
 }
 return {entry,detail,stop,select(key){change?.(groups.findIndex(g=>g[1].includes(key)),key)}}
 }
 window.createHillDesk=createDesk
  const groups=[
  ['落石防護柵',['ground','material','base','wire','pad','net']],
  ['法枠工',['grid','soil','bed','anchor','infill','scope']],
  ['縦排水',['drain','joint']],
  ['法面吹付工',['scope']]
 ]
 const details=['base','wire','grid','drain','ground','infill']
 const related=[
  ['材料の承諾','material','大雨後の巡回','道路巡回.html#rain'],
  ['Ｈ鋼式の緩衝材','pad','落石防止網工との違い','net'],
  ['盛土面と掘削面','soil','保護工の選定図','法面対策の手引き.html#flow'],
  ['Ｕ型側溝の縦目地','joint','側溝の勾配','側溝と集水ます.html#grade'],
  ['材料の承諾','material','大雨後の巡回','道路巡回.html#rain'],
  ['基面と基礎','bed','切土と盛土の断面','法面対策の手引き.html#select']
 ]

 window.mountainDesk=createDesk({id:'mountain',name:'山道',pages:window.mountainPages,prefix:'mtn',groups,details,related,route:[4,0,1,2,5,3],note:'山道の架空の配置例です。寸法・勾配・工法の選定は示していません。契約図書と適用する基準を確認してください。'})
})()
