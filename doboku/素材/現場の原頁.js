;(()=>{
 // 局の共通仕様書と国交省の技術的助言を区別。原頁上の枠はDOMで追加する。
 window.drawFieldSheet=(paper,item,stem,n)=>{
  const el=(tag,str='')=>{const e=document.createElement(tag);e.textContent=str;return e}
  const host=el('section'),head=el('div'),page=el('div'),img=el('img'),viewport=el('div')
  const open=el('button','頁全体'),title=el('strong','赤枠で見る')
  const designation=item.stem==='002024996'
  const date=item.book?'出典　'+item.publisher+'　'+item.book:item.stem==='000258734'?'出典　国土地理院ウェブサイト「作業規程の準則」令和8年12月3日改正':designation?'国土交通省　低騒音型建設機械指定状況 バックホウ 令和8年9月現在':item.id==='inspect'||item.stem==='yobo7_2'?'国土交通省 道路局　令和6年3月・技術的助言':'関東地方整備局　令和8年3月改定・土木工事共通仕様書'
  const credit=el('small',date+'。2026年12月'+(designation||item.book||item.stem==='000258734'||item.short&&['traffic','safety'].includes(item.id)?27:26)+'日取得。mitsulabが該当箇所を切り出し、赤枠を重ねています。')
  host.className='siteSheet'
  img.src=item.excerpt||'根拠資料/現場の原頁/'+stem+'.png'
  img.alt=item.label+'　PDF '+n+'頁。'+(item.excerpt?'写真を除いた抜粋です。':designation?'下に容量などを抜粋しています。':'赤枠内の本文は下に掲載しています。')
  page.append(img)
  head.append(title,open);viewport.append(page);host.append(head,viewport)
  let left=100,right=0,top=100,bottom=0
  for(const [x,y,w,h] of item.boxes){
   const rect=el('i')
   rect.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%'
   page.append(rect)
   left=Math.min(left,x);right=Math.max(right,x+w)
   top=Math.min(top,y);bottom=Math.max(bottom,y+h)
  }
  // Keep the red outline aligned with the original when zooming.
  if(item.id==='bridge'||['mountain','sabo','forest','disaster','river','dam'].includes(item.id)&&item.book){
   const wrap=el('div'),zoom=el('button','拡大')
   zoom.type='button';zoom.setAttribute('aria-pressed','false')
   wrap.className='crossZoom';wrap.setAttribute('tabindex','0');wrap.setAttribute('aria-label','原頁を拡大したときは縦横にスクロールできます')
   viewport.before(wrap);wrap.append(viewport);head.append(zoom);head.classList.add('crossHead')
   zoom.onclick=()=>{
    const on=zoom.getAttribute('aria-pressed')==='false'
    zoom.textContent=on?'縮小':'拡大';zoom.setAttribute('aria-pressed',String(on))
    wrap.classList.toggle('isLarge',on)
    wrap.scrollLeft=wrap.scrollTop=0
   }
  }
  const toggle=()=>{
   const all=open.getAttribute('aria-pressed')!=='true'
   open.setAttribute('aria-pressed',String(all))
   open.textContent=all?'該当箇所':item.excerpt?'抜粋全体':'頁全体'
   const x=all?0:left-1.5,y=all?0:top-1.2,w=all?100:right-left+3,h=all?100:bottom-top+2.4
   const aspect=img.naturalWidth?img.naturalWidth/img.naturalHeight:1/Math.SQRT2
   viewport.style.aspectRatio=String(aspect*w/h)
   page.style.cssText='position:absolute;width:'+10000/w+'%;left:'+(-100*x/w)+'%;top:'+(-100*y/h)+'%'
  }
  open.onclick=toggle;open.setAttribute('aria-pressed','true');toggle()
  img.onload=()=>{const a=open.getAttribute('aria-pressed');open.setAttribute('aria-pressed',String(a!=='true'));toggle()}
  img.onerror=()=>{viewport.replaceChildren(el('p','原頁を表示できません。下の公式原本でご確認ください。'));viewport.style.aspectRatio='auto';open.hidden=true}
  if(designation){
   // 横長の指定表は、型式と照合できるように原行を残し、容量列を別に拡大する。
   const band=el('div'),part=el('div'),copy=img.cloneNode(),mark=el('i')
   const y=top-.3,h=bottom-top+.6
   band.style.cssText='position:relative;overflow:hidden;aspect-ratio:'+String((841.68/595.2)*34/h)
   part.style.cssText='position:absolute;width:'+10000/34+'%;top:'+(-100*y/h)+'%;left:'+(-100*41.8/34)+'%'
   copy.alt='山積・平積の容量欄の拡大'
   mark.style.cssText='left:42%;width:33.6%;top:'+top+'%;height:'+(bottom-top)+'%'
   part.append(copy,mark);band.append(part)
   host.append(el('small','容量欄を拡大　左が山積、右が平積'),band)
  }
  const box=el('details');box.open=innerWidth<700;box.append(el('summary',designation?'型式と容量を読む':'赤枠の本文を読む'))
  if(item.table)box.append(el('small','表5の列を左から並べています。細別・材料・適用範囲の順です。'))
  item.lines.forEach(str=>{
   if(item.book&&['508','510','515'].includes(item.stem)){
    // 条項間で改行し、原文の文字列を保つ。
    const lines=str.split(/(?=\d+\.[一-龥])/).reduce((a,v)=>{
     if(a.length&&/\d$/.test(a[a.length-1]))a[a.length-1]+=v
     else a.push(v)
     return a
    },[])
    for(const line of lines)box.append(el('p',line))
    return
   }
   if(!item.short||!['traffic','safety'].includes(item.id)){box.append(el('p',str));return}
   // 見出しと本文を分け、号は原文順のまま改行する。本文の文字は加除しない。
   const title=str.match(/^\d+\./)?.[0]+item.label.split('　').slice(1).join('　')
   if(!str.startsWith(title)){box.append(el('p',str));return}
   const header=el('strong',title);header.style.cssText='display:block;margin:14px 0 6px;color:#223f37'
   box.append(header)
   const text=str.slice(title.length)
   for(const part of text.split(/(?=なお、)|(?=（[1-6]）)/).filter(Boolean)){
    const p=el('p',part);p.style.margin='6px 0';box.append(p)
   }
  })
  if(item.id==='bridge'&&item.page===110){
   const note=el('small','表10-14-2 は上の原頁で行と列を照合してください。下の文章には第2項の本文のみを掲載しています。')
   host.append(note)
   box.querySelector('summary').textContent='第2項の本文を読む'
  }
  if(item.excerpt){box.querySelector('summary').textContent='赤枠内のキーワード';box.open=false}
  host.append(credit,box);paper.append(host)
 }
})()
