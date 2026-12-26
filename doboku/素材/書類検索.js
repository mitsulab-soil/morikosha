;(()=>{
 const root=document.getElementById('docFind')
 const input=root.querySelector('input'),list=root.querySelector('.docHits'),count=root.querySelector('output')
 const groups=window.documentTopics
 const books=[papersSources,stageSources,handoverSources],offset=[0,papersSources.length,papersSources.length+stageSources.length]
 papersSources.push(...stageSources,...handoverSources)
 const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/引き?渡し?/g,'引渡').replace(/打ち?合わ?せ/g,'打合せ').replace(/埋め?戻し/g,'埋戻し').replace(/立ち?会い?/g,'立会').replace(/取[り]?外し/g,'取外し').replace(/[−‐ー－](?=\d)/g,'-')
 const topics=[]
 function el(tag,s,cls){
  const e=document.createElement(tag);e.textContent=s
  if(cls)e.className=cls
  return e
 }
 groups.forEach(([name,tag,rows],j)=>{
  for(const [step,title,href,refs,terms] of rows){
   const links=refs.map(k=>books[j][k])
   const row=el('div','','docHit')
   const a=el('a',title);a.href=href
   a.append(el('small',name+'　／　'+step+'　→ 3D'))
   const details=el('details',''),summary=el('summary','原頁を見る（根拠 '+refs.length+'件）')
   details.append(summary)
   for(const k of refs)details.append(papersCitation(k+offset[j]))
   row.append(a,details)
   const synonyms={issue:'工事打合せ簿 発議',reply:'工事打合せ簿 回答',onsite:'写真の省略 現場立会',cover:'かぶり厚さ 鉄筋',transfer:'ひきわたし 引き渡し',notice:'工事完成通知書'}[href.split('#')[1]]||''
   const text=normalize([name,step,title,terms,synonyms,...links.map(r=>r.heading+' '+r.printed)].join(' '))
   topics.push({row,text,details})
   list.append(row)
  }
 })
 function show(value,all=false){
  const tokens=normalize(value.trim()).split(/\s+/).filter(Boolean)
  const open=all||tokens.length!==0
  let n=0
  for(const item of topics){
   item.details.open=false;item.row.hidden=!open||!tokens.every(t=>item.text.includes(t));if(!item.row.hidden)n++
  }
  list.hidden=!open
  count.textContent=!open?'全24場面':n?n+'場面':'該当なし。語を短くしてください。'
  root.querySelector('[data-reset]').hidden=!open
  root.querySelector('[data-all]').hidden=open&&all
 }
 input.oninput=()=>show(input.value)
 for(const b of root.querySelectorAll('[data-term]'))b.onclick=()=>{input.value=b.dataset.term;show(input.value)}
 root.querySelector('[data-all]').onclick=()=>{input.value='';show('',true)}
 root.querySelector('[data-reset]').onclick=()=>{input.value='';show('');input.focus()}
 input.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();input.value='';show('')}}
 show('')
})()
