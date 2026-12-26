;(()=>{
 const town=window.projectTown,root=document.querySelector('#town .kbt-land'),items=town?.facilityDetails
 if(!root||!items?.length)return
 const atlas=document.createElement('div')
 atlas.id='facilityAtlas'
 atlas.innerHTML='<button id="atlasSwitch" aria-controls="atlasList" aria-expanded="false">＋ 施設を探す</button><section id="atlasList" hidden aria-label="地図で探す"></section><div id="atlasPin" hidden><b></b><a></a><button aria-label="全景に戻る">×</button></div>'
 root.append(atlas)
 const [toggle,list,pin]=atlas.children
 const names={disaster:'災害復旧',inspect:'橋梁点検',bridge:'橋梁',design:'設計・積算',documents:'提出書類',drone:'ドローン測量',traffic:'交通規制',safety:'安全管理',machines:'建設機械',river:'河川',coast:'海岸',dam:'ダム',sabo:'砂防',forest:'治山',mountain:'山道',park:'公園',city:'都市計画',land:'造成',water:'上水',sewer:'下水',road:'道路',tunnel:'トンネル',newroad:'新設道路',patrol:'巡回',pond:'ため池'}
 const groups=[['橋梁・点検',['bridge','inspect']],['山・造成',['mountain','forest','sabo','land']],['公園・街区',['park','city']],['道路・巡回',['road','newroad','patrol','tunnel']],['ダム・ため池',['dam','pond']],['川の施設',['river']],['災害復旧',['disaster']],['海岸・港',['coast']],['上水施設',['water']],['下水施設',['sewer']],['機械ヤード',['machines']],['交通規制',['traffic']],['安全管理',['safety']],['写真測量',['drone']],['庁舎・工事書類',['design','documents']]]
 const find=document.createElement('div'),input=document.createElement('input'),count=document.createElement('output')
 find.className='atlasFind';input.type='search';input.placeholder='施設・部材で絞り込む';input.setAttribute('aria-label',input.placeholder)
 count.setAttribute('aria-live','polite')
 find.append(input,count);list.append(find)
 // 3D模型の全景と、地図にある個々の地点を切り替える。件数は別々に集計する。
 const tray=document.createElement('div'),gallery=document.createElement('nav'),cards=document.createElement('button')
 tray.className='atlasModes';tray.setAttribute('role','group');tray.setAttribute('aria-label','現場の探し方')
 gallery.className='atlasGallery';gallery.setAttribute('aria-label','3Dの全景から現場を開く')
 cards.type='button';cards.id='atlasCards';cards.setAttribute('aria-controls',list.id)
 atlas.prepend(tray);tray.append(cards,toggle);list.append(gallery)
 const tileGroups=[
  ['橋と道路',['bridge','inspect','tunnel','road','newroad','patrol']],
  ['山と災害',['mountain','sabo','forest','disaster']],
  ['川・ダム・海',['river','dam','pond','coast']],
  ['まちの暮らし',['water','sewer','park','city','land']],
  ['調査・設計と現場管理',['design','documents','drone','machines','traffic','safety']]
 ]
 const captions={
  bridge:['橋梁','鋼桁橋の部材・工種','はし きょうりょう 床版 支承 主桁 桁 橋台 補強 塗装 撤去'],
  inspect:['橋梁点検','支承・桁端・床版','はし てんけん 定期点検'],
  tunnel:['トンネル','坑口・覆工・点検','とんねる 坑門 支保 インバート NATM'],
  road:['道路工事','側溝・集水ます','排水 そっこう'],
  newroad:['新設道路','路床と横断管','盛土'],
  patrol:['道路巡回','路面の変状','パトロール'],
  mountain:['山道・法面','落石防護・法枠','のり面 のりめん 防護柵'],
  sabo:['砂防','堰堤と基礎','さぼう えんてい'],
  forest:['治山','山腹の緑化','ちさん'],
  disaster:['災害復旧','護岸の欠損・応急復旧','災害復旧 さいがい 土のう'],
  river:['河川・護岸','堤防と水際','かわ 河岸 ごがん'],
  dam:['ダム','堤体・洪水吐き','ゲート 導流部 巡視 型枠'],
  pond:['ため池','堤体と取水設備','農業用 貯水'],
  coast:['海岸・港湾','突堤と被覆材','港 ブロック'],
  water:['上水道','水管橋・浄水施設','水道 管路'],
  sewer:['下水道','管路と処理施設','下水処理場'],
  park:['公園','遊具の計画と点検','すべり台'],
  city:['都市計画','街区と土地利用','まちづくり'],
  land:['造成・盛土','地盤と設計図','もりど 盛り土'],
  design:['設計・積算','図面・数量・照査','設計書'],
  documents:['提出書類','提出・協議・検査','納品'],
  drone:['ドローン測量','機体と標識','UAV 写真測量'],
  machines:['建設機械','機種・容量・舗装','重機 バックホウ バックホー ローラ'],
  traffic:['交通規制','誘導と標識','通行'],
  safety:['安全管理','講習・巡視・記録','研修']
 }
 const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96))
 const empty=document.createElement('p')
 empty.className='atlasEmpty';empty.textContent='該当する項目がありません。短い言葉で探してみてください。'
 let inGallery=false,prepared=false,lastCard='',savedTop=0
 function prepare(){
  if(prepared)return
  prepared=true
  for(const [name,ids] of tileGroups){
   const section=document.createElement('section'),heading=document.createElement('h3')
   heading.textContent=name;section.append(heading)
   for(const id of ids){
    const site=sites.find(s=>s.id===id)
    if(!site)continue
    const [title,note,keywords]=captions[id],a=document.createElement('a'),pic=document.createElement('img'),cap=document.createElement('b'),hint=document.createElement('small')
    a.href='#field/'+id;a.dataset.cover=id
    a.dataset.find=normalize([name,title,note,keywords,site.name,...items.filter(o=>o.id===id).map(o=>o.name)].join(' '))
    pic.alt='';pic.width=480;pic.height=270;pic.decoding='async'
    pic.onerror=()=>{pic.hidden=true};pic.src='素材/施設全景/'+id+'.webp'
    cap.textContent=title;hint.textContent=note
    a.append(pic,cap,hint);section.append(a)
    a.addEventListener('click',()=>{lastCard=id;savedTop=list.scrollTop})
   }
   gallery.append(section)
  }
 }
 list.append(empty)
 function display(open,asCards){
  inGallery=!!(open&&asCards)
  if(inGallery)prepare()
  list.classList.toggle('atlasVisual',inGallery)
  list.setAttribute('aria-label',inGallery?'3Dの全景から探す':'地図で探す')
  gallery.hidden=!inGallery
  input.placeholder=inGallery?'例　橋梁、支承、法面':'施設・部材で絞り込む'
  input.setAttribute('aria-label',inGallery?'現場名や部材で全景を絞り込む':input.placeholder)
  cards.textContent=inGallery?'× 全景一覧':'▦  3D全景'
  cards.setAttribute('aria-expanded',String(inGallery))
  cards.setAttribute('aria-label',inGallery?'全景一覧を閉じる':'3D全景から選ぶ')
  toggle.setAttribute('aria-expanded',String(open&&!inGallery))
  toggle.textContent=open&&!inGallery?'× 地点一覧':'地点を探す'
 }
 display(false,false)
 function filter(){
  const words=normalize(input.value).trim().split(/\s+/)
  let n=0
  if(inGallery){
   for(const section of gallery.children){
    let hits=0
    for(const link of section.querySelectorAll('a')){
     link.hidden=!words.every(t=>link.dataset.find.includes(t))
     if(!link.hidden)hits++
    }
    section.hidden=!hits;n+=hits
   }
  }
  for(const g of list.querySelectorAll('.facilitySet')){
   let hits=0
   for(const b of g.querySelectorAll('button')){
    const item=items[b.dataset.index],text=normalize([item.name,g.getAttribute('aria-label'),names[item.id]].join(' '))
    b.hidden=!words.every(t=>text.includes(t));if(!b.hidden)hits++
   }
   g.hidden=inGallery||!hits;if(!inGallery)n+=hits
  }
  list.classList.toggle('atlasSingle',!inGallery&&list.querySelectorAll('.facilitySet:not([hidden])').length===1)
  empty.hidden=n>0;count.textContent=n+(inGallery?'現場':'地点');list.scrollTop=0
 }
 input.oninput=filter
 input.onkeydown=e=>{
  if(e.key!=='Enter'||e.isComposing)return
  const options=list.querySelectorAll(inGallery?'.atlasGallery a:not([hidden])':'.facilitySet button:not([hidden])')
  if(options.length===1){e.preventDefault();input.blur();options[0].click()}
 }
 for(const [label,ids] of groups){
  const g=document.createElement('div'),h=document.createElement('strong')
  g.className='facilitySet';g.dataset.zone=ids[0];g.setAttribute('role','group');g.setAttribute('aria-label',label)
  h.textContent=label;g.append(h)
  for(const id of ids)items.forEach((o,i)=>{
   if(o.id!==id)return
   const b=document.createElement('button');b.type='button';b.textContent=o.name;b.dataset.index=i
   b.onclick=()=>{history.replaceState(null,'','#map/f'+i);select(i)}
   const badge=document.createElement('span')
   badge.textContent=o.name==='下水処理施設の放流口'?'放流口':o.name==='下水道のマンホール'?'マンホール':o.name
   if(o.id==='disaster')badge.textContent=({1:'護岸の欠損',5:'大型土のう',6:'監視カメラ'})[o.part]||o.name
   b.replaceChildren(badge);b.title=o.name;b.setAttribute('aria-label',o.name)
   g.append(b)
  })
  list.append(g)
 }
 filter()
 for(const ev of ['click','pointerdown','pointermove','pointerup','keydown','wheel'])atlas.addEventListener(ev,e=>e.stopPropagation())
 let chosen,raf
 const show=(v,visual=false)=>{
  const changed=inGallery!==!!(v&&visual)
  display(v,visual);list.hidden=!v
  if(v&&(changed||visual))filter()
  root.parentNode.classList.toggle('atlasChoosing',v)
  if(v&&!visual){
   const selected=items.indexOf(chosen)
   for(const btn of list.querySelectorAll('button'))btn.setAttribute('aria-pressed',String(+btn.dataset.index===selected))
   if(selected>=0){
    const b=list.querySelector('[aria-pressed="true"]')
    if(b?.hidden){input.value='';filter()}
    if(b)list.scrollTop+=b.getBoundingClientRect().top-list.getBoundingClientRect().top-find.offsetHeight-45
   }
  }
  root.parentNode.classList.toggle('atlasBrowsing',v||!!chosen);if(chosen)pin.hidden=v}
 function track(){
  if(!chosen||!root.isConnected)return
  const v=chosen.point.clone().project(town.camera),x=(v.x+1)*root.clientWidth/2,y=(1-v.y)*root.clientHeight/2
  pin.style.left=x+'px';pin.style.top=y+'px'
  pin.style.visibility=(x>80&&x<root.clientWidth-80&&y>90&&y<root.clientHeight)?'visible':'hidden'
  raf=requestAnimationFrame(track)
 }
 function select(i){
  cancelAnimationFrame(raf);chosen=items[i];show(false)
  root.classList.toggle('atlasZoom',!!chosen)
  if(!chosen){pin.hidden=true;return}
  pin.firstChild.textContent=chosen.name
  const a=pin.querySelector('a')
  a.href='#field/'+chosen.id+(chosen.route?'/'+chosen.route:chosen.part?'/mark'+chosen.part:'')
  a.textContent=chosen.id==='disaster'?'護岸の被災と応急復旧を見る ›':chosen.id==='forest'&&chosen.part?'治山の斜面を拡大 ›':chosen.id==='sabo'?'砂防の現場で見る ›':chosen.id==='mountain'&&chosen.part?'山道でこの箇所を見る ›':chosen.id==='inspect'?'点検箇所と要領を見る ›':chosen.route?({all:'鋼桁橋を開く',type3:'橋の形式を比べる',work2:'耐震補強の例を見る',work4:'点検の進め方を見る'}[chosen.route]||'鋼桁橋の部材を拡大')+' ›':chosen.part?'現場で拡大する ›':'関連する現場　'+names[chosen.id]+' ›'
  if(chosen.id==='dam'&&chosen.part)a.textContent='ダムのこの部位を拡大 ›'
  if(chosen.id==='river'){
   const key=({'可動堰':'weir','床止め':'bed','排水機場':'pump','排水樋門':'pipeGate','下流の排水機場':'pump','下流の水門':'sluice'})[chosen.name]
   if(key){a.href='#works/'+key;a.textContent=chosen.name+'の模型と資料を見る ›'}
   if(chosen.name==='水制工'){a.href='#field/river/specrivspur';a.textContent='水制の種類を調べる ›'}
  }
  town.focus(chosen.id,chosen.point)
  track()
 }
 function clear(){input.value='';filter();select(-1);history.replaceState(null,'','#map');town.reset()}
 pin.lastChild.onclick=clear
 const closeGallery=()=>{if(inGallery&&location.hash==='#map/gallery')history.replaceState(null,'','#map')}
 cards.onclick=()=>{
  if(inGallery){closeGallery();show(false);return}
  if(chosen){select(-1);town.reset()}
  input.value='';lastCard='';savedTop=0
  history.replaceState(null,'','#map/gallery')
  show(true,true)
 }
 toggle.onclick=()=>{if(inGallery){closeGallery();input.value=''}show(list.hidden||inGallery)}
 tray.addEventListener('keydown',e=>{if(e.key==='ArrowDown'&&!list.hidden){e.preventDefault();input.focus()}})
 atlas.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!list.hidden&&input.value){input.value='';filter();return}const caller=inGallery?cards:toggle
  closeGallery();if(!list.hidden)show(false);else clear();caller.focus()}})
 // 地図の看板は施設を直接開く。エリア別の絞り込みは上部に残す。
 for(const b of document.querySelectorAll('#town .district')){
  const id=b.dataset.ids.split(' ')[0]
  if(sites.some(s=>s.id===id))b.onclick=()=>{location.hash='field/'+id}
 }
 function fitList(){
  const space=root.clientHeight-tray.offsetHeight-66
  list.style.width=Math.max(160,Math.min(596,root.clientWidth-32))+'px'
  list.style.maxHeight=Math.max(116,space)+'px'
 }
 fitList()
 new ResizeObserver(()=>{fitList();if(chosen&&root.clientWidth)requestAnimationFrame(()=>{if(chosen)town.focus(chosen.id,chosen.point)})}).observe(root)
 const reset=root.querySelector('.kbt-nav button')
 reset?.addEventListener('click',()=>{closeGallery();if(chosen)clear();show(false)})
 document.querySelector('#groups')?.addEventListener('click',()=>{closeGallery();if(chosen){select(-1);history.replaceState(null,'','#map')}show(false)},true)
 const route=()=>{
  if(location.hash==='#map/gallery'){
   if(chosen){select(-1);town.reset()}
   show(true,true)
   requestAnimationFrame(()=>{
    if(!inGallery)return
    fitList();list.scrollTop=savedTop
    const last=lastCard&&gallery.querySelector('[data-cover="'+lastCard+'"]')
    if(last&&!last.hidden)last.focus({preventScroll:true})
   })
   return
  }
  if(location.hash==='#map'){input.value='';filter()}
  const m=/^#map\/f(\d+)$/.exec(location.hash);if(m){document.getElementById('finder').hidden=true;requestAnimationFrame(()=>select(+m[1]))}else{if(chosen)town.reset();select(-1)}}
 addEventListener('hashchange',route);route()
})()
