;(()=>{
const $=id=>document.getElementById(id),src=window.costGuideSources
const rows=[
["全体像","設計書のどこまでが工事価格？","国交省直轄の土木工事を請負施工に付す場合の例です。直接工事費に共通仮設費を加えると純工事費です。","ツギ　現場管理費を加えると工事原価。そこへ一般管理費等を加えたところが工事価格です。","間接工事費はもう一度足す？","共通仮設費と現場管理費が間接工事費です。この二つを足した後に、重ねて加えません。",[0,9,10,8],"工事価格 ＋ 消費税等相当額 ＝ 請負工事費"],
["材料費","材料の設計単価に含むものは？","材料の設計単価は、物価資料等を参考に、買入価格、買入れに要する費用、購入場所から現場までの運賃を合わせます。","ゲン　材料の数量は、標準使用量に運搬・貯蔵・施工中の損失量を実状に即して加えます。","機械器具の運搬はどこにある？","共通仮設費の運搬費です。材料の設計単価に含む運賃との違いを原頁で確認できます。",[1,11],"材料の価格は原則、入札時の市場価格"],
["直接工事費","直接工事費は何に分かれる？","箇所または工事種類により、各工事部門を工種、種別、細別、名称に区分し、区分ごとに材料費・労務費・直接経費の三つを積算します。","ツギ　並んだ管は材料の例です。労務費と直接経費も別の項目で見てみましょう。","労務費の項目は？","所要人員と労務賃金です。所要人員では現場条件、工事規模や標準的な歩掛について記載があります。",[2,12,1],"材料費・労務費・直接経費"],
["安全施設","安全施設等の費用はどこ？","共通仮設費の中に安全費があります。安全施設等の費用、安全管理等の費用、その他の必要な安全対策等の費用を含みます。","ゲン　柵は安全施設をイメージするための図です。次の場面の研修訓練と比べてみてください。","安全費を含む共通仮設費は純工事費の中？","はい。直接工事費と共通仮設費を合わせたものが純工事費です。",[3,10,0],"共通仮設費 → 安全費 → 安全施設等"],
["安全訓練","現場労働者の研修訓練はどこ？","現場管理費の「安全訓練等に要する費用」には、現場労働者の安全・衛生に要する費用や研修訓練等の費用が入ります。","ツギ　安全施設等は共通仮設費の安全費。同じ「安全」でも、何に要する費用かで見比べます。","現場事務所の営繕に要する費用は？","共通仮設費の営繕費に記載があります。研修訓練の費用とは項目が違います。",[4,10,3,13],"現場管理費 → 安全訓練等に要する費用"],
["一般管理費等","工事原価に何を加える？","工事原価に一般管理費等を加えると工事価格です。一般管理費等は、工事を施工する企業が継続して運営するために必要な費用です。","ゲン　ここでは現場の費用から、会社の運営に関わる費用へと視点を移します。","一般管理費等には何が含まれる？","一般管理費を構成する各費目と付加利益です。付加利益の項目は別紙の次の頁に続きます。",[5,14,0],"工事原価 ＋ 一般管理費等 ＝ 工事価格"],
["税相当額","税率を掛けるのはどの金額？","工事価格に消費税及び地方消費税の税率を掛けた額が消費税等相当額です。これを工事価格に加えると請負工事費です。","ツギ　図の工事価格には、すでに一般管理費等が含まれています。税相当額を加える位置を見てください。","この基準が定めているのは？","予定価格の算定を適正にするため、設計書に計上すべき請負工事費の算定に必要な事項を定めています。",[6,0,9],"工事価格が消費税等相当額の計算の基礎"],
["適用と特例","どんな工事にも同じ基準？","国交省直轄の基準です。主に工場製作に係る鋼橋製作等の工事や、設備又は営繕関係を主体とする工事には、この要領によらないことができます。","ゲン　ほかにも、この要領によることが著しく不適当または困難と認められる工事があります。運用は別に定められます。","この通知はいつから適用？","令和8年4月1日です。自治体での実務は所属先の規程、契約図書、適用する原本を確認してください。",[7,8,9],"適用する基準と版を原本で確認"]
]
const video=$('screen').querySelector('video'),cite=window.costGuideCitation
document.addEventListener('costGuide:open',()=>{pause();video.pause()})
let mode=0,turn=0,start=null
let tick=0,origin=0,t=0,idx=-1,last=0,site
function pause(){cancelAnimationFrame(tick);tick=0;$('play').textContent=t>=64?'最初から':t?'続きから':'通して再生'}
$('all').append(...src.map((_,k)=>cite(k)))
const parts=['直接工事費','共通仮設費','現場管理費','一般管理費等','消費税等相当額']
const totals=[['純工事費',0,1],['間接工事費',1,2],['工事原価',0,1,2],['工事価格',0,1,2,3],['請負工事費',0,1,2,3,4]]
$('parts').append(...parts.map(text=>{const li=document.createElement('li');li.textContent=text;return li}))
function selectTotal(j){
 const [term,...ids]=totals[j]
 Array.from($('totals').children).forEach((b,k)=>b.setAttribute('aria-pressed',j===k))
 Array.from($('parts').children).forEach((li,k)=>li.classList.toggle('in',ids.includes(k)))
 $('sum').textContent=term+' ＝ '+ids.map(k=>parts[k]).join(' ＋ ')
}
totals.forEach(([title],j)=>{
 const b=document.createElement('button');b.textContent=title
 b.onclick=()=>{pause();video.pause();selectTotal(j)}
 $('totals').append(b)
})
$('treeRefs').append(cite(0),cite(10))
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
  turn=0;mode=0;selectTotal([3,0,0,0,1,3,4,4][i])
  update()
  $('plan').dataset.view='';costGuideDrawing($('plan'),i,false)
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
 const showSheet=mode===2||mode===0&&t-i*8>=3.65
 const variant=rows[i][7]
 $('match').textContent=variant
 $('hint').textContent=showSheet?'端末を押して原頁を拡大':i===0?'管・柵・講習のボードを押して費目を見る':'こびとを押すと問いと解説が開きます'
 $('caption').textContent=(i+1)+' / 8　'+rows[i][0]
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
const narrow=matchMedia('(max-width:860px)')
function positionBreakdown(){
 const table=document.querySelector('.mix')
 if(narrow.matches)document.querySelector('.view').after(table)
 else document.querySelector('.how').before(table)
}
positionBreakdown();narrow.addEventListener('change',positionBreakdown)
function chooseAt(x,y){
 const r=frame.getBoundingClientRect()
 const key=site.pick(2*(x-r.left)/r.width-1,1-2*(y-r.top)/r.height)
 if(key==='page')return $('openPage').click()
 if(key==='ask')return $('ask').click()
 const i=({material:1,facility:3,training:4})[key]
 if(i===undefined)return
 if(i===idx)return $('ask').click()
 seek(i*8+2.25)
}
frame.onpointerdown=e=>{
 if(!site||!e.isPrimary)return
 pause();frame.setPointerCapture(e.pointerId);start=[e.clientX,turn,e.clientY,false]
}
frame.onpointermove=e=>{
 if(!start||!e.isPrimary)return
 if(!start[3]&&Math.abs(e.clientX-start[0])<6)return
 start[3]=true;mode=1;update()
 turn=Math.min(.37,Math.max(-.37,start[1]-(e.clientX-start[0])/frame.clientWidth))
 render(t)
}
frame.onpointerup=e=>{
 if(start&&!start[3]&&Math.hypot(e.clientX-start[0],e.clientY-start[2])<7)chooseAt(e.clientX,e.clientY)
 start=null
}
frame.onlostpointercapture=()=>{start=null}
frame.tabIndex=0;frame.setAttribute('aria-label','左右の矢印キーで視点を移動、Enterで原頁を拡大')
frame.onkeydown=e=>{
 if(e.key==='Enter'){e.preventDefault();$('openPage').click();return}
 if(!['ArrowLeft','ArrowRight','Home'].includes(e.key))return
 e.preventDefault();pause();mode=1;update();turn=e.key==='Home'?0:Math.min(.52,Math.max(-.52,turn+(e.key==='ArrowLeft'?-.1:.1)));render(t)
}
function seek(n){video.pause();if(Math.floor(n/8)===idx){mode=0;turn=0;update()}render(n);pause()}
function play(ms){
 if(ms-last>=49){last=ms;render((ms-origin)/1000)}
 if(t>=64)pause();else tick=requestAnimationFrame(play)
}
$('play').onclick=()=>{if(tick)return pause();video.pause();if(t===64)t=0;mode=0;turn=0;update();origin=performance.now()-1000*t;last=0;$('play').textContent='一時停止';tick=requestAnimationFrame(play)}
$('cursor').oninput=e=>seek(+e.target.value)
$('prev').onclick=()=>seek(idx*8-5.75);$('next').onclick=()=>seek(idx*8+10.25)
$('ask').onclick=()=>{pause();$('question').open=true;$('question').scrollIntoView({block:'nearest'});$('question').querySelector('summary').focus({preventScroll:true})}
$('question').ontoggle=()=>{if($('question').open)pause();$('ask').setAttribute('aria-expanded',$('question').open)}
$('screen').ontoggle=()=>{if(!$('screen').open)return video.pause();pause();if(!video.hasAttribute('src'))video.src=video.dataset.src}
video.onplay=pause
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();video.pause()}})
try{site=costGuideSite($('look'))}catch(e){const em=document.createElement('p');em.className='warn';em.textContent='3D表示ができません。下の動画と原本をご覧ください。';$('look').append(em);console.error(e)}

window.costGuide={render,seek,site,rows}
const jump=()=>seek(({price:2.25,material:10.25,direct:18.25,facility:26.25,training:34.25,overhead:42.25,tax:50.25,scope:58.25})[location.hash.slice(1)]||0)
jump();window.addEventListener('hashchange',jump)
site?.ready.then(()=>render(t)).catch(()=>{$('openPage').textContent='原頁で確認'})
new ResizeObserver(()=>render(t)).observe($('look'))
})()
