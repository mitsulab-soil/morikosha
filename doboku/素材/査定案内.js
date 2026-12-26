;(()=>{
const $=id=>document.getElementById(id),src=window.assessmentSources
const rows=[
 [
  "対象施設",
  "この町道はどの条文で見る？",
  "山道で路肩が欠けた架空の例です。負担法施行令の道路は、道路法第2条第1項に規定する道路です。道路の附属物には限定があります。",
  "ツギ　町が維持管理する対象道路の例を見ます。見た目だけで国庫負担の対象かどうかは決められません。",
  "道路の附属物はすべて含む？",
  "施行令第1条第7号では、主務大臣が指定するものに限っています。",
  [
   0
  ],
  "道路の範囲と附属物の限定を確認"
 ],
 [
  "災害報告",
  "町長は誰に報告する？",
  "町が維持管理する対象施設に災害が生じた場合、町長は定められた様式で都道府県知事に遅滞なく状況を報告します。",
  "ゲン　知事は町長からの報告を取りまとめ、遅滞なく主務大臣に報告します。",
  "指定都市が管理する場合も同じ？",
  "指定都市が維持管理する場合は、指定都市の長が主務大臣に報告します。",
  [
   1,
   8
  ],
  "町長から知事へ、知事が取りまとめて報告"
 ],
 [
  "報告様式",
  "状況を伝える書類は？",
  "施行規則第4条では、施行令第1条に規定する道路などの災害状況報告に別記様式第一を定めています。",
  "ツギ　この例の報告は別記様式第一です。次の申請で使う目論見書や設計書と番号を見比べましょう。",
  "河川も第4条に含まれる？",
  "はい。施行令第1条に規定する河川も、規則第4条の列挙に含まれます。",
  [
   2,
   4
  ],
  "この道路の災害状況報告は別記様式第一"
 ],
 [
  "原形復旧",
  "どの状態に戻す？",
  "負担法では、災害で必要になった、施設を原形に復旧する目的の事業を災害復旧事業と定義します。原形に復旧できない場合の規定もあります。",
  "ゲン　被災前の道路を見ています。原形に復旧することが不可能な場合は、従前の効用を復旧する施設を造ることも含みます。",
  "著しく困難又は不適当な場合は？",
  "災害で必要となり、原形復旧に代わる必要な施設を造る目的の事業は、同法上、災害復旧事業とみなされます。",
  [
   3,
   9
  ],
  "第2項の「不可能」と第3項の条件を区別"
 ],
 [
  "申請書類",
  "事業費の決定を申請するには？",
  "地方公共団体の長は目論見書と設計書を添えて主務大臣に申請します。規則で定める様式は、目論見書が第二、設計書が第三です。",
  "ツギ　点線は被災前の道路の縁です。申請前に⑦で設計単価と歩掛の協議、例外も確認しましょう。",
  "災害状況報告は何番だった？",
  "この道路の例では第一です。目論見書と設計書は規則第5条第1項で確認できます。",
  [
   4,
   10,
   2,
   6
  ],
  "目論見書は第二、設計書は第三"
 ],
 [
  "図面の照合",
  "設計書に何を添える？",
  "施行規則第5条第2項では、平面図と横断面図、その他の必要な書類を設計書に添付することを定めています。",
  "ゲン　この例では道路を上から見て、線の位置で横から切った形を比べます。被災前後を同じ視点で切り替えられます。",
  "図面が2枚あれば足りる？",
  "条文には「その他の必要な書類」もあります。画面の図は位置関係を示す教材で、申請図面の様式や実測図ではありません。",
  [
   5
  ],
  "平面図と横断面図を同じ位置で照合"
 ],
 [
  "事前協議",
  "設計単価と歩掛の扱いは？",
  "申請前に、地方公共団体の長は設計単価と歩掛を主務大臣に協議し、同意を得るのが原則です。この町の例で例外も見ます。",
  "ツギ　例外は、知事が主務大臣の同意を得たもののうち、その市町村を含む地域の最新の設計単価と歩掛を使う場合です。",
  "知事が同意を得ていれば旧版でもよい？",
  "ただし書には、当該市町村を含む地域に係る「最新のもの」という条件があります。",
  [
   6
  ],
  "申請前に原則とただし書を確認"
 ],
 [
  "提出と通知",
  "町長の書類はどこを通る？",
  "町長が施行令第6条第1・2項により主務大臣に書類を提出するときは、都道府県知事を経由します。",
  "ゲン　事業費の決定では、自治体の提出資料や実地調査の結果などが考慮されます。通知の向きは書類の提出と逆です。",
  "町が施行する場合の決定通知は？",
  "主務大臣から管轄の都道府県知事へ、知事から町長へ、いずれも遅滞なく通知します。",
  [
   7,
   11,
   12,
   13
  ],
  "町の例で書類の提出と決定通知の向きを比較"
 ]
]
const video=$('screen').querySelector('video'),cite=window.assessmentCitation
document.addEventListener('assessment:open',()=>{pause();video.pause()})
let aligned=false,mode=0,turn=0,start=null
let tick=0,origin=0,t=0,idx=-1,last=0,site
let flowTick=0
function stopFlow(){cancelAnimationFrame(flowTick);flowTick=0;$('flowPlay').textContent='見比べる'}
function pause(){stopFlow();cancelAnimationFrame(tick);tick=0;$('play').textContent=t>=64?'最初から':t?'続きから':'通して再生'}
const normalize=t=>t.normalize('NFKC').replace(/\s/g,'').replace(/第([一二三四五六七八九十]+)(条|項|号)/g,(_,num,suffix)=>{const digit=c=>'〇一二三四五六七八九'.indexOf(c);const a=num.split('十');return '第'+(a.length===1?digit(num):10*(a[0]?digit(a[0]):1)+(a[1]?digit(a[1]):0))+suffix})
const terms=src.map(x=>normalize(x.title+x.short+x.heading+x.body))
const items=src.map((_,k)=>cite(k))
$('all').append(...items)
$('lawTerm').oninput=()=>{
 const q=normalize($('lawTerm').value)
 items.forEach((b,k)=>b.hidden=!terms[k].includes(q))
 const count=items.filter(b=>!b.hidden).length
 $('lawTotal').textContent=count?count+'件':'一致する条項はありません'
}
$('lawTerm').oninput()
$('formList').append(...assessmentForms.map((_,i)=>assessmentForm(i)))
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
  $('plan').dataset.view='';assessmentDrawing($('plan'),i,false)
  $('match').textContent=rows[i][7]
  $('notelink').textContent='災害記録の練習へ →'
  $('notelink').href='実務ノート.html#disaster'
  $('topic').textContent=title;$('message').textContent=text
  $('tip').querySelector('i').style.backgroundImage='url(素材/'+(i%2?'gen':'tsugi')+'.webp)'
  $('tip').querySelector('span').textContent=tip
  $('links').replaceChildren(...refs.map(cite))
  const pages=[[],[0],[0,1],[4,6],[3,4],[4,5,6],[],[0,3]]
  $('forms').replaceChildren(...pages[i].map(assessmentForm))
  const extra=i===0?[14,15,16,17,18]:i===7?[19,20,21]:[]
  $('related').hidden=!extra.length;$('related').open=false
  $('related').querySelector('summary').textContent=i===0?'対象・適用除外と道路の附属物を調べる':'工事費の決定に関する権限の委任を調べる'
  $('related').querySelector('div').replaceChildren(...extra.map(cite))
  $('credit').textContent=src[refs[0]].short+'　'+src[refs[0]].heading
  $('ask').setAttribute('aria-label',tip.slice(0,2)+'の問いを開く　'+q);$('question').open=false;$('question').querySelector('summary').textContent=q;$('question').querySelector('p').textContent=a
 }
 $('timer').textContent=Math.floor(t)+' / 64秒';$('cursor').value=t
 $('prev').disabled=i===0;$('next').disabled=i===7
 const showSheet=mode===2||mode===0&&t-i*8>=3.65
 const variant=i===5?(aligned===1?'被災前　横断位置と路肩を確認':'被災後　同じ位置で路肩が欠損'):rows[i][7]
 if(i===5&&$('plan').dataset.view!==variant){assessmentDrawing($('plan'),i,aligned===1);$('plan').dataset.view=variant}
 $('match').textContent=variant
 $('hint').textContent=showSheet?'':variant
 $('caption').textContent=(i+1)+' / 8　'+rows[i][0]+(i===5?(aligned===1?'　被災前':'　被災後'):'')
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
 let previous=-1
 function flow(ms){
  if(ms-startMs>=6000){stopFlow();render(t);return}
  const k=Math.floor((ms-startMs)/1500)
  if(k!==previous){aligned=k%2+1;render(t);previous=k}
  flowTick=requestAnimationFrame(flow)
 }
 $('flowPlay').textContent='比較を停止'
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
frame.tabIndex=0;frame.setAttribute('aria-label','左右の矢印キーで視点を移動、Enterで条文を拡大')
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
try{site=assessmentSite($('look'))}catch(e){const em=document.createElement('p');em.className='warn';em.textContent='3D表示ができません。下の動画と原本をご覧ください。';$('look').append(em);console.error(e)}
$('flowPlay').disabled=!site
window.assessment={render,seek,site,rows}
const jump=()=>seek(({road:2.25,report:10.25,form:18.25,restore:26.25,design:34.25,section:42.25,price:50.25,submit:58.25})[location.hash.slice(1)]||0)
jump();window.addEventListener('hashchange',jump)
site?.ready.then(()=>render(t)).catch(()=>{$('openPage').textContent='条文で確認'})
new ResizeObserver(()=>render(t)).observe($('look'))
})()
