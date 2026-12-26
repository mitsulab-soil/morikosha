// 掲載順は教材の読み方。実施設計・選定や現地の施工順を示さない。
;(()=>{
 const pages=window.forestPages
 if(!pages||!window.createHillDesk)return
 const guide=window.forestDesk=window.createHillDesk({
  id:'forest',name:'治山',prefix:'frs',pages,
  groups:[
   ['調査・設計',['survey','design','recover']],
   ['筋工の役割',['steps','choose','back','products']],
   ['材料・種別',['stone','brush','turf','grass']],
   ['植栽・管理',['plant','items','plan','hole','soil','care']]
  ],
  details:['steps','back','plant','survey','brush','turf'],
  route:[3,0,1,4,5,2],
  related:[
   ['どの筋工にするか','choose','山腹工の設計','design'],
   ['石筋工の適用範囲','stone','植穴の考え方','hole'],
   ['目標林型','plan','植栽後の管理','care'],
   ['山腹工の設計','design','復旧と予防','recover'],
   ['そだ束と埋め土','back','種別を選ぶ考え方','choose'],
   ['切芝を使う芝筋工','grass','埋め土と苗木','back']
  ],
  note:'同じ斜面で形を比べるための模型です。段数・寸法・樹種や工法の適否は示していません。'
 })
 const make=(tag,cls,label)=>{const n=document.createElement(tag);n.className=cls;if(label)n.textContent=label;return n}
 const btn=(title,act,cls='')=>{const b=make('button',cls,title);b.type='button';b.onclick=act;return b}
 function cut(){
  const b=btn('手前を外して埋め土を見る',()=>{
   const hidden=b.getAttribute('aria-pressed')==='true'
   window.projectField.showRidge(hidden)
   b.setAttribute('aria-pressed',String(!hidden))
   b.textContent=hidden?'手前を外して埋め土を見る':'材料を戻す'
  },'netSwitch frsCut')
  b.setAttribute('aria-pressed','false')
  return b
 }
 guide.preview=(b,key)=>{
  if(!['stone','brush','turf'].includes(key))return
  const img=make('img','')
  img.src='素材/治山の材料_'+key+'.webp'
  img.alt='';img.width=191;img.height=101
  b.classList.add('frsMaterial')
  b.prepend(img)
 }
 guide.illustrate=(brief,i)=>{
  const buttons=brief.querySelectorAll('.hillSelect button')
  for(const [index,key,name] of [[1,'stone','石筋工'],[4,'brush','そだ筋工'],[5,'turf','積苗工']]){
   buttons[index].textContent=name
   guide.preview(buttons[index],key)
  }
  if(![1,4,5].includes(i))return
  brief.append(cut())
 }
 const flow=[
  ['植生調査','survey',3,'崩壊した場所のほかに、どこを見る？'],
  ['山腹工の設計','design',0,'斜面の調査結果と何を照らし合わせる？'],
  ['筋工の選定','choose',0,'材料を選ぶ前に、何を考える？'],
  ['埋め土','back',1,'石の山側は、何のために土を埋める？'],
  ['植栽計画','plan',2,'「目標林型」はどんな意味？'],
  ['植穴','hole',2,'根が広がる場所は確保できる？'],
  ['保育・管理','care',3,'植えたあとは、何を見守る？']
 ]
 if(guide)guide.sceneTitles=flow.map(row=>row[0])
 const overview=()=>{
  history.replaceState(null,'','#field/forest')
  window.projectField.overview()
 }
 guide.phase=i=>{
  if(!location.hash.startsWith('#field/forest')||!window.projectField?.model()?.ridges)return
  guide.stop()
  const [name,key,pt,question]=flow[i],r=pages['frs'+key]
  const field=document.querySelector('#field'),brief=field.querySelector('.hillBrief')
  const title=make('div','frsHead'),count=make('strong','',String(i+1)+' / '+flow.length+'　'+name)
  count.setAttribute('aria-live','polite')
  title.append(count)
  const prev=btn('‹ 前',()=>guide.phase(i-1),'frsPrev')
  prev.disabled=i===0
  title.append(prev)
  if(i+1<flow.length)title.append(btn('次 ›',()=>guide.phase(i+1),'frsNext'))
  title.append(btn('全景へ',overview,'frsBack'))
  const tabs=make('nav','frsRoute')
  tabs.setAttribute('aria-label','調査から保育・管理までの着目点')
  for(const [j,[caption]] of flow.entries()){
   const b=btn(caption,()=>guide.phase(j))
   if(j===i)b.setAttribute('aria-current','step')
   tabs.append(b)
  }
  const ref=make('a','hillSource',r.short+'　'+r.clause+' ・ PDF '+r.page+'頁')
  ref.dataset.guardKey='frs'+key;ref.dataset.site='forest';ref.href=r.url
  const answer=make('details','saboAnswer frsAnswer')
  answer.append(make('summary','','ツギ　'+question),make('p','','ゲン　'+r.tip))
  brief.replaceChildren(title,tabs,answer,ref)
  if(i===3)brief.append(cut())
  brief.append(make('small','cutawayNote','斜面の見方をたどる教材です。現地の施工順や維持管理の頻度を示すものではありません。'))
  brief.hidden=false
  guide.select(key)
  history.replaceState(null,'','#field/forest/step'+(i+1))
  window.projectField.aim(window.fieldParts3D.forest[pt],name,true)
  field.querySelector('#siteScene').scrollIntoView({block:'start',behavior:'instant'})
 }
 const entry=guide.entry
 guide.entry=menu=>{
  entry(menu)
  const nav=document.getElementById('siteButtons')
  nav.querySelector('.frsStart')?.remove()
  nav.insertBefore(btn('調査から管理まで',()=>guide.phase(0),'frsStart'),document.getElementById('replay'))
  const m=/^#field\/forest\/step([1-7])$/.exec(location.hash)
  if(m)requestAnimationFrame(()=>{if(location.hash===m[0])guide.phase(+m[1]-1)})
 }
})()
