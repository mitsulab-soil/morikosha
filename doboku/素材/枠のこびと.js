// 場面の見出しと対で管理。別の教材や確認中の箇所には表示しない。
;(()=>{
 const key=document.currentScript.dataset.section
 const q=s=>document.querySelector(s)
 const field=key==='町',route=key==='流れ',bridge=key==='鋼橋'
 const dam=key==='浦山',book=key==='ノート'
 const local=['地下','流域'].includes(key)
 const host=local?q('[data-guide-frame]'):dam?q('#screen'):book?q('nav.tabs'):field?q('#canvasBox'):route?q('#route'):q('#look')||q('#shot')
 if(!host||q('.framePals'))return
 const words={
 "浦山":["堤高の下端はね、基礎岩盤だよ。","橋の形が隠れてるよ。天端の下を見て！","左右にひとつずつ。ゲートはあるかな？","天端と水面のすき間を見比べてみよう。","非常用洪水吐と役割を比べよう。"],
 "ノート":["見えた範囲と、まだ見えない範囲を分けよう。","位置図と記録、同じ場所を指してるかな？","厚さだけ変えたら、面積はどうなるかな？","提出と提示、どちらも説明が大事だよ。"],
 "積算": [
  "純工事費は、直接工事費と共通仮設費の合計だよ。",
  "材料の設計単価、現場までの運賃も入るよ。",
  "材料費・労務費・直接経費の三つを見よう。",
  "安全施設の費用は、共通仮設費の安全費だよ。",
  "現場労働者の研修訓練は、現場管理費だよ。",
  "一般管理費等には、付加利益も含まれるよ。",
  "税率を掛けるのは、図の「工事価格」だよ。",
  "工場製作が主体の鋼橋工事は特例を見てね。"
 ],
 "土量": [
  "掘削と床掘り、埋戻しの有無に注目してね。",
  "掘削は掘り出す前の地山の土量で数えるよ。",
  "台形の上下の幅を平均して、高さを掛けよう。",
  "断面Ｂは下の幅がＡと同じで、高さは２倍だよ。",
  "道路の掘削では、中心線に沿う距離が標準だよ。",
  "両端の断面積を平均して、延長を掛けよう。",
  "計算した土量と設計書に示す数位を比べよう。",
  "計算値と設計表示、末尾の数字に注目だよ。"
 ],
 "地盤": [
  "黄色の破線を追ってみて。図面上の推定だよ。",
  "通知と確認の請求、原文で探してね。",
  "同じ位置で、二つの線の高さを比べてね。",
  "受注者が立会いに応じない場合も確認しよう。",
  "岩盤線の変更と横断図の再作成を分けてね。",
  "目的物の変更を伴うかで、手続が変わるよ。"
 ],
 "巡回": [
  "通常巡回では、道路の使われ方にも注目するよ。",
  "目視と同等の確認ができる情報が得られるかな？",
  "道路利用者から届く異状の情報も活用しよう。",
  "異常時巡回では被災状況や通行の可否を調べるよ。",
  "濁りを見ただけで、何が分かるかな？",
  "定期巡回の「徒歩」にも注目してね。"
 ],
 "完成": [
  "完成通知の前に、変更指示への対応も確認しよう。",
  "同じ「完成通知書」でも、作成者を見比べてね。",
  "検査では、できあがった橋と契約図書を照合するよ。",
  "検査で不合格なら、修補後にまた検査を受けるよ。",
  "完成図の材料規格は、実際に使ったものだよ。",
  "施設の諸元と品質の記録、それぞれの台帳を見よう。",
  "表の「－」の意味、備考も見てみよう。",
  "橋の引渡しと完成図書の納品を分けて見よう。"
 ],
 "書類": [
  "施工計画書の提出時期は、原文の「または」に注目。",
  "作業の流れは、主要な工種ごとに追ってみよう。",
  "図の左で、鉄筋組立完了時の段階確認を探そう。",
  "重要な変更なら、変更施工計画書を出す時期に注目。",
  "提出にも提示にも、相手への説明が含まれるよ。",
  "品質規格証明書は、提出の指定も確かめよう。",
  "記載例の発議者と発議事項、黒い印を探してね。",
  "受注者欄が空でも、回答はどうする？"
 ],
 "舗装": [
  "今回は車道の表層だけ。黄色い枠の両端を見てね。",
  "２０ｍ×３ｍ。控除前の面積は６０m²だよ。",
  "ちょうど３ｍは「３ｍ以下」の区分に入るよ。",
  "表層は面積で数えて、仕上り厚で区分するよ。",
  "建造物の控除は、１か所１m²未満か見てね。",
  "１２万円は仮単価で計算した明細１行の金額だよ。"
 ],
 "段階": [
  "段階確認の前に、種別や施工予定時期を報告するよ。",
  "重要構造物の欄で、埋戻し前の確認を探そう。",
  "かぶりは鉄筋の中心までかな？ 外側までかな？",
  "枝番１は「重要構造物かつ主鉄筋」が対象だよ。",
  "臨場して段階確認した箇所で省く写真はどれかな？",
  "このＴ型では、型枠を外した後の３寸法に注目。",
  "隠れる部分の写真、上墨寸法も読めるかな？",
  "「完成時までに」と「完成時に」を見比べてね。"
 ],
 "箇所": [
  "災-01の町道だよ。路肩と防護柵の形を見てね。",
  "あ、路肩の欠けはどこからどこまでかな？",
  "災-02は護岸だよ。対岸の家の並びにも注目。",
  "欠けた両端と、輪の外に続く護岸を比べよう。"
 ],
 "定検": [
  "この要領の橋長の条件、２ｍ以上に注目だよ。",
  "主桁から支承へ、荷重を伝える場所を追おう。",
  "支点の腐食が支承の働きに影響することもあるよ。",
  "原頁の赤い矢印は、桁のどこを指してる？",
  "床版の下面で、ひびわれの広がりと漏水を見よう。",
  "路下条件の「×」と「指定無し」を比べよう。",
  "写真だけで決めず、次回点検までの状態を考えよう。",
  "実施年月日は、診断のための状態把握の末日だよ。"
 ],
 "査定": [
  "道路の附属物は、主務大臣が指定したものに限るよ。",
  "この町道の災害報告は、町長から知事へ送るよ。",
  "この町の災害報告は、様式第一の第二表を見てね。",
  "「不可能」と「著しく困難」の条文を比べよう。",
  "目論見書は様式第二、設計書は第三だよ。",
  "平面図の線と同じ位置で横断面を見よう。",
  "この例外では、地域と単価・歩掛の版も確かめよう。",
  "町長の書類は知事を経由。決定通知は逆向きだよ。"
 ],
 "排水": [
  "側溝は下流側か低い側から据えていくよ。",
  "継目は底だけでなく、左右の壁も見てみよう。",
  "集水ますと水路のつなぎ目で漏水を防ぐよ。",
  "蓋と本体、本体と路面の境を見比べよう。",
  "異常時巡回では、被災状況や通行の可否に注目。",
  "直轄国道の排水清掃は、通水阻害箇所の抽出から。",
  "出来高の確認方法は、施工前に指示を受けるよ。",
  "蓋を戻したら、がたつきにも注目だよ。"
 ],
 "護岸": [
  "川沿いの護岸がどう続くか、二つの輪の間を見てね。",
  "欠けた範囲の長さと高さ、どこまで分かるかな？",
  "護岸の奥の家や道路も、現地での確認項目だよ。",
  "工事で隠れる被災状況は、着手前に写真や動画に。",
  "査定前の応急工事、条件を確かめよう。",
  "資機材を運べる道があるか、奥を見てみよう。",
  "土のうの背面で、吸出し防止材の位置を探そう。",
  "監視設備と連絡体制、ふたつを見てね。"
 ],
 "鋼橋": [
  "桁が載る前に、橋座の高さと支承間距離だよ。",
  "橋台の上、桁が載る支承を探そう。",
  "つり上げる桁の変形にも目を向けよう。",
  "床版を造る前だよ。桁の上面に注目！",
  "コンクリートに隠れる前の排水桝、見つけた？",
  "打込みの間も、型枠支保工に注目だよ。",
  "打設前の主桁のそり、打設後の床版の基準高。",
  "端っこに注目。地覆と防護柵を見分けよう。"
 ],
 "継手": [
  "継手の内側、鋼板が触れ合う面に注目。",
  "予備締めの後、どこに印をつけるのかな？",
  "ピンテールとマーキング、両方に注目！"
 ],
 "吹付": [
  "湧水のおそれがあるときの協議も見てね。",
  "岩盤から浮石を取り除く様子を見よう。",
  "金網はどこで固定されているかな？",
  "法面に直角に。上から下へ、目で追おう。",
  "再開する前の清掃と湿らせ方に注目だよ。",
  "いちばん上の法肩、巻き込みを見てね。"
 ],
 "流れ": [
  "出発点は現地だよ。何を調べるのかな？",
  "労務と資材の取引価格にも注目してね。",
  "施工計画書はいつ提出するのかな？",
  "立会いの前に、依頼書のことも見てね。",
  "金網が隠れる前に、固定の様子を見よう。",
  "完成通知書を出す前の要件を見てね。",
  "完成図と台帳、何を引き継ぐのかな？",
  "巡回にはどんな区分があるかな？"
 ]
}
 const labels={"浦山":["下流全景","堤体を見上げる","非常用洪水吐","貯水池側","常用洪水吐"],"ノート":["巡回メモ","災害記録","設計・数量","工事書類"],"継手": ["接触面", "予備締め", "確認"], "鋼橋": ["検測", "支承", "架設", "出来形", "配筋", "打込み", "記録", "付属物"], "吹付": ["現地確認", "下地処理", "金網設置", "吹付け", "中断・再開", "仕上がり"], "流れ": ["現地調査", "設計・積算", "発注・契約", "打合せ・立会い", "現場施工", "完成検査", "完成図書", "維持管理"], "定検": ["対象と頻度", "状態把握", "支承部", "桁端", "床版下面", "路下条件", "診断", "記録"], "地盤": ["当初図", "相違の発見", "対比図", "立会調査", "照査の範囲", "設計変更"], "段階": ["事前報告", "確認時期", "かぶり", "配筋写真", "臨場と省略", "型枠取外し", "埋戻し前", "提出"], "箇所": ["町道・被災前", "町道・被災後", "護岸・被災前", "護岸・被災後"], "完成": ["通知の前", "通知の相手", "完成検査", "修補", "完成図", "管理台帳", "道路の表", "引渡し"], "巡回": ["見渡す", "路面の穴", "利用者の情報", "落石の例", "水の濁り", "巡回の区分"], "舗装": ["対象範囲", "平面の寸法", "平均幅員", "厚さと単位", "控除の判断", "明細と工事費"], "排水": ["水路勾配", "継目", "集水ます", "蓋と路面", "道路巡回", "土砂の堆積", "清掃前", "復旧と報告"], "査定": ["対象施設", "災害報告", "報告様式", "原形復旧", "申請書類", "図面の照合", "事前協議", "提出と通知"], "書類": ["施工計画書", "施工方法", "作業の流れ", "重要な変更", "提出と提示", "材料の証明", "発議", "処理・回答"], "護岸": ["被災前", "欠損の両端", "背後地", "被災記録", "実施の判断", "工法の検討", "応急仮工事", "点検・監視"], "積算": ["全体像", "材料費", "直接工事費", "安全施設", "安全訓練", "一般管理費等", "税相当額", "適用と特例"], "土量": ["掘削の範囲", "地山土量", "断面 A", "断面 B", "測点間距離", "平均断面法", "計算と表示", "設計表示"]}
 const root=document.createElement('div')
 root.className='framePals';root.hidden=true
 root.setAttribute('role','group');root.setAttribute('aria-label','ツギとゲンのひとこと')
 root.innerHTML='<button type="button" class="pal tsugi" aria-label="ツギのひとこと"><i aria-hidden="true"></i></button><button class="whisper" type="button"></button><button type="button" class="pal gen" aria-label="ゲンのひとこと"><i aria-hidden="true"></i></button><button type="button" class="quiet"></button>'
 host.after(root)
 const [tsugi,bubble,gen,quiet]=root.children
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 let last='',fact='',ask='',speaker=0,visible=false
 function still(on){
  root.toggleAttribute('data-still',on)
  const label=on?'こびとを動かす':'こびとの動きを止める'
  quiet.title=label;quiet.setAttribute('aria-label',label)
  if(on)for(const a of root.getAnimations({subtree:true}))a.cancel()
 }
 still(reduce.matches)
 quiet.onclick=()=>still(!root.hasAttribute('data-still'))
 reduce.addEventListener('change',()=>still(reduce.matches))
 function sleep(){root.toggleAttribute('data-asleep',!visible||document.hidden||!!q('dialog[open]'))}
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sleep()}).observe(root)
 document.addEventListener('visibilitychange',sleep)
 new MutationObserver(sleep).observe(document.body,{attributes:true,attributeFilter:['open'],subtree:true})
 const target=local?host:dam?q('.urayama nav'):book?host:field?q('#question'):route?q('#route'):q('#steps')||q('#stageSteps')
 const notebook=()=>q('.stack>article:not([hidden])')
 const related=()=>local?q('#localQuestion'):dam?q('#damAsk'):book?notebook()?.querySelector('.example details, #disaster details.example, #termsQuestion'):field?q('#question').closest('details'):q('details#question')||q('#focusCard details')
 const origin=()=>q('#desk .ref')||q('#links button')||q('#links a')||q('#focusCard .ref')
 function say(n,animate){
  root.dataset.fact=fact
  const message=ask&&n!==speaker?ask:fact
  root.dataset.who=String(n);bubble.textContent=message
  const who=n?'ゲン':'ツギ'
  bubble.setAttribute('aria-label',who+'　'+message+'　'+(related()?'問いと解説を開く':'該当する原本を見る'))
  bubble.title=related()?'問いと解説を開く':'該当する原本を見る'
  if(animate&&visible&&!root.hasAttribute('data-still')&&!reduce.matches){
   const actor=(n?gen:tsugi).firstElementChild
   actor.animate([{translate:'0 0'},{translate:'0 -3px',offset:.42},{translate:'0 0'}],{duration:420,easing:'ease-out'})
   bubble.animate([{opacity:.56,transform:'scale(.985)'},{opacity:1,transform:'scale(1)'}],{duration:360,easing:'ease-out'})
  }
 }
 tsugi.onclick=()=>say(0,true)
 gen.onclick=()=>say(1,true)
 bubble.onclick=()=>{
  const details=related()
  if(details&&!details.hidden){
   const trigger=q('#ask')
   if(trigger)return trigger.click()
   const summary=details.querySelector('summary')
   if(!details.open)summary.click()
   summary.focus({preventScroll:true});details.scrollIntoView({block:'center',behavior:'instant'})
  }else origin()?.click()
 }
 function update(){
  if(local){
   const msg=host.dataset.hint,summary=related()?.querySelector('summary')
   if(!msg||!summary||msg.length>42){last='';root.hidden=true;return}
   const id=msg+summary.textContent
   if(last===id)return
   last=id;root.hidden=false;fact=msg;ask=summary.textContent;speaker=Number(host.dataset.guide==='gen')
   say(speaker,true);return
  }
  const k=bridge&&q('#joint')?.getAttribute('aria-pressed')==='true'?'継手':key
  const controls=target.querySelectorAll(book?'a':'button')
  const active=field?null:target.querySelector(book?'a[aria-current="page"]':'button[aria-pressed="true"]')
  const i=field?0:[...controls].indexOf(active)
  const gap=dam&&i===3?host.dataset.gap:''
  const msg=gap?'天端から水面まで、今の模型で '+gap+' だよ。':field?target.textContent.trim():words[k]?.[i]
  const id=k+i+msg
  if(!msg||(!field&&!active?.textContent.includes(labels[k]?.[i]))||(field&&(related()?.hidden||msg.length>48))||(!field&&(!active||words[k].length!==controls.length))){
   root.hidden=true;last='';return
  }
  if(id===last)return
  last=id;root.hidden=false;fact=msg
  ask=book?['途中まで見たら、その先はどう書こう？','災-01 と位置図 02 は同じ場所かな？','面積と体積、どちらが変わるかな？','資料を渡すのは提出かな、提示かな？'][i]:field?'気になったら、ここで確認問題を開けるよ。':route?'この場面の原本、いっしょに開こうか？':related()?.querySelector('summary')?.textContent?.trim()
  if(ask?.length>36)ask='この場面の問いも見てみる？'
  speaker=i%2;say(speaker,true)
 }
 new MutationObserver(update).observe(target,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-pressed','aria-current','data-hint']})
 if(field)new MutationObserver(update).observe(related(),{attributes:true,attributeFilter:['hidden']})
 update()
})()
