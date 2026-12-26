;(()=>{
const $=id=>document.getElementById(id),src=window.patrolSources
const rows=[
 ['見渡す','通常巡回で何を見る？','直轄国道の通常巡回では、主に道路パトロールカー等により道路の異状や利用状況などを確認します。','ツギ　左の車線にあるくぼみに注目。どこにあるか、まず全体で見てみよう。','確認するのは路面だけ？','道路の利用状況なども確認の対象です。',[2,0]],
 ['路面の穴','通常巡回での確認方法','目視のほか、目視と同等の確認ができる情報を得られると判断した支援技術による確認も示されています。','ゲン　路面に寄って見るよ。この穴は説明用。補修の判定値は示していないよ。','支援技術は何を踏まえて選ぶ？','機器等の特性と、得られた結果の利用方法を踏まえます。',[2,5]],
 ['利用者の情報','巡回以外から届く情報','道路緊急ダイヤル（#9910）での情報収集など、道路利用者等からの異状に関する情報の活用にも努めるとしています。','ツギ　この穴を利用者が知らせた場合を考えよう。通報を受けた後の手順は所属先で確認してね。','利用者からの情報を扱うのはどの項？','第3章 3.1（3）です。自治体の内部連絡様式を定める項ではありません。',[6]],
 ['落石の例','異常時巡回の目的','豪雨、地震などの異常気象時や災害発生時には、道路施設の被災状況や通行の可否などを把握し、適切な措置を講じるために適宜巡回します。','ゲン　別の場面に切り替わったよ。斜面の下と道路上の石の位置を見比べて。','被災状況のほかに把握するのは？','通行の可否などです。この場面だけで通行の判断はできません。',[4]],
 ['水の濁り','山側の排水路に注目','茶色い水は、この模型で示した状況です。3.1（1）3）に、濁りの色から通行可否を決める規定はありません。','ツギ　石から、山側の水の流れに視点を移すよ。見えたことと、まだ分からないことを分けてね。','異常時巡回の目的を確認するのはどの項？','直轄国道の異常時巡回は3.1（1）3）です。現場ごとの対応は道路管理者の規程を確認します。',[4,1]],
 ['巡回の区分','三つの巡回を区別する','通常巡回は道路の異状や利用状況など、定期巡回は徒歩での道路施設の状況など、異常時巡回は被災状況や通行の可否などを確認します。','ゲン　大雨後の状況をもう一度広く見よう。この教材は自治体の巡回頻度を定めるものではないよ。','徒歩で施設の状況などを確認する区分は？','この直轄国道の基準では定期巡回です。',[4,3,2]]
]
const panel=$('patrolProof'),sheet=$('sheet'),img=sheet.querySelector('img'),rect=sheet.querySelector('i'),wrap=img.parentNode,video=$('screen').querySelector('video')
let tick=0,origin=0,t=0,idx=-1,last=0,site
function pause(){cancelAnimationFrame(tick);tick=0;$('play').textContent=t>=48?'最初から':t?'続きから':'通して再生'}
function locate(){sheet.scrollTop=Math.max(0,rect.offsetTop-15);sheet.scrollLeft=Math.max(0,rect.offsetLeft-5)}
function read(k){
 pause();video.pause()
 const [p,a,b,label]=src[k]
 $('heading').textContent=label+'　冊子・PDF '+p+'頁'
 $('local').hidden=true
 $('official').textContent='https://www.mlit.go.jp/road/sisaku/ijikanri/pdf/iji_kijun202612.pdf#page='+p
 $('copy').textContent='公式URLをコピー'
 wrap.classList.remove('big');$('zoom').textContent='拡大'
 rect.style.top=a+'%';rect.style.height=b-a+'%'
 img.alt=label+'の掲載頁';img.onload=locate;img.src='根拠資料/ページ/巡回R812原頁'+p+'.png'
 panel.dataset.paperKey="patrolSources";panel.dataset.paperNumber=k;panel.showModal();panel.scrollTop=0;requestAnimationFrame(locate)
}
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('official').textContent);$('copy').textContent='コピーしました'}catch{$('copy').textContent='上のURLを選択してコピーしてください'}}
$('locate').onclick=locate;$('zoom').onclick=()=>{$('zoom').textContent=wrap.classList.toggle('big')?'縮小':'拡大';locate()}
$('dismiss').onclick=()=>panel.close()
function cite(k){
 const [p,,,s]=src[k],b=document.createElement('button')
 b.dataset.n=k;b.className='cite';b.textContent=s+'　冊子・PDF '+p+'頁';b.onclick=()=>read(k);return b
}
$('all').append(...src.map((_,k)=>cite(k)))
const buttons=rows.map(([name],i)=>{
 const b=document.createElement('button');b.innerHTML='<span>'+(i===2?'情報活用':i<3?'通常':'大雨後')+'　'+(i%3+1)+'</span>'+name
 b.onclick=()=>seek(i*8+5.4);$('steps').append(b);return b
})
function render(n,scale){
 t=Math.max(0,Math.min(48,n))
 const i=Math.min(5,Math.floor(t/8))
 if(i!==idx){
  idx=i;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
  const [name,title,text,tip,q,a,refs]=rows[i]
  $('caption').textContent=i===5?name:(i===2?'情報活用':i<3?'通常巡回':'異常時巡回')+'　'+name
  $('topic').textContent=title;$('message').textContent=text
  $('tip').querySelector('i').style.backgroundImage='url(素材/'+(i%2?'gen':'tsugi')+'.webp)'
  $('tip').querySelector('span').textContent=tip
  $('links').replaceChildren(...refs.map(cite))
  $('credit').textContent='国交省　令和8年12月　'+src[refs[0]][3]+'　'+src[refs[0]][0]+'頁'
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
try{site=patrolSite($('look'))}catch(e){$('look').append('3Dを開始できません。下の動画、解説、原本をご覧ください。');console.error(e)}
window.patrol={render,seek,site,rows}
const jump=()=>seek(({overview:5.4,hole:13.4,report:21.4,rain:29.4,water:37.4,types:45.4})[location.hash.slice(1)]||5.4)
jump();window.addEventListener('hashchange',jump)
new ResizeObserver(()=>render(t)).observe($('look'))
})()
