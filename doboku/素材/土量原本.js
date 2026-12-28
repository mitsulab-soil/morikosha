;(()=>{
 const meta=window.earthworkSources
 const modal=document.createElement('dialog')
 modal.className='pavProof paperDialog'
 modal.innerHTML='<div class="ph"><strong></strong><button autofocus data-close>閉じる ×</button></div><p></p><div class="paperView" tabindex="0"><div><img alt="原本の写し"></div></div><div class="ph"><button data-zoom>拡大</button><button data-move>次の赤枠</button><a data-direct="true">保存したPDFへ（同じ画面）</a></div><p>国土交通省中国地方整備局ホームページの原本URL（ネット接続が必要です）<br><code></code></p><button data-copy>公式URLをコピー</button>'
 document.body.append(modal)
 const el=q=>modal.querySelector(q),pane=el('.paperView'),sheet=el('.paperView div'),img=el('img')
 let index=0
 function locate(){
  const rect=sheet.querySelectorAll('i')[index]
  if(!rect)return
  pane.scrollTop=rect.offsetTop-22;pane.scrollLeft=rect.offsetLeft-16
 }
 el('[data-close]').onclick=()=>modal.close()
 el('[data-copy]').onclick=async()=>{try{await navigator.clipboard.writeText(el('code').textContent);el('[data-copy]').textContent='コピーしました'}catch{el('[data-copy]').textContent='URLを選択してコピーしてください'}}
 el('[data-zoom]').onclick=()=>{el('[data-zoom]').textContent=sheet.classList.toggle('large')?'縮小':'拡大';locate()}
 el('[data-move]').onclick=()=>{index=(index+1)%sheet.querySelectorAll('i').length;locate()}
 function cite(k){
  const {title,heading,printed,rect,page,url}=meta[k]
  const b=document.createElement('button')
  b.dataset.srcIndex=k;b.className='paveRef';b.textContent=meta[k].short+'　'+heading+'　'+printed+'・PDF '+page+'頁'
  b.onclick=()=>{
   document.dispatchEvent(new Event('earthwork:open'))
   el('strong').textContent=b.textContent;el('p').textContent=title+'。2026年12月26日照合。mitsulabが該当頁に赤枠を追加。'
   el('code').textContent=url;el('a').href=url;el('a').textContent='発行元の原本へ'
   el('[data-copy]').textContent='公式URLをコピー';el('[data-zoom]').textContent='拡大'
   el('[data-move]').textContent=rect.length>1?'次の赤枠':'赤枠へ'
   index=0;sheet.classList.remove('large')
   sheet.replaceChildren(img,...rect.map(([x,y,w,h])=>{
    const o=document.createElement('i');o.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%';return o
   }))
   img.onload=locate;img.src=meta[k].img;img.alt=title+' '+heading
   modal.dataset.paperKey="earthworkSources";modal.dataset.paperNumber=k;modal.showModal();modal.scrollTop=0;requestAnimationFrame(locate)
  }
  return b
 }
 window.earthworkCitation=cite
})()
