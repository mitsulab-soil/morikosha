;(()=>{
'use strict'
const field=document.getElementById('field'),guide=document.createElement('div')
guide.id='bridgeGuide';guide.hidden=true
field.querySelector('.row').after(guide)
guide.innerHTML='<div class="bgHead"><h1>橋梁 <small>鋼桁橋の例</small></h1><a href="#map">← 俯瞰図へ</a></div>'+
 '<div id="bgScene"><div id="bgView"></div><svg aria-hidden="true"></svg><div id="bgPins"></div><button id="bgReset" hidden>↶ 橋全体へ</button><span id="bgHelp">部材名をタップして拡大</span></div>'+
 '<div id="bgInfo" aria-live="polite"></div><div id="bgMenus"></div>'
const q=s=>guide.querySelector(s),view=q('#bgView'),info=q('#bgInfo'),menus=q('#bgMenus')
const {steps,ref}=window.bridgeGuideData
// 部材名、注目する位置、引出しの終点（画面比率）、関連する施工教材、視点
const parts=[
 ['防護柵',[-3.15,4.18,1.96],16,13,7,[-1.9,5.2,5.8]],
 ['床版',[-.83,3.35,2.112],36,79,5,[2,7.65,5.9]],
 ['排水桝',[4.3,3.49,1.57],77,14,4,[4.3,5.38,1.06]],
 ['橋台',[-4.88,1.48,2.41],14,74,0,[-2.1,2.2,8.2]],
 ['主桁',[1.55,2.8,1.52],61,79,2,[-1.6,2.52,6.8]],
 ['支承',[5.28,2.24,1.48],87,74,1,[3.56,2.19,3.49]]
]
window.bridgeFinder=needle=>{
 const rows=[['全体・工種区分','鋼桁橋 橋梁 橋の工事 橋梁工事 橋の全体像','all'],
  ['支承の取替え','改修 橋梁補修 支承の交換 支承取替 支承の取替え','work1'],
  ['橋脚の耐震補強','橋梁 耐震補強 RC橋脚 鋼板巻き立て','work2'],
  ['鋼桁の塗り替え','橋梁 塗り替え 塗替え 塗装 素地調整','work3'],
  ['点検箇所','橋梁 定期点検 道路橋 診断 点検方法','work4'],
  ['撤去','橋梁 旧橋 撤去 取り壊し 取壊し','work5'],
  ['形式の比較','橋梁 形式 橋の種類','book1'],
  ...['I桁','箱桁','トラス橋','アーチ橋'].map((n,i)=>[n,'橋梁 形式 '+n,'type'+i]),
  ...parts.map(([label],i)=>[label,'橋の'+label+' 橋梁 '+label+' '+['ぼうごさく','しょうばん','排水ます','きょうだい','しゅげた','ししょう'][i],'part'+i]),
  ...steps.map(([label,title],i)=>[label+'　'+title,'鋼橋 '+label+' '+title,'stage'+i])]
 const terms=needle.split(/\s+/)
 return rows.filter(([,s])=>terms.every(t=>s.includes(t))).sort((a,b)=>Number(b[0]===needle)-Number(a[0]===needle)).slice(0,5)
}
let kit,mode='all',visible=false,refresh=true
function btn(label,act,cls=''){
 const b=document.createElement('button');b.type='button';b.textContent=label;b.className=cls;b.onclick=act;return b
}
function link(text,href){
 const a=document.createElement('a');a.href=href;a.textContent=text;return a
}
function jump(el){if(!el)return;requestAnimationFrame(()=>el===guide?window.scrollTo({top:0,behavior:'instant'}):el.scrollIntoView({block:'start'}))}
const book=i=>()=>openDesk('book'+i),task=i=>()=>openDesk('work'+i)
function row(name,entries,cls){
 const r=document.createElement('section');r.className=cls
 const h=document.createElement('h2');h.textContent=name;r.append(h)
 const bar=document.createElement('div')
 for(const [label,action] of entries)bar.append(typeof action==='string'?link(label,action):btn(label,action))
 r.append(bar);menus.append(r);return bar
}
const group=row('工種区分',[['新設',()=>select('stage0')],['改修',task(1)],['耐震補強',task(2)],['塗り替え',task(3)],['撤去',task(5)],['定期点検',task(4)]],'bgWork')
const flow=row('新設の流れ',[['設計',book(2)],['基礎杭',showPile],...steps.map(([title],i)=>[title,()=>select('stage'+i)]),['完成検査','完成検査と引継ぎ.html#inspection'],['点検','道路橋の定期点検.html']],'bgFlow')
const partsBar=row('部材から探す',parts.map(([t],i)=>[t,()=>select('part'+i)]),'bgParts')
row('構造・形式',[['橋の構造',book(0)],['橋の形式を比べる',book(1)],['設計の考え方',book(2)]],'bgMore')
row('材料・接合',[['鋼材・高力ボルト','鋼橋の工程.html#splice'],['鉄筋',()=>select('stage4')],['コンクリート',()=>select('stage5')]],'bgMore')
row('建設機械',[['クレーン架設','鋼橋の工程.html#step-3'],['機械の大きさと用途','#field/machines']],'bgMore')
row('点検・記録',[['定期点検の流れ','道路橋の定期点検.html#scope'],['点検方法',book(4)],['要領の写真',book(5)],['支承部','道路橋の定期点検.html#bearing'],['桁端','道路橋の定期点検.html#end'],['床版下面','道路橋の定期点検.html#slab'],['点検記録','道路橋の定期点検.html#record']],'bgMore')
// Keep just one row of shortcuts open below the six kinds of work.
const chapters=[...menus.querySelectorAll('section')].slice(1)
const picker=document.createElement('nav')
picker.id='bgPick';picker.setAttribute('aria-label','橋梁を調べる')
chapters[0].before(picker)
function pick(i){
 chapters.forEach((el,n)=>{
  el.hidden=i!==n
  picker.children[n].setAttribute('aria-pressed',String(n===i))
 })
}
const names=['新設の流れ','部材','構造・形式','材料','建設機械','点検・記録']
chapters.forEach((el,i)=>{
 el.id='bgChapter'+i
 const b=btn(names[i],()=>pick(i))
 b.setAttribute('aria-controls',el.id);picker.append(b)
})
pick(0)
// Render the existing lesson and source viewers in place. Moving each node
// preserves its 3D viewer, heading, buttons and document handlers.
const desk=document.createElement('div')
desk.id='bgDesk';desk.hidden=true
desk.innerHTML='<header><button type="button">‹ 橋全体へ</button><strong></strong></header><div class="bgTopic"></div><nav aria-label="関連する箇所"></nav>'
q('#bgScene').before(desk)
const slots=['siteBook','siteTopics'].map(id=>{
 const el=document.getElementById(id),marker=document.createComment(id)
 el.before(marker);return {el,marker}
})
let origin='all'
const returnButton=desk.querySelector('button')
returnButton.onclick=()=>select(origin)
function closeDesk(){
 for(const {el,marker} of slots)if(desk.contains(el)){marker.after(el);el.open=false}
 desk.hidden=true;q('#bgScene').hidden=false
}
const tasks=['新設','改修','耐震補強','塗り替え','定期点検','撤去']
const books=['橋の構造','橋の形式','設計の考え方','施工','点検方法','要領の写真']
function showPile(){
 field.classList.add('pileOpen')
 history.replaceState(null,'','#field/bridge/pile')
 window.dispatchEvent(new Event('resize'))
 requestAnimationFrame(()=>{if(field.classList.contains('pileOpen')){window.projectField?.overview();jump(q('#bgPile'))}})
}
function clearPile(){
 field.classList.remove('pileOpen')
 if(location.hash==='#field/bridge/pile')history.replaceState(null,'','#field/bridge')
}
function openDesk(key,fromMenu=true){
 clearPile()
 const work=key.startsWith('work'),type=key.startsWith('type'),i=type?1:Number(key.slice(4))
 const {el}=slots[work?1:0]
 const b=el.querySelectorAll(work?'.btTabs button':'.lessonNav button')[i]
 if(!b)return
 if(!desk.hidden)closeDesk()
 else origin=mode
 if(!fromMenu)origin='all'
 returnButton.textContent='‹ '+(origin.startsWith('part')?parts[+origin.slice(4)][0]+'へ戻る':origin.startsWith('stage')?'工程へ戻る':'橋全体へ')
 info.hidden=true;q('#bgScene').hidden=true;desk.hidden=false
 desk.querySelector('strong').textContent=(work?tasks:books)[i]
 desk.querySelector('.bgTopic').append(el)
 el.open=true
 if(!work||b.getAttribute('aria-expanded')!=='true')b.click()
 if(type)el.querySelectorAll('.switches button')[Number(key.slice(4))]?.click()
 const links=desk.querySelector(':scope>nav')
 links.replaceChildren()
 desk.classList.toggle('inspection',work&&i===4)
 if(work&&i===4)desk.querySelector('header').after(links)
 else desk.append(links)
 const add=(label,action)=>links.append(typeof action==='string'?link(label,action):btn(label,action))
 if(work){
  if(i===1){add('支承を拡大',()=>select('part5'));add('支承部の点検','道路橋の定期点検.html#bearing')}
  if(i===2){add('橋の構造',book(0));add('設計の考え方',book(2))}
  if(i===3){add('主桁を拡大',()=>select('part4'));add('桁端の点検','道路橋の定期点検.html#end')}
  if(i===4){
   const detail=el.querySelector('.btText [data-periodic]');if(detail&&!el.querySelector('.backInspect')){const a=link('支承・桁端・床版を3D現場で選ぶ →','#field/inspect');a.className='backInspect';detail.parentElement.after(a)}
   for(const [label,hash] of [['対象・頻度','scope'],['状態把握','state'],['支承部','bearing'],['桁端','end'],['床版下面','slab'],['路下条件','under'],['診断','decision'],['記録','record']])add(label,'道路橋の定期点検.html#'+hash)
  }
  if(i===5){add('床版を拡大',()=>select('part1'));add('路下条件の記録','道路橋の定期点検.html#under')}
 }
 pick(work?(i===4?5:i===3?3:1):i>=4?5:2)
 Array.from(group.children).forEach((b,n)=>b.setAttribute('aria-pressed',String(work&&[0,1,2,3,5,4][n]===i)))
 if(fromMenu)history.replaceState({bridgeMode:key},'',location.href)
 jump(guide)
}
menus.insertAdjacentHTML('beforeend','<p>鋼橋の施工を学ぶための一例です。個々の工事の手順や仕様は設計図書と適用基準の原本で確認してください。</p><h2 id="bgPile">基礎の施工例　既製杭</h2>')
const pileBack=btn('↑ 橋全体と工種区分へ',()=>select('all'),'pileBack')
q('#bgPile').append(pileBack)
const lines=[],pins=parts.map(([label,p,x,y],i)=>{
 const b=btn(label,()=>select('part'+i),'bgPin')
 b.style.left=x+'%';b.style.top=y+'%';q('#bgPins').append(b)
 const svg=q('svg'),line=document.createElementNS(svg.namespaceURI,'line'),dot=document.createElementNS(svg.namespaceURI,'circle')
 dot.setAttribute('r','5');svg.append(line,dot);lines.push([line,dot])
 return b
})
// 橋面と盛土を結ぶ。寸法と路面意匠は教材の表示用。
function approach(k){
 const {group,bridge,box,metal,silver,old,gravel,concrete,rail}=k
 const roads=group(rail,'橋面と取付道路'),surface=gravel.clone()
 surface.color.setHex(0x585e62);surface.roughness=.94
 const white=metal(0xf7f5e6,0,.94)
 for(const s of [-1,1]){
  box(roads,'取付道路',surface,10.891*s,3.396,0,10.166,.17,3.62)
  box(roads,'端部',silver,5.79*s,3.471,0,.036,.024,3.62)
  for(const z of [-1.96,1.96]){
   box(roads,'路肩',old,10.9*s,3.48,z,10.18,.28,.29)
   for(let j=0;j<9;j++)box(roads,'支柱',silver,s*(6.24+j*1.15),3.946,z,.082,.73,.081)
   for(let y of [3.99,4.18])box(roads,'ガードレール',silver,s*10.9,y,z*.98,10.2,.141,.057)
  }
  box(roads,'路側線',white,0,3.486,1.239*s,31.85,.006,.065)
  box(roads,'橋面',surface,0,3.475,.679*s,11.56,.01,1.358)
  for(let side of [-1,1]){
   const x=side<0?-.8475:5.1625,w=side<0?9.865:1.235
   if(s===1)box(roads,'橋面',surface,x,3.475,1.581,w,.01,.446)
  }
 }
 box(roads,'橋面',surface,0,3.475,-1.581,11.56,.01,.446)
}
function draw(){
 if(!kit||desk.hidden===false||!visible||!view.clientWidth)return
 const {R,V,camera,finish,baseViews,bridge}=kit,w=view.clientWidth,h=view.clientHeight
 const aspect=w/h,part=mode.startsWith('part')?parts[+mode.slice(4)]:null
 const j=mode.startsWith('stage')?+mode.slice(5):7,open=mode==='all'
 const show=(k,v)=>kit[k].visible=v
 show('scope',j===0);show('markers',j===0);show('measure',j===0)
 show('bearings',j>=1);show('frame',j>=2);show('crane',j===2)
 show('form',j===4||j===5);show('bars',j===4||j===5);show('drain',j>=4)
 show('level',j===3||j===6);kit.level.position.y=j===3?3.243:3.471
 show('deck',j>=5);show('rail',j===7);show('people',j===0||j===2||j===7)
 const lift=j===2?1.8:0
 kit.frame.position.y=kit.rig.position.y=lift
 kit.wires.forEach((o,k)=>kit.span(o,V(k?.068:-.068,11.1,0),V(k?.068:-.068,6.48+lift,0),.019))
 kit.slab.scale.x=j===5?6.4:11.58;kit.slab.position.x=-5.79+kit.slab.scale.x*.5
 const [eye,at]=part?[part[5],part[1]]:open?[[-2.75,10.75,13.7],[0,aspect>1.85?2.08:2.61,0]]:baseViews[j]
 const center=V(...at),v=V(...eye).sub(center)
 camera.fov=41;camera.aspect=aspect
 if(open)v.setLength(Math.max(14.1,21/aspect))
 else v.multiplyScalar(Math.max(1,(part?.82:1.23)/aspect))
 camera.position.copy(v.add(center));camera.lookAt(center)
 camera.updateProjectionMatrix();camera.updateMatrixWorld()
 kit.people.children.forEach((g,i)=>g.scale.setScalar(open?1.32:1.63))
 kit.talk.forEach(fn=>fn(4,0,0,center))
 R.setPixelRatio(Math.min(1.5,devicePixelRatio));R.setSize(w,h,false)
 finish.draw(j*10+5,false)
 if(open)parts.forEach(([,p,x,y],i)=>{
  const v=V(...p).project(camera),[l,c]=lines[i],px=(v.x+1)*w/2,py=(1-v.y)*h/2
  for(const [k,d] of Object.entries({x1:pins[i].offsetLeft,y1:pins[i].offsetTop,x2:px,y2:py}))l.setAttribute(k,d)
  c.setAttribute('cx',px);c.setAttribute('cy',py)
 })
 refresh=false
}
function select(key,fromMenu=true){
 clearPile();closeDesk();mode=key
 const all=mode==='all',i=+key.replace(/^(part|stage)/,""),part=key.startsWith('part')?parts[i]:null,j=part?part[4]:all?-1:i
 pick(part||all?1:0)
 q('#bgReset').hidden=all;q('#bgPins').hidden=q('#bgHelp').hidden=!all
 q('svg').style.display=all?'':'none'
 for(const [r,k] of [[partsBar,part?i:-1],[flow,part||all?-1:j+2],[group,!all&&!part?0:-1]])
  Array.from(r.children).forEach((b,n)=>b.setAttribute('aria-pressed',k===n))
 info.hidden=all;info.replaceChildren()
 if(!all){
  const [work,title,text,tip,ask,reply,refs]=steps[j]
  const h=document.createElement('h2');h.textContent=(part?part[0]+'　／　':'')+(part&&part[0]===work?'':work+'　')+title
  const description=document.createElement('p');description.textContent=text
  const aside=document.createElement('aside');aside.textContent='ゲン　'+tip
  const detail=document.createElement('details'),prompt=document.createElement('summary')
  prompt.textContent=ask;detail.append(prompt,reply)
  const a=link('動く工程を見る　›','鋼橋の工程.html#step-'+(j+1))
  const proof=document.createElement('div');proof.className='bgSources';proof.innerHTML='<strong>関東地方整備局　共通仕様書</strong>'+refs.map(ref).join('')
  info.append(h,a,aside,description,proof,detail)
  if(part){
   const rel=document.createElement('nav');rel.className='bgRel';rel.setAttribute('aria-label',part[0]+'から調べる')
   rel.append(btn('施工時の状態',()=>select('stage'+j)))
   if(i===1)rel.append(link('床版下面の点検','道路橋の定期点検.html#slab'),taskButton(5))
   if(i===4)rel.append(link('桁端の点検','道路橋の定期点検.html#end'),taskButton(3))
   if(i===5)rel.append(link('支承部の点検','道路橋の定期点検.html#bearing'),taskButton(1))
   if(i===0||i===3)rel.append(btn('橋の構造',book(0)))
   if(i===2)rel.append(btn('床版の打込み',()=>select('stage5')))
   info.insertBefore(rel,description)
   function taskButton(n){return btn(n===1?'支承の取替え':tasks[n],task(n))}
  }
  else{
   const nav=document.createElement('div');nav.className='bgNext'
   nav.append(j?btn('‹ '+steps[j-1][0],()=>select('stage'+(j-1))):btn('‹ 基礎杭',showPile),
    '上部工　'+(j+1)+' / 8',j<7?btn(steps[j+1][0]+' ›',()=>select('stage'+(j+1))):link('完成検査 ›','完成検査と引継ぎ.html#inspection'))
   info.prepend(nav)
  }
 }
 refresh=true;draw()
 if(fromMenu){history.replaceState({bridgeMode:key},'',location.href);jump(guide)}
}
q('#bgReset').onclick=()=>select('all')
view.onclick=e=>{
 if(!kit||mode!=='all')return
 const nearest=lines.map(([,dot],i)=>{
  const rect=dot.getBoundingClientRect()
  return [Math.hypot(rect.left+rect.width/2-e.clientX,rect.top+rect.height/2-e.clientY),i]
 }).sort((a,b)=>a[0]-b[0])[0]
 if(nearest[0]<=16){select('part'+nearest[1]);return}
 const r=view.getBoundingClientRect(),ray=new THREE.Raycaster()
 ray.setFromCamera({x:2*(e.clientX-r.left)/r.width-1,y:1-2*(e.clientY-r.top)/r.height},kit.camera)
 for(let o of ray.intersectObjects(kit.bridge.children,true)){
  let a=o.object,n='',ok=true
  while(a){if(!a.visible)ok=false;n+=a.name;a=a.parent}
  if(!ok)continue
  const idx=[/防護柵|地覆/,/床版|打込み/,/排水桝/,/橋台|橋座|胸壁|翼壁/,/主桁|鋼桁|フランジ|ウェブ/,/支承/].findIndex(re=>re.test(n))
  if(idx>=0)select('part'+idx)
  break
 }
}
function route(){
 field.classList.remove('pileOpen')
 const hit=/^#field\/bridge\/(part[0-5]|stage[0-7]|work[1-5]|type[0-3]|book[0-5]|pile|all)$/.exec(location.hash)
 if(hit||location.hash==='#field/bridge')history.replaceState({bridgeMode:hit?.[1]||'all'},'','#field/bridge')
 const active=location.hash==='#field/bridge'
 guide.hidden=!active;field.classList.toggle('bridgeStart',active)
 if(!active){closeDesk();return}
 // 施設名そのものを開いた場合には、前回の個別工種を復元しない。
 const saved=hit?.[1]
 if(saved==='pile'){select('all',false);showPile();return}
 if(/^(work[1-5]|type[0-3]|book[0-5])$/.test(saved)){
  openDesk(saved,false)
  return
 }
 select(/^(stage[0-7]|part[0-5])$/.test(saved)?saved:'all',false)
}
// WebGL が利用できない環境でも部材名と解説に進める。
new IntersectionObserver(entries=>{
 visible=entries[0].isIntersecting
 if(!visible||guide.hidden||!desk.hidden)return
 if(!kit){kit=window.createSteelField(view,'guide');if(kit)approach(kit);window.bridgeOverviewModel=kit}
 if(refresh)draw()
}).observe(view)
new ResizeObserver(()=>{refresh=true;draw()}).observe(view)
addEventListener('hashchange',route);route()
})()
