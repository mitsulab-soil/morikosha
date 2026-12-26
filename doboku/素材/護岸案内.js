;(()=>{
const $=id=>document.getElementById(id),src=window.bankSources
const rows=[
 ['被災前','同じ場所を見比べる','国交省のこの資料は、自治体が管理する中小河川の応急工事を扱います。この教材では、護岸が欠けた場合の応急仮工事を取り上げます。','ツギ　川沿いの護岸が続く様子を覚えてね。二つの輪の間が、次の場面で変わるよ。','応急本工事との違いは？','応急本工事は復旧工事の全部または一部を施工します。応急仮工事は本復旧まで必要最小限の機能を確保します。',[0,1]],
 ['欠損の両端','被災の種類と規模を見る','現地確認の例には、堤防決壊か護岸欠損かの区別、延長や高さなどの規模、被災水位、次の出水による被害拡大のおそれがあります。','ゲン　左右の輪を見て。間の護岸が失われているね。輪はこの模型での目安だよ。','長さと高さ以外に確認することは？','被災水位や、次の出水で被害が拡大するおそれも確認例です。',[2]],
 ['背後地','川から家や道路へ視点を移す','現地や背後地の確認例には、民家・農地などの土地利用、道路・鉄道などの重要施設、堤防天端に接続する道路の有無があります。','ツギ　護岸の奥の家と道路を見よう。どこから資機材を搬入できるかも検討するよ。','背後地の条件を何に使う？','復旧構造を想定し、重機の配置や資機材の搬入を含む施工計画を検討するためです。',[3]],
 ['被災記録','応急工事で隠れる前に','工事をすると現地で被災状況を確認できなくなる場合、施工前に写真や動画で状況を詳しく残すことが重要です。','ゲン　欠けた部分の両端と奥の地形に注目。応急工事の後に何が隠れるか考えてね。','誰が見ても分かる記録になっている？','資料は、第三者が判断できる情報を写真・動画で記録するよう示しています。',[4,2]],
 ['実施の判断','査定前に着手できる場合','速やかな復旧が必要な箇所は、災害査定を待たずに応急工事を実施できます。実施は原則、施設管理者の責任です。資料には「防災課」への一報とあります。','ツギ　実際の連絡先と経路は所属先で確認してね。背後地と施設の状況を見直そう。','必要性の判断に使う情報は？','応急対応の例では、背後地の浸水状況、施設の被災の程度、被災原因の調査結果などを踏まえます。',[5,6]],
 ['工法の検討','現地の施工条件と照らす','被災規模や被災の仕組みを整理し、進入路、用地、利用可能な資機材などの条件と工法の特徴を考慮して選びます。','ゲン　奥の道路をたどろう。道路が見えても重機が使えるとは限らないよ。','護岸欠損なら工法は一つに決まる？','現地の条件を考慮して選定します。次に示す大型土のうは資料の工法例の一つです。',[7,8]],
 ['応急仮工事','大型土のうを使った例','工法③は河岸高が比較的低い場合などの例。背面土砂の流出防止、流速などに対する安定性、耐候性に配慮した資材選びを確認します。','ツギ　土のうの背面は見えにくいね。原文の断面図で吸出し防止材と裏込土の位置を見比べよう。','土のうの外観だけで安定性が分かる？','流速や河床変動などを考慮します。図の形状や袋の数は設計値ではありません。',[8,9]],
 ['点検・監視','本復旧までの備え','応急仮工事の施設には本復旧と同じ強度や耐久性を期待できません。本復旧まで時間がかかるときは、必要に応じ監視設備や連絡体制などを整えます。','ゲン　岸に置いたカメラが今回の例だよ。機器を置くだけで終わりにしないでね。','監視設備のほかに、何を確認する？','チェックリストの例には、監視・点検計画や、住家などへの避難情報に関する水防体制もあります。',[10,11]]
]
const panel=$('bankProof'),sheet=$('sheet'),img=sheet.querySelector('img'),rect=sheet.querySelector('i'),wrap=img.parentNode,video=$('screen').querySelector('video')
let compare=false
let tick=0,origin=0,t=0,idx=-1,last=0,site
function pause(){cancelAnimationFrame(tick);tick=0;$('play').textContent=t>=64?'最初から':t?'続きから':'通して再生'}
function locate(){sheet.scrollTop=Math.max(0,rect.offsetTop-15);sheet.scrollLeft=Math.max(0,rect.offsetLeft-5)}
function read(k){
 pause();video.pause()
 const [p,a,b,label]=src[k]
 $('heading').textContent=label+'　冊子'+(p-3)+'・PDF '+p+'頁'
 $('local').href='根拠資料/ページ/護岸原文'+p+'.png'
 $('official').textContent='https://www.mlit.go.jp/river/bousai/hukkyu/pdf/oukyu_kouji_02.pdf#page='+p
 $('copy').textContent='公式URLをコピー'
 wrap.classList.remove('big');$('zoom').textContent='拡大'
 rect.style.top=a+'%';rect.style.height=b-a+'%';rect.style.left=src[k][4]+'%';rect.style.width=src[k][5]+'%'
 img.alt=label+'の掲載頁';img.onload=locate;img.src='根拠資料/ページ/護岸原文'+p+'.png'
 panel.dataset.paperKey="bankSources";panel.dataset.paperNumber=k;panel.showModal();panel.scrollTop=0;requestAnimationFrame(locate)
}
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('official').textContent);$('copy').textContent='コピーしました'}catch{$('copy').textContent='上のURLを選択してコピーしてください'}}
$('locate').onclick=locate;$('zoom').onclick=()=>{$('zoom').textContent=wrap.classList.toggle('big')?'縮小':'拡大';locate()}
$('dismiss').onclick=()=>panel.close()
function cite(k){
 const [p,,,s]=src[k],b=document.createElement('button')
 b.dataset.n=k;b.className='cite';b.textContent=s+'　冊子'+(p-3)+'・PDF '+p+'頁';b.onclick=()=>read(k);return b
}
$('all').append(...src.map((_,k)=>cite(k)))
const buttons=rows.map(([name],i)=>{
 const b=document.createElement('button');b.innerHTML='<span>'+'0'+(i+1)+'</span>'+name
 b.onclick=()=>seek(i*8+5.4);$('steps').append(b);return b
})
function render(n,scale){
 t=Math.max(0,Math.min(64,n))
 const i=Math.min(7,Math.floor(t/8))
 if(i!==idx){
  idx=i;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
  const [name,title,text,tip,q,a,refs]=rows[i]
  $('caption').textContent=(i+1)+' / 8'+'　'+name
  $('topic').textContent=title;$('message').textContent=text
  $('tip').querySelector('i').style.backgroundImage='url(素材/'+(i%2?'gen':'tsugi')+'.webp)'
  $('tip').querySelector('span').textContent=tip
  $('links').replaceChildren(...refs.map(cite))
  $('credit').textContent='国交省　令和6年3月　'+src[refs[0]][3]+'　PDF '+src[refs[0]][0]+'頁'
  $('question').open=false;$('question').querySelector('summary').textContent=q;$('question').querySelector('p').textContent=a
 }
 $('timer').textContent=Math.floor(t)+' / 64秒';$('cursor').value=t
 $('prev').disabled=i===0;$('next').disabled=i===7
 site?.draw(t,scale,compare)
 ;['before','after','treated'].forEach((id,k)=>$(id).setAttribute('aria-pressed',String((compare||i<2)&&[0,1,6][k]===i)))
}
function seek(n,fixed=false){compare=fixed;video.pause();render(n);pause()}
;['before','after','treated'].forEach((id,k)=>$(id).onclick=()=>seek([5.4,13.4,53.4][k],true))
function play(ms){
 if(ms-last>=49){last=ms;render((ms-origin)/1000)}
 if(t>=64)pause();else tick=requestAnimationFrame(play)
}
$('play').onclick=()=>{if(tick)return pause();compare=false;video.pause();if(t===64)t=0;origin=performance.now()-1000*t;last=0;$('play').textContent='一時停止';tick=requestAnimationFrame(play)}
$('cursor').oninput=e=>seek(+e.target.value)
$('prev').onclick=()=>seek(idx*8-2.6);$('next').onclick=()=>seek(idx*8+13.4)
$('question').ontoggle=()=>{if($('question').open)pause()}
$('screen').ontoggle=()=>{if(!$('screen').open)return video.pause();pause();if(!video.hasAttribute('src'))video.src=video.dataset.src}
video.onplay=pause
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();video.pause()}})
try{site=bankSite($('look'))}catch(e){$('look').append('3Dを開始できません。下の動画、解説、原本をご覧ください。');console.error(e)}
window.bank={render,seek,site,rows}
function jump(){
 const part=['before','loss','land','record','decision','method','treated','monitor'].indexOf(location.hash.slice(1))
 seek(Math.max(0,part)*8+5.4)
}
jump();window.addEventListener('hashchange',jump)
new ResizeObserver(()=>render(t)).observe($('look'))
})()
