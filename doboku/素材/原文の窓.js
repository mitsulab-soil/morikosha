;(()=>{
 const modal=document.createElement('dialog')
 modal.className='docPane';modal.setAttribute('aria-labelledby','proofHeading')
 modal.innerHTML='<div class="edge"><strong id="proofHeading"></strong><button type="button" autofocus>閉じる ×</button></div><div class="docScroll" tabindex="0"></div><div class="edge"><button class="enlarge">拡大</button><button class="nextMark">次の赤枠</button><a data-direct rel="noreferrer">原本へ移動</a></div><small></small><code></code>'
 document.body.append(modal)
 const q=s=>modal.querySelector(s),body=q('.docScroll'),zoom=q('.enlarge'),next=q('.nextMark')
 let i=0,seq=0
 q('button').onclick=()=>modal.close()
 function aim(){
  const marks=body.querySelectorAll('mark'),el=marks[i]
  if(!el)return
  const b=body.getBoundingClientRect(),r=el.getBoundingClientRect()
  body.scrollBy({top:r.top-b.top-Math.min(42,body.clientHeight*.15),left:r.left-b.left-12,behavior:'instant'})
  next.textContent='次の赤枠　'+(i+1)+' / '+marks.length
 }
 next.onclick=()=>{i=(i+1)%body.querySelectorAll('mark').length;aim()}
 zoom.onclick=()=>{const v=body.classList.toggle('large');zoom.textContent=v?'縮小':'拡大';aim()}
 window.showSource=async({title,credit,url,file,boxes=[],lines=[]})=>{
  const token=++seq
  i=0;body.classList.remove('large');body.replaceChildren()
  q('strong').textContent=title;q('a').href=url;q('code').textContent=url
  q('small').textContent=credit+'　2026年12月26日取得。mitsulabが'+(file?'該当頁に赤枠を追加。':'抜粋し、読み仮名や改行を整えて赤枠を追加。頁番号のないWeb資料です。')
  zoom.hidden=!file;zoom.textContent='拡大';next.hidden=true
  if(!modal.open)modal.showModal()
  if(file){
   const wrap=document.createElement('div'),pic=new Image()
   pic.alt=title;pic.src=file;wrap.className='scan';wrap.append(pic);body.append(wrap)
   try{await pic.decode()}catch{if(token===seq)body.textContent='写しを読み込めません。掲載元の原本で確認してください。';return}
   if(token!==seq||!modal.open)return
   for(const [x,y,w,h] of boxes){
    const r=document.createElement('mark')
    r.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%'
    wrap.append(r)
   }
  }else for(const [name,text,flag] of lines){
   const part=document.createElement(flag?'mark':'p'),b=document.createElement('b')
   b.textContent=name;part.append(b,document.createTextNode(text));body.append(part)
  }
  next.hidden=body.querySelectorAll('mark').length<2
  modal.scrollTop=0;body.scrollTo(0,0);aim()
 }
})()
