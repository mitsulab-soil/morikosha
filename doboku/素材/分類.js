;(()=>{
 const $=s=>document.querySelector(s), el=(t,s='',c='')=>{const a=document.createElement(t);a.textContent=s;a.className=c;return a}
 const button=(s,f,c)=>Object.assign(el('button',s,c),{onclick:f})
 const link=(s,url)=>Object.assign(el('a',s),{href:url})
 const detail=$('#detail'),nav=$('#zones'),query=$('#keyword'),menu=el('select')
 const levels=['事業区分','工事区分','工種','種別','細別'],jobs=[],index=[]
 const colors=['#886223','#16708c','#a34d32','#308665','#6f5685']
 const norm=s=>s.normalize('NFKC').toLowerCase().replace(/\s/g,'')
 function walk(n,path=[]){
  const full=path.concat([n])
  if(path.length===1)jobs.push(full)
  index.push({path:full,key:norm(n[0]+' '+n[1])})
  n[6].forEach(child=>walk(child,full))
 }
 workTree.forEach(n=>walk(n))
 const groups=[...new Set(zonePlan.map(z=>z[0]))],list=el('div','','directory')
 const entries=[['all','施設とゾーンの一覧'],['tree','国の工種区分から探す']]
 menu.setAttribute('aria-label','ゾーン・工種の選択')
 const forget=()=>{if(location.search)history.replaceState(null,'',location.pathname+location.hash)}
 const go=id=>{forget();query.value='';if(location.hash==='#'+id)route();else location.hash=id}
 function navItem(id,name,parent,i){
  const b=button(name,()=>go(id));b.dataset.id=id;b.style.setProperty('--color',colors[i]);nav.append(b)
  parent.append(new Option(name,id))
 }
 entries.forEach(([id,t])=>navItem(id,t,menu,0))
 groups.forEach((group,i)=>{
  const opt=el('optgroup');opt.label=group;menu.append(opt);nav.append(el('h3',group))
  const section=el('section');section.style.setProperty('--color',colors[i]);section.append(el('h3',group))
  for(const z of zonePlan.filter(z=>z[0]===group)){
   navItem(z[1],z[2],opt,i)
   const a=link('','#'+z[1]);a.append(el('b',z[2]+' ›'),el('span',z[4]));section.append(a)
  }
  list.append(section)
 })
 const prompt=new Option('ゾーンを選択','search');prompt.disabled=true;prompt.hidden=true;menu.prepend(prompt);nav.prepend(menu)
 const proof=$('#proof'),sheet=$('#source')
 let page,node,level,trail
 function focus(){
  const rect=proof.querySelector('i')
  proof.scrollLeft=rect?rect.offsetLeft+rect.offsetWidth/2-proof.clientWidth/2:0
  proof.scrollTop=rect?rect.offsetTop-proof.clientHeight*.35:0
 }
 function draw(){
  const cont=node&&page===node[3]+1&&({3730:1,7378:1,17845:1,19823:1,22981:1,27914:1,46744:1,53487:2,62670:1,63851:1})[node[2]]
  const active=node&&(node[3]===page||cont)
  $('#cap').textContent=node?'工事工種体系ツリー　PDF '+page+' / 284頁':'体系階層（レベル）の定義　PDF 1頁'
  $('#sourceText').textContent=node?(cont?'前頁からの続きです。':active?'赤枠は名称の初出位置です。':'初出はPDF '+node[3]+'頁です。')+'　'+levels[level]+'　'+(trail||node[0])+'　管理番号 '+node[1]:'事業区分 → 工事区分 → 工種 → 種別 → 細別 → 規格 → 積算要素。ここでは細別までを検索できます。'
  $('#prev').disabled=!node||page===1;$('#next').disabled=!node||page===284
  $('#mag').textContent=proof.classList.contains('big')?'縮小':'拡大'
  const wrap=el('div'),img=el('img');img.alt=$('#cap').textContent;img.onload=focus
  img.src='根拠資料/工種体系/pages/'+(node?'tree-'+String(page).padStart(3,'0'):'definition')+'.png'
  wrap.append(img)
  if(active){
   const box=el('i')
   Object.assign(box.style,{left:[147,32,128,224,321][level]/8.42+'%',width:[325,93,93,93,91][level]/8.42+'%',top:((cont?80.85:node[4])-2)/5.9522+'%',height:((cont||node[5])*7.92+3)/5.9522+'%'})
   wrap.append(box)
  }
  proof.replaceChildren(wrap)
 }
 function source(n,l,path){trail=path?.map(e=>e[0]).join(' › ')||'';node=n;level=l;page=n?.[3]||1;proof.classList.toggle('big',innerWidth<700&&!!n);sheet.showModal();draw()}
 $('#mag').onclick=()=>{proof.classList.toggle('big');draw()}
 $('#how').onclick=()=>source(null,0)
 $('#prev').onclick=()=>{page--;draw()};$('#next').onclick=()=>{page++;draw()}
 $('#close').onclick=()=>sheet.close()
 const pageButton=(n,l)=>button('PDF '+n[3]+'頁',e=>{e.preventDefault();e.stopPropagation();source(n,l)},'page')
 function branch(n,l,parent=''){
  const d=el('details','',l===1?'job':''),s=el('summary'),body=el('div')
  s.append(el('small',parent||levels[l]),el('span',n[0]),pageButton(n,l))
  d.append(s,body)
  d.ontoggle=()=>{
   if(!d.open||body.childElementCount)return
   const info=el('div','','info')
   info.append(el('b',levels[l]),el('span','管理番号 '+n[1]),el('span',levels[l+1]+' '+n[6].length+'件'))
   body.append(info)
   for(const child of n[6]){
    if(l<3)body.append(branch(child,l+1))
    else{
     const line=el('div'),label=el('span',child[0]);label.append(el('small','　'+child[1],'tag'))
     line.append(label,pageButton(child,l+1));body.append(line)
    }
   }
  }
  return d
 }
 function intro(g,title,text,fac=''){
  const box=el('div','','intro');box.append(el('small',g),el('h2',title))
  if(fac)box.append(el('strong',fac))
  box.append(el('p',text));detail.append(box)
 }
 function refs(z){
  const chapters=z[7].split(' ').filter(Boolean).map(k=>workChapters.find(c=>c[0]===k))
  const extra=zoneRefs[z[9]]||[]
  function block(t,items){
   const links=el('div','','links');detail.append(el('h3',t),links)
   for(const [name,file,n,kw] of items){
    const law=file.endsWith('.xml')
    const a=link(name+(law?'':'　PDF '+n+'頁'),'根拠資料/'+file+(law?'#Mp-At_':'#page=')+n)
    if(kw)a.dataset.keyword=kw
    links.append(a)
   }
  }
  if(chapters.length)block('関東地方整備局　土木工事共通仕様書（令和8年3月改定）',chapters.map(([k,title,n,stem])=>[k+' '+title,stem+'.pdf',n,'第'+k.split('-')[1]+'章']))
  if(extra.length)block(({slope:'関東地方整備局　道路改良・法面工の施工',forest:'林野庁　治山技術基準 総則・山地治山編（令和5年5月改訂）と正誤表',survey:'関東地方整備局　業務共通仕様書（令和8年4月版）',design:'設計業務等共通仕様書（関東地方整備局 令和8年4月版）と品確法',sabo:'砂防編の該当条項',rock:'道路編・砂防編の該当条項',common:'共通編・土木工事共通編の該当条項'})[z[1]]||'関連する条文・要領など',extra)
  if(chapters.length||['survey','design'].includes(z[1]))detail.append(el('p','共通仕様書は当該版を採用した契約が対象です。自治体の適用版と特記仕様書を確認してください。','tag'))
  if(z[1]==='forest')detail.append(el('p','落石防護工の高さは本編の図31に訂正があります。正誤表の改訂後の図を必ずご確認ください。'))
 }
 function zone(z){
  intro(z[0]+'　／　配置案　'+z[3],z[2],z[5],z[4])
  if(['slope','rock','road','forest'].includes(z[1])){
   const more=el('div','','links')
   more.append(link('法面対策の手引き　切土・盛土と工法選定','法面対策の手引き.html'),link('吹付工の施工を順に見る','法面対策の手引き.html#construction'))
   detail.append(more)
  }
  const shortcuts=zoneShortcuts[z[1]]
  if(shortcuts){
   const row=el('div','','links')
   detail.append(el('h3','施設・作業から原典を開く'),row)
   for(const [job,names] of shortcuts){
    const [g,b]=jobs[job]
    for(const name of names.split(' ')){
     const hit=[3,4].reduce((acc,len)=>acc||index.find(v=>v.path[1]===b&&(z[1]!=='slope'||v.path[2]?.[0]==='法面工')&&len===v.path.length&&v.path.at(-1)[0]===name),null)
     if(!hit)continue
     const path=hit.path,n=path.at(-1),btn=button('',()=>source(n,path.length-1,path))
     btn.append(el('small',b[0]+' ／ PDF '+n[3]+'頁'),el('span',n[0]))
     btn.title=path.map(c=>c[0]).join(' › ');row.append(btn)
    }
   }
  }
  if(z[6].length){
   detail.append(el('h3','関連する工事区分と工種'),el('p','国総研　令和8年度版工事工種体系ツリー。＋で工種・種別・細別へ進み、頁番号で原典を開きます。','tag'))
   for(const i of z[6]){const [g,n]=jobs[i];detail.append(branch(n,1,g[0]))}
  }
  refs(z)
  const row=el('div','','links')
  if(z[8])row.append(link('関連する現場教材へ →','index.html#field/'+z[8]))
  if(['water','sewer','utility'].includes(z[1]))row.append(link('ライフラインの立体図','ライフライン.html#'+(z[1]==='utility'?'power':z[1])))
  if(['road','water','sewer','utility'].includes(z[1]))row.append(link('埋設物の事前確認','ライフライン.html#survey'))
  row.append(link('施設とゾーンの一覧','#all'),link('現場教材の一覧','index.html#study'))
  detail.append(el('h3','ほかの入口'),row)
 }
 function search(q){
  const hits=index.filter(v=>v.key.includes(q)).sort((a,b)=>a.path.length-b.path.length)
  const zi=zonePlan.filter(z=>norm([...z.slice(0,6),...(zoneRefs[z[9]]||[]).map(r=>r[0])].join(' ')).includes(q))
  const row=el('div','','links'),results=el('div');results.id='results'
  for(const z of zi)row.append(button(z[2],()=>go(z[1])))
  detail.append(el('h2','関連するゾーン　'+zi.length+'件'),row,el('h3','国総研の工事工種体系　'+hits.length+'件'),results)
  if(!hits.length)detail.append(el('p',zi.length?'ゾーンを選ぶと法令や個別の基準を確認できます。':'別の語句や管理番号で検索してください。'))
  const more=button('次の50件',append);let shown=0
  function append(){
   for(const {path} of hits.slice(shown,shown+50)){
    const n=path.at(-1),l=path.length-1,r=el('div'),label=el('span')
    label.append(el('small',path.slice(0,-1).map(g=>g[0]).join(' › ')),el('b',n[0]),el('small',levels[l]+'　'+n[1]))
    r.append(label,pageButton(n,l));results.append(r)
   }
   shown+=50;more.hidden=shown>=hits.length
  }
  append();detail.append(more)
 }
 function render(){
  const id=location.hash.slice(1)||'all',z=zonePlan.find(z=>z[1]===id),q=norm(query.value)
  const selected=z?id:id==='tree'?'tree':'all'
  menu.value=q?'search':selected
  for(const b of nav.querySelectorAll('button'))b.setAttribute('aria-pressed',!q&&b.dataset.id===selected)
  detail.replaceChildren()
  if(q)return search(q)
  if(z)return zone(z)
  if(id==='tree'){
   intro('国土技術政策総合研究所　令和8年度版','工事工種体系ツリー','事業区分の下に、工事区分、工種、種別、細別が続きます。同じ名称でも上位区分が異なるものを別々に数えています。','7事業区分 ／ 41工事区分 ／ 343工種 ／ 1,988種別 ／ 11,117細別')
   for(const g of workTree)detail.append(branch(g,0))
  }else{
   intro('町の配置案　5つのまとまり・20の入口','施設から探す','施設を選ぶと、関連する工種や基準書を確認できます。調査・設計は「業務と防災」から探せます。')
   detail.append(list)
  }
 }
 function route(){query.value='';render();if(scrollY>detail.offsetTop-70)window.scrollTo(0,Math.max(0,$('.finder').offsetTop-70))}
 menu.onchange=()=>go(menu.value)
 query.oninput=()=>{forget();render()};$('#clear').onclick=()=>{forget();query.value='';render();query.focus()}
 window.addEventListener('hashchange',route)
 query.value=new URLSearchParams(location.search).get('q')||'';render()
})()
