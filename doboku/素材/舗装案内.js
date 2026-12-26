;(()=>{
const $=id=>document.getElementById(id),src=window.pavingSources
const rows=[
 ['対象範囲','図面と道路の両端を合わせる','車道・路肩部と歩道部を分け、基層・中間層・表層ごとに面積を求めます。ここでは車道の表層だけを見ます。','ツギ　黄色い枠が図面の対象だよ。手前と奥、区間の両端を確かめよう。','本線だけで面積が決まる？','要領の面積は本線、すりつけ部、非常駐車帯の合計です。この例にはすりつけ部と非常駐車帯がありません。',[0],'対象　車道・路肩部の表層'],
 ['平面の寸法','長さと幅を面積にする','幅が一定の長方形です。20 m に 3 m を掛けると、控除を考える前の面積は 60 m² です。','ゲン　上から見ると、どこまでを測ったのかが分かるね。図面の寸法と照合しよう。','CADで面積が出たら、そのまま使える？','要領では CAD の算出結果は、適宜結果を確認した上で適用できるとしています。',[1],'20 m × 3 m ＝ 60 m²'],
 ['平均幅員','幅がちょうど 3.0 m のとき','平均幅員の区分②は 1.4 m 以上 3.0 m 以下です。この区間は幅が一定で、3.0 m は②に入ります。','ツギ　水色の矢印が幅だよ。「以下」と「超」の境目を見てね。','3.0 m を超えたら？','区分③です。1.4 m 未満は区分①です。ほかの工種の区分とは分けて確認します。',[3],'平均幅員 3.0 m　→　区分②'],
 ['厚さと単位','厚さは区分、数量は面積','車道・路肩部の表層の単位は m² です。1層当たりの平均仕上り厚、平均幅員、規格、瀝青材料種類で区分します。','ゲン　表層だけを浮かせた説明図だよ。水色の線が厚さ。実際の施工動作ではないよ。','厚さ 50 mm を掛けて m³ で計上する？','この要領の表層は m² です。50 mm はこの練習で仮定した仕上り厚です。',[2,4],'例の仕上り厚　5 cm ＝ 50 mm'],
 ['控除の判断','建造物を1か所ずつ見る','舗装工中の建造物で1か所 1.0 m² 未満のものは、原則、控除しなくてよいとされています。例の 0.60 m² は引きません。','ツギ　黄色い四角は建造物の上面の例。1か所の面積を見るよ。','ちょうど 1.0 m² なら必ず引く？','「未満」には入りません。12番だけでは控除の要否は決まりません。ほかの条件と原本も確認します。',[5],'この例は控除なし　→　60 m²'],
 ['明細と工事費','表層の1行と工事全体を分ける','60 m² に仮単価 2,000 円/m² を掛けると 12 万円。練習用の明細1行の金額です。国直轄工事の費用構成は原本で確認します。','ゲン　実勢価格を示す数字ではないよ。図の数量と仮単価で単位が合うか確かめよう。','12万円が請負工事費になる？','この額だけでは求められません。国直轄の構成では工事価格と消費税等相当額を合わせます。',[7,8],'60 m² × 2,000 円/m² ＝ 120,000 円']
]
const video=$('screen').querySelector('video'),cite=window.pavingCitation
document.addEventListener('paving:open',()=>{pause();video.pause()})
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
  pavementDrawing($('plan'),i)
  $('match').textContent=rows[i][7]
  $('notelink').textContent='実務ノートで数量を試算する →'
  $('notelink').href='実務ノート.html#design'
  $('topic').textContent=title;$('message').textContent=text
  $('tip').querySelector('i').style.backgroundImage='url(素材/'+(i%2?'gen':'tsugi')+'.webp)'
  $('tip').querySelector('span').textContent=tip
  $('links').replaceChildren(...refs.map(cite))
  $('credit').textContent=(i===5?'工事費積算要領・基準':'数量算出要領')+'　'+src[refs[0]].printed+'・PDF '+src[refs[0]].page+'頁'
  $('question').open=false;$('question').querySelector('summary').textContent=q;$('question').querySelector('p').textContent=a
 }
 $('timer').textContent=Math.floor(t)+' / 48秒';$('cursor').value=t
 $('prev').disabled=i===0;$('next').disabled=i===5
 site?.draw(t,scale)
}
function seek(n){video.pause();render(n);pause()}
function play(ms){
 if(ms-last>=49){last=ms;render((ms-origin)/1000)}
 if(t>=48)pause();else tick=requestAnimationFrame(play)
}
$('play').onclick=()=>{if(tick)return pause();video.pause();if(t===48)t=0;origin=performance.now()-1000*t;last=0;$('play').textContent='一時停止';tick=requestAnimationFrame(play)}
$('cursor').oninput=e=>seek(+e.target.value)
$('prev').onclick=()=>seek(idx*8-2.6);$('next').onclick=()=>seek(idx*8+13.4)
$('question').ontoggle=()=>{if($('question').open)pause()}
$('screen').ontoggle=()=>{if(!$('screen').open)return video.pause();pause();if(!video.hasAttribute('src'))video.src=video.dataset.src}
video.onplay=pause
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();video.pause()}})
try{site=pavingSite($('look'))}catch(e){const em=document.createElement('p');em.className='warn';em.textContent='3D表示ができません。下の動画と原本をご覧ください。';$('look').append(em);console.error(e)}
window.paving={render,seek,site,rows}
const jump=()=>seek(location.hash==='#deduct'?37.4:location.hash==='#cost'?45.4:0)
jump();window.addEventListener('hashchange',jump)
new ResizeObserver(()=>render(t)).observe($('look'))
})()
