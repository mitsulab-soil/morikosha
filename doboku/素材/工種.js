(()=>{
const $=id=>document.getElementById(id)
if(!$('town'))return
const S=k=>sites.find(t=>t.id===k),ext=(u,t)=>'<a rel="noopener noreferrer" href="'+u+'">'+t+' ↗</a>'
const colors=['#86491e','#275c88','#096273','#a03d2d','#166482','#106369','#594879','#714232','#28613d','#454868','#85420c','#904a1f','#166482','#854724']
const tabs=[...document.querySelectorAll('#town .district')],color={}
const shelf=document.createElement('div')
shelf.className='tana';shelf.innerHTML='<div id="friends"><div class="iu"><span aria-live="polite">ぼくたちを押すと、土木の豆知識が聞けるよ。</span></div><button aria-label="ツギの豆知識"><i></i></button><button aria-label="ゲンの豆知識"><i></i></button></div><i class="ita"></i>'
$('groups').before(shelf)
let step=0
function tip(k){
 const list=['sabo','forest','road','bridge','mountain','inspect','park','dam','tunnel']
 const id=list[step++%list.length],s=S(id),el=shelf.querySelector('span')
 el.innerHTML='<b>'+(k?'ゲン':'ツギ')+'　'+s.name+'</b>'+s.fact+'　'+ext(s.url,'根拠')+' <button class="shut" aria-label="吹き出しを閉じる">×</button>'
 el.querySelector('button').onclick=()=>el.textContent='こびとを押して、次の豆知識へ。'
}
shelf.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>tip(i))
const grid=document.createElement('ul');grid.className='tsuri'
document.querySelector('.routes').before(grid)
for(const [i,b] of tabs.entries()){
 const c=colors[i],ids=b.dataset.ids.split(' ');b.style.setProperty('--zone',c)
 ids.forEach(k=>color[k]=c)
 let li=document.createElement('li');li.style.setProperty('--zone',c)
 li.innerHTML='<a href="#field/'+ids[0]+'">'+b.innerHTML+'</a>';grid.append(li)
}
$('groups').addEventListener('click',e=>{
 let key=e.target.closest('button')?.dataset.ids?.split(' ')[0]
 $('zoneMenu').style.setProperty('--zone',color[key]||'#1f5c47')
 if(key==='road'||key==='newroad')$('zoneMenu').insertAdjacentHTML('beforeend','<a href="管路の施工.html">電線共同溝・情報ボックスの管路部</a>')
 if(key==='water'||key==='sewer')$('zoneMenu').insertAdjacentHTML('beforeend','<a href="ライフライン.html#'+key+'">'+(key==='water'?'上水道':'下水道')+'の立体図</a>')
})
const tools=document.createElement('div');tools.id='groupTools';tools.innerHTML='<input type="search" placeholder="工種・部材・条番号を探す" aria-label="現場を探す"><a href="ライフライン.html#power">電気</a><a href="ライフライン.html#gas">ガス</a><a href="ライフライン.html#water">上水道</a><a href="ライフライン.html#sewer">下水道</a>'
$('groups').append(tools)
let finder=document.createElement('div');finder.id='finder';finder.hidden=true;$('groups').after(finder)
const input=tools.firstElementChild
// 検索の別名は案内専用。解説や根拠は遷移先に一元化する。
const fieldRoutes=[
 ['管路の施工','scope','情報ボックス工の参照先','10-13-3-4 電線共同溝 管路工 管路部'],
 ['管路の施工','check','管路材の承諾と打音テスト','10-12-5-2 電線共同溝 多孔陶管 テストハンマ'],
 ['管路の施工','single','単管の敷設間隔','10-12-5-2 電線共同溝 管路工 スペーサ'],
 ['管路の施工','block','多孔管の接合','10-12-5-2 電線共同溝 目違い ブロック'],
 ['管路の施工','ends','特殊部と管の切口','10-12-5-2 電線共同溝 同一垂直面 管口'],
 ['管路の施工','time','管路の通過試験の時期','10-12-5-2 電線共同溝 埋設管路 露出 添加配管'],
 ['管路の施工','clean','管路内の清掃','10-12-5-2 電線共同溝 毛ブラシ 雑布 引通し線'],
 ['管路の施工','signal','通信管の通過試験','10-12-5-2 電線共同溝 マンドレル テストケーブル'],
 ['管路の施工','power','電力管の通過試験','10-12-5-2 電線共同溝 配管用ボビン 導通試験機'],
 ['請負工事費の構成','price','工事価格と請負工事費の構成','積算 設計書 純工事費 工事原価 間接工事費 費目 内訳'],
 ['請負工事費の構成','material','材料の設計単価','材料費 運賃 買入価格 市場価格 損失量 積算'],
 ['請負工事費の構成','direct','直接工事費の三要素','材料費 労務費 直接経費 所要人員 労務賃金 歩掛'],
 ['請負工事費の構成','facility','共通仮設費と安全施設','安全費 安全管理 積算 柵'],
 ['請負工事費の構成','training','現場管理費と安全訓練','研修訓練 安全講習 安全研修 営繕費 積算'],
 ['請負工事費の構成','overhead','一般管理費等と付加利益','工事原価 経費 積算'],
 ['請負工事費の構成','tax','消費税等相当額の計算対象','工事価格 消費税 地方消費税 積算'],
 ['請負工事費の構成','scope','積算要領の適用と特例','国交省直轄 鋼橋製作 直轄工事'],
 ['道路の掘削土量','cut','掘削と床掘り','床掘 床堀り 施工基面 現地盤線 切土'],
 ['道路の掘削土量','soil','地山土量と土質区分','締固め後 地山 土量 区分'],
 ['道路の掘削土量','a','横断図で断面積を求める','台形 断面A 断面図 土量計算'],
 ['道路の掘削土量','b','奥の断面Bの幅と高さ','横断図 台形 断面積 断面図 数位'],
 ['道路の掘削土量','distance','測点間の距離','延長 道路中心線 図心 曲線部'],
 ['道路の掘削土量','average','平均断面法で土量を計算','土量計算 土量計算書 計算書 掘削量 断面積 立方メートル'],
 ['道路の掘削土量','round','計算土量と設計表示の数位','土量 丸め 端数 四捨五入 表示単位 検収区分'],
 ['道路の掘削土量','design','設計表示と別表の備考','掘削 数量表示 設計数量'],
 ['舗装の数量','deduct','舗装面積の控除','建造物 控除面積'],
 ['舗装の数量','cost','設計明細の数量と単価','積算 仮単価 工事費'],
 ['地盤の照査','scope','設計図書の照査の範囲','岩盤線 設計照査 横断図 再作成'],
 ['災害報告と査定準備','report','災害報告の経路','町長 知事'],
 ['災害報告と査定準備','form','市町村長の災害報告書','様式第一 災害状況報告'],
 ['災害報告と査定準備','restore','原形復旧と従前の効用','原型復旧 災害復旧'],
 ['災害報告と査定準備','design','目論見書と設計書','別記様式 国庫負担申請 災害査定'],
 ['災害報告と査定準備','section','平面図と横断面図の照合','災害復旧 横断図 添付書類'],
 ['災害報告と査定準備','price','設計単価と歩掛の事前協議','歩がかり 歩掛かり'],
 ['被災箇所の照合','01','町道の被災前後','災害記録 路肩 欠損'],
 ['護岸の応急復旧','record','護岸の被災状況を記録','応急工事 被災写真 施工前'],
 ['道路巡回','rain','大雨時の道路巡回','豪雨 みまわり 見回り 落石 異常時巡回'],
 ['側溝と集水ます','soil','側溝の土砂堆積','通水阻害 排水 清掃 集水桝'],
 ['側溝と集水ます','lid','集水ますの蓋と路面','段差 高さ調整 集水桝'],
 ['道路橋の定期点検','bearing','橋の支承','橋梁定期点検 支承部'],
 ['道路橋の定期点検','slab','橋の床版','橋梁点検 床版'],
 ['道路橋の定期点検','record','道路橋の点検記録','橋梁 定期点検 記録様式'],
 ['工事書類と現場','method','施工計画書の施工方法','着手時'],
 ['工事書類と現場','show','提出と提示','提出書類 提示書類'],
 ['工事書類と現場','issue','工事打合せ簿の発議','打合わせ 打合せ簿'],
 ['段階確認と工事写真','photo','段階確認と工事写真','写真管理 撮影'],
 ['完成検査と引継ぎ','drawing','工事完成図','完成図面'],
 ['完成検査と引継ぎ','ledger','工事管理台帳','台帳 引き継ぎ'],
 ['ライフライン','survey','埋設物の事前確認と設計図書','地下埋設物 発注者 埋設年次 調査 建設工事公衆災害防止対策要綱 第42'],
 ['ライフライン','compare','埋設物の位置と深さ','試掘 ただし書 台帳 照合 管路 埋設管 第42 施工前'],
 ['ライフライン','report','試掘後の報告先','埋設物 道路管理者 埋設物の管理者 標高 地質 第42'],
 ['ライフライン','unknown','管理者不明の埋設物','管理者が不明 不明管 再調査 安全確認 施工者 第42'],
 ['ライフライン','water','共同溝の開削土工','占用者 埋設管 位置確認 鋼矢板 10-11-5-1 上水道 水道法'],
 ['流域を歩く','chichibu','秩父の標高と東西断面','流域 地形 地理院地図 標高タイル 秩父盆地'],
 ['流域を歩く','minano','皆野の地形と断面','標高 皆野町 地理院地図'],
 ['流域を歩く','nagatoro','長瀞の地形と断面','標高 長瀞町 地理院地図']
]
const foldTerm=s=>s.normalize('NFKC').toLowerCase()
function sceneResults(query){
 const tokens=foldTerm(query).split(/[\s　]+/).filter(Boolean)
 if(tokens.join('').length<2)return []
 const found=[]
 for(const [page,hash,title,aliases] of fieldRoutes){
  const rank=t=>[title,aliases,page].map(foldTerm).findIndex(x=>x.includes(t))
  const score=tokens.map(rank)
  if(score.includes(-1))continue
  found.push({title,page,hash,rank:score.reduce((a,b)=>a+b,0)})
 }
 return found.sort((a,b)=>a.rank-b.rank)
}
input.setAttribute('aria-controls','finder')
finder.setAttribute('aria-label','現場と教材の検索結果')
input.oninput=()=>{
 finder.replaceChildren();let q=input.value.normalize('NFKC').trim();finder.hidden=!q
 if(!q)return
 const add=(n,k)=>{let a=document.createElement('a');a.textContent=n;a.href=k;finder.append(a)}
 const aliases={
  bridge:'橋 橋梁 橋梁工事 橋の工事 道路橋 鋼桁橋 橋りょう 橋りょう工事',inspect:'橋梁点検 道路橋点検',dam:'ダム ダム工事',tunnel:'トンネル トンネル工事',river:'河川 河川工事 護岸 護岸工事',coast:'海岸 港湾 海岸工事',
  forest:'治山 治山工事',mountain:'山道 法面 落石対策 法面対策 のり面',sabo:'砂防 砂防工事',disaster:'災害 災害復旧',road:'道路 道路工事',newroad:'新設道路',patrol:'巡回 道路巡回',park:'公園',city:'都市計画',land:'造成',pond:'ため池',
  water:'上水 上水道 水道 上水施設',sewer:'下水 下水道 下水施設',machines:'重機 建設機械',design:'設計 積算 設計・積算',documents:'提出書類 工事書類',traffic:'交通規制',safety:'安全管理',drone:'ドローン ドローン測量'
 }
 const term=q.replace(/\s+/g,'')
 const main=sites.find(s=>aliases[s.id]?.split(' ').includes(term)||term===s.name&&s.id!=='bridge')
 if(main)add('全景　'+(main.id==='bridge'?'橋梁':main.name),'#field/'+main.id)
 if(['既製杭','基礎杭','橋梁工事・既製杭'].includes(term))add('橋梁　基礎杭の施工例','#field/bridge/pile')
 for(const [i,x] of (window.projectTown?.facilityDetails||[]).entries())
  if(x.name.normalize('NFKC').includes(q))add('地図　'+x.name,'#map/f'+i)
 for(const [name,,key] of window.bridgeFinder?.(q)||[])add('橋梁　'+name,'#field/bridge/'+key)
 for(const {key,group,name,index} of window.hillPartIndex||[]){
  if(!window.copies?.[S(key)?.url])continue
  const words=q.split(/\s+/)
  if(words.some(t=>name.toLowerCase().includes(t.toLowerCase()))&&words.every(t=>(group+' '+name).includes(t)))add(group.split(' ')[0]+'　'+name+'を拡大','#field/'+key+'/mark'+(index+1))
 }
 if(window.damPages&&q.length>=2){
  const extras={dmxcrest:'天端 高欄 門柱 天端橋梁',dmxtype:'アーチ式 フィルダム 重力式 型式 形式',dmxchute:'洪水吐き シュート 水路',dmxgate:'洪水吐き ローラゲート ラジアルゲート',dmxsteel:'鉄筋 型枠 埋設物 打込み前',dmxjoint:'打ち継ぎ目 打込み前',dmxvibrate:'棒状バイブレータ 型枠バイブレータ',dmxbase:'岩盤清掃',dmxevent:'地震 洪水',dmxface:'ひび割れ 漏水 洪水吐き',dmxclean:'レイタンス',dmxplan:'施工計画書'}
  const words=q.split(/\s+/).filter(Boolean)
  for(const [k,r] of Object.entries(window.damPages)){
   const title=r.short+' '+(extras[k]||'')
   if(words.some(t=>title.includes(t))&&words.every(t=>('ダム コンクリートダム '+title).includes(t)))add('ダムの原文　'+r.short+' ・ PDF '+r.page+'頁','#field/dam/spec'+k)
  }
 }
 if(window.riverPages&&q.length>=2){
  const extras={rivblock:'コンクリートブロック 積み 張り',rivmaterial:'遮水シート 補強布 フェルト',rivsign:'点検 写真 記録 変化',rivoverlap:'止水材 遮水シート 重ね合わせ',rivedge:'遮水シート 取付け',rivtoe:'根固工 捨石 かご工',rivtypes:'低水護岸 高水護岸 堤防護岸',rivspur:'透過水制 不透過水制'}
  const words=q.split(/\s+/).filter(Boolean)
  for(const [k,r] of Object.entries(window.riverPages)){
   const title=r.short+' '+(extras[k]||'')
   if(words.some(t=>title.includes(t))&&words.every(t=>('河川 護岸 中小河川 '+title).includes(t)))add('河川の原文　'+r.short+' ・ PDF '+r.page+'頁','#field/river/spec'+k)
  }
 }
 if(window.floodPages&&q.length>=2){
  const extras={fldbag:'大型土嚢 耐候性',fldsheet:'吸い出し防止材 裏込め土',fldwatch:'WEBカメラ 監視カメラ 簡易水位計',fldloss:'被災水位 堤防決壊',fldrecord:'被災写真 記録動画'}
  const words=q.split(/\s+/).filter(Boolean)
  for(const [k,r] of Object.entries(window.floodPages)){
   const title=r.short+' '+(extras[k]||'')
   if(words.some(t=>title.includes(t))&&words.every(t=>('災害復旧 護岸 中小河川 応急工事 '+title).includes(t)))add('応急工事の原文　'+r.short+' ・ PDF '+r.page+'頁','#field/disaster/spec'+k)
  }
 }
 if(window.forestPages&&q.length>=2){
  const terms=q.normalize('NFKC').toLowerCase().split(/[\sの]+/).filter(Boolean)
  const extra={survey:'草本 木本 崩壊地 面積率',design:'地形 地質',back:'鉢 埋め土 石筋工',steps:'水平 階段',care:'自然遷移 モニタリング',brush:'そだ束 粗朶筋工',plan:'植栽計画 将来の森林',items:'獣害防除 地区区分',hole:'温度 水分 苗木',stone:'石礫 適用範囲',grass:'切芝 カヤ',products:'植生袋 省力化 播種',soil:'ポット苗 客土'}
  for(const [k,r] of Object.entries(window.forestPages)){
   const title=(r.label+' '+(extra[k.slice(3)]||'')).normalize('NFKC').toLowerCase()
   if(terms.some(t=>title.includes(t))&&terms.every(t=>('治山 山腹工 '+title).includes(t)))add('治山の原文　'+r.short+' ・ PDF '+r.page+'頁','#field/forest/spec'+k)
  }
 }
 if(window.saboPages&&q.length>=2){
  const words=q.split(/[\sの]+/).filter(Boolean)
  const more={scope:'本体 工種区分',floor:'水叩き みずたたき 水たたき 水平打継ぎ',sub:'副堰堤',clean:'溜水 たまり水 くぼみ',dig:'基礎岩盤 浮石',frame:'鋼製枠 中詰材 締固め',bucket:'建設機械 打込み高さ',vibrate:'締固め 振動機 バイブレータ 建設機械 打込み',seal:'止水性 合成樹脂',temp:'打込み 気温 降雨',rock:'協議',steel:'材料 現場塗装'}
  for(const [k,r] of Object.entries(window.saboPages)){
   const title=(r.label+' '+(more[k.slice(3)]||'')).normalize('NFKC').toLowerCase()
   if(words.some(t=>title.includes(t))&&words.every(t=>('砂防 堰堤 '+title).includes(t)))add('砂防の原文　'+r.short+' ・ PDF '+r.page+'頁','#field/sabo/spec'+k)
  }
 }
 if(window.mountainPages&&q.length>=2){
  const terms=q.toLowerCase().split(/[\sの]+/).filter(Boolean)
  const synonyms={grid:'のり枠 法枠工 形式 現場打 プレキャスト 現場吹付',ground:'浮石 転石 斜面',base:'落石防護柵 支柱基礎',wire:'落石防護柵 ワイヤロープ 初期張力',pad:'落石防護柵',material:'落石雪害防止工',drain:'縦排水 小段排水 水路',joint:'縦排水 小段排水',soil:'法枠工',anchor:'法枠工',infill:'法枠工',bed:'法枠工 浮石'}
  for(const [k,r] of Object.entries(window.mountainPages)){
   const title=[r.label,synonyms[k.slice(3)]||''].join(' ').normalize('NFKC').toLowerCase()
   if(terms.length&&terms.some(t=>title.includes(t))&&terms.every(t=>('山道 '+title).includes(t)))add('山道の原文　'+r.short+' ・ PDF '+r.page+'頁','#field/mountain/spec'+k)
  }
 }
 if(window.protectionPages&&q.length>=2){
  const terms=q.split(/[\sの]+/).filter(Boolean)
  for(const [k,r] of Object.entries({...window.protectionPages,...window.uavPages,...window.officePages})){
   const scope=r.id==='design'?'設計・積算 設計 積算 庁舎':r.id==='documents'?'提出書類 庁舎 工事書類':r.id==='drone'?'ドローン UAV 測量 準則 国土地理院 '+(r.page>=115?'点群 写真点群測量':'地形図 写真測量'):r.id==='traffic'?'交通規制 交通安全管理':'安全管理 安全講習'
   const keywords={officeplan:'図面 契約図面 設計図',officecost:'直接工事費 労務費 材料費 直接経費',officebill:'工種 規格 設計数量',officepicture:'工事打合せ簿 帳票',officeshare:'ASP 紙',officeattend:'立会い 立ち会い 臨場',uavmap:'数値地形図',uavflow:'作業計画 数値図化 補測編集',uavphoto:'カメラ 機体',uavtarget:'標定点 検証点',uavcalc:'三次元形状復元計算',uavdata:'成果データ 仕様',guide:'誘導員 警備員',gate:'立入禁止 門扉',wire:'電線 報告 上空',training:'参加 時間 半日',record:'研修の記録',consult:'道路工事 交通規制 打ち合わせ'}
   const name=[scope,r.short,r.label,keywords[k]||''].join(' ')
   if(terms.length&&terms.every(t=>name.toLowerCase().includes(t.toLowerCase())))add(scope.split(' ')[0]+'　'+r.short+' ・ PDF '+r.page+'頁','#field/'+r.id+'/spec'+k)
  }
 }
 if(window.machineDocs&&/(機械|バックホウ|タイヤローラ|転圧コンクリート|フィニッシャ|307B|320B|作業開始前|自主検査|締固め|敷均し)/i.test(q)){
  const terms=q.split(/[\sの]+/).filter(Boolean)
  for(const [k,row] of Object.entries({...window.machineDocs.pages,...window.machineDocs.laws})){
   const label=(row.model?'建設機械 バックホウ ':row.revision?'車両系建設機械 ':'建設機械 転圧コンクリート舗装 ')+row.label
   if(terms.every(t=>(label+(row.lines?.[0]||'')).toLowerCase().includes(t.toLowerCase())))add(label,'#field/machines/read'+k)
  }
 }
 if(window.coastDocs&&window.groyneSheets){
  if(['港','港湾','港湾施設'].includes(q))add('港湾施設　防波堤・桟橋・船揚場','#field/coast/port')
  if(['海岸','海岸保全施設'].includes(q))add('海岸保全施設　突堤・離岸堤','#field/coast')
  if(/突堤|被覆ブロック/.test(q)){
   const terms=q.replace(/海岸|突堤|被覆ブロック/g,' ').trim().split(/[の\s]+/).filter(Boolean)
   if(terms.length)for(const [k,row] of Object.entries(window.groyneSheets)){
    if(terms.every(t=>row.label.includes(t)))add('河川海岸編　'+row.label+' ・ PDF '+row.page+'頁','#field/coast/work'+k)
   }
  }
 }
 if(window.coastDocs&&window.copies?.[S('coast')?.url]&&/(海岸|港湾|防波堤|離岸堤|突堤|桟橋|船揚場)/.test(q)){
  const terms=q.replace(/海岸保全施設|海岸|港湾施設|港湾/g,' ').replace(/1次/g,'一次').replace(/2次/g,'二次').trim().split(/[の\s]+/).filter(Boolean)
  if(terms.length)for(const [key,label] of [
   ['shore','海岸法　海岸保全施設の定義'],['outer','港湾法　外郭施設・防波堤'],['moor','港湾法　係留施設・桟橋・船揚場'],
   [13,'マニュアルの適用範囲'],[21,'点検の種類・巡視'],[34,'点検結果の記録'],
   [49,'離岸堤の一次点検'],[56,'離岸堤の二次点検'],[50,'突堤の一次点検（被覆ブロック型）'],[57,'突堤の二次点検（被覆ブロック型）']
  ]){
   if(typeof key==='number'&&/港湾/.test(q))continue
   if(terms.every(t=>label.includes(t)))add(label+(typeof key==='number'?' ・ PDF '+key+'頁':' ・ e-Gov'),'#field/coast/read'+key)
  }
 }
 // 法と施行令の同じ条番号を分けて案内する。
 if(window.landDocs&&window.copies?.[S('land')?.url]&&/(宅地造成|盛土|造成)/.test(q)){
  const terms=q.replace(/宅地造成及び特定盛土等規制法|盛土規制法|宅地造成|盛土|造成/g,' ').trim().split(/[の\s]+/).filter(Boolean)
  if(terms.length){
   for(const [i,n,words] of [[1,'層と締固め','ローラー 転圧 締固め 締め固め 層厚 厚さ'],[2,'透水層','砂利 透水層'],[3,'段切り','傾斜地 段切り']]){
    if(terms.every(t=>words.includes(t))&&!Array.from(finder.children).some(b=>b.hash==='#field/land/mark'+i))add('造成　'+n+'を拡大','#field/land/mark'+i)
   }
   for(const [key,words] of Object.entries({
    law12:'許可 区域',law13:'技術的基準 適用',law18:'中間検査',order7:'地盤 締固め 透水層 段切り',order15:'崖面 地表面',order16:'排水施設',
    order18:'準用 特定盛土等',order23:'中間検査 規模',order24:'中間検査 特定工程'
   })){
    const r=window.landDocs[key],n=key.replace(/^[a-z]+/,'')
    if(!r)continue
    const name=(key.startsWith('law')?'法':'施行令')+' 第'+n+'条　'+r.label.split('（').pop().replace('）','')
    if(terms.every(t=>(name+' '+words).includes(t)))add('造成　'+name,'#field/land/'+key)
   }
  }
 }
 // 施設名と実務の語が両方あるときだけ、遊具指針の該当ページを候補にする。
 if(window.parkChapters&&window.copies?.[S('park')?.url]&&/(公園|遊具|すべり台|ぶらんこ)/.test(q)){
  const terms=q.replace(/都市公園|公園|遊具|すべり台|ぶらんこ/g,' ').trim().split(/[の\s]+/).filter(Boolean)
  if(terms.length)for(const [n,words] of [
   [28,'種類 形式 形態'],[30,'計画 設計 配置 動線 設置面'],[33,'構造 部材 部品交換'],[41,'材料 製造 標準使用期間'],
   [46,'施工 据付け 据付 固定 引渡し 引き渡し'],[49,'点検 安全点検 初期点検 日常点検 定期点検 精密点検 維持管理']
  ]){
   const row=window.parkChapters[n]
   if(row&&terms.every(word=>(words+' '+row.label).includes(word)))add('遊具指針　'+row.label.split('　').pop()+' ・ PDF '+n+'頁','#field/park/guide'+n)
  }
 }
 const matches=sceneResults(q)
 for(const {page,hash,title} of matches){
  const a=document.createElement('a');a.href=page+'.html#'+hash;a.dataset.lesson=hash
  a.textContent='3D　'+title;a.setAttribute('aria-label',page+'　'+title);finder.append(a)
 }
 for(const s of sites)if(s!==main&&(Object.values(s).join(' ')+(s.id==='inspect'?'床版支承橋台主桁基礎トラス鋼橋':s.id==='bridge'?'橋の種類橋の設計橋梁設計':'')).normalize('NFKC').includes(q))add(s.id==='bridge'?'橋梁の全景':s.name,'#field/'+s.id)
 for(const a of tools.querySelectorAll('a'))if(a.textContent.includes(q))add(a.textContent,a.href)
 if(clauses.some(([n,t])=>n.startsWith(q)||t.includes(q)))add('工事基準を検索する','#ref/'+encodeURIComponent(q))
 add('工種・施設・管理番号から「'+q+'」を探す →','工種とゾーン.html?q='+encodeURIComponent(q))
}
input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229&&!finder.hidden)finder.querySelector('a')?.click()}
const base='https://www.mlit.go.jp/road/sisaku/yobohozen/tenken/yobo7_'
const desk=document.createElement('article');desk.id='workbook';$('field').querySelector('.cols').before(desk)
const charts={
 10:[12,45.6,77,43,'Ⅰ編 1.7.1　冊子7頁','地形や地質と、災害時にも必要な道路の機能。どちらも形式選定に関わるよ。'],
 11:[11,7.1,78,16,'Ⅰ編 1.7.2　冊子8頁','橋脚の位置や橋の下の空間を決めるときは、交差する施設の管理者との協議も確認しよう。'],
 370:[11.9,34.25,71.6,15.35,'参2-2　腐食・上から2段目','支承部や支点部の腐食例。部材の表面と、支える機能への影響についての説明を見比べよう。'],
 390:[11.9,34.25,71.6,15.35,'参2-22　床版ひびわれ・上から2段目','格子状のひびわれと漏水に注目。写真の横で、どんな場合にかぶりコンクリートが落ちる可能性に触れているか読もう。'],
 400:[11.9,34.25,71.6,15.35,'参2-32　支承の機能障害・上から2段目','支点の近くで主桁の下フランジとウェブが接するところを見よう。赤い矢印は原資料にあるよ。'],
 101:[29,61,42,23.7,'参-8　写真-1　ブロック化したひび割れ','原本の赤い線を目で追おう。ひび割れで囲まれた部分と図-1の説明を見比べてね。'],
 106:[32,62.9,36,23,'参-13　写真-2　鋼材腐食','写真の鋼材と上の図-2を比べよう。直轄の参考例をそのまま自治体の判定基準にはできないよ。']
}
function sheet(host,ns){
 const ds=ns[0]<20,tun=ns[0]===101
 const u=ds?'https://www.mlit.go.jp/road/sign/kijyun/pdf/hashikouka.pdf':base+(tun?20:16)+'.pdf'
 const name=ds?'道路橋示方書（令和7年8月通知）':tun?'道路トンネル定期点検要領（直轄・令和6年9月）':'橋梁定期点検要領（直轄・令和6年7月）'
 host.innerHTML='<div class="refTools"></div><figure></figure>'
 for(const n of ns){
 const b=document.createElement('button');b.textContent=({10:'形式選定',11:'橋下空間',370:'支点の腐食',390:'床版',400:'支承',101:'ひび割れ',106:'鋼材腐食'})[n]
 host.firstChild.append(b)
 b.onclick=()=>{
 host.querySelectorAll('.refTools button').forEach(el=>el.setAttribute('aria-pressed',el===b))
 const [x,y,w,h,label,info]=charts[n],f=host.lastChild
 f.innerHTML='<div class="sheet"><div><img src="点検図版/p'+n+'.png" alt="'+label+'　原本掲載ページ"><mark></mark></div></div><div class="mini"><button>全ページを見る</button><button>赤枠を外す</button></div><figcaption>出典　国土交通省 道路局 '+ext(u+'#page='+n,name+' PDF '+n+'頁')+'　'+label+'。mitsulabが原本のページを画像化し、赤枠を重ねて部分表示。'+ext("https://www.mlit.go.jp/link.html","利用条件")+'</figcaption><div class="speak"><i></i><div><b>ゲンのポイント</b><br>'+info+'</div></div>'
 const frame=f.querySelector('.sheet'),image=frame.firstChild,mark=image.querySelector('mark')
 const pic=image.querySelector('img')
 const loading=document.createElement('small');loading.setAttribute('role','status');loading.textContent='原本のページを読み込んでいます…';frame.before(loading);mark.hidden=true
 pic.onload=()=>{loading.remove();mark.hidden=false}
 pic.onerror=()=>{loading.textContent='読み込めません。下の出典リンクから原本を開いてください。';frame.hidden=true;f.querySelector('.mini').hidden=true}
 const zoom=100/(w+4),z=1.4142*zoom
 frame.style.aspectRatio=(w+4)+' / '+((h+5)*1.4142)
 image.style.cssText='width:'+zoom*100+'%;margin-left:'+(-(x-2)*zoom)+'%;margin-top:'+(-(y-2.5)*z)+'%'
 mark.style.cssText='top:'+y+'%;left:'+x+'%;width:'+w+'%;height:'+h+'%'
 const [all,red]=f.querySelectorAll('button')
 all.onclick=frame.onclick=()=>{const on=frame.classList.toggle('zoom');frame.style.aspectRatio=on?'auto':(w+4)+' / '+((h+5)*1.4142);all.textContent=on?'該当箇所に寄る':'全ページを見る'}
 red.onclick=()=>{mark.hidden=!mark.hidden;red.textContent=mark.hidden?'赤枠を付ける':'赤枠を外す'}
 }
 }
 host.firstChild.firstChild.click()
}
function update(){
 let [pg,id]=location.hash.slice(1).split('/')
 if(pg==='law')document.querySelectorAll('#laws article').forEach(a=>a.style.setProperty('--zone',color[a.querySelector('a').hash.split('/')[1]]||'#1f5c47'))
 if(pg!=='field')return
 const bridge=id==='bridge'||id==='inspect',tunnel=id==='tunnel'
 desk.hidden=!(bridge||tunnel)
 if(desk.hidden)return
 const names=bridge?['構造','種類','設計','施工','点検方法','点検写真']:['施工','点検方法','点検写真']
 desk.innerHTML='<div class="lessonNav"></div><div class="lessonPage"><div></div><div></div></div>'
 const [left,right]=desk.querySelector(".lessonPage").children
 for(const name of names){
 const b=document.createElement('button');b.textContent=name;desk.firstChild.append(b)
 b.onclick=()=>{
 desk.querySelectorAll('.lessonNav button').forEach(el=>el.setAttribute('aria-pressed',el===b))
 const photo=name==='点検写真',method=name==='点検方法',design=name==='設計',types=name==='種類',build=name==='施工'
 const native=S(bridge?'bridge':'tunnel')
 const source=build?native.url:design?'https://www.mlit.go.jp/road/sign/kijyun/pdf/hashikouka.pdf#page=10':photo||method?base+(bridge?1:2)+'.pdf#page=1':base+'23.pdf#page='+(types?19:24)
 const caption=build?native.section+' PDF '+source.split('page=')[1]+'頁':design?'道路橋示方書 Ⅰ編 1.5～1.7／PDF 10〜11頁':photo||method?(bridge?'道路橋':'道路トンネル')+'定期点検要領（技術的助言）令和6年3月 第4〜6項 PDF 1〜2頁':'道路橋定期点検要領 運用の手引き（令和7年4月）'+(types?'表4.4 PDF 19頁':'表4.7 PDF 24頁')
 left.innerHTML='<h2>'+(
 build?(bridge?'橋台の既製杭を例に':'地山を掘るとき'):design?'どこで川を渡るか':photo?'国の要領に載っている写真':method?'何を、どんな方法で把握するか':types?'同じ川を渡る、異なる橋':'橋の上から地盤まで')+'</h2><p>'+(
 build?native.fact:design?'橋の位置と形式は、路線の線形、地形、地質、交差物件、維持管理、防災計画、経済性などを考慮して選びます。適切な維持管理を前提とする設計供用期間の標準と、実際に使える期間は区別してください。':photo?'写真は国の直轄管理向け要領の参考例です。写真だけで健全性を判定したり、直轄の評価区分をそのまま自治体へ適用したりしないでください。':method?'近接目視または同等の評価ができる方法で、'+(bridge?'耐荷性能や耐久性能、使用目的への適合性':'構造の安全・安定、予防保全の必要性、道路利用者への被害の可能性')+'の評価に必要な情報を集めます。次の定期点検までを想定して診断し、結果を記録します。':types?'上部構造の記録には、鋼橋の場合、Ⅰ桁、箱桁、トラス橋、アーチ橋などの区分があります。模型では桁の断面や、橋を横から見た形に注目してください。':'車が載る床版から主桁、支承部、橋台の躯体、基礎へ。荷重を伝える部材の一例です。模型の部材名を選ぶと、対応する部分が橙色になります。')+'</p><div>国土交通省　'+ext(source,caption)+'</div>'
 if(tunnel&&(photo||method)){
  const ref=left.querySelector('div a')
  ref.dataset.inspectionStep='state'
  ref.textContent='道路トンネル定期点検要領（技術的助言）令和6年3月 第4項 ・ PDF 1頁'
  if(method){
   ref.parentElement.textContent='国土交通省 道路局　道路トンネル定期点検要領（技術的助言）令和6年3月'
   const nav=document.createElement('nav')
   nav.className='tunnelSteps';nav.setAttribute('aria-label','技術的助言の該当項を原本で確認')
   for(const [step,name] of [['scope','適用・頻度・体制'],['state','状態の把握'],['judge','健全性の診断'],['record','記録'],['items','記録する項目']]){
    const entry=window.tunnelSheets?.[step]
    if(!entry)continue
    const a=document.createElement('a'),small=document.createElement('small')
    a.href=base+'2.pdf#page='+entry.page;a.dataset.inspectionStep=step
    a.textContent=name;small.textContent=entry.label.split('　')[0]+' ・ PDF '+entry.page+'頁'
    a.append(small);nav.append(a)
   }
   left.append(nav)
  }
 }
 if(photo||method)left.insertAdjacentHTML('beforeend','<p><small>'+ (bridge?'道路法上の道路にある橋長2.0m以上の道路橋':'道路法上の道路にあるトンネル')+'が技術的助言の対象です。'+ext('https://www.mlit.go.jp/road/sisaku/yobohozen/yobohozen.html','国の掲載版を確認')+'</small></p>')
 if(design)left.insertAdjacentHTML('beforeend','<p><small>令和8年4月1日以降に新たに着手する設計が対象。経過措置も確認してください。'+ext(source.replace('page=10','page=1'),'適用通知 1頁')+'　'+ext('https://www.mlit.go.jp/road/sign/kijyun/bunya04.html','掲載版')+'</small></p>')
 right.replaceChildren()
 if(photo||design)sheet(right,design?[10,11]:bridge?[370,390,400]:[101,106])
 else if(bridge&&!build){window.drawParts(right,types?{id:'types'}:S('inspect'))}
 else{right.innerHTML='<div class="speak"><i></i><div><b>ツギと見る場所</b><br>'+(build?native.point:'覆工の状態は「点検写真」で原本と照らしてみよう。')+'</div></div>'+(bridge&&id==='inspect'?'<a href="#field/bridge">既製杭の3D現場へ →</a>':'<button>3D現場に寄る</button>');const go=right.querySelector('button');if(go){
    if(tunnel)go.textContent=build?'掘削断面を3Dで見る':'覆工の点検写真を見る'
    go.onclick=()=>{
     if(tunnel&&!build){desk.firstChild.lastElementChild.click();return}
     if(tunnel&&document.querySelector('.hillPins button')){document.querySelector('.hillPins button').click();return}
     $('closeup').click();$('canvasBox').scrollIntoView({block:'center'})
    }
   }}
 }
 }
 if(tunnel){
  const back=document.createElement('button');back.type='button';back.className='tunnelReturn'
  back.textContent='坑口の全景に戻る'
  back.onclick=()=>{
   if(location.hash.includes('/mark'))history.replaceState(null,'','#field/tunnel')
   window.projectField?.overview()
   $('siteScene')?.scrollIntoView({block:'center',behavior:'instant'})
  }
  desk.append(back)
 }
 desk.firstChild.children[id==='inspect'?4:0].click()
}
const moved=()=>{if(!document.body.classList.contains('guiding'))scrollTo(0,0)}
window.addEventListener('hashchange',update);update()

})()
;(()=>{
 const routes={forest:['forest'],mountain:['rock'],city:['park','water','sewer'],sabo:['sabo'],dam:['dam','river','rivercare','sea','estate'],river:['river','rivercare'],bridge:['bridge'],water:['water'],sewer:['sewer'],coast:['sea'],road:['road','tunnel','utility'],park:['park'],design:['survey','design','common'],machines:['common'],traffic:['common'],patrol:['survey','road'],disaster:['recovery'],tunnel:['tunnel']}
 const panel=document.getElementById('zoneMenu')
 if(!panel)return
 document.getElementById('groups').addEventListener('click',e=>{
  const ids=routes[e.target.closest('button')?.dataset.ids?.split(' ')[0]]
  panel.querySelectorAll('[data-category]').forEach(n=>n.remove())
  if(!ids)return
  for(const id of ids){
   const z=window.zonePlan.find(z=>z[1]===id)
   const a=document.createElement('a');a.dataset.category=id;a.href='工種とゾーン.html#'+id;a.textContent=z[2]+'の区分を見る';panel.append(a)
  }
  const key=e.target.closest('button')?.dataset.ids
  if(/^(mountain|land|road|sabo|forest)( |$)/.test(key)){
   for(const [hash,text] of [['','法面対策・勾配'],['#construction','吹付工の施工手順']]){
    const a=document.createElement('a');a.href='法面対策の手引き.html'+hash;a.textContent=text;panel.append(a)
   }
  }
  const data={
   forest:['筋工の目的','治山技術基準 冊子200頁','gijutu_kijun-47.pdf#page=210','筋工の目的'],
   'mountain land':['落石防護柵工','道路編 10-1-11-5','515.pdf#page=9','10-1-11-5'],
   sabo:['コンクリート堰堤本体工','砂防編 8-1-8-4','513.pdf#page=5','8-1-8-4'],
   water:['水道施設','水道法3条8項','332AC0000000177.xml#Mp-At_3','「水道施設」とは'],
   sewer:['終末処理場','下水道法2条6号','333AC0000000079.xml#Mp-At_2','六 終末処理場'],
   'park city':['公園施設','都市公園法2条2項','331AC0000000079.xml#Mp-At_2','「公園施設」とは']
  }[key]
  if(data){
   const [name,law,url,kw]=data
   const a=document.createElement('a');a.href='根拠資料/'+url;a.dataset.keyword=kw;a.textContent=name+(url.includes('.xml')?'の定義':'')+' ｜ '+law
   panel.append(a)
   if(key==='park city'){
    const link=document.createElement('a');link.href='根拠資料/001751662.pdf#page=19';link.dataset.keyword='安全点検の重要性';link.textContent='遊具の安全点検 ｜ 指針13頁';panel.append(link)
   }
  }
  panel.hidden=false
 })
})()
