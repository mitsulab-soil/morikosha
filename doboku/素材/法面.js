;(()=>{
 const $=id=>document.getElementById(id)
 const paths={r:'r8_003.pdf',k:'kijyun.pdf',f:'gijutu_kijun-65.pdf',p:'road01_hh_001960.html.txt',b:'bunya02.html.txt',s:'515.pdf',c:'510.pdf'}
 function ref(key,n,word,title,area=''){
  const pages=n?(' ｜ '+(key==='r'?'冊子3-2-'+(n-30)+'・':key==='s'?'冊子10-'+n+'・':key==='c'?'冊子3-'+n+'・':key==='f'?'冊子・':'')+'PDF '+n+'頁'):''
  return '<a class="ref" data-area="'+area+'" data-keyword="'+word+'" href="根拠資料/'+paths[key]+(n?'#page='+n:'')+'">'+title+pages+'</a>'
 }
 const f=(n,k,t,a)=>ref('f',n,k,t,a),r=(n,k,t)=>ref('r',n,k,t)
 const design=ref('k',1,'道路法','国交省 1章・2章'),terms=ref('p',0,'適用します','適用年月日'),guide=ref('b',0,'指針類','指針の扱い')
 const soil=f(48,'切土のり面勾配は、普通','林道 4章 2-3'),bank=f(52,'路体を構成する盛土であって','林道 4章 3-3'),limits=f(53,'地形その他の条件','急勾配・複数勾配の条件')
 let forest=false,fill=false,ratio=0,side=false
 const choices=[[.8,'普通の土砂'],[.6,'緊結度の高い土砂'],[.3,'風化しにくい岩石']]
 const title=()=>fill?'盛土':'切土'
 function draw(){
  const n=forest?(fill?1.5:choices[ratio][0]):null
  $('area').textContent=fill?'盛り立てた土':'切り下げた面'
  $('area').style.setProperty('--dot',fill?'#cb8034':'#807972')
  $('title').textContent=(forest?'林道':'一般道路')+'の'+title()+(n?'　1：'+n:'　模式図')
  const msg=forest?'林道技術基準の対象に限る例。一般市町村道へ転用しないでください。':'勾配は模式例です。数値は、採用する指針と現地の条件から確認します。'
  $('words').innerHTML='<b>ツギ　</b>'+(fill?'盛り立てた部分の下にある基礎地盤にも注目しよう。':'もとの地山を切り下げた側だよ。')+' '+msg
  $('scopeNote').innerHTML=forest?'<b>林道専用</b>　民有林国庫補助林道と国有林林道が対象。関係法令に別の定めがある場合はそれに従います。 '+f(1,'この基準は、民有林','林道 1章2節'):'<b>道路の新設・改築</b>　国交省の令和7年改定基準は、令和8年4月1日以降に新たに着手する設計に適用。 '+design+terms
  const step=(t,s,refs)=>'<li><b>'+t+'</b>'+s+'<br>'+refs+'</li>'
  $('ratios').innerHTML=!forest?'一般道路の標準勾配表は未収録です。下記の指針の該当節と発注者の基準をご確認ください。':fill?'<b>1：1.5 は条件付きの標準</b><p>路体を構成する盛土で、法令に特段の規定がなく、交通荷重・基礎地盤・盛土材料等から安全性に問題がなく、特別な安定計算が不要と判断される場合に限ります。急勾配側には別の条件があります。</p>'+bank+limits:
   '<b>林道の切土勾配の目安</b><p>地質構造、自然条件、保護工や擁壁の要否、施工性、近隣の被災・復旧や維持の実績も照合します。</p>'+choices.map(([v,label],i)=>'<button aria-pressed="'+(i===ratio)+'">'+label+'　1：'+v+'</button>').join('')+'<br>'+soil
  $('ratios').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{ratio=i;draw();$('ratios').querySelectorAll('button')[i].focus({preventScroll:true})})
  $('flow').innerHTML=forest?
   step('対象と条件を調べる',fill?'盛土材料の種類や酸性度、流入水、のり面の面積や長さを調べます。':'岩盤の風化・節理、土質・硬度・酸性度、岩と土の混在、流入水・湧水、面積や長さを調べます。',f(59,'のり面保護工の適用','林道 5章 1-2'))+
   step('勾配と安定性を検討する',fill?'交通荷重、地盤や材料、気象、保護工の種類、安定計算の結果、隣接物件を照合します。':'地質や既往の実績も含め、現場に合う勾配を検討します。',fill?bank:soil)+
   step('原図で分岐をたどる',fill?'盛土高が5m以下かを入口にします。5mを超える側では、土壌酸度と侵食の受けやすさによる枝を追います。':'湧水処理の要否を確認。土壌酸度による分岐を経て、図中の「START①」に到達した場合は次頁で土砂と岩の区分、風化や亀裂などを追います。',f(60,'','選定図 その1',fill?'fill':'cut')+(!fill?f(61,'','選定図 その2','soil'):''))+
   step('地域の選定方法と照合する','原図は標準的な選定の参考です。地質・土質、気象、勾配と工法の機能・効果を比較し、地域に適合する方法で検討します。',f(59,'のり面保護工の選定は','林道 5章 1-3')):
   step(fill?'材料と基礎地盤を調べる':'地山と水を調べる',fill?'盛土の材料、基礎地質、湧水、地形、気象を確認します。以下は中国地方整備局の設計例です。':'既存資料や空中写真、現地踏査による予備調査から、必要な地質・土質調査へ進みます。以下は中国地方整備局の設計例です。',fill?r(40,'盛土のり面の設計','中国地整 3-3'):r(35,'設計前の調査','中国地整 2-2'))+
   step('標準勾配を使える条件か',fill?'基礎地盤・材料・高さなどの条件を照合し、盛土と基礎地盤の安定を確認します。条件を確かめずに標準値を採用できません。':'地すべり、流れ盤、多量の地下水、長大のり面、用地制約、崩壊時の重大な影響などは標準勾配を適用できない例です。該当条件の全項目を原文で確認し、勾配の変更や保護・排水を検討します。',fill?r(39,'ただし、基礎地盤','中国地整 3-1-2')+r(40,'盛土の安定性の照査','3-2'):r(35,'ただし、標準のり面','中国地整 2-3')+r(36,'長大のり面','2-6'))+
   step('排水と保護の役割を分ける','雨水や湧水の排除には原則として表面・地下排水を設けます。侵食・崩壊を防ぐため、必要な保護施設を検討します。'+(fill?'基礎地盤の安定と著しい沈下の防止も確認します。':''),ref('k',4,fill?'盛土は、必要に応じ':'切土は、必要に応じ',fill?'国交省 6-7-2':'国交省 6-7-1'))+
   step('該当指針の選定図に進む','植生・構造物での被覆、排水、土留めを目的別に照合します。'+(fill?'盛土工指針 4-8-1（勾配）と4-8-2（保護工）':'切土工・斜面安定工指針 6-3-2（勾配）と8-2（保護工）')+'が参照先です。',r(42,'法面保護工の選択','中国地整 4-2')+(fill?r(40,'盛土法面勾配','3-3'):r(35,'掘削（切土）法面勾配','2-3')))
  for(const [id,selected] of [['scope',forest],['section',fill]])Array.from($(id).children,(b,i)=>b.setAttribute('aria-pressed',String(i===+selected)))
  $('side').setAttribute('aria-pressed',String(side));$('oblique').setAttribute('aria-pressed',String(!side))
  window.roadFace?.(fill,n,side)
 }
 ;['scope','section'].forEach(id=>Array.from($(id).children,(b,i)=>b.onclick=()=>{if(id==='scope')forest=!!i;else fill=!!i;ratio=0;draw()}))
 $('side').onclick=()=>{side=true;draw()};$('oblique').onclick=()=>{side=false;draw()}
 const branches=workTree.flatMap(g=>g[6])[21][6].find(x=>x[0]==='法面工')[6]
 $('works').innerHTML=branches.map((row,i)=>{
  const j=[2,3,4,6,6,0,7][i],n=[160,163,164,166,166,0,167][i]
  return '<div><b>'+row[0]+'</b><p>'+row[6].slice(0,3).map(k=>k[0]).join('・')+'</p><a class="ref" href="工種とゾーン.html#slope">国総研 PDF '+row[3]+'頁の区分へ</a><br>'+(j?ref('c',n,'3-2-14-'+j,'関連条項 3-2-14-'+j):'第10編第1章第5節に同名の条はありません。')+'</div>'
 }).join('')
 $('also').innerHTML='施工の適用条項は工種体系と別に確認します。関東地整のこの節は法面施肥工も扱います。 '+ref('s',3,'10-1-5-1','道路改良 10-1-5-1')+ref('c',165,'3-2-14-5','法面施肥工')+ref('s',9,'10-1-10-8','小段・縦排水')
 $('shelf').innerHTML='<p>国土交通省『道路土工構造物技術基準』令和7年改定　'+design+terms+guide+'</p><p>中国地方整備局『土木工事設計マニュアル』令和8年度版 第3編 道路編　'+r(35,'掘削（切土）法面勾配','切土')+r(40,'盛土法面勾配','盛土')+r(42,'法面保護工の選択','選定フローの参照先')+'</p><p>日本道路協会『道路土工－切土工・斜面安定工指針』『道路土工－盛土工指針』ほか　'+ref('s',3,'2.適用規定','関東地整 令和8年3月改定 共通仕様書が指定する文献・版')+'</p><p>林野庁『林道技術基準』令和7年4月1日改正　'+f(1,'この基準は、民有林','適用')+soil+bank+f(59,'のり面保護工の選定は','工法選定')+f(60,'','選定図 その1','all')+f(61,'','選定図 その2','all')+'</p>'
 window.slopeRef=ref;draw()
})()
