;(()=>{
 const $=s=>document.querySelector(s),el=(tag,txt='',cl='')=>{const n=document.createElement(tag);n.textContent=txt;if(cl)n.className=cl;return n}
 const labels=['全分野','国の法令・政令・省令','国土交通省などの技術基準','土木工事共通仕様書','施工管理基準・写真管理基準','設計基準・技術指針','点検要領・維持管理マニュアル','国の災害復旧関係資料']
 const books=window.bookList||[],meta=new WeakMap(),urls=new Map(),idx=new Map()
 const base=u=>u.split('#')[0],simple=x=>x.normalize('NFKC').toLowerCase().replace(/\s/g,'')
 const byFile=new Map()
 for(const [u,v] of Object.entries(window.copies||{})){
   if(!v.file)continue
   idx.set(base(u),v)
   byFile.set(v.file,base(u))
 }
 for(const b of books)for(const v of b.versions){if(v.url)urls.set(v.url,{b,v})}
 const link=(url,text,obj)=>{
   if(!url)return el('span',text,'historyOnly')
   const a=el('a',text);a.href=url;if(obj)meta.set(a,obj);return a
 }
 const sources=window.sourceWatch?.sources||{}
 const watch=b=>{
  const law=b?.versions.find(v=>v.current)?.url?.match(/law\/([A-Z0-9]{15})/)?.[1]
  const checks=(b?.versions||[]).filter(v=>v.current&&v.url).map(v=>sources[base(v.url)])
  const flag=checks.find(r=>r?.failed||r?.changed)
  if(flag)return flag
  return law?sources['https://laws.e-gov.go.jp/api/2/law_revisions/'+law+'?response_format=json']:sources[b?.index]||sources[b?.index?.replace(/ijikanri_sabo\/$/,'ijikanri_sabo/index.html').replace(/hukkyu\/index.html$/,'hukkyu/')]
 }
 function labelOf(b){
  const r=watch(b)
  if(r?.failed)return '照会失敗・保存版'
  if(r?.mismatch)return '施行版に差異あり'
  if(r?.changed)return '更新候補あり'
  return '最新掲載（照合時）'
 }
 const lib=$('#library')
 if(lib){
  const field=$('#bookTools input');let g=0
  function render(){
   const q=simple(field.value);lib.replaceChildren()
   let count=0,n=0
   labels.forEach((label,i)=>{
    const btn=$('#bookTypes').children[i]
    btn.setAttribute('aria-pressed',i===g)
    if(!i||g&&g!==i)return
    const area=el('section');area.dataset.docGroup=i;area.append(el('h2',label))
    for(const b of books.filter(x=>x.group===i)){
     const guide={
       '公共土木施設災害復旧事業費国庫負担法':['restore','原形復旧・従前の効用・適用除外','原形復旧と適用範囲'],
       '公共土木施設災害復旧事業費国庫負担法施行令':['report','災害報告・設計単価・歩掛・国庫負担申請・事前協議','町長の災害報告と事前協議'],
       '公共土木施設災害復旧事業費国庫負担法施行規則':['design','目論見書・設計書・平面図・横断面図・災害状況報告・別記様式','申請書類と横断図の照合']
     }[b.title]
     const all=simple([b.title,b.intro,label,guide?.[1]||''].join(' ')).includes(q)
     const old=b.versions.filter(v=>!v.current&&(all||simple([v.date,v.page,v.note].join(' ')).includes(q)))
     const latest=b.versions.filter(v=>v.current)
     if(!all&&!old.length&&!latest.some(v=>simple([v.date,v.page,v.note].join(' ')).includes(q)))continue
     count++;n+=latest.length+old.length
     const art=el('article');art.append(el('h3',b.title),el('p',b.intro))
     for(const v of latest){
      const row=el('div','','recent')
      row.append(el('b',labelOf(b)),link(v.url,v.date,{b,v}),el('small',v.page||''))
      art.append(row)
      const state=watch(b)
      if(state?.failed||state?.changed){
       row.dataset.docGroup=7
       art.append(link('基準とお知らせ.html#news','変更・照会状況を確認してください'))
      }
      if(v.note&&v.note!==b.intro&&!b.intro.startsWith(v.note))art.append(el('p',v.note,'vnote'))
     }
     if(old.length){
      const more=el('details'),list=el('ul')
      more.open=!!q||g!==0&&old.length<6
      more.append(el('summary','旧版・改正履歴　'+old.length+'件'),list)
      for(const v of old){
       const li=el('li');li.append(link(v.url,v.date,{b,v}),el('span',(v.page||'')+'　'+(v.note||'')));list.append(li)
      }
      art.append(more)
     }
     if(b.index)art.append(link(b.index,'発行元の掲載情報',{b}))
     if(guide){
      const target=guide[0]==='design'&&/横断|平面/.test(q)?'section':guide[0]==='report'&&/歩掛|設計単価|協議/.test(q)?'price':guide[0]==='restore'&&/適用除外/.test(q)?'road':guide[0]
      const row=el('p'),jump=link('災害報告と査定準備.html#'+target,'町道の3D例　'+guide[2]+' →')
      jump.dataset.assessmentGuide=target;row.append(jump);art.append(row)
     }
     area.append(art)
    }
    if(area.children.length>1)lib.append(area)
   })
   $('#bookCount').textContent=count+'項目・掲載履歴 '+n+'件'
   if(!count)lib.append(el('p','該当する資料がありません。検索語か分野を変えてください。'))
  }
  labels.forEach((t,i)=>{let btn=el('button',t);btn.dataset.docGroup=i;btn.onclick=()=>{g=i;render()};$('#bookTypes').append(btn)})
  field.oninput=render;render()
  $('#bookTools').append(link('#ref','条番号から探す →'))
  $('#ref h1').after(link('#books','資料集と版の履歴を見る →'))
  $('#law h1').after(link('#books','資料集と版の履歴を見る →'))
 }
 const dlg=el('dialog');dlg.id='reader';dlg.setAttribute('aria-labelledby','docTitle')
 dlg.innerHTML='<div class="readerHead"><span>原本と照らし合わせる</span><button autofocus>閉じる ×</button></div><div class="readBody"><h2 id="docTitle"></h2><div class="readInfo"></div><div class="readPaper"></div><div class="readFoot"></div></div>'
 document.body.append(dlg)
 const body=$('#reader .readBody'),paper=$('#reader .readPaper'),info=$('#reader .readInfo'),foot=$('#reader .readFoot')
 let seq=0
 $('#reader button').onclick=()=>dlg.close()
 dlg.addEventListener('click',e=>{if(e.target===dlg&&e.clientX<dlg.getBoundingClientRect().left)dlg.close()})
 dlg.addEventListener('close',()=>{if(dlg.open)return;seq++;paper.replaceChildren();foot.replaceChildren();document.documentElement.classList.remove('reading')})
 window.addEventListener('hashchange',()=>dlg.close())
 const cache=new Map()
 window.readPages=x=>{document.currentScript.pages=x}
 function read(key){
   if(!cache.has(key))cache.set(key,new Promise(ok=>{
    if(!key||!/^[-.一-龥ぁ-んァ-ヶa-zA-Z_0-9]+$/.test(key)||key.includes('..'))return ok(null)
    const s=el('script');s.src='根拠資料/ページ/'+encodeURIComponent(key)+'.js'
    s.onload=()=>{ok(s.pages);s.remove()};s.onerror=()=>{ok(null);s.remove()};document.head.append(s)
   }))
   return cache.get(key)
 }
 function excerpt(str,keyword,oneLine=false,scroll=true){
  const box=el('div','','quoted')
  const lines=str.trim().replace(/\n{3,}/g,'\n\n').split('\n')
  const pos=keyword?lines.findIndex(x=>simple(x).includes(simple(keyword))):-1
  if(pos<0)box.textContent=lines.join('\n')
  else{
   let end=pos+1
   while(!oneLine&&end<lines.length&&end-pos<8&&lines[end].trim()&&!/^\d+-\d+-\d+-\d+\s/.test(lines[end].trim()))end++
   box.append(el('span',lines.slice(0,pos).join('\n')),el('mark',lines.slice(pos,end).join('\n')),el('span',lines.slice(end).join('\n')))
  }
  paper.append(box)
  if(pos>=0&&scroll)requestAnimationFrame(()=>{if(seq&&dlg.open&&box.isConnected)body.scrollTop+=Math.max(0,box.querySelector('mark').getBoundingClientRect().top-innerHeight*.49)})
 }
 // 河川砂防技術基準 設計編 令和8年1月統合版。見出しではなく本文を示す。
 // 読み込んだローカル写しの版と行の内容が合うときだけ囲う。
 function waterExcerpt(item,n,str){
  const ranges={
   13:[[7,15,'高規格堤防'],[24,25,'河川外に流出']],
   65:[[10,14,'堤防を保護']],
   104:[[9,14,'帯工']],
   140:[[9,13,'可動堰']],
   196:[[16,21,'魚道の規模']],
   200:[[10,16,'堤体内に函渠']],
   244:[[10,15,'水門と堰との区別'],[16,20,'堤体内に']],
   343:[[5,9,'排水機場設計の基本'],[22,29,'吸水槽の形状']],
   358:[[12,20,'ダム型式は、堤体材料から'],[32,34,'諸条件を総合的に検討']]
  }[n]
  const lines=str.trim().replace(/\n{3,}/g,'\n\n').split('\n')
  const checked=window.copies?.[item.url]?.hash==='dbb63058e3b8cc063f74938a464b6ba782adcb97caf099c7481364d604bcec38'
  if(!checked||!ranges?.every(([i,j,key])=>lines[j]&&lines.slice(i,j+1).join('').replace(/\s/g,'').includes(key))){
   paper.append(el('p','版と該当箇所の照合が必要です。赤枠を省略しました。'))
   excerpt(str,null);return
  }
  const block=el('div','','quoted waterQuote')
  for(const [i,j] of ranges)block.append(el('mark',lines.slice(i,j+1).join('\n')))
  const view=el('details'),text=el('div',lines.join('\n'),'quoted')
  view.append(el('summary','この頁の本文全体を読む'),text)
  paper.append(block,el('small','国土交通省の原本から該当行を抜粋。改行を整理し、mitsulabが赤枠を付けています。図表と前後の条件は公式原本で確認してください。'),view)
 }
 // 保存済みの第1・2項の原頁から、現場で選択した項だけを抜き出す。
 function roadSheet(a,item,stem,u){
  const part=Number(a.dataset.roadPart)
  if(!a.classList.contains('hillSource')||!part||!['515-7','508-52'].includes(stem))return item
  const drain=stem==='515-7',first=drain&&part===1
  const hash=drain?'4d2ba1b25e03a5e419a0347f24fb67ae31f540144bc7361092b6c85cfc7a6b83':'b9677d1cb26489d9c19cb64a37fa77434563274d9280ec4588c34879a0099ba9'
  const t=item.lines.join(''),i=t.indexOf(drain?'1.水路勾配':'1.一般事項'),j=t.indexOf(drain?'2.継目部の施工':'2.管渠等周辺の締固め')
  if(window.copies?.[u]?.hash!==hash||i<0||j<=i||part>2)return null
  const range=first?[18.23,26.03]:drain?[26.23,32.14]:[38.13,44.09]
  const [left,,width]=item.boxes[0]
  return {...item,label:(drain?'10-1-10-3':'1-2-4-4')+(first?' 第1項':' 第2項'),lines:[first?t.slice(i,j):t.slice(j)],boxes:[[left,range[0],width,range[1]-range[0]]]}
 }
 async function show(a){
  const local=a.protocol==='file:'||a.origin===location.origin&&a.href.includes(encodeURIComponent('根拠資料'))
  const file=decodeURIComponent(a.pathname.split('/').pop())
  const saved=local&&!a.hash&&Object.keys(window.sourceNotes||{}).find(url=>window.copies?.[url]?.file===file)
  const u=saved||(local&&byFile.has(file)?byFile.get(file)+a.hash:a.href)
  const src=base(u),exact=meta.get(a)||urls.get(u),b=exact?.b,v=exact?.v
  const s=window.sites?.find(x=>x.id===(a.dataset.site||location.hash.split('/')[1])&&x.url===u)||window.sites?.find(x=>x.url===u)
  const key=idx.get(src)?.file||(local?file:null)
  const lawAt=u.match(/#Mp-At_([\d_]+)/)?.[1]
  let n=Number(u.match(/#page=(\d+)/i)?.[1]||v?.page?.match(/PDF\s*(?:p\.)?\s*(\d+)/i)?.[1]||1)
  const clause=a.dataset.clause||a.textContent.match(/\d+-\d+-\d+-\d+/)?.[0]||a.closest('.line')?.textContent.match(/\d+-\d+-\d+-\d+/)?.[0]||s?.section?.match(/\d+-\d+-\d+-\d+/)?.[0]
  const hyd=window.riverGuideItems?.find(i=>i.url===u&&i.id===location.hash.split('/')[1])
  const related=window.sites?.flatMap(x=>x.extra||[]).find(x=>x.url===u && (!clause||x.name.includes(clause)))
  const id=++seq
  const primary=s?.url===u&&!a.dataset.keyword&&(!clause||s.section.includes(clause))
  const damBook=a.dataset.damBook
  const mode=damBook==='design'?5:damBook==='index'?6:hyd?.group==='河川'&&key==='sekkei_all_2026.pdf'?5:b?.group||(primary&&window.fieldType?.(s.id))||(/laws.e-gov.go.jp/.test(src)?1:0)
  const guide=()=>{
   if(!v||!b)return
   if(!v.current)return 'これは旧版だよ。現場の契約や、判断する日の施行版と取り違えないでね。'
   const title=b.title
   if(/国管理|国が管理/.test(title))return 'ここは国が管理する施設の資料。目の前の施設の管理者と、使う要領を確かめよう。'
   if(/橋、高架/.test(title))return 'この橋の設計に着手したのはいつかな？　改定通知の適用時期と、別添の適用範囲を照らそう。'
   if(/災害復旧事業査定方針/.test(title))return 'この災害が方針の対象か、個別の通知を探そう。前査定と後査定の違いは第十一を見てね。'
   if(/トンネル構造による河川/.test(title))return 'このトンネルに流れるのは川だよ。川を新設する場合の設計か、適用範囲で確認しよう。'
   if(/写真管理/.test(title))return '次の作業で何が隠れるかな。対象工種の撮影項目と、いつ撮るかを照らそう。'
   if(/施工管理/.test(title))return '何を測った値かな？　対象工種と測定項目を見つけてから、規格値を読もう。'
   if(/共通仕様書/.test(title))return 'この現場の発注者と契約で指定された版を確認してから、工種ごとの編に進もう。'
   if(/点検要領/.test(title))return '目の前の施設と「'+title.split('定期点検')[0].split('点検要領')[0]+'」の対象範囲を照らそう。担当する管理者も確かめてね。'
   if(b.group===1){
    const clause=v.page?.match(/第[0-9０-９]+条(?:の[0-9０-９]+)?/)?.[0]
    const tips={
     道路法:'舗装の傷みを見つけた場面を考えよう。第42条で、誰が何を維持し、修繕するのかを読んでね。',
     道路法施行令:'普段の見回りと傷みを見つけた後の対応。道路法の維持・修繕をここで具体的に読もう。',
     道路法施行規則:'今見ている橋はどの規定の対象かな？　点検の方法と頻度の条件を確かめよう。',
     水道法:'水道管を設け、管理するのは何のためかな？　第1条で、水道法の目的から読もう。',
     下水道法:'このまちの下水道を思い浮かべて。第1条の公共下水道・流域下水道・都市下水路を見分けよう。',
     砂防法:'沢の施設を指しながら、条文でいう砂防設備の定義を確かめよう。',
     河川法:'川の中で造る、造り替える、取り除く。第26条の対象となる場所と行為、許可の条件を読もう。',
     公共土木施設災害復旧事業費国庫負担法:'この施設の被災前の姿を思い浮かべて。原形に復旧するという言葉を、定義と見比べよう。'
    }
    return tips[title]||((clause?clause+'で':'本文で')+'「'+title+'」が扱う場面を探そう。'+b.intro.split('。')[0]+'。')
   }
   const term=title.split(' ').pop().replace(/河川砂防技術基準　/,'')
   if(b.group===7)return 'この被災箇所に使えるかな？　「'+term+'」の対象施設や災害、所管を確認しよう。'
   return '図面と照らしてみよう。「'+term+'」が扱う施設や条件に、この現場は当てはまるかな？'
  }
  const applyPoint=(which,tip,color=mode)=>window.applyReadingPoint?.(dlg,which,tip||(!which&&guide()),color)
  applyPoint(primary?s.id:null,null)
  $('#docTitle').textContent=hyd?.name||b?.title||s?.source||a.closest('article')?.querySelector('h2')?.textContent||a.textContent.replace('↗','')
  info.replaceChildren();paper.replaceChildren();foot.replaceChildren()
  if(related&&window.mountainKeys?.[u]){info.append(el('p',related.name+' ｜ PDF '+n+'頁'));$('#docTitle').textContent=key.startsWith('gijutu')?'林野庁「治山技術基準（総則・山地治山編）」':'関東地方整備局「土木工事共通仕様書」'}
  else if(hyd)info.append(el('p',hyd.page))
  else if(v)info.append(el('b',(v.current?labelOf(b)+'　':'旧版　')+v.date),el('p',v.page||''),el('p',v.note||''))
  else if(b)info.append(el('p',b.intro))
  else if(s)info.append(el('b',s.updated),el('p',s.section))
  const lawId=u.match(/laws[.]e-gov[.]go[.]jp\/law\/([A-Z0-9]{15})/)?.[1]
  const lawState=lawId?sources['https://laws.e-gov.go.jp/api/2/law_revisions/'+lawId+'?response_format=json']:null
  const docState=sources[src]
  const monitor=[docState,lawState,b&&watch(b)].filter(Boolean)
  const flagged=monitor.find(r=>r.failed||r.mismatch||r.changed)
  const heading=dlg.querySelector('.readerHead span')
  const review=(msg)=>{
   heading.textContent='要再確認　保存版を表示中'
   const warning=el('div',msg,'editionWarning')
   warning.setAttribute('role','status');warning.style.cssText='background:#fff0d6;color:#7b3208;padding:10px 12px;font-weight:700;border-left:4px solid #b04412;margin:8px 0'
   body.insertBefore(warning,body.firstChild)
  }
  dlg.querySelector('.editionWarning')?.remove()
  heading.textContent='原本と照らし合わせる'
  if(flagged)review(flagged.failed?'直近の照会で取得できませんでした。前回保存した資料です。公式原本を確認してください。':flagged.mismatch?'施行版に差があります。現在適用される条文はe-Govで確認してください。':flagged.kind==='pdf'?'公式PDFと保存版のファイルが異なります。変更箇所と適用日は発行元で確認してください。':'掲載先または改正履歴に変更候補があります。公式原本と施行・適用日を確認してください。')
  const direct=link(u,'公式原本に移動（同じタブ）');direct.dataset.direct='true'
  foot.append(el('small','出典　'+u),direct,el('p','表示はmitsulabによる抜粋・整形です。改行、図表、読み仮名は原本と異なる場合があります。適用日と原文は必ず発行元で確認してください。'))
  if(!dlg.open)dlg.showModal();document.documentElement.classList.add('reading');body.scrollTop=0
  const loading=el('p','該当箇所を読み込んでいます。');paper.append(loading)
  const alert=window.fieldLibrary?.news.find(item=>item.id===a.dataset.noticeKey&&item.pageUrl===u)
  if(alert){
   $('#docTitle').textContent=alert.title
   info.replaceChildren(el('b',alert.issuer+'　'+alert.kind),el('p',alert.dateType+'　'+alert.date+' ／ PDF '+alert.page+'頁（全'+alert.pages+'頁）'),el('p',alert.section))
   const status=sources[alert.url]
   if(!flagged&&(!status||status.sha256!==alert.sha256))review('原本との一致は未確認です。以下は照合時の保存版です。')
   const directory=sources[alert.indexUrl]
   if(!dlg.querySelector('.editionWarning')&&(directory?.changed||directory?.failed))review('掲載一覧に変更候補または取得失敗があります。発行元の最新版を確認してください。')
   applyPoint(null,alert.tip,8)
   const quote=el('section',null,'sourceQuote')
   // 長い書誌事項でもひと言と原文が続いて読めるようにする
   const speaker=dlg.querySelector('.sourceAside')
   if(speaker)info.after(speaker)
   quote.append(el('b',['waterRecovery','disasterPolicy'].includes(alert.id)?'原文の冒頭部分　続きは下の該当行へ':'原文の抜粋'),el('mark',alert.quote))
   paper.replaceChildren(quote,el('p',alert.note),el('small','出典　国土交通省。'+alert.checkedAt+' 照合。空白・改行を整理し、赤枠を追加。','lawStamp'))
   const view=el('details','','exactQuote'),summary=el('summary','原本の該当行を見る　PDF '+alert.page+'頁')
   const img=el('img'),frame=el('div'),toggle=el('button','拡大する')
   img.alt='原本の該当行。上の抜粋の前後を含みます。'
   img.onerror=()=>{frame.textContent='写しを表示できません。公式原本のPDF '+alert.page+'頁をご確認ください。';toggle.hidden=true}
   frame.tabIndex=0;frame.setAttribute('aria-label','原本の該当行。拡大時は横にスクロール')
   frame.append(img);view.append(summary,frame,toggle,el('small','国土交通省の原本から該当行を切り出し、mitsulabが赤枠を追加。前後の条件は原本で確認してください。'))
   view.ontoggle=()=>{if(view.open&&!img.hasAttribute('src'))img.src='根拠資料/通知の原文/'+alert.id+'.png'}
   toggle.onclick=()=>{const zoom=frame.classList.toggle('wide');toggle.textContent=zoom?'全体を表示':'拡大する';frame.scrollLeft=zoom?Math.max(0,(img.clientWidth-frame.clientWidth)*.08):0}
   quote.after(view)
   const terms=link('https://www.mlit.go.jp/link.html','国土交通省の利用条件');terms.dataset.direct='true'
   const home=link(alert.indexUrl,'発行元の掲載一覧で改定を確認');home.dataset.direct='true';foot.append(home,terms)
   return
  }
  if(primary&& !window.fieldLibrary)foot.append(link('基準とお知らせ.html#map/'+s.id,'この現場の関係図と国のお知らせへ'))
  const caption=idx.get(src)?.caption
  if(caption){
   $('#docTitle').textContent=caption
   info.replaceChildren(el('p',a.textContent+'　｜　2026年12月26日取得'))
  }
  if(key==='gijutu_kijun-65.pdf'&&[60,61].includes(n)){
   const wrap=el('div','','proofSheet'),sheet=el('div'),img=el('img'),mark=el('i')
   const [x,y,width,h]=({fill:[9,18.8,49.6,59.7],cut:[39.4,19.6,53.8,72.6],soil:[4.4,9,90.6,82],all:[4.4,9,90.6,82]})[a.dataset.area||'all']
   Object.assign(mark.style,{left:x+'%',top:y+'%',width:width+'%',height:h+'%'})
   img.alt='林野庁　のり面保護工選定フローチャート（その'+(n-59)+'）'
   img.src='根拠資料/ページ/林道選定'+n+'.png'
   sheet.append(img,mark);wrap.append(sheet)
   const button=el('button','拡大して読む')
   button.onclick=()=>{const large=sheet.style.width!=='1790px';sheet.style.width=large?'1790px':'100%';button.textContent=large?'全体を表示':'拡大して読む';wrap.scrollLeft=large?mark.offsetLeft:0;wrap.scrollTop=large?mark.offsetTop:0}
   paper.replaceChildren(el('p','林道の標準的な選定例です。第5章59頁の適用条件と地域の選定方法も確認してください。赤枠は教材で重ねています。'),button,wrap)
   return
  }
  if(key==='gijutu_kijun-66.pdf'){
   paper.replaceChildren(el('p','林野庁「治山技術基準の参考」正誤表（令和8年2月20日）PDF 1頁。第2編 第5章 5－2－4 落石防護工の高さ。訂正前後の図の取り違えを防ぐため、図と数値は転載していません。下の公式原本で改訂後の図を確認してください。'))
   return
  }
  if(s?.id==='sewer'&&primary&&Date.now()>=Date.parse('2027-01-12T00:00:00+09:00')){
   applyPoint(null,'施行日を過ぎたよ。新しい条文と適用条件を必ず原本で確認しよう。',1)
   paper.replaceChildren(el('p','施行後の原文を再照合するまで旧版の抜粋を非表示にしています。'));return
  }
  const system=a.dataset.definition
  const law=window.conduitSources?.laws?.[system]
  if(law&&law.url===u&&['water','sewer'].includes(system)&&window.showFieldExcerpt){
   const top=system==='water',part=top?'8':'1-2'
   const def={title:law.law,label:top?'第3条（水道施設の定義）':'第2条（下水道の定義）',
    date:law.since,revision:law.revision,issuer:'e-Gov法令検索',
    marks:[[top?'第8項':'第1項第2号',law.parts[part]]],
    definitionHint:top?'浄水や配水の施設がどこに並ぶかな。管理する人の条件と除外も確かめてね。':'排水施設と処理施設の関係を見よう。括弧の中には除外される施設もあるよ。'}
   paper.replaceChildren();window.showFieldExcerpt(paper,info,def,u,applyPoint);return
  }
  const shelf=a.dataset.guardKey?.startsWith("dmx")?window.damPages:a.dataset.guardKey?.startsWith("riv")?window.riverPages:a.dataset.guardKey?.startsWith('fld')?window.floodPages:a.dataset.guardKey?.startsWith('frs')?window.forestPages:a.dataset.guardKey?.startsWith('sab')?window.saboPages:a.dataset.guardKey?.startsWith('mtn')?window.mountainPages:a.dataset.guardKey?.startsWith('cross')?window.crossPages:a.dataset.guardKey?.startsWith('office')?window.officePages:a.dataset.guardKey?.startsWith('uav')?window.uavPages:window.protectionPages
  const guard=shelf?.[a.dataset.guardKey]
  if(guard&&u===guard.url&&(!v||v.current)){
   paper.replaceChildren()
   $('#docTitle').textContent=guard.book?guard.publisher+'　'+guard.book:guard.id==='drone'?'国土地理院　作業規程の準則':'関東地方整備局　'+(guard.id==='traffic'?'交通安全管理':'工事中の安全確保')
   info.replaceChildren(el('p',guard.label+(guard.printed?'　'+guard.printed:guard.id==='drone'?'':'　冊子1-'+guard.page)+' ・ PDF '+guard.page+'頁'))
   const jump=el('details','','guardIndex')
   const summary=el('summary',guard.id==='dam'?'ダムのほかの項目へ':guard.id==='river'?'護岸のほかの項目へ':guard.id==='disaster'?'応急工事のほかの項目へ':guard.id==='forest'?'治山技術基準のほかの項目へ':guard.id==='sabo'?'砂防編の原文を工種別に選ぶ':guard.id==='mountain'?'山道・法面の原文から選ぶ':guard.id==='bridge'?'この工種の原文を項目別に見る':guard.book?(guard.id==='design'?'設計図書・数量・積算の原文を選ぶ':'提出・立会・納品の原文を選ぶ'):guard.id==='drone'?'地形図・点群のほかの条文を見る':'同じ条のほかの項を見る')
   const list=el('nav');list.setAttribute('aria-label',summary.textContent)
   for(const [k,row] of Object.entries(shelf)){
    if(row.id!==guard.id||guard.id==='bridge'&&row.group!==guard.group)continue
    const target=link(row.url,row.book?row.short+'　'+row.clause:guard.id==='drone'?row.short+'　'+row.label.split(' ').pop():row.label.split(' ').slice(1).join(' '))
    target.dataset.guardKey=k;target.dataset.site=row.id
    if(row===guard)target.setAttribute('aria-current','true')
    list.append(target)
   }
   jump.append(summary,list);info.append(jump)
   if(a.closest('.guardIndex'))summary.focus({preventScroll:true})
   applyPoint(guard.id,guard.tip,guard.category||(guard.id==='drone'?2:3))
   window.drawFieldSheet(paper,guard,guard.stem+'-'+guard.page,guard.page)
   direct.href=u
   direct.textContent='発行元の原本へ（同じタブ）'
   const copy=el('button','発行元のURLをコピー');copy.type='button'
   copy.onclick=async()=>{
    try{await navigator.clipboard.writeText(u);copy.textContent='URLをコピーしました'}
    catch{const r=document.createRange();r.selectNodeContents(foot.querySelector('small'));const sel=window.getSelection();sel.removeAllRanges();sel.addRange(r);copy.textContent='選択した出典をコピーしてください'}
   }
   foot.insertBefore(copy,direct)
   return
  }
  const machineKey=a.dataset.machineKey,plant=window.machineDocs?.pages[machineKey]||window.machineDocs?.laws[machineKey]
  if(plant&&plant.url===u&&(!v||v.current)){
   const tip=window.machineTips?.[machineKey]||'山積は山積、平積は平積の行で容量を比べよう。'
   paper.replaceChildren()
   if(plant.revision){
    if(!flagged&&lawState?.version!==plant.revision)review('保存版と施行版の一致を確認できません。e-Govで原文を確認してください。')
    $('#docTitle').textContent=plant.title+'　'+plant.label
    window.showFieldExcerpt(paper,info,{...plant,definitionHint:tip},u,applyPoint)
   }else{
    const spec=plant.stem==='510'
    $('#docTitle').textContent=spec?'関東地方整備局　転圧コンクリート舗装':'国土交通省　低騒音型建設機械指定状況'
    info.replaceChildren(el('p',plant.label+(spec?'　冊子3-106':'')+'　PDF '+plant.page+'頁'))
    applyPoint('machines',tip,spec?3:0)
    window.drawFieldSheet(paper,plant,plant.stem+'-'+plant.page,plant.page)
    // 原頁はローカルの保存版を表示。国交省サイト自体の埋め込みと別窓の自動起動を避ける。
    direct.href=u
    direct.textContent='発行元の原本へ（同じタブ）'
    const copy=el('button','発行元のURLをコピー')
    copy.type='button'
    copy.onclick=async()=>{
     try{await navigator.clipboard.writeText(u);copy.textContent='URLをコピーしました'}
     catch{const range=document.createRange();range.selectNodeContents(foot.querySelector('small'));const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);copy.textContent='選択した出典をコピーしてください'}
    }
    foot.insertBefore(copy,direct)
    foot.append(el('small','国土交通省ウェブサイトの利用条件　https://www.mlit.go.jp/link.html'))
   }
   return
  }
  const marineKey=a.dataset.marineLaw,marine=window.coastDocs?.laws[marineKey]
  if(marine&&marine.url===u&&window.showFieldExcerpt&&(!v||v.current)){
   if(!flagged&&lawState?.version!==marine.revision)review('保存版と施行版の一致を確認できません。e-Govで原文を確認してください。')
   const hint=a.closest('.hillBrief')?.querySelector('p')?.textContent?.replace(/^(ツギ|ゲン)\s*/,'')
   const tips={shore:'突堤と離岸堤が出てくるね。施設名だけで決めず、海岸保全区域と目的を確かめよう。',outer:'第5項の柱書と第2号を読もう。防波堤のほかに突堤も挙がっているよ。',moor:'第5項の柱書から読もう。桟橋と船揚場は、どちらも第3号の係留施設に並んでいるよ。'}
   paper.replaceChildren();window.showFieldExcerpt(paper,info,{...marine,definitionHint:hint||tips[marineKey]},u,applyPoint);return
  }
  const landKey=a.dataset.landKey,land=window.landDocs?.[landKey]
  if(land&&land.url===u&&window.showFieldExcerpt&&(!v||v.current)){
   if(!flagged&&(!lawState||lawState.version!==land.revision))review('保存した施行版と照会記録の一致を確認できません。e-Govで適用条文を照合してください。')
   const part=a.dataset.landPart
   const hints={
    law12:'許可の対象と、ただし書を分けて見よう。所在地と区域も確認しよう。',
    law13:'規制区域と対象工事を確認しよう。政令や規則に触れた括弧の中も大切だよ。',
    law18:'ここは法律の第18条。どの許可と工事が対象になるか、規模・工程の条件と一緒に見よう。',
    order7:'第1項第1号のイ・ロ・ハに続いて、傾斜地の第2号と第2項もあるよ。',
    order15:'崖面とその他の地表面で、どこを対象にしているかを確認しよう。',
    order16:'第7条の透水層と、第16条の排水施設は、条を分けて読もう。',
    order18:'こちらは施行令の第18条。準用する範囲と読み替える箇所を見よう。',
    order23:'冒頭でどの法律の条とつながっているかを確認して、各号の条件を最後まで読もう。',
    order24:'第1項と第2項で示す工程の違いを確かめよう。模型の透水層と混同しないでね。'
   }
   const index=part?land.marks.findIndex(m=>m[0]===part):-1
   if(part&&index<0){paper.replaceChildren(el('p','該当号を確認できません。公式原本で照合してください。'));return}
   const drawLand=all=>{
    paper.replaceChildren();body.scrollTop=0
    const hint=!all&&a.closest('.hillBrief')?.querySelector('p')?.textContent?.replace(/^(ゲン|ツギ)\s*/,'')
    const lead=!all&&index>=0?land.marks.slice(0,index===5?1:2).map(m=>m[1]).join(''):''
    const row={...land,marks:all?land.marks:[land.marks[index]],lead,definitionHint:hint||hints[landKey]}
    window.showFieldExcerpt(paper,info,row,u,applyPoint)
    if(part){
     const toggle=el('button',all?'選んだ箇所へ':'第7条全体を見る','landArticle')
     toggle.type='button';toggle.onclick=()=>drawLand(!all)
     info.append(toggle)
     if(all)paper.querySelectorAll('.sourceQuote')[index]?.setAttribute('aria-current','true')
    }
   }
   drawLand(!part);return
  }
  const portion=window.sourceNotes?.[u]
  if(portion&&(!v||v.current)&&!a.dataset.keyword&&window.showFieldExcerpt){
   paper.replaceChildren()
   if(a.dataset.cityClause&&portion.id==='city'&&portion.revision&&u.endsWith('343AC0000000100#Mp-At_11')){
    const marks=portion.marks.filter(m=>m[0]===a.dataset.cityClause)
    if(marks.length===1){
     const hint=a.closest('.hillBrief')?.querySelector('p')?.textContent?.replace(/^(ゲン|ツギ)\s*/,'')
     window.showFieldExcerpt(paper,info,{...portion,marks,definitionHint:hint},u,applyPoint)
     return
    }
   }
   window.showFieldExcerpt(paper,info,portion,u,applyPoint)
   // 条文は原文の順のまま、今選んだ号へ視線を誘導する。
   if(a.dataset.inspectionClause&&['water','sewer'].includes(portion.id)){
    const active=[...paper.querySelectorAll('.sourceQuote')].find(o=>o.querySelector('b')?.textContent===a.dataset.inspectionClause)
    if(active){
     active.setAttribute('aria-current','true')
     active.querySelector('b').append(el('span','現場で選択中','selectedClause'))
     requestAnimationFrame(()=>{
      if(!active.isConnected||!dlg.open)return
      const bodyBox=body.getBoundingClientRect(),target=active.getBoundingClientRect()
      if(target.bottom>bodyBox.bottom-14)body.scrollTop+=Math.max(0,Math.min(target.bottom-bodyBox.bottom+18,target.top-bodyBox.top-40))
     })
    }
   }
   return
  }
  const version=window.lawExcerpts?.[u]
  const data=version?null:key?await read(key):window.editionFiles?.[src]?await read(window.editionFiles[src]):null
  if(id!==seq||!dlg.open)return
  function draw(){
   paper.replaceChildren();body.scrollTop=0
   if(key==='yobo7_2.pdf'&&a.dataset.inspectionStep&&window.tunnelSheets&&window.drawFieldSheet&&(!v||v.current)){
    const t=window.tunnelSheets
    let part=a.dataset.inspectionStep
    if(!t[part]||t[part].stem!=='yobo7_2')return
    if(t[part].page!==n)part=n===2?'items':'record'
    const source=t[part],page=src+'#page='+n
    const tips={
     scope:'まず対象を確かめよう。頻度と体制の記述も同じ頁にあるよ。',
     state:'方法だけでなく、何の評価に必要な情報を集めるのかを読もう。',
     judge:'施設単位の診断と、次回の定期点検までに検討する措置を見よう。',
     record:'この一文は次の頁に続くよ。「次頁」で記録する項目を見よう。',
     items:'前の頁から続く項目だよ。定期点検実施年月日の括弧内も確かめよう。'
    }
    $('#docTitle').textContent='国土交通省 道路局　道路トンネル定期点検要領（技術的助言）'
    info.replaceChildren(el('p',source.label+'　｜　令和6年3月 ・ PDF '+n+'頁'))
    applyPoint(null,tips[part],6)
    const nav=el('div','','docNav')
    nav.append(el('b','PDF '+n+'頁 ／ 2頁'))
    for(const j of [-1,1]){
     const turn=el('button',j<0?'前頁':'次頁')
     turn.disabled=n+j<1||n+j>2
     turn.onclick=()=>{n+=j;draw()};nav.append(turn)
    }
    direct.href=page;foot.querySelector('small').textContent='出典　'+page
    paper.append(nav);window.drawFieldSheet(paper,source,'yobo7_2-'+n,n)
    return
   }
   if(version){paper.append(el('b','e-Gov 法令検索　該当条文'));excerpt(version);return}
   if(data?.articles){
    const at=lawAt||Object.keys(data.articles)[0]
    $('#docTitle').textContent=data.title
    if(data.articles[at]){
     paper.append(el('b',lawAt?'指定条文':'冒頭の条文'),el('small','　e-Gov 法令検索'))
     let article=data.articles[at]
     if(a.dataset.keyword){
      if(key==='333AC0000000079.xml'&&at==='2')article=article.replace(/ (?=二 下水道 |三 公共下水道 |六 終末処理場 |七 排水区域 )/g,'\n')
      excerpt(article,a.dataset.keyword,true)
     }else excerpt(article,window.mountainKeys?.[u],true)
     return
    }
   }
   if(data?.plain){excerpt(data.plain,a.dataset.keyword);return}
   const text=data?.pages?.[n-1]||data?.extract?.[n]
   if(text?.trim()){
    const bar=el('div','','docNav')
    bar.append(el('b','PDF '+n+'頁'+(data.pages?' ／ '+data.pages.length+'頁':'')))
    if(data.pages)for(const j of [-1,1]){
      const turn=el('button',j<0?'前頁':'次頁')
      turn.disabled=n+j<1||n+j>data.pages.length
      turn.onclick=()=>{n+=j;draw()};bar.append(turn)
    }
    paper.append(bar)
    if(key&&key.endsWith('.pdf')){
     direct.href=src+'#page='+n
     foot.querySelector('small').textContent='出典　'+direct.href
    }
    if(n!==Number(u.split('#page=')[1]||1))applyPoint(null,'頁を移動したよ。見出しと項番号を確かめよう。')
    else applyPoint(primary?s.id:null,null)
    if(damBook==='design'&&key==='sekkei_all_2026.pdf'){
     $('#docTitle').textContent='国土交通省　河川砂防技術基準　設計編'
     info.replaceChildren(el('p','令和8年1月統合版 ・ 第2章 第2節（令和3年10月版）'))
     if(n===358){
      info.append(el('p','2.3 ダムの型式の選定 ・ 冊子347頁'))
      applyPoint(null,'「考え方」の分類と「必須」の選定条件を分けて読もう。')
      const entry=Object.keys(window.copies||{}).find(k=>base(k)===src)
      waterExcerpt({url:entry},n,text)
     }else excerpt(text,null)
     return
    }
    if(damBook==='index'){
     const lines=text.split('\n').map(l=>l.trim().split(/\s{3,}/)[0])
     const start=lines.findIndex(l=>simple(l)==='2.2点検等')
     const section=lines.slice(start,start+4)
     if(n!==2||data.source!==src||data.hash!=='ef776e5c68e2fbe0d3934fc84b54b45401ff6af84c27ca33db22383692a4793c'||
      !['2.2点検等','2.2.1巡視・日常点検','2.2.2臨時点検','2.2.3ダム総合点検'].every((v,i)=>simple(section[i]||'')===v)){
      paper.append(el('p','目次の版と項目を照合できません。公式原本を確認してください。'))
      return
     }
     info.replaceChildren(el('p',(v?.date||'保存版')+' ・ 第2章 第2節 2.2 ・ 目次の左段'))
     applyPoint(null,'ここで分かるのは点検の項目名だよ。実施の条件や方法は公式原本の本文で確認しよう。')
     const box=el('div','','quoted waterQuote')
     box.append(el('mark',section.join('\n')))
     paper.append(box,el('small','国土交通省の目次からmitsulabが見出しを抜粋し、赤枠を追加しました。この画面には点検の手順や判定基準の本文は含まれません。'))
     return
    }
    // 吹付工程の各項は、見出し行から次の項の直前までを元PDF上で囲う。
    const spray=key==='510.pdf'&&a.closest('#focusCard')&&window.spraySheets?.[a.dataset.keyword]
    if(spray&&window.drawFieldSheet){
     if(n===spray.page){
      info.replaceChildren(el('p','第3編　'+spray.label+'　冊子3-'+n+'・PDF '+n+'頁'))
      const lesson=a.closest('#focusCard')
      const point=lesson.querySelectorAll('a[data-keyword]').length===1
       ?lesson.querySelector('.guide span')?.textContent.replace(/^(ゲン|ツギ)\s*/,'')
       :'この場面の「'+spray.lines[0].replace(/^\d+\./,'')+'」を赤枠で確認しよう。'
      applyPoint(null,point,3)
      window.drawFieldSheet(paper,spray,'510-'+n,n)
     }else{
      info.replaceChildren(el('p','前後の頁　PDF '+n+'頁'))
      excerpt(text,null)
     }
     return
    }
    if(key==='512.pdf'&&a.dataset.groyne&&window.drawFieldSheet&&(!v||v.current)){
     const tag=a.dataset.groyne,row=window.groyneSheets?.[tag]
     if(row?.stem==='512'&&row.page===n){
      const hints={
       scope:'突堤・人工岬でどの工種を扱うかを読む欄だよ。施工順序はこの一覧から決められないよ。',
       base:'突堤基礎工に含まれる工種を確認しよう。次頁の第2項以降も原本で読んでね。',
       material:'第1項の捨石と、第2項でふとんかごを用いる場合の中埋用ぐり石を区別しよう。',
       body:'被覆石工と被覆ブロック工は、突堤本体工の中で別々に挙がっているね。',
       start:'第1項は施工箇所の海水について。運搬と据付けの規定は次のページだよ。',
       carry:'部材への損傷や衝撃と、ワイヤーなどで損傷するおそれのある部分の保護を確認しよう。',
       place:'ブロック同士が接するところを見よう。ここは据付け時の段差についての規定だよ。供用後の点検とは分けてね。'
      }
      $('#docTitle').textContent='関東地方整備局　土木工事共通仕様書 第7編 河川海岸編'
      info.replaceChildren(el('p',row.label+'　冊子7-'+n+' ・ PDF '+n+'頁　令和8年3月改定。契約で採用した場合'))
      applyPoint(null,hints[tag],3)
      window.drawFieldSheet(paper,row,'512-'+n,n);return
     }
    }
    if(key==='515.pdf'&&a.dataset.tunnelWork&&window.drawFieldSheet&&(!v||v.current)){
     const tag=a.dataset.tunnelWork,sheet=window.tunnelSheets?.[tag]
     if(sheet?.stem==='515'&&sheet.page===n){
      const tips={
       works:'第6章で扱う工種を見渡そう。ここは施工の順番を指定する箇所ではないよ。',
       entrance:'坑口付工や坑門本体工は、どの工種に含まれているかな。',
       support:'吹付工、ロックボルト工などがどの節にまとまっているかを見よう。',
       lining:'覆工の節にはトンネル防水工もあるよ。支保工と項目を見比べよう。',
       invert:'インバート掘削工と本体工、二つの名前を確かめよう。',
       aux:'裏面排水工と地下排水工は、第7節のどこに並んでいるかな。',
       assist:'ここは掘削補助工の区分だよ。個別の工法の選択は設計図書と原本で確認しよう。',
       supportMat:'材料ごとに参照する規定を分けて読もう。適用する版も確認してね。',
       liningMat:'防水シートと透水性緩衝材について、何を参照するかを探そう。',
       carry:'運搬機械の項で、運搬中に何を避けるよう書かれているかな。'
      }
      $('#docTitle').textContent='関東地方整備局　共通仕様書 第10編 第6章 トンネル（NATM）'
      info.replaceChildren(el('p',sheet.label+'　｜　PDF '+n+'頁 ・ 契約で採用した場合'))
      applyPoint(null,tips[tag],3)
      window.drawFieldSheet(paper,sheet,'515-'+n,n);return
     }
    }
    if(a.classList.contains('hillSource')&&n===Number(u.split('#page=')[1])){
     const line=a.closest('.hillBrief')?.querySelector('p')?.textContent
     if(line)applyPoint(a.dataset.site,line.replace(/^(ゲン|ツギ)\s*/,''),window.fieldType?.(a.dataset.site))
    }
    const part=key==='001991595.pdf'&&window.coastDocs?.pages?.[n]||key==='001751662.pdf'&&window.parkChapters?.[n]||window.sourceParts?.[key?.replace(/\.pdf$/,'')+'-'+n]
    if(part&&window.showFieldPart&&(!v||v.current)&&!a.dataset.keyword){
     window.showFieldPart(paper,info,part,n,applyPoint)
     return
    }
    if(a.dataset.site||location.hash.startsWith('#field/')&&a.closest('#field')){
      const area=a.dataset.site||location.hash.split('/')[1],stem=key?.replace(/\.pdf$/,'')+'-'+n
      const isSpecial=area==='mountain'&&key==='515.pdf'&&(
       n===9&&clause==='10-1-11-4'||n===10&&u.endsWith('#page=10')&&a.closest('#basis')&&!a.dataset.keyword)
      const item=(isSpecial?window.fieldAlternatives:window.fieldSheets)?.[stem]
      if(key?.endsWith('.pdf')){
       direct.href=src+'#page='+n
       foot.querySelector('small').textContent='出典　'+direct.href
      }
      if(item&&item.id===area&&window.drawFieldSheet&&(!clause||item.label.startsWith(clause))){
       const sheet=stem==='515-61'&&a.classList.contains('hillSource')&&window.tunnelSheets?.cut||roadSheet(a,item,stem,u)
       if(!sheet){paper.append(el('p','該当する項の原頁を再照合してください。'));return}
       info.replaceChildren(el('p',sheet.label+'　｜　PDF '+n+'頁'))
       const specialTips={
        '10-1-11-4 落石防止網工 第1・2項':'ここは網の工事。設計図書の方法で設置できない場合の協議先を見よう。',
        '10-1-11-5 第1項':'支柱の根元を見て。地盤をゆるめず、滑らないように定着するんだ。',
        '10-1-11-5 第2項':'初期張力を与えたワイヤロープに、ゆるみがないか見よう。',
        '10-1-11-5 第2・3項':'ロープのゆるみと、Ｈ鋼式の緩衝材を設計図書に基づき設置する話は別の項だよ。',
        '道路橋定期点検要領 6 記録の続き':'橋の下を何が通るかな。記録する項目に「路下条件」があるよ。'
       }
       if(sheet===item&&!(area==='tunnel'&&a.classList.contains('hillSource')))applyPoint(area,specialTips[item.label],window.fieldType?.(area))
       window.drawFieldSheet(paper,sheet,stem,n)
       return
      }
      if(window.fieldSheets?.[stem]?.id===area&&clause&&!item?.label.startsWith(clause)||a.id==='siteRef'&&window.fieldSheets?.[key?.replace(/\.pdf$/,'')+'-'+u.split('#page=')[1]]?.id===area){
       applyPoint(null,'ここは前後の頁だよ。現場と同じ条・項に戻って照らし合わせよう。')
       info.replaceChildren(el('p','PDF '+n+'頁　｜　前後の頁'))
       paper.append(el('p','移動先の頁です。この現場の赤枠はありません。'))
       excerpt(text,null)
       return
      }
    }
    if((key==='yobo7_16.pdf'&&[370,390,400].includes(n))||(key==='yobo7_20.pdf'&&[101,106].includes(n))||(key==='hashikouka.pdf'&&[10,11].includes(n))){
      const img=el('img');img.alt='原本 PDF '+n+'頁';img.src='点検図版/p'+n+'.png';paper.append(img)
    }
    if(hyd?.group==='河川'&&key==='sekkei_all_2026.pdf'){
     if(n===Number(u.split('#page=')[1])){
      applyPoint(null,hyd.point,5)
      waterExcerpt(hyd,n,text)
     }else excerpt(text,null)
     return
    }
    const k=window.mountainKeys?.[src+'#page='+n]
    let kw=a.dataset.keyword||(key==='gijutu_kijun-47.pdf'||k&&n===10?k:null)||clause||k||hyd?.name
    if(key==='yobo7_1.pdf'&&n===1)kw='状態の把握'
    if(['iji_kijun202612.pdf','iji1_1.pdf'].includes(key)&&n===2)kw='3.1 道路巡回'
    let hasSheet=false
    if(['iji_kijun202612.pdf','iji1_1.pdf'].includes(key)){
     // 旧版と現行版の紙面を分離し、頁送り時も参照先を同じ版・同じ頁で保つ。
     const current=key==='iji_kijun202612.pdf',sourceURL=src+'#page='+n
     const copy=el('button','公式URLをコピー'),offline=link('根拠資料/'+key+'#page='+n,'保存したPDFへ（同じ画面）')
     offline.dataset.direct='true'
     copy.onclick=async()=>{try{await navigator.clipboard.writeText(sourceURL);copy.textContent='コピーしました'}catch{copy.textContent='表示されたURLを選択してコピーしてください'}}
     direct.href=sourceURL
     foot.replaceChildren(el('small','出典　国土交通省　'+sourceURL),direct,copy,el('p','mitsulabが該当部分に赤枠を追加。下のテキストは読取り用の抜粋です。実務の前に発行元で原本と改定を確認してください。'))
     if(n<=3){
      const part=current&&n===2&&a.dataset.site==='patrol'?Number(a.dataset.roadPart):0
      const selection=part&&[
       null,['3.1（1）1） 通常巡回',61.86,74.69,'1) 通常巡回は'],
       ['3.1（1）2） 定期巡回',74.68,79,'2) 定期巡回は'],
       ['3.1（1）3） 異常時巡回',78.94,83.29,'3) 異常時巡回は']
      ][part]
      const [label,top,end,word]=selection||[
       null,['1.2　適用の範囲',72.35,81.26,'1.2 適用の範囲'],
       ['3.1　道路巡回の区分',53.02,87.72,'3.1 道路巡回'],
       ['3.2　排水構造物清掃と特別な事情',53.36,66.23,'3) 排水構造物清掃']
      ][n]
      kw=word
      if(selection){
       const lines=text.split('\n')
       const begin=lines.findIndex(line=>simple(line).startsWith(simple(word)))
       const endLine=lines.findIndex((line,i)=>i>begin&&simple(line).startsWith((part+1)+')'))
       const hash='aa056650660472cae43691ac30b24850bc669e2834cdef0b033443da27f53a14'
       if(window.copies?.[u]?.hash!==hash||begin<0||endLine<=begin){
        paper.append(el('p','該当箇所の照合が必要です。公式原本を確認してください。'));return
       }
       kw=null
       info.replaceChildren(el('p','国土交通省　令和8年12月 ・ 直轄国道 ・ '+label+' ・ PDF 2頁'))
       const line=a.closest('.hillBrief')?.querySelector('p')?.textContent
       applyPoint('patrol',line?.replace(/^(ツギ|ゲン)\s*/,''),6)
       const mark=el('mark',lines.slice(begin,endLine).join('\n')),box=el('div','','quoted waterQuote')
       box.append(mark);paper.append(box)
      }
      const row=el('div','','docNav'),sheet=el('div'),pane=el('div'),mark=el('i'),img=el('img')
      const enlarge=el('button','拡大'),locate=el('button','赤枠へ')
      row.append(el('b',label),enlarge,locate)
      Object.assign(pane.style,{height:'46dvh',overflow:'auto',border:'1px solid #a9b9af',marginBottom:'12px'})
      sheet.style.position='relative';pane.tabIndex=0
      img.style.cssText='display:block;width:100%;max-width:none;height:auto;margin:0'
      mark.style.cssText='position:absolute;left:9%;width:82%;outline:2px solid #bd2723;top:'+top+'%;height:'+(end-top)+'%'
      function aim(){pane.scrollTop=mark.offsetTop-12;pane.scrollLeft=mark.offsetLeft-10}
      img.onload=()=>requestAnimationFrame(aim)
      img.alt='国土交通省 維持管理基準（案）'+(current?'令和8年12月':'令和6年6月')+' PDF '+n+'頁'
      img.src='根拠資料/ページ/巡回'+(current?'R812':'')+'原頁'+n+'.png'
      let big=false
      enlarge.onclick=()=>{big=!big;sheet.style.width=big?'1220px':'100%';enlarge.textContent=big?'縮小':'拡大';aim()}
      locate.onclick=aim
      sheet.append(img,mark);pane.append(sheet);paper.append(row,pane);hasSheet=true
      if(selection){
       const route=['','overview','types','rain'][part]
       paper.append(link('道路巡回.html#'+route,'巡回の模型を見る →'))
       return
      }
      if(current&&n>1)paper.append(link(n===2?'道路巡回.html':'側溝と集水ます.html#soil',n===2?'山道の巡回を3Dで見る →':'側溝に土砂が堆積した例を3Dで見る →'))
     }
    }else hasSheet=window.renderSteelPage?.(paper,a,key,n)
    excerpt(text,kw,false,!hasSheet)
   }else if(/\.pdf$/i.test(src)){
    paper.append(el('small','原本のページを表示します。表示できない端末では下の原本リンクでページ番号を確認してください。'))
    const frame=el('iframe');frame.referrerPolicy='no-referrer';frame.title='原本 PDF '+n+'頁';frame.src=src+'#page='+n;paper.append(frame)
   }else if(b?.group===1&&v&&!v.current){
    paper.append(el('p','この版は施行履歴の照合までです。旧条文は未収録です。該当する施行日を発行元で確認してください。'))
   }else{
    const related=books.filter(x=>x.index===u)
    if(related.length){
     paper.append(el('b','この掲載先から探せる資料'))
     for(const book of related)for(const e of book.versions.filter(e=>e.current&&e.url&&e.url!==u))paper.append(link(e.url,book.title+'　'+e.date,{b:book,v:e}))
    }else paper.append(el('p','本文抜粋は未収録です。発行元で該当する見出しを確認してください。'))
   }
  }
  draw()
 }
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');if(!a||a.dataset.direct||a.hasAttribute('download')||a.classList.contains('report'))return
  if(!/\.go\.jp$/i.test(a.hostname)&&!decodeURIComponent(a.pathname).includes('/根拠資料/'))return
  if(a.dataset.periodicIndex&&window.periodicCitation){
   const k=Number(a.dataset.periodicIndex),source=window.periodicSources?.[k]
   if(source?.url===a.href){
    e.preventDefault();e.stopPropagation()
    const open=window.periodicCitation(k)
    open.click()
    return
   }
  }
  e.preventDefault();e.stopPropagation();show(a)
 },true)
})()
