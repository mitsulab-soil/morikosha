;(()=>{
const $=id=>document.getElementById(id),src=window.groundSources
const rows=[
 ['当初図','図面のどこに岩盤がある？','黄色の破線は当初横断図の推定岩盤線です。この例では、設計図書に示された地質条件と現地が異なる場合を扱います。','ツギ　まず図面で推定した位置を追おう。「重ねる」で同じ断面を比べられるよ。','土質が違う例はどこにある？','ガイドラインのⅠ 4（3）の例1です。地質を含む自然条件の説明も同じ頁にあります。',[0,4],'横断図 G-01　／　架空の比較例'],
 ['相違の発見','違いを発見したら、誰に伝える？','掲載契約書の第18条第1項第4号に当たる場合、受注者は直ちに監督職員に通知し、確認を請求します。','ゲン　水色は現地で確認したと仮定した線。見た目から岩質を判定する練習ではないよ。','明示のない条件も同じ号？','明示されていない施工条件で予期できない特別な状態が生じた場合は、第5号です。',[1],'受注者 → 監督職員　直ちに通知・確認請求'],
 ['対比図','確認に使う資料は？','受注者は施工前と施工途中に自らの負担で照査し、該当する事実があれば確認できる資料を監督職員に提出して確認を求めます。','ツギ　設計図との対比図が資料の一例だよ。赤い丸は同じ横位置の上下の違いを示すよ。','照査を超える資料の作成は？','この仕様書では契約書第19条により監督職員の指示によるとしています。',[2],'資料の例　現地地形図・設計図との対比図'],
 ['立会調査','監督職員が調べるのはいつ？','確認請求を受けた時や自ら発見した時は、受注者の立会いの上、直ちに調査します。受注者が立会いに応じない場合は立会いなしでも行えます。','ゲン　発注者が受注者の意見を聴いて結果をまとめ、必要な指示を含めて受注者に通知するよ。','通知の起点は発見日？','調査終了後14日以内です。やむを得ず間に合わない場合は、事前に受注者の意見を聴き延長できます。',[3],'掲載契約書の例　調査と結果の通知'],
 ['照査の範囲','線を直すことと図の再作成','当初横断図の推定岩盤線の変更は照査に含まれます。施工中に判明したその変更に伴い必要な横断図の再作成は、照査の範囲を超えます。','ツギ　線の修正と横断図の再作成。事例2のただし書きまで読んでね。','範囲を超えた再作成費は？','この事例では発注者負担です。受注者に作成を指示する場合の扱いも右側の欄で確認できます。',[4],'事例2　推定岩盤線の変更と横断図の再作成'],
 ['設計変更','目的物の変更を伴う？','第4号の事実が確認され変更が必要な場合、工事目的物の変更を伴えば発注者が、伴わなければ受発注者が協議して発注者が変更します。','ゲン　この図の差だけで変更を確定しないでね。事実の確認と変更の必要性が条件だよ。','工期や代金は自動的に変わる？','第4項で設計図書を訂正・変更した場合に、発注者が必要と認めるときに工期や請負代金額を変更します。',[5],'掲載契約書 第18条　事実確認と必要性']
]
const video=$('screen').querySelector('video'),cite=window.groundCitation
document.addEventListener('ground:open',()=>{pause();video.pause()})
let probe=null,mode=0,turn=0,start=null
let tick=0,origin=0,t=0,idx=-1,last=0,site
function pause(){cancelAnimationFrame(tick);tick=0;$('play').textContent=t>=48?'最初から':t?'続きから':'通して再生'}
$('all').append(...src.map((_,k)=>cite(k)))
const buttons=rows.map(([name],i)=>{
 const b=document.createElement('button');b.innerHTML='<span>'+'0'+(i+1)+'</span>'+name
 b.onclick=()=>seek(i*8+5.4);$('steps').append(b);return b
})
function render(n,scale){
 t=Math.max(0,Math.min(48,n))
 const i=Math.min(5,Math.floor(t/8))
 if(i!==idx){
  idx=i;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
  const [name,title,text,tip,q,a,refs]=rows[i]
  $('caption').textContent=(i+1)+' / 6'+'　'+name
  probe=null;mode=i===0?0:2;turn=0;update()
  $('match').textContent=rows[i][7]
  $('notelink').textContent='設計・積算の実務ノートへ →'
  $('notelink').href='実務ノート.html#design'
  $('topic').textContent=title;$('message').textContent=text
  $('tip').querySelector('i').style.backgroundImage='url(素材/'+(i%2?'gen':'tsugi')+'.webp)'
  $('tip').querySelector('span').textContent=tip
  $('links').replaceChildren(...refs.map(cite))
  $('credit').textContent=(i===2?'共通仕様書':'設計変更ガイドライン')+'　'+src[refs[0]].printed+'・PDF '+src[refs[0]].page+'頁'
  $('question').open=false;$('question').querySelector('summary').textContent=q;$('question').querySelector('p').textContent=a
 }
 $('timer').textContent=Math.floor(t)+' / 48秒';$('cursor').value=t
 $('prev').disabled=i===0;$('next').disabled=i===5
 site?.draw(t,scale,mode,turn,probe)
}
const choices=[...document.querySelectorAll('.compare button')]
function update(){
 choices.forEach((b,k)=>b.setAttribute('aria-pressed',k===mode))
 $('probe').value=probe??profileG.defaults[idx]
 $('probe').setAttribute('aria-valuetext','左から'+(Number($('probe').value)+1)+'番目、全30か所')
 groundDrawing($('plan'),idx,mode===3?2:mode,probe)
}
choices.forEach((b,k)=>b.onclick=()=>{pause();mode=k;update();render(t)})
function pick(value){
 pause();video.pause();mode=2;turn=0
 probe=Math.max(0,Math.min(29,Math.round(value)))
 update();render(t)
}
$('probe').oninput=e=>pick(+e.target.value)
$('resetView').onclick=()=>{pause();probe=null;turn=0;mode=idx===0?0:2;update();render(t)}
function chart(e){
 const rect=$('plan').getBoundingClientRect()
 pick((((e.clientX-rect.left)/rect.width*480-240)/34+5.87)/.4)
}
$('plan').onpointerdown=e=>{if(!e.isPrimary)return;$('plan').setPointerCapture(e.pointerId);chart(e)}
$('plan').onpointermove=e=>{if($('plan').hasPointerCapture(e.pointerId))chart(e)}
const frame=$('look')
frame.onpointerdown=e=>{
 if(!site||!e.isPrimary)return
 pause();frame.setPointerCapture(e.pointerId);start=[e.clientX,turn]
}
frame.onpointermove=e=>{
 if(!start||!e.isPrimary)return
 turn=Math.min(.52,Math.max(-.52,start[1]-(e.clientX-start[0])/frame.clientWidth))
 render(t)
}
frame.onlostpointercapture=()=>{start=null}
frame.tabIndex=0;frame.setAttribute('aria-label','左右の矢印キーで視点を移動')
frame.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','Home'].includes(e.key))return
 e.preventDefault();pause();turn=e.key==='Home'?0:Math.min(.52,Math.max(-.52,turn+(e.key==='ArrowLeft'?-.1:.1)));render(t)
}
function seek(n){video.pause();render(n);pause()}
function play(ms){
 if(ms-last>=49){last=ms;render((ms-origin)/1000)}
 if(t>=48)pause();else tick=requestAnimationFrame(play)
}
$('play').onclick=()=>{if(tick)return pause();video.pause();if(t===48)t=0;probe=null;mode=t<8?0:2;turn=0;update();origin=performance.now()-1000*t;last=0;$('play').textContent='一時停止';tick=requestAnimationFrame(play)}
$('cursor').oninput=e=>seek(+e.target.value)
$('prev').onclick=()=>seek(idx*8-2.6);$('next').onclick=()=>seek(idx*8+13.4)
$('question').ontoggle=()=>{if($('question').open)pause()}
$('screen').ontoggle=()=>{if(!$('screen').open)return video.pause();pause();if(!video.hasAttribute('src'))video.src=video.dataset.src}
video.onplay=pause
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();video.pause()}})
try{site=groundSite($('look'))}catch(e){const em=document.createElement('p');em.className='warn';em.textContent='3D表示ができません。下の動画と原本をご覧ください。';$('look').append(em);console.error(e)}
window.ground={render,seek,site,rows}
const phases=['plan','difference','compare','survey','scope','change']
const jump=()=>{
 const i=phases.indexOf(location.hash.slice(1))
 seek(i<0?0:i*8+5.4)
}
jump();window.addEventListener('hashchange',jump)
new ResizeObserver(()=>render(t)).observe($('look'))
})()
