// 工事の手順と模型を巡る順番は別。条項名と解説は原頁データを参照する。
window.saboDesk=window.createHillDesk({
 id:'sabo',name:'砂防',pages:window.saboPages,prefix:'sab',
 groups:[
  ['施設と部位',['scope','wall','floor','sub','stone']],
  ['掘削・清掃',['dig','rock','clean']],
  ['打込み・養生',['temp','mortar','joint','bucket','vibrate','lift','cure']],
  ['止水板・鋼製枠',['seal','steel','frame']]
 ],
 details:['dig','clean','scope','wall','floor','sub'],
 related:[
  ['不良岩と湧水','rock','打込み前の清掃','clean'],
  ['モルタルの敷均し','mortar','気温・天候と承諾','temp'],
  ['バケットの高さ','bucket','鋼製堰堤工との違い','steel'],
  ['植石張りを使う場合','stone','コンクリート本体工','clean'],
  ['本体の水平打継目','joint','止水板と確認','seal'],
  ['本体工の打込み','bucket','本体工の養生','cure']
 ],
 route:[2,3,4,5,0,1],
 note:'完成時の架空の例です。水の動き、形や寸法、見学順は設計・施工条件を表しません。'
})
// 実際の施工手順を規定するものではなく、第8編の条項と模型の該当箇所を結ぶ。
;(()=>{
 const guide=window.saboDesk,refs=window.saboPages
 if(!guide||!refs)return
 const parts=[
  ['掘削','dig','岩盤を掘削したとき、基礎面に残ってはいけないものは？'],
  ['清掃','clean','圧力水で清掃したら終わりかな？'],
  ['敷均し','mortar','モルタルを敷く前に、岩盤をどんな状態にする？'],
  ['打込み','bucket','バケットの高さは、どこからどこまで？'],
  ['締固め','vibrate','運搬した後、いつ締め固める？'],
  ['養生','cure','養生方法は、何を確かめて決める？']
 ]
 if(guide)guide.sceneTitles=parts.map(row=>row[0])
 const make=(tag,cls,label)=>{const a=document.createElement(tag);a.className=cls;a.textContent=label||'';return a}
 const btn=(label,fn,cls='')=>{const a=make('button',cls,label);a.type='button';a.onclick=fn;return a}
 function phase(i){
  if(!location.hash.startsWith('#field/sabo')||!window.projectField?.model()?.saboCues)return
  guide.stop()
  const brief=document.querySelector('#field .hillBrief')
  const [label,key,question]=parts[i],r=refs['sab'+key]
  const nav=make('nav','saboPhase')
  nav.setAttribute('aria-label','本体工の着目箇所')
  for(const [j,[name]] of parts.entries()){
   const b=btn(name,()=>phase(j))
   if(i===j)b.setAttribute('aria-current','step')
   nav.append(b)
  }
  const row=make('div','saboStepHead'),caption=make('strong','', (i+1)+' / 6　'+label)
  caption.setAttribute('aria-live','polite')
  const reset=()=>{
   history.replaceState(null,'','#field/sabo')
   window.projectField.overview()
  }
  row.append(caption)
  if(i===3||i===4)row.append(btn('もう一度',()=>phase(i),'saboRetry'))
  if(i<5)row.append(btn('次へ ›',()=>phase(i+1),'saboNext'))
  row.append(btn('全景へ',reset,'saboBack'))
  const ref=make('a','hillSource',r.short+'　'+r.clause+' ・ PDF '+r.page+'頁')
  ref.href=r.url;ref.dataset.guardKey='sab'+key;ref.dataset.site='sabo'
  const answer=make('details','saboAnswer')
  answer.append(make('summary','','ツギ　'+question),make('p','','ゲン　'+r.tip))
  const notice='本体工の一部を抜粋。'+(i===2?'モルタルの厚さを強調。':i>=3?'手前の型枠や作業設備を省略。':'')+'機械の動きや寸法、施工計画を示すものではありません。'
  brief.replaceChildren(row,nav,answer,ref,make('small','cutawayNote',notice))
  brief.hidden=false
  guide.select(key)
  history.replaceState(null,'','#field/sabo/step'+(i+1))
  window.projectField.aim(window.projectField.model().saboCues[i],label,true)
  document.querySelector('#siteScene').scrollIntoView({block:'start',behavior:'instant'})
 }
 guide.phase=phase
 const original=guide.entry
 guide.entry=menu=>{
  original(menu)
  const start=btn('本体工の流れ',()=>phase(0),'saboStart')
  document.querySelector('#siteButtons .saboStart')?.remove()
  document.querySelector('#siteButtons').insertBefore(start,document.getElementById('replay'))
  const m=/^#field\/sabo\/step([1-6])$/.exec(location.hash)
  if(m)requestAnimationFrame(()=>{if(m[0]===location.hash)phase(+m[1]-1)})
 }
})()
