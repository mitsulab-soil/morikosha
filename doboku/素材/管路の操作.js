;(()=>{
 const $=id=>document.getElementById(id),rows=window.pipeLessons,host=$('ductScene')
 const dialog=$('original'),clock=$('cursor'),select=$('lesson'),play=$('play')
 const clip=$("clip"),movie=clip.querySelector("video")
 const max=rows.length*7,cl=(v,a,b)=>Math.max(a,Math.min(b,v))
 let view,time=0,idx=-1,turn=0,start,frame=0,drag=null,lastFrame=0
 rows.forEach((r,i)=>select.add(new Option(String(i+1).padStart(2,'0')+' / '+rows.length+'　'+r.name,i)))
 function pause(){
  cancelAnimationFrame(frame);frame=0
  play.textContent=time===max?'最初から':time?'▶ 続き':'▶ 再生'
 }
 function run(now){
  if(now-lastFrame>1000/25){lastFrame=now;render((now-start)/1000)}
  if(time>=max)pause();else frame=requestAnimationFrame(run)
 }
 clip.ontoggle=()=>{
  if(!clip.open){movie.pause();return}
  pause()
  if(!movie.hasAttribute('src'))movie.src=movie.dataset.src
 }
 movie.onplay=pause
 function startPlay(){
  movie.pause()
  if(frame){pause();return}
  if(time>=max)time=0
  start=performance.now()-time*1000
  play.textContent='Ⅱ 停止';frame=requestAnimationFrame(run)
 }
 function position(el,x,y){el.style.left=x+'px';el.style.top=y+'px'}
 function overlay(state,row){
  const pin=$('where'),obj=$('obj'),bubble=$('callout'),aside=$('asideTip')
  const w=host.clientWidth,h=host.clientHeight,[px,py,pz]=state.point,x=w*px,y=h*py
  pin.hidden=obj.hidden=x<16||x>w-16||y<18||y>h-28||Math.abs(pz)>1
  position(pin,x,y)
  const left=cl(x-obj.offsetWidth/2,8,w-obj.offsetWidth-8),top=cl(y>h*.68?y-74:y+40,9,h-44)
  position(obj,left,top)
  obj.style.setProperty('--stem',top>y?'-23px':'100%')
  const [cx,cy,cz]=state.speaker,u=cx*w,v=cy*h
  bubble.hidden=false
  const bx=cl(u-bubble.offsetWidth*.25,10,w-bubble.offsetWidth-10),by=v-bubble.offsetHeight-20
  const collision=(x0,y0,x1,y1)=>bx<x1&&bx+bubble.offsetWidth>x0&&by<y1&&by+bubble.offsetHeight>y0
  bubble.hidden=by<7||v>h*.9||u<15||u>w-15||Math.abs(cz)>1||collision(x-23,y-23,x+23,y+23)||collision(left-8,top-6,left+obj.offsetWidth+8,top+obj.offsetHeight+6)
  position(bubble,bx,by);bubble.style.setProperty('--arrow',cl(u-bx-8,9,bubble.offsetWidth-25)+'px')
  aside.hidden=!bubble.hidden
 }
 function label(r){return '関東地整 R8.3　'+r.article+' '+r.part+' ／ PDF '+r.page+'頁'}
 function render(value){
  time=cl(value,0,max);const i=Math.min(rows.length-1,Math.floor(time/7)),r=rows[i]
  if(idx!==i){
   idx=i;turn=0;select.selectedIndex=i;$('issue').textContent=r.title;$('explain').textContent=r.text
   $('ask').open=false;$('ask').querySelector('summary').textContent=r.q;$('ask').querySelector('p').textContent=r.answer
   $('proof').textContent=label(r);$('asideTip').textContent=$('callout').textContent=r.who+'　'+r.tip
   $('obj').textContent=r.label
  }
  clock.value=time;$('timer').textContent=Math.floor(time)+' / '+max+'秒'
  if(view)overlay(view.draw(i,time-i*7,turn),r)
  else $('asideTip').hidden=false
  if(!frame)pause()
 }
 function seek(value){pause();render(value)}
 const byHash=()=>Math.max(0,rows.findIndex(r=>r.key===location.hash.slice(1)))
 select.onchange=()=>{
  const i=select.selectedIndex
  seek(i*7)
  try{history.replaceState(null,'','#'+rows[i].key)}catch{}
 }
 window.addEventListener('hashchange',()=>seek(byHash()*7))
 clock.addEventListener('input',()=>seek(+clock.value));play.onclick=startPlay
 host.onpointerdown=e=>{if(!view)return;drag=[e.clientX,turn];host.setPointerCapture(e.pointerId)}
 host.onpointermove=e=>{if(!drag)return;turn=cl(drag[1]-(e.clientX-drag[0])*.005,-.64,.64);render(time)}
 host.onlostpointercapture=()=>drag=null
 host.onkeydown=e=>{if(!['ArrowRight','ArrowLeft','Home'].includes(e.key))return;e.preventDefault();turn=e.key==='Home'?0:cl(turn+(e.key==='ArrowLeft'?-.12:.12),-.64,.64);render(time)}
 $('ask').ontoggle=()=>{if($('ask').open)pause()}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
 const viewport=$('viewport'),folio=$('folio'),photo=$('photo')
 function locate(){
  const rect=folio.querySelector('i')
  viewport.scrollLeft=Math.max(0,rect.offsetLeft-10)
  viewport.scrollTop=Math.max(0,rect.offsetTop-15)
 }
 function proof(i){
  pause();movie.pause()
  const r=rows[i],page=r.page,next=i!==idx?idx:i===0?1:i===1?0:i===2?3:i===3?2:i===5?6:i>=6?5:0
  const details=page===92?'電線共同溝':'情報ボックス工'
  $('heading').textContent=details+'　'+r.article+'　'+r.part
  dialog.querySelector('.readInfo').textContent='冊子10-'+page+' ／ PDF '+page+'頁　'+(i===idx?'現在の場面':'関連する原文')
  window.applyReadingPoint(dialog,null,r.reading,3,r.who)
  $('official').href='https://www.ktr.mlit.go.jp/ktr_content/content/000941515.pdf#page='+page
  $('saved').hidden=true
  $('enlarge').textContent='拡大';folio.classList.remove('wide')
  $('other').textContent=next===idx?'場面の原文に戻る':next===0?'94頁の参照元':next===1?'92頁の参照先':rows[next].part+'へ'
  $('other').onclick=()=>proof(next)
  const [x,y,w,h]=ductMarks[r.mark]
  folio.querySelector('i').style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%'
  photo.alt=details+'　PDF '+page+'頁 '+r.article+' '+r.part
  photo.onload=locate;photo.src='根拠資料/共同溝/道路編_10-'+page+'.png'
  if(!dialog.open)dialog.showModal()
  dialog.querySelector('.readBody').scrollTop=0;requestAnimationFrame(locate)
 }
 $('proof').onclick=()=>proof(idx)
 $('enlarge').onclick=()=>{$('enlarge').textContent=folio.classList.toggle('wide')?'縮小':'拡大';locate()}
 $('dismiss').onclick=()=>dialog.close()
 new ResizeObserver(()=>{if(dialog.open)locate()}).observe(viewport)
 function resize(){document.documentElement.style.setProperty('--display',document.documentElement.clientWidth+'px');if(view)render(time)}
 resize()
 try{
  view=makeDuctModel(host);$('loading').hidden=true
  view.canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();pause();$('loading').hidden=false;$('loading').textContent='3Dを一時停止中です。下の解説と原文を確認できます。'})
  view.canvas.addEventListener('webglcontextrestored',()=>{$('loading').hidden=true;render(time)})
 }catch(e){console.warn(e);$('loading').textContent='3Dを表示できない環境です。場面を選ぶと下の解説・原文を確認できます。'}
 seek(byHash()*7)
 new ResizeObserver(resize).observe(host)
 window.pipeGuide={rows,view,render,seek,proof,get time(){return time},get index(){return idx}}
})()
