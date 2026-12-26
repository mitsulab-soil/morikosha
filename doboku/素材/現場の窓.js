;(()=>{
 const q=s=>document.querySelector(s),field=q('#field'),box=q('#canvasBox'),first=box.parentNode,more=q('#lens').parentNode
 const node=(tag,id,text)=>{const e=document.createElement(tag);e.id=id;if(text)e.textContent=text;return e}
 function fold(id,name,child){
  const el=node('details',id),s=node('summary',id+'Heading',name)
  el.className='siteFold';el.append(s,child);return el
 }
 const scene=node('div','siteScene')
 box.before(scene)
 const bubble=node('button','siteTalk'),speaker=node('strong','talkName'),words=node('span','talkLine')
 bubble.append(speaker,words);bubble.hidden=true
 const focus=node('div','siteFocus');focus.hidden=true
 scene.append(box,bubble,focus)
 const bar=node('div','siteBar'),nav=node('div','siteButtons')
 const near=q('#closeup'),back=q('#overview'),play=q('#replay')
 near.textContent='寄って見る';back.textContent='全体へ';play.textContent='▶ 再生'
 const adjustment=fold('siteZoom','拡大・縮小',q('#larger'))
 adjustment.append(q('#smaller'))
 nav.append(near,back,play,adjustment)
 const citation=node('a','siteRef')
 bar.append(nav,citation);scene.after(bar)
 const proof=fold('siteProof','基準の詳細・適用範囲',q('#basis'))
 const diagram=fold('diagramPanel','図解で見る',q('#fieldDiagram'))
 const links=fold('siteLinks','関連する現場と工程',q('#lens'))
 const sourceArea=node('div','siteContent')
 const topics=fold('siteTopics','橋梁の仕事を選ぶ',q('#bridgeTasks'))
 const library=fold('siteBook','構造・設計・点検資料',q('#workbook'))
 const meta=first.querySelector('small')
 sourceArea.append(meta,proof)
 first.append(sourceArea)
 more.prepend(diagram)
 more.append(links,topics,library)
 const fig=q('#fieldDiagram'),book=q('#workbook'),tasks=q('#bridgeTasks')
 const sync=()=>{diagram.hidden=fig.hidden;library.hidden=book.hidden||!book.firstElementChild;topics.hidden=tasks.hidden}
 for(const el of [fig,book,tasks])new MutationObserver(sync).observe(el,{attributes:true,attributeFilter:['hidden'],childList:true})
 const content=q('#answer').closest('article')
 const moreHead=content.querySelector('em')
 moreHead.textContent='現場で見るところ'
 // 読む箇所は既存の現場データと同じURL・条番号を引き継ぐ。
 const update=()=>{
  if(field.hidden)return
  const id=location.hash.split('/')[1],s=sites.find(s=>s.id===id)||sites[0]
  const verified=!!window.copies?.[s.url]
  for(const d of field.querySelectorAll('.siteFold'))d.open=false
  play.textContent=id==='dam'||id==='river'||id==='disaster'?'▶ 6か所を巡る':id==='forest'?'▶ 斜面を巡る':id==='sabo'||id==='mountain'?'▶ 6か所を巡る':'▶ 再生'
  near.textContent=id==='river'?'止水材に寄る':id==='disaster'?'欠損に寄る':id==='forest'?'石筋工に寄る':id==='sabo'?'本体に寄る':id==='mountain'?'基礎に寄る':id==='inspect'?'支承部に寄る':id==='dam'||id==='pond'?'上空から見る':'寄って見る'
  if(!window.projectField||!projectField.panel.getAttribute("aria-label")?.startsWith(s.name))bubble.hidden=focus.hidden=true
  citation.hidden=!verified
  if(verified){
   citation.href=s.url
   const clause=s.section.match(/\d+-\d+-\d+-\d+/)?.[0],page=s.url.split('#page=')[1]
   const heads={design:'品確法 第7条第1項第1号',inspect:'道路橋定期点検要領',park:'安全点検',water:'水道法施行規則 第17条の2',forest:'4-2-3',patrol:'3.1（1）',disaster:'被災箇所調査',coast:'表4.6',pond:'第1章 1.1'}
   const ref=id==='documents'?'提出書類 3-1-1-9':clause||heads[id]||s.section.split('｜')[0]
   citation.textContent='基準を見る　'+ref+(page&&!ref.includes('頁')?'  ·  PDF '+page+'頁':'')
   citation.title=s.source+' '+s.updated+' '+s.section
   if(clause)citation.dataset.clause=clause;else delete citation.dataset.clause
  }
  delete citation.dataset.periodicIndex
  if(verified&&id==='inspect'&&window.periodicSources?.[0]?.url===s.url){
   citation.dataset.periodicIndex='0'
   citation.textContent='点検の対象・頻度・体制　PDF 1頁'
  }
  delete citation.dataset.guardKey
  delete citation.dataset.machineKey
  if(verified&&id==='river'&&window.riverPages){
   const r=window.riverPages.rivoverlap
   citation.dataset.guardKey='rivoverlap';citation.href=r.url;citation.title=r.book+' '+r.clause
   citation.textContent='遮水シートA ・ PDF 4頁'
  }
  if(verified&&id==='disaster'&&window.floodPages){
   const r=window.floodPages.fldloss
   citation.dataset.guardKey='fldloss';citation.href=r.url;citation.title=r.book+' '+r.clause
   citation.textContent='現地確認事項の例 ・ PDF 12頁'
  }
  if(verified&&id==='forest'&&window.forestPages){
   const r=window.forestPages.frssteps
   citation.dataset.guardKey='frssteps';citation.href=r.url;citation.title=r.book+' '+r.clause
   citation.textContent='筋工の目的 ・ PDF 210頁'
  }
  if(verified&&id==='sabo'&&window.saboPages){
   const r=window.saboPages.sabscope
   citation.dataset.guardKey='sabscope';citation.href=r.url;citation.title=r.book+' '+r.clause
   citation.textContent='工種の範囲　8-1-8-1 ・ PDF 3頁'
  }
  if(verified&&id==='mountain'&&window.mountainPages){
   const entry=window.mountainPages.mtnbase
   citation.dataset.guardKey='mtnbase';citation.href=entry.url
   citation.title=entry.book+' '+entry.clause
   citation.textContent='支柱の基礎　'+entry.clause+' ・ PDF 9頁'
  }
  if(id==='machines'&&window.machineDocs){
   const k=/\/(pave|mark[345])$/.test(location.hash)?'spread':'small',r=window.machineDocs.pages[k]
   citation.dataset.machineKey=k;citation.href=r.url;citation.title=r.label
   citation.textContent=k==='spread'?'転圧コンクリート舗装 ・ PDF 106頁':'バックホウ指定表 ・ PDF 1頁'
  }
  if(id==='safety'&&window.protectionPages&&/\/(entry|mark[456])$/.test(location.hash)){
   const row=window.protectionPages.gate;citation.href=row.url;citation.dataset.guardKey='gate'
   citation.title=row.label;citation.textContent='立入り禁止措置 ・ PDF 22頁'
  }
  const inPort=id==='coast'&&/\/(port|mark[456])$/.test(location.hash)
  if(inPort&&window.coastDocs){
   const row=window.coastDocs.laws.moor
   citation.dataset.marineLaw='moor';citation.href=row.url;citation.textContent='港湾法　係留施設 ・ 第2条第5項第3号'
   citation.title=row.title+' '+row.label
  }else delete citation.dataset.marineLaw
  window.paintReference?.(citation,id==='machines'?(citation.dataset.machineKey==='spread'?3:0):inPort?1:window.fieldType?.(id))
  proof.firstChild.textContent=verified?'出典・適用範囲と関連法令':'出典の確認状況'
  const label=fig.querySelector('.fdHead strong')
  diagram.firstChild.textContent='図解で見る'+(label?'　'+label.textContent:'')
  links.hidden=!q('#lens').children.length
  sync()
  document.documentElement.style.setProperty('--site-width',document.documentElement.clientWidth+'px')
 }
 const layout=()=>document.documentElement.style.setProperty('--site-width',document.documentElement.clientWidth+'px')
 new ResizeObserver(layout).observe(document.documentElement)
 window.addEventListener('resize',layout)
 window.addEventListener('hashchange',update)
 update()
 // 画面上に独立したキャラクターを重ねず、3Dの足元と頭の投影位置を使う。
 near.addEventListener('click',e=>{
  const n=field.classList.contains('pourVisit')?0:field.classList.contains('forestVisit')?2:field.classList.contains('saboVisit')?3:field.classList.contains('inspectionVisit')?4:field.classList.contains('mountainVisit')?1:0
  if(!n)return
  const pin=scene.querySelector('.hillPins button:nth-of-type('+n+')')
  if(pin&&!pin.hidden){e.stopImmediatePropagation();pin.click()}
 },true)
 let turn=0
 bubble.onclick=()=>window.projectField?.speak(1-turn)
 scene.addEventListener('siteview',({detail:d})=>{
  const [label,line,reply]=d.id==='dam'?['ダム','ゲートの下は導流部だよ。','打込み前の区画も見てみよう。']:d.id==='river'?['護岸','黄色は止水材の重なりだよ。','一般部と端部を比べよう。']:d.id==='disaster'?['護岸の欠損','護岸の切れ目を見よう。','工事で何が隠れるかな？']:d.id==='forest'?['石筋工','石の山側に土があるよ。','水平な段は何のためかな？']:d.id==='sabo'?['堰堤の本体','水の下の床が水叩きだよ。','手前の副堰堤も見てみよう。']:d.id==='mountain'?['支柱の基礎','支柱の足元に寄ってみよう。','斜面の枠と水路はどこかな？']:d.id==='inspect'?['桁と支承','桁と橋脚の間が支承だよ。','床版を下から見てみよう。']:d.id==='design'?['設計・積算','図面から数量をたどろう。','工種と規格も見えるかな？']:d.id==='documents'?['提出書類','提出と提示、どう違う？','相手にも注目しよう。']:d.id==='drone'?['写真測量','写真から何を作るのかな？','地形図と点群の工程を比べよう。']:d.id==='traffic'?['交通規制','打合せの相手は誰かな？','第5項の対象と相手を見よう。']:d.entry?['出入口','頭上の電線にも注目。','調査結果は誰に報告する？']:d.id==='safety'?['安全講習','参加者と時間を確かめよう。','実施の記録はどう残す？']:d.id==='machines'?(d.pave?['舗装の機械','敷均しと締固め、どれを使う？','転圧コンクリートの例を見よう。']:['建設機械','山積と平積、どっちの容量かな？','同じ欄を見比べよう。']):d.port?['港湾施設','桟橋と船揚場は、同じ区分かな？','港湾法の「係留施設」を見よう。']:window.fieldTalk?.(d.id)||[]
  if(d.id==='safety'&&d.mode==='wide'&&window.protectionPages){
   const row=window.protectionPages.gate,s=sites.find(t=>t.id==='safety')
   if(d.entry){
    citation.href=row.url;citation.dataset.guardKey='gate';citation.title=row.label
    citation.textContent='立入り禁止措置 ・ PDF 22頁'
   }else{
    delete citation.dataset.guardKey;citation.href=s.url;citation.title=s.section
    citation.textContent='安全研修・訓練等 ・ PDF 23頁'
   }
  }
  if(d.id==='machines'&&window.machineDocs&&d.mode==='wide'){
   const k=d.pave?'spread':'small',r=window.machineDocs.pages[k]
   citation.dataset.machineKey=k;citation.href=r.url;citation.title=r.label
   window.paintReference?.(citation,d.pave?3:0)
   citation.textContent=d.pave?'転圧コンクリート舗装 ・ PDF 106頁':'バックホウ指定表 ・ PDF 1頁'
  }
  if(d.id==='coast'&&window.coastDocs&&d.mode==='wide'){
   const row=window.coastDocs.laws.moor
   if(d.port){
    citation.dataset.marineLaw='moor';citation.href=row.url;citation.textContent='港湾法　係留施設 ・ 第2条第5項第3号'
   }else{
    delete citation.dataset.marineLaw;citation.href=sites.find(v=>v.id==='coast').url;citation.textContent='基準を見る　表4.6 ・ PDF 50頁'
   }
  }else if(d.id!=='coast')delete citation.dataset.marineLaw
  const s=sites.find(v=>v.id===d.id)
  const verified=s&&window.copies?.[s.url]&&line&&reply
  const close=d.mode==='focus'
  near.hidden=close||d.mode==='replay';back.hidden=!near.hidden
  focus.hidden=!verified||!close||d.aerial
  if(!focus.hidden)focus.textContent='ゲン　'+(projectField.label||label)+'を見てみよう。'
  bubble.hidden=!verified||!d.visible
  if(bubble.hidden)return
  turn=d.speaker
  speaker.textContent=turn?'ゲン':'ツギ';words.textContent=turn?reply:line
  bubble.setAttribute('aria-label',speaker.textContent+'　'+words.textContent+'　押すと'+(turn?'ツギ':'ゲン')+'の話')
  const w=scene.clientWidth,x=d.point.x*w
  const left=Math.max(12,Math.min(w-bubble.offsetWidth-12,x-bubble.offsetWidth*.75))
  bubble.style.left=left+'px'
  bubble.style.setProperty('--tail',Math.min(bubble.offsetWidth-23,Math.max(20,x-left))+'px')
  const y=d.point.y*scene.clientHeight
  const top=['dam','river','disaster','forest','sabo','mountain','inspect'].includes(d.id)?8:Math.max(10,Math.min(y-bubble.offsetHeight-14,scene.clientHeight*.061))
  bubble.style.top=top+'px'
  bubble.style.setProperty('--trail',Math.max(0,y-top-bubble.offsetHeight-12)+'px')
 })
 // 案内の旧ボタンも、折りたたんだ図解・原本の位置へたどり着けるようにする。
 for(const b of q('#field > .row').querySelectorAll('button')){
  b.addEventListener('click',()=>{(b.id==='diagramJump'?diagram:library).open=true},{capture:true})
 }
 const aim=e=>{
  if(e.target.closest('.fdBtns button')&&window.projectField?.mode!=='wide')scene.scrollIntoView({block:'center',behavior:'instant'})
  if(e.target.closest('#lens .mini button'))proof.open=true
 }
 field.addEventListener('click',aim)
})()
