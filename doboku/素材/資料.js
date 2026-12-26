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
    const area=el('section');area.append(el('h2',label))
    for(const b of books.filter(x=>x.group===i)){
     const all=simple([b.title,b.intro,label].join(' ')).includes(q)
     const old=b.versions.filter(v=>!v.current&&(all||simple([v.date,v.page,v.note].join(' ')).includes(q)))
     const latest=b.versions.filter(v=>v.current)
     if(!all&&!old.length&&!latest.some(v=>simple([v.date,v.page,v.note].join(' ')).includes(q)))continue
     count++;n+=latest.length+old.length
     const art=el('article');art.append(el('h3',b.title),el('p',b.intro))
     for(const v of latest){
      const row=el('div','','recent')
      row.append(el('b','最新掲載'),link(v.url,v.date,{b,v}),el('small',v.page||''))
      art.append(row)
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
     area.append(art)
    }
    if(area.children.length>1)lib.append(area)
   })
   $('#bookCount').textContent=count+'項目・掲載履歴 '+n+'件'
   if(!count)lib.append(el('p','該当する資料がありません。検索語か分野を変えてください。'))
  }
  labels.forEach((t,i)=>{let btn=el('button',t);btn.onclick=()=>{g=i;render()};$('#bookTypes').append(btn)})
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
 dlg.addEventListener('close',()=>{seq++;paper.replaceChildren();foot.replaceChildren();document.documentElement.classList.remove('reading')})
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
 function excerpt(str,keyword){
  const box=el('div','','quoted')
  const lines=str.trim().replace(/\n{3,}/g,'\n\n').split('\n')
  const pos=keyword?lines.findIndex(x=>simple(x).includes(simple(keyword))):-1
  if(pos<0)box.textContent=lines.join('\n')
  else{
   let end=pos+1
   while(end<lines.length&&end-pos<8&&lines[end].trim()&&!/^\d+-\d+-\d+-\d+\s/.test(lines[end].trim()))end++
   box.append(el('span',lines.slice(0,pos).join('\n')),el('mark',lines.slice(pos,end).join('\n')),el('span',lines.slice(end).join('\n')))
  }
  paper.append(box)
  if(pos>=0)requestAnimationFrame(()=>{if(seq&&dlg.open&&box.isConnected)body.scrollTop+=Math.max(0,box.querySelector('mark').getBoundingClientRect().top-innerHeight*.49)})
 }
 async function show(a){
  const local=a.protocol==='file:'||a.origin===location.origin&&a.href.includes(encodeURIComponent('根拠資料'))
  const file=decodeURIComponent(a.pathname.split('/').pop())
  const u=local&&byFile.has(file)?byFile.get(file)+a.hash:a.href
  const src=base(u),exact=meta.get(a)||urls.get(u),b=exact?.b,v=exact?.v
  const s=window.sites?.find(x=>x.id===location.hash.split('/')[1]&&base(x.url)===src)||window.sites?.find(x=>x.url===u)
  const key=idx.get(src)?.file||(local?file:null)
  const lawAt=u.match(/#Mp-At_([\d_]+)/)?.[1]
  let n=Number(u.match(/#page=(\d+)/i)?.[1]||v?.page?.match(/PDF\s*(?:p\.)?\s*(\d+)/i)?.[1]||1)
  const clause=a.textContent.match(/\d+-\d+-\d+-\d+/)?.[0]||a.closest('.line')?.textContent.match(/\d+-\d+-\d+-\d+/)?.[0]||s?.section?.match(/\d+-\d+-\d+-\d+/)?.[0]
  const hyd=window.riverGuideItems?.find(i=>i.url===u&&i.id===location.hash.split('/')[1])
  const id=++seq
  $('#docTitle').textContent=hyd?.name||b?.title||s?.source||a.closest('article')?.querySelector('h2')?.textContent||a.textContent.replace('↗','')
  info.replaceChildren();paper.replaceChildren();foot.replaceChildren()
  if(hyd)info.append(el('p',hyd.page))
  else if(v)info.append(el('b',(v.current?'最新掲載　':'旧版　')+v.date),el('p',v.page||''),el('p',v.note||''))
  else if(b)info.append(el('p',b.intro))
  else if(s)info.append(el('b',s.updated),el('p',s.section))
  const direct=link(u,'公式原本に移動（同じタブ）');direct.dataset.direct='true'
  foot.append(el('small','出典　'+u),direct,el('p','表示は杜工舎による抜粋・整形です。改行、図表、読み仮名は原本と異なる場合があります。適用日と原文は必ず発行元で確認してください。'))
  if(!dlg.open)dlg.showModal();document.documentElement.classList.add('reading');body.scrollTop=0
  const loading=el('p','該当箇所を読み込んでいます。');paper.append(loading)
  const version=window.lawExcerpts?.[u]
  const data=version?null:key?await read(key):window.editionFiles?.[src]?await read(window.editionFiles[src]):null
  if(id!==seq||!dlg.open)return
  function draw(){
   paper.replaceChildren();body.scrollTop=0
   if(version){paper.append(el('b','e-Gov 法令検索　該当条文'));excerpt(version);return}
   if(data?.articles){
    const at=lawAt||Object.keys(data.articles)[0]
    $('#docTitle').textContent=data.title
    if(data.articles[at]){
     paper.append(el('b',lawAt?'指定条文':'冒頭の条文'),el('small','　e-Gov 法令検索'))
     excerpt(data.articles[at]);return
    }
   }
   if(data?.plain){excerpt(data.plain);return}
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
    if((key==='yobo7_16.pdf'&&[370,390,400].includes(n))||(key==='yobo7_20.pdf'&&[101,106].includes(n))||(key==='hashikouka.pdf'&&[10,11].includes(n))){
      const img=el('img');img.alt='原本 PDF '+n+'頁';img.src='点検図版/p'+n+'.png';paper.append(img)
    }
    let kw=clause||hyd?.name
    if(key==='yobo7_1.pdf'&&n===1)kw='状態の把握'
    if(key==='iji1_1.pdf'&&n===2)kw='3.1 道路巡回'
    excerpt(text,kw)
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
  e.preventDefault();e.stopPropagation();show(a)
 },true)
})()
