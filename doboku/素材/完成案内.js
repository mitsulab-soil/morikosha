;(()=>{
const $=id=>document.getElementById(id),src=window.handoverSources
const rows=[
 ['通知の前','完成通知の前に何をそろえる？','追加・変更指示を含む工事の完成、監督職員が請求した改造の完了、指定資料の整備、変更が必要な場合の最終変更契約の締結。すべてが要件です。','ツギ　橋が架かっても、通知には書類の要件もあります。工事記録写真、出来形管理資料、工事関係図などを原文で確認しましょう。','工事完成通知書は誰に提出する？','受注者が監督職員を通じて発注者に提出します。要件を満たす時点は、監督職員への提出時です。',[0],'工事・改造・指定資料・変更契約を確認'],
 ['通知の相手','同じ書類名でも、誰が出す？','完成検査の書類一覧には「完成通知書」が2行あります。受注者が出す通知と、発注者が検査結果の通知に使う書類です。','ゲン　原本の右にある「作成主体」の列を見よう。名前だけでは、どちらの通知か判断できません。','検査日を知らせるのは誰？','発注者が完成検査に先立ち、監督職員を通じて受注者へ知らせます。検査結果を知らせる通知とは区別します。',[1,10,2],'同名の2行は「作成主体」で見分ける'],
 ['完成検査','検査職員は何と比べる？','検査職員が監督職員と受注者の臨場のもと、工事目的物を契約図書と対比します。出来形、工事管理状況の書類・記録・写真等、週休二日の履行状況を検査します。','ツギ　桁の前で、出来形の項目を読もう。形状、寸法、精度、数量、品質、出来ばえが挙げられています。','検査の対象は現物だけ？','工事管理状況に関する書類、記録、写真等に加えて、週休二日の履行状況も検査項目です。',[2],'契約図書と工事目的物を対比'],
 ['修補','修補が必要と認められたら？','検査職員は、期限を定めて受注者に修補を指示できます。マニュアルでは、検査に合格しないとき、受注者は直ちに修補し、発注者の検査を受けます。','ゲン　画面の丸は見る場所を示すだけです。この橋の部材に不具合があるとは判定していません。','修補完了を確認した場合の期間は？','指示の日から完了確認の日までを、仕様書が参照する契約書第32条第2項の期間に含めません。実際の契約も確認します。',[3,9],'修補の指示と不合格時の対応を区別'],
 ['完成図','寸法と材料規格をどう記す？','受注者は完成状態を工事完成図に記録します。寸法は設計寸法。監督職員の承諾で変更した場合は変更後の寸法、材料規格等は実際に使ったものを表します。','ツギ　線を重ねて桁と付属施設を見比べよう。完成図には施設管理に必要な図面、設計条件、測量情報なども含めます。','工事完成図を省略できる場合は？','各種ブロック製作工など、工事目的物によっては監督職員の承諾を得て省略できます。',[4,11],'寸法は設計、材料規格等は使用実績'],
 ['管理台帳','工事管理台帳には何が入る？','工事目的物の諸元をまとめる施設管理台帳と、品質記録をまとめる品質記録台帳です。受注者は設計図書に従い、原則として電子成果品で作成します。','ゲン　橋の情報を引き継ぐ例です。工事写真と工事帳票は「工事書類」。工事完成図と工事管理台帳は「工事完成図書」です。','供用が始まった後、誰が持つ資料？','施設を供用する限り施設管理者が保有すべき資料です。維持管理、後工事、復旧工事などで必要な情報を含みます。',[5,8,13],'施設管理台帳と品質記録台帳の2つ'],
 ['道路の表','橋梁上部工の「－」の意味は？','道路新築・改築の橋梁上部工（鋼・コンクリート）の例です。表の「〇」と「－」はどちらも受発注者間の事前協議で電子化の範囲等を決めます。','ツギ　平面図は〇、縦断図は－。凡例では、発注図書で標準的と思われる図面と、参考的と思われる図面を区別しています。','右端の工事施設帳票の「●」は？','この行の●は「道路工事完成図等作成要領」に基づく作成と電子納品が必須という意味です。',[6,12],'行・列・凡例を一緒に読む'],
 ['引渡し','引渡しと図書の納品の違いは？','発注者が検査で完成を確認した後、受注者が工事目的物の引渡しを申し出たとき、発注者は直ちに引渡しを受けます。','ゲン　橋そのものの引渡しと、維持管理などに必要な工事完成図書の納品を分けて確認します。','工事完成図書として納品するのは？','受注者は工事完成図と工事管理台帳を納品します。工事完成図には、目的物と監督職員の承諾による省略の規定があります。',[7,8,11],'現物の引渡しと完成図書の納品を区別']
]
const video=$('screen').querySelector('video'),cite=window.handoverCitation
document.addEventListener('handover:open',()=>{pause();video.pause()})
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
  handoverDrawing($('plan'),i,rows[i])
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
 $('hint').textContent=showSheet?'':aligned?'同じ橋の投影例・完成図には使えません':rows[i][7]
 $('caption').textContent=(aligned?['','現場　','輪郭　','透視線図　'][aligned]:'')+(i+1)+' / 8　'+rows[i][0]
 for(const b of compare)b.setAttribute('aria-pressed',Number(b.dataset.step)===aligned)
 site?.draw(t,scale,mode,turn,aligned)
}
const compare=[...document.querySelectorAll('#compareStage button')]
for(const b of compare)b.onclick=()=>{
 pause();video.pause()
 if(!aligned)turn=0
 aligned=Number(b.dataset.step);mode=1;update();render(t);pause()
}
const choices=[...document.querySelectorAll('.compare button:not(#openPage)')]
function update(){choices.forEach((b,k)=>b.setAttribute('aria-pressed',k===mode))}
choices.forEach((b,k)=>b.onclick=()=>{pause();video.pause();mode=k;aligned=false;turn=0;update();render(t)})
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
try{site=handoverSite($('look'))}catch(e){const em=document.createElement('p');em.className='warn';em.textContent='3D表示ができません。下の動画と原本をご覧ください。';$('look').append(em);console.error(e)}
window.handover={render,seek,site,rows}
const jump=()=>seek(({ready:2.25,notice:10.25,inspection:18.25,repair:26.25,drawing:34.25,ledger:42.25,road:50.25,transfer:58.25})[location.hash.slice(1)]||0)
jump();window.addEventListener('hashchange',jump)
site?.ready.then(()=>render(t)).catch(()=>{$('openPage').textContent='原頁で確認'})
new ResizeObserver(()=>render(t)).observe($('look'))
})()
