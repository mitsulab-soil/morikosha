;(()=>{
const $=id=>document.getElementById(id),src=window.papersSources
const rows=[
 ['施工計画書','いつ、誰に提出する？','受注者は、工事着手前または施工方法が確定した時期に、必要な手順や工法等を施工計画書にまとめ、監督職員に提出します。','ツギ　現場の予定と、原本の「工事着手前または施工方法が確定した時期」を照らし合わせよう。','簡易な工事なら省略できる？','維持工事等の簡易な工事では、監督職員の承諾を得て記載内容の一部を省略できます。',[0],'受注者から監督職員へ','受注者','施工計画書','監督職員'],
 ['施工方法','どの機械をどこで使う？','施工計画書の（7）施工方法には、主要機械、仮設備計画、工事用地等を含めます。マニュアルでは主要工種ごとに作業の流れを記載します。','ゲン　掘削の場面だよ。原本の作業フロー例で、掘削・床付と機械の表示を探そう。','作業の順番だけを書けばよい？','作業環境、施工上の留意事項、施工方法や使用予定機械なども記載します。',[1,2,16,3],'（7）施工方法の記載内容','主要機械','仮設備計画','工事用地等'],
 ['作業の流れ','型枠と鉄筋を図で探す','重力式擁壁の記載例にある、E 型枠組立と G 鉄筋組立を抜き出しました。図の左に、鉄筋組立完了時の段階確認が示されています。','ツギ　板の内側を見て。鉄筋の手前にある型枠を一部省いて、内側が見えるようにしたよ。','例の段階確認では何を見る？','この例は使用材料の確認と設計図書との対比です。現場の対象・時期は適用する設計図書で確認してください。',[3],'重力式擁壁の記載例から抜粋','D 均しコン','E 型枠組立','G 鉄筋組立'],
 ['重要な変更','変更する部分はいつ出す？','重要な変更があれば、その都度、該当工事の着手前に、受注者が変更事項について変更施工計画書を監督職員へ提出します。','ゲン　工期や数量などの軽微な変更は除外されるよ。画面の工事だけで変更の要否は決められないよ。','計画書全体を作り直す？','マニュアルでは変更箇所のみの抜粋でよく、最終的に変更施工計画書としてまとめ直す必要もありません。',[4,15],'重要な変更がある場合の流れ','重要な変更','変更事項を提出','該当工事に着手'],
 ['提出と提示','説明した後、渡す？ 見せる？','提出は書面や資料を説明して差し出すこと。提示は書面や資料を示して説明すること。どちらにも説明が含まれます。','ツギ　受注者から提示する相手には、監督職員のほか検査職員も含まれるね。','提示でも打合せ簿を作る？','このマニュアルでは、提示について工事打合せ簿を作成する必要はありません。',[5,10],'共通仕様書の用語を比べる','説明して差し出す','提出','提示'],
 ['材料の証明','ミルシートは必ず提出？','受注者が品質規格証明書を整備・保管し、監督職員または検査職員の請求時に速やかに提示。設計図書で提出を定めたものは監督職員に提出します。','ゲン　主要資材の記載例には異形棒鋼とミルシートが出てくるよ。提出の指定も原本で確かめよう。','JISマーク表示品は？','表示が認証され実際に表示されたものは、表示状態を示す写真等の確認資料の提示に替えられます。',[6,17],'品質規格証明書の扱い','請求時','速やかに提示','提出の指定'],
 ['発議','誰が、何を発議した？','ここからは別の工事の例です。様式－9の記載例で、発議者は「発注者」、発議事項は「指示」です。内容欄には別添図のとおり施工する旨が書かれています。','ツギ　上段の黒い印を見よう。用紙は橋梁下部工事の例だよ。背景の工事への指示ではないよ。','様式はどこで作成する？','標準帳票を情報共有システムで作成します。機能にない様式はインターネットからダウンロードできます。',[7,11],'様式－9　上段の発議者と発議事項','発議者','発注者','指示'],
 ['処理・回答','空欄は回答不要の意味？','記載例の下段で発注者欄は「指示」、受注者欄は空欄です。指示を受けた受注者は、内容を確認の上、監督職員に回答します。','ゲン　上の発議事項と下の処理・回答を見比べよう。空欄だけで回答の要否は判断できないよ。','上段と下段の両方に「指示」？','この記載例では両方に印があります。回答の扱いはマニュアルの31頁で確認できます。',[8,9,7],'様式－9　下段の発注者欄と受注者欄','指示を受領','内容を確認','監督職員に回答']
]
const video=$('screen').querySelector('video'),cite=window.papersCitation
document.addEventListener('papers:open',()=>{pause();video.pause()})
let mode=0,turn=0,start=null
let tick=0,origin=0,t=0,idx=-1,last=0,site
function pause(){cancelAnimationFrame(tick);tick=0;$('play').textContent=t>=64?'最初から':t?'続きから':'通して再生'}
$('all').append(...src.slice(0,18).map((_,k)=>cite(k)))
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
  $('caption').textContent=(i+1)+' / 8'+'　'+name
  turn=0;mode=0;update()
  papersDrawing($('plan'),i,rows[i])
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
 site?.draw(t,scale,mode,turn)
}
const choices=[...document.querySelectorAll('.compare button:not(#openPage)')]
function update(){choices.forEach((b,k)=>b.setAttribute('aria-pressed',k===mode))}
choices.forEach((b,k)=>b.onclick=()=>{pause();video.pause();mode=k;turn=0;update();render(t)})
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
function seek(n){video.pause();render(n);pause()}
function play(ms){
 if(ms-last>=49){last=ms;render((ms-origin)/1000)}
 if(t>=64)pause();else tick=requestAnimationFrame(play)
}
$('play').onclick=()=>{if(tick)return pause();video.pause();if(t===64)t=0;mode=0;turn=0;update();origin=performance.now()-1000*t;last=0;$('play').textContent='一時停止';tick=requestAnimationFrame(play)}
$('cursor').oninput=e=>seek(+e.target.value)
$('prev').onclick=()=>seek(idx*8-5.75);$('next').onclick=()=>seek(idx*8+10.25)
$('question').ontoggle=()=>{if($('question').open)pause()}
$('screen').ontoggle=()=>{if(!$('screen').open)return video.pause();pause();if(!video.hasAttribute('src'))video.src=video.dataset.src}
video.onplay=pause
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();video.pause()}})
try{site=papersSite($('look'))}catch(e){const em=document.createElement('p');em.className='warn';em.textContent='3D表示ができません。下の動画と原本をご覧ください。';$('look').append(em);console.error(e)}
window.papers={render,seek,site,rows}
const jump=()=>seek(({method:13.4,flow:21.4,change:29.4,show:37.4,proof:45.4,issue:53.4,reply:61.4})[location.hash.slice(1)]||0)
jump();window.addEventListener('hashchange',jump)
site?.ready.then(()=>render(t)).catch(()=>{$('openPage').textContent='原頁で確認'})
new ResizeObserver(()=>render(t)).observe($('look'))
})()
