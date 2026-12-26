// 赤枠の座標は写真を除いた資料画像に対する比率。独立した8場面の教材と同じ原文を使う。
;(()=>{
 const rows=window.bankSources
 if(!rows||!window.createHillDesk)return
 const data=[
  ['scope','対象となる河川','この資料が扱うのは、地方自治体が管理する中小河川の応急工事だよ。'],
  ['term','応急本工事と応急仮工事','復旧工事の全部や一部を施工するのが応急本工事。本復旧まで必要最小限の機能を保つ応急仮工事を、この資料では扱っているよ。'],
  ['loss','護岸欠損と被災規模','護岸が途切れた左右を見よう。延長や高さのほかに、被災水位や次の出水で被害が広がるおそれも確認例にあるよ。'],
  ['land','背後地の土地利用','川の奥に家や道路があるね。背後地の使われ方と、重機の配置や資機材の搬入を考える条件を一緒に確認しよう。'],
  ['record','施工前の記録','応急工事で被災状況が見えなくなる場合は、施工前に写真や動画で詳しく残すことが大事だよ。'],
  ['start','着手と災害査定','速やかに復旧すべき箇所では、査定を待たずに応急工事を実施できるよ。原則は施設管理者の責任。防災課への一報も原文で確認しよう。'],
  ['judge','応急工事の必要性','この流れの例では、背後地の浸水、施設の被災程度、被災原因の調査結果などから必要性を判断しているよ。'],
  ['access','進入路と工法の検討','奥に見える道路が使えるかは、模型だけでは決められないね。被災の規模や仕組み、進入路や用地、使える資機材などを踏まえて工法を選ぶよ。'],
  ['bag','大型土のうの例','河岸高が比較的低い場合などの工法例だよ。背面土砂の流出、流速などに対する安定性、資材の耐候性の三つを見てみよう。'],
  ['sheet','吸出し防止材と裏込土','原文の断面図で土のうの背面を見て。吸出し防止材は、裏込土が流れ出して背面に空洞ができるのを防ぐためのものだよ。'],
  ['watch','点検と監視設備','仮施設には本復旧と同じ強度や耐久性を期待できないよ。本復旧まで時間を要する場合は、必要に応じ監視設備や避難判断の基準、連絡網などを整えるんだ。'],
  ['plan','監視・点検計画','チェックリストの例には、監視・点検計画、住家への避難情報などに関する水防体制、監視や記録の機器が並んでいるよ。']
 ]
 const pages={}
 if(rows.length!==data.length)return
 for(const [i,[key,short,tip]] of data.entries()){
  const [page,y,end,label,x,w,word]=rows[i]
  if(page!==[6,7,12,12,12,8,11,14,23,23,18,44][i])return
  const clause=label.startsWith('参考')?'参考資料':'第'+label.charAt(0)+'章'
  pages['fld'+key]={id:'disaster',label:clause+'　'+short,clause,short,tip,page,book:'中小河川における応急工事の留意点（案）令和6年3月',publisher:'国土交通省',category:7,
   stem:'oukyu_kouji_02',printed:'写真を含まない抜粋',excerpt:'根拠資料/ページ/護岸原文'+page+'.png',
   url:'https://www.mlit.go.jp/river/bousai/hukkyu/pdf/oukyu_kouji_02.pdf#page='+page,boxes:[[x,y,w,end-y]],lines:[word]}
 }
 window.floodPages=pages
 const guide=window.floodDesk=window.createHillDesk({
  id:'disaster',name:'護岸の応急復旧',prefix:'fld',pages,
  groups:[['被災状況',['loss','land','record']],['応急工事の判断',['scope','term','judge','start']],['工法・材料',['access','bag','sheet']],['点検・監視',['watch','plan']]],
  details:['loss','land','record','access','bag','watch'],route:[0,1,2,3,4,5],
  related:[
   ['施工前の記録','record','査定を待たずに着手できる場合','start'],
   ['応急工事の必要性','judge','施設の被災程度','loss'],
   ['応急工事の用語','term','町道の例で災害報告へ','災害報告と査定準備.html#report'],
   ['対象となる河川','scope','建設機械を比べる','#field/machines'],
   ['原文の断面図','sheet','進入路と用地','access'],
   ['監視・点検計画の例','plan','工法③の適用例','bag']
  ],note:'自治体の中小河川を想定した架空の被災例です。工法、寸法、袋の個数、機器の配置や安全な立入位置を示すものではありません。'
 })
 const create=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;e.textContent=text||'';return e}
 const qa=[
  '欠けた範囲のほかに何を確認する？','家や道路が見えるのはなぜ大事？','工事で隠れてしまう部分はどうする？',
  '道があるだけで工法は決まる？','大型土のうの背面に何がある？','機器を設置したあとは何を確認する？'
 ]
 guide.compare=(brief,i)=>{
  const dock=create('section','floodDock')
  const tabs=create('div','floodCompare')
  tabs.setAttribute('role','group');tabs.setAttribute('aria-label','同じ視点で被災前後と応急仮工事の例を比較')
  const mode=i===5?'monitor':'treated'
  const names={before:'被災前',loss:'被災時',[mode]:'応急後の例'}
  if(i===4)names.cut='背面を見る'
  const desc=create('p','floodState');desc.setAttribute('aria-live','polite')
  const select=(k,paint=true)=>{
   if(paint)window.projectField.showBank(k==='cut'?'treated':k,k==='cut')
   for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.dataset.state===k))
   desc.textContent=k==='before'?'被災前の模型。護岸が連続しているよ。':k==='loss'?'被災時の模型。護岸の一部が欠けているよ。':k==='cut'?'模型の一部を外したよ。灰色は吸出し防止材、茶色は裏込土。':i===5?'応急後の模型。監視カメラの設置例。':'応急後の模型。大型土のうを使った一例。'
  }
  for(const [k,label] of Object.entries(names)){
   const b=create('button','',label);b.type='button';b.dataset.state=k
   b.onclick=()=>select(k);tabs.append(b)
  }
  select(i<4?'loss':mode,false)
  const ask=create('details','floodAsk'),key=['loss','land','record','access','sheet','plan'][i],r=pages['fld'+key]
  const a=create('a','hillSource','回答の原文　'+r.short+' ・ PDF '+r.page+'頁')
  a.href=r.url;a.dataset.guardKey='fld'+key;a.dataset.site='disaster'
  ask.append(create('summary','','ツギ　'+qa[i]),create('p','','ゲン　'+r.tip),a)
  ask.addEventListener('toggle',()=>{if(ask.open&&i===4&&brief.contains(ask))select('cut')})
  dock.append(tabs,desc)
  const text=brief.querySelector('p')
  text.before(dock)
  if(i<4)text.remove()
  if(i<4){a.remove();brief.insertBefore(ask,brief.querySelector('.hillSource'))}else brief.append(ask)
 }
 // 章の確認箇所を順にたどる。各段階の選択時にカメラ・模型・該当原頁を一緒に変更する。
 // 回転や拡大でラベルの指す部材が変わらないように、投影位置で引出線を更新する。
 let layer
 document.addEventListener('siteview',e=>{
  const d=e.detail
  if(!d?.bankTags?.length){if(layer)layer.hidden=true;return}
  const stage=document.getElementById('siteScene')
  if(!stage)return
  if(!layer){
   layer=create('div','floodParts')
   for(const [i,label] of ['吸出し防止材','裏込土'].entries()){
    const outer=create('div',''),a=source('sheet'),line=create('i','')
    a.className='';a.textContent=label
    a.setAttribute('aria-label',label+'を工法③の断面図で確認する')
    line.setAttribute('aria-hidden','true')
    outer.append(line,a);layer.append(outer)
   }
   stage.append(layer)
  }
  layer.hidden=false
  const w=stage.clientWidth,h=stage.clientHeight
  Array.from(layer.children).forEach((node,j)=>{
   const {x,y}=d.bankTags[j],line=node.firstElementChild,label=node.lastElementChild
   node.hidden=x<.055||x>.945||y<.07||y>.93
   if(node.hidden)return
   const u=j?w-label.offsetWidth/2-13:label.offsetWidth/2+13,v=h*(j?.766:.238)
   const dx=x*w-u,dy=y*h-v
   label.style.left=line.style.left=u+'px'
   label.style.top=line.style.top=v+'px'
   line.style.width=Math.hypot(dx,dy)+'px'
   line.style.transform='rotate('+Math.atan2(dy,dx)+'rad)'
  })
 })

 const stages=[
  ['被災前',0,'before','scope','どの川を扱っている？','term'],
  ['被災の規模',0,'loss','loss','欠けた範囲のほかには？','record'],
  ['背後地',1,'loss','land','護岸の奥に何がある？','judge'],
  ['施工前の記録',2,'loss','record','応急工事の前に何を残す？','loss'],
  ['実施の判断',0,'loss','judge','必要性を何から判断する？','start'],
  ['工法の検討',3,'loss','access','道路はどこにつながっている？','scope'],
  ['応急仮工事',4,'treated','bag','この工法例では何に注意する？','sheet'],
  ['点検・監視',5,'monitor','watch','本復旧までの備えは？','plan']
 ]
 if(guide)guide.sceneTitles=stages.map(row=>row[0])
 const button=(text,cls,click)=>{
  const b=create('button',cls,text);b.type='button';b.onclick=click;return b
 }
 const source=key=>{
  const r=pages['fld'+key],a=create('a','hillSource',r.short+' ・ PDF '+r.page+'頁')
  a.dataset.site='disaster';a.dataset.guardKey='fld'+key;a.href=r.url;return a
 }
 guide.phase=initial=>{
  if(location.hash.split('/')[1]!=='disaster'||!window.projectField?.model()?.changeBank)return
  guide.stop()
  const brief=document.querySelector('#field .hillBrief'),head=create('div','floodHead')
  const title=create('strong',''),track=create('input','floodTrack'),nav=create('nav','floodStages')
  const learn=create('div','floodLearn')
  let i=initial
  const leave=()=>{
   history.replaceState(null,'','#field/disaster')
   window.projectField.overview()
  }
  const prev=button('‹ 前','floodPrev',()=>show(i-1)),next=button('次 ›','floodNext',()=>show(i+1))
  title.setAttribute('aria-live','polite')
  head.append(title,prev,next,button('全景へ','floodBack',leave))
  nav.setAttribute('aria-label','被災前から点検・監視までの8場面')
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
   history.replaceState(null,'','#field/disaster/step'+(i+1))
   const ask=create('details','floodAsk')
   ask.append(create('summary','','ツギ　'+question),create('p','','ゲン　'+pages['fld'+key].tip))
   learn.replaceChildren(ask,source(key))
   if(i===6){
    const cut=button('背面を切り開く','netSwitch',()=>{
     const hide=cut.getAttribute('aria-pressed')!=='true'
     cut.setAttribute('aria-pressed',String(hide))
     cut.textContent=hide?'背面を閉じる':'背面を切り開く'
     window.projectField.showBank('treated',hide)
    })
    cut.setAttribute('aria-pressed','false')
    learn.append(cut)
   }
   const more=create('div','floodFurther')
   more.append(create('small','','併せて確認'),source(extra))
   learn.append(more,create('small','cutawayNote','応急仮工事の例を読むための順序です。実際の施工手順や工法、配置、必要な手続は、この模型から決められません。'))
   guide.select(key)
   window.projectField.aim(window.fieldParts3D.disaster[pt],name,true)
   window.projectField.showBank(state)
  }
  brief.replaceChildren(head,track,nav,learn);brief.hidden=false
  show(i)
  document.querySelector('#siteScene').scrollIntoView({block:'start',behavior:'instant'})
 }
 const entry=guide.entry
 guide.entry=menu=>{
  entry(menu)
  const btn=button('被災から点検まで ›','floodStart',()=>guide.phase(0))
  const nav=document.getElementById('siteButtons')
  nav.insertBefore(btn,document.getElementById('replay'))
  const m=/^#field\/disaster\/step([1-8])$/.exec(location.hash)
  if(m)requestAnimationFrame(()=>{if(location.hash===m[0])guide.phase(+m[1]-1)})
 }
})()
