(()=>{
const $=id=>document.getElementById(id),site=id=>sites.find(s=>s.id===id)
const tips={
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
const card=(who,t)=>'<div class="speak"><i aria-hidden="true"></i><div><b>'+who+'</b><div>'+t+'</div></div></div>'
const url=s=>'<a rel="noopener noreferrer" href="'+s.url+'">原本を表示</a>'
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
for(const [title,ids] of [['山地の防災','mountain sabo disaster'],['水の流れ','dam river coast'],['道と橋の一生','design bridge inspect']]){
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
