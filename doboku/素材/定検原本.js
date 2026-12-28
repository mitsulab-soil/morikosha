;(()=>{
 const meta=window.periodicSources
 const modal=document.createElement('dialog');modal.setAttribute('aria-label','道路橋の点検資料と原頁')
 modal.className='pavProof paperDialog'+(document.getElementById('field')?' inspectPaper':'')
 modal.innerHTML='<div class="ph"><strong></strong><button autofocus data-close>閉じる ×</button></div><p></p><div data-pair hidden><small>直轄要領の参考例　赤枠内を移動</small><button data-photo>写真へ</button><button data-explain>説明へ</button></div><div class="paperView" tabindex="0"><div><img alt="原本の写し"></div></div><div class="ph"><button data-zoom>拡大</button><button data-move>次の赤枠</button><a data-direct="true">保存したPDFへ（同じ画面）</a></div><p>国土交通省ウェブサイトの原本URL（ネット接続が必要です）<br><code></code></p><button data-copy>公式URLをコピー</button>'
 document.body.append(modal)
 const el=q=>modal.querySelector(q),pane=el('.paperView'),sheet=el('.paperView div'),img=el('img')
 let index=0,side=0
 function pair(n){
  side=n
  el('[data-photo]').setAttribute('aria-pressed',n===1)
  el('[data-explain]').setAttribute('aria-pressed',n===2)
  sheet.style.width=n?Math.min(1550,(pane.clientWidth-24)/.364)+'px':''
 }
 function showColumn(n){
  sheet.classList.add('large')
  el('[data-zoom]').textContent='縮小'
  pair(n);locate()
 }
 el('[data-photo]').onclick=()=>showColumn(1)
 el('[data-explain]').onclick=()=>showColumn(2)
 new ResizeObserver(()=>{if(modal.open&&side){pair(side);locate()}}).observe(pane)
 function locate(){
  const rect=sheet.querySelectorAll('i')[index]
  if(!rect)return
  pane.scrollTop=rect.offsetTop-22;pane.scrollLeft=rect.offsetLeft+(side===2?rect.offsetWidth*.5:0)-(side?12:16)
 }
 el('[data-close]').onclick=()=>modal.close()
 el('[data-copy]').onclick=async()=>{try{await navigator.clipboard.writeText(el('code').textContent);el('[data-copy]').textContent='コピーしました'}catch{el('[data-copy]').textContent='URLを選択してコピーしてください'}}
 el('[data-zoom]').onclick=()=>{pair(0);el('[data-zoom]').textContent=sheet.classList.toggle('large')?'縮小':'拡大';locate()}
 el('[data-move]').onclick=()=>{pair(0);index=(index+1)%sheet.querySelectorAll('i').length;locate()}
 function cite(k){
  const {title,heading,printed,rect,page,url}=meta[k]
  const b=document.createElement('button')
  b.dataset.srcIndex=k;b.className='paveRef';b.textContent=meta[k].short+'　'+heading+'　'+printed+'・PDF '+page+'頁'
  b.onclick=()=>{
   document.dispatchEvent(new Event('periodic:open'))
   el('strong').textContent=meta[k].short+'　'+heading+'　'+printed+'・PDF '+page+'頁';el('p').textContent=title+'。2026年12月27日照合。mitsulabが該当頁に赤枠を追加。'
   el('code').textContent=url;el('a').href=url;el('a').textContent='発行元の原本へ'
   el('[data-copy]').textContent='公式URLをコピー';el('[data-zoom]').textContent='拡大'
   el('[data-move]').textContent=rect.length>1?'次の赤枠':'赤枠へ'
   index=0;pair(0);el('[data-pair]').hidden=!meta[k].img.startsWith('点検図版/');sheet.classList.remove('large')
   sheet.replaceChildren(img,...rect.map(([x,y,w,h])=>{
    const o=document.createElement('i');o.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%';return o
   }))
   img.onload=locate;img.src=meta[k].img;img.alt=title+' '+heading
   if(modal.classList.contains('inspectPaper')){
    modal.dataset.photo=String(!el('[data-pair]').hidden)
    el('p').textContent+=modal.dataset.photo==='true'?' 直轄要領の参考例です。写真と説明を同じ行で確認してください。':''
   }
   modal.dataset.paperKey="periodicSources";modal.dataset.paperNumber=k;modal.showModal();modal.scrollTop=0;requestAnimationFrame(locate)
  }
  return b
 }
 window.periodicCitation=cite
})()
