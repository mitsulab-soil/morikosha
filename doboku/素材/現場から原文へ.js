;(()=>{
 const q=(s,o=document)=>o.querySelector(s)
 const node=(tag,text='',cls='')=>{const e=document.createElement(tag);e.textContent=text;e.className=cls;return e}
 const labels=['資料','法令','技術基準','共通仕様書','施工・写真管理','設計・指針','点検・維持管理','災害復旧','通知・改定','公式解説','書類作成マニュアル','数量・積算','設計変更の手引き']
 const fields={mountain:3,forest:2,sabo:3,river:3,dam:3,land:1,city:9,park:5,pond:6,road:3,bridge:3,water:1,sewer:1,inspect:6,newroad:3,tunnel:3,patrol:6,disaster:7,design:1,documents:3,traffic:3,safety:3,machines:1,drone:9,coast:6}
 const hints={
  tunnel:'地山のゆるみと余掘に着目。余掘が生じた場合の扱いも原文で読もう。',
  traffic:'供用中の公共道路に係る工事で、受注者が打ち合わせる相手を第5項で確かめよう。',
  sabo:'打込み前の基礎岩盤面が主役。清掃の後、溜水や砂が残っていないか、原文の順に追おう。',
  newroad:'管渠等のある路床盛土では偏圧を避けるため、両側から盛土して締め固めるよ。',
  road:'据え始めは低い側か下流側。設計の勾配が取りにくい場合の協議も確認しよう。',
  mountain:'支柱の基礎は地盤と定着、ワイヤロープは初期張力を与えた後の緩みに注目しよう。',
  city:'公園が見えるね。「都市計画に定めることができる」と、この公園の決定状況を分けて読もう。',
  park:'遊具のまわりを歩くつもりで、子どもの動線と植栽で見えにくくなった所を見よう。',
  pond:'洪水吐の入口は③、堤体の沈下は⑥、樋管まわりの漏水は⑦。見る場所を移してみよう。',
  land:'一層ずつ締め固めるのがイ。盛土の中の水を逃がす透水層は、ロにあるよ。',
  water:'川を渡るこの管に異状が起きたら？　給水や横断先に大きな支障が出るおそれがあるか、第3号を見よう。',
  sewer:'第2号は点検の方法と時期。第3号の頻度は、省令で定める排水施設が対象だよ。',
  disaster:'被害の全体をつかんだら、TEC-FORCEの位置図や写真を災害査定の書類にも使えるよ。',
  design:'予定価格を作るとき、設計書の数字と、今の労務・資材の取引価格や施工の実態を照らしてね。',
  machines:'どこを走り、どう作業する？　この二つは関係労働者に周知する事項だよ。',
  drone:'測量で飛ばすときも、どこをどう飛ぶかで特定飛行に当たるかが変わるよ。',
  coast:'突堤の天端と法面を見よう。ブロックの位置の変化と、ひび割れ・損傷を分けて読むよ。',
  bridge:'第14項の工法に当たるかな？　杭の先端が設計図書の支持層付近に達した時点に注目だよ。',
  inspect:'支点の近くだけでなく、橋の下を通る人に及ぼす影響も考えてみよう。',
  dam:'コンクリートを打つ前だよ。打継目の処理・清掃と、型枠や鉄筋、埋設物の設置を見よう。',
  river:'遮水シートAの止水材。端部の取付部とほかの場所で、重ね幅の条件を読み分けよう。',
  safety:'この工事の安全研修。実施内容、施工計画書、記録の扱いを順に見よう。',
  patrol:'普段の見回りと異常時の見回り。ここは国の管理する道路の例だよ。',
  forest:'斜面の段をたどって、雨水を分散させる筋工の目的を見てね。',
  documents:'この様式はどこにあるかな？　定めがないときは監督職員の指示する様式だよ。'
 }
 window.siteReading=id=>hints[id]
 const paint=window.paintReference=(el,g)=>{if(el){el.dataset.docGroup=String(g||0);el.style.setProperty('--paper-id',String(g||0))}}
 window.fieldType=id=>fields[id]||0
 function message(el,tip,g,who='ゲン'){
  if(!el||!tip)return
  const wrap=node('aside','','sourceAside')
  const words=node('div'),title=node('b',who+'のひとこと'),chip=node('span',labels[g]||labels[0],'paperTag')
  words.append(chip,title,node('div',tip,'briefTip'))
  wrap.dataset.speaker=who;const mascot=node('i');mascot.setAttribute('aria-hidden','true')
  wrap.append(mascot,words);paint(wrap,g)
  el.append(wrap)
  return wrap
 }
 window.applyReadingPoint=(dlg,id,tip,g,who)=>{
  const info=q('.readInfo',dlg)
  if(!info)return
  q('.sourceAside',dlg)?.remove()
  const stage=q('#shot,#look')
  const line=id?hints[id]||window.fieldTalk?.(id)?.[2]:null
  const utterance=tip||line||(!id&&stage&&lastSource?.closest('#focusCard,#links')?stageHint():null)
  const fallback=['資料の対象と適用日を、目の前の工事と照らし合わせよう。','まず主語は誰かな。次に、対象になる条件と例外を探してみよう。','この施設が対象か、適用範囲の見出しから確認しよう。','誰が、いつ、何をする規定かな？　契約で使う版も見てね。','写真を撮る時点と、記録する項目を読み分けよう。','ここで想定している地形や施設の条件を、現場と比べよう。','どの部材をどう見る？　対象と方法を別々に探そう。','誰が何を報告するか、対象と書類の名前を確かめよう。']
  paint(dlg,g)
  const container=document.createDocumentFragment()
  message(container,utterance||fallback[g]||fallback[0],g,who)
  info.before(container)
 }
 const qid=location.hash.split('/')[1]
 if(q('#siteRef')&&fields[qid])paint(q('#siteRef'),fields[qid])
 window.showFieldExcerpt=(paper,info,v,url,apply)=>{
  const kind=v.revision?1:url.includes('_000773')?8:9
  const note=v.definitionHint?v.definitionHint:kind===8?'この発表でいう施行日には例外があるよ。災害復旧工事の代行制度はすでに施行された部分だよ。':
   v.revision?.startsWith('332AC')?'ここは水道事業者の責務だよ。点検する方法と頻度は施行規則の条件で確かめよう。':hints[v.id]
  q('#docTitle').textContent=v.title
  apply(v.id,note,kind)
  const desc=node('div',v.label,'pieceTitle')
  info.replaceChildren(desc,node('small',v.issuer+'　'+(v.date?v.date+'施行版 ／ ':'')+(v.acquired||'2026年12月26日')+'取得　Web・頁なし'))
  if(v.lead)paper.append(node('p',v.lead,'pieceIntro'))
  for(const [header,text] of v.marks){
   const group=node('section','','sourceQuote')
   group.append(node('b',header),node('mark',text))
   paper.append(group)
  }
  if(v.revision)paper.append(node('small','施行版ID　'+v.revision,'lawStamp'))
  paper.append(node('small','出典　'+v.issuer+'。mitsulabが該当箇所を抜粋し、見出しと改行を整え、赤枠を追加。','lawStamp'))
 }
 window.showFieldPart=(paper,info,v,n,apply)=>{
  const special=v.id==='water',drone=v.id==='drone'
  const note=special?'この表は令和5年の改訂時点。現在の省令は、現場の「基準を見る」で第17条の2を開いてね。':drone?'左の「3次元起工測量」と施工者の「現地確認作業の省人化」をつないで読もう。飛行の手続は別に確認してね。':hints[v.id]
  const publisher=special?'水道施設の点検を含む維持・修繕の実施に関するガイドライン（令和5年3月改訂版）':drone?'関東地方整備局　ICT施工の活用効果③':window.sites.find(s=>s.id===v.id).source
  q('#docTitle').textContent=publisher
  apply(v.id,note,special?6:drone?2:fields[v.id])
  const date=special?'旧省令名を含む改訂当時の参考資料':drone?'令和7年6月27日 ICT導入協議会資料抜粋':window.sites.find(s=>s.id===v.id).updated
  info.replaceChildren(node('div',v.label,'pieceTitle'),node('small',date))
  if(v.id==='coast'&&window.coastDocs?.pages[n]){
   const tips={
    13:'第1章の適用範囲を最初に読もう。離岸堤の括弧内の条件も見てね。',
    21:'巡視と定期点検の位置づけ、一次点検と二次点検の関係がわかるよ。',
    34:'変状がない場合の記録と、離岸堤等の記録の単位に注目しよう。',
    49:'離岸堤の堤体を見よう。点検項目と確認する項目を横にたどって、注1まで読んでね。',
    56:'離岸堤の二次点検の表だよ。前面海底地盤、基礎工、堤体の欄と注記を見比べよう。',
    57:'被覆ブロック型の表だよ。消波ブロック型と混同せず、表題をまず確認しよう。'
   }
   apply('coast',tips[n],6)
  }
  if(v.id==='park'&&window.parkChapters?.[n]){
   const tip={
    28:'ぶらんことすべり台で、動く部分がどう違うかを探そう。',
    30:'遊具だけでなく、利用者の動線と遊具の運動方向を見比べよう。',
    33:'点検整備や部品交換について、最後の段落を見てね。',
    41:'標準使用期間と、材料の経年変化に触れている箇所を探そう。',
    46:'据付けの段階だけでなく、資材搬入時から引き渡しまでを読もう。',
    49:'初期・日常・定期・精密。それぞれ誰が点検するかを確かめよう。'
   }[n]
   apply('park',tip,5)
  }
  if(v.id==='park'&&(n===19||n===20))paper.append(node('p',n===19?'最後の段落は20頁へ続きます。次頁を押して続きを確認してください。':'19頁の最後の段落からの続きです。','pieceIntro'))
  const wrap=node('div','','sourceQuote')
  for(const [f,t] of v.parts){
   const pic=node('img')
   pic.src='根拠資料/現場の原頁/'+f;pic.alt=v.label+'　該当欄の写し'
   pic.onerror=()=>{pic.alt='写しを読み込めません。発行元のPDFで確認してください。'}
   const zoom=node('button','','snippet');zoom.type='button'
   zoom.setAttribute('aria-label','原文の拡大と縮小');zoom.setAttribute('aria-pressed','false')
   zoom.onclick=()=>zoom.setAttribute('aria-pressed',String(zoom.classList.toggle('wide')))
   zoom.append(pic);const scroll=node('div','','snippetView');scroll.append(zoom);wrap.append(scroll)
   const tr=node('div',t,'readCopy');wrap.append(tr)
  }
  wrap.append(node('small','出典　'+publisher+'　PDF '+n+'頁。2026年12月26日取得。mitsulabが文字欄を抜粋して赤枠を追加。下の文は読取り用に整形。画像を押すと拡大できます。','lawStamp'))
  paper.append(wrap)
 }
 let lastSource=null
 const stageHint=()=>q('.framePals:not([hidden])')?.dataset.fact
 const stageGroup=()=>({定検:6,巡回:6,護岸:7,箇所:7,査定:7,積算:5,土量:5,舗装:5,地盤:3,書類:3,鋼橋:3,段階:4,完成:3,吹付:3,地下:2,流域:2,浦山:2}[q('script[data-section]')?.dataset.section]||2)
 document.addEventListener('click',e=>{lastSource=e.target.closest('button,a')},true)
 const shortNote=dlg=>{
  if(!dlg.open||dlg.id==='reader')return
  const title=dlg.querySelector('strong,h2')?.textContent||''
  const g=dlg.matches('.lawSheet')?1:/法第|法施行|規則第/.test(title)?1:/災害査定|災害復旧/.test(title)?7:/写真管理|施工管理/.test(title)?4:/共通仕様書|第[0-9]+編/.test(title)?3:stageGroup()
  let target=dlg.querySelector('.paperView,.docScroll,.pageView,.proofSheet,#sheet,.lawSheet>section')
  if(!target)return
  q('.sourceAside',dlg)?.remove()
  const key=dlg.dataset.paperKey
  const advice=window.paperAdvice?.(key,dlg.dataset.paperNumber)
  const legacy=q('.formTip',dlg)
  if(legacy)legacy.hidden=!!advice
  if(key&&!advice)return
  const s=advice?.note||stageHint()
  if(!s)return
  const frag=document.createDocumentFragment()
  const who=advice?.who||(q('.framePals')?.dataset.who==='1'?'ゲン':'ツギ')
  message(frag,s,advice?.kind||g,who)
  target.before(frag)
 }
 for(const d of document.querySelectorAll('dialog.pavProof,dialog.docPane,#patrolProof,#bankProof,#damEvidence')){
  new MutationObserver(()=>shortNote(d)).observe(d,{attributes:true,attributeFilter:['open','data-paper-number','data-paper-key']})
 }
 const picker=q('input#cursor[type=range],input#sectionTime[type=range]')
 if(picker){
  picker.classList.add('helmetTime')
  const progress=()=>{
   const t=Number(picker.value),end=Number(picker.max),start=Number(picker.min)
   const f=100*(t-start)/Math.max(.001,end-start)
   picker.style.setProperty('--played',Math.max(0,Math.min(100,f)).toFixed(2)+'%')
   picker.setAttribute('aria-valuetext',Math.floor(t)+'秒 ／ 全'+end+'秒')
  }
  progress()
  picker.addEventListener('input',progress)
  const watch=q('#timer,#viewPlayback output')
  if(watch)new MutationObserver(progress).observe(watch,{childList:true,subtree:true,characterData:true})
  new MutationObserver(progress).observe(picker,{attributes:true,attributeFilter:['max']})
  const play=q('#play,#playSection')
  let h=0
  const animate=()=>{
   cancelAnimationFrame(h);progress()
   if(!document.hidden&&play?.textContent.includes('停止'))h=requestAnimationFrame(animate)
  }
  if(play)new MutationObserver(animate).observe(play,{childList:true,subtree:true})
  document.addEventListener('click',()=>requestAnimationFrame(progress))
  window.addEventListener('hashchange',()=>requestAnimationFrame(progress))
 }
})()
