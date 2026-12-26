;(()=>{
const $=id=>document.getElementById(id),src=window.drainageSources
const rows=[["水路勾配", "どちら側から据える？", "関東地方整備局の道路改良工事の例です。受注者は下流側または低い側から側溝を設置し、底面が滑らかで一様な勾配になるように施工します。", "ツギ　模型の低い側は右手の集水ます側です。水の流れと、部材を据えていく向きを見比べましょう。", "設計図書の勾配で施工しにくいときは？", "現地の状況で示された水路勾配により難い場合、受注者は設計図書に関して監督職員と協議します。", [0, 9], "側溝の設置は下流側または低い側から"],
 ["継目", "底面をたどって継目へ", "プレキャストＵ型側溝の例です。継目部では付着と水密性を保ち、段差が生じないよう注意して施工します。", "ゲン　隣の製品と接するところが継目です。底面と両側の壁のつながりを丸印の位置で見てみましょう。", "同じ項には他に何が載っている？", "コルゲートフリュームと自由勾配側溝です。原頁で対象となる種類を確認できます。", [1, 9], "付着・水密性・段差の有無"],
 ["集水ます", "基礎と接続部を分けて見る", "集水桝の基礎は支持力が均等になるようにし、不陸が生じないようにします。小型水路工との接続部は漏水が生じないように施工します。", "ツギ　断面で見ると、下の基礎と横の接続部が分かります。支持力の均等さは模型だけでは判定できません。", "仕様書のどの項を開く？", "第1項に基礎、第2項に接続部の漏水防止があります。仕様書での表記は「集水桝」です。", [2, 9], "基礎の不陸と接続部の漏水に注目"],
 ["蓋と路面", "高さを比べる相手は？", "集水桝の蓋は、本体と路面の両方に対して段差が生じないよう平坦に設置します。", "ゲン　丸印は蓋の縁と路面との境です。高さ調整が必要な場合、受注者は設計図書に関して監督職員の承諾を得ます。", "側溝の勾配により難い場合と同じ？", "側溝の水路勾配により難いときは協議、集水桝で路面との高さ調整が必要なときは承諾です。", [3, 0], "路面との高さ調整には監督職員の承諾"],
 ["道路巡回", "普段と豪雨時の違いは？", "ここからは直轄国道の例です。定期巡回では徒歩で道路施設の状況等を確認します。豪雨などの異常気象時や災害発生時には異常時巡回の規定があります。", "ツギ　異常時巡回では道路施設の被災状況や通行の可否などを把握します。模型から通行の可否は決められません。", "通常巡回では何を見る？", "主に道路パトロールカー等で道路の異状や利用状況などを確認します。詳細は3.1（1）1）を参照してください。", [4, 8, 10], "国が管理する自動車専用道路以外の一般国道"],
 ["土砂の堆積", "水の通り道を比べる", "直轄国道では、土砂の堆積などによる通水阻害を防ぐため、通水阻害箇所を抽出し、年に1回を目安に適切な頻度を設定して排水構造物を清掃します。", "ゲン　同じ視点で土砂の有無を切り替えられます。水位・堆積量・流速は説明用で、清掃の判定値には使えません。", "どの自治体でも年に1回？", "直轄国道の目安です。特別な事情がある場合の頻度は3.2（2）も確認します。自治体での扱いは所属先に従います。", [5, 8, 11], "通水阻害箇所を抽出し、清掃頻度を設定"],
 ["清掃前", "施工前に受ける指示は？", "関東地方整備局の道路清掃工の例です。受注者は施工後の出来高をどう確認するかについて、施工前に監督職員の指示を受けます。", "ツギ　排水施設清掃工では、清掃する時期と箇所についても監督職員から指示を受けます。", "清掃で生じた土砂や泥土は？", "受注者は、車道や歩道上に飛散させてはなりません。排水施設清掃工の第2項です。", [6, 7], "出来高の確認方法・清掃の時期と箇所"],
 ["復旧と報告", "蓋を外した場合の復旧は？", "排水施設清掃工のために蓋などを取り外した場合、受注者は作業終了後、速やかにがたつきがないよう完全に据え付けます。", "ゲン　清掃が完了したら、受注者は速やかに監督職員に報告します。蓋の復旧と報告の両方を原頁で確認しましょう。", "蓋の復旧と報告はそれぞれ何項？", "蓋の復旧は第3項、完了後の報告は第1項です。模型は蓋の取扱方法や安全手順を示していません。", [7], "蓋などの復旧と、完了後の速やかな報告"]]
const video=$('screen').querySelector('video'),cite=window.drainageCitation
document.addEventListener('drainage:open',()=>{pause();video.pause()})
let aligned=false,mode=0,turn=0,start=null
let tick=0,origin=0,t=0,idx=-1,last=0,site
let flowTick=0
function stopFlow(){cancelAnimationFrame(flowTick);flowTick=0;$('flowPlay').textContent='流れを再生'}
function pause(){stopFlow();cancelAnimationFrame(tick);tick=0;$('play').textContent=t>=64?'最初から':t?'続きから':'通して再生'}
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
  $('plan').dataset.view='';drainageDrawing($('plan'),i,false)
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
 const variant=i===5?(aligned===1?'堆積なし　水路の底を確認':'土砂が堆積　水の通り道に注目'):rows[i][7]
 if(i===5&&$('plan').dataset.view!==variant){drainageDrawing($('plan'),i,aligned===1);$('plan').dataset.view=variant}
 $('match').textContent=variant
 $('hint').textContent=showSheet?'':variant
 $('caption').textContent=(i+1)+' / 8　'+rows[i][0]+(i===5?(aligned===1?'　堆積なし':'　堆積あり'):'')
 for(const b of compare)b.setAttribute('aria-pressed',i===5&&Number(b.dataset.step)===(aligned||2))
 site?.draw(t,scale,mode,turn,aligned)
}
const compare=[...document.querySelectorAll('#compareStage button[data-step]')]
for(const b of compare)b.onclick=()=>{
 pause();video.pause()
 if(!aligned)turn=0
 aligned=Number(b.dataset.step);mode=1;update();render(42.25);pause()
}
$('flowPlay').onclick=()=>{
 if(flowTick){stopFlow();return}
 pause();video.pause()
 if(idx!==5){aligned=2;turn=0}
 aligned=aligned||2;mode=1;update();render(42.25)
 const startMs=performance.now()
 let previous=0
 function flow(ms){
  if(ms-startMs>=6000){stopFlow();render(t);return}
  if(ms-previous>=49){site.draw(t,0,1,turn,aligned,(ms-startMs)/1000);previous=ms}
  flowTick=requestAnimationFrame(flow)
 }
 $('flowPlay').textContent='流れを停止'
 flowTick=requestAnimationFrame(flow)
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
try{site=drainageSite($('look'))}catch(e){const em=document.createElement('p');em.className='warn';em.textContent='3D表示ができません。下の動画と原本をご覧ください。';$('look').append(em);console.error(e)}
$('flowPlay').disabled=!site
window.drainage={render,seek,site,rows}
const jump=()=>seek(({grade:2.25,joint:10.25,basin:18.25,lid:26.25,patrol:34.25,soil:42.25,order:50.25,report:58.25})[location.hash.slice(1)]||0)
jump();window.addEventListener('hashchange',jump)
site?.ready.then(()=>render(t)).catch(()=>{$('openPage').textContent='原頁で確認'})
new ResizeObserver(()=>render(t)).observe($('look'))
})()
