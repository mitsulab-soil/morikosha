;(()=>{
const $=id=>document.getElementById(id),src=window.stageSources
const rows=[
 ['事前報告','何を先に伝える？','受注者は段階確認の種別、細別、施工予定時期などの報告を事前に監督職員へ提出。表の確認時期に加え、監督職員から実施の通知があれば確認を受けます。','ツギ　受注者は段階確認に臨場し、完成時に見えなくなる箇所を監督職員が調べられる機会を十分に確保します。','アンカーフレームの架設方法は？','受注者が施工計画書に記載します。コンクリートの打込みで移動しないよう据付け方法も定め、記載します。',[0,12,13],'受注者が事前に報告を提出','受注者','段階確認の報告','監督職員'],
 ['確認時期','いつ段階確認を受ける？','橋脚フーチング工を含む「重要構造物」の右欄を読みます。土（岩）質が変化した時、床掘掘削完了時、鉄筋組立て完了時、埋戻し前です。','ゲン　いま見えているのは組立て後の鉄筋。原本では「重要構造物」の欄に橋脚フーチング工があります。','監督職員が机上で確認する場合は？','設計図書に定めた段階確認で監督職員が臨場を机上とした場合、受注者は施工管理記録や写真等を提示し、確認を受けます。',[1,2,0],'土（岩）質が変化した場合も確認','床掘掘削完了','鉄筋組立て完了','埋戻し前'],
 ['かぶり','鉄筋のどこまでがかぶり？','コンクリート表面から鉄筋までの最短距離です。主鉄筋の中心までの距離とは違います。図で鉄筋の外側と中心を見比べましょう。','ツギ　側面の青い面はコンクリート表面の仮想位置です。黄色い線は鉄筋の手前で止まります。','スペーサの個数の確認は？','設計図書に特に定めがなければ側面は1㎡に2個以上、底面は1㎡に4個以上。鉄筋組立て完了時の段階確認で確認を受けます。',[3,1],'かぶりは表面から鉄筋までの最短距離'],
 ['配筋写真','どの行で撮影頻度を読む？','組立ての枝番1は「重要構造物かつ主鉄筋」が対象です。平均間隔、かぶりともにコンクリート打設ごとに1回。写真の省略条件も確認します。','ゲン　条番号と枝番を見よう。ここでは組立ての枝番1を扱います。次の場面では臨場した箇所の扱いを見ます。','「その他」の配筋欄には何とある？','位置・間隔・継手寸法は組立て後、打設ロットごとに1回または1施工箇所に1回。枝番1とは別の欄です。',[4,5,6],'対象と枝番を確かめてから頻度を読む'],
 ['臨場と省略','どこの写真を省略する？','監督職員または現場技術員が臨場して段階確認した箇所は、出来形管理写真の撮影を省略します。臨場時の状況写真は不要です。','ツギ　現場技術員には、確認の適否などを決める権限はありません。写真の省略と、誰が判断するかを分けて読みましょう。','机上の確認にも同じ規定を使う？','2-4（3）の条件は「臨場して段階確認」。机上の場合は受注者が施工管理記録や写真等を示して確認を受けます。',[6,2,16],'確認方法と写真の種類を区別する'],
 ['型枠取外し','どの寸法が撮影項目？','鋼製橋脚工の橋脚フーチング工（Ｉ型・Ｔ型）では、幅・高さ・長さの3項目です。撮影箇所一覧表の時期は型枠取外し後、頻度は全数量です。','ゲン　黄色の線が3方向の目印です。一覧表と、写真の省略を定める本文2-4を一緒に開きます。','完成後に測定できる部分の場合は？','2-4（2）では、出来形管理状況が分かる写真を工種ごとに1回撮影し、後は撮影を省略します。',[7,6],'一覧表の行と省略条件をあわせて確認','幅','高さ','長さ'],
 ['埋戻し前','隠れる部分をどう残す？','埋戻し前は段階確認の時期です。不可視になる部分を撮影するときは、上墨寸法を含む出来形寸法が確認できるよう特に注意します。','ツギ　埋戻しで見えなくなる側面を見よう。小黒板には工事名などの項目のうち必要な事項を記載します。','写真で撮影箇所が分かりにくい時は？','写真と同時に、撮影位置図や平面図などの見取り図を参考図として作成します。',[8,1,9,6],'撮影と同時に見取り図を作成','撮影位置','写真','見取り図'],
 ['提出','どの記録をいつ提出する？','写真管理基準（案）では、撮影頻度に基づいて撮影した写真原本を電子媒体に格納し、監督職員に提出します。','ゲン　埋戻し後、側面の下部はもう見えません。受注者は段階確認で確認を受けた書面を工事完成時までに監督職員へ提出します。','施工管理の記録と関係書類は？','受注者が作成・保管し、工事完成時に監督職員へ提出します。それ以外で監督職員から請求があった場合は提示します。',[10,0,11],'「完成時までに」と「完成時」を区別']
]
const video=$('screen').querySelector('video'),cite=window.stageCitation
document.addEventListener('stage:open',()=>{pause();video.pause()})
let aligned=false,mode=0,turn=0,start=null
let tick=0,origin=0,t=0,idx=-1,last=0,site
function pause(){cancelAnimationFrame(tick);tick=0;$('play').textContent=t>=64?'最初から':t?'続きから':'通して再生'}
$('all').append(...src.map((_,k)=>cite(k)))
const buttons=rows.map(([name],i)=>{
 const b=document.createElement('button');b.innerHTML='<span>'+'0'+(i+1)+'</span>'+name
 b.onclick=()=>seek(i*8+2.25);$('steps').append(b);return b
})
function render(n,scale){
 t=Math.max(0,Math.min(64,n))
 const i=Math.min(7,Math.floor(t/8))
 if(i!==idx){
  idx=i;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
  const [name,title,text,tip,q,a,refs]=rows[i]
  if(!aligned){turn=0;mode=0}
  update()
  stageDrawing($('plan'),i,rows[i])
  $('match').textContent=rows[i][7]
  $('notelink').textContent='書類の扱いを実務ノートで確認 →'
  $('notelink').href='実務ノート.html#documents'
  $('topic').textContent=title;$('message').textContent=text
  $('tip').querySelector('i').style.backgroundImage='url(素材/'+(i%2?'gen':'tsugi')+'.webp)'
  $('tip').querySelector('span').textContent=tip
  $('links').replaceChildren(...refs.map(cite))
  $('credit').textContent=src[refs[0]].short+'　'+src[refs[0]].printed+'・PDF '+src[refs[0]].page+'頁'
  $('question').open=false;$('question').querySelector('summary').textContent=q;$('question').querySelector('p').textContent=a
 }
 $('timer').textContent=Math.floor(t)+' / 64秒';$('cursor').value=t
 $('prev').disabled=i===0;$('next').disabled=i===7
 const showSheet=mode===2||mode===0&&t-i*8>=2.79
 $('hint').textContent=showSheet?'':i===6?'撮影箇所が分かりにくいときは見取り図も':rows[i][7]
 $('caption').textContent=(aligned?'固定視点　':'')+(i+1)+' / 8　'+rows[i][0]
 for(const b of compare)b.setAttribute('aria-pressed',aligned&&Number(b.dataset.step)===i)
 site?.draw(t,scale,mode,turn,aligned)
}
const compare=[...document.querySelectorAll('#compareStage button')]
for(const b of compare)b.onclick=()=>{
 pause();video.pause()
 if(!aligned)turn=0
 aligned=true;mode=1;update();render(Number(b.dataset.step)*8+2.25);pause()
}
const choices=[...document.querySelectorAll('.compare button:not(#openPage)')]
function update(){choices.forEach((b,k)=>b.setAttribute('aria-pressed',k===mode))}
choices.forEach((b,k)=>b.onclick=()=>{pause();video.pause();mode=k;if(k===0)aligned=false;if(!aligned)turn=0;update();render(t)})
$('openPage').onclick=()=>{
 $('links').querySelector('button').click()
 document.querySelector('.pavProof[open] [data-zoom]')?.click()
}
const frame=$('look')
frame.onpointerdown=e=>{
 if(!site||!e.isPrimary)return
 pause();frame.setPointerCapture(e.pointerId);start=[e.clientX,turn,e.clientY,site.place.getObjectByName('電子書類').visible]
}
frame.onpointermove=e=>{
 if(!start||!e.isPrimary)return
 if(Math.abs(e.clientX-start[0])<6&&start[3])return
 start[3]=false;mode=1;update()
 turn=Math.min(.37,Math.max(-.37,start[1]-(e.clientX-start[0])/frame.clientWidth))
 render(t)
}
frame.onpointerup=e=>{
 if(start?.[3]&&Math.hypot(e.clientX-start[0],e.clientY-start[2])<7)$('openPage').click()
 start=null
}
frame.onlostpointercapture=()=>{start=null}
frame.tabIndex=0;frame.setAttribute('aria-label','左右の矢印キーで視点を移動、Enterで原頁を拡大')
frame.onkeydown=e=>{
 if(e.key==='Enter'){e.preventDefault();$('openPage').click();return}
 if(!['ArrowLeft','ArrowRight','Home'].includes(e.key))return
 e.preventDefault();pause();mode=1;update();turn=e.key==='Home'?0:Math.min(.52,Math.max(-.52,turn+(e.key==='ArrowLeft'?-.1:.1)));render(t)
}
function seek(n){video.pause();if(aligned){mode=0;turn=0;aligned=false;update()}render(n);pause()}
function play(ms){
 if(ms-last>=49){last=ms;render((ms-origin)/1000)}
 if(t>=64)pause();else tick=requestAnimationFrame(play)
}
$('play').onclick=()=>{if(tick)return pause();video.pause();if(t===64)t=0;aligned=false;mode=0;turn=0;update();origin=performance.now()-1000*t;last=0;$('play').textContent='一時停止';tick=requestAnimationFrame(play)}
$('cursor').oninput=e=>seek(+e.target.value)
$('prev').onclick=()=>seek(idx*8-5.75);$('next').onclick=()=>seek(idx*8+10.25)
$('question').ontoggle=()=>{if($('question').open)pause()}
$('screen').ontoggle=()=>{if(!$('screen').open)return video.pause();pause();if(!video.hasAttribute('src'))video.src=video.dataset.src}
video.onplay=pause
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();video.pause()}})
try{site=stageSite($('look'))}catch(e){const em=document.createElement('p');em.className='warn';em.textContent='3D表示ができません。下の動画と原本をご覧ください。';$('look').append(em);console.error(e)}
window.stage={render,seek,site,rows}
const jump=()=>seek(({report:2.25,when:10.25,cover:18.25,photo:26.25,onsite:34.25,shape:42.25,fill:50.25,submit:58.25})[location.hash.slice(1)]||0)
jump();window.addEventListener('hashchange',jump)
site?.ready.then(()=>render(t)).catch(()=>{$('openPage').textContent='原頁で確認'})
new ResizeObserver(()=>render(t)).observe($('look'))
})()
