;(()=>{
 window.renderSteelPage=(paper,a,key,n)=>{
  const info=window.steelPages?.[a.dataset.keyword]
  if(!info||key!==info[0]+'.pdf'||n!==info[1])return false
  const [,page,y,end,src]=info
  const div=document.createElement('div')
  div.className='steelProof'
  div.innerHTML='<p>関東地方整備局　土木工事共通仕様書<br>令和8年3月改定　／　2026年12月26日照合</p><p>赤枠は教材で重ねています。</p><div class="proofButtons"><button type="button">拡大</button> <button type="button">該当箇所へ</button></div><div class="proofSheet" tabindex="0" aria-label="原本のページ。上下左右にスクロールできます"><div><img><i></i></div></div>'
  const wrap=div.querySelector('.proofSheet'),sheet=wrap.firstElementChild,img=sheet.querySelector('img'),mark=sheet.querySelector('i')
  const [scale,go]=div.querySelectorAll('button')
  img.alt='土木工事共通仕様書 '+a.textContent
  Object.assign(mark.style,{left:'13%',width:'76.5%',top:y+'%',height:(end-y)+'%'})
  function focus(){
   wrap.scrollTop=Math.max(0,mark.offsetTop-16)
   wrap.scrollLeft=Math.max(0,mark.offsetLeft-6)
  }
  img.onload=()=>requestAnimationFrame(focus)
  img.onerror=()=>{div.textContent='原頁の画像を表示できません。下の抜粋と発行元の原本を照合してください。'}
  img.src='根拠資料/ページ/'+src
  go.onclick=focus
  scale.onclick=()=>{
   sheet.classList.toggle('big')
   scale.textContent=sheet.classList.contains('big')?'幅に合わせる':'拡大'
   focus()
  }
  paper.append(div)
  return true
 }
 const vid=document.querySelector('#screening video'),panel=document.getElementById('screening')
 if(!panel||!vid)return
 panel.addEventListener('toggle',()=>{
  if(!panel.open){vid.pause();return}
  if(!vid.hasAttribute('src'))vid.src=vid.dataset.url
 })
 document.addEventListener('click',e=>{
  if(e.target.closest('#stageSteps,#play,#joint,.ref'))vid.pause()
 },true)
 vid.addEventListener('play',()=>{if(document.getElementById('play').textContent==='一時停止')document.getElementById('play').click()})
})()
