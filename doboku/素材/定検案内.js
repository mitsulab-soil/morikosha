;(()=>{
const $=id=>document.getElementById(id),src=window.periodicSources
const rows=[["対象と頻度", "どの橋が対象になる？", "道路法上の道路にある橋長2.0 m以上の道路橋が、この技術的助言の対象です。5年に1回を基本とし、必要に応じて短い間隔を検討します。", "ツギ　健全性の診断の区分を適切に行うために必要な知識と技能を有する人が点検する体制を整えます。", "写真を収めた直轄要領の対象は？", "国土交通省と内閣府沖縄総合事務局が管理する道路橋です。ここでは写真を参考例として扱います。", [0, 8], "技術的助言と直轄要領の対象を区別"],
 ["状態把握", "桁から支承へ、何を見る？", "耐荷性能、耐久性能、その他の使用目的との適合性をどこまで満たすか。評価に必要と考えられる情報を、近接目視か同等の評価が行える方法で集めます。", "ゲン　手引きの例で、主桁から上下部接続部へ、支承部から下部構造へと荷重を伝える働きを見てみよう。", "診断の際、どの部分も考慮する？", "上部構造・下部構造・上下部接続部についての検討結果も考慮することが望ましいとされています。", [1, 12, 6], "機能を意識して状態を把握"],
 ["支承部", "桁を支える場所に注目", "直轄要領の参考例です。支承部や支点部は環境的に腐食が生じやすく、腐食が支承の機能に影響していることもあります。", "ツギ　丸印は支承部の位置です。実際の腐食は「原頁を拡大」で、写真と右側の説明を一緒に確認しましょう。", "同じ種類の損傷なら状態も同じ？", "配置や材料などの影響があるため、一概には言えません。参考資料2の冒頭も参照してください。", [2, 8, 13], "直轄の参考例　支承部と支点部の腐食"],
 ["桁端", "主桁の板が交わるところ", "直轄要領の例は、支承部の主桁ウエブ（腹板）と下フランジの境界です。局部的な腐食で著しい板厚減少や亀裂に至る場合に注目します。", "ゲン　原頁の写真には、もともと赤い矢印があります。位置を模型で確かめて、写真の矢印を追ってみよう。", "範囲がごく小さくても？", "この事例では、範囲がごく小さくても主桁が座屈するなどの可能性が示されています。", [3, 13], "直轄の参考例　支承部付近の主桁"],
 ["床版下面", "桁の間を見上げる", "直轄の例では、漏水を伴う密な格子状のひびわれがある場合や、床版下面に広く湿ったひびわれが集中する箇所がある場合を挙げています。", "ツギ　写真と説明は同じ行にあります。ひびわれの分布と水の状態を、組み合わせて読んでみましょう。", "この例で示されるおそれは？", "ブロック化したコンクリート塊が落下する可能性があります。診断では第三者被害のおそれも考慮します。", [4, 6, 13], "直轄の参考例　漏水や湿りとひびわれ"],
 ["路下条件", "橋の下に道路がある？", "手引きの様式1⑦では、橋の下の道路が緊急輸送道路に指定されているかを記録します。跨道橋以外の場合、この指定状況の欄は「×」です。", "ゲン　「指定無し」は、下の道路が緊急輸送道路に指定されていない場合です。「×」と区別しましょう。", "下の道路が指定無しなら管理者名は？", "指定の有無にかかわらず記入します。この様式は参考です。所属自治体で使う様式も確認してください。", [5, 11], "手引きの記入例　指定状況と管理者名"],
 ["診断", "次の点検までを考える", "次回の点検までに遭遇する状況を想定し、橋の状態を推定します。道路機能への支障や第三者被害のおそれを踏まえ、望ましい措置を検討します。", "ツギ　監視、維持、補修・補強などの修繕、撤去、通行規制・通行止めなど、措置の内容を診断に反映します。", "診断の区分はどの単位で決める？", "施設単位ごとです。参考写真だけを見てこの橋の区分を決める演習は行いません。", [6, 13], "措置の内容を反映し、施設ごとに区分"],
 ["記録", "次に使える形で残す", "被災時の対応を含む維持管理に活用できるよう、橋梁名、施設ID、路下条件、健全性の診断の区分などを記録します。", "ゲン　構造安全性、予防保全の必要性、第三者被害発生の可能性などを含む、措置に関する技術的見解の記録が望まれます。", "定期点検実施年月日はいつ？", "健全性の診断の区分を決めるために、知識と技能を持つ人が状態の把握を行った末日です。", [7, 9, 10], "点検実施年月日は状態把握の末日"]]
const video=$('screen').querySelector('video'),cite=window.periodicCitation
document.addEventListener('periodic:open',()=>{pause();video.pause()})
let aligned=false,mode=0,turn=0,start=null
let tick=0,origin=0,t=0,idx=-1,last=0,site
function pause(){cancelAnimationFrame(tick);tick=0;$('play').textContent=t>=64?'最初から':t?'続きから':'通して再生'}
$('all').append(...src.map((_,k)=>cite(k)))
const buttons=rows.map(([name],i)=>{
 const b=document.createElement('button');b.innerHTML='<span>'+'0'+(i+1)+'</span>'+name
 b.onclick=()=>seek(i*8+2.25);$('steps').append(b);return b
})
// 手引きの様式例。指定有無を現場の景色から推定しない。入力・保存・送信なし。
const designation=$('designation')
let lastNote=''
function noteExample(i){
 const river=aligned===1
 const key=i+'_'+river+'_'+designation.value
 if(key===lastNote)return
 lastNote=key
 const box=$('noteBox')
 box.hidden=![5,7].includes(i)
 if(box.hidden)return
 $('practiceRoad').hidden=i!==5||river
 $('noteRef').replaceChildren()
 if(i===7){
  $('noteName').textContent='様式1 ⑰　日付の書き方'
  $('howTo').textContent='手引きの記入例　2023.04.01'
  $('noteInfo').textContent='診断の区分を決めるために、知識と技能を持つ人が状態把握を行った末日を、西暦の半角数字で記入します。「年月日」の文字は付けません。'
  $('noteRef').append(cite(10))
  return
 }
 $('noteName').textContent='様式1 ⑦　指定状況の記入例'
 $('howTo').textContent=river?'この例の指定状況欄は「×」':designation.value?'指定状況欄は「'+designation.value+'」':'指定状況は景色から決められません。上の欄で例を選べます。'
 $('noteInfo').textContent=river?'この模型では橋の下に道路がありません。「指定無し」と区別します。':'指定の有無を問わず、下の道路の管理者名も記入します。道路法外の道路（河川用道路など）も対象です。'
}
designation.onchange=()=>{pause();noteExample(idx)}
function render(n,scale){
 t=Math.max(0,Math.min(64,n))
 const i=Math.min(7,Math.floor(t/8))
 if(i!==idx){
  designation.value=''
  const back=document.querySelector('.pivot a[href*="#field/inspect"]')
  if(back){
   const part=[0,0,4,5,6,3,0,0][i]
   back.href='index.html#field/inspect'+(part?'/mark'+part:'')
   back.textContent=part?rows[i][0]+'の3D現場':'点検の現場'
  }
  idx=i;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
  const [name,title,text,tip,q,a,refs]=rows[i]
  if(!aligned){turn=0;mode=0}
  update()
  periodicDrawing($('plan'),i,rows[i])
  $('match').textContent=rows[i][7]
  $('notelink').textContent='工事全体の流れへ →'
  $('notelink').href='工事の流れ.html'
  $('topic').textContent=title;$('message').textContent=text
  $('tip').querySelector('i').style.backgroundImage='url(素材/'+(i%2?'gen':'tsugi')+'.webp)'
  $('tip').querySelector('span').textContent=tip
  $('links').replaceChildren(...refs.map(cite))
  $('credit').textContent=src[refs[0]].short+'　'+src[refs[0]].printed+'・PDF '+src[refs[0]].page+'頁'
  $('ask').setAttribute('aria-label',tip.slice(0,2)+'の問いを開く　'+q);$('question').open=false;$('question').querySelector('summary').textContent=q;$('question').querySelector('p').textContent=a
 }
 $('timer').textContent=Math.floor(t)+' / 64秒';$('cursor').value=t
 $('prev').disabled=i===0;$('next').disabled=i===7
 const showSheet=mode===2||mode===0&&t-i*8>=2.79
 const variant=i===5?(aligned===1?'跨道橋以外 → 指定状況「×」':'跨道橋 → 指定状況を確認'):rows[i][7]
 noteExample(i)
 $('match').textContent=variant
 $('hint').textContent=showSheet?'':variant
 $('caption').textContent=(i+1)+' / 8　'+rows[i][0]+(i===5?(aligned===1?'　川':'　道路'):'')
 for(const b of compare)b.setAttribute('aria-pressed',i===5&&Number(b.dataset.step)===(aligned||2))
 site?.draw(t,scale,mode,turn,aligned)
}
const compare=[...document.querySelectorAll('#compareStage button')]
for(const b of compare)b.onclick=()=>{
 pause();video.pause()
 if(!aligned)turn=0
 designation.value='';aligned=Number(b.dataset.step);mode=1;update();render(42.25);pause()
}
const choices=[...document.querySelectorAll('.compare button:not(#openPage)')]
function update(){choices.forEach((b,k)=>b.setAttribute('aria-pressed',k===mode))}
choices.forEach((b,k)=>b.onclick=()=>{pause();video.pause();mode=k;turn=0;update();render(t)})
$('openPage').onclick=()=>{
 $('links').querySelector('button').click()
 const dialog=document.querySelector('.pavProof[open]')
 dialog?.querySelector(dialog.querySelector('[data-pair]').hidden?'[data-zoom]':'[data-photo]')?.click()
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
function seek(n){video.pause();if(aligned||Math.floor(n/8)===idx){mode=0;turn=0;aligned=false;update()}render(n);pause()}
function play(ms){
 if(ms-last>=49){last=ms;render((ms-origin)/1000)}
 if(t>=64)pause();else tick=requestAnimationFrame(play)
}
$('play').onclick=()=>{if(tick)return pause();video.pause();if(t===64)t=0;aligned=false;mode=0;turn=0;update();origin=performance.now()-1000*t;last=0;$('play').textContent='一時停止';tick=requestAnimationFrame(play)}
$('cursor').oninput=e=>seek(+e.target.value)
$('prev').onclick=()=>seek(idx*8-5.75);$('next').onclick=()=>seek(idx*8+10.25)
$('ask').onclick=()=>{pause();$('question').open=true;$('question').scrollIntoView({block:'nearest'});$('question').querySelector('summary').focus({preventScroll:true})}
$('question').ontoggle=()=>{if($('question').open)pause();$('ask').setAttribute('aria-expanded',$('question').open)}
$('screen').ontoggle=()=>{if(!$('screen').open)return video.pause();pause();if(!video.hasAttribute('src'))video.src=video.dataset.src}
video.onplay=pause
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();video.pause()}})
try{site=periodicSite($('look'))}catch(e){const em=document.createElement('p');em.className='warn';em.textContent='3D表示ができません。下の動画と原本をご覧ください。';$('look').append(em);console.error(e)}
window.periodic={render,seek,site,rows}
const jump=()=>seek(({scope:2.25,state:10.25,bearing:18.25,end:26.25,slab:34.25,under:42.25,decision:50.25,record:58.25})[location.hash.slice(1)]||0)
jump();window.addEventListener('hashchange',jump)
site?.ready.then(()=>render(t)).catch(()=>{$('openPage').textContent='原頁で確認'})
new ResizeObserver(()=>render(t)).observe($('look'))
})()
