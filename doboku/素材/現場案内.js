(()=>{
const $=id=>document.getElementById(id),site=id=>sites.find(s=>s.id===id)
const tips={
 forest:['山腹の段と苗木を追う','石の山側にある土は何のため？','石筋工では、積んだ石の背後に土を埋めて苗木を植える場所をつくるよ。'],
 mountain:['斜面の下の柵をたどる','支柱の足元とロープ、同じ見方でいいかな？','支柱の基礎は地盤と定着、ワイヤロープは初期張力を与えた後の緩みに注目しよう。'],
 sabo:['堰堤の底をのぞく','コンクリートで隠れる面には、何が残っている？','打込み前の基礎岩盤面が主役。清掃の後、溜水や砂が残っていないか、原文の順に追おう。'],
 river:['護岸の下のシート','止水材が重なるところ。一般部と端の取付部を見分けよう。','遮水シートAの規定だよ。重ね幅は場所ごとに原本で読み分けよう。'],
 dam:['コンクリートの境目','次の打込みで見えなくなる場所はどこかな？','打継目だけでなく型枠・鉄筋・埋設物も、打込み前の確認の対象だよ。'],
 city:['道路・公園・下水道','地図で見える施設と都市計画の関係を考えよう。','都市計画に定められる種類と、実際に決定された内容を分けて調べよう。'],
 park:['遊具のまわり','遊具から一歩引いて、周りの木や通り道を見てみよう。','遊具の劣化と一緒に、使う人の動きや見通しの変化にも目を向けよう。'],
 pond:['池の水の出入り','水があふれる場所、土の堤、管の周りを探してみよう。','洪水吐のごみ、堤体の変形、樋管の周囲の漏水。場所と変化を組にして読もう。'],
 land:['盛土の断面','盛土の中に入った水はどこを通るかな？','この条文が対象とする盛土では、締固めと水を排除する透水層がポイントだよ。'],
 road:['側溝の底と継目','水の行き先を追いながら、底の高さとつなぎ目を見よう。','据え始めは低い側か下流側。設計の勾配が取りにくい場合の協議も確認しよう。'],
 bridge:['杭先端と支持層','断面の中で杭の先端を追おう。どの工法の規定かな？','第14項にある工法の条件を確かめて、支持層の確認時点と記録の扱いを読もう。'],
 water:['川を渡る管路','この管に異状があると、周りにどんな影響が出そう？','架空横断する管路等では、異状が生じた場合の影響も点検頻度の条件に関わるよ。'],
 inspect:['桁から支点へ','橋の上を通る車と、下を歩く人。両方を想像してみよう。','部材の状態から、橋全体の機能や第三者への影響へ。診断と記録は要領の原文で確かめよう。'],
 newroad:['管のまわりの土','管の左右で、土の高さが違ったらどうなるかな？','管渠等のある路床盛土では偏圧を避けるため、両側から盛土して締め固めるよ。'],
 tunnel:['トンネルの掘削面','図面の断面と実際に掘った形を思い浮かべよう。','地山のゆるみと余掘に着目。余掘が生じた場合の扱いも原文で読もう。'],
 patrol:['路面と道路の使われ方','ふだんの見回りと、異常時の見回り。何が違うかな？','ここは国管理の国道の例。自治体での巡回区分や方法は所属先で確かめよう。'],
 sewer:['点検対象の排水施設','規定の頻度はすべての管に同じようにかかるかな？','腐食のおそれが大きいものとして省令で定める排水施設かどうかがポイントだよ。'],
 disaster:['被災箇所の広がり','被害の全体を知る資料を、ほかの場面でも使えるかな？','TEC-FORCEの被災調査結果は、被害把握のほか災害査定の書類にも活用できるよ。'],
 design:['設計書と予定価格','図面の数量のほかに、価格を考える材料は何かな？','仕様書・設計書とあわせて、労務・資材の取引価格や施工の実態なども確認しよう。'],
 documents:['提出書類の様式','様式集を探しても見当たらないときはどうしよう？','この仕様書では、定めがない場合に監督職員が指示する様式を使うよ。'],
 traffic:['工事中も通る道路','どの立場の人と交通安全について打ち合わせるのかな？','供用中の公共道路に係る工事で、受注者が打ち合わせる相手を第5項で確かめよう。'],
 safety:['安全研修の参加者','研修の時間と参加する人、両方を確認しよう。','この仕様書では全作業員が対象。全員同時の参加が難しいときの扱いも読もう。'],
 machines:['機械の大きさと役割','機械を選んだ後、作業計画には何を示すのかな？','機械の種類と能力、運行経路、作業方法を作業計画の条文で確認しよう。'],
 drone:['空域と飛ばし方','飛ぶ場所を変えたとき、手続も変わるかな？','空域と飛行方法の両方を確認。特定飛行の手続や例外は最新の航空局の案内を見よう。'],
 coast:['被覆ブロック','ブロックそのものと、並んでいる位置を見比べてみよう。','ブロック自体の破損と、位置のずれや沈下は別の点検項目だよ。']
}
window.fieldTalk=id=>tips[id]?.slice()
const card=(who,t)=>'<div class="speak"><i aria-hidden="true"></i><div><b>'+who+'</b><div>'+t+'</div></div></div>'
const url=s=>s.id==='forest'?'<a href="'+s.extra[1].url+'">埋め土の原文（211頁）</a>':s.id==='mountain'?'<a href="'+s.url+'">基礎（9頁）</a> <a href="'+s.extra[0].url+'">金網（10頁）</a>':'<a rel="noopener noreferrer" href="'+s.url+'">原本を表示</a>'
const panel=document.createElement('section');panel.id='zoneMenu';panel.hidden=true
$('town').before(panel);$('town').after($('riverGuide'))
const short=document.createElement('div');short.id='lens';$('answer').parentElement.before(short)
function zones(e){
 const b=e.target.closest('button');if(!b)return
 if(!b.hasAttribute('data-ids'))return
 const ids=b.dataset.ids?.split(' ').filter(Boolean)||[]
 panel.hidden=!ids.length
 if(!ids.length)return
 const title=b.textContent
 panel.innerHTML='<strong>'+title+'　</strong>'+ids.map(id=>'<a href="#field/'+id+'">'+site(id).name+'<small>'+tips[id][0]+' →</small></a>').join('')+'<button>全景へ</button>'
 panel.querySelector('button').onclick=()=>$('groups').firstChild.click()
 if(b.classList.contains('zoneTab')||ids.length===1)window.projectTown?.focus(ids[0])
}
$('groups').addEventListener('click',zones)
$('town').querySelector('.kbt-nav button')?.addEventListener('click',()=>$('groups').firstChild.click())
const walk=document.createElement('div');walk.className='promenade';walk.innerHTML='<i></i><b>ツギとゲンの工種別ガイド</b><button>動きを抑える</button>'
$('places').before(walk)
const still=walk.querySelector('button')
function stop(v){document.body.classList.toggle('calm',v);still.setAttribute('aria-pressed',v);still.textContent=v?'動きを戻す':'動きを抑える';window.projectTown?.pause?.(v)}
stop(matchMedia('(prefers-reduced-motion:reduce)').matches);still.onclick=()=>stop(!document.body.classList.contains('calm'))
const rows=document.createElement('div');rows.className='routes'
walk.before(rows)
for(const [title,ids] of [['山地の防災','mountain sabo forest disaster'],['水の流れ','dam river coast'],['道と橋の一生','design bridge inspect']]){
 let a=document.createElement('article');a.innerHTML='<b>'+title+'</b>'+ids.split(' ').map(k=>'<a href="#field/'+k+'">'+tips[k][0]+' ›</a>').join('');rows.append(a)
}
const summary=document.createElement('aside');summary.id='digest';$('answer').after(summary)
const root=document.createElement('section');root.id='parts';$('extra').before(root)
function refresh(){
 const [page,key]=location.hash.slice(1).split('/')
 if(page!=='field')return
 const s=site(key)||sites[0],t=tips[s.id]
 short.innerHTML=card('ツギと観察　｜　'+t[0],t[1])+'<div class="mini"><button>寄って見る</button><button>根拠を読む</button>'+url(s)+'</div>'
 short.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{if(!i)$('closeup').click();$(i?'basis':'canvasBox').scrollIntoView({block:'center'})})
 if(['mountain','land','forest','sabo','road'].includes(s.id)) short.insertAdjacentHTML('beforeend','<div class="mini"><a href="法面対策の手引き.html">切土・盛土と選定</a><a href="法面対策の手引き.html#construction">吹付工の工程を見る</a></div>')
 if(['patrol','road'].includes(s.id))short.insertAdjacentHTML('beforeend','<div class="mini"><a data-drainage href="側溝と集水ます.html">側溝と集水ますの施工</a><a href="側溝と集水ます.html#soil">土砂の堆積と清掃</a></div>')
 if(s.id==='patrol'||s.id==='road')short.insertAdjacentHTML('beforeend','<div class="mini"><a data-patrol href="道路巡回.html">通常巡回を3Dで見る</a><a href="道路巡回.html#rain">大雨後の落石と排水路</a></div>')
 if(s.id==='disaster')short.insertAdjacentHTML('beforeend','<div class="mini"><a data-assessment href="災害報告と査定準備.html">町道の災害報告と査定準備</a><a href="災害報告と査定準備.html#section">平面と横断の照合</a></div>')
 if(['disaster','river','rivercare'].includes(s.id))short.insertAdjacentHTML('beforeend','<div class="mini"><a data-recovery href="護岸の応急復旧.html">護岸の被災と応急復旧を3Dで見る</a><a href="護岸の応急復旧.html#record">施工前の被災記録</a></div>')
 if(['disaster','road','patrol','river'].includes(s.id))short.insertAdjacentHTML('beforeend','<div class="mini"><a data-case-study href="被災箇所の照合.html">町道と護岸の被災前後を比べる</a><a href="実務ノート.html#disaster">箇所別の記録</a></div>')
 if(s.id==='design')short.insertAdjacentHTML('beforeend','<div class="mini"><a data-costGuide href="請負工事費の構成.html">請負工事費の構成を3Dで見る</a><a href="請負工事費の構成.html#material">材料の設計単価</a></div>')
 if(s.id==='safety')short.insertAdjacentHTML('beforeend','<div class="mini"><a href="請負工事費の構成.html#facility">安全施設と安全訓練の費目を比べる</a></div>')
 if(['design','road','newroad','mountain','survey'].includes(s.id))short.insertAdjacentHTML('beforeend','<div class="mini"><a data-earthwork href="道路の掘削土量.html">横断図から掘削土量を求める</a><a href="道路の掘削土量.html#design">計算値と設計表示の違い</a></div>')
 if(['design','road','newroad'].includes(s.id))short.insertAdjacentHTML('beforeend','<div class="mini"><a data-paving href="舗装の数量.html">舗装範囲から明細へ　3Dで見る</a><a href="実務ノート.html#design">数量と金額を試算</a></div>')
 if(['design','mountain','newroad','documents'].includes(s.id))short.insertAdjacentHTML('beforeend','<div class="mini"><a data-ground href="地盤の照査.html">地盤が図面と違ったら　3Dで見る</a></div>')
 if(['bridge','inspect'].includes(s.id))short.insertAdjacentHTML('beforeend','<div class="mini"><a data-periodic href="道路橋の定期点検.html">道路橋の定期点検を3Dで見る</a><a href="道路橋の定期点検.html#bearing">支承部の位置と要領の写真</a></div>')
 if(['documents','bridge'].includes(s.id))short.insertAdjacentHTML('beforeend','<div class="mini"><a data-handover href="完成検査と引継ぎ.html">完成検査と引継ぎを3Dで見る</a><a href="完成検査と引継ぎ.html#drawing">完成図と管理台帳</a></div>')
 if(['documents','bridge'].includes(s.id))short.insertAdjacentHTML('beforeend','<div class="mini"><a data-stage href="段階確認と工事写真.html">橋脚の段階確認と工事写真を3Dで見る</a><a href="段階確認と工事写真.html#onsite">臨場時に省略する写真</a></div>')
 if(s.id==='documents')short.insertAdjacentHTML('beforeend','<div class="mini"><a data-papers href="工事書類と現場.html">施工計画書と現場を3Dで見る</a><a href="工事書類と現場.html#show">提出と提示</a><a href="工事書類と現場.html#issue">打合せ簿の読み方</a></div>')
 if(s.id==='bridge')short.insertAdjacentHTML('beforeend','<div class="mini"><a data-bridge-film href="鋼橋の工程.html">鋼橋の8工程を3Dで見る</a><a href="鋼橋の工程.html#splice">高力ボルトの現場継手</a></div>')
 if(s.id==='dam')short.insertAdjacentHTML('beforeend','<div class="mini"><a data-dam-tour href="浦山ダム.html">浦山ダムを5つの視点で見る</a><a data-dam-level href="浦山ダム.html#reserve">天端と水位を比べる</a><a href="浦山ダム.html#regular">常用と非常用の洪水吐</a></div><details><summary>実物と見比べる　秩父・浦山ダム</summary><p>町は架空の流域です。水資源機構の施設紹介と、国交省の浦山ダム観測所付近を指定したGoogleマップで見比べられます。画像の有無・地点はGoogle側の収録状況により変わります。</p><a data-direct="true" href="https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=35.952222,139.054167">ストリートビューで周辺を探す</a>　<a data-direct="true" href="https://www.water.go.jp/kanto/arakawa/urayama/shogen.html">管理者のダム諸元</a>　<a data-direct="true" href="https://www1.river.go.jp/cgi-bin/SiteInfo.exe?ID=1368030446220">観測所の位置</a><small>　外部サイトへ移動。2026年12月26日参照</small></details>')
 short.insertAdjacentHTML('beforeend','<div class="mini"><a href="工事の流れ.html">工事全体の流れを見る</a></div>')
 if(!window.copies?.[s.url]){short.replaceChildren();summary.hidden=true;root.hidden=true;return}
 const el=$('field').querySelector('.buddy span')
 if(el)el.textContent='ゲン　'+t[0]+'を見てみよう。'
 summary.hidden=!$('answer').querySelector('p');if(!summary.hidden)summary.innerHTML=card('ゲン　要約すると',t[2]+' '+url(s))
 $('basis').insertAdjacentHTML('beforeend',card('ゲン　要約すると','この現場の手がかりは「'+t[0]+'」。対象と条件を、上の原本で確かめよう。'))
 if(['bridge','inspect'].includes(s.id)){root.replaceChildren();root.hidden=true}else window.drawParts?.(root,s)
}

for(const [id,t] of [['ref','工種名か条番号で探そう。冊子の番号とPDFのページが違う場合は、条番号でも確かめてね。'],['law','施設名で絞り込もう。法律、技術的助言、仕様書のどれに当たるか、発行元と対象を見てね。']]){
 $(id).querySelector(id==='ref'?'.card':'p').insertAdjacentHTML('afterend',card('ツギ　要約すると',t))
}
window.addEventListener('hashchange',refresh);refresh()
})()
