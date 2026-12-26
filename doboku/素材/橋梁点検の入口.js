// 道路橋の定期点検と同じ原頁・赤枠データを参照する。
;(()=>{
 const sources=window.periodicSources
 if(!sources||!window.periodicCitation)return
 const el=(tag,cls,label)=>{
  const n=document.createElement(tag)
  if(cls)n.className=cls
  if(label)n.textContent=label
  return n
 }
 const index=[12,12,5,2,3,4]
 const detail=['state','decision','under','bearing','end','slab']
 const chapter=['上部構造の状態把握','診断の考え方','川と道路の比較','支承部の点検','桁端の点検','床版下面の点検']
 const refNames=['対象・頻度・体制','状態の把握','支承部の腐食','主桁の腐食','床版ひびわれ','路下条件','健全性の診断','記録する事項','直轄要領の適用範囲','記録の目的','点検実施年月日','手引きの位置付け','部材の機能  表4.7','事例の留意点']
 const caption=k=>sources[k].short+'　'+refNames[k]+' ・ PDF '+sources[k].page+'頁'
 function cite(k,title){
  const b=window.periodicCitation(k)
  b.className='inspectionRef';b.type='button';b.title=b.textContent;b.textContent=title||caption(k)
  return b
 }
 function scene(label,key){
  const a=el('a','inspectionNext',label+'　›')
  a.href='道路橋の定期点検.html#'+key
  return a
 }
 function closeup(brief,i,ref){
  const k=index[i],visual=k>=2&&k<=4
  ref.textContent=caption(k)
  const meta=el('small','cutawayNote',visual?
   '写真は国の直轄橋を対象とする要領の参考例です。模型の橋の損傷や、自治体の診断結果を示すものではありません。':
   '運用の手引きの例です。対象となる橋と所属先の取扱いを確認してください。')
  const controls=el('div','inspectionLinks')
  controls.append(ref,scene(chapter[i],detail[i]))
  brief.append(meta,controls)
  const scope=el('details','inspectionScope')
  scope.append(el('summary','','資料の対象と読み方'))
  const refs=el('div','inspectionRefs')
  for(const n of visual?[8,13,1]:[11,1,6])refs.append(cite(n))
  scope.append(refs)
  const paths=[
   [['主桁','part4'],['橋の形式','book1'],['鋼桁の塗り替え','work3']],
   [['橋台','part3'],['橋脚の耐震補強','work2']],
   [['橋の構造','book0'],['旧橋の撤去','work5']],
   [['支承の構造','part5'],['支承の取替え','work1']],
   [['主桁','part4'],['鋼桁の塗り替え','work3']],
   [['床版','part1'],['鉄筋','stage4'],['コンクリート','stage5']]
  ]
  const related=el('nav','inspectionRelated')
  related.setAttribute('aria-label','関連する部材と工種')
  related.append(el('strong','','関連'))
  for(const [name,route] of paths[i]){
   const a=el('a','',name+' ›')
   a.href='#field/bridge/'+route
   related.append(a)
  }
  brief.append(related,scope)
 }
 function entry(menu){
  const panel=el('section','inspectionFlow'),buttons=el('div','inspectionSteps'),contents=el('div','inspectionContent')
  const steps=[
   ['対象と体制','どの橋が対象？',0,'scope'],
   ['状態の把握','どう確認する？',1,'state'],
   ['診断','橋全体をどう見る？',6,'decision'],
   ['記録','何を残す？',7,'record']
  ]
  const links=el('div','inspectionLinks')
  const question=el('strong'),note=el('p')
  contents.id='inspectionStep'
  contents.setAttribute('aria-live','polite')
  contents.append(question,note,links)
  function choose(i){
   const [title,prompt,n,hash]=steps[i]
   Array.from(buttons.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
   question.textContent=prompt
   const advice=window.paperAdvice?.('periodicSources',n)
   note.textContent=advice?advice.who+'　'+advice.note:''
   links.replaceChildren(cite(n),scene(title+'の解説',hash))
   if(i===3)links.append(cite(9),cite(10))
   if(i===1)links.append(cite(12))
  }
  steps.forEach(([title],i)=>{
   const b=el('button','',title)
   b.type='button';b.setAttribute('aria-controls',contents.id);b.onclick=()=>choose(i)
   buttons.append(b)
  })
  const head=el('div','inspectionHead')
  head.append(el('h3','','定期点検の流れ'),scene('8場面を続けて見る','scope'))
  panel.append(head,buttons,contents)
  menu.append(panel);choose(0)
 }
 window.inspectionDesk={index,caption,entry,closeup}
})()
