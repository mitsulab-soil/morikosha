;(()=>{
 const $=id=>document.getElementById(id)
 const {laws,pdf,news}=fieldLibrary
 const fmt=n=>n.toLocaleString('ja-JP')
 function el(tag,text,cls){const x=document.createElement(tag);if(text)x.textContent=text;if(cls)x.className=cls;return x}
 function link(url,t,external=false){const a=el('a',t);a.href=url;if(external)a.dataset.direct='true';return a}
 function option(s,k,t){s.add(new Option(t,k))}
 const zones={'橋梁・道路':'bridge inspect road newroad tunnel patrol traffic','山・斜面':'mountain sabo forest land','河川・水辺':'river dam coast pond','まち・上下水道':'city park water sewer','災害復旧':'disaster','設計・発注':'design documents','安全・機械・測量':'safety machines drone'}
 const refs={bridge:'bridgeNotice road',inspect:'bridgeNotice road',road:'roadPermit roadDig',patrol:'roadMaint',traffic:'roadDig',water:'waterRecovery',sewer:'sewerCheck sewerRoad roadSewer roadPermit',sabo:'sabo sabo_law',river:'river',disaster:'waterRecovery bigDisaster disasterPolicy disasterManual novRestoration restoration',design:'bid construction_lvl works',documents:'construction bid',safety:'construction'}
 const labels=['','法令の条文','技術基準','共通仕様書','施工・写真管理','設計・指針','点検・維持管理','災害復旧の手引き','通知・改定','国の解説']
 const tags={waterRecovery:'水道施設の原形復旧',sewerCheck:'腐食と過去の点検記録',sewerRoad:'点検結果の提出資料',bridgeNotice:'改定通知',road:'別添・道路橋示方書',bigDisaster:'改定通知',disasterPolicy:'別添・査定方針',disasterManual:'逐条解説',novRestoration:'追加発表（個別）',restoration:'当初発表（個別）',sabo:'維持管理編の改定',sabo_law:'土砂災害防止対策基本指針',river:'河川トンネルの設計',construction:'公共発注者への通達',roadMaint:'道路占用と維持管理',construction_lvl:'施工時期の平準化',works:'入札・契約の適正化',bid:'入札金額の内訳',roadPermit:'道路占用の申請図書',roadDig:'道路占用の許可',roadSewer:'道路局からの通知'}
 function notice(x,t){
  const a=link(x.pageUrl,t||x.title),state=window.sourceWatch?.sources?.[x.url]
  a.dataset.noticeKey=x.id
  const directory=window.sourceWatch?.sources?.[x.indexUrl]
  const msg=state?.failed?'照会失敗・保存版':state?.changed?'原本に差異・保存版':!state||state.sha256!==x.sha256?'原本の一致を要確認':directory?.changed||directory?.failed?'掲載一覧の再確認が必要':''
  if(msg)a.append(el('small',msg,'reviewNeeded'))
  return a
 }
 const site=$('site'),zone=$('zone')
 for(const key in zones)option(zone,key,key)
 zone.onchange=()=>location.hash='map/'+zones[zone.value].split(' ')[0]
 site.onchange=()=>location.hash='map/'+site.value
 function branch(label,type){
  const x=el('div',null,'branch');x.dataset.docGroup=type;x.append(el('b',label));return x
 }
 function map(id){
  const s=sites.find(x=>x.id===id)||sites.find(x=>x.id==='bridge')
  const group=Object.keys(zones).find(k=>zones[k].split(' ').includes(s.id))
  zone.value=group;site.replaceChildren()
  for(const key of zones[group].split(' '))option(site,key,sites.find(x=>x.id===key).name)
  site.value=s.id
  const top=el('div',null,'origin'),scene=link('index.html#field/'+s.id,s.name+'　›')
  scene.className='scene'
  const speech=el('div');speech.append(el('strong','ゲンのひとこと'),el('div',(s.id==='sewer'&&!s.fact)?s.section:siteReading(s.id)||s.fact))
  top.append(el('i'),speech,scene)
  const graph=el('div',null,'graph')
  const a=branch('関連する法令',1),b=branch(labels[fieldType(s.id)],fieldType(s.id)),c=branch('同じ分野の動き',8)
  const assoc={disaster:['公共土木施設災害復旧事業費国庫負担法施行令','公共土木施設災害復旧事業費国庫負担法施行規則'],inspect:['道路法'],bridge:['道路法施行規則'],machines:['労働安全衛生法'],drone:['測量法']}
  const records=(assoc[s.id]||[]).map(n=>laws.find(x=>x[0]===n))
  a.append(link(s.lawUrl,s.law))
  for(const l of records)a.append(link(l[3],l[0]))
  a.append(el('small','対象施設と管理者、条項の条件を確認。'))
  const source=link(s.url,s.source);source.dataset.site=s.id
  b.append(source,el('small',s.section),el('small',s.updated))
  const list=(refs[s.id]||'').split(' ').map(k=>news.find(x=>x.id===k)).filter(Boolean)
  for(const x of list)c.append(notice(x,tags[x.id]+'　›'))
  if(!list.length)c.append(el('p','この現場に絞った通知の抜粋は未収録です。'))
  c.append(link(s.latest,'発行元の掲載先を確認',true))
  const dirs=Object.entries(window.sourceWatch?.sources||{}).filter(([,r])=>r.sites?.includes(s.id))
  if(dirs.length){
   const more=el('details');more.append(el('summary','関連する公式掲載先'))
   for(const [u,r] of dirs)more.append(link(u,r.title,true))
   c.append(more)
  }
  if(list.length)c.append(el('small','現場の直接の根拠は「'+labels[fieldType(s.id)]+'」を参照。'))
  graph.append(a,b,c)
  $('tree').replaceChildren(top,graph)
 }
 function volume(){
  const rate=Number($('density').value),list=laws.map(([a,b,c])=>[a,b,Math.ceil(c/rate)])
  const sum=l=>l.reduce((s,x)=>s+x[2],0),n=sum(list),total=sum(pdf)+n
  $('total').textContent=fmt(total)+' ページ相当'
  $('sum').textContent='PDF実測 '+fmt(sum(pdf))+' ページ ＋ 法令の文字数換算 '+fmt(n)+' ページ'
  $('scale').replaceChildren();$('legend').replaceChildren();$('titles').replaceChildren()
  const row=(title,count)=>{const r=el('div',null,'lineItem');r.append(el('span',title),el('b',fmt(count)+' 頁'));return r}
  for(const [i,title] of ['国の本省・庁等','関東地方整備局','中国地方整備局','法令（換算）'].entries()){
   const docs=i===3?list:pdf.filter(x=>x[1]===title),v=sum(docs)
   const bar=el('i');bar.style.width=(100*v/total)+'%';bar.dataset.color=i;$('scale').append(bar)
   const item=row(title+'　'+docs.length+(i===3?'件':'冊'),v);item.dataset.color=i;$('legend').append(item)
   $('titles').append(el('h3',title))
   docs.forEach(([name,,count])=>$('titles').append(row(name,count)))
  }
 }
 $('density').onchange=volume
 const category=$('category')
 option(category,'','全分野')
 for(const v of new Set(news.map(x=>x.category)))option(category,v,v)
 function feed(){
  const dest=$('bulletins');dest.replaceChildren()
  const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,'')
  const q=$('findNotice').value.trim().split(/\s+/).map(normalize)
  const selected=news.filter(x=>(!category.value||x.category===category.value)&&q.every(k=>normalize([x.title,x.issuer,x.number,x.category,x.kind,x.note,x.quote,x.section,x.tip,x.date].join(' ')).includes(k)))
  $('matches').textContent=selected.length+' / '+news.length+'件　国土交通省の資料から抜粋　2026年12月26日照合'
  if(!selected.length)dest.append(el('p','一致する資料がありません。分野を「全分野」に戻すか、検索語を減らしてください。'))
  for(const x of selected){
   const item=el('article'),stamp=el('div',null,'stamp')
   stamp.append(el('b',x.category),el('span',x.date+' '+x.dateType))
   if(x.effectiveDate)stamp.append(el('span',x.effectiveDate+' 施行','effective'))
   const info=el('div'),heading=notice(x)
   info.append(el('small',x.kind+' ／ PDF '+x.page+'頁'),heading,el('p',x.note))
   const field=Object.entries(refs).filter(([,keys])=>keys.split(' ').includes(x.id)).map(([id])=>sites.find(s=>s.id===id))
   if(field.length){
    const row=el('div',null,'whereTo');row.append(el('small','関連する現場'))
    for(const area of field)row.append(link('index.html#field/'+area.id,area.name+' ›'))
    info.append(row)
   }
   item.append(stamp,info);dest.append(item)
  }
 }
 function monitor(){
  const box=$('monitor')
  if(!window.sourceWatch){box.textContent='照会記録がありません。各発行元で最新の公表状況を確認してください。';return}
  const {at,sources}=sourceWatch,rows=Object.entries(sources),laws=rows.filter(([,r])=>r.category==='法令'),dirs=rows.filter(([,r])=>r.category!=='法令'&&r.kind!=='pdf'),pdfs=rows.filter(([,r])=>r.kind==='pdf')
  const count=arr=>arr.filter(([,r])=>!r.failed).length
  const warn=rows.filter(([,r])=>r.changed||r.failed)
  const group=(title,open=false)=>{const x=el('details');x.open=open;x.append(el('summary',title));box.append(x);return x}
  const strip=el('div',null,'statusStrip')
  for(const [name,set] of [['国の掲載先',dirs],['法令',laws],['原本PDF',pdfs]]){
   const node=el('div');node.append(el('span',name),el('strong',count(set)+' / '+set.length));strip.append(node)
  }
  const flag=el('div');flag.append(el('span','再確認'),el('strong',warn.length+'件'))
  if(warn.length)flag.className='reviewNeeded'
  strip.append(flag)
  box.append(strip,el('small','取得できた件数 / 照会対象　'+at.slice(0,16).replace('T',' ')+'（日本時間）'))
  function entry(u,r,parent){
   const info=el('div',null,'watchLine')
   const law=r.category==='法令',href=law?'https://laws.e-gov.go.jp/law/'+u.split('/').pop().split('?')[0]:u
   const item=news.find(x=>x.url===u)
   info.append(item?notice(item):link(href,r.title,true))
   if(r.kind==='pdf'&&!r.failed)info.append(el('small',r.changed?'保存した原本と異なります。発行元で変更内容を照合してください。':'保存した原本と一致。新しい版の有無は発行元でも確認してください。'))
   if(r.kind!=='pdf'&&!law&&r.changed&&!r.count&&!r.removedCount)info.append(el('small','掲載ページの内容に変化があります。リンク名とURLに増減はありません。'))
   if(r.sites?.length)for(const id of r.sites){const area=sites.find(s=>s.id===id);if(area)info.append(link('#map/'+id,area.name+'の関係図 ›'))}
   if(r.failed)info.append(el('b','取得失敗 ／ '+(r.at?'前回取得 '+r.at.slice(0,10):'未取得')))
   if(r.changed)info.append(el('b',r.mismatch?'教材と施行日が異なります。原本を確認してください。':'変更候補・教材未反映'))
   if(law&&r.version)info.append(el('small','照会時の施行版　'+r.date+' ／ '+r.version))
   for(const d of (r.upcoming||[]).slice().sort((a,b)=>(a.date||'').localeCompare(b.date||''))) info.append(el('small','照会時に未施行　'+(d.date||'期日要照合')+'　'+d.name))
   if(r.count)info.append(el('small','追加・変更候補 '+r.count+'件（先頭20件まで）'))
   for(const [name,url] of r.added||[])info.append(link(url,name,true))
   if(r.removedCount)info.append(el('small','削除・差替え候補 '+r.removedCount+'件（先頭20件まで）。掲載先から消えたことだけで廃止と判断できません。'))
   for(const [name] of r.removed||[])info.append(el('small','旧掲載　'+name))
   parent.append(info)
  }
  if(warn.length){const d=group('照合が必要な資料',true);for(const [u,r] of warn)entry(u,r,d)}
  const future=laws.filter(([,r])=>r.upcoming?.length)
  const extra=group('照会の内訳と未施行の改正（'+future.length+'法令）')
  extra.className='moreChecks'
  for(const [title,arr] of [['照会時に未施行の改正がある法令',future],['分野別の掲載先',dirs],['保存した原本との比較',pdfs],['法令の施行履歴を確認',laws]]){
   const d=group(title+'　'+arr.length+'件')
   extra.append(d)
   for(const [u,r] of arr)entry(u,r,d)
  }
  extra.append(el('small','開発版の「最新情報を確認して開く.command」で手動照会した時点の記録です。掲載先と法令は初回の記録、PDFは照合済みの保存版と比較します。全件を網羅していません。別URLの新版や適用日は発行元で確認してください。'))
 }
 category.onchange=feed;$('findNotice').oninput=feed
 const views=['map','volume','news']
 function show(){
  const [hash,id]=location.hash.slice(1).split('/'),current=views.includes(hash)?hash:'map'
  for(const section of views)$('panel-'+section).hidden=section!==current
  document.querySelectorAll('nav a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+current?'page':'false'))
  if(current==='map')map(id)
  if(current==='news'){feed();if(!$('monitor').children.length)monitor()}
  if(current==='volume')volume()
  if(!document.activeElement.matches('select'))scrollTo(0,0)
 }
 window.addEventListener('hashchange',show);show()
})()
