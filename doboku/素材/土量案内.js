;(()=>{
const $=id=>document.getElementById(id),src=window.earthworkSources
const rows=[
 [
  "掘削の範囲",
  "掘削と床掘りの違いは？",
  "この要領の河川・道路工事では、現地盤線から施工基面まで掘り下げ、埋戻しを伴わない箇所が掘削です。",
  "ツギ　横断面で、上の現地盤線から下の施工基面までを見ます。色の付いた面が今回の掘削範囲です。",
  "床掘りの目的は？",
  "構造物の築造や撤去のために現地盤線や施工基面から掘り下げ、埋戻しを伴う箇所です。",
  [
   0,
   8
  ],
  "現地盤線と施工基面の間を見る"
 ],
 [
  "地山土量",
  "土はどの状態で数える？",
  "この要領は掘削を地山土量で扱います。路体（築堤）盛土と路床盛土は締固め後の土量で扱います。",
  "ゲン　領域・土質区分・施工方法ごとに算出します。この例は障害の有無・施工幅員も同じ区分としています。",
  "掘削土量の単位は？",
  "区分一覧表の掘削の行は立方メートル（m³）です。地山土量については同じ表の注1にあります。",
  [
   1,
   9,
   11
  ],
  "掘削は地山土量で算出"
 ],
 [
  "断面 A",
  "手前の断面積を求める",
  "断面積は数学公式などで求められます。演習の断面Aは、上の幅11.0m、下の幅8.0m、高さ1.0mの台形です。",
  "ツギ　上下の幅を足して2で割り、高さを掛けます。ここでは（11.0＋8.0）÷2×1.0で9.5m²です。",
  "CADで算出した結果を使える？",
  "要領では、適宜結果を確認したうえで適用できるとしています。",
  [
   2
  ],
  "Aの断面積　9.5 m²"
 ],
 [
  "断面 B",
  "奥の断面を同じ向きで読む",
  "演習の断面Bは上の幅14.0m、下の幅8.0m、高さ2.0mです。土工量の断面積は表1で小数第1位まで示します。",
  "ゲン　同じ式で（14.0＋8.0）÷2×2.0です。図解ではBまでの地面を取り除いて、断面を正面から見ています。",
  "断面積と平均断面積の数位は？",
  "表1の土工量では断面積は小数第1位、平均断面積は小数第2位までです。",
  [
   3,
   2
  ],
  "Bの断面積　22.0 m²"
 ],
 [
  "測点間距離",
  "どこを通る距離を使う？",
  "道路の掘削では道路中心線上の距離を標準とします。模型ではAとBを通る直線の中央に距離を表示しています。",
  "ツギ　台形の上の幅と下の幅は道路を横切る寸法です。延長は二つの断面の間で、道路に沿って読みます。",
  "小さな曲線なら必ず図心で測る？",
  "半径50m未満の曲線部等で中心線上の距離が適当でないときは、計算断面の図心位置での距離としてよいとする参考です。",
  [
   4
  ],
  "道路中心線に沿う延長"
 ],
 [
  "平均断面法",
  "二つの面積から土量へ",
  "平均断面法では、両断面積の平均に延長を掛けます。この演習の平均断面積は（9.5＋22.0）÷2で15.75m²です。",
  "ゲン　模型の長さを変えると、二つの断面の間隔と計算値が一緒に変わります。表示値は平均断面法による計算例です。",
  "模型の体積を直接測った値？",
  "この演習は平均断面法の値です。要領は平均断面法または1.10の3次元モデルによる数量算出方法を標準とします。",
  [
   5,
   10,
   3
  ],
  "平均断面積 × 延長 ＝ 土量"
 ],
 [
  "計算と表示",
  "数量計算の結果をどう示す？",
  "計算土量は小数第2位を四捨五入し第1位まで求めます。設計表示では検収区分ごとに、数量に応じて別表1の数位に四捨五入します。",
  "ツギ　この例は一つの検収区分の全量です。内訳数量の丸めには別の記載があります。原頁の「数量の丸め」も見てください。",
  "別表の数位が適当でない場合は？",
  "設計数量が設計表示数位に満たない場合や工事規模・内容等から数位が不適当な場合は、有効数位第1位とします。",
  [
   6,
   3,
   12
  ],
  "土量の計算と設計表示を区別"
 ],
 [
  "設計表示",
  "掘削の備考を確認する",
  "別表1の土工・掘削工・掘削は、設計表示単位がm³、数位が100です。備考では1,000m³未満及び岩石の場合は10m³です。",
  "ゲン　この例は1,000m³未満の土砂で、別表の数位が適当な場合を仮定しました。計算値を10m³単位に四捨五入します。",
  "延長20.0mの演習例では？",
  "計算土量315.0m³から、設計表示は320m³です。別の検収区分や内訳数量にそのまま当てはめないでください。",
  [
   7,
   6,
   5,
   3
  ],
  "この例では10 m³単位に四捨五入"
 ]
]
const video=$('screen').querySelector('video'),cite=window.earthworkCitation
document.addEventListener('earthwork:open',()=>{pause();video.pause()})
let aligned=false,mode=0,turn=0,start=null
let tick=0,origin=0,t=0,idx=-1,last=0,site
let flowTick=0
function stopFlow(){cancelAnimationFrame(flowTick);flowTick=0;$('flowPlay').textContent='断面を移動'}
function pause(){stopFlow();cancelAnimationFrame(tick);tick=0;$('play').textContent=t>=64?'最初から':t?'続きから':'通して再生'}
$('all').append(...src.map((_,k)=>cite(k)))
$('calcRefs').append(...[11,9,10,3,6,7,12].map(cite))
$('sheetRefs').append(...[0,1,9,11,2,3,4,5,10,6,7,12].map(cite))
for(const [k,text] of [[0,'2.1.1　適用、掘削と床掘り'],[1,'2.1.1　土工の区分と地山土量'],[5,'2.1.1　掘削区分と平均断面法'],[4,'2.1.1　道路の距離'],[2,'1.2　数量計算方法と体積'],[3,'1.5　表1 土工量'],[6,'1.6　設計表示単位及び数位'],[7,'1.6　別表1 掘削']]){
 const a=document.createElement('a'),details=document.createElement('small')
 a.href=src[k].url;a.textContent=text
 details.textContent='第1編　'+src[k].printed+'　PDF '+src[k].page+'頁'
 a.append(details);$('paperLinks').append(a)
}
earthworkDrawing($('sectionA'),2)
earthworkDrawing($('sectionB'),3)
let restoreClosed=false
window.addEventListener('beforeprint',()=>{pause();video.pause();restoreClosed=!$('worksheet').open;$('worksheet').open=true})
window.addEventListener('afterprint',()=>{if(restoreClosed)$('worksheet').open=false})
$('sheetPrint').onclick=()=>window.print()
function recalc(){
 const {length:L,qty,design}=earthValues()
 $('lenOut').textContent=L.toFixed(1)+' m'
 $('formula').replaceChildren(...['平均 15.75 m² × '+L.toFixed(1)+' m','計算土量 '+qty+' m³','→　設計表示 '+design+' m³'].map(label=>{const s=document.createElement('span');s.textContent=label;s.style.marginRight='10px';return s}))
 $('sheetLength').textContent=L.toFixed(1)+' m'
 $('product').textContent='15.75 × '+L.toFixed(1)+' ＝ '+(15.75*L).toFixed(3)+'　小数第2位を四捨五入'
 $('calcQ').textContent=qty+' m³';$('designQ').textContent=design+' m³'
 if(idx>=0)earthworkDrawing($('plan'),idx)
}
$('lengthM').oninput=()=>{pause();video.pause();mode=1;update();recalc();render(t)}
$('resetLength').onclick=()=>{$('lengthM').value=20;$('lengthM').oninput()}
recalc()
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
  $('plan').dataset.view='';earthworkDrawing($('plan'),i,false)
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
 const v=earthValues()
 const variant=i===4?'延長　'+v.length.toFixed(1)+' m':i===5?'平均断面法　'+v.qty+' m³':i===7?'設計表示　'+v.design+' m³':rows[i][7]
 $('match').textContent=variant
 $('hint').textContent=showSheet?'':variant
 $('caption').textContent=(i+1)+' / 8　'+rows[i][0]+(i===5&&aligned?(aligned===1?'　断面 A':'　掘削後'):'')
 for(const b of compare)b.setAttribute('aria-pressed',i===5&&Number(b.dataset.step)===aligned)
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
 if(idx!==5)turn=0
 aligned=false;mode=1;update();render(43.65)
 const startMs=performance.now()
 let previous=0
 function flow(ms){
  if(ms-startMs>=6000){stopFlow();render(t);return}
  if(ms-previous>=49){site.draw(t,0,1,turn,aligned,(ms-startMs)/1000)
   const f=Math.min(1,(ms-startMs)/5800)
   $('caption').textContent='断面 A → B　'+Math.round(f*f*(3-2*f)*100)+'％'
   previous=ms}
  flowTick=requestAnimationFrame(flow)
 }
 $('flowPlay').textContent='移動を停止'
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
try{site=earthworkSite($('look'))}catch(e){const em=document.createElement('p');em.className='warn';em.textContent='3D表示ができません。下の動画と原本をご覧ください。';$('look').append(em);console.error(e)}
$('flowPlay').disabled=!site
window.earthwork={render,seek,site,rows}
const jump=()=>seek(({cut:2.25,soil:10.25,a:18.25,b:26.25,distance:34.25,average:42.25,round:50.25,design:58.25})[location.hash.slice(1)]||0)
jump();window.addEventListener('hashchange',jump)
site?.ready.then(()=>render(t)).catch(()=>{$('openPage').textContent='原頁で確認'})
new ResizeObserver(()=>render(t)).observe($('look'))
})()
