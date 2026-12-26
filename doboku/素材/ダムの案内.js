// 重力式コンクリートダムを題材にした見学模型。工程は仕様の適用条件と併せて読む。
;(()=>{
 const pages=window.damPages
 if(!pages||!window.createHillDesk)return
 const guide=window.pourDesk=window.createHillDesk({
  id:'dam',name:'ダム',prefix:'dmx',pages,
  groups:[['型式・設計',['type','place','crest','gate','chute','basin']],['掘削・材料',['work','base','again','scope','mix','form']],['打込み・機械',['plan','joint','steel','clean','bucket','placecon','vibrate','cure']],['点検・検査',['target','daily','face','equipment','event','review','external','record']]],
  details:['joint','steel','crest','gate','chute','face'],route:[2,3,4,5,0,1],
  related:[
   ['水平打継目の処理','clean','工程計画','plan'],
   ['型枠材料の協議','form','ダムコンクリート工の適用','scope'],
   ['ダムの型式','type','浦山ダムの天端','浦山ダム.html#arch'],
   ['機械設備の点検','equipment','洪水吐きの巡視','face'],
   ['減勢工の考え方','basin','浦山ダムの洪水吐','浦山ダム.html#spill'],
   ['巡視・日常点検','daily','点検の記録','record']
  ],note:'架空のダムの模型です。打込み前の拡大模型は別の区画を示します。実際の形状や配筋、作業位置は示していません。'
 })
 const create=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;e.textContent=text||'';return e}
 const stages=[
  ['型式と位置',2,'full','type','堤体の材料からどう分類する？','place'],
  ['基礎岩盤',0,'base','base','清掃後に確認することは？','again'],
  ['打込み計画',0,'form','plan','ブロックの工程計画はどこに書く？','mix'],
  ['打込み前',1,'form','steel','次の打込みで何が隠れる？','clean'],
  ['運搬',0,'bucket','bucket','バケット以外で運ぶ場合は？','placecon'],
  ['締固め',0,'vibrate','vibrate','型枠に近い場所の条件は？','placecon'],
  ['養生',0,'cure','cure','養生の方法と期間はどこを見る？','scope'],
  ['巡視と点検',5,'full','face','堤体や洪水吐きで何を見る？','record']
 ]
 if(guide)guide.sceneTitles=stages.map(row=>row[0])
 function reveal(parent,arrows=false){
  const label=arrows?['流れる向きを表示','矢印を隠す']:['手前の型枠を表示','手前の型枠を隠す']
  const change=button(label[0],'netSwitch pourShow',()=>{
   const visible=change.getAttribute('aria-pressed')!=='true'
   change.setAttribute('aria-pressed',String(visible))
   change.textContent=label[Number(visible)]
   window.projectField.showDamPart(arrows?'arrows':'form',visible)
  })
  change.setAttribute('aria-pressed','false')
  parent.append(change,create('small','pourHint',arrows?'矢印は導流部の向きを示す図解です。流量・操作方法は表しません。':'内部を見せるため手前の鋼製型枠を一部非表示にした模型です。'))
 }
 guide.compare=(brief,i)=>{
  if(i===4)reveal(brief,true)
  if(i<2)reveal(brief)
  const n=[3,3,0,7,7,7][i]
  const go=button(['打込み前の確認へ','打込み前の確認へ','型式と位置へ','点検の場面へ','点検の場面へ','点検の場面へ'][i]+' ›','netSwitch',()=>guide.phase(n))
  brief.append(go)
 }
 // 2.3の分類を示す模式図。型式選定の推奨は行わない。
 function profiles(){
  const box=create('section','pourProfiles'),bar=create('div','pourCompare')
  const caption=create('p'),art=create('div','pourCross')
  caption.setAttribute('aria-live','polite')
  const examples=[
   ['重力式','断面例','コンクリートダムの一例。上流と下流の面を横から見た模式図だよ。','<path d="M0 42H105V110H0Z" fill="#80bfcd"/><path d="M105 110V21H130L242 110Z" fill="#999e96"/><path d="M105 45H160M105 70H192M105 94H221" stroke="#767f77"/><text x="53" y="73">上流</text><text x="271" y="83">下流</text>'],
   ['アーチ式','平面例','上空から見た曲がり方に注目。重力式と同じく、コンクリートダムの型式だよ。','<path d="M0 0H332V115H0Z" fill="#b8ceb5"/><path d="M76 0H256L288 83Q166 -17 44 83Z" fill="#80bfcd"/><path d="M44 83Q166 -17 288 83L237 115H98Z" fill="#f0efdb"/><path d="M44 83Q166 -17 288 83" stroke="#8b9189" stroke-width="15" fill="none"/><text x="166" y="21">上流</text><text x="166" y="90">下流</text>'],
   ['フィル','断面例','堤体材料による分類ではアースダムとロックフィルダムがあるよ。遮水の構造による分類も原文で確かめよう。','<path d="M0 55H101V110H0Z" fill="#80bfcd"/><path d="M12 110L153 30H182L320 110Z" fill="#b19c75"/><path d="M12 110L153 30H182L320 110" fill="none" stroke="#698259" stroke-width="5"/><text x="42" y="44">上流</text><text x="278" y="44">下流</text>']
  ]
  function show(i){
   const [type,orientation,tip,path]=examples[i]
   Array.from(bar.children).forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))
   art.innerHTML='<svg viewBox="0 0 332 115" role="img" aria-label="'+type+'の'+orientation+'" fill="#214632" text-anchor="middle" font-size="14">'+path+'<path d="M0 110H332V115H0Z" fill="#908775"/></svg>'
   caption.textContent='ゲン　'+tip
  }
  examples.forEach(([name,view],i)=>bar.append(button(name+'（'+view+'）','',()=>show(i))))
  box.append(bar,art,caption,create('small','','見分け方の模式図です。型式選定・勾配・寸法の根拠には使えません。'))
  show(0);return box
 }
 guide.illustrate=(body,key,bar)=>{
  body.querySelector('.pourProfiles')?.remove()
  if(key==='type')body.insertBefore(profiles(),bar)
 }

 const button=(text,cls,click)=>{
  const b=create('button',cls,text);b.type='button';b.onclick=click;return b
 }
 const source=key=>{
  const r=pages['dmx'+key],a=create('a','hillSource',r.short+' ・ PDF '+r.page+'頁')
  a.dataset.site='dam';a.dataset.guardKey='dmx'+key;a.href=r.url;return a
 }
 guide.phase=initial=>{
  if(location.hash.split('/')[1]!=='dam'||!window.projectField?.model()?.changePour)return
  guide.stop()
  const brief=document.querySelector('#field .hillBrief'),head=create('div','pourHead')
  const title=create('strong',''),track=create('input','pourTrack'),nav=create('nav','pourStages')
  const learn=create('div','pourLearn')
  let i=initial
  const leave=()=>{
   history.replaceState(null,'','#field/dam')
   window.projectField.overview()
  }
  const prev=button('‹ 前','pourPrev',()=>show(i-1)),next=button('次 ›','pourNext',()=>show(i+1))
  title.setAttribute('aria-live','polite')
  head.append(title,prev,next,button('全景へ','pourBack',leave))
  nav.setAttribute('aria-label','ダムの型式から点検までの8場面')
  track.type='range';track.min=1;track.max=8;track.step=1
  track.setAttribute('aria-label','場面を切り替える')
  track.oninput=()=>show(Number(track.value)-1)
  stages.forEach(([name],k)=>nav.append(button(name,'',()=>show(k))))
  function show(n){
   if(!stages[n]||!brief.contains(nav))return
   i=n
   const [name,pt,state,key,question,extra]=stages[i]
   title.textContent=(i+1)+' / 8　'+name
   track.value=i+1;track.style.setProperty('--played',100*i/7+'%')
   track.setAttribute('aria-valuetext',title.textContent)
   prev.disabled=i===0;next.disabled=i===7
   Array.from(nav.children).forEach((b,j)=>{if(i===j)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')})
   history.replaceState(null,'','#field/dam/step'+(i+1))
   const ask=create('details','pourAsk')
   ask.append(create('summary','','ツギ　'+question),create('p','','ゲン　'+pages['dmx'+key].tip))
   learn.replaceChildren(ask,source(key))
   if(i===0)learn.append(profiles())
   if(i>=2&&i<=6)reveal(learn)
   if(i>=2&&i<=6)learn.prepend(create('small','pourScope','第9編 第1章 第4節は有スランプコンクリートのブロック工法・レヤー工法が対象です。'))
   const more=create('div','pourFurther')
   more.append(create("small","","併せて確認"))
   if(i===7)more.append(source("target"),source('daily'))
   if(i>=2&&i<6)more.append(source('scope'))
   more.append(source(extra))
   learn.append(more,create('small','cutawayNote','施工は関東地方整備局の例です。工種・適用工法を先に確認してください。学習の順番と実際の施工手順は異なります。'))
   guide.select(key)
   window.projectField.aim(window.fieldParts3D.dam[pt],name,true)
   window.projectField.showPour(state)
  }
  brief.replaceChildren(head,track,nav,learn);brief.hidden=false
  show(i)
  document.querySelector('#siteScene').scrollIntoView({block:'start',behavior:'instant'})
 }
 const entry=guide.entry
 guide.entry=menu=>{
  entry(menu)
  const btn=button('施工と点検の流れ ›','pourStart',()=>guide.phase(0))
  const nav=document.getElementById('siteButtons')
  nav.insertBefore(btn,document.getElementById('replay'))
  const m=/^#field\/dam\/step([1-8])$/.exec(location.hash)
  if(m)requestAnimationFrame(()=>{if(location.hash===m[0])guide.phase(+m[1]-1)})
 }
})()
