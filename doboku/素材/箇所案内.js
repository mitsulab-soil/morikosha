;(()=>{
const $=id=>document.getElementById(id),src=window.recordSources
const rows=[
 ['町道・被災前','災-01　位置図 01 を開く','TEC-FORCEの被災調査結果は、被害の全容把握のほか、被災状況写真や位置図などの災害査定書類にも活用できます。','ツギ　この町道は災-01。白い輪の間の路肩と、防護柵の形を覚えてね。','被災調査結果は何に使える？','被害の全容をつかむほか、災害査定の書類にも活用できます。',[0]],
 ['町道・被災後','災-01　記録 01-A と照合','ドローン空撮などを査定資料に使う事例では、被災の起終点と延長が分かる構図を工夫しています。','ゲン　路肩が欠けているね。二つの輪はこの模型で見比べる目印だよ。','この映像から正確な延長を読める？','この模型に測量値はありません。資料には、両端の位置座標を記録して延長を簡易計測する例があります。',[1]],
 ['護岸・被災前','災-02　位置図 02 に移る','この練習では別の場所に切り替えます。災-02 は河川の護岸です。位置図と記録に同じ箇所番号を添えました。','ツギ　ここは町道の災-01とは別の場所だよ。対岸の護岸と家の並びを見よう。','この箇所番号は国の様式？','災-01・災-02 はmitsulabの練習用です。国の資料が紹介するのは被災調査結果の活用です。',[0]],
 ['護岸・被災後','災-02　記録 02-A と照合','この例では、欠けた護岸の左右の端が同じ画面に入ります。実務ノートの災-02 と対応します。','ゲン　位置図 02 と記録 02-A の組だね。白い輪の外に続く護岸と比べてみよう。','端の一方だけが映っていると？','この画面だけでは両端を比較できません。原文の空撮事例では起終点と被災延長が分かる構図を紹介しています。',[1]]
]
const panel=$('bankProof'),sheet=$('sheet'),img=sheet.querySelector('img'),rect=sheet.querySelector('i'),wrap=img.parentNode,video=$('screen').querySelector('video')
let compare=false
let tick=0,origin=0,t=0,idx=-1,last=0,site
function pause(){cancelAnimationFrame(tick);tick=0;$('play').textContent=t>=32?'最初から':t?'続きから':'通して再生'}
function locate(){sheet.scrollTop=Math.max(0,rect.offsetTop-15);sheet.scrollLeft=Math.max(0,rect.offsetLeft-5)}
function read(k){
 pause();video.pause()
 const [p,a,b,label]=src[k]
 $('heading').textContent=label+'　冊子'+(p-1)+'・PDF '+p+'頁'
 $('local').href='根拠資料/ページ/記録原文'+p+'.png'
 $('official').textContent='https://www.mlit.go.jp/river/bousai/hukkyu/pdf/saigaihukkyu_guideline.pdf#page='+p
 $('copy').textContent='公式URLをコピー'
 wrap.classList.remove('big');$('zoom').textContent='拡大'
 rect.style.top=a+'%';rect.style.height=b-a+'%';rect.style.left=src[k][4]+'%';rect.style.width=src[k][5]+'%'
 img.alt=label+'の掲載頁';img.onload=locate;img.src='根拠資料/ページ/記録原文'+p+'.png'
 panel.dataset.paperKey="recordSources";panel.dataset.paperNumber=k;panel.showModal();panel.scrollTop=0;requestAnimationFrame(locate)
}
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('official').textContent);$('copy').textContent='コピーしました'}catch{$('copy').textContent='上のURLを選択してコピーしてください'}}
$('locate').onclick=locate;$('zoom').onclick=()=>{$('zoom').textContent=wrap.classList.toggle('big')?'縮小':'拡大';locate()}
$('dismiss').onclick=()=>panel.close()
function cite(k){
 const [p,,,s]=src[k],b=document.createElement('button')
 b.dataset.n=k;b.className='cite';b.textContent=s+'　冊子'+(p-1)+'・PDF '+p+'頁';b.onclick=()=>read(k);return b
}
$('all').append(...src.map((_,k)=>cite(k)))
const buttons=rows.map(([name],i)=>{
 const b=document.createElement('button');b.innerHTML='<span>'+'0'+(i+1)+'</span>'+name
 b.onclick=()=>seek(i*8+5.4);$('steps').append(b);return b
})
function render(n,scale){
 t=Math.max(0,Math.min(32,n))
 const i=Math.min(3,Math.floor(t/8))
 if(i!==idx){
  idx=i;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
  const [name,title,text,tip,q,a,refs]=rows[i]
  $('caption').textContent=(i+1)+' / 4'+'　'+name
  const num=i<2?'01':'02'
  recordMap($('plan'),Number(num))
  $('match').textContent='災-'+num+'　位置図 '+num+' ／ 記録 '+num+'-A'
  $('notelink').textContent='実務ノートで災-'+num+' を開く →'
  $('notelink').href='実務ノート.html?case='+num+'#disaster'
  $('topic').textContent=title;$('message').textContent=text
  $('tip').querySelector('i').style.backgroundImage='url(素材/'+(i%2?'gen':'tsugi')+'.webp)'
  $('tip').querySelector('span').textContent=tip
  $('links').replaceChildren(...refs.map(cite))
  $('credit').textContent='国交省　第2稿　令和5年4月　'+(refs[0]?'ドローン活用例':'TEC-FORCE')+'　PDF '+src[refs[0]][0]+'頁'
  $('question').open=false;$('question').querySelector('summary').textContent=q;$('question').querySelector('p').textContent=a
 }
 $('timer').textContent=Math.floor(t)+' / 32秒';$('cursor').value=t
 $('prev').disabled=i===0;$('next').disabled=i===3
 site?.draw(t,scale,compare)
 ;['before','after'].forEach((id,k)=>$(id).setAttribute('aria-pressed',String(k===i%2)))
}
function seek(n,fixed=false){compare=fixed;video.pause();render(n);pause()}
;['before','after'].forEach((id,k)=>$(id).onclick=()=>seek((idx>1?16:0)+[5.4,13.4][k],true))
function play(ms){
 if(ms-last>=49){last=ms;render((ms-origin)/1000)}
 if(t>=32)pause();else tick=requestAnimationFrame(play)
}
$('play').onclick=()=>{if(tick)return pause();compare=false;video.pause();if(t===32)t=0;origin=performance.now()-1000*t;last=0;$('play').textContent='一時停止';tick=requestAnimationFrame(play)}
$('cursor').oninput=e=>seek(+e.target.value)
$('prev').onclick=()=>seek(idx*8-2.6);$('next').onclick=()=>seek(idx*8+13.4)
$('question').ontoggle=()=>{if($('question').open)pause()}
$('screen').ontoggle=()=>{if(!$('screen').open)return video.pause();pause();if(!video.hasAttribute('src'))video.src=video.dataset.src}
video.onplay=pause
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();video.pause()}})
const sites=[]
site={draw(n,scale,fixed){
 const k=n<16?0:1
 if(sites[1-k]?.canvas)sites[1-k].canvas.hidden=true
 if(sites[k]===undefined){
  try{sites[k]=k?bankSite($('look')):patrolSite($('look'),true)}
  catch(e){sites[k]=null;console.error(e)}
 }
 let warning=$('look').querySelector('.warn')
 if(!sites[k]){
  if(!warning){warning=document.createElement('p');warning.className='warn';warning.textContent='3Dを開始できません。下の動画、解説と原本をご覧ください。';$('look').append(warning)}
  warning.hidden=false;$('pin').hidden=$('pin2').hidden=true;return
 }
 if(warning)warning.hidden=true
 sites[k].canvas.hidden=false
 sites[k].draw(Math.min(15.999,n-k*16),scale,fixed)
}}
window.caseBook={render,seek,site,rows,sites}
const jump=()=>seek(location.hash==='#02'?29.4:location.hash==='#01'?13.4:0)
jump();window.addEventListener('hashchange',jump)
new ResizeObserver(()=>render(t)).observe($('look'))
})()
