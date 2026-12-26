;(()=>{
const $=id=>document.getElementById(id)
const steps=[
 ['検測','桁が載る前に、橋座を測る','受注者は橋座の高さと支承間距離を検測し、結果を監督職員に提示します。','この二つの橋台の間に、これから桁が架かるよ。','設計図書の数値と違ったら？','受注者は速やかに測量結果を監督職員へ提出し、指示を受けます。',[[39,'10-4-5-1 第2項','2.検測']]],
 ['支承','橋台と桁の間に入る部材を見る','支承工について、この仕様書は日本道路協会「道路橋支承便覧」第6章（平成30年12月）を参照しています。','支承が載る位置を見よう。ここで扱うのは参照先の確認までだよ。','便覧の規定により難い場合は？','監督職員の承諾が必要です。便覧本文や取付寸法はこの教材に収録していません。',[[40,'10-4-5-10','10-4-5-10']]],
 ['架設','クレーンで桁を架ける','受注者は架設時の部材の応力や変形を検討し、仮設備と機材の規模・強度を確認します。架設した主桁には横倒れを防ぐ処置が必要です。','桁をひとまとまりで示す例だよ。吊り方や横倒れ防止の具体策はこの図から決められないよ。','どの条項に横倒れの規定がある？','第10編のクレーン架設工から第3編をたどり、第2項（1）を確認します。',[[39,'10-4-5-1 第3・4項','3.上部工への影響確認'],[40,'10-4-5-4','10-4-5-4'],[158,'3-2-13-3 第2項（1）','2.桁架設']]],
 ['出来形','床版を造る前に、桁の上面を測る','受注者は桁上面の高さ、幅、配置などを測量し、出来形を確認します。','最初に測ったのは橋座。今回は鋼桁の上面に注目してね。','桁の出来形に誤差があったら？','その処置について設計図書に関して監督職員と協議します。架設前の検測と手続を区別します。',[[41,'10-4-7-2','10-4-7-2'],[175,'3-2-18-2 第1項（2）','あらかじめ桁上面の高さ']]],
 ['配筋','埋まる前に、鉄筋と排水桝を見る','受注者は設計図書を確認して排水桝などの埋設物を設け、打込み中に移動しないよう堅固に固定します。鉄筋の位置ずれにも注意します。','路面の端にある排水桝と、鉄筋の位置を見比べよう。','排水桝ではどこを確認する？','設置位置・高さ・水平・鉛直性に加え、水抜き孔と床版上面の通水性、排水管との接合などを原本で確認します。',[[175,'3-2-18-2 第1項（3）','鉄筋の位置のずれ'],[176,'3-2-18-2 第1項（5）','排水桝及び吊金具'],[41,'10-4-8-4','10-4-8-4']]],
 ['打込み','コンクリートが鉄筋を覆う間は？','受注者は打込みの際、型枠支保工の設置状態を常に監視し、所定の床版厚さと鉄筋配置の確保に努めます。打込み後は養生の規定も確認します。','橋の幅を横切る打込みの前線を追ってみよう。','橋軸方向に平行な打継目を作ってよい？','この規定では作れません。橋軸直角方向に一直線状になるよう打ち込みます。',[[176,'3-2-18-2 第1項（7）〜（9）','橋軸方向に平行な打継目']]],
 ['記録','打設の前後で測るものを分ける','受注者は打設前に主桁のそり、打設後に床版の基準高を測ります。記録を整備し保管します。','打設後の床版の上面に注目。前後で記録の対象が変わるよ。','監督職員や検査職員が記録を請求したら？','受注者は速やかに提示します。',[[176,'3-2-18-2 第1項（12）','打設前においては主桁のそり']]],
 ['付属物','橋の端をたどって、地覆と防護柵を見る','地覆は橋の幅員方向の最端部に設けます。受注者は設計図書に従い、橋梁用防護柵を正しい位置・勾配・平面線形に設置します。','足元のコンクリートが地覆。その上の防護柵と見分けてね。','位置だけを確認すれば十分？','勾配と平面線形も規定されています。鋼製支柱の地際部の防錆・防食には別途条件があります。',[[41,'10-4-8-5','10-4-8-5'],[41,'10-4-8-6','10-4-8-6']]]
]
const bolted=[
 ['接触面','高力ボルトの摩擦接合','無塗装の接触面は黒皮を取り除いて粗面にし、締付け時には浮きさびや油、泥などを除去します。','継手の中に隠れる面だよ。無塗装の場合を見ているよ。','接触面を塗装する場合も同じ？','塗装する場合には別の条件があります。原本の表3-2-4を確認してください。',[[40,'10-4-5-11','10-4-5-11'],[32,'3-2-3-23 第1項','3-2-3-23']]],
 ['予備締め','マーキングの意味を読む','連結板の中央から端に向かって2度締めをします。予備締め後にボルト、ナット、座金へマーキングします。','白い線に注目。配置は模式図だよ。締付けの順番は原本の図3-2-1で確認しよう。','何のためのマーキング？','締め忘れや共まわりを確認しやすくするためです。',[[35,'3-2-3-23 第5項','5.ボルトの締付け順序']]],
 ['確認','トルシア形高力ボルトの例','本締付けには専用の締付け機を使用します。締付け後は全数についてピンテールの切断とマーキングによる外観を確認します。模型の回転角や切断表現は判定に使えません。','先端が切れているかだけでなく、マーキングも確認するよ。','記録はどう扱う？','締付け後速やかに確認し、記録を整備・保管します。監督職員または検査職員の請求時に速やかに提示します。',[[32,'3-2-3-23 第3項（3）','本締付けには専用締付け機'],[35,'3-2-3-23 第7項','7.締付け確認']]]
]
function ref([p,clause,key]){
 const vol=clause.startsWith('3-')?3:10
 return '<a class="ref" data-keyword="'+key+'" href="根拠資料/'+(vol===3?510:515)+'.pdf#page='+p+'">'+clause+'　冊子'+vol+'-'+p+'・PDF '+p+'頁</a>'
}
if(!$('stageSteps')){window.bridgeGuideData={steps,ref};return}
let time=0,idx=-1,playing=false,frame=0,mode=false,rows=steps,buttons=[],length=80,start=0,last=0
function redraw(){
 const n=Math.min(rows.length-1,Math.floor(time/10))
 if(n!==idx){
  idx=n;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===idx))
  const [name,title,desc,tip,q,a,refs]=rows[n]
  $('phase').textContent=(n+1)+' / '+rows.length+'　'+name
  $('focusCard').innerHTML='<h3>'+title+'</h3><p>'+desc+'</p><div class="guide"><i aria-hidden="true" style="background-image:url(素材/'+(n%2?'gen':'tsugi')+'.webp)"></i><span><b>'+(n%2?'ゲン':'ツギ')+'</b>　'+tip+'</span></div><small>関東地方整備局　土木工事共通仕様書<br>令和8年3月改定</small>'+refs.map(ref).join('')+'<details><summary>'+q+'</summary><p>'+a+'</p></details>'
  $('shot').querySelector('.label').textContent='関東地整 R8.3　'+refs.at(-1)[1]+'　PDF '+refs.at(-1)[0]+'頁'
 }
 $('cursor').value=time;$('timer').textContent=Math.floor(time)+' / '+length+'秒'
 $('prevStage').disabled=idx===0;$('nextStage').disabled=idx===rows.length-1
 window.bridgeFilm?.render(time,mode)
}
function pause(){playing=false;cancelAnimationFrame(frame);$('play').textContent=time===length?'最初から':time?'続きから':'通して再生'}
function seek(t){time=Math.max(0,Math.min(length,t));pause();redraw()}
function change(joint){
 mode=joint;rows=mode?bolted:steps;length=rows.length*10;idx=-1
 $('cursor').max=length;$('joint').setAttribute('aria-pressed',mode)
 $('joint').textContent=mode?'鋼橋の8工程へ戻る':'別の例　高力ボルトの現場継手を拡大'
 $('stageSteps').replaceChildren();buttons=rows.map(([name],j)=>{
  const b=document.createElement('button');b.textContent=(j+1)+' '+name;b.onclick=()=>seek(j*10+5)
  $('stageSteps').append(b);return b
 })
 $('stageSteps').style.gridTemplateColumns=mode?'repeat(3,1fr)':''
 seek(0)
}
function tick(ms){
 if(!playing)return
 if(ms-last>49){last=ms;time=Math.max(0,Math.min(length,(ms-start)/1000));redraw()}
 if(time>=length)pause();else frame=requestAnimationFrame(tick)
}
$('play').onclick=()=>{if(playing)return pause();if(time>=length)time=0;last=0;playing=true;start=performance.now()-1000*time;$('play').textContent='一時停止';frame=requestAnimationFrame(tick)}
$('prevStage').onclick=()=>seek((idx-1)*10+5)
$('nextStage').onclick=()=>seek((idx+1)*10+5)
$('cursor').oninput=e=>seek(+e.target.value)
$('joint').onclick=()=>{change(!mode);$('construction').scrollIntoView()}
document.addEventListener('click',e=>{if(e.target.closest('.ref,summary'))pause()},true)
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
window.bridgeTimeline={seek,change,redraw}
function followStage(){
 change(location.hash==='#splice')
 const m=/^#step-([1-8])$/.exec(location.hash)
 if(m)seek((Number(m[1])-1)*10+5)
}
followStage();window.addEventListener('hashchange',followStage)
})()
