// 地点・工種・学習場面で同じ原文を参照する。並び順は教材用。
;(()=>{
 const pages=window.riverPages
 if(!pages||!window.createHillDesk)return
 const guide=window.revetDesk=window.createHillDesk({
  id:'river',name:'河川・護岸',prefix:'riv',pages,
  groups:[['形式・設計',['purpose','types','spur','scope','toe']],['ブロック工',['link','block','base','dry','wet','joint','drain','concrete','fill']],['遮水シート',['smooth','material','overlap','edge','other','bond','quality']],['点検・巡視',['target','range','tools','drone','sign','patrol']]],
  details:['overlap','edge','block','joint','toe','material'],route:[2,3,4,5,0,1],
  related:[
   ['端部と比べる','edge','接着の条件','bond'],
   ['一般部と比べる','overlap','材料を確認','material'],
   ['共通編への参照','link','建設機械の現場','#field/machines'],
   ['コンクリート施工','concrete','法覆護岸工の種類','scope'],
   ['点検する区間','range','護岸の形式','types'],
   ['材料の品質','quality','シートの種類','other']
  ],note:'黄色は止水材の重なりを示す説明用の着色です。模型は実際の層構成・寸法・施工順を示しません。共通仕様書は関東地方整備局の例です。'
 })
 const create=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;e.textContent=text||'';return e}
 guide.compare=(brief,i)=>{
  if(i===4||i===2||i===3)return
  const tabs=create('div','revetCompare')
  tabs.setAttribute('role','group');tabs.setAttribute('aria-label','同じ視点で護岸の表示を切り替える')
  const names={closed:'表面',cover:'被覆材',sheet:'止水材',earth:'法面'}
  const active=key=>Array.from(tabs.children).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.state===key)))
  for(const [key,name] of Object.entries(names)){
   const b=button(name,'',()=>{window.projectField.showRevet(key);active(key)})
   b.dataset.state=key;tabs.append(b)
  }
  active(i===5?'cover':i>1?'closed':'sheet')
  brief.append(tabs)
 }
 // 河川砂防技術基準 設計編 4.1.2 1)〜3) の定義を模式化。縮尺なし。
 function profiles(){
  const wrap=create('section','revetProfiles')
  const tabs=create('div','revetCompare')
  tabs.setAttribute('role','group');tabs.setAttribute('aria-label','守る場所で護岸の形式を比較')
  const fig=create('div','revetCross'),talk=create('p')
  talk.setAttribute('aria-live','polite')
  const rows=[
   ['高水護岸','高水敷の幅が十分にある複断面の川で、堤防を保護するよ。','M68 30L119 76'],
   ['低水護岸','低水路河岸に注目。堤防を守るために河岸の侵食を防いだり、河岸の侵食や洗掘を抑えたりするよ。','M201 76L244 117'],
   ['堤防護岸','単断面の場合や、高水敷が狭く堤防と低水路河岸を一体で守る必要がある場合だよ。','M68 30L176 117']
  ]
  function show(i){
   const [name,note,path]=rows[i],single=i===2
   Array.from(tabs.children).forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)))
   const ground=single?'M0 78L33 30H68L176 117H332':'M0 78L33 30H68L119 76H201L244 117H332'
   fig.innerHTML='<svg viewBox="0 0 332 135" role="img" aria-label="'+name+'の模式断面。'+note+'"><path fill="#b0dfeb" d="M90 92H332V130H90Z"/><path fill="#d5c3a0" d="'+ground+'V135H0Z"/><path fill="none" stroke="#839763" stroke-width="5" d="'+ground+'"/><path fill="none" stroke="#b34625" stroke-width="8" d="'+path+'"/><g fill="#284a3c" font-size="14" text-anchor="middle"><text x="50" y="18">堤防</text>'+(single?'':'<text x="157" y="65">高水敷</text>')+'<text x="283" y="108">低水路</text></g></svg>'
   talk.textContent='ゲン　'+note
  }
  rows.forEach(([name],i)=>tabs.append(button(name,'',()=>show(i))))
  wrap.append(tabs,fig,create('small','','赤線が護岸です。位置を比べる模式図で、形状や勾配は指定していません。'),talk)
  show(0)
  return wrap
 }
 guide.illustrate=(body,key,bar)=>{
  body.querySelector('.revetProfiles')?.remove()
  if(key==='types')body.insertBefore(profiles(),bar)
 }

 const stages=[
  ['護岸の形式',0,'closed','types','何を守る護岸かな？','purpose'],
  ['工種の照合',2,'closed','scope','ブロック工の規定はどの編？','link'],
  ['法面の準備',0,'earth','smooth','シートを敷く前に何を見る？','fill'],
  ['材料の確認',5,'cover','material','止水材と被覆材の違いは？','other'],
  ['一般部',0,'sheet','overlap','黄色の帯は何を表す？','bond'],
  ['端部の取付',1,'sheet','edge','一般部と同じ幅でいい？','quality'],
  ['表面の目地',3,'closed','joint','目地の位置は何と照合する？','concrete'],
  ['点検と記録',4,'closed','range','根固工を含めてどこを点検する？','sign']
 ]
 if(guide)guide.sceneTitles=stages.map(row=>row[0])
 const button=(text,cls,click)=>{
  const b=create('button',cls,text);b.type='button';b.onclick=click;return b
 }
 const source=key=>{
  const r=pages['riv'+key],a=create('a','hillSource',r.short+' ・ PDF '+r.page+'頁')
  a.dataset.site='river';a.dataset.guardKey='riv'+key;a.href=r.url;return a
 }
 guide.phase=initial=>{
  if(location.hash.split('/')[1]!=='river'||!window.projectField?.model()?.changeRevet)return
  guide.stop()
  const brief=document.querySelector('#field .hillBrief'),head=create('div','revetHead')
  const title=create('strong',''),track=create('input','revetTrack'),nav=create('nav','revetStages')
  const learn=create('div','revetLearn')
  let i=initial
  const leave=()=>{
   history.replaceState(null,'','#field/river')
   window.projectField.overview()
  }
  const prev=button('‹ 前','revetPrev',()=>show(i-1)),next=button('次 ›','revetNext',()=>show(i+1))
  title.setAttribute('aria-live','polite')
  head.append(title,prev,next,button('全景へ','revetBack',leave))
  nav.setAttribute('aria-label','護岸の形式から点検までの8場面')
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
   history.replaceState(null,'','#field/river/step'+(i+1))
   const ask=create('details','revetAsk')
   ask.append(create('summary','','ツギ　'+question),create('p','','ゲン　'+pages['riv'+key].tip))
   learn.replaceChildren(ask,source(key))
   if(i===0)learn.append(profiles())
   const more=create('div','revetFurther')
   more.append(create("small","","併せて確認"))
   if(i===7)more.append(source("target"))
   more.append(source(extra))
   learn.append(more,create('small','cutawayNote','護岸の見方をたどる学習順です。実際の施工手順や断面は契約図書を確認してください。点検は中小河川の要領の適用範囲を先に確認してください。'))
   guide.select(key)
   window.projectField.aim(window.fieldParts3D.river[pt],name,true)
   window.projectField.showRevet(state)
  }
  brief.replaceChildren(head,track,nav,learn);brief.hidden=false
  show(i)
  document.querySelector('#siteScene').scrollIntoView({block:'start',behavior:'instant'})
 }
 const entry=guide.entry
 guide.entry=menu=>{
  entry(menu)
  const btn=button('設計から点検まで ›','revetStart',()=>guide.phase(0))
  const nav=document.getElementById('siteButtons')
  nav.insertBefore(btn,document.getElementById('replay'))
  const m=/^#field\/river\/step([1-8])$/.exec(location.hash)
  if(m)requestAnimationFrame(()=>{if(location.hash===m[0])guide.phase(+m[1]-1)})
 }
})()
