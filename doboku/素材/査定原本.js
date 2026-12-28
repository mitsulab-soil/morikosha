;(()=>{
 const modal=document.createElement('dialog')
 modal.className='pavProof lawSheet'
 modal.innerHTML='<div class="ph"><strong></strong><button autofocus data-close>閉じる ×</button></div><p></p><section tabindex="0"><blockquote></blockquote></section><div class="ph"><button data-zoom>拡大</button><a data-direct="true">法令XMLの写し</a><a data-net>e-Govで条文を開く</a></div><small>出典　e-Gov法令検索（デジタル庁）・2026年12月26日取得。頁番号のないWeb法令を条項・号で表示。mitsulabが本文を抜粋し、改行を整えて赤枠を追加。別記様式第一〜第三は画面の「様式の写し」で開けます。</small><code></code>'
 document.body.append(modal)
 const el=q=>modal.querySelector(q)
 el('[data-close]').onclick=()=>modal.close()
 el('[data-zoom]').onclick=()=>{el('[data-zoom]').textContent=el('section').classList.toggle('large')?'縮小':'拡大'}
 window.assessmentCitation=k=>{
  const {short,title,heading,body,revision,url,local}=assessmentSources[k]
  const b=document.createElement('button')
  b.className='paveRef';b.dataset.srcIndex=k;b.textContent=short+'　'+heading
  b.onclick=()=>{
   document.dispatchEvent(new Event('assessment:open'))
   el('strong').textContent=b.textContent;el('p').textContent=title
   el('blockquote').textContent=body
   el('code').textContent=url+'　改正履歴ID　'+revision
   el('[data-direct]').hidden=true;el('[data-net]').href=url
   el('section').classList.remove('large');el('[data-zoom]').textContent='拡大'
   modal.dataset.paperKey="assessmentSources";modal.dataset.paperNumber=k;modal.showModal();modal.scrollTop=el('section').scrollTop=0
  }
  return b
 }
})()
